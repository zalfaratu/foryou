const $ = (id) => document.getElementById(id);
let personName = "Bestie";
let birthdayAudio = null;
let musicOn = false;

function showScreen(id){
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  $(id).classList.add("active");
  window.scrollTo({top:0,behavior:"smooth"});
}
$("nameForm").addEventListener("submit", e => {
  e.preventDefault();
  const typed = $("guestName").value.trim();
  if(!typed) return;
  personName = typed;
  $("nameDisplay").textContent = personName;
  $("letterName").textContent = personName;
  $("finalName").textContent = personName + ".";
  showScreen("celebrate");
  confetti(55);
});

$("blowBtn").addEventListener("click", () => {
  $("candle").classList.add("out");
  $("blowBtn").textContent = "Yeay! Harapan baik terkirim 💫";
  $("blowBtn").disabled = true;
  confetti(90);
});

$("nextToGame").addEventListener("click", () => showScreen("game"));
$("toMessage").addEventListener("click", () => showScreen("message"));
$("finalBtn").addEventListener("click", () => { showScreen("final"); confetti(70); });
$("confettiBtn").addEventListener("click", () => confetti(140));
$("restartBtn").addEventListener("click", () => {
  $("candle").classList.remove("out");
  $("blowBtn").textContent = "Aku tiup lilinnya! ✨";
  $("blowBtn").disabled = false;
  $("guestName").value = "";
  showScreen("welcome");
});

function startMusic(){
  birthdayAudio = $("birthdayAudio");
  birthdayAudio.volume = 0.55;
  birthdayAudio.play().then(() => {
    musicOn = true;
    $("musicBtn").textContent = "Ⅱ Jeda musik";
    $("musicStatus").textContent = "Memutar “Happiness in Small Things” ♡";
  }).catch(() => {
    $("musicStatus").textContent = "Belum ada file musik. Simpan lagu sebagai music.mp3 di folder website, lalu coba lagi.";
  });
}
function stopMusic(){
  if(birthdayAudio) birthdayAudio.pause();
  musicOn = false;
  $("musicBtn").textContent = "♫ Putar musik";
  $("musicStatus").textContent = "Musik dijeda.";
}
$("musicBtn").addEventListener("click", () => {
  if(musicOn) stopMusic(); else startMusic();
});

let gameInterval = null, spawnInterval = null, score = 0, timeLeft = 15, playing = false;
$("startGame").addEventListener("click", startGame);
function startGame(){
  clearInterval(gameInterval); clearInterval(spawnInterval);
  score = 0; timeLeft = 15; playing = true;
  $("score").textContent = score; $("time").textContent = timeLeft;
  $("gameResult").textContent = "";
  $("toMessage").classList.add("hidden");
  $("startGame").textContent = "Permainan berlangsung...";
  $("startGame").disabled = true;
  $("gameArea").innerHTML = "";
  spawnStar();
  spawnInterval = setInterval(spawnStar, 650);
  gameInterval = setInterval(() => {
    timeLeft--; $("time").textContent = timeLeft;
    if(timeLeft <= 0) endGame();
  },1000);
}
function spawnStar(){
  if(!playing) return;
  const area = $("gameArea");
  const star = document.createElement("button");
  star.className = "star-target"; star.type = "button"; star.textContent = ["⭐","🌟","✨"][Math.floor(Math.random()*3)];
  const maxX = Math.max(0, area.clientWidth - 48), maxY = Math.max(0, area.clientHeight - 48);
  star.style.left = Math.random()*maxX + "px"; star.style.top = Math.random()*maxY + "px";
  star.addEventListener("click", () => {
    if(!playing) return;
    score++; $("score").textContent = score; star.remove();
  });
  area.appendChild(star);
  setTimeout(() => star.remove(), 1050);
}
function endGame(){
  playing = false; clearInterval(gameInterval); clearInterval(spawnInterval);
  $("startGame").disabled = false; $("startGame").textContent = "Main lagi";
  $("gameArea").innerHTML = '<div class="game-start">Selesai! Kamu berhasil mengumpulkan bintang ✨</div>';
  let message = score >= 15 ? "Wah, jago banget! Semoga keberuntunganmu sebanyak bintang yang kamu tangkap! 💫" :
                score >= 7 ? "Keren! Semoga hari-harimu dipenuhi hal-hal baik! 🌷" :
                "Terima kasih sudah bermain! Semoga kebahagiaan selalu mendekatimu. 🤍";
  $("gameResult").textContent = `Skor akhir: ${score}. ${message}`;
  $("toMessage").classList.remove("hidden");
}
function confetti(amount=60){
  const layer = $("confettiLayer");
  const symbols = ["✦","♥","✧","•"];
  for(let i=0;i<amount;i++){
    const bit = document.createElement("span");
    bit.className = "confetti";
    bit.textContent = symbols[Math.floor(Math.random()*symbols.length)];
    bit.style.left = Math.random()*100 + "vw";
    bit.style.color = ["#ff9fca","#ffd98a","#c7b7ff","#ffffff"][Math.floor(Math.random()*4)];
    bit.style.fontSize = (10+Math.random()*15)+"px";
    bit.style.animationDuration = (2.2+Math.random()*2.2)+"s";
    bit.style.animationDelay = Math.random()*.7+"s";
    layer.appendChild(bit);
    setTimeout(()=>bit.remove(),5000);
  }
}
