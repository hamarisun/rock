const all = document.querySelector("#everything");
const start = document.querySelector("#start");


function go(){
  start.style.display = "none";
  all.style.display = "flex";
}
function logout(){
  start.style.display = "flex";
  all.style.display = "none";
}

start.innerHTML =`
<div id="startin">
<img src="orez-z/apple.jpg" id="profile">
<p>???</p>
<button onclick="go()">log in</button>
</div>
<div class="quote"><p style="font-size:50px;">"you can be always cold<br> even when it's hot"</p><p><br>boar</p></div>
`

all.innerHTML =`
<div id="desktop" >
        <header id="top">
      
        <div class="topelement" onclick="logout()" style="font-weight: 70;height:20px;margin-top:15px;">
        <p style="margin-top:0px;">orezOZ</p>       
        </div>
        
        <p  id="timeElement" class="topelement">
            
        </p>
        </header> 

      <div style="display: inline;"> 

        <div class="selected ic" style="margin-top: 64px">
      <img src="orez-z/jabko2.jpg" class="icon" type="button" onclick="nopen()">
      <p>Notes</p>
      </div>

          
        <div  class="selected ic">
      <img src="orez-z/ryz2.jpg" class="icon" type="button" onclick="aopen()">
      <p>Gallery</p>
      </div>

      <div  class="selected ic">
      <img src="orez-z/japko5.jpg" class="icon" type="button" onclick="copen()">
      <p>Calculator</p>
      </div>

      <div  class="selected ic">
      <img src="orez-z/profil.jpg" class="icon" type="button" onclick="wopen()">
      <p>Weather</p>
      </div>
      
      </div>

       <div  class="selected ic">
      <img src="orez-z/calendar.avif" class="icon" type="button" onclick="cdaropen()">
      <p>Calendar</p>
      </div>
      
      </div>


<div id="calendar" class="window" style="display:none;">
<div class="windowheader" id="calendarheader">
<button id="prevBtn"><</button>
<div onclick="cdarclose()" class="closebutton" type="button">x</div>
<div class="monthYear" id="monthYear"></div>
<button id="nextBtn">></button>
</div>
<div class="days">
<div class="day">mon</div>
<div class="day">tue</div>
<div class="day">wed</div>
<div class="day">thu</div>
<div class="day">fri</div>
<div class="day">sat</div>
<div class="day">sun</div>
</div>
<div class="dates" id="dates"></div>
</div> 


    <div class="window" id="weather">
<div class="windowheader" id="weatherheader"><div class="closebutton" onclick="wclose()">x</div>
<p class="headertext">Weather</p></div>

<div class="card" id="card">
<div class="search">
<input type="text" placeholder="name the city">
<button><img src="orez-z/weather/search.png" alt="searh"></button>
</div>

<div class="error"><p>invalid city name</p></div>

<div class="weather">
<img class="weather-icon" src="">
<h1 class="temp">--°C</h1>
<h2 class="city">--</h2>
<div class="details">

<div class="col"><img src="">
<div><p class="humidity">--%</p> <p>humidity</p></div>
</div>

<div class="col"><img src="">
<div><p class="wind">-- km/h</p> <p>wind speed</p></div>
</div>
</div>
</div>

</div>
</div>



        <div class="window center" id="notes">
    <div class="windowheader" id="notesheader">
      <div onclick="nclose()" class="closebutton" id="notesclose" type="button" >x</div>
      <p class="headertext">Notes</p>
   
    </div>
    <div class="windowin" id="notesin">
    <textarea id="not"
            placeholder="Write something here..."
          ></textarea>
    </div>
  </div>


          <div class="window center" id="App">
    <div class="windowheader" id="Appheader">
      <div onclick="aclose()" class="closebutton" type="button">x</div>
      

      <p class="headertext">Gallery</p>
      
    </div>
    <div class="windowin" id="galery" style="text-align: center; align-items: first baseline; overflow: scroll;">
      <p style="margin: 30px;font-variant: small-caps; font-family: Arial, Helvetica, sans-serif;">recent</p>
      <img src="orez-z/ryz3.jpg" class="ph">
      <img src="orez-z/ryz4.jpg" class="ph">
      <img src="orez-z/ryz5.jpg" class="ph">
      <img src="orez-z/ryz6.jpg" class="ph">
      <img src="orez-z/kacz1.jpg" class="ph">
      <img src="orez-z/jabko3.jpg" class="ph">


    </div>
  </div>

  <div class="window center" id="cal">
    <div class="windowheader">
    <div onclick="cclose()" class="closebutton" type="button">x</div>
    <p class="headertext">Calculator</p>
    </div>

    <div class="calulator">
      <div class="calc">
        <form>
          <div class="display"><input type="text" id="display"></div>
          <div>
            <input type="button" value="AC" onclick="display.value =' '" class="operator">
            <input type="button" value="DE" onclick="display.value = display.value.toString().slice(0,-1) " class="operator">
            <input type="button" value="/" onclick="display.value +='/'" class="operator">
            <input type="button" value="*" onclick="display.value +='*'"  class="operator">
          </div>
          <div>
            <input type="button" value="7" onclick="display.value +='7'" >
            <input type="button" value="8" onclick="display.value +='8'" >
            <input type="button" value="9" onclick="display.value +='9'" >
            <input type="button" value="-" onclick="display.value +='-'" class="operator">
          </div>
          <div>
            <input type="button" value="4" onclick="display.value +='4'" >
            <input type="button" value="5" onclick="display.value +='5'" >
            <input type="button" value="6" onclick="display.value +='6'" >
            <input type="button" value="+" onclick="display.value +='+'" class="operator">
          </div>
          <div>
            <input type="button" value="1" onclick="display.value +='1'" >
            <input type="button" value="2" onclick="display.value +='2'" >
            <input type="button" value="3" onclick="display.value +='3'" >
            <input type="button" value="." onclick="display.value +='.'" class="operator">
          </div>
          <div>
            <input type="button" value="00" onclick="display.value +='00'">
            <input type="button" value="0" onclick="display.value +='0'" >
            <input type="button" value="=" onclick="display.value = eval(display.value)" class="operator" id="eq">
          </div>
        </form>
      </div>


    </div>
  </div>


  </div>
`

//calendar
const monthYearElement = document.querySelector('#monthYear');
const datesElement = document.querySelector('#dates');
const prevBt = document.querySelector('#prevBtn');
const nextBt = document.querySelector('#nextBtn');

let currentDate = new Date();

const updateCalendar = () =>{
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();

  const firstDay = new Date(currentYear, currentMonth, 0);
  const lastDay = new Date(currentYear, currentMonth + 1, 0);
  const totalDays = lastDay.getDate();
  const firstDayIndex = firstDay.getDay();
  const lastDayIndex = lastDay.getDay();

  const monthYearString = currentDate.toLocaleString('default', {month: 'long', year: 'numeric'});
  monthYearElement.textContent = monthYearString;
  let datesHTML = '';

  for(let i = firstDayIndex; i > 0; i--) {
    const prevDate = new Date(currentYear, currentMonth, 0 - i + 1);
    datesHTML += `<div class="date inactive">${prevDate.getDate()}</div>`;
  }

  for(let i = 1; i <= totalDays; i++){
    const date = new Date(currentYear, currentMonth, i);
    const activeClass = date.toDateString() === new Date().toDateString() ? 'active' : '';
    datesHTML += `<div class="date ${activeClass}">${i}</div>`;
  }

  for(let i = 1; i <= 7 - lastDayIndex; i++){
    const nextDate = new Date(currentYear, currentMonth + 1, i);
    datesHTML +=`<div class="date inactive">${nextDate.getDate()}</div>`;
  }
  datesElement.innerHTML = datesHTML;
}

prevBt.addEventListener('click', () =>{
  currentDate.setMonth(currentDate.getMonth() - 1);
  updateCalendar();
})

nextBt.addEventListener('click', () => {
  currentDate.setMonth(currentDate.getMonth() + 1);
  updateCalendar();
})

updateCalendar();


function updateTime() {
             var currentTime = new Date().toLocaleString();
             var timeText = document.querySelector("#timeElement");
               timeText.innerHTML = currentTime;
              }
           setInterval(function () {
              document.querySelector("#timeElement").innerHTML = new Date().toLocaleString();
            }, 1000);

//prioryty doesn't work
prior(document.querySelector("#notes"));
prior(document.querySelector("#App"));
prior(document.querySelector("#cal"));
prior(document.querySelector("#calendar"));
prior(document.querySelector("#weather"));

function prior(element) {
  element.style.zIndex = 99;
}



//dragg
dragElement(document.querySelector("#notes"));
dragElement(document.querySelector("#App"));
dragElement(document.querySelector("#cal"));
dragElement(document.querySelector("#calendar"));
dragElement(document.querySelector("#weather"));


function dragElement(elmnt) {
  var pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
  if (document.getElementById(elmnt.id + "header")) {
    document.getElementById(elmnt.id + "header").onmousedown = dragMouseDown;
  } else {
   
    elmnt.onmousedown = dragMouseDown;
  }

  function dragMouseDown(e) {
    e = e || window.event;
    e.preventDefault();
   
    pos3 = e.clientX;
    pos4 = e.clientY;
    document.onmouseup = closeDragElement;
    document.onmousemove = elementDrag;
  }

  function elementDrag(e) {
    e = e || window.event;
    e.preventDefault();
    pos1 = pos3 - e.clientX;
    pos2 = pos4 - e.clientY;
    pos3 = e.clientX;
    pos4 = e.clientY;
    
    elmnt.style.top = (elmnt.offsetTop - pos2) + "px";
    elmnt.style.left = (elmnt.offsetLeft - pos1) + "px";
  }

  function closeDragElement() {
        document.onmouseup = null;
    document.onmousemove = null;
  }
}

//weather
const apiKey = "a9356dee4eca9d013fbf59e4ca2e8539";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

searchBtn.addEventListener("click", ()=>{
  checkWeather(searchBox.value);
})

async function checkWeather(city) {
  const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

  if(response.status == 404){
    document.querySelector(".error").style.display = "flex";
    document.querySelector(".weather").style.display = "none";
  }else{
    var data = await response.json();

  console.log(data);

  document.querySelector(".city").innerHTML = data.name;
  document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
  document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
  document.querySelector(".wind").innerHTML = data.wind.speed + "km/h";

  if(data.weather[0].main == "Clouds"){
    weatherIcon.src = "orez-z/weather/clouds.png";
  }
  else if(data.weather[0].main == "Clear"){
    weatherIcon.src = "orez-z/weather/clear.png";
  }
  else if(data.weather[0].main == "Rain"){
    weatherIcon.src = "orez-z/weather/rain.png";
  }
  else if(data.weather[0].main == "Drizzle"){
    weatherIcon.src = "orez-z/weather/drizzle.png";
  }
  else if(data.weather[0].main == "Mist"){
    weatherIcon.src = "orez-z/weather/mist.png";
  }
  document.querySelector("weather").style.display = "block";
  document.querySelector(".error").style.display = "none";
  }
}

//notes storage
const notes = document.querySelector("#not");

function showNotes(){
  notes.value = localStorage.getItem("notes") || "";
}
showNotes();

function updateStorage(){
  localStorage.setItem("notes", notes.value);
}
notes.addEventListener("input", updateStorage);

//o + c
function nclose() {
  document.getElementById("notes").style.display = "none";
}
function nopen(){
  document.getElementById("notes").style.display = "flex";
  document.getElementById("notes").style.display = "inline";
}


function aclose() {
  document.getElementById("App").style.display = "none";
}
function aopen(){
  document.getElementById("App").style.display = "inline";
}

function cclose() {
  document.getElementById("cal").style.display = "none";
}
function copen(){
  document.getElementById("cal").style.display = "inline";
}
function cdarclose(){
  document.getElementById("calendar").style.display = "none";
}
function cdaropen(){
  document.getElementById("calendar").style.display = "flex";
}
function wclose(){
  document.getElementById("weather").style.display = "none";
}
function wopen(){
  document.getElementById("weather").style.display = "inline";
}