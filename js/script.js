/*==========================================
KANKSH GLOBAL SERVICES
script.js
==========================================*/

/* Loader */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";

        loader.style.visibility = "hidden";

    },1200);

});


/*=============================
Sticky Navbar
==============================*/

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 80){

        navbar.classList.add("scrolled");

    }

    else{

        navbar.classList.remove("scrolled");

    }

});


/*=============================
Mobile Menu
==============================*/

const menuBtn = document.querySelector(".menu-btn");

const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click",()=>{

    navLinks.classList.toggle("active");

});


/*=============================
Close Menu
==============================*/

document.querySelectorAll(".nav-links a").forEach(link=>{

    link.addEventListener("click",()=>{

        navLinks.classList.remove("active");

    });

});


/*=============================
Smooth Scroll
==============================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

const target=document.querySelector(this.getAttribute("href"));

if(target){

target.scrollIntoView({

behavior:"smooth"

});

}

});

});


/*=============================
Reveal Animation
==============================*/

const reveal=document.querySelectorAll("section");

function revealSection(){

const trigger=window.innerHeight*0.85;

reveal.forEach(sec=>{

const top=sec.getBoundingClientRect().top;

if(top<trigger){

sec.classList.add("fade-up");

sec.classList.add("show");

}

});

}

window.addEventListener("scroll",revealSection);

revealSection();


/*=============================
Counter Animation
==============================*/

const counters=document.querySelectorAll(".counter");

const speed=200;

counters.forEach(counter=>{

function update(){

const target=+counter.dataset.target;

const count=+counter.innerText;

const increment=target/speed;

if(count<target){

counter.innerText=Math.ceil(count+increment);

setTimeout(update,10);

}

else{

counter.innerText=target;

}

}

update();

});


/*=============================
Back To Top
==============================*/

const topBtn=document.querySelector(".top-btn");

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topBtn.classList.add("show");

}

else{

topBtn.classList.remove("show");

}

});


/*=============================
FAQ Accordion
==============================*/

const faq=document.querySelectorAll(".faq-box");

faq.forEach(box=>{

box.addEventListener("click",()=>{

box.classList.toggle("active");

});

});


/*=============================
Active Navigation
==============================*/

const sections=document.querySelectorAll("section");

const nav=document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop;

if(pageYOffset>=sectionTop-150){

current=section.getAttribute("id");

}

});

nav.forEach(link=>{

link.classList.remove("current");

if(link.getAttribute("href")=="#"+current){

link.classList.add("current");

}

});

});


/*=============================
Gallery Hover
==============================*/

const images=document.querySelectorAll(".gallery-grid img");

images.forEach(img=>{

img.addEventListener("mouseover",()=>{

img.style.transform="scale(1.08)";

});

img.addEventListener("mouseleave",()=>{

img.style.transform="scale(1)";

});

});


/*=============================
Hero Parallax
==============================*/

window.addEventListener("scroll",()=>{

const hero=document.querySelector(".hero-image");

let value=window.scrollY;

hero.style.transform=`translateY(${value*0.25}px) scale(1.08)`;

});


/*=============================
Button Ripple
==============================*/

document.querySelectorAll(".primary-btn,.secondary-btn,.btn-call").forEach(btn=>{

btn.addEventListener("mouseenter",()=>{

btn.style.transition=".4s";

});

});


console.log("Kanksh Global Services Loaded Successfully");