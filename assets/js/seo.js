(function () {

const siteName =
"YantroMitra Learning Technologies Pvt Ltd";

const siteUrl =
"https://yantromitra.com";

const logoUrl =
"https://yantromitra.com/assets/images/logo.png";

const currentUrl =
window.location.href;

const pageTitle =
document.title;

const pageDescription =
document.querySelector(
'meta[name="description"]'
)?.content || "";

function addMeta(property, content){

if(!content) return;

const meta =
document.createElement("meta");

if(property.startsWith("og:")){

meta.setAttribute(
"property",
property
);

}else{

meta.setAttribute(
"name",
property
);

}

meta.content = content;

document.head.appendChild(meta);

}

/* Open Graph */

addMeta("og:title", pageTitle);

addMeta("og:description",
pageDescription);

addMeta("og:type",
"website");

addMeta("og:url",
currentUrl);

addMeta("og:image",
logoUrl);

addMeta("og:site_name",
siteName);

/* Twitter */

addMeta(
"twitter:card",
"summary_large_image"
);

addMeta(
"twitter:title",
pageTitle
);

addMeta(
"twitter:description",
pageDescription
);

addMeta(
"twitter:image",
logoUrl
);

/* Structured Data */

const schema = {

"@context":
"https://schema.org",

"@type":
"Organization",

"name":
siteName,

"url":
siteUrl,

"logo":
logoUrl,

"email":
"info@yantromitra.com",

"telephone":
"+918618630980",

"sameAs":[

"https://youtube.com/",

"https://facebook.com/",

"https://instagram.com/"

]

};

const script =
document.createElement("script");

script.type =
"application/ld+json";

script.text =
JSON.stringify(schema);

document.head.appendChild(script);

})();