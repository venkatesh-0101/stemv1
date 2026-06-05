document.addEventListener(
"DOMContentLoaded",
()=>{

const button =
document.getElementById(
"verifyCertificate"
);

if(!button) return;

button.addEventListener(
"click",
()=>{

const certificateId =
document.getElementById(
"certificateId"
).value;

const result =
document.getElementById(
"certificateResult"
);

if(
certificateId ===
"YM2025-001"
){

result.innerHTML =

`
<div class="alert alert-success">

Valid Certificate

Student:
Arjun Kumar

Program:
Robotics

Year:
2025

</div>
`;

}
else{

result.innerHTML =

`
<div class="alert alert-error">

Certificate Not Found

</div>
`;

}

});

});