const config = window.CITY_SKELETON;
const tabsRoot = document.querySelector("#bakery-tabs");
const panel = document.querySelector("#bakery-panel");

function productMarkup(product, index) {
  return `
    <article class="product">
      <div class="product-media"><div class="product-photo"><span>Photographie du produit ${index + 1}</span></div></div>
      <div class="product-content">
        <h3>${product}</h3>
        <div class="spotlight-parts">
          <section class="spotlight-part"><h4>La base</h4><div class="copy-placeholder"><span></span><span></span><span></span></div></section>
          <section class="spotlight-part"><h4>Ce qui change et pourquoi</h4><div class="copy-placeholder"><span></span><span></span><span></span></div></section>
          <section class="spotlight-part"><h4>La voix du boulanger</h4><p class="quote-placeholder">Emplacement pour une citation vérifiée.</p></section>
        </div>
      </div>
    </article>`;
}

function renderBakery(index) {
  const bakery = config.bakeries[index];
  [...tabsRoot.children].forEach((tab, tabIndex) => tab.setAttribute("aria-selected", String(tabIndex === index)));
  panel.innerHTML = `
    <section class="bakery-overview">
      <div class="overview-photo">Photographie de ${bakery.name}</div>
      <div class="overview-copy">
        <h2>${bakery.name}</h2>
        <div class="overview-bottom">
          <p>Courte présentation de la boulangerie, du boulanger, de ses influences et de son rapport à ${config.city}.</p>
          <ul class="overview-facts"><li>Lieu</li><li>Boulanger ou fondateurs</li><li>Histoire courte</li><li>Influences principales</li></ul>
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

renderBakery(0);
