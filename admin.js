// =======================================================
//  АДМИН-ПАНЕЛЬ ШОУ 1АС1 (ФОТО, ТЕКСТЫ, КВИЗ, БАРАБАН)
//  Хранение в IndexedDB (поддерживает сотни МБ фото оффлайн!)
// =======================================================
(function () {
  const APP = window.SHOW_APP;
  if (!APP) return;

  const DB_NAME = '1as1_show_admin_db_v1';
  const STORE_NAME = 'state';
  const STATE_KEY = 'overrides';

  // Все редактируемые текстовые элементы на сайте
  const TEXT_FIELDS = [
    { group: 'Шапка и интро', id: 'brand_main', label: 'Название группы в шапке', sel: '.brand-pill > span:nth-child(2)' },
    { group: 'Шапка и интро', id: 'brand_sub', label: 'Подпись в шапке', sel: '.brand-sub' },
    { group: 'Шапка и интро', id: 'intro_title', label: 'Интро — Заголовок ожидания', sel: '.cinema-standby-title' },
    { group: 'Шапка и интро', id: 'intro_greet_title', label: 'Интро — Приветствие', sel: '.winter-greeting-title' },
    { group: 'Шапка и интро', id: 'intro_greet_sub', label: 'Интро — Подпись приветствия', sel: '.winter-greeting-sub' },

    { group: 'Слайд 1 (Титульник)', id: 'hero_tag', label: 'Верхний тег', sel: '[data-slide-id="hero"] .festive-tag' },
    { group: 'Слайд 1 (Титульник)', id: 'mega_title_v2', label: 'Главный заголовок', sel: '[data-slide-id="hero"] .mega-title', multiline: true },
    { group: 'Слайд 1 (Титульник)', id: 'hero_watermark', label: 'Большие цифры на фоне', sel: '.hero-watermark' },

    { group: 'Заголовки слайдов', id: 'memes_title', label: 'Слайд «Мемы» — заголовок', sel: '[data-slide-id="memes2026"] .slide-title' },
    { group: 'Заголовки слайдов', id: 'memes_sub', label: 'Слайд «Мемы» — подзаголовок', sel: '[data-slide-id="memes2026"] .slide-sub' },
    { group: 'Заголовки слайдов', id: 'media_title', label: 'Слайд «Фильмы/Игры» — заголовок', sel: '[data-slide-id="media2026"] .slide-title' },
    { group: 'Заголовки слайдов', id: 'sep1_title', label: 'Слайд «1 сентября» — заголовок', sel: '[data-slide-id="sep1"] .slide-title' },
    { group: 'Заголовки слайдов', id: 'sep1_sub', label: 'Слайд «1 сентября» — подзаголовок', sel: '[data-slide-id="sep1"] .slide-sub' },
    { group: 'Заголовки слайдов', id: 'together_title', label: 'Слайд «Все вместе» — заголовок', sel: '[data-slide-id="together"] .slide-title' },
    { group: 'Заголовки слайдов', id: 'together_sub', label: 'Слайд «Все вместе» — подзаголовок', sel: '[data-slide-id="together"] .slide-sub' },
    { group: 'Заголовки слайдов', id: 'quiz_title', label: 'Слайд «Квиз» — заголовок', sel: '[data-slide-id="quiz"] .slide-title' },
    { group: 'Заголовки слайдов', id: 'noise_title', label: 'Слайд «Шумомер» — заголовок', sel: '[data-slide-id="noise"] .slide-title' },
    { group: 'Заголовки слайдов', id: 'roulette_title', label: 'Слайд «Барабан» — заголовок', sel: '[data-slide-id="roulette"] .slide-title' },
    { group: 'Заголовки слайдов', id: 'qr_url', label: 'Подпись ссылки под QR-кодом', sel: '#qr-url-text' },

    { group: 'Финал и титры', id: 'finale_title', label: 'Финал с фото — заголовок', sel: '.finale-title' },
    { group: 'Финал и титры', id: 'finale_text', label: 'Финал с фото — поздравление', sel: '.finale-text', multiline: true },
    { group: 'Финал и титры', id: 'finale_badge', label: 'Финал с фото — бейдж группы', sel: '.group-badge' },
    { group: 'Финал и титры', id: 'outro_kicker', label: 'Титры 2027 — верхняя строка', sel: '.outro-kicker' },
    { group: 'Финал и титры', id: 'outro_title', label: 'Титры 2027 — главный заголовок', sel: '.outro-title' },
    { group: 'Финал и титры', id: 'outro_sub', label: 'Титры 2027 — подпись', sel: '.outro-sub' },
  ];

  // Сохраняем оригинальные значения на случай сброса
  const DEFAULTS = {
    texts: {},
    chorusTime: APP.getChorusTime(),
    finalePhoto: APP.getFinalePhoto(),
    memes: JSON.parse(JSON.stringify(APP.MEMES_2026)),
    movies: JSON.parse(JSON.stringify(APP.MEDIA_2026.movies)),
    games: JSON.parse(JSON.stringify(APP.MEDIA_2026.games)),
    sep1: JSON.parse(JSON.stringify(APP.SEP1_PHOTOS)),
    together: JSON.parse(JSON.stringify(APP.TOGETHER_PHOTOS)),
    quiz: JSON.parse(JSON.stringify(APP.QUIZ_DATA)),
    roulette: JSON.parse(JSON.stringify(APP.ROULETTE_DATA)),
  };

  TEXT_FIELDS.forEach((f) => {
    const el = document.querySelector(f.sel);
    DEFAULTS.texts[f.id] = el ? el.textContent.trim() : '';
  });

  let customTexts = { ...DEFAULTS.texts };
  let activeTab = 'texts';
  let saveTimer = null;
  let armedPasteTarget = null; // { card, applyFile } для вставки по Ctrl+V

  function armPasteTarget(card, applyFile, label) {
    if (armedPasteTarget?.card) armedPasteTarget.card.classList.remove('paste-armed');
    armedPasteTarget = { card, applyFile, label };
    card.classList.add('paste-armed');
    setStatus(`📋 Выбрано «${label}» — нажми Ctrl+V чтобы вставить фото из буфера!`);
  }

  async function tryPasteFromClipboardAPI(card, applyFile, label) {
    armPasteTarget(card, applyFile, label);
    if (navigator.clipboard && typeof navigator.clipboard.read === 'function') {
      try {
        const items = await navigator.clipboard.read();
        for (const item of items) {
          const imgType = item.types.find((t) => t.startsWith('image/'));
          if (imgType) {
            const blob = await item.getType(imgType);
            await applyFile(blob);
            return;
          }
        }
        setStatus('⚠️ В буфере нет картинки — скопируй фото и нажми Ctrl+V');
        return;
      } catch {
        // Если браузер на file:// блокирует clipboard.read(), ждём Ctrl+V на подсвеченной карточке
      }
    }
    setStatus(`📋 Карточка «${label}» готова — просто нажми Ctrl+V!`);
  }

  document.addEventListener('paste', async (e) => {
    if (!adminModal.classList.contains('open')) return;
    const items = Array.from(e.clipboardData?.items || []);
    const imgItem = items.find((it) => it.type && it.type.startsWith('image/'));
    if (!imgItem) return; // если вставляют обычный текст в input/textarea — не мешаем!

    if (!armedPasteTarget) {
      setStatus('💡 Сначала кликни по нужной карточке фото (или «📋 Вставить»), затем нажми Ctrl+V');
      return;
    }

    e.preventDefault();
    const blob = imgItem.getAsFile();
    if (blob) {
      await armedPasteTarget.applyFile(blob);
    }
  });

  const adminModal = document.getElementById('admin-modal');
  const adminBody = document.getElementById('admin-body');
  const adminStatus = document.getElementById('admin-status');
  const tabBtns = Array.from(document.querySelectorAll('.admin-tab'));

  // ----- IndexedDB обёртка -----
  function openDB() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) return reject(new Error('No IndexedDB'));
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(STORE_NAME)) {
          req.result.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function loadSavedState() {
    try {
      const db = await openDB();
      return await new Promise((resolve) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const req = tx.objectStore(STORE_NAME).get(STATE_KEY);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      });
    } catch {
      try {
        return JSON.parse(localStorage.getItem('1as1_admin_fallback') || 'null');
      } catch {
        return null;
      }
    }
  }

  async function persistState(data) {
    setStatus('⏳ Сохранение...');
    try {
      const db = await openDB();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).put(data, STATE_KEY);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
      setStatus('✅ Сохранено локально');
    } catch {
      try {
        localStorage.setItem('1as1_admin_fallback', JSON.stringify(data));
        setStatus('✅ Сохранено (резерв)');
      } catch {
        setStatus('⚠️ Слишком большой объём для резервного хранилища — сделай Экспорт JSON');
      }
    }
  }

  async function clearSavedState() {
    try {
      const db = await openDB();
      await new Promise((resolve) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).delete(STATE_KEY);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    } catch {}
    localStorage.removeItem('1as1_admin_fallback');
  }

  function setStatus(text) {
    if (adminStatus) adminStatus.textContent = text;
  }

  function collectCurrentState() {
    return {
      texts: { ...customTexts },
      chorusTime: APP.getChorusTime(),
      finalePhoto: APP.getFinalePhoto(),
      memes: APP.MEMES_2026.map(({ _loaded, ...rest }) => rest),
      movies: APP.MEDIA_2026.movies.map(({ _loaded, ...rest }) => rest),
      games: APP.MEDIA_2026.games.map(({ _loaded, ...rest }) => rest),
      sep1: APP.SEP1_PHOTOS.map(({ _loaded, ...rest }) => rest),
      together: APP.TOGETHER_PHOTOS.map(({ _loaded, ...rest }) => rest),
      quiz: APP.QUIZ_DATA.map((q) => ({ ...q, options: [...q.options] })),
      roulette: {
        students: { ...APP.ROULETTE_DATA.students, items: [...APP.ROULETTE_DATA.students.items] },
        teachers: { ...APP.ROULETTE_DATA.teachers, items: [...APP.ROULETTE_DATA.teachers.items] },
      },
    };
  }

  function scheduleSave() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      persistState(collectCurrentState());
    }, 280);
  }

  function replaceArray(target, source) {
    target.length = 0;
    source.forEach((item) => target.push(JSON.parse(JSON.stringify(item))));
  }

  function applyTextsToDOM() {
    TEXT_FIELDS.forEach((f) => {
      const el = document.querySelector(f.sel);
      const val = customTexts[f.id];
      // Применяем только если пользователь реально менял текст и он не пустой (сохраняет HTML-подсветку «2027»!)
      if (el && typeof val === 'string' && val.trim() !== '' && val !== DEFAULTS.texts[f.id]) {
        el.textContent = val;
      }
    });
  }

  function applyState(state) {
    if (!state) return;
    if (state.texts) customTexts = { ...DEFAULTS.texts, ...state.texts };
    if (typeof state.chorusTime === 'number') APP.setChorusTime(state.chorusTime);
    if (state.memes) replaceArray(APP.MEMES_2026, state.memes);
    if (state.movies) replaceArray(APP.MEDIA_2026.movies, state.movies);
    if (state.games) replaceArray(APP.MEDIA_2026.games, state.games);
    if (state.sep1) replaceArray(APP.SEP1_PHOTOS, state.sep1);
    if (state.together) replaceArray(APP.TOGETHER_PHOTOS, state.together);
    if (state.quiz) replaceArray(APP.QUIZ_DATA, state.quiz);
    if (state.roulette?.students?.items) {
      APP.ROULETTE_DATA.students.items = [...state.roulette.students.items];
    }
    if (state.roulette?.teachers?.items) {
      APP.ROULETTE_DATA.teachers.items = [...state.roulette.teachers.items];
    }
    if (typeof state.finalePhoto === 'string') APP.setFinalePhoto(state.finalePhoto);

    applyTextsToDOM();
    APP.rerenderAll();
  }

  // Сжатие загружаемых фото до 1600px (чтобы ТВ и телефоны летали на 60 FPS!)
  function compressImageFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => resolve(reader.result);
        img.onload = () => {
          const maxDim = 1600;
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            if (width >= height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', 0.86));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function readFileAsDataURL(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => resolve(reader.result);
      reader.readAsDataURL(file);
    });
  }

  // ----- РЕНДЕР ВКЛАДОК АДМИНКИ -----
  function renderTab() {
    adminBody.innerHTML = '';
    if (activeTab === 'texts') renderTextsTab();
    else if (activeTab === 'photos') renderPhotosTab();
    else if (activeTab === 'quiz') renderQuizTab();
    else if (activeTab === 'roulette') renderRouletteTab();
  }

  function renderTextsTab() {
    const groups = [...new Set(TEXT_FIELDS.map((f) => f.group))];

    groups.forEach((groupName) => {
      const h = document.createElement('h4');
      h.className = 'admin-section-title';
      h.textContent = groupName;
      adminBody.appendChild(h);

      const grid = document.createElement('div');
      grid.className = 'admin-grid-2';

      TEXT_FIELDS.filter((f) => f.group === groupName).forEach((f) => {
        const card = document.createElement('div');
        card.className = 'admin-card';
        const field = document.createElement('div');
        field.className = 'admin-field';

        const lbl = document.createElement('label');
        lbl.textContent = f.label;
        const input = document.createElement(f.multiline ? 'textarea' : 'input');
        if (!f.multiline) input.type = 'text';
        else input.rows = 2;
        input.value = customTexts[f.id] ?? '';

        input.addEventListener('input', () => {
          customTexts[f.id] = input.value;
          applyTextsToDOM();
          scheduleSave();
        });

        field.append(lbl, input);
        card.appendChild(field);
        grid.appendChild(card);
      });

      adminBody.appendChild(grid);
    });

    // Блок тайминга припева Last Christmas
    const mh = document.createElement('h4');
    mh.className = 'admin-section-title';
    mh.textContent = 'Музыка финала (Last Christmas)';
    adminBody.appendChild(mh);

    const mCard = document.createElement('div');
    mCard.className = 'admin-card';
    mCard.innerHTML = `
      <div class="admin-field">
        <label>Таймкод начала припева в last-christmas.mp3 (в секундах, по умолчанию 18.0)</label>
        <input type="number" step="0.5" min="0" max="240" value="${APP.getChorusTime()}" id="admin-chorus-sec" />
      </div>
    `;
    mCard.querySelector('#admin-chorus-sec').addEventListener('input', (e) => {
      APP.setChorusTime(e.target.value);
      scheduleSave();
    });
    adminBody.appendChild(mCard);
  }

  function createPhotoSlotCard({ label, src, defaultSrc, title, desc, metric, onChange }) {
    const card = document.createElement('div');
    card.className = 'admin-card';

    const head = document.createElement('div');
    head.className = 'admin-card-head';
    head.textContent = label;

    const thumb = document.createElement('div');
    thumb.className = 'admin-thumb';
    thumb.title = 'Кликни и нажми Ctrl+V (или перетащи файл), чтобы вставить фото';
    thumb.style.cursor = 'pointer';
    const renderThumb = (url) => {
      thumb.innerHTML = '';
      const img = new Image();
      img.onload = () => {
        thumb.innerHTML = '';
        thumb.appendChild(img);
      };
      img.onerror = () => {
        thumb.textContent = 'Нет фото — загрузи или вставь (Ctrl+V)';
      };
      img.src = url;
    };
    renderThumb(src);

    const applyImageBlob = async (fileOrBlob) => {
      try {
        setStatus('⏳ Обработка фото...');
        const dataUrl = await compressImageFile(fileOrBlob);
        renderThumb(dataUrl);
        onChange({ src: dataUrl });
        APP.rerenderAll();
        scheduleSave();
      } catch (err) {
        console.error(err);
        setStatus('❌ Не удалось обработать фото');
      }
    };

    // Клик по превью выбирает карточку для Ctrl+V
    thumb.addEventListener('click', () => armPasteTarget(card, applyImageBlob, label));

    // Drag & Drop прямо на превью
    thumb.addEventListener('dragover', (e) => {
      e.preventDefault();
      card.classList.add('paste-armed');
    });
    thumb.addEventListener('dragleave', () => {
      if (armedPasteTarget?.card !== card) card.classList.remove('paste-armed');
    });
    thumb.addEventListener('drop', async (e) => {
      e.preventDefault();
      const file = e.dataTransfer?.files?.[0];
      if (file && file.type.startsWith('image/')) {
        await applyImageBlob(file);
      }
    });

    const actions = document.createElement('div');
    actions.className = 'admin-row-actions';

    const upLabel = document.createElement('label');
    upLabel.className = 'admin-upload-btn';
    upLabel.innerHTML = '📁 Файл <input type="file" accept="image/*" hidden />';
    upLabel.querySelector('input').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      await applyImageBlob(file);
      e.target.value = '';
    });

    const pasteBtn = document.createElement('button');
    pasteBtn.type = 'button';
    pasteBtn.className = 'admin-paste-btn';
    pasteBtn.textContent = '📋 Вставить';
    pasteBtn.title = 'Вставить картинку из буфера обмена (или Ctrl+V)';
    pasteBtn.addEventListener('click', () => tryPasteFromClipboardAPI(card, applyImageBlob, label));

    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'btn-secondary btn-sm';
    resetBtn.textContent = '↺ Стандарт';
    resetBtn.addEventListener('click', () => {
      renderThumb(defaultSrc);
      onChange({ src: defaultSrc });
      APP.rerenderAll();
      scheduleSave();
    });

    actions.append(upLabel, pasteBtn, resetBtn);
    card.append(head, thumb, actions);

    if (typeof title === 'string') {
      const fTitle = document.createElement('div');
      fTitle.className = 'admin-field';
      fTitle.innerHTML = `<label>Название</label><input type="text" />`;
      const inp = fTitle.querySelector('input');
      inp.value = title;
      inp.addEventListener('input', () => {
        onChange({ title: inp.value });
        APP.rerenderAll();
        scheduleSave();
      });
      card.appendChild(fTitle);
    }

    if (typeof metric === 'string') {
      const fMetric = document.createElement('div');
      fMetric.className = 'admin-field';
      fMetric.innerHTML = `<label>Бейдж (сборы / копии)</label><input type="text" />`;
      const inp = fMetric.querySelector('input');
      inp.value = metric;
      inp.addEventListener('input', () => {
        onChange({ metric: inp.value });
        APP.rerenderAll();
        scheduleSave();
      });
      card.appendChild(fMetric);
    }

    if (typeof desc === 'string') {
      const fDesc = document.createElement('div');
      fDesc.className = 'admin-field';
      fDesc.innerHTML = `<label>Подпись</label><textarea rows="2"></textarea>`;
      const ta = fDesc.querySelector('textarea');
      ta.value = desc;
      ta.addEventListener('input', () => {
        onChange({ desc: ta.value });
        APP.rerenderAll();
        scheduleSave();
      });
      card.appendChild(fDesc);
    }

    return card;
  }

  function renderPhotosTab() {
    const sections = [
      { title: '📸 Фото группы (1 сентября, Все вместе, Финал)', special: true },
      { title: '😂 Топ-3 мема 2026', arr: APP.MEMES_2026, def: DEFAULTS.memes, prefix: 'Мем' },
      { title: '🎬 Топ-3 фильма 2026', arr: APP.MEDIA_2026.movies, def: DEFAULTS.movies, prefix: 'Фильм', hasMetric: true },
      { title: '🎮 Топ-3 игры 2026', arr: APP.MEDIA_2026.games, def: DEFAULTS.games, prefix: 'Игра', hasMetric: true },
    ];

    sections.forEach((sec) => {
      const h = document.createElement('h4');
      h.className = 'admin-section-title';
      h.textContent = sec.title;
      adminBody.appendChild(h);

      const grid = document.createElement('div');
      grid.className = 'admin-grid';

      if (sec.special) {
        APP.SEP1_PHOTOS.forEach((item, idx) => {
          grid.appendChild(
            createPhotoSlotCard({
              label: `1 сентября #${idx + 1}`,
              src: item.src,
              defaultSrc: DEFAULTS.sep1[idx]?.src || '',
              title: item.title,
              desc: item.desc,
              onChange: (patch) => Object.assign(item, patch),
            })
          );
        });

        APP.TOGETHER_PHOTOS.forEach((item, idx) => {
          grid.appendChild(
            createPhotoSlotCard({
              label: 'Все вместе (главное фото)',
              src: item.src,
              defaultSrc: DEFAULTS.together[idx]?.src || '',
              title: item.title,
              desc: item.desc,
              onChange: (patch) => Object.assign(item, patch),
            })
          );
        });

        grid.appendChild(
          createPhotoSlotCard({
            label: 'Финальное фото (перед титрами)',
            src: APP.getFinalePhoto(),
            defaultSrc: DEFAULTS.finalePhoto,
            onChange: (patch) => {
              if (patch.src) APP.setFinalePhoto(patch.src);
            },
          })
        );
      } else {
        sec.arr.forEach((item, idx) => {
          grid.appendChild(
            createPhotoSlotCard({
              label: `${sec.prefix} #${idx + 1}`,
              src: item.src,
              defaultSrc: sec.def[idx]?.src || '',
              title: item.title,
              desc: item.desc,
              metric: sec.hasMetric ? item.metric || '' : undefined,
              onChange: (patch) => Object.assign(item, patch),
            })
          );
        });
      }

      adminBody.appendChild(grid);
    });
  }

  function renderQuizTab() {
    const topActions = document.createElement('div');
    topActions.className = 'admin-row-actions';
    const addBtn = document.createElement('button');
    addBtn.type = 'button';
    addBtn.className = 'btn-gold btn-sm';
    addBtn.textContent = '+ Добавить новый вопрос';
    addBtn.addEventListener('click', () => {
      APP.QUIZ_DATA.push({
        category: '🎄 Новый вопрос',
        image: '',
        emoji: '✨ 🎬 🎄',
        question: 'Напиши свой вопрос здесь...',
        options: ['Вариант A', 'Вариант B', 'Вариант C'],
        correct: 0,
        note: 'Верно! Отличный ответ!',
      });
      APP.rerenderAll();
      scheduleSave();
      renderTab();
      adminBody.scrollTop = adminBody.scrollHeight;
    });
    topActions.appendChild(addBtn);
    adminBody.appendChild(topActions);

    APP.QUIZ_DATA.forEach((q, idx) => {
      const card = document.createElement('div');
      card.className = 'admin-card';

      const head = document.createElement('div');
      head.className = 'admin-card-head';
      head.innerHTML = `<span>Вопрос #${idx + 1}${q.audio ? ' (🎧 Музыкальный)' : ''}</span>`;

      if (APP.QUIZ_DATA.length > 1) {
        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'btn-danger btn-sm';
        delBtn.textContent = '🗑️ Удалить';
        delBtn.addEventListener('click', () => {
          APP.QUIZ_DATA.splice(idx, 1);
          APP.rerenderAll();
          scheduleSave();
          renderTab();
        });
        head.appendChild(delBtn);
      }

      card.appendChild(head);

      // Медиа превью + загрузка кадра или MP3
      const mediaRow = document.createElement('div');
      mediaRow.className = 'admin-row-actions';

      const applyQuizImg = async (fileOrBlob) => {
        try {
          setStatus('⏳ Обработка кадра...');
          q.image = await compressImageFile(fileOrBlob);
          delete q.audio;
          APP.rerenderAll();
          scheduleSave();
          renderTab();
        } catch (err) {
          console.error(err);
          setStatus('❌ Не удалось обработать кадр');
        }
      };

      const imgUp = document.createElement('label');
      imgUp.className = 'admin-upload-btn';
      imgUp.innerHTML = '🖼️ Файл <input type="file" accept="image/*" hidden />';
      imgUp.querySelector('input').addEventListener('change', async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        await applyQuizImg(file);
        e.target.value = '';
      });

      const imgPaste = document.createElement('button');
      imgPaste.type = 'button';
      imgPaste.className = 'admin-paste-btn';
      imgPaste.textContent = '📋 Вставить кадр';
      imgPaste.addEventListener('click', () => tryPasteFromClipboardAPI(card, applyQuizImg, `Вопрос #${idx + 1}`));

      const audUp = document.createElement('label');
      audUp.className = 'admin-upload-btn';
      audUp.innerHTML = '🎵 MP3 (7 сек) <input type="file" accept="audio/*" hidden />';
      audUp.querySelector('input').addEventListener('change', async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        q.audio = await readFileAsDataURL(file);
        q.audioStart = q.audioStart || 0;
        q.audioDuration = q.audioDuration || 7;
        delete q.image;
        APP.rerenderAll();
        scheduleSave();
        renderTab();
      });

      mediaRow.append(imgUp, imgPaste, audUp);
      if (q.image) {
        const badge = document.createElement('span');
        badge.style.fontSize = '0.78rem';
        badge.style.color = '#6ee7b7';
        badge.textContent = '✅ Кадр прикреплён';
        mediaRow.appendChild(badge);
      } else if (q.audio) {
        const badge = document.createElement('span');
        badge.style.fontSize = '0.78rem';
        badge.style.color = '#ffd166';
        badge.textContent = '🎧 MP3 прикреплён';
        mediaRow.appendChild(badge);
      }
      card.appendChild(mediaRow);

      // Поля вопроса
      const fieldsGrid = document.createElement('div');
      fieldsGrid.className = 'admin-grid-2';

      const mkField = (label, val, onInput, isArea = false) => {
        const wrap = document.createElement('div');
        wrap.className = 'admin-field';
        wrap.innerHTML = `<label>${label}</label>`;
        const el = document.createElement(isArea ? 'textarea' : 'input');
        if (!isArea) el.type = 'text';
        else el.rows = 2;
        el.value = val || '';
        el.addEventListener('input', () => {
          onInput(el.value);
          APP.rerenderAll();
          scheduleSave();
        });
        wrap.appendChild(el);
        return wrap;
      };

      fieldsGrid.appendChild(mkField('Категория', q.category, (v) => (q.category = v)));
      fieldsGrid.appendChild(mkField('Текст вопроса', q.question, (v) => (q.question = v)));
      fieldsGrid.appendChild(mkField('Вариант A', q.options[0], (v) => (q.options[0] = v)));
      fieldsGrid.appendChild(mkField('Вариант B', q.options[1], (v) => (q.options[1] = v)));
      fieldsGrid.appendChild(mkField('Вариант C', q.options[2], (v) => (q.options[2] = v)));

      const corrWrap = document.createElement('div');
      corrWrap.className = 'admin-field';
      corrWrap.innerHTML = `
        <label>Правильный ответ</label>
        <select>
          <option value="0" ${q.correct === 0 ? 'selected' : ''}>A — ${q.options[0] || ''}</option>
          <option value="1" ${q.correct === 1 ? 'selected' : ''}>B — ${q.options[1] || ''}</option>
          <option value="2" ${q.correct === 2 ? 'selected' : ''}>C — ${q.options[2] || ''}</option>
        </select>
      `;
      corrWrap.querySelector('select').addEventListener('change', (e) => {
        q.correct = Number(e.target.value);
        APP.rerenderAll();
        scheduleSave();
      });
      fieldsGrid.appendChild(corrWrap);

      card.appendChild(fieldsGrid);
      card.appendChild(mkField('Комментарий после ответа', q.note, (v) => (q.note = v)));
      adminBody.appendChild(card);
    });
  }

  function renderRouletteTab() {
    const grid = document.createElement('div');
    grid.className = 'admin-grid-2';

    const makeBox = (title, arrRef, setter) => {
      const card = document.createElement('div');
      card.className = 'admin-card';
      const field = document.createElement('div');
      field.className = 'admin-field';
      field.innerHTML = `<label>${title} (каждое предсказание с новой строки)</label>`;
      const ta = document.createElement('textarea');
      ta.rows = 12;
      ta.value = arrRef.join('\n');
      ta.addEventListener('input', () => {
        const lines = ta.value
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean);
        if (lines.length) {
          setter(lines);
          scheduleSave();
        }
      });
      field.appendChild(ta);
      card.appendChild(field);
      return card;
    };

    grid.appendChild(
      makeBox('🎓 Предсказания для студентов', APP.ROULETTE_DATA.students.items, (lines) => {
        APP.ROULETTE_DATA.students.items = lines;
      })
    );
    grid.appendChild(
      makeBox('👩‍🏫 Предсказания для преподавателей', APP.ROULETTE_DATA.teachers.items, (lines) => {
        APP.ROULETTE_DATA.teachers.items = lines;
      })
    );

    adminBody.appendChild(grid);
  }

  // ----- ОТКРЫТИЕ / ЗАКРЫТИЕ / ЭКСПОРТ / ИМПОРТ -----
  function openAdmin() {
    const settingsModalEl = document.getElementById('settings-modal');
    if (settingsModalEl) {
      settingsModalEl.classList.remove('open');
      settingsModalEl.setAttribute('aria-hidden', 'true');
    }
    renderTab();
    adminModal.classList.add('open');
    adminModal.setAttribute('aria-hidden', 'false');
  }

  function closeAdmin() {
    adminModal.classList.remove('open');
    adminModal.setAttribute('aria-hidden', 'true');
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.adminTab;
      tabBtns.forEach((b) => b.classList.toggle('active', b === btn));
      renderTab();
    });
  });

  document.getElementById('btn-open-admin')?.addEventListener('click', openAdmin);
  document.getElementById('admin-close')?.addEventListener('click', closeAdmin);
  adminModal.addEventListener('click', (e) => {
    if (e.target === adminModal) closeAdmin();
  });

  document.getElementById('admin-export')?.addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(collectCurrentState(), null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = '1as1-show-config.json';
    a.click();
    URL.revokeObjectURL(url);
    setStatus('📤 Файл 1as1-show-config.json скачан!');
  });

  document.getElementById('admin-import-input')?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      applyState(parsed);
      await persistState(collectCurrentState());
      renderTab();
      setStatus('📥 Конфиг успешно импортирован!');
    } catch {
      setStatus('❌ Ошибка чтения JSON-файла');
    }
    e.target.value = '';
  });

  document.getElementById('admin-reset')?.addEventListener('click', async () => {
    if (!confirm('Сбросить все загруженные фото и правки текста к стандартным?')) return;
    await clearSavedState();
    applyState(DEFAULTS);
    renderTab();
    setStatus('↺ Всё сброшено к стандарту');
  });

  window.SHOW_ADMIN = { open: openAdmin, close: closeAdmin };

  // Автозагрузка сохранённых правок при старте сайта
  loadSavedState().then((saved) => {
    if (saved) applyState(saved);
  });
})();
