// =========================
// SCREENS
// =========================

const loading = document.getElementById("loading");
const title = document.getElementById("title");
const opening = document.getElementById("opening");
const choice = document.getElementById("choice");
const creepy = document.getElementById("creepy");
const letterIntro = document.getElementById("letterIntro");
const letter = document.getElementById("letter");
const ending = document.getElementById("ending");

const continueBtn = document.getElementById("continueBtn");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const openEnvelopeBtn = document.getElementById("openEnvelopeBtn");
const envelope = document.getElementById("envelope");
const nextBtn = document.getElementById("nextBtn");

// NEW
const blackScreen = document.getElementById("blackScreen");
const jumpscareImg = document.getElementById("jumpscareImg");
const horror = document.getElementById("horror");
const bgm = document.getElementById("bgm");
// =========================
// LOADING
// =========================

const progress = document.getElementById("progress");
const loadingText = document.getElementById("loadingText");

const loadingMessages = [

    "Hulat lang dhai",
    "I'll miss u beh",
    "Ayaw ko limta kung masakses naka",
    "Available ko always to talk~",
    "YIIIEE GRADUATE YAN SHA",
    "Cleaning up the battlefield"

];

let loadDots = 1;

loadingText.textContent =
loadingMessages[Math.floor(Math.random() * loadingMessages.length)];

const loadingDots = setInterval(() => {

    loadingText.textContent =
    loadingMessages[Math.floor(Math.random() * loadingMessages.length)] +
    ".".repeat(loadDots);

    loadDots++;

    if(loadDots > 3){

        loadDots = 1;

    }

},700);

let value = 0;

const loadBar = setInterval(()=>{

    value++;

    progress.style.width = value + "%";

    if(value >= 100){

        clearInterval(loadBar);
        clearInterval(loadingDots);

        loading.classList.remove("active");
title.classList.add("active");
    }

},20);

// =========================
// OPEN LETTER
// =========================

continueBtn.addEventListener("click",()=>{

    // Start background music after user interaction
    bgm.volume = 0.35;
    bgm.loop = true;
    bgm.currentTime = 0;
    bgm.play().catch(err => console.log(err));

    title.classList.remove("active");
    opening.classList.add("active");

    const openingText =
    document.getElementById("openingText");

    let dots = 1;

    const animate = setInterval(()=>{

        openingText.textContent =
        "Opening" + ".".repeat(dots);

        dots++;

        if(dots>3){

            dots=1;

        }

    },300);

    setTimeout(()=>{

        clearInterval(animate);

        opening.classList.remove("active");
        choice.classList.add("active");

    },1200);

});

// =========================
// YES
// =========================

yesBtn.addEventListener("click",()=>{

    choice.classList.remove("active");
    letterIntro.classList.add("active");

});

// =========================
// NO
// =========================

noBtn.addEventListener("click",()=>{

    choice.classList.remove("active");
creepy.classList.add("active");

bgm.pause();
bgm.currentTime = 0;

horror.volume = 0.35;
horror.currentTime = 0;
horror.loop = true;
horror.play().catch(() => {});
    // Start creepy background music
horror.currentTime = 0;
horror.volume = 0.35;
horror.loop = true;
horror.play().catch(() => {});

    const creepyText =
    document.getElementById("creepyText");

    creepyText.innerHTML = "...";

    setTimeout(()=>{

        creepyText.innerHTML =
        "That wasn't one of your options.";

    },1800);

    setTimeout(()=>{

        creepyText.innerHTML =
        "I don't think<br>that was the right choice.";

    },5000);

    setTimeout(()=>{

        creepyText.innerHTML =
        "Try again.";

    },8500);

    // JUMPSCARE
    setTimeout(()=>{

        blackScreen.style.display = "block";

    },10200);

    setTimeout(()=>{

        blackScreen.style.display = "none";

// Stop creepy ambience
horror.pause();
horror.currentTime = 0;

// Show jumpscare
jumpscareImg.style.display = "block";

    },10700);

    setTimeout(()=>{

        jumpscareImg.style.display = "none";

bgm.currentTime = 0;
bgm.play().catch(() => {});

creepy.classList.remove("active");
choice.classList.add("active");

noBtn.style.display = "none";

    },11500);

});

// =========================
// OPEN ENVELOPE
// =========================

openEnvelopeBtn.addEventListener("click",()=>{

    envelope.classList.add("open");

    openEnvelopeBtn.style.display = "none";

    setTimeout(()=>{

        letterIntro.classList.remove("active");
        letter.classList.add("active");

        startTyping();

    },700);

});

// =========================
// LETTER
// =========================

const letterContent =
document.getElementById("letterContent");

const message = `Dear Joy-joy

Sa kalipayon sa grupo, unta 
ginapalipay ka sa isa dira. 
Yiiieeee~

Joy, maskin wala ta gauban, I see you as a friend no matter what. I see you as my circle maskin na wala naka gauban saamoa jud. Wala ka ga open up. Wala naka ga talk or anything, you have every right to do what you’re comfortable with. We are very happy always sa imohang successes and ginacelebrate namo na ni Sam. Even at times na you fail, gina isip naming na it doesn’t mean its you na dapat idoyidoyon nalang. I know aware ka may prejudice ang class sayo, ikaw napud nag open ana saamoa. Pero I hope you know, those prejudice are not even half of who you truly are. Dali raman gud makakita ug mali, pero kung tanawon jud ka nila. You are person who is so easy to talk to, hang out with, very talented in, multiple fields, mursigido, at higit pa sa lahat poganda. I hope may araw na comfortable naka dili mag glasses in public because beauty is in the eye of the beholder, and you too are a beholder. I hope you see your true beauty (kagwapo). I love you art buddy, and will certainly miss ya! CONGRATS GRADUATE!

-RURU

P.S. you can call me if u need anything 09391220899

P.P.S. G-cash ko rin yan wag moko kalimutan kung sumakses ka na salamat! May God Bless you!
`; 

let index = 0;

function startTyping(){

    letterContent.innerHTML = "";

    nextBtn.style.display = "none";

    index = 0;

    const typing = setInterval(()=>{

        letterContent.innerHTML =
        message.substring(0,index).replace(/\n/g,"<br>");

        index++;

        if(index > message.length){

            clearInterval(typing);

            setTimeout(()=>{

                nextBtn.style.display = "block";

            },3000);

        }

    },25);

}

// =========================
// LETTER -> ENDING
// =========================

nextBtn.addEventListener("click",()=>{

    letter.classList.remove("active");
    ending.classList.add("active");

});