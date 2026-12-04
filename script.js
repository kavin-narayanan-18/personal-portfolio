/* =========================================================
   Kavin Narayanan S - Portfolio Scripts
   1. Mobile menu        2. Smooth scroll & active link
   3. Navbar on scroll   4. Theme toggle
   5. Typing effect      6. Scroll animations
   7. Contact form       8. Back to top & footer year
   ========================================================= */

// ---------- Element references ----------
const navbar = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const toTopBtn = document.getElementById("to-top");

// ---------- 1. MOBILE MENU ----------
function closeMenu() {
  navMenu.classList.remove("open");
  hamburger.classList.remove("open");
  hamburger.setAttribute("aria-expanded", "false");
}

hamburger.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  hamburger.classList.toggle("open", isOpen);
  hamburger.setAttribute("aria-expanded", String(isOpen));
});

// Close the menu after clicking a link (mobile)
navLinks.forEach((link) => link.addEventListener("click", closeMenu));

// Close the menu when the window becomes large again
window.addEventListener("resize", () => {
  if (window.innerWidth > 768) closeMenu();
});

// ---------- 2. SMOOTH SCROLLING & ACTIVE LINK ----------
// CSS (scroll-behavior) handles most smooth scrolling. This is a JS backup
// that also works in older browsers.
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const targetId = anchor.getAttribute("href");
    if (targetId.length < 2) return;
    const target = document.querySelector(targetId);
    if (!target) return;

    event.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - 70;
    window.scrollTo({ top: top, behavior: "smooth" });
  });
});

// Highlight the nav link of the section currently on screen
const sections = document.querySelectorAll("main section[id]");

function updateActiveLink() {
  const scrollPos = window.scrollY + 120;
  let currentId = "home";

  sections.forEach((section) => {
    if (scrollPos >= section.offsetTop) currentId = section.id;
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + currentId);
  });
}

// ---------- 3. NAVBAR + BACK-TO-TOP ON SCROLL ----------
function handleScroll() {
  navbar.classList.toggle("scrolled", window.scrollY > 20);
  toTopBtn.classList.toggle("show", window.scrollY > 500);
  updateActiveLink();
}
window.addEventListener("scroll", handleScroll);
handleScroll();

// ---------- 4. DARK / LIGHT MODE ----------
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
}

// Load saved theme (localStorage can fail in some browsers, so use try/catch)
let savedTheme = "dark";
try {
  savedTheme = localStorage.getItem("portfolio-theme") || "dark";
} catch (error) {
  savedTheme = "dark";
}
applyTheme(savedTheme);

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  applyTheme(next);
  try {
    localStorage.setItem("portfolio-theme", next);
  } catch (error) {
    /* ignore - theme just won't be remembered */
  }
});

// ---------- 5. TYPING EFFECT ----------
const roles = ["Frontend Developer", "Computer Science Student", "Problem Solver", "Java & Python Learner"];
const typingEl = document.getElementById("typing-text");
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  const word = roles[roleIndex];

  if (!deleting) {
    charIndex++;
    typingEl.textContent = word.substring(0, charIndex);
    if (charIndex === word.length) {
      deleting = true;
      setTimeout(typeEffect, 1500); // pause at full word
      return;
    }
  } else {
    charIndex--;
    typingEl.textContent = word.substring(0, charIndex);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }
  setTimeout(typeEffect, deleting ? 40 : 90);
}
typeEffect();

// ---------- 6. SCROLL ANIMATIONS ----------
const revealItems = document.querySelectorAll(".reveal");

function animateSkillBar(element) {
  const bar = element.querySelector(".bar-fill");
  if (bar) bar.style.width = bar.dataset.level + "%";
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          animateSkillBar(entry.target);
          observer.unobserve(entry.target); // animate only once
        }
      });
    },
    { threshold: 0.15 }
  );
  revealItems.forEach((item, i) => {
    // Small stagger so grouped cards don't all appear at the same instant
    item.style.transitionDelay = (i % 3) * 0.1 + "s";
    observer.observe(item);
  });
} else {
  // Very old browsers: just show everything
  revealItems.forEach((item) => {
    item.classList.add("visible");
    animateSkillBar(item);
  });
}

// ---------- 7. CONTACT FORM VALIDATION ----------
const form = document.getElementById("contact-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const successMsg = document.getElementById("form-success");

function setError(input, message) {
  const group = input.closest(".form-group");
  group.classList.add("invalid");
  document.getElementById(input.id + "-error").textContent = message;
}

function clearError(input) {
  const group = input.closest(".form-group");
  group.classList.remove("invalid");
  document.getElementById(input.id + "-error").textContent = "";
}

function validateName() {
  const value = nameInput.value.trim();
  if (value === "") { setError(nameInput, "Please enter your name."); return false; }
  if (value.length < 2) { setError(nameInput, "Name must be at least 2 characters."); return false; }
  clearError(nameInput);
  return true;
}

function validateEmail() {
  const value = emailInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (value === "") { setError(emailInput, "Please enter your email."); return false; }
  if (!emailPattern.test(value)) { setError(emailInput, "Please enter a valid email address."); return false; }
  clearError(emailInput);
  return true;
}

function validateMessage() {
  const value = messageInput.value.trim();
  if (value === "") { setError(messageInput, "Please write a message."); return false; }
  if (value.length < 10) { setError(messageInput, "Message must be at least 10 characters."); return false; }
  clearError(messageInput);
  return true;
}

// Check each field when the user leaves it, and re-check while typing
nameInput.addEventListener("blur", validateName);
emailInput.addEventListener("blur", validateEmail);
messageInput.addEventListener("blur", validateMessage);
[nameInput, emailInput, messageInput].forEach((input) => {
  input.addEventListener("input", () => {
    if (input.closest(".form-group").classList.contains("invalid")) {
      if (input === nameInput) validateName();
      if (input === emailInput) validateEmail();
      if (input === messageInput) validateMessage();
    }
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  successMsg.textContent = "";

  // Run every check (don't stop at the first failure)
  const nameOk = validateName();
  const emailOk = validateEmail();
  const messageOk = validateMessage();

  if (nameOk && emailOk && messageOk) {
    // There is no backend, so open the visitor's email app with the message filled in
    const subject = encodeURIComponent("Portfolio message from " + nameInput.value.trim());
    const body = encodeURIComponent(
      messageInput.value.trim() + "\n\nFrom: " + nameInput.value.trim() + " (" + emailInput.value.trim() + ")"
    );
    window.location.href = "mailto:kingkavin170@gmail.com?subject=" + subject + "&body=" + body;

    successMsg.textContent = "✅ Thank you! Your email app should open so you can send the message.";
    form.reset();
  }
});

// ---------- 8. BACK TO TOP & FOOTER YEAR ----------
toTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.getElementById("year").textContent = new Date().getFullYear();
