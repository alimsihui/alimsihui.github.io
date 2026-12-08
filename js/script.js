const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", mobileMenu);

function mobileMenu() {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");
}

// Close navbar when link is clicked
const navLink = document.querySelectorAll(".nav-link");

navLink.forEach((n) => n.addEventListener("click", closeMenu));

function closeMenu() {
  hamburger.classList.remove("active");
  navMenu.classList.remove("active");
}

// Close the mobile menu when tapping anywhere outside it
document.addEventListener("click", (e) => {
  if (
    navMenu.classList.contains("active") &&
    !navMenu.contains(e.target) &&
    !hamburger.contains(e.target)
  ) {
    closeMenu();
  }
});

// Event Listeners: Handling toggle event
const toggleSwitch = document.querySelector(
  '.theme-switch input[type="checkbox"]'
);

function switchTheme(e) {
  if (e.target.checked) {
    document.documentElement.setAttribute("data-theme", "dark");
  } else {
    document.documentElement.setAttribute("data-theme", "light");
  }
}

toggleSwitch.addEventListener("change", switchTheme, false);

//  Store color theme for future visits

function switchTheme(e) {
  if (e.target.checked) {
    document.documentElement.setAttribute("data-theme", "dark");
    localStorage.setItem("theme", "dark"); //add this
  } else {
    document.documentElement.setAttribute("data-theme", "light");
    localStorage.setItem("theme", "light"); //add this
  }
}

// Save user preference on load

const currentTheme = localStorage.getItem("theme")
  ? localStorage.getItem("theme")
  : null;

if (currentTheme) {
  document.documentElement.setAttribute("data-theme", currentTheme);

  if (currentTheme === "dark") {
    toggleSwitch.checked = true;
  }
}

//Adding date

let myDate = document.querySelector("#datee");

const yes = new Date().getFullYear();
myDate.innerHTML = yes;

// Contact: scroll to "Connect With Me" and make it pulse
const contactLink = document.querySelector("#contact-link");
const connectBtn = document.querySelector("#connect-btn");

contactLink.addEventListener("click", (e) => {
  e.preventDefault();
  connectBtn.scrollIntoView({ behavior: "smooth", block: "center" });
  // restart the animation even if it's mid-pulse
  connectBtn.classList.remove("pulse");
  void connectBtn.offsetWidth;
  connectBtn.classList.add("pulse");
});

connectBtn.addEventListener("animationend", () =>
  connectBtn.classList.remove("pulse")
);

// Resume preview modal
const resumeBtn = document.querySelector("#resume-btn");
const resumeModal = document.querySelector("#resume-modal");
const resumeFrame = resumeModal.querySelector(".resume-frame");

function openResume(e) {
  e.preventDefault();
  if (!resumeFrame.src) {
    resumeFrame.src = resumeBtn.getAttribute("href") + "#view=FitH";
  }
  resumeModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeResume() {
  resumeModal.hidden = true;
  document.body.style.overflow = "";
}

resumeBtn.addEventListener("click", openResume);
resumeModal
  .querySelectorAll("[data-close]")
  .forEach((el) => el.addEventListener("click", closeResume));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !resumeModal.hidden) closeResume();
});
