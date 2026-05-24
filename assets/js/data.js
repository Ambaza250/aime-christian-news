const SITE = {
  name: "Aime Christian",
  tagline: "Murakaza neza kucyicaro gikuru cy'ibyegeranyo n'amakuru agezweho mu Rwanda no mumahanga.",
  author: "Aime Christian",
  email: "editorial@aimechristian.rw",
};

const categories = [
  { slug: "latest-news", label: "Latest News" },
  { slug: "rwanda", label: "Rwanda" },
  { slug: "international", label: "International" },
  { slug: "politics", label: "Politics" },
  { slug: "economy", label: "Ubukungu" },
  { slug: "history", label: "Amateka" },
  { slug: "technology", label: "Ikoranabuhanga" },
  { slug: "society", label: "Imibereho Myiza" },
  { slug: "entertainment", label: "Ibyamamare" },
  { slug: "security-military", label: "Umutekano & Igisirikare" },
  { slug: "diplomacy", label: "Diplomacy" },
  { slug: "opinion", label: "Opinion" },
];

const articles = [
  {
    slug: "rwanda-documentary-archives",
    title: "Inside Rwanda's growing documentary archives",
    category: "rwanda",
    excerpt: "Aime Christian explores how film records are preserving memory, testimony, and the changing face of Rwanda.",
    image: "https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=1200&q=80",
    author: "Aime Christian",
    date: "May 24, 2026",
    featured: true,
    tags: ["Documentary", "Rwanda", "Culture"],
    video: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    content: [
      "Mu gihe u Rwanda rukomeje kwandika amateka yarwo mu buryo bugezweho, ibyegeranyo bya filime byahindutse ububiko bw'ubuhamya, ubushakashatsi, n'inkuru zituma abaturage bumva aho igihugu kigeze.",
      "For independent documentary makers, the task is no longer only filming events. It is also building context, preserving voices, and creating public records that can be revisited by students, researchers, and communities.",
      "Aime Christian says the next stage is collaboration between journalists, historians, archivists, and digital platforms so that important footage does not disappear in private hard drives."
    ],
  },
  {
    slug: "kigali-digital-economy",
    title: "Kigali startups push digital services into a new phase",
    category: "economy",
    excerpt: "From payments to logistics, young companies are reshaping how small businesses reach customers.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    author: "Grace Uwera",
    date: "May 23, 2026",
    featured: true,
    tags: ["Business", "Kigali", "Innovation"],
    content: [
      "Kigali's digital economy is moving from pilot projects to everyday services used by traders, transporters, schools, and creative businesses.",
      "Abakora ubucuruzi buciriritse bavuga ko ikoranabuhanga ribafasha kumenya abakiriya, kwishyura vuba, no kubika amakuru y'ibicuruzwa.",
      "Analysts say the next challenge is affordable internet, stronger data protection, and practical training outside the capital."
    ],
  },
  {
    slug: "eac-border-security",
    title: "EAC border security talks focus on trade corridors",
    category: "security-military",
    excerpt: "Regional officials say security coordination must protect both citizens and cross-border commerce.",
    image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=1200&q=80",
    author: "Eric Nshimiyimana",
    date: "May 22, 2026",
    featured: true,
    tags: ["Security", "EAC", "Trade"],
    content: [
      "Officials from the East African Community have renewed calls for intelligence sharing and coordinated border management across major trade corridors.",
      "Umutekano w'imipaka ufitanye isano n'ubukungu, kuko ubucuruzi bwambukiranya imipaka bukenera icyizere, inzira zizewe, n'amabwiriza asobanutse.",
      "The discussions also covered migration services, customs systems, and rapid communication during emergencies."
    ],
  },
  {
    slug: "rwanda-heritage-memory",
    title: "Amateka: uko urubyiruko rugaruka ku murage w'u Rwanda",
    category: "history",
    excerpt: "Museums, oral history, and digital storytelling are helping young Rwandans engage with national heritage.",
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1200&q=80",
    author: "Diane Mukamana",
    date: "May 21, 2026",
    featured: false,
    tags: ["History", "Youth", "Heritage"],
    content: [
      "Urubyiruko rwinshi ruri gukoresha amashusho, amafoto, n'ibiganiro kugira ngo rusobanukirwe amateka y'u Rwanda mu buryo buhuza ubuhamya n'ikoranabuhanga.",
      "Schools and community groups are increasingly visiting museums, memorials, and cultural sites as part of practical learning.",
      "Researchers argue that heritage work becomes stronger when young people are invited to ask questions and document local stories."
    ],
  },
  {
    slug: "diaspora-diplomacy-briefing",
    title: "Rwanda's diaspora diplomacy expands through culture",
    category: "diplomacy",
    excerpt: "Embassies and community leaders are using cultural events to strengthen Rwanda's international presence.",
    image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=80",
    author: "Jean Paul Karekezi",
    date: "May 20, 2026",
    featured: false,
    tags: ["Diplomacy", "Diaspora", "Culture"],
    content: [
      "Rwanda's diplomatic outreach increasingly includes artists, filmmakers, entrepreneurs, and students living abroad.",
      "Abanyarwanda baba hanze bavuga ko ibikorwa by'umuco bituma bamenyekanisha igihugu kandi bigafasha abana babo gukomeza kumva ururimi n'indangagaciro.",
      "Diplomats say cultural visibility can complement investment promotion and formal political engagement."
    ],
  },
  {
    slug: "youth-film-makers",
    title: "Young filmmakers bring local stories to global screens",
    category: "entertainment",
    excerpt: "A new generation is mixing Kinyarwanda storytelling with international production standards.",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1200&q=80",
    author: "Aime Christian",
    date: "May 19, 2026",
    featured: false,
    tags: ["Film", "Youth", "Creative Industry"],
    video: "https://www.youtube.com/embed/ysz5S6PUM-U",
    content: [
      "Rwanda's young filmmakers are experimenting with short documentaries, social media series, and festival-ready films.",
      "Bavuga ko inkuru zo mu miryango, mu mashuri, no mu mihanda ya Kigali zishobora kugera ku isi yose iyo zikoze neza kandi zubahiriza umwimerere.",
      "Training, equipment access, and distribution remain the biggest barriers, but the appetite for local visual storytelling is rising."
    ],
  },
  {
    slug: "ai-kinyarwanda-newsrooms",
    title: "How AI tools could support Kinyarwanda newsrooms",
    category: "technology",
    excerpt: "Editors are testing transcription, translation, and archive search while guarding against errors.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    author: "Patrick Ishimwe",
    date: "May 18, 2026",
    featured: false,
    tags: ["AI", "Media", "Kinyarwanda"],
    content: [
      "AI tools are beginning to help Rwandan newsrooms transcribe interviews, summarize documents, and organize archives.",
      "Ariko abanyamakuru bavuga ko ikoranabuhanga rigomba kugenzurwa n'umuntu, cyane cyane mu nkuru zifite ingaruka ku mutekano, ubuzima, cyangwa amategeko.",
      "The most useful systems will be those that understand Kinyarwanda context and can cite sources clearly."
    ],
  },
  {
    slug: "cooperatives-rural-growth",
    title: "Cooperatives drive rural income as markets evolve",
    category: "economy",
    excerpt: "Farmers are seeking better storage, transport, and direct buyers to improve household earnings.",
    image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80",
    author: "Claudine Nyinawumuntu",
    date: "May 17, 2026",
    featured: false,
    tags: ["Agriculture", "Cooperatives", "Markets"],
    content: [
      "Rural cooperatives remain a central engine for household income, especially where farmers can negotiate prices together.",
      "Abahinzi bavuga ko ububiko bugezweho, imihanda myiza, n'amasoko yizewe ari byo byongera agaciro k'umusaruro.",
      "Economists say stronger cooperative management can help communities move beyond seasonal income."
    ],
  },
  {
    slug: "peacekeeping-frontline",
    title: "Rwandan peacekeepers praised for civilian protection",
    category: "security-military",
    excerpt: "Recent field reports highlight discipline, rapid response, and community engagement.",
    image: "https://images.unsplash.com/photo-1519074069444-1ba4fff66d16?auto=format&fit=crop&w=1200&q=80",
    author: "Samuel Mugabo",
    date: "May 16, 2026",
    featured: false,
    tags: ["Peacekeeping", "Military", "Africa"],
    content: [
      "Rwandan peacekeepers continue to receive attention for their role in civilian protection missions.",
      "Abasesenguzi bavuga ko imyitwarire myiza, amahugurwa, no gukorana n'abaturage bituma ubutumwa bw'amahoro bugira icyizere.",
      "The work remains difficult, especially in areas where humanitarian needs and security threats overlap."
    ],
  },
  {
    slug: "music-cinema-kigali",
    title: "Kigali weekend: music, cinema, and celebrity moments",
    category: "entertainment",
    excerpt: "A roundup of cultural events, film screenings, and rising stars to watch this week.",
    image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=80",
    author: "Nadia Keza",
    date: "May 15, 2026",
    featured: false,
    tags: ["Music", "Cinema", "Celebrities"],
    content: [
      "Kigali's entertainment calendar is filling with live music, documentary screenings, and celebrity appearances.",
      "Abakunzi b'imyidagaduro bafite amahitamo menshi, kuva ku bitaramo bito kugeza ku nama zihuza abahanzi n'abashoramari.",
      "Organizers say consistent venues and better ticketing systems are helping the sector mature."
    ],
  },
  {
    slug: "africa-climate-summit",
    title: "African climate talks call for finance that reaches communities",
    category: "international",
    excerpt: "Delegates say adaptation funding must support farmers, cities, and vulnerable households.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
    author: "Moses Habimana",
    date: "May 14, 2026",
    featured: false,
    tags: ["Climate", "Africa", "Finance"],
    content: [
      "African climate negotiators are pushing for finance mechanisms that reach local communities more quickly.",
      "Ibihugu bya Afurika bivuga ko imihindagurikire y'ibihe igira ingaruka ku buhinzi, amazi, ubuzima, n'ibikorwa remezo.",
      "Experts say transparent funding and measurable impact will be central to the next round of climate action."
    ],
  },
  {
    slug: "opinion-documentary-truth",
    title: "Opinion: Documentary work must protect truth and dignity",
    category: "opinion",
    excerpt: "Visual journalism has power, but that power demands consent, context, and editorial courage.",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80",
    author: "Aime Christian",
    date: "May 13, 2026",
    featured: false,
    tags: ["Opinion", "Documentary", "Ethics"],
    content: [
      "A documentary camera can reveal what words alone cannot carry, but it can also distort if handled without discipline.",
      "Umunyamakuru ukora amashusho agomba kubaha uwatanze ubuhamya, gusobanura aho amakuru yavuye, no kwirinda gukora inkuru zigamije amarangamutima gusa.",
      "Truth in documentary work is built through patience: listening before filming, verifying before publishing, and remembering that every frame affects real people."
    ],
  },
];

const users = [
  { id: "aime-admin", username: "aime", password: "campIO1!", name: "Aime Christian", role: "Main Admin", email: "aime@aimechristian.rw", status: "active" },
  { id: "grace-uwera", username: "grace", password: "news2026", name: "Grace Uwera", role: "Economy Journalist", email: "grace@aimechristian.rw", status: "active" },
  { id: "eric-nshimiyimana", username: "eric", password: "security2026", name: "Eric Nshimiyimana", role: "Security Analyst", email: "eric@aimechristian.rw", status: "active" },
  { id: "nadia-keza", username: "nadia", password: "culture2026", name: "Nadia Keza", role: "Entertainment Journalist", email: "nadia@aimechristian.rw", status: "active" },
  { id: "patrick-ishimwe", username: "patrick", password: "tech2026", name: "Patrick Ishimwe", role: "Technology Reporter", email: "patrick@aimechristian.rw", status: "active" },
];

const database = {
  site: SITE,
  categories,
  articles,
  users,
  journalists: users,
  comments: [],
  newsletterSubscribers: [],
  settings: {
    databaseVersion: "1.0.0",
    provider: "local-json",
    firebaseReady: true,
  },
};
