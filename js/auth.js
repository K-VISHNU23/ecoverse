/* ==========================================
   EcoVerse Authentication
========================================== */

document.addEventListener("DOMContentLoaded",()=>{

initializePasswordToggle();

initializeRememberMe();

initializeImagePreview();

initializePasswordStrength();

initializeLoginForm();

initializeSignupForm();

});

/* ==========================================
   PASSWORD TOGGLE
========================================== */

function initializePasswordToggle(){

const password=document.querySelector("#password");

const toggle=document.querySelector("#togglePassword");

if(!password || !toggle) return;

toggle.addEventListener("click",()=>{

if(password.type==="password"){

password.type="text";

toggle.classList.remove("fa-eye");

toggle.classList.add("fa-eye-slash");

}else{

password.type="password";

toggle.classList.remove("fa-eye-slash");

toggle.classList.add("fa-eye");

}

});

}

/* ==========================================
   REMEMBER ME
========================================== */

function initializeRememberMe(){

const email=document.querySelector("#email");

const remember=document.querySelector("#rememberMe");

if(!email || !remember) return;

const savedEmail=localStorage.getItem("rememberEmail");

if(savedEmail){

email.value=savedEmail;

remember.checked=true;

}

remember.addEventListener("change",()=>{

if(remember.checked){

localStorage.setItem(

"rememberEmail",

email.value

);

}else{

localStorage.removeItem(

"rememberEmail"

);

}

});

email.addEventListener("keyup",()=>{

if(remember.checked){

localStorage.setItem(

"rememberEmail",

email.value

);

}

});

}

/* ==========================================
   PROFILE IMAGE PREVIEW
========================================== */

function initializeImagePreview(){

const input=document.querySelector("#profileImage");

const preview=document.querySelector("#preview");

if(!input || !preview) return;

input.addEventListener("change",(event)=>{

const file=event.target.files[0];

if(!file) return;

const reader=new FileReader();

reader.onload=function(e){

preview.src=e.target.result;

}

reader.readAsDataURL(file);

});

}
/* ==========================================
   PASSWORD STRENGTH
========================================== */

function initializePasswordStrength(){

const password=document.querySelector("#password");

const fill=document.querySelector("#strengthFill");

const text=document.querySelector("#strengthText");

if(!password || !fill || !text) return;

password.addEventListener("input",()=>{

const value=password.value;

let score=0;

if(value.length>=8) score++;

if(/[A-Z]/.test(value)) score++;
if(/[a-z]/.test(value)) score++;
if(/[0-9]/.test(value)) score++;
if(/[!@#$%^&*(),.?":{}|<>]/.test(value)) score++;

switch(score){

case 0:
case 1:

fill.style.width="20%";
fill.style.background="#EF4444";
text.innerText="Weak Password";

break;

case 2:

fill.style.width="40%";
fill.style.background="#F59E0B";
text.innerText="Fair Password";

break;

case 3:

fill.style.width="60%";
fill.style.background="#FACC15";
text.innerText="Good Password";

break;

case 4:

fill.style.width="80%";
fill.style.background="#22C55E";
text.innerText="Strong Password";

break;

case 5:

fill.style.width="100%";
fill.style.background="#15803D";
text.innerText="Very Strong Password";

break;

}

});

}

/* ==========================================
   EMAIL VALIDATION
========================================== */

function isValidEmail(email){

const pattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

return pattern.test(email);

}

/* ==========================================
   LOGIN FORM
========================================== */

function initializeLoginForm(){

const form=document.querySelector("#loginForm");

if(!form) return;

form.addEventListener("submit",(event)=>{

event.preventDefault();

const email=document.querySelector("#email").value.trim();

const password=document.querySelector("#password").value.trim();

if(email===""){

error("Email is required.");

return;

}

if(!isValidEmail(email)){

error("Invalid email address.");

return;

}

if(password.length<6){

error("Password must contain at least 6 characters.");

return;

}

success("Login Successful!");

setTimeout(()=>{

window.location.href="dashboard.html";

},1200);

});

}

/* ==========================================
   SIGNUP FORM
========================================== */

function initializeSignupForm(){

const form=document.querySelector("#signupForm");

if(!form) return;

form.addEventListener("submit",(event)=>{

event.preventDefault();

const name=document.querySelector("#name").value.trim();

const email=document.querySelector("#email").value.trim();

const password=document.querySelector("#password").value.trim();

const confirm=document.querySelector("#confirmPassword").value.trim();

if(name===""){

error("Enter your full name.");

return;

}

if(!isValidEmail(email)){

error("Enter a valid email.");

return;

}

if(password.length<8){

error("Password should contain at least 8 characters.");

return;

}

if(password!==confirm){

error("Passwords do not match.");

return;

}

success("Account Created Successfully!");

setTimeout(()=>{

window.location.href="login.html";

},1500);

});

}

/* ==========================================
   ENTER KEY LOGIN
========================================== */

document.addEventListener("keydown",(event)=>{

if(event.key==="Enter"){

const login=document.querySelector("#loginForm");

const signup=document.querySelector("#signupForm");

if(login){

login.requestSubmit();

}

if(signup){

signup.requestSubmit();

}

}

});

/* ==========================================
   RESET FORM
========================================== */

function clearForm(id){

const form=document.querySelector(id);

if(form){

form.reset();

}

}

/* ==========================================
   LOG
========================================== */

console.log(

"%cAuthentication Ready 🔐",

"color:#22C55E;font-size:16px;font-weight:bold;"

);