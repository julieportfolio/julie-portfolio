/* ===========================================
   JULIE PORTFOLIO
   SCRIPT.JS - PART 1
=========================================== */

// ===============================
// Custom Cursor
// ===============================

const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", (e) => {

cursor.style.left = e.clientX + "px";

cursor.style.top = e.clientY + "px";

});

// ===============================
// Scroll Progress Bar
// ===============================

const scrollBar = document.querySelector(".scrollBar");

window.addEventListener("scroll", () => {

const scrollTop = document.documentElement.scrollTop;

const scrollHeight =
document.documentElement.scrollHeight -
document.documentElement.clientHeight;

const progress = (scrollTop / scrollHeight) * 100;

scrollBar.style.width = progress + "%";

});

// ===============================
// Scroll To Top Button
// ===============================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

if(window.scrollY > 500){

topBtn.style.display = "block";

}else{

topBtn.style.display = "none";

}

});

topBtn.onclick = () => {

window.scrollTo({

top:0,

behavior:"smooth"

});

};

// ===============================
// Navbar Background
// ===============================

const nav = document.querySelector("nav");

window.addEventListener("scroll",()=>{

if(window.scrollY > 80){

nav.style.background="rgba(10,10,20,.85)";

nav.style.backdropFilter="blur(20px)";

}else{

nav.style.background="rgba(15,15,25,.55)";

}

});

// ===============================
// Hero Image Hover Effect
// ===============================

const heroImage = document.querySelector(".heroImage img");

heroImage.addEventListener("mouseenter",()=>{

heroImage.style.transform="scale(1.05) rotate(2deg)";

});

heroImage.addEventListener("mouseleave",()=>{

heroImage.style.transform="scale(1) rotate(0deg)";

});

// ===============================
// Button Hover Animation
// ===============================

document.querySelectorAll(".btn1,.btn2,.hireBtn").forEach(button=>{

button.addEventListener("mouseenter",()=>{

button.style.transform="translateY(-4px)";

});

button.addEventListener("mouseleave",()=>{

button.style.transform="translateY(0px)";

});

});












/* ===========================================
   SCRIPT.JS - PART 2
=========================================== */

// ===============================
// Portfolio Hover Glow
// ===============================

const portfolioItems = document.querySelectorAll(".item");

portfolioItems.forEach(item=>{

item.addEventListener("mouseenter",()=>{

item.style.boxShadow="0 0 40px rgba(124,58,237,.55)";

});

item.addEventListener("mouseleave",()=>{

item.style.boxShadow="0 12px 35px rgba(0,0,0,.35)";

});

});

// ===============================
// Scroll Reveal Animation
// ===============================

const revealElements=document.querySelectorAll(

".about,.services,.portfolio,.whyChoose,.reviews,.faq,.contact,.counter"

);

function reveal(){

const trigger=window.innerHeight-120;

revealElements.forEach(el=>{

const top=el.getBoundingClientRect().top;

if(top<trigger){

el.style.opacity="1";

el.style.transform="translateY(0px)";

}else{

el.style.opacity="0";

el.style.transform="translateY(60px)";

}

});

}

window.addEventListener("scroll",reveal);

reveal();

// ===============================
// Active Navbar Link
// ===============================

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll("nav ul li a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-150;

const sectionHeight=section.clientHeight;

if(pageYOffset>=sectionTop){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});

// ===============================
// Animated Counter
// ===============================

const counters=document.querySelectorAll(".counterBox h2");

let started=false;

function startCounter(){

if(started) return;

const counterSection=document.querySelector(".counter");

if(!counterSection) return;

const top=counterSection.getBoundingClientRect().top;

if(top<window.innerHeight-100){

started=true;

counters.forEach(counter=>{

const text=counter.innerText;

const target=parseInt(text.replace(/\D/g,""))||0;

let count=0;

const speed=Math.max(10,Math.floor(target/60));

const timer=setInterval(()=>{

count+=speed;

if(count>=target){

counter.innerText=text;

clearInterval(timer);

}else{

if(text.includes("+")){

counter.innerText=count+"+";

}else{

counter.innerText=count;

}

}

},20);

});

}

}

window.addEventListener("scroll",startCounter);

startCounter();

// ===============================
// Contact Button Animation
// ===============================

const sendBtn=document.querySelector(".contactForm button");

if(sendBtn){

sendBtn.addEventListener("click",(e)=>{

e.preventDefault();

sendBtn.innerHTML="Sending...";

setTimeout(()=>{

sendBtn.innerHTML="Message Sent ✓";

},1200);

});

}









/* ===========================================
   SCRIPT.JS - PART 3
=========================================== */

// ===============================
// Portfolio Filter
// ===============================

const filterButtons = document.querySelectorAll(".filterButtons button");
const portfolioItems = document.querySelectorAll(".gallery .item");

filterButtons.forEach(button => {

button.addEventListener("click", () => {

filterButtons.forEach(btn => btn.classList.remove("active"));

button.classList.add("active");

const filter = button.innerText.toLowerCase();

portfolioItems.forEach(item => {

const text = item.innerText.toLowerCase();

if(filter === "all"){

item.style.display = "block";

}else if(text.includes(filter)){

item.style.display = "block";

}else{

item.style.display = "none";

}

});

});

});

// ===============================
// Typing Effect
// ===============================

const typingElement = document.querySelector(".heroText h2");

if(typingElement){

const words = [

"Graphic Designer",

"Logo Designer",

"Thumbnail Designer",

"Anime Artist",

"Poster Designer"

];

let wordIndex = 0;

let charIndex = 0;

let deleting = false;

function typeEffect(){

const current = words[wordIndex];

if(!deleting){

typingElement.textContent = current.substring(0,charIndex++);

if(charIndex > current.length){

deleting = true;

setTimeout(typeEffect,1200);

return;

}

}else{

typingElement.textContent = current.substring(0,charIndex--);

if(charIndex < 0){

deleting = false;

wordIndex = (wordIndex+1)%words.length;

}

}

setTimeout(typeEffect,deleting?50:100);

}

typeEffect();

}

// ===============================
// Fade In On Load
// ===============================

window.addEventListener("load",()=>{

document.body.style.opacity="0";

setTimeout(()=>{

document.body.style.transition="opacity .8s ease";

document.body.style.opacity="1";

},100);

});

// ===============================
// Floating Animation
// ===============================

portfolioItems.forEach((item,index)=>{

item.style.animation=`floatCard 4s ease-in-out ${index*0.2}s infinite`;

});

// ===============================
// Navbar Link Smooth Scroll
// ===============================

document.querySelectorAll('nav a').forEach(anchor=>{

anchor.addEventListener('click',function(e){

const target=document.querySelector(this.getAttribute('href'));

if(target){

e.preventDefault();

target.scrollIntoView({

behavior:'smooth'

});

}

});

});

// ===============================
// Contact Form
// ===============================

const form=document.querySelector(".contactForm");

if(form){

form.addEventListener("submit",(e)=>{

e.preventDefault();

alert("Thank you! Your message has been received.");

form.reset();

});

}

// ===============================
// Console Message
// ===============================

console.log("%cJulie Portfolio Loaded Successfully","color:#8b5cf6;font-size:18px;font-weight:bold;");








/* ===========================================
   EXTRA PREMIUM FEATURES
=========================================== */

// Image Lazy Loading
document.querySelectorAll("img").forEach(img=>{
    img.loading="lazy";
});

// Disable image dragging
document.querySelectorAll("img").forEach(img=>{
    img.draggable=false;
});

// Disable right click on images
document.querySelectorAll("img").forEach(img=>{
    img.addEventListener("contextmenu",e=>{
        e.preventDefault();
    });
});

// Small click animation
document.querySelectorAll("button,a").forEach(btn=>{

btn.addEventListener("click",()=>{

btn.style.transform="scale(.95)";

setTimeout(()=>{

btn.style.transform="";

},150);

});

});

// Random glow animation
setInterval(()=>{

document.querySelectorAll(".serviceCard,.aboutCard,.chooseCard").forEach(card=>{

card.style.boxShadow="0 0 25px rgba(124,58,237,.25)";

setTimeout(()=>{

card.style.boxShadow="";

},700);

});

},4000);

// Welcome message
console.log("Welcome to Julie Portfolio");

