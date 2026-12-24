/* =========================================================
   PERSONALIZED FOR TEJAS (BUJJI) & ANANYA 💗
   ========================================================= */
const CONFIG = {
  boyfriendName: "Tejas",
  petName: "Bujji",
  girlfriendName: "Ananya",
  expectedNickname: "bujji",
  heroSlides: [
    "photos/station.jpg",
    "photos/festive1.jpg",
    "photos/swing.jpg",
    "photos/hike.jpg",
    "photos/blended_couple.jpg",
    "photos/festive2.jpg"
  ],
  gifts: {
    1: {
      title: "💌 A Heartfelt Love Letter for My Bujji",
      html: `
        <p>Happy Birthday, Tejas! 🥹💗</p>
        <p style="margin-top:10px;">
          From meeting on <strong>May 28, 2026</strong> to you proposing on <strong>June 1, 2026</strong>
          during that family trip, every single day with you has felt like our own little
          fantasy world of happiness.
        </p>
        <p style="margin-top:10px;">
          Thank you for dropping me at the railway station before office, for holding me
          through both my best and hardest days, for all the tiny thoughtful gifts, and for
          always being my calm, caring safe space. 🫂❤️
        </p>
      `
    },
    2: {
      title: "📸 Our Cutest Pictures",
      html: `
        <p>Every single frame, uncropped and full of us 🥹💗</p>
        <div class="mini-gallery">
          <div class="mini-polaroid">
            <div class="photo-placeholder">
              <img class="photo-blur-bg" src="photos/festive1.jpg" alt="" aria-hidden="true" />
              <img src="photos/festive1.jpg" alt="Garba Date Night" />
            </div>
            <span>Garba Date Night ✨</span>
          </div>
          <div class="mini-polaroid">
            <div class="photo-placeholder">
              <img class="photo-blur-bg" src="photos/station.jpg" alt="" aria-hidden="true" />
              <img src="photos/station.jpg" alt="Railway Station" />
            </div>
            <span>Railway Station 🚆</span>
          </div>
          <div class="mini-polaroid">
            <div class="photo-placeholder">
              <img class="photo-blur-bg" src="photos/hike.jpg" alt="" aria-hidden="true" />
              <img src="photos/hike.jpg" alt="Trek Date" />
            </div>
            <span>Trek Date 🥾⛰️</span>
          </div>
          <div class="mini-polaroid">
            <div class="photo-placeholder">
              <img class="photo-blur-bg" src="photos/swing.jpg" alt="" aria-hidden="true" />
              <img src="photos/swing.jpg" alt="Adventurous Park Date" />
            </div>
            <span>Adventurous Park Date 🎢</span>
          </div>
          <div class="mini-polaroid">
            <div class="photo-placeholder">
              <img class="photo-blur-bg" src="photos/blended_couple.jpg" alt="" aria-hidden="true" />
              <img src="photos/blended_couple.jpg" alt="Cafe Date" />
            </div>
            <span>Cafe Date ☕🌿</span>
          </div>
          <div class="mini-polaroid">
            <div class="photo-placeholder">
              <img class="photo-blur-bg" src="photos/videocall_combined.jpg" alt="" aria-hidden="true" onerror="this.src='photos/videocall.jpg'" />
              <img src="photos/videocall_combined.jpg" alt="Video Call Nights" onerror="this.src='photos/videocall.jpg'" />
            </div>
            <span>Video Call Nights 📱🌙</span>
          </div>
        </div>
      `
    },
    3: {
      title: "🤞 A Special Birthday Promise",
      html: `
        <p>
          I promise to keep staring into your eyes until it gets awkward, never stop our
          cringe flirting, cook yummy meals together, take that night sleeper bus trip
          with you, and support you through every high and low.
        </p>
        <p style="margin-top:10px;">
          (And yes, I still promise to remind you that Nov 22, 2004 is older than Jan 6, 2005 — respect your elder! 😌👑)
        </p>
      `
    }
  },
  secretLetter: `
    My dearest Bujji,
    People talk about big grand gestures, but what I love most about us is how real,
    mature, and peaceful our love feels. It's in you coming to the railway station just
    to drop me to catch my office train, in the tiny gifts we surprise each other with,
    in cooking together, and in how we stand by each other at our best and our worst.
    You're the adventurous spark to my cozy, homely soul — and together we built a
    little fantasy world of happiness where I always feel safe.
    Happy Birthday, Tejas (Jan 6, 2005's finest gift to me). I'm so proud of you,
    so grateful for you, and I love you endlessly. ♾️💗🎂
  `
};

/* =========================================================
   PERSONALIZED QUIZ, DILEMMAS, MEMORIES, WHEEL & BUCKET LIST
   ========================================================= */
const QUIZ_QUESTIONS = [
  {
    q: "1. Who fell in love first? (Think about May 28 → June 1 👀)",
    options: ["You", "Me", "Both of us on that family trip 🥹"],
    react: [
      "Okay maybe I fell hard, fast, and embarrassingly! 😳💗",
      "AHAHA YES!! You literally proposed on June 1, 2026 — caught in 4K! 💍😂",
      "Literally meant to be from May 28! ✨🥹"
    ]
  },
  {
    q: "2. Who is officially older and therefore always right? 👑",
    options: [
      "You (Nov 22, 2004 — my wise elder 😌)",
      "Me (Jan 6, 2005 — age is just a number 🙄)",
      "Equal maturity (mostly)"
    ],
    react: [
      "Good boy!! Respecting your elder gets you extra cuddles today! 🫂💗",
      "Nice try, little bro born in 2005! 😂 Nov 22, 2004 wins forever!",
      "Haha true, we balance each other out so well. ❤️"
    ]
  },
  {
    q: "3. Where is our iconic romantic spot? 🚆💗",
    options: [
      "The Railway Station (dropping you for office!)",
      "Video call nights when we miss each other",
      "Our little subconscious fantasy world ✨"
    ],
    react: [
      "Every train goodbye hurts a little less because you're there. 🥺🚆",
      "Staring at the screen like two lovesick idiots! 😭💕",
      "Our favorite place to escape the whole world together. 🌌"
    ]
  },
  {
    q: "4. Who is the adventurous one vs. the cozy homely one? 🏕️🛋️",
    options: [
      "I'm adventurous, you're cozy & homely",
      "You're adventurous, I'm cozy & homely",
      "Both — as long as we're together!"
    ],
    react: [
      "100% accurate! You book the wild park swings, I bring the comfort & snacks. 😂💗",
      "Haha reverse! You're definitely the thrill-seeker in this relationship. 🎢🏡",
      "True! Even a night sleeper bus feels like home with you. 🚌✨"
    ]
  },
  {
    q: "5. What is our #1 love language? 👀💘",
    options: [
      "Staring into each other's eyes + cringe flirting",
      "Cuddling, cooking together & tiny gifts",
      "Supporting each other at our best & worst"
    ],
    react: [
      "Nobody can out-cringe-flirt us, it's literally an art form! 😭❤️",
      "Nothing beats cooking together and random tiny surprises. 🍳🎁",
      "This. Mature love that shows up when it actually matters. 🥹💗"
    ]
  },
  {
    q: "6. Who misses the other more between office & calls? 💭",
    options: ["You", "Me", "Both of us 24/7"],
    react: [
      "Certified clingy and proud of it! 🫂💗",
      "Aww Bujji, my heart just melted. 🥹",
      "We really can't go five minutes without thinking of each other! 💕"
    ]
  },
  {
    q: "7. Final Boss Question: Who loves the other more? ♾️",
    options: ["You", "Me", "Infinite love ♾️"],
    isLoveTwist: true
  }
];

const DILEMMAS = [
  {
    q: "Question 1: What would you choose?",
    a: "🚆 Quick railway station hug before my office train",
    b: "📱 2-hour late-night video call missing each other"
  },
  {
    q: "Question 2: Our perfect day together?",
    a: "🍳 Cooking together & cuddling at home",
    b: "🎢 An adventurous trek / swing date"
  },
  {
    q: "Question 3: Our dream trip?",
    a: "🚌 Night sleeper bus adventure together",
    b: "🌌 Staying in our little fantasy world of happiness"
  },
  {
    q: "Question 4: Pick our cute habit!",
    a: "👀 Staring into each other's eyes & cringe flirting",
    b: "🎁 Surprising each other with tiny thoughtful gifts"
  }
];

const MEMORIES = [
  {
    img: "photos/festive1.jpg",
    date: "Garba Date Night ✨",
    title: "Dressed Up & Glowing Together 💗",
    caption: "Lights, music, and you looking at me the way you always do — one of my favorite nights."
  },
  {
    img: "photos/hike.jpg",
    date: "Trek Date • June 1, 2026",
    title: "My Arm on Your Shoulder 🥾⛰️",
    caption: "From May 28 to our June 1 family trip proposal — leaning on you has been my favorite habit ever since."
  },
  {
    img: "photos/station.jpg",
    date: "Railway Station 🚆",
    title: "Before My Office Train",
    caption: "Resting on your shoulder at the station — turning ordinary morning goodbyes into my safest moments."
  },
  {
    img: "photos/swing.jpg",
    date: "Adventurous Park Date 🎢",
    title: "Thrill Meets Comfort",
    caption: "My adventurous Bujji pulling me up into the sky while I pretend not to scream!"
  },
  {
    img: "photos/blended_couple.jpg",
    fallbackImg: "photos/festive2.jpg",
    date: "Cafe Date ☕🌿",
    title: "Our Solo Pics, Blended Into One",
    caption: "Even our individual cafe-date photos belong side by side in our little fantasy world of happiness."
  },
  {
    img: "photos/videocall_combined.jpg",
    fallbackImg: "photos/videocall.jpg",
    date: "Video Call Nights 📱🌙",
    title: "Missing Each Other Late at Night",
    caption: "Staring into each other's eyes on video call, cringe flirting, and refusing to hang up first."
  }
];

const WHEEL_PRIZES = [
  { label: "💋 100 Virtual Kisses", color: "#ff5ca8" },
  { label: "🫂 Unlimited Cuddles", color: "#b54cff" },
  { label: "🍳 Cook Together Date", color: "#ff7eb8" },
  { label: "🚌 Sleeper Bus Trip Plan", color: "#8c44d8" },
  { label: "🎁 Tiny Surprise Gift", color: "#ff4f9e" },
  { label: "👑 King Bujji for a Day", color: "#d45bff" },
  { label: "❤️ One Wish Granted", color: "#ff85c0" }
];

const DEFAULT_BUCKET_LIST = [
  "Take a trip together in a night sleeper bus 🚌🌙",
  "Cook our favorite meal together & cuddle 🍳🫂",
  "More railway station hugs & surprise tiny gifts 🚆🎁",
  "Go on an adventure date (your pick, Bujji!) 🎢",
  "Stare into each other's eyes without laughing 😂👀",
  "Celebrate many more Jan 6 & Nov 22 birthdays together 🎂",
  "Keep building our little fantasy world of happiness ♾️✨"
];

/* =========================================================
   STATE & DOM HELPERS
   ========================================================= */
let currentStage = 1;
const totalStages = 10;

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

function applyPersonalization() {
  $$(".bf-name").forEach((el) => {
    el.textContent = CONFIG.boyfriendName;
  });
  $$(".pet-name").forEach((el) => {
    el.textContent = CONFIG.petName;
  });
  $("#secret-letter-body").textContent = CONFIG.secretLetter;
}

/* =========================================================
   HOMEPAGE VIDEO-STYLE PHOTO BLEND REEL
   ========================================================= */
function initHeroReel() {
  const reel = $("#hero-reel");
  if (!reel) return;

  const slides = CONFIG.heroSlides.map((src, idx) => {
    const wrap = document.createElement("div");
    wrap.className = `reel-slide-wrap ${idx === 0 ? "active" : ""}`;

    const bg = document.createElement("img");
    bg.src = src;
    bg.alt = "";
    bg.className = "reel-slide-bg";
    bg.setAttribute("aria-hidden", "true");

    const img = document.createElement("img");
    img.src = src;
    img.alt = "Tejas and Ananya memory";
    img.className = "reel-slide";
    img.onerror = () => {
      img.src = "photos/festive2.jpg";
      bg.src = "photos/festive2.jpg";
    };

    wrap.append(bg, img);
    reel.prepend(wrap);
    return wrap;
  });

  let activeIdx = 0;
  setInterval(() => {
    slides[activeIdx].classList.remove("active");
    activeIdx = (activeIdx + 1) % slides.length;
    slides[activeIdx].classList.add("active");
  }, 3800);
}

function goToStage(num) {
  currentStage = num;
  $$(".stage").forEach((s) => s.classList.remove("active"));
  const target = $(`#stage-${num}`);
  if (target) target.classList.add("active");

  const progressWrap = $("#progress-wrap");
  if (num > 1) {
    progressWrap.hidden = false;
    $("#stage-label").textContent = `Chapter ${num} of ${totalStages}`;
    $("#progress-percent").textContent = `${Math.round((num / totalStages) * 100)}%`;
    $("#progress-fill").style.width = `${(num / totalStages) * 100}%`;
  } else {
    progressWrap.hidden = true;
  }

  window.scrollTo({ top: 0, behavior: "smooth" });

  if (num === 2) launchConfetti(140);
  if (num === 7) drawWheel();
  if (num === 10) revealFinalLines();
}

/* =========================================================
   STAGE 1: RUNAWAY "NO" BUTTON
   ========================================================= */
const btnNo = $("#btn-no");
const btnYes = $("#btn-yes");
const noTease = $("#no-tease");
let dodgeCount = 0;

const TEASES = [
  "Nice try, Bujji! That button is allergic to you 😜",
  "Oops! Wrong button, birthday boy! 👀",
  "Listen to your elder (Nov 22 > Jan 6) and click YES! 😂",
  "Just press YESSS BUJJIII already! 💖"
];

function moveNoButton() {
  dodgeCount++;
  const maxX = Math.min(220, window.innerWidth * 0.32);
  const maxY = 95;
  const rx = (Math.random() * 2 - 1) * maxX;
  const ry = (Math.random() * 2 - 1) * maxY;
  btnNo.style.transform = `translate(${rx}px, ${ry}px)`;
  noTease.textContent = TEASES[(dodgeCount - 1) % TEASES.length];
}

btnNo.addEventListener("mouseenter", moveNoButton);
btnNo.addEventListener("touchstart", (e) => {
  e.preventDefault();
  moveNoButton();
});
btnNo.addEventListener("click", (e) => {
  e.preventDefault();
  moveNoButton();
});

btnYes.addEventListener("click", () => {
  tryStartMusic();
  goToStage(2);
});

/* =========================================================
   STAGE 2: INTERACTIVE BIRTHDAY CAKE
   ========================================================= */
let blownCandles = 0;
const cakeNextBtn = $("#cake-next-btn");

$$(".candle").forEach((candle) => {
  candle.addEventListener("click", () => {
    if (candle.classList.contains("blown")) return;
    candle.classList.add("blown");
    blownCandles++;

    if (blownCandles === 5) {
      $("#cake-instruction").textContent = "🎉 Yay Bujji! Wish made! Your next surprise is unlocked!";
      cakeNextBtn.disabled = false;
      cakeNextBtn.textContent = "Start the Couple Quiz 💌";
      cakeNextBtn.classList.add("btn-glow");
      launchConfetti(90);
    } else {
      $("#cake-instruction").textContent = `✨ ${5 - blownCandles} candle(s) left to blow out!`;
    }
  });
});

cakeNextBtn.addEventListener("click", () => goToStage(3));

/* =========================================================
   STAGE 3: COUPLE QUIZ
   ========================================================= */
let quizIndex = 0;
const quizQuestionEl = $("#quiz-question");
const quizOptionsEl = $("#quiz-options");
const quizFeedbackEl = $("#quiz-feedback");
const quizNextBtn = $("#quiz-next-btn");

function renderQuiz() {
  const item = QUIZ_QUESTIONS[quizIndex];
  $("#quiz-progress-text").textContent = `Question ${quizIndex + 1} of ${QUIZ_QUESTIONS.length}`;
  quizQuestionEl.textContent = item.q;
  quizOptionsEl.innerHTML = "";
  quizFeedbackEl.textContent = "";
  quizNextBtn.hidden = true;

  item.options.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.textContent = optText;
    btn.addEventListener("click", () => handleQuizAnswer(btn, idx, item));
    quizOptionsEl.appendChild(btn);
  });
}

function handleQuizAnswer(selectedBtn, idx, item) {
  $$("#quiz-options .option-btn").forEach((b) => {
    b.classList.remove("selected");
    b.disabled = true;
  });
  selectedBtn.classList.add("selected");

  if (item.isLoveTwist) {
    quizFeedbackEl.textContent = "WRONGGG! It's me, and that's final! 😤❤️";
    $("#quiz-box").classList.remove("shake");
    void $("#quiz-box").offsetWidth;
    $("#quiz-box").classList.add("shake");
    launchConfetti(60);
  } else {
    quizFeedbackEl.textContent = item.react[idx];
  }

  quizNextBtn.hidden = false;
  quizNextBtn.textContent =
    quizIndex === QUIZ_QUESTIONS.length - 1 ? "Open Your Gifts 🎁" : "Next Question ➡️";
}

quizNextBtn.addEventListener("click", () => {
  if (quizIndex < QUIZ_QUESTIONS.length - 1) {
    quizIndex++;
    renderQuiz();
  } else {
    goToStage(4);
  }
});

/* =========================================================
   STAGE 4: GIFT BOXES
   ========================================================= */
const openedGifts = new Set();
const giftsNextBtn = $("#gifts-next-btn");

$$(".gift-box").forEach((box) => {
  box.addEventListener("click", () => {
    const id = box.dataset.gift;
    box.classList.add("opened");
    openedGifts.add(id);

    const gift = CONFIG.gifts[id];
    $("#gift-reveal-panel").hidden = false;
    $("#gift-reveal-title").textContent = gift.title;
    $("#gift-reveal-content").innerHTML = gift.html;

    giftsNextBtn.disabled = false;
    giftsNextBtn.textContent =
      openedGifts.size === 3
        ? "All 3 Opened! Continue 💕"
        : `Continue (${openedGifts.size}/3 opened) 💕`;
  });
});

giftsNextBtn.addEventListener("click", () => goToStage(5));

/* =========================================================
   STAGE 5: "WHAT WOULD YOU CHOOSE?" DILEMMAS
   ========================================================= */
let dilemmaIndex = 0;

function renderDilemma() {
  const item = DILEMMAS[dilemmaIndex];
  $("#dilemma-question").textContent = item.q;
  const container = $("#dilemma-options");
  container.innerHTML = "";

  [item.a, item.b].forEach((choiceText) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "dilemma-card";
    btn.textContent = choiceText;
    btn.addEventListener("click", () => {
      if (dilemmaIndex < DILEMMAS.length - 1) {
        dilemmaIndex++;
        renderDilemma();
      } else {
        $("#dilemma-container").hidden = true;
        $("#dilemma-subtitle").hidden = true;
        $("#dilemma-final").hidden = false;
        $("#dilemma-next-btn").hidden = false;
      }
    });
    container.appendChild(btn);
  });
}

$("#dilemma-next-btn").addEventListener("click", () => goToStage(6));

/* =========================================================
   STAGE 6: MEMORY LANE
   ========================================================= */
function renderMemories() {
  const timeline = $("#memory-timeline");
  timeline.innerHTML = MEMORIES.map(
    (m) => `
      <article class="memory-card">
        <div class="memory-photo">
          <img class="photo-blur-bg" src="${m.img}" alt="" aria-hidden="true" ${m.fallbackImg ? `onerror="this.src='${m.fallbackImg}'"` : ""} />
          <img src="${m.img}" alt="${m.title}" ${m.fallbackImg ? `onerror="this.src='${m.fallbackImg}'"` : ""} />
        </div>
        <div class="memory-date">${m.date}</div>
        <h3 class="memory-title">${m.title}</h3>
        <p class="memory-caption">${m.caption}</p>
      </article>
    `
  ).join("");
}

$("#memory-next-btn").addEventListener("click", () => goToStage(7));

/* =========================================================
   STAGE 7: SPIN THE LOVE WHEEL
   ========================================================= */
const wheelCanvas = $("#love-wheel");
const wheelCtx = wheelCanvas.getContext("2d");
let wheelAngle = 0;
let isSpinning = false;

function drawWheel() {
  const cx = wheelCanvas.width / 2;
  const cy = wheelCanvas.height / 2;
  const radius = cx - 8;
  const slice = (Math.PI * 2) / WHEEL_PRIZES.length;

  wheelCtx.clearRect(0, 0, wheelCanvas.width, wheelCanvas.height);

  WHEEL_PRIZES.forEach((prize, i) => {
    const start = wheelAngle + i * slice;
    const end = start + slice;

    wheelCtx.beginPath();
    wheelCtx.moveTo(cx, cy);
    wheelCtx.arc(cx, cy, radius, start, end);
    wheelCtx.closePath();
    wheelCtx.fillStyle = prize.color;
    wheelCtx.fill();
    wheelCtx.lineWidth = 2;
    wheelCtx.strokeStyle = "rgba(255,255,255,0.4)";
    wheelCtx.stroke();

    wheelCtx.save();
    wheelCtx.translate(cx, cy);
    wheelCtx.rotate(start + slice / 2);
    wheelCtx.textAlign = "right";
    wheelCtx.fillStyle = "#ffffff";
    wheelCtx.font = "600 11.5px Poppins, sans-serif";
    wheelCtx.fillText(prize.label, radius - 12, 4);
    wheelCtx.restore();
  });

  wheelCtx.beginPath();
  wheelCtx.arc(cx, cy, 18, 0, Math.PI * 2);
  wheelCtx.fillStyle = "#fff5fa";
  wheelCtx.fill();
}

$("#spin-btn").addEventListener("click", () => {
  if (isSpinning) return;
  isSpinning = true;
  $("#spin-btn").disabled = true;

  const extraRotations = 5 + Math.random() * 4;
  const targetAngle = wheelAngle + extraRotations * Math.PI * 2;
  const startAngle = wheelAngle;
  const duration = 3400;
  const startTime = performance.now();

  function animateSpin(now) {
    const elapsed = now - startTime;
    const t = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    wheelAngle = startAngle + (targetAngle - startAngle) * eased;
    drawWheel();

    if (t < 1) {
      requestAnimationFrame(animateSpin);
    } else {
      isSpinning = false;
      $("#spin-btn").disabled = false;

      const slice = (Math.PI * 2) / WHEEL_PRIZES.length;
      const normalized = ((-Math.PI / 2 - wheelAngle) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
      const winningIndex = Math.floor(normalized / slice);
      const won = WHEEL_PRIZES[winningIndex];

      const resultBox = $("#wheel-result");
      resultBox.hidden = false;
      resultBox.textContent = `🎉 You won: ${won.label}! Claimable anytime, Bujji!`;
      $("#wheel-next-btn").disabled = false;
      $("#wheel-next-btn").textContent = "Unlock Secret Message 🔐";
      $("#wheel-next-btn").classList.replace("btn-secondary", "btn-primary");
      launchConfetti(80);
    }
  }

  requestAnimationFrame(animateSpin);
});

$("#wheel-next-btn").addEventListener("click", () => goToStage(8));

/* =========================================================
   STAGE 8: UNLOCK SECRET MESSAGE
   ========================================================= */
$("#unlock-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const nick = $("#q-nickname").value.trim().toLowerCase();
  const meet = $("#q-meet").value.trim().toLowerCase();
  const date = $("#q-date").value.trim().toLowerCase();
  const hint = $("#unlock-hint");

  if (!nick || !meet || !date) {
    hint.textContent = "Hey Bujji! Fill in all 3 answers first 🥺💗";
    return;
  }

  if (CONFIG.expectedNickname && !nick.includes(CONFIG.expectedNickname)) {
    hint.textContent = `Hint: Your cute pet name starts with "B"... 😉`;
    return;
  }

  hint.textContent = "";
  $("#unlock-form").hidden = true;
  $("#secret-letter").hidden = false;
  $("#secret-next-btn").hidden = false;
  launchConfetti(70);
});

$("#secret-next-btn").addEventListener("click", () => goToStage(9));

/* =========================================================
   STAGE 9: BUCKET LIST (LOCALSTORAGE PERSISTENCE)
   ========================================================= */
const STORAGE_KEY = "tejas_ananya_bday_bucket_list";
let bucketItems = [];

function loadBucketList() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(saved) && saved.length) {
      bucketItems = saved;
      return;
    }
  } catch {
    // ignore storage errors
  }
  bucketItems = DEFAULT_BUCKET_LIST.map((text) => ({ text, done: false }));
}

function saveBucketList() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bucketItems));
  } catch {
    // ignore
  }
}

function renderBucketList() {
  const listEl = $("#bucket-list");
  listEl.innerHTML = "";
  bucketItems.forEach((item, idx) => {
    const li = document.createElement("li");
    li.className = `bucket-item ${item.done ? "checked" : ""}`;

    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = item.done;
    cb.addEventListener("change", () => {
      bucketItems[idx].done = cb.checked;
      saveBucketList();
      renderBucketList();
    });

    const span = document.createElement("span");
    span.textContent = item.text;

    li.append(cb, span);
    li.addEventListener("click", (e) => {
      if (e.target !== cb) {
        cb.checked = !cb.checked;
        cb.dispatchEvent(new Event("change"));
      }
    });
    listEl.appendChild(li);
  });
}

$("#bucket-add-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = $("#bucket-input");
  const val = input.value.trim();
  if (!val) return;
  bucketItems.push({ text: `${val} ✨`, done: false });
  saveBucketList();
  renderBucketList();
  input.value = "";
});

$("#bucket-next-btn").addEventListener("click", () => goToStage(10));

/* =========================================================
   STAGE 10: FINAL STARRY NIGHT & FLOATING HEARTS
   ========================================================= */
function revealFinalLines() {
  const lines = $$("#final-lines .fade-line");
  lines.forEach((line) => line.classList.remove("visible"));
  lines.forEach((line, idx) => {
    setTimeout(() => {
      line.classList.add("visible");
    }, 550 * (idx + 1));
  });
}

function spawnFloatingHearts(count = 65) {
  const layer = $("#hearts-layer");
  const emojis = ["💗", "💖", "💕", "❤️", "💋", "✨", "🩷"];

  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const el = document.createElement("span");
      el.className = "floating-heart";
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      el.style.left = `${Math.random() * 100}%`;
      el.style.fontSize = `${1.1 + Math.random() * 1.6}rem`;
      el.style.animationDuration = `${3 + Math.random() * 3.5}s`;
      layer.appendChild(el);
      setTimeout(() => el.remove(), 7000);
    }, i * 45);
  }
}

$("#final-surprise-btn").addEventListener("click", () => {
  spawnFloatingHearts(85);
  launchConfetti(120);
  $("#final-toast").textContent = "Sending you 1,000,000 hugs & kisses, Bujji! Happy Birthday! 💋🎂💗";
});

$("#replay-btn").addEventListener("click", () => {
  quizIndex = 0;
  dilemmaIndex = 0;
  blownCandles = 0;
  $$(".candle").forEach((c) => c.classList.remove("blown"));
  cakeNextBtn.disabled = true;
  cakeNextBtn.textContent = "Blow out all candles first 🕯️";
  $("#dilemma-container").hidden = false;
  $("#dilemma-subtitle").hidden = false;
  $("#dilemma-final").hidden = true;
  $("#dilemma-next-btn").hidden = true;
  renderQuiz();
  renderDilemma();
  goToStage(1);
});

/* =========================================================
   STARFIELD & CONFETTI CANVASES
   ========================================================= */
const starCanvas = $("#starfield");
const starCtx = starCanvas.getContext("2d");
let stars = [];

function initStars() {
  starCanvas.width = window.innerWidth;
  starCanvas.height = window.innerHeight;
  const count = Math.min(180, Math.floor((starCanvas.width * starCanvas.height) / 8000));
  stars = Array.from({ length: count }, () => ({
    x: Math.random() * starCanvas.width,
    y: Math.random() * starCanvas.height,
    r: Math.random() * 1.8 + 0.4,
    alpha: Math.random(),
    speed: 0.008 + Math.random() * 0.02,
    pink: Math.random() > 0.72
  }));
}

function drawStars() {
  starCtx.clearRect(0, 0, starCanvas.width, starCanvas.height);
  for (const s of stars) {
    s.alpha += s.speed;
    if (s.alpha > 1 || s.alpha < 0.15) s.speed *= -1;
    starCtx.beginPath();
    starCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    starCtx.fillStyle = s.pink
      ? `rgba(255, 168, 214, ${s.alpha})`
      : `rgba(255, 250, 235, ${s.alpha})`;
    starCtx.fill();
  }
  requestAnimationFrame(drawStars);
}

const confettiCanvas = $("#confetti-canvas");
const confettiCtx = confettiCanvas.getContext("2d");
let confettiPieces = [];
let confettiAnimId = null;

function resizeCanvases() {
  initStars();
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}

function launchConfetti(count = 100) {
  const colors = ["#ff5ca8", "#ffb3d9", "#ffe599", "#c77dff", "#ffffff"];
  for (let i = 0; i < count; i++) {
    confettiPieces.push({
      x: Math.random() * confettiCanvas.width,
      y: -10 - Math.random() * 120,
      w: 7 + Math.random() * 6,
      h: 5 + Math.random() * 5,
      vx: (Math.random() - 0.5) * 4,
      vy: 2.5 + Math.random() * 4,
      rot: Math.random() * Math.PI,
      vRot: (Math.random() - 0.5) * 0.2,
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }
  if (!confettiAnimId) animateConfetti();
}

function animateConfetti() {
  confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  confettiPieces = confettiPieces.filter((p) => p.y < confettiCanvas.height + 20);

  for (const p of confettiPieces) {
    p.x += p.vx;
    p.y += p.vy;
    p.rot += p.vRot;
    confettiCtx.save();
    confettiCtx.translate(p.x, p.y);
    confettiCtx.rotate(p.rot);
    confettiCtx.fillStyle = p.color;
    confettiCtx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
    confettiCtx.restore();
  }

  if (confettiPieces.length > 0) {
    confettiAnimId = requestAnimationFrame(animateConfetti);
  } else {
    confettiAnimId = null;
  }
}

/* =========================================================
   WEB AUDIO MUSIC BOX (NO EXTERNAL MP3 NEEDED!)
   ========================================================= */
let audioCtx = null;
let musicPlaying = false;
let musicTimer = null;
let noteIndex = 0;

const MELODY = [
  261.63, 261.63, 293.66, 261.63, 349.23, 329.63,
  261.63, 261.63, 293.66, 261.63, 392.00, 349.23,
  261.63, 261.63, 523.25, 440.00, 349.23, 329.63, 293.66,
  466.16, 466.16, 440.00, 349.23, 392.00, 349.23
];

function playNote(freq) {
  if (!audioCtx) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = "sine";
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.55);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.56);
}

function toggleMusic() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    audioCtx = new AudioContext();
  }
  if (audioCtx.state === "suspended") audioCtx.resume();

  musicPlaying = !musicPlaying;
  const btn = $("#music-toggle");

  if (musicPlaying) {
    btn.classList.add("playing");
    $("#music-icon").textContent = "🎶";
    $("#music-text").textContent = "Pause Music";
    musicTimer = setInterval(() => {
      playNote(MELODY[noteIndex % MELODY.length]);
      noteIndex++;
    }, 480);
  } else {
    btn.classList.remove("playing");
    $("#music-icon").textContent = "🎵";
    $("#music-text").textContent = "Play Music";
    clearInterval(musicTimer);
  }
}

function tryStartMusic() {
  if (!musicPlaying) toggleMusic();
}

$("#music-toggle").addEventListener("click", toggleMusic);

/* =========================================================
   INIT
   ========================================================= */
window.addEventListener("resize", resizeCanvases);
resizeCanvases();
drawStars();
applyPersonalization();
initHeroReel();
renderQuiz();
renderDilemma();
renderMemories();
loadBucketList();
renderBucketList();
