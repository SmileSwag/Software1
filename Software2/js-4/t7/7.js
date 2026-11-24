const trigger = document.getElementById("trigger");
const target = document.getElementById("target");

trigger.addEventListener("mouseenter", () => {
  target.src = "picB.jpg";
});

trigger.addEventListener("mouseleave", () => {
  target.src = "picA.jpg";
});