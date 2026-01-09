const apiKey = "a116dd6a0a8750d991b5d7ff9fba0ee5";
const apiUrl =
  "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchButton = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");


// const searchBox = document.querySelector(".search input");
// searchBox.addEventListener("keyup", (event) => {
//   if (event.key == "Enter") {
//     console.log(searchBox)
//     checkWeather(searchBox.value);
//   }
// });

// const searchButton = document.querySelector(".search button");
// searchButton.addEventListener("click", () => {
//   checkWeather(searchBox.value);
// });
let city = "New York";
checkWeather(city);

async function checkWeather(city) {
  const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
  const data = await response.json();
  document.querySelector(".city").innerHTML = data.name;
  document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
  document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
  document.querySelector(".wind").innerHTML = data.wind.speed + "km/h";
  console.log(data);
  if(data.weather[0].main == "Clouds"){
    weatherIcon.src = "../image/clouds.png";
  }
  else if(data.weather[0].main == "Clear"){
    weatherIcon.src = "../image/clear.png";
  }
  else if(data.weather[0].main == "Rain"){
    weatherIcon.src = "../image/rain.png";
  }
  else if(data.weather[0].main == "Drizzle"){
    weatherIcon.src = "../image/drizzle.png";
  }
  else if(data.weather[0].main == "Mist"){
    weatherIcon.src = "../image/mist.png";
  }
}

searchButton.addEventListener("click", () => {
  checkWeather(searchBox.value);
});

searchBox.addEventListener("keyup", (event) => {
  if (event.key == "Enter") {
    checkWeather(searchBox.value);
  }
});

