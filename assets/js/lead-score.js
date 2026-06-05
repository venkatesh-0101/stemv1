/* =====================================
   LEAD SCORING ENGINE
===================================== */

function calculateLeadScore(data){

let score = 0;

if(data.students > 1000){

score += 40;

}

if(
data.services.includes(
"STEAM Lab"
)
){

score += 30;

}

if(
data.services.includes(
"AI Program"
)
){

score += 20;

}

if(
data.services.includes(
"Teacher Training"
)
){

score += 10;

}

return score;

}

function getLeadCategory(score){

if(score >= 70){

return "Hot Lead";

}

if(score >= 40){

return "Warm Lead";

}

return "Cold Lead";

}