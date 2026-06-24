const WEATHER_API_KEY = "0aae10adfb47d3f1eb5dd5f122cc04f4";
const NEWS_API_KEY = "6531a242048dbb83de0b03e0175ad0d3";

async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();

  if (!city) {
    alert("Please enter a city name");
    return;
  }

  try {
    const weatherURL = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${WEATHER_API_KEY}&units=metric`;

    const response = await fetch(weatherURL);
    const data = await response.json();

    if (!response.ok) {
      alert(data.message);
      return;
    }

    document.getElementById("cityName").innerText =
      `${data.name}, ${data.sys.country}`;

    document.getElementById("temp").innerText =
      `${Math.round(data.main.temp)}°C`;

    document.getElementById("condition").innerText =
      data.weather[0].description;

    document.getElementById("humidity").innerText = `${data.main.humidity}%`;

    document.getElementById("wind").innerText = `${data.wind.speed} m/s`;

    document.getElementById("feelsLike").innerText =
      `${Math.round(data.main.feels_like)}°C`;

    document.getElementById("weatherIcon").src =
      `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

    await getNews(city);
  } catch (error) {
    console.error(error);
    alert("Failed to fetch weather data");
  }
}

async function getNews(city) {
  const newsContainer = document.getElementById("newsContainer");

  newsContainer.innerHTML = "<p>Loading news...</p>";

  try {
    const response = await fetch(
      `https://gnews.io/api/v4/search?q=${encodeURIComponent(city)}&lang=en&max=5&apikey=${NEWS_API_KEY}`,
    );

    const data = await response.json();

    newsContainer.innerHTML = "";

    if (!data.articles || data.articles.length === 0) {
      newsContainer.innerHTML = "<p>No news available.</p>";
      return;
    }

    data.articles.forEach((article) => {
      newsContainer.innerHTML += `
                <div class="news-card">
                    <a href="${article.url}" target="_blank">
                        ${article.title}
                    </a>
                    <p>${article.description || ""}</p>
                </div>
            `;
    });
  } catch (error) {
    console.error(error);
    newsContainer.innerHTML = "<p>Failed to load news.</p>";
  }
}

document.getElementById("cityInput").addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    getWeather();
  }
});

window.onload = () => {
  document.getElementById("cityInput").value = "Delhi";
  getWeather();
};
