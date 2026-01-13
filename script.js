const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const color = document.getElementById("color");
const size = document.getElementById("size");
const clear = document.getElementById("clear");
const download = document.getElementById("download");

function resizeCanvas() {
  canvas.width = Math.min(window.innerWidth * 0.9, 900);
  canvas.height = 400;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

let drawing = false;

canvas.addEventListener("mousedown", () => drawing = true);
canvas.addEventListener("mouseup", () => { drawing = false; ctx.beginPath(); });
canvas.addEventListener("mousemove", draw);

canvas.addEventListener("touchstart", (e) => { drawing = true; e.preventDefault(); });
canvas.addEventListener("touchend", () => { drawing = false; ctx.beginPath(); });
canvas.addEventListener("touchmove", (e) => {
  const touch = e.touches[0];
  draw({offsetX: touch.clientX - canvas.getBoundingClientRect().left, offsetY: touch.clientY - canvas.getBoundingClientRect().top});
  e.preventDefault();
});

function draw(e) {
  if (!drawing) return;
  ctx.lineWidth = size.value;
  ctx.lineCap = "round";
  ctx.strokeStyle = color.value;
  ctx.lineTo(e.offsetX, e.offsetY);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(e.offsetX, e.offsetY);
}

clear.addEventListener("click", () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
});

download.addEventListener("click", () => {
  const link = document.createElement("a");
  link.download = "magic_drawing.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
});
