const SECRET = "phi"; // hardcoded nickname

const form = document.getElementById("nickname-form");
const input = document.getElementById("nickname");
const error = document.getElementById("error");

function shake() {
  input.classList.remove("shake");
  void input.offsetWidth; // restart the animation
  input.classList.add("shake");
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const answer = input.value.trim().toLowerCase();

  if (answer !== SECRET) {
    error.textContent = answer
      ? "Wrong nickname! Try again."
      : "Please type the nickname first.";
    shake();
    input.focus();
    return; // stay on this page
  }

  sessionStorage.setItem("kuromiAccess", "granted");
  window.location.href = "world.html"; // go to the next page
});

input.addEventListener("input", () => (error.textContent = ""));
