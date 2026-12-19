const Cake = {
  candleBlown: false,

  init() {
    this.container = document.getElementById("cake-container");
    this.wishMessage = document.getElementById("wish-message");
    this.blowBtn = document.getElementById("btn-to-final");
    this.nextBtn = document.getElementById("btn-after-wish");

    if (!this.container) return;

    this.renderCake();

    if (this.blowBtn) {
      this.blowBtn.addEventListener("click", () => this.blowCandle());
    }
    if (this.nextBtn) {
      this.nextBtn.addEventListener("click", () => {
        if (typeof navigateTo === "function") navigateTo("final");
      });
    }
  },

  renderCake() {
    const blue = window.BIRTHDAY_CONFIG.colors.softBlue;
    const cream = window.BIRTHDAY_CONFIG.colors.cream;
    const pink = window.BIRTHDAY_CONFIG.colors.softPink;
    const navy = window.BIRTHDAY_CONFIG.colors.darkNavy;

    this.container.innerHTML = `
      <svg width="260" height="200" viewBox="0 0 260 200" class="cake-svg" style="max-width:100%;height:auto;">
        <!-- Plate -->
        <ellipse cx="130" cy="180" rx="100" ry="12" fill="${blue}" opacity="0.5" />
        <!-- Cake bottom -->
        <rect x="50" y="110" width="160" height="65" rx="10" fill="${cream}" stroke="${navy}" stroke-width="2" />
        <!-- Frosting drip -->
        <path d="M50 120 Q65 140 80 120 Q95 140 110 120 Q125 140 140 120 Q155 140 170 120 Q185 140 200 120 L200 110 L50 110 Z" fill="${pink}" />
        <!-- Cake top -->
        <rect x="55" y="85" width="150" height="30" rx="8" fill="${pink}" stroke="${navy}" stroke-width="2" />
        <!-- Candle stick -->
        <rect x="122" y="55" width="16" height="32" rx="3" fill="${blue}" stroke="${navy}" stroke-width="2" />
        <!-- Candle stripes -->
        <line x1="122" y1="65" x2="138" y2="65" stroke="${navy}" stroke-width="2" />
        <line x1="122" y1="75" x2="138" y2="75" stroke="${navy}" stroke-width="2" />
        <!-- Flame -->
        <g id="flame-group" style="transition:all 0.6s ease;transform-origin:130px 50px;">
          <ellipse id="flame" cx="130" cy="45" rx="9" ry="14" fill="#FFB347" />
          <ellipse cx="130" cy="48" rx="4" ry="7" fill="#FFD700" />
        </g>
        <!-- Click label -->
        <text x="130" y="205" text-anchor="middle" font-size="10" fill="${navy}" font-family="sans-serif">Klik lilin untuk meniup</text>
      </svg>
    `;

    // Make candle area clickable
    const flameGroup = document.getElementById("flame-group");
    if (flameGroup) {
      flameGroup.style.cursor = "pointer";
      flameGroup.addEventListener("click", () => this.blowCandle());
    }
  },

  blowCandle() {
    if (this.candleBlown) return;
    this.candleBlown = true;

    const flameGroup = document.getElementById("flame-group");
    if (flameGroup) {
      flameGroup.style.opacity = "0";
      flameGroup.style.transform = "scale(0.2) translateY(-10px)";
    }

    if (this.blowBtn) this.blowBtn.classList.add("hidden");
    if (this.wishMessage) {
      this.wishMessage.classList.remove("hidden");
      this.wishMessage.classList.add("fade-in");
    }
    if (this.nextBtn) this.nextBtn.classList.remove("hidden");

    if (typeof Animations !== "undefined") Animations.triggerConfetti();
  },

  reset() {
    this.candleBlown = false;
    if (this.wishMessage) {
      this.wishMessage.classList.add("hidden");
      this.wishMessage.classList.remove("fade-in");
    }
    if (this.blowBtn) this.blowBtn.classList.remove("hidden");
    if (this.nextBtn) this.nextBtn.classList.add("hidden");
    this.renderCake();
  }
};
