const revealNodes = document.querySelectorAll(".reveal");
const videoCards = document.querySelectorAll(".video-card");
const modal = document.getElementById("video-modal");
const modalVideo = document.getElementById("portfolio-video");
const closeButtons = document.querySelectorAll("[data-close-modal]");

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

revealNodes.forEach(node => observer.observe(node));

const closeModal = () => {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  modalVideo.pause();
  modalVideo.removeAttribute("src");
  modalVideo.load();
  document.body.style.overflow = "";
};

videoCards.forEach(card => {
  const trigger = card.querySelector(".video-trigger");
  trigger.addEventListener("click", () => {
    const source = card.dataset.video;
    if (!source) return;
    modalVideo.src = source;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalVideo.play().catch(() => {});
  });
});

closeButtons.forEach(button => {
  button.addEventListener("click", closeModal);
});

window.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("is-open")) {
    closeModal();
  }
});
