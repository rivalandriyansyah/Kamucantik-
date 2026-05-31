const themeToggle = document.getElementById("themeToggle");
const body = document.body;
const messageText = document.getElementById("messageText");
const showMessage = document.getElementById("showMessage");

const messages = [
  "Keindahan hidup sering muncul dari hal kecil yang kita syukuri.",
  "Biarkan senyummu menjadi doa bagi hari yang lebih baik.",
  "Setiap hari adalah halaman kosong; tulislah kisah yang membuatmu bangga.",
  "Cahaya terbaik datang dari hati yang penuh kebaikan."
];

function updateTheme() {
  const isDark = body.classList.toggle("dark");
  themeToggle.textContent = isDark ? "Mode Gelap" : "Mode Cerah";
}

function getRandomMessage() {
  return messages[Math.floor(Math.random() * messages.length)];
}

showMessage.addEventListener("click", () => {
  messageText.textContent = getRandomMessage();
});

themeToggle.addEventListener("click", updateTheme);

window.addEventListener("load", () => {
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  if (prefersDark) {
    body.classList.add("dark");
    themeToggle.textContent = "Mode Gelap";
  }
});
