import{a as G,b as H,c as _,d as B}from"./chunk-N3DKIUD5.js";import{a as ie}from"./chunk-IT7JUS7Q.js";import{a as m}from"./chunk-ZTX4MGOW.js";import{c as I,d as L,f as O}from"./chunk-BZ6NJB4A.js";import{d as D,e as M,f as W,k as F}from"./chunk-ZMKQ2F66.js";import{a as N,b as C}from"./chunk-2SEJ2QLX.js";import{b as te,d as f}from"./chunk-YVSA2ZOB.js";var X=te(T=>{"use strict";var U=ie();T.createRoot=U.createRoot,T.hydrateRoot=U.hydrateRoot;var re});var d=f(N()),Z=f(X());var V=f(N());var y=f(N());var l=f(C()),P=(n,s,r)=>function({active:z}){let h=(0,y.useRef)(null),[p]=(0,y.useState)(()=>n+M(n));(0,y.useEffect)(()=>{function c(b){b.source===h.current?.contentWindow&&b.data?.games==="path"&&F(n,b.data.path)}let u=()=>D(n,h.current?.contentWindow.location.search);return window.addEventListener("message",c),window.addEventListener("pagehide",u),()=>{window.removeEventListener("message",c),window.removeEventListener("pagehide",u),D(n,null),F(n,"none")}},[]);function S(){let c=r&&h.current.contentDocument;c?.head.appendChild(c.createElement("style")).append(r)}return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)("div",{className:"iron-bar",children:(0,l.jsx)("button",{className:"iron-full",onClick:()=>h.current.requestFullscreen?.().catch(()=>{}),children:"Fullscreen"})}),(0,l.jsxs)("div",{className:"page",children:[(0,l.jsx)("iframe",{ref:h,src:p,title:s,onLoad:S,allow:"fullscreen; screen-wake-lock; autoplay; gamepad"}),!z&&(0,l.jsx)("div",{className:"page-shield"})]})]})};var Y=`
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
`;var J={id:"fleet",icon:"fleet",type:"game",label:"Fleet Battle",title:"Von Neumann: Fleet Battle"},K={id:"stations",icon:"stations",type:"game",label:"Battle Stations",title:"Battle Stations - Railway Defence"},x=[{item:{id:"dump",icon:"dump",type:"game",label:"Stack Dump",title:"Stack Dump - Card Game"},file:"DUMP.EXE",params:["dump"],Game:(0,V.lazy)(()=>import("./Game-NRNRM7WC.js"))},{item:{id:"trench",icon:"trench",type:"game",label:"TRENCH WARFARE \u201995",title:"TRENCH WARFARE \u201995 - Tabletop Skirmish"},file:"TRENCH.EXE",params:["trench"],Game:(0,V.lazy)(()=>import("./Game-DHET3UN5.js"))},{item:J,file:"FLEET.EXE",params:[],page:"./fleet-battle/",Game:P("./fleet-battle/",J.title)},{item:K,file:"STATIONS.EXE",params:[],page:"/battlestations/",Game:P("/battlestations/",K.title,Y)},{item:G,file:"IRONSTRIDE.EXE",params:["iron","vr"],Game:(0,V.lazy)(()=>import("./Game-U3VA32PL.js"))}];var e=f(C()),$=new URL("./",window.location.href).pathname,k={id:"welcome",type:"welcome",title:"Welcome",icon:"computer"},ne=new URLSearchParams(window.location.search),Q=x.find(n=>n.params.some(s=>ne.has(s)))||x.find(n=>W(n.item.id)||n.page&&M(n.page)),ee=n=>({x:`calc(max(8px, (100% - 880px) / 2) + ${n}px)`,y:12+n,step:n});function oe(){return Q?[{id:Q.item.id,z:1,max:!0,...ee(0)}]:H()?[]:[{id:k.id,z:1}]}function ae(){let[n,s]=(0,d.useState)(oe),[r,g]=(0,d.useState)(!1),[z,h]=(0,d.useState)(!0),[p,S]=(0,d.useState)(()=>I("sound",!1)===!0),c=(0,d.useRef)(1),u=(t,i)=>s(o=>o.map(a=>a.id===t?{...a,...i}:a)),b=t=>u(t,{z:++c.current,min:!1});function R(){S(!p),L("sound",!p)}function A(t){let{page:i}=x.find(a=>a.item.id===t);if(i&&H())return window.location.assign(i);let o=++c.current;g(!1),s(a=>{let E=a.filter(w=>w.id!==k.id);return E.some(w=>w.id===t)?E.map(w=>w.id===t?{...w,z:o,min:!1}:w):[...E,{id:t,z:o,...ee(E.length%6*30)}]})}function q(t){let i=x.find(o=>o.item.id===t);if(i){document.fullscreenElement&&document.exitFullscreen().catch(()=>{});let o=new URLSearchParams(window.location.search);i.params.some(a=>o.has(a))&&window.history.replaceState(null,"",$)}g(!1),s(o=>o.filter(a=>a.id!==t))}let j=n.map(t=>{let i=x.find(o=>o.item.id===t.id);return{frame:t,game:i,item:i?i.item:k}}),v=j.filter(t=>!t.frame.min).sort((t,i)=>i.frame.z-t.frame.z)[0]?.frame.id;return(0,d.useEffect)(()=>{function t(i){if(i.key==="Escape"){if(r)g(!1);else if(v===k.id)q(k.id);else return;i.preventDefault(),i.stopImmediatePropagation()}}return window.addEventListener("keydown",t,!0),()=>window.removeEventListener("keydown",t,!0)},[r,v]),(0,e.jsxs)("main",{className:"win95 standalone",onPointerDown:t=>{r&&!t.target.closest(".start-menu, .start")&&g(!1)},children:[(0,e.jsx)("h1",{className:"reader-text",children:"Ben Haddley's games"}),(0,e.jsxs)("div",{className:"screen",children:[(0,e.jsx)("ul",{className:"icons","aria-label":"Games",children:x.map(({item:t,file:i})=>(0,e.jsx)("li",{children:(0,e.jsxs)("button",{title:i,onClick:o=>{(!o.detail||o.detail>1||H())&&A(t.id)},children:[(0,e.jsx)(m,{name:t.icon}),(0,e.jsx)("span",{children:t.label})]})},t.id))}),j.map(({item:t,frame:i,game:o})=>(0,e.jsx)(B,{item:t,frame:i,active:t.id===v&&!r,raise:()=>b(t.id),change:a=>u(t.id,a),close:()=>q(t.id),children:o?(0,e.jsx)(d.Suspense,{fallback:(0,e.jsxs)("p",{className:"message",children:["Loading ",o.file,"\u2026"]}),children:(0,e.jsx)(o.Game,{active:t.id===v&&!r,hidden:!!i.min,close:()=>q(t.id),sound:p,toggleSound:R,roomPath:$})}):(0,e.jsxs)("div",{className:"window-body",children:[(0,e.jsx)("h2",{children:"Welcome to Ben's games"}),(0,e.jsx)("p",{children:"Double-click a game to play. No accounts and nothing to install."}),(0,e.jsxs)("p",{children:[(0,e.jsx)("b",{children:"TRENCH WARFARE \u201995"})," is a two-player tabletop battle. Share a screen or invite a friend online."]}),(0,e.jsxs)("p",{children:[(0,e.jsx)("b",{children:"Stack Dump"})," is a card game for up to eight. The TV is the table and each phone is a hand of cards."]}),(0,e.jsxs)("p",{children:[(0,e.jsx)("b",{children:"Fleet Battle"})," is for the TV. Up to six people send fleets from their phones."]}),(0,e.jsxs)("p",{children:[(0,e.jsx)("b",{children:"Battle Stations"})," is a railway tower defence. Build a train of gun cars and keep the spiders out of the station. Ideas and art by Amiigoose."]}),(0,e.jsxs)("p",{children:[(0,e.jsx)("b",{children:"IRONSTRIDE '95"})," is a mech shooter for a keyboard and mouse or a VR headset, alone or with friends."]}),(0,e.jsx)("button",{className:"default",onClick:()=>q(k.id),children:"OK"})]})},t.id)),r&&(0,e.jsxs)("div",{className:"window start-menu",id:"start-menu",children:[(0,e.jsx)("div",{className:"start-side","aria-hidden":"true",children:(0,e.jsx)("span",{children:"Games 95"})}),(0,e.jsxs)("ul",{children:[(0,e.jsx)("li",{children:(0,e.jsxs)("button",{"aria-expanded":z,onClick:()=>h(!z),children:[(0,e.jsx)(m,{name:"folder",size:20}),"Games"]})}),z&&x.map(({item:t})=>(0,e.jsx)("li",{className:"inside",children:(0,e.jsxs)("button",{onClick:()=>A(t.id),children:[(0,e.jsx)(m,{name:t.icon,size:20}),t.label]})},t.id)),(0,e.jsx)("li",{children:(0,e.jsxs)("button",{onClick:()=>{R(),g(!1)},children:[(0,e.jsx)(m,{name:"speaker",size:20}),"Turn sound ",p?"off":"on"]})}),(0,e.jsx)("li",{className:"last",children:(0,e.jsxs)("a",{href:"/",children:[(0,e.jsx)(m,{name:"computer",size:20}),"Shut Down..."]})})]})]})]}),(0,e.jsxs)("div",{className:"taskbar",children:[(0,e.jsxs)("button",{className:"start","aria-expanded":r,"aria-controls":"start-menu",onClick:()=>g(!r),children:[(0,e.jsx)(m,{name:"computer",size:17}),"Start"]}),(0,e.jsx)("div",{className:"tasks",children:j.map(({item:t,frame:i})=>(0,e.jsxs)("button",{"aria-pressed":t.id===v,title:t.title,onClick:()=>t.id===v?u(t.id,{min:!0}):b(t.id),children:[(0,e.jsx)(m,{name:t.icon,size:16}),(0,e.jsx)("span",{children:t.label||t.title})]},t.id))}),(0,e.jsxs)("div",{className:"tray",children:[(0,e.jsx)(O,{}),(0,e.jsxs)("button",{"aria-pressed":p,onClick:R,children:["Sound ",p?"on":"off"]}),(0,e.jsx)(_,{})]})]})]})}(0,Z.createRoot)(document.getElementById("root")).render((0,e.jsx)(ae,{}));
