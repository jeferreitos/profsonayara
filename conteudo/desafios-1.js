// Desafios de cada assunto. Formato de cada tipo:
//   m:     [pergunta, "certa|errada|errada|errada", dica]          (múltipla escolha)
//   vc:    [afirmação, true ou false, dica]                        (Verdade ou Caô?)
//   erro:  [frase com a palavra errada entre *asteriscos*, correção, dica]
//   rx:    [pedido, frase com a resposta entre [colchetes], dica]  (Raio-X)
//   monta: [pedido, "bloco|bloco|bloco" na ordem certa, dica]
//   dig:   [pergunta, "resposta|outra aceita", dica]
//   frase: [pedido, [opções "a|b|*errada" de cada parte], dica]   (monta com blocos)
const DESAFIOS = {};

DESAFIOS["Emprego do hífen"] = {
  m: [
    ["Qual palavra perdeu o hífen com o Acordo Ortográfico?", "paraquedas|guarda-roupa|arco-íris|beija-flor", "Antes era “pára-quedas”; hoje é uma palavra só."],
    ["Qual está correta?", "mandachuva|manda-chuva|manda chuva|mandaxuva", "“Mandachuva” se escreve junto."],
    ["Qual está correta?", "anti-higiênico|antihigiênico|anti higiênico|antiigiênico", "Antes de “h”, o prefixo pede hífen."],
    ["Qual está correta?", "pé de moleque|pé-de-moleque|pé-de moleque|pé de-moleque", "Compostos com “de” no meio perderam o hífen."],
    ["Qual está correta?", "cor-de-rosa|cor de-rosa|cor-de rosa|corderosa", "“Cor-de-rosa” é uma das exceções que mantêm o hífen."],
  ],
  vc: [
    ["“Comprei um creme antirrugas” está escrito certo.", true, "Prefixo terminado em vogal + r: dobra o r."],
    ["“O vice presidente discursou” está escrito certo.", false, "Com “vice”, sempre há hífen: vice-presidente."],
    ["“Passei o fim de semana em casa” está escrito certo.", true, "“Fim de semana” não tem hífen."],
    ["“Meu dia-a-dia é corrido” está escrito certo.", false, "Hoje se escreve “dia a dia”, sem hífen."],
    ["“O recém-nascido dormiu” está escrito certo.", true, "“Recém” sempre pede hífen."],
    ["“Ela fez um ultra-som” está escrito certo.", false, "É “ultrassom”: junta e dobra o s."],
    ["“Ela usou uma minissaia” está escrito certo.", true, "Mini + saia: dobra o s."],
    ["“Vimos um arco íris” está escrito certo.", false, "É “arco-íris”, com hífen."],
  ],
  erro: [
    ["O *microondas* da cantina quebrou.", "micro-ondas", "Vogais iguais: separa com hífen."],
    ["Tomei um *anti-térmico* e melhorei.", "antitérmico", "Vogal + consoante (que não é h, r ou s): junta."],
    ["O *super-mercado* fecha às dez.", "supermercado", "Antes de “m”, o prefixo se junta."],
    ["Meu *exprofessor* apareceu na festa.", "ex-professor", "“Ex” (que já foi) sempre com hífen."],
    ["Ele fica *malhumorado* quando acorda cedo.", "mal-humorado", "“Mal” antes de h, l ou vogal pede hífen."],
    ["O vento virou meu *guardachuva*.", "guarda-chuva", "“Guarda-chuva” tem hífen."],
    ["A escola fica perto da *auto-estrada*.", "autoestrada", "Vogais diferentes: junta."],
  ],
  dig: [
    ["Junte: anti + social", "antissocial", "Junta e dobra o s."],
    ["Junte: super + homem", "super-homem", "Antes de h, hífen."],
    ["Junte: contra + regra", "contrarregra", "Junta e dobra o r."],
    ["Junte: bem + vindo", "bem-vindo", "“Bem-vindo” tem hífen."],
    ["Junte: auto + retrato", "autorretrato", "Junta e dobra o r."],
    ["Junte: micro + ônibus", "micro-ônibus", "Vogais iguais: hífen (e o acento continua)."],
    ["Junte: semi + aberto", "semiaberto", "Vogais diferentes: junta."],
  ],
  frase: [
    ["Monte uma fofoca da escola sem errar o hífen.", ["O vice-diretor|O ex-aluno mais famoso|O porteiro recém-chegado|*O vice diretor|*O ex aluno mais famoso|*O porteiro recém chegado", "escondeu um guarda-chuva|perdeu um guarda-roupa|vendeu um arco-íris|*escondeu um guarda chuva|*perdeu um guarda roupa|*vendeu um arco íris", "no micro-ondas.|na segunda-feira.|depois do pôr do sol.|*no microondas.|*na segunda feira.|*depois do pôr-do-sol."], "Vice-, ex- e recém- pedem hífen. “Micro-ondas” tem hífen; “pôr do sol” não."],
    ["Apresente o super-herói da turma sem errar o hífen.", ["O Super-Homem da merenda|O anti-herói do recreio|O super-herói da chamada|*O Super Homem da merenda|*O antiherói do recreio|*O superherói da chamada", "derrota o beija-flor mutante|enfrenta o bem-te-vi gigante|usa um para-raios mágico|*derrota o beija flor mutante|*enfrenta o bem te vi gigante|*usa um pára-raios mágico", "com sua autoescola voadora.|com uma minissaia blindada.|com um ultrassom poderoso.|*com sua auto-escola voadora.|*com uma mini-saia blindada.|*com um ultra-som poderoso."], "Antes de H há hífen (super-herói). “Autoescola”, “minissaia” e “ultrassom” são escritas juntas."],
  ],
};

DESAFIOS["Sujeito, predicado e objetos"] = {
  m: [
    ["Em “Os dois alunos novos chegaram”, qual é o núcleo do sujeito?", "alunos|dois|novos|chegaram", "O núcleo é a palavra principal do sujeito."],
    ["Em “A professora elogiou a turma”, o predicado é:", "elogiou a turma|A professora|a turma|A professora elogiou", "Tirando o sujeito, sobra o predicado."],
    ["Em “Ofereci ajuda a eles”, a palavra “ajuda” é:", "objeto direto|objeto indireto|sujeito|predicativo", "Ofereci o quê? Ajuda, sem preposição."],
    ["Em “Ele me abraçou”, o “me” é:", "objeto direto|objeto indireto|sujeito|predicativo", "Quem abraça, abraça alguém: sem preposição."],
  ],
  vc: [
    ["Em “Nós vencemos o jogo”, o objeto direto é “o jogo”.", true, "Vencemos o quê? O jogo."],
    ["Em “Gosto de pizza”, “de pizza” é objeto direto.", false, "Tem preposição: é objeto indireto."],
    ["Em “Chegaram os convidados”, o sujeito é “os convidados”.", true, "O sujeito pode vir depois do verbo."],
    ["O sujeito sempre aparece antes do verbo.", false, "“Caiu uma estrela”: o sujeito vem depois."],
    ["Em “Obedeça aos seus pais”, há objeto indireto.", true, "Quem obedece, obedece A alguém."],
    ["Em “Comemos pastel”, o sujeito está oculto.", true, "A terminação mostra: nós."],
    ["Todo verbo precisa de um objeto.", false, "Verbos intransitivos não precisam: “O bebê dormiu”."],
  ],
  rx: [
    ["Toque no sujeito.", "[Os alunos da turma] chegaram cedo.", "Quem chegou? Os alunos da turma."],
    ["Toque no sujeito.", "Ontem apareceu [um cachorro] na escola.", "O que apareceu? Um cachorro."],
    ["Toque no objeto direto.", "Minha avó fez [um bolo de cenoura].", "Fez o quê? Um bolo de cenoura."],
    ["Toque no objeto indireto.", "Os jovens precisam [de apoio].", "Precisam de quê? Com preposição: objeto indireto."],
    ["Toque no objeto indireto.", "Mandei uma mensagem [ao professor].", "Mandei a quem? Ao professor."],
    ["Toque no predicado.", "O goleiro [defendeu o pênalti].", "O que se diz sobre o sujeito."],
    ["Toque no sujeito composto.", "Na festa dançaram [Lucas e Marina].", "Dois núcleos: Lucas e Marina."],
  ],
  monta: [
    ["Ordem: sujeito → verbo → objeto direto → objeto indireto", "o professor|entregou|as provas|aos alunos", "Entregou o quê? As provas. A quem? Aos alunos."],
    ["Ordem: sujeito → verbo → objeto direto → objeto indireto", "a vizinha|emprestou|a escada|ao meu pai", "Emprestou algo (direto) a alguém (indireto)."],
    ["Ordem: sujeito → verbo → objeto indireto", "nós|precisamos|de férias urgentes", "“De férias” completa o verbo com preposição."],
  ],
  frase: [
    ["Monte a manchete mais absurda do mundo com um sujeito composto.", ["O elefante e o prefeito|A diretora e um pombo|Três ETs e minha avó|Um jacaré e o carteiro|*O elefante|*Os jacarés do prefeito|*A diretora da escola|*Nós", "caíram na lama|abriram uma pizzaria|dançaram funk|sumiram misteriosamente|*caiu na lama|*abriu uma pizzaria", "durante a missa.|na hora da prova.|em pleno Carnaval.|no telhado da escola."], "Sujeito composto tem dois ou mais núcleos, e o verbo vai para o plural."],
    ["Monte uma frase maluca com sujeito, verbo, objeto direto e objeto indireto.", ["O pinguim|Minha tia|Um astronauta", "entregou|emprestou|ofereceu|*tropeçou|*dormiu", "uma melancia|um dinossauro|a dentadura", "ao diretor.|para o papagaio.|à professora.|*no diretor.|*com o papagaio.|*sem os óculos."], "Entregou o quê? (objeto direto) A quem? (objeto indireto)."],
  ],
};

DESAFIOS["Predicado verbo-nominal e predicativo do objeto"] = {
  m: [
    ["Qual é o tipo de predicado em “Os viajantes chegaram exaustos”?", "verbo-nominal|verbal|nominal|não há predicado", "Ação (chegaram) + estado (exaustos)."],
    ["Em “O técnico deixou o time confiante”, “confiante” é:", "predicativo do objeto|predicativo do sujeito|objeto direto|adjunto adverbial", "Quem ficou confiante? O time, que é o objeto."],
    ["Qual frase tem predicado nominal?", "A noite parecia calma.|A noite caiu rápido.|O vento apagou a vela.|Ele saiu triste.", "Verbo de ligação + predicativo."],
  ],
  vc: [
    ["“Ele chegou atrasado” tem predicado verbo-nominal.", true, "Chegou (ação) e estava atrasado (estado)."],
    ["“Ela está contente” tem predicado verbo-nominal.", false, "“Está” é verbo de ligação: predicado nominal."],
    ["Em “Achei a aula divertida”, “divertida” é predicativo do objeto.", true, "É uma qualidade dada à aula."],
    ["O predicado verbo-nominal tem dois núcleos.", true, "Um verbo e um nome."],
    ["Em “O bebê dormiu tranquilo”, “tranquilo” é objeto direto.", false, "É predicativo do sujeito."],
    ["“Os alunos fizeram a prova” tem predicado verbo-nominal.", false, "Só há ação: predicado verbal."],
    ["Em “Julgaram a decisão injusta”, há predicativo do objeto.", true, "“Injusta” qualifica “a decisão”."],
  ],
  rx: [
    ["Toque no predicativo do sujeito.", "Os torcedores voltaram [roucos].", "Os torcedores estavam roucos."],
    ["Toque no predicativo do objeto.", "O juiz considerou o réu [inocente].", "“Inocente” se refere a “o réu”."],
    ["Toque no predicativo do objeto.", "A galera achou o filme [sem graça].", "O filme era sem graça."],
    ["Toque no predicativo do sujeito.", "[Nervosa], a aluna apresentou o trabalho.", "O predicativo pode vir antes."],
    ["Toque no objeto direto.", "Os colegas elegeram [Bia] representante.", "Elegeram quem? Bia."],
    ["Toque no predicativo do objeto.", "Todos chamavam o garoto [de gênio].", "Com “chamar”, o predicativo pode ter “de”."],
  ],
  monta: [
    ["Ordem: sujeito → verbo → predicativo do sujeito", "o time|voltou|arrasado", "O time voltou e estava arrasado."],
    ["Ordem: sujeito → verbo → objeto → predicativo do objeto", "a turma|achou|a prova|muito fácil", "“Muito fácil” qualifica a prova."],
  ],
  frase: [
    ["Conte como alguém chegou à escola usando predicado verbo-nominal.", ["O diretor|O porteiro|O monitor", "chegou|entrou|apareceu|*estava|*parecia|*ficou", "sorridente e fantasiado de abacaxi.|descalço e assustado.|furioso e com um pato no colo.|*de bicicleta.|*às sete horas.|*pelo portão dos fundos."], "Verbo-nominal = uma ação (chegou) + um estado do sujeito (sorridente)."],
    ["Dê um título a algo usando predicativo do objeto.", ["A turma elegeu|O diretor nomeou|A cantina declarou", "o ventilador|o pombo do pátio|o apagador", "herói do verão.|presidente da escola.|patrimônio da humanidade.|*ontem à tarde.|*na sala de aula.|*com muito barulho."], "O predicativo do objeto dá um título ou uma qualidade ao objeto."],
  ],
};

DESAFIOS["Vozes verbais"] = {
  m: [
    ["Qual frase está na voz passiva analítica?", "O prêmio foi entregue ontem.|Entregaram o prêmio.|Entrega-se o prêmio.|Ele se premiou.", "Verbo ser + particípio."],
    ["“Nós nos cumprimentamos” está na voz:", "reflexiva recíproca|passiva analítica|ativa sem sujeito|passiva sintética", "Um cumprimenta o outro."],
    ["Passe para a voz passiva: “Pombos invadiram a praça.”", "A praça foi invadida por pombos.|A praça invadiu os pombos.|A praça é invadida por pombos.|Invadiram-se os pombos.", "O tempo verbal se mantém no passado."],
  ],
  vc: [
    ["“O aluno fez a lição” está na voz ativa.", true, "O sujeito pratica a ação."],
    ["“A lição foi feita pelo aluno” está na voz reflexiva.", false, "É passiva analítica."],
    ["“Alugam-se apartamentos” está na voz passiva sintética.", true, "Equivale a “Apartamentos são alugados”."],
    ["“Aluga-se casas” está correto.", false, "Casas são alugadas: “Alugam-se casas”."],
    ["“Eu me cortei com a faca” está na voz reflexiva.", true, "Quem faz também recebe a ação."],
    ["“Eu cheguei cedo” pode ir para a voz passiva.", false, "“Chegar” não tem objeto direto."],
    ["“Trata-se de problemas sérios” está na voz passiva sintética.", false, "Há preposição: o sujeito é indeterminado."],
  ],
  rx: [
    ["Toque no agente da passiva.", "A cidade foi invadida [por pombos].", "Quem invadiu? Os pombos."],
    ["Toque no sujeito paciente.", "[O bolo] foi devorado pelas crianças.", "O sujeito recebe a ação."],
    ["Toque no agente da passiva.", "O gol foi marcado [pela atacante] no fim do jogo.", "Quem marcou o gol."],
    ["Toque na locução verbal da voz passiva.", "A redação [foi corrigida] pela professora.", "Verbo ser + particípio."],
    ["Toque no pronome que torna a voz reflexiva.", "O gato [se] lambeu todo.", "Ele lambeu a si mesmo."],
  ],
  monta: [
    ["Voz passiva: sujeito paciente → verbo → agente da passiva", "o recorde|foi quebrado|pela nadadora", "A nadadora quebrou o recorde."],
    ["Voz ativa: sujeito → verbo → objeto", "o vento|derrubou|a antena", "O sujeito pratica a ação."],
  ],
  dig: [
    ["Voz passiva: “A chuva alagou a rua.” → A rua ___ pela chuva.", "foi alagada", "Passado: foi + particípio."],
    ["Voz passiva: “O poeta escreveu os versos.” → Os versos ___ pelo poeta.", "foram escritos", "Plural: foram escritos."],
    ["Voz passiva: “Os alunos farão a festa.” → A festa ___ pelos alunos.", "será feita", "Futuro: será feita."],
    ["Voz passiva: “O cão mordia o sapato.” → O sapato ___ pelo cão.", "era mordido", "“Mordia” vira “era mordido”."],
    ["Passiva sintética: “Carros são vendidos.” → ___ carros.", "vendem-se", "O verbo concorda com “carros”."],
  ],
  frase: [
    ["Conte um mico usando a voz passiva.", ["Meu lanche|Meu caderno|Meu tênis", "foi sequestrado|foi devorado|foi escondido|*sequestrou|*devorou|*sumiu", "por um pombo.|pelo cachorro do vizinho.|por três alunos do 9º ano."], "Na voz passiva, o sujeito sofre a ação: foi + particípio."],
    ["Monte um anúncio bizarro com o verbo concordando certo.", ["Vende-se|Aluga-se|Troca-se|*Vendem-se|*Alugam-se|*Trocam-se", "um dragão usado|uma cueca da sorte|um fantasma educado", "com nota fiscal.|por três coxinhas.|só para quem tem coragem."], "Na voz passiva sintética, o verbo concorda com o que se vende: um dragão → vende-se."],
  ],
};

DESAFIOS["Orações coordenadas"] = {
  m: [
    ["Em “Não só estudou, como também ensinou os colegas”, a ideia é de:", "adição|oposição|conclusão|alternância", "“Não só… como também” soma."],
    ["Qual frase tem orações alternativas?", "Ora ri, ora chora.|Riu, mas chorou.|Riu e chorou.|Riu, logo chorou.", "“Ora… ora” indica alternância."],
    ["Em “Você estudou; vai, pois, se sair bem”, o “pois” indica:", "conclusão|explicação|oposição|adição", "“Pois” depois do verbo é conclusivo."],
  ],
  vc: [
    ["“Corri, mas perdi o ônibus” tem uma oração coordenada adversativa.", true, "“Mas” indica oposição."],
    ["“Chorou e riu” tem oração coordenada conclusiva.", false, "“E” é aditiva."],
    ["“Logo” pode ser uma conjunção conclusiva.", true, "“Penso, logo existo.”"],
    ["Oração assindética é a que não tem conjunção.", true, "“Cheguei, vi, venci.”"],
    ["“Contudo” tem o mesmo sentido de “portanto”.", false, "“Contudo” é oposição; “portanto”, conclusão."],
    ["“Ou fala ou escuta” tem orações alternativas.", true, "“Ou” indica escolha."],
  ],
  rx: [
    ["Toque na conjunção adversativa.", "Queria sair, [mas] estava chovendo.", "“Mas” contrasta as ideias."],
    ["Toque na conjunção conclusiva.", "Você estudou bastante, [portanto] vai se sair bem.", "“Portanto” conclui."],
    ["Toque na conjunção explicativa.", "Leve o casaco, [porque] vai esfriar.", "Explica o pedido."],
    ["Toque na oração adversativa inteira.", "O time jogou bem, [mas perdeu nos pênaltis].", "A segunda oração quebra a expectativa."],
    ["Toque na conjunção que soma duas negações.", "Não comeu [nem] bebeu nada.", "“Nem” = e não."],
  ],
  monta: [
    ["Monte: causa → conclusão", "estudei muito,|por isso|tirei dez", "“Por isso” é conclusiva."],
    ["Use a estrutura “não só… mas também”", "ela|não só|canta,|mas também|dança", "Essa estrutura soma duas ideias."],
  ],
  dig: [
    ["Complete com uma conjunção conclusiva: “Penso, ___ existo.”", "logo|portanto|por isso|então", "A frase famosa usa “logo”."],
    ["Complete (3 letras): “Estudei tudo, ___ a prova pediu outra coisa.”", "mas", "Oposição."],
    ["Complete com uma explicativa: “Corra, ___ o filme já começou.”", "que|porque|pois", "Explica por que correr."],
  ],
  frase: [
    ["Monte a desculpa para não ter feito o dever usando uma conjunção adversativa.", ["Eu fiz o dever,|Eu ia estudar,|Terminei tudo,", "mas|porém|contudo|*porque|*portanto|*logo", "meu cachorro comeu o caderno.|um disco voador levou a mochila.|o Wi-Fi fugiu de casa."], "Adversativas indicam oposição: mas, porém, contudo."],
    ["Monte uma chamada de filme com orações coordenadas alternativas.", ["Ou ele vence o monstro,|Ou ela salva a cidade,|Ou a turma entrega o trabalho,|*Ele vence o monstro,|*Quando ela salva a cidade,|*Se a turma entrega o trabalho,", "ou o mundo acaba.|ou a Terra vira pudim.|ou ninguém terá recreio.|*e o mundo acaba.|*porque a Terra vira pudim.|*mas ninguém terá recreio."], "Alternativas apresentam escolhas: ou… ou."],
  ],
};

DESAFIOS["Orações subordinadas substantivas"] = {
  m: [
    ["Em “Convém que cheguemos cedo”, a oração subordinada é:", "subjetiva|objetiva direta|predicativa|apositiva", "Ela é o sujeito de “convém”."],
    ["Em “Insisto em que você fique”, a oração subordinada é:", "objetiva indireta|completiva nominal|objetiva direta|subjetiva", "Quem insiste, insiste EM algo."],
  ],
  vc: [
    ["“Que” e “se” podem ser conjunções integrantes.", true, "Elas introduzem as substantivas."],
    ["Em “Quero que você venha”, a subordinada é objetiva direta.", true, "Quero o quê? Que você venha."],
    ["Em “É bom que chova”, a subordinada é objetiva direta.", false, "É subjetiva: isso é bom."],
    ["Uma oração substantiva pode ser trocada por “isso”.", true, "É o truque para reconhecer."],
    ["Em “Tenho medo de que ele caia”, a subordinada é objetiva indireta.", false, "Completa o nome “medo”: completiva nominal."],
    ["Em “Lembre-se de que hoje é sexta”, a subordinada é objetiva indireta.", true, "Quem se lembra, lembra-se DE algo."],
    ["Em “Meu sonho é que a aula seja sempre assim”, há oração predicativa.", true, "Vem depois do verbo ser."],
  ],
  rx: [
    ["Toque na oração subordinada substantiva.", "Todos sabem [que a Terra gira].", "Todos sabem isso."],
    ["Toque na oração subordinada substantiva.", "É preciso [que você descanse].", "Subjetiva: isso é preciso."],
    ["Toque na oração principal.", "[Espero] que dê tudo certo.", "A principal é a que pede complemento."],
    ["Toque na conjunção integrante.", "A professora disse [que] haverá festa.", "Disse isso: “que” é integrante."],
    ["Toque na oração subordinada substantiva.", "Só peço uma coisa: [que ninguém me acorde].", "Apositiva: explica “uma coisa”."],
    ["Toque na oração subordinada substantiva.", "Perguntei [se ele viria].", "Perguntei isso."],
  ],
  monta: [
    ["Ordem: oração principal → subordinada", "eu desejo|que todos|passem|de ano", "Desejo isso: que todos passem."],
    ["Ordem: principal → oração predicativa", "a verdade|é|que ninguém|estudou", "A verdade é isso."],
  ],
  dig: [
    ["Complete com a conjunção integrante: “Não sei ___ vai chover amanhã.”", "se", "Indica dúvida."],
    ["Complete (preposição + conjunção): “Tenho certeza ___ você consegue.”", "de que", "Certeza DE algo."],
  ],
  frase: [
    ["Complete o sonho com uma oração subordinada substantiva.", ["Meu maior sonho é|Meu único desejo é|Meu plano secreto é", "que a prova se corrija sozinha.|que chova brigadeiro.|que o recreio dure três horas.|*quando chove brigadeiro.|*porque o recreio é curto.|*uma prova bem fácil."], "Depois do verbo “ser”, a oração iniciada por “que” é substantiva predicativa."],
    ["Monte o pedido mais absurdo para a escola com o verbo no modo certo.", ["Exigimos que|*Exigimos quando|*Exigimos porque", "a cantina|a diretoria|a professora", "sirva pizza todo dia.|instale uma piscina.|adote uma capivara.|*serve pizza todo dia.|*instala uma piscina.|*adotará uma capivara."], "“Exigimos que…” pede o verbo no subjuntivo: sirva, instale, adote."],
  ],
};

DESAFIOS["Estrutura e formação das palavras"] = {
  m: [
    ["“O combate” vem do verbo “combater”. Isso é derivação:", "regressiva|sufixal|prefixal|imprópria", "A palavra nova é menor que a original."],
    ["Qual é uma palavra primitiva?", "pedra|pedreiro|pedrada|apedrejar", "Não vem de nenhuma outra."],
    ["“Embora” vem de “em boa hora”. É um caso de:", "composição por aglutinação|justaposição|prefixação|sufixação", "Na junção, sons se perderam."],
    ["Em “cafezal”, o sufixo dá a ideia de:", "plantação|profissão|diminutivo|negação", "Cafezal é uma plantação de café."],
    ["Em “televisão”, o elemento “tele” significa:", "distância|imagem|som|rapidez", "Ver de longe."],
  ],
  vc: [
    ["“Desleal” é formada com prefixo.", true, "des- + leal."],
    ["“Aguardente” (água + ardente) é composição por aglutinação.", true, "Um “a” se perdeu na junção."],
    ["“Girassol” é formada por composição.", true, "Gira + sol, por justaposição."],
    ["Em “o cantar dos pássaros”, “cantar” virou substantivo por derivação imprópria.", true, "Mudou a classe sem mudar a forma."],
    ["“Amanhecer” é formada por parassíntese.", true, "a- + manhã + -ecer, ao mesmo tempo."],
    ["“Felicidade” é formada com prefixo.", false, "O acréscimo vem no fim: sufixo -idade."],
    ["“Moto” (de motocicleta) é uma redução da palavra.", true, "Também chamada de abreviação."],
  ],
  dig: [
    ["Use um prefixo para negar: feliz → ___", "infeliz", "in- + feliz."],
    ["Forme o substantivo com “-eza”: belo → ___", "beleza", "Sufixo -eza."],
    ["Junte: passa + tempo", "passatempo", "Justaposição."],
    ["Forme o advérbio com “-mente”: rápido → ___", "rapidamente", "O acento de “rápido” some."],
    ["Junte por aglutinação: perna + alta → ___", "pernalta", "Um “a” se perde."],
  ],
  frase: [
    ["Monte o dicionário maluco: só vale palavra inventada com prefixo.", ["“Desdormir”|“Antiprova”|“Supersoneca”|*“Dormideira”|*“Provona”|*“Sonequinha”", "é a arte de|é o esporte de|é o talento de", "acordar no meio da aula.|fugir de pombos.|comer escondido."], "O prefixo vem antes do radical: des-, anti-, super-."],
    ["Monte o cartaz do show: o nome da banda precisa ser formado por composição.", ["Os Guarda-Chuvas|Os Quebra-Nozes|Os Passatempos|*Os Pedreiros|*Os Desleais|*Os Sapateiros", "tocam hoje|estreiam amanhã|dão vexame sexta", "na cantina.|em cima da quadra.|na sala dos professores."], "Composição junta duas palavras; derivação usa prefixo ou sufixo."],
  ],
};
