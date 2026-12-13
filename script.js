// LINKS reúne os endereços externos do projeto para facilitar a edição.
const LINKS = {
  discord: "https://discord.gg/EpG8w8emS",
  github: "[LINK_DO_GITHUB]",
  youtube: "[LINK_DO_YOUTUBE]",
  roteiro: "[LINK_DO_ROTEIRO]"
};

// Cada etapa guarda o conteúdo da timeline em um só lugar.
const ROTEIRO = [
  {
    semana: 1,
    titulo: "Personagem que se move",
    csharp: "variáveis, Update()",
    unity: "Transform",
    pronto: "O personagem responde ao teclado e se move na cena."
  },
  {
    semana: 2,
    titulo: "Pulo e gravidade",
    csharp: "condicionais",
    unity: "Rigidbody 2D, colisores",
    pronto: "O personagem pula e volta ao chão sem atravessá-lo."
  },
  {
    semana: 3,
    titulo: "Moedas que somam pontos",
    csharp: "métodos, triggers",
    unity: "Tags",
    pronto: "Coletar uma moeda aumenta a pontuação uma única vez."
  },
  {
    semana: 4,
    titulo: "Inimigo que patrulha",
    csharp: "listas, laços",
    unity: "Prefabs, Instantiate",
    pronto: "O inimigo percorre uma rota e muda de direção nos limites."
  },
  {
    semana: 5,
    titulo: "Interface e menu",
    csharp: "classes, herança",
    unity: "Canvas, UI",
    pronto: "A tela mostra a pontuação e o menu inicia a partida."
  },
  {
    semana: 6,
    titulo: "Fases e reinício",
    csharp: "eventos, enum",
    unity: "SceneManager",
    pronto: "O jogador consegue trocar de fase e reiniciar a atual."
  },
  {
    semana: 7,
    titulo: "Build final e polimento",
    csharp: "organização do código",
    unity: "Build Settings",
    pronto: "A build abre e permite jogar a versão final do projeto."
  }
];

// Cria os cards do roteiro usando os dados acima.
function renderizarRoteiro() {
  const lista = document.querySelector("#roadmap-list");
  if (!lista) return;

  lista.innerHTML = ROTEIRO.map((etapa) => `
    <li class="roadmap-item">
      <span class="roadmap-marker" aria-hidden="true">${String(etapa.semana).padStart(2, "0")}</span>
      <article class="roadmap-card" aria-labelledby="week-${etapa.semana}-title">
        <div class="roadmap-card-heading">
          <p class="week-label">SEMANA ${etapa.semana}</p>
          <h3 id="week-${etapa.semana}-title">${etapa.titulo}</h3>
        </div>
        <dl class="concept-list">
          <div class="concept-item">
            <dt>Conceitos de C#</dt>
            <dd>${etapa.csharp}</dd>
          </div>
          <div class="concept-item">
            <dt>Conceitos de Unity</dt>
            <dd>${etapa.unity}</dd>
          </div>
        </dl>
        <p class="ready-criterion"><span>Critério de pronto</span>${etapa.pronto}</p>
        <label class="week-completion">
          <input class="week-checkbox" type="checkbox" data-week="${etapa.semana}" aria-label="Marcar a semana ${etapa.semana} como concluída">
          <span>Concluí esta etapa</span>
        </label>
      </article>
    </li>
  `).join("");
}

// Guarda as semanas concluídas neste navegador, sem enviar dados a um servidor.
const CHAVE_PROGRESSO = "rgp-unity-site-progresso-v1";
let semanasConcluidas = new Set();
let armazenamentoDisponivel = true;

function carregarProgresso() {
  try {
    const salvo = JSON.parse(window.localStorage.getItem(CHAVE_PROGRESSO) || "[]");
    const semanasValidas = new Set(ROTEIRO.map((etapa) => etapa.semana));
    if (!Array.isArray(salvo)) return new Set();
    return new Set(salvo.filter((semana) => Number.isInteger(semana) && semanasValidas.has(semana)));
  } catch {
    armazenamentoDisponivel = false;
    return new Set();
  }
}

function salvarProgresso() {
  try {
    window.localStorage.setItem(CHAVE_PROGRESSO, JSON.stringify([...semanasConcluidas].sort((a, b) => a - b)));
  } catch {
    armazenamentoDisponivel = false;
  }
}

function atualizarProgresso() {
  const contador = document.querySelector("#progress-count");
  const medidor = document.querySelector("#roadmap-progress");
  const botaoZerar = document.querySelector("#reset-progress");
  const nota = document.querySelector("#progress-note");
  const total = ROTEIRO.length;
  const concluidas = semanasConcluidas.size;

  if (contador) contador.textContent = `${concluidas} de ${total} semanas concluídas`;
  if (medidor) {
    medidor.max = total;
    medidor.value = concluidas;
  }
  if (botaoZerar) botaoZerar.hidden = concluidas === 0;
  if (nota) {
    nota.textContent = armazenamentoDisponivel
      ? "Seu progresso fica salvo neste navegador."
      : "O navegador não permite salvar agora; seu progresso vale até fechar esta página.";
  }

  document.querySelectorAll(".roadmap-item").forEach((item) => {
    const caixa = item.querySelector(".week-checkbox");
    if (!caixa) return;
    const concluida = semanasConcluidas.has(Number(caixa.dataset.week));
    caixa.checked = concluida;
    item.classList.toggle("is-complete", concluida);
  });
}

function configurarProgresso() {
  const caixas = document.querySelectorAll(".week-checkbox");
  const botaoZerar = document.querySelector("#reset-progress");
  if (!caixas.length) return;

  semanasConcluidas = carregarProgresso();
  caixas.forEach((caixa) => {
    caixa.addEventListener("change", () => {
      const semana = Number(caixa.dataset.week);
      if (caixa.checked) semanasConcluidas.add(semana);
      else semanasConcluidas.delete(semana);
      salvarProgresso();
      atualizarProgresso();
    });
  });

  if (botaoZerar) {
    botaoZerar.addEventListener("click", () => {
      semanasConcluidas.clear();
      salvarProgresso();
      atualizarProgresso();
    });
  }

  atualizarProgresso();
}

// Mostra um aviso discreto quando alguém clica em um link ainda não configurado.
let avisoTimer;
function mostrarAviso(mensagem) {
  const aviso = document.querySelector("#link-notice");
  if (!aviso) return;

  window.clearTimeout(avisoTimer);
  aviso.textContent = mensagem;
  aviso.hidden = false;
  aviso.classList.add("is-visible");
  avisoTimer = window.setTimeout(() => {
    aviso.classList.remove("is-visible");
    aviso.hidden = true;
  }, 4200);
}

// Preenche os links da página a partir do objeto LINKS.
function configurarLinks() {
  document.querySelectorAll("[data-link]").forEach((elemento) => {
    const chave = elemento.dataset.link;
    const endereco = LINKS[chave];
    if (!endereco) return;

    // Enquanto não há um roteiro externo, o atalho leva à seção desta página.
    const roteiroNaPagina = chave === "roteiro" && endereco === "[LINK_DO_ROTEIRO]";
    elemento.href = roteiroNaPagina ? "#roteiro" : endereco;

    if (roteiroNaPagina) return;

    if (endereco.startsWith("https://") || endereco.startsWith("http://")) {
      elemento.target = "_blank";
      elemento.rel = "noopener noreferrer";
      return;
    }

    // Evita que os valores de exemplo abram endereços quebrados.
    if (endereco.startsWith("[")) {
      const nome = chave === "github" ? "GitHub" : "YouTube";
      elemento.setAttribute("aria-label", `${elemento.textContent.trim()}. Link de ${nome} ainda não configurado.`);
      elemento.addEventListener("click", (evento) => {
        evento.preventDefault();
        mostrarAviso(`O link do ${nome} ainda não foi configurado. Atualize LINKS.${chave} em script.js.`);
      });
    }
  });
}

// Mostra a captura real quando o arquivo de gameplay for adicionado ao projeto.
function configurarGameplay() {
  const imagem = document.querySelector(".gameplay-image");
  const moldura = document.querySelector(".game-frame");
  if (!imagem || !moldura) return;

  const mostrarCaptura = () => moldura.classList.add("has-gameplay");
  imagem.addEventListener("load", mostrarCaptura);
  if (imagem.complete && imagem.naturalWidth > 0) mostrarCaptura();
}

// Marca no menu a seção que está visível para orientar quem está rolando a página.
function configurarNavegacaoAtiva() {
  if (!("IntersectionObserver" in window)) return;

  const links = [...document.querySelectorAll(".site-nav a[href^='#']")];
  const secoes = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);
  if (!secoes.length) return;

  const observador = new IntersectionObserver((entradas) => {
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

// Só revela o iframe se a build WebGL realmente existir no caminho esperado.
async function verificarPrototipo() {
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
    // Se o arquivo não existir ou a página estiver sem servidor, fica o aviso "Em breve".
  }
}

// Solicita a tela cheia do protótipo quando o navegador permitir.
function configurarTelaCheia() {
  const iframe = document.querySelector("#prototype-frame");
  const botao = document.querySelector("#fullscreen-button");
  if (!iframe || !botao) return;

  botao.addEventListener("click", async () => {
    if (typeof iframe.requestFullscreen !== "function") {
      mostrarAviso("Este navegador não oferece tela cheia para o protótipo.");
      return;
    }

    try {
      await iframe.requestFullscreen();
    } catch {
      mostrarAviso("Não foi possível abrir em tela cheia. Tente novamente pelo navegador.");
    }
  });
}

// Atualiza o ano do rodapé sem precisar editar o HTML todo ano.
function atualizarAno() {
  const ano = document.querySelector("#current-year");
  if (ano) ano.textContent = String(new Date().getFullYear());
}

document.addEventListener("DOMContentLoaded", () => {
  renderizarRoteiro();
  configurarLinks();
  configurarGameplay();
  configurarProgresso();
  configurarNavegacaoAtiva();
  configurarMenu();
  configurarTelaCheia();
  atualizarAno();
  verificarPrototipo();
});
