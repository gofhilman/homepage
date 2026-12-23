import aboutData from "../data/about-data";

class AboutSection extends HTMLElement {
  connectedCallback() {
    const { image, imageAlt, paragraphs } = aboutData;

    this.innerHTML = `
      <section class="section" data-section="about">
        <h2>About</h2>
        <div class="image-frame content-image">
          <span class="frame">
            <img src="${image}" alt="${imageAlt}" loading="lazy" />
          </span>
        </div>
        <div class="text-block">
          ${paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join("")}
        </div>
      </section>
    `;
  }
}

customElements.define("about-section", AboutSection);
