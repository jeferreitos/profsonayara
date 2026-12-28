# Quiz de Português

Jogo de perguntas para a sala de aula: a professora projeta a tela e os alunos respondem pelo celular.

## Como jogar

1. No computador ligado ao projetor, abra `professora.html` no endereço do site.
2. Marque um ou mais assuntos da aula e clique em **Abrir sala**.
3. Os alunos apontam a câmera para o QR code (ou abrem o site e digitam o código) e escrevem o nome.
4. Clique em **Começar**. Cada pergunta dura 20 segundos; acertar rápido vale mais pontos.

Não recarregue a tela da professora durante o jogo, porque o placar fica nela.

## Perguntas

Edite `perguntas.js`. O campo `certa` conta a partir de 0 (0 é a primeira opção).

## Rodar no computador

```bash
python3 -m http.server 8000
```

Os celulares precisam de internet para falar com o Supabase e de um endereço que consigam abrir,
por isso na aula o site deve estar publicado (por exemplo, na Vercel). Não há etapa de build.
