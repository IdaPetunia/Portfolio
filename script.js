const dialog = document.querySelector(".early-lightbox");

if (!(dialog instanceof HTMLDialogElement)) {
  throw new Error("The Early Work image viewer dialog is missing.");
}

const lightboxImage = dialog.querySelector(".early-lightbox__image");
const lightboxCaption = dialog.querySelector(".early-lightbox__caption");
const lightboxCount = dialog.querySelector(".early-lightbox__count");
const closeButton = dialog.querySelector(".early-lightbox__close");
const previousButton = dialog.querySelector(".early-lightbox__previous");
const nextButton = dialog.querySelector(".early-lightbox__next");

if (
  !(lightboxImage instanceof HTMLImageElement) ||
  !(lightboxCaption instanceof HTMLParagraphElement) ||
  !(lightboxCount instanceof HTMLParagraphElement) ||
  !(closeButton instanceof HTMLButtonElement) ||
  !(previousButton instanceof HTMLButtonElement) ||
  !(nextButton instanceof HTMLButtonElement)
) {
  throw new Error("The Early Work image viewer controls are incomplete.");
}

const slides = Array.from(document.querySelectorAll("[data-lightbox-trigger]")).map((trigger) => {
  if (!(trigger instanceof HTMLButtonElement)) {
    throw new Error("Every Early Work gallery image must use a button.");
  }

  const thumbnail = trigger.querySelector("img");
  const source = trigger.dataset.full;
  const caption = trigger.dataset.caption;

  if (!(thumbnail instanceof HTMLImageElement) || !source || !caption) {
    throw new Error("An Early Work gallery image is missing its source or caption.");
  }

  return {
    trigger,
    source,
    caption,
    alt: thumbnail.alt
  };
});

if (slides.length === 0) {
  throw new Error("The Early Work image viewer has no gallery images.");
}

let activeSlide = 0;

function showSlide(index) {
  activeSlide = (index + slides.length) % slides.length;
  const slide = slides[activeSlide];

  lightboxImage.src = slide.source;
  lightboxImage.alt = slide.alt;
  lightboxCaption.textContent = slide.caption;
  lightboxCount.textContent = `${activeSlide + 1} / ${slides.length}`;
}

slides.forEach((slide, index) => {
  slide.trigger.addEventListener("click", () => {
    showSlide(index);
    dialog.showModal();
  });
});

closeButton.addEventListener("click", () => dialog.close());
previousButton.addEventListener("click", () => showSlide(activeSlide - 1));
nextButton.addEventListener("click", () => showSlide(activeSlide + 1));

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    dialog.close();
  }
});

dialog.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    event.preventDefault();
    dialog.close();
  } else if (event.key === "ArrowLeft") {
    event.preventDefault();
    showSlide(activeSlide - 1);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    showSlide(activeSlide + 1);
  }
});