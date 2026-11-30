import{b as E,i as g}from"./dimension-progress-BmrG_PTa.js";import{c as S,r as m,m as $,B as I,l as T,u as q,d as D,a as j,b as K,e as p,f as V,g as F}from"./style-FXlPK8e0.js";const P=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-book-open"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 7v14" />
  <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
</svg>
`,G=`<!-- @license lucide-static v0.468.0 - ISC -->
<svg
  class="lucide lucide-x"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M18 6 6 18" />
  <path d="m6 6 12 12" />
</svg>
`,O=[["传送口","像素菱形环。亮起的 A / B 出口与当前视角相连。",'<path fill="#98ebcf" d="M16 3 29 16 16 29 3 16z"/><path fill="#283f45" d="M16 8 24 16 16 24 8 16z"/>'],["调色板","两枚不同色的短条标出配方。两种原色在这里合成。",'<rect x="3" y="3" width="26" height="26" fill="#695777"/><path fill="#fa765e" d="M7 7h7v4H7z"/><path fill="#f8d879" d="M18 7h7v4h-7z"/>'],["解色板","紫底上有两条浅色竖纹。复色会在这里拆成两枚原色。",'<rect x="3" y="3" width="26" height="26" fill="#815a88"/><path fill="#e8c7ed" d="M8 7h4v8H8zm12 0h4v8h-4z"/>'],["解色出口","浅紫四角围着一个短色标。两侧出口都空着才能解色。",'<path fill="#c4a9d4" d="M3 3h8v2H5v6H3zm18 0h8v8h-2V5h-6zM3 21h2v6h6v2H3zm24 0h2v8h-8v-2h6z"/><path fill="#fa765e" d="M12 7h8v3h-8z"/>'],["色门","通道两边各有一根色柱。只有同色颜料能通过。",'<path fill="#db8c55" d="M3 9h6v15H3zm20 0h6v15h-6z"/><path fill="#ffc081" d="M3 6h6v7H3zm20 0h6v7h-6z"/>'],["颜料","凸起的方块，顶部有深色十字。",'<path fill="#c25446" d="M6 9h20v20H6z"/><path fill="#fa765e" d="M6 5h20v20H6z"/><path fill="#4c4140" d="M14 9h4v12h-4zM10 13h12v4H10z"/>'],["缺口","有彩色边角的凹格，只接收同色颜料。",'<path fill="#203439" d="M5 5h22v22H5z"/><path fill="#72be80" d="M3 3h8v2H5v6H3zm18 0h8v8h-2V5h-6zM3 21h2v6h6v2H3zm24 0h2v8h-8v-2h6z"/>'],["定格","填平的彩色格有像素斑纹，定格后不会再移动。",'<path fill="#72be80" d="M5 5h22v22H5z"/><path fill="#415e5e" d="M7 7h3v3H7zm9 0h3v3h-3zm9 0h2v3h-2zM12 12h3v3h-3zm9 0h3v3h-3zM7 17h3v3H7zm9 0h3v3h-3zm9 0h2v3h-2zM12 22h3v3h-3zm9 0h3v3h-3z"/>']];function U(i){const t=document.createElement("dialog");t.id="part-guide",t.setAttribute("aria-labelledby","part-guide-title"),t.innerHTML=`
    <header><h2 id="part-guide-title">部件图鉴</h2>
      <button type="button" aria-label="关闭图鉴" title="关闭图鉴" autofocus>${G}</button>
    </header>
    <p>只有视角 A 和 B 可以移动颜料；环视只能观察。</p>
    <dl>${O.map(([n,r,a])=>`
      <div>
        <dt><svg viewBox="0 0 32 32" aria-hidden="true">${a}</svg>${n}</dt>
        <dd>${r}</dd>
      </div>`).join("")}</dl>`,document.body.append(t);const o=document.createElement("button");return o.type="button",o.title="部件图鉴",o.setAttribute("aria-label","部件图鉴"),o.setAttribute("aria-haspopup","dialog"),o.setAttribute("aria-controls",t.id),o.innerHTML=P,o.addEventListener("click",()=>t.showModal()),i.append(o),t.querySelector("button").addEventListener("click",()=>t.close()),t.addEventListener("keydown",n=>{n.key==="Escape"&&n.stopPropagation()}),t.addEventListener("close",()=>o.focus({preventScroll:!0})),t}const l=i=>document.querySelector(i),s=l("#board"),u=l("#notice"),W=matchMedia("(prefers-reduced-motion: reduce)");function z(i,t,o,n,r){const a=document.createElement("button");return a.type="button",a.title=t,a.setAttribute("aria-label",t),o?a.innerHTML=o:a.textContent=t,n&&a.addEventListener("click",n),l(i).append(a),a}function J(i){const t=new I,o=U(l("#board-tools"));let n=!1,r=0;const H=[["left","左",T],["up","上",q],["down","下",D],["right","右",j]].map(([e,d,c])=>{const f=z(".directions",d,c);return f.dataset.dir=e,f}),k=z(".actions","撤销",V,M),x=z(".actions","重开",F,y),C=l("#route-status"),b=K(s,{canTurn:()=>!n,pose:i.viewAt,align(e){if(r=e,e===void 0){i.beginTurn(),w();return}e!==t.view&&t.turn(),h()}});function w(){const e=g(p,t.state);s.dataset.view=r===void 0?"preview":String(r),s.dataset.busy=String(n||r===void 0);for(const d of H)d.disabled=n||r===void 0||e;k.disabled=x.disabled=n||s.dataset.orbit==="true"||!t.canUndo,C.textContent=s.dataset.orbit==="true"?"环视 · 仅观察":r===void 0?"视角未对齐":r===0?"下行 A · 上行 A":"下行 B · 上行 B"}function h(){i.sync(t.state,t.view);const e=g(p,t.state);l("#moves").textContent=String(t.state.moves),l("#filled").textContent=`${t.state.filled.length}/${p.targets.length}`,w(),u.hidden=!e,u.textContent=e?"通关":"",e&&m("win","borrowed-color")}function B(e,d){if(W.matches){h();return}n=!0,w();const c=performance.now();function f(L){const v=Math.min((L-c)/e,1);if(v===1){n=!1,h();return}d(v*v*(3-2*v)),requestAnimationFrame(f)}requestAnimationFrame(f)}function A(e){if(n||r===void 0||g(p,t.state))return;const d=t.move(e);d.changed&&B(d.events.some(c=>c.portal)?420:185,c=>i.slide(d.events,c))}function M(){!n&&!s.dataset.orbit&&t.undo()&&(b.restore(t.view),h())}function y(){!n&&!s.dataset.orbit&&(t.restart(),b.restore(t.view),h())}E(A,()=>!o.open&&!n&&r!==void 0,{swipe:!1}),window.addEventListener("keydown",e=>{o.open||e.repeat||e.ctrlKey||e.metaKey||e.altKey||(e.code==="Space"&&!s.dataset.orbit&&!(e.target instanceof HTMLButtonElement)&&(e.preventDefault(),b.select(t.view===0?1:0)),e.key.toLowerCase()==="z"&&M(),e.key.toLowerCase()==="r"&&y())}),h()}if(!S("borrowed-color"))u.hidden=!1,u.textContent="前八章满星后开放。",m("error","borrowed-color");else{let i;try{i=$(s,l("#labels"))}catch{u.hidden=!1,u.textContent="当前浏览器无法显示立体棋盘",m("error","borrowed-color")}i&&(J(i),m("ready","borrowed-color"))}
