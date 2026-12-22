(function () {
  "use strict";
  var T = {
    tr: {
      nav_how: "Nasıl oynanır", nav_arena: "Savaş alanı", nav_kings: "Krallar", nav_cannon: "Top",
      hero_h: "Kale Savaşları Başlıyor!",
      hero_p: "Şahını sakla, tuzaklarını kur, rakip kaleyi topa tut. Mobilde 1v1 taktik düello.",
      cta_play: "Google Play'den İndir", nav_dl: "İndir", cta_how: "Nasıl oynanır?",
      final_h: "Surlara çık, savaş seni bekliyor!", final_p: "SahBattle Google Play'de. Ücretsiz indir, ilk düellona hemen başla.",
      cta_note: "Ücretsiz • Android",
      how_h: "Nasıl oynanır?", how_p: "Dört adımda kale savaşı. Aşağı kaydır, savaşı izle.",
      s1_h: "Şahını sakla", s1_p: "Kendi kalendeki tahtada bir kareye şahını gizle. Rakip nerede olduğunu bilmez. Maç boyunca yerini değiştirebilirsin ama her hareket iz bırakır.",
      s2_h: "Tuzaklarını kur", s2_p: "Mayın, Sis Perdesi, Buz Tuzağı, Sahte İz, Gözcü Kulesi ve daha fazlası. 20'den fazla tuzakla rakibini yanılt, yavaşlat ya da cezalandır.",
      s3_h: "Ateş et, ipucu topla", s3_p: "Her tur tek atış. Rakibin tahtasında bir kare seç ve topunu ateşle. Iskalar bile bilgi verir: hangi kare boş, hangisi tuzak?",
      s4_h: "Son vuruşu indir", s4_p: "Zaman bitince tahta daralır, saklanacak yer kalmaz. Rakibin şahını ilk vuran savaşı kazanır!",
      demo_title: "Şimdi sen dene!", demo_lead: "Rakibin şahı bu tahtada saklı. 6 atış hakkın var ve her atıştan sonra tahta daralıyor.",
      lg_miss: "Iska", lg_gone: "Daralmayla yok olan kare", lg_hit: "Şah vuruldu",
      demo_h: "Şahı bul!", demo_shots: "Kalan atış:",
      demo_start: "Bir kareye dokun ve ateş et!",
      demo_reset: "Yeniden başla",
      demo_miss: "Iska! Tahta daraldı, yeşil kareler yok oldu.",
      demo_hot: "Çok yakın! Şah komşu karelerden birinde.",
      demo_win: "👑 İsabet! Rakibin şahını vurdun, savaşı kazandın!",
      demo_lose: "Atışların bitti. Şah burada saklanıyordu. Bir daha dene!",
      arena_h: "İki kale. Bir nehir. Tek kazanan.", arena_p: "Kaleler karşı karşıya, toplar nehrin üstünden uçuyor. Krallar kendi surlarından savaşı yönetiyor.",
      chip1: "Gerçek zamanlı 1v1", chip2: "Dereceli ligler", chip3: "Arkadaşınla özel maç",
      kings_h: "Krallar", kings_p: "On kral ve kraliçe, her biri kendi tarzıyla. Sandıklardan yenilerini aç.",
      kings_hint: "← Kaydır, hepsini gör →",
      free: "Ücretsiz",
      cannon_h: "Top: savaşın kalbi", cannon_p: "Oyundaki top birebir burada. Her atış bu topla yapılır. Dokun ve ateşle!",
      cannon_l1: "Her tur tek atış, her atış tek karar", cannon_l2: "Sandıklardan çıkan farklı top alevleri",
      cannon_l3: "Tam isabet: şahı vur, savaşı bitir", fire: "ATEŞ!",
      feat_h: "Daha fazlası",
      ft1: "tuzak çeşidi", ft2: "kral ve kraliçe", ft3: "Bronz'dan Şah ligine dereceli maçlar",
      ft4: "Sandıklar, görevler ve başarımlar", ft5: "Oda kodu ile arkadaşınla özel maç ve rövanş", ft6: "Farklı zorlukta botlar ve öğretici",
      foot_by: "Yapımcı:", foot_priv: "Gizlilik politikası", foot_del: "Hesap silme",
      foot_note: "Oyunda sohbet ve gerçek parayla satış yoktur. İnternet bağlantısı gerekir."
    },
    en: {
      nav_how: "How to play", nav_arena: "Battlefield", nav_kings: "Kings", nav_cannon: "Cannon",
      hero_h: "Castle Wars Begin!",
      hero_p: "Hide your king, set your traps, bombard the rival castle. A 1v1 tactical duel on mobile.",
      cta_play: "Get it on Google Play", nav_dl: "Download", cta_how: "How to play",
      final_h: "To the walls, the war awaits!", final_p: "SahBattle is on Google Play. Download it for free and start your first duel now.",
      cta_note: "Free • Android",
      how_h: "How to play", how_p: "Castle war in four steps. Scroll down and watch the battle.",
      s1_h: "Hide your king", s1_p: "Hide your king on a square of the board inside your castle. Your rival can't see where. You can move it during the match, but every move leaves a trail.",
      s2_h: "Set your traps", s2_p: "Mines, Smoke Screens, Ice Traps, Fake Trails, Watchtowers and more. Over 20 traps to mislead, slow down or punish your rival.",
      s3_h: "Fire and gather clues", s3_p: "One shot per turn. Pick a square on the rival's board and fire your cannon. Even misses tell you something: which squares are empty, which hide traps?",
      s4_h: "Land the final blow", s4_p: "When time runs out the board shrinks and hiding spots vanish. The first to hit the enemy king wins the war!",
      demo_title: "Your turn!", demo_lead: "The rival king is hidden on this board. You have 6 shots and the board shrinks after every one.",
      lg_miss: "Miss", lg_gone: "Square lost to the shrinking board", lg_hit: "King hit",
      demo_h: "Find the king!", demo_shots: "Shots left:",
      demo_start: "Tap a square and fire!",
      demo_reset: "Play again",
      demo_miss: "Miss! The board shrank, green squares are gone.",
      demo_hot: "So close! The king is on a neighboring square.",
      demo_win: "👑 Direct hit! You struck the enemy king and won!",
      demo_lose: "Out of shots. The king was hiding here. Try again!",
      arena_h: "Two castles. One river. One winner.", arena_p: "Castles face off and cannonballs fly over the river. Kings command the battle from their own walls.",
      chip1: "Real-time 1v1", chip2: "Ranked leagues", chip3: "Private matches with friends",
      kings_h: "The Kings", kings_p: "Ten kings and queens, each with a style of their own. Unlock more from chests.",
      kings_hint: "← Swipe to see them all →",
      free: "Free",
      cannon_h: "The cannon: heart of the battle", cannon_p: "The in-game cannon, exactly as it is. Every shot is fired with it. Tap and fire!",
      cannon_l1: "One shot per turn, one decision per shot", cannon_l2: "Different cannon flames from chests",
      cannon_l3: "A direct hit: strike the king, end the war", fire: "FIRE!",
      feat_h: "And more",
      ft1: "kinds of traps", ft2: "kings and queens", ft3: "Ranked matches from Bronze to the King league",
      ft4: "Chests, quests and achievements", ft5: "Private matches and rematches with a room code", ft6: "Bots of every skill level and a tutorial",
      foot_by: "Developed by", foot_priv: "Privacy policy", foot_del: "Delete account",
      foot_note: "No chat and no real-money purchases. Internet connection required."
    }
  };
  var KINGS = [
    { id: "bora", c: "#2f55c477", n: { tr: "Kral Bora", en: "King Bora" }, d: { tr: "Klasik ana kral. Lale armalı mavi-altın.", en: "The classic king in blue and gold tulips." }, free: 1 },
    { id: "zumrut", c: "#2f9c5577", n: { tr: "Kraliçe Zümrüt", en: "Queen Zümrüt" }, d: { tr: "Zümrüt zırhlı, keskin zekâlı kraliçe.", en: "A sharp-witted queen in emerald armor." }, free: 1 },
    { id: "leo", c: "#3b3bd077", n: { tr: "Leo", en: "Leo" }, d: { tr: "Kürk yakalı mavi pelerinli kral.", en: "A king in a blue fur-trimmed robe." } },
    { id: "rosa", c: "#e05fa077", n: { tr: "Prenses Rosa", en: "Princess Rosa" }, d: { tr: "Pembe zırhlı, neşeli prenses.", en: "A cheerful princess in pink armor." } },
    { id: "vikram", c: "#e0832f77", n: { tr: "Mihrace Vikram", en: "Maharaja Vikram" }, d: { tr: "Tüylü sarıklı, kendinden emin mihrace.", en: "A self-assured maharaja with a plumed turban." } },
    { id: "emir", c: "#d9c27a77", n: { tr: "Emir Nasır", en: "Emir Nasır" }, d: { tr: "Çöl rüzgârının kurnaz emiri.", en: "The cunning emir of the desert winds." } },
    { id: "long", c: "#e2b92f88", n: { tr: "İmparator Long", en: "Emperor Long" }, d: { tr: "Ejderha işlemeli altın cübbe.", en: "A golden robe embroidered with dragons." } },
    { id: "lale", c: "#1fa8a088", n: { tr: "Prenses Lale", en: "Princess Lale" }, d: { tr: "Lale motifli firuze elbise.", en: "A turquoise gown with tulip motifs." } },
    { id: "halvar", c: "#c4552f77", n: { tr: "Jarl Halvar", en: "Jarl Halvar" }, d: { tr: "Kuzeyin kızıl sakallı savaşçısı.", en: "The red-bearded warrior of the north." } },
    { id: "tugra", c: "#b0243a77", n: { tr: "Sultan Tuğra", en: "Sultan Tuğra" }, d: { tr: "Bordo kaftanlı, heybetli sultan.", en: "A majestic sultan in a crimson kaftan." } }
  ];

  function detect() { return (navigator.language || "tr").toLowerCase().indexOf("tr") === 0 ? "tr" : "en"; }
  var lang;
  try { lang = localStorage.getItem("sb_lang") || detect(); } catch (e) { lang = detect(); }
  function t(k) { return (T[lang] && T[lang][k]) || k; }

  var kl = document.getElementById("kingList");
  function renderKings() {
    kl.innerHTML = KINGS.map(function (k, i) {
      return '<article class="king-card" style="--c:' + k.c + ";--i:" + i + '">' + (k.free ? '<span class="tag">' + t("free") + "</span>" : "") +
        '<div class="pic"><img decoding="async" src="assets/img/kings/' + k.id + '.webp" alt="' + k.n[lang] + '"></div>' +
        "<h3>" + k.n[lang] + "</h3><p>" + k.d[lang] + "</p></article>";
    }).join("");
  }

  /* ---------- Demo board ---------- */
  var N = 6, demo = { shots: 6, over: false, king: 0, key: "demo_start" };
  var board = document.getElementById("board"), msg = document.getElementById("demoMsg"), left = document.getElementById("shotsLeft");
  function setMsg(k) { demo.key = k; msg.textContent = t(k); }
  function resetDemo() {
    demo.shots = 6; demo.over = false; demo.king = Math.floor(Math.random() * N * N);
    board.innerHTML = "";
    for (var i = 0; i < N * N; i++) {
      var c = document.createElement("button");
      c.className = "cell"; c.dataset.i = i; c.setAttribute("aria-label", "cell " + (i + 1));
      c.addEventListener("click", fire);
      board.appendChild(c);
    }
    left.textContent = demo.shots; setMsg("demo_start");
  }
  function adj(a, b) {
    var ax = a % N, ay = (a / N) | 0, bx = b % N, by = (b / N) | 0;
    return Math.max(Math.abs(ax - bx), Math.abs(ay - by)) === 1;
  }
  function fire(e) {
    var c = e.currentTarget, i = +c.dataset.i;
    if (demo.over || c.disabled) return;
    c.disabled = true;
    demo.shots--; left.textContent = demo.shots;
    if (i === demo.king) { c.classList.add("hit"); demo.over = true; setMsg("demo_win"); return; }
    c.classList.add("miss");
    var free = [].slice.call(board.children).filter(function (x) { return !x.disabled && +x.dataset.i !== demo.king; });
    if (free.length) { var g = free[(Math.random() * free.length) | 0]; g.classList.add("gone"); g.disabled = true; }
    if (demo.shots <= 0) { demo.over = true; board.children[demo.king].classList.add("hit"); setMsg("demo_lose"); return; }
    setMsg(adj(i, demo.king) ? "demo_hot" : "demo_miss");
  }
  document.getElementById("demoReset").addEventListener("click", resetDemo);
  resetDemo();

  function apply() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(function (e) { e.textContent = t(e.getAttribute("data-i18n")); });
    document.querySelectorAll(".lang button").forEach(function (b) { b.classList.toggle("on", b.dataset.lang === lang); });
    renderKings();
    document.querySelectorAll(".play-link").forEach(function (a) { a.href = "https://play.google.com/store/apps/details?id=com.azk.sahbattle&hl=" + lang; });
    setMsg(demo.key);
  }
  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () {
      lang = b.dataset.lang;
      try { localStorage.setItem("sb_lang", lang); } catch (e) {}
      apply();
    });
  });

  /* ---------- Cannon ---------- */
  var stage = document.getElementById("cannonStage");
  function shoot() { stage.classList.remove("fire"); void stage.offsetWidth; stage.classList.add("fire"); }
  stage.addEventListener("click", shoot);
  document.getElementById("fireBtn").addEventListener("click", shoot);

  /* ---------- Reveal on scroll ---------- */
  var hasIO = "IntersectionObserver" in window;
  var io = hasIO ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.15 }) : null;
  document.querySelectorAll(".reveal, .kings").forEach(function (e) { io ? io.observe(e) : e.classList.add("in"); });

  /* ---------- Story: sticky image follows the active step ---------- */
  var steps = document.querySelectorAll(".ss"), imgs = document.querySelectorAll(".sm"), dots = document.querySelectorAll(".dots i");
  function setStep(n) {
    steps.forEach(function (s, i) { s.classList.toggle("on", i === n); });
    imgs.forEach(function (s, i) { s.classList.toggle("on", i === n); });
    dots.forEach(function (s, i) { s.classList.toggle("on", i === n); });
  }
  if (hasIO) {
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) setStep([].indexOf.call(steps, e.target)); });
    }, { rootMargin: "-45% 0px -45% 0px" });
    steps.forEach(function (s) { so.observe(s); });
  }

  /* ---------- Scroll effects ---------- */
  var nav = document.getElementById("nav"), prog = document.getElementById("progress"),
      par = document.querySelectorAll("[data-parallax]"), arena = document.getElementById("arena"),
      arenaImg = document.getElementById("arenaImg"), ticking = false;
  function onScroll() {
    var y = window.scrollY, vh = innerHeight, h = document.documentElement.scrollHeight - vh;
    nav.classList.toggle("solid", y > 40);
    prog.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    if (y < vh * 1.2) par.forEach(function (p) { p.style.transform = "translateY(" + (y * parseFloat(p.dataset.parallax)) + "px)"; });
    var r = arena.getBoundingClientRect();
    if (r.top < vh && r.bottom > 0) {
      var k = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
      arenaImg.style.setProperty("--z", (1.25 - k * 0.25).toFixed(3));
    }
    ticking = false;
  }
  addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener("resize", onScroll);
  onScroll();

  /* ---------- Embers ---------- */
  var em = document.getElementById("embers");
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    for (var i = 0; i < 26; i++) {
      var d = document.createElement("i"); d.className = "ember";
      d.style.left = Math.random() * 100 + "%";
      d.style.setProperty("--dx", (Math.random() * 120 - 60) + "px");
      d.style.animationDuration = (6 + Math.random() * 8) + "s";
      d.style.animationDelay = (-Math.random() * 12) + "s";
      d.style.scale = (0.5 + Math.random() * 1.2);
      em.appendChild(d);
    }
  }

  /* ---------- Drag scroll for kings (desktop) ---------- */
  var down = false, sx = 0, sl = 0;
  kl.addEventListener("mousedown", function (e) { down = true; sx = e.pageX; sl = kl.scrollLeft; kl.style.cursor = "grabbing"; });
  addEventListener("mouseup", function () { down = false; kl.style.cursor = "grab"; });
  kl.addEventListener("mousemove", function (e) { if (down) { e.preventDefault(); kl.scrollLeft = sl - (e.pageX - sx); } });

  apply();
})();
