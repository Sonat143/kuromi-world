// Builds the photo gallery and the big-photo viewer from SUNSETS in sunset-data.js
function initSunsets() {
  const gallery = document.getElementById("gallery");
  const viewer = document.getElementById("viewer");
  const vImg = document.getElementById("v-img");
  const vCaption = document.getElementById("v-caption");
  let current = 0;

  function show(i) {
    current = (i + SUNSETS.length) % SUNSETS.length; // wrap around
    vImg.src = SUNSETS[current].src;
    vCaption.textContent = SUNSETS[current].caption || "";
    viewer.hidden = false;
  }
  function close() { viewer.hidden = true; }

  // Build the gallery
  gallery.innerHTML = "";
  if (SUNSETS.length === 0) {
    const note = document.createElement("p");
    note.className = "empty-note";
    note.textContent = "Sunsets coming soon...";
    gallery.replaceWith(note);
  }
  SUNSETS.forEach((photo, i) => {
    const fig = document.createElement("figure");
    fig.className = "photo";
    fig.tabIndex = 0;

    const img = document.createElement("img");
    img.src = photo.src;
    img.alt = photo.caption || "Sunset " + (i + 1);
    img.loading = "lazy";
    fig.append(img);

    if (photo.caption) {
      const cap = document.createElement("figcaption");
      cap.textContent = photo.caption;
      fig.append(cap);
    }

    fig.addEventListener("click", () => show(i));
    fig.addEventListener("keydown", (e) => { if (e.key === "Enter") show(i); });
    gallery.append(fig);
  });

  // Viewer controls
  document.getElementById("v-close").onclick = close;
  document.getElementById("v-prev").onclick = () => show(current - 1);
  document.getElementById("v-next").onclick = () => show(current + 1);
  viewer.onclick = (e) => { if (e.target === viewer) close(); };
  document.onkeydown = (e) => {
    if (viewer.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  };
}
