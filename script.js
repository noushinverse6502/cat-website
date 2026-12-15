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
