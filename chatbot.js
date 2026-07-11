// ======================================================
// NAVAN AI V3
// PART 1 - ELEMENTS + KNOWLEDGE BASE
// ======================================================


// ===============================
// ELEMENTS
// ===============================

const chatButton = document.getElementById("chat-button");
const chatBox = document.getElementById("chat-box");
const closeChat = document.getElementById("close-chat");

const chatBody = document.getElementById("chat-body");

const userInput = document.getElementById("user-input");
const sendButton = document.getElementById("send-btn");


// ===============================
// KNOWLEDGE BASE
// ===============================

const knowledge = {

    about: `
<b>Abdullah Al Navan</b> is a Competitive Programmer and aspiring Full Stack Developer from Bangladesh.

He loves solving algorithmic problems, building websites, and learning modern technologies.
`,

    skills: `
💻 Programming Languages

• C++
• HTML
• CSS
• JavaScript

📚 Currently Learning

• React
• Node.js
• Express.js
• MongoDB
• Firebase
`,

    achievements: `
🏆 National High School Programming Contest 2026

🥇 Regional Champion (1st Overall)

🏅 National Finals
20th Place (Junior Category)

<br><br>

🥈 Bangladesh Physics Olympiad 2024

Regional Round

2nd Place (Primary Category)
`,

    projects: `
📂 Projects

• AI Portfolio Website

• Personal Portfolio Website

More projects are coming soon.
`,

    goals: `
🎯 Goal

Become a world-class Software Engineer,
Full Stack Developer,
and Competitive Programmer.
`,

    github: "https://github.com/Navan987",

    codeforces: "https://codeforces.com/profile/OddOneOut",

    codechef: "https://www.codechef.com/users/nayavna1"

};


// ===============================
// GREETINGS
// ===============================

const greetings = [

    "Hello! 👋 I'm Navan.",

    "Hi! 😊",

    "Welcome to Abdullah's portfolio.",

    "Nice to meet you!",

    "Hello there! 🚀"

];


// ===============================
// RANDOM GREETING
// ===============================

function randomGreeting(){

    return greetings[
        Math.floor(Math.random()*greetings.length)
    ];

}
// ======================================================
// NAVAN AI V3
// PART 2 - CHAT ENGINE
// ======================================================


// ===============================
// OPEN CHAT
// ===============================

function openChat(){

    chatBox.style.display = "flex";

    userInput.focus();

}


// ===============================
// CLOSE CHAT
// ===============================

function closeChatBox(){

    chatBox.style.display = "none";

}


// ===============================
// CURRENT TIME
// ===============================

function getTime(){

    const now = new Date();

    let hour = now.getHours();
    let minute = now.getMinutes();

    if(minute < 10){

        minute = "0" + minute;

    }

    return hour + ":" + minute;

}


// ===============================
// AUTO SCROLL
// ===============================

function scrollBottom(){

    chatBody.scrollTop = chatBody.scrollHeight;

}


// ===============================
// ADD MESSAGE
// ===============================

function addMessage(message,type){

    const div = document.createElement("div");

    div.className = type;

    div.innerHTML = `

        <div>${message}</div>

        <small class="message-time">

            ${getTime()}

        </small>

    `;

    chatBody.appendChild(div);

    scrollBottom();

}


// ===============================
// SHOW TYPING
// ===============================

function showTyping(){

    const typing = document.createElement("div");

    typing.className = "bot-message";

    typing.id = "typing";

    typing.innerHTML = `

        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>

    `;

    chatBody.appendChild(typing);

    scrollBottom();

}


// ===============================
// HIDE TYPING
// ===============================

function hideTyping(){

    const typing = document.getElementById("typing");

    if(typing){

        typing.remove();

    }

}


// ===============================
// SEND MESSAGE
// ===============================

function sendMessage(){

    const question = userInput.value.trim();

    if(question === "") return;

    addMessage(question,"user-message");

    userInput.value = "";

    showTyping();

    setTimeout(function(){

        hideTyping();

        botReply(question);

    },800);

}
// ======================================================
// NAVAN AI V3
// PART 3 - AI BRAIN
// ======================================================

function botReply(question){

    question = question.toLowerCase().trim();

    let answer = "";

    // Greetings
    if(
        question.includes("hi") ||
        question.includes("hello") ||
        question.includes("hey")
    ){

        answer = randomGreeting();

    }

    // About
    else if(
        question.includes("about") ||
        question.includes("who are you") ||
        question.includes("who is")
    ){

        answer = knowledge.about;

    }

    // Skills
    else if(
        question.includes("skill") ||
        question.includes("language") ||
        question.includes("technology")
    ){

        answer = knowledge.skills;

    }

    // Achievements
    else if(
        question.includes("achievement") ||
        question.includes("award") ||
        question.includes("olympiad") ||
        question.includes("nhspc") ||
        question.includes("contest")
    ){

        answer = knowledge.achievements;

    }

    // Projects
    else if(
        question.includes("project") ||
        question.includes("portfolio")
    ){

        answer = knowledge.projects;

    }

    // Goals
    else if(
        question.includes("goal") ||
        question.includes("future") ||
        question.includes("dream")
    ){

        answer = knowledge.goals;

    }

    // GitHub
    else if(question.includes("github")){

        answer = `
        🐙 <br>
        <a href="${knowledge.github}" target="_blank">
        GitHub Profile
        </a>
        `;

    }

    // Codeforces
    else if(question.includes("codeforces")){

        answer = `
        ⚔️ <br>
        <a href="${knowledge.codeforces}" target="_blank">
        Codeforces Profile
        </a>
        `;

    }

    // CodeChef
    else if(question.includes("codechef")){

        answer = `
        🍜 <br>
        <a href="${knowledge.codechef}" target="_blank">
        CodeChef Profile
        </a>
        `;

    }

    // Thanks
    else if(
        question.includes("thanks") ||
        question.includes("thank you")
    ){

        answer = "You're welcome! 😊";

    }

    // Bye
    else if(
        question.includes("bye")
    ){

        answer = "Goodbye! 👋 Have a great day.";

    }

    // Default
    else{

        answer = `
        🤖 Sorry, I don't know that yet.

        <br><br>

        Try asking:

        <br>• About
        <br>• Skills
        <br>• Achievements
        <br>• Projects
        <br>• Goals
        <br>• GitHub
        <br>• Codeforces
        <br>• CodeChef
        `;

    }

    addMessage(answer,"bot-message");

}
// ======================================================
// NAVAN AI V3
// PART 4 - EVENTS
// ======================================================


// ===============================
// OPEN CHAT
// ===============================

chatButton.addEventListener("click", function(){

    openChat();

});


// ===============================
// CLOSE CHAT
// ===============================

closeChat.addEventListener("click", function(){

    closeChatBox();

});


// ===============================
// SEND BUTTON
// ===============================

sendButton.addEventListener("click", function(){

    sendMessage();

});


// ===============================
// ENTER KEY
// ===============================

userInput.addEventListener("keydown", function(event){

    if(event.key === "Enter"){

        event.preventDefault();

        sendMessage();

    }

});


// ===============================
// QUICK QUESTION BUTTONS
// ===============================

const quickButtons = document.querySelectorAll(".quick-questions button");

quickButtons.forEach(function(button){

    button.addEventListener("click", function(){

        userInput.value = this.textContent.trim();

        sendMessage();

    });

});


// ===============================
// WELCOME MESSAGE
// ===============================

window.addEventListener("load", function(){

    setTimeout(function(){

        addMessage(

            "👋 Hello! I'm <b>Navan</b>, Abdullah Al Navan's AI assistant.<br><br>Ask me about his skills, achievements, projects or coding profiles.",

            "bot-message"

        );

    },500);

});


// ===============================
// STARTUP MESSAGE
// ===============================

console.log("✅ Navan AI V3 Loaded Successfully");