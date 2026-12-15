const citySelect = document.getElementById("city");
const weatherButton = document.getElementById("get-weather-btn");
const weatherReport = document.getElementById("weather-report");
const weatherIcon = document.getElementById("weather-icon");
const iconUnavailable = document.getElementById("icon-unavailable");
const temperatureUnit = document.getElementById("temperature-unit");

let latestRequest = 0;

async function getWeather(city) {
  try {
    const response = await fetch(
      `https://weather-proxy.freecodecamp.rocks/api/city/${city}`
    );

    if (response.ok === false) {
      throw new Error(`Weather request failed (HTTP ${response.status}).`);
    }

    const data = await response.json();
    if (!data || typeof data !== "object" || Array.isArray(data) || data.error) {
      throw new Error("The weather API returned an invalid response.");
    }

    return data;
  } catch (error) {
    console.error(error);
    return undefined;
  }
}

async function showWeather(city) {
  if (!city) return;

  const request = ++latestRequest;
  const data = await getWeather(city);

  if (request !== latestRequest) return;

  if (!data) {
    alert("Something went wrong, please try again later");
    return;
  }

  const conditions = data.weather?.[0];
  const values = {
    "main-temperature": data.main?.temp,
    "feels-like": data.main?.feels_like,
    humidity: data.main?.humidity,
    wind: data.wind?.speed,
    "wind-gust": data.wind?.gust,
    "weather-main": conditions?.main,
    location: data.name,
  };

  for (const [id, value] of Object.entries(values)) {
    document.getElementById(id).textContent = value ?? "N/A";
  }

  const iconUrl = conditions?.icon;
  if (iconUrl) {
    weatherIcon.src = iconUrl;
  } else {
    weatherIcon.removeAttribute("src");
  }

  weatherIcon.hidden = !iconUrl;
  iconUnavailable.hidden = Boolean(iconUrl);
  temperatureUnit.hidden = data.main?.temp == null;
  weatherReport.hidden = false;
}

weatherButton.addEventListener("click", () => {
  showWeather(citySelect.value);
});
