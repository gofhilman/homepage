import blogData from "../data/blog-data";
import { renderContent } from "../modules/content-renderer";

class BlogSection extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <section class="section" data-section="blog">
        <h2>Blog</h2>
        ${renderContent(blogData)}
      </section>
    `;
  }
}

customElements.define("blog-section", BlogSection);
