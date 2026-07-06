const typing = document.getElementById("typing");
const startBtn = document.getElementById("startBtn");
const hero = document.querySelector(".hero");
const invite = document.getElementById("invite");
const finalPage = document.getElementById("final");
const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");

const text = "Айдана ❤️";
let i = 0;

function typeWriter() {
  if (i < text.length) {
    typing.innerHTML += text.charAt(i);
    i++;
    setTimeout(typeWriter, 120);
  }
}

window.onload = () => {
  setTimeout(typeWriter, 800);
};

startBtn.onclick = () => {
  hero.style.opacity = "0";
  hero.style.transition = ".8s";

  setTimeout(() => {
    hero.style.display = "none";
    invite.style.display = "flex";
  }, 700);
};

function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerHTML = "❤️";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = 4 + Math.random() * 4 + "s";
  heart.style.fontSize = 18 + Math.random() * 20 + "px";
  document.querySelector(".hearts").appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 8000);
}

setInterval(createHeart, 500);

const phrases = [
  "Ты уверена? 🥺",
  "Подумай ещё ❤️",
  "Не получится 😄",
  "Я всё равно приглашаю 🌹",
  "Попробуй снова 😂"
];

let tries = 0;

function moveNo() {
  tries++;
  const x = Math.random() * 220 - 110;
  const y = Math.random() * 260 - 130;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;

  if (tries < phrases.length) {
    noBtn.innerHTML = phrases[tries];
  }
}

noBtn.addEventListener("touchstart", moveNo);
noBtn.addEventListener("mouseover", moveNo);

yesBtn.onclick = () => {
  invite.style.display = "none";
  finalPage.style.display = "flex";
};
