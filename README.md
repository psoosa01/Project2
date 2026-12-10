# Weatherly

A clean, minimalist, responsive weather web application that retrieves live
weather data from the [OpenWeatherMap API](https://openweathermap.org/api).

## Features

- Enter a city and country to look up live weather
- Supply your own OpenWeatherMap API key through the UI (nothing is hard-coded)
- Displays location name, current temperature, weather condition, and additional
  details (feels like, humidity, wind speed, pressure)
- Shows clear error messages for invalid API keys, unknown locations, and
  request failures
- Fully responsive and works on mobile and desktop
- Supports dark mode (respects system preference)

## Project Structure

```
WeatherApp/
├── index.html   # Application markup
├── style.css    # Styles (minimalist, responsive, dark mode)
├── script.js    # OpenWeatherMap API integration and UI logic
└── README.md    # This file
```

## How to Run

1. Clone or download this repository.
2. Open `index.html` in any modern web browser. No build step or server is
   required — it is a static frontend application.

   ```bash
   # Example: open in the default browser
   start index.html    # Windows
   open index.html     # macOS
   xdg-open index.html # Linux
   ```

3. Enter your OpenWeatherMap API key. You can get a free key at
   https://home.openweathermap.org/api_keys
4. Enter a city and optional country code (e.g. `London`, `GB`), then click
   **Get Weather**.

## API Key

Weatherly does not ship with an API key. You must provide your own
OpenWeatherMap API key via the input field on the page. The key is used only
for the live request and is not stored or transmitted anywhere except to the
OpenWeatherMap API.

## License

MIT
