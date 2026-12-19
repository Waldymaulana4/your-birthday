// js/main.js - Entry point, router, state, init

const sectionOrder = ["opening", "greeting", "letter", "tenthings", "memories", "cake", "final"];
let currentSection = "opening";
let laterClickCount = 0;

document.addEventListener("DOMContentLoaded", () => {
  console.log("DOM ready, initializing...");

  // 1. Render all sections into DOM
  renderAllSections();

  // 2. Initialize modules
  Gallery.init();
  Cake.init();
  Music.init();
  Animations.createFloatingDecor();

  // 3. Setup button navigation
  setupNavigation();

  // 4. Start typing the letter
  const letterConfig = window.BIRTHDAY_CONFIG.letter;
  if (letterConfig && letterConfig.content) {
    Animations.typeText("typed-letter", letterConfig.content, 25);
  }

  // 5. Scroll to opening
  const openingEl = document.getElementById("opening");
  if (openingEl) openingEl.scrollIntoView({ behavior: "smooth" });
});

/**
 * Render all 7 sections into the DOM
 */
function renderAllSections() {
  const sectionHTML = {
    opening: Sections.renderOpening(),
    greeting: Sections.renderGreeting(),
    letter: Sections.renderLetter(),
    tenthings: Sections.renderTenThings(),
    memories: Sections.renderMemories(),
    cake: Sections.renderCake(),
    final: Sections.renderFinal()
  };

  sectionOrder.forEach(id => {
    const section = document.createElement("section");
    section.id = id;
    section.className = "section bg-gingham";
    section.innerHTML = sectionHTML[id];
    document.body.appendChild(section);
  });

  // Global back button
  const backBtn = document.createElement("button");
  backBtn.id = "btn-back";
  backBtn.className = "nav-back-btn hidden";
  backBtn.innerHTML = "← Kembali";
  document.body.appendChild(backBtn);

  // Initialize: show opening section only
  document.getElementById("opening")?.classList.add("active");
}

/**
 * Setup button click navigation
 */
function setupNavigation() {
  document.body.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;

    const id = btn.id;
    switch (id) {
      case "btn-open":
        navigateTo("greeting");
        break;
      case "btn-to-letter":
        navigateTo("letter");
        break;
      case "btn-to-things":
        navigateTo("tenthings");
        break;
      case "btn-to-memories":
        navigateTo("memories");
        break;
      case "btn-to-cake":
        navigateTo("cake");
        break;
      case "btn-to-final":
        if (typeof Cake !== "undefined" && Cake.candleBlown) {
          navigateTo("final");
        }
        break;
      case "btn-after-wish":
        navigateTo("final");
        break;
      case "btn-replay":
        replayAll();
        break;
      case "btn-later":
        handleLaterClick(btn);
        break;
      case "btn-back":
        goBack();
        break;
    }
  });
}

function handleLaterClick(btn) {
  laterClickCount++;
  const openBtn = document.getElementById("btn-open");
  const laterBtn = document.getElementById("btn-later");
  
  if (!openBtn || !laterBtn) return;

  // Make "Open My Surprise" bigger, "Maybe Later" smaller
  openBtn.style.transform = `scale(${1 + laterClickCount * 0.15})`;
  laterBtn.style.transform = `scale(${1 - laterClickCount * 0.15})`;
  laterBtn.style.opacity = String(Math.max(0.4, 1 - laterClickCount * 0.2));
  
  // After 3 clicks, hide "Maybe Later" button completely
  if (laterClickCount >= 3) {
    laterBtn.style.display = "none";
  }
}

function navigateTo(targetId) {
  if (!sectionOrder.includes(targetId)) return;

  // Hide all sections
  sectionOrder.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove("active");
  });

  // Show target section
  const targetEl = document.getElementById(targetId);
  if (targetEl) {
    targetEl.classList.add("active");
    targetEl.scrollTop = 0; // Reset scroll within section
  }

  currentSection = targetId;
  updateBackButton();
}

/**
 * Go to previous section
 */
function goBack() {
  const index = sectionOrder.indexOf(currentSection);
  if (index > 0) navigateTo(sectionOrder[index - 1]);
}

/**
 * Show/hide back button based on current section
 */
function updateBackButton() {
  const backBtn = document.getElementById("btn-back");
  if (!backBtn) return;
  const index = sectionOrder.indexOf(currentSection);
  backBtn.classList.toggle("hidden", index <= 0);
}

/**
 * Full reset: go back to opening, clear confetti/lightbox etc.
 */
function replayAll() {
  if (typeof Gallery !== "undefined") Gallery.close();
  if (typeof Cake !== "undefined") Cake.reset();

  // Music state is intentionally preserved: replay does not restart
  // the audio; it keeps playing/paused as before.

  // Reset the "Maybe Later" interaction
  laterClickCount = 0;
  const openBtn = document.getElementById("btn-open");
  const laterBtn = document.getElementById("btn-later");
  if (openBtn) openBtn.style.transform = "";
  if (laterBtn) {
    laterBtn.style.transform = "";
    laterBtn.style.opacity = "";
    laterBtn.style.display = "";
  }

  showSection("opening");
  currentSection = "opening";
  updateBackButton();
}

/**
 * Show a specific section by ID
 */
function showSection(id) {
  sectionOrder.forEach(secId => {
    const el = document.getElementById(secId);
    if (el) el.classList.remove("active");
  });
  const el = document.getElementById(id);
  if (el) {
    el.classList.add("active");
    el.scrollTop = 0;
  }
  currentSection = id;
  updateBackButton();
}