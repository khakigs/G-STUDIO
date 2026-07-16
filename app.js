// ==========================================
// LOGIQUE APPLICATIVE - G-STUDIO MEDIA
// ==========================================

// ==========================================
// CONFIGURATION BASE DE DONNÉES (FIREBASE)
// ==========================================
const FIREBASE_CONFIG = {
  apiKey: "VOTRE_API_KEY",
  authDomain: "votre-projet.firebaseapp.com",
  projectId: "votre-projet",
  storageBucket: "votre-projet.appspot.com",
  messagingSenderId: "VOTRE_MESSAGING_ID",
  appId: "VOTRE_APP_ID"
};

// Mettez cette variable à true dès que vous avez collé vos clés ci-dessus !
const USE_FIREBASE = false; 

let db = null;
let auth = null;

if (USE_FIREBASE && FIREBASE_CONFIG.apiKey !== "VOTRE_API_KEY") {
  firebase.initializeApp(FIREBASE_CONFIG);
  db = firebase.firestore();
  auth = firebase.auth();
}

// Mock data par défaut si le localStorage est vide
const DEFAULT_POSTS = [
  {
    id: "featured-1",
    type: "article",
    title: "L'Avènement de la PS6 et de la Next-Gen : Ce que l'on sait déjà",
    excerpt: "Des sources industrielles révèlent les premiers détails sur les composants, l'architecture IA et la date de sortie potentielle de la future console de Sony. Analyse complète.",
    content: `<p>Alors que la génération actuelle de consoles arrive à sa maturité, les rumeurs autour de la <strong>PlayStation 6</strong> s'intensifient. Selon les dernières indiscrétions issues des chaînes de production à Taïwan, Sony aurait déjà entamé la phase active de R&D en partenariat étroit avec AMD pour concevoir l'APU de nouvelle génération.</p>
              <p>Voici les axes majeurs qui se profilent :</p>
              <ul>
                <li><strong>L'intégration native de l'intelligence artificielle :</strong> Contrairement à la PS5 qui s'appuie sur le rendu traditionnel, la PS6 intégrera une puce dédiée au traitement neuronal (NPU), permettant une super-résolution gérée par IA à la volée, semblable au DLSS de NVIDIA.</li>
                <li><strong>Le Ray Tracing matériel poussé à l'extrême :</strong> Le path-tracing complet à 60 images par seconde deviendrait le nouveau standard.</li>
                <li><strong>Stockage ultra-rapide 2.0 :</strong> Un SSD d'une bande passante doublée éliminera tout temps de chargement, y compris pour les mondes ouverts les plus denses.</li>
              </ul>
              <p>Bien qu'aucune date n'ait été annoncée, les analystes s'accordent sur une fenêtre de tir située entre fin 2027 et courant 2028. Restez connectés pour suivre l'évolution de ce dossier brûlant !</p>`,
    image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=800&auto=format&fit=crop",
    videoUrl: "",
    tag: "gaming",
    date: "15 Juillet 2026",
    readTime: "7 min",
    likes: 432,
    liked: false,
    featured: true
  },
  {
    id: "post-1",
    type: "article",
    title: "GTA VI : Une IA révolutionnaire pour animer la météo et la foule",
    excerpt: "Nouveau brevet déposé par Take-Two. Le monde ouvert le plus attendu de la décennie proposera un réalisme météo encore jamais vu sur console.",
    content: `<p>GTA VI continue de faire couler beaucoup d'encre. Récemment, un brevet déposé par Take-Two Interactive (la maison mère de Rockstar Games) a été rendu public, décrivant un système d'animation procédural et adaptatif.</p>
              <p>Ce brevet démontre comment l'IA générative locale modifiera en temps réel le comportement des passants en fonction de l'humidité, du vent, ou de la température. Par exemple, en cas d'averse soudaine à Vice City, les habitants ne se contenteront pas de sortir un parapluie : ils chercheront des abris sous les auvents des magasins, changeront d'expression faciale, et modifieront leur façon de marcher sur les surfaces glissantes.</p>
              <p>Cette technologie d'animation avancée promet de rendre le monde de GTA VI plus vivant et réactif qu'aucun autre jeu avant lui.</p>`,
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&auto=format&fit=crop",
    videoUrl: "",
    tag: "gaming",
    date: "14 Juillet 2026",
    readTime: "4 min",
    likes: 198,
    liked: false,
    featured: false
  },
  {
    id: "post-2",
    type: "video",
    title: "Vlog : Mon setup ultime 2026 avec bureau en verre intelligent",
    excerpt: "Présentation exclusive de mon espace de travail gaming et montage. Écran incurvé OLED, lumières néons synchronisées et domotique intégrée.",
    content: "Dans cette vidéo, je vous emmène faire le tour complet de mon nouveau setup. Au programme : écran ultra-large OLED 240Hz, bureau ergonomique réglable en hauteur, bras articulés futuristes et intégration complète des lumières pour le streaming sur TikTok et Facebook Live !",
    image: "https://images.unsplash.com/photo-1547082299-de196ea013d6?w=800&auto=format&fit=crop",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-keyboard-under-neon-lights-12884-large.mp4",
    tag: "tech",
    date: "13 Juillet 2026",
    readTime: "8 min",
    likes: 567,
    liked: false,
    featured: false
  },
  {
    id: "post-3",
    type: "article",
    title: "GPT-5 : OpenAI s'apprête à dévoiler sa nouvelle IA révolutionnaire",
    excerpt: "Plus autonome, dotée d'une logique mathématique hors pair et de capacités multimodales avancées. Le point sur les dernières révélations.",
    content: `<p>OpenAI est sur le point d'officialiser son tout nouveau grand modèle de langage : GPT-5. Selon des développeurs ayant eu accès à la version bêta privée, le modèle franchit une étape critique vers l'IAG (Intelligence Artificielle Générale).</p>
              <p>Les principales innovations incluent :</p>
              <ol>
                <li><strong>Raisonnement logique autonome :</strong> L'IA est désormais capable de formuler des hypothèses, de les tester en arrière-plan, puis de corriger ses propres erreurs avant de fournir la réponse finale.</li>
                <li><strong>Multimodalité parfaite :</strong> Le modèle traite le texte, l'audio, les images, le code et la vidéo 3D de manière unifiée.</li>
                <li><strong>Mémoire à long terme :</strong> Une capacité de contexte étendue à plusieurs millions de tokens pour retenir des livres entiers ou des codebases géantes sans perte de focus.</li>
              </ol>
              <p>L'annonce officielle devrait avoir lieu d'ici quelques semaines, promettant de transformer à nouveau nos usages professionnels et quotidiens.</p>`,
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop",
    videoUrl: "",
    tag: "tech",
    date: "12 Juillet 2026",
    readTime: "5 min",
    likes: 312,
    liked: false,
    featured: false
  },
  {
    id: "post-4",
    type: "video",
    title: "Démo : J'ai testé les lunettes AR holographiques de nouvelle génération",
    excerpt: "Plus légères qu'un casque VR classique, ces lunettes projettent des hologrammes directement dans votre salon. Découverte.",
    content: "Voici mes premières impressions après 48h passées avec les nouvelles lunettes de réalité augmentée. L'affichage holographique est d'une clarté bluffante, et l'interface contrôlée par suivi oculaire et gestuel s'avère ultra-intuitive pour le multitâche au quotidien.",
    image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=800&auto=format&fit=crop",
    videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-young-man-wearing-virtual-reality-glasses-32219-large.mp4",
    tag: "tech",
    date: "11 Juillet 2026",
    readTime: "6 min",
    likes: 245,
    liked: false,
    featured: false
  },
  {
    id: "post-5",
    type: "article",
    title: "La Nintendo Switch 2 face au défi de la rétrocompatibilité physique",
    excerpt: "Nouveau rapport sur les cartouches de jeu de la future console hybride de Nintendo. Quels changements matériels sont attendus ?",
    content: `<p>Nintendo prépare activement l'arrivée de la successeure de sa console phare. Si la puissance brute et l'écran OLED font l'objet de nombreuses spéculations, c'est la question des jeux physiques actuels qui suscite le plus de débats.</p>
              <p>Selon des rapports de développeurs partenaires, les nouvelles cartouches de la Nintendo Switch 2 auraient une taille identique mais disposeraient d'une encoche de sécurité différente pour éviter d'insérer des jeux nouvelle génération dans l'ancienne Switch. Fort heureusement, le lecteur de la Switch 2 sera conçu pour lire les anciennes cartouches, assurant une rétrocompatibilité physique complète dès le lancement.</p>
              <p>Il s'agit d'un choix stratégique indispensable pour rassurer les 140 millions de possesseurs de la console originale et assurer une transition en douceur.</p>`,
    image: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=800&auto=format&fit=crop",
    videoUrl: "",
    tag: "gaming",
    date: "10 Juillet 2026",
    readTime: "5 min",
    likes: 389,
    liked: false,
    featured: false
  }
];

// Flashes d'actualités pour le défilement horizontal (Ticker)
const TICKER_NEWS = [
  "PlayStation 6 : Sortie estimée fin 2027 avec super-résolution par IA",
  "GTA VI : Rockstar Games peaufine les derniers détails du monde ouvert",
  "OpenAI GPT-5 : Présentation imminente avec capacités cognitives avancées",
  "Nintendo Switch 2 : Rétrocompatibilité physique confirmée par les éditeurs",
  "GeForce RTX 5090 : Les spécifications techniques fuitent sur le web",
  "Apple : Des anneaux intelligents AR prévus pour accompagner le Vision Pro"
];

// État Global de l'Application
let posts = [];
let bookmarks = [];
let commentsStore = {}; // { postId: [ {pseudo, text, date} ] }
let activeCategory = 'all';
let searchQuery = '';
let deferredPrompt = null; // PWA Install prompt

// ==========================================
// INITIALISATION DE L'APPLICATION
// ==========================================
document.addEventListener('DOMContentLoaded', async () => {
  // 1. Charger les données (Firebase ou LocalStorage)
  await loadPosts();

  // Load Bookmarks and Comments
  bookmarks = JSON.parse(localStorage.getItem('gstudio_bookmarks') || '[]');
  commentsStore = JSON.parse(localStorage.getItem('gstudio_comments') || '{}');

  // Enregistrement du Service Worker pour la PWA
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js')
      .then(reg => console.log('Service Worker enregistré', reg))
      .catch(err => console.error('Erreur Service Worker', err));
  }

  // Gestion de l'installation PWA
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    const installBtn = document.getElementById('install-pwa-btn');
    if(installBtn) {
      installBtn.style.display = 'flex';
      installBtn.addEventListener('click', async () => {
        installBtn.style.display = 'none';
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        deferredPrompt = null;
      });
    }
  });

  // Initialiser les icônes Lucide
  lucide.createIcons();

  // Initialiser l'état Admin
  initAuthState();

  // Rendre le Ticker d'actu
  renderTicker();

  // Rendre le flux
  renderFeed();

  // Rendre la carte vedette dans le Hero
  renderFeaturedPost();

  // Attacher les écouteurs d'événements
  setupEventListeners();
  
  // Simuler des compteurs sociaux animés
  animateSocialCounters();
});

// ==========================================
// GESTION DES DONNÉES (FIREBASE / LOCAL)
// ==========================================

async function loadPosts() {
  if (USE_FIREBASE && db) {
    try {
      const snapshot = await db.collection('posts').orderBy('timestamp', 'desc').get();
      posts = [];
      snapshot.forEach(doc => {
        posts.push({ id: doc.id, ...doc.data() });
      });
      if(posts.length === 0) {
        posts = [...DEFAULT_POSTS]; // Fallback visuel
      }
      renderFeed();
      return;
    } catch (err) {
      console.error("Erreur de chargement Firebase:", err);
      // Fallback au local
    }
  }
  
  // Chargement LocalStorage
  const storedPosts = localStorage.getItem('gstudio_media_posts');
  if (storedPosts) {
    posts = JSON.parse(storedPosts);
  } else {
    posts = [...DEFAULT_POSTS];
    savePostsToStorage(); // save default to local
  }
  renderFeed();
}

async function savePostsToStorage() {
  if (USE_FIREBASE && db) {
    // Dans Firebase, on sauvegarde 1 par 1 (généralement via le bouton ajouter)
    // Cette fonction sert principalement pour le LocalStorage
    return;
  }
  localStorage.setItem('gstudio_media_posts', JSON.stringify(posts));
}

function saveBookmarks() {
  localStorage.setItem('gstudio_bookmarks', JSON.stringify(bookmarks));
}

function saveComments() {
  localStorage.setItem('gstudio_comments', JSON.stringify(commentsStore));
}

// Rendre le bandeau d'actu
function renderTicker() {
  const tickerContainer = document.getElementById('breaking-ticker');
  if (!tickerContainer) return;

  // Multiplier la liste pour assurer un boucle continue et fluide
  const fullList = [...TICKER_NEWS, ...TICKER_NEWS, ...TICKER_NEWS];
  tickerContainer.innerHTML = fullList.map(news => `
    <div class="ticker-item">
      <span>● FLASH</span> ${news}
    </div>
  `).join('');
}

// Rendre le post vedette (Hero Section)
function renderFeaturedPost() {
  const featuredContainer = document.getElementById('hero-featured-card');
  if (!featuredContainer) return;

  const featured = posts.find(p => p.featured) || posts[0];
  if (!featured) return;

  featuredContainer.innerHTML = `
    <img src="${featured.image}" alt="${featured.title}" class="hero-feature-img">
    <div class="hero-feature-badge">À la une</div>
    <div class="hero-feature-content">
      <span class="hero-feature-tag">#${featured.tag.toUpperCase()}</span>
      <h3 class="hero-feature-title">${featured.title}</h3>
      <p style="font-size: 0.9rem; margin-bottom: 1rem; color: var(--text-secondary);">${featured.excerpt}</p>
      <div class="hero-feature-footer">
        <span><i data-lucide="clock" style="width:12px; height:12px; vertical-align:middle; margin-right:3px;"></i> ${featured.readTime}</span>
        <button class="read-more-btn" onclick="openArticleModal('${featured.id}')">
          Lire l'article <i data-lucide="arrow-right"></i>
        </button>
      </div>
    </div>
  `;
  lucide.createIcons({ attrs: { class: 'lucide-icon' } });
}

// ==========================================
// RENDER FEED GRID
// ==========================================
function renderFeed() {
  const gridContainer = document.getElementById('media-feed-grid');
  if (!gridContainer) return;

  // Filtrer les posts
  const filteredPosts = posts.filter(post => {
    // Filtrage par catégorie
    if (activeCategory !== 'all') {
      if (activeCategory === 'favoris') return bookmarks.includes(post.id);
      if (activeCategory === 'videos' && post.type !== 'video') return false;
      if (activeCategory !== 'videos' && activeCategory !== 'favoris' && post.tag !== activeCategory) return false;
    }

    // Filtrage par recherche
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      const matchTitle = post.title.toLowerCase().includes(query);
      const matchExcerpt = post.excerpt.toLowerCase().includes(query);
      const matchTag = post.tag.toLowerCase().includes(query);
      return matchTitle || matchExcerpt || matchTag;
    }

    return true;
  });

  // Si aucun post ne correspond
  if (filteredPosts.length === 0) {
    gridContainer.innerHTML = `
      <div class="empty-state">
        <i data-lucide="alert-circle"></i>
        <h3>Aucun contenu trouvé</h3>
        <p>Essayez de modifier votre recherche ou sélectionnez une autre catégorie.</p>
      </div>
    `;
    lucide.createIcons();
    return;
  }

  // Générer le HTML pour chaque carte
  gridContainer.innerHTML = filteredPosts.map(post => {
    const isVideo = post.type === 'video';
    const likeClass = post.liked ? 'liked' : '';
    const clickHandler = isVideo 
      ? `onclick="openVideoModal('${post.id}')"` 
      : `onclick="openArticleModal('${post.id}')"`;

    return `
      <article class="media-card ${post.type}" data-id="${post.id}">
        <div class="card-img-container">
          <img src="${post.image}" alt="${post.title}" class="card-img" loading="lazy">
          <span class="card-badge">${isVideo ? 'Vidéo' : 'Actu'}</span>
          
          <div class="card-play-overlay" ${clickHandler}>
            ${isVideo ? `
              <div class="play-btn-circle">
                <i data-lucide="play"></i>
              </div>
            ` : `
              <div class="play-btn-circle" style="background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2);">
                <i data-lucide="eye" style="color: #fff;"></i>
              </div>
            `}
          </div>
        </div>
        
        <div class="card-body">
          <div class="card-meta">
            <span class="card-tag">#${post.tag}</span>
            <span>${post.date}</span>
          </div>
          
          <h3 class="card-title" ${clickHandler} style="cursor:pointer;">${post.title}</h3>
          <p class="card-excerpt">${post.excerpt}</p>
          
          <div class="card-actions">
            <div class="card-reactions">
              <button class="reaction-btn ${likeClass}" onclick="toggleLike('${post.id}', event)">
                <i data-lucide="heart" style="fill: ${post.liked ? 'var(--neon-pink)' : 'transparent'}"></i> 
                <span>${post.likes}</span>
              </button>
              <button class="reaction-btn" onclick="shareArticle('${post.id}', event)">
                <i data-lucide="share-2"></i>
              </button>
            </div>
            
            ${isVideo ? `
              <button class="read-more-btn" onclick="openVideoModal('${post.id}')">
                Regarder <i data-lucide="play" style="width:12px; height:12px;"></i>
              </button>
            ` : `
              <button class="read-more-btn" onclick="openArticleModal('${post.id}')">
                Lire <i data-lucide="chevron-right"></i>
              </button>
            `}
          </div>
        </div>
      </article>
    `;
  }).join('');

  lucide.createIcons();
}

// Liker / Disliker un post
function toggleLike(id, event) {
  event.stopPropagation(); // Éviter d'ouvrir le post
  
  const post = posts.find(p => p.id === id);
  if (!post) return;

  if (post.liked) {
    post.likes--;
    post.liked = false;
  } else {
    post.likes++;
    post.liked = true;
  }

  savePostsToStorage();
  renderFeed();
  renderFeaturedPost();
}

// Simuler le partage sur les réseaux sociaux
function shareArticle(id, event) {
  if (event) event.stopPropagation();
  const post = posts.find(p => p.id === id);
  if (!post) return;

  if (navigator.share) {
    navigator.share({
      title: post.title,
      text: post.excerpt,
      url: window.location.href,
    }).catch(console.error);
  } else {
    alert(`Lien copié pour le partage de : "${post.title}" ! Diffusez-le sur TikTok ou Facebook.`);
  }
}

function shareSocial(platform) {
  alert(`Partage simulé sur ${platform.toUpperCase()} !`);
}

// ==========================================
// FILTRAGE ET RECHERCHE
// ==========================================
function setupEventListeners() {
  // Filtres par boutons de catégories
  const filterContainer = document.getElementById('category-filters');
  if (filterContainer) {
    filterContainer.addEventListener('click', (e) => {
      if (e.target.classList.contains('tag-btn')) {
        // Enlever la classe active de tous les boutons
        filterContainer.querySelectorAll('.tag-btn').forEach(btn => btn.classList.remove('active'));
        // Ajouter à celui cliqué
        e.target.classList.add('active');
        
        activeCategory = e.target.getAttribute('data-filter');
        renderFeed();
      }
    });
  }

  // Filtrage via les liens du header
  document.getElementById('nav-gaming')?.addEventListener('click', () => {
    setActiveFilter('gaming');
  });
  document.getElementById('nav-tech')?.addEventListener('click', () => {
    setActiveFilter('tech');
  });
  document.getElementById('nav-videos')?.addEventListener('click', () => {
    setActiveFilter('videos');
  });

  document.getElementById('nav-favoris')?.addEventListener('click', () => {
    setActiveFilter('favoris');
  });

  // Recherche en temps réel
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderFeed();
    });
  }
}

function setActiveFilter(filterName) {
  activeCategory = filterName;
  const filterContainer = document.getElementById('category-filters');
  if (filterContainer) {
    filterContainer.querySelectorAll('.tag-btn').forEach(btn => {
      if (btn.getAttribute('data-filter') === filterName) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }
  renderFeed();
}

function filterCategory(cat) {
  setActiveFilter(cat);
}

// ==========================================
// MODAL CONTROLLERS
// ==========================================
function openArticleModal(id) {
  const post = posts.find(p => p.id === id);
  if (!post) return;

  document.getElementById('modal-art-image').src = post.image;
  document.getElementById('modal-art-tag').textContent = `#${post.tag.toUpperCase()}`;
  document.getElementById('modal-art-date').textContent = post.date;
  document.getElementById('modal-art-title').textContent = post.title;
  document.getElementById('modal-art-body').innerHTML = post.content;
  
  // Update Bookmark btn state
  const bookmarkBtn = document.getElementById('art-bookmark-btn');
  if(bookmarks.includes(id)) {
    bookmarkBtn.innerHTML = '<i data-lucide="bookmark-minus" style="fill: var(--neon-yellow); color: var(--neon-yellow);"></i> Retirer des favoris';
  } else {
    bookmarkBtn.innerHTML = '<i data-lucide="bookmark"></i> Sauvegarder';
  }
  bookmarkBtn.setAttribute('data-id', id);
  
  renderComments('article', id);

  const modal = document.getElementById('article-modal');
  modal.classList.add('active');
  document.body.style.overflow = 'hidden'; // Bloquer le défilement
  lucide.createIcons();
}

function openVideoModal(id) {
  const post = posts.find(p => p.id === id);
  if (!post) return;

  const player = document.getElementById('custom-video-player');
  player.src = post.videoUrl || "https://assets.mixkit.co/videos/preview/mixkit-keyboard-under-neon-lights-12884-large.mp4";
  player.poster = post.image;

  document.getElementById('modal-vid-tag').textContent = `#${post.tag.toUpperCase()}`;
  document.getElementById('modal-vid-date').textContent = post.date;
  document.getElementById('modal-vid-title').textContent = post.title;
  document.getElementById('modal-vid-description').textContent = post.excerpt;

  // Update Bookmark btn state
  const bookmarkBtn = document.getElementById('vid-bookmark-btn');
  if(bookmarks.includes(id)) {
    bookmarkBtn.innerHTML = '<i data-lucide="bookmark-minus" style="fill: var(--neon-yellow); color: var(--neon-yellow); width:14px; height:14px;"></i> Favori (Sauvegardé)';
  } else {
    bookmarkBtn.innerHTML = '<i data-lucide="bookmark" style="width:14px; height:14px;"></i> Favori';
  }
  bookmarkBtn.setAttribute('data-id', id);
  
  renderComments('video', id);

  const modal = document.getElementById('video-modal');
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';

  // Démarrer la lecture automatiquement
  player.play().catch(e => console.log("L'auto-play a été bloqué par le navigateur", e));
  lucide.createIcons();
}

function openCreatorDashboard() {
  const modal = document.getElementById('dashboard-modal');
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  modal.classList.remove('active');
  document.body.style.overflow = 'auto'; // Rétablir le défilement

  // Si c'est le lecteur vidéo, mettre en pause la vidéo
  if (modalId === 'video-modal') {
    const player = document.getElementById('custom-video-player');
    player.pause();
  }
}

// Fermeture des modales lors d'un clic en dehors
window.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) {
    closeModal(e.target.id);
  }
});

// ==========================================
// SYSTEME D'AUTHENTIFICATION ADMIN
// ==========================================

function initAuthState() {
  if (USE_FIREBASE && auth) {
    auth.onAuthStateChanged((user) => {
      toggleAdminUI(!!user);
    });
  } else {
    // Mode local: admin tjrs off ou géré par un pseudo mdp
    // Pour l'instant, on bloque tout si pas de Firebase (ou on simule un login local)
  }
}

function toggleAdminUI(isLoggedIn) {
  const adminBtns = document.querySelectorAll('.admin-only-btn');
  const loginBtn = document.getElementById('login-btn');
  
  if (isLoggedIn) {
    adminBtns.forEach(btn => btn.style.display = 'flex');
    if(loginBtn) loginBtn.innerHTML = '<i data-lucide="log-out"></i> Déconnexion';
    if(loginBtn) loginBtn.onclick = () => auth.signOut();
  } else {
    adminBtns.forEach(btn => btn.style.display = 'none');
    if(loginBtn) loginBtn.innerHTML = '<i data-lucide="lock"></i> Admin';
    if(loginBtn) loginBtn.onclick = openLoginModal;
  }
  lucide.createIcons();
}

function openLoginModal() {
  document.getElementById('login-modal').classList.add('active');
  document.getElementById('login-error').innerText = '';
}

async function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value;
  const pass = document.getElementById('login-password').value;
  const errorDiv = document.getElementById('login-error');
  
  if (USE_FIREBASE && auth) {
    try {
      errorDiv.innerText = 'Connexion en cours...';
      await auth.signInWithEmailAndPassword(email, pass);
      closeModal('login-modal');
      // Le onAuthStateChanged va gérer l'UI
    } catch(err) {
      errorDiv.innerText = 'Erreur : Identifiants incorrects ou Firebase mal configuré.';
      console.error(err);
    }
  } else {
    // Mode Simulation (mot de passe "admin123")
    if (pass === "admin123") {
      closeModal('login-modal');
      toggleAdminUI(true);
      // On remplace le bouton decco par un reload en simulation
      const loginBtn = document.getElementById('login-btn');
      if(loginBtn) loginBtn.onclick = () => location.reload();
      alert("Connecté en mode Simulation Locale (Firebase désactivé)");
    } else {
      errorDiv.innerText = 'Mode Simulation : le mot de passe est admin123';
    }
  }
}

// ==========================================
// COMMENTS & BOOKMARKS LOGIC
// ==========================================
function toggleBookmarkModal(type) {
  const btn = document.getElementById(type === 'article' ? 'art-bookmark-btn' : 'vid-bookmark-btn');
  const id = btn.getAttribute('data-id');
  if(!id) return;
  
  if (bookmarks.includes(id)) {
    bookmarks = bookmarks.filter(b => b !== id);
  } else {
    bookmarks.push(id);
  }
  saveBookmarks();
  
  // Re-render btn state
  if (type === 'article') {
    openArticleModal(id);
  } else {
    openVideoModal(id);
  }
  
  // Update feed if in favoris mode
  if (activeCategory === 'favoris') renderFeed();
}

function renderComments(type, id) {
  const list = document.getElementById(`modal-${type === 'article' ? 'art' : 'vid'}-comments-list`);
  const comments = commentsStore[id] || [];
  
  if (comments.length === 0) {
    list.innerHTML = '<p style="color: var(--text-muted); font-size: 0.9rem; margin-bottom: 1rem;">Soyez le premier à commenter !</p>';
  } else {
    list.innerHTML = comments.map(c => `
      <div style="background: rgba(255,255,255,0.03); padding: 0.8rem; border-radius: 6px; margin-bottom: 0.5rem; border: 1px solid var(--border-color);">
        <div style="font-weight: bold; color: var(--neon-cyan); font-size: 0.85rem;">${c.pseudo} <span style="color: var(--text-muted); font-size: 0.75rem; font-weight: normal; float: right;">${c.date}</span></div>
        <div style="font-size: 0.95rem; margin-top: 0.3rem;">${c.text}</div>
      </div>
    `).join('');
  }
}

function handleCommentSubmit(event, type) {
  event.preventDefault();
  const btn = document.getElementById(type === 'article' ? 'art-bookmark-btn' : 'vid-bookmark-btn');
  const id = btn.getAttribute('data-id');
  
  const pseudoInput = document.getElementById(`${type === 'article' ? 'art' : 'vid'}-comment-pseudo`);
  const textInput = document.getElementById(`${type === 'article' ? 'art' : 'vid'}-comment-text`);
  
  if(!id || !pseudoInput.value || !textInput.value) return;
  
  const newComment = {
    pseudo: pseudoInput.value,
    text: textInput.value,
    date: new Date().toLocaleDateString('fr-FR')
  };
  
  if(!commentsStore[id]) commentsStore[id] = [];
  commentsStore[id].push(newComment);
  saveComments();
  
  // Clear inputs
  textInput.value = '';
  renderComments(type, id);
}

// ==========================================
// CREATOR DASHBOARD LOGIC (ADMIN PANEL)
// ==========================================
function switchDashboardTab(tabType) {
  const tabArticle = document.getElementById('tab-btn-article');
  const tabVideo = document.getElementById('tab-btn-video');
  const videoGroup = document.getElementById('video-url-group');
  const readTimeGroup = document.getElementById('read-time-group');
  const contentBodyGroup = document.getElementById('content-body-group');
  const postTypeHidden = document.getElementById('post-type');

  postTypeHidden.value = tabType;

  if (tabType === 'article') {
    tabArticle.classList.add('active');
    tabVideo.classList.remove('active');
    videoGroup.style.display = 'none';
    readTimeGroup.style.display = 'flex';
    contentBodyGroup.style.display = 'flex';
    document.getElementById('post-content').required = true;
  } else {
    tabArticle.classList.remove('active');
    tabVideo.classList.add('active');
    videoGroup.style.display = 'flex';
    readTimeGroup.style.display = 'none';
    contentBodyGroup.style.display = 'none';
    document.getElementById('post-content').required = false;
  }
}

function handlePostSubmit(event) {
  event.preventDefault();

  const type = document.querySelector('.dashboard-tab.active').getAttribute('data-type');
  const newId = 'post-' + Date.now();

  let newPost = null;

  if (type === 'article') {
    newPost = {
      id: newId,
      type: 'article',
      tag: document.getElementById('art-tag').value,
      title: document.getElementById('art-title').value,
      excerpt: document.getElementById('art-excerpt').value,
      content: document.getElementById('art-content').value.replace(/\n/g, '<br>'), // Simple convertisseur de sauts de ligne
      date: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }),
      timestamp: Date.now()
    };
  } else {
    newPost = {
      id: newId,
      type: 'video',
      tag: 'videos',
      title: document.getElementById('vid-title').value,
      excerpt: document.getElementById('vid-desc').value,
      videoUrl: document.getElementById('vid-url').value,
      date: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }),
      timestamp: Date.now()
    };
  }

  const btnSubmit = document.getElementById('btn-submit-post');
  const originalText = btnSubmit.innerHTML;
  btnSubmit.innerText = "Publication en cours...";
  btnSubmit.disabled = true;

  if (USE_FIREBASE && db) {
    // Sauvegarde Firebase
    db.collection('posts').doc(newId).set(newPost).then(() => {
      posts.unshift(newPost); // Ajout au début du tableau local
      renderFeed();
      closeModal('dashboard-modal');
      document.getElementById('creator-form').reset();
      alert("Publié avec succès en ligne !");
    }).catch(err => {
      console.error(err);
      alert("Erreur de publication.");
    }).finally(() => {
      btnSubmit.innerHTML = originalText;
      btnSubmit.disabled = false;
    });
  } else {
    // Sauvegarde Locale
    posts.unshift(newPost);
    savePostsToStorage();
    renderFeed();
    closeModal('dashboard-modal');
    document.getElementById('creator-form').reset();
    btnSubmit.innerHTML = originalText;
    btnSubmit.disabled = false;
    alert("Félicitations ! Votre nouveau post a été publié avec succès (Mode Local).");
  }
}

// Simuler la soumission de la newsletter
function handleNewsletterSubmit(event) {
  event.preventDefault();
  alert("Merci pour votre inscription ! Vous recevrez nos meilleures actus gaming/tech dès lundi prochain.");
  event.target.reset();
}

// Animation fictive des compteurs pour ajouter du dynamisme
function animateSocialCounters() {
  const tiktok = document.getElementById('tiktok-stats');
  const facebook = document.getElementById('facebook-stats');
  const twitch = document.getElementById('twitch-stats');

  if (tiktok) animateCounter(tiktok, 125, 'K');
  if (facebook) animateCounter(facebook, 48, 'K');
  if (twitch) animateCounter(twitch, 12, 'K');
}

function animateCounter(element, targetValue, suffix) {
  let currentValue = 0;
  const duration = 2000; // 2s
  const stepTime = Math.abs(Math.floor(duration / targetValue));
  
  const timer = setInterval(() => {
    currentValue += 1;
    element.textContent = currentValue + suffix;
    if (currentValue >= targetValue) {
      element.textContent = targetValue + suffix;
      clearInterval(timer);
    }
  }, Math.max(stepTime, 20));
}
