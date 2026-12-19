const Music = {
  audio: null,
  btn: null,
  isPlaying: false,

  init() {
    this.audio = document.createElement("audio");
    this.audio.src = window.BIRTHDAY_CONFIG?.musicPath || "";
    this.audio.loop = true;
    this.audio.preload = "auto";
    this.audio.volume = 0.5;

    this.btn = document.createElement("button");
    this.btn.id = "music-toggle";
    this.btn.type = "button";
    this.btn.className = "music-toggle-btn";
    this.btn.setAttribute("aria-label", "Toggle music");
    this.btn.innerHTML = "🔇 Musik OFF";

    this.btn.addEventListener("click", () => this.toggle());
    document.body.appendChild(this.btn);
  },

  toggle() {
    if (!this.audio || !this.audio.src) {
      this.btn.textContent = "No music";
      return;
    }

    if (this.isPlaying) {
      this.audio.pause();
      this.isPlaying = false;
      this.btn.innerHTML = "🔇 Musik OFF";
    } else {
      const playPromise = this.audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            this.isPlaying = true;
            this.btn.innerHTML = "🔊 Musik ON";
          })
          .catch((err) => {
            console.warn("Music play failed:", err);
            this.btn.textContent = "Tap lagi";
            setTimeout(() => {
              this.btn.innerHTML = "🔇 Musik OFF";
            }, 1500);
          });
      }
    }
  },

  reset() {
    if (this.audio) {
      this.audio.pause();
      this.audio.currentTime = 0;
      this.isPlaying = false;
    }
    if (this.btn) this.btn.innerHTML = "🔇 Musik OFF";
  }
};
