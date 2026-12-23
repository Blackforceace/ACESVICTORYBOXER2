const punchButton = document.getElementById("punchButton");
const introScreen = document.getElementById("introScreen");
const site = document.getElementById("site");

punchButton.addEventListener("click", () => {
  introScreen.classList.add("leaving");
  site.classList.add("revealed");
  site.setAttribute("aria-hidden", "false");
  document.body.classList.add("site-open");
  window.setTimeout(() => {
    introScreen.style.display = "none";
    document.getElementById("home").focus?.();
  }, 850);
});
