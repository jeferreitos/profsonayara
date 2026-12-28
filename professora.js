// A tela da professora é quem manda no jogo: guarda os jogadores, o tempo e os pontos.
const TEMPO = 20; // segundos por pergunta
const MAX_ALUNOS = 60;
const codigo = String(Math.floor(1000 + Math.random() * 9000));

const jogo = {
  fase: "inicio", // inicio | espera | pergunta | resultado | fim
  tema: null,
  n: 0,
  fim: 0,
  jogadores: new Map(), // id -> { nome, pontos, ganhou }
  respostas: new Map(), // id -> { op, pontos }
};

let sala, relogio;
const pergunta = () => jogo.tema.perguntas[jogo.n];
const ranking = () => [...jogo.jogadores].map(([id, j]) => ({ id, ...j })).sort((a, b) => b.pontos - a.pontos);

// Envia o estado completo. É repetido a cada 2s, então quem perde a conexão se recupera sozinho.
function transmitir() {
  if (!sala || jogo.fase === "inicio") return;
  const estado = {
    fase: jogo.fase,
    jogadores: ranking().map(({ id, nome, pontos, ganhou }) => ({ id, nome, pontos, ganhou })),
    responderam: [...jogo.respostas.keys()],
  };
  if (jogo.fase === "pergunta" || jogo.fase === "resultado") {
    estado.n = jogo.n;
    estado.total = jogo.tema.perguntas.length;
    estado.opcoes = pergunta().op;
  }
  // A resposta certa só sai da tela da professora depois que a pergunta acaba.
  if (jogo.fase === "resultado") estado.certa = pergunta().certa;
  sala.send({ type: "broadcast", event: "estado", payload: estado });
}

function receber({ event, payload }) {
  const id = String(payload.id || "");
  if (!id) return;
  if (event === "entrar") {
    const nome = String(payload.nome || "").trim().slice(0, 20);
    if (!nome || jogo.jogadores.has(id) || jogo.jogadores.size >= MAX_ALUNOS) return;
    jogo.jogadores.set(id, { nome, pontos: 0, ganhou: 0 });
    if (jogo.fase === "espera") desenhar();
    transmitir();
  }
  if (event === "resposta") {
    const op = payload.op;
    if (jogo.fase !== "pergunta" || payload.n !== jogo.n) return;
    if (!jogo.jogadores.has(id) || jogo.respostas.has(id)) return;
    if (!Number.isInteger(op) || op < 0 || op >= pergunta().op.length) return;
    const resta = Math.max(0, jogo.fim - Date.now()) / (TEMPO * 1000);
    jogo.respostas.set(id, { op, pontos: op === pergunta().certa ? 500 + Math.round(500 * resta) : 0 });
    if (jogo.respostas.size >= jogo.jogadores.size) return encerrar();
    const c = $("#contagem");
    if (c) c.textContent = `${jogo.respostas.size} de ${jogo.jogadores.size} responderam`;
    transmitir();
  }
}

function abrirSala(tema) {
  jogo.tema = tema;
  jogo.fase = "espera";
  sala = banco.channel(nomeSala(codigo));
  sala.subscribe();
  banco.channel(nomeRespostas(codigo))
    .on("broadcast", { event: "*" }, receber)
    .subscribe((status) => {
      jogo.conectado = status === "SUBSCRIBED";
      if (jogo.fase === "espera") desenhar();
    });
  setInterval(transmitir, 2000);
  desenhar();
}

function perguntar() {
  jogo.fase = "pergunta";
  jogo.respostas.clear();
  jogo.jogadores.forEach((j) => (j.ganhou = 0));
  jogo.fim = Date.now() + TEMPO * 1000;
  relogio = setInterval(() => {
    const s = Math.ceil((jogo.fim - Date.now()) / 1000);
    if (s <= 0) return encerrar();
    $("#tempo").textContent = `${s}s`;
  }, 250);
  desenhar();
  transmitir();
}

function encerrar() {
  if (jogo.fase !== "pergunta") return;
  clearInterval(relogio);
  jogo.respostas.forEach((r, id) => {
    const j = jogo.jogadores.get(id);
    j.ganhou = r.pontos;
    j.pontos += r.pontos;
  });
  jogo.fase = "resultado";
  desenhar();
  transmitir();
}

function avancar() {
  if (jogo.n + 1 < jogo.tema.perguntas.length) {
    jogo.n++;
    return perguntar();
  }
  jogo.fase = "fim";
  desenhar();
  transmitir();
}

function jogarDeNovo() {
  jogo.fase = "espera";
  jogo.n = 0;
  jogo.respostas.clear();
  jogo.jogadores.forEach((j) => (j.pontos = j.ganhou = 0));
  desenhar();
  transmitir();
}

const lista = (itens) => el("ol", { className: "ranking" },
  ...itens.map((j, i) => el("li", {}, el("span", {}, `${["🥇", "🥈", "🥉"][i] || i + 1 + "º"} ${j.nome}`), el("span", {}, `${j.pontos}`))));
const botao = (texto, onclick, extra = {}) => el("button", { textContent: texto, onclick, ...extra });

function opcoes(revelar) {
  return el("div", { className: "opcoes" }, ...pergunta().op.map((texto, i) => {
    let rotulo = texto;
    if (revelar) rotulo += ` — ${[...jogo.respostas.values()].filter((r) => r.op === i).length}`;
    const apagada = revelar && i !== pergunta().certa ? " apagada" : "";
    return el("div", { className: `opcao c${i}${apagada}` }, rotulo);
  }));
}

function desenhar() {
  if (jogo.fase === "inicio") {
    const marcas = TEMAS.map((t, i) => el("input", { type: "checkbox", value: i }));
    const resumo = el("p", {});
    const abrir = botao("Abrir sala", () => {
      // Na ordem da lista, um assunto de cada vez.
      const perguntas = marcas.filter((m) => m.checked)
        .flatMap((m) => TEMAS[m.value].perguntas.map((p) => ({ ...p, assunto: TEMAS[m.value].nome })));
      abrirSala({ perguntas });
    });
    const atualizar = () => {
      const n = marcas.reduce((s, m) => s + (m.checked ? TEMAS[m.value].perguntas.length : 0), 0);
      resumo.textContent = n ? `${n} perguntas selecionadas` : "Marque pelo menos um assunto";
      abrir.disabled = !n;
    };
    const lista = el("div", { className: "assuntos", onchange: atualizar },
      ...TEMAS.map((t, i) => el("label", {}, marcas[i], `${t.nome} (${t.perguntas.length})`)));
    atualizar();
    return mostrar(el("h1", {}, "Quiz de Português"), el("p", {}, "Marque os assuntos da aula:"), lista, resumo, abrir);
  }
  if (jogo.fase === "espera") {
    const endereco = new URL(`./?sala=${codigo}`, location.href).href;
    const qr = qrcode(0, "M");
    qr.addData(endereco);
    qr.make();
    const caixa = el("div", { id: "qr" });
    caixa.innerHTML = qr.createSvgTag({ cellSize: 6, margin: 0, scalable: true });
    const n = jogo.jogadores.size;
    return mostrar(
      el("h2", {}, "Aponte a câmera do celular"), caixa,
      el("p", {}, `ou acesse ${new URL("./", location.href).href} e digite o código`),
      el("div", { className: "codigo" }, codigo),
      el("p", { className: jogo.conectado ? "" : "erro" }, jogo.conectado ? `${n} na sala` : "Conectando…"),
      el("ul", { className: "nomes" }, ...ranking().map((j) => el("li", {}, j.nome))),
      botao("Começar", perguntar, { disabled: !n }));
  }
  if (jogo.fase === "pergunta") {
    return mostrar(
      el("div", { className: "barra" },
        el("span", {}, `Pergunta ${jogo.n + 1} de ${jogo.tema.perguntas.length} · sala ${codigo}`),
        el("strong", { id: "tempo" }, `${TEMPO}s`)),
      el("p", {}, pergunta().assunto),
      el("h2", {}, pergunta().p), opcoes(false),
      el("p", { id: "contagem" }, `0 de ${jogo.jogadores.size} responderam`),
      botao("Encerrar agora", encerrar));
  }
  if (jogo.fase === "resultado") {
    const ultima = jogo.n + 1 >= jogo.tema.perguntas.length;
    return mostrar(el("h2", {}, pergunta().p), opcoes(true), el("p", {}, `💡 ${pergunta().dica}`),
      lista(ranking().slice(0, 5)), botao(ultima ? "Ver pódio" : "Próxima pergunta", avancar));
  }
  mostrar(el("h1", {}, "🏆 Pódio"), lista(ranking().slice(0, 10)), botao("Jogar de novo", jogarDeNovo));
}

window.onbeforeunload = () => (jogo.fase === "inicio" ? undefined : true);
desenhar();
