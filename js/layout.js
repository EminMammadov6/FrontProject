const icons = {
  facebook: "&#xf09a;", twitter: "&#xf099;", linkedin: "&#xf0e1;",
  instagram: "&#xf16d;", pinterest: "&#xf231;", cart: "&#xf07a;",
  heart: "&#xf08a;", saved: "&#xf004;", search: "&#xf002;", menu: "&#xf0c9;",
  trash: "&#xf014;", close: "&#xf00d;", email: "&#xf003;", print: "&#xf02f;"
};

function icon(name) {
  return `<span class="icon" aria-hidden="true">${icons[name]}</span>`;
}

function socialLinks() {
  const networks = ["facebook", "twitter", "linkedin", "instagram", "pinterest"];
  return networks.map(name => `
    <a href="https://www.${name}.com/" aria-label="${name}" target="_blank" rel="noopener">
      ${icon(name)}
    </a>`).join("");
}

const header = document.querySelector("header");
header.innerHTML = `
  <div class="container top-row">
    <div class="social">${socialLinks()}</div>
    <a href="index.html" class="brand"><img src="assets/images/logo.png" width="113" height="60" alt="Christ home"></a>
    <div class="account">
      <button data-open="account">My Account</button>
      <button data-open="wishlist">Wishlist <span id="wishlist-count"></span></button>
      <button data-open="cart" aria-label="Cart">${icon("cart")}<sup id="cart-count">0</sup></button>
    </div>
  </div>
  <div class="container navigation">
    <button class="menu-toggle" aria-label="Menu" aria-expanded="false" aria-controls="main-menu">${icon("menu")}</button>
    <a href="index.html" class="small-brand"><img src="assets/images/logo.png" width="78" alt="Christ home"></a>
    <nav id="main-menu" aria-label="Main">
      <a href="index.html">Home</a>
      <div class="shop-menu">
        <a href="shop.html">Shop</a>
        <div class="dropdown">
          <a href="shop.html">Shop Page</a>
          <a href="product-details.html">Product Details</a>
        </div>
      </div>
      <a href="#about">About</a>
      <div class="pages-menu">
        <button aria-expanded="false" aria-controls="pages-links">Pages</button>
        <div class="dropdown" id="pages-links" hidden>
          <a href="product-details.html">Product Details</a>
          <button data-open="cart">Cart</button>
          <button data-open="wishlist">Wishlist</button>
        </div>
      </div>
      <a href="index.html#blog">Blog</a>
      <a href="contact.html">Contact</a>
    </nav>
    <div class="quick-lists">
      <button data-open="wishlist" aria-label="Wishlist">${icon("heart")}</button>
      <button data-open="cart" aria-label="Cart">${icon("cart")}<sup id="quick-count"></sup></button>
    </div>
    <form role="search" action="shop.html" hidden>
      <input type="search" aria-label="Search products" name="q" placeholder="Search products…" required>
    </form>
    <button class="search-toggle" aria-label="Search" aria-expanded="false">${icon("search")}</button>
  </div>`;

document.querySelector("footer").innerHTML = `
  <div class="container footer-grid">
    <section id="about" aria-label="About Christ">
      <a href="index.html"><img src="assets/images/footer-logo.png" alt="Christ" width="113" height="60"></a>
      <p>Christmas trees, candles and little gifts for the people you love. Our holiday shop brings a touch of Christmas to every room.</p>
    </section>
    <section>
      <h2>Information</h2>
      <a href="#about">About Us</a>
      <a href="shop.html">Shop</a>
      <button data-open="wishlist">Wishlist</button>
      <button data-open="cart">Cart</button>
      <a href="contact.html">Contact Us</a>
    </section>
    <section>
      <h2>Categories</h2>
      <a href="shop.html?q=Candles">Candles</a>
      <a href="shop.html?q=Toys">Toys</a>
      <a href="shop.html?q=Christmas+Trees">Christmas Trees</a>
      <a href="shop.html?q=Accessories">Accessories</a>
    </section>
    <section>
      <h2>Contact Us</h2>
      <address>House 09, Road 3, Dhaka</address>
      <a href="tel:+9985478565">+99 854 785 65</a>
      <a href="mailto:christ@email.com">christ@email.com</a>
      <div class="social">${socialLinks()}</div>
    </section>
  </div>
  <p class="credits">© Christ &nbsp; · &nbsp; Design by <a href="https://htmldemo.net/christ/christ/index.html">HasTech</a></p>`;

const menu = header.querySelector("nav");
const headerObserver = new IntersectionObserver(([entry]) => {
  header.classList.toggle("compact", !entry.isIntersecting);
}, { rootMargin: "-2px 0px 0px" });
headerObserver.observe(header.querySelector(".top-row"));
const menuToggle = header.querySelector(".menu-toggle");
const searchToggle = header.querySelector(".search-toggle");
const searchForm = header.querySelector("form");
const pagesToggle = header.querySelector(".pages-menu button");
const pagesLinks = header.querySelector("#pages-links");
const page = location.pathname.split("/").pop() || "index.html";
const activeLink = menu.querySelector(`a[href="${page === "product-details.html" ? "shop.html" : page}"]`);
activeLink?.setAttribute("aria-current", "page");

function closeMenus() {
  menu.classList.remove("expanded");
  pagesLinks.hidden = true;
  searchForm.hidden = true;
  for (const toggle of [menuToggle, searchToggle, pagesToggle]) {
    toggle.setAttribute("aria-expanded", "false");
  }
}

menuToggle.addEventListener("click", () => {
  const open = !menu.classList.contains("expanded");
  closeMenus();
  menu.classList.toggle("expanded", open);
  menuToggle.setAttribute("aria-expanded", open);
});

pagesToggle.addEventListener("click", () => {
  pagesLinks.hidden = !pagesLinks.hidden;
  pagesToggle.setAttribute("aria-expanded", !pagesLinks.hidden);
});

searchToggle.addEventListener("click", () => {
  const open = searchForm.hidden;
  closeMenus();
  searchForm.hidden = !open;
  searchToggle.setAttribute("aria-expanded", open);
  if (open) searchForm.querySelector("input").focus();
});

document.addEventListener("click", event => {
  if (!event.target.closest(".navigation") || event.target.closest("a, [data-open]")) {
    closeMenus();
  }
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeMenus();
});
