// A tela do projetor é quem manda: guarda jogadores, tempo, respostas e pontos.

const CHAVE_SALVA = "la-partida";
const CHAVE_CONFIG = "la-config";
const MAX_ALUNOS = 60;
const TEMPO_APOSTA = 15;
const COM_TEMPO = ["intro", "aposta", "responder", "votar"];
const COM_REACOES = ["sala", "resultado", "ranking", "podio", "premios", "fim"];
const LETRAS = "ABCD";

const J = {
  fase: "inicio",
  s: Math.floor(Math.random() * 1e6), // muda a cada etapa; respostas atrasadas são ignoradas
  codigo: null, rodadas: [], i: 0, passo: 0, entradas: 0,
  jogadores: new Map(), banidos: new Set(),
  respostas: new Map(), itens: [], erradas: [], x1: null, chefe: null, resumo: null,
  prazo: 0, duracao: 0, comecou: 0, pausadoEm: null,
  premios: [], liderAnterior: null, pagina: 0, viradaEm: 0,
  proprias: lerJSON(CACHE_PROPRIAS, []),
  config: { assuntos: [], duracao: "aula", modos: {}, ...lerJSON(CHAVE_CONFIG, {}) },
};
for (const t of Object.keys(MODOS)) J.config.modos[t] = J.config.modos[t] !== false;

const rodada = () => J.rodadas[J.i];
const desafio = (r = rodada()) => r.item || r;
const jogador = (id) => J.jogadores.get(id);
const ranking = () => [...J.jogadores.values()].sort((a, b) => b.pontos - a.pontos || a.ordem - b.ordem);

// ---------- Conexão ----------
let canalSala, canalRespostas, canalPronto = false, conectado = false;
let ultimoEnvio = 0, agendado = null;

function conectar() {
  canalSala = sb.channel(`sala-${J.codigo}`);
  canalSala.subscribe((st) => {
    canalPronto = st === "SUBSCRIBED";
    if (canalPronto) transmitir(true);
  });
  canalRespostas = sb.channel(`resp-${J.codigo}`)
    .on("broadcast", { event: "*" }, receber)
    .subscribe((st) => {
      conectado = st === "SUBSCRIBED";
      $("#conexao")?.classList.toggle("caiu", !conectado);
      if (J.fase === "sala") atualizarMural();
    });
}

// O estado vai inteiro e se repete, então quem perde a conexão se recupera sozinho.
// Envios próximos são agrupados para não estourar o limite de mensagens do plano gratuito.
function transmitir(agora = false, intervalo = 1000) {
  if (!canalPronto || J.fase === "inicio") return;
  const falta = agora ? 0 : intervalo - (Date.now() - ultimoEnvio);
  if (falta <= 0) {
    clearTimeout(agendado);
    agendado = null;
    ultimoEnvio = Date.now();
    canalSala.send({ type: "broadcast", event: "estado", payload: estadoPublico() });
  } else if (!agendado) {
    agendado = setTimeout(() => { agendado = null; transmitir(true); }, falta);
  }
}

function estadoPublico() {
  const e = {
    s: J.s, fase: J.fase, pausa: J.pausadoEm !== null,
    j: ranking().map((p, i) => [p.id, p.nome, p.avatar, p.pontos, p.ganho, i + 1, p.seq, p.dobro, p.meia, p.quase ? 1 : 0]),
    ban: [...J.banidos],
    ok: [...J.respostas.keys()],
  };
  if (["intro", "aposta", "responder", "votar", "resultado"].includes(J.fase)) e.r = rodadaPublica();
  if (COM_TEMPO.includes(J.fase)) e.resta = Math.max(0, J.prazo - (J.pausadoEm ?? Date.now()));
  if (["premios", "fim"].includes(J.fase)) e.premios = J.premios.map((p) => [p.id, p.titulo]);
  return e;
}

// O que os celulares podem saber. A resposta certa só sai depois que a rodada acaba.
function rodadaPublica() {
  const r = rodada();
  const q = desafio(r);
  const p = { i: J.i, n: J.rodadas.length, t: r.t, q: q.t, assunto: r.assunto, turbo: !!r.turbo };
  if (r.t === "chefao") Object.assign(p, { golpe: [r.k + 1, r.K], vida: [J.chefe.vida, J.chefe.max] });
  if (J.fase === "intro") return p;
  p.p = q.p;
  if (q.t === "escolha") Object.assign(p, { op: q.op, tira: r.tira });
  if (q.t === "erro" || q.t === "raiox") p.palavras = q.palavras;
  if (q.t === "monta") p.blocos = q.ordem.map((i) => [i, q.blocos[i]]);
  if (q.t === "frase") p.partes = q.partes.map((x) => x.map(semMarca));
  if (r.t === "x1") p.duelo = [J.x1.a, J.x1.b];
  if (J.fase === "votar") p.itens = J.itens.map((it) => ({ a: it.autor, texto: it.texto, x: it.removido ? 1 : 0 }));
  if (J.fase === "resultado") {
    Object.assign(p, { resposta: J.resumo.resposta, vencedor: J.resumo.vencedor, dano: J.resumo.dano, venceu: J.resumo.venceu });
    if (r.t === "frase" || r.t === "desenho") p.votos = J.itens.filter((it) => !it.removido).map((it) => [it.autor, it.votos]);
    if (r.t === "frase" || r.t === "desenho") p.anulados = J.itens.filter((it) => it.anulado).map((it) => it.autor);
    if (r.t === "frase") Object.assign(p, { erradas: J.erradas, dica: r.dica });
  }
  return p;
}

function receber({ event, payload }) {
  const id = String(payload?.id || "").slice(0, 16);
  if (!id || J.banidos.has(id)) return;
  if (event === "entrar") return entrar(id, payload);
  const p = jogador(id);
  if (!p) return;
  p.faltas = 0;
  if (event === "reacao") return reagir(p, payload.e);
  if (payload.s !== J.s || J.pausadoEm !== null) return;
  if (event === "resposta" && J.fase === "responder") responder(p, payload);
  if (event === "voto" && (J.fase === "votar" || J.fase === "aposta")) votar(p, payload.alvo);
}

// ---------- Jogadores ----------
const cartas = () => (J.rodadas.length > 14 ? 2 : 1);
const novoJogador = (id, nome, avatar) => ({
  id, nome, avatar, ordem: J.entradas++,
  pontos: 0, ganho: 0, quase: false, seq: 0, maxSeq: 0, certas: 0, respondidas: 0, msCertas: 0,
  votosFrase: 0, votosDesenho: 0, duelos: 0, x1: 0, palpites: 0,
  dobro: cartas(), meia: cartas(), posAntes: null, posMeio: null, faltas: 0,
});

function entrar(id, { nome, avatar }) {
  const atual = jogador(id);
  if (atual) {
    atual.faltas = 0;
    const novo = lerAvatar(avatar).join(".");
    if (J.fase === "sala" && atual.avatar !== novo) { atual.avatar = novo; atualizarMural(); }
    return transmitir();
  }
  const limpo = censurar(String(nome || "").replace(/\s+/g, " ").trim()).slice(0, 16);
  if (!limpo || J.jogadores.size >= MAX_ALUNOS) return;
  let unico = limpo;
  for (let n = 2; [...J.jogadores.values()].some((x) => x.nome.toLowerCase() === unico.toLowerCase()); n++) unico = `${limpo} ${n}`;
  J.jogadores.set(id, novoJogador(id, unico, lerAvatar(avatar).join(".")));
  Som.tocar("entrar");
  if (J.fase === "sala") atualizarMural();
  atualizarContagem();
  transmitir();
}

function remover(p) {
  if (!confirm(`Tirar ${p.nome} do jogo?`)) return;
  J.banidos.add(p.id);
  J.jogadores.delete(p.id);
  if (J.fase === "sala") atualizarMural();
  else desenhar();
  transmitir(true);
}

const ultimaReacao = new Map();
function reagir(p, e) {
  if (!REACOES.includes(e) || !COM_REACOES.includes(J.fase)) return;
  if (Date.now() - (ultimaReacao.get(p.id) || 0) < 2000) return;
  ultimaReacao.set(p.id, Date.now());
  voarReacao(e, p.avatar);
}

// ---------- Respostas e correção ----------
function validar(q, v) {
  const indice = (x, n) => Number.isInteger(x) && x >= 0 && x < n;
  const texto = (max) => (typeof v === "string" && v.trim() ? censurar(v.trim()).slice(0, max) : undefined);
  switch (q.t) {
    case "escolha": return indice(v, q.op.length) ? v : undefined;
    case "certo": return typeof v === "boolean" ? v : undefined;
    case "erro": return indice(v, q.palavras.length) ? v : undefined;
    case "raiox": return Array.isArray(v) && v.length && v.length <= q.palavras.length &&
      v.every((x) => indice(x, q.palavras.length)) ? [...new Set(v)] : undefined;
    case "monta": return Array.isArray(v) && v.length === q.blocos.length &&
      v.every((x) => indice(x, q.blocos.length)) && new Set(v).size === v.length ? v : undefined;
    case "digita": return texto(60);
    case "frase": return Array.isArray(v) && v.length === q.partes.length &&
      v.every((x, k) => indice(x, q.partes[k].length)) ? v : undefined;
    case "desenho": return desenhoValido(v) ? v : undefined;
  }
}

function corrigir(q, v) {
  switch (q.t) {
    case "raiox": {
      const erros = v.filter((x) => !q.certas.includes(x)).length + q.certas.filter((x) => !v.includes(x)).length;
      return { certo: erros === 0, quase: erros === 1 };
    }
    case "monta": return { certo: v.map((i) => q.blocos[i]).join("|") === q.blocos.join("|") };
    case "digita": return { certo: q.respostas.map(normalizar).includes(normalizar(v)) };
    default: return { certo: v === q.certa };
  }
}

function textoResposta(q) {
  switch (q.t) {
    case "escolha": return q.op[q.certa];
    case "certo": return q.certa ? "Verdade" : "Caô";
    case "erro": return `${q.palavras[q.certa]} → ${q.correcao}`;
    case "raiox": return q.certas.map((i, k) => (k && i !== q.certas[k - 1] + 1 ? "+ " : "") + q.palavras[i]).join(" ");
    case "monta": return q.blocos.join(" ");
    case "digita": return q.respostas[0];
  }
}

function responder(p, { v, dobro, meia }) {
  const r = rodada();
  const q = desafio(r);
  if (J.respostas.has(p.id)) return;
  if (r.t === "x1" && p.id !== J.x1.a && p.id !== J.x1.b) return;
  const valor = validar(q, v);
  if (valor === undefined) return;
  const valeCarta = !["x1", "frase", "desenho"].includes(r.t);
  J.respostas.set(p.id, {
    v: valor, ms: Date.now() - J.comecou,
    dobro: valeCarta && !!dobro && p.dobro > 0,
    meia: valeCarta && !!meia && p.meia > 0 && q.t === "escolha",
  });
  chegou(p);
  if (r.t === "x1" ? J.respostas.size >= 2 : todosResponderam()) encerrarResposta();
  else transmitir(false, 2500);
}

const votantes = () => (J.fase === "aposta" ? J.jogadores.size - 2 : J.jogadores.size);

// Não espera por quem está há duas rodadas sem responder (celular sem bateria, saiu da sala…).
const todosResponderam = (menos = []) => [...J.jogadores.values()].every((p) => p.faltas >= 2 || menos.includes(p.id) || J.respostas.has(p.id));

function votar(p, alvo) {
  if (J.respostas.has(p.id)) return;
  if (J.fase === "aposta") {
    if (p.id === J.x1.a || p.id === J.x1.b || (alvo !== J.x1.a && alvo !== J.x1.b)) return;
  } else {
    const item = Number.isInteger(alvo) && J.itens[alvo];
    if (!item || item.removido || item.autor === p.id) return;
  }
  J.respostas.set(p.id, { v: alvo });
  chegou(p);
  if (todosResponderam(J.fase === "aposta" ? [J.x1.a, J.x1.b] : [])) fimDoTempo();
  else transmitir(false, 2500);
}

function pontuar() {
  const r = rodada();
  const q = desafio(r);
  let rapido = null;
  for (const p of J.jogadores.values()) {
    const resp = J.respostas.get(p.id);
    if (!resp) { p.seq = 0; continue; }
    const { certo, quase } = corrigir(q, resp.v);
    resp.certo = certo;
    if (resp.dobro) p.dobro--;
    if (resp.meia) p.meia--;
    p.respondidas++;
    if (certo) {
      const base = q.t === "certo" ? 400 : 500;
      const rapidez = limitar(1 - resp.ms / J.duracao, 0, 1);
      p.seq++;
      p.maxSeq = Math.max(p.maxSeq, p.seq);
      p.certas++;
      p.msCertas += resp.ms;
      p.ganho = base + Math.round(base * rapidez) + Math.min(500, 100 * (p.seq - 1));
      if (!rapido || resp.ms < rapido[1]) rapido = [p.id, resp.ms];
    } else {
      p.seq = 0;
      p.quase = !!quase;
      p.ganho = quase ? 250 : 0;
    }
    p.ganho *= (resp.dobro ? 2 : 1) * (r.turbo ? 2 : 1);
    p.pontos += p.ganho;
  }
  J.resumo = { resposta: textoResposta(q), rapido };
}

function golpear() {
  const dano = [...J.respostas.values()].filter((x) => x.certo).length;
  J.chefe.vida = Math.max(0, J.chefe.vida - dano);
  J.resumo.dano = dano;
  J.resumo.venceu = J.chefe.vida === 0;
  if (J.resumo.venceu) for (const p of J.jogadores.values()) { p.ganho += 500; p.pontos += 500; }
}

function resolverX1() {
  const q = desafio();
  const { a, b, apostas } = J.x1;
  const [ra, rb] = [J.respostas.get(a), J.respostas.get(b)];
  const [okA, okB] = [ra, rb].map((x) => !!x && corrigir(q, x.v).certo);
  const vencedor = okA && okB ? (ra.ms <= rb.ms ? a : b) : okA ? a : okB ? b : null;
  for (const p of J.jogadores.values()) {
    if (p.id === a || p.id === b) {
      p.duelos++;
      if (p.id === vencedor) p.x1++;
      p.ganho = p.id === vencedor ? 800 : J.respostas.has(p.id) ? 200 : 0;
    } else {
      const aposta = apostas.get(p.id)?.v;
      if (aposta && aposta === vencedor) p.palpites++;
      p.ganho = aposta ? (aposta === vencedor ? 300 : 50) : 0;
    }
    p.pontos += p.ganho;
  }
  J.resumo = { resposta: textoResposta(q), vencedor };
}

function apurarVotos() {
  const r = rodada();
  const votando = J.fase === "votar";
  const validos = J.itens.filter((it) => !it.removido);
  validos.forEach((it) => (it.votos = 0));
  if (votando) for (const { v } of J.respostas.values()) if (J.itens[v] && !J.itens[v].removido) J.itens[v].votos++;
  const topo = Math.max(0, ...validos.map((it) => it.votos));
  for (const p of J.jogadores.values()) {
    const meu = validos.find((it) => it.autor === p.id);
    p.ganho = 0;
    if (meu) {
      meu.pontos = 200 + 150 * meu.votos + (topo && meu.votos === topo ? 300 : 0);
      p.ganho = meu.pontos;
      if (r.t === "frase") p.votosFrase += meu.votos;
      else p.votosDesenho += meu.votos;
    }
    if (votando && J.respostas.has(p.id)) p.ganho += 50;
    p.pontos += p.ganho;
  }
  J.resumo = { resposta: "", topo };
  mostrarResultado();
}

// ---------- Andamento ----------
function irPara(fase, segundos) {
  J.fase = fase;
  J.faseEm = Date.now();
  J.s++;
  J.pausadoEm = null;
  if (segundos) {
    J.duracao = segundos * 1000;
    J.comecou = Date.now();
    J.prazo = J.comecou + J.duracao;
  }
  desenhar();
  transmitir(true);
  salvar();
  scrollTo(0, 0);
}

function comecar() {
  J.i = 0;
  apresentar();
}

// Anuncia o modo antes de cada rodada.
function apresentar() {
  const r = rodada();
  J.respostas.clear();
  if (r.t === "chefao") {
    J.chefe ||= { max: Math.max(1, Math.ceil(J.jogadores.size * r.K * 0.55)) };
    J.chefe.vida ??= J.chefe.max;
    if (r.k > 0) return abrirRodada();
  }
  Som.musica(null);
  Som.tocar(r.turbo ? "surpresa" : "comecar");
  irPara("intro", r.turbo ? 8 : 6);
}

function abrirRodada() {
  const r = rodada();
  J.respostas.clear();
  const jaTemPontos = [...J.jogadores.values()].some((p) => p.pontos > 0);
  ranking().forEach((p, i) => Object.assign(p, { posAntes: jaTemPontos ? i + 1 : null, ganho: 0, quase: false }));
  if (r.t === "x1") {
    if (J.jogadores.size < 2) return proxima();
    const [a, b] = embaralhar([...J.jogadores.values()]).sort((x, y) => x.duelos - y.duelos);
    J.x1 = { a: a.id, b: b.id, apostas: new Map() };
    Som.tocar("tambor");
    if (J.jogadores.size > 2) return irPara("aposta", TEMPO_APOSTA);
  }
  abrirResposta();
}

function abrirResposta() {
  const r = rodada();
  const q = desafio(r);
  J.respostas.clear();
  if (q.t === "escolha" && q.op.length > 2) {
    r.tira = embaralhar(q.op.map((_, i) => i).filter((i) => i !== q.certa)).slice(0, 2);
  }
  Som.musica(r.t === "chefao" ? "chefe" : "acao");
  irPara("responder", MODOS[r.t].tempo);
}

function encerrarResposta() {
  if (J.fase !== "responder") return;
  const r = rodada();
  if (r.t !== "x1") for (const p of J.jogadores.values()) if (!J.respostas.has(p.id)) p.faltas++;
  if (r.t === "frase" || r.t === "desenho") {
    const campo = r.t === "frase" ? "texto" : "desenho";
    const envios = [...J.respostas];
    // Frase que não atende ao pedido não entra na votação nem pontua.
    const vale = ([, { v }]) => r.t !== "frase" || v.every((i, k) => valeBloco(r.partes[k][i]));
    J.erradas = envios.filter((x) => !vale(x)).map(([autor]) => autor);
    J.itens = embaralhar(envios.filter(vale).map(([autor, { v }]) =>
      ({ autor, [campo]: r.t === "frase" ? montarFrase(r.partes, v) : v, votos: 0 })));
    if (J.itens.length < 2 || J.jogadores.size < 2) return apurarVotos();
    J.respostas.clear();
    Som.musica("sala");
    J.pagina = 0;
    J.viradaEm = Date.now();
    return irPara("votar", (r.t === "desenho" ? 45 : 30) + Math.max(0, J.itens.length - POR_PAGINA[r.t]));
  }
  if (r.t === "x1") resolverX1();
  else pontuar();
  if (r.t === "chefao") golpear();
  mostrarResultado();
}

function mostrarResultado() {
  const r = rodada();
  J.pagina = 0;
  Som.musica(null);
  Som.tocar(r.t === "chefao" ? "golpe" : "certo");
  irPara("resultado");
  if (r.t === "chefao" && J.resumo.venceu) setTimeout(() => { Som.tocar("explosao"); confete(); }, 900);
  else if (r.t === "chefao" && r.k === r.K - 1) setTimeout(() => Som.tocar("fugiu"), 900);
  if (["frase", "desenho", "x1"].includes(r.t)) confete(2500);
}

function fimDoTempo() {
  if (J.fase === "intro") return abrirRodada();
  if (J.fase === "aposta") {
    J.x1.apostas = new Map(J.respostas);
    return abrirResposta();
  }
  if (J.fase === "responder") return encerrarResposta();
  if (J.fase === "votar") return apurarVotos();
}

const mostrarRanking = () => { Som.tocar("comecar"); irPara("ranking"); };

function proxima() {
  const chefeCaiu = rodada()?.t === "chefao" && J.resumo?.venceu;
  if (chefeCaiu || J.i + 1 >= J.rodadas.length) return finalizar();
  J.i++;
  J.resumo = null;
  if (J.i === Math.floor(J.rodadas.length / 2)) ranking().forEach((p, i) => (p.posMeio = i + 1));
  apresentar();
}

function pular() {
  if (confirm("Pular esta rodada? Ela não vai valer pontos.")) {
    if (J.fase !== "resultado" && J.fase !== "ranking") J.resumo = null;
    proxima();
  }
}

function pausar() {
  if (J.pausadoEm === null) {
    J.pausadoEm = Date.now();
    Som.musica(null);
  } else {
    const parado = Date.now() - J.pausadoEm;
    J.prazo += parado;
    J.comecou += parado;
    J.pausadoEm = null;
    if (J.fase === "responder") Som.musica(rodada().t === "chefao" ? "chefe" : "acao");
  }
  $(".controles").replaceWith(controles());
  transmitir(true);
}

function maisTempo() {
  J.prazo += 15000;
  J.duracao += 15000;
  transmitir(true);
}

// Dá um instante para os celulares enviarem o que estiver pela metade.
function encerrar() {
  if (J.fase === "intro") return abrirRodada();
  if (J.pausadoEm !== null) pausar();
  J.prazo = Math.min(J.prazo, Date.now() + 1500);
  transmitir(true);
}

function finalizar() {
  J.premios = calcularPremios();
  J.passo = 0;
  for (const p of J.jogadores.values()) Object.assign(p, { ganho: 0, posAntes: null });
  localStorage.removeItem(CHAVE_SALVA);
  Som.musica(null);
  Som.tocar("tambor");
  irPara("podio");
}

// Prêmios para reconhecer mais gente além do pódio.
function calcularPremios() {
  const lista = ranking();
  const posicao = new Map(lista.map((p, i) => [p.id, i + 1]));
  const noPodio = new Set(lista.slice(0, 3).map((p) => p.id));
  const usados = new Set();
  const subida = (p) => (p.posMeio ? p.posMeio - posicao.get(p.id) : 0);
  const candidatos = [
    ["⚡ Dedo mais rápido", (p) => p.certas >= 3 && 1e6 - p.msCertas / p.certas, (p) => `${(p.msCertas / p.certas / 1000).toFixed(1).replace(".", ",")} s por acerto`],
    ["🔥 Em chamas", (p) => p.maxSeq >= 3 && p.maxSeq, (p) => `${p.maxSeq} acertos seguidos`],
    ["🎨 Artista da turma", (p) => p.votosDesenho, (p) => `${plural(p.votosDesenho, "voto", "votos")} nos desenhos`],
    ["✨ Poeta da turma", (p) => p.votosFrase, (p) => `${plural(p.votosFrase, "voto", "votos")} nas frases`],
    ["⚔️ Lenda do X1", (p) => p.x1, (p) => plural(p.x1, "duelo vencido", "duelos vencidos")],
    ["🚀 Foguete", (p) => subida(p) >= 2 && subida(p), (p) => `subiu ${subida(p)} posições`],
    ["🔮 Palpite certeiro", (p) => p.palpites, (p) => `acertou ${plural(p.palpites, "aposta", "apostas")}`],
    ["🎯 Mira certeira", (p) => p.respondidas >= 5 && p.certas / p.respondidas, (p) => `${Math.round((100 * p.certas) / p.respondidas)}% de acertos`],
  ];
  const premios = [];
  for (const [titulo, valor, detalhe] of candidatos) {
    const aptos = lista.filter((p) => valor(p) && !usados.has(p.id)).sort((a, b) => valor(b) - valor(a));
    const p = aptos.find((x) => !noPodio.has(x.id)) || aptos[0];
    if (!p) continue;
    usados.add(p.id);
    premios.push({ id: p.id, titulo, detalhe: detalhe(p) });
  }
  return premios;
}

function revelarPodio() {
  J.passo++;
  Som.tocar(J.passo >= Math.min(3, J.jogadores.size) ? "fanfarra" : "certo");
  if (J.passo >= Math.min(3, J.jogadores.size)) confete(7000);
  desenhar();
}

function jogarDeNovo() {
  const banco = montarBanco(J.proprias);
  J.rodadas = montarRoteiro(banco, J.config.assuntos.filter((a) => banco.has(a)), J.config.duracao, J.config.modos);
  Object.assign(J, { i: 0, chefe: null, resumo: null, premios: [], liderAnterior: null });
  for (const p of J.jogadores.values()) Object.assign(p, novoJogador(p.id, p.nome, p.avatar), { ordem: p.ordem });
  Som.musica("sala");
  irPara("sala");
}

function novaPartida() {
  J.fase = "inicio";
  localStorage.removeItem(CHAVE_SALVA);
  location.reload();
}

// ---------- Salvar e continuar (se a página for recarregada) ----------
function salvar() {
  if (!["sala", "intro", "resultado", "ranking"].includes(J.fase)) return;
  localStorage.setItem(CHAVE_SALVA, JSON.stringify({
    em: Date.now(), codigo: J.codigo, rodadas: J.rodadas, i: J.i, fase: J.fase, chefe: J.chefe,
    venceu: !!J.resumo?.venceu, liderAnterior: J.liderAnterior,
    jogadores: [...J.jogadores.values()], banidos: [...J.banidos],
  }));
}

function continuar(salva) {
  Som.ligar();
  const { codigo, rodadas, i, chefe, liderAnterior } = salva;
  Object.assign(J, { codigo, rodadas, i, chefe, liderAnterior, banidos: new Set(salva.banidos) });
  J.jogadores = new Map(salva.jogadores.map((p) => [p.id, p]));
  J.entradas = 1 + Math.max(0, ...salva.jogadores.map((p) => p.ordem));
  conectar();
  telaAcesa();
  if (salva.fase === "sala") return irPara("sala");
  if (salva.fase === "intro") return apresentar();
  J.resumo = { venceu: salva.venceu }; // a rodada salva já valeu pontos
  proxima();
}

// ---------- Pedaços de tela ----------
function cabecalho() {
  const r = rodada();
  return el("header", { class: "topo" },
    el("div", { class: "selo" }, `${MODOS[r.t].icone} ${MODOS[r.t].nome}`, r.turbo && el("em", {}, "×2")),
    el("div", { class: "progresso" }, el("b", {}, `Rodada ${J.i + 1} de ${J.rodadas.length}`), el("span", {}, r.assunto)),
    el("div", { class: "codigo-mini" }, "sala ", el("b", {}, J.codigo)));
}

function controles() {
  const comTempo = COM_TEMPO.includes(J.fase);
  const controle = (texto, titulo, acao) => el("button", {
    type: "button", title: titulo, onclick: (e) => { e.currentTarget.blur(); acao(e); },
  }, texto);
  return el("nav", { class: "controles" },
    J.codigo && el("span", { id: "conexao", class: `conexao ${conectado ? "" : "caiu"}`, title: "Conexão com os celulares" }),
    controle(Som.mudo ? "🔇" : "🔊", "Som", () => { Som.alternarMudo(); $(".controles").replaceWith(controles()); }),
    comTempo && controle(J.pausadoEm === null ? "⏸" : "▶ Continuar", "Pausar", pausar),
    comTempo && J.fase !== "intro" && controle("+15 s", "Mais tempo", maisTempo),
    comTempo && J.fase !== "intro" && controle("⏹ Encerrar", "Encerrar agora", encerrar),
    comTempo && controle("⏭ Pular", "Pular rodada", pular),
    controle("⛶", "Tela cheia", () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.())));
}

const barraTempo = () => el("div", { class: "tempo" },
  el("div", { class: "barra" }, el("i", {}, el("span", {}, "✏️"))), el("b", {}, Math.ceil(J.duracao / 1000)));

const fila = (ids, classe = "") => el("div", { class: "fila" }, ids.map((id) => bicho(jogador(id)?.avatar, classe)));

const quemRespondeu = () => el("div", { class: "quem" },
  el("p", { id: "contagem" }), el("div", { id: "fila", class: "fila" }, [...J.respostas.keys()].map((id) => bicho(jogador(id)?.avatar))));

function atualizarContagem() {
  const c = $("#contagem");
  if (!c) return;
  const total = J.fase === "responder" ? (rodada().t === "x1" ? 2 : J.jogadores.size) : votantes();
  const verbo = { votar: "votaram", aposta: "apostaram" }[J.fase] || "responderam";
  c.textContent = `${J.respostas.size} de ${total} ${verbo}`;
}

function chegou(p) {
  $("#fila")?.append(bicho(p.avatar, "pop"));
  atualizarContagem();
  Som.tocar("resposta");
  ajustar(false);
}

const enunciado = (texto, sobre) => el("div", { class: "cartao enunciado" },
  sobre && el("small", {}, sobre), el("h2", { class: texto.length > 80 ? "longo" : "" }, texto));

const alternativas = (q, extra = () => null, classe = () => "") => el("div", { class: "opcoes" }, q.op.map((texto, i) =>
  el("div", { class: `opcao c${i} ${classe(i)}` }, el("span", { class: "letra" }, LETRAS[i]), el("span", { class: "texto" }, texto), extra(i))));

const veredito = (extra = () => null, classe = () => "") => el("div", { class: "opcoes" },
  [[true, "✅ Verdade", "c3"], [false, "🧢 Caô", "c0"]].map(([v, texto, cor]) =>
    el("div", { class: `opcao ${cor} ${classe(v)}` }, el("span", { class: "texto" }, texto), extra(v))));

const fichas = (palavras, classe = () => "", extra = () => null) => el("p", { class: "fichas" },
  palavras.map((p, i) => el("span", { class: `ficha ${classe(i)}` }, p, extra(i))));

const porque = (dica) => dica && el("div", { class: "porque" }, el("b", {}, "💡 Por quê? "), dica);

function versus(vencedor, apostas) {
  const lado = (id) => {
    const p = jogador(id);
    const situacao = vencedor ? (vencedor === id ? "venceu" : "perdeu") : "";
    const torcida = apostas && [...apostas].filter(([, x]) => x.v === id).map(([quem]) => quem);
    return el("div", { class: `duelista ${situacao}` },
      vencedor === id && el("div", { class: "coroa" }, "👑"), bicho(p?.avatar, "grande"), el("b", {}, p?.nome || "—"),
      torcida?.length > 0 && el("div", { class: "torcida" }, el("small", {}, "torcida"), fila(torcida)));
  };
  return el("div", { class: "versus" }, lado(J.x1.a), el("span", { class: "x" }, "X"), lado(J.x1.b));
}

function chefeVisual(extra) {
  const { vida, max } = J.chefe;
  return el("div", { class: "chefe" },
    el("div", { class: "vida" }, el("i", { style: `width:${(100 * vida) / max}%` }), el("span", {}, `Vida do Borrão: ${vida}/${max}`)),
    el("div", { class: "borrao", svg: borraoSVG(vida === 0) }),
    extra);
}

// Turma grande: a galeria é dividida em páginas, para todo trabalho ficar legível.
const POR_PAGINA = { frase: 9, desenho: 8 };
const paginas = (r) => Math.max(1, Math.ceil(J.itens.filter((it) => !it.removido).length / POR_PAGINA[r.t]));

function galeria(r, revelar) {
  const cartoes = J.itens.map((it, k) => ({ it, k })).filter((x) => !x.it.removido);
  if (revelar) cartoes.sort((a, b) => b.it.votos - a.it.votos);
  if (!cartoes.length) return el("p", { class: "grande-texto" }, J.itens.length ? "Nada valeu desta vez. 😅" : r.t === "frase" && J.erradas.length ? "Nenhuma frase atendeu ao pedido. 😅" : "Ninguém enviou desta vez. 😅");
  const total = paginas(r);
  J.pagina = limitar(J.pagina, 0, total - 1);
  const nesta = cartoes.slice(J.pagina * POR_PAGINA[r.t], (J.pagina + 1) * POR_PAGINA[r.t]);
  const virar = (passo) => () => {
    J.viradaEm = Date.now();
    virarPagina(r, revelar, passo);
  };
  return el("div", { class: "mostra" },
    el("div", { class: `galeria ${r.t} ${nesta.length > 4 ? "cheia" : ""}` }, nesta.map(({ it, k }) => {
      const autor = revelar && it.votos > 0 && jogador(it.autor);
      return el("figure", { class: `cartao ${revelar && it.votos && it.votos === J.resumo.topo ? "campeao" : ""}` },
        el("b", { class: "num" }, k + 1),
        r.t === "desenho" && el("button", { type: "button", class: "tirar", title: revelar ? "Anular (tira os pontos)" : "Remover (não aparece mais)", onclick: () => tirarItem(k) }, "✖"),
        r.t === "frase" ? el("p", {}, it.texto) : el("div", { class: "desenho", svg: desenhoSVG(it.desenho) }),
        revelar && it.votos > 0 && el("figcaption", {}, el("strong", {}, `★ ${it.votos}`),
          autor && el("span", { class: "autor" }, bicho(autor.avatar), autor.nome)));
    })),
    total > 1 && el("div", { class: "paginas" },
      el("button", { type: "button", onclick: virar(-1) }, "◀"),
      el("span", {}, `Página ${J.pagina + 1} de ${total}`),
      el("button", { type: "button", onclick: virar(1) }, "▶")));
}

function virarPagina(r, revelar, passo) {
  const total = paginas(r);
  J.pagina = (J.pagina + passo + total) % total;
  $(".mostra")?.replaceWith(galeria(r, revelar));
  ajustar();
}

// Na votação, só tira da disputa. No resultado, também desfaz os pontos que o trabalho rendeu.
function tirarItem(k) {
  const item = J.itens[k];
  if (J.fase === "resultado") {
    const nome = rodada().t === "frase" ? "esta frase" : "este desenho";
    if (!confirm(`Anular ${nome}? Quem enviou perde os pontos.`)) return;
    const p = jogador(item.autor);
    if (p) {
      p.pontos -= item.pontos;
      p.ganho -= item.pontos;
      p[rodada().t === "frase" ? "votosFrase" : "votosDesenho"] -= item.votos;
    }
    item.removido = item.anulado = true;
    salvar();
  } else {
    item.removido = true;
    for (const [id, { v }] of J.respostas) if (v === k) J.respostas.delete(id);
  }
  desenhar();
  transmitir(true);
}

// ---------- Telas ----------
function telaInicio() {
  fundo("#4c1d95");
  const banco = montarBanco(J.proprias);
  const { modos } = J.config;
  const marcados = new Set(J.config.assuntos.filter((a) => banco.has(a)));
  const selecionados = () => [...banco.keys()].filter((a) => marcados.has(a));
  const salva = lerJSON(CHAVE_SALVA, null);
  // Partida salva antes das frases em blocos não dá para continuar.
  const recente = salva?.jogadores?.length && Date.now() - salva.em < 6 * 3600e3 &&
    salva.rodadas.every((r) => r.t !== "frase" || r.partes);

  const resumo = el("p", { class: "resumo" });
  const abrir = botao("Abrir sala 🚀", () => abrirSala(banco, selecionados()), { class: "botao grande", "data-principal": "" });
  const atualizar = () => {
    J.config.assuntos = selecionados();
    localStorage.setItem(CHAVE_CONFIG, JSON.stringify(J.config));
    const roteiro = marcados.size ? montarRoteiro(banco, selecionados(), J.config.duracao, modos) : [];
    const suas = roteiro.filter((r) => r.propria).length;
    abrir.disabled = !roteiro.length;
    resumo.textContent = roteiro.length
      ? `${marcados.size} assunto(s) · ${roteiro.length} rodadas · uns ${estimarMinutos(roteiro)} minutos${suas ? ` · ⭐ ${suas} pergunta(s) sua(s)` : ""}`
      : "Marque pelo menos um assunto.";
  };

  const grade = el("div", { class: "assuntos" }, [...banco].map(([assunto, itens]) => {
    const suas = itens.filter((i) => i.propria).length;
    const caixa = el("input", { type: "checkbox", checked: marcados.has(assunto), onchange: () => {
      if (caixa.checked) marcados.add(assunto);
      else marcados.delete(assunto);
      atualizar();
    } });
    return el("label", { class: "assunto" }, caixa,
      el("span", {}, assunto, el("small", {}, `${itens.length} desafios${suas ? ` · ⭐ ${suas} seus` : ""}`)));
  }));
  const duracoes = el("div", { class: "pilulas" }, Object.entries(DURACOES).map(([k, d]) => el("label", { class: "pilula" },
    el("input", { type: "radio", name: "duracao", checked: J.config.duracao === k, onchange: () => { J.config.duracao = k; atualizar(); } }),
    el("span", {}, d.nome))));
  const escolhaModos = el("div", { class: "pilulas" }, Object.entries(MODOS).map(([k, m]) => el("label", { class: "pilula" },
    el("input", { type: "checkbox", checked: modos[k], onchange: (e) => { modos[k] = e.target.checked; atualizar(); } }),
    el("span", {}, `${m.icone} ${m.nome}`))));

  mostrar(el("div", { class: "inicio" },
    recorte("Língua Afiada", "logo"),
    el("p", { class: "grande-texto" }, "O jogo de português em que a turma inteira joga até o final."),
    el("div", { class: "linha" }, el("a", { class: "botao claro", href: "editor.html" }, "✏️ Minhas perguntas"),
      botao("Sair", sairDaConta, { class: "botao claro" })),
    recente && el("div", { class: "cartao aviso" },
      el("p", {}, `Há uma partida em andamento: sala ${salva.codigo}, rodada ${salva.i + 1} de ${salva.rodadas.length}.`),
      el("div", { class: "linha" }, botao("Continuar partida", () => continuar(salva)),
        botao("Descartar", () => { localStorage.removeItem(CHAVE_SALVA); telaInicio(); }, { class: "botao claro" }))),
    el("h2", {}, "1. Qual é o assunto da aula?"), grade,
    el("h2", {}, "2. Quanto tempo?"), duracoes,
    el("details", {}, el("summary", {}, "Escolher os tipos de rodada"), escolhaModos),
    el("footer", { class: "abrir" }, resumo, abrir)));
  atualizar();
}

function abrirSala(banco, assuntos) {
  Som.ligar();
  J.codigo = String(Math.floor(1000 + Math.random() * 9000));
  J.rodadas = montarRoteiro(banco, assuntos, J.config.duracao, J.config.modos);
  J.i = 0;
  conectar();
  irPara("sala");
  Som.musica("sala");
  telaAcesa();
}

function telaSala() {
  fundo("#4c1d95");
  const base = new URL("./", location.href);
  const url = new URL(base);
  url.searchParams.set("sala", J.codigo);
  const qr = qrcode(0, "M");
  qr.addData(url.href);
  qr.make();
  mostrar(
    el("div", { class: "sala" },
      el("section", { class: "cartao convite" },
        el("h2", {}, "Aponte a câmera 📱"),
        el("div", { class: "qr", svg: qr.createSvgTag({ cellSize: 6, margin: 0, scalable: true }) }),
        el("p", {}, "ou entre em ", el("b", {}, base.host + base.pathname.replace(/\/$/, ""))),
        el("div", { class: "codigo" }, J.codigo)),
      el("section", { class: "turma" },
        recorte("Língua Afiada"),
        el("h2", { id: "quantos" }),
        el("div", { id: "mural", class: "mural" }),
        botao("Começar! 🎬", comecar, { class: "botao grande", id: "comecar", "data-principal": "" }),
        el("p", { class: "miudo" }, `${J.rodadas.length} rodadas · toque em um nome para tirar da sala`))),
    controles());
  atualizarMural();
}

function atualizarMural() {
  const mural = $("#mural");
  if (!mural) return;
  const antes = new Set($$("[data-id]", mural).map((e) => e.dataset.id));
  mural.replaceChildren(...[...J.jogadores.values()].map((p) =>
    el("button", { type: "button", class: `cracha ${antes.has(p.id) ? "" : "novo"}`, "data-id": p.id, onclick: () => remover(p) },
      bicho(p.avatar), el("span", {}, p.nome))));
  $("#quantos").textContent = !conectado ? "Conectando…" : J.jogadores.size ? `${J.jogadores.size} na sala` : "Esperando a turma entrar…";
  $("#comecar").disabled = !J.jogadores.size;
  marcarTurma();
  ajustar();
}

function telaIntro() {
  const r = rodada();
  const m = MODOS[r.t];
  fundo(m.cor);
  mostrar(cabecalho(),
    el("div", { class: "palco intro" },
      r.turbo && el("div", { class: "turbo" }, "⚡ RODADA SURPRESA: PONTOS EM DOBRO ⚡"),
      el("div", { class: "icone" }, m.icone),
      recorte(m.nome),
      el("p", { class: "grande-texto" }, m.regra),
      el("p", { class: "etiqueta" }, r.assunto),
      botao("Já! ▶", abrirRodada, { class: "botao grande", "data-principal": "" })),
    controles());
}

function telaAposta() {
  fundo(MODOS.x1.cor);
  mostrar(cabecalho(),
    el("div", { class: "palco" }, recorte("X1"), versus(),
      el("p", { class: "grande-texto" }, "Quem vai ganhar? Aposte pelo celular!"), quemRespondeu()),
    barraTempo(), controles());
  atualizarContagem();
}

function quadro(q) {
  switch (q.t) {
    case "escolha": return [enunciado(q.p), alternativas(q)];
    case "certo": return [enunciado(q.p, "É verdade ou é caô?"), veredito()];
    case "erro": return [enunciado(q.p, "Toque na palavra errada pelo celular"), el("div", { class: "cartao frase-grande" }, fichas(q.palavras))];
    case "raiox": return [enunciado(q.p, "Raio-X: toque nas palavras pelo celular"), el("div", { class: "cartao frase-grande" }, fichas(q.palavras))];
    case "monta": return [enunciado(q.p, "Monte a frase pelo celular"), el("div", { class: "blocos" }, q.ordem.map((i) => el("span", { class: "ficha" }, q.blocos[i])))];
    case "digita": return [enunciado(q.p, "Digite a resposta no celular")];
    case "frase": return [enunciado(q.p, "Monte no celular. Depois a turma vota!")];
    case "desenho": return [enunciado(q.p, "Desenhe no celular, sem escrever nenhuma palavra!")];
  }
}

function telaResponder() {
  const r = rodada();
  const q = desafio(r);
  fundo(MODOS[r.t].cor);
  let corpo;
  if (r.t === "x1") corpo = [versus(), enunciado(q.p), alternativas(q)];
  else if (r.t === "chefao") {
    corpo = el("div", { class: "arena" }, chefeVisual(),
      el("div", { class: "golpe" }, enunciado(q.p, `Golpe ${r.k + 1} de ${r.K}`), q.t === "escolha" ? alternativas(q) : veredito()));
  } else corpo = quadro(q);
  mostrar(cabecalho(), el("div", { class: "palco" }, corpo, quemRespondeu()), barraTempo(), controles());
  atualizarContagem();
}

function telaVotar() {
  const r = rodada();
  fundo(MODOS[r.t].cor);
  mostrar(cabecalho(),
    el("div", { class: "palco" },
      enunciado(r.p, r.t === "frase" ? "Vote na melhor frase pelo celular!" : "Vote no melhor desenho pelo celular!"),
      galeria(r), quemRespondeu()),
    barraTempo(), controles());
  atualizarContagem();
}

const quemAcertou = (ids) => el("div", { class: "acertaram" },
  el("p", {}, ids.length ? `${ids.length} ${ids.length === 1 ? "pessoa acertou" : "pessoas acertaram"}!` : "Ninguém acertou essa… ainda!"),
  fila(ids));

function revelacao(q) {
  const marcaram = (v) => [...J.respostas].filter(([, x]) => x.v === v).map(([id]) => id);
  const contagem = (v) => [el("b", { class: "votos" }, marcaram(v).length), fila(marcaram(v))];
  const acertaram = [...J.respostas].filter(([, x]) => x.certo).map(([id]) => id);
  switch (q.t) {
    case "escolha": return [enunciado(q.p), alternativas(q, contagem, (i) => (i === q.certa ? "certa" : "apagada"))];
    case "certo": return [enunciado(q.p), veredito(contagem, (v) => (v === q.certa ? "certa" : "apagada"))];
    case "erro": return [
      el("div", { class: "cartao frase-grande" }, fichas(q.palavras, (i) => (i === q.certa ? "errada" : ""))),
      el("div", { class: "correcao" }, "✔ ", q.correcao), quemAcertou(acertaram)];
    case "raiox": {
      const toques = q.palavras.map((_, i) => [...J.respostas.values()].filter((x) => x.v.includes(i)).length);
      return [enunciado(q.p), el("div", { class: "cartao frase-grande" },
        fichas(q.palavras, (i) => (q.certas.includes(i) ? "certa" : ""), (i) => toques[i] > 0 && el("sub", {}, toques[i]))),
      quemAcertou(acertaram)];
    }
    case "monta": return [enunciado(q.p), el("div", { class: "blocos" }, q.blocos.map((b) => el("span", { class: "ficha certa" }, b))), quemAcertou(acertaram)];
    case "digita": {
      const erradas = new Map([...J.respostas.values()].filter((x) => !x.certo).map((x) => [normalizar(x.v), x.v]));
      return [enunciado(q.p), el("div", { class: "correcao" }, "✔ ", q.respostas[0]), quemAcertou(acertaram),
        erradas.size > 0 && el("div", { class: "perolas" }, el("small", {}, "Pérolas da rodada, sem nomes (toque para esconder)"),
          [...erradas.values()].slice(0, 10).map((t) => el("button", { type: "button", class: "ficha", onclick: (e) => e.currentTarget.remove() }, t)))];
    }
  }
}

function resultadoX1(q) {
  const { vencedor } = J.resumo;
  return [
    versus(vencedor, J.x1.apostas),
    el("p", { class: "grande-texto" }, vencedor ? `${jogador(vencedor)?.nome} venceu o duelo!` : "Ninguém acertou: duelo empatado!"),
    enunciado(q.p), el("div", { class: "correcao" }, "✔ ", J.resumo.resposta), porque(q.dica),
  ];
}

function resultadoChefe(r, q) {
  const { dano, venceu } = J.resumo;
  const acabou = venceu || r.k === r.K - 1;
  const visual = chefeVisual(el("div", { class: "dano" }, dano ? `−${dano}` : "Errou!"));
  const barra = $(".vida i", visual);
  barra.style.width = `${(100 * Math.min(J.chefe.max, J.chefe.vida + dano)) / J.chefe.max}%`;
  setTimeout(() => (barra.style.width = `${(100 * J.chefe.vida) / J.chefe.max}%`), 500);
  return el("div", { class: `arena ${dano ? "atingido" : ""}` }, visual,
    el("div", { class: "golpe" },
      acabou && el("div", { class: "desfecho" }, recorte(venceu ? "Vitória!" : "Ele fugiu!"),
        el("p", {}, venceu ? "A turma derrotou o Borrão! +500 pontos para todo mundo." : "O Borrão escapou rindo… A revanche fica para a próxima aula!")),
      enunciado(q.p), el("div", { class: "correcao" }, "✔ ", J.resumo.resposta), porque(q.dica)));
}

function telaResultado() {
  const r = rodada();
  const q = desafio(r);
  fundo(MODOS[r.t].cor);
  let corpo;
  if (r.t === "frase" || r.t === "desenho") {
    corpo = [enunciado(r.p, r.t === "frase" ? "As frases da turma" : "Os desenhos da turma"), galeria(r, true), r.t === "desenho" && porque(r.dica),
      r.t === "desenho" && J.itens.some((it) => !it.removido) && el("p", {}, "Fugiu do pedido? Toque no ✖ para anular os pontos."),
      r.t === "frase" && J.erradas.length > 0 && el("p", {}, J.erradas.length === 1 ? "1 frase não atendeu ao pedido." : `${J.erradas.length} frases não atenderam ao pedido.`),
      r.t === "frase" && porque(r.dica)];
  } else if (r.t === "x1") corpo = resultadoX1(q);
  else if (r.t === "chefao") corpo = resultadoChefe(r, q);
  else {
    const { rapido } = J.resumo;
    corpo = [revelacao(q), porque(q.dica), rapido && jogador(rapido[0]) && el("p", { class: "rapido" }, "⚡ Mais rápido: ",
      bicho(jogador(rapido[0]).avatar), el("b", {}, jogador(rapido[0]).nome), ` (${(rapido[1] / 1000).toFixed(1).replace(".", ",")} s)`)];
  }
  const fim = J.i + 1 >= J.rodadas.length || (r.t === "chefao" && J.resumo.venceu);
  const principal = (texto, acao) => botao(texto, acao, { class: "botao grande", "data-principal": "" });
  const botoes = fim ? [principal("Ver o pódio 🥁", finalizar)]
    : r.t === "chefao" ? [principal("Próximo golpe ⚔️", proxima)]
      : [principal("Ver ranking 🏆", mostrarRanking), botao("Próxima ➜", proxima, { class: "botao claro" })];
  mostrar(cabecalho(), el("div", { class: "palco" }, corpo, el("div", { class: "linha" }, botoes)), controles());
}

function linhaPlacar(p, i) {
  const d = (p.posAntes ?? i + 1) - (i + 1);
  return el("li", { class: i < 3 ? `top${i + 1}` : "", "data-id": p.id, onclick: () => remover(p) },
    el("span", { class: "pos" }, i + 1), bicho(p.avatar),
    el("span", { class: "nome" }, p.nome, p.seq >= 3 && ` 🔥${p.seq}`),
    p.ganho > 0 && el("span", { class: "ganho" }, `+${numero(p.ganho)}`),
    el("span", { class: "pts" }, numero(p.pontos)),
    el("span", { class: `delta ${d > 0 ? "sobe" : d < 0 ? "desce" : ""}` }, d > 0 ? `▲${d}` : d < 0 ? `▼${-d}` : ""));
}

// Mostra a classificação antiga e depois desliza cada um para o novo lugar.
function placar(lista, animar) {
  const colunas = lista.length > 24 ? 3 : lista.length > 9 ? 2 : 1;
  const ol = el("ol", { class: `placar col${colunas}`, style: `--linhas:${Math.ceil(lista.length / colunas) || 1}` });
  const linhas = lista.map(linhaPlacar);
  if (!animar) {
    ol.append(...linhas);
    return ol;
  }
  const antigas = lista.map((p, i) => [p.posAntes ?? i + 1, linhas[i]]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  ol.append(...antigas);
  setTimeout(() => {
    const de = new Map(antigas.map((e) => [e, e.getBoundingClientRect()]));
    const z = Number($(".palco")?.style.zoom) || 1;
    ol.append(...linhas);
    for (const e of linhas) {
      const a = de.get(e);
      const b = e.getBoundingClientRect();
      if (a.left !== b.left || a.top !== b.top) {
        e.animate([{ transform: `translate(${(a.left - b.left) / z}px,${(a.top - b.top) / z}px)` }, { transform: "none" }],
          { duration: 900, easing: "cubic-bezier(.3,1.25,.5,1)" });
      }
    }
  }, 1000);
  return ol;
}

function telaRanking() {
  fundo("#115e59");
  const lista = ranking();
  const faltam = J.rodadas.length - J.i - 1;
  const lider = lista[0];
  const virou = lider && J.liderAnterior && lider.id !== J.liderAnterior;
  J.liderAnterior = lider?.id;
  const [subiu] = lista.map((p, i) => ({ p, d: (p.posAntes ?? i + 1) - (i + 1) })).sort((a, b) => b.d - a.d);
  const destaque = virou ? `👑 ${lider.nome} tomou a liderança!` : subiu?.d >= 3 ? `🚀 ${subiu.p.nome} subiu ${subiu.d} posições!` : "";
  if (virou) Som.tocar("surpresa");
  mostrar(cabecalho(),
    el("div", { class: "palco" }, recorte("Ranking"),
      el("p", { class: "grande-texto" }, destaque || (faltam === 1 ? "Falta só 1 rodada!" : `Faltam ${faltam} rodadas`)),
      placar(lista, true),
      botao(faltam ? "Próxima rodada ➜" : "Ver o pódio 🥁", proxima, { class: "botao grande", "data-principal": "" })),
    controles());
}

function telaPodio() {
  fundo("#312e81");
  const top = ranking().slice(0, 3);
  const faltam = top.length - J.passo; // o próximo lugar a revelar
  const degraus = [1, 0, 2].filter((i) => top[i]).map((i) => {
    const p = top[i];
    const visto = i >= faltam;
    return el("div", { class: `degrau d${i + 1} ${visto ? "visto" : ""}` },
      visto ? [i === 0 && el("div", { class: "coroa" }, "👑"), bicho(p.avatar, "grande"), el("b", {}, p.nome), el("span", {}, `${numero(p.pontos)} pts`)]
        : el("div", { class: "misterio" }, "?"),
      el("div", { class: "bloco" }, `${i + 1}º`));
  });
  const proximoBotao = faltam > 0
    ? botao(faltam === 1 ? "Revelar quem venceu 🥁" : `Revelar o ${faltam}º lugar`, revelarPodio, { class: "botao grande", "data-principal": "" })
    : botao("Ver os prêmios 🎁", () => irPara("premios"), { class: "botao grande", "data-principal": "" });
  mostrar(el("div", { class: "palco final" }, recorte("Pódio"), el("div", { class: "podio" }, degraus), proximoBotao), controles());
}

function telaPremios() {
  fundo("#831843");
  Som.tocar("certo");
  mostrar(el("div", { class: "palco final" }, recorte("Prêmios"),
    el("div", { class: "premios" }, J.premios.filter((pr) => jogador(pr.id)).map((pr, k) => {
      const p = jogador(pr.id);
      return el("div", { class: "cartao premio", style: `animation-delay:${k * 0.4}s` },
        el("h3", {}, pr.titulo), bicho(p.avatar, "grande"), el("b", {}, p.nome), el("small", {}, pr.detalhe));
    })),
    botao("Classificação final 📋", () => irPara("fim"), { class: "botao grande", "data-principal": "" })), controles());
}

function telaFim() {
  fundo("#115e59");
  mostrar(el("div", { class: "palco final" }, recorte("Fim de jogo"), placar(ranking(), false),
    el("div", { class: "linha" },
      botao("Jogar de novo 🔁", jogarDeNovo, { class: "botao grande" }),
      botao("Nova partida", novaPartida, { class: "botao claro" }))), controles());
}

function desenhar() {
  marcarTurma();
  ({
    inicio: telaInicio, sala: telaSala, intro: telaIntro, aposta: telaAposta, responder: telaResponder, votar: telaVotar,
    resultado: telaResultado, ranking: telaRanking, podio: telaPodio, premios: telaPremios, fim: telaFim,
  })[J.fase]();
  ajustar();
}

// Com muita gente, os personagens ficam menores.
function marcarTurma() {
  document.body.classList.toggle("turma-grande", J.jogadores.size > 16);
}

// Encolhe o que não couber no telão, para ninguém precisar rolar a tela.
function ajustar(reiniciar = true) {
  const area = $(".palco, .sala");
  if (!area) return;
  if (reiniciar) area.style.zoom = "";
  let z = Number(area.style.zoom) || 1;
  while (z > 0.5 && document.documentElement.scrollHeight > innerHeight + 1) {
    z -= 0.04;
    area.style.zoom = z;
  }
}
addEventListener("resize", () => ajustar());
document.fonts?.ready.then(() => ajustar());

// ---------- Relógio, teclado e afins ----------
let ultimoSegundo = null;
setInterval(() => {
  if (!COM_TEMPO.includes(J.fase) || J.pausadoEm !== null) return;
  const resta = J.prazo - Date.now();
  const s = Math.max(0, Math.ceil(resta / 1000));
  const barra = $(".tempo .barra i");
  if (barra) {
    barra.style.width = `${limitar((100 * resta) / J.duracao, 0, 100)}%`;
    $(".tempo b").textContent = s;
  }
  if (s !== ultimoSegundo && s <= 5 && s > 0 && J.fase !== "intro") Som.tocar("tic");
  ultimoSegundo = s;
  if (J.fase === "votar" && Date.now() - J.viradaEm > (rodada().t === "frase" ? 9000 : 6000) && paginas(rodada()) > 1) {
    J.viradaEm = Date.now();
    virarPagina(rodada(), false, 1);
  }
  if (resta <= (J.fase === "intro" ? 0 : -1000)) fimDoTempo();
}, 200);
// Repete o estado de tempos em tempos; depois que o jogo acaba, para de gastar mensagens.
setInterval(() => {
  if (J.fase !== "fim" || Date.now() - J.faseEm < 5 * 60e3) transmitir();
}, 4000);

const telaAcesa = () => navigator.wakeLock?.request("screen").catch(() => {});
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && J.fase !== "inicio") telaAcesa();
});

// Espaço, Enter ou o passador de slides avançam o jogo.
addEventListener("keydown", (e) => {
  const passador = e.key === "PageDown" || e.key === "ArrowRight";
  if (!passador && e.key !== "Enter" && e.key !== " ") return;
  if (e.target.closest("input, textarea, select, summary") || (!passador && e.target.closest("button, a, label"))) return;
  const b = $("[data-principal]");
  if (b && !b.disabled && J.fase !== "inicio") {
    e.preventDefault();
    b.click();
  }
});

window.onbeforeunload = () => (["inicio", "fim"].includes(J.fase) ? undefined : true);

function abrirTelao() {
  desenhar();
  carregarProprias().then((lista) => {
    J.proprias = lista;
    if (J.fase === "inicio") telaInicio();
  }).catch(() => {}); // sem internet, usa a cópia guardada neste computador
}
temSessao().then((ok) => (ok ? abrirTelao() : telaLogin("Língua Afiada", () => {
  J.proprias = [];
  abrirTelao();
})));
