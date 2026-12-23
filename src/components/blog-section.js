import blogData from "../data/blog-data";

class BlogSection extends HTMLElement {
  connectedCallback() {
    const { paragraphs } = blogData;

    this.innerHTML = `
      <section class="section" data-section="blog">
        <h2>Blog</h2>
        <div class="text-block">
          ${paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join("")}
        </div>
      </section>
    `;
  }
}

customElements.define("blog-section", BlogSection);
