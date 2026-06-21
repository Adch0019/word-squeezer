alert("Script Loaded");

let voiceCooldown = false;
let lastMilestone = 0;
function playVoice(text){

window.speechSynthesis.cancel(); // IMPORTANT

const speech = new SpeechSynthesisUtterance(text);

speech.lang = "en-US";
speech.rate = 1;
speech.pitch = 1;

window.speechSynthesis.speak(speech);

}
function checkMilestone(){

if(score === 50){
    playVoice("Good");
}

else if(score === 100){
    playVoice("Great");
}

else if(score === 150){
    playVoice("Excellent");
}

}


const randomMessage =
messages[Math.floor(Math.random() * messages.length)];

playVoice(randomMessage);

document.getElementById("message").innerHTML =
"👧 " + randomMessage;


const cardDatabase = [

{
id:1,
name:"Shadow Phoenix",
unlock:10,
rarity:"common",
section:"free"
},

{
id:2,
name:"Cyber Dragon",
unlock:50,
rarity:"common",
section:"free"
},

{
id:3,
name:"Nova Hunter",
unlock:100,
rarity:"rare",
section:"free"
},

{
id:4,
name:"Quantum Titan",
unlock:200,
rarity:"rare",
section:"free"
},

{
id:5,
name:"Galaxy King",
unlock:300,
rarity:"epic",
section:"free"
},

{
id:6,
name:"Infinity Beast",
unlock:400,
rarity:"epic",
section:"free"
},

{
id:7,
name:"Dark Matrix",
unlock:500,
rarity:"legendary",
section:"free"
},

{
id:8,
name:"Solar Knight",
unlock:600,
rarity:"legendary",
section:"free"
},

{
id:9,
name:"Omega Reaper",
unlock:700,
rarity:"mythic",
section:"free"
},

{
id:10,
name:"Nano Guardian",
unlock:800,
rarity:"mythic",
section:"free"
},

{
id:11,
name:"Celestial Lord",
unlock:900,
rarity:"mythic",
section:"free"
},

{
id:12,
name:"Void Emperor",
unlock:1000,
rarity:"mythic",
section:"free"
},

{
id:13,
name:"Ultra Titan",
unlock:1500,
rarity:"legendary",
section:"upgrade"
},

{
id:14,
name:"Storm Dragon",
unlock:2000,
rarity:"legendary",
section:"upgrade"
},

{
id:15,
name:"Ancient King",
unlock:3000,
rarity:"mythic",
section:"upgrade"
},

{
id:16,
name:"Dark Universe",
unlock:4000,
rarity:"mythic",
section:"upgrade"
},

{
id:17,
name:"Infinity God",
unlock:5000,
rarity:"mythic",
section:"upgrade"
},

{
id:18,
name:"Time Breaker",
unlock:6000,
rarity:"mythic",
section:"upgrade"
},

{
id:19,
name:"Chaos Titan",
unlock:7000,
rarity:"mythic",
section:"upgrade"
},

{
id:20,
name:"Omega Creator",
unlock:8000,
rarity:"mythic",
section:"upgrade"
},

{
id:21,
name:"Reality Master",
unlock:9000,
rarity:"mythic",
section:"upgrade"
},

{
id:22,
name:"Supreme One",
unlock:10000,
rarity:"mythic",
section:"upgrade"
}

];

const cardNames = [
"Shadow Phoenix",
"Quantum Titan",
"Cyber Dragon",
"Nova Hunter",
"Bio Warrior",
"Galaxy King",
"Neon Spirit",
"Dark Matrix",
"Solar Knight",
"Infinity Beast",
"Omega Reaper",
"Nano Guardian"
];

const words = [
"PYTHON",
"JAVA",
"JAVASCRIPT",
"RESEARCH",
"SCIENCE",
"MICROSCOPE",
"ROBOTICS",
"NETWORK",
"DATABASE",
"CYBERSECURITY",
"ARTIFICIALINTELLIGENCE",
"BIOTECHNOLOGY",
"MACHINELEARNING",
"NANOTECHNOLOGY",
"ENGINEERING",
"COMPUTER",
"PROGRAMMING",
"QUANTUM",
"DIGITAL",
"FUTURE"
];

let score = 0;

let currentWord = "";
let currentLength = 0;
let timer = 0;

let countdown;
let shrink;

let previousWord = "";

let solvedWords =
parseInt(
localStorage.getItem("solvedWords")
) || 0;

let unlockedCards =
JSON.parse(
localStorage.getItem("unlockedCards")
) || [];

// function playSuccessSound(){

// const ctx =
// new(
// window.AudioContext ||
// window.webkitAudioContext
// )();

// const osc =
// ctx.createOscillator();

// const gain =
// ctx.createGain();

// osc.connect(gain);
// gain.connect(ctx.destination);

// osc.frequency.value = 700;

// gain.gain.value = 0.2;

// osc.start();

// osc.stop(
// ctx.currentTime + 0.2
// );

// }

function launchConfetti(){

confetti({
particleCount:150,
spread:90
});

}

function getRandomWord(){

let word;

do{

word =
words[
Math.floor(
Math.random()*words.length
)
];

}
while(word === previousWord);

previousWord = word;

return word;

}

function startRound(){

clearInterval(countdown);
clearInterval(shrink);

currentWord =
getRandomWord();

currentLength =
currentWord.length;

timer =
currentLength <= 8
? 10
: currentLength <= 15
? 15
: 20;

const wordEl =
document.getElementById("word");

wordEl.innerText =
currentWord;

wordEl.style.fontSize =
"55px";

document.getElementById(
"answer"
).value = "";

document.getElementById(
"message"
).innerHTML = "";

document.getElementById(
"timer"
).innerText =
"⏳ Time: " + timer;

countdown =
setInterval(()=>{

timer--;

document.getElementById(
"timer"
).innerText =
"⏳ Time: " + timer;

if(timer <= 0){

clearInterval(countdown);
clearInterval(shrink);

document.getElementById(
"message"
).innerHTML =
"⏰ Time Up! Answer = "

* currentLength;

setTimeout(
startRound,
2500
);

}

},1000);

let size = 55;

shrink =
setInterval(()=>{

size -= 2;

if(size <= 12){

size = 12;
clearInterval(shrink);

}

wordEl.style.fontSize =
size + "px";

},1000);

}

function updateProgress(){

let percent =
(solvedWords / 10) * 100;

document.getElementById(
"progressBar"
).style.width =
percent + "%";

document.getElementById(
"progressText"
).innerText =
solvedWords +
" / 10 Words";

if(solvedWords === 5){

document.getElementById(
"message"
).innerHTML =
"🎁 Only 5 more words needed for a Unique Card!";

}

}

function createCard(){

const rarities = [

"common",
"common",
"common",

"rare",
"rare",

"epic",

"legendary",

"mythic"

];

const rarity =
rarities[
Math.floor(
Math.random()*rarities.length
)
];

const card = {

id:
Math.floor(
10000 +
Math.random()*90000
),

name:
cardNames[
Math.floor(
Math.random()*cardNames.length
)
],

character:
currentWord[0],

rarity:
rarity

};

cards.push(card);

localStorage.setItem(
"cards",
JSON.stringify(cards)
);

document.getElementById(
"cardUnlockPage"
).style.display =
"flex";

document.getElementById(
"unlockCard"
).innerHTML =
`
<h1>✨ NEW CARD ✨</h1>

<h2>${card.name}</h2>

<h3>${card.rarity.toUpperCase()}</h3>

<p>Character: ${card.character}</p>

<p>ID: ${card.id}</p>
`;

setTimeout(()=>{

document.getElementById(
"cardUnlockPage"
).style.display =
"none";

},4000);

showCards();

}

function showCards(){

let freeHTML = "";
let upgradeHTML = "";

cardDatabase.forEach(card=>{

let unlocked =
unlockedCards.includes(card.id);

let cardHTML = unlocked ?

`
<div class="card ${card.rarity}">
<h2>${card.name}</h2>
<p>${card.rarity}</p>
</div>
`

:

`
<div class="card">
<h2>🔒 Locked</h2>
<p>Unlock at ${card.unlock} Points</p>
</div>
`;

if(card.section === "free"){

freeHTML += cardHTML;

}else{

upgradeHTML += cardHTML;

}

});

document.getElementById(
"freeCardsArea"
).innerHTML = freeHTML;

document.getElementById(
"upgradeCardsArea"
).innerHTML = upgradeHTML;

}

function checkAnswer(){

const answer =
parseInt(
document.getElementById(
"answer"
).value
);

if(isNaN(answer)){

document.getElementById(
"message"
).innerHTML =
"⚠️ Enter a number";

return;

}

if(answer === currentLength){

score += 5;


showGirlMessage();
checkMilestone();
checkCardUnlocks();

solvedWords++;

localStorage.setItem(
"solvedWords",
solvedWords
);

updateProgress();

if(solvedWords >= 10){

createCard();

solvedWords = 0;

localStorage.setItem(
"solvedWords",
0
);
let lastGirlScore = 0;
if(score - lastGirlScore >= 5){
    showGirlMessage();
    lastGirlScore = score;
}

updateProgress();

}

playSuccessSound();

launchConfetti();

document.getElementById(
"score"
).innerText =
"⭐ Points: " + score;

document.getElementById(
"message"
).innerHTML =
"🎉 Correct! +5 Points";

clearInterval(countdown);
clearInterval(shrink);

setTimeout(
startRound,
2000
);

}
else{

document.getElementById(
"message"
).innerHTML =
"❌ Wrong! Try Again";
lastMilestone = 0; 

}


}



document
.getElementById("answer")
.addEventListener(
"keydown",
function(e){

if(e.key === "Enter"){

checkAnswer();

}

});

document
.getElementById("collectionBtn")
.addEventListener(
"click",
()=>{

showCards();

document
.getElementById(
"collectionPage"
)
.style.display =
"block";

}
);

document
.getElementById(
"closeCollection"
)
.addEventListener(
"click",
()=>{

document
.getElementById(
"collectionPage"
)
.style.display =
"none";

}
);

showCards();
updateProgress();
startRound();
function checkCardUnlocks(){

cardDatabase.forEach(card=>{

if(
score >= card.unlock &&
!unlockedCards.includes(card.id)
){

unlockedCards.push(card.id);

localStorage.setItem(
"unlockedCards",
JSON.stringify(unlockedCards)
);

showUnlockPopup(card);

}

});

}
function showUnlockPopup(card){

document.getElementById(
"cardUnlockPage"
).style.display = "flex";

document.getElementById(
"unlockCard"
).innerHTML = `
<h2>${card.name}</h2>
<h3>${card.rarity.toUpperCase()}</h3>
<p>Unlocked at ${card.unlock} Points</p>
`;

setTimeout(()=>{

document.getElementById(
"cardUnlockPage"
).style.display = "none";

},4000);

}
document
.getElementById("collectionBtn")
.onclick = ()=>{

showCards();

document
.getElementById(
"collectionPage"
)
.style.display =
"block";

};

document
.getElementById(
"closeCollection"
)
.onclick = ()=>{

document
.getElementById(
"collectionPage"
)
.style.display =
"none";

};
let solvedWords = 0;
let isSignedUp =
localStorage.getItem("signedUp") === "true";

function checkSignupRequirement(){

```
if(
    solvedWords >= 10 &&
    !isSignedUp
){

    document.getElementById(
        "signupPopup"
    ).style.display = "flex";

}
```

}

function signupUser(){

```
const username =
document.getElementById(
    "username"
).value;

const email =
document.getElementById(
    "email"
).value;

if(
    username === "" ||
    email === ""
){
    alert("Fill all fields");
    return;
}

localStorage.setItem(
    "signedUp",
    "true"
);

isSignedUp = true;

document.getElementById(
    "signupPopup"
).style.display = "none";

alert("Signup Successful!");
```

}
let isSignedUp =
localStorage.getItem("signedUp")
=== "true";

function checkSignupRequirement(){

if(
solvedWords >= 10 &&
!isSignedUp
){

document.getElementById(
"signupPopup"
).style.display =
"flex";

}

}

function signupUser(){

const username =
document.getElementById(
"username"
).value;

const email =
document.getElementById(
"email"
).value;

if(
username === "" ||
email === ""
){

alert("Fill all fields");
return;

}

localStorage.setItem(
"signedUp",
"true"
);

isSignedUp = true;

document.getElementById(
"signupPopup"
).style.display =
"none";

alert(
"Signup Successful!"
);

}
