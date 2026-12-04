/**
 * Editable project data - synced with the "Portfolio 2026" deck.
 *
 * Fields:
 *   slug, title, category, year, description, tags, image, imageAlt,
 *   role, timeline, tagline, metrics, accent, palette, type, gallery,
 *   caseStudy
 *   kind            - optional, "logo" for identity projects
 *   finalImage / finalImageWidth / finalImageHeight
 *                   - optional, artwork for the "Final UI" section
 *   explorationTitle / finalTitle - optional section labels
 *
 * `year` is optional: when omitted, the UI hides it everywhere.
 * `metrics`, `palette`, `type`, and `gallery` are all optional: sections that
 * depend on them hide themselves when the data is missing.
 *
 * Gallery items accept `span: "wide"` for a full-width tile, `ground` of
 * "paper" or "ink" for the tile backdrop, `tint` for a custom hex ground, and
 * `group` to stack consecutive items under one label.
 */
export const projects = [
  {
    slug: "garasiseken",
    title: "GarasiSeken",
    category: "Brand & Mobile App",
    year: "2025",
    tagline: "Used cars, made clear.",
    description:
      "A used-car marketplace built on three promises: search-first, photo-first, and trust by design. Verified listings, open pricing, real photos, and a direct line to the seller.",
    tags: ["Brand Identity", "UI/UX", "Design System", "Mobile App"],
    image: "/images/projects/garasiseken.webp",
    imageWidth: 1920,
    imageHeight: 1080,
    finalImage: "/images/projects/garasiseken/final.webp",
    finalImageWidth: 1400,
    finalImageHeight: 1000,
    finalBare: true,
    imageAlt:
      "GarasiSeken cover: the red grille-monogram lockup, the title and tagline, three phone screens for seller chat, home feed, and vehicle detail, and the 23-screens / 16-components metrics",
    role: "Brand & logo, browse, sell flow, design system",
    timeline: "2025",
    accent: "#E62129",
    metrics: [
      { value: "23", label: "Screens" },
      { value: "16", label: "Components" },
      { value: "7", label: "Sell steps" },
    ],
    type: {
      family: "Plus Jakarta Sans",
      scale: "800 display · 600 title & label · 400 body",
      note: "One family, five weights. Numbers stay tabular so distance and price columns line up.",
    },
    palette: [
      { name: "Signal red", hex: "#E62129", role: "CTA, price, verified badge" },
      { name: "Red soft", hex: "#FFF0F0", role: "Chips, highlights, empty states" },
      { name: "Ground", hex: "#F4F4F5", role: "Screens, sheets, card wells" },
      { name: "Ink", hex: "#202124", role: "Text, icons, wordmark" },
    ],
    galleryCols: 3,
    galleryMobileCols: 2,
    gallery: [
      {
        src: "/images/projects/garasiseken/screen-splash.webp",
        alt: "GarasiSeken splash screen with the wordmark and the line “Jual beli mobil bekas, lebih jelas dan terpercaya”",
        caption: "Splash - the promise before the product: clear, verified, transparent",
        group: "Brand & entry",
        ground: "ink",
        ratio: "9/19",
      },
      {
        src: "/images/projects/garasiseken/screen-onboarding.webp",
        alt: "GarasiSeken onboarding screen with verified-listing messaging and the 12,480 live listings, 250 dealers, and 4.9 rating stats",
        caption: "Onboarding - verification first, then 12,480 live listings",
        group: "Brand & entry",
        ground: "ink",
        ratio: "9/19",
      },
      {
        src: "/images/projects/garasiseken/screen-masuk.webp",
        alt: "GarasiSeken sign-in screen with phone and password fields, remember-me, Google and Apple sign-in",
        caption: "Masuk - phone and password, with social sign-in as a shortcut",
        group: "Brand & entry",
        ground: "ink",
        ratio: "9/19",
      },
      {
        src: "/images/projects/garasiseken/screen-daftar.webp",
        alt: "GarasiSeken registration screen with name, phone, email, password, and consent fields",
        caption: "Daftar - four fields, one consent, under a minute",
        group: "Brand & entry",
        ground: "ink",
        ratio: "9/19",
      },
      {
        src: "/images/projects/garasiseken/screen-lupa-sandi.webp",
        alt: "GarasiSeken password reset screen offering an SMS or WhatsApp code to the registered number",
        caption: "Lupa sandi - reset by SMS or WhatsApp, same number",
        group: "Brand & entry",
        ground: "ink",
        ratio: "9/19",
      },
      {
        src: "/images/projects/garasiseken/screen-verifikasi-otp.webp",
        alt: "GarasiSeken OTP screen with six code boxes, a resend timer, and a numeric keypad",
        caption: "Verifikasi OTP - six digits, auto-advance keypad, resend timer",
        group: "Brand & entry",
        ground: "ink",
        ratio: "9/19",
      },
      {
        src: "/images/projects/garasiseken/screen-beranda.webp",
        alt: "GarasiSeken home screen with location, editor's pick carousel, body-type shortcuts, and verified dealer cards",
        caption: "Beranda - editor's picks, body-type shortcuts, and verified dealers",
        group: "Browse & contact",
        ground: "ink",
        ratio: "9/19",
      },
      {
        src: "/images/projects/garasiseken/screen-hasil-pencarian.webp",
        alt: "GarasiSeken search results for HR-V showing 128 cars found and a relevance sort",
        caption: "Hasil pencarian - 128 cars for “HR-V”, relevance first",
        group: "Browse & contact",
        ground: "ink",
        ratio: "9/19",
      },
      {
        src: "/images/projects/garasiseken/screen-filter.webp",
        alt: "GarasiSeken filter sheet with brand, price range, year range, transmission, and body-type controls",
        caption: "Filter - price, year, transmission, and body type in one sheet",
        group: "Browse & contact",
        ground: "ink",
        ratio: "9/19",
      },
      {
        src: "/images/projects/garasiseken/screen-detail.webp",
        alt: "GarasiSeken vehicle detail screen for a Honda HR-V 1.5 SE with photo counter, price, specs, description, and seller",
        caption: "Detail kendaraan - twelve photos, specs, location, and a direct line to the seller",
        group: "Browse & contact",
        ground: "ink",
        ratio: "9/19",
      },
      {
        src: "/images/projects/garasiseken/screen-favorit.webp",
        alt: "GarasiSeken saved-cars screen listing eight favourites with a price-alert toggle",
        caption: "Favorit - saved cars with price-drop alerts",
        group: "Browse & contact",
        ground: "ink",
        ratio: "9/19",
      },
      {
        src: "/images/projects/garasiseken/screen-chat.webp",
        alt: "GarasiSeken seller chat with the listing card, quick replies, photo messages, and a message composer",
        caption: "Chat penjual - listing context, quick replies, and photo sharing",
        group: "Browse & contact",
        ground: "ink",
        ratio: "9/19",
      },
      {
        src: "/images/projects/garasiseken/screen-jual-1-data.webp",
        alt: "GarasiSeken sell flow step one asking for vehicle data with a save-draft action",
        caption: "Langkah 1 - Data kendaraan: start from the STNK, save a draft",
        group: "Sell & publish",
        ground: "ink",
        ratio: "9/19",
      },
      {
        src: "/images/projects/garasiseken/screen-jual-2-spesifikasi.webp",
        alt: "GarasiSeken sell flow step two collecting year, mileage, transmission, fuel, and body type",
        caption: "Langkah 2 - Spesifikasi: year, mileage, transmission, fuel, body",
        group: "Sell & publish",
        ground: "ink",
        ratio: "9/19",
      },
      {
        src: "/images/projects/garasiseken/screen-jual-3-harga.webp",
        alt: "GarasiSeken sell flow step three setting one open asking price with a negotiation toggle",
        caption: "Langkah 3 - Harga: one open price, no “call for price”",
        group: "Sell & publish",
        ground: "ink",
        ratio: "9/19",
      },
      {
        src: "/images/projects/garasiseken/screen-jual-4-deskripsi.webp",
        alt: "GarasiSeken sell flow step four with description prompts and a condition checklist",
        caption: "Langkah 4 - Deskripsi & kondisi: prompts, not a blank box",
        group: "Sell & publish",
        ground: "ink",
        ratio: "9/19",
      },
      {
        src: "/images/projects/garasiseken/screen-jual-5-foto.webp",
        alt: "GarasiSeken sell flow step five photo upload grid with cover photo, twelve-photo target, and photo tips",
        caption: "Langkah 5 - Foto: cover, four angles, interior, no filters",
        group: "Sell & publish",
        ground: "ink",
        ratio: "9/19",
      },
      {
        src: "/images/projects/garasiseken/screen-jual-6-penjual.webp",
        alt: "GarasiSeken sell flow step six collecting seller identity and verification details",
        caption: "Langkah 6 - Data penjual: the verification behind the badge",
        group: "Sell & publish",
        ground: "ink",
        ratio: "9/19",
      },
      {
        src: "/images/projects/garasiseken/screen-jual-7-tinjau.webp",
        alt: "GarasiSeken sell flow step seven reviewing the finished listing before submission",
        caption: "Langkah 7 - Tinjau & terbitkan: one last look before review",
        group: "Sell & publish",
        ground: "ink",
        ratio: "9/19",
      },
      {
        src: "/images/projects/garasiseken/screen-preview.webp",
        alt: "GarasiSeken listing preview showing the buyer's view with edit action and a 1×24 hour review note",
        caption: "Preview iklan - the buyer's view before it goes live",
        group: "Sell & publish",
        ground: "ink",
        ratio: "9/19",
      },
      {
        src: "/images/projects/garasiseken/screen-iklan-saya.webp",
        alt: "GarasiSeken my-listings screen with active, pending, and sold tabs plus seven-day performance stats",
        caption: "Iklan saya - active, pending, and sold listings with 7-day performance",
        group: "Sell & publish",
        ground: "ink",
        ratio: "9/19",
      },
      {
        src: "/images/projects/garasiseken/screen-notifikasi.webp",
        alt: "GarasiSeken notification feed grouped by listing, chat, price, and promo with today and yesterday sections",
        caption: "Notifikasi - listing approval, seller replies, and price drops",
        group: "Updates & profile",
        ground: "ink",
        ratio: "9/19",
      },
      {
        src: "/images/projects/garasiseken/screen-profil.webp",
        alt: "GarasiSeken profile screen with listing, sold, and favourite counts and seller verification progress",
        caption: "Profil - saved cars, chats, and seller verification progress",
        group: "Updates & profile",
        ground: "ink",
        ratio: "9/19",
      },
    ],
    caseStudy: {
      overview:
        "GarasiSeken is a used-car marketplace built on three promises: search-first, photo-first, and trust by design. The work covers the whole product - the brand and monogram, the browse and compare flows, the seven-step sell flow, and the 16-component design system it all sits on.",
      background:
        "Buying a used car is a trust problem before it is a design problem. Listings hide the price, photos are borrowed from the brochure, and the seller is a phone number that may not answer. GarasiSeken starts from the opposite premise: a used car should feel as clear as a new one.",
      problem:
        "Buyers need to compare real cars, at real prices, from sellers who can be reached - without leaving the app or guessing what a listing actually is. Sellers need a path from photos to a live listing that does not require a laptop.",
      goals: [
        "Make search the first thing a buyer can do, not the last.",
        "Show honest photos and an open price on every listing.",
        "Carry trust signals - verification, ownership, location - into the card itself.",
        "Keep the sell flow to seven steps from photos to review.",
      ],
      process: [
        {
          title: "Brand & logo",
          description:
            "The monogram is the front of a car before it is a G and an S: a hexagonal grille with two red wings for headlights, plus a wordmark, app icon, and splash screen.",
        },
        {
          title: "Browse",
          description:
            "Search, filter, compare, and verify a listing. Filters sit above the results and stay visible, so narrowing never feels like a new screen.",
        },
        {
          title: "Sell",
          description:
            "A seven-step flow from vehicle data to review, with each step asking for one decision and a persistent summary of what the listing will look like. Drafts are saved at every step, so photos can come later.",
        },
        {
          title: "Design system",
          description:
            "16 components on an 8 pt grid, one typeface in five weights, and a single signal red reserved for action so the photography carries the rest of the colour.",
        },
        {
          title: "Trust by design",
          description:
            "Verification badges, ownership count, kilometre and transmission facts, and a direct chat to the seller sit on the card - not behind a detail screen.",
        },
      ],
      explorationTitle: "All 23 screens",
      finalTitle: "Final UI",
      finalUiCaption:
        "Signal red on a neutral ground: the listing leads, red only points at the action. Beranda, detail, and chat share one component set.",
      outcome:
        "The result is a marketplace that reads at a glance: 23 screens, 16 components, and a seven-step sell flow on an 8 pt grid. The monogram holds at 20 px in the bottom nav and at 96 px on an ad, with no extra detail inside the grille.",
    },
  },
  {
    slug: "meatmap",
    title: "MeatMap",
    category: "Brand & Mobile App",
    year: "2025",
    tagline: "Find your flavor, map your way.",
    description:
      "A culinary discovery app that puts the map first: what is busy right now, what is still hidden, and what is worth the trip - all in Bahasa Indonesia, with honest photos and a single coral accent.",
    tags: ["Creative Direction", "Brand Identity", "UI/UX", "Art Direction"],
    image: "/images/projects/meatmap.webp",
    imageWidth: 1920,
    imageHeight: 1080,
    finalImage: "/images/projects/meatmap/final.webp",
    finalImageWidth: 1600,
    finalImageHeight: 1120,
    finalBare: true,
    imageAlt:
      "MeatMap cover: the pin-and-fork mark with the wordmark, the title and tagline, the 17-screens and 26-components metrics, and three app screens for explore map, home, and place detail",
    role: "Creative Director, brand & logo, product UI, content",
    timeline: "2025",
    accent: "#FF4C61",
    metrics: [
      { value: "17", label: "Screens" },
      { value: "26", label: "Components" },
      { value: "2", label: "Flows" },
    ],
    type: {
      family: "Plus Jakarta Sans",
      scale: "800 display · 600 title & label · 400 body",
      note: "One family, five weights. No second typeface, no all-caps paragraphs.",
    },
    palette: [
      { name: "Coral", hex: "#FF4C61", role: "Buttons, pins, one accent" },
      { name: "Coral deep", hex: "#D62D4B", role: "Pressed states, price tags" },
      { name: "Blush", hex: "#FFDDE2", role: "Chips, empty states, highlights" },
      { name: "Warm white", hex: "#FAF8F8", role: "Screens, sheets, quiet space" },
    ],
    galleryCols: 3,
    galleryMobileCols: 2,
    gallery: [
      {
        src: "/images/projects/meatmap/screen-splash.webp",
        alt: "Splash screen with the MeatMap app icon and the line “Find Your Flavor, Map Your Way” on coral",
        caption: "Splash - the promise before the map: find your flavor, map your way",
        group: "Brand & entry",
        ground: "ink",
        ratio: "9/19",
      },
      {
        src: "/images/projects/meatmap/screen-onboarding.webp",
        alt: "MeatMap onboarding with a sate photo, the line “Temukan rasa yang lagi ramai di sekitarmu”, three reasons, and a Mulai jelajah button",
        caption: "Onboarding - map first, trending split from hidden gems, save as a food trip",
        group: "Brand & entry",
        ground: "ink",
        ratio: "9/19",
      },
      {
        src: "/images/projects/meatmap/screen-izin-lokasi.webp",
        alt: "MeatMap location permission sheet, step one of two, explaining nearby recommendations and offering a manual city",
        caption: "Izin lokasi - ask once, say why, then offer a manual city",
        group: "Brand & entry",
        ground: "ink",
        ratio: "9/19",
      },
      {
        src: "/images/projects/meatmap/screen-lokasi-manual.webp",
        alt: "MeatMap manual location sheet over a dimmed map with Bandung, Jakarta, and Yogyakarta listed with place counts",
        caption: "Lokasi manual - Bandung, Jakarta, Yogyakarta, or browse with no location",
        group: "Brand & entry",
        ground: "ink",
        ratio: "9/19",
      },
      {
        src: "/images/projects/meatmap/screen-home.webp",
        alt: "MeatMap home screen with the Lagi pengen makan apa hero, five categories, trending places, and a hidden gem card",
        caption: "Home - “Lagi pengen makan apa?”, five categories, trending and hidden gems",
        group: "Map & discovery",
        ground: "ink",
        ratio: "9/19",
      },
      {
        src: "/images/projects/meatmap/screen-explore-map.webp",
        alt: "MeatMap explore map with coral pins, a cluster count, a place preview card, and a nearby list sheet",
        caption: "Explore - pins, a preview card, and a nearby list that swaps with the map",
        group: "Map & discovery",
        ground: "ink",
        ratio: "9/19",
      },
      {
        src: "/images/projects/meatmap/screen-peta-gagal.webp",
        alt: "MeatMap map error state with an offline banner, three checks, a retry button, and a list fallback",
        caption: "Peta gagal - a failed map still lists the places, with a retry",
        group: "Map & discovery",
        ground: "ink",
        ratio: "9/19",
      },
      {
        src: "/images/projects/meatmap/screen-place-detail.webp",
        alt: "MeatMap place detail for Sate Maranggi Haji Yetty with a five-photo gallery, rating, price range, opening hours, and three reasons to visit",
        caption: "Place detail - rating, price, hours, and three reasons to come",
        group: "Map & discovery",
        ground: "ink",
        ratio: "9/19",
      },
      {
        src: "/images/projects/meatmap/screen-place-detail-lanjutan.webp",
        alt: "MeatMap place detail continued with location and hours, facilities, a 4.7 review summary, and a review",
        caption: "Detail lanjutan - location, hours, facilities, and the review summary",
        group: "Map & discovery",
        ground: "ink",
        ratio: "9/19",
      },
      {
        src: "/images/projects/meatmap/screen-hasil-cari.webp",
        alt: "MeatMap search results for “batagor” with open-now, nearest, and rating filters and seven results",
        caption: "Hasil cari - seven batagor, each with rating, price, distance, and open state",
        group: "Search & saved",
        ground: "ink",
        ratio: "9/19",
      },
      {
        src: "/images/projects/meatmap/screen-cari-kosong.webp",
        alt: "MeatMap empty search for “sushi bogor” with suggested searches and categories to browse",
        caption: "Cari kosong - a dead end that suggests “sate maranggi” instead",
        group: "Search & saved",
        ground: "ink",
        ratio: "9/19",
      },
      {
        src: "/images/projects/meatmap/screen-tersimpan.webp",
        alt: "MeatMap saved screen with three food-trip collections and the places saved into them",
        caption: "Tersimpan - three collections and the places saved into them",
        group: "Search & saved",
        ground: "ink",
        ratio: "9/19",
      },
      {
        src: "/images/projects/meatmap/screen-koleksi-detail.webp",
        alt: "MeatMap collection Food Trip Bandung with eight stops in walking order, distances, and a button to open the route on the map",
        caption: "Koleksi - an eight-stop route in walking order, ready for the map",
        group: "Search & saved",
        ground: "ink",
        ratio: "9/19",
      },
      {
        src: "/images/projects/meatmap/screen-tulis-review.webp",
        alt: "MeatMap review form for Batagor Kingsley with five stars, quick tags, a written review, and a photo",
        caption: "Tulis review - stars, quick tags, and a prompt that starts the sentence",
        group: "Review & profile",
        ground: "ink",
        ratio: "9/19",
      },
      {
        src: "/images/projects/meatmap/screen-notifikasi.webp",
        alt: "MeatMap notification feed with a busy place, a hidden gem, a reply to a review, and a saved collection",
        caption: "Notifikasi - busy places, hidden gems, replies, and collection saves",
        group: "Review & profile",
        ground: "ink",
        ratio: "9/19",
      },
      {
        src: "/images/projects/meatmap/screen-profil.webp",
        alt: "MeatMap profile for Dimas Pratama with food explorer level 3, saved, review, collection, and photo counts, and notification settings",
        caption: "Profil - explorer level, four counts, and what the app may notify",
        group: "Review & profile",
        ground: "ink",
        ratio: "9/19",
      },
    ],
    caseStudy: {
      overview:
        "MeatMap is a culinary discovery app that puts the map first. It answers one question - where should we eat, right now? - with what is busy, what is still hidden, and what is worth the trip. The work spans brand direction, the product UI in two flows, the pre-launch content, and the design of 26 components.",
      background:
        "Food discovery in Indonesia lives in screenshots and group chats. Recommendations arrive as a pin with no context: no price range, no sense of whether it is busy, no reason to go. MeatMap replaces the screenshot with a map that shows the same information the person sharing it would have told you.",
      problem:
        "People deciding where to eat need distance, price, and a reason - in that order. An app that starts with a feed makes them read before they can choose, and a place they cannot judge in one card is a place they do not go.",
      goals: [
        "Put the map in front of the feed so location is the first decision.",
        "Show a card a person can judge without opening it: rating, price, distance, reason.",
        "Make hidden gems a first-class surface, not a search result.",
        "Keep the whole product to one accent so the food photography carries the colour.",
      ],
      process: [
        {
          title: "Brand & logo",
          description:
            "A pin for the place with a fork cut into it for the food, so the two read as one object rather than two symbols side by side. Coral wordmark, reverse lockup, app icon.",
        },
        {
          title: "Product structure",
          description:
            "17 screens across two flows - discovery (home, map, place, review) and saving a trip (search, saved, collections, route) - with the map reachable in one tap from anywhere.",
        },
        {
          title: "Trust",
          description:
            "Honest photos, opening hours, price range, and short reasons to come, written in the same plain Bahasa Indonesia the audience actually uses.",
        },
        {
          title: "Design system",
          description:
            "26 components on an 8 pt grid, one family in five weights, four core colours, and a single coral accent used the way a good kitchen uses heat.",
        },
        {
          title: "Content",
          description:
            "A playful pre-launch campaign with reels and feed content as Creative Director, building appetite before the app had listings.",
        },
      ],
      explorationTitle: "Brand & screens",
      finalTitle: "Final UI",
      finalUiCaption:
        "Coral never sets body copy and never fills a screen; photos supply the rest of the colour. Home, explore, and detail share one component set.",
      outcome:
        "The mark reads at 16 px in the map bar and at 120 px on a poster, and the fork is never redrawn by hand. The product ships as 17 screens, 26 components, and two flows - with the map, not the feed, as the front door.",
    },
  },
  {
    slug: "tuki",
    title: "Tuki Admin",
    category: "Dashboard UI & Design System",
    year: "2025",
    tagline: "One dashboard, every store.",
    description:
      "A Bootstrap admin template for e-commerce: sales statistics, products, orders, and customers. Sold as a reusable template, so every screen stays modular - light and dark alike.",
    tags: ["Dashboard UI", "Design System", "Bootstrap", "Light & Dark"],
    image: "/images/projects/tuki.webp",
    imageWidth: 1920,
    imageHeight: 1080,
    finalImage: "/images/projects/tuki/final.webp",
    finalImageWidth: 1600,
    finalImageHeight: 900,
    finalBare: true,
    imageAlt:
      "Tuki Admin cover: the Tuki lockup and title, with tilted browser windows showing the dashboard in light and dark themes",
    role: "UI/UX, design system, handoff",
    timeline: "2025 - IAM Studio",
    accent: "#6558E8",
    metrics: [
      { value: "11", label: "Screens" },
      { value: "16", label: "Components" },
      { value: "2", label: "Themes" },
    ],
    type: {
      family: "Plus Jakarta Sans · Inter · JetBrains Mono",
      scale: "800 display · 400 UI text · 500 data",
      note: "Plus Jakarta Sans for display and metrics, Inter for everything read, JetBrains Mono for order ids, SKUs, and money. The mono never sets a sentence.",
    },
    palette: [
      { name: "Primary", hex: "#6558E8", role: "Selection, links, key numbers" },
      { name: "Primary deep", hex: "#4037B8", role: "Pressed states, cover, charts" },
      { name: "Primary soft", hex: "#F0EEFF", role: "Rows, badges, quiet highlights" },
      { name: "Ground", hex: "#F6F7FB", role: "App shell, cards, table wells" },
    ],
    galleryCols: 2,
    gallery: [
      {
        src: "/images/projects/tuki/dashboard-light.webp",
        alt: "Tuki Admin dashboard in the light theme, showing total sales, orders, customers, products, revenue overview, and sales by category",
        caption: "Light theme - one component set",
        bare: true,
        span: "wide",
      },
      {
        src: "/images/projects/tuki/dashboard-dark.webp",
        alt: "Tuki Admin dashboard in the dark theme with the same layout and violet accent",
        caption: "Dark theme - ground and ink swap, never the hue",
        bare: true,
        span: "wide",
      },
    ],
    caseStudy: {
      overview:
        "Tuki Admin is a Bootstrap admin template for e-commerce, covering sales statistics, products, orders, and customers. It is sold as a reusable template, so the real deliverable is a system: 11 screens, 16 components, and a light and dark theme that never changes the hue.",
      background:
        "Admin templates are bought, not commissioned, so every screen has to hold up in a marketplace preview and in a developer's hands. That changes the brief: modularity matters more than a signature look, and the dark theme has to be a swap of ground and ink rather than a second design.",
      problem:
        "A store owner needs to see performance at a glance without learning the tool. A developer buying the template needs components that can be dropped into any module without re-styling them, in both themes.",
      goals: [
        "Give every module a place in a single, shallow sitemap.",
        "Build stat cards, charts, tables, and a sidebar from shared components.",
        "Ship light and dark as one design, not two.",
        "Hand off through Bootstrap so the buyer can extend it without the source file.",
      ],
      process: [
        {
          title: "Architecture",
          description:
            "A sitemap for every module - overview, catalogue, sales, workspace - so the sidebar never becomes a list of surprises.",
        },
        {
          title: "Components",
          description:
            "Stat cards, charts, tables, badges, and the sidebar itself, drawn once and reused across all 11 screens.",
        },
        {
          title: "Design system",
          description:
            "Palette, type roles, spacing, radii, and tokens on a 4 pt grid. Three type roles: display, UI text, and data.",
        },
        {
          title: "Light & dark",
          description:
            "The dark theme swaps ground and ink and keeps violet as the only accent, so charts and tables stay legible in both.",
        },
        {
          title: "Handoff",
          description:
            "Paired with developers through Bootstrap, with tokens and component names carrying straight into the build.",
        },
      ],
      explorationTitle: "Mark & screens",
      finalTitle: "Final UI",
      finalUiCaption:
        "The best admin screen is the one you stop noticing: violet marks selection and numbers, the ground stays cool grey, and tables keep the attention.",
      outcome:
        "The template ships as 11 screens, 16 components, and two themes from one component set. The mark holds at 16 px in the sidebar and at 96 px on a marketplace listing, with clear space equal to its height.",
    },
  },
  {
    slug: "drplawfirm",
    title: "DRP Law Firm",
    category: "Website & Brand System",
    year: "2026",
    tagline: "Clear counsel, composed.",
    description:
      "A website direction and brand system for a boutique law firm: a deep forest palette, editorial restraint, and a plain-language path from first enquiry to consultation.",
    tags: ["Brand Identity", "Website UI", "Design System", "Responsive"],
    image: "/images/projects/drplawfirm.webp",
    imageWidth: 1920,
    imageHeight: 1080,
    finalImage: "/images/projects/drplawfirm/final.webp",
    finalImageWidth: 1600,
    finalImageHeight: 760,
    finalBare: true,
    imageAlt:
      "DRP Law Firm cover: the crest and wordmark, the title “Clear counsel.”, and the desktop and mobile landing pages in deep forest green",
    role: "Identity, design system, website UI, content model",
    timeline: "2026",
    accent: "#0E3934",
    metrics: [
      { value: "3", label: "Breakpoints" },
      { value: "11", label: "Components" },
      { value: "8", label: "Colour tokens" },
    ],
    type: {
      family: "Manrope · Inter · Newsreader",
      scale: "600 display · 400 body · Newsreader emphasis",
      note: "Manrope carries structure, Inter carries reading, Newsreader carries emphasis. The mono face is reserved for labels and numbers, never for sentences.",
    },
    palette: [
      { name: "Forest", hex: "#0E3934", role: "Hero, headers, primary surfaces" },
      { name: "Warm white", hex: "#F8F8F4", role: "Page ground, quiet space" },
      { name: "Gold", hex: "#B68E41", role: "Crest, hairlines, focus" },
      { name: "Sage", hex: "#648B85", role: "Secondary text, dividers" },
    ],
    galleryCols: 2,
    galleryWide: true,
    gallery: [
      {
        src: "/images/projects/drplawfirm/desktop-01.webp",
        alt: "DRP Law Firm desktop hero and about: the navigation, the headline “Legal guidance built around your best interests.”, the Lady Justice photograph, then the about section and its three principles",
        caption:
          "Desktop 1440 - hero and about: the nav, the headline, the Lady Justice photograph, then the firm’s approach and three principles",
        group: "Desktop",
        ground: "paper",
        bare: true,
        aspect: 0.85,
        span: "wide",
      },
      {
        src: "/images/projects/drplawfirm/desktop-02.webp",
        alt: "DRP Law Firm desktop practice areas and approach: three service cards for corporate, disputes, and property, then the four principles on forest",
        caption:
          "Practice areas and the approach - three service cards, then the four principles on forest",
        group: "Desktop",
        ground: "paper",
        bare: true,
        aspect: 0.897,
        span: "wide",
      },
      {
        src: "/images/projects/drplawfirm/desktop-03.webp",
        alt: "DRP Law Firm desktop process and people: the four-step path from initial enquiry to next steps, then the three lawyers with their practice lines",
        caption:
          "Process and people - the four-step path, then the three lawyers with their practice lines",
        group: "Desktop",
        ground: "paper",
        bare: true,
        aspect: 0.855,
        span: "wide",
      },
      {
        src: "/images/projects/drplawfirm/desktop-04.webp",
        alt: "DRP Law Firm desktop insights and FAQ: the lead article, three secondary reads, a pull quote, and four common questions",
        caption:
          "Insights and FAQ - the lead article, three secondary reads, a pull quote, and four questions",
        group: "Desktop",
        ground: "paper",
        bare: true,
        aspect: 0.764,
        span: "wide",
      },
      {
        src: "/images/projects/drplawfirm/desktop-05.webp",
        alt: "DRP Law Firm desktop enquiry and footer: the call to action, the enquiry form with its field states, the contact details, and the forest footer",
        caption:
          "Enquiry and footer - the call to action, the form and its field states, contact details, and the forest footer",
        group: "Desktop",
        ground: "paper",
        bare: true,
        aspect: 0.681,
        span: "wide",
      },
      {
        src: "/images/projects/drplawfirm/tablet-hero.webp",
        alt: "The DRP Law Firm landing page at tablet width: the navigation collapses to a menu button, the hero photograph drops below the copy, and both actions stay full width",
        caption:
          "Tablet 768 - the hero reflowed: the nav folds into a menu button, the photograph drops below the copy, and both actions stay full width",
        group: "Tablet",
        ground: "paper",
        bare: true,
        ratio: "3/4",
        span: "wide",
      },
      {
        src: "/images/projects/drplawfirm/tablet-full.webp",
        alt: "The DRP Law Firm landing page at tablet width in four columns, with the hero photograph below the copy and the practice cards stacked",
        caption:
          "Tablet 768 - the whole page: practice cards stack, the process keeps two columns, and the people row becomes a column",
        group: "Tablet",
        ground: "paper",
        bare: true,
        ratio: "1/1",
        span: "wide",
      },
      {
        src: "/images/projects/drplawfirm/mobile-full.webp",
        alt: "The DRP Law Firm landing page at mobile width in six columns, covering the hero, practice areas, process, people, insights, and the enquiry form",
        caption:
          "Mobile 390 - the whole page in six columns, from the hero and practice areas to the process, people, insights, and the enquiry form",
        group: "Mobile",
        ground: "paper",
        bare: true,
        ratio: "1/1",
        span: "wide",
      },
      {
        src: "/images/projects/drplawfirm/screen-mobile-hero.webp",
        alt: "DRP Law Firm mobile hero: the crest header, the eyebrow, “Legal guidance built around your best interests.”, two actions, and the Lady Justice photograph",
        caption:
          "Mobile hero - one gold line, two full-width actions, and the photograph carrying the mood",
        group: "Mobile",
        ground: "ink",
        ratio: "9/19",
      },
      {
        src: "/images/projects/drplawfirm/screen-mobile-menu.webp",
        alt: "DRP Law Firm mobile menu open: five navigation links and a consultation action over the dimmed page",
        caption:
          "Menu open - five links and the consultation action, over the dimmed page",
        group: "Mobile",
        ground: "ink",
        ratio: "9/19",
      },
      {
        kind: "brand",
        group: "Brand & tokens",
        caption:
          "The system in the browser - palette, type roles, and the component set, built from the same tokens as the site",
        note: "Four core colours and three typefaces. Gold is an accent and never a surface; body copy stays in Inter, and the serif is reserved for the sentence that has to land.",
        palette: [
          { name: "DRP Forest", hex: "#0E3934" },
          { name: "Deep forest", hex: "#092D29" },
          { name: "Muted sage", hex: "#648B85" },
          { name: "Soft sage", hex: "#E7EFEC" },
          { name: "Warm gold", hex: "#B68E41" },
          { name: "Warm white", hex: "#F8F8F4" },
        ],
        type: [
          { family: "Manrope", role: "Display & headings" },
          { family: "Inter", role: "Body & forms" },
          { family: "Newsreader", role: "Pull quotes & emphasis" },
        ],
      },
    ],
    caseStudy: {
      overview:
        "DRP Law Firm is a website direction and brand system for a boutique practice. A deep forest palette, editorial restraint, and a plain-language path from first enquiry to consultation - supported by a crest, 8 colour tokens, 11 components, and layouts for three breakpoints.",
      background:
        "Legal branding swings between old-fashioned crests and generic corporate blue. A boutique firm needs the opposite of both: something that looks built rather than drawn, credible on a letterhead, and warm enough for a first consultation.",
      problem:
        "A prospective client has to decide, in one scroll, whether this firm is serious and whether they can talk to it. The site has to carry authority and plain language at the same time, in English and Bahasa Indonesia.",
      goals: [
        "Build credibility without looking severe.",
        "Keep a single accent - gold - for the crest and hairlines only.",
        "Design desktop, tablet, and mobile from one token set.",
        "Leave firm facts as editable placeholders, not hard-coded copy.",
      ],
      process: [
        {
          title: "Identity",
          description:
            "A classical pillar holding D, R, and P inside the capital and the shaft, so the mark reads as one object rather than a monogram beside a symbol.",
        },
        {
          title: "Design system",
          description:
            "Eight colour tokens, one type scale, and 11 components. Gold is an accent and never a surface; ink and border live in the web tokens only.",
        },
        {
          title: "Website UI",
          description:
            "Desktop, tablet, and mobile layouts for the full landing page - hero, about the firm, practice areas, approach, and insights.",
        },
        {
          title: "Content model",
          description:
            "Editable placeholders for firm facts, practice areas, and insights, so the firm can update the site without a redesign.",
        },
        {
          title: "Bilingual",
          description:
            "The same structure carries English and Bahasa Indonesia, with the emphasis face reserved for the sentence that has to land.",
        },
      ],
      explorationTitle: "Screens & system",
      finalTitle: "Final UI",
      finalUiCaption:
        "One page, three breakpoints: the desktop splits copy and photograph, the tablet folds the nav into a menu and stacks the actions, and the phone carries the same hierarchy in a single column.",
      outcome:
        "The identity holds from letterhead to mobile header: a crest that reads as a pillar first, a monogram second, and 3 breakpoints, 11 components, and 8 colour tokens behind a site the firm can maintain.",
    },
  },
  {
    slug: "genproject",
    title: "Gen Project",
    category: "Logo & Brand Identity",
    tagline: "One G, drawn twice.",
    description:
      "A geometric identity for a design and handover studio: one monogram built from an outer blue arc and an inner orange stroke, so the mark reads as a letter before it reads as two colours.",
    tags: ["Logo Design", "Brand Identity", "Monogram", "Guideline"],
    image: "/images/projects/genproject.webp",
    imageWidth: 1920,
    imageHeight: 1080,
    imageAlt:
      "Gen Project cover: the blue and orange G monogram on a blueprint-blue grid, with the GEN PROJECT lockup, palette, and applications on paper, blue, and orange",
    role: "Logo, visual identity, guideline",
    timeline: "Identity system",
    kind: "logo",
    accent: "#0747B5",
    metrics: [
      { value: "1", label: "Mark" },
      { value: "2", label: "Strokes" },
      { value: "4", label: "Grounds" },
    ],
    type: {
      family: "Inter Tight",
      scale: "600 display · 400 body",
      note: "The wordmark is drawn rather than re-set, so the lockup keeps its proportions at any size.",
    },
    palette: [
      {
        name: "Blueprint blue",
        hex: "#0747B5",
        role: "Structure, headers, key surfaces",
        share: 35,
      },
      {
        name: "Signal orange",
        hex: "#F4771B",
        role: "Handover, marks, one call to action",
        share: 10,
      },
      {
        name: "Soft blue",
        hex: "#E8EEF8",
        role: "Panels, rows, quiet structure",
        share: 30,
      },
      {
        name: "Paper",
        hex: "#F4F6F9",
        role: "Drawings, documents, empty space",
        share: 25,
      },
    ],
    guideline: {
      theme: {
        ground: "#062E74",
        stage: "#F4F6F9",
        ink: "#F4F6F9",
        body: "#C9D6EE",
        muted: "#9DB0D0",
        line: "rgba(255,255,255,0.16)",
        grid: "rgba(255,255,255,0.06)",
        glow: "rgba(244,119,27,0.18)",
        accent: "#F4771B",
        panel: "#F4F6F9",
        panelInk: "#0B1F45",
        stageInk: "#0747B5",
        stageLine: "rgba(7,71,181,0.22)",
        stageMuted: "#7E8DAB",
        display: "'Inter Tight', ui-sans-serif, sans-serif",
        bodyFont: "'Inter', ui-sans-serif, sans-serif",
        mono: "'JetBrains Mono', ui-monospace, monospace",
      },
      label: "Identity guideline",
      year: "2026",
      lockup: "/images/projects/genproject/lockup-reverse.png",
      lockupAlt: "Gen Project reverse lockup",
      mark: "/images/projects/genproject/mark-do.png",
      markAlt:
        "Gen Project monogram: an outer blueprint-blue arc with an inner signal-orange stroke",
      markCaption: "Monogram · blue and orange on paper",
      clearSpace: "Clear space = x",
      headline: "One G, drawn twice.",
      intro:
        "An outer blue arc and an inner orange stroke share one counter, so the monogram reads as a letter before it reads as two colours.",
      notes: [
        {
          title: "One G, two strokes",
          body: "The blue arc opens at the top right; the orange stroke closes it from inside. The gap between them is the letter, not a seam.",
        },
        {
          title: "A key that turns",
          body: "The orange dot and bar sit in the opening like a key in a lock. Every project ends the same way: someone else can turn it.",
        },
        {
          title: "Blue to build, orange to hand over",
          body: "Blue carries structure and the long part of the work. Orange appears only at the point of delivery, so it never becomes decoration.",
        },
      ],
      quote: "A project is finished when someone else can run it.",
      rules:
        "The monogram holds at 16 px as an avatar and at 96 px on a site sign. The key is never redrawn, rotated or split from the arc.",
      formsNote: "4 approved forms · nothing else",
      forms: [
        {
          label: "01 · Primary",
          min: "Min 140 px",
          name: "Primary lockup",
          use: "On paper",
          bg: "#F4F6F9",
          ink: "#0B1F45",
          src: "/images/projects/genproject/lockup.png",
          imgClass: "w-[68%]",
        },
        {
          label: "02 · Reverse",
          min: "Min 140 px",
          name: "Reverse lockup",
          use: "On blueprint",
          bg: "#0747B5",
          ink: "#F4F6F9",
          src: "/images/projects/genproject/lockup.png",
          imgClass: "w-[68%]",
          filter: "brightness(0) invert(1)",
        },
        {
          label: "03 · Mark only",
          min: "Min 20 px",
          name: "Monogram",
          use: "Avatar · favicon",
          bg: "#E8EEF8",
          ink: "#0B1F45",
          src: "/images/projects/genproject/mark-do.png",
          imgClass: "h-[58%]",
        },
        {
          label: "04 · App icon",
          min: "1024 master",
          name: "App icon",
          use: "iOS · Android",
          bg: "#0747B5",
          ink: "#F4F6F9",
          src: "/images/projects/genproject/mark-do.png",
          imgClass: "h-[30px]",
          tile: "#F4F6F9",
        },
      ],
      colourTitle: "Core palette · 4 colours",
      colourRules:
        "Orange never becomes a background wash and blue never sits on orange. Keep the key small enough that it still reads as a handover.",
      typeTitle: "Drawn wordmark · text family",
      type: [
        {
          label: "Display",
          sample: "From brief to handover.",
          spec: "Inter Tight 700 · 44 / 44",
          size: 26,
          weight: 700,
          family: "display",
        },
        {
          label: "Title",
          sample: "Tower B · Phase 02",
          spec: "Semibold 600 · 18 / 24",
          size: 16,
          weight: 600,
          family: "display",
        },
        {
          label: "Body",
          sample:
            "One team, one timeline. Every drawing, approval and handover stays in the same file, so nothing has to be explained twice.",
          spec: "Inter 400 · 12.5 / 20",
          size: 12.5,
          weight: 400,
          family: "body",
        },
        {
          label: "Label",
          sample: "PRJ-04 · PHASE 02 · ON SITE",
          spec: "JetBrains Mono 500",
          size: 11,
          weight: 500,
          family: "mono",
        },
      ],
      typeNote:
        "The wordmark is drawn, not set: two strokes that never separate. Inter Tight carries display, Inter carries reading, and mono is kept for drawing numbers, phases and dates.",
      spacing: "8 pt spacing · radii 8 / 12 / 16 / 24 / pill",
    },
    caseStudy: {
      explorationTitle: "The Mark",
      finalTitle: "Colour & Type",
      overview:
        "Gen Project is an identity for a design and handover studio, built from a single monogram. An outer blue arc and an inner orange stroke share one counter, so the mark reads as a letter before it reads as two colours.",
      background:
        "A studio that hands projects over needs a mark that survives being next to many different client identities. It had to be structural rather than decorative, and it had to say something about the work: something is built, then someone else runs it.",
      problem:
        "The mark has to hold at 16 px as an avatar and at 96 px on a project sign, and it has to mean the same thing in one colour when print asks for it.",
      goals: [
        "Build the mark from one repeatable geometric rule.",
        "Keep both strokes legible at avatar size.",
        "Give each colour a job instead of decorating with it.",
        "Ship a guideline the studio can hand to any new project.",
      ],
      process: [
        {
          title: "Brief",
          description:
            "Defined the mark as a container for projects rather than a picture of one, which pointed toward an abstract letterform.",
        },
        {
          title: "Form studies",
          description:
            "The blue arc opens at the top right and the orange stroke closes it from inside; the gap between them is the letter, not a seam.",
        },
        {
          title: "A key that turns",
          description:
            "The orange dot and bar sit in the opening like a key in a lock. Every project ends the same way: someone else can turn it.",
        },
        {
          title: "Colour",
          description:
            "Blue carries structure and the long part of the work. Orange appears only at the point of delivery, so it never becomes decoration.",
        },
        {
          title: "Guideline",
          description:
            "Clear space, minimum sizes, four grounds, and the colour and type sheets - enough for any new project to apply the mark without asking.",
        },
      ],
      wireframes: ["Monogram", "Lockup", "Applications"],
      outcome:
        "The monogram holds at 16 px as an avatar and at 96 px on a site sign. The key is never redrawn, rotated, or split from the arc, and the guideline ships with the mark.",
    },
  },
  {
    slug: "soara",
    title: "Soara",
    category: "Logo & Brand Identity",
    tagline: "Two slashes, one voice.",
    description:
      "An identity for a product writing studio: two parallel strokes on the same angle, read as a comment mark in code - and as a voice that explains digital products in language people can use.",
    tags: ["Logo Design", "Brand Identity", "Verbal Identity", "Content"],
    image: "/images/projects/soara.webp",
    imageWidth: 1920,
    imageHeight: 1080,
    imageAlt:
      "Soara cover: the two-slash mark on a signal-green grid over ink, with the soara lockup, palette, and applications on paper, ink, and green",
    role: "Logo, verbal identity, content direction",
    timeline: "Identity system",
    kind: "logo",
    accent: "#01FE79",
    metrics: [
      { value: "2", label: "Slashes" },
      { value: "1", label: "Voice" },
      { value: "4", label: "Grounds" },
    ],
    type: {
      family: "DM Sans · JetBrains Mono",
      scale: "700 display · 600 title · 400 body · mono labels",
      note: "DM Sans carries display and reading; JetBrains Mono is kept for code, versions, handles, and build labels.",
    },
    palette: [
      { name: "Ink", hex: "#0B0D0C", role: "Stage, headers, dark ground", share: 45 },
      {
        name: "Signal green",
        hex: "#01FE79",
        role: "Mark, highlights, one action",
        share: 10,
      },
      {
        name: "Paper",
        hex: "#F5F7F4",
        role: "Long reading, docs, slides",
        share: 30,
      },
      {
        name: "Mist",
        hex: "#DDF4E4",
        role: "Panels, rows, quiet highlights",
        share: 15,
      },
    ],
    guideline: {
      theme: {
        ground: "#0B0D0C",
        stage: "#101613",
        ink: "#F5F7F4",
        body: "#C9D2CB",
        muted: "#8A968C",
        line: "rgba(255,255,255,0.12)",
        grid: "rgba(1,254,121,0.055)",
        glow: "rgba(1,254,121,0.13)",
        accent: "#01FE79",
        panel: "#F5F7F4",
        panelInk: "#0B0D0C",
        stageInk: "#F5F7F4",
        stageLine: "rgba(255,255,255,0.16)",
        stageMuted: "#8A968C",
        display: "'DM Sans', ui-sans-serif, sans-serif",
        bodyFont: "'DM Sans', ui-sans-serif, sans-serif",
        mono: "'JetBrains Mono', ui-monospace, monospace",
      },
      label: "Identity guideline",
      year: "2026",
      lockup: "/images/projects/soara/lockup-reverse.png",
      lockupAlt: "Soara reverse lockup",
      mark: "/images/projects/soara/mark-do.png",
      markAlt: "Soara mark: two signal-green slashes leaning the same way",
      markCaption: "Mark · signal green on ink",
      clearSpace: "Clear space = x",
      headline: "Two slashes, one voice.",
      intro:
        "Two parallel strokes on the same angle: a comment mark in code, and a voice that explains the work.",
      notes: [
        {
          title: "Two strokes, one angle",
          body: "Both parallelograms lean the same way. The gap between them keeps the mark from turning into a literal letter S.",
        },
        {
          title: "The comment mark",
          body: "In code, // opens a note. Soara starts where the product explains itself, in plain language rather than jargon.",
        },
        {
          title: "Neon on ink",
          body: "One signal green, on a near-black ground. It marks and highlights; it never becomes a paragraph or a full page.",
        },
      ],
      quote: "Every product starts as a comment.",
      rules:
        "The mark holds at 20 px as a favicon and at 96 px on signage. The slashes are never joined, rotated or recoloured.",
      formsNote: "4 approved forms · nothing else",
      forms: [
        {
          label: "01 · Primary",
          min: "Min 140 px",
          name: "Primary lockup",
          use: "On paper",
          bg: "#F5F7F4",
          ink: "#0B0D0C",
          src: "/images/projects/soara/lockup.png",
          imgClass: "w-[68%]",
        },
        {
          label: "02 · Reverse",
          min: "Min 140 px",
          name: "Reverse lockup",
          use: "On ink",
          bg: "#101613",
          ink: "#F5F7F4",
          src: "/images/projects/soara/lockup-reverse.png",
          imgClass: "w-[68%]",
        },
        {
          label: "03 · Mark only",
          min: "Min 20 px",
          name: "Mark",
          use: "Favicon · avatar",
          bg: "#101613",
          ink: "#F5F7F4",
          src: "/images/projects/soara/mark-do.png",
          imgClass: "h-[58%]",
        },
        {
          label: "04 · App icon",
          min: "1024 master",
          name: "App icon",
          use: "iOS · Android",
          bg: "#101613",
          ink: "#F5F7F4",
          src: "/images/projects/soara/icon-mark.png",
          imgClass: "h-[30px]",
          tile: "#01FE79",
        },
      ],
      colourTitle: "Core palette · 4 colours",
      colourRules:
        "Green never sets body copy and never fills a full page. On paper, a green accent becomes deep green so it stays readable.",
      typeTitle: "Drawn wordmark · 2 families",
      type: [
        {
          label: "Display",
          sample: "A voice for the product.",
          spec: "DM Sans 700 · 44 / 44",
          size: 26,
          weight: 700,
          family: "display",
        },
        {
          label: "Title",
          sample: "Kenalan dengan Docker",
          spec: "Semibold 600 · 18 / 24",
          size: 16,
          weight: 600,
          family: "display",
        },
        {
          label: "Body",
          sample:
            "Soara menjelaskan produk digital dengan bahasa yang bisa dipakai: tanpa istilah yang hanya dipahami tim sendiri.",
          spec: "Regular 400 · 12.5 / 20",
          size: 12.5,
          weight: 400,
          family: "body",
        },
        {
          label: "Label",
          sample: "// soara.id_ · BUILD 04",
          spec: "JetBrains Mono 500",
          size: 11,
          weight: 500,
          family: "mono",
        },
      ],
      typeNote:
        "The wordmark is drawn lowercase and tight, never re-set. DM Sans carries display and reading; JetBrains Mono is kept for code, versions, handles and build labels.",
      spacing: "8 pt spacing · radii 8 / 12 / 16 / pill",
    },
    caseStudy: {
      explorationTitle: "The Mark",
      finalTitle: "Colour & Type",
      overview:
        "Soara is a product writing studio, and its identity starts where the work does: in the comment. Two parallel strokes on the same angle read as a code comment and as a voice that explains a product in plain language.",
      background:
        "Documentation is usually written by the team, for the team. A studio that writes it for everyone needs a mark that signals explanation rather than authority - something closer to a note in the margin than a corporate stamp.",
      problem:
        "The mark has to work as a favicon and on signage, read in one colour on paper, and never turn into a literal letter S while doing it.",
      goals: [
        "Draw a mark that reads as punctuation, not a monogram.",
        "One neon accent on a near-black stage, plus paper for long reading.",
        "Keep the wordmark lowercase, tight, and drawn.",
        "Set a voice rule the studio can apply to every document.",
      ],
      process: [
        {
          title: "Brief",
          description:
            "Positioned the studio as the comment layer of a product: the part that explains what the build does and why.",
        },
        {
          title: "Form studies",
          description:
            "Both parallelograms lean the same way, and the gap between them keeps the mark from turning into a literal letter S.",
        },
        {
          title: "The comment mark",
          description:
            "In code, // opens a note. Soara starts where the product explains itself, in plain language rather than jargon.",
        },
        {
          title: "Colour",
          description:
            "One signal green on ink. It marks and highlights; it never becomes a paragraph or a full page. On paper the accent deepens so it stays readable.",
        },
        {
          title: "Guideline",
          description:
            "Clear space, minimum sizes, four grounds, colour and type sheets, and the verbal rules that make the mark mean something.",
        },
      ],
      wireframes: ["Mark", "Lockup", "Applications"],
      outcome:
        "The mark holds at 20 px as a favicon and at 96 px on signage. The slashes are never joined, rotated, or recoloured, and the studio ships one guideline for mark, colour, type, and voice.",
    },
  },
];

export const getProjectBySlug = (slug) =>
  projects.find((project) => project.slug === slug);

export const getNextProject = (slug) => {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return projects[0];
  return projects[(index + 1) % projects.length];
};
