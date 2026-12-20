const message = document.querySelector("#message");
const messageButton = document.querySelector("#messageButton");
const count = document.querySelector("#count");
const countButton = document.querySelector("#countButton");
const resetButton = document.querySelector("#resetButton");

const messages = [
  "Welcome to my second HTML project. I am Anubha Pandit, a student at UCET, Hazaribagh, learning web development by building small projects.",
  "Every small project teaches me something new about HTML, CSS and JavaScript.",
  "Learning by building, one page and one commit at a time."
];

let messageIndex = 0;
let clicks = 0;

messageButton.addEventListener("click", () => {
  messageIndex = (messageIndex + 1) % messages.length;
  message.textContent = messages[messageIndex];
});

countButton.addEventListener("click", () => {
  clicks += 1;
  count.textContent = String(clicks);
});

resetButton.addEventListener("click", () => {
  clicks = 0;
  count.textContent = "0";
});
