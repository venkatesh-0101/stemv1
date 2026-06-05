/* =====================================
   DOWNLOAD TRACKING
===================================== */

document.addEventListener(
"DOMContentLoaded",
()=>{

const downloads =
document.querySelectorAll(
"[data-download]"
);

downloads.forEach(item=>{

item.addEventListener(
"click",
()=>{

console.log(
"Download tracked:",
item.dataset.download
);

}
);

});

});