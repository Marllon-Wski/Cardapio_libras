/* ============================================================
   DADOS DO CARDÁPIO
   ============================================================ */

// ---- PASSO 1: BASES ----
const BASES = {
  karaage: {
    imagem: 'imagens/karaage.jpg',
    emoji: '🍗',
    nome: 'Karaage no Espeto',
    desc: 'Frango frito ultra crocante marinado no gengibre. Perfeito de morder andando.',
    ingredientes: 'frango, amido de milho, água, ovos, cachaça, gengibre, alho, sake mirin, óleo de gergelim, sal.',
    preco: 32.90,
  },
  bao: {
    imagem: 'imagens/bao.jpg',
    emoji: '📂',
    nome: 'Bao Recheado',
    desc: 'Pãozinho no vapor, recheado de frango. Macio por fora, suculento por dentro.',
    ingredientes: 'farinha de trigo, água, açúcar, óleo de girassol, fermento biológico, frango, gengibre, alho, sake mirin, shoyu, óleo de gergelim, sal.',
    preco: 28.90,
  },
  gyoza: {
    imagem: 'imagens/gyoza.jpg',
    emoji: '🥟',
    nome: 'Gyoza Suculento',
    desc: 'Bolinhos de massa fina recheados de frango com uma explosão de caldo na primeira mordida.',
    ingredientes: 'farinha de trigo, frango, água, repolho, cebolinha, alho, sal, shoyu, sake mirin, óleo de gergelim, amido de milho.',
    preco: 27.90,
    modos: ['Frito', 'Vapor'],
  },
  harumaki: {
    imagem: 'imagens/harumaki.jpg',
    emoji: '🥢',
    nome: 'Harumaki "Pop Crunch"',
    desc: 'Rolinho primavera de frango e vegetais. O "crack" perfeito.',
    ingredientes: 'farinha de trigo, frango, água, óleo de girassol, cenoura, shiitake, broto de feijão, molho de soja, sake mirim, sal.',
    preco: 26.90,
  },
};

// ---- PASSO 2: MOLHOS ----
const MOLHOS = {
  ponzu: {
    imagem: 'imagens/ponzu.jpg',
    emoji: '🍋',
    nome: 'Ponzu Citric Pop',
    perfil: 'Fresco & Leve',
    desc: 'Molho à base de shoyu com infusão de limões. Limpa o paladar da fritura.',
    ingredientes: 'shoyu, água, sake mirin, limão rosa.',
  },
  chili: {
    imagem: 'imagens/chili.jpg',
    emoji: '🌶️',
    nome: 'Chili Oil Crisp',
    perfil: 'Audacioso & Picante',
    desc: 'Óleo de pimentas com alho frito crocante. Para os fortes.',
    ingredientes: 'óleo de girassol, óleo de gergelim, alho, cebolinha, cebola, gengibre, pimenta calabresa, gochugaru, pimenta dedo de moça, cravo, canela, anis estrelado.',
  },
  thai_peanut: {
    imagem: 'imagens/thai_peanut.jpg',
    emoji: '🥜',
    nome: 'Thai Peanut',
    perfil: 'Indulgente & Doce-Salgado',
    desc: 'Molho cremoso de amendoim e leite de coco. Puro conforto.',
    ingredientes: 'pasta de amendoim, leite de côco, gengibre, shoyu, mel, vinagre, gergelim.',
  },
  teriyaki: {
    imagem: 'imagens/teriyaki.jpg',
    emoji: '🍯',
    nome: 'Teriyaki Glaze',
    perfil: 'Clássico Caramelizado',
    desc: 'O clássico molho agridoce, denso e brilhante.',
    ingredientes: 'shoyu, sake mirin, açúcar, molho de ostra, amido de milho, mel, gengibre.',
  },
};

// ---- MAPA DA DESCOBERTA: combos sugeridos pelo chef ----
const COMBOS_SUGERIDOS = [
  {
    titulo: '🎬 O Combo dos Doramas',
    base: 'karaage',
    molho: 'teriyaki',
    motivo: 'O clássico agridoce que abraça o frango frito. Conforto imediato de cinema coreano!',
  },
  {
    titulo: '🦊 O Match Otaku Audacioso',
    base: 'gyoza',
    modo: 'Frito',
    molho: 'chili',
    motivo: 'O caldo quente de dentro do gyoza se mistura com a crocância do alho frito picante. Uma explosão viva.',
  },
  {
    titulo: '🌴 A Vibe Tropical Asiática',
    base: 'harumaki',
    molho: 'thai_peanut',
    motivo: 'O rolinho super crocante corta a densidade cremosa do amendoim. Contraste doce-salgado perfeito.',
  },
  {
    titulo: '🍃 O Reset Fresco Urban',
    base: 'bao',
    molho: 'ponzu',
    motivo: 'O pão frito absorve o molho cítrico como uma esponja, equilibrando a gordura com frescor.',
  },
];

/* ============================================================
   CARRINHO (persistido em localStorage)
   ============================================================ */
const CARRINHO_STORAGE_KEY = 'crocECia.carrinho';

function carregarCarrinho() {
  try {
    const bruto = localStorage.getItem(CARRINHO_STORAGE_KEY);
    return bruto ? JSON.parse(bruto) : {};
  } catch (e) {
    console.error('Não foi possível ler o carrinho salvo:', e);
    return {};
  }
}

function salvarCarrinho() {
  try {
    localStorage.setItem(CARRINHO_STORAGE_KEY, JSON.stringify(carrinho));
  } catch (e) {
    console.error('Não foi possível salvar o carrinho:', e);
  }
}

let carrinho = carregarCarrinho(); // chave => quantidade

function resolverItem(chave) {
  const partes = chave.split('|');
  const baseId = partes[0];
  const molhoId = partes[1];
  const modo = partes[2] || null;
  const base = BASES[baseId];
  const molho = MOLHOS[molhoId];
  if (!base || !molho) return null;
  return {
    nome: base.emoji + ' ' + base.nome + (modo ? ` (${modo})` : ''),
    sub: molho.emoji + ' ' + molho.nome,
    preco: base.preco,
    imagem: base.imagem,
  };
}

function adicionarCombo(baseId, molhoId, modoDesejado) {
  if (!BASES[baseId] || !MOLHOS[molhoId]) return;
  const modosValidos = BASES[baseId].modos || null;
  const modo = (modosValidos && modosValidos.includes(modoDesejado)) ? modoDesejado : null;
  const chave = baseId + '|' + molhoId + (modo ? '|' + modo : '');
  carrinho[chave] = (carrinho[chave] || 0) + 1;
  salvarCarrinho();
  render();
}

function diminuir(chave) {
  if (!carrinho[chave]) return;
  carrinho[chave]--;
  if (carrinho[chave] <= 0) delete carrinho[chave];
  salvarCarrinho();
  render();
}

function remover(chave) {
  delete carrinho[chave];
  salvarCarrinho();
  render();
}

function limparCarrinho() {
  carrinho = {};
  salvarCarrinho();
  render();
}

/* ============================================================
   FORMATAÇÃO
   ============================================================ */
function precoBR(v) {
  return 'R$ ' + v.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d)\,)/, '.');
}

function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

/* ============================================================
   RENDERIZAÇÃO
   ============================================================ */
function renderBases() {
  const grid = document.getElementById('gridBases');
  let html = '';
  let primeira = true;
  for (const id in BASES) {
    const b = BASES[id];
    html += `
      <label class="opcao-card">
        <input type="radio" name="base" value="${escapeHTML(id)}" ${primeira ? 'checked' : ''}>
        <img class="opcao-foto" src="${escapeHTML(b.imagem)}" alt="Foto do prato ${escapeHTML(b.nome)}">
        <div class="opcao-conteudo">
          <div class="opcao-titulo">
            <span>${b.emoji} ${escapeHTML(b.nome)}</span>
            <span class="preco">${precoBR(b.preco)}</span>
          </div>
          <p class="opcao-desc">${escapeHTML(b.desc)}</p>
          <p class="opcao-ingredientes"><b>Ingredientes:</b> ${escapeHTML(b.ingredientes)}</p>
          ${b.modos ? `
            <div class="opcao-modos">
              ${b.modos.map((modo, i) => `
                <label>
                  <input type="radio" name="modo" value="${escapeHTML(modo)}" ${i === 0 ? 'checked' : ''}>
                  ${escapeHTML(modo)}
                </label>
              `).join('')}
            </div>
          ` : ''}
        </div>
      </label>
    `;
    primeira = false;
  }
  grid.innerHTML = html;
}

function renderMolhos() {
  const grid = document.getElementById('gridMolhos');
  let html = '';
  let primeiro = true;
  for (const id in MOLHOS) {
    const m = MOLHOS[id];
    html += `
      <label class="opcao-card">
        <input type="radio" name="molho" value="${escapeHTML(id)}" ${primeiro ? 'checked' : ''}>
        <img class="opcao-foto" src="${escapeHTML(m.imagem)}" alt="Foto do molho ${escapeHTML(m.nome)}">
        <div class="opcao-conteudo">
          <span class="opcao-perfil">Perfil: ${escapeHTML(m.perfil)}</span>
          <div class="opcao-titulo"><span>${m.emoji} ${escapeHTML(m.nome)}</span></div>
          <p class="opcao-desc">${escapeHTML(m.desc)}</p>
          <p class="opcao-ingredientes"><b>Ingredientes:</b> ${escapeHTML(m.ingredientes)}</p>
        </div>
      </label>
    `;
    primeiro = false;
  }
  grid.innerHTML = html;
}

function renderCombos() {
  const grid = document.getElementById('gridCombos');
  let html = '';
  COMBOS_SUGERIDOS.forEach((c, index) => {
    const base = BASES[c.base];
    const molho = MOLHOS[c.molho];
    const modo = c.modo || null;
    html += `
      <div class="combo-card">
        <div class="combo-fotos">
          <img src="${escapeHTML(base.imagem)}" alt="Foto do prato ${escapeHTML(base.nome)}">
          <span class="combo-mais">+</span>
          <img src="${escapeHTML(molho.imagem)}" alt="Foto do molho ${escapeHTML(molho.nome)}">
        </div>
        <div class="combo-titulo">${c.titulo}</div>
        <div class="combo-ingredientes">
          ${base.emoji} ${escapeHTML(base.nome)}${modo ? ` (${modo})` : ''}
          &nbsp;+&nbsp;
          ${molho.emoji} ${escapeHTML(molho.nome)}
        </div>
        <p class="combo-motivo">${escapeHTML(c.motivo)}</p>
        <button type="button" class="btn-combo" data-combo-index="${index}">Pedir este combo</button>
      </div>
    `;
  });
  grid.innerHTML = html;

  grid.querySelectorAll('.btn-combo').forEach(btn => {
    btn.addEventListener('click', () => {
      const c = COMBOS_SUGERIDOS[Number(btn.dataset.comboIndex)];
      adicionarCombo(c.base, c.molho, c.modo || null);
    });
  });
}

function renderComanda() {
  const lista = document.getElementById('comandaLista');
  const chaves = Object.keys(carrinho);

  let totalItens = 0;
  let totalValor = 0;

  if (chaves.length === 0) {
    lista.innerHTML = '<p class="vazio">Nenhum item ainda.<br>Monte seu prato ao lado.</p>';
  } else {
    let html = '';
    chaves.forEach(chave => {
      const qtd = carrinho[chave];
      const item = resolverItem(chave);
      if (!item) return;
      const subtotal = item.preco * qtd;
      totalItens += qtd;
      totalValor += subtotal;
      html += `
        <div class="linha-pedido">
          <img class="linha-foto" src="${escapeHTML(item.imagem)}" alt="Foto de ${escapeHTML(item.nome)}">
          <div class="qtd-controle">
            <button type="button" aria-label="Diminuir" data-diminuir="${escapeHTML(chave)}">–</button>
            <span>${qtd}</span>
          </div>
          <div class="linha-nome">
            <b>${escapeHTML(item.nome)}</b>
            <em>${escapeHTML(item.sub)}</em>
          </div>
          <div class="linha-preco">${precoBR(subtotal)}</div>
        </div>
      `;
    });
    lista.innerHTML = html;

    lista.querySelectorAll('[data-diminuir]').forEach(btn => {
      btn.addEventListener('click', () => diminuir(btn.dataset.diminuir));
    });
  }

  document.getElementById('totalItens').textContent = totalItens;
  document.getElementById('totalTaxa').textContent = precoBR(totalValor * 0.10);
  document.getElementById('totalGeral').textContent = precoBR(totalValor * 1.10);

  const btnFinalizar = document.getElementById('btnFinalizar');
  const btnLimpar = document.getElementById('btnLimpar');
  if (totalItens === 0) {
    btnFinalizar.disabled = true;
    btnFinalizar.style.opacity = '.4';
    btnFinalizar.style.cursor = 'not-allowed';
    btnLimpar.style.display = 'none';
  } else {
    btnFinalizar.disabled = false;
    btnFinalizar.style.opacity = '';
    btnFinalizar.style.cursor = '';
    btnLimpar.style.display = '';
  }
}

function renderDataHora() {
  const agora = new Date();
  const dia = String(agora.getDate()).padStart(2, '0');
  const mes = String(agora.getMonth() + 1).padStart(2, '0');
  const ano = agora.getFullYear();
  const horas = String(agora.getHours()).padStart(2, '0');
  const minutos = String(agora.getMinutes()).padStart(2, '0');
  document.getElementById('dataHora').innerHTML =
    `Mesa não identificada &middot; ${dia}/${mes}/${ano} ${horas}:${minutos}`;
}

function render() {
  renderComanda();
}

/* ============================================================
   EVENTOS DO FORMULÁRIO "MONTE SEU PRATO"
   ============================================================ */
function initFormMontarPrato() {
  const form = document.getElementById('formMontarPrato');
  document.getElementById('btnMontar').addEventListener('click', (e) => {
    e.preventDefault();
    const baseId = form.querySelector('input[name="base"]:checked')?.value;
    const molhoId = form.querySelector('input[name="molho"]:checked')?.value;
    const modo = form.querySelector('input[name="modo"]:checked')?.value || null;
    if (!baseId || !molhoId) return;
    adicionarCombo(baseId, molhoId, modo);
  });
}

/* ============================================================
   BOTÕES FIXOS DA COMANDA (Finalizar / Limpar)
   ============================================================ */
function initBotoesComanda() {
  document.getElementById('btnLimpar').addEventListener('click', limparCarrinho);
  document.getElementById('btnFinalizar').addEventListener('click', () => {
    if (Object.keys(carrinho).length === 0) return;
    alert('Pedido finalizado! (demonstração — sem backend real)');
  });
}

/* ============================================================
   NAVEGAÇÃO LATERAL (menu mobile)
   ============================================================ */
function initNavLateral() {
  const navToggle = document.getElementById('navToggle');
  const navLateral = document.getElementById('navLateral');
  const navOverlay = document.getElementById('navOverlay');
  const iconAbrir = document.getElementById('iconAbrir');
  const iconFechar = document.getElementById('iconFechar');

  function abrirNav() {
    navLateral.classList.add('aberta');
    navOverlay.classList.add('ativo');
    document.body.classList.add('nav-aberta');
    navToggle.setAttribute('aria-expanded', 'true');
    iconAbrir.style.display = 'none';
    iconFechar.style.display = 'block';
  }
  function fecharNav() {
    navLateral.classList.remove('aberta');
    navOverlay.classList.remove('ativo');
    document.body.classList.remove('nav-aberta');
    navToggle.setAttribute('aria-expanded', 'false');
    iconAbrir.style.display = 'block';
    iconFechar.style.display = 'none';
  }
  navToggle.addEventListener('click', () => {
    navLateral.classList.contains('aberta') ? fecharNav() : abrirNav();
  });
  navOverlay.addEventListener('click', fecharNav);
  document.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', fecharNav));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') fecharNav(); });
}

/* ============================================================
   VLIBRAS (TRADUTOR DE LIBRAS)
   ============================================================ */
function initVLibras() {
  if (window.VLibras) {
    new window.VLibras.Widget('https://vlibras.gov.br/app');
  }
}

/* ============================================================
   INICIALIZAÇÃO
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  renderBases();
  renderMolhos();
  renderCombos();
  renderDataHora();
  render();

  initFormMontarPrato();
  initBotoesComanda();
  initNavLateral();
  initVLibras();
});
