const chat = document.getElementById("_chat");
const jokeBtn = document.getElementById("jokeBtn");

jokeBtn.addEventListener("click", generateJoke);

function scrollToBottom() {
    chat.scrollTop = chat.scrollHeight;
}

async function generateJoke() {
    jokeBtn.disabled = true;
    const originalBtnText = jokeBtn.innerHTML;
    jokeBtn.innerHTML = '<i class="fa fa-spinner fa-spin"></i> Loading...';

    const userMessage = createMessageElement("Hey Robot, tell me a joke?", "response");
    appendMessage(userMessage);

    const robotMessage = createMessageElement('<i class="fa-solid fa-ellipsis fa-bounce"></i>', "joke");
    appendMessage(robotMessage);
    scrollToBottom();

    try {
        const res = await fetch("https://icanhazdadjoke.com", {
            headers: {
                Accept: "application/json",
            },
        });
        if (!res.ok) throw new Error("Network response was not ok");
        const data = await res.json();
        setElementContent(robotMessage, data.joke);
    } catch (error) {
        setElementContent(robotMessage, "<b>Oops! I couldn't fetch a joke right now. Please try again.</b>");
    } finally {
        jokeBtn.disabled = false;
        jokeBtn.innerHTML = originalBtnText;
        scrollToBottom();
    }
}

function createMessageElement(content, type) {
    const element = document.createElement("div");
    element.classList.add("message");
    if (type === "response") {
        element.classList.add("response");
    } else {
        element.classList.add("joke");
    }
    setElementContent(element, content);
    return element;
}

function setElementContent(element, content) {
    element.innerHTML = content;
}

function appendMessage(element) {
    chat.appendChild(element);
    scrollToBottom();
}