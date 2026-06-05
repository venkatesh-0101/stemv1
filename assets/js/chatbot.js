/* =====================================
   YANTROMITRA CHATBOT
===================================== */

document.addEventListener(
"DOMContentLoaded",
initializeChatbot
);

function initializeChatbot(){

const toggle =
document.getElementById(
"chatToggle"
);

const box =
document.getElementById(
"chatBox"
);

if(!toggle || !box) return;

toggle.addEventListener(
"click",
()=>{

box.classList.toggle(
"hidden"
);

}
);

initializeChatMessages();

}

function initializeChatMessages(){

const sendButton =
document.getElementById(
"chatSend"
);

const input =
document.getElementById(
"chatInput"
);

if(!sendButton || !input) return;

sendButton.addEventListener(
"click",
sendMessage
);

input.addEventListener(
"keypress",
event=>{

if(event.key === "Enter"){

sendMessage();

}

}
);

}

function sendMessage(){

const input =
document.getElementById(
"chatInput"
);

const messages =
document.getElementById(
"chatMessages"
);

const text =
input.value.trim();

if(!text) return;

messages.innerHTML +=

`
<div class="user-message">
${text}
</div>
`;

const response =
getBotResponse(text);

messages.innerHTML +=

`
<div class="bot-message">
${response}
</div>
`;

messages.scrollTop =
messages.scrollHeight;

input.value = "";

}

function getBotResponse(message){

const text =
message.toLowerCase();

/* Programs */

if(
text.includes("robotics")
){

return `
We provide Robotics Programs,
STEAM Labs and Innovation Projects.
`;

}

/* Coding */

if(
text.includes("coding")
){

return `
We teach Scratch, Python,
AI and Embedded Systems.
`;

}

/* Demo */

if(
text.includes("demo")
){

return `
You can request a free school demo
from our Contact Page.
`;

}

/* Pricing */

if(
text.includes("price") ||
text.includes("cost")
){

return `
Pricing depends on school size,
program type and requirements.
Please contact us for details.
`;

}

/* AI */

if(
text.includes("ai")
){

return `
We offer AI, Machine Learning,
Computer Vision and IoT modules.
`;

}

/* Default */

return `
Please contact our team for detailed information.

📞 +91 86186 30980
`;

}



