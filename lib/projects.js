// Single source of truth for the studio's delivered projects: the home
// project list and the /projects/<slug> detail pages both read from here.
// Mirrors lib/posts.js (getAll* / get*(slug)), but the data is inline.

// Story sections: 3 per project (challenge, solution, what we delivered), in screenshot order (desktop, tablet, mobile). `alt` describes the screenshot.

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
      es: "Web de una cafetería del barrio de Schamann con repostería marroquí: carta online, galería del local, catering y reseñas de Google integradas. Dulces hechos a mano cada mañana.",
      en: "Website for a Schamann café with Moroccan pastries: online menu, venue gallery, catering and Google reviews built in. Sweets made by hand every morning.",
      ja: "シャマン地区にある、モロッコ菓子のカフェ＆ベーカリーのサイト。オンラインメニュー、店内ギャラリー、ケータリング、Googleのレビューを統合。毎朝手作りのスイーツを紹介します。",
    },
    tags: ["Next.js", "SEO", "Carta online", "Reseñas"],
    sections: [
      {
        title: { es: "Reto", en: "Challenge", ja: "課題" },
        alt: { es: "Página de la carta: categorías de platos y un especial de desayuno marroquí a 5,95 €", en: "Menu page: dish categories and a Moroccan breakfast special at 5.95 €", ja: "メニューページ。料理カテゴリと、5.95€のモロッコ風朝食スペシャル" },
        body: {
          es: "Una cafetería y repostería del barrio de Schamann, en Las Palmas de Gran Canaria, quería enseñar su carta con precios, su local y su catering, en español y en inglés.",
          en: "A café and bakery in the Schamann neighborhood of Las Palmas de Gran Canaria wanted to show its menu with prices, its space and its catering, in Spanish and English.",
          ja: "ラス・パルマス・デ・グラン・カナリアのシャマン地区にあるカフェ＆ベーカリーは、価格付きのメニュー、店内、ケータリングをスペイン語と英語で見せたいと考えていました。",
        },
      },
      {
        title: { es: "Solución", en: "Solution", ja: "解決策" },
        alt: { es: "Bonita Vida en tablet: puerta marroquí y botones «Ver la carta» y «Cómo llegar»", en: "Bonita Vida on tablet: a Moroccan door and “Ver la carta” and “Cómo llegar” buttons", ja: "タブレット版Bonita Vida。モロッコ風の扉と「Ver la carta」「Cómo llegar」ボタン" },
        body: {
          es: "Carta con precios, galería, catering, contacto y páginas sobre la historia del local y sobre su repostería, en español y en inglés. Las reseñas llegan directamente de Google, se guardan un día y se ocultan si Google no responde. El mapa de contacto solo carga cuando el visitante lo acepta.",
          en: "Menu with prices, gallery, catering, contact, and pages on the venue's story and on its bakery, in Spanish and English. Reviews come directly from Google, are kept for a day and are hidden if Google fails to respond. The contact map loads only when the visitor accepts it.",
          ja: "価格付きのメニュー、ギャラリー、ケータリング、お問い合わせ、店の歴史とベーカリーのページを、スペイン語と英語で用意しました。レビューはGoogleから直接取得して1日保存し、Googleが応答しない場合は非表示にします。問い合わせ用の地図は、訪問者が同意したときだけ読み込まれます。",
        },
      },
      {
        title: { es: "Lo entregado", en: "What we delivered", ja: "制作内容" },
        alt: { es: "Bonita Vida en móvil: puerta marroquí y botones «Ver la carta» y «Cómo llegar»", en: "Bonita Vida on mobile: a Moroccan door and “Ver la carta” and “Cómo llegar” buttons", ja: "モバイル版Bonita Vida。モロッコ風の扉と「Ver la carta」「Cómo llegar」ボタン" },
        body: {
          es: "Sitio hecho con Next.js y preparado para buscadores: cada idioma tiene su propia dirección y Google puede entender que es una cafetería.",
          en: "A Next.js site prepared for search engines: each language has its own address and Google can tell it is a café.",
          ja: "Next.jsで作った検索エンジン対応のサイトで、言語ごとに専用のアドレスがあり、Googleがカフェだと理解できます。",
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
    responsive: {
      desktop: ["/projects/bonitavida/desktop/1.webp", "/projects/bonitavida/desktop/2.webp", "/projects/bonitavida/desktop/3.webp"],
      tablet: ["/projects/bonitavida/tablet/1.webp", "/projects/bonitavida/tablet/2.webp", "/projects/bonitavida/tablet/3.webp"],
      mobile: ["/projects/bonitavida/mobile/1.webp", "/projects/bonitavida/mobile/2.webp", "/projects/bonitavida/mobile/3.webp"],
    },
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
      es: "Escáner de cartas Pokémon: apuntas la cámara del móvil a una carta y la reconoce, en español, inglés, japonés y otros idiomas. Escanear es gratis y sin límite. Guarda tu colección con su valor en euros, según los precios de Cardmarket.",
      en: "Pokémon card scanner: point your phone camera at a card and it recognizes it, in Spanish, English, Japanese and other languages. Scanning is free and unlimited. Keeps your collection with its value in euros, based on Cardmarket prices.",
      ja: "ポケモンカードのスキャナーアプリ。スマホのカメラをカードに向けると、スペイン語、英語、日本語などの言語のカードを認識します。スキャンは無料で回数の制限もありません。コレクションを、Cardmarketの価格に基づくユーロの価値とともに管理できます。",
    },
    tags: ["iOS y Android", "Cámara", "Cardmarket", "RevenueCat"],
    sections: [
      {
        title: { es: "Reto", en: "Challenge", ja: "課題" },
        alt: { es: "Ficha de Charizard ex: precio de Cardmarket de 309,18 €, subida del 3,3 % en 7 días y gráfica del histórico de precios", en: "Charizard ex card page: Cardmarket price of 309.18 €, up 3.3 % in 7 days, and a price history chart", ja: "Charizard exのカードページ。Cardmarket価格309.18€、7日間で3.3%上昇、価格推移のグラフ" },
        body: {
          es: "Quien colecciona cartas Pokémon quiere saber qué carta tiene en la mano, cuánto vale y cómo cambia ese precio, sin pagar por escanear ni toparse con un límite. Las cartas vienen en muchos idiomas, y la app tenía que reconocerlas en muchos de ellos.",
          en: "Pokémon card collectors want to know what card they are holding, what it is worth and how that price moves, without paying to scan or hitting a limit. Cards come in many languages, and the app had to recognize them in many of them.",
          ja: "ポケモンカードのコレクターは、手元のカードが何なのか、いくらなのか、その価格がどう動くのかを知りたい。しかもスキャンに料金も回数の制限もかからないことが条件でした。カードは言語がさまざまで、アプリは多くの言語のカードを認識する必要がありました。",
        },
      },
      {
        title: { es: "Solución", en: "Solution", ja: "解決策" },
        alt: { es: "Pokexia en tablet: «App gratis para escanear tus cartas Pokémon y ver cuánto valen», con una carta Charizard ex y su precio", en: "Pokexia on tablet: “App gratis para escanear tus cartas Pokémon y ver cuánto valen”, with a Charizard ex card and its price", ja: "タブレット版Pokexia。「App gratis para escanear tus cartas Pokémon y ver cuánto valen」と、Charizard exのカードとその価格" },
        body: {
          es: "El reconocimiento se ejecuta en el propio móvil, así que escanear no cuesta nada por carta y sigue siendo gratis y sin límite. Cada carta tiene su ficha con el precio de Cardmarket, el cambio en 7 días y el histórico. Puedes crear alertas de precio (3 gratis, ilimitadas con Pro) y guardar en una lista de deseos las que te faltan.",
          en: "Recognition runs on the phone itself, so scanning costs nothing per card and stays free and unlimited. Each card has its own page with the Cardmarket price, the 7-day change and the price history. You can set price alerts (3 free, unlimited with Pro) and keep the cards you are missing on a wishlist.",
          ja: "カードの認識はスマホの中で行うため、スキャンはカード1枚ごとの費用がかからず、無料で回数の制限もありません。カードごとのページに、Cardmarket価格、7日間の変動、価格推移を表示します。価格アラート（無料で3件、Proなら無制限）を設定でき、足りないカードはウィッシュリストに保存できます。",
        },
      },
      {
        title: { es: "Lo entregado", en: "What we delivered", ja: "制作内容" },
        alt: { es: "Pokexia en móvil: titular «App gratis para escanear tus cartas Pokémon», botones Escanear e Iniciar sesión y una carta Charizard ex a 309,18 €", en: "Pokexia on mobile: headline “App gratis para escanear tus cartas Pokémon”, Escanear and Iniciar sesión buttons and a Charizard ex card at 309.18 €", ja: "モバイル版Pokexia。見出し「App gratis para escanear tus cartas Pokémon」、EscanearとIniciar sesiónのボタン、309.18€のCharizard exのカード" },
        body: {
          es: "Una app web y apps nativas en App Store y Google Play, con una sola base de código en Next.js y Capacitor. La suscripción Pro es la misma en la web y en las tiendas, con RevenueCat. Antes se llamaba Holovisor: se renombró a Pokexia y el dominio antiguo redirige al nuevo.",
          en: "A web app and native apps on the App Store and Google Play, from a single Next.js and Capacitor codebase. The Pro subscription is the same on the web and in the stores, through RevenueCat. It used to be called Holovisor: it was renamed Pokexia and the old domain redirects to the new one.",
          ja: "ウェブアプリと、App Store・Google Playのネイティブアプリを、Next.jsとCapacitorの1つのコードで作りました。Pro購読はRevenueCatにより、ウェブでもストアでも共通です。以前はHolovisorという名前でしたが、Pokexiaに改名し、旧ドメインは新しいドメインにリダイレクトしています。",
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
    responsive: {
      desktop: ["/projects/pokexia/desktop/1.webp", "/projects/pokexia/desktop/2.webp"],
      tablet: ["/projects/pokexia/tablet/1.webp", "/projects/pokexia/tablet/2.webp"],
      mobile: ["/projects/pokexia/mobile/1.webp", "/projects/pokexia/mobile/2.webp"],
    },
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
      es: "Plataforma de recetas y planificación de menús. Importa recetas desde redes sociales o desde un enlace, arma el menú semanal y genera la lista de la compra automáticamente.",
      en: "Recipe and meal-planning platform. Import recipes from social media or from a link, build your weekly menu, and get the shopping list generated automatically.",
      ja: "レシピと献立プランニングのプラットフォーム。SNSやリンクからレシピを取り込み、週間メニューを組み立てると、買い物リストが自動で生成されます。",
    },
    tags: ["React", "NestJS", "PostgreSQL", "Auth"],
    sections: [
      {
        title: { es: "Reto", en: "Challenge", ja: "課題" },
        alt: { es: "«Características» de mymedesp: lista de funciones y listado de recetas de la app", en: "mymedesp “Características” section: feature list and the app's recipe list", ja: "mymedespの「Características」セクション。機能一覧とアプリのレシピ一覧" },
        body: {
          es: "Las recetas viven repartidas entre webs y redes sociales, y pasarlas a un menú semanal y a una lista de la compra obliga a copiarlas a mano.",
          en: "Recipes live scattered across websites and social media, and turning them into a weekly menu and a shopping list means copying them by hand.",
          ja: "レシピはウェブサイトやSNSに散らばっていて、週間メニューや買い物リストにするには手で書き写す必要がありました。",
        },
      },
      {
        title: { es: "Solución", en: "Solution", ja: "解決策" },
        alt: { es: "mymedesp en tablet: «Guarda recetas de cualquier lugar en segundos» y botón «Empieza gratis»", en: "mymedesp on tablet: “Guarda recetas de cualquier lugar en segundos” and an “Empieza gratis” button", ja: "タブレット版mymedesp。「Guarda recetas de cualquier lugar en segundos」と「Empieza gratis」" },
        body: {
          es: "Las recetas se importan desde un enlace, desde redes sociales (Instagram, TikTok y Facebook, con el audio transcrito) o por voz, y se procesan en segundo plano. Una semana se puede guardar como plantilla de siete días y volver a aplicar en el calendario. La lista de la compra ajusta las cantidades según las raciones y las veces que aparece cada receta en el menú.",
          en: "Recipes are imported from a link, from social media (Instagram, TikTok and Facebook, with the audio transcribed) or by voice, and are processed in the background. A week can be saved as a seven-day template and applied again to the calendar. The shopping list scales quantities by servings and by how many times each recipe appears in the menu.",
          ja: "レシピはリンクやSNS（Instagram、TikTok、Facebook）、音声入力から取り込み、SNSの動画は音声を文字起こしして、バックグラウンドで処理します。1週間分を7日間のテンプレートとして保存し、カレンダーに繰り返し適用できます。買い物リストは、人数分と各レシピが献立に登場する回数に応じて分量を調整します。",
        },
      },
      {
        title: { es: "Lo entregado", en: "What we delivered", ja: "制作内容" },
        alt: { es: "mymedesp en móvil: «Guarda recetas de cualquier lugar en segundos» y botón «Empieza gratis»", en: "mymedesp on mobile: “Guarda recetas de cualquier lugar en segundos” and an “Empieza gratis” button", ja: "モバイル版mymedesp。「Guarda recetas de cualquier lugar en segundos」と「Empieza gratis」" },
        body: {
          es: "Sirve para guardar recetas, planificar la semana y compartir calendarios por invitación, con Chefi, un asistente de chat. Por debajo, un monorepo con la web en React (y Capacitor para móvil), una API en NestJS, una landing en Astro y un panel de administración, sobre Postgres con Supabase.",
          en: "It lets you save recipes, plan the week and share calendars by invitation, with Chefi, a chat assistant. Underneath is a monorepo with a React web app (plus Capacitor for mobile), a NestJS API, an Astro landing page and an admin panel, on Postgres with Supabase.",
          ja: "レシピの保存、1週間の計画、招待によるカレンダー共有ができ、チャットアシスタントのChefiも備えます。内部はモノレポで、React製のウェブアプリ（モバイルはCapacitor）、NestJSのAPI、Astroのランディングページ、管理画面があり、データベースはSupabase上のPostgresです。",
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
    responsive: {
      desktop: ["/projects/mymedesp/desktop/1.webp", "/projects/mymedesp/desktop/2.webp", "/projects/mymedesp/desktop/3.webp"],
      tablet: ["/projects/mymedesp/tablet/1.webp", "/projects/mymedesp/tablet/2.webp", "/projects/mymedesp/tablet/3.webp"],
      mobile: ["/projects/mymedesp/mobile/1.webp", "/projects/mymedesp/mobile/2.webp", "/projects/mymedesp/mobile/3.webp"],
    },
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
      ja: "団体サイト · 美容&理容",
    },
    body: {
      es: "Sitio para un centro de estética y barbería en Las Palmas de Gran Canaria: uñas, cejas, pestañas, depilación láser y barbería. Presentación de servicios, con reserva en Booksy y contacto por WhatsApp o teléfono.",
      en: "Site for a beauty salon and barbershop in Las Palmas de Gran Canaria: nails, brows, lashes, laser hair removal and barbering. Service showcase, with booking on Booksy and contact by WhatsApp or phone.",
      ja: "ラス・パルマス・デ・グラン・カナリアの美容・理容サロンのサイトです。ネイル、眉、まつげ、レーザー脱毛、理容サービスを紹介し、予約はBooksy、連絡はWhatsAppか電話でできます。",
    },
    tags: ["Next.js", "SEO", "Booksy"],
    sections: [
      {
        title: { es: "Reto", en: "Challenge", ja: "課題" },
        alt: { es: "Galería de fotos de uñas y barbería, y tarifas de manicura y pedicura", en: "Photo gallery of nails and barbering, and manicure and pedicure price lists", ja: "ネイルと理容の写真ギャラリー、ネイルとフットケアの料金表" },
        body: {
          es: "Clientas y clientes de un centro de estética y barbería de Schamann necesitan ver qué se ofrece, a qué precio y cómo reservar.",
          en: "Clients of a beauty salon and barbershop in Schamann need to see what is offered, at what price and how to book.",
          ja: "シャマン地区の美容・理容サロンで、お客様がサービスの内容と料金、予約の方法を確認できるようにする必要がありました。",
        },
      },
      {
        title: { es: "Solución", en: "Solution", ja: "解決策" },
        alt: { es: "Patri Santana en tablet: título en caligrafía, presentación y botones «Reservar cita» y «WhatsApp»", en: "Patri Santana on tablet: script title, intro text and “Reservar cita” and “WhatsApp” buttons", ja: "タブレット版Patri Santana。筆記体のタイトル、紹介文、「Reservar cita」「WhatsApp」ボタン" },
        body: {
          es: "Una sola página con tarifas de nueve categorías de servicios y un apartado de packs; en móvil cada categoría se abre y se cierra con un toque. La galería reúne fotos de belleza y de barbería, con ejemplos de antes y después. Se abre a pantalla completa, se recorre arrastrando o con las teclas de flecha y se cierra con Escape.",
          en: "A single page with prices for nine service categories and a packs section; on mobile each category opens and closes with a tap. The gallery gathers beauty and barber photos, with before-and-after examples. It opens full screen; browse by swiping or with the arrow keys, and close it with Escape.",
          ja: "1ページに、9つのサービス区分とパックの項目の料金をまとめ、モバイルでは区分ごとにタップで開閉できます。ギャラリーにはビューティーと理容の写真とビフォーアフターを載せています。全画面表示で、ドラッグや矢印キーで閲覧し、Escで閉じます。",
        },
      },
      {
        title: { es: "Lo entregado", en: "What we delivered", ja: "制作内容" },
        alt: { es: "Patri Santana en móvil: título en caligrafía, presentación y botones «Reservar cita» y «WhatsApp»", en: "Patri Santana on mobile: script title, intro text and “Reservar cita” and “WhatsApp” buttons", ja: "モバイル版Patri Santana。筆記体のタイトル、紹介文、「Reservar cita」「WhatsApp」ボタン" },
        body: {
          es: "El botón «Reservar cita» lleva a una página externa de Booksy, y también se puede escribir por WhatsApp o llamar por teléfono. La web está preparada para buscadores, de modo que Google puede entender qué servicios ofrece y en qué horario, e incluye páginas legales.",
          en: "The booking button leads to an external Booksy page, and clients can also message on WhatsApp or call. The site is prepared for search engines, so Google can tell which services it offers and when it is open, and it includes legal pages.",
          ja: "予約ボタンは外部のBooksyのページにつながり、WhatsAppでの連絡や電話もできます。検索エンジンにも対応し、Googleがサービス内容と営業時間を理解できるようにしていて、法的情報のページも備えます。",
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
      { kind: "instagram", url: "https://www.instagram.com/echedeypatricia", handle: "@echedeypatricia" },
    ],
    responsive: {
      desktop: ["/projects/patri-santana/desktop/1.webp", "/projects/patri-santana/desktop/2.webp", "/projects/patri-santana/desktop/3.webp"],
      tablet: ["/projects/patri-santana/tablet/1.webp", "/projects/patri-santana/tablet/2.webp", "/projects/patri-santana/tablet/3.webp"],
      mobile: ["/projects/patri-santana/mobile/1.webp", "/projects/patri-santana/mobile/2.webp", "/projects/patri-santana/mobile/3.webp"],
    },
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
      es: "Diario de entrenamiento social para quien va al gimnasio y para quien corre. Registro rápido de ejercicios, progreso con gráficos de fuerza y cardio, rachas de constancia y clasificación entre amigos.",
      en: "Social training journal for gym-goers and runners. Fast exercise logging, strength and cardio progress charts, consistency streaks and a leaderboard among friends.",
      ja: "ジム利用者やランナー向けのソーシャル・トレーニング日記です。素早い運動記録、筋力・有酸素の進捗グラフ、連続記録（ストリーク）、友人同士のランキング機能を備えています。",
    },
    tags: ["Mobile", "Social", "GPS"],
    sections: [
      {
        title: { es: "Reto", en: "Challenge", ja: "課題" },
        alt: { es: "Pantalla «Clasificación» de RachaFit: ranking de fuerza entre amigos, por ejercicio", en: "RachaFit “Clasificación” screen: strength ranking among friends, by exercise", ja: "RachaFitの「Clasificación」画面。種目別の友人間の筋力ランキング" },
        body: {
          es: "Un diario de entrenamiento para quien va al gimnasio y para quien corre, en el que anotar una sesión sea tan simple como escribirla con tus palabras, con fotos si quieres.",
          en: "A training journal for gym-goers and runners, where logging a session should be as simple as writing it in your own words, with photos if you like.",
          ja: "ジムに通う人とランナーのためのトレーニング日記で、セッションを自分の言葉で書くだけで記録でき、写真も添えられるようにすることが課題でした。",
        },
      },
      {
        title: { es: "Solución", en: "Solution", ja: "解決策" },
        alt: { es: "RachaFit en tablet: «No rompas la racha», una tarjeta de rango y botón «Pruébalo sin cuenta»", en: "RachaFit on tablet: “No rompas la racha”, a rank card and a “Pruébalo sin cuenta” button", ja: "タブレット版RachaFit。「No rompas la racha」、ランクカード、「Pruébalo sin cuenta」ボタン" },
        body: {
          es: "Escribes el entrenamiento en lenguaje natural y un modelo de lenguaje lo convierte en datos estructurados. El texto se procesa en segundo plano y, si la app repite un envío, no se duplica. Para correr, la app nativa guarda la ruta por GPS.",
          en: "You write the workout in natural language and a language model turns it into structured data. Processing runs in the background and, if the app repeats a submission, it is not duplicated. For runs, the native app records the route by GPS.",
          ja: "トレーニング内容を自然な言葉で書くと、言語モデルが構造化データに変換します。処理はバックグラウンドで行われ、アプリが同じ送信を繰り返しても重複しません。ランニングでは、ネイティブアプリがGPSでルートを記録します。",
        },
      },
      {
        title: { es: "Lo entregado", en: "What we delivered", ja: "制作内容" },
        alt: { es: "RachaFit en móvil: «No rompas la racha», una tarjeta de rango y botón «Pruébalo sin cuenta»", en: "RachaFit on mobile: “No rompas la racha”, a rank card and a “Pruébalo sin cuenta” button", ja: "モバイル版RachaFit。「No rompas la racha」、ランクカード、「Pruébalo sin cuenta」ボタン" },
        body: {
          es: "Construida con Next.js y Capacitor, tiene apps para Android e iOS. Incluye diario, estadísticas, rangos, clasificación entre amigos, logros, rutinas, planes y objetivos, y sesiones que se comparten por enlace.",
          en: "Built with Next.js and Capacitor, it has apps for Android and iOS. It includes a journal, stats, ranks, a leaderboard among friends, achievements, routines, plans, goals, and sessions shared by link.",
          ja: "Next.jsとCapacitorで作り、AndroidとiOSのアプリがあります。日記、統計、ランク、友人とのランキング、実績、ルーティン、プラン、目標、リンクで共有できるセッションを備えます。",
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
    ],
    responsive: {
      desktop: ["/projects/rachafit/desktop/1.webp", "/projects/rachafit/desktop/2.webp", "/projects/rachafit/desktop/3.webp"],
      tablet: ["/projects/rachafit/tablet/1.webp", "/projects/rachafit/tablet/2.webp", "/projects/rachafit/tablet/3.webp"],
      mobile: ["/projects/rachafit/mobile/1.webp", "/projects/rachafit/mobile/2.webp", "/projects/rachafit/mobile/3.webp"],
    },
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
      es: "Preparación de oposiciones: banco de preguntas por tema, simulacros con tiempo corregidos con la penalización del examen real y métricas para ver cómo avanzas. Hoy cubre Auxiliar Administrativo del Estado, Auxilio Judicial y varias del Servicio Canario de Salud, entre otras. Antes de suscribirte puedes hacer un test de muestra gratis.",
      en: "Prep for Spain's civil-service exams (oposiciones): a question bank by topic, timed mock exams marked with the real exam's penalty for wrong answers, and metrics to see how you are progressing. It currently covers Spain's State Administrative Assistant exam, Court Assistant (Auxilio Judicial) and several Canary Islands Health Service exams, among others. Before subscribing you can take a free sample test.",
      ja: "スペインの公務員試験（oposiciones）対策アプリ。テーマ別の問題バンク、本番と同じ減点方式で採点する時間制限つきの模擬試験、成績の推移を確認できる指標があります。現在は国家行政の事務補佐官（Auxiliar Administrativo del Estado）、裁判所補佐官（Auxilio Judicial）、カナリア諸島保健サービスのいくつかの試験などに対応しています。購読前に、無料のサンプルテストを1回試せます。",
    },
    tags: ["iOS y Android", "Suscripciones", "Next.js", "Oposiciones"],
    sections: [
      {
        title: { es: "Reto", en: "Challenge", ja: "課題" },
        alt: { es: "Sección «Qué encontrarás dentro» de MisOpos: banco de preguntas por tema, simulacros con tiempo, métricas, racha e insignias, modo refuerzo y justificación de cada respuesta", en: "MisOpos “Qué encontrarás dentro” section: question bank by topic, timed mock exams, metrics, streak and badges, reinforcement mode and an explanation for every answer", ja: "MisOposの「Qué encontrarás dentro」セクション。テーマ別の問題バンク、時間制限つき模擬試験、指標、連続記録とバッジ、復習モード、各回答の解説" },
        body: {
          es: "Quien prepara una oposición necesita practicar a diario con preguntas por tema, hacer simulacros como el examen real y ver en qué falla, desde el móvil o el ordenador.",
          en: "People preparing a public exam need to practice daily with questions by topic, sit mock exams like the real one and see where they go wrong, from a phone or a computer.",
          ja: "公務員試験の受験生は、テーマ別の問題で毎日練習し、本番と同じ形式で模擬試験を受け、どこで間違えるのかを、スマホでもパソコンでも確認できる必要があります。",
        },
      },
      {
        title: { es: "Solución", en: "Solution", ja: "解決策" },
        alt: { es: "MisOpos en tablet: «Practica con exámenes cuando los necesites», botón «Empezar gratis» y la lista de funciones", en: "MisOpos on tablet: “Practica con exámenes cuando los necesites”, an “Empezar gratis” button and the feature list", ja: "タブレット版MisOpos。「Practica con exámenes cuando los necesites」、「Empezar gratis」ボタン、機能の一覧" },
        body: {
          es: "Las preguntas se organizan por tema y los simulacros llevan tiempo y se corrigen con la penalización de la oposición. Cada pregunta explica por qué la respuesta correcta lo es. El modo refuerzo repite solo las falladas o en blanco. Las métricas muestran la nota media, el rendimiento por tema y la evolución, y una racha con insignias ayuda a mantener el hábito.",
          en: "Questions are organized by topic, and mock exams are timed and marked with the exam's own penalty. Each question explains why the correct answer is correct. Reinforcement mode retries only the ones you got wrong or left blank. Metrics show the average mark, performance per topic and progress, and a streak with badges helps keep the habit.",
          ja: "問題はテーマ別に整理され、模擬試験は時間制限つきで、試験と同じ減点方式で採点します。各問題で正解の理由を解説します。復習モードでは、間違えた問題と白紙の問題だけをやり直せます。指標には平均点、テーマ別の成績、推移が表示され、連続記録とバッジが習慣づけを助けます。",
        },
      },
      {
        title: { es: "Lo entregado", en: "What we delivered", ja: "制作内容" },
        alt: { es: "MisOpos en móvil: «Practica con exámenes cuando los necesites», botones «Empezar gratis» y «Ver oposiciones»", en: "MisOpos on mobile: “Practica con exámenes cuando los necesites”, “Empezar gratis” and “Ver oposiciones” buttons", ja: "モバイル版MisOpos。「Practica con exámenes cuando los necesites」、「Empezar gratis」「Ver oposiciones」ボタン" },
        body: {
          es: "Una web y apps para iOS y Android, publicadas en las dos tiendas, hechas con Next.js. Las suscripciones funcionan igual en la web y en las tiendas, con RevenueCat. Se entra con un código por email, con Google o con Apple.",
          en: "A website and iOS and Android apps, published on both stores, built with Next.js. Subscriptions work the same on the web and in the stores, through RevenueCat. Users sign in with an email code, Google or Apple.",
          ja: "ウェブサイトと、App Store・Google Playで公開しているiOS・Androidアプリです。Next.jsで作りました。購読はRevenueCatにより、ウェブでもストアでも同じように使えます。ログインはメールのコード、Google、Appleから選べます。",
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
    responsive: {
      desktop: ["/projects/misopos/desktop/1.webp", "/projects/misopos/desktop/2.webp"],
      tablet: ["/projects/misopos/tablet/1.webp", "/projects/misopos/tablet/2.webp"],
      mobile: ["/projects/misopos/mobile/1.webp", "/projects/misopos/mobile/2.webp"],
    },
  },
];

export function getAllProjects() {
  return PROJECTS;
}

export function getProject(slug) {
  return PROJECTS.find((p) => p.slug === slug) || null;
}
