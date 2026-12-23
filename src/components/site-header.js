import siteData from "../data/site-data";

class SiteHeader extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <header class="site-header">
        <p class="site-title"><a href="#home">${siteData.title}</a></p>
        <hr class="divider" />
      </header>
    `;
  }
}

customElements.define("site-header", SiteHeader);
