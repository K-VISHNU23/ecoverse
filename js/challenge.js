/* ==========================================
   EcoVerse Challenges
========================================== */

document.addEventListener("DOMContentLoaded",()=>{

initializeSearch();

initializeFilters();

initializeFavorites();

initializeStartButtons();

initializePagination();

});

/* ==========================================
   SEARCH
========================================== */

function initializeSearch(){

const search=document.querySelector("#challengeSearch");

const cards=document.querySelectorAll(".challenge-card");

if(!search) return;

search.addEventListener("keyup",()=>{

const keyword=search.value.toLowerCase();

cards.forEach(card=>{

const title=card.querySelector("h3").innerText.toLowerCase();

const text=card.innerText.toLowerCase();

if(title.includes(keyword) || text.includes(keyword)){

card.style.display="block";

}else{

card.style.display="none";

}

});

});

}

/* ==========================================
   FILTER
========================================== */

function initializeFilters(){

const filter=document.querySelector("#difficultyFilter");

const cards=document.querySelectorAll(".challenge-card");

if(!filter) return;

filter.addEventListener("change",()=>{

const value=filter.value.toLowerCase();

cards.forEach(card=>{

if(value==="all"){

card.style.display="block";

return;

}

const badge=card.querySelector(".difficulty");

if(!badge) return;

const level=badge.innerText.toLowerCase();

card.style.display=

level.includes(value)

? "block"

: "none";

});

});

}

/* ==========================================
   FAVORITES
========================================== */

function initializeFavorites(){

const buttons=document.querySelectorAll(".btn-fav");

buttons.forEach(button=>{

button.addEventListener("click",()=>{

button.classList.toggle("active");

if(button.classList.contains("active")){

button.innerHTML="❤️";

success("Added to Favorites");

}else{

button.innerHTML="🤍";

info("Removed from Favorites");

}

});

});

}

/* ==========================================
   START CHALLENGE
========================================== */

function initializeStartButtons(){

const buttons=document.querySelectorAll(".btn-start");

buttons.forEach(button=>{

button.addEventListener("click",()=>{

button.disabled=true;

button.innerText="In Progress";

button.style.background="#15803D";

success("Challenge Started!");

});

});

}
/* ==========================================
   COMPLETE CHALLENGE
========================================== */

document.querySelectorAll(".btn-complete").forEach(button=>{

button.addEventListener("click",()=>{

button.innerHTML="✅ Completed";

button.disabled=true;

button.style.background="#15803D";

addReward(100);

updateProgress(100);

success("Challenge Completed!");

});

});

/* ==========================================
   PROGRESS
========================================== */

function updateProgress(value){

const bar=document.querySelector("#challengeProgress");

const text=document.querySelector("#progressText");

if(!bar) return;

bar.style.width=value+"%";

if(text){

text.innerHTML=value+"% Completed";

}

}

/* ==========================================
   PAGINATION
========================================== */

function initializePagination(){

const buttons=document.querySelectorAll(".pagination button");

buttons.forEach(button=>{

button.addEventListener("click",()=>{

buttons.forEach(btn=>btn.classList.remove("active"));

button.classList.add("active");

});

});

}

/* ==========================================
   RESET FILTERS
========================================== */

const reset=document.querySelector("#resetFilter");

if(reset){

reset.addEventListener("click",()=>{

const search=document.querySelector("#challengeSearch");

const filter=document.querySelector("#difficultyFilter");

if(search) search.value="";

if(filter) filter.value="All";

document.querySelectorAll(".challenge-card").forEach(card=>{

card.style.display="block";

});

success("Filters Reset");

});

}

/* ==========================================
   CHALLENGE STATS
========================================== */

function updateStats(){

const total=document.querySelectorAll(".challenge-card").length;

const completed=document.querySelectorAll(".btn-complete:disabled").length;

const active=document.querySelector("#totalChallenges");

const done=document.querySelector("#completedCount");

if(active){

active.innerHTML=total;

}

if(done){

done.innerHTML=completed;

}

}

updateStats();

/* ==========================================
   ECO COINS
========================================== */

let rewardCoins=0;

function addReward(value){

rewardCoins+=value;

const coin=document.querySelector("#rewardCoins");

if(coin){

coin.innerHTML=rewardCoins;

}

}

/* ==========================================
   LOCAL STORAGE
========================================== */

function saveFavorites(){

const favorites=[];

document.querySelectorAll(".btn-fav.active").forEach(button=>{

favorites.push(button.dataset.id);

});

localStorage.setItem(

"favoriteChallenges",

JSON.stringify(favorites)

);

}

document.querySelectorAll(".btn-fav").forEach(button=>{

button.addEventListener("click",saveFavorites);

});

function loadFavorites(){

const saved=JSON.parse(

localStorage.getItem("favoriteChallenges") || "[]"

);

saved.forEach(id=>{

const button=document.querySelector(

`.btn-fav[data-id="${id}"]`

);

if(button){

button.classList.add("active");

button.innerHTML="❤️";

}

});

}

loadFavorites();

/* ==========================================
   DAILY CHALLENGE
========================================== */

const tips=[

"🌱 Plant a tree today.",

"🚲 Ride a bicycle instead of a bike.",

"💧 Save water while brushing.",

"♻ Recycle plastic bottles.",

"🛍 Carry a reusable shopping bag.",

"💡 Switch off unused lights."

];

const daily=document.querySelector("#dailyTip");

if(daily){

daily.innerHTML=tips[

Math.floor(Math.random()*tips.length)

];

}

/* ==========================================
   LOG
========================================== */

console.log(

"%cChallenges Ready 🌿",

"color:#22C55E;font-size:16px;font-weight:bold;"

);