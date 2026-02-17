// script.js (COMPLETO, con modificaciones: todos los botones a WhatsApp por mensaje)

// ==========================
// CONFIGURACIÓN (EDITA AQUÍ)
// ==========================

// WhatsApp ventas (Chile: 56 + número)
const WHATSAPP_NUMBER = "56991999301";

// Mensajes por tipo de botón (data-wa="...")
const WA_MESSAGES = {
  cotizar: [
    "Hola, quiero cotizar/comprar una Landing POWESE.",
    "",
    "Te dejo mis datos:",
    "1) Rubro/negocio:",
    "2) Nombre:",
    "3) WhatsApp:",
    "4) ¿Tienes dominio? (sí/no):",
    "5) Referencia/ejemplo (si tienes):"
  ].join("\n"),

  landing: [
    "Hola, quiero la Landing POWESE por $23.990 (sistema completo).",
    "",
    "Te dejo mis datos:",
    "1) Rubro/negocio:",
    "2) Nombre:",
    "3) WhatsApp:",
    "4) ¿Tienes dominio? (sí/no):",
    "5) Referencia/ejemplo (si tienes):"
  ].join("\n"),

  manual: [
    "Hola, quiero comprar el Manual POWESE Web por $35.000.",
    "",
    "Mis datos:",
    "1) Nombre:",
    "2) Email:",
    "",
    "¿Me envías el link de pago?"
  ].join("\n")
};

// Footer links
const SUPPORT_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola, tengo una consulta sobre POWESE.")}`;
const TERMS_URL = "#";

// ==========================

function qs(sel) { return document.querySelector(sel); }
function qsa(sel) { return Array.from(document.querySelectorAll(sel)); }

qs("#year").textContent = new Date().getFullYear();

// Modales (siguen existiendo en tu HTML; ya no se usan para el flujo principal)
const payLandingModal = qs("#payLandingModal");
const manualModal = qs("#manualModal");
const contactModal = qs("#contactModal");

const closePayLanding = qs("#closePayLanding");
const closeManual = qs("#closeManual");
const closeContact = qs("#closeContact");

const copyLandingPay = qs("#copyLandingPay");
const copyManualPay = qs("#copyManualPay");
const copyWhatsApp = qs("#copyWhatsApp");

function openWhatsApp(key = "cotizar") {
  const message = WA_MESSAGES[key] || WA_MESSAGES.cotizar;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  if (!WHATSAPP_NUMBER || WHATSAPP_NUMBER.includes("X")) {
    alert("Configura WHATSAPP_NUMBER en script.js");
    return;
  }
  window.open(url, "_blank", "noopener,noreferrer");
}

// ==========================
// BOTONES -> WHATSAPP
// ==========================
qsa("[data-wa]").forEach(btn => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    openWhatsApp(btn.dataset.wa);
  });
});

// Compatibilidad: si te queda algún botón viejo con data-contact
qsa("[data-contact]").forEach(btn => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    openWhatsApp("cotizar");
  });
});

// ==========================
// CIERRE DE MODALES (por si los mantienes)
// ==========================
closePayLanding?.addEventListener("click", () => payLandingModal?.close());
closeManual?.addEventListener("click", () => manualModal?.close());
closeContact?.addEventListener("click", () => contactModal?.close());

// ==========================
// BOTONES COPIAR (por si mantienes modales)
// Nota: estos copiaban links de pago, pero ya no hay variables de pago en esta versión.
// Si quieres mantenerlos, copia el mensaje o borra estos botones del HTML.
// ==========================
copyLandingPay?.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText("Configura un link de pago si lo necesitas."); copyLandingPay.textContent = "Copiado ✓"; }
  catch { copyLandingPay.textContent = "No se pudo copiar"; }
  setTimeout(() => (copyLandingPay.textContent = "Copiar enlace"), 1200);
});

copyManualPay?.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText("Configura un link de pago si lo necesitas."); copyManualPay.textContent = "Copiado ✓"; }
  catch { copyManualPay.textContent = "No se pudo copiar"; }
  setTimeout(() => (copyManualPay.textContent = "Copiar enlace"), 1200);
});

copyWhatsApp?.addEventListener("click", async () => {
  // Copia el mensaje “cotizar” por defecto
  try { await navigator.clipboard.writeText(WA_MESSAGES.cotizar); copyWhatsApp.textContent = "Copiado ✓"; }
  catch { copyWhatsApp.textContent = "No se pudo copiar"; }
  setTimeout(() => (copyWhatsApp.textContent = "Copiar mensaje"), 1200);
});

// Footer links
qs("#linkSoporte")?.addEventListener("click", (e) => {
  if (!SUPPORT_URL || SUPPORT_URL === "#") return;
  e.preventDefault();
  window.open(SUPPORT_URL, "_blank", "noopener,noreferrer");
});

qs("#linkTerminos")?.addEventListener("click", (e) => {
  if (!TERMS_URL || TERMS_URL === "#") return;
  e.preventDefault();
  window.open(TERMS_URL, "_blank", "noopener,noreferrer");
});
