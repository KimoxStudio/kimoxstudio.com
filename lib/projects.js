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
      es: "Pokexia reconoce cartas Pokémon con la cámara del móvil, en español, inglés, japonés y muchos otros idiomas, y enseña el precio de cada una según la guía de Cardmarket, en euros. Kimox Studio diseñó y programó la app, que funciona en la web, en iPhone, en iPad y en Android.",
      en: "Pokexia recognises Pokémon cards with your phone camera, in Spanish, English, Japanese and many other languages, and shows each one's price in euros from Cardmarket's price guide. Kimox Studio designed and built the app, which runs on the web, iPhone, iPad and Android.",
      ja: "Pokexiaは、スマートフォンのカメラでスペイン語、英語、日本語など多くの言語のポケモンカードを認識し、Cardmarketの価格ガイドに基づく価格を1枚ごとにユーロで表示するアプリです。Kimox Studioがデザインと開発を手がけ、ウェブ、iPhone、iPad、Androidで使えます。",
    },
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Capacitor"],
    sections: [
      {
        title: { es: "Reto", en: "Challenge", ja: "課題" },
        alt: { es: "Ficha de Bulbasaur con el selector de idioma de la carta abierto: español, inglés, francés, alemán, italiano, portugués, japonés, chino tradicional, tailandés e indonesio", en: "Bulbasaur card page with the card language menu open: Spanish, English, French, German, Italian, Portuguese, Japanese, Traditional Chinese, Thai and Indonesian", ja: "Bulbasaurのカードページ。カードの言語メニューを開いた状態で、スペイン語、英語、フランス語、ドイツ語、イタリア語、ポルトガル語、日本語、繁体字中国語、タイ語、インドネシア語が並ぶ" },
        shots: { desktop: "/projects/pokexia/desktop/4.webp", mobile: "/projects/pokexia/mobile/4.webp" },
        pricesInShot: true,
        body: {
          es: "La misma carta Pokémon se imprime en muchos idiomas, del español al japonés. Quien colecciona necesita saber qué carta tiene en la mano, en qué idioma está y cuánto vale según Cardmarket, y poder hacerlo apuntando con la cámara, sin buscarla a mano.",
          en: "The same Pokémon card is printed in many languages, from Spanish to Japanese. Collectors need to know which card they are holding, which language it is in and what it is worth according to Cardmarket, and to find out by pointing a camera, without searching by hand.",
          ja: "同じポケモンカードが、スペイン語から日本語まで多くの言語で印刷されています。コレクターは、手元のカードが何というカードで、何語のもので、Cardmarketでいくらなのかを、手で探さずにカメラを向けるだけで知りたいと考えています。",
        },
      },
      {
        title: { es: "Solución", en: "Solution", ja: "解決策" },
        alt: { es: "Ficha de Pikachu: precio de Cardmarket con su cambio en los últimos 7 días, los botones de lista de deseos y de alerta de precio, y los precios de tendencia, media a 30 días y reverse holo", en: "Pikachu card page: the Cardmarket price with its change over the last 7 days, the wishlist and price alert buttons, and the trend, 30-day average and reverse holo prices", ja: "Pikachuのカードページ。Cardmarketの価格と過去7日間の変動、ウィッシュリストと価格アラートのボタン、トレンド、30日平均、リバースホロの価格" },
        shots: { desktop: "/projects/pokexia/desktop/5.webp", mobile: "/projects/pokexia/mobile/5.webp" },
        pricesInShot: true,
        body: {
          es: "Kimox Studio diseñó un escáner que reconoce la carta con la cámara, de una en una o un montón entero, y la lleva a su ficha, donde se puede cambiar el idioma de la carta. La ficha enseña el precio de la guía pública de Cardmarket, en euros, y cuánto ha cambiado en 7 días. Desde ahí se añade a la lista de deseos o se fija una alerta con la campana, y cuando la carta llega a ese precio, la app avisa en el móvil. Las apps de iPhone, iPad y Android muestran la misma web que el navegador, así que cada mejora llega a todos los dispositivos a la vez.",
          en: "Kimox Studio designed a scanner that recognises a card with the camera, one at a time or a whole pile, and takes you to its page, where you can switch the card's language. The page shows the price from Cardmarket's public price guide, in euros, and how much it has changed over 7 days. From there you add the card to your wishlist or set an alert with the bell, and when the card reaches that price, the app notifies you on your phone. The iPhone, iPad and Android apps show the same website as the browser, so every improvement reaches every device at once.",
          ja: "Kimox Studioは、カメラでカードを認識するスキャナーを設計しました。1枚ずつでも、重ねたカードをまとめてでも読み取れ、読み取ったカードのページでは、カードの言語を切り替えられます。ページには、Cardmarketの公開価格ガイドの価格（ユーロ）と、7日間の変動が表示されます。そこからウィッシュリストに追加したり、ベルで価格アラートを設定したりでき、カードがその価格になると、アプリがスマートフォンに通知します。iPhone、iPad、Androidのアプリはブラウザと同じウェブサイトを表示するので、改善はすべての端末に同時に届きます。",
        },
      },
      {
        title: { es: "Lo entregado", en: "What we delivered", ja: "制作内容" },
        alt: { es: "Página del set Chispas Fulgurantes: cuadrícula de cartas con su nombre, su precio y, cuando cambia, una flecha de subida o bajada", en: "The “Chispas Fulgurantes” (Surging Sparks) set page: a grid of cards with each card's name, its price and, when it changes, an up or down arrow", ja: "セット「Chispas Fulgurantes」（スペイン語版Surging Sparks）のページ。各カードの名前、価格、価格が動いたときの上下の矢印を並べたカード一覧" },
        shots: { desktop: "/projects/pokexia/desktop/6.webp", mobile: "/projects/pokexia/mobile/6.webp" },
        pricesInShot: true,
        body: {
          es: "Cada set tiene su página con todas sus cartas, su precio y una flecha cuando sube o baja, y cada carta tiene su ficha con el gráfico de su historial. El escáner tiene un modo para una carta y otro para varias: deslizas a la derecha para guardarla en tu colección y a la izquierda para revisarla después. La colección suma su valor total y enseña cómo ha cambiado, y la Pokédex marca qué Pokémon te faltan y en qué cartas aparecen. Hay buscador, lista de deseos, alertas de precio y exportación de la colección a un archivo CSV. Funciona en la web, en iPhone, en iPad y en Android, y se puede usar en español, inglés, japonés y otros idiomas.",
          en: "Each set has its own page with all its cards, their prices and an arrow when one goes up or down, and each card has a page with a chart of its price history. The scanner has one mode for a single card and another for several: swipe right to save a card to your collection and left to review it later. The collection adds up its total value and shows how it has changed, and the Pokédex marks which Pokémon you are missing and on which cards they appear. There is also a search bar, a wishlist, price alerts and an export of the collection to a CSV file. It runs on the web, iPhone, iPad and Android, and can be used in Spanish, English, Japanese and other languages.",
          ja: "セットごとに、全カードとその価格、価格が上がったか下がったかを示す矢印を載せたページがあり、カードごとに価格推移のグラフがあるページもあります。スキャナーには1枚ずつ読み取るモードと複数枚をまとめて読み取るモードがあり、右にスワイプするとコレクションに保存、左にスワイプすると後で確認できます。コレクションは合計の価値とその変化を表示し、ポケモン図鑑は、まだ持っていないポケモンと、そのポケモンが載っているカードを示します。検索、ウィッシュリスト、価格アラート、コレクションのCSV書き出しも備えています。ウェブ、iPhone、iPad、Androidで使え、日本語、スペイン語、英語などの言語で利用できます。",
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
          es: "Mymedesp necesitaba una sola app para guardar una receta, ponerla en el menú de la semana y sacar de ahí la lista de la compra. Tenía que servir igual una receta de un vídeo, de una web o dictada en voz alta.",
          en: "Mymedesp needed a single app to save a recipe, put it in the week's menu and get the shopping list from there. It had to work the same for a recipe from a video, from a website or dictated out loud.",
          ja: "Mymedespに必要だったのは、レシピを保存し、1週間の献立に入れ、そこから買い物リストを作れる、1つのアプリでした。動画のレシピでも、ウェブサイトのレシピでも、声で伝えたレシピでも、同じように使える必要がありました。",
        },
      },
      {
        title: { es: "Solución", en: "Solution", ja: "解決策" },
        alt: { es: "Las ventajas de importar recetas (desde TikTok, Instagram, Facebook o cualquier web, con sus ingredientes, pasos y tiempos, para compartirlas y verlas en cualquier dispositivo), el botón «Probar ahora» y el listado «Mis recetas» de la app", en: "The benefits of importing recipes (from TikTok, Instagram, Facebook or any website, with their ingredients, steps and times, to share them and see them on any device), the “Probar ahora” (try now) button and the app's “Mis recetas” (my recipes) list", ja: "レシピ取り込みの利点（TikTok、Instagram、Facebook、任意のサイトから、材料・手順・時間ごと保存でき、共有でき、どの端末でも見られる）、「Probar ahora」（今すぐ試す）ボタン、アプリの「Mis recetas」（マイレシピ）一覧" },
        shots: { desktop: "/projects/mymedesp/desktop/3.webp", mobile: "/projects/mymedesp/mobile/3.webp" },
        body: {
          es: "Kimox Studio construyó la importación: pegas el enlace de una receta de TikTok, Instagram, Facebook o una web, y la app guarda sus ingredientes, sus pasos y sus tiempos. Si es un vídeo, transcribe el audio, y también puedes dictar una receta en voz alta. La importación se hace en segundo plano, así que puedes seguir usando la app hasta que termine.",
          en: "Kimox Studio built the import: you paste the link to a recipe from TikTok, Instagram, Facebook or a website, and the app saves its ingredients, steps and times. If it is a video, the app transcribes the audio, and you can also dictate a recipe out loud. The import runs in the background, so you can keep using the app until it finishes.",
          ja: "Kimox Studioは、レシピの取り込み機能を作りました。TikTok、Instagram、Facebook、ウェブサイトのレシピのリンクを貼ると、アプリが材料、手順、時間を保存します。動画の場合は音声を文字に起こし、レシピを声で読み上げて登録することもできます。取り込みはバックグラウンドで進むので、終わるまでの間もアプリを使い続けられます。",
        },
      },
      {
        title: { es: "Lo entregado", en: "What we delivered", ja: "制作内容" },
        alt: { es: "El menú del día en la app: la fecha, las calorías de hoy, el botón «Sugerir menú para toda la semana» y el desayuno con su receta, junto al botón «Empieza a planificar»", en: "The day's menu in the app: the date, today's calories, the “Sugerir menú para toda la semana” (suggest a menu for the whole week) button and breakfast with its recipe, next to the “Empieza a planificar” (start planning) button", ja: "アプリの1日の献立。日付、今日のカロリー、「Sugerir menú para toda la semana」（1週間分の献立を提案）ボタン、レシピのついた朝食、そして「Empieza a planificar」（計画を始める）ボタン" },
        shots: { desktop: "/projects/mymedesp/desktop/4.webp", mobile: "/projects/mymedesp/mobile/4.webp" },
        body: {
          es: "Mymedesp tiene una web de presentación en mymedesp.com y la app en app.mymedesp.com, a la que se entra con correo o con una cuenta de Google. En «Mis recetas» se busca por nombre, descripción o ingrediente y se filtra, y cada receta se comparte con un enlace y muestra su nutrición por ración. Las recetas pasan al calendario, donde el menú se arma por días, se comparte con otras personas por invitación y se puede pedir una sugerencia para toda la semana. Una semana se guarda como plantilla de siete días para aplicarla otra vez cuando quieras. La lista de la compra sale del menú, ajusta las cantidades a las personas y enseña de qué recetas viene cada ingrediente. Todo funciona en móvil, tableta y ordenador.",
          en: "Mymedesp has a presentation website at mymedesp.com and the app at app.mymedesp.com, which you sign in to with an email or a Google account. In “Mis recetas” (my recipes) you search by name, description or ingredient and filter, and each recipe can be shared with a link and shows its nutrition per serving. Recipes go into the calendar, where the menu is built day by day, shared with other people by invitation, and a suggestion for the whole week can be requested. A week can be saved as a seven-day template and applied again whenever you want. The shopping list comes from the menu, adjusts quantities to the number of people and shows which recipes each ingredient is for. Everything works on phone, tablet and computer.",
          ja: "Mymedespには、mymedesp.comの紹介サイトと、app.mymedesp.comのアプリがあり、アプリにはメールアドレスかGoogleアカウントでログインします。「Mis recetas」（マイレシピ）では、名前、説明、材料でレシピを検索して絞り込めます。各レシピはリンクで共有でき、1人前あたりの栄養も表示されます。レシピはカレンダーに入れて、日ごとに献立を組み立てられ、招待した相手と共有できるほか、1週間分の献立の提案も頼めます。1週間は7日間のテンプレートとして保存でき、好きなときにもう一度適用できます。買い物リストは献立から作られ、人数に合わせて分量が調整され、各材料がどのレシピのためのものかも表示されます。スマートフォン、タブレット、パソコンのどれでも使えます。",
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
      es: "RachaFit es un diario de entreno que se rellena con una frase o con una foto de la máquina, y que convierte la constancia en una racha de días y en rangos de bronce a diamante para compararte con tus amigos. Kimox Studio diseñó y programó la app, que funciona en la web, en iPhone y en Android.",
      en: "RachaFit is a training journal you fill in with a sentence or a photo of the gym machine, and it turns consistency into a daily streak and ranks from bronze to diamond that you can compare with your friends. Kimox Studio designed and built the app, which works on the web, on iPhone and on Android.",
      ja: "RachaFitは、一文や器具の写真で記録できるトレーニング日記で、続けた日数の連続記録と、ブロンズからダイヤモンドまでのランクで友達と比べられます。アプリはKimox Studioがデザインと開発を手がけ、ウェブ、iPhone、Androidで使えます。",
    },
    tags: ["Next.js", "React", "TypeScript", "Capacitor"],
    sections: [
      {
        title: { es: "Reto", en: "Challenge", ja: "課題" },
        alt: { es: "Diario de RachaFit: el entrenamiento del martes con las series, los kilos y las repeticiones de cada ejercicio, una caminata y la nota escrita con palabras", en: "RachaFit journal: Tuesday's workout with the sets, kilos and reps of each exercise, a walk and the note written in plain words", ja: "RachaFitの日記画面。火曜日のトレーニングの各種目のセット・重量・回数と、ウォーキング、言葉で書いたメモ" },
        shots: { desktop: "/projects/rachafit/desktop/4.webp", mobile: "/projects/rachafit/mobile/4.webp" },
        body: {
          es: "RachaFit necesitaba un diario de entreno que se rellenara en segundos, entre serie y serie, y que sirviera igual para el gimnasio que para salir a caminar o a correr. Cada sesión tenía que quedar ordenada en series, kilos y repeticiones, con la nota tal como se escribió. Y la app tenía que dar ganas de volver mañana: ver el progreso, cuidar la racha y medirse con los amigos.",
          en: "RachaFit needed a training journal that could be filled in within seconds, between sets, and that worked just as well for the gym as for going out for a walk or a run. Each session had to end up organised as sets, kilos and reps, with the note exactly as it was written. And the app had to make people want to come back tomorrow: seeing their progress, keeping their streak going and measuring themselves against friends.",
          ja: "RachaFitに必要だったのは、セットの合間の数秒で記入でき、ジムでもウォーキングやランニングでも同じように使えるトレーニング日記でした。各セッションがセット数・重量・回数として整理され、メモは書いたままの形で残ることも欠かせませんでした。そして、明日もまた開きたくなること。進捗が見え、連続記録を守れ、友達と比べられるアプリであることです。",
        },
      },
      {
        title: { es: "Solución", en: "Solution", ja: "解決策" },
        alt: { es: "RachaFit: cuadro «¿Qué entrenaste?» con el entrenamiento escrito en una frase y opciones de cámara, galería y voz", en: "RachaFit: the “¿Qué entrenaste?” (what did you train?) sheet with a workout written in one sentence and camera, gallery and voice options", ja: "RachaFit。「¿Qué entrenaste?」（何をトレーニングした？）シートに一文で書いたトレーニングと、カメラ・ギャラリー・音声の選択肢" },
        shots: { desktop: "/projects/rachafit/desktop/5.webp", mobile: "/projects/rachafit/mobile/5.webp" },
        body: {
          es: "Kimox Studio montó el registro alrededor de una frase. Escribes la sesión como la contarías, la dictas o haces una foto de la máquina, y la app la guarda en series, kilos y repeticiones y conserva tu nota tal cual. Quien prefiere apuntar a mano tiene un editor pensado para el gimnasio, donde repetir la última serie es un toque. Si se va la cobertura, el registro espera en el móvil y se envía cuando vuelve.",
          en: "Kimox Studio built the logging around a single sentence. You write the session the way you'd tell it, dictate it or take a photo of the machine, and the app saves it as sets, kilos and reps and keeps your note exactly as written. Anyone who prefers to log by hand has an editor made for the gym, where repeating the last set takes one tap. If the signal drops, the entry waits on the phone and is sent when the connection returns.",
          ja: "Kimox Studioは、記録を一文を中心に組み立てました。トレーニングを話すように書くか、声で入力するか、器具の写真を撮ると、アプリがセット数・重量・回数として保存し、メモは書いたままの形で残します。手で記録したい人には、ジム向けに作った入力画面があり、直前のセットをワンタップで繰り返せます。電波が切れても、記録はスマートフォンの中で待機し、つながったときに送信されます。",
        },
      },
      {
        title: { es: "Lo entregado", en: "What we delivered", ja: "制作内容" },
        alt: { es: "Pantalla «Clasificación» de RachaFit: ranking de fuerza entre amigos, por fuerza relativa al peso, con rangos como Oro, Platino y Diamante", en: "RachaFit “Clasificación” (ranking) screen: the strength ranking among friends, by strength relative to bodyweight, with ranks such as “Oro” (gold), “Platino” (platinum) and “Diamante” (diamond)", ja: "RachaFitの「Clasificación」（ランキング）画面。体重比の筋力による友人間ランキングと、「Oro」（ゴールド）、「Platino」（プラチナ）、「Diamante」（ダイヤモンド）などのランク" },
        shots: { desktop: "/projects/rachafit/desktop/6.webp", mobile: "/projects/rachafit/mobile/6.webp" },
        body: {
          es: "El diario muestra cada sesión por días, con las series de cada ejercicio, las caminatas y las carreras, y tiene gráficas de peso, ritmo, récords y calorías. En el entreno en vivo sumas series a un toque y el temporizador de descanso avisa aunque se apague la pantalla; para correr, la app graba la ruta con GPS y, al compartirla, muestra solo su silueta, sin mapa, para no revelar dónde vives. Cada músculo tiene su rango, de bronce a diamante, y los amigos se añaden con un #tag para verse en la clasificación, que compara la fuerza relativa al peso y no muestra nunca los kilos de cada uno, para que la comparación sea justa. Hay también logros, metas de cardio y rutinas que se comparten con un enlace, y un asistente que propone la sesión de hoy. Funciona en la web, con una prueba sin registro, y en iPhone y Android.",
          en: "The journal shows each session by day, with the sets of each exercise, walks and runs, and it has charts for weight, pace, records and calories. In a live workout you add sets with one tap and the rest timer alerts you even when the screen is off; for runs, the app records the route by GPS and, when you share it, shows only its outline, with no map, so it doesn't reveal where you live. Each muscle has its rank, from bronze to diamond, and you add friends with a #tag to see each other in the ranking, which compares strength relative to bodyweight and never shows anyone's kilos, so the comparison is fair. There are also achievements, cardio goals and routines you can share with a link, and an assistant that suggests today's session. It works on the web, with a trial that needs no sign-up, and on iPhone and Android.",
          ja: "日記では、セッションが日ごとに並び、各種目のセット、ウォーキング、ランニングを確認できます。重量、ペース、自己ベスト、カロリーのグラフもあります。ライブトレーニングではワンタップでセットを追加でき、画面を消していても休憩タイマーが知らせてくれます。ランニングはGPSでルートを記録し、共有するときは地図なしのシルエットだけを表示するので、住んでいる場所は伝わりません。筋肉ごとにブロンズからダイヤモンドまでのランクがあり、友達は「#tag」で追加してランキングで比べられます。ランキングは体重に対する筋力で比べ、各自の重量は表示されないので、公平に比べられます。ほかに、実績、有酸素運動の目標、リンクで共有できるルーティン、今日のメニューを提案するアシスタントもあります。ウェブでは登録なしで試せ、iPhoneとAndroidでも使えます。",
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
      es: "MisOpos es una app para preparar oposiciones en la que cada examen se practica con sus reglas: simulacros con reloj y con la puntuación de cada oposición, y novedades con enlace a la fuente oficial. Kimox Studio la diseñó y la programó, y se usa en la web, en App Store y en Google Play.",
      en: "MisOpos is an app for preparing for oposiciones, Spain's public-sector job exams, where each exam is practised under its own rules: timed mock exams scored with each oposición's own scoring rules, and news items that link to the official source. Kimox Studio designed and built it, and it is available on the web, the App Store and Google Play.",
      ja: "MisOposは、スペインの公務員採用試験「オポシシオン」の対策アプリで、試験ごとの採点ルールに沿った時間制限つきの模擬試験と、公式の情報源へのリンクがついた最新情報があります。Kimox Studioがデザインと開発を手がけ、ウェブ、App Store、Google Playで利用できます。",
    },
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Capacitor"],
    sections: [
      {
        title: { es: "Reto", en: "Challenge", ja: "課題" },
        alt: { es: "Ficha de la oposición Administrativo (AGE) en MisOpos, con las etiquetas «Oposición», «Estado», «Administración General del Estado» y «Grupo C1», la descripción de la convocatoria y del examen, y cuántos «Temas», «Preguntas», «Simulacros» y «Tests oficiales» tiene", en: "The MisOpos page for the Administrativo (AGE) exam, with the tags “Oposición” (exam), “Estado” (State), “Administración General del Estado” (General State Administration) and “Grupo C1” (Group C1), a description of the call and the exam, and how many “Temas” (topics), “Preguntas” (questions), “Simulacros” (mock exams) and “Tests oficiales” (official tests) it has", ja: "MisOposのAdministrativo（AGE）の試験ページ。「Oposición」（試験）、「Estado」（国）、「Administración General del Estado」（国家行政）、「Grupo C1」（グループC1）のタグ、公募要項と試験の説明、そして「Temas」（テーマ）、「Preguntas」（問題）、「Simulacros」（模擬試験）、「Tests oficiales」（公式テスト）の数が並ぶ" },
        shots: { desktop: "/projects/misopos/desktop/4.webp", mobile: "/projects/misopos/mobile/4.webp" },
        body: {
          es: "Cada oposición tiene su convocatoria, su temario y su manera de puntuar, y quien se prepara quiere conocerlas antes de abrir el primer tema. Después necesita practicar a diario, por temas y con exámenes completos, y saber cómo va. MisOpos tenía que reunir todo eso en un mismo sitio, para cada oposición.",
          en: "Each oposición has its own call, its own syllabus and its own way of scoring, and anyone preparing one wants to know them before opening the first topic. After that they need to practise every day, by topic and with full exams, and to see how they are doing. MisOpos had to bring all of that together in one place, for every oposición.",
          ja: "オポシシオンは、試験ごとに公募要項、出題範囲、採点方法が違い、受験生は最初のテーマを開く前にそれらを知りたいものです。そのあとは毎日、テーマ別にも本番形式でも練習し、自分の現状も確かめたいはずです。MisOposには、それをどの試験でも1か所にまとめる役割がありました。",
        },
      },
      {
        title: { es: "Solución", en: "Solution", ja: "解決策" },
        alt: { es: "Temario de Administrativo (AGE): cuántos temas incluye, el aviso «Todos los temas accesibles tras suscripción» y la lista de temas desde «Tema 1. La Constitución Española de 1978», cada uno con «Disponible con la suscripción» y un candado", en: "Administrativo (AGE) syllabus: how many topics it includes, the “Todos los temas accesibles tras suscripción” (all topics available after subscribing) label and the topic list from “Tema 1. La Constitución Española de 1978” (Topic 1: the Spanish Constitution of 1978), each marked “Disponible con la suscripción” (available with the subscription) and with a padlock", ja: "Administrativo（AGE）の出題範囲。収録テーマ数、「Todos los temas accesibles tras suscripción」（購読するとすべてのテーマを利用可能）の表示、「Tema 1. La Constitución Española de 1978」（第1テーマ：1978年スペイン憲法）から続くテーマ一覧。各テーマに「Disponible con la suscripción」（購読で利用可能）と鍵アイコンつき" },
        shots: { desktop: "/projects/misopos/desktop/5.webp", mobile: "/projects/misopos/mobile/5.webp" },
        body: {
          es: "Kimox Studio diseñó una ficha por oposición, con la convocatoria, las reglas de puntuación del examen y el temario tema a tema. Las preguntas van agrupadas por esos temas, así que se puede practicar un tema suelto o hacer un simulacro con reloj, corregido con la regla de esa oposición. Al corregir, cada pregunta explica por qué la respuesta correcta lo es. El modo refuerzo reúne solo las preguntas falladas o dejadas en blanco para volver a ellas.",
          en: "Kimox Studio designed one page per oposición, with the call, the exam's scoring rules and the syllabus topic by topic. The questions are grouped by those topics, so you can practise a single topic or sit a timed mock exam, marked with that oposición's own rule. When an exam is marked, each question explains why the correct answer is correct. Reinforcement mode gathers only the questions you got wrong or left blank, so you can go back to them.",
          ja: "Kimox Studioは、試験ごとに専用のページを設計し、公募要項、採点ルール、出題範囲をテーマ単位で載せました。問題はそのテーマごとにまとまっているので、1つのテーマだけを練習することも、時間制限つきの模擬試験を受けることもできます。模擬試験は、その試験の採点ルールで採点されます。答え合わせでは、すべての問題に正解の理由の解説がつきます。復習モードでは、間違えた問題と未回答の問題だけが出題されます。",
        },
      },
      {
        title: { es: "Lo entregado", en: "What we delivered", ja: "制作内容" },
        alt: { es: "Novedades de oposiciones: una noticia de lista de aprobados de Cabos y Guardias (Guardia Civil) con su resumen y el enlace a la resolución del BOE", en: "Oposiciones news: a “Lista de aprobados” (list of approved candidates) item for Cabos y Guardias (Guardia Civil exam) with its summary and the link to the resolution in the BOE (Spain's official gazette)", ja: "オポシシオンの最新情報。Cabos y Guardias（治安警備隊の試験）の合格者リストに関するお知らせで、要約とBOE（官報）の決議へのリンクつき" },
        shots: { desktop: "/projects/misopos/desktop/6.webp", mobile: "/projects/misopos/mobile/6.webp" },
        body: {
          es: "MisOpos tiene un catálogo de oposiciones de varias administraciones, de la Administración del Estado a la Guardia Civil o la Policía Nacional, y una ficha por cada una. Se entra con Google, con Apple o con un código que llega al correo, y antes de suscribirse se puede probar un test de muestra gratis. Dentro hay práctica por temas, simulacros con reloj, modo refuerzo y, en las oposiciones que lo incluyen, el temario. Las métricas enseñan la nota media, el rendimiento por tema y la evolución, y hay una racha con insignias y recordatorios de estudio. Novedades, que se lee sin cuenta, reúne convocatorias, plazos, fechas de examen, plantillas de respuestas, listas de aprobados y cambios de normativa, cada uno con el enlace a la fuente oficial. Todo está en español, en la web, en App Store (iPhone y iPad) y en Google Play.",
          en: "MisOpos has a catalogue of oposiciones from several administrations, from the State administration to the Guardia Civil or the Policía Nacional, with a page for each one. You sign in with Google, with Apple or with a code sent to your email, and before subscribing you can try a free sample test. Inside there is practice by topic, timed mock exams, reinforcement mode and, for the oposiciones that include it, the syllabus. The metrics show your average score, your performance by topic and your progress, and there is a streak with badges and study reminders. “Novedades” (news), which can be read without an account, gathers calls, deadlines, exam dates, answer keys, lists of approved candidates and regulation changes, each with a link to the official source. Everything is in Spanish, on the web, on the App Store (iPhone and iPad) and on Google Play.",
          ja: "MisOposには、国の行政機関から治安警備隊（Guardia Civil）や国家警察（Policía Nacional）まで、複数の機関のオポシシオンを集めたカタログがあり、試験ごとにページがあります。ログインはGoogle、Apple、またはメールで届くコードででき、購読の前に無料のサンプルテストを試せます。中には、テーマ別の練習、時間制限つきの模擬試験、復習モード、そして出題範囲を含む試験では出題範囲の閲覧があります。指標では平均点、テーマごとの成績、成績の推移を確認でき、連続記録とバッジ、学習のリマインダーもあります。「Novedades」（最新情報）は、アカウントなしで読めて、公募、期限、試験日、正答表、合格者リスト、規則の変更がまとまり、どれにも公式の情報源へのリンクがあります。表示はスペイン語で、ウェブ、App Store（iPhoneとiPad）、Google Playで使えます。",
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
