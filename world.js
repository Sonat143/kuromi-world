// Shows a warning popup before opening the Surprise page
function initWorld() {
  const link = document.getElementById("surprise-link");
  const warn = document.getElementById("warning");
  const goBtn = document.getElementById("warn-go");

  function open() { warn.hidden = false; goBtn.focus(); }
  function close() { warn.hidden = true; }

  link.addEventListener("click", (e) => {
    e.preventDefault(); // don't go to the page yet, show the warning first
    open();
  });

  document.getElementById("warn-back").onclick = close;
  warn.onclick = (e) => { if (e.target === warn) close(); }; // click outside the card
  document.onkeydown = (e) => { if (e.key === "Escape") close(); };
}
