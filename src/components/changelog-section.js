import changelogData from "../data/changelog-data";

class ChangelogSection extends HTMLElement {
  connectedCallback() {
    const { years } = changelogData;

    this.innerHTML = `
      <section class="section" data-section="changelog">
        <h2>Changelog</h2>
        <div class="changelog">
          ${years
            .map(
              (group) => `
            <div class="changelog-year">
              <h3 class="year-heading">${group.year}</h3>
              <ul class="changelog-list">
                ${group.entries
                  .map((entry) => {
                    const content = entry.href
                      ? `<a href="${entry.href}" target="_blank" rel="noopener noreferrer">${entry.text}</a>`
                      : entry.text;
                    const actionClass = entry.action.toLowerCase();
                    return `<li><span class="changelog-action changelog-action--${actionClass}">${entry.action}:</span> ${content}</li>`;
                  })
                  .join("")}
              </ul>
            </div>
          `,
            )
            .join("")}
        </div>
      </section>
    `;
  }
}

customElements.define("changelog-section", ChangelogSection);
