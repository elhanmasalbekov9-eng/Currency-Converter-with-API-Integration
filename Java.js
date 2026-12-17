const fromCurrency = document.getElementById("from-currency");
const toCurrency = document.getElementById("to-currency");
const fromAmount = document.getElementById("from-amount");
const toAmount = document.getElementById("to-amount");
const fromFlag = document.getElementById("from-flag");
const toFlag = document.getElementById("to-flag");
const rateDisplay = document.getElementById("rate-display");
const swapBtn = document.getElementById("swap-btn");
const keypad = document.getElementById("keypad");

// Сборка адресов по частям, чтобы ничего не обрезалось
const API_URL = ["https://", "open.", "er-api.com", "/v6/latest/"].join("");
const FLAG_URL = ["https://", "flagcdn.com", "/w80/"].join("");

const currencies = {
  SGD: "sg",
  USD: "us",
  EUR: "eu",
  RUB: "ru",
  KGS: "kg",
  KZT: "kz",
  GBP: "gb",
  JPY: "jp",
  CNY: "cn"
};

let currentRates = {};

function initCurrencies() {
  Object.keys(currencies).forEach((code) => {
    fromCurrency.add(new Option(code, code));
    toCurrency.add(new Option(code, code));
  });

  fromCurrency.value = "SGD";
  toCurrency.value = "USD";
}

function updateFlags() {
  const fromCode = currencies[fromCurrency.value];
  const toCode = currencies[toCurrency.value];
  fromFlag.src = FLAG_URL + fromCode + ".png";
  toFlag.src = FLAG_URL + toCode + ".png";
}

async function fetchRates() {
  const base = fromCurrency.value;
  rateDisplay.textContent = "Updating rate...";

  try {
    const res = await fetch(API_URL + base);
    const data = await res.json();

    if (data && data.result === "success") {
      currentRates = data.rates;
      calculate();
    } else {
      rateDisplay.textContent = "Failed to load rate";
    }
  } catch (err) {
    rateDisplay.textContent = "Connection error";
    console.error("API Error:", err);
  }
}

function calculate() {
  const from = fromCurrency.value;
  const to = toCurrency.value;
  const rate = currentRates[to];

  if (!rate) return;

  const amount = parseFloat(fromAmount.value) || 0;
  const converted = amount * rate;

  toAmount.value = converted.toFixed(2);
  rateDisplay.textContent = `1 ${from} = ${rate.toFixed(4)} ${to}`;
}

swapBtn.addEventListener("click", () => {
  swapBtn.classList.toggle("rotated");
  const temp = fromCurrency.value;
  fromCurrency.value = toCurrency.value;
  toCurrency.value = temp;

  updateFlags();
  fetchRates();
});

fromCurrency.addEventListener("change", () => {
  updateFlags();
  fetchRates();
});

toCurrency.addEventListener("change", () => {
  updateFlags();
  calculate();
});

fromAmount.addEventListener("input", calculate);

fromAmount.addEventListener("focus", () => {
  keypad.classList.add("active");
});

document.addEventListener("click", (e) => {
  if (!keypad.contains(e.target) && e.target !== fromAmount) {
    keypad.classList.remove("active");
  }
});

keypad.querySelectorAll("button").forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.key;
    let val = fromAmount.value;

    if (key === "back") {
      val = val.slice(0, -1);
    } else if (key === ".") {
      if (!val.includes(".")) {
        val = val === "" ? "0." : val + ".";
      }
    } else {
      val = val === "0" ? key : val + key;
    }

    fromAmount.value = val;
    calculate();
  });
});

initCurrencies();
updateFlags();
fetchRates();
// Установка эмодзи во вкладку браузера (favicon)
const canvas = document.createElement("canvas");
canvas.width = 64;
canvas.height = 64;
const ctx = canvas.getContext("2d");
ctx.font = "52px serif";
ctx.fillText("💰", 4, 52);

const favicon = document.createElement("link");
favicon.rel = "icon";
favicon.href = canvas.toDataURL();
document.head.appendChild(favicon);
