const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const locationBtn = document.getElementById("location-btn");
const weatherDisplay = document.getElementById("weather-display");
const errorMessage = document.getElementById("error-message");

const cityNameDetails = document.getElementById("city-name");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");

// API Key i know we have to hide the API but this is public and free
const apiKey = "0d9a5bb51bdaa2977b57cae7e57779e1"; 

// --- 1. Helper Function to Update UI ---
function updateUI(data) {
    cityNameDetails.innerText = data.name;
    temperature.innerText = `${Math.round(data.main.temp)}°C`; 
    condition.innerText = data.weather[0].main;
    humidity.innerText = `Humidity: ${data.main.humidity}%`;

    updateBackground(data.weather[0].main);

    weatherDisplay.style.display = "block";
    errorMessage.style.display = "none";
}

// --- 2. Helper Function to Update Background ---
function updateBackground(weatherType) {
    let imageUrl = "";
    
    switch(weatherType) {
        case "Clear":
            imageUrl = "https://images.unsplash.com/photo-1601297183305-6df142704ea2?q=80&w=1920";
            break;
        case "Rain":
        case "Drizzle":
        case "Thunderstorm":
            imageUrl = "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?q=80&w=1920";
            break;
        case "Clouds":
            imageUrl = "https://images.unsplash.com/photo-1611928482473-7b27d24eab80?q=80&w=1920";
            break;
        case "Snow":
            imageUrl = "https://images.unsplash.com/photo-1491002052546-bf38f186af56?q=80&w=1920";
            break;
        default:
            imageUrl = "https://images.unsplash.com/photo-1580193769210-b8d1c049a7d9?q=80&w=1920";
    }
    document.body.style.backgroundImage = `url('${imageUrl}')`;
}

// --- 3. Fetch by City Name ---
async function getWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("Not Found");
        const data = await response.json();
        updateUI(data);
    } catch (error) {
        errorMessage.style.display = "block";
        weatherDisplay.style.display = "none";
    }
}

// --- 4. Fetch by Coordinates (Geolocation) ---
async function getWeatherByCoords(lat, lon) {
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
    try {
        const response = await fetch(url);
        const data = await response.json();
        updateUI(data);
    } catch (error) {
        console.error("Location error", error);
    }
}

// --- 5. Event Listeners ---
searchBtn.addEventListener("click", () => {
    if (cityInput.value !== "") getWeather(cityInput.value);
});

cityInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter" && cityInput.value !== "") getWeather(cityInput.value);
});

locationBtn.addEventListener("click", () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position) => {
            getWeatherByCoords(position.coords.latitude, position.coords.longitude);
        }, () => {
            alert("Please enable location access.");
        });
    } else {
        alert("Geolocation not supported.");
    }
});