const apiKey = "111e70e69aab5b25035058f9623c1fd3"; // paste your OpenWeatherMap key here

function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  const errorMsg = document.getElementById("errorMsg");

  // Check if input is empty
  if (city === "") {
    errorMsg.textContent = "Please enter a city name.";
    return;
  }

  errorMsg.textContent = ""; // clear old errors

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      if (data.cod === "404") {
        errorMsg.textContent = "City not found. Try again.";
        return;
      }
      displayWeather(data);
    })
    .catch(error => {
      errorMsg.textContent = "Something went wrong. Check your connection.";
    });
}

function displayWeather(data) {
  document.getElementById("cityName").textContent = `📍 ${data.name}, ${data.sys.country}`;
  document.getElementById("temperature").textContent = `${Math.round(data.main.temp)}°C`;
  document.getElementById("description").textContent = data.weather[0].description;
  document.getElementById("humidity").textContent = `${data.main.humidity}%`;
  document.getElementById("wind").textContent = `${Math.round(data.wind.speed * 3.6)} km/h`;
  document.getElementById("visibility").textContent = `${(data.visibility / 1000).toFixed(1)} km`;

  const iconCode = data.weather[0].icon;
  document.getElementById("weatherIcon").src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
}

// Allow pressing Enter key to search
document.getElementById("cityInput").addEventListener("keypress", function (e) {
  if (e.key === "Enter") getWeather();
});