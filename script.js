const music = document.getElementById("music");
// ==========================
// ЭЛЕМЕНТЫ
// ==========================

const giftScreen = document.getElementById("gift-screen");
const heartScreen = document.getElementById("heart-screen");
const mainScreen = document.getElementById("main");

const gift = document.getElementById("gift");
const lid = document.querySelector(".lid");

const magicHeart = document.getElementById("magic-heart");

const finalButton = document.getElementById("finalButton");
const finalMessage = document.getElementById("finalMessage");

// ==========================
// ОТКРЫТИЕ ПОДАРКА
// ==========================

gift.onclick = () => {
music.volume = 0.4;
music.play();

    lid.style.transform = "translateY(-120px) rotate(-12deg)";
    gift.style.pointerEvents = "none";

    for(let i=0;i<40;i++){

        createHeart();

    }

    setTimeout(()=>{

        giftScreen.classList.add("hidden");
        heartScreen.classList.remove("hidden");

    },1800);

};

// ==========================
// СЕРДЕЧКО
// ==========================

magicHeart.onclick=()=>{

    magicHeart.animate([

        {
            transform:"scale(1)"
        },

        {
            transform:"scale(8)",
            opacity:0
        }

    ],{

        duration:900,

        fill:"forwards"

    });

    setTimeout(()=>{

        heartScreen.classList.add("hidden");

        mainScreen.classList.remove("hidden");

    },850);

};

// ==========================
// ЛЕТАЮЩИЕ СЕРДЦА
// ==========================

function createHeart(){

    const heart=document.createElement("div");

    heart.className="heart";

    const arr=[
        "💗",
        "💕",
        "💖",
        "💘",
        "💞"
    ];

    heart.innerHTML=arr[Math.floor(Math.random()*arr.length)];

    heart.style.left=Math.random()*100+"vw";

    heart.style.fontSize=(18+Math.random()*28)+"px";

    heart.style.animationDuration=(4+Math.random()*4)+"s";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },7000);

}

setInterval(createHeart,250);

// ==========================
// ЛЕПЕСТКИ САКУРЫ
// ==========================

function createPetal(){

    const petal=document.createElement("div");

    petal.className="petal";

    petal.innerHTML="🌸";

    petal.style.left=Math.random()*100+"vw";

    petal.style.fontSize=(14+Math.random()*16)+"px";

    petal.style.animationDuration=(6+Math.random()*5)+"s";

    document.body.appendChild(petal);

    setTimeout(()=>{

        petal.remove();

    },11000);

}

setInterval(createPetal,600);

// ==========================
// БЛЁСТКИ
// ==========================

function createSparkle(){

    const s=document.createElement("div");

    s.className="sparkle";

    s.style.left=Math.random()*100+"vw";

    s.style.top=Math.random()*100+"vh";

    document.body.appendChild(s);

    setTimeout(()=>{

        s.remove();

    },2500);

}

setInterval(createSparkle,350);

// ==========================
// ТАЙМЕР
// ==========================

const startDate=new Date("2025-09-07T00:00:00");

function updateTimer(){

    const now=new Date();

    const diff=now-startDate;

    const days=Math.floor(diff/1000/60/60/24);

    const hours=Math.floor(diff/1000/60/60)%24;

    const minutes=Math.floor(diff/1000/60)%60;

    const seconds=Math.floor(diff/1000)%60;

    document.getElementById("days").textContent=days;
    document.getElementById("hours").textContent=hours;
    document.getElementById("minutes").textContent=minutes;
    document.getElementById("seconds").textContent=seconds;

}

updateTimer();

setInterval(updateTimer,1000);

// ==========================
// ФИНАЛ
// ==========================

finalButton.onclick=()=>{

    finalMessage.classList.add("show");

    for(let i=0;i<180;i++){

        setTimeout(createHeart,i*25);

    }

};