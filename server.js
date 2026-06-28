const socket = io();

const form = document.getElementById("form");
const input = document.getElementById("input");
const messages = document.getElementById("messages");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  if (input.value) {
    socket.emit("chat message", input.value);

    // show own message instantly
    addMessage(input.value, "sent");

    input.value = "";
  }
});

socket.on("chat message", function(msg) {
  addMessage(msg, "received");
});

function addMessage(msg, type) {
  const item = document.createElement("li");
  item.textContent = msg;
  item.className = type;
  messages.appendChild(item);
  messages.scrollTop = messages.scrollHeight;
}