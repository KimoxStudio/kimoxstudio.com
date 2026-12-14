// Single source of truth for the studio's delivered projects: the home
// project list and the /projects/<slug> detail pages both read from here.
// Mirrors lib/posts.js (getAll* / get*(slug)), but the data is inline.

// `responsive` is only the home-card shot (desktop[0]); the detail page reads `sections[i].shots`.
// Story sections: 3 per project (challenge, solution, what we delivered), each with its own capture per device in `shots` (desktop, mobile; the detail page shows the desktop shot from 600px, tablets included, see page.jsx). `alt` describes the screenshots, shared by both devices. `pricesInShot: true` marks a section whose desktop or mobile shot shows a price; the page prints the prices note right under that shot. Omit it otherwise.

const PROJECTS = [
  {
    n: "01",
    name: "Cafetería Bonita Vida",
    slug: "bonitavida",
    url: "cafeteriabonitavida.com",
    year: "2026",
    logo: "/projects/bonitavida.webp",
    category: {
      es: "Web · Cafetería y repostería",
      en: "Website · Café & bakery",
      ja: "ウェブサイト · カフェ&ベーカリー",
    },
    body: {
      es: "Bonita Vida es una cafetería del barrio de Schamann, en Las Palmas de Gran Canaria, que une cocina canaria y marroquí, con repostería hecha a mano cada mañana. Kimox Studio diseñó y programó su web, en español e inglés.",
      en: "Bonita Vida is a café in the Schamann neighbourhood of Las Palmas de Gran Canaria, where Canarian and Moroccan cooking meet, with pastries made by hand every morning. Kimox Studio designed and built its website, in Spanish and English.",
      ja: "Bonita Vidaは、ラス・パルマス・デ・グラン・カナリアのシャマン地区にあるカフェで、カナリア諸島の料理とモロッコ料理を組み合わせています。お菓子は毎朝店で一つひとつ手作りしており、サイトはKimox Studioがデザインと開発を手がけました。",
    },
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    sections: [
      {
        title: { es: "Reto", en: "Challenge", ja: "課題" },
        alt: { es: "La carta impresa de Bonita Vida en un soporte de madera, junto a un girasol, en la portada de la web. La acompañan la frase que presenta la cafetería (desayunos, brunch, catering, gastronomía marroquí, repostería artesanal, café de especialidad y cocina casera) y las tarjetas «Nuestra historia» y «Carta»", en: "Bonita Vida's printed menu on a wooden stand next to a sunflower, on the site's home page. With it come the line that introduces the café (breakfasts, brunch, catering, Moroccan food, artisan pastries, specialty coffee and home cooking) and the “Nuestra historia” (our story) and “Carta” (menu) cards", ja: "木のスタンドに立てたBonita Vidaの紙のメニューとひまわり。サイトのトップページの写真で、カフェの紹介文（朝食、ブランチ、ケータリング、モロッコ料理、手作りのお菓子、スペシャルティコーヒー、家庭料理）と、「Nuestra historia」（私たちの物語）と「Carta」（メニュー）のカードが添えられている" },
        shots: { desktop: "/projects/bonitavida/desktop/4.webp", mobile: "/projects/bonitavida/mobile/4.webp" },
        body: {
          es: "Bonita Vida quería enseñar su carta y su repostería en internet de forma clara, antes de que la gente venga al local. Quien busca dónde desayunar quiere saber qué se sirve antes de sentarse.",
          en: "Bonita Vida wanted to show its menu and its pastries online, clearly, before people came to the café. Anyone looking for a place to have breakfast wants to know what is served before they sit down.",
          ja: "Bonita Vidaは、お店に来る前に、メニューとお菓子をオンラインで分かりやすく見せたいと考えていました。朝食の店を探す人は、席に着く前に何が出されるのかを知りたいものです。",
        },
      },
      {
        title: { es: "Solución", en: "Solution", ja: "解決策" },
        alt: { es: "Página de repostería artesanal: las fichas de cuatro ghoribas (de almendra; de nueces; de nueces, cacao y almendra; y de pistacho y nueces), cada una con su foto, sus ingredientes, sus iconos de alérgenos y la etiqueta «Sin gluten»", en: "The artisan pastry page: the cards for four kinds of ghoribas (Moroccan cookies): almond; walnut; walnut, cocoa and almond; and pistachio and walnut. Each has its photo, its ingredients, allergen icons and the “Sin gluten” (gluten-free) tag", ja: "手作りお菓子のページ。4種類のghoriba（モロッコの焼き菓子）の紹介：アーモンド、くるみ、くるみ・カカオ・アーモンド、ピスタチオ・くるみ。それぞれに写真、材料、アレルゲンのアイコン、「Sin gluten」（グルテンフリー）の表示" },
        shots: { desktop: "/projects/bonitavida/desktop/5.webp", mobile: "/projects/bonitavida/mobile/5.webp" },
        body: {
          es: "Kimox Studio llevó la carta a la web, por categorías y con una leyenda de alérgenos. Cada dulce tiene su ficha con foto e ingredientes, para saber qué es antes de pedirlo.",
          en: "Kimox Studio put the menu online, sorted by category, with a key to the allergens. Each pastry has its own card with a photo and its ingredients, so people know what it is before they order.",
          ja: "Kimox Studioは、メニューをカテゴリーごとに分け、アレルゲンの凡例を添えてオンラインで見られるようにしました。お菓子は一つずつ写真と材料を載せたカードにしたので、注文する前に中身がわかります。",
        },
      },
      {
        title: { es: "Lo entregado", en: "What we delivered", ja: "制作内容" },
        alt: { es: "Ocho fotos de la galería: la fachada de Bonita Vida, un desayuno marroquí con msemen, una tosta de aguacate y salmón, un café con leche en vaso, el interior del local, un bowl de yogur con fruta y granola, un crepe con chocolate y una mesa de evento con bandejas de dulces marroquíes", en: "Eight photos from the gallery: the Bonita Vida storefront, a Moroccan breakfast with msemen, an avocado and salmon toast, a coffee with milk in a glass, the interior of the café, a yogurt bowl with fruit and granola, a crepe with chocolate, and an event table with trays of Moroccan sweets", ja: "ギャラリーの写真8枚。Bonita Vidaの外観、msemenのモロッコ風朝食、アボカドとサーモンのトースト、グラスのカフェオレ、店内、フルーツとグラノーラのヨーグルトボウル、チョコレートのクレープ、モロッコ菓子のトレーが並ぶイベントのテーブル" },
        shots: { desktop: "/projects/bonitavida/desktop/7.webp", mobile: "/projects/bonitavida/mobile/7.webp" },
        body: {
          es: "La web tiene páginas de historia, carta, repostería, catering, galería y contacto. La carta va por categorías, del desayuno marroquí a las bebidas, y los platos llevan sus iconos de alérgenos. Repostería tiene una ficha por dulce con su foto y sus ingredientes, catering explica qué prepara la cocina para empresas y celebraciones, y la galería reúne fotos del local y de lo que sale de la cocina. En contacto están el horario, la dirección, un mapa de Google y un botón de WhatsApp, que también sirve para pedir un catering. Se adapta al móvil y está en español y en inglés. Cada página lleva su título y su descripción, y los datos del local, como la dirección y el horario, están preparados para que los buscadores los lean.",
          en: "The site has pages for the story, the menu, the pastries, catering, the gallery and contact. The menu is sorted by category, from the Moroccan breakfast to the drinks, and the dishes carry their allergen icons. The pastries page has a card for each sweet with its photo and ingredients, the catering page explains what the kitchen prepares for companies and celebrations, and the gallery gathers photos of the café and of what comes out of the kitchen. The contact page has the opening hours, the address, a Google map and a WhatsApp button, which is also how people ask about catering. It adapts to the phone and comes in Spanish and English. Each page has its own title and description, and the café's details, such as the address and opening hours, are set up for search engines to read.",
          ja: "サイトには、ストーリー、メニュー、お菓子、ケータリング、ギャラリー、お問い合わせのページがあります。メニューはモロッコ風の朝食からドリンクまでカテゴリーごとに分かれ、各料理にアレルゲンのアイコンが付いています。お菓子のページには一つずつ写真と材料を載せたカード、ケータリングのページには企業やお祝いの席に向けて厨房が用意できる料理の紹介、ギャラリーには店内と料理の写真があります。お問い合わせのページには、営業時間、住所、Googleマップ、WhatsAppのボタンがあり、ケータリングの相談もWhatsAppでできます。スマートフォンの画面に合わせて表示され、スペイン語と英語で読めます。各ページにはタイトルと説明文があり、住所や営業時間などのお店の情報も、検索エンジンが読み取れるように整えてあります。",
        },
      },
    ],
    screenshots: [
      "/projects/bonitavida/1.webp",
      "/projects/bonitavida/2.webp",
      "/projects/bonitavida/3.webp",
    ],
    // Detail-page hero: the image, its real pixel size and the vertical `object-position` of the cover crop (the box is always 2000 / 610, see project.css).
    hero: { src: "/projects/bonitavida/hero.webp", width: 2000, height: 610, position: "50% 50%" },
    // Where to find the project: social profiles and store listings (kind: instagram | tiktok | appstore | googleplay). Optional; omit for none.
    links: [
      { kind: "instagram", url: "https://www.instagram.com/bonitavidacoffee", handle: "@bonitavidacoffee" },
    ],
    responsive: { desktop: ["/projects/bonitavida/desktop/1.webp"], tablet: [], mobile: [] },
  },
  {
    n: "02",
    name: "Pokexia",
    slug: "pokexia",
    url: "pokexia.com",
    year: "2026",
    logo: "/projects/pokexia.webp",
    category: {
      es: "App web y móvil · Pokémon TCG",
      en: "Web & mobile app · Pokémon TCG",
      ja: "ウェブ＆モバイルアプリ · ポケモンTCG",
    },
    body: {
      es: "Pokexia escanea cartas Pokémon con la cámara del móvil y te dice cuánto vale cada una en Cardmarket, en euros. Reconoce cartas en español, inglés, japonés y muchos otros idiomas, una a una o varias a la vez. Kimox Studio la diseñó y la programó.",
      en: "Pokexia scans Pokémon cards with your phone camera and tells you what each one is worth on Cardmarket, in euros. It recognises cards in Spanish, English, Japanese and many other languages, one at a time or several at once. Kimox Studio designed and built it.",
      ja: "Pokexiaは、スマートフォンのカメラでポケモンカードをスキャンし、1枚ごとにCardmarketでの価値をユーロで表示するアプリです。スペイン語、英語、日本語など多くの言語のカードを、1枚ずつでも複数枚まとめてでも認識します。デザインと開発はKimox Studioが手がけました。",
    },
    tags: ["iOS y Android", "Cámara", "Cardmarket"],
    sections: [
      {
        title: { es: "Reto", en: "Challenge", ja: "課題" },
        alt: { es: "Ficha de Bulbasaur con el selector de idioma de la carta abierto: español, inglés, francés, alemán, italiano, portugués, japonés, chino tradicional, tailandés e indonesio", en: "Bulbasaur card page with the card language menu open: Spanish, English, French, German, Italian, Portuguese, Japanese, Traditional Chinese, Thai and Indonesian", ja: "Bulbasaurのカードページ。カードの言語メニューを開いた状態で、スペイン語、英語、フランス語、ドイツ語、イタリア語、ポルトガル語、日本語、繁体字中国語、タイ語、インドネシア語が並ぶ" },
        shots: { desktop: "/projects/pokexia/desktop/4.webp", mobile: "/projects/pokexia/mobile/4.webp" },
        pricesInShot: true,
        body: {
          es: "La misma carta Pokémon se imprime en muchos idiomas, del español al japonés. Casi todas las apps que escanean cartas piensan en Estados Unidos: reconocen cartas en inglés o en japonés y dan el precio en dólares, y muchas cobran por escanear pasadas unas pocas cartas. Quien colecciona en España necesitaba saber qué carta tenía en la mano, en qué idioma, y cuánto valía en Cardmarket, en euros.",
          en: "The same Pokémon card is printed in many languages, from Spanish to Japanese. Most card-scanning apps are made for the United States: they recognise cards in English or Japanese and give prices in dollars, and many charge for scanning after a few cards. Collectors in Spain needed to know which card they were holding, in which language, and what it was worth on Cardmarket, in euros.",
          ja: "同じポケモンカードが、スペイン語から日本語まで多くの言語で印刷されています。カードをスキャンするアプリの多くはアメリカ向けで、英語か日本語のカードを認識し、価格はドルで表示します。数枚スキャンすると料金がかかるアプリも少なくありません。スペインのコレクターが知りたかったのは、手元のカードが何というカードで、何語のもので、Cardmarketでユーロでいくらなのかということでした。",
        },
      },
      {
        title: { es: "Solución", en: "Solution", ja: "解決策" },
        alt: { es: "Ficha de Pikachu: precio de Cardmarket con su cambio en los últimos 7 días, los botones de lista de deseos y de alerta de precio, y los precios de tendencia, media a 30 días y reverse holo", en: "Pikachu card page: the Cardmarket price with its change over the last 7 days, the wishlist and price alert buttons, and the trend, 30-day average and reverse holo prices", ja: "Pikachuのカードページ。Cardmarketの価格と過去7日間の変動、ウィッシュリストと価格アラートのボタン、トレンド、30日平均、リバースホロの価格" },
        shots: { desktop: "/projects/pokexia/desktop/5.webp", mobile: "/projects/pokexia/mobile/5.webp" },
        pricesInShot: true,
        body: {
          es: "En la ficha de cada carta sale su precio en la guía pública de Cardmarket, en euros, que se actualiza cada día, y cuánto ha cambiado en 7 días. Desde ahí la añades a tu lista de deseos, o tocas la campana y fijas un precio: cuando la carta llega a él, te avisa en el móvil. Kimox Studio decidió que escanear fuera gratis y sin límite para todos, porque su análisis de la competencia mostró que el límite de escaneos era la queja más repetida.",
          en: "Each card's page shows its price in Cardmarket's public price guide, in euros, updated daily, and how much it has changed over 7 days. From there you add it to your wishlist, or tap the bell and set a price: when the card reaches it, you get a notification on your phone. Kimox Studio decided scanning would be free and unlimited for everyone, because its study of competing apps showed that scan limits were the most common complaint.",
          ja: "カードごとのページには、毎日更新されるCardmarketの公開価格ガイドの価格（ユーロ）と、7日間の変動が表示されます。そこからウィッシュリストに追加したり、ベルをタップして価格を設定したりできます。カードがその価格になると、スマートフォンに通知が届きます。Kimox Studioは、スキャンを誰でも無料・回数無制限にすると決めました。競合アプリを調べたところ、スキャン回数の制限がいちばん多い不満だったためです。",
        },
      },
      {
        title: { es: "Lo entregado", en: "What we delivered", ja: "制作内容" },
        alt: { es: "Página del set Chispas Fulgurantes: cuadrícula de cartas con su nombre, su precio y, cuando cambia, una flecha de subida o bajada", en: "The “Chispas Fulgurantes” (Surging Sparks) set page: a grid of cards with each card's name, its price and, when it changes, an up or down arrow", ja: "セット「Chispas Fulgurantes」（スペイン語版Surging Sparks）のページ。各カードの名前、価格、価格が動いたときの上下の矢印を並べたカード一覧" },
        shots: { desktop: "/projects/pokexia/desktop/6.webp", mobile: "/projects/pokexia/mobile/6.webp" },
        pricesInShot: true,
        body: {
          es: "Cada set tiene su página con todas sus cartas, el precio de cada una y una flecha cuando sube o baja. La app tiene además el escáner, con un modo para una carta y otro para varias a la vez, la colección con su valor total y su histórico, y la Pokédex. Funciona en la web, en iPhone y en Android, y las apps cargan la propia web, así que un cambio en la web llega a todas a la vez. Antes se llamaba Holovisor, y el dominio antiguo lleva a Pokexia.",
          en: "Each set has its own page with all its cards, each card's price and an arrow when it goes up or down. The app also has the scanner, with one mode for a single card and another for several at once, the collection with its total value and price history, and the Pokédex. It runs on the web, iPhone and Android, and the apps load the website itself, so a change to the site reaches all of them at once. It used to be called Holovisor, and the old domain redirects to Pokexia.",
          ja: "セットごとに、全カードとそれぞれの価格、価格が上がったか下がったかを示す矢印を載せたページがあります。ほかに、1枚ずつ読み取るモードと複数枚をまとめて読み取るモードがあるスキャナー、合計の価値と価格推移がわかるコレクション、ポケモン図鑑があります。ウェブ、iPhone、Androidで使え、アプリはウェブサイトそのものを読み込むため、サイトの変更はすべてに同時に反映されます。以前の名前はHolovisorで、旧ドメインはPokexiaに転送されます。",
        },
      },
    ],
    screenshots: [],
    hero: { src: "/projects/pokexia/hero.webp", width: 2400, height: 1008, position: "50% 25%" },
    links: [
      { kind: "tiktok", url: "https://www.tiktok.com/@pokexia", handle: "@pokexia" },
      { kind: "appstore", url: "https://apps.apple.com/es/app/id6819218081" },
      { kind: "googleplay", url: "https://play.google.com/store/apps/details?id=com.holovisor.app" },
    ],
    responsive: { desktop: ["/projects/pokexia/desktop/1.webp"], tablet: [], mobile: [] },
  },
  {
    n: "03",
    name: "Mymedesp",
    slug: "mymedesp",
    url: "mymedesp.com",
    year: "2025",
    logo: "/projects/mymedesp.webp",
    category: { es: "App web · Cocina", en: "Web app · Cooking", ja: "ウェブアプリ · 料理" },
    body: {
      es: "App para guardar recetas, planificar el menú de la semana y hacer la lista de la compra. Importas recetas desde TikTok, Instagram, Facebook o cualquier web, las colocas en tu semana y la lista de la compra sale sola.",
      en: "An app to save recipes, plan the week's menu and make the shopping list. You import recipes from TikTok, Instagram, Facebook or any website, place them in your week, and the shopping list builds itself.",
      ja: "レシピを保存し、1週間の献立を立て、買い物リストを作るアプリです。TikTok、Instagram、Facebook、さまざまなウェブサイトからレシピを取り込み、1週間の献立に並べると、買い物リストが自動で作られます。",
    },
    tags: ["React", "NestJS", "PostgreSQL", "Auth"],
    sections: [
      {
        title: { es: "Reto", en: "Challenge", ja: "課題" },
        alt: { es: "Las funciones automatizadas de la app (importar recetas, crear con la voz, ayuda en ingredientes, menú sugerido) y el listado «Mis recetas» de la app, con la foto de cada receta", en: "The app's automated functions (“Importar Recetas”, “Crea con tu Voz”, “Ayuda en Ingredientes” and “Menú Sugerido”: import recipes, create by voice, ingredient help, suggested menu) and the app's “Mis recetas” (my recipes) list, with a photo for each recipe", ja: "アプリの自動化機能（「Importar Recetas」「Crea con tu Voz」「Ayuda en Ingredientes」「Menú Sugerido」：レシピの取り込み、音声での作成、食材のサポート、献立の提案）と、各レシピに写真がついたアプリの「Mis recetas」（マイレシピ）一覧" },
        shots: { desktop: "/projects/mymedesp/desktop/2.webp", mobile: "/projects/mymedesp/mobile/2.webp" },
        body: {
          es: "Las recetas están repartidas entre webs y redes sociales. Para llevarlas a un menú semanal y a una lista de la compra había que copiarlas a mano.",
          en: "Recipes are scattered across websites and social networks. Getting them into a weekly menu and a shopping list meant copying them by hand.",
          ja: "レシピはウェブサイトやSNSに散らばっています。それを1週間の献立や買い物リストにするには、手で書き写すしかありませんでした。",
        },
      },
      {
        title: { es: "Solución", en: "Solution", ja: "解決策" },
        alt: { es: "Las ventajas de importar recetas (desde TikTok, Instagram, Facebook o cualquier web, con sus ingredientes, pasos y tiempos, para compartirlas y verlas en cualquier dispositivo), el botón «Probar ahora» y el listado «Mis recetas» de la app", en: "The benefits of importing recipes (from TikTok, Instagram, Facebook or any website, with their ingredients, steps and times, to share them and see them on any device), the “Probar ahora” (try now) button and the app's “Mis recetas” (my recipes) list", ja: "レシピ取り込みの利点（TikTok、Instagram、Facebook、任意のサイトから、材料・手順・時間ごと保存でき、共有でき、どの端末でも見られる）、「Probar ahora」（今すぐ試す）ボタン、アプリの「Mis recetas」（マイレシピ）一覧" },
        shots: { desktop: "/projects/mymedesp/desktop/3.webp", mobile: "/projects/mymedesp/mobile/3.webp" },
        body: {
          es: "Pegas el enlace de una receta, de una red social o de una web, y si es un vídeo se transcribe el audio. También puedes crearla hablando. La importación corre en segundo plano, así que sigues usando la app mientras tanto.",
          en: "Paste the link to a recipe, from a social network or a website, and if it is a video the audio is transcribed. You can also create one by speaking. The import runs in the background, so you keep using the app meanwhile.",
          ja: "レシピのリンク（SNSでもウェブサイトでも）を貼ると、動画の場合は音声が文字に起こされます。話して作ることもできます。取り込みはバックグラウンドで進むので、その間もアプリを使い続けられます。",
        },
      },
      {
        title: { es: "Lo entregado", en: "What we delivered", ja: "制作内容" },
        alt: { es: "El menú del día en la app: la fecha, las calorías de hoy, el botón «Sugerir menú para toda la semana» y el desayuno con su receta, junto al botón «Empieza a planificar»", en: "The day's menu in the app: the date, today's calories, the “Sugerir menú para toda la semana” (suggest a menu for the whole week) button and breakfast with its recipe, next to the “Empieza a planificar” (start planning) button", ja: "アプリの1日の献立。日付、今日のカロリー、「Sugerir menú para toda la semana」（1週間分の献立を提案）ボタン、レシピのついた朝食、そして「Empieza a planificar」（計画を始める）ボタン" },
        shots: { desktop: "/projects/mymedesp/desktop/4.webp", mobile: "/projects/mymedesp/mobile/4.webp" },
        body: {
          es: "El menú se arma en un calendario. Una semana se guarda como plantilla de siete días y se vuelve a aplicar cuando quieras. La lista de la compra ajusta las cantidades a las raciones y a las veces que sale cada receta. Los calendarios se comparten por invitación, y cada receta muestra su nutrición por ración.",
          en: "The menu is built on a calendar. A week can be saved as a seven-day template and applied again whenever you want. The shopping list adjusts quantities to the servings and to how often each recipe appears. Calendars are shared by invitation, and every recipe shows its nutrition per serving.",
          ja: "献立はカレンダー上で作ります。1週間を7日間のテンプレートとして保存し、好きなときにもう一度適用できます。買い物リストは、人数分と各レシピが登場する回数に合わせて分量を調整します。カレンダーは招待で共有でき、各レシピには1人前あたりの栄養が表示されます。",
        },
      },
    ],
    screenshots: [
      "/projects/mymedesp/1.webp",
      "/projects/mymedesp/2.webp",
      "/projects/mymedesp/3.webp",
      "/projects/mymedesp/4.webp",
    ],
    hero: { src: "/projects/mymedesp/hero.webp", width: 2000, height: 610, position: "50% 50%" },
    responsive: { desktop: ["/projects/mymedesp/desktop/1.webp"], tablet: [], mobile: [] },
  },
  {
    n: "04",
    name: "Patri Santana Estética",
    slug: "patri-santana",
    url: "patrisantanaestetica.com",
    year: "2026",
    logo: "/projects/patrisantana.webp",
    category: {
      es: "Web institucional · Estética & Barbería",
      en: "Institutional site · Beauty & Barbershop",
      ja: "公式サイト · 美容&バーバー",
    },
    body: {
      es: "Patri Santana Estética es un centro de estética y barbería en el mismo local, en el barrio de Schamann, en Las Palmas de Gran Canaria. Kimox Studio diseñó y programó su web.",
      en: "Patri Santana Estética is a beauty centre and barbershop in the same space, in the Schamann neighbourhood of Las Palmas de Gran Canaria. Kimox Studio designed and built its website.",
      ja: "Patri Santana Estéticaは、ラス・パルマス・デ・グラン・カナリアのシャマン地区にあるサロンで、同じ店内でエステとバーバーを行っています。サイトはKimox Studioがデザインと開発を手がけました。",
    },
    tags: ["Next.js", "React", "TypeScript"],
    sections: [
      {
        title: { es: "Reto", en: "Challenge", ja: "課題" },
        alt: { es: "La portada: el título «Patri Santana Estética», los botones «Reservar cita» y «WhatsApp» y, debajo, los botones de servicios: manicura, pedicura, cejas, pestañas, estética facial, depilación facial, depilación láser y barbería", en: "The home page: the title “Patri Santana Estética”, the “Reservar cita” and “WhatsApp” buttons and, below them, the service buttons: “Manicura”, “Pedicura”, “Cejas”, “Pestañas”, “Estética facial”, “Depilación facial”, “Depilación láser” and “Barbería” (manicure, pedicure, brows, lashes, facial care, facial hair removal, laser hair removal and barbering)", ja: "トップページ。「Patri Santana Estética」のタイトルと「Reservar cita」「WhatsApp」のボタン、その下にサービスのボタン（「Manicura」「Pedicura」「Cejas」「Pestañas」「Estética facial」「Depilación facial」「Depilación láser」「Barbería」：ネイル、フットケア、眉、まつ毛、フェイシャル、顔の脱毛、レーザー脱毛、バーバー）が並ぶ" },
        shots: { desktop: "/projects/patri-santana/desktop/2.webp", mobile: "/projects/patri-santana/mobile/2.webp" },
        body: {
          es: "Hasta entonces, el centro se daba a conocer solo en redes sociales. Hacía falta un sitio que enseñara la estética y la barbería juntas, y desde el que se pudiera pedir cita.",
          en: "Until then, the centre was only known through social media. It needed a site that showed beauty and barbering side by side, and from which people could book an appointment.",
          ja: "それまでは、SNSでしか情報を発信していませんでした。エステとバーバーを並べて紹介し、そこから予約できるサイトが必要でした。",
        },
      },
      {
        title: { es: "Solución", en: "Solution", ja: "解決策" },
        alt: { es: "«Tarifas»: las listas de manicura y pedicura, con la duración y el precio de cada servicio y, en algunos, una línea que explica qué incluye", en: "“Tarifas” (prices): the manicure and pedicure lists, with each service's duration and price and, for some, a line explaining what it includes", ja: "「Tarifas」（料金）。ネイルとフットケアの一覧。各サービスの所要時間と料金、一部には内容を説明する一文つき" },
        shots: { desktop: "/projects/patri-santana/desktop/3.webp", mobile: "/projects/patri-santana/mobile/3.webp" },
        pricesInShot: true,
        body: {
          es: "Kimox Studio juntó la estética y la barbería en una misma web. Una sola lista de tarifas recoge los servicios de las dos, por categorías, con la duración y el precio de cada uno.",
          en: "Kimox Studio put beauty and barbering together on one website. A single price list covers the services of both, by category, with the duration and price of each.",
          ja: "Kimox Studioは、エステとバーバーを1つのサイトにまとめました。料金表も両方を1つにまとめ、カテゴリーごとに各サービスの所要時間と料金を載せています。",
        },
      },
      {
        title: { es: "Lo entregado", en: "What we delivered", ja: "制作内容" },
        alt: { es: "«La casa»: Patricia, de estética, y Echedey, de barbería, con su foto y una frase sobre su trabajo", en: "“La casa” (the house): Patricia, in beauty, and Echedey, in barbering, each with a photo and a line about their work", ja: "「La casa」（サロンの紹介）。エステ担当のパトリシアとバーバー担当のエチェデイの、それぞれ写真と仕事を紹介する一文" },
        shots: { desktop: "/projects/patri-santana/desktop/4.webp", mobile: "/projects/patri-santana/mobile/4.webp" },
        body: {
          es: "La web es una sola página, pensada para recorrerla de arriba abajo: los servicios de estética y barbería, una galería de trabajos con fotos de antes y después, las tarifas y «La casa», donde cada profesional sale con su foto y una frase. Hay botones para reservar en Booksy o escribir por WhatsApp cerca del principio y al final, junto al horario, el teléfono, el Instagram y un enlace a Google Maps. Está en español, se adapta al móvil e incluye las páginas legales y la política de cancelación. Los servicios con su precio, el horario y la reserva van descritos en un formato que los buscadores leen.",
          en: "The site is a single page, built to be read from top to bottom: the beauty and barbershop services, a gallery of work with before-and-after photos, the price list and “La casa” (the house), where each professional appears with a photo and a line. Buttons to book on Booksy or write on WhatsApp sit near the top and at the bottom, next to the opening hours, the phone number, Instagram and a link to Google Maps. It is in Spanish, adapts to the phone and includes the legal pages and the cancellation policy. The services with their prices, the opening hours and the booking link are described in a format search engines can read.",
          ja: "サイトは1ページ構成で、上から順に、エステとバーバーのサービス、ビフォーアフターの写真を含む施術ギャラリー、料金表、スタッフが写真と一文で紹介される「La casa」（サロンの紹介）を見られます。トップ付近と最下部にはBooksyで予約するボタンとWhatsAppのボタンがあり、営業時間、電話番号、Instagram、Googleマップへのリンクも並びます。スペイン語で、スマートフォンの画面に合わせて表示され、法的情報のページとキャンセルポリシーも備えています。サービスと料金、営業時間、予約の情報は、検索エンジンが読み取れる形で記述してあります。",
        },
      },
    ],
    screenshots: [
      "/projects/patri-santana/1.webp",
      "/projects/patri-santana/2.webp",
      "/projects/patri-santana/3.webp",
    ],
    hero: { src: "/projects/patri-santana/hero.webp", width: 2000, height: 612, position: "50% 50%" },
    links: [
      { kind: "instagram", url: "https://www.instagram.com/echedeymoranbarber", handle: "@echedeymoranbarber" },
    ],
    responsive: { desktop: ["/projects/patri-santana/desktop/1.webp"], tablet: [], mobile: [] },
  },
  {
    n: "05",
    name: "RachaFit",
    slug: "rachafit",
    url: "rachafit.com",
    year: "2026",
    logo: "/projects/rachafit.webp",
    category: {
      es: "App móvil · Fitness social",
      en: "Mobile app · Social fitness",
      ja: "モバイルアプリ · ソーシャルフィットネス",
    },
    body: {
      es: "Diario de entrenamiento para quien va al gimnasio y para quien corre. Escribes el entrenamiento con tus palabras y la app lo convierte en series, kilos y repeticiones. Ves tu progreso, cuidas la racha y retas a tus amigos.",
      en: "A training journal for people who go to the gym and people who run. You write your workout in your own words and the app turns it into sets, kilos and reps. You see your progress, keep your streak and challenge your friends.",
      ja: "ジムに通う人にも、走る人にも使えるトレーニング日記です。トレーニングを自分の言葉で書くと、アプリがセット数、重量、回数に変換します。進捗を確認し、連続記録を守り、友達に挑戦できます。",
    },
    tags: ["Mobile", "Social", "GPS"],
    sections: [
      {
        title: { es: "Reto", en: "Challenge", ja: "課題" },
        alt: { es: "Diario de RachaFit: el entrenamiento del martes con las series, los kilos y las repeticiones de cada ejercicio, una caminata y la nota escrita con palabras", en: "RachaFit journal: Tuesday's workout with the sets, kilos and reps of each exercise, a walk and the note written in plain words", ja: "RachaFitの日記画面。火曜日のトレーニングの各種目のセット・重量・回数と、ウォーキング、言葉で書いたメモ" },
        shots: { desktop: "/projects/rachafit/desktop/4.webp", mobile: "/projects/rachafit/mobile/4.webp" },
        body: {
          es: "Apuntar un entrenamiento suele obligar a rellenar series, kilos y repeticiones casilla a casilla entre serie y serie. RachaFit quería que bastara con escribirlo como lo contarías, o con una foto. El diario lo guarda como series, kilos y repeticiones y conserva tu nota tal como la escribiste.",
          en: "Logging a workout usually means filling in sets, kilos and reps box by box between sets. RachaFit wanted it to be enough to write it the way you'd say it, or snap a photo. The journal stores it as sets, kilos and reps and keeps your note as you wrote it.",
          ja: "トレーニングの記録は、セットの合間にセット数・重量・回数を1つずつ入力するのが普通です。RachaFitは、話すように書くだけ、または写真を撮るだけで記録できることを目指しました。日記ではセット数・重量・回数として保存され、メモは書いたままの形で残ります。",
        },
      },
      {
        title: { es: "Solución", en: "Solution", ja: "解決策" },
        alt: { es: "RachaFit: cuadro «¿Qué entrenaste?» con el entrenamiento escrito en una frase y opciones de cámara, galería y voz", en: "RachaFit: the “¿Qué entrenaste?” (what did you train?) sheet with a workout written in one sentence and camera, gallery and voice options", ja: "RachaFit。「¿Qué entrenaste?」（何をトレーニングした？）シートに一文で書いたトレーニングと、カメラ・ギャラリー・音声の選択肢" },
        shots: { desktop: "/projects/rachafit/desktop/5.webp", mobile: "/projects/rachafit/mobile/5.webp" },
        body: {
          es: "Escribes el entrenamiento en una frase y una IA lo convierte en series, kilos y repeticiones. Si se corta la conexión y la app lo vuelve a enviar, no aparece dos veces. Para correr, la app del móvil guarda la ruta por GPS.",
          en: "You write the workout in a sentence and an AI turns it into sets, kilos and reps. If the connection drops and the app sends it again, it doesn't show up twice. For runs, the phone app records the route by GPS.",
          ja: "トレーニングを一文で書くと、AIがセット数・重量・回数に変換します。通信が切れてアプリが再送しても、記録が二重になることはありません。ランニングでは、スマホのアプリがGPSでルートを記録します。",
        },
      },
      {
        title: { es: "Lo entregado", en: "What we delivered", ja: "制作内容" },
        alt: { es: "Pantalla «Clasificación» de RachaFit: ranking de fuerza entre amigos, por fuerza relativa al peso, con rangos como Oro, Platino y Diamante", en: "RachaFit “Clasificación” (ranking) screen: the strength ranking among friends, by strength relative to bodyweight, with ranks such as “Oro” (gold), “Platino” (platinum) and “Diamante” (diamond)", ja: "RachaFitの「Clasificación」（ランキング）画面。体重比の筋力による友人間ランキングと、「Oro」（ゴールド）、「Platino」（プラチナ）、「Diamante」（ダイヤモンド）などのランク" },
        shots: { desktop: "/projects/rachafit/desktop/6.webp", mobile: "/projects/rachafit/mobile/6.webp" },
        body: {
          es: "El ranking compara a tus amigos en cada ejercicio por fuerza relativa a su peso, con rangos de Bronce a Diamante, así que puedes medirte con alguien que pese distinto. Los kilos de cada persona no se ven. Cada ejercicio tiene además su gráfico, y hay logros, objetivos y rutinas que se comparten con un enlace. Está en App Store y Google Play.",
          en: "The ranking compares your friends on each exercise by strength relative to bodyweight, with ranks from Bronze to Diamond, so you can measure yourself against someone of a different size. Nobody's kilos are shown. Every exercise also has its own chart, and there are achievements, goals and routines you can share with a link. It's on the App Store and Google Play.",
          ja: "ランキングでは、種目ごとに体重に対する筋力で友達と比べ、ブロンズからダイヤモンドまでのランクがつくので、体格の違う人とも比べられます。各自の重量は表示されません。種目ごとにグラフがあり、実績、目標、リンクで共有できるルーティンもあります。App StoreとGoogle Playで公開中です。",
        },
      },
    ],
    screenshots: [
      "/projects/rachafit/1.webp",
      "/projects/rachafit/2.webp",
      "/projects/rachafit/3.webp",
      "/projects/rachafit/4.webp",
    ],
    hero: { src: "/projects/rachafit/hero.webp", width: 2000, height: 551, position: "50% 50%" },
    links: [
      { kind: "instagram", url: "https://www.instagram.com/rachafit.official", handle: "@rachafit.official" },
      { kind: "appstore", url: "https://apps.apple.com/es/app/id6807039367" },
      { kind: "googleplay", url: "https://play.google.com/store/apps/details?id=com.rachafit.app" },
    ],
    responsive: { desktop: ["/projects/rachafit/desktop/1.webp"], tablet: [], mobile: [] },
  },
  {
    n: "06",
    name: "MisOpos",
    slug: "misopos",
    url: "www.misopos.app",
    year: "2026",
    logo: "/projects/misopos.webp",
    category: {
      es: "App · Oposiciones",
      en: "App · Public exams",
      ja: "アプリ · 公務員試験",
    },
    body: {
      es: "App para preparar oposiciones: preguntas por tema, simulacros con tiempo y métricas para ver cómo avanzas. Antes de suscribirte puedes hacer tests de muestra gratis. Funciona en la web, en App Store y en Google Play.",
      en: "An app to prepare for civil-service exams: questions by topic, timed mock exams and metrics to see how you are doing. Before subscribing you can take free sample tests. It works on the web, the App Store and Google Play.",
      ja: "スペインの公務員採用試験「オポシシオン」の対策アプリです。テーマ別の問題、時間制限つきの模擬試験、上達を確かめる指標があります。購読の前に、無料のサンプルテストを受けられます。ウェブ、App Store、Google Playで使えます。",
    },
    tags: ["iOS y Android", "Suscripciones", "Next.js", "Oposiciones"],
    sections: [
      {
        title: { es: "Reto", en: "Challenge", ja: "課題" },
        alt: { es: "Ficha de la oposición Administrativo (AGE) en MisOpos, con las etiquetas «Oposición», «Estado», «Administración General del Estado» y «Grupo C1», la descripción de la convocatoria y del examen, y cuántos «Temas», «Preguntas», «Simulacros» y «Tests oficiales» tiene", en: "The MisOpos page for the Administrativo (AGE) exam, with the tags “Oposición” (exam), “Estado” (State), “Administración General del Estado” (General State Administration) and “Grupo C1” (Group C1), a description of the call and the exam, and how many “Temas” (topics), “Preguntas” (questions), “Simulacros” (mock exams) and “Tests oficiales” (official tests) it has", ja: "MisOposのAdministrativo（AGE）の試験ページ。「Oposición」（試験）、「Estado」（国）、「Administración General del Estado」（国家行政）、「Grupo C1」（グループC1）のタグ、公募要項と試験の説明、そして「Temas」（テーマ）、「Preguntas」（問題）、「Simulacros」（模擬試験）、「Tests oficiales」（公式テスト）の数が並ぶ" },
        shots: { desktop: "/projects/misopos/desktop/4.webp", mobile: "/projects/misopos/mobile/4.webp" },
        body: {
          es: "Cada oposición es un mundo: su convocatoria, su temario, su manera de examinar. Quien se prepara necesita tenerlo claro antes de abrir el primer tema, y luego practicar a diario y saber cómo va. En MisOpos todas tienen su ficha: qué pide la convocatoria y cómo es el examen, el organismo, el grupo y cuántos temas y preguntas hay para practicar.",
          en: "No two oposiciones (Spain's civil-service exams) are alike: each has its own call, syllabus and way of testing. Anyone preparing one needs that clear before opening the first topic, and then has to practice every day and know how they're doing. In MisOpos every exam gets its own page: what the call asks for and how the exam works, the government body, the group, and how many topics and questions there are to practice.",
          ja: "オポシシオン（スペインの公務員採用試験）は、試験ごとに公募要項も出題範囲も試験の形式も違います。受験生は最初のテーマを開く前にそれをきちんと把握し、そのうえで毎日練習して、自分の現状を知る必要があります。MisOposではどの試験にも専用のページがあり、公募要項の内容と試験の形式、所管機関、グループ、そして練習できるテーマと問題の数がわかります。",
        },
      },
      {
        title: { es: "Solución", en: "Solution", ja: "解決策" },
        alt: { es: "Temario de Administrativo (AGE): cuántos temas incluye, el aviso «Todos los temas accesibles tras suscripción» y la lista de temas desde «Tema 1. La Constitución Española de 1978», cada uno con «Disponible con la suscripción» y un candado", en: "Administrativo (AGE) syllabus: how many topics it includes, the “Todos los temas accesibles tras suscripción” (all topics available after subscribing) label and the topic list from “Tema 1. La Constitución Española de 1978” (Topic 1: the Spanish Constitution of 1978), each marked “Disponible con la suscripción” (available with the subscription) and with a padlock", ja: "Administrativo（AGE）の出題範囲。収録テーマ数、「Todos los temas accesibles tras suscripción」（購読するとすべてのテーマを利用可能）の表示、「Tema 1. La Constitución Española de 1978」（第1テーマ：1978年スペイン憲法）から続くテーマ一覧。各テーマに「Disponible con la suscripción」（購読で利用可能）と鍵アイコンつき" },
        shots: { desktop: "/projects/misopos/desktop/5.webp", mobile: "/projects/misopos/mobile/5.webp" },
        body: {
          es: "Si la oposición tiene temario, la ficha lo enseña tema a tema y agrupa las preguntas por esos temas. Los simulacros llevan tiempo y se corrigen con la penalización del examen real. Cada respuesta se explica, y el modo refuerzo repite solo las preguntas falladas o en blanco.",
          en: "If the exam has a syllabus, its page lays it out topic by topic and groups the questions by those topics. Mock exams are timed and graded with the real exam's penalty. Every answer is explained, and reinforcement mode repeats only the questions you got wrong or left blank.",
          ja: "出題範囲がある試験では、ページでそれをテーマ単位で示し、問題もそのテーマごとにまとめています。模擬試験は時間制限つきで、本番と同じ減点方式で採点されます。すべての答えに解説があり、復習モードでは、間違えた問題と未回答の問題だけが出題されます。",
        },
      },
      {
        title: { es: "Lo entregado", en: "What we delivered", ja: "制作内容" },
        alt: { es: "Novedades de oposiciones: una noticia de lista de aprobados de Cabos y Guardias (Guardia Civil) con su resumen y el enlace a la resolución del BOE", en: "Oposiciones news: a “Lista de aprobados” (list of approved candidates) item for Cabos y Guardias (Guardia Civil exam) with its summary and the link to the resolution in the BOE (Spain's official gazette)", ja: "オポシシオンの最新情報。Cabos y Guardias（治安警備隊の試験）の合格者リストに関するお知らせで、要約とBOE（官報）の決議へのリンクつき" },
        shots: { desktop: "/projects/misopos/desktop/6.webp", mobile: "/projects/misopos/mobile/6.webp" },
        body: {
          es: "MisOpos sigue cada convocatoria: en Novedades recoge listas de aprobados, fechas y lugares de examen, plantillas de respuestas y cambios de temario, cada una con el enlace a la fuente oficial. Las métricas muestran la nota media, el rendimiento por tema y la evolución, y una racha con insignias ayuda a mantener el hábito. La misma app funciona en la web, en iPhone y en Android.",
          en: "MisOpos follows each call: in News it gathers lists of approved candidates, exam dates and venues, answer keys and syllabus changes, each with a link to the official source. Metrics show the average score, performance by topic and progress over time, and a streak with badges helps keep the habit. The same app runs on the web, iPhone and Android.",
          ja: "MisOposは各試験の公募を追いかけます。「Novedades」には、合格者リスト、試験の日程と会場、正答表、出題範囲の変更がまとまっていて、それぞれ公式の情報源へのリンクがあります。指標では、平均点、テーマごとの成績、成績の推移を確認でき、連続記録とバッジが学習習慣の維持を助けます。同じアプリがウェブ、iPhone、Androidで動きます。",
        },
      },
    ],
    screenshots: [],
    hero: { src: "/projects/misopos/hero.webp", width: 2000, height: 610, position: "50% 50%" },
    links: [
      { kind: "tiktok", url: "https://www.tiktok.com/@misopos.app", handle: "@misopos.app" },
      { kind: "appstore", url: "https://apps.apple.com/es/app/id6829186714" },
      { kind: "googleplay", url: "https://play.google.com/store/apps/details?id=com.kimoxstudio.misopos" },
    ],
    responsive: { desktop: ["/projects/misopos/desktop/1.webp"], tablet: [], mobile: [] },
  },
];

export function getAllProjects() {
  return PROJECTS;
}

export function getProject(slug) {
  return PROJECTS.find((p) => p.slug === slug) || null;
}
