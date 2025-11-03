const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const weatherResult = document.getElementById('weatherResult');
const errorDiv = document.getElementById('error');

searchBtn.addEventListener('click', getWeather);
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') getWeather();
});

async function getWeather() {
    const city = cityInput.value.trim();
    
    if (!city) {
        showError('Please enter a city name');
        return;
    }

    try {
        // Call our Cloudflare Worker API
        const response = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);
        
        if (!response.ok) {
            throw new Error('City not found or API error');
        }

        const data = await response.json();
        displayWeather(data);
        hideError();
    } catch (error) {
        showError('Unable to fetch weather data. Please try again.');
        hideWeather();
    }
}

function displayWeather(data) {
    const { location, current } = data;
    
    weatherResult.innerHTML = `
        <h2>${location.name}, ${location.country}</h2>
        <div class="temp">${current.temp_c}°C</div>
        <div class="condition">${current.condition.text}</div>
        <img src="${current.condition.icon}" alt="Weather icon">
        <div class="details">
            <div class="detail-item">
                <div class="detail-label">Feels Like</div>
                <div class="detail-value">${current.feelslike_c}°C</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Humidity</div>
                <div class="detail-value">${current.humidity}%</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Wind Speed</div>
                <div class="detail-value">${current.wind_kph} km/h</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">UV Index</div>
                <div class="detail-value">${current.uv}</div>
            </div>
        </div>
    `;
    
    weatherResult.classList.remove('hidden');
}

function showError(message) {
    errorDiv.textContent = message;
    errorDiv.classList.remove('hidden');
}

function hideError() {
    errorDiv.classList.add('hidden');
}

function hideWeather() {
    weatherResult.classList.add('hidden');
}
