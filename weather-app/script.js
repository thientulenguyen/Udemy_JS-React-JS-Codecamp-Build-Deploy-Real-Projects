const weatherData = document.querySelector(".weatherData")
const city = document.querySelector(".city")
const dataDetails = document.querySelector(".dataDetails")
const apiKey = "c5dc67a65da8a0d6cf233f0272f25cd5";

weatherData.addEventListener("submit", async event => {
    event.preventDefault();

    const cityName = city.value;

    if(cityName){
        try {
            const weatherDetails = await getWeatherData(cityName);
            displayWeatherDetails(weatherDetails);
        } catch (error) {
            console.error(error);
            displayError(error);
        }
    } else {
        displayError("Please enter a city name")
    }
})

async function getWeatherData(cityName) {
    const myApiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}`

    const response =  await fetch(myApiUrl);
    console.log(response);
    
    if(!response.ok){
        throw new Error(`${cityName} is not a city name`);
    }
    return await response.json();
}

function displayWeatherDetails(dataInfo) {
    console.log(dataInfo);
    
    const {name: city, 
           main: {temp, humidity},
           weather: [{description, id}]} = dataInfo;
    
    dataDetails.textContent = "";
    dataDetails.style.display = "flex";

    const displayCity = document.createElement("h1");
    const displayTemp = document.createElement("p");
    const displayHumidity = document.createElement("p");
    const weatherDesc = document.createElement("p");
    const weatherImg = document.createElement("p");    
    
    displayCity.textContent = city;
    displayTemp.textContent = `${(temp - 273.15).toFixed(1)}°C`;
    displayHumidity.textContent = `Humidity: ${humidity}%`;
    weatherDesc.textContent = description;
    weatherImg.textContent = getWeatherImg(id);

    displayTemp.classList.add("displayTemp");
    displayHumidity.classList.add("displayHumidity");
    weatherDesc.classList.add("weatherDesc");
    weatherImg.classList.add("weatherImg");

    dataDetails.appendChild(displayCity);
    dataDetails.appendChild(displayTemp);
    dataDetails.appendChild(displayHumidity);
    dataDetails.appendChild(weatherDesc);
    dataDetails.appendChild(weatherImg);
}

function getWeatherImg(weatherId) {
    switch (true) {
        case (weatherId >= 200 && weatherId < 300):
            return "⛈️";
        case (weatherId >= 300 && weatherId < 400):
            return "🌦️";
        case (weatherId >= 500 && weatherId < 600):
            return "🌧️";
        case (weatherId >= 600 && weatherId < 700):
            return "🌨️";
        case (weatherId >= 700 && weatherId < 800):
            return "🌫️";
        case (weatherId === 800):
            return "☀️";
        case (weatherId >= 801 && weatherId < 810):
            return "☁️";
        default:
            return "🌏";
    }
}

function displayError(message) {
    const noCityName = document.createElement("p");
    noCityName.textContent = message;
    noCityName.classList.add("noCityName");
    dataDetails.textContent = "";
    dataDetails.style.display = "flex";
    dataDetails.appendChild(noCityName);
}
