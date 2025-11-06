import { fetchCoin, fetchHistory } from "./api.js";

const coinName = document.getElementById("coinName");
const priceEl = document.getElementById("price");
const changeEl = document.getElementById("change");
const marketCapEl = document.getElementById("marketCap");
const ctx = document.getElementById("priceChart").getContext("2d");

let chart;

// Get coin from query string (default bitcoin)
const urlParams = new URLSearchParams(window.location.search);
const coin = urlParams.get("coin") || "bitcoin";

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

// Load coin data and render
async function loadCoin() {
  try {
    const data = await fetchCoin(coin);
    const history = await fetchHistory(coin);

    if (!data || !data.market_data) {
      coinName.textContent = "Coin not found or API error";
      return;
    }

    // Set coin info
    coinName.textContent = `${data.name} (${data.symbol.toUpperCase()})`;
    priceEl.textContent = data.market_data.current_price?.usd?.toLocaleString() ?? "N/A";
    changeEl.textContent = data.market_data.price_change_percentage_24h?.toFixed(2) ?? "N/A";
    marketCapEl.textContent = data.market_data.market_cap?.usd?.toLocaleString() ?? "N/A";

    // Determine chart color based on price trend
    const priceChange = data.market_data.price_change_percentage_24h || 0;
    const lineColor = priceChange >= 0 ? "#00c853" : "#ff1744"; // green or red
    const fillColor = priceChange >= 0 ? "rgba(0,200,83,0.2)" : "rgba(255,23,68,0.2)";

    // Render chart
    if (chart) chart.destroy();

    chart = new Chart(ctx, {
      type: "line",
      data: {
        labels: history.prices?.map(p => {
          const d = new Date(p[0]);
          return `${d.getMonth() + 1}/${d.getDate()}`;
        }) || [],
        datasets: [
          {
            label: `${data.name} Price (USD)`,
            data: history.prices?.map(p => p[1]) || [],
            borderColor: lineColor,
            backgroundColor: fillColor,
            fill: true,
            tension: 0.3,
            borderWidth: 2,
            pointRadius: 0,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: {
              color: "#fff",
              font: { size: 14 },
            },
          },
          title: {
            display: true,
            text: `${data.name} Price Chart (Last 7 Days)`,
            color: "#fff",
            font: { size: 16, weight: "bold" },
          },
        },
        scales: {
          x: {
            ticks: {
              color: "#ccc",
              font: { size: 12 },
            },
            grid: {
              color: "rgba(255, 255, 255, 0.1)",
            },
          },
          y: {
            ticks: {
              color: "#ccc",
              font: { size: 12 },
            },
            grid: {
              color: "rgba(255, 255, 255, 0.1)",
            },
          },
        },
      },
    });
  } catch (err) {
    console.error(err);
    coinName.textContent = "Coin not found or API error";
  }
}

// Initialize
loadHeaderFooter();
loadCoin();
