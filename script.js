// =======================
// API KEY
// =======================

const API_KEY = "97194954caf9fb480586fb582d010799";

// =======================
// DOM ELEMENTS
// =======================

const cityInput =
document.getElementById("cityInput");

const searchBtn =
document.getElementById("searchBtn");

const locationBtn =
document.getElementById("locationBtn");

const city =
document.getElementById("city");

const temperature =
document.getElementById("temperature");

const condition =
document.getElementById("condition");

const humidity =
document.getElementById("humidity");

const wind =
document.getElementById("wind");

const weatherIcon =
document.getElementById("weatherIcon");

const errorMessage =
document.getElementById("errorMessage");

// =======================
// EVENTS
// =======================

searchBtn.addEventListener(
"click",
()=>{
    const cityName =
    cityInput.value.trim();

    if(cityName!==""){
        getWeather(cityName);
    }
}
);

cityInput.addEventListener(
"keypress",
(e)=>{
    if(e.key==="Enter"){
        searchBtn.click();
    }
}
);

locationBtn.addEventListener(
"click",
getCurrentLocation
);
// =======================
// GET WEATHER
// =======================

async function getWeather(cityName){

try{

errorMessage.textContent = "";

const response =
await fetch(
`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`
);

if(!response.ok){
throw new Error("City not found");
}

const data =
await response.json();

updateUI(data);

}
catch(error){

errorMessage.textContent =
"City not found. Please try again.";

}

}

// =======================
// UPDATE UI
// =======================

function updateUI(data){

city.textContent =
data.name;

temperature.textContent =
`${Math.round(data.main.temp)}°C`;

condition.textContent =
data.weather[0].main;

humidity.textContent =
`${data.main.humidity}%`;

wind.textContent =
`${data.wind.speed} km/h`;

setWeatherIcon(
data.weather[0].main
);

}
// =======================
// CURRENT LOCATION
// =======================

function getCurrentLocation(){

if(navigator.geolocation){

navigator.geolocation.getCurrentPosition(

async(position)=>{

const lat =
position.coords.latitude;

const lon =
position.coords.longitude;

const response =
await fetch(
`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
);

const data =
await response.json();

updateUI(data);

},

()=>{
errorMessage.textContent =
"Location access denied.";
}

);

}else{

errorMessage.textContent =
"Geolocation not supported.";

}

}

// =======================
// WEATHER ICONS
// =======================

function setWeatherIcon(weather){

if(weather==="Clear"){

weatherIcon.src =
"https://cdn-icons-png.flaticon.com/512/869/869869.png";

}
else if(weather==="Clouds"){

weatherIcon.src =
"https://cdn-icons-png.flaticon.com/512/414/414825.png";

}
else if(weather==="Rain"){

weatherIcon.src =
"https://cdn-icons-png.flaticon.com/512/3351/3351979.png";

}
else if(weather==="Snow"){

weatherIcon.src =
"https://cdn-icons-png.flaticon.com/512/642/642102.png";

}
else{

weatherIcon.src =
"https://cdn-icons-png.flaticon.com/512/1163/1163661.png";

}

}

// =======================
// DEFAULT CITY
// =======================

getWeather("Delhi");