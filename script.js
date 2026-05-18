/* ========== THE FOLLOWUP - COMPLETE JS ========== */

/* ---- DATA ---- */
var CATEGORIES = { world:"World", politics:"Politics", technology:"Technology", sports:"Sports", entertainment:"Entertainment", business:"Business", health:"Health", science:"Science" };
var AUTHORS = [
  { name:"Sarah Mitchell", avatar:"https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop&crop=face" },
  { name:"James Rodriguez", avatar:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face" },
  { name:"Priya Sharma", avatar:"https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face" },
  { name:"David Kim", avatar:"https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face" },
  { name:"Fatima Al-Rashid", avatar:"https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=40&h=40&fit=crop&crop=face" },
  { name:"Alex Thompson", avatar:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face" }
];
var HEADLINES = ["Global Leaders Unite for Historic Climate Accord in Geneva","Tech Stocks Surge as AI Industry Hits $2 Trillion Valuation","Underdogs Clinch Championship in Dramatic Penalty Shootout","Breakthrough Cancer Treatment Shows 90% Success Rate in Trials","Ancient City Discovery Rewrites Early Human Civilization History","Quantum Computer Breaks All Processing Speed Records","Central Bank Announces Major Policy Shift Markets React","James Webb Telescope Captures Never Seen Galaxy Formation","Electric Vehicle Sales Skyrocket 340% Year Over Year Globally","Cyclone Warning Issued for Coastal Regions Evacuations Underway","Major Oil Discovery Off Coast Could Reshape Energy Markets","EdTech Revolution Remote Learning Sees Explosive Growth","SpaceX Successfully Launches 100th Mission of the Year","New Study Reveals Shocking Link Between Sleep and Brain Health","World Cup 2026 Host Cities Announced with Record Infrastructure","Global Cybersecurity Summit Addresses AI Powered Threats","Rare Earth Discovery Supercharges Green Technology","Fusion Energy Breakthrough Brings Clean Power Closer to Reality","Record Breaking Heatwave Sweeps Across Europe","New Species Discovered in Deep Ocean Expedition","Global Food Prices Drop for Third Consecutive Month","5G Network Expansion Reaches Rural Communities Worldwide","Historic Peace Deal Signed Between Warring Nations","Major Earthquake Triggers Tsunami Warning in Pacific","Artificial Intelligence Creates Groundbreaking New Drug","Space Station Celebrates 25 Years in Orbit","Battery Technology Doubles Electric Vehicle Range","Global Summit on Digital Economy Opens in Singapore","Revolutionary Water Purification System Could End Water Scarcity","New Renewable Energy Grid Powers Million Homes","Historic Archaeological Find in Egyptian Desert","Breakthrough Gene Therapy Cures Genetic Disorder","Global Tourism Reaches Record High Post Pandemic","Innovative Farming Tech Boosts Crop Yields 300 Percent","Major Ocean Cleanup Project Removes Record Amount of Plastic","New High Speed Rail Network Connects Major Cities"];
var SUMMARIES = ["Over 190 nations have signed the most ambitious climate agreement in history marking a turning point for global action.","The AI sector reaches a combined valuation of $2 trillion driving market optimism and record growth worldwide.","In a stunning upset the underdog team secured victory through a dramatic penalty shootout.","A revolutionary treatment has shown 90% effectiveness in late stage human trials.","Archaeologists uncovered an ancient city deep in the jungle.","Scientists achieve a major breakthrough with a new processor.","The central bank announced a major policy shift to control inflation.","The James Webb Space Telescope captured images of galaxy formation.","Global EV sales surged 340% compared to last year.","A powerful cyclone approaches coastal areas with evacuations underway.","A massive oil discovery could shift global energy dynamics.","EdTech experiences explosive growth as remote learning accelerates.","SpaceX launched its 100th mission this year.","New research shows a link between sleep quality and brain health.","World Cup 2026 host cities announced with record infrastructure.","Cybersecurity leaders address growing AI-powered threats.","New rare earth discovery could revolutionize green tech.","Fusion energy breakthrough brings clean power closer.","Record breaking heatwave sweeps across Europe.","Marine biologists discover new species in the deep ocean.","Global food prices dropped for three consecutive months.","5G expansion reaches rural communities worldwide.","Historic peace deal signed between warring nations.","Major earthquake triggers tsunami warnings in the Pacific.","AI system designs groundbreaking new drug.","Space station celebrates 25 years in orbit.","New battery technology doubles EV range.","Global Digital Economy Summit opens in Singapore.","New water purification system could help millions.","Renewable energy grid powers a million homes.","Historic archaeological find in Egyptian desert.","Gene therapy cures genetic disorder in trials.","Global tourism reaches record high post pandemic.","Smart farming boosts crop yields by 300%.","Ocean cleanup removes record plastic from Pacific.","High speed rail connects major cities."];
var IMAGES = ["https://images.unsplash.com/photo-1504711434969-e33886168d6c?w=600&h=350&fit=crop","https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&h=350&fit=crop","https://images.unsplash.com/photo-1461896836934-bd45ba8fcf9b?w=600&h=350&fit=crop","https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&h=350&fit=crop","https://images.unsplash.com/photo-1566837945700-30057527ade0?w=600&h=350&fit=crop","https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=600&h=350&fit=crop","https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&h=350&fit=crop","https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=350&fit=crop","https://images.unsplash.com/photo-1559136555-9303baea9153?w=600&h=350&fit=crop","https://images.unsplash.com/photo-1579165466741-7f35e212b7a6?w=600&h=350&fit=crop","https://images.unsplash.com/photo-1550784348-7bb2e77f3a1c?w=600&h=350&fit=crop","https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&h=350&fit=crop","https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=350&fit=crop","https://images.unsplash.com/photo-1550779-1d7e3da7f6d5?w=600&h=350&fit=crop","https://images.unsplash.com/photo-1505238680356-6672f9b1874f?w=600&h=350&fit=crop","https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&h=350&fit=crop"];

/* ---- BUILD ARTICLES ---- */
var fullArticles = [];
(function() {
  var cats = Object.keys(CATEGORIES);
  for (var i = 0; i < 36; i++) {
    var c = cats[i % cats.length];
    var au = AUTHORS[i % AUTHORS.length];
    var title = HEADLINES[i % HEADLINES.length];
    var summary = SUMMARIES[i % SUMMARIES.length];
    var hrs = Math.floor(Math.random() * 72) + 1;
    var views = Math.floor(Math.random() * 50000) + 500;
    var mins = Math.floor(Math.random() * 5) + 2;
    var viewsStr = views < 1000 ? String(views) : (views / 1000).toFixed(1) + "K";
    fullArticles.push({
      id: i,
      category: c,
      categoryLabel: CATEGORIES[c],
      title: title,
      summary: summary,
      fullText: summary + " This detailed article from The Followup explores this story in depth with expert analysis and comprehensive reporting from our team of journalists around the world.",
      image: IMAGES[i % IMAGES.length],
      author: au.name,
      authorAvatar: au.avatar,
      timeAgo: hrs + "h ago",
      views: viewsStr,
      readingTime: mins
    });
  }
})();

/* ---- STATE ---- */
var currentCategory = "all";
var visibleCount = 6;
var PAGE_INC = 6;
var currentArticles = fullArticles.slice();
var bookmarks = JSON.parse(localStorage.getItem("tf_bookmarks") || "[]");

/* ---- HELPERS ---- */
function getArticle(id) {
  for (var i = 0; i < fullArticles.length; i++) {
    if (fullArticles[i].id === id) return fullArticles[i];
  }
  return null;
}
function saveBookmarks() { localStorage.setItem("tf_bookmarks", JSON.stringify(bookmarks)); }
function isBookmarked(id) { return bookmarks.indexOf(parseInt(id)) > -1; }
function toggleBookmark(id) {
  id = parseInt(id);
  var idx = bookmarks.indexOf(id);
  if (idx > -1) { bookmarks.splice(idx, 1); showToast("Removed from bookmarks"); }
  else { bookmarks.push(id); showToast("Added to bookmarks"); }
  saveBookmarks();
  updateBookmarkUI();
}
function showToast(msg, type) {
  var t = document.getElementById("toast");
  if (!t) return;
  t.className = "toast" + (type ? " " + type : "");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(function() { t.classList.remove("show"); }, 2500);
}
function closeBreaking() { var b = document.getElementById("breakingBar"); if (b) b.style.display = "none"; }
function closeModal() { document.getElementById("articleModal").classList.remove("active"); document.body.style.overflow = ""; }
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
  navigator.clipboard.writeText(window.location.href).then(function() { showToast("Link copied to clipboard!"); });
}
function updateBookmarkUI() {
  document.querySelectorAll(".bookmark-btn").forEach(function(btn) {
    var id = parseInt(btn.getAttribute("data-id"));
    if (bookmarks.indexOf(id) > -1) { btn.classList.add("active"); btn.innerHTML = '<i class="fas fa-bookmark"></i>'; }
  });
}
function makeOpener(id) { return function() { openArticle(id); }; }

/* ---- RENDER NEWS ---- */
function renderNews(articles, append) {
  var grid = document.getElementById("newsGrid");
  if (!append) grid.innerHTML = "";
  var toShow = articles.slice(0, visibleCount);
  if (toShow.length === 0) {
    grid.innerHTML = '<div class="no-results"><i class="fas fa-search-minus"></i><h3>No articles found</h3><p>Try a different search term or category.</p></div>';
    document.getElementById("loadMore").style.display = "none";
    return;
  }
  document.getElementById("loadMore").style.display = "";
  var fallback = "https://via.placeholder.com/600x350/1e293b/94a3b8?text=The+Followup";
  for (var i = 0; i < toShow.length; i++) {
    var a = toShow[i];
    var card = document.createElement("div");
    card.className = "news-card";
    card.style.animationDelay = String(i * 0.05) + "s";
    var bmIcon = isBookmarked(a.id) ? "fas" : "far";
    card.innerHTML =
      '<img src="' + a.image + '" alt="' + a.title + '" loading="lazy" onerror="this.src=\'' + fallback + '\'">' +
      '<div class="card-body">' +
        '<span class="cat-tag">' + a.categoryLabel + '</span>' +
        '<h3>' + a.title + '</h3>' +
        '<p>' + a.summary + '</p>' +
        '<div class="card-meta">' +
          '<span><i class="fas fa-user"></i> ' + a.author + '</span>' +
          '<span><i class="fas fa-clock"></i> ' + a.timeAgo + '</span>' +
          '<span class="reading-time"><i class="far fa-clock"></i> ' + a.readingTime + ' min read</span>' +
          '<button class="bookmark-btn' + (isBookmarked(a.id) ? ' active' : '') + '" data-id="' + a.id + '">' +
            '<i class="' + bmIcon + ' fa-bookmark"></i>' +
          '</button>' +
        '</div>' +
      '</div>';
    card.addEventListener("click", makeOpener(a.id));
    card.querySelector(".bookmark-btn").addEventListener("click", function(e) {
      e.stopPropagation();
      var btn = this;
      var id = parseInt(btn.getAttribute("data-id"));
      toggleBookmark(id);
      var now = isBookmarked(id);
      btn.classList.toggle("active", now);
      btn.innerHTML = '<i class="' + (now ? "fas" : "far") + ' fa-bookmark"></i>';
    });
    grid.appendChild(card);
  }
  var left = articles.length - visibleCount;
  var btn = document.getElementById("loadMore");
  if (left <= 0) {
    btn.innerHTML = '<i class="fas fa-check"></i> All articles loaded';
    btn.disabled = true;
  } else {
    btn.innerHTML = '<i class="fas fa-sync-alt"></i> Load More (' + left + ' left)';
    btn.disabled = false;
  }
}

/* ---- RENDER TRENDING ---- */
function renderTrending() {
  var grid = document.getElementById("trendingGrid");
  if (!grid) return;
  var sorted = fullArticles.slice().sort(function(a, b) { return parseFloat(b.views) - parseFloat(a.views); }).slice(0, 6);
  grid.innerHTML = "";
  for (var i = 0; i < sorted.length; i++) {
    var a = sorted[i];
    var card = document.createElement("div");
    card.className = "trending-card";
    card.innerHTML =
      '<span class="trending-number">' + String(i+1).padStart(2,"0") + '</span>' +
      '<div><h4>' + a.title + '</h4>' +
      '<div class="trending-meta"><span><i class="fas fa-eye"></i> ' + a.views + ' views</span><span><i class="fas fa-folder"></i> ' + a.categoryLabel + '</span></div></div>';
    card.addEventListener("click", makeOpener(a.id));
    grid.appendChild(card);
  }
}

/* ---- SEARCH ---- */
function performSearch() {
  var q = document.getElementById("searchInput").value.trim().toLowerCase();
  currentArticles = q === "" ? fullArticles.slice() : fullArticles.filter(function(a) {
    return a.title.toLowerCase().indexOf(q) > -1 || a.summary.toLowerCase().indexOf(q) > -1 || a.categoryLabel.toLowerCase().indexOf(q) > -1;
  });
  visibleCount = PAGE_INC;
  filterByCategory(currentCategory);
}

/* ---- FILTER ---- */
function filterByCategory(cat) {
  currentCategory = cat;
  visibleCount = PAGE_INC;
  currentArticles = cat === "all" ? fullArticles.slice() : fullArticles.filter(function(a) { return a.category === cat; });
  renderNews(currentArticles, false);

  document.querySelectorAll("#catTabs .tab, .drawer-links a[data-cat]").forEach(function(el) { el.classList.remove("active"); });
  var tab = document.querySelector('#catTabs .tab[data-cat="' + cat + '"]');
  if (tab) tab.classList.add("active");
  var dl = document.querySelector('.drawer-links a[data-cat="' + cat + '"]');
  if (dl) dl.classList.add("active");

  var cards = document.querySelectorAll(".news-card");
  cards.forEach(function(c, i) {
    c.style.animation = "none";
    c.offsetHeight;
    c.style.animation = "fadeInUp 0.5s ease forwards";
    c.style.animationDelay = (i * 0.06) + "s";
  });
  moveTabSlider();
}

function moveTabSlider() {
  var active = document.querySelector(".tab.active");
  var slider = document.querySelector(".tab-slider");
  if (active && slider) {
    var rect = active.getBoundingClientRect();
    var container = document.querySelector(".cat-tabs");
    var cRect = container.getBoundingClientRect();
    slider.style.width = rect.width + "px";
    slider.style.transform = "translateX(" + (rect.left - cRect.left) + "px)";
  }
}

/* ---- OPEN MODAL ---- */
function openArticle(id) {
  var a = getArticle(id);
  if (!a) return;
  var fallback = "https://via.placeholder.com/800x400/1e293b/94a3b8?text=The+Followup";
  var textHtml = "";
  var sentences = a.fullText.split(".");
  for (var k = 0; k < sentences.length; k++) {
    var s = sentences[k].trim();
    if (s) textHtml += "<p>" + s + ".</p>";
  }
  textHtml += '<p><strong>This article was published by The Followup. All rights reserved.</strong></p>';
  document.getElementById("modalBody").innerHTML =
    '<div class="modal-reading-progress" id="modalReadProgress"></div>' +
    '<img src="' + a.image + '" alt="' + a.title + '" onerror="this.src=\'' + fallback + '\'">' +
    '<span class="modal-cat">' + a.categoryLabel + '</span>' +
    '<h2>' + a.title + '</h2>' +
    '<div class="modal-meta">' +
      '<img src="' + a.authorAvatar + '" style="width:28px;height:28px;border-radius:50%;object-fit:cover;display:inline;vertical-align:middle;margin-right:4px;"> ' + a.author + ' <span>|</span> ' +
      '<span><i class="fas fa-clock"></i> ' + a.timeAgo + '</span> <span>|</span> ' +
      '<span><i class="fas fa-eye"></i> ' + a.views + ' views</span> <span>|</span> ' +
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
  document.getElementById("articleModal").classList.add("active");
  document.body.style.overflow = "hidden";

  // Reading progress
  setTimeout(function() {
    var mc = document.querySelector(".modal-content");
    if (!mc) return;
    mc.onscroll = function() {
      var pb = document.getElementById("modalReadProgress");
      if (!pb) return;
      var sh = mc.scrollHeight - mc.clientHeight;
      pb.style.width = sh > 0 ? ((mc.scrollTop / sh) * 100) + "%" : "0%";
    };
  }, 100);
}

/* ---- SKELETON ---- */
(function() {
  var l = document.getElementById("skeletonLoader");
  if (l) {
    setTimeout(function() { l.classList.add("fade-out"); }, 700);
    setTimeout(function() { l.style.display = "none"; }, 1200);
  }
})();

/* ---- CLOCK ---- */
function updateClock() {
  var n = new Date();
  document.getElementById("liveClock").textContent = n.toLocaleTimeString("en-US", { hour:"2-digit", minute:"2-digit", second:"2-digit", hour12:true });
  document.getElementById("liveDate").textContent = n.toLocaleDateString("en-US", { weekday:"long", month:"short", day:"numeric", year:"numeric" });
}
updateClock();
setInterval(updateClock, 1000);

/* ---- THEME ---- */
var themeToggle = document.getElementById("themeToggle");
var isDark = localStorage.getItem("theme") === "dark";
if (isDark) document.body.classList.add("dark");
themeToggle.addEventListener("click", function() {
  isDark = !isDark;
  document.body.classList.toggle("dark", isDark);
  localStorage.setItem("theme", isDark ? "dark" : "light");
  themeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
});

/* ---- SCROLL EVENTS ---- */
window.addEventListener("scroll", function() {
  var st = window.scrollY;
  var dh = document.documentElement.scrollHeight - window.innerHeight;
  var pb = document.getElementById("progressBar");
  if (pb) pb.style.width = (dh > 0 ? (st / dh) * 100 : 0) + "%";
  var btt = document.getElementById("backToTop");
  if (btt) btt.classList.toggle("visible", st > 400);
  var nav = document.getElementById("navbar");
  if (nav) nav.classList.toggle("scrolled", st > 50);
  var fs = document.getElementById("floatingShare");
  if (fs) {
    var hero = document.querySelector(".hero");
    if (hero) fs.classList.toggle("visible", hero.getBoundingClientRect().bottom < 0);
  }
});
document.getElementById("backToTop").addEventListener("click", function() { window.scrollTo({ top:0, behavior:"smooth" }); });

/* ---- HERO CAROUSEL ---- */
(function() {
  var slides = [
    { img:"https://images.unsplash.com/photo-1504711434969-e33886168d6c?w=800&h=500&fit=crop", tag:"World", title:"Global Leaders Unite for Historic Climate Accord in Geneva", summary:"190+ nations sign the most ambitious climate agreement in history.", badge:"Exclusive", id:0 },
    { img:"https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=500&fit=crop", tag:"Tech", title:"AI Industry Hits $2 Trillion Valuation - Markets Surge", summary:"Tech stocks rally as AI companies reach record valuations.", badge:"Trending", id:1 },
    { img:"https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&h=500&fit=crop", tag:"Sports", title:"Underdogs Clinch Championship in Dramatic Final", summary:"A stunning upset victory keeps fans on the edge of their seats.", badge:"Breaking", id:2 },
    { img:"https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&h=500&fit=crop", tag:"Health", title:"Cancer Treatment Shows 90% Success in Human Trials", summary:"A revolutionary breakthrough offers new hope to patients worldwide.", badge:"Exclusive", id:3 }
  ];
  var dc = document.getElementById("heroDots");
  if (!dc) return;
  var cur = 0, total = slides.length, interval;
  for (var i = 0; i < total; i++) {
    var dot = document.createElement("button");
    dot.className = "hero-dot" + (i === 0 ? " active" : "");
    dot.setAttribute("data-index", i);
    dot.addEventListener("click", function() { go(parseInt(this.getAttribute("data-index"))); resetAuto(); });
    dc.appendChild(dot);
  }
  function go(idx) {
    cur = idx;
    var s = slides[idx];
    var hero = document.querySelector(".hero-main");
    if (!hero) return;
    var img = hero.querySelector(".hero-img");
    var badge = hero.querySelector(".hero-badge");
    var overlay = hero.querySelector(".hero-overlay");
    if (!img || !badge || !overlay) return;
    img.style.opacity = "0"; badge.style.opacity = "0"; overlay.style.opacity = "0";
    setTimeout(function() {
      img.src = s.img;
      img.alt = s.title;
      badge.textContent = s.badge;
      overlay.querySelector(".category-tag").textContent = s.tag;
      overlay.querySelector("h2").textContent = s.title;
      overlay.querySelector("p").textContent = s.summary;
      hero.onclick = function() { openArticle(s.id); };
      img.style.opacity = "1"; badge.style.opacity = "1"; overlay.style.opacity = "1";
      dc.querySelectorAll(".hero-dot").forEach(function(d, idx) { d.classList.toggle("active", idx === cur); });
    }, 350);
  }
  function startAuto() { clearInterval(interval); interval = setInterval(function() { go((cur+1) % total); }, 5000); }
  function resetAuto() { clearInterval(interval); startAuto(); }
  startAuto();
  var hm = document.querySelector(".hero-main");
  if (hm) { hm.addEventListener("mouseenter", function() { clearInterval(interval); }); hm.addEventListener("mouseleave", function() { startAuto(); }); }
})();

/* ---- 3D CARD TILT ---- */
function setupCardTilt() {
  document.querySelectorAll(".news-card").forEach(function(card) {
    card.addEventListener("mousemove", function(e) {
      var r = this.getBoundingClientRect();
      var x = e.clientX - r.left, y = e.clientY - r.top;
      var rx = (y - r.height/2) / 12, ry = (r.width/2 - x) / 12;
      this.style.transform = "perspective(1000px) rotateX(" + rx + "deg) rotateY(" + ry + "deg) translateY(-8px) scale(1.02)";
      this.style.boxShadow = (-ry*0.5+8) + "px " + (rx*0.5+12) + "px 40px rgba(0,0,0,0.12)";
    });
    card.addEventListener("mouseleave", function() { this.style.transform = ""; this.style.boxShadow = ""; });
  });
}

/* ---- STATS COUNTER ---- */
function animateCounters() {
  if (!("IntersectionObserver" in window)) return;
  var observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (!e.isIntersecting) return;
      var el = e.target;
      var target = parseInt(el.getAttribute("data-target"));
      var large = target >= 1000;
      var start = performance.now();
      function tick(now) {
        var p = Math.min((now-start)/2000, 1);
        var val = Math.floor((1-Math.pow(1-p,3)) * target);
        el.textContent = large ? Math.floor(val/1000) + "K+" : val + "+";
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll(".stat-number").forEach(function(c) { observer.observe(c); });
}

/* ---- PARTICLES ---- */
function createParticles() {
  var c = document.getElementById("particles");
  if (!c || document.body.classList.contains("dark")) return;
  for (var i = 0; i < 15; i++) {
    var p = document.createElement("div");
    p.className = "particle";
    p.style.cssText = "left:" + Math.random()*100 + "%;animation-duration:" + (Math.random()*6+4) + "s;animation-delay:" + Math.random()*6 + "s";
    c.appendChild(p);
  }
}

/* ---- MOBILE DRAWER ---- */
(function() {
  var overlay = document.createElement("div");
  overlay.className = "drawer-overlay"; overlay.id = "drawerOverlay";
  document.body.appendChild(overlay);
  var nav = document.createElement("nav");
  nav.className = "drawer-nav"; nav.id = "drawerNav";
  nav.innerHTML =
    '<div class="drawer-header"><h3><i class="fas fa-newspaper" style="color:var(--primary);margin-right:8px;"></i> The Followup</h3><button class="drawer-close" id="drawerClose"><i class="fas fa-times"></i></button></div>' +
    '<ul class="drawer-links">' +
      '<li><a href="#" data-cat="all" class="active">Home</a></li>' +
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
  document.body.appendChild(nav);
  function closeDrawer() { nav.classList.remove("open"); overlay.classList.remove("active"); }
  document.getElementById("hamburger").addEventListener("click", function(e) {
    e.stopPropagation();
    nav.classList.toggle("open");
    overlay.classList.toggle("active");
  });
  document.getElementById("drawerClose").addEventListener("click", closeDrawer);
  overlay.addEventListener("click", closeDrawer);
  document.querySelectorAll(".drawer-links a[data-cat]").forEach(function(a) {
    a.addEventListener("click", function(e) {
      e.preventDefault();
      filterByCategory(this.getAttribute("data-cat"));
      closeDrawer();
      var sec = document.querySelector(".latest-news");
      if (sec) sec.scrollIntoView({ behavior:"smooth" });
    });
  });
  document.querySelectorAll(".drawer-links a:not([data-cat])").forEach(function(a) {
    a.addEventListener("click", function(e) {
      e.preventDefault();
      var target = document.querySelector(this.getAttribute("href"));
      closeDrawer();
      if (target) setTimeout(function() { target.scrollIntoView({ behavior:"smooth" }); }, 200);
    });
  });
})();

/* ---- FLOATING SHARE ---- */
(function() {
  if (document.getElementById("floatingShare")) return;
  var bar = document.createElement("div");
  bar.className = "floating-share"; bar.id = "floatingShare";
  bar.innerHTML =
    '<a href="#" onclick="shareArticle(\'facebook\')"><i class="fab fa-facebook-f"></i></a>' +
    '<a href="#" onclick="shareArticle(\'twitter\')"><i class="fab fa-twitter"></i></a>' +
    '<a href="#" onclick="shareArticle(\'whatsapp\')"><i class="fab fa-whatsapp"></i></a>' +
    '<a href="#" onclick="shareArticle(\'telegram\')"><i class="fab fa-telegram-plane"></i></a>';
  document.body.appendChild(bar);
})();

/* ---- TAB SLIDER ---- */
(function() {
  var tc = document.querySelector(".cat-tabs");
  if (!tc) return;
  var slider = document.createElement("div");
  slider.className = "tab-slider";
  tc.appendChild(slider);
  tc.style.position = "relative";
  window.addEventListener("load", moveTabSlider);
  window.addEventListener("resize", moveTabSlider);
})();

/* ---- EVENT LISTENERS ---- */
document.getElementById("catTabs").addEventListener("click", function(e) {
  var btn = e.target.closest(".tab");
  if (btn) filterByCategory(btn.getAttribute("data-cat"));
});
document.getElementById("loadMore").addEventListener("click", function() {
  visibleCount += PAGE_INC;
  renderNews(currentArticles, false);
  setTimeout(setupCardTilt, 200);
});
document.getElementById("searchInput").addEventListener("keyup", function(e) { if (e.key === "Enter") performSearch(); });
document.getElementById("searchBtn").addEventListener("click", performSearch);
document.getElementById("articleModal").addEventListener("click", function(e) { if (e.target.id === "articleModal") closeModal(); });
document.addEventListener("keydown", function(e) {
  if (e.key === "Escape") closeModal();
  if ((e.ctrlKey || e.metaKey) && e.key === "k") { e.preventDefault(); document.getElementById("searchInput").focus(); }
  if (e.key === "/" && e.target.tagName !== "INPUT" && e.target.tagName !== "TEXTAREA") { e.preventDefault(); document.getElementById("searchInput").focus(); }
});
document.getElementById("newsletterForm").addEventListener("submit", function(e) {
  e.preventDefault();
  var email = document.getElementById("newsletterEmail").value;
  if (email) { showToast("Thanks for subscribing! Welcome to The Followup."); document.getElementById("newsletterEmail").value = ""; }
});
document.addEventListener("click", function(e) {
  var link = e.target.closest('a[href^="#"]:not([data-cat])');
  if (link) {
    var target = document.querySelector(link.getAttribute("href"));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior:"smooth" }); }
  }
});

/* ---- SCROLL REVEAL ---- */
function setupScrollReveal() {
  document.querySelectorAll(".latest-news, .trending, .video-section, .opinion, .newsletter, .stats-section").forEach(function(el) { el.classList.add("reveal"); });
  if ("IntersectionObserver" in window) {
    var obs = new IntersectionObserver(function(entries) {
      entries.forEach(function(e) {
        if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(function(el) { obs.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function(el) { el.classList.add("visible"); });
  }
}

/* ---- INIT ---- */
document.addEventListener("DOMContentLoaded", function() {
  renderNews(currentArticles, false);
  renderTrending();
  setupScrollReveal();
  setupCardTilt();
  animateCounters();
  createParticles();
  moveTabSlider();
  if (isDark) themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
  console.log("The Followup - All features loaded!");
});
