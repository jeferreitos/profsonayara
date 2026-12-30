// Usado pelo projetor, pelo celular e pelo editor.

const sb = window.supabase.createClient(CONFIG.url, CONFIG.chave);

const $ = (s, raiz = document) => raiz.querySelector(s);
const $$ = (s, raiz = document) => [...raiz.querySelectorAll(s)];

// Cria um elemento. Textos entram sempre como texto, nunca como HTML.
function el(tag, attrs = {}, ...filhos) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === null || v === false) continue;
    if (k === "class") e.className = v;
    else if (k === "style") e.style.cssText = v;
    else if (k === "svg") e.innerHTML = v; // só para desenhos gerados pelo próprio jogo
    else if (k.includes("-")) e.setAttribute(k, v);
    else if (k in e) e[k] = v;
    else e.setAttribute(k, v);
  }
  e.append(...filhos.flat(Infinity).filter((f) => f !== undefined && f !== null && f !== false));
  return e;
}

const mostrar = (...filhos) => $("#tela").replaceChildren(...filhos.flat(Infinity).filter(Boolean));
const fundo = (cor) => document.body.style.setProperty("--fundo", cor);
const botao = (texto, onclick, extra = {}) => el("button", { type: "button", class: "botao", onclick, ...extra }, texto);

const embaralhar = (lista) => {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const sortear = (lista) => lista[Math.floor(Math.random() * lista.length)];
const limitar = (n, min, max) => Math.min(max, Math.max(min, n));
const numero = (n) => n.toLocaleString("pt-BR");
const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;

// Título com cara de letras recortadas.
const recorte = (texto, classe = "") => el("h1", { class: `recorte ${classe}`, "aria-label": texto },
  texto.split(" ").map((palavra, w) => el("span", { class: "palavra" },
    [...palavra].map((letra, i) => el("span", { style: `--g:${((i * 37 + w * 11) % 9) - 4}deg`, class: `l${(i + w * 2) % 5}` }, letra)))));

// Compara respostas escritas: ignora maiúsculas, aspas, espaços a mais e o ponto final,
// mas mantém acentos e hífens, que são justamente o que se quer avaliar.
const normalizar = (s) => String(s).normalize("NFC").toLowerCase()
  .replace(/[‐‑‒–—]/g, "-").replace(/["'“”‘’«»]/g, "")
  .replace(/\s+/g, " ").replace(/ ?- ?/g, "-")
  .replace(/ ([,;:.!?])/g, "$1").replace(/([,;:])(?=\S)/g, "$1 ")
  .trim().replace(/[.!?…]+$/, "").trim();

// Filtro simples para o que aparece no telão. A professora ainda pode remover na tela.
const BLOQUEADAS = new Set(("porra caralho krl merda bosta puta puto putaria fdp vsf tnc foda fodase foder fudeu fuder " +
  "cu cuzao cuzona buceta bct piroca viado viadinho bicha boiola sapatao arrombado arrombada desgracado desgracada " +
  "otario otaria vagabundo vagabunda corno piranha retardado retardada mongol").split(" "));
const semAcento = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "");
const censurar = (texto) => String(texto).replace(/[\p{L}\p{N}]+/gu,
  (p) => (BLOQUEADAS.has(semAcento(p.toLowerCase())) ? "***" : p));

const REACOES = ["👏", "😂", "🔥", "❤️", "😱", "🤯"];

const MODOS = {
  escolha: { nome: "Relâmpago", icone: "⚡", cor: "#5b21b6", tempo: 20, regra: "Marque a resposta certa. Quanto mais rápido, mais pontos!" },
  certo:   { nome: "Verdade ou Caô?", icone: "🧢", cor: "#0e7490", tempo: 15, regra: "Leia e decida rápido: é verdade ou é caô?" },
  erro:    { nome: "Caça ao Erro", icone: "🔎", cor: "#c2410c", tempo: 30, regra: "Toque na palavra que está errada." },
  raiox:   { nome: "Raio-X", icone: "🔬", cor: "#1d4ed8", tempo: 35, regra: "Toque nas palavras que a pergunta pede." },
  monta:   { nome: "Monta a Frase", icone: "🧩", cor: "#166534", tempo: 45, regra: "Toque nos blocos na ordem certa." },
  digita:  { nome: "Digita Aí", icone: "✏️", cor: "#9d174d", tempo: 40, regra: "Escreva a resposta. Aqui o corretor não salva ninguém!" },
  frase:   { nome: "Frase Lendária", icone: "✨", cor: "#86198f", tempo: 90, regra: "Monte a frase mais divertida com os blocos. Só vale a que atende ao pedido!" },
  desenho: { nome: "Ao Pé da Letra", icone: "🎨", cor: "#a16207", tempo: 90, regra: "Desenhe sem escrever nada. Depois a turma vota!" },
  x1:      { nome: "X1", icone: "⚔️", cor: "#b91c1c", tempo: 25, regra: "Duas pessoas duelam. O resto da turma aposta!" },
  chefao:  { nome: "Chefão", icone: "👾", cor: "#1e1b4b", tempo: 20, regra: "A turma inteira contra o Borrão. Cada acerto tira vida dele!" },
};

// ---------- Personagens ----------
// Um personagem é um texto como "3.1.4.2.6": cor, corpo, olhos, boca e enfeite.
const PARTES = [["Cor", 8], ["Corpo", 6], ["Olhos", 6], ["Boca", 6], ["Enfeite", 8]];
const CORES = ["#ff5d8f", "#ffb703", "#3a86ff", "#06d6a0", "#a06cd5", "#fb5607", "#48cae4", "#ef233c"];

const lerAvatar = (codigo) => {
  const n = String(codigo || "").split(".").map(Number);
  return PARTES.map(([, max], i) => (Number.isInteger(n[i]) && n[i] >= 0 && n[i] < max ? n[i] : 0));
};
const avatarAleatorio = () => PARTES.map(([, max]) => Math.floor(Math.random() * max)).join(".");

function avatarSVG(codigo) {
  const [cor, corpo, olhos, boca, enfeite] = lerAvatar(codigo);
  const t = "#1b1730";
  const forma = [
    '<circle cx="50" cy="59" r="33"/>',
    '<rect x="18" y="27" width="64" height="65" rx="21"/>',
    '<path d="M50 22C68 42 84 52 84 67C84 83 69 93 50 93S16 83 16 67C16 52 32 42 50 22Z"/>',
    '<path d="M19 92V57C19 39 33 27 50 27S81 39 81 57V92L71 84L61 92L50 84L39 92L29 84Z"/>',
    '<ellipse cx="50" cy="59" rx="29" ry="35"/>',
    '<path d="M25 41C25 24 41 32 51 27C62 22 78 27 78 43C90 51 88 72 76 80C70 94 56 87 48 92C34 96 18 86 21 72C11 62 15 47 25 41Z"/>',
  ][corpo];
  const linha = (d, extra = "") => `<path d="${d}" fill="none" stroke="${t}" stroke-width="3.5" stroke-linecap="round" ${extra}/>`;
  const olho = (x, r = 9) => `<circle cx="${x}" cy="54" r="${r}" fill="#fff"/><circle cx="${x + 1}" cy="55" r="${r * 0.55}" fill="${t}"/><circle cx="${x + 3}" cy="52" r="${r * 0.2}" fill="#fff"/>`;
  const rosto = [
    `<circle cx="39" cy="54" r="5" fill="${t}"/><circle cx="61" cy="54" r="5" fill="${t}"/>`,
    olho(39) + olho(61),
    olho(50, 13),
    linha("M32 53q7 7 14 0") + linha("M54 53q7 7 14 0"),
    olho(39) + linha("M55 55q6-7 12 0"),
    `<g fill="#fff" stroke="${t}" stroke-width="3"><circle cx="38" cy="54" r="10"/><circle cx="62" cy="54" r="10"/></g>` +
      linha("M48 54h4") + `<circle cx="39" cy="54" r="4" fill="${t}"/><circle cx="61" cy="54" r="4" fill="${t}"/>`,
  ][olhos];
  const sorriso = [
    linha("M39 70q11 11 22 0"),
    `<path d="M36 69q14 21 28 0z" fill="${t}"/><path d="M39 70h22l-2 4H41z" fill="#fff"/>`,
    `<ellipse cx="50" cy="74" rx="6" ry="7" fill="${t}"/>`,
    `<path d="M45 73q5 14 10 0z" fill="#ff4d6d" stroke="${t}" stroke-width="2"/>` + linha("M39 71q11 8 22 0"),
    linha("M36 73q7-7 14 0t14 0"),
    `<rect x="37" y="68" width="26" height="11" rx="5" fill="#fff" stroke="${t}" stroke-width="3"/>` + linha("M46 68v11M55 68v11", 'stroke-width="2"'),
  ][boca];
  const topo = [
    "",
    `<path d="M29 35C31 13 69 13 71 35Z" fill="${t}"/><path d="M62 30h27c2 0 2 7-2 7H62z" fill="${t}"/>`,
    `<path d="M32 33L28 9l13 11L50 5l9 15 13-11-4 24z" fill="#ffd23f" stroke="${t}" stroke-width="3" stroke-linejoin="round"/>`,
    linha("M17 55C15 12 85 12 83 55", 'stroke-width="6"') + `<rect x="9" y="48" width="14" height="24" rx="7" fill="${t}"/><rect x="77" y="48" width="14" height="24" rx="7" fill="${t}"/>`,
    `<path d="M50 27L30 14v24zM50 27l20-13v24z" fill="#ff2e63" stroke="${t}" stroke-width="3" stroke-linejoin="round"/><circle cx="50" cy="27" r="6" fill="#ff2e63" stroke="${t}" stroke-width="3"/>`,
    `<path d="M30 37C20 31 18 19 24 10C27 22 34 25 41 29zM70 37C80 31 82 19 76 10C73 22 66 25 59 29z" fill="#fff1d0" stroke="${t}" stroke-width="3" stroke-linejoin="round"/>`,
    linha("M40 31L32 10M60 31l8-21") + `<circle cx="32" cy="10" r="6" fill="#ffd23f" stroke="${t}" stroke-width="3"/><circle cx="68" cy="10" r="6" fill="#ffd23f" stroke="${t}" stroke-width="3"/>`,
    `<path d="M36 33L34 12l9 11 3-18 7 17 8-13v15l10-5-8 16z" fill="${t}"/>`,
  ][enfeite];
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="${CORES[cor]}" stroke="#fff" stroke-width="8" stroke-linejoin="round" style="paint-order:stroke">${forma}</g>${rosto}${sorriso}${topo}</svg>`;
}

const bicho = (avatar, extra = "") => el("span", { class: `bicho ${extra}`, svg: avatarSVG(avatar) });

// ---------- Desenhos dos alunos ----------
// Um desenho é uma lista de traços [cor, espessura, [x0, y0, x1, y1, ...]] numa folha de 1000 x 1000.
const TINTAS = ["#1b1730", "#e11d48", "#f97316", "#facc15", "#16a34a", "#2563eb", "#9333ea", "#92400e"];
const ESPESSURAS = [8, 20, 44];

function desenhoValido(d) {
  if (!Array.isArray(d) || !d.length || d.length > 400) return false;
  let pontos = 0;
  return d.every((t) => Array.isArray(t) && TINTAS[t[0]] !== undefined && ESPESSURAS[t[1]] !== undefined &&
    Array.isArray(t[2]) && t[2].length >= 2 && t[2].length % 2 === 0 && (pontos += t[2].length) <= 16000 &&
    t[2].every((n) => Number.isInteger(n) && n >= 0 && n <= 1000));
}

function desenhoSVG(tracos) {
  const linhas = tracos.map(([cor, esp, p]) => {
    const pts = p.length === 2 ? [...p, p[0] + 1, p[1]] : p;
    return `<polyline points="${pts.join(" ")}" stroke="${TINTAS[cor]}" stroke-width="${ESPESSURAS[esp]}"/>`;
  }).join("");
  return `<svg viewBox="0 0 1000 1000" fill="none" stroke-linecap="round" stroke-linejoin="round">${linhas}</svg>`;
}

// Frase Lendária: cada parte é uma lista de blocos, e "*" marca o que não atende ao pedido.
const semMarca = (bloco) => bloco.replace(/^\*/, "");
const valeBloco = (bloco) => !bloco.startsWith("*");
function montarFrase(partes, escolha) {
  const texto = escolha.map((i, k) => semMarca(partes[k][i])).join(" ");
  return /[.!?…”]$/.test(texto) ? texto : `${texto}.`;
}

// ---------- Perguntas e login da professora ----------
const CACHE_PROPRIAS = "la-proprias";

const lerJSON = (nome, padrao) => {
  try { return JSON.parse(localStorage.getItem(nome)) ?? padrao; } catch { return padrao; }
};

async function carregarProprias() {
  const { data, error } = await sb.rpc("minhas_perguntas");
  if (error) throw error;
  const lista = Array.isArray(data) ? data : [];
  localStorage.setItem(CACHE_PROPRIAS, JSON.stringify(lista));
  return lista;
}

async function salvarProprias(lista) {
  const { error } = await sb.rpc("guardar_perguntas", { lista });
  if (error) throw error;
  localStorage.setItem(CACHE_PROPRIAS, JSON.stringify(lista));
}

// A sessão fica guardada no navegador: ela só digita a senha de novo se sair.
const temSessao = async () => !!(await sb.auth.getSession()).data.session;

async function sairDaConta() {
  await sb.auth.signOut({ scope: "local" });
  localStorage.removeItem(CACHE_PROPRIAS);
  location.reload();
}

function telaLogin(titulo, aoEntrar, primeiroAcesso = false, erro = "") {
  fundo("#4c1d95");
  const email = el("input", { type: "email", name: "email", required: true, placeholder: "Seu e-mail", autocomplete: "username" });
  const campoSenha = (name, placeholder) => el("input", { type: "password", name, required: true, maxLength: 72,
    minLength: primeiroAcesso ? 8 : 1, placeholder, autocomplete: primeiroAcesso ? "new-password" : "current-password" });
  const senha = campoSenha("senha", primeiroAcesso ? "Crie uma senha (8 ou mais)" : "Sua senha");
  const repetir = primeiroAcesso && campoSenha("repetir", "Repita a senha");
  const aviso = el("p", { class: "erro" }, erro);
  const entrar = el("button", { type: "submit", class: "botao grande" }, primeiroAcesso ? "Criar senha e entrar" : "Entrar");
  mostrar(recorte(titulo),
    el("div", { class: "cartao" }, el("p", {}, primeiroAcesso
      ? "Primeiro acesso: use o seu e-mail e invente uma senha. Anote e não conte para os alunos."
      : "Área da professora. Os alunos entram pelo QR Code, sem senha.")),
    aviso,
    el("form", { class: "entrada", onsubmit: async (e) => {
      e.preventDefault();
      if (repetir && repetir.value !== senha.value) return (aviso.textContent = "As duas senhas estão diferentes.");
      const dados = { email: email.value.trim(), password: senha.value };
      entrar.disabled = true;
      aviso.textContent = "";
      try {
        if (primeiroAcesso) {
          const { error } = await sb.functions.invoke("criar-conta", { body: { email: dados.email, senha: dados.password } });
          if (error) {
            const corpo = await error.context?.json?.().catch(() => null);
            throw new Error(corpo?.erro || "Sem conexão com o servidor. Tente de novo.");
          }
        }
        const { error } = await sb.auth.signInWithPassword(dados);
        if (error) throw new Error(error.status === 400 ? "E-mail ou senha incorretos." : "Sem conexão com o servidor. Tente de novo.");
        aoEntrar();
      } catch (falha) {
        aviso.textContent = falha.message;
        entrar.disabled = false;
      }
    } }, email, senha, repetir, entrar),
    botao(primeiroAcesso ? "Já tenho senha" : "Primeiro acesso: criar minha senha",
      () => telaLogin(titulo, aoEntrar, !primeiroAcesso), { class: "botao claro" }));
}
