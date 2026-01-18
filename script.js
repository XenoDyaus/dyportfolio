// ===============================
// FADE-IN ON SCROLL (UNCHANGED)
// ===============================
const faders = document.querySelectorAll('.fade-in');

const appearOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('show');
    observer.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach(fader => appearOnScroll.observe(fader));


// ===============================
// MOBILE MENU TOGGLE (UNCHANGED)
// + AUTO CLOSE (ADDED, SAFE)
// ===============================
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('show');
  });

  // Auto-close when clicking a link (NO layout change)
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('show');
    });
  });
}


// ===============================
// TYPING TEXT ANIMATION (UNCHANGED CORE)
// + CARET BLINK + TAB VISIBILITY
// ===============================
const texts = [
  "UI/UX Designer",
  "Game Assets Designer",
  "Front-End Developer"
];

const typingElement = document.getElementById("typing-text");

if (typingElement) {
  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let isPaused = false;

  // Caret blink (no layout impact)
  setInterval(() => {
    typingElement.classList.toggle('caret-hide');
  }, 500);

  // Pause typing when tab inactive
  document.addEventListener("visibilitychange", () => {
    isPaused = document.hidden;
  });

  function typeEffect() {
    if (isPaused) {
      requestAnimationFrame(typeEffect);
      return;
    }

    const currentText = texts[textIndex];

    if (!isDeleting) {
      typingElement.textContent = currentText.slice(0, charIndex++);
    } else {
      typingElement.textContent = currentText.slice(0, charIndex--);
    }

    // Glow stays the same
    typingElement.style.textShadow =
      "0 0 8px #ee4848, 0 0 12px #e73d3d, 0 0 20px #e56646";

    if (!isDeleting && charIndex > currentText.length) {
      setTimeout(() => isDeleting = true, 1200);
    }

    if (isDeleting && charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
    }

    setTimeout(typeEffect, isDeleting ? 60 : 120);
  }

  typeEffect();
}


// ===============================
// ABOUT IMAGE SPIN (UNCHANGED)
// ===============================
const aboutImg = document.querySelector('.about-left img');

if (aboutImg) {
  aboutImg.addEventListener('mouseenter', () => {
    aboutImg.style.transition = 'transform 5s ease';
    aboutImg.style.transform = 'rotateY(360deg)';
  });

  aboutImg.addEventListener('mouseleave', () => {
    aboutImg.style.transform = 'rotateY(0deg)';
  });
}
