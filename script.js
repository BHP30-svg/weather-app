// 1. Get the elements from the page
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const result = document.getElementById("result");

// 2. Function that gets the weather for a city
async function getWeather(city) {
  result.textContent = "Loading...";

  try {
    // First API call: find the city's coordinates
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;
    const geoResponse = await fetch(geoUrl);
    const geoData = await geoResponse.json();

    if (!geoData.results) {
      result.textContent = "City not found.";
      return;
    }

    const { latitude, longitude, name, country } = geoData.results[0];

    // Second API call: get the weather at those coordinates
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
    const weatherResponse = await fetch(weatherUrl);
    const weatherData = await weatherResponse.json();
    const weather = weatherData.current_weather;

    // 3. Show the result on the page
    result.innerHTML = `
      <h2>${name}, ${country}</h2>
      <p>Temperature: ${weather.temperature} °C</p>
      <p>Wind speed: ${weather.windspeed} km/h</p>
    `;
  } catch (error) {
    result.textContent = "Something went wrong. Check your connection.";
  }
}

// 4. Run the function when the button is clicked
searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();

  if (city === "") {
    result.textContent = "Please enter a city.";
    return;
  }

  getWeather(city);
});
cityInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    searchBtn.click();
  }
});