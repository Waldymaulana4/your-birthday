const Animations = {
  typeText(elementId, text, speed = 30, callback) {
    const el = document.getElementById(elementId);
    if (!el) return;

    el.innerHTML = "";
    let i = 0;

    function type() {
      if (i < text.length) {
        if (text.charAt(i) === "\n") {
          el.innerHTML += "<br>";
        } else {
          el.innerHTML += text.charAt(i);
        }
        i++;
        setTimeout(type, speed);
      } else if (callback) {
        callback();
      }
    }
    type();
  },

  triggerConfetti() {
    const colors = ["#F5DCE2", "#B8D5E8", "#FFF9F0", "#FFD1DC", "#FFB347"];
    const count = 60;

    for (let i = 0; i < count; i++) {
      const conf = document.createElement("div");
      conf.className = "confetti";
      conf.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      conf.style.left = Math.random() * 100 + "vw";
      conf.style.top = "-20px";
      conf.style.width = Math.random() * 8 + 6 + "px";
      conf.style.height = Math.random() * 8 + 6 + "px";
      conf.style.opacity = "0.9";
      conf.style.position = "fixed";
      conf.style.zIndex = "9999";
      conf.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
      document.body.appendChild(conf);

      const speed = Math.random() * 3 + 2;
      const sway = (Math.random() - 0.5) * 4;
      const delay = Math.random() * 500;
      let top = -20;
      let left = parseFloat(conf.style.left);

      setTimeout(() => {
        const anim = setInterval(() => {
          top += speed;
          left += sway * 0.2;
          conf.style.top = top + "px";
          conf.style.left = left + "vw";
          conf.style.transform = `rotate(${top * 2}deg)`;
          if (top > window.innerHeight + 20) {
            clearInterval(anim);
            conf.remove();
          }
        }, 16);
      }, delay);
    }
  },

  createFloatingDecor() {
    const items = ["❤️", "✨", "🌸", "⭐", "🎈"];
    setInterval(() => {
      // Decor only floats on the opening (first) screen
      const active = document.querySelector(".section.active");
      if (!active || active.id !== "opening") return;

      const item = document.createElement("div");
      item.className = "floating-item";
      // On the opening screen, always show balloons; elsewhere pick randomly
      item.textContent = active.id === "opening" ? "🎈" : items[Math.floor(Math.random() * items.length)];
      item.style.left = Math.random() * 100 + "vw";
      item.style.bottom = "-30px";
      item.style.opacity = String(0.4 + Math.random() * 0.4);
      document.body.appendChild(item);

      let bottom = -30;
      const speed = Math.random() * 0.5 + 0.3;
      const anim = setInterval(() => {
        bottom += speed;
        item.style.bottom = bottom + "px";
        if (bottom > window.innerHeight + 50) {
          clearInterval(anim);
          item.remove();
        }
      }, 30);
    }, 2500);
  }
};
