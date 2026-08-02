/* ==========================================
   EcoVerse AI Verification
========================================== */

document.addEventListener("DOMContentLoaded",()=>{

initializeUpload();

initializeVerifyButton();

initializeRetryButton();

});

/* ==========================================
   IMAGE UPLOAD
========================================== */

function initializeUpload(){

const input=document.querySelector("#imageInput");

const preview=document.querySelector("#previewImage");

const uploadBox=document.querySelector(".upload-box");

if(!input || !preview) return;

uploadBox?.addEventListener("click",()=>{

input.click();

});

input.addEventListener("change",(event)=>{

const file=event.target.files[0];

if(!file) return;

const reader=new FileReader();

reader.onload=function(e){

preview.src=e.target.result;

preview.style.display="block";

success("Image Uploaded Successfully");

};

reader.readAsDataURL(file);

});

}

/* ==========================================
   VERIFY BUTTON
========================================== */

function initializeVerifyButton(){

const verify=document.querySelector("#verifyBtn");

if(!verify) return;

verify.addEventListener("click",()=>{

startVerification();

});

}

/* ==========================================
   AI SCAN
========================================== */

function startVerification(){

const scanner=document.querySelector(".scanner");

const status=document.querySelector("#statusText");

const verify=document.querySelector("#verifyBtn");

if(scanner){

scanner.style.display="block";

}

if(status){

status.innerHTML="🤖 AI is analyzing your image...";

}

if(verify){

verify.disabled=true;

verify.innerHTML="Scanning...";

}

setTimeout(()=>{

finishVerification();

},4000);

}
/* ==========================================
   FINISH VERIFICATION
========================================== */

function finishVerification(){

const scanner=document.querySelector(".scanner");
const status=document.querySelector("#statusText");
const verify=document.querySelector("#verifyBtn");
const result=document.querySelector("#resultCard");
const confidence=document.querySelector("#confidenceScore");
const confidenceFill=document.querySelector("#confidenceFill");

const score=Math.floor(Math.random()*16)+85; // 85-100

if(scanner){
scanner.style.display="none";
}

if(status){
status.innerHTML="✅ Verification Completed";
}

if(confidence){
confidence.innerHTML=score+"%";
}

if(confidenceFill){
confidenceFill.style.width=score+"%";
}

if(result){

if(score>=90){

result.innerHTML=`
<div class="result-icon success">✅</div>
<h2>Verification Successful</h2>
<p>Your eco activity has been verified successfully.</p>
`;

addEcoReward(100,50);

}else{

result.innerHTML=`
<div class="result-icon failed">❌</div>
<h2>Verification Failed</h2>
<p>The uploaded image could not be verified.</p>
`;

error("Verification Failed");

}

}

if(verify){

verify.disabled=false;
verify.innerHTML="Verify Again";

}

saveHistory(score);

}

/* ==========================================
   ECO REWARD
========================================== */

let coinsEarned=0;
let xpEarned=0;

function addEcoReward(coins,xp){

coinsEarned+=coins;
xpEarned+=xp;

const coin=document.querySelector("#coinCount");
const xpText=document.querySelector("#xpCount");

if(coin){
coin.innerHTML=coinsEarned;
}

if(xpText){
xpText.innerHTML=xpEarned;
}

success(`+${coins} Eco Coins & +${xp} XP`);

showBadge();

}

/* ==========================================
   BADGE POPUP
========================================== */

function showBadge(){

const popup=document.createElement("div");

popup.className="achievement-popup";

popup.innerHTML=`
<h3>🏆 Badge Earned!</h3>
<p>Eco Hero</p>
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

},3000);

}

/* ==========================================
   RETRY BUTTON
========================================== */

function initializeRetryButton(){

const retry=document.querySelector("#retryBtn");

if(!retry) return;

retry.addEventListener("click",()=>{

const input=document.querySelector("#imageInput");
const preview=document.querySelector("#previewImage");
const confidence=document.querySelector("#confidenceScore");
const fill=document.querySelector("#confidenceFill");
const result=document.querySelector("#resultCard");
const status=document.querySelector("#statusText");

if(input){
input.value="";
}

if(preview){
preview.src="";
preview.style.display="none";
}

if(confidence){
confidence.innerHTML="0%";
}

if(fill){
fill.style.width="0%";
}

if(result){
result.innerHTML="<p>No verification yet.</p>";
}

if(status){
status.innerHTML="Upload an image to begin.";
}

info("Verification Reset");

});

}

/* ==========================================
   SAVE HISTORY
========================================== */

function saveHistory(score){

const history=JSON.parse(

localStorage.getItem("verificationHistory") || "[]"

);

history.unshift({

date:new Date().toLocaleString(),

confidence:score

});

localStorage.setItem(

"verificationHistory",

JSON.stringify(history)

);

}

/* ==========================================
   LOAD HISTORY
========================================== */

function loadHistory(){

const history=JSON.parse(

localStorage.getItem("verificationHistory") || "[]"

);

console.log(history);

}

loadHistory();

/* ==========================================
   DOWNLOAD REPORT
========================================== */

const report=document.querySelector("#downloadReport");

if(report){

report.addEventListener("click",()=>{

const text="EcoVerse Verification Report";

const blob=new Blob([text],{

type:"text/plain"

});

const link=document.createElement("a");

link.href=URL.createObjectURL(blob);

link.download="EcoVerse_Report.txt";

link.click();

});

}

/* ==========================================
   FUTURE AI MODEL
========================================== */

/*

Replace finishVerification()

with TensorFlow.js model prediction.

Example:

const prediction = await model.predict(image);

*/

/* ==========================================
   LOG
========================================== */

console.log(

"%cAI Verification Ready 🤖",

"color:#22C55E;font-size:16px;font-weight:bold;"

);
