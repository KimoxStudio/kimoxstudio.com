// Single source of truth for the studio's delivered projects: the home
// project list and the /projects/<slug> detail pages both read from here.
// Mirrors lib/posts.js (getAll* / get*(slug)), but the data is inline.

// `responsive` is only the home-card shot (desktop[0]); the detail page reads `sections[i].shots`.
// Story sections: 3 per project (challenge, solution, what we delivered), each with its own capture per device in `shots` (desktop, tablet, mobile; the detail page picks one by viewport, see page.jsx). `alt` describes the screenshots, shared by the three devices.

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
      es: "Web de una cafetería con repostería marroquí en el barrio de Schamann, en Las Palmas de Gran Canaria. Enseña la carta, el local y el catering, y cuenta quién está detrás. Los dulces se hacen a mano cada mañana.",
      en: "Website for a café with Moroccan pastries in the Schamann neighborhood of Las Palmas de Gran Canaria. It shows the menu, the space and the catering, and says who is behind it. The sweets are made by hand every morning.",
      ja: "ラス・パルマス・デ・グラン・カナリアのシャマン地区にある、モロッコ菓子のカフェのサイトです。メニュー、店内、ケータリングを紹介し、お店を営む人たちのことも伝えます。スイーツは毎朝手作りです。",
    },
    tags: ["Next.js", "SEO", "Carta online"],
    sections: [
      {
        title: { es: "Reto", en: "Challenge", ja: "課題" },
        alt: { es: "La carta: categorías de platos y el especial de desayuno marroquí con msemen", en: "The menu: dish categories and the Moroccan breakfast special with msemen (Moroccan flatbread)", ja: "メニューページ。料理カテゴリと、msemen（モロッコの平焼きパン）のモロッコ風朝食スペシャル" },
        shots: { desktop: "/projects/bonitavida/desktop/4.webp", tablet: "/projects/bonitavida/tablet/4.webp", mobile: "/projects/bonitavida/mobile/4.webp" },
        body: {
          es: "La cafetería del barrio de Schamann, en Las Palmas de Gran Canaria, quería que quien entrara en la web viera enseguida qué se come allí: el desayuno marroquí con msemen, las tostas, los bowls y la repostería. Y que lo pudiera leer en español y en inglés.",
          en: "The café in the Schamann neighborhood of Las Palmas de Gran Canaria wanted anyone landing on the site to see right away what is served there: the Moroccan breakfast with msemen (Moroccan flatbread), the toasts, the bowls and the pastries. In Spanish and in English.",
          ja: "ラス・パルマス・デ・グラン・カナリアのシャマン地区にあるこのカフェは、サイトを開いた人にすぐ何が食べられるかを見てほしいと考えていました。msemen（モロッコの平焼きパン）のモロッコ風朝食、トースト、ボウル、お菓子です。スペイン語と英語の両方で読めることも望んでいました。",
        },
      },
      {
        title: { es: "Solución", en: "Solution", ja: "解決策" },
        alt: { es: "Página de repostería artesanal: una fila de fotos de dulces marroquíes y las fichas de las ghoribas, con sus ingredientes y la etiqueta «Sin gluten»", en: "The artisan pastry page: a row of photos of Moroccan sweets and the cards for the ghoribas (Moroccan cookies), with their ingredients and the “Sin gluten” (gluten-free) tag", ja: "手作りお菓子のページ。モロッコ菓子の写真の列と、材料と「Sin gluten」（グルテンフリー）の表示がついたghoriba（モロッコの焼き菓子）の紹介" },
        shots: { desktop: "/projects/bonitavida/desktop/5.webp", tablet: "/projects/bonitavida/tablet/5.webp", mobile: "/projects/bonitavida/mobile/5.webp" },
        body: {
          es: "Detrás de Bonita Vida están María Quevedo y Layla Tarzit: dos mujeres, dos cocinas, la canaria y la marroquí. La web lo cuenta en su historia y lo enseña en la repostería, donde cada dulce lleva sus ingredientes y su aviso de alérgenos. Hay también una galería del local y una página de catering con tajines y cuscús.",
          en: "Behind Bonita Vida are María Quevedo and Layla Tarzit: two women, two kitchens, the Canarian and the Moroccan. The site tells it in their story and shows it in the pastry page, where each sweet lists its ingredients and allergen warning. There is also a gallery of the space and a catering page with tagines and couscous.",
          ja: "Bonita Vidaを営むのは、マリア・ケベドとライラ・タルジットの2人です。2人の女性、2つの台所、カナリア諸島とモロッコの料理です。サイトでは店の歴史で2人のことを伝え、お菓子のページでは一つひとつに材料とアレルゲンの表示をつけています。店内のギャラリーと、タジンやクスクスを紹介するケータリングのページもあります。",
        },
      },
      {
        title: { es: "Lo entregado", en: "What we delivered", ja: "制作内容" },
        alt: { es: "Página de contacto en inglés: dirección en el barrio de Schamann, horario, teléfono, WhatsApp y el mapa de Google sin cargar hasta que el visitante lo pide", en: "The contact page in English: address in the Schamann neighborhood, opening hours, phone, WhatsApp and the Google map, not loaded until the visitor asks for it", ja: "英語版のお問い合わせページ。シャマン地区の住所、営業時間、電話、WhatsApp、訪問者が求めるまで読み込まれないGoogleマップ" },
        shots: { desktop: "/projects/bonitavida/desktop/6.webp", tablet: "/projects/bonitavida/tablet/6.webp", mobile: "/projects/bonitavida/mobile/6.webp" },
        body: {
          es: "La web está en español y en inglés, cada idioma con su propia dirección para que Google enseñe a cada persona la versión que entiende. Google también sabe que es una cafetería. El mapa solo se carga si el visitante lo pide, así que no se instalan cookies sin su permiso.",
          en: "The site is in Spanish and English, each language at its own address so Google can show each person the version they understand. Google also knows it is a café. The map loads only if the visitor asks for it, so no cookies are set without their permission.",
          ja: "サイトはスペイン語と英語で、言語ごとに専用のアドレスがあるため、Googleは各人に分かる言語のバージョンを表示できます。Googleにもカフェとして認識されます。地図は訪問者が求めたときだけ読み込まれるので、許可なくCookieが設定されることはありません。",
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
      es: "App para escanear cartas Pokémon con la cámara del móvil y saber cuánto valen. Reconoce cartas en español y en otros idiomas. Escanear es gratis y sin límite. El valor sale de los precios de Cardmarket, en euros.",
      en: "An app that scans Pokémon cards with your phone camera and tells you what they are worth. It recognizes cards in Spanish and in other languages. Scanning is free and unlimited. Values come from Cardmarket prices, in euros.",
      ja: "スマートフォンのカメラでポケモンカードをスキャンし、価値を確認できるアプリです。スペイン語をはじめ他の言語のカードも認識します。スキャンは無料で回数制限もありません。価値はCardmarketの価格（ユーロ）に基づきます。",
    },
    tags: ["iOS y Android", "Cámara", "Cardmarket"],
    sections: [
      {
        title: { es: "Reto", en: "Challenge", ja: "課題" },
        alt: { es: "Ficha de Charizard ex: precios de Cardmarket (tendencia, media a 30 días y desde) y gráfica del histórico de precios", en: "Charizard ex card page: Cardmarket prices (trend, 30-day average and lowest) and a price history chart", ja: "Charizard exのカードページ。Cardmarketの価格（トレンド、30日平均、最安）と価格推移のグラフ" },
        shots: { desktop: "/projects/pokexia/desktop/1.webp", tablet: "/projects/pokexia/tablet/1.webp", mobile: "/projects/pokexia/mobile/1.webp" },
        body: {
          es: "Quien colecciona cartas Pokémon quiere saber qué carta tiene en la mano y cuánto vale. Las cartas se imprimen en varios idiomas y la app tenía que reconocerlas.",
          en: "People who collect Pokémon cards want to know which card they are holding and what it is worth. Cards are printed in several languages and the app had to recognize them.",
          ja: "ポケモンカードを集める人は、手にしているカードが何で、いくらの価値があるのかを知りたいと考えています。カードは複数の言語で印刷されており、アプリはそれらを認識する必要がありました。",
        },
      },
      {
        title: { es: "Solución", en: "Solution", ja: "解決策" },
        alt: { es: "Pokexia en tablet: funciones de la web, con el escaneo de varias cartas a la vez, la colección con su valor, la lista de deseos y las carpetas", en: "Pokexia on tablet: feature overview with scanning several cards at once, the collection with its value, the wishlist and folders", ja: "タブレット版Pokexia。複数カードの同時スキャン、価値つきコレクション、ウィッシュリスト、フォルダの機能紹介" },
        shots: { desktop: "/projects/pokexia/desktop/2.webp", tablet: "/projects/pokexia/tablet/2.webp", mobile: "/projects/pokexia/mobile/2.webp" },
        body: {
          es: "La carta se reconoce en el propio móvil, sin pasar por un servidor, y por eso escanear puede ser gratis y sin límite. Cada carta tiene su ficha con el precio de Cardmarket, que se actualiza cada día, el cambio en 7 días y el histórico. En la app puedes guardar las cartas que te faltan en una lista de deseos, ponerles un precio objetivo y recibir un aviso cuando lleguen a él.",
          en: "The card is recognized on the phone itself, with no server involved, which is why scanning can be free and unlimited. Each card has a page with its Cardmarket price, updated daily, the 7-day change and the price history. In the app you can keep the cards you're missing on a wishlist, set a target price and get a notification when they reach it.",
          ja: "カードは端末の中で認識され、サーバーを通さないため、スキャンを無料で回数無制限にできます。カードごとのページに、毎日更新されるCardmarketの価格、7日間の変動、価格推移が表示されます。アプリでは、足りないカードをウィッシュリストに入れて目標価格を設定すると、その価格になったときに通知が届きます。",
        },
      },
      {
        title: { es: "Lo entregado", en: "What we delivered", ja: "制作内容" },
        alt: { es: "Pokexia en móvil: cuadrícula de un set de cartas con el precio de cada una y su tendencia, con el buscador del set", en: "Pokexia on mobile: grid of a card set with each card's price and its trend, with the set's search bar", ja: "モバイル版Pokexia。カードセットの一覧。各カードの価格と値動き、セット内検索つき" },
        shots: { desktop: "/projects/pokexia/desktop/2.webp", tablet: "/projects/pokexia/tablet/2.webp", mobile: "/projects/pokexia/mobile/2.webp" },
        body: {
          es: "La misma app funciona en la web, en iPhone y en Android (Next.js y Capacitor), así que cada mejora llega a las tres a la vez. Quien se hace Pro en una tienda lo tiene también en la web. Antes se llamaba Holovisor, y el dominio antiguo lleva a Pokexia.",
          en: "The same app runs on the web, iPhone and Android (Next.js and Capacitor), so every improvement reaches all three at once. Going Pro in a store also unlocks it on the web. It used to be called Holovisor, and the old domain redirects to Pokexia.",
          ja: "同じアプリがウェブ、iPhone、Androidで動くため（Next.jsとCapacitor）、改善は3つに同時に届きます。ストアでProに登録すれば、ウェブでもProが使えます。以前の名前はHolovisorで、旧ドメインはPokexiaに転送されます。",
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
        alt: { es: "Sección «Características» de mymedesp: lista de funciones y la maqueta de la app con su listado de recetas", en: "mymedesp “Características” (features) section: feature list and the app mockup with its recipe list", ja: "mymedespの「Características」（機能）セクション。機能一覧と、レシピ一覧を表示したアプリのモックアップ" },
        shots: { desktop: "/projects/mymedesp/desktop/1.webp", tablet: "/projects/mymedesp/tablet/1.webp", mobile: "/projects/mymedesp/mobile/1.webp" },
        body: {
          es: "Las recetas están repartidas entre webs y redes sociales. Para llevarlas a un menú semanal y a una lista de la compra había que copiarlas a mano.",
          en: "Recipes are scattered across websites and social networks. Getting them into a weekly menu and a shopping list meant copying them by hand.",
          ja: "レシピはウェブサイトやSNSに散らばっています。それを1週間の献立や買い物リストにするには、手で書き写すしかありませんでした。",
        },
      },
      {
        title: { es: "Solución", en: "Solution", ja: "解決策" },
        alt: { es: "mymedesp en tablet: sección «Importación inteligente», con las ventajas de guardar recetas de TikTok, Instagram, Facebook o cualquier web, junto al listado de recetas de la app", en: "mymedesp on tablet: the “Importación inteligente” (smart import) section, with the benefits of saving recipes from TikTok, Instagram, Facebook or any website, next to the app's recipe list", ja: "タブレット版mymedesp。「Importación inteligente」（スマートインポート）セクション。TikTok、Instagram、Facebook、任意のサイトからレシピを保存できる利点と、アプリのレシピ一覧" },
        shots: { desktop: "/projects/mymedesp/desktop/2.webp", tablet: "/projects/mymedesp/tablet/2.webp", mobile: "/projects/mymedesp/mobile/2.webp" },
        body: {
          es: "Pega el enlace de una receta, de una red social o de una web, y si es un vídeo se transcribe el audio. También puedes crearla con la voz. La importación se procesa en segundo plano, así que puedes seguir usando la app mientras tanto.",
          en: "Paste the link to a recipe, from a social network or a website, and if it is a video the audio is transcribed. You can also create one by voice. Import is processed in the background, so you can keep using the app meanwhile.",
          ja: "レシピのリンク（SNSでもウェブサイトでも）を貼ると、動画の場合は音声が文字に起こされます。音声でレシピを作ることもできます。取り込みはバックグラウンドで処理されるので、その間もアプリを使い続けられます。",
        },
      },
      {
        title: { es: "Lo entregado", en: "What we delivered", ja: "制作内容" },
        alt: { es: "mymedesp en móvil: sección «Planifica menús que realmente vas a cocinar», con planificación semanal, lista de la compra automática y flexibilidad para reorganizar el menú", en: "mymedesp on mobile: the “Planifica menús que realmente vas a cocinar” (plan menus you will actually cook) section, with weekly planning, an automatic shopping list and the flexibility to rearrange the menu", ja: "モバイル版mymedesp。「Planifica menús que realmente vas a cocinar」（実際に作る献立を計画する）セクション。週間計画、自動の買い物リスト、献立を組み替えられる柔軟性" },
        shots: { desktop: "/projects/mymedesp/desktop/3.webp", tablet: "/projects/mymedesp/tablet/3.webp", mobile: "/projects/mymedesp/mobile/3.webp" },
        body: {
          es: "El menú se arma en un calendario, y una semana se puede guardar como plantilla de siete días y volver a aplicar. La lista de la compra ajusta las cantidades según las raciones y las veces que sale cada receta. Los calendarios se comparten por invitación. Chefi, el asistente de chat, puede consultar tu menú y añadirle recetas, y cada receta muestra su nutrición por ración.",
          en: "The menu is built on a calendar, and a week can be saved as a seven-day template and applied again. The shopping list adjusts quantities to the servings and to how often each recipe appears. Calendars are shared by invitation. Chefi, the chat assistant, can look at your menu and add recipes to it, and every recipe shows its nutrition per serving.",
          ja: "献立はカレンダー上で作り、1週間を7日間のテンプレートとして保存して、あとで再び適用できます。買い物リストは、人数分と各レシピが登場する回数に合わせて分量を調整します。カレンダーは招待で共有できます。チャットアシスタントのChefiは献立を確認してレシピを追加でき、各レシピには1人前あたりの栄養が表示されます。",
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
      ja: "公式サイト · 美容&理容",
    },
    body: {
      es: "Web de un centro de estética y barbería en Las Palmas de Gran Canaria. Presenta los servicios: uñas, cejas, pestañas, depilación láser, barbería y eliminación de manchas. Se reserva en Booksy y se contacta por WhatsApp o teléfono.",
      en: "Website for a beauty salon and barbershop in Las Palmas de Gran Canaria. It presents the services: nails, brows, lashes, laser hair removal, barbering and dark spot removal. Booking is on Booksy, and you can get in touch by WhatsApp or phone.",
      ja: "ラス・パルマス・デ・グラン・カナリアにあるエステとバーバーのサロンのサイトです。ネイル、眉、まつ毛、レーザー脱毛、理容、シミ取りといったサービスを紹介します。予約はBooksy、連絡はWhatsAppまたは電話で行えます。",
    },
    tags: ["Next.js", "SEO", "Booksy"],
    sections: [
      {
        title: { es: "Reto", en: "Challenge", ja: "課題" },
        alt: { es: "Galería de fotos de uñas, barbería y pestañas", en: "Photo gallery of nails, barbering and lashes", ja: "ネイル、理容、まつ毛の写真ギャラリー" },
        shots: { desktop: "/projects/patri-santana/desktop/1.webp", tablet: "/projects/patri-santana/tablet/1.webp", mobile: "/projects/patri-santana/mobile/1.webp" },
        body: {
          es: "Quien va al centro, en Schamann, necesita ver qué servicios hay, cuánto cuestan y cómo reservar.",
          en: "People who go to the center, in Schamann, need to see what services are on offer, what they cost and how to book.",
          ja: "シャマン地区にあるこのサロンのお客様は、どんなサービスがあり、いくらで、どう予約すればよいかを知りたいと考えています。",
        },
      },
      {
        title: { es: "Solución", en: "Solution", ja: "解決策" },
        alt: { es: "Patri Santana en tablet: tarifas de manicura y pedicura, con la duración y el precio de cada servicio", en: "Patri Santana on tablet: manicure and pedicure price lists, with the duration and price of each service", ja: "タブレット版Patri Santana。ネイルとフットケアの料金表。各サービスの所要時間と料金つき" },
        shots: { desktop: "/projects/patri-santana/desktop/2.webp", tablet: "/projects/patri-santana/tablet/2.webp", mobile: "/projects/patri-santana/mobile/2.webp" },
        body: {
          es: "Una sola página con las tarifas de ocho categorías de servicios. En el móvil, cada categoría se abre y se cierra con un toque. La galería junta fotos de belleza y de barbería, con ejemplos de antes y después que se ven a pantalla completa.",
          en: "A single page with prices for eight service categories. On mobile, each category opens and closes with a tap. The gallery brings together beauty and barber photos, with before-and-after examples you can view full screen.",
          ja: "8つのサービスカテゴリの料金を1ページにまとめました。モバイルでは、各カテゴリをタップして開閉できます。ギャラリーには美容と理容の写真があり、ビフォーアフターの例を全画面で見られます。",
        },
      },
      {
        title: { es: "Lo entregado", en: "What we delivered", ja: "制作内容" },
        alt: { es: "Patri Santana en móvil: ficha de contacto con horario, dirección, teléfono y mapa, y botones «Reservar en Booksy» y «WhatsApp»", en: "Patri Santana on mobile: contact card with opening hours, address, phone and map, and “Reservar en Booksy” (book on Booksy) and “WhatsApp” buttons", ja: "モバイル版Patri Santana。営業時間、住所、電話、地図のある連絡先カードと、「Reservar en Booksy」（Booksyで予約）と「WhatsApp」のボタン" },
        shots: { desktop: "/projects/patri-santana/desktop/3.webp", tablet: "/projects/patri-santana/tablet/3.webp", mobile: "/projects/patri-santana/mobile/3.webp" },
        body: {
          es: "Cada botón de «Reservar cita» abre su ficha de Booksy, y el de WhatsApp abre el chat directamente. La web incluye las páginas legales y está preparada para que Google entienda qué servicios ofrece y en qué horario.",
          en: "Each “Reservar cita” button opens its Booksy page, and the WhatsApp one opens the chat directly. The site includes the legal pages and is set up so Google can understand which services it offers and its opening hours.",
          ja: "「Reservar cita」ボタンはそれぞれBooksyのページを開き、WhatsAppのボタンはチャットを直接開きます。サイトには法的ページがあり、Googleが提供サービスと営業時間を理解できるように整えてあります。",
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
        alt: { es: "Diario de RachaFit: un entreno con sus series, kilos y repeticiones y la nota escrita con palabras", en: "RachaFit journal: a workout with its sets, kilos and reps and the note written in plain words", ja: "RachaFitの日記画面。セット・重量・回数つきのトレーニングと、言葉で書いたメモ" },
        shots: { desktop: "/projects/rachafit/desktop/1.webp", tablet: "/projects/rachafit/tablet/1.webp", mobile: "/projects/rachafit/mobile/1.webp" },
        body: {
          es: "Apuntar un entrenamiento suele obligar a rellenar series, kilos y repeticiones casilla a casilla entre serie y serie. RachaFit quería que bastara con escribirlo como lo contarías, o con una foto.",
          en: "Logging a workout usually means filling in sets, kilos and reps box by box between sets. RachaFit wanted it to be enough to write it the way you'd say it, or snap a photo.",
          ja: "トレーニングの記録は、セットの合間にセット数・重量・回数を1つずつ入力するのが普通です。RachaFitは、話すように書くだけ、または写真を撮るだけで記録できることを目指しました。",
        },
      },
      {
        title: { es: "Solución", en: "Solution", ja: "解決策" },
        alt: { es: "RachaFit en tablet: cuadro «¿Qué entrenaste?» con el entrenamiento escrito en una frase y opciones de cámara, galería y voz", en: "RachaFit on tablet: the “¿Qué entrenaste?” (what did you train?) sheet with a workout written in one sentence and camera, gallery and voice options", ja: "タブレット版RachaFit。「¿Qué entrenaste?」（何をトレーニングした？）シートに一文で書いたトレーニングと、カメラ・ギャラリー・音声の選択肢" },
        shots: { desktop: "/projects/rachafit/desktop/2.webp", tablet: "/projects/rachafit/tablet/2.webp", mobile: "/projects/rachafit/mobile/2.webp" },
        body: {
          es: "Escribes el entrenamiento en una frase y una IA lo convierte en series, kilos y repeticiones. Si se corta la conexión y la app lo vuelve a enviar, no aparece dos veces. Para correr, la app del móvil guarda la ruta por GPS.",
          en: "You write the workout in a sentence and an AI turns it into sets, kilos and reps. If the connection drops and the app sends it again, it doesn't show up twice. For runs, the phone app records the route by GPS.",
          ja: "トレーニングを一文で書くと、AIがセット数・重量・回数に変換します。通信が切れてアプリが再送しても、記録が二重になることはありません。ランニングでは、スマホのアプリがGPSでルートを記録します。",
        },
      },
      {
        title: { es: "Lo entregado", en: "What we delivered", ja: "制作内容" },
        alt: { es: "RachaFit en móvil: pantalla «Clasificación» con el ranking de fuerza entre amigos, por fuerza relativa al peso y con rangos como Oro, Platino y Diamante", en: "RachaFit on mobile: “Clasificación” (ranking) screen with the strength ranking among friends, by strength relative to bodyweight, with ranks such as Gold, Platinum and Diamond", ja: "モバイル版RachaFit。「Clasificación」（ランキング）画面。体重比の筋力による友人間ランキングと、ゴールド、プラチナ、ダイヤモンドなどのランク" },
        shots: { desktop: "/projects/rachafit/desktop/3.webp", tablet: "/projects/rachafit/tablet/3.webp", mobile: "/projects/rachafit/mobile/3.webp" },
        body: {
          es: "Cada ejercicio tiene su gráfico y un rango de Bronce a Diamante según tu fuerza en relación con tu peso, así que puedes compararte con amigos aunque peséis distinto. Hay logros, objetivos y retos entre amigos, y las rutinas se comparten con un enlace. Está en App Store y Google Play.",
          en: "Every exercise has its own chart and a rank from Bronze to Diamond based on your strength relative to your bodyweight, so you can compare with friends of any size. There are achievements, goals and challenges between friends, and routines can be shared with a link. It's on the App Store and Google Play.",
          ja: "種目ごとにグラフがあり、体重に対する筋力でブロンズからダイヤモンドまでのランクが決まるので、体格の違う友達とも比べられます。実績、目標、友達とのチャレンジがあり、ルーティンはリンクで共有できます。App StoreとGoogle Playで公開中です。",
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
      es: "App para preparar oposiciones: preguntas por tema, simulacros con tiempo y métricas para ver cómo avanzas. Antes de suscribirte puedes hacer un test de muestra gratis. Funciona en la web, en App Store y en Google Play.",
      en: "An app to prepare for civil-service exams: questions by topic, timed mock exams and metrics to see how you are doing. Before subscribing you can take a free sample test. It works on the web, the App Store and Google Play.",
      ja: "スペインの公務員採用試験「オポシシオン」の対策アプリです。テーマ別の問題、時間制限つきの模擬試験、上達を確かめる指標があります。購読の前に、無料のサンプルテストを受けられます。ウェブ、App Store、Google Playで使えます。",
    },
    tags: ["iOS y Android", "Suscripciones", "Next.js", "Oposiciones"],
    sections: [
      {
        title: { es: "Reto", en: "Challenge", ja: "課題" },
        alt: { es: "Sección «Qué encontrarás dentro» de MisOpos: banco de preguntas por tema, simulacros con tiempo, métricas, racha e insignias, modo refuerzo y justificación de cada respuesta", en: "MisOpos “Qué encontrarás dentro” (what you will find inside) section: question bank by topic, timed mock exams, metrics, streak and badges, reinforcement mode and an explanation for every answer", ja: "MisOposの「Qué encontrarás dentro」（中身の紹介）セクション。テーマ別の問題バンク、時間制限つき模擬試験、指標、連続記録とバッジ、復習モード、各回答の解説" },
        shots: { desktop: "/projects/misopos/desktop/1.webp", tablet: "/projects/misopos/tablet/1.webp", mobile: "/projects/misopos/mobile/1.webp" },
        body: {
          es: "Quien prepara una oposición necesita practicar a diario con preguntas por tema, hacer simulacros como el examen real y ver en qué falla, desde el móvil o el ordenador.",
          en: "Anyone preparing for an oposición (Spain's civil-service exams) needs to practice daily with questions by topic, take mock exams like the real one and see where they go wrong, from a phone or a computer.",
          ja: "オポシシオンの受験生は、テーマ別の問題を毎日練習し、本番さながらの模擬試験を受け、どこで間違えるかを、スマートフォンでもパソコンでも確認する必要があります。",
        },
      },
      {
        title: { es: "Solución", en: "Solution", ja: "解決策" },
        alt: { es: "MisOpos en tablet: página de una oposición con su temario por temas (con candado hasta suscribirse) y los simulacros disponibles", en: "MisOpos on tablet: an exam's page with its syllabus by topic (padlocked until you subscribe) and the available mock exams", ja: "タブレット版MisOpos。試験ページ。テーマ別の出題範囲（購読するまでロック表示）と、利用できる模擬試験" },
        shots: { desktop: "/projects/misopos/desktop/2.webp", tablet: "/projects/misopos/tablet/2.webp", mobile: "/projects/misopos/mobile/2.webp" },
        body: {
          es: "Las preguntas se agrupan por tema. Los simulacros llevan tiempo y se corrigen con la penalización del examen real. Cada respuesta se explica. El modo refuerzo repite solo las preguntas falladas o en blanco.",
          en: "Questions are grouped by topic. Mock exams are timed and graded with the real exam's penalty. Every answer is explained. Reinforcement mode repeats only the questions you got wrong or left blank.",
          ja: "問題はテーマごとにまとまっています。模擬試験は時間制限つきで、本番と同じ減点方式で採点されます。すべての答えに解説があります。復習モードでは、間違えた問題と未回答の問題だけが出題されます。",
        },
      },
      {
        title: { es: "Lo entregado", en: "What we delivered", ja: "制作内容" },
        alt: { es: "MisOpos en móvil: los pasos de «Cómo funciona» y las insignias desbloqueables, como Constancia y Examen Perfecto", en: "MisOpos on mobile: the “Cómo funciona” (how it works) steps and the unlockable badges, such as Constancia (consistency) and Examen Perfecto (perfect exam)", ja: "モバイル版MisOpos。「Cómo funciona」（使い方）の手順と、Constancia（継続）やExamen Perfecto（満点）などの獲得できるバッジ" },
        shots: { desktop: "/projects/misopos/desktop/2.webp", tablet: "/projects/misopos/tablet/2.webp", mobile: "/projects/misopos/mobile/2.webp" },
        body: {
          es: "Las métricas muestran la nota media, el rendimiento por tema y la evolución, y una racha con insignias ayuda a mantener el hábito. La misma app funciona en la web, en iPhone y en Android. Se entra con un código por email, con Google o con Apple.",
          en: "Metrics show the average score, performance by topic and progress over time, and a streak with badges helps keep the habit. The same app runs on the web, iPhone and Android. You sign in with an email code, Google or Apple.",
          ja: "指標では、平均点、テーマごとの成績、成績の推移を確認でき、連続記録とバッジが学習習慣の維持を助けます。同じアプリがウェブ、iPhone、Androidで動きます。ログインはメールのコード、Google、Appleから選べます。",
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
