// Sons, música, confete, reações e o vilão. Tudo é criado pelo próprio navegador.

const Som = (() => {
  let ac, saida, chiado, atual = null, relogio = null, proximo = 0, passo = 0;
  let mudo = localStorage.getItem("la-mudo") === "1";

  function ligar() {
    const Contexto = window.AudioContext || window.webkitAudioContext;
    if (!Contexto) return false;
    if (!ac) {
      ac = new Contexto();
      saida = ac.createGain();
      saida.gain.value = mudo ? 0 : 0.7;
      saida.connect(ac.destination);
      chiado = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
      const dados = chiado.getChannelData(0);
      for (let i = 0; i < dados.length; i++) dados[i] = Math.random() * 2 - 1;
    }
    if (ac.state === "suspended") ac.resume();
    return true;
  }

  const hz = (n) => 440 * 2 ** ((n - 69) / 12);

  function envelope(t, dur, vol) {
    const g = ac.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    g.connect(saida);
    return g;
  }

  function nota(freq, t, dur, { tipo = "triangle", vol = 0.2, ate } = {}) {
    const o = ac.createOscillator();
    o.type = tipo;
    o.frequency.setValueAtTime(freq, t);
    if (ate) o.frequency.exponentialRampToValueAtTime(ate, t + dur);
    o.connect(envelope(t, dur, vol));
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  function ruido(t, dur, vol, freq = 6000, tipo = "highpass") {
    const fonte = ac.createBufferSource();
    const filtro = ac.createBiquadFilter();
    fonte.buffer = chiado;
    filtro.type = tipo;
    filtro.frequency.value = freq;
    fonte.connect(filtro).connect(envelope(t, dur, vol));
    fonte.start(t, Math.random(), dur + 0.05);
  }

  const EFEITOS = {
    entrar: (t) => nota(hz(72), t, 0.14, { ate: hz(84) }),
    tic: (t) => nota(1300, t, 0.06, { tipo: "square", vol: 0.07 }),
    comecar: (t) => [60, 64, 67, 72].forEach((n, i) => nota(hz(n), t + i * 0.07, 0.2)),
    resposta: (t) => nota(hz(79), t, 0.08, { vol: 0.09 }),
    certo: (t) => [72, 76, 79, 84].forEach((n, i) => nota(hz(n), t + i * 0.08, 0.35, { vol: 0.18 })),
    surpresa: (t) => [60, 66, 72, 78, 84].forEach((n, i) => nota(hz(n), t + i * 0.06, 0.22, { tipo: "square", vol: 0.07 })),
    tambor: (t) => { for (let i = 0; i < 22; i++) ruido(t + i * 0.06, 0.07, 0.05 + i * 0.01, 1800, "bandpass"); },
    fanfarra: (t) => [[67, 0], [67, 0.15], [67, 0.3], [72, 0.45], [76, 0.75], [79, 0.9], [84, 1.1]].forEach(([n, d]) => {
      nota(hz(n), t + d, 0.45, { tipo: "sawtooth", vol: 0.08 });
      nota(hz(n - 12), t + d, 0.45, { vol: 0.14 });
    }),
    golpe: (t) => { nota(160, t, 0.35, { ate: 40, tipo: "sine", vol: 0.6 }); ruido(t, 0.22, 0.3, 900, "lowpass"); },
    explosao: (t) => { ruido(t, 1.4, 0.55, 600, "lowpass"); nota(90, t, 1.1, { ate: 30, vol: 0.45, tipo: "sine" }); },
    fugiu: (t) => [55, 54, 53, 52].forEach((n, i) => nota(hz(n), t + i * 0.25, 0.3, { tipo: "sawtooth", vol: 0.1 })),
  };

  const MUSICAS = {
    sala: { bpm: 100, acordes: [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]], batida: false, tipo: "triangle", vol: 0.06 },
    acao: { bpm: 120, acordes: [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]], batida: true, tipo: "triangle", vol: 0.04 },
    chefe: { bpm: 144, acordes: [[45, 48, 52], [41, 45, 48], [38, 41, 45], [40, 44, 47]], batida: true, tipo: "sawtooth", vol: 0.035 },
  };

  function musica(nome) {
    if (nome === atual) return;
    clearInterval(relogio);
    atual = null;
    if (!nome || !ligar()) return;
    atual = nome;
    passo = 0;
    proximo = ac.currentTime + 0.05;
    relogio = setInterval(() => {
      const m = MUSICAS[nome];
      const meia = 30 / m.bpm; // duração de uma colcheia
      if (proximo < ac.currentTime) proximo = ac.currentTime;
      while (proximo < ac.currentTime + 0.3) {
        const acorde = m.acordes[Math.floor(passo / 8) % m.acordes.length];
        const k = passo % 8;
        if (k % 4 === 0) nota(hz(acorde[0] - 12), proximo, meia * 3, { tipo: "sine", vol: 0.16 });
        nota(hz(acorde[[0, 1, 2, 1][k % 4]] + 12), proximo, meia * 0.9, { tipo: m.tipo, vol: m.vol });
        if (m.batida) {
          if (k % 4 === 0) nota(115, proximo, 0.13, { ate: 45, vol: 0.28, tipo: "sine" });
          if (k % 2 === 1) ruido(proximo, 0.04, 0.035);
          if (k === 4) ruido(proximo, 0.12, 0.07, 1600, "bandpass");
        }
        proximo += meia;
        passo++;
      }
    }, 90);
  }

  return {
    ligar,
    musica,
    tocar: (nome) => { if (ligar()) EFEITOS[nome]?.(ac.currentTime + 0.01); },
    alternarMudo() {
      mudo = !mudo;
      localStorage.setItem("la-mudo", mudo ? "1" : "0");
      if (saida) saida.gain.value = mudo ? 0 : 0.7;
      return mudo;
    },
    get mudo() { return mudo; },
  };
})();

function confete(duracao = 4000) {
  const tela = el("canvas", { class: "confete" });
  document.body.append(tela);
  tela.width = innerWidth;
  tela.height = innerHeight;
  const c = tela.getContext("2d");
  const pecas = Array.from({ length: 200 }, () => ({
    x: Math.random() * tela.width, y: -Math.random() * tela.height * 0.7,
    vx: (Math.random() - 0.5) * 3, vy: 3 + Math.random() * 4, r: 8 + Math.random() * 9,
    a: Math.random() * 6, va: (Math.random() - 0.5) * 0.3, cor: sortear(CORES),
  }));
  const fim = performance.now() + duracao;
  (function quadro() {
    c.clearRect(0, 0, tela.width, tela.height);
    for (const p of pecas) {
      p.x += p.vx; p.y += p.vy; p.a += p.va;
      c.save();
      c.translate(p.x, p.y);
      c.rotate(p.a);
      c.fillStyle = p.cor;
      c.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2);
      c.restore();
    }
    if (performance.now() < fim) requestAnimationFrame(quadro);
    else tela.remove();
  })();
}

function voarReacao(emoji, avatar) {
  const e = el("div", { class: "reacao", style: `left:${4 + Math.random() * 90}%` },
    el("span", {}, emoji), bicho(avatar));
  document.body.append(e);
  setTimeout(() => e.remove(), 3200);
}

// O vilão da rodada final: uma mancha de tinta.
function borraoSVG(derrotado = false) {
  const olhos = derrotado
    ? '<path d="M68 88l24 24M92 88l-24 24M112 88l24 24M136 88l-24 24" stroke="#fff" stroke-width="8" stroke-linecap="round"/>'
    : '<circle cx="78" cy="98" r="19" fill="#fff"/><circle cx="126" cy="98" r="19" fill="#fff"/><circle cx="83" cy="102" r="8" fill="#e11d48"/><circle cx="120" cy="102" r="8" fill="#e11d48"/><path d="M52 66l44 20M152 66l-44 20" stroke="#0b0618" stroke-width="11" stroke-linecap="round"/>';
  const boca = derrotado
    ? '<path d="M70 150q32-22 64 0" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>'
    : '<path d="M62 134q40 52 80 0z" fill="#0b0618"/><path d="M68 136l10 16 10-15 10 18 10-18 10 17 9-17 8 1-2-4H66z" fill="#fff"/>';
  return `<svg viewBox="0 0 200 200" aria-hidden="true">
    <path d="M100 14c18 0 14 28 30 34s36-22 48-6-18 28-14 44 34 14 32 34-34 8-40 24 14 36-4 44-22-22-40-20-18 30-38 28-10-30-26-36-36 16-44-2 24-22 20-40-26-14-20-32 30 0 40-12-10-36 8-44 16 24 28 18 2-34 20-34z" fill="#6d28d9" stroke="#fff" stroke-width="7" stroke-linejoin="round"/>
    <circle cx="28" cy="180" r="10" fill="#6d28d9" stroke="#fff" stroke-width="4"/><circle cx="184" cy="30" r="7" fill="#6d28d9" stroke="#fff" stroke-width="4"/>
    ${olhos}${boca}</svg>`;
}
