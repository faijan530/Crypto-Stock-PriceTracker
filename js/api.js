const API_URL = "https://api.coingecko.com/api/v3";

// Fetch multiple coins (default top 50)
export async function fetchCoins(vs_currency = "usd", per_page = 50) {
  try {
    const res = await fetch(`${API_URL}/coins/markets?vs_currency=${vs_currency}&order=market_cap_desc&per_page=${per_page}&page=1&sparkline=false`);
    if (!res.ok) throw new Error(`Failed to fetch coins: ${res.status}`);
    return res.json();
  } catch (err) {
    console.error("Error fetching coins:", err);
    return [];
  }
}

// Fetch single coin data
export async function fetchCoin(coin = "bitcoin") {
  try {
    const coinId = coin.toLowerCase().trim();
    const res = await fetch(`${API_URL}/coins/${coinId}?localization=false&tickers=false&market_data=true&community_data=true&developer_data=true&sparkline=false`);
    if (!res.ok) throw new Error(`Failed to fetch coin data: ${res.status}`);
    return res.json();
  } catch (err) {
    console.error("Error fetching coin:", err);
    return null;
  }
}

// Fetch 7-day price history
export async function fetchHistory(coin = "bitcoin") {
  try {
    const coinId = coin.toLowerCase().trim();
    const res = await fetch(`${API_URL}/coins/${coinId}/market_chart?vs_currency=usd&days=7`);
    if (!res.ok) throw new Error(`Failed to fetch coin history: ${res.status}`);
    return res.json();
  } catch (err) {
    console.error("Error fetching history:", err);
    return { prices: [] };
  }
}

