// Junta todas as perguntas e monta o roteiro de uma partida.

// "[assim]" marca as palavras certas do Raio-X; "*assim*", a palavra errada.
function lerMarcada(frase) {
  const palavras = frase.trim().split(/\s+/);
  const certas = [];
  let dentro = false;
  palavras.forEach((p, i) => {
    if (p.includes("[")) dentro = true;
    if (dentro || p.includes("*")) certas.push(i);
    if (p.includes("]")) dentro = false;
    palavras[i] = p.replace(/[[\]*]/g, "");
  });
  return { palavras, certas };
}

const LEITORES = {
  m: ([p, ops, dica]) => ({ t: "escolha", p, op: ops.split("|"), certa: 0, dica }),
  vc: ([p, certa, dica]) => ({ t: "certo", p, certa, dica }),
  erro: ([frase, correcao, dica]) => {
    const { palavras, certas } = lerMarcada(frase);
    return { t: "erro", p: "Qual palavra está errada?", palavras, certa: certas[0], correcao, dica };
  },
  rx: ([p, frase, dica]) => ({ t: "raiox", p, ...lerMarcada(frase), dica }),
  monta: ([p, blocos, dica]) => ({ t: "monta", p, blocos: blocos.split("|"), dica }),
  dig: ([p, respostas, dica]) => ({ t: "digita", p, respostas: respostas.split("|"), dica }),
  frase: ([p, partes, dica]) => ({ t: "frase", p, partes: partes.map((x) => x.split("|")), dica }),
};

// Confere uma pergunta criada no editor antes de usá-la.
function itemValido(q) {
  const texto = (s) => typeof s === "string" && s.trim() !== "";
  const lista = (a, min) => Array.isArray(a) && a.length >= min && a.every(texto);
  const indice = (i, a) => Number.isInteger(i) && i >= 0 && i < a.length;
  if (!q || !texto(q.assunto) || !texto(q.p)) return false;
  switch (q.t) {
    case "escolha": return lista(q.op, 2) && q.op.length <= 4 && indice(q.certa, q.op);
    case "certo": return typeof q.certa === "boolean";
    case "erro": return lista(q.palavras, 2) && indice(q.certa, q.palavras);
    case "raiox": return lista(q.palavras, 2) && Array.isArray(q.certas) && q.certas.length > 0 && q.certas.every((i) => indice(i, q.palavras));
    case "monta": return lista(q.blocos, 2);
    case "digita": return lista(q.respostas, 1);
    case "frase": return Array.isArray(q.partes) && q.partes.length > 0 && q.partes.length <= 5 &&
      q.partes.every((x) => lista(x, 2) && x.some(valeBloco)) && q.partes.flat().some((b) => !valeBloco(b));
    case "desenho": return true;
    default: return false;
  }
}

// assunto -> lista de desafios
function montarBanco(proprias = []) {
  const banco = new Map();
  const de = (assunto) => banco.get(assunto) || banco.set(assunto, []).get(assunto);
  for (const tema of TEMAS) for (const q of tema.perguntas) de(tema.nome).push({ t: "escolha", ...q });
  for (const [assunto, grupos] of Object.entries(DESAFIOS)) {
    for (const [tipo, itens] of Object.entries(grupos)) for (const i of itens) de(assunto).push(LEITORES[tipo](i));
  }
  for (const q of proprias) if (itemValido(q)) de(q.assunto).push({ ...q, propria: true });
  return banco;
}

const DURACOES = {
  rapida: { nome: "Rápida", rodadas: 10, chefe: 3, porAssunto: 1 },
  aula: { nome: "Aula", rodadas: 18, chefe: 5, porAssunto: 2 },
  maratona: { nome: "Maratona", rodadas: 30, chefe: 6, porAssunto: 2 },
};
const APRENDER = ["escolha", "certo", "erro", "raiox", "monta", "digita"];
const MINUTOS = { escolha: 0.9, certo: 0.8, erro: 1.1, raiox: 1.2, monta: 1.3, digita: 1.2, frase: 3, desenho: 3.5, x1: 1.3, chefao: 0.8 };

// Embaralha as alternativas e os blocos, para não repetir a mesma ordem.
function preparar(q) {
  if (q.t === "escolha") {
    const ordem = embaralhar(q.op.map((_, i) => i));
    return { ...q, op: ordem.map((i) => q.op[i]), certa: ordem.indexOf(q.certa) };
  }
  if (q.t === "monta") {
    let ordem = embaralhar(q.blocos.map((_, i) => i));
    if (ordem.every((v, i) => v === i)) ordem = ordem.reverse();
    return { ...q, ordem };
  }
  if (q.t === "frase") return { ...q, partes: q.partes.map((x) => embaralhar([...x])) };
  return q;
}

/*
 * Um assunto de cada vez, na ordem escolhida, alternando os tipos de desafio.
 * As perguntas da professora têm prioridade. X1, frases e desenhos são espalhados
 * pelo meio e o Chefão fecha a partida.
 */
function montarRoteiro(banco, assuntos, duracao, modos) {
  const d = DURACOES[duracao];
  const usados = new Set();
  const pilhas = new Map(assuntos.map((a) => [a,
    embaralhar(banco.get(a)).sort((x, y) => Number(!!y.propria) - Number(!!x.propria))]));
  const pegar = (assunto, tipos) => {
    const achar = (a) => pilhas.get(a).find((q) => tipos.includes(q.t) && !usados.has(q));
    const q = achar(assunto) || assuntos.map(achar).find(Boolean);
    if (q) usados.add(q);
    return q;
  };

  const festas = {
    x1: modos.x1 ? Math.max(1, Math.round(d.rodadas / 10)) : 0,
    frase: modos.frase ? Math.max(1, Math.round(d.rodadas / 12)) : 0,
    desenho: modos.desenho ? Math.max(1, Math.round(d.rodadas / 14)) : 0,
  };
  const tipos = APRENDER.filter((t) => modos[t]);
  const total = tipos.length ? Math.max(assuntos.length * d.porAssunto, d.rodadas - festas.x1 - festas.frase - festas.desenho) : 0;

  let sequencia = [];
  assuntos.forEach((assunto, k) => {
    const cota = Math.floor(total / assuntos.length) + (k < total % assuntos.length ? 1 : 0);
    // Todas as dela que couberem; se ela criou muitas, são sorteadas.
    const escolhidas = pilhas.get(assunto).filter((q) => q.propria && tipos.includes(q.t)).slice(0, Math.max(cota, 6));
    escolhidas.forEach((q) => usados.add(q));
    const rodizio = [...tipos.filter((t) => t === "escolha"), ...embaralhar(tipos.filter((t) => t !== "escolha"))];
    for (let sobrou = true; sobrou && escolhidas.length < cota;) {
      sobrou = false;
      for (const t of rodizio) {
        if (escolhidas.length >= cota) break;
        const q = pilhas.get(assunto).find((x) => x.t === t && !usados.has(x));
        if (q) { usados.add(q); escolhidas.push(q); sobrou = true; }
      }
    }
    // Começa leve (múltipla escolha) e evita dois tipos iguais seguidos.
    const bloco = [];
    while (escolhidas.length) {
      const anterior = bloco.at(-1)?.t;
      let i = escolhidas.findIndex((q) => (bloco.length ? q.t !== anterior : q.t === "escolha"));
      if (i < 0) i = 0;
      bloco.push(escolhidas.splice(i, 1)[0]);
    }
    sequencia.push(...bloco.map((q) => ({ ...preparar(q), assunto })));
  });

  const ordemFestas = [];
  while (festas.x1 + festas.frase + festas.desenho > 0) {
    for (const t of ["x1", "frase", "desenho"]) if (festas[t] > 0) { festas[t]--; ordemFestas.push(t); }
  }

  const criarFesta = (t, assunto) => {
    if (t === "x1") {
      const q = pegar(assunto, ["escolha"]);
      return q && { t, assunto, item: preparar(q) };
    }
    if (t === "frase") {
      const q = pegar(assunto, ["frase"]);
      return q && { t, assunto, p: q.p, partes: preparar(q).partes, dica: q.dica, propria: q.propria };
    }
    const proprio = pilhas.get(assunto).find((q) => q.t === "desenho" && !usados.has(q));
    if (proprio) { usados.add(proprio); return { ...proprio, assunto }; }
    const grupo = /hífen|formação/i.test(assunto) ? "compostas" : /antônimo/i.test(assunto) ? "antonimos" : "expressoes";
    const livres = DESENHOS[grupo].filter(([p]) => !usados.has(p));
    const [p, dica] = sortear(livres.length ? livres : DESENHOS[grupo]);
    usados.add(p);
    return { t, assunto, p, dica };
  };

  const rodadas = [...sequencia];
  for (let j = ordemFestas.length - 1; j >= 0; j--) {
    const pos = Math.round(((j + 1) * sequencia.length) / (ordemFestas.length + 1));
    const assunto = sequencia[Math.max(0, pos - 1)]?.assunto || assuntos[j % assuntos.length];
    const festa = criarFesta(ordemFestas[j], assunto);
    if (festa) rodadas.splice(pos, 0, festa);
  }

  // Uma rodada surpresa valendo o dobro, já na segunda metade.
  if (sequencia.length >= 6) {
    const meio = rodadas.slice(Math.floor(rodadas.length * 0.55)).filter((r) => APRENDER.includes(r.t));
    if (meio.length) sortear(meio).turbo = true;
  }

  if (modos.chefao) {
    const golpes = [];
    const noChefe = new Set();
    const serve = (q) => ["escolha", "certo"].includes(q.t) && !noChefe.has(q);
    for (let i = 0; i < d.chefe; i++) {
      const assunto = assuntos[Math.floor((i * assuntos.length) / d.chefe)];
      // Se acabarem as inéditas, o Chefão revisa as que já apareceram.
      const q = pegar(assunto, ["escolha", "certo"]) || assuntos.flatMap((a) => pilhas.get(a)).find(serve);
      if (!q) break;
      noChefe.add(q);
      golpes.push({ t: "chefao", assunto, item: preparar(q) });
    }
    golpes.forEach((g, k) => Object.assign(g, { k, K: golpes.length }));
    rodadas.push(...golpes);
  }
  return rodadas;
}

const estimarMinutos = (rodadas) => Math.round(rodadas.reduce((s, r) => s + MINUTOS[r.t], 0));
