/* =====================================
   YANTROMITRA
   SCHOOL DASHBOARD
===================================== */

document.addEventListener(
"DOMContentLoaded",
initializeDashboard
);

function initializeDashboard(){

loadDashboardData();

}

function loadDashboardData(){

const dashboardData = {

students:1250,

projects:320,

events:48,

certificates:850

};

console.log(
"Dashboard Loaded",
dashboardData
);

}