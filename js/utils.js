// Save a coin to favorites
export function saveFavorite(coin) {
  const favs = loadFavorites();
  if (!favs.includes(coin)) favs.push(coin);
  localStorage.setItem("favorites", JSON.stringify(favs));
}

// Load all favorites from LocalStorage
export function loadFavorites() {
  return JSON.parse(localStorage.getItem("favorites")) || [];
}

// Remove a coin from favorites
export function removeFavorite(coin) {
  let favs = loadFavorites();
  favs = favs.filter(f => f !== coin);
  localStorage.setItem("favorites", JSON.stringify(favs));
}
