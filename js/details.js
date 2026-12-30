const selectedId = new URLSearchParams(location.search).get("id");
const selected = findProduct(selectedId) || products[0];
document.title = `${selected.name} | Christ Christmas Gift Shop`;

const gallery = document.querySelector(".gallery nav");
const mainPhoto = document.querySelector(".main-photo");
mainPhoto.src = productImage(selected.id, true);
mainPhoto.alt = selected.name;

// Display matching candle designs or a selection of other gifts.
const galleryIds = candleGallery.includes(selected.id) ? candleGallery : [2, 3, 4, 5, 6];
gallery.innerHTML = galleryIds.map(id => `
  <a href="${productUrl(id)}" ${id === selected.id ? 'aria-current="page"' : ""}>
    <img src="${productImage(id, true)}" alt="${findProduct(id).name}">
  </a>`).join("");

document.querySelector("#product-name").textContent = selected.name;
document.querySelector(".product-price").textContent = price(selected.price);
document.querySelector(".description").textContent = selected.description;
document.querySelector(".colors").innerHTML = wrapColors.map(color => `
  <input type="radio" name="color" value="${color}" aria-label="${color}" title="${color}"
    ${color === defaultColor ? "checked" : ""}>`).join("");

const quantityInput = document.querySelector("[name=quantity]");
document.querySelector("#less").addEventListener("click", () => quantityInput.stepDown());
document.querySelector("#more").addEventListener("click", () => quantityInput.stepUp());
document.querySelector("#add").dataset.add = selected.id;
document.querySelector("#save").dataset.wish = selected.id;
document.querySelector("#print").addEventListener("click", () => window.print());
const subject = encodeURIComponent(selected.name);
document.querySelector("#share-email").href =
  `mailto:?subject=${subject}&body=${encodeURIComponent(location.href)}`;

document.querySelector("#info").textContent =
  `Your ${selected.name} comes individually wrapped with a blank gift tag. Choose a wrap color above, or add the same item in several colors to tell your gifts apart.`;
document.querySelector("#data").textContent =
  `Category: ${selected.category} · Material: ${selected.material} · Product code: CHR-00${selected.id}`;
document.querySelector("#reviews").textContent = `★★★★★  “${selected.review}”`;

const tabs = document.querySelectorAll(".info-tabs button");
tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(button => {
      button.setAttribute("aria-pressed", tab === button);
      document.getElementById(button.getAttribute("aria-controls")).hidden = tab !== button;
    });
  });
});
