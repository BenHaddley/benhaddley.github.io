import{a as si}from"./chunk-IT7JUS7Q.js";import{a as ut}from"./chunk-ZTX4MGOW.js";import{A as wr,B as Mn,C as Vn,D as kr,E as jn,F as Un,G as Gn,H as Ar,I as ft,J as et,K as Ao,L as Hn,a as Ce,b as mr,c as Cn,d as hr,e as Rn,f as Gt,g as br,i as Tn,j as Dn,k as Pn,l as gr,m as In,n as Et,o as wo,p as Bn,q as On,r as Ct,s as Ln,t as Ye,u as Nn,v as _n,w as ko,x as yr,y as xr,z as vr}from"./chunk-LPBBHDRD.js";import{a as ur,b as fr,c as kn,d as An,e as Sn,f as $n,g as En}from"./chunk-PZF4HGVX.js";import{a as vn,b as dr,c as wn,f as pr}from"./chunk-ZMKQ2F66.js";import{a as N,b as $t}from"./chunk-2SEJ2QLX.js";import{b as ai,d as O}from"./chunk-YVSA2ZOB.js";var Ga=ai((Zd,Ua)=>{"use strict";var el={name:"original",anchor:"#1034a6",anchorVisited:"#440381",borderDark:"#848584",borderDarkest:"#0a0a0a",borderLight:"#dfdfdf",borderLightest:"#fefefe",canvas:"#ffffff",canvasText:"#0a0a0a",canvasTextDisabled:"#848584",canvasTextDisabledShadow:"#fefefe",canvasTextInvert:"#fefefe",checkmark:"#0a0a0a",checkmarkDisabled:"#848584",desktopBackground:"#008080",flatDark:"#9e9e9e",flatLight:"#d8d8d8",focusSecondary:"#fefe03",headerBackground:"#060084",headerNotActiveBackground:"#7f787f",headerNotActiveText:"#c6c6c6",headerText:"#fefefe",hoverBackground:"#060084",material:"#c6c6c6",materialDark:"#9a9e9c",materialText:"#0a0a0a",materialTextDisabled:"#848584",materialTextDisabledShadow:"#fefefe",materialTextInvert:"#fefefe",progress:"#060084",tooltip:"#fefbcc"};Ua.exports=el});var he=O(N());var Be=O(N());var ne="-ms-",mt="-moz-",Z="-webkit-",So="comm",tt="rule",Rt="decl";var Kn="@import";var Fn="@namespace",$o="@keyframes";var Jn="@layer";var Sr=Math.abs,Ht=String.fromCharCode,Kt=Object.assign;function Wn(e,t){return de(e,0)^45?(((t<<2^de(e,0))<<2^de(e,1))<<2^de(e,2))<<2^de(e,3):0}function Eo(e){return e.trim()}function Ne(e,t){return(e=t.exec(e))?e[0]:e}function V(e,t,o){return e.replace(t,o)}function Tt(e,t,o){return e.indexOf(t,o)}function de(e,t){return e.charCodeAt(t)|0}function _e(e,t,o){return e.slice(t,o)}function Ae(e){return e.length}function Co(e){return e.length}function ht(e,t){return t.push(e),e}function zn(e,t){return e.map(t).join("")}function $r(e,t){return e.filter(function(o){return!Ne(o,t)})}var Ro=1,Dt=1,Xn=0,Pe=0,me=0,It="";function Ft(e,t,o,r,n,a,s,i){return{value:e,root:t,parent:o,type:r,props:n,children:a,line:Ro,column:Dt,length:s,return:"",siblings:i}}function Ke(e,t){return Kt(Ft("",null,null,"",null,null,0,e.siblings),e,{length:-e.length},t)}function bt(e){for(;e.root;)e=Ke(e.root,{children:[e]});ht(e,e.siblings)}function Qn(){return me}function Zn(){return me=Pe>0?de(It,--Pe):0,Dt--,me===10&&(Dt=1,Ro--),me}function Ie(){return me=Pe<Xn?de(It,Pe++):0,Dt++,me===10&&(Dt=1,Ro++),me}function Fe(){return de(It,Pe)}function Jt(){return Pe}function To(e,t){return _e(It,e,t)}function Pt(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function qn(e){return Ro=Dt=1,Xn=Ae(It=e),Pe=0,[]}function Yn(e){return It="",e}function Do(e){return Eo(To(Pe-1,Er(e===91?e+2:e===40?e+1:e)))}function ea(e){for(;(me=Fe())&&me<33;)Ie();return Pt(e)>2||Pt(me)>3?"":" "}function ta(e,t){for(;--t&&Ie()&&!(me<48||me>102||me>57&&me<65||me>70&&me<97););return To(e,Jt()+(t<6&&Fe()==32&&Ie()==32))}function Er(e){for(;Ie();)switch(me){case e:return Pe;case 34:case 39:e!==34&&e!==39&&Er(me);break;case 40:e===41&&Er(e);break;case 92:Ie();break}return Pe}function oa(e,t){for(;Ie()&&e+me!==57;)if(e+me===84&&Fe()===47)break;return"/*"+To(t,Pe-1)+"*"+Ht(e===47?e:Ie())}function ra(e){for(;!Pt(Fe());)Ie();return To(e,Pe)}function sa(e){return Yn(Po("",null,null,null,[""],e=qn(e),0,[0],e))}function Po(e,t,o,r,n,a,s,i,l){for(var c=0,b=0,d=s,h=0,S=0,g=0,w=1,m=1,$=1,u=0,R="",x=n,f=a,C=r,D=R;m;)switch(g=u,u=Ie()){case 40:if(g!=108&&de(D,d-1)==58){Tt(D+=V(Do(u),"&","&\f"),"&\f",Sr(c?i[c-1]:0))!=-1&&($=-1);break}case 34:case 39:case 91:D+=Do(u);break;case 9:case 10:case 13:case 32:D+=ea(g);break;case 92:D+=ta(Jt()-1,7);continue;case 47:switch(Fe()){case 42:case 47:ht(ii(oa(Ie(),Jt()),t,o,l),l),(Pt(g||1)==5||Pt(Fe()||1)==5)&&Ae(D)&&_e(D,-1,void 0)!==" "&&(D+=" ");break;default:D+="/"}break;case 123*w:i[c++]=Ae(D)*$;case 125*w:case 59:case 0:switch(u){case 0:case 125:m=0;case 59+b:$==-1&&(D=V(D,/\f/g,"")),S>0&&(Ae(D)-d||w===0&&g===47)&&ht(S>32?aa(D+";",r,o,d-1,l):aa(V(D," ","")+";",r,o,d-2,l),l);break;case 59:D+=";";default:if(ht(C=na(D,t,o,c,b,n,i,R,x=[],f=[],d,a),a),u===123)if(b===0)Po(D,t,C,C,x,a,d,i,f);else{switch(h){case 99:if(de(D,3)===110)break;case 108:if(de(D,2)===97)break;default:b=0;case 100:case 109:case 115:}b?Po(e,C,C,r&&ht(na(e,C,C,0,0,n,i,R,n,x=[],d,f),f),n,f,d,i,r?x:f):Po(D,C,C,C,[""],f,0,i,f)}}c=b=S=0,w=$=1,R=D="",d=s;break;case 58:d=1+Ae(D),S=g;default:if(w<1){if(u==123)--w;else if(u==125&&w++==0&&Zn()==125)continue}switch(D+=Ht(u),u*w){case 38:$=b>0?1:(D+="\f",-1);break;case 44:i[c++]=(Ae(D)-1)*$,$=1;break;case 64:Fe()===45&&(D+=Do(Ie())),h=Fe(),b=d=Ae(R=D+=ra(Jt())),u++;break;case 45:g===45&&Ae(D)==2&&(w=0)}}return a}function na(e,t,o,r,n,a,s,i,l,c,b,d){for(var h=n-1,S=n===0?a:[""],g=Co(S),w=0,m=0,$=0;w<r;++w)for(var u=0,R=_e(e,h+1,h=Sr(m=s[w])),x=e;u<g;++u)(x=Eo(m>0?S[u]+" "+R:V(R,/&\f/g,S[u])))&&(l[$++]=x);return Ft(e,t,o,n===0?tt:i,l,c,b,d)}function ii(e,t,o,r){return Ft(e,t,o,So,Ht(Qn()),_e(e,2,-2),0,r)}function aa(e,t,o,r,n){return Ft(e,t,o,Rt,_e(e,0,r),_e(e,r+1,-1),r,n)}function Cr(e,t,o){switch(Wn(e,t)){case 5103:return Z+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return Z+e+e;case 4855:return Z+e.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+e;case 4789:return mt+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return Z+e+mt+e+ne+e+e;case 5936:switch(de(e,t+11)){case 114:return Z+e+ne+V(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return Z+e+ne+V(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return Z+e+ne+V(e,/[svh]\w+-[tblr]{2}/,"lr")+e}case 6828:case 4268:case 2903:return Z+e+ne+e+e;case 6165:return Z+e+ne+"flex-"+e+e;case 5187:return Z+e+V(e,/(\w+).+(:[^]+)/,Z+"box-$1$2"+ne+"flex-$1$2")+e;case 5443:return Z+e+ne+"flex-item-"+V(e,/flex-|-self/g,"")+(Ne(e,/flex-|baseline/)?"":ne+"grid-row-"+V(e,/flex-|-self/g,""))+e;case 4675:return Z+e+ne+"flex-line-pack"+V(e,/align-content|flex-|-self/g,"")+e;case 5548:return Z+e+ne+V(e,"shrink","negative")+e;case 5292:return Z+e+ne+V(e,"basis","preferred-size")+e;case 6060:return Z+"box-"+V(e,"-grow","")+Z+e+ne+V(e,"grow","positive")+e;case 4554:return Z+V(e,/([^-])(transform)/g,"$1"+Z+"$2")+e;case 6187:return V(V(V(e,/(zoom-|grab)/,Z+"$1"),/(image-set)/,Z+"$1"),e,"")+e;case 5495:case 3959:return V(e,/(image-set\([^]*)/,Z+"$1$`$1");case 4968:return V(V(e,/(.+:)(flex-)?(.*)/,Z+"box-pack:$3"+ne+"flex-pack:$3"),/space-between/,"justify")+Z+e+e;case 4200:if(!Ne(e,/flex-|baseline/))return ne+"grid-column-align"+_e(e,t)+e;break;case 2592:case 3360:return ne+V(e,"template-","")+e;case 4384:case 3616:return o&&o.some(function(r,n){return t=n,Ne(r.props,/grid-\w+-end/)})?~Tt(e+(o=o[t].value),"span",0)?e:ne+V(e,"-start","")+e+ne+"grid-row-span:"+(~Tt(o,"span",0)?Ne(o,/\d+/):+Ne(o,/\d+/)-+Ne(e,/\d+/))+";":ne+V(e,"-start","")+e;case 4896:case 4128:return o&&o.some(function(r){return Ne(r.props,/grid-\w+-start/)})?e:ne+V(V(e,"-end","-span"),"span ","")+e;case 4095:case 3583:case 4068:case 2532:return V(e,/(.+)-inline(.+)/,Z+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(Ae(e)-1-t>6)switch(de(e,t+1)){case 109:if(de(e,t+4)!==45)break;case 102:return V(e,/(.+:)(.+)-([^]+)/,"$1"+Z+"$2-$3$1"+mt+(de(e,t+3)==108?"$3":"$2-$3"))+e;case 115:return~Tt(e,"stretch",0)?Cr(V(e,"stretch","fill-available"),t,o)+e:e}break;case 5152:case 5920:return V(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(r,n,a,s,i,l,c){return ne+n+":"+a+c+(s?ne+n+"-span:"+(i?l:+l-+a)+c:"")+e});case 4949:if(de(e,t+6)===121)return V(e,":",":"+Z)+e;break;case 6444:switch(de(e,de(e,14)===45?18:11)){case 120:return V(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+Z+(de(e,14)===45?"inline-":"")+"box$3$1"+Z+"$2$3$1"+ne+"$2box$3")+e;case 100:return V(e,":",":"+ne)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return V(e,"scroll-","scroll-snap-")+e}return e}function Bt(e,t){for(var o="",r=0;r<e.length;r++)o+=t(e[r],r,e,t)||"";return o}function ia(e,t,o,r){switch(e.type){case Jn:if(e.children.length)break;case Kn:case Fn:case Rt:return e.return=e.return||e.value;case So:return"";case $o:return e.return=e.value+"{"+Bt(e.children,r)+"}";case tt:if(!Ae(e.value=e.props.join(",")))return""}return Ae(o=Bt(e.children,r))?e.return=e.value+"{"+o+"}":""}function la(e){var t=Co(e);return function(o,r,n,a){for(var s="",i=0;i<t;i++)s+=e[i](o,r,n,a)||"";return s}}function ca(e){return function(t){t.root||(t=t.return)&&e(t)}}function da(e,t,o,r){if(e.length>-1&&!e.return)switch(e.type){case Rt:e.return=Cr(e.value,e.length,o);return;case $o:return Bt([Ke(e,{value:V(e.value,"@","@"+Z)})],r);case tt:if(e.length)return zn(o=e.props,function(n){switch(Ne(n,r=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":bt(Ke(e,{props:[V(n,/:(read-\w+)/,":"+mt+"$1")]})),bt(Ke(e,{props:[n]})),Kt(e,{props:$r(o,r)});break;case"::placeholder":bt(Ke(e,{props:[V(n,/:(plac\w+)/,":"+Z+"input-$1")]})),bt(Ke(e,{props:[V(n,/:(plac\w+)/,":"+mt+"$1")]})),bt(Ke(e,{props:[V(n,/:(plac\w+)/,ne+"input-$1")]})),bt(Ke(e,{props:[n]})),Kt(e,{props:$r(o,r)});break}return""})}}function ot(e,...t){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${t.length>0?` Args: ${t.join(", ")}`:""}`)}var Rr,Tr,Je=typeof process<"u"&&process.env!==void 0&&(process.env.REACT_APP_SC_ATTR||process.env.SC_ATTR)||"data-styled",wa="active",ka="data-styled-version",Mo="6.7.0",jr=`/*!sc*/
`,Xt=typeof window<"u"&&typeof document<"u";if(!Be.default.createContext)throw ot(19);function pa(e){if(typeof process<"u"&&process.env!==void 0){let t=process.env[e];if(t!==void 0&&t!=="")return t!=="false"}}var li=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:(Tr=(Rr=pa("REACT_APP_SC_DISABLE_SPEEDY"))!==null&&Rr!==void 0?Rr:pa("SC_DISABLE_SPEEDY"))!==null&&Tr!==void 0?Tr:typeof process<"u"&&process.env!==void 0&&!1),ci="sc-keyframes-";var Ud=1<<30,Bo=new Map,Lo=new Map,Oo=1,Io=e=>{if(Bo.has(e))return Bo.get(e);for(;Lo.has(Oo);)Oo++;let t=Oo++;return Bo.set(e,t),Lo.set(t,e),t},di=e=>Lo.get(e),pi=(e,t)=>{Oo=t+1,Bo.set(e,t),Lo.set(t,e)};var Ur=Object.freeze([]),Ot=Object.freeze({});function ui(e,t,o=Ot){return e.theme!==o.theme&&e.theme||t||o.theme}var fi=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,mi=/(^-|-$)/g;function Aa(e){return e.replace(fi,"-").replace(mi,"")}var hi=/(a)(d)/gi,ua=e=>String.fromCharCode(e+(e>25?39:97));function Sa(e){let t,o="";for(t=Math.abs(e);t>52;t=t/52|0)o=ua(t%52)+o;return(ua(t%52)+o).replace(hi,"$1-$2")}var Br=5381,yt=(e,t)=>{let o=t.length;for(;o;)e=33*e^t.charCodeAt(--o);return e},$a=e=>yt(Br,e);function bi(e){return Sa($a(e)>>>0)}function gi(e){return e.displayName||e.name||"Component"}function Or(e){return typeof e=="string"&&!0}function yi(e){return Or(e)?`styled.${e}`:`Styled(${gi(e)})`}var Ea=Symbol.for("react.memo"),xi=Symbol.for("react.forward_ref"),vi={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},wi={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},Ca={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},ki={[xi]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[Ea]:Ca};function fa(e){return("type"in(t=e)&&t.type.$$typeof)===Ea?Ca:"$$typeof"in e?ki[e.$$typeof]:vi;var t}var Ai=Object.defineProperty,Si=Object.getOwnPropertyNames,$i=Object.getOwnPropertySymbols,Ei=Object.getOwnPropertyDescriptor,Ci=Object.getPrototypeOf,Ri=Object.prototype;function Ra(e,t,o){if(typeof t!="string"){let r=Ci(t);r&&r!==Ri&&Ra(e,r,o);let n=Si(t).concat($i(t)),a=fa(e),s=fa(t);for(let i=0;i<n.length;++i){let l=n[i];if(!(l in wi||o&&o[l]||s&&l in s||a&&l in a)){let c=Ei(t,l);try{Ai(e,l,c)}catch{}}}}return e}function Zt(e){return typeof e=="function"}var Ti=Symbol.for("react.forward_ref");function Di(e){return e!=null&&(typeof e=="object"||typeof e=="function")&&e.$$typeof===Ti&&(Lr(e)||e.styledComponentId===!0)}function Lr(e){let t=e.styledComponentId;return typeof t=="string"&&t.length>0}function zt(e,t){return e&&t?e+" "+t:e||t||""}function ma(e,t){return e.join(t||"")}function Qt(e){return e!==null&&typeof e=="object"&&e.constructor.name===Object.name&&!("props"in e&&e.$$typeof)}function Nr(e,t,o=!1){if(!o&&!Qt(e)&&!Array.isArray(e))return t;if(Array.isArray(t))for(let r=0;r<t.length;r++)e[r]=Nr(e[r],t[r]);else if(Qt(t))for(let r in t)e[r]=Nr(e[r],t[r]);return e}function Ta(e,t){Object.defineProperty(e,"toString",{value:t})}var Pi=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let t=this._cIndex;if(e>this._cGroup)for(let o=this._cGroup;o<e;o++)t+=this.groupSizes[o];else for(let o=this._cGroup-1;o>=e;o--)t-=this.groupSizes[o];return this._cGroup=e,this._cIndex=t,t}insertRules(e,t){if(e>=this.groupSizes.length){let n=this.groupSizes,a=n.length,s=a;for(;e>=s;)if(s<<=1,s<0)throw ot(16,`${e}`);this.groupSizes=new Uint32Array(s),this.groupSizes.set(n),this.length=s;for(let i=a;i<s;i++)this.groupSizes[i]=0}let o=this.indexOfGroup(e+1),r=0;for(let n=0,a=t.length;n<a;n++)this.tag.insertRule(o,t[n])&&(this.groupSizes[e]++,o++,r++);r>0&&this._cGroup>e&&(this._cIndex+=r)}clearGroup(e){if(e<this.length){let t=this.groupSizes[e],o=this.indexOfGroup(e),r=o+t;this.groupSizes[e]=0;for(let n=o;n<r;n++)this.tag.deleteRule(o);t>0&&this._cGroup>e&&(this._cIndex-=t)}}getGroup(e){let t="";if(e>=this.length||this.groupSizes[e]===0)return t;let o=this.groupSizes[e],r=this.indexOfGroup(e),n=r+o;for(let a=r;a<n;a++)t+=this.tag.getRule(a)+jr;return t}},Ii=`style[${Je}][${ka}="${Mo}"]`,Bi=new RegExp(`^${Je}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`);var ha=e=>typeof ShadowRoot<"u"&&e instanceof ShadowRoot||"host"in e&&e.nodeType===11,_r=e=>{if(!e)return document;if(ha(e))return e;if("getRootNode"in e){let t=e.getRootNode();if(ha(t))return t}return document},Oi=(e,t,o)=>{let r=o.split(","),n;for(let a=0,s=r.length;a<s;a++)(n=r[a])&&e.registerName(t,n)},Li=(e,t)=>{var o;let r=((o=t.textContent)!==null&&o!==void 0?o:"").split(jr),n=[];for(let a=0,s=r.length;a<s;a++){let i=r[a].trim();if(!i)continue;let l=i.match(Bi);if(l){let c=0|parseInt(l[1],10),b=l[2];c!==0&&(pi(b,c),Oi(e,b,l[3]),e.getTag().insertRules(c,n)),n.length=0}else n.push(i)}},Dr=e=>{let t=_r(e.options.target),o=t.querySelectorAll(Ii);for(let r=0,n=o.length;r<n;r++){let a=o[r];a&&a.getAttribute(Je)!==wa&&(Li(e,a),a.parentNode&&a.parentNode.removeChild(a))}},Wt=!1;function Ni(){if(Wt!==!1)return Wt;if(typeof document<"u"){let e=document.head.querySelector('meta[property="csp-nonce"]');if(e)return Wt=e.nonce||e.getAttribute("content")||void 0;let t=document.head.querySelector('meta[name="sc-nonce"]');if(t)return Wt=t.getAttribute("content")||void 0}return Wt=typeof __webpack_nonce__<"u"?__webpack_nonce__:void 0}var Da=(e,t)=>{if(typeof document>"u")throw ot(20);let o=document.head,r=e||o,n=document.createElement("style"),a=(l=>{let c=Array.from(l.querySelectorAll(`style[${Je}]`));return c[c.length-1]})(r),s=a!==void 0?a.nextSibling:null;n.setAttribute(Je,wa),n.setAttribute(ka,Mo);let i=t||Ni();return i&&n.setAttribute("nonce",i),r.insertBefore(n,s),n},_i=class{constructor(e,t){this.element=Da(e,t),this.element.appendChild(document.createTextNode("")),this.sheet=(o=>{var r;if(o.sheet)return o.sheet;let n=(r=o.getRootNode().styleSheets)!==null&&r!==void 0?r:document.styleSheets;for(let a=0,s=n.length;a<s;a++){let i=n[a];if(i.ownerNode===o)return i}throw ot(17)})(this.element),this.length=0}insertRule(e,t){try{return this.sheet.insertRule(t,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){let t=this.sheet.cssRules[e];return t&&t.cssText?t.cssText:""}},Mi=class{constructor(e,t){this.element=Da(e,t),this.nodes=this.element.childNodes,this.length=0}insertRule(e,t){if(e<=this.length&&e>=0){let o=document.createTextNode(t);return this.element.insertBefore(o,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:""}},ba=Xt,Vi={isServer:!Xt,useCSSOMInjection:!li},No=class e{static registerId(t){return Io(t)}constructor(t=Ot,o={},r){this.options=Object.assign(Object.assign({},Vi),t),this.gs=o,this.keyframeIds=new Set,this.names=new Map(r),this.server=!!t.isServer,!this.server&&Xt&&ba&&(ba=!1,Dr(this)),Ta(this,()=>(n=>{let a=n.getTag(),{length:s}=a,i="";for(let l=0;l<s;l++){let c=di(l);if(c===void 0)continue;let b=n.names.get(c);if(b===void 0||!b.size)continue;let d=a.getGroup(l);if(d.length===0)continue;let h=Je+".g"+l+'[id="'+c+'"]',S="";for(let g of b)g.length>0&&(S+=g+",");i+=d+h+'{content:"'+S+'"}'+jr}return i})(this))}rehydrate(){!this.server&&Xt&&Dr(this)}reconstructWithOptions(t,o=!0){let r=new e(Object.assign(Object.assign({},this.options),t),this.gs,o&&this.names||void 0);return r.keyframeIds=new Set(this.keyframeIds),!this.server&&Xt&&t.target!==this.options.target&&_r(this.options.target)!==_r(t.target)&&Dr(r),r}allocateGSInstance(t){return this.gs[t]=(this.gs[t]||0)+1}getTag(){return this.tag||(this.tag=(t=(({useCSSOMInjection:o,target:r,nonce:n})=>o?new _i(r,n):new Mi(r,n))(this.options),new Pi(t)));var t}hasNameForId(t,o){var r,n;return(n=(r=this.names.get(t))===null||r===void 0?void 0:r.has(o))!==null&&n!==void 0&&n}registerName(t,o){Io(t),t.startsWith(ci)&&this.keyframeIds.add(t);let r=this.names.get(t);r?r.add(o):this.names.set(t,new Set([o]))}insertRules(t,o,r){this.registerName(t,o),this.getTag().insertRules(Io(t),r)}clearNames(t){this.names.has(t)&&this.names.get(t).clear()}clearRules(t){this.getTag().clearGroup(Io(t)),this.clearNames(t)}clearTag(){this.tag=void 0}},Pa=new WeakSet,ji=new Set("WebkitLineClamp animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth columnCount columns fillOpacity flex flexGrow flexShrink floodOpacity fontSizeAdjust fontWeight gridColumn gridColumnEnd gridColumnSpan gridColumnStart gridRow gridRowEnd gridRowSpan gridRowStart hyphenateLimitChars initialLetter lineHeight maskBorderOutset maskBorderSlice maskBorderWidth mathDepth opacity order orphans scale shapeImageThreshold stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth tabSize widows zIndex zoom".split(" "));function Ui(e,t){return t==null||typeof t=="boolean"||t===""?"":typeof t!="number"||t===0||ji.has(e)||e.startsWith("--")?String(t).trim():t+"px"}var gt=47;function ga(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let t="";for(let o=0;o<e.length;o++){let r=e.charCodeAt(o);t+=r>=65&&r<=90?"-"+String.fromCharCode(r+32):e[o]}return t.startsWith("ms-")?"-"+t:t}var Ia=Symbol.for("sc-keyframes");function Gi(e){return typeof e=="object"&&e!==null&&Ia in e}function Ba(e){return Zt(e)&&!(e.prototype&&e.prototype.isReactComponent)}var Oa=e=>e==null||e===!1||e==="",Hi=Symbol.for("react.client.reference");function ya(e){return e.$$typeof===Hi}function La(e,t){for(let o in e){let r=e[o];e.hasOwnProperty(o)&&!Oa(r)&&(Array.isArray(r)&&Pa.has(r)||Zt(r)?t.push(ga(o)+":",r,";"):Qt(r)?(t.push(o+" {"),La(r,t),t.push("}")):t.push(ga(o)+": "+Ui(o,r)+";"))}}function xt(e,t,o,r,n=[]){if(Oa(e))return n;if(typeof e=="string")return n.push(e),n;if(typeof e=="function"){if(ya(e))return n;if(Lr(e))return n.push(`.${e.styledComponentId}`),n;if(Ba(e)&&t){let a=e(t);return xt(a,t,o,r,n)}return n.push(e),n}if(Array.isArray(e)){for(let a=0;a<e.length;a++)xt(e[a],t,o,r,n);return n}if(typeof e=="object"){if(ya(e))return n;if(Lr(e))return n.push(`.${e.styledComponentId}`),n;if(Gi(e))return o?(e.inject(o,r),n.push(e.getName(r))):n.push(e),n;if(Qt(e))return e.toString!==Object.prototype.toString?(n.push(e.toString()),n):(La(e,n),n)}return n.push(e.toString()),n}var Ki=$a(Mo),Mr=class{constructor(t,o,r){this.rules=t,this.componentId=o,this.baseHash=yt(Ki,o),this.baseStyle=r,No.registerId(o)}generateAndInjectStyles(t,o,r){let n=this.baseStyle?this.baseStyle.generateAndInjectStyles(t,o,r):"";{let a="";for(let s=0;s<this.rules.length;s++){let i=this.rules[s];if(typeof i=="string")a+=i;else if(i)if(Ba(i)){let l=i(t);typeof l=="string"?a+=l:l!=null&&l!==!1&&(a+=ma(xt(l,t,o,r)))}else a+=ma(xt(i,t,o,r))}if(a){this.dynamicNameCache||(this.dynamicNameCache=new Map);let s=r.hash?r.hash+a:a,i=this.dynamicNameCache.get(s);if(!i){if(i=Sa(yt(yt(this.baseHash,r.hash),a)>>>0),this.dynamicNameCache.size>=200){let l=this.dynamicNameCache.keys().next().value;l!==void 0&&this.dynamicNameCache.delete(l)}this.dynamicNameCache.set(s,i)}if(!o.hasNameForId(this.componentId,i)){let l=r(a,"."+i,void 0,this.componentId);o.insertRules(this.componentId,i,l)}n=zt(n,i)}}return n}},Fi=/&/g;function Na(e,t){let o=0;for(;--t>=0&&e.charCodeAt(t)===92;)o++;return!(1&~o)}function Pr(e){let t=e.length,o="",r=0,n=0,a=0,s=!1,i=!1;for(let l=0;l<t;l++){let c=e.charCodeAt(l);if(a!==0||s||c!==gt||e.charCodeAt(l+1)!==42)if(s)c===42&&e.charCodeAt(l+1)===gt&&(s=!1,l++);else if(c!==34&&c!==39||Na(e,l)){if(a===0)if(c===123)n++;else if(c===125){if(n--,n<0){i=!0;let b=l+1;for(;b<t;){let d=e.charCodeAt(b);if(d===59||d===10)break;b++}b<t&&e.charCodeAt(b)===59&&b++,n=0,l=b-1,r=b;continue}n===0&&(o+=e.substring(r,l+1),r=l+1)}else c===59&&n===0&&(o+=e.substring(r,l+1),r=l+1)}else a===0?a=c:a===c&&(a=0);else s=!0,l++}return i||n!==0||a!==0?(r<t&&n===0&&a===0&&(o+=e.substring(r)),o):e}function _a(e,t){let o=t+" ",r=","+o;for(let n=0;n<e.length;n++){let a=e[n];if(a.type==="rule"){a.value=(o+a.value).replaceAll(",",r);let s=a.props,i=[];for(let l=0;l<s.length;l++)i[l]=o+s[l];a.props=i}Array.isArray(a.children)&&a.type!=="@keyframes"&&_a(a.children,t)}return e}function Ji({options:e=Ot,plugins:t=Ur}=Ot){let o,r,n,a=(h,S,g)=>g.startsWith(r)&&g.endsWith(r)&&g.replaceAll(r,"").length>0?`.${o}`:h,s=t.slice();s.push(h=>{h.type===tt&&h.value.includes("&")&&(n||(n=new RegExp(`\\${r}\\b`,"g")),h.props[0]=h.props[0].replace(Fi,r).replace(n,a))}),e.prefix&&s.push(da),s.push(ia);let i=[],l=la(s.concat(ca(h=>i.push(h)))),c=(h,S="",g="",w="&")=>{o=w,r=S,n=void 0;let m=(function(u){let R=u.indexOf("//")!==-1,x=u.indexOf("}")!==-1;if(!R&&!x)return u;if(!R)return Pr(u);let f=u.length,C="",D=0,I=0,q=0,ae=0,te=0,U=!1;for(;I<f;){let K=u.charCodeAt(I);if(K!==34&&K!==39||Na(u,I))if(q===0)if(K===gt&&I+1<f&&u.charCodeAt(I+1)===42){for(I+=2;I+1<f&&(u.charCodeAt(I)!==42||u.charCodeAt(I+1)!==gt);)I++;I+=2}else if(K!==40)if(K!==41)if(ae>0)I++;else if(K===42&&I+1<f&&u.charCodeAt(I+1)===gt)C+=u.substring(D,I),I+=2,D=I,U=!0;else if(K===gt&&I+1<f&&u.charCodeAt(I+1)===gt){for(C+=u.substring(D,I);I<f&&u.charCodeAt(I)!==10;)I++;D=I,U=!0}else K===123?te++:K===125&&te--,I++;else ae>0&&ae--,I++;else ae++,I++;else I++;else q===0?q=K:q===K&&(q=0),I++}return U?(D<f&&(C+=u.substring(D)),te===0?C:Pr(C)):te===0?u:Pr(u)})(h),$=sa(g||S?g+" "+S+" { "+m+" }":m);return e.namespace&&($=_a($,e.namespace)),i=[],Bt($,l),i},b=e,d=Br;for(let h=0;h<t.length;h++){if(!t[h].name)throw ot(15);d=yt(d,t[h].name)}return b?.namespace&&(d=yt(d,b.namespace)),b?.prefix&&(d=yt(d,"p")),c.hash=d!==Br?d.toString():"",c}var Wi=new No,zi=Ji();var Ma=Be.default.createContext({shouldForwardProp:void 0,styleSheet:Wi,stylis:zi,stylisPlugins:void 0}),Gd=Ma.Consumer;function Xi(){return Be.default.useContext(Ma)}var _o=Be.default.createContext(void 0),Hd=_o.Consumer;function Va(e){let t=Be.default.useContext(_o),o=Be.default.useMemo(()=>(function(r,n){if(!r)throw ot(14);if(Zt(r))return r(n);if(Array.isArray(r)||typeof r!="object")throw ot(8);return n?Object.assign(Object.assign({},n),r):r})(e.theme,t),[e.theme,t]);return e.children?Be.default.createElement(_o.Provider,{value:o},e.children):null}var Ir={};function Qi(e,t){let o=typeof e!="string"?"sc":Aa(e);Ir[o]=(Ir[o]||0)+1;let r=o+"-"+bi(Mo+o+Ir[o]);return t?t+"-"+r:r}function Zi(e,t,o){let r=Di(e),n=e,a=!Or(e),{attrs:s=Ur,componentId:i=Qi(t.displayName,t.parentComponentId),displayName:l=yi(e)}=t,c=t.displayName&&t.componentId?Aa(t.displayName)+"-"+t.componentId:t.componentId||i,b=r&&n.attrs?n.attrs.concat(s).filter(Boolean):s,{shouldForwardProp:d}=t;if(r&&n.shouldForwardProp){let w=n.shouldForwardProp;if(t.shouldForwardProp){let m=t.shouldForwardProp;d=($,u)=>w($,u)&&m($,u)}else d=w}let h=new Mr(o,c,r?n.componentStyle:void 0);function S(w,m){return(function($,u,R){let{attrs:x,componentStyle:f,defaultProps:C,foldedComponentIds:D,styledComponentId:I,target:q}=$,ae=Be.default.useContext(_o),te=Xi(),U=$.shouldForwardProp||te.shouldForwardProp,K=ui(u,ae,C)||Ot,[G,P]=(function(j,se,_){let B=Object.assign(Object.assign({},se),{className:void 0,theme:_}),X=null,J=j.length>1;for(let H=0;H<j.length;H++){let re=j[H],A=Zt(re)?re(J?Object.assign({},B):B):re;for(let L in A)L==="className"?B.className=zt(B.className,A[L]):L==="style"?B.style=Object.assign(Object.assign({},B.style),A[L]):A[L]===void 0?L in B&&(B[L]!==void 0&&(X||(X=[])).push(L),B[L]=void 0):B[L]=A[L]}return"className"in se&&typeof se.className=="string"&&(B.className=zt(B.className,se.className)),[B,X]})(x,u,K),oe=f.generateAndInjectStyles(G,te.styleSheet,te.stylis),F=G.as||q,M=Or(F),Q=(function(j,se,_,B,X,J){let H={};for(let re in j)re[0]==="$"||re==="as"||re==="theme"&&j.theme===_||(re==="forwardedAs"?j.forwardedAs!==void 0&&(H.as=j.forwardedAs):j[re]===void 0?re==="className"||X||J!==null&&J.indexOf(re)!==-1||B&&!B(re,se)||(H[re]=void 0):B&&!B(re,se)||(H[re]=j[re]));return H})(G,F,K,U,M,P),T=zt(D,I);return oe&&(T+=" "+oe),G.className&&(T+=" "+G.className),Q[M&&F.includes("-")?"class":"className"]=T,R&&(Q.ref=R),(0,Be.createElement)(F,Q)})(g,w,m)}S.displayName=l;let g=Be.default.forwardRef(S);return g.attrs=b,g.componentStyle=h,g.displayName=l,g.shouldForwardProp=d,g.foldedComponentIds=r?zt(n.foldedComponentIds,n.styledComponentId):"",g.styledComponentId=c,g.target=r?n.target:e,Object.defineProperty(g,"defaultProps",{get(){return this._foldedDefaultProps},set(w){this._foldedDefaultProps=r?(function(m,...$){for(let u of $)Nr(m,u,!0);return m})({},n.defaultProps,w):w}}),Ta(g,()=>`.${g.styledComponentId}`),a&&Ra(g,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),g}var qi=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function xa(e,t){let o=[e[0]];for(let r=0,n=t.length;r<n;r+=1)o.push(t[r],e[r+1]);return o}var va=e=>(Pa.add(e),e);function k(e,...t){if(Zt(e)||Qt(e))return va(xt(xa(Ur,[e,...t])));let o=e;return t.length===0&&o.length===1&&typeof o[0]=="string"?xt(o):va(xt(xa(o,t)))}function Vr(e,t,o=Ot){if(!t)throw ot(1,t);let r=(n,...a)=>e(t,o,k(n,...a));return r.attrs=n=>Vr(e,t,Object.assign(Object.assign({},o),{attrs:Array.prototype.concat(o.attrs,n).filter(Boolean)})),r.withConfig=n=>Vr(e,t,Object.assign(Object.assign({},o),n)),r}var ja=e=>Vr(Zi,e),p=ja;qi.forEach(e=>{p[e]=ja(e)});var Yi;Yi=Ia;var Kd=`__sc-${Je}__`;var Fd=`:not(style[${Je}])`,Jd=`style[${Je}]`;var oi=O(Ga());var Ha="trench95.";function Me(e,t){try{return JSON.parse(localStorage.getItem(Ha+e))??t}catch{return t}}function vt(e,t){try{localStorage.setItem(Ha+e,JSON.stringify(t))}catch{}}function Ka(){let e=Me("rosters",[]);return[0,1].map(t=>et(t,e[t])?ft(t):e[t])}function Fa(e,t){if(e.phase!=="over"||t===-1)return;let o=Me("history",[]);if(o.some(n=>n.key===e.key))return;let r={key:e.key,winner:e.winner,score:e.score,date:Date.now(),reason:e.reason,units:e.units.map(({id:n,side:a,nick:s,name:i,kills:l,out:c,blood:b})=>({id:n,side:a,nick:s,name:i,kills:l,out:c,blood:b,xp:l+ +!c})),log:e.log,sides:t==null?[0,1]:[t]};vt("history",[r,...o].slice(0,60))}function Gr(e,t){return e.filter(r=>r.sides.includes(t.side)).map(r=>r.units[t.id]).filter(r=>r.name===t.name&&r.nick===t.nick).reduce((r,n)=>({xp:r.xp+n.xp,falls:r.falls+Number(n.out),kills:r.kills+n.kills}),{xp:0,falls:0,kills:0})}function Ja(){let e=null,t=[ft(0),ft(1)],o=[null,null],r=0;return{join(n,a){if(n===-1){r++;return}o[n]=typeof a.name=="string"&&a.name.trim()?a.name.trim().slice(0,16):"Player "+(n+1),!e&&!et(n,a.roster)&&(t[n]=a.roster.map(({profile:s,gun:i,blade:l,armour:c,nick:b})=>({profile:s,gun:i,blade:l,armour:c,nick:typeof b=="string"?b.slice(0,16):""})))},leave(n){n===-1?r--:o[n]=null},update(n,a){if(!a||n!==0&&n!==1||!o.every(Boolean))return!1;if(a.type==="start"&&n===0&&(!e||e.phase==="over"))return e=ko(a.manual===!0,void 0,{map:a.map,rosters:t,demolish:a.demolish!==!1}),e.key=crypto.randomUUID(),!0;if(!e||a.type!=="action"||a.rev!==e.rev||a.key!==e.key)return!1;let s=Ao(e,n,a.cmd);return s===e?!1:(e=s,!0)},snapshot:()=>({type:"table",state:e,names:[...o],viewers:r})}}var Wa=e=>"slash-trench95-v1-"+e,rt={full:"Both seats are taken. You can still spectate.",missing:"Room not found. Check the code.",moved:"Your seat moved to another tab.",offline:"Could not connect to the room service.",lost:"The host left or the connection was lost."},qt="",tl=["localhost","127.0.0.1"].includes(location.hostname),Yt=qt||(tl?"ws://127.0.0.1:2567":""),Hr="trench95.session";function za(){let e=pr("trench");if(!e)return null;try{let t=sessionStorage.getItem(Hr);if(Yt&&t?.startsWith(e.code+":"))return{...e,server:!0,token:t}}catch{}return e}function Xa(e,t){let{host:o,viewer:r,name:n,roster:a,server:s}=e,i=o?kn():e.code,l=o?0:r?-1:1,c=!1,b,d,h=u=>{c||t({code:i,side:l,server:s,...u})};function S(){if(pr("trench")?.code===i){wn();try{sessionStorage.removeItem(Hr)}catch{}}}let g=u=>{c||(S(),h({error:u}))},w={viewer:r,name:n,roster:a};h({waiting:"Connecting\u2026"});async function m(){let u=await import("./cjs-B6Y5IRAZ.js"),{Client:R}=u.default||u,x=new R(Yt),f;function C(D){if(f=D,i=f.roomId,c)return f.leave();dr("trench",{code:i,name:n,viewer:r});try{sessionStorage.setItem(Hr,f.reconnectionToken)}catch{}d=I=>f.send("order",I),b=()=>f.leave(),f.onMessage("table",h),f.onLeave(async I=>{if(!c){if(I===1e3||I===4e3)return g(rt.lost);h({waiting:"Reconnecting\u2026"});for(let q=0;q<8&&!c;q++){if(await new Promise(ae=>setTimeout(ae,1e3+300*q)),c)return;try{return C(await(r?x.joinById(i,w):x.reconnect(f.reconnectionToken)))}catch{}}g(rt.lost)}}),f.send("order",{type:"sync"})}if(!c)if(e.token&&!r){for(let D=0;D<4;D++){if(c)return;try{return C(await x.reconnect(e.token))}catch{}await new Promise(I=>setTimeout(I,500))}g(rt.lost)}else C(await(o?x.create("trench",w):x.joinById(i,w)))}function $(){let u=o?new ur(Wa(i),fr):new ur(fr),R;if(b=()=>{R.close(),u.destroy()},o){let x=Ja();x.join(0,w);let f=()=>{let C={...x.snapshot(),viewers:R.tvs().length};h(C);for(let D of R.everyone())An(D,C)};R=Sn(u,{seats:1,shared:["Legion"],clean:()=>"Legion"},{seat:(C,D)=>x.join(1,D),empty:()=>x.leave(1),change:f,arrive(){},message(C){x.update(1,C)&&f()}}),d=C=>{x.update(0,C)&&f()},u.on("open",f),u.on("error",C=>{!u.open&&!u.disconnected&&g(C.type==="unavailable-id"?"Code in use. Try again.":rt.offline)}),u.on("close",()=>g(rt.offline))}else R=$n(u,Wa(i),{hello:()=>({...w,type:r?"watch":"join",cid:vn()}),again:()=>h({waiting:"Reconnecting\u2026"}),gone:x=>g(rt[x]||rt.lost),message(x){x.type==="table"&&(dr("trench",{code:i,name:n,viewer:r}),h({state:x.state,names:x.names,viewers:x.viewers}))}}),d=R.send}return s?m().catch(u=>g(u.code===4201?rt.full:"Cannot open that Colyseus room. Check the server and code.")):$(),{send:u=>d?.(u),close(){c=!0,S(),b?.()}}}var ue=O(N());var eo="4px 4px 10px 0 rgba(0, 0, 0, 0.35)",to="inset 2px 2px 3px rgba(0,0,0,0.2)",ye=()=>k`
  -webkit-text-fill-color: ${({theme:e})=>e.materialTextDisabled};
  color: ${({theme:e})=>e.materialTextDisabled};
  text-shadow: 1px 1px ${({theme:e})=>e.materialTextDisabledShadow};
  /* filter: grayscale(100%); */
`,ge=({background:e="material",color:t="materialText"}={})=>k`
  box-sizing: border-box;
  display: inline-block;
  background: ${({theme:o})=>o[e]};
  color: ${({theme:o})=>o[t]};
`,We=({mainColor:e="black",secondaryColor:t="transparent",pixelSize:o=2})=>k`
  background-image: ${[`linear-gradient(
      45deg,
      ${e} 25%,
      transparent 25%,
      transparent 75%,
      ${e} 75%
    )`,`linear-gradient(
      45deg,
      ${e} 25%,
      transparent 25%,
      transparent 75%,
      ${e} 75%
    )`].join(",")};
  background-color: ${t};
  background-size: ${`${o*2}px ${o*2}px`};
  background-position: 0 0, ${`${o}px ${o}px`};
`,Oe=()=>k`
  position: relative;
  box-sizing: border-box;
  display: inline-block;
  color: ${({theme:e})=>e.materialText};
  background: ${({$disabled:e,theme:t})=>e?t.flatLight:t.canvas};
  border: 2px solid ${({theme:e})=>e.canvas};
  outline: 2px solid ${({theme:e})=>e.flatDark};
  outline-offset: -4px;
`,Lt={button:{topLeftOuter:"borderLightest",topLeftInner:"borderLight",bottomRightInner:"borderDark",bottomRightOuter:"borderDarkest"},buttonPressed:{topLeftOuter:"borderDarkest",topLeftInner:"borderDark",bottomRightInner:"borderLight",bottomRightOuter:"borderLightest"},buttonThin:{topLeftOuter:"borderLightest",topLeftInner:null,bottomRightInner:null,bottomRightOuter:"borderDark"},buttonThinPressed:{topLeftOuter:"borderDark",topLeftInner:null,bottomRightInner:null,bottomRightOuter:"borderLightest"},field:{topLeftOuter:"borderDark",topLeftInner:"borderDarkest",bottomRightInner:"borderLight",bottomRightOuter:"borderLightest"},grouping:{topLeftOuter:"borderDark",topLeftInner:"borderLightest",bottomRightInner:"borderDark",bottomRightOuter:"borderLightest"},status:{topLeftOuter:"borderDark",topLeftInner:null,bottomRightInner:null,bottomRightOuter:"borderLightest"},window:{topLeftOuter:"borderLight",topLeftInner:"borderLightest",bottomRightInner:"borderDark",bottomRightOuter:"borderDarkest"}},ol=({theme:e,topLeftInner:t,bottomRightInner:o,hasShadow:r=!1,hasInsetShadow:n=!1})=>[r?eo:!1,n?to:!1,t!==null?`inset 1px 1px 0px 1px ${e[t]}`:!1,o!==null?`inset -1px -1px 0 1px ${e[o]}`:!1].filter(Boolean).join(", "),ee=({invert:e=!1,style:t="button"}={})=>{let o={topLeftOuter:e?"bottomRightOuter":"topLeftOuter",topLeftInner:e?"bottomRightInner":"topLeftInner",bottomRightInner:e?"topLeftInner":"bottomRightInner",bottomRightOuter:e?"topLeftOuter":"bottomRightOuter"};return k`
    border-style: solid;
    border-width: 2px;
    border-left-color: ${({theme:r})=>r[Lt[t][o.topLeftOuter]]};
    border-top-color: ${({theme:r})=>r[Lt[t][o.topLeftOuter]]};
    border-right-color: ${({theme:r})=>r[Lt[t][o.bottomRightOuter]]};
    border-bottom-color: ${({theme:r})=>r[Lt[t][o.bottomRightOuter]]};
    box-shadow: ${({theme:r,shadow:n})=>ol({theme:r,topLeftInner:Lt[t][o.topLeftInner],bottomRightInner:Lt[t][o.bottomRightInner],hasShadow:n})};
  `},Ve=()=>k`
  outline: 2px dotted ${({theme:e})=>e.materialText};
`,rl=e=>Buffer.from(e).toString("base64"),nl=typeof btoa<"u"?btoa:rl,Vo=(e,t=0)=>{let o=`<svg height="26" width="26" viewBox="0 0 26 26" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
    <g transform="rotate(${t} 13 13)">
      <polygon fill="${e}" points="6,10 20,10 13,17"/>
    </g>
  </svg>`;return`url(data:image/svg+xml;base64,${nl(o)})`},wt=(e="default")=>k`
  ::-webkit-scrollbar {
    width: 26px;
    height: 26px;
  }
  ::-webkit-scrollbar-track {
    ${({theme:t})=>We({mainColor:e==="flat"?t.flatLight:t.material,secondaryColor:e==="flat"?t.canvas:t.borderLightest})}
  }
  ::-webkit-scrollbar-thumb {
    ${ge()}
    ${e==="flat"?Oe():ee({style:"window"})}
      outline-offset: -2px;
  }

  ::-webkit-scrollbar-corner {
    background-color: ${({theme:t})=>t.material};
  }
  ::-webkit-scrollbar-button {
    ${ge()}
    ${e==="flat"?Oe():ee({style:"window"})}
      display: block;
    outline-offset: -2px;
    height: 26px;
    width: 26px;
    background-repeat: no-repeat;
    background-size: 100%;
    background-position: 0 0;
  }
  ::-webkit-scrollbar-button:active,
  ::-webkit-scrollbar-button:active {
    background-position: 0 1px;
    ${e==="default"?ee({style:"window",invert:!0}):""}
  }

  ::-webkit-scrollbar-button:horizontal:increment:start,
  ::-webkit-scrollbar-button:horizontal:decrement:end,
  ::-webkit-scrollbar-button:vertical:increment:start,
  ::-webkit-scrollbar-button:vertical:decrement:end {
    display: none;
  }

  ::-webkit-scrollbar-button:horizontal:decrement {
    background-image: ${({theme:t})=>Vo(t.materialText,90)};
  }

  ::-webkit-scrollbar-button:horizontal:increment {
    background-image: ${({theme:t})=>Vo(t.materialText,270)};
  }

  ::-webkit-scrollbar-button:vertical:decrement {
    background-image: ${({theme:t})=>Vo(t.materialText,180)};
  }

  ::-webkit-scrollbar-button:vertical:increment {
    background-image: ${({theme:t})=>Vo(t.materialText,0)};
  }
`;var jo=O(N(),1);var al=p.a`
  color: ${({theme:e})=>e.anchor};
  font-size: inherit;
  text-decoration: ${({underline:e})=>e?"underline":"none"};
  &:visited {
    color: ${({theme:e})=>e.anchorVisited};
  }
`,Qa=(0,jo.forwardRef)(({children:e,underline:t=!0,...o},r)=>jo.default.createElement(al,{ref:r,underline:t,...o},e));Qa.displayName="Anchor";var Uo=O(N(),1);var sl=p.header`
  ${ee()};
  ${ge()};

  position: ${e=>{var t;return(t=e.position)!==null&&t!==void 0?t:e.fixed?"fixed":"absolute"}};
  top: 0;
  right: 0;
  left: auto;
  display: flex;
  flex-direction: column;
  width: 100%;
`,Za=(0,Uo.forwardRef)(({children:e,fixed:t=!0,position:o="fixed",...r},n)=>Uo.default.createElement(sl,{fixed:t,position:t!==!1?o:void 0,ref:n,...r},e));Za.displayName="AppBar";var oo=O(N(),1);var Re=()=>{};function je(e,t,o){return o!==null&&e>o?o:t!==null&&e<t?t:e}function il(e){if(Math.abs(e)<1){let o=e.toExponential().split("e-"),r=o[0].split(".")[1];return(r?r.length:0)+parseInt(o[1],10)}let t=e.toString().split(".")[1];return t?t.length:0}function Kr(e,t,o){let r=Math.round((e-o)/t)*t+o;return Number(r.toFixed(il(t)))}function Te(e){return typeof e=="number"?`${e}px`:e}var ll=p.div`
  display: inline-block;
  box-sizing: border-box;
  object-fit: contain;
  ${({size:e})=>`
    height: ${e};
    width: ${e};
    `}
  border-radius: ${({square:e})=>e?0:"50%"};
  overflow: hidden;
  ${({noBorder:e,theme:t})=>!e&&`
    border-top: 2px solid ${t.borderDark};
    border-left: 2px solid ${t.borderDark};
    border-bottom: 2px solid ${t.borderLightest};
    border-right: 2px solid ${t.borderLightest};
    background: ${t.material};
  `}
  ${({src:e})=>!e&&`
    display: flex;
    align-items: center;
    justify-content: space-around;
    font-weight: bold;
    font-size: 1rem;
  `}
`,cl=p.img`
  display: block;
  object-fit: contain;
  width: 100%;
  height: 100%;
`,qa=(0,oo.forwardRef)(({alt:e="",children:t,noBorder:o=!1,size:r=35,square:n=!1,src:a,...s},i)=>oo.default.createElement(ll,{noBorder:o,ref:i,size:Te(r),square:n,src:a,...s},a?oo.default.createElement(cl,{src:a,alt:e}):t));qa.displayName="Avatar";var Go=O(N(),1);var ie={sm:"28px",md:"36px",lg:"44px"};var dl=k`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: ${({size:e="md"})=>ie[e]};
  width: ${({fullWidth:e,size:t="md",square:o})=>e?"100%":o?ie[t]:"auto"};
  padding: ${({square:e})=>e?0:"0 10px"};
  font-size: 1rem;
  user-select: none;
  &:active {
    padding-top: ${({disabled:e})=>!e&&"2px"};
  }
  padding-top: ${({active:e,disabled:t})=>e&&!t&&"2px"};
  &:after {
    content: '';
    position: absolute;
    display: block;
    top: 0;
    left: 0;
    height: 100%;
    width: 100%;
  }
  &:not(:disabled) {
    cursor: pointer;
  }
  font-family: inherit;
`,nt=p.button`
  ${({active:e,disabled:t,primary:o,theme:r,variant:n})=>n==="flat"?k`
          ${Oe()}
          ${o?`
          border: 2px solid ${r.checkmark};
            outline: 2px solid ${r.flatDark};
            outline-offset: -4px;
          `:`
          border: 2px solid ${r.flatDark};
            outline: 2px solid transparent;
            outline-offset: -4px;
          `}
          &:focus:after, &:active:after {
            ${!e&&!t&&Ve}
            outline-offset: -4px;
          }
        `:n==="menu"||n==="thin"?k`
          ${ge()};
          border: 2px solid transparent;
          &:hover,
          &:focus {
            ${!t&&!e&&ee({style:"buttonThin"})}
          }
          &:active {
            ${!t&&ee({style:"buttonThinPressed"})}
          }
          ${e&&ee({style:"buttonThinPressed"})}
          ${t&&ye()}
        `:k`
          ${ge()};
          border: none;
          ${t&&ye()}
          ${e?We({mainColor:r.material,secondaryColor:r.borderLightest}):""}
          &:before {
            box-sizing: border-box;
            content: '';
            position: absolute;
            ${o?k`
                  left: 2px;
                  top: 2px;
                  width: calc(100% - 4px);
                  height: calc(100% - 4px);
                  outline: 2px solid ${r.borderDarkest};
                `:k`
                  left: 0;
                  top: 0;
                  width: 100%;
                  height: 100%;
                `}

            ${e?ee({style:n==="raised"?"window":"button",invert:!0}):ee({style:n==="raised"?"window":"button",invert:!1})}
          }
          &:active:before {
            ${!t&&ee({style:n==="raised"?"window":"button",invert:!0})}
          }
          &:focus:after,
          &:active:after {
            ${!e&&!t&&Ve}
            outline-offset: -8px;
          }
          &:active:focus:after,
          &:active:after {
            top: ${e?"0":"1px"};
          }
        `}
  ${dl}
`,kt=(0,Go.forwardRef)(({onClick:e,disabled:t=!1,children:o,type:r="button",fullWidth:n=!1,size:a="md",square:s=!1,active:i=!1,onTouchStart:l=Re,primary:c=!1,variant:b="default",...d},h)=>Go.default.createElement(nt,{active:i,disabled:t,$disabled:t,fullWidth:n,onClick:t?void 0:e,onTouchStart:l,primary:c,ref:h,size:a,square:s,type:r,variant:b,...d},o));kt.displayName="Button";var Ue=O(N(),1);var Ho=O(N(),1);function $e({defaultValue:e,onChange:t,onChangePropName:o="onChange",readOnly:r,value:n,valuePropName:a="value"}){let s=n!==void 0,[i,l]=(0,Ho.useState)(e),c=(0,Ho.useCallback)(b=>{s||l(b)},[s]);if(s&&typeof t!="function"&&!r){let b=`Warning: You provided a \`${a}\` prop to a component without an \`${o}\` handler.${a==="value"?`This will render a read-only field. If the field should be mutable use \`defaultValue\`. Otherwise, set either \`${o}\` or \`readOnly\`.`:`This breaks the component state. You must provide an \`${o}\` function that updates \`${a}\`.`}`;console.warn(b)}return[s?n:i,c]}var Ko=O(N(),1);var At=p.li`
  box-sizing: border-box;

  display: flex;
  align-items: center;
  position: relative;
  height: ${e=>ie[e.size]};
  width: ${e=>e.square?ie[e.size]:"auto"};
  padding: 0 8px;
  font-size: 1rem;
  white-space: nowrap;
  justify-content: ${e=>e.square?"space-around":"space-between"};
  text-align: center;
  line-height: ${e=>ie[e.size]};
  color: ${({theme:e})=>e.materialText};
  pointer-events: ${({$disabled:e})=>e?"none":"auto"};
  font-weight: ${({primary:e})=>e?"bold":"normal"};
  &:hover {
    ${({theme:e,$disabled:t})=>!t&&`
        color: ${e.materialTextInvert};
        background: ${e.hoverBackground};
      `}

    cursor: default;
  }
  ${e=>e.$disabled&&ye()}
`,Fo=(0,Ko.forwardRef)(({size:e="lg",disabled:t,square:o,children:r,onClick:n,primary:a,...s},i)=>Ko.default.createElement(At,{$disabled:t,size:e,square:o,onClick:t?void 0:n,primary:a,role:"menuitem",ref:i,"aria-disabled":t,...s},r));Fo.displayName="MenuListItem";var Fr=p.ul.attrs(()=>({role:"menu"}))`
  box-sizing: border-box;
  width: ${e=>e.fullWidth?"100%":"auto"};
  padding: 4px;
  ${ee({style:"window"})}
  ${ge()}
  ${e=>e.inline&&`
    display: inline-flex;
    align-items: center;
  `}
  list-style: none;
  position: relative;
`;Fr.displayName="MenuList";var Le=20,Nt=p.input`
  position: absolute;
  left: 0;
  margin: 0;
  width: ${Le}px;
  height: ${Le}px;
  opacity: 0;
  z-index: -1;
`,_t=p.label`
  display: inline-flex;
  align-items: center;
  position: relative;
  margin: 8px 0;
  cursor: ${({$disabled:e})=>e?"auto":"pointer"};
  user-select: none;
  font-size: 1rem;
  color: ${({theme:e})=>e.materialText};
  ${e=>e.$disabled&&ye()}

  ${At} & {
    margin: 0;
    height: 100%;
  }
  ${At}:hover & {
    ${({$disabled:e,theme:t})=>!e&&k`
        color: ${t.materialTextInvert};
      `};
  }
`,Mt=p.span`
  display: inline-block;
  line-height: 1;
  padding: 2px;
  ${Nt}:focus ~ & {
    ${Ve}
  }
  ${Nt}:not(:disabled) ~ &:active {
    ${Ve}
  }
`;var ro=O(N(),1);var xe=p.div`
  position: relative;
  box-sizing: border-box;
  padding: 2px;
  font-size: 1rem;
  border-style: solid;
  border-width: 2px;
  border-left-color: ${({theme:e})=>e.borderDark};
  border-top-color: ${({theme:e})=>e.borderDark};
  border-right-color: ${({theme:e})=>e.borderLightest};
  border-bottom-color: ${({theme:e})=>e.borderLightest};
  line-height: 1.5;
  &:before {
    position: absolute;
    left: 0;
    top: 0;
    content: '';
    width: calc(100% - 4px);
    height: calc(100% - 4px);

    border-style: solid;
    border-width: 2px;
    border-left-color: ${({theme:e})=>e.borderDarkest};
    border-top-color: ${({theme:e})=>e.borderDarkest};
    border-right-color: ${({theme:e})=>e.borderLight};
    border-bottom-color: ${({theme:e})=>e.borderLight};

    pointer-events: none;
    ${e=>e.shadow&&`box-shadow:${to};`}
  }
`,pl=p.div`
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  padding: 4px;
  overflow: auto;
  ${wt()}
`,no=(0,ro.forwardRef)(({children:e,shadow:t=!0,...o},r)=>ro.default.createElement(xe,{ref:r,shadow:t,...o},ro.default.createElement(pl,null,e)));no.displayName="ScrollView";var Ya=k`
  width: ${Le}px;
  height: ${Le}px;
  display: flex;
  align-items: center;
  justify-content: space-around;
  margin-right: 0.5rem;
`,ul=p(xe)`
  ${Ya}
  width: ${Le}px;
  height: ${Le}px;
  background: ${({$disabled:e,theme:t})=>e?t.material:t.canvas};
  &:before {
    box-shadow: none;
  }
`,fl=p.div`
  position: relative;
  box-sizing: border-box;
  display: inline-block;
  background: ${({$disabled:e,theme:t})=>e?t.flatLight:t.canvas};
  ${Ya}
  width: ${Le-4}px;
  height: ${Le-4}px;
  outline: none;
  border: 2px solid ${({theme:e})=>e.flatDark};
  background: ${({$disabled:e,theme:t})=>e?t.flatLight:t.canvas};
`,ml=p.span.attrs(()=>({"data-testid":"checkmarkIcon"}))`
  display: inline-block;
  position: relative;
  width: 100%;
  height: 100%;
  &:after {
    content: '';
    display: block;
    position: absolute;
    left: 50%;
    top: calc(50% - 1px);
    width: 3px;
    height: 7px;

    border: solid
      ${({$disabled:e,theme:t})=>e?t.checkmarkDisabled:t.checkmark};
    border-width: 0 3px 3px 0;
    transform: translate(-50%, -50%) rotate(45deg);

    border-color: ${e=>e.$disabled?e.theme.checkmarkDisabled:e.theme.checkmark};
  }
`,hl=p.span.attrs(()=>({"data-testid":"indeterminateIcon"}))`
  display: inline-block;
  position: relative;

  width: 100%;
  height: 100%;

  &:after {
    content: '';
    display: block;

    width: 100%;
    height: 100%;

    ${({$disabled:e,theme:t})=>We({mainColor:e?t.checkmarkDisabled:t.checkmark})}
    background-position: 0px 0px, 2px 2px;
  }
`,bl={flat:fl,default:ul},es=(0,Ue.forwardRef)(({checked:e,className:t="",defaultChecked:o=!1,disabled:r=!1,indeterminate:n=!1,label:a="",onChange:s=Re,style:i={},value:l,variant:c="default",...b},d)=>{var h;let[S,g]=$e({defaultValue:o,onChange:s,readOnly:(h=b.readOnly)!==null&&h!==void 0?h:r,value:e}),w=(0,Ue.useCallback)(u=>{let R=u.target.checked;g(R),s(u)},[s,g]),m=bl[c],$=null;return n?$=hl:S&&($=ml),Ue.default.createElement(_t,{$disabled:r,className:t,style:i},Ue.default.createElement(Nt,{disabled:r,onChange:r?void 0:w,readOnly:r,type:"checkbox",value:l,checked:S,"data-indeterminate":n,ref:d,...b}),Ue.default.createElement(m,{$disabled:r,role:"presentation"},$&&Ue.default.createElement($,{$disabled:r,variant:c})),a&&Ue.default.createElement(Mt,null,a))});es.displayName="Checkbox";var at=O(N(),1);var ao=p.div`
  ${({orientation:e,theme:t,size:o="100%"})=>e==="vertical"?`
    height: ${Te(o)};
    border-left: 2px solid ${t.borderDark};
    border-right: 2px solid ${t.borderLightest};
    margin: 0;
    `:`
    width: ${Te(o)};
    border-bottom: 2px solid ${t.borderLightest};
    border-top: 2px solid ${t.borderDark};
    margin: 0;
    `}
`;ao.displayName="Separator";var gl=p(nt)`
  padding-left: 8px;
`,yl=p(ao)`
  height: 21px;
  position: relative;
  top: 0;
`,Jr=p.input`
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  position: absolute;
  left: 0;
  top: 0;
  opacity: 0;
  z-index: 1;
  cursor: pointer;
  &:disabled {
    cursor: default;
  }
`,xl=p.div`
  box-sizing: border-box;
  height: 19px;
  display: inline-block;
  width: 35px;
  margin-right: 5px;

  background: ${({color:e})=>e};

  ${({$disabled:e})=>e?k`
          border: 2px solid ${({theme:t})=>t.materialTextDisabled};
          filter: drop-shadow(
            1px 1px 0px ${({theme:t})=>t.materialTextDisabledShadow}
          );
        `:k`
          border: 2px solid ${({theme:t})=>t.materialText};
        `}
  ${Jr}:focus:not(:active) + &:after {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    ${Ve}
    outline-offset: -8px;
  }
`,vl=p.span`
  width: 0px;
  height: 0px;
  border-left: 6px solid transparent;
  border-right: 6px solid transparent;
  display: inline-block;
  margin-left: 6px;

  ${({$disabled:e})=>e?k`
          border-top: 6px solid ${({theme:t})=>t.materialTextDisabled};
          filter: drop-shadow(
            1px 1px 0px ${({theme:t})=>t.materialTextDisabledShadow}
          );
        `:k`
          border-top: 6px solid ${({theme:t})=>t.materialText};
        `}
  &:after {
    content: '';
    box-sizing: border-box;
    position: absolute;
    top: ${({variant:e})=>e==="flat"?"6px":"8px"};
    right: 8px;
    width: 16px;
    height: 19px;
  }
`,ts=(0,at.forwardRef)(({value:e,defaultValue:t,onChange:o=Re,disabled:r=!1,variant:n="default",...a},s)=>{var i;let[l,c]=$e({defaultValue:t,onChange:o,readOnly:(i=a.readOnly)!==null&&i!==void 0?i:r,value:e}),b=d=>{let h=d.target.value;c(h),o(d)};return at.default.createElement(gl,{disabled:r,as:"div",variant:n,size:"md"},at.default.createElement(Jr,{onChange:b,readOnly:r,disabled:r,value:l??"#008080",type:"color",ref:s,...a}),at.default.createElement(xl,{$disabled:r,color:l??"#008080",role:"presentation"}),n==="default"&&at.default.createElement(yl,{orientation:"vertical"}),at.default.createElement(vl,{$disabled:r,variant:n}))});ts.displayName="ColorInput";var St=O(N(),1);var Wr=O(N(),1);var wl=p.div`
  position: relative;
  --react95-digit-primary-color: #ff0102;
  --react95-digit-secondary-color: #740201;
  --react95-digit-bg-color: #000000;

  ${({pixelSize:e})=>k`
    width: ${11*e}px;
    height: ${21*e}px;
    margin: ${e}px;

    span,
    span:before,
    span:after {
      box-sizing: border-box;
      display: inline-block;
      position: absolute;
    }
    span.active,
    span.active:before,
    span.active:after {
      background: var(--react95-digit-primary-color);
    }
    span:not(.active),
    span:not(.active):before,
    span:not(.active):after {
      ${We({mainColor:"var(--react95-digit-bg-color)",secondaryColor:"var(--react95-digit-secondary-color)",pixelSize:e})}
    }

    span.horizontal,
    span.horizontal:before,
    span.horizontal:after {
      height: ${e}px;
      border-left: ${e}px solid var(--react95-digit-bg-color);
      border-right: ${e}px solid var(--react95-digit-bg-color);
    }
    span.horizontal.active,
    span.horizontal.active:before,
    span.horizontal.active:after {
      height: ${e}px;
      border-left: ${e}px solid var(--react95-digit-primary-color);
      border-right: ${e}px solid var(--react95-digit-primary-color);
    }
    span.horizontal {
      left: ${e}px;
      width: ${9*e}px;
    }
    span.horizontal:before {
      content: '';
      width: 100%;
      top: ${e}px;
      left: ${0}px;
    }
    span.horizontal:after {
      content: '';
      width: calc(100% - ${e*2}px);
      top: ${2*e}px;
      left: ${e}px;
    }
    span.horizontal.top {
      top: 0;
    }
    span.horizontal.bottom {
      bottom: 0;
      transform: rotateX(180deg);
    }

    span.center,
    span.center:before,
    span.center:after {
      height: ${e}px;
      border-left: ${e}px solid var(--react95-digit-bg-color);
      border-right: ${e}px solid var(--react95-digit-bg-color);
    }
    span.center.active,
    span.center.active:before,
    span.center.active:after {
      border-left: ${e}px solid var(--react95-digit-primary-color);
      border-right: ${e}px solid var(--react95-digit-primary-color);
    }
    span.center {
      top: 50%;
      transform: translateY(-50%);
      left: ${e}px;
      width: ${9*e}px;
    }
    span.center:before,
    span.center:after {
      content: '';
      width: 100%;
    }
    span.center:before {
      top: ${e}px;
    }
    span.center:after {
      bottom: ${e}px;
    }

    span.vertical,
    span.vertical:before,
    span.vertical:after {
      width: ${e}px;
      border-top: ${e}px solid var(--react95-digit-bg-color);
      border-bottom: ${e}px solid var(--react95-digit-bg-color);
    }
    span.vertical {
      height: ${11*e}px;
    }
    span.vertical.left {
      left: 0;
    }
    span.vertical.right {
      right: 0;
      transform: rotateY(180deg);
    }
    span.vertical.top {
      top: 0px;
    }
    span.vertical.bottom {
      bottom: 0px;
    }
    span.vertical:before {
      content: '';
      height: 100%;
      top: ${0}px;
      left: ${e}px;
    }
    span.vertical:after {
      content: '';
      height: calc(100% - ${e*2}px);
      top: ${e}px;
      left: ${e*2}px;
    }
  `}
`,os=["horizontal top","center","horizontal bottom","vertical top left","vertical top right","vertical bottom left","vertical bottom right"],kl=[[1,0,1,1,1,1,1],[0,0,0,0,1,0,1],[1,1,1,0,1,1,0],[1,1,1,0,1,0,1],[0,1,0,1,1,0,1],[1,1,1,1,0,0,1],[1,1,1,1,0,1,1],[1,0,0,0,1,0,1],[1,1,1,1,1,1,1],[1,1,1,1,1,0,1]];function rs({digit:e=0,pixelSize:t=2,...o}){let r=kl[Number(e)].map((n,a)=>n?`${os[a]} active`:os[a]);return Wr.default.createElement(wl,{pixelSize:t,...o},r.map((n,a)=>Wr.default.createElement("span",{className:n,key:a})))}var Al=p.div`
  ${ee({style:"status"})}
  display: inline-flex;
  background: #000000;
`,Sl={sm:1,md:2,lg:3,xl:4},ns=(0,St.forwardRef)(({value:e=0,minLength:t=3,size:o="md",...r},n)=>{let a=(0,St.useMemo)(()=>e.toString().padStart(t,"0").split(""),[t,e]);return St.default.createElement(Al,{ref:n,...r},a.map((s,i)=>St.default.createElement(rs,{digit:s,pixelSize:Sl[o],key:i})))});ns.displayName="Counter";var z=O(N(),1);var Se=O(N(),1);var st=O(N(),1);var as=k`
  display: flex;
  align-items: center;
  width: ${({fullWidth:e})=>e?"100%":"auto"};
  min-height: ${ie.md};
`,$l=p(xe).attrs({"data-testid":"variant-default"})`
  ${as}
  background: ${({$disabled:e,theme:t})=>e?t.material:t.canvas};
`,El=p.div.attrs({"data-testid":"variant-flat"})`
  ${Oe()}
  ${as}
  position: relative;
`,ss=k`
  display: block;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  outline: none;
  border: none;
  background: none;
  font-size: 1rem;
  min-height: 27px;
  font-family: inherit;
  color: ${({theme:e})=>e.canvasText};
  ${({disabled:e,variant:t})=>t!=="flat"&&e&&ye()}
`,Cl=p.input`
  ${ss}
  padding: 0 8px;
`,Rl=p.textarea`
  ${ss}
  padding: 8px;
  resize: none;
  ${({variant:e})=>wt(e)}
`,so=(0,st.forwardRef)(({className:e,disabled:t=!1,fullWidth:o,onChange:r=Re,shadow:n=!0,style:a,variant:s="default",...i},l)=>{let c=s==="flat"?El:$l,b=(0,st.useMemo)(()=>{var d;return i.multiline?st.default.createElement(Rl,{disabled:t,onChange:t?void 0:r,readOnly:t,ref:l,variant:s,...i}):st.default.createElement(Cl,{disabled:t,onChange:t?void 0:r,readOnly:t,ref:l,type:(d=i.type)!==null&&d!==void 0?d:"text",variant:s,...i})},[t,r,i,l,s]);return st.default.createElement(c,{className:e,fullWidth:o,$disabled:t,shadow:n,style:a},b)});so.displayName="TextInput";var Tl=p.div`
  display: inline-flex;
  align-items: center;
`,zr=p(kt)`
  width: 30px;
  padding: 0;
  flex-shrink: 0;

  ${({variant:e})=>e==="flat"?k`
          height: calc(50% - 1px);
        `:k`
          height: 50%;
        `}
`,Dl=p.div`
  display: flex;
  flex-direction: column;
  flex-wrap: nowrap;
  justify-content: space-between;

  ${({variant:e})=>e==="flat"?k`
          height: calc(${ie.md} - 4px);
        `:k`
          height: ${ie.md};
          margin-left: 2px;
        `}
`,is=p.span`
  width: 0px;
  height: 0px;
  display: inline-block;
  ${({invert:e})=>e?k`
          border-left: 4px solid transparent;
          border-right: 4px solid transparent;
          border-bottom: 4px solid ${({theme:t})=>t.materialText};
        `:k`
          border-left: 4px solid transparent;
          border-right: 4px solid transparent;
          border-top: 4px solid ${({theme:t})=>t.materialText};
        `}
  ${zr}:disabled & {
    filter: drop-shadow(
      1px 1px 0px ${({theme:e})=>e.materialTextDisabledShadow}
    );
    ${({invert:e})=>e?k`
            border-bottom-color: ${({theme:t})=>t.materialTextDisabled};
          `:k`
            border-top-color: ${({theme:t})=>t.materialTextDisabled};
          `}
  }
`,io=(0,Se.forwardRef)(({className:e,defaultValue:t,disabled:o=!1,max:r,min:n,onChange:a,readOnly:s,step:i=1,style:l,value:c,variant:b="default",width:d,...h},S)=>{let[g,w]=$e({defaultValue:t,onChange:a,readOnly:s,value:c}),m=(0,Se.useCallback)(C=>{let D=parseFloat(C.target.value);w(D)},[w]),$=(0,Se.useCallback)(C=>{let D=je(parseFloat(((g??0)+C).toFixed(2)),n??null,r??null);w(D),a?.(D)},[r,n,a,w,g]),u=(0,Se.useCallback)(()=>{g!==void 0&&a?.(g)},[a,g]),R=(0,Se.useCallback)(()=>{$(i)},[$,i]),x=(0,Se.useCallback)(()=>{$(-i)},[$,i]),f=b==="flat"?"flat":"raised";return Se.default.createElement(Tl,{className:e,style:{...l,width:d!==void 0?Te(d):"auto"},...h},Se.default.createElement(so,{value:g,variant:b,onChange:m,disabled:o,type:"number",readOnly:s,ref:S,fullWidth:!0,onBlur:u}),Se.default.createElement(Dl,{variant:b},Se.default.createElement(zr,{"data-testid":"increment",variant:f,disabled:o||s,onClick:R},Se.default.createElement(is,{invert:!0})),Se.default.createElement(zr,{"data-testid":"decrement",variant:f,disabled:o||s,onClick:x},Se.default.createElement(is,null))))});io.displayName="NumberInput";var pe=O(N(),1);var ls=O(N(),1);function Pl(){let e="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",t="";for(let o=0;o<10;o+=1)t+=e[Math.floor(Math.random()*e.length)];return t}var Xr=e=>(0,ls.useMemo)(()=>e??Pl(),[e]);var cs=k`
  box-sizing: border-box;
  padding-left: 4px;
  overflow: hidden;
  white-space: nowrap;
  user-select: none;
  line-height: 100%;
`,ds=k`
  background: ${({theme:e})=>e.hoverBackground};
  color: ${({theme:e})=>e.canvasTextInvert};
`,lo=p.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
  width: 100%;
  &:focus {
    outline: none;
  }
`,ps=p.div`
  ${cs}
  padding-right: 8px;
  align-items: center;
  display: flex;
  height: calc(100% - 4px);
  width: calc(100% - 4px);
  margin: 0 2px;
  border: 2px solid transparent;
  ${lo}:focus & {
    ${ds}
    border: 2px dotted ${({theme:e})=>e.focusSecondary};
  }
`,us=k`
  height: ${ie.md};
  display: inline-block;
  color: ${({$disabled:e=!1,theme:t})=>e?ye():t.canvasText};
  font-size: 1rem;
  cursor: ${({$disabled:e})=>e?"default":"pointer"};
`,fs=p(xe)`
  ${us}
  background: ${({$disabled:e=!1,theme:t})=>e?t.material:t.canvas};
  &:focus {
    outline: 0;
  }
`,ms=p.div`
  ${Oe()}
  ${us}
  background: ${({$disabled:e=!1,theme:t})=>e?t.flatLight:t.canvas};
`,hs=p.select`
  -moz-appearance: none;
  -webkit-appearance: none;
  display: block;
  width: 100%;
  height: 100%;
  color: inherit;
  font-size: 1rem;
  border: 0;
  margin: 0;
  background: none;
  -webkit-tap-highlight-color: transparent;
  border-radius: 0;
  padding-right: 30px;
  ${cs}
  cursor: pointer;
  &:disabled {
    ${ye()};
    background: ${({theme:e})=>e.material};
    cursor: default;
  }
`,Qr=p(nt).attrs(()=>({"aria-hidden":"true"}))`
  width: 30px;
  padding: 0;
  flex-shrink: 0;
  ${({variant:e="default"})=>e==="flat"?k`
          height: 100%;
          margin-right: 0;
        `:k`
          height: 100%;
        `}
  ${({native:e=!1,variant:t="default"})=>e&&(t==="flat"?`
      position: absolute;
      right: 0;
      height: 100%;
      `:`
    position: absolute;
    top: 2px;
    right: 2px;
    height: calc(100% - 4px);
    `)}
    pointer-events: ${({$disabled:e=!1,native:t=!1})=>e||t?"none":"auto"}
`,bs=p.span`
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 0;
  height: 0;
  border-left: 6px solid transparent;
  border-right: 6px solid transparent;
  display: inline-block;
  border-top: 6px solid
    ${({$disabled:e=!1,theme:t})=>e?t.materialTextDisabled:t.materialText};
  ${({$disabled:e=!1,theme:t})=>e&&`
    filter: drop-shadow(1px 1px 0px ${t.materialTextDisabledShadow});
    border-top-color: ${t.materialTextDisabled};
    `}
  ${Qr}:active & {
    margin-top: 2px;
  }
`,gs=p.ul`
  box-sizing: border-box;

  font-size: 1rem;
  position: absolute;
  transform: translateY(100%);
  left: 0;
  background: ${({theme:e})=>e.canvas};
  padding: 2px;
  border-top: none;
  cursor: default;
  z-index: 1;
  cursor: pointer;
  box-shadow: ${eo};
  ${({variant:e="default"})=>e==="flat"?k`
          bottom: 2px;
          width: 100%;
          border: 2px solid ${({theme:t})=>t.flatDark};
        `:k`
          bottom: -2px;
          width: calc(100% - 2px);
          border: 2px solid ${({theme:t})=>t.borderDarkest};
        `}
  ${({variant:e="default"})=>wt(e)}
`,ys=p.li`
  box-sizing: border-box;

  width: 100%;
  padding-left: 8px;

  height: calc(${ie.md} - 4px);
  line-height: calc(${ie.md} - 4px);
  font-size: 1rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: ${({theme:e})=>e.canvasText};
  &:focus {
    outline: 0;
  }
  ${({active:e})=>e?ds:""}
  user-select: none;
`;var ze=O(N(),1);var Il=[],Jo=({className:e,defaultValue:t,disabled:o,native:r,onChange:n,options:a=Il,readOnly:s,style:i,value:l,variant:c,width:b})=>{var d;let h=(0,ze.useMemo)(()=>a.filter(Boolean),[a]),[S,g]=$e({defaultValue:t??((d=h?.[0])===null||d===void 0?void 0:d.value),onChange:n,readOnly:s,value:l}),w=!(o||s),m=(0,ze.useMemo)(()=>({className:e,style:{...i,width:b}}),[e,i,b]),$=(0,ze.useMemo)(()=>ze.default.createElement(Qr,{as:"div","data-testid":"select-button",$disabled:o,native:r,tabIndex:-1,variant:c==="flat"?"flat":"raised"},ze.default.createElement(bs,{"data-testid":"select-icon",$disabled:o})),[o,r,c]),u=(0,ze.useMemo)(()=>c==="flat"?ms:fs,[c]);return(0,ze.useMemo)(()=>({isEnabled:w,options:h,value:S,setValue:g,wrapperProps:m,DropdownButton:$,Wrapper:u}),[$,u,w,h,g,S,m])};var W=O(N(),1);var xs={ARROW_DOWN:"ArrowDown",ARROW_LEFT:"ArrowLeft",ARROW_RIGHT:"ArrowRight",ARROW_UP:"ArrowUp",END:"End",ENTER:"Enter",ESC:"Escape",HOME:"Home",SPACE:"Space",TAB:"Tab"};var Bl=1e3,vs=({onBlur:e,onChange:t,onClose:o,onFocus:r,onKeyDown:n,onMouseDown:a,onOpen:s,open:i,options:l,readOnly:c,value:b,selectRef:d,setValue:h,wrapperRef:S})=>{let g=(0,W.useRef)(null),w=(0,W.useRef)([]),m=(0,W.useRef)(0),$=(0,W.useRef)(0),u=(0,W.useRef)(),R=(0,W.useRef)("search"),x=(0,W.useRef)(""),f=(0,W.useRef)(),[C,D]=$e({defaultValue:!1,onChange:s,onChangePropName:"onOpen",readOnly:c,value:i,valuePropName:"open"}),I=(0,W.useMemo)(()=>{let A=l.findIndex(L=>L.value===b);return m.current=je(A,0,null),l[A]},[l,b]),[q,ae]=(0,W.useState)(l[0]),te=(0,W.useCallback)(A=>{let L=g.current,Y=w.current[A];if(!Y||!L){u.current=A;return}u.current=void 0;let ce=L.clientHeight,le=L.scrollTop,ke=L.scrollTop+ce,be=Y.offsetTop,De=Y.offsetHeight,He=Y.offsetTop+Y.offsetHeight;be<le&&L.scrollTo(0,be),He>ke&&L.scrollTo(0,be-ce+De),Y.focus({preventScroll:!0})},[g]),U=(0,W.useCallback)((A,{scroll:L}={})=>{var Y;let ce=l.length-1,le;switch(A){case"first":{le=0;break}case"last":{le=ce;break}case"next":{le=je($.current+1,0,ce);break}case"previous":{le=je($.current-1,0,ce);break}case"selected":{le=je((Y=m.current)!==null&&Y!==void 0?Y:0,0,ce);break}default:le=A}$.current=le,ae(l[le]),L&&te(le)},[$,l,te]),K=(0,W.useCallback)(({fromEvent:A})=>{D(!0),U("selected",{scroll:!0}),s?.({fromEvent:A})},[U,s,D]),G=(0,W.useCallback)(()=>{R.current="search",x.current="",clearTimeout(f.current)},[]),P=(0,W.useCallback)(({focusSelect:A,fromEvent:L})=>{var Y;o?.({fromEvent:L}),D(!1),ae(l[0]),G(),u.current=void 0,A&&((Y=d.current)===null||Y===void 0||Y.focus())},[G,o,l,d,D]),oe=(0,W.useCallback)(({fromEvent:A})=>{C?P({focusSelect:!1,fromEvent:A}):K({fromEvent:A})},[P,K,C]),F=(0,W.useCallback)((A,{fromEvent:L})=>{m.current!==A&&(m.current=A,h(l[A].value),t?.(l[A],{fromEvent:L}))},[t,l,h]),M=(0,W.useCallback)(({focusSelect:A,fromEvent:L})=>{F($.current,{fromEvent:L}),P({focusSelect:A,fromEvent:L})},[P,F]),Q=(0,W.useCallback)((A,{fromEvent:L,select:Y})=>{var ce;switch(R.current==="cycleFirstLetter"&&A!==x.current&&(R.current="search"),A===x.current?R.current="cycleFirstLetter":x.current+=A,R.current){case"search":{let le=l.findIndex(ke=>{var be;return((be=ke.label)===null||be===void 0?void 0:be.toLocaleUpperCase().indexOf(x.current))===0});le<0&&(le=l.findIndex(ke=>{var be;return((be=ke.label)===null||be===void 0?void 0:be.toLocaleUpperCase().indexOf(A))===0}),x.current=A),le>=0&&(Y?F(le,{fromEvent:L}):U(le,{scroll:!0}));break}case"cycleFirstLetter":{let le=Y?(ce=m.current)!==null&&ce!==void 0?ce:-1:$.current,ke=l.findIndex((be,De)=>{var He;return De>le&&((He=be.label)===null||He===void 0?void 0:He.toLocaleUpperCase().indexOf(A))===0});ke<0&&(ke=l.findIndex(be=>{var De;return((De=be.label)===null||De===void 0?void 0:De.toLocaleUpperCase().indexOf(A))===0})),ke>=0&&(Y?F(ke,{fromEvent:L}):U(ke,{scroll:!0}));break}}clearTimeout(f.current),f.current=setTimeout(()=>{R.current==="search"&&(x.current="")},Bl)},[U,l,F]),T=(0,W.useCallback)(A=>{var L;A.button===0&&(A.preventDefault(),(L=d.current)===null||L===void 0||L.focus(),oe({fromEvent:A}),a?.(A))},[a,d,oe]),j=(0,W.useCallback)(A=>{M({focusSelect:!0,fromEvent:A})},[M]),se=(0,W.useCallback)(A=>{let{altKey:L,code:Y,ctrlKey:ce,metaKey:le,shiftKey:ke}=A,{ARROW_DOWN:be,ARROW_UP:De,END:He,ENTER:pt,ESC:qe,HOME:lr,SPACE:cr,TAB:Ut}=xs,xn=L||ce||le||ke;if(!(Y===Ut&&(L||ce||le)||Y!==Ut&&xn))switch(Y){case be:{if(A.preventDefault(),!C){K({fromEvent:A});return}U("next",{scroll:!0});break}case De:{if(A.preventDefault(),!C){K({fromEvent:A});return}U("previous",{scroll:!0});break}case He:{if(A.preventDefault(),!C){K({fromEvent:A});return}U("last",{scroll:!0});break}case pt:{if(!C)return;A.preventDefault(),M({focusSelect:!0,fromEvent:A});break}case qe:{if(!C)return;A.preventDefault(),P({focusSelect:!0,fromEvent:A});break}case lr:{if(A.preventDefault(),!C){K({fromEvent:A});return}U("first",{scroll:!0});break}case cr:{A.preventDefault(),C?M({focusSelect:!0,fromEvent:A}):K({fromEvent:A});break}case Ut:{if(!C)return;ke||A.preventDefault(),M({focusSelect:!ke,fromEvent:A});break}default:!xn&&Y.match(/^Key/)&&(A.preventDefault(),A.stopPropagation(),Q(Y.replace(/^Key/,""),{select:!C,fromEvent:A}))}},[U,P,C,K,Q,M]),_=(0,W.useCallback)(A=>{se(A),n?.(A)},[se,n]),B=(0,W.useCallback)(A=>{U(A)},[U]),X=(0,W.useCallback)(A=>{C||(G(),e?.(A))},[G,e,C]),J=(0,W.useCallback)(A=>{G(),r?.(A)},[G,r]),H=(0,W.useCallback)(A=>{g.current=A,u.current!==void 0&&te(u.current)},[te]),re=(0,W.useCallback)((A,L)=>{w.current[L]=A,u.current===L&&te(u.current)},[te]);return(0,W.useEffect)(()=>{if(!C)return()=>{};let A=L=>{var Y;let ce=L.target;!((Y=S.current)===null||Y===void 0)&&Y.contains(ce)||(L.preventDefault(),P({focusSelect:!1,fromEvent:L}))};return document.addEventListener("mousedown",A),()=>{document.removeEventListener("mousedown",A)}},[P,C,S]),(0,W.useMemo)(()=>({activeOption:q,handleActivateOptionIndex:B,handleBlur:X,handleButtonKeyDown:_,handleDropdownKeyDown:se,handleFocus:J,handleMouseDown:T,handleOptionClick:j,handleSetDropdownRef:H,handleSetOptionRef:re,open:C,selectedOption:I}),[q,B,X,_,J,se,T,j,H,re,C,I])};var Xe=O(N(),1);var Zr=(0,Xe.forwardRef)(({className:e,defaultValue:t,disabled:o,onChange:r,options:n,readOnly:a,style:s,value:i,variant:l,width:c,...b},d)=>{let{isEnabled:h,options:S,setValue:g,value:w,DropdownButton:m,Wrapper:$}=Jo({defaultValue:t,disabled:o,native:!0,onChange:r,options:n,readOnly:a,value:i,variant:l}),u=(0,Xe.useCallback)(R=>{let x=S.find(f=>f.value===R.target.value);x&&(g(x.value),r?.(x,{fromEvent:R}))},[r,S,g]);return Xe.default.createElement($,{className:e,style:{...s,width:c}},Xe.default.createElement(lo,null,Xe.default.createElement(hs,{...b,disabled:o,onChange:h?u:Re,ref:d,value:w},S.map((R,x)=>{var f;return Xe.default.createElement("option",{key:`${R.value}-${x}`,value:R.value},(f=R.label)!==null&&f!==void 0?f:R.value)})),m))});Zr.displayName="SelectNative";function Ol({activateOptionIndex:e,active:t,index:o,onClick:r,option:n,selected:a,setRef:s}){let i=(0,pe.useCallback)(()=>{e(o)},[e,o]),l=(0,pe.useCallback)(b=>{s(b,o)},[o,s]),c=Xr();return pe.default.createElement(ys,{active:t,"aria-selected":a?"true":void 0,"data-value":n.value,id:c,onClick:r,onMouseEnter:i,ref:l,role:"option",tabIndex:0},n.label)}function Ll({"aria-label":e,"aria-labelledby":t,className:o,defaultValue:r,disabled:n=!1,formatDisplay:a,inputProps:s,labelId:i,menuMaxHeight:l,name:c,onBlur:b,onChange:d,onClose:h,onFocus:S,onKeyDown:g,onMouseDown:w,onOpen:m,open:$,options:u,readOnly:R,shadow:x=!0,style:f,variant:C="default",value:D,width:I="auto",...q},ae){let{isEnabled:te,options:U,setValue:K,value:G,wrapperProps:P,DropdownButton:oe,Wrapper:F}=Jo({className:o,defaultValue:r,disabled:n,native:!1,onChange:d,options:u,style:f,readOnly:R,value:D,variant:C,width:I}),M=(0,pe.useRef)(null),Q=(0,pe.useRef)(null),T=(0,pe.useRef)(null),{activeOption:j,handleActivateOptionIndex:se,handleBlur:_,handleButtonKeyDown:B,handleDropdownKeyDown:X,handleFocus:J,handleMouseDown:H,handleOptionClick:re,handleSetDropdownRef:A,handleSetOptionRef:L,open:Y,selectedOption:ce}=vs({onBlur:b,onChange:d,onClose:h,onFocus:S,onKeyDown:g,onMouseDown:w,onOpen:m,open:$,options:U,value:G,selectRef:Q,setValue:K,wrapperRef:T});(0,pe.useImperativeHandle)(ae,()=>({focus:pt=>{var qe;(qe=Q.current)===null||qe===void 0||qe.focus(pt)},node:M.current,value:String(G)}),[G]);let le=(0,pe.useMemo)(()=>ce?typeof a=="function"?a(ce):ce.label:"",[a,ce]),ke=te?1:void 0,be=(0,pe.useMemo)(()=>l?{overflow:"auto",maxHeight:l}:void 0,[l]),De=Xr(),He=(0,pe.useMemo)(()=>U.map((pt,qe)=>{let lr=`${G}-${qe}`,cr=pt===j,Ut=pt===ce;return pe.default.createElement(Ol,{activateOptionIndex:se,active:cr,index:qe,key:lr,onClick:re,option:pt,selected:Ut,setRef:L})}),[j,se,re,L,U,ce,G]);return pe.default.createElement(F,{...P,$disabled:n,ref:T,shadow:x,style:{...f,width:I}},pe.default.createElement("input",{name:c,ref:M,type:"hidden",value:String(G),...s}),pe.default.createElement(lo,{"aria-disabled":n,"aria-expanded":Y,"aria-haspopup":"listbox","aria-label":e,"aria-labelledby":t??i,"aria-owns":te&&Y?De:void 0,onBlur:_,onFocus:J,onKeyDown:B,onMouseDown:te?H:w,ref:Q,role:"button",tabIndex:ke,...q},pe.default.createElement(ps,null,le),oe),te&&Y&&pe.default.createElement(gs,{id:De,onKeyDown:X,ref:A,role:"listbox",style:be,tabIndex:0,variant:C},He))}var Wo=(0,pe.forwardRef)(Ll);Wo.displayName="Select";var zo=O(N(),1);var Nl=p.div`
  position: relative;
  display: flex;
  align-items: center;
  padding: ${e=>e.noPadding?"0":"4px"};
`,co=(0,zo.forwardRef)(function({children:t,noPadding:o=!1,...r},n){return zo.default.createElement(Nl,{noPadding:o,ref:n,...r},t)});co.displayName="Toolbar";var fo=O(N(),1);var Xo=O(N(),1);var _l=p.div`
  padding: 16px;
`,po=(0,Xo.forwardRef)(function({children:t,...o},r){return Xo.default.createElement(_l,{ref:r,...o},t)});po.displayName="WindowContent";var Qo=O(N(),1);var Ml=p.div`
  height: 33px;
  line-height: 33px;
  padding-left: 0.25rem;
  padding-right: 3px;
  font-weight: bold;
  border: 2px solid ${({theme:e})=>e.material};
  ${({active:e})=>e===!1?k`
          background: ${({theme:t})=>t.headerNotActiveBackground};
          color: ${({theme:t})=>t.headerNotActiveText};
        `:k`
          background: ${({theme:t})=>t.headerBackground};
          color: ${({theme:t})=>t.headerText};
        `}

  ${nt} {
    padding-left: 0;
    padding-right: 0;
    height: 27px;
    width: 31px;
  }
`,uo=(0,Qo.forwardRef)(function({active:t=!0,children:o,...r},n){return Qo.default.createElement(Ml,{active:t,ref:n,...r},o)});uo.displayName="WindowHeader";var Vl=p.div`
  position: relative;
  padding: 4px;
  font-size: 1rem;
  ${ee({style:"window"})}
  ${ge()}
`,jl=p.span`
  ${({theme:e})=>k`
    display: inline-block;
    position: absolute;
    bottom: 10px;
    right: 10px;
    width: 25px;
    height: 25px;
    background-image: linear-gradient(
      135deg,
      ${e.borderLightest} 16.67%,
      ${e.material} 16.67%,
      ${e.material} 33.33%,
      ${e.borderDark} 33.33%,
      ${e.borderDark} 50%,
      ${e.borderLightest} 50%,
      ${e.borderLightest} 66.67%,
      ${e.material} 66.67%,
      ${e.material} 83.33%,
      ${e.borderDark} 83.33%,
      ${e.borderDark} 100%
    );
    background-size: 8.49px 8.49px;
    clip-path: polygon(100% 0px, 0px 100%, 100% 100%);
    cursor: nwse-resize;
  `}
`,Zo=(0,fo.forwardRef)(({children:e,resizable:t=!1,resizeRef:o,shadow:r=!0,...n},a)=>fo.default.createElement(Vl,{ref:a,shadow:r,...n},e,t&&fo.default.createElement(jl,{"data-testid":"resizeHandle",ref:o})));Zo.displayName="Window";var Ul=p(no)`
  width: 234px;
  margin: 1rem 0;
  background: ${({theme:e})=>e.canvas};
`,Gl=p.div`
  display: flex;
  background: ${({theme:e})=>e.materialDark};
  color: #dfe0e3;
`,Hl=p.div`
  display: flex;
  flex-wrap: wrap;
`,Qe=p.div`
  text-align: center;
  height: 1.5em;
  line-height: 1.5em;
  width: 14.28%;
`,Kl=p.span`
  cursor: pointer;

  background: ${({active:e,theme:t})=>e?t.hoverBackground:"transparent"};
  color: ${({active:e,theme:t})=>e?t.canvasTextInvert:t.canvasText};

  &:hover {
    border: 2px dashed
      ${({theme:e,active:t})=>t?"none":e.materialDark};
  }
`,Fl=[{value:0,label:"January"},{value:1,label:"February"},{value:2,label:"March"},{value:3,label:"April"},{value:4,label:"May"},{value:5,label:"June"},{value:6,label:"July"},{value:7,label:"August"},{value:8,label:"September"},{value:9,label:"October"},{value:10,label:"November"},{value:11,label:"December"}];function Jl(e,t){return new Date(e,t+1,0).getDate()}function Wl(e,t,o){return new Date(e,t,o).getDay()}function zl(e){let t=new Date(Date.parse(e)),o=t.getUTCDate(),r=t.getUTCMonth(),n=t.getUTCFullYear();return{day:o,month:r,year:n}}var ws=(0,z.forwardRef)(({className:e,date:t=new Date().toISOString(),onAccept:o,onCancel:r,shadow:n=!0},a)=>{let[s,i]=(0,z.useState)(()=>zl(t)),{year:l,month:c,day:b}=s,d=(0,z.useCallback)(({value:m})=>{i($=>({...$,month:m}))},[]),h=(0,z.useCallback)(m=>{i($=>({...$,year:m}))},[]),S=(0,z.useCallback)(m=>{i($=>({...$,day:m}))},[]),g=(0,z.useCallback)(()=>{let m=[s.year,s.month+1,s.day].map($=>String($).padStart(2,"0")).join("-");o?.(m)},[s.day,s.month,s.year,o]),w=(0,z.useMemo)(()=>{let m=Array.from({length:42}),$=Wl(l,c,1),u=b,R=Jl(l,c);return u=u<R?u:R,m.forEach((x,f)=>{if(f>=$&&f<R+$){let C=f-$+1;m[f]=z.default.createElement(Qe,{key:f,onClick:()=>{S(C)}},z.default.createElement(Kl,{active:C===u},C))}else m[f]=z.default.createElement(Qe,{key:f})}),m},[b,S,c,l]);return z.default.createElement(Zo,{className:e,ref:a,shadow:n,style:{margin:20}},z.default.createElement(uo,null,z.default.createElement("span",{role:"img","aria-label":"\u{1F4C6}"},"\u{1F4C6}"),"Date"),z.default.createElement(po,null,z.default.createElement(co,{noPadding:!0,style:{justifyContent:"space-between"}},z.default.createElement(Wo,{options:Fl,value:c,onChange:d,width:128,menuMaxHeight:200}),z.default.createElement(io,{value:l,onChange:h,width:100})),z.default.createElement(Ul,null,z.default.createElement(Gl,null,z.default.createElement(Qe,null,"S"),z.default.createElement(Qe,null,"M"),z.default.createElement(Qe,null,"T"),z.default.createElement(Qe,null,"W"),z.default.createElement(Qe,null,"T"),z.default.createElement(Qe,null,"F"),z.default.createElement(Qe,null,"S")),z.default.createElement(Hl,null,w)),z.default.createElement(co,{noPadding:!0,style:{justifyContent:"space-between"}},z.default.createElement(kt,{fullWidth:!0,onClick:r,disabled:!r},"Cancel"),z.default.createElement(kt,{fullWidth:!0,onClick:o?g:void 0,disabled:!o},"OK"))))});ws.displayName="DatePicker";var qo=O(N(),1);var Xl=e=>{switch(e){case"status":case"well":return k`
        ${ee({style:"status"})}
      `;case"window":case"outside":return k`
        ${ee({style:"window"})}
      `;case"field":return k`
        ${ee({style:"field"})}
      `;default:return k`
        ${ee()}
      `}},Ql=p.div`
  position: relative;
  font-size: 1rem;
  ${({variant:e})=>Xl(e)}
  ${({variant:e})=>ge(e==="field"?{background:"canvas",color:"canvasText"}:void 0)}
`,mo=(0,qo.forwardRef)(({children:e,shadow:t=!1,variant:o="window",...r},n)=>qo.default.createElement(Ql,{ref:n,shadow:t,variant:o,...r},e));mo.displayName="Frame";var ho=O(N(),1);var Zl=p.fieldset`
  position: relative;
  border: 2px solid
    ${({theme:e,variant:t})=>t==="flat"?e.flatDark:e.borderLightest};
  padding: 16px;
  margin-top: 8px;
  font-size: 1rem;
  color: ${({theme:e})=>e.materialText};
  ${({variant:e})=>e!=="flat"&&k`
      box-shadow: -1px -1px 0 1px ${({theme:t})=>t.borderDark},
        inset -1px -1px 0 1px ${({theme:t})=>t.borderDark};
    `}
  ${e=>e.$disabled&&ye()}
`,ql=p.legend`
  display: flex;
  position: absolute;
  top: 0;
  left: 8px;
  transform: translateY(calc(-50% - 2px));
  padding: 0 8px;

  font-size: 1rem;
  background: ${({theme:e,variant:t})=>t==="flat"?e.canvas:e.material};
`,qr=(0,ho.forwardRef)(({label:e,disabled:t=!1,variant:o="default",children:r,...n},a)=>ho.default.createElement(Zl,{"aria-disabled":t,$disabled:t,variant:o,ref:a,...n},e&&ho.default.createElement(ql,{variant:o},e),r));qr.displayName="GroupBox";var Yr=p.div`
  ${({theme:e,size:t="100%"})=>`
  display: inline-block;
  box-sizing: border-box;
  height: ${Te(t)};
  width: 5px;
  border-top: 2px solid ${e.borderLightest};
  border-left: 2px solid ${e.borderLightest};
  border-bottom: 2px solid ${e.borderDark};
  border-right: 2px solid ${e.borderDark};
  background: ${e.material};
`}
`;Yr.displayName="Handle";var bo=O(N(),1);var ks="url('data:image/gif;base64,R0lGODlhPAA8APQAADc3N6+vr4+Pj05OTvn5+V1dXZ+fn29vby8vLw8PD/X19d/f37S0tJSUlLq6und3d39/f9XV1c/Pz+bm5qamphkZGWZmZsbGxr+/v+rq6tra2u/v7yIiIv///wAAAAAAACH/C05FVFNDQVBFMi4wAwEAAAAh+QQFBAAfACH+I1Jlc2l6ZWQgb24gaHR0cHM6Ly9lemdpZi5jb20vcmVzaXplACwAAAAAPAA8AAAF/+AnjmRpnmiqrmzrvnAsz3Rt37jr7Xzv/8BebhQsGn1D0XFZTH6YUGQySvU4fYKAdsvtdi1Cp3In6ZjP6HTawBMTyWbFYk6v18/snXvsKXciUApmeVZ7PH6ATIIdhHtPcB0TDQ1gQBCTBINthpBnAUEaa5tuh2mfQKFojZx9aRMSEhA7FLAbonqsfmoUOxFqmriknWm8Hr6/q8IeCAAAx2cTERG2aBTNHMGOj8a/v8WF2m/c3cSj4SQ8C92n4Ocm6evm7ui9CosdBPbs8yo8E2YO5PE74Q+gwIElCnYImA3hux3/Fh50yCciw3YUt2GQtiiDtGQO4f3al1GkGpIDeXlg0KDhXpoMLBtMVPaMnJlv/HjUtIkzHA8HEya4tLkhqICGV4bZVAMyaaul3ZpOUQoVz8wbpaoyvWojq1ZVXGt4/QoM49SnZMs6GktW6hC2X93mgKtVbtceWbzo9VIJKdYqUJwCPiJ4cJOzhg+/TWwko+PHkCNLdhgCACH5BAUEAB8ALAAAAAABAAEAAAUD4BcCACH5BAUEAB8ALBYADAAQAA0AAAVFYCeOZPmVaKqimeO+MPxFXv3d+F17Cm3nuJ1ic7lAdroapUjABZCfnQb4ef6k1OHGULtsNk3qjVKLiIFkj/mMIygU4VwIACH5BAUEAB8ALAAAAAABAAEAAAUD4BcCACH5BAUEAB8ALBkAIwAKAAcAAAUp4CdehrGI6Ed5XpSKa4teguBoGlVPAXuJBpam5/l9gh7NZrFQiDJMRQgAIfkEBQQAHwAsAAAAAAEAAQAABQPgFwIAIfkEBQQAHwAsFgAPABAAIQAABVBgJ45kaZ5oakZB67bZ+M10bd94ru987//AoHBILNYYAsGlR/F4IkwnlLeZTBQ9UlaWwzweERHjuzAKFZkMYYZWm4mOw0ETfdanO8Vms7aFAAAh+QQFBAAfACwAAAAAAQABAAAFA+AXAgAh+QQFBAAfACwZABIACgAeAAAFUGAnjmRpnij5rerqtu4Hx3Rt33iu758iZrUZa1TDCASLGsXjiSiZzmFnM5n4TNJSdmREElfL5lO8cgwGACbgrAkwPat3+x1naggKRS+f/4QAACH5BAUEAB8ALAAAAAABAAEAAAUD4BcCACH5BAUEAB8ALBYAIwAQAA0AAAVE4CeOXdmNaGqeabu27SUIC5xSnifZKK7zl8djkCsIaylGziNaakaEzcbH/Cwl0k9kuWxyPYptzrZULA7otFpNIK1eoxAAIfkEBQQAHwAsAAAAAAEAAQAABQPgFwIAIfkEBQQAHwAsAAAAAAEAAQAABQPgFwIAIfkEBQQAHwAsAAAAAAEAAQAABQPgFwIAIfkEBQQAHwAsAAAAAAEAAQAABQPgFwIAIfkEBQQAHwAsAAAAAAEAAQAABQPgFwIAIfkEBQQAHwAsAAAAAAEAAQAABQPgFwIAIfkEBQQAHwAsAAAAAAEAAQAABQPgFwIAIfkEBQQAHwAsAAAAAAEAAQAABQPgFwIAIfkEBQQAHwAsAAAAAAEAAQAABQPgFwIAIfkECQQAHwAsDgAEACAANAAABTHgJ45kaZ5oqq5s675wLM90bd94ru987//AoHBILBqPyKRyyWw6n9CodEqtWq/Y7CoEACH5BAUEAB8ALAAAAAA8ADwAAAX/4CeOZGmeaKqubFt6biy3Xj3fuFjveU/vPJ/wBAQOj6RiEClUGpk9IMAJxQEdmQK1Grt2OhutkvurOb7f8JaM8qLT4iKbuDu/0erxfOS+4+NPex9mfn55coIfCAuFhoBLbDUAjI1vh4FkOxSVd5eQXB4GnI5rXAAbo6R6VTUFqKmWjzasNaKwsaVIHhAEt3cLTjBQA6++XwoHuUM1vMYdyMorwoN8wkC2t9A8s102204Wxana3DNAAQO1FjUCEDXhvuTT5nUdEwOiGxa8BBDwXxKaLTiAKoMFRvJy9CmmoFcHAgrQSEiwKwICDwU0pAMQIdmnboR8TfwWrJyMPrAiz1DkNs2aSRbe6hnr99LEvDJ9IB5DQ8Dhm36glNh5COGBAmQNHrbz+WXBFChOTqFx5+GBxwYCmL1ZcPHmMiWuvkTgECzBBUvrvH4tErbDWCcYDB2IBPbV2yJJ72SZ46TtXSB5v2RIp1ZXXbFkgWxCc68mk752E3tY/OZeIsiIaxi9o+BBokGH3SZ+4FPbZ8yiPQxNeDl0hNUeHWcKjYb1Zx20bd/GzRaV7t28gRSYELvw7pIfgVcLplwF8+bOo0Ffjmm6zerWrxvPzoe79w8hAAAh+QQJBAAfACwBAAEAOgA6AAAFRuAnjmRpnmiqrmzrvnAsz3Rt33iu73zv/8CgcEgsGo/IpHLJbDqf0Kh0Sq1ar9isdsvter/gsHhMLpvP6LR6zW673/D4MgQAIfkEBQQAHwAsAAAAADwAPAAABf/gJ45kaZ5oqq5s675wLM90bd94ru987//AoHBILBqPyJxnyTQym6nn0ilVSa9XGHY7jXKx2m/WK36Gy1CUVCBpu9+OtNqDeNslgip5Gej4/4ATcidLAICHHQF6c0x9iH+CXV6Gj36KZnsejgsREQSACp0Yg0ydEZWWi4RPjgdLG48apEuogJeDJVKtr7GzHrV/t5KrjX6uHhQMF4cKCwujTxHOwKmYjHzGTw+VEVIK1MGqJrrZTNuP3U/f4IniuazlSwMUFMugE/j47NW4JOQdx9bsoybMgxV4ALEIGAis4MFiCZkUaLPgUAYHGDF+Yucw0y5z3Lzt63hNUzwP5xCRpWOyDhxJYtgiStBQEVCGAAEM6MLp0p0/hMdgIZI17AOTntZgmowo9BBRgz9/EfQ54h8BBS39bKDXwBc9CrVejkNYKRLUSWGpivhXtt9PSpXEvmNiwYDdu3jzFB3LAa9fAxbUGkXjtmSZh4TPJM4kRgbhvVEL9xhTEongJJgza97MubPnz6BDix5NurTp0yJCAAAh+QQJBAAfACwEAA4ANAAgAAAFMeAnjmRpnmiqrmzrvnAsz3Rt33iu73zv/8CgcEgsGo/IpHLJbDqf0Kh0Sq1ar9jsKgQAIfkEBQQAHwAsAAAAADwAPAAABf/gJ45kaZ5oqq5s6bVwLHu0bN8uXeM8rP+9YOoHFBpHRN1xmSwue02A82lrFjaOKbVl3XQ6WeWWm7x+v+HdeFj2ntHaNbL9jUAI5/RLTurWOR53eXFbfh0RgB4PCm9hfCKGiDSLb18Bjx+RiR4HjG8TA3trmkSdZxuhalSkRA2VBqpPrD+ulR0Go3SHmz8CeG8bFqJMupJNHr5nCsKxQccTg4oUNA0YCYG/HQQQYsSlnmCUFLUXgm8EAsPeP6Zf2baV2+rEmTrt8PDyzS7O9uD4b5YV2VGjGw52/wB+CaYjlQcpNBAQioHwy4QMCxe4i3BKGIQN3K7AArBATz8anUDADcgQDMGCbQkknDKAh4ABNxQ0gpnoQ8eDVAUO0ADAzUNMhbZMQiG4R4mOo0gb8eTCQgeEqJVM7juCDWvWJnI4ev2aZIwHl2PfZIBIZBXKtAsLgC1kJu0GuWXNaoB7d67ZlWP75jVLw4JXwW35PNSJFPFUrmIb402smFNCW44N5kJ5+dTkx+vuAfus+VHF0X4xzeHsObXq1ZY7ZN76mt0C0rRf1zuWW/du175PHAu+YjhxFcCPm6CsHHnv5kig6w4BACH5BAkEAB8ALAEAAQA6ADoAAAVG4CeOZGmeaKqubOu+cCzPdG3feK7vfO//wKBwSCwaj8ikcslsOp/QqHRKrVqv2Kx2y+16v+CweEwum8/otHrNbrvf8PgyBAAh+QQFBAAfACwAAAAAPAA8AAAF/+AnjmRpnmiqrmzrvnAsz3Rt37jr7Xzv/8BebhQsGn1D0XFZTH6YUGQySvU4fYKAdsvtdi1Cp3In6ZjP6HTawBMTyWbFYk6v18/snXvsKXciUApmeVZ7PH6ATIIdhHtPcB0TDQ1gQBCTBINthpBnAUEaa5tuh2mfQKFojZx9aRMSEhA7FLAbonqsfmoUOxFqmriknWm8Hr6/q8IeCAAAx2cTERG2aBTNHMGOj8a/v8WF2m/c3cSj4SQ8C92n4Ocm6evm7ui9CosdBPbs8yo8E2YO5PE74Q+gwIElCnYImA3hux3/Fh50yCciw3YUt2GQtiiDtGQO4f3al1GkGpIDeXlg0KDhXpoMLBtMVPaMnJlv/HjUtIkzHA8HEya4tLkhqICGV4bZVAMyaaul3ZpOUQoVz8wbpaoyvWojq1ZVXGt4/QoM49SnZMs6GktW6hC2X93mgKtVbtceWbzo9VIJKdYqUJwCPiJ4cJOzhg+/TWwko+PHkCNLdhgCACH5BAUEAB8ALAAAAAABAAEAAAUD4BcCADs=')";var Yl=p.div`
  display: inline-block;
  height: ${({size:e})=>Te(e)};
  width: ${({size:e})=>Te(e)};
`,ec=p.span`
  display: block;
  background: ${ks};
  background-size: cover;
  width: 100%;
  height: 100%;
`,As=(0,bo.forwardRef)(({size:e=30,...t},o)=>bo.default.createElement(Yl,{size:e,ref:o,...t},bo.default.createElement(ec,null)));As.displayName="Hourglass";var it=O(N(),1);var tc=p.div`
  position: relative;
  display: inline-block;
  padding-bottom: 26px;
`,oc=p.div`
  position: relative;
`,rc=p.div`
  position: relative;
  z-index: 1;
  box-sizing: border-box;
  width: 195px;
  height: 155px;
  padding: 12px;
  background: ${({theme:e})=>e.material};
  border-top: 4px solid ${({theme:e})=>e.borderLightest};
  border-left: 4px solid ${({theme:e})=>e.borderLightest};
  border-bottom: 4px solid ${({theme:e})=>e.borderDark};
  border-right: 4px solid ${({theme:e})=>e.borderDark};

  outline: 1px dotted ${({theme:e})=>e.material};
  outline-offset: -3px;
  &:before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    outline: 1px dotted ${({theme:e})=>e.material};
  }
  box-shadow: 1px 1px 0 1px ${({theme:e})=>e.borderDarkest};

  &:after {
    content: '';
    display: inline-block;
    position: absolute;
    bottom: 4px;
    right: 12px;
    width: 10px;
    border-top: 2px solid #4d9046;
    border-bottom: 2px solid #07ff00;
  }
`,nc=p(xe).attrs(()=>({"data-testid":"background"}))`
  width: 100%;
  height: 100%;
`,ac=p.div`
  box-sizing: border-box;
  position: absolute;
  top: calc(100% + 2px);
  left: 50%;
  transform: translateX(-50%);
  height: 10px;
  width: 50%;
  background: ${({theme:e})=>e.material};
  border-left: 2px solid ${({theme:e})=>e.borderLightest};
  border-bottom: 2px solid ${({theme:e})=>e.borderDarkest};
  border-right: 2px solid ${({theme:e})=>e.borderDarkest};
  box-shadow: inset 0px 0px 0px 2px ${({theme:e})=>e.borderDark};

  &:before {
    content: '';
    position: absolute;
    top: calc(100% + 2px);
    left: 50%;
    transform: translateX(-50%);
    width: 80%;
    height: 8px;
    background: ${({theme:e})=>e.material};
    border-left: 2px solid ${({theme:e})=>e.borderLightest};
    border-right: 2px solid ${({theme:e})=>e.borderDarkest};
    box-shadow: inset 0px 0px 0px 2px ${({theme:e})=>e.borderDark};
  }
  &:after {
    content: '';
    position: absolute;
    top: calc(100% + 8px);
    left: 50%;
    transform: translateX(-50%);
    width: 150%;
    height: 4px;
    background: ${({theme:e})=>e.material};
    border: 2px solid ${({theme:e})=>e.borderDark};
    border-bottom: none;
    box-shadow: inset 1px 1px 0px 1px ${({theme:e})=>e.borderLightest},
      1px 1px 0 1px ${({theme:e})=>e.borderDarkest};
  }
`,en=(0,it.forwardRef)(({backgroundStyles:e,children:t,...o},r)=>it.default.createElement(tc,{ref:r,...o},it.default.createElement(oc,null,it.default.createElement(rc,null,it.default.createElement(nc,{style:e},t)),it.default.createElement(ac,null))));en.displayName="Monitor";var ve=O(N(),1);var sc=p.div`
  display: inline-block;
  height: ${ie.md};
  width: 100%;
`,ic=p(xe)`
  width: 100%;
  height: 100%;
  position: relative;
  text-align: center;
  padding: 0;
  overflow: hidden;
  &:before {
    z-index: 1;
  }
`,Ss=k`
  width: calc(100% - 4px);
  height: calc(100% - 4px);

  display: flex;
  align-items: center;
  justify-content: space-around;
`,lc=p.div`
  position: relative;
  top: 4px;
  ${Ss}
  background: ${({theme:e})=>e.canvas};
  color: #000;
  margin-left: 2px;
  margin-top: -2px;
  color: ${({theme:e})=>e.materialText};
`,cc=p.div`
  position: absolute;
  top: 2px;
  left: 2px;
  ${Ss}
  color: ${({theme:e})=>e.materialTextInvert};
  background: ${({theme:e})=>e.progress};
  clip-path: polygon(
    0 0,
    ${({value:e=0})=>e}% 0,
    ${({value:e=0})=>e}% 100%,
    0 100%
  );
  transition: 0.4s linear clip-path;
`,dc=p.div`
  width: calc(100% - 6px);
  height: calc(100% - 8px);
  position: absolute;
  left: 3px;
  top: 4px;
  box-sizing: border-box;
  display: inline-flex;
`,$s=17,pc=p.span`
  display: inline-block;
  width: ${$s}px;
  box-sizing: border-box;
  height: 100%;
  background: ${({theme:e})=>e.progress};
  border-color: ${({theme:e})=>e.material};
  border-width: 0px 1px;
  border-style: solid;
`,tn=(0,ve.forwardRef)(({hideValue:e=!1,shadow:t=!0,value:o,variant:r="default",...n},a)=>{let s=e?null:`${o}%`,i=(0,ve.useRef)(null),[l,c]=(0,ve.useState)([]),b=(0,ve.useCallback)(()=>{if(!i.current||o===void 0)return;let d=i.current.getBoundingClientRect().width,h=Math.round(o/100*d/$s);c(Array.from({length:h}))},[o]);return(0,ve.useEffect)(()=>(b(),window.addEventListener("resize",b),()=>window.removeEventListener("resize",b)),[b]),ve.default.createElement(sc,{"aria-valuenow":o!==void 0?Math.round(o):void 0,ref:a,role:"progressbar",variant:r,...n},ve.default.createElement(ic,{variant:r,shadow:t},r==="default"?ve.default.createElement(ve.default.Fragment,null,ve.default.createElement(lc,{"data-testid":"defaultProgress1"},s),ve.default.createElement(cc,{"data-testid":"defaultProgress2",value:o},s)):ve.default.createElement(dc,{ref:i,"data-testid":"tileProgress"},l.map((d,h)=>ve.default.createElement(pc,{key:h})))))});tn.displayName="ProgressBar";var lt=O(N(),1);var Es=k`
  width: ${Le}px;
  height: ${Le}px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: space-around;
  margin-right: 0.5rem;
`,uc=p(xe)`
  ${Es}
  background: ${({$disabled:e,theme:t})=>e?t.material:t.canvas};

  &:before {
    content: '';
    position: absolute;
    left: 0px;
    top: 0px;
    width: calc(100% - 4px);
    height: calc(100% - 4px);
    border-radius: 50%;
    box-shadow: none;
  }
`,fc=p.div`
  ${Oe()}
  ${Es}
  outline: none;
  background: ${({$disabled:e,theme:t})=>e?t.flatLight:t.canvas};
  &:before {
    content: '';
    display: inline-block;
    position: absolute;
    top: 0;
    left: 0;
    width: calc(100% - 4px);
    height: calc(100% - 4px);
    border: 2px solid ${({theme:e})=>e.flatDark};
    border-radius: 50%;
  }
`,mc=p.span.attrs(()=>({"data-testid":"checkmarkIcon"}))`
  position: absolute;
  content: '';
  display: inline-block;
  top: 50%;
  left: 50%;
  width: 6px;
  height: 6px;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: ${e=>e.$disabled?e.theme.checkmarkDisabled:e.theme.checkmark};
`,hc={flat:fc,default:uc},Cs=(0,lt.forwardRef)(({checked:e,className:t="",disabled:o=!1,label:r="",onChange:n,style:a={},variant:s="default",...i},l)=>{let c=hc[s];return lt.default.createElement(_t,{$disabled:o,className:t,style:a},lt.default.createElement(c,{$disabled:o,role:"presentation"},e&&lt.default.createElement(mc,{$disabled:o,variant:s})),lt.default.createElement(Nt,{disabled:o,onChange:o?void 0:n,readOnly:o,type:"radio",checked:e,ref:l,...i}),r&&lt.default.createElement(Mt,null,r))});Cs.displayName="Radio";var fe=O(N(),1);var ct=O(N(),1),bc=typeof window<"u"?ct.useLayoutEffect:ct.useEffect;function dt(e){let t=ct.useRef(e);return bc(()=>{t.current=e}),ct.useCallback((...o)=>(0,t.current)(...o),[])}var Ts=O(N(),1);function Rs(e,t){typeof e=="function"?e(t):e&&(e.current=t)}function on(e,t){return(0,Ts.useMemo)(()=>e==null&&t==null?null:o=>{Rs(e,o),Rs(t,o)},[e,t])}var Ps=O(N(),1),Is=O(si(),1),Yo=!0,nn=!1,Ds,gc={text:!0,search:!0,url:!0,tel:!0,email:!0,password:!0,number:!0,date:!0,month:!0,week:!0,time:!0,datetime:!0,"datetime-local":!0};function yc(e){if("type"in e){let{type:t,tagName:o}=e;if(o==="INPUT"&&gc[t]&&!e.readOnly||o==="TEXTAREA"&&!e.readOnly)return!0}return!!("isContentEditable"in e&&e.isContentEditable)}function xc(e){e.metaKey||e.altKey||e.ctrlKey||(Yo=!0)}function rn(){Yo=!1}function vc(){this.visibilityState==="hidden"&&nn&&(Yo=!0)}function wc(e){e.addEventListener("keydown",xc,!0),e.addEventListener("mousedown",rn,!0),e.addEventListener("pointerdown",rn,!0),e.addEventListener("touchstart",rn,!0),e.addEventListener("visibilitychange",vc,!0)}function kc(e){let{target:t}=e;try{return t.matches(":focus-visible")}catch{}return Yo||yc(t)}function Ac(){nn=!0,window.clearTimeout(Ds),Ds=window.setTimeout(()=>{nn=!1},100)}function Bs(){let e=(0,Ps.useCallback)(t=>{let o=(0,Is.findDOMNode)(t);o!=null&&wc(o.ownerDocument)},[]);return{isFocusVisible:kc,onBlurVisible:Ac,ref:e}}function Sc(e,t,o){return(o-t)*e+t}function er(e,t){if(t!==void 0&&"changedTouches"in e){for(let o=0;o<e.changedTouches.length;o+=1){let r=e.changedTouches[o];if(r.identifier===t)return{x:r.clientX,y:r.clientY}}return!1}return"clientX"in e?{x:e.clientX,y:e.clientY}:!1}function tr(e){return e&&e.ownerDocument||document}function $c(e,t){var o;let{index:r}=(o=e.reduce((n,a,s)=>{let i=Math.abs(t-a);return n===null||i<n.distance||i===n.distance?{distance:i,index:s}:n},null))!==null&&o!==void 0?o:{};return r??-1}var Ec=p.div`
  display: inline-block;
  position: relative;
  touch-action: none;
  &:before {
    content: '';
    display: inline-block;
    position: absolute;
    top: -2px;
    left: -15px;
    width: calc(100% + 30px);
    height: ${({hasMarks:e})=>e?"41px":"39px"};
    ${({isFocused:e,theme:t})=>e&&`
        outline: 2px dotted ${t.materialText};
        `}
  }

  ${({orientation:e,size:t})=>e==="vertical"?k`
          height: ${t};
          margin-right: 1.5rem;
          &:before {
            left: -6px;
            top: -15px;
            height: calc(100% + 30px);
            width: ${({hasMarks:o})=>o?"41px":"39px"};
          }
        `:k`
          width: ${t};
          margin-bottom: 1.5rem;
          &:before {
            top: -2px;
            left: -15px;
            width: calc(100% + 30px);
            height: ${({hasMarks:o})=>o?"41px":"39px"};
          }
        `}

  pointer-events: ${({$disabled:e})=>e?"none":"auto"};
`,Os=()=>k`
  position: absolute;
  ${({orientation:e})=>e==="vertical"?k`
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          height: 100%;
          width: 8px;
        `:k`
          left: 0;
          top: 50%;
          transform: translateY(-50%);
          height: 8px;
          width: 100%;
        `}
`,Cc=p(xe)`
  ${Os()}
`,Rc=p(xe)`
  ${Os()}

  border-left-color: ${({theme:e})=>e.flatLight};
  border-top-color: ${({theme:e})=>e.flatLight};
  border-right-color: ${({theme:e})=>e.canvas};
  border-bottom-color: ${({theme:e})=>e.canvas};
  &:before {
    border-left-color: ${({theme:e})=>e.flatDark};
    border-top-color: ${({theme:e})=>e.flatDark};
    border-right-color: ${({theme:e})=>e.flatLight};
    border-bottom-color: ${({theme:e})=>e.flatLight};
  }
`,Tc=p.span`
  position: relative;
  ${({orientation:e})=>e==="vertical"?k`
          width: 32px;
          height: 18px;
          right: 2px;
          transform: translateY(-50%);
        `:k`
          height: 32px;
          width: 18px;
          top: 2px;
          transform: translateX(-50%);
        `}
  ${({variant:e})=>e==="flat"?k`
          ${Oe()}
          outline: 2px solid ${({theme:t})=>t.flatDark};
          background: ${({theme:t})=>t.flatLight};
        `:k`
          ${ge()}
          ${ee()}
          &:focus {
            outline: none;
          }
        `}
    ${({$disabled:e,theme:t})=>e&&We({mainColor:t.material,secondaryColor:t.borderLightest})}
`,Vt=6,Dc=p.span`
  display: inline-block;
  position: absolute;

  ${({orientation:e})=>e==="vertical"?k`
          right: ${-Vt-2}px;
          bottom: 0px;
          transform: translateY(1px);
          width: ${Vt}px;
          border-bottom: 2px solid ${({theme:t})=>t.materialText};
        `:k`
          bottom: ${-Vt}px;
          height: ${Vt}px;
          transform: translateX(-1px);
          border-left: 1px solid ${({theme:t})=>t.materialText};
          border-right: 1px solid ${({theme:t})=>t.materialText};
        `}

  color:  ${({theme:e})=>e.materialText};
  ${({$disabled:e,theme:t})=>e&&k`
      ${ye()}
      box-shadow: 1px 1px 0px ${t.materialTextDisabledShadow};
      border-color: ${t.materialTextDisabled};
    `}
`,Pc=p.div`
  position: absolute;
  bottom: 0;
  left: 0;
  line-height: 1;
  font-size: 0.875rem;

  ${({orientation:e})=>e==="vertical"?k`
          transform: translate(${Vt+2}px, ${Vt+1}px);
        `:k`
          transform: translate(-0.5ch, calc(100% + 2px));
        `}
`,Ls=(0,fe.forwardRef)(({defaultValue:e,disabled:t=!1,marks:o=!1,max:r=100,min:n=0,name:a,onChange:s,onChangeCommitted:i,onMouseDown:l,orientation:c="horizontal",size:b="100%",step:d=1,value:h,variant:S="default",...g},w)=>{let m=S==="flat"?Rc:Cc,$=c==="vertical",[u=n,R]=$e({defaultValue:e,onChange:s??i,value:h}),{isFocusVisible:x,onBlurVisible:f,ref:C}=Bs(),[D,I]=(0,fe.useState)(!1),q=(0,fe.useRef)(),ae=(0,fe.useRef)(null),te=on(C,q),U=on(w,te),K=dt(_=>{x(_)&&I(!0)}),G=dt(()=>{D!==!1&&(I(!1),f())}),P=(0,fe.useRef)(),oe=(0,fe.useMemo)(()=>o===!0&&Number.isFinite(d)?[...Array(Math.round((r-n)/d)+1)].map((_,B)=>({label:void 0,value:n+d*B})):Array.isArray(o)?o:[],[o,r,n,d]),F=dt(_=>{let B=(r-n)/10,X=oe.map(re=>re.value),J=X.indexOf(u),H=0;switch(_.key){case"Home":H=n;break;case"End":H=r;break;case"PageUp":d&&(H=u+B);break;case"PageDown":d&&(H=u-B);break;case"ArrowRight":case"ArrowUp":d?H=u+d:H=X[J+1]||X[X.length-1];break;case"ArrowLeft":case"ArrowDown":d?H=u-d:H=X[J-1]||X[0];break;default:return}_.preventDefault(),d&&(H=Kr(H,d,n)),H=je(H,n,r),R(H),I(!0),s?.(H),i?.(H)}),M=(0,fe.useCallback)(_=>{if(!q.current)return 0;let B=q.current.getBoundingClientRect(),X;$?X=(B.bottom-_.y)/B.height:X=(_.x-B.left)/B.width;let J;if(J=Sc(X,n,r),d)J=Kr(J,d,n);else{let H=oe.map(A=>A.value),re=$c(H,J);J=H[re]}return J=je(J,n,r),J},[oe,r,n,d,$]),Q=dt(_=>{var B;let X=er(_,P.current);if(!X)return;let J=M(X);(B=ae.current)===null||B===void 0||B.focus(),R(J),I(!0),s?.(J)}),T=dt(_=>{let B=er(_,P.current);if(!B)return;let X=M(B);i?.(X),P.current=void 0;let J=tr(q.current);J.removeEventListener("mousemove",Q),J.removeEventListener("mouseup",T),J.removeEventListener("touchmove",Q),J.removeEventListener("touchend",T)}),j=dt(_=>{var B;l?.(_),_.preventDefault(),(B=ae.current)===null||B===void 0||B.focus(),I(!0);let X=er(_,P.current);if(X){let H=M(X);R(H),s?.(H)}let J=tr(q.current);J.addEventListener("mousemove",Q),J.addEventListener("mouseup",T)}),se=dt(_=>{var B;_.preventDefault();let X=_.changedTouches[0];X!=null&&(P.current=X.identifier),(B=ae.current)===null||B===void 0||B.focus(),I(!0);let J=er(_,P.current);if(J){let re=M(J);R(re),s?.(re)}let H=tr(q.current);H.addEventListener("touchmove",Q),H.addEventListener("touchend",T)});return(0,fe.useEffect)(()=>{let{current:_}=q;_?.addEventListener("touchstart",se);let B=tr(_);return()=>{_?.removeEventListener("touchstart",se),B.removeEventListener("mousemove",Q),B.removeEventListener("mouseup",T),B.removeEventListener("touchmove",Q),B.removeEventListener("touchend",T)}},[T,Q,se]),fe.default.createElement(Ec,{$disabled:t,hasMarks:!!oe.length,isFocused:D,onMouseDown:j,orientation:c,ref:U,size:Te(b),...g},fe.default.createElement("input",{disabled:t,name:a,type:"hidden",value:u??0}),oe&&oe.map(_=>fe.default.createElement(Dc,{$disabled:t,"data-testid":"tick",key:_.value/(r-n)*100,orientation:c,style:{[$?"bottom":"left"]:`${(_.value-n)/(r-n)*100}%`}},_.label&&fe.default.createElement(Pc,{"aria-hidden":!0,"data-testid":"mark",orientation:c},_.label))),fe.default.createElement(m,{orientation:c,variant:S}),fe.default.createElement(Tc,{$disabled:t,"aria-disabled":t?!0:void 0,"aria-orientation":c,"aria-valuemax":r,"aria-valuemin":n,"aria-valuenow":u,onBlur:G,onFocus:K,onKeyDown:F,orientation:c,ref:ae,role:"slider",style:{[$?"bottom":"left"]:`${($?-100:0)+100*(u-n)/(r-n)}%`},tabIndex:t?void 0:0,variant:S}))});Ls.displayName="Slider";var yo=O(N(),1);var or=O(N(),1);var Ic=p.tbody`
  background: ${({theme:e})=>e.canvas};
  display: table-row-group;
  box-shadow: ${to};
  overflow-y: auto;
`,an=(0,or.forwardRef)(function({children:t,...o},r){return or.default.createElement(Ic,{ref:r,...o},t)});an.displayName="TableBody";var rr=O(N(),1);var Bc=p.td`
  padding: 0 8px;
`,sn=(0,rr.forwardRef)(function({children:t,...o},r){return rr.default.createElement(Bc,{ref:r,...o},t)});sn.displayName="TableDataCell";var nr=O(N(),1);var Oc=p.thead`
  display: table-header-group;
`,ln=(0,nr.forwardRef)(function({children:t,...o},r){return nr.default.createElement(Oc,{ref:r,...o},t)});ln.displayName="TableHead";var go=O(N(),1);var Lc=p.th`
  position: relative;
  padding: 0 8px;
  display: table-cell;
  vertical-align: inherit;
  background: ${({theme:e})=>e.material};
  cursor: default;
  user-select: none;
  &:before {
    box-sizing: border-box;
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    ${ee()}

    border-left: none;
    border-top: none;
  }
  ${({$disabled:e})=>!e&&k`
      &:active {
        &:before {
          ${ee({invert:!0,style:"window"})}
          border-left: none;
          border-top: none;
          padding-top: 2px;
        }

        & > div {
          position: relative;
          top: 2px;
        }
      }
    `}

  color: ${({theme:e})=>e.materialText};
  ${({$disabled:e})=>e&&ye()}
  &:hover {
    color: ${({theme:e})=>e.materialText};
    ${({$disabled:e})=>e&&ye()}
  }
`,cn=(0,go.forwardRef)(function({disabled:t=!1,children:o,onClick:r,onTouchStart:n=Re,sort:a,...s},i){let l=a==="asc"?"ascending":a==="desc"?"descending":void 0;return go.default.createElement(Lc,{$disabled:t,"aria-disabled":t,"aria-sort":l,onClick:t?void 0:r,onTouchStart:t?void 0:n,ref:i,...s},go.default.createElement("div",null,o))});cn.displayName="TableHeadCell";var ar=O(N(),1);var Nc=p.tr`
  color: inherit;
  display: table-row;
  height: calc(${ie.md} - 2px);
  line-height: calc(${ie.md} - 2px);
  vertical-align: middle;
  outline: none;

  color: ${({theme:e})=>e.canvasText};
  &:hover {
    background: ${({theme:e})=>e.hoverBackground};
    color: ${({theme:e})=>e.canvasTextInvert};
  }
`,dn=(0,ar.forwardRef)(function({children:t,...o},r){return ar.default.createElement(Nc,{ref:r,...o},t)});dn.displayName="TableRow";var _c=p.table`
  display: table;
  width: 100%;
  border-collapse: collapse;
  border-spacing: 0;
  font-size: 1rem;
`,Mc=p(xe)`
  &:before {
    box-shadow: none;
  }
`,Ns=(0,yo.forwardRef)(({children:e,...t},o)=>yo.default.createElement(Mc,null,yo.default.createElement(_c,{ref:o,...t},e)));Ns.displayName="Table";var Ge=O(N(),1);var sr=O(N(),1);var Vc=p.button`
  ${ge()}
  ${ee()}
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  height: ${ie.md};
  line-height: ${ie.md};
  padding: 0 8px;
  border-bottom: none;
  border-top-left-radius: 5px;
  border-top-right-radius: 5px;
  margin: 0 0 -2px 0;
  cursor: default;
  color: ${({theme:e})=>e.materialText};
  user-select: none;
  font-family: inherit;
  &:focus:after,
  &:active:after {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    ${Ve}
    outline-offset: -6px;
  }
  ${e=>e.selected&&`
    z-index: 1;
    height: calc(${ie.md} + 4px);
    top: -4px;
    margin-bottom: -6px;
    padding: 0 16px;
    margin-left: -8px;
    &:not(:last-child) {
      margin-right: -8px;
    }
  `}
  &:before {
    content: '';
    position: absolute;
    width: calc(100% - 4px);
    height: 6px;
    background: ${({theme:e})=>e.material};
    bottom: -4px;
    left: 2px;
  }
`,pn=(0,sr.forwardRef)(({value:e,onClick:t,selected:o=!1,children:r,...n},a)=>sr.default.createElement(Vc,{"aria-selected":o,selected:o,onClick:s=>t?.(e,s),ref:a,role:"tab",...n},r));pn.displayName="Tab";var ir=O(N(),1);var jc=p.div`
  ${ge()}
  ${ee()}
  position: relative;
  display: block;
  height: 100%;
  padding: 16px;
  font-size: 1rem;
`,un=(0,ir.forwardRef)(({children:e,...t},o)=>ir.default.createElement(jc,{ref:o,...t},e));un.displayName="TabBody";var Uc=p.div`
  position: relative;
  ${({isMultiRow:e,theme:t})=>e&&`
  button {
    flex-grow: 1;
  }
  button:last-child:before {
    border-right: 2px solid ${t.borderDark};
  }
  `}
`,Gc=p.div.attrs(()=>({"data-testid":"tab-row"}))`
  position: relative;
  display: flex;
  flex-wrap: no-wrap;
  text-align: left;
  left: 8px;
  width: calc(100% - 8px);

  &:not(:first-child):before {
    content: '';
    position: absolute;
    right: 0;
    left: 0;
    height: 100%;
    border-right: 2px solid ${({theme:e})=>e.borderDarkest};
    border-left: 2px solid ${({theme:e})=>e.borderLightest};
  }
`;function Hc(e,t){let o=[];for(let r=t;r>0;r-=1)o.push(e.splice(0,Math.ceil(e.length/r)));return o}var _s=(0,Ge.forwardRef)(({value:e,onChange:t=Re,children:o,rows:r=1,...n},a)=>{let s=(0,Ge.useMemo)(()=>{var i;let l=(i=Ge.default.Children.map(o,d=>{if(!Ge.default.isValidElement(d))return null;let h={selected:d.props.value===e,onClick:t};return Ge.default.cloneElement(d,h)}))!==null&&i!==void 0?i:[],c=Hc(l,r).map((d,h)=>({key:h,tabs:d})),b=c.findIndex(d=>d.tabs.some(h=>h.props.selected));return c.push(c.splice(b,1)[0]),c},[o,t,r,e]);return Ge.default.createElement(Uc,{...n,isMultiRow:r>1,role:"tablist",ref:a},s.map(i=>Ge.default.createElement(Gc,{key:i.key},i.tabs)))});_s.displayName="Tabs";var Ze=O(N(),1);var Kc=["blur","focus"],Fc=["click","contextmenu","doubleclick","drag","dragend","dragenter","dragexit","dragleave","dragover","dragstart","drop","mousedown","mouseenter","mouseleave","mousemove","mouseout","mouseover","mouseup"];function fn(e){return"nativeEvent"in e&&Kc.includes(e.type)}function mn(e){return"nativeEvent"in e&&Fc.includes(e.type)}var Jc={top:`top: -4px;
        left: 50%;
        transform: translate(-50%, -100%);`,bottom:`bottom: -4px;
           left: 50%;
           transform: translate(-50%, 100%);`,left:`left: -4px;
         top: 50%;
         transform: translate(-100%, -50%);`,right:`right: -4px;
          top: 50%;
          transform: translate(100%, -50%);`},Wc=p.span`
  position: absolute;

  z-index: 1;
  display: ${e=>e.show?"block":"none"};
  padding: 4px;
  border: 2px solid ${({theme:e})=>e.borderDarkest};
  background: ${({theme:e})=>e.tooltip};
  box-shadow: ${eo};
  text-align: center;
  font-size: 1rem;
  ${e=>Jc[e.position]}
`,zc=p.div`
  position: relative;
  display: inline-block;
  white-space: nowrap;
`,Ms=(0,Ze.forwardRef)(({className:e,children:t,disableFocusListener:o=!1,disableMouseListener:r=!1,enterDelay:n=1e3,leaveDelay:a=0,onBlur:s,onClose:i,onFocus:l,onMouseEnter:c,onMouseLeave:b,onOpen:d,style:h,text:S,position:g="top",...w},m)=>{let[$,u]=(0,Ze.useState)(!1),[R,x]=(0,Ze.useState)(),[f,C]=(0,Ze.useState)(),D=!o,I=!r,q=M=>{window.clearTimeout(R),window.clearTimeout(f);let Q=window.setTimeout(()=>{u(!0),d?.(M)},n);x(Q)},ae=M=>{M.persist(),fn(M)?l?.(M):mn(M)&&c?.(M),q(M)},te=M=>{window.clearTimeout(R),window.clearTimeout(f);let Q=window.setTimeout(()=>{u(!1),i?.(M)},a);C(Q)},U=M=>{M.persist(),fn(M)?s?.(M):mn(M)&&b?.(M),te(M)},K=D?U:void 0,G=D?ae:void 0,P=I?ae:void 0,oe=I?U:void 0,F=D?0:void 0;return Ze.default.createElement(zc,{"data-testid":"tooltip-wrapper",onBlur:K,onFocus:G,onMouseEnter:P,onMouseLeave:oe,tabIndex:F},Ze.default.createElement(Wc,{className:e,"data-testid":"tooltip",position:g,ref:m,show:$,style:h,...w},S),t)});Ms.displayName="Tooltip";var we=O(N(),1);var hn=p(Mt)`
  white-space: nowrap;
`,Gs=k`
  :focus {
    outline: none;
  }

  ${({$disabled:e})=>e?"cursor: default;":k`
          cursor: pointer;

          :focus {
            ${hn} {
              background: ${({theme:t})=>t.hoverBackground};
              color: ${({theme:t})=>t.materialTextInvert};
              outline: 2px dotted ${({theme:t})=>t.focusSecondary};
            }
          }
        `}
`,Xc=p.ul`
  position: relative;
  isolation: isolate;

  ${({isRootLevel:e})=>e&&k`
      &:before {
        content: '';
        position: absolute;
        top: 20px;
        bottom: 0;
        left: 5.5px;
        width: 1px;
        border-left: 2px dashed ${({theme:t})=>t.borderDark};
      }
    `}

  ul {
    padding-left: 19.5px;
  }

  li {
    position: relative;

    &:before {
      content: '';
      position: absolute;
      top: 17.5px;
      left: 5.5px;
      width: 22px;
      border-top: 2px dashed ${({theme:e})=>e.borderDark};
      font-size: 12px;
    }
  }
`,Qc=p.li`
  position: relative;
  padding-left: ${({hasItems:e})=>e?"0":"13px"};

  ${({isRootLevel:e})=>e?k`
          &:last-child {
            &:after {
              content: '';
              position: absolute;
              top: 19.5px;
              left: 1px;
              bottom: 0;
              width: 10px;
              background: ${({theme:t})=>t.material};
            }
          }
        `:k`
          &:last-child {
            &:after {
              content: '';
              position: absolute;
              z-index: 1;
              top: 19.5px;
              bottom: 0;
              left: 1.5px;
              width: 10px;
              background: ${({theme:t})=>t.material};
            }
          }
        `}

  & > details > ul {
    &:after {
      content: '';
      position: absolute;
      top: -18px;
      bottom: 0;
      left: 25px;
      border-left: 2px dashed ${({theme:e})=>e.borderDark};
    }
  }
`,Zc=p.details`
  position: relative;
  z-index: 2;

  &[open] > summary:before {
    content: '-';
  }
`,qc=p.summary`
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  color: ${({theme:e})=>e.materialText};
  user-select: none;
  padding-left: 18px;
  ${Gs};

  &::-webkit-details-marker {
    display: none;
  }

  &:before {
    content: '+';
    position: absolute;
    left: 0;
    display: block;
    width: 8px;
    height: 9px;
    border: 2px solid #808080;
    padding-left: 1px;
    background-color: #fff;
    line-height: 8px;
    text-align: center;
  }
`,Vs=p(_t)`
  position: relative;
  z-index: 1;
  background: none;
  border: 0;
  font-family: inherit;
  padding-top: 8px;
  padding-bottom: 8px;
  margin: 0;
  ${Gs};
`,Yc=p.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  margin-right: 6px;
`;function js(e,t){return e.includes(t)?e.filter(o=>o!==t):[...e,t]}function Us(e){e.preventDefault()}function Hs({className:e,disabled:t,expanded:o,innerRef:r,level:n,select:a,selected:s,style:i,tree:l=[]}){let c=n===0,b=(0,we.useCallback)(d=>{var h,S;let g=!!(d.items&&d.items.length>0),w=o.includes(d.id),m=(h=t||d.disabled)!==null&&h!==void 0?h:!1,$=m?Us:f=>a(f,d),u=m?Us:f=>a(f,d),R=s===d.id,x=we.default.createElement(Yc,{"aria-hidden":!0},d.icon);return we.default.createElement(Qc,{key:d.label,isRootLevel:c,role:"treeitem","aria-expanded":w,"aria-selected":R,hasItems:g},g?we.default.createElement(Zc,{open:w},we.default.createElement(qc,{onClick:$,$disabled:m},we.default.createElement(Vs,{$disabled:m},x,we.default.createElement(hn,null,d.label))),w&&we.default.createElement(Hs,{className:e,disabled:m,expanded:o,level:n+1,select:a,selected:s,style:i,tree:(S=d.items)!==null&&S!==void 0?S:[]})):we.default.createElement(Vs,{as:"button",$disabled:m,onClick:u},x,we.default.createElement(hn,null,d.label)))},[e,t,o,c,n,a,s,i]);return we.default.createElement(Xc,{className:c?e:void 0,style:c?i:void 0,ref:c?r:void 0,role:c?"tree":"group",isRootLevel:c},l.map(b))}function ed({className:e,defaultExpanded:t=[],defaultSelected:o,disabled:r=!1,expanded:n,onNodeSelect:a,onNodeToggle:s,selected:i,style:l,tree:c=[]},b){let[d,h]=$e({defaultValue:t,onChange:s,onChangePropName:"onNodeToggle",value:n,valuePropName:"expanded"}),[S,g]=$e({defaultValue:o,onChange:a,onChangePropName:"onNodeSelect",value:i,valuePropName:"selected"}),w=(0,we.useCallback)((u,R)=>{if(s){let x=js(d,R);s(u,x)}h(x=>js(x,R))},[d,s,h]),m=(0,we.useCallback)((u,R)=>{g(R),a&&a(u,R)},[a,g]),$=(0,we.useCallback)((u,R)=>{u.preventDefault(),m(u,R.id),R.items&&R.items.length&&w(u,R.id)},[m,w]);return we.default.createElement(Hs,{className:e,disabled:r,expanded:d,level:0,innerRef:b,select:$,selected:S,style:l,tree:c})}var bn=(0,we.forwardRef)(ed);bn.displayName="TreeView";var E=O($t()),td=(0,ue.lazy)(()=>import("./Board-7PQB7FMS.js"));function Ks({title:e,close:t,children:o,large:r=!1}){let n=(0,ue.useRef)();return(0,ue.useEffect)(()=>{let a=document.activeElement;return n.current?.focus(),()=>a?.focus?.({preventScroll:!0})},[]),(0,E.jsx)("div",{className:"tw-shade",onPointerDown:a=>{a.target===a.currentTarget&&t()},children:(0,E.jsxs)(mo,{className:"tw-dialog"+(r?" wide":""),role:"dialog","aria-label":e,"aria-modal":"true",ref:n,tabIndex:-1,onKeyDown:a=>{if(a.key!=="Tab")return;let s=[...n.current.querySelectorAll("button:enabled,input:enabled,select:enabled")];a.shiftKey&&(a.target===s[0]||a.target===n.current)&&(a.preventDefault(),s.at(-1)?.focus()),!a.shiftKey&&a.target===s.at(-1)&&(a.preventDefault(),s[0]?.focus())},children:[(0,E.jsxs)("header",{children:[(0,E.jsx)(ut,{name:"trench",size:19}),e,(0,E.jsx)("button",{"aria-label":"Dismiss",onClick:t,children:"\xD7"})]}),(0,E.jsx)("div",{className:"tw-content",children:o})]})})}var xo=_n();function Fs({rosters:e,apply:t}){let[o,r]=(0,ue.useState)(0),[n,a]=(0,ue.useState)(e),s=n[o],i=et(o,s),l=d=>a(n.map((h,S)=>S===o?d:h)),c=(d,h)=>l(s.map((S,g)=>d!==g?S:{...S,...h})),b=Me("history",[]);return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)("div",{className:"tw-row",children:[Ce.map((d,h)=>(0,E.jsx)("button",{"aria-pressed":h===o,onClick:()=>r(h),children:d},d)),(0,E.jsxs)("strong",{children:[s.reduce((d,h)=>d+Ar(h),0)," / ",Gn," ducats"]})]}),(0,E.jsx)("p",{children:"Recruit six models. Changing a role resets that slot\u2019s equipment. Name your models to track their service."}),(0,E.jsx)("div",{className:"tw-recruits",children:s.map((d,h)=>{let S=xo[d.profile],g=Gr(b,{name:S.name,nick:d.nick,id:h+6*o,side:o}),w=(o?"H":"P")+(h+1);return(0,E.jsxs)("div",{className:"tw-slot",children:[(0,E.jsx)("b",{children:w}),(0,E.jsx)("select",{"aria-label":w+" role",value:d.profile,disabled:!h,onChange:m=>{let $=Number(m.target.value),{gun:u,blade:R,armour:x}=xo[$];c(h,{profile:$,gun:u,blade:R,armour:x})},children:kr[o].filter(m=>h?m!==o*6:m===o*6).map(m=>(0,E.jsx)("option",{value:m,children:xo[m].name},m))}),(0,E.jsx)("input",{"aria-label":w+" name",placeholder:"Name",value:d.nick,maxLength:16,onChange:m=>c(h,{nick:m.target.value})}),(0,E.jsx)("select",{"aria-label":w+" ranged weapon",value:d.gun,onChange:m=>c(h,{gun:m.target.value}),children:jn(S).map(m=>(0,E.jsx)("option",{value:m,children:Et[m].name},m))}),(0,E.jsx)("select",{"aria-label":w+" melee weapon",value:d.blade,onChange:m=>c(h,{blade:m.target.value}),children:Un.filter(m=>!S.nun||m!=="Bayonet").map(m=>(0,E.jsx)("option",{children:m},m))}),(0,E.jsx)("select",{"aria-label":w+" armour",value:d.armour,onChange:m=>c(h,{armour:Number(m.target.value)}),children:(S.id===7?[2]:h?[0,1]:[0,1,2]).map(m=>(0,E.jsx)("option",{value:m,children:["Unarmoured","Standard","Reinforced"][m]},m))}),(0,E.jsxs)("span",{children:[Ar(d)," d \xB7 ",g.xp," XP"]})]},h)})}),(0,E.jsx)("p",{role:"status",children:i||et(1-o,n[1])||"Both warbands are ready."}),(0,E.jsxs)("div",{className:"tw-row",children:[(0,E.jsx)("button",{onClick:()=>l(ft(o)),children:"Reset faction"}),(0,E.jsx)("button",{className:"default",disabled:!!i||!!et(1-o,n[1]),onClick:()=>t(n),children:"Save warbands"})]})]})}function Js({map:e,apply:t}){let[o,r]=(0,ue.useState)(e),[n,a]=(0,ue.useState)("cover"),[s,i]=(0,ue.useState)(!1),[l,c]=(0,ue.useState)(""),b=gr(o);function d(h){let S=[...o,{kind:n,vertical:s,x:Math.round(h.x),y:Math.round(h.y)}],g={wall:"walls",cover:"parapets",crater:"craters"}[n];if(gr(S)[g].length===b[g].length)return c("Outside the placement area or overlapping craters.");c(""),r(S)}return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsxs)("div",{className:"tw-row",children:[["cover","wall","crater"].map((h,S)=>(0,E.jsx)("button",{"aria-pressed":h===n,onClick:()=>a(h),children:["Sandbags","Ruined wall","Crater"][S]},h)),(0,E.jsx)("button",{disabled:n==="crater","aria-pressed":s,onClick:()=>i(!s),children:"Vertical"}),(0,E.jsx)("button",{disabled:!o.length,onClick:()=>r(o.slice(0,-1)),children:"Undo"})]}),(0,E.jsx)("p",{children:"Click to add terrain on a 1\u2033 grid, at least 3\u2033 from the edge. Walls stay in the middle 18\u2033. The host supplies the layout."}),(0,E.jsx)("div",{className:"tw-editor",children:(0,E.jsx)(ue.Suspense,{fallback:"Setting the table\u2026",children:(0,E.jsx)(td,{s:{terrain:b,units:[],phase:"edit"},editing:!0,ground:d})})}),(0,E.jsxs)("div",{className:"tw-row",children:[(0,E.jsx)("span",{children:l||o.length+" / 16 additions"}),(0,E.jsx)("button",{onClick:()=>{r([]),c("")},children:"Reset map"}),(0,E.jsx)("button",{className:"default",onClick:()=>t(o),children:"Save map"})]})]})}var od=[["Claim No Man\u2019s Land \xB7 pp. 132\u2013133","Both sides get six models. After each of four turns each ruin scores 1 VP for being within 1\u2033, or 2 VP if you have more bases wholly inside than enemies within 1\u2033. Both sides can score. Highest total wins. Equal totals draw."],["Starting a turn \xB7 pp. 4\u20135","The smaller force decides who goes first. Ties use a D6 roll-off. Pick any ready model. Its first order locks it in. Use actions once each in any order, then end activation. Players alternate until every model has acted. A failed risky action immediately ends the activation."],["Moving & measuring \xB7 pp. 5\u20138","Drag a model or choose Move and click a point. Confirm in the orders panel. Drag empty ground to rotate and tilt. Right-drag or Shift-drag to pan. Scroll to zoom. Ruler measures between points or base edges. Eye view looks along the selected target line."],["Movement & cover \xB7 pp. 6\u20138","Walk up to your speed. Dash is a separate risky move. Mud craters cost double. Walls block bases and sight. Sandbags can be crossed and give cover against attacks through them while touching the target. Only a charge can enter melee. Retreat grants each foe a free melee attack before you move."],["Combat \xB7 pp. 5\u201310","Shoot visible enemies in range. Cover and long range each subtract one die. Shooting into melee can hit your own side on 1\u20133. Charge a visible enemy within 12\u2033 instead of moving. Add D6 to speed, capped at 12\u2033. Only Assault weapons can shoot and charge in one activation. Fight within 1\u2033."],["Action rolls \xB7 p. 5","Roll two D6 plus the net modifier in extra dice. Keep the highest pair for positive modifiers, lowest for negative. A total of 7 succeeds. A 12 adds one injury die, or two with a sword or axe. The log shows every die. Grey dice were discarded."],["Blood & blessings \xB7 pp. 6, 9","Spend enemy blood to hinder their action or improve your injury roll. Bloodbath spends six blood (three on a down model) to sum three dice instead of two. Spend your blessings to aid an action or reduce incoming injury dice."],["Injuries \xB7 p. 9","Subtract armour from the injury total. 1 or less has no effect. 2\u20136 adds one blood. 7\u20138 also knocks the target down, adding two blood if already down. 9+ removes it. Down targets take an extra injury die. Models stand when activated and move at half speed."],["Morale \xB7 p. 10","When at least three of your six models are down or out at turn end, pass a 7+ morale roll or flee. The smaller force tests first. Elimination ends the match immediately."],["Specialists \xB7 pp. 22, 37, 40","A War Prophet ignores its first lethal wound, heals D3 blood within 6\u2033, and can risk a +2D sermon that advances nearby allies up to 3\u2033 toward the nearest visible foe. Nuns convert a blood to a blessing on activation and dash at +1D. A Heretic Priest treats its first lethal wound as Down and can risk moving any model within 12\u2033 by D6 in a chosen direction."],["Table conventions","Unofficial skirmish adaptation of the supplied Trench Crusade playtest v1.6 by Tuomas Pirinen, created by Mike Franchina. Uses fixed sides on a 48\u2033 mat, 12\u2033 deployment strips, six-slot 500-ducat forces, straight movement, centre-line sight and automatic reactions. No campaign injury chart, elevation, climbing, hidden charges or Glory deeds."],["House rules","Demolish, if enabled, replaces shooting with a 7+ test to remove one wall or sandbag section centred within 5\u2033. The objective footprint stays. Campaign service records give 1 XP per surviving model and per enemy taken out, with no combat bonuses."]],rd=[...Object.values(Et).map(e=>[e.name+" \xB7 "+e.range+"\u2033",(e.assault?"Assault. ":"")+(e.name.includes("hotgun")?"+1D to hit. Long range gives \u22121D to injury instead of to hit.":e.range===8?"No long-range penalty.":"Beyond 12\u2033 subtract one die to hit.")]),["Sword / axe","Melee \xB7 Critical. On a 12 add two injury dice."],["Trench club / bayonet","Melee \xB7 No extra modifiers."],["Armour","Standard subtracts 1 from injury totals. Reinforced subtracts 2."],...kr.flat().map(e=>xo[e]).map(e=>[e.name,Ce[e.side]+" \xB7 Move "+e.speed+"\u2033 \xB7 Ranged "+Ye(e.ranged)+"D \xB7 Melee "+Ye(e.melee)+"D"])];function Ws({gear:e}){let[t,o]=(0,ue.useState)(""),r=(e?rd:od).filter(n=>n.join(" ").toLowerCase().includes(t.toLowerCase()));return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)("input",{type:"search",placeholder:e?"Search weapons and models":"Search field manual",value:t,"aria-label":"Search",onChange:n=>o(n.target.value)}),(0,E.jsxs)("div",{className:"tw-paper",children:[!r.length&&"No matches.",r.map(([n,a])=>(0,E.jsxs)("section",{children:[(0,E.jsx)("h3",{children:n}),(0,E.jsx)("p",{children:a})]},n))]})]})}function zs({rosters:e}){let t=Me("history",[]);return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)("p",{children:"Service on this device \xB7 Last 60 battles. Survivors and enemy knockouts each earn 1 XP. Casualties return for the next game."}),(0,E.jsxs)("div",{className:"tw-paper",children:[Ce.map((o,r)=>{let n=t.filter(a=>a.sides.includes(r));return(0,E.jsxs)("section",{children:[(0,E.jsxs)("h3",{children:[o," \xB7 ",n.filter(a=>a.winner===r).length," wins in ",n.length," games"]}),e[r].map((a,s)=>{let i=xo[a.profile].name,l=Gr(t,{...a,name:i,side:r,id:s+6*r});return(0,E.jsxs)("p",{children:[s+1,". ",a.nick||i," \xB7 ",l.xp," XP \xB7 ",l.kills," kills \xB7 ",l.falls," casualties"]},s)})]},r)}),t.map(o=>(0,E.jsxs)("details",{children:[(0,E.jsxs)("summary",{children:[new Date(o.date).toLocaleDateString()," \xB7 ",Ce[o.winner]||"Draw"," \xB7 ",o.score.join(" / ")]}),(0,E.jsx)("p",{children:o.reason}),(0,E.jsx)(jt,{entries:o.log})]},o.key))]})]})}function jt({entries:e}){return(0,E.jsx)("div",{className:"tw-log",children:e.map(({turn:t,text:o,dice:r,kept:n},a)=>{let s=n?.slice()||[];return(0,E.jsxs)("div",{children:[(0,E.jsxs)("small",{children:["T",t]})," ",o," ",r?.map((i,l)=>{let c=s.indexOf(i);return c!==-1&&s.splice(c,1),(0,E.jsx)("b",{className:n&&c===-1?"discard":"",children:i},l)})]},a)})})}function gn({dice:e}){let t=(0,ue.useRef)("tray"+Math.random().toString(36).slice(2)),o=(0,ue.useRef)(null),[r,n]=(0,ue.useState)(!1);return(0,ue.useEffect)(()=>{let a=!1;return import("./dice-box-threejs.es-PZSBQPIJ.js").then(async({default:s})=>{if(a||!Hn)return;let i=new s("#"+t.current,{baseScale:38,strength:.7,theme_texture:"none",theme_material:"plastic"});i.resizeWorld=()=>{},o.current=i,await i.initialize(),a||n(!0)}).catch(()=>{}),()=>{a=!0;let s=o.current;s&&(s.running=!1,s.renderer&&(s.renderer.render=()=>{}),s.renderer?.dispose(),s.renderer?.forceContextLoss())}},[]),(0,ue.useEffect)(()=>{if(!r||!e?.length)return;let a=o.current;a.last_time=0,a.roll(e.length+"d6@"+e.join(",")).catch(()=>{})},[r,e]),(0,E.jsx)("div",{className:"tw-tray",id:t.current,"aria-label":"Dice tray",children:!r&&(0,E.jsx)("span",{children:e?.join(" \xB7 ")})})}function Xs({s:e,send:t,canPlay:o}){let[r,n]=(0,ue.useState)(0),[a,s]=(0,ue.useState)(null),i=e?.log.find(l=>l.dice)||a;return(0,E.jsxs)(E.Fragment,{children:[(0,E.jsx)("p",{children:"Roll 2D6 with bonus or penalty dice. Free rolls leave combat unchanged."}),(0,E.jsx)(gn,{dice:i?.dice}),(0,E.jsxs)("div",{className:"tw-row",children:[(0,E.jsx)("button",{disabled:r<=-6,onClick:()=>n(r-1),children:"\u2212"}),(0,E.jsxs)("b",{children:[Ye(r),"D"]}),(0,E.jsx)("button",{disabled:r>=6,onClick:()=>n(r+1),children:"+"}),(0,E.jsx)("button",{className:"default",disabled:!!e&&!o,onClick:()=>{if(e)t({mode:"dice",mod:r});else{let l=Nn(r);s({...l,text:"Free roll \xB7 "+l.total,turn:"\u2013"})}},children:"Roll dice"})]}),i&&(0,E.jsx)(jt,{entries:[i]}),e&&!o&&(0,E.jsx)("p",{children:"Only the player making the current decision can roll."})]})}var Ee=O(N());var v=O($t()),nd=(0,Ee.lazy)(()=>import("./Board-7PQB7FMS.js")),Qs={deploy:"Place the base inside your shaded 12\u2033 strip.",move:"Drag the figure or pick a destination.",dash:"Choose a destination. Failure ends activation.",retreat:"Move out of melee. Foes strike first.",charge:"Pick a visible enemy within 12\u2033. Move + D6.",shoot:"Select a visible enemy to fire on.",melee:"Select an enemy within 1\u2033.",heal:"Choose a wounded ally within 6\u2033. Heal D3.",rally:"Risk a +2D test to advance nearby allies up to 3\u2033.",puppet:"Select any model within 12\u2033, then a direction.",breach:"Select a marked wall or sandbag within 5\u2033."};function Zs({side:e}){return(0,v.jsx)("b",{className:"tw-player",style:{color:mr[e]},children:Ce[e]})}function ad({s:e,send:t,can:o}){let{key:r,unit:n,max:a}=e.pending,s=e.units[n],i=e.orders[0],l=Ln(s);return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("h3",{children:r==="ward"?"Spend blessings?":"Spend blood?"}),(0,v.jsxs)("p",{children:[s.tag," \xB7 ",s.name]}),(0,v.jsx)("p",{children:r==="wound"?"Add dice to the injury roll.":r==="ward"?"Subtract injury dice.":"Penalize "+wo[i.mode].toLowerCase()+" by one die per marker."}),o&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("div",{className:"tw-row",children:Array.from({length:a},(c,b)=>(0,v.jsxs)("button",{onClick:()=>t({mode:"spend",n:b+1}),children:[r==="wound"?"+":"\u2212",b+1,"D"]},b))}),r==="wound"&&l<=a&&(0,v.jsxs)("button",{onClick:()=>t({mode:"spend",n:l,bath:!0}),children:["Bloodbath \xB7 ",l," blood"]}),(0,v.jsx)("button",{onClick:()=>t({mode:"spend",n:0}),children:"Spend none"})]})]})}var Ys={id:null,mode:"",target:null,p:null,bless:0};function qs(e,t,o){let r=wr(e,e.units[t]);return{...Ys,id:t,mode:o||(r.includes("melee")?"melee":r.find(n=>n!=="end")||"")}}function sd({s:e,hidden:t}){let[o,r]=(0,Ee.useState)(null),n=e.log.find(a=>a.dice)?.rev;return(0,Ee.useEffect)(()=>{if(n!==e.rev||t)return;let a=e.log.filter(l=>l.rev===n&&l.dice).reverse(),s;function i(){r(a.shift()),s=setTimeout(a.length?i:()=>r(null),2250)}return i(),()=>{clearTimeout(s),r(null)}},[n,t]),(0,v.jsxs)("div",{className:"tw-toss"+(o&&!t?" show":""),children:[(0,v.jsx)(gn,{dice:o?.dice}),o&&(0,v.jsx)("div",{children:o.text})]})}function yn({s:e,online:t,send:o,panel:r,settings:n,rematch:a,leave:s,hidden:i}){let[l,c]=(0,Ee.useState)(Ys),[b,d]=(0,Ee.useState)(""),h=(0,Ee.useRef)(),S=Ct(e),g=!t||t.side===S,{id:w,mode:m,target:$,p:u,bless:R}=l,x=e.units[w],f=m==="breach"?In(e,$):e.units[$],C=g?wr(e,x):[],D=e.units.filter(T=>yr(e,T)),I=(T,j)=>{d(""),c(qs(e,T,j))};(0,Ee.useEffect)(()=>{e.active!==null?I(e.active):e.phase==="deploy"&&g?I(D[0]?.id):I(null)},[e.rev]),(0,Ee.useLayoutEffect)(()=>{let T=h.current,j=T?.querySelector(".tw-confirm");j?T.scrollTop=Math.max(0,j.offsetTop+j.offsetHeight-T.clientHeight+7):T&&(T.scrollTop=0)},[l,e.rev]);function q(T){let j=e.units[T];x&&C.length&&(["heal","puppet"].includes(m)||j.side!==S&&["charge","shoot","melee"].includes(m))?(d(""),c({...l,target:T,p:null})):x&&C.length&&j.side!==S&&(C.includes("shoot")||C.includes("melee"))?c({...l,mode:C.includes("melee")?"melee":"shoot",target:T,p:null}):e.active==null||!g||e.active===T?I(T):d("Finish the current activation first.")}function ae(T){if(!(!g||!br(T)))if(d(""),m==="breach"){let j=[...e.terrain.walls,...e.terrain.parapets],se=j.reduce((_,B,X)=>hr(T,B)<(_<0?2:hr(T,j[_]))?X:_,-1);c({...l,target:se})}else["move","dash","retreat","deploy","puppet"].includes(m)?c({...l,p:T}):e.active===null?I(null):c({...l,target:null,p:null})}function te(T,j){if(g&&br(j)){let se=w===T&&["move","retreat","dash"].includes(m)?l:qs(e,T,"move");c({...se,p:j}),d("")}}let U=!!(u||f||m==="rally"),K=U?Vn(e,l):"",G=f&&x&&["shoot","melee"].includes(m)&&Mn({...x,down:!1},f,m,e.terrain),P=e.phase==="over",oe=e.phase==="battle"||e.phase==="deploy",F=t&&!t.names.every(Boolean)&&!P,M=[0,1].map(T=>Cn.reduce((j,se)=>j+Pn(e.units,se)[T],0)),Q=e.units[e.active];return(0,v.jsxs)("div",{className:"tw-battle",children:[(0,v.jsxs)("div",{className:"tw-score",children:[[0,1].map(T=>(0,v.jsxs)("div",{className:S===T&&!P?"current":"",children:[(0,v.jsx)(Zs,{side:T}),(0,v.jsxs)("strong",{children:[e.score[T]," VP"]}),oe&&e.phase!=="deploy"&&(0,v.jsxs)("small",{title:"VP if this turn ended now",children:["+",M[T]]})]},T)),(0,v.jsx)("b",{children:e.phase==="deploy"?"Deployment":"Turn "+e.turn+" / "+On})]}),(0,v.jsxs)("div",{className:"tw-surface",children:[(0,v.jsx)(Ee.Suspense,{fallback:(0,v.jsx)("p",{children:"Setting the table\u2026"}),children:(0,v.jsx)(nd,{s:e,u:x,mode:m,target:$,p:u,pick:q,ground:ae,drop:te,canPlay:g&&oe&&!e.pending&&!F,weather:n.weather,pack:n.pack})}),n.dice&&(0,v.jsx)(sd,{s:e,hidden:i})]}),(0,v.jsxs)("aside",{className:"tw-orders",children:[(0,v.jsx)("div",{className:"tw-orders-head",children:P?"Battle complete":(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(Zs,{side:S}),(0,v.jsx)("span",{children:t?t.side===-1?"Watching":g?"You":"Waiting":"P"+(S+1)})]})}),(0,v.jsx)("div",{className:"tw-orders-body",ref:h,children:P?(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("h3",{children:e.winner===null?"Draw":Ce[e.winner]+" win"}),(0,v.jsx)("p",{children:e.reason}),(0,v.jsxs)("p",{children:[e.score[0]," to ",e.score[1]," VP"]}),(!t||t.side===0)&&(0,v.jsx)("button",{className:"default",onClick:a,children:"Rematch"}),(0,v.jsx)("button",{onClick:()=>r("log"),children:"View casualty log"}),(0,v.jsx)("button",{onClick:s,children:"Main menu"})]}):F?(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("h3",{children:"Battle paused"}),(0,v.jsx)("p",{children:"Waiting for your opponent to reconnect."}),(0,v.jsx)("button",{onClick:()=>r("lobby"),children:"Room details"})]}):e.pending?(0,v.jsx)(ad,{s:e,send:o,can:g}):e.phase==="initiative"?(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("h3",{children:"Initiative"}),(0,v.jsxs)("p",{children:[Ce[S]," choose who activates first."]}),g&&Ce.map((T,j)=>(0,v.jsxs)("button",{onClick:()=>o({mode:"first",first:j}),children:[T," first"]},T)),(0,v.jsxs)("div",{className:"tw-brief",children:[(0,v.jsx)("strong",{children:"Claim No Man\u2019s Land"}),(0,v.jsx)("p",{children:"Score each turn at the five ruins. Get within 1\u2033 for 1 VP. Control a ruin for 2 VP."}),(0,v.jsx)("button",{onClick:()=>r("rules"),children:"Read field manual"})]})]}):(0,v.jsxs)(v.Fragment,{children:[!g&&(0,v.jsxs)("p",{children:[Q?Q.tag+" \xB7 "+Q.name+" active":"Awaiting selection."," Select a figure to inspect."]}),!x&&g&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("h3",{children:"Select a model"}),(0,v.jsx)("p",{children:"Choose a ready model here or on the table. Your first order starts its activation."})]}),x&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsxs)("div",{className:"tw-unit",children:[(0,v.jsxs)("strong",{style:{color:mr[x.side]},children:[x.tag," \xB7 ",x.nick||x.name]}),(0,v.jsxs)("span",{children:[x.nick&&x.name+" \xB7 ",Et[x.gun].name," ",Et[x.gun].range,"\u2033 \xB7 ",x.blade]}),(0,v.jsxs)("span",{children:["Move ",yr(e,x)?xr(e,x):x.speed,"\u2033 \xB7 Shoot ",Ye(x.ranged),"D \xB7 Melee ",Ye(x.melee),"D"]}),(0,v.jsxs)("span",{children:["Armour ",x.armour," \xB7 Blood ",x.blood," \xB7 Bless ",x.bless,x.down?" \xB7 Down":""]})]}),!C.length&&g&&(0,v.jsx)("button",{onClick:()=>I(e.active),children:"Back to orders"})]}),C.length>0&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("div",{className:"tw-action-grid",children:C.filter(T=>T!=="end"&&T!=="deploy").map(T=>(0,v.jsxs)("button",{"aria-pressed":m===T,onClick:()=>I(w,T),title:Qs[T],children:[wo[T],Bn.includes(T)&&(0,v.jsx)("em",{children:"!"})]},T))}),m&&(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)("p",{className:K?"warning":"",children:K||Qs[m]}),f&&m!=="breach"&&(0,v.jsxs)("b",{children:[f.tag," \xB7 ",f.name," \xB7 ",Gt(Rn(x,f))]}),u&&m!=="puppet"&&(0,v.jsx)("span",{children:m==="deploy"?Gt(u.x)+" \xD7 "+Gt(u.y):Gt(Dn(x,u,e.terrain))+" / "+xr(e,x)+"\u2033 movement"}),G&&(0,v.jsxs)("span",{children:["Hit ",Ye(G.mod+R),"D \xB7 Armour \u2212",f.armour,G.cover&&" \xB7 Cover",G.long&&" \xB7 Long range",m==="shoot"&&Tn(e,f).length>0&&" \xB7 Friendly fire risk"]}),vr(e,x)>0&&!["move","charge","deploy","retreat"].includes(m)&&(0,v.jsxs)("label",{children:["Use blessings ",(0,v.jsx)("select",{value:R,onChange:T=>c({...l,bless:Number(T.target.value)}),children:Array.from({length:vr(e,x)+1},(T,j)=>(0,v.jsx)("option",{value:j,children:j},j))})]}),U&&(0,v.jsxs)("button",{disabled:!!K,className:"default tw-confirm",onClick:()=>o(l),children:["Confirm ",wo[m].toLowerCase()]})]}),b&&(0,v.jsx)("p",{className:"warning",children:b}),e.phase==="battle"&&(0,v.jsx)("button",{onClick:()=>o({mode:"end",id:w}),children:"End activation"}),e.active===null&&e.phase==="battle"&&(0,v.jsx)("button",{onClick:()=>I(null),children:"Choose another"})]}),(!x||e.phase==="deploy")&&g&&(0,v.jsx)("div",{className:"tw-list",children:D.map(T=>(0,v.jsxs)("button",{"aria-pressed":w===T.id,onClick:()=>I(T.id),children:[(0,v.jsx)("b",{children:T.tag}),T.nick||T.name,T.down&&" \u2193"]},T.id))})]})}),(0,v.jsxs)("div",{className:"tw-latest",children:[(0,v.jsx)("button",{onClick:()=>r("log"),children:"CASUALTY.LOG"}),(0,v.jsx)(jt,{entries:e.log.slice(0,5)})]})]})]})}var ei="./cover-QVJORBEV.webp";var y=O($t()),ld=new URL(ei,import.meta.url).href,ti={warband:"WARBAND.EXE",gear:"ARMOURY.EXE",edit:"MAPEDIT.EXE",history:"CAMPAIGN.EXE",rules:"RULES.HLP",dice:"DICE.EXE",log:"CASUALTY.LOG",lobby:"BATTLE.NET",settings:"Table options",leave:"Leave battle?",resign:"Concede battle?",fresh:"Start a new local battle?"},ri=()=>new URLSearchParams(location.search),ni=e=>(e||"").toUpperCase().replace(/[^A-Z]/g,"").slice(0,4),vo=()=>ni(ri().get("trench")),cd={manual:!1,demolish:!0,dice:!0,weather:!1,pack:!1};function dd({online:e,connectTo:t,leave:o,send:r,settings:n,roomPath:a}){let[s,i]=(0,he.useState)(vo),[l,c]=(0,he.useState)(()=>Me("name","")),[b,d]=(0,he.useState)(!!qt||!!Yt&&ri().has("colyseus")),[h,S]=(0,he.useState)(!1);if(!e)return(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)("p",{children:"Host commands the Trench Pilgrims. The joining player commands the Heretic Legion."}),(0,y.jsxs)("label",{children:["Commander ",(0,y.jsx)("input",{maxLength:16,placeholder:"Name (optional)",value:l,onChange:w=>c(w.target.value)})]}),!!Yt&&!qt&&(0,y.jsxs)("label",{children:[(0,y.jsx)("input",{type:"checkbox",checked:b,onChange:w=>d(w.target.checked)}),"Use local Colyseus server"]}),(0,y.jsxs)("fieldset",{children:[(0,y.jsx)("legend",{children:"Join a table"}),(0,y.jsxs)("div",{className:"tw-row",children:[(0,y.jsx)("input",{"aria-label":"Room code",autoComplete:"off",placeholder:"CODE",maxLength:4,value:s,onChange:w=>i(ni(w.target.value))}),(0,y.jsx)("button",{disabled:s.length!==4,onClick:()=>t({server:b,code:s,name:l}),children:"Join as player"}),(0,y.jsx)("button",{disabled:s.length!==4,onClick:()=>t({server:b,code:s,name:l,viewer:!0}),children:"Spectate"})]})]}),(0,y.jsxs)("fieldset",{children:[(0,y.jsx)("legend",{children:"New table"}),(0,y.jsx)("button",{onClick:()=>t({host:!0,server:b,name:l}),children:"Host room"})]})]});let g=new URL(a,location.origin);return g.searchParams.set("trench",e.code),e.server&&!qt&&g.searchParams.set("colyseus","1"),(0,y.jsxs)(y.Fragment,{children:[e.waiting?(0,y.jsx)("p",{role:"status",children:e.waiting}):e.error?(0,y.jsx)("p",{role:"alert",children:e.error}):(0,y.jsxs)(y.Fragment,{children:[(0,y.jsxs)("div",{className:"tw-invite",children:[(0,y.jsx)(En,{url:g.href}),(0,y.jsxs)("div",{children:["Room code",(0,y.jsx)("strong",{children:e.code}),(0,y.jsx)("span",{children:e.server?"Colyseus":"Browser host"})]})]}),(0,y.jsxs)("div",{className:"tw-row",children:[(0,y.jsx)("input",{readOnly:!0,"aria-label":"Invite link",value:g.href,onFocus:w=>w.target.select()}),(0,y.jsx)("button",{onClick:async()=>{try{await navigator.clipboard.writeText(g.href),S("Copied")}catch{document.querySelector('.trench [aria-label="Invite link"]').select(),S("Link selected")}},children:h||"Copy link"})]}),e.names.map((w,m)=>(0,y.jsxs)("p",{children:[(0,y.jsx)("b",{children:Ce[m]})," \xB7 ",w||"Waiting\u2026"," ",m===e.side&&"(you)"]},m)),(0,y.jsxs)("p",{children:["Spectators \xB7 ",e.viewers]}),e.side===0&&!e.state&&(0,y.jsx)("button",{className:"default",disabled:!e.names[1],onClick:()=>r({type:"start",...n}),children:"Start battle"}),e.side!==0&&!e.state&&(0,y.jsx)("p",{children:"The host starts the battle."}),e.side===0&&(0,y.jsx)("p",{children:"Keep this tab open to run the room."})]}),(0,y.jsx)("button",{onClick:o,children:e.error?"Back":"Leave room"})]})}function pd({active:e,hidden:t,close:o,roomPath:r,sound:n}){let[a,s]=(0,he.useState)(()=>vo()?"lobby":""),[i,l]=(0,he.useState)(null),c=(0,he.useRef)(null),[b,d]=(0,he.useState)(null),[h,S]=(0,he.useState)(()=>Me("battle",null)),[g,w]=(0,he.useState)(Ka),[m,$]=(0,he.useState)(()=>Me("map",[])),[u,R]=(0,he.useState)(()=>({...cd,...Me("settings",{})})),x=(0,he.useRef)(null),f=i?.state||b,C=i?.waiting||i?.error,D={manual:u.manual,demolish:u.demolish,map:m};function I(P){c.current?.send(P)}function q(){i?I({type:"start",...D}):d({...ko(u.manual,void 0,{...D,rosters:g}),key:crypto.randomUUID()}),s("")}function ae(P){P.name&&vt("name",P.name),s("lobby"),c.current=Xa({...P,roster:g[P.host?0:1]},l)}function te(){c.current?.close(),c.current=null,l(null),d(null),s(""),vo()&&history.replaceState(null,"",r)}function U(){!f&&i?te():s("")}function K(P){i?I({type:"action",key:f.key,rev:f.rev,cmd:P}):d(oe=>Ao(oe,Ct(oe),P))}(0,he.useEffect)(()=>{let P=za();return P&&(!vo()||vo()===P.code)&&ae(P),()=>{c.current?.close(),x.current?.close().catch(()=>{})}},[]),(0,he.useEffect)(()=>{f&&a==="lobby"&&s(""),C&&s("lobby")},[f?.key,C]),(0,he.useEffect)(()=>{if(!f)return;if(f.phase==="over"&&Fa(f,i?.side),!i){let F=f.phase==="over"?null:f;S(F),vt("battle",F)}if(!n||!e||!x.current)return;let P=x.current,oe=f.log.some(F=>F.rev===f.rev&&F.dice);for(let F=0;F<(oe?5:1);F++){let M=P.currentTime+F*.06,Q=P.createOscillator(),T=P.createGain();Q.type="triangle",Q.frequency.setValueAtTime(oe?650+Math.random()*800:440,M),Q.frequency.exponentialRampToValueAtTime(125,M+.05),T.gain.setValueAtTime(.15,M),T.gain.exponentialRampToValueAtTime(.001,M+.06),Q.connect(T).connect(P.destination),Q.start(M),Q.stop(M+.065)}},[f?.rev,f?.key]),(0,he.useEffect)(()=>{if(!e)return;function P(oe){oe.key==="Escape"&&(a?U():f&&s("leave"))}return window.addEventListener("keydown",P),()=>window.removeEventListener("keydown",P)},[e,a,f,i]);let G=(P,oe,F)=>(0,y.jsxs)("button",{onClick:()=>s(P),title:ti[P],children:[F&&(0,y.jsx)(ut,{name:F,size:19}),oe]});return(0,y.jsx)(Va,{theme:oi.default,children:(0,y.jsxs)("div",{className:"trench",onPointerDown:()=>{n&&window.AudioContext&&(x.current||=new AudioContext,x.current.resume().catch(()=>{}))},children:[(0,y.jsxs)("nav",{"aria-label":"Tabletop tools",children:[f&&G("leave","Menu"),!f&&G("warband","Warband","briefcase"),!f&&G("edit","Map editor","gps"),f&&G("log","Log"),G("dice","Dice"),G("settings","Options"),G("rules","Rules"),(0,y.jsx)("span",{}),f&&i&&G("lobby",i.code),f&&f.phase!=="over"&&i?.side!==-1&&G("resign","Concede"),!f&&(0,y.jsx)("button",{className:"tw-exit",onClick:o,children:"Exit to Windows"})]}),f?(0,y.jsx)(yn,{s:f,online:i,send:K,panel:s,settings:u,hidden:t||!!a,rematch:q,leave:te},f.key):(0,y.jsxs)("div",{className:"tw-cover",style:{"--cover":'url("'+ld+'")'},children:[(0,y.jsxs)("div",{className:"tw-front",children:[(0,y.jsxs)("div",{className:"tw-ornament",children:[(0,y.jsx)("i",{}),"\u2720",(0,y.jsx)("i",{})]}),(0,y.jsxs)("h2",{children:["TRENCH",(0,y.jsx)("br",{}),"WARFARE",(0,y.jsx)("sup",{children:"\u201995"})]}),(0,y.jsx)("div",{className:"tw-sub",children:"TRENCH CRUSADE FAN GAME"}),(0,y.jsxs)("div",{className:"tw-play",children:[h&&(0,y.jsxs)("button",{className:"default",onClick:()=>d(h),children:[(0,y.jsx)(ut,{name:"notes",size:24}),"Resume turn ",h.turn]}),(0,y.jsxs)("button",{className:h?"":"default",onClick:()=>h?s("fresh"):q(),children:[(0,y.jsx)(ut,{name:"trench",size:25}),"Local hotseat"]}),(0,y.jsxs)("button",{onClick:()=>s("lobby"),title:"BATTLE.NET",children:[(0,y.jsx)(ut,{name:"computer",size:25}),"Online PvP"]})]}),(0,y.jsxs)("div",{className:"tw-extras",children:[G("history","Campaign"),G("gear","Armoury")]})]}),(0,y.jsx)("div",{className:"tw-plate",children:"I \xA0 / \xA0 CLAIM NO MAN\u2019S LAND"})]}),(0,y.jsxs)("footer",{children:[(0,y.jsx)("span",{children:f?i?i.side===-1?"Spectator":"You \xB7 "+Ce[i.side]:"Local hotseat":"TRENCH.EXE \xB7 Two-player tabletop"}),(0,y.jsx)("span",{children:f?"Claim No Man\u2019s Land":"48\u2033 \xD7 48\u2033"}),(0,y.jsx)("span",{children:f?"v1.6":"4 turns"})]}),a&&(0,y.jsxs)(Ks,{title:ti[a],close:U,large:["warband","edit","log"].includes(a),children:[a==="lobby"&&(0,y.jsx)(dd,{online:i,settings:D,connectTo:ae,leave:te,send:I,roomPath:r}),a==="warband"&&(0,y.jsx)(Fs,{rosters:g,apply:P=>{w(P),vt("rosters",P),U()}}),a==="edit"&&(0,y.jsx)(Js,{map:m,apply:P=>{$(P),vt("map",P),U()}}),a==="history"&&(0,y.jsx)(zs,{rosters:g}),["rules","gear"].includes(a)&&(0,y.jsx)(Ws,{gear:a==="gear"}),a==="dice"&&(0,y.jsx)(Xs,{s:f,send:K,canPlay:f?.phase!=="over"&&(!i||i.side===Ct(f))}),a==="settings"&&(0,y.jsxs)(y.Fragment,{children:[Object.entries({manual:"Deploy models by hand",demolish:"Allow demolition (house rule)",weather:"Rain, mist and distant artillery",pack:"Load WW1 Trench Line 1917 props from 3DAssets.dev",dice:"Show physical dice during play"}).map(([P,oe])=>(0,y.jsxs)("label",{children:[(0,y.jsx)("input",{type:"checkbox",checked:u[P],disabled:!!f&&["manual","demolish"].includes(P),onChange:()=>{let F={...u,[P]:!u[P]};R(F),vt("settings",F)}}),oe]},P)),(0,y.jsx)("p",{children:"The host sets deployment and demolition before each battle. Weather and dice are local display options."}),(0,y.jsx)("button",{onClick:U,children:"OK"})]}),a==="log"&&f&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsxs)("p",{children:["Turn ",f.turn," \xB7 Pilgrims ",f.score[0]," VP \xB7 Legion ",f.score[1]," VP"]}),(0,y.jsxs)("p",{children:["Out of action \xB7 ",f.units.filter(P=>P.out).map(P=>P.tag+" "+(P.nick||P.name)).join(", ")||"None"]}),(0,y.jsx)(jt,{entries:f.log})]}),a==="leave"&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)("p",{children:i?i.side===0?"Leaving closes the room for everyone.":"Leave this room?":"Your current local turn is saved on this device."}),(0,y.jsxs)("div",{className:"tw-row",children:[(0,y.jsx)("button",{onClick:te,children:"Main menu"}),(0,y.jsx)("button",{onClick:U,children:"Cancel"})]})]}),a==="fresh"&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsx)("p",{children:"A new battle will replace your saved hotseat match."}),(0,y.jsxs)("div",{className:"tw-row",children:[(0,y.jsx)("button",{onClick:q,children:"Start new battle"}),(0,y.jsx)("button",{onClick:U,children:"Cancel"})]})]}),a==="resign"&&f&&(0,y.jsxs)(y.Fragment,{children:[(0,y.jsxs)("p",{children:[Ce[i?.side??Ct(f)]," will concede the match."]}),(0,y.jsxs)("div",{className:"tw-row",children:[(0,y.jsx)("button",{onClick:()=>{K({mode:"concede"}),U()},children:"Confirm concession"}),(0,y.jsx)("button",{onClick:U,children:"Cancel"})]})]})]})]})})}export{pd as default};
