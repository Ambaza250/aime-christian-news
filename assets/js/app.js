const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function pathToRoot() {
  return document.body.dataset.root || ".";
}

const ROOT = pathToRoot();
const route = (path) => `${ROOT}/${path}`.replace(/^\.\//, "./");

function logoMarkup() {
  return `
    <a href="${route("index.html")}" class="flex items-center gap-3" aria-label="Aime Christian home">
      <span class="grid h-12 w-12 place-items-center rounded-sm bg-[#002f6c] text-white shadow-sm">
        <span class="relative block h-6 w-7 border-2 border-white">
          <span class="absolute -right-2 top-1 h-4 w-2 rounded-r-full border-2 border-white border-l-0"></span>
          <span class="absolute -bottom-1 left-2 h-1 w-4 bg-[#d71920]"></span>
        </span>
      </span>
      <span>
        <span class="font-news block text-2xl font-bold leading-none tracking-tight text-white">Aime</span>
        <span class="block text-sm font-extrabold uppercase tracking-[0.18em] text-[#d71920]">Christian</span>
      </span>
    </a>
  `;
}

function navMarkup() {
  const navItems = categories.filter((c) => c.slug !== "latest-news").map((cat) => `
    <a class="whitespace-nowrap border-b-2 border-transparent px-1 py-4 text-sm font-bold text-slate-800 hover:border-[#d71920] hover:text-[#002f6c] dark:text-slate-100" href="${route(`category/${cat.slug}/index.html`)}">${cat.label}</a>
  `).join("");

  return `
    <header class="sticky top-0 z-40 bg-slate-950/95 shadow-sm backdrop-blur">
      <div class="bg-[#071d3a] text-white">
        <div class="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs md:text-sm">
          <p class="hidden md:block">${new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}</p>
          <div class="flex min-w-0 flex-1 items-center gap-3 md:mx-8">
            <span class="shrink-0 rounded-sm bg-[#d71920] px-2 py-1 text-[10px] font-black uppercase tracking-wide">Breaking</span>
            <div class="overflow-hidden">
            <div class="ticker flex w-max gap-8 text-slate-100" id="top-ticker">
                <span>Loading breaking news...</span>
              </div>

            </div>
          </div>
        </div>
      </div>
      <div class="brand-rule bg-slate-950">
        <div class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4">
          ${logoMarkup()}
          <p class="hidden max-w-xl text-center text-sm font-semibold leading-6 text-slate-300 lg:block">${SITE.tagline}</p>
          <div class="flex items-center gap-2">
            <button data-search-open class="focus-ring grid h-10 w-10 place-items-center rounded-sm border border-slate-700 text-white hover:bg-slate-800" aria-label="Open search">
              <i data-lucide="search" class="h-5 w-5"></i>
            </button>
            <button data-subscribe-open class="focus-ring hidden rounded-sm bg-[#d71920] px-4 py-2 text-sm font-extrabold text-white hover:bg-[#b9151b] sm:inline-flex">Subscribe</button>
            <button data-menu-open class="focus-ring grid h-10 w-10 place-items-center rounded-sm border border-slate-700 text-white lg:hidden" aria-label="Open menu">
              <i data-lucide="menu" class="h-5 w-5"></i>
            </button>
          </div>
        </div>
      </div>
      <nav class="hidden border-b border-slate-800 bg-slate-950 lg:block">
        <div class="mx-auto flex max-w-7xl gap-5 overflow-x-auto px-4">
          <a class="whitespace-nowrap border-b-2 border-[#d71920] px-1 py-4 text-sm font-black text-white" href="${route("index.html")}">Home</a>
          ${navItems}
        </div>
      </nav>
      <div data-mobile-menu class="hidden border-b border-slate-800 bg-slate-950 p-4 lg:hidden">
        <div class="grid gap-2">
          <a class="py-2 font-bold" href="${route("index.html")}">Home</a>
          ${categories.map((cat) => `<a class="py-2 font-bold" href="${route(`category/${cat.slug}/index.html`)}">${cat.label}</a>`).join("")}
          <a class="py-2 font-bold" href="${route("journalist/index.html")}">Journalist Portal</a>
          <a class="py-2 font-bold" href="${route("admin/index.html")}">Main Admin</a>
        </div>
      </div>
    </header>
    <div data-search-panel class="fixed inset-x-0 top-0 z-50 hidden bg-slate-950 p-4 shadow-2xl">
      <div class="mx-auto flex max-w-4xl gap-3">
        <input data-search-input class="focus-ring h-12 flex-1 rounded-sm border border-slate-300 px-4 text-base" placeholder="Search Rwanda, politics, documentaries..." />
        <button data-search-close class="focus-ring rounded-sm bg-[#002f6c] px-4 font-bold text-white">Close</button>
      </div>
      <div data-search-results class="mx-auto mt-4 grid max-w-4xl gap-3"></div>
    </div>
  `;
}

function footerMarkup() {
  return `
    <footer class="mt-16 bg-[#071d3a] text-white">
      <div class="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-[1.2fr_1fr_1fr_1fr]">
        <div>
          ${logoMarkup().replaceAll("text-[#002f6c] dark:text-white", "text-white")}
          <p class="mt-5 max-w-sm text-sm leading-7 text-slate-300">${SITE.tagline}</p>
          <div class="mt-5 flex gap-3">
            ${[
              ["Facebook", "f"],
              ["YouTube", "YT"],
              ["X", "X"],
              ["TikTok", "TT"],
            ].map(([label, mark]) => `<a class="grid h-9 min-w-9 place-items-center rounded-sm bg-white/10 px-2 text-xs font-black hover:bg-[#d71920]" href="#" aria-label="${label}">${mark}</a>`).join("")}
          </div>
        </div>
        <div>
          <h3 class="text-sm font-black uppercase tracking-wide text-white">Sections</h3>
          <div class="mt-4 grid gap-2 text-sm text-slate-300">
            ${categories.slice(1, 7).map((cat) => `<a href="${route(`category/${cat.slug}/index.html`)}" class="hover:text-white">${cat.label}</a>`).join("")}
          </div>
        </div>
        <div>
          <h3 class="text-sm font-black uppercase tracking-wide text-white">Company</h3>
          <div class="mt-4 grid gap-2 text-sm text-slate-300">
            <a href="${route("about/index.html")}" class="hover:text-white">About Us</a>
            <a href="${route("subscribe/index.html")}" class="hover:text-white">Subscribe</a>
            <a href="${route("contact/index.html")}" class="hover:text-white">Contact</a>
            <a href="${route("privacy/index.html")}" class="hover:text-white">Privacy Policy</a>
            <a href="${route("journalist/index.html")}" class="hover:text-white">Journalist Portal</a>
            <a href="${route("admin/index.html")}" class="hover:text-white">Main Admin</a>
          </div>
        </div>
        <div>
          <h3 class="text-sm font-black uppercase tracking-wide text-white">Newsletter</h3>
          <p class="mt-4 text-sm leading-7 text-slate-300">Get the day’s documentary notes, national briefings, and analysis.</p>
          <form class="mt-4 flex gap-2" data-newsletter-form>
            <input class="focus-ring min-w-0 flex-1 rounded-sm border border-white/20 bg-white/10 px-3 py-2 text-sm text-white placeholder:text-slate-400" placeholder="Email address" type="email" required />
            <button class="rounded-sm bg-[#d71920] px-3 text-sm font-black text-white">Join</button>
          </form>
        </div>
      </div>
      <div class="border-t border-white/10 py-4 text-center text-xs text-slate-400">Copyright © 2026 Aime Christian. All rights reserved.</div>
    </footer>
  `;
}

function shell() {
  $("[data-header]").innerHTML = navMarkup();
  $("[data-footer]").innerHTML = footerMarkup();
  lucide.createIcons();
  bindGlobal();
}

function articleCard(article, large = false) {
  return `
    <article class="surface group border border-slate-200 bg-white dark:border-slate-800 ${large ? "" : "card-shadow"}">
      <a href="${route(`article/index.html?slug=${article.slug}`)}" class="block overflow-hidden">
        <img class="${large ? "h-[360px]" : "h-48"} w-full object-cover transition duration-300 group-hover:scale-105" src="${article.image}" alt="${article.title}">
      </a>
      <div class="p-4">
        <a href="${route(`category/${article.category}/index.html`)}" class="text-xs font-black uppercase tracking-wide text-[#d71920]">${categoryLabel(article.category)}</a>
        <h3 class="font-news mt-2 ${large ? "text-3xl" : "text-xl"} font-bold leading-tight">
          <a href="${route(`article/index.html?slug=${article.slug}`)}" class="hover:text-[#002f6c] dark:hover:text-blue-200">${article.title}</a>
        </h3>
        <p class="muted-text mt-3 text-sm leading-6 text-slate-600">${article.excerpt}</p>
        <div class="mt-4 flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
          <span>${article.author}</span>
          <span>${article.date}</span>
        </div>
      </div>
    </article>
  `;
}

function categoryLabel(slug) {
  return categories.find((c) => c.slug === slug)?.label || "News";
}

function articleTime(article) {
  return article.createdAtMs || Date.parse(article.date) || 0;
}

function newestArticles(items = articles) {
  return [...items].sort((a, b) => articleTime(b) - articleTime(a));
}

function renderHome() {
  const ordered = newestArticles();
  const featured = ordered.filter((a) => a.featured).length ? ordered.filter((a) => a.featured).slice(0, 4) : ordered.slice(0, 4);
  const latest = ordered.slice(0, 6);
  const byCategory = (slug) => newestArticles(articles.filter((a) => a.category === slug)).slice(0, 3);

  $("#app").innerHTML = `
    <section class="surface bg-white dark:bg-slate-950">
      <div class="mx-auto grid max-w-7xl gap-6 px-4 py-8 lg:grid-cols-[1.5fr_0.9fr]">
        <div class="relative min-h-[520px] overflow-hidden bg-slate-900">
          ${featured.map((article, index) => `
            <article class="hero-slide absolute inset-0 ${index === 0 ? "active" : ""}" data-slide>
              <img class="h-full w-full object-cover opacity-70" src="${article.image}" alt="${article.title}">
              <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/60 to-transparent p-6 text-white md:p-10">
                <a href="${route(`category/${article.category}/index.html`)}" class="inline-flex rounded-sm bg-[#d71920] px-3 py-1 text-xs font-black uppercase">${categoryLabel(article.category)}</a>
                <h1 class="font-news mt-4 max-w-3xl text-3xl font-bold leading-tight md:text-5xl"><a href="${route(`article/index.html?slug=${article.slug}`)}">${article.title}</a></h1>
                <p class="mt-4 max-w-2xl text-base leading-7 text-slate-200">${article.excerpt}</p>
              </div>
            </article>
          `).join("")}
          <div class="absolute right-5 top-5 flex gap-2">
            <button data-slide-prev class="grid h-10 w-10 place-items-center rounded-sm bg-white/90 text-[#002f6c]"><i data-lucide="chevron-left"></i></button>
            <button data-slide-next class="grid h-10 w-10 place-items-center rounded-sm bg-white/90 text-[#002f6c]"><i data-lucide="chevron-right"></i></button>
          </div>
        </div>
        <aside class="grid gap-4">
          <div class="border-l-4 border-[#d71920] bg-white p-4 dark:bg-slate-900">
            <h2 class="font-news text-2xl font-bold">Top Stories</h2>
          </div>
          ${latest.slice(1, 5).map((article) => `
            <a href="${route(`article/index.html?slug=${article.slug}`)}" class="surface grid grid-cols-[120px_1fr] gap-4 border border-slate-200 bg-white p-3 hover:border-[#d71920] dark:border-slate-800 dark:bg-slate-900">
              <img class="h-24 w-full object-cover" src="${article.image}" alt="${article.title}">
              <span>
                <span class="text-xs font-black uppercase text-[#d71920]">${categoryLabel(article.category)}</span>
                <strong class="font-news mt-1 block text-base leading-snug">${article.title}</strong>
                <span class="mt-2 block text-xs text-slate-500">${article.date}</span>
              </span>
            </a>
          `).join("")}
        </aside>
      </div>
    </section>
    ${section("Latest News", latest, "latest-news")}
    <section class="mx-auto grid max-w-7xl gap-8 px-4 py-8 lg:grid-cols-3">
      ${["rwanda", "international", "politics"].map((slug) => miniSection(slug, byCategory(slug).length ? byCategory(slug) : latest.slice(0, 3))).join("")}
    </section>
    ${section("Documentary & Video Highlights", articles.filter((a) => a.video), "entertainment", true)}
    <section class="mx-auto grid max-w-7xl gap-8 px-4 py-8 lg:grid-cols-2">
      ${miniSection("economy", byCategory("economy"))}
      ${miniSection("history", byCategory("history"))}
      ${miniSection("technology", byCategory("technology"))}
      ${miniSection("security-military", byCategory("security-military"))}
      ${miniSection("diplomacy", byCategory("diplomacy"))}
      ${miniSection("opinion", byCategory("opinion"))}
    </section>
    ${newsletterBox()}
  `;
  bindSlider();
  lucide.createIcons();
}

function section(title, items, slug, video = false) {
  return `
    <section class="mx-auto max-w-7xl px-4 py-8">
      <div class="mb-5 flex items-end justify-between border-b-2 border-slate-200 pb-3 dark:border-slate-800">
        <h2 class="font-news text-3xl font-bold">${title}</h2>
        <a class="text-sm font-black uppercase text-[#d71920]" href="${route(`category/${slug}/index.html`)}">View all</a>
      </div>
      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        ${items.map((article) => video ? videoCard(article) : articleCard(article)).join("")}
      </div>
    </section>
  `;
}

function miniSection(slug, items) {
  return `
    <section class="surface border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
      <div class="mb-4 flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
        <h2 class="font-news text-2xl font-bold">${categoryLabel(slug)}</h2>
        <a class="text-xs font-black uppercase text-[#d71920]" href="${route(`category/${slug}/index.html`)}">More</a>
      </div>
      <div class="grid gap-4">
        ${items.map((article, index) => `
          <a class="${index === 0 ? "grid gap-3" : "grid grid-cols-[96px_1fr] gap-3 border-t border-slate-100 pt-4 dark:border-slate-800"}" href="${route(`article/index.html?slug=${article.slug}`)}">
            <img class="${index === 0 ? "h-44" : "h-20"} w-full object-cover" src="${article.image}" alt="${article.title}">
            <span>
              <strong class="font-news block leading-tight">${article.title}</strong>
              <span class="muted-text mt-1 block text-xs text-slate-500">${article.date}</span>
            </span>
          </a>
        `).join("")}
      </div>
    </section>
  `;
}

function videoCard(article) {
  return `
    <article class="surface border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div class="aspect-video">
        <iframe class="h-full w-full" src="${article.video}" title="${article.title}" allowfullscreen loading="lazy"></iframe>
      </div>
      <div class="p-4">
        <span class="text-xs font-black uppercase text-[#d71920]">Video</span>
        <h3 class="font-news mt-2 text-xl font-bold"><a href="${route(`article/index.html?slug=${article.slug}`)}">${article.title}</a></h3>
      </div>
    </article>
  `;
}

function newsletterBox() {
  return `
    <section class="mx-auto max-w-7xl px-4 py-8">
      <div class="grid gap-6 bg-[#002f6c] p-8 text-white md:grid-cols-[1fr_0.9fr] md:p-10">
        <div>
          <p class="text-sm font-black uppercase tracking-wide text-red-200">Newsletter</p>
          <h2 class="font-news mt-2 text-3xl font-bold">Receive a sharper Rwanda briefing every week.</h2>
          <p class="mt-3 max-w-2xl leading-7 text-blue-100">Documentary notes, verified news, analysis, and behind-the-scenes reporting from Aime Christian.</p>
        </div>
        <form class="flex flex-col gap-3 sm:flex-row md:self-center" data-newsletter-form>
          <input class="focus-ring min-h-12 flex-1 rounded-sm border border-white/30 bg-white px-4 text-slate-900" type="email" placeholder="Your email address" required>
          <button class="rounded-sm bg-[#d71920] px-6 font-black text-white">Subscribe</button>
        </form>
      </div>
    </section>
  `;
}

function getSlug(kind) {
  const parts = location.pathname.split("/").filter(Boolean);
  const index = parts.indexOf(kind);
  const pathSlug = index >= 0 ? parts[index + 1] : "";
  return pathSlug && !pathSlug.includes(".") ? pathSlug : new URLSearchParams(location.search).get("slug");
}

function renderCategory() {
  const slug = getSlug("category") || "latest-news";
  const cat = categories.find((c) => c.slug === slug) || categories[0];
  const items = slug === "latest-news" ? newestArticles() : newestArticles(articles.filter((a) => a.category === slug));
  $("#app").innerHTML = `
    <section class="surface bg-white py-10 dark:bg-slate-950">
      <div class="mx-auto max-w-7xl px-4">
        <p class="text-sm font-black uppercase text-[#d71920]">Aime Christian News</p>
        <h1 class="font-news mt-2 text-4xl font-bold md:text-5xl">${cat.label}</h1>
        <p class="muted-text mt-4 max-w-2xl text-slate-600">Curated stories, analysis, documentary notes, and verified reporting from this desk.</p>
      </div>
    </section>
    <section class="mx-auto grid max-w-7xl gap-6 px-4 py-8 md:grid-cols-2 lg:grid-cols-3">
      ${(items.length ? items : articles.slice(0, 6)).map((article) => articleCard(article)).join("")}
    </section>
  `;
}

function renderArticle() {
  const slug = getSlug("article") || articles[0].slug;
  const article = articles.find((a) => a.slug === slug) || articles[0];
  const related = articles.filter((a) => a.category === article.category && a.slug !== article.slug).slice(0, 3);
  $("#app").innerHTML = `
    <article class="surface bg-white dark:bg-slate-950">
      <div class="mx-auto max-w-4xl px-4 py-10">
        <a href="${route(`category/${article.category}/index.html`)}" class="text-sm font-black uppercase text-[#d71920]">${categoryLabel(article.category)}</a>
        <h1 class="font-news mt-3 text-4xl font-bold leading-tight md:text-6xl">${article.title}</h1>
        <p class="muted-text mt-5 text-xl leading-8 text-slate-600">${article.excerpt}</p>
        <div class="mt-6 flex flex-wrap items-center gap-4 border-y border-slate-200 py-4 text-sm text-slate-600 dark:border-slate-800 dark:text-slate-300">
          <span class="font-bold text-slate-900 dark:text-white">${article.author}</span>
          <span>${article.date}</span>
          <div class="ml-auto flex gap-2">
            ${["send", "message-circle", "mail", "link"].map((icon) => `<button class="grid h-9 w-9 place-items-center rounded-sm border border-slate-200 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800" aria-label="Share"><i data-lucide="${icon}" class="h-4 w-4"></i></button>`).join("")}
          </div>
        </div>
      </div>
      <img class="mx-auto h-[520px] w-full max-w-7xl object-cover px-4" src="${article.image}" alt="${article.title}">
      <div class="mx-auto grid max-w-7xl gap-10 px-4 py-10 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div>
          ${article.video ? `<div class="mb-8 aspect-video"><iframe class="h-full w-full" src="${article.video}" title="${article.title}" allowfullscreen></iframe></div>` : ""}
          <div class="article-body max-w-3xl text-lg">${article.content.map((p) => `<p>${p}</p>`).join("")}</div>
          <div class="mt-8 flex flex-wrap gap-2">${article.tags.map((tag) => `<span class="rounded-sm bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">#${tag}</span>`).join("")}</div>
          <section class="mt-10 border-t border-slate-200 pt-8 dark:border-slate-800">
            <h2 class="font-news text-2xl font-bold">Comments</h2>
            <form class="mt-4 grid gap-3">
              <input class="focus-ring rounded-sm border border-slate-300 px-4 py-3" placeholder="Your name">
              <textarea class="focus-ring min-h-28 rounded-sm border border-slate-300 px-4 py-3" placeholder="Join the discussion"></textarea>
              <button type="button" class="w-fit rounded-sm bg-[#002f6c] px-5 py-3 font-black text-white">Post Comment</button>
            </form>
          </section>
        </div>
        <aside>
          <div class="sticky top-36">
            <h2 class="font-news border-b-2 border-[#d71920] pb-3 text-2xl font-bold">Related Articles</h2>
            <div class="mt-5 grid gap-4">${(related.length ? related : articles.slice(0, 3)).map((item) => articleCard(item)).join("")}</div>
          </div>
        </aside>
      </div>
    </article>
  `;
  lucide.createIcons();
}

function renderPage(type) {
  const content = {
    about: {
      title: "About Aime Christian",
      body: "Aime Christian is a Rwandan independent documentary maker and digital publisher focused on verified news, public memory, social change, and visual storytelling. This platform brings together documentaries, analysis, interviews, and daily briefings in Kinyarwanda and English.",
    },
    subscribe: {
      title: "Subscribe",
      body: "Become part of a focused readership that values independent documentary journalism. Subscribers receive weekly editorial notes, video highlights, early documentary releases, and special analysis briefings.",
    },
    contact: {
      title: "Contact",
      body: "Send story ideas, documentary leads, corrections, and partnership requests. Editorial desk: editorial@aimechristian.rw. Kigali, Rwanda.",
    },
    privacy: {
      title: "Privacy Policy",
      body: "We collect only the information needed to deliver newsletters, respond to messages, and improve the reader experience. We do not sell personal data. You can unsubscribe from email updates at any time.",
    },
  }[type];

  $("#app").innerHTML = `
    <section class="surface bg-white py-12 dark:bg-slate-950">
      <div class="mx-auto max-w-4xl px-4">
        <p class="text-sm font-black uppercase text-[#d71920]">Aime Christian</p>
        <h1 class="font-news mt-2 text-5xl font-bold">${content.title}</h1>
        <p class="muted-text mt-6 text-lg leading-8 text-slate-600">${content.body}</p>
        ${type === "subscribe" ? newsletterBox() : ""}
        ${type === "contact" ? contactForm() : ""}
      </div>
    </section>
  `;
}

function contactForm() {
  return `
    <form class="mt-8 grid gap-4">
      <input class="focus-ring rounded-sm border border-slate-300 px-4 py-3" placeholder="Name">
      <input class="focus-ring rounded-sm border border-slate-300 px-4 py-3" placeholder="Email">
      <textarea class="focus-ring min-h-36 rounded-sm border border-slate-300 px-4 py-3" placeholder="Message"></textarea>
      <button type="button" class="w-fit rounded-sm bg-[#d71920] px-6 py-3 font-black text-white">Send Message</button>
    </form>
  `;
}

async function hydrateFromDatabase() {
  if (!window.FirebaseDB?.loadSiteData) return;

  try {
    const remote = await window.FirebaseDB.loadSiteData();
    if (remote.categories?.length) categories.splice(0, categories.length, ...remote.categories);
    if (remote.articles?.length) articles.splice(0, articles.length, ...remote.articles);
    if (remote.users?.length) users.splice(0, users.length, ...remote.users);
  } catch (error) {
    console.warn("Firebase data unavailable; using local database seed.", error);
  }
}

function adminStatus(message, tone = "info") {
  const target = $("[data-admin-status]");
  if (!target) return;
  const tones = {
    info: "border-blue-400/40 bg-blue-400/10 text-blue-100",
    success: "border-emerald-400/40 bg-emerald-400/10 text-emerald-100",
    error: "border-red-400/40 bg-red-400/10 text-red-100",
  };
  target.className = `rounded-sm border px-4 py-3 text-sm font-semibold ${tones[tone] || tones.info}`;
  target.textContent = message;
}

function articleRows() {
  return articles.map((article) => `
    <tr class="border-b border-slate-800">
      <td class="py-3 pr-4">
        <strong class="block">${article.title}</strong>
        <small class="text-slate-400">${categoryLabel(article.category)} · ${article.date || "No date"}</small>
      </td>
      <td class="px-4 py-3">${article.status || "Published"}</td>
      <td class="py-3 text-right">
        <button class="rounded-sm border border-red-500/40 px-3 py-2 text-xs font-black text-red-200 hover:bg-red-500/10" data-delete-article="${article.slug}">Remove</button>
      </td>
    </tr>
  `).join("");
}

function journalistCards() {
  return users.map((user) => `
    <div class="flex flex-col gap-3 border border-slate-800 p-4 sm:flex-row sm:items-center sm:justify-between">
      <span>
        <strong class="block">${user.name}</strong>
        <small class="text-slate-400">${user.role} · ${user.email} · @${user.username || user.id}</small>
      </span>
      <button class="w-fit rounded-sm border border-red-500/40 px-3 py-2 text-xs font-black text-red-200 hover:bg-red-500/10" data-delete-journalist="${user.id || user.username}" ${user.username === "aime" ? "disabled title=\"Main admin cannot be removed from this demo\"" : ""}>Remove</button>
    </div>
  `).join("");
}

function bindAdminActions() {
  const refreshLists = () => {
    const articleBody = $("[data-article-list]");
    const journalistList = $("[data-journalist-list]");
    if (articleBody) articleBody.innerHTML = articleRows();
    if (journalistList) journalistList.innerHTML = journalistCards();
    lucide.createIcons();
  };

  $("[data-seed-db]")?.addEventListener("click", async () => {
    if (!window.FirebaseDB?.seedDatabase) {
      adminStatus("Firebase module is not available. Check your internet connection and Firestore setup.", "error");
      return;
    }
    adminStatus("Syncing seed data to Firestore...");
    try {
      const message = await window.FirebaseDB.seedDatabase(database);
      // After seeding, show verification counts so it's obvious data exists in Firestore.
      if (window.FirebaseDB?.verifyFirestoreCounts) {
        const counts = await window.FirebaseDB.verifyFirestoreCounts();
        adminStatus(
          `${message} (Firestore: categories=${counts.categories}, articles=${counts.articles}, journalists=${counts.journalists})`,
          "success"
        );
      } else {
        adminStatus(message, "success");
      }

      await hydrateFromDatabase();
      refreshLists();
    } catch (error) {
      adminStatus(`Firestore seed failed: ${error.message}`, "error");
    }
  });


  $("[data-new-journalist-form]")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const journalist = {
      name: form.name.value.trim(),
      username: form.username.value.trim(),
      email: form.email.value.trim(),
      role: form.role.value.trim(),
      password: form.password.value,
    };
    if (!journalist.name || !journalist.username || !journalist.password) return;

    try {
      const saved = window.FirebaseDB?.addJournalist ? await window.FirebaseDB.addJournalist(journalist) : { ...journalist, id: journalist.username };
      users.push(saved);
      refreshLists();
      form.reset();
      adminStatus("Journalist account added.", "success");
    } catch (error) {
      adminStatus(`Could not add journalist: ${error.message}`, "error");
    }
  });

  $("[data-new-article-form]")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const article = {
      title: form.title.value.trim(),
      category: form.category.value,
      excerpt: form.excerpt.value.trim(),
      content: form.content.value.trim(),
      image: form.image.value.trim() || "https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=1200&q=80",
      tags: form.tags.value,
      status: form.status.value,
      author: form.author.value.trim() || "Aime Christian",
      featured: false,
    };
    if (!article.title || !article.excerpt) return;

    try {
      const saved = window.FirebaseDB?.addArticle ? await window.FirebaseDB.addArticle(article) : {
        ...article,
        slug: article.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
        tags: article.tags.split(",").map((tag) => tag.trim()).filter(Boolean),
        content: article.content.split(/\n{2,}/).filter(Boolean),
        date: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
      };
      articles.unshift(saved);
      refreshLists();
      form.reset();
      adminStatus("Article saved to storage.", "success");
    } catch (error) {
      adminStatus(`Could not save article: ${error.message}`, "error");
    }
  });

  $("[data-dashboard-view]")?.addEventListener("click", async (event) => {
    const articleSlug = event.target.closest("[data-delete-article]")?.dataset.deleteArticle;
    const journalistId = event.target.closest("[data-delete-journalist]")?.dataset.deleteJournalist;

    if (articleSlug) {
      try {
        if (window.FirebaseDB?.deleteArticle) await window.FirebaseDB.deleteArticle(articleSlug);
        const index = articles.findIndex((article) => article.slug === articleSlug);
        if (index >= 0) articles.splice(index, 1);
        refreshLists();
        adminStatus("Article removed.", "success");
      } catch (error) {
        adminStatus(`Could not remove article: ${error.message}`, "error");
      }
    }

    if (journalistId) {
      const journalist = users.find((user) => (user.id || user.username) === journalistId);
      if (journalist?.username === "aime") return;
      try {
        if (window.FirebaseDB?.deleteJournalist) await window.FirebaseDB.deleteJournalist(journalistId);
        const index = users.findIndex((user) => (user.id || user.username) === journalistId);
        if (index >= 0) users.splice(index, 1);
        refreshLists();
        adminStatus("Journalist removed.", "success");
      } catch (error) {
        adminStatus(`Could not remove journalist: ${error.message}`, "error");
      }
    }
  });
}

function renderAdmin() {
  $("#app").innerHTML = `
    <section class="min-h-[75vh] bg-slate-100 dark:bg-slate-950">
      <div data-login-view class="mx-auto grid max-w-md px-4 py-16">
        <div class="surface border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
          ${logoMarkup()}
          <h1 class="font-news mt-8 text-3xl font-bold">Journalist Login</h1>
          <form data-login-form class="mt-6 grid gap-4">
            <input class="focus-ring rounded-sm border border-slate-300 px-4 py-3" type="email" placeholder="Username or email" required>
            <input class="focus-ring rounded-sm border border-slate-300 px-4 py-3" type="password" placeholder="Password" required>
            <div class="flex items-center justify-between text-sm">
              <label class="flex items-center gap-2"><input type="checkbox"> Remember me</label>
              <a class="font-bold text-[#d71920]" href="#">Forgot password?</a>
            </div>
            <button class="rounded-sm bg-[#002f6c] px-5 py-3 font-black text-white">Login</button>
          </form>
        </div>
      </div>
      <div data-dashboard-view class="hidden">
        <div class="grid min-h-[75vh] lg:grid-cols-[280px_1fr]">
          <aside class="bg-[#071d3a] p-5 text-white">
            ${logoMarkup().replaceAll("text-[#002f6c] dark:text-white", "text-white")}
            <nav class="mt-8 grid gap-2 text-sm font-bold">
              ${["Dashboard", "Create New Article", "All Articles", "Users", "Settings"].map((item) => `<a class="rounded-sm px-3 py-3 hover:bg-white/10" href="#">${item}</a>`).join("")}
            </nav>
          </aside>
          <main class="p-4 md:p-8">
            <div class="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p class="text-sm font-black uppercase text-[#d71920]">CMS</p>
                <h1 class="font-news text-4xl font-bold">Journalist Dashboard</h1>
              </div>
              <button class="rounded-sm bg-[#d71920] px-4 py-3 text-sm font-black text-white">Publish Briefing</button>
            </div>
            <div class="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
              <section class="surface border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <h2 class="font-news text-2xl font-bold">Create New Article</h2>
                <form class="mt-5 grid gap-4">
                  <input class="focus-ring rounded-sm border border-slate-300 px-4 py-3" placeholder="Title">
                  <select class="focus-ring rounded-sm border border-slate-300 px-4 py-3">${categories.map((cat) => `<option>${cat.label}</option>`).join("")}</select>
                  <textarea class="focus-ring min-h-20 rounded-sm border border-slate-300 px-4 py-3" placeholder="Excerpt"></textarea>
                  <textarea class="focus-ring min-h-56 rounded-sm border border-slate-300 px-4 py-3" placeholder="Full content editor placeholder: rich text, embeds, quotes, links"></textarea>
                  <input class="focus-ring rounded-sm border border-slate-300 px-4 py-3" type="file">
                  <input class="focus-ring rounded-sm border border-slate-300 px-4 py-3" placeholder="Tags, comma separated">
                  <select class="focus-ring rounded-sm border border-slate-300 px-4 py-3"><option>Draft</option><option>Published</option><option>Scheduled</option></select>
                  <button type="button" class="w-fit rounded-sm bg-[#002f6c] px-5 py-3 font-black text-white">Save Article</button>
                </form>
              </section>
              <section class="grid gap-6">
                <div class="surface border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                  <h2 class="font-news text-2xl font-bold">All Articles</h2>
                  <div class="mt-4 overflow-x-auto">
                    <table class="w-full text-left text-sm">
                      <thead><tr class="border-b text-slate-500"><th class="py-3">Title</th><th>Status</th><th>Actions</th></tr></thead>
                      <tbody>${articles.slice(0, 6).map((article, index) => `<tr class="border-b border-slate-100 dark:border-slate-800"><td class="py-3 font-bold">${article.title}</td><td>${index % 2 ? "Draft" : "Published"}</td><td class="whitespace-nowrap"><button class="text-[#002f6c] dark:text-blue-200">Edit</button> · <button class="text-[#d71920]">Delete</button> · <button>Publish</button></td></tr>`).join("")}</tbody>
                    </table>
                  </div>
                </div>
                <div class="surface border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                  <h2 class="font-news text-2xl font-bold">User Management</h2>
                  <div class="mt-4 grid gap-3">${users.map((user) => `<div class="flex items-center justify-between border border-slate-200 p-3 dark:border-slate-800"><span><strong class="block">${user.name}</strong><small>${user.email}</small></span><span class="text-xs font-black uppercase text-[#d71920]">${user.role}</span></div>`).join("")}</div>
                </div>
              </section>
            </div>
          </main>
        </div>
      </div>
    </section>
  `;
  $("[data-login-form]").addEventListener("submit", (event) => {
    event.preventDefault();
    $("[data-login-view]").classList.add("hidden");
    $("[data-dashboard-view]").classList.remove("hidden");
  });
}

function renderAdminV2() {
  $("#app").innerHTML = `
    <section class="min-h-[75vh] bg-slate-950">
      <div data-login-view class="mx-auto grid max-w-md px-4 py-16">
        <div class="surface border border-slate-800 p-6 shadow-xl">
          ${logoMarkup()}
          <h1 class="font-news mt-8 text-3xl font-bold">Main Admin Login</h1>
          <p class="mt-3 text-sm leading-6 text-slate-400">Use the main admin account to manage journalist accounts and article storage.</p>
          <form data-login-form class="mt-6 grid gap-4">
            <input name="username" class="focus-ring rounded-sm border border-slate-700 px-4 py-3" placeholder="Username" required>
            <input name="password" class="focus-ring rounded-sm border border-slate-700 px-4 py-3" type="password" placeholder="Password" required>
            <div class="flex items-center justify-between text-sm">
              <label class="flex items-center gap-2"><input type="checkbox"> Remember me</label>
              <a class="font-bold text-[#d71920]" href="#">Forgot password?</a>
            </div>
            <button class="rounded-sm bg-[#002f6c] px-5 py-3 font-black text-white">Login</button>
            <p data-login-error class="hidden rounded-sm border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm font-bold text-red-100">Invalid main admin credentials.</p>
          </form>
        </div>
      </div>
      <div data-dashboard-view class="hidden">
        <div class="grid min-h-[75vh] lg:grid-cols-[280px_1fr]">
          <aside class="bg-[#071d3a] p-5 text-white">
            ${logoMarkup()}
            <nav class="mt-8 grid gap-2 text-sm font-bold">
              <a class="rounded-sm bg-white/10 px-3 py-3" href="#overview">Dashboard</a>
              <a class="rounded-sm px-3 py-3 hover:bg-white/10" href="#create-article">Create Article</a>
              <a class="rounded-sm px-3 py-3 hover:bg-white/10" href="#articles">Articles</a>
              <a class="rounded-sm px-3 py-3 hover:bg-white/10" href="#journalists">Journalists</a>
            </nav>
          </aside>
          <main class="p-4 md:p-8">
            <div class="mb-6 flex flex-wrap items-center justify-between gap-3" id="overview">
              <div>
                <p class="text-sm font-black uppercase text-[#d71920]">Firestore CMS</p>
                <h1 class="font-news text-4xl font-bold">Main Admin Dashboard</h1>
                <p class="mt-2 text-sm text-slate-400">Article storage and journalist accounts are connected to Firestore when your database rules allow writes.</p>
              </div>
              <button data-seed-db class="rounded-sm bg-[#d71920] px-4 py-3 text-sm font-black text-white">Sync Seed Data</button>
            </div>
            <div data-admin-status class="mb-6 rounded-sm border border-blue-400/40 bg-blue-400/10 px-4 py-3 text-sm font-semibold text-blue-100">Ready. Login as main admin to manage content.</div>
            <div class="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
              <section id="create-article" class="surface border border-slate-800 p-5">
                <h2 class="font-news text-2xl font-bold">Create New Article</h2>
                <form class="mt-5 grid gap-4" data-new-article-form>
                  <input name="title" class="focus-ring rounded-sm border border-slate-700 px-4 py-3" placeholder="Title" required>
                  <div class="grid gap-4 md:grid-cols-2">
                    <select name="category" class="focus-ring rounded-sm border border-slate-700 px-4 py-3">${categories.map((cat) => `<option value="${cat.slug}">${cat.label}</option>`).join("")}</select>
                    <input name="author" class="focus-ring rounded-sm border border-slate-700 px-4 py-3" placeholder="Author">
                  </div>
                  <textarea name="excerpt" class="focus-ring min-h-20 rounded-sm border border-slate-700 px-4 py-3" placeholder="Excerpt" required></textarea>
                  <textarea name="content" class="focus-ring min-h-56 rounded-sm border border-slate-700 px-4 py-3" placeholder="Full content. Separate paragraphs with a blank line."></textarea>
                  <input name="image" class="focus-ring rounded-sm border border-slate-700 px-4 py-3" placeholder="Featured image URL">
                  <div class="grid gap-4 md:grid-cols-2">
                    <input name="tags" class="focus-ring rounded-sm border border-slate-700 px-4 py-3" placeholder="Tags, comma separated">
                    <select name="status" class="focus-ring rounded-sm border border-slate-700 px-4 py-3"><option>Draft</option><option>Published</option><option>Scheduled</option></select>
                  </div>
                  <button class="w-fit rounded-sm bg-[#002f6c] px-5 py-3 font-black text-white">Save Article</button>
                </form>
              </section>
              <section class="grid gap-6">
                <div id="articles" class="surface border border-slate-800 p-5">
                  <h2 class="font-news text-2xl font-bold">Article Storage</h2>
                  <div class="mt-4 overflow-x-auto">
                    <table class="w-full text-left text-sm">
                      <thead><tr class="border-b border-slate-800 text-slate-400"><th class="py-3 pr-4">Title</th><th class="px-4 py-3">Status</th><th class="py-3 text-right">Actions</th></tr></thead>
                      <tbody data-article-list>${articleRows()}</tbody>
                    </table>
                  </div>
                </div>
                <div id="journalists" class="surface border border-slate-800 p-5">
                  <div class="flex flex-wrap items-center justify-between gap-3">
                    <h2 class="font-news text-2xl font-bold">Journalists</h2>
                    <span class="text-xs font-black uppercase text-[#d71920]">${users.length} accounts</span>
                  </div>
                  <form class="mt-5 grid gap-3" data-new-journalist-form>
                    <div class="grid gap-3 md:grid-cols-2">
                      <input name="name" class="focus-ring rounded-sm border border-slate-700 px-4 py-3" placeholder="Full name" required>
                      <input name="username" class="focus-ring rounded-sm border border-slate-700 px-4 py-3" placeholder="Username" required>
                    </div>
                    <div class="grid gap-3 md:grid-cols-2">
                      <input name="email" class="focus-ring rounded-sm border border-slate-700 px-4 py-3" type="email" placeholder="Email" required>
                      <input name="role" class="focus-ring rounded-sm border border-slate-700 px-4 py-3" placeholder="Role" required>
                    </div>
                    <div class="flex flex-col gap-3 sm:flex-row">
                      <input name="password" class="focus-ring min-w-0 flex-1 rounded-sm border border-slate-700 px-4 py-3" type="password" placeholder="Temporary password" required>
                      <button class="rounded-sm bg-[#d71920] px-5 py-3 font-black text-white">Add Journalist</button>
                    </div>
                  </form>
                  <div class="mt-5 grid gap-3" data-journalist-list>${journalistCards()}</div>
                </div>
              </section>
            </div>
          </main>
        </div>
      </div>
    </section>
  `;

  $("[data-login-form]").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (form.username.value.trim() !== "aime" || form.password.value !== "campIO1!") {
      $("[data-login-error]").classList.remove("hidden");
      return;
    }
    $("[data-login-view]").classList.add("hidden");
    $("[data-dashboard-view]").classList.remove("hidden");
    adminStatus("Connected. You can now manage articles and journalists.", "success");
    bindAdminActions();
  });
}

function renderJournalistPortal() {
  $("#app").innerHTML = `
    <section class="min-h-[75vh] bg-slate-950">
      <div data-journalist-login-view class="mx-auto grid max-w-md px-4 py-16">
        <div class="surface border border-slate-800 p-6 shadow-xl">
          ${logoMarkup()}
          <h1 class="font-news mt-8 text-3xl font-bold">Journalist Portal</h1>
          <p class="mt-3 text-sm leading-6 text-slate-400">Journalists can log in here to publish stories into article storage. This page is separate from the main admin area.</p>
          <form data-journalist-login-form class="mt-6 grid gap-4">
            <input name="username" class="focus-ring rounded-sm border border-slate-700 px-4 py-3" placeholder="Journalist username" required>
            <input name="password" class="focus-ring rounded-sm border border-slate-700 px-4 py-3" type="password" placeholder="Password" required>
            <button class="rounded-sm bg-[#002f6c] px-5 py-3 font-black text-white">Login</button>
            <p data-journalist-login-error class="hidden rounded-sm border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm font-bold text-red-100">Invalid journalist credentials.</p>
          </form>
        </div>
      </div>
      <div data-journalist-dashboard class="hidden">
        <div class="mx-auto max-w-7xl px-4 py-10">
          <div class="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p class="text-sm font-black uppercase text-[#d71920]">Writer Desk</p>
              <h1 class="font-news text-4xl font-bold">Create Article</h1>
              <p data-journalist-welcome class="mt-2 text-sm text-slate-400"></p>
            </div>
            <a class="rounded-sm border border-slate-700 px-4 py-3 text-sm font-black text-white hover:bg-slate-800" href="${route("index.html")}">View Homepage</a>
          </div>
          <div data-journalist-status class="mb-6 rounded-sm border border-blue-400/40 bg-blue-400/10 px-4 py-3 text-sm font-semibold text-blue-100">Ready to write.</div>
          <div class="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">
            <section class="surface border border-slate-800 p-5">
              <h2 class="font-news text-2xl font-bold">New Story</h2>
              <form class="mt-5 grid gap-4" data-journalist-article-form>
                <input name="title" class="focus-ring rounded-sm border border-slate-700 px-4 py-3" placeholder="Headline" required>
                <div class="grid gap-4 md:grid-cols-2">
                  <select name="category" class="focus-ring rounded-sm border border-slate-700 px-4 py-3">${categories.map((cat) => `<option value="${cat.slug}">${cat.label}</option>`).join("")}</select>
                  <select name="status" class="focus-ring rounded-sm border border-slate-700 px-4 py-3"><option>Published</option><option>Draft</option><option>Scheduled</option></select>
                </div>
                <textarea name="excerpt" class="focus-ring min-h-24 rounded-sm border border-slate-700 px-4 py-3" placeholder="Short summary" required></textarea>
                <textarea name="content" class="focus-ring min-h-72 rounded-sm border border-slate-700 px-4 py-3" placeholder="Full article. Use a blank line between paragraphs." required></textarea>
                <input name="image" class="focus-ring rounded-sm border border-slate-700 px-4 py-3" placeholder="Featured image URL (optional)">
                <input type="file" accept="image/*" class="focus-ring rounded-sm border border-slate-700 px-4 py-3" />
                <input name="tags" class="focus-ring rounded-sm border border-slate-700 px-4 py-3" placeholder="Tags, comma separated">

                <button class="w-fit rounded-sm bg-[#d71920] px-5 py-3 font-black text-white">Publish Article</button>
              </form>
            </section>
            <aside class="surface border border-slate-800 p-5">
              <h2 class="font-news text-2xl font-bold">Newest Articles</h2>
              <div data-journalist-latest class="mt-5 grid gap-4">
                ${newestArticles().slice(0, 6).map((article) => `
                  <a class="border border-slate-800 p-3 hover:border-[#d71920]" href="${route(`article/index.html?slug=${article.slug}`)}">
                    <span class="text-xs font-black uppercase text-[#d71920]">${categoryLabel(article.category)}</span>
                    <strong class="font-news mt-1 block leading-tight">${article.title}</strong>
                    <small class="mt-2 block text-slate-400">${article.date || "Just now"}</small>
                  </a>
                `).join("")}
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  `;

  let currentJournalist = null;
  const setJournalistStatus = (message, tone = "info") => {
    const target = $("[data-journalist-status]");
    if (!target) return;
    const tones = {
      info: "border-blue-400/40 bg-blue-400/10 text-blue-100",
      success: "border-emerald-400/40 bg-emerald-400/10 text-emerald-100",
      error: "border-red-400/40 bg-red-400/10 text-red-100",
    };
    target.className = `mb-6 rounded-sm border px-4 py-3 text-sm font-semibold ${tones[tone] || tones.info}`;
    target.textContent = message;
  };
  const refreshLatest = () => {
    const latest = $("[data-journalist-latest]");
    if (!latest) return;
    latest.innerHTML = newestArticles().slice(0, 6).map((article) => `
      <a class="border border-slate-800 p-3 hover:border-[#d71920]" href="${route(`article/index.html?slug=${article.slug}`)}">
        <span class="text-xs font-black uppercase text-[#d71920]">${categoryLabel(article.category)}</span>
        <strong class="font-news mt-1 block leading-tight">${article.title}</strong>
        <small class="mt-2 block text-slate-400">${article.date || "Just now"}</small>
      </a>
    `).join("");
  };

  $("[data-journalist-login-form]").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const username = form.username.value.trim();
    const password = form.password.value;
    const usernameNorm = username.trim().toLowerCase();
    currentJournalist = users.find(
      (user) =>
        String(user.username || user.id || "").trim().toLowerCase() === usernameNorm &&
        user.password === password &&
        user.status !== "disabled"
    );


    if (!currentJournalist || currentJournalist.role === "Main Admin") {
      $("[data-journalist-login-error]").classList.remove("hidden");
      return;
    }

    $("[data-journalist-login-view]").classList.add("hidden");
    $("[data-journalist-dashboard]").classList.remove("hidden");
    $("[data-journalist-welcome]").textContent = `Logged in as ${currentJournalist.name} · ${currentJournalist.role}`;
  });

  $("[data-journalist-article-form]").addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!currentJournalist) return;

    const form = event.currentTarget;

    // Option 2 (Base64/local): convert selected image file to a data URL.
    // The journalist form uses a text input for image URL; keep it as fallback.
    const fileInput = form.querySelector('input[type="file"]');
    const file = fileInput?.files?.[0];

    const fileToDataUrl = (f) =>
      new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ""));
        reader.onerror = () => reject(reader.error || new Error("FileReader failed"));
        reader.readAsDataURL(f);
      });

    let imageValue = (form.image?.value || "").trim();
    if (file) {
      try {
        imageValue = await fileToDataUrl(file);
      } catch (e) {
        console.warn("Image file could not be converted to Base64. Falling back to URL.", e);
      }
    }
    if (!imageValue) {
      imageValue = "https://images.unsplash.com/photo-1495020689067-958852a7765e?auto=format&fit=crop&w=1200&q=80";
    }

    const article = {
      title: form.title.value.trim(),
      category: form.category.value,
      excerpt: form.excerpt.value.trim(),
      content: form.content.value.trim(),
      image: imageValue,
      tags: form.tags.value,
      status: form.status.value,
      author: currentJournalist.name,
      featured: false,
      createdAtMs: Date.now(),
    };


    try {
      const saved = window.FirebaseDB?.addArticle ? await window.FirebaseDB.addArticle(article) : {
        ...article,
        slug: article.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
        tags: article.tags.split(",").map((tag) => tag.trim()).filter(Boolean),
        content: article.content.split(/\n{2,}/).filter(Boolean),
        date: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
      };
      const existingIndex = articles.findIndex((item) => item.slug === saved.slug);
      if (existingIndex >= 0) articles.splice(existingIndex, 1, saved);
      else articles.unshift(saved);
      refreshLatest();
      form.reset();
      setJournalistStatus("Article saved. It will appear on the homepage as one of the newest stories.", "success");
    } catch (error) {
      setJournalistStatus(`Article could not be saved: ${error.message}`, "error");
    }
  });
}

function bindSlider() {
  const slides = $$("[data-slide]");
  let current = 0;
  const show = (next) => {
    slides[current].classList.remove("active");
    current = (next + slides.length) % slides.length;
    slides[current].classList.add("active");
  };
  $("[data-slide-next]")?.addEventListener("click", () => show(current + 1));
  $("[data-slide-prev]")?.addEventListener("click", () => show(current - 1));
  setInterval(() => show(current + 1), 6500);
}

function bindGlobal() {
  $("[data-menu-open]")?.addEventListener("click", () => $("[data-mobile-menu]").classList.toggle("hidden"));
  $("[data-search-open]")?.addEventListener("click", () => {
    $("[data-search-panel]").classList.remove("hidden");
    $("[data-search-input]").focus();
  });
  $("[data-search-close]")?.addEventListener("click", () => $("[data-search-panel]").classList.add("hidden"));
  $("[data-search-input]")?.addEventListener("input", (event) => {
    const term = event.target.value.toLowerCase();
    const results = articles.filter((article) => `${article.title} ${article.excerpt} ${article.tags.join(" ")}`.toLowerCase().includes(term)).slice(0, 5);
    $("[data-search-results]").innerHTML = term ? results.map((article) => `<a class="surface border border-slate-200 bg-white p-3 font-bold dark:border-slate-800 dark:bg-slate-900" href="${route(`article/index.html?slug=${article.slug}`)}">${article.title}</a>`).join("") || `<p class="text-sm text-slate-500">No stories found.</p>` : "";
  });
  $$("[data-newsletter-form]").forEach((form) => form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = form.querySelector("input[type='email']")?.value;
    if (email && window.FirebaseDB?.addNewsletterSubscriber) {
      try {
        await window.FirebaseDB.addNewsletterSubscriber(email);
      } catch (error) {
        console.warn("Newsletter subscriber was not saved to Firestore.", error);
      }
    }
    alert("Murakoze! You are subscribed.");
  }));
  $("[data-subscribe-open]")?.addEventListener("click", openSubscribeModal);
  if (!localStorage.getItem("aime-subscribe-seen")) {
    setTimeout(openSubscribeModal, 1200);
    localStorage.setItem("aime-subscribe-seen", "yes");
  }
}

function openSubscribeModal() {
  if ($("[data-subscribe-modal]")) return;
  document.body.insertAdjacentHTML("beforeend", `
    <div data-subscribe-modal class="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4">
      <div class="surface max-w-lg bg-white p-6 shadow-2xl dark:bg-slate-900">
        <div class="flex items-start justify-between gap-4">
          <div>
            <p class="text-sm font-black uppercase text-[#d71920]">Subscribe</p>
            <h2 class="font-news mt-2 text-3xl font-bold">Stay close to the story.</h2>
          </div>
          <button data-modal-close class="grid h-9 w-9 place-items-center rounded-sm border border-slate-200 dark:border-slate-700"><i data-lucide="x"></i></button>
        </div>
        <p class="muted-text mt-4 leading-7 text-slate-600">Get Aime Christian’s documentary highlights, latest Rwanda news, and analysis in your inbox.</p>
        <form class="mt-5 flex gap-2" data-newsletter-form>
          <input class="focus-ring min-h-12 flex-1 rounded-sm border border-slate-300 px-4" type="email" placeholder="Email address" required>
          <button class="rounded-sm bg-[#d71920] px-4 font-black text-white">Join</button>
        </form>
      </div>
    </div>
  `);
  lucide.createIcons();
  $("[data-modal-close]").addEventListener("click", () => $("[data-subscribe-modal]").remove());
  $("[data-subscribe-modal] [data-newsletter-form]").addEventListener("submit", (event) => {
    event.preventDefault();
    $("[data-subscribe-modal]").remove();
    alert("Murakoze! You are subscribed.");
  });
}

document.addEventListener("DOMContentLoaded", async () => {
  await hydrateFromDatabase();
  shell();
  const page = document.body.dataset.page;
  if (page === "home") renderHome();
  if (page === "category") renderCategory();
  if (page === "article") renderArticle();
  if (["about", "subscribe", "contact", "privacy"].includes(page)) renderPage(page);
  if (page === "admin") renderAdminV2();
  if (page === "journalist") renderJournalistPortal();
});
