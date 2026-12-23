/* TODO O CONTEÚDO EDITÁVEL DO SITE FICA AQUI.
   Campos vazios ("") aparecem no site como espaço a preencher. */
const SITE = {
  nome: "Hyago",
  nomeCompleto: "Hyago Bayalarde", // menu do topo
  titulo: "Portfólio",         // palavra gigante da abertura
  foto: "midia/fotos/abertura-aberto.webp",                    // abertura: ex.: "foto.png" (recortada, sem fundo; coloque nesta pasta)
  fotoSobre: "midia/fotos/sobre-evento.jpg",               // "Olá, me chamo": ex.: "sobre.jpg" (vertical, de preferência com fundo escuro)
  empresa: "CDNTV",            // nome da empresa
  logoEmpresa: "midia/logos/cdntv.png",
  formacao: "Publicidade e Propaganda 2026 - 2030",
  instituicao: "UniRitter",
  logoFormacao: "midia/logos/uniritter.png",
  curriculo: "Curriculo-Hyago-Bayalarde.pdf", // arquivo nesta pasta
  // cada contato: [texto que aparece, link]
  contatos: {
    "E-mail": ["hyago.gbayalarde@gmail.com", "mailto:hyago.gbayalarde@gmail.com"],
    "WhatsApp": ["(51) 98564-0460", "https://wa.me/5551985640460"],
    "LinkedIn": ["hyago-bayalarde", "https://www.linkedin.com/in/hyago-bayalarde-285902246/"],
    "Instagram": ["@hyagobayalarde", "https://www.instagram.com/hyagobayalarde/"]
  }
};

/* PÁGINA INICIAL: trabalhos escolhidos, em faixas.
   "frase" é a escrita à mão; "rotulo" são as duas linhas do título ao lado do vídeo.
   "botao" é o texto e a página: videos.html e artes.html reúnem sozinhas tudo o que está em PRODUTOS.
   ABERTURA são os quatro vídeos tortos do início (precisam ter um trecho em midia/trechos). */
const ABERTURA = ["cdntv-10", "cdntv-05", "technobox-12", "nuv-03"];
const TRABALHOS = [
  { faixa: "Gravação + edição", frase: "da câmera à legenda", botao: ["Ver todos os vídeos", "videos.html"],
    itens: [
      { id: "cdntv-institucional", rotulo: ["Vídeo", "institucional"], texto: "A jornada do cliente da CDNTV." },
      { id: "cdntv-08", rotulo: ["TV digital", "para provedores"] },
      { id: "cdntv-10", rotulo: ["Esportes", "na CDNTV"] },
      { id: "technobox-08", rotulo: ["DNS gratuito", "vs. TechnoDNS"] },
      { id: "cdntv-11", rotulo: ["CDNTV", "em evento"] }
    ] },
  { faixa: "Motion design", frase: "aqui tudo se mexe", botao: ["Ver todos os vídeos", "videos.html#motion"],
    grade: ["cdntv-05", "nuv-03", "cdntv-06", "cdntv-07"] },
  { faixa: "Cards + carrosséis", frase: "parado também comunica", botao: ["Ver todas as artes", "artes.html"],
    grade: ["arte-11", "arte-15", "arte-08", "arte-05", "arte-10", "arte-12", "arte-07", "arte-09", "arte-06", "arte-14", "arte-13", "carrossel-02"] }
];

/* PÁGINAS DOS PRODUTOS: todos os vídeos e artes.
   "funcao" troca a etiqueta daquele vídeo, ex.: "Gravação, edição e apresentação". */
const PRODUTOS = {
  cdntv: {
    nome: "CDNTV",
    texto: "Plataforma de TV digital para provedores de internet que querem se diferenciar no mercado.",
    botao: "Ver todos os vídeos da CDNTV",
    grupos: [
      { titulo: "Vídeo institucional", texto: "A jornada do cliente da CDNTV.", funcao: "Gravação e edição",
        videos: [{ id: "cdntv-institucional", titulo: "Jornada do cliente CDNTV", deitado: true }] },
      { titulo: "Motion design", texto: "Animações que explicam e promovem a plataforma de forma visual.", funcao: "Edição",
        videos: [
          { id: "cdntv-05", titulo: "O futuro do entretenimento" },
          { id: "cdntv-04", titulo: "Novos títulos no VOD" },
          { id: "cdntv-07", titulo: "Halloween na CDNTV" },
          { id: "cdntv-06", titulo: "CDNTV em qualquer lugar" }
        ] },
      { titulo: "Vídeos com apresentação", texto: "Conteúdo para redes sociais conduzido por uma pessoa, com linguagem próxima e direta.", funcao: "Gravação e edição",
        videos: [
          { id: "cdntv-08", titulo: "TV digital para provedores" },
          { id: "cdntv-01", titulo: "TV personalizada" },
          { id: "cdntv-11", titulo: "CDNTV em evento" },
          { id: "cdntv-09", titulo: "Concorrente vs. CDNTV" },
          { id: "cdntv-14", titulo: "Grande Prêmio à la carte" },
          { id: "cdntv-12", titulo: "Especial de terror" },
          { id: "cdntv-10", titulo: "Esportes na CDNTV" },
          { id: "cdntv-03", titulo: "Internet + TV personalizada" },
          { id: "cdntv-13", titulo: "Clima de Natal" }
        ] }
    ]
  },
  technobox: {
    nome: "Technobox",
    texto: "Serviço de DNS profissional que ajuda provedores de internet a oferecer uma navegação mais segura aos clientes.",
    botao: "Ver todos os vídeos da Technobox",
    grupos: [
      { titulo: "Vídeos com apresentação", texto: "Um tema técnico explicado com cenas do dia a dia, humor e comparação.", funcao: "Gravação e edição",
        videos: [
          { id: "technobox-14", titulo: "A história do hacker" },
          { id: "technobox-08", titulo: "DNS gratuito vs. TechnoDNS" },
          { id: "technobox-03", titulo: "Se de repente tudo falhasse" },
          { id: "technobox-02", titulo: "3 sinais de problema no DNS" },
          { id: "technobox-06", titulo: "Confiança, segurança e monitoramento" },
          { id: "technobox-10", titulo: "Nem sempre é a internet" },
          { id: "technobox-15", titulo: "Proteção contra DDoS" },
          { id: "technobox-13", titulo: "TrickBot: o vírus que voltou" },
          { id: "technobox-09", titulo: "Sites que demoram" },
          { id: "technobox-07", titulo: "Recado para o provedor" },
          { id: "technobox-11", titulo: "Padrões de requisição" },
          { id: "technobox-04", titulo: "DNS e a experiência do cliente" },
          { id: "technobox-01", titulo: "Proteja sua rede" },
          { id: "technobox-05", titulo: "Conheça o TechnoDNS" },
          { id: "technobox-12", titulo: "Technobox em evento" }
        ] }
    ]
  },
  nuv: {
    nome: "NUV",
    texto: "Plataforma de câmeras de segurança para provedores de internet que querem ampliar o que oferecem.",
    botao: "Ver todas as artes do NUV",
    grupos: [
      { titulo: "Vídeos", texto: "Motion design e apresentação do produto.", papel: "gravação e edição", funcao: "Edição",
        videos: [
          { id: "nuv-03", titulo: "O ano está acabando" },
          { id: "nuv-01", titulo: "O que é o NUV?", funcao: "Gravação e edição" },
          { id: "nuv-02", titulo: "Monitoramento inteligente" }
        ] }
    ],
    artes: {
      titulo: "Cards e carrosséis", texto: "Artes para feed e stories.", funcao: "Criação das artes",
      itens: [
        { id: "arte-11", titulo: "Seu provedor é lembrado?" },
        { id: "arte-08", titulo: "Diferencial é estratégia" },
        { id: "arte-15", titulo: "Segurança na palma da mão" },
        { id: "carrossel-02", titulo: "3 recursos do NUV", telas: 4 },
        { id: "arte-12", titulo: "Amplie seu portfólio" },
        { id: "arte-06", titulo: "Câmera IP ou Wi-Fi?" },
        { id: "arte-05", titulo: "Internet com segurança" },
        { id: "carrossel-01", titulo: "Internet ou tranquilidade?", telas: 2 },
        { id: "arte-09", titulo: "Mais receita" },
        { id: "arte-07", titulo: "Por que apostar em câmeras" },
        { id: "arte-13", titulo: "Player web com a sua marca" },
        { id: "arte-14", titulo: "Flexibilidade total" },
        { id: "arte-10", titulo: "Ecossistema de soluções" },
        { id: "arte-04", titulo: "Seu cliente quer segurança" },
        { id: "arte-03", titulo: "Sua marca, nossa tecnologia" },
        { id: "arte-02", titulo: "Além da internet" },
        { id: "arte-01", titulo: "Soluções completas" }
      ]
    }
  }
};
