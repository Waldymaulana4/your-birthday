const Sections = {
  renderOpening() {
    const config = window.BIRTHDAY_CONFIG.opening; let count = 0;
    return `
      <div class="container fade-in">
        <div class="snoopy-illustration mb-20" id="snoopy-opening">🎁</div>
        <h1 class="font-playful text-3xl mb-10">${config.title}</h1>
        <p class="mb-20">${config.subtext}</p>
        <div class="flex-center" id="opening-btns">
          <button class="btn btn-primary" id="btn-open">${config.buttonOpen}</button>
          <button class="btn btn-secondary" id="btn-later">${config.buttonLater}</button>
        </div>
      </div>
    `;
  },

  renderGreeting() {
    const config = window.BIRTHDAY_CONFIG.greeting;
    return `
      <div class="container">
        <h1 class="font-playful text-4xl mb-20">${config.title}</h1>
        <div class="polaroid-wrapper mb-20">
          <div class="polaroid calendar-polaroid">
            <div class="washi-tape"></div>
            <div class="calendar-box">
              <div class="calendar-header">DESEMBER</div>
              <div class="calendar-body">19</div>
              <div class="calendar-footer">2026</div>
            </div>
            <p class="mt-10 font-hand" style="font-size: 1.5rem">${window.BIRTHDAY_CONFIG.nickname}</p>
          </div>
        </div>
        <button class="btn btn-primary mt-20" id="btn-to-letter">Read My Letter</button>
      </div>
    `;
  },

  renderLetter() {
    const config = window.BIRTHDAY_CONFIG.letter;
    return `
      <div class="container">
        <div class="card journal-page">
          <div class="washi-tape"></div>
          <h2 class="font-hand text-2xl mb-20" style="text-align: center; border-bottom: 2px solid var(--soft-blue); padding-bottom: 10px;">${config.title}</h2>
          <div class="letter-content" id="typed-letter"></div>
          <p class="text-right mt-20 font-hand italic" style="font-size: 1.4rem">${config.footer}</p>
        </div>
        <button class="btn btn-primary mt-20" id="btn-to-things">Continue</button>
      </div>
    `;
  },

  renderTenThings() {
    const things = window.BIRTHDAY_CONFIG.tenThings;
    let itemsHtml = things.map((item, index) => `
      <div class="thing-item card ${index % 2 === 0 ? "rotate-left" : "rotate-right"}" data-reveal>
        <div class="thing-image">
           <img src="${item.image}" alt="Photo ${index + 1}" loading="lazy" onclick="Gallery.open('${item.image.replace(/'/g, "\\'")}')">
        </div>
      </div>
    `).join('');

    return `
      <div class="container">
        <h2 class="font-playful text-3xl mb-30">9 Pictures of yourself</h2>
        <div class="things-grid photo-only-grid">${itemsHtml}</div>
        <button class="btn btn-primary mt-30" id="btn-to-memories">Our Memories</button>
      </div>
    `;
  },

  renderMemories() {
    const memories = window.BIRTHDAY_CONFIG.memories;
    let galleryHtml = memories.map(m => `
      <div class="memory-item polaroid" onclick="Gallery.open('${m.path.replace(/'/g, "\\'")}')">
        <img src="${m.path}" alt="Memory photo" loading="lazy" onerror="this.style.display='none'">
      </div>
    `).join('');

    return `
      <div class="container">
        <h2 class="font-playful text-3xl mb-30">Our Little Memories</h2>
        <div class="memory-gallery photo-only-gallery">${galleryHtml}</div>
        <button class="btn btn-primary mt-30" id="btn-to-cake">A Surprise!</button>
      </div>
    `;
  },

  renderCake() {
    const config = window.BIRTHDAY_CONFIG.cake;
    return `
      <div class="container">
        <h2 class="font-playful text-3xl mb-20">${config.title}</h2>
        <div id="cake-container" class="mb-20 cake-container"></div>
        <div id="wish-message" class="hidden font-playful text-2xl wish-message">${config.messageAfter}</div>
        <button class="btn btn-primary mt-20" id="btn-to-final">Blow the Candle</button>
        <button class="btn btn-secondary mt-20 hidden" id="btn-after-wish">One Last Thing</button>
      </div>
    `;
  },

  renderFinal() {
    const config = window.BIRTHDAY_CONFIG.final;
    return `
      <div class="container final-container">
        <div class="final-decorations">✨ ❤️ 🌸 ✨</div>
        <h1 class="font-playful text-4xl mb-20">${config.title}</h1>
        <p class="text-xl mb-30">${config.subtext}</p>
        <p class="font-hand text-2xl mb-40">${config.signature}</p>
        <button class="btn btn-secondary" id="btn-replay">Replay Our Memories ❤️</button>
      </div>
    `;
  }
};
