// Tela do celular: mostra o que a professora transmite e envia as respostas.
let id = sessionStorage.getItem("id");
if (!id) sessionStorage.setItem("id", (id = Math.random().toString(36).slice(2, 12)));

let codigo, nome, envio, estado, minha, desenhado, ultimoSinal;

const enviar = (event, payload) => envio.httpSend(event, { id, ...payload }).catch(() => {});

function telaEntrada(erro = "") {
  const cod = el("input", { placeholder: "Código da sala", inputMode: "numeric", maxLength: 4,
    value: new URLSearchParams(location.search).get("sala") || "" });
  const apelido = el("input", { placeholder: "Seu nome", maxLength: 20, value: sessionStorage.getItem("nome") || "" });
  const form = el("form", {}, el("button", { textContent: "Entrar" }));
  form.prepend(cod, apelido);
  form.style.cssText = "display:flex;flex-direction:column;gap:14px";
  form.onsubmit = (e) => {
    e.preventDefault();
    if (cod.value.trim().length !== 4 || !apelido.value.trim()) return;
    codigo = cod.value.trim();
    nome = apelido.value.trim();
    sessionStorage.setItem("nome", nome);
    conectar();
  };
  mostrar(el("h1", {}, "Quiz de Português"), el("p", { className: "erro" }, erro), form);
}

function conectar() {
  mostrar(el("h2", {}, "Entrando na sala…"));
  envio = banco.channel(nomeRespostas(codigo));
  const sala = banco.channel(nomeSala(codigo))
    .on("broadcast", { event: "estado" }, ({ payload }) => receber(payload))
    .subscribe((status) => status === "SUBSCRIBED" && enviar("entrar", { nome }));
  ultimoSinal = Date.now();
  const vigia = setInterval(() => {
    if (!estado && Date.now() - ultimoSinal > 8000) {
      clearInterval(vigia);
      banco.removeChannel(sala);
      telaEntrada("Sala não encontrada. Confira o código.");
    }
  }, 1000);
}

function receber(novo) {
  estado = novo;
  const eu = estado.jogadores.find((j) => j.id === id);
  if (!eu) return enviar("entrar", { nome }); // ainda não registrado: tenta de novo
  if (estado.fase !== "pergunta") minha = undefined;
  else if (minha !== undefined && !estado.responderam.includes(id)) enviar("resposta", { n: estado.n, op: minha });
  desenhar(eu);
}

function responder(op) {
  minha = op;
  enviar("resposta", { n: estado.n, op });
  desenhar(estado.jogadores.find((j) => j.id === id));
}

function desenhar(eu) {
  const respondi = minha !== undefined || estado.responderam.includes(id);
  const chave = [estado.fase, estado.n, respondi].join();
  if (chave === desenhado) return; // não redesenha à toa
  desenhado = chave;
  const posicao = estado.jogadores.indexOf(eu) + 1;

  if (estado.fase === "espera") {
    return mostrar(el("h2", {}, `Você entrou, ${eu.nome}!`), el("p", {}, "Olhe para o quadro e aguarde começar."));
  }
  if (estado.fase === "pergunta") {
    if (respondi) return mostrar(el("h2", {}, "Resposta enviada ✔"), el("p", {}, "Aguarde os colegas."));
    return mostrar(el("p", {}, `Pergunta ${estado.n + 1} de ${estado.total}`),
      ...estado.opcoes.map((t, i) => el("button", { className: `opcao c${i}`, textContent: t, onclick: () => responder(i) })));
  }
  if (estado.fase === "resultado") {
    return mostrar(el("h1", {}, eu.ganhou ? "✅ Acertou!" : "❌ Não foi dessa vez"),
      el("h2", {}, `+${eu.ganhou} pontos`), el("p", {}, `Total: ${eu.pontos} · ${posicao}º lugar`));
  }
  mostrar(el("h1", {}, "Fim de jogo!"), el("h2", {}, `${posicao}º lugar`), el("p", {}, `${eu.pontos} pontos`));
}

telaEntrada();
