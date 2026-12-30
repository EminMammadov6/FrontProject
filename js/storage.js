const wrapColors = ["Mint", "Green", "Red", "Charcoal"];
const defaultColor = "Red";

function readList(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function writeList(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

function readCart() {
  return readList("cart").filter(item =>
    Number.isInteger(item?.id) && findProduct(item.id) &&
    wrapColors.includes(item.color) &&
    Number.isInteger(item.quantity) && item.quantity > 0 && item.quantity <= 99
  );
}

function readWishlist() {
  return [...new Set(readList("wishlist"))].filter(id => Number.isInteger(id) && findProduct(id));
}

let cart = readCart();
let wishlist = readWishlist();

function itemCount() {
  return cart.reduce((count, item) => count + item.quantity, 0);
}

function cartTotal() {
  return cart.reduce((sum, item) => sum + findProduct(item.id).price * item.quantity, 0);
}

function addToCart(id, quantity = 1, color = defaultColor) {
  const row = cart.find(item => item.id === id && item.color === color);
  if ((row?.quantity || 0) + quantity > 99) return false;
  if (row) row.quantity += quantity;
  else cart.push({ id, quantity, color });
  return true;
}

function toggleWishlist(id) {
  if (wishlist.includes(id)) wishlist = wishlist.filter(saved => saved !== id);
  else wishlist.push(id);
}
