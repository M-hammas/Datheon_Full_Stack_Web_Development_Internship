// ======================================
// Weather Dashboard Pro
// Part 1
// ======================================

const apiKey = "7f5aab7dc4b57e863a590d04c1eaf25a";

// Elements
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const locationBtn = document.getElementById("locationBtn");
const themeBtn = document.getElementById("themeBtn");
const suggestions = document.getElementById("suggestions");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const pressure = document.getElementById("pressure");
const visibility = document.getElementById("visibility");
const feelsLike = document.getElementById("feelsLike");
const clouds = document.getElementById("clouds");
const sunrise = document.getElementById("sunrise");
const sunset = document.getElementById("sunset");
const weatherIcon = document.getElementById("weatherIcon");
const forecastCards = document.getElementById("forecastCards");

// Search Button
searchBtn.addEventListener("click", () => {
    getWeather(cityInput.value);
});

// Enter Key
cityInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        getWeather(cityInput.value);
    }
});

// Current Location
locationBtn.addEventListener("click", () => {
    if (!navigator.geolocation) {
        alert("Geolocation not supported");
        return;
    }

    navigator.geolocation.getCurrentPosition(async (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        getWeatherByLocation(lat, lon);
    });
});

// Dark Mode
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});
// ======================================
// Weather Dashboard Pro
// Part 2
// ======================================

// Get Weather by City
async function getWeather(city) {

    if (city.trim() === "") {
        alert("Please enter a city name.");
        return;
    }

    try {

        // Get latitude & longitude
        const geoUrl = `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=1&appid=${apiKey}`;

        const geoResponse = await fetch(geoUrl);
        const geoData = await geoResponse.json();

        if (geoData.length === 0) {
            alert("City not found.");
            return;
        }

        const lat = geoData[0].lat;
        const lon = geoData[0].lon;

        getWeatherByLocation(lat, lon);

    } catch (error) {

        console.log(error);
        alert("Something went wrong.");

    }

}

// Get Weather by Latitude & Longitude
async function getWeatherByLocation(lat, lon) {

    try {

        const url =
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

        const response = await fetch(url);
        const data = await response.json();

        updateWeather(data);

        getForecast(lat, lon);

    } catch (error) {

        console.log(error);

        alert("Unable to fetch weather.");

    }

}

// Update Weather Data
function updateWeather(data) {

    cityName.innerHTML = `${data.name}, ${data.sys.country}`;

    temperature.innerHTML =
    `${Math.round(data.main.temp)}°C`;

    description.innerHTML =
    data.weather[0].description;

    feelsLike.innerHTML =
    `${Math.round(data.main.feels_like)}°C`;

    humidity.innerHTML =
    `${data.main.humidity}%`;

    wind.innerHTML =
    `${data.wind.speed} m/s`;

    pressure.innerHTML =
    `${data.main.pressure} hPa`;

    visibility.innerHTML =
    `${(data.visibility/1000).toFixed(1)} km`;

    clouds.innerHTML =
    `${data.clouds.all}%`;

    weatherIcon.src =
    `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    const sunriseTime =
    new Date(data.sys.sunrise * 1000);

    sunrise.innerHTML =
    sunriseTime.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });

    const sunsetTime =
    new Date(data.sys.sunset * 1000);

    sunset.innerHTML =
    sunsetTime.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });

}
// ======================================
// Weather Dashboard Pro
// Part 3
// ======================================

// 5-Day Forecast
async function getForecast(lat, lon) {

    const url =
    `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

    try {

        const response = await fetch(url);
        const data = await response.json();

        forecastCards.innerHTML = "";

        const dailyData = data.list.filter(item =>
            item.dt_txt.includes("12:00:00")
        );

        dailyData.forEach(day => {

            const date = new Date(day.dt * 1000);

            const card = document.createElement("div");

            card.className = "forecast-card";

            card.innerHTML = `
                <h3>${date.toLocaleDateString("en-US",{weekday:"short"})}</h3>
                <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png">
                <p>${Math.round(day.main.temp)}°C</p>
                <p>${day.weather[0].description}</p>
            `;

            forecastCards.appendChild(card);

        });

    } catch(error){

        console.log(error);

    }

}

// ===========================
// City Suggestions
// ===========================

cityInput.addEventListener("input", async () => {

    const city = cityInput.value.trim();

    if(city.length < 2){

        suggestions.style.display="none";

        return;

    }

    const url =
    `https://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=5&appid=${apiKey}`;

    const response = await fetch(url);

    const data = await response.json();

    suggestions.innerHTML="";

    if(data.length===0){

        suggestions.style.display="none";

        return;

    }

    data.forEach(place=>{

        const li=document.createElement("li");

        li.innerHTML=`📍 ${place.name}, ${place.country}`;

        li.onclick=()=>{

            cityInput.value=place.name;

            suggestions.style.display="none";

            getWeather(place.name);

        };

        suggestions.appendChild(li);

    });

    suggestions.style.display="block";

});

// Hide Suggestions

document.addEventListener("click",(e)=>{

    if(!e.target.closest(".search-box")){

        suggestions.style.display="none";

    }

});

// Load Default City

window.onload=()=>{

    getWeather("London");

};