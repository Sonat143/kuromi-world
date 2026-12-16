// Builds the grid and the popup from the DRAWINGS list in drawings-data.js
function initDrawings() {
  const MIN_SLOTS = 8;
  const PER_ROW = 4;

  const grid = document.getElementById("grid");
  const modal = document.getElementById("modal");
  const refBox = document.getElementById("m-reference");
  const drawBox = document.getElementById("m-drawing");
  const commentEl = document.getElementById("m-comment");

  // Fill a picture box with an image, or show its label if there is none
  function fillBox(box, src, label) {
    box.innerHTML = "";
    if (src) {
      const img = document.createElement("img");
      img.src = src;
      img.alt = label;
      box.append(img);
    } else {
      box.textContent = label;
    }
  }

  function openModal(item) {
    fillBox(refBox, item && item.reference, "Reference");
    fillBox(drawBox, item && item.drawing, "Drawing");
    commentEl.textContent = (item && item.comment) || "Comments";
    modal.hidden = false;
  }

  function closeModal() { modal.hidden = true; }

  // Build the slots
  grid.innerHTML = "";
  const total = Math.max(MIN_SLOTS, Math.ceil(DRAWINGS.length / PER_ROW) * PER_ROW);
  for (let i = 0; i < total; i++) {
    const item = DRAWINGS[i];
    const slot = document.createElement("button");
    slot.type = "button";
    slot.className = "slot";
    if (item && item.drawing) {
      const img = document.createElement("img");
      img.src = item.drawing;
      img.alt = "Drawing " + (i + 1);
      slot.append(img);
    } else {
      slot.classList.add("empty");
      slot.textContent = "Empty";
    }
    slot.addEventListener("click", () => openModal(item));
    grid.append(slot);
  }

  // Close: X button, click outside the card, or Esc key
  document.getElementById("m-close").onclick = closeModal;
  modal.onclick = (e) => { if (e.target === modal) closeModal(); };
  document.onkeydown = (e) => { if (e.key === "Escape") closeModal(); };
}
