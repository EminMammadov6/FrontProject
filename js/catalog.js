function productCard(product) {
  const { id, name, category, isNew } = product;
  return `
    <article>
      <div class="product-image">
        <a href="${productUrl(id)}"><img src="${productImage(id)}" alt="${name}" loading="lazy"></a>
        <button data-wish="${id}" aria-label="Wishlist – ${name}">${icon("heart")}</button>
        ${isNew ? '<span class="new">New</span>' : ""}
      </div>
      <div class="product-caption">
        <div>
          <h3><a href="${productUrl(id)}">${name}</a></h3>
          <a href="shop.html?q=${encodeURIComponent(category)}">${category}</a>
        </div>
        <strong>${price(product.price)}</strong>
      </div>
      <button class="button" data-add="${id}">Add to cart</button>
    </article>`;
}

const params = new URLSearchParams(location.search);
const query = (params.get("q") || "").trim().toLowerCase();
const matches = products.filter(product =>
  `${product.name} ${product.category}`.toLowerCase().includes(query)
);
const pageSize = 6;
const pageCount = Math.ceil(matches.length / pageSize);
const currentPage = Math.max(1, Math.min(pageCount, parseInt(params.get("page"), 10) || 1));
const start = (currentPage - 1) * pageSize;
const visibleProducts = page === "shop.html"
  ? matches.slice(start, start + pageSize)
  : products.slice(0, pageSize);

document.querySelector(".product-grid").innerHTML = visibleProducts.map(productCard).join("");

if (page === "shop.html") {
  if (query) {
    document.querySelector(".results").hidden = false;
    document.querySelector(".results h2").textContent = matches.length
      ? `Search results for “${query}” (${matches.length})`
      : `No products found for “${query}”`;
    searchForm.querySelector("input").value = query;
  }
  const pagination = document.querySelector(".pagination");
  if (pageCount <= 1) pagination.hidden = true;
  for (let number = 1; number <= pageCount; number++) {
    const link = document.createElement("a");
    params.set("page", number);
    link.href = `shop.html?${params}#catalog`;
    link.textContent = number;
    if (number === currentPage) link.setAttribute("aria-current", "page");
    pagination.append(link);
  }
}
