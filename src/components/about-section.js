import aboutData from "../data/about-data";
import { renderContent } from "../modules/content-renderer";

class AboutSection extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <section class="section" data-section="about">
        <h2>About</h2>
        ${renderContent(aboutData)}
      </section>
    `;
  }
}

customElements.define("about-section", AboutSection);
