const apiKey = "86b554f016ab32f0e90ae093be95bcf9"; 

async function getWeather() {
    const city = document.getElementById("city").value;
    const error = document.getElementById("error");

    if (city === "") {
        error.innerText = "Please enter a city name!";
        return;
    }

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
        );

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        document.getElementById("cityName").innerText = data.name;
        document.getElementById("temp").innerText = `🌡 Temperature: ${data.main.temp}°C`;
        document.getElementById("condition").innerText = `🌥 Condition: ${data.weather[0].main}`;
        document.getElementById("humidity").innerText = `💧 Humidity: ${data.main.humidity}%`;
        document.getElementById("wind").innerText = `💨 Wind Speed: ${data.wind.speed} m/s`;

        error.innerText = "";

    } catch (err) {
        error.innerText = "❌ City not found. Try again!";
    }
}