// FAQ ACCORDION
const questions = document.querySelectorAll('.question');

questions.forEach(q => {
    q.addEventListener('click', () => {
        const answer = q.nextElementSibling;

        // Toggle visibility
        if (answer.style.display === "block") {
            answer.style.display = "none";
        } else {
            answer.style.display = "block";
        }
    });
});


// WEATHER API FOR RUSH
function loadWeather() {
    // Rush, Co. Dublin coordinates
    const latitude = 53.5223;
    const longitude = -6.0938;

    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            const weather = data.current_weather;
            const temp = weather.temperature;
            const wind = weather.windspeed;

            document.getElementById("weatherInfo").innerHTML =
                `Temperature: ${temp}°C<br>Wind Speed: ${wind} km/h`;
        })
        .catch(error => {
            document.getElementById("weatherInfo").innerHTML =
                "Weather data unavailable right now.";
        });
}

// Run weather function when page loads
window.onload = loadWeather;


