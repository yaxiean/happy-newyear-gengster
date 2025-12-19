const sections = document.querySelectorAll("section");
const countdownEl = document.getElementById("countdown");
const bgm = document.getElementById("bgm");
const playBtn = document.getElementById("playMusicBtn");

let count = 3;
let step = 0;
let started = false;

function showSection(id) {
  sections.forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}

// tombol play music
playBtn.addEventListener("click", () => {
  bgm.volume = 0.6;
  bgm.play().then(() => {
    playBtn.textContent = "🎶 Music Playing";
    playBtn.disabled = true;
  });
});

// tap pertama mulai countdown
document.body.addEventListener("click", () => {
  if (!started) {
    started = true;
    startCountdown();
  }
});

function startCountdown() {
  const timer = setInterval(() => {
    countdownEl.textContent = count;
    count--;
    if (count < 0) {
      clearInterval(timer);
      showSection("fireworkSection");
      setTimeout(startQuestions, 2500);
    }
  }, 1000);
}

function startQuestions() {
  step = 1;
  showSection("questionSection");
  renderQuestion();
}

function renderQuestion() {
  const text = document.getElementById("notifyText");
  const buttons = document.getElementById("buttons");

  if (step === 1) {
    text.textContent = "bagaimana tahun kemarin?";
    buttons.innerHTML = `
      <button onclick="nextStep()">cukup baik sihh</button>
      <button onclick="nextStep()">ah ya gitu deh</button>
    `;
  } else if (step === 2) {
    text.textContent = "coba rate dong 1–10 berapa?";
    buttons.innerHTML = `
      <button onclick="nextStep()">1–5</button>
      <button onclick="nextStep()">6–10</button>
    `;
  } else if (step === 3) {
    text.textContent = "ishh gabisa jawab manual ya? hahaha 🤭";
    buttons.innerHTML = `<button onclick="nextStep()">hehe iya</button>`;
  } else {
    showSection("envelopeSection");
  }
}

function nextStep() {
  step++;
  renderQuestion();
}

function openLetter() {
  showSection("letterSection");
  const letter = document.getElementById("letter");
  const text = `
dear gengster 🤍

halo gengster, ini yuyun!
terima kasih sudah bertahan di 2025 🥺
yuyun mau ucapin selamat tahun baru 2026 buat gengster tersayang.
terima kasih banyak ya sudah menghabiskan tahun kemarin sama-sama.
terima kasih juga kalian sudah bertahan, walau aku ngga tau
apa aja yang kalian lewatin di 2025 kemarin.
tapi yang pasti, aku bangga banget sama kalian.
kalian hebat banget gengster. aku seneng banget bisa kenal
orang-orang yang luar biasa keren kaya kalian.
aku sayang gengster. glad to know yaa <3
lastly, terima kasih sudah jadi bagian dari cerita
hidup yuyun hehe, maaf ya kalau aku banyak merepotkan kaliann.
I LOVE YOU GENGSTER!!!
with love,
yunabi 🦋 your one and only ahyeon!
`;
  let i = 0;
  letter.textContent = "";
  const typing = setInterval(() => {
    letter.textContent += text[i];
    i++;
    if (i >= text.length) {
      clearInterval(typing);
      setTimeout(() => showSection("finalSection"), 4000);
    }
  }, 50);
}