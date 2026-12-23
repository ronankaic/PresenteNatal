/* contador curto, sem botões grandes no rodapé */
const progressoAntes = progresso;
progresso = function () {
  progressoAntes();
  const p = $('progresso');
  p.querySelectorAll('.botao').forEach(b => b.remove());
  p.querySelectorAll('.mini').forEach(b => {
    if (b.textContent === 'Mostrar o que falta') b.textContent = '🔍 Ver o que falta';
  });
  [...p.childNodes].forEach(n => { if (n.nodeName === 'BR' || n.textContent === 'surpresas abertas') n.remove(); });
  p.querySelectorAll('b')[1].insertAdjacentText('afterend', ' 🎄');
  const principal = presentes.find(i => i.seguir);
  world.querySelector(`[aria-label="${principal.t}"]`).classList.toggle('chama', vistos.size === total);
};

/* o presente principal leva para a próxima etapa */
const extrasAntes = extras;
extras = function (item) {
  extrasAntes(item);
  if (!item.seguir) return;
  const botao = $('m-extra').querySelector('.botao');
  const completo = [...bolas, ...presentes].every(i => i === item || vistos.has(i.t));
  botao.textContent = !completo ? 'CONTINUAR DESCOBRINDO ❤️' : liberado() ? 'ÚLTIMO PRESENTE 🎁' : 'PRÓXIMA ETAPA ❤️';
  botao.onclick = () => { fechar(); if (completo) setTimeout(final, 900); };
};

/* ===== 5 MISTÉRIOS (troque os textos à vontade) ===== */
const MISTERIOS = {
  lua: ['A lua guardou um recado 🌙', 'Dizem que um ratinho se apaixonou pela Lua, mas ela nunca correspondeu ao seu amor. Acho que dessa vez a história será diferente... Porque, se eu fosse o ratinho, não pediria nada além de uma chance para amar minha Lua. E, dessa vez, ela diria sim.'],
  casinha: ['Tem alguém em casa 🏡', 'A lareira acendeu! Essa casinha me lembrou a nossa. O melhor do nosso lar é saber que vou ter você comigo todos os dias.'],
  pinheiro: ['Atrás do pinheiro 🌲', 'Você procura em todo cantinho mesmo, né, Lívia Guerra? Merece um beijo.'],
  boneco: ['Você fez um boneco de neve! ⛄', 'Ele disse que está derretendo de amor por você. Ou é o calor mesmo, difícil saber.'],
  coracao: ['Um coração escondido ❤️', 'Parabéns! Você encontrou algo que estava escondido, mas que sempre foi seu: um pedacinho do meu coração.']
};
const BONUS = 'Você desvendou todos os mistérios!<br>Seu prêmio: um abraço bem demorado, muitos beijinhos e um carinho que vale para sempre.';
prog.segredos = (prog.segredos || []).filter(id => id in MISTERIOS);

function misterio(id) {
  somEstrela();
  if (!prog.segredos.includes(id)) { prog.segredos.push(id); salvar(); }
  const [titulo, texto] = MISTERIOS[id];
  const todos = prog.segredos.length === 5 ? '<p class="papel">' + BONUS + '</p>' : '';
  tela('<h3>' + titulo + '</h3><p>' + texto + '</p><p>Mistérios: ' + prog.segredos.length + ' de 5</p>' + todos);
}

function esconderijo(id) {
  const b = el('button', 'segredo', id === 'coracao' ? '❤' : '', document.body);
  b.id = id;
  b.setAttribute('aria-label', 'Segredo');
  b.onclick = () => misterio(id);
  return b;
}
const lua = esconderijo('lua'), casa = esconderijo('casinha'), arvore = esconderijo('pinheiro');
esconderijo('coracao');
let chamine = [0, 0];

function caixaDe(b, x, y, w, h) {
  Object.assign(b.style, { left: x - w / 2 + 'px', top: y - h / 2 + 'px', width: w + 'px', height: h + 'px' });
}
function posicionar() {
  const W = innerWidth, H = innerHeight, emPe = W < H;
  const r = stage.getBoundingClientRect(), chao = r.top + r.height / 2 + 415 * base, k = Math.max(base * 1.25, .55);
  caixaDe(lua, W * (emPe ? .86 : .18), Math.max(emPe ? 190 : H * .24, 80), 48, 48);
  const s = k * (emPe ? .6 : 1.15), x = W * (emPe ? .1 : .79), y = chao - (emPe ? 70 : 28) * k;
  caixaDe(casa, x, y - 38 * s, Math.max(90 * s, 44), Math.max(76 * s, 44));
  chamine = [x + 25 * s, y - 82 * s];
  const alt = (emPe ? 170 : 280) * k;
  caixaDe(arvore, emPe ? W - 16 : W * .98, chao + (emPe ? 8 : 52) * k - alt / 2, 36, alt * .7);
}
addEventListener('resize', posicionar);
posicionar();

casa.onclick = () => {
  for (let i = 0; i < 8; i++) setTimeout(() => {
    const f = el('i', 'fumaca', '', document.body);
    f.style.left = chamine[0] + 'px';
    f.style.top = chamine[1] + 'px';
    setTimeout(() => f.remove(), 2000);
  }, i * 180);
  setTimeout(() => misterio('casinha'), 2200);
};

/* boneco de neve: aparece depois de 3 toques na neve */
let toques = 0;
document.addEventListener('click', e => {
  if (aberto || e.target.closest('button, footer, #modal, #etapa') || $('boneco') || !$('progresso').textContent) return;
  const r = stage.getBoundingClientRect(), chao = r.top + r.height / 2 + 415 * base;
  if (e.clientY < chao - 30) return;
  const f = el('i', 'fumaca', '', document.body);
  f.style.left = e.clientX + 'px';
  f.style.top = e.clientY + 'px';
  setTimeout(() => f.remove(), 2000);
  if (++toques < 3) return;
  const boneco = el('button', 'segredo', '⛄', document.body);
  boneco.id = 'boneco';
  boneco.style.left = Math.min(Math.max(e.clientX - 28, 4), innerWidth - 60) + 'px';
  boneco.style.top = Math.min(e.clientY - 40, innerHeight - 70) + 'px';
  boneco.onclick = () => { boneco.remove(); toques = 0; misterio('boneco'); };
});

/* botão NÃO CLIQUE AQUI */
const FOTO_NAO_CLIQUE = 'fotos/naoclique.jpg';
const proibido = el('button', 'segredo', 'NÃO CLIQUE AQUI', document.body);
proibido.id = 'proibido';
proibido.onclick = () => {
  somEstrela();
  tela('<h3>EU SABIA!</h3><img class="foto-proibida" src="' + FOTO_NAO_CLIQUE + '" alt="" onerror="this.replaceWith(\'📷 coloque a foto em fotos/naoclique.jpg\')"><p>Você realmente não consegue resistir a uma curiosidade, né?</p><p>Já que chegou até aqui, merece um beijo. 😘</p>');
  explodir(innerWidth / 2, innerHeight * .8, 60, ['❤']);
};

/* contador de mistérios no rodapé */
const progressoSemMisterios = progresso;
progresso = function () {
  progressoSemMisterios();
  const linha = el('div', '', 'Mistérios: ' + prog.segredos.length + ' de 5', $('progresso'));
  linha.style.marginTop = '2px';
};
const recomecarAntes = recomecar;
recomecar = function () { prog.segredos = []; recomecarAntes(); };

progresso();

/* ===== MAIS 5 MISTÉRIOS (total: 10) ===== */
Object.assign(MISTERIOS, {
  naoclique: ['', '', 'No botão que manda não clicar.'],
  cabana: ['Outra casinha acesa 🛖', 'Mesmo na casinha mais distante, eu guardaria um lugar para você do meu lado.'],
  tempo: ['O nosso tempo ⏳', 'Cada dia desse contador é um dia em que a nossa história ficou um pouquinho maior.'],
  titulo: ['Mais um Natal 🎄', 'Mais um Natal juntos.'],
  estrelas: ['A nossa constelação ✨', 'Algumas estrelas brilham sozinhas. Outras ficam ainda mais bonitas quando estão juntas.']
});
const DICAS = {
  lua: 'Olhe para o céu à noite.', casinha: 'Bata na porta da casinha maior.', pinheiro: 'Espie o pinheiro da beirada.',
  coracao: 'Tem algo bem pequeno e quase apagado no céu.', boneco: 'Mexa na neve mais de uma vez.',
  naoclique: 'Faça o que pedem para não fazer.', cabana: 'Tem outra casinha lá longe.', tempo: 'Toque 3 vezes no nosso tempo.',
  titulo: 'Até o título merece um pouco de atenção.', estrelas: 'Acenda as cinco estrelinhas.'
};
const TOTAL = Object.keys(MISTERIOS).length;
prog.segredos = (JSON.parse(localStorage.getItem(CHAVE) || '{}').segredos || []).filter(id => id in MISTERIOS);
const contagem = () => prog.segredos.length + ' de ' + TOTAL;
function marcar(id) { if (!prog.segredos.includes(id)) { prog.segredos.push(id); salvar(); } }
misterio = function (id) {
  somEstrela(); marcar(id);
  const [titulo, texto] = MISTERIOS[id];
  tela('<h3>' + titulo + '</h3><p>' + texto + '</p><p>Mistérios: ' + contagem() + '</p>' + (prog.segredos.length === TOTAL ? '<p class="papel">' + BONUS + '</p>' : ''));
  progresso();
};

/* NÃO CLIQUE AQUI agora conta */
const proibidoAntes = proibido.onclick;
proibido.onclick = () => { marcar('naoclique'); proibidoAntes(); progresso(); };

/* casinha distante */
const cabana2 = esconderijo('cabana');
function posicionarCabana() {
  const r = stage.getBoundingClientRect(), k = Math.max(base * 1.25, .55), chao = r.top + r.height / 2 + 415 * base;
  caixaDe(cabana2, innerWidth * (innerWidth < innerHeight ? .92 : .24), chao - 83 * k - 22 * k, 44, 44);
  if (innerWidth < innerHeight) caixaDe(arvore, innerWidth - 16, chao + 8 * k - 170 * k * .25, 36, 170 * k * .35);
}
addEventListener('resize', posicionarCabana);
posicionarCabana();

/* título e contador de tempo */
document.querySelector('header h2').addEventListener('click', () => misterio('titulo'));
let noTempo = 0;
$('tempo').addEventListener('click', () => { if (++noTempo === 3) { noTempo = 0; misterio('tempo'); } });

/* constelação: cinco estrelas que formam um coração */
const PALAVRAS = ['Amor', 'Companheirismo', 'Carinho', 'Memórias', 'Futuro'];
const CEU = [[30, 30], [70, 34], [20, 39], [8, 53], [91, 57]];
const CORACAO = [[50, 34], [40, 27], [60, 27], [34, 34], [66, 34]];
const acesas = new Set();
const estrelas = PALAVRAS.map((palavra, i) => {
  const e = el('button', 'segredo estrela', '✦', document.body);
  e.setAttribute('aria-label', 'Estrela');
  const ir = ([x, y]) => { e.style.left = x + '%'; e.style.top = y + '%'; };
  e.ir = ir; ir(CEU[i]);
  e.onclick = () => {
    if (acesas.size === 5) return;
    acesas.add(i); somEstrela(); e.classList.add('acesa'); e.dataset.palavra = palavra;
    if (acesas.size < 5) return;
    estrelas.forEach((s, n) => s.ir(CORACAO[n]));
    setTimeout(() => {
      misterio('estrelas'); acesas.clear();
      estrelas.forEach((s, n) => { s.classList.remove('acesa'); s.ir(CEU[n]); });
    }, 2200);
  };
  return e;
});

/* presente principal trancado até achar tudo */
const principal = presentes.find(i => i.seguir);
const faltamPresentes = () => [...bolas, ...presentes].filter(i => i !== principal && !vistos.has(i.t)).length;
const tudoAchado = () => !faltamPresentes() && prog.segredos.length === TOTAL;
function aviso() {
  tela('<h3>Ainda está trancado 🔒</h3><p>Calma, curiosinha! Para abrir este presente, encontre tudo primeiro.</p><p>Faltam ' + faltamPresentes() + ' presente(s) e ' + (TOTAL - prog.segredos.length) + ' mistério(s).</p>');
}
const abrirAntes = abrir;
abrir = function (item, alvo) { return item === principal && !tudoAchado() ? aviso() : abrirAntes(item, alvo); };
const capsulaAntes = capsula;
capsula = function () { return tudoAchado() ? capsulaAntes() : aviso(); };

/* rodapé: contador e dica */
progresso = function () {
  progressoSemMisterios();
  const p = $('progresso');
  el('div', '', 'Mistérios: ' + contagem(), p).style.marginTop = '2px';
  const proximo = Object.keys(MISTERIOS).find(id => !prog.segredos.includes(id));
  if (proximo) el('button', 'mini', '💡 Dica', p).onclick = () => tela('<h3>Uma dica 💡</h3><p>' + DICAS[proximo] + '</p>');
  world.querySelector(`[aria-label="${principal.t}"]`).classList.toggle('chama', tudoAchado());
};
progresso();


/* constelação em formato de coração, acima da estrela */
const PONTOS = [[0,64], [-11,54], [11,54], [-6,47], [6,47]];
CORACAO.splice(0, 5, ...PONTOS.map(([x, y]) => [`calc(50% + ${x}vh)`, `${y}vh`]));
const contorno = document.createElement('div');
contorno.innerHTML = '<svg viewBox="-15 8 30 22" style="position:fixed;left:calc(50% - 15vh);top:44vh;width:30vh;height:22vh;z-index:5;pointer-events:none;opacity:0;transition:opacity .8s"><path d="M0 28C-6 24-11 22-11 18C-11 14-9 11-6 11C-3 11-1 12.5 0 15C1 12.5 3 11 6 11C9 11 11 14 11 18C11 22 6 24 0 28Z" fill="none" stroke="#ffe9a8" stroke-width=".25""/></svg>';
document.body.appendChild(contorno);
const desenho = contorno.firstChild;

estrelas.forEach((e, i) => {
  e.style.zIndex = 6;
  e.ir = ([x, y]) => {
    e.style.left = typeof x === 'string' ? x : x + '%';
    e.style.top = typeof y === 'string' ? y : y + '%';
  };
  e.onclick = () => {
    if (acesas.size === 5) return;
    acesas.add(i); somEstrela(); e.classList.add('acesa'); e.dataset.palavra = PALAVRAS[i];
    if (acesas.size < 5) return;
    estrelas.forEach((s, n) => s.ir(CORACAO[n]));
    setTimeout(() => desenho.style.opacity = 1, 1200);
    setTimeout(() => {
      desenho.style.opacity = 0;
      misterio('estrelas'); acesas.clear();
      estrelas.forEach((s, n) => { s.classList.remove('acesa'); s.ir(CEU[n]); });
    }, 4500);
  };
});