import{a as A,b as M,c as B,d as I}from"./chunk-DRZ3WZUB.js";import{c as L,d as W,f as O}from"./chunk-ZHQT54TC.js";import{a as ie}from"./chunk-4B4R7UFB.js";import{a as m}from"./chunk-QLYKKEPW.js";import{d as N,e as V,f as _,k as D}from"./chunk-ZMKQ2F66.js";import{a as R,b as H}from"./chunk-HLLCRO23.js";import{b as te,d as f}from"./chunk-YVSA2ZOB.js";var U=te(P=>{"use strict";var X=ie();P.createRoot=X.createRoot,P.hydrateRoot=X.hydrateRoot;var re});var d=f(R()),Z=f(U());var k=f(R());var y=f(R());var s=f(H()),F=(n,l,r)=>function({active:q}){let x=(0,y.useRef)(null),[p]=(0,y.useState)(()=>n+V(n));(0,y.useEffect)(()=>{function c(u){u.source===x.current?.contentWindow&&u.data?.games==="path"&&D(n,u.data.path)}let b=()=>N(n,x.current?.contentWindow.location.search);return window.addEventListener("message",c),window.addEventListener("pagehide",b),()=>{window.removeEventListener("message",c),window.removeEventListener("pagehide",b),N(n,null),D(n,"none")}},[]);function j(){let c=r&&x.current.contentDocument;c?.head.appendChild(c.createElement("style")).append(r)}return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)("div",{className:"iron-bar",children:(0,s.jsx)("button",{className:"iron-full",onClick:()=>x.current.requestFullscreen?.().catch(()=>{}),children:"Fullscreen"})}),(0,s.jsxs)("div",{className:"page",children:[(0,s.jsx)("iframe",{ref:x,src:p,title:l,onLoad:j,allow:"fullscreen; screen-wake-lock; autoplay; gamepad"}),!q&&(0,s.jsx)("div",{className:"page-shield"})]})]})};var Y=`
body { background: #008080; }
#status {
  inset: 0;
  width: min(340px, calc(100% - 24px));
  height: fit-content;
  margin: auto;
  padding: 3px 3px 16px;
  box-sizing: border-box;
  gap: 14px;
  color: #000;
  background: #c0c0c0;
  box-shadow: inset -1px -1px #0a0a0a, inset 1px 1px #dfdfdf, inset -2px -2px #808080, inset 2px 2px #fff;
  font: 13px/1.35 'Microsoft Sans Serif', Tahoma, Arial, sans-serif;
}
#status::before {
  content: 'Loading';
  align-self: stretch;
  padding: 4px 6px;
  color: #fff;
  background: linear-gradient(90deg, #000080, #1084d0);
  font-weight: 700;
}
#status::after { content: 'The first start downloads about 60 MB.'; order: 1; }
#status:has(#status-notice[style*='block'])::after { content: none; }
#status-splash { display: none !important; }
#status-progress {
  position: static;
  order: 2;
  width: calc(100% - 28px);
  height: 22px;
  margin: 0;
  padding: 3px;
  box-sizing: border-box;
  appearance: none;
  border: 0;
  background: #fff;
  box-shadow: inset -1px -1px #fff, inset 1px 1px #808080, inset -2px -2px #dfdfdf, inset 2px 2px #0a0a0a;
}
#status-progress::-webkit-progress-bar { background: none; }
#status-progress::-webkit-progress-value { background: repeating-linear-gradient(90deg, #000080 0 10px, #fff 10px 12px); }
#status-progress::-moz-progress-bar { background: repeating-linear-gradient(90deg, #000080 0 10px, #fff 10px 12px); }
#status-notice {
  margin: 0 14px;
  padding: 0;
  border: 0;
  color: inherit;
  background: none;
  font: inherit;
}
`;var K={id:"fleet",icon:"fleet",type:"game",label:"Fleet Battle",title:"Von Neumann: Fleet Battle"},J={id:"stations",icon:"stations",type:"game",label:"Battle Stations",title:"Battle Stations - Railway Defence"},g=[{item:{id:"deeds",icon:"deeds",type:"game",label:"Properties",title:"Properties - Party Board Game"},file:"PROPERTY.EXE",params:["deed"],Game:(0,k.lazy)(()=>import("./Game-F2XLWPHK.js"))},{item:{id:"cross",icon:"cross",type:"game",label:"Crosstalk",title:"Crosstalk - Wire Up the Town"},file:"CROSSTLK.EXE",params:["cross"],Game:(0,k.lazy)(()=>import("./Game-42RIO3VE.js"))},{item:{id:"dump",icon:"dump",type:"game",label:"Stack Dump",title:"Stack Dump - Card Game"},file:"DUMP.EXE",params:["dump"],Game:(0,k.lazy)(()=>import("./Game-OXSMWKER.js"))},{item:{id:"trench",icon:"trench",type:"game",label:"TRENCH WARFARE \u201995",title:"TRENCH WARFARE \u201995 - Tabletop Skirmish"},file:"TRENCH.EXE",params:["trench"],Game:(0,k.lazy)(()=>import("./Game-XJU6IBWS.js"))},{item:K,file:"FLEET.EXE",params:[],page:"./fleet-battle/",Game:F("./fleet-battle/",K.title)},{item:J,file:"STATIONS.EXE",params:[],page:"/battlestations/",Game:F("/battlestations/",J.title,Y)},{item:A,file:"IRONSTRIDE.EXE",params:["iron","vr"],Game:(0,k.lazy)(()=>import("./Game-AYZA4SAZ.js"))}];var e=f(H()),$=new URL("./",window.location.href).pathname,z={id:"welcome",type:"welcome",title:"Welcome",icon:"computer"},ne=new URLSearchParams(window.location.search),Q=g.find(n=>n.params.some(l=>ne.has(l)))||g.find(n=>_(n.item.id)||n.page&&V(n.page)),ee=n=>({x:`calc(max(8px, (100% - 880px) / 2) + ${n}px)`,y:12+n,step:n});function ae(){return Q?[{id:Q.item.id,z:1,max:!0,...ee(0)}]:M()?[]:[{id:z.id,z:1}]}function oe(){let[n,l]=(0,d.useState)(ae),[r,h]=(0,d.useState)(!1),[q,x]=(0,d.useState)(!0),[p,j]=(0,d.useState)(()=>L("sound",!1)===!0),c=(0,d.useRef)(1),b=(t,i)=>l(a=>a.map(o=>o.id===t?{...o,...i}:o)),u=t=>b(t,{z:++c.current,min:!1});function S(){j(!p),W("sound",!p)}function G(t){let{page:i}=g.find(o=>o.item.id===t);if(i&&M())return window.location.assign(i);let a=++c.current;h(!1),l(o=>{let C=o.filter(w=>w.id!==z.id);return C.some(w=>w.id===t)?C.map(w=>w.id===t?{...w,z:a,min:!1}:w):[...C,{id:t,z:a,...ee(C.length%6*30)}]})}function E(t){let i=g.find(a=>a.item.id===t);if(i){document.fullscreenElement&&document.exitFullscreen().catch(()=>{});let a=new URLSearchParams(window.location.search);i.params.some(o=>a.has(o))&&window.history.replaceState(null,"",$)}h(!1),l(a=>a.filter(o=>o.id!==t))}let T=n.map(t=>{let i=g.find(a=>a.item.id===t.id);return{frame:t,game:i,item:i?i.item:z}}),v=T.filter(t=>!t.frame.min).sort((t,i)=>i.frame.z-t.frame.z)[0]?.frame.id;return(0,d.useEffect)(()=>{function t(i){if(i.key==="Escape"){if(r)h(!1);else if(v===z.id)E(z.id);else return;i.preventDefault(),i.stopImmediatePropagation()}}return window.addEventListener("keydown",t,!0),()=>window.removeEventListener("keydown",t,!0)},[r,v]),(0,e.jsxs)("main",{className:"win95 standalone",onPointerDown:t=>{r&&!t.target.closest(".start-menu, .start")&&h(!1)},children:[(0,e.jsx)("h1",{className:"reader-text",children:"Ben Haddley's games"}),(0,e.jsxs)("div",{className:"screen",children:[(0,e.jsx)("ul",{className:"icons","aria-label":"Games",children:g.map(({item:t,file:i})=>(0,e.jsx)("li",{children:(0,e.jsxs)("button",{title:i,onClick:a=>{(!a.detail||a.detail>1||M())&&G(t.id)},children:[(0,e.jsx)(m,{name:t.icon}),(0,e.jsx)("span",{children:t.label})]})},t.id))}),T.map(({item:t,frame:i,game:a})=>(0,e.jsx)(I,{item:t,frame:i,active:t.id===v&&!r,raise:()=>u(t.id),change:o=>b(t.id,o),close:()=>E(t.id),children:a?(0,e.jsx)(d.Suspense,{fallback:(0,e.jsxs)("p",{className:"message",children:["Loading ",a.file,"\u2026"]}),children:(0,e.jsx)(a.Game,{active:t.id===v&&!r,hidden:!!i.min,close:()=>E(t.id),sound:p,toggleSound:S,roomPath:$})}):(0,e.jsxs)("div",{className:"window-body",children:[(0,e.jsx)("h2",{children:"Welcome to Ben's games"}),(0,e.jsx)("p",{children:"Double-click a game to play. No accounts and nothing to install."}),(0,e.jsxs)("p",{children:[(0,e.jsx)("b",{children:"TRENCH WARFARE \u201995"})," is a two-player tabletop battle. Share a screen or invite a friend online."]}),(0,e.jsxs)("p",{children:[(0,e.jsx)("b",{children:"Crosstalk"})," is a race to wire up a town, for up to six. Trade and build from your phone and watch the map on the TV."]}),(0,e.jsxs)("p",{children:[(0,e.jsx)("b",{children:"Stack Dump"})," is a card game for up to eight. The TV is the table and each phone is a hand of cards."]}),(0,e.jsxs)("p",{children:[(0,e.jsx)("b",{children:"Fleet Battle"})," is for the TV. Up to six people send fleets from their phones."]}),(0,e.jsxs)("p",{children:[(0,e.jsx)("b",{children:"Battle Stations"})," is a railway tower defence. Build a train of gun cars and keep the spiders out of the station. Ideas and art by Amiigoose."]}),(0,e.jsxs)("p",{children:[(0,e.jsx)("b",{children:"IRONSTRIDE '95"})," is a mech shooter for a keyboard and mouse or a VR headset, alone or with friends."]}),(0,e.jsxs)("p",{children:[(0,e.jsx)("b",{children:"Properties"})," is a party board game where everybody rolls at once. Play the computer, or up to eight people online or around a TV."]}),(0,e.jsx)("button",{className:"default",onClick:()=>E(z.id),children:"OK"})]})},t.id)),r&&(0,e.jsxs)("div",{className:"window start-menu",id:"start-menu",children:[(0,e.jsx)("div",{className:"start-side","aria-hidden":"true",children:(0,e.jsx)("span",{children:"Games 95"})}),(0,e.jsxs)("ul",{children:[(0,e.jsx)("li",{children:(0,e.jsxs)("button",{"aria-expanded":q,onClick:()=>x(!q),children:[(0,e.jsx)(m,{name:"folder",size:20}),"Games"]})}),q&&g.map(({item:t})=>(0,e.jsx)("li",{className:"inside",children:(0,e.jsxs)("button",{onClick:()=>G(t.id),children:[(0,e.jsx)(m,{name:t.icon,size:20}),t.label]})},t.id)),(0,e.jsx)("li",{children:(0,e.jsxs)("button",{onClick:()=>{S(),h(!1)},children:[(0,e.jsx)(m,{name:"speaker",size:20}),"Turn sound ",p?"off":"on"]})}),(0,e.jsx)("li",{className:"last",children:(0,e.jsxs)("a",{href:"/",children:[(0,e.jsx)(m,{name:"computer",size:20}),"Shut Down..."]})})]})]})]}),(0,e.jsxs)("div",{className:"taskbar",children:[(0,e.jsxs)("button",{className:"start","aria-expanded":r,"aria-controls":"start-menu",onClick:()=>h(!r),children:[(0,e.jsx)(m,{name:"computer",size:17}),"Start"]}),(0,e.jsx)("div",{className:"tasks",children:T.map(({item:t,frame:i})=>(0,e.jsxs)("button",{"aria-pressed":t.id===v,title:t.title,onClick:()=>t.id===v?b(t.id,{min:!0}):u(t.id),children:[(0,e.jsx)(m,{name:t.icon,size:16}),(0,e.jsx)("span",{children:t.label||t.title})]},t.id))}),(0,e.jsxs)("div",{className:"tray",children:[(0,e.jsx)(O,{}),(0,e.jsxs)("button",{"aria-pressed":p,onClick:S,children:["Sound ",p?"on":"off"]}),(0,e.jsx)(B,{})]})]})]})}(0,Z.createRoot)(document.getElementById("root")).render((0,e.jsx)(oe,{}));
