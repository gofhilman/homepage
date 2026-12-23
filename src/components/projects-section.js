import projectsData from "../data/projects-data";

class ProjectsSection extends HTMLElement {
  connectedCallback() {
    const { paragraphs } = projectsData;

    this.innerHTML = `
      <section class="section" data-section="projects">
        <h2>Projects</h2>
        <div class="text-block">
          ${paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join("")}
        </div>
      </section>
    `;
  }
}

customElements.define("projects-section", ProjectsSection);
