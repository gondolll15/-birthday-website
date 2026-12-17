// ==============================
// 1. AMPL0P: SCROLL KE BAGIAN ULANG TAHUN
// ==============================

const openButton = document.getElementById("openButton");
const birthdaySection = document.getElementById("birthday");

openButton.addEventListener("click", () => {
  openButton.classList.add("opened");

  setTimeout(() => {
    birthdaySection.scrollIntoView({
      behavior: "smooth"
    });
  }, 450);
});


// ==============================
// 2. DAFTAR PESAN LITTLE NOTES
// ==============================

const messages = [
  {
    title: "",
    text: "mau gimana pun itu, kamu tetap first experience aku bakal ada tempat tersendiri buatmu",
  },
  {
    title: "",
    text: "Mungkin sekarang kita cuman sebatas kenangan, kita ga saling tukar kabar, tapi aku masih inget momen' kecil kita sama' ketawa, saling tukar cerita, sering ngambek karena hal kecil, dan notif favorit yang selalu ku tunggu waktu itu."
  },
  {
    title: "",
    text: "Lain kali kalau ada masalah jangan dipendem sendiri yaa"
  },
  {
    title: "",
    text: "Mungkin tuhan tau aku gabakal bisa melepas kamu, mangkanya tuhan buat kamu yang melepas aku"
  },
];


// ==============================
// 3. BOTOL DAN POPUP PESAN
// ==============================

const bottle = document.getElementById("bottle");
const shakeButton = document.getElementById("shakeButton");
const noteOverlay = document.getElementById("noteOverlay");
const noteTitle = document.getElementById("noteTitle");
const noteMessage = document.getElementById("noteMessage");
const closeNote = document.getElementById("closeNote");
const anotherNote = document.getElementById("anotherNote");

let previousMessage = -1;

function showRandomMessage() {
  let randomIndex;

  do {
    randomIndex = Math.floor(Math.random() * messages.length);
  } while (randomIndex === previousMessage && messages.length > 1);

  previousMessage = randomIndex;

  noteTitle.textContent = messages[randomIndex].title;
  noteMessage.textContent = messages[randomIndex].text;

  noteOverlay.classList.add("show");
  noteOverlay.setAttribute("aria-hidden", "false");
}

function shakeBottle() {
  if (shakeButton.disabled) return;

  shakeButton.disabled = true;
  bottle.classList.remove("shaking");

  // Memulai ulang animasi botol
  void bottle.offsetWidth;

  bottle.classList.add("shaking");

  setTimeout(() => {
    bottle.classList.remove("shaking");
    showRandomMessage();
    shakeButton.disabled = false;
  }, 750);
}

shakeButton.addEventListener("click", shakeBottle);

function hideNote() {
  noteOverlay.classList.remove("show");
  noteOverlay.setAttribute("aria-hidden", "true");
}

closeNote.addEventListener("click", hideNote);

anotherNote.addEventListener("click", () => {
  showRandomMessage();
});

noteOverlay.addEventListener("click", (event) => {
  if (event.target === noteOverlay) {
    hideNote();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    hideNote();
  }
});


// ==============================
// 4. MUSIC PLAYER
// ==============================

const music = document.getElementById("birthdayMusic");
const playButton = document.getElementById("playButton");
const musicDisc = document.querySelector(".music-disc");

playButton.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();

      playButton.textContent = "Ⅱ";
      musicDisc.classList.add("playing");
    } catch (error) {
      alert("File musik belum ditemukan. Periksa lokasi music.mp3");
    }
  } else {
    music.pause();

    playButton.textContent = "▶";
    musicDisc.classList.remove("playing");
  }
});

music.addEventListener("ended", () => {
  playButton.textContent = "▶";
  musicDisc.classList.remove("playing");
});
// =================================
// SCROLL REVEAL ANIMATION
// =================================

const revealElements = document.querySelectorAll(
  '.reveal, .reveal-left, .reveal-right, .reveal-zoom'
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    } else {
      entry.target.classList.remove('show');
    }
  });
}, {
  threshold: 0.15
});

revealElements.forEach((element) => {
  revealObserver.observe(element);
});
// ==================================
// BIRTHDAY MESSAGE WORD ANIMATION
// ==================================

const birthdayLetter = document.getElementById('birthdayLetter');
const wordParagraphs = birthdayLetter.querySelectorAll('[data-word-reveal]');
const letterSign = document.getElementById('letterSign');

let wordTimers = [];

wordParagraphs.forEach((paragraph) => {
  const words = paragraph.textContent.trim().split(/\s+/);

  paragraph.innerHTML = words.map((word) => {
    return `<span class="word">${word}</span>`;
  }).join(' ');
});

const birthdayMessageObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      wordTimers.forEach(clearTimeout);
      wordTimers = [];

      birthdayLetter.classList.add('words-start');
      letterSign.classList.remove('show-sign');

      const allWords = birthdayLetter.querySelectorAll('.word');
      const delayPerWord = 180;

      allWords.forEach((word, index) => {
        word.style.transitionDelay = `${index * delayPerWord}ms`;
      });

      const totalDuration = allWords.length * delayPerWord;

      wordTimers.push(setTimeout(() => {
        letterSign.classList.add('show-sign');
      }, totalDuration + 500));

    } else {
      birthdayLetter.classList.remove('words-start');
      letterSign.classList.remove('show-sign');

      birthdayLetter.querySelectorAll('.word').forEach((word) => {
        word.style.transitionDelay = '0ms';
      });
    }
  });
}, {
  threshold: 0.3
});

birthdayMessageObserver.observe(birthdayLetter);