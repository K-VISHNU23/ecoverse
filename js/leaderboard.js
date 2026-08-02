/* ==========================================
   EcoVerse Leaderboard
========================================== */

document.addEventListener("DOMContentLoaded",()=>{

initializeSearch();

initializeTabs();

highlightCurrentUser();

loadStatistics();

});

/* ==========================================
   SEARCH USERS
========================================== */

function initializeSearch(){

const search=document.querySelector("#leaderboardSearch");

const rows=document.querySelectorAll("tbody tr");

if(!search) return;

search.addEventListener("keyup",()=>{

const keyword=search.value.toLowerCase();

rows.forEach(row=>{

const text=row.innerText.toLowerCase();

row.style.display=text.includes(keyword)

? ""

: "none";

});

});

}

/* ==========================================
   FILTER TABS
========================================== */

function initializeTabs(){

const tabs=document.querySelectorAll(".tabs button");

tabs.forEach(tab=>{

tab.addEventListener("click",()=>{

tabs.forEach(btn=>{

btn.classList.remove("active");

});

tab.classList.add("active");

info(tab.innerText+" Leaderboard Loaded");

});

});

}

/* ==========================================
   CURRENT USER
========================================== */

function highlightCurrentUser(){

const rows=document.querySelectorAll("tbody tr");

rows.forEach(row=>{

if(row.dataset.current==="true"){

row.classList.add("current-user");

}

});

}

/* ==========================================
   COUNTERS
========================================== */

function loadStatistics(){

animate("#totalUsers",1245);

animate("#weeklyLeaders",150);

animate("#monthlyLeaders",40);

animate("#ecoPoints",98500);

}

function animate(id,target){

const element=document.querySelector(id);

if(!element) return;

let value=0;

const speed=Math.ceil(target/100);

const timer=setInterval(()=>{

value+=speed;

if(value>=target){

value=target;

clearInterval(timer);

}

element.innerHTML=value.toLocaleString();

},20);

}
/* ==========================================
   SORT TABLE
========================================== */

function sortLeaderboard(columnIndex){

const table=document.querySelector(".leaderboard-table table");

if(!table) return;

const tbody=table.querySelector("tbody");

const rows=[...tbody.querySelectorAll("tr")];

rows.sort((a,b)=>{

const first=a.cells[columnIndex].innerText.replace(/[^\d]/g,"");

const second=b.cells[columnIndex].innerText.replace(/[^\d]/g,"");

return Number(second)-Number(first);

});

rows.forEach(row=>tbody.appendChild(row));

}

document.querySelectorAll(".sortable").forEach((header,index)=>{

header.addEventListener("click",()=>{

sortLeaderboard(index);

success("Leaderboard Sorted");

});

});

/* ==========================================
   PODIUM ANIMATION
========================================== */

function animatePodium(){

const winners=document.querySelectorAll(".winner");

winners.forEach((winner,index)=>{

winner.style.opacity="0";

winner.style.transform="translateY(50px)";

setTimeout(()=>{

winner.style.transition=".6s";

winner.style.opacity="1";

winner.style.transform="translateY(0)";

},index*250);

});

}

animatePodium();

/* ==========================================
   RANK CHANGE
========================================== */

function updateRank(){

const rank=document.querySelector("#currentRank");

if(!rank) return;

const value=parseInt(rank.innerText);

if(value>1){

setTimeout(()=>{

rank.innerText=value-1;

showRankPopup(value-1);

},5000);

}

}

function showRankPopup(rank){

const popup=document.createElement("div");

popup.className="achievement-popup";

popup.innerHTML=`

<h3>🎉 Rank Improved!</h3>

<p>You are now Rank #${rank}</p>

`;

document.body.appendChild(popup);

setTimeout(()=>{

popup.classList.add("show");

},100);

setTimeout(()=>{

popup.classList.remove("show");

setTimeout(()=>{

popup.remove();

},300);

},3500);

}

updateRank();

/* ==========================================
   SAVE TAB
========================================== */

const tabButtons=document.querySelectorAll(".tabs button");

tabButtons.forEach(button=>{

button.addEventListener("click",()=>{

localStorage.setItem(

"leaderboardTab",

button.innerText

);

});

});

function restoreTab(){

const saved=localStorage.getItem("leaderboardTab");

if(!saved) return;

tabButtons.forEach(button=>{

if(button.innerText===saved){

button.click();

}

});

}

restoreTab();

/* ==========================================
   AUTO REFRESH
========================================== */

function refreshLeaderboard(){

console.log("Leaderboard Updated");

}

setInterval(refreshLeaderboard,60000);

/* ==========================================
   EXPORT CSV
========================================== */

const exportBtn=document.querySelector("#exportLeaderboard");

if(exportBtn){

exportBtn.addEventListener("click",()=>{

let csv="Rank,Name,Points\n";

document.querySelectorAll("tbody tr").forEach(row=>{

const cells=row.querySelectorAll("td");

csv+=`${cells[0].innerText},${cells[1].innerText},${cells[2].innerText}\n`;

});

const blob=new Blob([csv],{

type:"text/csv"

});

const link=document.createElement("a");

link.href=URL.createObjectURL(blob);

link.download="leaderboard.csv";

link.click();

success("Leaderboard Exported");

});

}

/* ==========================================
   LOG
========================================== */

console.log(

"%cLeaderboard Ready 🏆",

"color:#22C55E;font-size:16px;font-weight:bold;"

);