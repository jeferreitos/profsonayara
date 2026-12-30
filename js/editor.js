// A professora cria as próprias perguntas. Elas ficam guardadas na internet,
// na conta dela.

const TIPOS = ["escolha", "certo", "erro", "raiox", "monta", "digita", "frase", "desenho"];
let proprias = lerJSON(CACHE_PROPRIAS, []);
let edicao = null; // pergunta sendo editada
let ultimo = { t: "escolha", assunto: "" }; // para cadastrar várias em sequência
let aviso = "";

// Campos de cada tipo de pergunta. Devolve os elementos e uma função que lê o que foi preenchido.
function campos(t, q) {
  const caixa = (rotulo, valor = "", extra = {}) => {
    const input = el("input", { value: valor, maxLength: 200, ...extra });
    return [el("label", {}, rotulo, input), input];
  };
  const limpo = (input) => input.value.trim();
  const exigir = (ok, mensagem) => { if (!ok) throw new Error(mensagem); };
  const [dicaEl, dica] = caixa("Explicação que aparece depois (opcional)", q?.dica);

  if (t === "escolha") {
    const [pEl, p] = caixa("Pergunta", q?.p);
    const radios = [], opcoes = [];
    const linhas = [0, 1, 2, 3].map((i) => {
      const radio = el("input", { type: "radio", name: "certa", checked: (q?.certa ?? 0) === i });
      const texto = el("input", { value: q?.op[i] || "", maxLength: 80, placeholder: i < 2 ? `Alternativa ${"ABCD"[i]}` : `Alternativa ${"ABCD"[i]} (opcional)` });
      radios.push(radio);
      opcoes.push(texto);
      return el("label", { class: "alternativa" }, radio, texto);
    });
    return [[pEl, el("p", { class: "miudo" }, "Marque a bolinha da alternativa certa."), ...linhas, dicaEl], () => {
      const marcada = radios.findIndex((r) => r.checked);
      const preenchidas = opcoes.map((o, i) => [limpo(o), i]).filter(([texto]) => texto);
      exigir(limpo(p), "Escreva a pergunta.");
      exigir(preenchidas.length >= 2, "Preencha pelo menos duas alternativas.");
      exigir(preenchidas.some(([, i]) => i === marcada), "A alternativa marcada como certa está vazia.");
      return { p: limpo(p), op: preenchidas.map(([texto]) => texto), certa: preenchidas.findIndex(([, i]) => i === marcada), dica: limpo(dica) };
    }];
  }

  if (t === "certo") {
    const [pEl, p] = caixa("Afirmação", q?.p, { placeholder: "“Houveram muitos problemas” está certo." });
    const resposta = el("select", {}, el("option", { value: "1" }, "✅ É verdade"), el("option", { value: "0" }, "🧢 É caô"));
    resposta.value = q && !q.certa ? "0" : "1";
    return [[pEl, el("label", {}, "A afirmação é…", resposta), dicaEl], () => {
      exigir(limpo(p), "Escreva a afirmação.");
      return { p: limpo(p), certa: resposta.value === "1", dica: limpo(dica) };
    }];
  }

  if (t === "erro" || t === "raiox") {
    const varias = t === "raiox";
    const [pedidoEl, pedido] = caixa("Pedido", q?.p, { placeholder: "Toque no sujeito." });
    const [fraseEl, frase] = caixa("Frase", q?.palavras.join(" "), { placeholder: varias ? "Os alunos chegaram cedo." : "Haviam muitas pessoas." });
    const [corrEl, correcao] = caixa("Como fica o certo?", q?.correcao, { placeholder: "Havia" });
    const marcadas = new Set(q ? (varias ? q.certas : [q.certa]) : []);
    const chips = el("div", { class: "fichas" });
    const pintar = () => {
      const palavras = limpo(frase).split(/\s+/).filter(Boolean);
      chips.replaceChildren(...palavras.map((palavra, i) => el("button", { type: "button", class: `ficha ${marcadas.has(i) ? "marcada" : ""}`, onclick: () => {
        if (marcadas.has(i)) marcadas.delete(i);
        else {
          if (!varias) marcadas.clear();
          marcadas.add(i);
        }
        pintar();
      } }, palavra)));
    };
    frase.oninput = () => { marcadas.clear(); pintar(); };
    pintar();
    const instrucao = el("p", { class: "miudo" }, varias ? "Toque nas palavras que são a resposta:" : "Toque na palavra errada:");
    return [[...(varias ? [pedidoEl] : []), fraseEl, instrucao, chips, ...(varias ? [] : [corrEl]), dicaEl], () => {
      const palavras = limpo(frase).split(/\s+/).filter(Boolean);
      exigir(palavras.length >= 2, "Escreva uma frase com pelo menos duas palavras.");
      exigir(marcadas.size, varias ? "Toque nas palavras certas." : "Toque na palavra errada.");
      if (varias) {
        exigir(limpo(pedido), "Escreva o pedido.");
        return { p: limpo(pedido), palavras, certas: [...marcadas].sort((a, b) => a - b), dica: limpo(dica) };
      }
      exigir(limpo(correcao), "Escreva como fica o certo.");
      return { p: "Qual palavra está errada?", palavras, certa: [...marcadas][0], correcao: limpo(correcao), dica: limpo(dica) };
    }];
  }

  if (t === "monta") {
    const [pedidoEl, pedido] = caixa("Pedido", q?.p || "Monte a frase na ordem certa.");
    const [blocosEl, blocos] = caixa("Frase na ordem certa, com / separando os blocos", q?.blocos.join(" / "), { placeholder: "o time / voltou / arrasado" });
    return [[pedidoEl, blocosEl, dicaEl], () => {
      const lista = limpo(blocos).split("/").map((b) => b.trim()).filter(Boolean);
      exigir(limpo(pedido), "Escreva o pedido.");
      exigir(lista.length >= 2 && lista.length <= 10, "Separe de 2 a 10 blocos com a barra /.");
      return { p: limpo(pedido), blocos: lista, dica: limpo(dica) };
    }];
  }

  if (t === "digita") {
    const [pEl, p] = caixa("Pergunta", q?.p, { placeholder: "Junte: anti + social" });
    const [rEl, r] = caixa("Respostas aceitas (separe com ; se houver mais de uma)", q?.respostas.join("; "), { placeholder: "antissocial" });
    return [[pEl, rEl, dicaEl], () => {
      const respostas = limpo(r).split(";").map((x) => x.trim()).filter(Boolean);
      exigir(limpo(p), "Escreva a pergunta.");
      exigir(respostas.length, "Escreva a resposta.");
      return { p: limpo(p), respostas, dica: limpo(dica) };
    }];
  }

  if (t === "frase") {
    const [pedidoEl, pedido] = caixa("Pedido", q?.p, { placeholder: "Monte uma manchete com sujeito composto." });
    const partes = [0, 1, 2].map((k) => caixa(`Parte ${k + 1} da frase${k === 2 ? " (opcional)" : ""}`, q?.partes[k]?.join(" / "), {
      maxLength: 400, placeholder: ["O gato e o rato / *O gato", "fugiram / dançaram / *fugiu", "na escola."][k] }));
    const ajuda = el("p", { class: "miudo" }, "Separe os blocos com / e ponha * antes dos errados. O aluno escolhe um bloco de cada parte.");
    return [[pedidoEl, ajuda, ...partes.map(([caixaEl]) => caixaEl), dicaEl], () => {
      const lista = partes.map(([, input]) => limpo(input).split("/").map((b) => b.trim()).filter(Boolean)).filter((x) => x.length);
      exigir(limpo(pedido), "Escreva o pedido.");
      exigir(lista.length, "Preencha as partes da frase.");
      exigir(lista.every((x) => x.length >= 2 && x.some(valeBloco)), "Cada parte precisa de pelo menos dois blocos, e um deles certo.");
      exigir(lista.flat().some((b) => !valeBloco(b)), "Coloque pelo menos um bloco errado, com * na frente.");
      return { p: limpo(pedido), partes: lista, dica: limpo(dica) };
    }];
  }

  const [pEl, p] = caixa("O que a turma vai desenhar?", q?.p, { placeholder: "Engolir um sapo" });
  return [[pEl, dicaEl], () => {
    exigir(limpo(p), "Escreva o tema.");
    return { p: limpo(p), dica: limpo(dica) };
  }];
}

function resumo(q) {
  switch (q.t) {
    case "escolha": return `${q.p} → ${q.op[q.certa]}`;
    case "certo": return `${q.p} (${q.certa ? "verdade" : "caô"})`;
    case "erro": return `${q.palavras.join(" ")} → ${q.correcao}`;
    case "raiox": return `${q.p} ${q.palavras.join(" ")}`;
    case "monta": return q.blocos.join(" / ");
    case "digita": return `${q.p} → ${q.respostas[0]}`;
    default: return q.p;
  }
}

async function gravar(lista, mensagem) {
  const status = $(".status");
  status.textContent = "Salvando…";
  try {
    await salvarProprias(lista);
    proprias = lista;
    edicao = null;
    aviso = mensagem;
    telaPrincipal();
  } catch {
    status.textContent = "❌ Não foi possível salvar. Confira a internet e tente de novo.";
  }
}

function telaPrincipal() {
  const assuntos = [...montarBanco(proprias).keys()];
  const atual = edicao || ultimo;
  const escolhaAssunto = el("select", {}, assuntos.map((a) => el("option", { value: a }, a)), el("option", { value: "+" }, "➕ Outro assunto…"));
  escolhaAssunto.value = assuntos.includes(atual.assunto) ? atual.assunto : assuntos[0];
  const novoAssunto = el("input", { maxLength: 60, placeholder: "Nome do novo assunto", hidden: true });
  escolhaAssunto.onchange = () => (novoAssunto.hidden = escolhaAssunto.value !== "+");
  const tipo = el("select", {}, TIPOS.map((t) => el("option", { value: t }, `${MODOS[t].icone} ${t === "escolha" ? "Múltipla escolha" : MODOS[t].nome}`)));
  tipo.value = atual.t;

  const area = el("div", { class: "area-campos", style: "display:flex;flex-direction:column;gap:12px" });
  let ler;
  const montarCampos = () => {
    const [elementos, leitor] = campos(tipo.value, edicao?.t === tipo.value ? edicao : null);
    area.replaceChildren(...elementos);
    ler = leitor;
  };
  tipo.onchange = montarCampos;
  montarCampos();

  const formulario = el("form", { class: "cartao", onsubmit: (e) => {
    e.preventDefault();
    const status = $(".status");
    try {
      const assunto = escolhaAssunto.value === "+" ? novoAssunto.value.trim() : escolhaAssunto.value;
      if (!assunto) throw new Error("Escreva o nome do assunto.");
      const nova = { id: edicao?.id || Math.random().toString(36).slice(2, 10), t: tipo.value, assunto, ...ler() };
      if (!itemValido(nova)) throw new Error("Confira os campos da pergunta.");
      ultimo = { t: nova.t, assunto };
      const lista = edicao ? proprias.map((q) => (q.id === edicao.id ? nova : q)) : [...proprias, nova];
      gravar(lista, edicao ? "Pergunta atualizada ✔" : "Pergunta salva ✔");
    } catch (erro) {
      status.textContent = `⚠️ ${erro.message}`;
    }
  } },
    el("h2", {}, edicao ? "Editar pergunta" : "Nova pergunta"),
    el("label", {}, "Assunto", escolhaAssunto), novoAssunto,
    el("label", {}, "Tipo de rodada", tipo),
    area,
    el("p", { class: "status" }, aviso),
    el("div", { class: "linha" }, el("button", { type: "submit", class: "botao grande" }, edicao ? "Salvar alterações" : "Salvar pergunta"),
      edicao && botao("Cancelar", () => { edicao = null; aviso = ""; telaPrincipal(); }, { class: "botao claro" })));
  aviso = "";

  const grupos = new Map();
  for (const q of proprias) grupos.set(q.assunto, [...(grupos.get(q.assunto) || []), q]);

  mostrar(recorte("Minhas perguntas"),
    el("div", { class: "linha" }, el("a", { class: "botao claro", href: "professora.html" }, "← Voltar ao jogo"),
      botao("Sair", sairDaConta, { class: "botao claro" })),
    formulario,
    el("h2", {}, proprias.length ? `${proprias.length} pergunta(s) sua(s)` : "Suas perguntas aparecem aqui"),
    [...grupos].map(([assunto, itens]) => [el("h3", {}, assunto), itens.map((q) => el("div", { class: "cartao item" },
      el("span", {}, MODOS[q.t]?.icone), el("p", {}, resumo(q)),
      el("button", { type: "button", title: "Editar", onclick: () => { edicao = q; aviso = ""; telaPrincipal(); scrollTo(0, 0); } }, "✏️"),
      el("button", { type: "button", title: "Apagar", onclick: () => {
        if (confirm("Apagar esta pergunta?")) gravar(proprias.filter((x) => x.id !== q.id), "Pergunta apagada.");
      } }, "🗑️")))]));
}

function abrirEditor() {
  proprias = lerJSON(CACHE_PROPRIAS, []);
  telaPrincipal();
  // Atualiza com o que foi salvo em outro computador.
  carregarProprias().then((lista) => {
    if (JSON.stringify(lista) === JSON.stringify(proprias)) return;
    proprias = lista;
    telaPrincipal();
  }).catch(() => {
    aviso = "Sem internet: mostrando a cópia deste computador.";
    telaPrincipal();
  });
}
temSessao().then((ok) => (ok ? abrirEditor() : telaLogin("Minhas perguntas", abrirEditor)));
