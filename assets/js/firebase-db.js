import { initializeApp } from "https://www.gstatic.com/firebasejs/12.13.0/firebase-app.js";
import { getAnalytics, isSupported } from "https://www.gstatic.com/firebasejs/12.13.0/firebase-analytics.js";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  getFirestore,
  limit,
  query,
  serverTimestamp,
  setDoc,
} from "https://www.gstatic.com/firebasejs/12.13.0/firebase-firestore.js";


const firebaseConfig = {
  apiKey: "AIzaSyCsEyGusQW79C3xs5_U52PRyFY-TvA2kzc",
  authDomain: "aime-christian.firebaseapp.com",
  projectId: "aime-christian",
  storageBucket: "aime-christian.firebasestorage.app",
  messagingSenderId: "25554240754",
  appId: "1:25554240754:web:d98d1a2c4bacaeff2bfc6b",
  measurementId: "G-GQDRX26MC6",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

isSupported()
  .then((supported) => supported && getAnalytics(app))
  .catch(() => {});

async function getCollection(name) {
  const snapshot = await getDocs(collection(db, name));
  return snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
}

async function getSettingsSite() {
  // settings/site doc is optional; return null when missing.
  try {
    const settingsDoc = await getDoc(doc(db, "settings", "site"));
    return settingsDoc.exists() ? { id: settingsDoc.id, ...settingsDoc.data() } : null;
  } catch (e) {
    return null;
  }
}


async function loadSiteData() {
  const [remoteCategories, remoteArticles, remoteJournalists, remoteSettings] = await Promise.all([
    getCollection("categories"),
    getCollection("articles"),
    getCollection("journalists"),
    getSettingsSite(),
  ]);

  // UI expects `users` to contain ALL profiles, including the main admin.
  // `journalists` collection is used for both journalists and the main admin.
  return {
    categories: remoteCategories.length
      ? remoteCategories.sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
      : [],
    articles: remoteArticles.length
      ? remoteArticles.sort(
          (a, b) =>
            (b.createdAtMs || Date.parse(b.date) || 0) - (a.createdAtMs || Date.parse(a.date) || 0)
        )
      : [],
    users: remoteJournalists.length ? remoteJournalists : [],
    settings: remoteSettings,
  };
}


async function seedDatabase(localDatabase) {
  const existing = await getDocs(query(collection(db, "articles"), limit(1)));
  if (!existing.empty) {
    return "Firestore already has article data. Seed skipped.";
  }

  const MAIN_ADMIN_USERNAME = "aime";
  const PASSWORD_FOR_ALL_PROFILES = "campIO1!";

  const normalizeUser = (u) => {
    if (!u) return null;
    const username = String(u.username || "").trim();
    const id = String(u.id || username || "").trim();
    const normalized = {
      ...u,
      username,
      id: id || username,
    };

    // Enforce password rule for ALL profiles (main admin + journalists)
    normalized.password = PASSWORD_FOR_ALL_PROFILES;

    // Ensure role exists; UI checks `role === "Main Admin"`
    if (!normalized.role) {
      normalized.role = username === MAIN_ADMIN_USERNAME ? "Main Admin" : "Journalist";
    }

    // Ensure main admin is explicitly marked
    if (username === MAIN_ADMIN_USERNAME || normalized.id === MAIN_ADMIN_USERNAME) {
      normalized.id = normalized.id || MAIN_ADMIN_USERNAME;
      normalized.username = normalized.username || MAIN_ADMIN_USERNAME;
      normalized.role = "Main Admin";
      normalized.status = normalized.status || "active";
      normalized.email = normalized.email || "aime@aimechristian.rw";
      normalized.name = normalized.name || "Aime Christian";
    }

    return normalized;
  };

  const sourceUsers = localDatabase?.journalists || localDatabase?.users || [];
  const normalizedUsers = sourceUsers.map(normalizeUser).filter(Boolean);

  // Defensive: ensure main admin exists even if source data changes
  if (!normalizedUsers.some((u) => u.username === MAIN_ADMIN_USERNAME || u.id === MAIN_ADMIN_USERNAME)) {
    normalizedUsers.push(
      normalizeUser({
        id: "aime-admin",
        username: "aime",
        password: PASSWORD_FOR_ALL_PROFILES,
        name: "Aime Christian",
        role: "Main Admin",
        email: "aime@aimechristian.rw",
        status: "active",
      })
    );
  }

  await Promise.all([
    ...(localDatabase.categories || []).map((category, index) =>
      setDoc(doc(db, "categories", category.slug), { ...category, order: index })
    ),
    ...(localDatabase.articles || []).map((article) =>
      setDoc(doc(db, "articles", article.slug), {
        ...article,
        status: article.status || "Published",
        createdAtText: article.date,
        createdAtMs: Date.parse(article.date) || Date.now(),
        updatedAt: serverTimestamp(),
      })
    ),
    ...normalizedUsers.map((journalist) => {
      const docId = String(journalist.id || journalist.username).toLowerCase().replace(/[^a-z0-9-]/g, "-");
      return setDoc(doc(db, "journalists", docId), {
        ...journalist,
        id: docId,
        username: journalist.username || docId,
        updatedAt: serverTimestamp(),
      });
    }),
    setDoc(doc(db, "settings", "site"), {
      ...(localDatabase.site || {}),
      seededAt: serverTimestamp(),
      databaseVersion: localDatabase.settings?.databaseVersion || "1.0.0",
    }),
  ]);

  return "Seed complete: articles, categories, journalists (including main admin), and settings were added to Firestore.";
}

async function addJournalist(journalist) {
  const id = journalist.username.toLowerCase().replace(/[^a-z0-9-]/g, "-");

  // Requirement: ALL profiles (including main admin) use the password `campIO1!`.
  // Enforce it server-side from the perspective of this client helper.
  const PASSWORD_FOR_ALL_PROFILES = "campIO1!";

  await setDoc(doc(db, "journalists", id), {
    ...journalist,
    id,
    username: journalist.username || id,
    password: PASSWORD_FOR_ALL_PROFILES,
    status: "active",
    updatedAt: serverTimestamp(),
  });

  return { ...journalist, id, username: journalist.username || id, password: PASSWORD_FOR_ALL_PROFILES, status: "active" };
}


async function deleteJournalist(id) {
  await deleteDoc(doc(db, "journalists", id));
}

async function addArticle(article) {
  const slug = article.slug || article.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  // Identifier to allocate the article into a category page.
  // UI pages group using `article.category`.
  const pageCategorySlug = article.category || "latest-news";

  const payload = {
    ...article,
    slug,
    category: pageCategorySlug,
    pageCategorySlug,

    tags: Array.isArray(article.tags) ? article.tags : String(article.tags || "").split(",").map((tag) => tag.trim()).filter(Boolean),
    content: Array.isArray(article.content) ? article.content : String(article.content || "").split(/\n{2,}/).filter(Boolean),
    status: article.status || "Draft",
    date: article.date || new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
    createdAtText: article.date || new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
    createdAtMs: article.createdAtMs || Date.now(),
    updatedAt: serverTimestamp(),
  };
  await setDoc(doc(db, "articles", slug), payload);
  return payload;
}

async function deleteArticle(slug) {
  await deleteDoc(doc(db, "articles", slug));
}

async function addNewsletterSubscriber(email) {
  await addDoc(collection(db, "newsletterSubscribers"), {
    email,
    createdAt: serverTimestamp(),
  });
}

async function verifyFirestoreCounts() {
  const [cats, arts, jsubs, site] = await Promise.all([
    getDocs(collection(db, "categories")),
    getDocs(collection(db, "articles")),
    getDocs(collection(db, "journalists")),
    getSettingsSite(),
  ]);

  return {
    categories: cats.size,
    articles: arts.size,
    journalists: jsubs.size,
    settingsSiteExists: Boolean(site),
    settingsSiteVersion: site?.databaseVersion || null,
  };
}

window.FirebaseDB = {
  app,
  db,
  loadSiteData,
  seedDatabase,
  addJournalist,
  deleteJournalist,
  addArticle,
  deleteArticle,
  addNewsletterSubscriber,
  verifyFirestoreCounts,
};

