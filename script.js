// ❤️ LOGIN
function checkLogin(){
let v=document.getElementById("pass").value.toLowerCase().trim();

if(v==="mansi"){

let msg=document.getElementById("loveMsg");
msg.classList.remove("hidden");

setTimeout(()=>{ msg.classList.add("hidden"); },1500);

setTimeout(()=>{
document.getElementById("loginPage").style.display="none";
document.getElementById("loadingPage").classList.remove("hidden");
},1700);

setTimeout(()=>{
document.getElementById("loadingPage").classList.add("hidden");
document.getElementById("coverPage").classList.remove("hidden");
},3500);

}else{
document.getElementById("error").innerText="Access denied";
}
}


// 💎 OPEN DIARY
function openDiary(){

page = 0; // reset page

let book=document.querySelector(".book");
let diary=document.getElementById("diary");

book.classList.add("open");

setTimeout(()=>{
document.getElementById("coverPage").style.display="none";
diary.classList.remove("hidden");
diary.style.display="flex";

loadPage();
startMusic();

},1200);
}


// 🎵 MUSIC SYSTEM
let musicStarted=false;

function startMusic(){
if(musicStarted) return;
musicStarted=true;

let s1=document.getElementById("song1");
let s2=document.getElementById("song2");

s1.volume=0.7;
s2.volume=0.7;

s1.play().catch(()=>{});
s1.onended=()=>{ s2.play().catch(()=>{}); };
}


// 🌧️ FALLING HEARTS + PHOTOS
let photos=[];
for(let i=1;i<=23;i++){ photos.push("photos/m"+i+".jpg"); }

setInterval(()=>{
let el=document.createElement("div");
el.style.position="fixed";
el.style.top="-40px";
el.style.left=Math.random()*100+"vw";
el.style.zIndex="1";
el.style.animation="fall 6s linear";

if(Math.random()<0.5){
el.innerHTML="❤️";
el.style.fontSize="22px";
}else{
let r=photos[Math.floor(Math.random()*photos.length)];
el.innerHTML="<img src='"+r+"' width='40' style='border-radius:50%'>";
}

document.body.appendChild(el);
setTimeout(()=>el.remove(),6000);
},400);

let style=document.createElement("style");
style.innerHTML=`@keyframes fall{to{transform:translateY(110vh)}}`;
document.head.appendChild(style);


// 📖 DIARY DATA
let page=0;

let diaryData=[

{
title:"Mansi — meri pyari si patnii jii ❤️",
text:`Yeh diary sirf kuch pages ka collection nahi hai…  
yeh meri feelings ka ek chhota sa world hai jisme har page par sirf aap ho.  
Kabhi socha nahi tha ki life me koi itna special aa jayega  
jiski presence hi sab kuch change kar degi.`,
photo:"photos/p1.jpg"
},

{
title:"2018 — Sab yahin se shuru hua",
text:`Ek random si start  
aaj meri life ka sabse strong bond ban chuka hai.  
Har dua me ab sirf aap ho.`,
photo:"photos/p2.jpg"
},

{
title:"Raat bhar baatein",
text:`Calls, chats, hasi…  
Aap se baat karna meri daily happiness ban gaya.`,
photo:"photos/p3.jpg"
},

{
title:"Cute fights bhi zaroori thi",
text:`Thodi si narazgi  
par har baar pyaar aur strong ho gaya.`,
photo:"photos/p4.jpg"
},

{
title:"Har situation me saath",
text:`Ups & downs aaye  
par aapka saath kabhi kam nahi hua.`,
photo:"photos/p5.jpg"
},

{
title:"Aaj",
text:`Life ne mujhe sabse beautiful gift diya hai —  
aap.`,
photo:"photos/p6.jpg"
},

{
title:"Future dreams",
text:`Ek ghar…  
ek peaceful life…  
aur usme aap mere saath.`,
photo:"photos/p1.jpg"
},

{
title:"Dil se ek baat",
text:`Aap sirf meri girlfriend nahi…  
meri future wife ho.`,
photo:"photos/p2.jpg"
},

{
title:"Mansi… 💍",
text:`Kya aap hamesha ke liye meri banengi? ❤️`,
photo:"photos/p3.jpg"
},

{
title:"❤️",
text:`Made by your medhak 🐸  
with bahut saara pyaar…`,
photo:"photos/p6.jpg"
},

{
title:"Final",
text:`Aage ek surprise aur hai…  
Neeche click kijiye ❤️`,
photo:"photos/p1.jpg",
isFinal:true
}

];


// 📖 LOAD PAGE
function loadPage(){

document.getElementById("pageTitle").innerText=diaryData[page].title;

if(diaryData[page].isFinal){
document.getElementById("pageText").innerHTML = diaryData[page].text +
`<br><br>
<button onclick="openFinalSurprise()" 
style="padding:14px 28px;background:gold;border:none;border-radius:25px;font-size:18px;cursor:pointer;">
Haan dikhao aage ka surprise ❤️
</button>`;
}else{
document.getElementById("pageText").innerText=diaryData[page].text;
}

document.getElementById("pagePhoto").src=diaryData[page].photo;
}


// 👉 NEXT
function nextPage(){
if(page < diaryData.length-1){

let left=document.getElementById("leftPage");
let right=document.getElementById("rightPage");

left.classList.add("flip-next");
right.classList.add("flip-next");

setTimeout(()=>{
page++;
loadPage();
left.classList.remove("flip-next");
right.classList.remove("flip-next");
},500);
}
}


// 👉 PREV
function prevPage(){
if(page>0){

let left=document.getElementById("leftPage");
let right=document.getElementById("rightPage");

left.classList.add("flip-prev");
right.classList.add("flip-prev");

setTimeout(()=>{
page--;
loadPage();
left.classList.remove("flip-prev");
right.classList.remove("flip-prev");
},500);
}
}


// 🎁 FINAL PAGE REDIRECT
function openFinalSurprise(){
window.location.href="final.html";
}
