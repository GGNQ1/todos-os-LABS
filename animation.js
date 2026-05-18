const canvas = document.getElementById("tela");
const ctx = canvas.getContext("2d");

let x = 150;
let y = 150;

const tamanho = 40;


function desenhar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.beginPath();
  ctx.fillStyle = "blue";
  ctx.arc(x, y, tamanho / 2, 0, Math.PI * 2);
  ctx.fill();
}


canvas.addEventListener("mousemove", function(e) {

  const rect = canvas.getBoundingClientRect();

  x = e.clientX - rect.left;
  y = e.clientY - rect.top;

  
  if (x < tamanho/2) x = tamanho/2;
  if (x > canvas.width - tamanho/2) x = canvas.width - tamanho/2;

  if (y < tamanho/2) y = tamanho/2;
  if (y > canvas.height - tamanho/2) y = canvas.height - tamanho/2;

  desenhar();
});


desenhar();