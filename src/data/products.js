const products = [
  {
    id: 1,
    name: "Street fighter 2",
    category: "game",
    genre: ["Luta"],
    platform: ["Mega Drive","Master System","PC Engine","Game Boy"],
    price: 79.55,
    rating: 9.5,
    description: "O lendário jogo de luta que definiu o gênero, apresentando oito guerreiros mundiais como Ryu e Chun-Li em combates intensos com golpes especiais icônicos como o Hadouken. Desenvolvido pela Capcom não é apenas um jogo, mas o alicerce fundamental de toda a indústria competitiva de luta.",
    image: "/imagem/street-fighter.jpg",
    images: [
    "https://s2-techtudo.glbimg.com/ehoJVQRcOfBchkAqK6ec36zktAA=/0x0:620x378/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_08fbf48bc0524877943fe86e43087e7a/internal_photos/bs/2021/z/b/Hkbr8FQayRK8KvjyY2QQ/2011-03-02-20anossf2.jpg",
    "https://hqscomcafe.com.br/wp-content/uploads/2020/06/street-fighter-ii-opening-original.jpg",
    "https://upload.wikimedia.org/wikipedia/pt/4/46/Street_Fighter_II_%28arcade%29_screenshot.png"
  ],
  
  },
  {
    id: 2,
    name: "Sonic 3",
    category: "game",
    genre: ["Aventura"],
    platform: ["Mega Drive"],
    price: 79.99,
    rating: 9.2,
    description: "O ouriço mais rápido do mundo estreia em uma aventura vibrante para libertar animais inocentes e derrotar o Dr. Robotnik, atravessando loops e cenários cheios de velocidade. A terceira aventura do ouriço eleva o patamar da franquia com níveis massivos e múltiplos caminhos.",
    image: "/imagem/Sonic3.JPG",
    images:["https://www.sega-brasil.com.br/Tectoy/images/6/6e/MDImagemSonicTheHedgehog3_2.gif",
      "https://s2-techtudo.glbimg.com/eJBrwUdVIkVZJzqWY5ShJ_AL2fs=/0x0:695x390/984x0/smart/filters:strip_icc()/s.glbimg.com/po/tt2/f/original/2014/04/22/sonic-hedgehog-3-knuckles.jpg",
      "https://observatoriodegames.com.br/wp-content/uploads/2024/02/image-4.png"
    ]
  },
  {
    id: 3,
    name: "Prince of Persia",
    category: "game",
    genre: ["Aventura"],
    platform: ["Master System", "Mega Drive","Game Gear", "Atari ST", "Game Boy"],
    price: 59.99,
    rating: 9.1,
    description: "Um dos jogos mais influentes da história pela sua técnica de rotoscopia, que garantiu movimentos humanos realistas inéditos para a época. Na pele de um jovem prisioneiro, você terá que atravessar masmorras repletas de armadilhas mortais, enfrentar guardas habilidosos em duelos de espada e derrotar o feiticeiro Jaffar antes que ele force a princesa a se casar com ele.",
    image: "https://upload.wikimedia.org/wikipedia/pt/3/31/Prince_of_Persia_1989_Capa.jpg",
    images:["https://multiplayer.net-cdn.it/thumbs/images/2012/02/02/164847-prince_jpg_800x0_crop_upscale_q85.jpg",
      "https://staticctf.ubisoft.com/J3yJr34U2pZ2Ieem48Dwy9uqj5PNUQTn/nFQ8hrbBHWbLthalJUFD3/0b73f41499addd615af52064760bffca/UbisoftNews_PoP_SNES2.jpg",
      "https://pegasus-online.pl/images/pegasus/covers/--snes/Prince_of_Persia_SNES.png"
    ]
  },
  {
    id: 4,
    name: "Mortal Kombat",
    category: "game",
    genre: ["Luta"],
    platform: ["Mega Drive", "Master System","Game Gear","PC Engine", "Wonderswan", "Game Boy"],
    price: 79.99,
    rating: 9.0,
    description: "Participantes de todo o mundo se reúnem para um torneio místico. Os jogadores devem dominar combos e magias para sobreviver a combates brutais e executar os infames Fatalities, finalizações sangrentas que se tornaram a marca registrada da série e mudaram a indústria para sempre.",
    image: "https://m.media-amazon.com/images/M/MV5BYjhmYTI1OTYtMjVlMy00YjA4LTk1MTAtMTRhZjI4NzM3YTdkXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    images:["https://i0.wp.com/passagemsecreta.com/wp-content/uploads/2018/03/Kano.png?ssl=1",
      "https://alchetron.com/cdn/mortal-kombat-1992-video-game-1f01048f-c748-498f-a0db-c189a2c2233-resize-750.jpeg",
    "https://m.media-amazon.com/images/M/MV5BODllNzViNzItYTFiMS00NjczLWIwMmItNGNmNzU4YjQ1NWRiXkEyXkFqcGc@._V1_.jpg"]
  },

  {
    id: 5,
    name: "Golden Axe",
    category: "game",
    genre: ["Beat 'em up"],
    platform: ["Mega Drive", "Master System","Game Gear", "PC Engine", "Wonderswan"],
    price: 79.98,
    rating: 9.2,
    description: "A história se passa no reino de Yuria, que foi dominado pelo cruel tirano Death Adder. O vilão capturou o rei e a princesa, mantendo-os em cativeiro em seu castelo. Além disso, ele tomou posse do Golden Axe (o Machado de Ouro), um artefato mágico e símbolo de prosperidade. Uma jornada épica de fantasia sombria onde três heróis buscam vingança contra o vilão Death Adder.",
    image: "/imagem/golden.jpg",
    images: [
      "https://poucopixel.com/wp-content/uploads/2015/03/Golden-Axe-chefes.jpg",
      "https://a.storyblok.com/f/178900/960x618/9f8b63015d/golden-axe-series.jpeg",
      "https://www.oldgames.sk/images/oldgames/action/Golden.Axe/axe_034.png"]
  },

  {
    id: 6,
    name: "Streets of Rage",
    category: "game",
    genre: ["Beat 'em up"],
    platform: ["Mega Drive", "Master System","Game Gear"],
    price: 69.99,
    rating: 9.4,
    description: "Axel, Blaze e Adam são ex-policiais que decidem fazer justiça com as próprias mãos em uma metrópole dominada por um sindicato do crime. Com uma trilha sonora lendária composta por Yuzo Koshiro, o jogo oferece uma experiência cooperativa definitiva, onde cada personagem possui atributos únicos e a possibilidade de chamar reforços da polícia.",
    image: "https://f4.bcbits.com/img/a3107020734_16.jpg",
    images: [
      "https://i.redd.it/streets-of-rage-whats-your-honest-opinion-of-this-one-v0-9zl1d1ve0bqd1.jpg?width=640&format=pjpg&auto=webp&s=8556f6d5bff11c74eb02c79495a14724f772e5fe",
      "https://retrovolve.com/wp-content/uploads/2020/07/streetsofrage2-01.jpg",
      "https://retrovolve.com/wp-content/uploads/2020/07/streetsofrage2-02.jpg"
    ]
  },
  {
    id: 7,
    name: "Contra: Hard Corps",
    category: "game",
    genre: ["Run and Gun"],
    platform: ["Mega Drive"],
    price: 67.99,
    rating: 9.6,
    description: "Um dos jogos de ação mais intensos e desafiadores do console. Com quatro personagens jogáveis únicos e caminhos que se ramificam, você deve enfrentar hordas de robôs e alienígenas em combates explosivos. A experiência é elevada por chefes colossais que ocupam a tela inteira e uma trilha sonora frenética que dita o ritmo da destruição em alta velocidade.",
    image: "https://m.media-amazon.com/images/M/MV5BZTUyYjYyMzYtZmI4YS00Zjk3LWJkOTAtMjYxMzUwNThmZTFmXkEyXkFqcGc@._V1_.jpg",
    images: [
      "https://classicreload.com/sites/default/files/styles/game_image/public/genesis-contra-hard-corps-screenshot.png?itok=d01oyeyA",
      "https://gamehall.com.br/wp-content/uploads/2010/05/1087505963-00.gif",
      "https://scriptroutine.com/wp-content/uploads/2016/01/contra-hard-corps-deadeye-joe.png?w=385&h=269"]
  },
  {
    id: 8,
    name: "Phantasy Star IV",
    category: "game",
    genre: ["RPG"],
    platform: ["Mega Drive"],
    price: 49.91,
    rating: 9.8,
    description: "O capítulo final da saga em Algol. Chaz e seus aliados devem impedir o avanço da Treva Profunda em uma jornada épica com sistema de combos e cenas narrativas em estilo mangá. O jogo introduziu o sistema de Macros e ataques combinados entre personagens.",
    image: "https://www.giantbomb.com/a/uploads/scale_super/9/93770/2371338-genesis_phantasystar4_eu_cropped.jpg",
    images: [
      "https://cousingaming.com/wp-content/uploads/2016/08/phaiv.gif?w=566&h=425",
      "https://www.retrogames.cz/games/1451/Genesis_01.gif",
      "https://www.giantbomb.com/a/uploads/original/0/3720/344401-battle.gif"]
  },
  {
    id: 9,
    name: "The Revenge of Shinobi",
    category: "game",
    genre: ["Ação"],
    platform: ["Mega Drive"],
    price: 49.99,
    rating: 9.6,
    description: "Após o massacre de seu clã, o mestre ninja Joe Musashi deve viajar pelo mundo para resgatar sua noiva das garras da organização criminosa Neo Zeed. Com jogabilidade focada no uso preciso de shurikens e habilidades de salto duplo, o jogo é famoso por suas trilhas compostas por Yuzo Koshiro.",
    image: "https://assets1.ignimgs.com/2019/01/18/revenge-of-shinobi---button-gen-1547845927876.jpg",
    images: [
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgnHkzLUilJa4h1usm6Blc2OdBA6vygKwzagAOBjVC0J_G9Rg9B3Rb5pta4E9tUi5IwFNZRAdSgE9ZC85fvoPQZEDDWAEKFKJvjyXskC0eAdY8w23KYsRG1S1OaUVOl1V-1JjNJG3sERhM/s1600/revenge-of-shinobi-the-jue-rev-01-r-usa285.jpg",
      "https://thekingofgrabs.com/wp-content/uploads/2024/07/the-revenge-of-shinobi-megadrive-wide-2.png?w=1038&h=576&crop=1",
      "https://segaretro.org/images/d/db/Revenge_of_Shinobi%2C_Stage_8-1.png"
    ]
  },
  {
    id: 10,
    name: "Castlevania: Bloodlines",
    category: "game",
    genre: ["Ação", "Aventura"],
    platform: ["Mega Drive"],
    price: 89.99,
    rating: 9.4,
    description: "John Morris e Eric Lecarde viajam pela Europa durante a Primeira Guerra Mundial para impedir a ressurreição de Drácula. O jogador pode escolher entre John Morris, portador do chicote Vampire Killer, ou Eric Lecarde, mestre da Lança de Alucard. Cada personagem oferece um estilo de jogo e rotas diferentes pelas fases, enfrentando designs de inimigos grotescos.",
    image: "/imagem/castlevania.png",
    images: [
      "https://wizarddojo.com/wp-content/uploads/2017/04/castlevania-bloodlines_jun27-13_47_15.png",
      "https://static0.gamerantimages.com/wordpress/wp-content/uploads/2024/09/castlevania-bloodlines-2.jpg?q=49&fit=crop&w=528&h=374&dpr=2",
      "https://media.retroachievements.org/Images/067932.png"
    ]
  },
  {
    id: 11,
    name: "Mighty Morphin Power Rangers",
    category: "game",
    genre: ["Beat 'em up"],
    platform: ["Mega Drive","Game Gear", "Game Boy"],
    price: 50.55,
    rating: 8.0,
    description: "O sistema de jogo alterna entre fases clássicas de combate corpo a corpo contra os Bonecos de Massa e duelos cinematográficos em um contra um entre o Megazord e os monstros gigantes de Rita Repulsa. Cada Ranger possui sua arma característica e golpes especiais, recriando fielmente a atmosfera de ação da série live-action.",
    image: "https://greenhillszone.com/wp-content/uploads/2015/04/power-rangers.jpg",
    images: [
      "https://segaretro.org/images/e/e3/Mighty_Morphin_Power_Rangers_The_Movie_MD%2C_Stage_1.png",
      "https://segaretro.org/images/8/85/Mighty_Morphin_Power_Rangers_The_Movie_MD%2C_Stage_1_Boss.png",
      "https://segaretro.org/images/8/8d/Mighty_Morphin_Power_Rangers_The_Movie_MD%2C_Stage_4-2_Boss.png"
    ]
  },

  {
    id: 12,
    name: "Mega Man: The Wily Wars",
    category: "game",
    genre: ["Ação"],
    platform: ["Mega Drive"],
    price: 50.51,
    rating: 9.2,
    description: "Uma coletânea remasterizada dos três primeiros títulos de Mega Man. Após ser derrotado três vezes, Dr. Wily viaja no tempo para tentar mudar o passado, forçando o herói azul a reviver suas antigas batalhas com gráficos de 16-bits e enfrentar a nova unidade Genesis Unit.",
    image: "https://images.launchbox-app.com/38325336-0bf6-4910-b1f8-6f2c12fde23c.png",
    images: ["https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTt-D8wl2lJ-4-aypxb6vyHgrvDOnNza7x3wQ&s",
      "https://retrocookie.com/wp-content/uploads/2015/09/fish.png",
      "https://www.classic-games.net/wp-content/uploads/2017/01/Mega-Man-the-Wily-Wars-221.jpg"]
  },

  
  {
    id: 22,
    name: "Mega Drive",
    category: "console",
    price: 1020,
    rating: 4.9,
    image: "https://cdn.awsli.com.br/259/259434/produto/53774544/cbd4c63e9e.jpg",
    description: "O ícone da era 16-bits que trouxe a 'atitude' para os videogames. Com seu processador Motorola 68000, o Mega Drive entregava jogos velozes e trilhas sonoras memoráveis com sintetizadores FM. Foi a casa definitiva de Sonic the Hedgehog e Streets of Rage, oferecendo uma experiência arcade fiel dentro da sua sala."
  },
  {
    id: 23,
    name: "Master System",
    category: "console",
    price: 600.99,
    rating: 4.7,
    image: "https://d2j6dbq0eux0bg.cloudfront.net/images/17412255/3632771483.jpg",
    description: "O lendário console de 8 bits da SEGA que conquistou o Brasil. Superior tecnicamente aos seus concorrentes da época, apresentava uma paleta de cores vibrante e acessórios inovadores como o Óculos 3D e a Pistola Light Phaser. Imortalizou heróis como Alex Kidd e versões incríveis de clássicos do arcade."
  },
  
  {
    id: 25,
    name: "Atari 2600",
    category: "console",
    price: 450,
    rating: 4.0,
    image: "https://www.gamecash.fr/thumbnail-600/console-atari-2600-e178892.jpg",
    description: "O pioneiro absoluto que transformou a sala de estar em um fliperama particular. Com seu design clássico em madeira e os icônicos joysticks de um único botão, o Atari 2600 popularizou o sistema de cartuchos trocáveis e apresentou ao mundo títulos fundamentais como River Raid, Pitfall! e Enduro."
  },
  {
    id: 27,
    name: "Game Gear",
    category: "console",
    price: 750,
    rating: 4.5,
    image:"https://cdn.awsli.com.br/2500x2500/2546/2546638/produto/198305327/01-a9106eb3ed.jpg",
    description: "À frente do seu tempo, o Game Gear era o hardware do Master System na palma da sua mão. Seu grande diferencial era a tela colorida com retroiluminação, permitindo jogar no escuro, além de um sintonizador de TV opcional. É o portáteis definitivo para quem buscava potência e cores em uma era dominada por telas monocromáticas."
  }
];

export default products ;