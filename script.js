const quotes = [
  "Stay hungry, stay foolish.",
  "Dream big. Start small. Act now.",
  "Creativity is intelligence having fun.",
  "Simplicity is the soul of efficiency.",
  "The best way to predict the future is to invent it."
];

const emojis = ["😄", "🚀", "🎉", "🐱", "🌈", "💡", "🍕", "🔥", "🧠", "🎨"];

const fortunes = [
  "You will find money soon 💸",
  "Something unexpected will make your day!",
  "Code will work on first try 🧑‍💻",
  "Someone will compliment your project 💬",
  "You will learn something new today 📚"
];

function generateQuote() {
  const quote = quotes[Math.floor(Math.random() * quotes.length)];
  document.getElementById("quote").textContent = quote;
}

function changeBackground() {
  const colors = ['#ff9a9e', '#a1c4fd', '#fbc2eb', '#fad0c4', '#cfd9df', '#a18cd1', '#f6d365'];
  const c1 = colors[Math.floor(Math.random() * colors.length)];
  const c2 = colors[Math.floor(Math.random() * colors.length)];
  document.body.style.background = `linear-gradient(to right, ${c1}, ${c2})`;
}

function generatePassword() {
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";
  let pwd = "";
  for (let i = 0; i < 12; i++) {
    pwd += chars[Math.floor(Math.random() * chars.length)];
  }
  document.getElementById("password").value = pwd;
}

function generateEmoji() {
  const emoji = emojis[Math.floor(Math.random() * emojis.length)];
  document.getElementById("emoji").textContent = emoji;
}

function generateFact() {
  fetch("https://uselessfacts.jsph.pl/random.json?language=en")
    .then(res => res.json())
    .then(data => {
      document.getElementById("fact").textContent = data.text;
    })
    .catch(() => {
      document.getElementById("fact").textContent = "Error loading fact.";
    });
}

function generateJoke() {
  fetch("https://icanhazdadjoke.com/", {
    headers: { Accept: "application/json" }
  })
    .then(res => res.json())
    .then(data => {
      document.getElementById("joke").textContent = data.joke;
    })
    .catch(() => {
      document.getElementById("joke").textContent = "Couldn't load a joke 😢";
    });
}

function generateFortune() {
  const fortune = fortunes[Math.floor(Math.random() * fortunes.length)];
  document.getElementById("fortune").textContent = fortune;
}

function launchConfetti() {
  confetti({
    particleCount: 150,
    spread: 70,
    origin: { y: 0.6 }
  });
}

function copyText(id) {
  const el = document.getElementById(id);
  const text = el.value || el.textContent;
  navigator.clipboard.writeText(text).then(() => {
    alert("Copied!");
  });
}
