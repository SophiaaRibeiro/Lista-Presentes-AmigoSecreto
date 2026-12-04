
const LINK_GRUPO_ACHADINHOS = "https://chat.whatsapp.com/KoaBIZ3i0km480jW5j54FD?s=cl&p=i&iam=2";

// Mensagem das pastas sem presentes
const MSG_VAZIO = "Os presentes ainda estão chegando! Em breve teremos os links por aqui. 🎁";


const participantes = [
  { nome: "Priscila", icone: "🎄", presentes: [
    { nome: "Kit Maiô Macaquinho de Natação e Hidroginástica + Touca", preco: "R$ 59,90",
      specs: [["Tamanho", "G"]],
      // ATENÇÃO: link informado na atualização. O link anterior desta posição era https://s.shopee.com.br/6L6RWbgQeh
      url: "https://s.shopee.com.br/8AYAcw97fd" },
    { nome: "Pé de Pato Nadadeira Aquática Para Natação Mergulho", preco: "R$ 73,90",
      specs: [["Tamanho", "L"], ["Numeração", "39-41"]],
      url: "https://s.shopee.com.br/6q2hMYT2Bk?share_channel_code=1" }
    // Presente 3 mantido (não houve atualização de detalhes para ele)
    // { nome: "Presente 3", url: "https://s.shopee.com.br/2gDCwMhxO7?share_channel_code=1" }
  ]},
  { nome: "Titah", icone: "⭐", presentes: [
    { nome: "Sandália Vizzano Feminina Salto Baixo Bloco Grosso Conforto Social Original", preco: "R$ 79,99",
      specs: [["Cor", "Bege"], ["Tamanho", "34"]],
      url: "https://br.shp.ee/581Cz5uc" }
  ]},
  { nome: "Paty", icone: "🎀",
    aviso: { texto: "A Paty tem preferência pelos produtos de SKINCARE! ❤️ Se possível, priorize os itens de cuidados com a pele na hora de escolher o presente." },
    presentes: [
    { nome: "Kit Protetor Colchão Impermeável Casal Padrão + 2 Capas De Travesseiro", preco: "R$ 79,99",
      url: "https://meli.la/1GJQVWV" },
    { nome: "Aquecedor Ar Elétrico P/ Ambientes Quarto Portátil Agrantt", preco: "R$ 71,60",
      specs: [["Voltagem", "110V"]],
      url: "https://meli.la/1fsdm7x" },
    { nome: "Principia Kit Niacinamida Com Hidratante Diário", preco: "R$ 81,33",
      specs: [["Categoria", "Skincare"]],
      url: "https://meli.la/2WcrKns" },
    { nome: "Hidratante Desodorante Corporal Wild Cat 350ml", preco: "R$ 84,90",
      url: "https://www.mahogany.com.br/wild-cat-hidratante-desodorante-corporal-350-ml-mahogany/p" },
    { nome: "Celimax The Vita A Retinal Shot Tightening Booster 15ml", preco: "R$ 39,00",
      specs: [["Categoria", "Skincare"]],
      url: "https://shopee.com.br/Celimax-The-Vita-A-Retinal-Shot-Tightening-Booster-15ml-i.389806204.22799877920" },
    { nome: "La Roche-Posay Cicaplast Baume B5+ Cuidado Multirreparador Calmante", preco: "R$ 41,49",
      specs: [["Categoria", "Skincare"]],
      url: "https://www.amazon.com.br/Roche-La-Roche-Posay-Cicaplast-Cuidado-Multirreparador-Calmante/dp/B0C3S51L34" }
  ]},
  { nome: "Sophia", icone: "❄️",
    aviso: {
      titulo: "🎁 Atenção ao valor do presente!",
      texto: "A faixa de preço do nosso Amigo Secreto é de R$ 80,00. Caso não escolha um presente individual próximo desse valor, você pode optar por comprar os dois presentes mais baratos da lista, que juntos totalizam R$ 79,98!",
      itens: ["Expositor de perfumes: R$ 29,99", "Kit de pijamas: R$ 49,99", "Total: R$ 79,98"]
    },
    presentes: [
    { nome: "Conjunto Line Academia Poliamida Premium Top Bojo Removível Shorts Grosso Zero Transparência Bicolor", preco: "R$ 78,67",
      specs: [["Cor", "Marrom"], ["Tamanho", "GG"]],
      url: "https://s.shopee.com.br/8pnkBBaWnS?share_channel_code=1" },
    { nome: "Kit 2 Pijamas Femininos Malha Levinha Verão Conjunto Curto Estampas Sortidas Tecido Geladinho Confortável", preco: "R$ 49,99",
      specs: [["Tamanho", "G"]],
      url: "https://s.shopee.com.br/9Kk4lGQ8Wj?share_channel_code=1" },
    { nome: "Expositor de Perfumes Cosméticos 3 Andares Multiuso Organizador Prateleira Diamante Porta Maquiagem", preco: "R$ 29,99",
      specs: [["Cor", "Transparente"]],
      url: "https://s.shopee.com.br/4LLOoKXpNa?share_channel_code=1" },
    { nome: "Sandália Feminina Lóris Rasteira Papete Flatform Spike Fivela Confortável 052-079", preco: "R$ 93,00",
      specs: [["Forma de pagamento informada", "Pix"], ["Cor", "Café"], ["Tamanho", "39"]],
      url: "https://s.shopee.com.br/1gKfjrKGBN?share_channel_code=1" }
  ]},
  { nome: "Rose", icone: "🔔", presentes: [
    { nome: "Kit Cura e Reencontro | Ferido pelo Processo, Curado pelo Propósito + Até te Encontrar", preco: "R$ 79,90",
      url: "https://livrariakadima.com.br/products/kit-cura-e-reencontro?_pos=1&_sid=758829718&_ss=r&fbclid=PAdGRzdgV4845leHRuA2FlbQEwAHBkb2YCYWRpZAGrOdzBX9DSc3J0YwZhcHBfaWQPNTY3MDY3MzQzMzUyNDI3AAGnkzsJ0orGa7iv06suWnlVv6eFT8oyO0Ib9OhWVlOaaG0qAYn2hcTXQZac1VQ_aem_048nX9NZGS0hdJOTcY5S5w&utm_source=facebook&utm_medium=paid&campaign_id=120253347132960530&ad_id=120253347652490530&utm_id=120253347132960530&utm_content=120253347652490530&utm_term=120253347132970530&utm_campaign=120253347132960530" },
    { nome: "Livro Até te Encontrar", preco: "R$ 57,90",
      url: "https://lp.livrariakadima.com.br/livro-ate-te-encontrar/?fbclid=PAdGRzdgV4PfdleHRuA2FlbQEwAHBkb2YCYWRpZAGrOaczs-mSc3J0YwZhcHBfaWQPNTY3MDY3MzQzMzUyNDI3AAGnGrcgnhCCjzXjhcd4yO_8YWUz0M5xbH3Ku4Z0hgiucSpwhymxBZIQjq05_gM_aem_J2CQjmwu6ZcOoThrzFoGwQ&utm_source=facebook&utm_medium=paid&campaign_id=120253205317480530&ad_id=120253205322450530&utm_id=120253205317480530&utm_content=120253205322450530&utm_term=120253205317280530&utm_campaign=120253205317480530" },
    { nome: "Ferido pelo Processo, Curado pelo Propósito", preco: "R$ 57,90",
      url: "https://lp.livrariakadima.com.br/feridopeloprocesso/?fbclid=PAdGRzdgV4PSFleHRuA2FlbQEwAHBkb2YCYWRpZAGrOaKrp0GSc3J0YwZhcHBfaWQPNTY3MDY3MzQzMzUyNDI3AAGnsy-i59Ju4WDq2-GhFFoQErpCQ3MesgtedrwH_yRYvCJ_1LUqPw3er4czmT4_aem_ynzBxDgayOhoDDR2dLRwmw&utm_source=facebook&utm_medium=paid&campaign_id=120253185854500530&ad_id=120253185867240530&utm_id=120253185854500530&utm_content=120253185867240530&utm_term=120253185854680530&utm_campaign=120253185854500530" }
  ]},
  { nome: "Otavio", icone: "🧦", presentes: [
    { nome: "Headset Gamer Mancer Twilight, Rainbow, Drivers 50mm, Branco, MCR-TLT-WH01", preco: "R$ 93,01",
      specs: [["Forma de pagamento informada", "Pix"], ["Cor", "Branco"]],
      url: "https://s.shopee.com.br/qlYTB47u5" }
  ]},
  { nome: "Giovanna de casa", icone: "🕯️", presentes: [
    { nome: "Kit 7 Peças Bowl com 6 Taças de Vidro Para Sobremesa Wolff Conjunto para Doces Mesa Posta Café e Receber Praticidade Uso", preco: "R$ 93,96",
      url: "https://s.shopee.com.br/7fbssIl9Ko" },
    { nome: "Jogo De Facas 6 Peças Tramontina Plenus Com Suporte e Cabo Preto", preco: "R$ 108,21",
      specs: [["Forma de pagamento informada", "Pix"], ["Cor", "Preto"]],
      url: "https://s.shopee.com.br/20xW7xIIzt" }
  ]},
  { nome: "Helena", icone: "🍪", presentes: [
    { nome: "Sandália Infantil Feminina Molekinha com Laço e Coração Confortável Numeração 25 ao 34", preco: "R$ 79,99",
      specs: [["Tamanho", "32"]],
      url: "https://s.shopee.com.br/7VISllMJBK" }
  ]},
  { nome: "Lucas", icone: "🦌", presentes: [
    { nome: "Headphone Kimaster K80 Bluetooth 5.1 – Com Case, Rádio FM, 12 h Bateria", preco: "R$ 79,99",
      specs: [["Cor", "Preto"]],
      url: "https://br.shp.ee/ar8VpKTC" }
  ]},
  { nome: "Gi Tavinho", icone: "✨", presentes: [
    { nome: "Sandália Birken Papete Feminina Fivela Ajustável de Strass de Luxo Design MEIJILE", preco: "R$ 79,80",
      specs: [["Cor", "Dourada"], ["Tamanho", "39"]],
      url: "https://s.shopee.com.br/4qHia15ORz" }
  ]},
  { nome: "Nena",     icone: "🤶🏻", presentes: [
    { nome: "Body Splash Desodorante Colônia Cuide-Se Bem Deleite Caramelizado", preco: "R$R$73,05",
      url: "https://a.co/d/0bG7ef5j" },
      { nome: "Body Splash Feminino Natura Luna 200 ml", preco: "R$ 74,90",
      url: "https://www.natura.com.br/p/body-splash-feminino-natura-luna-200-ml/NATBRA-116854?position=4&listTitle=category+page+list+showcase+-+luna" },
      { nome: "Body Splash Tododia Ameixa e Flor de Baunilha 200 ml", preco: "R$ 48,45",
      url: "https://www.natura.com.br/p/body-splash-desodorante-colonia-tododia-ameixa-e-flor-de-baunilha-200-ml/NATBRA-100679?gclsrc=aw.ds&gad_source=1&gad_campaignid=19886931984&gbraid=0AAAAADe488hcxyfrohx2FXyEBE1SmKpQh&gclid=Cj0KCQiA5snYBhDCARIsAAfbTj4lt8lLEt_jlFa1WcShlguFnGMV-jSTCiPjZ-WIIDRRoeQZhbh4BusaAhZ6EALw_wcB" }
  ] },
    { nome: "Sergio", icone: "🎅", presentes: [
    { nome: "Bota CAT Coturno Preto Palmilha Gel Ortopédica Couro Masculino", preco: "R$ 82,07",
      specs: [["Tamanho", "39"]],
      url: "https://s.shopee.com.br/30q4tofdEL?share_channel_code=1" }
  ]},
  { nome: "Roberto", icone: "⛄", presentes: [
    { nome: "Frigideira Funda Antiaderente Tramontina 24Cm", preco: "R$ 68,91",
      url: "https://br.shp.ee/C3mfDHQD" },
    { nome: "Tabua Queijos e Frios + Kit Espátulas 04 Peças", preco: "R$ 77,79",
      url: "https://br.shp.ee/KxDiuFpn" },
    { nome: "Faqueiro Tramontina Búzios 24 peças talheres em Aço Inox cozinha garfo faca colher", preco: "R$ 79,90",
      url: "https://br.shp.ee/8CdioXzg" },
    { nome: "Kit Açucareiro Meleira Travessa 3 Peças Coração Bolinha Em Vidro Lyor", preco: "R$ 74,90",
      url: "https://br.shp.ee/FLErvMa6" },
    { nome: "Jogo de Petisqueira 3 Bowls com Bandeja em Cerâmica Retangular", preco: "R$ 79,95",
      url: "https://br.shp.ee/hwXMajbt" },
    { nome: "Saladeira 26 Cm Oxford Ryo Maresia", preco: "R$ 76,90",
      url: "https://br.shp.ee/aVWs9fjP" }
  ]},
  { nome: "Theo", icone: "🧣", presentes: [
    { nome: "Conjunto Camisa e Bermuda Menino Infantil Kit Camiseta e Shorts", preco: "R$ 72,36",
      specs: [["Cor", "Preto"],["Tamanho", "6"]],
      url: "https://br.shp.ee/4tTdtRrF" }
  ]}
];


const $ = (id) => document.getElementById(id);
const plural = (n) => (n === 1 ? "1 presente" : n + " presentes");

function el(tag, classe, texto) {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (texto) e.textContent = texto;
  return e;
}

/* ----- Aviso fixo: abre/fecha o texto completo ----- */
function definirAviso(aberto) {
  $("aviso").classList.toggle("aberto", aberto);
  $("btn-aviso").setAttribute("aria-expanded", aberto);
  $("btn-aviso").textContent = aberto ? "Ocultar aviso completo" : "Ler aviso completo";
}

function mostrar(id) {
  document.querySelectorAll(".tela").forEach((t) => t.classList.remove("tela--ativa"));
  $(id).classList.add("tela--ativa");
  definirAviso(id === "tela-inicio"); // completo na home, compacto nas pastas
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function montarInicio() {
  const grade = $("grade");
  participantes.forEach((p) => {
    const b = el("button", "pasta");
    b.type = "button";
    b.append(el("span", "pasta__icone", p.icone), el("span", "pasta__nome", p.nome));
    b.append(el("span", "pasta__qtd", plural(p.presentes.length)));
    if (!p.presentes.length) b.append(el("span", "selo", "Aguardando links"));
    b.addEventListener("click", () => abrirPasta(p));
    grade.append(b);
  });
  const faltam = participantes.filter((p) => !p.presentes.length).map((p) => p.nome);
  $("resumo").textContent = faltam.length
    ? `🎁 Ainda aguardando links: ${faltam.join(", ")}`
    : "🎁 Todos os participantes já enviaram seus links!";
}

function montarCard(g) {
  const card = el("article", "presente");
  card.append(el("h3", "", g.nome));
  if (g.descricao) card.append(el("p", "", g.descricao));
  if (g.preco) card.append(el("div", "preco", g.preco));
  if (g.specs && g.specs.length) {
    const bloco = el("div");
    bloco.append(el("div", "specs-titulo", "Especificações"));
    const chips = el("div", "chips");
    g.specs.forEach(([rotulo, valor]) => {
      chips.append(el("span", "chip" + (rotulo === "Categoria" ? " chip--destaque" : ""), `${rotulo}: ${valor}`));
    });
    bloco.append(chips);
    card.append(bloco);
  }
  const a = el("a", "btn btn--vermelho", "Ver presente");
  a.href = g.url; // link original, sem alterações
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  card.append(a);
  return card;
}

function abrirPasta(p) {
  $("pasta-titulo").textContent = `${p.icone} ${p.nome}`;
  $("pasta-contagem").textContent = plural(p.presentes.length) + " cadastrado" + (p.presentes.length === 1 ? "" : "s");

  // Aviso especial da pessoa (antes da lista)
  const nota = $("nota-pasta");
  nota.replaceChildren();
  if (p.aviso) {
    const n = el("div", "nota");
    if (p.aviso.titulo) n.append(el("h3", "", p.aviso.titulo));
    n.append(el("p", "", p.aviso.texto));
    if (p.aviso.itens) {
      const ul = el("ul");
      p.aviso.itens.forEach((t) => ul.append(el("li", t.startsWith("Total") ? "total" : "", t)));
      n.append(ul);
    }
    nota.append(n);
  }

  const lista = $("lista-presentes");
  lista.replaceChildren();
  if (!p.presentes.length) lista.append(el("div", "vazio", MSG_VAZIO));
  p.presentes.forEach((g) => lista.append(montarCard(g)));
  mostrar("tela-pasta");
}

$("btn-grupo").href = LINK_GRUPO_ACHADINHOS;
$("btn-aviso").addEventListener("click", () => definirAviso(!$("aviso").classList.contains("aberto")));
$("btn-voltar").addEventListener("click", () => mostrar("tela-inicio"));
// Na home, o aviso completo recolhe ao rolar para não ocupar a tela
window.addEventListener("scroll", () => {
  if ($("tela-inicio").classList.contains("tela--ativa") && window.scrollY > 320) definirAviso(false);
});
montarInicio();
