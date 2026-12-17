const BUILTIN_QUIZ = {
  unknownFallbackThreshold: 2,
  categories: {
    head_general: "Голова и общее самочувствие",
    throat_voice: "Горло и голос",
    nose_airways: "Нос и дыхательные пути",
    gi_stomach: "Живот и пищеварение (ЖКТ)",
    allergy_eyes: "Аллергия и глаза",
    skin_muscles_minor: "Кожа, мышцы и мелкие бытовые повреждения",
    other: "Другое / не уверен в категории"
  },
  questions: [
    {
      id: "h_entry",
      category: "head_general",
      isEntryQuestion: true,
      isRedFlag: false,
      text: "Есть ли у вас головная боль?",
      symptomId: "headache",
      redFlagId: null,
      next: { yes: "h_fever", no: "h_fever", unknown: "h_fever" }
    },
    {
      id: "h_fever",
      category: "head_general",
      isEntryQuestion: false,
      isRedFlag: false,
      text: "Температура ниже 38–39 °C?",
      symptomId: "fever_mild",
      redFlagId: null,
      next: { yes: "h_duration_flag", no: "h_duration_flag", unknown: "h_duration_flag" }
    },
    {
      id: "h_duration_flag",
      category: "head_general",
      isEntryQuestion: false,
      isRedFlag: true,
      text: "Симптомы длятся более 5 дней без улучшения?",
      symptomId: null,
      redFlagId: "too_long",
      next: { yes: "STOP_RED_FLAG", no: "END_SURVEY", unknown: "END_SURVEY" }
    },

    {
      id: "tv_entry",
      category: "throat_voice",
      isEntryQuestion: true,
      isRedFlag: false,
      text: "Першит, сухо или больно глотать?",
      symptomId: "sore_throat",
      redFlagId: null,
      next: { yes: "tv_fever", no: "tv_fever", unknown: "tv_fever" }
    },
    {
      id: "tv_fever",
      category: "throat_voice",
      isEntryQuestion: false,
      isRedFlag: false,
      text: "Температура ниже 38–39 °C?",
      symptomId: "fever_mild",
      redFlagId: null,
      next: { yes: "tv_duration_flag", no: "tv_duration_flag", unknown: "tv_duration_flag" }
    },
    {
      id: "tv_duration_flag",
      category: "throat_voice",
      isEntryQuestion: false,
      isRedFlag: true,
      text: "Симптомы длятся более 5 дней без улучшения?",
      symptomId: null,
      redFlagId: "too_long",
      next: { yes: "STOP_RED_FLAG", no: "END_SURVEY", unknown: "END_SURVEY" }
    },

    {
      id: "na_entry",
      category: "nose_airways",
      isEntryQuestion: true,
      isRedFlag: false,
      text: "Есть ли насморк или заложенность носа?",
      symptomId: "runny_nose",
      redFlagId: null,
      next: { yes: "na_cough", no: "na_cough", unknown: "na_cough" }
    },
    {
      id: "na_cough",
      category: "nose_airways",
      isEntryQuestion: false,
      isRedFlag: false,
      text: "Есть ли лёгкий кашель?",
      symptomId: "cough",
      redFlagId: null,
      next: { yes: "na_sob_flag", no: "na_sob_flag", unknown: "na_sob_flag" }
    },
    {
      id: "na_sob_flag",
      category: "nose_airways",
      isEntryQuestion: false,
      isRedFlag: true,
      text: "Есть ли одышка или нехватка воздуха?",
      symptomId: null,
      redFlagId: "shortness_of_breath",
      next: { yes: "STOP_RED_FLAG", no: "END_SURVEY", unknown: "END_SURVEY" }
    },

    {
      id: "gs_entry",
      category: "gi_stomach",
      isEntryQuestion: true,
      isRedFlag: false,
      text: "Есть ли изжога или жжение за грудиной?",
      symptomId: "heartburn",
      redFlagId: null,
      next: { yes: "gs_duration_flag", no: "gs_duration_flag", unknown: "gs_duration_flag" }
    },
    {
      id: "gs_duration_flag",
      category: "gi_stomach",
      isEntryQuestion: false,
      isRedFlag: true,
      text: "Симптомы длятся более 5 дней без улучшения?",
      symptomId: null,
      redFlagId: "too_long",
      next: { yes: "STOP_RED_FLAG", no: "gs_bleeding_flag", unknown: "gs_bleeding_flag" }
    },
    {
      id: "gs_bleeding_flag",
      category: "gi_stomach",
      isEntryQuestion: false,
      isRedFlag: true,
      text: "Есть ли кровь в стуле, рвоте или других выделениях?",
      symptomId: null,
      redFlagId: "bleeding",
      next: { yes: "STOP_RED_FLAG", no: "END_SURVEY", unknown: "END_SURVEY" }
    },

    {
      id: "ae_entry",
      category: "allergy_eyes",
      isEntryQuestion: true,
      isRedFlag: false,
      text: "Зуд в носу/глазах, слезотечение или покраснение глаз?",
      symptomId: "mild_allergy",
      redFlagId: null,
      next: { yes: "ae_sob_flag", no: "ae_sob_flag", unknown: "ae_sob_flag" }
    },
    {
      id: "ae_sob_flag",
      category: "allergy_eyes",
      isEntryQuestion: false,
      isRedFlag: true,
      text: "Есть ли одышка или нехватка воздуха?",
      symptomId: null,
      redFlagId: "shortness_of_breath",
      next: { yes: "STOP_RED_FLAG", no: "END_SURVEY", unknown: "END_SURVEY" }
    },

    {
      id: "sm_entry",
      category: "skin_muscles_minor",
      isEntryQuestion: true,
      isRedFlag: false,
      text: "Есть ли лёгкий зуд или единичные высыпания?",
      symptomId: "skin_itch",
      redFlagId: null,
      next: { yes: "sm_muscle", no: "sm_muscle", unknown: "sm_muscle" }
    },
    {
      id: "sm_muscle",
      category: "skin_muscles_minor",
      isEntryQuestion: false,
      isRedFlag: false,
      text: "Есть ли мышечная боль или крепатура?",
      symptomId: "muscle_pain",
      redFlagId: null,
      next: { yes: "sm_rash_fever_flag", no: "sm_rash_fever_flag", unknown: "sm_rash_fever_flag" }
    },
    {
      id: "sm_rash_fever_flag",
      category: "skin_muscles_minor",
      isEntryQuestion: false,
      isRedFlag: true,
      text: "Есть ли сыпь на фоне повышенной температуры?",
      symptomId: null,
      redFlagId: "rash_with_fever",
      next: { yes: "STOP_RED_FLAG", no: "END_SURVEY", unknown: "END_SURVEY" }
    },

    {
      id: "ot_entry",
      category: "other",
      isEntryQuestion: true,
      isRedFlag: false,
      text: "Есть ли у вас какое-либо недомогание, которое вы хотите разобрать?",
      symptomId: null,
      redFlagId: null,
      next: { yes: "ot_sob_flag", no: "ot_sob_flag", unknown: "ot_sob_flag" }
    },
    {
      id: "ot_sob_flag",
      category: "other",
      isEntryQuestion: false,
      isRedFlag: true,
      text: "Есть ли одышка или нехватка воздуха?",
      symptomId: null,
      redFlagId: "shortness_of_breath",
      next: { yes: "STOP_RED_FLAG", no: "END_SURVEY", unknown: "END_SURVEY" }
    }
  ]
};

const BUILTIN_MEDICATIONS = [
  {
    id: "paracetamol_tab",
    inn: "Парацетамол",
    trade_names: ["Парацетамол", "Эффералган", "Панадол"],
    form: "Таблетки",
    otc: true,
    min_age: 12,
    pregnancy_allowed: false,
    max_days_self: 3,
    indications: ["fever_mild", "headache", "sore_throat"],
    contraindications_note: "Тяжёлые нарушения функции печени, гиперчувствительность; не превышать суточную дозу и избегать сочетаний с другими парацетамолсодержащими средствами.",
    grls_ref: "Сверить по инструкции ГРЛС"
  },
  {
    id: "ibuprofen_tab",
    inn: "Ибупрофен",
    trade_names: ["Ибупрофен", "Нурофен"],
    form: "Таблетки, покрытые оболочкой",
    otc: true,
    min_age: 12,
    pregnancy_allowed: false,
    max_days_self: 3,
    indications: ["headache", "sore_throat", "fever_mild", "muscle_pain"],
    contraindications_note: "Язвенная болезнь ЖКТ в фазе обострения, тяжёлая почечная/печёночная или сердечная недостаточность, «аспириновая» астма.",
    grls_ref: "Сверить по инструкции ГРЛС"
  },
  {
    id: "xylometazoline_drops",
    inn: "Ксилометазолин",
    trade_names: ["Ксилометазолин капли", "Отривин", "Тизин"],
    form: "Капли назальные",
    otc: true,
    min_age: 18,
    pregnancy_allowed: false,
    max_days_self: 5,
    indications: ["runny_nose"],
    contraindications_note: "Атрофический ринит, закрытоугольная глаукома, выраженный атеросклероз или артериальная гипертензия; не применять дольше указанного в инструкции срока.",
    grls_ref: "Сверить по инструкции ГРЛС"
  },
  {
    id: "phenylephrine_drops",
    inn: "Фенилэфрин",
    trade_names: ["Назол Бэби", "Виброцил капли", "Ирифрин БК"],
    form: "Капли назальные / глазные (сверить лекарственную форму в инструкции)",
    otc: true,
    min_age: 18,
    pregnancy_allowed: false,
    max_days_self: 3,
    indications: ["runny_nose", "mild_allergy"],
    contraindications_note: "Закрытоугольная глаукома, выраженная артериальная гипертензия, тахиаритмии, гиперчувствительность.",
    grls_ref: "Сверить по инструкции ГРЛС"
  },
  {
    id: "olopatadine_eye_drops",
    inn: "Олопатадин",
    trade_names: ["Опатанол", "Олопатадин капли глазные"],
    form: "Капли глазные",
    otc: true,
    min_age: 18,
    pregnancy_allowed: false,
    max_days_self: 5,
    indications: ["mild_allergy"],
    contraindications_note: "Индивидуальная непереносимость компонентов; при ношении контактных линз соблюдать интервал закапывания по инструкции.",
    grls_ref: "Сверить по инструкции ГРЛС"
  },
  {
    id: "hypromellose_eye_drops",
    inn: "Гипромеллоза",
    trade_names: ["Искусственная слеза", "Гипромеллоза-П", "Систейн"],
    form: "Капли глазные увлажняющие",
    otc: true,
    min_age: 18,
    pregnancy_allowed: false,
    max_days_self: 7,
    indications: ["mild_allergy"],
    contraindications_note: "Повышенная чувствительность к компонентам; при сохранении раздражения или боли в глазах обратиться к офтальмологу.",
    grls_ref: "Сверить по инструкции ГРЛС"
  },
  {
    id: "cetirizine_tab",
    inn: "Цетиризин",
    trade_names: ["Цетиризин", "Зиртек", "Цетрин"],
    form: "Таблетки, покрытые плёночной оболочкой",
    otc: true,
    min_age: 6,
    pregnancy_allowed: false,
    max_days_self: 5,
    indications: ["mild_allergy", "runny_nose", "skin_itch"],
    contraindications_note: "Терминальная стадия почечной недостаточности, индивидуальная непереносимость компонентов.",
    grls_ref: "Сверить по инструкции ГРЛС"
  },
  {
    id: "almagel_susp",
    inn: "Алгелдрат + Магния гидроксид",
    trade_names: ["Алмагель", "Маалокс"],
    form: "Суспензия для приёма внутрь",
    otc: true,
    min_age: 10,
    pregnancy_allowed: false,
    max_days_self: 5,
    indications: ["heartburn"],
    contraindications_note: "Выраженное нарушение функции почек, болезнь Альцгеймера, гипофосфатемия; соблюдать интервал с приёмом других лекарств.",
    grls_ref: "Сверить по инструкции ГРЛС"
  },
  {
    id: "dexpanthenol_cream",
    inn: "Декспантенол",
    trade_names: ["Декспантенол", "Бепантен", "Пантенол"],
    form: "Крем / мазь для наружного применения",
    otc: true,
    min_age: 18,
    pregnancy_allowed: false,
    max_days_self: 7,
    indications: ["minor_burn_scrape", "dry_skin"],
    contraindications_note: "Гиперчувствительность к компонентам. Не наносить на глубокие, сильно загрязнённые или мокнущие раны без осмотра врача.",
    grls_ref: "Сверить по инструкции ГРЛС"
  },
  {
    id: "chlorhexidine_sol",
    inn: "Хлоргексидин",
    trade_names: ["Хлоргексидин", "Хлоргексидина биглюконат"],
    form: "Раствор для наружного применения 0,05%",
    otc: true,
    min_age: 18,
    pregnancy_allowed: false,
    max_days_self: 5,
    indications: ["minor_burn_scrape"],
    contraindications_note: "Гиперчувствительность, дерматиты. Избегать попадания в глаза и на слизистые.",
    grls_ref: "Сверить по инструкции ГРЛС"
  },
  {
    id: "dimetindene_gel",
    inn: "Диметинден",
    trade_names: ["Фенистил гель", "Диметинден"],
    form: "Гель для наружного применения",
    otc: true,
    min_age: 18,
    pregnancy_allowed: false,
    max_days_self: 5,
    indications: ["skin_itch", "mild_allergy"],
    contraindications_note: "Гиперчувствительность, закрытоугольная глаукома. Не наносить на обширные участки кожи и не подвергать обработанные места солнцу.",
    grls_ref: "Сверить по инструкции ГРЛС"
  },
  {
    id: "diclofenac_gel",
    inn: "Диклофенак",
    trade_names: ["Вольтарен Эмульгель", "Диклофенак гель", "Ортофен"],
    form: "Гель для наружного применения",
    otc: true,
    min_age: 18,
    pregnancy_allowed: false,
    max_days_self: 7,
    indications: ["muscle_pain"],
    contraindications_note: "Нарушение целостности кожи в месте нанесения, «аспириновая» астма, гиперчувствительность к НПВС.",
    grls_ref: "Сверить по инструкции ГРЛС"
  },
  {
    id: "heparin_gel",
    inn: "Гепарин натрия",
    trade_names: ["Лиотон", "Гепариновая мазь", "Тромблесс"],
    form: "Гель / мазь для наружного применения",
    otc: true,
    min_age: 18,
    pregnancy_allowed: false,
    max_days_self: 7,
    indications: ["bruise_minor"],
    contraindications_note: "Повышенная кровоточивость, тромбоцитопения, повреждённая кожа, открытые раны и язвы.",
    grls_ref: "Сверить по инструкции ГРЛС"
  }
];

const SEX_QUESTION = {
  id: "__sex__",
  text: "Ваш пол?",
  isRedFlag: false,
  symptomId: null,
  redFlagId: null,
  options: [
    { val: "male", label: "Мужчина" },
    { val: "female", label: "Женщина" }
  ]
};

const PREGNANCY_STEP = {
  id: "__pregnancy__",
  text: "Беременность или грудное вскармливание?",
  isRedFlag: true,
  symptomId: null,
  redFlagId: "pregnancy_bf",
  options: [
    { val: "yes", label: "Да" },
    { val: "no", label: "Нет" },
    { val: "unknown", label: "Не знаю" }
  ]
};

const state = {
  symptoms: [],
  medications: BUILTIN_MEDICATIONS,
  redFlags: { flags: [] },
  quiz: BUILTIN_QUIZ,
  sex: null,
  category: null,
  history: [],
  unknownCount: 0,
  confirmedSymptomIds: [],
  freeText: ""
};

async function init() {
  await loadDataSafe();

  if (document.getElementById("catalog-list")) {
    setupCatalogSection();
  }
  if (document.getElementById("category-chips")) {
    setupTestPage();
  }
}

async function loadDataSafe() {
  const results = await Promise.allSettled([
    fetch("data/quiz.json").then((r) => (r.ok ? r.json() : Promise.reject())),
    fetch("data/symptoms.json").then((r) => (r.ok ? r.json() : Promise.reject())),
    fetch("data/red_flags.json").then((r) => (r.ok ? r.json() : Promise.reject())),
    fetch("data/medications.json").then((r) => (r.ok ? r.json() : Promise.reject()))
  ]);

  if (results[0].status === "fulfilled" && results[0].value?.categories && Array.isArray(results[0].value?.questions)) {
    state.quiz = {
      ...results[0].value,
      unknownFallbackThreshold: Number(results[0].value.unknownFallbackThreshold) || 2
    };
  }
  if (results[1].status === "fulfilled" && Array.isArray(results[1].value)) {
    state.symptoms = results[1].value;
  }
  if (results[2].status === "fulfilled" && results[2].value) {
    state.redFlags = results[2].value;
  }
  if (results[3].status === "fulfilled" && Array.isArray(results[3].value) && results[3].value.length) {
    state.medications = results[3].value;
  }
}

function setupCatalogSection() {
  const tabMeds = document.getElementById("tab-meds");
  const tabSymptoms = document.getElementById("tab-symptoms");
  const filterWrap = document.getElementById("catalog-filter-wrap");
  const filterSelect = document.getElementById("catalog-symptom-filter");
  const catalogList = document.getElementById("catalog-list");
  const symptomsDir = document.getElementById("symptoms-directory");

  if (!tabMeds || !tabSymptoms || !filterSelect || !catalogList || !symptomsDir) return;

  filterSelect.innerHTML =
    `<option value="all">Все симптомы / препараты</option>` +
    state.symptoms.map((s) => `<option value="${escapeHtml(s.id)}">${escapeHtml(s.name)}</option>`).join("");

  function renderMeds() {
    const val = filterSelect.value;
    const list = val === "all"
      ? state.medications
      : state.medications.filter((m) => Array.isArray(m.indications) && m.indications.includes(val));

    catalogList.innerHTML = list.length
      ? list.map(renderMedCard).join("")
      : `<p class="hint">По выбранному фильтру позиций пока нет.</p>`;
  }

  function renderSymptoms() {
    symptomsDir.innerHTML = state.symptoms
      .map(
        (s) => `
      <article class="item-card">
        <div>
          <h3 class="item-card__title">${escapeHtml(s.name)}</h3>
          <div class="item-card__meta">Категория: ${escapeHtml(s.group || "Общее")}</div>
          <p class="item-card__text">${escapeHtml(s.description || "")}</p>
        </div>
        <div class="item-card__source">Синонимы: ${escapeHtml((s.synonyms || []).join(", "))}</div>
      </article>
    `
      )
      .join("");
  }

  tabMeds.addEventListener("click", () => {
    tabMeds.classList.add("is-active");
    tabSymptoms.classList.remove("is-active");
    if (filterWrap) filterWrap.hidden = false;
    catalogList.hidden = false;
    symptomsDir.hidden = true;
    renderMeds();
  });

  tabSymptoms.addEventListener("click", () => {
    tabSymptoms.classList.add("is-active");
    tabMeds.classList.remove("is-active");
    if (filterWrap) filterWrap.hidden = true;
    catalogList.hidden = true;
    symptomsDir.hidden = false;
    renderSymptoms();
  });

  filterSelect.addEventListener("change", renderMeds);

  renderMeds();
  renderSymptoms();
}

function setupTestPage() {
  const chipsWrap = document.getElementById("category-chips");
  const questionBlock = document.getElementById("question-block");
  const questionPanel = document.getElementById("question-panel");
  const freeBlock = document.getElementById("free-input-block");
  const problemText = document.getElementById("problem-text");
  const sendBtn = document.getElementById("send-agent-btn");
  const resetBtn = document.getElementById("reset-test-btn");
  const resultPanel = document.getElementById("result-panel");

  const unknownThreshold = Number(state.quiz?.unknownFallbackThreshold) || 2;
  const answersMap = new Map();

  function clearActiveCategoryButtons() {
    chipsWrap.querySelectorAll(".chip-btn").forEach((b) => {
      b.classList.toggle("is-selected", b.dataset.key === state.category);
    });
  }

  function resetSurvey(keepCategory = false) {
    if (!keepCategory) {
      state.category = null;
    }
    answersMap.clear();
    state.sex = null;
    state.history = [];
    state.unknownCount = 0;
    state.confirmedSymptomIds = [];
    state.freeText = "";

    if (problemText) problemText.value = "";
    if (questionBlock) questionBlock.hidden = true;
    if (freeBlock) freeBlock.hidden = true;
    if (resultPanel) {
      resultPanel.hidden = true;
      resultPanel.innerHTML = "";
    }
    if (questionPanel) questionPanel.innerHTML = "";
    clearActiveCategoryButtons();
  }

  function renderCategories() {
    const categories = state.quiz?.categories || {};
    chipsWrap.innerHTML = Object.entries(categories)
      .map(
        ([key, label]) =>
          `<button class="chip-btn" type="button" data-key="${escapeHtml(key)}">${escapeHtml(label)}</button>`
      )
      .join("");

    chipsWrap.querySelectorAll(".chip-btn").forEach((btn) => {
      btn.addEventListener("click", () => selectCategory(btn.dataset.key));
    });
  }

  function selectCategory(key) {
    resetSurvey(true);
    state.category = key;
    clearActiveCategoryButtons();

    const questions = Array.isArray(state.quiz?.questions) ? state.quiz.questions : [];
    const entry = questions.find((q) => q.category === key && q.isEntryQuestion === true);
    if (!entry) {
      triggerFallback("Опишите проблему своими словами.");
      return;
    }

    if (questionBlock) questionBlock.hidden = false;
    syncChain();
  }

  function getQuestionById(id) {
    if (id === SEX_QUESTION.id) return SEX_QUESTION;
    if (id === PREGNANCY_STEP.id) return PREGNANCY_STEP;
    const questions = Array.isArray(state.quiz?.questions) ? state.quiz.questions : [];
    return questions.find((q) => q.id === id) || null;
  }

  function isPregnancyQuestion(q) {
    if (!q) return false;
    if (q.id === PREGNANCY_STEP.id || q.redFlagId === "pregnancy_bf") return true;
    return /беремен|корм/i.test(String(q.text || ""));
  }

  function buildActiveChain() {
    const chain = [SEX_QUESTION];
    const sexAns = answersMap.get(SEX_QUESTION.id);
    if (sexAns !== "male" && sexAns !== "female") {
      state.sex = null;
      return chain;
    }

    state.sex = sexAns;

    const questions = Array.isArray(state.quiz?.questions) ? state.quiz.questions : [];
    let current = questions.find((q) => q.category === state.category && q.isEntryQuestion === true);

    const visited = new Set([SEX_QUESTION.id]);
    let reachedEnd = false;
    let stoppedByRedFlag = false;

    while (current && !visited.has(current.id)) {
      if (isPregnancyQuestion(current) && sexAns !== "female") {
        reachedEnd = true;
        break;
      }

      visited.add(current.id);
      chain.push(current);

      const ans = answersMap.get(current.id);
      if (!ans) break;

      if (current.isRedFlag === true && ans === "yes") {
        stoppedByRedFlag = true;
        break;
      }

      const nextId = current.next?.[ans];
      if (nextId === "STOP_RED_FLAG") {
        stoppedByRedFlag = true;
        break;
      }
      if (!nextId || nextId === "END_SURVEY" || nextId === "end" || !getQuestionById(nextId)) {
        reachedEnd = true;
        break;
      }

      current = getQuestionById(nextId);
    }

    if (reachedEnd && !stoppedByRedFlag && sexAns === "female") {
      chain.push(PREGNANCY_STEP);
    }

    return chain;
  }

  function recomputeStatsFromChain(chain) {
    state.history = [];
    state.unknownCount = 0;
    state.confirmedSymptomIds = [];

    for (const q of chain) {
      const ans = answersMap.get(q.id);
      if (!ans) break;

      state.history.push({ questionId: q.id, text: q.text, answer: ans });

      if (ans === "unknown") {
        state.unknownCount += 1;
      }

      // Поддерживаем старые quiz.json, где symptomId у этих вопросов отсутствует.
      const legacySymptomId = {
        sm_entry: "skin_itch",
        sm_muscle: "muscle_pain",
        gs_entry: "heartburn"
      }[q.id];
      const symptomId = q.symptomId || legacySymptomId;
      if (ans === "yes" && symptomId && !state.confirmedSymptomIds.includes(symptomId)) {
        state.confirmedSymptomIds.push(symptomId);
      }
    }
  }

  function createStepElement(q) {
    const wrapper = document.createElement("div");
    wrapper.className = "qa-step is-entering";
    wrapper.dataset.stepId = q.id;

    const row = document.createElement("div");
    row.className = "qa-row";

    const textEl = document.createElement("div");
    textEl.className = "qa-row__text";
    textEl.textContent = q.text;

    const group = document.createElement("div");
    group.className = "tri-group";

    const opts = q.options || [
      { val: "yes", label: "Да" },
      { val: "no", label: "Нет" },
      { val: "unknown", label: "Не знаю" }
    ];

    opts.forEach((opt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tri-btn";
      btn.dataset.val = opt.val;
      btn.textContent = opt.label;
      btn.addEventListener("click", () => {
        answersMap.set(q.id, opt.val);
        syncChain();
      });
      group.appendChild(btn);
    });

    row.append(textEl, group);
    wrapper.appendChild(row);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        wrapper.classList.remove("is-entering");
      });
    });

    return wrapper;
  }

  function removeStepWithAnimation(el) {
    if (!el || el.classList.contains("is-leaving")) return;
    el.classList.add("is-leaving");
    setTimeout(() => el.remove(), 260);
  }

  function syncChain() {
    if (resultPanel) {
      resultPanel.hidden = true;
      resultPanel.innerHTML = "";
    }
    if (freeBlock) freeBlock.hidden = true;

    const chain = buildActiveChain();
    const nextIds = chain.map((q) => q.id);

    questionPanel.querySelectorAll(".qa-step").forEach((el) => {
      if (!nextIds.includes(el.dataset.stepId)) {
        removeStepWithAnimation(el);
      }
    });

    chain.forEach((q) => {
      let el = questionPanel.querySelector(`.qa-step[data-step-id="${q.id}"]:not(.is-leaving)`);
      if (!el) {
        el = createStepElement(q);
        questionPanel.appendChild(el);
      }

      const currentAns = answersMap.get(q.id);
      el.querySelectorAll(".tri-btn").forEach((btn) => {
        btn.classList.toggle("is-active", btn.dataset.val === currentAns);
      });
    });

    recomputeStatsFromChain(chain);
    evaluateState(chain);
  }

  function evaluateState(chain) {
    for (const q of chain) {
      const ans = answersMap.get(q.id);
      if (!ans) return;

      if (q.isRedFlag === true && ans === "yes") {
        const label = getRedFlagLabel(q.redFlagId);
        if (resultPanel) {
          resultPanel.hidden = false;
          resultPanel.innerHTML = `
            <div class="notice-doctor">
              <h2>Обратитесь к врачу</h2>
              <p>${escapeHtml(label)}. Подбор препаратов остановлен.</p>
            </div>
          `;
        }
        return;
      }
    }

    if (state.unknownCount >= unknownThreshold) {
      triggerFallback("Слишком много неопределённых ответов («Не знаю»). Опишите проблему подробнее.");
      return;
    }

    const lastQ = chain[chain.length - 1];
    const lastAns = lastQ ? answersMap.get(lastQ.id) : null;
    if (!lastQ || !lastAns) return;
    if (lastQ.id === SEX_QUESTION.id) return;

    const nextTarget = lastQ.next?.[lastAns];
    const nextQuestion = getQuestionById(nextTarget);
    // Мужчинам не задаётся вопрос о беременности/ГВ. Если следующий шаг
    // исключён по полу, текущий ответ завершает опрос и должен показать результат.
    const nextStepSkippedForSex =
      nextQuestion && isPregnancyQuestion(nextQuestion) && state.sex !== "female";
    const isLastStep =
      lastQ.id === PREGNANCY_STEP.id ||
      nextStepSkippedForSex ||
      !nextTarget ||
      nextTarget === "END_SURVEY" ||
      nextTarget === "end" ||
      !nextQuestion;

    if (!isLastStep) return;

    const rec = buildLocalRecommendation({
      sex: state.sex,
      category: state.category,
      confirmedSymptomIds: state.confirmedSymptomIds,
      freeText: ""
    });

    if (state.category === "other" && state.confirmedSymptomIds.length === 0) {
      triggerFallback("Опишите ваше недомогание подробнее.");
      return;
    }

    renderRecommendation(rec);
  }

  function getRedFlagLabel(flagId) {
    const flags = state.redFlags?.flags || [];
    return flags.find((f) => f.id === flagId)?.label || flagId || "Тревожный признак";
  }

  function triggerFallback(reasonMessage) {
    if (resultPanel) {
      resultPanel.hidden = false;
      resultPanel.innerHTML = `
        <div class="card">
          <p class="hint">${escapeHtml(reasonMessage)}</p>
        </div>
      `;
    }
    if (freeBlock) freeBlock.hidden = false;
  }

  function inferSymptomsFromFreeText(text) {
    const t = String(text || "").toLowerCase();
    const extra = new Set();
    if (/голов|виск|лоб|мигрен/.test(t)) extra.add("headache");
    if (/температур|жар|зноб/.test(t)) extra.add("fever_mild");
    if (/горл|глот|перш/.test(t)) extra.add("sore_throat");
    if (/нос|насморк|залож/.test(t)) extra.add("runny_nose");
    if (/кашел/.test(t)) extra.add("cough");
    if (/изжог|желуд|живот/.test(t)) extra.add("heartburn");
    if (/аллерг|чиха|слез|глаз/.test(t)) extra.add("mild_allergy");
    if (/зуд|сып|высыпан|чеш/.test(t)) extra.add("skin_itch");
    if (/ожог|ссадин|царапин|порез/.test(t)) extra.add("minor_burn_scrape");
    if (/сух.*кож|шелуш/.test(t)) extra.add("dry_skin");
    if (/мышц|спин|поясниц|крепатур/.test(t)) extra.add("muscle_pain");
    if (/синяк|ушиб/.test(t)) extra.add("bruise_minor");
    return Array.from(extra);
  }

  function buildLocalRecommendation(payload) {
    const baseConfirmed = Array.isArray(payload.confirmedSymptomIds) ? payload.confirmedSymptomIds : [];
    const fromText = inferSymptomsFromFreeText(payload.freeText);
    const confirmed = Array.from(new Set([...baseConfirmed, ...fromText]));

    const nonDrugTips = [];
    const category = payload.category;

    if (confirmed.includes("headache") && !confirmed.includes("fever_mild")) {
      nonDrugTips.push(
        "Если боль лёгкая и началась недавно — сначала попробуйте отдохнуть в тишине, лечь спать или сделать перерыв от экрана.",
        "Выпейте воды и проветрите комнату — лёгкая головная боль иногда связана с усталостью, обезвоживанием или духотой."
      );
    }
    if (confirmed.includes("runny_nose") || confirmed.includes("mild_allergy")) {
      nonDrugTips.push(
        "Промывайте нос изотоническим солевым раствором и поддерживайте влажность воздуха в комнате.",
        "Избегайте контакта с возможным аллергеном и не трите глаза руками."
      );
    }
    if (confirmed.includes("skin_itch") || confirmed.includes("minor_burn_scrape") || confirmed.includes("dry_skin")) {
      nonDrugTips.push(
        "Бережно промойте кожу прохладной водой без агрессивного трения и избегайте расчёсывания.",
        "Следите, не усиливается ли покраснение, отёк или боль и не появилась ли температура."
      );
    }
    if (confirmed.includes("muscle_pain")) {
      nonDrugTips.push(
        "При лёгкой мышечной боли дайте нагрузившейся области отдых и избегайте движений, усиливающих боль.",
        "Если боль возникла после нагрузки, можно приложить холод через ткань на короткое время."
      );
    }
    if (confirmed.includes("heartburn")) {
      nonDrugTips.push(
        "При изжоге избегайте острой, жирной и кислой пищи, не ложитесь сразу после еды.",
        "Ешьте небольшими порциями и пейте воду небольшими глотками."
      );
    }
    if (category === "skin_muscles_minor") {
      if (confirmed.includes("muscle_pain")) {
        nonDrugTips.push(
          "При лёгкой мышечной боли дайте области отдых и временно избегайте движений, усиливающих боль.",
          "После недавней нагрузки можно приложить холод через ткань на короткое время."
        );
      }
    }
    if (nonDrugTips.length === 0 && category === "gi_stomach") {
      nonDrugTips.push(
        "При дискомфорте со стороны ЖКТ пейте достаточно жидкости и временно выбирайте простую пищу небольшими порциями.",
        "Отмечайте, после каких продуктов или действий усиливаются симптомы."
      );
    }
    if (nonDrugTips.length === 0 && category === "skin_muscles_minor") {
      nonDrugTips.push(
        "Берегите раздражённую кожу или болезненную область от трения и чрезмерной нагрузки.",
        "Наблюдайте за изменением симптомов и не наносите средства на повреждённую кожу без инструкции."
      );
    }
    if (nonDrugTips.length === 0) {
      nonDrugTips.push(
        "Дайте организму отдых, соблюдайте питьевой режим и следите за самочувствием."
      );
    }

    const pool = Array.isArray(state.medications) && state.medications.length
      ? state.medications
      : BUILTIN_MEDICATIONS;

    const candidates = pool
      .filter((m) => m.otc === true)
      .map((med) => ({
        med,
        score: confirmed.filter((sid) => Array.isArray(med.indications) && med.indications.includes(sid)).length
      }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((x) => x.med);

    const byInn = new Map();
    for (const m of candidates) {
      if (!byInn.has(m.inn)) byInn.set(m.inn, m);
    }

    return {
      nonDrugTips,
      medications: Array.from(byInn.values())
    };
  }

  function renderRecommendation(data) {
    if (!resultPanel) return;
    const tips = Array.isArray(data?.nonDrugTips) ? data.nonDrugTips : [];
    const meds = Array.isArray(data?.medications) ? data.medications : [];

    const tipsHtml = tips.map((tip) => `<li>${escapeHtml(tip)}</li>`).join("");
    const medsHtml = meds.length
      ? `<div class="cards-grid" style="margin-top: 16px;">${meds.map(renderMedCard).join("")}</div>`
      : "";

    resultPanel.hidden = false;
    resultPanel.innerHTML = `
      <div class="card">
        <h2>Рекомендации</h2>
        <div class="disclaimer">
          Справочная информация по инструкциям ГРЛС и общим принципам заботы о себе. Не заменяет очную консультацию врача.
        </div>
        ${tipsHtml ? `<h3>Способы и привычки</h3><ul>${tipsHtml}</ul>` : ""}
        ${medsHtml}
      </div>
    `;
  }

  if (sendBtn && problemText) {
    sendBtn.addEventListener("click", () => {
      const text = problemText.value.trim();
      state.freeText = text;
      renderRecommendation(buildLocalRecommendation({
        sex: state.sex,
        category: state.category,
        confirmedSymptomIds: state.confirmedSymptomIds,
        freeText: text
      }));
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => resetSurvey(false));
  }

  renderCategories();
}

function renderMedCard(med) {
  const q = encodeURIComponent(med.inn);
  const searchUrl = `https://zdravcity.ru/search/?q=${q}`;
  return `
    <article class="item-card">
      <div>
        <h3 class="item-card__title">${escapeHtml(med.inn)}</h3>
        <div class="item-card__meta">
          Форма: ${escapeHtml(med.form)}<br/>
          Торговые названия: ${escapeHtml((med.trade_names || []).join(", "))}<br/>
          От ${med.min_age} лет · Без врача: до ${med.max_days_self} дн.
        </div>
        <p class="item-card__text"><strong>Ограничения:</strong> ${escapeHtml(med.contraindications_note)}</p>
        <div class="item-card__source">${escapeHtml(med.grls_ref)}</div>
      </div>
      <div>
        <a class="btn btn-secondary btn-sm" href="${searchUrl}" target="_blank" rel="noopener noreferrer">Найти в аптеке</a>
      </div>
    </article>
  `;
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

init();