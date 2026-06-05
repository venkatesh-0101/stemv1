document.addEventListener(
"DOMContentLoaded",
()=>{

const form =
document.getElementById(
"innovationFairForm"
);

if(!form) return;

form.addEventListener(
"submit",
event=>{

event.preventDefault();

alert(
"Registration Submitted"
);

form.reset();

});

});