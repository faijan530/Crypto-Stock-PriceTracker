import { fetchCoins, fetchCoin } from "./api.js";
import { saveFavorite, loadFavorites, removeFavorite } from "./utils.js";

const search = document.getElementById("search");
const results = document.getElementById("results");
const favList = document.getElementById("favList");

// Load header/footer
async function loadHeaderFooter() {
  try {
    const headerHTML = await fetch("../components/header.html").then(r => r.text());
    document.getElementById("header").innerHTML = headerHTML;

    const footerHTML = await fetch("../components/footer.html").then(r => r.text());
    document.getElementById("footer").innerHTML = footerHTML;
  } catch (err) {
    console.error("Failed to load header/footer:", err);
  }
}
loadHeaderFooter();

// Render favorites
function renderFavorites() {
  const favs = loadFavorites();
  if (favs.length === 0) {
    favList.innerHTML = "<li>No favorites yet</li>";
    return;
  }

  favList.innerHTML = favs
    .map(f => `
      <li>
        ${f} 
        <button class="delete-fav" data-coin="${f}">✕</button>
      </li>
    `)
    .join("");

  // Delete favorite buttons
  document.querySelectorAll(".delete-fav").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const coin = e.target.dataset.coin;
      removeFavorite(coin);   // remove from LocalStorage
      renderFavorites();      // re-render list
    });
  });
}

// Render a single coin card
function renderCoinCard(coin) {
  return `
    <div class="card">
      <div class="coin-header">
        <img src="${coin.image}" alt="${coin.name}">
        <h2>${coin.name} (${coin.symbol.toUpperCase()})</h2>
        <a href="coins.html?coin=${coin.id}" class="detailsBtn">View Details</a>
        <button class="favBtn" data-id="${coin.id}">Add to Favorites</button>
      </div>
      <div class="coin-data">
        <p>Current Price: $${coin.current_price}</p>
        <p>Market Cap: $${coin.market_cap.toLocaleString()}</p>
        <p>24h Change: ${coin.price_change_percentage_24h?.toFixed(2)}%</p>
        <p>24h High: $${coin.high_24h}</p>
        <p>24h Low: $${coin.low_24h}</p>
        <p>Circulating Supply: ${coin.circulating_supply.toLocaleString()}</p>
        <p>Total Supply: ${coin.total_supply ? coin.total_supply.toLocaleString() : 'N/A'}</p>
      </div>
    </div>
  `;
}

// Render all coins
async function renderCoins() {
  try {
    const coins = await fetchCoins();
    results.innerHTML = coins.map(renderCoinCard).join("");

    // Add favorite button listeners
    document.querySelectorAll(".favBtn").forEach(btn => {
      btn.addEventListener("click", () => {
        const coinId = btn.dataset.id;
        saveFavorite(coinId);
        renderFavorites();
      });
    });
  } catch (err) {
    console.error(err);
    results.innerHTML = `<p class="error">Failed to fetch coins</p>`;
  }
}

// Search coins
search.addEventListener("keypress", async (e) => {
  if (e.key !== "Enter") return;
  const coin = search.value.toLowerCase().trim();
  if (!coin) return;

  try {
    const data = await fetchCoin(coin);
    results.innerHTML = renderCoinCard({
      id: data.id,
      name: data.name,
      symbol: data.symbol,
      image: data.image.small,
      current_price: data.market_data.current_price.usd,
      market_cap: data.market_data.market_cap.usd,
      price_change_percentage_24h: data.market_data.price_change_percentage_24h,
      high_24h: data.market_data.high_24h.usd,
      low_24h: data.market_data.low_24h.usd,
      circulating_supply: data.market_data.circulating_supply,
      total_supply: data.market_data.total_supply,
    });

    // Favorite button for search result
    document.querySelector(".favBtn").addEventListener("click", () => {
      saveFavorite(data.id);
      renderFavorites();
    });

  } catch (err) {
    console.error(err);
    results.innerHTML = `<p class="error">Coin not found or API error</p>`;
  }
});

// Initialize
renderFavorites();
renderCoins();
