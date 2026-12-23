import contactData from "../data/contact-data";

class ContactSection extends HTMLElement {
  connectedCallback() {
    const { paragraphs, closingLabel, fields, submitLabel, successMessage } =
      contactData;

    this.innerHTML = `
      <section class="section" data-section="contact">
        <h2>Contact</h2>
        <div class="text-block">
          ${paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join("")}
          <p><strong>${closingLabel}</strong></p>
        </div>
        <form class="contact-form">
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
              <input
                type="checkbox"
                name="consent"
                id="contact-consent"
                required
              />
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

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!form.reportValidity()) {
        return;
      }

      status.textContent = successMessage;
      form.reset();
    });
  }
}

customElements.define("contact-section", ContactSection);
