/* ==========================================
   EcoVerse Dashboard
========================================== */

document.addEventListener("DOMContentLoaded",()=>{

loadStatistics();

initializeChallenge();

initializeChart();

initializeActivity();

});

/* ==========================================
   STATISTICS
========================================== */

function loadStatistics(){

animateCounter("#ecoCoins",1450);

animateCounter("#completedChallenges",26);

animateCounter("#currentStreak",12);

animateCounter("#co2Saved",168);

}

function animateCounter(id,target){

const element=document.querySelector(id);

if(!element) return;

let value=0;

const speed=Math.ceil(target/80);

const timer=setInterval(()=>{

value+=speed;

if(value>=target){

value=target;

clearInterval(timer);

}

element.innerText=value;

},20);

}

/* ==========================================
   DAILY CHALLENGE
========================================== */

function initializeChallenge(){

const button=document.querySelector("#startChallenge");

if(!button) return;

button.addEventListener("click",()=>{

success("Challenge Started 🌱");

button.disabled=true;

button.innerText="Challenge Started";

});

}

/* ==========================================
   PROGRESS BAR
========================================== */

function updateProgress(id,value){

const bar=document.querySelector(id);

if(!bar) return;

bar.style.width=value+"%";

}
/* ==========================================
   CHART.JS
========================================== */

function initializeChart(){

const canvas=document.querySelector("#ecoChart");

if(!canvas) return;

new Chart(canvas,{

type:"line",

data:{

labels:[
"Mon",
"Tue",
"Wed",
"Thu",
"Fri",
"Sat",
"Sun"
],

datasets:[{

label:"Eco Points",

data:[20,35,42,30,60,55,80],

borderColor:"#22C55E",

backgroundColor:"rgba(34,197,94,.15)",

fill:true,

tension:.4

}]

},

options:{

responsive:true,

plugins:{

legend:{

display:true

}

},

scales:{

y:{

beginAtZero:true

}

}

}

});

}

/* ==========================================
   RECENT ACTIVITY
========================================== */

function initializeActivity(){

const list=document.querySelector("#activityList");

if(!list) return;

const activities=[

"🌱 Completed Plant Tree Challenge",

"♻ Uploaded Recycling Verification",

"🚲 Earned 50 Eco Coins",

"🏆 Reached 12 Day Streak",

"🌍 Saved 15kg CO₂"

];

activities.forEach(activity=>{

const li=document.createElement("li");

li.textContent=activity;

list.prepend(li);

});

}

/* ==========================================
   ACHIEVEMENT
========================================== */

function showAchievement(title){

const popup=document.createElement("div");

popup.className="achievement-popup";

popup.innerHTML=`

<h3>🏆 Achievement Unlocked</h3>

<p>${title}</p>

`;

document.body.appendChild(popup);

setTimeout(()=>{

popup.classList.add("show");

},100);

setTimeout(()=>{

popup.classList.remove("show");

setTimeout(()=>{

popup.remove();

},400);

},3500);

}

/* ==========================================
   COINS
========================================== */

let ecoCoins=1450;

function addCoins(value){

ecoCoins+=value;

const coin=document.querySelector("#ecoCoins");

if(coin){

coin.innerText=ecoCoins;

}

success(`+${value} Eco Coins Earned`);

}

/* ==========================================
   DAILY ECO TIP
========================================== */

const ecoTips=[

"🌿 Carry a reusable water bottle.",

"🚲 Walk or cycle for short trips.",

"♻ Sort waste before disposal.",

"💡 Turn off unused lights.",

"🌳 Plant at least one tree every year.",

"🛍 Use cloth bags instead of plastic.",

"🚿 Reduce shower time to save water."

];

function showEcoTip(){

const tip=document.querySelector("#ecoTip");

if(!tip) return;

const index=Math.floor(Math.random()*ecoTips.length);

tip.textContent=ecoTips[index];

}

showEcoTip();

/* ==========================================
   LIVE CLOCK
========================================== */

function updateClock(){

const clock=document.querySelector("#clock");

if(!clock) return;

setInterval(()=>{

const now=new Date();

clock.innerHTML=now.toLocaleTimeString();

},1000);

}

updateClock();

/* ==========================================
   REFRESH DASHBOARD
========================================== */

function refreshDashboard(){

console.log("Refreshing Dashboard...");

loadStatistics();

showEcoTip();

}

setInterval(refreshDashboard,60000);

/* ==========================================
   DEMO BUTTONS
========================================== */

const rewardBtn=document.querySelector("#rewardBtn");

if(rewardBtn){

rewardBtn.addEventListener("click",()=>{

addCoins(100);

showAchievement("100 Eco Coins Bonus");

});

}

/* ==========================================
   LOG
========================================== */

console.log(

"%cDashboard Loaded Successfully 📊",

"color:#22C55E;font-size:16px;font-weight:bold;"

);