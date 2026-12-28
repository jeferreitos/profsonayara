// Para criar ou mudar perguntas, edite este arquivo.
// "certa" é a posição da resposta correta, contando a partir de 0.
const q = (p, op, certa, dica) => ({ p, op, certa, dica });

const TEMAS = [
  {
    nome: "Emprego do hífen",
    perguntas: [
      q("Qual está escrita corretamente?", ["microondas", "micro-ondas", "micro ondas", "microndas"], 1, "Vogais iguais se separam com hífen: micro-ondas."),
      q("Qual está escrita corretamente?", ["auto-escola", "auto escola", "autoescola", "autoscola"], 2, "Vogais diferentes se juntam: autoescola."),
      q("Qual está escrita corretamente?", ["antissocial", "anti-social", "antisocial", "anti social"], 0, "Prefixo terminado em vogal + s: dobra o s e junta."),
      q("Qual está escrita corretamente?", ["superhomem", "super homem", "superomem", "super-homem"], 3, "Antes de palavra iniciada por h, usa-se hífen."),
      q("Qual está escrita corretamente?", ["infra-estrutura", "infraestrutura", "infra estrutura", "infrestrutura"], 1, "Vogais diferentes se juntam."),
      q("Qual está escrita corretamente?", ["contraataque", "contra ataque", "contra-ataque", "contratáque"], 2, "Vogais iguais se separam com hífen."),
      q("Qual está escrita corretamente?", ["inter-regional", "interregional", "inter regional", "interegional"], 0, "Consoantes iguais se separam: inter-regional."),
      q("Qual está escrita corretamente?", ["exaluno", "ex aluno", "exalluno", "ex-aluno"], 3, "Com “ex-” (que já foi), sempre há hífen."),
    ],
  },
  {
    nome: "Sujeito, predicado e objetos",
    perguntas: [
      q("Em “Os alunos da turma chegaram cedo”, qual é o sujeito?", ["cedo", "Os alunos da turma", "da turma", "chegaram cedo"], 1, "Quem chegou cedo? Os alunos da turma."),
      q("Em “Choveu muito ontem”, o sujeito é:", ["simples", "oculto", "inexistente", "indeterminado"], 2, "Verbos de fenômenos da natureza não têm sujeito."),
      q("Em “Falaram mal do filme”, o sujeito é:", ["indeterminado", "simples", "composto", "inexistente"], 0, "Verbo na 3ª pessoa do plural sem referência a quem fez."),
      q("Qual frase tem predicado nominal?", ["Ana correu no parque.", "Ana comprou um livro.", "Ana chegou.", "Ana está cansada."], 3, "Predicado nominal: verbo de ligação + predicativo."),
      q("Qual frase tem predicado verbal?", ["O céu está azul.", "O menino chutou a bola.", "A prova parecia fácil.", "Ele é meu amigo."], 1, "O núcleo do predicado verbal é um verbo de ação."),
      q("Em “Comprei um caderno”, “um caderno” é:", ["sujeito", "objeto indireto", "objeto direto", "predicativo"], 2, "Completa o verbo sem preposição."),
      q("Em “Preciso de ajuda”, “de ajuda” é:", ["objeto indireto", "objeto direto", "sujeito", "predicativo"], 0, "Completa o verbo com preposição."),
      q("Em “Entreguei o trabalho ao professor”, o objeto indireto é:", ["Entreguei", "o trabalho", "o professor entregou", "ao professor"], 3, "Entreguei o quê? O trabalho (OD). A quem? Ao professor (OI)."),
    ],
  },
  {
    nome: "Predicado verbo-nominal e predicativo do objeto",
    perguntas: [
      q("Qual frase tem predicado verbo-nominal?", ["Os alunos saíram da sala.", "Os alunos saíram felizes.", "Os alunos estão felizes.", "Os alunos fizeram a prova."], 1, "Há ação (saíram) e estado (felizes)."),
      q("Quantos núcleos tem o predicado verbo-nominal?", ["Nenhum", "Um", "Dois", "Quatro"], 2, "Um verbo e um nome."),
      q("Em “O juiz considerou o réu culpado”, “culpado” é:", ["predicativo do objeto", "predicativo do sujeito", "objeto direto", "sujeito"], 0, "“Culpado” qualifica o objeto “o réu”."),
      q("Em “O menino voltou cansado”, “cansado” é:", ["objeto direto", "objeto indireto", "predicativo do objeto", "predicativo do sujeito"], 3, "Quem estava cansado? O menino, que é o sujeito."),
      q("Em qual frase há predicativo do objeto?", ["Ela chegou atrasada.", "Achei o filme emocionante.", "O filme é emocionante.", "Assisti ao filme ontem."], 1, "“Emocionante” é uma qualidade dada ao objeto “o filme”."),
      q("Em “A turma elegeu Pedro representante”, o predicativo do objeto é:", ["A turma", "Pedro", "representante", "elegeu"], 2, "“Representante” se refere a “Pedro”, o objeto direto."),
      q("“Os torcedores assistiram ao jogo ___.” Qual palavra forma predicado verbo-nominal?", ["nervosos", "ontem", "lá", "novamente"], 0, "“Nervosos” indica o estado do sujeito; as outras são advérbios."),
    ],
  },
  {
    nome: "Vozes verbais",
    perguntas: [
      q("“O gato derrubou o vaso.” A voz do verbo é:", ["passiva", "ativa", "reflexiva", "recíproca"], 1, "O sujeito pratica a ação."),
      q("“O vaso foi derrubado pelo gato.” A voz é:", ["ativa", "reflexiva", "passiva analítica", "passiva sintética"], 2, "Verbo ser + particípio."),
      q("“Vendem-se casas.” A voz é:", ["passiva sintética", "ativa", "passiva analítica", "reflexiva"], 0, "Verbo + “se”; equivale a “Casas são vendidas”."),
      q("“A menina se penteou.” A voz é:", ["passiva", "ativa", "recíproca", "reflexiva"], 3, "Ela pratica e recebe a ação."),
      q("“Os amigos se abraçaram.” A voz é:", ["passiva", "reflexiva recíproca", "passiva sintética", "ativa sem sujeito"], 1, "Um abraçou o outro."),
      q("Passe para a voz passiva: “Os alunos fizeram o cartaz.”", ["O cartaz fez os alunos.", "Fizeram o cartaz.", "O cartaz foi feito pelos alunos.", "O cartaz é feito pelos alunos."], 2, "O tempo verbal se mantém: fizeram → foi feito."),
      q("Em “Precisa-se de vendedores”, temos:", ["sujeito indeterminado", "voz passiva sintética", "voz reflexiva", "sujeito simples"], 0, "Há preposição “de”: não dá para passar à passiva analítica."),
      q("Em “A carta foi escrita por Maria”, “por Maria” é:", ["sujeito", "objeto direto", "predicativo", "agente da passiva"], 3, "Quem pratica a ação na voz passiva."),
    ],
  },
  {
    nome: "Orações coordenadas",
    perguntas: [
      q("“Estudei, mas não entendi.” A segunda oração é:", ["aditiva", "adversativa", "alternativa", "conclusiva"], 1, "“Mas” indica oposição."),
      q("“Cheguei em casa e tomei banho.” A segunda oração é:", ["explicativa", "adversativa", "aditiva", "conclusiva"], 2, "“E” indica soma."),
      q("“Ou você estuda, ou joga.” As orações são:", ["alternativas", "aditivas", "adversativas", "explicativas"], 0, "“Ou… ou” indica escolha."),
      q("“Choveu muito, portanto o jogo foi cancelado.” A segunda oração é:", ["explicativa", "aditiva", "adversativa", "conclusiva"], 3, "“Portanto” apresenta uma conclusão."),
      q("“Não grite, que o bebê está dormindo.” A segunda oração é:", ["conclusiva", "explicativa", "alternativa", "aditiva"], 1, "Explica o motivo do pedido."),
      q("“Cheguei, vi, venci.” As orações são coordenadas:", ["sindéticas aditivas", "sindéticas conclusivas", "assindéticas", "subordinadas"], 2, "Assindéticas: sem conjunção."),
      q("Qual conjunção indica oposição?", ["porém", "logo", "ou", "nem"], 0, "Porém, mas, contudo, todavia: adversativas."),
    ],
  },
  {
    nome: "Orações subordinadas substantivas",
    perguntas: [
      q("“Espero que você venha.” “Que você venha” é:", ["subjetiva", "objetiva direta", "objetiva indireta", "predicativa"], 1, "Completa “espero” sem preposição."),
      q("“É importante que todos participem.” “Que todos participem” é:", ["objetiva direta", "apositiva", "subjetiva", "predicativa"], 2, "Funciona como sujeito de “é importante”."),
      q("“Preciso de que me ajudem.” “De que me ajudem” é:", ["objetiva indireta", "objetiva direta", "completiva nominal", "subjetiva"], 0, "Completa o verbo com preposição."),
      q("“Tenho certeza de que vai dar certo.” “De que vai dar certo” é:", ["objetiva indireta", "predicativa", "apositiva", "completiva nominal"], 3, "Completa um nome: “certeza”."),
      q("“Meu desejo é que você seja feliz.” “Que você seja feliz” é:", ["subjetiva", "predicativa", "objetiva direta", "apositiva"], 1, "É o predicativo, depois do verbo ser."),
      q("“Só quero uma coisa: que você volte.” “Que você volte” é:", ["objetiva direta", "subjetiva", "apositiva", "completiva nominal"], 2, "Explica o termo “uma coisa”."),
      q("Qual palavra pode substituir uma oração subordinada substantiva?", ["isso", "quando", "muito", "embora"], 0, "Truque: troque a oração por “isso”."),
    ],
  },
];
