# Língua Afiada

Jogo de português para a sala de aula. A professora projeta a tela no quadro e a turma inteira
joga pelo celular, do começo ao fim, sem ninguém ser eliminado.

## Como usar na aula

1. No computador ligado ao projetor, abra `professora.html` no endereço do site.
2. Escolha os assuntos da aula (um ou mais) e o tempo: Rápida, Aula ou Maratona. O próprio
   jogo mostra quantas rodadas vão ter e quantos minutos devem levar.
3. Clique em **Abrir sala** e depois no botão de tela cheia (⛶).
4. Os alunos apontam a câmera para o QR code, escrevem o nome e montam o personagem.
5. Clique em **Começar!** e vá avançando pelos botões amarelos (Enter, espaço ou o passador de
   slides também funcionam).

Antes da primeira aula, faça uma rodada de teste com um ou dois celulares, com o som ligado.

### Durante o jogo

| Botão | Para quê |
| --- | --- |
| ⏸ | pausar |
| +15 s | dar mais tempo |
| ⏹ Encerrar | fechar a rodada agora (o que o aluno já escreveu é enviado) |
| ⏭ Pular | pular a rodada sem valer pontos |
| 🔇 | desligar o som |
| clicar em um nome | tirar alguém da sala (na sala de espera e no ranking) |
| ✖ numa frase ou desenho | esconder antes da votação |

Se a página do telão fechar ou recarregar sem querer, abra de novo e clique em
**Continuar partida**: o placar volta. Isso vale por 6 horas, no mesmo computador e navegador.

## As rodadas

| Rodada | O que a turma faz |
| --- | --- |
| ⚡ Relâmpago | marca a alternativa certa |
| 🧢 Verdade ou Caô? | decide se a afirmação está certa |
| 🔎 Caça ao Erro | toca na palavra errada da frase |
| 🔬 Raio-X | toca nas palavras pedidas (sujeito, objeto, advérbio…) |
| 🧩 Monta a Frase | põe os blocos na ordem |
| ✏️ Digita Aí | escreve a resposta, sem corretor |
| ✨ Frase Lendária | monta uma frase com blocos; o jogo confere, e a turma vota nas certas |
| 🎨 Ao Pé da Letra | desenha uma expressão sem escrever e a turma vota |
| ⚔️ X1 | duas pessoas duelam e o resto aposta em quem vence |
| 👾 Chefão | no final, a turma toda se junta contra o Borrão |

Cada aluno ainda tem cartas de poder (pontos em dobro e tirar duas erradas), há uma rodada
surpresa valendo o dobro, ranking entre as rodadas, pódio e prêmios no fim.

## Perguntas da professora

O telão e a tela **Minhas perguntas** pedem e-mail e senha. Os alunos não precisam de conta.
No primeiro acesso, clique em **Primeiro acesso: criar minha senha** e use o e-mail liberado.
As perguntas ficam na conta, então valem em qualquer computador.

Para liberar outro e-mail, inclua-o na tabela `professoras` do Supabase. Esqueceu a senha: apague o
usuário em *Authentication* no Supabase e crie a senha de novo (isso apaga as perguntas dele).

Dá para criar qualquer tipo de rodada, dentro de um assunto que já existe ou de um assunto novo.
As perguntas criadas têm prioridade sempre que o assunto delas for escolhido. Se houver mais do que
cabe no tempo da aula, o jogo sorteia entre elas.

## Banco de perguntas

- `conteudo/escolha.js`: múltipla escolha.
- `conteudo/desafios-1.js` a `desafios-3.js`: os outros tipos.

Vale a professora revisar o conteúdo antes de usar. Na múltipla escolha de `escolha.js`, o campo
`certa` conta a partir de 0. Nos outros arquivos a primeira alternativa é a certa, `*palavra*`
marca o erro e `[palavras]` marcam a resposta do Raio-X.

## Para quem cuida do site

Não há etapa de build: é HTML, CSS e JavaScript puros. Para rodar no computador:

```bash
python3 -m http.server 8000
```

Os celulares precisam abrir o mesmo site, então na aula ele precisa estar publicado.

A comunicação usa o [Supabase](https://supabase.com) (projeto `profsonayara`); o endereço e a
chave pública ficam em `config.js`. No plano gratuito:

- o projeto **pausa depois de alguns dias sem uso**. Teste o jogo na véspera da aula; se os
  celulares não conectarem, reative o projeto no painel do Supabase;
- há um limite de mensagens por mês, que dá para várias dezenas de aulas com a turma cheia.
