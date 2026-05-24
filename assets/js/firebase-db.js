import { initializeApp } from "https://www.gstatic.com/firebasejs/12.13.0/firebase-app.js";
import { getAnalytics, isSupported } from "https://www.gstatic.com/firebasejs/12.13.0/firebase-analytics.js";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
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

async function loadSiteData() {
  const [remoteCategories, remoteArticles, remoteJournalists] = await Promise.all([
    getCollection("categories"),
    getCollection("articles"),
    getCollection("journalists"),
  ]);

  return {
    categories: remoteCategories.length ? remoteCategories.sort((a, b) => (a.order ?? 0) - (b.order ?? 0)) : [],
    articles: remoteArticles.length ? remoteArticles.sort((a, b) => (b.createdAtMs || Date.parse(b.date) || 0) - (a.createdAtMs || Date.parse(a.date) || 0)) : [],
    users: remoteJournalists.length ? remoteJournalists : [],
  };
}

async function seedDatabase(localDatabase) {
  const existing = await getDocs(query(collection(db, "articles"), limit(1)));
  if (!existing.empty) {
    return "Firestore already has article data. Seed skipped.";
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
    ...(localDatabase.journalists || localDatabase.users || []).map((journalist) =>
      setDoc(doc(db, "journalists", journalist.id || journalist.username), {
        ...journalist,
        updatedAt: serverTimestamp(),
      })
    ),
    setDoc(doc(db, "settings", "site"), {
      ...localDatabase.site,
      seededAt: serverTimestamp(),
      databaseVersion: localDatabase.settings?.databaseVersion || "1.0.0",
    }),
  ]);

  return "Seed complete: articles, categories, journalists, and settings were added to Firestore.";
}

async function addJournalist(journalist) {
  const id = journalist.username.toLowerCase().replace(/[^a-z0-9-]/g, "-");
  await setDoc(doc(db, "journalists", id), {
    ...journalist,
    id,
    status: "active",
    updatedAt: serverTimestamp(),
  });
  return { ...journalist, id, status: "active" };
}

async function deleteJournalist(id) {
  await deleteDoc(doc(db, "journalists", id));
}

async function addArticle(article) {
  const slug = article.slug || article.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const payload = {
    ...article,
    slug,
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
};
