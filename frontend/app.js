const chatBox = document.getElementById("content-area");
const questionInput = document.getElementById("question");
const sendBtn = document.getElementById("send-btn");
const noticeBar = document.getElementById("notice-bar");
const sidebar = document.getElementById("sidebar");
const sidebarOverlay = document.getElementById("sidebar-overlay");

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let isSending = false;

/* ---------- HELPERS ---------- */
function escapeHtml(str){
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function timeNow(){
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

/* ---------- NOTICE BAR ---------- */
if (localStorage.getItem("oncobot-notice-dismissed") === "1") {
  noticeBar.classList.add("is-hidden");
}
document.getElementById("notice-dismiss-btn").addEventListener("click", () => {
  noticeBar.classList.add("is-hidden");
  localStorage.setItem("oncobot-notice-dismissed", "1");
});

/* ---------- AUTOSIZE TEXTAREA ---------- */
function autosizeTextarea(){
  questionInput.style.height = "auto";
  questionInput.style.height = Math.min(questionInput.scrollHeight, 160) + "px";
}
questionInput.addEventListener("input", autosizeTextarea);

/* ---------- ENTER TO SEND ---------- */
questionInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

/* ---------- SEND BUTTON ---------- */
sendBtn.addEventListener("click", sendMessage);

/* ---------- SMOOTH REVEAL (word-based, respects reduced motion) ---------- */
async function revealResponse(element, html){
  if (prefersReducedMotion) {
    element.innerHTML = html;
    return;
  }
  const temp = document.createElement("div");
  temp.innerHTML = html;
  const plain = temp.innerText;
  const words = plain.split(/(\s+)/);
  let shown = "";
  for (let i = 0; i < words.length; i++) {
    shown += words[i];
    element.innerHTML = marked.parse(shown);
    chatBox.scrollTop = chatBox.scrollHeight;
    await new Promise((r) => setTimeout(r, 14));
  }
  element.innerHTML = html;
}

function createThinkingAnimation(){
  return `
  <div class="thinking-container">
    <div class="thinking-dots"><span></span><span></span><span></span></div>
    <p>Retrieving relevant reference material&hellip;</p>
  </div>`;
}

/* ---------- SEND MESSAGE ---------- */
async function sendMessage(){
  if (isSending) return;

  const question = questionInput.value.trim();
  if (question === "") return;

  // If the panel isn't already a running conversation, start a fresh one.
  if (!chatBox.querySelector(".message-row")) {
    chatBox.innerHTML = "";
  }

  const userRow = document.createElement("div");
  userRow.className = "message-row is-user";
  userRow.innerHTML = `
    <div class="user-message">${escapeHtml(question)}</div>
    <div class="message-meta">${timeNow()}</div>
  `;
  chatBox.appendChild(userRow);

  questionInput.value = "";
  autosizeTextarea();
  isSending = true;
  sendBtn.disabled = true;
  chatBox.scrollTop = chatBox.scrollHeight;

  const botRow = document.createElement("div");
  botRow.className = "message-row is-bot";
  const botBubble = document.createElement("div");
  botBubble.className = "bot-message";
  botBubble.innerHTML = createThinkingAnimation();
  botRow.appendChild(botBubble);
  chatBox.appendChild(botRow);
  chatBox.scrollTop = chatBox.scrollHeight;

  try {
    const response = await fetch("http://127.0.0.1:8000/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question })
    });

    if (!response.ok) {
      throw new Error(`Backend responded with status ${response.status}`);
    }

    const data = await response.json();
    const formatted = marked.parse(data.answer || "No response was returned.");

    await revealResponse(botBubble, formatted);

    const footnote = document.createElement("div");
    footnote.className = "bot-footnote";
    footnote.textContent = "Generated response — confirm anything clinically relevant with your care team.";
    botBubble.appendChild(footnote);

  } catch (error) {
    botBubble.innerHTML = `<p>This assistant couldn't reach its reference service. Check that the backend is running and try again.</p>`;
  }

  isSending = false;
  sendBtn.disabled = false;
  chatBox.scrollTop = chatBox.scrollHeight;
}

/* ---------- QUICK ASK ---------- */
function askQuestion(question){
  questionInput.value = question;
  autosizeTextarea();
  sendMessage();
}

// Delegated listener: catches info-card clicks anywhere in #content-area,
// including cards rendered dynamically by openTab(). No inline onclick,
// no string-escaping issues, works no matter what the query text contains.
chatBox.addEventListener("click", (e) => {
  const card = e.target.closest(".info-card[data-query]");
  if (card) askQuestion(card.dataset.query);
});

/* ---------- TAB CONTENT ---------- */
const TABS = {
  symptoms: {
    title: "Symptom reference",
    intro: "Common symptoms people research before a diagnosis. Select one to see reference information — this is not a way to self-diagnose.",
    cards: [
      ["Respiratory", "Persistent cough", "What are symptoms of lung cancer?"],
      ["General", "Unexplained weight loss", "What causes unexplained weight loss in cancer patients?"],
      ["General", "Ongoing fatigue", "What does cancer-related fatigue feel like?"],
      ["Digestive", "Blood in stool", "What does blood in stool indicate, and when is it linked to cancer?"],
      ["Breast", "A new lump", "What might a breast lump indicate?"],
      ["General", "Chronic, unexplained pain", "When is chronic pain a sign of a cancer diagnosis?"]
    ]
  },
  cancers: {
    title: "Cancer types",
    intro: "An overview of common cancer types, how they develop, and what distinguishes them.",
    cards: [
      ["Type", "Lung cancer", "Explain lung cancer: causes, staging, and outlook."],
      ["Type", "Breast cancer", "Explain breast cancer: causes, staging, and outlook."],
      ["Type", "Skin cancer", "Explain skin cancer: causes, staging, and outlook."],
      ["Type", "Liver cancer", "Explain liver cancer: causes, staging, and outlook."],
      ["Type", "Leukemia", "Explain leukemia: causes, staging, and outlook."],
      ["Type", "Lymphoma", "Explain lymphoma: causes, staging, and outlook."]
    ]
  },
  treatments: {
    title: "Treatment options",
    intro: "How each treatment approach works, what a course of it typically looks like, and when it's used.",
    cards: [
      ["Systemic", "Chemotherapy", "Explain how chemotherapy works and what a typical course looks like."],
      ["Systemic", "Immunotherapy", "Explain how immunotherapy works and who it's typically used for."],
      ["Local", "Radiation therapy", "Explain how radiation therapy works."],
      ["Local", "Surgery", "Explain the role of surgery in cancer treatment."],
      ["Systemic", "Targeted therapy", "Explain how targeted therapy differs from chemotherapy."],
      ["Cellular", "CAR-T therapy", "Explain how CAR-T cell therapy works."]
    ]
  },
  research: {
    title: "Current research",
    intro: "Active areas of oncology research and where the field is moving.",
    cards: [
      ["Diagnostics", "AI-assisted pathology", "Summarize current research on AI-assisted cancer pathology."],
      ["Diagnostics", "Precision oncology", "Summarize current research in precision oncology."],
      ["Genomics", "Genomic medicine", "Summarize current genomic medicine research relevant to cancer."],
      ["Cellular", "CAR-T advances", "Summarize recent advances in CAR-T cell therapy."]
    ]
  }
};

function renderCardGrid(tabKey){
  const tab = TABS[tabKey];
  const cards = tab.cards.map(([tag, label, query]) => `
    <button class="info-card" data-query="${escapeHtml(query)}">
      <span class="card-tag">${escapeHtml(tag)}</span>
      <span>${escapeHtml(label)}</span>
    </button>
  `).join("");

  return `
    <div class="panel-intro">
      <h1>${escapeHtml(tab.title)}</h1>
      <p>${escapeHtml(tab.intro)}</p>
    </div>
    <div class="info-grid">${cards}</div>
  `;
}

function openTab(tabId){
  const pageTitle = document.getElementById("page-title");
  let html = "";

  if (TABS[tabId]) {
    pageTitle.innerText = TABS[tabId].title;
    html = renderCardGrid(tabId);
  }

  else if (tabId === "features") {
    pageTitle.innerText = "How this assistant works";
    html = `
      <div class="panel-intro">
        <h1>How this assistant works</h1>
        <p>This assistant retrieves passages from an oncology reference base before answering, so responses stay grounded in source material rather than open-ended generation.</p>
      </div>
      <div class="info-grid">
        <div class="info-card is-static"><span class="card-tag">Retrieval</span><span>Adjusts retrieval depth per question</span></div>
        <div class="info-card is-static"><span class="card-tag">Retrieval</span><span>Checks and corrects weak matches</span></div>
        <div class="info-card is-static"><span class="card-tag">Reasoning</span><span>Coordinates multi-step reasoning</span></div>
        <div class="info-card is-static"><span class="card-tag">Search</span><span>Combines keyword and semantic search</span></div>
        <div class="info-card is-static"><span class="card-tag">Safety</span><span>Applies medical-content guardrails</span></div>
        <div class="info-card is-static"><span class="card-tag">Memory</span><span>Keeps context across a conversation</span></div>
      </div>
    `;
  }

  else if (tabId === "emergency") {
    pageTitle.innerText = "Emergency warning signs";
    html = `
      <div class="warning-panel">
        <h2>Get immediate medical help if you experience:</h2>
        <ul>
          <li>Severe or uncontrolled bleeding</li>
          <li>Difficulty breathing</li>
          <li>Loss of consciousness</li>
          <li>Severe chest pain</li>
          <li>Sudden neurological symptoms — confusion, slurred speech, or weakness on one side</li>
        </ul>
      </div>
    `;
  }

  else if (tabId === "disclaimer") {
    pageTitle.innerText = "Medical disclaimer";
    html = `
      <div class="warning-panel is-neutral">
        <h2>Medical disclaimer</h2>
        <p>This assistant provides general oncology information for educational purposes. It does not diagnose conditions,
        prescribe treatment, or replace care from a licensed physician or oncologist. If you're experiencing symptoms or
        have concerns about your health, speak with a qualified healthcare provider.</p>
      </div>
    `;
  }

  chatBox.innerHTML = html;

  document.querySelectorAll(".sidebar-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabId);
  });

  if (window.innerWidth < 900) closeSidebar();
}

// Delegated listener for sidebar navigation — one handler, no fragile
// string-matching against onclick attributes.
document.getElementById("sidebar-nav").addEventListener("click", (e) => {
  const btn = e.target.closest(".sidebar-btn[data-tab]");
  if (btn) openTab(btn.dataset.tab);
});

/* ---------- MOBILE SIDEBAR ---------- */
function toggleSidebar(){
  sidebar.classList.toggle("show-sidebar");
  sidebarOverlay.classList.toggle("show-overlay");
}
function closeSidebar(){
  sidebar.classList.remove("show-sidebar");
  sidebarOverlay.classList.remove("show-overlay");
}
document.getElementById("menu-toggle").addEventListener("click", toggleSidebar);
sidebarOverlay.addEventListener("click", toggleSidebar);

/* ---------- SIDEBAR SEARCH ---------- */
const searchInput = document.getElementById("sidebar-search-input");
const searchResultsPanel = document.getElementById("search-results");
const searchWrap = document.getElementById("sidebar-search-wrap");

const NAV_PAGES = [
  { tag: "Safety", label: "Emergency warning signs", tab: "emergency" },
  { tag: "Info", label: "Medical disclaimer", tab: "disclaimer" },
  { tag: "Info", label: "How this assistant works", tab: "features" }
];

function buildSearchIndex(){
  const index = [];
  Object.entries(TABS).forEach(([tabKey, tab]) => {
    tab.cards.forEach(([tag, label, query]) => {
      index.push({ tag, label, query, tab: tabKey });
    });
  });
  return index.concat(NAV_PAGES);
}
const SEARCH_INDEX = buildSearchIndex();

let currentMatches = [];

function matchSearch(term){
  const t = term.trim().toLowerCase();
  if (t === "") return [];
  return SEARCH_INDEX.filter((item) =>
    item.label.toLowerCase().includes(t) ||
    item.tag.toLowerCase().includes(t) ||
    (item.query && item.query.toLowerCase().includes(t))
  ).slice(0, 8);
}

function renderSearchResults(term){
  if (term.trim() === "") { hideSearchResults(); return; }

  if (currentMatches.length === 0) {
    searchResultsPanel.innerHTML = `<div class="search-empty">No matching topic — press Enter to ask the assistant directly.</div>`;
  } else {
    searchResultsPanel.innerHTML = currentMatches.map((item, i) => `
      <button type="button" class="search-result" data-index="${i}" role="option">
        <span class="card-tag">${escapeHtml(item.tag)}</span>
        <span>${escapeHtml(item.label)}</span>
      </button>
    `).join("");
  }
  searchResultsPanel.hidden = false;
  searchInput.setAttribute("aria-expanded", "true");
}

function hideSearchResults(){
  searchResultsPanel.hidden = true;
  searchResultsPanel.innerHTML = "";
  searchInput.setAttribute("aria-expanded", "false");
}

function selectSearchItem(item){
  hideSearchResults();
  searchInput.value = "";
  if (item.query) {
    askQuestion(item.query);
  } else if (item.tab) {
    openTab(item.tab);
  }
  if (window.innerWidth < 900) closeSidebar();
}

function runSidebarSearch(){
  if (currentMatches.length > 0) {
    selectSearchItem(currentMatches[0]);
    return;
  }
  const raw = searchInput.value.trim();
  if (raw === "") return;
  hideSearchResults();
  searchInput.value = "";
  askQuestion(raw);
  if (window.innerWidth < 900) closeSidebar();
}

searchInput.addEventListener("input", () => {
  currentMatches = matchSearch(searchInput.value);
  renderSearchResults(searchInput.value);
});

searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    runSidebarSearch();
  } else if (e.key === "Escape") {
    hideSearchResults();
  }
});

document.getElementById("sidebar-search-btn").addEventListener("click", runSidebarSearch);

searchResultsPanel.addEventListener("click", (e) => {
  const btn = e.target.closest(".search-result");
  if (!btn) return;
  const item = currentMatches[Number(btn.dataset.index)];
  if (item) selectSearchItem(item);
});

document.addEventListener("click", (e) => {
  if (!e.target.closest("#sidebar-search-wrap")) hideSearchResults();
});