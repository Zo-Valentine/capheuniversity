(() => {
  "use strict";

  const data = window.CAPHE_DATA || {};

  // Shared footer year
  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  // Responsive navigation
  const menuButton = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector(".main-nav");

  if (menuButton && mainNav) {
    menuButton.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
      });
    });
  }

  // Resource library search
  const searchInput = document.querySelector("#resource-search");
  const resourceCards = [...document.querySelectorAll(".resource-card")];
  const emptyState = document.querySelector("#resource-empty");
  const resourceCount = document.querySelector("#resource-count");

  function filterResources() {
    if (!searchInput) return;

    const query = searchInput.value.trim().toLowerCase();
    let visible = 0;

    resourceCards.forEach((card) => {
      const searchable = [
        card.dataset.search || "",
        card.textContent || ""
      ].join(" ").toLowerCase();

      const matches = searchable.includes(query);
      card.hidden = !matches;

      if (matches) visible += 1;
    });

    if (resourceCount) {
      resourceCount.textContent = `${visible} resource${visible === 1 ? "" : "s"}`;
    }

    if (emptyState) {
      emptyState.hidden = visible !== 0;
    }
  }

  if (searchInput) {
    searchInput.addEventListener("input", filterResources);
  }

  // Resource preview modal
  const modal = document.querySelector("#resource-modal");
  const modalTitle = document.querySelector("#modal-title");
  const modalContent = document.querySelector("#modal-content");
  const modalGetBtn = document.querySelector("#modal-get-btn");
  const modalStepPreview = document.querySelector("#modal-step-preview");
  const modalStepIntake = document.querySelector("#modal-step-intake");
  const modalIntakeTitle = document.querySelector("#modal-intake-title");
  const resourceIntakeForm = document.querySelector("#resource-intake-form");
  const closeModalButtons = document.querySelectorAll("[data-close-modal]");
  let lastFocusedElement = null;
  let currentResourceId = null;

  const PDF_MAP = {
    "starter-kit":     "resources/caphe-california-personal-finance-educator-starter-kit-v1.pdf",
    "course-blueprint":"resources/caphe-california-personal-finance-course-blueprint-v1.pdf",
    "student-workbook":"resources/caphe-student-financial-life-workbook-v1.pdf",
    "alignment-matrix":"resources/caphe-california-13-topic-alignment-matrix-v1.pdf",
    "instructor-guide":"resources/caphe-instructor-facilitator-guide-v1.pdf",
  };

  function openResourcePreview(resourceId, trigger) {
    const resource = data.resources?.[resourceId];

    if (!resource || !modal || !modalTitle || !modalContent) return;

    lastFocusedElement = trigger || document.activeElement;
    modalTitle.textContent = resource.title;

    currentResourceId = resourceId;
    if (modalStepPreview) modalStepPreview.hidden = false;
    if (modalStepIntake) modalStepIntake.hidden = true;
    if (resourceIntakeForm) {
      resourceIntakeForm.reset();
      const msg = resourceIntakeForm.querySelector(".form-message");
      if (msg) msg.textContent = "";
    }

    const description = document.createElement("p");
    description.textContent = resource.description;

    const heading = document.createElement("h3");
    heading.textContent = "What's included";

    const list = document.createElement("ul");
    list.className = "modal-content-list";

    resource.sections.forEach((section) => {
      const item = document.createElement("li");
      item.textContent = section;
      list.appendChild(item);
    });

    const note = document.createElement("p");
    note.className = "fine-print";
    note.textContent = resource.note;

    modalContent.replaceChildren(description, heading, list, note);
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    modal.querySelector(".modal-close")?.focus();
  }

  function closeResourcePreview() {
    if (!modal) return;

    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");

    if (modalStepPreview) modalStepPreview.hidden = false;
    if (modalStepIntake) modalStepIntake.hidden = true;
    if (resourceIntakeForm) {
      resourceIntakeForm.reset();
      const msg = resourceIntakeForm.querySelector(".form-message");
      if (msg) msg.textContent = "";
    }

    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  // Advance to intake step when user clicks "Get free download →"
  if (modalGetBtn) {
    modalGetBtn.addEventListener("click", () => {
      if (!modalStepPreview || !modalStepIntake) return;
      if (modalIntakeTitle && modalTitle) {
        modalIntakeTitle.textContent = modalTitle.textContent;
      }
      modalStepPreview.hidden = true;
      modalStepIntake.hidden = false;
      resourceIntakeForm?.querySelector('input[name="name"]')?.focus();
    });
  }

  // Gate form: capture lead then trigger PDF download
  if (resourceIntakeForm) {
    resourceIntakeForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      const message = resourceIntakeForm.querySelector(".form-message");
      const submitBtn = resourceIntakeForm.querySelector('button[type="submit"]');

      if (!resourceIntakeForm.checkValidity()) {
        resourceIntakeForm.reportValidity();
        return;
      }

      const formData = Object.fromEntries(new FormData(resourceIntakeForm).entries());

      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = "One moment..."; }
      if (message) message.textContent = "";

      try {
        await submitLead(resourceIntakeForm, formData);

        // Trigger PDF open in new tab
        const pdfUrl = PDF_MAP[currentResourceId];
        if (pdfUrl) {
          const link = document.createElement("a");
          link.href = pdfUrl;
          link.target = "_blank";
          link.rel = "noopener";
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        }

        if (message) message.textContent = "Your download is opening — check your new tab.";
        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = "Download free resource →"; }

        setTimeout(closeResourcePreview, 2400);
      } catch {
        if (message) message.textContent = "Could not complete your request. Please try again.";
        if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = "Download free resource →"; }
      }
    });
  }

  document.querySelectorAll(".preview-button").forEach((button) => {
    button.addEventListener("click", () => {
      openResourcePreview(button.dataset.resource, button);
    });
  });

  closeModalButtons.forEach((button) => {
    button.addEventListener("click", closeResourcePreview);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal?.classList.contains("is-open")) {
      closeResourcePreview();
    }
  });

  const API_BASE = window.CAPHE_API_BASE || "";

  async function submitLead(form, formData) {
    const response = await fetch(`${API_BASE}/api/v1/leads`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      throw new Error(err.detail || `Request failed (${response.status})`);
    }

    return response.json();
  }

  document.querySelectorAll("[data-lead-form]").forEach((form) => {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      const message = form.querySelector(".form-message");
      const submitButton = form.querySelector('button[type="submit"]');

      if (!form.reportValidity()) return;

      const formData = Object.fromEntries(new FormData(form).entries());

      if (message) {
        message.textContent = "Processing your request...";
      }

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Please wait...";
      }

      try {
        await submitLead(form, formData);

        if (message) {
          message.textContent =
            form.id === "educator-registration"
              ? "Thank you — your educator access request has been received. We'll be in touch shortly."
              : "Thank you — your inquiry has been received. We'll be in touch shortly.";
        }

        form.reset();
      } catch (error) {
        if (message) {
          message.textContent =
            "We could not process this request. Please try again later.";
        }
      } finally {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.textContent =
            form.id === "educator-registration"
              ? "Request free educator access →"
              : form.id === "sponsor-inquiry"
                ? "Request partnership information"
                : "Submit inquiry";
        }
      }
    });
  });
})();
