function renderBlock(block) {
  switch (block.type) {
    case "subheader":
      return `<h3 class="subheader">${block.text}</h3>`;

    case "image":
      return `
        <div class="image-frame content-image">
          <span class="frame">
            <img src="${block.src}" alt="${block.alt}" loading="lazy" />
          </span>
        </div>
      `;

    case "paragraph":
      return `
        <div class="text-block">
          ${block.text.map((paragraph) => `<p>${paragraph}</p>`).join("")}
        </div>
      `;

    default:
      return "";
  }
}

function renderContent(content) {
  return content.map(renderBlock).join("");
}

export { renderContent };
