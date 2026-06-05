/* =====================================
   SCHOOL ROI CALCULATOR
===================================== */

document.addEventListener(
"DOMContentLoaded",
initializeROICalculator
);

function initializeROICalculator(){

const button =
document.getElementById(
"calculateROI"
);

if(!button) return;

button.addEventListener(
"click",
()=>{

const students =
parseInt(
document.getElementById(
"studentsCount"
).value
);

const fee =
parseInt(
document.getElementById(
"programFee"
).value
);

const revenue =
students * fee;

const projects =
Math.round(
students * 0.3
);

document.getElementById(
"roiRevenue"
).innerText =
"₹" +
revenue.toLocaleString();

document.getElementById(
"roiProjects"
).innerText =
projects;

document.getElementById(
"roiStudents"
).innerText =
students;

document.getElementById(
"roiResults"
).classList.remove(
"hidden"
);

}
);

}



