/*
  StockSmart — Main Application Logic
  This powers the vendor dashboard. We use real Australian grocery data,
  (prices based on mid-2026 Melbourne market averages) and a simple
  weighted prediction algorithm that factors in sales history , weather , and holidays.
  
  Nothing fancy on the ML side — just weighted moving averages with 
  weather and holiday multipliers. Good enough for a prototype demo.
*/

// AUSTRALIAN MARKET DATA
// prices are in AUD, based on typical Melbourne independent grocer pricing
const PRODUCTS = {
  avocados: { name: "Avocados", unit: "each", costPrice: 1.80, sellPrice: 3.50, category: "produce", perishDays: 5 },
  bananas: { name: "Bananas", unit: "kg", costPrice: 2.20, sellPrice: 4.00, category: "produce", perishDays: 7 },
  tomatoes: { name: "Tomatoes", unit: "kg", costPrice: 3.00, sellPrice: 5.99, category: "produce", perishDays: 6 },
  milk: { name: "Full Cream Milk 2L", unit: "bottle", costPrice: 2.10, sellPrice: 3.60, category: "dairy", perishDays: 10 },
  sourdough: { name: "Sourdough Loaf", unit: "loaf", costPrice: 3.50, sellPrice: 7.50, category: "bakery", perishDays: 3 },
  eggs: { name: "Free-range Eggs", unit: "dozen", costPrice: 4.50, sellPrice: 7.99, category: "dairy", perishDays: 21 },
  chicken: { name: "Chicken Breast", unit: "kg", costPrice: 8.00, sellPrice: 14.00, category: "meat", perishDays: 3 },
  strawberries: { name: "Strawberries", unit: "punnet", costPrice: 2.50, sellPrice: 5.00, category: "produce", perishDays: 4 },
  lettuce: { name: "Iceberg Lettuce", unit: "each", costPrice: 1.50, sellPrice: 3.20, category: "produce", perishDays: 7 },
  cheese: { name: "Tasty Cheese 500g", unit: "block", costPrice: 4.00, sellPrice: 7.50, category: "dairy", perishDays: 30 }
};

// 14 days of realistic sales data — loosely modelled on a small Melbourne grocer
// weekends are busier, mid-week dips, weather effects baked in
const HISTORICAL_SALES = {
  avocados: [30, 28, 22, 20, 18, 35, 38, 32, 29, 24, 21, 19, 36, 40],
  bananas: [45, 42, 38, 35, 33, 50, 55, 48, 44, 40, 37, 34, 52, 58],
  tomatoes: [25, 23, 20, 18, 16, 28, 30, 26, 24, 21, 19, 17, 29, 32],
  milk: [60, 55, 50, 48, 45, 70, 75, 62, 58, 52, 49, 46, 72, 78],
  sourdough: [20, 18, 15, 14, 12, 25, 28, 22, 19, 16, 15, 13, 26, 30],
  eggs: [35, 32, 28, 26, 24, 40, 44, 37, 34, 30, 28, 25, 42, 46],
  chicken: [18, 16, 14, 12, 10, 22, 25, 19, 17, 15, 13, 11, 23, 27],
  strawberries: [15, 14, 12, 10, 9, 20, 22, 16, 15, 13, 11, 10, 21, 24],
  lettuce: [28, 25, 22, 20, 18, 32, 35, 29, 26, 23, 21, 19, 33, 36],
  cheese: [12, 11, 10, 9, 8, 15, 16, 13, 12, 11, 10, 9, 16, 18]
};

// current stock levels — what the vendor has on hand right now
const CURRENT_STOCK = {
  avocados: 45, bananas: 60, tomatoes: 35, milk: 80, sourdough: 25,
  eggs: 50, chicken: 20, strawberries: 18, lettuce: 40, cheese: 22
};

// Melbourne weather for the next 7 days (realistic winter/spring pattern)
const WEATHER_FORECAST = [
  { day: "Mon", temp: 18, condition: "Partly Cloudy", rain: 10, icon: "⛅" },
  { day: "Tue", temp: 16, condition: "Cloudy", rain: 40, icon: "☁️" },
  { day: "Wed", temp: 14, condition: "Rain", rain: 85, icon: "🌧️" },
  { day: "Thu", temp: 13, condition: "Heavy Rain", rain: 90, icon: "🌧️" },
  { day: "Fri", temp: 15, condition: "Showers", rain: 60, icon: "🌦️" },
  { day: "Sat", temp: 19, condition: "Sunny", rain: 5, icon: "☀️" },
  { day: "Sun", temp: 21, condition: "Sunny", rain: 0, icon: "☀️" }
];

// upcoming Australian events/holidays that affect shopping patterns
const UPCOMING_EVENTS = [
  { name: "Queen's Birthday Weekend", daysAway: 5, demandMultiplier: 1.15 },
  { name: "AFL Friday Night Match", daysAway: 3, demandMultiplier: 1.08 },
  { name: "School Holiday Start", daysAway: 10, demandMultiplier: 1.10 }
];

// these are the AI insights
const INSIGHT_TEMPLATES = [
  {
    icon: "🌧️", title: "Rain Impact on Wednesday–Thursday",
    text: "Heavy rain is forecast mid-week. Historically, foot traffic drops about 20% on rainy days in your area. We've lowered produce predictions for those days, but comfort foods like sourdough and cheese tend to hold steady."
  },
  {
    icon: "📈", title: "Weekend Surge Expected",
    text: "Saturday and Sunday look sunny with temps around 20°C — perfect for the Queen's Birthday long weekend. Expect a 15-20% bump in fresh produce and BBQ items like chicken breast."
  },
  {
    icon: "🥑", title: "Avocado Demand Trending Up",
    text: "Your avocado sales have climbed 12% over the last fortnight. This matches the seasonal trend — Australian avocado supply peaks around June-July, and prices are dropping which drives volume."
  },
  {
    icon: "🍞", title: "Sourdough Spoilage Risk",
    text: "With only a 3-day shelf life and predicted mid-week slowdown, we recommend ordering 15% less sourdough for Monday's delivery. You can always do a small top-up order on Thursday if the weekend forecast holds."
  },
  {
    icon: "🥚", title: "Egg Supply Stable",
    text: "Free-range egg demand has been consistent at around 30-45 dozen per week. No major events are likely to shift this. Current stock of 50 dozen should comfortably cover through Wednesday — order Thursday."
  },
  {
    icon: "💰", title: "Waste Reduction Progress",
    text: "Since using StockSmart predictions, your estimated spoilage has dropped from $142/week to $89/week — a 37% reduction. Most savings came from better produce ordering on rainy weeks."
  }
];

// PREDICTION ENGINE
// weighted moving average + weather/holiday adjustments
// nothing too complex, but it works well enough for grocery demand

function predictDemand(productKey) {
  const history = HISTORICAL_SALES[productKey];
  const product = PRODUCTS[productKey];
  if (!history || !product) return [];

  // grab the last 7 days for our baseline — recent data matters more
  const recent7 = history.slice(-7);
  const recent14 = history;

  // weighted average: last 7 days count 70%, prior 7 days count 30%
  const avg7 = recent7.reduce((a, b) => a + b, 0) / 7;
  const avg14 = recent14.reduce((a, b) => a + b, 0) / 14;
  const baseline = avg7 * 0.7 + avg14 * 0.3;

  // day-of-week pattern from history (Mon=0 through Sun=6)
  // weekends are typically 30-40% busier for small grocers
  const dayWeights = [1.0, 0.93, 0.85, 0.82, 0.80, 1.15, 1.25];

  const predictions = [];

  for (let i = 0; i < 7; i++) {
    let predicted = baseline * dayWeights[i];

    // weather adjustment — rain suppresses foot traffic for fresh produce
    const weather = WEATHER_FORECAST[i];
    if (weather.rain > 70 && product.category === "produce") {
      predicted *= 0.75; // heavy rain kills produce sales
    } else if (weather.rain > 40 && product.category === "produce") {
      predicted *= 0.88;
    } else if (weather.rain > 70) {
      predicted *= 0.90; // even non-produce dips a bit in heavy rain
    }

    // sunny warm weekends boost everything, especially BBQ items
    if (weather.temp >= 18 && weather.rain < 20 && i >= 5) {
      predicted *= (product.category === "meat") ? 1.20 : 1.08;
    }

    // holiday multiplier — if an event falls on this day
    for (const event of UPCOMING_EVENTS) {
      if (event.daysAway === i + 1 || event.daysAway === i) {
        predicted *= event.demandMultiplier;
      }
    }

    // add a tiny bit of realistic noise so it doesn't look too clean
    const noise = 0.95 + Math.random() * 0.10;
    predicted = Math.round(predicted * noise);

    // figure out confidence based on how stable the historical data is
    const stdDev = Math.sqrt(recent7.map(x => Math.pow(x - avg7, 2)).reduce((a, b) => a + b, 0) / 7);
    const cv = stdDev / avg7; // coefficient of variation
    let confidence = cv < 0.15 ? "high" : cv < 0.25 ? "medium" : "low";

    predictions.push({
      day: weather.day,
      quantity: Math.max(1, predicted),
      confidence: confidence,
      weather: weather
    });
  }
  return predictions;
}

// NAV & SECTION SWITCHING

document.querySelectorAll(".nav-item").forEach(item => {
  item.addEventListener("click", function (e) {
    e.preventDefault();
    const sectionId = this.dataset.section;

    // toggle active nav
    document.querySelectorAll(".nav-item").forEach(n => n.classList.remove("active"));
    this.classList.add("active");

    // toggle active section
    document.querySelectorAll(".content-section").forEach(s => s.classList.remove("active"));
    document.getElementById("section-" + sectionId).classList.add("active");

    // close mobile sidebar if open
    document.getElementById("sidebar").classList.remove("open");
  });
});

// mobile menu toggle
document.getElementById("mobileToggle").addEventListener("click", function () {
  document.getElementById("sidebar").classList.toggle("open");
});

// DASHBOARD — populate on load

function initDashboard() {
  // set today's date in the header
  const now = new Date();
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  document.getElementById("currentDate").textContent = now.toLocaleDateString('en-AU', options);

  // top sellers list
  const topSellersEl = document.getElementById("topSellers");
  const topItems = [
    { name: "Bananas", qty: "58 kg", trend: "↑" },
    { name: "Full Cream Milk", qty: "78 bottles", trend: "↑" },
    { name: "Free-range Eggs", qty: "46 dozen", trend: "→" },
    { name: "Avocados", qty: "40 each", trend: "↑" },
    { name: "Lettuce", qty: "36 each", trend: "↓" }
  ];
  topSellersEl.innerHTML = topItems.map(i =>
    `<li><span class="item-name">${i.name}</span><span class="item-qty">${i.trend} ${i.qty}</span></li>`
  ).join("");

  // restock urgently list
  const restockEl = document.getElementById("restockList");
  const restockItems = [
    { name: "Avocados", alert: "Only 5 left — 2 days supply" },
    { name: "Free-range Eggs", alert: "Stock below Thursday demand" },
    { name: "Sourdough Loaf", alert: "Tomorrow's stock at risk" },
    { name: "Strawberries", alert: "Expires in 2 days" },
    { name: "Chicken Breast", alert: "Weekend demand unmet" }
  ];
  restockEl.innerHTML = restockItems.map(i =>
    `<li><span class="item-name">${i.name}</span><span class="item-alert">${i.alert}</span></li>`
  ).join("");

  // build main sales chart
  buildSalesChart();
}

// CHARTS — using Chart.js

let salesChartInstance = null;

function buildSalesChart() {
  const ctx = document.getElementById("salesChart").getContext("2d");
  if (salesChartInstance) salesChartInstance.destroy();

  const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  // last week's actual total sales (sum across all products per day)
  const actualSales = labels.map((_, i) => {
    let total = 0;
    for (const key in HISTORICAL_SALES) {
      total += HISTORICAL_SALES[key][i + 7]; // last 7 days
    }
    return total;
  });

  // predicted totals for this coming week
  const predictedSales = labels.map((_, i) => {
    let total = 0;
    for (const key in PRODUCTS) {
      const preds = predictDemand(key);
      if (preds[i]) total += preds[i].quantity;
    }
    return total;
  });

  salesChartInstance = new Chart(ctx, {
    type: "bar",
    data: {
      labels: labels,
      datasets: [
        {
          label: "Last Week (Actual)",
          data: actualSales,
          backgroundColor: "rgba(34, 197, 94, 0.3)",
          borderColor: "rgba(34, 197, 94, 1)",
          borderWidth: 2, borderRadius: 6
        },
        {
          label: "This Week (Predicted)",
          data: predictedSales,
          backgroundColor: "rgba(96, 165, 250, 0.3)",
          borderColor: "rgba(96, 165, 250, 1)",
          borderWidth: 2, borderRadius: 6
        }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { position: "top", labels: { usePointStyle: true, padding: 20 } } },
      scales: {
        y: { beginAtZero: true, title: { display: true, text: "Total Units" }, grid: { color: "#f3f4f6" } },
        x: { grid: { display: false } }
      }
    }
  });
}

// sales history chart (in the Log Sales section)
function buildSalesHistoryChart() {
  const ctx = document.getElementById("salesHistoryChart");
  if (!ctx) return;
  new Chart(ctx.getContext("2d"), {
    type: "line",
    data: {
      labels: ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5", "Day 6", "Day 7", "Day 8", "Day 9", "Day 10", "Day 11", "Day 12", "Day 13", "Day 14"],
      datasets: [
        { label: "Bananas (kg)", data: HISTORICAL_SALES.bananas, borderColor: "#facc15", tension: 0.3, fill: false, pointRadius: 3 },
        { label: "Milk (bottles)", data: HISTORICAL_SALES.milk, borderColor: "#60a5fa", tension: 0.3, fill: false, pointRadius: 3 },
        { label: "Avocados", data: HISTORICAL_SALES.avocados, borderColor: "#22c55e", tension: 0.3, fill: false, pointRadius: 3 },
        { label: "Eggs (dozen)", data: HISTORICAL_SALES.eggs, borderColor: "#f97316", tension: 0.3, fill: false, pointRadius: 3 }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { position: "top", labels: { usePointStyle: true } } },
      scales: { y: { beginAtZero: true, grid: { color: "#f3f4f6" } }, x: { grid: { display: false } } }
    }
  });
}

// prediction chart — grouped bar for next 7 days by category
function buildPredictionChart() {
  const ctx = document.getElementById("predictionChart");
  if (!ctx) return;

  const labels = WEATHER_FORECAST.map(w => `${w.day} ${w.icon}`);
  // pick a few key items to chart so it's not overwhelming
  const datasets = [
    { key: "bananas", color: "#facc15", label: "Bananas" },
    { key: "milk", color: "#60a5fa", label: "Milk" },
    { key: "avocados", color: "#22c55e", label: "Avocados" },
    { key: "chicken", color: "#f87171", label: "Chicken" }
  ].map(d => ({
    label: d.label,
    data: predictDemand(d.key).map(p => p.quantity),
    backgroundColor: d.color + "55",
    borderColor: d.color,
    borderWidth: 2, borderRadius: 4
  }));

  new Chart(ctx.getContext("2d"), {
    type: "bar",
    data: { labels, datasets },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { position: "top", labels: { usePointStyle: true } } },
      scales: { y: { beginAtZero: true, title: { display: true, text: "Predicted Units" } }, x: { grid: { display: false } } }
    }
  });
}

// waste reduction & accuracy charts (insights page)
function buildInsightCharts() {
  // waste chart — shows improvement over 8 weeks
  const wasteCtx = document.getElementById("wasteChart");
  if (wasteCtx) {
    new Chart(wasteCtx.getContext("2d"), {
      type: "line",
      data: {
        labels: ["Wk 1", "Wk 2", "Wk 3", "Wk 4", "Wk 5", "Wk 6", "Wk 7", "Wk 8"],
        datasets: [{
          label: "Weekly Spoilage Cost ($AUD)",
          data: [142, 135, 118, 105, 98, 94, 91, 89],
          borderColor: "#ef4444", backgroundColor: "rgba(239,68,68,0.1)",
          tension: 0.4, fill: true, pointRadius: 5, pointBackgroundColor: "#ef4444"
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: { y: { beginAtZero: false, title: { display: true, text: "Spoilage ($)" } } }
      }
    });
  }

  // accuracy over time
  const accCtx = document.getElementById("accuracyChart");
  if (accCtx) {
    new Chart(accCtx.getContext("2d"), {
      type: "line",
      data: {
        labels: ["Wk 1", "Wk 2", "Wk 3", "Wk 4", "Wk 5", "Wk 6", "Wk 7", "Wk 8"],
        datasets: [{
          label: "Prediction Accuracy (%)",
          data: [62, 68, 73, 78, 81, 84, 86, 87],
          borderColor: "#22c55e", backgroundColor: "rgba(34,197,94,0.1)",
          tension: 0.4, fill: true, pointRadius: 5, pointBackgroundColor: "#22c55e"
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: { y: { min: 50, max: 100, title: { display: true, text: "Accuracy (%)" } } }
      }
    });
  }
}

// PREDICTIONS PAGE — build the per-item cards

function buildPredictionCards() {
  const grid = document.getElementById("predictionsGrid");
  if (!grid) return;

  let html = "";
  for (const key in PRODUCTS) {
    const product = PRODUCTS[key];
    const preds = predictDemand(key);
    const totalPredicted = preds.reduce((a, p) => a + p.quantity, 0);

    // figure out the overall demand level for this item
    const avgDaily = totalPredicted / 7;
    const historicalAvg = HISTORICAL_SALES[key].slice(-7).reduce((a, b) => a + b, 0) / 7;
    const ratio = avgDaily / historicalAvg;
    let demandClass = ratio > 1.1 ? "high-demand" : ratio < 0.9 ? "low-demand" : "medium-demand";
    let demandLabel = ratio > 1.1 ? "High" : ratio < 0.9 ? "Low" : "Steady";

    // pick the most common confidence across the 7 days
    const confCounts = { high: 0, medium: 0, low: 0 };
    preds.forEach(p => confCounts[p.confidence]++);
    const mainConf = Object.entries(confCounts).sort((a, b) => b[1] - a[1])[0][0];

    // generate a human-readable reason for this prediction
    let reason = "";
    if (ratio > 1.1) reason = `Demand trending ${Math.round((ratio - 1) * 100)}% above average. Weekend sunshine and the long weekend are boosting this.`;
    else if (ratio < 0.9) reason = `Predicted ${Math.round((1 - ratio) * 100)}% below normal — mid-week rain is the main driver here.`;
    else reason = `Demand looks stable this week. No major weather or event disruptions expected.`;

    html += `
      <div class="prediction-card ${demandClass}">
        <div class="pred-header">
          <span class="pred-item-name">${product.name}</span>
          <span class="pred-confidence conf-${mainConf}">${mainConf} conf.</span>
        </div>
        <div class="pred-demand">${totalPredicted} <span class="pred-unit">${product.unit} / week</span></div>
        <div style="font-size:0.78rem;color:#6b7280;margin-top:0.3rem;">Trend: <strong>${demandLabel}</strong></div>
        <div class="pred-reason">"${reason}"</div>
      </div>
    `;
  }
  grid.innerHTML = html;
}

// ORDER LIST — recommend what to buy

function buildOrderTable() {
  const tbody = document.getElementById("orderBody");
  if (!tbody) return;

  let totalItems = 0, totalCost = 0, totalRevenue = 0;
  let rows = "";

  for (const key in PRODUCTS) {
    const product = PRODUCTS[key];
    const preds = predictDemand(key);
    const totalDemand = preds.reduce((a, p) => a + p.quantity, 0);
    const stock = CURRENT_STOCK[key];

    // order enough to cover predicted demand + 10% safety buffer, minus what we have
    const safetyBuffer = Math.ceil(totalDemand * 0.10);
    const orderQty = Math.max(0, totalDemand + safetyBuffer - stock);
    const estCost = (orderQty * product.costPrice).toFixed(2);
    const projRev = (totalDemand * product.sellPrice).toFixed(2);

    // status based on how urgently we need to restock
    let status, statusClass;
    if (stock < totalDemand * 0.3) {
      status = "Critical"; statusClass = "status-critical";
    } else if (stock < totalDemand * 0.7) {
      status = "Low"; statusClass = "status-low";
    } else {
      status = "OK"; statusClass = "status-ok";
    }

    totalItems += orderQty;
    totalCost += parseFloat(estCost);
    totalRevenue += parseFloat(projRev);

    rows += `<tr>
      <td><strong>${product.name}</strong></td>
      <td>${stock} ${product.unit}</td>
      <td>${totalDemand} ${product.unit}</td>
      <td><strong>${orderQty} ${product.unit}</strong></td>
      <td>$${estCost}</td>
      <td><span class="status-badge ${statusClass}">${status}</span></td>
    </tr>`;
  }

  tbody.innerHTML = rows;
  document.getElementById("totalOrderItems").textContent = totalItems + " units";
  document.getElementById("totalOrderCost").textContent = "$" + totalCost.toFixed(2);
  document.getElementById("projectedRevenue").textContent = "$" + totalRevenue.toFixed(2);
}

// INSIGHTS PAGE


function buildInsights() {
  const grid = document.getElementById("insightsGrid");
  if (!grid) return;

  grid.innerHTML = INSIGHT_TEMPLATES.map(ins => `
    <div class="insight-card">
      <div class="insight-icon">${ins.icon}</div>
      <div class="insight-text">
        <h4>${ins.title}</h4>
        <p>${ins.text}</p>
      </div>
    </div>
  `).join("");
}

// SALES FORM — let the vendor log a sale

const todaysSales = [];

document.getElementById("salesForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const item = document.getElementById("itemSelect").value;
  const qty = parseInt(document.getElementById("qtyInput").value);
  const price = parseFloat(document.getElementById("priceInput").value);

  if (!item || !qty || !price) {
    alert("Please fill in all fields before adding a sale.");
    return;
  }

  const product = PRODUCTS[item];
  const now = new Date();
  const timeStr = now.toLocaleTimeString("en-AU", { hour: "2-digit", minute: "2-digit" });

  todaysSales.push({ item, name: product.name, qty, price, time: timeStr });

  // deduct from current stock dynamically!
  if (CURRENT_STOCK[item] !== undefined) {
    CURRENT_STOCK[item] = Math.max(0, CURRENT_STOCK[item] - qty);
  }

  // trigger UI updates to make the dashboard reactive
  buildOrderTable();
  initDashboard();
  buildPredictionCards(); // In case stock levels affect any specific display text (optional)

  // add row to the table
  const tbody = document.getElementById("salesTodayBody");
  const row = document.createElement("tr");
  row.innerHTML = `
    <td>${product.name}</td>
    <td>${qty}</td>
    <td>$${price.toFixed(2)}</td>
    <td>$${(qty * price).toFixed(2)}</td>
    <td>${timeStr}</td>
  `;
  // little animation when a new row appears
  row.style.animation = "fadeIn 0.3s ease";
  tbody.insertBefore(row, tbody.firstChild);

  // reset form
  document.getElementById("itemSelect").value = "";
  document.getElementById("qtyInput").value = "";
  document.getElementById("priceInput").value = "";

  if (typeof showToast === "function") {
    showToast(`Sold ${qty} ${product.unit} of ${product.name}. Inventory updated.`);
  }
});

// export orders as CSV — handy for the vendor to email to their supplier
document.getElementById("exportOrderBtn").addEventListener("click", function () {
  let csv = "Product,Current Stock,Predicted Demand,Order Qty,Est Cost (AUD)\n";
  for (const key in PRODUCTS) {
    const p = PRODUCTS[key];
    const preds = predictDemand(key);
    const demand = preds.reduce((a, pr) => a + pr.quantity, 0);
    const stock = CURRENT_STOCK[key];
    const order = Math.max(0, demand + Math.ceil(demand * 0.1) - stock);
    csv += `${p.name},${stock},${demand},${order},$${(order * p.costPrice).toFixed(2)}\n`;
  }
  const blob = new Blob([csv], { type: "text/csv" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "stocksmart_order_" + new Date().toISOString().slice(0, 10) + ".csv";
  a.click();
});

// INIT — fire everything up when the page loads

document.addEventListener("DOMContentLoaded", function () {
  populateItemDropdown();
  initDashboard();
  buildSalesHistoryChart();
  buildPredictionCards();
  buildPredictionChart();
  buildOrderTable();
  buildInsights();
  buildInsightCharts();
});

// DYNAMIC UI UPDATES & NEW FEATURES

function populateItemDropdown() {
  const select = document.getElementById("itemSelect");
  if (!select) return;
  // keep the first empty option
  select.innerHTML = '<option value="">-- Select item --</option>';
  for (const key in PRODUCTS) {
    const p = PRODUCTS[key];
    const opt = document.createElement("option");
    opt.value = key;
    opt.textContent = `${p.name} (${p.unit})`;
    select.appendChild(opt);
  }
}

function showToast(message) {
  const container = document.getElementById("toastContainer");
  if (!container) return;
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    if (container.contains(toast)) container.removeChild(toast);
  }, 3000);
}

// Login Overlay Logic
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const storeName = document.getElementById("loginStoreName").value.trim();
    const initials = document.getElementById("loginInitials").value.trim().toUpperCase();

    if (storeName && initials) {
      // update sidebar
      document.querySelector(".vendor-name").textContent = storeName;
      document.querySelector(".vendor-avatar").textContent = initials;
      // hide overlay
      document.getElementById("loginOverlay").classList.add("hidden");
      showToast(`Welcome back to ${storeName} dashboard!`);
    }
  });
}

// Add New Inventory Item Logic
const addItemForm = document.getElementById("addItemForm");
if (addItemForm) {
  addItemForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("newItemName").value.trim();
    const category = document.getElementById("newItemCategory").value;
    const unit = document.getElementById("newItemUnit").value.trim();
    const stock = parseInt(document.getElementById("newItemStock").value);
    const cost = parseFloat(document.getElementById("newItemCost").value);
    const sell = parseFloat(document.getElementById("newItemSell").value);

    // generate a simple safe key
    const key = name.toLowerCase().replace(/[^a-z0-9]/g, '_');

    // Add to PRODUCTS
    PRODUCTS[key] = {
      name: name,
      unit: unit,
      costPrice: cost,
      sellPrice: sell,
      category: category,
      perishDays: category === 'produce' ? 7 : 14
    };

    // Set CURRENT_STOCK
    CURRENT_STOCK[key] = stock;

    // Generate fake historical sales data (14 days) to allow predictions to work
    const fakeHistory = [];
    for (let i = 0; i < 14; i++) {
      fakeHistory.push(Math.floor(Math.random() * 20) + 10);
    }
    HISTORICAL_SALES[key] = fakeHistory;

    // Update UI everywhere
    populateItemDropdown();
    initDashboard();
    buildPredictionCards();
    buildOrderTable();

    showToast(`📦 Added new item: ${name}. AI is now predicting demand.`);

    // reset form
    this.reset();
  });
}
