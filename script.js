const envelope = document.getElementById("envelope");
const textEl = document.getElementById("text");
const sound = document.getElementById("sound");

const message =
  " You're the only sample of natural sugar found in a human form. " +
  " No wonder why I can't resist myself from kissing you! Happy kiss day! 😘" +
  " If I could, I’d seal every moment with you in a thousand kisses. 💖";

let index = 0;

envelope.addEventListener("click", () => {
  envelope.classList.add("open");
  sound.play();
  typeText();
  releaseHearts();
});

function typeText() {
  if (index < message.length) {
    textEl.textContent += message.charAt(index);
    index++;
    setTimeout(typeText, 60); // Typing speed adjusted (slower & readable)
  }
}

function releaseHearts() {
  const heartInterval = setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.textContent = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "0px";
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 3000);
  }, 400);
}
