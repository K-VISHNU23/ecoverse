/* ==========================================
   EcoVerse Profile
========================================== */

document.addEventListener("DOMContentLoaded",()=>{

loadProfile();

initializeImageUpload();

initializeSaveButton();

initializeDarkMode();

animateProgress();

});

/* ==========================================
   PROFILE DATA
========================================== */

const profile={

name:"Vishnu K",

email:"vishnu@email.com",

phone:"+91 9876543210",

level:"Eco Guardian",

coins:1450,

xp:5200,

streak:12

};

function loadProfile(){

const name=document.querySelector("#profileName");

const email=document.querySelector("#profileEmail");

const phone=document.querySelector("#profilePhone");

const level=document.querySelector("#profileLevel");

if(name) name.value=profile.name;

if(email) email.value=profile.email;

if(phone) phone.value=profile.phone;

if(level) level.innerHTML=profile.level;

}

/* ==========================================
   PROFILE IMAGE
========================================== */

function initializeImageUpload(){

const input=document.querySelector("#profileImage");

const image=document.querySelector("#profilePreview");

if(!input || !image) return;

input.addEventListener("change",(event)=>{

const file=event.target.files[0];

if(!file) return;

const reader=new FileReader();

reader.onload=(e)=>{

image.src=e.target.result;

success("Profile Picture Updated");

};

reader.readAsDataURL(file);

});

}

/* ==========================================
   SAVE PROFILE
========================================== */

function initializeSaveButton(){

const button=document.querySelector("#saveProfile");

if(!button) return;

button.addEventListener("click",()=>{

profile.name=document.querySelector("#profileName").value;

profile.email=document.querySelector("#profileEmail").value;

profile.phone=document.querySelector("#profilePhone").value;

localStorage.setItem(

"profile",

JSON.stringify(profile)

);

success("Profile Saved Successfully");

});

}
/* ==========================================
   RESTORE PROFILE
========================================== */

const saved=localStorage.getItem("profile");

if(saved){

Object.assign(profile,JSON.parse(saved));

loadProfile();

}

/* ==========================================
   PROGRESS
========================================== */

function animateProgress(){

document.querySelectorAll(".fill").forEach(bar=>{

const width=bar.style.width;

bar.style.width="0";

setTimeout(()=>{

bar.style.width=width;

},500);

});

}

/* ==========================================
   DARK MODE
========================================== */

function initializeDarkMode(){

const toggle=document.querySelector("#darkMode");

if(!toggle) return;

const savedTheme=localStorage.getItem("theme");

if(savedTheme==="dark"){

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
   DOWNLOAD REPORT
========================================== */

const report=document.querySelector("#downloadReport");

if(report){

report.addEventListener("click",()=>{

let text=`

EcoVerse User Report

======================

Name : ${profile.name}

Email : ${profile.email}

Phone : ${profile.phone}

Level : ${profile.level}

Eco Coins : ${profile.coins}

XP : ${profile.xp}

Streak : ${profile.streak}

`;

const blob=new Blob([text],{

type:"text/plain"

});

const link=document.createElement("a");

link.href=URL.createObjectURL(blob);

link.download="EcoVerse_Profile.txt";

link.click();

success("Report Downloaded");

});

}

/* ==========================================
   LOGOUT
========================================== */

const logout=document.querySelector("#logout");

if(logout){

logout.addEventListener("click",()=>{

localStorage.removeItem("rememberEmail");

success("Logged Out");

setTimeout(()=>{

window.location.href="login.html";

},1000);

});

}

/* ==========================================
   ANIMATION
========================================== */

document.querySelectorAll(

".profile-card,.stat-card,.badge-card"

).forEach((card,index)=>{

card.style.opacity="0";

card.style.transform="translateY(30px)";

setTimeout(()=>{

card.style.transition=".5s";

card.style.opacity="1";

card.style.transform="translateY(0)";

},index*150);

});

/* ==========================================
   LOG
========================================== */

console.log(

"%cProfile Ready 👤",

"color:#22C55E;font-size:16px;font-weight:bold;"

);