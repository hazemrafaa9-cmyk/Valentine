const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const heartsContainer = document.querySelector(".hearts");
const music = document.getElementById("bgMusic");
const imageContainer = document.querySelector(".image-container");

// تشغيل الموسيقى عند أول تفاعل
document.body.addEventListener("click", () => {
  music.play();
}, { once: true });

// زر No يهرب
noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * (window.innerWidth - 100);
  const y = Math.random() * (window.innerHeight - 50);
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
});

// قلوب قبل Yes
let heartSpeed = 4;

setInterval(() => {
  const heart = document.createElement("span");
  heart.innerHTML = "💖";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = heartSpeed + "s";
  heartsContainer.appendChild(heart);

  setTimeout(() => heart.remove(), heartSpeed * 1000);
}, 400);

// عند الضغط Yes
yesBtn.addEventListener("click", () => {

  heartSpeed = 1.5; // زيادة السرعة

  imageContainer.style.transform = "scale(1.2)";

  // انفجار قلوب
  for(let i = 0; i < 30; i++) {
    const burst = document.createElement("span");
    burst.innerHTML = "❤️";
    burst.style.left = "50vw";
    burst.style.top = "50vh";
    burst.style.position = "absolute";
    burst.style.fontSize = "24px";
    burst.style.transition = "1s";
    document.body.appendChild(burst);

    setTimeout(() => {
      burst.style.left = Math.random() * 100 + "vw";
      burst.style.top = Math.random() * 100 + "vh";
      burst.style.opacity = 0;
    }, 50);

    setTimeout(() => burst.remove(), 1200);
  }

  setTimeout(() => {
    document.getElementById("card").innerHTML = `
      <h1 style="font-size:35px;">Aleen 😍♥️</h1>
      <p style="font-size:22px; margin-top:15px;">
        I love you 😍♥️
      </p>
    `;
  }, 800);
});