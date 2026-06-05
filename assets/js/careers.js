/* =====================================
   JOB FILTER
===================================== */

document.addEventListener(
"DOMContentLoaded",
()=>{

const filter =
document.getElementById(
"jobFilter"
);

if(!filter) return;

filter.addEventListener(
"change",
()=>{

const value =
filter.value;

document
.querySelectorAll(
".job-card"
)
.forEach(card=>{

if(
value === "all" ||
card.dataset.role === value
){

card.style.display =
"flex";

}else{

card.style.display =
"none";

}

});

});

});