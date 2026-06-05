/* =====================================
   YANTROMITRA
   TESTIMONIALS.JS
===================================== */

document.addEventListener(
"DOMContentLoaded",
initializeTestimonials
);

function initializeTestimonials(){

const carousel =
document.querySelector(
".testimonial-carousel"
);

if(!carousel) return;

const track =
carousel.querySelector(
".testimonial-track"
);

const slides =
carousel.querySelectorAll(
".testimonial-slide"
);

const nextButton =
carousel.querySelector(
".testimonial-next"
);

const prevButton =
carousel.querySelector(
".testimonial-prev"
);

if(slides.length <= 1) return;

/* =====================================
   VARIABLES
===================================== */

let currentIndex = 0;

let autoPlay;

const totalSlides =
slides.length;


//  ============================
const dotsContainer =
carousel.querySelector(
".testimonial-dots"
);

if(dotsContainer){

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

dot.addEventListener(
"click",
()=>{

currentIndex = index;

updateSlide();

});

dotsContainer.appendChild(
dot
);

});

}
/* =====================================
   UPDATE SLIDE
===================================== */

// function updateSlide(){

// track.style.transform =
// `translateX(-${currentIndex * 100}%)`;

// }

// ==========================================
function updateSlide(){

track.style.transform =
`translateX(-${currentIndex * 100}%)`;

const dots =
carousel.querySelectorAll(
".slider-dot"
);

dots.forEach(dot=>{

dot.classList.remove(
"active"
);

});

if(dots[currentIndex]){

dots[currentIndex]
.classList.add(
"active"
);

}

}

/* =====================================
   NEXT
===================================== */

function nextSlide(){

currentIndex++;

if(currentIndex >= totalSlides){

currentIndex = 0;

}

updateSlide();

}

/* =====================================
   PREVIOUS
===================================== */

function previousSlide(){

currentIndex--;

if(currentIndex < 0){

currentIndex =
totalSlides - 1;

}

updateSlide();

}

/* =====================================
   AUTOPLAY
===================================== */

function startAutoPlay(){

stopAutoPlay();

autoPlay =
setInterval(
nextSlide,
6000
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

carousel.addEventListener(
"mouseenter",
stopAutoPlay
);

carousel.addEventListener(
"mouseleave",
startAutoPlay
);

/* =====================================
   KEYBOARD SUPPORT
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
   TOUCH SUPPORT
===================================== */

let touchStartX = 0;

let touchEndX = 0;

carousel.addEventListener(
"touchstart",
(event)=>{

touchStartX =
event.changedTouches[0].screenX;

},
{
passive:true
}
);

carousel.addEventListener(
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
   PAGE VISIBILITY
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

updateSlide();

startAutoPlay();

}