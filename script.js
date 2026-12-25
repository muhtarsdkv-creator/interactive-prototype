const screens = document.querySelectorAll(".screen");
const goButtons = document.querySelectorAll(".go-screen");
const backButtons = document.querySelectorAll(".back-btn");

const overlay = document.getElementById("menu-overlay");
const openMenuBtn = document.getElementById("open-menu-btn");
const openOverlayBtn = document.getElementById("open-overlay-btn");
const closeOverlayBtn = document.getElementById("close-overlay-btn");
const closeOverlayBackdrop = document.getElementById("close-overlay-backdrop");

const historyStack = ["screen-home"];

function showScreen(targetId, pushHistory = true) {
  screens.forEach((screen) => {
    screen.classList.toggle("active", screen.id === targetId);
  });

  if (pushHistory && historyStack[historyStack.length - 1] !== targetId) {
    historyStack.push(targetId);
  }

  closeOverlay();
}

function goBack() {
  if (historyStack.length > 1) {
    historyStack.pop();
    const prevId = historyStack[historyStack.length - 1];
    showScreen(prevId, false);
  } else {
    showScreen("screen-home", false);
  }
}

function openOverlay() {
  overlay.classList.remove("hidden");
  overlay.setAttribute("aria-hidden", "false");
}

function closeOverlay() {
  overlay.classList.add("hidden");
  overlay.setAttribute("aria-hidden", "true");
}

goButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.getAttribute("data-target");
    if (target) {
      showScreen(target, true);
    }
  });
});

backButtons.forEach((btn) => {
  btn.addEventListener("click", goBack);
});

openMenuBtn.addEventListener("click", openOverlay);
openOverlayBtn.addEventListener("click", openOverlay);
closeOverlayBtn.addEventListener("click", closeOverlay);
closeOverlayBackdrop.addEventListener("click", closeOverlay);