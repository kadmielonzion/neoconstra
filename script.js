const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.innerHTML = open ? 'CLOSE <span>×</span>' : 'MENU <span>＋</span>';
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.innerHTML = 'MENU <span>＋</span>';
}));
const bar = document.getElementById("progressBar");
window.addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  bar.style.width = (max > 0 ? window.scrollY / max * 100 : 0) + "%";
}, {passive:true});

const sizeControl = document.getElementById("sizeControl");
const sizeValue = document.getElementById("sizeValue");
const specimenText = document.getElementById("specimenText");
function updateSize() {
  specimenText.style.fontSize = sizeControl.value + "px";
  sizeValue.textContent = sizeControl.value + " px";
}
sizeControl.addEventListener("input", updateSize);
document.getElementById("resetSpecimen").addEventListener("click", () => {
  sizeControl.value = 88;
  specimenText.value = "SHAPE THE FUTURE";
  updateSize();
});
updateSize();
