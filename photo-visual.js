
/* Fotosentez deney düzeneği: canlı görsel simülasyon */
(() => {
  "use strict";

  const css = `
  .photo-live-scene {
    position:relative; min-height:270px; overflow:hidden;
    border-radius:18px; border:1px solid #31566a;
    background:radial-gradient(ellipse at 50% 110%,#17665d,#104253 48%,#0b2639);
    margin:16px 0; padding:16px;
  }
  .photo-live-sun {
    position:absolute; top:22px; left:50%;
    width:54px;height:54px;margin-left:-27px;
    border-radius:50%;background:#f8c85b;
    box-shadow:0 0 25px #ffc85b99,0 0 65px #ffc85b55;
    transition:all .3s;
  }
  .photo-live-rays {
    position:absolute;top:76px;left:50%;
    width:180px;height:125px;
    transform:translateX(-50%);opacity:.5;
    transition:opacity .25s;
  }
  .photo-live-rays:before,.photo-live-rays:after {
    content:"";position:absolute;top:0;width:3px;height:125px;
    background:linear-gradient(#ffdb75,transparent);
    transform:rotate(28deg);left:35px;
  }
  .photo-live-rays:after {
    left:140px;transform:rotate(-28deg);
  }
  .photo-live-plant {
    position:absolute;bottom:25px;left:50%;
    transform:translateX(-50%);
    font-size:92px;line-height:1;
    filter:drop-shadow(0 8px 8px #0018);
    transition:filter .3s,transform .3s;
  }
  .photo-live-bubbles {
    position:absolute;inset:0;
    pointer-events:none;overflow:hidden;
  }
  .photo-live-bubble {
    position:absolute;bottom:78px;width:10px;height:10px;
    border:2px solid #a8f4f2;border-radius:50%;
    background:#a8f4f244;
    box-shadow:0 0 10px #7ceeea88;
    animation:photoLiveRise var(--dur,2.8s) linear infinite;
    animation-delay:var(--delay,0s);
  }
  @keyframes photoLiveRise {
    0%{transform:translateY(0) scale(.65);opacity:0}
    12%{opacity:.9}
    85%{opacity:.75}
    100%{transform:translateY(-175px) translateX(var(--drift,12px)) scale(1.2);opacity:0}
  }
  .photo-live-caption {
    position:absolute;left:12px;right:12px;bottom:9px;
    text-align:center;color:#d6f2f1;
    font-size:12px;font-weight:750;
  }
  @media(prefers-reduced-motion:reduce) {
    .photo-live-bubble{animation:none;display:none}
    .photo-live-scene *{transition:none!important}
  }
  `;

  const style=document.createElement("style");
  style.textContent=css;
  document.head.appendChild(style);

  function attach() {
    const rate=document.querySelector("#photoRate");
    const light=document.querySelector("#photoLight");
    const co2=document.querySelector("#photoCO2");
    const temp=document.querySelector("#photoTemp");

    if(!rate||!light||!co2||!temp) return;

    let scene=document.querySelector("#photoLiveScene");

    if(!scene) {
      scene=document.createElement("div");
      scene.id="photoLiveScene";
      scene.className="photo-live-scene";
      scene.innerHTML=`
        <div class="photo-live-sun"></div>
        <div class="photo-live-rays"></div>
        <div class="photo-live-bubbles"></div>
        <div class="photo-live-plant">🌱</div>
        <div class="photo-live-caption">
          Deney değişkenlerini değiştirerek sonucu gözlemle.
        </div>`;

      const station=rate.closest(".station");
      const target=station&&station.querySelector(".station-body");
      if(!target) return;

      target.insertBefore(scene,target.firstChild.nextSibling);
    }

    const sun=scene.querySelector(".photo-live-sun");
    const rays=scene.querySelector(".photo-live-rays");
    const plant=scene.querySelector(".photo-live-plant");
    const bubbles=scene.querySelector(".photo-live-bubbles");
    const caption=scene.querySelector(".photo-live-caption");

    let lastRate=-1;

    function update() {
      const r=Math.max(0,Math.min(100,Number(rate.textContent)||0));
      const l=Math.max(0,Math.min(100,Number(light.value)||0));

      sun.style.opacity=String(.3+.7*l/100);
      sun.style.transform="scale("+(.72+.35*l/100)+")";
      rays.style.opacity=String(.06+.86*l/100);

      plant.style.transform=
        "translateX(-50%) scale("+(.9+r/700)+")";

      plant.style.filter=
        "drop-shadow(0 0 "+(4+r/5)+
        "px rgba(91,235,170,"+(.1+r/150)+"))";

      if(r!==lastRate) {
        lastRate=r;
        bubbles.innerHTML="";

        const count=r===0?0:Math.max(2,Math.round(r/5));

        for(let i=0;i<count;i++) {
          const b=document.createElement("span");
          b.className="photo-live-bubble";
          b.style.left=(35+Math.random()*30)+"%";
          b.style.setProperty("--dur",
            (1.7+Math.random()*(r>70?1.1:2.5))+"s");
          b.style.setProperty("--delay",(-Math.random()*3)+"s");
          b.style.setProperty("--drift",
            (Math.random()*42-21)+"px");
          b.style.width=b.style.height=(6+Math.random()*8)+"px";
          bubbles.appendChild(b);
        }
      }

      caption.textContent=r===0
        ?"Fotosentez hızı sıfır · Oksijen çıkışı yok"
        :"Fotosentez hızı %"+r+" · Oksijen kabarcıkları yükseliyor";
    }

    if(!scene.dataset.bound) {
      [light,co2,temp].forEach(el=>
        el.addEventListener("input",()=>requestAnimationFrame(update))
      );

      const observer=new MutationObserver(update);
      observer.observe(rate,{
        childList:true,
        characterData:true,
        subtree:true
      });

      scene.dataset.bound="true";
    }

    update();
  }

  attach();

  const pageObserver=new MutationObserver(attach);
  pageObserver.observe(document.body,{
    childList:true,
    subtree:true
  });
})();
