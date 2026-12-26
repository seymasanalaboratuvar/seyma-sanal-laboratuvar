/* Şeyma Hocanın Sanal Biyoloji Laboratuvarı — ortak menü */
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
  @media(max-width:760px){.lab-global-nav{align-items:flex-start;flex-direction:column;gap:9px;padding:12px 15px}.lab-global-nav .lab-nav-links{justify-content:flex-start;width:100%;gap:5px}.lab-global-nav .lab-nav-links a{font-size:12px;padding:8px 10px}}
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
