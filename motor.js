'use strict';

function retangulo(inicio, fim, largura, altura) {
  const limitar = (n, max) => Math.min(max, Math.max(0, n));
  const x = limitar(Math.floor(Math.min(inicio.x, fim.x)), largura);
  const y = limitar(Math.floor(Math.min(inicio.y, fim.y)), altura);
  const direita = limitar(Math.ceil(Math.max(inicio.x, fim.x)), largura);
  const base = limitar(Math.ceil(Math.max(inicio.y, fim.y)), altura);
  return [x,y,direita - x,base - y];
}

function aplicar(contexto, imagem, tarjas) {
  contexto.fillStyle = '#fff';
  contexto.fillRect(0,0,imagem.width,imagem.height);
  contexto.drawImage(imagem,0,0);
  contexto.fillStyle = '#000';
  for (const area of tarjas) contexto.fillRect(...area);
}

if (typeof module !== 'undefined') module.exports = {retangulo,aplicar};
