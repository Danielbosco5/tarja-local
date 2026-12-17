const test = require('node:test');
const assert = require('node:assert/strict');
const {retangulo,aplicar} = require('./motor.js');

test('Cobre pixels parciais em seleção invertida', () => {
  assert.deepEqual(retangulo({x:9.1,y:5.2},{x:1.3,y:2.7},12,10),[1,2,9,4]);
});
test('Limita ao tamanho da imagem', () => {
  assert.deepEqual(retangulo({x:-5,y:-1},{x:33,y:20},10,10),[0,0,10,10]);
});
test('A última operação cobre a imagem com preto opaco', () => {
  const operacoes = [];
  const ctx = {
    drawImage() { operacoes.push('imagem'); },
    fillRect(...args) { operacoes.push([this.fillStyle,...args]); }
  };
  aplicar(ctx,{width:30,height:15},[[2,3,4,5]]);
  assert.deepEqual(operacoes.slice(-2),['imagem',['#000',2,3,4,5]]);
});
