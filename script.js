// Links externos do jogo: troque os valores de exemplo quando os canais estiverem definidos.
const LINKS = {
  discord: "https://discord.gg/EpG8w8emS",
  github: "[LINK_DO_GITHUB]",
  youtube: "[LINK_DO_YOUTUBE]"
};

// Mostra um aviso se alguém tocar em um canal que ainda não tem endereço.
let avisoTimer;
function mostrarAviso(mensagem) {
  const aviso = document.querySelector("#link-notice");
  if (!aviso) return;

  window.clearTimeout(avisoTimer);
  aviso.textContent = mensagem;
  aviso.hidden = false;
  avisoTimer = window.setTimeout(() => {
    aviso.hidden = true;
  }, 4200);
}

// Preenche os atalhos externos com os endereços de LINKS.
function configurarLinks() {
  document.querySelectorAll("[data-link]").forEach((elemento) => {
    const chave = elemento.dataset.link;
    const endereco = LINKS[chave];
    if (!endereco) return;

    if (endereco.startsWith("https://") || endereco.startsWith("http://")) {
      elemento.href = endereco;
      elemento.target = "_blank";
      elemento.rel = "noopener noreferrer";
      return;
    }

    elemento.href = "#acompanhe";
    const nome = chave === "github" ? "GitHub" : "YouTube";
    elemento.setAttribute("aria-label", `${elemento.textContent.trim()}. Link de ${nome} ainda não configurado.`);
    elemento.addEventListener("click", (evento) => {
      evento.preventDefault();
      mostrarAviso(`O link do ${nome} ainda não foi configurado em LINKS.${chave}.`);
    });
  });
}

// Revela uma imagem real quando o arquivo for adicionado; sem arquivo, mantém o visual de reserva.
function configurarImagens() {
  document.querySelectorAll(".showcase-image").forEach((imagem) => {
    const moldura = imagem.closest("[data-image-frame]");
    if (!moldura) return;

    const mostrarImagem = () => moldura.classList.add("has-image");
    imagem.addEventListener("load", mostrarImagem);
    if (imagem.complete && imagem.naturalWidth > 0) mostrarImagem();
  });
}

// Marca no menu a seção que está visível durante a rolagem.
function configurarNavegacaoAtiva() {
  const Observador = window.IntersectionObserver;
  if (!Observador) return;

  const links = [...document.querySelectorAll(".site-nav a[href^='#']")];
  const secoes = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);
  if (!secoes.length) return;

  const observador = new Observador((entradas) => {
    const visiveis = entradas
      .filter((entrada) => entrada.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
    if (!visiveis.length) return;

    const idAtivo = visiveis[0].target.id;
    links.forEach((link) => {
      if (link.hash === `#${idAtivo}`) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }, { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.15, 0.4, 0.7] });

  secoes.forEach((secao) => observador.observe(secao));
}

// Abre e fecha o menu compacto em telas pequenas.
function configurarMenu() {
  const botao = document.querySelector(".nav-toggle");
  const menu = document.querySelector("#site-nav");
  if (!botao || !menu) return;

  botao.addEventListener("click", () => {
    const estaAberto = botao.getAttribute("aria-expanded") === "true";
    botao.setAttribute("aria-expanded", String(!estaAberto));
    botao.setAttribute("aria-label", estaAberto ? "Abrir menu" : "Fechar menu");
    menu.classList.toggle("is-open", !estaAberto);
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      botao.setAttribute("aria-expanded", "false");
      botao.setAttribute("aria-label", "Abrir menu");
      menu.classList.remove("is-open");
    });
  });

  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") {
      botao.setAttribute("aria-expanded", "false");
      botao.setAttribute("aria-label", "Abrir menu");
      menu.classList.remove("is-open");
    }
  });
}

// Só mostra o iframe quando a build do jogo estiver publicada.
async function verificarDemo() {
  const iframe = document.querySelector("#prototype-frame");
  const placeholder = document.querySelector("#prototype-placeholder");
  const botaoTelaCheia = document.querySelector("#fullscreen-button");
  if (!iframe || !placeholder || !botaoTelaCheia) return;

  try {
    const resposta = await fetch(iframe.getAttribute("src"), { method: "HEAD", cache: "no-store" });
    if (!resposta.ok) return;

    iframe.hidden = false;
    placeholder.hidden = true;
    botaoTelaCheia.hidden = false;
  } catch {
    // A mensagem "Em breve" continua visível até a build existir.
  }
}

// Abre a demo em tela cheia quando o navegador permitir.
function configurarTelaCheia() {
  const iframe = document.querySelector("#prototype-frame");
  const botao = document.querySelector("#fullscreen-button");
  if (!iframe || !botao) return;

  botao.addEventListener("click", async () => {
    if (typeof iframe.requestFullscreen !== "function") {
      mostrarAviso("Este navegador não oferece tela cheia para a demo.");
      return;
    }

    try {
      await iframe.requestFullscreen();
    } catch {
      mostrarAviso("Não foi possível abrir a demo em tela cheia.");
    }
  });
}

// Atualiza o ano do rodapé automaticamente.
function atualizarAno() {
  const ano = document.querySelector("#current-year");
  if (ano) ano.textContent = String(new Date().getFullYear());
}

document.addEventListener("DOMContentLoaded", () => {
  configurarLinks();
  configurarImagens();
  configurarNavegacaoAtiva();
  configurarMenu();
  configurarTelaCheia();
  atualizarAno();
  verificarDemo();
});
