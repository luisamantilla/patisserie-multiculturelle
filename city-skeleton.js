const config = window.CITY_SKELETON;
const tabsRoot = document.querySelector("#bakery-tabs");
const panel = document.querySelector("#bakery-panel");

const textPlaceholder = '<div class="copy-placeholder"><span></span><span></span><span></span></div>';
function photoMarkup(photo, alt, label) {
  const image = photo
    ? `<img src="${photo}" alt="${alt || ""}" onerror="this.remove()" />`
    : "";
  return `${image}<span>${label}</span>`;
}

function productMarkup(product, index) {
  const item = typeof product === "string" ? { name: product } : product;
  const base = item.base ? `<p>${item.base}</p>` : textPlaceholder;
  const change = item.change ? `<p>${item.change}</p>` : textPlaceholder;
  const voice = item.voice
    ? `<blockquote>${item.voice}</blockquote>`
    : '<p class="quote-placeholder">Emplacement pour une citation vérifiée.</p>';
  const price = item.price ? `<p class="product-price">${item.price}</p>` : "";

  return `
    <article class="product">
      <div class="product-media"><div class="product-photo">${photoMarkup(item.photo, item.photoAlt, `Photographie du produit ${index + 1}`)}</div></div>
      <div class="product-content">
        <h3>${item.name}</h3>
        ${price}
        <div class="spotlight-parts">
          <section class="spotlight-part"><h4>La base</h4>${base}</section>
          <section class="spotlight-part"><h4>Ce qui change et pourquoi</h4>${change}</section>
          <section class="spotlight-part"><h4>${item.voiceLabel || "La voix du boulanger"}</h4>${voice}</section>
        </div>
      </div>
    </article>`;
}

function renderBakery(index) {
  const bakery = config.bakeries[index];
  [...tabsRoot.children].forEach((tab, tabIndex) => tab.setAttribute("aria-selected", String(tabIndex === index)));
  const intro = bakery.intro
    ? bakery.intro.map((paragraph) => `<p>${paragraph}</p>`).join("")
    : `<p>Courte présentation de la boulangerie, du boulanger, de ses influences et de son rapport à ${config.city}.</p>`;
  const facts = bakery.facts || ["Lieu", "Boulanger ou fondateurs", "Histoire courte", "Influences principales"];

  panel.innerHTML = `
    <section class="bakery-overview">
      <div class="overview-photo">${photoMarkup(bakery.photo, bakery.photoAlt, `Photographie de ${bakery.name}`)}</div>
      <div class="overview-copy">
        <h2>${bakery.name}</h2>
        <div class="overview-bottom">
          <div class="overview-text">${intro}</div>
          <ul class="overview-facts">${facts.map((fact) => `<li>${fact}</li>`).join("")}</ul>
        </div>
      </div>
    </section>
    <div class="product-list">${bakery.products.map(productMarkup).join("")}</div>`;
}

config.bakeries.forEach((bakery, index) => {
  const button = document.createElement("button");
  button.className = "bakery-tab";
  button.type = "button";
  button.setAttribute("role", "tab");
  button.textContent = bakery.name;
  button.addEventListener("click", () => renderBakery(index));
  tabsRoot.append(button);
});

renderBakery(config.startIndex || 0);
