// ===============================
// TYPING ANIMATION
// ===============================

const words = [
    "Competitive Programmer",
    "Full Stack Developer",
    "Problem Solver",
    "Physics Olympiad Medalist",
    "Tech Enthusiast"
];

const typing = document.getElementById("typing");

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typing.textContent = currentWord.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1800);

            return;
        }

    } else {

        typing.textContent = currentWord.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length)
                wordIndex = 0;
        }

    }

    setTimeout(typeEffect, deleting ? 40 : 90);
}

typeEffect();


// ===============================
// NAVBAR SCROLL EFFECT
// ===============================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.background = "rgba(10,10,15,.80)";
        navbar.style.backdropFilter = "blur(20px)";
        navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,.35)";

    } else {

        navbar.style.background = "rgba(15,15,20,.45)";
        navbar.style.boxShadow = "none";

    }

});


// ===============================
// MOBILE MENU
// ===============================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});


// ===============================
// NAVAN AI
// ===============================

const chatButton = document.getElementById("chat-button");
const chatBox = document.getElementById("chat-box");
const closeChat = document.getElementById("close-chat");

chatButton.addEventListener("click", () => {

    chatBox.style.display = "block";

});

closeChat.addEventListener("click", () => {

    chatBox.style.display = "none";

});


// ===============================
// SMOOTH SCROLL
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({

            behavior: "smooth"

        });

    });

});
// ======================
// NAVAN AI
// ======================

const input = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");
const body = document.getElementById("chat-body");

function addMessage(message, type){

    const div = document.createElement("div");

    div.className = type;

    div.innerHTML = message;

    body.appendChild(div);

    body.scrollTop = body.scrollHeight;

}

function reply(question){

    question = question.toLowerCase();

    let answer = "";

    if(question.includes("name")){

        answer = "My name is Navan. I'm Abdullah Al Navan's AI assistant.";

    }

    else if(question.includes("who")){

        answer = "Abdullah Al Navan is a competitive programmer and aspiring full stack developer from Bangladesh.";

    }

    else if(question.includes("skill")){

        answer = "Abdullah works with C++, HTML, CSS and JavaScript and is learning full stack development.";

    }

    else if(question.includes("achievement")){

        answer =
        "🏆 NHSPC 2026 Regional Champion (1st Place Overall)<br><br>🥉 NHSPC National Finals - 20th Place (Junior Category)<br><br>🥈 Bangladesh Physics Olympiad 2024 Regional - 2nd Place.";

    }

    else if(question.includes("github")){

        answer =
        '<a href="https://github.com/Navan987" target="_blank">GitHub Profile</a>';

    }

    else if(question.includes("codeforces")){

        answer =
        '<a href="https://codeforces.com/profile/OddOneOut" target="_blank">Codeforces Profile</a>';

    }

    else if(question.includes("codechef")){

        answer =
        '<a href="https://www.codechef.com/users/nayavna1" target="_blank">CodeChef Profile</a>';

    }

    else if(question.includes("contact")){

        answer =
        "Visit the Contact section to reach Abdullah.";

    }

    else{

        answer =
        "Sorry, I don't know that yet. I'll become smarter as Abdullah updates me 😊";

    }

    addMessage(answer,"bot-message");

}

sendBtn.onclick = function(){

    if(input.value.trim()=="") return;

    addMessage(input.value,"user-message");

    reply(input.value);

    input.value="";

}

input.addEventListener("keypress",function(e){

    if(e.key==="Enter"){

        sendBtn.click();

    }

});