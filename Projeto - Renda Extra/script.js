const whatsappNumber = "5592984162306";
const whatsappMessage = "Olá! Vi os modelos de site e quero tirar uma dúvida.";
const models = window.siteProntoData?.models || [];
const previewDetails = Object.fromEntries(
  models.map((model) => [model.name, model.previewDetails]),
);

function getStoredJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
  } catch {
    return fallback;
  }
}

function setFieldValue(fieldSelector, value) {
  const field = document.querySelector(fieldSelector);
  if (field) {
    field.value = value;
  }
}

function bindFieldFill(selector, fieldSelector, getValue) {
  document.querySelectorAll(selector).forEach((element) => {
    element.addEventListener("click", () => {
      setFieldValue(fieldSelector, getValue(element));
    });
  });
}

const themeButtons = document.querySelectorAll("[data-theme-choice]");
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

function applyTheme(choice) {
  const selectedTheme = choice === "system"
    ? (systemTheme.matches ? "dark" : "light")
    : choice;

  document.documentElement.dataset.theme = selectedTheme;
  document.documentElement.dataset.themeMode = choice;

  themeButtons.forEach((button) => {
    button.setAttribute(
      "aria-pressed",
      String(button.dataset.themeChoice === choice),
    );
  });
}

const savedTheme = localStorage.getItem("siteProntoTheme") || "system";
applyTheme(savedTheme);

themeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const choice = button.dataset.themeChoice;
    localStorage.setItem("siteProntoTheme", choice);
    applyTheme(choice);
  });
});

systemTheme.addEventListener("change", () => {
  const currentChoice = localStorage.getItem("siteProntoTheme") || "system";
  if (currentChoice === "system") {
    applyTheme("system");
  }
});

document.querySelectorAll("[data-whatsapp-link]").forEach((link) => {
  const encodedMessage = encodeURIComponent(whatsappMessage);
  link.href = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
});

bindFieldFill(
  "[data-model-choice]",
  'select[name="modelo"]',
  (element) => element.dataset.modelChoice,
);

bindFieldFill(
  "[data-plan-choice]",
  'textarea[name="mensagem"]',
  (element) => `Tenho interesse no pacote ${element.dataset.planChoice}.`,
);

const dialog = document.getElementById("previewDialog");
const dialogTitle = document.getElementById("dialogTitle");
const dialogText = document.getElementById("dialogText");
const dialogAction = document.getElementById("dialogAction");

document.querySelectorAll("[data-preview]").forEach((button) => {
  button.addEventListener("click", () => {
    const model = button.dataset.preview;
    dialogTitle.textContent = model;
    dialogText.textContent = previewDetails[model] || "";
    dialogAction.onclick = () => {
      setFieldValue('select[name="modelo"]', model);
      dialog.close();
    };
    dialog.showModal();
  });
});

document.querySelector(".dialog-close").addEventListener("click", () => {
  dialog.close();
});

document.getElementById("leadForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const form = event.currentTarget;
  const formData = new FormData(form);
  const lead = Object.fromEntries(formData.entries());
  lead.data = new Date().toISOString();

  const savedLeads = getStoredJson("siteProntoLeads", []);
  savedLeads.push(lead);
  localStorage.setItem("siteProntoLeads", JSON.stringify(savedLeads));

  document.getElementById("formStatus").textContent =
    "Pedido salvo para teste. Depois podemos enviar esses dados para um banco online.";
  form.reset();
});
