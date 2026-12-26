/* Şeyma Hocanın Sanal Biyoloji Laboratuvarı — ortak menü + arayüz iyileştirmeleri */
(() => {
  "use strict";
  const current = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  const pages = [["index.html","Ana Sayfa"],["enerji.html","Enerji"],["ekoloji.html","Ekoloji"],["mikroskop.html","Mikroskop"],["yasam.html","Yaşam"]];

  const css = `
  .lab-global-nav{position:sticky;top:0;z-index:99999;display:flex;align-items:center;justify-content:space-between;gap:18px;padding:12px clamp(16px,4vw,56px);min-height:66px;background:rgba(5,18,29,.97);border-bottom:1px solid #244459;backdrop-filter:blur(18px);box-shadow:0 8px 28px #0004;font-family:Inter,system-ui,sans-serif}
  .lab-global-nav *{box-sizing:border-box}
  .lab-global-nav .lab-nav-brand{display:flex;align-items:center;gap:10px;color:#e9f5ff;text-decoration:none;font-weight:900;white-space:nowrap}
  .lab-global-nav .lab-nav-mark{font-size:23px}
  .lab-global-nav .lab-nav-links{display:flex;align-items:center;justify-content:flex-end;gap:7px;flex-wrap:wrap}
  .lab-global-nav .lab-nav-links a{padding:9px 13px;border:1px solid transparent;border-radius:999px;color:#b8cddd;text-decoration:none;font-size:13px;font-weight:750;transition:all .18s ease}
  .lab-global-nav .lab-nav-links a:hover,.lab-global-nav .lab-nav-links a[aria-current="page"]{color:#071b2a;background:#43d9d0;border-color:#43d9d0;box-shadow:0 0 20px #43d9d033}
  body.has-global-lab-nav>header:not(.lab-global-nav){display:none!important}

  /* Kartlar: daha net hiyerarşi, daha yüksek metin kontrastı */
  .panel,.card,.task-card,.question-box,.station,.ex-task,.ex-analysis-card,.trait,.level,.mini-option{
    border-color:#29495d!important;box-shadow:0 10px 28px rgba(0,0,0,.16)!important
  }
  .panel{background:linear-gradient(145deg,#102536,#0b1f2e)!important}
  .task-card,.question-box,.ex-task,.ex-analysis-card{background:linear-gradient(145deg,#142f42,#102638)!important;color:#e9f5ff!important}
  .task-card p,.level small,.trait small,.question-box p,.ex-task p,.ex-analysis-card p{
    color:#b8ccda!important
  }
  .level,.trait,.mini-option,.ex-item-card,.ex-choice{
    background:#122c3e!important;color:#e9f5ff!important;border-color:#31536a!important
  }
  .level:hover,.trait:hover,.mini-option:hover:not(:disabled),.ex-item-card:hover{
    border-color:#43d9d0!important;box-shadow:0 12px 28px rgba(0,0,0,.24),0 0 0 1px #43d9d044!important
  }
  .level.active,.trait.active,.ex-item-card.selected{
    background:#174052!important;border-color:#43d9d0!important;box-shadow:0 0 0 2px #43d9d033!important
  }
  .level .tag,.option-letter{background:#1c4656!important;color:#8ff3e9!important}
  .current-level,.feedback,.station-feedback,.mini-feedback,.ex-feedback,.ex-practical-feedback{
    background:#153347!important;color:#e9f5ff!important;border:1px solid #29495d!important
  }
  .feedback.good,.mini-feedback.good,.ex-feedback.good{background:#123d36!important;color:#a9f4d7!important;border-color:#267b67!important}
  .feedback.bad,.mini-feedback.bad,.ex-feedback.bad{background:#482b35!important;color:#ffd0d6!important;border-color:#9a4c5b!important}
  .task-prompt{color:#eff8ff!important}
  .level .tag,.level[data-level="easy"] .tag,.level[data-level="medium"] .tag,.level[data-level="hard"] .tag{
    background:#1b4653!important;color:#b9f5e8!important
  }
  button:focus-visible,a:focus-visible{outline:3px solid #66d9ff!important;outline-offset:3px!important}
  button:disabled{cursor:not-allowed}
  .primary,.action,.ex-btn{background:linear-gradient(110deg,#159b9b,#43d9d0)!important;color:#06202a!important;border:0!important;font-weight:800}
  .primary:hover,.action:hover,.ex-btn:hover{filter:brightness(1.08);transform:translateY(-2px)}
  @media(max-width:760px){
    .lab-global-nav{align-items:flex-start;flex-direction:column;gap:9px;padding:12px 15px}
    .lab-global-nav .lab-nav-links{justify-content:flex-start;width:100%;gap:5px}
    .lab-global-nav .lab-nav-links a{font-size:12px;padding:8px 10px}
    .task-grid,.trait-grid,.mini-options,.ex-choice-grid,.ex-sort-grid{grid-template-columns:1fr!important}
  }

  /* SIMULASYON İÇ PANELLERİ: koyu petrol tema */
  .station{background:linear-gradient(145deg,#102b3d,#0b2030)!important;border:1px solid #31536a!important;box-shadow:0 12px 30px rgba(0,0,0,.22)!important}
  .station-head{background:linear-gradient(110deg,#123b50,#126b70)!important;color:#effcff!important;border-bottom:1px solid #34717a!important}
  .station-head .kicker{color:#73eee2!important}
  .station-head h4{color:#f2fbff!important}
  .station-body{background:#102536!important;color:#e9f5ff!important}
  .station-body>p,.station-body .note{color:#bdd0dc!important}
  .sim-gauge,.sim-readout,.sort-zone,.sort-chip{background:linear-gradient(145deg,#15364a,#10293b)!important;border:1px solid #31566b!important;color:#e9f5ff!important}
  .sim-gauge .kicker,.sim-readout strong,.sort-zone strong{color:#73eee2!important}
  .sim-temp{color:#65e4dc!important}
  .sim-readout p,.sim-readout div{color:#d2e2ec!important}
  .sim-range{accent-color:#43d9d0!important}
  .sim-gauge .note{color:#a9c3d2!important}
  .sort-chip.placed{background:#123d36!important;border-color:#2b9b7b!important;color:#c5f6e3!important}
  .sort-zone.over{background:#174052!important;border-color:#43d9d0!important}
  .station-feedback{background:#153347!important;border:1px solid #31536a!important;color:#e9f5ff!important}
  .station-feedback.good{background:#123d36!important;color:#b9f3d9!important}
  .station-feedback.bad{background:#482b35!important;color:#ffd0d6!important}
  .question-box{background:linear-gradient(145deg,#122c3e,#0e2434)!important;border-color:#31536a!important;color:#e9f5ff!important}
  .question-box h3,.question-box .kicker{color:#e9f5ff!important}
  .answer,.secondary{background:#153247!important;border-color:#31566b!important;color:#e9f5ff!important}
  .answer:hover:not(:disabled),.secondary:hover:not(:disabled){background:#1a4656!important;border-color:#43d9d0!important;color:#fff!important}
  .answer.correct{background:#123d36!important;border-color:#2b9b7b!important;color:#c5f6e3!important}
  .answer.wrong{background:#482b35!important;border-color:#a65363!important;color:#ffd0d6!important}
  .result{background:linear-gradient(145deg,#15384b,#102a3b)!important;border:1px solid #3b687b!important;color:#e9f5ff!important}
  .result .kicker{color:#73eee2!important}
  .result strong{color:#65e4dc!important}
  .result h3,.result p{color:#e9f5ff!important}
  .progress{background:#29495d!important}
  .progress #bar{background:linear-gradient(90deg,#18a7a3,#43d9d0)!important}
  .scoreline,.quiz-top,.question-box .note{color:#b9ccda!important}
  @media(max-width:620px){.station-body{padding:16px!important}.sim-layout,.sort-bank,.sort-zones{grid-template-columns:1fr!important}}

  /* MINI LABORATUVARLAR: beyaz dış kabukları koyu temaya uyarla */
  .module-banner,.module-body,.module-columns,.module-info,.mini-lab,
  .mini-lab>div,.mini-lab section{
    background:linear-gradient(145deg,#102b3d,#0b2030)!important;
    color:#e9f5ff!important;border-color:#31536a!important;
  }
  .module-banner,.mini-lab{border:1px solid #31536a!important;border-radius:18px!important;box-shadow:0 10px 26px rgba(0,0,0,.2)!important}
  .module-banner h3,.module-banner h4,.module-body h3,.module-body h4,.module-info strong,.mini-lab strong{color:#effaff!important}
  .module-banner p,.module-body p,.module-info p,.mini-lab p,.module-banner .note,.module-body .note{color:#bdd0dc!important}
  .module-banner .kicker,.module-body .kicker,.mini-lab .kicker{color:#73eee2!important}
  .module-banner .mini-feedback,.module-body .mini-feedback{background:#153347!important;color:#e9f5ff!important;border:1px solid #31536a!important}
  .module-banner .mini-feedback.good,.module-body .mini-feedback.good{background:#123d36!important;color:#b9f3d9!important;border-color:#2b9b7b!important}
  .module-banner .mini-feedback.bad,.module-body .mini-feedback.bad{background:#482b35!important;color:#ffd0d6!important;border-color:#a65363!important}
  .sim-temp{background:#15384b!important;color:#65e4dc!important;border-color:#43d9d0!important}
  .sim-readout #thermoActions,.sim-readout #thermoActions *{background:#15384b!important;color:#d9edf5!important;border-color:#31566b!important}
  .sim-readout #thermoActions{padding:12px!important;border-radius:12px!important}
  .sim-gauge .note{color:#a9c3d2!important}
  `;

  function install() {
    if (document.querySelector(".lab-global-nav")) return;
    const style = document.createElement("style");
    style.id = "lab-global-nav-style";
    style.textContent = css;
    document.head.appendChild(style);
    const nav = document.createElement("nav");
    nav.className = "lab-global-nav";
    nav.setAttribute("aria-label","Laboratuvar gezinme");
    const brand = document.createElement("a");
    brand.className = "lab-nav-brand";
    brand.href = "index.html";
    brand.innerHTML = '<span class="lab-nav-mark" aria-hidden="true">🧬</span><span>Şeyma Hocanın Sanal Biyoloji Laboratuvarı</span>';
    const links = document.createElement("div");
    links.className = "lab-nav-links";
    pages.forEach(([href,label]) => {
      const a = document.createElement("a");
      a.href = href; a.textContent = label;
      if (href === current) a.setAttribute("aria-current","page");
      links.appendChild(a);
    });
    nav.append(brand,links);
    document.body.insertBefore(nav,document.body.firstChild);
    document.body.classList.add("has-global-lab-nav");
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded",install,{once:true});
  else install();
})();
