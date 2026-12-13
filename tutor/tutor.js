
// =====================================
// XULOUS AI TEACHER
// Connected to the backend
// =====================================

const chatForm = document.getElementById("chatForm");
const userMessage = document.getElementById("userMessage");
const chatMessages = document.getElementById("chatMessages");

const subjectSelect = document.getElementById("subject");
const levelSelect = document.getElementById("level");

const suggestionButtons = document.querySelectorAll(".suggestion-btn");
const sendButton = chatForm.querySelector('button[type="submit"]');


// =====================================
// DISPLAY A MESSAGE
// =====================================

function displayMessage(message, sender) {
    const messageElement = document.createElement("div");

    messageElement.classList.add("message");
    messageElement.classList.add(
        sender === "user" ? "user-message" : "teacher-message"
    );

    const content = document.createElement("div");
    content.classList.add("message-content");

    const paragraph = document.createElement("p");
    paragraph.textContent = message;

    content.appendChild(paragraph);

    if (sender === "teacher") {
        const avatar = document.createElement("div");
        avatar.classList.add("message-avatar");
        avatar.textContent = "X";
        messageElement.appendChild(avatar);
    }

    messageElement.appendChild(content);
    chatMessages.appendChild(messageElement);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}


// =====================================
// SEND MESSAGE TO THE AI BACKEND
// =====================================

async function askXulous(message) {

    try {

        const response = await fetch("/api/chat", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: message,
                subject: subjectSelect.value,
                level: levelSelect.value
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Something went wrong.");
        }

        displayMessage(data.reply, "teacher");

    } catch (error) {

        console.error("Xulous AI Error:", error);

        displayMessage(
            "Sorry! I couldn't connect to my AI brain. " +
            error.message +
            "\n\nPlease check that the Xulous server is running.",
            "teacher"
        );

    }
}


// =====================================
// HANDLE MESSAGE SUBMISSION
// =====================================

chatForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const message = userMessage.value.trim();

    if (!message || sendButton.disabled) {
        return;
    }

    displayMessage(message, "user");

    userMessage.value = "";

    sendButton.disabled = true;
    userMessage.disabled = true;

    displayMessage("Thinking...", "teacher");

    const thinkingMessage = chatMessages.lastElementChild;

    try {

        await askXulous(message);

    } finally {

        if (thinkingMessage && thinkingMessage.parentNode) {
            thinkingMessage.remove();
        }

        sendButton.disabled = false;
        userMessage.disabled = false;
        userMessage.focus();

    }

});


// =====================================
// SUGGESTED QUESTIONS
// =====================================

suggestionButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        if (sendButton.disabled) {
            return;
        }

        userMessage.value = button.textContent;

        chatForm.requestSubmit();

    });

});


// =====================================
// STARTUP
// =====================================

console.log("Xulous AI Teacher is ready!");
console.log("Backend connection configured.");
