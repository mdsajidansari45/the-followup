/* ═══════════════════════════════════════════════════════
   THE FOLLOWUP - NEWS WEBSITE (JavaScript)
   ═══════════════════════════════════════════════════════ */

// ---------- DATA ----------
var CATEGORIES = {
  world: "World", politics: "Politics", technology: "Technology",
  sports: "Sports", entertainment: "Entertainment", business: "Business",
  health: "Health", science: "Science"
};

var AUTHORS = [
  { name: "Sarah Mitchell", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop&crop=face" },
  { name: "James Rodriguez", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face" },
  { name: "Priya Sharma", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face" },
  { name: "David Kim", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face" },
  { name: "Fatima Al-Rashid", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=40&h=40&fit=crop&crop=face" },
  { name: "Alex Thompson", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face" }
];

var IMAGES = [
  "https://images.unsplash.com/photo-1504711434969-e33886168d6c?w=600&h=350&fit=crop",
  "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=350&fit=crop",
  "https://images.unsplash.com/photo-1461896836934-bd45ba8fcf9b?w=600&h=350&fit=crop",
  "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&h=350&fit=crop",
  "https://images.unsplash.com/photo-1566837945700-30057527ade0?w=600&h=350&fit=crop",
  "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&h=350&fit=crop",
  "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&h=350&fit=crop",
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=350&fit=crop",
  "https://images.unsplash.com/photo-1559136555-9303baea9153?w=600&h=350&fit=crop",
  "https://images.unsplash.com/photo-1579165466741-7f35e212b7a6?w=600&h=350&fit=crop",
  "https://images.unsplash.com/photo-1550784348-7bb2e77f3a1c?w=600&h=350&fit=crop",
  "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&h=350&fit=crop",
  "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=350&fit=crop",
  "https://images.unsplash.com/photo-1550779-1d7e3da7f6d5?w=600&h=350&fit=crop",
  "https://images.unsplash.com/photo-1505238680356-6672f9b1874f?w=600&h=350&fit=crop"
];

var HEADLINES = [
  "Global Leaders Unite for Historic Climate Accord in Geneva",
  "Tech Stocks Surge as AI Industry Hits $2 Trillion Valuation",
  "Underdogs Clinch Championship in Dramatic Penalty Shootout",
  "Breakthrough Cancer Treatment Shows 90% Success Rate in Trials",
  "Ancient City Discovery Rewrites Early Human Civilization History",
  "Quantum Computer Breaks All Processing Speed Records",
  "Central Bank Announces Major Policy Shift Markets React",
  "James Webb Telescope Captures Never Seen Galaxy Formation",
  "Electric Vehicle Sales Skyrocket 340% Year Over Year Globally",
  "Cyclone Warning Issued for Coastal Regions Evacuations Underway",
  "Major Oil Discovery Off Coast Could Reshape Energy Markets",
  "EdTech Revolution Remote Learning Sees Explosive Growth",
  "SpaceX Successfully Launches 100th Mission of the Year",
  "New Study Reveals Shocking Link Between Sleep and Brain Health",
  "World Cup 2026 Host Cities Announced with Record Infrastructure",
  "Global Cybersecurity Summit Addresses AI Powered Threats",
  "Rare Earth Discovery Supercharges Green Technology",
  "Fusion Energy Breakthrough Brings Clean Power Closer to Reality",
  "Record Breaking Heatwave Sweeps Across Europe",
  "New Species Discovered in Deep Ocean Expedition",
  "Global Food Prices Drop for Third Consecutive Month",
  "5G Network Expansion Reaches Rural Communities Worldwide",
  "Historic Peace Deal Signed Between Warring Nations",
  "Major Earthquake Triggers Tsunami Warning in Pacific",
  "Artificial Intelligence Creates Groundbreaking New Drug",
  "Space Station Celebrates 25 Years in Orbit",
  "Battery Technology Doubles Electric Vehicle Range",
  "Global Summit on Digital Economy Opens in Singapore",
  "Revolutionary Water Purification System Could End Water Scarcity",
  "New Renewable Energy Grid Powers Million Homes",
  "Historic Archaeological Find in Egyptian Desert",
  "Breakthrough Gene Therapy Cures Genetic Disorder",
  "Global Tourism Reaches Record High Post Pandemic",
  "Innovative Farming Tech Boosts Crop Yields 300 Percent",
  "Major Ocean Cleanup Project Removes Record Amount of Plastic",
  "New High Speed Rail Network Connects Major Cities"
];

var SUMMARIES = [
  "Over 190 nations have signed the most ambitious climate agreement in history marking a turning point for global action.",
  "The AI sector reaches a combined valuation of $2 trillion driving market optimism and record growth worldwide.",
  "In a stunning upset the underdog team secured victory through a dramatic penalty shootout that kept fans on the edge.",
  "A revolutionary treatment has shown 90 percent effectiveness in late stage human trials offering hope to millions.",
  "Archaeologists uncovered an ancient city deep in the jungle challenging existing theories about early civilization.",
  "Scientists achieve a major breakthrough with a processor that performs in seconds what would take years.",
  "The central bank announced a major policy shift to control inflation while maintaining economic growth momentum.",
  "The James Webb Space Telescope captured images of galaxy formation from the early universe providing new insights.",
  "Global EV sales surged 340 percent compared to last year as more countries push for green transportation.",
  "A powerful cyclone approaches coastal areas with authorities beginning mass evacuations in vulnerable regions.",
  "A massive oil discovery off the coast could shift global energy dynamics and impact prices worldwide.",
  "The education technology sector experiences explosive growth as remote learning adoption accelerates globally.",
  "SpaceX launched its 100th mission this year marking a new milestone in commercial spaceflight achievement.",
  "New research shows a direct correlation between sleep quality and long term brain health with surprising findings.",
  "The 2026 World Cup host cities announced with unprecedented investments in stadiums and infrastructure.",
  "Cybersecurity leaders gather to address growing threats from AI powered attacks on critical infrastructure.",
  "A newly discovered rare earth mineral deposit could revolutionize green technology manufacturing worldwide.",
  "Scientists achieve major fusion energy breakthrough bringing clean unlimited power closer to reality.",
  "A record breaking heatwave sweeps across Europe prompting emergency measures and health warnings.",
  "Marine biologists discover over a dozen new species in the deepest parts of the ocean during an expedition.",
  "Global food prices dropped for three months providing relief to consumers worldwide amid economic uncertainty.",
  "5G network expansion reaches rural communities enabling better access to education and healthcare.",
  "A historic peace deal is signed between warring nations bringing hope for lasting stability in the region.",
  "A major earthquake triggers tsunami warnings across the Pacific Ocean with coastal nations on high alert.",
  "An AI system designed a groundbreaking new drug for treatment of chronic diseases worldwide.",
  "The space station celebrates 25 years of continuous human presence in orbit around Earth.",
  "A revolutionary new battery technology doubles the range of electric vehicles potentially transforming the industry.",
  "Global leaders gather in Singapore for the Digital Economy Summit to shape the future of technology.",
  "A new water purification system powered by sunlight could provide clean water to millions in developing nations.",
  "The worlds largest renewable energy grid goes online powering over a million homes with clean energy.",
  "Archaeologists in Egypt discover a tomb filled with artifacts that could rewrite ancient history.",
  "A breakthrough gene therapy successfully cures a previously incurable genetic disorder in clinical trials.",
  "Global tourism reaches record high as travel rebounds post pandemic with new destinations emerging.",
  "Smart farming technology using AI and drones boosts crop yields by 300 percent for small farmers.",
  "The largest ocean cleanup operation removes a record amount of plastic from the Great Pacific Garbage Patch.",
  "A new high speed rail network connects major cities reducing travel time and carbon emissions significantly."
];

// ---------- BUILD ARTICLES ----------
var fullArticles = [];

function buildArticles() {
  var cats = Object.keys(CATEGORIES);
  for (var i = 0; i < 36; i++) {
    var c = cats[i % cats.length];
    var au = AUTHORS[i % AUTHORS.length];
    var img = IMAGES[i % IMAGES.length];
    var title = HEADLINES[i % HEADLINES.length];
    var summary = SUMMARIES[i % SUMMARIES.length];
    var hrs = Math.floor(Math.random() * 72) + 1;
    var views = Math.floor(Math.random() * 50000) + 500;
    var mins = Math.floor(Math.random() * 5) + 2;
    var viewsStr = views < 1000 ? String(views) : (views / 1000).toFixed(1) + "K";
    var bodyText = summary + " This detailed article from The Followup explores this story in depth with expert analysis and comprehensive reporting from our team of journalists around the world. " + summary;
    fullArticles.push({
      id: i,
      category: c,
      categoryLabel: CATEGORIES[c],
      title: title,
      summary: summary,
      fullText: bodyText,
      image: img,
      author: au.name,
      authorAvatar: au.avatar,
      timeAgo: hrs + "h ago",
      views: viewsStr,
      readingTime: mins
    });
  }
}
buildArticles();

// ---------- STATE ----------
var currentCategory = "all";
var visibleCount = 6;
var PAGE_INC = 6;
var currentArticles = fullArticles.slice();

// ---------- RENDER NEWS GRID ----------
function renderNews(articles, append) {
  var grid = document.getElementById("newsGrid");
  if (!append) grid.innerHTML = "";
  var toShow = articles.slice(0, visibleCount);
  for (var i = 0; i < toShow.length; i++) {
    var a = toShow[i];
    var card = document.createElement("div");
    card.className = "news-card";
    card.style.animationDelay = String(i * 0.05) + "s";
    var fallbackImg = "https://via.placeholder.com/600x350/1e293b/94a3b8?text=The+Followup";
    card.innerHTML =
      '<img src="' + a.image + '" alt="' + a.title + '" loading="lazy" onerror="this.src=\'' + fallbackImg + '\'" />' +
      '<div class="card-body">' +
        '<span class="cat-tag">' + a.categoryLabel + '</span>' +
        '<h3>' + a.title + '</h3>' +
        '<p>' + a.summary + '</p>' +
        '<div class="card-meta">' +
          '<span><i class="fas fa-user"></i> ' + a.author + '</span>' +
          '<span><i class="fas fa-clock"></i> ' + a.timeAgo + '</span>' +
          '<span class="reading-time"><i class="far fa-clock"></i> ' + a.readingTime + ' min read</span>' +
        '</div>' +
      '</div>';
    card.addEventListener("click", makeOpener(a.id));
    grid.appendChild(card);
  }
  var btn = document.getElementById("loadMore");
  var left = articles.length - visibleCount;
  if (articles.length === 0) {
    grid.innerHTML = '<div class="no-results"><i class="fas fa-search-minus"></i><h3>No articles found</h3><p>Try a different search term or category.</p></div>';
    btn.style.display = 'none';
    return;
  }
  btn.style.display = '';
  if (left <= 0) {
    btn.innerHTML = '<i class="fas fa-check"></i> All articles loaded';
    btn.disabled = true;
  } else {
    btn.innerHTML = '<i class="fas fa-sync-alt"></i> Load More (' + left + ' left)';
    btn.disabled = false;
  }
}

function makeOpener(id) {
  return function() { openArticle(id); };
}

// ---------- RENDER TRENDING ----------
function renderTrending() {
  var grid = document.getElementById("trendingGrid");
  var sorted = fullArticles.slice().sort(function(a, b) {
    return parseFloat(b.views) - parseFloat(a.views);
  }).slice(0, 6);
  for (var i = 0; i < sorted.length; i++) {
    var a = sorted[i];
    var card = document.createElement("div");
    card.className = "trending-card";
    var num = String(i + 1).padStart(2, "0");
    card.innerHTML =
      '<span class="trending-number">' + num + '</span>' +
      '<div><h4>' + a.title + '</h4>' +
      '<div class="trending-meta">' +
      '<span><i class="fas fa-eye"></i> ' + a.views + ' views</span>' +
      '<span><i class="fas fa-folder"></i> ' + a.categoryLabel + '</span>' +
      '</div></div>';
    card.addEventListener("click", makeOpener(a.id));
    grid.appendChild(card);
  }
}

// ---------- SEARCH ----------
function performSearch() {
  var q = document.getElementById("searchInput").value.trim().toLowerCase();
  if (q === "") {
    currentArticles = fullArticles.slice();
  } else {
    currentArticles = fullArticles.filter(function(a) {
      return a.title.toLowerCase().indexOf(q) !== -1 ||
             a.summary.toLowerCase().indexOf(q) !== -1 ||
             a.categoryLabel.toLowerCase().indexOf(q) !== -1;
    });
  }
  visibleCount = PAGE_INC;
  filterByCategory(currentCategory);
}

// ---------- FILTER BY CATEGORY ----------
function filterByCategory(cat) {
  currentCategory = cat;
  visibleCount = PAGE_INC;
  if (cat === "all") {
    currentArticles = fullArticles.slice();
  } else {
    currentArticles = fullArticles.filter(function(a) { return a.category === cat; });
  }
  renderNews(currentArticles, false);
  var tabs = document.querySelectorAll("#catTabs .tab");
  for (var i = 0; i < tabs.length; i++) {
    tabs[i].classList.remove("active");
  }
  var activeTab = document.querySelector('#catTabs .tab[data-cat="' + cat + '"]');
  if (activeTab) activeTab.classList.add("active");
}

// ---------- MODAL ----------
function openArticle(id) {
  var a = null;
  for (var i = 0; i < fullArticles.length; i++) {
    if (fullArticles[i].id === id) { a = fullArticles[i]; break; }
  }
  if (!a) return;
  var fallback = "https://via.placeholder.com/800x400/1e293b/94a3b8?text=The+Followup";
  var sentences = a.fullText.split(".");
  var textHtml = "";
  for (var k = 0; k < sentences.length; k++) {
    var s = sentences[k].trim();
    if (s.length > 0) textHtml += "<p>" + s + ".</p>";
  }
  textHtml += '<p><strong>This article was published by The Followup. All rights reserved.</strong></p>';
  var html =
    '<img src="' + a.image + '" alt="' + a.title + '" onerror="this.src=\'' + fallback + '\'" />' +
    '<span class="modal-cat">' + a.categoryLabel + '</span>' +
    '<h2>' + a.title + '</h2>' +
    '<div class="modal-meta">' +
      '<img src="' + a.authorAvatar + '" style="width:28px;height:28px;border-radius:50%;object-fit:cover;display:inline;vertical-align:middle;margin-right:4px;" alt="' + a.author + '" />' +
      '<span>' + a.author + '</span><span>|</span>' +
      '<span><i class="fas fa-clock"></i> ' + a.timeAgo + '</span><span>|</span>' +
      '<span><i class="fas fa-eye"></i> ' + a.views + ' views</span><span>|</span>' +
      '<span><i class="far fa-clock"></i> ' + a.readingTime + ' min read</span>' +
    '</div>' +
    '<div class="modal-text">' + textHtml + '</div>' +
    '<div class="share-section">' +
      '<span>Share this article:</span>' +
      '<button class="share-btn" onclick="shareArticle(\'facebook\')"><i class="fab fa-facebook-f"></i></button>' +
      '<button class="share-btn" onclick="shareArticle(\'twitter\')"><i class="fab fa-twitter"></i></button>' +
      '<button class="share-btn" onclick="shareArticle(\'whatsapp\')"><i class="fab fa-whatsapp"></i></button>' +
      '<button class="share-btn" onclick="shareArticle(\'telegram\')"><i class="fab fa-telegram-plane"></i></button>' +
      '<button class="share-btn" onclick="copyLink()"><i class="fas fa-link"></i></button>' +
    '</div>';
  document.getElementById("modalBody").innerHTML = html;
  document.getElementById("articleModal").classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("articleModal").classList.remove("active");
  document.body.style.overflow = "";
}

function shareArticle(platform) {
  var url = window.location.href;
  var text = "Check this article on The Followup!";
  var links = {
    facebook: "https://facebook.com/sharer/sharer.php?u=" + encodeURIComponent(url),
    twitter: "https://twitter.com/intent/tweet?text=" + encodeURIComponent(text) + "&url=" + encodeURIComponent(url),
    whatsapp: "https://api.whatsapp.com/send?text=" + encodeURIComponent(text + " " + url),
    telegram: "https://t.me/share/url?url=" + encodeURIComponent(url) + "&text=" + encodeURIComponent(text)
  };
  if (links[platform]) window.open(links[platform], "_blank", "width=600,height=400");
  showToast("Shared on " + platform.charAt(0).toUpperCase() + platform.slice(1));
}

function copyLink() {
  navigator.clipboard.writeText(window.location.href).then(function() {
    showToast("Link copied to clipboard!");
  });
}

// ---------- BREAKING NEWS ----------
function closeBreaking() {
  document.getElementById("breakingBar").style.display = "none";
}

// ---------- TOAST ----------
function showToast(msg) {
  var t = document.getElementById("toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(function() { t.classList.remove("show"); }, 2500);
}

// ---------- NEWSLETTER ----------
document.getElementById("newsletterForm").addEventListener("submit", function(e) {
  e.preventDefault();
  var email = document.getElementById("newsletterEmail").value;
  if (email) {
    showToast("Thanks for subscribing! Welcome to The Followup.");
    document.getElementById("newsletterEmail").value = "";
  }
});

// ---------- LIVE CLOCK ----------
function updateClock() {
  var n = new Date();
  document.getElementById("liveClock").textContent = n.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true });
  document.getElementById("liveDate").textContent = n.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric", year: "numeric" });
}
updateClock();
setInterval(updateClock, 1000);

// ---------- THEME ----------
var themeToggle = document.getElementById("themeToggle");
var isDark = localStorage.getItem("theme") === "dark";
if (isDark) document.body.classList.add("dark");
themeToggle.addEventListener("click", function() {
  isDark = !isDark;
  document.body.classList.toggle("dark", isDark);
  localStorage.setItem("theme", isDark ? "dark" : "light");
  themeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
});

// ---------- HAMBURGER ----------
document.getElementById("hamburger").addEventListener("click", function() {
  document.getElementById("navLinks").classList.toggle("open");
});

// ---------- SCROLL EVENTS ----------
window.addEventListener("scroll", function() {
  var btt = document.getElementById("backToTop");
  var nav = document.getElementById("navbar");
  if (btt) btt.classList.toggle("visible", window.scrollY > 400);
  if (nav) nav.classList.toggle("scrolled", window.scrollY > 50);
});
document.getElementById("backToTop").addEventListener("click", function() {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ---------- CATEGORY TABS ----------
document.getElementById("catTabs").addEventListener("click", function(e) {
  var btn = e.target.closest(".tab");
  if (!btn) return;
  filterByCategory(btn.getAttribute("data-cat"));
});

// ---------- LOAD MORE ----------
document.getElementById("loadMore").addEventListener("click", function() {
  visibleCount += PAGE_INC;
  renderNews(currentArticles, false);
});

// ---------- SEARCH ----------
document.getElementById("searchInput").addEventListener("keyup", function(e) {
  if (e.key === "Enter") performSearch();
});
document.getElementById("searchBtn").addEventListener("click", performSearch);

// ---------- MODAL CLOSE ----------
document.getElementById("articleModal").addEventListener("click", function(e) {
  if (e.target.id === "articleModal") closeModal();
});
document.addEventListener("keydown", function(e) {
  if (e.key === "Escape") closeModal();
});

// ---------- SCROLL REVEAL ----------
function setupScrollReveal() {
  var sections = document.querySelectorAll(".latest-news, .trending, .video-section, .opinion, .newsletter");
  sections.forEach(function(el) {
    el.classList.add("reveal");
  });
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -50px 0px" });
    sections.forEach(function(el) { observer.observe(el); });
  } else {
    sections.forEach(function(el) { el.classList.add("visible"); });
  }
}

// ---------- KEYBOARD SHORTCUT ----------
document.addEventListener("keydown", function(e) {
  // Ctrl/Cmd + K to focus search
  if ((e.ctrlKey || e.metaKey) & e.key === "k") {
    e.preventDefault();
    document.getElementById("searchInput").focus();
  }
  // / to focus search
  if (e.key === "/" && e.target.tagName !== "INPUT" & e.target.tagName !== "TEXTAREA") {
    e.preventDefault();
    document.getElementById("searchInput").focus();
  }
});

// ---------- NEWS CARD IMAGE HOVER PARALLAX ----------
// Handled purely by CSS transforms

// ---------- INIT ----------
document.addEventListener("DOMContentLoaded", function() {
  renderNews(currentArticles, false);
  renderTrending();
  setupScrollReveal();
  if (isDark) themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
  console.log("The Followup - News Website Loaded");
});

// ═══════════════════════════════════════════════════════════════
// THE FOLLOWUP — IMPROVED UI v3 (NEW FEATURES)
// ═══════════════════════════════════════════════════════════════

// ---------- SCROLL PROGRESS BAR ----------
function updateProgressBar() {
  var scrollTop = window.scrollY;
  var docHeight = document.documentElement.scrollHeight - window.innerHeight;
  var progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  var bar = document.getElementById("progressBar");
  if (bar) bar.style.width = progress + "%";
}
window.addEventListener("scroll", updateProgressBar);

// ---------- 3D CARD TILT EFFECT ----------
function setupCardTilt() {
  var cards = document.querySelectorAll(".news-card");
  cards.forEach(function(card) {
    card.addEventListener("mousemove", function(e) {
      var rect = card.getBoundingClientRect();
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;
      var centerX = rect.width / 2;
      var centerY = rect.height / 2;
      var rotateX = (y - centerY) / 12;
      var rotateY = (centerX - x) / 12;
      card.style.transform =
        "translateY(-8px) perspective(1000px) rotateX(" + rotateX + "deg) rotateY(" + rotateY + "deg) scale(1";
      card.style.boxShadow =
        (-rotateY * 0.5 + 5) + "px " + (rotateX * 0.5 + 10) + "px 40px rgba(0,0,0,0.15)";
    });
    card.addEventListener("mouseleave", function() {
      card.style.transform = "";
      card.style.boxShadow = "";
    });
  });
}

// ---------- STATS COUNTER ----------
function animateCounters() {
  var counters = document.querySelectorAll(".stat-number");
  if (counters.length === 0) return;
  if (!("IntersectionObserver" in window)) {
    counters.forEach(function(c) {
      c.textContent = c.getAttribute("data-target");
    });
    return;
  }
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        var counter = entry.target;
        var target = parseInt(counter.getAttribute("data-target"));
        var duration = 2000;
        var start = performance.now();
        var suffix = target >= 1000 ? "+" : "";
        function update(now) {
          var elapsed = now - start;
          var progress = Math.min(elapsed / duration, 1);
          var eased = 1 - Math.pow(1 - progress, 3);
          var current = Math.floor(eased * target);
          if (target >= 1000) {
            current = Math.floor(current / 1000);
            counter.textContent = current + "K+";
          } else {
            counter.textContent = current + "+";
          }
          if (progress < 1) requestAnimationFrame(update);
          else observer.unobserve(counter);
        }
        requestAnimationFrame(update);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(function(c) { observer.observe(c); });
}

// ---------- PARTICLES ----------
function createParticles() {
  var container = document.getElementById("particles");
  if (!container || document.body.classList.contains("dark")) return;
  for (var i = 0; i < 20; i++) {
    var p = document.createElement("div");
    p.className = "particle";
    p.style.left = Math.random() * 100 + "%";
    p.style.animationDuration = (Math.random() * 6 + 4) + "s";
    p.style.animationDelay = Math.random() * 6 + "s";
    p.style.width = p.style.height = (Math.random() * 4 + 2) + "px";
    p.style.opacity = Math.random() * 0.4 + 0.1;
    container.appendChild(p);
  }
}

// ---------- BUTTON RIPPLE ----------
function setupRipple() {
  document.querySelectorAll(".load-more, .tab, .newsletter-form button").forEach(function(btn) {
    btn.classList.add("ripple-btn");
  });
}

// ---------- MOBILE DRAWER ----------
function setupDrawer() {
  var body = document.body;
  var drawer = document.createElement("div");
  drawer.className = "drawer-overlay";
  drawer.id = "drawerOverlay";
  body.appendChild(drawer);

  var nav = document.createElement("nav");
  nav.className = "drawer-nav";
  nav.id = "drawerNav";
  nav.innerHTML =
    '<div class="drawer-header">' +
      '<h3><i class="fas fa-newspaper" style="color:var(--primary);margin-right:8px;"></i> The Followup</h3>' +
      '<button class="drawer-close" id="drawerClose"><i class="fas fa-times"></i></button>' +
    '</div>' +
    '<ul class="drawer-links">' +
      '<li><a href="#" class="active" data-cat="all">Home</a></li>' +
      '<li><a href="#" data-cat="world">World</a></li>' +
      '<li><a href="#" data-cat="politics">Politics</a></li>' +
      '<li><a href="#" data-cat="technology">Technology</a></li>' +
      '<li><a href="#" data-cat="sports">Sports</a></li>' +
      '<li><a href="#" data-cat="entertainment">Entertainment</a></li>' +
      '<li><a href="#" data-cat="business">Business</a></li>' +
      '<li><a href="#" data-cat="health">Health</a></li>' +
      '<li><a href="#" data-cat="science">Science</a></li>' +
      '<li><a href="#videos">Videos</a></li>' +
      '<li><a href="#opinion">Opinion</a></li>' +
    '</ul>';
  body.appendChild(nav);

  // Drawer open/close
  document.getElementById("hamburger").addEventListener("click", function(e) {
    e.stopPropagation();
    document.getElementById("drawerNav").classList.toggle("open");
    document.getElementById("drawerOverlay").classList.toggle("active");
    document.getElementById("navLinks").classList.remove("open"); // hide old menu
  });
  document.getElementById("drawerClose").addEventListener("click", closeDrawer);
  document.getElementById("drawerOverlay").addEventListener("click", closeDrawer);

  function closeDrawer() {
    document.getElementById("drawerNav").classList.remove("open");
    document.getElementById("drawerOverlay").classList.remove("active");
  }

  // Drawer nav clicks — filter articles
  document.querySelectorAll(".drawer-links a").forEach(function(a) {
    a.addEventListener("click", function(e) {
      e.preventDefault();
      var cat = this.getAttribute("data-cat");
      if (cat) filterByCategory(cat);
      closeDrawer();
      document.querySelectorAll(".drawer-links a").forEach(function(l) { l.classList.remove("active"); });
      this.classList.add("active");
      // Scroll to news
      document.querySelector(".latest-news").scrollIntoView({ behavior: "smooth" });
    });
  });
}

// ---------- FLOATING SHARE ----------
function setupFloatingShare() {
  var bar = document.createElement("div");
  bar.className = "floating-share";
  bar.id = "floatingShare";
  bar.innerHTML =
    '<a href="#" onclick="shareArticle(\'facebook\')" title="Share on Facebook"><i class="fab fa-facebook-f"></i></a>' +
    '<a href="#" onclick="shareArticle(\'twitter\')" title="Share on Twitter"><i class="fab fa-twitter"></i></a><a href="#" onclick="shareArticle(\'whatsapp\')" title="Share on WhatsApp"><i class="fab fa-whatsapp"></i></a>' +
    '<a href="#" onclick="shareArticle(\'telegram\')" title="Share on Telegram"><i class="fab fa-telegram-plane"></i></a>';
  document.body.appendChild(bar);

  window.addEventListener("scroll", function() {
    var hero = document.querySelector(".hero");
    if (hero) {
      var heroBottom = hero.getBoundingClientRect().bottom;
      document.getElementById("floatingShare").classList.toggle("visible", heroBottom < 0);
    }
  });
}

// ---------- LAZY LOAD WITH BLUR ----------
function setupLazyImages() {
  if (!("IntersectionObserver" in window)) return;
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        var img = entry.target;
        img.classList.add("loaded");
        observer.unobserve(img);
      }
    });
  }, { rootMargin: "100px" });

  document.querySelectorAll(".news-card img, .hero-main img, .video-thumb img").forEach(function(img) {
    img.classList.add("lazy-img");
    observer.observe(img);
    if (img.complete) img.classList.add("loaded");
  });
}

// ---------- READ TIME PROGRESS IN MODAL ----------
var origOpenArticle = openArticle;
function openArticle(id) {
  origOpenArticle(id);
  var modalBody = document.getElementById("modalBody");
  var progress = document.createElement("div");
  progress.className = "modal-reading-progress";
  modalBody.insertBefore(progress, modalBody.firstChild);
}

// ---------- SMOOTH SCROLL FOR INTERNAL LINKS ----------
document.addEventListener("click", function(e) {
  var link = e.target.closest('a[href^="#"]');
  if (link) {
    var target = document.querySelector(link.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  }
});

// ---------- INJECT TILT ON NEWS CARDS ----------
var origRenderNews = renderNews;
function renderNews(articles, append) {
  origRenderNews(articles, append);
  setTimeout(setupCardTilt, 100);
  setTimeout(setupLazyImages, 50);
}

// ---------- OVERRIDE INIT ----------
var origInit = document.addEventListener;
document.addEventListener("DOMContentLoaded", function() {
  // Already handled - just add extras
  setTimeout(function() {
    createParticles();
    setupRipple();
    setupDrawer();
    setupFloatingShare();
    setupLazyImages();
    animateCounters();
    setupCardTilt();
    updateProgressBar();
  }, 200);
});

// ═══════════════════════════════════════════════════════════════
// THE FOLLOWUP - IMPROVED UI v3 (NEW FEATURES)
// ═══════════════════════════════════════════════════════════════

// ---------- SCROLL PROGRESS BAR ----------
window.addEventListener("scroll", function() {
  var scrollTop = window.scrollY;
  var docHeight = document.documentElement.scrollHeight - window.innerHeight;
  var bar = document.getElementById("progressBar");
  if (bar) {
    bar.style.width = (docHeight > 0 ? (scrollTop / docHeight) * 100 : 0) + "%";
  }
});

// ---------- 3D CARD TILT ----------
function setupCardTilt() {
  document.querySelectorAll(".news-card").forEach(function(card) {
    card.addEventListener("mousemove", function(e) {
      var r = this.getBoundingClientRect();
      var x = e.clientX - r.left, y = e.clientY - r.top;
      var rotX = (y - r.height/2) / 12;
      var rotY = (r.width/2 - x) / 12;
      card.style.transform = "perspective(1000px) rotateX(" + rotX + "deg) rotateY(" + rotY + "deg) translateY(-8px)";
      card.style.boxShadow = (-rotY*0.5+8) + "px " + (rotX*0.5+12) + "px 40px rgba(0,0,0,0.12)";
    });
    card.addEventListener("mouseleave", function() {
      card.style.transform = "";
      card.style.boxShadow = "";
    });
  });
}

// ---------- STATS COUNTER ----------
function animateCounters() {
  if (!("IntersectionObserver" in window)) return;
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (e.isIntersecting) {
        var el = e.target;
        var target = parseInt(el.getAttribute("data-target"));
        var large = target >= 1000;
        var duration = 2000, start = performance.now();
        function tick(now) {
          var p = Math.min((now - start) / duration, 1);
          var val = Math.floor((1 - Math.pow(1 - p, 3)) * target);
          el.textContent = large ? Math.floor(val/1000) + "K+" : val + "+";
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll(".stat-number").forEach(function(c) { observer.observe(c); });
}

// ---------- PARTICLES ----------
function createParticles() {
  var c = document.getElementById("particles");
  if (!c) return;
  for (var i = 0; i < 15; i++) {
    var p = document.createElement("div");
    p.className = "particle";
    p.style.cssText = "left:" + Math.random()*100 + "%;animation-duration:" + (Math.random()*6+4) + "s;animation-delay:" + Math.random()*6 + "s;width:" + (Math.random()*4+2) + "px;height:" + (Math.random()*4+2) + "px";
    c.appendChild(p);
  }
}

// ---------- MOBILE DRAWER ----------
(function() {
  var body = document.body;
  var overlay = document.createElement("div");
  overlay.className = "drawer-overlay"; overlay.id = "drawerOverlay";
  body.appendChild(overlay);

  var nav = document.createElement("nav");
  nav.className = "drawer-nav"; nav.id = "drawerNav";
  nav.innerHTML =
    '<div class="drawer-header"><h3><i class="fas fa-newspaper" style="color:var(--primary);margin-right:8px;"></i> The Followup</h3><button class="drawer-close" id="drawerClose"><i class="fas fa-times"></i></button></div>' +
    '<ul class="drawer-links">' +
      '<li><a href="#" class="active" data-cat="all">Home</a></li>' +
      '<li><a href="#" data-cat="world">World</a></li>' +
      '<li><a href="#" data-cat="politics">Politics</a></li>' +
      '<li><a href="#" data-cat="technology">Technology</a></li>' +
      '<li><a href="#" data-cat="sports">Sports</a></li>' +
      '<li><a href="#" data-cat="entertainment">Entertainment</a></li>' +
      '<li><a href="#" data-cat="business">Business</a></li>' +
      '<li><a href="#" data-cat="health">Health</a></li>' +
      '<li><a href="#" data-cat="science">Science</a></li>' +
      '<li><a href="#videos">Videos</a></li>' +
      '<li><a href="#opinion">Opinion</a></li>' +
    '</ul>';
  body.appendChild(nav);

  function closeDrawer() {
    nav.classList.remove("open");
    overlay.classList.remove("active");
  }
  document.getElementById("hamburger").addEventListener("click", function(e) {
    e.stopPropagation();
    nav.classList.toggle("open");
    overlay.classList.toggle("active");
  });
  document.getElementById("drawerClose").addEventListener("click", closeDrawer);
  overlay.addEventListener("click", closeDrawer);

  document.querySelectorAll(".drawer-links a").forEach(function(a) {
    a.addEventListener("click", function(e) {
      e.preventDefault();
      var cat = this.getAttribute("data-cat");
      if (cat) { filterByCategory(cat); }
      closeDrawer();
      document.querySelectorAll(".drawer-links a").forEach(function(l) { l.classList.remove("active"); });
      this.classList.add("active");
      var newsSection = document.querySelector(".latest-news");
      if (newsSection) newsSection.scrollIntoView({ behavior: "smooth" });
    });
  });
})();

// ---------- FLOATING SHARE SIDEBAR ----------
(function() {
  var bar = document.createElement("div");
  bar.className = "floating-share"; bar.id = "floatingShare";
  bar.innerHTML =
    '<a href="#" onclick="shareArticle(\'facebook\')" title="Facebook"><i class="fab fa-facebook-f"></i></a>' +
    '<a href="#" onclick="shareArticle(\'twitter\')" title="Twitter"><i class="fab fa-twitter"></i></a>' +
    '<a href="#" onclick="shareArticle(\'whatsapp\')" title="WhatsApp"><i class="fab fa-whatsapp"></i></a>' +
    '<a href="#" onclick="shareArticle(\'telegram\')" title="Telegram"><i class="fab fa-telegram-plane"></i></a>';
  document.body.appendChild(bar);

  window.addEventListener("scroll", function() {
    var hero = document.querySelector(".hero");
    if (hero) {
      bar.classList.toggle("visible", hero.getBoundingClientRect().bottom < 0);
    }
  });
})();

// ---------- SMOOTH SCROLL FOR ANCHOR LINKS ----------
document.addEventListener("click", function(e) {
  var link = e.target.closest("a[href^=\"#\"]:not([data-cat])");
  if (link) {
    var target = document.querySelector(link.getAttribute("href"));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: "smooth" }); }
  }
});

// ---------- EXTRA INIT (runs after main init) ----------
var mainInit = document.addEventListener;
document.addEventListener("DOMContentLoaded", function() {
  setTimeout(function() {
    createParticles();
    setupCardTilt();
    animateCounters();
    // Update tilt on new cards loaded
    var origLoadMore = document.getElementById("loadMore").click;
    document.getElementById("loadMore").addEventListener("click", function() {
      setTimeout(setupCardTilt, 200);
    });
  }, 300);
});
