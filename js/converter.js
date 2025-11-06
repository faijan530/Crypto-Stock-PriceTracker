// ==========================
// Currency Converter Section
// ==========================
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const usdAmount = document.getElementById("usdAmount");
const result = document.getElementById("result");
const convertBtn = document.getElementById("convertBtn");

// Fetch currency list (using ExchangeRate API)
async function loadCurrencies() {
  try {
    const res = await fetch("https://open.er-api.com/v6/latest/USD");
    const data = await res.json();
    const currencies = Object.keys(data.rates);

    currencies.forEach((code) => {
      const opt1 = document.createElement("option");
      const opt2 = document.createElement("option");
      opt1.value = opt2.value = code;
      opt1.textContent = opt2.textContent = code;

      fromCurrency.appendChild(opt1);
      toCurrency.appendChild(opt2);
    });

    fromCurrency.value = "USD";
    toCurrency.value = "INR";
  } catch (error) {
    console.error("Currency loading failed:", error);
  }
}

// Convert function
convertBtn.addEventListener("click", async () => {
  const from = fromCurrency.value;
  const to = toCurrency.value;
  const amount = parseFloat(usdAmount.value);

  if (!amount || isNaN(amount)) {
    result.textContent = "Please enter a valid amount.";
    return;
  }

  try {
    const res = await fetch(`https://open.er-api.com/v6/latest/${from}`);
    const data = await res.json();
    const rate = data.rates[to];
    const converted = (amount * rate).toFixed(2);
    result.textContent = `${amount} ${from} = ${converted} ${to}`;
  } catch (error) {
    result.textContent = "Error converting currency.";
  }
});

loadCurrencies();


// ==========================
// Market Movers Section
// ==========================
const gainersList = document.getElementById("gainersList");
const losersList = document.getElementById("losersList");

// Fetch top crypto gainers/losers from CoinGecko
async function loadMarketMovers() {
  try {
    const res = await fetch(
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&price_change_percentage=24h"
    );
    const data = await res.json();

    // Sort coins by 24h percentage change
    const sorted = [...data].sort(
      (a, b) => b.price_change_percentage_24h - a.price_change_percentage_24h
    );

    const topGainers = sorted.slice(0, 5);
    const topLosers = sorted.slice(-5).reverse();

    // Render gainers
    gainersList.innerHTML = topGainers
      .map(
        (coin) => `
        <li>
          <img src="${coin.image}" width="20" height="20" alt="${coin.name}">
          ${coin.name} (${coin.symbol.toUpperCase()})
          <span class="green">+${coin.price_change_percentage_24h.toFixed(2)}%</span>
        </li>`
      )
      .join("");

    // Render losers
    losersList.innerHTML = topLosers
      .map(
        (coin) => `
        <li>
          <img src="${coin.image}" width="20" height="20" alt="${coin.name}">
          ${coin.name} (${coin.symbol.toUpperCase()})
          <span class="red">${coin.price_change_percentage_24h.toFixed(2)}%</span>
        </li>`
      )
      .join("");
  } catch (error) {
    console.error("Failed to load market movers:", error);
  }
}

loadMarketMovers();
