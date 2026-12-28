// QUESTION 1
document.getElementById("mainTitle").innerText =
"Welcome to JavaScript DOM";


// QUESTION 2
document.getElementById("introText").textContent =
"Practice DOM manipulation today.";


// QUESTION 3
document.getElementById("messageBox").innerHTML =
"<strong>Learning JavaScript is fun!</strong>";


// QUESTION 4
document.getElementById("learnLink").setAttribute("class", "highlight");


// QUESTION 5
let link = document.getElementById("learnLink");
document.getElementById("linkText").textContent =
link.getAttribute("href");


// QUESTION 6
document.getElementById("aboutText").style.color = "blue";


// QUESTION 7
document.getElementById("noticeBox").style.backgroundColor = "lightgreen";


// QUESTION 8
let cards = document.getElementsByClassName("card");

for (let i = 0; i < cards.length; i++) {
    cards[i].style.border = "3px dashed black";
}


// QUESTION 9
let headings = document.getElementsByTagName("h2");

for (let i = 0; i < headings.length; i++) {
    headings[i].style.fontStyle = "italic";
}


// QUESTION 10
document.querySelector(".skill").style.color = "red";


// QUESTION 11
let skills = document.querySelectorAll(".skill");

skills.forEach(function(skill) {
    skill.style.margin = "10px";
});


// QUESTION 12
let python = document.createElement("li");
python.textContent = "Python";

document.getElementById("skillList").appendChild(python);


// QUESTION 13
let noteBox = document.getElementById("noteBox");
let oldNote = document.getElementById("oldNote");

noteBox.removeChild(oldNote);


// QUESTION 14
let updateBox = document.getElementById("updateBox");
let oldMessage = document.getElementById("oldMessage");

let newMessage = document.createElement("p");
newMessage.textContent = "Registration is now open.";

updateBox.replaceChild(newMessage, oldMessage);


// QUESTION 15
let git = document.createElement("li");
git.textContent = "Git";

let skillList = document.getElementById("skillList");
let cssSkill = document.getElementById("cssSkill");

skillList.insertBefore(git, cssSkill);


// QUESTION 16
let messageHTML = document.getElementById("messageBox").innerHTML;

document.getElementById("linkText").textContent = messageHTML;


// QUESTION 17
document.getElementById("learnLink").style.textDecoration = "none";


// QUESTION 18
document.querySelector("p").textContent =
"Welcome, web developers!";


// QUESTION 19
let courseCards = document.querySelectorAll("div.card");

courseCards.forEach(function(card) {
    card.style.backgroundColor = "lightblue";
});


// QUESTION 20
let paragraphs = document.getElementsByTagName("p");

for (let i = 0; i < paragraphs.length; i++) {
    paragraphs[i].style.margin = "10px";
}


// QUESTION 21
let paragraph = document.createElement("p");

paragraph.textContent = "We offer beginner-friendly courses.";

document.getElementById("aboutSection").appendChild(paragraph);


// QUESTION 22
document.getElementById("jsSkill").remove();


// QUESTION 23
document.querySelector("div.card").remove();


// QUESTION 24
let htmlSkill = document.getElementById("htmlSkill");

let webDesign = document.createElement("li");
webDesign.textContent = "Web Design";

document.getElementById("skillList").replaceChild(
    webDesign,
    htmlSkill
);


// QUESTION 25
let importantMessage = document.createElement("p");

importantMessage.textContent = "Important update!";

let updateBox2 = document.getElementById("updateBox");
let oldMessage2 = document.getElementById("oldMessage");

updateBox2.insertBefore(importantMessage, oldMessage2);