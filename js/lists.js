const panel = document.createElement("dialog");
panel.setAttribute("aria-labelledby", "panel-title");
panel.innerHTML = `
  <div class="panel-heading">
    <h2 id="panel-title"></h2>
    <button aria-label="Close" autofocus data-close>${icon("close")}</button>
  </div>
  <div class="panel-content"></div>
  <p class="panel-status" role="status"></p>`;
const toast = document.createElement("div");
toast.className = "toast";
toast.setAttribute("role", "status");
document.body.append(panel, toast);
let noticeTimer;

function notify(message) {
  clearTimeout(noticeTimer);
  const target = panel.open ? panel.querySelector(".panel-status") : toast;
  target.textContent = message;
  noticeTimer = setTimeout(() => { target.textContent = ""; }, 2600);
}

function updateButtons() {
  document.querySelector("#cart-count").textContent = itemCount();
  document.querySelector("#quick-count").textContent = itemCount();
  document.querySelector("#wishlist-count").textContent = wishlist.length ? `(${wishlist.length})` : "";
  document.querySelectorAll("[data-wish]").forEach(button => {
    const saved = wishlist.includes(Number(button.dataset.wish));
    button.setAttribute("aria-pressed", saved);
    button.querySelector(".icon").innerHTML = saved ? icons.saved : icons.heart;
  });
}

function listRow(item, index, inCart) {
  const product = findProduct(item.id);
  const quantityControls = `
    <div class="stepper">
      <button data-change="-1" aria-label="Decrease quantity" ${item.quantity === 1 ? "disabled" : ""}>−</button>
      <span>${item.quantity}</span>
      <button data-change="1" aria-label="Increase quantity" ${item.quantity === 99 ? "disabled" : ""}>+</button>
    </div>`;
  return `
    <article class="list-row" data-index="${index}">
      <a href="${productUrl(item.id)}"><img src="${productImage(item.id)}" alt="${product.name}"></a>
      <div>
        <h3><a href="${productUrl(item.id)}">${product.name}</a></h3>
        <p>${price(product.price)}${inCart ? ` · ${item.color} wrap` : ""}</p>
        ${inCart ? quantityControls : `<button class="text-link" data-add="${item.id}">Add to cart</button>`}
      </div>
      <button data-remove aria-label="Remove ${product.name}">${icon("trash")}</button>
    </article>`;
}

function renderPanel(type) {
  panel.dataset.type = type;
  const titles = { cart: "Shopping Cart", wishlist: "Wishlist", account: "My Account" };
  panel.querySelector("h2").textContent = titles[type];
  const content = panel.querySelector(".panel-content");
  if (type === "account") {
    content.innerHTML = `
      <p class="note">Your lists on this device</p>
      <button class="button" data-open="cart">Cart (${itemCount()})</button>
      <button class="button" data-open="wishlist">Wishlist (${wishlist.length})</button>`;
    return;
  }
  const inCart = type === "cart";
  const items = inCart ? cart : wishlist.map(id => ({ id }));
  const rows = items.map((item, index) => listRow(item, index, inCart)).join("");
  const empty = `<p class="note">Your ${type} is empty.</p>`;
  content.innerHTML = `
    ${rows || empty}
    ${inCart && rows ? `<p class="total">Total <strong>${price(cartTotal())}</strong></p>` : ""}
    <div class="panel-links">
      <a class="button" href="shop.html">Shop now</a>
      <button class="text-link" data-open="${inCart ? "wishlist" : "cart"}">
        ${inCart ? "View wishlist" : `View cart (${itemCount()})`}
      </button>
    </div>`;
}

function refreshLists() {
  updateButtons();
  if (!panel.open) return;
  const focused = document.activeElement;
  const index = focused.closest(".list-row")?.dataset.index;
  const action = focused.dataset.change;
  renderPanel(panel.dataset.type);
  if (index !== undefined) {
    const row = panel.querySelector(`[data-index="${index}"]`) || panel.querySelector(".list-row:last-of-type");
    const selector = action ? `[data-change="${action}"]:enabled` : "[data-add]";
    const next = row?.querySelector(selector) || row?.querySelector("[data-remove]");
    (next || panel.querySelector("[data-close]")).focus();
  }
}

function saveChanges(key, message) {
  const saved = writeList(key, key === "cart" ? cart : wishlist);
  refreshLists();
  notify(saved ? message : "Storage unavailable. Changes only apply to this page.");
}

document.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  const data = button.dataset;
  if (data.open) {
    panel.querySelector(".panel-status").textContent = "";
    renderPanel(data.open);
    if (!panel.open) panel.showModal();
    panel.querySelector("[data-close]").focus();
  } else if ("close" in data) {
    panel.close();
  } else if (data.wish) {
    const id = Number(data.wish);
    toggleWishlist(id);
    saveChanges("wishlist", wishlist.includes(id) ? "Added to wishlist" : "Removed from wishlist");
  } else if (data.add) {
    const id = Number(data.add);
    const options = button.closest(".product-options");
    const quantity = options?.querySelector("[name=quantity]");
    if (quantity && !quantity.reportValidity()) return;
    const color = options?.querySelector("[name=color]:checked").value;
    if (addToCart(id, Number(quantity?.value || 1), color)) {
      saveChanges("cart", `${findProduct(id).name} added to cart`);
    } else {
      notify("You can add up to 99 of this item.");
    }
  } else if (data.change || "remove" in data) {
    const index = Number(button.closest(".list-row").dataset.index);
    const key = panel.dataset.type;
    if (data.change) {
      cart[index].quantity += Number(data.change);
      saveChanges(key, "Quantity updated");
    } else {
      const items = key === "cart" ? cart : wishlist;
      items.splice(index, 1);
      saveChanges(key, "Item removed");
    }
  }
});

panel.addEventListener("click", event => {
  if (event.target !== panel) return;
  const bounds = panel.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) panel.close();
});

// Refresh other tabs and pages restored by browser history.
function syncLists() {
  cart = readCart();
  wishlist = readWishlist();
  refreshLists();
}
window.addEventListener("storage", syncLists);
window.addEventListener("pageshow", event => {
  if (event.persisted) syncLists();
});
updateButtons();
