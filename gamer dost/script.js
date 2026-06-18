const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const newChatBtn = document.getElementById("newChatBtn");
const themeBtn = document.getElementById("themeBtn");
const cursorGlow = document.querySelector(".cursor-glow");

let darkMode = true;

/* ==========================
   Cursor Glow Effect
========================== */

document.addEventListener("mousemove", (e) => {
    cursorGlow.style.left = e.clientX + "px";
    cursorGlow.style.top = e.clientY + "px";
});

/* ==========================
   AI Responses
========================== */

const aiReplies = [
    "🔥 Interesting gaming question!",
    "🎮 Gamer Dost AI is analyzing...",
    "⚡ Best performance depends on your setup.",
    "🚀 Try lowering background apps for more FPS.",
    "🎯 Practice and consistency improve gameplay.",
    "💻 Upgrade RAM if your PC feels slow.",
    "🏆 That's a great esports-related question.",
    "🤖 I'm always ready to help gamers.",
    "🎮 Tell me more about your game.",
    "⚡ I can help with gaming, PC builds and settings."
];

/* ==========================
   Send Message
========================== */

function sendMessage() {

    const welcome =
    document.querySelector(".welcome-section");

    if (welcome) {
        welcome.style.display = "none";
    }

    const text = userInput.value.trim();

    if (text === "") return;

    addUserMessage(text);

    userInput.value = "";

showTyping();

fetch("https://gamer-dost-ai.onrender.com/chat", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        message: text
    })
})
.then(response => response.json())
.then(data => {

    removeTyping();

    typeBotMessage(data.reply);

})
.catch(error => {

    removeTyping();

    typeBotMessage(
        "❌ Server Error"
    );

    console.error(error);

});
}
/* ==========================
   User Message
========================== */

function addUserMessage(message) {

    const msg = document.createElement("div");

    msg.className = "message user";

    msg.innerHTML = `
        <div class="avatar">🧑</div>
        <div class="bubble">${message}</div>
    `;

    chatBox.appendChild(msg);

    scrollBottom();
}

/* ==========================
   Bot Message
========================== */

function addBotMessage(message) {

    const msg = document.createElement("div");

    msg.className = "message bot";

    msg.innerHTML = `
        <div class="avatar">🤖</div>
        <div class="bubble">${message}</div>
    `;

    chatBox.appendChild(msg);

    scrollBottom();
}

function typeBotMessage(message) {

    const msg = document.createElement("div");

    msg.className = "message bot";

    msg.innerHTML = `
        <div class="avatar">🤖</div>
        <div class="bubble"></div>
    `;

    chatBox.appendChild(msg);

    const bubble = msg.querySelector(".bubble");

    let i = 0;

    const typing = setInterval(() => {

        bubble.textContent += message.charAt(i);

        i++;

        scrollBottom();

        if (i >= message.length) {
            clearInterval(typing);
        }

    }, 25);

}

/* ==========================
   Typing Animation
========================== */

function showTyping() {

    const typing = document.createElement("div");

    typing.className = "message bot";

    typing.id = "typingMessage";

    typing.innerHTML = `
        <div class="avatar">🤖</div>

        <div class="bubble typing-bubble">
            <span></span>
            <span></span>
            <span></span>
        </div>
    `;

    chatBox.appendChild(typing);

    scrollBottom();
}
function removeTyping() {

    const typing =
        document.getElementById("typingMessage");

    if (typing) {
        typing.remove();
    }
}

/* ==========================
   Scroll
========================== */

function scrollBottom() {

    chatBox.scrollTop =
        chatBox.scrollHeight;
}

/* ==========================
   Send Button
========================== */

sendBtn.addEventListener(
    "click",
    sendMessage
);

/* ==========================
   Enter Key
========================== */

userInput.addEventListener(
    "keypress",
    function (e) {

        if (e.key === "Enter") {
            sendMessage();
        }

    }
);

/* ==========================
   New Chat
========================== */

newChatBtn.addEventListener(
    "click",
    () => {

        chatBox.innerHTML = `
<div class="message bot">
    <div class="avatar">🤖</div>
    <div class="bubble">
        <strong>Welcome Gamer 🚀</strong>
        <br>
        Main Gamer Dost AI hoon.
    </div>
</div>
`;

        const welcome =
        document.querySelector(".welcome-section");

        if(welcome){
            welcome.style.display = "block";
        }

    }
);

/* ==========================
   Theme Toggle
========================== */

themeBtn.addEventListener(
    "click",
    () => {

        if (darkMode) {

            document.body.style.background =
                "#f5f7ff";

            document.body.style.color =
                "#000";

            themeBtn.innerHTML = "☀️";

            darkMode = false;

        } else {

            document.body.style.background =
                "#070b16";

            document.body.style.color =
                "#fff";

            themeBtn.innerHTML = "🌙";

            darkMode = true;
        }

    }
);

/* ==========================
   Sidebar Buttons
========================== */

const sideButtons =
    document.querySelectorAll(".side-btn");

sideButtons.forEach((btn) => {

    btn.addEventListener("click", () => {

        const question =
            btn.innerText;

        userInput.value =
            question;

        sendMessage();
    });

});

/* ==========================
   Fake Online Status Pulse
========================== */

const dot =
    document.querySelector(".green-dot");

setInterval(() => {

    dot.style.opacity = "0.3";

    setTimeout(() => {

        dot.style.opacity = "1";

    }, 500);

}, 1000);

/* ==========================
   Hover Glow Animation
========================== */

const allButtons =
    document.querySelectorAll("button");

allButtons.forEach((button) => {

    button.addEventListener(
        "mouseenter",
        () => {

            button.style.boxShadow =
                "0 0 30px #00e5ff";

        }
    );

    button.addEventListener(
        "mouseleave",
        () => {

            button.style.boxShadow =
                "";

        }
    );

});

/* ==========================
   Random Gamer Tips
========================== */

const tips = [
    "🎯 Aim for stable FPS instead of maximum graphics.",
    "⚡ Keep GPU drivers updated.",
    "🎮 Use headphones for better awareness.",
    "🏆 Practice daily for consistent improvement.",
    "💻 Clean unnecessary startup apps."
];

setInterval(() => {

    console.log(
        tips[
            Math.floor(
                Math.random() * tips.length
            )
        ]
    );

}, 15000);
