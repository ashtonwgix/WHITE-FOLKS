/** Per-user wishlist keys stored in localStorage (no backend API in this app). */

export function productKey(product) {
  if (!product) return "";
  if (product.product_id != null) return String(product.product_id);
  if (product.id != null) return String(product.id);
  return `${product.product_name || ""}::${product.product_photo || ""}`;
}

function userStorageKey(user) {
  if (!user) return null;
  const key =
    user.email ||
    user.user_email ||
    user.id ||
    user.user_id ||
    user.name ||
    user.username;
  const s = key != null ? String(key).trim() : "";
  return s || null;
}

export function getFavoriteKeys(user) {
  const uk = userStorageKey(user);
  if (!uk) return new Set();
  try {
    const raw = localStorage.getItem(`favorites:${uk}`);
    const arr = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(arr) ? arr : []);
  } catch {
    return new Set();
  }
}

export function setFavoriteKeys(user, keysSet) {
  const uk = userStorageKey(user);
  if (!uk) return;
  localStorage.setItem(`favorites:${uk}`, JSON.stringify([...keysSet]));
}

export function isFavorite(user, product) {
  if (!user || !product) return false;
  return getFavoriteKeys(user).has(productKey(product));
}

/** @returns {boolean} true if now favorited */
export function toggleFavorite(user, product) {
  if (!user || !product) return false;
  const keys = getFavoriteKeys(user);
  const k = productKey(product);
  if (keys.has(k)) keys.delete(k);
  else keys.add(k);
  setFavoriteKeys(user, keys);
  return keys.has(k);
}
