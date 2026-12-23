import homeData from "../data/home-data";

class HomeSection extends HTMLElement {
  connectedCallback() {
    const { name, avatar, avatarAlt, intro } = homeData;

    this.innerHTML = `
      <section class="section" data-section="home">
        <div class="image-frame avatar-frame">
          <span class="frame"><img src="${avatar}" alt="${avatarAlt}" /></span>
        </div>
        <h1>${name}</h1>
        <div class="text-block">
          <p>${intro}</p>
        </div>
      </section>
    `;
  }
}

customElements.define("home-section", HomeSection);
