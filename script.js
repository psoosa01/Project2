const API_BASE = "https://api.openweathermap.org/data/2.5/weather";

const form = document.getElementById("weather-form");
const cityInput = document.getElementById("city");
const countryInput = document.getElementById("country");
const apiKeyInput = document.getElementById("api-key");
const submitBtn = document.getElementById("get-weather");

const resultCard = document.getElementById("weather-result");
const errorMessage = document.getElementById("error-message");

const locationEl = document.getElementById("location-name");
const conditionEl = document.getElementById("weather-condition");
const tempEl = document.getElementById("temperature");
const iconEl = document.getElementById("weather-icon");
const feelsLikeEl = document.getElementById("feels-like");
const humidityEl = document.getElementById("humidity");
const windSpeedEl = document.getElementById("wind-speed");
const pressureEl = document.getElementById("pressure");

const WEATHER_ICONS = {
  "01d": "☀️",
  "01n": "🌙",
  "02d": "⛅",
  "02n": "☁️",
  "03d": "☁️",
  "03n": "☁️",
  "04d": "☁️",
  "04n": "☁️",
  "09d": "🌧️",
  "09n": "🌧️",
  "10d": "🌦️",
  "10n": "🌦️",
  "11d": "⛈️",
  "11n": "⛈️",
  "13d": "❄️",
  "13n": "❄️",
  "50d": "🌫️",
  "50n": "🌫️"
};

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.classList.remove("hidden");
  resultCard.classList.add("hidden");
}

function hideError() {
  errorMessage.classList.add("hidden");
}

function showResult() {
  resultCard.classList.remove("hidden");
}

function setLoading(loading) {
  submitBtn.disabled = loading;
  submitBtn.textContent = loading ? "Fetching..." : "Get Weather";
}

function capitalize(str) {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}

async function fetchWeather(city, country, apiKey) {
  const query = country ? `${city},${country}` : city;
  const url = new URL(API_BASE);
  url.searchParams.set("q", query);
  url.searchParams.set("appid", apiKey);
  url.searchParams.set("units", "metric");

  const response = await fetch(url);

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    const message = body.message || `Request failed (${response.status})`;
    throw new Error(message);
  }

  return response.json();
}

function renderWeather(data) {
  const name = data.name || "--";
  const sysCountry = data.sys && data.sys.country ? data.sys.country : "";
  const location = sysCountry ? `${name}, ${sysCountry}` : name;

  const main = data.main || {};
  const weather = (data.weather && data.weather[0]) || {};
  const wind = data.wind || {};

  const iconCode = weather.icon || "";
  const icon = WEATHER_ICONS[iconCode] || "🌡️";

  locationEl.textContent = location;
  conditionEl.textContent = capitalize(weather.description || "--");
  tempEl.textContent = Math.round(main.temp || 0);
  iconEl.textContent = icon;
  feelsLikeEl.textContent = Math.round(main.feels_like || 0);
  humidityEl.textContent = main.humidity || "--";
  windSpeedEl.textContent = Math.round(wind.speed || 0);
  pressureEl.textContent = main.pressure || "--";

  showResult();
  hideError();
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const city = cityInput.value.trim();
  const country = countryInput.value.trim().toUpperCase();
  const apiKey = apiKeyInput.value.trim();

  if (!city) {
    showError("Please enter a city.");
    return;
  }
  if (!apiKey) {
    showError("Please enter your OpenWeatherMap API key.");
    return;
  }

  hideError();
  resultCard.classList.add("hidden");
  setLoading(true);

  try {
    const data = await fetchWeather(city, country, apiKey);
    renderWeather(data);
  } catch (error) {
    let message = "Failed to fetch weather. Please try again.";
    if (error.message) {
      const lower = error.message.toLowerCase();
      if (lower.includes("invalid api key") || lower.includes("401")) {
        message = "Invalid API key. Please check your OpenWeatherMap API key.";
      } else if (lower.includes("city not found") || lower.includes("not found") || lower.includes("404")) {
        message = `Location "${city}${country ? ", " + country : ""}" could not be found.`;
      } else if (lower.includes("network") || lower.includes("failed to fetch")) {
        message = "Network error. Please check your internet connection.";
      } else {
        message = error.message;
      }
    }
    showError(message);
  } finally {
    setLoading(false);
  }
});
