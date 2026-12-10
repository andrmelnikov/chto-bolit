const GENERAL_QUESTIONS = [
  { id: "age_18_60", text: "Вам от 18 до 60 лет?", kind: "adult_range" },
  { id: "preg_bf", text: "Вы беременны или кормите грудью?", kind: "flag", flagLabel: "Беременность или грудное вскармливание" },
  { id: "duration_ok", text: "Симптомы появились не больше 5 дней назад?", kind: "duration" },
  { id: "high_fever", text: "Есть температура выше 39 °C или температура выше 38 °C дольше 3 дней?", kind: "flag", flagLabel: "Высокая или затяжная температура" },
  { id: "red_breath_chest", text: "Есть одышка, нехватка воздуха или боль/стеснение в груди?", kind: "flag", flagLabel: "Одышка, нехватка воздуха или боль в груди" },
  { id: "red_neuro_bleed", text: "Есть спутанность сознания, сильная вялость, сыпь при температуре, травма головы или кровь в выделениях?", kind: "flag", flagLabel: "Тревожные неврологические симптомы, сыпь при температуре, травма или кровотечение" }
];

const state = {
  symptoms: [],
  medications: [],
  generalAnswers: {},
  detailAnswers: {}
};

async function init() {
  await loadData();

  if (document.getElementById("catalog-list")) {
    setupCatalogSection();
  }
  if (document.getElementById("run-check-btn")) {
    setupTestPage();
  }
}

async function loadData() {
  const [symRes, medRes] = await Promise.all([
    fetch("data/symptoms.json"),
    fetch("data/medications.json")
  ]);

  state.symptoms = await symRes.json();
  state.medications = await medRes.json();
}

function setupCatalogSection() {
  const tabMeds = document.getElementById("tab-meds");
  const tabSymptoms = document.getElementById("tab-symptoms");
  const filterWrap = document.getElementById("catalog-filter-wrap");
  const filterSelect = document.getElementById("catalog-symptom-filter");
  const catalogList = document.getElementById("catalog-list");
  const symptomsDir = document.getElementById("symptoms-directory");

  filterSelect.innerHTML =
    `<option value="all">Все симптомы / препараты</option>` +
    state.symptoms.map((s) => `<option value="${s.id}">${escapeHtml(s.name)}</option>`).join("");

  function renderMeds() {
    const val = filterSelect.value;
    const list = val === "all"
      ? state.medications
      : state.medications.filter((m) => m.indications.includes(val));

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
    filterWrap.hidden = false;
    catalogList.hidden = false;
    symptomsDir.hidden = true;
    renderMeds();
  });

  tabSymptoms.addEventListener("click", () => {
    tabSymptoms.classList.add("is-active");
    tabMeds.classList.remove("is-active");
    filterWrap.hidden = true;
    catalogList.hidden = true;
    symptomsDir.hidden = false;
    renderSymptoms();
  });

  filterSelect.addEventListener("change", renderMeds);

  renderMeds();
  renderSymptoms();
}

function createTriRow(questionId, questionText, answerMap) {
  const row = document.createElement("div");
  row.className = "qa-row";

  const textEl = document.createElement("div");
  textEl.className = "qa-row__text";
  textEl.textContent = questionText;

  const group = document.createElement("div");
  group.className = "tri-group";

  const options = [
    { val: "yes", label: "Да" },
    { val: "no", label: "Нет" },
    { val: "unknown", label: "Не знаю" }
  ];

  const buttons = [];
  options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "tri-btn" + (answerMap[questionId] === opt.val ? " is-selected" : "");
    btn.textContent = opt.label;
    btn.addEventListener("click", () => {
      answerMap[questionId] = opt.val;
      buttons.forEach((b, idx) => {
        b.classList.toggle("is-selected", options[idx].val === opt.val);
      });
    });
    buttons.push(btn);
    group.appendChild(btn);
  });

  row.append(textEl, group);
  return row;
}

function setupTestPage() {
  const generalContainer = document.getElementById("general-questions-list");
  const detailContainer = document.getElementById("detail-questions-list");
  const runBtn = document.getElementById("run-check-btn");
  const resetBtn = document.getElementById("reset-check-btn");
  const resultPanel = document.getElementById("result-panel");

  function renderQuestions() {
    generalContainer.innerHTML = "";
    GENERAL_QUESTIONS.forEach((q) => {
      generalContainer.appendChild(createTriRow(q.id, q.text, state.generalAnswers));
    });

    detailContainer.innerHTML = "";
    state.symptoms.forEach((s) => {
      detailContainer.appendChild(
        createTriRow(s.id, `Есть ли у вас симптом: «${s.name}»?`, state.detailAnswers)
      );
    });
  }

  function evaluateGeneral() {
    const warnings = [];
    const a = state.generalAnswers;

    if (a.age_18_60 === "no") {
      warnings.push("Возраст вне диапазона 18–60 лет — требуется консультация врача.");
    } else if (a.age_18_60 === "unknown") {
      warnings.push("Возраст не уточнён — для безопасного подбора обратитесь к врачу или фармацевту.");
    }

    if (a.preg_bf === "yes") {
      warnings.push("Беременность или грудное вскармливание — необходима консультация врача.");
    } else if (a.preg_bf === "unknown") {
      warnings.push("Возможная беременность или грудное вскармливание не уточнены — нужна консультация врача.");
    }

    if (a.duration_ok === "no") {
      warnings.push("Симптомы длятся дольше 5 дней — стоит обратиться к врачу.");
    }

    if (a.high_fever === "yes") {
      warnings.push("Высокая или затяжная температура — нужен осмотр врача.");
    }

    if (a.red_breath_chest === "yes") {
      warnings.push("Одышка, нехватка воздуха или боль/стеснение в груди — обратитесь к врачу.");
    }

    if (a.red_neuro_bleed === "yes") {
      warnings.push("Отмечены тревожные признаки («красные флаги») — необходима консультация врача.");
    }

    return warnings;
  }

  runBtn.addEventListener("click", () => {
    resultPanel.hidden = false;

    const warnings = evaluateGeneral();
    if (warnings.length > 0) {
      resultPanel.innerHTML = `
        <div class="notice-doctor">
          <h2>Обратитесь к врачу</h2>
          <p>Подбор препаратов остановлен до выдачи списка по результатам общих вопросов:</p>
          <ul>${warnings.map((w) => `<li>${escapeHtml(w)}</li>`).join("")}</ul>
        </div>
      `;
      return;
    }

    const confirmedSymptomIds = Object.entries(state.detailAnswers)
      .filter(([, ans]) => ans === "yes")
      .map(([id]) => id);

    if (!confirmedSymptomIds.length) {
      resultPanel.innerHTML = `
        <div class="card">
          <h2>Симптомы не отмечены как «Да»</h2>
          <p class="hint">Ответьте «Да» хотя бы на один уточняющий вопрос о симптоме, чтобы подобрать безрецептурные средства.</p>
        </div>
      `;
      return;
    }

    const pregYes = state.generalAnswers.preg_bf === "yes";
    const candidates = state.medications
      .filter((m) => m.otc && (!pregYes || m.pregnancy_allowed))
      .map((med) => ({
        med,
        score: confirmedSymptomIds.filter((sid) => med.indications.includes(sid)).length
      }))
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((x) => x.med);

    const byInn = new Map();
    for (const m of candidates) {
      if (!byInn.has(m.inn)) byInn.set(m.inn, m);
    }
    const finalMeds = Array.from(byInn.values());

    if (!finalMeds.length) {
      resultPanel.innerHTML = `
        <div class="notice-doctor">
          <h2>Обратитесь к врачу</h2>
          <p>Для выбранных симптомов подходящих безрецептурных позиций в базе пока нет. Рекомендуется консультация врача.</p>
        </div>
      `;
      return;
    }

    resultPanel.innerHTML = `
      <div class="card">
        <h2>Безрецептурные средства по отмеченным симптомам</h2>
        <div class="disclaimer">
          <strong>Справочная информация:</strong> сведения носят справочный характер по инструкциям к препаратам и не заменяют консультацию врача или фармацевта.
        </div>
        <div class="cards-grid">${finalMeds.map(renderMedCard).join("")}</div>
      </div>
    `;
  });

  resetBtn.addEventListener("click", () => {
    state.generalAnswers = {};
    state.detailAnswers = {};
    resultPanel.hidden = true;
    resultPanel.innerHTML = "";
    renderQuestions();
  });

  renderQuestions();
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
          От ${med.min_age} лет · Срок без врача: до ${med.max_days_self} дн.
        </div>
        <p class="item-card__text"><strong>Ограничения:</strong> ${escapeHtml(med.contraindications_note)}</p>
        <div class="item-card__source">Источник: ${escapeHtml(med.grls_ref)}</div>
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