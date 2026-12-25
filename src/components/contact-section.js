import contactData from "../data/contact-data";

class ContactSection extends HTMLElement {
  connectedCallback() {
    const {
      paragraphs,
      closingLabel,
      fields,
      submitLabel,
      consentErrorMessage,
      sendingMessage,
      successMessage,
      errorMessage,
      accessKey,
    } = contactData;

    this.innerHTML = `
      <section class="section" data-section="contact">
        <h2>Contact</h2>
        <div class="text-block">
          ${paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join("")}
          <p><strong>${closingLabel}</strong></p>
        </div>
        <form
          class="contact-form"
          action="https://api.web3forms.com/submit"
          method="POST"
        >
          <input type="hidden" name="access_key" value="${accessKey}" />
          <div class="field">
            <input
              type="text"
              name="name"
              id="contact-name"
              placeholder="${fields.namePlaceholder}"
              maxlength="128"
              required
            />
          </div>
          <div class="field">
            <input
              type="text"
              name="company"
              id="contact-company"
              placeholder="${fields.companyPlaceholder}"
              maxlength="128"
            />
          </div>
          <div class="field">
            <input
              type="email"
              name="email"
              id="contact-email"
              placeholder="${fields.emailPlaceholder}"
              maxlength="128"
              required
            />
          </div>
          <div class="field">
            <input
              type="tel"
              name="phone"
              id="contact-phone"
              placeholder="${fields.phonePlaceholder}"
              pattern="[0-9\\-\\(\\)+ #*]+"
              minlength="7"
              maxlength="28"
            />
          </div>
          <div class="field">
            <input
              type="text"
              name="subject"
              id="contact-subject"
              placeholder="${fields.subjectPlaceholder}"
              maxlength="128"
              required
            />
          </div>
          <div class="field">
            <textarea
              name="message"
              id="contact-message"
              placeholder="${fields.messagePlaceholder}"
              maxlength="16384"
              required
            ></textarea>
          </div>
          <div class="field">
            <div class="checkbox">
              <input type="checkbox" id="contact-consent" />
              <label for="contact-consent">
                <span>${fields.consentLabel}</span>
              </label>
            </div>
          </div>
          <div class="actions">
            <button type="submit" class="button">${submitLabel}</button>
          </div>
          <p class="form-status" role="status" aria-live="polite"></p>
        </form>
      </section>
    `;

    const form = this.querySelector(".contact-form");
    const status = this.querySelector(".form-status");
    const submitButton = form.querySelector('button[type="submit"]');
    const consentInput = form.querySelector("#contact-consent");

    const setStatus = (message, isError = false) => {
      status.textContent = message;
      status.classList.toggle("form-status--error", isError);
    };

    consentInput.addEventListener("change", () => {
      if (consentInput.checked && status.textContent === consentErrorMessage) {
        setStatus("");
      }
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      if (!consentInput.checked) {
        setStatus(consentErrorMessage, true);
        consentInput.focus();
        return;
      }

      if (!form.reportValidity()) {
        return;
      }

      submitButton.disabled = true;
      setStatus(sendingMessage);

      try {
        const response = await fetch(form.action, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: new FormData(form),
        });
        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Submission failed");
        }

        setStatus(successMessage);
        form.reset();
      } catch {
        setStatus(errorMessage, true);
      } finally {
        submitButton.disabled = false;
      }
    });
  }
}

customElements.define("contact-section", ContactSection);
