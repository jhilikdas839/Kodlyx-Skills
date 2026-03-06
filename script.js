document.addEventListener("DOMContentLoaded", function () {

/* ==============================
WHATSAPP ENQUIRY SYSTEM
============================== */

const buttons = document.querySelectorAll(".enquiry-btn");

buttons.forEach(function(button){

button.addEventListener("click", function(){

let course = this.getAttribute("data-course");

let message = `Hello, I want details about the Kodlyx.skills ${course} course.`;

let phone = "917908880693";

let url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

window.open(url, "_blank");

});

});


/* ==============================
MOBILE NAVBAR TOGGLE
============================== */

const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

if(hamburger){

hamburger.addEventListener("click", function(){

navLinks.classList.toggle("active");

});

}


/* ==============================
AUTO CLOSE MENU
============================== */

document.querySelectorAll(".nav-links a").forEach(link => {

link.addEventListener("click", () => {

navLinks.classList.remove("active");

});

});


/* ==============================
GSAP ANIMATIONS
============================== */

if(typeof gsap !== "undefined"){

gsap.registerPlugin(ScrollTrigger);


/* HERO ANIMATION */

gsap.from(".hero-title",{
y:80,
opacity:0,
duration:1
});

gsap.from(".hero-text",{
y:40,
opacity:0,
duration:1,
delay:0.3
});

gsap.from(".hero .enquiry-btn",{
scale:0.8,
opacity:0,
duration:0.8,
delay:0.6
});


/* AI COURSE CARDS */

gsap.utils.toArray(".card").forEach(card => {

gsap.from(card,{
scrollTrigger:{
trigger:card,
start:"top 85%"
},
y:60,
opacity:0,
duration:0.8
});

});


/* COURSE CARDS */

gsap.utils.toArray(".course-card").forEach(card => {

gsap.from(card,{
scrollTrigger:{
trigger:card,
start:"top 85%"
},
y:60,
opacity:0,
duration:0.8
});

});


/* CONTACT CARDS */

gsap.utils.toArray(".contact-card").forEach(card => {

gsap.from(card,{
scrollTrigger:{
trigger:card,
start:"top 85%"
},
y:50,
opacity:0,
duration:0.8
});

});


/* REFRESH SCROLLTRIGGER */

ScrollTrigger.refresh();

}

});