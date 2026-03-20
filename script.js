/* ═══════════════════════════════════════
   MOJO BANGLADESH — script.js
═══════════════════════════════════════ */

(function () {
  "use strict";

  /* ── DOM refs ── */
  const form        = document.getElementById("contestForm");
  const photoInput  = document.getElementById("photoInput");
  const photoPreview= document.getElementById("photoPreview");
  const uploadZone  = document.getElementById("uploadZone");
  const uploadInner = document.getElementById("uploadInner");
  const modalOverlay= document.getElementById("modalOverlay");
  const modalClose  = document.getElementById("modalClose");
  const options     = document.querySelectorAll(".opt");

  /* ══════════════════════════════
     Answer option highlight
  ══════════════════════════════ */
  options.forEach((opt) => {
    opt.addEventListener("click", () => {
      options.forEach((o) => o.classList.remove("selected"));
      opt.classList.add("selected");
    });
  });

  /* ══════════════════════════════
     Photo preview
  ══════════════════════════════ */
  photoInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      photoPreview.src = ev.target.result;
      photoPreview.style.display = "block";
      uploadInner.style.display  = "none";
    };
    reader.readAsDataURL(file);
  });

  /* Drag-over highlight */
  uploadZone.addEventListener("dragover",  (e) => { e.preventDefault(); uploadZone.classList.add("drag-over"); });
  uploadZone.addEventListener("dragleave", ()  => uploadZone.classList.remove("drag-over"));
  uploadZone.addEventListener("drop",      (e) => {
    e.preventDefault();
    uploadZone.classList.remove("drag-over");
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      photoInput.files = e.dataTransfer.files;
      photoInput.dispatchEvent(new Event("change"));
    }
  });

  /* ══════════════════════════════
     Form submission
  ══════════════════════════════ */
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const answered = document.querySelector('input[name="answer"]:checked');
    const photo    = photoInput.files[0];
    const name     = document.getElementById("name").value.trim();
    const phone    = document.getElementById("phone").value.trim();
    const store    = document.getElementById("store").value.trim();

    if (!answered) { shake(document.getElementById("options")); alert("Please select your answer."); return; }
    if (!name)     { shake(document.getElementById("name"));    return; }
    if (!phone)    { shake(document.getElementById("phone"));   return; }
    if (!store)    { shake(document.getElementById("store"));   return; }
    if (!photo)    { shake(uploadZone); alert("Please upload your photo with the store owner."); return; }

    /* All good — show modal */
    openModal();
    resetForm();
  });

  /* ══════════════════════════════
     Modal
  ══════════════════════════════ */
  function openModal()  { modalOverlay.classList.add("active"); }
  function closeModal() { modalOverlay.classList.remove("active"); }

  modalClose.addEventListener("click", closeModal);
  modalOverlay.addEventListener("click", (e) => { if (e.target === modalOverlay) closeModal(); });
  document.addEventListener("keydown",  (e) => { if (e.key === "Escape") closeModal(); });

  /* ══════════════════════════════
     Helpers
  ══════════════════════════════ */
  function resetForm() {
    form.reset();
    options.forEach((o) => o.classList.remove("selected"));
    photoPreview.src           = "";
    photoPreview.style.display = "none";
    uploadInner.style.display  = "flex";
  }

  function shake(el) {
    el.classList.add("shake");
    el.addEventListener("animationend", () => el.classList.remove("shake"), { once: true });
  }

  /* ══════════════════════════════
     Scroll-reveal (lightweight)
  ══════════════════════════════ */
  const revealEls = document.querySelectorAll(".steps li, .prize-card, .form-card, .q-box");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealEls.forEach((el, i) => {
    el.style.setProperty("--delay", `${i * 0.07}s`);
    el.classList.add("reveal");
    observer.observe(el);
  });

})();
