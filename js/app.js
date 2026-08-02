/* ==========================================
   EcoVerse
   app.js
========================================== */

document.addEventListener("DOMContentLoaded",()=>{

initializeDarkMode();

initializeSidebar();

initializeScrollAnimation();

initializeBackToTop();

initializeCounters();

initializeLoader();

highlightActiveMenu();

});

/* ==========================================
   DARK MODE
========================================== */

function initializeDarkMode(){

const toggle=document.querySelector("#darkModeToggle");

if(!toggle) return;

const saved=localStorage.getItem("theme");

if(saved==="dark"){

document.body.classList.add("dark");

toggle.checked=true;

}

toggle.addEventListener("change",()=>{

document.body.classList.toggle("dark");

localStorage.setItem(

"theme",

document.body.classList.contains("dark")

? "dark"

: "light"

);

});

}

/* ==========================================
   SIDEBAR
========================================== */

function initializeSidebar(){

const sidebar=document.querySelector(".sidebar");

const menu=document.querySelector("#menuBtn");

if(!sidebar || !menu) return;

menu.addEventListener("click",()=>{

sidebar.classList.toggle("collapsed");

});

}

/* ==========================================
   BACK TO TOP
========================================== */

function initializeBackToTop(){

const btn=document.querySelector("#backToTop");

if(!btn) return;

window.addEventListener("scroll",()=>{

if(window.scrollY>400){

btn.style.display="flex";

}else{

btn.style.display="none";

}

});

btn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});

}
/* ==========================================
   SCROLL ANIMATION
========================================== */

function initializeScrollAnimation(){

const elements=document.querySelectorAll(

".card,.feature-card,.stat-card,.challenge-card,.reward-card,.badge-card"

);

if(elements.length===0) return;

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("fade");

}

});

},{

threshold:.2

});

elements.forEach(element=>{

observer.observe(element);

});

}

/* ==========================================
   COUNTER ANIMATION
========================================== */

function initializeCounters(){

const counters=document.querySelectorAll(".counter");

if(counters.length===0) return;

counters.forEach(counter=>{

const target=parseInt(counter.dataset.target);

let value=0;

const speed=Math.max(1,Math.ceil(target/100));

const timer=setInterval(()=>{

value+=speed;

if(value>=target){

value=target;

clearInterval(timer);

}

counter.innerText=value;

},20);

});

}

/* ==========================================
   LOADER
========================================== */

function initializeLoader(){

const loader=document.querySelector("#loader");

if(!loader) return;

window.addEventListener("load",()=>{

loader.style.opacity="0";

setTimeout(()=>{

loader.style.display="none";

},500);

});

}

/* ==========================================
   ACTIVE MENU
========================================== */

function highlightActiveMenu(){

const links=document.querySelectorAll(".sidebar a");

const current=window.location.pathname;

links.forEach(link=>{

if(current.includes(link.getAttribute("href"))){

link.classList.add("active");

}

});

}

/* ==========================================
   NOTIFICATION
========================================== */

function showNotification(message,type="success"){

const notification=document.createElement("div");

notification.className=`notification ${type}`;

notification.innerText=message;

document.body.appendChild(notification);

setTimeout(()=>{

notification.classList.add("show");

},100);

setTimeout(()=>{

notification.classList.remove("show");

setTimeout(()=>{

notification.remove();

},300);

},3000);

}

/* ==========================================
   TOAST SHORTCUTS
========================================== */

function success(message){

showNotification(message,"success");

}

function error(message){

showNotification(message,"error");

}

function info(message){

showNotification(message,"info");

}

/* ==========================================
   BUTTON RIPPLE EFFECT
========================================== */

document.addEventListener("click",(event)=>{

const button=event.target.closest("button");

if(!button) return;

const ripple=document.createElement("span");

ripple.className="ripple";

const rect=button.getBoundingClientRect();

ripple.style.left=(event.clientX-rect.left)+"px";

ripple.style.top=(event.clientY-rect.top)+"px";

button.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},600);

});

/* ==========================================
   PAGE FADE
========================================== */

window.addEventListener("pageshow",()=>{

document.body.classList.add("fade");

});

/* ==========================================
   UTILITY
========================================== */

function formatNumber(number){

return Number(number).toLocaleString();

}

function random(min,max){

return Math.floor(

Math.random()*(max-min+1)

)+min;

}

function getToday(){

return new Date().toLocaleDateString();

}

console.log(

"%cEcoVerse Loaded Successfully 🌍",

"color:#22C55E;font-size:18px;font-weight:bold;"

);