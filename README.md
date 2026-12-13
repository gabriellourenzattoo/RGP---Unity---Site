# RGP---Unity---Site

Site estático de apresentação para uma comunidade que aprende programação construindo um RPG 2D com Unity e C#.

## Arquivos principais

- `index.html`: estrutura e textos da página.
- `styles.css`: identidade visual, layout responsivo e cores em `:root`.
- `script.js`: links configuráveis, roteiro semanal e acompanhamento de progresso local.
- `assets/gameplay.gif`: imagem ou GIF de gameplay a adicionar.
- `assets/build/index.html`: entrada da build WebGL da Unity a adicionar quando estiver pronta.

O checklist do roteiro salva o progresso no navegador da pessoa participante (localStorage); nenhum dado é enviado a um servidor.

## Personalização rápida

1. Abra `script.js` e substitua os valores de `LINKS.github` e `LINKS.youtube` pelos endereços reais.
2. Atualize o título `[NOME DO JOGO]` em `index.html` quando o nome do jogo estiver definido.
3. Edite o array `ROTEIRO` em `script.js` para ajustar as semanas e os critérios de pronto.
4. Coloque a captura do jogo em `assets/gameplay.gif`. Sem ela, o site mostra uma ilustração de reserva.
5. Quando existir uma build WebGL, coloque seus arquivos em `assets/build/`. O site mostra "Em breve" enquanto `assets/build/index.html` não estiver disponível.

## Hospedagem no Render

O arquivo `render.yaml` configura um Static Site ligado à branch `main`, publica a raiz do repositório e não instala dependências nem executa build.

1. No Render, escolha **New → Blueprint** e conecte este repositório GitHub.
2. Selecione a branch `main` e confirme a configuração encontrada em `render.yaml`.
3. Crie o Blueprint. O Render vai publicar o site e fornecer um endereço `*.onrender.com`.

Também é possível criar um **Static Site** manualmente: escolha a branch `main`, deixe **Root Directory** em branco, use o comando de build `echo 'No build step required'` e defina **Publish Directory** como `.`.

## GitHub Pages e teste local

O projeto não precisa de instalação, framework ou etapa de build. Para testar, abra `index.html` em um servidor estático local. Para publicar no GitHub Pages, configure o repositório para servir a pasta raiz da branch `main`.
