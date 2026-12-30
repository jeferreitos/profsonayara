// Tela do celular: mostra o que o telão transmite e envia as respostas.

let id = localStorage.getItem("la-id");
if (!id) localStorage.setItem("la-id", (id = Math.random().toString(36).slice(2, 12)));

let codigo = "";
let nome = localStorage.getItem("la-nome") || "";
let avatar = localStorage.getItem("la-avatar") || avatarAleatorio();
let canal = null, envio = null, estado = null, vigia = null;
let recebido = 0, ultimoPedido = 0, chaveTela = "";
let local = { s: -1 }; // o que o aluno está fazendo na etapa atual

const enviar = (evento, dados = {}) => envio?.httpSend(evento, { id, ...dados }).catch(() => {});

// ---------- Entrada ----------
function criador() {
  const vista = el("div", { class: "vista" }, bicho(avatar, "gigante"));
  const atualizar = () => vista.replaceChildren(bicho(avatar, "gigante pop"));
  const mudar = (i, passo) => {
    const p = lerAvatar(avatar);
    p[i] = (p[i] + passo + PARTES[i][1]) % PARTES[i][1];
    avatar = p.join(".");
    atualizar();
  };
  return el("div", { class: "cartao criador" }, el("b", {}, "Monte o seu personagem"), vista,
    el("div", { class: "partes" }, PARTES.map(([rotulo], i) => el("div", { class: "parte" },
      el("button", { type: "button", onclick: () => mudar(i, -1), "aria-label": `${rotulo} anterior` }, "‹"),
      el("span", {}, rotulo),
      el("button", { type: "button", onclick: () => mudar(i, 1), "aria-label": `Próximo ${rotulo}` }, "›")))),
    botao("🎲 Surpresa", () => { avatar = avatarAleatorio(); atualizar(); }, { class: "botao claro" }));
}

function telaEntrada(erro = "") {
  fundo("#4c1d95");
  $("#meu").replaceChildren();
  const cod = el("input", { id: "codigo", placeholder: "Código da sala", inputMode: "numeric", maxLength: 4, autocomplete: "off",
    value: new URLSearchParams(location.search).get("sala") || "" });
  const apelido = el("input", { id: "nome", placeholder: "Seu nome", maxLength: 16, value: nome, autocomplete: "off" });
  const form = el("form", { class: "entrada", onsubmit: (e) => {
    e.preventDefault();
    codigo = cod.value.trim();
    nome = apelido.value.trim();
    if (!/^\d{4}$/.test(codigo)) return cod.focus();
    if (!nome) return apelido.focus();
    localStorage.setItem("la-nome", nome);
    localStorage.setItem("la-avatar", avatar);
    conectar();
  } }, cod, apelido, criador(), el("button", { type: "submit", class: "botao grande" }, "Entrar 🚀"));
  mostrar(recorte("Língua Afiada", "logo"), erro && el("p", { class: "erro" }, erro), form);
}

function conectar() {
  mostrar(el("h2", {}, "Entrando na sala…"));
  chaveTela = "";
  envio = sb.channel(`resp-${codigo}`);
  canal = sb.channel(`sala-${codigo}`)
    .on("broadcast", { event: "estado" }, ({ payload }) => receber(payload))
    .subscribe((st) => st === "SUBSCRIBED" && pedirEntrada());
  const inicio = Date.now();
  vigia = setInterval(() => {
    if (!estado && Date.now() - inicio > 9000) {
      sair();
      telaEntrada("Sala não encontrada. Confira o código no telão.");
    }
  }, 1000);
  telaAcesa();
}

function sair() {
  clearInterval(vigia);
  sessionStorage.removeItem("la-na-sala");
  if (canal) sb.removeChannel(canal);
  if (envio) sb.removeChannel(envio);
  canal = envio = estado = null;
}

function pedirEntrada() {
  ultimoPedido = Date.now();
  enviar("entrar", { nome, avatar });
}

// ---------- Estado vindo do telão ----------
const linhaDe = (quemId) => estado?.j.find((x) => x[0] === quemId);
function quem(quemId) {
  const l = linhaDe(quemId);
  return l ? { nome: l[1], avatar: l[2] } : { nome: "?", avatar: "" };
}
function dados() {
  const l = linhaDe(id);
  if (!l) return null;
  const [, apelido, av, pontos, ganho, pos, seq, dobro, meia, quase] = l;
  return { nome: apelido, avatar: av, pontos, ganho, pos, seq, dobro, meia, quase };
}

function receber(novo) {
  if (!canal) return;
  estado = novo;
  recebido = Date.now();
  if (novo.ban.includes(id)) {
    sair();
    return telaEntrada("Você saiu da sala.");
  }
  if (!dados()) {
    if (Date.now() - ultimoPedido > 2500) pedirEntrada();
    if (chaveTela !== "entrando") mostrar(el("h2", {}, "Entrando na sala…"));
    chaveTela = "entrando";
    return;
  }
  sessionStorage.setItem("la-na-sala", codigo);
  if (novo.s !== local.s) local = { s: novo.s };
  // A professora tirou do telão o item votado: dá para votar de novo.
  if (local.envio?.evento === "voto" && novo.r?.itens?.[local.envio.conteudo.alvo]?.x) local.envio = null;
  // Se o telão não confirmou o recebimento, envia de novo.
  if (local.envio && local.envio.tentativas < 5 && !novo.ok.includes(id) && ["responder", "votar", "aposta"].includes(novo.fase) &&
      Date.now() - local.envio.quando > 5000) reenviar();
  desenhar();
}

function mandar(evento, conteudo) {
  local.envio = { evento, conteudo: { ...conteudo, s: local.s }, quando: Date.now(), tentativas: 0 };
  enviar(evento, local.envio.conteudo);
  navigator.vibrate?.(30);
  desenhar();
}
function reenviar() {
  local.envio.tentativas++;
  local.envio.quando = Date.now();
  enviar(local.envio.evento, local.envio.conteudo);
}
const responder = (v) => mandar("resposta", { v, dobro: !!local.dobro, meia: !!local.meia });
const votar = (alvo) => mandar("voto", { alvo });

function desenhar() {
  const e = estado;
  const eu = dados();
  const respondeu = !!local.envio || e.ok.includes(id);
  const removidos = e.r?.itens?.filter((x) => x.x).length ?? e.r?.anulados?.length;
  const naSala = e.fase === "sala" ? [eu.nome, eu.avatar, local.editando].join() : "";

  let aviso = $("#pausa");
  if (e.pausa && !aviso) document.body.append(el("div", { id: "pausa" }, "⏸ Jogo pausado. Olhe para o telão!"));
  if (!e.pausa) aviso?.remove();
  $("#meu").replaceChildren(bicho(eu.avatar), el("b", {}, eu.nome),
    el("span", {}, e.fase === "podio" ? "" : `${numero(eu.pontos)} pts`));

  const chave = [e.fase, e.s, respondeu, removidos, naSala].join("|");
  if (chave === chaveTela) return;
  chaveTela = chave;
  local.auto = null;
  fundo(e.r ? MODOS[e.r.t].cor : "#4c1d95");
  ({
    sala: telaSala, intro: telaIntro, aposta: telaAposta, responder: telaResponder, votar: telaVotar,
    resultado: telaResultado, ranking: telaRanking, podio: telaSuspense, premios: telaFinal, fim: telaFinal,
  })[e.fase](e, eu, respondeu);
  scrollTo(0, 0);
}

// ---------- Pedaços de tela ----------
const reacoes = () => el("div", { class: "reacoes" }, REACOES.map((r) => el("button", { type: "button", onclick: () => {
  enviar("reacao", { e: r });
  $$(".reacoes button").forEach((b) => (b.disabled = true));
  setTimeout(() => $$(".reacoes button").forEach((b) => (b.disabled = false)), 2200);
} }, r)));

const espera = (...filhos) => el("div", { class: "espera" }, ...filhos);
const enviado = (titulo = "Enviado! ✔") => mostrar(espera(bicho(dados().avatar, "gigante balanca"),
  el("h2", {}, titulo), el("p", {}, "Agora é torcer. Olhe para o telão.")));

// Cartas de poder: cada aluno tem poucas por partida.
function barraCartas(r, eu, usarMeia) {
  if (["x1", "frase", "desenho"].includes(r.t)) return null;
  const dobro = eu.dobro > 0 && el("button", { type: "button", class: "carta", onclick: (ev) => {
    local.dobro = !local.dobro;
    ev.currentTarget.classList.toggle("ativa", local.dobro);
  } }, `⚡ Pontos em dobro (${eu.dobro})`);
  const meia = usarMeia && r.tira && eu.meia > 0 && el("button", { type: "button", class: "carta", onclick: (ev) => {
    local.meia = true;
    ev.currentTarget.classList.add("ativa");
    usarMeia();
  } }, `✂️ Tirar 2 erradas (${eu.meia})`);
  return (dobro || meia) && el("div", { class: "cartas" }, dobro, meia);
}

// ---------- Telas ----------
function telaSala(e, eu) {
  if (local.editando) {
    return mostrar(criador(), botao("Pronto ✔", () => {
      local.editando = false;
      localStorage.setItem("la-avatar", avatar);
      pedirEntrada();
      desenhar();
    }, { class: "botao grande" }));
  }
  mostrar(espera(bicho(eu.avatar, "gigante balanca"), el("h2", {}, `Você entrou, ${eu.nome}!`),
    el("p", {}, "Olhe para o telão e aguarde começar."),
    botao("Trocar personagem", () => { local.editando = true; desenhar(); }, { class: "botao claro" })), reacoes());
}

function telaIntro(e) {
  const m = MODOS[e.r.t];
  mostrar(espera(el("div", { class: "icone" }, m.icone), recorte(m.nome), el("p", {}, m.regra),
    e.r.turbo && el("p", { class: "turbo" }, "⚡ PONTOS EM DOBRO ⚡"), el("h2", {}, "Prepare-se!")));
}

function telaAposta(e, eu, respondeu) {
  if (e.r.duelo.includes(id)) {
    navigator.vibrate?.([200, 100, 200]);
    const rival = quem(e.r.duelo.find((d) => d !== id));
    return mostrar(espera(bicho(eu.avatar, "gigante balanca"), el("h2", {}, "⚔️ Você vai pro X1!"),
      el("p", {}, `Respire fundo: é você contra ${rival.nome}.`)));
  }
  if (respondeu) return enviado("Aposta feita! 🤞");
  mostrar(el("h2", {}, "Quem vence o duelo?"), el("div", { class: "apostar" }, e.r.duelo.map((d) =>
    el("button", { type: "button", class: "cartao", "data-aposta": d, onclick: () => votar(d) },
      bicho(quem(d).avatar, "gigante"), el("b", {}, quem(d).nome)))));
}

const TELAS_DE_RESPOSTA = {
  escolha(r, eu) {
    const botoes = r.op.map((t, i) => el("button", { type: "button", class: `opcao c${i}`, "data-op": i, onclick: () => responder(i) },
      el("span", { class: "letra" }, "ABCD"[i]), el("span", { class: "texto" }, t)));
    return [barraCartas(r, eu, () => r.tira.forEach((i) => (botoes[i].disabled = true))), el("div", { class: "opcoes" }, botoes)];
  },

  certo(r, eu) {
    const opcao = (v, texto, cor) => el("button", { type: "button", class: `opcao ${cor} enorme`, "data-v": String(v), onclick: () => responder(v) }, texto);
    return [barraCartas(r, eu), el("div", { class: "opcoes" }, opcao(true, "✅ Verdade", "c3"), opcao(false, "🧢 Caô", "c0"))];
  },

  // Caça ao Erro marca uma palavra; Raio-X pode marcar várias.
  palavras(r, eu, varias) {
    const marcadas = new Set();
    const confirmar = () => responder(varias ? [...marcadas] : [...marcadas][0]);
    const enviarBotao = botao("Confirmar ✔", confirmar, { class: "botao grande", disabled: true, "data-enviar": "" });
    const fichas = r.palavras.map((p, i) => el("button", { type: "button", class: "ficha", "data-palavra": i, onclick: () => {
      if (marcadas.has(i)) marcadas.delete(i);
      else {
        if (!varias) marcadas.clear();
        marcadas.add(i);
      }
      fichas.forEach((f, j) => f.classList.toggle("marcada", marcadas.has(j)));
      enviarBotao.disabled = !marcadas.size;
    } }, p));
    local.auto = () => marcadas.size && confirmar();
    return [barraCartas(r, eu), el("p", { class: "miudo" }, varias ? "Pode marcar mais de uma palavra." : "Marque uma palavra."),
      el("div", { class: "cartao fichas" }, fichas), enviarBotao];
  },
  erro(r, eu) { return this.palavras(r, eu, false); },
  raiox(r, eu) { return this.palavras(r, eu, true); },

  monta(r, eu) {
    const escolhidos = [];
    const texto = Object.fromEntries(r.blocos);
    const montagem = el("div", { class: "cartao montagem" });
    const sobrando = el("div", { class: "blocos" });
    const enviarBotao = botao("Enviar ✔", () => responder(escolhidos), { class: "botao grande", "data-enviar": "" });
    const pintar = () => {
      montagem.replaceChildren(...escolhidos.map((k) => el("button", { type: "button", class: "ficha marcada", onclick: () => {
        escolhidos.splice(escolhidos.indexOf(k), 1);
        pintar();
      } }, texto[k])));
      if (!escolhidos.length) montagem.append(el("span", { class: "miudo" }, "Sua frase aparece aqui"));
      sobrando.replaceChildren(...r.blocos.filter(([k]) => !escolhidos.includes(k)).map(([k, t]) =>
        el("button", { type: "button", class: "ficha", "data-bloco": k, onclick: () => { escolhidos.push(k); pintar(); } }, t)));
      enviarBotao.disabled = escolhidos.length !== r.blocos.length;
    };
    pintar();
    local.auto = () => escolhidos.length === r.blocos.length && responder(escolhidos);
    return [barraCartas(r, eu), montagem, sobrando, enviarBotao];
  },

  digita(r, eu) {
    const campo = el("input", { id: "resposta", maxLength: 60, placeholder: "Sua resposta", autocomplete: "off",
      autocapitalize: "off", spellcheck: false, autocorrect: "off" });
    const mandarTexto = () => campo.value.trim() && responder(campo.value.trim());
    local.auto = mandarTexto;
    return [barraCartas(r, eu), el("form", { class: "entrada", onsubmit: (ev) => { ev.preventDefault(); mandarTexto(); } },
      campo, el("button", { type: "submit", class: "botao grande", "data-enviar": "" }, "Enviar ✔"))];
  },

  frase(r) {
    const escolha = r.partes.map(() => null);
    const completa = () => escolha.every((i) => i !== null);
    const mandarFrase = () => completa() && responder([...escolha]);
    const enviarBotao = botao("Enviar ✔", mandarFrase, { class: "botao grande", "data-enviar": "" });
    const montagem = el("div", { class: "cartao montagem" });
    const grupos = r.partes.map((blocos, k) => el("div", { class: "blocos parte" }, blocos.map((texto, i) =>
      el("button", { type: "button", class: "ficha", "data-parte": k, onclick: () => { escolha[k] = i; pintar(); } }, texto))));
    const pintar = () => {
      const texto = escolha.map((i, k) => (i === null ? "____" : r.partes[k][i])).join(" ");
      montagem.replaceChildren(el("span", {}, texto));
      grupos.forEach((g, k) => [...g.children].forEach((ficha, i) => ficha.classList.toggle("marcada", escolha[k] === i)));
      enviarBotao.disabled = !completa();
    };
    pintar();
    local.auto = mandarFrase;
    return [el("p", { class: "miudo" }, "Toque em um bloco de cada grupo."), montagem, ...grupos, enviarBotao];
  },

  desenho() {
    const tracos = [];
    let cor = 0, espessura = 1, atual = null;
    const folha = el("canvas", { id: "desenho", width: 1000, height: 1000 });
    const c = folha.getContext("2d");
    const riscar = ([k, w, p], de = 0) => {
      c.strokeStyle = TINTAS[k];
      c.lineWidth = ESPESSURAS[w];
      c.lineCap = c.lineJoin = "round";
      c.beginPath();
      c.moveTo(p[de], p[de + 1]);
      if (p.length === 2) c.lineTo(p[0] + 1, p[1]);
      for (let i = de + 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
      c.stroke();
    };
    const repintar = () => { c.clearRect(0, 0, 1000, 1000); tracos.forEach((t) => riscar(t)); };
    const ponto = (ev) => {
      const b = folha.getBoundingClientRect();
      return [ev.clientX - b.left, ev.clientY - b.top].map((v) => Math.round(limitar((v * 1000) / b.width, 0, 1000)));
    };
    const tamanho = () => tracos.reduce((s, t) => s + t[2].length, 0);
    folha.onpointerdown = (ev) => {
      ev.preventDefault();
      if (tracos.length >= 380 || tamanho() > 14000) return;
      folha.setPointerCapture(ev.pointerId);
      atual = [cor, espessura, ponto(ev)];
      tracos.push(atual);
      riscar(atual);
    };
    folha.onpointermove = (ev) => {
      if (!atual || tamanho() > 14000) return;
      const [x, y] = ponto(ev);
      const p = atual[2];
      if (Math.hypot(x - p.at(-2), y - p.at(-1)) < 9) return;
      p.push(x, y);
      riscar(atual, p.length - 4);
    };
    folha.onpointerup = folha.onpointercancel = () => (atual = null);

    const grupo = (classe, itens) => el("div", { class: classe }, itens);
    const marcar = (botaoAtivo) => { [...botaoAtivo.parentNode.children].forEach((b) => b.classList.toggle("ativa", b === botaoAtivo)); };
    const tintas = grupo("tintas", TINTAS.map((t, i) => el("button", { type: "button", class: i ? "" : "ativa", style: `background:${t}`,
      "aria-label": `Cor ${i + 1}`, onclick: (ev) => { cor = i; marcar(ev.currentTarget); } })));
    const pontas = grupo("pontas", ["•", "●", "⬤"].map((t, i) => el("button", { type: "button", class: i === 1 ? "ativa" : "",
      onclick: (ev) => { espessura = i; marcar(ev.currentTarget); } }, t)));
    const acoes = grupo("linha", [
      botao("↩ Desfazer", () => { tracos.pop(); repintar(); }, { class: "botao claro" }),
      botao("🗑 Limpar", () => { tracos.length = 0; repintar(); }, { class: "botao claro" })]);
    const mandarDesenho = () => tracos.length && responder(tracos);
    local.auto = mandarDesenho;
    return [folha, tintas, pontas, acoes, botao("Enviar desenho ✔", mandarDesenho, { class: "botao grande", "data-enviar": "" })];
  },
};

function telaResponder(e, eu, respondeu) {
  const r = e.r;
  if (r.t === "x1" && !r.duelo.includes(id)) {
    return mostrar(espera(el("div", { class: "icone" }, "⚔️"), el("h2", {}, "Duelo em andamento!"), el("p", {}, "Olhe para o telão.")));
  }
  if (respondeu) return enviado();
  const aviso = r.t === "x1" ? "⚔️ Seu duelo: responda rápido!" : r.t === "chefao" ? `👾 Ataque o Borrão! Golpe ${r.golpe[0]} de ${r.golpe[1]}` : null;
  mostrar(aviso && el("p", { class: "etiqueta" }, aviso),
    el("h2", { class: "pergunta-celular" }, r.t === "desenho" ? `Desenhe: ${r.p}` : r.p),
    TELAS_DE_RESPOSTA[r.q](r, eu));
}

function telaVotar(e, eu, respondeu) {
  if (respondeu) return enviado("Voto enviado! 🗳️");
  const r = e.r;
  const opcoes = r.itens.map((it, k) => ({ it, k })).filter(({ it }) => !it.x && it.a !== id);
  if (!opcoes.length) return mostrar(espera(el("h2", {}, "Aguarde a votação terminar.")));
  mostrar(el("h2", { class: "pergunta-celular" }, r.t === "frase" ? "Vote na melhor frase" : "Vote no melhor desenho (veja o número no telão)"),
    el("div", { class: `votacao ${r.t}` }, opcoes.map(({ it, k }) => el("button", { type: "button", class: "cartao", "data-voto": k, onclick: () => votar(k) },
      el("b", { class: "num" }, k + 1), r.t === "frase" && el("span", {}, it.texto)))));
}

function telaResultado(e, eu) {
  const r = e.r;
  const respondi = e.ok.includes(id);
  let titulo;
  if (r.t === "frase" || r.t === "desenho") {
    const meu = r.votos?.find((v) => v[0] === id);
    titulo = r.erradas?.includes(id) ? "Sua frase não atendeu ao pedido 🙈" : r.anulados?.includes(id) ? "A professora anulou o seu envio" : !meu ? "Você não enviou desta vez" : meu[1] ? `Você recebeu ${plural(meu[1], "voto", "votos")}! 🎉` : "Dessa vez não veio voto";
  } else if (r.t === "x1") {
    if (r.duelo.includes(id)) titulo = r.vencedor === id ? "👑 Você venceu o X1!" : r.vencedor ? "O X1 não foi seu dessa vez" : "X1 empatado!";
    else titulo = eu.ganho >= 300 ? "🔮 Acertou a aposta!" : "A aposta não veio…";
  } else if (r.venceu) titulo = "🏆 A turma venceu o Borrão!";
  else if (!respondi) titulo = "Sem resposta dessa vez ⏳";
  else if (eu.quase) titulo = "Quase! 😬";
  else if (eu.ganho) titulo = sortear(["Mandou muito! 🎯", "Arrasou! 🤩", "É isso aí! ✅", "Que mira! 🏹"]);
  else titulo = sortear(["Não foi dessa vez 😅", "Essa doeu 🙈", "Na próxima vai! 💪"]);
  navigator.vibrate?.(eu.ganho ? [60, 60, 60] : 200);
  mostrar(espera(bicho(eu.avatar, `gigante ${eu.ganho ? "pula" : ""}`), el("h2", {}, titulo),
    el("div", { class: `ganho-grande ${eu.ganho ? "" : "zero"}` }, `+${numero(eu.ganho)}`),
    eu.seq >= 2 && el("p", { class: "turbo" }, `🔥 ${eu.seq} acertos seguidos!`),
    r.erradas?.includes(id) && r.dica && el("p", { class: "cartao gabarito" }, r.dica),
    r.resposta && el("p", { class: "cartao gabarito" }, "Resposta: ", el("b", {}, r.resposta)),
    el("p", {}, `Você está em ${eu.pos}º lugar`)), reacoes());
}

function telaRanking(e, eu) {
  const acima = e.j.find((x) => x[5] === eu.pos - 1);
  mostrar(espera(bicho(eu.avatar, "gigante balanca"), el("div", { class: "posicao" }, `${eu.pos}º`),
    el("p", {}, acima ? `Faltam ${numero(acima[3] - eu.pontos + 1)} pontos para passar ${acima[1]}.` : "Você está na liderança. Segura essa! 👑")), reacoes());
}

function telaSuspense() {
  mostrar(espera(el("div", { class: "icone" }, "🥁"), el("h2", {}, "Olhe para o telão…")), reacoes());
}

function telaFinal(e, eu) {
  const meus = (e.premios || []).filter((p) => p[0] === id).map((p) => p[1]);
  if (eu.pos <= 3 || meus.length) confete();
  mostrar(espera(bicho(eu.avatar, "gigante balanca"), el("div", { class: "posicao" }, `${eu.pos}º`),
    el("h2", {}, eu.pos <= 3 ? "Você subiu no pódio! 🏆" : "Você jogou até o fim! 👏"),
    el("p", {}, `${numero(eu.pontos)} pontos`),
    meus.map((t) => el("p", { class: "cartao gabarito" }, "Seu prêmio: ", el("b", {}, t)))), reacoes());
}

// ---------- Relógio e início ----------
setInterval(() => {
  const relogio = $("#relogio");
  if (!estado || estado.resta === undefined) return (relogio.textContent = "");
  const resta = estado.pausa ? estado.resta : estado.resta - (Date.now() - recebido);
  relogio.textContent = `⏱ ${Math.max(0, Math.ceil(resta / 1000))}`;
  // O tempo está acabando: envia o que estiver pronto.
  if (estado.fase === "responder" && !estado.pausa && resta <= 1200 && !local.envio && local.auto) {
    const enviarJa = local.auto;
    local.auto = null;
    enviarJa();
  }
}, 200);

const telaAcesa = () => navigator.wakeLock?.request("screen").catch(() => {});
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState !== "visible" || !canal) return;
  telaAcesa();
  pedirEntrada();
});

// Se a página for recarregada no meio do jogo, volta direto para a sala.
const salaDaAba = sessionStorage.getItem("la-na-sala");
if (salaDaAba && nome) {
  codigo = salaDaAba;
  conectar();
} else telaEntrada();
