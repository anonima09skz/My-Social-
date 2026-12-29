// Cambio schermate dal menu in basso
const navButtons = document.querySelectorAll(".nav-item");
const views = document.querySelectorAll(".view");

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetId = btn.dataset.target;

    navButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    views.forEach((view) => {
      view.classList.toggle("active", view.id === targetId);
    });
  });
});

// Pulsante mi piace nei post
document.querySelectorAll(".like-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const countEl = btn.querySelector("span");
    const current = parseInt(countEl.textContent, 10) || 0;
    countEl.textContent = current + 1;
  });
});

// Chat di prova
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const chatMessages = document.getElementById("chat-messages");

if (chatForm) {
  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = chatInput.value.trim();
    if (!text) return;

    const div = document.createElement("div");
    div.className = "msg";
    div.innerHTML = `<strong>Tu:</strong> ${text}`;
    chatMessages.appendChild(div);
    chatInput.value = "";
    chatMessages.scrollTop = chatMessages.scrollHeight;
  });
}

// Stato "Cosa sto facendo"
const statusSelect = document.getElementById("status-select");
const currentStatus = document.getElementById("current-status");

if (statusSelect && currentStatus) {
  statusSelect.addEventListener("change", () => {
    currentStatus.textContent = `Stato attuale: ${statusSelect.value}`;
  });
}

// Assistente AI ("Secondo parere" - spunto di riflessione)
const aiBtn = document.getElementById("ai-btn");
const aiInput = document.getElementById("ai-input");
const aiOutput = document.getElementById("ai-output");

if (aiBtn && aiInput && aiOutput) {
  aiBtn.addEventListener("click", () => {
    const text = aiInput.value.trim();
    if (!text) {
      aiOutput.textContent = "Scrivi o incolla prima un testo per ricevere uno spunto di riflessione.";
      return;
    }
    aiOutput.textContent =
      "Spunto di riflessione: rileggi il messaggio pensando a come ti sei sentita e a cosa avevi bisogno in quel momento, tenendo conto che è solo una chiave di lettura e non una sentenza.";
  });
}
