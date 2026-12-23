import changelogData from "../data/changelog-data";

class ChangelogSection extends HTMLElement {
  connectedCallback() {
    const { intro, years } = changelogData;

    this.innerHTML = `
      <section class="section" data-section="changelog">
        <h2>Changelog</h2>
        <div class="text-block">
          <p>${intro}</p>
        </div>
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
                    return `<li>${entry.action} ${content}</li>`;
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
