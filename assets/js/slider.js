/* =====================================
   YANTROMITRA
   HERO SLIDER
===================================== */

document.addEventListener(
"DOMContentLoaded",
initializeHeroSlider
);

function initializeHeroSlider(){

const slider =
document.querySelector(
".hero-slider"
);

if(!slider) return;

const slides =
slider.querySelectorAll(
".hero-slide"
);

const prevButton =
slider.querySelector(
".slider-prev"
);

const nextButton =
slider.querySelector(
".slider-next"
);

const controls =
slider.querySelector(
".slider-controls"
);

if(slides.length <= 1) return;

/* =====================================
   VARIABLES
===================================== */

let currentIndex = 0;

let autoPlay;

/* =====================================
   CREATE DOTS
===================================== */

slides.forEach((slide,index)=>{

const dot =
document.createElement(
"button"
);

dot.classList.add(
"slider-dot"
);

if(index === 0){

dot.classList.add(
"active"
);

}

dot.setAttribute(
"aria-label",
`Slide ${index + 1}`
);

dot.addEventListener(
"click",
()=>{

goToSlide(index);

}

);

controls.appendChild(dot);

});

const dots =
slider.querySelectorAll(
".slider-dot"
);

/* =====================================
   SHOW SLIDE
===================================== */

function goToSlide(index){

slides.forEach(slide=>{

slide.classList.remove(
"active"
);

});

dots.forEach(dot=>{

dot.classList.remove(
"active"
);

});

slides[index].classList.add(
"active"
);

dots[index].classList.add(
"active"
);

currentIndex = index;

}

/* =====================================
   NEXT
===================================== */

function nextSlide(){

let nextIndex =
currentIndex + 1;

if(nextIndex >= slides.length){

nextIndex = 0;

}

goToSlide(nextIndex);

}

/* =====================================
   PREVIOUS
===================================== */

function previousSlide(){

let previousIndex =
currentIndex - 1;

if(previousIndex < 0){

previousIndex =
slides.length - 1;

}

goToSlide(previousIndex);

}

/* =====================================
   AUTOPLAY
===================================== */

function startAutoPlay(){

stopAutoPlay();

autoPlay =
setInterval(
nextSlide,
5000
);

}

function stopAutoPlay(){

clearInterval(
autoPlay
);

}

/* =====================================
   BUTTONS
===================================== */

if(nextButton){

nextButton.addEventListener(
"click",
nextSlide
);

}

if(prevButton){

prevButton.addEventListener(
"click",
previousSlide
);

}

/* =====================================
   HOVER PAUSE
===================================== */

slider.addEventListener(
"mouseenter",
stopAutoPlay
);

slider.addEventListener(
"mouseleave",
startAutoPlay
);

/* =====================================
   KEYBOARD
===================================== */

document.addEventListener(
"keydown",
(event)=>{

if(event.key === "ArrowRight"){

nextSlide();

}

if(event.key === "ArrowLeft"){

previousSlide();

}

}
);

/* =====================================
   TOUCH SWIPE
===================================== */

let touchStartX = 0;

let touchEndX = 0;

slider.addEventListener(
"touchstart",
(event)=>{

touchStartX =
event.changedTouches[0].screenX;

},
{
passive:true
}
);

slider.addEventListener(
"touchend",
(event)=>{

touchEndX =
event.changedTouches[0].screenX;

handleSwipe();

},
{
passive:true
}
);

function handleSwipe(){

const swipeDistance =
touchStartX - touchEndX;

if(swipeDistance > 50){

nextSlide();

}

if(swipeDistance < -50){

previousSlide();

}

}

/* =====================================
   VISIBILITY API
===================================== */

document.addEventListener(
"visibilitychange",
()=>{

if(document.hidden){

stopAutoPlay();

}else{

startAutoPlay();

}

}
);

/* =====================================
   START
===================================== */

goToSlide(0);

startAutoPlay();

}