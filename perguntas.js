// Para criar ou mudar perguntas, edite este arquivo.
// "certa" é a posição da resposta correta, contando a partir de 0.
const TEMAS = [
  {
    nome: "Mas, mais, porquês e companhia",
    perguntas: [
      { p: "Estudei muito, ___ a prova estava difícil.", op: ["mas", "mais", "más", "mais que"], certa: 0, dica: "“Mas” indica oposição, como “porém”." },
      { p: "Quero ___ um pedaço de bolo.", op: ["mas", "mais", "más", "mãs"], certa: 1, dica: "“Mais” indica quantidade, o contrário de “menos”." },
      { p: "___ você não veio à festa?", op: ["Porque", "Porquê", "Por que", "Por quê"], certa: 2, dica: "Em perguntas, no começo da frase: “por que”." },
      { p: "Você está rindo ___?", op: ["por que", "porque", "porquê", "por quê"], certa: 3, dica: "No fim da frase, antes da pontuação: “por quê”." },
      { p: "Ninguém sabe o ___ da confusão.", op: ["porquê", "por que", "porque", "por quê"], certa: 0, dica: "Depois de artigo é substantivo: “o porquê”." },
      { p: "___ dois anos que não o vejo.", op: ["A", "Há", "À", "Ah"], certa: 1, dica: "Tempo passado: “há”, do verbo haver." },
      { p: "Ele se comportou muito ___ na aula.", op: ["mau", "maus", "mal", "má"], certa: 2, dica: "“Mal” é o contrário de “bem”; “mau”, de “bom”." },
      { p: "___ você vai com tanta pressa?", op: ["Onde", "Aonde", "Donde", "Em que"], certa: 1, dica: "Com verbo de movimento (ir a): “aonde”." },
    ],
  },
  {
    nome: "Crase",
    perguntas: [
      { p: "Vou ___ escola de bicicleta.", op: ["a", "à", "há", "ah"], certa: 1, dica: "Ir a + a escola = à." },
      { p: "Começou ___ chover.", op: ["à", "há", "a", "á"], certa: 2, dica: "Não há crase antes de verbo." },
      { p: "A aula começa ___ 7 horas.", op: ["as", "às", "há", "a"], certa: 1, dica: "Horas determinadas levam crase." },
      { p: "Entreguei o trabalho ___ ela.", op: ["à", "há", "a", "às"], certa: 2, dica: "Não há crase antes de pronome pessoal." },
      { p: "Fizemos um passeio ___ cavalo.", op: ["à", "a", "há", "às"], certa: 1, dica: "Não há crase antes de palavra masculina." },
      { p: "Ele saiu ___ pressas.", op: ["as", "a", "às", "há"], certa: 2, dica: "Locução feminina: “às pressas”." },
    ],
  },
  {
    nome: "Figuras de linguagem",
    perguntas: [
      { p: "“Já te avisei um milhão de vezes!”", op: ["Metáfora", "Hipérbole", "Eufemismo", "Antítese"], certa: 1, dica: "Hipérbole é o exagero proposital." },
      { p: "“Meu quarto é um campo de batalha.”", op: ["Comparação", "Ironia", "Metáfora", "Onomatopeia"], certa: 2, dica: "Metáfora compara sem usar “como”." },
      { p: "“O vento sussurrava segredos.”", op: ["Personificação", "Hipérbole", "Antítese", "Eufemismo"], certa: 0, dica: "O vento ganhou uma ação humana." },
      { p: "“Ele partiu desta para melhor.”", op: ["Ironia", "Metonímia", "Eufemismo", "Pleonasmo"], certa: 2, dica: "Eufemismo suaviza algo desagradável." },
      { p: "“Adoro Machado de Assis, li ele todo nas férias.”", op: ["Metonímia", "Antítese", "Onomatopeia", "Comparação"], certa: 0, dica: "O autor no lugar da obra: metonímia." },
      { p: "“Que lindo, você quebrou meu celular!”", op: ["Eufemismo", "Personificação", "Ironia", "Metáfora"], certa: 2, dica: "Ironia diz o contrário do que se pensa." },
    ],
  },
];
