const $ = (s, r = document) => r.querySelector(s);
const play = '<span class="play"><svg viewBox="0 0 10 12" aria-hidden="true"><path d="M0 0l10 6-10 6z"/></svg></span>';
const pagina = document.body.dataset.produto;

const achar = {}, artes = {};
for (const p of Object.values(PRODUTOS)) {
  for (const g of p.grupos) for (const v of g.videos) achar[v.id] = { ...v, funcao: v.funcao || g.funcao, produto: p.nome };
  for (const a of p.artes?.itens || []) artes[a.id] = { ...a, produto: p.nome };
}

/* Na página inicial a etiqueta diz também para qual produto foi feito */
const para = p => pagina && !COLECOES[pagina] ? "" : ` para ${p}`;
const letreiro = t => `<span class="letreiro">${t}</span>`;
const capa = v => `<button class="peca${v.deitado ? " largo" : ""}" data-video="${v.id}" aria-label="Assistir: ${v.titulo}"><span class="capa"><img src="midia/capas/${v.id}.jpg" alt="" loading="lazy">${play}</span>`;
const cartaoVideo = v => `<li${v.deitado ? ' class="inteiro"' : ""}>${capa(v)}<strong>${v.titulo}</strong><small>${v.funcao}${para(v.produto)}</small></button></li>`;
const cartaoArte = a => `<li><button class="peca arte" data-arte="${a.id}"><span class="capa"><img src="midia/artes/${a.id}${a.telas ? "-1" : "-feed"}-mini.jpg" alt="" loading="lazy">${a.telas ? `<span class="telas">${a.telas} telas</span>` : ""}</span><strong>${a.titulo}</strong><small>${a.telas ? "Carrossel" : "Feed e stories"}${para(a.produto)}</small></button></li>`;
const cartao = id => achar[id] ? cartaoVideo(achar[id]) : cartaoArte(artes[id]);
const linha = i => { const v = achar[i.id]; return `<li class="linha${v.deitado ? " larga" : ""}"><div><h3 class="dupla">${i.rotulo.map(letreiro).join(" ")}</h3>${i.texto ? `<p>${i.texto}</p>` : ""}<small>${v.funcao}${para(v.produto)}</small></div>${capa(v)}</button></li>`; };
const faixa = t => `<div class="faixa"><p class="mao">${t.frase}</p><h2>${t.faixa}</h2></div>` +
  (t.itens ? `<ul class="linhas">${t.itens.map(linha).join("")}</ul>` : `<ul class="grade${t.grade.length === 5 ? " cinco" : ""}">${t.grade.map(cartao).join("")}</ul>`) +
  (t.botao ? `<p class="todos"><a class="botao cheio" href="${t.botao[1]}">${t.botao[0]} (${Object.keys(t.botao[1].startsWith("artes") ? artes : achar).length})</a></p>` : "");

/* Páginas que reúnem todos os vídeos (separados pelo tipo) e todas as artes */
const COLECOES = {
  videos() {
    const v = Object.values(achar);
    return colecao("pode dar o play", "Todos os vídeos", [["Com apresentação", "apresentacao", v.filter(x => !x.deitado && x.funcao !== "Edição")], ["Motion design", "motion", v.filter(x => x.funcao === "Edição")], ["Institucional", "institucional", v.filter(x => x.deitado)]]);
  },
  artes() {
    const a = Object.values(artes);
    return colecao("clique para ampliar", "Todas as artes", [["Feed e stories", "feed", a.filter(x => !x.telas)], ["Carrosséis", "carrosseis", a.filter(x => x.telas)]]);
  }
};
const colecao = (frase, titulo, grupos) => `<header class="faixa"><p class="mao">${frase}</p><h1>${titulo}</h1></header><section class="produto">` +
  grupos.map(([t, id, l]) => `<div class="grupo" id="${id}"><h2>${t}</h2><ul class="grade">${l.map(i => cartao(i.id)).join("")}</ul></div>`).join("") + "</section>";

function produto(chave) {
  const p = PRODUTOS[chave];
  const bloco = (g, itens) => `<div class="grupo"><header><h2>${g.titulo}</h2><div><p>${g.texto}</p><p class="papel">Minha participação: ${g.papel || g.funcao.toLowerCase()}</p></div></header><ul class="grade">${itens.map(i => cartao(i.id)).join("")}</ul></div>`;
  return `<section class="produto" id="${chave}"><div class="cabeca"><div><h1>${p.nome}</h1><img src="midia/logos/${chave}.png" alt="${p.nome}"></div><p>${p.texto}</p></div>`
    + p.grupos.map(g => bloco(g, g.videos)).join("") + (p.artes ? bloco(p.artes, p.artes.itens) : "") + `</section>`;
}

/* O título da abertura e cada linha de "Minhas habilidades" crescem até ocupar a largura */
const encaixar = (el, largura, teto = Infinity) => { el.style.fontSize = "100px"; el.style.fontSize = Math.min(100 * largura / el.offsetWidth, teto) + "px"; };
function ajustar() {
  document.querySelectorAll(".encaixe").forEach(d => [...d.children].forEach(l => encaixar(l, d.clientWidth)));
  const t = $("h1 span");
  if (t) encaixar(t, t.parentElement.clientWidth, innerWidth > 800 ? innerHeight * .5 : Infinity);
}

const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Movimentos ligados à rolagem: os quatro vídeos saem tortos da abertura e
   pousam alinhados; a seta se desenha até a foto. */
function movimentos() {
  // x e y (centro), largura e altura máxima em fração da abertura, e giro em graus
  const LARGO = [[.085, .24, .125, .38, -10], [.115, .75, .15, .44, 8], [.915, .23, .125, .38, 10], [.885, .76, .15, .44, -8]];
  const ESTREITO = [[.12, .40, .19, 1, -8], [.09, .68, .19, 1, 7], [.88, .38, .19, 1, 8], [.92, .69, .19, 1, -7]];
  const itens = [...document.querySelectorAll("#quatro li")], hero = $(".abertura"), lista = $("#quatro"), seta = $("#seta");
  const limitar = n => Math.max(0, Math.min(1, n));
  let pedido = 0;
  function mover() {
    pedido = 0;
    const h = hero.getBoundingClientRect(), l = lista.getBoundingClientRect(), topo = l.top + scrollY;
    const p = limitar(scrollY / Math.max(1, topo - Math.max(90, (innerHeight - l.height) / 2)));
    const q = 1 - p * p * (3 - 2 * p), pos = innerWidth > 800 ? LARGO : ESTREITO;
    itens.forEach((li, i) => {
      const r = li.getBoundingClientRect(), c = li.querySelector(".capa"), alt = c.offsetHeight, [x, y, w, a, g] = pos[i];
      const larg = Math.min(h.width * w, h.height * a * r.width / alt), rad = Math.abs(g) * Math.PI / 180;
      const meia = (larg * Math.cos(rad) + larg * alt / r.width * Math.sin(rad)) / 2 + 6; // para nenhum vídeo sair da tela
      const dx = h.left + Math.max(meia, Math.min(h.width - meia, h.width * x)) - (r.left + r.width / 2), dy = h.top + h.height * y - (r.top + alt / 2);
      c.style.transform = q ? `translate(${dx * q}px,${dy * q}px) rotate(${g * q}deg) scale(${1 + (larg / r.width - 1) * q})` : "";
      li.style.setProperty("--texto", limitar((p - .8) * 5));
    });
    const s = seta.getBoundingClientRect();
    seta.style.setProperty("--falta", 1 - limitar((innerHeight * .85 - s.top) / (innerHeight * .55)));
  }
  const pedir = () => { pedido ||= requestAnimationFrame(mover); };
  addEventListener("scroll", pedir, { passive: true }); addEventListener("resize", pedir);
  new ResizeObserver(pedir).observe(document.body);
  // Alguns celulares só liberam o vídeo depois do primeiro toque
  const tocar = () => itens.forEach(li => li.querySelector("video").play().catch(() => {}));
  tocar(); addEventListener("pointerdown", tocar, { once: true });
  mover();
}

/* Peças aparecem aos poucos ao entrar na tela */
function surgir() {
  if (parado) return;
  const olho = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visto"); olho.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".linha,.grade li,.faixa,.retrato-area,.convite").forEach(el => {
    el.style.transitionDelay = el.matches("li") ? [...el.parentElement.children].indexOf(el) % (el.matches(".linha") ? 2 : 5) * 90 + "ms" : "";
    el.classList.add("surge"); olho.observe(el);
  });
}

if (pagina) {
  $("#conteudo").innerHTML = COLECOES[pagina] ? COLECOES[pagina]() : produto(pagina);
  $(".outros").innerHTML = `<a class="botao cheio" href="index.html${COLECOES[pagina] ? "#projetos" : ""}">Voltar ao início</a>` +
    Object.keys(PRODUTOS).filter(k => k !== pagina).map(k => `<a class="botao" href="${k}.html">Ver ${PRODUTOS[k].nome}</a>`).join("");
} else {
  $("#trabalhos").innerHTML = TRABALHOS.map(faixa).join("");
  $("#produtos").innerHTML = Object.entries(PRODUTOS).map(([k, p]) =>
    `<li><img src="midia/logos/${k}.png" alt="${p.nome}"><div><p>${p.texto}</p><a href="${k}.html">${p.botao}</a></div></li>`).join("");
  $("#foto").innerHTML = SITE.foto ? `<img src="${SITE.foto}" alt="Foto de ${SITE.nome}">` : `<svg viewBox="0 0 300 380" aria-hidden="true"><path d="M8 380c0-92 40-128 104-142v-34c-24-20-36-50-36-86 0-60 30-96 74-96s74 36 74 96c0 36-12 66-36 86v34c64 14 104 50 104 142"/></svg><span>Sua foto recortada aqui</span>`;
  $("#foto").classList.toggle("vaga", !SITE.foto);
  $("#retrato").innerHTML = SITE.fotoSobre ? `<img src="${SITE.fotoSobre}" alt="${SITE.nome}">` : "<span>Sua segunda foto aqui</span>";
  $("#retrato").classList.toggle("vaga", !SITE.fotoSobre);
  $("h1").innerHTML = `<span>${SITE.titulo}</span>`;
  $("#nome").textContent = $("#assina").textContent = SITE.nome;
  $("#quatro").innerHTML = ABERTURA.map(id => { const v = achar[id]; return `<li><button class="peca" data-video="${id}" aria-label="Assistir: ${v.titulo}"><span class="capa"><video src="midia/trechos/${id}.mp4" poster="midia/trechos/${id}.jpg" muted loop playsinline preload="auto"${parado ? "" : " autoplay"}></video></span><strong>${v.titulo}</strong><small>${v.funcao}${para(v.produto)}</small></button></li>`; }).join("");
  $("#mosaico").innerHTML = ["technobox-10", "cdntv-08", "technobox-09", "cdntv-14", "technobox-11", "technobox-13", "cdntv-10", "cdntv-01", "technobox-03", "cdntv-09", "technobox-07", "cdntv-03", "cdntv-13", "technobox-02", "technobox-04", "technobox-12"]
    .map(id => `<img src="midia/mosaico/${id}.jpg" alt="" fetchpriority="low">`).join("");
  $("#empresa").innerHTML = SITE.logoEmpresa ? `<img class="logo" src="${SITE.logoEmpresa}" alt="${SITE.empresa}">` : SITE.empresa || '<span class="vazio">nome da empresa</span>';
  $("#formacao").innerHTML = SITE.formacao && (SITE.logoFormacao ? `<img class="logo" src="${SITE.logoFormacao}" alt="${SITE.instituicao}">` : "") + SITE.formacao || '<span class="vazio">curso e instituição</span>';
  if (!parado) movimentos();
}
const irAoPonto = () => { if (location.hash) $(location.hash)?.scrollIntoView({ behavior: "instant" }); };
surgir(); ajustar(); irAoPonto(); document.fonts.ready.then(() => { ajustar(); if (scrollY) irAoPonto(); }); addEventListener("resize", ajustar);
document.querySelectorAll(".marca").forEach(e => e.textContent = SITE.nomeCompleto);
document.querySelectorAll("[data-curriculo]").forEach(e => e.outerHTML = SITE.curriculo
  ? `<a class="botao" href="${SITE.curriculo}" download>Baixar currículo</a>` : '<span class="botao" style="border-style:dashed">Currículo (a incluir)</span>');
if ($("#contatos")) $("#contatos").innerHTML = Object.entries(SITE.contatos).map(([k, v]) =>
  `<div><dt>[${k}]</dt><dd><a href="${v[1]}"${v[1].startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${v[0]}</a></dd></div>`).join("");

/* Janela de vídeo e de artes */
document.body.insertAdjacentHTML("beforeend", '<dialog aria-labelledby="titulo"><div class="barra"><p id="titulo"></p><button id="fechar">Fechar</button></div><div id="palco"></div><div class="trocar" id="trocar"></div></dialog>');
const janela = $("dialog"), palco = $("#palco"), trocar = $("#trocar");
let telas = [], atual = 0, nome = "";
function tela(i) {
  atual = (i + telas.length) % telas.length;
  palco.innerHTML = `<img src="midia/artes/${telas[atual][0]}.jpg" alt="${nome}, ${telas[atual][1]}">`;
  trocar.querySelectorAll("[data-tela]").forEach(b => b.setAttribute("aria-pressed", b.dataset.tela == atual));
  const conta = $(".conta", trocar);
  if (conta) conta.textContent = `${atual + 1} de ${telas.length}`;
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-video],[data-arte]");
  if (!b) return;
  if (b.dataset.video) {
    const v = achar[b.dataset.video];
    telas = [];
    $("#titulo").textContent = v.titulo;
    palco.innerHTML = `<video${v.deitado ? ' class="deitado"' : ""} src="midia/videos/${v.id}.mp4" poster="midia/capas/${v.id}.jpg" controls autoplay playsinline></video>`;
  } else {
    const a = artes[b.dataset.arte];
    nome = a.titulo;
    telas = a.telas ? Array.from({ length: a.telas }, (_, i) => [`${a.id}-${i + 1}`, `tela ${i + 1} de ${a.telas}`]) : [[a.id + "-feed", "feed"], [a.id + "-stories", "stories"]];
    $("#titulo").textContent = nome;
    // Feed e stories: um botão para cada formato. Carrossel: voltar e avançar.
    trocar.innerHTML = a.telas ? '<button data-passo="-1">Anterior</button><span class="conta" aria-live="polite"></span><button data-passo="1">Próxima</button>'
      : '<button data-tela="0">Feed</button><button data-tela="1">Stories</button>';
    tela(0);
  }
  trocar.hidden = !telas.length;
  janela.classList.toggle("de-arte", !!telas.length);
  janela.showModal();
});
trocar.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (b) tela(b.dataset.tela ? +b.dataset.tela : atual + +b.dataset.passo);
});
$("#fechar").onclick = () => janela.close();
janela.addEventListener("click", e => { if (e.target === janela) janela.close(); });
janela.addEventListener("close", () => { if (!janela.open) palco.innerHTML = ""; });
janela.addEventListener("keydown", e => {
  if (!telas.length) return;
  if (e.key === "ArrowRight") tela(atual + 1);
  if (e.key === "ArrowLeft") tela(atual - 1);
});

