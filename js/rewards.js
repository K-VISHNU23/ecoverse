/* ==========================================
   EcoVerse Rewards
========================================== */

document.addEventListener("DOMContentLoaded",()=>{

loadWallet();

initializeRedeemButtons();

initializeBadgeAnimation();

loadHistory();

});

/* ==========================================
   WALLET
========================================== */

let ecoCoins=1450;

let totalXP=5200;

let streak=12;

function loadWallet(){

updateValue("#walletCoins",ecoCoins);

updateValue("#walletXP",totalXP);

updateValue("#walletStreak",streak);

}

function updateValue(id,value){

const element=document.querySelector(id);

if(!element) return;

let current=0;

const speed=Math.ceil(value/80);

const timer=setInterval(()=>{

current+=speed;

if(current>=value){

current=value;

clearInterval(timer);

}

element.innerHTML=current.toLocaleString();

},20);

}

/* ==========================================
   REDEEM BUTTON
========================================== */

function initializeRedeemButtons(){

const buttons=document.querySelectorAll(".redeem-btn");

buttons.forEach(button=>{

button.addEventListener("click",()=>{

const cost=parseInt(button.dataset.cost);

const reward=button.dataset.reward;

redeemReward(cost,reward);

});

});

}

function redeemReward(cost,reward){

if(ecoCoins<cost){

error("Not enough Eco Coins.");

return;

}

ecoCoins-=cost;

updateWallet();

success(`${reward} Redeemed Successfully`);

saveHistoryItem(reward,cost);

}

function updateWallet(){

const coin=document.querySelector("#walletCoins");

if(coin){

coin.innerHTML=ecoCoins.toLocaleString();

}

}

/* ==========================================
   BADGES
========================================== */

function initializeBadgeAnimation(){

const badges=document.querySelectorAll(".badge-card");

badges.forEach((badge,index)=>{

badge.style.opacity="0";

badge.style.transform="translateY(30px)";

setTimeout(()=>{

badge.style.transition=".5s";

badge.style.opacity="1";

badge.style.transform="translateY(0)";

},index*150);

});

}
/* ==========================================
   REWARD HISTORY
========================================== */

let rewardHistory = JSON.parse(
    localStorage.getItem("rewardHistory") || "[]"
);

function saveHistoryItem(reward,cost){

    rewardHistory.unshift({

        reward:reward,

        cost:cost,

        date:new Date().toLocaleString(),

        status:"Redeemed"

    });

    localStorage.setItem(

        "rewardHistory",

        JSON.stringify(rewardHistory)

    );

    loadHistory();

}

function loadHistory(){

    const tbody=document.querySelector("#rewardHistoryBody");

    if(!tbody) return;

    tbody.innerHTML="";

    rewardHistory.forEach(item=>{

        tbody.innerHTML+=`

        <tr>

            <td>${item.date}</td>

            <td>${item.reward}</td>

            <td>${item.cost} Coins</td>

            <td>

                <span class="success">

                    ${item.status}

                </span>

            </td>

        </tr>

        `;

    });

}

/* ==========================================
   POPUP
========================================== */

function showRewardPopup(title){

    const popup=document.createElement("div");

    popup.className="achievement-popup";

    popup.innerHTML=`

        <h3>🎁 Reward Redeemed</h3>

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

        },300);

    },3000);

}

/* ==========================================
   DOWNLOAD REPORT
========================================== */

const report=document.querySelector("#downloadRewards");

if(report){

    report.addEventListener("click",()=>{

        let text="EcoVerse Rewards Report\n\n";

        rewardHistory.forEach(item=>{

            text+=

`${item.date}
${item.reward}
${item.cost} Coins

`;

        });

        const blob=new Blob(

            [text],

            {

                type:"text/plain"

            }

        );

        const link=document.createElement("a");

        link.href=URL.createObjectURL(blob);

        link.download="Rewards_Report.txt";

        link.click();

        success("Rewards Report Downloaded");

    });

}

/* ==========================================
   RESET WALLET
========================================== */

const reset=document.querySelector("#resetWallet");

if(reset){

    reset.addEventListener("click",()=>{

        ecoCoins=1450;

        totalXP=5200;

        streak=12;

        updateWallet();

        success("Wallet Reset");

    });

}

/* ==========================================
   DAILY BONUS
========================================== */

const daily=document.querySelector("#dailyBonus");

if(daily){

    daily.addEventListener("click",()=>{

        ecoCoins+=50;

        updateWallet();

        success("+50 Daily Bonus Coins");

    });

}

/* ==========================================
   REWARD COUNT
========================================== */

function updateRewardCount(){

    const count=document.querySelector("#rewardCount");

    if(count){

        count.innerHTML=rewardHistory.length;

    }

}

updateRewardCount();

/* ==========================================
   LOG
========================================== */

console.log(

"%cRewards Ready 🎁",

"color:#22C55E;font-size:16px;font-weight:bold;"

);