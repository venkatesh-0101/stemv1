/* =====================================
   EVENT COUNTDOWN
===================================== */

document.addEventListener(
"DOMContentLoaded",
()=>{

const countdown =
document.getElementById(
"eventCountdown"
);

if(!countdown) return;

const eventDate =
new Date(
"2026-12-15T09:00:00"
);

function updateCountdown(){

const now =
new Date();

const difference =
eventDate - now;

if(difference <= 0){

countdown.innerHTML =
"Event Started";

return;

}

const days =
Math.floor(
difference /
1000 /
60 /
60 /
24
);

countdown.innerHTML =
days +
" Days Remaining";

}

updateCountdown();

setInterval(
updateCountdown,
1000
);

});