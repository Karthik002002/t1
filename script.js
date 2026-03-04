// content selectors 
const stickyHeader = document.getElementById("stickyHeader");
const heroSection = document.getElementById("hero");
const mainImage = document.getElementById("mainImage");
const thumbRow = document.getElementById("thumbRow");
const zoomTarget = document.getElementById("zoomTarget");
const zoomPreview = document.getElementById("zoomPreview");
const prevImageBtn = document.getElementById("prevImage");
const nextImageBtn = document.getElementById("nextImage");
const appRow = document.getElementById("appRow");
const appPrev = document.getElementById("appPrev");
const appNext = document.getElementById("appNext");
const tabButtons = [...document.querySelectorAll(".tab-btn")];
const tabContent = document.getElementById("tabContent");
const tabImage = document.getElementById("tabImage");
const openCatalogueModalBtn = document.getElementById("openCatalogueModal");
const closeCatalogueModalBtn = document.getElementById("closeCatalogueModal");
const catalogueModal = document.getElementById("catalogueModal");
const catalogueModalForm = document.getElementById("catalogueModalForm");
const popupEmailInput = document.getElementById("popupEmail");
const catalogueEmailInput = document.getElementById("catalogueEmail");
const openQuoteModalBtns = [...document.querySelectorAll(".js-open-quote-modal")];
const quoteModal = document.getElementById("quoteModal");
const closeQuoteModalBtn = document.getElementById("closeQuoteModal");
const quoteModalForm = document.getElementById("quoteModalForm");

const tabData = {
  1: {
    title: "High-grade resin is tested before production",
    text: "Each batch begins with multi-point quality checks to ensure consistency and mechanical strength.",
    points: ["Moisture and density checks", "Thermal stability assessment", "Traceable lot documentation"],
    image: "https://images.unsplash.com/photo-1628177142898-93e36e4e3b88?auto=format&fit=crop&w=900&q=80"
  },
  2: {
    title: "Precision extrusion for wall-thickness control",
    text: "Extrusion settings are calibrated in real time to achieve smooth flow and dimensional accuracy.",
    points: ["Automated feed control", "Continuous OD monitoring", "Surface finish quality checks"],
    image: "https://images.unsplash.com/photo-1581092787765-e3feb951d987?auto=format&fit=crop&w=900&q=80"
  },
  3: {
    title: "Controlled cooling for structural integrity",
    text: "Gradual water-bath cooling prevents deformation and keeps roundness within standard limits.",
    points: ["Multi-stage cooling lines", "Stress-relief stabilization", "Inline dimensional checks"],
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=900&q=80"
  },
  4: {
    title: "Final testing and dispatch readiness",
    text: "Each lot is tested for pressure and impact resistance before packaging and shipment.",
    points: ["Hydrostatic pressure tests", "Impact and flattening tests", "Batch-wise release approval"],
    image: "https://images.unsplash.com/photo-1523476843875-43c2cb89aa85?auto=format&fit=crop&w=800&q=80"
  }
};

const thumbnails = [...document.querySelectorAll(".thumb")];
let imageIndex = 0;
let previousScrollY = window.scrollY;

thumbnails.forEach((thumb, index) => {
  thumb.style.backgroundImage = `url("${thumb.dataset.image}")`;
  thumb.addEventListener("click", () => setMainImage(index));
  thumb.addEventListener("mouseenter", () => setMainImage(index));
});

function setMainImage(index) {
  imageIndex = (index + thumbnails.length) % thumbnails.length;
  const selected = thumbnails[imageIndex];
  mainImage.src = selected.dataset.image;
  thumbnails.forEach((thumb) => thumb.classList.remove("active"));
  selected.classList.add("active");
  zoomPreview.style.backgroundImage = `url("${selected.dataset.image}")`;
}

prevImageBtn.addEventListener("click", () => setMainImage(imageIndex - 1));
nextImageBtn.addEventListener("click", () => setMainImage(imageIndex + 1));

// mouse handler for the image zoom on the top hero section 
function updateZoom(event) {
  const rect = zoomTarget.getBoundingClientRect();
  const relativeX = (event.clientX - rect.left) / rect.width;
  const relativeY = (event.clientY - rect.top) / rect.height;
  const x = Math.max(0, Math.min(100, relativeX * 100));
  const y = Math.max(0, Math.min(100, relativeY * 100));
  zoomPreview.style.backgroundSize = "240%";
  zoomPreview.style.backgroundPosition = `${x}% ${y}%`;
}

// image hero zoom listener
zoomTarget.addEventListener("mouseenter", () => {
  if (window.matchMedia("(hover: hover)").matches) {
    zoomPreview.classList.add("active");
    zoomTarget.classList.add("zooming");
  }
});

zoomTarget.addEventListener("mouseleave", () => {
  zoomPreview.classList.remove("active");
  zoomTarget.classList.remove("zooming");
});

zoomTarget.addEventListener("mousemove", updateZoom);

//  click handler for the previous image of the applications
appPrev.addEventListener("click", () => {
  appRow.scrollBy({ left: -260, behavior: "smooth" });
});

//  click handler for the next image of the applications
appNext.addEventListener("click", () => {
  appRow.scrollBy({ left: 260, behavior: "smooth" });
});

// tab button handler with dynamic content update from the json data 
tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabButtons.forEach((tabBtn) => tabBtn.classList.remove("active"));
    btn.classList.add("active");

    const { title, text, points, image } = tabData[btn.dataset.tab];
    tabContent.innerHTML = `
      <h3>${title}</h3>
      <p>${text}</p>
      <ul>
        ${points.map((point) => `<li>${point}</li>`).join("")}
      </ul>
    `;
    tabImage.src = image;
  });
});

function openCatalogueModal() {
  if (!catalogueModal) return;
  if (popupEmailInput && catalogueEmailInput && catalogueEmailInput.value.trim()) {
    popupEmailInput.value = catalogueEmailInput.value.trim();
  }
  catalogueModal.classList.add("open");
  catalogueModal.setAttribute("aria-hidden", "false");
}

function closeCatalogueModal() {
  if (!catalogueModal) return;
  catalogueModal.classList.remove("open");
  catalogueModal.setAttribute("aria-hidden", "true");
}

function openQuoteModal() {
  if (!quoteModal) return;
  quoteModal.classList.add("open");
  quoteModal.setAttribute("aria-hidden", "false");
}

function closeQuoteModal() {
  if (!quoteModal) return;
  quoteModal.classList.remove("open");
  quoteModal.setAttribute("aria-hidden", "true");
}

if (openCatalogueModalBtn) {
  openCatalogueModalBtn.addEventListener("click", openCatalogueModal);
}

if (closeCatalogueModalBtn) {
  closeCatalogueModalBtn.addEventListener("click", closeCatalogueModal);
}

if (openQuoteModalBtns.length) {
  openQuoteModalBtns.forEach((button) => {
    button.addEventListener("click", openQuoteModal);
  });
}

if (closeQuoteModalBtn) {
  closeQuoteModalBtn.addEventListener("click", closeQuoteModal);
}

if (catalogueModal) {
  catalogueModal.addEventListener("click", (event) => {
    if (event.target === catalogueModal) {
      closeCatalogueModal();
    }
  });
}

if (quoteModal) {
  quoteModal.addEventListener("click", (event) => {
    if (event.target === quoteModal) {
      closeQuoteModal();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (catalogueModal?.classList.contains("open")) {
    closeCatalogueModal();
  }
  if (quoteModal?.classList.contains("open")) {
    closeQuoteModal();
  }
});

if (catalogueModalForm) {
  catalogueModalForm.addEventListener("submit", (event) => {
    event.preventDefault();
    closeCatalogueModal();
    window.alert("Thanks! We will email the catalogue to you shortly.");
  });
}

if (quoteModalForm) {
  quoteModalForm.addEventListener("submit", (event) => {
    event.preventDefault();
    closeQuoteModal();
    window.alert("Thanks! Our team will contact you shortly.");
  });
}

setMainImage(0);
