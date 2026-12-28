(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var fv={exports:{}},Pu={},dv={exports:{}},_t={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ml=Symbol.for("react.element"),IM=Symbol.for("react.portal"),NM=Symbol.for("react.fragment"),DM=Symbol.for("react.strict_mode"),UM=Symbol.for("react.profiler"),zM=Symbol.for("react.provider"),FM=Symbol.for("react.context"),OM=Symbol.for("react.forward_ref"),kM=Symbol.for("react.suspense"),BM=Symbol.for("react.memo"),HM=Symbol.for("react.lazy"),Nm=Symbol.iterator;function GM(n){return n===null||typeof n!="object"?null:(n=Nm&&n[Nm]||n["@@iterator"],typeof n=="function"?n:null)}var pv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},mv=Object.assign,gv={};function Yo(n,e,t){this.props=n,this.context=e,this.refs=gv,this.updater=t||pv}Yo.prototype.isReactComponent={};Yo.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Yo.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function vv(){}vv.prototype=Yo.prototype;function np(n,e,t){this.props=n,this.context=e,this.refs=gv,this.updater=t||pv}var ip=np.prototype=new vv;ip.constructor=np;mv(ip,Yo.prototype);ip.isPureReactComponent=!0;var Dm=Array.isArray,xv=Object.prototype.hasOwnProperty,rp={current:null},_v={key:!0,ref:!0,__self:!0,__source:!0};function Mv(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)xv.call(e,i)&&!_v.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:ml,type:n,key:s,ref:o,props:r,_owner:rp.current}}function VM(n,e){return{$$typeof:ml,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function sp(n){return typeof n=="object"&&n!==null&&n.$$typeof===ml}function WM(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var Um=/\/+/g;function Qu(n,e){return typeof n=="object"&&n!==null&&n.key!=null?WM(""+n.key):e.toString(36)}function Tc(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case ml:case IM:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+Qu(o,0):i,Dm(r)?(t="",n!=null&&(t=n.replace(Um,"$&/")+"/"),Tc(r,e,t,"",function(c){return c})):r!=null&&(sp(r)&&(r=VM(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Um,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Dm(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+Qu(s,a);o+=Tc(s,e,t,l,r)}else if(l=GM(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+Qu(s,a++),o+=Tc(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Rl(n,e,t){if(n==null)return n;var i=[],r=0;return Tc(n,i,"","",function(s){return e.call(t,s,r++)}),i}function XM(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Yn={current:null},Ac={transition:null},YM={ReactCurrentDispatcher:Yn,ReactCurrentBatchConfig:Ac,ReactCurrentOwner:rp};function yv(){throw Error("act(...) is not supported in production builds of React.")}_t.Children={map:Rl,forEach:function(n,e,t){Rl(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return Rl(n,function(){e++}),e},toArray:function(n){return Rl(n,function(e){return e})||[]},only:function(n){if(!sp(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};_t.Component=Yo;_t.Fragment=NM;_t.Profiler=UM;_t.PureComponent=np;_t.StrictMode=DM;_t.Suspense=kM;_t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=YM;_t.act=yv;_t.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=mv({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=rp.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)xv.call(e,l)&&!_v.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:ml,type:n.type,key:r,ref:s,props:i,_owner:o}};_t.createContext=function(n){return n={$$typeof:FM,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:zM,_context:n},n.Consumer=n};_t.createElement=Mv;_t.createFactory=function(n){var e=Mv.bind(null,n);return e.type=n,e};_t.createRef=function(){return{current:null}};_t.forwardRef=function(n){return{$$typeof:OM,render:n}};_t.isValidElement=sp;_t.lazy=function(n){return{$$typeof:HM,_payload:{_status:-1,_result:n},_init:XM}};_t.memo=function(n,e){return{$$typeof:BM,type:n,compare:e===void 0?null:e}};_t.startTransition=function(n){var e=Ac.transition;Ac.transition={};try{n()}finally{Ac.transition=e}};_t.unstable_act=yv;_t.useCallback=function(n,e){return Yn.current.useCallback(n,e)};_t.useContext=function(n){return Yn.current.useContext(n)};_t.useDebugValue=function(){};_t.useDeferredValue=function(n){return Yn.current.useDeferredValue(n)};_t.useEffect=function(n,e){return Yn.current.useEffect(n,e)};_t.useId=function(){return Yn.current.useId()};_t.useImperativeHandle=function(n,e,t){return Yn.current.useImperativeHandle(n,e,t)};_t.useInsertionEffect=function(n,e){return Yn.current.useInsertionEffect(n,e)};_t.useLayoutEffect=function(n,e){return Yn.current.useLayoutEffect(n,e)};_t.useMemo=function(n,e){return Yn.current.useMemo(n,e)};_t.useReducer=function(n,e,t){return Yn.current.useReducer(n,e,t)};_t.useRef=function(n){return Yn.current.useRef(n)};_t.useState=function(n){return Yn.current.useState(n)};_t.useSyncExternalStore=function(n,e,t){return Yn.current.useSyncExternalStore(n,e,t)};_t.useTransition=function(){return Yn.current.useTransition()};_t.version="18.3.1";dv.exports=_t;var Aa=dv.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qM=Aa,$M=Symbol.for("react.element"),KM=Symbol.for("react.fragment"),ZM=Object.prototype.hasOwnProperty,JM=qM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,QM={key:!0,ref:!0,__self:!0,__source:!0};function Sv(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)ZM.call(e,i)&&!QM.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:$M,type:n,key:s,ref:o,props:r,_owner:JM.current}}Pu.Fragment=KM;Pu.jsx=Sv;Pu.jsxs=Sv;fv.exports=Pu;var wv=fv.exports;const bc={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},jM="arcade-sdk",ey="arcade-host",Ev=2,df=/^[a-z][a-z0-9-]{1,23}$/,Tv=4096;let Rc={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:bc,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},zm=!1,pf=new Set,mf="",gf=null,ba=!1,vf=null,ma=!1,Cc="",ga=null;function Ss(n){window.parent!==window&&window.parent.postMessage({ns:jM,v:Ev,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==ey||e.v!==Ev||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(pf=new Set(e.owned.filter(t=>typeof t=="string"&&df.test(t))),typeof e.saved=="string"&&e.saved.length<=Tv&&(mf=e.saved),ma=e.store===!0,Cc=typeof e.coin=="string"&&df.test(e.coin)?e.coin:"",ga==null||ga(),ga=null):e.type==="continue"&&ba&&gf?(ba=!1,gf()):e.type==="pause"&&vf&&vf())});function ty(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);ga=()=>{window.clearTimeout(t),e()},Ss({type:"hello"})})}const Pn={ready(){zm||(zm=!0,Ss({type:"ready"}))},gameplayStart(){ba=!1,Ss({type:"gameplayStart"})},gameOver(n,e){ba=!e,Ss({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){Rc=n},owns(n){return pf.has(n)},setOwnedForPreview(n){pf=new Set(n.filter(e=>df.test(e)))},onContinue(n){gf=n},onPause(n){vf=n},hasStore(){return ma},hasContinue(){return ma&&Cc!==""},openStore(){ma&&Ss({type:"store"})},offerContinue(){ma&&Cc&&ba&&Ss({type:"store",item:Cc})},loadSaved(){return mf},save(n){n.length>Tv||(mf=n,Ss({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Rc,stats:{...Rc.stats},camera:[...Rc.camera]}),writable:!1,configurable:!1});var Av={exports:{}},gi={},bv={exports:{}},Rv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(G,O){var K=G.length;G.push(O);e:for(;0<K;){var z=K-1>>>1,$=G[z];if(0<r($,O))G[z]=O,G[K]=$,K=z;else break e}}function t(G){return G.length===0?null:G[0]}function i(G){if(G.length===0)return null;var O=G[0],K=G.pop();if(K!==O){G[0]=K;e:for(var z=0,$=G.length,ue=$>>>1;z<ue;){var Y=2*(z+1)-1,W=G[Y],ce=Y+1,pe=G[ce];if(0>r(W,K))ce<$&&0>r(pe,W)?(G[z]=pe,G[ce]=K,z=ce):(G[z]=W,G[Y]=K,z=Y);else if(ce<$&&0>r(pe,K))G[z]=pe,G[ce]=K,z=ce;else break e}}return O}function r(G,O){var K=G.sortIndex-O.sortIndex;return K!==0?K:G.id-O.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],c=[],u=1,h=null,f=3,m=!1,g=!1,M=!1,v=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,x=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function _(G){for(var O=t(c);O!==null;){if(O.callback===null)i(c);else if(O.startTime<=G)i(c),O.sortIndex=O.expirationTime,e(l,O);else break;O=t(c)}}function y(G){if(M=!1,_(G),!g)if(t(l)!==null)g=!0,X(w);else{var O=t(c);O!==null&&U(y,O.startTime-G)}}function w(G,O){g=!1,M&&(M=!1,d(S),S=-1),m=!0;var K=f;try{for(_(O),h=t(l);h!==null&&(!(h.expirationTime>O)||G&&!L());){var z=h.callback;if(typeof z=="function"){h.callback=null,f=h.priorityLevel;var $=z(h.expirationTime<=O);O=n.unstable_now(),typeof $=="function"?h.callback=$:h===t(l)&&i(l),_(O)}else i(l);h=t(l)}if(h!==null)var ue=!0;else{var Y=t(c);Y!==null&&U(y,Y.startTime-O),ue=!1}return ue}finally{h=null,f=K,m=!1}}var E=!1,p=null,S=-1,R=5,b=-1;function L(){return!(n.unstable_now()-b<R)}function I(){if(p!==null){var G=n.unstable_now();b=G;var O=!0;try{O=p(!0,G)}finally{O?V():(E=!1,p=null)}}else E=!1}var V;if(typeof x=="function")V=function(){x(I)};else if(typeof MessageChannel<"u"){var P=new MessageChannel,H=P.port2;P.port1.onmessage=I,V=function(){H.postMessage(null)}}else V=function(){v(I,0)};function X(G){p=G,E||(E=!0,V())}function U(G,O){S=v(function(){G(n.unstable_now())},O)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(G){G.callback=null},n.unstable_continueExecution=function(){g||m||(g=!0,X(w))},n.unstable_forceFrameRate=function(G){0>G||125<G?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<G?Math.floor(1e3/G):5},n.unstable_getCurrentPriorityLevel=function(){return f},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(G){switch(f){case 1:case 2:case 3:var O=3;break;default:O=f}var K=f;f=O;try{return G()}finally{f=K}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(G,O){switch(G){case 1:case 2:case 3:case 4:case 5:break;default:G=3}var K=f;f=G;try{return O()}finally{f=K}},n.unstable_scheduleCallback=function(G,O,K){var z=n.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?z+K:z):K=z,G){case 1:var $=-1;break;case 2:$=250;break;case 5:$=1073741823;break;case 4:$=1e4;break;default:$=5e3}return $=K+$,G={id:u++,callback:O,priorityLevel:G,startTime:K,expirationTime:$,sortIndex:-1},K>z?(G.sortIndex=K,e(c,G),t(l)===null&&G===t(c)&&(M?(d(S),S=-1):M=!0,U(y,K-z))):(G.sortIndex=$,e(l,G),g||m||(g=!0,X(w))),G},n.unstable_shouldYield=L,n.unstable_wrapCallback=function(G){var O=f;return function(){var K=f;f=O;try{return G.apply(this,arguments)}finally{f=K}}}})(Rv);bv.exports=Rv;var ny=bv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var iy=Aa,di=ny;function Pe(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Cv=new Set,Ha={};function Ws(n,e){Lo(n,e),Lo(n+"Capture",e)}function Lo(n,e){for(Ha[n]=e,n=0;n<e.length;n++)Cv.add(e[n])}var Pr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),xf=Object.prototype.hasOwnProperty,ry=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Fm={},Om={};function sy(n){return xf.call(Om,n)?!0:xf.call(Fm,n)?!1:ry.test(n)?Om[n]=!0:(Fm[n]=!0,!1)}function oy(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function ay(n,e,t,i){if(e===null||typeof e>"u"||oy(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function qn(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var bn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){bn[n]=new qn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];bn[e]=new qn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){bn[n]=new qn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){bn[n]=new qn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){bn[n]=new qn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){bn[n]=new qn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){bn[n]=new qn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){bn[n]=new qn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){bn[n]=new qn(n,5,!1,n.toLowerCase(),null,!1,!1)});var op=/[\-:]([a-z])/g;function ap(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(op,ap);bn[e]=new qn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(op,ap);bn[e]=new qn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(op,ap);bn[e]=new qn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){bn[n]=new qn(n,1,!1,n.toLowerCase(),null,!1,!1)});bn.xlinkHref=new qn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){bn[n]=new qn(n,1,!1,n.toLowerCase(),null,!0,!0)});function lp(n,e,t,i){var r=bn.hasOwnProperty(e)?bn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(ay(e,t,r,i)&&(t=null),i||r===null?sy(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var Dr=iy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Cl=Symbol.for("react.element"),uo=Symbol.for("react.portal"),ho=Symbol.for("react.fragment"),cp=Symbol.for("react.strict_mode"),_f=Symbol.for("react.profiler"),Pv=Symbol.for("react.provider"),Lv=Symbol.for("react.context"),up=Symbol.for("react.forward_ref"),Mf=Symbol.for("react.suspense"),yf=Symbol.for("react.suspense_list"),hp=Symbol.for("react.memo"),Wr=Symbol.for("react.lazy"),Iv=Symbol.for("react.offscreen"),km=Symbol.iterator;function jo(n){return n===null||typeof n!="object"?null:(n=km&&n[km]||n["@@iterator"],typeof n=="function"?n:null)}var Qt=Object.assign,ju;function va(n){if(ju===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);ju=e&&e[1]||""}return`
`+ju+n}var eh=!1;function th(n,e){if(!n||eh)return"";eh=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(n,[],e)}else{try{e.call()}catch(c){i=c}n.call(e.prototype)}else{try{throw Error()}catch(c){i=c}n()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{eh=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?va(n):""}function ly(n){switch(n.tag){case 5:return va(n.type);case 16:return va("Lazy");case 13:return va("Suspense");case 19:return va("SuspenseList");case 0:case 2:case 15:return n=th(n.type,!1),n;case 11:return n=th(n.type.render,!1),n;case 1:return n=th(n.type,!0),n;default:return""}}function Sf(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case ho:return"Fragment";case uo:return"Portal";case _f:return"Profiler";case cp:return"StrictMode";case Mf:return"Suspense";case yf:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case Lv:return(n.displayName||"Context")+".Consumer";case Pv:return(n._context.displayName||"Context")+".Provider";case up:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case hp:return e=n.displayName||null,e!==null?e:Sf(n.type)||"Memo";case Wr:e=n._payload,n=n._init;try{return Sf(n(e))}catch{}}return null}function cy(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Sf(e);case 8:return e===cp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function ls(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Nv(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function uy(n){var e=Nv(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function Pl(n){n._valueTracker||(n._valueTracker=uy(n))}function Dv(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=Nv(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function Kc(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function wf(n,e){var t=e.checked;return Qt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function Bm(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=ls(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Uv(n,e){e=e.checked,e!=null&&lp(n,"checked",e,!1)}function Ef(n,e){Uv(n,e);var t=ls(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?Tf(n,e.type,t):e.hasOwnProperty("defaultValue")&&Tf(n,e.type,ls(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function Hm(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function Tf(n,e,t){(e!=="number"||Kc(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var xa=Array.isArray;function Eo(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+ls(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function Af(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Pe(91));return Qt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Gm(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(Pe(92));if(xa(t)){if(1<t.length)throw Error(Pe(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:ls(t)}}function zv(n,e){var t=ls(e.value),i=ls(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function Vm(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function Fv(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function bf(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?Fv(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Ll,Ov=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(Ll=Ll||document.createElement("div"),Ll.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Ll.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function Ga(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var Ra={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},hy=["Webkit","ms","Moz","O"];Object.keys(Ra).forEach(function(n){hy.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),Ra[e]=Ra[n]})});function kv(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||Ra.hasOwnProperty(n)&&Ra[n]?(""+e).trim():e+"px"}function Bv(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=kv(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var fy=Qt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Rf(n,e){if(e){if(fy[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Pe(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Pe(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Pe(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Pe(62))}}function Cf(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Pf=null;function fp(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Lf=null,To=null,Ao=null;function Wm(n){if(n=xl(n)){if(typeof Lf!="function")throw Error(Pe(280));var e=n.stateNode;e&&(e=Uu(e),Lf(n.stateNode,n.type,e))}}function Hv(n){To?Ao?Ao.push(n):Ao=[n]:To=n}function Gv(){if(To){var n=To,e=Ao;if(Ao=To=null,Wm(n),e)for(n=0;n<e.length;n++)Wm(e[n])}}function Vv(n,e){return n(e)}function Wv(){}var nh=!1;function Xv(n,e,t){if(nh)return n(e,t);nh=!0;try{return Vv(n,e,t)}finally{nh=!1,(To!==null||Ao!==null)&&(Wv(),Gv())}}function Va(n,e){var t=n.stateNode;if(t===null)return null;var i=Uu(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(Pe(231,e,typeof t));return t}var If=!1;if(Pr)try{var ea={};Object.defineProperty(ea,"passive",{get:function(){If=!0}}),window.addEventListener("test",ea,ea),window.removeEventListener("test",ea,ea)}catch{If=!1}function dy(n,e,t,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(t,c)}catch(u){this.onError(u)}}var Ca=!1,Zc=null,Jc=!1,Nf=null,py={onError:function(n){Ca=!0,Zc=n}};function my(n,e,t,i,r,s,o,a,l){Ca=!1,Zc=null,dy.apply(py,arguments)}function gy(n,e,t,i,r,s,o,a,l){if(my.apply(this,arguments),Ca){if(Ca){var c=Zc;Ca=!1,Zc=null}else throw Error(Pe(198));Jc||(Jc=!0,Nf=c)}}function Xs(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function Yv(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function Xm(n){if(Xs(n)!==n)throw Error(Pe(188))}function vy(n){var e=n.alternate;if(!e){if(e=Xs(n),e===null)throw Error(Pe(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return Xm(r),n;if(s===i)return Xm(r),e;s=s.sibling}throw Error(Pe(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(Pe(189))}}if(t.alternate!==i)throw Error(Pe(190))}if(t.tag!==3)throw Error(Pe(188));return t.stateNode.current===t?n:e}function qv(n){return n=vy(n),n!==null?$v(n):null}function $v(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=$v(n);if(e!==null)return e;n=n.sibling}return null}var Kv=di.unstable_scheduleCallback,Ym=di.unstable_cancelCallback,xy=di.unstable_shouldYield,_y=di.unstable_requestPaint,nn=di.unstable_now,My=di.unstable_getCurrentPriorityLevel,dp=di.unstable_ImmediatePriority,Zv=di.unstable_UserBlockingPriority,Qc=di.unstable_NormalPriority,yy=di.unstable_LowPriority,Jv=di.unstable_IdlePriority,Lu=null,nr=null;function Sy(n){if(nr&&typeof nr.onCommitFiberRoot=="function")try{nr.onCommitFiberRoot(Lu,n,void 0,(n.current.flags&128)===128)}catch{}}var Wi=Math.clz32?Math.clz32:Ty,wy=Math.log,Ey=Math.LN2;function Ty(n){return n>>>=0,n===0?32:31-(wy(n)/Ey|0)|0}var Il=64,Nl=4194304;function _a(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function jc(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=_a(a):(s&=o,s!==0&&(i=_a(s)))}else o=t&~r,o!==0?i=_a(o):s!==0&&(i=_a(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Wi(e),r=1<<t,i|=n[t],e&=~r;return i}function Ay(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function by(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-Wi(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=Ay(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function Df(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Qv(){var n=Il;return Il<<=1,!(Il&4194240)&&(Il=64),n}function ih(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function gl(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Wi(e),n[e]=t}function Ry(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Wi(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function pp(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Wi(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var It=0;function jv(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var ex,mp,tx,nx,ix,Uf=!1,Dl=[],es=null,ts=null,ns=null,Wa=new Map,Xa=new Map,qr=[],Cy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function qm(n,e){switch(n){case"focusin":case"focusout":es=null;break;case"dragenter":case"dragleave":ts=null;break;case"mouseover":case"mouseout":ns=null;break;case"pointerover":case"pointerout":Wa.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Xa.delete(e.pointerId)}}function ta(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=xl(e),e!==null&&mp(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function Py(n,e,t,i,r){switch(e){case"focusin":return es=ta(es,n,e,t,i,r),!0;case"dragenter":return ts=ta(ts,n,e,t,i,r),!0;case"mouseover":return ns=ta(ns,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return Wa.set(s,ta(Wa.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Xa.set(s,ta(Xa.get(s)||null,n,e,t,i,r)),!0}return!1}function rx(n){var e=As(n.target);if(e!==null){var t=Xs(e);if(t!==null){if(e=t.tag,e===13){if(e=Yv(t),e!==null){n.blockedOn=e,ix(n.priority,function(){tx(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Pc(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=zf(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);Pf=i,t.target.dispatchEvent(i),Pf=null}else return e=xl(t),e!==null&&mp(e),n.blockedOn=t,!1;e.shift()}return!0}function $m(n,e,t){Pc(n)&&t.delete(e)}function Ly(){Uf=!1,es!==null&&Pc(es)&&(es=null),ts!==null&&Pc(ts)&&(ts=null),ns!==null&&Pc(ns)&&(ns=null),Wa.forEach($m),Xa.forEach($m)}function na(n,e){n.blockedOn===e&&(n.blockedOn=null,Uf||(Uf=!0,di.unstable_scheduleCallback(di.unstable_NormalPriority,Ly)))}function Ya(n){function e(r){return na(r,n)}if(0<Dl.length){na(Dl[0],n);for(var t=1;t<Dl.length;t++){var i=Dl[t];i.blockedOn===n&&(i.blockedOn=null)}}for(es!==null&&na(es,n),ts!==null&&na(ts,n),ns!==null&&na(ns,n),Wa.forEach(e),Xa.forEach(e),t=0;t<qr.length;t++)i=qr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<qr.length&&(t=qr[0],t.blockedOn===null);)rx(t),t.blockedOn===null&&qr.shift()}var bo=Dr.ReactCurrentBatchConfig,eu=!0;function Iy(n,e,t,i){var r=It,s=bo.transition;bo.transition=null;try{It=1,gp(n,e,t,i)}finally{It=r,bo.transition=s}}function Ny(n,e,t,i){var r=It,s=bo.transition;bo.transition=null;try{It=4,gp(n,e,t,i)}finally{It=r,bo.transition=s}}function gp(n,e,t,i){if(eu){var r=zf(n,e,t,i);if(r===null)dh(n,e,i,tu,t),qm(n,i);else if(Py(r,n,e,t,i))i.stopPropagation();else if(qm(n,i),e&4&&-1<Cy.indexOf(n)){for(;r!==null;){var s=xl(r);if(s!==null&&ex(s),s=zf(n,e,t,i),s===null&&dh(n,e,i,tu,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else dh(n,e,i,null,t)}}var tu=null;function zf(n,e,t,i){if(tu=null,n=fp(i),n=As(n),n!==null)if(e=Xs(n),e===null)n=null;else if(t=e.tag,t===13){if(n=Yv(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return tu=n,null}function sx(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(My()){case dp:return 1;case Zv:return 4;case Qc:case yy:return 16;case Jv:return 536870912;default:return 16}default:return 16}}var Zr=null,vp=null,Lc=null;function ox(){if(Lc)return Lc;var n,e=vp,t=e.length,i,r="value"in Zr?Zr.value:Zr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return Lc=r.slice(n,1<i?1-i:void 0)}function Ic(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Ul(){return!0}function Km(){return!1}function vi(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Ul:Km,this.isPropagationStopped=Km,this}return Qt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Ul)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Ul)},persist:function(){},isPersistent:Ul}),e}var qo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},xp=vi(qo),vl=Qt({},qo,{view:0,detail:0}),Dy=vi(vl),rh,sh,ia,Iu=Qt({},vl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:_p,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==ia&&(ia&&n.type==="mousemove"?(rh=n.screenX-ia.screenX,sh=n.screenY-ia.screenY):sh=rh=0,ia=n),rh)},movementY:function(n){return"movementY"in n?n.movementY:sh}}),Zm=vi(Iu),Uy=Qt({},Iu,{dataTransfer:0}),zy=vi(Uy),Fy=Qt({},vl,{relatedTarget:0}),oh=vi(Fy),Oy=Qt({},qo,{animationName:0,elapsedTime:0,pseudoElement:0}),ky=vi(Oy),By=Qt({},qo,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Hy=vi(By),Gy=Qt({},qo,{data:0}),Jm=vi(Gy),Vy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Wy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Xy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Yy(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=Xy[n])?!!e[n]:!1}function _p(){return Yy}var qy=Qt({},vl,{key:function(n){if(n.key){var e=Vy[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Ic(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Wy[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:_p,charCode:function(n){return n.type==="keypress"?Ic(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Ic(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),$y=vi(qy),Ky=Qt({},Iu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Qm=vi(Ky),Zy=Qt({},vl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:_p}),Jy=vi(Zy),Qy=Qt({},qo,{propertyName:0,elapsedTime:0,pseudoElement:0}),jy=vi(Qy),e1=Qt({},Iu,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),t1=vi(e1),n1=[9,13,27,32],Mp=Pr&&"CompositionEvent"in window,Pa=null;Pr&&"documentMode"in document&&(Pa=document.documentMode);var i1=Pr&&"TextEvent"in window&&!Pa,ax=Pr&&(!Mp||Pa&&8<Pa&&11>=Pa),jm=" ",e0=!1;function lx(n,e){switch(n){case"keyup":return n1.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function cx(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var fo=!1;function r1(n,e){switch(n){case"compositionend":return cx(e);case"keypress":return e.which!==32?null:(e0=!0,jm);case"textInput":return n=e.data,n===jm&&e0?null:n;default:return null}}function s1(n,e){if(fo)return n==="compositionend"||!Mp&&lx(n,e)?(n=ox(),Lc=vp=Zr=null,fo=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return ax&&e.locale!=="ko"?null:e.data;default:return null}}var o1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function t0(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!o1[n.type]:e==="textarea"}function ux(n,e,t,i){Hv(i),e=nu(e,"onChange"),0<e.length&&(t=new xp("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var La=null,qa=null;function a1(n){yx(n,0)}function Nu(n){var e=go(n);if(Dv(e))return n}function l1(n,e){if(n==="change")return e}var hx=!1;if(Pr){var ah;if(Pr){var lh="oninput"in document;if(!lh){var n0=document.createElement("div");n0.setAttribute("oninput","return;"),lh=typeof n0.oninput=="function"}ah=lh}else ah=!1;hx=ah&&(!document.documentMode||9<document.documentMode)}function i0(){La&&(La.detachEvent("onpropertychange",fx),qa=La=null)}function fx(n){if(n.propertyName==="value"&&Nu(qa)){var e=[];ux(e,qa,n,fp(n)),Xv(a1,e)}}function c1(n,e,t){n==="focusin"?(i0(),La=e,qa=t,La.attachEvent("onpropertychange",fx)):n==="focusout"&&i0()}function u1(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Nu(qa)}function h1(n,e){if(n==="click")return Nu(e)}function f1(n,e){if(n==="input"||n==="change")return Nu(e)}function d1(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Yi=typeof Object.is=="function"?Object.is:d1;function $a(n,e){if(Yi(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!xf.call(e,r)||!Yi(n[r],e[r]))return!1}return!0}function r0(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function s0(n,e){var t=r0(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=r0(t)}}function dx(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?dx(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function px(){for(var n=window,e=Kc();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Kc(n.document)}return e}function yp(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function p1(n){var e=px(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&dx(t.ownerDocument.documentElement,t)){if(i!==null&&yp(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=s0(t,s);var o=s0(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var m1=Pr&&"documentMode"in document&&11>=document.documentMode,po=null,Ff=null,Ia=null,Of=!1;function o0(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Of||po==null||po!==Kc(i)||(i=po,"selectionStart"in i&&yp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Ia&&$a(Ia,i)||(Ia=i,i=nu(Ff,"onSelect"),0<i.length&&(e=new xp("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=po)))}function zl(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var mo={animationend:zl("Animation","AnimationEnd"),animationiteration:zl("Animation","AnimationIteration"),animationstart:zl("Animation","AnimationStart"),transitionend:zl("Transition","TransitionEnd")},ch={},mx={};Pr&&(mx=document.createElement("div").style,"AnimationEvent"in window||(delete mo.animationend.animation,delete mo.animationiteration.animation,delete mo.animationstart.animation),"TransitionEvent"in window||delete mo.transitionend.transition);function Du(n){if(ch[n])return ch[n];if(!mo[n])return n;var e=mo[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in mx)return ch[n]=e[t];return n}var gx=Du("animationend"),vx=Du("animationiteration"),xx=Du("animationstart"),_x=Du("transitionend"),Mx=new Map,a0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function fs(n,e){Mx.set(n,e),Ws(e,[n])}for(var uh=0;uh<a0.length;uh++){var hh=a0[uh],g1=hh.toLowerCase(),v1=hh[0].toUpperCase()+hh.slice(1);fs(g1,"on"+v1)}fs(gx,"onAnimationEnd");fs(vx,"onAnimationIteration");fs(xx,"onAnimationStart");fs("dblclick","onDoubleClick");fs("focusin","onFocus");fs("focusout","onBlur");fs(_x,"onTransitionEnd");Lo("onMouseEnter",["mouseout","mouseover"]);Lo("onMouseLeave",["mouseout","mouseover"]);Lo("onPointerEnter",["pointerout","pointerover"]);Lo("onPointerLeave",["pointerout","pointerover"]);Ws("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ws("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ws("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ws("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ws("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ws("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ma="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),x1=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ma));function l0(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,gy(i,e,void 0,n),n.currentTarget=null}function yx(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;l0(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;l0(r,a,c),s=l}}}if(Jc)throw n=Nf,Jc=!1,Nf=null,n}function Bt(n,e){var t=e[Vf];t===void 0&&(t=e[Vf]=new Set);var i=n+"__bubble";t.has(i)||(Sx(e,n,2,!1),t.add(i))}function fh(n,e,t){var i=0;e&&(i|=4),Sx(t,n,i,e)}var Fl="_reactListening"+Math.random().toString(36).slice(2);function Ka(n){if(!n[Fl]){n[Fl]=!0,Cv.forEach(function(t){t!=="selectionchange"&&(x1.has(t)||fh(t,!1,n),fh(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Fl]||(e[Fl]=!0,fh("selectionchange",!1,e))}}function Sx(n,e,t,i){switch(sx(e)){case 1:var r=Iy;break;case 4:r=Ny;break;default:r=gp}t=r.bind(null,e,t,n),r=void 0,!If||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function dh(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=As(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}Xv(function(){var c=s,u=fp(t),h=[];e:{var f=Mx.get(n);if(f!==void 0){var m=xp,g=n;switch(n){case"keypress":if(Ic(t)===0)break e;case"keydown":case"keyup":m=$y;break;case"focusin":g="focus",m=oh;break;case"focusout":g="blur",m=oh;break;case"beforeblur":case"afterblur":m=oh;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=Zm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=zy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=Jy;break;case gx:case vx:case xx:m=ky;break;case _x:m=jy;break;case"scroll":m=Dy;break;case"wheel":m=t1;break;case"copy":case"cut":case"paste":m=Hy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=Qm}var M=(e&4)!==0,v=!M&&n==="scroll",d=M?f!==null?f+"Capture":null:f;M=[];for(var x=c,_;x!==null;){_=x;var y=_.stateNode;if(_.tag===5&&y!==null&&(_=y,d!==null&&(y=Va(x,d),y!=null&&M.push(Za(x,y,_)))),v)break;x=x.return}0<M.length&&(f=new m(f,g,null,t,u),h.push({event:f,listeners:M}))}}if(!(e&7)){e:{if(f=n==="mouseover"||n==="pointerover",m=n==="mouseout"||n==="pointerout",f&&t!==Pf&&(g=t.relatedTarget||t.fromElement)&&(As(g)||g[Lr]))break e;if((m||f)&&(f=u.window===u?u:(f=u.ownerDocument)?f.defaultView||f.parentWindow:window,m?(g=t.relatedTarget||t.toElement,m=c,g=g?As(g):null,g!==null&&(v=Xs(g),g!==v||g.tag!==5&&g.tag!==6)&&(g=null)):(m=null,g=c),m!==g)){if(M=Zm,y="onMouseLeave",d="onMouseEnter",x="mouse",(n==="pointerout"||n==="pointerover")&&(M=Qm,y="onPointerLeave",d="onPointerEnter",x="pointer"),v=m==null?f:go(m),_=g==null?f:go(g),f=new M(y,x+"leave",m,t,u),f.target=v,f.relatedTarget=_,y=null,As(u)===c&&(M=new M(d,x+"enter",g,t,u),M.target=_,M.relatedTarget=v,y=M),v=y,m&&g)t:{for(M=m,d=g,x=0,_=M;_;_=qs(_))x++;for(_=0,y=d;y;y=qs(y))_++;for(;0<x-_;)M=qs(M),x--;for(;0<_-x;)d=qs(d),_--;for(;x--;){if(M===d||d!==null&&M===d.alternate)break t;M=qs(M),d=qs(d)}M=null}else M=null;m!==null&&c0(h,f,m,M,!1),g!==null&&v!==null&&c0(h,v,g,M,!0)}}e:{if(f=c?go(c):window,m=f.nodeName&&f.nodeName.toLowerCase(),m==="select"||m==="input"&&f.type==="file")var w=l1;else if(t0(f))if(hx)w=f1;else{w=u1;var E=c1}else(m=f.nodeName)&&m.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(w=h1);if(w&&(w=w(n,c))){ux(h,w,t,u);break e}E&&E(n,f,c),n==="focusout"&&(E=f._wrapperState)&&E.controlled&&f.type==="number"&&Tf(f,"number",f.value)}switch(E=c?go(c):window,n){case"focusin":(t0(E)||E.contentEditable==="true")&&(po=E,Ff=c,Ia=null);break;case"focusout":Ia=Ff=po=null;break;case"mousedown":Of=!0;break;case"contextmenu":case"mouseup":case"dragend":Of=!1,o0(h,t,u);break;case"selectionchange":if(m1)break;case"keydown":case"keyup":o0(h,t,u)}var p;if(Mp)e:{switch(n){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else fo?lx(n,t)&&(S="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(S="onCompositionStart");S&&(ax&&t.locale!=="ko"&&(fo||S!=="onCompositionStart"?S==="onCompositionEnd"&&fo&&(p=ox()):(Zr=u,vp="value"in Zr?Zr.value:Zr.textContent,fo=!0)),E=nu(c,S),0<E.length&&(S=new Jm(S,n,null,t,u),h.push({event:S,listeners:E}),p?S.data=p:(p=cx(t),p!==null&&(S.data=p)))),(p=i1?r1(n,t):s1(n,t))&&(c=nu(c,"onBeforeInput"),0<c.length&&(u=new Jm("onBeforeInput","beforeinput",null,t,u),h.push({event:u,listeners:c}),u.data=p))}yx(h,e)})}function Za(n,e,t){return{instance:n,listener:e,currentTarget:t}}function nu(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Va(n,t),s!=null&&i.unshift(Za(n,s,r)),s=Va(n,e),s!=null&&i.push(Za(n,s,r))),n=n.return}return i}function qs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function c0(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=Va(t,s),l!=null&&o.unshift(Za(t,l,a))):r||(l=Va(t,s),l!=null&&o.push(Za(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var _1=/\r\n?/g,M1=/\u0000|\uFFFD/g;function u0(n){return(typeof n=="string"?n:""+n).replace(_1,`
`).replace(M1,"")}function Ol(n,e,t){if(e=u0(e),u0(n)!==e&&t)throw Error(Pe(425))}function iu(){}var kf=null,Bf=null;function Hf(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Gf=typeof setTimeout=="function"?setTimeout:void 0,y1=typeof clearTimeout=="function"?clearTimeout:void 0,h0=typeof Promise=="function"?Promise:void 0,S1=typeof queueMicrotask=="function"?queueMicrotask:typeof h0<"u"?function(n){return h0.resolve(null).then(n).catch(w1)}:Gf;function w1(n){setTimeout(function(){throw n})}function ph(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),Ya(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);Ya(e)}function is(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function f0(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var $o=Math.random().toString(36).slice(2),ji="__reactFiber$"+$o,Ja="__reactProps$"+$o,Lr="__reactContainer$"+$o,Vf="__reactEvents$"+$o,E1="__reactListeners$"+$o,T1="__reactHandles$"+$o;function As(n){var e=n[ji];if(e)return e;for(var t=n.parentNode;t;){if(e=t[Lr]||t[ji]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=f0(n);n!==null;){if(t=n[ji])return t;n=f0(n)}return e}n=t,t=n.parentNode}return null}function xl(n){return n=n[ji]||n[Lr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function go(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(Pe(33))}function Uu(n){return n[Ja]||null}var Wf=[],vo=-1;function ds(n){return{current:n}}function Ht(n){0>vo||(n.current=Wf[vo],Wf[vo]=null,vo--)}function Ft(n,e){vo++,Wf[vo]=n.current,n.current=e}var cs={},On=ds(cs),jn=ds(!1),Ns=cs;function Io(n,e){var t=n.type.contextTypes;if(!t)return cs;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function ei(n){return n=n.childContextTypes,n!=null}function ru(){Ht(jn),Ht(On)}function d0(n,e,t){if(On.current!==cs)throw Error(Pe(168));Ft(On,e),Ft(jn,t)}function wx(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Pe(108,cy(n)||"Unknown",r));return Qt({},t,i)}function su(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||cs,Ns=On.current,Ft(On,n),Ft(jn,jn.current),!0}function p0(n,e,t){var i=n.stateNode;if(!i)throw Error(Pe(169));t?(n=wx(n,e,Ns),i.__reactInternalMemoizedMergedChildContext=n,Ht(jn),Ht(On),Ft(On,n)):Ht(jn),Ft(jn,t)}var _r=null,zu=!1,mh=!1;function Ex(n){_r===null?_r=[n]:_r.push(n)}function A1(n){zu=!0,Ex(n)}function ps(){if(!mh&&_r!==null){mh=!0;var n=0,e=It;try{var t=_r;for(It=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}_r=null,zu=!1}catch(r){throw _r!==null&&(_r=_r.slice(n+1)),Kv(dp,ps),r}finally{It=e,mh=!1}}return null}var xo=[],_o=0,ou=null,au=0,wi=[],Ei=0,Ds=null,Sr=1,wr="";function ws(n,e){xo[_o++]=au,xo[_o++]=ou,ou=n,au=e}function Tx(n,e,t){wi[Ei++]=Sr,wi[Ei++]=wr,wi[Ei++]=Ds,Ds=n;var i=Sr;n=wr;var r=32-Wi(i)-1;i&=~(1<<r),t+=1;var s=32-Wi(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,Sr=1<<32-Wi(e)+r|t<<r|i,wr=s+n}else Sr=1<<s|t<<r|i,wr=n}function Sp(n){n.return!==null&&(ws(n,1),Tx(n,1,0))}function wp(n){for(;n===ou;)ou=xo[--_o],xo[_o]=null,au=xo[--_o],xo[_o]=null;for(;n===Ds;)Ds=wi[--Ei],wi[Ei]=null,wr=wi[--Ei],wi[Ei]=null,Sr=wi[--Ei],wi[Ei]=null}var fi=null,hi=null,Wt=!1,ki=null;function Ax(n,e){var t=Ti(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function m0(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,fi=n,hi=is(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,fi=n,hi=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=Ds!==null?{id:Sr,overflow:wr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=Ti(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,fi=n,hi=null,!0):!1;default:return!1}}function Xf(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Yf(n){if(Wt){var e=hi;if(e){var t=e;if(!m0(n,e)){if(Xf(n))throw Error(Pe(418));e=is(t.nextSibling);var i=fi;e&&m0(n,e)?Ax(i,t):(n.flags=n.flags&-4097|2,Wt=!1,fi=n)}}else{if(Xf(n))throw Error(Pe(418));n.flags=n.flags&-4097|2,Wt=!1,fi=n}}}function g0(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;fi=n}function kl(n){if(n!==fi)return!1;if(!Wt)return g0(n),Wt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Hf(n.type,n.memoizedProps)),e&&(e=hi)){if(Xf(n))throw bx(),Error(Pe(418));for(;e;)Ax(n,e),e=is(e.nextSibling)}if(g0(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(Pe(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){hi=is(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}hi=null}}else hi=fi?is(n.stateNode.nextSibling):null;return!0}function bx(){for(var n=hi;n;)n=is(n.nextSibling)}function No(){hi=fi=null,Wt=!1}function Ep(n){ki===null?ki=[n]:ki.push(n)}var b1=Dr.ReactCurrentBatchConfig;function ra(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(Pe(309));var i=t.stateNode}if(!i)throw Error(Pe(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(Pe(284));if(!t._owner)throw Error(Pe(290,n))}return n}function Bl(n,e){throw n=Object.prototype.toString.call(e),Error(Pe(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function v0(n){var e=n._init;return e(n._payload)}function Rx(n){function e(d,x){if(n){var _=d.deletions;_===null?(d.deletions=[x],d.flags|=16):_.push(x)}}function t(d,x){if(!n)return null;for(;x!==null;)e(d,x),x=x.sibling;return null}function i(d,x){for(d=new Map;x!==null;)x.key!==null?d.set(x.key,x):d.set(x.index,x),x=x.sibling;return d}function r(d,x){return d=as(d,x),d.index=0,d.sibling=null,d}function s(d,x,_){return d.index=_,n?(_=d.alternate,_!==null?(_=_.index,_<x?(d.flags|=2,x):_):(d.flags|=2,x)):(d.flags|=1048576,x)}function o(d){return n&&d.alternate===null&&(d.flags|=2),d}function a(d,x,_,y){return x===null||x.tag!==6?(x=Sh(_,d.mode,y),x.return=d,x):(x=r(x,_),x.return=d,x)}function l(d,x,_,y){var w=_.type;return w===ho?u(d,x,_.props.children,y,_.key):x!==null&&(x.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Wr&&v0(w)===x.type)?(y=r(x,_.props),y.ref=ra(d,x,_),y.return=d,y):(y=kc(_.type,_.key,_.props,null,d.mode,y),y.ref=ra(d,x,_),y.return=d,y)}function c(d,x,_,y){return x===null||x.tag!==4||x.stateNode.containerInfo!==_.containerInfo||x.stateNode.implementation!==_.implementation?(x=wh(_,d.mode,y),x.return=d,x):(x=r(x,_.children||[]),x.return=d,x)}function u(d,x,_,y,w){return x===null||x.tag!==7?(x=Ps(_,d.mode,y,w),x.return=d,x):(x=r(x,_),x.return=d,x)}function h(d,x,_){if(typeof x=="string"&&x!==""||typeof x=="number")return x=Sh(""+x,d.mode,_),x.return=d,x;if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Cl:return _=kc(x.type,x.key,x.props,null,d.mode,_),_.ref=ra(d,null,x),_.return=d,_;case uo:return x=wh(x,d.mode,_),x.return=d,x;case Wr:var y=x._init;return h(d,y(x._payload),_)}if(xa(x)||jo(x))return x=Ps(x,d.mode,_,null),x.return=d,x;Bl(d,x)}return null}function f(d,x,_,y){var w=x!==null?x.key:null;if(typeof _=="string"&&_!==""||typeof _=="number")return w!==null?null:a(d,x,""+_,y);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case Cl:return _.key===w?l(d,x,_,y):null;case uo:return _.key===w?c(d,x,_,y):null;case Wr:return w=_._init,f(d,x,w(_._payload),y)}if(xa(_)||jo(_))return w!==null?null:u(d,x,_,y,null);Bl(d,_)}return null}function m(d,x,_,y,w){if(typeof y=="string"&&y!==""||typeof y=="number")return d=d.get(_)||null,a(x,d,""+y,w);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Cl:return d=d.get(y.key===null?_:y.key)||null,l(x,d,y,w);case uo:return d=d.get(y.key===null?_:y.key)||null,c(x,d,y,w);case Wr:var E=y._init;return m(d,x,_,E(y._payload),w)}if(xa(y)||jo(y))return d=d.get(_)||null,u(x,d,y,w,null);Bl(x,y)}return null}function g(d,x,_,y){for(var w=null,E=null,p=x,S=x=0,R=null;p!==null&&S<_.length;S++){p.index>S?(R=p,p=null):R=p.sibling;var b=f(d,p,_[S],y);if(b===null){p===null&&(p=R);break}n&&p&&b.alternate===null&&e(d,p),x=s(b,x,S),E===null?w=b:E.sibling=b,E=b,p=R}if(S===_.length)return t(d,p),Wt&&ws(d,S),w;if(p===null){for(;S<_.length;S++)p=h(d,_[S],y),p!==null&&(x=s(p,x,S),E===null?w=p:E.sibling=p,E=p);return Wt&&ws(d,S),w}for(p=i(d,p);S<_.length;S++)R=m(p,d,S,_[S],y),R!==null&&(n&&R.alternate!==null&&p.delete(R.key===null?S:R.key),x=s(R,x,S),E===null?w=R:E.sibling=R,E=R);return n&&p.forEach(function(L){return e(d,L)}),Wt&&ws(d,S),w}function M(d,x,_,y){var w=jo(_);if(typeof w!="function")throw Error(Pe(150));if(_=w.call(_),_==null)throw Error(Pe(151));for(var E=w=null,p=x,S=x=0,R=null,b=_.next();p!==null&&!b.done;S++,b=_.next()){p.index>S?(R=p,p=null):R=p.sibling;var L=f(d,p,b.value,y);if(L===null){p===null&&(p=R);break}n&&p&&L.alternate===null&&e(d,p),x=s(L,x,S),E===null?w=L:E.sibling=L,E=L,p=R}if(b.done)return t(d,p),Wt&&ws(d,S),w;if(p===null){for(;!b.done;S++,b=_.next())b=h(d,b.value,y),b!==null&&(x=s(b,x,S),E===null?w=b:E.sibling=b,E=b);return Wt&&ws(d,S),w}for(p=i(d,p);!b.done;S++,b=_.next())b=m(p,d,S,b.value,y),b!==null&&(n&&b.alternate!==null&&p.delete(b.key===null?S:b.key),x=s(b,x,S),E===null?w=b:E.sibling=b,E=b);return n&&p.forEach(function(I){return e(d,I)}),Wt&&ws(d,S),w}function v(d,x,_,y){if(typeof _=="object"&&_!==null&&_.type===ho&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case Cl:e:{for(var w=_.key,E=x;E!==null;){if(E.key===w){if(w=_.type,w===ho){if(E.tag===7){t(d,E.sibling),x=r(E,_.props.children),x.return=d,d=x;break e}}else if(E.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Wr&&v0(w)===E.type){t(d,E.sibling),x=r(E,_.props),x.ref=ra(d,E,_),x.return=d,d=x;break e}t(d,E);break}else e(d,E);E=E.sibling}_.type===ho?(x=Ps(_.props.children,d.mode,y,_.key),x.return=d,d=x):(y=kc(_.type,_.key,_.props,null,d.mode,y),y.ref=ra(d,x,_),y.return=d,d=y)}return o(d);case uo:e:{for(E=_.key;x!==null;){if(x.key===E)if(x.tag===4&&x.stateNode.containerInfo===_.containerInfo&&x.stateNode.implementation===_.implementation){t(d,x.sibling),x=r(x,_.children||[]),x.return=d,d=x;break e}else{t(d,x);break}else e(d,x);x=x.sibling}x=wh(_,d.mode,y),x.return=d,d=x}return o(d);case Wr:return E=_._init,v(d,x,E(_._payload),y)}if(xa(_))return g(d,x,_,y);if(jo(_))return M(d,x,_,y);Bl(d,_)}return typeof _=="string"&&_!==""||typeof _=="number"?(_=""+_,x!==null&&x.tag===6?(t(d,x.sibling),x=r(x,_),x.return=d,d=x):(t(d,x),x=Sh(_,d.mode,y),x.return=d,d=x),o(d)):t(d,x)}return v}var Do=Rx(!0),Cx=Rx(!1),lu=ds(null),cu=null,Mo=null,Tp=null;function Ap(){Tp=Mo=cu=null}function bp(n){var e=lu.current;Ht(lu),n._currentValue=e}function qf(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function Ro(n,e){cu=n,Tp=Mo=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(Jn=!0),n.firstContext=null)}function Ri(n){var e=n._currentValue;if(Tp!==n)if(n={context:n,memoizedValue:e,next:null},Mo===null){if(cu===null)throw Error(Pe(308));Mo=n,cu.dependencies={lanes:0,firstContext:n}}else Mo=Mo.next=n;return e}var bs=null;function Rp(n){bs===null?bs=[n]:bs.push(n)}function Px(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,Rp(e)):(t.next=r.next,r.next=t),e.interleaved=t,Ir(n,i)}function Ir(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Xr=!1;function Cp(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Lx(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function br(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function rs(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,Tt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Ir(n,t)}return r=i.interleaved,r===null?(e.next=e,Rp(i)):(e.next=r.next,r.next=e),i.interleaved=e,Ir(n,t)}function Nc(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,pp(n,t)}}function x0(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function uu(n,e,t,i){var r=n.updateQueue;Xr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var u=n.alternate;u!==null&&(u=u.updateQueue,a=u.lastBaseUpdate,a!==o&&(a===null?u.firstBaseUpdate=c:a.next=c,u.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;o=0,u=c=l=null,a=s;do{var f=a.lane,m=a.eventTime;if((i&f)===f){u!==null&&(u=u.next={eventTime:m,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var g=n,M=a;switch(f=e,m=t,M.tag){case 1:if(g=M.payload,typeof g=="function"){h=g.call(m,h,f);break e}h=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=M.payload,f=typeof g=="function"?g.call(m,h,f):g,f==null)break e;h=Qt({},h,f);break e;case 2:Xr=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,f=r.effects,f===null?r.effects=[a]:f.push(a))}else m={eventTime:m,lane:f,tag:a.tag,payload:a.payload,callback:a.callback,next:null},u===null?(c=u=m,l=h):u=u.next=m,o|=f;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;f=a,a=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(u===null&&(l=h),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);zs|=o,n.lanes=o,n.memoizedState=h}}function _0(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(Pe(191,r));r.call(i)}}}var _l={},ir=ds(_l),Qa=ds(_l),ja=ds(_l);function Rs(n){if(n===_l)throw Error(Pe(174));return n}function Pp(n,e){switch(Ft(ja,e),Ft(Qa,n),Ft(ir,_l),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:bf(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=bf(e,n)}Ht(ir),Ft(ir,e)}function Uo(){Ht(ir),Ht(Qa),Ht(ja)}function Ix(n){Rs(ja.current);var e=Rs(ir.current),t=bf(e,n.type);e!==t&&(Ft(Qa,n),Ft(ir,t))}function Lp(n){Qa.current===n&&(Ht(ir),Ht(Qa))}var $t=ds(0);function hu(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var gh=[];function Ip(){for(var n=0;n<gh.length;n++)gh[n]._workInProgressVersionPrimary=null;gh.length=0}var Dc=Dr.ReactCurrentDispatcher,vh=Dr.ReactCurrentBatchConfig,Us=0,Jt=null,cn=null,gn=null,fu=!1,Na=!1,el=0,R1=0;function Ln(){throw Error(Pe(321))}function Np(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Yi(n[t],e[t]))return!1;return!0}function Dp(n,e,t,i,r,s){if(Us=s,Jt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Dc.current=n===null||n.memoizedState===null?I1:N1,n=t(i,r),Na){s=0;do{if(Na=!1,el=0,25<=s)throw Error(Pe(301));s+=1,gn=cn=null,e.updateQueue=null,Dc.current=D1,n=t(i,r)}while(Na)}if(Dc.current=du,e=cn!==null&&cn.next!==null,Us=0,gn=cn=Jt=null,fu=!1,e)throw Error(Pe(300));return n}function Up(){var n=el!==0;return el=0,n}function Zi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return gn===null?Jt.memoizedState=gn=n:gn=gn.next=n,gn}function Ci(){if(cn===null){var n=Jt.alternate;n=n!==null?n.memoizedState:null}else n=cn.next;var e=gn===null?Jt.memoizedState:gn.next;if(e!==null)gn=e,cn=n;else{if(n===null)throw Error(Pe(310));cn=n,n={memoizedState:cn.memoizedState,baseState:cn.baseState,baseQueue:cn.baseQueue,queue:cn.queue,next:null},gn===null?Jt.memoizedState=gn=n:gn=gn.next=n}return gn}function tl(n,e){return typeof e=="function"?e(n):e}function xh(n){var e=Ci(),t=e.queue;if(t===null)throw Error(Pe(311));t.lastRenderedReducer=n;var i=cn,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var u=c.lane;if((Us&u)===u)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:n(i,c.action);else{var h={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=h,o=i):l=l.next=h,Jt.lanes|=u,zs|=u}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,Yi(i,e.memoizedState)||(Jn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Jt.lanes|=s,zs|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function _h(n){var e=Ci(),t=e.queue;if(t===null)throw Error(Pe(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Yi(s,e.memoizedState)||(Jn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function Nx(){}function Dx(n,e){var t=Jt,i=Ci(),r=e(),s=!Yi(i.memoizedState,r);if(s&&(i.memoizedState=r,Jn=!0),i=i.queue,zp(Fx.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||gn!==null&&gn.memoizedState.tag&1){if(t.flags|=2048,nl(9,zx.bind(null,t,i,r,e),void 0,null),xn===null)throw Error(Pe(349));Us&30||Ux(t,e,r)}return r}function Ux(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Jt.updateQueue,e===null?(e={lastEffect:null,stores:null},Jt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function zx(n,e,t,i){e.value=t,e.getSnapshot=i,Ox(e)&&kx(n)}function Fx(n,e,t){return t(function(){Ox(e)&&kx(n)})}function Ox(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Yi(n,t)}catch{return!0}}function kx(n){var e=Ir(n,1);e!==null&&Xi(e,n,1,-1)}function M0(n){var e=Zi();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:tl,lastRenderedState:n},e.queue=n,n=n.dispatch=L1.bind(null,Jt,n),[e.memoizedState,n]}function nl(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Jt.updateQueue,e===null?(e={lastEffect:null,stores:null},Jt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function Bx(){return Ci().memoizedState}function Uc(n,e,t,i){var r=Zi();Jt.flags|=n,r.memoizedState=nl(1|e,t,void 0,i===void 0?null:i)}function Fu(n,e,t,i){var r=Ci();i=i===void 0?null:i;var s=void 0;if(cn!==null){var o=cn.memoizedState;if(s=o.destroy,i!==null&&Np(i,o.deps)){r.memoizedState=nl(e,t,s,i);return}}Jt.flags|=n,r.memoizedState=nl(1|e,t,s,i)}function y0(n,e){return Uc(8390656,8,n,e)}function zp(n,e){return Fu(2048,8,n,e)}function Hx(n,e){return Fu(4,2,n,e)}function Gx(n,e){return Fu(4,4,n,e)}function Vx(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function Wx(n,e,t){return t=t!=null?t.concat([n]):null,Fu(4,4,Vx.bind(null,e,n),t)}function Fp(){}function Xx(n,e){var t=Ci();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Np(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function Yx(n,e){var t=Ci();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Np(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function qx(n,e,t){return Us&21?(Yi(t,e)||(t=Qv(),Jt.lanes|=t,zs|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,Jn=!0),n.memoizedState=t)}function C1(n,e){var t=It;It=t!==0&&4>t?t:4,n(!0);var i=vh.transition;vh.transition={};try{n(!1),e()}finally{It=t,vh.transition=i}}function $x(){return Ci().memoizedState}function P1(n,e,t){var i=os(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},Kx(n))Zx(e,t);else if(t=Px(n,e,t,i),t!==null){var r=Wn();Xi(t,n,i,r),Jx(t,e,i)}}function L1(n,e,t){var i=os(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(Kx(n))Zx(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Yi(a,o)){var l=e.interleaved;l===null?(r.next=r,Rp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=Px(n,e,r,i),t!==null&&(r=Wn(),Xi(t,n,i,r),Jx(t,e,i))}}function Kx(n){var e=n.alternate;return n===Jt||e!==null&&e===Jt}function Zx(n,e){Na=fu=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function Jx(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,pp(n,t)}}var du={readContext:Ri,useCallback:Ln,useContext:Ln,useEffect:Ln,useImperativeHandle:Ln,useInsertionEffect:Ln,useLayoutEffect:Ln,useMemo:Ln,useReducer:Ln,useRef:Ln,useState:Ln,useDebugValue:Ln,useDeferredValue:Ln,useTransition:Ln,useMutableSource:Ln,useSyncExternalStore:Ln,useId:Ln,unstable_isNewReconciler:!1},I1={readContext:Ri,useCallback:function(n,e){return Zi().memoizedState=[n,e===void 0?null:e],n},useContext:Ri,useEffect:y0,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,Uc(4194308,4,Vx.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Uc(4194308,4,n,e)},useInsertionEffect:function(n,e){return Uc(4,2,n,e)},useMemo:function(n,e){var t=Zi();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Zi();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=P1.bind(null,Jt,n),[i.memoizedState,n]},useRef:function(n){var e=Zi();return n={current:n},e.memoizedState=n},useState:M0,useDebugValue:Fp,useDeferredValue:function(n){return Zi().memoizedState=n},useTransition:function(){var n=M0(!1),e=n[0];return n=C1.bind(null,n[1]),Zi().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Jt,r=Zi();if(Wt){if(t===void 0)throw Error(Pe(407));t=t()}else{if(t=e(),xn===null)throw Error(Pe(349));Us&30||Ux(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,y0(Fx.bind(null,i,s,n),[n]),i.flags|=2048,nl(9,zx.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=Zi(),e=xn.identifierPrefix;if(Wt){var t=wr,i=Sr;t=(i&~(1<<32-Wi(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=el++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=R1++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},N1={readContext:Ri,useCallback:Xx,useContext:Ri,useEffect:zp,useImperativeHandle:Wx,useInsertionEffect:Hx,useLayoutEffect:Gx,useMemo:Yx,useReducer:xh,useRef:Bx,useState:function(){return xh(tl)},useDebugValue:Fp,useDeferredValue:function(n){var e=Ci();return qx(e,cn.memoizedState,n)},useTransition:function(){var n=xh(tl)[0],e=Ci().memoizedState;return[n,e]},useMutableSource:Nx,useSyncExternalStore:Dx,useId:$x,unstable_isNewReconciler:!1},D1={readContext:Ri,useCallback:Xx,useContext:Ri,useEffect:zp,useImperativeHandle:Wx,useInsertionEffect:Hx,useLayoutEffect:Gx,useMemo:Yx,useReducer:_h,useRef:Bx,useState:function(){return _h(tl)},useDebugValue:Fp,useDeferredValue:function(n){var e=Ci();return cn===null?e.memoizedState=n:qx(e,cn.memoizedState,n)},useTransition:function(){var n=_h(tl)[0],e=Ci().memoizedState;return[n,e]},useMutableSource:Nx,useSyncExternalStore:Dx,useId:$x,unstable_isNewReconciler:!1};function Fi(n,e){if(n&&n.defaultProps){e=Qt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function $f(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Qt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Ou={isMounted:function(n){return(n=n._reactInternals)?Xs(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Wn(),r=os(n),s=br(i,r);s.payload=e,t!=null&&(s.callback=t),e=rs(n,s,r),e!==null&&(Xi(e,n,r,i),Nc(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Wn(),r=os(n),s=br(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=rs(n,s,r),e!==null&&(Xi(e,n,r,i),Nc(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Wn(),i=os(n),r=br(t,i);r.tag=2,e!=null&&(r.callback=e),e=rs(n,r,i),e!==null&&(Xi(e,n,i,t),Nc(e,n,i))}};function S0(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!$a(t,i)||!$a(r,s):!0}function Qx(n,e,t){var i=!1,r=cs,s=e.contextType;return typeof s=="object"&&s!==null?s=Ri(s):(r=ei(e)?Ns:On.current,i=e.contextTypes,s=(i=i!=null)?Io(n,r):cs),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Ou,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function w0(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Ou.enqueueReplaceState(e,e.state,null)}function Kf(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},Cp(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Ri(s):(s=ei(e)?Ns:On.current,r.context=Io(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&($f(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Ou.enqueueReplaceState(r,r.state,null),uu(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function zo(n,e){try{var t="",i=e;do t+=ly(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function Mh(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function Zf(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var U1=typeof WeakMap=="function"?WeakMap:Map;function jx(n,e,t){t=br(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){mu||(mu=!0,od=i),Zf(n,e)},t}function e_(n,e,t){t=br(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){Zf(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){Zf(n,e),typeof i!="function"&&(ss===null?ss=new Set([this]):ss.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function E0(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new U1;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=K1.bind(null,n,e,t),e.then(n,n))}function T0(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function A0(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=br(-1,1),e.tag=2,rs(t,e,1))),t.lanes|=1),n)}var z1=Dr.ReactCurrentOwner,Jn=!1;function Vn(n,e,t,i){e.child=n===null?Cx(e,null,t,i):Do(e,n.child,t,i)}function b0(n,e,t,i,r){t=t.render;var s=e.ref;return Ro(e,r),i=Dp(n,e,t,i,s,r),t=Up(),n!==null&&!Jn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Nr(n,e,r)):(Wt&&t&&Sp(e),e.flags|=1,Vn(n,e,i,r),e.child)}function R0(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!Xp(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,t_(n,e,s,i,r)):(n=kc(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:$a,t(o,i)&&n.ref===e.ref)return Nr(n,e,r)}return e.flags|=1,n=as(s,i),n.ref=e.ref,n.return=e,e.child=n}function t_(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if($a(s,i)&&n.ref===e.ref)if(Jn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(Jn=!0);else return e.lanes=n.lanes,Nr(n,e,r)}return Jf(n,e,t,i,r)}function n_(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ft(So,li),li|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Ft(So,li),li|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Ft(So,li),li|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Ft(So,li),li|=i;return Vn(n,e,r,t),e.child}function i_(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function Jf(n,e,t,i,r){var s=ei(t)?Ns:On.current;return s=Io(e,s),Ro(e,r),t=Dp(n,e,t,i,s,r),i=Up(),n!==null&&!Jn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Nr(n,e,r)):(Wt&&i&&Sp(e),e.flags|=1,Vn(n,e,t,r),e.child)}function C0(n,e,t,i,r){if(ei(t)){var s=!0;su(e)}else s=!1;if(Ro(e,r),e.stateNode===null)zc(n,e),Qx(e,t,i),Kf(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=t.contextType;typeof c=="object"&&c!==null?c=Ri(c):(c=ei(t)?Ns:On.current,c=Io(e,c));var u=t.getDerivedStateFromProps,h=typeof u=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&w0(e,o,i,c),Xr=!1;var f=e.memoizedState;o.state=f,uu(e,i,o,r),l=e.memoizedState,a!==i||f!==l||jn.current||Xr?(typeof u=="function"&&($f(e,t,u,i),l=e.memoizedState),(a=Xr||S0(e,t,a,i,f,l,c))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,Lx(n,e),a=e.memoizedProps,c=e.type===e.elementType?a:Fi(e.type,a),o.props=c,h=e.pendingProps,f=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=Ri(l):(l=ei(t)?Ns:On.current,l=Io(e,l));var m=t.getDerivedStateFromProps;(u=typeof m=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==h||f!==l)&&w0(e,o,i,l),Xr=!1,f=e.memoizedState,o.state=f,uu(e,i,o,r);var g=e.memoizedState;a!==h||f!==g||jn.current||Xr?(typeof m=="function"&&($f(e,t,m,i),g=e.memoizedState),(c=Xr||S0(e,t,c,i,f,g,l)||!1)?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,g,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,g,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),o.props=i,o.state=g,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&f===n.memoizedState||(e.flags|=1024),i=!1)}return Qf(n,e,t,i,s,r)}function Qf(n,e,t,i,r,s){i_(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&p0(e,t,!1),Nr(n,e,s);i=e.stateNode,z1.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=Do(e,n.child,null,s),e.child=Do(e,null,a,s)):Vn(n,e,a,s),e.memoizedState=i.state,r&&p0(e,t,!0),e.child}function r_(n){var e=n.stateNode;e.pendingContext?d0(n,e.pendingContext,e.pendingContext!==e.context):e.context&&d0(n,e.context,!1),Pp(n,e.containerInfo)}function P0(n,e,t,i,r){return No(),Ep(r),e.flags|=256,Vn(n,e,t,i),e.child}var jf={dehydrated:null,treeContext:null,retryLane:0};function ed(n){return{baseLanes:n,cachePool:null,transitions:null}}function s_(n,e,t){var i=e.pendingProps,r=$t.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Ft($t,r&1),n===null)return Yf(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Hu(o,i,0,null),n=Ps(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=ed(t),e.memoizedState=jf,n):Op(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return F1(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=as(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=as(a,s):(s=Ps(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?ed(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=jf,i}return s=n.child,n=s.sibling,i=as(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function Op(n,e){return e=Hu({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function Hl(n,e,t,i){return i!==null&&Ep(i),Do(e,n.child,null,t),n=Op(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function F1(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=Mh(Error(Pe(422))),Hl(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Hu({mode:"visible",children:i.children},r,0,null),s=Ps(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Do(e,n.child,null,o),e.child.memoizedState=ed(o),e.memoizedState=jf,s);if(!(e.mode&1))return Hl(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(Pe(419)),i=Mh(s,i,void 0),Hl(n,e,o,i)}if(a=(o&n.childLanes)!==0,Jn||a){if(i=xn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Ir(n,r),Xi(i,n,r,-1))}return Wp(),i=Mh(Error(Pe(421))),Hl(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=Z1.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,hi=is(r.nextSibling),fi=e,Wt=!0,ki=null,n!==null&&(wi[Ei++]=Sr,wi[Ei++]=wr,wi[Ei++]=Ds,Sr=n.id,wr=n.overflow,Ds=e),e=Op(e,i.children),e.flags|=4096,e)}function L0(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),qf(n.return,e,t)}function yh(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function o_(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Vn(n,e,i.children,t),i=$t.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&L0(n,t,e);else if(n.tag===19)L0(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Ft($t,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&hu(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),yh(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&hu(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}yh(e,!0,t,null,s);break;case"together":yh(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function zc(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function Nr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),zs|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(Pe(153));if(e.child!==null){for(n=e.child,t=as(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=as(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function O1(n,e,t){switch(e.tag){case 3:r_(e),No();break;case 5:Ix(e);break;case 1:ei(e.type)&&su(e);break;case 4:Pp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Ft(lu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Ft($t,$t.current&1),e.flags|=128,null):t&e.child.childLanes?s_(n,e,t):(Ft($t,$t.current&1),n=Nr(n,e,t),n!==null?n.sibling:null);Ft($t,$t.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return o_(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Ft($t,$t.current),i)break;return null;case 22:case 23:return e.lanes=0,n_(n,e,t)}return Nr(n,e,t)}var a_,td,l_,c_;a_=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};td=function(){};l_=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,Rs(ir.current);var s=null;switch(t){case"input":r=wf(n,r),i=wf(n,i),s=[];break;case"select":r=Qt({},r,{value:void 0}),i=Qt({},i,{value:void 0}),s=[];break;case"textarea":r=Af(n,r),i=Af(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=iu)}Rf(t,i);var o;t=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Ha.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(c,t)),t=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Ha.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&Bt("scroll",n),s||a===l||(s=[])):(s=s||[]).push(c,l))}t&&(s=s||[]).push("style",t);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};c_=function(n,e,t,i){t!==i&&(e.flags|=4)};function sa(n,e){if(!Wt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function In(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function k1(n,e,t){var i=e.pendingProps;switch(wp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return In(e),null;case 1:return ei(e.type)&&ru(),In(e),null;case 3:return i=e.stateNode,Uo(),Ht(jn),Ht(On),Ip(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(kl(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,ki!==null&&(cd(ki),ki=null))),td(n,e),In(e),null;case 5:Lp(e);var r=Rs(ja.current);if(t=e.type,n!==null&&e.stateNode!=null)l_(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Pe(166));return In(e),null}if(n=Rs(ir.current),kl(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[ji]=e,i[Ja]=s,n=(e.mode&1)!==0,t){case"dialog":Bt("cancel",i),Bt("close",i);break;case"iframe":case"object":case"embed":Bt("load",i);break;case"video":case"audio":for(r=0;r<Ma.length;r++)Bt(Ma[r],i);break;case"source":Bt("error",i);break;case"img":case"image":case"link":Bt("error",i),Bt("load",i);break;case"details":Bt("toggle",i);break;case"input":Bm(i,s),Bt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Bt("invalid",i);break;case"textarea":Gm(i,s),Bt("invalid",i)}Rf(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Ol(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Ol(i.textContent,a,n),r=["children",""+a]):Ha.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Bt("scroll",i)}switch(t){case"input":Pl(i),Hm(i,s,!0);break;case"textarea":Pl(i),Vm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=iu)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Fv(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[ji]=e,n[Ja]=i,a_(n,e,!1,!1),e.stateNode=n;e:{switch(o=Cf(t,i),t){case"dialog":Bt("cancel",n),Bt("close",n),r=i;break;case"iframe":case"object":case"embed":Bt("load",n),r=i;break;case"video":case"audio":for(r=0;r<Ma.length;r++)Bt(Ma[r],n);r=i;break;case"source":Bt("error",n),r=i;break;case"img":case"image":case"link":Bt("error",n),Bt("load",n),r=i;break;case"details":Bt("toggle",n),r=i;break;case"input":Bm(n,i),r=wf(n,i),Bt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Qt({},i,{value:void 0}),Bt("invalid",n);break;case"textarea":Gm(n,i),r=Af(n,i),Bt("invalid",n);break;default:r=i}Rf(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?Bv(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Ov(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&Ga(n,l):typeof l=="number"&&Ga(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Ha.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Bt("scroll",n):l!=null&&lp(n,s,l,o))}switch(t){case"input":Pl(n),Hm(n,i,!1);break;case"textarea":Pl(n),Vm(n);break;case"option":i.value!=null&&n.setAttribute("value",""+ls(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?Eo(n,!!i.multiple,s,!1):i.defaultValue!=null&&Eo(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=iu)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return In(e),null;case 6:if(n&&e.stateNode!=null)c_(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Pe(166));if(t=Rs(ja.current),Rs(ir.current),kl(e)){if(i=e.stateNode,t=e.memoizedProps,i[ji]=e,(s=i.nodeValue!==t)&&(n=fi,n!==null))switch(n.tag){case 3:Ol(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Ol(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[ji]=e,e.stateNode=i}return In(e),null;case 13:if(Ht($t),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Wt&&hi!==null&&e.mode&1&&!(e.flags&128))bx(),No(),e.flags|=98560,s=!1;else if(s=kl(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(Pe(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Pe(317));s[ji]=e}else No(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;In(e),s=!1}else ki!==null&&(cd(ki),ki=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||$t.current&1?un===0&&(un=3):Wp())),e.updateQueue!==null&&(e.flags|=4),In(e),null);case 4:return Uo(),td(n,e),n===null&&Ka(e.stateNode.containerInfo),In(e),null;case 10:return bp(e.type._context),In(e),null;case 17:return ei(e.type)&&ru(),In(e),null;case 19:if(Ht($t),s=e.memoizedState,s===null)return In(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)sa(s,!1);else{if(un!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=hu(n),o!==null){for(e.flags|=128,sa(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Ft($t,$t.current&1|2),e.child}n=n.sibling}s.tail!==null&&nn()>Fo&&(e.flags|=128,i=!0,sa(s,!1),e.lanes=4194304)}else{if(!i)if(n=hu(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),sa(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Wt)return In(e),null}else 2*nn()-s.renderingStartTime>Fo&&t!==1073741824&&(e.flags|=128,i=!0,sa(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=nn(),e.sibling=null,t=$t.current,Ft($t,i?t&1|2:t&1),e):(In(e),null);case 22:case 23:return Vp(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?li&1073741824&&(In(e),e.subtreeFlags&6&&(e.flags|=8192)):In(e),null;case 24:return null;case 25:return null}throw Error(Pe(156,e.tag))}function B1(n,e){switch(wp(e),e.tag){case 1:return ei(e.type)&&ru(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return Uo(),Ht(jn),Ht(On),Ip(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return Lp(e),null;case 13:if(Ht($t),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(Pe(340));No()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Ht($t),null;case 4:return Uo(),null;case 10:return bp(e.type._context),null;case 22:case 23:return Vp(),null;case 24:return null;default:return null}}var Gl=!1,Un=!1,H1=typeof WeakSet=="function"?WeakSet:Set,$e=null;function yo(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){en(n,e,i)}else t.current=null}function nd(n,e,t){try{t()}catch(i){en(n,e,i)}}var I0=!1;function G1(n,e){if(kf=eu,n=px(),yp(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,c=0,u=0,h=n,f=null;t:for(;;){for(var m;h!==t||r!==0&&h.nodeType!==3||(a=o+r),h!==s||i!==0&&h.nodeType!==3||(l=o+i),h.nodeType===3&&(o+=h.nodeValue.length),(m=h.firstChild)!==null;)f=h,h=m;for(;;){if(h===n)break t;if(f===t&&++c===r&&(a=o),f===s&&++u===i&&(l=o),(m=h.nextSibling)!==null)break;h=f,f=h.parentNode}h=m}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Bf={focusedElem:n,selectionRange:t},eu=!1,$e=e;$e!==null;)if(e=$e,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,$e=n;else for(;$e!==null;){e=$e;try{var g=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var M=g.memoizedProps,v=g.memoizedState,d=e.stateNode,x=d.getSnapshotBeforeUpdate(e.elementType===e.type?M:Fi(e.type,M),v);d.__reactInternalSnapshotBeforeUpdate=x}break;case 3:var _=e.stateNode.containerInfo;_.nodeType===1?_.textContent="":_.nodeType===9&&_.documentElement&&_.removeChild(_.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Pe(163))}}catch(y){en(e,e.return,y)}if(n=e.sibling,n!==null){n.return=e.return,$e=n;break}$e=e.return}return g=I0,I0=!1,g}function Da(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&nd(e,t,s)}r=r.next}while(r!==i)}}function ku(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function id(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function u_(n){var e=n.alternate;e!==null&&(n.alternate=null,u_(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[ji],delete e[Ja],delete e[Vf],delete e[E1],delete e[T1])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function h_(n){return n.tag===5||n.tag===3||n.tag===4}function N0(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||h_(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function rd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=iu));else if(i!==4&&(n=n.child,n!==null))for(rd(n,e,t),n=n.sibling;n!==null;)rd(n,e,t),n=n.sibling}function sd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(sd(n,e,t),n=n.sibling;n!==null;)sd(n,e,t),n=n.sibling}var yn=null,Oi=!1;function Fr(n,e,t){for(t=t.child;t!==null;)f_(n,e,t),t=t.sibling}function f_(n,e,t){if(nr&&typeof nr.onCommitFiberUnmount=="function")try{nr.onCommitFiberUnmount(Lu,t)}catch{}switch(t.tag){case 5:Un||yo(t,e);case 6:var i=yn,r=Oi;yn=null,Fr(n,e,t),yn=i,Oi=r,yn!==null&&(Oi?(n=yn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):yn.removeChild(t.stateNode));break;case 18:yn!==null&&(Oi?(n=yn,t=t.stateNode,n.nodeType===8?ph(n.parentNode,t):n.nodeType===1&&ph(n,t),Ya(n)):ph(yn,t.stateNode));break;case 4:i=yn,r=Oi,yn=t.stateNode.containerInfo,Oi=!0,Fr(n,e,t),yn=i,Oi=r;break;case 0:case 11:case 14:case 15:if(!Un&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&nd(t,e,o),r=r.next}while(r!==i)}Fr(n,e,t);break;case 1:if(!Un&&(yo(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){en(t,e,a)}Fr(n,e,t);break;case 21:Fr(n,e,t);break;case 22:t.mode&1?(Un=(i=Un)||t.memoizedState!==null,Fr(n,e,t),Un=i):Fr(n,e,t);break;default:Fr(n,e,t)}}function D0(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new H1),e.forEach(function(i){var r=J1.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function Ni(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:yn=a.stateNode,Oi=!1;break e;case 3:yn=a.stateNode.containerInfo,Oi=!0;break e;case 4:yn=a.stateNode.containerInfo,Oi=!0;break e}a=a.return}if(yn===null)throw Error(Pe(160));f_(s,o,r),yn=null,Oi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){en(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)d_(e,n),e=e.sibling}function d_(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Ni(e,n),qi(n),i&4){try{Da(3,n,n.return),ku(3,n)}catch(M){en(n,n.return,M)}try{Da(5,n,n.return)}catch(M){en(n,n.return,M)}}break;case 1:Ni(e,n),qi(n),i&512&&t!==null&&yo(t,t.return);break;case 5:if(Ni(e,n),qi(n),i&512&&t!==null&&yo(t,t.return),n.flags&32){var r=n.stateNode;try{Ga(r,"")}catch(M){en(n,n.return,M)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&Uv(r,s),Cf(a,o);var c=Cf(a,s);for(o=0;o<l.length;o+=2){var u=l[o],h=l[o+1];u==="style"?Bv(r,h):u==="dangerouslySetInnerHTML"?Ov(r,h):u==="children"?Ga(r,h):lp(r,u,h,c)}switch(a){case"input":Ef(r,s);break;case"textarea":zv(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var m=s.value;m!=null?Eo(r,!!s.multiple,m,!1):f!==!!s.multiple&&(s.defaultValue!=null?Eo(r,!!s.multiple,s.defaultValue,!0):Eo(r,!!s.multiple,s.multiple?[]:"",!1))}r[Ja]=s}catch(M){en(n,n.return,M)}}break;case 6:if(Ni(e,n),qi(n),i&4){if(n.stateNode===null)throw Error(Pe(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(M){en(n,n.return,M)}}break;case 3:if(Ni(e,n),qi(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{Ya(e.containerInfo)}catch(M){en(n,n.return,M)}break;case 4:Ni(e,n),qi(n);break;case 13:Ni(e,n),qi(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Hp=nn())),i&4&&D0(n);break;case 22:if(u=t!==null&&t.memoizedState!==null,n.mode&1?(Un=(c=Un)||u,Ni(e,n),Un=c):Ni(e,n),qi(n),i&8192){if(c=n.memoizedState!==null,(n.stateNode.isHidden=c)&&!u&&n.mode&1)for($e=n,u=n.child;u!==null;){for(h=$e=u;$e!==null;){switch(f=$e,m=f.child,f.tag){case 0:case 11:case 14:case 15:Da(4,f,f.return);break;case 1:yo(f,f.return);var g=f.stateNode;if(typeof g.componentWillUnmount=="function"){i=f,t=f.return;try{e=i,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(M){en(i,t,M)}}break;case 5:yo(f,f.return);break;case 22:if(f.memoizedState!==null){z0(h);continue}}m!==null?(m.return=f,$e=m):z0(h)}u=u.sibling}e:for(u=null,h=n;;){if(h.tag===5){if(u===null){u=h;try{r=h.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=h.stateNode,l=h.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=kv("display",o))}catch(M){en(n,n.return,M)}}}else if(h.tag===6){if(u===null)try{h.stateNode.nodeValue=c?"":h.memoizedProps}catch(M){en(n,n.return,M)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===n)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===n)break e;for(;h.sibling===null;){if(h.return===null||h.return===n)break e;u===h&&(u=null),h=h.return}u===h&&(u=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Ni(e,n),qi(n),i&4&&D0(n);break;case 21:break;default:Ni(e,n),qi(n)}}function qi(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(h_(t)){var i=t;break e}t=t.return}throw Error(Pe(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Ga(r,""),i.flags&=-33);var s=N0(n);sd(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=N0(n);rd(n,a,o);break;default:throw Error(Pe(161))}}catch(l){en(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function V1(n,e,t){$e=n,p_(n)}function p_(n,e,t){for(var i=(n.mode&1)!==0;$e!==null;){var r=$e,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Gl;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||Un;a=Gl;var c=Un;if(Gl=o,(Un=l)&&!c)for($e=r;$e!==null;)o=$e,l=o.child,o.tag===22&&o.memoizedState!==null?F0(r):l!==null?(l.return=o,$e=l):F0(r);for(;s!==null;)$e=s,p_(s),s=s.sibling;$e=r,Gl=a,Un=c}U0(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,$e=s):U0(n)}}function U0(n){for(;$e!==null;){var e=$e;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Un||ku(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Un)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Fi(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&_0(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}_0(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var h=u.dehydrated;h!==null&&Ya(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Pe(163))}Un||e.flags&512&&id(e)}catch(f){en(e,e.return,f)}}if(e===n){$e=null;break}if(t=e.sibling,t!==null){t.return=e.return,$e=t;break}$e=e.return}}function z0(n){for(;$e!==null;){var e=$e;if(e===n){$e=null;break}var t=e.sibling;if(t!==null){t.return=e.return,$e=t;break}$e=e.return}}function F0(n){for(;$e!==null;){var e=$e;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{ku(4,e)}catch(l){en(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){en(e,r,l)}}var s=e.return;try{id(e)}catch(l){en(e,s,l)}break;case 5:var o=e.return;try{id(e)}catch(l){en(e,o,l)}}}catch(l){en(e,e.return,l)}if(e===n){$e=null;break}var a=e.sibling;if(a!==null){a.return=e.return,$e=a;break}$e=e.return}}var W1=Math.ceil,pu=Dr.ReactCurrentDispatcher,kp=Dr.ReactCurrentOwner,Ai=Dr.ReactCurrentBatchConfig,Tt=0,xn=null,an=null,En=0,li=0,So=ds(0),un=0,il=null,zs=0,Bu=0,Bp=0,Ua=null,Kn=null,Hp=0,Fo=1/0,xr=null,mu=!1,od=null,ss=null,Vl=!1,Jr=null,gu=0,za=0,ad=null,Fc=-1,Oc=0;function Wn(){return Tt&6?nn():Fc!==-1?Fc:Fc=nn()}function os(n){return n.mode&1?Tt&2&&En!==0?En&-En:b1.transition!==null?(Oc===0&&(Oc=Qv()),Oc):(n=It,n!==0||(n=window.event,n=n===void 0?16:sx(n.type)),n):1}function Xi(n,e,t,i){if(50<za)throw za=0,ad=null,Error(Pe(185));gl(n,t,i),(!(Tt&2)||n!==xn)&&(n===xn&&(!(Tt&2)&&(Bu|=t),un===4&&$r(n,En)),ti(n,i),t===1&&Tt===0&&!(e.mode&1)&&(Fo=nn()+500,zu&&ps()))}function ti(n,e){var t=n.callbackNode;by(n,e);var i=jc(n,n===xn?En:0);if(i===0)t!==null&&Ym(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&Ym(t),e===1)n.tag===0?A1(O0.bind(null,n)):Ex(O0.bind(null,n)),S1(function(){!(Tt&6)&&ps()}),t=null;else{switch(jv(i)){case 1:t=dp;break;case 4:t=Zv;break;case 16:t=Qc;break;case 536870912:t=Jv;break;default:t=Qc}t=S_(t,m_.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function m_(n,e){if(Fc=-1,Oc=0,Tt&6)throw Error(Pe(327));var t=n.callbackNode;if(Co()&&n.callbackNode!==t)return null;var i=jc(n,n===xn?En:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=vu(n,i);else{e=i;var r=Tt;Tt|=2;var s=v_();(xn!==n||En!==e)&&(xr=null,Fo=nn()+500,Cs(n,e));do try{q1();break}catch(a){g_(n,a)}while(!0);Ap(),pu.current=s,Tt=r,an!==null?e=0:(xn=null,En=0,e=un)}if(e!==0){if(e===2&&(r=Df(n),r!==0&&(i=r,e=ld(n,r))),e===1)throw t=il,Cs(n,0),$r(n,i),ti(n,nn()),t;if(e===6)$r(n,i);else{if(r=n.current.alternate,!(i&30)&&!X1(r)&&(e=vu(n,i),e===2&&(s=Df(n),s!==0&&(i=s,e=ld(n,s))),e===1))throw t=il,Cs(n,0),$r(n,i),ti(n,nn()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(Pe(345));case 2:Es(n,Kn,xr);break;case 3:if($r(n,i),(i&130023424)===i&&(e=Hp+500-nn(),10<e)){if(jc(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){Wn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=Gf(Es.bind(null,n,Kn,xr),e);break}Es(n,Kn,xr);break;case 4:if($r(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-Wi(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=nn()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*W1(i/1960))-i,10<i){n.timeoutHandle=Gf(Es.bind(null,n,Kn,xr),i);break}Es(n,Kn,xr);break;case 5:Es(n,Kn,xr);break;default:throw Error(Pe(329))}}}return ti(n,nn()),n.callbackNode===t?m_.bind(null,n):null}function ld(n,e){var t=Ua;return n.current.memoizedState.isDehydrated&&(Cs(n,e).flags|=256),n=vu(n,e),n!==2&&(e=Kn,Kn=t,e!==null&&cd(e)),n}function cd(n){Kn===null?Kn=n:Kn.push.apply(Kn,n)}function X1(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Yi(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function $r(n,e){for(e&=~Bp,e&=~Bu,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Wi(e),i=1<<t;n[t]=-1,e&=~i}}function O0(n){if(Tt&6)throw Error(Pe(327));Co();var e=jc(n,0);if(!(e&1))return ti(n,nn()),null;var t=vu(n,e);if(n.tag!==0&&t===2){var i=Df(n);i!==0&&(e=i,t=ld(n,i))}if(t===1)throw t=il,Cs(n,0),$r(n,e),ti(n,nn()),t;if(t===6)throw Error(Pe(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,Es(n,Kn,xr),ti(n,nn()),null}function Gp(n,e){var t=Tt;Tt|=1;try{return n(e)}finally{Tt=t,Tt===0&&(Fo=nn()+500,zu&&ps())}}function Fs(n){Jr!==null&&Jr.tag===0&&!(Tt&6)&&Co();var e=Tt;Tt|=1;var t=Ai.transition,i=It;try{if(Ai.transition=null,It=1,n)return n()}finally{It=i,Ai.transition=t,Tt=e,!(Tt&6)&&ps()}}function Vp(){li=So.current,Ht(So)}function Cs(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,y1(t)),an!==null)for(t=an.return;t!==null;){var i=t;switch(wp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&ru();break;case 3:Uo(),Ht(jn),Ht(On),Ip();break;case 5:Lp(i);break;case 4:Uo();break;case 13:Ht($t);break;case 19:Ht($t);break;case 10:bp(i.type._context);break;case 22:case 23:Vp()}t=t.return}if(xn=n,an=n=as(n.current,null),En=li=e,un=0,il=null,Bp=Bu=zs=0,Kn=Ua=null,bs!==null){for(e=0;e<bs.length;e++)if(t=bs[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}bs=null}return n}function g_(n,e){do{var t=an;try{if(Ap(),Dc.current=du,fu){for(var i=Jt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}fu=!1}if(Us=0,gn=cn=Jt=null,Na=!1,el=0,kp.current=null,t===null||t.return===null){un=1,il=e,an=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=En,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,u=a,h=u.tag;if(!(u.mode&1)&&(h===0||h===11||h===15)){var f=u.alternate;f?(u.updateQueue=f.updateQueue,u.memoizedState=f.memoizedState,u.lanes=f.lanes):(u.updateQueue=null,u.memoizedState=null)}var m=T0(o);if(m!==null){m.flags&=-257,A0(m,o,a,s,e),m.mode&1&&E0(s,c,e),e=m,l=c;var g=e.updateQueue;if(g===null){var M=new Set;M.add(l),e.updateQueue=M}else g.add(l);break e}else{if(!(e&1)){E0(s,c,e),Wp();break e}l=Error(Pe(426))}}else if(Wt&&a.mode&1){var v=T0(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),A0(v,o,a,s,e),Ep(zo(l,a));break e}}s=l=zo(l,a),un!==4&&(un=2),Ua===null?Ua=[s]:Ua.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=jx(s,l,e);x0(s,d);break e;case 1:a=l;var x=s.type,_=s.stateNode;if(!(s.flags&128)&&(typeof x.getDerivedStateFromError=="function"||_!==null&&typeof _.componentDidCatch=="function"&&(ss===null||!ss.has(_)))){s.flags|=65536,e&=-e,s.lanes|=e;var y=e_(s,a,e);x0(s,y);break e}}s=s.return}while(s!==null)}__(t)}catch(w){e=w,an===t&&t!==null&&(an=t=t.return);continue}break}while(!0)}function v_(){var n=pu.current;return pu.current=du,n===null?du:n}function Wp(){(un===0||un===3||un===2)&&(un=4),xn===null||!(zs&268435455)&&!(Bu&268435455)||$r(xn,En)}function vu(n,e){var t=Tt;Tt|=2;var i=v_();(xn!==n||En!==e)&&(xr=null,Cs(n,e));do try{Y1();break}catch(r){g_(n,r)}while(!0);if(Ap(),Tt=t,pu.current=i,an!==null)throw Error(Pe(261));return xn=null,En=0,un}function Y1(){for(;an!==null;)x_(an)}function q1(){for(;an!==null&&!xy();)x_(an)}function x_(n){var e=y_(n.alternate,n,li);n.memoizedProps=n.pendingProps,e===null?__(n):an=e,kp.current=null}function __(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=B1(t,e),t!==null){t.flags&=32767,an=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{un=6,an=null;return}}else if(t=k1(t,e,li),t!==null){an=t;return}if(e=e.sibling,e!==null){an=e;return}an=e=n}while(e!==null);un===0&&(un=5)}function Es(n,e,t){var i=It,r=Ai.transition;try{Ai.transition=null,It=1,$1(n,e,t,i)}finally{Ai.transition=r,It=i}return null}function $1(n,e,t,i){do Co();while(Jr!==null);if(Tt&6)throw Error(Pe(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(Pe(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(Ry(n,s),n===xn&&(an=xn=null,En=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Vl||(Vl=!0,S_(Qc,function(){return Co(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=Ai.transition,Ai.transition=null;var o=It;It=1;var a=Tt;Tt|=4,kp.current=null,G1(n,t),d_(t,n),p1(Bf),eu=!!kf,Bf=kf=null,n.current=t,V1(t),_y(),Tt=a,It=o,Ai.transition=s}else n.current=t;if(Vl&&(Vl=!1,Jr=n,gu=r),s=n.pendingLanes,s===0&&(ss=null),Sy(t.stateNode),ti(n,nn()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(mu)throw mu=!1,n=od,od=null,n;return gu&1&&n.tag!==0&&Co(),s=n.pendingLanes,s&1?n===ad?za++:(za=0,ad=n):za=0,ps(),null}function Co(){if(Jr!==null){var n=jv(gu),e=Ai.transition,t=It;try{if(Ai.transition=null,It=16>n?16:n,Jr===null)var i=!1;else{if(n=Jr,Jr=null,gu=0,Tt&6)throw Error(Pe(331));var r=Tt;for(Tt|=4,$e=n.current;$e!==null;){var s=$e,o=s.child;if($e.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for($e=c;$e!==null;){var u=$e;switch(u.tag){case 0:case 11:case 15:Da(8,u,s)}var h=u.child;if(h!==null)h.return=u,$e=h;else for(;$e!==null;){u=$e;var f=u.sibling,m=u.return;if(u_(u),u===c){$e=null;break}if(f!==null){f.return=m,$e=f;break}$e=m}}}var g=s.alternate;if(g!==null){var M=g.child;if(M!==null){g.child=null;do{var v=M.sibling;M.sibling=null,M=v}while(M!==null)}}$e=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,$e=o;else e:for(;$e!==null;){if(s=$e,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Da(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,$e=d;break e}$e=s.return}}var x=n.current;for($e=x;$e!==null;){o=$e;var _=o.child;if(o.subtreeFlags&2064&&_!==null)_.return=o,$e=_;else e:for(o=x;$e!==null;){if(a=$e,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:ku(9,a)}}catch(w){en(a,a.return,w)}if(a===o){$e=null;break e}var y=a.sibling;if(y!==null){y.return=a.return,$e=y;break e}$e=a.return}}if(Tt=r,ps(),nr&&typeof nr.onPostCommitFiberRoot=="function")try{nr.onPostCommitFiberRoot(Lu,n)}catch{}i=!0}return i}finally{It=t,Ai.transition=e}}return!1}function k0(n,e,t){e=zo(t,e),e=jx(n,e,1),n=rs(n,e,1),e=Wn(),n!==null&&(gl(n,1,e),ti(n,e))}function en(n,e,t){if(n.tag===3)k0(n,n,t);else for(;e!==null;){if(e.tag===3){k0(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(ss===null||!ss.has(i))){n=zo(t,n),n=e_(e,n,1),e=rs(e,n,1),n=Wn(),e!==null&&(gl(e,1,n),ti(e,n));break}}e=e.return}}function K1(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=Wn(),n.pingedLanes|=n.suspendedLanes&t,xn===n&&(En&t)===t&&(un===4||un===3&&(En&130023424)===En&&500>nn()-Hp?Cs(n,0):Bp|=t),ti(n,e)}function M_(n,e){e===0&&(n.mode&1?(e=Nl,Nl<<=1,!(Nl&130023424)&&(Nl=4194304)):e=1);var t=Wn();n=Ir(n,e),n!==null&&(gl(n,e,t),ti(n,t))}function Z1(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),M_(n,t)}function J1(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(Pe(314))}i!==null&&i.delete(e),M_(n,t)}var y_;y_=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||jn.current)Jn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return Jn=!1,O1(n,e,t);Jn=!!(n.flags&131072)}else Jn=!1,Wt&&e.flags&1048576&&Tx(e,au,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;zc(n,e),n=e.pendingProps;var r=Io(e,On.current);Ro(e,t),r=Dp(null,e,i,n,r,t);var s=Up();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,ei(i)?(s=!0,su(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Cp(e),r.updater=Ou,e.stateNode=r,r._reactInternals=e,Kf(e,i,n,t),e=Qf(null,e,i,!0,s,t)):(e.tag=0,Wt&&s&&Sp(e),Vn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(zc(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=j1(i),n=Fi(i,n),r){case 0:e=Jf(null,e,i,n,t);break e;case 1:e=C0(null,e,i,n,t);break e;case 11:e=b0(null,e,i,n,t);break e;case 14:e=R0(null,e,i,Fi(i.type,n),t);break e}throw Error(Pe(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Fi(i,r),Jf(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Fi(i,r),C0(n,e,i,r,t);case 3:e:{if(r_(e),n===null)throw Error(Pe(387));i=e.pendingProps,s=e.memoizedState,r=s.element,Lx(n,e),uu(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=zo(Error(Pe(423)),e),e=P0(n,e,i,t,r);break e}else if(i!==r){r=zo(Error(Pe(424)),e),e=P0(n,e,i,t,r);break e}else for(hi=is(e.stateNode.containerInfo.firstChild),fi=e,Wt=!0,ki=null,t=Cx(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(No(),i===r){e=Nr(n,e,t);break e}Vn(n,e,i,t)}e=e.child}return e;case 5:return Ix(e),n===null&&Yf(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,Hf(i,r)?o=null:s!==null&&Hf(i,s)&&(e.flags|=32),i_(n,e),Vn(n,e,o,t),e.child;case 6:return n===null&&Yf(e),null;case 13:return s_(n,e,t);case 4:return Pp(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=Do(e,null,i,t):Vn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Fi(i,r),b0(n,e,i,r,t);case 7:return Vn(n,e,e.pendingProps,t),e.child;case 8:return Vn(n,e,e.pendingProps.children,t),e.child;case 12:return Vn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Ft(lu,i._currentValue),i._currentValue=o,s!==null)if(Yi(s.value,o)){if(s.children===r.children&&!jn.current){e=Nr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=br(-1,t&-t),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),qf(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(Pe(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),qf(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Vn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,Ro(e,t),r=Ri(r),i=i(r),e.flags|=1,Vn(n,e,i,t),e.child;case 14:return i=e.type,r=Fi(i,e.pendingProps),r=Fi(i.type,r),R0(n,e,i,r,t);case 15:return t_(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Fi(i,r),zc(n,e),e.tag=1,ei(i)?(n=!0,su(e)):n=!1,Ro(e,t),Qx(e,i,r),Kf(e,i,r,t),Qf(null,e,i,!0,n,t);case 19:return o_(n,e,t);case 22:return n_(n,e,t)}throw Error(Pe(156,e.tag))};function S_(n,e){return Kv(n,e)}function Q1(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ti(n,e,t,i){return new Q1(n,e,t,i)}function Xp(n){return n=n.prototype,!(!n||!n.isReactComponent)}function j1(n){if(typeof n=="function")return Xp(n)?1:0;if(n!=null){if(n=n.$$typeof,n===up)return 11;if(n===hp)return 14}return 2}function as(n,e){var t=n.alternate;return t===null?(t=Ti(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function kc(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")Xp(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case ho:return Ps(t.children,r,s,e);case cp:o=8,r|=8;break;case _f:return n=Ti(12,t,e,r|2),n.elementType=_f,n.lanes=s,n;case Mf:return n=Ti(13,t,e,r),n.elementType=Mf,n.lanes=s,n;case yf:return n=Ti(19,t,e,r),n.elementType=yf,n.lanes=s,n;case Iv:return Hu(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Pv:o=10;break e;case Lv:o=9;break e;case up:o=11;break e;case hp:o=14;break e;case Wr:o=16,i=null;break e}throw Error(Pe(130,n==null?n:typeof n,""))}return e=Ti(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function Ps(n,e,t,i){return n=Ti(7,n,i,e),n.lanes=t,n}function Hu(n,e,t,i){return n=Ti(22,n,i,e),n.elementType=Iv,n.lanes=t,n.stateNode={isHidden:!1},n}function Sh(n,e,t){return n=Ti(6,n,null,e),n.lanes=t,n}function wh(n,e,t){return e=Ti(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function eS(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ih(0),this.expirationTimes=ih(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ih(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Yp(n,e,t,i,r,s,o,a,l){return n=new eS(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Ti(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Cp(s),n}function tS(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:uo,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function w_(n){if(!n)return cs;n=n._reactInternals;e:{if(Xs(n)!==n||n.tag!==1)throw Error(Pe(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(ei(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Pe(171))}if(n.tag===1){var t=n.type;if(ei(t))return wx(n,t,e)}return e}function E_(n,e,t,i,r,s,o,a,l){return n=Yp(t,i,!0,n,r,s,o,a,l),n.context=w_(null),t=n.current,i=Wn(),r=os(t),s=br(i,r),s.callback=e??null,rs(t,s,r),n.current.lanes=r,gl(n,r,i),ti(n,i),n}function Gu(n,e,t,i){var r=e.current,s=Wn(),o=os(r);return t=w_(t),e.context===null?e.context=t:e.pendingContext=t,e=br(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=rs(r,e,o),n!==null&&(Xi(n,r,o,s),Nc(n,r,o)),o}function xu(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function B0(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function qp(n,e){B0(n,e),(n=n.alternate)&&B0(n,e)}function nS(){return null}var T_=typeof reportError=="function"?reportError:function(n){console.error(n)};function $p(n){this._internalRoot=n}Vu.prototype.render=$p.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(Pe(409));Gu(n,e,null,null)};Vu.prototype.unmount=$p.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;Fs(function(){Gu(null,n,null,null)}),e[Lr]=null}};function Vu(n){this._internalRoot=n}Vu.prototype.unstable_scheduleHydration=function(n){if(n){var e=nx();n={blockedOn:null,target:n,priority:e};for(var t=0;t<qr.length&&e!==0&&e<qr[t].priority;t++);qr.splice(t,0,n),t===0&&rx(n)}};function Kp(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Wu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function H0(){}function iS(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=xu(o);s.call(c)}}var o=E_(e,i,n,0,null,!1,!1,"",H0);return n._reactRootContainer=o,n[Lr]=o.current,Ka(n.nodeType===8?n.parentNode:n),Fs(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=xu(l);a.call(c)}}var l=Yp(n,0,!1,null,null,!1,!1,"",H0);return n._reactRootContainer=l,n[Lr]=l.current,Ka(n.nodeType===8?n.parentNode:n),Fs(function(){Gu(e,l,t,i)}),l}function Xu(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=xu(o);a.call(l)}}Gu(e,o,n,r)}else o=iS(t,e,n,r,i);return xu(o)}ex=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=_a(e.pendingLanes);t!==0&&(pp(e,t|1),ti(e,nn()),!(Tt&6)&&(Fo=nn()+500,ps()))}break;case 13:Fs(function(){var i=Ir(n,1);if(i!==null){var r=Wn();Xi(i,n,1,r)}}),qp(n,1)}};mp=function(n){if(n.tag===13){var e=Ir(n,134217728);if(e!==null){var t=Wn();Xi(e,n,134217728,t)}qp(n,134217728)}};tx=function(n){if(n.tag===13){var e=os(n),t=Ir(n,e);if(t!==null){var i=Wn();Xi(t,n,e,i)}qp(n,e)}};nx=function(){return It};ix=function(n,e){var t=It;try{return It=n,e()}finally{It=t}};Lf=function(n,e,t){switch(e){case"input":if(Ef(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=Uu(i);if(!r)throw Error(Pe(90));Dv(i),Ef(i,r)}}}break;case"textarea":zv(n,t);break;case"select":e=t.value,e!=null&&Eo(n,!!t.multiple,e,!1)}};Vv=Gp;Wv=Fs;var rS={usingClientEntryPoint:!1,Events:[xl,go,Uu,Hv,Gv,Gp]},oa={findFiberByHostInstance:As,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},sS={bundleType:oa.bundleType,version:oa.version,rendererPackageName:oa.rendererPackageName,rendererConfig:oa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Dr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=qv(n),n===null?null:n.stateNode},findFiberByHostInstance:oa.findFiberByHostInstance||nS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Wl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Wl.isDisabled&&Wl.supportsFiber)try{Lu=Wl.inject(sS),nr=Wl}catch{}}gi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=rS;gi.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Kp(e))throw Error(Pe(200));return tS(n,e,null,t)};gi.createRoot=function(n,e){if(!Kp(n))throw Error(Pe(299));var t=!1,i="",r=T_;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Yp(n,1,!1,null,null,t,!1,i,r),n[Lr]=e.current,Ka(n.nodeType===8?n.parentNode:n),new $p(e)};gi.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(Pe(188)):(n=Object.keys(n).join(","),Error(Pe(268,n)));return n=qv(e),n=n===null?null:n.stateNode,n};gi.flushSync=function(n){return Fs(n)};gi.hydrate=function(n,e,t){if(!Wu(e))throw Error(Pe(200));return Xu(null,n,e,!0,t)};gi.hydrateRoot=function(n,e,t){if(!Kp(n))throw Error(Pe(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=T_;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=E_(e,null,n,1,t??null,r,!1,s,o),n[Lr]=e.current,Ka(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new Vu(e)};gi.render=function(n,e,t){if(!Wu(e))throw Error(Pe(200));return Xu(null,n,e,!1,t)};gi.unmountComponentAtNode=function(n){if(!Wu(n))throw Error(Pe(40));return n._reactRootContainer?(Fs(function(){Xu(null,null,n,!1,function(){n._reactRootContainer=null,n[Lr]=null})}),!0):!1};gi.unstable_batchedUpdates=Gp;gi.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!Wu(t))throw Error(Pe(200));if(n==null||n._reactInternals===void 0)throw Error(Pe(38));return Xu(n,e,t,!1,i)};gi.version="18.3.1-next-f1338f8080-20240426";function A_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(A_)}catch(n){console.error(n)}}A_(),Av.exports=gi;var oS=Av.exports,b_,G0=oS;b_=G0.createRoot,G0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Zp="187",aS=0,V0=1,lS=2,Bc=1,R_=2,ya=3,Os=0,Xn=1,rn=2,Ls=0,Fa=1,Pi=2,W0=3,X0=4,cS=5,co=100,uS=101,hS=102,fS=103,dS=104,pS=200,mS=201,gS=202,vS=203,C_=204,P_=205,xS=206,_S=207,MS=208,yS=209,SS=210,wS=211,ES=212,TS=213,AS=214,ud=0,hd=1,fd=2,rl=3,dd=4,pd=5,md=6,gd=7,Yu=0,bS=1,RS=2,Rr=0,Jp=1,Qp=2,jp=3,qu=4,em=5,tm=6,nm=7,L_=300,Oo=301,sl=302,Eh=303,Th=304,ol=1e3,Er=1001,vd=1002,Sn=1003,CS=1004,Xl=1005,Qn=1006,Ah=1007,Qr=1008,ui=1009,I_=1010,N_=1011,al=1012,im=1013,sr=1014,Gi=1015,zn=1016,rm=1017,sm=1018,ko=1020,D_=35902,U_=35899,z_=1021,F_=1022,tr=1023,us=1026,jr=1027,om=1028,am=1029,ks=1030,lm=1031,cm=1033,Hc=33776,Gc=33777,Vc=33778,Wc=33779,xd=35840,_d=35841,Md=35842,yd=35843,Sd=36196,wd=37492,Ed=37496,Td=37488,Ad=37489,_u=37490,bd=37491,Rd=37808,Cd=37809,Pd=37810,Ld=37811,Id=37812,Nd=37813,Dd=37814,Ud=37815,zd=37816,Fd=37817,Od=37818,kd=37819,Bd=37820,Hd=37821,Gd=36492,Vd=36494,Wd=36495,Xd=36283,Yd=36284,Mu=36285,qd=36286,PS=3200,O_=3201,Bo=0,LS=1,Kr="",ci="srgb",yu="srgb-linear",Su="linear",Pt="srgb",bh=7680,IS=519,NS=512,DS=513,US=514,k_=515,zS=516,FS=517,B_=518,H_=519,OS=35044,Xc=35048,Y0="300 es",Vi=2e3,ll=2001;function kS(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function wu(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function BS(){const n=wu("canvas");return n.style.display="block",n}const q0={};function $0(...n){const e="THREE."+n.shift();console.log(e,...n)}function G_(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ct(...n){n=G_(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Rt(...n){n=G_(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Yc(...n){const e=n.join(" ");e in q0||(q0[e]=!0,ct(...n))}function HS(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const GS={[ud]:ud,[fd]:md,[dd]:dd,[rl]:pd,[hd]:hd,[md]:fd,[gd]:gd,[pd]:rl};class Ys{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rh=Math.PI/180,Eu=180/Math.PI;function Ko(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[t&63|128]+Nn[t>>8&255]+"-"+Nn[t>>16&255]+Nn[t>>24&255]+Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]).toLowerCase()}function gt(n,e,t){return Math.max(e,Math.min(t,n))}function VS(n,e){return(n%e+e)%e}function Ch(n,e,t){return(1-t)*n+t*e}function WS(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function um(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function XS(n,e){if(e.constructor===Float32Array)return n;const t=um(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function YS(n,e){if(e.constructor===Float32Array)return n;const t=um(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Rm=class Rm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Rm.prototype.isVector2=!0;let ve=Rm;class pi{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],f=s[o+0],m=s[o+1],g=s[o+2],M=s[o+3];if(h!==M||l!==f||c!==m||u!==g){let v=l*f+c*m+u*g+h*M;v<0&&(f=-f,m=-m,g=-g,M=-M,v=-v);let d=1-a;if(v<.9995){const x=Math.acos(v),_=Math.sin(x);d=Math.sin(d*x)/_,a=Math.sin(a*x)/_,l=l*d+f*a,c=c*d+m*a,u=u*d+g*a,h=h*d+M*a}else{l=l*d+f*a,c=c*d+m*a,u=u*d+g*a,h=h*d+M*a;const x=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=x,c*=x,u*=x,h*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[o],f=s[o+1],m=s[o+2],g=s[o+3];return e[t]=a*g+u*h+l*m-c*f,e[t+1]=l*g+u*f+c*h-a*m,e[t+2]=c*g+u*m+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),h=a(s/2),f=l(i/2),m=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*m*g,this._y=c*m*h-f*u*g,this._z=c*u*g+f*m*h,this._w=c*u*h-f*m*g;break;case"YXZ":this._x=f*u*h+c*m*g,this._y=c*m*h-f*u*g,this._z=c*u*g-f*m*h,this._w=c*u*h+f*m*g;break;case"ZXY":this._x=f*u*h-c*m*g,this._y=c*m*h+f*u*g,this._z=c*u*g+f*m*h,this._w=c*u*h-f*m*g;break;case"ZYX":this._x=f*u*h-c*m*g,this._y=c*m*h+f*u*g,this._z=c*u*g-f*m*h,this._w=c*u*h+f*m*g;break;case"YZX":this._x=f*u*h+c*m*g,this._y=c*m*h+f*u*g,this._z=c*u*g-f*m*h,this._w=c*u*h-f*m*g;break;case"XZY":this._x=f*u*h-c*m*g,this._y=c*m*h-f*u*g,this._z=c*u*g+f*m*h,this._w=c*u*h+f*m*g;break;default:ct("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-l)*m,this._y=(s-c)*m,this._z=(o-r)*m}else if(i>a&&i>h){const m=2*Math.sqrt(1+i-a-h);this._w=(u-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+c)/m}else if(a>h){const m=2*Math.sqrt(1+a-i-h);this._w=(s-c)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+h-i-a);this._w=(o-r)/m,this._x=(s+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Cm=class Cm{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(K0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(K0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ph.copy(this).projectOnVector(e),this.sub(Ph)}reflect(e){return this.sub(Ph.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Cm.prototype.isVector3=!0;let N=Cm;const Ph=new N,K0=new pi,Pm=class Pm{constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],m=i[5],g=i[8],M=r[0],v=r[3],d=r[6],x=r[1],_=r[4],y=r[7],w=r[2],E=r[5],p=r[8];return s[0]=o*M+a*x+l*w,s[3]=o*v+a*_+l*E,s[6]=o*d+a*y+l*p,s[1]=c*M+u*x+h*w,s[4]=c*v+u*_+h*E,s[7]=c*d+u*y+h*p,s[2]=f*M+m*x+g*w,s[5]=f*v+m*_+g*E,s[8]=f*d+m*y+g*p,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*s,m=c*s-o*l,g=t*h+i*f+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/g;return e[0]=h*M,e[1]=(r*c-u*i)*M,e[2]=(a*i-r*o)*M,e[3]=f*M,e[4]=(u*t-r*l)*M,e[5]=(r*s-a*t)*M,e[6]=m*M,e[7]=(i*l-c*t)*M,e[8]=(o*t-i*s)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Yc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Lh.makeScale(e,t)),this}rotate(e){return Yc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Lh.makeRotation(-e)),this}translate(e,t){return Yc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Lh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Pm.prototype.isMatrix3=!0;let ut=Pm;const Lh=new ut,Z0=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),J0=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qS(){const n={enabled:!0,workingColorSpace:yu,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Pt&&(r.r=Cr(r.r),r.g=Cr(r.g),r.b=Cr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pt&&(r.r=Po(r.r),r.g=Po(r.g),r.b=Po(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Kr?Su:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[yu]:{primaries:e,whitePoint:i,transfer:Su,toXYZ:Z0,fromXYZ:J0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ci},outputColorSpaceConfig:{drawingBufferColorSpace:ci}},[ci]:{primaries:e,whitePoint:i,transfer:Pt,toXYZ:Z0,fromXYZ:J0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ci}}}),n}const St=qS();function Cr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Po(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let $s;class $S{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{$s===void 0&&($s=wu("canvas")),$s.width=e.width,$s.height=e.height;const r=$s.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=$s}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=wu("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Cr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Cr(t[i]/255)*255):t[i]=Cr(t[i]);return{data:t,width:e.width,height:e.height}}else return ct("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let KS=0;class hm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:KS++}),this.uuid=Ko(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ih(r[o].image)):s.push(Ih(r[o]))}else s=Ih(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Ih(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?$S.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ct("Texture: Unable to serialize Texture."),{})}let ZS=0;const Nh=new N;class Tn extends Ys{constructor(e=Tn.DEFAULT_IMAGE,t=Tn.DEFAULT_MAPPING,i=Er,r=Er,s=Qn,o=Qr,a=tr,l=ui,c=Tn.DEFAULT_ANISOTROPY,u=Kr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ZS++}),this.uuid=Ko(),this.name="",this.source=new hm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ve(0,0),this.repeat=new ve(1,1),this.center=new ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Nh).x}get height(){return this.source.getSize(Nh).y}get depth(){return this.source.getSize(Nh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){ct(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){ct(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==L_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ol:e.x=e.x-Math.floor(e.x);break;case Er:e.x=e.x<0?0:1;break;case vd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ol:e.y=e.y-Math.floor(e.y);break;case Er:e.y=e.y<0?0:1;break;case vd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=L_;Tn.DEFAULT_ANISOTROPY=1;const Lm=class Lm{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],m=l[5],g=l[9],M=l[2],v=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-M)<.01&&Math.abs(g-v)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+M)<.1&&Math.abs(g+v)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(c+1)/2,y=(m+1)/2,w=(d+1)/2,E=(u+f)/4,p=(h+M)/4,S=(g+v)/4;return _>y&&_>w?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=E/i,s=p/i):y>w?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=E/r,s=S/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=p/s,r=S/s),this.set(i,r,s,t),this}let x=Math.sqrt((v-g)*(v-g)+(h-M)*(h-M)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(v-g)/x,this.y=(h-M)/x,this.z=(f-u)/x,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(gt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Lm.prototype.isVector4=!0;let Xt=Lm;class JS extends Ys{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Tn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Qn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new hm(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fn extends JS{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class V_ extends Tn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class QS extends Tn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Cu=class Cu{constructor(e,t,i,r,s,o,a,l,c,u,h,f,m,g,M,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,h,f,m,g,M,v)}set(e,t,i,r,s,o,a,l,c,u,h,f,m,g,M,v){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=m,d[7]=g,d[11]=M,d[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Cu().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Ks.setFromMatrixColumn(e,0).length(),s=1/Ks.setFromMatrixColumn(e,1).length(),o=1/Ks.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=o*u,m=o*h,g=a*u,M=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=m+g*c,t[5]=f-M*c,t[9]=-a*l,t[2]=M-f*c,t[6]=g+m*c,t[10]=o*l}else if(e.order==="YXZ"){const f=l*u,m=l*h,g=c*u,M=c*h;t[0]=f+M*a,t[4]=g*a-m,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=m*a-g,t[6]=M+f*a,t[10]=o*l}else if(e.order==="ZXY"){const f=l*u,m=l*h,g=c*u,M=c*h;t[0]=f-M*a,t[4]=-o*h,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*u,t[9]=M-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const f=o*u,m=o*h,g=a*u,M=a*h;t[0]=l*u,t[4]=g*c-m,t[8]=f*c+M,t[1]=l*h,t[5]=M*c+f,t[9]=m*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const f=o*l,m=o*c,g=a*l,M=a*c;t[0]=l*u,t[4]=M-f*h,t[8]=g*h+m,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=m*h+g,t[10]=f-M*h}else if(e.order==="XZY"){const f=o*l,m=o*c,g=a*l,M=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+M,t[5]=o*u,t[9]=m*h-g,t[2]=g*h-m,t[6]=a*u,t[10]=M*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jS,e,ew)}lookAt(e,t,i){const r=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Or.crossVectors(i,oi),Or.lengthSq()===0&&(Math.abs(i.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Or.crossVectors(i,oi)),Or.normalize(),Yl.crossVectors(oi,Or),r[0]=Or.x,r[4]=Yl.x,r[8]=oi.x,r[1]=Or.y,r[5]=Yl.y,r[9]=oi.y,r[2]=Or.z,r[6]=Yl.z,r[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],m=i[13],g=i[2],M=i[6],v=i[10],d=i[14],x=i[3],_=i[7],y=i[11],w=i[15],E=r[0],p=r[4],S=r[8],R=r[12],b=r[1],L=r[5],I=r[9],V=r[13],P=r[2],H=r[6],X=r[10],U=r[14],G=r[3],O=r[7],K=r[11],z=r[15];return s[0]=o*E+a*b+l*P+c*G,s[4]=o*p+a*L+l*H+c*O,s[8]=o*S+a*I+l*X+c*K,s[12]=o*R+a*V+l*U+c*z,s[1]=u*E+h*b+f*P+m*G,s[5]=u*p+h*L+f*H+m*O,s[9]=u*S+h*I+f*X+m*K,s[13]=u*R+h*V+f*U+m*z,s[2]=g*E+M*b+v*P+d*G,s[6]=g*p+M*L+v*H+d*O,s[10]=g*S+M*I+v*X+d*K,s[14]=g*R+M*V+v*U+d*z,s[3]=x*E+_*b+y*P+w*G,s[7]=x*p+_*L+y*H+w*O,s[11]=x*S+_*I+y*X+w*K,s[15]=x*R+_*V+y*U+w*z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],m=e[14],g=e[3],M=e[7],v=e[11],d=e[15],x=l*m-c*f,_=a*m-c*h,y=a*f-l*h,w=o*m-c*u,E=o*f-l*u,p=o*h-a*u;return t*(M*x-v*_+d*y)-i*(g*x-v*w+d*E)+r*(g*_-M*w+d*p)-s*(g*y-M*E+v*p)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],m=e[11],g=e[12],M=e[13],v=e[14],d=e[15],x=t*a-i*o,_=t*l-r*o,y=t*c-s*o,w=i*l-r*a,E=i*c-s*a,p=r*c-s*l,S=u*M-h*g,R=u*v-f*g,b=u*d-m*g,L=h*v-f*M,I=h*d-m*M,V=f*d-m*v,P=x*V-_*I+y*L+w*b-E*R+p*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const H=1/P;return e[0]=(a*V-l*I+c*L)*H,e[1]=(r*I-i*V-s*L)*H,e[2]=(M*p-v*E+d*w)*H,e[3]=(f*E-h*p-m*w)*H,e[4]=(l*b-o*V-c*R)*H,e[5]=(t*V-r*b+s*R)*H,e[6]=(v*y-g*p-d*_)*H,e[7]=(u*p-f*y+m*_)*H,e[8]=(o*I-a*b+c*S)*H,e[9]=(i*b-t*I-s*S)*H,e[10]=(g*E-M*y+d*x)*H,e[11]=(h*y-u*E-m*x)*H,e[12]=(a*R-o*L-l*S)*H,e[13]=(t*L-i*R+r*S)*H,e[14]=(M*_-g*w-v*x)*H,e[15]=(u*w-h*_+f*x)*H,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,f=s*c,m=s*u,g=s*h,M=o*u,v=o*h,d=a*h,x=l*c,_=l*u,y=l*h,w=i.x,E=i.y,p=i.z;return r[0]=(1-(M+d))*w,r[1]=(m+y)*w,r[2]=(g-_)*w,r[3]=0,r[4]=(m-y)*E,r[5]=(1-(f+d))*E,r[6]=(v+x)*E,r[7]=0,r[8]=(g+_)*p,r[9]=(v-x)*p,r[10]=(1-(f+M))*p,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Ks.set(r[0],r[1],r[2]).length();const a=Ks.set(r[4],r[5],r[6]).length(),l=Ks.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Di.copy(this);const c=1/o,u=1/a,h=1/l;return Di.elements[0]*=c,Di.elements[1]*=c,Di.elements[2]*=c,Di.elements[4]*=u,Di.elements[5]*=u,Di.elements[6]*=u,Di.elements[8]*=h,Di.elements[9]*=h,Di.elements[10]*=h,t.setFromRotationMatrix(Di),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Vi,l=!1){const c=this.elements,u=2*s/(t-e),h=2*s/(i-r),f=(t+e)/(t-e),m=(i+r)/(i-r);let g,M;if(l)g=s/(o-s),M=o*s/(o-s);else if(a===Vi)g=-(o+s)/(o-s),M=-2*o*s/(o-s);else if(a===ll)g=-o/(o-s),M=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Vi,l=!1){const c=this.elements,u=2/(t-e),h=2/(i-r),f=-(t+e)/(t-e),m=-(i+r)/(i-r);let g,M;if(l)g=1/(o-s),M=o/(o-s);else if(a===Vi)g=-2/(o-s),M=-(o+s)/(o-s);else if(a===ll)g=-1/(o-s),M=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Cu.prototype.isMatrix4=!0;let vt=Cu;const Ks=new N,Di=new vt,jS=new N(0,0,0),ew=new N(1,1,1),Or=new N,Yl=new N,oi=new N,Q0=new vt,j0=new pi;class ii{constructor(e=0,t=0,i=0,r=ii.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(gt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-gt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:ct("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Q0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Q0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return j0.setFromEuler(this),this.setFromQuaternion(j0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ii.DEFAULT_ORDER="XYZ";class W_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let tw=0;const eg=new N,Zs=new pi,ur=new vt,ql=new N,aa=new N,nw=new N,iw=new pi,tg=new N(1,0,0),ng=new N(0,1,0),ig=new N(0,0,1),rg={type:"added"},rw={type:"removed"},Js={type:"childadded",child:null},Dh={type:"childremoved",child:null};class ln extends Ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tw++}),this.uuid=Ko(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ln.DEFAULT_UP.clone();const e=new N,t=new ii,i=new pi,r=new N(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new vt},normalMatrix:{value:new ut}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=ln.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new W_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis(tg,e)}rotateY(e){return this.rotateOnAxis(ng,e)}rotateZ(e){return this.rotateOnAxis(ig,e)}translateOnAxis(e,t){return eg.copy(e).applyQuaternion(this.quaternion),this.position.add(eg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tg,e)}translateY(e){return this.translateOnAxis(ng,e)}translateZ(e){return this.translateOnAxis(ig,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ur.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ql.copy(e):ql.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ur.lookAt(aa,ql,this.up):ur.lookAt(ql,aa,this.up),this.quaternion.setFromRotationMatrix(ur),r&&(ur.extractRotation(r.matrixWorld),Zs.setFromRotationMatrix(ur),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rg),Js.child=e,this.dispatchEvent(Js),Js.child=null):Rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rw),Dh.child=e,this.dispatchEvent(Dh),Dh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ur.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ur.multiply(e.parent.matrixWorld)),e.applyMatrix4(ur),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rg),Js.child=e,this.dispatchEvent(Js),Js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,e,nw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,iw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}ln.DEFAULT_UP=new N(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Vt extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}}const sw={type:"move"};class Uh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const M of e.hand.values()){const v=t.getJointPose(M,i),d=this._getHandJoint(c,M);v!==null&&(d.matrix.fromArray(v.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=v.radius),d.visible=v!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),m=.02,g=.005;c.inputState.pinching&&f>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sw)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Vt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const X_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kr={h:0,s:0,l:0},$l={h:0,s:0,l:0};function zh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ge{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ci){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=St.workingColorSpace){return this.r=e,this.g=t,this.b=i,St.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=St.workingColorSpace){if(e=VS(e,1),t=gt(t,0,1),i=gt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=zh(o,s,e+1/3),this.g=zh(o,s,e),this.b=zh(o,s,e-1/3)}return St.colorSpaceToWorking(this,r),this}setStyle(e,t=ci){function i(s){s!==void 0&&parseFloat(s)<1&&ct("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:ct("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);ct("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ci){const i=X_[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ct("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cr(e.r),this.g=Cr(e.g),this.b=Cr(e.b),this}copyLinearToSRGB(e){return this.r=Po(e.r),this.g=Po(e.g),this.b=Po(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ci){return St.workingToColorSpace(Dn.copy(this),e),Math.round(gt(Dn.r*255,0,255))*65536+Math.round(gt(Dn.g*255,0,255))*256+Math.round(gt(Dn.b*255,0,255))}getHexString(e=ci){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(Dn.copy(this),t);const i=Dn.r,r=Dn.g,s=Dn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(Dn.copy(this),t),e.r=Dn.r,e.g=Dn.g,e.b=Dn.b,e}getStyle(e=ci){St.workingToColorSpace(Dn.copy(this),e);const t=Dn.r,i=Dn.g,r=Dn.b;return e!==ci?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(kr),this.setHSL(kr.h+e,kr.s+t,kr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(kr),e.getHSL($l);const i=Ch(kr.h,$l.h,t),r=Ch(kr.s,$l.s,t),s=Ch(kr.l,$l.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Dn=new Ge;Ge.NAMES=X_;class fm{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ge(e),this.density=t}clone(){return new fm(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class dm extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ui=new N,hr=new N,Fh=new N,fr=new N,Qs=new N,js=new N,sg=new N,Oh=new N,kh=new N,Bh=new N,Hh=new Xt,Gh=new Xt,Vh=new Xt;class Bi{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ui.subVectors(e,t),r.cross(Ui);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ui.subVectors(r,t),hr.subVectors(i,t),Fh.subVectors(e,t);const o=Ui.dot(Ui),a=Ui.dot(hr),l=Ui.dot(Fh),c=hr.dot(hr),u=hr.dot(Fh),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const f=1/h,m=(c*l-a*u)*f,g=(o*u-a*l)*f;return s.set(1-m-g,g,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,fr)===null?!1:fr.x>=0&&fr.y>=0&&fr.x+fr.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,fr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,fr.x),l.addScaledVector(o,fr.y),l.addScaledVector(a,fr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Hh.setScalar(0),Gh.setScalar(0),Vh.setScalar(0),Hh.fromBufferAttribute(e,t),Gh.fromBufferAttribute(e,i),Vh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Hh,s.x),o.addScaledVector(Gh,s.y),o.addScaledVector(Vh,s.z),o}static isFrontFacing(e,t,i,r){return Ui.subVectors(i,t),hr.subVectors(e,t),Ui.cross(hr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ui.subVectors(this.c,this.b),hr.subVectors(this.a,this.b),Ui.cross(hr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Bi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Bi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Bi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Bi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Bi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Qs.subVectors(r,i),js.subVectors(s,i),Oh.subVectors(e,i);const l=Qs.dot(Oh),c=js.dot(Oh);if(l<=0&&c<=0)return t.copy(i);kh.subVectors(e,r);const u=Qs.dot(kh),h=js.dot(kh);if(u>=0&&h<=u)return t.copy(r);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(Qs,o);Bh.subVectors(e,s);const m=Qs.dot(Bh),g=js.dot(Bh);if(g>=0&&m<=g)return t.copy(s);const M=m*c-l*g;if(M<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(js,a);const v=u*g-m*h;if(v<=0&&h-u>=0&&m-g>=0)return sg.subVectors(s,r),a=(h-u)/(h-u+(m-g)),t.copy(r).addScaledVector(sg,a);const d=1/(v+M+f);return o=M*d,a=f*d,t.copy(i).addScaledVector(Qs,o).addScaledVector(js,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ms{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(zi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(zi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=zi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,zi):zi.fromBufferAttribute(s,o),zi.applyMatrix4(e.matrixWorld),this.expandByPoint(zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Kl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Kl.copy(i.boundingBox)),Kl.applyMatrix4(e.matrixWorld),this.union(Kl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,zi),zi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(la),Zl.subVectors(this.max,la),eo.subVectors(e.a,la),to.subVectors(e.b,la),no.subVectors(e.c,la),Br.subVectors(to,eo),Hr.subVectors(no,to),xs.subVectors(eo,no);let t=[0,-Br.z,Br.y,0,-Hr.z,Hr.y,0,-xs.z,xs.y,Br.z,0,-Br.x,Hr.z,0,-Hr.x,xs.z,0,-xs.x,-Br.y,Br.x,0,-Hr.y,Hr.x,0,-xs.y,xs.x,0];return!Wh(t,eo,to,no,Zl)||(t=[1,0,0,0,1,0,0,0,1],!Wh(t,eo,to,no,Zl))?!1:(Jl.crossVectors(Br,Hr),t=[Jl.x,Jl.y,Jl.z],Wh(t,eo,to,no,Zl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(dr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),dr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),dr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),dr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),dr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),dr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),dr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),dr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(dr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const dr=[new N,new N,new N,new N,new N,new N,new N,new N],zi=new N,Kl=new ms,eo=new N,to=new N,no=new N,Br=new N,Hr=new N,xs=new N,la=new N,Zl=new N,Jl=new N,_s=new N;function Wh(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){_s.fromArray(n,s);const a=r.x*Math.abs(_s.x)+r.y*Math.abs(_s.y)+r.z*Math.abs(_s.z),l=e.dot(_s),c=t.dot(_s),u=i.dot(_s);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const on=new N,Ql=new ve;let ow=0;class An extends Ys{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ow++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=OS,this.updateRanges=[],this.gpuType=Gi,this.version=0,this._normalizationScale=e!==void 0?um(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ql.fromBufferAttribute(this,t),Ql.applyMatrix3(e),this.setXY(t,Ql.x,Ql.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):XS(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):YS(e,this.array)}}class Y_ extends An{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class q_ extends An{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class at extends An{constructor(e,t,i){super(new Float32Array(e),t,i)}}const aw=new ms,ca=new N,Xh=new N;class Zo{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):aw.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ca.subVectors(e,this.center);const t=ca.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ca,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ca.copy(e.center).add(Xh)),this.expandByPoint(ca.copy(e.center).sub(Xh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let lw=0;const Mi=new vt,Yh=new ln,io=new N,ai=new ms,ua=new ms,mn=new N;class Ot extends Ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lw++}),this.uuid=Ko(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kS(e)?q_:Y_)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new ut().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Mi.makeRotationFromQuaternion(e),this.applyMatrix4(Mi),this}rotateX(e){return Mi.makeRotationX(e),this.applyMatrix4(Mi),this}rotateY(e){return Mi.makeRotationY(e),this.applyMatrix4(Mi),this}rotateZ(e){return Mi.makeRotationZ(e),this.applyMatrix4(Mi),this}translate(e,t,i){return Mi.makeTranslation(e,t,i),this.applyMatrix4(Mi),this}scale(e,t,i){return Mi.makeScale(e,t,i),this.applyMatrix4(Mi),this}lookAt(e){return Yh.lookAt(e),Yh.updateMatrix(),this.applyMatrix4(Yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(io).negate(),this.translate(io.x,io.y,io.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new at(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&ct("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ms);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];ai.setFromBufferAttribute(s),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const i=this.boundingSphere.center;if(ai.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];ua.setFromBufferAttribute(a),this.morphTargetsRelative?(mn.addVectors(ai.min,ua.min),ai.expandByPoint(mn),mn.addVectors(ai.max,ua.max),ai.expandByPoint(mn)):(ai.expandByPoint(ua.min),ai.expandByPoint(ua.max))}ai.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)mn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(mn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)mn.fromBufferAttribute(a,c),l&&(io.fromBufferAttribute(e,c),mn.add(io)),r=Math.max(r,i.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new An(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)a[R]=new N,l[R]=new N;const u=new N,h=new N,f=new N,m=new ve,g=new ve,M=new ve,v=new N,d=new N;function x(R,b,L){c[R]=c[b]=c[L]=1,u.fromBufferAttribute(i,R),h.fromBufferAttribute(i,b),f.fromBufferAttribute(i,L),m.fromBufferAttribute(s,R),g.fromBufferAttribute(s,b),M.fromBufferAttribute(s,L),h.sub(u),f.sub(u),g.sub(m),M.sub(m);const I=1/(g.x*M.y-M.x*g.y);isFinite(I)&&(v.copy(h).multiplyScalar(M.y).addScaledVector(f,-g.y).multiplyScalar(I),d.copy(f).multiplyScalar(g.x).addScaledVector(h,-M.x).multiplyScalar(I),a[R].add(v),a[b].add(v),a[L].add(v),l[R].add(d),l[b].add(d),l[L].add(d))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let R=0,b=_.length;R<b;++R){const L=_[R],I=L.start,V=L.count;for(let P=I,H=I+V;P<H;P+=3)x(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const y=new N,w=new N,E=new N,p=new N;function S(R){E.fromBufferAttribute(r,R),p.copy(E);const b=a[R];y.copy(b),y.sub(E.multiplyScalar(E.dot(b))).normalize(),w.crossVectors(p,b);const I=w.dot(l[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,I)}for(let R=0,b=i.count;R<b;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new An(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);const r=new N,s=new N,o=new N,a=new N,l=new N,c=new N,u=new N,h=new N;if(e)for(let f=0,m=e.count;f<m;f+=3){const g=e.getX(f+0),M=e.getX(f+1),v=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,M),o.fromBufferAttribute(t,v),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,v),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)mn.fromBufferAttribute(e,t),mn.normalize(),e.setXYZ(t,mn.x,mn.y,mn.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u);let m=0,g=0;for(let M=0,v=l.length;M<v;M++){a.isInterleavedBufferAttribute?m=l[M]*a.data.stride+a.offset:m=l[M]*u;for(let d=0;d<u;d++)f[g++]=c[m++]}return new An(f,u,h)}if(this.index===null)return ct("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ot,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){const f=c[u],m=e(f,i);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const m=c[h];u.push(m.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let f=0,m=h.length;f<m;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const qh=new N,cw=new N,uw=new ut;class Yr{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=qh.subVectors(i,t).cross(cw.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(qh),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||uw.getNormalMatrix(e),r=this.coplanarPoint(qh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let hw=0;class Ur extends Ys{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hw++}),this.uuid=Ko(),this.name="",this.type="Material",this.blending=Fa,this.side=Os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=C_,this.blendDst=P_,this.blendEquation=co,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=rl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=IS,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bh,this.stencilZFail=bh,this.stencilZPass=bh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){ct(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){ct(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Yr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ve().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ve().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const pr=new N,$h=new N,jl=new N,ec=new N;class $_{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=pr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pr.copy(this.origin).addScaledVector(this.direction,t),pr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){$h.copy(e).add(t).multiplyScalar(.5),jl.copy(t).sub(e).normalize(),ec.copy(this.origin).sub($h);const s=e.distanceTo(t)*.5,o=-this.direction.dot(jl),a=ec.dot(this.direction),l=-ec.dot(jl),c=ec.lengthSq(),u=Math.abs(1-o*o);let h,f,m,g;if(u>0)if(h=o*l-a,f=o*a-l,g=s*u,h>=0)if(f>=-g)if(f<=g){const M=1/u;h*=M,f*=M,m=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),m=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),m=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),m=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy($h).addScaledVector(jl,f),m}intersectSphere(e,t){if(e.radius<0)return null;pr.subVectors(e.center,this.origin);const i=pr.dot(this.direction),r=pr.dot(pr)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,pr)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,m=e.z-o.z,g=t.x-o.x,M=t.y-o.y,v=t.z-o.z,d=i.x-o.x,x=i.y-o.y,_=i.z-o.z,y=Math.abs(l),w=Math.abs(c),E=Math.abs(u);let p,S,R,b,L,I,V,P,H,X,U,G;if(y>=w&&y>=E?(R=l,I=h,H=g,G=d,l>=0?(p=c,S=u,b=f,L=m,V=M,P=v,X=x,U=_):(p=u,S=c,b=m,L=f,V=v,P=M,X=_,U=x)):w>=E?(R=c,I=f,H=M,G=x,c>=0?(p=u,S=l,b=m,L=h,V=v,P=g,X=_,U=d):(p=l,S=u,b=h,L=m,V=g,P=v,X=d,U=_)):(R=u,I=m,H=v,G=_,u>=0?(p=l,S=c,b=h,L=f,V=g,P=M,X=d,U=x):(p=c,S=l,b=f,L=h,V=M,P=g,X=x,U=d)),R===0)return null;const O=p/R,K=S/R,z=1/R,$=b-O*I,ue=L-K*I,Y=V-O*H,W=P-K*H,ce=X-O*G,pe=U-K*G,ye=ce*W-pe*Y,Ue=$*pe-ue*ce,et=Y*ue-W*$;if(r){if(ye<0||Ue<0||et<0)return null}else if((ye<0||Ue<0||et<0)&&(ye>0||Ue>0||et>0))return null;const Be=ye+Ue+et;if(Be===0)return null;const nt=z*(ye*I+Ue*H+et*G);return(Be>0?nt<0:nt>0)?null:this.at(nt/Be,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Li extends Ur{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Yu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const og=new vt,Ms=new $_,tc=new Zo,ag=new N,nc=new N,ic=new N,rc=new N,Kh=new N,sc=new N,lg=new N,oc=new N;class Nt extends ln{constructor(e=new Ot,t=new Li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){sc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],h=s[l];u!==0&&(Kh.fromBufferAttribute(h,e),o?sc.addScaledVector(Kh,u):sc.addScaledVector(Kh.sub(t),u))}t.add(sc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),tc.copy(i.boundingSphere),tc.applyMatrix4(s),Ms.copy(e.ray).recast(e.near),!(tc.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(tc,ag)===null||Ms.origin.distanceToSquared(ag)>(e.far-e.near)**2))&&(og.copy(s).invert(),Ms.copy(e.ray).applyMatrix4(og),!(i.boundingBox!==null&&Ms.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ms)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,M=f.length;g<M;g++){const v=f[g],d=o[v.materialIndex],x=Math.max(v.start,m.start),_=Math.min(a.count,Math.min(v.start+v.count,m.start+m.count));for(let y=x,w=_;y<w;y+=3){const E=a.getX(y),p=a.getX(y+1),S=a.getX(y+2);r=ac(this,d,e,i,c,u,h,E,p,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const g=Math.max(0,m.start),M=Math.min(a.count,m.start+m.count);for(let v=g,d=M;v<d;v+=3){const x=a.getX(v),_=a.getX(v+1),y=a.getX(v+2);r=ac(this,o,e,i,c,u,h,x,_,y),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,M=f.length;g<M;g++){const v=f[g],d=o[v.materialIndex],x=Math.max(v.start,m.start),_=Math.min(l.count,Math.min(v.start+v.count,m.start+m.count));for(let y=x,w=_;y<w;y+=3){const E=y,p=y+1,S=y+2;r=ac(this,d,e,i,c,u,h,E,p,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const g=Math.max(0,m.start),M=Math.min(l.count,m.start+m.count);for(let v=g,d=M;v<d;v+=3){const x=v,_=v+1,y=v+2;r=ac(this,o,e,i,c,u,h,x,_,y),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}}function fw(n,e,t,i,r,s,o,a){let l;if(e.side===Xn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Os,a),l===null)return null;oc.copy(a),oc.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(oc);return c<t.near||c>t.far?null:{distance:c,point:oc.clone(),object:n}}function ac(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,nc),n.getVertexPosition(l,ic),n.getVertexPosition(c,rc);const u=fw(n,e,t,i,nc,ic,rc,lg);if(u){const h=new N;Bi.getBarycoord(lg,nc,ic,rc,h),r&&(u.uv=Bi.getInterpolatedAttribute(r,a,l,c,h,new ve)),s&&(u.uv1=Bi.getInterpolatedAttribute(s,a,l,c,h,new ve)),o&&(u.normal=Bi.getInterpolatedAttribute(o,a,l,c,h,new N),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new N,materialIndex:0};Bi.getNormal(nc,ic,rc,f.normal),u.face=f,u.barycoord=h}return u}class K_ extends Tn{constructor(e=null,t=1,i=1,r,s,o,a,l,c=Sn,u=Sn,h,f){super(null,o,a,l,c,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class cg extends An{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ro=new vt,ug=new vt,lc=[],hg=new ms,dw=new vt,ha=new Nt,fa=new Zo;class hs extends Nt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cg(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,dw)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ms),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ro),hg.copy(e.boundingBox).applyMatrix4(ro),this.boundingBox.union(hg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ro),fa.copy(e.boundingSphere).applyMatrix4(ro),this.boundingSphere.union(fa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(ha.geometry=this.geometry,ha.material=this.material,ha.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fa.copy(this.boundingSphere),fa.applyMatrix4(i),e.ray.intersectsSphere(fa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ro),ug.multiplyMatrices(i,ro),ha.matrixWorld=ug,ha.raycast(e,lc);for(let o=0,a=lc.length;o<a;o++){const l=lc[o];l.instanceId=s,l.object=this,t.push(l)}lc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new cg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new K_(new Float32Array(r*this.count),r,this.count,om,Gi));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ys=new Zo,pw=new ve(.5,.5),cc=new N;class cl{constructor(e=new Yr,t=new Yr,i=new Yr,r=new Yr,s=new Yr,o=new Yr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Vi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],m=s[7],g=s[8],M=s[9],v=s[10],d=s[11],x=s[12],_=s[13],y=s[14],w=s[15];if(r[0].setComponents(c-o,m-u,d-g,w-x).normalize(),r[1].setComponents(c+o,m+u,d+g,w+x).normalize(),r[2].setComponents(c+a,m+h,d+M,w+_).normalize(),r[3].setComponents(c-a,m-h,d-M,w-_).normalize(),i)r[4].setComponents(l,f,v,y).normalize(),r[5].setComponents(c-l,m-f,d-v,w-y).normalize();else if(r[4].setComponents(c-l,m-f,d-v,w-y).normalize(),t===Vi)r[5].setComponents(c+l,m+f,d+v,w+y).normalize();else if(t===ll)r[5].setComponents(l,f,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(e){ys.center.set(0,0,0);const t=pw.distanceTo(e.center);return ys.radius=.7071067811865476+t,ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(cc.x=r.normal.x>0?e.max.x:e.min.x,cc.y=r.normal.y>0?e.max.y:e.min.y,cc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(cc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const fg=new vt;class pm{constructor(){this.coordinateSystem=Vi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];fg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new cl),i[r].setFromProjectionMatrix(fg,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new cl),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new pm().copy(this)}}class mw extends Ur{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const dg=new vt,$d=new $_,uc=new Zo,hc=new N;class gw extends ln{constructor(e=new Ot,t=new mw){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),uc.copy(i.boundingSphere),uc.applyMatrix4(r),uc.radius+=s,e.ray.intersectsSphere(uc)===!1)return;dg.copy(r).invert(),$d.copy(e.ray).applyMatrix4(dg);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,h=i.attributes.position;if(c!==null){const f=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let g=f,M=m;g<M;g++){const v=c.getX(g);hc.fromBufferAttribute(h,v),pg(hc,v,l,r,e,t,this)}}else{const f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let g=f,M=m;g<M;g++)hc.fromBufferAttribute(h,g),pg(hc,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function pg(n,e,t,i,r,s,o){const a=$d.distanceSqToPoint(n);if(a<t){const l=new N;$d.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Z_ extends Tn{constructor(e=[],t=Oo,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class vw extends Tn{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ho extends Tn{constructor(e,t,i=sr,r,s,o,a=Sn,l=Sn,c,u=us,h=1){if(u!==us&&u!==jr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:h};super(f,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class J_ extends Ho{constructor(e,t=sr,i=Oo,r,s,o=Sn,a=Sn,l,c=us){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Q_ extends Tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Bs extends Ot{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],h=[];let f=0,m=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(h,2));function g(M,v,d,x,_,y,w,E,p,S,R){const b=y/p,L=w/S,I=y/2,V=w/2,P=E/2,H=p+1,X=S+1;let U=0,G=0;const O=new N;for(let K=0;K<X;K++){const z=K*L-V;for(let $=0;$<H;$++){const ue=$*b-I;O[M]=ue*x,O[v]=z*_,O[d]=P,c.push(O.x,O.y,O.z),O[M]=0,O[v]=0,O[d]=E>0?1:-1,u.push(O.x,O.y,O.z),h.push($/p),h.push(1-K/S),U+=1}}for(let K=0;K<S;K++)for(let z=0;z<p;z++){const $=f+z+H*K,ue=f+z+H*(K+1),Y=f+(z+1)+H*(K+1),W=f+(z+1)+H*K;l.push($,ue,W),l.push(ue,Y,W),G+=6}a.addGroup(m,G,R),m+=G,f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Tu extends Ot{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],c=[],u=t/2,h=Math.PI/2*e,f=t,m=2*h+f,g=i*2+s,M=r+1,v=new N,d=new N;for(let x=0;x<=g;x++){let _=0,y=0,w=0,E=0;if(x<=i){const R=x/i,b=R*Math.PI/2;y=-u-e*Math.cos(b),w=e*Math.sin(b),E=-e*Math.cos(b),_=R*h}else if(x<=i+s){const R=(x-i)/s;y=-u+R*t,w=e,E=0,_=h+R*f}else{const R=(x-i-s)/i,b=R*Math.PI/2;y=u+e*Math.sin(b),w=e*Math.cos(b),E=e*Math.sin(b),_=h+f+R*h}const p=Math.max(0,Math.min(1,_/m));let S=0;x===0?S=.5/r:x===g&&(S=-.5/r);for(let R=0;R<=r;R++){const b=R/r,L=b*Math.PI*2,I=Math.sin(L),V=Math.cos(L);d.x=-w*V,d.y=y,d.z=w*I,a.push(d.x,d.y,d.z),v.set(-w*V,E,w*I),v.normalize(),l.push(v.x,v.y,v.z),c.push(b+S,p)}if(x>0){const R=(x-1)*M;for(let b=0;b<r;b++){const L=R+b,I=R+b+1,V=x*M+b,P=x*M+b+1;o.push(L,I,V),o.push(I,P,V)}}}this.setIndex(o),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(l,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tu(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Hs extends Ot{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],c=new N,u=new ve;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const m=i+h/t*r;c.x=e*Math.cos(m),c.y=e*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new at(o,3)),this.setAttribute("normal",new at(a,3)),this.setAttribute("uv",new at(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hs(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class rr extends Ot{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],f=[],m=[];let g=0;const M=[],v=i/2;let d=0;x(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new at(h,3)),this.setAttribute("normal",new at(f,3)),this.setAttribute("uv",new at(m,2));function x(){const y=new N,w=new N;let E=0;const p=(t-e)/i;for(let S=0;S<=s;S++){const R=[],b=S/s,L=b*(t-e)+e;for(let I=0;I<=r;I++){const V=I/r,P=V*l+a,H=Math.sin(P),X=Math.cos(P);w.x=L*H,w.y=-b*i+v,w.z=L*X,h.push(w.x,w.y,w.z),y.set(H,p,X).normalize(),f.push(y.x,y.y,y.z),m.push(V,1-b),R.push(g++)}M.push(R)}for(let S=0;S<r;S++)for(let R=0;R<s;R++){const b=M[R][S],L=M[R+1][S],I=M[R+1][S+1],V=M[R][S+1];(e>0||R!==0)&&(u.push(b,L,V),E+=3),(t>0||R!==s-1)&&(u.push(L,I,V),E+=3)}c.addGroup(d,E,0),d+=E}function _(y){const w=g,E=new ve,p=new N;let S=0;const R=y===!0?e:t,b=y===!0?1:-1;for(let I=1;I<=r;I++)h.push(0,v*b,0),f.push(0,b,0),m.push(.5,.5),g++;const L=g;for(let I=0;I<=r;I++){const P=I/r*l+a,H=Math.cos(P),X=Math.sin(P);p.x=R*X,p.y=v*b,p.z=R*H,h.push(p.x,p.y,p.z),f.push(0,b,0),E.x=H*.5+.5,E.y=X*.5*b+.5,m.push(E.x,E.y),g++}for(let I=0;I<r;I++){const V=w+I,P=L+I;y===!0?u.push(P,P+1,V):u.push(P+1,P,V),S+=3}c.addGroup(d,S,y===!0?1:2),d+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rr(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Gs extends rr{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Gs(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ar{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ct("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const u=i[r],f=i[r+1]-u,m=(o-u)/f;return(r+m)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new ve:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new N,r=[],s=[],o=[],a=new N,l=new vt;for(let m=0;m<=e;m++){const g=m/e;r[m]=this.getTangentAt(g,new N)}s[0]=new N,o[0]=new N;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(r[m-1],r[m]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(gt(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(l.makeRotationAxis(a,g))}o[m].crossVectors(r[m],s[m])}if(t===!0){let m=Math.acos(gt(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(m=-m);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],m*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class mm extends ar{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ve){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*u-m*h+this.aX,c=f*h+m*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class xw extends mm{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function gm(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,m=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,m*=u,r(o,a,f,m)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const mg=new N,gg=new N,Zh=new gm,Jh=new gm,Qh=new gm;class vm extends ar{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new N){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(gg.subVectors(r[0],r[1]).add(r[0]),c=gg);const h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(mg.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=mg),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),m),M=Math.pow(h.distanceToSquared(f),m),v=Math.pow(f.distanceToSquared(u),m);M<1e-4&&(M=1),g<1e-4&&(g=M),v<1e-4&&(v=M),Zh.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,M,v),Jh.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,M,v),Qh.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,M,v)}else this.curveType==="catmullrom"&&(Zh.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Jh.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Qh.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(Zh.calc(l),Jh.calc(l),Qh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new N().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function vg(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function _w(n,e){const t=1-n;return t*t*e}function Mw(n,e){return 2*(1-n)*n*e}function yw(n,e){return n*n*e}function Oa(n,e,t,i){return _w(n,e)+Mw(n,t)+yw(n,i)}function Sw(n,e){const t=1-n;return t*t*t*e}function ww(n,e){const t=1-n;return 3*t*t*n*e}function Ew(n,e){return 3*(1-n)*n*n*e}function Tw(n,e){return n*n*n*e}function ka(n,e,t,i,r){return Sw(n,e)+ww(n,t)+Ew(n,i)+Tw(n,r)}class j_ extends ar{constructor(e=new ve,t=new ve,i=new ve,r=new ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ve){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ka(e,r.x,s.x,o.x,a.x),ka(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Aw extends ar{constructor(e=new N,t=new N,i=new N,r=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new N){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ka(e,r.x,s.x,o.x,a.x),ka(e,r.y,s.y,o.y,a.y),ka(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class eM extends ar{constructor(e=new ve,t=new ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ve){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class bw extends ar{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class tM extends ar{constructor(e=new ve,t=new ve,i=new ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ve){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Oa(e,r.x,s.x,o.x),Oa(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nM extends ar{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Oa(e,r.x,s.x,o.x),Oa(e,r.y,s.y,o.y),Oa(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class iM extends ar{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ve){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(vg(a,l.x,c.x,u.x,h.x),vg(a,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new ve().fromArray(r))}return this}}var Au=Object.freeze({__proto__:null,ArcCurve:xw,CatmullRomCurve3:vm,CubicBezierCurve:j_,CubicBezierCurve3:Aw,EllipseCurve:mm,LineCurve:eM,LineCurve3:bw,QuadraticBezierCurve:tM,QuadraticBezierCurve3:nM,SplineCurve:iM});class Rw extends ar{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Au[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new Au[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class xg extends Rw{constructor(e){super(),this.type="Path",this.currentPoint=new ve,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new eM(this.currentPoint.clone(),new ve(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new tM(this.currentPoint.clone(),new ve(e,t),new ve(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new j_(this.currentPoint.clone(),new ve(e,t),new ve(i,r),new ve(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new iM(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const c=new mm(e,t,i,r,s,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Go extends xg{constructor(e){super(e),this.uuid=Ko(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new xg().fromJSON(r))}return this}}function Cw(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=rM(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=Dw(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let u=a,h=l;for(let f=t;f<r;f+=t){const m=n[f],g=n[f+1];m<a&&(a=m),g<l&&(l=g),m>u&&(u=m),g>h&&(h=g)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return ul(s,o,t,a,l,c,0),o}function rM(n,e,t,i,r){let s;if(r===Xw(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=_g(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=_g(o/i|0,n[o],n[o+1],s);return s&&Vo(s,s.next)&&(fl(s),s=s.next),s}function Vs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Vo(t,t.next)||Zt(t.prev,t,t.next)===0)){if(fl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ul(n,e,t,i,r,s,o){if(!n)return;!o&&s&&kw(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(s?Lw(n,i,r,s):Pw(n)){e.push(l.i,n.i,c.i),fl(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Iw(Vs(n),e),ul(n,e,t,i,r,s,2)):o===2&&Nw(n,e,t,i,r,s):ul(Vs(n),e,t,i,r,s,1);break}}}function Pw(n){const e=n.prev,t=n,i=n.next;if(Zt(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(r,s,o),h=Math.min(a,l,c),f=Math.max(r,s,o),m=Math.max(a,l,c);let g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=m&&Sa(r,a,s,l,o,c,g.x,g.y)&&Zt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Lw(n,e,t,i){const r=n.prev,s=n,o=n.next;if(Zt(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,u=r.y,h=s.y,f=o.y,m=Math.min(a,l,c),g=Math.min(u,h,f),M=Math.max(a,l,c),v=Math.max(u,h,f),d=Kd(m,g,e,t,i),x=Kd(M,v,e,t,i);let _=n.prevZ,y=n.nextZ;for(;_&&_.z>=d&&y&&y.z<=x;){if(_.x>=m&&_.x<=M&&_.y>=g&&_.y<=v&&_!==r&&_!==o&&Sa(a,u,l,h,c,f,_.x,_.y)&&Zt(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=m&&y.x<=M&&y.y>=g&&y.y<=v&&y!==r&&y!==o&&Sa(a,u,l,h,c,f,y.x,y.y)&&Zt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=d;){if(_.x>=m&&_.x<=M&&_.y>=g&&_.y<=v&&_!==r&&_!==o&&Sa(a,u,l,h,c,f,_.x,_.y)&&Zt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=x;){if(y.x>=m&&y.x<=M&&y.y>=g&&y.y<=v&&y!==r&&y!==o&&Sa(a,u,l,h,c,f,y.x,y.y)&&Zt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Iw(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Vo(i,r)&&oM(i,t,t.next,r)&&hl(i,r)&&hl(r,i)&&(e.push(i.i,t.i,r.i),fl(t),fl(t.next),t=n=r),t=t.next}while(t!==n);return Vs(t)}function Nw(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Gw(o,a)){let l=aM(o,a);o=Vs(o,o.next),l=Vs(l,l.next),ul(o,e,t,i,r,s,0),ul(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function Dw(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=rM(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(Hw(c))}r.sort(Uw);for(let s=0;s<r.length;s++)t=zw(r[s],t);return t}function Uw(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function zw(n,e){const t=Fw(n,e);if(!t)return e;const i=aM(t,n);return Vs(i,i.next),Vs(t,t.next)}function Fw(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(Vo(n,t))return t;do{if(Vo(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&sM(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){const h=Math.abs(r-t.y)/(i-t.x);hl(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&Ow(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function Ow(n,e){return Zt(n.prev,n,e.prev)<0&&Zt(e.next,n,n.next)<0}function kw(n,e,t,i){let r=n;do r.z===0&&(r.z=Kd(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Bw(r)}function Bw(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Kd(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Hw(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function sM(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Sa(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&sM(n,e,t,i,r,s,o,a)}function Gw(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Vw(n,e)&&(hl(n,e)&&hl(e,n)&&Ww(n,e)&&(Zt(n.prev,n,e.prev)||Zt(n,e.prev,e))||Vo(n,e)&&Zt(n.prev,n,n.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Vo(n,e){return n.x===e.x&&n.y===e.y}function oM(n,e,t,i){const r=dc(Zt(n,e,t)),s=dc(Zt(n,e,i)),o=dc(Zt(t,i,n)),a=dc(Zt(t,i,e));return!!(r!==s&&o!==a||r===0&&fc(n,t,e)||s===0&&fc(n,i,e)||o===0&&fc(t,n,i)||a===0&&fc(t,e,i))}function fc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function dc(n){return n>0?1:n<0?-1:0}function Vw(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&oM(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function hl(n,e){return Zt(n.prev,n,n.next)<0?Zt(n,e,n.next)>=0&&Zt(n,n.prev,e)>=0:Zt(n,e,n.prev)<0||Zt(n,n.next,e)<0}function Ww(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function aM(n,e){const t=Zd(n.i,n.x,n.y),i=Zd(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function _g(n,e,t,i){const r=Zd(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function fl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Zd(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xw(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class Yw{static triangulate(e,t,i=2){return Cw(e,t,i)}}class Tr{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return Tr.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];Mg(e),yg(i,e);let o=e.length;t.forEach(Mg);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,yg(i,t[l]);const a=Yw.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function Mg(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function yg(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class $u extends Ot{constructor(e=new Go([new ve(.5,.5),new ve(-.5,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new at(r,3)),this.setAttribute("uv",new at(s,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:m-.1,M=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3;const d=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:qw;let _,y=!1,w,E,p,S;if(d){_=d.getSpacedPoints(u),y=!0,f=!1;const de=d.isCatmullRomCurve3?d.closed:!1;w=d.computeFrenetFrames(u,de),E=new N,p=new N,S=new N}f||(v=0,m=0,g=0,M=0);const R=a.extractPoints(c);let b=R.shape;const L=R.holes;if(!Tr.isClockWise(b)){b=b.reverse();for(let de=0,we=L.length;de<we;de++){const _e=L[de];Tr.isClockWise(_e)&&(L[de]=_e.reverse())}}function V(de){const _e=10000000000000001e-36;let xe=de[0];for(let Ie=1;Ie<=de.length;Ie++){const tt=Ie%de.length,ze=de[tt],it=ze.x-xe.x,rt=ze.y-xe.y,st=it*it+rt*rt,B=Math.max(Math.abs(ze.x),Math.abs(ze.y),Math.abs(xe.x),Math.abs(xe.y)),te=_e*B*B;if(st<=te){de.splice(tt,1),Ie--;continue}xe=ze}}V(b),L.forEach(V);const P=L.length,H=b;for(let de=0;de<P;de++){const we=L[de];b=b.concat(we)}function X(de,we,_e){return we||Rt("ExtrudeGeometry: vec does not exist"),de.clone().addScaledVector(we,_e)}const U=b.length;function G(de,we,_e){let xe,Ie,tt;const ze=de.x-we.x,it=de.y-we.y,rt=_e.x-de.x,st=_e.y-de.y,B=ze*ze+it*it,te=ze*st-it*rt;if(Math.abs(te)>Number.EPSILON){const oe=Math.sqrt(B),Se=Math.sqrt(rt*rt+st*st),re=we.x-it/oe,Ye=we.y+ze/oe,Ae=_e.x-st/Se,qe=_e.y+rt/Se,C=((Ae-re)*st-(qe-Ye)*rt)/(ze*st-it*rt);xe=re+ze*C-de.x,Ie=Ye+it*C-de.y;const T=xe*xe+Ie*Ie;if(T<=2)return new ve(xe,Ie);tt=Math.sqrt(T/2)}else{let oe=!1;ze>Number.EPSILON?rt>Number.EPSILON&&(oe=!0):ze<-Number.EPSILON?rt<-Number.EPSILON&&(oe=!0):Math.sign(it)===Math.sign(st)&&(oe=!0),oe?(xe=-it,Ie=ze,tt=Math.sqrt(B)):(xe=ze,Ie=it,tt=Math.sqrt(B/2))}return new ve(xe/tt,Ie/tt)}const O=[];for(let de=0,we=H.length,_e=we-1,xe=de+1;de<we;de++,_e++,xe++)_e===we&&(_e=0),xe===we&&(xe=0),O[de]=G(H[de],H[_e],H[xe]);const K=[];let z,$=O.concat();for(let de=0,we=P;de<we;de++){const _e=L[de];z=[];for(let xe=0,Ie=_e.length,tt=Ie-1,ze=xe+1;xe<Ie;xe++,tt++,ze++)tt===Ie&&(tt=0),ze===Ie&&(ze=0),z[xe]=G(_e[xe],_e[tt],_e[ze]);K.push(z),$=$.concat(z)}let ue;if(v===0)ue=Tr.triangulateShape(H,L);else{const de=[],we=[];for(let _e=0;_e<v;_e++){const xe=_e/v,Ie=m*Math.cos(xe*Math.PI/2),tt=g*Math.sin(xe*Math.PI/2)+M;for(let ze=0,it=H.length;ze<it;ze++){const rt=X(H[ze],O[ze],tt);Ue(rt.x,rt.y,-Ie),xe===0&&de.push(rt)}for(let ze=0,it=P;ze<it;ze++){const rt=L[ze];z=K[ze];const st=[];for(let B=0,te=rt.length;B<te;B++){const oe=X(rt[B],z[B],tt);Ue(oe.x,oe.y,-Ie),xe===0&&st.push(oe)}xe===0&&we.push(st)}}ue=Tr.triangulateShape(de,we)}const Y=ue.length,W=g+M;for(let de=0;de<U;de++){const we=f?X(b[de],$[de],W):b[de];y?(p.copy(w.normals[0]).multiplyScalar(we.x),E.copy(w.binormals[0]).multiplyScalar(we.y),S.copy(_[0]).add(p).add(E),Ue(S.x,S.y,S.z)):Ue(we.x,we.y,0)}for(let de=1;de<=u;de++)for(let we=0;we<U;we++){const _e=f?X(b[we],$[we],W):b[we];y?(p.copy(w.normals[de]).multiplyScalar(_e.x),E.copy(w.binormals[de]).multiplyScalar(_e.y),S.copy(_[de]).add(p).add(E),Ue(S.x,S.y,S.z)):Ue(_e.x,_e.y,h/u*de)}for(let de=v-1;de>=0;de--){const we=de/v,_e=m*Math.cos(we*Math.PI/2),xe=g*Math.sin(we*Math.PI/2)+M;for(let Ie=0,tt=H.length;Ie<tt;Ie++){const ze=X(H[Ie],O[Ie],xe);Ue(ze.x,ze.y,h+_e)}for(let Ie=0,tt=L.length;Ie<tt;Ie++){const ze=L[Ie];z=K[Ie];for(let it=0,rt=ze.length;it<rt;it++){const st=X(ze[it],z[it],xe);y?Ue(st.x,st.y+_[u-1].y,_[u-1].x+_e):Ue(st.x,st.y,h+_e)}}}ce(),pe();function ce(){const de=r.length/3;if(f){let we=0,_e=U*we;for(let xe=0;xe<Y;xe++){const Ie=ue[xe];et(Ie[2]+_e,Ie[1]+_e,Ie[0]+_e)}we=u+v*2,_e=U*we;for(let xe=0;xe<Y;xe++){const Ie=ue[xe];et(Ie[0]+_e,Ie[1]+_e,Ie[2]+_e)}}else{for(let we=0;we<Y;we++){const _e=ue[we];et(_e[2],_e[1],_e[0])}for(let we=0;we<Y;we++){const _e=ue[we];et(_e[0]+U*u,_e[1]+U*u,_e[2]+U*u)}}i.addGroup(de,r.length/3-de,0)}function pe(){const de=r.length/3;let we=0;ye(H,we),we+=H.length;for(let _e=0,xe=L.length;_e<xe;_e++){const Ie=L[_e];ye(Ie,we),we+=Ie.length}i.addGroup(de,r.length/3-de,1)}function ye(de,we){let _e=de.length;for(;--_e>=0;){const xe=_e;let Ie=_e-1;Ie<0&&(Ie=de.length-1);for(let tt=0,ze=u+v*2;tt<ze;tt++){const it=U*tt,rt=U*(tt+1),st=we+xe+it,B=we+Ie+it,te=we+Ie+rt,oe=we+xe+rt;Be(st,B,te,oe)}}}function Ue(de,we,_e){l.push(de),l.push(we),l.push(_e)}function et(de,we,_e){nt(de),nt(we),nt(_e);const xe=r.length/3,Ie=x.generateTopUV(i,r,xe-3,xe-2,xe-1);je(Ie[0]),je(Ie[1]),je(Ie[2])}function Be(de,we,_e,xe){nt(de),nt(we),nt(xe),nt(we),nt(_e),nt(xe);const Ie=r.length/3,tt=x.generateSideWallUV(i,r,Ie-6,Ie-3,Ie-2,Ie-1);je(tt[0]),je(tt[1]),je(tt[3]),je(tt[1]),je(tt[2]),je(tt[3])}function nt(de){r.push(l[de*3+0]),r.push(l[de*3+1]),r.push(l[de*3+2])}function je(de){s.push(de.x),s.push(de.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return $w(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Au[r.type]().fromJSON(r)),new $u(i,e.options)}}const qw={generateTopUV:function(n,e,t,i,r){const s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[r*3],u=e[r*3+1];return[new ve(s,o),new ve(a,l),new ve(c,u)]},generateSideWallUV:function(n,e,t,i,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[r*3],m=e[r*3+1],g=e[r*3+2],M=e[s*3],v=e[s*3+1],d=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ve(o,1-l),new ve(c,1-h),new ve(f,1-g),new ve(M,1-d)]:[new ve(a,1-l),new ve(u,1-h),new ve(m,1-g),new ve(v,1-d)]}};function $w(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Ku extends Ot{constructor(e=[new ve(0,-.5),new ve(.5,0),new ve(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=gt(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],u=1/t,h=new N,f=new ve,m=new N,g=new N,M=new N;let v=0,d=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:v=e[x+1].x-e[x].x,d=e[x+1].y-e[x].y,m.x=d*1,m.y=-v,m.z=d*0,M.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:v=e[x+1].x-e[x].x,d=e[x+1].y-e[x].y,m.x=d*1,m.y=-v,m.z=d*0,g.copy(m),m.x+=M.x,m.y+=M.y,m.z+=M.z,m.normalize(),l.push(m.x,m.y,m.z),M.copy(g)}for(let x=0;x<=t;x++){const _=i+x*u*r,y=Math.sin(_),w=Math.cos(_);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*y,h.y=e[E].y,h.z=e[E].x*w,o.push(h.x,h.y,h.z),f.x=x/t,f.y=E/(e.length-1),a.push(f.x,f.y);const p=l[3*E+0]*y,S=l[3*E+1],R=l[3*E+0]*w;c.push(p,S,R)}}for(let x=0;x<t;x++)for(let _=0;_<e.length-1;_++){const y=_+x*e.length,w=y,E=y+e.length,p=y+e.length+1,S=y+1;s.push(w,E,S),s.push(p,S,E)}this.setIndex(s),this.setAttribute("position",new at(o,3)),this.setAttribute("uv",new at(a,2)),this.setAttribute("normal",new at(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ku(e.points,e.segments,e.phiStart,e.phiLength)}}class bi extends Ot{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,h=e/a,f=t/l,m=[],g=[],M=[],v=[];for(let d=0;d<u;d++){const x=d*f-o;for(let _=0;_<c;_++){const y=_*h-s;g.push(y,-x,0),M.push(0,0,1),v.push(_/a),v.push(1-d/l)}}for(let d=0;d<l;d++)for(let x=0;x<a;x++){const _=x+c*d,y=x+c*(d+1),w=x+1+c*(d+1),E=x+1+c*d;m.push(_,y,E),m.push(y,w,E)}this.setIndex(m),this.setAttribute("position",new at(g,3)),this.setAttribute("normal",new at(M,3)),this.setAttribute("uv",new at(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bi(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ml extends Ot{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],u=[];let h=e;const f=(t-e)/r,m=new N,g=new ve;for(let M=0;M<=r;M++){for(let v=0;v<=i;v++){const d=s+v/i*o;m.x=h*Math.cos(d),m.y=h*Math.sin(d),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/t+1)/2,g.y=(m.y/t+1)/2,u.push(g.x,g.y)}h+=f}for(let M=0;M<r;M++){const v=M*(i+1);for(let d=0;d<i;d++){const x=d+v,_=x,y=x+i+1,w=x+i+2,E=x+1;a.push(_,y,E),a.push(y,w,E)}}this.setIndex(a),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(c,3)),this.setAttribute("uv",new at(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ml(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class bu extends Ot{constructor(e=new Go([new ve(0,.5),new ve(-.5,-.5),new ve(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],r=[],s=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new at(r,3)),this.setAttribute("normal",new at(s,3)),this.setAttribute("uv",new at(o,2));function c(u){const h=r.length/3,f=u.extractPoints(t);let m=f.shape;const g=f.holes;Tr.isClockWise(m)===!1&&(m=m.reverse());for(let v=0,d=g.length;v<d;v++){const x=g[v];Tr.isClockWise(x)===!0&&(g[v]=x.reverse())}const M=Tr.triangulateShape(m,g);for(let v=0,d=g.length;v<d;v++){const x=g[v];m=m.concat(x)}for(let v=0,d=m.length;v<d;v++){const x=m[v];r.push(x.x,x.y,0),s.push(0,0,1),o.push(x.x,x.y)}for(let v=0,d=M.length;v<d;v++){const x=M[v],_=x[0]+h,y=x[1]+h,w=x[2]+h;i.push(_,y,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Kw(t,e)}static fromJSON(e,t){const i=[];for(let r=0,s=e.shapes.length;r<s;r++){const o=t[e.shapes[r]];i.push(o)}return new bu(i,e.curveSegments)}}function Kw(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}class vn extends Ot{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new N,f=new N,m=[],g=[],M=[],v=[];for(let d=0;d<=i;d++){const x=[],_=d/i,y=o+_*a,w=e*Math.cos(y),E=Math.sqrt(e*e-w*w);let p=0;d===0&&o===0?p=.5/t:d===i&&l===Math.PI&&(p=-.5/t);for(let S=0;S<=t;S++){const R=S/t,b=r+R*s;h.x=-E*Math.cos(b),h.y=w,h.z=E*Math.sin(b),g.push(h.x,h.y,h.z),f.copy(h).normalize(),M.push(f.x,f.y,f.z),v.push(R+p,1-_),x.push(c++)}u.push(x)}for(let d=0;d<i;d++)for(let x=0;x<t;x++){const _=u[d][x+1],y=u[d][x],w=u[d+1][x],E=u[d+1][x+1];(d!==0||o>0)&&m.push(_,y,E),(d!==i-1||l<Math.PI)&&m.push(y,w,E)}this.setIndex(m),this.setAttribute("position",new at(g,3)),this.setAttribute("normal",new at(M,3)),this.setAttribute("uv",new at(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ba extends Ot{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],u=[],h=[],f=new N,m=new N,g=new N;for(let M=0;M<=i;M++){const v=o+M/i*a;for(let d=0;d<=r;d++){const x=d/r*s;m.x=(e+t*Math.cos(v))*Math.cos(x),m.y=(e+t*Math.cos(v))*Math.sin(x),m.z=t*Math.sin(v),c.push(m.x,m.y,m.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),g.subVectors(m,f).normalize(),u.push(g.x,g.y,g.z),h.push(d/r),h.push(M/i)}}for(let M=1;M<=i;M++)for(let v=1;v<=r;v++){const d=(r+1)*M+v-1,x=(r+1)*(M-1)+v-1,_=(r+1)*(M-1)+v,y=(r+1)*M+v;l.push(d,x,y),l.push(x,_,y)}this.setIndex(l),this.setAttribute("position",new at(c,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ba(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class xm extends Ot{constructor(e=new nM(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new N,l=new N,c=new ve;let u=new N;const h=[],f=[],m=[],g=[];M(),this.setIndex(g),this.setAttribute("position",new at(h,3)),this.setAttribute("normal",new at(f,3)),this.setAttribute("uv",new at(m,2));function M(){for(let _=0;_<t;_++)v(_);v(s===!1?t:0),x(),d()}function v(_){u=e.getPointAt(_/t,u);const y=o.normals[_],w=o.binormals[_];for(let E=0;E<=r;E++){const p=E/r*Math.PI*2,S=Math.sin(p),R=-Math.cos(p);l.x=R*y.x+S*w.x,l.y=R*y.y+S*w.y,l.z=R*y.z+S*w.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,h.push(a.x,a.y,a.z)}}function d(){for(let _=1;_<=t;_++)for(let y=1;y<=r;y++){const w=(r+1)*(_-1)+(y-1),E=(r+1)*_+(y-1),p=(r+1)*_+y,S=(r+1)*(_-1)+y;g.push(w,E,S),g.push(E,p,S)}}function x(){for(let _=0;_<=t;_++)for(let y=0;y<=r;y++)c.x=_/t,c.y=y/r,m.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new xm(new Au[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Wo(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(Sg(r))r.isRenderTargetTexture?(ct("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Sg(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Gn(n){const e={};for(let t=0;t<n.length;t++){const i=Wo(n[t]);for(const r in i)e[r]=i[r]}return e}function Sg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Zw(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function lM(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}const dl={clone:Wo,merge:Gn};var Jw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class wn extends Ur{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jw,this.fragmentShader=Qw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wo(e.uniforms),this.uniformsGroups=Zw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ge().setHex(r.value);break;case"v2":this.uniforms[i].value=new ve().fromArray(r.value);break;case"v3":this.uniforms[i].value=new N().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Xt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new ut().fromArray(r.value);break;case"m4":this.uniforms[i].value=new vt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class cM extends wn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Lt extends Ur{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bo,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class jw extends Ur{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ge(16777215),this.specular=new Ge(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bo,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Yu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class wg extends Ur{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ge(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bo,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class eE extends Ur{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bo,this.normalScale=new ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=Yu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class _m extends Ur{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=PS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class tE extends Ur{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class yl extends ln{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class uM extends yl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const jh=new vt,Eg=new N,Tg=new N;class Mm{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ve(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cl,this._frameExtents=new ve(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Eg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Eg),Tg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Tg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){jh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(jh,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===ll||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(jh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const pc=new N,mc=new pi,$i=new N;class hM extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=Vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pc,mc,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pc,mc,$i.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(pc,mc,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pc,mc,$i.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Gr=new N,Ag=new ve,bg=new ve;class Zn extends hM{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Eu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Rh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Eu*2*Math.atan(Math.tan(Rh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Gr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gr.x,Gr.y).multiplyScalar(-e/Gr.z),Gr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gr.x,Gr.y).multiplyScalar(-e/Gr.z)}getViewSize(e,t){return this.getViewBounds(e,Ag,bg),t.subVectors(bg,Ag)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Rh*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class nE extends Mm{constructor(){super(new Zn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=Eu*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class iE extends yl{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new nE}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class rE extends Mm{constructor(){super(new Zn(90,1,.5,500)),this.isPointLightShadow=!0}}class Sl extends yl{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new rE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class ym extends hM{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class sE extends Mm{constructor(){super(new ym(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Jd extends yl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new sE}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const so=-90,oo=1;class Qd extends ln{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Zn(so,oo,e,t);r.layers=this.layers,this.add(r);const s=new Zn(so,oo,e,t);s.layers=this.layers,this.add(s);const o=new Zn(so,oo,e,t);o.layers=this.layers,this.add(o);const a=new Zn(so,oo,e,t);a.layers=this.layers,this.add(a);const l=new Zn(so,oo,e,t);l.layers=this.layers,this.add(l);const c=new Zn(so,oo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===Vi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ll)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class oE extends Zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class aE{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=lE.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function lE(){this._document.hidden===!1&&this.reset()}function Rg(n,e,t,i){const r=cE(i);switch(t){case z_:return n*e;case om:return n*e/r.components*r.byteLength;case am:return n*e/r.components*r.byteLength;case ks:return n*e*2/r.components*r.byteLength;case lm:return n*e*2/r.components*r.byteLength;case F_:return n*e*3/r.components*r.byteLength;case tr:return n*e*4/r.components*r.byteLength;case cm:return n*e*4/r.components*r.byteLength;case Hc:case Gc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Vc:case Wc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _d:case yd:return Math.max(n,16)*Math.max(e,8)/4;case xd:case Md:return Math.max(n,8)*Math.max(e,8)/2;case Sd:case wd:case Td:case Ad:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ed:case _u:case bd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Pd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ld:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Id:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Nd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Dd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ud:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case zd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Fd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Od:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case kd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Bd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Hd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Gd:case Vd:case Wd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Xd:case Yd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Mu:case qd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cE(n){switch(n){case ui:case I_:return{byteLength:1,components:1};case al:case N_:case zn:return{byteLength:2,components:1};case rm:case sm:return{byteLength:2,components:4};case sr:case im:case Gi:return{byteLength:4,components:1};case D_:case U_:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zp}}));typeof window<"u"&&(window.__THREE__?ct("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function fM(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function uE(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<h.length;m++){const g=h[f],M=h[m];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++f,h[f]=M)}h.length=f+1;for(let m=0,g=h.length;m<g;m++){const M=h[m];n.bufferSubData(c,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var hE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fE=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,dE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vE=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,xE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_E=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,ME=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,SE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wE=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,EE=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,TE=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,AE=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,bE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,RE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,CE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,PE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,LE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,IE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,NE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,DE=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,UE=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,zE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,FE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,OE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,BE="gl_FragColor = linearToOutputTexel( gl_FragColor );",HE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,GE=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,VE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,WE=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,XE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,YE=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,qE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$E=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,KE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ZE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,JE=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,QE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eT=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tT=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,nT=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,iT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rT=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,oT=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,aT=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lT=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,cT=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,uT=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,hT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fT=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,dT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_T=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,MT=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ST=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ET=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,TT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,AT=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,bT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,RT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,CT=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,PT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,LT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,IT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,NT=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,DT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,UT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,FT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,OT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kT=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,BT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,HT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,GT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,VT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,WT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,XT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,YT=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,qT=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,$T=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,KT=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ZT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,JT=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,QT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jT=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,e2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,n2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,i2=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,r2=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,s2=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,o2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,a2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,l2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,c2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const u2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,h2=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d2=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g2=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,v2=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,x2=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,_2=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,M2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S2=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,w2=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,E2=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,T2=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,A2=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,b2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,R2=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,C2=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,P2=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,L2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,I2=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,N2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,D2=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,U2=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,z2=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,F2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,O2=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,k2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,B2=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,H2=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,G2=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,V2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,dt={alphahash_fragment:hE,alphahash_pars_fragment:fE,alphamap_fragment:dE,alphamap_pars_fragment:pE,alphatest_fragment:mE,alphatest_pars_fragment:gE,aomap_fragment:vE,aomap_pars_fragment:xE,batching_pars_vertex:_E,batching_vertex:ME,begin_vertex:yE,beginnormal_vertex:SE,bsdfs:wE,iridescence_fragment:EE,bumpmap_pars_fragment:TE,clipping_planes_fragment:AE,clipping_planes_pars_fragment:bE,clipping_planes_pars_vertex:RE,clipping_planes_vertex:CE,color_fragment:PE,color_pars_fragment:LE,color_pars_vertex:IE,color_vertex:NE,common:DE,defaultnormal_vertex:UE,displacementmap_pars_vertex:zE,displacementmap_vertex:FE,emissivemap_fragment:OE,emissivemap_pars_fragment:kE,colorspace_fragment:BE,colorspace_pars_fragment:HE,envmap_fragment:GE,envmap_common_pars_fragment:VE,envmap_pars_fragment:WE,envmap_pars_vertex:XE,envmap_physical_pars_fragment:nT,envmap_vertex:YE,fog_vertex:qE,fog_pars_vertex:$E,fog_fragment:KE,fog_pars_fragment:ZE,gradientmap_pars_fragment:JE,lightmap_pars_fragment:QE,lights_lambert_fragment:jE,lights_lambert_pars_fragment:eT,lights_pars_begin:tT,lights_toon_fragment:iT,lights_toon_pars_fragment:rT,lights_phong_fragment:sT,lights_phong_pars_fragment:oT,lights_physical_fragment:aT,lights_physical_pars_fragment:lT,lights_fragment_begin:cT,lights_fragment_maps:uT,lights_fragment_end:hT,lightprobes_pars_fragment:fT,logdepthbuf_fragment:dT,logdepthbuf_pars_fragment:pT,logdepthbuf_pars_vertex:mT,logdepthbuf_vertex:gT,map_fragment:vT,map_pars_fragment:xT,map_particle_fragment:_T,map_particle_pars_fragment:MT,metalnessmap_fragment:yT,metalnessmap_pars_fragment:ST,morphinstance_vertex:wT,morphcolor_vertex:ET,morphnormal_vertex:TT,morphtarget_pars_vertex:AT,morphtarget_vertex:bT,normal_fragment_begin:RT,normal_fragment_maps:CT,normal_pars_fragment:PT,normal_pars_vertex:LT,normal_vertex:IT,normalmap_pars_fragment:NT,clearcoat_normal_fragment_begin:DT,clearcoat_normal_fragment_maps:UT,clearcoat_pars_fragment:zT,iridescence_pars_fragment:FT,opaque_fragment:OT,packing:kT,premultiplied_alpha_fragment:BT,project_vertex:HT,dithering_fragment:GT,dithering_pars_fragment:VT,roughnessmap_fragment:WT,roughnessmap_pars_fragment:XT,shadowmap_pars_fragment:YT,shadowmap_pars_vertex:qT,shadowmap_vertex:$T,shadowmask_pars_fragment:KT,skinbase_vertex:ZT,skinning_pars_vertex:JT,skinning_vertex:QT,skinnormal_vertex:jT,specularmap_fragment:e2,specularmap_pars_fragment:t2,tonemapping_fragment:n2,tonemapping_pars_fragment:i2,transmission_fragment:r2,transmission_pars_fragment:s2,uv_pars_fragment:o2,uv_pars_vertex:a2,uv_vertex:l2,worldpos_vertex:c2,background_vert:u2,background_frag:h2,backgroundCube_vert:f2,backgroundCube_frag:d2,cube_vert:p2,cube_frag:m2,depth_vert:g2,depth_frag:v2,distance_vert:x2,distance_frag:_2,equirect_vert:M2,equirect_frag:y2,linedashed_vert:S2,linedashed_frag:w2,meshbasic_vert:E2,meshbasic_frag:T2,meshlambert_vert:A2,meshlambert_frag:b2,meshmatcap_vert:R2,meshmatcap_frag:C2,meshnormal_vert:P2,meshnormal_frag:L2,meshphong_vert:I2,meshphong_frag:N2,meshphysical_vert:D2,meshphysical_frag:U2,meshtoon_vert:z2,meshtoon_frag:F2,points_vert:O2,points_frag:k2,shadow_vert:B2,shadow_frag:H2,sprite_vert:G2,sprite_frag:V2},He={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},Qi={basic:{uniforms:Gn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Gn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Gn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Gn([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Gn([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new Ge(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Gn([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Gn([He.points,He.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Gn([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Gn([He.common,He.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Gn([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Gn([He.sprite,He.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:Gn([He.common,He.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:Gn([He.lights,He.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Qi.physical={uniforms:Gn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};const gc={r:0,b:0,g:0},W2=new vt,dM=new ut;dM.set(-1,0,0,0,1,0,0,0,1);function X2(n,e,t,i,r,s){const o=new Ge(0);let a=r===!0?0:1,l,c,u=null,h=0,f=null;function m(x){let _=x.isScene===!0?x.background:null;if(_&&_.isTexture){const y=x.backgroundBlurriness>0;_=e.get(_,y)}return _}function g(x){let _=!1;const y=m(x);y===null?v(o,a):y&&y.isColor&&(v(y,1),_=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(x,_){const y=m(_);y&&y.isCubeTexture?(c===void 0&&(c=new Nt(new Bs(1,1,1),new wn({name:"BackgroundCubeMaterial",uniforms:Wo(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,p){this.matrixWorld.copyPosition(p.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(W2.makeRotationFromEuler(_.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(dM),c.material.toneMapped=St.getTransfer(y.colorSpace)!==Pt,(u!==y||h!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,h=y.version,f=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Nt(new bi(2,2),new wn({name:"BackgroundMaterial",uniforms:Wo(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:Os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=St.getTransfer(y.colorSpace)!==Pt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=y,h=y.version,f=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function v(x,_){x.getRGB(gc,lM(n)),t.buffers.color.setClear(gc.r,gc.g,gc.b,_,s)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),a=_,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,v(o,a)},render:g,addToRenderList:M,dispose:d}}function Y2(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(L,I,V,P,H){let X=!1;const U=h(L,P,V,I);s!==U&&(s=U,c(s.object)),X=m(L,P,V,H),X&&g(L,P,V,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,y(L,I,V,P),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function u(L){return n.deleteVertexArray(L)}function h(L,I,V,P){const H=P.wireframe===!0;let X=i[I.id];X===void 0&&(X={},i[I.id]=X);const U=L.isInstancedMesh===!0?L.id:0;let G=X[U];G===void 0&&(G={},X[U]=G);let O=G[V.id];O===void 0&&(O={},G[V.id]=O);let K=O[H];return K===void 0&&(K=f(l()),O[H]=K),K}function f(L){const I=[],V=[],P=[];for(let H=0;H<t;H++)I[H]=0,V[H]=0,P[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:V,attributeDivisors:P,object:L,attributes:{},index:null}}function m(L,I,V,P){const H=s.attributes,X=I.attributes;let U=0;const G=V.getAttributes();for(const O in G)if(G[O].location>=0){const z=H[O];let $=X[O];if($===void 0&&(O==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),O==="instanceColor"&&L.instanceColor&&($=L.instanceColor)),z===void 0||z.attribute!==$||$&&z.data!==$.data)return!0;U++}return s.attributesNum!==U||s.index!==P}function g(L,I,V,P){const H={},X=I.attributes;let U=0;const G=V.getAttributes();for(const O in G)if(G[O].location>=0){let z=X[O];z===void 0&&(O==="instanceMatrix"&&L.instanceMatrix&&(z=L.instanceMatrix),O==="instanceColor"&&L.instanceColor&&(z=L.instanceColor));const $={};$.attribute=z,z&&z.data&&($.data=z.data),H[O]=$,U++}s.attributes=H,s.attributesNum=U,s.index=P}function M(){const L=s.newAttributes;for(let I=0,V=L.length;I<V;I++)L[I]=0}function v(L){d(L,0)}function d(L,I){const V=s.newAttributes,P=s.enabledAttributes,H=s.attributeDivisors;V[L]=1,P[L]===0&&(n.enableVertexAttribArray(L),P[L]=1),H[L]!==I&&(n.vertexAttribDivisor(L,I),H[L]=I)}function x(){const L=s.newAttributes,I=s.enabledAttributes;for(let V=0,P=I.length;V<P;V++)I[V]!==L[V]&&(n.disableVertexAttribArray(V),I[V]=0)}function _(L,I,V,P,H,X,U){U===!0?n.vertexAttribIPointer(L,I,V,H,X):n.vertexAttribPointer(L,I,V,P,H,X)}function y(L,I,V,P){M();const H=P.attributes,X=V.getAttributes(),U=I.defaultAttributeValues;for(const G in X){const O=X[G];if(O.location>=0){let K=H[G];if(K===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(K=L.instanceColor)),K!==void 0){const z=K.normalized,$=K.itemSize,ue=e.get(K);if(ue===void 0)continue;const Y=ue.buffer,W=ue.type,ce=ue.bytesPerElement,pe=W===n.INT||W===n.UNSIGNED_INT||K.gpuType===im;if(K.isInterleavedBufferAttribute){const ye=K.data,Ue=ye.isInterleavedBuffer===!0?ye.stride:ye.itemSize,et=K.offset;if(ye.isInstancedInterleavedBuffer||ye.isInstancedBufferAttribute){for(let Be=0;Be<O.locationSize;Be++)d(O.location+Be,ye.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Be=0;Be<O.locationSize;Be++)v(O.location+Be);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Be=0;Be<O.locationSize;Be++)_(O.location+Be,$/O.locationSize,W,z,Ue*ce,(et+$/O.locationSize*Be)*ce,pe)}else{if(K.isInstancedBufferAttribute){for(let ye=0;ye<O.locationSize;ye++)d(O.location+ye,K.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ye=0;ye<O.locationSize;ye++)v(O.location+ye);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let ye=0;ye<O.locationSize;ye++)_(O.location+ye,$/O.locationSize,W,z,$*ce,$/O.locationSize*ye*ce,pe)}}else if(U!==void 0){const z=U[G];if(z!==void 0)switch(z.length){case 2:n.vertexAttrib2fv(O.location,z);break;case 3:n.vertexAttrib3fv(O.location,z);break;case 4:n.vertexAttrib4fv(O.location,z);break;default:n.vertexAttrib1fv(O.location,z)}}}}x()}function w(){R();for(const L in i){const I=i[L];for(const V in I){const P=I[V];for(const H in P){const X=P[H];for(const U in X)u(X[U].object),delete X[U];delete P[H]}}delete i[L]}}function E(L){if(i[L.id]===void 0)return;const I=i[L.id];for(const V in I){const P=I[V];for(const H in P){const X=P[H];for(const U in X)u(X[U].object),delete X[U];delete P[H]}}delete i[L.id]}function p(L){for(const I in i){const V=i[I];for(const P in V){const H=V[P];if(H[L.id]===void 0)continue;const X=H[L.id];for(const U in X)u(X[U].object),delete X[U];delete H[L.id]}}}function S(L){for(const I in i){const V=i[I],P=L.isInstancedMesh===!0?L.id:0,H=V[P];if(H!==void 0){for(const X in H){const U=H[X];for(const G in U)u(U[G].object),delete U[G];delete H[X]}delete V[P],Object.keys(V).length===0&&delete i[I]}}}function R(){b(),o=!0,s!==r&&(s=r,c(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:p,initAttributes:M,enableAttribute:v,disableUnusedAttributes:x}}function q2(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let m=0;m<u;m++)f+=c[m];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function $2(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const p=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(p){return!(p!==tr&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){const S=p===zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==ui&&p!==Gi&&!S&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(ct("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&ct("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&ct("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:v,maxAttributes:d,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,maxSamples:w,samples:E}}function K2(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Yr,a=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const m=h.length!==0||f||i!==0||r;return r=f,i=h.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,m){const g=h.clippingPlanes,M=h.clipIntersection,v=h.clipShadows,d=n.get(h);if(!r||g===null||g.length===0||s&&!v)s?u(null):c();else{const x=s?0:i,_=x*4;let y=d.clippingState||null;l.value=y,y=u(g,f,_,m);for(let w=0;w!==_;++w)y[w]=t[w];d.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,m,g){const M=h!==null?h.length:0;let v=null;if(M!==0){if(v=l.value,g!==!0||v===null){const d=m+M*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(v===null||v.length<d)&&(v=new Float32Array(d));for(let _=0,y=m;_!==M;++_,y+=4)o.copy(h[_]).applyMatrix4(x,a),o.normal.toArray(v,y),v[y+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,v}}class Sm extends Fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Z_(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Bs(5,5,5),s=new wn({name:"CubemapFromEquirect",uniforms:Wo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xn,blending:Ls});s.uniforms.tEquirect.value=t;const o=new Nt(r,s),a=t.minFilter;return t.minFilter===Qr&&(t.minFilter=Qn),new Qd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const Cg=256,Z2=3,J2=20,pM=256,mM=16,Q2=3,j2=new N,eA=new Ge;class pl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Qd(1,10,null),this._boxMesh=new Nt(new Bs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=j2}=s,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,f=l.autoClearColor,m=l.autoClearDepth,g=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(eA));const v=new Qd(i,r,u);return v.position.copy(a),v.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=m,l.autoClearStencil=g,e.background=M,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ig(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cg,WS(e))}_fromTexture(e,t){e.mapping===Oo||e.mapping===sl?this._setSize(e.image.length===0?Cg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Pg(e,!1,!1),i=Math.log2(e)-Z2;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Pg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Oo||e.mapping===sl?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ig()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=tA(),this._integrationMaterial=nA());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/mM);for(let o=0;o<=i;o++){const a=pl.lodToRoughness(o,i);if(o>i-Q2)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(pM*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=iA());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Pg(n,e,t){return new Sm(n,{minFilter:Qr,generateMipmaps:e,type:zn,colorSpace:yu,depthBuffer:t})}function wl(n,e,t){return new wn({name:n,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:Xn,blending:Ls,depthTest:!1,depthWrite:!1})}function tA(){return wl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pM}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function nA(){return wl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mM}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function iA(){return wl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${J2}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Lg(){return wl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Ig(){return wl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function rA(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,m=!1){return f==null?null:m?o(f):s(f)}function s(f){if(f&&f.isTexture){const m=f.mapping;if(m===Eh||m===Th)if(e.has(f)){const g=e.get(f).texture;return a(g,f.mapping)}else{const g=f.image;if(g&&g.height>0){const M=new Sm(g.height);return M.fromEquirectangularTexture(n,f),e.set(f,M),f.addEventListener("dispose",c),a(M.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const m=f.mapping,g=m===Eh||m===Th,M=m===Oo||m===sl;if(g||M){let v=t.get(f);const d=v!==void 0?v.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==d)return i===null&&(i=new pl(n)),v=g?i.fromEquirectangular(f,v):i.fromCubemap(f,v),v.texture.pmremVersion=f.pmremVersion,t.set(f,v),v.texture;if(v!==void 0)return v.texture;{const x=f.image;return g&&x&&x.height>0||M&&x&&l(x)?(i===null&&(i=new pl(n)),v=g?i.fromEquirectangular(f):i.fromCubemap(f),v.texture.pmremVersion=f.pmremVersion,t.set(f,v),f.addEventListener("dispose",u),v.texture):null}}}return f}function a(f,m){return m===Eh?f.mapping=Oo:m===Th&&(f.mapping=sl),f}function l(f){let m=0;const g=6;for(let M=0;M<g;M++)f[M]!==void 0&&m++;return m===g}function c(f){const m=f.target;m.removeEventListener("dispose",c);const g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function u(f){const m=f.target;m.removeEventListener("dispose",u);const g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function sA(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Yc("WebGLRenderer: "+i+" extension not supported."),r}}}function oA(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(g=>delete r[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const v in g.attributes)e.remove(g.attributes[v]);g.removeEventListener("dispose",a),delete r[g.id],o.unregister(g);const M=s.get(g);M&&(e.remove(M),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,M){return r[M.id]!==void 0||(M.addEventListener("dispose",a),r[M.id]=new WeakRef(M),o.register(M,M.id,M),t.memory.geometries++),M}function u(g){const M=g.attributes;for(const v in M)e.update(M[v],n.ARRAY_BUFFER)}function h(g){const M=g.index,v=g.attributes.position;let d=0;if(v===void 0)return;const x=M!==null?M.array.length:v.array.length/3-1,_=v.count>=65535?q_:Y_,y=new _(Math.ceil(x/3)*6,1),w=y.array;if(M!==null){const p=M.array;d=M.version;for(let S=0,R=0;S<x;S+=3){const b=p[S+0],L=p[S+1],I=p[S+2];w[R++]=b,w[R++]=L,w[R++]=L,w[R++]=I,w[R++]=I,w[R++]=b}}else{d=v.version;for(let p=0,S=0;p<x;p+=3){const R=p+0,b=p+1,L=p+2;w[S++]=R,w[S++]=b,w[S++]=b,w[S++]=L,w[S++]=L,w[S++]=R}}y.version=d;const E=s.get(g);E&&e.remove(E),s.set(g,y)}function f(g){const M=s.get(g);if(M){const v=g.index;v!==null&&M.version<v.version&&h(g)}else h(g);return s.get(g)}function m(){for(const g in r){const M=r[g].deref();M!==void 0&&l(M)}}return{get:c,update:u,getWireframeAttribute:f,dispose:m}}function aA(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,s,h*o),t.update(f,i,1)}function c(h,f,m){m!==0&&(n.drawElementsInstanced(i,f,s,h*o,m),t.update(f,i,m))}function u(h,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,h,0,m);let M=0;for(let v=0;v<m;v++)M+=f[v];t.update(M,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function lA(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:Rt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function cA(n,e,t){const i=new WeakMap,r=new Xt;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(a);if(f===void 0||f.count!==h){let b=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var m=b;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let y=0;g===!0&&(y=1),M===!0&&(y=2),v===!0&&(y=3);let w=a.attributes.position.count*y,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const p=new Float32Array(w*E*4*h),S=new V_(p,w,E,h);S.type=Gi,S.needsUpdate=!0;const R=y*4;for(let L=0;L<h;L++){const I=d[L],V=x[L],P=_[L],H=w*E*4*L;for(let X=0;X<I.count;X++){const U=X*R;g===!0&&(r.fromBufferAttribute(I,X),p[H+U+0]=r.x,p[H+U+1]=r.y,p[H+U+2]=r.z,p[H+U+3]=0),M===!0&&(r.fromBufferAttribute(V,X),p[H+U+4]=r.x,p[H+U+5]=r.y,p[H+U+6]=r.z,p[H+U+7]=0),v===!0&&(r.fromBufferAttribute(P,X),p[H+U+8]=r.x,p[H+U+9]=r.y,p[H+U+10]=r.z,p[H+U+11]=P.itemSize===4?r.w:1)}}f={count:h,texture:S,size:new ve(w,E)},i.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let v=0;v<c.length;v++)g+=c[v];const M=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",M),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function uA(n,e,t,i,r){let s=new WeakMap;function o(c){const u=r.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const m=c.skeleton;s.get(m)!==u&&(m.update(),s.set(m,u))}return f}function a(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}const hA={[Jp]:"LINEAR_TONE_MAPPING",[Qp]:"REINHARD_TONE_MAPPING",[jp]:"CINEON_TONE_MAPPING",[qu]:"ACES_FILMIC_TONE_MAPPING",[tm]:"AGX_TONE_MAPPING",[nm]:"NEUTRAL_TONE_MAPPING",[em]:"CUSTOM_TONE_MAPPING"};function fA(n,e,t,i,r,s){const o=new Fn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new Ot;u.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new at([0,2,0,0,2,0],2));const h=new cM({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Nt(u,h),m=new ym(-1,1,1,-1,0,1);let g=null,M=null,v=!1,d,x=null,_=[],y=!1;this.setSize=function(w,E){o.setSize(w,E),a!==null&&a.setSize(w,E),l!==null&&l.setSize(w,E);for(let p=0;p<_.length;p++){const S=_[p];S.setSize&&S.setSize(w,E)}},this.setEffects=function(w){_=w,y=_.length>0&&_[0].isRenderPass===!0;const E=o.width,p=o.height;_.length>0&&a===null&&(a=new Fn(E,p,{type:zn,depthBuffer:!1,stencilBuffer:!1}),l=new Fn(E,p,{type:zn,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&_.some(R=>R.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new Ho(E,p),s===!0&&(c.format=jr,c.type=ko)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let R=0;R<_.length;R++){const b=_[R];b.setSize&&b.setSize(E,p),S&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(c)}},this.begin=function(w,E){if(v||w.toneMapping===Rr&&_.length===0)return!1;if(x=E,E!==null){const p=E.width,S=E.height;(o.width!==p||o.height!==S)&&this.setSize(p,S)}return y===!1&&w.setRenderTarget(o),d=w.toneMapping,w.toneMapping=Rr,!0},this.hasRenderPass=function(){return y},this.end=function(w,E){w.toneMapping=d,v=!0;let p=o,S=a;for(let R=0;R<_.length;R++){const b=_[R];b.enabled!==!1&&(b.render(w,S,p,E),b.needsSwap!==!1&&(p=S,S=S===a?l:a))}if(g!==w.outputColorSpace||M!==w.toneMapping){g=w.outputColorSpace,M=w.toneMapping,h.defines={},St.getTransfer(g)===Pt&&(h.defines.SRGB_TRANSFER="");const R=hA[M];R&&(h.defines[R]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=p.texture,w.setRenderTarget(x),w.render(f,m),x=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}const gM=new Tn,vM=new Ho(1,1),xM=new J_(1),_M=new V_,MM=new QS,yM=new Z_,Ng=[],Dg=[],Ug=new Float32Array(16),zg=new Float32Array(9),Fg=new Float32Array(4);function Jo(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Ng[r];if(s===void 0&&(s=new Float32Array(r),Ng[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function hn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function fn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Zu(n,e){let t=Dg[e];t===void 0&&(t=new Int32Array(e),Dg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function dA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function pA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;n.uniform2fv(this.addr,e),fn(t,e)}}function mA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hn(t,e))return;n.uniform3fv(this.addr,e),fn(t,e)}}function gA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;n.uniform4fv(this.addr,e),fn(t,e)}}function vA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(hn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,i))return;Fg.set(i),n.uniformMatrix2fv(this.addr,!1,Fg),fn(t,i)}}function xA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(hn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,i))return;zg.set(i),n.uniformMatrix3fv(this.addr,!1,zg),fn(t,i)}}function _A(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(hn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(hn(t,i))return;Ug.set(i),n.uniformMatrix4fv(this.addr,!1,Ug),fn(t,i)}}function MA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function yA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;n.uniform2iv(this.addr,e),fn(t,e)}}function SA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;n.uniform3iv(this.addr,e),fn(t,e)}}function wA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;n.uniform4iv(this.addr,e),fn(t,e)}}function EA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function TA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;n.uniform2uiv(this.addr,e),fn(t,e)}}function AA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;n.uniform3uiv(this.addr,e),fn(t,e)}}function bA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;n.uniform4uiv(this.addr,e),fn(t,e)}}function Ju(n){return n.version===0&&(n.compareFunction=H_,n.needsUpdate=!0),n}function RA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Ju(vM):s=gM,t.setTexture2D(e||s,r)}function CA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||MM,r)}function PA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Ju(xM):s=yM,t.setTextureCube(e||s,r)}function LA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||_M,r)}function IA(n){switch(n){case 5126:return dA;case 35664:return pA;case 35665:return mA;case 35666:return gA;case 35674:return vA;case 35675:return xA;case 35676:return _A;case 5124:case 35670:return MA;case 35667:case 35671:return yA;case 35668:case 35672:return SA;case 35669:case 35673:return wA;case 5125:return EA;case 36294:return TA;case 36295:return AA;case 36296:return bA;case 35678:case 36198:case 36298:case 36306:case 35682:return RA;case 35679:case 36299:case 36307:return CA;case 35680:case 36300:case 36308:case 36293:return PA;case 36289:case 36303:case 36311:case 36292:return LA}}function NA(n,e){n.uniform1fv(this.addr,e)}function DA(n,e){const t=Jo(e,this.size,2);n.uniform2fv(this.addr,t)}function UA(n,e){const t=Jo(e,this.size,3);n.uniform3fv(this.addr,t)}function zA(n,e){const t=Jo(e,this.size,4);n.uniform4fv(this.addr,t)}function FA(n,e){const t=Jo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function OA(n,e){const t=Jo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function kA(n,e){const t=Jo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function BA(n,e){n.uniform1iv(this.addr,e)}function HA(n,e){n.uniform2iv(this.addr,e)}function GA(n,e){n.uniform3iv(this.addr,e)}function VA(n,e){n.uniform4iv(this.addr,e)}function WA(n,e){n.uniform1uiv(this.addr,e)}function XA(n,e){n.uniform2uiv(this.addr,e)}function YA(n,e){n.uniform3uiv(this.addr,e)}function qA(n,e){n.uniform4uiv(this.addr,e)}function $A(n,e,t){const i=this.cache,r=e.length,s=Zu(t,r);hn(i,s)||(n.uniform1iv(this.addr,s),fn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Ju(vM):o=gM;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function KA(n,e,t){const i=this.cache,r=e.length,s=Zu(t,r);hn(i,s)||(n.uniform1iv(this.addr,s),fn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||MM,s[o])}function ZA(n,e,t){const i=this.cache,r=e.length,s=Zu(t,r);hn(i,s)||(n.uniform1iv(this.addr,s),fn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Ju(xM):o=yM;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function JA(n,e,t){const i=this.cache,r=e.length,s=Zu(t,r);hn(i,s)||(n.uniform1iv(this.addr,s),fn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||_M,s[o])}function QA(n){switch(n){case 5126:return NA;case 35664:return DA;case 35665:return UA;case 35666:return zA;case 35674:return FA;case 35675:return OA;case 35676:return kA;case 5124:case 35670:return BA;case 35667:case 35671:return HA;case 35668:case 35672:return GA;case 35669:case 35673:return VA;case 5125:return WA;case 36294:return XA;case 36295:return YA;case 36296:return qA;case 35678:case 36198:case 36298:case 36306:case 35682:return $A;case 35679:case 36299:case 36307:return KA;case 35680:case 36300:case 36308:case 36293:return ZA;case 36289:case 36303:case 36311:case 36292:return JA}}class jA{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=IA(t.type)}}class eb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=QA(t.type)}}class tb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const ef=/(\w+)(\])?(\[|\.)?/g;function Og(n,e){n.seq.push(e),n.map[e.id]=e}function nb(n,e,t){const i=n.name,r=i.length;for(ef.lastIndex=0;;){const s=ef.exec(i),o=ef.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Og(t,c===void 0?new jA(a,n,e):new eb(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new tb(a),Og(t,h)),t=h}}}class qc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);nb(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function kg(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const ib=37297;let rb=0;function sb(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Bg=new ut;function ob(n){St._getMatrix(Bg,St.workingColorSpace,n);const e=`mat3( ${Bg.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(n)){case Su:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return ct("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Hg(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+sb(n.getShaderSource(e),a)}else return s}function ab(n,e){const t=ob(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const lb={[Jp]:"Linear",[Qp]:"Reinhard",[jp]:"Cineon",[qu]:"ACESFilmic",[tm]:"AgX",[nm]:"Neutral",[em]:"Custom"};function cb(n,e){const t=lb[e];return t===void 0?(ct("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const vc=new N;function ub(){St.getLuminanceCoefficients(vc);const n=vc.x.toFixed(4),e=vc.y.toFixed(4),t=vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wa).join(`
`)}function fb(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function db(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function wa(n){return n!==""}function Gg(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Vg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const pb=/^[ \t]*#include +<([\w\d./]+)>/gm;function jd(n){return n.replace(pb,mb)}function mb(n,e){const t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return jd(t)}const gb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wg(n){return n.replace(gb,vb)}function vb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Xg(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const xb={[Bc]:"SHADOWMAP_TYPE_PCF",[ya]:"SHADOWMAP_TYPE_VSM"};function _b(n){return xb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Mb={[sl]:"ENVMAP_MODE_REFRACTION"};function yb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Mb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Sb={[Yu]:"ENVMAP_BLENDING_MULTIPLY",[bS]:"ENVMAP_BLENDING_MIX",[RS]:"ENVMAP_BLENDING_ADD"};function wb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Sb[n.combine]||"ENVMAP_BLENDING_NONE"}function Eb(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=_b(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=yb(t),h=wb(t),f=hb(t),m=fb(s),g=r.createProgram();let M,v,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(wa).join(`
`),M.length>0&&(M+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(wa).join(`
`),v.length>0&&(v+=`
`)):(M=[Xg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wa).join(`
`),v=[Xg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Rr?"#define TONE_MAPPING":"",t.toneMapping!==Rr?dt.tonemapping_pars_fragment:"",t.toneMapping!==Rr?cb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,ab("linearToOutputTexel",t.outputColorSpace),ub(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wa).join(`
`)),o=jd(o),o=Gg(o,t),o=Vg(o,t),a=jd(a),a=Gg(a,t),a=Vg(a,t),o=Wg(o),a=Wg(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,v=["#define varying in",t.glslVersion===Y0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Y0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const x=d+M+o,_=d+v+a,y=kg(r,r.VERTEX_SHADER,x),w=kg(r,r.FRAGMENT_SHADER,_);r.attachShader(g,y),r.attachShader(g,w),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function E(b){if(n.debug.checkShaderErrors){const L=r.getProgramInfoLog(g)||"",I=r.getShaderInfoLog(y)||"",V=r.getShaderInfoLog(w)||"",P=L.trim(),H=I.trim(),X=V.trim();let U=!0,G=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,y,w);else{const O=Hg(r,y,"vertex"),K=Hg(r,w,"fragment");Rt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+P+`
`+O+`
`+K)}else P!==""?ct("WebGLProgram: Program Info Log:",P):(H===""||X==="")&&(G=!1);G&&(b.diagnostics={runnable:U,programLog:P,vertexShader:{log:H,prefix:M},fragmentShader:{log:X,prefix:v}})}r.deleteShader(y),r.deleteShader(w),p=new qc(r,g),S=db(r,g)}let p;this.getUniforms=function(){return p===void 0&&E(this),p};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(g,ib)),R},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rb++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=w,this}let Tb=0;class Ab{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new bb(e),t.set(e,i)),i}}class bb{constructor(e){this.id=Tb++,this.code=e,this.usedTimes=0}}function Rb(n){return n===ks||n===_u||n===Mu}function Cb(n,e,t,i,r,s){const o=new W_,a=new Ab,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(p){return l.add(p),p===0?"uv":`uv${p}`}function g(p,S,R,b,L,I){const V=b.fog,P=L.geometry,H=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?b.environment:null,X=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,U=e.get(p.envMap||H,X),G=f[p.type];let O=i.precision;p.precision!==null&&(O=i.getMaxPrecision(p.precision),O!==p.precision&&ct("WebGLProgram.getParameters:",p.precision,"not supported, using",O,"instead."));const K=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,z=K!==void 0?K.length:0;let $=0;P.morphAttributes.position!==void 0&&($=1),P.morphAttributes.normal!==void 0&&($=2),P.morphAttributes.color!==void 0&&($=3);let ue,Y,W,ce;if(G){const Ce=Qi[G];ue=Ce.vertexShader,Y=Ce.fragmentShader}else{ue=p.vertexShader,Y=p.fragmentShader;const Ce=a.getVertexShaderStage(p),ft=a.getFragmentShaderStage(p);a.update(p,Ce,ft),W=Ce.id,ce=ft.id}const pe=n.getRenderTarget(),ye=n.state.buffers.depth.getReversed(),Ue=L.isInstancedMesh===!0,et=L.isBatchedMesh===!0,Be=!!p.map,nt=!!p.matcap,je=!!U,de=je&&U.isPMREMTexture===!0,we=!!p.aoMap,_e=!!p.lightMap,xe=!!p.bumpMap&&p.wireframe===!1,Ie=!!p.normalMap,tt=!!p.displacementMap,ze=!!p.emissiveMap,it=!!p.metalnessMap,rt=!!p.roughnessMap,st=p.anisotropy>0,B=p.clearcoat>0,te=p.diffuseRoughness>0,oe=p.dispersion>0,Se=p.retroreflectivity>0,re=p.iridescence>0,Ye=p.sheen>0,Ae=p.transmission>0,qe=st&&!!p.anisotropyMap,C=B&&!!p.clearcoatMap,T=B&&!!p.clearcoatNormalMap,Z=B&&!!p.clearcoatRoughnessMap,he=te&&!!p.diffuseRoughnessMap,le=re&&!!p.iridescenceMap,Me=re&&!!p.iridescenceThicknessMap,Le=Ye&&!!p.sheenColorMap,ae=Ye&&!!p.sheenRoughnessMap,fe=!!p.specularMap,Re=!!p.specularColorMap,D=!!p.specularIntensityMap,se=Ae&&!!p.transmissionMap,ne=Ae&&!!p.thicknessMap,be=!!p.gradientMap,Te=!!p.alphaMap,F=p.alphaTest>0,Q=!!p.alphaHash,ge=!!p.extensions;let J=Rr;p.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(J=n.toneMapping);const Ee=de?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Xe={shaderID:G,shaderType:p.type,shaderName:p.name,vertexShader:ue,fragmentShader:Y,defines:p.defines,customVertexShaderID:W,customFragmentShaderID:ce,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:O,batching:et,batchingColor:et&&L._colorsTexture!==null,instancing:Ue,instancingColor:Ue&&L.instanceColor!==null,instancingMorph:Ue&&L.morphTexture!==null,outputColorSpace:pe===null?n.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Be,matcap:nt,envMap:je,envMapMode:je&&U.mapping,envMapPMREM:de,envMapMaxLod:de?Ee.length-1:null,envMapSize:de?Ee[0].width:null,aoMap:we,lightMap:_e,bumpMap:xe,normalMap:Ie,displacementMap:tt,emissiveMap:ze,normalMapObjectSpace:Ie&&p.normalMapType===LS,normalMapTangentSpace:Ie&&p.normalMapType===Bo,packedNormalMap:Ie&&p.normalMapType===Bo&&Rb(p.normalMap.format),metalnessMap:it,roughnessMap:rt,anisotropy:st,anisotropyMap:qe,clearcoat:B,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:Z,diffuseRoughness:te,diffuseRoughnessMap:he,dispersion:oe,retroreflection:Se,iridescence:re,iridescenceMap:le,iridescenceThicknessMap:Me,sheen:Ye,sheenColorMap:Le,sheenRoughnessMap:ae,specularMap:fe,specularColorMap:Re,specularIntensityMap:D,transmission:Ae,transmissionMap:se,thicknessMap:ne,gradientMap:be,opaque:p.transparent===!1&&p.blending===Fa&&p.alphaToCoverage===!1,alphaMap:Te,alphaTest:F,alphaHash:Q,combine:p.combine,mapUv:Be&&m(p.map.channel),aoMapUv:we&&m(p.aoMap.channel),lightMapUv:_e&&m(p.lightMap.channel),bumpMapUv:xe&&m(p.bumpMap.channel),normalMapUv:Ie&&m(p.normalMap.channel),displacementMapUv:tt&&m(p.displacementMap.channel),emissiveMapUv:ze&&m(p.emissiveMap.channel),metalnessMapUv:it&&m(p.metalnessMap.channel),roughnessMapUv:rt&&m(p.roughnessMap.channel),anisotropyMapUv:qe&&m(p.anisotropyMap.channel),clearcoatMapUv:C&&m(p.clearcoatMap.channel),clearcoatNormalMapUv:T&&m(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&m(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&m(p.diffuseRoughnessMap.channel),iridescenceMapUv:le&&m(p.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&m(p.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&m(p.sheenColorMap.channel),sheenRoughnessMapUv:ae&&m(p.sheenRoughnessMap.channel),specularMapUv:fe&&m(p.specularMap.channel),specularColorMapUv:Re&&m(p.specularColorMap.channel),specularIntensityMapUv:D&&m(p.specularIntensityMap.channel),transmissionMapUv:se&&m(p.transmissionMap.channel),thicknessMapUv:ne&&m(p.thicknessMap.channel),alphaMapUv:Te&&m(p.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Ie||st),vertexNormals:!!P.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!P.attributes.uv&&(Be||Te),fog:!!V,useFog:p.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||P.attributes.normal===void 0&&Ie===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ye,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:$,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:I.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:J,decodeVideoTexture:Be&&p.map.isVideoTexture===!0&&St.getTransfer(p.map.colorSpace)===Pt,decodeVideoTextureEmissive:ze&&p.emissiveMap.isVideoTexture===!0&&St.getTransfer(p.emissiveMap.colorSpace)===Pt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===rn,flipSided:p.side===Xn,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:ge&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&p.extensions.multiDraw===!0||et)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function M(p){const S=[];if(p.shaderID?S.push(p.shaderID):(S.push(p.customVertexShaderID),S.push(p.customFragmentShaderID)),p.defines!==void 0)for(const R in p.defines)S.push(R),S.push(p.defines[R]);return p.isRawShaderMaterial===!1&&(v(S,p),d(S,p),S.push(n.outputColorSpace)),S.push(p.customProgramCacheKey),S.join()}function v(p,S){p.push(S.precision),p.push(S.outputColorSpace),p.push(S.envMapMode),p.push(S.envMapPMREM),p.push(S.envMapMaxLod),p.push(S.envMapSize),p.push(S.mapUv),p.push(S.alphaMapUv),p.push(S.lightMapUv),p.push(S.aoMapUv),p.push(S.bumpMapUv),p.push(S.normalMapUv),p.push(S.displacementMapUv),p.push(S.emissiveMapUv),p.push(S.metalnessMapUv),p.push(S.roughnessMapUv),p.push(S.anisotropyMapUv),p.push(S.clearcoatMapUv),p.push(S.clearcoatNormalMapUv),p.push(S.clearcoatRoughnessMapUv),p.push(S.diffuseRoughnessMapUv),p.push(S.iridescenceMapUv),p.push(S.iridescenceThicknessMapUv),p.push(S.sheenColorMapUv),p.push(S.sheenRoughnessMapUv),p.push(S.specularMapUv),p.push(S.specularColorMapUv),p.push(S.specularIntensityMapUv),p.push(S.transmissionMapUv),p.push(S.thicknessMapUv),p.push(S.combine),p.push(S.fogExp2),p.push(S.sizeAttenuation),p.push(S.morphTargetsCount),p.push(S.numSunLights),p.push(S.numDirLights),p.push(S.numPointLights),p.push(S.numSpotLights),p.push(S.numSpotLightMaps),p.push(S.numHemiLights),p.push(S.numRectAreaLights),p.push(S.numSunLightShadows),p.push(S.numDirLightShadows),p.push(S.numPointLightShadows),p.push(S.numSpotLightShadows),p.push(S.numSpotLightShadowsWithMaps),p.push(S.numLightProbes),p.push(S.numLightProbeGrids),p.push(S.shadowMapType),p.push(S.toneMapping),p.push(S.numClippingPlanes),p.push(S.numClipIntersection),p.push(S.depthPacking)}function d(p,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function x(p){const S=f[p.type];let R;if(S){const b=Qi[S];R=dl.clone(b.uniforms)}else R=p.uniforms;return R}function _(p,S){let R=u.get(S);return R!==void 0?++R.usedTimes:(R=new Eb(n,S,p,r),c.push(R),u.set(S,R)),R}function y(p){if(--p.usedTimes===0){const S=c.indexOf(p);c[S]=c[c.length-1],c.pop(),u.delete(p.cacheKey),p.destroy()}}function w(p){a.remove(p)}function E(){a.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:x,acquireProgram:_,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:E}}function Pb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Lb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Yg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function qg(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function a(f,m,g,M,v,d){let x=n[e];return x===void 0?(x={id:f.id,object:f,geometry:m,material:g,materialVariant:o(f),groupOrder:M,renderOrder:f.renderOrder,z:v,group:d},n[e]=x):(x.id=f.id,x.object=f,x.geometry=m,x.material=g,x.materialVariant=o(f),x.groupOrder=M,x.renderOrder=f.renderOrder,x.z=v,x.group=d),e++,x}function l(f,m,g,M,v,d,x){x.reversedDepth===!0&&(v=-v);const _=a(f,m,g,M,v,d);g.transmission>0?i.push(_):g.transparent===!0?r.push(_):t.push(_)}function c(f,m,g,M,v,d){const x=a(f,m,g,M,v,d);g.transmission>0?i.unshift(x):g.transparent===!0?r.unshift(x):t.unshift(x)}function u(f,m){t.length>1&&t.sort(f||Lb),i.length>1&&i.sort(m||Yg),r.length>1&&r.sort(m||Yg)}function h(){for(let f=e,m=n.length;f<m;f++){const g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:h,sort:u}}function Ib(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new qg,n.set(i,[o])):r>=s.length?(o=new qg,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Nb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Ge};break;case"SpotLight":t={position:new N,direction:new N,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function Db(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Ub=0;function zb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Fb(n){const e=new Nb,t=Db(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);const r=new N,s=new vt,o=new vt;function a(c){let u=0,h=0,f=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let m=0,g=0,M=0,v=0,d=0,x=0,_=0,y=0,w=0,E=0,p=0,S=0,R=0,b=0;c.sort(zb);for(let I=0,V=c.length;I<V;I++){const P=c[I],H=P.color,X=P.intensity,U=P.distance;let G=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ks?G=P.shadow.map.texture:G=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=H.r*X,h+=H.g*X,f+=H.b*X;else if(P.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(P.sh.coefficients[O],X);b++}else if(P.isSunLight){const O=e.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const K=P.shadow,z=t.get(P);z.shadowIntensity=K.intensity,z.shadowBias=K.bias,z.shadowNormalBias=K.normalBias,z.shadowRadius=K.radius,z.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[g]=z,i.sunShadowMap[g]=G;const $=K.getViewportCount();for(let ue=0;ue<$;ue++)i.sunShadowMatrix[M+ue]=K.getMatrix(ue),i.sunShadowCascade[M+ue]=K._cascadeData[ue];M+=$,g++}i.sun[m]=O,m++}else if(P.isDirectionalLight){const O=e.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const K=P.shadow,z=t.get(P);z.shadowIntensity=K.intensity,z.shadowBias=K.bias,z.shadowNormalBias=K.normalBias,z.shadowRadius=K.radius,z.shadowMapSize=K.mapSize,i.directionalShadow[v]=z,i.directionalShadowMap[v]=G,i.directionalShadowMatrix[v]=P.shadow.matrix,w++}i.directional[v]=O,v++}else if(P.isSpotLight){const O=e.get(P);O.position.setFromMatrixPosition(P.matrixWorld),O.color.copy(H).multiplyScalar(X),O.distance=U,O.coneCos=Math.cos(P.angle),O.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),O.decay=P.decay,i.spot[x]=O;const K=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,K.updateMatrices(P),P.castShadow&&R++),i.spotLightMatrix[x]=K.matrix,P.castShadow){const z=t.get(P);z.shadowIntensity=K.intensity,z.shadowBias=K.bias,z.shadowNormalBias=K.normalBias,z.shadowRadius=K.radius,z.shadowMapSize=K.mapSize,i.spotShadow[x]=z,i.spotShadowMap[x]=G,p++}x++}else if(P.isRectAreaLight){const O=e.get(P);O.color.copy(H).multiplyScalar(X),O.halfWidth.set(P.width*.5,0,0),O.halfHeight.set(0,P.height*.5,0),i.rectArea[_]=O,_++}else if(P.isPointLight){const O=e.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),O.distance=P.distance,O.decay=P.decay,P.castShadow){const K=P.shadow,z=t.get(P);z.shadowIntensity=K.intensity,z.shadowBias=K.bias,z.shadowNormalBias=K.normalBias,z.shadowRadius=K.radius,z.shadowMapSize=K.mapSize,z.shadowCameraNear=K.camera.near,z.shadowCameraFar=K.camera.far,i.pointShadow[d]=z,i.pointShadowMap[d]=G,i.pointShadowMatrix[d]=P.shadow.matrix,E++}i.point[d]=O,d++}else if(P.isHemisphereLight){const O=e.get(P);O.skyColor.copy(P.color).multiplyScalar(X),O.groundColor.copy(P.groundColor).multiplyScalar(X),i.hemi[y]=O,y++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=He.LTC_FLOAT_1,i.rectAreaLTC2=He.LTC_FLOAT_2):(i.rectAreaLTC1=He.LTC_HALF_1,i.rectAreaLTC2=He.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const L=i.hash;(L.sunLength!==m||L.directionalLength!==v||L.pointLength!==d||L.spotLength!==x||L.rectAreaLength!==_||L.hemiLength!==y||L.numSunShadows!==g||L.numDirectionalShadows!==w||L.numPointShadows!==E||L.numSpotShadows!==p||L.numSpotMaps!==S||L.numLightProbes!==b)&&(i.sun.length=m,i.directional.length=v,i.spot.length=x,i.rectArea.length=_,i.point.length=d,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+S-R,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=b,L.sunLength=m,L.directionalLength=v,L.pointLength=d,L.spotLength=x,L.rectAreaLength=_,L.hemiLength=y,L.numSunShadows=g,L.numDirectionalShadows=w,L.numPointShadows=E,L.numSpotShadows=p,L.numSpotMaps=S,L.numLightProbes=b,i.version=Ub++)}function l(c,u){let h=0,f=0,m=0,g=0,M=0,v=0;const d=u.matrixWorldInverse;for(let x=0,_=c.length;x<_;x++){const y=c[x];if(y.isSunLight){const w=i.sun[h];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(d),h++}else if(y.isDirectionalLight){const w=i.directional[f];w.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(d),f++}else if(y.isSpotLight){const w=i.spot[g];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(d),w.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(d),g++}else if(y.isRectAreaLight){const w=i.rectArea[M];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(d),o.identity(),s.copy(y.matrixWorld),s.premultiply(d),o.extractRotation(s),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),M++}else if(y.isPointLight){const w=i.point[m];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(d),m++}else if(y.isHemisphereLight){const w=i.hemi[v];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(d),v++}}}return{setup:a,setupView:l,state:i}}function $g(n){const e=new Fb(n),t=[],i=[],r=[];function s(h){u.camera=h,t.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),r.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Ob(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new $g(n),e.set(r,[a])):s>=o.length?(a=new $g(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const kb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Hb=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Gb=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Kg=new vt,da=new N,tf=new N;function Vb(n,e,t){let i=new cl;const r=new ve,s=new ve,o=new Xt,a=new _m,l=new tE,c={},u=t.maxTextureSize,h={[Os]:Xn,[Xn]:Os,[rn]:rn},f=new wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ve},radius:{value:4}},vertexShader:kb,fragmentShader:Bb}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const g=new Ot;g.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Nt(g,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bc;let d=this.type;this.render=function(E,p,S){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||E.length===0)return;this.type===R_&&(ct("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Bc);const R=n.getRenderTarget(),b=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),I=n.state;I.setBlending(Ls),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const V=d!==this.type;V&&p.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(H=>H.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,H=E.length;P<H;P++){const X=E[P],U=X.shadow;if(U===void 0){ct("WebGLShadowMap:",X,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);const G=U.getFrameExtents();r.multiply(G),s.copy(U.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/G.x),r.x=s.x*G.x,U.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/G.y),r.y=s.y*G.y,U.mapSize.y=s.y));const O=n.state.buffers.depth.getReversed();if(U.camera._reversedDepth=O,U.map===null||V===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===ya){if(X.isPointLight){ct("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Fn(r.x,r.y,{format:ks,type:zn,minFilter:Qn,magFilter:Qn,generateMipmaps:!1}),U.map.texture.name=X.name+".shadowMap",U.map.depthTexture=new Ho(r.x,r.y,Gi),U.map.depthTexture.name=X.name+".shadowMapDepth",U.map.depthTexture.format=us,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Sn,U.map.depthTexture.magFilter=Sn}else X.isPointLight?(U.map=new Sm(r.x),U.map.depthTexture=new J_(r.x,sr)):(U.map=new Fn(r.x,r.y),U.map.depthTexture=new Ho(r.x,r.y,sr)),U.map.depthTexture.name=X.name+".shadowMap",U.map.depthTexture.format=us,this.type===Bc?(U.map.depthTexture.compareFunction=O?B_:k_,U.map.depthTexture.minFilter=Qn,U.map.depthTexture.magFilter=Qn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Sn,U.map.depthTexture.magFilter=Sn);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==r.x||U.map.height!==r.y)&&U.map.setSize(r.x,r.y);const K=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();X.isPointLight!==!0&&U.updateMatrices(X,S);const z=U.camera.layers.mask&4294967294?U.camera.layers:S.layers;for(let $=0;$<K;$++){const ue=U.getCamera($);if(X.isPointLight){const Y=U.camera,W=U.matrix,ce=X.distance||Y.far;ce!==Y.far&&(Y.far=ce,Y.updateProjectionMatrix()),da.setFromMatrixPosition(X.matrixWorld),Y.position.copy(da),tf.copy(Y.position),tf.add(Hb[$]),Y.up.copy(Gb[$]),Y.lookAt(tf),Y.updateMatrixWorld(),W.makeTranslation(-da.x,-da.y,-da.z),Kg.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Kg,Y.coordinateSystem,Y.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)n.setRenderTarget(U.map,$),n.clear();else{$===0&&(n.setRenderTarget(U.map),n.clear());const Y=U.getViewport($);o.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),I.viewport(o)}i=U.getFrustum($),y(p,S,ue,X,z,this.type)}U.isPointLightShadow!==!0&&this.type===ya&&x(U,S),U.needsUpdate=!1}d=this.type,v.needsUpdate=!1,n.setRenderTarget(R,b,L)};function x(E,p){const S=e.update(M);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null?E.mapPass=new Fn(r.x,r.y,{format:ks,type:zn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(p,null,S,f,M,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(p,null,S,m,M,null)}function _(E,p,S,R){let b=null;const L=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)b=L;else if(b=S.isPointLight===!0?l:a,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){const I=b.uuid,V=p.uuid;let P=c[I];P===void 0&&(P={},c[I]=P);let H=P[V];H===void 0&&(H=b.clone(),P[V]=H,p.addEventListener("dispose",w)),b=H}if(b.visible=p.visible,b.wireframe=p.wireframe,R===ya?b.side=p.shadowSide!==null?p.shadowSide:p.side:b.side=p.shadowSide!==null?p.shadowSide:h[p.side],b.alphaMap=p.alphaMap,b.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,b.map=p.map,b.clipShadows=p.clipShadows,b.clippingPlanes=p.clippingPlanes,b.clipIntersection=p.clipIntersection,b.displacementMap=p.displacementMap,b.displacementScale=p.displacementScale,b.displacementBias=p.displacementBias,b.wireframeLinewidth=p.wireframeLinewidth,b.linewidth=p.linewidth,S.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const I=n.properties.get(b);I.light=S}return b}function y(E,p,S,R,b,L){if(E.visible===!1)return;if(E.layers.test(b)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&L===ya)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const P=e.update(E),H=E.material;if(Array.isArray(H)){const X=P.groups;for(let U=0,G=X.length;U<G;U++){const O=X[U],K=H[O.materialIndex];if(K&&K.visible){const z=_(E,K,R,L);E.onBeforeShadow(n,E,p,S,P,z,O),n.renderBufferDirect(S,null,P,z,E,O),E.onAfterShadow(n,E,p,S,P,z,O)}}}else if(H.visible){const X=_(E,H,R,L);E.onBeforeShadow(n,E,p,S,P,X,null),n.renderBufferDirect(S,null,P,X,E,null),E.onAfterShadow(n,E,p,S,P,X,null)}}const V=E.children;for(let P=0,H=V.length;P<H;P++)y(V[P],p,S,R,b,L)}function w(E){E.target.removeEventListener("dispose",w);for(const S in c){const R=c[S],b=E.target.uuid;b in R&&(R[b].dispose(),delete R[b])}}}function Wb(n,e){function t(){let D=!1;const se=new Xt;let ne=null;const be=new Xt(0,0,0,0);return{setMask:function(Te){ne!==Te&&!D&&(n.colorMask(Te,Te,Te,Te),ne=Te)},setLocked:function(Te){D=Te},setClear:function(Te,F,Q,ge,J){J===!0&&(Te*=ge,F*=ge,Q*=ge),se.set(Te,F,Q,ge),be.equals(se)===!1&&(n.clearColor(Te,F,Q,ge),be.copy(se))},reset:function(){D=!1,ne=null,be.set(-1,0,0,0)}}}function i(){let D=!1,se=!1,ne=null,be=null,Te=null;return{setReversed:function(F){if(se!==F){const Q=e.get("EXT_clip_control");F?Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.ZERO_TO_ONE_EXT):Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.NEGATIVE_ONE_TO_ONE_EXT),se=F;const ge=Te;Te=null,this.setClear(ge)}},getReversed:function(){return se},setTest:function(F){F?ye(n.DEPTH_TEST):Ue(n.DEPTH_TEST)},setMask:function(F){ne!==F&&!D&&(n.depthMask(F),ne=F)},setFunc:function(F){if(se&&(F=GS[F]),be!==F){switch(F){case ud:n.depthFunc(n.NEVER);break;case hd:n.depthFunc(n.ALWAYS);break;case fd:n.depthFunc(n.LESS);break;case rl:n.depthFunc(n.LEQUAL);break;case dd:n.depthFunc(n.EQUAL);break;case pd:n.depthFunc(n.GEQUAL);break;case md:n.depthFunc(n.GREATER);break;case gd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=F}},setLocked:function(F){D=F},setClear:function(F){Te!==F&&(Te=F,se&&(F=1-F),n.clearDepth(F))},reset:function(){D=!1,ne=null,be=null,Te=null,se=!1}}}function r(){let D=!1,se=null,ne=null,be=null,Te=null,F=null,Q=null,ge=null,J=null;return{setTest:function(Ee){D||(Ee?ye(n.STENCIL_TEST):Ue(n.STENCIL_TEST))},setMask:function(Ee){se!==Ee&&!D&&(n.stencilMask(Ee),se=Ee)},setFunc:function(Ee,Xe,Ce){(ne!==Ee||be!==Xe||Te!==Ce)&&(n.stencilFunc(Ee,Xe,Ce),ne=Ee,be=Xe,Te=Ce)},setOp:function(Ee,Xe,Ce){(F!==Ee||Q!==Xe||ge!==Ce)&&(n.stencilOp(Ee,Xe,Ce),F=Ee,Q=Xe,ge=Ce)},setLocked:function(Ee){D=Ee},setClear:function(Ee){J!==Ee&&(n.clearStencil(Ee),J=Ee)},reset:function(){D=!1,se=null,ne=null,be=null,Te=null,F=null,Q=null,ge=null,J=null}}}const s=new t,o=new i,a=new r;let l={};const c=new WeakMap;let u={},h={},f={},m=new WeakMap,g=[],M=null,v=!1,d=null,x=null,_=null,y=null,w=null,E=null,p=null,S=new Ge(0,0,0),R=0,b=!1,L=null,I=null,V=null,P=null,H=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,G=0;const O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(O)[1]),U=G>=1):O.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),U=G>=2);let K=null,z={};const $=n.getParameter(n.SCISSOR_BOX),ue=n.getParameter(n.VIEWPORT),Y=new Xt().fromArray($),W=new Xt().fromArray(ue);function ce(D,se,ne,be){const Te=new Uint8Array(4),F=n.createTexture();n.bindTexture(D,F),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Q=0;Q<ne;Q++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(se,0,n.RGBA,1,1,be,0,n.RGBA,n.UNSIGNED_BYTE,Te):n.texImage2D(se+Q,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Te);return F}const pe={};pe[n.TEXTURE_2D]=ce(n.TEXTURE_2D,n.TEXTURE_2D,1),pe[n.TEXTURE_CUBE_MAP]=ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[n.TEXTURE_2D_ARRAY]=ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),pe[n.TEXTURE_3D]=ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ye(n.DEPTH_TEST),o.setFunc(rl),xe(!1),Ie(V0),ye(n.CULL_FACE),we(Ls);function ye(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function Ue(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function et(D,se){return f[D]!==se?(n.bindFramebuffer(D,se),f[D]=se,D===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=se),D===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=se),!0):!1}function Be(D,se){let ne=g,be=!1;if(D){ne=m.get(se),ne===void 0&&(ne=[],m.set(se,ne));const Te=D.textures;if(ne.length!==Te.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let F=0,Q=Te.length;F<Q;F++)ne[F]=n.COLOR_ATTACHMENT0+F;ne.length=Te.length,be=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,be=!0);be&&n.drawBuffers(ne)}function nt(D){return M!==D?(n.useProgram(D),M=D,!0):!1}const je={[co]:n.FUNC_ADD,[uS]:n.FUNC_SUBTRACT,[hS]:n.FUNC_REVERSE_SUBTRACT};je[fS]=n.MIN,je[dS]=n.MAX;const de={[pS]:n.ZERO,[mS]:n.ONE,[gS]:n.SRC_COLOR,[C_]:n.SRC_ALPHA,[SS]:n.SRC_ALPHA_SATURATE,[MS]:n.DST_COLOR,[xS]:n.DST_ALPHA,[vS]:n.ONE_MINUS_SRC_COLOR,[P_]:n.ONE_MINUS_SRC_ALPHA,[yS]:n.ONE_MINUS_DST_COLOR,[_S]:n.ONE_MINUS_DST_ALPHA,[wS]:n.CONSTANT_COLOR,[ES]:n.ONE_MINUS_CONSTANT_COLOR,[TS]:n.CONSTANT_ALPHA,[AS]:n.ONE_MINUS_CONSTANT_ALPHA};function we(D,se,ne,be,Te,F,Q,ge,J,Ee){if(D===Ls){v===!0&&(Ue(n.BLEND),v=!1);return}if(v===!1&&(ye(n.BLEND),v=!0),D!==cS){if(D!==d||Ee!==b){if((x!==co||w!==co)&&(n.blendEquation(n.FUNC_ADD),x=co,w=co),Ee)switch(D){case Fa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pi:n.blendFunc(n.ONE,n.ONE);break;case W0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case X0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Rt("WebGLState: Invalid blending: ",D);break}else switch(D){case Fa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case W0:Rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case X0:Rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Rt("WebGLState: Invalid blending: ",D);break}_=null,y=null,E=null,p=null,S.set(0,0,0),R=0,d=D,b=Ee}return}Te=Te||se,F=F||ne,Q=Q||be,(se!==x||Te!==w)&&(n.blendEquationSeparate(je[se],je[Te]),x=se,w=Te),(ne!==_||be!==y||F!==E||Q!==p)&&(n.blendFuncSeparate(de[ne],de[be],de[F],de[Q]),_=ne,y=be,E=F,p=Q),(ge.equals(S)===!1||J!==R)&&(n.blendColor(ge.r,ge.g,ge.b,J),S.copy(ge),R=J),d=D,b=!1}function _e(D,se){D.side===rn?Ue(n.CULL_FACE):ye(n.CULL_FACE);let ne=D.side===Xn;se&&(ne=!ne),xe(ne),D.blending===Fa&&D.transparent===!1?we(Ls):we(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);const be=D.stencilWrite;a.setTest(be),be&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ze(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ye(n.SAMPLE_ALPHA_TO_COVERAGE):Ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function xe(D){L!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),L=D)}function Ie(D){D!==aS?(ye(n.CULL_FACE),D!==I&&(D===V0?n.cullFace(n.BACK):D===lS?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ue(n.CULL_FACE),I=D}function tt(D){D!==V&&(U&&n.lineWidth(D),V=D)}function ze(D,se,ne){D?(ye(n.POLYGON_OFFSET_FILL),(P!==se||H!==ne)&&(P=se,H=ne,o.getReversed()&&(se=-se,ne=-ne),n.polygonOffset(se,ne))):Ue(n.POLYGON_OFFSET_FILL)}function it(D){D?ye(n.SCISSOR_TEST):Ue(n.SCISSOR_TEST)}function rt(D){D===void 0&&(D=n.TEXTURE0+X-1),K!==D&&(n.activeTexture(D),K=D)}function st(D,se,ne){ne===void 0&&(K===null?ne=n.TEXTURE0+X-1:ne=K);let be=z[ne];be===void 0&&(be={type:void 0,texture:void 0},z[ne]=be),(be.type!==D||be.texture!==se)&&(K!==ne&&(n.activeTexture(ne),K=ne),n.bindTexture(D,se||pe[D]),be.type=D,be.texture=se)}function B(){const D=z[K];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function te(){try{n.compressedTexImage2D(...arguments)}catch(D){Rt("WebGLState:",D)}}function oe(){try{n.compressedTexImage3D(...arguments)}catch(D){Rt("WebGLState:",D)}}function Se(){try{n.texSubImage2D(...arguments)}catch(D){Rt("WebGLState:",D)}}function re(){try{n.texSubImage3D(...arguments)}catch(D){Rt("WebGLState:",D)}}function Ye(){try{n.compressedTexSubImage2D(...arguments)}catch(D){Rt("WebGLState:",D)}}function Ae(){try{n.compressedTexSubImage3D(...arguments)}catch(D){Rt("WebGLState:",D)}}function qe(){try{n.texStorage2D(...arguments)}catch(D){Rt("WebGLState:",D)}}function C(){try{n.texStorage3D(...arguments)}catch(D){Rt("WebGLState:",D)}}function T(){try{n.texImage2D(...arguments)}catch(D){Rt("WebGLState:",D)}}function Z(){try{n.texImage3D(...arguments)}catch(D){Rt("WebGLState:",D)}}function he(D){return h[D]!==void 0?h[D]:n.getParameter(D)}function le(D,se){h[D]!==se&&(n.pixelStorei(D,se),h[D]=se)}function Me(D){Y.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Y.copy(D))}function Le(D){W.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),W.copy(D))}function ae(D,se){let ne=c.get(se);ne===void 0&&(ne=new WeakMap,c.set(se,ne));let be=ne.get(D);be===void 0&&(be=n.getUniformBlockIndex(se,D.name),n.uniformBlockBinding(se,be,be),ne.set(D,be))}function fe(D,se,ne){const Te=c.get(se).get(D);l[Te]!==ne&&(n.bindBufferBase(n.UNIFORM_BUFFER,Te,ne),l[Te]=ne)}function Re(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},K=null,z={},f={},l={},m=new WeakMap,g=[],M=null,v=!1,d=null,x=null,_=null,y=null,w=null,E=null,p=null,S=new Ge(0,0,0),R=0,b=!1,L=null,I=null,V=null,P=null,H=null,Y.set(0,0,n.canvas.width,n.canvas.height),W.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ye,disable:Ue,bindFramebuffer:et,drawBuffers:Be,useProgram:nt,setBlending:we,setMaterial:_e,setFlipSided:xe,setCullFace:Ie,setLineWidth:tt,setPolygonOffset:ze,setScissorTest:it,activeTexture:rt,bindTexture:st,unbindTexture:B,compressedTexImage2D:te,compressedTexImage3D:oe,texImage2D:T,texImage3D:Z,pixelStorei:le,getParameter:he,updateUBOMapping:ae,uniformBlockBinding:fe,texStorage2D:qe,texStorage3D:C,texSubImage2D:Se,texSubImage3D:re,compressedTexSubImage2D:Ye,compressedTexSubImage3D:Ae,scissor:Me,viewport:Le,reset:Re}}function Xb(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ve,u=new WeakMap,h=new Set;let f;const m=new WeakMap,g=new Set,M=new FinalizationRegistry(C=>g.delete(C));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(C,T){return v?new OffscreenCanvas(C,T):wu("canvas")}function x(C,T,Z){let he=1;const le=qe(C);if((le.width>Z||le.height>Z)&&(he=Z/Math.max(le.width,le.height)),he<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Me=Math.floor(he*le.width),Le=Math.floor(he*le.height);f===void 0&&(f=d(Me,Le));const ae=T?d(Me,Le):f;return ae.width=Me,ae.height=Le,ae.getContext("2d").drawImage(C,0,0,Me,Le),ct("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+Me+"x"+Le+")."),ae}else return"data"in C&&ct("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),C;return C}function _(C){return C.generateMipmaps}function y(C){n.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(C,T,Z,he,le,Me=!1){if(C!==null){if(n[C]!==void 0)return n[C];ct("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Le;he&&(Le=e.get("EXT_texture_norm16"),Le||ct("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ae=T;if(T===n.RED&&(Z===n.FLOAT&&(ae=n.R32F),Z===n.HALF_FLOAT&&(ae=n.R16F),Z===n.UNSIGNED_BYTE&&(ae=n.R8),Z===n.UNSIGNED_SHORT&&Le&&(ae=Le.R16_EXT),Z===n.SHORT&&Le&&(ae=Le.R16_SNORM_EXT)),T===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ae=n.R8UI),Z===n.UNSIGNED_SHORT&&(ae=n.R16UI),Z===n.UNSIGNED_INT&&(ae=n.R32UI),Z===n.BYTE&&(ae=n.R8I),Z===n.SHORT&&(ae=n.R16I),Z===n.INT&&(ae=n.R32I)),T===n.RG&&(Z===n.FLOAT&&(ae=n.RG32F),Z===n.HALF_FLOAT&&(ae=n.RG16F),Z===n.UNSIGNED_BYTE&&(ae=n.RG8),Z===n.UNSIGNED_SHORT&&Le&&(ae=Le.RG16_EXT),Z===n.SHORT&&Le&&(ae=Le.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ae=n.RG8UI),Z===n.UNSIGNED_SHORT&&(ae=n.RG16UI),Z===n.UNSIGNED_INT&&(ae=n.RG32UI),Z===n.BYTE&&(ae=n.RG8I),Z===n.SHORT&&(ae=n.RG16I),Z===n.INT&&(ae=n.RG32I)),T===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ae=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(ae=n.RGB16UI),Z===n.UNSIGNED_INT&&(ae=n.RGB32UI),Z===n.BYTE&&(ae=n.RGB8I),Z===n.SHORT&&(ae=n.RGB16I),Z===n.INT&&(ae=n.RGB32I)),T===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(ae=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(ae=n.RGBA16UI),Z===n.UNSIGNED_INT&&(ae=n.RGBA32UI),Z===n.BYTE&&(ae=n.RGBA8I),Z===n.SHORT&&(ae=n.RGBA16I),Z===n.INT&&(ae=n.RGBA32I)),T===n.RGB&&(Z===n.UNSIGNED_SHORT&&Le&&(ae=Le.RGB16_EXT),Z===n.SHORT&&Le&&(ae=Le.RGB16_SNORM_EXT),Z===n.UNSIGNED_INT_5_9_9_9_REV&&(ae=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(ae=n.R11F_G11F_B10F)),T===n.RGBA){const fe=Me?Su:St.getTransfer(le);Z===n.FLOAT&&(ae=n.RGBA32F),Z===n.HALF_FLOAT&&(ae=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(ae=fe===Pt?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT&&Le&&(ae=Le.RGBA16_EXT),Z===n.SHORT&&Le&&(ae=Le.RGBA16_SNORM_EXT),Z===n.UNSIGNED_SHORT_4_4_4_4&&(ae=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(ae=n.RGB5_A1)}return(ae===n.R16F||ae===n.R32F||ae===n.RG16F||ae===n.RG32F||ae===n.RGBA16F||ae===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function p(C,T){let Z;return C?T===null||T===sr||T===ko?Z=n.DEPTH24_STENCIL8:T===Gi?Z=n.DEPTH32F_STENCIL8:T===al&&(Z=n.DEPTH24_STENCIL8,ct("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===sr||T===ko?Z=n.DEPTH_COMPONENT24:T===Gi?Z=n.DEPTH_COMPONENT32F:T===al&&(Z=n.DEPTH_COMPONENT16),Z}function S(C,T){return _(C)===!0||C.isFramebufferTexture&&C.minFilter!==Sn&&C.minFilter!==Qn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function R(C){const T=new WeakRef(C);i.get(C).__ref=T,g.add(T),M.register(C,T,T)}function b(C){const T=i.get(C).__ref;T!==void 0&&(g.delete(T),M.unregister(T))}function L(C){V(C.target)}function I(C){P(C.target)}function V(C){C.removeEventListener("dispose",L),b(C),X(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&h.delete(C)}function P(C){C.removeEventListener("dispose",I),b(C),G(C)}function H(){for(const C of g){const T=C.deref();T!==void 0&&(T.isRenderTarget===!0?P(T):V(T))}g.clear(),h.clear()}function X(C){const T=i.get(C);if(T.__webglInit===void 0)return;const Z=C.source,he=m.get(Z);if(he){const le=he[T.__cacheKey];le.usedTimes--,le.usedTimes===0&&U(C),Object.keys(he).length===0&&m.delete(Z)}i.remove(C)}function U(C){const T=i.get(C);n.deleteTexture(T.__webglTexture);const Z=C.source,he=m.get(Z);delete he[T.__cacheKey],o.memory.textures--}function G(C){const T=i.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();const Z=C.depthTexture;if(Z&&Z.renderTarget===C&&V(Z),C.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(T.__webglFramebuffer[le]))for(let Me=0;Me<T.__webglFramebuffer[le].length;Me++)n.deleteFramebuffer(T.__webglFramebuffer[le][Me]);else n.deleteFramebuffer(T.__webglFramebuffer[le]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[le])}else{if(Array.isArray(T.__webglFramebuffer))for(let le=0;le<T.__webglFramebuffer.length;le++)n.deleteFramebuffer(T.__webglFramebuffer[le]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let le=0;le<T.__webglColorRenderbuffer.length;le++)T.__webglColorRenderbuffer[le]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[le]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const he=C.textures;for(let le=0,Me=he.length;le<Me;le++){const Le=i.get(he[le]);Le.__webglTexture&&(n.deleteTexture(Le.__webglTexture),o.memory.textures--),i.remove(he[le])}i.remove(C)}let O=0;function K(){O=0}function z(){return O}function $(C){O=C}function ue(){const C=O;return C>=r.maxTextures&&ct("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),O+=1,C}function Y(C){const T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function W(C,T){const Z=i.get(C);if(C.isVideoTexture&&Ye(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&Z.__version!==C.version){const he=C.image;if(he===null)ct("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)ct("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(Z,C,T);return}}else C.isExternalTexture&&(Z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+T)}function ce(C,T){const Z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Z.__version!==C.version){_e(Z,C,T);return}else C.isExternalTexture&&(Z.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+T)}function pe(C,T){const Z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Z.__version!==C.version){_e(Z,C,T);return}t.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+T)}function ye(C,T){const Z=i.get(C);if(C.version>0&&Z.__version!==C.version){xe(Z,C,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+T)}const Ue={[ol]:n.REPEAT,[Er]:n.CLAMP_TO_EDGE,[vd]:n.MIRRORED_REPEAT},et={[Sn]:n.NEAREST,[CS]:n.NEAREST_MIPMAP_NEAREST,[Xl]:n.NEAREST_MIPMAP_LINEAR,[Qn]:n.LINEAR,[Ah]:n.LINEAR_MIPMAP_NEAREST,[Qr]:n.LINEAR_MIPMAP_LINEAR},Be={[NS]:n.NEVER,[H_]:n.ALWAYS,[DS]:n.LESS,[k_]:n.LEQUAL,[US]:n.EQUAL,[B_]:n.GEQUAL,[zS]:n.GREATER,[FS]:n.NOTEQUAL};function nt(C,T){if(T.type===Gi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Qn||T.magFilter===Ah||T.magFilter===Xl||T.magFilter===Qr||T.minFilter===Qn||T.minFilter===Ah||T.minFilter===Xl||T.minFilter===Qr)&&ct("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,Ue[T.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Ue[T.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Ue[T.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,et[T.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,et[T.minFilter]),T.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Be[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Sn||T.minFilter!==Xl&&T.minFilter!==Qr||T.type===Gi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function je(C,T){let Z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",L),R(T));const he=T.source;let le=m.get(he);le===void 0&&(le={},m.set(he,le));const Me=Y(T);if(Me!==C.__cacheKey){le[Me]===void 0&&(le[Me]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),le[Me].usedTimes++;const Le=le[C.__cacheKey];Le!==void 0&&(le[C.__cacheKey].usedTimes--,Le.usedTimes===0&&U(T)),C.__cacheKey=Me,C.__webglTexture=le[Me].texture}return Z}function de(C,T,Z){return Math.floor(Math.floor(C/Z)/T)}function we(C,T,Z,he){const Me=C.updateRanges;if(Me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,Z,he,T.data);else{Me.sort((D,se)=>D.start-se.start);let Le=0;for(let D=1;D<Me.length;D++){const se=Me[Le],ne=Me[D],be=se.start+se.count,Te=de(ne.start,T.width,4),F=de(se.start,T.width,4);ne.start<=be+1&&Te===F&&de(ne.start+ne.count-1,T.width,4)===Te?se.count=Math.max(se.count,ne.start+ne.count-se.start):(++Le,Me[Le]=ne)}Me.length=Le+1;const ae=t.getParameter(n.UNPACK_ROW_LENGTH),fe=t.getParameter(n.UNPACK_SKIP_PIXELS),Re=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let D=0,se=Me.length;D<se;D++){const ne=Me[D],be=Math.floor(ne.start/4),Te=Math.ceil(ne.count/4),F=be%T.width,Q=Math.floor(be/T.width),ge=Te,J=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,F),t.pixelStorei(n.UNPACK_SKIP_ROWS,Q),t.texSubImage2D(n.TEXTURE_2D,0,F,Q,ge,J,Z,he,T.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ae),t.pixelStorei(n.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Re)}}function _e(C,T,Z){let he=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(he=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(he=n.TEXTURE_3D);const le=je(C,T),Me=T.source;t.bindTexture(he,C.__webglTexture,n.TEXTURE0+Z);const Le=i.get(Me);if(Me.version!==Le.__version||le===!0){if(t.activeTexture(n.TEXTURE0+Z),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const J=St.getPrimaries(St.workingColorSpace),Ee=T.colorSpace===Kr?null:St.getPrimaries(T.colorSpace),Xe=T.colorSpace===Kr||J===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let fe=x(T.image,!1,r.maxTextureSize);fe=Ae(T,fe);const Re=s.convert(T.format,T.colorSpace),D=s.convert(T.type);let se=E(T.internalFormat,Re,D,T.normalized,T.colorSpace,T.isVideoTexture);nt(he,T);let ne;const be=T.mipmaps,Te=T.isVideoTexture!==!0,F=Le.__version===void 0||le===!0,Q=Me.dataReady,ge=S(T,fe);if(T.isDepthTexture)se=p(T.format===jr,T.type),F&&(Te?t.texStorage2D(n.TEXTURE_2D,1,se,fe.width,fe.height):t.texImage2D(n.TEXTURE_2D,0,se,fe.width,fe.height,0,Re,D,null));else if(T.isDataTexture)if(be.length>0){Te&&F&&t.texStorage2D(n.TEXTURE_2D,ge,se,be[0].width,be[0].height);for(let J=0,Ee=be.length;J<Ee;J++)ne=be[J],Te?Q&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,ne.width,ne.height,Re,D,ne.data):t.texImage2D(n.TEXTURE_2D,J,se,ne.width,ne.height,0,Re,D,ne.data);T.generateMipmaps=!1}else Te?(F&&t.texStorage2D(n.TEXTURE_2D,ge,se,fe.width,fe.height),Q&&we(T,fe,Re,D)):t.texImage2D(n.TEXTURE_2D,0,se,fe.width,fe.height,0,Re,D,fe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Te&&F&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,se,be[0].width,be[0].height,fe.depth);for(let J=0,Ee=be.length;J<Ee;J++)if(ne=be[J],T.format!==tr)if(Re!==null)if(Te){if(Q)if(T.layerUpdates.size>0){const Xe=Rg(ne.width,ne.height,T.format,T.type);for(const Ce of T.layerUpdates){const ft=ne.data.subarray(Ce*Xe/ne.data.BYTES_PER_ELEMENT,(Ce+1)*Xe/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,Ce,ne.width,ne.height,1,Re,ft)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,ne.width,ne.height,fe.depth,Re,ne.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,se,ne.width,ne.height,fe.depth,0,ne.data,0,0);else ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?Q&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,ne.width,ne.height,fe.depth,Re,D,ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,J,se,ne.width,ne.height,fe.depth,0,Re,D,ne.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Te&&F&&t.texStorage2D(n.TEXTURE_2D,ge,se,be[0].width,be[0].height);for(let J=0,Ee=be.length;J<Ee;J++)ne=be[J],T.format!==tr?Re!==null?Te?Q&&t.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,ne.width,ne.height,Re,ne.data):t.compressedTexImage2D(n.TEXTURE_2D,J,se,ne.width,ne.height,0,ne.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?Q&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,ne.width,ne.height,Re,D,ne.data):t.texImage2D(n.TEXTURE_2D,J,se,ne.width,ne.height,0,Re,D,ne.data)}else if(T.isDataArrayTexture)if(Te){if(F&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,se,fe.width,fe.height,fe.depth),Q)if(T.layerUpdates.size>0){const J=Rg(fe.width,fe.height,T.format,T.type);for(const Ee of T.layerUpdates){const Xe=fe.data.subarray(Ee*J/fe.data.BYTES_PER_ELEMENT,(Ee+1)*J/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ee,fe.width,fe.height,1,Re,D,Xe)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Re,D,fe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,se,fe.width,fe.height,fe.depth,0,Re,D,fe.data);else if(T.isData3DTexture)Te?(F&&t.texStorage3D(n.TEXTURE_3D,ge,se,fe.width,fe.height,fe.depth),Q&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Re,D,fe.data)):t.texImage3D(n.TEXTURE_3D,0,se,fe.width,fe.height,fe.depth,0,Re,D,fe.data);else if(T.isFramebufferTexture){if(F)if(Te)t.texStorage2D(n.TEXTURE_2D,ge,se,fe.width,fe.height);else{let J=fe.width,Ee=fe.height;for(let Xe=0;Xe<ge;Xe++)t.texImage2D(n.TEXTURE_2D,Xe,se,J,Ee,0,Re,D,null),J>>=1,Ee>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){const J=n.canvas;if(J.hasAttribute("layoutsubtree")||J.setAttribute("layoutsubtree","true"),fe.parentNode!==J){J.appendChild(fe),h.add(T),J.onpaint=Ee=>{const Xe=Ee.changedElements;for(const Ce of h)Xe.includes(Ce.image)&&(Ce.needsUpdate=!0)},J.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,fe);else{const Xe=n.RGBA,Ce=n.RGBA,ft=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Xe,Ce,ft,fe)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(be.length>0){if(Te&&F){const J=qe(be[0]);t.texStorage2D(n.TEXTURE_2D,ge,se,J.width,J.height)}for(let J=0,Ee=be.length;J<Ee;J++)ne=be[J],Te?Q&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,Re,D,ne):t.texImage2D(n.TEXTURE_2D,J,se,Re,D,ne);T.generateMipmaps=!1}else if(Te){if(F){const J=qe(fe);t.texStorage2D(n.TEXTURE_2D,ge,se,J.width,J.height)}Q&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Re,D,fe)}else t.texImage2D(n.TEXTURE_2D,0,se,Re,D,fe);_(T)&&T.mipmapsAutoUpdate===!0&&y(he),Le.__version=Me.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function xe(C,T,Z){if(T.image.length!==6)return;const he=je(C,T),le=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+Z);const Me=i.get(le);if(le.version!==Me.__version||he===!0){t.activeTexture(n.TEXTURE0+Z);const Le=St.getPrimaries(St.workingColorSpace),ae=T.colorSpace===Kr?null:St.getPrimaries(T.colorSpace),fe=T.colorSpace===Kr||Le===ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);const Re=T.isCompressedTexture||T.image[0].isCompressedTexture,D=T.image[0]&&T.image[0].isDataTexture,se=[];for(let Ce=0;Ce<6;Ce++)!Re&&!D?se[Ce]=x(T.image[Ce],!0,r.maxCubemapSize):se[Ce]=D?T.image[Ce].image:T.image[Ce],se[Ce]=Ae(T,se[Ce]);const ne=se[0],be=s.convert(T.format,T.colorSpace),Te=s.convert(T.type);let F=E(T.internalFormat,be,Te,T.normalized,T.colorSpace);const Q=T.isVideoTexture!==!0,ge=Me.__version===void 0||he===!0,J=le.dataReady;let Ee=S(T,ne);nt(n.TEXTURE_CUBE_MAP,T);let Xe;if(T.isDepthTexture){if(F=p(T.format===jr,T.type),ge)if(Q)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,F,ne.width,ne.height);else for(let Ce=0;Ce<6;Ce++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,F,ne.width,ne.height,0,be,Te,null)}else if(Re){Q&&ge&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,F,ne.width,ne.height);for(let Ce=0;Ce<6;Ce++){Xe=se[Ce].mipmaps;for(let ft=0;ft<Xe.length;ft++){const ot=Xe[ft];T.format!==tr?be!==null?Q?J&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ft,0,0,ot.width,ot.height,be,ot.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ft,F,ot.width,ot.height,0,ot.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Q?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ft,0,0,ot.width,ot.height,be,Te,ot.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ft,F,ot.width,ot.height,0,be,Te,ot.data)}}}else{if(Xe=T.mipmaps,Q&&ge){Xe.length>0&&Ee++;const Ce=qe(se[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,F,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(D){Q?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,se[Ce].width,se[Ce].height,be,Te,se[Ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,F,se[Ce].width,se[Ce].height,0,be,Te,se[Ce].data);for(let ft=0;ft<Xe.length;ft++){const At=Xe[ft].image[Ce].image;Q?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ft+1,0,0,At.width,At.height,be,Te,At.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ft+1,F,At.width,At.height,0,be,Te,At.data)}}else{Q?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,be,Te,se[Ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,F,be,Te,se[Ce]);for(let ft=0;ft<Xe.length;ft++){const ot=Xe[ft];Q?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ft+1,0,0,be,Te,ot.image[Ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,ft+1,F,be,Te,ot.image[Ce])}}}_(T)&&T.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),Me.__version=le.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Ie(C,T,Z,he,le,Me){const Le=s.convert(Z.format,Z.colorSpace),ae=s.convert(Z.type),fe=E(Z.internalFormat,Le,ae,Z.normalized,Z.colorSpace),Re=i.get(T),D=i.get(Z);if(D.__renderTarget=T,!Re.__hasExternalTextures){const se=Math.max(1,T.width>>Me),ne=Math.max(1,T.height>>Me);le===n.TEXTURE_3D||le===n.TEXTURE_2D_ARRAY?t.texImage3D(le,Me,fe,se,ne,T.depth,0,Le,ae,null):t.texImage2D(le,Me,fe,se,ne,0,Le,ae,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),re(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,le,D.__webglTexture,0,Se(T)):(le===n.TEXTURE_2D||le>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,he,le,D.__webglTexture,Me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function tt(C,T,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,C),T.depthBuffer){const he=T.depthTexture,le=he&&he.isDepthTexture?he.type:null,Me=p(T.stencilBuffer,le),Le=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;re(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(T),Me,T.width,T.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(T),Me,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Me,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Le,n.RENDERBUFFER,C)}else{const he=T.textures;for(let le=0;le<he.length;le++){const Me=he[le],Le=s.convert(Me.format,Me.colorSpace),ae=s.convert(Me.type),fe=E(Me.internalFormat,Le,ae,Me.normalized,Me.colorSpace);re(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(T),fe,T.width,T.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(T),fe,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,fe,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ze(C,T,Z){const he=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const le=i.get(T.depthTexture);le.__renderTarget=T;const Me=he?T.depthTexture.image[0]:T.depthTexture.image;(!le.__webglTexture||Me.width!==T.width||Me.height!==T.height)&&(Me.width=T.width,Me.height=T.height,T.depthTexture.needsUpdate=!0),he?ye(T.depthTexture,0):W(T.depthTexture,0);const Le=le.__webglTexture,ae=Se(T),fe=he?n.TEXTURE_CUBE_MAP_POSITIVE_X+Z:n.TEXTURE_2D,Re=T.depthTexture.format===jr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===us)re(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Re,fe,Le,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,Re,fe,Le,0);else if(T.depthTexture.format===jr)re(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Re,fe,Le,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,Re,fe,Le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function it(C){const T=i.get(C),Z=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){const he=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),he){const le=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,he.removeEventListener("dispose",le)};he.addEventListener("dispose",le),T.__depthDisposeCallback=le}T.__boundDepthTexture=he}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(Z)for(let he=0;he<6;he++)ze(T.__webglFramebuffer[he],C,he);else C.texture.mipmaps.length>0?ze(T.__webglFramebuffer[0],C,0):ze(T.__webglFramebuffer,C,0);else if(Z){T.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[he]),T.__webglDepthbuffer[he]===void 0)T.__webglDepthbuffer[he]=n.createRenderbuffer(),tt(T.__webglDepthbuffer[he],C,!1);else{const le=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=T.__webglDepthbuffer[he];n.bindRenderbuffer(n.RENDERBUFFER,Me),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,Me)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),tt(T.__webglDepthbuffer,C,!1);else{const le=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Me),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,Me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function rt(C,T,Z){const he=i.get(C);T!==void 0&&Ie(he.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&it(C)}function st(C){const T=C.texture,Z=i.get(C),he=i.get(T);C.addEventListener("dispose",I),R(C);const le=C.textures,Me=C.isWebGLCubeRenderTarget===!0,Le=le.length>1;if(Le||(he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture()),he.__version=T.version,o.memory.textures++),Me){Z.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(T.mipmaps.length>0){Z.__webglFramebuffer[ae]=[];for(let fe=0;fe<T.mipmaps.length;fe++)Z.__webglFramebuffer[ae][fe]=n.createFramebuffer()}else Z.__webglFramebuffer[ae]=n.createFramebuffer()}else{if(T.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ae=0;ae<T.mipmaps.length;ae++)Z.__webglFramebuffer[ae]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(Le)for(let ae=0,fe=le.length;ae<fe;ae++){const Re=i.get(le[ae]);Re.__webglTexture===void 0&&(Re.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&re(C)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ae=0;ae<le.length;ae++){const fe=le[ae];Z.__webglColorRenderbuffer[ae]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[ae]);const Re=s.convert(fe.format,fe.colorSpace),D=s.convert(fe.type),se=E(fe.internalFormat,Re,D,fe.normalized,fe.colorSpace,C.isXRRenderTarget===!0),ne=Se(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,se,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,Z.__webglColorRenderbuffer[ae])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),tt(Z.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Me){t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),nt(n.TEXTURE_CUBE_MAP,T);for(let ae=0;ae<6;ae++)if(T.mipmaps.length>0)for(let fe=0;fe<T.mipmaps.length;fe++)Ie(Z.__webglFramebuffer[ae][fe],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,fe);else Ie(Z.__webglFramebuffer[ae],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);_(T)?y(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Le){for(let ae=0,fe=le.length;ae<fe;ae++){const Re=le[ae],D=i.get(Re);let se=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(se=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,D.__webglTexture),nt(se,Re),Ie(Z.__webglFramebuffer,C,Re,n.COLOR_ATTACHMENT0+ae,se,0),_(Re)&&y(se)}t.unbindTexture()}else{let ae=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ae=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ae,he.__webglTexture),nt(ae,T),T.mipmaps.length>0)for(let fe=0;fe<T.mipmaps.length;fe++)Ie(Z.__webglFramebuffer[fe],C,T,n.COLOR_ATTACHMENT0,ae,fe);else Ie(Z.__webglFramebuffer,C,T,n.COLOR_ATTACHMENT0,ae,0);_(T)?y(ae):T.mipmaps.length>0&&n.texParameteri(ae,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&it(C)}function B(C){const T=C.textures;for(let Z=0,he=T.length;Z<he;Z++){const le=T[Z];if(_(le)&&le.mipmapsAutoUpdate===!0){const Me=w(C),Le=i.get(le).__webglTexture;t.bindTexture(Me,Le),y(Me),t.unbindTexture()}}}const te=[];function oe(C){if(C.samples>0){if(re(C)===!1){const T=C.textures,Z=C.width,he=C.height;let le=n.COLOR_BUFFER_BIT;const Me=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Le=i.get(C),ae=T.length>1;if(ae)for(let Re=0;Re<T.length;Re++)t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Re=0;Re<T.length;Re++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(le|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(le|=n.STENCIL_BUFFER_BIT)),ae){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Le.__webglColorRenderbuffer[Re]);const D=i.get(T[Re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,D,0)}n.blitFramebuffer(0,0,Z,he,0,0,Z,he,le,n.NEAREST),l===!0&&(te.length=0,te.push(n.COLOR_ATTACHMENT0+Re),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&te.push(Me),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,te))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ae)for(let Re=0;Re<T.length;Re++){t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.RENDERBUFFER,Le.__webglColorRenderbuffer[Re]);const D=i.get(T[Re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Re,n.TEXTURE_2D,D,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const T=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Se(C){return Math.min(r.maxSamples,C.samples)}function re(C){const T=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ye(C){const T=o.render.frame;u.get(C)!==T&&(u.set(C,T),C.update())}function Ae(C,T){const Z=C.colorSpace,he=C.format,le=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Z!==yu&&Z!==Kr&&(St.getTransfer(Z)===Pt?(he!==tr||le!==ui)&&ct("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Rt("WebGLTextures: Unsupported texture color space:",Z)),T}function qe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=ue,this.resetTextureUnits=K,this.getTextureUnits=z,this.setTextureUnits=$,this.setTexture2D=W,this.setTexture2DArray=ce,this.setTexture3D=pe,this.setTextureCube=ye,this.rebindTextures=rt,this.setupRenderTarget=st,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=re,this.dispose=H}function Yb(n,e){function t(i,r=Kr){let s;const o=St.getTransfer(r);if(i===ui)return n.UNSIGNED_BYTE;if(i===rm)return n.UNSIGNED_SHORT_4_4_4_4;if(i===sm)return n.UNSIGNED_SHORT_5_5_5_1;if(i===D_)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===U_)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===I_)return n.BYTE;if(i===N_)return n.SHORT;if(i===al)return n.UNSIGNED_SHORT;if(i===im)return n.INT;if(i===sr)return n.UNSIGNED_INT;if(i===Gi)return n.FLOAT;if(i===zn)return n.HALF_FLOAT;if(i===z_)return n.ALPHA;if(i===F_)return n.RGB;if(i===tr)return n.RGBA;if(i===us)return n.DEPTH_COMPONENT;if(i===jr)return n.DEPTH_STENCIL;if(i===om)return n.RED;if(i===am)return n.RED_INTEGER;if(i===ks)return n.RG;if(i===lm)return n.RG_INTEGER;if(i===cm)return n.RGBA_INTEGER;if(i===Hc||i===Gc||i===Vc||i===Wc)if(o===Pt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Hc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Gc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Vc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Wc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Hc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Gc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Vc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Wc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xd||i===_d||i===Md||i===yd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===xd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_d)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Md)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===yd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Sd||i===wd||i===Ed||i===Td||i===Ad||i===_u||i===bd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Sd||i===wd)return o===Pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ed)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Td)return s.COMPRESSED_R11_EAC;if(i===Ad)return s.COMPRESSED_SIGNED_R11_EAC;if(i===_u)return s.COMPRESSED_RG11_EAC;if(i===bd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Rd||i===Cd||i===Pd||i===Ld||i===Id||i===Nd||i===Dd||i===Ud||i===zd||i===Fd||i===Od||i===kd||i===Bd||i===Hd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Rd)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Cd)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pd)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ld)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Id)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Nd)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Dd)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ud)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===zd)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fd)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Od)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===kd)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bd)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hd)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Gd||i===Vd||i===Wd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Gd)return o===Pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xd||i===Yd||i===Mu||i===qd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Xd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Yd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Mu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ko?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const qb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$b=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Kb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Q_(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new wn({vertexShader:qb,fragmentShader:$b,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Nt(new bi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Zb extends Ys{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,m=null,g=null;const M=typeof XRWebGLBinding<"u",v=new Kb,d={},x=t.getContextAttributes();let _=null,y=null;const w=[],E=[],p=new ve;let S=null,R=null;const b=new Zn;b.viewport=new Xt;const L=new Zn;L.viewport=new Xt;const I=[b,L],V=new oE;let P=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let W=w[Y];return W===void 0&&(W=new Uh,w[Y]=W),W.getTargetRaySpace()},this.getControllerGrip=function(Y){let W=w[Y];return W===void 0&&(W=new Uh,w[Y]=W),W.getGripSpace()},this.getHand=function(Y){let W=w[Y];return W===void 0&&(W=new Uh,w[Y]=W),W.getHandSpace()};function X(Y){const W=E.indexOf(Y.inputSource);if(W===-1)return;const ce=w[W];ce!==void 0&&(ce.update(Y.inputSource,Y.frame,c||o),ce.dispatchEvent({type:Y.type,data:Y.inputSource}))}function U(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",G);for(let Y=0;Y<w.length;Y++){const W=E[Y];W!==null&&(E[Y]=null,w[Y].disconnect(W))}P=null,H=null,v.reset();for(const Y in d)delete d[Y];if(e.setRenderTarget(_),m=null,f=null,h=null,r=null,y=null,ue.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(p.width,p.height,!1),R!==null){const Y=R.camera;Y.fov=R.fov,Y.zoom=R.zoom,Y.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&ct("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&ct("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h===null&&M&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",U),r.addEventListener("inputsourceschange",G),x.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(p),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,pe=null,ye=null;x.depth&&(ye=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=x.stencil?jr:us,pe=x.stencil?ko:sr);const Ue={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(Ue),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Fn(f.textureWidth,f.textureHeight,{format:tr,type:ui,depthTexture:new Ho(f.textureWidth,f.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const ce={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,ce),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new Fn(m.framebufferWidth,m.framebufferHeight,{format:tr,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ue.setContext(r),ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function G(Y){for(let W=0;W<Y.removed.length;W++){const ce=Y.removed[W],pe=E.indexOf(ce);pe>=0&&(E[pe]=null,w[pe].disconnect(ce))}for(let W=0;W<Y.added.length;W++){const ce=Y.added[W];let pe=E.indexOf(ce);if(pe===-1){for(let Ue=0;Ue<w.length;Ue++)if(Ue>=E.length){E.push(ce),pe=Ue;break}else if(E[Ue]===null){E[Ue]=ce,pe=Ue;break}if(pe===-1)break}const ye=w[pe];ye&&ye.connect(ce)}}function O(Y,W){W===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(W.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let W=Y.near,ce=Y.far;v.texture!==null&&(v.depthNear>0&&(W=v.depthNear),v.depthFar>0&&(ce=v.depthFar)),V.near=L.near=b.near=W,V.far=L.far=b.far=ce,(P!==V.near||H!==V.far)&&(r.updateRenderState({depthNear:V.near,depthFar:V.far}),P=V.near,H=V.far),V.layers.mask=Y.layers.mask|6,b.layers.mask=V.layers.mask&-5,L.layers.mask=V.layers.mask&-3;const pe=Y.parent,ye=V.cameras;O(V,pe);for(let Ue=0;Ue<ye.length;Ue++)O(ye[Ue],pe);V.projectionMatrix.copy(b.projectionMatrix),V.projectionMatrixInverse.copy(b.projectionMatrixInverse),R===null&&Y.isPerspectiveCamera&&(R={camera:Y,fov:Y.fov,zoom:Y.zoom}),K(Y,V,pe)};function K(Y,W,ce){ce===null?Y.matrix.copy(W.matrixWorld):(Y.matrix.copy(ce.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(W.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(W.projectionMatrix),Y.projectionMatrixInverse.copy(W.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Eu*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(V)},this.getCameraTexture=function(Y){return d[Y]};let z=null;function $(Y,W){if(u=W.getViewerPose(c||o),g=W,u!==null){const ce=u.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let pe=!1;ce.length!==V.cameras.length&&(V.cameras.length=0,pe=!0);for(let Be=0;Be<ce.length;Be++){const nt=ce[Be];let je=null;if(m!==null)je=m.getViewport(nt);else{const we=h.getViewSubImage(f,nt);je=we.viewport,Be===0&&(e.setRenderTargetTextures(y,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(y))}let de=I[Be];de===void 0&&(de=new Zn,de.layers.enable(Be),de.viewport=new Xt,I[Be]=de),de.matrix.fromArray(nt.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(nt.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(je.x,je.y,je.width,je.height),Be===0&&(V.matrix.copy(de.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),pe===!0&&V.cameras.push(de)}const ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){h=i.getBinding();const Be=h.getDepthInformation(ce[0]);Be&&Be.isValid&&Be.texture&&v.init(Be,r.renderState)}if(ye&&ye.includes("camera-access")&&M){e.state.unbindTexture(),h=i.getBinding();for(let Be=0;Be<ce.length;Be++){const nt=ce[Be].camera;if(nt){let je=d[nt];je||(je=new Q_,d[nt]=je);const de=h.getCameraImage(nt);je.sourceTexture=de}}}}for(let ce=0;ce<w.length;ce++){const pe=E[ce],ye=w[ce];pe!==null&&ye!==void 0&&ye.update(pe,W,c||o)}z&&z(Y,W),W.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:W}),g=null}const ue=new fM;ue.setAnimationLoop($),this.setAnimationLoop=function(Y){z=Y},this.dispose=function(){}}}const Jb=new vt,SM=new ut;SM.set(-1,0,0,0,1,0,0,0,1);function Qb(n,e){function t(v,d){v.matrixAutoUpdate===!0&&v.updateMatrix(),d.value.copy(v.matrix)}function i(v,d){d.color.getRGB(v.fogColor.value,lM(n)),d.isFog?(v.fogNear.value=d.near,v.fogFar.value=d.far):d.isFogExp2&&(v.fogDensity.value=d.density)}function r(v,d,x,_,y){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(v,d):d.isMeshLambertMaterial?(s(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(v,d),h(v,d)):d.isMeshPhongMaterial?(s(v,d),u(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(v,d),f(v,d),d.isMeshPhysicalMaterial&&m(v,d,y)):d.isMeshMatcapMaterial?(s(v,d),g(v,d)):d.isMeshDepthMaterial?s(v,d):d.isMeshDistanceMaterial?(s(v,d),M(v,d)):d.isMeshNormalMaterial?s(v,d):d.isLineBasicMaterial?(o(v,d),d.isLineDashedMaterial&&a(v,d)):d.isPointsMaterial?l(v,d,x,_):d.isSpriteMaterial?c(v,d):d.isShadowMaterial?(v.color.value.copy(d.color),v.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(v,d){v.opacity.value=d.opacity,d.color&&v.diffuse.value.copy(d.color),d.emissive&&v.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.bumpMap&&(v.bumpMap.value=d.bumpMap,t(d.bumpMap,v.bumpMapTransform),v.bumpScale.value=d.bumpScale,d.side===Xn&&(v.bumpScale.value*=-1)),d.normalMap&&(v.normalMap.value=d.normalMap,t(d.normalMap,v.normalMapTransform),v.normalScale.value.copy(d.normalScale),d.side===Xn&&v.normalScale.value.negate()),d.displacementMap&&(v.displacementMap.value=d.displacementMap,t(d.displacementMap,v.displacementMapTransform),v.displacementScale.value=d.displacementScale,v.displacementBias.value=d.displacementBias),d.emissiveMap&&(v.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,v.emissiveMapTransform)),d.specularMap&&(v.specularMap.value=d.specularMap,t(d.specularMap,v.specularMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest);const x=e.get(d),_=x.envMap,y=x.envMapRotation;_&&(v.envMap.value=_,v.envMapRotation.value.setFromMatrix4(Jb.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(SM),v.reflectivity.value=d.reflectivity,v.ior.value=d.ior,v.refractionRatio.value=d.refractionRatio),d.lightMap&&(v.lightMap.value=d.lightMap,v.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,v.lightMapTransform)),d.aoMap&&(v.aoMap.value=d.aoMap,v.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,v.aoMapTransform))}function o(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform))}function a(v,d){v.dashSize.value=d.dashSize,v.totalSize.value=d.dashSize+d.gapSize,v.scale.value=d.scale}function l(v,d,x,_){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.size.value=d.size*x,v.scale.value=_*.5,d.map&&(v.map.value=d.map,t(d.map,v.uvTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function c(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.rotation.value=d.rotation,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function u(v,d){v.specular.value.copy(d.specular),v.shininess.value=Math.max(d.shininess,1e-4)}function h(v,d){d.gradientMap&&(v.gradientMap.value=d.gradientMap)}function f(v,d){v.metalness.value=d.metalness,d.metalnessMap&&(v.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,v.metalnessMapTransform)),v.roughness.value=d.roughness,d.roughnessMap&&(v.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,v.roughnessMapTransform)),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)}function m(v,d,x){v.ior.value=d.ior,d.diffuseRoughness>0&&(v.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),d.sheen>0&&(v.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),v.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(v.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,v.sheenColorMapTransform)),d.sheenRoughnessMap&&(v.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,v.sheenRoughnessMapTransform))),d.clearcoat>0&&(v.clearcoat.value=d.clearcoat,v.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(v.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,v.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(v.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Xn&&v.clearcoatNormalScale.value.negate())),d.dispersion>0&&(v.dispersion.value=d.dispersion),d.retroreflectivity>0&&(v.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(v.iridescence.value=d.iridescence,v.iridescenceIOR.value=d.iridescenceIOR,v.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(v.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,v.iridescenceMapTransform)),d.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),d.transmission>0&&(v.transmission.value=d.transmission,v.transmissionSamplerMap.value=x.texture,v.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(v.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,v.transmissionMapTransform)),v.thickness.value=d.thickness,d.thicknessMap&&(v.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=d.attenuationDistance,v.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(v.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(v.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=d.specularIntensity,v.specularColor.value.copy(d.specularColor),d.specularColorMap&&(v.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,v.specularColorMapTransform)),d.specularIntensityMap&&(v.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,d){d.matcap&&(v.matcap.value=d.matcap)}function M(v,d){const x=e.get(d).light;v.referencePosition.value.setFromMatrixPosition(x.matrixWorld),v.nearDistance.value=x.shadow.camera.near,v.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function jb(n,e,t,i){let r={},s={};function o(x,_){const y=_.program;i.uniformBlockBinding(x,y,r[x.id])}function a(x,_){let y=r[x.id];y===void 0&&(g(x),y=l(x),r[x.id]=y,x.addEventListener("dispose",v));const w=_.program;i.updateUBOMapping(x,w);const E=e.render.frame;s[x.id]!==E&&(c(x),s[x.id]=E)}function l(x){const _=n.createBuffer(),y=x.__size,w=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,y,w),n.bindBuffer(n.UNIFORM_BUFFER,null),_}function c(x){const _=r[x.id],y=x.uniforms,w=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let E=0,p=y.length;E<p;E++){const S=y[E];if(Array.isArray(S))for(let R=0,b=S.length;R<b;R++)u(S[R],E,R,w);else u(S,E,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(x,_,y,w){if(f(x,_,y,w)===!0){const E=x.__offset,p=x.value;if(Array.isArray(p)){let S=0;for(let R=0;R<p.length;R++){const b=p[R],L=M(b,!0);h(b,x.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else h(p,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,x.__data)}}function h(x,_,y){typeof x=="number"||typeof x=="boolean"?_[y]=x:x.isMatrix3?(_[y]=x.elements[0],_[y+1]=x.elements[1],_[y+2]=x.elements[2],_[y+3]=0,_[y+4]=x.elements[3],_[y+5]=x.elements[4],_[y+6]=x.elements[5],_[y+7]=0,_[y+8]=x.elements[6],_[y+9]=x.elements[7],_[y+10]=x.elements[8],_[y+11]=0):ArrayBuffer.isView(x)?_.set(x.subarray(0,_.length-y),y):x.toArray(_,y)}function f(x,_,y,w){const E=x.value,p=_+"_"+y;if(Array.isArray(E)){w[p]===void 0&&(w[p]=[]);const S=w[p];let R=!1;for(let b=0;b<E.length;b++)m(E[b],S,b)===!0&&(R=!0);return R}return m(E,w,p)}function m(x,_,y){if(_[y]===void 0)return typeof x=="number"||typeof x=="boolean"?_[y]=x:ArrayBuffer.isView(x)?_[y]=x.slice():_[y]=x.clone(),!0;{const w=_[y];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return _[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function g(x){const _=x.uniforms;let y=0;const w=16;for(let p=0,S=_.length;p<S;p++){const R=Array.isArray(_[p])?_[p]:[_[p]];for(let b=0,L=R.length;b<L;b++){const I=R[b],V=Array.isArray(I.value)?I.value:[I.value],P=Array.isArray(_[p])||Array.isArray(I.value);let H=y;for(let U=0,G=V.length;U<G;U++){const O=V[U],K=M(O,P),z=y%w,$=z%K.boundary,ue=z+$;y+=$,ue!==0&&w-ue<K.storage&&(y+=w-ue),U===0&&(H=y),y+=K.storage}const X=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new X((y-H)/Float32Array.BYTES_PER_ELEMENT),I.__offset=H}}const E=y%w;return E>0&&(y+=w-E),x.__size=y,x.__cache={},this}function M(x,_){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?ct("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):ct("WebGLRenderer: Unsupported uniform value type.",x),_===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function v(x){const _=x.target;_.removeEventListener("dispose",v),n.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function d(){for(const x in r)n.deleteBuffer(r[x]);r={},s={}}return{bind:o,update:a,dispose:d}}const e3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ki=null;function t3(){return Ki===null&&(Ki=new K_(e3,16,16,ks,zn),Ki.name="DFG_LUT",Ki.minFilter=Qn,Ki.magFilter=Qn,Ki.wrapS=Er,Ki.wrapT=Er,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}class n3{constructor(e={}){const{canvas:t=BS(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:m=ui}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;const M=m,v=new Set([cm,lm,am]),d=new Set([ui,sr,al,ko,rm,sm]),x=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let w=null,E=null;const p=[],S=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Rr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let L=!1,I=null,V=null,P=null,H=null;this._outputColorSpace=ci;let X=0,U=0,G=null,O=-1,K=null;const z=new Xt,$=new Xt;let ue=null;const Y=new Ge(0);let W=0,ce=t.width,pe=t.height,ye=1,Ue=null,et=null;const Be=new Xt(0,0,ce,pe),nt=new Xt(0,0,ce,pe);let je=!1;const de=new cl,we=new pm;let _e=!1,xe=!1;const Ie=new vt,tt=new N,ze=new Xt,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rt=!1;function st(){return G===null?ye:1}let B=i;function te(A,k){return t.getContext(A,k)}let oe,Se,re,Ye,Ae,qe,C,T,Z,he,le,Me,Le,ae,fe,Re,D,se,ne,be,Te,F,Q;try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Zp}`),t.addEventListener("webglcontextlost",Ee,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),B===null){const k="webgl2";if(B=te(k,A),B===null)throw te(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ge()}catch(A){throw t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),Rt("WebGLRenderer: "+A.message),A}function ge(){oe=new sA(B),oe.init(),Te=new Yb(B,oe),Se=new $2(B,oe,e,Te),re=new Wb(B,oe),Se.reversedDepthBuffer&&f&&re.buffers.depth.setReversed(!0),V=B.createFramebuffer(),P=B.createFramebuffer(),H=B.createFramebuffer(),Ye=new lA(B),Ae=new Pb,qe=new Xb(B,oe,re,Ae,Se,Te,Ye),C=new rA(b),T=new uE(B),F=new Y2(B,T),Z=new oA(B,T,Ye,F),he=new uA(B,Z,T,F,Ye),se=new cA(B,Se,qe),fe=new K2(Ae),le=new Cb(b,C,oe,Se,F,fe),Me=new Qb(b,Ae),Le=new Ib,ae=new Ob(oe),D=new X2(b,C,re,he,g,l),Re=new Vb(b,he,Se),Q=new jb(B,Ye,Se,re),ne=new q2(B,oe,Ye),be=new aA(B,oe,Ye),Ye.programs=le.programs,b.capabilities=Se,b.extensions=oe,b.properties=Ae,b.renderLists=Le,b.shadowMap=Re,b.state=re,b.info=Ye}M!==ui&&(R=new fA(M,t.width,t.height,a,r,s));const J=new Zb(b,B);this.xr=J,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const A=oe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=oe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(A){A!==void 0&&(ye=A,this.setSize(ce,pe,!1))},this.getSize=function(A){return A.set(ce,pe)},this.setSize=function(A,k,ie=!0){if(J.isPresenting){ct("WebGLRenderer: Can't change size while VR device is presenting.");return}ce=A,pe=k,t.width=Math.floor(A*ye),t.height=Math.floor(k*ye),ie===!0&&(t.style.width=A+"px",t.style.height=k+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(ce*ye,pe*ye).floor()},this.setDrawingBufferSize=function(A,k,ie){ce=A,pe=k,ye=ie,t.width=Math.floor(A*ie),t.height=Math.floor(k*ie),this.setViewport(0,0,A,k)},this.setEffects=function(A){if(M===ui){Rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let k=0;k<A.length;k++)if(A[k].isOutputPass===!0){ct("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(z)},this.getViewport=function(A){return A.copy(Be)},this.setViewport=function(A,k,ie,ee){A.isVector4?Be.set(A.x,A.y,A.z,A.w):Be.set(A,k,ie,ee),re.viewport(z.copy(Be).multiplyScalar(st()).round())},this.getScissor=function(A){return A.copy(nt)},this.setScissor=function(A,k,ie,ee){A.isVector4?nt.set(A.x,A.y,A.z,A.w):nt.set(A,k,ie,ee),re.scissor($.copy(nt).multiplyScalar(st()).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(A){re.setScissorTest(je=A)},this.setOpaqueSort=function(A){Ue=A},this.setTransparentSort=function(A){et=A},this.getClearColor=function(A){return A.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(A=!0,k=!0,ie=!0){let ee=0;if(A){let j=!1;if(G!==null){const De=G.texture.format;j=v.has(De)}if(j){const De=G.texture.type,We=d.has(De),Ne=D.getClearColor(),Fe=D.getClearAlpha(),Ze=Ne.r,ht=Ne.g,Mt=Ne.b;We?(x[0]=Ze,x[1]=ht,x[2]=Mt,x[3]=Fe,B.clearBufferuiv(B.COLOR,0,x)):(_[0]=Ze,_[1]=ht,_[2]=Mt,_[3]=Fe,B.clearBufferiv(B.COLOR,0,_))}else ee|=B.COLOR_BUFFER_BIT}k&&(ee|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(ee|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&B.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),I=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Ee,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),D.dispose(),Le.dispose(),ae.dispose(),qe.dispose(),Ae.dispose(),C.dispose(),he.dispose(),Z.dispose(),F.dispose(),Q.dispose(),le.dispose(),J.dispose(),J.removeEventListener("sessionstart",xi),J.removeEventListener("sessionend",_i),jt.stop()};function Ee(A){A.preventDefault(),$0("WebGLRenderer: Context Lost."),L=!0}function Xe(){$0("WebGLRenderer: Context Restored."),L=!1;const A=Ye.autoReset,k=Re.enabled,ie=Re.autoUpdate,ee=Re.needsUpdate,j=Re.type;ge(),Ye.autoReset=A,Re.enabled=k,Re.autoUpdate=ie,Re.needsUpdate=ee,Re.type=j}function Ce(A){Rt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ft(A){const k=A.target;k.removeEventListener("dispose",ft),ot(k)}function ot(A){At(A),Ae.remove(A)}function At(A){const k=Ae.get(A).programs;k!==void 0&&(k.forEach(function(ie){le.releaseProgram(ie)}),A.isShaderMaterial&&le.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,ie,ee,j,De){k===null&&(k=it);const We=j.isMesh&&j.matrixWorld.determinantAffine()<0,Ne=mt(A,k,ie,ee,j);re.setMaterial(ee,We);let Fe=ie.index,Ze=1;if(ee.wireframe===!0){if(Fe=Z.getWireframeAttribute(ie),Fe===void 0)return;Ze=2}const ht=ie.drawRange,Mt=ie.attributes.position;let Je=ht.start*Ze,yt=(ht.start+ht.count)*Ze;De!==null&&(Je=Math.max(Je,De.start*Ze),yt=Math.min(yt,(De.start+De.count)*Ze)),Fe!==null?(Je=Math.max(Je,0),yt=Math.min(yt,Fe.count)):Mt!=null&&(Je=Math.max(Je,0),yt=Math.min(yt,Mt.count));const sn=yt-Je;if(sn<0||sn===1/0)return;F.setup(j,ee,Ne,ie,Fe);let zt,Dt=ne;if(Fe!==null&&(zt=T.get(Fe),Dt=be,Dt.setIndex(zt)),j.isMesh)ee.wireframe===!0?(re.setLineWidth(ee.wireframeLinewidth*st()),Dt.setMode(B.LINES)):Dt.setMode(B.TRIANGLES);else if(j.isLine){let Rn=ee.linewidth;Rn===void 0&&(Rn=1),re.setLineWidth(Rn*st()),j.isLineSegments?Dt.setMode(B.LINES):j.isLineLoop?Dt.setMode(B.LINE_LOOP):Dt.setMode(B.LINE_STRIP)}else j.isPoints?Dt.setMode(B.POINTS):j.isSprite&&Dt.setMode(B.TRIANGLES);if(j.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))Dt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const Rn=j._multiDrawStarts,Qe=j._multiDrawCounts,Bn=j._multiDrawCount,Ct=Fe?T.get(Fe).bytesPerElement:1,gs=Ae.get(ee).currentProgram.getUniforms();for(let Cn=0;Cn<Bn;Cn++)gs.setValue(B,"_gl_DrawID",Cn),Dt.render(Rn[Cn]/Ct,Qe[Cn])}else if(j.isInstancedMesh)Dt.renderInstances(Je,sn,j.count);else if(ie.isInstancedBufferGeometry){const Rn=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Qe=Math.min(ie.instanceCount,Rn);Dt.renderInstances(Je,sn,Qe)}else Dt.render(Je,sn)};function kt(A,k,ie,ee){I!==null&&A.isNodeMaterial&&I.setObject(ee,A),_e===!0&&fe.setState(A,ie,!1),A.transparent===!0&&A.side===rn&&A.forceSinglePass===!1?(A.side=Xn,A.needsUpdate=!0,lr(A,k,ee),A.side=Os,A.needsUpdate=!0,lr(A,k,ee),A.side=rn):lr(A,k,ee)}this.compile=function(A,k,ie=null){ie===null&&(ie=A),I!==null&&I.renderStart(A,k,ie),E=ae.get(ie),E.init(k),S.push(E),ie.traverseVisible(function(j){j.isLight&&j.layers.test(k.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),A!==ie&&A.traverseVisible(function(j){j.isLight&&j.layers.test(k.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),E.setupLights(),I!==null&&I.updateLights(E.state.lightsArray),xe=this.localClippingEnabled,_e=fe.init(this.clippingPlanes,xe),_e===!0&&fe.setGlobalState(this.clippingPlanes,k),I!==null&&Re.render(E.state.shadowsArray,ie,k);const ee=new Set;return A.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const De=j.material;if(De)if(Array.isArray(De))for(let We=0;We<De.length;We++){const Ne=De[We];kt(Ne,ie,k,j),ee.add(Ne)}else kt(De,ie,k,j),ee.add(De)}),E=S.pop(),I!==null&&I.renderEnd(),ee},this.compileAsync=function(A,k,ie=null){const ee=this.compile(A,k,ie);return new Promise(j=>{function De(){if(ee.forEach(function(We){const Fe=Ae.get(We).currentProgram;(Fe===void 0||Fe.isReady())&&ee.delete(We)}),ee.size===0){j(A);return}setTimeout(De,10)}oe.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let _n=null;function dn(A){_n&&_n(A)}function xi(){jt.stop()}function _i(){jt.start()}const jt=new fM;jt.setAnimationLoop(dn),typeof self<"u"&&jt.setContext(self),this.setAnimationLoop=function(A){_n=A,J.setAnimationLoop(A),A===null?jt.stop():jt.start()},J.addEventListener("sessionstart",xi),J.addEventListener("sessionend",_i),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){Rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;I!==null&&I.renderStart(A,k);const ie=J.enabled===!0&&J.isPresenting===!0,ee=R!==null&&(G===null||ie)&&R.begin(b,G);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(J.cameraAutoUpdate===!0&&J.updateCamera(k),k=J.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,k,G),E=ae.get(A,S.length),E.init(k),E.state.textureUnits=qe.getTextureUnits(),S.push(E),Ie.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?we.setFromArrayCamera(k):de.setFromProjectionMatrix(Ie,Vi,k.reversedDepth),xe=this.localClippingEnabled,_e=fe.init(this.clippingPlanes,xe),w=Le.get(A,p.length),w.init(),p.push(w),this.info.render.frame++,J.enabled===!0&&J.isPresenting===!0){const We=b.xr.getDepthSensingMesh();We!==null&&kn(We,k,-1/0,b.sortObjects)}kn(A,k,0,b.sortObjects),w.finish(),I!==null&&I.updateLights(E.state.lightsArray),b.sortObjects===!0&&w.sort(Ue,et),rt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,rt&&D.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),_e===!0&&fe.beginShadows();const j=E.state.shadowsArray;if(Re.render(j,A,k),_e===!0&&fe.endShadows(),(ee&&R.hasRenderPass())===!1){const We=w.opaque,Ne=w.transmissive;if(E.setupLights(),k.isArrayCamera){const Fe=k.cameras;if(Ne.length>0)for(let Ze=0,ht=Fe.length;Ze<ht;Ze++){const Mt=Fe[Ze];$n(We,Ne,A,Mt)}rt&&D.render(A);for(let Ze=0,ht=Fe.length;Ze<ht;Ze++){const Mt=Fe[Ze];ri(w,A,Mt,Mt.viewport)}}else Ne.length>0&&$n(We,Ne,A,k),rt&&D.render(A),ri(w,A,k)}G!==null&&U===0&&(qe.updateMultisampleRenderTarget(G),qe.updateRenderTargetMipmap(G)),ee&&R.end(b),A.isScene===!0&&A.onAfterRender(b,A,k),F.resetDefaultState(),O=-1,K=null,S.pop(),S.length>0?(E=S[S.length-1],qe.setTextureUnits(E.state.textureUnits),_e===!0&&fe.setGlobalState(b.clippingPlanes,E.state.camera)):E=null,p.pop(),p.length>0?w=p[p.length-1]:w=null,I!==null&&I.renderEnd()};function kn(A,k,ie,ee){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)ie=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){const We=k.isArrayCamera?we:de;if(!A.frustumCulled||A.intersectsFrustum(We)){ee&&ze.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ie);const Ne=he.update(A),Fe=A.material;Fe.visible&&w.push(A,Ne,Fe,ie,ze.z,null,k)}}else if(A.isMesh||A.isLine||A.isPoints){const We=k.isArrayCamera?we:de;if(!A.frustumCulled||A.intersectsFrustum(We)){const Ne=he.update(A),Fe=A.material;if(ee&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ze.copy(A.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),ze.copy(Ne.boundingSphere.center)),ze.applyMatrix4(A.matrixWorld).applyMatrix4(Ie)),Array.isArray(Fe)){const Ze=Ne.groups;for(let ht=0,Mt=Ze.length;ht<Mt;ht++){const Je=Ze[ht],yt=Fe[Je.materialIndex];yt&&yt.visible&&w.push(A,Ne,yt,ie,ze.z,Je,k)}}else Fe.visible&&w.push(A,Ne,Fe,ie,ze.z,null,k)}}}const De=A.children;for(let We=0,Ne=De.length;We<Ne;We++)kn(De[We],k,ie,ee)}function ri(A,k,ie,ee){const{opaque:j,transmissive:De,transparent:We}=A;E.setupLightsView(ie),_e===!0&&fe.setGlobalState(b.clippingPlanes,ie),ee&&re.viewport(z.copy(ee)),j.length>0&&si(j,k,ie),De.length>0&&si(De,k,ie),We.length>0&&si(We,k,ie),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function $n(A,k,ie,ee){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[ee.id]===void 0){const Je=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[ee.id]=new Fn(1,1,{generateMipmaps:!0,type:Je?zn:ui,minFilter:Qr,samples:Math.max(4,Se.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}const De=E.state.transmissionRenderTarget[ee.id],We=ee.viewport||z;De.setSize(We.z*b.transmissionResolutionScale,We.w*b.transmissionResolutionScale);const Ne=b.getRenderTarget(),Fe=b.getActiveCubeFace(),Ze=b.getActiveMipmapLevel();b.setRenderTarget(De),b.getClearColor(Y),W=b.getClearAlpha(),W<1&&b.setClearColor(16777215,.5),b.clear(),rt&&D.render(ie);const ht=b.toneMapping;b.toneMapping=Rr;const Mt=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),E.setupLightsView(ee),_e===!0&&fe.setGlobalState(b.clippingPlanes,ee),si(A,ie,ee),qe.updateMultisampleRenderTarget(De),qe.updateRenderTargetMipmap(De),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let yt=0,sn=k.length;yt<sn;yt++){const zt=k[yt],{object:Dt,geometry:Rn,material:Qe,group:Bn}=zt;if(Qe.side===rn&&Dt.layers.test(ee.layers)){const Ct=Qe.side;Qe.side=Xn,Qe.needsUpdate=!0,Tl(Dt,ie,ee,Rn,Qe,Bn),Qe.side=Ct,Qe.needsUpdate=!0,Je=!0}}Je===!0&&(qe.updateMultisampleRenderTarget(De),qe.updateRenderTargetMipmap(De))}b.setRenderTarget(Ne,Fe,Ze),b.setClearColor(Y,W),Mt!==void 0&&(ee.viewport=Mt),b.toneMapping=ht}function si(A,k,ie){const ee=k.isScene===!0?k.overrideMaterial:null;for(let j=0,De=A.length;j<De;j++){const We=A[j],{object:Ne,geometry:Fe,group:Ze}=We;let ht=We.material;ht.allowOverride===!0&&ee!==null&&(ht=ee),Ne.layers.test(ie.layers)&&Tl(Ne,k,ie,Fe,ht,Ze)}}function Tl(A,k,ie,ee,j,De){I!==null&&j.isNodeMaterial&&I.setObject(A,j),A.onBeforeRender(b,k,ie,ee,j,De),A.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),j.onBeforeRender(b,k,ie,ee,A,De),j.transparent===!0&&j.side===rn&&j.forceSinglePass===!1?(j.side=Xn,j.needsUpdate=!0,b.renderBufferDirect(ie,k,ee,j,A,De),j.side=Os,j.needsUpdate=!0,b.renderBufferDirect(ie,k,ee,j,A,De),j.side=rn):b.renderBufferDirect(ie,k,ee,j,A,De),A.onAfterRender(b,k,ie,ee,j,De)}function Al(A){let k=0;for(const ie of A)ie.texture!==null&&k++;return k}function lr(A,k,ie){k.isScene!==!0&&(k=it);const ee=Ae.get(A),j=E.state.lights,De=E.state.shadowsArray,We=j.state.version,Ne=le.getParameters(A,j.state,De,k,ie,E.state.lightProbeGridArray),Fe=le.getProgramCacheKey(Ne);let Ze=ee.programs;ee.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?k.environment:null,ee.fog=k.fog;const ht=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ee.envMap=C.get(A.envMap||ee.environment,ht),ee.envMapRotation=ee.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,Ze===void 0&&(A.addEventListener("dispose",ft),Ze=new Map,ee.programs=Ze,ee.programVariants=new Map);let Mt=Ze.get(Fe);if(Mt!==void 0){if(ee.currentProgram===Mt&&ee.lightsStateVersion===We)return Ve(A,Ne),Mt}else Ne.uniforms=le.getUniforms(A),I!==null&&A.isNodeMaterial&&I.build(A,ie,Ne),A.onBeforeCompile(Ne,b),Mt=le.acquireProgram(Ne,Fe),Ze.set(Fe,Mt),ee.uniforms=Ne.uniforms;const Je=ee.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Je.clippingPlanes=fe.uniform),Ve(A,Ne),ee.needsLights=Yt(A),ee.lightsStateVersion=We,ee.needsLights&&(Je.ambientLightColor.value=j.state.ambient,Je.lightProbe.value=j.state.probe,Je.sunLights.value=j.state.sun,Je.sunLightShadows.value=j.state.sunShadow,Je.directionalLights.value=j.state.directional,Je.directionalLightShadows.value=j.state.directionalShadow,Je.spotLights.value=j.state.spot,Je.spotLightShadows.value=j.state.spotShadow,Je.rectAreaLights.value=j.state.rectArea,Je.ltc_1.value=j.state.rectAreaLTC1,Je.ltc_2.value=j.state.rectAreaLTC2,Je.pointLights.value=j.state.point,Je.pointLightShadows.value=j.state.pointShadow,Je.hemisphereLights.value=j.state.hemi,Je.sunShadowMatrix.value=j.state.sunShadowMatrix,Je.sunShadowCascade.value=j.state.sunShadowCascade,Je.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Je.spotLightMatrix.value=j.state.spotLightMatrix,Je.spotLightMap.value=j.state.spotLightMap,Je.pointShadowMatrix.value=j.state.pointShadowMatrix),ee.numLightProbeGrids=Al(E.state.lightProbeGridArray),ee.currentProgram=Mt,ee.uniformsList=null,Mt}function q(A,k,ie,ee,j){const De=Ae.get(A),We=De.currentProgram.id+","+ee+","+j;let Ne=De.programVariants.get(We);return Ne===void 0?(Ne=lr(A,k,ie),De.programVariants.set(We,Ne)):(De.currentProgram=Ne,De.uniformsList=null,De.outputColorSpace=ee,De.toneMapping=j),Ne}function me(A){if(A.uniformsList===null){const k=A.currentProgram.getUniforms();A.uniformsList=qc.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function Ve(A,k){const ie=Ae.get(A);ie.outputColorSpace=k.outputColorSpace,ie.batching=k.batching,ie.batchingColor=k.batchingColor,ie.instancing=k.instancing,ie.instancingColor=k.instancingColor,ie.instancingMorph=k.instancingMorph,ie.skinning=k.skinning,ie.morphTargets=k.morphTargets,ie.morphNormals=k.morphNormals,ie.morphColors=k.morphColors,ie.morphTargetsCount=k.morphTargetsCount,ie.numClippingPlanes=k.numClippingPlanes,ie.numIntersection=k.numClipIntersection,ie.vertexAlphas=k.vertexAlphas,ie.vertexTangents=k.vertexTangents,ie.toneMapping=k.toneMapping}function mt(A,k,ie,ee,j){k.isScene!==!0&&(k=it),qe.resetTextureUnits();const De=k.fog,We=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?k.environment:null,Ne=G===null?b.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:St.workingColorSpace,Fe=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,Ze=C.get(ee.envMap||We,Fe),ht=ee.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,Mt=!!ie.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Je=!!ie.morphAttributes.position,yt=!!ie.morphAttributes.normal,sn=!!ie.morphAttributes.color;let zt=Rr;ee.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(zt=b.toneMapping);const Dt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Rn=Dt!==void 0?Dt.length:0,Qe=Ae.get(ee),Bn=E.state.lights;if(_e===!0&&(xe===!0||A!==K)){const qt=A===K&&ee.id===O;fe.setState(ee,A,qt)}let Ct=!1,gs=!1;ee.version===Qe.__version?Qe.needsLights&&Qe.lightsStateVersion!==Bn.state.version||j.isBatchedMesh&&Qe.batching===!1||!j.isBatchedMesh&&Qe.batching===!0||j.isBatchedMesh&&Qe.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Qe.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Qe.instancing===!1||!j.isInstancedMesh&&Qe.instancing===!0||j.isSkinnedMesh&&Qe.skinning===!1||!j.isSkinnedMesh&&Qe.skinning===!0||j.isInstancedMesh&&Qe.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Qe.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Qe.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Qe.instancingMorph===!1&&j.morphTexture!==null||Qe.envMap!==Ze||ee.fog===!0&&Qe.fog!==De||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==fe.numPlanes||Qe.numIntersection!==fe.numIntersection)||Qe.vertexAlphas!==ht||Qe.vertexTangents!==Mt||Qe.morphTargets!==Je||Qe.morphNormals!==yt||Qe.morphColors!==sn||Qe.morphTargetsCount!==Rn||Qe.numLightProbeGrids!==Al(E.state.lightProbeGridArray)?Ct=!0:(Qe.outputColorSpace!==Ne||Qe.toneMapping!==zt)&&(gs=!0):(Ct=!0,Qe.__version=ee.version);let Cn=Qe.currentProgram;(Ct===!0||gs===!0)&&(Cn=gs===!0?q(ee,k,j,Ne,zt):lr(ee,k,j),I&&ee.isNodeMaterial&&I.onUpdateProgram(ee,Cn,Qe));let bl=!1,zr=!1,vs=!1;const Et=Cn.getUniforms(),Mn=Qe.uniforms;if(re.useProgram(Cn.program)&&(bl=!0,zr=!0,vs=!0),ee.id!==O&&(O=ee.id,zr=!0),bl||K!==A){re.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Et.setValue(B,"projectionMatrix",A.projectionMatrix),Et.setValue(B,"viewMatrix",A.matrixWorldInverse);const pn=Et.map.cameraPosition;pn!==void 0&&pn.setValue(B,tt.setFromMatrixPosition(A.matrixWorld)),Se.logarithmicDepthBuffer&&Et.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Et.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),K!==A&&(K=A,zr=!0,vs=!0)}if(Qe.needsLights&&(Bn.state.sunShadowMap.length>0&&Et.setValue(B,"sunShadowMap",Bn.state.sunShadowMap,qe),Bn.state.directionalShadowMap.length>0&&Et.setValue(B,"directionalShadowMap",Bn.state.directionalShadowMap,qe),Bn.state.spotShadowMap.length>0&&Et.setValue(B,"spotShadowMap",Bn.state.spotShadowMap,qe),Bn.state.pointShadowMap.length>0&&Et.setValue(B,"pointShadowMap",Bn.state.pointShadowMap,qe)),j.isSkinnedMesh){Et.setOptional(B,j,"bindMatrix"),Et.setOptional(B,j,"bindMatrixInverse");const qt=j.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),Et.setValue(B,"boneTexture",qt.boneTexture,qe))}j.isBatchedMesh&&(Et.setOptional(B,j,"batchingTexture"),Et.setValue(B,"batchingTexture",j._matricesTexture,qe),Et.setOptional(B,j,"batchingIdTexture"),Et.setValue(B,"batchingIdTexture",j._indirectTexture,qe),Et.setOptional(B,j,"batchingColorTexture"),j._colorsTexture!==null&&Et.setValue(B,"batchingColorTexture",j._colorsTexture,qe));const Ii=ie.morphAttributes;if((Ii.position!==void 0||Ii.normal!==void 0||Ii.color!==void 0)&&se.update(j,ie,Cn),(zr||Qe.receiveShadow!==j.receiveShadow)&&(Qe.receiveShadow=j.receiveShadow,Et.setValue(B,"receiveShadow",j.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&k.environment!==null&&(Mn.envMapIntensity.value=k.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=t3()),zr){if(Et.setValue(B,"toneMappingExposure",b.toneMappingExposure),Qe.needsLights&&Ke(Mn,vs),De&&ee.fog===!0&&Me.refreshFogUniforms(Mn,De),Me.refreshMaterialUniforms(Mn,ee,ye,pe,E.state.transmissionRenderTarget[A.id]),Qe.needsLights&&Qe.numLightProbeGrids>0){const qt=y;let pn=0;for(const cr of E.state.lightProbeGridArray)cr.texture!==null&&(qt.textures[pn]=cr.texture,qt.min[pn]=cr.boundingBox.min,qt.max[pn]=cr.boundingBox.max,qt.resolution[pn]=cr.resolution,pn++);for(const cr in qt)qt[cr].length=pn;Mn.probesSH.value=qt.textures,Mn.probesMin.value=qt.min,Mn.probesMax.value=qt.max,Mn.probesResolution.value=qt.resolution}qc.upload(B,me(Qe),Mn,qe)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(qc.upload(B,me(Qe),Mn,qe),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Et.setValue(B,"center",j.center),Et.setValue(B,"modelViewMatrix",j.modelViewMatrix),Et.setValue(B,"normalMatrix",j.normalMatrix),Et.setValue(B,"modelMatrix",j.matrixWorld),ee.uniformsGroups!==void 0){const qt=ee.uniformsGroups;for(let pn=0,cr=qt.length;pn<cr;pn++){const Im=qt[pn];Q.update(Im,Cn),Q.bind(Im,Cn)}}return Cn}function Ke(A,k){A.ambientLightColor.needsUpdate=k,A.lightProbe.needsUpdate=k,A.sunLights.needsUpdate=k,A.sunLightShadows.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function Yt(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(A,k,ie){const ee=Ae.get(A);ee.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),Ae.get(A.texture).__webglTexture=k,Ae.get(A.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:ie,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,k){const ie=Ae.get(A);ie.__webglFramebuffer=k,ie.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,ie=0){G=A,X=k,U=ie;let ee=null,j=!1,De=!1;if(A){const Ne=Ae.get(A);if(Ne.__useDefaultFramebuffer!==void 0){re.bindFramebuffer(B.FRAMEBUFFER,Ne.__webglFramebuffer),z.copy(A.viewport),$.copy(A.scissor),ue=A.scissorTest,re.viewport(z),re.scissor($),re.setScissorTest(ue),O=-1;return}else if(Ne.__webglFramebuffer===void 0)qe.setupRenderTarget(A);else if(Ne.__hasExternalTextures)qe.rebindTextures(A,Ae.get(A.texture).__webglTexture,Ae.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const ht=A.depthTexture;if(Ne.__boundDepthTexture!==ht){if(ht!==null&&Ae.has(ht)&&(A.width!==ht.image.width||A.height!==ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qe.setupDepthRenderbuffer(A)}}const Fe=A.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(De=!0);const Ze=Ae.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ze[k])?ee=Ze[k][ie]:ee=Ze[k],j=!0):A.samples>0&&qe.useMultisampledRTT(A)===!1?ee=Ae.get(A).__webglMultisampledFramebuffer:Array.isArray(Ze)?ee=Ze[ie]:ee=Ze,z.copy(A.viewport),$.copy(A.scissor),ue=A.scissorTest}else z.copy(Be).multiplyScalar(ye).floor(),$.copy(nt).multiplyScalar(ye).floor(),ue=je;if(ie!==0&&(ee=V),re.bindFramebuffer(B.FRAMEBUFFER,ee)&&re.drawBuffers(A,ee),re.viewport(z),re.scissor($),re.setScissorTest(ue),j){const Ne=Ae.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ne.__webglTexture,ie)}else if(De){const Ne=k;for(let Fe=0;Fe<A.textures.length;Fe++){const Ze=Ae.get(A.textures[Fe]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Fe,Ze.__webglTexture,ie,Ne)}}else if(A!==null&&ie!==0){const Ne=Ae.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ne.__webglTexture,ie)}O=-1};function lt(A){const k=Ae.get(A);return(k.__readFormat!==A.format||k.__readType!==A.type)&&(k.__readFormat=A.format,k.__readType=A.type,k.__formatReadable=Se.textureFormatReadable(A.format),k.__typeReadable=Se.textureTypeReadable(A.type)),k}this.readRenderTargetPixels=function(A,k,ie,ee,j,De,We,Ne=0){if(!(A&&A.isWebGLRenderTarget)){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Ae.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&We!==void 0&&(Fe=Fe[We],Array.isArray(Fe)&&(Fe=Fe[0])),Fe){re.bindFramebuffer(B.FRAMEBUFFER,Fe);try{const Ze=A.textures[Ne],ht=Ze.format,Mt=Ze.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ne);const Je=lt(Ze);if(Je.__formatReadable===!1){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Je.__typeReadable===!1){Rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-ee&&ie>=0&&ie<=A.height-j&&B.readPixels(k,ie,ee,j,Te.convert(ht),Te.convert(Mt),De)}finally{const Ze=G!==null?Ae.get(G).__webglFramebuffer:null;re.bindFramebuffer(B.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(A,k,ie,ee,j,De,We,Ne=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Ae.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&We!==void 0&&(Fe=Fe[We],Array.isArray(Fe)&&(Fe=Fe[0])),Fe)if(k>=0&&k<=A.width-ee&&ie>=0&&ie<=A.height-j){re.bindFramebuffer(B.FRAMEBUFFER,Fe);const Ze=A.textures[Ne],ht=Ze.format,Mt=Ze.type;A.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ne);const Je=lt(Ze);if(Je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const yt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,yt),B.bufferData(B.PIXEL_PACK_BUFFER,De.byteLength,B.STREAM_READ),B.readPixels(k,ie,ee,j,Te.convert(ht),Te.convert(Mt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);const sn=G!==null?Ae.get(G).__webglFramebuffer:null;re.bindFramebuffer(B.FRAMEBUFFER,sn);const zt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await HS(B,zt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,yt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,De),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(yt),B.deleteSync(zt),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,k=null,ie=0){const ee=Math.pow(2,-ie),j=Math.floor(A.image.width*ee),De=Math.floor(A.image.height*ee),We=k!==null?k.x:0,Ne=k!==null?k.y:0;qe.setTexture2D(A,0),B.copyTexSubImage2D(B.TEXTURE_2D,ie,0,0,We,Ne,j,De),re.unbindTexture()},this.copyTextureToTexture=function(A,k,ie=null,ee=null,j=0,De=0){let We,Ne,Fe,Ze,ht,Mt,Je,yt,sn;const zt=A.isCompressedTexture?A.mipmaps[De]:A.image;if(ie!==null)We=ie.max.x-ie.min.x,Ne=ie.max.y-ie.min.y,Fe=ie.isBox3?ie.max.z-ie.min.z:1,Ze=ie.min.x,ht=ie.min.y,Mt=ie.isBox3?ie.min.z:0;else{const Et=Math.pow(2,-j);We=Math.floor(zt.width*Et),Ne=Math.floor(zt.height*Et),A.isDataArrayTexture?Fe=zt.depth:A.isData3DTexture?Fe=Math.floor(zt.depth*Et):Fe=1,Ze=0,ht=0,Mt=0}ee!==null?(Je=ee.x,yt=ee.y,sn=ee.z):(Je=0,yt=0,sn=0);const Dt=Te.convert(k.format),Rn=Te.convert(k.type);let Qe;k.isData3DTexture?(qe.setTexture3D(k,0),Qe=B.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(qe.setTexture2DArray(k,0),Qe=B.TEXTURE_2D_ARRAY):(qe.setTexture2D(k,0),Qe=B.TEXTURE_2D),re.activeTexture(B.TEXTURE0),re.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),re.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),re.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment);const Bn=re.getParameter(B.UNPACK_ROW_LENGTH),Ct=re.getParameter(B.UNPACK_IMAGE_HEIGHT),gs=re.getParameter(B.UNPACK_SKIP_PIXELS),Cn=re.getParameter(B.UNPACK_SKIP_ROWS),bl=re.getParameter(B.UNPACK_SKIP_IMAGES);re.pixelStorei(B.UNPACK_ROW_LENGTH,zt.width),re.pixelStorei(B.UNPACK_IMAGE_HEIGHT,zt.height),re.pixelStorei(B.UNPACK_SKIP_PIXELS,Ze),re.pixelStorei(B.UNPACK_SKIP_ROWS,ht),re.pixelStorei(B.UNPACK_SKIP_IMAGES,Mt);const zr=A.isDataArrayTexture||A.isData3DTexture,vs=k.isDataArrayTexture||k.isData3DTexture;if(A.isDepthTexture){const Et=Ae.get(A),Mn=Ae.get(k),Ii=Ae.get(Et.__renderTarget),qt=Ae.get(Mn.__renderTarget);re.bindFramebuffer(B.READ_FRAMEBUFFER,Ii.__webglFramebuffer),re.bindFramebuffer(B.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let pn=0;pn<Fe;pn++)zr&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ae.get(A).__webglTexture,j,Mt+pn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ae.get(k).__webglTexture,De,sn+pn)),B.blitFramebuffer(Ze,ht,Ze+We,ht+Ne,Je,yt,Je+We,yt+Ne,B.DEPTH_BUFFER_BIT,B.NEAREST);re.bindFramebuffer(B.READ_FRAMEBUFFER,null),re.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(j!==0||A.isRenderTargetTexture||Ae.has(A)){const Et=Ae.get(A),Mn=Ae.get(k);re.bindFramebuffer(B.READ_FRAMEBUFFER,P),re.bindFramebuffer(B.DRAW_FRAMEBUFFER,H);for(let Ii=0;Ii<Fe;Ii++)zr?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Et.__webglTexture,j,Mt+Ii):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Et.__webglTexture,j),vs?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Mn.__webglTexture,De,sn+Ii):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Mn.__webglTexture,De),j!==0?B.blitFramebuffer(Ze,ht,Ze+We,ht+Ne,Je,yt,Je+We,yt+Ne,B.COLOR_BUFFER_BIT,B.NEAREST):vs?B.copyTexSubImage3D(Qe,De,Je,yt,sn+Ii,Ze,ht,We,Ne):B.copyTexSubImage2D(Qe,De,Je,yt,Ze,ht,We,Ne);re.bindFramebuffer(B.READ_FRAMEBUFFER,null),re.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else vs?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(Qe,De,Je,yt,sn,We,Ne,Fe,Dt,Rn,zt.data):k.isCompressedArrayTexture?B.compressedTexSubImage3D(Qe,De,Je,yt,sn,We,Ne,Fe,Dt,zt.data):B.texSubImage3D(Qe,De,Je,yt,sn,We,Ne,Fe,Dt,Rn,zt):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,De,Je,yt,We,Ne,Dt,Rn,zt.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,De,Je,yt,zt.width,zt.height,Dt,zt.data):B.texSubImage2D(B.TEXTURE_2D,De,Je,yt,We,Ne,Dt,Rn,zt);re.pixelStorei(B.UNPACK_ROW_LENGTH,Bn),re.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ct),re.pixelStorei(B.UNPACK_SKIP_PIXELS,gs),re.pixelStorei(B.UNPACK_SKIP_ROWS,Cn),re.pixelStorei(B.UNPACK_SKIP_IMAGES,bl),De===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&B.generateMipmap(Qe),re.unbindTexture()},this.initRenderTarget=function(A){Ae.get(A).__webglFramebuffer===void 0&&qe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?qe.setTextureCube(A,0):A.isData3DTexture?qe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?qe.setTexture2DArray(A,0):qe.setTexture2D(A,0),re.unbindTexture()},this.resetState=function(){X=0,U=0,G=null,re.reset(),F.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}}const i3=130.81,wt=n=>i3*Math.pow(2,n/12),Vr=[[-12,-5,2,4],[-15,-8,0,7],[-10,-3,5,9],[-17,-5,0,4]],Zg=[[0,0],[2,.42],[4,.2],[3,.62],[5,.1],[2,.5],[6,.3],[4,.75],[1,0],[3,.42],[5,.24],[2,.66],[7,.12],[4,.55],[3,.36],[6,.8]],Jg=[12,14,16,19,21,24,26,28,31,33,36,38,40,43,45,48];function r3(n){const{ctx:e,out:t}=n.audio,i=e.createDynamicsCompressor();i.threshold.value=-15,i.knee.value=9,i.ratio.value=7,i.attack.value=.004,i.release.value=.2;const r=e.createGain();r.gain.value=.82,i.connect(r).connect(t);const s=e.createGain();s.connect(i);let o=s;const a=e.createBuffer(2,Math.floor(e.sampleRate*3.2),e.sampleRate);for(let z=0;z<2;z+=1){const $=a.getChannelData(z);let ue=0;for(let Y=0;Y<$.length;Y+=1){const W=Y/$.length;ue+=(Math.random()*2-1-ue)*(.5-W*.38),$[Y]=ue*Math.pow(1-W,2.6)*1.6}}const l=e.createConvolver();l.buffer=a;const c=e.createGain();c.gain.value=.42,l.connect(c).connect(i);const u=e.createGain();u.connect(l);const h=e.createBuffer(1,e.sampleRate*2,e.sampleRate),f=h.getChannelData(0);for(let z=0;z<f.length;z+=1)f[z]=Math.random()*2-1;const m=(z,$,ue,Y)=>{const W=e.createBufferSource();W.buffer=h,W.loop=!0;const ce=e.createBiquadFilter();ce.type=z,ce.frequency.value=$,ce.Q.value=ue;const pe=e.createGain();return pe.gain.value=Y,W.connect(ce).connect(pe).connect(s),W.start(0,Math.random()),{filter:ce,gain:pe}},g=m("lowpass",140,.6,.34),M=m("bandpass",320,.8,.06),v=m("bandpass",620,.9,0),d=e.createBiquadFilter();d.type="lowpass",d.frequency.value=420;const x=e.createGain();x.gain.value=0,d.connect(x).connect(s),x.connect(u);const _=Vr[0].map(z=>[-6,5].map($=>{const ue=e.createOscillator();return ue.type="sawtooth",ue.frequency.value=wt(z),ue.detune.value=$,ue.connect(d),ue.start(),ue})),y=e.createGain();y.gain.value=0,y.connect(s);for(const z of[46,49.2]){const $=e.createOscillator();$.type="triangle",$.frequency.value=z,$.connect(y),$.start()}const w=e.createGain();w.gain.value=0,w.connect(s),w.connect(u);for(const z of[12,19,24.06]){const $=e.createOscillator();$.type="sine",$.frequency.value=wt(z),$.connect(w),$.start()}const E=m("bandpass",1500,.7,0),p=(z,$,ue,Y,W,ce,pe=.3,ye=.008)=>{const Ue=e.createOscillator(),et=e.createGain();if(Ue.type=z,Ue.frequency.setValueAtTime($,Y),ue!==$&&Ue.frequency.exponentialRampToValueAtTime(Math.max(20,ue),Y+W),et.gain.setValueAtTime(1e-4,Y),et.gain.exponentialRampToValueAtTime(ce,Y+ye),et.gain.exponentialRampToValueAtTime(1e-4,Y+W),Ue.connect(et).connect(o),pe>0){const Be=e.createGain();Be.gain.value=pe,et.connect(Be).connect(u)}Ue.start(Y),Ue.stop(Y+W+.05)},S=(z,$,ue,Y,W,ce,pe=.2,ye=.01,Ue=.8)=>{const et=e.createBufferSource();et.buffer=h,et.loop=!0;const Be=e.createBiquadFilter();Be.type=z,Be.Q.value=Ue,Be.frequency.setValueAtTime($,Y),ue!==$&&Be.frequency.exponentialRampToValueAtTime(ue,Y+W);const nt=e.createGain();if(nt.gain.setValueAtTime(1e-4,Y),nt.gain.exponentialRampToValueAtTime(ce,Y+ye),nt.gain.exponentialRampToValueAtTime(1e-4,Y+W),et.connect(Be).connect(nt).connect(o),pe>0){const je=e.createGain();je.gain.value=pe,nt.connect(je).connect(u)}et.start(Y,Math.random()),et.stop(Y+W+.05)},R=(z,$,ue,Y)=>{for(const[W,ce,pe]of[[1,1,1],[2.01,.45,.7],[2.76,.3,.5],[5.4,.12,.25]])p("sine",wt(z)*W,wt(z)*W,$,Y*pe,ue*ce,.8,.004)},b=(z,$,ue)=>{for(let Y=0;Y<$;Y+=1){const W=380+Math.random()*700;p("sine",W,W*1.9,z+Y*.055+Math.random()*.05,.07+Math.random()*.06,ue*(.5+Math.random()*.5),.4,.01)}},L=(z,$,ue)=>{p("triangle",wt(z),wt(z),$,.9,ue,.9,.006),p("sine",wt(z)*2,wt(z)*2,$,.34,ue*.42,.7,.004),p("sine",wt(z)*3.98,wt(z)*3.98,$,.07,ue*.3,.2,.002)},I=z=>{const $=5+Math.floor(Math.random()*3)*2;p("sine",wt($-12),wt($-5),z,2.2,.03,1,.8),p("sine",wt($-5),wt($-10),z+2,2.8,.035,1,.7),p("triangle",wt($-17),wt($-12),z+.3,3.6,.014,1,1)};let V=0,P=0,H=0,X=14,U=0,G=0,O=0,K=0;return{update(z,$){G+=z;const ue=e.currentTime;for(g.gain.gain.setTargetAtTime(.3+Math.sin(G*.23)*.06+$.tide*.12,ue,.5),M.filter.frequency.setTargetAtTime(280+Math.sin(G*.31)*120+$.tide*260,ue,.5),M.gain.gain.setTargetAtTime(.05+Math.sin(G*.41)*.025+$.tide*.12,ue,.5),v.gain.gain.setTargetAtTime($.speed*.045*(.7+.3*Math.sin(G*6)),ue,.09),d.frequency.setTargetAtTime(360+$.warmth*1300-$.tide*120,ue,1),x.gain.setTargetAtTime(.042+$.warmth*.02,ue,1.4),y.gain.setTargetAtTime($.danger*.2,ue,.25),w.gain.setTargetAtTime($.lure*.045*(1+Math.sin(G*5)*.25),ue,.12),E.gain.gain.setTargetAtTime($.vent*.1,ue,.12),O<ue-1&&(O=ue);$.playing&&$.drive>.05&&O<ue+.12;){const W=K%4===0;(W||K%4===1||$.drive>.6&&K%2===0)&&p("sine",W?82:66,38,O,.26,.07+$.drive*(W?.2:.12),.15),$.drive>.75&&K%2===1&&S("highpass",5200,3600,O,.07,.022*$.drive,.2),$.drive>.4&&K%8===6&&p("triangle",wt(Vr[V][1]),wt(Vr[V][1]),O,.5,.05*$.drive,.4),K+=1,O+=.46-$.drive*.14}P<ue-1&&(P=ue+.05);const Y=$.playing?.24+$.warmth*.46+$.drive*.3-$.danger*.3:.4;for(;P<ue+.15;){if(H%32===0){V=(V+1)%Vr.length;const pe=P;_.forEach((ye,Ue)=>ye.forEach(et=>et.frequency.setTargetAtTime(wt(Vr[V][Ue]),pe,.9))),p("sine",wt(Vr[V][0]-12),wt(Vr[V][0]-12),pe,3.4,.11,.3,.09)}const[W,ce]=Zg[H%Zg.length];ce<=Y&&L(Vr[V][W%4]+12*(1+Math.floor(W/4)),P,(.034+$.warmth*.016)*(H%8===0?1.25:.85+Math.random()*.2)),H+=1,P+=.3-$.drive*.06}X-=z,X<=0&&(X=26+Math.random()*22,$.danger<.2&&I(ue)),U<ue-6&&(U=ue+1),$.playing&&ue>=U&&(U=ue+3.8-$.speed,S("bandpass",900,1500,ue,.9,.028,.2,.35,2.4),b(ue+1.25,5,.03))},play(z,$=0,ue=0,Y=1){const W=e.currentTime+.005;if(o=s,Math.abs(ue)>.04||Y<.98){const ce=e.createStereoPanner();ce.pan.value=ue;const pe=e.createGain();pe.gain.value=Y,ce.connect(pe).connect(s),o=ce}if(z==="chime")R(19,W,.17,2.6),R(24,W+.16,.13,2.4),R(28,W+.32,.1,2.2);else if(z==="still")p("triangle",200,150,W,.12,.09,.1);else if(z==="flare")S("lowpass",3800,240,W,1,.55,.6,.008),p("sine",150,44,W,.7,.5,.3),p("triangle",1250,420,W,.5,.08,.8);else if(z==="kick")S("bandpass",380,1300,W,.36,.34,.3,.03,1.1),b(W+.06,6,.06);else if(z==="penned"){const ce=Jg[Math.min(Jg.length-1,$)];R(ce,W,.15,1.8),b(W+.05,4,.05)}else z==="closed"?([0,4,7,12,16].forEach((ce,pe)=>R(ce+12,W+pe*.11,.13,2.8)),S("lowpass",260,700,W,1.2,.22,.5,.2)):z==="leaves"?(p("sawtooth",52,38,W,1.8,.12,.6,.5),S("lowpass",180,420,W,1.6,.3,.5,.5)):z==="coil"?(S("highpass",1600,4600,W,.85,.15,.4,.6),p("sawtooth",70,118,W,.85,.12,.3,.6)):z==="strike"?(S("bandpass",1500,260,W,.4,.55,.4,.01,1),p("sine",130,40,W,.35,.4,.2)):z==="catch"?(p("square",150,62,W,.22,.14,.3),R(13,W+.02,.12,1.1),R(18,W+.1,.1,1.1)):z==="drop"?([12,16,19,24].forEach((ce,pe)=>R(ce,W+pe*.07,.12,1.4)),b(W,9,.06)):z==="eaten"?(p("sine",wt(7),wt(-5),W,1.4,.16,.9,.02),p("sine",wt(3),wt(-9),W+.12,1.5,.13,.9,.02),S("lowpass",300,90,W,.9,.4,.5)):z==="bite"?(p("square",118,44,W,.3,.2,.2),S("lowpass",620,130,W,.35,.6,.3),b(W+.05,14,.07)):z==="driven"?(p("sawtooth",210,52,W,.8,.13,.7),S("bandpass",1700,320,W,.7,.24,.6)):z==="tide"?(p("sine",wt(-12),wt(-12),W,2.8,.34,.7,.12),p("sine",wt(-5),wt(-5),W+.02,2.4,.16,.7,.12)):z==="sting"?([0,.05,.1,.17].forEach(ce=>p("sawtooth",900+Math.random()*900,180,W+ce,.07,.1,.4)),p("sine",520,120,W,.4,.14,.6)):z==="wake"?(R(24,W,.1,.9),R(31,W+.08,.08,.9)):z==="stun"?([0,.06,.12,.2,.3].forEach(ce=>p("sawtooth",1300-ce*1800,90,W+ce,.1,.12,.5)),p("sine",190,40,W,.9,.35,.5),R(26,W+.1,.1,1.5)):z==="parry"?(p("sine",210,48,W,.32,.5,.3),S("bandpass",2100,500,W,.25,.4,.4),[19,26].forEach((ce,pe)=>R(ce,W+pe*.06,.14,1.2))):z==="crab"?[0,.12,.24,.42].forEach(ce=>S("bandpass",2300,1500,W+ce,.05,.3,.3,.004,5)):z==="snip"?(S("highpass",2600,5200,W,.06,.2,.25,.004),p("square",640,420,W+.05,.04,.05,.2)):z==="toss"?(p("triangle",240,620,W,.28,.2,.4),S("bandpass",700,1800,W,.24,.3,.3),b(W+.05,7,.05)):z==="ram"?(p("sine",105,34,W,.6,.6,.4),S("lowpass",900,160,W,.4,.5,.5),p("triangle",310,170,W,.3,.12,.5)):z==="burst"?(S("bandpass",2600,300,W,.8,.5,.6),[16,11,7,2].forEach((ce,pe)=>R(ce,W+pe*.1,.13,1.4))):z==="lit"?[7,12,19].forEach((ce,pe)=>R(ce,W+pe*.13,.12,2.4)):z==="wave"?[12,19,16,24,28].forEach((ce,pe)=>R(ce,W+pe*.09,.06,1.6)):z==="low"?(p("sine",74,44,W,.16,.34,.1),p("sine",68,42,W+.2,.16,.24,.1)):z==="shove"?S("bandpass",500,1500,W,.4,.2,.5,.05,2):z==="surge"?(S("lowpass",140,900,W,3.4,.6,.6,1.4),[-12,-5,0].forEach(ce=>p("sawtooth",wt(ce),wt(ce),W+.3,3.2,.07,.7,.8))):z==="ready"?p("sine",wt(31),wt(31),W,.3,.035,.6):z==="win"?[0,4,7,12,16,19,24,28].forEach((ce,pe)=>R(ce+7,W+pe*.15,.13,3)):[7,4,0,-5,-12].forEach((ce,pe)=>p("triangle",wt(ce),wt(ce-.4),W+pe*.36,2,.16,.9,.04));o=s}}}const Hi=50,Ji={x:0,z:27},bt={x:36,z:-34},xt=5,wM=xt-1.1,Mr=.62,Ar=[{x:-2,z:-38},{x:-35,z:17},{x:36,z:15}],Ea=["north","west","east"],EM=1,Ru=[[{x:-8,z:15},{x:-22,z:9},{x:-6,z:31},{x:-31,z:28}],[{x:14,z:10},{x:25,z:31},{x:24,z:-9},{x:40,z:5}],[{x:-20,z:-30},{x:5,z:-14},{x:24,z:-29},{x:-33,z:-27}]],s3=[{x:1,z:10},{x:-20,z:13.5},{x:29,z:-7},{x:-13,z:-34}],TM=[{x:-13,z:3,r:6},{x:6,z:1,r:4.5},{x:22,z:1,r:6},{x:-28,z:-14,r:7},{x:-9,z:-23,r:5.5},{x:14,z:-24,r:6.5},{x:-19,z:25,r:5.5},{x:18,z:25,r:6},{x:-42,z:0,r:6},{x:43,z:-5,r:5.5},{x:-27,z:-38,r:6},{x:18,z:-43,r:5},{x:-20,z:43,r:6},{x:19,z:43,r:6},{x:0,z:46,r:4.5},{x:44,z:28,r:4.5}],er=[{x:-3,z:-5,r:2.6},{x:28,z:-20,r:2.8},{x:-31,z:4,r:2.4},{x:9,z:18,r:1.9},{x:-10,z:34,r:2.4},{x:27,z:36,r:2.8},{x:-44,z:-20,r:3},{x:12,z:-33,r:1.9},{x:-13,z:-13,r:1.7},{x:33,z:2,r:1.8}],ke={herd:30,penHolds:8,tideStart:100,tidePerPen:20,chainTime:4.5,chainMost:5,swim:6.6,kick:15,kickTime:.28,kickRest:2.2,chimeReach:13,chimeHolds:4,chimeTime:5.5,chimeRest:10,flareReach:11,flareCharges:2,flareRest:14,bite:.22,sting:.13,kickAir:.012,lureReach:11,lureSwim:.62,lureAir:3.2,ventReach:3,ventFlow:.26,ventHolds:.8,ventRest:34,morayCarry:3.3,morayRest:17,jellyReach:2.1,jellyLit:1.9,hold:35},o3={tidePerSeahorse:8,tank:105,moray:.95,jellies:[3,5],snip:10,crabRest:26,rams:2,grace:70,score:1},a3={tidePerSeahorse:13,tank:160,moray:.8,jellies:[2,3],snip:16,crabRest:45,rams:3,grace:100,score:.7},l3={tidePerSeahorse:6,tank:80,moray:1.12,jellies:[5,8],snip:8,crabRest:20,rams:2,grace:65,score:1.5},c3={id:"water",label:"Water",choices:[{id:"steady",label:"Steady"},{id:"gentle",label:"Gentle"},{id:"fierce",label:"Fierce"}]};function Qg(n){const e=n.water;return e==="gentle"?a3:e==="fierce"?l3:o3}const yi=Ar.length*ke.penHolds,AM=(n,e,t)=>{const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)};function pt(n,e){const t=Math.hypot(n,e);let i=Math.sin(n*.11+1.3)*Math.cos(e*.09)*.8+Math.sin(n*.23-e*.17)*.35,r=1;for(const s of Ar)r=Math.min(r,AM(xt+1,xt+7,Math.hypot(n-s.x,e-s.z)));return i*=r,t>52&&(i+=Math.pow(t-52,1.3)*.36*(1+.25*Math.sin(Math.atan2(e,n)*9))),i}function wm(n,e){let t=0;for(const i of TM)t=Math.max(t,1-AM(i.r*.5,i.r+.6,Math.hypot(n-i.x,e-i.z)));return t}function Is(n,e,t){let i=(e-n)%(Math.PI*2);return i>Math.PI&&(i-=Math.PI*2),i<-Math.PI&&(i+=Math.PI*2),n+Math.max(-t,Math.min(t,i))}function u3(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new Ot;l.morphTargetsRelative=a;let c=0;for(let u=0;u<n.length;++u){const h=n[u];let f=0,m=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in h.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(h.attributes[g]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in h.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(h.morphAttributes[g]),m++}if(m!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,u),c+=g}}if(t){let u=0;const h=[];for(let f=0;f<n.length;++f){const m=n[f].index;for(let g=0;g<m.count;++g)h.push(m.getX(g)+u);u+=n[f].attributes.position.count}l.setIndex(h)}for(const u in s){const h=jg(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in o){const h=o[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){const m=[];for(let M=0;M<o[u].length;++M)m.push(o[u][M][f]);const g=jg(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}}return l}function jg(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const o=new e(s),a=new An(o,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const h=l/t;for(let f=0,m=u.count;f<m;f++)for(let g=0;g<t;g++){const M=u.getComponent(f,g);a.setComponent(f+h,g,M)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}function mi(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function ni(n,e,t,i){const r=new Float32Array(n*n),s=mi(i);let o=.5,a=0,l=e;for(let c=0;c<t;c+=1){const u=new Float32Array(l*l);for(let f=0;f<u.length;f+=1)u[f]=s();const h=n/l;for(let f=0;f<n;f+=1){const m=f/h,g=Math.floor(m)%l,M=(g+1)%l;let v=m-Math.floor(m);v=v*v*(3-2*v);for(let d=0;d<n;d+=1){const x=d/h,_=Math.floor(x)%l,y=(_+1)%l;let w=x-Math.floor(x);w=w*w*(3-2*w);const E=u[g*l+_],p=u[g*l+y],S=u[M*l+_],R=u[M*l+y];r[f*n+d]+=o*(E+(p-E)*w+(S-E)*v+(E-p-S+R)*w*v)}}a+=o,o*=.5,l*=2}for(let c=0;c<r.length;c+=1)r[c]/=a;return r}function Ut(n,e,t){const i=new vw(n);return e&&(i.wrapS=ol,i.wrapT=ol),t&&(i.colorSpace=ci),i.anisotropy=8,i.needsUpdate=!0,i}function Em(n){return n.getContext("2d")}function Gt(n,e,t){const i=n.canvas2d(e,e),r=Em(i),s=r.createImageData(e,e);for(let o=0;o<e;o+=1)for(let a=0;a<e;a+=1){const l=o*e+a,c=t(l,a,o);s.data[l*4]=Math.max(0,Math.min(255,c[0]*255)),s.data[l*4+1]=Math.max(0,Math.min(255,c[1]*255)),s.data[l*4+2]=Math.max(0,Math.min(255,c[2]*255)),s.data[l*4+3]=255}return r.putImageData(s,0,0),i}function h3(n){const t=ni(512,3,4,11),i=ni(512,64,2,12),r=ni(512,4,4,13),s=new Float32Array(512*512);for(let l=0;l<512;l+=1)for(let c=0;c<512;c+=1){const u=l*512+c,h=Math.sin(l/512*Math.PI*2*9+(t[u]-.5)*26);s[u]=.5+h*.24*Math.max(.1,r[u]*2.6-.75)+(i[u]-.5)*.3}const o=Gt(n,512,l=>{const c=.62+(s[l]-.5)*.3+(r[l]-.5)*.35,u=i[l]>.83?.22:0;return[.86*c+u,.78*c+u,.6*c+u]}),a=Gt(n,512,l=>[s[l],s[l],s[l]]);return{map:Ut(o,!0,!0),bump:Ut(a,!0,!1)}}function Tm(n){const t=ni(512,4,6,21),i=ni(512,5,4,22),r=ni(512,32,3,23),s=Gt(n,512,a=>{const l=.35+t[a]*.95-Math.max(0,r[a]-.6)*1.4,c=Math.min(1,Math.max(0,(i[a]-.54)*4))*r[a],u=Math.min(1,Math.max(0,(.44-i[a])*4))*r[a];return[l*(.56+c*.3-u*.12),l*(.52-c*.06+u*.06),l*(.5+c*.04-u*.18)]}),o=Gt(n,512,a=>{const l=t[a]*.8+.2-Math.max(0,r[a]-.58)*1.6;return[l,l,l]});return{map:Ut(s,!0,!0),bump:Ut(o,!0,!1)}}function bM(n){const t=ni(256,8,3,31),i=256/16,r=(a,l)=>{const c=Math.floor(l/i),u=(a+c%2*i*.5)%i-i/2,h=l%i-i/2;return Math.max(0,1-Math.hypot(u,h)/(i*.46))},s=Gt(n,256,(a,l,c)=>{const u=.55+r(l,c)*.4+(t[a]-.5)*.4;return[u,u,u]}),o=Gt(n,256,(a,l,c)=>{const u=r(l,c)*.8+t[a]*.2;return[u,u,u]});return{map:Ut(s,!0,!0),bump:Ut(o,!0,!1)}}function f3(n){const t=ni(256,6,4,41),i=(o,a,l)=>{const c=Math.abs(a/256-.5)*2,u=Math.max(0,1-c*9),h=Math.sin(l/256*Math.PI*2*9+c*5)*.5+.5;return .4+u*.4+h*c*.35+(t[o]-.5)*.4},r=Gt(n,256,(o,a,l)=>{const c=.45+i(o,a,l)*.65;return[c,c,c*.92]}),s=Gt(n,256,(o,a,l)=>{const c=i(o,a,l);return[c,c,c]});return{map:Ut(r,!0,!0),bump:Ut(s,!0,!1)}}function d3(n){const t=ni(256,8,4,45),i=a=>Math.pow(Math.abs(Math.cos(a/256*Math.PI*16)),7),r=(a,l,c)=>{const u=c/256,h=Math.max(0,1-Math.abs(u-.2-.07*Math.sin(l/256*Math.PI*8))*16),f=Math.max(0,1-Math.abs(u-.72)*14);return .16+i(l)*.3*Math.min(1,u*3)+h*.65+f*.5+(t[a]-.5)*.3},s=Gt(n,256,(a,l,c)=>{const u=r(a,l,255-c);return[u*1.05,u*.9,u*1.15]}),o=Gt(n,256,(a,l)=>{const c=.3+i(l)*.5+t[a]*.2;return[c,c,c]});return{map:Ut(s,!0,!0),bump:Ut(o,!0,!1)}}function p3(n){const t=ni(128,8,3,51),i=o=>Math.pow(Math.abs(Math.sin(o/128*Math.PI*4)),.6),r=Gt(n,128,(o,a,l)=>{const c=.42+i(l)*.5+(t[o]-.5)*.25;return[c,c,c]}),s=Gt(n,128,(o,a,l)=>{const c=i(l)*.85+t[o]*.15;return[c,c,c]});return{map:Ut(r,!0,!0),bump:Ut(s,!0,!1)}}function m3(n){const t=RM(256,9,61),i=ni(256,8,3,62),r=Gt(n,256,o=>{const a=Math.max(0,1-t[o]*5),l=.7+i[o]*.6;return[(.24+a*.55)*l,(.33+a*.55)*l,(.17+a*.24)*l]}),s=Gt(n,256,o=>{const a=Math.min(1,t[o]*3)*.7+i[o]*.3;return[a,a,a]});return{map:Ut(r,!0,!0),bump:Ut(s,!0,!1)}}function g3(n){const t=Gt(n,128,(i,r,s)=>{let o=0;for(const[a,l,c]of[[.14,.25,.12],[.86,.25,.12],[.07,.75,.08],[.93,.75,.08],[.23,.72,.07],[.77,.72,.07]])o+=Math.pow(Math.max(0,1-Math.hypot(r/128-a,(s/128-l)*1.4)/c),.8);return[o,o,o]});return Ut(t,!0,!0)}function v3(n){const i=(o,a)=>{const l=Math.floor(a/16),c=(o+l%2*16*.5)%16-16/2;return Math.min(1,Math.hypot(c,a%16)/16)},r=Gt(n,128,(o,a,l)=>{const c=.55+i(a,l)*.45;return[c,c,c]}),s=Gt(n,128,(o,a,l)=>{const c=1-i(a,l);return[c,c,c]});return{map:Ut(r,!0,!0),bump:Ut(s,!0,!1)}}function x3(n){const t=ni(256,6,5,95),i=Gt(n,256,(s,o,a)=>{const l=Math.abs(o/256-.5)*2,c=1-a/256,u=Math.max(0,1-Math.hypot((l-.3)*2.4,(c-.72)*4.5))*.75,h=.12+t[s]*.16+u*.62;return[h*.82,h*.98,h*1.12]}),r=Gt(n,256,s=>[t[s],t[s],t[s]]);return{map:Ut(i,!1,!0),bump:Ut(r,!1,!1)}}function _3(n){const t=ni(128,8,3,71),i=(o,a)=>.5+.25*Math.sin(o/128*Math.PI*32)+.25*Math.sin(a/128*Math.PI*32),r=Gt(n,128,(o,a,l)=>{const c=.8+i(a,l)*.05+(t[o]-.5)*.35;return[c,c,c]}),s=Gt(n,128,(o,a,l)=>{const c=i(a,l);return[c,c,c]});return{map:Ut(r,!0,!0),bump:Ut(s,!0,!1)}}function M3(n){const t=ni(256,4,5,81),i=(o,a)=>.5+.5*Math.sin(a/256*Math.PI*24+t[o]*9),r=Gt(n,256,(o,a)=>{const l=.45+i(o,a)*.3+t[o]*.4;return[.72*l,.6*l,.46*l]}),s=Gt(n,256,(o,a)=>{const l=i(o,a);return[l,l,l]});return{map:Ut(r,!0,!0),bump:Ut(s,!0,!1)}}function RM(n,e,t){const i=mi(t),r=new Float32Array(e*e),s=new Float32Array(e*e);for(let a=0;a<r.length;a+=1)r[a]=i(),s[a]=i();const o=new Float32Array(n*n);for(let a=0;a<n;a+=1)for(let l=0;l<n;l+=1){const c=l/n*e,u=a/n*e,h=Math.floor(c),f=Math.floor(u);let m=9,g=9;for(let M=-1;M<=1;M+=1)for(let v=-1;v<=1;v+=1){const d=(f+M+e)%e*e+(h+v+e)%e,x=Math.hypot(h+v+r[d]-c,f+M+s[d]-u);x<m?(g=m,m=x):x<g&&(g=x)}o[a*n+l]=g-m}return o}function y3(n){const t=RM(256,6,91),i=Gt(n,256,r=>{const s=Math.pow(Math.max(0,1-t[r]*1.5),2.2);return[s,s,s]});return Ut(i,!0,!1)}function S3(n){const t=n.canvas2d(128,128),i=Em(t);i.clearRect(0,0,128,128),i.strokeStyle="#d9c9a0",i.lineWidth=7,i.beginPath();for(let r=-1;r<=2;r+=1)i.moveTo(r*64-64,-64),i.lineTo(r*64+128,128),i.moveTo(r*64+128,-64),i.lineTo(r*64-64,128);return i.stroke(),Ut(t,!0,!0)}function El(n){const t=n.canvas2d(128,128),i=Em(t),r=i.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return r.addColorStop(0,"rgba(255, 255, 255, 1)"),r.addColorStop(.25,"rgba(255, 255, 255, 0.45)"),r.addColorStop(.6,"rgba(255, 255, 255, 0.1)"),r.addColorStop(1,"rgba(255, 255, 255, 0)"),i.fillStyle=r,i.fillRect(0,0,128,128),Ut(t,!1,!0)}function w3(n){const e=Gt(n,128,(t,i,r)=>{const s=Math.sin(i/127*Math.PI),o=s*s*Math.pow(1-r/127,1.4)*Math.min(1,r/40);return[o,o,o]});return Ut(e,!1,!0)}function Kt(n,e,t){const i=n.index?n.toNonIndexed():n,r=i.attributes.position.count,s=new Float32Array(r*3),o=new Ge(e),a=new Ge(t??e),l=new Ge;i.computeBoundingBox();const c=i.boundingBox?i.boundingBox.min.y:0,u=i.boundingBox?Math.max(1e-4,i.boundingBox.max.y-c):1;for(let h=0;h<r;h+=1)l.copy(o).lerp(a,(i.attributes.position.getY(h)-c)/u),s[h*3]=l.r,s[h*3+1]=l.g,s[h*3+2]=l.b;return i.setAttribute("color",new An(s,3)),i}function or(n){return u3(n.map(e=>e.index?e.toNonIndexed():e))}function tn(n,e,t,i,r=1){const s=new vm(n.map(f=>new N(f[0],f[1],f[2]))),o=s.computeFrenetFrames(i,!1),a=[],l=[],c=[],u=new N;for(let f=0;f<=i;f+=1){const m=f/i;s.getPoint(m,u);const g=m*(e.length-1),M=Math.min(e.length-2,Math.floor(g)),v=e[M]+(e[M+1]-e[M])*(g-M),d=o.normals[f],x=o.binormals[f];for(let _=0;_<=t;_+=1){const y=_/t*Math.PI*2,w=Math.cos(y)*v,E=Math.sin(y)*v;if(a.push(u.x+d.x*w+x.x*E,u.y+d.y*w+x.y*E,u.z+d.z*w+x.z*E),l.push(_/t,m*r),f<i&&_<t){const p=f*(t+1)+_;c.push(p,p+t+1,p+1,p+1,p+t+1,p+t+2)}}}const h=new Ot;return h.setAttribute("position",new at(a,3)),h.setAttribute("uv",new at(l,2)),h.setIndex(c),h.computeVertexNormals(),h}function Ts(n,e=18,t=12){const i=mi(n),r=new vn(1,e,t);r.rotateX(Math.PI/2);const s=r.attributes.position,o=r.attributes.uv,a=Array.from({length:7},()=>({x:(i()-.5)*5,y:(i()-.5)*5,z:(i()-.5)*5,o:i()*6.3,a:.05+i()*.09}));for(let l=0;l<s.count;l+=1){const c=s.getX(l),u=s.getY(l),h=s.getZ(l);let f=1;for(const m of a)f+=m.a*(1-2*Math.abs(Math.sin(c*m.x+u*m.y+h*m.z+m.o)));s.setXYZ(l,c*f,u*f*.86,h*f),o.setXY(l,c*.75+u*.4,h*.75+u*.4)}return r.computeVertexNormals(),r}function nf(n,e){const t=mi(n),i=tn([[0,0,0],[.05,.3,.04],[-.04,.65,0],[0,.97,.03]],[.09,.07,.05,.02],5,7,6),r=[Kt(i,4868636,10130484)];for(let s=0;s<e;s+=1){const o=.1+s/e*.86,a=s*2.4+t()*.7,l=(2.1-o*.9)*(.8+t()*.4),c=.12+t()*.05,u=[],h=[],f=[];for(let M=0;M<=4;M+=1){const v=M/4,d=l*v,x=o+(.13*Math.sin(v*2.6)-.07*v*v),_=c*Math.sin(Math.PI*(.1+v*.88))+.008,y=.5*Math.sin(v*3+s);for(const w of[-1,1])u.push(Math.cos(a)*d-Math.sin(a)*_*w,x+y*_*w*.08,Math.sin(a)*d+Math.cos(a)*_*w),h.push(w<0?0:1,v*1.6);if(M<4){const w=M*2;f.push(w,w+1,w+2,w+1,w+3,w+2)}}const m=new Ot;m.setAttribute("position",new at(u,3)),m.setAttribute("uv",new at(h,2)),m.setIndex(f),m.computeVertexNormals();const g=new Ge(4147734).lerp(new Ge(12622388),Math.min(1,o*.85+t()*.25));r.push(Kt(m,g.getHex()))}return or(r)}function E3(n,e){const t=mi(n),i=[];for(let r=0;r<e;r+=1){const s=t()*Math.PI*2,o=Math.cos(s)*t()*.5,a=Math.sin(s)*t()*.5,l=.55+t()*.45,c=.25+t()*.45,u=new bi(.075,l,1,3);u.translate(0,l/2,0);const h=u.attributes.position;for(let f=0;f<h.count;f+=1){const m=h.getY(f)/l;h.setXYZ(f,h.getX(f)*(1-m*.8),h.getY(f),m*m*c)}u.rotateY(s),u.translate(o,0,a),u.computeVertexNormals(),i.push(Kt(u,2904112,8824912))}return or(i)}class T3{constructor(e,t){this.mood="away",this.x=0,this.z=0,this.cut=0,this.target=-1,this.wait=10,this.heading=0,this.vx=0,this.vz=0,this.roll=0,this.step=0,this.tick=0,this.lost=0,this.group=new Vt,this.body=new Vt,this.legs=[],this.claws=[];const i=Tm(e),r=bM(e),s=new Lt({color:16738890,map:i.map,bumpMap:r.bump,bumpScale:2.2,roughness:.45,envMapIntensity:1.4,emissive:6951944,emissiveIntensity:.9}),o=new Lt({color:14833724,map:r.map,bumpMap:r.bump,bumpScale:1,roughness:.55,emissive:4853766,emissiveIntensity:.7}),a=new Lt({color:16770760,map:r.map,roughness:.35,emissive:5583650}),l=new Lt({color:2098180,map:r.map,emissive:16733288,emissiveIntensity:2.6}),c=(u,h,f,m=0,g=0,M=0)=>{const v=new Nt(u,h);return v.position.set(m,g,M),v.castShadow=!0,v.receiveShadow=!0,f.add(v),v};this.group.add(this.body),t.add(this.group),c(Ts(12,20,12),s,this.body,0,.62,0).scale.set(1.05,.5,.78);for(let u=0;u<7;u+=1)c(new Gs(.09,.26,6),a,this.body,(u-3)*.27,.98-Math.abs(u-3)*.05,-.12+Math.abs(u-3)*.05);for(const u of[-1,1]){c(new rr(.045,.06,.34,7),o,this.body,u*.26,1,.6),c(new vn(.11,10,8),l,this.body,u*.26,1.2,.62);for(let m=0;m<4;m+=1){const g=new Vt;g.position.set(u*.78,.55,.32-m*.28),g.rotation.y=u*(.45-m*.32),this.body.add(g),c(tn([[0,0,0],[u*.6,.38,0],[u*1,.05,0],[u*1.32,-.55,0]],[.13,.11,.08,.02],7,12),o,g),this.legs.push({hip:g,side:u,phase:m*1.6+(u>0?Math.PI:0)})}const h=new Vt;h.position.set(u*.7,.6,.5),this.body.add(h),c(tn([[0,0,0],[u*.45,.1,.3],[u*.3,.1,.78]],[.15,.17,.15],9,10),o,h),c(tn([[u*.3,.1,.72],[u*.46,.12,1.1],[u*.24,.1,1.62]],[.2,.27,.04],10,10),s,h);const f=new Vt;f.position.set(u*.26,.1,.92),h.add(f),c(tn([[0,0,0],[-u*.2,0,.28],[-u*.06,0,.7]],[.12,.1,.03],8,8),a,f),this.claws.push({arm:h,finger:f,side:u})}this.group.scale.setScalar(1.2),this.group.visible=!1}reset(){this.mood="away",this.wait=6,this.target=-1,this.cut=0,this.group.visible=!1}get active(){return this.mood==="walk"||this.mood==="snip"}toss(e,t,i){if(!this.active)return!1;const r=Math.hypot(this.x-e,this.z-t)||.01;return r>3.3?!1:(this.vx=(this.x-e)/r*11,this.vz=(this.z-t)/r*11,this.mood="tossed",this.wait=2.4,this.cut=0,i.tossed(),!0)}spotAt(e){const t=e.mouth+Math.PI*.42;return{x:e.x+Math.sin(t)*(xt+1.5),z:e.z+Math.cos(t)*(xt+1.5)}}update(e,t,i,r,s,o){if(this.tick-=e,this.mood==="away"){if(!i||(this.wait-=e,this.wait>0))return;const a=t.map((f,m)=>({p:f,i:m})).filter(f=>f.p.closed);if(a.length===0)return;const l=a[Math.floor(Math.random()*a.length)];this.target=l.i;const c=this.spotAt(l.p),u=Math.hypot(c.x,c.z)||1,h=Math.atan2(c.x,c.z)+(l.i===0?-.36:.36);this.x=Math.sin(h)*Math.min(52,u+14),this.z=Math.cos(h)*Math.min(52,u+14),this.heading=h+Math.PI,this.mood="walk",this.lost=0,this.cut=0,o.sets(l.p,Ea[l.i])}else if(this.mood==="walk"){const a=t[this.target];if(!a.closed){this.leave();return}const l=this.spotAt(a);this.go(e,l.x,l.z,2.7),this.lost+=e,(Math.hypot(l.x-this.x,l.z-this.z)<.7||this.lost>14&&Math.hypot(a.x-this.x,a.z-this.z)<xt+2.4)&&(this.mood="snip")}else if(this.mood==="snip"){const a=t[this.target];if(!a.closed){this.leave();return}this.heading=Is(this.heading,Math.atan2(a.x-this.x,a.z-this.z),e*5),this.cut+=e/r,this.tick<=0&&(this.tick=.85,o.snips()),this.cut>=1&&(o.cuts(a),this.leave())}else if(this.mood==="tossed")this.wait-=e,this.x+=this.vx*e,this.z+=this.vz*e,this.vx*=Math.max(0,1-e*2.4),this.vz*=Math.max(0,1-e*2.4),this.wait<=0&&this.leave();else{const a=Math.hypot(this.x,this.z)||1;this.go(e,this.x/a*60,this.z/a*60,5),a>53&&(this.mood="away",this.wait=s)}}leave(){this.mood="leave",this.cut=0,this.target=-1}go(e,t,i,r){const s=Math.atan2(t-this.x,i-this.z);this.heading=Is(this.heading,s,e*3),this.x+=Math.sin(s)*r*e,this.z+=Math.cos(s)*r*e,this.step+=e*r*3.4;for(const o of er){const a=this.x-o.x,l=this.z-o.z,c=Math.hypot(a,l)||.01;c<o.r+1.2&&(this.x=o.x+a/c*(o.r+1.2),this.z=o.z+l/c*(o.r+1.2))}}hide(){this.mood="away",this.group.visible=!1}draw(e,t){if(this.group.visible=this.mood!=="away",!this.group.visible)return;const i=this.mood==="tossed";this.roll+=((i?Math.min(1,(2.4-this.wait)*3)*Math.PI:0)-this.roll)*Math.min(1,e*11);const r=i?Math.max(0,Math.sin(Math.min(1,(2.4-this.wait)*1.6)*Math.PI))*2.4+.9:0;this.group.position.set(this.x,pt(this.x,this.z)+r,this.z),this.group.rotation.y=this.heading,this.body.rotation.z=this.roll,this.body.position.y=this.mood==="walk"?Math.abs(Math.sin(this.step))*.07:0;for(const o of this.legs){const a=i?Math.sin(t*19+o.phase)*.5:Math.sin(this.step+o.phase)*.3;o.hip.rotation.z=o.side*Math.max(-.1,a)*.7,o.hip.rotation.x=a*.3}const s=this.mood==="snip";for(const o of this.claws){const a=s?Math.max(0,Math.sin(t*7.4+(o.side>0?Math.PI:0))):.25;o.finger.rotation.y=o.side*a*.7,o.arm.rotation.y=o.side*(s?-.12:.2)+Math.sin(t*2+o.side)*.08,o.arm.rotation.x=s?-.14-a*.16:0}}}function A3(n,e){const t=_3(n),i=(L,I,V=0)=>new Lt({color:L,map:t.map,bumpMap:t.bump,bumpScale:.2,roughness:I,metalness:V,envMapIntensity:1.4}),r=i(2572364,.6),s=i(15761466,.55),o=i(15909692,.32,.35),a=i(15761466,.45),l=i(12109e3,.3,.85),c=i(13209450,.7),u=new Lt({color:666160,roughness:.08,metalness:.2,map:t.map,emissive:3116944,emissiveIntensity:.35}),h=new Lt({color:3811856,map:t.map,emissive:16762984,emissiveIntensity:2.6,roughness:.2}),f=i(10121280,.8),m=new Vt,g=new Vt;m.add(g),e.add(m);const M=(L,I,V,P=0,H=0,X=0)=>{const U=new Nt(L,I);return U.position.set(P,H,X),U.castShadow=!0,U.receiveShadow=!0,V.add(U),U};M(tn([[0,0,-.62],[0,.02,-.2],[0,.05,.25],[0,.04,.62]],[.2,.27,.36,.16],14,12),r,g).scale.set(1.18,.86,1),M(new Ba(.29,.055,8,22),s,g,0,.01,-.24).scale.set(1.18,.9,1);for(const L of[-1,1])M(new Tu(.16,.72,6,14).rotateX(Math.PI/2),o,g,L*.18,.4,.04),M(new rr(.06,.06,.16,10).rotateX(Math.PI/2),l,g,L*.18,.4,.58),M(tn([[L*.18,.42,.62],[L*.34,.4,.75],[L*.24,.12,.98]],[.035,.035,.035],6,10),a,g),M(new Bs(.07,.05,.7),s,g,L*.3,.27,.12);M(new Bs(.56,.05,.09),l,g,0,.5,.2);const v=new Vt;v.position.set(0,.1,.84),g.add(v),M(new vn(.23,18,14),r,v),M(new vn(.19,14,10),c,v,0,-.03,.08),M(new Tu(.09,.2,6,12).rotateZ(Math.PI/2),u,v,0,.05,.2),M(new Ba(.235,.03,6,20),s,v).rotation.x=.35;const d=[-1,1].map(L=>{const I=new Vt;I.position.set(L*.16,0,-.6),g.add(I),M(tn([[0,0,0],[0,0,-.3],[0,0,-.6]],[.15,.13,.1],10,6),r,I);const V=new Vt;V.position.z=-.58,I.add(V),M(tn([[0,0,0],[0,0,-.26],[0,0,-.5]],[.1,.1,.07],10,6),r,V),M(new Ba(.1,.03,6,14),s,V,0,0,-.3);const P=new Vt;P.position.z=-.5,V.add(P);const H=new Go;return H.moveTo(-.08,.05),H.lineTo(-.2,-.72),H.quadraticCurveTo(0,-.62,.2,-.72),H.lineTo(.08,.05),H.closePath(),M(new $u(H,{depth:.03,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:1}).rotateX(Math.PI/2),a,P),{hip:I,knee:V,fin:P,side:L}}),x=new Vt;x.position.set(-.36,.05,.42),g.add(x),M(tn([[0,0,0],[-.28,-.05,-.18],[-.32,-.08,-.52]],[.12,.09,.07],9,8),r,x),M(new vn(.085,10,8),a,x,-.32,-.08,-.58);const _=new Vt;_.position.set(.36,.05,.42),g.add(_),M(tn([[0,0,0],[.24,-.02,.2],[.2,0,.56]],[.12,.09,.07],9,8),r,_),M(new vn(.09,10,8),a,_,.2,0,.6),M(tn([[.22,.02,-.5],[.2,.02,.6],[.2,.04,1.35],[.05,.06,1.72],[-.2,.06,1.62],[-.2,.04,1.4]],[.04,.042,.04,.036,.032,.03],7,30,4),f,_);const y=M(new vn(.15,14,10),h,_,-.2,-.02,1.26);y.castShadow=!1,M(new rr(.06,.13,.09,10),l,_,-.2,.14,1.26),g.scale.setScalar(1.32);const w=new Sl(16761466,34,18,1.45);e.add(w);const E=new iE(16769712,120,24,.44,.75,1.5);e.add(E,E.target);const p=new N;let S=0,R=0,b=0;return{group:m,lantern:w,beam:E,lampAt:p,update(L,I){const V=I.kicking?19:2.4+I.speed*6.5;S+=L*V;const P=I.kicking?.62:.14+I.speed*.3;for(const X of d){const U=Math.sin(S+(X.side>0?Math.PI:0)),G=Math.sin(S-.9+(X.side>0?Math.PI:0));X.hip.rotation.x=U*P*.8,X.knee.rotation.x=G*P*.7-P*.3,X.fin.rotation.x=Math.sin(S-1.7+(X.side>0?Math.PI:0))*P*1.3}R+=(Math.max(-.5,Math.min(.5,I.turning*.12))-R)*Math.min(1,L*7),b+=((I.speed>.1?.04:-.24)-b)*Math.min(1,L*3),g.rotation.set(b,0,R+Math.sin(S)*.05),g.position.y=Math.sin(I.time*1.3)*.09,v.rotation.y=Math.sin(I.time*.7)*.14,_.rotation.set(-.1-I.ringing*.35*Math.sin(I.ringing*26),Math.sin(I.time*1.1)*.05+I.ringing*.3,0),x.rotation.y=Math.sin(S*.5)*.16,h.emissiveIntensity=1.9+I.ringing*1.5,m.updateMatrixWorld(!0),y.getWorldPosition(p),w.position.set(p.x,p.y+2.4,p.z),E.position.copy(p);const H=m.rotation.y;E.target.position.set(p.x+Math.sin(H)*9,p.y-3.4,p.z+Math.cos(H)*9)}}}const b3=`
varying vec2 vAt;
void main() { vAt = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,R3=`
uniform vec3 uColor;
uniform float uOpacity;
uniform float uTurn;
uniform float uBeads;
varying vec2 vAt;
void main() {
  float r = length(vAt);
  float line = smoothstep(0.955, 0.985, r) * (1.0 - smoothstep(0.988, 1.0, r));
  float haze = pow(smoothstep(0.6, 0.99, r), 4.0) * (1.0 - smoothstep(0.985, 1.0, r)) * 0.09;
  float bead = 0.35 + 0.65 * smoothstep(-0.25, 0.45, sin(atan(vAt.y, vAt.x) * uBeads + uTurn));
  gl_FragColor = vec4(uColor * (line * (uBeads > 0.5 ? bead : 1.0) + haze) * uOpacity, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function ao(n,e,t=0){const i={uColor:{value:new Ge(e)},uOpacity:{value:0},uTurn:{value:0},uBeads:{value:t}},r=new wn({uniforms:i,vertexShader:b3,fragmentShader:R3,transparent:!0,blending:Pi,depthWrite:!1,depthTest:!1,side:rn}),s=new Nt(new Ml(.58,1,96).rotateX(-Math.PI/2),r);return s.visible=!1,s.renderOrder=3,n.add(s),{mesh:s,opacity:i.uOpacity,turn:i.uTurn,age:1}}const ev=new N(0,1,0);function Ta(n,e,t,i,r=i,s=0){const o=new N(pt(e-.6,t)-pt(e+.6,t),1.2,pt(e,t-.6)-pt(e,t+.6)).normalize(),a=new pi().setFromUnitVectors(ev,o).multiply(new pi().setFromAxisAngle(ev,s));return n.compose(new N(e,pt(e,t)+.09,t),a,new N(i,1,r))}class C3{constructor(e,t,i){this.matrix=new vt,this.used=0,this.most=i,this.material=CM(e),this.mesh=new hs(new bi(1,1).rotateX(-Math.PI/2),this.material,i),this.mesh.frustumCulled=!1,this.mesh.renderOrder=-1,t.add(this.mesh)}begin(){this.used=0}put(e,t,i,r=i,s=0){this.used>=this.most||i<=0||(this.mesh.setMatrixAt(this.used,Ta(this.matrix,e,t,i,r,s)),this.used+=1)}end(e){this.material.opacity=e?.42:.85,this.mesh.count=this.used,this.mesh.instanceMatrix.needsUpdate=!0}}function CM(n){return new Li({map:El(n),color:2574,transparent:!0,opacity:.6,depthWrite:!1})}const mr=40,rf=.23,Si=12,gr=Math.atan2(bt.x,bt.z);class P3{constructor(e,t){this.mood="den",this.x=bt.x,this.z=bt.z,this.held=null,this.warning=0,this.y=0,this.heading=gr+Math.PI,this.wait=0,this.rest=0,this.rethink=0,this.prey=null,this.atDiver=!1,this.net=-1,this.lastNet=-1,this.grudge=0,this.heardFor=0,this.heardX=0,this.heardZ=0,this.speed=0,this.wave=0,this.group=new Vt,this.head=new Vt,this.jaw=new Vt,this.spine=[],this.side=new N,this.along=new N,this.point=new N;const i=m3(e);i.map.repeat.set(2,1),i.bump.repeat.set(2,1);const r=g3(e);r.repeat.set(1,4);const s=new Lt({map:i.map,bumpMap:i.bump,bumpScale:1.6,roughness:.36,envMapIntensity:1.6,side:rn,emissive:16736120,emissiveMap:r,emissiveIntensity:1});this.skin=s;const o=new Lt({color:10500682,map:i.bump,roughness:.4}),a=new Lt({color:16052186,map:i.bump,roughness:.35,emissive:6314568});this.eye=new Lt({color:1054720,map:i.bump,emissive:14090042,emissiveIntensity:3});const l=(mr+1)*(Si+1);this.body=new Ot,this.body.setAttribute("position",new An(new Float32Array(l*3),3).setUsage(Xc));const c=new Float32Array(l*2),u=[];for(let m=0;m<=mr;m+=1){for(let g=0;g<=Si;g+=1){const M=m*(Si+1)+g;c[M*2]=g/Si,c[M*2+1]=m/mr*5,m<mr&&g<Si&&u.push(M,M+1,M+Si+1,M+1,M+Si+2,M+Si+1)}this.spine.push(new N)}this.body.setAttribute("uv",new An(c,2)),this.body.setIndex(u);const h=new Nt(this.body,s);h.castShadow=!0,h.receiveShadow=!0,h.frustumCulled=!1,this.group.add(h);const f=(m,g,M,v=0,d=0,x=0)=>{const _=new Nt(m,g);return _.position.set(v,d,x),_.castShadow=!0,M.add(_),_};f(tn([[0,.02,-.35],[0,.14,.05],[0,.12,.5],[0,.05,1.02]],[.4,.46,.33,.13],14,12,.6),s,this.head).scale.y=.85,this.head.add(this.jaw),this.jaw.position.set(0,-.1,.05),f(tn([[0,-.06,-.1],[0,-.1,.4],[0,-.04,.92]],[.33,.24,.1],12,10,.5),s,this.jaw).scale.y=.6,f(new vn(.2,10,8),o,this.head,0,-.03,.42).scale.set(1,.5,2);for(let m=0;m<6;m+=1){const g=.42+m*.1;for(const M of[-1,1])f(new Gs(.028,.16,5).rotateX(Math.PI),a,this.head,M*(.25-m*.03),-.06,g),f(new Gs(.026,.14,5),a,this.jaw,M*(.22-m*.028),.06,g-.05)}for(const m of[-1,1])f(new vn(.075,12,10),this.eye,this.head,m*.25,.32,.42).castShadow=!1;this.head.scale.setScalar(1.15),this.group.add(this.head),t.add(this.group),this.reset()}reset(){this.held=null,this.prey=null,this.hide(14),this.grudge=0,this.heardFor=0,this.warning=0,this.net=-1,this.lastNet=-1}get hunting(){return this.mood!=="den"&&this.mood!=="slip"}get pen(){return this.hunting?this.net:-1}get threatening(){return this.mood==="coil"||this.mood==="strike"}hear(e,t){this.heardFor=9,this.heardX=e,this.heardZ=t,this.mood==="den"&&(this.wait=Math.min(this.wait,2.5))}dazzle(e,t,i,r){return!this.hunting||this.mood==="flee"||Math.hypot(this.x-e,this.z-t)>i?!1:(this.letGo(r),this.mood="flee",this.warning=0,this.net>=0&&(this.lastNet=this.net,this.net=-1),!0)}letGo(e){const t=this.held;this.held=null,this.prey=null,t&&(t.state="free",t.panic=1.2,t.stirred=9,e.drops(t))}hide(e){this.mood="den",this.wait=e,this.x=bt.x+Math.sin(gr)*5,this.z=bt.z+Math.cos(gr)*5,this.heading=gr+Math.PI,this.speed=0,this.y=pt(bt.x,bt.z)+1.1,this.spine.forEach((t,i)=>t.set(this.x+Math.sin(gr)*i*rf,this.y,this.z+Math.cos(gr)*i*rf))}pick(e){let t=-1/0;const i=this.prey;this.prey=null;for(const r of e.flock.horses){if(r.state!=="free")continue;let s=12;for(const l of e.flock.horses)l!==r&&l.state==="free"&&(s=Math.min(s,Math.hypot(l.x-r.x,l.z-r.z)));const o=Math.min(16,Math.hypot(r.x-e.diverX,r.z-e.diverZ));let a=s*.8+o*.7-Math.hypot(r.x-this.x,r.z-this.z)*.4;e.flock.hidden(r)&&(a-=9),this.heardFor>0&&Math.hypot(r.x-this.heardX,r.z-this.heardZ)<14&&(a+=14),r===i&&(a+=2),r.numb>0&&(a+=10),a>t&&(t=a,this.prey=r)}}swim(e,t,i,r,s){return this.heading=Is(this.heading,Math.atan2(t-this.x,i-this.z),s*e),this.speed+=(r-this.speed)*Math.min(1,e*4),this.x+=Math.sin(this.heading)*this.speed*e,this.z+=Math.cos(this.heading)*this.speed*e,Math.hypot(t-this.x,i-this.z)}update(e,t,i){var s;this.heardFor=Math.max(0,this.heardFor-e),this.rest=Math.max(0,this.rest-e);const r=Math.hypot(t.diverX-this.x,t.diverZ-this.z);if(this.mood==="den")t.awake&&(this.wait-=e),t.ramming&&(this.wait=Math.min(this.wait,4)),this.wait<=0&&(t.flock.count("free")>0||t.ramming)&&(this.mood="prowl",this.rest=1.5,this.rethink=0,i.leaves());else if(this.mood==="prowl"){if(this.rethink-=e,t.ramming&&t.pens.every(a=>a.closed)){this.stalkNet(e,t,i),this.clear(t),this.follow(e);return}if(this.net=-1,(this.rethink<=0||!this.prey||this.prey.state!=="free")&&(this.pick(t),this.rethink=1.6),this.grudge=r<6.5?this.grudge+e:Math.max(0,this.grudge-e*.5),!this.prey){this.mood="flee";return}const o=this.swim(e,this.prey.x,this.prey.z,5.2*t.pace,2.6);this.rest<=0&&this.grudge>1.6&&r<7.5?(this.atDiver=!0,this.coil(t,i)):this.rest<=0&&o<6.2&&(this.atDiver=!1,this.coil(t,i))}else if(this.mood==="coil"){if(this.wait-=e,this.warning=1,t.diverKicking&&r<3){this.warning=0,this.settle(5),i.parried(),this.clear(t),this.follow(e);return}const o=this.net>=0?t.pens[this.net]:this.prey,a=this.atDiver||!o?t.diverX:o.x,l=this.atDiver||!o?t.diverZ:o.z;this.speed+=(.7-this.speed)*Math.min(1,e*6),this.wait>.2&&(this.heading=Is(this.heading,Math.atan2(a-this.x,l-this.z),5*e)),this.x+=Math.sin(this.heading)*this.speed*e,this.z+=Math.cos(this.heading)*this.speed*e,this.wait<=0&&(this.mood="strike",this.wait=.6,this.speed=15.5,i.strikes())}else if(this.mood==="strike"){this.wait-=e,this.warning=Math.max(0,this.warning-e*3),this.x+=Math.sin(this.heading)*this.speed*e,this.z+=Math.cos(this.heading)*this.speed*e;const o=this.x+Math.sin(this.heading)*.9,a=this.z+Math.cos(this.heading)*.9;if(t.jellies.touching(o,a,.5))this.stun(i);else if(this.net>=0&&Math.hypot(this.x-t.pens[this.net].x,this.z-t.pens[this.net].z)<xt+1.7){const l=t.pens[this.net];this.settle(2.8),i.rams(l),l.closed||(this.lastNet=this.net,this.net=-1)}else if(Math.hypot(t.diverX-o,t.diverZ-a)<1.6&&!t.diverKicking&&i.bites(this.x,this.z))this.settle(6);else for(const l of t.flock.horses)if(!(l.state!=="free"||Math.hypot(l.x-o,l.z-a)>1.45)){l.state="held",l.called=0,this.held=l,this.mood="carry",i.catches(l);break}this.mood==="strike"&&this.wait<=0&&this.settle(2.6)}else if(this.mood==="recoil")this.wait-=e,this.swim(e,this.x+Math.sin(this.heading+1.2)*5,this.z+Math.cos(this.heading+1.2)*5,3,1.6),this.wait<=0&&(this.mood="prowl",this.rethink=0);else if(this.mood==="carry"){if(t.diverKicking&&r<2.6){this.letGo(i),this.mood="flee";return}if(this.swim(e,bt.x,bt.z,ke.morayCarry*Math.sqrt(t.pace),2.6)<1.8){const o=this.held;this.held=null,o&&(o.state="gone",i.eats(o)),this.mood="slip",this.wait=1.8}}else this.mood==="stun"?(this.wait-=e,this.speed*=Math.max(0,1-e*5),this.heading+=Math.sin(this.wait*9)*e*1.4,this.wait<=0&&(this.mood="flee")):this.mood==="flee"?this.swim(e,bt.x,bt.z,9.5,4)<1.8&&(this.mood="slip",this.wait=1.6):this.slip(e,t.pace);(this.mood==="prowl"||this.mood==="coil"||this.mood==="carry")&&((s=t.jellies.touching(this.x,this.z,.3))!=null&&s.lit)&&this.stun(i),this.clear(t),this.follow(e),this.carry(e)}stun(e){this.letGo(e),this.mood="stun",this.wait=5,this.warning=0,this.net=-1,e.stung()}stalkNet(e,t,i){if(this.net<0){let o=1/0;t.pens.forEach((a,l)=>{const c=Math.hypot(a.x-this.x,a.z-this.z)+(l===this.lastNet?60:0)+Math.random()*40;c<o&&(o=c,this.net=l)}),this.lastNet=this.net}const r=t.pens[this.net],s=this.swim(e,r.x,r.z,5.6*t.pace,2.8);this.rest<=0&&s<xt+5.4&&(this.atDiver=!1,this.coil(t,i))}idle(e,t){this.warning=0,this.mood==="slip"?this.slip(e,1):this.mood!=="den"?this.swim(e,bt.x,bt.z,4,2.4)<1.8&&(this.mood="slip",this.wait=1.8):this.wait=11,this.around(t),this.follow(e),this.carry(e)}coil(e,t){this.mood="coil",this.wait=(this.net>=0?1.5:.95)/Math.sqrt(e.pace),t.coils(this.atDiver,this.net>=0)}settle(e){this.mood="recoil",this.wait=1.3,this.rest=e,this.grudge=0}slip(e,t){this.wait-=e,this.heading=Is(this.heading,gr,6*e),this.x+=Math.sin(gr)*6*e,this.z+=Math.cos(gr)*6*e,this.wait<=0&&this.hide(ke.morayRest/t)}clear(e){if(this.around(e.pens),!(this.mood!=="prowl"&&this.mood!=="carry"))for(const t of e.jellies.list){if(!t.live)continue;const i=this.x-t.x,r=this.z-t.z,s=Math.hypot(i,r)||.01,o=ke.jellyReach+1.2;s<o&&(this.x=t.x+i/s*o,this.z=t.z+r/s*o)}}around(e){const t=(i,r,s)=>{const o=this.x-i,a=this.z-r,l=Math.hypot(o,a)||.01;l<s&&(this.x=i+o/l*s,this.z=r+a/l*s)};for(const i of e)t(i.x,i.z,xt+1);for(const i of er)t(i.x,i.z,i.r+.6)}carry(e){if(!this.held)return;const t=this.held,i=Math.min(1,e*18);t.x+=(this.x+Math.sin(this.heading)*1.15-t.x)*i,t.z+=(this.z+Math.cos(this.heading)*1.15-t.z)*i,t.y+=(this.y+.1-t.y)*i,t.vx=0,t.vz=0,t.heading=this.heading+Math.PI/2+Math.sin(this.wave*3)*.4}follow(e){this.group.visible=this.mood!=="den";const i=(this.mood==="slip"||this.mood==="den"?pt(bt.x,bt.z):pt(this.x,this.z))+1.15;this.y+=(i+(this.mood==="coil"?.5:0)-this.y)*Math.min(1,e*5),this.wave+=e*(1.6+this.speed*.9);const r=this.spine[0];r.set(this.x,this.y,this.z);for(let l=1;l<=mr;l+=1){const c=this.spine[l],u=this.spine[l-1];this.along.subVectors(c,u);const h=this.along.length()||1;c.copy(u).addScaledVector(this.along,rf/h)}const s=this.body.attributes.position,o=this.mood==="coil"?.55:.3;for(let l=0;l<=mr;l+=1){const c=l/mr,u=this.spine[Math.max(0,l-1)],h=this.spine[Math.min(mr,l+1)];this.along.subVectors(u,h).normalize(),this.side.set(this.along.z,0,-this.along.x).normalize(),this.point.copy(this.spine[l]).addScaledVector(this.side,Math.sin(this.wave-l*.3)*o*Math.min(1,c*3));const f=.42*Math.min(1,.85+c*2)*Math.pow(1-c*.98,.55);for(let m=0;m<=Si;m+=1){const g=m/Si*Math.PI*2,M=Math.cos(g),v=m===0||m===Si?.3*Math.min(1,c*6)*(1-c*.7):0,d=Math.sin(g)*f*.82;s.setXYZ(l*(Si+1)+m,this.point.x+this.side.x*d,this.point.y+M*f+v,this.point.z+this.side.z*d)}}s.needsUpdate=!0,this.body.computeVertexNormals(),this.head.position.copy(r),this.head.rotation.set(this.mood==="coil"?-.12:0,this.heading,Math.sin(this.wave)*.05);const a=this.mood==="stun"?.7:this.mood==="coil"?.5:this.mood==="strike"?.8:this.mood==="carry"?.42:.12+Math.sin(this.wave*.7)*.06;this.jaw.rotation.x+=(a-this.jaw.rotation.x)*Math.min(1,e*12),this.skin.emissiveIntensity=this.mood==="stun"?.25+Math.random()*.8:2.1+Math.sin(this.wave*.8)*.5+this.warning*3,this.eye.emissiveIntensity=this.mood==="stun"?.3:2.4+this.warning*5}along01(e){return this.spine[Math.round(e*mr)]}get homeward(){return Math.hypot(this.x-bt.x,this.z-bt.z)}}dt.normal_fragment_maps+=`
if (!(dot(normal, normal) > 0.0001)) normal = vec3(0.0, 0.0, 1.0);
`;const L3=`
#include <begin_vertex>
#ifdef USE_INSTANCING
{
  vec3 root = instanceMatrix[3].xyz;
  float k = clamp(position.y, 0.0, 1.0);
  float phase = root.x * 0.16 + root.z * 0.13;
  vec3 lean = vec3(sin(uTime * 0.8 + phase + k * 2.6), 0.0, cos(uTime * 0.62 + phase * 1.3 + k * 2.1)) * k * k * vec3(1.15, 0.0, 0.8);
  lean.x += k * k * (0.7 + uSurge * (2.0 + sin(uTime * 1.7 + phase * 0.6) * 0.8));
  lean.z += k * k * uSurge * 1.1;
  vec2 away = root.xz - uFocus.xz;
  float near = 1.0 - smoothstep(0.4, 4.6, length(away));
  lean.xz += normalize(away + vec2(0.001)) * near * k * 2.6;
  lean *= SEA_BEND;
  transformed += inverse(mat3(instanceMatrix)) * lean;
}
#endif
`,I3=`
#include <project_vertex>
{
  vec4 seaPoint = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
    seaPoint = instanceMatrix * seaPoint;
  #endif
  vSea = (modelMatrix * seaPoint).xyz;
}
`,N3=`
#include <clipping_planes_fragment>
{
  vec3 line = uFocus - cameraPosition;
  float t = clamp(dot(vSea - cameraPosition, line) / dot(line, line), 0.0, 1.0);
  float gap = distance(vSea, cameraPosition + line * t);
  float keep = max(smoothstep(2.6, 7.0, gap), 1.0 - smoothstep(uFocus.y - 1.6, uFocus.y + 0.4, vSea.y));
  vec3 other = uHunter - cameraPosition;
  float along = clamp(dot(vSea - cameraPosition, other) / dot(other, other), 0.0, 1.0);
  float beside = distance(vSea, cameraPosition + other * along);
  keep = min(keep, max(0.38 + smoothstep(1.4, 4.2, beside), 1.0 - smoothstep(uHunter.y - 1.0, uHunter.y + 0.6, vSea.y)));
  float grain = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715))));
  if (keep < grain + 0.02) discard;
}
`,D3=`
#include <emissivemap_fragment>
#ifdef SEA_GLOW
  totalEmissiveRadiance *= vColor.rgb;
#endif
#ifdef SEA_CAUSTICS
{
  float slow = uTime * 0.021;
  float a = texture2D(uCaustic, vSea.xz * 0.075 + vec2(slow, slow * 0.7)).r;
  float b = texture2D(uCaustic, vSea.xz * 0.092 + vec2(-slow * 0.8, slow * 0.5) + 0.37).r;
  vec3 seaFacing = normalize(cross(dFdx(vSea), dFdy(vSea)));
  totalEmissiveRadiance += diffuseColor.rgb * uCausticLight * (pow(min(a, b), 1.25) * 1.5 + a * b * 0.7) * smoothstep(0.1, 0.8, abs(seaFacing.y));
}
#endif
`;function yr(n,e,t){const i=`sea-${t.caustics?1:0}${t.sway?1:0}${t.thin?1:0}${t.glow?1:0}-${t.bend??1}`;return n.customProgramCacheKey=()=>i,n.onBeforeCompile=r=>{r.uniforms.uTime=e.uTime,r.uniforms.uFocus=e.uFocus,r.uniforms.uCaustic=e.uCaustic,r.uniforms.uCausticLight=e.uCausticLight,r.uniforms.uSurge=e.uSurge,r.uniforms.uHunter=e.uHunter;const s=`uniform float uTime;
uniform vec3 uFocus;
varying vec3 vSea;
`;r.vertexShader=`#define SEA_BEND ${(t.bend??1).toFixed(3)}
`+s+`uniform float uSurge;
`+r.vertexShader.replace("#include <project_vertex>",I3),t.sway&&(r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",L3));const o=`${t.caustics?`#define SEA_CAUSTICS
`:""}${t.glow?`#define SEA_GLOW
`:""}`;r.fragmentShader=o+s+`uniform sampler2D uCaustic;
uniform vec3 uCausticLight;
uniform vec3 uHunter;
`+r.fragmentShader.replace("#include <emissivemap_fragment>",D3),t.thin&&(r.fragmentShader=r.fragmentShader.replace("#include <clipping_planes_fragment>",N3))},n}const pa=15,xc=new Ge(16757066),U3=new Ge(5238976),z3=new Ge(2779770),F3=new Ge(16733288);function O3(n,e,t){const i=mi(77),r=M3(n),s=yr(new Lt({map:r.map,bumpMap:r.bump,bumpScale:2,roughness:.85}),t,{caustics:!0}),o=new Lt({map:r.map,bumpMap:r.bump,bumpScale:1,color:15259816,roughness:.95}),a=S3(n),l=new Lt({map:a,alphaTest:.4,side:rn,roughness:.9}),c=El(n),u=[],h=[],f=new Sl(xc,40,20,1.5);e.add(f);const m=new rr(.13,.19,2.6,8),g=new rr(.18,.26,3.9,10),M=new vn(.36,16,12),v=new N(0,1,0),d=(_,y,w,E,p,S,R)=>{const b=[],L=[],I=[];for(let P=0;P<=R;P+=1){const H=P/R,X=_+(y-_)*H,U=S*Math.abs(Math.sin(H*Math.PI*(R/3)));if(b.push(Math.sin(X)*w,E,Math.cos(X)*w,Math.sin(X)*w,p-U,Math.cos(X)*w),L.push((y-_)*w*H/1.5,0,(y-_)*w*H/1.5,(p-E)/1.5),P<R){const G=P*2;I.push(G,G+2,G+1,G+1,G+2,G+3)}}const V=new Ot;return V.setAttribute("position",new at(b,3)),V.setAttribute("uv",new at(L,2)),V.setIndex(I),V.computeVertexNormals(),V};for(const _ of Ar){const y=Math.atan2(-_.x,-_.z),w=new Vt;w.position.set(_.x,pt(_.x,_.z),_.z),e.add(w);const E=(P,H)=>{const X=new Nt(P,H);return X.castShadow=!0,X.receiveShadow=!0,w.add(X),X},p=y+Mr,S=y+Math.PI*2-Mr,R=[];for(let P=0;P<pa;P+=1){const H=p+(S-p)*P/(pa-1),X=P===0||P===pa-1,U=E(X?g:m,s);U.position.set(Math.sin(H)*xt,X?1.7:1.1,Math.cos(H)*xt),U.rotation.set((i()-.5)*.14,i()*6,(i()-.5)*.14),R.push(new N(Math.sin(H)*xt,2.05,Math.cos(H)*xt))}E(d(p,S,xt,0,2.05,.25,(pa-1)*3),l);for(const P of[.15,-.95]){const H=R.flatMap((X,U)=>{const G=new N(X.x,X.y+P,X.z);return U===R.length-1?[G]:[G,G.clone().lerp(R[U+1],.5).setY(X.y+P-.22)]});E(new xm(new vm(H),pa*6,.055,5,!1),o)}for(const P of[-1,1]){const H=y+P*Mr,X=new N(Math.sin(H)*xt,.95,Math.cos(H)*xt);for(let U=1;U<=2;U+=1){const G=U*1.7,O=y+P*.75,K=E(m,s);K.position.set(Math.sin(H)*xt+Math.sin(O)*G,.4,Math.cos(H)*xt+Math.cos(O)*G);const z=K.position.clone().setY(.95),$=E(new rr(.055,.055,X.distanceTo(z),5),o);$.position.copy(X).add(z).multiplyScalar(.5),$.quaternion.setFromUnitVectors(v,z.clone().sub(X).normalize()),X.copy(z)}}const b=new Lt({color:3351057,emissive:xc.clone(),emissiveIntensity:2.4,roughness:.25,map:r.map}),L=new Li({map:c,color:xc.clone(),transparent:!0,opacity:.35,blending:Pi,depthWrite:!1});for(const P of[-1,1]){const H=y+P*Mr,X=E(M,b);X.castShadow=!1,X.position.set(Math.sin(H)*xt,3.85,Math.cos(H)*xt)}const I=new Nt(new Hs(xt*1.5,40).rotateX(-Math.PI/2),L);I.position.y=.12,w.add(I);const V=E(d(y-Mr,y+Mr,xt,0,2.4,.15,9),l);V.scale.y=.02,u.push({x:_.x,z:_.z,mouth:y,count:0,closed:!1,lit:!1,wear:0,jolt:0,paid:!1}),h.push({lamp:b,halo:L,gate:V,group:w,glow:0,lit:0,flash:0})}const x=new Ge;return{list:u,reset(){u.forEach((_,y)=>{_.count=0,_.closed=!1,_.wear=0,_.jolt=0,_.paid=!1,_.lit=y===EM})},update(_,y,w){let E=1/0;u.forEach((p,S)=>{const R=h[S],b=p.closed?1:0;b===1&&R.glow<.01&&(R.flash=1),R.glow+=(b-R.glow)*Math.min(1,_*3.5),p.lit&&R.lit<.01&&(R.flash=1),R.lit+=((p.lit?1:0)-R.lit)*Math.min(1,_*3),R.flash=Math.max(0,R.flash-_*.8),p.jolt=Math.max(0,p.jolt-_*1.6),x.copy(z3).lerp(xc,R.lit).lerp(U3,R.glow).lerp(F3,Math.min(.85,p.jolt+(p.closed?p.wear*.3:0)));const L=n.reducedMotion?0:p.jolt*.07;R.group.rotation.set(Math.sin(y*31)*L,0,Math.cos(y*27)*L);const I=1+Math.sin(y*1.7+S*2)*.12,V=(.6+p.count/ke.penHolds*.7)*(.22+R.lit*.78);R.lamp.emissive.copy(x),R.lamp.emissiveIntensity=1.7*I+R.flash*2,R.halo.color.copy(x),R.halo.opacity=(.22+R.flash*.3)*V*I;const P=Math.hypot(p.x-w.x,p.z-w.z);P<E&&(E=P,f.position.set(p.x+Math.sin(p.mouth)*3,pt(p.x,p.z)+5.4,p.z+Math.cos(p.mouth)*3),f.color.copy(x),f.intensity=34*V*I+(n.reducedMotion?0:R.flash*90)),R.gate.scale.y=.02+Math.max(R.glow,1-R.lit)*.98})}}}function k3(n,e,t,i){const r=e-n.x,s=t-n.z,o=Math.hypot(r,s),a=xt+.7;if(o>a||o<.001)return null;if(i&&n.lit&&!n.closed&&o>wM-.6){let l=(Math.atan2(r,s)-n.mouth)%(Math.PI*2);if(l>Math.PI&&(l-=Math.PI*2),l<-Math.PI&&(l+=Math.PI*2),Math.abs(l)<Mr-.08)return null}return{x:n.x+r/o*a,z:n.z+s/o*a}}const _c=ke.herd/Ru.length,B3=new Ge(6966480),tv=[16757310,16747082,16765802,16740221];function H3(){const t=[];t.push(Kt(tn([[0,.72,.16],[0,.6,-.04],[0,.34,-.02],[0,.06,.12],[0,-.24,.02],[0,-.5,-.1],[0,-.72,-.02],[0,-.74,.16],[0,-.6,.2],[0,-.54,.1]],[.13,.13,.17,.23,.15,.095,.07,.052,.036,.018],12,34,5),9067080,16777215));const i=new vn(.17,14,10);i.scale(.82,.95,1.15),i.translate(0,.78,.22),t.push(Kt(i,16777215)),t.push(Kt(tn([[0,.76,.32],[0,.71,.48],[0,.66,.66]],[.085,.052,.07],9,6),16777215));for(const[o,a,l,c]of[[0,1.02,.14,.2],[.07,.97,.2,.13],[-.07,.97,.2,.13],[0,.95,.04,.13]]){const u=new Gs(.035,c,5);u.translate(o,a,l),t.push(Kt(u,16777215))}const r=(o,a)=>{const l=new Go;return l.moveTo(0,-a/2),l.quadraticCurveTo(-o*1.3,-a*.4,-o,a*.1),l.quadraticCurveTo(-o*.7,a*.6,0,a/2),l.closePath(),new $u(l,{depth:.015,bevelEnabled:!1})},s=r(.26,.46);s.rotateY(-Math.PI/2),s.translate(0,.16,-.08),t.push(Kt(s,14211288));for(const o of[-1,1]){const a=r(.17,.2);a.rotateY(o>0?Math.PI-.5:.5),a.translate(o*.1,.64,.1),t.push(Kt(a,15263976));const l=new vn(.045,8,6);l.translate(o*.125,.81,.29),t.push(Kt(l,394244))}return or(t)}class G3{constructor(e,t,i){this.horses=[],this.tones=[],this.matrix=new vt,this.lift=new N,this.ahead=new N,this.side=new N,this.scale=new N,this.tint=new Ge,this.cover=()=>!1;const r=p3(e),s=yr(new Lt({map:r.map,bumpMap:r.bump,bumpScale:1.4,roughness:.42,vertexColors:!0,emissive:16777215,emissiveMap:r.map,emissiveIntensity:.8}),i,{glow:!0});this.mesh=new hs(H3(),s,ke.herd),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,t.add(this.mesh);const o=new Li({map:El(e),transparent:!0,opacity:.26,blending:Pi,depthWrite:!1});this.halo=new hs(new bi(1,1),o,ke.herd*2),this.halo.frustumCulled=!1,this.halo.renderOrder=4,t.add(this.halo),this.light=new Sl(16754768,0,18,1.6),t.add(this.light);for(let a=0;a<ke.herd;a+=1){const l=new Ge(tv[a*7%tv.length]);this.tones.push(l),this.mesh.setColorAt(a,l),this.halo.setColorAt(a*2,l),this.halo.setColorAt(a*2+1,l),this.horses.push({state:"free",x:0,y:0,z:0,vx:0,vz:0,heading:0,called:0,panic:0,stirred:0,numb:0,shown:0,pen:-1,slot:0,phase:a*1.7,size:.92+a*5%7*.035,glow:1})}this.reset()}reset(){this.horses.forEach((e,t)=>{const i=t%_c,r=Ru[Math.floor(t/_c)][Math.floor(i/3)],s=i%3/3*Math.PI*2+t;e.state="away",e.numb=0,e.shown=0,e.x=r.x+Math.cos(s)*1.8,e.z=r.z+Math.sin(s)*1.8,e.y=pt(e.x,e.z)+1.7,e.vx=0,e.vz=0,e.heading=s,e.called=0,e.panic=0,e.stirred=0,e.pen=-1,e.slot=0,e.glow=1})}bring(e){const t=this.horses.slice(e*_c,(e+1)*_c).filter(i=>i.state==="away");for(const i of t)i.state="free",i.shown=0,i.glow=2.4;return t}escape(e,t,i){const r=this.horses.filter(s=>s.state==="penned"&&s.pen===e).sort((s,o)=>o.slot-s.slot).slice(0,i);return r.forEach((s,o)=>{const a=t.mouth+(o-(r.length-1)/2)*.5;s.state="free",s.pen=-1,s.x=t.x+Math.sin(a)*(xt+1.4),s.z=t.z+Math.cos(a)*(xt+1.4),s.vx=Math.sin(a)*6,s.vz=Math.cos(a)*6,s.panic=1.4,s.stirred=0,s.called=0,s.glow=2.6}),r}count(e){let t=0;for(const i of this.horses)i.state===e&&(t+=1);return t}call(e,t){const i=s=>Math.hypot(s.x-e,s.z-t),r=this.horses.filter(s=>s.state==="free"&&s.numb<=0&&i(s)<ke.chimeReach).sort((s,o)=>i(s)-i(o)).slice(0,ke.chimeHolds);for(const s of r)s.called=ke.chimeTime,s.panic=0,s.stirred=14,s.glow=1.9;return r.length}scatter(e,t,i,r){for(const s of this.horses){const o=Math.hypot(s.x-e,s.z-t);s.state!=="free"||s.numb>0||o>i||(s.panic=r,s.called=0,s.vx=(s.x-e)/(o||1)*7,s.vz=(s.z-t)/(o||1)*7)}}update(e,t,i){for(const r of this.horses){if(r.state==="gone"||r.state==="held"||r.state==="away")continue;r.shown=Math.min(1,r.shown+e*.8),r.called=Math.max(0,r.called-e),r.panic=Math.max(0,r.panic-e),r.stirred=Math.max(0,r.stirred-e),r.glow+=(1-r.glow)*Math.min(1,e*1.2),r.state==="penned"?this.rest(r,e,t,i.pens[r.pen]):r.numb>0?this.hang(r,e,i):this.roam(r,e,t,i);const s=r.numb>0?-.7:Math.sin(t*1.6+r.phase)*.22;r.y+=(pt(r.x,r.z)+1.75+s-r.y)*Math.min(1,e*5);const o=Math.hypot(r.vx,r.vz);if(o>.25){let a=(Math.atan2(r.vx,r.vz)-r.heading)%(Math.PI*2);a>Math.PI&&(a-=Math.PI*2),a<-Math.PI&&(a+=Math.PI*2),r.heading+=a*Math.min(1,e*(2+o))}}}rest(e,t,i,r){const s=e.slot/ke.penHolds*Math.PI*2+i*.22,o=e.slot===0?.6:2.5,a=r.x+Math.cos(s)*o-e.x,l=r.z+Math.sin(s)*o-e.z,c=Math.min(1,t*2);e.vx+=(a*1.2-e.vx)*c,e.vz+=(l*1.2-e.vz)*c,e.x+=e.vx*t,e.z+=e.vz*t}hang(e,t,i){e.numb=Math.max(0,e.numb-t);const r=Math.min(1,t*2);e.vx+=(i.currentX*.5-e.vx)*r,e.vz+=(i.currentZ*.5-e.vz)*r,e.x+=e.vx*t,e.z+=e.vz*t,this.contain(e,i),!(!i.playing||Math.hypot(e.x-i.diverX,e.z-i.diverZ)>2.1)&&(e.numb=0,e.glow=2.4,e.stirred=9,i.woke(e))}roam(e,t,i,r){let s=Math.sin(i*.31+e.phase*2.1)*.55+r.currentX,o=Math.cos(i*.27+e.phase*1.7)*.55+r.currentZ,a=1.4,l=0,c=0,u=0;for(const g of this.horses){if(g===e||g.state!=="free")continue;const M=g.x-e.x,v=g.z-e.z,d=Math.hypot(M,v)||.01;if(d<1.7){const x=(1.7-d)*2.4;s-=M/d*x,o-=v/d*x}d<8&&(l+=1,c+=M,u+=v,s+=g.vx*.05,o+=g.vz*.05)}if(l>0&&(s+=c/l*.16,o+=u/l*.16),r.playing){const g=e.x-r.diverX,M=e.z-r.diverZ,v=Math.hypot(g,M)||.01;if(r.lure&&v<ke.lureReach&&e.panic<=0&&(e.called=Math.max(e.called,.4),e.stirred=9,e.glow=Math.max(e.glow,1.5)),r.stings(e.x,e.z)){e.numb=14,e.called=0,e.panic=0,e.glow=2.2,r.stung(e);return}if(e.called<=0)for(const d of r.jellies){const x=e.x-d.x,_=e.z-d.z,y=Math.hypot(x,_)||.01;d.live&&y<4.6&&(s+=x/y*(4.6-y)*2.2,o+=_/y*(4.6-y)*2.2,a=Math.max(a,2.6))}if(e.called>0){const d=v>2.8?Math.min(6.4,(v-2.8)*2.2+1):-1.2;s-=g/v*d,o-=M/v*d,a=6.3}else if(v<7){const d=1-v/7;s+=g/v*(1.4+d*6),o+=M/v*(1.4+d*6),a=2.6+d*4,e.stirred=9}if(r.threat){const d=e.x-r.threat.x,x=e.z-r.threat.z,_=Math.hypot(d,x)||.01;_<7&&(s+=d/_*(7-_)*1.6,o+=x/_*(7-_)*1.6,a=Math.max(a,4.6),e.called=Math.min(e.called,.3))}}if(e.panic>0&&(a=7),r.pens.forEach((g,M)=>{const v=g.x-e.x,d=g.z-e.z,x=Math.hypot(v,d);if(!r.playing||!g.lit||g.closed||e.stirred<=0||x>xt+6.5)return;if(x<wM){e.state="penned",e.pen=M,e.slot=g.count,e.called=0,e.glow=3,r.penned(e,g);return}let _=(Math.atan2(-v,-d)-g.mouth)%(Math.PI*2);if(_>Math.PI&&(_-=Math.PI*2),_<-Math.PI&&(_+=Math.PI*2),Math.abs(_)<1){const y=1.5+(1-(x-xt)/7)*3.4;s+=v/x*y,o+=d/x*y,a=Math.max(a,4)}else if(e.called>0&&Math.hypot(g.x-r.diverX,g.z-r.diverZ)<xt+1){const y=_>0?-1:1;s=-d/x*y*5-v/x*.6,o=v/x*y*5-d/x*.6}}),e.state!=="free")return;const h=Math.hypot(e.x,e.z);if(h>Hi-5){const g=(h-(Hi-5))*1.3;s-=e.x/h*g,o-=e.z/h*g}const f=Math.hypot(s,o);f>a&&(s*=a/f,o*=a/f);const m=Math.min(1,t*(e.panic>0?1.2:3.6));e.vx+=(s-e.vx)*m,e.vz+=(o-e.vz)*m,e.x+=e.vx*t,e.z+=e.vz*t,this.contain(e,r)}contain(e,t){for(const r of er){const s=e.x-r.x,o=e.z-r.z,a=Math.hypot(s,o)||.01;a<r.r+.6&&(e.x=r.x+s/a*(r.r+.6),e.z=r.z+o/a*(r.r+.6))}for(const r of t.pens){const s=k3(r,e.x,e.z,e.stirred>0);s&&(e.x=s.x,e.z=s.z)}const i=Math.hypot(e.x,e.z);i>Hi&&(e.x*=Hi/i,e.z*=Hi/i)}hidden(e){return wm(e.x,e.z)>.55||this.cover(e.x,e.z)}draw(e,t,i){this.lift.set(0,1,0).applyQuaternion(t.quaternion).lerp(new N(0,1,0),.3).normalize();let r=0,s=0,o=0;if(this.horses.forEach((a,l)=>{if(a.state==="gone"||a.state==="away"){this.matrix.makeScale(0,0,0),this.mesh.setMatrixAt(l,this.matrix),this.halo.setMatrixAt(l*2,this.matrix),this.halo.setMatrixAt(l*2+1,this.matrix);return}const c=Math.sin(e*9+a.phase)*.05;this.ahead.set(Math.sin(a.heading+c),0,Math.cos(a.heading+c)),this.side.crossVectors(this.lift,this.ahead).normalize(),this.ahead.crossVectors(this.side,this.lift).normalize(),this.matrix.makeBasis(this.side,this.lift,this.ahead),this.scale.setScalar(1.25*a.size*(.05+a.shown*.95)),this.matrix.scale(this.scale).setPosition(a.x,a.y,a.z),this.mesh.setMatrixAt(l,this.matrix);const u=1+Math.sin(e*2.2+a.phase)*.1;this.matrix.makeRotationFromQuaternion(t.quaternion),this.scale.setScalar(3.3*u*(.8+a.glow*.25)*a.shown),this.matrix.scale(this.scale).setPosition(a.x,a.y,a.z),this.halo.setMatrixAt(l*2,this.matrix),this.matrix.makeRotationX(-Math.PI/2),this.scale.setScalar((a.state==="penned"?3.2:5.4)*u*a.shown),this.matrix.scale(this.scale).setPosition(a.x,pt(a.x,a.z)+.25,a.z),this.halo.setMatrixAt(l*2+1,this.matrix),this.tint.copy(this.tones[l]).multiplyScalar(.55+a.glow*.45),a.numb>0&&this.tint.lerp(B3,.8),this.mesh.setColorAt(l,this.tint),this.halo.setColorAt(l*2,this.tint),this.halo.setColorAt(l*2+1,this.tint),a.state==="free"&&Math.hypot(a.x-i.x,a.z-i.z)<16&&(r+=1,s+=a.x,o+=a.z)}),this.mesh.instanceMatrix.needsUpdate=!0,this.halo.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),this.halo.instanceColor&&(this.halo.instanceColor.needsUpdate=!0),r>0){const a=s/r,l=o/r;this.light.position.lerp(this.ahead.set(a,pt(a,l)+4.4,l),.12)}this.light.intensity+=(Math.min(5,r)*4.2-this.light.intensity)*.08}}const sf=8,nv=9;function V3(){const n=[];for(let i=0;i<=14;i+=1){const r=i/14;n.push(new ve(Math.max(.001,Math.sin(r*1.75)*1.02),Math.cos(r*1.75)*.82))}for(const[i,r]of[[.86,-.2],[.6,.02],[.3,.16],[.001,.2]])n.push(new ve(i,r));const e=new Ku(n,32),t=e.attributes.position;for(let i=0;i<t.count;i+=1){const r=Math.atan2(t.getZ(i),t.getX(i)),s=Math.hypot(t.getX(i),t.getZ(i)),o=1+Math.cos(r*8)*.075*s;t.setXYZ(i,t.getX(i)*o,t.getY(i)+Math.cos(r*16)*.025*s,t.getZ(i)*o)}return e.computeVertexNormals(),e}function W3(){const n=mi(515),e=[],t=[],i=[];for(let s=0;s<nv;s+=1){const o=s/nv*Math.PI*2,a=s%3===0?.25:.72,l=s%3===0?.13:.045,c=.7+n()*.5,u=e.length/3;for(let h=0;h<=10;h+=1){const f=h/10,m=a+f*.8;for(const g of[-1,1])e.push(Math.cos(o)*m-Math.sin(o)*l*g*(1-f*.7),-f*c,Math.sin(o)*m+Math.cos(o)*l*g*(1-f*.7)),t.push(g<0?0:1,f);if(h<10){const g=u+h*2;i.push(g,g+1,g+2,g+1,g+3,g+2)}}}const r=new Ot;return r.setAttribute("position",new at(e,3)),r.setAttribute("uv",new at(t,2)),r.setIndex(i),r.computeVertexNormals(),r}class X3{constructor(e,t){this.list=[],this.time={value:0},this.matrix=new vt,this.spin=new pi,this.euler=new ii,this.at=new N,this.scale=new N,this.tint=new Ge,this.rand=mi(77);const i=d3(e),r=new Lt({color:13153535,map:i.map,bumpMap:i.bump,bumpScale:1.2,roughness:.22,envMapIntensity:2.2,emissive:10514687,emissiveMap:i.map,emissiveIntensity:1.5,transparent:!0,opacity:.72,side:rn,depthWrite:!1}),s=new Lt({color:14203135,map:i.map,roughness:.5,emissive:10510591,emissiveIntensity:.7,transparent:!0,opacity:.6,side:rn,depthWrite:!1}),o=this.time;s.customProgramCacheKey=()=>"jelly-arms",s.onBeforeCompile=l=>{l.uniforms.uTime=o,l.vertexShader=`uniform float uTime;
`+l.vertexShader.replace("#include <begin_vertex>",`
#include <begin_vertex>
{
  float k = -position.y;
  float phase = instanceMatrix[3].x * 0.7 + position.x * 2.0;
  transformed.x += sin(uTime * 1.9 + phase - k * 4.0) * k * 0.34;
  transformed.z += cos(uTime * 1.6 + phase - k * 3.4) * k * 0.34;
}`)};const a=(l,c,u)=>{const h=new hs(l,c,sf);return h.frustumCulled=!1,h.renderOrder=u,t.add(h),h};this.arms=a(W3(),s,1),this.bell=a(V3(),r,2),this.bell.castShadow=!0,this.pool=a(new bi(1,1).rotateX(-Math.PI/2),new Li({map:El(e),color:9067775,transparent:!0,opacity:.4,blending:Pi,depthWrite:!1}),1),this.edge=a(new Ml(.95,1,48).rotateX(-Math.PI/2),new Li({color:11044095,transparent:!0,opacity:.55,blending:Pi,depthWrite:!1}),1);for(let l=0;l<sf;l+=1)this.list.push({live:!1,x:0,z:0,vx:0,vz:0,toX:0,toZ:0,lit:0,shown:0,phase:l*1.9}),this.bell.setColorAt(l,this.tint.set(16777215)),this.arms.setColorAt(l,this.tint),this.pool.setColorAt(l,this.tint),this.edge.setColorAt(l,this.tint)}reset(){this.rand=mi(77);for(const e of this.list)e.live=!1,e.shown=0,e.lit=0}get count(){return this.list.filter(e=>e.live).length}bring(e,t,i){for(const r of this.list){if(this.count>=Math.min(sf,e))return;if(r.live)continue;let s=this.rand()*Math.PI*2;for(let o=0;o<8&&Math.hypot(Math.cos(s)*42-t,Math.sin(s)*42-i)<26;o+=1)s=this.rand()*Math.PI*2;r.live=!0,r.x=Math.cos(s)*42,r.z=Math.sin(s)*42,r.vx=0,r.vz=0,r.lit=0,r.shown=0,this.aim(r)}}aim(e){const t=this.rand()*Math.PI*2,i=6+this.rand()*28;e.toX=Math.cos(t)*i,e.toZ=Math.sin(t)*i}reach(e){return ke.jellyReach*(e.lit>0?ke.jellyLit:1)}touching(e,t,i=0){for(const r of this.list)if(r.live&&r.shown>.7&&Math.hypot(r.x-e,r.z-t)<this.reach(r)+i)return r;return null}shove(e,t,i,r){let s=0;for(const o of this.list){if(!o.live)continue;const a=o.x-e,l=o.z-t,c=Math.hypot(a,l)||.01;c>5||(o.vx=a/c*9+i*2,o.vz=l/c*9+r*2,s+=1)}return s}light(e,t,i){let r=0;for(const s of this.list)s.live&&Math.hypot(s.x-e,s.z-t)<i&&(s.lit=5,r+=1);return r}update(e,t,i,r){this.time.value=t;for(const s of this.list){if(!s.live)continue;s.shown=Math.min(1,s.shown+e*.5),s.lit=Math.max(0,s.lit-e);const o=s.toX-s.x,a=s.toZ-s.z,l=Math.hypot(o,a)||.01;l<3&&this.aim(s);const c=.55+Math.max(0,Math.sin(t*1.9+s.phase))*1.1,u=o/l*c+i*.7,h=a/l*c+r*.7,f=Math.min(1,e*1.1);s.vx+=(u-s.vx)*f,s.vz+=(h-s.vz)*f,s.x+=s.vx*e,s.z+=s.vz*e;for(const g of Ar){const M=s.x-g.x,v=s.z-g.z,d=Math.hypot(M,v)||.01,x=xt+3.4;d<x&&(s.x=g.x+M/d*x,s.z=g.z+v/d*x,(Math.hypot(s.toX-g.x,s.toZ-g.z)<x+2||d<x-.05)&&(s.toX+=v/d*e*14))}const m=Math.hypot(s.x,s.z);m>Hi&&(s.x*=Hi/m,s.z*=Hi/m,this.aim(s))}}draw(e,t){this.list.forEach((i,r)=>{const s=i.live?.001+i.shown:0,o=pt(i.x,i.z),a=Math.sin(e*1.9+i.phase),l=Math.min(1,i.lit),c=l>0&&!t?1+Math.sin(e*17)*.05:1,u=s*(1.32-a*.13)*(1+l*.35)*c;this.at.set(i.x,o+3.1+a*.2,i.z),this.spin.setFromEuler(this.euler.set(i.vz*.09,e*.1+i.phase,-i.vx*.09)),this.matrix.compose(this.at,this.spin,this.scale.set(u,s*(1.3+a*.16),u)),this.bell.setMatrixAt(r,this.matrix),this.matrix.compose(this.at,this.spin,this.scale.set(u,s*2.2,u)),this.arms.setMatrixAt(r,this.matrix),this.spin.identity();const h=this.reach(i)*s;this.matrix.compose(this.at.set(i.x,o+.3,i.z),this.spin,this.scale.set(h*3,1,h*3)),this.pool.setMatrixAt(r,this.matrix),this.matrix.compose(this.at.set(i.x,o+.45,i.z),this.spin,this.scale.set(h,1,h)),this.edge.setMatrixAt(r,this.matrix),this.tint.setScalar(1+l*2.2),this.bell.setColorAt(r,this.tint),this.arms.setColorAt(r,this.tint),this.pool.setColorAt(r,this.tint),this.edge.setColorAt(r,this.tint)});for(const i of[this.bell,this.arms,this.pool,this.edge])i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0)}}const $c={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Qo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Y3=new ym(-1,1,1,-1,0,1);class q3 extends Ot{constructor(){super(),this.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new at([0,2,0,0,2,0],2))}}const $3=new q3;class Am{constructor(e){this._mesh=new Nt($3,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Y3)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class PM extends Qo{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof wn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=dl.clone(e.uniforms),this.material=new wn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Am(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class iv extends Qo{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class K3 extends Qo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Z3{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new ve);this._width=i.width,this._height=i.height,t=new Fn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:zn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new PM($c),this.copyPass.material.blending=Ls,this.timer=new aE}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}iv!==void 0&&(o instanceof iv?i=!0:o instanceof K3&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ve);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class J3 extends Qo{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ge}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const Q3={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ge(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Xo extends Qo{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new ve(e.x,e.y):new ve(256,256),this.clearColor=new Ge(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Fn(s,o,{type:zn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const h=new Fn(s,o,{type:zn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const f=new Fn(s,o,{type:zn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}const a=Q3;this.highPassUniforms=dl.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new wn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ve(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1),new N(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=dl.clone($c.uniforms),this.blendMaterial=new wn({uniforms:this.copyUniforms,vertexShader:$c.vertexShader,fragmentShader:$c.fragmentShader,premultipliedAlpha:!0,blending:Pi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ge,this._oldClearAlpha=1,this._basic=new Li,this._fsQuad=new Am(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new ve(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Xo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Xo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,c=a+l;r.push((o*a+(o+1)*l)/c),s.push(c)}return new wn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new ve(.5,.5)},direction:{value:new ve(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new wn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}Xo.BlurDirectionX=new ve(1,0);Xo.BlurDirectionY=new ve(0,1);const Mc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class j3 extends Qo{constructor(){super(),this.isOutputPass=!0,this.uniforms=dl.clone(Mc.uniforms),this.material=new cM({name:Mc.name,uniforms:this.uniforms,vertexShader:Mc.vertexShader,fragmentShader:Mc.fragmentShader}),this._fsQuad=new Am(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},St.getTransfer(this._outputColorSpace)===Pt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Jp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Qp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===jp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===qu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===tm?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===nm?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===em&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const eR=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,tR=`
uniform sampler2D tDiffuse;
uniform float uTime;
uniform float uBend;
uniform float uHurt;
uniform float uTide;
uniform float uAspect;
uniform vec4 uShock;
varying vec2 vUv;
void main() {
  vec2 edge = smoothstep(0.0, 0.06, vUv) * smoothstep(0.0, 0.06, 1.0 - vUv);
  vec2 bend = vec2(sin(vUv.y * 13.0 + uTime * 1.1), cos(vUv.x * 11.0 + uTime * 0.9)) * 0.0011 * uBend * edge.x * edge.y;
  vec2 off = (vUv - uShock.xy) * vec2(uAspect, 1.0);
  float far = length(off);
  float band = (far - uShock.z) * 13.0;
  bend -= (off / max(far, 0.001)) * exp(-band * band) * sin(band * 2.0 + 1.2) * uShock.w * 0.022;
  vec3 color = texture2D(tDiffuse, clamp(vUv + bend, 0.0, 1.0)).rgb;
  // Deeper, bluer shadows and fuller colour, so what glows stands off the sea.
  float light = dot(color, vec3(0.25, 0.6, 0.15));
  color = max(vec3(0.0), mix(vec3(light), color, 1.2));
  color *= mix(vec3(0.62, 0.86, 1.0), vec3(1.05, 1.02, 1.0), smoothstep(0.0, 0.42, light));
  float corner = smoothstep(0.32, 0.86, length((vUv - 0.5) * vec2(1.05, 1.0)));
  color = mix(color, color * vec3(0.8, 0.84, 1.42) + vec3(0.0, 0.004, 0.02), uTide * 0.8);
  color *= 1.0 - corner * (0.6 + uTide * 0.2);
  color = mix(color, vec3(0.5, 0.03, 0.06) * (0.35 + dot(color, vec3(0.4))), corner * uHurt);
  gl_FragColor = vec4(color, 1.0);
}`;function nR(n,e,t){const i={tDiffuse:{value:new Tn},uTime:{value:0},uBend:{value:1},uHurt:{value:0},uTide:{value:0},uAspect:{value:1.78},uShock:{value:new Xt(.5,.5,2,0)}},r=new N,s=new ve;let o=0,a=0,l=null,c=0;const u=()=>{if(l){for(const h of l.passes)h.dispose();l.dispose(),l=null}};return{hurt:i.uHurt,tide:i.uTide,time:i.uTime,shock(h,f){n.reducedMotion||(r.copy(h).project(t),i.uShock.value.set(r.x*.5+.5,r.y*.5+.5,.02,f))},update(h){const f=i.uShock.value;f.z+=h*1.15,f.w*=Math.max(0,1-h*3)},render(h){if(n.quality==="low"){u(),h.render(e,t);return}h.getDrawingBufferSize(s);const f=n.quality==="high"?4:0;f!==c&&u(),l||(c=f,o=s.x,a=s.y,l=new Z3(h,new Fn(o,a,{type:zn,samples:c})),l.setPixelRatio(1),l.addPass(new J3(e,t)),l.addPass(new Xo(new ve(s.x/2,s.y/2),.42,.55,1.05)),l.addPass(new PM(new wn({uniforms:i,vertexShader:eR,fragmentShader:tR}))),l.addPass(new j3)),(s.x!==o||s.y!==a)&&(o=s.x,a=s.y,l.setSize(o,a)),i.uAspect.value=t.aspect,i.uBend.value=n.reducedMotion?0:1,l.render()}}}const of=[{x:10,z:20,round:13,color:10475750,size:.82},{x:-18,z:-6,round:15,color:6262760,size:.7},{x:22,z:-14,round:14,color:12166888,size:.76},{x:-10,z:38,round:11,color:9429188,size:.66}],yc=26;function iR(){const n=tn([[0,0,.5],[0,.01,.28],[0,.02,0],[0,0,-.32]],[.03,.13,.15,.035],8,9,2);n.scale(.62,1.15,1);const e=s=>{const o=new Go(s.map(([a,l])=>new ve(a,l)));return new bu(o).rotateY(-Math.PI/2)},t=e([[-.28,0],[-.58,.2],[-.48,0],[-.58,-.2]]),i=e([[.16,.13],[-.02,.3],[-.2,.09]]),r=[-1,1].map(s=>new bu(new Go([new ve(s*.06,.16),new ve(s*.27,-.04),new ve(s*.06,.02)])).rotateX(Math.PI/2));return or([Kt(n,12110032,5928068),Kt(t,16777215),Kt(i,16777215),...r.map(s=>Kt(s,16777215))])}function rR(){const n=new bi(2,1,28,12),e=n.attributes.position;for(let i=0;i<e.count;i+=1){const r=e.getX(i),s=e.getY(i)+.5,o=Math.abs(r),a=1.25-Math.pow(o,1.6)*1.5+(o>.1&&o<.2?.22:0),l=-.85+Math.pow(o,.75)*.62,c=Math.sin(s*Math.PI)*Math.pow(1-o,2)*.34;e.setXYZ(i,r*2.9,c,l+(a-l)*s)}n.computeVertexNormals();const t=tn([[0,.02,-.8],[0,.04,-1.8],[0,.02,-3]],[.07,.03,.01],6,10);return or([n,t])}const rv=`
#include <begin_vertex>
{
  float wing = pow(abs(position.x) / 2.9, 1.5);
  transformed.y += sin(uTime * 1.7 - abs(position.x) * 0.45 + position.z * 0.3) * wing * 1.15;
}`,sR=`
#include <begin_vertex>
{
  float back = clamp(0.5 - position.z, 0.0, 1.1);
  transformed.x += sin(uTime * 13.0 + instanceMatrix[3].x * 1.7 + instanceMatrix[3].z - back * 4.0) * back * back * 0.17;
}`;class oR{constructor(e,t){this.fish=[],this.mantaWait=9,this.mantaX=0,this.mantaZ=0,this.mantaTurn=0,this.time={value:0},this.at=new N,this.spin=new pi,this.euler=new ii,this.scale=new N,this.matrix=new vt;const i=mi(909),r=this.time,s=v3(e),o=new Lt({map:s.map,bumpMap:s.bump,bumpScale:.8,vertexColors:!0,roughness:.28,metalness:.45,envMapIntensity:2.4,side:rn,emissive:1454138}),a=(f,m,g)=>{f.customProgramCacheKey=()=>m,f.onBeforeCompile=M=>{M.uniforms.uTime=r,M.vertexShader=`uniform float uTime;
`+M.vertexShader.replace("#include <begin_vertex>",g)}};a(o,"shoal",sR),this.shoals=new hs(iR(),o,of.length*yc),this.shoals.castShadow=!0,this.shoals.frustumCulled=!1,t.add(this.shoals);const l=new Ge;of.forEach((f,m)=>{for(let g=0;g<yc;g+=1){const M=i()*Math.PI*2,v=Math.sqrt(i())*3.1,d=f.x+f.round+Math.cos(M)*v,x=f.z+Math.sin(M)*v;this.shoals.setColorAt(this.fish.length,l.set(f.color).multiplyScalar(.8+i()*.45)),this.fish.push({x:d,z:x,y:pt(d,x)+3,vx:0,vz:0,heading:M,offX:Math.cos(M)*v*1.35,offZ:Math.sin(M)*v,offY:2.1+i()*1.9,phase:i()*6.3,size:f.size*(.8+i()*.45),shoal:m,fright:0})}});const c=x3(e),u=new Lt({map:c.map,bumpMap:c.bump,bumpScale:1,roughness:.42,envMapIntensity:1.6,side:rn});a(u,"manta",rv);const h=new _m({depthPacking:O_,side:rn});a(h,"manta-cast",rv),this.manta=new Nt(rR(),u),this.manta.customDepthMaterial=h,this.manta.castShadow=!0,this.manta.frustumCulled=!1,this.manta.visible=!1,t.add(this.manta)}startle(e,t,i){for(const r of this.fish){const s=Math.hypot(r.x-e,r.z-t)||.01;s>i||(r.fright=1.6,r.vx=(r.x-e)/s*12,r.vz=(r.z-t)/s*12)}}update(e,t,i,r,s){this.time.value=t;const o=Math.ceil(yc*s);this.fish.forEach((a,l)=>{if(l%yc>=o){this.shoals.setMatrixAt(l,this.matrix.makeScale(0,0,0));return}const c=of[a.shoal],u=t*(.13+a.shoal*.017)+a.shoal*1.9,h=c.x+Math.cos(u)*c.round+a.offX+Math.sin(t*.7+a.phase)*.6,f=c.z+Math.sin(u*1.31)*c.round*.8+a.offZ+Math.cos(t*.6+a.phase)*.6;let m=(h-a.x)*.9,g=(f-a.z)*.9,M=3.6;const v=(_,y,w,E)=>{const p=a.x-_,S=a.z-y,R=Math.hypot(p,S)||.01;if(R>w)return;const b=(1-R/w)*E;m+=p/R*b,g+=S/R*b,M=8};v(i.x,i.z,4.2,16),r&&v(r.x,r.z,6,20);for(const _ of er)v(_.x,_.z,_.r+1,12);for(const _ of Ar)v(_.x,_.z,xt+2,14);const d=Math.hypot(m,g);d>M&&(m*=M/d,g*=M/d),a.fright=Math.max(0,a.fright-e);const x=Math.min(1,e*(a.fright>0?.8:3.2));a.vx+=(m-a.vx)*x,a.vz+=(g-a.vz)*x,a.x+=a.vx*e,a.z+=a.vz*e,a.y+=(pt(a.x,a.z)+a.offY-a.y)*Math.min(1,e*1.5),Math.hypot(a.vx,a.vz)>.15&&(a.heading=Is(a.heading,Math.atan2(a.vx,a.vz),e*7)),this.spin.setFromEuler(this.euler.set(0,a.heading,Math.sin(t*1.3+a.phase)*.35)),this.shoals.setMatrixAt(l,this.matrix.compose(this.at.set(a.x,a.y,a.z),this.spin,this.scale.setScalar(a.size)))}),this.shoals.instanceMatrix.needsUpdate=!0,this.glide(e,i)}glide(e,t){if(this.mantaWait-=e,!this.manta.visible){if(this.mantaWait>0)return;const o=Math.random()*Math.PI*2,a=(Math.random()<.5?-1:1)*(9+Math.random()*4);this.mantaTurn=o+Math.PI,this.mantaX=t.x+Math.sin(o)*58+Math.cos(o)*a,this.mantaZ=t.z+Math.cos(o)*58-Math.sin(o)*a,this.mantaWait=21,this.manta.visible=!0}this.mantaX+=Math.sin(this.mantaTurn)*e*5.6,this.mantaZ+=Math.cos(this.mantaTurn)*e*5.6;const i=this.mantaX-t.x,r=this.mantaZ-t.z,s=Math.hypot(i,r)||1;s<13&&(this.mantaX+=i/s*(13-s)*Math.min(1,e*2.5),this.mantaZ+=r/s*(13-s)*Math.min(1,e*2.5)),this.manta.position.set(this.mantaX,7+Math.sin(this.mantaWait*.5)*.6,this.mantaZ),this.manta.rotation.set(0,this.mantaTurn,Math.sin(this.mantaWait*.6)*.16),this.mantaWait<=0&&(this.manta.visible=!1,this.mantaWait=24+Math.random()*20)}}const vr=new N,aR={pen:"#ffc873",shut:"#7ff2cf",moray:"#ff8f9b",crab:"#ffa07f",vent:"#93e6ff",seahorse:"#ffe3a8"},LM=1.5;function lR(n){const e=n.getContext("2d");e&&e.clearRect(0,0,n.width,n.height)}function af(n,e,t,i,r,s){const o=n.fillStyle,a=r+12,c=(s+1)/2;n.fillStyle="rgba(2, 16, 22, 0.8)",n.beginPath(),n.arc(t-a/2+c,i,c,Math.PI/2,Math.PI*1.5),n.arc(t+a/2-c,i,c,-Math.PI/2,Math.PI/2),n.closePath(),n.fill(),n.fillStyle=o,n.fillText(e,t,i+.5)}function cR(n,e,t,i,r,s){const o=n.getContext("2d");if(!o)return;o.clearRect(0,0,n.width,n.height);const a=e.shape==="wide",l=a?20:12,c=e.free.left+l,u=e.free.right-l,h=e.free.bottom-l,f=e.free.top+l;if(u-c<60||h-f<40)return;o.font=`600 ${a?15:13}px ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif`,o.textBaseline="middle",o.lineJoin="round";const m=a?22:20,g=[],M=v=>g.some(d=>Math.abs(d.x-v.x)<(d.w+v.w)/2&&Math.abs(d.y-v.y)<(d.h+v.h)/2);o.textAlign="center",o.strokeStyle="rgba(2, 16, 22, 0.75)",o.lineWidth=3.5;for(const v of r){if(vr.set(v.x,v.y,v.z).project(t),vr.z>1)continue;const d=o.measureText(v.text).width,x=(vr.x*.5+.5)*e.width,_=(.5-vr.y*.5)*e.height-(s?0:v.age*34),y={x,y:_,w:d+16,h:m+4};x-d/2-6<c||x+d/2+6>u||_<f+m||_>h-m||M(y)||(g.push(y),o.globalAlpha=Math.min(1,(LM-v.age)*2.5),o.fillStyle=v.color,af(o,v.text,x,_,d,m))}o.globalAlpha=1;for(const v of i){vr.set(v.x,v.y,v.z).applyMatrix4(t.matrixWorldInverse);const d=vr.z>-.1,x=Math.max(.1,Math.abs(vr.z)),_=Math.tan(t.fov*Math.PI/360);let y=e.width/2+vr.x/(x*_*t.aspect)*(e.width/2),w=e.height/2-vr.y/(x*_)*(e.height/2);if(d&&(w=e.height*2),v.kind==="seahorse"&&!d&&y>0&&y<e.width&&w>0&&w<e.height)continue;const E=v.text?o.measureText(v.text).width:0,p=!d&&y>c&&y<u&&w>f&&w<h;if(o.fillStyle=aR[v.kind],o.strokeStyle="rgba(2, 16, 22, 0.75)",o.lineWidth=3.5,p){const Y={x:Math.max(c+6+E/2,Math.min(u-6-E/2,y)),y:Math.max(f+m/2,w),w:E+16,h:m+4};if(M(Y))continue;g.push(Y),o.textAlign="center",af(o,v.text,Y.x,Y.y,E,m);continue}const S=(c+u)/2,R=(h+f)/2,b=y-S,L=w-R,I=11,V=Math.min((u-c)/2-I,1e6)/Math.max(1,Math.abs(b)),P=((h-f)/2-I)/Math.max(1,Math.abs(L)),H=Math.min(V,P);y=S+b*H,w=R+L*H;const X=V<P,U=v.kind==="seahorse"?6:9;let G={x:y,y:w,w:U*2+4,h:m},O=y,K=w;const z=()=>{if(!E){G={x:y,y:w,w:U*2+4,h:U*2+4};return}if(X){const Y=b>0?-1:1;O=y+Y*(I+12+E/2),K=w,G={x:y+Y*(E/2+9),y:w,w:E+44,h:m+4}}else O=Math.max(c+6+E/2,Math.min(u-6-E/2,y)),K=w+(L>0?-1:1)*(I+13),G={x:O,y:(w+K)/2,w:Math.max(E,20)+16,h:m+26}};z();const $=y,ue=w;for(let Y=1;Y<16&&M(G);Y+=1){const W=(Y%2===0?1:-1)*Math.ceil(Y/2)*(X?14:26);X?w=Math.max(f+I,Math.min(h-I,ue+W)):y=Math.max(c+I,Math.min(u-I,$+W)),z()}M(G)||(g.push(G),o.save(),o.translate(y,w),o.rotate(Math.atan2(L,b)),o.globalAlpha=v.kind==="seahorse"?.8:1,o.beginPath(),o.moveTo(U,0),o.lineTo(-U*.7,-U*.8),o.lineTo(-U*.3,0),o.lineTo(-U*.7,U*.8),o.closePath(),o.stroke(),o.fill(),o.restore(),E&&(o.textAlign="center",af(o,v.text,O,K,E,m)))}}const uR=`
attribute float aSize;
attribute vec4 aColor;
uniform float uScale;
varying vec4 vColor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float haze = exp(-0.00027 * mv.z * mv.z);
  vColor = vec4(aColor.rgb, aColor.a * haze);
  gl_PointSize = min(aSize * uScale / max(0.1, -mv.z), uScale * 0.032);
  gl_Position = projectionMatrix * mv;
}`,hR=`
varying vec4 vColor;
void main() {
  vec2 p = gl_PointCoord - 0.5;
  float d = length(p) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,wo=class wo{constructor(e){this.count=0,this.geometry=new Ot,this.scale={value:600},this.capacity=e,this.data=new Float32Array(e*wo.STRIDE),this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*4),this.sizes=new Float32Array(e),this.geometry.setAttribute("position",new An(this.positions,3).setUsage(Xc)),this.geometry.setAttribute("aColor",new An(this.colors,4).setUsage(Xc)),this.geometry.setAttribute("aSize",new An(this.sizes,1).setUsage(Xc));const t=new wn({vertexShader:uR,fragmentShader:hR,uniforms:{uScale:this.scale},blending:Pi,depthWrite:!1,transparent:!0});this.points=new gw(this.geometry,t),this.points.frustumCulled=!1,this.points.renderOrder=5,this.geometry.setDrawRange(0,0)}emit(e){if(this.count>=this.capacity)return;const t=this.count*wo.STRIDE,i=this.data;i[t]=e.x,i[t+1]=e.y,i[t+2]=e.z,i[t+3]=e.vx,i[t+4]=e.vy,i[t+5]=e.vz,i[t+6]=e.life,i[t+7]=e.life,i[t+8]=e.size,i[t+9]=e.r,i[t+10]=e.g,i[t+11]=e.b,i[t+12]=e.lift??0,i[t+13]=e.drag??0,this.count+=1}burst(e,t,i,r,s,o,a,l,c,u,h=0){for(let f=0;f<r;f+=1){const m=Math.random()*Math.PI*2,g=Math.random()*2-1,M=Math.sqrt(1-g*g),v=s*(.35+Math.random()*.65);this.emit({x:e,y:t,z:i,vx:Math.cos(m)*M*v,vy:g*v*.6+s*.2,vz:Math.sin(m)*M*v,life:o*(.5+Math.random()*.5),size:a*(.6+Math.random()*.8),r:l,g:c,b:u,lift:h,drag:1.6})}}clear(){this.count=0,this.geometry.setDrawRange(0,0)}update(e,t,i){const r=this.data,s=wo.STRIDE;let o=0;for(;o<this.count;){const a=o*s;if(r[a+6]-=e,r[a+6]<=0){this.count-=1;const h=this.count*s;if(h!==a)for(let f=0;f<s;f+=1)r[a+f]=r[h+f];continue}const l=Math.max(0,1-r[a+13]*e);r[a+3]*=l,r[a+4]=r[a+4]*l+r[a+12]*e,r[a+5]*=l,r[a]+=r[a+3]*e,r[a+1]+=r[a+4]*e,r[a+2]+=r[a+5]*e;const c=r[a+6]/r[a+7],u=Math.min(1,c*2.5)*Math.min(1,(1-c)*8);this.positions[o*3]=r[a],this.positions[o*3+1]=r[a+1],this.positions[o*3+2]=r[a+2],this.colors[o*4]=r[a+9],this.colors[o*4+1]=r[a+10],this.colors[o*4+2]=r[a+11],this.colors[o*4+3]=u,this.sizes[o]=r[a+8]*(.6+.4*c),o+=1}this.geometry.setDrawRange(0,this.count),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.scale.value=t/(2*Math.tan(i*Math.PI/360))}};wo.STRIDE=14;let ep=wo;const lf=9;class fR{constructor(e,t,i){this.list=s3.map(g=>({x:g.x,z:g.z,left:1,rest:0})),this.halos=[],this.edges=[],this.light=new Sl(6479103,0,13,1.7);const r=mi(303),s=Tm(e),o=yr(new Lt({map:s.map,bumpMap:s.bump,bumpScale:3,roughness:.8,color:10467004}),i,{caustics:!0}),a=new Lt({color:666160,map:s.map,emissive:5232895,emissiveIntensity:.9,roughness:.6}),l=Ts(41,12,8),c=El(e),u=new hs(l,o,this.list.length*lf);u.castShadow=!0,u.receiveShadow=!0,u.frustumCulled=!1,t.add(u,this.light);const h=new vt,f=new pi;let m=0;for(const g of this.list){const M=pt(g.x,g.z),v=new Vt;v.position.set(g.x,M,g.z),t.add(v);for(let E=0;E<lf;E+=1){const p=E/lf*Math.PI*2+r()*.4,S=.36+r()*.34,R=.95+r()*.25;f.setFromEuler(new ii(r()*3,r()*6,0)),u.setMatrixAt(m,h.compose(new N(g.x+Math.cos(p)*R,M+.05,g.z+Math.sin(p)*R),f,new N(S,S*.9,S))),m+=1}const d=new Nt(new Hs(.8,20).rotateX(-Math.PI/2),a);d.position.y=.16,v.add(d);const x=new Li({map:c,color:5822719,transparent:!0,opacity:.4,blending:Pi,depthWrite:!1}),_=new Nt(new Hs(ke.ventReach*1.7,32).rotateX(-Math.PI/2),x);_.position.y=.25,v.add(_);const y=new Li({color:8382207,transparent:!0,opacity:.4,blending:Pi,depthWrite:!1}),w=new Nt(new Ml(ke.ventReach-.09,ke.ventReach,56).rotateX(-Math.PI/2),y);w.position.y=.4,v.add(w),this.halos.push(x),this.edges.push(y)}}reset(){for(const e of this.list)e.left=1,e.rest=0}covers(e,t){return this.list.some(i=>i.rest<=0&&Math.hypot(i.x-e,i.z-t)<ke.ventReach)}breathe(e,t,i,r){for(const s of this.list){if(s.rest>0||r<=0||Math.hypot(s.x-t,s.z-i)>ke.ventReach)continue;const o=Math.min(r,ke.ventFlow*e,s.left*ke.ventHolds);return s.left-=o/ke.ventHolds,s.left<=.02&&(s.left=0,s.rest=ke.ventRest),o}return 0}update(e,t,i,r){let s=1/0;this.list.forEach((o,a)=>{o.rest>0?(o.rest-=e,o.rest<=0&&(o.left=1)):o.left=Math.min(1,o.left+e/60);const l=o.rest>0?.06:.45+o.left*.55,c=l*(1+Math.sin(t*2.1+a*2)*.14);this.halos[a].opacity=c*.5,this.edges[a].opacity=c*.42;const u=Math.hypot(o.x-i.x,o.z-i.z);if(u<s&&(s=u,this.light.position.set(o.x,pt(o.x,o.z)+2.2,o.z),this.light.intensity=c*46),u>30||Math.random()>e*34*l)return;const h=Math.random()*Math.PI*2,f=Math.random()*.8;r.emit({x:o.x+Math.cos(h)*f,y:pt(o.x,o.z)+.3,z:o.z+Math.sin(h)*f,vx:Math.cos(h)*.7,vy:2.2,vz:Math.sin(h)*.7,life:2.6,size:.2+Math.random()*.3,r:.4,g:.95,b:1.15,lift:1.5,drag:.35})})}}function dR(){const n=mi(611),e=[],t=new rr(.34,.46,.4,12,1);t.translate(0,.18,0),e.push(Kt(t,6965850,12619944));for(let i=0;i<26;i+=1){const r=i*2.4,s=.1+Math.sqrt(i/26)*.3,o=s+.2+n()*.35,a=.75+n()*.25;e.push(Kt(tn([[Math.cos(r)*s,.32,Math.sin(r)*s],[Math.cos(r)*o*.9,a*.72,Math.sin(r)*o*.9],[Math.cos(r)*o*1.25,a,Math.sin(r)*o*1.25]],[.062,.052,.036],4,4),11040908,16777215))}return or(e)}function pR(){const n=[Kt(new vn(.3,12,8),9079434)],e=new N(0,1,0),t=new N,i=new pi;for(let s=0;s<46;s+=1){const o=1-s/46*1.35,a=Math.sqrt(Math.max(0,1-o*o));t.set(Math.cos(s*2.4)*a,o,Math.sin(s*2.4)*a);const l=new Gs(.024,.42,3,1,!0);l.translate(0,.46,0),l.applyQuaternion(i.setFromUnitVectors(e,t)),n.push(Kt(l,16777215))}const r=or(n);return r.translate(0,.2,0),r}function mR(){const n=[];for(let t=0;t<5;t+=1){const i=t/5*Math.PI*2,r=(s,o)=>[Math.cos(i+o)*s,.05,Math.sin(i+o)*s];n.push(Kt(tn([r(0,0),r(.3,.05),r(.62,.16)],[.17,.13,.04],8,7,2),11579568,16777215))}const e=or(n);return e.scale(1,.62,1),e.computeVertexNormals(),e}function gR(){const n=new vn(.32,22,4,0,Math.PI*2,0,Math.PI/2),e=n.attributes.position;for(let t=0;t<e.count;t+=1){const i=Math.atan2(e.getZ(t),e.getX(t)),r=1+Math.cos(i*11)*.07,s=1-Math.max(0,-Math.sin(i))*.32;e.setXYZ(t,e.getX(t)*r*s,e.getY(t)*.42*r,e.getZ(t)*r*s)}return n.computeVertexNormals(),Kt(n,14205104,16777215)}const cf=22,vR=46;function xR(n){const e=new dm,t=new vn(20,24,12),i=t.attributes.position.count,r=new Float32Array(i*3);for(let c=0;c<i;c+=1){const u=Math.pow(Math.max(0,t.attributes.position.getY(c)/40+.5),2);r[c*3]=.02+u*.3,r[c*3+1]=.06+u*.95,r[c*3+2]=.1+u*1.05}t.setAttribute("color",new An(r,3)),e.add(new Nt(t,new Li({side:Xn,vertexColors:!0})));const s=new Li;s.color.setRGB(5,6,5);const o=new Nt(new vn(3,12,8),s);o.position.set(5,15,-5),e.add(o);const a=new pl(n.renderer),l=a.fromScene(e,.05).texture;return a.dispose(),l}function _R(n,e){const t=mi(4107),i=()=>n.quality==="high"?1:n.quality==="medium"?.7:.45,r={uTime:{value:0},uFocus:{value:new N(Ji.x,3,Ji.z)},uCaustic:{value:y3(n)},uCausticLight:{value:new Ge(.3,.82,.95)},uSurge:{value:0},uHunter:{value:new N(0,-99,0)}},s=new Ge(471615),o=new Ge(1712968),a=s.clone(),l=new Ge,c=new fm(s.getHex(),.0165);e.fog=c,e.background=a,e.environment=xR(n),e.environmentIntensity=.42,e.add(new uM(6272216,1057326,.62));const u=new Jd(12904178,1.55);u.castShadow=!0,u.shadow.camera.left=-30,u.shadow.camera.right=30,u.shadow.camera.top=30,u.shadow.camera.bottom=-30,u.shadow.camera.near=1,u.shadow.camera.far=90,u.shadow.bias=-8e-4,u.shadow.normalBias=.06,u.shadow.radius=2.2,e.add(u,u.target);const h=h3(n);h.map.repeat.set(26,26),h.bump.repeat.set(26,26);const f=yr(new Lt({map:h.map,bumpMap:h.bump,bumpScale:2.4,roughness:.92,vertexColors:!0}),r,{caustics:!0}),m=Tm(n),g=yr(new Lt({map:m.map,bumpMap:m.bump,bumpScale:3,roughness:.86}),r,{caustics:!0}),M=bM(n),v=yr(new Lt({map:M.map,bumpMap:M.bump,bumpScale:1.6,roughness:.7,vertexColors:!0,side:rn}),r,{caustics:!0}),d=f3(n),x=yr(new Lt({map:d.map,bumpMap:d.bump,bumpScale:1,roughness:.5,vertexColors:!0,side:rn,emissive:1844744}),r,{sway:!0,thin:!0}),_=yr(new _m({depthPacking:O_,side:rn}),r,{sway:!0}),y=new pi,w=new ii,E=(te,oe,Se,re,Ye,Ae,qe,C=0)=>new vt().compose(new N(te,oe,Se),y.setFromEuler(w.set(C,re,C*.7)),new N(Ye,Ae,qe)),p=new Ge,S=[],R=(te,oe,Se,re,Ye,Ae=!1,qe=null)=>{const C=Ae?cf:vR,T=new Map;Se.forEach((Z,he)=>{const le=`${Math.floor(Z.elements[12]/C)},${Math.floor(Z.elements[14]/C)}`,Me=T.get(le);Me?Me.push(he):T.set(le,[he])});for(const Z of T.values()){for(let le=Z.length-1;le>0;le-=1){const Me=Math.floor(t()*(le+1)),Le=Z[le];Z[le]=Z[Me],Z[Me]=Le}const he=new hs(te,oe,Z.length);Z.forEach((le,Me)=>{he.setMatrixAt(Me,Se[le]),he.setColorAt(Me,re?re[le]:p.setScalar(.7+t()*.45))}),he.castShadow=Ye,he.receiveShadow=!0,qe&&(he.customDepthMaterial=qe),he.computeBoundingSphere(),he.boundingSphere&&(he.boundingSphere.radius+=3.5),Ae&&S.push({mesh:he,full:Z.length}),e.add(he)}},b=(te,oe,Se,re)=>{const Ye=t()*Math.PI*2,Ae=Math.sqrt(Se*Se+t()*(re*re-Se*Se));return{x:te+Math.cos(Ye)*Ae,z:oe+Math.sin(Ye)*Ae}},L=new bi(210,210,150,150);L.rotateX(-Math.PI/2);const I=L.attributes.position,V=new Float32Array(I.count*3);for(let te=0;te<I.count;te+=1){const oe=I.getX(te),Se=I.getZ(te);I.setY(te,pt(oe,Se));const re=wm(oe,Se),Ye=Math.min(1,Math.max(0,(Math.hypot(oe,Se)-51)/7)),Ae=.86+t()*.2;V[te*3]=(.52-re*.28-Ye*.22)*Ae,V[te*3+1]=(.62-re*.24-Ye*.24)*Ae,V[te*3+2]=(.72-re*.38-Ye*.22)*Ae}L.setAttribute("color",new An(V,3)),L.computeVertexNormals();const P=new Nt(L,f);P.receiveShadow=!0,e.add(P);const H=[Ts(3),Ts(8),Ts(15)],X=[],U=H.map(()=>[]),G=(te,oe,Se,re,Ye=1)=>{(Se<1?X:U[Math.floor(t()*H.length)]).push(E(te,pt(te,oe)+Se*Ye*(.5-re),oe,t()*6.3,Se*(.9+t()*.2),Se*Ye,Se*(.9+t()*.2),(t()-.5)*.4))};for(const te of er){G(te.x,te.z,te.r,.15);for(let oe=0;oe<4;oe+=1){const Se=b(te.x,te.z,te.r,te.r*1.35);G(Se.x,Se.z,.3+t()*.6,.1)}}for(let te=0;te<84;te+=1){const oe=te/84*Math.PI*2+(t()-.5)*.05;for(const Se of[53.5,60,68]){const re=Se+(t()-.5)*3,Ye=Math.cos(oe)*re,Ae=Math.sin(oe)*re;Math.hypot(Ye-bt.x,Ae-bt.z)<5.4||G(Ye,Ae,Se<55?1.5+t()*1.7:2.6+t()*2.6,.2,.8+t()*.5)}}for(let te=0;te<90;te+=1){const oe=b(0,0,0,50);G(oe.x,oe.z,.15+t()*.35,.1)}const O=Math.atan2(bt.x,bt.z);for(let te=0;te<9;te+=1){const oe=te/8*Math.PI,Se=Math.cos(oe)*3.1,re=bt.x+Math.cos(O)*Se+Math.sin(O)*1.4,Ye=bt.z-Math.sin(O)*Se+Math.cos(O)*1.4;U[te%3].push(E(re,pt(bt.x,bt.z)+Math.sin(oe)*2.9+.3,Ye,t()*6.3,1.5,1.25,1.5,t()))}H.forEach((te,oe)=>R(te,g,U[oe],null,!0)),R(Ts(22,9,6),g,X,null,!0);const K=new Nt(new Hs(2.6,28),new Lt({color:132359,roughness:1,map:m.map}));K.position.set(bt.x+Math.sin(O)*1.7,pt(bt.x,bt.z)+1.3,bt.z+Math.cos(O)*1.7),K.rotation.y=O+Math.PI,e.add(K);const z=[];for(let te=0;te<9;te+=1){const oe=te*2.4,Se=.25+te%3*.22;z.push(Kt(tn([[0,0,0],[Math.cos(oe)*Se*.5,.4,Math.sin(oe)*Se*.5],[Math.cos(oe+.3)*Se,.75+te%4*.14,Math.sin(oe+.3)*Se]],[.1,.075,.05],6,5,3),9067098,16777215))}const $=[];for(let te=0;te<6;te+=1){const oe=.5+te*7%5*.18,Se=new Ku([new ve(.09,0),new ve(.15,oe*.6),new ve(.2,oe),new ve(.15,oe),new ve(.1,oe*.5)],12);Se.translate(Math.cos(te*1.9)*.3,0,Math.sin(te*1.9)*.3),$.push(Kt(Se,6969978,16777215))}const ue=Ts(29,14,9);ue.scale(.6,.5,.6);const Y=[or(z),or($),Kt(ue,10526880,16777215)],W=Y.map(()=>[]),ce=Y.map(()=>[]),pe=[[14708826,14177674,15243852],[12093656,14729312,6863040],[9416282,13138528,10127032]],ye=te=>{const oe=Math.floor(t()*Y.length),Se=.7+t()*1.1;W[oe].push(E(te.x,pt(te.x,te.z)-.05,te.z,t()*6.3,Se,Se,Se)),ce[oe].push(new Ge(pe[oe][Math.floor(t()*3)]))};for(const te of er)for(let oe=0;oe<9;oe+=1)ye(b(te.x,te.z,te.r,te.r*1.8));for(let te=0;te<150;te+=1)ye(b(0,0,47,54));for(const te of Ar)for(let oe=0;oe<12;oe+=1){const Se=b(te.x,te.z,xt+1.2,xt+2.6);Math.hypot(Se.x,Se.z)>Math.hypot(te.x,te.z)-2&&ye(Se)}Y.forEach((te,oe)=>R(te,v,W[oe],ce[oe],!0));const Ue=[nf(5,26),nf(6,22),nf(7,30)],et=Ue.map(()=>[]),Be=(te,oe,Se)=>{const re=.75+t()*.45;et[(Math.floor(te/cf)*5+Math.floor(oe/cf)*3+60)%Ue.length].push(E(te,pt(te,oe)-.1,oe,t()*6.3,re,Se,re))};for(const te of TM){const oe=Math.round(te.r*te.r*.95);for(let Se=0;Se<oe;Se+=1){const re=b(te.x,te.z,0,te.r);Be(re.x,re.z,4.2+t()*4.4*(1-Math.hypot(re.x-te.x,re.z-te.z)/te.r*.5))}}for(let te=0;te<260;te+=1){const oe=b(0,0,53,66);Math.hypot(oe.x-bt.x,oe.z-bt.z)>6&&Be(oe.x,oe.z,4+t()*4)}Ue.forEach((te,oe)=>{R(te,x,et[oe],null,!0,!0,_)});const nt=[];for(let te=0;te<520;te+=1){const oe=b(0,0,0,52);if(Ar.some(re=>Math.hypot(oe.x-re.x,oe.z-re.z)<xt+.6))continue;const Se=.9+t()*.9;nt.push(E(oe.x,pt(oe.x,oe.z)-.05,oe.z,t()*6.3,Se,.8+t()*.9,Se))}R(E3(9,13),x,nt,null,!1,!0);const je=yr(new Lt({map:M.map,bumpMap:M.bump,bumpScale:.6,roughness:.42,vertexColors:!0,emissive:2364448}),r,{sway:!0,bend:.2}),de=[{geometry:dR(),material:je,amount:34,low:.8,high:1.5,tones:[15760040,9429192,13148400],tilt:0},{geometry:pR(),material:v,amount:26,low:.7,high:1.3,tones:[3811930,5906496,2372682],tilt:.2},{geometry:mR(),material:v,amount:32,low:.7,high:1.4,tones:[14176362,12090048,13662808],tilt:0},{geometry:gR(),material:v,amount:54,low:.5,high:1.2,tones:[15259848,13150384,11057344],tilt:.5}],we=[];for(const te of de){const oe=[],Se=[];for(let re=0;re<te.amount;re+=1){const Ye=er[re%er.length],Ae=re%2===0?b(Ye.x,Ye.z,Ye.r+.4,Ye.r*2.6):b(0,0,4,50);if(Ar.some(C=>Math.hypot(Ae.x-C.x,Ae.z-C.z)<xt+3))continue;const qe=te.low+t()*(te.high-te.low);oe.push(E(Ae.x,pt(Ae.x,Ae.z)-.03,Ae.z,t()*6.3,qe,qe,qe,(t()-.5)*te.tilt)),Se.push(new Ge(te.tones[Math.floor(t()*te.tones.length)])),we.push(Ta(new vt,Ae.x,Ae.z,qe*1.9))}R(te.geometry,te.material,oe,Se,!0)}for(const te of er)we.push(Ta(new vt,te.x,te.z,te.r*3.5));for(const te of Ar)for(let oe=0;oe<15;oe+=1){const Se=Math.atan2(-te.x,-te.z)+Mr+(Math.PI*2-Mr*2)*oe/14;we.push(Ta(new vt,te.x+Math.sin(Se)*xt,te.z+Math.cos(Se)*xt,1.5))}for(const te of W)for(const oe of te)we.push(Ta(new vt,oe.elements[12],oe.elements[14],2.2));const _e=new hs(new bi(1,1).rotateX(-Math.PI/2),CM(n),we.length);we.forEach((te,oe)=>_e.setMatrixAt(oe,te)),_e.frustumCulled=!1,_e.renderOrder=-2,e.add(_e);const xe={value:new Ge(3967616)},Ie=new wn({uniforms:{uMap:{value:w3(n)},uLight:xe},vertexShader:"varying vec2 vUv; varying float vFar; void main() { vUv = uv; vec4 at = modelViewMatrix * vec4(position, 1.0); vFar = -at.z; gl_Position = projectionMatrix * at; }",fragmentShader:`uniform sampler2D uMap; uniform vec3 uLight; varying vec2 vUv; varying float vFar;
void main() {
  gl_FragColor = vec4(texture2D(uMap, vUv).rgb * uLight * smoothstep(7.0, 22.0, vFar) * exp(-vFar * 0.012), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,transparent:!0,blending:Pi,depthWrite:!1,side:rn}),tt=[];for(let te=0;te<14;te+=1){const oe=new Nt(new bi(5+t()*6,34),Ie),Se=b(0,0,12,54);oe.position.set(Se.x,14,Se.z),oe.rotation.set(0,t()*3.1,.24),e.add(oe),tt.push(oe)}const ze=new N(14,44,-16),it=new N(0,1,0).cross(ze).normalize(),rt=ze.clone().cross(it).normalize();let st=null;const B=()=>{if(n.quality===st)return;st=n.quality;const te=st==="high"?2048:1024;u.shadow.mapSize.x!==te&&(u.shadow.mapSize.set(te,te),u.shadow.map&&(u.shadow.map.dispose(),u.shadow.map=null));for(const oe of S)oe.mesh.count=Math.ceil(oe.full*i())};return B(),{uniforms:r,detail:i,update(te,oe,Se,re){B(),r.uTime.value=oe,r.uFocus.value.copy(Se),r.uSurge.value+=(re-r.uSurge.value)*Math.min(1,te),a.lerp(l.copy(s).lerp(o,re),Math.min(1,te*1.5)),c.color.copy(a),u.intensity=1.55-re*.6,r.uCausticLight.value.setRGB(.3+re*.04,.82-re*.4,.95-re*.15);const Ye=60/u.shadow.mapSize.x,Ae=Math.round((Se.x*it.x+Se.z*it.z)/Ye)*Ye,qe=Math.round((Se.x*rt.x+Se.z*rt.z)/Ye)*Ye;u.target.position.copy(it).multiplyScalar(Ae).addScaledVector(rt,qe),u.target.position.addScaledVector(ze,-u.target.position.y/ze.y),u.position.copy(u.target.position).add(ze),tt.forEach((C,T)=>{C.rotation.z=.24+Math.sin(oe*.17+T)*.06}),xe.value.setRGB(.05,.27,.25).multiplyScalar(.75+Math.sin(oe*.4)*.18)}}}const MR=24,sv=1.02,ov=45,uf="#ffc873",lo="#7ff2cf",av="#ff8f9b",yR="#93e6ff",Sc=n=>{const e=Math.max(0,Math.ceil(n));return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`};function SR(n){const e=new dm,t=new Zn(ov,16/9,.5,260);n.renderer.toneMappingExposure=1.12;const i=_R(n,e),r=O3(n,e,i.uniforms),s=A3(n,e),o=new G3(n,e,i.uniforms),a=new P3(n,e),l=new X3(n,e),c=new T3(n,e),u=new fR(n,e,i.uniforms);o.cover=(q,me)=>u.covers(q,me);const h=new ep(n.quality==="low"?500:1400);e.add(h.points);const f=r3(n),m=nR(n,e,t),g=new oR(n,e),M=new C3(n,e,64),v=ao(e,16762995),d=ao(e,14679295),x=ao(e,16733288,9),_=ao(e,16753978,40),y=ao(e,5238976),w=ao(e,11044095),E=new Sl(15268863,0,40,1.3);e.add(E);const p=new N(Ji.x,0,Ji.z),S=new N,R=new N,b=new N,L=new ve;let I=Math.PI,V=0,P=0,H=sv,X=0,U=0,G=!1,O=0,K=ke.tideStart,z=0,$=1,ue=0,Y=0,W=0,ce=0,pe=1,ye=ke.flareCharges,Ue=0,et=0,Be=0,nt=0,je=0,de=0,we=0,_e=Qg({}),xe=0,Ie=!1,tt=0,ze=0,it=0,rt=0,st=0,B=0,te=0,oe=0,Se=0,re=!1,Ye=ke.hold,Ae=-99,qe=-99,C=0,T=!1,Z=0;const he=[],le=new Set,Me=[];let Le="keyboard";const ae=(q,me,Ve)=>Le==="touch"?Ve:Le==="gamepad"?me:q,fe=()=>ae("Press Shift to kick into it","Press B to kick into it","Tap Kick to dash into it"),Re=()=>ae("Press G to flare it or Shift to kick into it","Pull the left trigger to flare it or press B to kick into it","Tap Flare, or Kick to dash into it"),D=()=>re?1:Math.min(.85,Math.max(0,1-K/40)),se=(q,me)=>{n.hud.say(q,me),Z=me},ne=(q,me)=>{le.has(q)||(le.add(q),he.push(me))},be=(q,me,Ve,mt,Ke)=>{Me.length>7&&Me.shift(),Me.push({x:q,y:me,z:Ve,text:mt,color:Ke,age:0})},Te=q=>{const me=Math.round(q*_e.score);return z+=me,me},F=q=>{if(!(q>=Ru.length||Se>q)){Se=q+1;for(const me of o.bring(q))h.burst(me.x,me.y,me.z,14,2.5,1.4,.24,1.6,1.1,.5,.6);q>0&&f.play("wave")}},Q=(q,me,Ve,mt=0)=>{const Ke=me-p.x,Yt=Ve-p.z,lt=Ke*Math.cos(P)-Yt*Math.sin(P);f.play(q,mt,Math.max(-.8,Math.min(.8,lt/18)),Math.max(.35,Math.min(1,1.15-Math.hypot(Ke,Yt)/55)))},ge=q=>{G||(G=!0,f.play(q.won?"win":"lose"),n.end({...q,results:[{label:"Seahorses penned",value:`${et}/${yi}`},{label:"Pens closed",value:`${Be}/${r.list.length}`},{label:"Saved from the moray",value:String(nt)},{label:"Lost to the moray",value:String(je)},{label:"Most at once",value:String(oe)},{label:"Time in the water",value:Sc(Math.floor(O))}]}))},J={leaves(){Q("leaves",a.x,a.z),we<3?(we=3,se("The moray is out. It goes for seahorses that stray far from you.",5)):re&&se("The moray is out. It wants the nets.",3)},coils(q,me){Q("coil",a.x,a.z),me?ne("net",`It coils in front of a net before it rams it. ${Re()}.`):q&&ne("parry",`It coils before it strikes. ${fe()} then and it breaks off.`)},strikes(){Q("strike",a.x,a.z),Ee(a.x,a.z,14),g.startle(a.x,a.z,10)},catches(q){Q("catch",q.x,q.z),h.burst(q.x,q.y,q.z,26,4,.8,.3,2,.6,.4),se(`The moray has one. ${Re()} before it gets home.`,4.5)},drops(q){nt+=1,be(q.x,q.y+1,q.z,`Saved +${Te(75)}`,uf),Q("drop",q.x,q.z),h.burst(q.x,q.y,q.z,40,5,1,.3,2,1.4,.5,1),se("It let go.",2.5)},eats(){je+=1,Q("eaten",a.x,a.z);const q=ke.herd-je-yi;se(q>0?`Lost one. You can spare ${q} more.`:q===0?"Lost one. You cannot spare another.":"Too few are left.",4.5)},bites(q,me){if(G||ue>0)return!1;$=Math.max(0,$-ke.bite),Ae=O,be(p.x,p.y+1.4,p.z,"Bitten, air lost",av),ue=1.4,Y=1;const Ve=Math.hypot(p.x-q,p.z-me)||1;return S.x+=(p.x-q)/Ve*12,S.z+=(p.z-me)/Ve*12,X=.5,f.play("bite"),h.burst(p.x,p.y,p.z,50,5,1.4,.3,.7,1,1.1,3),!0},parried(){m.shock(p,.9);const q=ye<ke.flareCharges;ye=Math.min(ke.flareCharges,ye+1),Q("parry",a.x,a.z),Xe(.35);const me=Te(60);be(a.x,3,a.z,q?`Strike broken +${me}, flare back`:`Strike broken +${me}`,lo),h.burst(a.x,1.6,a.z,46,9,.7,.3,.9,2,1.7)},stung(){w.age=0,w.mesh.position.set(a.x,pt(a.x,a.z)+1,a.z),Q("stun",a.x,a.z),Xe(.3),be(a.x,3,a.z,`Moray stung +${Te(90)}`,lo),h.burst(a.x,1.6,a.z,70,8,1.1,.32,1.1,.8,2.2),se("It struck a jellyfish and it is stunned.",3)},rams(q){const me=r.list.indexOf(q);q.wear+=1,q.jolt=1,X=Math.max(X,.3),Q("ram",a.x,a.z),h.burst(a.x,1.5,a.z,40,7,.9,.34,1.6,.7,.6),Ee(a.x,a.z,16),m.shock(p.clone().set(a.x,1.5,a.z),.7),q.wear>=_e.rams?Ce(q,me,"rammed"):se(`The ${Ea[me]} net is holding. ${q.wear+1===_e.rams?"One more ram will":"Two more rams will"} open it.`,3.5)}},Ee=(q,me,Ve)=>{for(let mt=0;mt<Ve;mt+=1){const Ke=Math.random()*Math.PI*2,Yt=.8+Math.random()*2.4;h.emit({x:q,y:pt(q,me)+.3,z:me,vx:Math.cos(Ke)*Yt,vy:.5+Math.random()*.9,vz:Math.sin(Ke)*Yt,life:1.2+Math.random()*1.2,size:.7+Math.random()*.7,r:.13,g:.13,b:.1,drag:1.5})}},Xe=q=>{X=Math.max(X,q),n.reducedMotion||(rt=.1)},Ce=(q,me,Ve)=>{q.closed=!1,q.wear=0,q.jolt=1;const mt=o.escape(me,q,2);q.count-=mt.length,et-=mt.length,Be-=1;for(const Ke of mt)h.burst(Ke.x,Ke.y,Ke.z,20,4,.9,.28,2,1,.5);Q("burst",q.x,q.z),se(`The ${Ea[me]} pen is ${Ve} open and two are out. ${re?"Herd them back in before the reseal clock runs out.":"Herd them back in."}`,5)},ft={sets(q,me){Q("crab",c.x,c.z),se(`A crab is going for the ${me} net. ${fe()}. Light does not scare it.`,5)},snips(){Math.max(0,1-Math.hypot(c.x-p.x,c.z-p.z)/40)>.1&&Q("snip",c.x,c.z);const me=r.list[c.target];me&&(me.jolt=Math.max(me.jolt,.4)),h.burst(c.x,1.2,c.z,6,3,.5,.2,1.6,1.3,.8)},cuts(q){Ce(q,r.list.indexOf(q),"cut")},tossed(){Q("toss",c.x,c.z),Xe(.22),be(c.x,2.4,c.z,`Crab off +${Te(50)}`,lo),Ee(c.x,c.z,18),m.shock(p,.6)}},ot={diverX:0,diverZ:0,playing:!1,threat:null,currentX:0,currentZ:0,pens:r.list,lure:!1,jellies:l.list,stings:(q,me)=>l.touching(q,me)!==null,stung(q){Q("sting",q.x,q.z),h.burst(q.x,q.y,q.z,18,4,.7,.24,1,.7,2.1),ne("numb","A stung seahorse hangs numb. Brush against it to wake it before the moray comes.")},woke(q){f.play("wake"),be(q.x,q.y+1,q.z,"Awake",uf),h.burst(q.x,q.y,q.z,22,4,.9,.24,2,1.4,.6,1)},penned(q,me){if(me.count+=1,et+=1,B=te>0?B+1:1,te=ke.chainTime,oe=Math.max(oe,B),et>st){st=et;const Ve=Math.min(ke.chainMost,B)-1,mt=_e.tidePerSeahorse+Ve*1.5;re||(K+=mt);const Ke=Te(100+Ve*30);be(q.x,q.y+1.4,q.z,B>1?`${B} together +${Ke}, tide +${Math.round(mt)} s`:`+${Ke}, tide +${Math.round(mt)} s`,B>1?lo:uf)}if(Q("penned",q.x,q.z,et-1),h.burst(q.x,q.y,q.z,24,4,.9,.26,2,1.3,.5,1),me.count<ke.penHolds){et===1&&ne("together","Penned. Each one holds the tide back, and longer when they come in together.");return}if(me.closed=!0,Be+=1,me.wear=0,Q("closed",me.x,me.z),m.shock(p.clone().set(me.x,1.5,me.z),.6),y.age=0,y.mesh.position.set(me.x,pt(me.x,me.z)+.6,me.z),h.burst(me.x,3,me.z,90,8,1.8,.3,.5,2,1.5,1),me.paid){se("That net is drawn again.",3);return}if(me.paid=!0,re||(K+=ke.tidePerPen),$=Math.min(1,$+ke.bite),be(me.x,4.6,me.z,`Pen full +${Te(250)}, tide +${ke.tidePerPen} s`,lo),Be<r.list.length){for(const Ve of r.list)Ve.lit=!0;r.list.filter(Ve=>Ve.paid).length===1?(f.play("lit"),se("That pen is full. The other two are lit, and more seahorses have come in to the east.",6)):se("Two pens are full. One to go, and the moray is getting bolder.",5)}}},At={diverX:0,diverZ:0,diverKicking:!1,pace:1,flock:o,pens:r.list,jellies:l,awake:!1,ramming:!1},kt=(q,me,Ve)=>{const mt=MR*Math.min(1.5,Math.max(1,1.15/t.aspect))*(1+ze*.1),Ke=ov+(n.reducedMotion?0:it*6-xe*2.5);Math.abs(t.fov-Ke)>.01&&(t.fov=Ke,t.updateProjectionMatrix());const Yt=Ve&&t.aspect>1.2?-5.5:0,lt=Ve?0:.22,A=p.x+S.x*lt+Math.cos(P)*Yt,k=p.z+S.z*lt-Math.sin(P)*Yt,ie=me?1:1-Math.exp(-q*6);b.x+=(A-b.x)*ie,b.z+=(k-b.z)*ie,b.y+=(p.y-b.y)*ie;const ee=Ve?.62:H,j=Math.cos(ee)*mt;t.position.set(b.x+Math.sin(P)*j,b.y+Math.sin(ee)*mt,b.z+Math.cos(P)*j),t.position.y=Math.max(t.position.y,pt(t.position.x,t.position.z)+5),X>.001&&(n.reducedMotion||(t.position.x+=(Math.random()-.5)*X,t.position.y+=(Math.random()-.5)*X),X*=Math.max(0,1-q*7)),t.lookAt(b),ze>.02&&!n.reducedMotion&&t.rotateZ(Math.sin(U*.9)*.022*ze),t.updateMatrixWorld(!0)},_n=q=>{if(Math.random()<q*26){const me=Math.random()*Math.PI*2,Ve=Math.random()*19;h.emit({x:b.x+Math.cos(me)*Ve,y:.5+Math.random()*10,z:b.z+Math.sin(me)*Ve,vx:ot.currentX*.8,vy:.08,vz:ot.currentZ*.8,life:5,size:.1,r:.35,g:.75,b:.65})}if(Math.sin(U*1.7)>.55&&Math.random()<q*22&&h.emit({x:p.x+Math.sin(I)*1.3+(Math.random()-.5)*.3,y:p.y+.3,z:p.z+Math.cos(I)*1.3+(Math.random()-.5)*.3,vx:(Math.random()-.5)*.5,vy:1.2,vz:(Math.random()-.5)*.5,life:2.4,size:.16+Math.random()*.12,r:.5,g:.85,b:.9,lift:1.4,drag:.4}),Math.random()<q*90*ze){const me=Math.random()*Math.PI*2,Ve=Math.random()*20;h.emit({x:b.x+Math.cos(me)*Ve-ot.currentX*3,y:.5+Math.random()*5,z:b.z+Math.sin(me)*Ve-ot.currentZ*3,vx:ot.currentX*6,vy:.2,vz:ot.currentZ*6,life:1.6,size:.12+Math.random()*.16,r:.7,g:.85,b:1.4})}if(c.mood==="walk"&&Math.random()<q*9&&Ee(c.x+(Math.random()-.5)*2,c.z+(Math.random()-.5)*2,1),xe>.3)for(const me of o.horses)me.state==="free"&&me.called>0&&Math.random()<q*5&&h.emit({x:me.x,y:me.y+.5,z:me.z,vx:(s.lampAt.x-me.x)*.9,vy:.3,vz:(s.lampAt.z-me.z)*.9,life:.9,size:.17,r:2,g:1.3,b:.5});a.mood==="stun"&&Math.random()<q*30&&h.emit({x:a.x+(Math.random()-.5)*1.6,y:2+Math.random(),z:a.z+(Math.random()-.5)*1.6,vx:0,vy:1,vz:0,life:.5,size:.26,r:1.2,g:.8,b:2.4}),a.hunting&&Math.random()<q*14&&h.emit({x:a.x,y:pt(a.x,a.z)+.4,z:a.z,vx:(Math.random()-.5)*1.4,vy:.5,vz:(Math.random()-.5)*1.4,life:1.6,size:.5,r:.16,g:.18,b:.12,drag:.8})},dn=(q,me,Ve,mt)=>{if(q.age>=1)return;q.age=Math.min(1,q.age+me/mt);const Ke=1-Math.pow(1-q.age,2.4);q.mesh.visible=q.age<1,q.mesh.scale.setScalar(.5+Ke*(Ve-.5)),q.opacity.value=(1-q.age)*(n.reducedMotion?.55:1.3)},xi=(q,me)=>{U+=q,Ue=Math.max(0,Ue-q*1.1),Y=Math.max(0,Y-q*1.6),p.y+=(pt(p.x,p.z)+2.7-p.y)*Math.min(1,q*5),s.group.position.copy(p),s.group.rotation.y=I,s.group.visible=!(ue>0&&!G&&!n.reducedMotion&&Math.floor(U*12)%2===0),s.update(q,{time:U,speed:me,kicking:W>0,ringing:Math.max(Ue,xe*.4),turning:V}),s.lantern.intensity=34+Ue*26+xe*30,s.lantern.distance=18+xe*8,it=Math.max(0,it-q*3.2),ze+=((re||D()>.6?1:0)-ze)*Math.min(1,q*.8),_.mesh.visible=xe>.05,_.mesh.visible&&(_.mesh.position.set(p.x,pt(p.x,p.z)+.6,p.z),_.mesh.scale.setScalar(ke.lureReach*xe*(n.reducedMotion?1:1+Math.sin(U*7)*.012)),_.opacity.value=xe*.62,_.turn.value=n.reducedMotion?0:U*1.6),dn(y,q,xt*3,1.4),dn(w,q,5,.6),l.draw(U,n.reducedMotion),c.draw(q,U),u.update(q,U,b,h);for(let Ke=Me.length-1;Ke>=0;Ke-=1)Me[Ke].age+=q,Me[Ke].age>LM&&Me.splice(Ke,1);E.intensity=Math.max(0,E.intensity-E.intensity*q*5),dn(v,q,ke.chimeReach,1),dn(d,q,ke.flareReach,.55),x.mesh.visible=a.warning>.02,x.mesh.visible&&(x.mesh.position.set(a.x,pt(a.x,a.z)+.4,a.z),x.mesh.scale.setScalar(2.4+(n.reducedMotion?0:Math.sin(U*16)*.2)),x.opacity.value=a.warning*1.6,x.turn.value=n.reducedMotion?0:U*9),_n(q),i.update(q,U,p,D()),r.update(q,U,p);const Ve=a.hunting||a.mood==="slip";if(g.update(q,U,p,a.hunting?a:null,i.detail()),Ve?i.uniforms.uHunter.value.set(a.x,pt(a.x,a.z)+1.2,a.z):i.uniforms.uHunter.value.y=-99,M.begin(),M.put(p.x,p.z,2.6,5.4,I),Ve)for(const Ke of[.02,.2,.4,.6,.8]){const Yt=a.along01(Ke);M.put(Yt.x,Yt.z,2.8-Ke*1.4)}c.mood!=="away"&&M.put(c.x,c.z,4.6,4);for(const Ke of l.list)Ke.live&&M.put(Ke.x,Ke.z,3.4*Ke.shown);for(const Ke of o.horses)Ke.state!=="away"&&Ke.state!=="gone"&&M.put(Ke.x,Ke.z,1.9*Ke.shown);M.end(n.quality!=="low"),o.draw(U,t,p),n.renderer.getDrawingBufferSize(L),h.update(q,L.y,t.fov),m.update(q),m.time.value=U,m.tide.value=D();const mt=Math.max(0,.4-$)*1.4;m.hurt.value=Math.min(.85,mt+(n.reducedMotion?Y*.3:Y*.8))},_i=(q,me)=>{P-=me.look.x,H=Math.max(.84,Math.min(1.34,H-me.look.y));const Ve=-Math.sin(P)*me.move.y+Math.cos(P)*me.move.x,mt=-Math.cos(P)*me.move.y-Math.sin(P)*me.move.x,Ke=Math.hypot(Ve,mt),Yt=wm(p.x,p.z),lt=ke.swim*(1-Yt*.32)*(1-xe*(1-ke.lureSwim)),A=ce<=0;if(ce=Math.max(0,ce-q),!A&&ce<=0&&f.play("ready"),me.pressed("dash")&&(ce<=0?(W=ke.kickTime,Ie=!1,ce=ke.kickRest,Ke>.2?R.set(Ve/Ke,0,mt/Ke):R.set(Math.sin(I),0,Math.cos(I)),f.play("kick"),it=1,Ee(p.x,p.z,7),g.startle(p.x,p.z,5),$-=ke.kickAir,h.burst(p.x-R.x,p.y,p.z-R.z,22,3,1,.24,.5,.9,1,2)):f.play("still")),W>0)W-=q,S.copy(R).multiplyScalar(ke.kick),Math.random()<.7&&h.emit({x:p.x-R.x*1.6,y:p.y,z:p.z-R.z*1.6,vx:-R.x*3,vy:.8,vz:-R.z*3,life:.8,size:.3,r:.6,g:1.1,b:1.2,drag:1}),l.shove(p.x,p.z,R.x,R.z)>0&&!Ie&&(Ie=!0,f.play("shove")),c.toss(p.x,p.z,ft);else{const j=1-Math.exp(-q*(Ke>.05?7:3.2));S.x+=(Ve*lt-S.x)*j,S.z+=(mt*lt-S.z)*j}p.x+=(S.x+ot.currentX*ze*.8)*q,p.z+=(S.z+ot.currentZ*ze*.8)*q;for(const j of er){const De=p.x-j.x,We=p.z-j.z,Ne=Math.hypot(De,We)||.01;if(Ne>j.r+.7)continue;p.x=j.x+De/Ne*(j.r+.7),p.z=j.z+We/Ne*(j.r+.7);const Fe=-(S.x*De+S.z*We)/Ne;if(Fe>0){const Ze=S.z*De-S.x*We>=0?1:-1;p.x-=We/Ne*Ze*Fe*.75*q,p.z+=De/Ne*Ze*Fe*.75*q}}const k=Math.hypot(p.x,p.z);k>Hi&&(p.x*=Hi/k,p.z*=Hi/k);const ie=Math.hypot(S.x,S.z),ee=I;return ie>.6&&(I=Is(I,Math.atan2(S.x,S.z),q*9)),V=(I-ee)/Math.max(q,.001),Math.min(1,ie/ke.swim)},jt=(q,me)=>{if(pe<1&&(pe=Math.min(1,pe+q/ke.chimeRest),pe>=1&&f.play("ready")),ye<ke.flareCharges&&(ye=Math.min(ke.flareCharges,ye+q/ke.flareRest)),me.pressed("primary"))if(pe>=1){pe=0,Ue=1,v.age=0,v.mesh.position.set(p.x,p.y,p.z),f.play("chime"),m.shock(p,.4);const Ve=o.call(p.x,p.z);a.hear(p.x,p.z),h.burst(s.lampAt.x,s.lampAt.y,s.lampAt.z,30,5,1,.22,2,1.4,.5),Ve>0&&we<2&&(we=2,ne("chime","They follow the chime for a few breaths, four at a time. The moray hears it too.")),Ve===0&&be(p.x,p.y+1.4,p.z,"Too far to hear",yR)}else f.play("still");me.pressed("secondary")&&(ye>=1?(ye-=1,d.age=0,d.mesh.position.set(p.x,p.y,p.z),E.position.set(p.x,p.y+6,p.z),m.shock(p,1),g.startle(p.x,p.z,13),E.intensity=n.reducedMotion?0:300,f.play("flare"),h.burst(p.x,p.y,p.z,70,13,.8,.26,1.4,2,2.1),o.scatter(p.x,p.z,6,1.1),l.light(p.x,p.z,ke.flareReach)>0&&ne("lit","A flare lights jellyfish up. For a few seconds they sting further: you, the herd, and the moray."),a.dazzle(p.x,p.z,ke.flareReach,J)&&(be(a.x,3,a.z,`Driven off +${Te(25)}`,lo),Q("driven",a.x,a.z))):f.play("still"))},kn=q=>{const me=u.breathe(q,p.x,p.z,1-$);if(tt+=((me>0?1:0)-tt)*Math.min(1,q*8),me>0?($=Math.min(1,$+me),Math.random()<q*30&&h.emit({x:p.x+(Math.random()-.5)*1.4,y:p.y-.4,z:p.z+(Math.random()-.5)*1.4,vx:0,vy:2,vz:0,life:.9,size:.24,r:.5,g:1.2,b:1.4}),ne("vent","A vent runs dry for a while once you have used it. Seahorses in its bubbles are hidden from the moray.")):$-=q/_e.tank*(1+xe*(ke.lureAir-1)),ue<=0&&W<=0){const Ve=l.touching(p.x,p.z);if(Ve){const mt=p.x-Ve.x,Ke=p.z-Ve.z,Yt=Math.hypot(mt,Ke)||1;$-=ke.sting,qe=O,ue=1.6,Y=.7,X=Math.max(X,.3),S.set(mt/Yt*11,0,Ke/Yt*11),f.play("sting"),be(p.x,p.y+1.4,p.z,"Stung, air lost",av),h.burst(p.x,p.y,p.z,40,6,.9,.28,1.1,.7,2.2),ne("shove",`${ae("Press Shift to kick","Press B to kick","Tap Kick")} beside a jellyfish and the wake shoves it away.`)}}$=Math.max(0,$),$<.62&&ne("air","Your air is running down. Breathe in the bubbles of a vent, marked in blue."),$>.4&&(T=!1),$<.25&&(T||(T=!0,se("Almost out of air. Get to a vent.",4)),O>C&&(C=O+.5+$*2.4,f.play("low")))},ri=q=>{te=Math.max(0,te-q),te<=0&&(B=0);const me=r.list.filter(Ke=>Ke.paid).length,Ve=o.count("free")+(a.held?1:0);if(me>=1&&Se===1?F(1):Se===2&&(st>=14||Ve<=2)&&(F(2),se("The last seahorses have come in to the north, close to the moray's den.",5)),me>=1&&(l.bring(st>=16?_e.jellies[1]:_e.jellies[0],p.x,p.z),ne("jelly",`Jellyfish drift with the tide and sting. Lead the herd round them, or ${ae("press Shift","press B","tap Kick")} beside one to shove it off.`)),Se===1&&Ve===0){for(const Ke of r.list)Ke.lit=!0;F(1)}!re&&Be===r.list.length&&(re=!0,Ye=ke.hold,K=Math.min(K,_e.grace),de=0,ye=ke.flareCharges,f.play("surge"),X=.5,se("The tide is turning. Keep all three nets shut until it is over.",6)),re&&Be===r.list.length&&(Ye-=q),we===0&&O>.4&&(we=1,se("Swim at a seahorse and it backs away. Drive it west, into the lit pen.",7)),we<2&&O>13&&ne("call",`${ae("Click or press F","Pull the right trigger","Tap Chime")} to ring the chime. The nearest four follow it.`),(st>=3||O>45)&&ne("lure",`${ae("Hold E","Hold X","Hold Lantern")} and everything near follows for as long as you hold it. It burns air and draws the moray.`),Z-=q;const mt=he[0];Z<=0&&mt&&(he.shift(),se(mt,5.5))},$n=()=>{const q=Math.round(Math.hypot(a.x-p.x,a.z-p.z));return a.mood==="stun"?"Moray stunned":a.pen>=0?a.mood==="coil"?`Moray about to ram the ${Ea[a.pen]} net`:`Moray after the ${Ea[a.pen]} net, ${q} m`:a.mood==="carry"?`Moray has one, ${Math.max(0,Math.round(a.homeward))} m from home`:a.mood==="coil"?"Moray about to strike":`Moray ${q} m`},si=q=>{const me=n.hud,Ve=Be===r.list.length,mt=r.list[EM];me.objective(re?Ve?"Keep the nets shut":"Herd them back in":mt.paid||r.list.every(lt=>lt.lit)?`Pen seahorses: ${et}/${yi}`:`Fill west pen: ${mt.count}/${ke.penHolds}`),me.meter("air","Air",$),me.meter("chime","Chime",pe),me.meter("flare","Flares",ye/ke.flareCharges),me.counter("tide","Tide turns",re?null:Sc(K)),me.counter("reseal","Reseal in",re&&!Ve?Sc(K):null),me.counter("hold","Hold for",re?Sc(Ye):null),me.counter("spare","Can lose",String(Math.max(0,ke.herd-je-yi))),me.counter("score","Score",String(z));const Ke=[];if(a.hunting&&Ke.push({x:a.x,y:3.4,z:a.z,kind:"moray",text:$n()}),c.active){const lt=Math.round(Math.hypot(c.x-p.x,c.z-p.z));Ke.push({x:c.x,y:2.6,z:c.z,kind:"crab",text:c.mood==="snip"?`Crab cutting the net ${Math.round(c.cut*100)}%, ${lt} m`:`Crab ${lt} m`})}for(const lt of r.list){if(!lt.lit)continue;const A=Math.round(Math.hypot(lt.x-p.x,lt.z-p.z));lt.closed?re&&Ke.push({x:lt.x,y:5.4,z:lt.z,kind:"shut",text:lt.wear>0?`Net torn, ${A} m`:`Net shut, ${A} m`}):Ke.push({x:lt.x,y:5.4,z:lt.z,kind:"pen",text:`Pen ${lt.count}/${ke.penHolds}, ${A} m`})}if($<.62){const lt=u.list.filter(A=>A.rest<=0).map(A=>({v:A,d:Math.hypot(A.x-p.x,A.z-p.z)})).sort((A,k)=>A.d-k.d)[0];lt&&lt.d>ke.ventReach&&Ke.push({x:lt.v.x,y:1.6,z:lt.v.z,kind:"vent",text:`Air ${Math.round(lt.d)} m`})}const Yt=o.horses.filter(lt=>lt.state==="free").map(lt=>({h:lt,d:Math.hypot(lt.x-p.x,lt.z-p.z)})).sort((lt,A)=>lt.d-A.d);for(const{h:lt}of Yt.slice(0,8))Ke.push({x:lt.x,y:lt.y,z:lt.z,kind:"seahorse",text:""});cR(me.canvas,me.layout(),t,Ke,Me,n.reducedMotion)},Tl=q=>{for(const me of q)me.state==="penned"&&h.burst(me.x,me.y,me.z,16,5,1.8,.28,1.4,1.9,1,1.4)},Al={scene:e,camera:t,render:q=>m.render(q),start(q){_e=Qg(q),p.set(Ji.x,pt(Ji.x,Ji.z)+2.7,Ji.z),S.set(0,0,0),I=Math.PI,P=0,H=sv,O=0,K=ke.tideStart,z=0,$=1,ue=0,Y=0,X=0,W=0,ce=0,pe=1,ye=ke.flareCharges,Ue=0,et=0,Be=0,nt=0,je=0,de=0,we=0,xe=0,tt=0,ze=0,it=0,rt=0,st=0,B=0,te=0,oe=0,Se=0,re=!1,Ye=ke.hold,Ae=-99,qe=-99,C=0,T=!1,Z=0,he.length=0,Me.length=0,le.clear(),G=!1,v.age=1,d.age=1,y.age=1,w.age=1,w.mesh.visible=!1,v.mesh.visible=!1,d.mesh.visible=!1,y.mesh.visible=!1,E.intensity=0,o.reset(),r.reset(),a.reset(),l.reset(),c.reset(),u.reset(),h.clear(),F(0),kt(0,!0,!1)},update(q,me){Le=me.device;const Ve=rt>0?q*.25:q;rt=Math.max(0,rt-q),O+=Ve;const mt=re&&Be===r.list.length;mt||(K-=Ve),ue=Math.max(0,ue-Ve);const Ke=me.held("use")&&W<=0;xe+=((Ke?1:0)-xe)*Math.min(1,Ve*7);const Yt=_i(Ve,me);jt(Ve,me),kn(Ve);const lt=.2+D()*1.3+(re?Math.max(0,Math.sin(O*.9))*.8:0);ot.currentX=Math.cos(O*.05+.6)*lt,ot.currentZ=Math.sin(O*.05+.6)*lt,ot.diverX=p.x,ot.diverZ=p.z,ot.playing=!0,ot.lure=Ke,l.update(Ve,U,ot.currentX,ot.currentZ),ot.threat=a.threatening?a:null,o.update(Ve,U,ot),At.diverX=p.x,At.diverZ=p.z,At.diverKicking=W>0,Ke&&a.hear(p.x,p.z),At.pace=_e.moray*(1+Math.min(st,yi)/yi*.45),At.awake=st>=4||O>40,At.ramming=re,a.update(Ve,At,J),c.update(Ve,r.list,st>=12,_e.snip,re?_e.crabRest*.8:_e.crabRest,ft),ri(Ve),kt(Ve,!1,!1),xi(Ve,Yt);const A=a.hunting?Math.max(0,1-Math.hypot(a.x-p.x,a.z-p.z)/26):0;if(f.update(Ve,{warmth:et/yi,speed:Yt,danger:A,tide:D(),drive:re?1:Math.min(.75,st*.03+D()*.35),lure:xe,vent:tt,playing:!0}),!mt)for(const k of[30,10])K<k&&(de===0||de>k)&&(de=k,f.play("tide"),se(k===30?re?"Thirty seconds to shut that net.":"The tide is about to turn. Pen a seahorse to hold it.":"Ten seconds.",4));K>34&&(de=0),si(),re&&Ye<=0?(Te(Math.round(K)*5+Math.round($*200)+(ke.herd-yi-je)*150),Tl(o.horses),ge({won:!0,title:"Safe through the tide",reason:"The tide has turned, the nets held, and all three pens are full of light."})):$<=0?ge({won:!1,title:"Out of air",reason:O-Ae<4?"The moray bit you once too often and you had to surface without your herd.":O-qe<4?"A jellyfish sting took the last of your air and you had to surface without your herd.":"Your tank ran dry and you had to surface without your herd. The vents would have filled it."}):ke.herd-je<yi?ge({won:!1,title:"The herd is gone",reason:`The moray took ${je} seahorses, and too few are left to fill the pens.`}):K<=0&&ge({won:!1,title:"The tide has turned",reason:`The current swept the kelp and took ${yi-et===1?"the last seahorse":"the seahorses"} you had not penned.`})},idle(q){P+=q*(n.reducedMotion?.015:.05),S.multiplyScalar(Math.max(0,1-q*3)),W=0,xe*=Math.max(0,1-q*5),tt=0,V=0,ue=0,ot.playing=!1,ot.threat=null,ot.currentX=0,ot.currentZ=0,ot.lure=!1,l.update(q,U,.2,.1),o.update(q,U,ot),a.idle(q,r.list),c.hide(),kt(q,!1,!0),xi(q,0),f.update(q,{warmth:et/yi,speed:0,danger:0,tide:G?D():0,drive:0,lure:0,vent:0,playing:!1}),lR(n.hud.canvas)},snapshot(){return{score:z,progress:Math.min(1,st/yi*.85+(re?(1-Math.max(0,Ye)/ke.hold)*.15:0)),health:$,stats:{swimSpeed:ke.swim,kickSpeed:ke.kick,chimeRange:ke.chimeReach,chimeHolds:ke.chimeHolds,flareRange:ke.flareReach,flares:Math.floor(ye),bitesToDrown:Math.ceil(1/ke.bite),lanternRange:ke.lureReach,tankSeconds:_e.tank,tidePerSeahorse:_e.tidePerSeahorse,jellyfish:l.count,ramsToOpen:_e.rams,holdSeconds:Math.max(0,Math.round(Ye)),herdLeft:ke.herd-je,tideSeconds:Math.max(0,Math.round(K))}}}};r.reset();for(let q=0;q<Ru.length;q+=1)o.bring(q);l.bring(3,Ji.x,Ji.z),P=.6,p.y=pt(p.x,p.z)+2.7,kt(0,!0,!0);const lr=n.quality==="low"?null:new Fn(4,4,{type:zn});return n.renderer.setRenderTarget(lr),n.renderer.compile(e,t),n.renderer.setRenderTarget(null),lr&&lr.dispose(),Al}const wR={title:"Kelp Shepherd",tagline:"Herd the glow. Beat the tide.",briefing:"Glowing seahorses are loose in the kelp and the tide is about to turn. Herd eight into each of the three pens, breathe at the vents, and hold the nets shut when it does. A moray eel hunts the strays.",theme:{accent:"#ffc05c",ink:"#eaf6f0",surface:"#04181f"},actions:{primary:"Chime",secondary:"Flare",dash:"Kick",use:"Lantern"},options:[c3],setup:SR},ER=["primary","secondary","jump","dash","use"],lv=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],cv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},wc={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},TR={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},hf=56,AR=.16;class bR{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,hf);this.stickVector={x:s/a*(l/hf),y:-o/a*(l/hf)};const c=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-c.left,y:this.stickOrigin.y-c.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var f,m;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const g of t)wc[g]&&a.add(wc[g]);for(const g of this.tapped)wc[g]&&a.add(wc[g]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let c=!1;for(const g of l){if(!g||!g.connected)continue;const M=w=>Math.abs(g.axes[w]??0)>AR?g.axes[w]:0,v=M(0),d=M(1),x=M(2),_=M(3);let y=v!==0||d!==0||x!==0||_!==0;i+=v,r-=d,s+=x*2.6*e,o-=_*1.8*e;for(const[w,E]of Object.entries(TR))(f=g.buttons[Number(w)])!=null&&f.pressed&&(a.add(E),y=!0);(m=g.buttons[9])!=null&&m.pressed&&(c=!0),y&&(this.device="gamepad")}c&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=c;const u=Math.hypot(i,r);u>1&&(i/=u,r/=u);const h=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*h,y:o*h*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const RR=[],ff={items:RR},uv=ff==null?void 0:ff.items,bm=(Array.isArray(uv)?uv:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),CR=new Set(bm.map(n=>n.id)),hv=bm.some(n=>n.kind==="coin"),Ec={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},PR={low:1,medium:1.5,high:2},LR={low:1e6,medium:16e5,high:16e5},tp=new Set,Hn=n=>(n&&tp.size<4e3&&tp.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...tp],writable:!1,configurable:!1});function Oe(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function IR(n,e){var Te;await ty();let t={...Ec},i={},r=0;try{const F=JSON.parse(Pn.loadSaved()||"{}");if(F&&typeof F=="object"){const Q=F.settings||{};t={volume:typeof Q.volume=="number"?Math.min(1,Math.max(0,Q.volume)):Ec.volume,sensitivity:typeof Q.sensitivity=="number"?Math.min(3,Math.max(.2,Q.sensitivity)):Ec.sensitivity,invertY:Q.invertY===!0,quality:["low","medium","high"].includes(Q.quality)?Q.quality:Ec.quality,reducedMotion:typeof Q.reducedMotion=="boolean"?Q.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},F.store&&typeof F.store=="object"&&(i=F.store),typeof F.best=="number"&&Number.isFinite(F.best)&&(r=Math.max(0,Math.floor(F.best)))}}catch{}const s=()=>Pn.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),c=Oe("canvas",{id:"toki-view",tabindex:0}),u=Oe("canvas",{id:"toki-hud-canvas"}),h=Oe("div",{class:"toki-objective"}),f=Oe("div",{class:"toki-meters"}),m=Oe("div",{class:"toki-counters"}),g=Oe("div",{class:"toki-say",role:"status"}),M=Oe("div",{class:"toki-crosshair",hidden:!0}),v=Oe("div",{class:"toki-say-room"},[g]),d=Oe("div",{id:"toki-hud"},[h,f,m,v,M]),x=Oe("div",{class:"toki-safe"}),_=Oe("div",{class:"toki-stick",hidden:!0},[Oe("div",{class:"toki-knob"})]),y=Oe("div",{class:"toki-touch-buttons",hidden:!0}),w=Oe("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>rt()}),E=Oe("div",{id:"toki-screen",hidden:!0}),p=Oe("div",{id:"toki-shell"},[c,u,d,_,y,w,E,x]);p.style.setProperty("--accent",n.theme.accent),p.style.setProperty("--ink",n.theme.ink),p.style.setProperty("--surface",n.theme.surface),e.replaceChildren(p),document.title=n.title;const S=new n3({canvas:c,antialias:t.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=t.quality!=="low",S.shadowMap.type=R_,S.toneMapping=qu,S.info.autoReset=!1;let R=1,b=0,L=!1;const I=()=>{const F=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),Q=Math.sqrt(LR[t.quality]/F),ge=Math.min(window.devicePixelRatio||1,PR[t.quality],Q)*R;Math.abs(ge-S.getPixelRatio())>.01&&S.setPixelRatio(ge)};I();const V=new AudioContext,P=V.createGain(),H=V.createAnalyser();H.fftSize=512,P.gain.value=t.volume,P.connect(H),H.connect(V.destination);const X=new Float32Array(H.fftSize);let U=0;const G=new Map,O=new Map;let K=0,z=null,$=!1;const ue=[],Y=()=>{const F=p.getBoundingClientRect(),Q=e.clientWidth||1,ge=e.clientHeight||1,J=$n=>{const si=$n.getBoundingClientRect();return si.width<1||si.height<1?null:Object.freeze({left:Math.floor(si.left-F.left),top:Math.floor(si.top-F.top),right:Math.ceil(si.right-F.left),bottom:Math.ceil(si.bottom-F.top)})},Ee=window.getComputedStyle(x),Xe=$n=>Math.max(0,Math.round(parseFloat($n)||0)),Ce=Object.freeze({top:Xe(Ee.paddingTop),right:Xe(Ee.paddingRight),bottom:Xe(Ee.paddingBottom),left:Xe(Ee.paddingLeft)}),ft=window.getComputedStyle(p).getPropertyValue("--toki-shape").trim(),ot=J(h),At=J(f),kt=J(m),_n=J(v),dn=J(y),xi=J(w);let _i=Ce.left,jt=Ce.top,kn=Q-Ce.right,ri=ge-Ce.bottom;for(const $n of[ot,xi,kt,At,_n])$n&&($n.top+$n.bottom<ge?jt=Math.max(jt,$n.bottom):ri=Math.min(ri,$n.top));return dn&&dn.top<ri&&dn.bottom>jt&&((dn.left-_i)*(ri-jt)>=(kn-_i)*(dn.top-jt)?kn=Math.min(kn,dn.left):ri=dn.top),kn=Math.max(_i,kn),ri=Math.max(jt,ri),Object.freeze({width:Q,height:ge,shape:ft==="upright"||ft==="short"?ft:"wide",touch:!w.hidden,inset:Ce,objective:ot,meters:At,counters:kt,say:_n,actions:dn,pause:xi,free:Object.freeze({left:_i,top:jt,right:kn,bottom:ri})})},W={layout(){return z??(z=Y())},onLayout(F){typeof F=="function"&&ue.length<8&&ue.push(F)},objective(F){h.textContent!==F&&(z=null),h.textContent=Hn(F),h.hidden=!F},meter(F,Q,ge){let J=G.get(F);if(ge===null){J==null||J.row.remove(),G.delete(F),z=null;return}if(!J){z=null;const Ee=Oe("div",{class:"toki-meter-fill"}),Xe=Oe("div",{class:"toki-meter"},[Oe("span",{text:Hn(Q)}),Oe("div",{class:"toki-meter-track"},[Ee])]);f.append(Xe),J={row:Xe,fill:Ee},G.set(F,J)}J.fill.style.width=`${Math.round(Math.min(1,Math.max(0,ge))*100)}%`},counter(F,Q,ge){let J=O.get(F);if(ge===null){J==null||J.row.remove(),O.delete(F),z=null;return}if(!J){z=null;const Ee=Oe("strong"),Xe=Oe("div",{class:"toki-counter"},[Oe("span",{text:Hn(Q)}),Ee]);m.append(Xe),J={row:Xe,value:Ee},O.set(F,J)}J.value.textContent!==ge&&((J.value.textContent||"").length!==ge.length&&(z=null),J.value.textContent=Hn(ge))},say(F,Q=4){g.textContent=Hn(F),g.hidden=!F,z=null,window.clearTimeout(K),F&&(K=window.setTimeout(()=>{g.hidden=!0,z=null},Q*1e3))},crosshair(F){M.hidden=!F},canvas:u},ce=()=>{var F;W.objective("");for(const Q of[...G.keys()])W.meter(Q,"",null);for(const Q of[...O.keys()])W.counter(Q,"",null);W.say(""),W.crosshair(!1),(F=u.getContext("2d"))==null||F.clearRect(0,0,u.width,u.height)};let pe=a?"preview":"title",ye=!1,Ue={title:"",reason:"",results:[],newBest:!1};const et=(F,Q)=>typeof F=="string"||typeof F=="number"?String(F).replace(/\s+/g," ").trim().slice(0,Q):"",Be={renderer:S,audio:{ctx:V,out:P},hud:W,owns:F=>CR.has(F)&&Pn.owns(F),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(F,Q){const ge=document.createElement("canvas");return ge.width=Math.max(1,Math.min(4096,Math.floor(F))),ge.height=Math.max(1,Math.min(4096,Math.floor(Q))),ge},end(F){if(pe!=="playing")return;pe="ended",ye=!!(F!=null&&F.won),je.releaseAll(),_e();const Q=Math.max(0,Math.floor(xe.snapshot().score||0)),ge=(Array.isArray(F==null?void 0:F.results)?F.results:[]).slice(0,6).map(Ee=>({label:et(Ee==null?void 0:Ee.label,24),value:et(Ee==null?void 0:Ee.value,24)})).filter(Ee=>Ee.label&&Ee.value),J=Q>r;J&&(r=Q,s()),Ue={title:et(F==null?void 0:F.title,40),reason:et(F==null?void 0:F.reason,160),results:ge,newBest:J},Pn.gameOver(Q,ye),he("ended")},store:{get:F=>i[F],set(F,Q){F.length>32||Object.keys(i).length>=16&&!(F in i)||(i[F]=typeof Q=="string"?Q.slice(0,120):Q,s())}}};if(a){const F=(o.get("preview")||"").split(",").filter(Boolean);Pn.setOwnedForPreview(F),d.hidden=!0;const Q=new dm;Q.background=new Ge(1645345),Q.add(new uM(14673663,2105898,1.1));const ge=new Jd(16777215,2.4);ge.position.set(3,5,4),ge.castShadow=!0,Q.add(ge);const J=new Jd(10467327,1.2);J.position.set(-4,2,-3),Q.add(J);const Ee=new Nt(new Hs(1.6,48),new Lt({color:2369070,roughness:.9}));Ee.rotation.x=-Math.PI/2,Ee.receiveShadow=!0,Q.add(Ee);const Xe=n.preview?n.preview(Be,F):new Vt,Ce=new ms().setFromObject(Xe),ft=Ce.getSize(new N),ot=Ce.getCenter(new N),At=1.5/Math.max(ft.x,ft.y,ft.z,.001),kt=new Vt;Xe.position.sub(ot),kt.add(Xe),kt.scale.setScalar(At),kt.position.y=ft.y*At/2+.02,Q.add(kt);const _n=new Zn(38,1,.1,50);_n.position.set(2.1,1.5,2.6),_n.lookAt(0,.7,0);const dn=()=>{const jt=e.clientWidth||1,kn=e.clientHeight||1;S.setSize(jt,kn,!1),_n.aspect=jt/kn,_n.updateProjectionMatrix()};new ResizeObserver(dn).observe(e),dn();let xi=0;const _i=jt=>{l||(kt.rotation.y=jt*6e-4),S.info.reset(),S.render(Q,_n),xi+=1,Pn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:xi,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:bc,audioPeak:0,camera:[_n.position.x,_n.position.y,_n.position.z],yaw:0,pitch:0,device:"keyboard"}),xi===3&&Pn.ready(),window.requestAnimationFrame(_i)};window.requestAnimationFrame(_i);return}const nt=ER.filter(F=>typeof n.actions[F]=="string"),je=new bR({surface:c,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{pe==="playing"?rt():pe==="paused"&&oe==="pause"&&st()},onTouch:()=>{Se=!0,re()},onStick:F=>{_.hidden=!F,F&&(_.style.left=`${F.x}px`,_.style.top=`${F.y}px`,_.firstElementChild.style.transform=`translate(${F.dx}px, ${F.dy}px)`)}});for(const F of nt){const Q=Oe("button",{type:"button",class:`toki-touch toki-touch-${F}`,text:Hn(n.actions[F])}),ge=J=>Ee=>{Ee.preventDefault(),je.setTouchAction(F,J)};Q.addEventListener("pointerdown",ge(!0));for(const J of["pointerup","pointercancel","pointerleave"])Q.addEventListener(J,ge(!1));y.append(Q)}let de=!1;const we=()=>{var F;if(je.device==="keyboard")try{const Q=c.requestPointerLock();(F=Q==null?void 0:Q.catch)==null||F.call(Q,()=>{})}catch{}},_e=()=>{document.pointerLockElement&&document.exitPointerLock(),de=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===c?de=!0:de&&pe==="playing"&&(de=!1,rt())}),document.addEventListener("visibilitychange",()=>{document.hidden&&pe==="playing"&&rt()}),c.addEventListener("pointerdown",F=>{window.focus(),pe==="playing"&&F.pointerType==="mouse"&&we()});const xe=n.setup(Be),Ie={};for(const F of n.options||[])Ie[F.id]=((Te=F.choices[0])==null?void 0:Te.id)??"";let tt=0,ze=0;const it=()=>{ce(),je.releaseAll(),xe.start({...Ie}),tt=0,ze=0,U=0,pe="playing",he(null),V.resume(),Pn.gameplayStart(),we(),L=!1,b=0},rt=()=>{pe==="playing"&&(pe="paused",je.releaseAll(),_e(),V.suspend(),he("pause"))},st=()=>{pe==="paused"&&(pe="playing",he(null),V.resume(),we())},B=()=>{ce(),pe="title",V.resume(),he("title")};Pn.onPause(()=>rt()),Pn.onContinue(()=>{pe!=="ended"||ye||!hv||!xe.resume||(je.releaseAll(),xe.resume(),pe="playing",he(null),V.resume())}),window.addEventListener("keydown",F=>{F.code!=="Enter"||F.repeat||oe!=="title"&&oe!=="ended"&&oe!=="pause"||(F.preventDefault(),oe==="pause"?st():it())});const te=F=>{var Q;F&&(window.parent===window||(Q=navigator.userActivation)!=null&&Q.hasBeenActive)&&F.focus({preventScroll:!0})};let oe=null,Se=!1;function re(){const F=Se&&oe===null;y.hidden===F&&(z=null,$=!0),y.hidden=!F,w.hidden=!F}let Ye="title";const Ae=(F,Q,ge,J=!1)=>Oe("button",{id:F,type:"button",class:J?"toki-button toki-primary":"toki-button",text:Q,onclick:ge}),qe=(F,Q,ge,J)=>Oe("div",{class:"toki-field"},[Oe("span",{class:"toki-label",text:F}),Oe("div",{class:"toki-segmented",role:"group","aria-label":F},Q.map(Ee=>Oe("button",{type:"button",class:"toki-segment","aria-pressed":String(ge()===Ee.id),text:Ee.label,onclick:()=>{J(Ee.id),he(oe)}})))]),C=(F,Q,ge,J,Ee,Xe)=>{const Ce=Oe("input",{type:"range",min:Q,max:ge,step:J,value:Ee,"aria-label":F,oninput:()=>{Xe(Number(Ce.value)),s()}});return Oe("label",{class:"toki-field"},[Oe("span",{class:"toki-label",text:F}),Ce])},T=(F,Q,ge)=>{const J=Oe("input",{type:"checkbox","aria-label":F,oninput:()=>{ge(J.checked),s()}});return J.checked=Q,Oe("label",{class:"toki-field toki-toggle"},[Oe("span",{class:"toki-label",text:F}),J])},Z=()=>bm.length>0&&Pn.hasStore()?Ae("toki-store","Store",()=>Pn.openStore()):null;function he(F){if(oe=F,re(),E.hidden=F===null,E.dataset.screen=F??"",d.hidden=pe!=="playing"&&pe!=="paused",z=null,F===null){E.replaceChildren(),te(c);return}let Q;if(F==="title")Q=Oe("div",{class:"toki-panel toki-title"},[Oe("h1",{text:Hn(n.title)}),Oe("p",{class:"toki-tagline",text:Hn(n.tagline)}),Oe("p",{class:"toki-briefing",text:Hn(n.briefing)}),...(n.options||[]).map(ge=>qe(Hn(ge.label),ge.choices.map(J=>({id:J.id,label:Hn(J.label)})),()=>Ie[ge.id],J=>{Ie[ge.id]=J})),Oe("div",{class:"toki-row"},[Ae("toki-play","Play",it,!0),Z(),Ae("toki-settings","Settings",()=>{Ye="title",he("settings")}),Ae("toki-controls","Controls",()=>{Ye="title",he("controls")})])]);else if(F==="pause")Q=Oe("div",{class:"toki-panel"},[Oe("h2",{text:"Paused"}),Oe("div",{class:"toki-column"},[Ae("toki-resume","Resume",st,!0),Z(),Ae("toki-settings","Settings",()=>{Ye="pause",he("settings")}),Ae("toki-controls","Controls",()=>{Ye="pause",he("controls")}),Ae("toki-restart","Restart",it),Ae("toki-title","Quit to title",B)])]);else if(F==="ended"){const ge=Math.max(0,Math.floor(xe.snapshot().score||0)),J=Ee=>Ee.toLocaleString("en-US");Q=Oe("div",{class:`toki-panel toki-ended ${ye?"toki-won":"toki-lost"}`},[Oe("p",{class:"toki-tagline",text:ye?"Run complete":"Run over"}),Oe("h2",{text:Hn(Ue.title)||(ye?"You made it":"Not this time")}),Ue.reason?Oe("p",{class:"toki-briefing",text:Hn(Ue.reason)}):null,Oe("div",{class:"toki-scoreline"},[Oe("div",{class:"toki-score"},[Oe("span",{class:"toki-label",text:"Score"}),Oe("strong",{text:J(ge)})]),Oe("div",{class:"toki-score toki-best"},[Oe("span",{class:"toki-label",text:Ue.newBest?"New best":"Best"}),Oe("strong",{text:J(Math.max(r,ge))})])]),Ue.results.length?Oe("dl",{class:"toki-results"},Ue.results.flatMap(Ee=>[Oe("dt",{text:Hn(Ee.label)}),Oe("dd",{text:Hn(Ee.value)})])):null,Oe("div",{class:"toki-row"},[Ae("toki-again","Play again",it,!0),!ye&&hv&&xe.resume&&Pn.hasContinue()?Ae("toki-continue","Continue",()=>Pn.offerContinue()):null,Z(),Ae("toki-title","Title",B)])])}else if(F==="settings")Q=Oe("div",{class:"toki-panel"},[Oe("h2",{text:"Settings"}),C("Volume",0,1,.05,t.volume,ge=>{t.volume=ge,P.gain.value=ge}),C("Look sensitivity",.2,3,.1,t.sensitivity,ge=>{t.sensitivity=ge}),T("Invert look up and down",t.invertY,ge=>{t.invertY=ge}),qe("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,ge=>{t.quality=ge,S.shadowMap.enabled=ge!=="low",R=1,L=!1,b=0,I(),s()}),T("Reduce motion",t.reducedMotion,ge=>{t.reducedMotion=ge}),Oe("div",{class:"toki-row"},[Ae("toki-back","Back",()=>he(Ye),!0)])]);else{const ge=[["Move",lv[0][1],"Left stick"],["Look",lv[1][1],"Right stick"],...nt.map(J=>[n.actions[J],cv[J].keyboard,cv[J].controller]),["Pause","Esc or P","Start"]];Q=Oe("div",{class:"toki-panel"},[Oe("h2",{text:"Controls"}),Oe("table",{class:"toki-table"},[Oe("thead",{},[Oe("tr",{},[Oe("th",{text:""}),Oe("th",{text:"Keyboard and mouse"}),Oe("th",{text:"Controller"})])]),Oe("tbody",{},ge.map(([J,Ee,Xe])=>Oe("tr",{},[Oe("th",{text:J}),Oe("td",{text:Ee}),Oe("td",{text:Xe})])))]),Oe("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Oe("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Oe("div",{class:"toki-row"},[Ae("toki-back","Back",()=>he(Ye),!0)])])}E.replaceChildren(Q),E.scrollTop=0,te(Q.querySelector(".toki-primary"))}const le=()=>{var ge;const F=e.clientWidth||1,Q=e.clientHeight||1;I(),S.setSize(F,Q,!1),xe.camera.aspect=F/Q,xe.camera.updateProjectionMatrix(),u.width=F,u.height=Q,z=null,$=!0,(ge=xe.resize)==null||ge.call(xe,F,Q)};new ResizeObserver(le).observe(e),le();const Me=new N,Le=new N;let ae=bc;const fe=()=>{const F=xe.scene,Q={...bc,environment:F.environment!==null,fog:F.fog!==null,post:typeof xe.render=="function"};return F.traverseVisible(ge=>{if(ge instanceof yl){Q.lights+=1,ge.castShadow&&(Q.shadowLights+=1);return}if(!(ge instanceof Nt))return;Q.meshes+=1,ge.castShadow&&(Q.casters+=1);const J=Array.isArray(ge.material)?ge.material[0]:ge.material;J&&(J instanceof Lt?(Q.lit+=1,(J.map||J.bumpMap||J.normalMap||J.roughnessMap)&&(Q.textured+=1),(J.bumpMap||J.normalMap)&&(Q.relief+=1),(Q.environment||J.envMap)&&(Q.reflecting+=1)):J instanceof eE||J instanceof jw||J instanceof wg?(Q.lit+=1,(J.map||J.bumpMap||J.normalMap)&&(Q.textured+=1),(J.bumpMap||J.normalMap)&&(Q.relief+=1),!(J instanceof wg)&&J.envMap&&(Q.reflecting+=1)):J instanceof Li?Q.unlit+=1:Q.custom+=1)}),Q},Re=[];let D=performance.now(),se=0,ne=0;const be=F=>{var ot;const Q=(F-D)/1e3;D=F;const ge=Math.min(Math.max(Q,0),1/20);if(ne+=1,$){$=!1;const At=W.layout();for(const kt of ue)kt(At)}pe==="playing"?(je.beginFrame(ge),xe.update(ge,je),tt+=1,ze+=ge):(pe==="title"||pe==="ended")&&((ot=xe.idle)==null||ot.call(xe,ge)),S.info.reset(),xe.render?xe.render(S):S.render(xe.scene,xe.camera);const J=Q>.25;pe!=="paused"&&!J&&(Re.push(Q),Re.length>90&&Re.shift());const Ee=Re.reduce((At,kt)=>At+kt,0)/Math.max(1,Re.length),Xe=Ee>0?1/Ee:0;if(ne%6===0&&V.state==="running"){H.getFloatTimeDomainData(X);let At=0;for(let kt=0;kt<X.length;kt+=1)At+=X[kt]*X[kt];U=Math.max(U,Math.sqrt(At/X.length))}if(J)se=0;else if(pe!=="paused"&&Re.length>=45&&!L){if(b>0)Xe<b*1.1&&(L=!0,R=1,I(),Re.length=0),b=0,se=0;else if(se=Xe<50?se+Q:0,se>1.5&&R>.5){const At=R===1;At&&(b=Xe),R=Math.max(.5,R*(At?.7:.85)),I(),se=0,Re.length=0}}(ne===2||ne%60===0)&&(ae=fe());const Ce=xe.snapshot();xe.camera.getWorldPosition(Le),xe.camera.getWorldDirection(Me);const ft={phase:pe,score:Math.max(0,Math.floor(Ce.score||0)),progress:Math.min(1,Math.max(0,Ce.progress||0)),health:Math.min(1,Math.max(0,Ce.health??1)),stats:Ce.stats||{},tick:tt,runSeconds:ze,fps:Xe,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:ae,audioPeak:U,camera:[Le.x,Le.y,Le.z],yaw:Math.atan2(Me.x,Me.z),pitch:Math.asin(Math.max(-1,Math.min(1,Me.y))),device:je.device};Pn.report(ft),ne===2&&Pn.ready(),window.requestAnimationFrame(be)};he("title"),window.requestAnimationFrame(be)}function NR(){const n=Aa.useRef(null),e=Aa.useRef(!1);return Aa.useEffect(()=>{e.current||!n.current||(e.current=!0,IR(wR,n.current))},[]),wv.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}b_(document.getElementById("root")).render(wv.jsx(NR,{}));
