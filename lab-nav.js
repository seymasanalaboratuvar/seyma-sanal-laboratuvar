/* SEYMA SANAL BIOLOGY LAB — UNIFIED DESIGN SYSTEM v3 */
(() => {
  "use strict";
  const current = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  const pages = [
    ["index.html", "Ana Sayfa"],
    ["enerji.html", "Enerji"],
    ["ekoloji.html", "Ekoloji"],
    ["mikroskop.html", "Mikroskop"],
    ["yasam.html", "Yaşam"]
  ];

  const css = `
  :root{
    --lab-bg:#061521;--lab-bg2:#0a2030;--lab-panel:#102a3b;--lab-panel2:#143448;
    --lab-line:#29495d;--lab-teal:#4de0d3;--lab-cyan:#73dfff;
    --lab-text:#edf7fc;--lab-muted:#b0c5d2;--lab-soft:#88a5b6;
    --lab-good:#a8f0d0;--lab-bad:#ffc4cd;
    color-scheme:dark;
  }
  html{scroll-behavior:smooth;scroll-padding-top:90px}
  body{
    color:var(--lab-text)!important;
    background:
      radial-gradient(ellipse at 12% 0%,rgba(25,91,111,.30),transparent 34%),
      radial-gradient(ellipse at 92% 18%,rgba(18,75,91,.18),transparent 30%),
      linear-gradient(145deg,#061521 0%,#091d2b 52%,#061521 100%)!important;
    font-family:Inter,Manrope,"Nunito",system-ui,sans-serif!important;
  }
  body:before{opacity:.10!important;pointer-events:none}
  h1,h2,h3,h4,h5,h6,strong,b{color:var(--lab-text)}
  p,small,.note,.muted{color:var(--lab-muted)}
  a{color:var(--lab-cyan)}
  button,input,select,textarea{font:inherit}
  button{cursor:pointer}
  button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{
    outline:3px solid var(--lab-cyan)!important;outline-offset:3px!important
  }
  ::selection{background:#2b9d9b;color:#041720}

  /* Shared navigation for all module pages */
  .lab-global-nav{
    position:sticky;top:0;z-index:99999;display:flex;align-items:center;justify-content:space-between;
    gap:20px;min-height:70px;padding:11px clamp(16px,4vw,56px);
    background:rgba(5,18,29,.96)!important;border-bottom:1px solid #24495c!important;
    backdrop-filter:blur(18px);box-shadow:0 8px 30px rgba(0,0,0,.22);
    font-family:Inter,system-ui,sans-serif
  }
  .lab-global-nav *{box-sizing:border-box}
  .lab-global-nav .lab-nav-brand{display:flex;align-items:center;gap:10px;color:#edf7fc!important;text-decoration:none!important;font-weight:850;white-space:nowrap}
  .lab-global-nav .lab-nav-mark{font-size:23px;filter:drop-shadow(0 0 10px #43d9d055)}
  .lab-global-nav .lab-nav-links{display:flex;align-items:center;justify-content:flex-end;gap:6px;flex-wrap:wrap}
  .lab-global-nav .lab-nav-links a{padding:9px 13px;border:1px solid transparent;border-radius:999px;color:#b8cbd6!important;text-decoration:none!important;font-size:12px;font-weight:800;transition:all .18s ease}
  .lab-global-nav .lab-nav-links a:hover,.lab-global-nav .lab-nav-links a[aria-current="page"]{
    color:#061b25!important;background:linear-gradient(110deg,#43cfc7,#72e8dc)!important;border-color:#68e6dc!important;box-shadow:0 0 20px #43d9d033
  }
  body.has-global-lab-nav>header:not(.lab-global-nav){display:none!important}

  /* Shared page width, hero and content surfaces */
  main,.wrap{color:var(--lab-text)}
  .wrap{max-width:1400px!important;margin-inline:auto!important;padding-inline:clamp(14px,3vw,32px)!important}
  .hero,.intro,.panel,.card,.controls,.control,.side>div,.bottom>div,.lab-wrap,
  .task-card,.question-box,.station,.detail,.observation,.quiz-question,.report-tile,
  .mission,.event,.stat,.metric,.result,.modalbox,.module-panel{
    border:1px solid var(--lab-line)!important;
    background:linear-gradient(145deg,rgba(17,43,60,.98),rgba(10,31,46,.98))!important;
    color:var(--lab-text)!important;
    box-shadow:0 14px 36px rgba(0,0,0,.17)!important;
    border-radius:20px!important;
  }
  .hero,.intro{position:relative;overflow:hidden}
  .hero h1,.intro h1{color:#f0faff!important;letter-spacing:-.035em}
  .hero p,.intro p{color:#c0d2dd!important}
  .eyebrow,.kicker,.live,.header-tag,.section-mark,.model-tag{color:var(--lab-teal)!important}
  .section-head h2,.explore-head h2{color:#edf7fc!important}
  .section-head p,.explore-head p{color:var(--lab-muted)!important}

  /* Buttons and controls */
  button,.primary,.secondary,.action,.soft,.prep,.tool,.level,.sample,.term,.animal,.ex-btn{
    transition:transform .18s ease,border-color .18s ease,background .18s ease,box-shadow .18s ease,filter .18s ease
  }
  button:hover:not(:disabled),.primary:hover:not(:disabled),.secondary:hover:not(:disabled),
  .action:hover:not(:disabled),.soft:hover:not(:disabled),.prep:hover:not(:disabled),
  .tool:hover:not(:disabled),.level:hover:not(:disabled),.sample:hover:not(:disabled),
  .term:hover:not(:disabled),.animal:hover:not(:disabled),.ex-btn:hover:not(:disabled){
    transform:translateY(-2px)
  }
  button:disabled{opacity:.55;cursor:not-allowed}
  .primary,.action,.ex-btn,.hero-cta,.micro-link{
    background:linear-gradient(110deg,#159f9d,#48d8cd)!important;color:#06212a!important;
    border:1px solid #56e2d7!important;font-weight:850!important;box-shadow:0 7px 20px #21b9ad20
  }
  .secondary,.soft,.tool,.prep,.level,.sample,.term,.animal,.answer,.mini-option,.ex-choice{
    background:#143247!important;color:#eaf6fc!important;border:1px solid #31566a!important
  }
  .secondary:hover,.soft:hover,.tool:hover,.prep:hover,.level:hover,.sample:hover,.term:hover,.animal:hover{
    border-color:var(--lab-teal)!important;background:#194256!important
  }
  input:not([type=range]),select,textarea{
    background:#0d2638!important;color:#edf7fc!important;border:1px solid #31566a!important;border-radius:11px
  }
  input::placeholder,textarea::placeholder{color:#8ca9b9!important}
  input[type=range]{accent-color:var(--lab-teal)!important}

  /* Energy / photosynthesis lab */
  .lab-layout{gap:20px!important}
  .scene,.viewer,.screen,.stage,.microscope{
    border:1px solid #31566a!important;border-radius:20px!important;
    box-shadow:inset 0 1px 0 #ffffff0a,0 16px 36px #0003!important
  }
  .scene{background:radial-gradient(ellipse at 50% 35%,#16445a,#0b2233 72%)!important}
  .scene-top,.scene-caption,.control-heading,.control-title,.results,.metrics,.metric,.status,.science{
    color:var(--lab-text)!important
  }
  .controls,.control,.results,.science{background:linear-gradient(145deg,#102a3b,#0b2030)!important;border-color:#29495d!important}
  .control-heading,.control-title,.result-label{color:#eaf7fc!important}
  .range-note,.status,.science,.scene-caption{color:#b4cad6!important}
  .progress{background:#29495d!important;border-radius:999px;overflow:hidden}
  .progress-fill{background:linear-gradient(90deg,#159f9d,#57e0d3)!important;border-radius:999px}
  .metric{padding:14px!important}

  /* Ecology game */
  .layout{gap:18px!important}
  .layout>.card,.side,.pad,.chooser,.hud,.stats,.actions,.terms,.log,.mission,.event{
    color:var(--lab-text)!important
  }
  .head,.stage,.hud,.pad,.side,.stats,.stat,.bar,.rel,.mission,.event,.log,.terms,
  .quiz,.answers,.feedback,.report-grid,.report-tile,.report-table,.webgrid,.chain{
    border-color:#29495d!important
  }
  .head{background:#102a3b!important}
  .hud,.stats,.stat,.side,.mission,.event,.log,.terms,.quiz,.report-tile,.report-table{
    background:#102a3b!important;color:#eaf6fc!important
  }
  .hint,.toast{background:#15384b!important;color:#eaf6fc!important;border:1px solid #31566a!important}
  .bar{background:#29495d!important}
  .bar>span,.bar i{background:linear-gradient(90deg,#159f9d,#57e0d3)!important}
  .overlay,.modal{background:rgba(2,12,20,.82)!important;backdrop-filter:blur(8px)}
  .modalbox{background:#102a3b!important;color:#edf7fc!important}
  .modalbox p,.modalbox small{color:#b8cbd6!important}
  .toast{box-shadow:0 10px 28px #0005!important}
  .animal,.term,.webnode{border-radius:14px!important}
  .feedback{background:#15384b!important;color:#eaf6fc!important;border:1px solid #31566a!important}
  .feedback.good,.feedback.correct{background:#123d36!important;color:#b9f3d9!important;border-color:#2b9b7b!important}
  .feedback.bad,.feedback.wrong{background:#482b35!important;color:#ffd0d6!important;border-color:#a65363!important}

  /* Microscope */
  .panel{padding:clamp(16px,2.4vw,26px)!important}
  .preparats{gap:10px!important}
  .prep.active,.prep[aria-pressed="true"]{background:#174456!important;border-color:#4de0d3!important;box-shadow:0 0 0 2px #4de0d333!important}
  .screen{background:radial-gradient(circle at 50% 45%,#d9e9e8,#8eb8c0 70%,#244f60)!important}
  .screen-label{color:#eaf6fc!important}
  .control-group,.stats,.stat,.observation,.quiz-question,.feedback{
    background:#102a3b!important;color:#eaf6fc!important;border:1px solid #29495d!important
  }
  .observation p,.note,.feedback p{color:#b8cbd6!important}
  .action{border-radius:12px!important}

  /* Life lab: cards, tasks, questions and stations */
  .panel{background:linear-gradient(145deg,#102a3b,#0b2030)!important}
  .level,.trait,.task-card,.question-box,.station,.detail,.mini-lab,.module-banner,
  .module-body,.module-columns,.module-info,.ex-task,.ex-analysis-card,.ex-workspace,
  .ex-visual,.ex-practical,.ex-flow-card,.ex-item-card,.ex-drop-zone{
    background:linear-gradient(145deg,#122f42,#0d2435)!important;color:#edf7fc!important;
    border-color:#31566a!important
  }
  .level.active,.trait.active,.ex-item-card.selected{
    background:#174456!important;border-color:#4de0d3!important;box-shadow:0 0 0 2px #4de0d333!important
  }
  .level strong,.trait strong,.task-card h3,.question-box h3,.station h4,
  .module-banner h3,.module-banner h4,.module-body h3,.module-body h4,
  .ex-task h5,.ex-section-title,.ex-stage-heading{color:#f0faff!important}
  .level small,.trait small,.task-card p,.module-banner p,.module-body p,
  .module-info p,.station-body>p,.ex-section-desc,.ex-task p,.ex-analysis-card p,
  .ex-flow-card p{color:#b8cbd6!important}
  .level .tag,.option-letter,.ex-meta-pill{
    background:#1a4656!important;color:#aef2e8!important;border:1px solid #2c6570!important
  }
  .current-level,.feedback,.station-feedback,.mini-feedback,.ex-feedback,
  .ex-practical-feedback,.ex-science-note{
    background:#15384b!important;color:#eaf6fc!important;border:1px solid #31566a!important
  }
  .feedback.good,.mini-feedback.good,.ex-feedback.good,.station-feedback.good{
    background:#123d36!important;color:#b9f3d9!important;border-color:#2b9b7b!important
  }
  .feedback.bad,.mini-feedback.bad,.ex-feedback.bad,.station-feedback.bad{
    background:#482b35!important;color:#ffd0d6!important;border-color:#a65363!important
  }
  .station{overflow:hidden!important}
  .station-head,.ex-workspace-head{
    background:linear-gradient(110deg,#123b50,#126b70)!important;color:#f0fbff!important;border-bottom:1px solid #34717a!important
  }
  .station-head .kicker,.ex-stage-label{color:#80eee3!important}
  .station-body,.ex-content{background:#102a3b!important;color:#eaf6fc!important}
  .sim-gauge,.sim-readout,.sort-zone,.sort-chip,.nutrition-tube-area{
    background:linear-gradient(145deg,#15384b,#102a3b)!important;border:1px solid #31566a!important;color:#eaf6fc!important
  }
  .sim-gauge .kicker,.sim-readout strong,.sort-zone strong{color:#73e8dc!important}
  .sim-temp{background:#15384b!important;color:#65e4dc!important;border-color:#43d9d0!important}
  .sim-readout p,.sim-readout div,.sim-gauge .note{color:#c4d7e1!important}
  #thermoActions{background:#15384b!important;color:#d9edf5!important;border:1px solid #31566a!important;padding:12px;border-radius:12px}
  .mini-option,.answer,.ex-choice{background:#153247!important;color:#edf7fc!important;border:1px solid #31566a!important}
  .mini-option.correct,.answer.correct,.ex-choice.correct{background:#123d36!important;color:#c5f6e3!important;border-color:#2b9b7b!important}
  .mini-option.wrong,.answer.wrong,.ex-choice.wrong{background:#482b35!important;color:#ffd0d6!important;border-color:#a65363!important}
  .result{background:linear-gradient(145deg,#15384b,#102a3b)!important;color:#edf7fc!important}
  .result strong{color:#65e4dc!important}
  .result h3,.result p{color:#eaf6fc!important}
  .progress{background:#29495d!important}
  .progress #bar,.ex-progress-bar{background:linear-gradient(90deg,#159f9d,#57e0d3)!important}
  .scoreline,.quiz-top,.question-count{color:#b9cdd8!important}
  .ex-stat{background:#15384b!important;color:#eaf6fc!important;border:1px solid #31566a!important}
  .ex-stage{background:#102a3b!important;border-color:#31566a!important;color:#eaf6fc!important}
  .ex-drop-zone{border:1px dashed #4a7184!important}
  .ex-placed-item{background:#174456!important;color:#eaf6fc!important}

  /* Home page stays on its existing art direction; polish shared details only */
  body:not(.has-global-lab-nav) .header{background:rgba(5,18,29,.96)!important;border-bottom-color:#24495c!important}
  body:not(.has-global-lab-nav) .grade,.module-card,.microscope-banner,.about,.lab-wrap{
    box-shadow:0 14px 36px rgba(0,0,0,.18)!important
  }

  footer{color:#9db8c7!important;border-top:1px solid #24495d!important}
  @media(max-width:850px){
    .lab-global-nav{align-items:flex-start;flex-direction:column;gap:9px;padding:12px 16px}
    .lab-global-nav .lab-nav-links{justify-content:flex-start;width:100%;gap:5px}
    .lab-global-nav .lab-nav-links a{font-size:12px;padding:8px 10px}
    .grade-list,.org-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}
    .detail-card{grid-template-columns:1fr!important}
  }
  @media(max-width:620px){
    .lab-layout,.sim-layout,.sort-bank,.sort-zones,.task-grid,.trait-grid,
    .mini-options,.ex-choice-grid,.ex-sort-grid{grid-template-columns:1fr!important}
    .wrap{padding-inline:12px!important}
    .hero,.intro{padding:22px!important}
    .panel,.lab-wrap{padding:15px!important}
    .station-body{padding:15px!important}
    .grade-list,.org-grid{grid-template-columns:1fr!important}
  }
  `;

  function install() {
    if (!document.getElementById("lab-unified-design")) {
      const style = document.createElement("style");
      style.id = "lab-unified-design";
      style.textContent = css;
      document.head.appendChild(style);
    }
    /* Ana sayfanın kendi üst menüsü korunur; modül sayfalarında ortak menü eklenir. */
    if (current === "index.html" || document.querySelector(".lab-global-nav")) return;
    const nav = document.createElement("nav");
    nav.className = "lab-global-nav";
    nav.setAttribute("aria-label", "Laboratuvar gezinme");
    const brand = document.createElement("a");
    brand.className = "lab-nav-brand";
    brand.href = "index.html";
    brand.innerHTML = '<span class="lab-nav-mark" aria-hidden="true">🧬</span><span>Şeyma Hocanın Sanal Biyoloji Laboratuvarı</span>';
    const links = document.createElement("div");
    links.className = "lab-nav-links";
    pages.forEach(([href, label]) => {
      const a = document.createElement("a");
      a.href = href;
      a.textContent = label;
      if (href === current) a.setAttribute("aria-current", "page");
      links.appendChild(a);
    });
    nav.append(brand, links);
    document.body.insertBefore(nav, document.body.firstChild);
    document.body.classList.add("has-global-lab-nav");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", install, { once: true });
  else install();
})();
