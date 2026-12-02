// ============================================================================
// All site copy lives here, in English and Brazilian Portuguese.
// Edit this file, then run `node tools/build.mjs` to regenerate the pages.
// Strings may contain trusted HTML (<b>, <br/>, <span class='o'>).
// ============================================================================

export const SITE = {
  url: "https://www.canyongamestudio.com",
  name: "Canyon Game Studio",
  email: "contact@canyongamestudio.com",
  founded: "2025",
  instagram: "https://www.instagram.com/canyongamestudio/",
  linkedin: "https://www.linkedin.com/company/canyon-game-studio/",
  steamDeveloper: "https://store.steampowered.com/developer/canyongamestudio",
  steamStore: "https://store.steampowered.com/app/3591370/Trash_Party/",
  steamDemo: "https://store.steampowered.com/app/5394270/Trash_Party_Demo/",
  // Steam Next Fest ends 26 Oct 2026, 10:00 PDT. After this the demo button
  // disappears (main.js does it live; rebuilding also updates share texts).
  demoEnds: Date.UTC(2026, 9, 26, 17),
};

// Steam reads these in its UTM report (Steamworks > Marketing > UTM Analytics).
export const utm = (url, campaign, content) =>
  `${url}?utm_source=canyongamestudio&utm_medium=website&utm_campaign=${campaign}&utm_content=${content}`;

export const LANGS = {
  en: { code: "en", hreflang: "en", ogLocale: "en_US", prefix: "" },
  pt: { code: "pt-BR", hreflang: "pt-BR", ogLocale: "pt_BR", prefix: "/pt" },
};

// ---------------------------------------------------------------------------
// Shared UI + home page
// ---------------------------------------------------------------------------
export const T = {
  en: {
    skip: "Skip to content",
    newTab: " (opens in a new tab)",
    langLabel: "Language",
    nav_about: "Who We Are", nav_games: "Games", nav_contact: "Contact",

    home_title: "Canyon Game Studio | Trash Party",
    home_desc_demo: "Indie co-op studio from Brazil. Play the Trash Party demo on Steam, an online co-op party game for up to 4 players.",
    home_desc: "Indie co-op studio from Brazil. Wishlist Trash Party on Steam, an online co-op party game for up to 4 players.",
    home_og_title_demo: "Canyon Game Studio | Trash Party Demo out now on Steam",
    home_og_title: "Canyon Game Studio | Wishlist Trash Party on Steam",
    og_alt: "Trash Party key art: garbage collectors and their truck on a city street",

    hero_eyebrow: "Indie Co-op Studio · Praia Grande, Brazil",
    hero_title: "PLAY<br/>TOGET<span class='o'>H</span>ER.",
    hero_tag: "We build cooperative games made for the nights you spend with friends, the ones that end with \"just one more round.\"",
    chips: ["CO-OP", "INDIE", "HORROR", "PARTY"],
    about_title: "FROM THE<br/>CANYONS.",
    about_lead: "Canyon Game Studio was founded by <b>two friends</b> who have known each other since their school days. What started as a dream, to build games together someday, slowly took shape over the years into the studio it is now.",
    values: [
      ["Built for Friends", "Every game we make is cooperative at its heart. We design for shared moments, the laughter, the panic, the teamwork that only happens when you're playing side by side."],
      ["Rooted in Nature", "Our name comes from the canyons of our hometown. That love for wild, vast landscapes runs through everything, a sense of adventure and exploration in every world we build."],
      ["Our Mission", "To create games that let more people have fun with their friends, the same way we always have. Bringing people together, one match at a time."],
    ],
    team_kicker: "The Crew",
    team_title: "Meet the Team",
    manifesto_kicker: "Manifesto",
    manifesto_title: "GAMES ARE<br/>BETTER<br/>WITH FRIENDS.",
    manifesto_body: "Born in the canyons of southern Brazil, where two friends turned game nights into a career. We believe in cooperative games, the ones you finish screaming on Discord at 3 AM, with someone saying \"one more round.\"",
    games_title: "OUR GAMES",
    games_side: "Our first title is on its way, with more worlds on the horizon.",
    tag_players: "1–4 Players",
    wip_badge: "Work in Progress",
    demo_cta: "Play the Demo",
    wishlist_cta: "Wishlist Now",
    learn_more: "Learn more",
    learn_more_about: " about ",
    demo_cover: "Trash Party Demo on Steam",
    store_cover: "Trash Party on Steam",
    cta_tp_title: "WISHLIST<br/>TRASH PARTY.",
    cta_tp_body: "Add Trash Party to your Steam wishlist and Steam will let you know the moment it launches.",
    contact_title: "LET'S BUILD<br/>SOMETHING.",
    contact_body: "Want to collaborate, publish with us, or just talk games? We'd love to hear from you.",
    foot_explore: "Explore", foot_games: "Games", foot_connect: "Connect",
    foot_loc: "Praia Grande · SC · Brazil · Est. 2025",
    foot_tag: "Made for co-op nights.",

    // game pages
    crumb_home: "Home", crumb_games: "Games",
    facts_label: "Quick facts",
    f_players: "Players", f_genre: "Genre", f_platform: "Platform", f_controls: "Controls",
    f_languages: "Languages", f_status: "Status",
    sec_about: "THE GAME", sec_features: "WHAT'S INSIDE", sec_trailer: "TRAILER",
    sec_shots: "SCREENSHOTS", sec_more: "MORE FROM<br/>CANYON.",
    trailer_label: "Trash Party trailer",
    shot_open: "Open screenshot", shot_close: "Close", shot_prev: "Previous", shot_next: "Next",
    follow_title: "FOLLOW THE<br/>DEVELOPMENT.",
    follow_body: "We share progress, art and behind-the-scenes on Instagram and on our Steam page.",
    follow_steam: "Follow on Steam", follow_insta: "Instagram",
    privacy_cta: "Privacy Policy",
    web_cta: "Play in Browser",
    play_crumb: "Play in Browser",
    play_title: "Play Trash Party in Your Browser | Free Online Co-op",
    play_desc: "Play Trash Party free in your browser. Online co-op for up to 4 players, and you can join friends playing the demo on Steam. Best on a PC with a controller.",
    play_h1: "Play in<br/>Browser",
    play_lead: "The Trash Party demo, right here in your browser. Free, no install. Rooms are cross-platform: share your room code and friends on Steam can join you.",
    play_start: "Start the Game",
    play_size: "First load downloads about {size}. After that it opens from cache.",
    play_full: "Fullscreen",
    play_newtab: "Open in a new tab",
    play_tips_h: "Before you play",
    play_tips: [
      "Use a computer with Chrome, Edge or Firefox. Phones and tablets are not supported.",
      "Controllers work: plug one in and press a button once the game is open.",
      "Liked it? Wishlist Trash Party on Steam to hear when the full game comes out.",
    ],
    play_nojs: "The game needs JavaScript. You can also open it directly:",

    nf_title: "Page not found | Canyon Game Studio",
    nf_heading: "LOST IN THE<br/>CANYONS.",
    nf_body: "This page doesn't exist, or it moved somewhere else.",
    nf_back: "Back to home",
  },

  pt: {
    skip: "Pular para o conteúdo",
    newTab: " (abre em nova aba)",
    langLabel: "Idioma",
    nav_about: "Quem Somos", nav_games: "Jogos", nav_contact: "Contato",

    home_title: "Canyon Game Studio | Trash Party",
    home_desc_demo: "Estúdio indie co-op do Brasil. Jogue a demo de Trash Party na Steam, party game cooperativo online para até 4 jogadores.",
    home_desc: "Estúdio indie co-op do Brasil. Adicione Trash Party à lista de desejos na Steam, um party game cooperativo online para até 4 jogadores.",
    home_og_title_demo: "Canyon Game Studio | Demo de Trash Party disponível na Steam",
    home_og_title: "Canyon Game Studio | Trash Party na Steam",
    og_alt: "Arte de Trash Party: lixeiros e o caminhão de lixo numa rua da cidade",

    hero_eyebrow: "Estúdio Indie Co-op · Praia Grande, Brasil",
    hero_title: "JOGUEM<br/>JUN<span class='o'>T</span>OS.",
    hero_tag: "Criamos jogos cooperativos feitos para aquelas noites com os amigos, as que terminam com \"só mais uma partida.\"",
    chips: ["CO-OP", "INDIE", "TERROR", "PARTY"],
    about_title: "DOS<br/>CANYONS.",
    about_lead: "O Canyon Game Studio nasceu de <b>dois amigos</b> que se conhecem desde os tempos de escola. O que começou como um sonho, criar jogos juntos algum dia, foi tomando forma ao longo dos anos até virar o estúdio que é hoje.",
    values: [
      ["Feito para Amigos", "Todo jogo que fazemos é cooperativo em essência. Projetamos para momentos compartilhados, as risadas, o pânico, o trabalho em equipe que só acontece jogando lado a lado."],
      ["Raízes na Natureza", "Nosso nome vem dos canyons da nossa cidade. Esse amor por paisagens vastas e selvagens atravessa tudo, um senso de aventura e exploração em cada mundo que criamos."],
      ["Nossa Missão", "Criar jogos que permitam que mais pessoas se divirtam com seus amigos, do jeito que sempre fizemos. Unindo as pessoas, uma partida de cada vez."],
    ],
    team_kicker: "A Equipe",
    team_title: "Quem Faz os Jogos",
    manifesto_kicker: "Manifesto",
    manifesto_title: "JOGOS SÃO<br/>MELHORES<br/>COM AMIGOS.",
    manifesto_body: "Nascemos nos canyons do sul do Brasil, onde dois amigos transformaram noites de jogos em carreira. Acreditamos em games cooperativos, os que você termina gritando no Discord às 3 da manhã, com alguém dizendo \"só mais uma partida\".",
    games_title: "NOSSOS JOGOS",
    games_side: "Nosso primeiro título está a caminho, com mais mundos no horizonte.",
    tag_players: "1–4 Jogadores",
    wip_badge: "Em Desenvolvimento",
    demo_cta: "Jogue a Demo",
    wishlist_cta: "Lista de Desejos",
    learn_more: "Saiba mais",
    learn_more_about: " sobre ",
    demo_cover: "Demo de Trash Party na Steam",
    store_cover: "Trash Party na Steam",
    cta_tp_title: "COLOQUE NA<br/>LISTA DE DESEJOS.",
    cta_tp_body: "Adicione Trash Party à sua lista de desejos e a Steam te avisa assim que o jogo for lançado.",
    contact_title: "VAMOS CRIAR<br/>ALGO JUNTOS.",
    contact_body: "Quer colaborar, publicar com a gente ou só falar sobre jogos? Vamos adorar ouvir você.",
    foot_explore: "Explore", foot_games: "Jogos", foot_connect: "Conecte-se",
    foot_loc: "Praia Grande · SC · Brasil · Desde 2025",
    foot_tag: "Feito para noites de co-op.",

    crumb_home: "Início", crumb_games: "Jogos",
    facts_label: "Ficha rápida",
    f_players: "Jogadores", f_genre: "Gênero", f_platform: "Plataforma", f_controls: "Controles",
    f_languages: "Idiomas", f_status: "Status",
    sec_about: "O JOGO", sec_features: "O QUE TEM", sec_trailer: "TRAILER",
    sec_shots: "IMAGENS", sec_more: "MAIS DO<br/>CANYON.",
    trailer_label: "Trailer de Trash Party",
    shot_open: "Abrir imagem", shot_close: "Fechar", shot_prev: "Anterior", shot_next: "Próxima",
    follow_title: "ACOMPANHE O<br/>DESENVOLVIMENTO.",
    follow_body: "Mostramos progresso, arte e bastidores no Instagram e na nossa página da Steam.",
    follow_steam: "Seguir na Steam", follow_insta: "Instagram",
    privacy_cta: "Política de Privacidade",
    web_cta: "Jogue no Navegador",
    play_crumb: "Jogar no Navegador",
    play_title: "Jogue Trash Party no Navegador | Co-op Online Grátis",
    play_desc: "Jogue Trash Party grátis no navegador. Co-op online para até 4 jogadores, e dá para entrar na sala de amigos que jogam a demo na Steam. Melhor no PC com controle.",
    play_h1: "Jogue no<br/>Navegador",
    play_lead: "A demo do Trash Party aqui no seu navegador. Grátis e sem instalar. As salas são multiplataforma: passe o código da sua sala e os amigos na Steam entram com você.",
    play_start: "Começar o Jogo",
    play_size: "Na primeira vez o jogo baixa cerca de {size}. Depois ele abre do cache.",
    play_full: "Tela Cheia",
    play_newtab: "Abrir em outra aba",
    play_tips_h: "Antes de jogar",
    play_tips: [
      "Use um computador com Chrome, Edge ou Firefox. Celulares e tablets não são suportados.",
      "Controle funciona: conecte e aperte um botão com o jogo aberto.",
      "Gostou? Coloque Trash Party na lista de desejos da Steam para saber quando o jogo completo sair.",
    ],
    play_nojs: "O jogo precisa de JavaScript. Você também pode abrir direto:",

    nf_title: "Página não encontrada | Canyon Game Studio",
    nf_heading: "PERDIDO NOS<br/>CANYONS.",
    nf_body: "Esta página não existe, ou mudou de lugar.",
    nf_back: "Voltar ao início",
  },
};

// ---------------------------------------------------------------------------
// Team (home page, "Who We Are"). Photos: images/team/<file>.webp, square,
// up to 480x480. Stamps alternate orange / black in this order.
// ---------------------------------------------------------------------------
export const TEAM = [
  { name: "Lucas Brum", photo: "lucas-brum", size: 480,
    en: ["Co-Founder", "CEO"], pt: ["Cofundador", "CEO"] },
  { name: "Luiz Aoki", photo: "luiz-aoki", size: 480,
    en: ["Co-Founder", "CTO"], pt: ["Cofundador", "CTO"] },
  { name: "Larissa Medeiros", photo: "larissa-medeiros", size: 480,
    en: ["Environment Artist"], pt: ["Artista de Cenários"] },
  { name: "Vitor Ximenez", photo: "vitor-ximenez", size: 250,
    en: ["Art Director"], pt: ["Diretor de Arte"] },
];

// ---------------------------------------------------------------------------
// Games. `card` = home page card, everything else = the game's own page.
// `home: false` keeps a game off the home page (cards, marquee, structured
// data), the footer and the "More games" lists; its own page still builds.
// ---------------------------------------------------------------------------
export const GAMES = [
  {
    slug: "trash-party",
    name: "Trash Party",
    status: "demo",              // demo | wip
    steam: true,
    players: { min: 1, max: 4 },
    playMode: ["SinglePlayer", "CoOp", "MultiPlayer"],
    ldGenre: ["Party", "Co-op", "Arcade"],
    keyArt: { w: 1920, h: 1080 },
    shots: 8,
    // Browser (WebGL) build, same network version as the Steam demo so both
    // play in the same rooms. Hosted outside Vercel (files too big): url is the
    // build's index.html, size is what the first load downloads. Empty url =
    // no Play in Browser page or button.
    web: { url: "https://itch.io/embed-upload/20648017?color=1A0F0C", size: "110 MB" },
    trailer: { src: "/media/trash-party-trailer.mp4", poster: "/images/games/trash-party/trailer-poster.webp" },
    en: {
      title: "Trash Party | Online Co-op Party Game on Steam",
      desc: "Online co-op party game for 1 to 4 players. Drive the garbage truck, sort recyclable, organic and glass, and clean up the city with your crew. On Steam.",
      genre: "Co-op · Party · Arcade",
      tape: "Coming soon to Steam",
      tagline: "One garbage truck. Four friends. A whole city to clean.",
      card: "Trash Party is an online co-op party game for up to 4 players. Hop on the garbage truck and clean up the city with your crew: anyone can drive, everyone else grabs, throws and hangs off the back. Sort recyclable, organic and glass into the bins of the matching color, team up to haul sofas, crush them in the truck's press and pull the lever to cash in. Slap a distracted buddy back to work, beat the clock and earn stars to unlock new levels.",
      alt: "Trash Party key art: garbage collectors and their truck on a city street",
      facts: [
        ["f_players", "1–4 · Online co-op"],
        ["f_genre", "Co-op · Party · Arcade"],
        ["f_platform", "PC (Steam)"],
        ["f_controls", "Full controller support"],
        ["f_languages", "English, Spanish (LatAm), Portuguese (BR)"],
        ["f_status", "Coming soon · Demo on Steam"],
      ],
      lead: "Trash Party is an online co-op party game for up to 4 players. One garbage truck, one city covered in junk, and a crew that has to work together before the clock runs out.",
      body: [
        "Every level is a route through the neighborhood. The truck rolls from stop to stop, and the crew has to clear each block before it's time to move on. Anyone can take the wheel, so decide who drives, who throws and who chases the dog that just ran off with a bag.",
        "Sort every bag into the right bin, team up on the heavy stuff and cash in at the lever. Earn stars on each route to open new parts of the city on the map.",
      ],
      features: [
        ["Sort it right", "Recyclable, organic and glass each have their own bin on the truck. Toss a bag into the matching color and it counts. Get it wrong and the truck spits it right back."],
        ["Lift with your legs", "Sofas and other bulky junk need both hands. Carry them alone if you must, or grab a friend and haul them together. Drop them behind the truck and the press turns them into neat bales."],
        ["Everyone drives", "There's one truck and anyone can take the wheel. Ride on the back, jump off at the next stop and keep the route moving."],
        ["The street fights back", "Traffic doesn't stop for garbage collectors, a stray dog loves to steal bags, and your crew can always slap you back to work."],
        ["Make them yours", "Dress up your collector with new outfits and ridiculous heads, from a trash can to a TV."],
        ["Trained by the Boss", "Thirty years hauling trash and he never left a single bag behind. The Boss teaches the rookies everything, whether they like it or not."],
      ],
      shotAlts: [
        "The crew collecting bags next to the garbage truck",
        "Throwing a bag into the color-coded bins on the truck",
        "Players riding on the back of the truck",
        "A player knocked down by a police car with a BONK",
        "Cleaning up a backyard with a pool",
        "Gameplay with score, timer and the next star goal",
        "A dog running off with a trash bag",
        "Aerial view of the truck driving through the neighborhood",
      ],
    },
    pt: {
      title: "Trash Party | Party game cooperativo online na Steam",
      desc: "Party game cooperativo online para 1 a 4 jogadores. Dirija o caminhão de lixo, separe reciclável, orgânico e vidro e limpe a cidade com a sua equipe. Na Steam.",
      genre: "Co-op · Party · Arcade",
      tape: "Em breve na Steam",
      tagline: "Um caminhão de lixo. Quatro amigos. Uma cidade inteira pra limpar.",
      card: "Trash Party é um party game cooperativo online para até 4 jogadores. Suba no caminhão de lixo e limpe a cidade com a sua equipe: qualquer um dirige, o resto pega, arremessa e se pendura na traseira. Separe reciclável, orgânico e vidro nas caçambas da cor certa, carreguem sofás em dupla, esmaguem tudo na prensa e puxem a alavanca para faturar. Acorde o colega distraído com um tapinha, vença o relógio e ganhe estrelas para liberar novas fases.",
      alt: "Arte de Trash Party: lixeiros e o caminhão de lixo numa rua da cidade",
      facts: [
        ["f_players", "1–4 · Co-op online"],
        ["f_genre", "Co-op · Party · Arcade"],
        ["f_platform", "PC (Steam)"],
        ["f_controls", "Suporte completo a controle"],
        ["f_languages", "Inglês, espanhol (LatAm), português (BR)"],
        ["f_status", "Em breve · Demo na Steam"],
      ],
      lead: "Trash Party é um party game cooperativo online para até 4 jogadores. Um caminhão de lixo, uma cidade cheia de entulho e uma equipe que precisa trabalhar junto antes que o tempo acabe.",
      body: [
        "Cada fase é uma rota pelo bairro. O caminhão vai de parada em parada, e a equipe precisa limpar cada quarteirão antes de seguir viagem. Qualquer um pode assumir o volante, então decidam quem dirige, quem arremessa e quem corre atrás do cachorro que acabou de fugir com um saco.",
        "Separe cada saco na caçamba certa, juntem forças no que é pesado e faturem na alavanca. Ganhe estrelas em cada rota para liberar novas partes da cidade no mapa.",
      ],
      features: [
        ["Separe direito", "Reciclável, orgânico e vidro têm cada um a sua caçamba no caminhão. Acertou a cor, conta ponto. Errou, o caminhão cospe o saco de volta."],
        ["Força nas pernas", "Sofás e outros trambolhos precisam das duas mãos. Dá pra levar sozinho, mas em dupla é muito mais fácil. Largue atrás do caminhão e a prensa transforma tudo em fardinhos."],
        ["Todo mundo dirige", "É um caminhão só e qualquer um pode assumir o volante. Vá pendurado na traseira, pule na próxima parada e mantenha a rota andando."],
        ["A rua revida", "O trânsito não para pra lixeiro, um cachorro adora roubar sacos e a equipe sempre pode te acordar com um tapinha."],
        ["Do seu jeito", "Vista o seu lixeiro com roupas novas e cabeças absurdas, de lixeira a televisão."],
        ["Treinado pelo Chefe", "Trinta anos recolhendo lixo e nunca deixou um saquinho pra trás. O Chefe ensina tudo aos novatos, queiram eles ou não."],
      ],
      shotAlts: [
        "A equipe recolhendo sacos ao lado do caminhão de lixo",
        "Arremessando um saco nas caçambas coloridas do caminhão",
        "Jogadores pendurados na traseira do caminhão",
        "Um jogador atropelado por uma viatura, com um BONK",
        "Limpando um quintal com piscina",
        "Gameplay com placar, cronômetro e a meta da próxima estrela",
        "Um cachorro fugindo com um saco de lixo",
        "Vista aérea do caminhão passando pelo bairro",
      ],
    },
  },

  {
    slug: "trash-corp",
    name: "Trash Corp.",
    status: "wip",
    home: false,                 // off the home page for now
    players: { min: 1, max: 4 },
    playMode: ["SinglePlayer", "CoOp", "MultiPlayer"],
    ldGenre: ["Horror", "Co-op", "Extraction"],
    keyArt: { w: 1024, h: 560 },
    en: {
      title: "Trash Corp. | Co-op Horror Extraction Game",
      desc: "Trash Corp. is a cooperative horror extraction game for 1 to 4 players. Drive a space garbage truck between planets, loot, survive and hit the corporate quota.",
      genre: "Co-op · Horror · Extraction",
      tape: "Work in Progress",
      tagline: "The quota doesn't care if you're scared.",
      card: "Trash Corp. is a cooperative horror extraction game for 1 to 4 players. Drive a space garbage truck and travel between planets. Fight radioactive monsters. Do whatever it takes to survive and hit the quota!",
      alt: "Trash Corp. key art: alien crew and a space garbage truck on an asteroid",
      facts: [
        ["f_players", "1–4 · Online co-op"],
        ["f_genre", "Co-op · Horror · Extraction"],
        ["f_platform", "PC"],
        ["f_status", "In development"],
      ],
      lead: "Trash Corp. is a cooperative horror extraction game for 1 to 4 players. Drive a space garbage truck and travel between planets. Fight radioactive monsters. Do whatever it takes to survive and hit the quota!",
      body: [
        "Every trip lands on a new planet, generated from scratch: different surfaces, ruins and structures to break into. Grab everything of value, deal with whatever lives down there and get back to the truck before it's too late.",
        "The corporation raises the quota every cycle, and what you bring back pays for the upgrades that keep your crew alive on the next run.",
      ],
      features: [
        ["A new planet every trip", "Surfaces, ruins and structures are generated for each run, so no two drops look the same."],
        ["Loot and extract", "Fill the truck with anything worth credits. It only counts once you make it back."],
        ["Hit the quota", "The corporation raises the bar every cycle, and it's never satisfied for long."],
        ["Something lives out there", "Radioactive monsters don't like visitors. Stick together."],
        ["Upgrade the crew", "Spend what you earn on perks that carry into the next run."],
        ["Stay on comms", "Built-in voice chat keeps the crew talking, or screaming, while you work."],
      ],
    },
    pt: {
      title: "Trash Corp. | Jogo co-op de terror e extração",
      desc: "Jogo cooperativo de terror e extração para 1 a 4 jogadores. Dirija um caminhão de lixo espacial entre planetas, colete tudo, sobreviva e bata a meta.",
      genre: "Co-op · Terror · Extração",
      tape: "Em Desenvolvimento",
      tagline: "A meta não quer saber se você está com medo.",
      card: "Trash Corp. é um jogo cooperativo de extração de terror para 1 a 4 jogadores. Dirija um caminhão de lixo espacial e viaje entre diversos planetas. Lute contra monstros radioativos. Faça o possível para sobreviver e cumprir a meta!",
      alt: "Arte de Trash Corp.: tripulação alienígena e um caminhão de lixo espacial num asteroide",
      facts: [
        ["f_players", "1–4 · Co-op online"],
        ["f_genre", "Co-op · Terror · Extração"],
        ["f_platform", "PC"],
        ["f_status", "Em desenvolvimento"],
      ],
      lead: "Trash Corp. é um jogo cooperativo de extração de terror para 1 a 4 jogadores. Dirija um caminhão de lixo espacial e viaje entre diversos planetas. Lute contra monstros radioativos. Faça o possível para sobreviver e cumprir a meta!",
      body: [
        "Cada viagem pousa num planeta novo, gerado do zero: superfícies, ruínas e estruturas diferentes para invadir. Pegue tudo o que tiver valor, lide com o que vive lá embaixo e volte para o caminhão antes que seja tarde.",
        "A corporação aumenta a meta a cada ciclo, e o que você traz de volta paga os upgrades que mantêm a equipe viva na próxima viagem.",
      ],
      features: [
        ["Um planeta novo por viagem", "Superfícies, ruínas e estruturas são geradas a cada partida, então nenhuma descida é igual à outra."],
        ["Colete e extraia", "Encha o caminhão com tudo o que valer créditos. Só conta se você conseguir voltar."],
        ["Bata a meta", "A corporação sobe a régua a cada ciclo, e nunca fica satisfeita por muito tempo."],
        ["Tem algo lá fora", "Monstros radioativos não gostam de visitas. Fiquem juntos."],
        ["Melhore a equipe", "Gaste o que ganhar em vantagens que valem para a próxima partida."],
        ["Fique no rádio", "O chat de voz integrado mantém a equipe conversando, ou gritando, enquanto trabalha."],
      ],
    },
  },

  {
    slug: "trashblood",
    name: "TrashBlood",
    home: false,                 // off the home page for now
    status: "wip",
    playMode: ["SinglePlayer"],
    ldGenre: ["Brawler", "Roguelite", "Action"],
    keyArt: { w: 1920, h: 1080 },
    en: {
      title: "TrashBlood | Top-Down Brawler Roguelite",
      desc: "A fast, hard-hitting top-down brawler. Build your own weapon from a metal pipe and scrap parts, trade body parts for implants and fight through six worlds.",
      genre: "Brawler · Roguelite · Gore",
      tape: "Work in Progress",
      tagline: "A pipe, a pile of scrap and a very bad day.",
      card: "TrashBlood is a fast, hard-hitting top-down brawler. Start with a simple metal pipe and bolt on scrap parts until it becomes a weapon all your own, then trade pieces of your body for implants. Fight through ever-tougher hordes, from the depths of the landfill all the way up to the heavens.",
      alt: "TrashBlood key art: a wooden puppet fighter gripping a metal pipe",
      facts: [
        ["f_genre", "Brawler · Roguelite"],
        ["f_platform", "PC (Steam)"],
        ["f_controls", "Controller and mouse & keyboard"],
        ["f_status", "In development"],
      ],
      lead: "TrashBlood is a fast, hard-hitting top-down brawler. Start with a simple metal pipe and bolt on scrap parts until it becomes a weapon all your own, then trade pieces of your body for implants.",
      body: [
        "Two ways to play are on the way: an endless horde mode, where every wave is worse than the last and every run builds a different weapon, and a campaign with handcrafted levels, puzzles and bosses you won't meet anywhere else.",
        "Both climb through six worlds, each with its own enemies, from the depths of the landfill all the way up to the heavens.",
      ],
      features: [
        ["A weapon that grows", "The pipe takes scrap parts that stack and combine, so every run ends with a weapon nobody else has."],
        ["Implants", "Trade pieces of your body for implants that open new builds. Your build shows on your character."],
        ["Every hit lands", "Responsive controls, hit-stop, camera shake and enemies that react to every blow."],
        ["A living arena", "The arena is made of tiles that reshape mid-fight and turn into traps, for you and for them."],
        ["Six worlds", "From the landfill to the heavens, each world brings new enemies and a new look."],
        ["A voice in your ear", "A narrator with a strong personality keeps you company, whether you want it or not."],
      ],
    },
    pt: {
      title: "TrashBlood | Brawler roguelite top-down",
      desc: "Brawler top-down rápido e pesado. Monte a sua arma com um cano de metal e peças de sucata, troque partes do corpo por implantes e atravesse seis mundos.",
      genre: "Brawler · Roguelite · Gore",
      tape: "Em Desenvolvimento",
      tagline: "Um cano, um monte de sucata e um dia muito ruim.",
      card: "TrashBlood é um brawler top-down rápido e pesado. Comece com um simples cano de metal e vá encaixando peças de sucata até ele virar uma arma só sua; depois, troque partes do próprio corpo por implantes. Enfrente hordas cada vez mais fortes, do fundo do lixão até o céu.",
      alt: "Arte de TrashBlood: um boneco de madeira lutador segurando um cano de metal",
      facts: [
        ["f_genre", "Brawler · Roguelite"],
        ["f_platform", "PC (Steam)"],
        ["f_controls", "Controle e mouse e teclado"],
        ["f_status", "Em desenvolvimento"],
      ],
      lead: "TrashBlood é um brawler top-down rápido e pesado. Comece com um simples cano de metal e vá encaixando peças de sucata até ele virar uma arma só sua; depois, troque partes do próprio corpo por implantes.",
      body: [
        "Dois jeitos de jogar estão a caminho: um modo de hordas sem fim, em que cada onda é pior que a anterior e cada partida monta uma arma diferente, e uma campanha com fases desenhadas à mão, puzzles e chefes que você não encontra em nenhum outro lugar.",
        "Os dois sobem por seis mundos, cada um com seus inimigos, do fundo do lixão até o céu.",
      ],
      features: [
        ["Uma arma que cresce", "O cano recebe peças de sucata que se somam e se combinam, então cada partida termina com uma arma que ninguém mais tem."],
        ["Implantes", "Troque partes do corpo por implantes que abrem novas builds. A sua build aparece no personagem."],
        ["Cada golpe pesa", "Controle responsivo, hit-stop, tremor de câmera e inimigos que reagem a cada pancada."],
        ["Uma arena viva", "A arena é feita de blocos que mudam no meio da luta e viram armadilhas, para você e para eles."],
        ["Seis mundos", "Do lixão ao céu, cada mundo traz inimigos novos e um visual novo."],
        ["Uma voz no ouvido", "Um narrador de personalidade forte te faz companhia, você querendo ou não."],
      ],
    },
  },

  {
    slug: "trash-nights",
    name: "Trash Nights",
    status: "wip",
    home: false,                 // off the home page for now
    players: { min: 1, max: 4 },
    playMode: ["SinglePlayer", "CoOp"],
    ldGenre: ["Horror", "Investigation", "Adventure"],
    keyArt: { w: 1600, h: 900 },
    en: {
      title: "Trash Nights | First-Person Horror on the Night Shift",
      desc: "Lo-fi first-person horror for 1 to 4 players. Work the night shift on a garbage truck in a 1998 suburb where one neighbor's trash should not exist.",
      genre: "Horror · Investigation · Lo-fi",
      tape: "Work in Progress",
      tagline: "One street a night. One neighbor with something to hide.",
      card: "Trash Nights is a lo-fi first-person horror game for 1 to 4 players. Autumn, 1998: you take the night shift on garbage truck No. 7 in Maple Hollow, a quiet suburb whose last crew quit without notice. One street a night, 11 PM to 4 AM. Every house leaves its trash on the curb, and one neighbor's bags should not exist.",
      alt: "Trash Nights key art: a garbage collector and truck No. 7 on a foggy suburban street at night, a neighbor watching from his porch",
      facts: [
        ["f_players", "1–4 · Solo, online co-op planned"],
        ["f_genre", "Horror · Investigation"],
        ["f_platform", "PC (Steam)"],
        ["f_languages", "English"],
        ["f_status", "In development"],
      ],
      lead: "Trash Nights is a lo-fi first-person horror game. Autumn, 1998: you take the night shift on garbage truck No. 7 in Maple Hollow, a quiet suburb whose last crew quit without notice.",
      body: [
        "Clock in at the depot, take truck No. 7 and listen to Dot on the radio. Drive, stop, throw the bags in the hopper, run the compactor. Clear the street and get back before 4 AM. The routine works without a single scare, and that is what makes the scares hit.",
        "Every bag says something about whoever threw it out. Clues go in the glove box and in the notebook the last crew left behind: house by house notes, the rules of the route, and lines that get more nervous until they stop mid sentence.",
      ],
      features: [
        ["One street a night", "Each night is a new street in Maple Hollow, 11 PM to 4 AM, and each night is stranger than the last."],
        ["Truck No. 7", "A garbage truck you actually drive, with a hopper, a compactor and a reverse beeper that everyone on the street can hear."],
        ["The trash tells the story", "Real clues and false leads sit in the bags. Every neighbor's trash looks guilty for an innocent reason. Except one."],
        ["Nothing supernatural", "No monsters. Just people, noises and things out of place. If the crickets stop, get back in the truck."],
        ["Six nights, seven endings", "Gather evidence, accuse someone over the radio and live with what the county police find. Or just finish your shift."],
        ["PS1 look, VHS filter", "Low-poly streets, chunky pixels and an optional VHS filter, straight out of a tape you should not have rented."],
      ],
      shotAlts: [
        "Hal, a neighbor in a yellow jacket, offering a cup of coffee on the sidewalk at night",
        "The back of garbage truck No. 7 lit red while the compactor runs",
        "A two-story house at night with a figure standing in a lit upstairs window",
        "A flashlight on the door of truck No. 7 while Dot talks on the radio",
        "Trash bags on the curb in the flashlight beam",
        "A basement lit by a bare bulb, with polaroids pinned to the wall",
        "A for sale sign in front of an empty house in the storm",
        "A dark street under heavy rain, seen from the road",
      ],
    },
    pt: {
      title: "Trash Nights | Terror em primeira pessoa no turno da noite",
      desc: "Terror lo-fi em primeira pessoa para 1 a 4. Faça o turno da noite num caminhão de lixo, num subúrbio de 1998 onde o lixo de um vizinho não devia existir.",
      genre: "Terror · Investigação · Lo-fi",
      tape: "Em Desenvolvimento",
      tagline: "Uma rua por noite. Um vizinho com algo a esconder.",
      card: "Trash Nights é um jogo de terror lo-fi em primeira pessoa para 1 a 4 jogadores. Outono de 1998: você assume o turno da noite no caminhão de lixo nº 7 em Maple Hollow, um subúrbio tranquilo onde a última equipe pediu as contas sem avisar. Uma rua por noite, das 23h às 4h. Toda casa deixa o lixo na calçada, e os sacos de um vizinho não deviam existir.",
      alt: "Arte de Trash Nights: um lixeiro e o caminhão nº 7 numa rua de subúrbio com neblina à noite, um vizinho observando da varanda",
      facts: [
        ["f_players", "1–4 · Solo, co-op online planejado"],
        ["f_genre", "Terror · Investigação"],
        ["f_platform", "PC (Steam)"],
        ["f_languages", "Inglês"],
        ["f_status", "Em desenvolvimento"],
      ],
      lead: "Trash Nights é um jogo de terror lo-fi em primeira pessoa. Outono de 1998: você assume o turno da noite no caminhão de lixo nº 7 em Maple Hollow, um subúrbio tranquilo onde a última equipe pediu as contas sem avisar.",
      body: [
        "Bata o ponto no depósito, pegue o caminhão nº 7 e ouça a Dot no rádio. Dirija, pare, jogue os sacos na caçamba, ligue o compactador. Limpe a rua e volte antes das 4h. A rotina funciona sem um único susto, e é por isso que os sustos pegam.",
        "Cada saco diz alguma coisa sobre quem jogou fora. As pistas vão para o porta-luvas e para o caderno que a última equipe deixou: anotações casa por casa, as regras da rota e frases cada vez mais nervosas, até pararem no meio.",
      ],
      features: [
        ["Uma rua por noite", "Cada noite é uma rua nova de Maple Hollow, das 23h às 4h, e cada noite é mais estranha que a anterior."],
        ["Caminhão nº 7", "Um caminhão de lixo que você dirige de verdade, com caçamba, compactador e um bipe de ré que a rua inteira escuta."],
        ["O lixo conta a história", "Pistas de verdade e pistas falsas estão nos sacos. O lixo de todo vizinho parece culpado por um motivo inocente. Menos o de um."],
        ["Nada de sobrenatural", "Sem monstros. Só gente, barulhos e coisas fora do lugar. Se os grilos pararem, volte para o caminhão."],
        ["Seis noites, sete finais", "Junte provas, acuse alguém pelo rádio e conviva com o que a polícia do condado encontrar. Ou só termine o seu turno."],
        ["Cara de PS1, filtro VHS", "Ruas low-poly, pixels graúdos e um filtro VHS opcional, direto de uma fita que você não devia ter alugado."],
      ],
      shotAlts: [
        "Hal, um vizinho de paletó amarelo, oferecendo um copo de café na calçada à noite",
        "A traseira do caminhão de lixo nº 7 iluminada de vermelho com o compactador ligado",
        "Um sobrado à noite com um vulto parado numa janela acesa do andar de cima",
        "A lanterna na porta do caminhão nº 7 enquanto a Dot fala pelo rádio",
        "Sacos de lixo na calçada sob o facho da lanterna",
        "Um porão iluminado por uma lâmpada, com polaroides presas na parede",
        "Uma placa de vende-se na frente de uma casa vazia durante a tempestade",
        "Uma rua escura debaixo de chuva forte, vista da pista",
      ],
    },
  },

  {
    slug: "trashcaves",
    name: "TrashCaves",
    status: "wip",
    home: false,                 // off the home page for now
    players: { min: 1, max: 4 },
    playMode: ["SinglePlayer", "CoOp", "MultiPlayer"],
    ldGenre: ["Co-op", "Mining", "Crafting"],
    keyArt: { w: 1600, h: 900 },
    en: {
      title: "TrashCaves | Co-op Mining, Forging and Shopkeeping",
      desc: "First-person co-op for 1 to 4 players. Dig anywhere in a whole mountain, forge what you find with your own hands and sell it in your shop at the fair.",
      genre: "Co-op · Mining · Crafting",
      tape: "Work in Progress",
      tagline: "Dig. Forge. Sell. Together with friends.",
      card: "TrashCaves is a first-person co-op game for 1 to 4 players. Dig anywhere in a whole mountain, haul the ore back to the workshop, forge it with your own hands and sell everything in your little shop when the fair opens. Then look after the farm, make friends in the village and go a bit deeper tomorrow.",
      alt: "TrashCaves key art: a camp with tents and a campfire at the foot of a colorful mountain",
      facts: [
        ["f_players", "1–4 · Online co-op"],
        ["f_genre", "Co-op · Mining · Crafting"],
        ["f_platform", "PC"],
        ["f_languages", "English, Portuguese (BR)"],
        ["f_status", "In development"],
      ],
      lead: "TrashCaves is a first-person co-op game for 1 to 4 players. Dig anywhere in a whole mountain, forge what you find with your own hands and sell everything in your little shop.",
      body: [
        "Every day has three parts. The expedition lasts as long as the oil in your lantern: go down, dig, fight and climb back loaded. The workshop has no clock: smelt, forge, cook, brew and fill the displays. Then ring the bell, open the door and watch the customers react to your prices.",
        "The mountain remembers every tunnel, so the crew really does carve its own way to the bottom. Up top there is a farm to tend, a lake to fish in and a village whose neighbors have opinions about your shop.",
      ],
      features: [
        ["Dig anywhere", "No cubes and no grid. The hole takes the shape of your swing, and a hard vein stands out from the soft rock around it."],
        ["Forge by hand", "Tip the crucible, hammer on the beat, quench in water. The quality comes from your hands, not from a timer."],
        ["Run the shop", "Set the price, read the customer's face and keep an eye on the ones who came to steal."],
        ["Four friends, one workshop", "Miner, smith, seller: the roles come from what the crew needs that day. Playing alone works too."],
        ["Classes and skills", "Warrior, mage, ranger or priest. Swap whenever you like and grow a skill tree for each one."],
        ["Farm, lake and village", "Plant crops, raise animals, go fishing, try recipes in the cauldron and show up for the festival."],
      ],
      shotAlts: [
        "The village square during the festival, with the inn, market stalls and villagers",
        "The camp in daylight, with the mine tunnel dug into the mountain",
        "A mage's fireball exploding on a pack of kobolds by the mine entrance",
        "Customers lining up inside the shop during the fair",
        "Digging underground, with iron ore in the rock wall lit by the lantern",
        "Smelting an iron blade at the furnace, with the heat gauge on screen",
        "Fishing from the pier, with ducks on the lake and the village in the distance",
        "Cows and sheep in their pens next to the barn on the farm",
      ],
    },
    pt: {
      title: "TrashCaves | Co-op de mineração, forja e lojinha",
      desc: "Co-op em primeira pessoa para 1 a 4 jogadores. Cave em qualquer lugar de uma montanha inteira, forje com as próprias mãos e venda tudo na sua loja.",
      genre: "Co-op · Mineração · Forja",
      tape: "Em Desenvolvimento",
      tagline: "Cave. Forje. Venda. Junto com os amigos.",
      card: "TrashCaves é um jogo cooperativo em primeira pessoa para 1 a 4 jogadores. Cave em qualquer lugar de uma montanha inteira, leve o minério para a oficina, forje com as próprias mãos e venda tudo na sua lojinha quando a feira abrir. Depois cuide da fazenda, faça amizade na vila e desça um pouco mais fundo amanhã.",
      alt: "Arte de TrashCaves: um acampamento com barracas e fogueira ao pé de uma montanha colorida",
      facts: [
        ["f_players", "1–4 · Co-op online"],
        ["f_genre", "Co-op · Mineração · Forja"],
        ["f_platform", "PC"],
        ["f_languages", "Inglês, português (BR)"],
        ["f_status", "Em desenvolvimento"],
      ],
      lead: "TrashCaves é um jogo cooperativo em primeira pessoa para 1 a 4 jogadores. Cave em qualquer lugar de uma montanha inteira, forje com as próprias mãos e venda tudo na sua lojinha.",
      body: [
        "Cada dia tem três partes. A expedição dura o quanto durar o óleo da lanterna: desça, cave, lute e volte carregado. A oficina não tem relógio: funda, forje, cozinhe, prepare poções e encha os expositores. Depois toque o sino, abra a porta e veja os clientes reagirem aos seus preços.",
        "A montanha guarda cada túnel, então a equipe abre de verdade o próprio caminho até o fundo. Lá em cima tem uma fazenda para cuidar, um lago para pescar e uma vila cheia de vizinhos com opinião sobre a sua loja.",
      ],
      features: [
        ["Cave em qualquer lugar", "Sem cubos e sem grade. O buraco tem a forma do seu golpe, e um veio duro fica saltado da rocha mole em volta."],
        ["Forje com as mãos", "Vire o cadinho, martele no tempo certo, mergulhe na água. A qualidade vem da sua mão, não de um cronômetro."],
        ["Cuide da loja", "Defina o preço, leia a cara do cliente e fique de olho em quem veio roubar."],
        ["Quatro amigos, uma oficina", "Minerador, ferreiro, vendedor: os papéis surgem do que a equipe precisa no dia. Sozinho também funciona."],
        ["Classes e habilidades", "Guerreiro, mago, patrulheiro ou sacerdote. Troque quando quiser e evolua uma árvore de habilidades para cada um."],
        ["Fazenda, lago e vila", "Plante, crie animais, pesque, teste receitas no caldeirão e apareça no festival."],
      ],
      shotAlts: [
        "A praça da vila durante o festival, com a taverna, as barracas e os moradores",
        "O acampamento de dia, com o túnel da mina cavado na montanha",
        "A bola de fogo de um mago explodindo num bando de kobolds na entrada da mina",
        "Clientes em fila dentro da loja durante a feira",
        "Cavando no subterrâneo, com minério de ferro na parede iluminada pela lanterna",
        "Fundindo uma lâmina de ferro na fornalha, com o medidor de calor na tela",
        "Pescando no píer, com patos no lago e a vila ao fundo",
        "Vacas e ovelhas nos cercados ao lado do celeiro da fazenda",
      ],
    },
  },
];

// ---------------------------------------------------------------------------
// Privacy policies for app store listings (Google Play, App Store). Published at
// /<slug>/privacy/, linked from the game page. English, with a PT summary.
// ---------------------------------------------------------------------------
export const PRIVACY = [
  {
    slug: "trash-party",
    effective: "October 31, 2026",
    summary: [
      "Canyon Game Studio does not collect or store any personal information from Trash Party.",
      "There are no ads, no analytics, no accounts and no in-app purchases.",
      "Online rooms run through Photon, and your player name is shown to the other players in the room.",
      "Game progress and settings stay on your device.",
    ],
    sections: [
      ["Information we collect", [
        "Canyon Game Studio does not collect personal or device information through Trash Party (the \"Game\"). The Game has no sign-in, does not ask for your email, location, contacts, photos or other data, and does not use advertising identifiers.",
      ]],
      ["Online play", [
        "To create or join an online room, the Game connects to servers run by Photon Engine (Exit Games). Those servers use your IP address and connection data to link players during the session. The player name you choose, or your Steam name if you play on Steam, is shared with the other players in the room. We do not receive or keep this data.",
      ]],
      ["Data stored on your device", [
        "The Game may save progress and settings (for example, sound volume) locally on your device so you can continue where you left off. This data never leaves your device and is deleted when you uninstall the Game.",
      ]],
      ["Third-party services", [
        "The Game does not include third-party advertising, analytics or tracking SDKs. The Game is distributed through Google Play, the Apple App Store and Steam, which may process data under <a href=\"https://policies.google.com/privacy\">Google's Privacy Policy</a>, <a href=\"https://www.apple.com/legal/privacy/\">Apple's Privacy Policy</a> and <a href=\"https://store.steampowered.com/privacy_agreement/\">Valve's Privacy Policy</a> when you download or update the Game.",
      ]],
      ["Children's privacy", [
        "The Game is designed to be suitable for children and follows the Google Play Families Policy. Because we do not collect personal information from anyone, we do not knowingly collect personal information from children under 13, in line with the Children's Online Privacy Protection Act (COPPA) and the General Data Protection Regulation (GDPR).",
      ]],
      ["Changes to this policy", [
        "If we change this policy, we will update this page and the effective date above.",
      ]],
      ["Contact", [
        `If you have questions about this policy, contact us at <a href="mailto:${SITE.email}">${SITE.email}</a>.`,
      ]],
    ],
    pt: `A Canyon Game Studio não coleta nem armazena dados pessoais pelo Trash Party. O jogo não tem anúncios, analytics, contas nem compras no app. As salas online passam pelos servidores do Photon, que usam seu IP e dados de conexão durante a partida, e o nome de jogador aparece para quem está na sala. O progresso fica salvo apenas no seu aparelho e é apagado quando você desinstala o jogo. O jogo segue a Política de Famílias do Google Play e é adequado para crianças. Em caso de dúvidas, escreva para <a href="mailto:${SITE.email}">${SITE.email}</a>.`,
  },
];
