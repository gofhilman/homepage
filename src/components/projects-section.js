import projectsData from "../data/projects-data";
import { renderContent } from "../modules/content-renderer";

class ProjectsSection extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <section class="section" data-section="projects">
        <h2>Projects</h2>
        ${renderContent(projectsData)}
      </section>
    `;
  }
}

customElements.define("projects-section", ProjectsSection);
