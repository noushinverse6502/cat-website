// Give Marlow a little greeting when someone presses the button.
const helloButton = document.querySelector("#hello-button");
const helloMessage = document.querySelector("#hello-message");

helloButton.addEventListener("click", () => {
  helloMessage.textContent = "Marlow says: mrrp!";
});

// Show the selected photo and caption in a larger dialog.
const galleryLightbox = document.querySelector("#gallery-lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxCaption = document.querySelector("#lightbox-caption");
const lightboxClose = document.querySelector("#lightbox-close");
let lastGalleryButton;

document.querySelectorAll(".gallery-photo").forEach((button) => {
  button.addEventListener("click", () => {
    const image = button.querySelector("img");
    const caption = button.closest(".gallery-card").querySelector("figcaption");

    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = caption.textContent;
    lastGalleryButton = button;
    galleryLightbox.showModal();
    lightboxClose.focus();
  });
});

lightboxClose.addEventListener("click", () => {
  galleryLightbox.close();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && galleryLightbox.open) {
    galleryLightbox.close();
  }
});

// Clicking the dark area closes the photo; clicks inside do not.
galleryLightbox.addEventListener("click", (event) => {
  if (event.target === galleryLightbox) {
    galleryLightbox.close();
  }
});

// The native dialog closes on Escape; return focus to the photo button.
galleryLightbox.addEventListener("close", () => {
  lastGalleryButton.focus();
});

const petButton = document.querySelector("#pet-button");
const petButtonArea = document.querySelector(".pet-button-area");
const petCountText = document.querySelector("#pet-count");
const petMessage = document.querySelector("#pet-message");
const petCountKey = "marlow-pet-count";
let petCount = 0;

// Load the saved count when storage is available.
try {
  const savedPetCount = Number(localStorage.getItem(petCountKey));
  if (Number.isSafeInteger(savedPetCount) && savedPetCount >= 0) {
    petCount = savedPetCount;
  }
} catch (error) {
  console.warn("Marlow's pet count could not be loaded from storage.", error);
}

function getPetMilestoneMessage() {
  if (petCount >= 50) {
    return "You are now an official royal servant.";
  }
  if (petCount >= 25) {
    return "Marlow is melting.";
  }
  if (petCount >= 10) {
    return "A tiny purr is detected.";
  }
  if (petCount >= 1) {
    return "Marlow allows it.";
  }
  return "";
}

function updatePetCounter() {
  petCountText.textContent = `Pets given: ${petCount}`;
  petMessage.textContent = getPetMilestoneMessage();
}

function showPetHeart() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const heart = document.createElement("span");
  heart.className = "pet-pop";
  heart.textContent = "♥";
  heart.setAttribute("aria-hidden", "true");
  heart.addEventListener("animationend", () => heart.remove(), { once: true });
  petButtonArea.append(heart);
}

updatePetCounter();

petButton.addEventListener("click", () => {
  petCount += 1;
  updatePetCounter();
  showPetHeart();

  // Keep the counter working even if the browser blocks storage.
  try {
    localStorage.setItem(petCountKey, String(petCount));
  } catch (error) {
    console.warn("Marlow's pet count could not be saved to storage.", error);
  }
});

const moodButton = document.querySelector("#mood-button");
const moodDisplay = document.querySelector("#mood-display");
const moods = [
  "Feeling royal. Bow, please.",
  "Plotting a nap.",
  "Suspiciously hungry.",
  "Chaos mode: on.",
  "Too cute to function.",
  "Do not disturb the princess.",
  "Chirping at nothing.",
  "Judging you, lovingly."
];
let previousMood = "";

// Pick from the other moods so the same one never repeats back-to-back.
moodButton.addEventListener("click", () => {
  const availableMoods = moods.filter((mood) => mood !== previousMood);
  const moodIndex = Math.floor(Math.random() * availableMoods.length);
  previousMood = availableMoods[moodIndex];
  moodDisplay.textContent = previousMood;
});
