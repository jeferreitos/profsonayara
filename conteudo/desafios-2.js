DESAFIOS["Vírgula e conjunções na coordenação"] = {
  m: [
    ["“Não espere.” e “Não, espere.” — a segunda pede para a pessoa:", "esperar|não esperar|ir embora|correr", "A vírgula muda todo o sentido."],
    ["“Chegou tarde ___ perdeu o começo do filme.” O que completa melhor?", ", por isso|, porém|, nem|, ou", "Há uma ideia de conclusão."],
  ],
  vc: [
    ["“Os alunos, saíram mais cedo” está pontuada certo.", false, "Não se separa o sujeito do verbo."],
    ["“Pedro, feche a janela” está pontuada certo.", true, "A vírgula separa o vocativo."],
    ["“Comprei canetas, lápis e borracha” está pontuada certo.", true, "Vírgula entre os itens da lista."],
    ["“Estudei pouco porém passei” está pontuada certo.", false, "Falta vírgula antes de “porém”."],
    ["“Amanhã, se chover, não haverá jogo” está pontuada certo.", true, "A condição fica entre vírgulas."],
    ["“Vamos comer, vovó!” e “Vamos comer vovó!” dizem a mesma coisa.", false, "Sem a vírgula, a vovó vira o prato!"],
    ["“Ou vai, ou fica” está pontuada certo.", true, "Vírgula entre orações alternativas."],
  ],
  erro: [
    ["O professor de *português,* explicou tudo.", "português (sem vírgula)", "Não se separa o sujeito do verbo."],
    ["Eu *quero,* um sorvete.", "quero (sem vírgula)", "Não se separa o verbo do complemento."],
    ["A menina da sala ao *lado,* ganhou o prêmio.", "lado (sem vírgula)", "O sujeito inteiro vai junto do verbo."],
    ["Os primos que moram *longe,* chegaram ontem.", "longe (sem vírgula)", "Essa vírgula separa o sujeito do verbo."],
  ],
  rx: [
    ["Toque na palavra que pede uma vírgula logo depois.", "[Marcos] venha aqui agora.", "“Marcos” é vocativo."],
    ["Toque na palavra que pede uma vírgula logo depois.", "Queria ir à [praia] mas choveu.", "Vírgula antes de “mas”."],
    ["Toque na palavra que pede uma vírgula logo depois.", "Fui à feira e comprei [maçã] uva e banana.", "Itens de uma lista."],
    ["Toque na palavra que pede uma vírgula logo depois.", "Depois que o sinal [tocou] todos correram.", "A oração de tempo veio antes."],
    ["Toque nas DUAS palavras que pedem vírgula depois.", "[Recife] a capital de [Pernambuco] é linda.", "O aposto fica entre vírgulas."],
    ["Toque na palavra que pede uma vírgula logo depois.", "[Sim] pode contar comigo.", "“Sim” no começo pede vírgula."],
  ],
  dig: [
    ["Reescreva com vírgula: Maria venha jantar.", "maria, venha jantar", "Vírgula depois do vocativo."],
    ["Reescreva com vírgula: Se puder me ligue.", "se puder, me ligue", "A condição veio antes."],
    ["Reescreva com vírgula: Adoro pizza mas hoje quero salada.", "adoro pizza, mas hoje quero salada", "Vírgula antes de “mas”."],
  ],
  frase: [
    ["Use a vírgula para salvar alguém.", ["Vamos comer,|Vamos fritar,|Vamos assar,|*Vamos comer|*Vamos fritar|*Vamos assar", "vovó!|professor!|Juvenal!"], "O chamamento (vocativo) é separado por vírgula."],
    ["Monte um recado dramático com as duas vírgulas no lugar.", ["Mãe,|Professora,|Querido diretor,|*Mãe|*Professora|*Querido diretor", "por favor,|pelo amor de Deus,|com todo o respeito,|*por favor|*com todo o respeito", "devolva meu celular!|cancele a segunda-feira!|salve-me do brócolis!"], "Vocativo e expressões intercaladas ficam entre vírgulas."],
  ],
};

DESAFIOS["Ortoépia e prosódia"] = {
  m: [
    ["Qual é a pronúncia correta de “Nobel”?", "no-BEL|NO-bel|NÓ-bel|NÔ-bel", "“Nobel” é oxítona."],
    ["Qual está correta?", "meteorologia|metereologia|meteriologia|metreologia", "Vem de “meteoro”."],
    ["Qual está correta?", "asterisco|asterístico|asteristico|asterix", "Vem de “áster” (estrela)."],
    ["Qual está correta?", "beneficente|beneficiente|benificente|beneficênte", "Sem “i” depois do “c”."],
  ],
  vc: [
    ["A pronúncia correta é “ru-BRI-ca”.", true, "“Rubrica” é paroxítona."],
    ["A pronúncia correta é “RÉ-corde”.", false, "É “re-COR-de”."],
    ["“Ibero” se pronuncia “Í-bero”.", false, "É “i-BE-ro”."],
    ["“Ruim” tem duas sílabas: ru-IM.", true, "A força fica no “im”."],
    ["“Cateter” se pronuncia “ca-te-TER”.", true, "É oxítona."],
    ["“Condor” se pronuncia “CON-dor”.", false, "É “con-DOR”."],
    ["“Gratuito” se pronuncia “gra-TUI-to”.", true, "“Ui” é um ditongo."],
  ],
  erro: [
    ["Meu tio é *adevogado*.", "advogado", "Não há vogal entre o d e o v."],
    ["Coloquei o bolo na *bandeija*.", "bandeja", "Sem “i”."],
    ["Estudar aqui é um *previlégio*.", "privilégio", "Começa com “pri”."],
    ["O *cabelereiro* cortou minha franja.", "cabeleireiro", "Vem de “cabeleira”."],
    ["Ela sujou o nariz de *iorgute*.", "iogurte", "O “r” vem depois do “u”."],
    ["Ele levantou a *sombrancelha*.", "sobrancelha", "Sem “m”."],
    ["Hoje tem pão com *mortandela*.", "mortadela", "Sem “n”."],
  ],
  dig: [
    ["Escreva do jeito certo: mendingo", "mendigo", "Sem “n” antes do g."],
    ["Escreva do jeito certo: probrema", "problema", "É “bl”."],
    ["Escreva do jeito certo: iorgute", "iogurte", "O “r” vem depois do “u”."],
    ["Escreva do jeito certo: previlégio", "privilégio", "Começa com “pri”."],
  ],
  frase: [
    ["Monte a notícia sem escorregar na sílaba tônica.", ["Galinha bate recorde|Capivara bate recorde|*Galinha bate récorde|*Capivara bate récorde", "ao fazer sua rubrica|ao ganhar lanche gratuito|*ao fazer sua rúbrica|*ao ganhar lanche gratuíto", "no festival ibero-americano.|no torneio ibero-americano.|*no festival íbero-americano.|*no torneio íbero-americano."], "Diz-se reCORde, ruBRIca, graTUIto e iBEro."],
    ["Monte um trava-língua: as três partes precisam repetir o som de P.", ["O pato|O padre|O pirata|*O sapo|*O gato", "pintou|pediu|pegou|*comeu|*sentou", "a pipa preta.|o prato de prata.|a panela de pipoca.|*a bola amarela.|*o sino dourado."], "O trava-língua repete sons parecidos."],
  ],
};

DESAFIOS["Antônimos"] = {
  m: [
    ["Antônimo de “altruísta”:", "egoísta|generoso|bondoso|solidário", "Altruísta pensa nos outros."],
    ["Antônimo de “prolixo”:", "conciso|falador|detalhado|longo", "Prolixo fala demais."],
    ["Antônimo de “soberbo” (arrogante):", "humilde|orgulhoso|vaidoso|metido", "Humilde é o oposto de arrogante."],
    ["Antônimo de “nocivo”:", "benéfico|perigoso|tóxico|prejudicial", "Nocivo é o que faz mal."],
    ["Antônimo de “ampliar”:", "reduzir|aumentar|expandir|alargar", "Ampliar é aumentar."],
  ],
  vc: [
    ["“Antigo” e “moderno” são antônimos.", true, "Sentidos opostos."],
    ["“Alegre” e “contente” são antônimos.", false, "São sinônimos."],
    ["“Expandir” e “contrair” são antônimos.", true, "Um aumenta, o outro encolhe."],
    ["“Rico” e “abastado” são antônimos.", false, "São sinônimos."],
    ["O antônimo de “capaz” é “descapaz”.", false, "É “incapaz”."],
    ["O antônimo de “simpático” é “antipático”.", true, "O prefixo anti- indica oposição."],
    ["“Início” e “término” são antônimos.", true, "Começo e fim."],
  ],
  rx: [
    ["Toque nos dois antônimos.", "O [dia] vira [noite] e ninguém percebe.", "Dia × noite."],
    ["Toque nos dois antônimos.", "Quem [ri] por último às vezes [chora] primeiro.", "Rir × chorar."],
    ["Toque nos dois antônimos.", "[Amor] e [ódio] andam juntos no recreio.", "Amor × ódio."],
    ["Toque nos dois antônimos.", "Do [princípio] ao [fim], o filme é ótimo.", "Princípio × fim."],
    ["Toque nos dois antônimos.", "O elevador [sobe] e [desce] o dia todo.", "Subir × descer."],
  ],
  dig: [
    ["Escreva o antônimo de “alto”.", "baixo", "Alto × baixo."],
    ["Escreva o antônimo de “fácil”.", "difícil", "Com acento!"],
    ["Escreva o antônimo de “presente” (na chamada).", "ausente", "Presente × ausente."],
    ["Escreva o antônimo de “possível” usando prefixo.", "impossível", "im- + possível."],
    ["Escreva o antônimo de “permitir”.", "proibir|impedir|vetar|negar", "Várias palavras servem."],
  ],
  frase: [
    ["Monte um slogan que use um par de antônimos.", ["Na nossa loja,|No nosso salão,|Com a nossa mágica,", "o caro fica barato|o velho vira novo|o triste fica alegre|*o caro fica custoso|*o velho vira idoso|*o triste fica chateado", "num piscar de olhos.|ou seu dinheiro de volta.|até no feriado."], "Antônimos têm sentidos opostos; sinônimos têm sentidos parecidos."],
    ["Descreva o fim de semana ideal usando dois antônimos.", ["No sábado, quero|No domingo, quero|No feriado, quero", "dormir cedo e acordar tarde|rir muito e chorar pouco|sair de dia e voltar de noite|*dormir cedo e deitar logo|*rir muito e gargalhar bastante|*comer doce e provar açúcar", "com a galera.|sem nenhum dever de casa.|na praia."], "Cedo × tarde, muito × pouco, dia × noite."],
  ],
};

DESAFIOS["Determinantes do substantivo"] = {
  m: [
    ["Em “Cada aluno recebeu um kit”, “cada” é:", "pronome indefinido|artigo|numeral|advérbio", "Não define quantidade exata."],
    ["Qual é um numeral multiplicativo?", "dobro|dois|segundo|meio", "Indica multiplicação."],
    ["Qual palavra é um artigo indefinido?", "umas|aquelas|minhas|as", "Um, uma, uns, umas."],
    ["Em “o segundo gol”, “segundo” é:", "numeral ordinal|numeral cardinal|artigo|pronome", "Indica ordem."],
  ],
  vc: [
    ["Em “os meninos”, “os” é artigo definido.", true, "O, a, os, as."],
    ["Em “algumas pessoas”, “algumas” é pronome indefinido.", true, "Quantidade vaga."],
    ["Em “minha casa”, “minha” é pronome demonstrativo.", false, "É possessivo."],
    ["O artigo “um” indica algo específico, já conhecido.", false, "É indefinido."],
    ["Em “este livro”, “este” indica algo perto de quem fala.", true, "Demonstrativo."],
    ["Em “dia de chuva”, “de chuva” é uma locução adjetiva.", true, "Vale por “chuvoso”."],
  ],
  erro: [
    ["Senti *uma* dó do cachorro.", "um", "“Dó” é masculino: um dó."],
    ["*A* telefonema chegou de madrugada.", "O", "“Telefonema” é masculino."],
    ["Vimos *a* eclipse ontem à noite.", "o", "“Eclipse” é masculino."],
    ["*O* alface está fresquinha.", "A", "“Alface” é feminino."],
    ["Quero *uma* guaraná bem gelado.", "um", "“Guaraná” é masculino."],
  ],
  rx: [
    ["Toque em tudo que acompanha o substantivo “mochilas”.", "[As duas] mochilas sumiram.", "Artigo + numeral."],
    ["Toque em tudo que acompanha o substantivo “caderno”.", "[Aquele meu] caderno [velho] sumiu.", "Demonstrativo, possessivo e adjetivo."],
    ["Toque em tudo que acompanha o substantivo “gatos”.", "[Três] gatos [pretos] dormem no telhado.", "Numeral e adjetivo."],
    ["Toque em tudo que acompanha o substantivo “professora”.", "[A nossa] professora [de português] é demais.", "Até locução adjetiva acompanha o nome."],
    ["Toque em tudo que acompanha o substantivo “festa”.", "[Uma] festa [incrível] começou.", "Artigo e adjetivo."],
  ],
  frase: [
    ["Monte um mico histórico: o começo precisa ter artigo, pronome e numeral.", ["Os meus dois|Os seus três|Os nossos cinco|*Os meus|*Dois|*Os vários", "cachorros|primos|vizinhos", "escorregaram na frente de todos.|cantaram no microfone ligado.|apareceram de pijama na escola."], "Os (artigo) meus (pronome) dois (numeral)."],
    ["Apresente o pet dos sonhos usando uma locução adjetiva.", ["Meu pet é um dragão|Meu pet é um hamster|Meu pet é um jacaré", "de pelúcia|de óculos|com asas|*peludo|*dorminhoco|*gigante", "que ronca alto.|que adora funk.|que come meias."], "Locução adjetiva = preposição + palavra: de óculos, com asas."],
  ],
};

DESAFIOS["Acentuação nos hiatos"] = {
  m: [
    ["Por que “juíza” tem acento e “juiz” não?", "Em “juiz”, o i divide a sílaba com o z.|“Juiz” é palavra estrangeira.|“Juíza” é plural.|É um erro que ficou.", "O i sozinho na sílaba leva acento."],
    ["Qual está correta?", "caída|caida|cáida|caidá", "Ca-í-da."],
    ["Qual destas NÃO precisa de acento?", "campainha|saude|faisca|bau", "Antes de “nh” não há acento."],
  ],
  vc: [
    ["“Egoísta” está escrito certo.", true, "E-go-ís-ta."],
    ["“Ciume” está escrito certo.", false, "É “ciúme”."],
    ["“Enjôo” está escrito certo.", false, "“Oo” perdeu o acento: enjoo."],
    ["“Moinho” está escrito certo.", true, "Antes de “nh”, sem acento."],
    ["“Miudo” está escrito certo.", false, "É “miúdo”."],
    ["“Raiz” está escrito certo.", true, "O i divide a sílaba com o z."],
    ["“Cafeína” está escrito certo.", true, "Ca-fe-í-na."],
  ],
  erro: [
    ["O menino é muito *egoista*.", "egoísta", "I tônico sozinho com “s”."],
    ["Comi um *sanduiche* no recreio.", "sanduíche", "San-du-í-che."],
    ["O *juíz* apitou o fim do jogo.", "juiz", "Juiz não leva acento."],
    ["A *saida* de emergência fica ali.", "saída", "Sa-í-da."],
    ["O *vôo* atrasou duas horas.", "voo", "“Oo” sem acento."],
    ["Que *feiúra* esse casaco!", "feiura", "Depois de ditongo, sem acento."],
    ["Achei um *bau* no sótão.", "baú", "Ba-ú."],
  ],
  dig: [
    ["Acentue se precisar: saude", "saúde", "Sa-ú-de."],
    ["Acentue se precisar: conteudo", "conteúdo", "Con-te-ú-do."],
    ["Acentue se precisar: rainha", "rainha", "Pegadinha: antes de “nh” não tem acento."],
    ["Acentue se precisar: faisca", "faísca", "Fa-ís-ca."],
    ["Acentue se precisar: ruim", "ruim", "Pegadinha: não leva acento."],
    ["Acentue se precisar: heroina (a mulher)", "heroína", "He-ro-í-na."],
  ],
  frase: [
    ["Monte o título de um filme de terror acentuando certo.", ["O baú|O país|A juíza|*O bau|*O pais|*A juiza", "do ruído sinistro|da saúva gigante|do balaústre maldito|*do ruido sinistro|*da sauva gigante|*do balaustre maldito", "contra-ataca.|invade a escola.|volta em 3D."], "I e U tônicos, sozinhos na sílaba do hiato, levam acento: ba-ú, pa-ís, ju-í-za."],
    ["Monte a propaganda maluca acentuando certo.", ["Vitamina de jiló|Xarope de alho|Pastel de brócolis", "é pura saúde,|faz bem à saúde,|*é pura saude,|*faz bem à saude,", "diz a juíza.|garante o país inteiro.|sem nenhum prejuízo.|*diz a juiza.|*garante o pais inteiro.|*sem nenhum prejuizo."], "Sa-ú-de, ju-í-za, pa-ís, pre-ju-í-zo."],
  ],
};

DESAFIOS["Advérbio"] = {
  m: [
    ["Em “Ele é muito inteligente”, “muito” modifica:", "um adjetivo|um verbo|um substantivo|outro advérbio", "Intensifica “inteligente”."],
    ["Em “Ela canta muito bem”, “muito” modifica:", "outro advérbio|um adjetivo|um substantivo|um artigo", "Intensifica “bem”."],
    ["Qual frase tem advérbio de dúvida?", "Quiçá eu vá.|Eu vou sim.|Não vou.|Fui ontem.", "“Quiçá” = talvez."],
  ],
  vc: [
    ["O advérbio pode modificar verbo, adjetivo ou outro advérbio.", true, "Essa é a função dele."],
    ["“Depressa” é advérbio de modo.", true, "Diz como algo acontece."],
    ["“Hoje” é advérbio de lugar.", false, "É de tempo."],
    ["O advérbio varia em gênero e número.", false, "É invariável."],
    ["“Certamente” indica afirmação.", true, "Confirma a ideia."],
    ["“Talvez” indica certeza.", false, "Indica dúvida."],
    ["Em “fale baixo”, “baixo” funciona como advérbio.", true, "Diz como falar."],
  ],
  rx: [
    ["Toque no advérbio de tempo.", "[Amanhã] teremos prova.", "Diz quando."],
    ["Toque no advérbio de lugar.", "Deixei a mochila [lá].", "Diz onde."],
    ["Toque no advérbio de modo.", "Ela respondeu [calmamente].", "Diz como."],
    ["Toque no advérbio de intensidade.", "Esse bolo está [muito] bom.", "Intensifica “bom”."],
    ["Toque nos dois advérbios.", "[Ontem] ele chegou [cedo].", "Os dois indicam tempo."],
    ["Toque no advérbio de negação.", "Eu [não] vi nada.", "“Nada” é pronome."],
    ["Toque na locução adverbial.", "Eles saíram [às pressas].", "Duas palavras, um advérbio."],
  ],
  dig: [
    ["Forme o advérbio com “-mente”: feliz → ___", "felizmente", "feliz + mente."],
    ["Forme o advérbio com “-mente”: fácil → ___", "facilmente", "O acento some."],
    ["Forme o advérbio com “-mente”: cortês → ___", "cortesmente", "O acento some."],
  ],
  frase: [
    ["Descreva o gato acordando, com dois advérbios.", ["O gato acorda|Meu gato se levanta|A gata da vizinha desperta", "lentamente|furiosamente|calmamente|*preguiçoso|*amarelo|*faminto", "bem ali.|muito tarde.|quase sempre.|*peludo.|*bigodudo.|*barrigudo."], "O advérbio modifica o verbo: como, quando, onde, quanto."],
    ["Narre o último minuto antes do recreio usando advérbios.", ["De repente,|Finalmente,|Subitamente,", "a turma olhou|o Zé encarou|a sala inteira vigiou", "fixamente o relógio.|ansiosamente a porta.|atentamente o lanche.|*o relógio quebrado.|*a porta azul.|*o lanche frio."], "Palavras como “fixamente” e “ansiosamente” dizem como a ação aconteceu."],
  ],
};

DESAFIOS["Ditongos abertos e acentos diferenciais"] = {
  m: [
    ["Qual está correta?", "constrói|constroi|construi|cônstroi", "Oxítona com ditongo aberto."],
    ["Qual está correta?", "Coreia|Coréia|Corêia|Coreía", "Paroxítona: sem acento."],
    ["Em qual frase o acento está certo?", "Preciso pôr o lixo para fora.|Feche, pôr favor.|Ele pára o carro.|Que pêlo macio!", "Aqui só o verbo “pôr” leva acento."],
  ],
  vc: [
    ["“Assembléia” está escrito certo.", false, "É “assembleia”."],
    ["“Troféu” está escrito certo.", true, "Oxítona mantém o acento."],
    ["“Heroico” está escrito certo.", true, "Paroxítona perdeu o acento."],
    ["O verbo “para” (de parar) leva acento.", false, "O acento de “pára” caiu."],
    ["“Eles têm” leva acento circunflexo.", true, "Diferencia do singular “tem”."],
    ["“Pelo” (do cachorro) ainda leva acento.", false, "“Pêlo” perdeu o acento."],
    ["“Pôde” (passado) continua com acento.", true, "Diferencia de “pode”."],
    ["“Jóia” está escrito certo.", false, "É “joia”."],
  ],
  erro: [
    ["Tive uma ótima *idéia* para o trabalho.", "ideia", "Paroxítona: sem acento."],
    ["O *heroi* salvou a cidade.", "herói", "Oxítona: com acento."],
    ["A *platéia* aplaudiu de pé.", "plateia", "Paroxítona: sem acento."],
    ["Ele usa um *chapeu* vermelho.", "chapéu", "Oxítona: com acento."],
    ["Vi uma *jibóia* no zoológico.", "jiboia", "Paroxítona: sem acento."],
    ["Meu dente *doi* muito.", "dói", "Palavra de uma sílaba com ditongo aberto."],
    ["Vou *por* a mesa do jantar.", "pôr", "O verbo “pôr” leva acento."],
  ],
  dig: [
    ["Escreva certo: idéia", "ideia", "Sem acento."],
    ["Acentue se precisar: ceu", "céu", "Ditongo aberto em palavra curta."],
    ["Acentue se precisar: pasteis", "pastéis", "Oxítona."],
    ["Acentue se precisar: colmeia", "colmeia", "Paroxítona: não leva."],
    ["Complete (passado de poder): “Ontem ele não ___ ir.”", "pôde", "Com acento!"],
  ],
  frase: [
    ["Monte o herói e sua ideia estranha com a acentuação certa.", ["O herói|O androide|*O heroi|*O andróide", "teve a ideia de|*teve a idéia de", "domar uma jiboia.|lamber o céu.|vender chapéu para peixes.|*domar uma jibóia.|*lamber o ceu.|*vender chapeu para peixes."], "Éi e ói perdem o acento nas paroxítonas (ideia, jiboia); oxítonas mantêm (herói, chapéu)."],
    ["Monte o anúncio do museu com a acentuação certa.", ["No museu você vê|Venha ao museu e admire", "o troféu|o chapéu|*o trofeu|*o chapeu", "e os papéis|e os anéis|*e os papeis|*e os aneis", "do herói da meleca.|da plateia dorminhoca.|*do heroi da meleca.|*da platéia dorminhoca."], "Troféu, papéis e herói têm acento; plateia não."],
  ],
};
