document.addEventListener("DOMContentLoaded", () => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;

  /* ---------- Theme toggle (dark / light) ---------- */
  const themeBtn = document.getElementById("theme-toggle");
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}

  const preferred = saved || (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");

  const applyTheme = (theme) => {
    root.setAttribute("data-theme", theme);
    if (themeBtn) themeBtn.textContent = theme === "dark" ? "🌙" : "☀️";
  };
  applyTheme(preferred);

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  }

  /* ---------- Copy email ---------- */
  const copyBtn = document.getElementById("copy-btn");
  const emailText = document.getElementById("email-text");

  if (copyBtn && emailText) {
    copyBtn.addEventListener("click", () => {
      navigator.clipboard.writeText(emailText.innerText).then(() => {
        copyBtn.innerText = "Copied!";
        setTimeout(() => { copyBtn.innerText = "Copy"; }, 2000);
      });
    });
  }

  /* ---------- Self-typing code window ---------- */
  const codeEl = document.getElementById("code");
  const snippet = [
    `<span class="c">// who am I?</span>`,
    `<span class="f">@Component</span>({`,
    `  selector: <span class="s">'app-shital'</span>,`,
    `  standalone: <span class="k">true</span>`,
    `})`,
    `<span class="k">export class</span> <span class="f">Shital</span> {`,
    `  role = <span class="s">'Angular + Node.js'</span>;`,
    `  experience = <span class="s">'2 years'</span>;`,
    `  stack = [<span class="s">'TypeScript'</span>, <span class="s">'RxJS'</span>, <span class="s">'MongoDB'</span>];`,
    `  openToWork = <span class="k">true</span>;`,
    `}`,
  ].join("\n");

  if (codeEl) {
    if (reduceMotion) {
      codeEl.innerHTML = snippet;
    } else {
      let i = 0;
      const type = () => {
        if (i >= snippet.length) return;
        if (snippet[i] === "<") {
          i = snippet.indexOf(">", i) + 1; // never stop in the middle of a tag
        } else {
          i++;
        }
        codeEl.innerHTML = snippet.slice(0, i);
        const ch = snippet[i - 1];
        setTimeout(type, ch === "\n" ? 260 : 24 + Math.random() * 30);
      };
      setTimeout(type, 1100);
    }
  }

  /* ---------- Scroll reveal (with stagger) ---------- */
  const revealEls = document.querySelectorAll(".reveal");

  document.querySelectorAll(".skills-grid, .projects-grid").forEach((grid) => {
    grid.querySelectorAll(".reveal").forEach((el, i) => {
      el.style.setProperty("--d", `${i * 0.12}s`);
    });
  });

  document.querySelectorAll(".tags").forEach((group) => {
    group.querySelectorAll(".tag").forEach((tag, i) => tag.style.setProperty("--i", i));
  });

  if ("IntersectionObserver" in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  /* ---------- Scroll progress bar ---------- */
  const progress = document.getElementById("scroll-progress");
  let ticking = false;

  const updateProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
    if (progress) progress.style.transform = `scaleX(${ratio})`;
    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (!ticking) { requestAnimationFrame(updateProgress); ticking = true; }
  }, { passive: true });
  updateProgress();

  /* ---------- Active nav link ---------- */
  const navLinks = document.querySelectorAll(".nav-links a");
  const sections = document.querySelectorAll("section[id]");

  if ("IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
            });
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => navObserver.observe(s));
  }

  /* ---------- Card spotlight ---------- */
  document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });

  /* ---------- Cursor glow ---------- */
  const glow = document.getElementById("cursor-glow");
  const canHover = window.matchMedia("(hover: hover)").matches;

  if (glow && canHover && !reduceMotion) {
    let tx = 0, ty = 0, cx = 0, cy = 0;

    window.addEventListener("mousemove", (e) => {
      tx = e.clientX; ty = e.clientY;
      glow.style.opacity = "1";
    });
    document.addEventListener("mouseleave", () => { glow.style.opacity = "0"; });

    const follow = () => {
      cx += (tx - cx) * 0.12;
      cy += (ty - cy) * 0.12;
      glow.style.transform = `translate(${cx}px, ${cy}px)`;
      requestAnimationFrame(follow);
    };
    follow();
  }
});