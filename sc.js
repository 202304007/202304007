document.addEventListener("DOMContentLoaded", () => {
  const quote = document.getElementById("inf");
  const listOfQuotes = [
    "Bug bounty Hunter",
    "Web Application Security Enthusiast",
    "Loves to break things",
    "Pentester by day, coder by night",
    "Script Developer(cheats)",
    "Cybersecurity Advocate",
    "Security Researcher",
    "Vulnerability Assessor",
    "Code Auditor"
  ];

  if (quote) {
    quote.style.fontStyle = "italic";
    quote.style.color = "cyan";
    quote.style.fontSize = "12px";

    let i = 0;
    let selectedQuote = listOfQuotes[Math.floor(Math.random() * listOfQuotes.length)];
    const typingSpeed = 100;

    function typeWriter() {
      if (i < selectedQuote.length) {
        quote.textContent += selectedQuote.charAt(i);
        i++;
        setTimeout(typeWriter, typingSpeed);
      } else {
        setTimeout(() => {
          quote.textContent = "";
          i = 0;
          selectedQuote = listOfQuotes[Math.floor(Math.random() * listOfQuotes.length)];
          typeWriter();
        }, 4000);
      }
    }
    typeWriter();
  }

  const menuBtn = document.getElementById("menu-btn");
  const sidebar = document.getElementById("sidebar");
  const main = document.getElementById("main-content");
  const navLinks = document.querySelectorAll(".navbar a");
  const sections = document.querySelectorAll("main section");

  if (menuBtn && sidebar && main) {
    menuBtn.addEventListener("click", () => {
      sidebar.classList.toggle("closed");
      menuBtn.classList.toggle("active");
      main.classList.toggle("expanded");
    });
  }

  navLinks.forEach(link => {
    link.addEventListener("click", e => {
      const href = link.getAttribute("href");
      if (href && href.startsWith("#")) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
          target.classList.remove("scroll-focus");
          void target.offsetWidth;
          target.classList.add("scroll-focus");
        }
      }
      navLinks.forEach(l => l.classList.remove("active"));
      link.classList.add("active");
      if (window.innerWidth <= 768 && sidebar && menuBtn && main) {
        sidebar.classList.remove("closed");
        menuBtn.classList.remove("active");
        main.classList.remove("expanded");
      }
    });
  });

  function updateActiveNav() {
    let current = sections[0] ? sections[0].getAttribute("id") : "";
    const scrollPos = window.scrollY + window.innerHeight * 0.35;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        current = section.getAttribute("id");
      }
    });

    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 10 && sections.length > 0) {
      current = sections[sections.length - 1].getAttribute("id");
    }

    navLinks.forEach(link => {
      link.classList.remove("active");
      if (current && link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  const cursor = document.querySelector(".cursor");

  if (cursor) {
    let mouseX = -100;
    let mouseY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId = null;
    let lastSparkTime = 0;
    let isSelecting = false;

    function isOverSelectableText(target) {
      if (!target) return false;
      const selector = "p, h1, h2, h3, h4, h5, h6, li, span, a, input, textarea, [contenteditable='true']";
      if (target.closest && target.closest(selector)) return true;
      const range = document.caretRangeFromPoint
        ? document.caretRangeFromPoint(mouseX, mouseY)
        : null;
      return Boolean(range && range.startContainer && range.startContainer.nodeType === Node.TEXT_NODE && range.startContainer.textContent.trim().length > 0);
    }

    function syncSelectionCursor() {
      const activeSelection = window.getSelection && window.getSelection().toString().length > 0;
      if (isSelecting || activeSelection) {
        cursor.classList.add("selecting");
      } else {
        cursor.classList.remove("selecting");
      }
    }

    function renderCursor() {
      currentX += (mouseX - currentX) * 0.35;
      currentY += (mouseY - currentY) * 0.35;
      cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;

      if (Math.abs(mouseX - currentX) > 0.1 || Math.abs(mouseY - currentY) > 0.1) {
        rafId = requestAnimationFrame(renderCursor);
      } else {
        rafId = null;
      }
    }

    document.addEventListener("mousemove", e => {
      if (window.innerWidth <= 768) {
        cursor.style.display = "none";
        return;
      }
      cursor.style.display = "block";
      cursor.style.opacity = "1";
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!isSelecting) {
        if (isOverSelectableText(e.target)) {
          cursor.classList.add("selecting");
        } else {
          cursor.classList.remove("selecting");
        }
      }

      if (!rafId) {
        rafId = requestAnimationFrame(renderCursor);
      }

      const now = performance.now();
      if (now - lastSparkTime > 24) {
        lastSparkTime = now;
        const spark = document.createElement("div");
        spark.classList.add("spark");
        spark.style.left = `${e.clientX}px`;
        spark.style.top = `${e.clientY}px`;
        spark.style.position = "fixed";
        spark.style.width = "6px";
        spark.style.height = "6px";
        spark.style.borderRadius = "50%";
        spark.style.background = "rgba(0,255,255,0.85)";
        spark.style.boxShadow = "0 0 10px cyan";
        spark.style.pointerEvents = "none";
        spark.style.zIndex = 9998;
        spark.style.transform = "translate(-50%, -50%)";
        document.body.appendChild(spark);

        requestAnimationFrame(() => {
          spark.style.transition = "opacity 0.3s ease, transform 0.3s ease";
          spark.style.opacity = "0";
          spark.style.transform = "translate(-50%, -50%) scale(0.4)";
        });

        setTimeout(() => spark.remove(), 320);
      }
    }, { passive: true });

    document.addEventListener("selectstart", () => {
      isSelecting = true;
      cursor.classList.add("selecting");
    });

    document.addEventListener("selectionchange", syncSelectionCursor);

    document.addEventListener("mousedown", () => {
      cursor.classList.add("clicking");
    });

    document.addEventListener("mouseup", () => {
      cursor.classList.remove("clicking");
      isSelecting = false;
      syncSelectionCursor();
    });

    document.addEventListener("mouseleave", () => {
      cursor.style.opacity = "0";
    });

    document.addEventListener("mouseenter", () => {
      if (window.innerWidth > 768) {
        cursor.style.opacity = "1";
      }
    });
  }
});