const banco = supabase.createClient(CONFIG.url, CONFIG.chave);
const $ = (s) => document.querySelector(s);

// Cria um elemento. Textos entram sempre como texto, nunca como HTML.
function el(tag, props = {}, ...filhos) {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...filhos);
  return e;
}
const mostrar = (...filhos) => $("#tela").replaceChildren(...filhos);

// "sala-X": só a professora transmite. "resp-X": só os alunos transmitem.
// Assim um celular não recebe as respostas dos outros.
const nomeSala = (c) => `sala-${c}`;
const nomeRespostas = (c) => `resp-${c}`;
