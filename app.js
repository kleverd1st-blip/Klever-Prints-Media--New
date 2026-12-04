const WHATSAPP = "2348132696625";
const form = document.getElementById("quoteForm");
const status = document.getElementById("formStatus");
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("mainNav").classList.toggle("open");
});
document.querySelectorAll("#mainNav a").forEach(link => link.addEventListener("click", () => {
  document.getElementById("mainNav").classList.remove("open");
}));

form.addEventListener("submit", event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const message = [
    "Hello Klever Prints Media, I would like to request a quotation.",
    "",
    `Name: ${data.get("name")}`,
    `Phone: ${data.get("phone")}`,
    `Service: ${data.get("service")}`,
    `Quantity: ${data.get("quantity")}`,
    `Size / dimensions: ${data.get("size") || "Not specified"}`,
    `Material / finishing: ${data.get("material") || "Not specified"}`,
    `Design: ${data.get("design")}`,
    `Delivery: ${data.get("delivery")}`,
    `Additional details: ${data.get("details") || "None"}`,
    "",
    "Please confirm the quotation and payment instructions. Thank you."
  ].join("\n");
  status.textContent = "Opening WhatsApp with your order details…";
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});

document.querySelectorAll("[data-copy]").forEach(button => {
  button.addEventListener("click", async () => {
    const value = button.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
      button.textContent = "Copied!";
    } catch {
      button.textContent = value;
    }
    setTimeout(() => button.textContent = "Copy account number", 1800);
  });
});

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(error => console.warn("App update service unavailable:", error));
  });
}
