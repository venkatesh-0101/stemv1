/* =====================================
   IMPACT CHART
===================================== */

document.addEventListener(
"DOMContentLoaded",
()=>{

const chartCanvas =
document.getElementById(
"impactChart"
);

if(!chartCanvas) return;

new Chart(
chartCanvas,
{
type:"bar",

data:{

labels:[
"2022",
"2023",
"2024",
"2025"
],

datasets:[{

label:
"Students Impacted",

data:[
500,
1200,
3000,
5000
]

}]

}

}
);

});