(function renderPageContent() {
  const data = window.siteProntoData;

  if (!data) {
    return;
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function renderList(items, className = "") {
    const classAttribute = className ? ` class="${className}"` : "";
    return `<ul${classAttribute}>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
  }

  function setHtml(id, html) {
    const element = document.getElementById(id);
    if (element) {
      element.innerHTML = html;
    }
  }

  setHtml(
    "heroStats",
    data.heroStats
      .map(
        (item) => `
          <div>
            <strong>${escapeHtml(item.title)}</strong>
            <span>${escapeHtml(item.text)}</span>
          </div>
        `,
      )
      .join(""),
  );

  setHtml(
    "benefitsList",
    data.benefits
      .map(
        (item) => `
          <span>
            <strong>${escapeHtml(item.title)}</strong>
            <small>${escapeHtml(item.text)}</small>
          </span>
        `,
      )
      .join(""),
  );

  setHtml(
    "modelGrid",
    data.models
      .map(
        (model) => `
          <article class="model-card">
            <div class="model-preview ${escapeHtml(model.previewClass)}" aria-label="Prévia do modelo ${escapeHtml(model.name)}">
              <div class="mock-browser ${escapeHtml(model.mockClass)}">
                <div class="mock-nav"></div>
                <div class="mock-hero">
                  <span>${escapeHtml(model.mockLabel)}</span>
                  <strong>${escapeHtml(model.mockTitle)}</strong>
                </div>
                <div class="mock-row">
                  <i></i>
                  <i></i>
                  <i></i>
                </div>
              </div>
            </div>
            <span class="model-tag">${escapeHtml(model.tag)}</span>
            <h3>${escapeHtml(model.name)}</h3>
            <p>${escapeHtml(model.description)}</p>
            ${renderList(model.features, "model-list")}
            <div class="card-actions">
              <a href="#contato" data-model-choice="${escapeHtml(model.name)}">Escolher</a>
              <button type="button" data-preview="${escapeHtml(model.name)}">Resumo</button>
            </div>
          </article>
        `,
      )
      .join(""),
  );

  setHtml(
    "demoStack",
    data.models
      .map(({ demo }) => {
        const navLinks = demo.nav.map((item) => `<span>${escapeHtml(item)}</span>`).join("");
        const tiles = demo.tiles.map((item) => `<span>${escapeHtml(item)}</span>`).join("");
        const details = demo.details.map((item) => `<span>${escapeHtml(item)}</span>`).join("");

        return `
          <article class="demo-card ${escapeHtml(demo.className)}">
            <div class="demo-copy">
              <span class="demo-kicker">${escapeHtml(demo.number)}</span>
              <h3>${escapeHtml(demo.title)}</h3>
              <p>${escapeHtml(demo.text)}</p>
              ${renderList(demo.bullets)}
              <div class="demo-details">${details}</div>
            </div>
            <div class="site-demo">
              <div class="demo-nav">
                <strong>${escapeHtml(demo.siteName)}</strong>
                ${navLinks}
              </div>
              <div class="demo-hero">
                <small>${escapeHtml(demo.kicker)}</small>
                <strong>${escapeHtml(demo.headline)}</strong>
                <em>${escapeHtml(demo.cta)}</em>
              </div>
              <div class="demo-tiles">${tiles}</div>
            </div>
          </article>
        `;
      })
      .join(""),
  );

  setHtml(
    "processSteps",
    data.processSteps
      .map(
        (step) => `
          <div>
            <span>${escapeHtml(step.number)}</span>
            <h3>${escapeHtml(step.title)}</h3>
            <p>${escapeHtml(step.text)}</p>
          </div>
        `,
      )
      .join(""),
  );

  setHtml(
    "pricingGrid",
    data.plans
      .map(
        (plan) => `
          <article class="price-card${plan.featured ? " featured" : ""}">
            ${plan.badge ? `<div class="plan-badge">${escapeHtml(plan.badge)}</div>` : ""}
            <h3>${escapeHtml(plan.name)}</h3>
            <strong>${escapeHtml(plan.price)}</strong>
            <p>${escapeHtml(plan.text)}</p>
            ${renderList(plan.features)}
            <a href="#contato" data-plan-choice="${escapeHtml(plan.name)}">Solicitar orçamento</a>
          </article>
        `,
      )
      .join(""),
  );

  setHtml(
    "faqList",
    data.faqs
      .map(
        (faq) => `
          <details>
            <summary>${escapeHtml(faq.question)}</summary>
            <p>${escapeHtml(faq.answer)}</p>
          </details>
        `,
      )
      .join(""),
  );

  const modelSelect = document.getElementById("modelSelect");
  if (modelSelect) {
    modelSelect.insertAdjacentHTML(
      "beforeend",
      data.models
        .map((model) => `<option>${escapeHtml(model.name)}</option>`)
        .join("") + "<option>Ainda não sei</option>",
    );
  }
})();
