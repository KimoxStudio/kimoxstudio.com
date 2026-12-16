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
          es: "Quien busca dónde desayunar quiere saber qué se sirve antes de sentarse. Bonita Vida quería enseñar en internet su carta y su repostería, con los platos y los dulces bien a la vista, para que la gente venga al local con ganas de probarlos.",
          en: "Anyone looking for a place to have breakfast wants to know what is served before they sit down. Bonita Vida wanted to show its menu and its pastries online, with the dishes and sweets in plain view, so that people come to the café eager to try them.",
          ja: "朝食の店を探す人は、席に着く前に何が出るのかを知りたいものです。Bonita Vidaは、メニューとお菓子をオンラインで分かりやすく見せ、料理もお菓子もひと目で分かるようにして、来店前から食べてみたいと思ってもらいたいと考えていました。",
        },
      },
      {
        title: { es: "Solución", en: "Solution", ja: "解決策" },
        alt: { es: "Página de repostería artesanal: las fichas de cuatro ghoribas (de almendra; de nueces; de nueces, cacao y almendra; y de pistacho y nueces), cada una con su foto, sus ingredientes, sus iconos de alérgenos y la etiqueta «Sin gluten»", en: "The artisan pastry page: the cards for four kinds of ghoribas (Moroccan cookies): almond; walnut; walnut, cocoa and almond; and pistachio and walnut. Each has its photo, its ingredients, allergen icons and the “Sin gluten” (gluten-free) tag", ja: "手作りお菓子のページ。4種類のghoriba（モロッコの焼き菓子）の紹介：アーモンド、くるみ、くるみ・カカオ・アーモンド、ピスタチオ・くるみ。それぞれに写真、材料、アレルゲンのアイコン、「Sin gluten」（グルテンフリー）の表示" },
        shots: { desktop: "/projects/bonitavida/desktop/5.webp", mobile: "/projects/bonitavida/mobile/5.webp" },
        body: {
          es: "Kimox Studio llevó la carta a la web, por categorías, del desayuno marroquí a las bebidas. Cada dulce tiene su ficha con foto, ingredientes, alérgenos y, cuando corresponde, la etiqueta «Sin gluten», así que se sabe qué es antes de pedirlo.",
          en: "Kimox Studio put the menu online, sorted by category, from the Moroccan breakfast to the drinks. Each sweet has its own card with a photo, ingredients, allergens and, where it applies, a “Sin gluten” (gluten-free) tag, so people know what it is before ordering.",
          ja: "Kimox Studioは、メニューをカテゴリーに分け、モロッコ風の朝食からドリンクまでオンラインで見られるようにしました。お菓子は一つずつ、写真、材料、アレルゲンを載せたカードにし、該当するものには「Sin gluten」（グルテンフリー）の表示も付けたので、注文する前に中身が分かります。",
        },
      },
      {
        title: { es: "Lo entregado", en: "What we delivered", ja: "制作内容" },
        alt: { es: "Ocho fotos de la galería: la fachada de Bonita Vida, un desayuno marroquí con msemen, una tosta de aguacate y salmón, un café con leche en vaso, el interior del local, un bowl de yogur con fruta y granola, un crepe con chocolate y una mesa de evento con bandejas de dulces marroquíes", en: "Eight photos from the gallery: the Bonita Vida storefront, a Moroccan breakfast with msemen, an avocado and salmon toast, a coffee with milk in a glass, the interior of the café, a yogurt bowl with fruit and granola, a crepe with chocolate, and an event table with trays of Moroccan sweets", ja: "ギャラリーの写真8枚。Bonita Vidaの外観、msemenのモロッコ風朝食、アボカドとサーモンのトースト、グラスのカフェオレ、店内、フルーツとグラノーラのヨーグルトボウル、チョコレートのクレープ、モロッコ菓子のトレーが並ぶイベントのテーブル" },
        shots: { desktop: "/projects/bonitavida/desktop/7.webp", mobile: "/projects/bonitavida/mobile/7.webp" },
        body: {
          es: "La web tiene páginas de historia, carta, repostería, catering, galería y contacto. En contacto están el horario, la dirección, un mapa y un botón de WhatsApp, que también sirve para pedir un catering. Se adapta al móvil, está en español y en inglés, y sus datos están preparados para los buscadores.",
          en: "The site has pages for the story, the menu, the pastries, catering, the gallery and contact. The contact page has the opening hours, the address, a map and a WhatsApp button, which is also how people ask about catering. It adapts to the phone, comes in Spanish and English, and its details are set up for search engines.",
          ja: "サイトには、ストーリー、メニュー、お菓子、ケータリング、ギャラリー、お問い合わせのページがあります。お問い合わせのページには営業時間、住所、地図、WhatsAppのボタンがあり、ケータリングの相談もWhatsAppでできます。スマートフォンの画面に合わせて表示され、スペイン語と英語で読め、お店の情報は検索エンジンが読み取れるよう整えてあります。",
        },
      },
    ],
    screenshots: [
      "/projects/bonitavida/1.webp",
      "/projects/bonitavida/2.webp",
      "/projects/bonitavida/3.webp",
    ],
    // Detail-page hero: the image, its real pixel size and the vertical `object-position` of the cover crop (the box is always 2000 / 610, see project.css). `wide` is the 3840 px version the browser picks on ultrawide screens (3440-5120 px).
    hero: { src: "/projects/bonitavida/hero.webp", width: 2000, height: 610, position: "50% 50%", wide: "/projects/bonitavida/hero-3840.webp" },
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
      es: "Pokexia reconoce cartas Pokémon con la cámara del móvil, en español, inglés, japonés y muchos otros idiomas, y enseña el precio de cada una según la guía de Cardmarket, en euros. Kimox Studio diseñó y programó la app, que funciona en la web, en iOS y en Android.",
      en: "Pokexia recognises Pokémon cards with your phone camera, in Spanish, English, Japanese and many other languages, and shows each one's price in euros from Cardmarket's price guide. Kimox Studio designed and built the app, which runs on the web, iOS and Android.",
      ja: "Pokexiaは、スマートフォンのカメラでスペイン語、英語、日本語など多くの言語のポケモンカードを認識し、Cardmarketの価格ガイドに基づく価格を1枚ごとにユーロで表示するアプリです。Kimox Studioがデザインと開発を手がけ、ウェブ、iOS、Androidで使えます。",
    },
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Capacitor"],
    sections: [
      {
        title: { es: "Reto", en: "Challenge", ja: "課題" },
        alt: { es: "Ficha de la carta Mewtwo en su versión japonesa (ミュウツー), con la carta a la vista, la bandera de Japón, el set «ポケモンカード151», el número 150, el precio de 0,67 € con su bajada de 29,5 % en 7 días según la tendencia de Cardmarket y los botones «Añadir a mi colección» y «Añadir a la lista de deseos»", en: "Page for the Japanese Mewtwo card (ミュウツー), with the card in view, the Japanese flag, the set «ポケモンカード151», number 150, the price of 0,67 € down 29,5 % over 7 days according to the Cardmarket trend, and the buttons «Añadir a mi colección» and «Añadir a la lista de deseos»", ja: "日本語版ミュウツー（ミュウツー）のカードページ。カードの画像、日本の国旗、セット「ポケモンカード151」、番号150、Cardmarketのトレンドに基づく価格0,67 €と7日間で29,5 %の下落、「Añadir a mi colección」と「Añadir a la lista de deseos」のボタンが並ぶ" },
        shots: { desktop: "/projects/pokexia/desktop/4.webp", mobile: "/projects/pokexia/mobile/4.webp" },
        pricesInShot: true,
        body: {
          es: "Una misma carta Pokémon se imprime en muchos idiomas, del español al japonés. Quien colecciona necesita saber qué carta tiene en la mano, en qué idioma está y cuánto vale según Cardmarket, y averiguarlo apuntando con la cámara, sin buscarla a mano.",
          en: "The same Pokémon card is printed in many languages, from Spanish to Japanese. Collectors need to know which card they are holding, which language it is in and what it is worth according to Cardmarket, and to find out by pointing a camera, without searching by hand.",
          ja: "同じポケモンカードが、スペイン語から日本語まで多くの言語で印刷されています。コレクターは、手元のカードが何というカードで、何語のもので、Cardmarketでいくらなのかを、手で探さずにカメラを向けるだけで知りたいと考えています。",
        },
      },
      {
        title: { es: "Solución", en: "Solution", ja: "解決策" },
        alt: { es: "Ficha de la carta Umbreon ex del set «Evoluciones Prismáticas», con la carta a la vista, la bandera de España como selector de idioma, el precio de Cardmarket de 1085,55 € con su bajada de 5,2 % en 7 días, los botones «Añadir a mi colección» y «Añadir a la lista de deseos», la campana de alerta de precio y los precios «Tendencia», «Media 30 d» y «Desde»", en: "Page for the Umbreon ex card from the «Evoluciones Prismáticas» set, with the card in view, the Spanish flag as the language selector, the Cardmarket price of 1085,55 € down 5,2 % over 7 days, the buttons «Añadir a mi colección» and «Añadir a la lista de deseos», the price alert bell, and the «Tendencia», «Media 30 d» and «Desde» prices", ja: "セット「Evoluciones Prismáticas」のUmbreon exのカードページ。カードの画像、言語セレクターのスペイン国旗、Cardmarketの価格1085,55 €と7日間で5,2 %の下落、「Añadir a mi colección」と「Añadir a la lista de deseos」のボタン、価格アラートのベル、「Tendencia」「Media 30 d」「Desde」の価格が並ぶ" },
        shots: { desktop: "/projects/pokexia/desktop/5.webp", mobile: "/projects/pokexia/mobile/5.webp" },
        pricesInShot: true,
        body: {
          es: "Kimox Studio diseñó un escáner que reconoce la carta con la cámara, de una en una o por montones, y la lleva a su ficha, donde se cambia el idioma. La ficha enseña el precio de Cardmarket y su cambio en 7 días, y una alerta avisa en el móvil cuando llega al precio fijado.",
          en: "Kimox Studio designed a scanner that recognises a card with the camera, one at a time or in piles, and opens its page, where you can switch the language. The page shows the Cardmarket price and its change over 7 days, and an alert notifies you on your phone when it hits the price you set.",
          ja: "Kimox Studioは、カメラでカードを認識するスキャナーを設計しました。1枚ずつでも、重ねたカードをまとめてでも読み取れ、カードのページで言語を切り替えられます。ページにはCardmarketの価格と7日間の変動が表示され、価格アラートを設定すると、その価格になったときにスマートフォンに通知が届きます。",
        },
      },
      {
        title: { es: "Lo entregado", en: "What we delivered", ja: "制作内容" },
        alt: { es: "Página del set Chispas Fulgurantes: cuadrícula de cartas con su nombre, su precio y, cuando cambia, una flecha de subida o bajada", en: "The “Chispas Fulgurantes” (Surging Sparks) set page: a grid of cards with each card's name, its price and, when it changes, an up or down arrow", ja: "セット「Chispas Fulgurantes」（スペイン語版Surging Sparks）のページ。各カードの名前、価格、価格が動いたときの上下の矢印を並べたカード一覧" },
        shots: { desktop: "/projects/pokexia/desktop/6.webp", mobile: "/projects/pokexia/mobile/6.webp" },
        pricesInShot: true,
        body: {
          es: "Cada set tiene su página con sus cartas, y cada carta su gráfico de historial. Escaneas una o varias y deslizas para guardarlas en la colección, que suma su valor total; la Pokédex marca qué Pokémon faltan. Hay lista de deseos, alertas y exportación a CSV. Funciona en la web, en iOS y en Android.",
          en: "Each set has its own page with its cards, and each card has a chart of its history. You scan one or several and swipe to save them to your collection, which adds up its total value; the Pokédex marks which Pokémon are missing. There is a wishlist, alerts and a CSV export. It runs on the web, iOS and Android.",
          ja: "セットごとにカードを並べたページがあり、カードごとに価格推移のグラフがあります。1枚でも複数枚でもスキャンでき、スワイプでコレクションに保存すると、コレクションが合計の価値を表示します。ポケモン図鑑は、まだ持っていないポケモンを示します。ウィッシュリスト、アラート、CSV書き出しもあり、ウェブ、iOS、Androidで使えます。",
        },
      },
    ],
    screenshots: [],
    hero: { src: "/projects/pokexia/hero.webp", width: 2400, height: 1008, position: "50% 25%", wide: "/projects/pokexia/hero-3840.webp" },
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
      es: "Mymedesp guarda las recetas que ves en TikTok, Instagram, Facebook o cualquier web, y las convierte en el menú de la semana y en la lista de la compra. Kimox Studio diseñó y programó la app, que se usa desde el navegador y está en español.",
      en: "Mymedesp saves the recipes you see on TikTok, Instagram, Facebook or any website, and turns them into the week's menu and the shopping list. Kimox Studio designed and built the app, which runs in the browser and is in Spanish.",
      ja: "Mymedespは、TikTok、Instagram、Facebook、さまざまなウェブサイトで見かけたレシピを保存し、1週間の献立と買い物リストにつなげるアプリです。デザインと開発はKimox Studioが手がけました。ブラウザで使え、表示はスペイン語です。",
    },
    tags: ["React", "TypeScript", "NestJS", "Supabase", "Tailwind CSS"],
    sections: [
      {
        title: { es: "Reto", en: "Challenge", ja: "課題" },
        alt: { es: "Las funciones automatizadas de la app (importar recetas, crear con la voz, ayuda en ingredientes, menú sugerido) y el listado «Mis recetas» de la app, con la foto de cada receta", en: "The app's automated functions (“Importar Recetas”, “Crea con tu Voz”, “Ayuda en Ingredientes” and “Menú Sugerido”: import recipes, create by voice, ingredient help, suggested menu) and the app's “Mis recetas” (my recipes) list, with a photo for each recipe", ja: "アプリの自動化機能（「Importar Recetas」「Crea con tu Voz」「Ayuda en Ingredientes」「Menú Sugerido」：レシピの取り込み、音声での作成、食材のサポート、献立の提案）と、各レシピに写真がついたアプリの「Mis recetas」（マイレシピ）一覧" },
        shots: { desktop: "/projects/mymedesp/desktop/2.webp", mobile: "/projects/mymedesp/mobile/2.webp" },
        body: {
          es: "Mymedesp necesitaba una sola app para guardar una receta, ponerla en el menú de la semana y sacar de ahí la lista de la compra. Tenía que valer igual para una receta vista en TikTok, Instagram o Facebook, para una de una web o para una dictada en voz alta.",
          en: "Mymedesp needed a single app to save a recipe, put it in the week's menu and get the shopping list from there. It had to work the same for a recipe seen on TikTok, Instagram or Facebook, one from a website or one dictated out loud.",
          ja: "Mymedespに必要だったのは、レシピを保存し、1週間の献立に入れ、そこから買い物リストを作れる、1つのアプリでした。TikTok、Instagram、Facebookで見たレシピでも、ウェブサイトのレシピでも、声で伝えたレシピでも、同じように使える必要がありました。",
        },
      },
      {
        title: { es: "Solución", en: "Solution", ja: "解決策" },
        alt: { es: "Las ventajas de importar recetas (desde TikTok, Instagram, Facebook o cualquier web, con sus ingredientes, pasos y tiempos, para compartirlas y verlas en cualquier dispositivo), el botón «Probar ahora» y el listado «Mis recetas» de la app", en: "The benefits of importing recipes (from TikTok, Instagram, Facebook or any website, with their ingredients, steps and times, to share them and see them on any device), the “Probar ahora” (try now) button and the app's “Mis recetas” (my recipes) list", ja: "レシピ取り込みの利点（TikTok、Instagram、Facebook、任意のサイトから、材料・手順・時間ごと保存でき、共有でき、どの端末でも見られる）、「Probar ahora」（今すぐ試す）ボタン、アプリの「Mis recetas」（マイレシピ）一覧" },
        shots: { desktop: "/projects/mymedesp/desktop/3.webp", mobile: "/projects/mymedesp/mobile/3.webp" },
        body: {
          es: "Kimox Studio construyó la importación: pegas el enlace de una receta de TikTok, Instagram, Facebook o una web y la app guarda sus ingredientes, pasos y tiempos. Si es un vídeo, transcribe el audio; también puedes dictarla. Se importa en segundo plano.",
          en: "Kimox Studio built the import: you paste the link to a recipe from TikTok, Instagram, Facebook or a website and the app saves its ingredients, steps and times. If it is a video, it transcribes the audio; you can also dictate a recipe. The import runs in the background.",
          ja: "Kimox Studioは、レシピの取り込み機能を作りました。TikTok、Instagram、Facebook、ウェブサイトのレシピのリンクを貼ると、アプリが材料、手順、時間を保存します。動画の場合は音声を文字に起こし、声での登録もできます。取り込みはバックグラウンドで進みます。",
        },
      },
      {
        title: { es: "Lo entregado", en: "What we delivered", ja: "制作内容" },
        alt: { es: "El menú del día en la app: la fecha, las calorías de hoy, el botón «Sugerir menú para toda la semana» y el desayuno con su receta, junto al botón «Empieza a planificar»", en: "The day's menu in the app: the date, today's calories, the “Sugerir menú para toda la semana” (suggest a menu for the whole week) button and breakfast with its recipe, next to the “Empieza a planificar” (start planning) button", ja: "アプリの1日の献立。日付、今日のカロリー、「Sugerir menú para toda la semana」（1週間分の献立を提案）ボタン、レシピのついた朝食、そして「Empieza a planificar」（計画を始める）ボタン" },
        shots: { desktop: "/projects/mymedesp/desktop/4.webp", mobile: "/projects/mymedesp/mobile/4.webp" },
        body: {
          es: "Las recetas viven en «Mis recetas», donde se buscan y se comparten con un enlace. Pasan al calendario, donde se arma el menú por días, se comparte por invitación y se guarda como plantilla de semana, y de él sale la lista de la compra, ajustada a las personas. Funciona en móvil, tableta y ordenador.",
          en: "Recipes live in “Mis recetas” (my recipes), where you search them and share them with a link. They go into the calendar, where the menu is built by day, shared by invitation and saved as a weekly template, and the shopping list comes from it, adjusted to the number of people. It works on phone, tablet and computer.",
          ja: "レシピは「Mis recetas」（マイレシピ）で検索でき、リンクで共有できます。レシピはカレンダーに入れて日ごとの献立を組み立てられ、招待した相手と共有でき、1週間分をテンプレートとして保存できます。買い物リストは献立から作られ、人数に合わせて分量が調整されます。スマートフォン、タブレット、パソコンで使えます。",
        },
      },
    ],
    screenshots: [
      "/projects/mymedesp/1.webp",
      "/projects/mymedesp/2.webp",
      "/projects/mymedesp/3.webp",
      "/projects/mymedesp/4.webp",
    ],
    hero: { src: "/projects/mymedesp/hero.webp", width: 2000, height: 610, position: "50% 50%", wide: "/projects/mymedesp/hero-3840.webp" },
    links: [
      { kind: "instagram", url: "https://www.instagram.com/mymedesp", handle: "@mymedesp" },
      { kind: "tiktok", url: "https://www.tiktok.com/@mymedesp", handle: "@mymedesp" },
    ],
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
          es: "El centro de estética y barbería daba a conocer su trabajo en redes sociales. Quería una web propia que enseñara las dos cosas juntas, con los servicios y las tarifas a la vista, y desde la que se pudiera reservar cita o escribir por WhatsApp.",
          en: "The beauty centre and barbershop showed its work on social media. It wanted a website of its own that put both side by side, with the services and prices in view, and from which people could book an appointment or write on WhatsApp.",
          ja: "同じ店内にあるエステとバーバーのサロンは、SNSで仕事を紹介してきました。その2つを並べて見せ、サービスと料金がひと目で分かり、そこから予約やWhatsAppでの連絡もできる、自分たちのサイトを求めていました。",
        },
      },
      {
        title: { es: "Solución", en: "Solution", ja: "解決策" },
        alt: { es: "«Tarifas»: las listas de manicura y pedicura, con la duración y el precio de cada servicio y, en algunos, una línea que explica qué incluye", en: "“Tarifas” (prices): the manicure and pedicure lists, with each service's duration and price and, for some, a line explaining what it includes", ja: "「Tarifas」（料金）。ネイルとフットケアの一覧。各サービスの所要時間と料金、一部には内容を説明する一文つき" },
        shots: { desktop: "/projects/patri-santana/desktop/3.webp", mobile: "/projects/patri-santana/mobile/3.webp" },
        pricesInShot: true,
        body: {
          es: "Kimox Studio juntó la estética y la barbería en una sola web, para recorrerla de arriba abajo. Una lista de tarifas recoge los servicios de las dos, por categorías, con su duración y su precio, y los botones de reserva en Booksy y de WhatsApp van al principio y al final.",
          en: "Kimox Studio brought beauty and barbering together on one website, made to be read from top to bottom. A single price list covers the services of both, by category, with the duration and price of each, and the Booksy booking and WhatsApp buttons sit at the top and at the bottom.",
          ja: "Kimox Studioは、エステとバーバーを、上から順に読める1つのサイトにまとめました。料金表も両方を1つにまとめ、カテゴリーごとに各サービスの所要時間と料金を載せています。Booksyの予約ボタンとWhatsAppのボタンは、ページの最初と最後にあります。",
        },
      },
      {
        title: { es: "Lo entregado", en: "What we delivered", ja: "制作内容" },
        alt: { es: "«La casa»: Patricia, de estética, y Echedey, de barbería, con su foto y una frase sobre su trabajo", en: "“La casa” (the house): Patricia, in beauty, and Echedey, in barbering, each with a photo and a line about their work", ja: "「La casa」（サロンの紹介）。エステ担当のパトリシアとバーバー担当のエチェデイの、それぞれ写真と仕事を紹介する一文" },
        shots: { desktop: "/projects/patri-santana/desktop/4.webp", mobile: "/projects/patri-santana/mobile/4.webp" },
        body: {
          es: "Una página con los servicios, una galería de trabajos con fotos de antes y después, las tarifas y «La casa», donde cada profesional sale con su foto y una frase. Tiene horario, teléfono, Instagram, Google Maps y las páginas legales con la política de cancelación. Está en español y se adapta al móvil.",
          en: "One page with the services, a gallery of work with before-and-after photos, the price list and “La casa” (the house), where each professional appears with a photo and a line. It has the opening hours, phone number, Instagram, Google Maps and the legal pages with the cancellation policy. It is in Spanish and adapts to the phone.",
          ja: "1ページ構成で、サービス、ビフォーアフターの写真を含む施術ギャラリー、料金表、スタッフが写真と一文で紹介される「La casa」（サロンの紹介）が並びます。営業時間、電話番号、Instagram、Googleマップ、法的情報のページとキャンセルポリシーもあります。スペイン語で、スマートフォンの画面に合わせて表示されます。",
        },
      },
    ],
    screenshots: [
      "/projects/patri-santana/1.webp",
      "/projects/patri-santana/2.webp",
      "/projects/patri-santana/3.webp",
    ],
    hero: { src: "/projects/patri-santana/hero.webp", width: 2000, height: 612, position: "50% 50%", wide: "/projects/patri-santana/hero-3840.webp" },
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
      es: "RachaFit es un diario de entreno que se rellena con una frase o con una foto de la máquina, y que convierte la constancia en una racha de días y en rangos de bronce a diamante para compararte con tus amigos. Kimox Studio diseñó y programó la app, que funciona en la web, en iOS y en Android.",
      en: "RachaFit is a training journal you fill in with a sentence or a photo of the gym machine, and it turns consistency into a daily streak and ranks from bronze to diamond that you can compare with your friends. Kimox Studio designed and built the app, which works on the web, on iOS and on Android.",
      ja: "RachaFitは、一文や器具の写真で記録できるトレーニング日記で、続けた日数の連続記録と、ブロンズからダイヤモンドまでのランクで友達と比べられます。アプリはKimox Studioがデザインと開発を手がけ、ウェブ、iOS、Androidで使えます。",
    },
    tags: ["Next.js", "React", "TypeScript", "Capacitor"],
    sections: [
      {
        title: { es: "Reto", en: "Challenge", ja: "課題" },
        alt: { es: "Diario de RachaFit: un sábado con las series, los kilos y las repeticiones de remo con barra, dominadas y curl de bíceps con barra, una carrera de 5 km con su tiempo y su ritmo, y dos notas escritas con palabras", en: "RachaFit journal: a Saturday with the sets, kilos and reps of barbell row, pull-ups and barbell biceps curl, a 5 km run with its time and pace, and two notes written in plain words", ja: "RachaFitの日記画面。ある土曜日の、バーベルロウ、懸垂、バーベルカールのセット・重量・回数、タイムとペースつきの5kmのランニング、言葉で書いた2つのメモ" },
        shots: { desktop: "/projects/rachafit/desktop/4.webp", mobile: "/projects/rachafit/mobile/4.webp" },
        body: {
          es: "Apuntar un entreno tiene que llevar segundos, entre serie y serie. RachaFit quería un diario que valiera igual para el gimnasio que para salir a caminar o a correr, con cada sesión ordenada en series, kilos y repeticiones, y que diera ganas de volver mañana.",
          en: "Logging a workout should take seconds, between sets. RachaFit wanted a journal that worked as well for the gym as for going out for a walk or a run, with each session organised as sets, kilos and reps, and that made people want to come back tomorrow.",
          ja: "トレーニングの記録は、セットの合間の数秒で終わらせたいものです。RachaFitは、ジムでも、ウォーキングやランニングでも同じように使え、各セッションがセット数・重量・回数で整理され、明日もまた開きたくなる日記を目指しました。",
        },
      },
      {
        title: { es: "Solución", en: "Solution", ja: "解決策" },
        alt: { es: "RachaFit: hoja «¿Qué entrenaste?» con la frase «Banca 80×8 y 82,5×6. Militar 2 series de 8 con 50.» escrita, los botones de cámara, galería y voz («Cámara / galería / voz») y el botón «Registrar»", en: "RachaFit: the “¿Qué entrenaste?” (what did you train?) sheet with the sentence “Banca 80×8 y 82,5×6. Militar 2 series de 8 con 50.” typed in, the camera, gallery and voice buttons (“Cámara / galería / voz”) and the “Registrar” (log) button", ja: "RachaFit。「¿Qué entrenaste?」（何をトレーニングした？）シート。文章「Banca 80×8 y 82,5×6. Militar 2 series de 8 con 50.」が入力され、カメラ・ギャラリー・音声のボタン（「Cámara / galería / voz」）と「Registrar」（記録）ボタンが並ぶ" },
        shots: { desktop: "/projects/rachafit/desktop/5.webp", mobile: "/projects/rachafit/mobile/5.webp" },
        body: {
          es: "Kimox Studio montó el registro alrededor de una frase: la escribes, la dictas o haces una foto de la máquina, y la app la guarda en series, kilos y repeticiones, con tu nota tal cual. Para apuntar a mano hay un editor de gimnasio, donde repetir la última serie es un toque.",
          en: "Kimox Studio built the logging around a single sentence: you write it, dictate it or take a photo of the machine, and the app saves it as sets, kilos and reps, with your note exactly as written. To log by hand there is an editor made for the gym, where repeating the last set takes one tap.",
          ja: "Kimox Studioは、記録を一文を中心に組み立てました。書くか、声で入力するか、器具の写真を撮ると、アプリがセット数・重量・回数として保存し、メモは書いたままの形で残します。手で記録したい人には、ジム向けの入力画面があり、直前のセットをワンタップで繰り返せます。",
        },
      },
      {
        title: { es: "Lo entregado", en: "What we delivered", ja: "制作内容" },
        alt: { es: "Clasificación de RachaFit: ranking de fuerza entre amigos para un ejercicio, con medallas Diamante, Platino, Oro y Plata y la fuerza relativa al peso de cada uno, por ejemplo «1,72× peso»", en: "RachaFit ranking: the strength ranking among friends for one exercise, with “Diamante” (diamond), “Platino” (platinum), “Oro” (gold) and “Plata” (silver) badges and each one's strength relative to bodyweight, for example “1,72× peso” (1.72× bodyweight)", ja: "RachaFitのランキング。ある種目での友人間の筋力ランキング。「Diamante」（ダイヤモンド）、「Platino」（プラチナ）、「Oro」（ゴールド）、「Plata」（シルバー）のバッジと、体重に対する筋力「1,72× peso」（体重の1.72倍）などが並ぶ" },
        shots: { desktop: "/projects/rachafit/desktop/6.webp", mobile: "/projects/rachafit/mobile/6.webp" },
        body: {
          es: "El diario ordena cada sesión por días y tiene gráficas de peso y ritmo, entreno en vivo con temporizador de descanso y rutas de carrera con GPS. Cada músculo tiene su rango y los amigos se comparan en una clasificación por fuerza relativa al peso. Funciona en la web, en iOS y en Android.",
          en: "The journal organises each session by day and has charts for weight and pace, live workouts with a rest timer, and GPS routes for runs. Each muscle has its rank, and friends compare in a ranking by strength relative to bodyweight. It works on the web, on iOS and on Android.",
          ja: "日記ではセッションが日ごとに並び、重量とペースのグラフ、休憩タイマーつきのライブトレーニング、ランニングのGPSルート記録があります。筋肉ごとにランクがあり、友達とは体重に対する筋力で比べるランキングで競い合えます。ウェブ、iOS、Androidで使えます。",
        },
      },
    ],
    screenshots: [
      "/projects/rachafit/1.webp",
      "/projects/rachafit/2.webp",
      "/projects/rachafit/3.webp",
      "/projects/rachafit/4.webp",
    ],
    hero: { src: "/projects/rachafit/hero.webp", width: 2000, height: 551, position: "50% 50%", wide: "/projects/rachafit/hero-3840.webp" },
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
      es: "MisOpos es una app para preparar oposiciones en la que cada examen se practica con sus propias reglas: simulacros con reloj y con la puntuación de cada oposición, y novedades con enlace a la fuente oficial. Es un producto propio de Kimox Studio, que lo diseñó y lo programó. Funciona en la web, en iOS y en Android.",
      en: "MisOpos is an app for preparing for oposiciones, Spain's public-sector job exams. Each exam is practised under its own rules: timed mock exams scored the way each oposición is scored, and news items that link to the official source. It is Kimox Studio's own product: the studio designed and built it, and it works on the web, on iOS and on Android.",
      ja: "MisOposは、スペインの公務員採用試験「オポシシオン」の対策アプリです。試験ごとのルールで練習でき、時間制限つきの模擬試験はその試験の採点方法で採点され、最新情報には公式の情報源へのリンクがつきます。Kimox Studio自身のプロダクトで、デザインと開発もKimox Studioが手がけました。ウェブ、iOS、Androidで使えます。",
    },
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Capacitor"],
    sections: [
      {
        title: { es: "Reto", en: "Challenge", ja: "課題" },
        alt: { es: "Ficha de una oposición en MisOpos. En «Datos de la convocatoria», las tarjetas «2300 plazas convocadas» e «Inicio del plazo de solicitudes: 27 de noviembre de 2026», cada una con «Fuente: BOE», y el enlace «Página oficial de seguimiento de la convocatoria». En «Tal como será el día D», con «Así puntúa la prueba oficial de esta oposición», las tarjetas «Penalización: Cada error resta 0,33 de acierto», con «En blanco no resta», y «Tipo de prueba: Test de 4 opciones»", en: "The page of an oposición in MisOpos. Under “Datos de la convocatoria” (call details), the cards “2300 plazas convocadas” (2,300 places called) and “Inicio del plazo de solicitudes: 27 de noviembre de 2026” (start of the application period), each with “Fuente: BOE” (source: BOE), and the link “Página oficial de seguimiento de la convocatoria” (official page tracking the call). Under “Tal como será el día D” (as it will be on exam day), with “Así puntúa la prueba oficial de esta oposición” (this is how the official exam is scored), the cards “Penalización: Cada error resta 0,33 de acierto” (penalty: each mistake subtracts 0.33 of a correct answer), with “En blanco no resta” (a blank subtracts nothing), and “Tipo de prueba: Test de 4 opciones” (type of exam: 4-option test)", ja: "MisOposのオポシシオンのページ。「Datos de la convocatoria」（公募の情報）に、「2300 plazas convocadas」（募集2300人）と「Inicio del plazo de solicitudes: 27 de noviembre de 2026」（出願期間の開始日）のカードがあり、どちらにも「Fuente: BOE」（出典：官報）が付き、「Página oficial de seguimiento de la convocatoria」（公募の公式追跡ページ）へのリンクもある。「Tal como será el día D」（試験当日の姿）には「Así puntúa la prueba oficial de esta oposición」（この試験の本試験の採点方法）という説明と、「Penalización: Cada error resta 0,33 de acierto」（減点：誤答1つにつき正解0.33点分を引く）と「En blanco no resta」（白紙は減点なし）のカード、そして「Tipo de prueba: Test de 4 opciones」（試験の種類：4択テスト）のカードがある" },
        shots: { desktop: "/projects/misopos/desktop/4.webp", mobile: "/projects/misopos/mobile/4.webp" },
        body: {
          es: "Kimox Studio quería que practicar se pareciera al examen de verdad. Cada oposición tiene su convocatoria, su temario y su manera de puntuar: en Administrativo (AGE), por ejemplo, cada error resta 0,33 de acierto y en blanco no resta. Practicar con tests genéricos no entrena esas reglas, y quien se prepara también quiere saber cómo va, tema a tema.",
          en: "Kimox Studio wanted practice to feel like the real exam. Each oposición has its own call, syllabus and way of scoring: in Administrativo (AGE), for example, each mistake subtracts 0.33 of a correct answer and a blank subtracts nothing. Practising with generic tests does not train those rules, and anyone preparing also wants to see how they are doing, topic by topic.",
          ja: "Kimox Studioが目指したのは、練習が本番の試験に近いことでした。オポシシオンは、試験ごとに公募要項、出題範囲、採点方法が違います。たとえばAdministrativo（AGE）では、誤答1つで正解0.33問分が引かれ、白紙は減点されません。一般的なテストではこうしたルールは身につかず、受験生はテーマごとの自分の状況も知りたいはずです。",
        },
      },
      {
        title: { es: "Solución", en: "Solution", ja: "解決策" },
        alt: { es: "«Revisión pregunta a pregunta», con las pestañas «Todas (20)», «Fallos (1)», «Blanco (19)» y «Aciertos (0)». La pregunta 01, marcada «Fallo», es sobre lo que no puede hacer el Presidente del Gobierno en funciones según el artículo 21.4 de la Ley 50/1997. La opción B aparece como «Tu respuesta» y la D, «Plantear la cuestión de confianza ante el Congreso de los Diputados», como «Correcta». Debajo, el recuadro «Justificación», el enlace «Ver en el temario: Designación, causas de cese y responsabilidad del Gobierno» y los botones «Guardar» y «Reportar error»", en: "“Revisión pregunta a pregunta” (question-by-question review), with the tabs “Todas (20)” (all), “Fallos (1)” (wrong), “Blanco (19)” (blank) and “Aciertos (0)” (correct). Question 01, marked “Fallo”, asks what the acting Prime Minister cannot do under article 21.4 of Law 50/1997. Option B is marked “Tu respuesta” (your answer) and option D, “Plantear la cuestión de confianza ante el Congreso de los Diputados” (call a confidence vote in Congress), is marked “Correcta” (correct). Below, the “Justificación” (justification) box, the link “Ver en el temario: Designación, causas de cese y responsabilidad del Gobierno” (see it in the syllabus: appointment, grounds for removal and responsibility of the Government) and the buttons “Guardar” (save) and “Reportar error” (report an error)", ja: "「Revisión pregunta a pregunta」（1問ずつの見直し）。「Todas (20)」（すべて）、「Fallos (1)」（不正解）、「Blanco (19)」（白紙）、「Aciertos (0)」（正解）のタブがある。「Fallo」と表示された問題01は、法律50/1997の第21条4項に基づき、職務執行中の首相にできないことを問う。選択肢Bに「Tu respuesta」（あなたの答え）、選択肢D「Plantear la cuestión de confianza ante el Congreso de los Diputados」（下院で信任を問う）に「Correcta」（正解）と表示されている。その下に「Justificación」（解説）の枠、「Ver en el temario: Designación, causas de cese y responsabilidad del Gobierno」（出題範囲で見る：政府の任命、解任事由と責任）へのリンク、「Guardar」（保存）と「Reportar error」（誤りを報告）のボタンがある" },
        shots: { desktop: "/projects/misopos/desktop/5.webp", mobile: "/projects/misopos/mobile/5.webp" },
        body: {
          es: "Kimox Studio diseñó y programó una ficha pública por oposición, con su convocatoria, su temario, sus exámenes de convocatorias anteriores con plantillas de respuestas y sus noticias. En la app se practica por temas o se hace un simulacro con reloj, puntuado con la regla de esa oposición. Al corregir, cada pregunta explica su respuesta y enlaza con el apartado del temario, y las falladas se repasan en el modo refuerzo.",
          en: "Kimox Studio designed and built a public page for each oposición, with its call, syllabus, past official exams with answer keys, and news. In the app you practise by topic or sit a timed mock exam scored with that oposición's own rule. When you review your answers, each question explains the correct one and links to its section of the syllabus, and the questions you missed can be practised again in a reinforcement mode.",
          ja: "Kimox Studioは、試験ごとの公開ページを設計して開発し、公募要項、出題範囲、過去の本試験と解答表、最新情報を載せました。アプリでは、テーマ別に練習するか、時間制限つきの模擬試験を受けます。模擬試験は、その試験の採点ルールで採点されます。答え合わせでは、どの問題にも正解の理由の解説がつき、出題範囲の該当箇所へ移れます。間違えた問題は「復習モード」で解き直せます。",
        },
      },
      {
        title: { es: "Lo entregado", en: "What we delivered", ja: "制作内容" },
        alt: { es: "«Rendimiento por tema», con el enlace «Ver todos». Siete temas, cada uno con «1 práctica», su porcentaje y una etiqueta de nivel: el Tema 1, «La Constitución Española de 1978», con 100 % y «Experto»; los temas 4 (95 %), 3 (85 %) y 7 (85 %), también «Experto»; el Tema 2, «La Jefatura del Estado», con 83 % y «Avanzado»; el Tema 6, «El Gobierno Abierto», con 60 % e «Intermedio»; y el Tema 5, «El Gobierno y la Administración», con 0 % y «Novato»", en: "“Rendimiento por tema” (performance by topic), with the link “Ver todos” (see all). Seven topics, each with “1 práctica” (1 practice), its percentage and a level tag: “Tema 1. La Constitución Española de 1978” at 100 % and “Experto” (expert); topics 4 (95 %), 3 (85 %) and 7 (85 %), also “Experto”; “Tema 2. La Jefatura del Estado” at 83 % and “Avanzado” (advanced); “Tema 6. El Gobierno Abierto” at 60 % and “Intermedio” (intermediate); and “Tema 5. El Gobierno y la Administración” at 0 % and “Novato” (beginner)", ja: "「Rendimiento por tema」（テーマ別の成績）と「Ver todos」（すべて見る）のリンク。7つのテーマそれぞれに「1 práctica」（練習1回）、正答率、レベルのタグが付いている。「Tema 1. La Constitución Española de 1978」は100 %で「Experto」（上級者）、テーマ4（95 %）、3（85 %）、7（85 %）も「Experto」。「Tema 2. La Jefatura del Estado」は83 %で「Avanzado」（上級）、「Tema 6. El Gobierno Abierto」は60 %で「Intermedio」（中級）、「Tema 5. El Gobierno y la Administración」は0 %で「Novato」（初心者）" },
        shots: { desktop: "/projects/misopos/desktop/6.webp", mobile: "/projects/misopos/mobile/6.webp" },
        body: {
          es: "A 16 de diciembre de 2026, MisOpos tiene 17 oposiciones, casi 600 temas y más de 32.000 preguntas, de la Administración del Estado a la Guardia Civil, y cada oposición tiene su ficha pública. Hay práctica por temas, simulacros con reloj, modo refuerzo con las falladas, justificación de cada respuesta y un nivel por tema, de Novato a Experto. Las Novedades enlazan a la fuente oficial. Se usa en la web, en iOS y en Android.",
          en: "As of 16 December 2026, MisOpos has 17 oposiciones, nearly 600 topics and more than 32,000 questions, from the State administration to the Guardia Civil, and each oposición has its own public page. It has practice by topic, timed mock exams, a reinforcement mode for missed questions, a justification for every answer, and a level for each topic, from “Novato” (beginner) to “Experto” (expert). “Novedades” (news) link to the official source. It works on the web, on iOS and on Android.",
          ja: "2026年12月16日時点で、MisOposには17のオポシシオン、600に近い数のテーマ、32,000問を超える問題があり、国の行政機関から治安警備隊（Guardia Civil）まで、試験ごとに公開ページがあります。テーマ別の練習、時間制限つきの模擬試験、間違えた問題の復習モード、すべての答えの解説、そしてテーマごとに「Novato」（初心者）から「Experto」（上級者）までのレベルがあります。「Novedades」（最新情報）は公式の情報源にリンクしています。ウェブ、iOS、Androidで使えます。",
        },
      },
    ],
    screenshots: [],
    hero: { src: "/projects/misopos/hero.webp", width: 2000, height: 610, position: "50% 50%", wide: "/projects/misopos/hero-3840.webp" },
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
