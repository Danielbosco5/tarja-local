'use strict';

const porId = id => document.getElementById(id);
const exportar = porId('exportar');

function informar(mensagem, erro = false) {
  porId('status').textContent = mensagem;
  porId('status').classList.toggle('error', erro);
}

function salvar(blob, nome) {
  const link = document.createElement('a');
  link.download = nome;
  link.href = URL.createObjectURL(blob);
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 2000);
}

function abrir(botao, campo, carregar) {
  const seletor = porId(campo);
  porId(botao).onclick = () => seletor.click();
  seletor.onchange = async () => {
    const arquivos = Array.from(seletor.files);
    seletor.value = '';
    if (!arquivos.length) return;
    const ocupado = document.querySelector('main');
    ocupado.inert = true;
    const anterior = exportar.disabled;
    exportar.disabled = true;
    try {
      await carregar(arquivos);
    } catch (erro) {
      exportar.disabled = anterior;
      informar(erro.message + ' A tela ainda mostra os dados anteriores.', true);
    } finally {
      ocupado.inert = false;
    }
  };
}


const tela = porId('tela');
const contexto = tela.getContext('2d', {alpha:false});
let imagem;
let tarjas = [];
let pendentes = [];
let gesto;

function atualizar() {
  aplicar(contexto,imagem,tarjas);
  porId('resumo').textContent = imagem.width + ' × ' + imagem.height + ' px · Tarjas aplicadas — ' + tarjas.length;
  porId('desfazer').disabled = !tarjas.length;
  porId('refazer').disabled = !pendentes.length;
  exportar.disabled = !tarjas.length || Boolean(gesto);
}

function iniciar(fonte, areas = []) {
  imagem?.close?.();
  imagem = fonte;
  tela.width = fonte.width;
  tela.height = fonte.height;
  gesto = null;
  tarjas = areas;
  pendentes = [];
  atualizar();
}

function exemplo() {
  const fonte = document.createElement('canvas');
  fonte.width = 1020;
  fonte.height = 385;
  const ctx = fonte.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0,0,1020,385);
  ctx.fillStyle = '#193039';
  ctx.fillRect(0,0,1020,72);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 22px system-ui';
  ctx.fillText('Portal de atendimento',34,44);
  ctx.font = '16px monospace';
  ctx.fillText('AMBIENTE FICTÍCIO',810,43);
  ctx.fillStyle = '#193039';
  ctx.font = 'bold 26px system-ui';
  ctx.fillText('Detalhes da solicitação',34,130);
  const campos = [['Protocolo','SOL-00418'],['Contato','ana@example.invalid'],['Identificador','DEMO-000721'],['Situação','Aguardando revisão']];
  campos.forEach(([nome,valor],i) => {
    const y = 184 + i * 52;
    ctx.fillStyle = '#526470';
    ctx.font = '19px system-ui';
    ctx.fillText(nome,34,y);
    ctx.fillStyle = '#192933';
    ctx.font = '20px monospace';
    ctx.fillText(valor,310,y);
  });
  iniciar(fonte,[[307,213,240,30],[307,265,152,30]]);
  informar('Exemplo fictício · Duas áreas ocultas');
}

function posicao(evento) {
  const area = tela.getBoundingClientRect();
  return {
    x:(evento.clientX - area.left) * tela.width / area.width,
    y:(evento.clientY - area.top) * tela.height / area.height
  };
}

tela.onpointerdown = evento => {
  if (gesto || evento.button !== 0) return;
  tela.setPointerCapture(evento.pointerId);
  gesto = {id:evento.pointerId,inicio:posicao(evento)};
  exportar.disabled = true;
};

function selecao(evento) {
  return retangulo(gesto.inicio,posicao(evento),tela.width,tela.height);
}

tela.onpointermove = evento => {
  if (gesto?.id !== evento.pointerId) return;
  aplicar(contexto,imagem,[...tarjas,selecao(evento)]);
};

tela.onpointerup = evento => {
  if (gesto?.id !== evento.pointerId) return;
  const area = selecao(evento);
  if (area[2] && area[3]) {
    tarjas.push(area);
    pendentes = [];
    informar('Seleção aplicada · Confira as bordas');
  }
  gesto = null;
  atualizar();
};

tela.onlostpointercapture = () => {
  gesto = null;
  atualizar();
};

porId('desfazer').onclick = () => {
  if (tarjas.length) pendentes.push(tarjas.pop());
  informar('Confira as tarjas antes de exportar');
  atualizar();
};
porId('refazer').onclick = () => {
  if (pendentes.length) tarjas.push(pendentes.pop());
  atualizar();
};
porId('exemplo').onclick = exemplo;
abrir('abrir','imagem',async ([arquivo]) => {
  if (!['image/png','image/jpeg','image/webp'].includes(arquivo.type) || arquivo.size > 20000000) {
    throw Error('Selecione um PNG, JPEG ou WebP de até 20 MB.');
  }
  const fonte = await createImageBitmap(arquivo);
  if (fonte.width * fonte.height > 16000000 || Math.max(fonte.width,fonte.height) > 8192) {
    fonte.close();
    throw Error('Use até 16 megapixels e 8192 px por lado.');
  }
  iniciar(fonte);
  informar('Imagem carregada · Selecione as áreas sensíveis');
});
exportar.onclick = () => {
  if (gesto || !tarjas.length) return;
  aplicar(contexto,imagem,tarjas);
  tela.toBlob(blob => {
    if (blob) salvar(blob,'captura-com-tarjas.png');
    else informar('Falha ao gerar PNG.',true);
  },'image/png');
};
exemplo();
