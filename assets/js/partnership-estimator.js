/* =====================================
   PARTNERSHIP ESTIMATOR
===================================== */

document.addEventListener(
"DOMContentLoaded",
initializePartnershipEstimator
);

function initializePartnershipEstimator(){

const button =
document.getElementById(
"calculatePartnership"
);

if(!button) return;

button.addEventListener(
"click",
()=>{

const students =
parseInt(
document.getElementById(
"estStudents"
).value
);

const labs =
parseInt(
document.getElementById(
"estLabs"
).value
);

let plan = "";
let sessions = "";
let kits = "";

if(students < 300){

plan =
"Workshop Model";

sessions =
"12 Sessions / Year";

kits =
"10 Robotics Kits";

}
else if(students < 1000){

plan =
"Annual STEM Program";

sessions =
"48 Sessions / Year";

kits =
"25 Robotics Kits";

}
else{

plan =
"Complete STEAM Partnership";

sessions =
"100+ Sessions / Year";

kits =
"50+ Robotics Kits";

}

document.getElementById(
"recommendedPlan"
).innerText = plan;

document.getElementById(
"recommendedSessions"
).innerText = sessions;

document.getElementById(
"recommendedKits"
).innerText = kits;

document.getElementById(
"partnershipResults"
).classList.remove(
"hidden"
);

});

}