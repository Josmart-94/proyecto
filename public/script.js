document.getElementById('formCalculo').addEventListener('submit', async (e) => {
  e.preventDefault();
  const masa = parseFloat(document.getElementById('masa').value);
  const campo = parseFloat(document.getElementById('campo').value);
  const distancia = parseFloat(document.getElementById('distancia').value);

  const fuerza = masa * campo * distancia;

  document.getElementById('resultado').textContent = `Fuerza: ${fuerza.toFixed(5)} N`;

  await fetch('/api/calculo', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ masa, campo, distancia, fuerza })
  });

  cargarHistorial();
  dibujar(fuerza);
});

async function cargarHistorial() {
  const res = await fetch('/api/resultados');
  const data = await res.json();
  const cont = document.getElementById('historial');
  if (!data || data.length === 0) { cont.innerHTML = '<p class="text-muted">No hay registros.</p>'; return; }
  const html = ['<table class="table table-sm"><thead><tr><th>Fecha</th><th>Masa</th><th>Campo</th><th>Dist</th><th>Fuerza</th></tr></thead><tbody>'];
  data.forEach(r => {
    html.push(`<tr><td>${new Date(r.fecha).toLocaleString()}</td><td>${r.masa}</td><td>${r.campo}</td><td>${r.distancia}</td><td>${r.fuerza.toFixed(5)}</td></tr>`);
  });
  html.push('</tbody></table>');
  cont.innerHTML = html.join('');
}

function dibujar(fuerza) {
  const c = document.getElementById('levCanvas');
  const ctx = c.getContext('2d');
  ctx.clearRect(0,0,c.width,c.height);
  ctx.fillStyle = '#222'; ctx.fillRect(0, c.height-60, c.width, 60);
  const coilX = c.width/2, coilY = c.height-90;
  ctx.fillStyle = '#8b0000'; ctx.fillRect(coilX-60, coilY-10, 120, 20);
  const max = 0.5;
  const h = Math.min(100, (Math.abs(fuerza)/max)*100);
  const ballY = coilY - 30 - h;
  ctx.fillStyle = '#007bff'; ctx.beginPath(); ctx.arc(coilX, ballY, 18, 0, Math.PI*2); ctx.fill();
  ctx.fillStyle = '#000'; ctx.fillText(`F=${fuerza.toFixed(5)} N`, 10, 20);
}

window.addEventListener('load', () => {
  cargarHistorial();
});
