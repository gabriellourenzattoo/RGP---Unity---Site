# RGP---Unity---Site

Site estático de apresentação de `[NOME DO JOGO]`, um RPG 2D desenvolvido com Unity e C#. A página destaca o jogo, suas capturas e o protótipo — não é um curso ou roteiro de aulas.

## Arquivos principais

- `index.html`: seções de apresentação, galeria e demo.
- `styles.css`: identidade visual responsiva e cores em `:root`.
- `script.js`: links oficiais, imagens e controles do protótipo.
- `assets/gameplay.gif`: captura principal do jogo para o destaque da página.
- `assets/screenshots/`: capturas de cenário, personagens e gameplay.
- `assets/build/index.html`: entrada da build WebGL da Unity, quando estiver pronta.
- `render.yaml`: configuração do site estático no Render.

## Atualizar o conteúdo do jogo

1. Substitua `[NOME DO JOGO]` pelo nome definitivo em `index.html`.
2. Adicione o GIF principal em `assets/gameplay.gif`.
3. Adicione as capturas em `assets/screenshots/mundo.png`, `assets/screenshots/personagens.png` e `assets/screenshots/gameplay.png`. Enquanto cada arquivo não existir, a página mostra uma arte de reserva.
4. Atualize `LINKS.github` e `LINKS.youtube` no começo de `script.js` quando os endereços oficiais estiverem definidos.
5. Coloque os arquivos da demo WebGL em `assets/build/`, mantendo `index.html` como entrada. A área de jogo sai de “Em breve” quando a página da build estiver disponível.

## Hospedagem no Render

`render.yaml` configura um Static Site ligado à branch `main`, publica a raiz do repositório e não precisa de dependências nem de uma etapa de build.

No Render, escolha **New → Blueprint**, conecte este repositório GitHub, selecione `main` e confirme a configuração do Blueprint. Após a criação, o Render fornece um endereço `*.onrender.com`.

Para configurar manualmente, crie um **Static Site** com a branch `main`, deixe **Root Directory** em branco, use `echo 'No build step required'` como comando de build e `.` como **Publish Directory**.

O site também pode ser servido pelo GitHub Pages usando a pasta raiz da branch `main`.
