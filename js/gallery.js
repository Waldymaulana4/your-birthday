const Gallery = {
  init() {
    if (document.getElementById("lightbox-modal")) return;

    const modal = document.createElement("div");
    modal.id = "lightbox-modal";
    modal.className = "lightbox-overlay hidden";
    modal.innerHTML = `
      <div class="lightbox-content">
        <span class="lightbox-close">&times;</span>
        <img id="lightbox-img" src="" alt="Zoomed memory">
      </div>
    `;
    document.body.appendChild(modal);

    modal.querySelector(".lightbox-close").addEventListener("click", () => this.close());
    modal.addEventListener("click", (e) => {
      if (e.target === modal) this.close();
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") this.close();
    });
  },

  open(src) {
    const modal = document.getElementById("lightbox-modal");
    const img = document.getElementById("lightbox-img");
    if (!modal || !img) return;
    img.src = src;
    modal.classList.remove("hidden");
  },

  close() {
    const modal = document.getElementById("lightbox-modal");
    if (modal) modal.classList.add("hidden");
  }
};
