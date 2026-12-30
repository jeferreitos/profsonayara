DESAFIOS["Tipos de sujeito, oração sem sujeito e predicativo"] = {
  m: [
    ["Em “Existem muitos jogos bons”, o sujeito é:", "muitos jogos bons|inexistente|indeterminado|oculto", "“Existir” tem sujeito e concorda com ele."],
    ["Em “Há muitos jogos bons”, o sujeito é:", "inexistente|muitos jogos bons|indeterminado|composto", "“Haver” = existir não tem sujeito."],
    ["Qual frase tem sujeito indeterminado?", "Roubaram meu lanche!|Roubamos a cena.|Chove muito.|O gato roubou o lanche.", "Não se sabe (ou não se diz) quem foi."],
  ],
  vc: [
    ["“Nevou na serra” é uma oração sem sujeito.", true, "Fenômeno da natureza."],
    ["“Fizeram barulho a noite toda” tem sujeito indeterminado.", true, "3ª do plural sem dizer quem."],
    ["Em “Faz três anos que moro aqui”, o sujeito de “faz” é “três anos”.", false, "“Fazer” indicando tempo não tem sujeito."],
    ["Em “Estudamos muito”, o sujeito é desinencial (nós).", true, "A terminação revela."],
    ["“Ficar” pode ser um verbo de ligação.", true, "“Ela ficou feliz.”"],
    ["Em “Rosas e cravos enfeitam a praça”, o sujeito é simples.", false, "Dois núcleos: composto."],
    ["“São duas horas” é uma oração sem sujeito.", true, "“Ser” indicando hora é impessoal."],
  ],
  rx: [
    ["Toque no sujeito composto.", "[Arroz e feijão] formam a dupla perfeita.", "Dois núcleos."],
    ["Toque no predicativo do sujeito.", "A prova estava [difícil].", "Qualidade do sujeito."],
    ["Toque no verbo de ligação.", "Meu irmão [anda] cansado.", "“Anda” aqui liga o sujeito ao estado."],
    ["Toque no verbo impessoal.", "[Choveu] a semana inteira.", "Não tem sujeito."],
    ["Toque no sujeito.", "Nasceram [dois filhotes] no quintal.", "O que nasceu? Dois filhotes."],
    ["Toque no verbo que deixa a oração sem sujeito.", "Na sala [há] trinta cadeiras.", "“Haver” = existir."],
  ],
  frase: [
    ["Monte uma fofoca com sujeito indeterminado.", ["Disseram que|Falaram que|Andam dizendo que|*O porteiro disse que|*Nós dissemos que|*Ela falou que", "o diretor|a merendeira|o professor de Matemática", "dança balé escondido.|tem um jacaré em casa.|canta pagode no banheiro."], "Sujeito indeterminado: verbo na 3ª pessoa do plural sem dizer quem."],
    ["Descreva um dia muito estranho só com orações sem sujeito.", ["Choveu muito,|Ventou demais,|Nevou na quadra,|*O céu desabou,|*O vento soprou,|*A neve caiu,", "fez um calor de rachar|havia pombos no teto|*fizeram um calor de rachar|*haviam pombos no teto|*os pombos invadiram o teto", "e já era meio-dia.|e anoiteceu cedo.|*e a noite chegou.|*e o relógio parou."], "Fenômenos da natureza, “haver” (existir) e “fazer” (tempo) não têm sujeito."],
  ],
};

DESAFIOS["Plural de ter, vir, ver, crer, ler e dar"] = {
  m: [
    ["“Eles ___ de longe e ___ tudo.”", "vêm / veem|vem / vêem|veem / vêm|vêm / vêem", "Vir: vêm. Ver: veem."],
    ["O plural de “ele mantém” é:", "eles mantêm|eles mantem|eles manteêm|eles mantéem", "Derivados de “ter” seguem a regra."],
  ],
  vc: [
    ["“Eles vêm de carro” está escrito certo.", true, "Vir no plural: vêm."],
    ["“Eles vem de carro” está escrito certo.", false, "Falta o acento: vêm."],
    ["“Elas têem razão” está escrito certo.", false, "É “têm”."],
    ["“Os alunos leem muito” está escrito certo.", true, "“Leem” não tem acento."],
    ["“Elas veêm o filme” está escrito certo.", false, "É “veem”."],
    ["“Que eles deem o melhor!” está escrito certo.", true, "“Deem” sem acento."],
    ["“Eles creem em fantasmas” está escrito certo.", true, "“Creem” sem acento."],
  ],
  erro: [
    ["Os meus amigos *tem* um canal de vídeos.", "têm", "Plural de “tem”."],
    ["Elas *vem* aqui todo sábado.", "vêm", "Plural de “vem”."],
    ["Os turistas *vêem* o pôr do sol.", "veem", "“Veem” não tem acento."],
    ["Eles *lêem* mangá o dia todo.", "leem", "“Leem” não tem acento."],
    ["Ela não *têm* medo de nada.", "tem", "Singular: sem acento."],
    ["Espero que os juízes *dêem* nota dez.", "deem", "“Deem” não tem acento."],
    ["Ele *vêm* de bicicleta.", "vem", "Singular: sem acento."],
  ],
  dig: [
    ["Ele vem → Eles ___", "vêm", "Com acento."],
    ["Ela vê → Elas ___", "veem", "Dois “e”, sem acento."],
    ["Ele tem → Eles ___", "têm", "Com acento."],
    ["Ela crê → Elas ___", "creem", "Sem acento."],
    ["Ele lê → Eles ___", "leem", "Sem acento."],
    ["Que ele dê → Que eles ___", "deem", "Sem acento."],
    ["Ele contém → Eles ___", "contêm", "Derivado de “ter”."],
  ],
  frase: [
    ["Conte o que os ETs encontram na Terra.", ["Quando os ETs vêm à Terra,|*Quando os ETs veem à Terra,|*Quando os ETs vem à Terra,", "eles veem|*eles vêem|*eles vêm", "gente tomando sol de meia.|pombos mandando no mundo.|fila para comprar coxinha."], "Vir: eles vêm. Ver: eles veem (sem acento)."],
    ["Espalhe um boato escrevendo os verbos certos.", ["Dizem que eles têm|*Dizem que eles tem|*Dizem que eles têem", "um porão cheio de gelatina|um sósia do diretor|um mapa do tesouro", "e creem que ninguém sabe.|e leem tudo sobre isso.|*e crêem que ninguém sabe.|*e lêem tudo sobre isso."], "Eles têm (com acento); creem e leem (sem acento)."],
  ],
};

DESAFIOS["Predicado e transitividade verbal"] = {
  m: [
    ["Em “Obedeça às regras”, o verbo é:", "transitivo indireto|transitivo direto|intransitivo|de ligação", "Obedecer A alguma coisa."],
    ["Em “O vento quebrou a janela”, o verbo é:", "transitivo direto|intransitivo|transitivo indireto|de ligação", "Quebrou o quê?"],
    ["Em “Ela continua animada”, o verbo é:", "de ligação|intransitivo|transitivo direto|transitivo indireto", "Liga o sujeito a um estado."],
  ],
  vc: [
    ["Em “O gigante dormiu”, o verbo é intransitivo.", true, "Não precisa de complemento."],
    ["Em “Assisti ao jogo”, o verbo é transitivo direto.", false, "Assistir A (ver): indireto."],
    ["Em “Ele comprou pão”, “comprar” é transitivo direto.", true, "Comprou o quê? Pão."],
    ["Em “Ela parece feliz”, “parecer” é intransitivo.", false, "É verbo de ligação."],
    ["Em “Precisamos de férias”, “precisar” é transitivo indireto.", true, "Precisar DE."],
    ["O predicado verbal tem um verbo como núcleo.", true, "Verbo de ação."],
  ],
  rx: [
    ["Toque no verbo intransitivo.", "O bebê [nasceu] de madrugada.", "Não pede complemento."],
    ["Toque no complemento do verbo.", "Os fãs aplaudiram [a cantora].", "Aplaudiram quem?"],
    ["Toque no predicado inteiro.", "O céu [está cinzento].", "Predicado nominal."],
    ["Toque no objeto indireto.", "Eu confio [em você].", "Confiar EM alguém."],
    ["Toque no verbo transitivo direto e indireto.", "Marina [emprestou] o livro ao colega.", "Emprestar algo a alguém."],
  ],
  monta: [
    ["Ordem: sujeito → verbo → objeto direto → objeto indireto", "o carteiro|entregou|a caixa|ao porteiro", "Entregar algo a alguém."],
  ],
  frase: [
    ["Monte um minidrama com um verbo que pede dois objetos.", ["O vampiro|A sogra|O palhaço", "deu|emprestou|mostrou|*chorou|*nasceu|*desmaiou", "a dentadura|o segredo|um abacaxi", "ao coveiro.|à noiva.|para o fantasma.|*chorando.|*no escuro.|*de repente."], "Verbo transitivo direto e indireto: deu algo a alguém."],
    ["Monte a frase mais curta e dramática com um verbo intransitivo.", ["O dragão|Minha mãe|O Wi-Fi", "morreu.|chegou.|sumiu.|*fez.|*entregou.|*precisava."], "O verbo intransitivo não precisa de complemento."],
  ],
};

DESAFIOS["Porque, porquê, por que e por quê"] = {
  m: [
    ["“Diga-me ___ você está triste.”", "por que|porque|porquê|por quê", "Pergunta indireta: separado."],
    ["“Ele sumiu. Ninguém sabe ___.”", "por quê|porque|porquê|por que", "No fim da frase: separado e com acento."],
  ],
  vc: [
    ["“Por que você chorou?” está escrito certo.", true, "Pergunta: separado."],
    ["“Chorei por que o filme era triste” está escrito certo.", false, "Resposta: “porque”."],
    ["“Você está rindo por quê?” está escrito certo.", true, "No fim: com acento."],
    ["“Explique-me o porque disso” está escrito certo.", false, "Depois de artigo: “o porquê”."],
    ["“Não sei por que ele saiu” está escrito certo.", true, "Equivale a “por qual motivo”."],
    ["“Fui embora porquê estava tarde” está escrito certo.", false, "É “porque”."],
    ["“Esse é o ideal por que lutamos” está escrito certo.", true, "Equivale a “pelo qual”."],
  ],
  erro: [
    ["Não fui *porquê* estava doente.", "porque", "Explicação: junto e sem acento."],
    ["*Porque* você não respondeu?", "Por que", "Pergunta: separado."],
    ["Ela faltou e ninguém sabe o *porque*.", "porquê", "Substantivo: junto com acento."],
    ["Você está tão quieto, *porque*?", "por quê", "No fim da pergunta."],
    ["Quero saber *porque* a aula acabou.", "por que", "Pergunta indireta."],
  ],
  dig: [
    ["Complete: “___ o céu é azul?”", "por que", "Pergunta: separado."],
    ["Complete: “Saí de casa ___ fazia muito calor.”", "porque", "Explicação: junto."],
    ["Complete: “Ninguém entende o ___ dessa confusão.”", "porquê", "Depois de artigo."],
    ["Complete: “Ela foi embora e não disse ___.”", "por quê", "No fim da frase."],
  ],
  frase: [
    ["Faça a pergunta mais filosófica do universo e responda.", ["Por que|*Porque|*Por quê", "o pombo anda balançando a cabeça?|a segunda-feira existe?|o pão cai com a manteiga para baixo?", "Porque sim,|Porque o universo quis,|*Por que sim,|*Porquê o universo quis,", "ora.|meu caro.|e pronto."], "Pergunta: por que. Resposta: porque."],
    ["Monte o diálogo relâmpago que termina em pergunta.", ["— Hoje não tem recreio.|— O diretor virou sapo.|— A prova foi cancelada.", "— Mas|— Ué,", "por quê?|*por que?|*porque?|*porquê?"], "No fim da frase, antes da pontuação: por quê."],
  ],
};

DESAFIOS["Concordância nominal"] = {
  m: [
    ["“Elas ___ fizeram a redação.”", "mesmas|mesmo|mesma|mesmos", "Concorda com “elas”."],
    ["“As frutas e os legumes estavam ___.”", "fresquinhos|fresquinhas|fresquinho|fresquinha", "Masculino e feminino juntos: plural masculino."],
    ["“Quero ___ porção de batata.”", "meia|meio|meios|meias", "“Meia” = metade, concorda com “porção”."],
    ["“Agora estamos ___.”", "quites|quite|quitos|quita", "Concorda com “nós”."],
  ],
  vc: [
    ["“É meio-dia e meia” está certo.", true, "Meia (hora)."],
    ["“Ela mesmo fez o bolo” está certo.", false, "“Ela mesma”."],
    ["Uma menina agradecendo com “muito obrigado” está certo.", false, "Ela diz “obrigada”."],
    ["“Seguem anexas as fotos” está certo.", true, "Concorda com “fotos”."],
    ["“Bastantes alunos faltaram” está certo.", true, "“Bastantes” = muitos."],
    ["“A menina está meia triste” está certo.", false, "“Meio” (um pouco) não varia."],
    ["“É proibido entrada” está certo.", true, "Sem artigo, fica no masculino."],
  ],
  erro: [
    ["Ela ficou *meia* chateada.", "meio", "Advérbio não varia."],
    ["A entrada é *proibido*.", "proibida", "Com artigo, concorda."],
    ["Elas fizeram tudo *sozinha*.", "sozinhas", "Concorda com “elas”."],
    ["Seguem *anexo* as notas.", "anexas", "Concorda com “as notas”."],
    ["Havia *menas* gente hoje.", "menos", "“Menas” não existe."],
    ["Elas sorriram: “Muito *obrigado*!”", "obrigadas", "Mais de uma menina."],
    ["Comprei *meio* dúzia de ovos.", "meia", "Meia dúzia."],
  ],
  dig: [
    ["Complete: “Elas ___ pintaram a sala.” (mesmo)", "mesmas", "Concorda com “elas”."],
    ["Complete: “Estou ___ cansada.” (um pouco)", "meio", "Não varia."],
    ["Complete: “Seguem ___ os recibos.” (anexo)", "anexos", "Concorda com “recibos”."],
  ],
  frase: [
    ["Monte o anúncio da loja esquisita com a concordância certa.", ["Vendemos meia melancia.|Vendemos meio jacaré.|*Vendemos meio melancia.|*Vendemos meia jacaré.", "Segue anexa a foto.|Segue anexo o boleto.|*Segue anexo a foto.|*Segue anexa o boleto.", "É proibida a entrada de pombos.|É proibido entrada de unicórnios.|*É proibido a entrada de pombos.|*É proibida entrada de unicórnios."], "Meio e anexo concordam com o nome; “é proibida” só quando há artigo."],
    ["Descreva um look com os adjetivos concordando.", ["Hoje vesti uma calça rasgada,|Hoje vesti uma blusa amarela,|*Hoje vesti uma calça rasgado,|*Hoje vesti uma blusa amarelo,", "um chapéu torto|um casaco felpudo|*um chapéu torta|*um casaco felpuda", "e meias coloridas.|e botas enormes.|*e meias coloridos.|*e botas enorme."], "O adjetivo concorda em gênero e número com o substantivo."],
  ],
};

DESAFIOS["Concordância verbal"] = {
  m: [
    ["“___ muitos anos que não te vejo.”", "Faz|Fazem|Fazemos|Fizeram", "Tempo decorrido: singular."],
    ["“Os Estados Unidos ___ muitos turistas.”", "recebem|recebe|recebemos|recebeu", "Com artigo no plural, verbo no plural."],
    ["“___-se de problemas graves.”", "Trata|Tratam|Tratamos|Tratem", "Com preposição, fica no singular."],
  ],
  vc: [
    ["“Houveram muitos problemas” está certo.", false, "É “houve”."],
    ["“Faz dez anos que isso aconteceu” está certo.", true, "“Fazer” de tempo não varia."],
    ["“A gente vamos ao cinema” está certo.", false, "“A gente vai”."],
    ["“Existem várias opções” está certo.", true, "“Existir” concorda."],
    ["“Mais de um aluno faltou” está certo.", true, "Verbo no singular."],
    ["“Somos nós que decidimos” está certo.", true, "Concorda com “nós”."],
    ["“Fazem muitos anos que não o vejo” está certo.", false, "É “faz”."],
  ],
  erro: [
    ["*Haviam* vinte pessoas na fila.", "Havia", "“Haver” = existir não varia."],
    ["*Fazem* duas semanas que não chove.", "Faz", "Tempo decorrido."],
    ["A gente *vamos* ganhar o jogo.", "vai", "“A gente” pede singular."],
    ["Nós *vai* à festa junina.", "vamos", "Concorda com “nós”."],
    ["*Aluga-se* bicicletas na praia.", "Alugam-se", "Bicicletas são alugadas."],
    ["Os professores *elogiou* a turma.", "elogiaram", "Sujeito no plural."],
    ["*Existe* muitas dúvidas sobre a prova.", "Existem", "“Existir” concorda."],
  ],
  dig: [
    ["Complete com “fazer”: “___ três anos que moro aqui.”", "faz", "Singular."],
    ["Complete com “haver” no passado: “___ muita gente no show.”", "havia|houve", "Sempre no singular."],
    ["Complete com “vender”: “___-se casas.”", "vendem", "Casas são vendidas."],
    ["Complete com “ser”: “Tu e eu ___ amigos.”", "somos", "Tu + eu = nós."],
  ],
  frase: [
    ["Narre o final do jogo usando “haver” e “fazer” certos.", ["Havia dez mil pessoas|Havia três cachorros no campo|*Haviam dez mil pessoas|*Haviam três cachorros no campo", "e fazia duas horas|e já fazia cem minutos|*e faziam duas horas|*e já faziam cem minutos", "que o goleiro cochilava.|que a bola tinha sumido.|que o juiz procurava o apito."], "Haver (existir) e fazer (tempo) ficam no singular."],
    ["Monte a manchete em que o verbo concorda com “nós”.", ["Nós|Eu e minha avó|Tu e eu|*A gente|*Eles|*A turma", "salvamos|*salvaram|*salvou", "o mundo com um chinelo.|o planeta de uma coxinha gigante.|a escola do apagão."], "Nós, eu e ela, tu e eu → salvamos."],
  ],
};

DESAFIOS["Há ou a"] = {
  m: [
    ["“___ anos que espero uma aula assim!”", "Há|A|À|Ah", "Tempo que já passou."],
    ["“Estamos ___ poucos dias das férias.”", "a|há|à|ah", "Falta tempo: futuro."],
  ],
  vc: [
    ["“Há muito tempo não chove” está certo.", true, "Tempo passado."],
    ["“Daqui há pouco eu volto” está certo.", false, "Futuro: “a”."],
    ["“Moro a dois quarteirões da escola” está certo.", true, "Distância: “a”."],
    ["“A prova foi a uma semana” está certo.", false, "Passado: “há”."],
    ["“Há vagas” está certo.", true, "Existem vagas."],
    ["“Daqui a um mês viajo” está certo.", true, "Futuro."],
    ["Dizer “há dez anos atrás” é redundante.", true, "“Há” já indica passado."],
  ],
  erro: [
    ["Não o vejo *a* meses.", "há", "Tempo passado."],
    ["Daqui *há* uma hora começa o filme.", "a", "Futuro."],
    ["A farmácia fica *há* cem metros.", "a", "Distância."],
    ["*A* muitas coisas para fazer hoje.", "Há", "Existem."],
    ["Chegaremos daqui *há* pouco.", "a", "Futuro."],
  ],
  dig: [
    ["Complete: “___ dois dias eu te liguei.”", "há", "Passado."],
    ["Complete: “O show será daqui ___ cinco dias.”", "a", "Futuro."],
    ["Complete: “A praia fica ___ um quilômetro.”", "a", "Distância."],
    ["Complete: “___ alguém aí?”", "há", "Existe."],
  ],
  frase: [
    ["Conte uma história com passado e futuro sem confundir “há” e “a”.", ["Há dois anos|Há um século|*A dois anos|*À um século", "virei astronauta,|adotei um dinossauro,|aprendi a voar,", "e daqui a um mês|e daqui a dez anos|*e daqui há um mês|*e daqui há dez anos", "serei rei.|vou morar na Lua.|abro uma pastelaria."], "Há = tempo que passou. A = tempo que vai chegar."],
    ["Monte a mensagem vinda do futuro.", ["Aqui de 2099,|Direto do futuro,", "há robôs dando aula|há carros voadores|*a robôs dando aula|*à carros voadores", "há muitos anos,|há décadas,|*a muitos anos,|*à décadas,", "e você chega aqui daqui a pouco.|e a prova começa daqui a oitenta anos.|*e você chega aqui daqui há pouco.|*e a prova começa daqui há oitenta anos."], "Há = existe ou já passou. A = futuro."],
  ],
};

// Temas de desenho: [o que desenhar, explicação que aparece depois]
const DESENHOS = {
  expressoes: [
    ["Engolir um sapo", "Aguentar calado algo desagradável."],
    ["Chorar sobre o leite derramado", "Lamentar o que já não tem volta."],
    ["Chover canivetes", "Chover muito forte."],
    ["Pagar o pato", "Levar a culpa pelos outros."],
    ["Pisar na bola", "Cometer um erro."],
    ["Quebrar um galho", "Ajudar a resolver um problema."],
    ["Descascar um abacaxi", "Resolver uma situação difícil."],
    ["Encher linguiça", "Enrolar, falar sem dizer nada."],
    ["Tempestade em copo d’água", "Exagerar um problema pequeno."],
    ["Estar com a cabeça nas nuvens", "Estar distraído."],
    ["Soltar os cachorros", "Falar com muita raiva."],
    ["Dar uma mãozinha", "Ajudar alguém."],
    ["Ficar com a pulga atrás da orelha", "Desconfiar."],
    ["Ser cara de pau", "Não ter vergonha."],
    ["Ficar de queixo caído", "Ficar muito surpreso."],
    ["Botar a boca no trombone", "Contar para todo mundo."],
    ["Dar um gelo em alguém", "Ignorar de propósito."],
    ["Cair a ficha", "Finalmente entender."],
    ["Tirar o cavalinho da chuva", "Desistir de esperar algo."],
    ["Enfiar o pé na jaca", "Exagerar."],
  ],
  compostas: [
    ["Um beija-flor", "Composta por justaposição, com hífen."],
    ["Um peixe-espada", "Dois substantivos ligados por hífen."],
    ["Um porco-espinho", "Nome de animal composto: com hífen."],
    ["Um cavalo-marinho", "Nome de animal composto: com hífen."],
    ["Um arco-íris", "Composta por justaposição."],
    ["Uma couve-flor", "Dois substantivos, um hífen."],
    ["Um guarda-roupa", "Verbo + substantivo, com hífen."],
    ["Um bicho-preguiça", "Nome de animal composto: com hífen."],
    ["Um girassol", "Composta por justaposição, sem hífen."],
    ["Um paraquedas", "Perdeu o hífen com o Acordo Ortográfico."],
  ],
  antonimos: [
    ["Quente × frio", "Antônimos: sentidos opostos."],
    ["Alegria × tristeza", "Antônimos: sentidos opostos."],
    ["Cheio × vazio", "Antônimos: sentidos opostos."],
    ["Barulho × silêncio", "Antônimos: sentidos opostos."],
    ["Começo × fim", "Antônimos: sentidos opostos."],
    ["Coragem × medo", "Antônimos: sentidos opostos."],
  ],
};
