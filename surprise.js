// Builds the surprise page: photo gallery + letter + comment (data in surprise-data.js)
function initSurprise() {
  const photos = SURPRISE.photos;
  const gallery = document.getElementById("gallery");
  const viewer = document.getElementById("viewer");
  const vImg = document.getElementById("v-img");
  const vCaption = document.getElementById("v-caption");
  let current = 0;

  function show(i) {
    current = (i + photos.length) % photos.length; // wrap around
    vImg.src = photos[current].src;
    vCaption.textContent = photos[current].caption || "";
    viewer.hidden = false;
  }
  function close() { viewer.hidden = true; }

  // Gallery
  gallery.innerHTML = "";
  photos.forEach((photo, i) => {
    const fig = document.createElement("figure");
    fig.className = "photo";
    fig.tabIndex = 0;
    const img = document.createElement("img");
    img.src = photo.src;
    img.alt = photo.caption || "Picture " + (i + 1);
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

  // Letter (blank line = new paragraph)
  const letterEl = document.getElementById("letter-text");
  letterEl.innerHTML = "";
  SURPRISE.letter.trim().split(/\n\s*\n/).forEach((para) => {
    const p = document.createElement("p");
    p.textContent = para.trim();
    letterEl.append(p);
  });

  // Comment (shows a faint placeholder when empty)
  const commentEl = document.getElementById("comment-text");
  const comment = (SURPRISE.comment || "").trim();
  commentEl.textContent = comment || "Comments";
  commentEl.classList.toggle("is-empty", !comment);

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
