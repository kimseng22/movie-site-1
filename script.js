// ================================================================
// ១. ទិន្នន័យភាគ (Loop ១ ដល់ ៦០)
// ================================================================
const TOTAL_EPISODES = 60;
const FOLDER_NAME = "End_Five%20Fingers-Mream%205%20Achariyeak"; 

const episodes = [];
for (let i = 1; i <= TOTAL_EPISODES; i++) {
  episodes.push({
    number: i,
    title: `ភាគ ${i}`,
    video: `videos/${FOLDER_NAME}/EP_${i.toString().padStart(2, '0')}.mp4`
  });
}

const SERIES = {
  id: 1,
  title: "End Five Fingers-Mream 5 Achariyeak",
  category: "Action",
  year: 2024,
  img: `videos/${FOLDER_NAME}/Five-Fingers_Cover.jpg`,
  desc: "រឿងភាគថ្មីដ៏គួរឱ្យចាប់អារម្មណ៍...",
  episodes: episodes
};

// ================================================================
// ២. ការកំណត់លេខកូដដោយ Admin (អ្នកអាចកែលេខកូដនេះបានតាមចិត្ត)
// ================================================================
const ADMIN_SECRET_CODES = [
  "YA-VIP-2026",   // លេខកូដសម្រាប់អ្នកបង់លុយ
  "YA-PREMIUM",    // លេខកូដបម្រុង
  "ADMIN-FREE"     // លេខកូដសម្រាប់អ្នកសាកល្បង
];

// ================================================================
// ៣. ការពារ Download (Right Click & F12)
// ================================================================
document.addEventListener('contextmenu', event => event.preventDefault());
document.onkeydown = function(e) {
    if (e.keyCode == 123) return false; // F12
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'I'.charCodeAt(0)) return false;
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'C'.charCodeAt(0)) return false;
    if (e.ctrlKey && e.shiftKey && e.keyCode == 'J'.charCodeAt(0)) return false;
    if (e.ctrlKey && e.keyCode == 'U'.charCodeAt(0)) return false;
};

// ================================================================
// ៤. Theme Toggle (Dark/Light Mode)
// ================================================================
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;
const savedTheme = localStorage.getItem('theme') || 'dark';
htmlElement.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
  const currentTheme = htmlElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  htmlElement.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
});

// ================================================================
// ៥. ប្រព័ន្ធឆែកលេខកូដ (Access Code)
// ================================================================
let isPaidUser = localStorage.getItem('isPaidUser') === 'true';
const paywallModal = document.getElementById('paywallModal');
const accessCodeInput = document.getElementById('accessCodeInput');
const verifyCodeBtn = document.getElementById('verifyCodeBtn');
const closeModalBtn = document.getElementById('closeModalBtn');
let pendingEpisodeIndex = null;

function attemptPlay(index) {
  if (isPaidUser) {
    playEpisode(index);
  } else {
    pendingEpisodeIndex = index;
    paywallModal.classList.add('show');
    accessCodeInput.value = ''; 
    setTimeout(() => accessCodeInput.focus(), 100);
  }
}

// ពេលចុចផ្ទៀងផ្ទាត់លេខកូដ
verifyCodeBtn.addEventListener('click', () => {
  const enteredCode = accessCodeInput.value.trim().toUpperCase();
  
  // ឆែកមើលថាតើលេខកូដដែលបញ្ចូល ស្ថិតក្នុងបញ្ជីលេខកូដដែលអ្នកកំណត់ឬអត់
  if (ADMIN_SECRET_CODES.includes(enteredCode)) {
    isPaidUser = true;
    localStorage.setItem('isPaidUser', 'true'); // ចងចាំថាគាត់បានបង់លុយរួច
    paywallModal.classList.remove('show');
    alert('🎉 ជោគជ័យ! អ្នកអាចមើលបានហើយ។');
    
    if (pendingEpisodeIndex !== null) {
      playEpisode(pendingEpisodeIndex);
    }
  } else {
    alert('❌ លេខកូដមិនត្រឹមត្រូវទេ! សូមទាក់ទង Admin ក្នុង Telegram ដើម្បីសុំលេខកូដថ្មី។');
    accessCodeInput.value = '';
    accessCodeInput.focus();
  }
});

// អនុញ្ញាតឱ្យចុច Enter ដើម្បីផ្ទៀងផ្ទាត់
accessCodeInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') verifyCodeBtn.click();
});

closeModalBtn.addEventListener('click', () => {
  paywallModal.classList.remove('show');
  pendingEpisodeIndex = null;
});

// ================================================================
// ៦. UI Elements
// ================================================================
let currentEpIndex = 0;
const pageDetail = document.getElementById("pageDetail");
const pagePlayer = document.getElementById("pagePlayer");
const detailPoster = document.getElementById("detailPoster");
const detailTitle = document.getElementById("detailTitle");
const detailMeta = document.getElementById("detailMeta");
const detailDesc = document.getElementById("detailDesc");
const episodeList = document.getElementById("episodeList");
const backToDetail = document.getElementById("backToDetail");
const playerTitle = document.getElementById("playerTitle");
const playerSub = document.getElementById("playerSub");
const playerVideo = document.getElementById("playerVideo");
const prevEpBtn = document.getElementById("prevEp");
const nextEpBtn = document.getElementById("nextEp");
const playerEpisodeList = document.getElementById("playerEpisodeList");

// ================================================================
// ៧. មុខងារបង្ហាញទំព័រ និង លេងវីដេអូ
// ================================================================
function showPage(name) {
  pageDetail.style.display = name === "detail" ? "block" : "none";
  pagePlayer.style.display = name === "player" ? "block" : "none";
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (name !== "player") playerVideo.pause();
}

function loadSeries() {
  detailPoster.src = SERIES.img;
  detailPoster.onerror = () => detailPoster.src = 'https://via.placeholder.com/300x450?text=No+Image';
  detailTitle.textContent = SERIES.title;
  detailMeta.textContent = `${SERIES.category} • ${SERIES.year} • ${SERIES.episodes.length} Episodes`;
  detailDesc.textContent = SERIES.desc;

  episodeList.innerHTML = SERIES.episodes.map((ep, i) => `
    <button class="ep-btn" data-index="${i}">
      <strong>EP ${ep.number}</strong>
      <span>${ep.title}</span>
    </button>
  `).join("");

  episodeList.querySelectorAll(".ep-btn").forEach(btn => {
    btn.addEventListener("click", () => attemptPlay(parseInt(btn.dataset.index)));
  });
}

function playEpisode(index) {
  if (index < 0 || index >= SERIES.episodes.length) return;
  currentEpIndex = index;
  const ep = SERIES.episodes[index];

  playerTitle.textContent = `${SERIES.title} — EP ${ep.number}`;
  playerSub.textContent = ep.title;

  playerVideo.src = ep.video;
  playerVideo.load();
  playerVideo.play().catch(e => console.log("Autoplay blocked:", e));

  prevEpBtn.disabled = index === 0;
  nextEpBtn.disabled = index === SERIES.episodes.length - 1;

  playerEpisodeList.innerHTML = SERIES.episodes.map((e, i) => `
    <button class="ep-btn ${i === index ? "active" : ""}" data-index="${i}">
      <strong>EP ${e.number}</strong>
      <span>${e.title}</span>
    </button>
  `).join("");

  playerEpisodeList.querySelectorAll(".ep-btn").forEach(btn => {
    btn.addEventListener("click", () => attemptPlay(parseInt(btn.dataset.index)));
  });

  showPage("player");
}

// ================================================================
// ៨. ព្រឹត្តិការណ៍
// ================================================================
backToDetail.addEventListener("click", () => showPage("detail"));
prevEpBtn.addEventListener("click", () => attemptPlay(currentEpIndex - 1));
nextEpBtn.addEventListener("click", () => attemptPlay(currentEpIndex + 1));

// ================================================================
// ៩. ចាប់ផ្តើម
// ================================================================
loadSeries();
showPage("detail");