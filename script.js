// =======================================================
//  КОНТЕНТ ШОУ ГРУППЫ 1АС1 — ВСЁ МЕНЯЕТСЯ ЗДЕСЬ!
// =======================================================

const SITE_URL = 'https://myfryll.github.io/1as1-new-year-2027/';
// Точный момент начала припева «Last Christmas, I gave you my heart...» (в секундах) и темп трека
let LAST_CHRISTMAS_CHORUS_TIME = 18.0;
const LAST_CHRISTMAS_BPM = 108;
const PRELOADED_IMAGES = new Set();

// Слайд 2: ТОП-3 МЕМА 2026 ГОДА (3 → 2 → 1)
const MEMES_2026 = [
  {
    rank: 3,
    badge: '3 место',
    src: './assets/rewind/meme-3.jpg',
    emoji: '🗿',
    title: 'Мем «Вась»',
    desc: 'Легендарное обращение, которое прижилось в каждом чате и разговоре.',
  },
  {
    rank: 2,
    badge: '2 место',
    src: './assets/rewind/meme-2.jpg',
    emoji: '6️⃣7️⃣',
    title: '67',
    desc: 'Цифра, которую в 2026-м невозможно было не услышать хотя бы раз в день.',
  },
  {
    rank: 1,
    badge: '1 место • Главный мем',
    src: './assets/rewind/meme-1.jpg',
    emoji: '🥤',
    title: 'Газява',
    desc: 'Абсолютный хит 2026 года — газява, кирики и хрумки захватили все ленты!',
  },
];

// Слайд 3: 1 сентября и скрин чата (закинь свои файлы в assets/sep1/)
const SEP1_PHOTOS = [
  {
    src: './assets/sep1/sep1-photo.jpg',
    emoji: '🎒',
    tag: '1 сентября 2026',
    title: 'День, когда мы впервые встретились',
    desc: 'Тогда ещё почти никто не знал имён, но все искали свой кабинет.',
  },
  {
    src: './assets/sep1/chat-1.jpg',
    emoji: '💬',
    tag: 'Скрин из чата 1АС1',
    title: 'Первые сообщения нашего чата',
    desc: 'То самое начало общения группы в сентябре.',
  },
];

// Слайд 3: Общее фото группы (закинь файл в assets/together/group-all.jpg)
const TOGETHER_PHOTOS = [
  {
    src: './assets/together/group-all.jpg',
    emoji: '🤝',
    tag: 'Группа 1АС1',
    title: '1АС1 — все вместе',
    desc: 'Всего 4 месяца знакомы — а уже одна дружная команда!',
  },
];

// Слайд 7: Финальное общее фото
let FINALE_PHOTO_SRC = './assets/together/finale.jpg';

// Слайд 4: КРУТОЙ ВИЗУАЛЬНЫЙ КВИЗ С КАДРАМИ (10 вопросов — кидай кадры в assets/quiz/)
const QUIZ_DATA = [
  {
    category: '🎬 Кадр из фильма • Один дома',
    image: './assets/quiz/q1-home-alone.jpg',
    emoji: '🏠 👦 😱 🎄',
    question: 'Как называлась парочка грабителей, с которыми Кевин разобрался в «Один дома»?',
    options: ['Мокрые бандиты', 'Ночные волки', 'Ледяные пираты'],
    correct: 0,
    note: 'Точно! «Мокрые бандиты» (Гарри и Марв) — потому что Марв всегда оставлял воду включённой 🎬',
  },
  {
    category: '🎬 Кадр из фильма • Гринч',
    image: './assets/quiz/q2-grinch.jpg',
    emoji: '🟢 😠 🐶 🎁',
    question: 'Как зовут верного пса Гринча, которому он прицепил олений рог?',
    options: ['Рекс', 'Макс', 'Бруно'],
    correct: 1,
    note: 'Верно! Пёс Макс — настоящий MVP этого фильма 🐶',
  },
  {
    category: '🎬 Кадр из мультфильма • Холодное сердце',
    image: './assets/quiz/q3-frozen.jpg',
    emoji: '❄️ ⛄ 🥕 ☀️',
    question: 'О чём больше всего на свете мечтал снеговик Олаф из «Холодного сердца»?',
    options: ['Увидеть лето', 'Стать королём', 'Полететь в космос'],
    correct: 0,
    note: 'Да! Снеговик, который мечтает загорать летом на пляже ☀️',
  },
  {
    category: '🎬 Кадр из фильма • Гарри Поттер',
    image: './assets/quiz/q4-harry-potter.jpg',
    emoji: '⚡ 🧙‍♂️ 🎁 🏰',
    question: 'Что Гарри Поттер получил в подарок на своё первое Рождество в Хогвартсе?',
    options: ['Мантию-невидимку', 'Карту Мародёров', 'Метлу «Молния»'],
    correct: 0,
    note: 'Верно! Мантию-невидимку, которая принадлежала его отцу ⚡',
  },
  {
    category: '🎵 Новогодний хит • Last Christmas',
    image: './assets/quiz/q5-last-christmas.jpg',
    emoji: '💔 🎄 🎧 ❄️',
    question: 'Какая группа исполняет легендарный хит «Last Christmas»?',
    options: ['ABBA', 'Wham!', 'Queen'],
    correct: 1,
    note: 'Точно! Wham! (Джордж Майкл) — трек, без которого декабрь не считается 🎵',
  },
  {
    category: '🎬 Кадр из фильма • Один дома 2',
    image: './assets/quiz/q6-home-alone-2.jpg',
    emoji: '✈️ 🗽 🏨 🐦',
    question: 'В каком городе случайно оказался Кевин во второй части «Один дома»?',
    options: ['Чикаго', 'Нью-Йорк', 'Лондон'],
    correct: 1,
    note: 'Да! Нью-Йорк, отель «Плаза» и легендарное камео 🗽',
  },
  {
    category: '🎧 Музыкальный раунд • Угадай трек',
    audio: './assets/quiz/track-1.mp3',
    audioStart: 0,
    audioDuration: 7,
    emoji: '🎵 🎧 🔥',
    question: 'Послушайте отрывок! Что это за трек?',
    options: ['Frank Sinatra — «Let It Snow!»', 'ABBA — «Happy New Year»', 'Bobby Helms — «Jingle Bell Rock»'],
    correct: 0,
    note: 'Красавцы! Зал угадал трек с первых секунд! 🎧🔥',
  },
  {
    category: '🎬 Кадр из мультфильма • Ледниковый период',
    image: './assets/quiz/q9-ice-age.jpg',
    emoji: '🐿️ 🌰 🧊 🌍',
    question: 'За чем белка Скрат гонялась все части «Ледникового периода» (и расколола континенты)?',
    options: ['За жёлудем', 'За шишкой', 'За мандарином'],
    correct: 0,
    note: 'Верно! Один жёлудь — и весь континент пополам 🌰',
  },
  {
    category: '🥤 Реклама, которую знают все',
    image: './assets/quiz/q10-cocacola.jpg',
    emoji: '🚛 ✨ 🎅 🥤',
    question: 'После какой фразы из рекламы сразу появляется новогоднее настроение?',
    options: ['Праздник к нам приходит!', 'Не тормози — сникерсни!', 'Just Do It!'],
    correct: 0,
    note: 'Красные грузовики с лампочками и «Праздник к нам приходит!» — легендарно 🚛✨',
  },
];

// Слайд 6: Барабан предсказаний
const ROULETTE_DATA = {
  students: {
    label: '🎓 Предсказание для студента на 2027 год',
    items: [
      '🎯 На ближайшем экзамене тебе попадётся самый лёгкий билет из всей стопки!',
      '💸 В 2027 году жди приятный финансовый бонус или повышенную стипендию!',
      '⚡ Суперспособность года: успевать сдавать работы вовремя и на «отлично»!',
      '😴 Магия 2027-го: ты наконец начнёшь высыпаться даже перед первой парой!',
      '🍀 Зелёный свет на светофорах, свободное место в автобусе и добрый препод на зачёте!',
      '🚀 В новом году у тебя появится крутая идея или хобби, которым будешь гордиться!',
      '🍊 В эту зиму сбудется главное желание, которое ты загадаешь под бой курантов!',
    ],
  },
  teachers: {
    label: '👩‍🏫 Предсказание для преподавателя на 2027 год',
    items: [
      '🌟 В 2027 году все группы будут сдавать работы вовремя и без напоминаний!',
      '💐 Вас ждёт год благодарных студентов, лёгких проверок и море тёплых слов!',
      '☕ Меньше бумажной волокиты, больше спокойных вечеров и времени на отдых!',
      '🏆 Ваша группа или ваши ученики принесут колледжу громкую победу в новом году!',
      '✈️ В 2027-м обязательно случится отличный отпуск и яркое путешествие!',
      '🎁 Неожиданный приятный сюрприз и достойная премия уже спешат в новом году!',
      '✨ Группа 1АС1 в 2027 году будет радовать вас своими оценками и поведением!',
    ],
  },
};

// =======================================================
//  1. НАСТРОЙКИ ВЕДУЩЕГО
// =======================================================
const DEFAULT_SETTINGS = {
  noiseEnabled: true,
  noiseSensitivity: 3,
  soundEnabled: true,
  musicVolume: 25,
  beatFireworks: true,
  snowEnabled: true,
  cleanUi: false,
};

function loadSettings() {
  try {
    return { ...DEFAULT_SETTINGS, ...JSON.parse(localStorage.getItem('1as1_ny2027_settings_v3') || '{}') };
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}

const settings = loadSettings();

function saveSettings() {
  try {
    localStorage.setItem('1as1_ny2027_settings_v3', JSON.stringify(settings));
  } catch {
    // ignore private mode
  }
}

// =======================================================
//  2. ФОНОВАЯ МУЗЫКА (LAST CHRISTMAS) + ЗВУКОВЫЕ ЭФФЕКТЫ
// =======================================================
const bgMusic = document.getElementById('bg-music');
const btnMusic = document.getElementById('btn-music');
let musicPlaying = false;

bgMusic.volume = settings.musicVolume / 100;

function updateMusicBtn() {
  btnMusic.innerHTML = `${musicPlaying ? '🎵 Играет' : '🎵 Музыка'} <kbd>B</kbd>`;
  btnMusic.classList.toggle('music-on', musicPlaying);
}

async function toggleMusic() {
  if (musicPlaying) {
    bgMusic.pause();
    musicPlaying = false;
    updateMusicBtn();
    return;
  }

  try {
    bgMusic.volume = settings.musicVolume / 100;
    await bgMusic.play();
    musicPlaying = true;
    updateMusicBtn();
  } catch {
    alert(
      'Не найден файл музыки!\n\nПоложи MP3-файл песни Last Christmas по пути:\nassets/music/last-christmas.mp3\n\nи нажми кнопку 🎵 (или клавишу B) ещё раз!'
    );
  }
}

btnMusic.addEventListener('click', toggleMusic);

const SFX = (() => {
  let ctx = null;

  function getCtx() {
    if (!settings.soundEnabled) return null;
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }

  function tone(freq, startOffset, duration, type = 'triangle', gainVal = 0.16) {
    const c = getCtx();
    if (!c) return;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, c.currentTime + startOffset);
    g.gain.setValueAtTime(0.001, c.currentTime + startOffset);
    g.gain.exponentialRampToValueAtTime(gainVal, c.currentTime + startOffset + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + startOffset + duration);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(c.currentTime + startOffset);
    osc.stop(c.currentTime + startOffset + duration + 0.02);
  }

  return {
    tick() {
      tone(720, 0, 0.045, 'square', 0.06);
    },
    correct() {
      tone(523.25, 0, 0.16, 'triangle', 0.18);
      tone(659.25, 0.1, 0.18, 'triangle', 0.18);
      tone(783.99, 0.2, 0.34, 'triangle', 0.22);
    },
    wrong() {
      tone(220, 0, 0.16, 'sawtooth', 0.1);
      tone(175, 0.14, 0.24, 'sawtooth', 0.1);
    },
    launch() {
      tone(392, 0, 0.12, 'triangle', 0.16);
      tone(523.25, 0.14, 0.14, 'triangle', 0.18);
      tone(659.25, 0.28, 0.16, 'triangle', 0.2);
      tone(1046.5, 0.42, 0.45, 'sine', 0.24);
    },
    cinemaPulse(freq = 220) {
      tone(freq, 0, 0.9, 'sine', 0.12);
      tone(freq * 1.5, 0.08, 0.8, 'triangle', 0.07);
    },
    firework() {
      const c = getCtx();
      if (!c) return;
      const dur = 0.32;
      const buffer = c.createBuffer(1, c.sampleRate * dur, c.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (c.sampleRate * 0.09));
      }
      const src = c.createBufferSource();
      src.buffer = buffer;
      const filter = c.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1100;
      const g = c.createGain();
      g.gain.value = 0.22;
      src.connect(filter);
      filter.connect(g);
      g.connect(c.destination);
      src.start();
    },
    applause() {
      const c = getCtx();
      if (!c) return;
      const dur = 3.1;
      const length = Math.floor(c.sampleRate * dur);
      const buffer = c.createBuffer(2, length, c.sampleRate);

      for (let ch = 0; ch < 2; ch++) {
        const data = buffer.getChannelData(ch);
        for (let i = 0; i < length; i++) {
          const t = i / c.sampleRate;
          const env = Math.sin(Math.min(1, t / 0.35) * (Math.PI / 2)) * Math.exp(-Math.max(0, t - 1.4) * 1.15);
          const clapMod = 0.55 + 0.45 * Math.sin(t * 28 + ch * 1.7) * Math.cos(t * 17);
          data[i] = (Math.random() * 2 - 1) * env * clapMod * 0.65;
        }
        for (let k = 0; k < 46; k++) {
          const offset = Math.floor(Math.random() * 2.4 * c.sampleRate);
          const amp = 0.35 + Math.random() * 0.45;
          for (let j = 0; j < 650 && offset + j < length; j++) {
            data[offset + j] += (Math.random() * 2 - 1) * amp * Math.exp(-j / 140);
          }
        }
      }

      const src = c.createBufferSource();
      src.buffer = buffer;

      const filter = c.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1450;
      filter.Q.value = 0.85;

      const gain = c.createGain();
      gain.gain.value = 0.45;

      src.connect(filter);
      filter.connect(gain);
      gain.connect(c.destination);
      src.start();
    },
  };
})();

// =======================================================
//  3. ЭФФЕКТЫ АПЛОДИСМЕНТОВ (ФОНТАН + ПУЛЬС РАМКИ + ЗВУК)
// =======================================================
const applauseFrame = document.getElementById('applause-frame');
const applauseFountain = document.getElementById('applause-fountain');
let applauseTimeout = null;

function triggerApplauseEffect(withFireworks = true) {
  SFX.applause();
  applauseFrame.classList.add('active');
  clearTimeout(applauseTimeout);
  applauseTimeout = setTimeout(() => {
    applauseFrame.classList.remove('active');
  }, 3200);

  const emojis = ['👏', '🔥', '🎉', '✨', '❄️', '👏', '🎉'];
  const count = isMobile() ? 16 : 30;

  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const el = document.createElement('span');
      el.className = 'clap-particle';
      el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
      el.style.left = `${4 + Math.random() * 92}%`;
      el.style.setProperty('--size', `${(isMobile() ? 1.6 : 2.1) + Math.random() * 1.4}rem`);
      el.style.setProperty('--dur', `${1.7 + Math.random() * 1.3}s`);
      el.style.setProperty('--drift', `${(Math.random() - 0.5) * 160}px`);
      el.style.setProperty('--rot', `${(Math.random() - 0.5) * 60}deg`);
      applauseFountain.appendChild(el);
      setTimeout(() => el.remove(), 3200);
    }, i * 75);
  }

  if (withFireworks) launchFireworksShow(4);
}

// =======================================================
//  4. ДЕТЕКТ МОБИЛЬНЫХ + СТАРТОВЫЙ SLIDE ИЗ QR (?slide=...)
// =======================================================
const isMobile = () => window.innerWidth <= 680;
const INITIAL_SLIDE_ID = (() => {
  const param = new URLSearchParams(window.location.search).get('slide') || window.location.hash.replace(/^#/, '');
  return param && document.querySelector(`.slide[data-slide-id="${param}"]`) ? param : null;
})();

// =======================================================
//  5. НАВИГАЦИЯ ПО СЦЕНАМ
// =======================================================
const allSlides = Array.from(document.querySelectorAll('.slide'));
const dotsContainer = document.getElementById('slide-dots');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');

let activeSlides = [];
let currentSlideIndex = 0;

function getCurrentSlideId() {
  return activeSlides[currentSlideIndex]?.dataset.slideId || 'hero';
}

function refreshActiveSlides(keepCurrentId = null) {
  const currentId = keepCurrentId || getCurrentSlideId();

  allSlides.forEach((s) => {
    const hide = s.dataset.slideId === 'noise' && !settings.noiseEnabled;
    s.classList.toggle('is-hidden-slide', hide);
    if (hide) s.classList.remove('active', 'prev-out');
  });

  activeSlides = allSlides.filter((s) => !s.classList.contains('is-hidden-slide'));
  const foundIdx = activeSlides.findIndex((s) => s.dataset.slideId === currentId);
  currentSlideIndex = foundIdx >= 0 ? foundIdx : Math.min(currentSlideIndex, activeSlides.length - 1);

  renderDots();
  applySlideClasses();
}

function renderDots() {
  dotsContainer.innerHTML = activeSlides
    .map(
      (_, i) =>
        `<button type="button" class="dot ${i === currentSlideIndex ? 'active' : ''}" data-go="${i}" aria-label="Сцена ${i + 1}"></button>`
    )
    .join('');
}

dotsContainer.addEventListener('click', (e) => {
  const dot = e.target.closest('[data-go]');
  if (dot) goToSlide(Number(dot.dataset.go));
});

function applySlideClasses() {
  activeSlides.forEach((s, i) => {
    s.classList.remove('active', 'prev-out');
    if (i === currentSlideIndex) s.classList.add('active');
    else if (i < currentSlideIndex) s.classList.add('prev-out');
  });

  dotsContainer.querySelectorAll('.dot').forEach((d, i) => {
    d.classList.toggle('active', i === currentSlideIndex);
  });

  btnPrev.disabled = currentSlideIndex === 0;
  btnNext.textContent = currentSlideIndex === activeSlides.length - 1 ? 'В начало ↺' : 'Далее →';

  if (getCurrentSlideId() !== 'noise') stopMic();
  if (getCurrentSlideId() !== 'quiz') {
    stopQuizTimer();
    stopQuizAudio();
  }
  closeLightbox();
}

const slideTransitionVeil = document.getElementById('slide-transition-veil');

function triggerSlideVeil() {
  if (!slideTransitionVeil) return;
  slideTransitionVeil.classList.remove('pulse');
  void slideTransitionVeil.offsetWidth;
  slideTransitionVeil.classList.add('pulse');
}

function goToSlide(index) {
  const clamped = Math.max(0, Math.min(activeSlides.length - 1, index));
  if (clamped === currentSlideIndex) return;
  const prevId = getCurrentSlideId();
  currentSlideIndex = clamped;
  applySlideClasses();

  if (typeof glideForestCameraTo === 'function') {
    glideForestCameraTo(clamped);
  }

  const nextId = getCurrentSlideId();
  if (!isIntroVisible() && nextId !== 'outro' && (nextId !== 'collage' || prevId === 'collage')) {
    triggerSlideVeil();
  }

  if (prevId === 'collage' && nextId !== 'collage' && typeof exitCollageSeamless === 'function') {
    exitCollageSeamless();
  } else if (prevId === 'collage' && nextId !== 'collage' && typeof stopCollageShow === 'function') {
    stopCollageShow();
  }
  if (nextId === 'collage' && typeof runCollageShow === 'function') {
    runCollageShow();
  }

  if (prevId === 'outro' && nextId !== 'outro' && typeof stopOutroCinema === 'function') {
    stopOutroCinema();
  }
  if (nextId === 'outro' && typeof runOutroCinema === 'function') {
    setTimeout(() => {
      if (getCurrentSlideId() === 'outro') runOutroCinema();
    }, 180);
  }
}

btnPrev.addEventListener('click', () => goToSlide(currentSlideIndex - 1));
btnNext.addEventListener('click', () => {
  if (currentSlideIndex === activeSlides.length - 1) goToSlide(0);
  else goToSlide(currentSlideIndex + 1);
});

// Кинематографичная анимация входа «ПОГНАЛИ!»
const launchOverlay = document.getElementById('launch-overlay');
const launchWord = document.getElementById('launch-word');
let isLaunching = false;

function runLaunchAnimation() {
  if (isLaunching) return;
  isLaunching = true;

  // Если файл Last Christmas уже лежит в assets/music/, мягко включаем музыку на старте
  if (!musicPlaying) {
    bgMusic.volume = settings.musicVolume / 100;
    bgMusic
      .play()
      .then(() => {
        musicPlaying = true;
        updateMusicBtn();
      })
      .catch(() => {});
  }

  SFX.launch();
  launchOverlay.classList.remove('exit');
  launchOverlay.classList.add('active');

  const steps = ['1АС1', '2027', 'ПОГНАЛИ!'];
  steps.forEach((word, i) => {
    setTimeout(() => {
      launchWord.classList.remove('slam');
      void launchWord.offsetWidth;
      launchWord.textContent = word;
      launchWord.classList.add('slam');
      if (i === steps.length - 1) {
        launchFireworksShow(4);
      }
    }, i * 320);
  });

  setTimeout(() => {
    goToSlide(1);
    launchOverlay.classList.add('exit');
  }, 1150);

  setTimeout(() => {
    launchOverlay.classList.remove('active', 'exit');
    isLaunching = false;
  }, 1700);
}

document.getElementById('start-show-btn').addEventListener('click', runLaunchAnimation);

// =======================================================
//  5.5. АТМОСФЕРНОЕ ЗИМНЕЕ ИНТРО (0–7.5 СЕК)
//  0–1с: Чёрный экран → силуэт зимнего леса и падающий снег
//  1–3с: Первые золотистые огоньки вдалеке + гирлянды на ёлках
//  3–5с: Большая наряженная ёлка в центре + звезда + золотое свечение
//  5–7с: Приветствие «С Новым годом! от 1АС1» → плавный вход на сайт
// =======================================================
const cinemaIntro = document.getElementById('cinema-intro');
const cinemaStandby = document.getElementById('cinema-standby');
const winterGreeting = document.getElementById('winter-greeting');
const winterCanvas = document.getElementById('winter-canvas');
const wCtx = winterCanvas.getContext('2d');

let wW = 0;
let wH = 0;
let winterRaf = null;
let introRunning = false;
let introStartTime = 0;
let introTimers = [];
let greetingShown = false;

let corridorTrees = [];
let distantLights = [];
let nightStars = [];
let introFlakes = [];
let mainTreeOrnaments = [];
let treeDissolveDust = [];
let treeDissolveTriggered = false;
let starBurstRing = { active: false, r: 0, alpha: 0 };

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - clamp01(t), 3);
}

function easeInOutSine(t) {
  return -(Math.cos(Math.PI * clamp01(t)) - 1) / 2;
}

function initWinterScene() {
  wW = winterCanvas.width = window.innerWidth;
  wH = winterCanvas.height = window.innerHeight;

  // Тихие мерцающие звёзды в высоком ночном небе
  nightStars = Array.from({ length: isMobile() ? 35 : 75 }, () => ({
    x: Math.random() * wW,
    y: Math.random() * wH * 0.58,
    r: 0.6 + Math.random() * 1.4,
    phase: Math.random() * Math.PI * 2,
  }));

  // Единый 3D-коридор елей: деревья рождаются из тумана вдали и плавно пролетают мимо камеры!
  // Никакого статичного «забора» на фоне — только настоящая глубина перспективы.
  corridorTrees = [];
  const corridorCount = isMobile() ? 20 : 34;
  for (let i = 0; i < corridorCount; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    // Оставляем чистую центральную просеку, чтобы главная ёлка идеально стояла в конце тропы
    const laneOffset = 0.25 + Math.random() * 0.58;
    const bulbs = Array.from({ length: 6 }, (_, b) => ({
      rx: (Math.random() - 0.5) * 0.48,
      ry: 0.24 + (b / 6) * 0.64,
      phase: Math.random() * Math.PI * 2,
      color: b % 2 === 0 ? '#ffd166' : '#fff0c2',
    }));
    corridorTrees.push({
      side,
      laneOffset,
      z: (i / corridorCount) * 1250 + 90,
      heightFactor: 0.44 + Math.random() * 0.22,
      bulbs,
    });
  }

  // Тёплые далёкие огоньки в тумане у горизонта
  distantLights = Array.from({ length: isMobile() ? 18 : 34 }, () => ({
    x: Math.random() * wW,
    y: wH * (0.68 + Math.random() * 0.14),
    r: 1.4 + Math.random() * 2.0,
    phase: Math.random() * Math.PI * 2,
    delay: 0.7 + Math.random() * 1.1,
  }));

  // 3D-снег, летящий сквозь перспективу
  introFlakes = Array.from({ length: isMobile() ? 85 : 190 }, () => ({
    x: (Math.random() - 0.5) * wW * 1.6,
    y: (Math.random() - 0.5) * wH * 1.4,
    z: Math.random() * 900 + 40,
    pz: 900,
    size: 1.1 + Math.random() * 2.1,
  }));

  // Игрушки и огни на главной центральной ёлке
  mainTreeOrnaments = [];
  const mainH = Math.min(wH * 0.58, 480);
  const mainW = mainH * 0.62;
  const rows = 6;
  const colors = ['#ffd166', '#ff4d6d', '#ffe8a3', '#38e49c', '#ffd166', '#60a5fa'];
  for (let r = 1; r <= rows; r++) {
    const frac = r / (rows + 0.5);
    const itemsInRow = r + 1;
    for (let k = 0; k < itemsInRow; k++) {
      const span = frac * mainW * 0.4;
      const dx = itemsInRow === 1 ? 0 : -span + (k / (itemsInRow - 1)) * span * 2;
      mainTreeOrnaments.push({
        dx: dx + (Math.random() - 0.5) * 8,
        dy: -mainH * (1 - frac) + 12,
        r: 3.4 + Math.random() * 2.4,
        color: colors[(r + k) % colors.length],
        phase: Math.random() * Math.PI * 2,
        delay: 2.8 + (1 - frac) * 0.85,
      });
    }
  }
}

// Более эстетичный силуэт ели с мягкими изогнутыми ветвями (не плоские треугольники!)
function drawPineSilhouette(ctx, x, baseY, w, h, fillStyle) {
  ctx.fillStyle = fillStyle;
  const tiers = 5;
  for (let t = 0; t < tiers; t++) {
    const frac = t / (tiers - 1);
    const topY = baseY - h + t * (h * 0.18);
    const botY = Math.min(baseY, baseY - h + (t + 1.55) * (h * 0.2));
    const tierW = w * (0.28 + frac * 0.72);
    const droop = (botY - topY) * 0.14;

    ctx.beginPath();
    ctx.moveTo(x, topY);
    ctx.quadraticCurveTo(x - tierW * 0.24, (topY + botY) * 0.54, x - tierW / 2, botY - droop);
    ctx.quadraticCurveTo(x, botY + droop * 1.15, x + tierW / 2, botY - droop);
    ctx.quadraticCurveTo(x + tierW * 0.24, (topY + botY) * 0.54, x, topY);
    ctx.closePath();
    ctx.fill();
  }
}

function spawnTreeDissolveDust() {
  treeDissolveDust = [];
  const cx = wW / 2;
  const mainH = Math.min(wH * 0.58, 480);
  const mainW = mainH * 0.62;
  const baseY = wH * 0.92;
  const count = isMobile() ? 65 : 135;
  for (let i = 0; i < count; i++) {
    const frac = Math.random();
    const halfW = frac * mainW * 0.46;
    treeDissolveDust.push({
      x: cx + (Math.random() - 0.5) * 2 * halfW,
      y: baseY - 14 - mainH * (1 - frac),
      vx: (Math.random() - 0.5) * 4.2,
      vy: -1.6 - Math.random() * 3.6,
      r: 1.5 + Math.random() * 3.0,
      alpha: 1,
      color: Math.random() > 0.25 ? '#ffd166' : '#ffffff',
    });
  }
}

function drawStar(ctx, cx, cy, outerR, innerR, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  // Мягкое золотое свечение вокруг звезды
  const glow = ctx.createRadialGradient(cx, cy, 2, cx, cy, outerR * 5.2);
  glow.addColorStop(0, 'rgba(255, 245, 200, 0.95)');
  glow.addColorStop(0.3, 'rgba(255, 209, 102, 0.45)');
  glow.addColorStop(1, 'transparent');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(cx, cy, outerR * 5.2, 0, Math.PI * 2);
  ctx.fill();

  // Сама звезда
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const px = cx + Math.cos(a) * r;
    const py = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = '#fff3c4';
  ctx.fill();
  ctx.restore();
}

function renderWinterIntro(ts) {
  if (!isIntroVisible()) {
    winterRaf = null;
    return;
  }

  const elapsedSec = introRunning ? (ts - introStartTime) / 1000 : 0;
  const tNow = ts * 0.003;

  // Скорость быстрого полёта камеры сквозь лес (0..3.6с — быстрый пролёт, затем плавное торможение у главной ёлки!)
  let flightSpeed = 1.5;
  if (introRunning) {
    if (elapsedSec < 3.4) {
      flightSpeed = 8 + Math.sin(clamp01(elapsedSec / 3.4) * Math.PI) * 20;
    } else {
      flightSpeed = Math.max(0.8, 8 * (1 - easeOutCubic((elapsedSec - 3.4) / 1.4)));
    }
  }

  const skyMatch = introRunning ? easeInOutSine((elapsedSec - 5.2) / 2.0) : 0;
  const skyFade = introRunning ? easeOutCubic(elapsedSec / 1.1) : 0.14;

  // Небо плавно перетекает из чёрного в цвет 1-го слайда
  const topR = Math.round(2 + skyFade * 8 + skyMatch * 3);
  const topG = Math.round(3 + skyFade * 14 + skyMatch * 5);
  const topB = Math.round(7 + skyFade * 28 + skyMatch * 13);
  const botR = Math.round(2 + skyFade * 11 + skyMatch * 10);
  const botG = Math.round(3 + skyFade * 14 - skyMatch * 3);
  const botB = Math.round(7 + skyFade * 24 + skyMatch * 5);

  const skyGrad = wCtx.createLinearGradient(0, 0, 0, wH);
  skyGrad.addColorStop(0, `rgb(${topR}, ${topG}, ${topB})`);
  skyGrad.addColorStop(1, `rgb(${botR}, ${botG}, ${botB})`);
  wCtx.fillStyle = skyGrad;
  wCtx.fillRect(0, 0, wW, wH);

  // Живое маневрирование камеры при полёте
  const camWeaveX = introRunning ? Math.sin(elapsedSec * 1.9) * 28 * (1 - easeOutCubic((elapsedSec - 3.2) / 1.5)) : 0;
  const camWeaveY = introRunning ? Math.cos(elapsedSec * 2.8) * 8 * (1 - easeOutCubic((elapsedSec - 3.2) / 1.5)) : 0;

  // Тихие звёзды в чистом ночном небе (вместо жёстких полос!)
  if (skyFade > 0.05) {
    wCtx.save();
    for (const st of nightStars) {
      const tw = 0.45 + 0.55 * Math.sin(tNow * 1.4 + st.phase);
      wCtx.fillStyle = `rgba(235, 244, 255, ${skyFade * tw * 0.55 * (1 - skyMatch * 0.4)})`;
      wCtx.beginPath();
      wCtx.arc(st.x + camWeaveX * 0.1, st.y, st.r, 0, Math.PI * 2);
      wCtx.fill();
    }
    wCtx.restore();
  }

  // «Бам — убираем ёлку» на 5.35 секунде
  const treeVanish = introRunning ? easeOutCubic((elapsedSec - 5.35) / 0.7) : 0;
  const treeKeep = 1 - treeVanish;

  if (introRunning && elapsedSec >= 5.35 && !treeDissolveTriggered) {
    treeDissolveTriggered = true;
    spawnTreeDissolveDust();
  }

  // Мягкое лунно-золотое свечение на горизонте и за главной ёлкой
  const horizonY = wH * 0.84 + camWeaveY * 0.35;
  const mistAlpha = (introRunning ? easeOutCubic(elapsedSec / 1.2) : 0.18) * (1 - skyMatch * 0.75);
  if (mistAlpha > 0.01) {
    const cx = wW / 2 + camWeaveX * 0.2;
    const auraBoost = introRunning ? easeOutCubic((elapsedSec - 2.6) / 1.5) : 0;
    const mistGrad = wCtx.createRadialGradient(cx, horizonY - 40, 15, cx, horizonY - 40, Math.max(wW, wH) * 0.58);
    mistGrad.addColorStop(0, `rgba(255, 212, 118, ${(0.08 + auraBoost * 0.24) * mistAlpha})`);
    mistGrad.addColorStop(0.45, `rgba(62, 108, 190, ${(0.14 + auraBoost * 0.04) * mistAlpha})`);
    mistGrad.addColorStop(1, 'transparent');
    wCtx.fillStyle = mistGrad;
    wCtx.fillRect(0, 0, wW, wH);
  }

  // Мягкие силуэты далёких снежных холмов + туманная дымка (без «забора» из деревьев!)
  const hillsAlpha = (introRunning ? easeOutCubic(elapsedSec / 1.1) : 0.2) * (1 - skyMatch * 0.92);
  if (hillsAlpha > 0.01) {
    wCtx.save();
    wCtx.globalAlpha = hillsAlpha;
    // Дальний холм
    wCtx.fillStyle = '#0a1428';
    wCtx.beginPath();
    wCtx.moveTo(0, horizonY - 22);
    wCtx.bezierCurveTo(wW * 0.28, horizonY - 78, wW * 0.62, horizonY - 10, wW, horizonY - 56);
    wCtx.lineTo(wW, wH);
    wCtx.lineTo(0, wH);
    wCtx.closePath();
    wCtx.fill();

    // Ближний снежный склон с мягким градиентом
    const groundGrad = wCtx.createLinearGradient(0, horizonY - 12, 0, wH);
    groundGrad.addColorStop(0, '#0c182f');
    groundGrad.addColorStop(1, '#050a16');
    wCtx.fillStyle = groundGrad;
    wCtx.beginPath();
    wCtx.moveTo(0, horizonY);
    wCtx.quadraticCurveTo(wW * 0.5, horizonY - 24, wW, horizonY + 4);
    wCtx.lineTo(wW, wH);
    wCtx.lineTo(0, wH);
    wCtx.closePath();
    wCtx.fill();
    wCtx.restore();
  }

  // Далёкие золотистые огоньки в тумане (загораются на 0.7–2.0 сек)
  if (introRunning && elapsedSec > 0.6 && skyMatch < 0.95) {
    wCtx.save();
    for (const l of distantLights) {
      const a = easeOutCubic((elapsedSec - l.delay) / 0.8) * (1 - skyMatch);
      if (a <= 0) continue;
      const tw = 0.6 + 0.4 * Math.sin(tNow * 3 + l.phase);
      const gx = l.x + camWeaveX * 0.25;
      const gy = l.y + camWeaveY * 0.25;
      const gr = wCtx.createRadialGradient(gx, gy, 0.5, gx, gy, l.r * 5.2);
      gr.addColorStop(0, `rgba(255, 224, 130, ${a * tw * 0.9})`);
      gr.addColorStop(1, 'transparent');
      wCtx.fillStyle = gr;
      wCtx.beginPath();
      wCtx.arc(gx, gy, l.r * 5.2, 0, Math.PI * 2);
      wCtx.fill();
    }
    wCtx.restore();
  }

  // ЕДИНАЯ 3D-СЦЕНА: вычисляем Z-глубину главной ёлки и сортируем её ВМЕСТЕ с боковыми деревьями!
  // Тогда главная ёлка органично вырастает в конце просеки, а ближние деревья летят строго ПЕРЕД ней!
  const mainTreeActive = introRunning && elapsedSec > 2.25 && treeKeep > 0.01;
  const mainTreeZoom = mainTreeActive ? easeOutCubic((elapsedSec - 2.25) / 1.45) : 0;
  const mainTreeZ = 1050 - mainTreeZoom * 630; // плавно подлетает из глубины к центру поляны (420)

  const corridorAlpha = (introRunning ? easeOutCubic(elapsedSec / 0.8) : 0.22) * (1 - easeOutCubic((elapsedSec - 3.7) / 1.3));
  const focal = 420;

  // Обновляем Z у коридорных елей
  if (corridorAlpha > 0.01) {
    for (const ct of corridorTrees) {
      if (introRunning) {
        ct.z -= flightSpeed;
        if (ct.z < 35 && elapsedSec < 2.85) {
          ct.z = 1180 + Math.random() * 140;
        }
      }
    }
  }

  // Строим единый список объектов по глубине (от дальних к ближним)
  const renderQueue = [];
  if (corridorAlpha > 0.01) {
    for (const ct of corridorTrees) {
      if (ct.z >= 30 && ct.z <= 1220) {
        renderQueue.push({ type: 'corridor', z: ct.z, data: ct });
      }
    }
  }
  if (mainTreeActive) {
    renderQueue.push({ type: 'main', z: mainTreeZ });
  }
  renderQueue.sort((a, b) => b.z - a.z);

  for (const item of renderQueue) {
    if (item.type === 'corridor') {
      const ct = item.data;
      const scale = focal / ct.z;
      const projX = wW / 2 + ct.side * (wW * ct.laneOffset * scale * 1.12) + camWeaveX * Math.min(2, scale);
      const baseY = horizonY + 12 + scale * 92;
      const h = wH * ct.heightFactor * scale;
      const w = h * 0.48;

      const depth = clamp01(1 - ct.z / 1200);
      // Плавное появление из далёкого тумана и мягкий уход за края экрана
      const alpha = corridorAlpha * clamp01((1200 - ct.z) / 320) * clamp01((ct.z - 30) / 95);
      if (alpha <= 0.01) continue;

      wCtx.save();
      wCtx.globalAlpha = alpha;
      // Атмосферная перспектива: дальние ели растворяются в сине-туманном оттенке, ближние — глубокий хвойный силуэт
      const rCol = Math.round(13 - depth * 8);
      const gCol = Math.round(25 - depth * 12);
      const bCol = Math.round(46 - depth * 22);
      drawPineSilhouette(wCtx, projX, baseY, w, h, `rgb(${rCol}, ${gCol}, ${bCol})`);

      if (introRunning && elapsedSec > 0.95) {
        const gAlpha = easeOutCubic((elapsedSec - 0.95) / 0.9);
        for (const b of ct.bulbs) {
          const bx = projX + b.rx * w * b.ry;
          const by = baseY - h * (1 - b.ry);
          const br = Math.max(1.3, 2.7 * scale);
          const tw = 0.65 + 0.35 * Math.sin(tNow * 4 + b.phase);
          wCtx.globalAlpha = alpha * gAlpha * tw;
          wCtx.fillStyle = b.color;
          wCtx.beginPath();
          wCtx.arc(bx, by, br, 0, Math.PI * 2);
          wCtx.fill();
        }
      }
      wCtx.restore();
    } else if (item.type === 'main') {
      const scaleAnim = (0.4 + mainTreeZoom * 0.62) * (1 + treeVanish * 0.16);
      const mainH = Math.min(wH * 0.58, 480) * scaleAnim;
      const mainW = mainH * 0.62;
      const baseY = wH * 0.92 + camWeaveY * 0.35;
      const cx = wW / 2 + camWeaveX * 0.35;

      wCtx.save();
      wCtx.globalAlpha = clamp01(mainTreeZoom * 1.35) * treeKeep;

      wCtx.fillStyle = '#2d1c12';
      wCtx.fillRect(cx - mainW * 0.06, baseY - 26 * scaleAnim, mainW * 0.12, 32 * scaleAnim);

      const pineGrad = wCtx.createLinearGradient(cx, baseY - mainH, cx, baseY);
      pineGrad.addColorStop(0, '#1c7550');
      pineGrad.addColorStop(1, '#072419');
      drawPineSilhouette(wCtx, cx, baseY - 12 * scaleAnim, mainW, mainH, pineGrad);

      const garlandAlpha = easeOutCubic((elapsedSec - 2.9) / 0.8);
      if (garlandAlpha > 0) {
        wCtx.strokeStyle = `rgba(255, 218, 120, ${0.58 * garlandAlpha})`;
        wCtx.lineWidth = 2;
        wCtx.setLineDash([4, 7]);
        [0.32, 0.55, 0.78].forEach((f) => {
          const y = baseY - 12 * scaleAnim - mainH * (1 - f);
          const halfW = f * mainW * 0.36;
          wCtx.beginPath();
          wCtx.moveTo(cx - halfW, y - 6);
          wCtx.quadraticCurveTo(cx, y + 18 * scaleAnim, cx + halfW, y - 6);
          wCtx.stroke();
        });
        wCtx.setLineDash([]);
      }

      for (const o of mainTreeOrnaments) {
        const oa = easeOutCubic((elapsedSec - o.delay) / 0.45) * treeKeep;
        if (oa <= 0) continue;
        const tw = 0.72 + 0.28 * Math.sin(tNow * 3.5 + o.phase);
        const ox = cx + o.dx * scaleAnim;
        const oy = baseY - 12 * scaleAnim + o.dy * scaleAnim;

        const glow = wCtx.createRadialGradient(ox, oy, 1, ox, oy, o.r * 3.8 * scaleAnim);
        glow.addColorStop(0, o.color);
        glow.addColorStop(1, 'transparent');
        wCtx.globalAlpha = oa * tw * 0.8;
        wCtx.fillStyle = glow;
        wCtx.beginPath();
        wCtx.arc(ox, oy, o.r * 3.8 * scaleAnim, 0, Math.PI * 2);
        wCtx.fill();

        wCtx.globalAlpha = oa;
        wCtx.fillStyle = o.color;
        wCtx.beginPath();
        wCtx.arc(ox, oy, o.r * scaleAnim, 0, Math.PI * 2);
        wCtx.fill();
      }

      const starAlpha = easeOutCubic((elapsedSec - 3.65) / 0.65) * treeKeep;
      if (starAlpha > 0) {
        if (!starBurstRing.active && elapsedSec >= 3.65) {
          starBurstRing = { active: true, r: 14, alpha: 0.85 };
        }
        const starPulse = 1 + 0.1 * Math.sin(tNow * 4);
        drawStar(wCtx, cx, baseY - 14 * scaleAnim - mainH, 17 * starPulse * scaleAnim, 7.5 * starPulse * scaleAnim, starAlpha);
      }
      wCtx.restore();
    }
  }

  // Золотая волна от зажжённой звезды
  if (starBurstRing.active && starBurstRing.alpha > 0.01) {
    starBurstRing.r += 14;
    starBurstRing.alpha *= 0.94;
    wCtx.save();
    wCtx.globalAlpha = starBurstRing.alpha;
    wCtx.strokeStyle = '#ffd166';
    wCtx.lineWidth = 2.5;
    wCtx.beginPath();
    wCtx.arc(wW / 2, wH * 0.34, starBurstRing.r, 0, Math.PI * 2);
    wCtx.stroke();
    wCtx.restore();
  }

  // Золотая звёздная пыль от исчезнувшей ёлки
  if (treeDissolveDust.length > 0) {
    wCtx.save();
    for (let i = treeDissolveDust.length - 1; i >= 0; i--) {
      const p = treeDissolveDust[i];
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= 0.016;
      if (p.alpha <= 0) {
        treeDissolveDust.splice(i, 1);
        continue;
      }
      wCtx.globalAlpha = p.alpha;
      wCtx.fillStyle = p.color;
      wCtx.beginPath();
      wCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      wCtx.fill();
    }
    wCtx.restore();
  }

  // 3D-СНЕГ ЛЕТИТ ПРЯМО НА КАМЕРУ (с ощущением высокой скорости!)
  const snowAlpha = introRunning ? easeOutCubic(elapsedSec / 0.8) : 0.45;
  const snowFocal = 480;
  wCtx.save();
  for (const f of introFlakes) {
    f.pz = f.z;
    f.z -= flightSpeed * 0.95;
    f.y += 1.4;
    if (f.z <= 20) {
      f.x = (Math.random() - 0.5) * wW * 1.6;
      f.y = (Math.random() - 0.5) * wH * 1.4;
      f.z = 920;
      f.pz = 920;
      continue;
    }

    const sx = (f.x / f.z) * snowFocal + wW / 2 + camWeaveX * 0.5;
    const sy = (f.y / f.z) * snowFocal + wH / 2 + camWeaveY * 0.5;
    const px = (f.x / f.pz) * snowFocal + wW / 2 + camWeaveX * 0.5;
    const py = (f.y / f.pz) * snowFocal + wH / 2 + camWeaveY * 0.5;

    if (sx < -20 || sx > wW + 20 || sy < -20 || sy > wH + 20) continue;

    const depth = clamp01(1 - f.z / 920);
    wCtx.strokeStyle = `rgba(255, 252, 245, ${depth * 0.85 * snowAlpha})`;
    wCtx.lineWidth = Math.max(1, f.size * depth * 1.4);
    wCtx.lineCap = 'round';
    wCtx.beginPath();
    wCtx.moveTo(px, py);
    wCtx.lineTo(sx, sy);
    wCtx.stroke();
  }
  wCtx.restore();

  // Приветствие «С Новым годом! от 1АС1» на 4.65 секунде
  if (introRunning && elapsedSec >= 4.65 && !greetingShown) {
    greetingShown = true;
    winterGreeting.classList.remove('fade-out');
    winterGreeting.classList.add('show');
    SFX.launch();
    launchFireworksShow(4);
  }

  winterRaf = requestAnimationFrame(renderWinterIntro);
}

function startWinterRender() {
  if (!corridorTrees.length) initWinterScene();
  if (!winterRaf) winterRaf = requestAnimationFrame(renderWinterIntro);
}

function isIntroVisible() {
  return !cinemaIntro.classList.contains('hidden');
}

function clearIntroTimers() {
  introTimers.forEach((t) => clearTimeout(t));
  introTimers = [];
}

function finishCinemaIntro() {
  clearIntroTimers();
  introRunning = false;
  greetingShown = false;
  treeDissolveTriggered = false;
  treeDissolveDust = [];
  winterGreeting.classList.remove('show', 'fade-out');
  cinemaIntro.classList.add('hidden');
  goToSlide(0);
}

function startCinemaIntro() {
  if (introRunning) return;
  introRunning = true;
  greetingShown = false;
  treeDissolveTriggered = false;
  treeDissolveDust = [];
  starBurstRing = { active: false, r: 0, alpha: 0 };
  introStartTime = performance.now();
  cinemaStandby.hidden = true;
  winterGreeting.classList.remove('show', 'fade-out');

  if (!musicPlaying) {
    bgMusic.volume = settings.musicVolume / 100;
    bgMusic
      .play()
      .then(() => {
        musicPlaying = true;
        updateMusicBtn();
      })
      .catch(() => {});
  }

  introTimers.push(setTimeout(() => SFX.cinemaPulse(220), 900));
  introTimers.push(setTimeout(() => SFX.cinemaPulse(293.66), 2550));
  introTimers.push(setTimeout(() => SFX.cinemaPulse(440), 3650));

  // На 6.4 секунде надпись мягко растворяется вверх, и весь экран бесшовно перетекает в 1-й слайд!
  introTimers.push(setTimeout(() => winterGreeting.classList.add('fade-out'), 6450));
  introTimers.push(setTimeout(finishCinemaIntro, 7050));
}

function replayCinemaIntro() {
  closeSettings();
  clearIntroTimers();
  introRunning = false;
  greetingShown = false;
  treeDissolveTriggered = false;
  treeDissolveDust = [];
  starBurstRing = { active: false, r: 0, alpha: 0 };
  initWinterScene();
  winterGreeting.classList.remove('show', 'fade-out');
  cinemaIntro.classList.remove('hidden');
  cinemaStandby.hidden = false;
  startWinterRender();
}

document.getElementById('btn-start-intro').addEventListener('click', startCinemaIntro);
document.getElementById('btn-skip-intro').addEventListener('click', finishCinemaIntro);
document.getElementById('btn-replay-intro').addEventListener('click', replayCinemaIntro);

if (INITIAL_SLIDE_ID) {
  cinemaIntro.classList.add('hidden');
} else {
  initWinterScene();
  startWinterRender();
}

// Свайпы влево/вправо на телефонах
let touchStartX = 0;
let touchStartY = 0;
document.getElementById('deck').addEventListener(
  'touchstart',
  (e) => {
    if (e.touches.length !== 1) return;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  },
  { passive: true }
);

document.getElementById('deck').addEventListener(
  'touchend',
  (e) => {
    if (settingsModal.classList.contains('open') || lightboxModal.classList.contains('open')) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0 && currentSlideIndex < activeSlides.length - 1) goToSlide(currentSlideIndex + 1);
      else if (dx > 0 && currentSlideIndex > 0) goToSlide(currentSlideIndex - 1);
    }
  },
  { passive: true }
);

// =======================================================
//  6. НАСТРОЙКИ ВЕДУЩЕГО (КЛАВИША O) И ГОРЯЧИЕ КЛАВИШИ
// =======================================================
const settingsModal = document.getElementById('settings-modal');
const optMusicVol = document.getElementById('opt-music-vol');
const optBeatFireworks = document.getElementById('opt-beat-fireworks');
const optNoiseEnabled = document.getElementById('opt-noise-enabled');
const optNoiseSens = document.getElementById('opt-noise-sens');
const optSoundEnabled = document.getElementById('opt-sound-enabled');
const optSnowEnabled = document.getElementById('opt-snow-enabled');
const optCleanUi = document.getElementById('opt-clean-ui');
const btnSound = document.getElementById('btn-sound');

function openSettings() {
  settingsModal.classList.add('open');
  settingsModal.setAttribute('aria-hidden', 'false');
}

function closeSettings() {
  settingsModal.classList.remove('open');
  settingsModal.setAttribute('aria-hidden', 'true');
}

function toggleSettings() {
  if (settingsModal.classList.contains('open')) closeSettings();
  else openSettings();
}

function syncSettingsUI() {
  optMusicVol.value = String(settings.musicVolume);
  bgMusic.volume = settings.musicVolume / 100;
  if (optBeatFireworks) optBeatFireworks.checked = settings.beatFireworks;
  optNoiseEnabled.checked = settings.noiseEnabled;
  optNoiseSens.value = String(settings.noiseSensitivity);
  optSoundEnabled.checked = settings.soundEnabled;
  optSnowEnabled.checked = settings.snowEnabled;
  optCleanUi.checked = settings.cleanUi;

  document.body.classList.toggle('clean-ui', settings.cleanUi);
  document.getElementById('snow-canvas').style.display = settings.snowEnabled ? 'block' : 'none';
  btnSound.innerHTML = `${settings.soundEnabled ? '🔊' : '🔇'} <kbd>M</kbd>`;
  btnSound.classList.toggle('muted', !settings.soundEnabled);
  updateMusicBtn();
}

optMusicVol.addEventListener('input', () => {
  settings.musicVolume = Number(optMusicVol.value);
  bgMusic.volume = settings.musicVolume / 100;
  saveSettings();
});

if (optBeatFireworks) {
  optBeatFireworks.addEventListener('change', () => {
    settings.beatFireworks = optBeatFireworks.checked;
    saveSettings();
    if (settings.beatFireworks && !bgMusic.paused) startGlobalBeatLoop();
  });
}

optNoiseEnabled.addEventListener('change', () => {
  settings.noiseEnabled = optNoiseEnabled.checked;
  if (!settings.noiseEnabled) stopMic();
  saveSettings();
  refreshActiveSlides();
});

optNoiseSens.addEventListener('input', () => {
  settings.noiseSensitivity = Number(optNoiseSens.value);
  saveSettings();
});

optSoundEnabled.addEventListener('change', () => {
  settings.soundEnabled = optSoundEnabled.checked;
  saveSettings();
  syncSettingsUI();
});

optSnowEnabled.addEventListener('change', () => {
  settings.snowEnabled = optSnowEnabled.checked;
  saveSettings();
  syncSettingsUI();
});

optCleanUi.addEventListener('change', () => {
  settings.cleanUi = optCleanUi.checked;
  saveSettings();
  syncSettingsUI();
});

btnSound.addEventListener('click', () => {
  settings.soundEnabled = !settings.soundEnabled;
  saveSettings();
  syncSettingsUI();
});

document.getElementById('btn-settings').addEventListener('click', openSettings);
document.getElementById('settings-close').addEventListener('click', closeSettings);
settingsModal.addEventListener('click', (e) => {
  if (e.target === settingsModal) closeSettings();
});

function handleStageEnter() {
  const id = getCurrentSlideId();
  if (id === 'hero') {
    runLaunchAnimation();
  } else if (id === 'memes2026') {
    revealNextMeme();
  } else if (id === 'collage') {
    if (typeof runCollageShow === 'function') runCollageShow();
  } else if (id === 'sep1') {
    cycleLightbox(SEP1_PHOTOS);
  } else if (id === 'together') {
    cycleLightbox(TOGETHER_PHOTOS);
  } else if (id === 'quiz') {
    if (!quizNextBtn.hidden) quizNextBtn.click();
  } else if (id === 'noise') {
    triggerApplauseEffect(true);
  } else if (id === 'roulette') {
    btnSpin.click();
  } else if (id === 'finale') {
    launchFireworksShow(9);
  } else if (id === 'outro') {
    if (typeof runOutroCinema === 'function') runOutroCinema();
  }
}

document.addEventListener('keydown', (e) => {
  const tag = document.activeElement?.tagName;
  const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || document.activeElement?.isContentEditable;
  const adminModalEl = document.getElementById('admin-modal');
  const isAdminOpen = adminModalEl?.classList.contains('open');

  if (e.key === 'Escape' && isAdminOpen) {
    window.SHOW_ADMIN?.close();
    return;
  }
  if (isTyping || isAdminOpen) return;

  const key = e.key.toLowerCase();

  if (key === 'e' || key === 'у') {
    e.preventDefault();
    window.SHOW_ADMIN?.open();
    return;
  }

  if (key === 'o' || key === 'щ') {
    e.preventDefault();
    toggleSettings();
    return;
  }

  if (key === 'escape') {
    if (isIntroVisible()) {
      finishCinemaIntro();
      return;
    }
    if (settingsModal.classList.contains('open')) closeSettings();
    if (lightboxModal.classList.contains('open')) closeLightbox();
    return;
  }

  // На тёмном экране ожидания интро: Enter или Пробел запускает кино-интро!
  if (isIntroVisible()) {
    if ((e.key === 'Enter' || e.key === ' ') && !introRunning) {
      e.preventDefault();
      startCinemaIntro();
    }
    return;
  }

  if (settingsModal.classList.contains('open')) return;

  if (key === 'b' || key === 'и') {
    e.preventDefault();
    toggleMusic();
    return;
  }

  if (key === 'm' || key === 'ь') {
    e.preventDefault();
    settings.soundEnabled = !settings.soundEnabled;
    saveSettings();
    syncSettingsUI();
    return;
  }

  if (key === 'a' || key === 'ф') {
    e.preventDefault();
    triggerApplauseEffect(true);
    return;
  }

  if (key === 's' || key === 'ы') {
    e.preventDefault();
    launchFireworksShow(6);
    return;
  }

  if (key === 'p' || key === 'з') {
    e.preventDefault();
    const outroIdx = activeSlides.findIndex((s) => s.dataset.slideId === 'outro');
    if (outroIdx >= 0 && currentSlideIndex !== outroIdx) {
      goToSlide(outroIdx);
    } else if (typeof runOutroCinema === 'function') {
      runOutroCinema();
    }
    return;
  }

  if (key === 'f' || key === 'а') {
    e.preventDefault();
    toggleFullscreen();
    return;
  }

  if (getCurrentSlideId() === 'quiz' && !quizAnswered && ['1', '2', '3'].includes(e.key)) {
    e.preventDefault();
    const optBtn = quizOptions.querySelector(`[data-opt="${Number(e.key) - 1}"]`);
    optBtn?.click();
    return;
  }

  if (e.key === 'Enter' && document.activeElement?.tagName !== 'BUTTON') {
    e.preventDefault();
    handleStageEnter();
    return;
  }

  const isButtonFocused = document.activeElement?.tagName === 'BUTTON';
  if (e.key === 'ArrowRight' || (e.key === ' ' && !isButtonFocused)) {
    e.preventDefault();
    if (currentSlideIndex < activeSlides.length - 1) goToSlide(currentSlideIndex + 1);
  } else if (e.key === 'ArrowLeft') {
    e.preventDefault();
    goToSlide(currentSlideIndex - 1);
  } else if (/^[1-9]$/.test(e.key) && getCurrentSlideId() !== 'quiz') {
    const idx = Number(e.key) - 1;
    if (idx < activeSlides.length) goToSlide(idx);
  }
});

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.().catch(() => {});
  } else {
    document.exitFullscreen?.().catch(() => {});
  }
}

document.getElementById('btn-fullscreen').addEventListener('click', toggleFullscreen);
document.getElementById('btn-applause-top').addEventListener('click', () => triggerApplauseEffect(true));

// =======================================================
//  7. ОБРАТНЫЙ ОТСЧЁТ ДО 2027 ГОДА
// =======================================================
const TARGET_DATE = new Date('2027-01-01T00:00:00');

function updateCountdown() {
  const diff = Math.max(0, TARGET_DATE - new Date());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  document.getElementById('cd-days').textContent = String(days).padStart(2, '0');
  document.getElementById('cd-hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('cd-mins').textContent = String(mins).padStart(2, '0');
  document.getElementById('cd-secs').textContent = String(secs).padStart(2, '0');
}
updateCountdown();
setInterval(updateCountdown, 1000);

// =======================================================
//  8. ФОТО-СЛАЙДЫ (2 И 3) + SPOTLIGHT LIGHTBOX
// =======================================================
const lightboxModal = document.getElementById('lightbox-modal');
const lightboxMedia = document.getElementById('lightbox-media');
const lightboxTag = document.getElementById('lightbox-tag');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxDesc = document.getElementById('lightbox-desc');

let currentLightboxIdx = -1;

function renderPhotoGrid(containerId, items) {
  const container = document.getElementById(containerId);
  container.innerHTML = '';

  items.forEach((item, idx) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'photo-card anim-item';
    card.innerHTML = `
      <div class="photo-frame" data-frame>
        <span class="photo-placeholder-emoji">${item.emoji}</span>
        <span>Место для фото / скрина</span>
        <span class="photo-placeholder-path">${item.src.startsWith('data:') ? '🖼️ Фото загружено' : item.src.replace('./', '')}</span>
      </div>
      <div class="photo-meta">
        <div class="photo-meta-top">
          <span class="photo-tag">${item.tag}</span>
          ${item.metric ? `<span class="photo-metric">${item.metric}</span>` : ''}
        </div>
        <span class="photo-title">${item.title}</span>
        <p class="photo-desc">${item.desc}</p>
      </div>
    `;

    if (PRELOADED_IMAGES.has(item.src)) {
      item._loaded = true;
      const frame = card.querySelector('[data-frame]');
      frame.classList.add('has-img');
      frame.innerHTML = `<img src="${item.src}" alt="${item.title}" decoding="async" />`;
    } else {
      const probe = new Image();
      probe.onload = () => {
        PRELOADED_IMAGES.add(item.src);
        item._loaded = true;
        const frame = card.querySelector('[data-frame]');
        frame.classList.add('has-img');
        frame.innerHTML = `<img src="${item.src}" alt="${item.title}" decoding="async" />`;
      };
      probe.src = item.src;
    }

    card.addEventListener('click', () => openLightbox(items, idx));
    container.appendChild(card);
  });
}

function openLightbox(items, idx) {
  currentLightboxIdx = idx;
  const item = items[idx];

  lightboxTag.textContent = item.tag;
  lightboxTitle.textContent = item.title;
  lightboxDesc.textContent = item.desc;

  if (item._loaded) {
    lightboxMedia.innerHTML = `<img src="${item.src}" alt="${item.title}" />`;
  } else {
    lightboxMedia.innerHTML = `
      <span class="photo-placeholder-emoji" style="font-size:4rem;">${item.emoji}</span>
      <p style="color:#d2dfd6;margin-bottom:8px;">Сюда подставится ваша фотка или скрин из чата</p>
      <span class="photo-placeholder-path">${item.src.startsWith('data:') ? '🖼️ Фото загружено' : item.src.replace('./', '')}</span>
    `;
  }

  lightboxModal.classList.add('open');
  lightboxModal.setAttribute('aria-hidden', 'false');
}

function closeLightbox() {
  lightboxModal.classList.remove('open');
  lightboxModal.setAttribute('aria-hidden', 'true');
  currentLightboxIdx = -1;
}

function cycleLightbox(items) {
  if (!lightboxModal.classList.contains('open')) {
    openLightbox(items, 0);
  } else if (currentLightboxIdx < items.length - 1) {
    openLightbox(items, currentLightboxIdx + 1);
  } else {
    closeLightbox();
  }
}

document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
lightboxModal.addEventListener('click', (e) => {
  if (e.target === lightboxModal) closeLightbox();
});

renderPhotoGrid('sep1-grid', SEP1_PHOTOS);
renderPhotoGrid('together-grid', TOGETHER_PHOTOS);

// =======================================================
//  8.5. ТОП-3 МЕМА 2026 (3 → 2 → 1) И ТОП-3 ФИЛЬМА / ИГРЫ
// =======================================================
const memesGrid = document.getElementById('memes-grid');
const btnRevealMeme = document.getElementById('btn-reveal-meme');
const btnResetMemes = document.getElementById('btn-reset-memes');
const revealedMemes = new Set();

function renderMemes2026(newlyRevealedIdx = -1) {
  memesGrid.innerHTML = '';

  MEMES_2026.forEach((m, idx) => {
    const isRevealed = revealedMemes.has(idx);
    const isFresh = idx === newlyRevealedIdx;
    const card = document.createElement('button');
    card.type = 'button';
    card.className = `meme-card anim-item rank-${m.rank} ${isRevealed ? 'revealed' : ''} ${isFresh ? 'just-revealed' : ''}`;

    if (!isRevealed) {
      card.innerHTML = `
        <span class="meme-rank-badge">${m.badge}</span>
        <div class="meme-cover">
          <span class="meme-locked-icon">🎁</span>
          <span class="meme-locked-text">Нажми, чтобы открыть ${m.rank}-е место</span>
        </div>
        <div class="photo-meta">
          <span class="photo-title">Секретный мем #${m.rank}</span>
          <p class="photo-desc">Интрига… Кто же здесь?</p>
        </div>
      `;
    } else {
      card.innerHTML = `
        <span class="meme-rank-badge">${m.badge}</span>
        <div class="meme-cover" data-meme-frame>
          <span class="photo-placeholder-emoji">${m.emoji}</span>
          <span class="photo-placeholder-path">${m.src.startsWith('data:') ? '🖼️ Фото загружено' : m.src.replace('./', '')}</span>
        </div>
        <div class="photo-meta">
          <span class="photo-title">${m.title}</span>
          <p class="photo-desc">${m.desc}</p>
        </div>
      `;

      if (PRELOADED_IMAGES.has(m.src)) {
        m._loaded = true;
        const frame = card.querySelector('[data-meme-frame]');
        if (frame) {
          frame.classList.add('has-img');
          frame.innerHTML = `<img src="${m.src}" alt="${m.title}" decoding="async" />`;
        }
      } else {
        const probe = new Image();
        probe.onload = () => {
          PRELOADED_IMAGES.add(m.src);
          m._loaded = true;
          const frame = card.querySelector('[data-meme-frame]');
          if (!frame) return;
          frame.classList.add('has-img');
          frame.innerHTML = `<img src="${m.src}" alt="${m.title}" decoding="async" />`;
        };
        probe.src = m.src;
      }
    }

    card.addEventListener('click', () => {
      if (!revealedMemes.has(idx)) {
        revealMemeAt(idx);
      } else {
        openLightbox(
          MEMES_2026.map((x) => ({ ...x, tag: x.badge })),
          idx
        );
      }
    });

    memesGrid.appendChild(card);
  });

  // Обновляем кнопку снизу
  const nextHidden = MEMES_2026.findIndex((_, i) => !revealedMemes.has(i));
  if (nextHidden === -1) {
    btnRevealMeme.hidden = true;
    btnResetMemes.hidden = false;
  } else {
    btnRevealMeme.hidden = false;
    btnResetMemes.hidden = revealedMemes.size === 0;
    const rank = MEMES_2026[nextHidden].rank;
    btnRevealMeme.textContent =
      rank === 1 ? '👑 Открыть 1-е место (Главный мем)!' : `Открыть ${rank}-е место →`;
  }
}

function revealMemeAt(idx) {
  if (revealedMemes.has(idx)) return;
  revealedMemes.add(idx);
  renderMemes2026(idx);
  const item = MEMES_2026[idx];
  if (item.rank === 1) {
    SFX.correct();
    launchFireworksShow(5);
  } else {
    SFX.tick();
    launchSingleFirework(
      window.innerWidth * (idx === 0 ? 0.25 : 0.5),
      window.innerHeight * 0.42
    );
  }
}

function revealNextMeme() {
  const nextHidden = MEMES_2026.findIndex((_, i) => !revealedMemes.has(i));
  if (nextHidden !== -1) revealMemeAt(nextHidden);
}

btnRevealMeme.addEventListener('click', revealNextMeme);
btnResetMemes.addEventListener('click', () => {
  revealedMemes.clear();
  renderMemes2026();
});
renderMemes2026();

function renderFinaleMedia() {
  const slot = document.getElementById('finale-media-slot');
  if (!slot) return;
  const probe = new Image();
  probe.onload = () => {
    slot.classList.add('has-img');
    slot.innerHTML = `<img src="${FINALE_PHOTO_SRC}" alt="Группа 1АС1" />`;
  };
  probe.onerror = () => {
    slot.classList.remove('has-img');
    slot.innerHTML = `
      <span class="media-emoji">📸</span>
      <h3>Общее фото или видео 1АС1</h3>
      <p>Загрузите фото через <strong>Админ-панель (E)</strong> или положите <code>assets/together/finale.jpg</code></p>
    `;
  };
  probe.src = FINALE_PHOTO_SRC;
}
renderFinaleMedia();

// =======================================================
//  9. ВИЗУАЛЬНЫЙ НОВОГОДНИЙ КВИЗ С КАДРАМИ (10 ВОПРОСОВ)
// =======================================================
const quizCategory = document.getElementById('quiz-category');
const quizStep = document.getElementById('quiz-step');
const quizScoreEl = document.getElementById('quiz-score');
const quizVisual = document.getElementById('quiz-visual');
const quizQuestion = document.getElementById('quiz-question');
const quizOptions = document.getElementById('quiz-options');
const quizFeedback = document.getElementById('quiz-feedback');
const quizNextBtn = document.getElementById('quiz-next-btn');
const quizTimerBtn = document.getElementById('quiz-timer-btn');
const quizTimerTrack = document.getElementById('quiz-timer-track');
const quizTimerFill = document.getElementById('quiz-timer-fill');

let quizIdx = 0;
let quizScore = 0;
let quizAnswered = false;
let quizFinished = false;
let quizTimerId = null;

// Плеер 5–7 секундного отрывка для музыкальных вопросов квиза
const quizAudioEl = new Audio();
let quizAudioInterval = null;
let bgMusicWasPlaying = false;

function stopQuizAudio() {
  if (quizAudioInterval) clearInterval(quizAudioInterval);
  quizAudioInterval = null;
  if (!quizAudioEl.paused) quizAudioEl.pause();
  const box = document.getElementById('quiz-audio-box');
  const btn = document.getElementById('quiz-audio-btn');
  const fill = document.getElementById('quiz-audio-fill');
  if (box) box.classList.remove('playing');
  if (btn) btn.textContent = btn.dataset.idleText || '▶ Включить отрывок';
  if (fill) fill.style.width = '0%';

  if (bgMusicWasPlaying) {
    bgMusicWasPlaying = false;
    bgMusic.play().catch(() => {});
  }
}

async function toggleQuizAudio(q) {
  const box = document.getElementById('quiz-audio-box');
  const btn = document.getElementById('quiz-audio-btn');
  const fill = document.getElementById('quiz-audio-fill');
  const status = document.getElementById('quiz-audio-status');
  const duration = q.audioDuration || 7;
  const startAt = q.audioStart || 0;

  if (!quizAudioEl.paused) {
    stopQuizAudio();
    return;
  }

  // Приглушаем/ставим на паузу фоновую Last Christmas, чтобы треки не накладывались
  if (musicPlaying && !bgMusic.paused) {
    bgMusicWasPlaying = true;
    bgMusic.pause();
  }

  quizAudioEl.src = q.audio;
  quizAudioEl.currentTime = startAt;

  try {
    await quizAudioEl.play();
    box?.classList.add('playing');
    if (btn) btn.textContent = '⏹️ Стоп';
    if (status) status.textContent = `Слушаем отрывок (${duration} сек)…`;

    const startedMs = Date.now();
    quizAudioInterval = setInterval(() => {
      const elapsed = (Date.now() - startedMs) / 1000;
      const pct = Math.min(100, (elapsed / duration) * 100);
      if (fill) fill.style.width = `${pct}%`;

      if (elapsed >= duration || quizAudioEl.ended) {
        stopQuizAudio();
        if (status) status.textContent = 'Отрывок закончился! Зал, ваш ответ? 🎤';
      }
    }, 80);
  } catch {
    if (bgMusicWasPlaying) {
      bgMusicWasPlaying = false;
      bgMusic.play().catch(() => {});
    }
    if (status) {
      status.innerHTML = q.audio.startsWith('data:')
        ? '⚠️ Не удалось воспроизвести загруженный аудиофайл — попробуй загрузить MP3 заново в админке (E)'
        : `⚠️ Файл не найден — положи MP3 в <code>${q.audio.replace('./', '')}</code>`;
    }
  }
}

function stopQuizTimer() {
  if (quizTimerId) clearInterval(quizTimerId);
  quizTimerId = null;
  quizTimerTrack.hidden = true;
  quizTimerFill.style.width = '100%';
}

quizTimerBtn.addEventListener('click', () => {
  if (quizAnswered || quizFinished) return;
  stopQuizTimer();
  quizTimerTrack.hidden = false;
  let remaining = 150;
  quizTimerId = setInterval(() => {
    remaining--;
    quizTimerFill.style.width = `${(remaining / 150) * 100}%`;
    if (remaining <= 30 && remaining % 10 === 0 && remaining > 0) SFX.tick();
    if (remaining <= 0) {
      stopQuizTimer();
      quizFeedback.textContent = '⏰ Время вышло! Какой ответ выбираем?';
      SFX.wrong();
    }
  }, 100);
});

function renderQuizVisual(q) {
  if (q.audio) {
    const dur = q.audioDuration || 7;
    const idleText = `▶ Включить отрывок (${dur} сек)`;
    quizVisual.innerHTML = `
      <div class="quiz-audio-box" id="quiz-audio-box">
        <div class="quiz-audio-bars" aria-hidden="true">
          ${'<span></span>'.repeat(14)}
        </div>
        <button type="button" class="btn-gold" id="quiz-audio-btn" data-idle-text="${idleText}">
          ${idleText}
        </button>
        <div class="quiz-audio-progress">
          <div class="quiz-audio-progress-fill" id="quiz-audio-fill"></div>
        </div>
        <div class="quiz-audio-status" id="quiz-audio-status">
          ${
            q.audio.startsWith('data:')
              ? '🎧 Трек загружен — нажми кнопку, чтобы включить отрывок!'
              : `Файл трека: <code>${q.audio.replace('./', '')}</code>`
          }
        </div>
      </div>
    `;
    document.getElementById('quiz-audio-btn').addEventListener('click', () => toggleQuizAudio(q));
    return;
  }

  if (q.image && PRELOADED_IMAGES.has(q.image)) {
    quizVisual.innerHTML = `
      <div class="quiz-frame has-img" id="quiz-frame">
        <img src="${q.image}" alt="${q.category}" decoding="async" />
      </div>
    `;
    return;
  }

  quizVisual.innerHTML = `
    <div class="quiz-frame" id="quiz-frame">
      <div class="quiz-emoji">${q.emoji}</div>
      ${
        q.image && !q.image.startsWith('data:')
          ? `<span class="quiz-frame-hint">Можно добавить кадр: <code>${q.image.replace('./', '')}</code></span>`
          : ''
      }
    </div>
  `;

  if (q.image) {
    const probe = new Image();
    probe.onload = () => {
      PRELOADED_IMAGES.add(q.image);
      const frame = document.getElementById('quiz-frame');
      if (!frame) return;
      frame.classList.add('has-img');
      frame.innerHTML = `<img src="${q.image}" alt="${q.category}" decoding="async" />`;
    };
    probe.src = q.image;
  }
}

function renderQuiz() {
  stopQuizTimer();
  stopQuizAudio();

  if (quizFinished) {
    quizCategory.textContent = '🏆 Финал новогоднего квиза';
    quizStep.textContent = 'Итоги игры';
    quizScoreEl.textContent = `Счёт: ${quizScore} / ${QUIZ_DATA.length}`;
    quizVisual.innerHTML = `<div class="quiz-emoji">🎉 🏆 🎄</div>`;
    quizQuestion.textContent = `Зал набрал ${quizScore} из ${QUIZ_DATA.length}! Вы готовы к 2027 году!`;
    quizOptions.innerHTML = '';
    quizFeedback.textContent = 'Похлопайте себе — это было мощно! 👏';
    quizNextBtn.hidden = false;
    quizNextBtn.textContent = 'Сыграть заново ↺';
    triggerApplauseEffect(true);
    return;
  }

  const q = QUIZ_DATA[quizIdx];
  quizAnswered = false;
  quizCategory.textContent = q.category;
  quizStep.textContent = `Вопрос ${quizIdx + 1} из ${QUIZ_DATA.length}`;
  quizScoreEl.textContent = `Верно: ${quizScore}`;
  renderQuizVisual(q);
  quizQuestion.textContent = q.question;
  quizFeedback.textContent = 'Спроси зал и жми 1 / 2 / 3 (или кликни вариант)!';
  quizNextBtn.hidden = true;

  const letters = ['A', 'B', 'C'];
  quizOptions.innerHTML = q.options
    .map(
      (opt, idx) => `
        <button type="button" class="quiz-opt" data-opt="${idx}">
          <span class="quiz-opt-letter">${letters[idx]}</span>
          <span>${opt}</span>
        </button>
      `
    )
    .join('');
}

quizOptions.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-opt]');
  if (!btn || quizAnswered) return;

  stopQuizTimer();
  stopQuizAudio();
  quizAnswered = true;
  const chosen = Number(btn.dataset.opt);
  const q = QUIZ_DATA[quizIdx];
  const allBtns = quizOptions.querySelectorAll('.quiz-opt');

  allBtns.forEach((b, i) => {
    b.disabled = true;
    if (i === q.correct) b.classList.add('correct');
    else if (i === chosen) b.classList.add('wrong');
  });

  if (chosen === q.correct) {
    quizScore++;
    quizScoreEl.textContent = `Верно: ${quizScore}`;
    quizFeedback.textContent = q.note;
    SFX.correct();
    const rect = btn.getBoundingClientRect();
    launchSingleFirework(rect.left + rect.width / 2, rect.top + rect.height / 2);
  } else {
    quizFeedback.textContent = `Почти! Правильный ответ: ${q.options[q.correct]} ✨`;
    SFX.wrong();
  }

  quizNextBtn.hidden = false;
  quizNextBtn.textContent =
    quizIdx === QUIZ_DATA.length - 1 ? 'Показать итоги 🏆' : 'Следующий вопрос →';
});

quizNextBtn.addEventListener('click', () => {
  if (quizFinished) {
    quizIdx = 0;
    quizScore = 0;
    quizFinished = false;
  } else if (quizIdx === QUIZ_DATA.length - 1) {
    quizFinished = true;
  } else {
    quizIdx++;
  }
  renderQuiz();
});

renderQuiz();

// =======================================================
//  10. ШУМОМЕР ЗАЛА + ЭФФЕКТЫ АПЛОДИСМЕНТОВ
// =======================================================
const eqContainer = document.getElementById('eq-bars');
const noisePanel = document.getElementById('noise-panel');
const noisePercentEl = document.getElementById('noise-percent');
const noiseStatusEl = document.getElementById('noise-status');
const chargeFillEl = document.getElementById('charge-fill');
const btnMicToggle = document.getElementById('btn-mic-toggle');

const EQ_COUNT = 22;
eqContainer.innerHTML = Array.from({ length: EQ_COUNT }, () => `<div class="eq-bar"></div>`).join('');
const eqBars = Array.from(eqContainer.querySelectorAll('.eq-bar'));

let micAudioCtx = null;
let micStream = null;
let analyser = null;
let micRaf = null;
let micActive = false;
let chargeLevel = 0;
let chargeCompleted = false;

function updateNoiseUI(level, barsData = null) {
  const pct = Math.min(100, Math.round(level));
  noisePercentEl.textContent = `${pct}%`;
  chargeFillEl.style.width = `${pct}%`;

  if (barsData) {
    eqBars.forEach((bar, i) => {
      const val = barsData[i] ?? 10;
      bar.style.height = `${Math.max(12, Math.min(100, val))}%`;
    });
  } else {
    eqBars.forEach((bar) => {
      bar.style.height = `${Math.max(12, Math.min(100, pct * (0.55 + Math.random() * 0.6)))}%`;
    });
  }

  if (pct > 35 && !chargeCompleted) {
    applauseFrame.style.boxShadow = `inset 0 0 ${Math.round(pct * 0.8)}px rgba(255, 209, 102, ${(pct / 180).toFixed(2)})`;
  } else if (!chargeCompleted) {
    applauseFrame.style.boxShadow = '';
  }

  if (pct >= 100 && !chargeCompleted) {
    chargeCompleted = true;
    applauseFrame.style.boxShadow = '';
    noisePanel.classList.add('charged');
    noiseStatusEl.textContent = '🎆 ЗАЛ В ОГНЕ! 2027 ГОД ЗАРЯЖЕН НА 100%!';
    triggerApplauseEffect(true);
  } else if (!chargeCompleted) {
    if (pct > 75) noiseStatusEl.textContent = '🔥 ЕЩЁ ЧУТЬ-ЧУТЬ! НЕ ОСТАНАВЛИВАЙТЕСЬ!';
    else if (pct > 40) noiseStatusEl.textContent = '👏 Огонь! Зал разогревается, громче!';
    else if (pct > 10) noiseStatusEl.textContent = '❄️ Уже слышно! Хлопаем активнее!';
    else noiseStatusEl.textContent = micActive ? '🎙️ Слушаю зал — похлопайте!' : 'Включи микрофон или нажми «Запустить аплодисменты»!';
  }
}

async function startMic() {
  if (micActive) return;
  try {
    micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    micAudioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const source = micAudioCtx.createMediaStreamSource(micStream);
    analyser = micAudioCtx.createAnalyser();
    analyser.fftSize = 128;
    source.connect(analyser);

    micActive = true;
    btnMicToggle.textContent = '⏹️ Выключить микрофон';
    noiseStatusEl.textContent = '🎙️ Слушаю зал — похлопайте!';

    const freqData = new Uint8Array(analyser.frequencyBinCount);

    function loop() {
      if (!micActive) return;
      analyser.getByteFrequencyData(freqData);

      let sum = 0;
      for (let i = 0; i < freqData.length; i++) sum += freqData[i];
      const avg = sum / freqData.length;

      const threshold = 48 - settings.noiseSensitivity * 7;
      if (!chargeCompleted) {
        if (avg > threshold) {
          chargeLevel = Math.min(100, chargeLevel + ((avg - threshold) / 28) * (0.45 + settings.noiseSensitivity * 0.16));
        } else {
          chargeLevel = Math.max(0, chargeLevel - 0.12);
        }
      }

      const barHeights = Array.from({ length: EQ_COUNT }, (_, i) => {
        const idx = Math.floor((i / EQ_COUNT) * (freqData.length * 0.75));
        return (freqData[idx] / 255) * 100 * (0.7 + settings.noiseSensitivity * 0.15);
      });

      updateNoiseUI(chargeLevel, barHeights);
      micRaf = requestAnimationFrame(loop);
    }

    loop();
  } catch {
    noiseStatusEl.textContent = '⚠️ Микрофон недоступен — жми «Запустить аплодисменты» или «+20% шума»!';
  }
}

function stopMic() {
  micActive = false;
  applauseFrame.style.boxShadow = '';
  if (micRaf) cancelAnimationFrame(micRaf);
  micRaf = null;
  if (micStream) {
    micStream.getTracks().forEach((t) => t.stop());
    micStream = null;
  }
  if (micAudioCtx) {
    micAudioCtx.close().catch(() => {});
    micAudioCtx = null;
  }
  btnMicToggle.textContent = '🎙️ Включить микрофон';
}

btnMicToggle.addEventListener('click', () => {
  if (micActive) stopMic();
  else startMic();
});

document.getElementById('btn-applause-trigger').addEventListener('click', () => {
  chargeLevel = 100;
  chargeCompleted = false;
  updateNoiseUI(100, Array.from({ length: EQ_COUNT }, () => 65 + Math.random() * 35));
});

document.getElementById('btn-manual-boost').addEventListener('click', () => {
  if (chargeCompleted) return;
  chargeLevel = Math.min(100, chargeLevel + 20);
  SFX.tick();
  updateNoiseUI(chargeLevel);
});

document.getElementById('btn-noise-reset').addEventListener('click', () => {
  chargeLevel = 0;
  chargeCompleted = false;
  noisePanel.classList.remove('charged');
  applauseFrame.classList.remove('active');
  applauseFrame.style.boxShadow = '';
  updateNoiseUI(0, Array(EQ_COUNT).fill(12));
});

// =======================================================
//  11. НАСТОЯЩИЙ ЦИЛИНДРИЧЕСКИЙ БАРАБАН ПРЕДСКАЗАНИЙ + QR
// =======================================================
const btnSpin = document.getElementById('btn-spin');
const rouletteBox = document.getElementById('roulette-box');
const rouletteLabel = document.getElementById('roulette-label');
const drumTrack = document.getElementById('drum-track');
const modeButtons = Array.from(document.querySelectorAll('[data-mode]'));

document.getElementById('qr-box').innerHTML = `
  <img src="./assets/qr-1as1.svg" alt="QR-код сайта 1АС1" width="200" height="200" />
`;
document.getElementById('qr-url-text').textContent = SITE_URL.replace(/^https?:\/\//, '').replace(/\/$/, '');

const DRUM_ITEM_H = 82;
let currentMode = 'students';
let spinning = false;
let lastSpinIdx = { students: -1, teachers: -1 };
let drumRaf = null;
let drumKickTimer = null;

function renderDrumIdle() {
  const list = ROULETTE_DATA[currentMode].items;
  const promptText =
    currentMode === 'teachers'
      ? '🎲 Нажми «Крутить барабан» — узнаем судьбу преподавателя на 2027!'
      : '🎲 Жми «Крутить барабан» (или Enter), чтобы узнать судьбу на 2027!';
  const slots = [list[list.length - 1] || '🎄 2027', promptText, list[0] || '✨ С Новым годом!'];
  drumTrack.innerHTML = slots
    .map((txt, i) => `<div class="drum-item ${i === 1 ? 'is-active' : ''}">${txt}</div>`)
    .join('');
  drumTrack.style.transform = 'translateY(0px)';
  rouletteBox.classList.remove('spinning', 'won', 'tick-kick');
}

renderDrumIdle();

modeButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    if (spinning) return;
    currentMode = btn.dataset.mode;
    modeButtons.forEach((b) => {
      const isActive = b === btn;
      b.classList.toggle('active', isActive);
      b.setAttribute('aria-selected', String(isActive));
    });
    rouletteLabel.textContent = ROULETTE_DATA[currentMode].label;
    renderDrumIdle();
  });
});

function kickDrumPointer() {
  rouletteBox.classList.add('tick-kick');
  clearTimeout(drumKickTimer);
  drumKickTimer = setTimeout(() => rouletteBox.classList.remove('tick-kick'), 70);
}

btnSpin.addEventListener('click', () => {
  if (spinning) return;
  const list = ROULETTE_DATA[currentMode].items;
  if (!list.length) return;

  spinning = true;
  btnSpin.disabled = true;
  rouletteBox.classList.remove('won');
  rouletteBox.classList.add('spinning');

  let finalIdx;
  if (list.length > 1) {
    do {
      finalIdx = Math.floor(Math.random() * list.length);
    } while (finalIdx === lastSpinIdx[currentMode]);
  } else {
    finalIdx = 0;
  }
  lastSpinIdx[currentMode] = finalIdx;

  // Строим реальную длинную ленту барабана (28 слотов + победный слот в центре!)
  const spinSlotsCount = 26;
  const reel = [];
  for (let i = 0; i < spinSlotsCount; i++) {
    reel.push(list[(finalIdx + i * 3 + Math.floor(Math.random() * list.length)) % list.length]);
  }
  const winSlotIdx = reel.length; // этот слот остановится ровно в центре (подсвеченное окно)
  reel.push(list[finalIdx]);
  reel.push(list[(finalIdx + 1) % list.length]);
  reel.push(list[(finalIdx + 2) % list.length]);

  drumTrack.innerHTML = reel.map((txt) => `<div class="drum-item">${txt}</div>`).join('');
  const itemEls = Array.from(drumTrack.children);

  // Начальная позиция (слот 1 в центре) → конечная позиция (winSlotIdx в центре)
  const startY = 0;
  const targetY = -(winSlotIdx - 1) * DRUM_ITEM_H;
  const duration = 3600;
  const startTime = performance.now();
  let lastPassedSlot = 1;

  if (drumRaf) cancelAnimationFrame(drumRaf);

  function animateDrum(now) {
    const rawT = clamp01((now - startTime) / duration);
    // Реалистичная физика барабана: резкий старт, долгое торможение и микро-доводка в паз
    let eased;
    if (rawT < 0.92) {
      const k = rawT / 0.92;
      eased = (1 - Math.pow(1 - k, 4.1)) * 1.008;
    } else {
      const k = (rawT - 0.92) / 0.08;
      eased = 1.008 - 0.008 * easeOutCubic(k);
    }

    const currentY = startY + (targetY - startY) * eased;
    drumTrack.style.transform = `translate3d(0, ${currentY.toFixed(1)}px, 0)`;

    const centerSlot = Math.max(0, Math.min(reel.length - 1, Math.round(-currentY / DRUM_ITEM_H) + 1));
    if (centerSlot !== lastPassedSlot) {
      lastPassedSlot = centerSlot;
      SFX.tick();
      kickDrumPointer();
      itemEls.forEach((el, idx) => el.classList.toggle('is-active', idx === centerSlot));
    }

    if (rawT < 1) {
      drumRaf = requestAnimationFrame(animateDrum);
    } else {
      drumRaf = null;
      drumTrack.style.transform = `translate3d(0, ${targetY}px, 0)`;
      itemEls.forEach((el, idx) => el.classList.toggle('is-active', idx === winSlotIdx));
      rouletteBox.classList.remove('spinning', 'tick-kick');
      rouletteBox.classList.add('won');
      btnSpin.disabled = false;
      spinning = false;
      SFX.correct();
      launchFireworksShow(3);
    }
  }

  drumRaf = requestAnimationFrame(animateDrum);
});

// =======================================================
//  12. СНЕГ И САЛЮТ НА CANVAS
// =======================================================
const snowCanvas = document.getElementById('snow-canvas');
const snowCtx = snowCanvas.getContext('2d');
let flakes = [];
let lastSnowFrame = 0;

function resizeSnow() {
  snowCanvas.width = window.innerWidth;
  snowCanvas.height = window.innerHeight;
  const count = isMobile() ? 26 : Math.min(110, Math.floor(window.innerWidth / 13));
  flakes = Array.from({ length: count }, () => ({
    x: Math.random() * snowCanvas.width,
    y: Math.random() * snowCanvas.height,
    r: Math.random() * (isMobile() ? 2.2 : 2.8) + 0.9,
    vy: Math.random() * 1.1 + 0.45,
    vx: Math.random() * 0.5 - 0.25,
    alpha: Math.random() * 0.55 + 0.25,
  }));
}

let snowCleared = false;

function animateSnow(ts) {
  requestAnimationFrame(animateSnow);
  const curId = getCurrentSlideId();
  const hiddenByScene =
    document.hidden || !settings.snowEnabled || isIntroVisible() || curId === 'outro' || curId === 'collage';

  if (hiddenByScene) {
    if (!snowCleared) {
      snowCleared = true;
      snowCtx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);
    }
    return;
  }

  const minInterval = isMobile() ? 33 : 0;
  if (ts - lastSnowFrame < minInterval) return;

  snowCleared = false;
  lastSnowFrame = ts;
  snowCtx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);
  snowCtx.fillStyle = 'rgba(255, 252, 245, 0.72)';
  for (const f of flakes) {
    f.y += f.vy * (isMobile() ? 1.6 : 1);
    f.x += f.vx;
    if (f.y > snowCanvas.height + 5) {
      f.y = -5;
      f.x = Math.random() * snowCanvas.width;
    }
    if (f.x > snowCanvas.width + 5) f.x = -5;
    if (f.x < -5) f.x = snowCanvas.width + 5;

    snowCtx.beginPath();
    snowCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    snowCtx.fill();
  }
}

const fwCanvas = document.getElementById('fireworks-canvas');
const fwCtx = fwCanvas.getContext('2d');
let particles = [];
let fwRunning = false;
const FW_COLORS = ['#ffd166', '#ff4d5a', '#38e49c', '#56ccf2', '#fff4cc', '#ff9e2c'];

function resizeFireworks() {
  fwCanvas.width = window.innerWidth;
  fwCanvas.height = window.innerHeight;
}

function launchSingleFirework(x, y) {
  const color = FW_COLORS[Math.floor(Math.random() * FW_COLORS.length)];
  const count = isMobile() ? 22 : 44;
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.18;
    const speed = Math.random() * 4.8 + 1.8;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      decay: Math.random() * 0.018 + 0.014,
      size: Math.random() * 2.6 + 1.4,
      color,
    });
  }
  if (!fwRunning) {
    fwRunning = true;
    requestAnimationFrame(animateFireworks);
  }
}

function launchFireworksShow(bursts = 5) {
  const actualBursts = isMobile() ? Math.min(bursts, 4) : bursts;
  for (let i = 0; i < actualBursts; i++) {
    setTimeout(() => {
      SFX.firework();
      launchSingleFirework(
        window.innerWidth * (0.15 + Math.random() * 0.7),
        window.innerHeight * (0.14 + Math.random() * 0.44)
      );
    }, i * 220);
  }
}

function animateFireworks() {
  fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
  const mobile = isMobile();

  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.06;
    p.vx *= 0.985;
    p.alpha -= p.decay;
    if (p.alpha <= 0) {
      particles.splice(i, 1);
      continue;
    }
    fwCtx.globalAlpha = p.alpha;
    fwCtx.beginPath();
    fwCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    fwCtx.fillStyle = p.color;
    if (!mobile) {
      fwCtx.shadowBlur = 10;
      fwCtx.shadowColor = p.color;
    }
    fwCtx.fill();
  }
  fwCtx.globalAlpha = 1;
  fwCtx.shadowBlur = 0;

  if (particles.length > 0) {
    requestAnimationFrame(animateFireworks);
  } else {
    fwRunning = false;
  }
}

resizeSnow();
requestAnimationFrame(animateSnow);
resizeFireworks();

let resizeDebounceTimer = null;
window.addEventListener('resize', () => {
  clearTimeout(resizeDebounceTimer);
  resizeDebounceTimer = setTimeout(() => {
    if (isIntroVisible()) initWinterScene();
    resizeSnow();
    resizeFireworks();
    resizeOutroCanvas();
    resizeForestStage();
  }, 150);
});

// =======================================================
//  14. БЕСШОВНЫЙ ПОЛНОЭКРАННЫЙ ФИНАЛ:
//      0–2с Затишье → 2–4с Нарастание → 2026→2027 + Лес из интро + Салют
// =======================================================
const outroCanvas = document.getElementById('outro-canvas');
const outroCtx = outroCanvas.getContext('2d');
const outroYearWrap = document.getElementById('outro-year-wrap');
const outroYear = document.getElementById('outro-year');
const yearReelTrack = document.getElementById('year-reel-track');
const outroCredits = document.getElementById('outro-credits');

let outroRaf = null;
let outroActive = false;
let outroStart = 0;
let outroTimers = [];
let outroStars = [];
let outroLightLines = [];
let outroSnow = [];
let outroForestTrees = [];
let outroRockets = [];
let outroSparks = [];
let outroSkyFlash = 0;
let outroLastAutoSalvo = 0;
let outroSavedMusicVol = null;

function resizeOutroCanvas() {
  outroCanvas.width = window.innerWidth;
  outroCanvas.height = window.innerHeight;
}
resizeOutroCanvas();

function outroEaseInOut(t) {
  const c = clamp01(t);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

function clearOutroTimers() {
  outroTimers.forEach((id) => clearTimeout(id));
  outroTimers = [];
}

function initOutroScene() {
  resizeOutroCanvas();
  const W = outroCanvas.width;
  const H = outroCanvas.height;
  const mobile = isMobile();

  // Сотни маленьких звёзд-частиц (проявляются на 2.3–6.0 секунде)
  const starCount = mobile ? 55 : 280;
  outroStars = Array.from({ length: starCount }, () => {
    const ang = Math.random() * Math.PI * 2;
    const dist = 0.06 + Math.random() * 0.62;
    return {
      x: W / 2 + Math.cos(ang) * W * dist,
      y: H * 0.48 + Math.sin(ang) * H * dist,
      r: 0.55 + Math.random() * 1.6,
      delay: 2.3 + Math.random() * 3.4,
      phase: Math.random() * Math.PI * 2,
      speed: 1.4 + Math.random() * 2.6,
      gold: Math.random() < 0.42,
    };
  });

  // Тонкие элегантные световые линии, пробегающие по экрану волнами во время зарядки (2.4–7.0с)
  const lineCount = mobile ? 14 : 28;
  outroLightLines = Array.from({ length: lineCount }, (_, i) => {
    const angle = (i / lineCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
    return {
      angle,
      delay: 2.4 + Math.random() * 3.6,
      duration: 1.2 + Math.random() * 0.9,
      maxDist: Math.max(W, H) * (0.45 + Math.random() * 0.48),
      len: 80 + Math.random() * 180,
      width: 0.8 + Math.random() * 1.4,
      gold: Math.random() < 0.72,
    };
  });

  // Снег: на 0–2 сек замедляется и замирает, а после вспышки 2027 снова мягко идёт
  const snowCount = mobile ? 20 : 85;
  outroSnow = Array.from({ length: snowCount }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    r: 0.9 + Math.random() * 2.0,
    vy: 0.4 + Math.random() * 0.9,
    vx: (Math.random() - 0.5) * 0.35,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.25 + Math.random() * 0.5,
  }));

  // ТОТ САМЫЙ УЗНАВАЕМЫЙ ЛЕС ИЗ ИНТРО:
  // 3D-просека с деревьями по бокам (открытая поляна в центре!) + те же цветные огоньки гирлянд
  const bulbColors = ['#ffd166', '#ff5a79', '#38e8b0', '#fff2c6'];
  const treeCount = mobile ? 18 : 30;
  outroForestTrees = Array.from({ length: treeCount }, (_, i) => {
    const side = i % 2 === 0 ? -1 : 1;
    const z = 190 + (i / treeCount) * 860 + (Math.random() - 0.5) * 40;
    const laneOffset = 0.24 + Math.random() * 0.34;
    const heightFactor = 0.5 + Math.random() * 0.22;
    const bulbs = Array.from({ length: mobile ? 3 : 6 }, () => ({
      rx: (Math.random() - 0.5) * 0.44,
      ry: 0.22 + Math.random() * 0.64,
      color: bulbColors[Math.floor(Math.random() * bulbColors.length)],
      phase: Math.random() * Math.PI * 2,
    }));
    return { side, z, laneOffset, heightFactor, bulbs };
  }).sort((a, b) => b.z - a.z);

  outroRockets = [];
  outroSparks = [];
  outroSkyFlash = 0;
}

function launchWillowRocket(targetXRatio = null, targetYRatio = null) {
  const W = outroCanvas.width;
  const H = outroCanvas.height;
  const x = targetXRatio !== null ? W * targetXRatio : W * (0.14 + Math.random() * 0.72);
  const targetY = targetYRatio !== null ? H * targetYRatio : H * (0.14 + Math.random() * 0.3);
  const palettes = [
    ['#fff6d6', '#ffd166', '#f5a623'],
    ['#ffffff', '#ffe599', '#ff9f43'],
    ['#fff0f3', '#ffd166', '#ff6b8b'],
  ];
  const palette = palettes[Math.floor(Math.random() * palettes.length)];

  outroRockets.push({
    x,
    y: H * 0.88,
    vx: (Math.random() - 0.5) * 1.4,
    vy: -(H * 0.0155 + Math.random() * (H * 0.004)),
    targetY,
    palette,
    trail: [],
  });
}

function burstWillowFirework(x, y, palette) {
  SFX.firework();
  outroSkyFlash = Math.min(1, outroSkyFlash + 0.45);
  const count = isMobile() ? 24 : 84;
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
    const speed = 2.1 + Math.random() * 5.2;
    outroSparks.push({
      x,
      y,
      px: x,
      py: y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 0.7,
      color: palette[Math.floor(Math.random() * palette.length)],
      size: 1.2 + Math.random() * 1.5,
      alpha: 0.95,
      decay: 0.0105 + Math.random() * 0.008,
      twinkle: Math.random() * Math.PI * 2,
    });
  }
}

function launchWillowSalvo(count = 4) {
  const spots = [0.22, 0.78, 0.5, 0.34, 0.66];
  for (let i = 0; i < count; i++) {
    const id = setTimeout(() => {
      if (!outroActive) return;
      launchWillowRocket(spots[i % spots.length] + (Math.random() - 0.5) * 0.08, 0.14 + Math.random() * 0.22);
    }, i * 260);
    outroTimers.push(id);
  }
}

function stopOutroCinema() {
  clearOutroTimers();
  if (outroRaf) {
    cancelAnimationFrame(outroRaf);
    outroRaf = null;
  }
  outroActive = false;
  document.body.classList.remove('is-outro-active', 'outro-controls-ready');
  outroYearWrap.classList.remove('phase-show', 'phase-focus', 'phase-settle');
  outroYear.classList.remove('is-2027', 'sheen-flash');
  yearReelTrack.classList.remove('flipped');
  outroCredits.classList.remove('visible');
  outroCtx.clearRect(0, 0, outroCanvas.width, outroCanvas.height);

  // Возвращаем громкость и фильтр музыки, если вышли с финала раньше
  if (musicFilter) {
    try {
      musicFilter.frequency.value = 20000;
    } catch {}
  }
  if (outroSavedMusicVol !== null) {
    bgMusic.volume = outroSavedMusicVol;
    outroSavedMusicVol = null;
  }
}

// Реалтайм анализатор бита + мягкий фильтр «зарядки» трека в финале
let musicAnalyser = null;
let musicFilter = null;
let musicFreqData = null;
let musicAnalyserTried = false;
let beatRollingAvg = 95;
let lastBeatBurstAt = 0;
let lastGridBeatIdx = -1;
let outroBeatPulse = 0;
let outroChorusStarted = false;
let outroChargeStarted = false;

function ensureMusicAnalyser() {
  if (musicAnalyserTried) return musicAnalyser;
  musicAnalyserTried = true;
  try {
    const ctx = getAudioCtx();
    if (!ctx) return null;
    const src = ctx.createMediaElementSource(bgMusic);
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 20000;
    filter.Q.value = 0.7;
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 256;
    analyser.smoothingTimeConstant = 0.72;
    src.connect(filter);
    filter.connect(analyser);
    analyser.connect(ctx.destination);
    musicFilter = filter;
    musicAnalyser = analyser;
    musicFreqData = new Uint8Array(analyser.frequencyBinCount);
    return musicAnalyser;
  } catch {
    return null;
  }
}

function triggerBeatFirework(strong = false) {
  const W = outroCanvas.width;
  const H = outroCanvas.height;
  const palettes = [
    ['#fff6d6', '#ffd166', '#f5a623'],
    ['#ffffff', '#ffe599', '#ff9f43'],
    ['#fff0f3', '#ffd166', '#ff6b8b'],
  ];
  const palette = palettes[Math.floor(Math.random() * palettes.length)];
  // Чередуем левую и правую половины неба, чтобы взрывы красиво обрамляли 2027
  const sideX = Math.random() < 0.5 ? 0.14 + Math.random() * 0.24 : 0.62 + Math.random() * 0.24;
  const burstY = 0.14 + Math.random() * 0.28;
  outroBeatPulse = Math.min(1, outroBeatPulse + (strong ? 0.95 : 0.6));
  burstWillowFirework(W * sideX, H * burstY, palette);
  if (strong) {
    const otherX = sideX < 0.5 ? 0.66 + Math.random() * 0.2 : 0.14 + Math.random() * 0.2;
    burstWillowFirework(W * otherX, H * (0.16 + Math.random() * 0.22), palettes[0]);
  }
}

function detectBeatAndFire(nowMs) {
  if (bgMusic.paused || !outroChorusStarted) return;
  const minCooldownMs = 480; // темп Last Christmas ~108 BPM (555 мс на бит)

  // 1) Пробуем живой Web Audio анализатор низких частот (бас / бочка)
  if (musicAnalyser && musicFreqData) {
    musicAnalyser.getByteFrequencyData(musicFreqData);
    let bassSum = 0;
    for (let i = 1; i <= 7; i++) bassSum += musicFreqData[i];
    const bass = bassSum / 7;

    if (bass > 4) {
      beatRollingAvg = beatRollingAvg * 0.93 + bass * 0.07;
      if (bass > beatRollingAvg * 1.24 && bass > 118 && nowMs - lastBeatBurstAt > minCooldownMs) {
        lastBeatBurstAt = nowMs;
        triggerBeatFirework(bass > beatRollingAvg * 1.42);
      }
      return;
    }
  }

  // 2) Надёжный фоллбэк: точная сетка 108 BPM, привязанная к bgMusic.currentTime (работает даже на file://!)
  const beatDur = 60 / LAST_CHRISTMAS_BPM;
  const elapsedInChorus = bgMusic.currentTime - LAST_CHRISTMAS_CHORUS_TIME;
  if (elapsedInChorus < 0) return;
  const beatIdx = Math.floor(elapsedInChorus / beatDur);
  if (beatIdx > lastGridBeatIdx) {
    lastGridBeatIdx = beatIdx;
    // Взрыв на каждую сильную долю (раз в 2 бита), а на начало 4-тактной фразы — двойной залп!
    if (beatIdx % 2 === 0 && nowMs - lastBeatBurstAt > minCooldownMs) {
      lastBeatBurstAt = nowMs;
      triggerBeatFirework(beatIdx % 8 === 0);
    }
  }
}

function runOutroCinema() {
  stopOutroCinema();
  initOutroScene();

  document.body.classList.add('is-outro-active');
  void outroYearWrap.offsetWidth;

  outroActive = true;
  outroStart = performance.now();
  outroLastAutoSalvo = 8.4;
  outroSavedMusicVol = settings.musicVolume / 100;
  outroChorusStarted = false;
  outroChargeStarted = false;
  outroBeatPulse = 0;
  beatRollingAvg = 95;
  lastBeatBurstAt = 0;
  lastGridBeatIdx = -1;

  // 2.3s: ДОЛГАЯ ЗАРЯДКА ТРЕКА (7.7 сек до припева: с 10.3с до 18.0с!)
  // Песня начинает тихо пробиваться из глубины, постепенно заряжаясь прямо к моменту 2027!
  outroTimers.push(
    setTimeout(() => {
      if (!outroActive) return;
      outroChargeStarted = true;
      ensureMusicAnalyser();
      if (musicFilter) {
        try {
          musicFilter.frequency.value = 420;
        } catch {}
      }
      const preChorusStart = Math.max(0, LAST_CHRISTMAS_CHORUS_TIME - 7.7);
      try {
        bgMusic.currentTime = preChorusStart;
      } catch {}
      bgMusic.volume = 0.01;
      bgMusic
        .play()
        .then(() => {
          musicPlaying = true;
          updateMusicBtn();
        })
        .catch(() => {});
      SFX.cinemaPulse(220);
    }, 2300)
  );

  // 6.2s: в раскрывшемся звёздном небе над лесом проявляется чистое 2026
  outroTimers.push(
    setTimeout(() => {
      if (!outroActive) return;
      outroYearWrap.classList.add('phase-show');
    }, 6200)
  );

  // 7.8s: плавный кинематографичный наезд на цифру «6» под пик нарастания музыки
  outroTimers.push(
    setTimeout(() => {
      if (!outroActive) return;
      outroYearWrap.classList.remove('phase-show');
      outroYearWrap.classList.add('phase-focus');
    }, 7800)
  );

  // 9.35s: сочное перещёлкивание «6» → «7»!
  outroTimers.push(
    setTimeout(() => {
      if (!outroActive) return;
      yearReelTrack.classList.add('flipped');
      SFX.cinemaPulse(329.63);
    }, 9350)
  );

  // 10.0s: МОМЕНТ «2027» (10.3 + 7.7 = 18.0с!) — ВРЫВАЕТСЯ ПРИПЕВ LAST CHRISTMAS + САЛЮТЫ В БИТ!
  outroTimers.push(
    setTimeout(() => {
      if (!outroActive) return;
      outroYear.classList.add('is-2027', 'sheen-flash');
      outroChorusStarted = true;
      if (musicFilter) {
        try {
          musicFilter.frequency.value = 20000;
        } catch {}
      }
      const targetVol = outroSavedMusicVol !== null ? outroSavedMusicVol : settings.musicVolume / 100;
      bgMusic.volume = targetVol;
      if (bgMusic.paused) {
        try {
          bgMusic.currentTime = LAST_CHRISTMAS_CHORUS_TIME;
        } catch {}
        bgMusic
          .play()
          .then(() => {
            musicPlaying = true;
            updateMusicBtn();
          })
          .catch(() => {});
      }

      triggerBeatFirework(true);
      launchWillowSalvo(2);
    }, 10000)
  );

  // 11.0s: «2027» плавно отъезжает вверх, освобождая место под титры
  outroTimers.push(
    setTimeout(() => {
      if (!outroActive) return;
      outroYearWrap.classList.remove('phase-focus');
      outroYearWrap.classList.add('phase-settle');
    }, 11000)
  );

  // 11.5s: бесшовно проявляется «С НОВЫМ 2027 ГОДОМ! • Ваша группа 1АС1» и прозрачная навигация
  outroTimers.push(
    setTimeout(() => {
      if (!outroActive) return;
      outroCredits.classList.add('visible');
      document.body.classList.add('outro-controls-ready');
    }, 11500)
  );

  outroRaf = requestAnimationFrame(renderOutroCinema);
}

function renderOutroCinema(now) {
  if (!outroActive) return;
  const sec = (now - outroStart) / 1000;
  const W = outroCanvas.width;
  const H = outroCanvas.height;

  // 0–2.2с: супер-плавное затихание песни
  // 2.3–10.0с (7.7 сек!): долгая, атмосферная «зарядка» предприпева (громкость + раскрытие фильтра!)
  // 10.0с+: полный сочный припев Last Christmas!
  if (outroSavedMusicVol !== null) {
    if (sec < 2.25 && !outroChargeStarted) {
      const fadeOut = 1 - outroEaseInOut(sec / 2.2);
      bgMusic.volume = Math.max(0, outroSavedMusicVol * fadeOut);
      if (sec >= 2.2 && !bgMusic.paused) bgMusic.pause();
    } else if (outroChargeStarted && !outroChorusStarted) {
      const chargeT = clamp01((sec - 2.3) / 7.7);
      // Плавное, долгое нарастание от шёпота до ~62% громкости к самому припеву
      const volCurve = 0.03 + Math.pow(chargeT, 1.65) * 0.59;
      bgMusic.volume = Math.min(outroSavedMusicVol, outroSavedMusicVol * volCurve);
      if (musicFilter) {
        try {
          // Плавное раскрытие lowpass-фильтра от 420 Hz до 9500 Hz за 7.7 сек
          musicFilter.frequency.value = 420 + Math.pow(chargeT, 2.0) * 9080;
        } catch {}
      }
    } else if (outroChorusStarted && sec < 10.4) {
      const dropT = outroEaseInOut((sec - 10.0) / 0.3);
      bgMusic.volume = Math.min(outroSavedMusicVol, outroSavedMusicVol * (0.62 + dropT * 0.38));
    }
  }

  // Салют строго В ТАКТ БИТУ Last Christmas (после старта припева на 10.0с)
  outroBeatPulse *= 0.88;
  if (outroChorusStarted && sec > 10.2) {
    detectBeatAndFire(now);
  }

  // Фазы фона (растянуты под 7.7-секундную зарядку):
  // 0–2.3с : погружение в абсолютную темноту (#000)
  // 2.3–6.2с: долгое распространение золотого свечения, световых линий и звёзд
  // 4.8–7.6с: плавное проявление ночного неба и ТОГО САМОГО узнаваемого леса из интро
  // 10.0с+  : золотая вспышка 2027 + припев + салюты в бит
  const riseGlow = outroEaseInOut((sec - 2.3) / 3.8);
  const nightSkyAlpha = outroEaseInOut((sec - 4.4) / 2.2);
  const forestAlpha = outroEaseInOut((sec - 4.8) / 2.4);
  const goldBloom = outroEaseInOut((sec - 9.9) / 1.4);

  outroSkyFlash = Math.max(outroSkyFlash * 0.92, outroBeatPulse * 0.42);

  // Плавное затухание живого леса в абсолютную темноту на 0–1.8с (бесшовный переход с 9-го слайда!)
  const blackoutAlpha = sec < 2.2 ? outroEaseInOut(sec / 1.5) : 1;
  outroCtx.clearRect(0, 0, W, H);
  outroCtx.fillStyle = `rgba(0, 0, 0, ${blackoutAlpha})`;
  outroCtx.fillRect(0, 0, W, H);

  if (nightSkyAlpha > 0.01) {
    outroCtx.save();
    outroCtx.globalAlpha = nightSkyAlpha;
    const skyGrad = outroCtx.createLinearGradient(0, 0, 0, H);
    skyGrad.addColorStop(0, '#040814');
    skyGrad.addColorStop(0.56, '#0a142a');
    skyGrad.addColorStop(1, '#10203e');
    outroCtx.fillStyle = skyGrad;
    outroCtx.fillRect(0, 0, W, H);
    outroCtx.restore();
  }

  // 2. 0–2с: Едва заметная золотая точка в центре → 2–4с: расширение золотого свечения!
  const cx = W / 2;
  const cy = H * 0.45;

  if (sec < 6.8) {
    const dotAppear = easeOutCubic(sec / 0.8);
    const dotFade = 1 - easeOutCubic((sec - 5.5) / 1.2);
    const pulse = 0.8 + 0.2 * Math.sin(sec * 3.8);

    // Распространяющееся золотое свечение из центральной точки (2.3–6.2 сек)
    const spreadR = 14 + riseGlow * Math.max(W, H) * 0.56;
    const spreadGrad = outroCtx.createRadialGradient(cx, cy, 0.5, cx, cy, spreadR);
    spreadGrad.addColorStop(0, `rgba(255, 232, 165, ${(0.55 + riseGlow * 0.35) * dotAppear * dotFade})`);
    spreadGrad.addColorStop(0.18, `rgba(255, 206, 102, ${(0.18 + riseGlow * 0.24) * dotAppear * dotFade})`);
    spreadGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    outroCtx.fillStyle = spreadGrad;
    outroCtx.fillRect(0, 0, W, H);

    // Сама центральная едва заметная золотая точка (0–3.8с)
    const coreFade = 1 - easeOutCubic((sec - 3.0) / 1.1);
    if (coreFade > 0.01) {
      outroCtx.fillStyle = `rgba(255, 224, 138, ${0.85 * dotAppear * coreFade * pulse})`;
      outroCtx.beginPath();
      outroCtx.arc(cx, cy, 2.2 + riseGlow * 3.8, 0, Math.PI * 2);
      outroCtx.fill();
    }
  }

  // 3. 2.4–7.4с: Тонкие световые линии, пробегающие по экрану волнами от центра
  if (sec >= 2.35 && sec <= 7.8) {
    outroCtx.save();
    outroCtx.lineCap = 'round';
    for (let i = 0; i < outroLightLines.length; i++) {
      const ln = outroLightLines[i];
      const p = (sec - ln.delay) / ln.duration;
      if (p <= 0 || p >= 1) continue;
      const e = easeOutCubic(p);
      const env = p < 0.3 ? p / 0.3 : 1 - (p - 0.3) / 0.7;
      const dist = e * ln.maxDist;
      const x1 = cx + Math.cos(ln.angle) * dist;
      const y1 = cy + Math.sin(ln.angle) * dist;
      const x0 = cx + Math.cos(ln.angle) * Math.max(0, dist - ln.len);
      const y0 = cy + Math.sin(ln.angle) * Math.max(0, dist - ln.len);

      const lg = outroCtx.createLinearGradient(x0, y0, x1, y1);
      lg.addColorStop(0, 'rgba(255, 214, 112, 0)');
      lg.addColorStop(
        1,
        ln.gold ? `rgba(255, 224, 140, ${env * 0.72})` : `rgba(220, 238, 255, ${env * 0.6})`
      );
      outroCtx.strokeStyle = lg;
      outroCtx.lineWidth = ln.width;
      outroCtx.beginPath();
      outroCtx.moveTo(x0, y0);
      outroCtx.lineTo(x1, y1);
      outroCtx.stroke();
    }
    outroCtx.restore();
  }

  // 4. Контровое золотое сияние за цифрой 2027 (с 6.15 сек)
  if (goldBloom > 0.01 || outroSkyFlash > 0.01) {
    const glowR = Math.max(W, H) * (0.48 + goldBloom * 0.14);
    const halo = outroCtx.createRadialGradient(cx, H * 0.42, 10, cx, H * 0.42, glowR);
    const a = goldBloom * 0.25 + outroSkyFlash * 0.14;
    halo.addColorStop(0, `rgba(255, 214, 114, ${a})`);
    halo.addColorStop(0.45, `rgba(255, 176, 78, ${a * 0.35})`);
    halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
    outroCtx.fillStyle = halo;
    outroCtx.fillRect(0, 0, W, H);
  }

  // 5. 2–4с+: Сотни маленьких частиц, словно звёзды
  if (sec >= 2.0) {
    for (let i = 0; i < outroStars.length; i++) {
      const st = outroStars[i];
      const appear = easeOutCubic((sec - st.delay) / 0.9);
      if (appear <= 0.01) continue;
      const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(sec * st.speed + st.phase));
      const a = appear * tw * 0.85;
      outroCtx.fillStyle = st.gold ? `rgba(255, 224, 145, ${a})` : `rgba(222, 238, 255, ${a * 0.88})`;
      outroCtx.beginPath();
      outroCtx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
      outroCtx.fill();
    }
  }

  // 6. Ракеты и золотые нити-«ивы» фейерверка
  outroCtx.lineCap = 'round';
  for (let i = outroRockets.length - 1; i >= 0; i--) {
    const rk = outroRockets[i];
    rk.trail.push({ x: rk.x, y: rk.y });
    if (rk.trail.length > 10) rk.trail.shift();
    rk.x += rk.vx;
    rk.y += rk.vy;
    rk.vy += 0.08;

    for (let j = 1; j < rk.trail.length; j++) {
      const a = (j / rk.trail.length) * 0.75;
      outroCtx.strokeStyle = `rgba(255, 222, 138, ${a})`;
      outroCtx.lineWidth = (j / rk.trail.length) * 2.4;
      outroCtx.beginPath();
      outroCtx.moveTo(rk.trail[j - 1].x, rk.trail[j - 1].y);
      outroCtx.lineTo(rk.trail[j].x, rk.trail[j].y);
      outroCtx.stroke();
    }

    if (rk.y <= rk.targetY || rk.vy >= -0.6) {
      burstWillowFirework(rk.x, rk.y, rk.palette);
      outroRockets.splice(i, 1);
    }
  }

  for (let i = outroSparks.length - 1; i >= 0; i--) {
    const sp = outroSparks[i];
    sp.px = sp.x;
    sp.py = sp.y;
    sp.x += sp.vx;
    sp.y += sp.vy;
    sp.vx *= 0.972;
    sp.vy = sp.vy * 0.972 + 0.052;
    sp.alpha -= sp.decay;

    if (sp.alpha <= 0.02) {
      outroSparks.splice(i, 1);
      continue;
    }

    const tw = 0.72 + 0.28 * Math.sin(sec * 16 + sp.twinkle);
    outroCtx.globalAlpha = sp.alpha * tw;
    outroCtx.strokeStyle = sp.color;
    outroCtx.lineWidth = sp.size;
    outroCtx.beginPath();
    outroCtx.moveTo(sp.px, sp.py);
    outroCtx.lineTo(sp.x, sp.y);
    outroCtx.stroke();
  }
  outroCtx.globalAlpha = 1;

  // 7. ТОТ САМЫЙ УЗНАВАЕМЫЙ ЗИМНИЙ ЛЕС ИЗ ИНТРО (холмы + дымка + 3D-просека с елями по бокам!)
  if (forestAlpha > 0.01) {
    const horizonY = H * 0.86;
    const focal = 420;

    outroCtx.save();
    outroCtx.globalAlpha = forestAlpha;

    // Мягкое лунно-золотое свечение на горизонте (точно как в интро)
    const mistGrad = outroCtx.createRadialGradient(cx, horizonY - 30, 15, cx, horizonY - 30, Math.max(W, H) * 0.56);
    mistGrad.addColorStop(0, `rgba(255, 212, 118, ${0.12 + goldBloom * 0.14 + outroSkyFlash * 0.16})`);
    mistGrad.addColorStop(0.45, 'rgba(62, 108, 190, 0.14)');
    mistGrad.addColorStop(1, 'transparent');
    outroCtx.fillStyle = mistGrad;
    outroCtx.fillRect(0, 0, W, H);

    // Дальний снежный холм (#0a1428 — один в один из интро)
    outroCtx.fillStyle = '#0a1428';
    outroCtx.beginPath();
    outroCtx.moveTo(0, horizonY - 22);
    outroCtx.bezierCurveTo(W * 0.28, horizonY - 78, W * 0.62, horizonY - 10, W, horizonY - 56);
    outroCtx.lineTo(W, H);
    outroCtx.lineTo(0, H);
    outroCtx.closePath();
    outroCtx.fill();

    // Ближний снежный склон (#0c182f → #050a16 — один в один из интро)
    const groundGrad = outroCtx.createLinearGradient(0, horizonY - 12, 0, H);
    groundGrad.addColorStop(0, '#0c182f');
    groundGrad.addColorStop(1, '#050a16');
    outroCtx.fillStyle = groundGrad;
    outroCtx.beginPath();
    outroCtx.moveTo(0, horizonY);
    outroCtx.quadraticCurveTo(W * 0.5, horizonY - 24, W, horizonY + 4);
    outroCtx.lineTo(W, H);
    outroCtx.lineTo(0, H);
    outroCtx.closePath();
    outroCtx.fill();

    // 3D-деревья просеки по бокам (открытый центр, атмосферная перспектива, цветные огоньки из интро)
    for (let i = 0; i < outroForestTrees.length; i++) {
      const ct = outroForestTrees[i];
      const scale = focal / ct.z;
      const projX = cx + ct.side * (W * ct.laneOffset * scale * 1.15);
      const baseY = horizonY + 14 + scale * 86;
      const th = H * ct.heightFactor * scale * 0.72;
      const tw = th * 0.48;
      const depth = clamp01(1 - ct.z / 1150);
      const tAlpha = forestAlpha * clamp01((1150 - ct.z) / 280);

      outroCtx.globalAlpha = tAlpha;
      const rCol = Math.round(13 - depth * 8);
      const gCol = Math.round(25 - depth * 12);
      const bCol = Math.round(46 - depth * 22);
      drawPineSilhouette(outroCtx, projX, baseY, tw, th, `rgb(${rCol}, ${gCol}, ${bCol})`);

      // Огоньки гирлянд на елях (загораются вместе с лесом и ярче на 2027)
      const gBright = 0.55 + goldBloom * 0.45;
      for (let j = 0; j < ct.bulbs.length; j++) {
        const b = ct.bulbs[j];
        const bx = projX + b.rx * tw * b.ry;
        const by = baseY - th * (1 - b.ry);
        const br = Math.max(1.2, 2.4 * scale);
        const twk = 0.6 + 0.4 * Math.sin(sec * 3.8 + b.phase);
        outroCtx.globalAlpha = tAlpha * gBright * twk;
        outroCtx.fillStyle = b.color;
        outroCtx.beginPath();
        outroCtx.arc(bx, by, br, 0, Math.PI * 2);
        outroCtx.fill();
      }
    }
    outroCtx.restore();
  }

  // 8. Снег: на 0–1.5 сек плавно останавливается и исчезает (Затишье!), а после 2027 (10.0с) снова мягко падает
  let snowSpeedMul = 0;
  let snowVis = 0;
  if (sec < 1.5) {
    snowSpeedMul = Math.max(0, 1 - sec / 1.2);
    snowVis = Math.max(0, 1 - sec / 1.45);
  } else if (sec > 9.9) {
    const resume = outroEaseInOut((sec - 9.9) / 1.4);
    snowSpeedMul = resume;
    snowVis = resume;
  }

  if (snowVis > 0.01) {
    for (let i = 0; i < outroSnow.length; i++) {
      const sn = outroSnow[i];
      sn.y += sn.vy * snowSpeedMul;
      sn.x += (sn.vx + Math.sin(sec * 1.1 + sn.phase) * 0.22) * snowSpeedMul;
      if (sn.y > H + 6) {
        sn.y = -6;
        sn.x = Math.random() * W;
      }
      if (sn.x < -6) sn.x = W + 6;
      if (sn.x > W + 6) sn.x = -6;
      outroCtx.fillStyle = `rgba(235, 244, 255, ${sn.alpha * snowVis})`;
      outroCtx.beginPath();
      outroCtx.arc(sn.x, sn.y, sn.r, 0, Math.PI * 2);
      outroCtx.fill();
    }
  }

  outroRaf = requestAnimationFrame(renderOutroCinema);
}

document.getElementById('btn-salute').addEventListener('click', () => launchFireworksShow(6));
document.getElementById('btn-finale-salute').addEventListener('click', () => launchFireworksShow(9));
document.getElementById('btn-finale-applause').addEventListener('click', () => triggerApplauseEffect(true));
document.getElementById('btn-outro-replay').addEventListener('click', runOutroCinema);
document.getElementById('btn-outro-salute').addEventListener('click', () => launchWillowSalvo(5));
document.getElementById('btn-outro-applause').addEventListener('click', () => triggerApplauseEffect(true));

// =======================================================
//  15. ГЛОБАЛЬНЫЙ САЛЮТ В ТАКТ МУЗЫКЕ НА ВСЕХ СЛАЙДАХ
// =======================================================
let globalBeatLastAt = 0;
let globalBeatGridIdx = -1;
let globalBeatAvg = 95;

function triggerSiteBeatFirework(strong = false) {
  const W = window.innerWidth;
  const H = window.innerHeight;
  // Деликатные залпы в верхних углах экрана, чтобы не перекрывать текст и карточки
  const leftSide = Math.random() < 0.5;
  const fx = leftSide ? W * (0.08 + Math.random() * 0.18) : W * (0.74 + Math.random() * 0.18);
  const fy = H * (0.1 + Math.random() * 0.22);
  launchSingleFirework(fx, fy);
  if (strong) {
    const fx2 = leftSide ? W * (0.76 + Math.random() * 0.16) : W * (0.08 + Math.random() * 0.16);
    launchSingleFirework(fx2, H * (0.12 + Math.random() * 0.18));
  }
}

let globalBeatRaf = null;

function startGlobalBeatLoop() {
  if (!globalBeatRaf && settings.beatFireworks && !bgMusic.paused && !document.hidden) {
    globalBeatRaf = requestAnimationFrame(globalMusicBeatLoop);
  }
}

bgMusic.addEventListener('play', startGlobalBeatLoop);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) startGlobalBeatLoop();
});

function globalMusicBeatLoop(nowMs) {
  if (document.hidden || !settings.beatFireworks || bgMusic.paused) {
    globalBeatRaf = null;
    return;
  }
  globalBeatRaf = requestAnimationFrame(globalMusicBeatLoop);
  if (isIntroVisible() || getCurrentSlideId() === 'outro') return;

  ensureMusicAnalyser();
  const minGap = isMobile() ? 1650 : 1050; // красиво на сильные доли (каждые ~2–4 бита), без перегруза

  if (musicAnalyser && musicFreqData) {
    musicAnalyser.getByteFrequencyData(musicFreqData);
    let bassSum = 0;
    for (let i = 1; i <= 7; i++) bassSum += musicFreqData[i];
    const bass = bassSum / 7;

    if (bass > 4) {
      globalBeatAvg = globalBeatAvg * 0.94 + bass * 0.06;
      if (bass > globalBeatAvg * 1.26 && bass > 122 && nowMs - globalBeatLastAt > minGap) {
        globalBeatLastAt = nowMs;
        triggerSiteBeatFirework(bass > globalBeatAvg * 1.44);
      }
      return;
    }
  }

  // Надёжный фоллбэк 108 BPM (работает даже на file://)
  const beatDur = 60 / LAST_CHRISTMAS_BPM;
  const beatIdx = Math.floor(bgMusic.currentTime / beatDur);
  if (beatIdx > globalBeatGridIdx) {
    globalBeatGridIdx = beatIdx;
    const step = isMobile() ? 6 : 4;
    if (beatIdx % step === 0 && nowMs - globalBeatLastAt > minGap) {
      globalBeatLastAt = nowMs;
      triggerSiteBeatFirework(beatIdx % (step * 2) === 0);
    }
  }
}

// API для Админ-панели (admin.js)
window.SHOW_APP = {
  MEMES_2026,
  SEP1_PHOTOS,
  TOGETHER_PHOTOS,
  QUIZ_DATA,
  ROULETTE_DATA,
  getFinalePhoto: () => FINALE_PHOTO_SRC,
  setFinalePhoto: (src) => {
    FINALE_PHOTO_SRC = src;
    renderFinaleMedia();
  },
  getChorusTime: () => LAST_CHRISTMAS_CHORUS_TIME,
  setChorusTime: (sec) => {
    const n = Number(sec);
    if (!Number.isNaN(n) && n >= 0) LAST_CHRISTMAS_CHORUS_TIME = n;
  },
  rerenderAll: () => {
    renderMemes2026();
    renderPhotoGrid('sep1-grid', SEP1_PHOTOS);
    renderPhotoGrid('together-grid', TOGETHER_PHOTOS);
    renderFinaleMedia();
    renderDrumIdle();
    if (quizIdx >= QUIZ_DATA.length) quizIdx = Math.max(0, QUIZ_DATA.length - 1);
    if (QUIZ_DATA.length > 0) renderQuiz();
  },
};

// =======================================================
//  16. ЕДИНЫЙ ЖИВОЙ 3D-ЛЕС НА ФОНЕ ВСЕГО ШОУ
//      (бесшовный пролёт камеры между слайдами от интро до финала!)
// =======================================================
const forestStageCanvas = document.getElementById('forest-stage-canvas');
const fCtx = forestStageCanvas.getContext('2d');
let fW = 0;
let fH = 0;
let fStars = [];
let fTrees = [];
let forestCamZ = 0;
let forestTargetCamZ = 0;
let forestCamX = 0;
let forestTargetCamX = 0;
let forestMoodIdx = 0;

// Мягкие оттенки неба/дымки для разных участков пути по лесу
const FOREST_MOODS = [
  { r: 255, g: 212, b: 118, a: 0.16 }, // 0: hero — тёплое золото старта
  { r: 255, g: 208, b: 120, a: 0.16 }, // 1: collage — тёплое золото воспоминаний 1АС1
  { r: 255, g: 205, b: 125, a: 0.14 }, // 2: sep1 — тёплая ностальгия
  { r: 140, g: 235, b: 195, a: 0.13 }, // 3: together — хвойный изумруд
  { r: 255, g: 186, b: 104, a: 0.14 }, // 4: memes2026 — тёплый янтарь
  { r: 255, g: 195, b: 110, a: 0.15 }, // 5: quiz
  { r: 255, g: 120, b: 145, a: 0.15 }, // 6: noise — тёплый рубин оваций
  { r: 255, g: 214, b: 112, a: 0.16 }, // 7: roulette — золотой барабан
  { r: 255, g: 218, b: 130, a: 0.2 },  // 8: finale — предфинальное сияние
];

function resizeForestStage() {
  const mobile = isMobile();
  const scaleRes = mobile ? 0.72 : 1;
  fW = forestStageCanvas.width = Math.round(window.innerWidth * scaleRes);
  fH = forestStageCanvas.height = Math.round(window.innerHeight * scaleRes);

  const starCount = mobile ? 30 : 115;
  fStars = Array.from({ length: starCount }, () => ({
    x: Math.random() * fW,
    y: Math.random() * fH * 0.72,
    r: 0.55 + Math.random() * 1.4,
    phase: Math.random() * Math.PI * 2,
    speed: 1.0 + Math.random() * 2.0,
    gold: Math.random() < 0.25,
  }));

  const bulbColors = ['#ffd166', '#ff5a79', '#38e8b0', '#fff2c6'];
  const treeCount = mobile ? 10 : 26;
  fTrees = Array.from({ length: treeCount }, (_, i) => {
    const side = i % 2 === 0 ? -1 : 1;
    // Оставляем широкую чистую просеку в центре под карточки, а ели красиво обрамляют края!
    const laneOffset = 0.34 + Math.random() * 0.34;
    const zBase = (i / treeCount) * 1200;
    const heightFactor = 0.52 + Math.random() * 0.24;
    const bulbs = Array.from({ length: mobile ? 2 : 5 }, () => ({
      rx: (Math.random() - 0.5) * 0.44,
      ry: 0.22 + Math.random() * 0.64,
      color: bulbColors[Math.floor(Math.random() * bulbColors.length)],
      phase: Math.random() * Math.PI * 2,
    }));
    return { side, laneOffset, zBase, heightFactor, bulbs };
  });
}

function glideForestCameraTo(slideIdx) {
  forestTargetCamZ = slideIdx * 420;
  forestTargetCamX = Math.sin(slideIdx * 1.1) * 28;
  forestMoodIdx = Math.max(0, Math.min(FOREST_MOODS.length - 1, slideIdx));
}

resizeForestStage();

let forestMoodCur = { ...FOREST_MOODS[0] };
let lastForestFrame = 0;

function renderForestStage(now) {
  requestAnimationFrame(renderForestStage);

  // Не тратим GPU, пока вкладка скрыта, активно интро, коллаж или тёмный финал
  const curId = getCurrentSlideId();
  if (document.hidden || isIntroVisible() || curId === 'collage') return;
  if (curId === 'outro' && outroActive && (now - outroStart) / 1000 > 2.2) return;
  if (isMobile() && now - lastForestFrame < 33) return;
  lastForestFrame = now;

  const t = now * 0.001;
  // Мягкое скольжение камеры по лесной просеке при смене слайдов
  forestCamZ += (forestTargetCamZ - forestCamZ) * 0.065;
  forestCamX += (forestTargetCamX - forestCamX) * 0.06;

  const targetMood = FOREST_MOODS[forestMoodIdx] || FOREST_MOODS[0];
  forestMoodCur.r += (targetMood.r - forestMoodCur.r) * 0.04;
  forestMoodCur.g += (targetMood.g - forestMoodCur.g) * 0.04;
  forestMoodCur.b += (targetMood.b - forestMoodCur.b) * 0.04;
  forestMoodCur.a += (targetMood.a - forestMoodCur.a) * 0.04;

  const swayX = Math.sin(t * 0.42) * 10 + forestCamX;
  const swayY = Math.cos(t * 0.35) * 5;
  const horizonY = fH * 0.85 + swayY * 0.35;

  // 1. Ночное зимнее небо (один в один в палитре интро и финала!)
  const skyGrad = fCtx.createLinearGradient(0, 0, 0, fH);
  skyGrad.addColorStop(0, '#040814');
  skyGrad.addColorStop(0.55, '#0a142a');
  skyGrad.addColorStop(1, '#10203e');
  fCtx.fillStyle = skyGrad;
  fCtx.fillRect(0, 0, fW, fH);

  // 2. Мерцающие звёзды
  for (let i = 0; i < fStars.length; i++) {
    const st = fStars[i];
    const tw = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * st.speed + st.phase));
    fCtx.fillStyle = st.gold
      ? `rgba(255, 224, 145, ${tw * 0.62})`
      : `rgba(218, 236, 255, ${tw * 0.55})`;
    fCtx.beginPath();
    fCtx.arc(st.x + swayX * 0.08, st.y, st.r, 0, Math.PI * 2);
    fCtx.fill();
  }

  // 3. Мягкое лунно-золотое свечение у горизонта (меняет оттенок по мере пути по лесу)
  const mistGrad = fCtx.createRadialGradient(
    fW / 2 + swayX * 0.2,
    horizonY - 35,
    15,
    fW / 2 + swayX * 0.2,
    horizonY - 35,
    Math.max(fW, fH) * 0.58
  );
  mistGrad.addColorStop(
    0,
    `rgba(${Math.round(forestMoodCur.r)}, ${Math.round(forestMoodCur.g)}, ${Math.round(forestMoodCur.b)}, ${forestMoodCur.a})`
  );
  mistGrad.addColorStop(0.45, 'rgba(56, 102, 184, 0.13)');
  mistGrad.addColorStop(1, 'transparent');
  fCtx.fillStyle = mistGrad;
  fCtx.fillRect(0, 0, fW, fH);

  // 4. Заснеженные холмы на горизонте (узнаваемые из интро и финала!)
  fCtx.fillStyle = '#0a1428';
  fCtx.beginPath();
  fCtx.moveTo(0, horizonY - 20);
  fCtx.bezierCurveTo(fW * 0.28, horizonY - 74, fW * 0.62, horizonY - 8, fW, horizonY - 52);
  fCtx.lineTo(fW, fH);
  fCtx.lineTo(0, fH);
  fCtx.closePath();
  fCtx.fill();

  const groundGrad = fCtx.createLinearGradient(0, horizonY - 12, 0, fH);
  groundGrad.addColorStop(0, '#0c182f');
  groundGrad.addColorStop(1, '#050a16');
  fCtx.fillStyle = groundGrad;
  fCtx.beginPath();
  fCtx.moveTo(0, horizonY);
  fCtx.quadraticCurveTo(fW * 0.5, horizonY - 22, fW, horizonY + 4);
  fCtx.lineTo(fW, fH);
  fCtx.lineTo(0, fH);
  fCtx.closePath();
  fCtx.fill();

  // 5. Бесконечная 3D-просека из елей по бокам (плавно скользят мимо камеры при переходе слайдов!)
  const focal = 420;
  const visibleTrees = [];
  for (let i = 0; i < fTrees.length; i++) {
    const tr = fTrees[i];
    // Бесшовное зацикливание по Z в диапазоне [70 .. 1270]
    let z = ((tr.zBase - forestCamZ) % 1200 + 1200) % 1200 + 70;
    visibleTrees.push({ tr, z });
  }
  visibleTrees.sort((a, b) => b.z - a.z);

  for (let i = 0; i < visibleTrees.length; i++) {
    const { tr, z } = visibleTrees[i];
    const scale = focal / z;
    const projX = fW / 2 + tr.side * (fW * tr.laneOffset * scale * 1.08) + swayX * Math.min(1.6, scale);
    const baseY = horizonY + 14 + scale * 88;
    const th = fH * tr.heightFactor * scale * 0.78;
    const tw = th * 0.48;

    const depth = clamp01(1 - z / 1270);
    const alpha = clamp01((1270 - z) / 300) * clamp01((z - 70) / 110) * 0.88;
    if (alpha <= 0.01) continue;

    fCtx.save();
    fCtx.globalAlpha = alpha;
    const rCol = Math.round(13 - depth * 8);
    const gCol = Math.round(25 - depth * 12);
    const bCol = Math.round(46 - depth * 22);
    drawPineSilhouette(fCtx, projX, baseY, tw, th, `rgb(${rCol}, ${gCol}, ${bCol})`);

    for (let j = 0; j < tr.bulbs.length; j++) {
      const b = tr.bulbs[j];
      const bx = projX + b.rx * tw * b.ry;
      const by = baseY - th * (1 - b.ry);
      const br = Math.max(1.1, 2.2 * scale);
      const twk = 0.5 + 0.5 * Math.sin(t * 3.2 + b.phase);
      fCtx.globalAlpha = alpha * 0.65 * twk;
      fCtx.fillStyle = b.color;
      fCtx.beginPath();
      fCtx.arc(bx, by, br, 0, Math.PI * 2);
      fCtx.fill();
    }
    fCtx.restore();
  }

  // 6. Деликатная центральная тень-виньетка, чтобы текст и карточки в просеке читались идеально!
  const centerRead = fCtx.createRadialGradient(fW / 2, fH * 0.48, 20, fW / 2, fH * 0.48, Math.max(fW, fH) * 0.56);
  centerRead.addColorStop(0, 'rgba(6, 11, 24, 0.46)');
  centerRead.addColorStop(0.65, 'rgba(6, 11, 24, 0.16)');
  centerRead.addColorStop(1, 'rgba(4, 8, 18, 0.06)');
  fCtx.fillStyle = centerRead;
  fCtx.fillRect(0, 0, fW, fH);
}
requestAnimationFrame(renderForestStage);

// =======================================================
//  17. ПРЕДЗАГРУЗКА ВСЕХ ФОТО И КАДРОВ НА СТАРТОВОМ ЭКРАНЕ
//      (чтобы картинки в квизе и на слайдах открывались МГНОВЕННО!)
// =======================================================
function preloadAllMedia() {
  const box = document.getElementById('preload-box');
  const fill = document.getElementById('preload-fill');
  const pctEl = document.getElementById('preload-pct');
  const labelEl = document.getElementById('preload-label');
  if (!box || !fill || !pctEl || !labelEl) return;

  const urls = new Set();
  MEMES_2026.forEach((x) => x.src && urls.add(x.src));
  SEP1_PHOTOS.forEach((x) => x.src && urls.add(x.src));
  TOGETHER_PHOTOS.forEach((x) => x.src && urls.add(x.src));
  QUIZ_DATA.forEach((x) => x.image && urls.add(x.image));
  for (let i = 1; i <= 18; i++) urls.add(`./assets/collage/${i}.webp`);
  if (FINALE_PHOTO_SRC) urls.add(FINALE_PHOTO_SRC);
  urls.add('./assets/qr-1as1.svg');

  const list = Array.from(urls);
  const total = list.length;
  if (!total) {
    box.hidden = true;
    return;
  }

  let done = 0;
  let finished = false;

  const finishPreload = () => {
    if (finished) return;
    finished = true;
    fill.style.width = '100%';
    pctEl.textContent = '100%';
    labelEl.textContent = '✨ Все фото и кадры готовы!';
    box.classList.add('ready');
    // Перерисовываем текущие сетки, чтобы предзагруженные картинки встали мгновенно
    if (window.SHOW_APP) window.SHOW_APP.rerenderAll();
  };

  const step = () => {
    done++;
    const pct = Math.min(100, Math.round((done / total) * 100));
    if (!finished) {
      fill.style.width = `${pct}%`;
      pctEl.textContent = `${pct}%`;
    }
    if (done >= total) finishPreload();
  };

  list.forEach((src) => {
    const img = new Image();
    img.onload = () => {
      PRELOADED_IMAGES.add(src);
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {}).finally(step);
      } else {
        step();
      }
    };
    img.onerror = step;
    img.src = src;
  });

  // Предзагружаем аудио-отрывки квиза в фоне (не блокируя прогресс-бар)
  QUIZ_DATA.forEach((q) => {
    if (q.audio && !q.audio.startsWith('data:')) {
      const a = new Audio();
      a.preload = 'auto';
      a.src = q.audio;
    }
  });

  // Защитный таймер: даже на очень медленном мобильном интернете через 4.5с показываем «Готово»
  setTimeout(finishPreload, 4500);
}

// =======================================================
//  18. КИНЕМАТОГРАФИЧНЫЙ КОЛЛАЖ 18 ФОТО «1АС1» (25 СЕК)
// =======================================================
const COLLAGE_LAYOUT = [
  { src: './assets/collage/1.webp', x: 3, y: 5, w: 17.5, h: 21, rot: -2.5 },
  { src: './assets/collage/2.webp', x: 21.5, y: 3, w: 15.5, h: 22, rot: 1.8 },
  { src: './assets/collage/3.webp', x: 38, y: 4, w: 18.5, h: 21, rot: -1.4 },
  { src: './assets/collage/4.webp', x: 57.5, y: 3, w: 15.5, h: 22, rot: 2.1 },
  { src: './assets/collage/5.webp', x: 74, y: 5, w: 22, h: 23, rot: -1.8 },
  { src: './assets/collage/9.webp', x: 2.5, y: 28, w: 13.5, h: 42, rot: 1.5, isPortrait: true },
  { src: './assets/collage/6.webp', x: 17, y: 27, w: 17, h: 24, rot: -2.0 },
  { src: './assets/collage/7.webp', x: 35, y: 27, w: 21, h: 25, rot: 1.2 },
  { src: './assets/collage/11.webp', x: 57, y: 27, w: 13, h: 42, rot: -1.6, isPortrait: true },
  { src: './assets/collage/8.webp', x: 71, y: 30, w: 16, h: 21, rot: 2.2 },
  { src: './assets/collage/13.webp', x: 87.5, y: 29, w: 10.5, h: 39, rot: -2.2, isPortrait: true },
  { src: './assets/collage/10.webp', x: 17, y: 53, w: 17.5, h: 21, rot: 1.7 },
  { src: './assets/collage/12.webp', x: 35.5, y: 54, w: 20.5, h: 23, rot: -1.3 },
  { src: './assets/collage/14.webp', x: 71, y: 53, w: 16, h: 21, rot: -1.9 },
  { src: './assets/collage/15.webp', x: 3, y: 72, w: 19, h: 22, rot: -1.5 },
  { src: './assets/collage/16.webp', x: 23, y: 76, w: 20, h: 20, rot: 1.4 },
  { src: './assets/collage/17.webp', x: 44, y: 78, w: 22, h: 19, rot: -1.1 },
  { src: './assets/collage/18.webp', x: 67, y: 75, w: 29, h: 21, rot: 1.6 },
];

// Порядок вылета волн по зонам кадра, чтобы каждая тройка фото приземлялась ровно там, куда сейчас смотрит камера!
const COLLAGE_WAVE_ORDER = [
  [0, 1, 6],   // Волна 1: верх-лево (1, 2, 6)
  [2, 5, 7],   // Волна 2: центр-верх и левый портрет (3, 9, 7)
  [3, 4, 9],   // Волна 3: право-верх (4, 5, 8)
  [8, 10, 13], // Волна 4: правые портреты и центр-право (11, 13, 14)
  [11, 12, 14],// Волна 5: нижний-лево и центр (10, 12, 15)
  [15, 16, 17],// Волна 6: нижний панорамный край (16, 17, 18)
];

const collageSlideEl = document.querySelector('[data-slide-id="collage"]');
const collageStageEl = document.getElementById('collage-stage');
const collageIntroTitle = document.getElementById('collage-intro-title');
const collageMaskOverlay = document.getElementById('collage-mask-overlay');
const btnCollageReplay = document.getElementById('btn-collage-replay');

let collageCards = [];
let collageTimers = [];
let collageExitTimer = null;

function clearCollageTimers() {
  collageTimers.forEach((id) => clearTimeout(id));
  collageTimers = [];
  if (collageExitTimer) {
    clearTimeout(collageExitTimer);
    collageExitTimer = null;
  }
}

function initCollageCards() {
  if (!collageStageEl) return;
  collageStageEl.innerHTML = '';

  const lightboxItems = COLLAGE_LAYOUT.map((item, idx) => ({
    src: item.src,
    emoji: '📸',
    tag: `1АС1 • Момент #${idx + 1}`,
    title: 'Наши моменты 2026',
    desc: `Фото #${idx + 1} из 18 — группа 1АС1`,
    _loaded: true,
  }));

  collageCards = COLLAGE_LAYOUT.map((item, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `collage-card${item.isPortrait ? ' is-portrait' : ''}`;
    btn.setAttribute('aria-label', `Фото группы 1АС1 #${idx + 1}`);

    const dirX = ((idx % 3) - 1) * 90 + (item.x - 50) * 1.4;
    const dirY = (item.y - 45) * 1.5 + (idx % 2 === 0 ? -1 : 1) * 40;
    const fromRot = (item.rot * 2.4).toFixed(1);
    const rotAlt = (item.rot + (idx % 2 === 0 ? 1.1 : -1.1)).toFixed(1);
    const driftX = (idx % 2 === 0 ? 1 : -1) * (2.5 + (idx % 3));
    const driftY = (idx % 3 === 0 ? -1 : 1) * (3 + (idx % 4));

    btn.style.setProperty('--x', `${item.x}%`);
    btn.style.setProperty('--y', `${item.y}%`);
    btn.style.setProperty('--w', `${item.w}%`);
    btn.style.setProperty('--h', `${item.h}%`);
    btn.style.setProperty('--rot', `${item.rot}deg`);
    btn.style.setProperty('--rot-alt', `${rotAlt}deg`);
    btn.style.setProperty('--from-x', `${Math.round(dirX)}px`);
    btn.style.setProperty('--from-y', `${Math.round(dirY)}px`);
    btn.style.setProperty('--from-rot', `${fromRot}deg`);
    btn.style.setProperty('--float-dur', `${(4.6 + (idx % 5) * 0.45).toFixed(2)}s`);
    btn.style.setProperty('--float-delay', `${((idx % 6) * 0.22).toFixed(2)}s`);
    btn.style.setProperty('--drift-x', `${driftX}px`);
    btn.style.setProperty('--drift-y', `${driftY}px`);
    btn.style.zIndex = String(3 + (idx % 5));

    const img = document.createElement('img');
    img.src = item.src;
    img.alt = `Момент 1АС1 #${idx + 1}`;
    img.decoding = 'async';
    img.loading = 'lazy';
    btn.appendChild(img);

    btn.addEventListener('click', () => openLightbox(lightboxItems, idx));
    collageStageEl.appendChild(btn);
    return btn;
  });
}

function exitCollageSeamless() {
  clearCollageTimers();
  document.body.classList.remove('is-collage-active', 'collage-controls-ready');
  if (!collageSlideEl) return;

  collageSlideEl.classList.add('collage-exiting');
  SFX.cinemaPulse(392.0);
  triggerSlideVeil();

  collageExitTimer = setTimeout(() => {
    collageExitTimer = null;
    collageSlideEl.classList.remove('collage-exiting');
    stopCollageShow();
  }, 950);
}

function stopCollageShow() {
  clearCollageTimers();
  document.body.classList.remove('is-collage-active', 'collage-controls-ready');
  if (!collageSlideEl) return;
  collageSlideEl.classList.remove(
    'collage-exiting',
    'phase-cam-1',
    'phase-cam-2',
    'phase-cam-3',
    'phase-dark',
    'phase-pullback',
    'phase-composed',
    'phase-zoom',
    'phase-alive',
    'phase-finale'
  );
  collageIntroTitle?.classList.remove('visible', 'fade-up');
  collageMaskOverlay?.classList.remove('visible', 'settled');
  collageCards.forEach((card) => card.classList.remove('entered'));
}

function runCollageShow() {
  if (!collageSlideEl) return;
  if (!collageCards.length) initCollageCards();
  stopCollageShow();

  // Скрываем верхние и нижние поля с 0-й секунды для полноэкранного эффекта кино
  document.body.classList.add('is-collage-active');

  // Сбрасываем стили без рывка перед стартом 25-секундной сцены
  void collageSlideEl.offsetWidth;

  // 1. 0–2 сек: Чёрный экран и появление надписи «1АС1»
  collageSlideEl.classList.add('phase-dark');
  collageIntroTitle?.classList.add('visible');
  SFX.cinemaPulse(220);

  collageTimers.push(
    setTimeout(() => {
      if (getCurrentSlideId() !== 'collage') return;
      collageIntroTitle?.classList.add('fade-up');
    }, 1750)
  );

  // 2. 2–9.8 сек (Единый бесшовный кадр!):
  //    Камера скользит по зонам коллажа, а волны фото вылетают прямо перед объективом на свои реальные места!
  collageTimers.push(
    setTimeout(() => {
      if (getCurrentSlideId() !== 'collage') return;
      collageSlideEl.classList.add('phase-cam-1');
    }, 2000)
  );
  collageTimers.push(
    setTimeout(() => {
      if (getCurrentSlideId() !== 'collage') return;
      collageSlideEl.classList.remove('phase-cam-1');
      collageSlideEl.classList.add('phase-cam-2');
    }, 4500)
  );
  collageTimers.push(
    setTimeout(() => {
      if (getCurrentSlideId() !== 'collage') return;
      collageSlideEl.classList.remove('phase-cam-2');
      collageSlideEl.classList.add('phase-cam-3');
    }, 7000)
  );

  const waveStarts = [2000, 3250, 4500, 5750, 7000, 8250];
  const waveTones = [261.63, 293.66, 329.63, 349.23, 392.0, 440.0];

  waveStarts.forEach((waveMs, wIdx) => {
    collageTimers.push(
      setTimeout(() => {
        if (getCurrentSlideId() !== 'collage') return;
        SFX.cinemaPulse(waveTones[wIdx % waveTones.length]);
      }, waveMs)
    );

    const indices = COLLAGE_WAVE_ORDER[wIdx] || [];
    indices.forEach((cardIdx, j) => {
      collageTimers.push(
        setTimeout(() => {
          if (getCurrentSlideId() !== 'collage') return;
          collageCards[cardIdx]?.classList.add('entered');
          SFX.tick();
        }, waveMs + j * 180)
      );
    });
  });

  // 3. 9.8–13.5 сек: Бесшовный pull-back той же камеры назад ко всем 18 фото
  collageTimers.push(
    setTimeout(() => {
      if (getCurrentSlideId() !== 'collage') return;
      collageSlideEl.classList.remove('phase-cam-1', 'phase-cam-2', 'phase-cam-3');
      collageSlideEl.classList.add('phase-pullback', 'phase-composed');
      SFX.cinemaPulse(392.0);
    }, 9800)
  );

  // 4. 13.5–19.5 сек: Плавный 3D-тур камеры и оживление всех 18 фото
  collageTimers.push(
    setTimeout(() => {
      if (getCurrentSlideId() !== 'collage') return;
      collageSlideEl.classList.add('phase-zoom', 'phase-alive');
    }, 13500)
  );

  // 5. 19.5–21.5 сек: Плавная «вырезка светом» 1АС1 поверх живых переливающихся фото
  collageTimers.push(
    setTimeout(() => {
      if (getCurrentSlideId() !== 'collage') return;
      collageSlideEl.classList.add('phase-finale');
      collageMaskOverlay?.classList.add('visible');
      SFX.cinemaPulse(329.63);
    }, 19500)
  );

  // 6. 21.5–25 сек: Зажигается чистый золотой контур 1АС1, пробегает луч света + «2026-2027» + салют!
  collageTimers.push(
    setTimeout(() => {
      if (getCurrentSlideId() !== 'collage') return;
      collageMaskOverlay?.classList.add('settled');
      document.body.classList.add('collage-controls-ready');
      SFX.cinemaPulse(440);
      setTimeout(() => SFX.cinemaPulse(554.37), 90);
      setTimeout(() => SFX.cinemaPulse(659.25), 180);
      launchSingleFirework(window.innerWidth * 0.18, window.innerHeight * 0.22);
      launchSingleFirework(window.innerWidth * 0.82, window.innerHeight * 0.22);
    }, 21500)
  );
}

initCollageCards();
btnCollageReplay?.addEventListener('click', runCollageShow);

// Инициализация настроек и слайдов (с поддержкой прямого перехода по QR ?slide=roulette)
syncSettingsUI();
if (INITIAL_SLIDE_ID) {
  refreshActiveSlides(INITIAL_SLIDE_ID);
  glideForestCameraTo(currentSlideIndex);
  if (INITIAL_SLIDE_ID === 'collage') runCollageShow();
  else if (INITIAL_SLIDE_ID === 'outro') runOutroCinema();
} else {
  refreshActiveSlides('hero');
  preloadAllMedia();
}
