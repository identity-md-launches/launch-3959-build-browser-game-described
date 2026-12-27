(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var tv={exports:{}},wu={},nv={exports:{}},dt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fl=Symbol.for("react.element"),_y=Symbol.for("react.portal"),yy=Symbol.for("react.fragment"),My=Symbol.for("react.strict_mode"),Sy=Symbol.for("react.profiler"),wy=Symbol.for("react.provider"),Ey=Symbol.for("react.context"),Ty=Symbol.for("react.forward_ref"),Ay=Symbol.for("react.suspense"),by=Symbol.for("react.memo"),Ry=Symbol.for("react.lazy"),Am=Symbol.iterator;function Cy(n){return n===null||typeof n!="object"?null:(n=Am&&n[Am]||n["@@iterator"],typeof n=="function"?n:null)}var iv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},rv=Object.assign,sv={};function Ho(n,e,t){this.props=n,this.context=e,this.refs=sv,this.updater=t||iv}Ho.prototype.isReactComponent={};Ho.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Ho.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function ov(){}ov.prototype=Ho.prototype;function Kd(n,e,t){this.props=n,this.context=e,this.refs=sv,this.updater=t||iv}var Zd=Kd.prototype=new ov;Zd.constructor=Kd;rv(Zd,Ho.prototype);Zd.isPureReactComponent=!0;var bm=Array.isArray,av=Object.prototype.hasOwnProperty,Jd={current:null},lv={key:!0,ref:!0,__self:!0,__source:!0};function cv(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)av.call(e,i)&&!lv.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:fl,type:n,key:s,ref:o,props:r,_owner:Jd.current}}function Py(n,e){return{$$typeof:fl,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function Qd(n){return typeof n=="object"&&n!==null&&n.$$typeof===fl}function Ly(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var Rm=/\/+/g;function Yu(n,e){return typeof n=="object"&&n!==null&&n.key!=null?Ly(""+n.key):e.toString(36)}function _c(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case fl:case _y:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+Yu(o,0):i,bm(r)?(t="",n!=null&&(t=n.replace(Rm,"$&/")+"/"),_c(r,e,t,"",function(c){return c})):r!=null&&(Qd(r)&&(r=Py(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Rm,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",bm(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+Yu(s,a);o+=_c(s,e,t,l,r)}else if(l=Cy(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+Yu(s,a++),o+=_c(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function El(n,e,t){if(n==null)return n;var i=[],r=0;return _c(n,i,"","",function(s){return e.call(t,s,r++)}),i}function Iy(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Xn={current:null},yc={transition:null},Ny={ReactCurrentDispatcher:Xn,ReactCurrentBatchConfig:yc,ReactCurrentOwner:Jd};function uv(){throw Error("act(...) is not supported in production builds of React.")}dt.Children={map:El,forEach:function(n,e,t){El(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return El(n,function(){e++}),e},toArray:function(n){return El(n,function(e){return e})||[]},only:function(n){if(!Qd(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};dt.Component=Ho;dt.Fragment=yy;dt.Profiler=Sy;dt.PureComponent=Kd;dt.StrictMode=My;dt.Suspense=Ay;dt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Ny;dt.act=uv;dt.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=rv({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Jd.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)av.call(e,l)&&!lv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:fl,type:n.type,key:r,ref:s,props:i,_owner:o}};dt.createContext=function(n){return n={$$typeof:Ey,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:wy,_context:n},n.Consumer=n};dt.createElement=cv;dt.createFactory=function(n){var e=cv.bind(null,n);return e.type=n,e};dt.createRef=function(){return{current:null}};dt.forwardRef=function(n){return{$$typeof:Ty,render:n}};dt.isValidElement=Qd;dt.lazy=function(n){return{$$typeof:Ry,_payload:{_status:-1,_result:n},_init:Iy}};dt.memo=function(n,e){return{$$typeof:by,type:n,compare:e===void 0?null:e}};dt.startTransition=function(n){var e=yc.transition;yc.transition={};try{n()}finally{yc.transition=e}};dt.unstable_act=uv;dt.useCallback=function(n,e){return Xn.current.useCallback(n,e)};dt.useContext=function(n){return Xn.current.useContext(n)};dt.useDebugValue=function(){};dt.useDeferredValue=function(n){return Xn.current.useDeferredValue(n)};dt.useEffect=function(n,e){return Xn.current.useEffect(n,e)};dt.useId=function(){return Xn.current.useId()};dt.useImperativeHandle=function(n,e,t){return Xn.current.useImperativeHandle(n,e,t)};dt.useInsertionEffect=function(n,e){return Xn.current.useInsertionEffect(n,e)};dt.useLayoutEffect=function(n,e){return Xn.current.useLayoutEffect(n,e)};dt.useMemo=function(n,e){return Xn.current.useMemo(n,e)};dt.useReducer=function(n,e,t){return Xn.current.useReducer(n,e,t)};dt.useRef=function(n){return Xn.current.useRef(n)};dt.useState=function(n){return Xn.current.useState(n)};dt.useSyncExternalStore=function(n,e,t){return Xn.current.useSyncExternalStore(n,e,t)};dt.useTransition=function(){return Xn.current.useTransition()};dt.version="18.3.1";nv.exports=dt;var Ma=nv.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Dy=Ma,Uy=Symbol.for("react.element"),Fy=Symbol.for("react.fragment"),zy=Object.prototype.hasOwnProperty,Oy=Dy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,ky={key:!0,ref:!0,__self:!0,__source:!0};function hv(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)zy.call(e,i)&&!ky.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Uy,type:n,key:s,ref:o,props:r,_owner:Oy.current}}wu.Fragment=Fy;wu.jsx=hv;wu.jsxs=hv;tv.exports=wu;var fv=tv.exports;const Mc={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},By="arcade-sdk",Hy="arcade-host",dv=2,of=/^[a-z][a-z0-9-]{1,23}$/,pv=4096;let Sc={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:Mc,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Cm=!1,af=new Set,lf="",cf=null,Sa=!1,uf=null,ha=!1,wc="",fa=null;function ps(n){window.parent!==window&&window.parent.postMessage({ns:By,v:dv,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==Hy||e.v!==dv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(af=new Set(e.owned.filter(t=>typeof t=="string"&&of.test(t))),typeof e.saved=="string"&&e.saved.length<=pv&&(lf=e.saved),ha=e.store===!0,wc=typeof e.coin=="string"&&of.test(e.coin)?e.coin:"",fa==null||fa(),fa=null):e.type==="continue"&&Sa&&cf?(Sa=!1,cf()):e.type==="pause"&&uf&&uf())});function Gy(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);fa=()=>{window.clearTimeout(t),e()},ps({type:"hello"})})}const An={ready(){Cm||(Cm=!0,ps({type:"ready"}))},gameplayStart(){Sa=!1,ps({type:"gameplayStart"})},gameOver(n,e){Sa=!e,ps({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){Sc=n},owns(n){return af.has(n)},setOwnedForPreview(n){af=new Set(n.filter(e=>of.test(e)))},onContinue(n){cf=n},onPause(n){uf=n},hasStore(){return ha},hasContinue(){return ha&&wc!==""},openStore(){ha&&ps({type:"store"})},offerContinue(){ha&&wc&&Sa&&ps({type:"store",item:wc})},loadSaved(){return lf},save(n){n.length>pv||(lf=n,ps({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Sc,stats:{...Sc.stats},camera:[...Sc.camera]}),writable:!1,configurable:!1});var mv={exports:{}},di={},gv={exports:{}},vv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(I,F){var G=I.length;I.push(F);e:for(;0<G;){var Z=G-1>>>1,pe=I[Z];if(0<r(pe,F))I[Z]=F,I[G]=pe,G=Z;else break e}}function t(I){return I.length===0?null:I[0]}function i(I){if(I.length===0)return null;var F=I[0],G=I.pop();if(G!==F){I[0]=G;e:for(var Z=0,pe=I.length,Ce=pe>>>1;Z<Ce;){var K=2*(Z+1)-1,de=I[K],ye=K+1,we=I[ye];if(0>r(de,G))ye<pe&&0>r(we,de)?(I[Z]=we,I[ye]=G,Z=ye):(I[Z]=de,I[K]=G,Z=K);else if(ye<pe&&0>r(we,G))I[Z]=we,I[ye]=G,Z=ye;else break e}}return F}function r(I,F){var G=I.sortIndex-F.sortIndex;return G!==0?G:I.id-F.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],c=[],u=1,f=null,h=3,p=!1,m=!1,S=!1,v=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(I){for(var F=t(c);F!==null;){if(F.callback===null)i(c);else if(F.startTime<=I)i(c),F.sortIndex=F.expirationTime,e(l,F);else break;F=t(c)}}function _(I){if(S=!1,y(I),!m)if(t(l)!==null)m=!0,z(M);else{var F=t(c);F!==null&&b(_,F.startTime-I)}}function M(I,F){m=!1,S&&(S=!1,d(w),w=-1),p=!0;var G=h;try{for(y(F),f=t(l);f!==null&&(!(f.expirationTime>F)||I&&!N());){var Z=f.callback;if(typeof Z=="function"){f.callback=null,h=f.priorityLevel;var pe=Z(f.expirationTime<=F);F=n.unstable_now(),typeof pe=="function"?f.callback=pe:f===t(l)&&i(l),y(F)}else i(l);f=t(l)}if(f!==null)var Ce=!0;else{var K=t(c);K!==null&&b(_,K.startTime-F),Ce=!1}return Ce}finally{f=null,h=G,p=!1}}var E=!1,x=null,w=-1,D=5,R=-1;function N(){return!(n.unstable_now()-R<D)}function U(){if(x!==null){var I=n.unstable_now();R=I;var F=!0;try{F=x(!0,I)}finally{F?W():(E=!1,x=null)}}else E=!1}var W;if(typeof g=="function")W=function(){g(U)};else if(typeof MessageChannel<"u"){var L=new MessageChannel,P=L.port2;L.port1.onmessage=U,W=function(){P.postMessage(null)}}else W=function(){v(U,0)};function z(I){x=I,E||(E=!0,W())}function b(I,F){w=v(function(){I(n.unstable_now())},F)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(I){I.callback=null},n.unstable_continueExecution=function(){m||p||(m=!0,z(M))},n.unstable_forceFrameRate=function(I){0>I||125<I?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):D=0<I?Math.floor(1e3/I):5},n.unstable_getCurrentPriorityLevel=function(){return h},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(I){switch(h){case 1:case 2:case 3:var F=3;break;default:F=h}var G=h;h=F;try{return I()}finally{h=G}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(I,F){switch(I){case 1:case 2:case 3:case 4:case 5:break;default:I=3}var G=h;h=I;try{return F()}finally{h=G}},n.unstable_scheduleCallback=function(I,F,G){var Z=n.unstable_now();switch(typeof G=="object"&&G!==null?(G=G.delay,G=typeof G=="number"&&0<G?Z+G:Z):G=Z,I){case 1:var pe=-1;break;case 2:pe=250;break;case 5:pe=1073741823;break;case 4:pe=1e4;break;default:pe=5e3}return pe=G+pe,I={id:u++,callback:F,priorityLevel:I,startTime:G,expirationTime:pe,sortIndex:-1},G>Z?(I.sortIndex=G,e(c,I),t(l)===null&&I===t(c)&&(S?(d(w),w=-1):S=!0,b(_,G-Z))):(I.sortIndex=pe,e(l,I),m||p||(m=!0,z(M))),I},n.unstable_shouldYield=N,n.unstable_wrapCallback=function(I){var F=h;return function(){var G=h;h=F;try{return I.apply(this,arguments)}finally{h=G}}}})(vv);gv.exports=vv;var Vy=gv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wy=Ma,ui=Vy;function Te(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var xv=new Set,Fa={};function Us(n,e){Eo(n,e),Eo(n+"Capture",e)}function Eo(n,e){for(Fa[n]=e,n=0;n<e.length;n++)xv.add(e[n])}var _r=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),hf=Object.prototype.hasOwnProperty,Xy=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Pm={},Lm={};function Yy(n){return hf.call(Lm,n)?!0:hf.call(Pm,n)?!1:Xy.test(n)?Lm[n]=!0:(Pm[n]=!0,!1)}function qy(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function $y(n,e,t,i){if(e===null||typeof e>"u"||qy(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Yn(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var wn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){wn[n]=new Yn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];wn[e]=new Yn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){wn[n]=new Yn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){wn[n]=new Yn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){wn[n]=new Yn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){wn[n]=new Yn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){wn[n]=new Yn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){wn[n]=new Yn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){wn[n]=new Yn(n,5,!1,n.toLowerCase(),null,!1,!1)});var jd=/[\-:]([a-z])/g;function ep(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(jd,ep);wn[e]=new Yn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(jd,ep);wn[e]=new Yn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(jd,ep);wn[e]=new Yn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){wn[n]=new Yn(n,1,!1,n.toLowerCase(),null,!1,!1)});wn.xlinkHref=new Yn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){wn[n]=new Yn(n,1,!1,n.toLowerCase(),null,!0,!0)});function tp(n,e,t,i){var r=wn.hasOwnProperty(e)?wn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&($y(e,t,r,i)&&(t=null),i||r===null?Yy(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var Er=Wy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Tl=Symbol.for("react.element"),to=Symbol.for("react.portal"),no=Symbol.for("react.fragment"),np=Symbol.for("react.strict_mode"),ff=Symbol.for("react.profiler"),_v=Symbol.for("react.provider"),yv=Symbol.for("react.context"),ip=Symbol.for("react.forward_ref"),df=Symbol.for("react.suspense"),pf=Symbol.for("react.suspense_list"),rp=Symbol.for("react.memo"),Ur=Symbol.for("react.lazy"),Mv=Symbol.for("react.offscreen"),Im=Symbol.iterator;function $o(n){return n===null||typeof n!="object"?null:(n=Im&&n[Im]||n["@@iterator"],typeof n=="function"?n:null)}var $t=Object.assign,qu;function da(n){if(qu===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);qu=e&&e[1]||""}return`
`+qu+n}var $u=!1;function Ku(n,e){if(!n||$u)return"";$u=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(n,[],e)}else{try{e.call()}catch(c){i=c}n.call(e.prototype)}else{try{throw Error()}catch(c){i=c}n()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{$u=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?da(n):""}function Ky(n){switch(n.tag){case 5:return da(n.type);case 16:return da("Lazy");case 13:return da("Suspense");case 19:return da("SuspenseList");case 0:case 2:case 15:return n=Ku(n.type,!1),n;case 11:return n=Ku(n.type.render,!1),n;case 1:return n=Ku(n.type,!0),n;default:return""}}function mf(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case no:return"Fragment";case to:return"Portal";case ff:return"Profiler";case np:return"StrictMode";case df:return"Suspense";case pf:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case yv:return(n.displayName||"Context")+".Consumer";case _v:return(n._context.displayName||"Context")+".Provider";case ip:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case rp:return e=n.displayName||null,e!==null?e:mf(n.type)||"Memo";case Ur:e=n._payload,n=n._init;try{return mf(n(e))}catch{}}return null}function Zy(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return mf(e);case 8:return e===np?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function es(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Sv(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Jy(n){var e=Sv(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function Al(n){n._valueTracker||(n._valueTracker=Jy(n))}function wv(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=Sv(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function Vc(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function gf(n,e){var t=e.checked;return $t({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function Nm(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=es(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Ev(n,e){e=e.checked,e!=null&&tp(n,"checked",e,!1)}function vf(n,e){Ev(n,e);var t=es(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?xf(n,e.type,t):e.hasOwnProperty("defaultValue")&&xf(n,e.type,es(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function Dm(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function xf(n,e,t){(e!=="number"||Vc(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var pa=Array.isArray;function go(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+es(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function _f(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Te(91));return $t({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Um(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(Te(92));if(pa(t)){if(1<t.length)throw Error(Te(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:es(t)}}function Tv(n,e){var t=es(e.value),i=es(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function Fm(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function Av(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function yf(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?Av(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var bl,bv=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(bl=bl||document.createElement("div"),bl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=bl.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function za(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var wa={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Qy=["Webkit","ms","Moz","O"];Object.keys(wa).forEach(function(n){Qy.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),wa[e]=wa[n]})});function Rv(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||wa.hasOwnProperty(n)&&wa[n]?(""+e).trim():e+"px"}function Cv(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=Rv(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var jy=$t({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Mf(n,e){if(e){if(jy[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Te(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Te(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Te(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Te(62))}}function Sf(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var wf=null;function sp(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Ef=null,vo=null,xo=null;function zm(n){if(n=ml(n)){if(typeof Ef!="function")throw Error(Te(280));var e=n.stateNode;e&&(e=Ru(e),Ef(n.stateNode,n.type,e))}}function Pv(n){vo?xo?xo.push(n):xo=[n]:vo=n}function Lv(){if(vo){var n=vo,e=xo;if(xo=vo=null,zm(n),e)for(n=0;n<e.length;n++)zm(e[n])}}function Iv(n,e){return n(e)}function Nv(){}var Zu=!1;function Dv(n,e,t){if(Zu)return n(e,t);Zu=!0;try{return Iv(n,e,t)}finally{Zu=!1,(vo!==null||xo!==null)&&(Nv(),Lv())}}function Oa(n,e){var t=n.stateNode;if(t===null)return null;var i=Ru(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(Te(231,e,typeof t));return t}var Tf=!1;if(_r)try{var Ko={};Object.defineProperty(Ko,"passive",{get:function(){Tf=!0}}),window.addEventListener("test",Ko,Ko),window.removeEventListener("test",Ko,Ko)}catch{Tf=!1}function eM(n,e,t,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(t,c)}catch(u){this.onError(u)}}var Ea=!1,Wc=null,Xc=!1,Af=null,tM={onError:function(n){Ea=!0,Wc=n}};function nM(n,e,t,i,r,s,o,a,l){Ea=!1,Wc=null,eM.apply(tM,arguments)}function iM(n,e,t,i,r,s,o,a,l){if(nM.apply(this,arguments),Ea){if(Ea){var c=Wc;Ea=!1,Wc=null}else throw Error(Te(198));Xc||(Xc=!0,Af=c)}}function Fs(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function Uv(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function Om(n){if(Fs(n)!==n)throw Error(Te(188))}function rM(n){var e=n.alternate;if(!e){if(e=Fs(n),e===null)throw Error(Te(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return Om(r),n;if(s===i)return Om(r),e;s=s.sibling}throw Error(Te(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(Te(189))}}if(t.alternate!==i)throw Error(Te(190))}if(t.tag!==3)throw Error(Te(188));return t.stateNode.current===t?n:e}function Fv(n){return n=rM(n),n!==null?zv(n):null}function zv(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=zv(n);if(e!==null)return e;n=n.sibling}return null}var Ov=ui.unstable_scheduleCallback,km=ui.unstable_cancelCallback,sM=ui.unstable_shouldYield,oM=ui.unstable_requestPaint,Qt=ui.unstable_now,aM=ui.unstable_getCurrentPriorityLevel,op=ui.unstable_ImmediatePriority,kv=ui.unstable_UserBlockingPriority,Yc=ui.unstable_NormalPriority,lM=ui.unstable_LowPriority,Bv=ui.unstable_IdlePriority,Eu=null,Ji=null;function cM(n){if(Ji&&typeof Ji.onCommitFiberRoot=="function")try{Ji.onCommitFiberRoot(Eu,n,void 0,(n.current.flags&128)===128)}catch{}}var ki=Math.clz32?Math.clz32:fM,uM=Math.log,hM=Math.LN2;function fM(n){return n>>>=0,n===0?32:31-(uM(n)/hM|0)|0}var Rl=64,Cl=4194304;function ma(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function qc(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=ma(a):(s&=o,s!==0&&(i=ma(s)))}else o=t&~r,o!==0?i=ma(o):s!==0&&(i=ma(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-ki(e),r=1<<t,i|=n[t],e&=~r;return i}function dM(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function pM(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-ki(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=dM(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function bf(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Hv(){var n=Rl;return Rl<<=1,!(Rl&4194240)&&(Rl=64),n}function Ju(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function dl(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-ki(e),n[e]=t}function mM(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-ki(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function ap(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-ki(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var bt=0;function Gv(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var Vv,lp,Wv,Xv,Yv,Rf=!1,Pl=[],Yr=null,qr=null,$r=null,ka=new Map,Ba=new Map,Or=[],gM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Bm(n,e){switch(n){case"focusin":case"focusout":Yr=null;break;case"dragenter":case"dragleave":qr=null;break;case"mouseover":case"mouseout":$r=null;break;case"pointerover":case"pointerout":ka.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ba.delete(e.pointerId)}}function Zo(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=ml(e),e!==null&&lp(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function vM(n,e,t,i,r){switch(e){case"focusin":return Yr=Zo(Yr,n,e,t,i,r),!0;case"dragenter":return qr=Zo(qr,n,e,t,i,r),!0;case"mouseover":return $r=Zo($r,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return ka.set(s,Zo(ka.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Ba.set(s,Zo(Ba.get(s)||null,n,e,t,i,r)),!0}return!1}function qv(n){var e=_s(n.target);if(e!==null){var t=Fs(e);if(t!==null){if(e=t.tag,e===13){if(e=Uv(t),e!==null){n.blockedOn=e,Yv(n.priority,function(){Wv(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Ec(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=Cf(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);wf=i,t.target.dispatchEvent(i),wf=null}else return e=ml(t),e!==null&&lp(e),n.blockedOn=t,!1;e.shift()}return!0}function Hm(n,e,t){Ec(n)&&t.delete(e)}function xM(){Rf=!1,Yr!==null&&Ec(Yr)&&(Yr=null),qr!==null&&Ec(qr)&&(qr=null),$r!==null&&Ec($r)&&($r=null),ka.forEach(Hm),Ba.forEach(Hm)}function Jo(n,e){n.blockedOn===e&&(n.blockedOn=null,Rf||(Rf=!0,ui.unstable_scheduleCallback(ui.unstable_NormalPriority,xM)))}function Ha(n){function e(r){return Jo(r,n)}if(0<Pl.length){Jo(Pl[0],n);for(var t=1;t<Pl.length;t++){var i=Pl[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Yr!==null&&Jo(Yr,n),qr!==null&&Jo(qr,n),$r!==null&&Jo($r,n),ka.forEach(e),Ba.forEach(e),t=0;t<Or.length;t++)i=Or[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Or.length&&(t=Or[0],t.blockedOn===null);)qv(t),t.blockedOn===null&&Or.shift()}var _o=Er.ReactCurrentBatchConfig,$c=!0;function _M(n,e,t,i){var r=bt,s=_o.transition;_o.transition=null;try{bt=1,cp(n,e,t,i)}finally{bt=r,_o.transition=s}}function yM(n,e,t,i){var r=bt,s=_o.transition;_o.transition=null;try{bt=4,cp(n,e,t,i)}finally{bt=r,_o.transition=s}}function cp(n,e,t,i){if($c){var r=Cf(n,e,t,i);if(r===null)ah(n,e,i,Kc,t),Bm(n,i);else if(vM(r,n,e,t,i))i.stopPropagation();else if(Bm(n,i),e&4&&-1<gM.indexOf(n)){for(;r!==null;){var s=ml(r);if(s!==null&&Vv(s),s=Cf(n,e,t,i),s===null&&ah(n,e,i,Kc,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else ah(n,e,i,null,t)}}var Kc=null;function Cf(n,e,t,i){if(Kc=null,n=sp(i),n=_s(n),n!==null)if(e=Fs(n),e===null)n=null;else if(t=e.tag,t===13){if(n=Uv(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return Kc=n,null}function $v(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(aM()){case op:return 1;case kv:return 4;case Yc:case lM:return 16;case Bv:return 536870912;default:return 16}default:return 16}}var Gr=null,up=null,Tc=null;function Kv(){if(Tc)return Tc;var n,e=up,t=e.length,i,r="value"in Gr?Gr.value:Gr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return Tc=r.slice(n,1<i?1-i:void 0)}function Ac(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Ll(){return!0}function Gm(){return!1}function pi(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Ll:Gm,this.isPropagationStopped=Gm,this}return $t(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Ll)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Ll)},persist:function(){},isPersistent:Ll}),e}var Go={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},hp=pi(Go),pl=$t({},Go,{view:0,detail:0}),MM=pi(pl),Qu,ju,Qo,Tu=$t({},pl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:fp,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Qo&&(Qo&&n.type==="mousemove"?(Qu=n.screenX-Qo.screenX,ju=n.screenY-Qo.screenY):ju=Qu=0,Qo=n),Qu)},movementY:function(n){return"movementY"in n?n.movementY:ju}}),Vm=pi(Tu),SM=$t({},Tu,{dataTransfer:0}),wM=pi(SM),EM=$t({},pl,{relatedTarget:0}),eh=pi(EM),TM=$t({},Go,{animationName:0,elapsedTime:0,pseudoElement:0}),AM=pi(TM),bM=$t({},Go,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),RM=pi(bM),CM=$t({},Go,{data:0}),Wm=pi(CM),PM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},LM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},IM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function NM(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=IM[n])?!!e[n]:!1}function fp(){return NM}var DM=$t({},pl,{key:function(n){if(n.key){var e=PM[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Ac(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?LM[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:fp,charCode:function(n){return n.type==="keypress"?Ac(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Ac(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),UM=pi(DM),FM=$t({},Tu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Xm=pi(FM),zM=$t({},pl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:fp}),OM=pi(zM),kM=$t({},Go,{propertyName:0,elapsedTime:0,pseudoElement:0}),BM=pi(kM),HM=$t({},Tu,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),GM=pi(HM),VM=[9,13,27,32],dp=_r&&"CompositionEvent"in window,Ta=null;_r&&"documentMode"in document&&(Ta=document.documentMode);var WM=_r&&"TextEvent"in window&&!Ta,Zv=_r&&(!dp||Ta&&8<Ta&&11>=Ta),Ym=" ",qm=!1;function Jv(n,e){switch(n){case"keyup":return VM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Qv(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var io=!1;function XM(n,e){switch(n){case"compositionend":return Qv(e);case"keypress":return e.which!==32?null:(qm=!0,Ym);case"textInput":return n=e.data,n===Ym&&qm?null:n;default:return null}}function YM(n,e){if(io)return n==="compositionend"||!dp&&Jv(n,e)?(n=Kv(),Tc=up=Gr=null,io=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Zv&&e.locale!=="ko"?null:e.data;default:return null}}var qM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function $m(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!qM[n.type]:e==="textarea"}function jv(n,e,t,i){Pv(i),e=Zc(e,"onChange"),0<e.length&&(t=new hp("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var Aa=null,Ga=null;function $M(n){ux(n,0)}function Au(n){var e=oo(n);if(wv(e))return n}function KM(n,e){if(n==="change")return e}var ex=!1;if(_r){var th;if(_r){var nh="oninput"in document;if(!nh){var Km=document.createElement("div");Km.setAttribute("oninput","return;"),nh=typeof Km.oninput=="function"}th=nh}else th=!1;ex=th&&(!document.documentMode||9<document.documentMode)}function Zm(){Aa&&(Aa.detachEvent("onpropertychange",tx),Ga=Aa=null)}function tx(n){if(n.propertyName==="value"&&Au(Ga)){var e=[];jv(e,Ga,n,sp(n)),Dv($M,e)}}function ZM(n,e,t){n==="focusin"?(Zm(),Aa=e,Ga=t,Aa.attachEvent("onpropertychange",tx)):n==="focusout"&&Zm()}function JM(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Au(Ga)}function QM(n,e){if(n==="click")return Au(e)}function jM(n,e){if(n==="input"||n==="change")return Au(e)}function eS(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Hi=typeof Object.is=="function"?Object.is:eS;function Va(n,e){if(Hi(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!hf.call(e,r)||!Hi(n[r],e[r]))return!1}return!0}function Jm(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Qm(n,e){var t=Jm(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Jm(t)}}function nx(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?nx(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function ix(){for(var n=window,e=Vc();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Vc(n.document)}return e}function pp(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function tS(n){var e=ix(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&nx(t.ownerDocument.documentElement,t)){if(i!==null&&pp(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=Qm(t,s);var o=Qm(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var nS=_r&&"documentMode"in document&&11>=document.documentMode,ro=null,Pf=null,ba=null,Lf=!1;function jm(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Lf||ro==null||ro!==Vc(i)||(i=ro,"selectionStart"in i&&pp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),ba&&Va(ba,i)||(ba=i,i=Zc(Pf,"onSelect"),0<i.length&&(e=new hp("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=ro)))}function Il(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var so={animationend:Il("Animation","AnimationEnd"),animationiteration:Il("Animation","AnimationIteration"),animationstart:Il("Animation","AnimationStart"),transitionend:Il("Transition","TransitionEnd")},ih={},rx={};_r&&(rx=document.createElement("div").style,"AnimationEvent"in window||(delete so.animationend.animation,delete so.animationiteration.animation,delete so.animationstart.animation),"TransitionEvent"in window||delete so.transitionend.transition);function bu(n){if(ih[n])return ih[n];if(!so[n])return n;var e=so[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in rx)return ih[n]=e[t];return n}var sx=bu("animationend"),ox=bu("animationiteration"),ax=bu("animationstart"),lx=bu("transitionend"),cx=new Map,e0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function is(n,e){cx.set(n,e),Us(e,[n])}for(var rh=0;rh<e0.length;rh++){var sh=e0[rh],iS=sh.toLowerCase(),rS=sh[0].toUpperCase()+sh.slice(1);is(iS,"on"+rS)}is(sx,"onAnimationEnd");is(ox,"onAnimationIteration");is(ax,"onAnimationStart");is("dblclick","onDoubleClick");is("focusin","onFocus");is("focusout","onBlur");is(lx,"onTransitionEnd");Eo("onMouseEnter",["mouseout","mouseover"]);Eo("onMouseLeave",["mouseout","mouseover"]);Eo("onPointerEnter",["pointerout","pointerover"]);Eo("onPointerLeave",["pointerout","pointerover"]);Us("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Us("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Us("onBeforeInput",["compositionend","keypress","textInput","paste"]);Us("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Us("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Us("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ga="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),sS=new Set("cancel close invalid load scroll toggle".split(" ").concat(ga));function t0(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,iM(i,e,void 0,n),n.currentTarget=null}function ux(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;t0(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;t0(r,a,c),s=l}}}if(Xc)throw n=Af,Xc=!1,Af=null,n}function zt(n,e){var t=e[Ff];t===void 0&&(t=e[Ff]=new Set);var i=n+"__bubble";t.has(i)||(hx(e,n,2,!1),t.add(i))}function oh(n,e,t){var i=0;e&&(i|=4),hx(t,n,i,e)}var Nl="_reactListening"+Math.random().toString(36).slice(2);function Wa(n){if(!n[Nl]){n[Nl]=!0,xv.forEach(function(t){t!=="selectionchange"&&(sS.has(t)||oh(t,!1,n),oh(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Nl]||(e[Nl]=!0,oh("selectionchange",!1,e))}}function hx(n,e,t,i){switch($v(e)){case 1:var r=_M;break;case 4:r=yM;break;default:r=cp}t=r.bind(null,e,t,n),r=void 0,!Tf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function ah(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=_s(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}Dv(function(){var c=s,u=sp(t),f=[];e:{var h=cx.get(n);if(h!==void 0){var p=hp,m=n;switch(n){case"keypress":if(Ac(t)===0)break e;case"keydown":case"keyup":p=UM;break;case"focusin":m="focus",p=eh;break;case"focusout":m="blur",p=eh;break;case"beforeblur":case"afterblur":p=eh;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Vm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=wM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=OM;break;case sx:case ox:case ax:p=AM;break;case lx:p=BM;break;case"scroll":p=MM;break;case"wheel":p=GM;break;case"copy":case"cut":case"paste":p=RM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Xm}var S=(e&4)!==0,v=!S&&n==="scroll",d=S?h!==null?h+"Capture":null:h;S=[];for(var g=c,y;g!==null;){y=g;var _=y.stateNode;if(y.tag===5&&_!==null&&(y=_,d!==null&&(_=Oa(g,d),_!=null&&S.push(Xa(g,_,y)))),v)break;g=g.return}0<S.length&&(h=new p(h,m,null,t,u),f.push({event:h,listeners:S}))}}if(!(e&7)){e:{if(h=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",h&&t!==wf&&(m=t.relatedTarget||t.fromElement)&&(_s(m)||m[yr]))break e;if((p||h)&&(h=u.window===u?u:(h=u.ownerDocument)?h.defaultView||h.parentWindow:window,p?(m=t.relatedTarget||t.toElement,p=c,m=m?_s(m):null,m!==null&&(v=Fs(m),m!==v||m.tag!==5&&m.tag!==6)&&(m=null)):(p=null,m=c),p!==m)){if(S=Vm,_="onMouseLeave",d="onMouseEnter",g="mouse",(n==="pointerout"||n==="pointerover")&&(S=Xm,_="onPointerLeave",d="onPointerEnter",g="pointer"),v=p==null?h:oo(p),y=m==null?h:oo(m),h=new S(_,g+"leave",p,t,u),h.target=v,h.relatedTarget=y,_=null,_s(u)===c&&(S=new S(d,g+"enter",m,t,u),S.target=y,S.relatedTarget=v,_=S),v=_,p&&m)t:{for(S=p,d=m,g=0,y=S;y;y=ks(y))g++;for(y=0,_=d;_;_=ks(_))y++;for(;0<g-y;)S=ks(S),g--;for(;0<y-g;)d=ks(d),y--;for(;g--;){if(S===d||d!==null&&S===d.alternate)break t;S=ks(S),d=ks(d)}S=null}else S=null;p!==null&&n0(f,h,p,S,!1),m!==null&&v!==null&&n0(f,v,m,S,!0)}}e:{if(h=c?oo(c):window,p=h.nodeName&&h.nodeName.toLowerCase(),p==="select"||p==="input"&&h.type==="file")var M=KM;else if($m(h))if(ex)M=jM;else{M=JM;var E=ZM}else(p=h.nodeName)&&p.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(M=QM);if(M&&(M=M(n,c))){jv(f,M,t,u);break e}E&&E(n,h,c),n==="focusout"&&(E=h._wrapperState)&&E.controlled&&h.type==="number"&&xf(h,"number",h.value)}switch(E=c?oo(c):window,n){case"focusin":($m(E)||E.contentEditable==="true")&&(ro=E,Pf=c,ba=null);break;case"focusout":ba=Pf=ro=null;break;case"mousedown":Lf=!0;break;case"contextmenu":case"mouseup":case"dragend":Lf=!1,jm(f,t,u);break;case"selectionchange":if(nS)break;case"keydown":case"keyup":jm(f,t,u)}var x;if(dp)e:{switch(n){case"compositionstart":var w="onCompositionStart";break e;case"compositionend":w="onCompositionEnd";break e;case"compositionupdate":w="onCompositionUpdate";break e}w=void 0}else io?Jv(n,t)&&(w="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(w="onCompositionStart");w&&(Zv&&t.locale!=="ko"&&(io||w!=="onCompositionStart"?w==="onCompositionEnd"&&io&&(x=Kv()):(Gr=u,up="value"in Gr?Gr.value:Gr.textContent,io=!0)),E=Zc(c,w),0<E.length&&(w=new Wm(w,n,null,t,u),f.push({event:w,listeners:E}),x?w.data=x:(x=Qv(t),x!==null&&(w.data=x)))),(x=WM?XM(n,t):YM(n,t))&&(c=Zc(c,"onBeforeInput"),0<c.length&&(u=new Wm("onBeforeInput","beforeinput",null,t,u),f.push({event:u,listeners:c}),u.data=x))}ux(f,e)})}function Xa(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Zc(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Oa(n,t),s!=null&&i.unshift(Xa(n,s,r)),s=Oa(n,e),s!=null&&i.push(Xa(n,s,r))),n=n.return}return i}function ks(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function n0(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=Oa(t,s),l!=null&&o.unshift(Xa(t,l,a))):r||(l=Oa(t,s),l!=null&&o.push(Xa(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var oS=/\r\n?/g,aS=/\u0000|\uFFFD/g;function i0(n){return(typeof n=="string"?n:""+n).replace(oS,`
`).replace(aS,"")}function Dl(n,e,t){if(e=i0(e),i0(n)!==e&&t)throw Error(Te(425))}function Jc(){}var If=null,Nf=null;function Df(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Uf=typeof setTimeout=="function"?setTimeout:void 0,lS=typeof clearTimeout=="function"?clearTimeout:void 0,r0=typeof Promise=="function"?Promise:void 0,cS=typeof queueMicrotask=="function"?queueMicrotask:typeof r0<"u"?function(n){return r0.resolve(null).then(n).catch(uS)}:Uf;function uS(n){setTimeout(function(){throw n})}function lh(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),Ha(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);Ha(e)}function Kr(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function s0(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Vo=Math.random().toString(36).slice(2),Ki="__reactFiber$"+Vo,Ya="__reactProps$"+Vo,yr="__reactContainer$"+Vo,Ff="__reactEvents$"+Vo,hS="__reactListeners$"+Vo,fS="__reactHandles$"+Vo;function _s(n){var e=n[Ki];if(e)return e;for(var t=n.parentNode;t;){if(e=t[yr]||t[Ki]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=s0(n);n!==null;){if(t=n[Ki])return t;n=s0(n)}return e}n=t,t=n.parentNode}return null}function ml(n){return n=n[Ki]||n[yr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function oo(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(Te(33))}function Ru(n){return n[Ya]||null}var zf=[],ao=-1;function rs(n){return{current:n}}function Ot(n){0>ao||(n.current=zf[ao],zf[ao]=null,ao--)}function Ft(n,e){ao++,zf[ao]=n.current,n.current=e}var ts={},Nn=rs(ts),Qn=rs(!1),Ts=ts;function To(n,e){var t=n.type.contextTypes;if(!t)return ts;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function jn(n){return n=n.childContextTypes,n!=null}function Qc(){Ot(Qn),Ot(Nn)}function o0(n,e,t){if(Nn.current!==ts)throw Error(Te(168));Ft(Nn,e),Ft(Qn,t)}function fx(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Te(108,Zy(n)||"Unknown",r));return $t({},t,i)}function jc(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||ts,Ts=Nn.current,Ft(Nn,n),Ft(Qn,Qn.current),!0}function a0(n,e,t){var i=n.stateNode;if(!i)throw Error(Te(169));t?(n=fx(n,e,Ts),i.__reactInternalMemoizedMergedChildContext=n,Ot(Qn),Ot(Nn),Ft(Nn,n)):Ot(Qn),Ft(Qn,t)}var hr=null,Cu=!1,ch=!1;function dx(n){hr===null?hr=[n]:hr.push(n)}function dS(n){Cu=!0,dx(n)}function ss(){if(!ch&&hr!==null){ch=!0;var n=0,e=bt;try{var t=hr;for(bt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}hr=null,Cu=!1}catch(r){throw hr!==null&&(hr=hr.slice(n+1)),Ov(op,ss),r}finally{bt=e,ch=!1}}return null}var lo=[],co=0,eu=null,tu=0,_i=[],yi=0,As=null,fr=1,dr="";function ms(n,e){lo[co++]=tu,lo[co++]=eu,eu=n,tu=e}function px(n,e,t){_i[yi++]=fr,_i[yi++]=dr,_i[yi++]=As,As=n;var i=fr;n=dr;var r=32-ki(i)-1;i&=~(1<<r),t+=1;var s=32-ki(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,fr=1<<32-ki(e)+r|t<<r|i,dr=s+n}else fr=1<<s|t<<r|i,dr=n}function mp(n){n.return!==null&&(ms(n,1),px(n,1,0))}function gp(n){for(;n===eu;)eu=lo[--co],lo[co]=null,tu=lo[--co],lo[co]=null;for(;n===As;)As=_i[--yi],_i[yi]=null,dr=_i[--yi],_i[yi]=null,fr=_i[--yi],_i[yi]=null}var li=null,ai=null,Ht=!1,Di=null;function mx(n,e){var t=Mi(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function l0(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,li=n,ai=Kr(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,li=n,ai=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=As!==null?{id:fr,overflow:dr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=Mi(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,li=n,ai=null,!0):!1;default:return!1}}function Of(n){return(n.mode&1)!==0&&(n.flags&128)===0}function kf(n){if(Ht){var e=ai;if(e){var t=e;if(!l0(n,e)){if(Of(n))throw Error(Te(418));e=Kr(t.nextSibling);var i=li;e&&l0(n,e)?mx(i,t):(n.flags=n.flags&-4097|2,Ht=!1,li=n)}}else{if(Of(n))throw Error(Te(418));n.flags=n.flags&-4097|2,Ht=!1,li=n}}}function c0(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;li=n}function Ul(n){if(n!==li)return!1;if(!Ht)return c0(n),Ht=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Df(n.type,n.memoizedProps)),e&&(e=ai)){if(Of(n))throw gx(),Error(Te(418));for(;e;)mx(n,e),e=Kr(e.nextSibling)}if(c0(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(Te(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){ai=Kr(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}ai=null}}else ai=li?Kr(n.stateNode.nextSibling):null;return!0}function gx(){for(var n=ai;n;)n=Kr(n.nextSibling)}function Ao(){ai=li=null,Ht=!1}function vp(n){Di===null?Di=[n]:Di.push(n)}var pS=Er.ReactCurrentBatchConfig;function jo(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(Te(309));var i=t.stateNode}if(!i)throw Error(Te(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(Te(284));if(!t._owner)throw Error(Te(290,n))}return n}function Fl(n,e){throw n=Object.prototype.toString.call(e),Error(Te(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function u0(n){var e=n._init;return e(n._payload)}function vx(n){function e(d,g){if(n){var y=d.deletions;y===null?(d.deletions=[g],d.flags|=16):y.push(g)}}function t(d,g){if(!n)return null;for(;g!==null;)e(d,g),g=g.sibling;return null}function i(d,g){for(d=new Map;g!==null;)g.key!==null?d.set(g.key,g):d.set(g.index,g),g=g.sibling;return d}function r(d,g){return d=jr(d,g),d.index=0,d.sibling=null,d}function s(d,g,y){return d.index=y,n?(y=d.alternate,y!==null?(y=y.index,y<g?(d.flags|=2,g):y):(d.flags|=2,g)):(d.flags|=1048576,g)}function o(d){return n&&d.alternate===null&&(d.flags|=2),d}function a(d,g,y,_){return g===null||g.tag!==6?(g=gh(y,d.mode,_),g.return=d,g):(g=r(g,y),g.return=d,g)}function l(d,g,y,_){var M=y.type;return M===no?u(d,g,y.props.children,_,y.key):g!==null&&(g.elementType===M||typeof M=="object"&&M!==null&&M.$$typeof===Ur&&u0(M)===g.type)?(_=r(g,y.props),_.ref=jo(d,g,y),_.return=d,_):(_=Nc(y.type,y.key,y.props,null,d.mode,_),_.ref=jo(d,g,y),_.return=d,_)}function c(d,g,y,_){return g===null||g.tag!==4||g.stateNode.containerInfo!==y.containerInfo||g.stateNode.implementation!==y.implementation?(g=vh(y,d.mode,_),g.return=d,g):(g=r(g,y.children||[]),g.return=d,g)}function u(d,g,y,_,M){return g===null||g.tag!==7?(g=ws(y,d.mode,_,M),g.return=d,g):(g=r(g,y),g.return=d,g)}function f(d,g,y){if(typeof g=="string"&&g!==""||typeof g=="number")return g=gh(""+g,d.mode,y),g.return=d,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Tl:return y=Nc(g.type,g.key,g.props,null,d.mode,y),y.ref=jo(d,null,g),y.return=d,y;case to:return g=vh(g,d.mode,y),g.return=d,g;case Ur:var _=g._init;return f(d,_(g._payload),y)}if(pa(g)||$o(g))return g=ws(g,d.mode,y,null),g.return=d,g;Fl(d,g)}return null}function h(d,g,y,_){var M=g!==null?g.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return M!==null?null:a(d,g,""+y,_);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Tl:return y.key===M?l(d,g,y,_):null;case to:return y.key===M?c(d,g,y,_):null;case Ur:return M=y._init,h(d,g,M(y._payload),_)}if(pa(y)||$o(y))return M!==null?null:u(d,g,y,_,null);Fl(d,y)}return null}function p(d,g,y,_,M){if(typeof _=="string"&&_!==""||typeof _=="number")return d=d.get(y)||null,a(g,d,""+_,M);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case Tl:return d=d.get(_.key===null?y:_.key)||null,l(g,d,_,M);case to:return d=d.get(_.key===null?y:_.key)||null,c(g,d,_,M);case Ur:var E=_._init;return p(d,g,y,E(_._payload),M)}if(pa(_)||$o(_))return d=d.get(y)||null,u(g,d,_,M,null);Fl(g,_)}return null}function m(d,g,y,_){for(var M=null,E=null,x=g,w=g=0,D=null;x!==null&&w<y.length;w++){x.index>w?(D=x,x=null):D=x.sibling;var R=h(d,x,y[w],_);if(R===null){x===null&&(x=D);break}n&&x&&R.alternate===null&&e(d,x),g=s(R,g,w),E===null?M=R:E.sibling=R,E=R,x=D}if(w===y.length)return t(d,x),Ht&&ms(d,w),M;if(x===null){for(;w<y.length;w++)x=f(d,y[w],_),x!==null&&(g=s(x,g,w),E===null?M=x:E.sibling=x,E=x);return Ht&&ms(d,w),M}for(x=i(d,x);w<y.length;w++)D=p(x,d,w,y[w],_),D!==null&&(n&&D.alternate!==null&&x.delete(D.key===null?w:D.key),g=s(D,g,w),E===null?M=D:E.sibling=D,E=D);return n&&x.forEach(function(N){return e(d,N)}),Ht&&ms(d,w),M}function S(d,g,y,_){var M=$o(y);if(typeof M!="function")throw Error(Te(150));if(y=M.call(y),y==null)throw Error(Te(151));for(var E=M=null,x=g,w=g=0,D=null,R=y.next();x!==null&&!R.done;w++,R=y.next()){x.index>w?(D=x,x=null):D=x.sibling;var N=h(d,x,R.value,_);if(N===null){x===null&&(x=D);break}n&&x&&N.alternate===null&&e(d,x),g=s(N,g,w),E===null?M=N:E.sibling=N,E=N,x=D}if(R.done)return t(d,x),Ht&&ms(d,w),M;if(x===null){for(;!R.done;w++,R=y.next())R=f(d,R.value,_),R!==null&&(g=s(R,g,w),E===null?M=R:E.sibling=R,E=R);return Ht&&ms(d,w),M}for(x=i(d,x);!R.done;w++,R=y.next())R=p(x,d,w,R.value,_),R!==null&&(n&&R.alternate!==null&&x.delete(R.key===null?w:R.key),g=s(R,g,w),E===null?M=R:E.sibling=R,E=R);return n&&x.forEach(function(U){return e(d,U)}),Ht&&ms(d,w),M}function v(d,g,y,_){if(typeof y=="object"&&y!==null&&y.type===no&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case Tl:e:{for(var M=y.key,E=g;E!==null;){if(E.key===M){if(M=y.type,M===no){if(E.tag===7){t(d,E.sibling),g=r(E,y.props.children),g.return=d,d=g;break e}}else if(E.elementType===M||typeof M=="object"&&M!==null&&M.$$typeof===Ur&&u0(M)===E.type){t(d,E.sibling),g=r(E,y.props),g.ref=jo(d,E,y),g.return=d,d=g;break e}t(d,E);break}else e(d,E);E=E.sibling}y.type===no?(g=ws(y.props.children,d.mode,_,y.key),g.return=d,d=g):(_=Nc(y.type,y.key,y.props,null,d.mode,_),_.ref=jo(d,g,y),_.return=d,d=_)}return o(d);case to:e:{for(E=y.key;g!==null;){if(g.key===E)if(g.tag===4&&g.stateNode.containerInfo===y.containerInfo&&g.stateNode.implementation===y.implementation){t(d,g.sibling),g=r(g,y.children||[]),g.return=d,d=g;break e}else{t(d,g);break}else e(d,g);g=g.sibling}g=vh(y,d.mode,_),g.return=d,d=g}return o(d);case Ur:return E=y._init,v(d,g,E(y._payload),_)}if(pa(y))return m(d,g,y,_);if($o(y))return S(d,g,y,_);Fl(d,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,g!==null&&g.tag===6?(t(d,g.sibling),g=r(g,y),g.return=d,d=g):(t(d,g),g=gh(y,d.mode,_),g.return=d,d=g),o(d)):t(d,g)}return v}var bo=vx(!0),xx=vx(!1),nu=rs(null),iu=null,uo=null,xp=null;function _p(){xp=uo=iu=null}function yp(n){var e=nu.current;Ot(nu),n._currentValue=e}function Bf(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function yo(n,e){iu=n,xp=uo=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(Zn=!0),n.firstContext=null)}function wi(n){var e=n._currentValue;if(xp!==n)if(n={context:n,memoizedValue:e,next:null},uo===null){if(iu===null)throw Error(Te(308));uo=n,iu.dependencies={lanes:0,firstContext:n}}else uo=uo.next=n;return e}var ys=null;function Mp(n){ys===null?ys=[n]:ys.push(n)}function _x(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,Mp(e)):(t.next=r.next,r.next=t),e.interleaved=t,Mr(n,i)}function Mr(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Fr=!1;function Sp(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function yx(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function mr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Zr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,yt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,Mr(n,t)}return r=i.interleaved,r===null?(e.next=e,Mp(i)):(e.next=r.next,r.next=e),i.interleaved=e,Mr(n,t)}function bc(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,ap(n,t)}}function h0(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function ru(n,e,t,i){var r=n.updateQueue;Fr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var u=n.alternate;u!==null&&(u=u.updateQueue,a=u.lastBaseUpdate,a!==o&&(a===null?u.firstBaseUpdate=c:a.next=c,u.lastBaseUpdate=l))}if(s!==null){var f=r.baseState;o=0,u=c=l=null,a=s;do{var h=a.lane,p=a.eventTime;if((i&h)===h){u!==null&&(u=u.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var m=n,S=a;switch(h=e,p=t,S.tag){case 1:if(m=S.payload,typeof m=="function"){f=m.call(p,f,h);break e}f=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=S.payload,h=typeof m=="function"?m.call(p,f,h):m,h==null)break e;f=$t({},f,h);break e;case 2:Fr=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,h=r.effects,h===null?r.effects=[a]:h.push(a))}else p={eventTime:p,lane:h,tag:a.tag,payload:a.payload,callback:a.callback,next:null},u===null?(c=u=p,l=f):u=u.next=p,o|=h;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;h=a,a=h.next,h.next=null,r.lastBaseUpdate=h,r.shared.pending=null}}while(!0);if(u===null&&(l=f),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Rs|=o,n.lanes=o,n.memoizedState=f}}function f0(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(Te(191,r));r.call(i)}}}var gl={},Qi=rs(gl),qa=rs(gl),$a=rs(gl);function Ms(n){if(n===gl)throw Error(Te(174));return n}function wp(n,e){switch(Ft($a,e),Ft(qa,n),Ft(Qi,gl),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:yf(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=yf(e,n)}Ot(Qi),Ft(Qi,e)}function Ro(){Ot(Qi),Ot(qa),Ot($a)}function Mx(n){Ms($a.current);var e=Ms(Qi.current),t=yf(e,n.type);e!==t&&(Ft(qa,n),Ft(Qi,t))}function Ep(n){qa.current===n&&(Ot(Qi),Ot(qa))}var Wt=rs(0);function su(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var uh=[];function Tp(){for(var n=0;n<uh.length;n++)uh[n]._workInProgressVersionPrimary=null;uh.length=0}var Rc=Er.ReactCurrentDispatcher,hh=Er.ReactCurrentBatchConfig,bs=0,qt=null,on=null,fn=null,ou=!1,Ra=!1,Ka=0,mS=0;function bn(){throw Error(Te(321))}function Ap(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Hi(n[t],e[t]))return!1;return!0}function bp(n,e,t,i,r,s){if(bs=s,qt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Rc.current=n===null||n.memoizedState===null?_S:yS,n=t(i,r),Ra){s=0;do{if(Ra=!1,Ka=0,25<=s)throw Error(Te(301));s+=1,fn=on=null,e.updateQueue=null,Rc.current=MS,n=t(i,r)}while(Ra)}if(Rc.current=au,e=on!==null&&on.next!==null,bs=0,fn=on=qt=null,ou=!1,e)throw Error(Te(300));return n}function Rp(){var n=Ka!==0;return Ka=0,n}function Yi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return fn===null?qt.memoizedState=fn=n:fn=fn.next=n,fn}function Ei(){if(on===null){var n=qt.alternate;n=n!==null?n.memoizedState:null}else n=on.next;var e=fn===null?qt.memoizedState:fn.next;if(e!==null)fn=e,on=n;else{if(n===null)throw Error(Te(310));on=n,n={memoizedState:on.memoizedState,baseState:on.baseState,baseQueue:on.baseQueue,queue:on.queue,next:null},fn===null?qt.memoizedState=fn=n:fn=fn.next=n}return fn}function Za(n,e){return typeof e=="function"?e(n):e}function fh(n){var e=Ei(),t=e.queue;if(t===null)throw Error(Te(311));t.lastRenderedReducer=n;var i=on,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var u=c.lane;if((bs&u)===u)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:n(i,c.action);else{var f={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=f,o=i):l=l.next=f,qt.lanes|=u,Rs|=u}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,Hi(i,e.memoizedState)||(Zn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,qt.lanes|=s,Rs|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function dh(n){var e=Ei(),t=e.queue;if(t===null)throw Error(Te(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);Hi(s,e.memoizedState)||(Zn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function Sx(){}function wx(n,e){var t=qt,i=Ei(),r=e(),s=!Hi(i.memoizedState,r);if(s&&(i.memoizedState=r,Zn=!0),i=i.queue,Cp(Ax.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||fn!==null&&fn.memoizedState.tag&1){if(t.flags|=2048,Ja(9,Tx.bind(null,t,i,r,e),void 0,null),pn===null)throw Error(Te(349));bs&30||Ex(t,e,r)}return r}function Ex(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=qt.updateQueue,e===null?(e={lastEffect:null,stores:null},qt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function Tx(n,e,t,i){e.value=t,e.getSnapshot=i,bx(e)&&Rx(n)}function Ax(n,e,t){return t(function(){bx(e)&&Rx(n)})}function bx(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Hi(n,t)}catch{return!0}}function Rx(n){var e=Mr(n,1);e!==null&&Bi(e,n,1,-1)}function d0(n){var e=Yi();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Za,lastRenderedState:n},e.queue=n,n=n.dispatch=xS.bind(null,qt,n),[e.memoizedState,n]}function Ja(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=qt.updateQueue,e===null?(e={lastEffect:null,stores:null},qt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function Cx(){return Ei().memoizedState}function Cc(n,e,t,i){var r=Yi();qt.flags|=n,r.memoizedState=Ja(1|e,t,void 0,i===void 0?null:i)}function Pu(n,e,t,i){var r=Ei();i=i===void 0?null:i;var s=void 0;if(on!==null){var o=on.memoizedState;if(s=o.destroy,i!==null&&Ap(i,o.deps)){r.memoizedState=Ja(e,t,s,i);return}}qt.flags|=n,r.memoizedState=Ja(1|e,t,s,i)}function p0(n,e){return Cc(8390656,8,n,e)}function Cp(n,e){return Pu(2048,8,n,e)}function Px(n,e){return Pu(4,2,n,e)}function Lx(n,e){return Pu(4,4,n,e)}function Ix(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function Nx(n,e,t){return t=t!=null?t.concat([n]):null,Pu(4,4,Ix.bind(null,e,n),t)}function Pp(){}function Dx(n,e){var t=Ei();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Ap(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function Ux(n,e){var t=Ei();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Ap(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function Fx(n,e,t){return bs&21?(Hi(t,e)||(t=Hv(),qt.lanes|=t,Rs|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,Zn=!0),n.memoizedState=t)}function gS(n,e){var t=bt;bt=t!==0&&4>t?t:4,n(!0);var i=hh.transition;hh.transition={};try{n(!1),e()}finally{bt=t,hh.transition=i}}function zx(){return Ei().memoizedState}function vS(n,e,t){var i=Qr(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},Ox(n))kx(e,t);else if(t=_x(n,e,t,i),t!==null){var r=Hn();Bi(t,n,i,r),Bx(t,e,i)}}function xS(n,e,t){var i=Qr(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(Ox(n))kx(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,Hi(a,o)){var l=e.interleaved;l===null?(r.next=r,Mp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=_x(n,e,r,i),t!==null&&(r=Hn(),Bi(t,n,i,r),Bx(t,e,i))}}function Ox(n){var e=n.alternate;return n===qt||e!==null&&e===qt}function kx(n,e){Ra=ou=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function Bx(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,ap(n,t)}}var au={readContext:wi,useCallback:bn,useContext:bn,useEffect:bn,useImperativeHandle:bn,useInsertionEffect:bn,useLayoutEffect:bn,useMemo:bn,useReducer:bn,useRef:bn,useState:bn,useDebugValue:bn,useDeferredValue:bn,useTransition:bn,useMutableSource:bn,useSyncExternalStore:bn,useId:bn,unstable_isNewReconciler:!1},_S={readContext:wi,useCallback:function(n,e){return Yi().memoizedState=[n,e===void 0?null:e],n},useContext:wi,useEffect:p0,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,Cc(4194308,4,Ix.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Cc(4194308,4,n,e)},useInsertionEffect:function(n,e){return Cc(4,2,n,e)},useMemo:function(n,e){var t=Yi();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Yi();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=vS.bind(null,qt,n),[i.memoizedState,n]},useRef:function(n){var e=Yi();return n={current:n},e.memoizedState=n},useState:d0,useDebugValue:Pp,useDeferredValue:function(n){return Yi().memoizedState=n},useTransition:function(){var n=d0(!1),e=n[0];return n=gS.bind(null,n[1]),Yi().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=qt,r=Yi();if(Ht){if(t===void 0)throw Error(Te(407));t=t()}else{if(t=e(),pn===null)throw Error(Te(349));bs&30||Ex(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,p0(Ax.bind(null,i,s,n),[n]),i.flags|=2048,Ja(9,Tx.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=Yi(),e=pn.identifierPrefix;if(Ht){var t=dr,i=fr;t=(i&~(1<<32-ki(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Ka++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=mS++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},yS={readContext:wi,useCallback:Dx,useContext:wi,useEffect:Cp,useImperativeHandle:Nx,useInsertionEffect:Px,useLayoutEffect:Lx,useMemo:Ux,useReducer:fh,useRef:Cx,useState:function(){return fh(Za)},useDebugValue:Pp,useDeferredValue:function(n){var e=Ei();return Fx(e,on.memoizedState,n)},useTransition:function(){var n=fh(Za)[0],e=Ei().memoizedState;return[n,e]},useMutableSource:Sx,useSyncExternalStore:wx,useId:zx,unstable_isNewReconciler:!1},MS={readContext:wi,useCallback:Dx,useContext:wi,useEffect:Cp,useImperativeHandle:Nx,useInsertionEffect:Px,useLayoutEffect:Lx,useMemo:Ux,useReducer:dh,useRef:Cx,useState:function(){return dh(Za)},useDebugValue:Pp,useDeferredValue:function(n){var e=Ei();return on===null?e.memoizedState=n:Fx(e,on.memoizedState,n)},useTransition:function(){var n=dh(Za)[0],e=Ei().memoizedState;return[n,e]},useMutableSource:Sx,useSyncExternalStore:wx,useId:zx,unstable_isNewReconciler:!1};function Ii(n,e){if(n&&n.defaultProps){e=$t({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function Hf(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:$t({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Lu={isMounted:function(n){return(n=n._reactInternals)?Fs(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Hn(),r=Qr(n),s=mr(i,r);s.payload=e,t!=null&&(s.callback=t),e=Zr(n,s,r),e!==null&&(Bi(e,n,r,i),bc(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Hn(),r=Qr(n),s=mr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=Zr(n,s,r),e!==null&&(Bi(e,n,r,i),bc(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Hn(),i=Qr(n),r=mr(t,i);r.tag=2,e!=null&&(r.callback=e),e=Zr(n,r,i),e!==null&&(Bi(e,n,i,t),bc(e,n,i))}};function m0(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Va(t,i)||!Va(r,s):!0}function Hx(n,e,t){var i=!1,r=ts,s=e.contextType;return typeof s=="object"&&s!==null?s=wi(s):(r=jn(e)?Ts:Nn.current,i=e.contextTypes,s=(i=i!=null)?To(n,r):ts),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Lu,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function g0(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Lu.enqueueReplaceState(e,e.state,null)}function Gf(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},Sp(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=wi(s):(s=jn(e)?Ts:Nn.current,r.context=To(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Hf(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Lu.enqueueReplaceState(r,r.state,null),ru(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function Co(n,e){try{var t="",i=e;do t+=Ky(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function ph(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function Vf(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var SS=typeof WeakMap=="function"?WeakMap:Map;function Gx(n,e,t){t=mr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){cu||(cu=!0,jf=i),Vf(n,e)},t}function Vx(n,e,t){t=mr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){Vf(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){Vf(n,e),typeof i!="function"&&(Jr===null?Jr=new Set([this]):Jr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function v0(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new SS;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=FS.bind(null,n,e,t),e.then(n,n))}function x0(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function _0(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=mr(-1,1),e.tag=2,Zr(t,e,1))),t.lanes|=1),n)}var wS=Er.ReactCurrentOwner,Zn=!1;function kn(n,e,t,i){e.child=n===null?xx(e,null,t,i):bo(e,n.child,t,i)}function y0(n,e,t,i,r){t=t.render;var s=e.ref;return yo(e,r),i=bp(n,e,t,i,s,r),t=Rp(),n!==null&&!Zn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Sr(n,e,r)):(Ht&&t&&mp(e),e.flags|=1,kn(n,e,i,r),e.child)}function M0(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!Op(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,Wx(n,e,s,i,r)):(n=Nc(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:Va,t(o,i)&&n.ref===e.ref)return Sr(n,e,r)}return e.flags|=1,n=jr(s,i),n.ref=e.ref,n.return=e,e.child=n}function Wx(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(Va(s,i)&&n.ref===e.ref)if(Zn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(Zn=!0);else return e.lanes=n.lanes,Sr(n,e,r)}return Wf(n,e,t,i,r)}function Xx(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ft(fo,ii),ii|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Ft(fo,ii),ii|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Ft(fo,ii),ii|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Ft(fo,ii),ii|=i;return kn(n,e,r,t),e.child}function Yx(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function Wf(n,e,t,i,r){var s=jn(t)?Ts:Nn.current;return s=To(e,s),yo(e,r),t=bp(n,e,t,i,s,r),i=Rp(),n!==null&&!Zn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,Sr(n,e,r)):(Ht&&i&&mp(e),e.flags|=1,kn(n,e,t,r),e.child)}function S0(n,e,t,i,r){if(jn(t)){var s=!0;jc(e)}else s=!1;if(yo(e,r),e.stateNode===null)Pc(n,e),Hx(e,t,i),Gf(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=t.contextType;typeof c=="object"&&c!==null?c=wi(c):(c=jn(t)?Ts:Nn.current,c=To(e,c));var u=t.getDerivedStateFromProps,f=typeof u=="function"||typeof o.getSnapshotBeforeUpdate=="function";f||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&g0(e,o,i,c),Fr=!1;var h=e.memoizedState;o.state=h,ru(e,i,o,r),l=e.memoizedState,a!==i||h!==l||Qn.current||Fr?(typeof u=="function"&&(Hf(e,t,u,i),l=e.memoizedState),(a=Fr||m0(e,t,a,i,h,l,c))?(f||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,yx(n,e),a=e.memoizedProps,c=e.type===e.elementType?a:Ii(e.type,a),o.props=c,f=e.pendingProps,h=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=wi(l):(l=jn(t)?Ts:Nn.current,l=To(e,l));var p=t.getDerivedStateFromProps;(u=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==f||h!==l)&&g0(e,o,i,l),Fr=!1,h=e.memoizedState,o.state=h,ru(e,i,o,r);var m=e.memoizedState;a!==f||h!==m||Qn.current||Fr?(typeof p=="function"&&(Hf(e,t,p,i),m=e.memoizedState),(c=Fr||m0(e,t,c,i,h,m,l)||!1)?(u||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,m,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,m,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),o.props=i,o.state=m,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=1024),i=!1)}return Xf(n,e,t,i,s,r)}function Xf(n,e,t,i,r,s){Yx(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&a0(e,t,!1),Sr(n,e,s);i=e.stateNode,wS.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=bo(e,n.child,null,s),e.child=bo(e,null,a,s)):kn(n,e,a,s),e.memoizedState=i.state,r&&a0(e,t,!0),e.child}function qx(n){var e=n.stateNode;e.pendingContext?o0(n,e.pendingContext,e.pendingContext!==e.context):e.context&&o0(n,e.context,!1),wp(n,e.containerInfo)}function w0(n,e,t,i,r){return Ao(),vp(r),e.flags|=256,kn(n,e,t,i),e.child}var Yf={dehydrated:null,treeContext:null,retryLane:0};function qf(n){return{baseLanes:n,cachePool:null,transitions:null}}function $x(n,e,t){var i=e.pendingProps,r=Wt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Ft(Wt,r&1),n===null)return kf(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Du(o,i,0,null),n=ws(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=qf(t),e.memoizedState=Yf,n):Lp(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return ES(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=jr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=jr(a,s):(s=ws(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?qf(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=Yf,i}return s=n.child,n=s.sibling,i=jr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function Lp(n,e){return e=Du({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function zl(n,e,t,i){return i!==null&&vp(i),bo(e,n.child,null,t),n=Lp(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function ES(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=ph(Error(Te(422))),zl(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Du({mode:"visible",children:i.children},r,0,null),s=ws(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&bo(e,n.child,null,o),e.child.memoizedState=qf(o),e.memoizedState=Yf,s);if(!(e.mode&1))return zl(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(Te(419)),i=ph(s,i,void 0),zl(n,e,o,i)}if(a=(o&n.childLanes)!==0,Zn||a){if(i=pn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,Mr(n,r),Bi(i,n,r,-1))}return zp(),i=ph(Error(Te(421))),zl(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=zS.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,ai=Kr(r.nextSibling),li=e,Ht=!0,Di=null,n!==null&&(_i[yi++]=fr,_i[yi++]=dr,_i[yi++]=As,fr=n.id,dr=n.overflow,As=e),e=Lp(e,i.children),e.flags|=4096,e)}function E0(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),Bf(n.return,e,t)}function mh(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function Kx(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(kn(n,e,i.children,t),i=Wt.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&E0(n,t,e);else if(n.tag===19)E0(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Ft(Wt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&su(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),mh(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&su(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}mh(e,!0,t,null,s);break;case"together":mh(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Pc(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function Sr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),Rs|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(Te(153));if(e.child!==null){for(n=e.child,t=jr(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=jr(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function TS(n,e,t){switch(e.tag){case 3:qx(e),Ao();break;case 5:Mx(e);break;case 1:jn(e.type)&&jc(e);break;case 4:wp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Ft(nu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Ft(Wt,Wt.current&1),e.flags|=128,null):t&e.child.childLanes?$x(n,e,t):(Ft(Wt,Wt.current&1),n=Sr(n,e,t),n!==null?n.sibling:null);Ft(Wt,Wt.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return Kx(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Ft(Wt,Wt.current),i)break;return null;case 22:case 23:return e.lanes=0,Xx(n,e,t)}return Sr(n,e,t)}var Zx,$f,Jx,Qx;Zx=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};$f=function(){};Jx=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,Ms(Qi.current);var s=null;switch(t){case"input":r=gf(n,r),i=gf(n,i),s=[];break;case"select":r=$t({},r,{value:void 0}),i=$t({},i,{value:void 0}),s=[];break;case"textarea":r=_f(n,r),i=_f(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Jc)}Mf(t,i);var o;t=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Fa.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(c,t)),t=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Fa.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&zt("scroll",n),s||a===l||(s=[])):(s=s||[]).push(c,l))}t&&(s=s||[]).push("style",t);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};Qx=function(n,e,t,i){t!==i&&(e.flags|=4)};function ea(n,e){if(!Ht)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function Rn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function AS(n,e,t){var i=e.pendingProps;switch(gp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Rn(e),null;case 1:return jn(e.type)&&Qc(),Rn(e),null;case 3:return i=e.stateNode,Ro(),Ot(Qn),Ot(Nn),Tp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(Ul(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Di!==null&&(nd(Di),Di=null))),$f(n,e),Rn(e),null;case 5:Ep(e);var r=Ms($a.current);if(t=e.type,n!==null&&e.stateNode!=null)Jx(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Te(166));return Rn(e),null}if(n=Ms(Qi.current),Ul(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Ki]=e,i[Ya]=s,n=(e.mode&1)!==0,t){case"dialog":zt("cancel",i),zt("close",i);break;case"iframe":case"object":case"embed":zt("load",i);break;case"video":case"audio":for(r=0;r<ga.length;r++)zt(ga[r],i);break;case"source":zt("error",i);break;case"img":case"image":case"link":zt("error",i),zt("load",i);break;case"details":zt("toggle",i);break;case"input":Nm(i,s),zt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},zt("invalid",i);break;case"textarea":Um(i,s),zt("invalid",i)}Mf(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Dl(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Dl(i.textContent,a,n),r=["children",""+a]):Fa.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&zt("scroll",i)}switch(t){case"input":Al(i),Dm(i,s,!0);break;case"textarea":Al(i),Fm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Jc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Av(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[Ki]=e,n[Ya]=i,Zx(n,e,!1,!1),e.stateNode=n;e:{switch(o=Sf(t,i),t){case"dialog":zt("cancel",n),zt("close",n),r=i;break;case"iframe":case"object":case"embed":zt("load",n),r=i;break;case"video":case"audio":for(r=0;r<ga.length;r++)zt(ga[r],n);r=i;break;case"source":zt("error",n),r=i;break;case"img":case"image":case"link":zt("error",n),zt("load",n),r=i;break;case"details":zt("toggle",n),r=i;break;case"input":Nm(n,i),r=gf(n,i),zt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=$t({},i,{value:void 0}),zt("invalid",n);break;case"textarea":Um(n,i),r=_f(n,i),zt("invalid",n);break;default:r=i}Mf(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?Cv(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&bv(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&za(n,l):typeof l=="number"&&za(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Fa.hasOwnProperty(s)?l!=null&&s==="onScroll"&&zt("scroll",n):l!=null&&tp(n,s,l,o))}switch(t){case"input":Al(n),Dm(n,i,!1);break;case"textarea":Al(n),Fm(n);break;case"option":i.value!=null&&n.setAttribute("value",""+es(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?go(n,!!i.multiple,s,!1):i.defaultValue!=null&&go(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=Jc)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Rn(e),null;case 6:if(n&&e.stateNode!=null)Qx(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Te(166));if(t=Ms($a.current),Ms(Qi.current),Ul(e)){if(i=e.stateNode,t=e.memoizedProps,i[Ki]=e,(s=i.nodeValue!==t)&&(n=li,n!==null))switch(n.tag){case 3:Dl(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Dl(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Ki]=e,e.stateNode=i}return Rn(e),null;case 13:if(Ot(Wt),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Ht&&ai!==null&&e.mode&1&&!(e.flags&128))gx(),Ao(),e.flags|=98560,s=!1;else if(s=Ul(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(Te(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Te(317));s[Ki]=e}else Ao(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Rn(e),s=!1}else Di!==null&&(nd(Di),Di=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Wt.current&1?an===0&&(an=3):zp())),e.updateQueue!==null&&(e.flags|=4),Rn(e),null);case 4:return Ro(),$f(n,e),n===null&&Wa(e.stateNode.containerInfo),Rn(e),null;case 10:return yp(e.type._context),Rn(e),null;case 17:return jn(e.type)&&Qc(),Rn(e),null;case 19:if(Ot(Wt),s=e.memoizedState,s===null)return Rn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)ea(s,!1);else{if(an!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=su(n),o!==null){for(e.flags|=128,ea(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Ft(Wt,Wt.current&1|2),e.child}n=n.sibling}s.tail!==null&&Qt()>Po&&(e.flags|=128,i=!0,ea(s,!1),e.lanes=4194304)}else{if(!i)if(n=su(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),ea(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Ht)return Rn(e),null}else 2*Qt()-s.renderingStartTime>Po&&t!==1073741824&&(e.flags|=128,i=!0,ea(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Qt(),e.sibling=null,t=Wt.current,Ft(Wt,i?t&1|2:t&1),e):(Rn(e),null);case 22:case 23:return Fp(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?ii&1073741824&&(Rn(e),e.subtreeFlags&6&&(e.flags|=8192)):Rn(e),null;case 24:return null;case 25:return null}throw Error(Te(156,e.tag))}function bS(n,e){switch(gp(e),e.tag){case 1:return jn(e.type)&&Qc(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return Ro(),Ot(Qn),Ot(Nn),Tp(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return Ep(e),null;case 13:if(Ot(Wt),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(Te(340));Ao()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Ot(Wt),null;case 4:return Ro(),null;case 10:return yp(e.type._context),null;case 22:case 23:return Fp(),null;case 24:return null;default:return null}}var Ol=!1,Ln=!1,RS=typeof WeakSet=="function"?WeakSet:Set,We=null;function ho(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Zt(n,e,i)}else t.current=null}function Kf(n,e,t){try{t()}catch(i){Zt(n,e,i)}}var T0=!1;function CS(n,e){if(If=$c,n=ix(),pp(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,c=0,u=0,f=n,h=null;t:for(;;){for(var p;f!==t||r!==0&&f.nodeType!==3||(a=o+r),f!==s||i!==0&&f.nodeType!==3||(l=o+i),f.nodeType===3&&(o+=f.nodeValue.length),(p=f.firstChild)!==null;)h=f,f=p;for(;;){if(f===n)break t;if(h===t&&++c===r&&(a=o),h===s&&++u===i&&(l=o),(p=f.nextSibling)!==null)break;f=h,h=f.parentNode}f=p}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Nf={focusedElem:n,selectionRange:t},$c=!1,We=e;We!==null;)if(e=We,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,We=n;else for(;We!==null;){e=We;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var S=m.memoizedProps,v=m.memoizedState,d=e.stateNode,g=d.getSnapshotBeforeUpdate(e.elementType===e.type?S:Ii(e.type,S),v);d.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var y=e.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Te(163))}}catch(_){Zt(e,e.return,_)}if(n=e.sibling,n!==null){n.return=e.return,We=n;break}We=e.return}return m=T0,T0=!1,m}function Ca(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&Kf(e,t,s)}r=r.next}while(r!==i)}}function Iu(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function Zf(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function jx(n){var e=n.alternate;e!==null&&(n.alternate=null,jx(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Ki],delete e[Ya],delete e[Ff],delete e[hS],delete e[fS])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function e_(n){return n.tag===5||n.tag===3||n.tag===4}function A0(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||e_(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Jf(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Jc));else if(i!==4&&(n=n.child,n!==null))for(Jf(n,e,t),n=n.sibling;n!==null;)Jf(n,e,t),n=n.sibling}function Qf(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(Qf(n,e,t),n=n.sibling;n!==null;)Qf(n,e,t),n=n.sibling}var vn=null,Ni=!1;function Rr(n,e,t){for(t=t.child;t!==null;)t_(n,e,t),t=t.sibling}function t_(n,e,t){if(Ji&&typeof Ji.onCommitFiberUnmount=="function")try{Ji.onCommitFiberUnmount(Eu,t)}catch{}switch(t.tag){case 5:Ln||ho(t,e);case 6:var i=vn,r=Ni;vn=null,Rr(n,e,t),vn=i,Ni=r,vn!==null&&(Ni?(n=vn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):vn.removeChild(t.stateNode));break;case 18:vn!==null&&(Ni?(n=vn,t=t.stateNode,n.nodeType===8?lh(n.parentNode,t):n.nodeType===1&&lh(n,t),Ha(n)):lh(vn,t.stateNode));break;case 4:i=vn,r=Ni,vn=t.stateNode.containerInfo,Ni=!0,Rr(n,e,t),vn=i,Ni=r;break;case 0:case 11:case 14:case 15:if(!Ln&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&Kf(t,e,o),r=r.next}while(r!==i)}Rr(n,e,t);break;case 1:if(!Ln&&(ho(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){Zt(t,e,a)}Rr(n,e,t);break;case 21:Rr(n,e,t);break;case 22:t.mode&1?(Ln=(i=Ln)||t.memoizedState!==null,Rr(n,e,t),Ln=i):Rr(n,e,t);break;default:Rr(n,e,t)}}function b0(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new RS),e.forEach(function(i){var r=OS.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function Ri(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:vn=a.stateNode,Ni=!1;break e;case 3:vn=a.stateNode.containerInfo,Ni=!0;break e;case 4:vn=a.stateNode.containerInfo,Ni=!0;break e}a=a.return}if(vn===null)throw Error(Te(160));t_(s,o,r),vn=null,Ni=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Zt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)n_(e,n),e=e.sibling}function n_(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Ri(e,n),Vi(n),i&4){try{Ca(3,n,n.return),Iu(3,n)}catch(S){Zt(n,n.return,S)}try{Ca(5,n,n.return)}catch(S){Zt(n,n.return,S)}}break;case 1:Ri(e,n),Vi(n),i&512&&t!==null&&ho(t,t.return);break;case 5:if(Ri(e,n),Vi(n),i&512&&t!==null&&ho(t,t.return),n.flags&32){var r=n.stateNode;try{za(r,"")}catch(S){Zt(n,n.return,S)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&Ev(r,s),Sf(a,o);var c=Sf(a,s);for(o=0;o<l.length;o+=2){var u=l[o],f=l[o+1];u==="style"?Cv(r,f):u==="dangerouslySetInnerHTML"?bv(r,f):u==="children"?za(r,f):tp(r,u,f,c)}switch(a){case"input":vf(r,s);break;case"textarea":Tv(r,s);break;case"select":var h=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?go(r,!!s.multiple,p,!1):h!==!!s.multiple&&(s.defaultValue!=null?go(r,!!s.multiple,s.defaultValue,!0):go(r,!!s.multiple,s.multiple?[]:"",!1))}r[Ya]=s}catch(S){Zt(n,n.return,S)}}break;case 6:if(Ri(e,n),Vi(n),i&4){if(n.stateNode===null)throw Error(Te(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(S){Zt(n,n.return,S)}}break;case 3:if(Ri(e,n),Vi(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{Ha(e.containerInfo)}catch(S){Zt(n,n.return,S)}break;case 4:Ri(e,n),Vi(n);break;case 13:Ri(e,n),Vi(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Dp=Qt())),i&4&&b0(n);break;case 22:if(u=t!==null&&t.memoizedState!==null,n.mode&1?(Ln=(c=Ln)||u,Ri(e,n),Ln=c):Ri(e,n),Vi(n),i&8192){if(c=n.memoizedState!==null,(n.stateNode.isHidden=c)&&!u&&n.mode&1)for(We=n,u=n.child;u!==null;){for(f=We=u;We!==null;){switch(h=We,p=h.child,h.tag){case 0:case 11:case 14:case 15:Ca(4,h,h.return);break;case 1:ho(h,h.return);var m=h.stateNode;if(typeof m.componentWillUnmount=="function"){i=h,t=h.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(S){Zt(i,t,S)}}break;case 5:ho(h,h.return);break;case 22:if(h.memoizedState!==null){C0(f);continue}}p!==null?(p.return=h,We=p):C0(f)}u=u.sibling}e:for(u=null,f=n;;){if(f.tag===5){if(u===null){u=f;try{r=f.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=f.stateNode,l=f.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Rv("display",o))}catch(S){Zt(n,n.return,S)}}}else if(f.tag===6){if(u===null)try{f.stateNode.nodeValue=c?"":f.memoizedProps}catch(S){Zt(n,n.return,S)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===n)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===n)break e;for(;f.sibling===null;){if(f.return===null||f.return===n)break e;u===f&&(u=null),f=f.return}u===f&&(u=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:Ri(e,n),Vi(n),i&4&&b0(n);break;case 21:break;default:Ri(e,n),Vi(n)}}function Vi(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(e_(t)){var i=t;break e}t=t.return}throw Error(Te(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(za(r,""),i.flags&=-33);var s=A0(n);Qf(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=A0(n);Jf(n,a,o);break;default:throw Error(Te(161))}}catch(l){Zt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function PS(n,e,t){We=n,i_(n)}function i_(n,e,t){for(var i=(n.mode&1)!==0;We!==null;){var r=We,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Ol;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||Ln;a=Ol;var c=Ln;if(Ol=o,(Ln=l)&&!c)for(We=r;We!==null;)o=We,l=o.child,o.tag===22&&o.memoizedState!==null?P0(r):l!==null?(l.return=o,We=l):P0(r);for(;s!==null;)We=s,i_(s),s=s.sibling;We=r,Ol=a,Ln=c}R0(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,We=s):R0(n)}}function R0(n){for(;We!==null;){var e=We;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Ln||Iu(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Ln)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Ii(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&f0(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}f0(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var f=u.dehydrated;f!==null&&Ha(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Te(163))}Ln||e.flags&512&&Zf(e)}catch(h){Zt(e,e.return,h)}}if(e===n){We=null;break}if(t=e.sibling,t!==null){t.return=e.return,We=t;break}We=e.return}}function C0(n){for(;We!==null;){var e=We;if(e===n){We=null;break}var t=e.sibling;if(t!==null){t.return=e.return,We=t;break}We=e.return}}function P0(n){for(;We!==null;){var e=We;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{Iu(4,e)}catch(l){Zt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Zt(e,r,l)}}var s=e.return;try{Zf(e)}catch(l){Zt(e,s,l)}break;case 5:var o=e.return;try{Zf(e)}catch(l){Zt(e,o,l)}}}catch(l){Zt(e,e.return,l)}if(e===n){We=null;break}var a=e.sibling;if(a!==null){a.return=e.return,We=a;break}We=e.return}}var LS=Math.ceil,lu=Er.ReactCurrentDispatcher,Ip=Er.ReactCurrentOwner,Si=Er.ReactCurrentBatchConfig,yt=0,pn=null,tn=null,yn=0,ii=0,fo=rs(0),an=0,Qa=null,Rs=0,Nu=0,Np=0,Pa=null,$n=null,Dp=0,Po=1/0,ur=null,cu=!1,jf=null,Jr=null,kl=!1,Vr=null,uu=0,La=0,ed=null,Lc=-1,Ic=0;function Hn(){return yt&6?Qt():Lc!==-1?Lc:Lc=Qt()}function Qr(n){return n.mode&1?yt&2&&yn!==0?yn&-yn:pS.transition!==null?(Ic===0&&(Ic=Hv()),Ic):(n=bt,n!==0||(n=window.event,n=n===void 0?16:$v(n.type)),n):1}function Bi(n,e,t,i){if(50<La)throw La=0,ed=null,Error(Te(185));dl(n,t,i),(!(yt&2)||n!==pn)&&(n===pn&&(!(yt&2)&&(Nu|=t),an===4&&kr(n,yn)),ei(n,i),t===1&&yt===0&&!(e.mode&1)&&(Po=Qt()+500,Cu&&ss()))}function ei(n,e){var t=n.callbackNode;pM(n,e);var i=qc(n,n===pn?yn:0);if(i===0)t!==null&&km(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&km(t),e===1)n.tag===0?dS(L0.bind(null,n)):dx(L0.bind(null,n)),cS(function(){!(yt&6)&&ss()}),t=null;else{switch(Gv(i)){case 1:t=op;break;case 4:t=kv;break;case 16:t=Yc;break;case 536870912:t=Bv;break;default:t=Yc}t=h_(t,r_.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function r_(n,e){if(Lc=-1,Ic=0,yt&6)throw Error(Te(327));var t=n.callbackNode;if(Mo()&&n.callbackNode!==t)return null;var i=qc(n,n===pn?yn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=hu(n,i);else{e=i;var r=yt;yt|=2;var s=o_();(pn!==n||yn!==e)&&(ur=null,Po=Qt()+500,Ss(n,e));do try{DS();break}catch(a){s_(n,a)}while(!0);_p(),lu.current=s,yt=r,tn!==null?e=0:(pn=null,yn=0,e=an)}if(e!==0){if(e===2&&(r=bf(n),r!==0&&(i=r,e=td(n,r))),e===1)throw t=Qa,Ss(n,0),kr(n,i),ei(n,Qt()),t;if(e===6)kr(n,i);else{if(r=n.current.alternate,!(i&30)&&!IS(r)&&(e=hu(n,i),e===2&&(s=bf(n),s!==0&&(i=s,e=td(n,s))),e===1))throw t=Qa,Ss(n,0),kr(n,i),ei(n,Qt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(Te(345));case 2:gs(n,$n,ur);break;case 3:if(kr(n,i),(i&130023424)===i&&(e=Dp+500-Qt(),10<e)){if(qc(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){Hn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=Uf(gs.bind(null,n,$n,ur),e);break}gs(n,$n,ur);break;case 4:if(kr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-ki(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Qt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*LS(i/1960))-i,10<i){n.timeoutHandle=Uf(gs.bind(null,n,$n,ur),i);break}gs(n,$n,ur);break;case 5:gs(n,$n,ur);break;default:throw Error(Te(329))}}}return ei(n,Qt()),n.callbackNode===t?r_.bind(null,n):null}function td(n,e){var t=Pa;return n.current.memoizedState.isDehydrated&&(Ss(n,e).flags|=256),n=hu(n,e),n!==2&&(e=$n,$n=t,e!==null&&nd(e)),n}function nd(n){$n===null?$n=n:$n.push.apply($n,n)}function IS(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Hi(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function kr(n,e){for(e&=~Np,e&=~Nu,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-ki(e),i=1<<t;n[t]=-1,e&=~i}}function L0(n){if(yt&6)throw Error(Te(327));Mo();var e=qc(n,0);if(!(e&1))return ei(n,Qt()),null;var t=hu(n,e);if(n.tag!==0&&t===2){var i=bf(n);i!==0&&(e=i,t=td(n,i))}if(t===1)throw t=Qa,Ss(n,0),kr(n,e),ei(n,Qt()),t;if(t===6)throw Error(Te(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,gs(n,$n,ur),ei(n,Qt()),null}function Up(n,e){var t=yt;yt|=1;try{return n(e)}finally{yt=t,yt===0&&(Po=Qt()+500,Cu&&ss())}}function Cs(n){Vr!==null&&Vr.tag===0&&!(yt&6)&&Mo();var e=yt;yt|=1;var t=Si.transition,i=bt;try{if(Si.transition=null,bt=1,n)return n()}finally{bt=i,Si.transition=t,yt=e,!(yt&6)&&ss()}}function Fp(){ii=fo.current,Ot(fo)}function Ss(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,lS(t)),tn!==null)for(t=tn.return;t!==null;){var i=t;switch(gp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Qc();break;case 3:Ro(),Ot(Qn),Ot(Nn),Tp();break;case 5:Ep(i);break;case 4:Ro();break;case 13:Ot(Wt);break;case 19:Ot(Wt);break;case 10:yp(i.type._context);break;case 22:case 23:Fp()}t=t.return}if(pn=n,tn=n=jr(n.current,null),yn=ii=e,an=0,Qa=null,Np=Nu=Rs=0,$n=Pa=null,ys!==null){for(e=0;e<ys.length;e++)if(t=ys[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}ys=null}return n}function s_(n,e){do{var t=tn;try{if(_p(),Rc.current=au,ou){for(var i=qt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}ou=!1}if(bs=0,fn=on=qt=null,Ra=!1,Ka=0,Ip.current=null,t===null||t.return===null){an=1,Qa=e,tn=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=yn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,u=a,f=u.tag;if(!(u.mode&1)&&(f===0||f===11||f===15)){var h=u.alternate;h?(u.updateQueue=h.updateQueue,u.memoizedState=h.memoizedState,u.lanes=h.lanes):(u.updateQueue=null,u.memoizedState=null)}var p=x0(o);if(p!==null){p.flags&=-257,_0(p,o,a,s,e),p.mode&1&&v0(s,c,e),e=p,l=c;var m=e.updateQueue;if(m===null){var S=new Set;S.add(l),e.updateQueue=S}else m.add(l);break e}else{if(!(e&1)){v0(s,c,e),zp();break e}l=Error(Te(426))}}else if(Ht&&a.mode&1){var v=x0(o);if(v!==null){!(v.flags&65536)&&(v.flags|=256),_0(v,o,a,s,e),vp(Co(l,a));break e}}s=l=Co(l,a),an!==4&&(an=2),Pa===null?Pa=[s]:Pa.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=Gx(s,l,e);h0(s,d);break e;case 1:a=l;var g=s.type,y=s.stateNode;if(!(s.flags&128)&&(typeof g.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(Jr===null||!Jr.has(y)))){s.flags|=65536,e&=-e,s.lanes|=e;var _=Vx(s,a,e);h0(s,_);break e}}s=s.return}while(s!==null)}l_(t)}catch(M){e=M,tn===t&&t!==null&&(tn=t=t.return);continue}break}while(!0)}function o_(){var n=lu.current;return lu.current=au,n===null?au:n}function zp(){(an===0||an===3||an===2)&&(an=4),pn===null||!(Rs&268435455)&&!(Nu&268435455)||kr(pn,yn)}function hu(n,e){var t=yt;yt|=2;var i=o_();(pn!==n||yn!==e)&&(ur=null,Ss(n,e));do try{NS();break}catch(r){s_(n,r)}while(!0);if(_p(),yt=t,lu.current=i,tn!==null)throw Error(Te(261));return pn=null,yn=0,an}function NS(){for(;tn!==null;)a_(tn)}function DS(){for(;tn!==null&&!sM();)a_(tn)}function a_(n){var e=u_(n.alternate,n,ii);n.memoizedProps=n.pendingProps,e===null?l_(n):tn=e,Ip.current=null}function l_(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=bS(t,e),t!==null){t.flags&=32767,tn=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{an=6,tn=null;return}}else if(t=AS(t,e,ii),t!==null){tn=t;return}if(e=e.sibling,e!==null){tn=e;return}tn=e=n}while(e!==null);an===0&&(an=5)}function gs(n,e,t){var i=bt,r=Si.transition;try{Si.transition=null,bt=1,US(n,e,t,i)}finally{Si.transition=r,bt=i}return null}function US(n,e,t,i){do Mo();while(Vr!==null);if(yt&6)throw Error(Te(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(Te(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(mM(n,s),n===pn&&(tn=pn=null,yn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||kl||(kl=!0,h_(Yc,function(){return Mo(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=Si.transition,Si.transition=null;var o=bt;bt=1;var a=yt;yt|=4,Ip.current=null,CS(n,t),n_(t,n),tS(Nf),$c=!!If,Nf=If=null,n.current=t,PS(t),oM(),yt=a,bt=o,Si.transition=s}else n.current=t;if(kl&&(kl=!1,Vr=n,uu=r),s=n.pendingLanes,s===0&&(Jr=null),cM(t.stateNode),ei(n,Qt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(cu)throw cu=!1,n=jf,jf=null,n;return uu&1&&n.tag!==0&&Mo(),s=n.pendingLanes,s&1?n===ed?La++:(La=0,ed=n):La=0,ss(),null}function Mo(){if(Vr!==null){var n=Gv(uu),e=Si.transition,t=bt;try{if(Si.transition=null,bt=16>n?16:n,Vr===null)var i=!1;else{if(n=Vr,Vr=null,uu=0,yt&6)throw Error(Te(331));var r=yt;for(yt|=4,We=n.current;We!==null;){var s=We,o=s.child;if(We.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(We=c;We!==null;){var u=We;switch(u.tag){case 0:case 11:case 15:Ca(8,u,s)}var f=u.child;if(f!==null)f.return=u,We=f;else for(;We!==null;){u=We;var h=u.sibling,p=u.return;if(jx(u),u===c){We=null;break}if(h!==null){h.return=p,We=h;break}We=p}}}var m=s.alternate;if(m!==null){var S=m.child;if(S!==null){m.child=null;do{var v=S.sibling;S.sibling=null,S=v}while(S!==null)}}We=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,We=o;else e:for(;We!==null;){if(s=We,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Ca(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,We=d;break e}We=s.return}}var g=n.current;for(We=g;We!==null;){o=We;var y=o.child;if(o.subtreeFlags&2064&&y!==null)y.return=o,We=y;else e:for(o=g;We!==null;){if(a=We,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Iu(9,a)}}catch(M){Zt(a,a.return,M)}if(a===o){We=null;break e}var _=a.sibling;if(_!==null){_.return=a.return,We=_;break e}We=a.return}}if(yt=r,ss(),Ji&&typeof Ji.onPostCommitFiberRoot=="function")try{Ji.onPostCommitFiberRoot(Eu,n)}catch{}i=!0}return i}finally{bt=t,Si.transition=e}}return!1}function I0(n,e,t){e=Co(t,e),e=Gx(n,e,1),n=Zr(n,e,1),e=Hn(),n!==null&&(dl(n,1,e),ei(n,e))}function Zt(n,e,t){if(n.tag===3)I0(n,n,t);else for(;e!==null;){if(e.tag===3){I0(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Jr===null||!Jr.has(i))){n=Co(t,n),n=Vx(e,n,1),e=Zr(e,n,1),n=Hn(),e!==null&&(dl(e,1,n),ei(e,n));break}}e=e.return}}function FS(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=Hn(),n.pingedLanes|=n.suspendedLanes&t,pn===n&&(yn&t)===t&&(an===4||an===3&&(yn&130023424)===yn&&500>Qt()-Dp?Ss(n,0):Np|=t),ei(n,e)}function c_(n,e){e===0&&(n.mode&1?(e=Cl,Cl<<=1,!(Cl&130023424)&&(Cl=4194304)):e=1);var t=Hn();n=Mr(n,e),n!==null&&(dl(n,e,t),ei(n,t))}function zS(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),c_(n,t)}function OS(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(Te(314))}i!==null&&i.delete(e),c_(n,t)}var u_;u_=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Qn.current)Zn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return Zn=!1,TS(n,e,t);Zn=!!(n.flags&131072)}else Zn=!1,Ht&&e.flags&1048576&&px(e,tu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Pc(n,e),n=e.pendingProps;var r=To(e,Nn.current);yo(e,t),r=bp(null,e,i,n,r,t);var s=Rp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,jn(i)?(s=!0,jc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Sp(e),r.updater=Lu,e.stateNode=r,r._reactInternals=e,Gf(e,i,n,t),e=Xf(null,e,i,!0,s,t)):(e.tag=0,Ht&&s&&mp(e),kn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(Pc(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=BS(i),n=Ii(i,n),r){case 0:e=Wf(null,e,i,n,t);break e;case 1:e=S0(null,e,i,n,t);break e;case 11:e=y0(null,e,i,n,t);break e;case 14:e=M0(null,e,i,Ii(i.type,n),t);break e}throw Error(Te(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ii(i,r),Wf(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ii(i,r),S0(n,e,i,r,t);case 3:e:{if(qx(e),n===null)throw Error(Te(387));i=e.pendingProps,s=e.memoizedState,r=s.element,yx(n,e),ru(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Co(Error(Te(423)),e),e=w0(n,e,i,t,r);break e}else if(i!==r){r=Co(Error(Te(424)),e),e=w0(n,e,i,t,r);break e}else for(ai=Kr(e.stateNode.containerInfo.firstChild),li=e,Ht=!0,Di=null,t=xx(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Ao(),i===r){e=Sr(n,e,t);break e}kn(n,e,i,t)}e=e.child}return e;case 5:return Mx(e),n===null&&kf(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,Df(i,r)?o=null:s!==null&&Df(i,s)&&(e.flags|=32),Yx(n,e),kn(n,e,o,t),e.child;case 6:return n===null&&kf(e),null;case 13:return $x(n,e,t);case 4:return wp(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=bo(e,null,i,t):kn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ii(i,r),y0(n,e,i,r,t);case 7:return kn(n,e,e.pendingProps,t),e.child;case 8:return kn(n,e,e.pendingProps.children,t),e.child;case 12:return kn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Ft(nu,i._currentValue),i._currentValue=o,s!==null)if(Hi(s.value,o)){if(s.children===r.children&&!Qn.current){e=Sr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=mr(-1,t&-t),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),Bf(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(Te(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),Bf(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}kn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,yo(e,t),r=wi(r),i=i(r),e.flags|=1,kn(n,e,i,t),e.child;case 14:return i=e.type,r=Ii(i,e.pendingProps),r=Ii(i.type,r),M0(n,e,i,r,t);case 15:return Wx(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ii(i,r),Pc(n,e),e.tag=1,jn(i)?(n=!0,jc(e)):n=!1,yo(e,t),Hx(e,i,r),Gf(e,i,r,t),Xf(null,e,i,!0,n,t);case 19:return Kx(n,e,t);case 22:return Xx(n,e,t)}throw Error(Te(156,e.tag))};function h_(n,e){return Ov(n,e)}function kS(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Mi(n,e,t,i){return new kS(n,e,t,i)}function Op(n){return n=n.prototype,!(!n||!n.isReactComponent)}function BS(n){if(typeof n=="function")return Op(n)?1:0;if(n!=null){if(n=n.$$typeof,n===ip)return 11;if(n===rp)return 14}return 2}function jr(n,e){var t=n.alternate;return t===null?(t=Mi(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function Nc(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")Op(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case no:return ws(t.children,r,s,e);case np:o=8,r|=8;break;case ff:return n=Mi(12,t,e,r|2),n.elementType=ff,n.lanes=s,n;case df:return n=Mi(13,t,e,r),n.elementType=df,n.lanes=s,n;case pf:return n=Mi(19,t,e,r),n.elementType=pf,n.lanes=s,n;case Mv:return Du(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case _v:o=10;break e;case yv:o=9;break e;case ip:o=11;break e;case rp:o=14;break e;case Ur:o=16,i=null;break e}throw Error(Te(130,n==null?n:typeof n,""))}return e=Mi(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function ws(n,e,t,i){return n=Mi(7,n,i,e),n.lanes=t,n}function Du(n,e,t,i){return n=Mi(22,n,i,e),n.elementType=Mv,n.lanes=t,n.stateNode={isHidden:!1},n}function gh(n,e,t){return n=Mi(6,n,null,e),n.lanes=t,n}function vh(n,e,t){return e=Mi(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function HS(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ju(0),this.expirationTimes=Ju(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ju(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function kp(n,e,t,i,r,s,o,a,l){return n=new HS(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Mi(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Sp(s),n}function GS(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:to,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function f_(n){if(!n)return ts;n=n._reactInternals;e:{if(Fs(n)!==n||n.tag!==1)throw Error(Te(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(jn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Te(171))}if(n.tag===1){var t=n.type;if(jn(t))return fx(n,t,e)}return e}function d_(n,e,t,i,r,s,o,a,l){return n=kp(t,i,!0,n,r,s,o,a,l),n.context=f_(null),t=n.current,i=Hn(),r=Qr(t),s=mr(i,r),s.callback=e??null,Zr(t,s,r),n.current.lanes=r,dl(n,r,i),ei(n,i),n}function Uu(n,e,t,i){var r=e.current,s=Hn(),o=Qr(r);return t=f_(t),e.context===null?e.context=t:e.pendingContext=t,e=mr(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Zr(r,e,o),n!==null&&(Bi(n,r,o,s),bc(n,r,o)),o}function fu(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function N0(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function Bp(n,e){N0(n,e),(n=n.alternate)&&N0(n,e)}function VS(){return null}var p_=typeof reportError=="function"?reportError:function(n){console.error(n)};function Hp(n){this._internalRoot=n}Fu.prototype.render=Hp.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(Te(409));Uu(n,e,null,null)};Fu.prototype.unmount=Hp.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;Cs(function(){Uu(null,n,null,null)}),e[yr]=null}};function Fu(n){this._internalRoot=n}Fu.prototype.unstable_scheduleHydration=function(n){if(n){var e=Xv();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Or.length&&e!==0&&e<Or[t].priority;t++);Or.splice(t,0,n),t===0&&qv(n)}};function Gp(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function zu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function D0(){}function WS(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=fu(o);s.call(c)}}var o=d_(e,i,n,0,null,!1,!1,"",D0);return n._reactRootContainer=o,n[yr]=o.current,Wa(n.nodeType===8?n.parentNode:n),Cs(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=fu(l);a.call(c)}}var l=kp(n,0,!1,null,null,!1,!1,"",D0);return n._reactRootContainer=l,n[yr]=l.current,Wa(n.nodeType===8?n.parentNode:n),Cs(function(){Uu(e,l,t,i)}),l}function Ou(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=fu(o);a.call(l)}}Uu(e,o,n,r)}else o=WS(t,e,n,r,i);return fu(o)}Vv=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=ma(e.pendingLanes);t!==0&&(ap(e,t|1),ei(e,Qt()),!(yt&6)&&(Po=Qt()+500,ss()))}break;case 13:Cs(function(){var i=Mr(n,1);if(i!==null){var r=Hn();Bi(i,n,1,r)}}),Bp(n,1)}};lp=function(n){if(n.tag===13){var e=Mr(n,134217728);if(e!==null){var t=Hn();Bi(e,n,134217728,t)}Bp(n,134217728)}};Wv=function(n){if(n.tag===13){var e=Qr(n),t=Mr(n,e);if(t!==null){var i=Hn();Bi(t,n,e,i)}Bp(n,e)}};Xv=function(){return bt};Yv=function(n,e){var t=bt;try{return bt=n,e()}finally{bt=t}};Ef=function(n,e,t){switch(e){case"input":if(vf(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=Ru(i);if(!r)throw Error(Te(90));wv(i),vf(i,r)}}}break;case"textarea":Tv(n,t);break;case"select":e=t.value,e!=null&&go(n,!!t.multiple,e,!1)}};Iv=Up;Nv=Cs;var XS={usingClientEntryPoint:!1,Events:[ml,oo,Ru,Pv,Lv,Up]},ta={findFiberByHostInstance:_s,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},YS={bundleType:ta.bundleType,version:ta.version,rendererPackageName:ta.rendererPackageName,rendererConfig:ta.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Er.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Fv(n),n===null?null:n.stateNode},findFiberByHostInstance:ta.findFiberByHostInstance||VS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Bl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Bl.isDisabled&&Bl.supportsFiber)try{Eu=Bl.inject(YS),Ji=Bl}catch{}}di.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=XS;di.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Gp(e))throw Error(Te(200));return GS(n,e,null,t)};di.createRoot=function(n,e){if(!Gp(n))throw Error(Te(299));var t=!1,i="",r=p_;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=kp(n,1,!1,null,null,t,!1,i,r),n[yr]=e.current,Wa(n.nodeType===8?n.parentNode:n),new Hp(e)};di.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(Te(188)):(n=Object.keys(n).join(","),Error(Te(268,n)));return n=Fv(e),n=n===null?null:n.stateNode,n};di.flushSync=function(n){return Cs(n)};di.hydrate=function(n,e,t){if(!zu(e))throw Error(Te(200));return Ou(null,n,e,!0,t)};di.hydrateRoot=function(n,e,t){if(!Gp(n))throw Error(Te(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=p_;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=d_(e,null,n,1,t??null,r,!1,s,o),n[yr]=e.current,Wa(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new Fu(e)};di.render=function(n,e,t){if(!zu(e))throw Error(Te(200));return Ou(null,n,e,!1,t)};di.unmountComponentAtNode=function(n){if(!zu(n))throw Error(Te(40));return n._reactRootContainer?(Cs(function(){Ou(null,null,n,!1,function(){n._reactRootContainer=null,n[yr]=null})}),!0):!1};di.unstable_batchedUpdates=Up;di.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!zu(t))throw Error(Te(200));if(n==null||n._reactInternals===void 0)throw Error(Te(38));return Ou(n,e,t,!1,i)};di.version="18.3.1-next-f1338f8080-20240426";function m_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(m_)}catch(n){console.error(n)}}m_(),mv.exports=di;var qS=mv.exports,g_,U0=qS;g_=U0.createRoot,U0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Vp="187",$S=0,F0=1,KS=2,Dc=1,v_=2,va=3,Ps=0,Gn=1,dn=2,Es=0,Ia=1,Ti=2,z0=3,O0=4,ZS=5,eo=100,JS=101,QS=102,jS=103,e1=104,t1=200,n1=201,i1=202,r1=203,x_=204,__=205,s1=206,o1=207,a1=208,l1=209,c1=210,u1=211,h1=212,f1=213,d1=214,id=0,rd=1,sd=2,ja=3,od=4,ad=5,ld=6,cd=7,ku=0,p1=1,m1=2,gr=0,Wp=1,Xp=2,Yp=3,Bu=4,qp=5,$p=6,Kp=7,y_=300,Lo=301,el=302,xh=303,_h=304,tl=1e3,pr=1001,ud=1002,_n=1003,g1=1004,Hl=1005,Jn=1006,yh=1007,Wr=1008,oi=1009,M_=1010,S_=1011,nl=1012,Zp=1013,ji=1014,zi=1015,Vn=1016,Jp=1017,Qp=1018,Io=1020,w_=35902,E_=35899,T_=1021,A_=1022,Zi=1023,ns=1026,Xr=1027,jp=1028,em=1029,Ls=1030,tm=1031,nm=1033,Uc=33776,Fc=33777,zc=33778,Oc=33779,hd=35840,fd=35841,dd=35842,pd=35843,md=36196,gd=37492,vd=37496,xd=37488,_d=37489,du=37490,yd=37491,Md=37808,Sd=37809,wd=37810,Ed=37811,Td=37812,Ad=37813,bd=37814,Rd=37815,Cd=37816,Pd=37817,Ld=37818,Id=37819,Nd=37820,Dd=37821,Ud=36492,Fd=36494,zd=36495,Od=36283,kd=36284,pu=36285,Bd=36286,v1=3200,x1=3201,No=0,_1=1,Br="",ri="srgb",mu="srgb-linear",gu="linear",At="srgb",Mh=7680,y1=519,M1=512,S1=513,w1=514,b_=515,E1=516,T1=517,R_=518,C_=519,A1=35044,kc=35048,k0="300 es",Oi=2e3,il=2001;function b1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function vu(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function R1(){const n=vu("canvas");return n.style.display="block",n}const B0={};function H0(...n){const e="THREE."+n.shift();console.log(e,...n)}function P_(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function nt(...n){n=P_(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function St(...n){n=P_(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Bc(...n){const e=n.join(" ");e in B0||(B0[e]=!0,nt(...n))}function C1(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const P1={[id]:id,[sd]:ld,[od]:od,[ja]:ad,[rd]:rd,[ld]:sd,[cd]:cd,[ad]:ja};class zs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sh=Math.PI/180,xu=180/Math.PI;function Wo(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]).toLowerCase()}function ht(n,e,t){return Math.max(e,Math.min(t,n))}function L1(n,e){return(n%e+e)%e}function wh(n,e,t){return(1-t)*n+t*e}function I1(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function im(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function N1(n,e){if(e.constructor===Float32Array)return n;const t=im(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function D1(n,e){if(e.constructor===Float32Array)return n;const t=im(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const Mm=class Mm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Mm.prototype.isVector2=!0;let me=Mm;class Tr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3],h=s[o+0],p=s[o+1],m=s[o+2],S=s[o+3];if(f!==S||l!==h||c!==p||u!==m){let v=l*h+c*p+u*m+f*S;v<0&&(h=-h,p=-p,m=-m,S=-S,v=-v);let d=1-a;if(v<.9995){const g=Math.acos(v),y=Math.sin(g);d=Math.sin(d*g)/y,a=Math.sin(a*g)/y,l=l*d+h*a,c=c*d+p*a,u=u*d+m*a,f=f*d+S*a}else{l=l*d+h*a,c=c*d+p*a,u=u*d+m*a,f=f*d+S*a;const g=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=g,c*=g,u*=g,f*=g}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[o],h=s[o+1],p=s[o+2],m=s[o+3];return e[t]=a*m+u*f+l*p-c*h,e[t+1]=l*m+u*h+c*f-a*p,e[t+2]=c*m+u*p+a*h-l*f,e[t+3]=u*m-a*f-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),f=a(s/2),h=l(i/2),p=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=h*u*f+c*p*m,this._y=c*p*f-h*u*m,this._z=c*u*m+h*p*f,this._w=c*u*f-h*p*m;break;case"YXZ":this._x=h*u*f+c*p*m,this._y=c*p*f-h*u*m,this._z=c*u*m-h*p*f,this._w=c*u*f+h*p*m;break;case"ZXY":this._x=h*u*f-c*p*m,this._y=c*p*f+h*u*m,this._z=c*u*m+h*p*f,this._w=c*u*f-h*p*m;break;case"ZYX":this._x=h*u*f-c*p*m,this._y=c*p*f+h*u*m,this._z=c*u*m-h*p*f,this._w=c*u*f+h*p*m;break;case"YZX":this._x=h*u*f+c*p*m,this._y=c*p*f+h*u*m,this._z=c*u*m-h*p*f,this._w=c*u*f-h*p*m;break;case"XZY":this._x=h*u*f-c*p*m,this._y=c*p*f-h*u*m,this._z=c*u*m+h*p*f,this._w=c*u*f+h*p*m;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=i+a+f;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>f){const p=2*Math.sqrt(1+i-a-f);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>f){const p=2*Math.sqrt(1+a-i-f);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+f-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Sm=class Sm{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(G0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(G0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*u,this.y=i+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Eh.copy(this).projectOnVector(e),this.sub(Eh)}reflect(e){return this.sub(Eh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Sm.prototype.isVector3=!0;let k=Sm;const Eh=new k,G0=new Tr,wm=class wm{constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],p=i[5],m=i[8],S=r[0],v=r[3],d=r[6],g=r[1],y=r[4],_=r[7],M=r[2],E=r[5],x=r[8];return s[0]=o*S+a*g+l*M,s[3]=o*v+a*y+l*E,s[6]=o*d+a*_+l*x,s[1]=c*S+u*g+f*M,s[4]=c*v+u*y+f*E,s[7]=c*d+u*_+f*x,s[2]=h*S+p*g+m*M,s[5]=h*v+p*y+m*E,s[8]=h*d+p*_+m*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*s,p=c*s-o*l,m=t*f+i*h+r*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/m;return e[0]=f*S,e[1]=(r*c-u*i)*S,e[2]=(a*i-r*o)*S,e[3]=h*S,e[4]=(u*t-r*l)*S,e[5]=(r*s-a*t)*S,e[6]=p*S,e[7]=(i*l-c*t)*S,e[8]=(o*t-i*s)*S,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Bc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Th.makeScale(e,t)),this}rotate(e){return Bc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Th.makeRotation(-e)),this}translate(e,t){return Bc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Th.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};wm.prototype.isMatrix3=!0;let rt=wm;const Th=new rt,V0=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),W0=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function U1(){const n={enabled:!0,workingColorSpace:mu,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===At&&(r.r=vr(r.r),r.g=vr(r.g),r.b=vr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===At&&(r.r=So(r.r),r.g=So(r.g),r.b=So(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Br?gu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[mu]:{primaries:e,whitePoint:i,transfer:gu,toXYZ:V0,fromXYZ:W0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ri},outputColorSpaceConfig:{drawingBufferColorSpace:ri}},[ri]:{primaries:e,whitePoint:i,transfer:At,toXYZ:V0,fromXYZ:W0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ri}}}),n}const gt=U1();function vr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function So(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Bs;class F1{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Bs===void 0&&(Bs=vu("canvas")),Bs.width=e.width,Bs.height=e.height;const r=Bs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Bs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=vu("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=vr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(vr(t[i]/255)*255):t[i]=vr(t[i]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let z1=0;class rm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:z1++}),this.uuid=Wo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ah(r[o].image)):s.push(Ah(r[o]))}else s=Ah(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Ah(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?F1.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}let O1=0;const bh=new k;class Mn extends zs{constructor(e=Mn.DEFAULT_IMAGE,t=Mn.DEFAULT_MAPPING,i=pr,r=pr,s=Jn,o=Wr,a=Zi,l=oi,c=Mn.DEFAULT_ANISOTROPY,u=Br){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:O1++}),this.uuid=Wo(),this.name="",this.source=new rm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bh).x}get height(){return this.source.getSize(bh).y}get depth(){return this.source.getSize(bh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==y_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case tl:e.x=e.x-Math.floor(e.x);break;case pr:e.x=e.x<0?0:1;break;case ud:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case tl:e.y=e.y-Math.floor(e.y);break;case pr:e.y=e.y<0?0:1;break;case ud:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=y_;Mn.DEFAULT_ANISOTROPY=1;const Em=class Em{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],p=l[5],m=l[9],S=l[2],v=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-S)<.01&&Math.abs(m-v)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+S)<.1&&Math.abs(m+v)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,_=(p+1)/2,M=(d+1)/2,E=(u+h)/4,x=(f+S)/4,w=(m+v)/4;return y>_&&y>M?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=E/i,s=x/i):_>M?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=E/r,s=w/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=x/s,r=w/s),this.set(i,r,s,t),this}let g=Math.sqrt((v-m)*(v-m)+(f-S)*(f-S)+(h-u)*(h-u));return Math.abs(g)<.001&&(g=1),this.x=(v-m)/g,this.y=(f-S)/g,this.z=(h-u)/g,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ht(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Em.prototype.isVector4=!0;let Xt=Em;class k1 extends zs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Mn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Jn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new rm(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wn extends k1{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class L_ extends Mn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=_n,this.minFilter=_n,this.wrapR=pr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class B1 extends Mn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=_n,this.minFilter=_n,this.wrapR=pr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Su=class Su{constructor(e,t,i,r,s,o,a,l,c,u,f,h,p,m,S,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,f,h,p,m,S,v)}set(e,t,i,r,s,o,a,l,c,u,f,h,p,m,S,v){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=m,d[11]=S,d[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Su().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Hs.setFromMatrixColumn(e,0).length(),s=1/Hs.setFromMatrixColumn(e,1).length(),o=1/Hs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const h=o*u,p=o*f,m=a*u,S=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=p+m*c,t[5]=h-S*c,t[9]=-a*l,t[2]=S-h*c,t[6]=m+p*c,t[10]=o*l}else if(e.order==="YXZ"){const h=l*u,p=l*f,m=c*u,S=c*f;t[0]=h+S*a,t[4]=m*a-p,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=p*a-m,t[6]=S+h*a,t[10]=o*l}else if(e.order==="ZXY"){const h=l*u,p=l*f,m=c*u,S=c*f;t[0]=h-S*a,t[4]=-o*f,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*u,t[9]=S-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const h=o*u,p=o*f,m=a*u,S=a*f;t[0]=l*u,t[4]=m*c-p,t[8]=h*c+S,t[1]=l*f,t[5]=S*c+h,t[9]=p*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const h=o*l,p=o*c,m=a*l,S=a*c;t[0]=l*u,t[4]=S-h*f,t[8]=m*f+p,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*f+m,t[10]=h-S*f}else if(e.order==="XZY"){const h=o*l,p=o*c,m=a*l,S=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+S,t[5]=o*u,t[9]=p*f-m,t[2]=m*f-p,t[6]=a*u,t[10]=S*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(H1,e,G1)}lookAt(e,t,i){const r=this.elements;return ti.subVectors(e,t),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),Cr.crossVectors(i,ti),Cr.lengthSq()===0&&(Math.abs(i.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),Cr.crossVectors(i,ti)),Cr.normalize(),Gl.crossVectors(ti,Cr),r[0]=Cr.x,r[4]=Gl.x,r[8]=ti.x,r[1]=Cr.y,r[5]=Gl.y,r[9]=ti.y,r[2]=Cr.z,r[6]=Gl.z,r[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],p=i[13],m=i[2],S=i[6],v=i[10],d=i[14],g=i[3],y=i[7],_=i[11],M=i[15],E=r[0],x=r[4],w=r[8],D=r[12],R=r[1],N=r[5],U=r[9],W=r[13],L=r[2],P=r[6],z=r[10],b=r[14],I=r[3],F=r[7],G=r[11],Z=r[15];return s[0]=o*E+a*R+l*L+c*I,s[4]=o*x+a*N+l*P+c*F,s[8]=o*w+a*U+l*z+c*G,s[12]=o*D+a*W+l*b+c*Z,s[1]=u*E+f*R+h*L+p*I,s[5]=u*x+f*N+h*P+p*F,s[9]=u*w+f*U+h*z+p*G,s[13]=u*D+f*W+h*b+p*Z,s[2]=m*E+S*R+v*L+d*I,s[6]=m*x+S*N+v*P+d*F,s[10]=m*w+S*U+v*z+d*G,s[14]=m*D+S*W+v*b+d*Z,s[3]=g*E+y*R+_*L+M*I,s[7]=g*x+y*N+_*P+M*F,s[11]=g*w+y*U+_*z+M*G,s[15]=g*D+y*W+_*b+M*Z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],p=e[14],m=e[3],S=e[7],v=e[11],d=e[15],g=l*p-c*h,y=a*p-c*f,_=a*h-l*f,M=o*p-c*u,E=o*h-l*u,x=o*f-a*u;return t*(S*g-v*y+d*_)-i*(m*g-v*M+d*E)+r*(m*y-S*M+d*x)-s*(m*_-S*E+v*x)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],p=e[11],m=e[12],S=e[13],v=e[14],d=e[15],g=t*a-i*o,y=t*l-r*o,_=t*c-s*o,M=i*l-r*a,E=i*c-s*a,x=r*c-s*l,w=u*S-f*m,D=u*v-h*m,R=u*d-p*m,N=f*v-h*S,U=f*d-p*S,W=h*d-p*v,L=g*W-y*U+_*N+M*R-E*D+x*w;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/L;return e[0]=(a*W-l*U+c*N)*P,e[1]=(r*U-i*W-s*N)*P,e[2]=(S*x-v*E+d*M)*P,e[3]=(h*E-f*x-p*M)*P,e[4]=(l*R-o*W-c*D)*P,e[5]=(t*W-r*R+s*D)*P,e[6]=(v*_-m*x-d*y)*P,e[7]=(u*x-h*_+p*y)*P,e[8]=(o*U-a*R+c*w)*P,e[9]=(i*R-t*U-s*w)*P,e[10]=(m*E-S*_+d*g)*P,e[11]=(f*_-u*E-p*g)*P,e[12]=(a*D-o*N-l*w)*P,e[13]=(t*N-i*D+r*w)*P,e[14]=(S*y-m*M-v*g)*P,e[15]=(u*M-f*y+h*g)*P,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,h=s*c,p=s*u,m=s*f,S=o*u,v=o*f,d=a*f,g=l*c,y=l*u,_=l*f,M=i.x,E=i.y,x=i.z;return r[0]=(1-(S+d))*M,r[1]=(p+_)*M,r[2]=(m-y)*M,r[3]=0,r[4]=(p-_)*E,r[5]=(1-(h+d))*E,r[6]=(v+g)*E,r[7]=0,r[8]=(m+y)*x,r[9]=(v-g)*x,r[10]=(1-(h+S))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Hs.set(r[0],r[1],r[2]).length();const a=Hs.set(r[4],r[5],r[6]).length(),l=Hs.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Ci.copy(this);const c=1/o,u=1/a,f=1/l;return Ci.elements[0]*=c,Ci.elements[1]*=c,Ci.elements[2]*=c,Ci.elements[4]*=u,Ci.elements[5]*=u,Ci.elements[6]*=u,Ci.elements[8]*=f,Ci.elements[9]*=f,Ci.elements[10]*=f,t.setFromRotationMatrix(Ci),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Oi,l=!1){const c=this.elements,u=2*s/(t-e),f=2*s/(i-r),h=(t+e)/(t-e),p=(i+r)/(i-r);let m,S;if(l)m=s/(o-s),S=o*s/(o-s);else if(a===Oi)m=-(o+s)/(o-s),S=-2*o*s/(o-s);else if(a===il)m=-o/(o-s),S=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Oi,l=!1){const c=this.elements,u=2/(t-e),f=2/(i-r),h=-(t+e)/(t-e),p=-(i+r)/(i-r);let m,S;if(l)m=1/(o-s),S=o/(o-s);else if(a===Oi)m=-2/(o-s),S=-(o+s)/(o-s);else if(a===il)m=-1/(o-s),S=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Su.prototype.isMatrix4=!0;let wt=Su;const Hs=new k,Ci=new wt,H1=new k(0,0,0),G1=new k(1,1,1),Cr=new k,Gl=new k,ti=new k,X0=new wt,Y0=new Tr;class hi{constructor(e=0,t=0,i=0,r=hi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ht(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return X0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(X0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Y0.setFromEuler(this),this.setFromQuaternion(Y0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hi.DEFAULT_ORDER="XYZ";class I_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let V1=0;const q0=new k,Gs=new Tr,ir=new wt,Vl=new k,na=new k,W1=new k,X1=new Tr,$0=new k(1,0,0),K0=new k(0,1,0),Z0=new k(0,0,1),J0={type:"added"},Y1={type:"removed"},Vs={type:"childadded",child:null},Rh={type:"childremoved",child:null};class nn extends zs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:V1++}),this.uuid=Wo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=nn.DEFAULT_UP.clone();const e=new k,t=new hi,i=new Tr,r=new k(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new wt},normalMatrix:{value:new rt}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=nn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new I_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.premultiply(Gs),this}rotateX(e){return this.rotateOnAxis($0,e)}rotateY(e){return this.rotateOnAxis(K0,e)}rotateZ(e){return this.rotateOnAxis(Z0,e)}translateOnAxis(e,t){return q0.copy(e).applyQuaternion(this.quaternion),this.position.add(q0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($0,e)}translateY(e){return this.translateOnAxis(K0,e)}translateZ(e){return this.translateOnAxis(Z0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ir.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Vl.copy(e):Vl.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ir.lookAt(na,Vl,this.up):ir.lookAt(Vl,na,this.up),this.quaternion.setFromRotationMatrix(ir),r&&(ir.extractRotation(r.matrixWorld),Gs.setFromRotationMatrix(ir),this.quaternion.premultiply(Gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(St("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(J0),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null):St("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Y1),Rh.child=e,this.dispatchEvent(Rh),Rh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ir.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ir.multiply(e.parent.matrixWorld)),e.applyMatrix4(ir),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(J0),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,e,W1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,X1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}nn.DEFAULT_UP=new k(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Bt extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const q1={type:"move"};class Ch{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const S of e.hand.values()){const v=t.getJointPose(S,i),d=this._getHandJoint(c,S);v!==null&&(d.matrix.fromArray(v.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=v.radius),d.visible=v!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,m=.005;c.inputState.pinching&&h>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(q1)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Bt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const N_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pr={h:0,s:0,l:0},Wl={h:0,s:0,l:0};function Ph(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ge{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ri){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=gt.workingColorSpace){return this.r=e,this.g=t,this.b=i,gt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=gt.workingColorSpace){if(e=L1(e,1),t=ht(t,0,1),i=ht(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Ph(o,s,e+1/3),this.g=Ph(o,s,e),this.b=Ph(o,s,e-1/3)}return gt.colorSpaceToWorking(this,r),this}setStyle(e,t=ri){function i(s){s!==void 0&&parseFloat(s)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ri){const i=N_[e.toLowerCase()];return i!==void 0?this.setHex(i,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}copyLinearToSRGB(e){return this.r=So(e.r),this.g=So(e.g),this.b=So(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ri){return gt.workingToColorSpace(Pn.copy(this),e),Math.round(ht(Pn.r*255,0,255))*65536+Math.round(ht(Pn.g*255,0,255))*256+Math.round(ht(Pn.b*255,0,255))}getHexString(e=ri){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(Pn.copy(this),t);const i=Pn.r,r=Pn.g,s=Pn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=ri){gt.workingToColorSpace(Pn.copy(this),e);const t=Pn.r,i=Pn.g,r=Pn.b;return e!==ri?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Pr),this.setHSL(Pr.h+e,Pr.s+t,Pr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Pr),e.getHSL(Wl);const i=wh(Pr.h,Wl.h,t),r=wh(Pr.s,Wl.s,t),s=wh(Pr.l,Wl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pn=new Ge;Ge.NAMES=N_;class sm{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ge(e),this.density=t}clone(){return new sm(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class om extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Pi=new k,rr=new k,Lh=new k,sr=new k,Ws=new k,Xs=new k,Q0=new k,Ih=new k,Nh=new k,Dh=new k,Uh=new Xt,Fh=new Xt,zh=new Xt;class Ui{constructor(e=new k,t=new k,i=new k){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Pi.subVectors(e,t),r.cross(Pi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Pi.subVectors(r,t),rr.subVectors(i,t),Lh.subVectors(e,t);const o=Pi.dot(Pi),a=Pi.dot(rr),l=Pi.dot(Lh),c=rr.dot(rr),u=rr.dot(Lh),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const h=1/f,p=(c*l-a*u)*h,m=(o*u-a*l)*h;return s.set(1-p-m,m,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,sr)===null?!1:sr.x>=0&&sr.y>=0&&sr.x+sr.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,sr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,sr.x),l.addScaledVector(o,sr.y),l.addScaledVector(a,sr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Uh.setScalar(0),Fh.setScalar(0),zh.setScalar(0),Uh.fromBufferAttribute(e,t),Fh.fromBufferAttribute(e,i),zh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Uh,s.x),o.addScaledVector(Fh,s.y),o.addScaledVector(zh,s.z),o}static isFrontFacing(e,t,i,r){return Pi.subVectors(i,t),rr.subVectors(e,t),Pi.cross(rr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pi.subVectors(this.c,this.b),rr.subVectors(this.a,this.b),Pi.cross(rr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ui.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ui.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Ui.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Ui.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ui.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Ws.subVectors(r,i),Xs.subVectors(s,i),Ih.subVectors(e,i);const l=Ws.dot(Ih),c=Xs.dot(Ih);if(l<=0&&c<=0)return t.copy(i);Nh.subVectors(e,r);const u=Ws.dot(Nh),f=Xs.dot(Nh);if(u>=0&&f<=u)return t.copy(r);const h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(Ws,o);Dh.subVectors(e,s);const p=Ws.dot(Dh),m=Xs.dot(Dh);if(m>=0&&p<=m)return t.copy(s);const S=p*c-l*m;if(S<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(Xs,a);const v=u*m-p*f;if(v<=0&&f-u>=0&&p-m>=0)return Q0.subVectors(s,r),a=(f-u)/(f-u+(p-m)),t.copy(r).addScaledVector(Q0,a);const d=1/(v+S+h);return o=S*d,a=h*d,t.copy(i).addScaledVector(Ws,o).addScaledVector(Xs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class os{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Li):Li.fromBufferAttribute(s,o),Li.applyMatrix4(e.matrixWorld),this.expandByPoint(Li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xl.copy(i.boundingBox)),Xl.applyMatrix4(e.matrixWorld),this.union(Xl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Li),Li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ia),Yl.subVectors(this.max,ia),Ys.subVectors(e.a,ia),qs.subVectors(e.b,ia),$s.subVectors(e.c,ia),Lr.subVectors(qs,Ys),Ir.subVectors($s,qs),us.subVectors(Ys,$s);let t=[0,-Lr.z,Lr.y,0,-Ir.z,Ir.y,0,-us.z,us.y,Lr.z,0,-Lr.x,Ir.z,0,-Ir.x,us.z,0,-us.x,-Lr.y,Lr.x,0,-Ir.y,Ir.x,0,-us.y,us.x,0];return!Oh(t,Ys,qs,$s,Yl)||(t=[1,0,0,0,1,0,0,0,1],!Oh(t,Ys,qs,$s,Yl))?!1:(ql.crossVectors(Lr,Ir),t=[ql.x,ql.y,ql.z],Oh(t,Ys,qs,$s,Yl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(or[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),or[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),or[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),or[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),or[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),or[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),or[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),or[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(or),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const or=[new k,new k,new k,new k,new k,new k,new k,new k],Li=new k,Xl=new os,Ys=new k,qs=new k,$s=new k,Lr=new k,Ir=new k,us=new k,ia=new k,Yl=new k,ql=new k,hs=new k;function Oh(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){hs.fromArray(n,s);const a=r.x*Math.abs(hs.x)+r.y*Math.abs(hs.y)+r.z*Math.abs(hs.z),l=e.dot(hs),c=t.dot(hs),u=i.dot(hs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const en=new k,$l=new me;let $1=0;class Sn extends zs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=A1,this.updateRanges=[],this.gpuType=zi,this.version=0,this._normalizationScale=e!==void 0?im(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)$l.fromBufferAttribute(this,t),$l.applyMatrix3(e),this.setXY(t,$l.x,$l.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):N1(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):D1(e,this.array)}}class D_ extends Sn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class U_ extends Sn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class st extends Sn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const K1=new os,ra=new k,kh=new k;class Xo{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):K1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ra.subVectors(e,this.center);const t=ra.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ra,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ra.copy(e.center).add(kh)),this.expandByPoint(ra.copy(e.center).sub(kh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Z1=0;const gi=new wt,Bh=new nn,Ks=new k,ni=new os,sa=new os,hn=new k;class kt extends zs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Z1++}),this.uuid=Wo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(b1(e)?U_:D_)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new rt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return gi.makeRotationFromQuaternion(e),this.applyMatrix4(gi),this}rotateX(e){return gi.makeRotationX(e),this.applyMatrix4(gi),this}rotateY(e){return gi.makeRotationY(e),this.applyMatrix4(gi),this}rotateZ(e){return gi.makeRotationZ(e),this.applyMatrix4(gi),this}translate(e,t,i){return gi.makeTranslation(e,t,i),this.applyMatrix4(gi),this}scale(e,t,i){return gi.makeScale(e,t,i),this.applyMatrix4(gi),this}lookAt(e){return Bh.lookAt(e),Bh.updateMatrix(),this.applyMatrix4(Bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new st(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new os);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){St("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];ni.setFromBufferAttribute(s),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&St('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){St("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){const i=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];sa.setFromBufferAttribute(a),this.morphTargetsRelative?(hn.addVectors(ni.min,sa.min),ni.expandByPoint(hn),hn.addVectors(ni.max,sa.max),ni.expandByPoint(hn)):(ni.expandByPoint(sa.min),ni.expandByPoint(sa.max))}ni.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)hn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(hn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)hn.fromBufferAttribute(a,c),l&&(Ks.fromBufferAttribute(e,c),hn.add(Ks)),r=Math.max(r,i.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&St('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){St("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Sn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)a[D]=new k,l[D]=new k;const u=new k,f=new k,h=new k,p=new me,m=new me,S=new me,v=new k,d=new k;function g(D,R,N){c[D]=c[R]=c[N]=1,u.fromBufferAttribute(i,D),f.fromBufferAttribute(i,R),h.fromBufferAttribute(i,N),p.fromBufferAttribute(s,D),m.fromBufferAttribute(s,R),S.fromBufferAttribute(s,N),f.sub(u),h.sub(u),m.sub(p),S.sub(p);const U=1/(m.x*S.y-S.x*m.y);isFinite(U)&&(v.copy(f).multiplyScalar(S.y).addScaledVector(h,-m.y).multiplyScalar(U),d.copy(h).multiplyScalar(m.x).addScaledVector(f,-S.x).multiplyScalar(U),a[D].add(v),a[R].add(v),a[N].add(v),l[D].add(d),l[R].add(d),l[N].add(d))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let D=0,R=y.length;D<R;++D){const N=y[D],U=N.start,W=N.count;for(let L=U,P=U+W;L<P;L+=3)g(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const _=new k,M=new k,E=new k,x=new k;function w(D){E.fromBufferAttribute(r,D),x.copy(E);const R=a[D];_.copy(R),_.sub(E.multiplyScalar(E.dot(R))).normalize(),M.crossVectors(x,R);const U=M.dot(l[D])<0?-1:1;o.setXYZW(D,_.x,_.y,_.z,U)}for(let D=0,R=i.count;D<R;++D)c[D]&&w(D);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Sn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);const r=new k,s=new k,o=new k,a=new k,l=new k,c=new k,u=new k,f=new k;if(e)for(let h=0,p=e.count;h<p;h+=3){const m=e.getX(h+0),S=e.getX(h+1),v=e.getX(h+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,S),o.fromBufferAttribute(t,v),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,v),a.add(u),l.add(u),c.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u);let p=0,m=0;for(let S=0,v=l.length;S<v;S++){a.isInterleavedBufferAttribute?p=l[S]*a.data.stride+a.offset:p=l[S]*u;for(let d=0;d<u;d++)h[m++]=c[p++]}return new Sn(h,u,f)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new kt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){const h=c[u],p=e(h,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){const p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],f=s[c];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Hh=new k,J1=new k,Q1=new rt;class zr{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Hh.subVectors(i,t).cross(J1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(Hh),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Q1.getNormalMatrix(e),r=this.coplanarPoint(Hh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let j1=0;class Ar extends zs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:j1++}),this.uuid=Wo(),this.name="",this.type="Material",this.blending=Ia,this.side=Ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=x_,this.blendDst=__,this.blendEquation=eo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=ja,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=y1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mh,this.stencilZFail=Mh,this.stencilZPass=Mh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new zr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new me().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ar=new k,Gh=new k,Kl=new k,Zl=new k;class F_{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ar)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ar.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ar.copy(this.origin).addScaledVector(this.direction,t),ar.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Gh.copy(e).add(t).multiplyScalar(.5),Kl.copy(t).sub(e).normalize(),Zl.copy(this.origin).sub(Gh);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Kl),a=Zl.dot(this.direction),l=-Zl.dot(Kl),c=Zl.lengthSq(),u=Math.abs(1-o*o);let f,h,p,m;if(u>0)if(f=o*l-a,h=o*a-l,m=s*u,f>=0)if(h>=-m)if(h<=m){const S=1/u;f*=S,h*=S,p=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h<=-m?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+h*(h+2*l)+c):h<=m?(f=0,h=Math.min(Math.max(-s,-l),s),p=h*(h+2*l)+c):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+h*(h+2*l)+c);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Gh).addScaledVector(Kl,h),p}intersectSphere(e,t){if(e.radius<0)return null;ar.subVectors(e.center,this.origin);const i=ar.dot(this.direction),r=ar.dot(ar)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ar)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,h=e.y-o.y,p=e.z-o.z,m=t.x-o.x,S=t.y-o.y,v=t.z-o.z,d=i.x-o.x,g=i.y-o.y,y=i.z-o.z,_=Math.abs(l),M=Math.abs(c),E=Math.abs(u);let x,w,D,R,N,U,W,L,P,z,b,I;if(_>=M&&_>=E?(D=l,U=f,P=m,I=d,l>=0?(x=c,w=u,R=h,N=p,W=S,L=v,z=g,b=y):(x=u,w=c,R=p,N=h,W=v,L=S,z=y,b=g)):M>=E?(D=c,U=h,P=S,I=g,c>=0?(x=u,w=l,R=p,N=f,W=v,L=m,z=y,b=d):(x=l,w=u,R=f,N=p,W=m,L=v,z=d,b=y)):(D=u,U=p,P=v,I=y,u>=0?(x=l,w=c,R=f,N=h,W=m,L=S,z=d,b=g):(x=c,w=l,R=h,N=f,W=S,L=m,z=g,b=d)),D===0)return null;const F=x/D,G=w/D,Z=1/D,pe=R-F*U,Ce=N-G*U,K=W-F*P,de=L-G*P,ye=z-F*I,we=b-G*I,ve=ye*de-we*K,De=pe*we-Ce*ye,ft=K*Ce-de*pe;if(r){if(ve<0||De<0||ft<0)return null}else if((ve<0||De<0||ft<0)&&(ve>0||De>0||ft>0))return null;const Ve=ve+De+ft;if(Ve===0)return null;const je=Z*(ve*U+De*P+ft*I);return(Ve>0?je<0:je>0)?null:this.at(je/Ve,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fi extends Ar{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=ku,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const j0=new wt,fs=new F_,Jl=new Xo,eg=new k,Ql=new k,jl=new k,ec=new k,Vh=new k,tc=new k,tg=new k,nc=new k;class It extends nn{constructor(e=new kt,t=new fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){tc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],f=s[l];u!==0&&(Vh.fromBufferAttribute(f,e),o?tc.addScaledVector(Vh,u):tc.addScaledVector(Vh.sub(t),u))}t.add(tc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Jl.copy(i.boundingSphere),Jl.applyMatrix4(s),fs.copy(e.ray).recast(e.near),!(Jl.containsPoint(fs.origin)===!1&&(fs.intersectSphere(Jl,eg)===null||fs.origin.distanceToSquared(eg)>(e.far-e.near)**2))&&(j0.copy(s).invert(),fs.copy(e.ray).applyMatrix4(j0),!(i.boundingBox!==null&&fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,fs)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,S=h.length;m<S;m++){const v=h[m],d=o[v.materialIndex],g=Math.max(v.start,p.start),y=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let _=g,M=y;_<M;_+=3){const E=a.getX(_),x=a.getX(_+1),w=a.getX(_+2);r=ic(this,d,e,i,c,u,f,E,x,w),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),S=Math.min(a.count,p.start+p.count);for(let v=m,d=S;v<d;v+=3){const g=a.getX(v),y=a.getX(v+1),_=a.getX(v+2);r=ic(this,o,e,i,c,u,f,g,y,_),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,S=h.length;m<S;m++){const v=h[m],d=o[v.materialIndex],g=Math.max(v.start,p.start),y=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let _=g,M=y;_<M;_+=3){const E=_,x=_+1,w=_+2;r=ic(this,d,e,i,c,u,f,E,x,w),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const m=Math.max(0,p.start),S=Math.min(l.count,p.start+p.count);for(let v=m,d=S;v<d;v+=3){const g=v,y=v+1,_=v+2;r=ic(this,o,e,i,c,u,f,g,y,_),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}}function ew(n,e,t,i,r,s,o,a){let l;if(e.side===Gn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Ps,a),l===null)return null;nc.copy(a),nc.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(nc);return c<t.near||c>t.far?null:{distance:c,point:nc.clone(),object:n}}function ic(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Ql),n.getVertexPosition(l,jl),n.getVertexPosition(c,ec);const u=ew(n,e,t,i,Ql,jl,ec,tg);if(u){const f=new k;Ui.getBarycoord(tg,Ql,jl,ec,f),r&&(u.uv=Ui.getInterpolatedAttribute(r,a,l,c,f,new me)),s&&(u.uv1=Ui.getInterpolatedAttribute(s,a,l,c,f,new me)),o&&(u.normal=Ui.getInterpolatedAttribute(o,a,l,c,f,new k),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new k,materialIndex:0};Ui.getNormal(Ql,jl,ec,h.normal),u.face=h,u.barycoord=f}return u}class z_ extends Mn{constructor(e=null,t=1,i=1,r,s,o,a,l,c=_n,u=_n,f,h){super(null,o,a,l,c,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ng extends Sn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Zs=new wt,ig=new wt,rc=[],rg=new os,tw=new wt,oa=new It,aa=new Xo;class rl extends It{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ng(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,tw)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new os),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Zs),rg.copy(e.boundingBox).applyMatrix4(Zs),this.boundingBox.union(rg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Zs),aa.copy(e.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(aa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(oa.geometry=this.geometry,oa.material=this.material,oa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),aa.copy(this.boundingSphere),aa.applyMatrix4(i),e.ray.intersectsSphere(aa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Zs),ig.multiplyMatrices(i,Zs),oa.matrixWorld=ig,oa.raycast(e,rc);for(let o=0,a=rc.length;o<a;o++){const l=rc[o];l.instanceId=s,l.object=this,t.push(l)}rc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ng(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new z_(new Float32Array(r*this.count),r,this.count,jp,zi));const s=this.morphTexture.source.data.data;let o=0;for(let c=0;c<i.length;c++)o+=i[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ds=new Xo,nw=new me(.5,.5),sc=new k;class sl{constructor(e=new zr,t=new zr,i=new zr,r=new zr,s=new zr,o=new zr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Oi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],h=s[6],p=s[7],m=s[8],S=s[9],v=s[10],d=s[11],g=s[12],y=s[13],_=s[14],M=s[15];if(r[0].setComponents(c-o,p-u,d-m,M-g).normalize(),r[1].setComponents(c+o,p+u,d+m,M+g).normalize(),r[2].setComponents(c+a,p+f,d+S,M+y).normalize(),r[3].setComponents(c-a,p-f,d-S,M-y).normalize(),i)r[4].setComponents(l,h,v,_).normalize(),r[5].setComponents(c-l,p-h,d-v,M-_).normalize();else if(r[4].setComponents(c-l,p-h,d-v,M-_).normalize(),t===Oi)r[5].setComponents(c+l,p+h,d+v,M+_).normalize();else if(t===il)r[5].setComponents(l,h,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){ds.center.set(0,0,0);const t=nw.distanceTo(e.center);return ds.radius=.7071067811865476+t,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(sc.x=r.normal.x>0?e.max.x:e.min.x,sc.y=r.normal.y>0?e.max.y:e.min.y,sc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(sc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const sg=new wt;class am{constructor(){this.coordinateSystem=Oi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];sg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new sl),i[r].setFromProjectionMatrix(sg,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new sl),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new am().copy(this)}}class iw extends Ar{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const og=new wt,Hd=new F_,oc=new Xo,ac=new k;class rw extends nn{constructor(e=new kt,t=new iw){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),oc.copy(i.boundingSphere),oc.applyMatrix4(r),oc.radius+=s,e.ray.intersectsSphere(oc)===!1)return;og.copy(r).invert(),Hd.copy(e.ray).applyMatrix4(og);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){const h=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let m=h,S=p;m<S;m++){const v=c.getX(m);ac.fromBufferAttribute(f,v),ag(ac,v,l,r,e,t,this)}}else{const h=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let m=h,S=p;m<S;m++)ac.fromBufferAttribute(f,m),ag(ac,m,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function ag(n,e,t,i,r,s,o){const a=Hd.distanceSqToPoint(n);if(a<t){const l=new k;Hd.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class O_ extends Mn{constructor(e=[],t=Lo,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class sw extends Mn{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Do extends Mn{constructor(e,t,i=ji,r,s,o,a=_n,l=_n,c,u=ns,f=1){if(u!==ns&&u!==Xr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:f};super(h,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class k_ extends Do{constructor(e,t=ji,i=Lo,r,s,o=_n,a=_n,l,c=ns){const u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class B_ extends Mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Is extends kt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],f=[];let h=0,p=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(f,2));function m(S,v,d,g,y,_,M,E,x,w,D){const R=_/x,N=M/w,U=_/2,W=M/2,L=E/2,P=x+1,z=w+1;let b=0,I=0;const F=new k;for(let G=0;G<z;G++){const Z=G*N-W;for(let pe=0;pe<P;pe++){const Ce=pe*R-U;F[S]=Ce*g,F[v]=Z*y,F[d]=L,c.push(F.x,F.y,F.z),F[S]=0,F[v]=0,F[d]=E>0?1:-1,u.push(F.x,F.y,F.z),f.push(pe/x),f.push(1-G/w),b+=1}}for(let G=0;G<w;G++)for(let Z=0;Z<x;Z++){const pe=h+Z+P*G,Ce=h+Z+P*(G+1),K=h+(Z+1)+P*(G+1),de=h+(Z+1)+P*G;l.push(pe,Ce,de),l.push(Ce,K,de),I+=6}a.addGroup(p,I,D),p+=I,h+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Is(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class _u extends kt{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],c=[],u=t/2,f=Math.PI/2*e,h=t,p=2*f+h,m=i*2+s,S=r+1,v=new k,d=new k;for(let g=0;g<=m;g++){let y=0,_=0,M=0,E=0;if(g<=i){const D=g/i,R=D*Math.PI/2;_=-u-e*Math.cos(R),M=e*Math.sin(R),E=-e*Math.cos(R),y=D*f}else if(g<=i+s){const D=(g-i)/s;_=-u+D*t,M=e,E=0,y=f+D*h}else{const D=(g-i-s)/i,R=D*Math.PI/2;_=u+e*Math.sin(R),M=e*Math.cos(R),E=e*Math.sin(R),y=f+h+D*f}const x=Math.max(0,Math.min(1,y/p));let w=0;g===0?w=.5/r:g===m&&(w=-.5/r);for(let D=0;D<=r;D++){const R=D/r,N=R*Math.PI*2,U=Math.sin(N),W=Math.cos(N);d.x=-M*W,d.y=_,d.z=M*U,a.push(d.x,d.y,d.z),v.set(-M*W,E,M*U),v.normalize(),l.push(v.x,v.y,v.z),c.push(R+w,x)}if(g>0){const D=(g-1)*S;for(let R=0;R<r;R++){const N=D+R,U=D+R+1,W=g*S+R,L=g*S+R+1;o.push(N,U,W),o.push(U,L,W)}}}this.setIndex(o),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _u(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Ns extends kt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],c=new k,u=new me;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=t;f++,h+=3){const p=i+f/t*r;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/e+1)/2,u.y=(o[h+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(a,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ns(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class xr extends kt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],f=[],h=[],p=[];let m=0;const S=[],v=i/2;let d=0;g(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new st(f,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(p,2));function g(){const _=new k,M=new k;let E=0;const x=(t-e)/i;for(let w=0;w<=s;w++){const D=[],R=w/s,N=R*(t-e)+e;for(let U=0;U<=r;U++){const W=U/r,L=W*l+a,P=Math.sin(L),z=Math.cos(L);M.x=N*P,M.y=-R*i+v,M.z=N*z,f.push(M.x,M.y,M.z),_.set(P,x,z).normalize(),h.push(_.x,_.y,_.z),p.push(W,1-R),D.push(m++)}S.push(D)}for(let w=0;w<r;w++)for(let D=0;D<s;D++){const R=S[D][w],N=S[D+1][w],U=S[D+1][w+1],W=S[D][w+1];(e>0||D!==0)&&(u.push(R,N,W),E+=3),(t>0||D!==s-1)&&(u.push(N,U,W),E+=3)}c.addGroup(d,E,0),d+=E}function y(_){const M=m,E=new me,x=new k;let w=0;const D=_===!0?e:t,R=_===!0?1:-1;for(let U=1;U<=r;U++)f.push(0,v*R,0),h.push(0,R,0),p.push(.5,.5),m++;const N=m;for(let U=0;U<=r;U++){const L=U/r*l+a,P=Math.cos(L),z=Math.sin(L);x.x=D*z,x.y=v*R,x.z=D*P,f.push(x.x,x.y,x.z),h.push(0,R,0),E.x=P*.5+.5,E.y=z*.5*R+.5,p.push(E.x,E.y),m++}for(let U=0;U<r;U++){const W=M+U,L=N+U;_===!0?u.push(L,L+1,W):u.push(L+1,L,W),w+=3}c.addGroup(d,w,_===!0?1:2),d+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xr(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Uo extends xr{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Uo(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class er{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const u=i[r],h=i[r+1]-u,p=(o-u)/h;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new me:new k);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new k,r=[],s=[],o=[],a=new k,l=new wt;for(let p=0;p<=e;p++){const m=p/e;r[p]=this.getTangentAt(m,new k)}s[0]=new k,o[0]=new k;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),h<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(ht(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(ht(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],p*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class lm extends er{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new me){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,p=c-this.aY;l=h*u-p*f+this.aX,c=h*f+p*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class ow extends lm{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function cm(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let h=(o-s)/c-(a-s)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+f)+(l-a)/f;h*=u,p*=u,r(o,a,h,p)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const lg=new k,cg=new k,Wh=new cm,Xh=new cm,Yh=new cm;class um extends er{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new k){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(cg.subVectors(r[0],r[1]).add(r[0]),c=cg);const f=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(lg.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=lg),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(f),p),S=Math.pow(f.distanceToSquared(h),p),v=Math.pow(h.distanceToSquared(u),p);S<1e-4&&(S=1),m<1e-4&&(m=S),v<1e-4&&(v=S),Wh.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,m,S,v),Xh.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,m,S,v),Yh.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,m,S,v)}else this.curveType==="catmullrom"&&(Wh.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Xh.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Yh.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return i.set(Wh.calc(l),Xh.calc(l),Yh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new k().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function ug(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function aw(n,e){const t=1-n;return t*t*e}function lw(n,e){return 2*(1-n)*n*e}function cw(n,e){return n*n*e}function Na(n,e,t,i){return aw(n,e)+lw(n,t)+cw(n,i)}function uw(n,e){const t=1-n;return t*t*t*e}function hw(n,e){const t=1-n;return 3*t*t*n*e}function fw(n,e){return 3*(1-n)*n*n*e}function dw(n,e){return n*n*n*e}function Da(n,e,t,i,r){return uw(n,e)+hw(n,t)+fw(n,i)+dw(n,r)}class H_ extends er{constructor(e=new me,t=new me,i=new me,r=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new me){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Da(e,r.x,s.x,o.x,a.x),Da(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class pw extends er{constructor(e=new k,t=new k,i=new k,r=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new k){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Da(e,r.x,s.x,o.x,a.x),Da(e,r.y,s.y,o.y,a.y),Da(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class G_ extends er{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class mw extends er{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class V_ extends er{constructor(e=new me,t=new me,i=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new me){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Na(e,r.x,s.x,o.x),Na(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class W_ extends er{constructor(e=new k,t=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new k){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Na(e,r.x,s.x,o.x),Na(e,r.y,s.y,o.y),Na(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class X_ extends er{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set(ug(a,l.x,c.x,u.x,f.x),ug(a,l.y,c.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new me().fromArray(r))}return this}}var yu=Object.freeze({__proto__:null,ArcCurve:ow,CatmullRomCurve3:um,CubicBezierCurve:H_,CubicBezierCurve3:pw,EllipseCurve:lm,LineCurve:G_,LineCurve3:mw,QuadraticBezierCurve:V_,QuadraticBezierCurve3:W_,SplineCurve:X_});class gw extends er{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yu[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new yu[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class hg extends gw{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new G_(this.currentPoint.clone(),new me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new V_(this.currentPoint.clone(),new me(e,t),new me(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new H_(this.currentPoint.clone(),new me(e,t),new me(i,r),new me(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new X_(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const c=new lm(e,t,i,r,s,o,a,l);if(this.curves.length>0){const f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class hm extends hg{constructor(e){super(e),this.uuid=Wo(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new hg().fromJSON(r))}return this}}function vw(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=Y_(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=Sw(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let u=a,f=l;for(let h=t;h<r;h+=t){const p=n[h],m=n[h+1];p<a&&(a=p),m<l&&(l=m),p>u&&(u=p),m>f&&(f=m)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return ol(s,o,t,a,l,c,0),o}function Y_(n,e,t,i,r){let s;if(r===Nw(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=fg(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=fg(o/i|0,n[o],n[o+1],s);return s&&Fo(s,s.next)&&(ll(s),s=s.next),s}function Ds(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Fo(t,t.next)||Yt(t.prev,t,t.next)===0)){if(ll(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ol(n,e,t,i,r,s,o){if(!n)return;!o&&s&&bw(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(s?_w(n,i,r,s):xw(n)){e.push(l.i,n.i,c.i),ll(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=yw(Ds(n),e),ol(n,e,t,i,r,s,2)):o===2&&Mw(n,e,t,i,r,s):ol(Ds(n),e,t,i,r,s,1);break}}}function xw(n){const e=n.prev,t=n,i=n.next;if(Yt(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(r,s,o),f=Math.min(a,l,c),h=Math.max(r,s,o),p=Math.max(a,l,c);let m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=h&&m.y>=f&&m.y<=p&&xa(r,a,s,l,o,c,m.x,m.y)&&Yt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function _w(n,e,t,i){const r=n.prev,s=n,o=n.next;if(Yt(r,s,o)>=0)return!1;const a=r.x,l=s.x,c=o.x,u=r.y,f=s.y,h=o.y,p=Math.min(a,l,c),m=Math.min(u,f,h),S=Math.max(a,l,c),v=Math.max(u,f,h),d=Gd(p,m,e,t,i),g=Gd(S,v,e,t,i);let y=n.prevZ,_=n.nextZ;for(;y&&y.z>=d&&_&&_.z<=g;){if(y.x>=p&&y.x<=S&&y.y>=m&&y.y<=v&&y!==r&&y!==o&&xa(a,u,l,f,c,h,y.x,y.y)&&Yt(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=p&&_.x<=S&&_.y>=m&&_.y<=v&&_!==r&&_!==o&&xa(a,u,l,f,c,h,_.x,_.y)&&Yt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=d;){if(y.x>=p&&y.x<=S&&y.y>=m&&y.y<=v&&y!==r&&y!==o&&xa(a,u,l,f,c,h,y.x,y.y)&&Yt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=g;){if(_.x>=p&&_.x<=S&&_.y>=m&&_.y<=v&&_!==r&&_!==o&&xa(a,u,l,f,c,h,_.x,_.y)&&Yt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function yw(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Fo(i,r)&&$_(i,t,t.next,r)&&al(i,r)&&al(r,i)&&(e.push(i.i,t.i,r.i),ll(t),ll(t.next),t=n=r),t=t.next}while(t!==n);return Ds(t)}function Mw(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Pw(o,a)){let l=K_(o,a);o=Ds(o,o.next),l=Ds(l,l.next),ol(o,e,t,i,r,s,0),ol(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function Sw(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=Y_(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(Cw(c))}r.sort(ww);for(let s=0;s<r.length;s++)t=Ew(r[s],t);return t}function ww(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function Ew(n,e){const t=Tw(n,e);if(!t)return e;const i=K_(t,n);return Ds(i,i.next),Ds(t,t.next)}function Tw(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(Fo(n,t))return t;do{if(Fo(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&q_(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){const f=Math.abs(r-t.y)/(i-t.x);al(t,n)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&Aw(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function Aw(n,e){return Yt(n.prev,n,e.prev)<0&&Yt(e.next,n,n.next)<0}function bw(n,e,t,i){let r=n;do r.z===0&&(r.z=Gd(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Rw(r)}function Rw(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Gd(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Cw(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function q_(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function xa(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&q_(n,e,t,i,r,s,o,a)}function Pw(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Lw(n,e)&&(al(n,e)&&al(e,n)&&Iw(n,e)&&(Yt(n.prev,n,e.prev)||Yt(n,e.prev,e))||Fo(n,e)&&Yt(n.prev,n,n.next)>0&&Yt(e.prev,e,e.next)>0)}function Yt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Fo(n,e){return n.x===e.x&&n.y===e.y}function $_(n,e,t,i){const r=cc(Yt(n,e,t)),s=cc(Yt(n,e,i)),o=cc(Yt(t,i,n)),a=cc(Yt(t,i,e));return!!(r!==s&&o!==a||r===0&&lc(n,t,e)||s===0&&lc(n,i,e)||o===0&&lc(t,n,i)||a===0&&lc(t,e,i))}function lc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function cc(n){return n>0?1:n<0?-1:0}function Lw(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&$_(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function al(n,e){return Yt(n.prev,n,n.next)<0?Yt(n,e,n.next)>=0&&Yt(n,n.prev,e)>=0:Yt(n,e,n.prev)<0||Yt(n,n.next,e)<0}function Iw(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function K_(n,e){const t=Vd(n.i,n.x,n.y),i=Vd(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function fg(n,e,t,i){const r=Vd(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ll(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Vd(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Nw(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class Dw{static triangulate(e,t,i=2){return vw(e,t,i)}}class po{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return po.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];dg(e),pg(i,e);let o=e.length;t.forEach(dg);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,pg(i,t[l]);const a=Dw.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function dg(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function pg(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Hu extends kt{constructor(e=new hm([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];o(c)}this.setAttribute("position",new st(r,3)),this.setAttribute("uv",new st(s,2)),this.computeVertexNormals();function o(a){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,S=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3;const d=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:Uw;let y,_=!1,M,E,x,w;if(d){y=d.getSpacedPoints(u),_=!0,h=!1;const se=d.isCatmullRomCurve3?d.closed:!1;M=d.computeFrenetFrames(u,se),E=new k,x=new k,w=new k}h||(v=0,p=0,m=0,S=0);const D=a.extractPoints(c);let R=D.shape;const N=D.holes;if(!po.isClockWise(R)){R=R.reverse();for(let se=0,X=N.length;se<X;se++){const J=N[se];po.isClockWise(J)&&(N[se]=J.reverse())}}function W(se){const J=10000000000000001e-36;let ee=se[0];for(let le=1;le<=se.length;le++){const ze=le%se.length,Ae=se[ze],Je=Ae.x-ee.x,Ze=Ae.y-ee.y,at=Je*Je+Ze*Ze,H=Math.max(Math.abs(Ae.x),Math.abs(Ae.y),Math.abs(ee.x),Math.abs(ee.y)),Tt=J*H*H;if(at<=Tt){se.splice(ze,1),le--;continue}ee=Ae}}W(R),N.forEach(W);const L=N.length,P=R;for(let se=0;se<L;se++){const X=N[se];R=R.concat(X)}function z(se,X,J){return X||St("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(X,J)}const b=R.length;function I(se,X,J){let ee,le,ze;const Ae=se.x-X.x,Je=se.y-X.y,Ze=J.x-se.x,at=J.y-se.y,H=Ae*Ae+Je*Je,Tt=Ae*at-Je*Ze;if(Math.abs(Tt)>Number.EPSILON){const Be=Math.sqrt(H),ut=Math.sqrt(Ze*Ze+at*at),Re=X.x-Je/Be,xt=X.y+Ae/Be,ke=J.x-at/ut,Qe=J.y+Ze/ut,C=((ke-Re)*at-(Qe-xt)*Ze)/(Ae*at-Je*Ze);ee=Re+Ae*C-se.x,le=xt+Je*C-se.y;const T=ee*ee+le*le;if(T<=2)return new me(ee,le);ze=Math.sqrt(T/2)}else{let Be=!1;Ae>Number.EPSILON?Ze>Number.EPSILON&&(Be=!0):Ae<-Number.EPSILON?Ze<-Number.EPSILON&&(Be=!0):Math.sign(Je)===Math.sign(at)&&(Be=!0),Be?(ee=-Je,le=Ae,ze=Math.sqrt(H)):(ee=Ae,le=Je,ze=Math.sqrt(H/2))}return new me(ee/ze,le/ze)}const F=[];for(let se=0,X=P.length,J=X-1,ee=se+1;se<X;se++,J++,ee++)J===X&&(J=0),ee===X&&(ee=0),F[se]=I(P[se],P[J],P[ee]);const G=[];let Z,pe=F.concat();for(let se=0,X=L;se<X;se++){const J=N[se];Z=[];for(let ee=0,le=J.length,ze=le-1,Ae=ee+1;ee<le;ee++,ze++,Ae++)ze===le&&(ze=0),Ae===le&&(Ae=0),Z[ee]=I(J[ee],J[ze],J[Ae]);G.push(Z),pe=pe.concat(Z)}let Ce;if(v===0)Ce=po.triangulateShape(P,N);else{const se=[],X=[];for(let J=0;J<v;J++){const ee=J/v,le=p*Math.cos(ee*Math.PI/2),ze=m*Math.sin(ee*Math.PI/2)+S;for(let Ae=0,Je=P.length;Ae<Je;Ae++){const Ze=z(P[Ae],F[Ae],ze);De(Ze.x,Ze.y,-le),ee===0&&se.push(Ze)}for(let Ae=0,Je=L;Ae<Je;Ae++){const Ze=N[Ae];Z=G[Ae];const at=[];for(let H=0,Tt=Ze.length;H<Tt;H++){const Be=z(Ze[H],Z[H],ze);De(Be.x,Be.y,-le),ee===0&&at.push(Be)}ee===0&&X.push(at)}}Ce=po.triangulateShape(se,X)}const K=Ce.length,de=m+S;for(let se=0;se<b;se++){const X=h?z(R[se],pe[se],de):R[se];_?(x.copy(M.normals[0]).multiplyScalar(X.x),E.copy(M.binormals[0]).multiplyScalar(X.y),w.copy(y[0]).add(x).add(E),De(w.x,w.y,w.z)):De(X.x,X.y,0)}for(let se=1;se<=u;se++)for(let X=0;X<b;X++){const J=h?z(R[X],pe[X],de):R[X];_?(x.copy(M.normals[se]).multiplyScalar(J.x),E.copy(M.binormals[se]).multiplyScalar(J.y),w.copy(y[se]).add(x).add(E),De(w.x,w.y,w.z)):De(J.x,J.y,f/u*se)}for(let se=v-1;se>=0;se--){const X=se/v,J=p*Math.cos(X*Math.PI/2),ee=m*Math.sin(X*Math.PI/2)+S;for(let le=0,ze=P.length;le<ze;le++){const Ae=z(P[le],F[le],ee);De(Ae.x,Ae.y,f+J)}for(let le=0,ze=N.length;le<ze;le++){const Ae=N[le];Z=G[le];for(let Je=0,Ze=Ae.length;Je<Ze;Je++){const at=z(Ae[Je],Z[Je],ee);_?De(at.x,at.y+y[u-1].y,y[u-1].x+J):De(at.x,at.y,f+J)}}}ye(),we();function ye(){const se=r.length/3;if(h){let X=0,J=b*X;for(let ee=0;ee<K;ee++){const le=Ce[ee];ft(le[2]+J,le[1]+J,le[0]+J)}X=u+v*2,J=b*X;for(let ee=0;ee<K;ee++){const le=Ce[ee];ft(le[0]+J,le[1]+J,le[2]+J)}}else{for(let X=0;X<K;X++){const J=Ce[X];ft(J[2],J[1],J[0])}for(let X=0;X<K;X++){const J=Ce[X];ft(J[0]+b*u,J[1]+b*u,J[2]+b*u)}}i.addGroup(se,r.length/3-se,0)}function we(){const se=r.length/3;let X=0;ve(P,X),X+=P.length;for(let J=0,ee=N.length;J<ee;J++){const le=N[J];ve(le,X),X+=le.length}i.addGroup(se,r.length/3-se,1)}function ve(se,X){let J=se.length;for(;--J>=0;){const ee=J;let le=J-1;le<0&&(le=se.length-1);for(let ze=0,Ae=u+v*2;ze<Ae;ze++){const Je=b*ze,Ze=b*(ze+1),at=X+ee+Je,H=X+le+Je,Tt=X+le+Ze,Be=X+ee+Ze;Ve(at,H,Tt,Be)}}}function De(se,X,J){l.push(se),l.push(X),l.push(J)}function ft(se,X,J){je(se),je(X),je(J);const ee=r.length/3,le=g.generateTopUV(i,r,ee-3,ee-2,ee-1);Ke(le[0]),Ke(le[1]),Ke(le[2])}function Ve(se,X,J,ee){je(se),je(X),je(ee),je(X),je(J),je(ee);const le=r.length/3,ze=g.generateSideWallUV(i,r,le-6,le-3,le-2,le-1);Ke(ze[0]),Ke(ze[1]),Ke(ze[3]),Ke(ze[1]),Ke(ze[2]),Ke(ze[3])}function je(se){r.push(l[se*3+0]),r.push(l[se*3+1]),r.push(l[se*3+2])}function Ke(se){s.push(se.x),s.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Fw(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new yu[r.type]().fromJSON(r)),new Hu(i,e.options)}}const Uw={generateTopUV:function(n,e,t,i,r){const s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[r*3],u=e[r*3+1];return[new me(s,o),new me(a,l),new me(c,u)]},generateSideWallUV:function(n,e,t,i,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],f=e[i*3+2],h=e[r*3],p=e[r*3+1],m=e[r*3+2],S=e[s*3],v=e[s*3+1],d=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new me(o,1-l),new me(c,1-f),new me(h,1-m),new me(S,1-d)]:[new me(a,1-l),new me(u,1-f),new me(p,1-m),new me(v,1-d)]}};function Fw(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Gu extends kt{constructor(e=[new me(0,-.5),new me(.5,0),new me(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=ht(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],c=[],u=1/t,f=new k,h=new me,p=new k,m=new k,S=new k;let v=0,d=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:v=e[g+1].x-e[g].x,d=e[g+1].y-e[g].y,p.x=d*1,p.y=-v,p.z=d*0,S.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:S.normalize(),l.push(S.x,S.y,S.z);break;default:v=e[g+1].x-e[g].x,d=e[g+1].y-e[g].y,p.x=d*1,p.y=-v,p.z=d*0,m.copy(p),p.x+=S.x,p.y+=S.y,p.z+=S.z,p.normalize(),l.push(p.x,p.y,p.z),S.copy(m)}for(let g=0;g<=t;g++){const y=i+g*u*r,_=Math.sin(y),M=Math.cos(y);for(let E=0;E<=e.length-1;E++){f.x=e[E].x*_,f.y=e[E].y,f.z=e[E].x*M,o.push(f.x,f.y,f.z),h.x=g/t,h.y=E/(e.length-1),a.push(h.x,h.y);const x=l[3*E+0]*_,w=l[3*E+1],D=l[3*E+0]*M;c.push(x,w,D)}}for(let g=0;g<t;g++)for(let y=0;y<e.length-1;y++){const _=y+g*e.length,M=_,E=_+e.length,x=_+e.length+1,w=_+1;s.push(M,E,w),s.push(x,w,E)}this.setIndex(s),this.setAttribute("position",new st(o,3)),this.setAttribute("uv",new st(a,2)),this.setAttribute("normal",new st(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gu(e.points,e.segments,e.phiStart,e.phiLength)}}class wr extends kt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,f=e/a,h=t/l,p=[],m=[],S=[],v=[];for(let d=0;d<u;d++){const g=d*h-o;for(let y=0;y<c;y++){const _=y*f-s;m.push(_,-g,0),S.push(0,0,1),v.push(y/a),v.push(1-d/l)}}for(let d=0;d<l;d++)for(let g=0;g<a;g++){const y=g+c*d,_=g+c*(d+1),M=g+1+c*(d+1),E=g+1+c*d;p.push(y,_,E),p.push(_,M,E)}this.setIndex(p),this.setAttribute("position",new st(m,3)),this.setAttribute("normal",new st(S,3)),this.setAttribute("uv",new st(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wr(e.width,e.height,e.widthSegments,e.heightSegments)}}class vl extends kt{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],u=[];let f=e;const h=(t-e)/r,p=new k,m=new me;for(let S=0;S<=r;S++){for(let v=0;v<=i;v++){const d=s+v/i*o;p.x=f*Math.cos(d),p.y=f*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,u.push(m.x,m.y)}f+=h}for(let S=0;S<r;S++){const v=S*(i+1);for(let d=0;d<i;d++){const g=d+v,y=g,_=g+i+1,M=g+i+2,E=g+1;a.push(y,_,E),a.push(_,M,E)}}this.setIndex(a),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vl(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class In extends kt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const u=[],f=new k,h=new k,p=[],m=[],S=[],v=[];for(let d=0;d<=i;d++){const g=[],y=d/i,_=o+y*a,M=e*Math.cos(_),E=Math.sqrt(e*e-M*M);let x=0;d===0&&o===0?x=.5/t:d===i&&l===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){const D=w/t,R=r+D*s;f.x=-E*Math.cos(R),f.y=M,f.z=E*Math.sin(R),m.push(f.x,f.y,f.z),h.copy(f).normalize(),S.push(h.x,h.y,h.z),v.push(D+x,1-y),g.push(c++)}u.push(g)}for(let d=0;d<i;d++)for(let g=0;g<t;g++){const y=u[d][g+1],_=u[d][g],M=u[d+1][g],E=u[d+1][g+1];(d!==0||o>0)&&p.push(y,_,E),(d!==i-1||l<Math.PI)&&p.push(_,M,E)}this.setIndex(p),this.setAttribute("position",new st(m,3)),this.setAttribute("normal",new st(S,3)),this.setAttribute("uv",new st(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new In(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ua extends kt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],u=[],f=[],h=new k,p=new k,m=new k;for(let S=0;S<=i;S++){const v=o+S/i*a;for(let d=0;d<=r;d++){const g=d/r*s;p.x=(e+t*Math.cos(v))*Math.cos(g),p.y=(e+t*Math.cos(v))*Math.sin(g),p.z=t*Math.sin(v),c.push(p.x,p.y,p.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),m.subVectors(p,h).normalize(),u.push(m.x,m.y,m.z),f.push(d/r),f.push(S/i)}}for(let S=1;S<=i;S++)for(let v=1;v<=r;v++){const d=(r+1)*S+v-1,g=(r+1)*(S-1)+v-1,y=(r+1)*(S-1)+v,_=(r+1)*S+v;l.push(d,g,_),l.push(g,y,_)}this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ua(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class fm extends kt{constructor(e=new W_(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new k,l=new k,c=new me;let u=new k;const f=[],h=[],p=[],m=[];S(),this.setIndex(m),this.setAttribute("position",new st(f,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(p,2));function S(){for(let y=0;y<t;y++)v(y);v(s===!1?t:0),g(),d()}function v(y){u=e.getPointAt(y/t,u);const _=o.normals[y],M=o.binormals[y];for(let E=0;E<=r;E++){const x=E/r*Math.PI*2,w=Math.sin(x),D=-Math.cos(x);l.x=D*_.x+w*M.x,l.y=D*_.y+w*M.y,l.z=D*_.z+w*M.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,f.push(a.x,a.y,a.z)}}function d(){for(let y=1;y<=t;y++)for(let _=1;_<=r;_++){const M=(r+1)*(y-1)+(_-1),E=(r+1)*y+(_-1),x=(r+1)*y+_,w=(r+1)*(y-1)+_;m.push(M,E,w),m.push(E,x,w)}}function g(){for(let y=0;y<=t;y++)for(let _=0;_<=r;_++)c.x=y/t,c.y=_/r,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new fm(new yu[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function zo(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(mg(r))r.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(mg(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function On(n){const e={};for(let t=0;t<n.length;t++){const i=zo(n[t]);for(const r in i)e[r]=i[r]}return e}function mg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function zw(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Z_(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}const cl={clone:zo,merge:On};var Ow=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bn extends Ar{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ow,this.fragmentShader=kw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zo(e.uniforms),this.uniformsGroups=zw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ge().setHex(r.value);break;case"v2":this.uniforms[i].value=new me().fromArray(r.value);break;case"v3":this.uniforms[i].value=new k().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Xt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new rt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new wt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class J_ extends Bn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Lt extends Ar{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Bw extends Ar{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ge(16777215),this.specular=new Ge(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=ku,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class gg extends Ar{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ge(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class Hw extends Ar{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=ku,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Q_ extends Ar{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=v1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Gw extends Ar{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class xl extends nn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class j_ extends xl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const qh=new wt,vg=new k,xg=new k;class dm{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sl,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;vg.setFromMatrixPosition(e.matrixWorld),t.position.copy(vg),xg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){qh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(qh,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===il||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(qh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const uc=new k,hc=new Tr,Wi=new k;class ey extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=Oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(uc,hc,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uc,hc,Wi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(uc,hc,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uc,hc,Wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Nr=new k,_g=new me,yg=new me;class Kn extends ey{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=xu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Sh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xu*2*Math.atan(Math.tan(Sh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Nr.x,Nr.y).multiplyScalar(-e/Nr.z),Nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Nr.x,Nr.y).multiplyScalar(-e/Nr.z)}getViewSize(e,t){return this.getViewBounds(e,_g,yg),t.subVectors(yg,_g)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Sh*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Vw extends dm{constructor(){super(new Kn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=xu*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Ww extends xl{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Vw}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Xw extends dm{constructor(){super(new Kn(90,1,.5,500)),this.isPointLightShadow=!0}}class _l extends xl{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Xw}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class pm extends ey{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Yw extends dm{constructor(){super(new pm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Wd extends xl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new Yw}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Js=-90,Qs=1;class Xd extends nn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Kn(Js,Qs,e,t);r.layers=this.layers,this.add(r);const s=new Kn(Js,Qs,e,t);s.layers=this.layers,this.add(s);const o=new Kn(Js,Qs,e,t);o.layers=this.layers,this.add(o);const a=new Kn(Js,Qs,e,t);a.layers=this.layers,this.add(a);const l=new Kn(Js,Qs,e,t);l.layers=this.layers,this.add(l);const c=new Kn(Js,Qs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===Oi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===il)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=S,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class qw extends Kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class $w{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Kw.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Kw(){this._document.hidden===!1&&this.reset()}function Mg(n,e,t,i){const r=Zw(i);switch(t){case T_:return n*e;case jp:return n*e/r.components*r.byteLength;case em:return n*e/r.components*r.byteLength;case Ls:return n*e*2/r.components*r.byteLength;case tm:return n*e*2/r.components*r.byteLength;case A_:return n*e*3/r.components*r.byteLength;case Zi:return n*e*4/r.components*r.byteLength;case nm:return n*e*4/r.components*r.byteLength;case Uc:case Fc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case zc:case Oc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fd:case pd:return Math.max(n,16)*Math.max(e,8)/4;case hd:case dd:return Math.max(n,8)*Math.max(e,8)/2;case md:case gd:case xd:case _d:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case vd:case du:case yd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Md:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Sd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case wd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ed:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Td:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ad:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case bd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Rd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Cd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Pd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ld:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Id:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Nd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Dd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ud:case Fd:case zd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Od:case kd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case pu:case Bd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Zw(n){switch(n){case oi:case M_:return{byteLength:1,components:1};case nl:case S_:case Vn:return{byteLength:2,components:1};case Jp:case Qp:return{byteLength:2,components:4};case ji:case Zp:case zi:return{byteLength:4,components:1};case w_:case E_:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Vp}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Vp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ty(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Jw(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,f=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const u=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,u);else{f.sort((p,m)=>p.start-m.start);let h=0;for(let p=1;p<f.length;p++){const m=f[h],S=f[p];S.start<=m.start+m.count+1?m.count=Math.max(m.count,S.start+S.count-m.start):(++h,f[h]=S)}f.length=h+1;for(let p=0,m=f.length;p<m;p++){const S=f[p];n.bufferSubData(c,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Qw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jw=`#ifdef USE_ALPHAHASH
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
#endif`,eE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,iE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rE=`#ifdef USE_AOMAP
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
#endif`,sE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,oE=`#ifdef USE_BATCHING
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
#endif`,aE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,uE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,hE=`#ifdef USE_IRIDESCENCE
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
#endif`,fE=`#ifdef USE_BUMPMAP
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
#endif`,dE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,xE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_E=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ME=`#define PI 3.141592653589793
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
} // validated`,SE=`vec3 transformedNormal = objectNormal;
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
#endif`,wE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,EE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,TE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,AE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bE="gl_FragColor = linearToOutputTexel( gl_FragColor );",RE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,CE=`#ifdef USE_ENVMAP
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
#endif`,PE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,LE=`#ifdef USE_ENVMAP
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
#endif`,IE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,NE=`#ifdef USE_ENVMAP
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
#endif`,DE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,UE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,FE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,OE=`#ifdef USE_GRADIENTMAP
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
}`,kE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,BE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,HE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,GE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,VE=`#ifdef USE_ENVMAP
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
#endif`,WE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,XE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,YE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$E=`PhysicalMaterial material;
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
#endif`,KE=`uniform sampler2D dfgLUT;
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
}`,ZE=`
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
#endif`,JE=`#if defined( RE_IndirectDiffuse )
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
#endif`,QE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,eT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,tT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,sT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,oT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,aT=`#if defined( USE_POINTS_UV )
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
#endif`,lT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,uT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hT=`#if defined( USE_MORPHCOLORS )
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
#endif`,fT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dT=`#ifdef USE_MORPHTARGETS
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
#endif`,pT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_T=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,yT=`#ifdef USE_NORMALMAP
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
#endif`,MT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ST=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ET=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,TT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,AT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,RT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,CT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,PT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,LT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,IT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,NT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,DT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,UT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,FT=`float getShadowMask() {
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
}`,zT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,OT=`#ifdef USE_SKINNING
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
#endif`,kT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,BT=`#ifdef USE_SKINNING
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
#endif`,HT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,GT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,VT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,WT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,XT=`#ifdef USE_TRANSMISSION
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
#endif`,YT=`#ifdef USE_TRANSMISSION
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
#endif`,qT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$T=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,KT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ZT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const JT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,QT=`uniform sampler2D t2D;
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
}`,jT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e2=`uniform float backgroundBlurriness;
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
}`,t2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i2=`#include <common>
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
}`,r2=`#if DEPTH_PACKING == 3200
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
}`,s2=`#define DISTANCE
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
}`,o2=`#define DISTANCE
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
}`,a2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c2=`uniform float scale;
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
}`,u2=`uniform vec3 diffuse;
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
}`,h2=`#include <common>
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
}`,f2=`uniform vec3 diffuse;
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
}`,d2=`#define LAMBERT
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
}`,p2=`#define LAMBERT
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
}`,m2=`#define MATCAP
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
}`,g2=`#define MATCAP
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
}`,v2=`#define NORMAL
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
}`,x2=`#define NORMAL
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
}`,_2=`#define PHONG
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
}`,y2=`#define PHONG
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
}`,M2=`#define STANDARD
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
}`,S2=`#define STANDARD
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
}`,w2=`#define TOON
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
}`,E2=`#define TOON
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
}`,T2=`uniform float size;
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
}`,A2=`uniform vec3 diffuse;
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
}`,b2=`#include <common>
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
}`,R2=`uniform vec3 color;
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
}`,C2=`uniform float rotation;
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
}`,P2=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:Qw,alphahash_pars_fragment:jw,alphamap_fragment:eE,alphamap_pars_fragment:tE,alphatest_fragment:nE,alphatest_pars_fragment:iE,aomap_fragment:rE,aomap_pars_fragment:sE,batching_pars_vertex:oE,batching_vertex:aE,begin_vertex:lE,beginnormal_vertex:cE,bsdfs:uE,iridescence_fragment:hE,bumpmap_pars_fragment:fE,clipping_planes_fragment:dE,clipping_planes_pars_fragment:pE,clipping_planes_pars_vertex:mE,clipping_planes_vertex:gE,color_fragment:vE,color_pars_fragment:xE,color_pars_vertex:_E,color_vertex:yE,common:ME,defaultnormal_vertex:SE,displacementmap_pars_vertex:wE,displacementmap_vertex:EE,emissivemap_fragment:TE,emissivemap_pars_fragment:AE,colorspace_fragment:bE,colorspace_pars_fragment:RE,envmap_fragment:CE,envmap_common_pars_fragment:PE,envmap_pars_fragment:LE,envmap_pars_vertex:IE,envmap_physical_pars_fragment:VE,envmap_vertex:NE,fog_vertex:DE,fog_pars_vertex:UE,fog_fragment:FE,fog_pars_fragment:zE,gradientmap_pars_fragment:OE,lightmap_pars_fragment:kE,lights_lambert_fragment:BE,lights_lambert_pars_fragment:HE,lights_pars_begin:GE,lights_toon_fragment:WE,lights_toon_pars_fragment:XE,lights_phong_fragment:YE,lights_phong_pars_fragment:qE,lights_physical_fragment:$E,lights_physical_pars_fragment:KE,lights_fragment_begin:ZE,lights_fragment_maps:JE,lights_fragment_end:QE,lightprobes_pars_fragment:jE,logdepthbuf_fragment:eT,logdepthbuf_pars_fragment:tT,logdepthbuf_pars_vertex:nT,logdepthbuf_vertex:iT,map_fragment:rT,map_pars_fragment:sT,map_particle_fragment:oT,map_particle_pars_fragment:aT,metalnessmap_fragment:lT,metalnessmap_pars_fragment:cT,morphinstance_vertex:uT,morphcolor_vertex:hT,morphnormal_vertex:fT,morphtarget_pars_vertex:dT,morphtarget_vertex:pT,normal_fragment_begin:mT,normal_fragment_maps:gT,normal_pars_fragment:vT,normal_pars_vertex:xT,normal_vertex:_T,normalmap_pars_fragment:yT,clearcoat_normal_fragment_begin:MT,clearcoat_normal_fragment_maps:ST,clearcoat_pars_fragment:wT,iridescence_pars_fragment:ET,opaque_fragment:TT,packing:AT,premultiplied_alpha_fragment:bT,project_vertex:RT,dithering_fragment:CT,dithering_pars_fragment:PT,roughnessmap_fragment:LT,roughnessmap_pars_fragment:IT,shadowmap_pars_fragment:NT,shadowmap_pars_vertex:DT,shadowmap_vertex:UT,shadowmask_pars_fragment:FT,skinbase_vertex:zT,skinning_pars_vertex:OT,skinning_vertex:kT,skinnormal_vertex:BT,specularmap_fragment:HT,specularmap_pars_fragment:GT,tonemapping_fragment:VT,tonemapping_pars_fragment:WT,transmission_fragment:XT,transmission_pars_fragment:YT,uv_pars_fragment:qT,uv_pars_vertex:$T,uv_vertex:KT,worldpos_vertex:ZT,background_vert:JT,background_frag:QT,backgroundCube_vert:jT,backgroundCube_frag:e2,cube_vert:t2,cube_frag:n2,depth_vert:i2,depth_frag:r2,distance_vert:s2,distance_frag:o2,equirect_vert:a2,equirect_frag:l2,linedashed_vert:c2,linedashed_frag:u2,meshbasic_vert:h2,meshbasic_frag:f2,meshlambert_vert:d2,meshlambert_frag:p2,meshmatcap_vert:m2,meshmatcap_frag:g2,meshnormal_vert:v2,meshnormal_frag:x2,meshphong_vert:_2,meshphong_frag:y2,meshphysical_vert:M2,meshphysical_frag:S2,meshtoon_vert:w2,meshtoon_frag:E2,points_vert:T2,points_frag:A2,shadow_vert:b2,shadow_frag:R2,sprite_vert:C2,sprite_frag:P2},Ue={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},$i={basic:{uniforms:On([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:On([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:On([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:On([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:On([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new Ge(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:On([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:On([Ue.points,Ue.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:On([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:On([Ue.common,Ue.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:On([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:On([Ue.sprite,Ue.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:On([Ue.common,Ue.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:On([Ue.lights,Ue.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};$i.physical={uniforms:On([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};const fc={r:0,b:0,g:0},L2=new wt,ny=new rt;ny.set(-1,0,0,0,1,0,0,0,1);function I2(n,e,t,i,r,s){const o=new Ge(0);let a=r===!0?0:1,l,c,u=null,f=0,h=null;function p(g){let y=g.isScene===!0?g.background:null;if(y&&y.isTexture){const _=g.backgroundBlurriness>0;y=e.get(y,_)}return y}function m(g){let y=!1;const _=p(g);_===null?v(o,a):_&&_.isColor&&(v(_,1),y=!0);const M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(g,y){const _=p(y);_&&_.isCubeTexture?(c===void 0&&(c=new It(new Is(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:zo($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(L2.makeRotationFromEuler(y.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ny),c.material.toneMapped=gt.getTransfer(_.colorSpace)!==At,(u!==_||f!==_.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,h=n.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new It(new wr(2,2),new Bn({name:"BackgroundMaterial",uniforms:zo($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:Ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=gt.getTransfer(_.colorSpace)!==At,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,h=n.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function v(g,y){g.getRGB(fc,Z_(n)),t.buffers.color.setClear(fc.r,fc.g,fc.b,y,s)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(g,y=1){o.set(g),a=y,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(g){a=g,v(o,a)},render:m,addToRenderList:S,dispose:d}}function N2(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,o=!1;function a(N,U,W,L,P){let z=!1;const b=f(N,L,W,U);s!==b&&(s=b,c(s.object)),z=p(N,L,W,P),z&&m(N,L,W,P),P!==null&&e.update(P,n.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,_(N,U,W,L),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function u(N){return n.deleteVertexArray(N)}function f(N,U,W,L){const P=L.wireframe===!0;let z=i[U.id];z===void 0&&(z={},i[U.id]=z);const b=N.isInstancedMesh===!0?N.id:0;let I=z[b];I===void 0&&(I={},z[b]=I);let F=I[W.id];F===void 0&&(F={},I[W.id]=F);let G=F[P];return G===void 0&&(G=h(l()),F[P]=G),G}function h(N){const U=[],W=[],L=[];for(let P=0;P<t;P++)U[P]=0,W[P]=0,L[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:W,attributeDivisors:L,object:N,attributes:{},index:null}}function p(N,U,W,L){const P=s.attributes,z=U.attributes;let b=0;const I=W.getAttributes();for(const F in I)if(I[F].location>=0){const Z=P[F];let pe=z[F];if(pe===void 0&&(F==="instanceMatrix"&&N.instanceMatrix&&(pe=N.instanceMatrix),F==="instanceColor"&&N.instanceColor&&(pe=N.instanceColor)),Z===void 0||Z.attribute!==pe||pe&&Z.data!==pe.data)return!0;b++}return s.attributesNum!==b||s.index!==L}function m(N,U,W,L){const P={},z=U.attributes;let b=0;const I=W.getAttributes();for(const F in I)if(I[F].location>=0){let Z=z[F];Z===void 0&&(F==="instanceMatrix"&&N.instanceMatrix&&(Z=N.instanceMatrix),F==="instanceColor"&&N.instanceColor&&(Z=N.instanceColor));const pe={};pe.attribute=Z,Z&&Z.data&&(pe.data=Z.data),P[F]=pe,b++}s.attributes=P,s.attributesNum=b,s.index=L}function S(){const N=s.newAttributes;for(let U=0,W=N.length;U<W;U++)N[U]=0}function v(N){d(N,0)}function d(N,U){const W=s.newAttributes,L=s.enabledAttributes,P=s.attributeDivisors;W[N]=1,L[N]===0&&(n.enableVertexAttribArray(N),L[N]=1),P[N]!==U&&(n.vertexAttribDivisor(N,U),P[N]=U)}function g(){const N=s.newAttributes,U=s.enabledAttributes;for(let W=0,L=U.length;W<L;W++)U[W]!==N[W]&&(n.disableVertexAttribArray(W),U[W]=0)}function y(N,U,W,L,P,z,b){b===!0?n.vertexAttribIPointer(N,U,W,P,z):n.vertexAttribPointer(N,U,W,L,P,z)}function _(N,U,W,L){S();const P=L.attributes,z=W.getAttributes(),b=U.defaultAttributeValues;for(const I in z){const F=z[I];if(F.location>=0){let G=P[I];if(G===void 0&&(I==="instanceMatrix"&&N.instanceMatrix&&(G=N.instanceMatrix),I==="instanceColor"&&N.instanceColor&&(G=N.instanceColor)),G!==void 0){const Z=G.normalized,pe=G.itemSize,Ce=e.get(G);if(Ce===void 0)continue;const K=Ce.buffer,de=Ce.type,ye=Ce.bytesPerElement,we=de===n.INT||de===n.UNSIGNED_INT||G.gpuType===Zp;if(G.isInterleavedBufferAttribute){const ve=G.data,De=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,ft=G.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Ve=0;Ve<F.locationSize;Ve++)d(F.location+Ve,ve.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Ve=0;Ve<F.locationSize;Ve++)v(F.location+Ve);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Ve=0;Ve<F.locationSize;Ve++)y(F.location+Ve,pe/F.locationSize,de,Z,De*ye,(ft+pe/F.locationSize*Ve)*ye,we)}else{if(G.isInstancedBufferAttribute){for(let ve=0;ve<F.locationSize;ve++)d(F.location+ve,G.meshPerAttribute);N.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let ve=0;ve<F.locationSize;ve++)v(F.location+ve);n.bindBuffer(n.ARRAY_BUFFER,K);for(let ve=0;ve<F.locationSize;ve++)y(F.location+ve,pe/F.locationSize,de,Z,pe*ye,pe/F.locationSize*ve*ye,we)}}else if(b!==void 0){const Z=b[I];if(Z!==void 0)switch(Z.length){case 2:n.vertexAttrib2fv(F.location,Z);break;case 3:n.vertexAttrib3fv(F.location,Z);break;case 4:n.vertexAttrib4fv(F.location,Z);break;default:n.vertexAttrib1fv(F.location,Z)}}}}g()}function M(){D();for(const N in i){const U=i[N];for(const W in U){const L=U[W];for(const P in L){const z=L[P];for(const b in z)u(z[b].object),delete z[b];delete L[P]}}delete i[N]}}function E(N){if(i[N.id]===void 0)return;const U=i[N.id];for(const W in U){const L=U[W];for(const P in L){const z=L[P];for(const b in z)u(z[b].object),delete z[b];delete L[P]}}delete i[N.id]}function x(N){for(const U in i){const W=i[U];for(const L in W){const P=W[L];if(P[N.id]===void 0)continue;const z=P[N.id];for(const b in z)u(z[b].object),delete z[b];delete P[N.id]}}}function w(N){for(const U in i){const W=i[U],L=N.isInstancedMesh===!0?N.id:0,P=W[L];if(P!==void 0){for(const z in P){const b=P[z];for(const I in b)u(b[I].object),delete b[I];delete P[z]}delete W[L],Object.keys(W).length===0&&delete i[U]}}}function D(){R(),o=!0,s!==r&&(s=r,c(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:D,resetDefaultState:R,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:S,enableAttribute:v,disableUnusedAttributes:g}}function D2(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let p=0;p<u;p++)h+=c[p];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function U2(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(x){return!(x!==Zi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){const w=x===Vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==oi&&x!==zi&&!w&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(nt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:S,maxCubemapSize:v,maxAttributes:d,maxVertexUniforms:g,maxVaryings:y,maxFragmentUniforms:_,maxSamples:M,samples:E}}function F2(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new zr,a=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const p=f.length!==0||h||i!==0||r;return r=h,i=f.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,p){const m=f.clippingPlanes,S=f.clipIntersection,v=f.clipShadows,d=n.get(f);if(!r||m===null||m.length===0||s&&!v)s?u(null):c();else{const g=s?0:i,y=g*4;let _=d.clippingState||null;l.value=_,_=u(m,h,y,p);for(let M=0;M!==y;++M)_[M]=t[M];d.clippingState=_,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,p,m){const S=f!==null?f.length:0;let v=null;if(S!==0){if(v=l.value,m!==!0||v===null){const d=p+S*4,g=h.matrixWorldInverse;a.getNormalMatrix(g),(v===null||v.length<d)&&(v=new Float32Array(d));for(let y=0,_=p;y!==S;++y,_+=4)o.copy(f[y]).applyMatrix4(g,a),o.normal.toArray(v,_),v[_+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,v}}class mm extends Wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new O_(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Is(5,5,5),s=new Bn({name:"CubemapFromEquirect",uniforms:zo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Gn,blending:Es});s.uniforms.tEquirect.value=t;const o=new It(r,s),a=t.minFilter;return t.minFilter===Wr&&(t.minFilter=Jn),new Xd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const Sg=256,z2=3,O2=20,iy=256,ry=16,k2=3,B2=new k,H2=new Ge;class ul{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Xd(1,10,null),this._boxMesh=new It(new Is(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=B2}=s,l=this._renderer;this._setSize(o);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const f=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(H2));const v=new Xd(i,r,u);return v.position.copy(a),v.update(l,e),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=m,e.background=S,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Sg,I1(e))}_fromTexture(e,t){e.mapping===Lo||e.mapping===el?this._setSize(e.image.length===0?Sg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=wg(e,!1,!1),i=Math.log2(e)-z2;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=wg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Lo||e.mapping===el?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Eg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=G2(),this._integrationMaterial=V2());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/ry);for(let o=0;o<=i;o++){const a=ul.lodToRoughness(o,i);if(o>i-k2)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(iy*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=W2());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function wg(n,e,t){return new mm(n,{minFilter:Wr,generateMipmaps:e,type:Vn,colorSpace:mu,depthBuffer:t})}function yl(n,e,t){return new Bn({name:n,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:Gn,blending:Es,depthTest:!1,depthWrite:!1})}function G2(){return yl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${iy}u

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
	`)}function V2(){return yl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ry}},`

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
	`)}function W2(){return yl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${O2}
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
	`)}function Eg(){return yl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Tg(){return yl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function X2(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,p=!1){return h==null?null:p?o(h):s(h)}function s(h){if(h&&h.isTexture){const p=h.mapping;if(p===xh||p===_h)if(e.has(h)){const m=e.get(h).texture;return a(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const S=new mm(m.height);return S.fromEquirectangularTexture(n,h),e.set(h,S),h.addEventListener("dispose",c),a(S.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const p=h.mapping,m=p===xh||p===_h,S=p===Lo||p===el;if(m||S){let v=t.get(h);const d=v!==void 0?v.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return i===null&&(i=new ul(n)),v=m?i.fromEquirectangular(h,v):i.fromCubemap(h,v),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),v.texture;if(v!==void 0)return v.texture;{const g=h.image;return m&&g&&g.height>0||S&&g&&l(g)?(i===null&&(i=new ul(n)),v=m?i.fromEquirectangular(h):i.fromCubemap(h),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),h.addEventListener("dispose",u),v.texture):null}}}return h}function a(h,p){return p===xh?h.mapping=Lo:p===_h&&(h.mapping=el),h}function l(h){let p=0;const m=6;for(let S=0;S<m;S++)h[S]!==void 0&&p++;return p===m}function c(h){const p=h.target;p.removeEventListener("dispose",c);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(h){const p=h.target;p.removeEventListener("dispose",u);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function Y2(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Bc("WebGLRenderer: "+i+" extension not supported."),r}}}function q2(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const v in m.attributes)e.remove(m.attributes[v]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);const S=s.get(m);S&&(e.remove(S),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,S){return r[S.id]!==void 0||(S.addEventListener("dispose",a),r[S.id]=new WeakRef(S),o.register(S,S.id,S),t.memory.geometries++),S}function u(m){const S=m.attributes;for(const v in S)e.update(S[v],n.ARRAY_BUFFER)}function f(m){const S=m.index,v=m.attributes.position;let d=0;if(v===void 0)return;const g=S!==null?S.array.length:v.array.length/3-1,y=v.count>=65535?U_:D_,_=new y(Math.ceil(g/3)*6,1),M=_.array;if(S!==null){const x=S.array;d=S.version;for(let w=0,D=0;w<g;w+=3){const R=x[w+0],N=x[w+1],U=x[w+2];M[D++]=R,M[D++]=N,M[D++]=N,M[D++]=U,M[D++]=U,M[D++]=R}}else{d=v.version;for(let x=0,w=0;x<g;x+=3){const D=x+0,R=x+1,N=x+2;M[w++]=D,M[w++]=R,M[w++]=R,M[w++]=N,M[w++]=N,M[w++]=D}}_.version=d;const E=s.get(m);E&&e.remove(E),s.set(m,_)}function h(m){const S=s.get(m);if(S){const v=m.index;v!==null&&S.version<v.version&&f(m)}else f(m);return s.get(m)}function p(){for(const m in r){const S=r[m].deref();S!==void 0&&l(S)}}return{get:c,update:u,getWireframeAttribute:h,dispose:p}}function $2(n,e,t){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,h){n.drawElements(i,h,s,f*o),t.update(h,i,1)}function c(f,h,p){p!==0&&(n.drawElementsInstanced(i,h,s,f*o,p),t.update(h,i,p))}function u(f,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,f,0,p);let S=0;for(let v=0;v<p;v++)S+=h[v];t.update(S,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function K2(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:St("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Z2(n,e,t){const i=new WeakMap,r=new Xt;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let h=i.get(a);if(h===void 0||h.count!==f){let R=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",R)};var p=R;h!==void 0&&h.texture.dispose();const m=a.morphAttributes.position!==void 0,S=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let _=0;m===!0&&(_=1),S===!0&&(_=2),v===!0&&(_=3);let M=a.attributes.position.count*_,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const x=new Float32Array(M*E*4*f),w=new L_(x,M,E,f);w.type=zi,w.needsUpdate=!0;const D=_*4;for(let N=0;N<f;N++){const U=d[N],W=g[N],L=y[N],P=M*E*4*N;for(let z=0;z<U.count;z++){const b=z*D;m===!0&&(r.fromBufferAttribute(U,z),x[P+b+0]=r.x,x[P+b+1]=r.y,x[P+b+2]=r.z,x[P+b+3]=0),S===!0&&(r.fromBufferAttribute(W,z),x[P+b+4]=r.x,x[P+b+5]=r.y,x[P+b+6]=r.z,x[P+b+7]=0),v===!0&&(r.fromBufferAttribute(L,z),x[P+b+8]=r.x,x[P+b+9]=r.y,x[P+b+10]=r.z,x[P+b+11]=L.itemSize===4?r.w:1)}}h={count:f,texture:w,size:new me(M,E)},i.set(a,h),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];const S=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",S),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function J2(n,e,t,i,r){let s=new WeakMap;function o(c){const u=r.render.frame,f=c.geometry,h=e.get(c,f);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return h}function a(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}const Q2={[Wp]:"LINEAR_TONE_MAPPING",[Xp]:"REINHARD_TONE_MAPPING",[Yp]:"CINEON_TONE_MAPPING",[Bu]:"ACES_FILMIC_TONE_MAPPING",[$p]:"AGX_TONE_MAPPING",[Kp]:"NEUTRAL_TONE_MAPPING",[qp]:"CUSTOM_TONE_MAPPING"};function j2(n,e,t,i,r,s){const o=new Wn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,c=null;const u=new kt;u.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new st([0,2,0,0,2,0],2));const f=new J_({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new It(u,f),p=new pm(-1,1,1,-1,0,1);let m=null,S=null,v=!1,d,g=null,y=[],_=!1;this.setSize=function(M,E){o.setSize(M,E),a!==null&&a.setSize(M,E),l!==null&&l.setSize(M,E);for(let x=0;x<y.length;x++){const w=y[x];w.setSize&&w.setSize(M,E)}},this.setEffects=function(M){y=M,_=y.length>0&&y[0].isRenderPass===!0;const E=o.width,x=o.height;y.length>0&&a===null&&(a=new Wn(E,x,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),l=new Wn(E,x,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));const w=r===!0&&y.some(D=>D.needsDepthTexture===!0);w!==(o.depthTexture!==null)&&(w===!0&&c===null&&(c=new Do(E,x),s===!0&&(c.format=Xr,c.type=Io)),o.dispose(),o.depthTexture=w?c:null,o.resolveDepthBuffer=w,o.storeMultisampledDepthBuffer=w);for(let D=0;D<y.length;D++){const R=y[D];R.setSize&&R.setSize(E,x),w&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(M,E){if(v||M.toneMapping===gr&&y.length===0)return!1;if(g=E,E!==null){const x=E.width,w=E.height;(o.width!==x||o.height!==w)&&this.setSize(x,w)}return _===!1&&M.setRenderTarget(o),d=M.toneMapping,M.toneMapping=gr,!0},this.hasRenderPass=function(){return _},this.end=function(M,E){M.toneMapping=d,v=!0;let x=o,w=a;for(let D=0;D<y.length;D++){const R=y[D];R.enabled!==!1&&(R.render(M,w,x,E),R.needsSwap!==!1&&(x=w,w=w===a?l:a))}if(m!==M.outputColorSpace||S!==M.toneMapping){m=M.outputColorSpace,S=M.toneMapping,f.defines={},gt.getTransfer(m)===At&&(f.defines.SRGB_TRANSFER="");const D=Q2[S];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,M.setRenderTarget(g),M.render(h,p),g=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}const sy=new Mn,oy=new Do(1,1),ay=new k_(1),ly=new L_,cy=new B1,uy=new O_,Ag=[],bg=[],Rg=new Float32Array(16),Cg=new Float32Array(9),Pg=new Float32Array(4);function Yo(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Ag[r];if(s===void 0&&(s=new Float32Array(r),Ag[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function ln(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function cn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Vu(n,e){let t=bg[e];t===void 0&&(t=new Int32Array(e),bg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function eA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function tA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;n.uniform2fv(this.addr,e),cn(t,e)}}function nA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;n.uniform3fv(this.addr,e),cn(t,e)}}function iA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;n.uniform4fv(this.addr,e),cn(t,e)}}function rA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(ln(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,i))return;Pg.set(i),n.uniformMatrix2fv(this.addr,!1,Pg),cn(t,i)}}function sA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(ln(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,i))return;Cg.set(i),n.uniformMatrix3fv(this.addr,!1,Cg),cn(t,i)}}function oA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(ln(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,i))return;Rg.set(i),n.uniformMatrix4fv(this.addr,!1,Rg),cn(t,i)}}function aA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function lA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;n.uniform2iv(this.addr,e),cn(t,e)}}function cA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;n.uniform3iv(this.addr,e),cn(t,e)}}function uA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;n.uniform4iv(this.addr,e),cn(t,e)}}function hA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function fA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;n.uniform2uiv(this.addr,e),cn(t,e)}}function dA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;n.uniform3uiv(this.addr,e),cn(t,e)}}function pA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;n.uniform4uiv(this.addr,e),cn(t,e)}}function Wu(n){return n.version===0&&(n.compareFunction=C_,n.needsUpdate=!0),n}function mA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Wu(oy):s=sy,t.setTexture2D(e||s,r)}function gA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||cy,r)}function vA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Wu(ay):s=uy,t.setTextureCube(e||s,r)}function xA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||ly,r)}function _A(n){switch(n){case 5126:return eA;case 35664:return tA;case 35665:return nA;case 35666:return iA;case 35674:return rA;case 35675:return sA;case 35676:return oA;case 5124:case 35670:return aA;case 35667:case 35671:return lA;case 35668:case 35672:return cA;case 35669:case 35673:return uA;case 5125:return hA;case 36294:return fA;case 36295:return dA;case 36296:return pA;case 35678:case 36198:case 36298:case 36306:case 35682:return mA;case 35679:case 36299:case 36307:return gA;case 35680:case 36300:case 36308:case 36293:return vA;case 36289:case 36303:case 36311:case 36292:return xA}}function yA(n,e){n.uniform1fv(this.addr,e)}function MA(n,e){const t=Yo(e,this.size,2);n.uniform2fv(this.addr,t)}function SA(n,e){const t=Yo(e,this.size,3);n.uniform3fv(this.addr,t)}function wA(n,e){const t=Yo(e,this.size,4);n.uniform4fv(this.addr,t)}function EA(n,e){const t=Yo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function TA(n,e){const t=Yo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function AA(n,e){const t=Yo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function bA(n,e){n.uniform1iv(this.addr,e)}function RA(n,e){n.uniform2iv(this.addr,e)}function CA(n,e){n.uniform3iv(this.addr,e)}function PA(n,e){n.uniform4iv(this.addr,e)}function LA(n,e){n.uniform1uiv(this.addr,e)}function IA(n,e){n.uniform2uiv(this.addr,e)}function NA(n,e){n.uniform3uiv(this.addr,e)}function DA(n,e){n.uniform4uiv(this.addr,e)}function UA(n,e,t){const i=this.cache,r=e.length,s=Vu(t,r);ln(i,s)||(n.uniform1iv(this.addr,s),cn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Wu(oy):o=sy;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function FA(n,e,t){const i=this.cache,r=e.length,s=Vu(t,r);ln(i,s)||(n.uniform1iv(this.addr,s),cn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||cy,s[o])}function zA(n,e,t){const i=this.cache,r=e.length,s=Vu(t,r);ln(i,s)||(n.uniform1iv(this.addr,s),cn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Wu(ay):o=uy;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function OA(n,e,t){const i=this.cache,r=e.length,s=Vu(t,r);ln(i,s)||(n.uniform1iv(this.addr,s),cn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||ly,s[o])}function kA(n){switch(n){case 5126:return yA;case 35664:return MA;case 35665:return SA;case 35666:return wA;case 35674:return EA;case 35675:return TA;case 35676:return AA;case 5124:case 35670:return bA;case 35667:case 35671:return RA;case 35668:case 35672:return CA;case 35669:case 35673:return PA;case 5125:return LA;case 36294:return IA;case 36295:return NA;case 36296:return DA;case 35678:case 36198:case 36298:case 36306:case 35682:return UA;case 35679:case 36299:case 36307:return FA;case 35680:case 36300:case 36308:case 36293:return zA;case 36289:case 36303:case 36311:case 36292:return OA}}class BA{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=_A(t.type)}}class HA{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kA(t.type)}}class GA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const $h=/(\w+)(\])?(\[|\.)?/g;function Lg(n,e){n.seq.push(e),n.map[e.id]=e}function VA(n,e,t){const i=n.name,r=i.length;for($h.lastIndex=0;;){const s=$h.exec(i),o=$h.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Lg(t,c===void 0?new BA(a,n,e):new HA(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new GA(a),Lg(t,f)),t=f}}}class Hc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);VA(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Ig(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const WA=37297;let XA=0;function YA(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const Ng=new rt;function qA(n){gt._getMatrix(Ng,gt.workingColorSpace,n);const e=`mat3( ${Ng.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(n)){case gu:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Dg(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+YA(n.getShaderSource(e),a)}else return s}function $A(n,e){const t=qA(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const KA={[Wp]:"Linear",[Xp]:"Reinhard",[Yp]:"Cineon",[Bu]:"ACESFilmic",[$p]:"AgX",[Kp]:"Neutral",[qp]:"Custom"};function ZA(n,e){const t=KA[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const dc=new k;function JA(){gt.getLuminanceCoefficients(dc);const n=dc.x.toFixed(4),e=dc.y.toFixed(4),t=dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function QA(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_a).join(`
`)}function jA(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function eb(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function _a(n){return n!==""}function Ug(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Fg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const tb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yd(n){return n.replace(tb,nb)}function nb(n,e){const t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yd(t)}const ib=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zg(n){return n.replace(ib,rb)}function rb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Og(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const sb={[Dc]:"SHADOWMAP_TYPE_PCF",[va]:"SHADOWMAP_TYPE_VSM"};function ob(n){return sb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const ab={[el]:"ENVMAP_MODE_REFRACTION"};function lb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ab[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const cb={[ku]:"ENVMAP_BLENDING_MULTIPLY",[p1]:"ENVMAP_BLENDING_MIX",[m1]:"ENVMAP_BLENDING_ADD"};function ub(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":cb[n.combine]||"ENVMAP_BLENDING_NONE"}function hb(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=ob(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=lb(t),f=ub(t),h=QA(t),p=jA(s),m=r.createProgram();let S,v,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(_a).join(`
`),S.length>0&&(S+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(_a).join(`
`),v.length>0&&(v+=`
`)):(S=[Og(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_a).join(`
`),v=[Og(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gr?"#define TONE_MAPPING":"",t.toneMapping!==gr?ct.tonemapping_pars_fragment:"",t.toneMapping!==gr?ZA("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,$A("linearToOutputTexel",t.outputColorSpace),JA(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_a).join(`
`)),o=Yd(o),o=Ug(o,t),o=Fg(o,t),a=Yd(a),a=Ug(a,t),a=Fg(a,t),o=zg(o),a=zg(a),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,S=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,v=["#define varying in",t.glslVersion===k0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===k0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const g=d+S+o,y=d+v+a,_=Ig(r,r.VERTEX_SHADER,g),M=Ig(r,r.FRAGMENT_SHADER,y);r.attachShader(m,_),r.attachShader(m,M),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function E(R){if(n.debug.checkShaderErrors){const N=r.getProgramInfoLog(m)||"",U=r.getShaderInfoLog(_)||"",W=r.getShaderInfoLog(M)||"",L=N.trim(),P=U.trim(),z=W.trim();let b=!0,I=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(b=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,_,M);else{const F=Dg(r,_,"vertex"),G=Dg(r,M,"fragment");St("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+F+`
`+G)}else L!==""?nt("WebGLProgram: Program Info Log:",L):(P===""||z==="")&&(I=!1);I&&(R.diagnostics={runnable:b,programLog:L,vertexShader:{log:P,prefix:S},fragmentShader:{log:z,prefix:v}})}r.deleteShader(_),r.deleteShader(M),x=new Hc(r,m),w=eb(r,m)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(m,WA)),D},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=XA++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=M,this}let fb=0;class db{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new pb(e),t.set(e,i)),i}}class pb{constructor(e){this.id=fb++,this.code=e,this.usedTimes=0}}function mb(n){return n===Ls||n===du||n===pu}function gb(n,e,t,i,r,s){const o=new I_,a=new db,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,w,D,R,N,U){const W=R.fog,L=N.geometry,P=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,b=e.get(x.envMap||P,z),I=h[x.type];let F=i.precision;x.precision!==null&&(F=i.getMaxPrecision(x.precision),F!==x.precision&&nt("WebGLProgram.getParameters:",x.precision,"not supported, using",F,"instead."));const G=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Z=G!==void 0?G.length:0;let pe=0;L.morphAttributes.position!==void 0&&(pe=1),L.morphAttributes.normal!==void 0&&(pe=2),L.morphAttributes.color!==void 0&&(pe=3);let Ce,K,de,ye;if(I){const Se=$i[I];Ce=Se.vertexShader,K=Se.fragmentShader}else{Ce=x.vertexShader,K=x.fragmentShader;const Se=a.getVertexShaderStage(x),lt=a.getFragmentShaderStage(x);a.update(x,Se,lt),de=Se.id,ye=lt.id}const we=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),De=N.isInstancedMesh===!0,ft=N.isBatchedMesh===!0,Ve=!!x.map,je=!!x.matcap,Ke=!!b,se=Ke&&b.isPMREMTexture===!0,X=!!x.aoMap,J=!!x.lightMap,ee=!!x.bumpMap&&x.wireframe===!1,le=!!x.normalMap,ze=!!x.displacementMap,Ae=!!x.emissiveMap,Je=!!x.metalnessMap,Ze=!!x.roughnessMap,at=x.anisotropy>0,H=x.clearcoat>0,Tt=x.diffuseRoughness>0,Be=x.dispersion>0,ut=x.retroreflectivity>0,Re=x.iridescence>0,xt=x.sheen>0,ke=x.transmission>0,Qe=at&&!!x.anisotropyMap,C=H&&!!x.clearcoatMap,T=H&&!!x.clearcoatNormalMap,Q=H&&!!x.clearcoatRoughnessMap,fe=Tt&&!!x.diffuseRoughnessMap,ue=Re&&!!x.iridescenceMap,Me=Re&&!!x.iridescenceThicknessMap,ge=xt&&!!x.sheenColorMap,ie=xt&&!!x.sheenRoughnessMap,oe=!!x.specularMap,xe=!!x.specularColorMap,O=!!x.specularIntensityMap,ae=ke&&!!x.transmissionMap,re=ke&&!!x.thicknessMap,be=!!x.gradientMap,Ee=!!x.alphaMap,B=x.alphaTest>0,q=!!x.alphaHash,he=!!x.extensions;let $=gr;x.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&($=n.toneMapping);const _e=se?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,He={shaderID:I,shaderType:x.type,shaderName:x.name,vertexShader:Ce,fragmentShader:K,defines:x.defines,customVertexShaderID:de,customFragmentShaderID:ye,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:F,batching:ft,batchingColor:ft&&N._colorsTexture!==null,instancing:De,instancingColor:De&&N.instanceColor!==null,instancingMorph:De&&N.morphTexture!==null,outputColorSpace:we===null?n.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ve,matcap:je,envMap:Ke,envMapMode:Ke&&b.mapping,envMapPMREM:se,envMapMaxLod:se?_e.length-1:null,envMapSize:se?_e[0].width:null,aoMap:X,lightMap:J,bumpMap:ee,normalMap:le,displacementMap:ze,emissiveMap:Ae,normalMapObjectSpace:le&&x.normalMapType===_1,normalMapTangentSpace:le&&x.normalMapType===No,packedNormalMap:le&&x.normalMapType===No&&mb(x.normalMap.format),metalnessMap:Je,roughnessMap:Ze,anisotropy:at,anisotropyMap:Qe,clearcoat:H,clearcoatMap:C,clearcoatNormalMap:T,clearcoatRoughnessMap:Q,diffuseRoughness:Tt,diffuseRoughnessMap:fe,dispersion:Be,retroreflection:ut,iridescence:Re,iridescenceMap:ue,iridescenceThicknessMap:Me,sheen:xt,sheenColorMap:ge,sheenRoughnessMap:ie,specularMap:oe,specularColorMap:xe,specularIntensityMap:O,transmission:ke,transmissionMap:ae,thicknessMap:re,gradientMap:be,opaque:x.transparent===!1&&x.blending===Ia&&x.alphaToCoverage===!1,alphaMap:Ee,alphaTest:B,alphaHash:q,combine:x.combine,mapUv:Ve&&p(x.map.channel),aoMapUv:X&&p(x.aoMap.channel),lightMapUv:J&&p(x.lightMap.channel),bumpMapUv:ee&&p(x.bumpMap.channel),normalMapUv:le&&p(x.normalMap.channel),displacementMapUv:ze&&p(x.displacementMap.channel),emissiveMapUv:Ae&&p(x.emissiveMap.channel),metalnessMapUv:Je&&p(x.metalnessMap.channel),roughnessMapUv:Ze&&p(x.roughnessMap.channel),anisotropyMapUv:Qe&&p(x.anisotropyMap.channel),clearcoatMapUv:C&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:ie&&p(x.sheenRoughnessMap.channel),specularMapUv:oe&&p(x.specularMap.channel),specularColorMapUv:xe&&p(x.specularColorMap.channel),specularIntensityMapUv:O&&p(x.specularIntensityMap.channel),transmissionMapUv:ae&&p(x.transmissionMap.channel),thicknessMapUv:re&&p(x.thicknessMap.channel),alphaMapUv:Ee&&p(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(le||at),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(Ve||Ee),fog:!!W,useFog:x.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&le===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ve,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:pe,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:U.filter(Se=>Se.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:$,decodeVideoTexture:Ve&&x.map.isVideoTexture===!0&&gt.getTransfer(x.map.colorSpace)===At,decodeVideoTextureEmissive:Ae&&x.emissiveMap.isVideoTexture===!0&&gt.getTransfer(x.emissiveMap.colorSpace)===At,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===dn,flipSided:x.side===Gn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:he&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&x.extensions.multiDraw===!0||ft)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function S(x){const w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(const D in x.defines)w.push(D),w.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(v(w,x),d(w,x),w.push(n.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function v(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function d(x,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function g(x){const w=h[x.type];let D;if(w){const R=$i[w];D=cl.clone(R.uniforms)}else D=x.uniforms;return D}function y(x,w){let D=u.get(w);return D!==void 0?++D.usedTimes:(D=new hb(n,w,x,r),c.push(D),u.set(w,D)),D}function _(x){if(--x.usedTimes===0){const w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function M(x){a.remove(x)}function E(){a.dispose()}return{getParameters:m,getProgramCacheKey:S,getUniforms:g,acquireProgram:y,releaseProgram:_,releaseShaderCache:M,programs:c,dispose:E}}function vb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function xb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function kg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Bg(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function a(h,p,m,S,v,d){let g=n[e];return g===void 0?(g={id:h.id,object:h,geometry:p,material:m,materialVariant:o(h),groupOrder:S,renderOrder:h.renderOrder,z:v,group:d},n[e]=g):(g.id=h.id,g.object=h,g.geometry=p,g.material=m,g.materialVariant=o(h),g.groupOrder=S,g.renderOrder=h.renderOrder,g.z=v,g.group=d),e++,g}function l(h,p,m,S,v,d,g){g.reversedDepth===!0&&(v=-v);const y=a(h,p,m,S,v,d);m.transmission>0?i.push(y):m.transparent===!0?r.push(y):t.push(y)}function c(h,p,m,S,v,d){const g=a(h,p,m,S,v,d);m.transmission>0?i.unshift(g):m.transparent===!0?r.unshift(g):t.unshift(g)}function u(h,p){t.length>1&&t.sort(h||xb),i.length>1&&i.sort(p||kg),r.length>1&&r.sort(p||kg)}function f(){for(let h=e,p=n.length;h<p;h++){const m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:f,sort:u}}function _b(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Bg,n.set(i,[o])):r>=s.length?(o=new Bg,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function yb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new Ge};break;case"SpotLight":t={position:new k,direction:new k,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new k,halfWidth:new k,halfHeight:new k};break}return n[e.id]=t,t}}}function Mb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Sb=0;function wb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Eb(n){const e=new yb,t=Mb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);const r=new k,s=new wt,o=new wt;function a(c){let u=0,f=0,h=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let p=0,m=0,S=0,v=0,d=0,g=0,y=0,_=0,M=0,E=0,x=0,w=0,D=0,R=0;c.sort(wb);for(let U=0,W=c.length;U<W;U++){const L=c[U],P=L.color,z=L.intensity,b=L.distance;let I=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ls?I=L.shadow.map.texture:I=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=P.r*z,f+=P.g*z,h+=P.b*z;else if(L.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(L.sh.coefficients[F],z);R++}else if(L.isSunLight){const F=e.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const G=L.shadow,Z=t.get(L);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[m]=Z,i.sunShadowMap[m]=I;const pe=G.getViewportCount();for(let Ce=0;Ce<pe;Ce++)i.sunShadowMatrix[S+Ce]=G.getMatrix(Ce),i.sunShadowCascade[S+Ce]=G._cascadeData[Ce];S+=pe,m++}i.sun[p]=F,p++}else if(L.isDirectionalLight){const F=e.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const G=L.shadow,Z=t.get(L);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,i.directionalShadow[v]=Z,i.directionalShadowMap[v]=I,i.directionalShadowMatrix[v]=L.shadow.matrix,M++}i.directional[v]=F,v++}else if(L.isSpotLight){const F=e.get(L);F.position.setFromMatrixPosition(L.matrixWorld),F.color.copy(P).multiplyScalar(z),F.distance=b,F.coneCos=Math.cos(L.angle),F.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),F.decay=L.decay,i.spot[g]=F;const G=L.shadow;if(L.map&&(i.spotLightMap[w]=L.map,w++,G.updateMatrices(L),L.castShadow&&D++),i.spotLightMatrix[g]=G.matrix,L.castShadow){const Z=t.get(L);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,i.spotShadow[g]=Z,i.spotShadowMap[g]=I,x++}g++}else if(L.isRectAreaLight){const F=e.get(L);F.color.copy(P).multiplyScalar(z),F.halfWidth.set(L.width*.5,0,0),F.halfHeight.set(0,L.height*.5,0),i.rectArea[y]=F,y++}else if(L.isPointLight){const F=e.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),F.distance=L.distance,F.decay=L.decay,L.castShadow){const G=L.shadow,Z=t.get(L);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,Z.shadowCameraNear=G.camera.near,Z.shadowCameraFar=G.camera.far,i.pointShadow[d]=Z,i.pointShadowMap[d]=I,i.pointShadowMatrix[d]=L.shadow.matrix,E++}i.point[d]=F,d++}else if(L.isHemisphereLight){const F=e.get(L);F.skyColor.copy(L.color).multiplyScalar(z),F.groundColor.copy(L.groundColor).multiplyScalar(z),i.hemi[_]=F,_++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ue.LTC_FLOAT_1,i.rectAreaLTC2=Ue.LTC_FLOAT_2):(i.rectAreaLTC1=Ue.LTC_HALF_1,i.rectAreaLTC2=Ue.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;const N=i.hash;(N.sunLength!==p||N.directionalLength!==v||N.pointLength!==d||N.spotLength!==g||N.rectAreaLength!==y||N.hemiLength!==_||N.numSunShadows!==m||N.numDirectionalShadows!==M||N.numPointShadows!==E||N.numSpotShadows!==x||N.numSpotMaps!==w||N.numLightProbes!==R)&&(i.sun.length=p,i.directional.length=v,i.spot.length=g,i.rectArea.length=y,i.point.length=d,i.hemi.length=_,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+w-D,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=R,N.sunLength=p,N.directionalLength=v,N.pointLength=d,N.spotLength=g,N.rectAreaLength=y,N.hemiLength=_,N.numSunShadows=m,N.numDirectionalShadows=M,N.numPointShadows=E,N.numSpotShadows=x,N.numSpotMaps=w,N.numLightProbes=R,i.version=Sb++)}function l(c,u){let f=0,h=0,p=0,m=0,S=0,v=0;const d=u.matrixWorldInverse;for(let g=0,y=c.length;g<y;g++){const _=c[g];if(_.isSunLight){const M=i.sun[f];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(d),f++}else if(_.isDirectionalLight){const M=i.directional[h];M.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(d),h++}else if(_.isSpotLight){const M=i.spot[m];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(d),M.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(d),m++}else if(_.isRectAreaLight){const M=i.rectArea[S];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(d),o.identity(),s.copy(_.matrixWorld),s.premultiply(d),o.extractRotation(s),M.halfWidth.set(_.width*.5,0,0),M.halfHeight.set(0,_.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),S++}else if(_.isPointLight){const M=i.point[p];M.position.setFromMatrixPosition(_.matrixWorld),M.position.applyMatrix4(d),p++}else if(_.isHemisphereLight){const M=i.hemi[v];M.direction.setFromMatrixPosition(_.matrixWorld),M.direction.transformDirection(d),v++}}}return{setup:a,setupView:l,state:i}}function Hg(n){const e=new Eb(n),t=[],i=[],r=[];function s(f){u.camera=f,t.length=0,i.length=0,r.length=0}function o(f){f.isLightProbeGrid?r.push(f):t.push(f)}function a(f){i.push(f)}function l(){e.setup(t),r.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){e.setupView(t,f)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Tb(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Hg(n),e.set(r,[a])):s>=o.length?(a=new Hg(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const Ab=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bb=`uniform sampler2D shadow_pass;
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
}`,Rb=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Cb=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Gg=new wt,la=new k,Kh=new k;function Pb(n,e,t){let i=new sl;const r=new me,s=new me,o=new Xt,a=new Q_,l=new Gw,c={},u=t.maxTextureSize,f={[Ps]:Gn,[Gn]:Ps,[dn]:dn},h=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:Ab,fragmentShader:bb}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const m=new kt;m.setAttribute("position",new Sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new It(m,h),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dc;let d=this.type;this.render=function(E,x,w){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||E.length===0)return;this.type===v_&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Dc);const D=n.getRenderTarget(),R=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Es),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const W=d!==this.type;W&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(P=>P.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,P=E.length;L<P;L++){const z=E[L],b=z.shadow;if(b===void 0){nt("WebGLShadowMap:",z,"has no shadow.");continue}if(b.autoUpdate===!1&&b.needsUpdate===!1)continue;r.copy(b.mapSize);const I=b.getFrameExtents();r.multiply(I),s.copy(b.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/I.x),r.x=s.x*I.x,b.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/I.y),r.y=s.y*I.y,b.mapSize.y=s.y));const F=n.state.buffers.depth.getReversed();if(b.camera._reversedDepth=F,b.map===null||W===!0){if(b.map!==null&&(b.map.depthTexture!==null&&(b.map.depthTexture.dispose(),b.map.depthTexture=null),b.map.dispose()),this.type===va){if(z.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}b.map=new Wn(r.x,r.y,{format:Ls,type:Vn,minFilter:Jn,magFilter:Jn,generateMipmaps:!1}),b.map.texture.name=z.name+".shadowMap",b.map.depthTexture=new Do(r.x,r.y,zi),b.map.depthTexture.name=z.name+".shadowMapDepth",b.map.depthTexture.format=ns,b.map.depthTexture.compareFunction=null,b.map.depthTexture.minFilter=_n,b.map.depthTexture.magFilter=_n}else z.isPointLight?(b.map=new mm(r.x),b.map.depthTexture=new k_(r.x,ji)):(b.map=new Wn(r.x,r.y),b.map.depthTexture=new Do(r.x,r.y,ji)),b.map.depthTexture.name=z.name+".shadowMap",b.map.depthTexture.format=ns,this.type===Dc?(b.map.depthTexture.compareFunction=F?R_:b_,b.map.depthTexture.minFilter=Jn,b.map.depthTexture.magFilter=Jn):(b.map.depthTexture.compareFunction=null,b.map.depthTexture.minFilter=_n,b.map.depthTexture.magFilter=_n);b.camera.updateProjectionMatrix()}b.map.isWebGLCubeRenderTarget!==!0&&(b.map.width!==r.x||b.map.height!==r.y)&&b.map.setSize(r.x,r.y);const G=b.map.isWebGLCubeRenderTarget?6:b.getViewportCount();z.isPointLight!==!0&&b.updateMatrices(z,w);const Z=b.camera.layers.mask&4294967294?b.camera.layers:w.layers;for(let pe=0;pe<G;pe++){const Ce=b.getCamera(pe);if(z.isPointLight){const K=b.camera,de=b.matrix,ye=z.distance||K.far;ye!==K.far&&(K.far=ye,K.updateProjectionMatrix()),la.setFromMatrixPosition(z.matrixWorld),K.position.copy(la),Kh.copy(K.position),Kh.add(Rb[pe]),K.up.copy(Cb[pe]),K.lookAt(Kh),K.updateMatrixWorld(),de.makeTranslation(-la.x,-la.y,-la.z),Gg.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),b._frustum.setFromProjectionMatrix(Gg,K.coordinateSystem,K.reversedDepth)}if(b.map.isWebGLCubeRenderTarget)n.setRenderTarget(b.map,pe),n.clear();else{pe===0&&(n.setRenderTarget(b.map),n.clear());const K=b.getViewport(pe);o.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),U.viewport(o)}i=b.getFrustum(pe),_(x,w,Ce,z,Z,this.type)}b.isPointLightShadow!==!0&&this.type===va&&g(b,w),b.needsUpdate=!1}d=this.type,v.needsUpdate=!1,n.setRenderTarget(D,R,N)};function g(E,x){const w=e.update(S);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new Wn(r.x,r.y,{format:Ls,type:Vn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(x,null,w,h,S,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(x,null,w,p,S,null)}function y(E,x,w,D){let R=null;const N=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)R=N;else if(R=w.isPointLight===!0?l:a,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const U=R.uuid,W=x.uuid;let L=c[U];L===void 0&&(L={},c[U]=L);let P=L[W];P===void 0&&(P=R.clone(),L[W]=P,x.addEventListener("dispose",M)),R=P}if(R.visible=x.visible,R.wireframe=x.wireframe,D===va?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:f[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const U=n.properties.get(R);U.light=w}return R}function _(E,x,w,D,R,N){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&N===va)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);const L=e.update(E),P=E.material;if(Array.isArray(P)){const z=L.groups;for(let b=0,I=z.length;b<I;b++){const F=z[b],G=P[F.materialIndex];if(G&&G.visible){const Z=y(E,G,D,N);E.onBeforeShadow(n,E,x,w,L,Z,F),n.renderBufferDirect(w,null,L,Z,E,F),E.onAfterShadow(n,E,x,w,L,Z,F)}}}else if(P.visible){const z=y(E,P,D,N);E.onBeforeShadow(n,E,x,w,L,z,null),n.renderBufferDirect(w,null,L,z,E,null),E.onAfterShadow(n,E,x,w,L,z,null)}}const W=E.children;for(let L=0,P=W.length;L<P;L++)_(W[L],x,w,D,R,N)}function M(E){E.target.removeEventListener("dispose",M);for(const w in c){const D=c[w],R=E.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function Lb(n,e){function t(){let O=!1;const ae=new Xt;let re=null;const be=new Xt(0,0,0,0);return{setMask:function(Ee){re!==Ee&&!O&&(n.colorMask(Ee,Ee,Ee,Ee),re=Ee)},setLocked:function(Ee){O=Ee},setClear:function(Ee,B,q,he,$){$===!0&&(Ee*=he,B*=he,q*=he),ae.set(Ee,B,q,he),be.equals(ae)===!1&&(n.clearColor(Ee,B,q,he),be.copy(ae))},reset:function(){O=!1,re=null,be.set(-1,0,0,0)}}}function i(){let O=!1,ae=!1,re=null,be=null,Ee=null;return{setReversed:function(B){if(ae!==B){const q=e.get("EXT_clip_control");B?q.clipControlEXT(q.LOWER_LEFT_EXT,q.ZERO_TO_ONE_EXT):q.clipControlEXT(q.LOWER_LEFT_EXT,q.NEGATIVE_ONE_TO_ONE_EXT),ae=B;const he=Ee;Ee=null,this.setClear(he)}},getReversed:function(){return ae},setTest:function(B){B?ve(n.DEPTH_TEST):De(n.DEPTH_TEST)},setMask:function(B){re!==B&&!O&&(n.depthMask(B),re=B)},setFunc:function(B){if(ae&&(B=P1[B]),be!==B){switch(B){case id:n.depthFunc(n.NEVER);break;case rd:n.depthFunc(n.ALWAYS);break;case sd:n.depthFunc(n.LESS);break;case ja:n.depthFunc(n.LEQUAL);break;case od:n.depthFunc(n.EQUAL);break;case ad:n.depthFunc(n.GEQUAL);break;case ld:n.depthFunc(n.GREATER);break;case cd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=B}},setLocked:function(B){O=B},setClear:function(B){Ee!==B&&(Ee=B,ae&&(B=1-B),n.clearDepth(B))},reset:function(){O=!1,re=null,be=null,Ee=null,ae=!1}}}function r(){let O=!1,ae=null,re=null,be=null,Ee=null,B=null,q=null,he=null,$=null;return{setTest:function(_e){O||(_e?ve(n.STENCIL_TEST):De(n.STENCIL_TEST))},setMask:function(_e){ae!==_e&&!O&&(n.stencilMask(_e),ae=_e)},setFunc:function(_e,He,Se){(re!==_e||be!==He||Ee!==Se)&&(n.stencilFunc(_e,He,Se),re=_e,be=He,Ee=Se)},setOp:function(_e,He,Se){(B!==_e||q!==He||he!==Se)&&(n.stencilOp(_e,He,Se),B=_e,q=He,he=Se)},setLocked:function(_e){O=_e},setClear:function(_e){$!==_e&&(n.clearStencil(_e),$=_e)},reset:function(){O=!1,ae=null,re=null,be=null,Ee=null,B=null,q=null,he=null,$=null}}}const s=new t,o=new i,a=new r;let l={};const c=new WeakMap;let u={},f={},h={},p=new WeakMap,m=[],S=null,v=!1,d=null,g=null,y=null,_=null,M=null,E=null,x=null,w=new Ge(0,0,0),D=0,R=!1,N=null,U=null,W=null,L=null,P=null;const z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let b=!1,I=0;const F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(I=parseFloat(/^WebGL (\d)/.exec(F)[1]),b=I>=1):F.indexOf("OpenGL ES")!==-1&&(I=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),b=I>=2);let G=null,Z={};const pe=n.getParameter(n.SCISSOR_BOX),Ce=n.getParameter(n.VIEWPORT),K=new Xt().fromArray(pe),de=new Xt().fromArray(Ce);function ye(O,ae,re,be){const Ee=new Uint8Array(4),B=n.createTexture();n.bindTexture(O,B),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let q=0;q<re;q++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(ae,0,n.RGBA,1,1,be,0,n.RGBA,n.UNSIGNED_BYTE,Ee):n.texImage2D(ae+q,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ee);return B}const we={};we[n.TEXTURE_2D]=ye(n.TEXTURE_2D,n.TEXTURE_2D,1),we[n.TEXTURE_CUBE_MAP]=ye(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[n.TEXTURE_2D_ARRAY]=ye(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),we[n.TEXTURE_3D]=ye(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ve(n.DEPTH_TEST),o.setFunc(ja),ee(!1),le(F0),ve(n.CULL_FACE),X(Es);function ve(O){u[O]!==!0&&(n.enable(O),u[O]=!0)}function De(O){u[O]!==!1&&(n.disable(O),u[O]=!1)}function ft(O,ae){return h[O]!==ae?(n.bindFramebuffer(O,ae),h[O]=ae,O===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ae),O===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ae),!0):!1}function Ve(O,ae){let re=m,be=!1;if(O){re=p.get(ae),re===void 0&&(re=[],p.set(ae,re));const Ee=O.textures;if(re.length!==Ee.length||re[0]!==n.COLOR_ATTACHMENT0){for(let B=0,q=Ee.length;B<q;B++)re[B]=n.COLOR_ATTACHMENT0+B;re.length=Ee.length,be=!0}}else re[0]!==n.BACK&&(re[0]=n.BACK,be=!0);be&&n.drawBuffers(re)}function je(O){return S!==O?(n.useProgram(O),S=O,!0):!1}const Ke={[eo]:n.FUNC_ADD,[JS]:n.FUNC_SUBTRACT,[QS]:n.FUNC_REVERSE_SUBTRACT};Ke[jS]=n.MIN,Ke[e1]=n.MAX;const se={[t1]:n.ZERO,[n1]:n.ONE,[i1]:n.SRC_COLOR,[x_]:n.SRC_ALPHA,[c1]:n.SRC_ALPHA_SATURATE,[a1]:n.DST_COLOR,[s1]:n.DST_ALPHA,[r1]:n.ONE_MINUS_SRC_COLOR,[__]:n.ONE_MINUS_SRC_ALPHA,[l1]:n.ONE_MINUS_DST_COLOR,[o1]:n.ONE_MINUS_DST_ALPHA,[u1]:n.CONSTANT_COLOR,[h1]:n.ONE_MINUS_CONSTANT_COLOR,[f1]:n.CONSTANT_ALPHA,[d1]:n.ONE_MINUS_CONSTANT_ALPHA};function X(O,ae,re,be,Ee,B,q,he,$,_e){if(O===Es){v===!0&&(De(n.BLEND),v=!1);return}if(v===!1&&(ve(n.BLEND),v=!0),O!==ZS){if(O!==d||_e!==R){if((g!==eo||M!==eo)&&(n.blendEquation(n.FUNC_ADD),g=eo,M=eo),_e)switch(O){case Ia:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ti:n.blendFunc(n.ONE,n.ONE);break;case z0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case O0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:St("WebGLState: Invalid blending: ",O);break}else switch(O){case Ia:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ti:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case z0:St("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case O0:St("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:St("WebGLState: Invalid blending: ",O);break}y=null,_=null,E=null,x=null,w.set(0,0,0),D=0,d=O,R=_e}return}Ee=Ee||ae,B=B||re,q=q||be,(ae!==g||Ee!==M)&&(n.blendEquationSeparate(Ke[ae],Ke[Ee]),g=ae,M=Ee),(re!==y||be!==_||B!==E||q!==x)&&(n.blendFuncSeparate(se[re],se[be],se[B],se[q]),y=re,_=be,E=B,x=q),(he.equals(w)===!1||$!==D)&&(n.blendColor(he.r,he.g,he.b,$),w.copy(he),D=$),d=O,R=!1}function J(O,ae){O.side===dn?De(n.CULL_FACE):ve(n.CULL_FACE);let re=O.side===Gn;ae&&(re=!re),ee(re),O.blending===Ia&&O.transparent===!1?X(Es):X(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);const be=O.stencilWrite;a.setTest(be),be&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ae(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ve(n.SAMPLE_ALPHA_TO_COVERAGE):De(n.SAMPLE_ALPHA_TO_COVERAGE)}function ee(O){N!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),N=O)}function le(O){O!==$S?(ve(n.CULL_FACE),O!==U&&(O===F0?n.cullFace(n.BACK):O===KS?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):De(n.CULL_FACE),U=O}function ze(O){O!==W&&(b&&n.lineWidth(O),W=O)}function Ae(O,ae,re){O?(ve(n.POLYGON_OFFSET_FILL),(L!==ae||P!==re)&&(L=ae,P=re,o.getReversed()&&(ae=-ae,re=-re),n.polygonOffset(ae,re))):De(n.POLYGON_OFFSET_FILL)}function Je(O){O?ve(n.SCISSOR_TEST):De(n.SCISSOR_TEST)}function Ze(O){O===void 0&&(O=n.TEXTURE0+z-1),G!==O&&(n.activeTexture(O),G=O)}function at(O,ae,re){re===void 0&&(G===null?re=n.TEXTURE0+z-1:re=G);let be=Z[re];be===void 0&&(be={type:void 0,texture:void 0},Z[re]=be),(be.type!==O||be.texture!==ae)&&(G!==re&&(n.activeTexture(re),G=re),n.bindTexture(O,ae||we[O]),be.type=O,be.texture=ae)}function H(){const O=Z[G];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Tt(){try{n.compressedTexImage2D(...arguments)}catch(O){St("WebGLState:",O)}}function Be(){try{n.compressedTexImage3D(...arguments)}catch(O){St("WebGLState:",O)}}function ut(){try{n.texSubImage2D(...arguments)}catch(O){St("WebGLState:",O)}}function Re(){try{n.texSubImage3D(...arguments)}catch(O){St("WebGLState:",O)}}function xt(){try{n.compressedTexSubImage2D(...arguments)}catch(O){St("WebGLState:",O)}}function ke(){try{n.compressedTexSubImage3D(...arguments)}catch(O){St("WebGLState:",O)}}function Qe(){try{n.texStorage2D(...arguments)}catch(O){St("WebGLState:",O)}}function C(){try{n.texStorage3D(...arguments)}catch(O){St("WebGLState:",O)}}function T(){try{n.texImage2D(...arguments)}catch(O){St("WebGLState:",O)}}function Q(){try{n.texImage3D(...arguments)}catch(O){St("WebGLState:",O)}}function fe(O){return f[O]!==void 0?f[O]:n.getParameter(O)}function ue(O,ae){f[O]!==ae&&(n.pixelStorei(O,ae),f[O]=ae)}function Me(O){K.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),K.copy(O))}function ge(O){de.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),de.copy(O))}function ie(O,ae){let re=c.get(ae);re===void 0&&(re=new WeakMap,c.set(ae,re));let be=re.get(O);be===void 0&&(be=n.getUniformBlockIndex(ae,O.name),n.uniformBlockBinding(ae,be,be),re.set(O,be))}function oe(O,ae,re){const Ee=c.get(ae).get(O);l[Ee]!==re&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ee,re),l[Ee]=re)}function xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},G=null,Z={},h={},l={},p=new WeakMap,m=[],S=null,v=!1,d=null,g=null,y=null,_=null,M=null,E=null,x=null,w=new Ge(0,0,0),D=0,R=!1,N=null,U=null,W=null,L=null,P=null,K.set(0,0,n.canvas.width,n.canvas.height),de.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ve,disable:De,bindFramebuffer:ft,drawBuffers:Ve,useProgram:je,setBlending:X,setMaterial:J,setFlipSided:ee,setCullFace:le,setLineWidth:ze,setPolygonOffset:Ae,setScissorTest:Je,activeTexture:Ze,bindTexture:at,unbindTexture:H,compressedTexImage2D:Tt,compressedTexImage3D:Be,texImage2D:T,texImage3D:Q,pixelStorei:ue,getParameter:fe,updateUBOMapping:ie,uniformBlockBinding:oe,texStorage2D:Qe,texStorage3D:C,texSubImage2D:ut,texSubImage3D:Re,compressedTexSubImage2D:xt,compressedTexSubImage3D:ke,scissor:Me,viewport:ge,reset:xe}}function Ib(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,u=new WeakMap,f=new Set;let h;const p=new WeakMap,m=new Set,S=new FinalizationRegistry(C=>m.delete(C));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(C,T){return v?new OffscreenCanvas(C,T):vu("canvas")}function g(C,T,Q){let fe=1;const ue=Qe(C);if((ue.width>Q||ue.height>Q)&&(fe=Q/Math.max(ue.width,ue.height)),fe<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Me=Math.floor(fe*ue.width),ge=Math.floor(fe*ue.height);h===void 0&&(h=d(Me,ge));const ie=T?d(Me,ge):h;return ie.width=Me,ie.height=ge,ie.getContext("2d").drawImage(C,0,0,Me,ge),nt("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+Me+"x"+ge+")."),ie}else return"data"in C&&nt("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),C;return C}function y(C){return C.generateMipmaps}function _(C){n.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(C,T,Q,fe,ue,Me=!1){if(C!==null){if(n[C]!==void 0)return n[C];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ge;fe&&(ge=e.get("EXT_texture_norm16"),ge||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=T;if(T===n.RED&&(Q===n.FLOAT&&(ie=n.R32F),Q===n.HALF_FLOAT&&(ie=n.R16F),Q===n.UNSIGNED_BYTE&&(ie=n.R8),Q===n.UNSIGNED_SHORT&&ge&&(ie=ge.R16_EXT),Q===n.SHORT&&ge&&(ie=ge.R16_SNORM_EXT)),T===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(ie=n.R8UI),Q===n.UNSIGNED_SHORT&&(ie=n.R16UI),Q===n.UNSIGNED_INT&&(ie=n.R32UI),Q===n.BYTE&&(ie=n.R8I),Q===n.SHORT&&(ie=n.R16I),Q===n.INT&&(ie=n.R32I)),T===n.RG&&(Q===n.FLOAT&&(ie=n.RG32F),Q===n.HALF_FLOAT&&(ie=n.RG16F),Q===n.UNSIGNED_BYTE&&(ie=n.RG8),Q===n.UNSIGNED_SHORT&&ge&&(ie=ge.RG16_EXT),Q===n.SHORT&&ge&&(ie=ge.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(ie=n.RG8UI),Q===n.UNSIGNED_SHORT&&(ie=n.RG16UI),Q===n.UNSIGNED_INT&&(ie=n.RG32UI),Q===n.BYTE&&(ie=n.RG8I),Q===n.SHORT&&(ie=n.RG16I),Q===n.INT&&(ie=n.RG32I)),T===n.RGB_INTEGER&&(Q===n.UNSIGNED_BYTE&&(ie=n.RGB8UI),Q===n.UNSIGNED_SHORT&&(ie=n.RGB16UI),Q===n.UNSIGNED_INT&&(ie=n.RGB32UI),Q===n.BYTE&&(ie=n.RGB8I),Q===n.SHORT&&(ie=n.RGB16I),Q===n.INT&&(ie=n.RGB32I)),T===n.RGBA_INTEGER&&(Q===n.UNSIGNED_BYTE&&(ie=n.RGBA8UI),Q===n.UNSIGNED_SHORT&&(ie=n.RGBA16UI),Q===n.UNSIGNED_INT&&(ie=n.RGBA32UI),Q===n.BYTE&&(ie=n.RGBA8I),Q===n.SHORT&&(ie=n.RGBA16I),Q===n.INT&&(ie=n.RGBA32I)),T===n.RGB&&(Q===n.UNSIGNED_SHORT&&ge&&(ie=ge.RGB16_EXT),Q===n.SHORT&&ge&&(ie=ge.RGB16_SNORM_EXT),Q===n.UNSIGNED_INT_5_9_9_9_REV&&(ie=n.RGB9_E5),Q===n.UNSIGNED_INT_10F_11F_11F_REV&&(ie=n.R11F_G11F_B10F)),T===n.RGBA){const oe=Me?gu:gt.getTransfer(ue);Q===n.FLOAT&&(ie=n.RGBA32F),Q===n.HALF_FLOAT&&(ie=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(ie=oe===At?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT&&ge&&(ie=ge.RGBA16_EXT),Q===n.SHORT&&ge&&(ie=ge.RGBA16_SNORM_EXT),Q===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function x(C,T){let Q;return C?T===null||T===ji||T===Io?Q=n.DEPTH24_STENCIL8:T===zi?Q=n.DEPTH32F_STENCIL8:T===nl&&(Q=n.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ji||T===Io?Q=n.DEPTH_COMPONENT24:T===zi?Q=n.DEPTH_COMPONENT32F:T===nl&&(Q=n.DEPTH_COMPONENT16),Q}function w(C,T){return y(C)===!0||C.isFramebufferTexture&&C.minFilter!==_n&&C.minFilter!==Jn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function D(C){const T=new WeakRef(C);i.get(C).__ref=T,m.add(T),S.register(C,T,T)}function R(C){const T=i.get(C).__ref;T!==void 0&&(m.delete(T),S.unregister(T))}function N(C){W(C.target)}function U(C){L(C.target)}function W(C){C.removeEventListener("dispose",N),R(C),z(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&f.delete(C)}function L(C){C.removeEventListener("dispose",U),R(C),I(C)}function P(){for(const C of m){const T=C.deref();T!==void 0&&(T.isRenderTarget===!0?L(T):W(T))}m.clear(),f.clear()}function z(C){const T=i.get(C);if(T.__webglInit===void 0)return;const Q=C.source,fe=p.get(Q);if(fe){const ue=fe[T.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&b(C),Object.keys(fe).length===0&&p.delete(Q)}i.remove(C)}function b(C){const T=i.get(C);n.deleteTexture(T.__webglTexture);const Q=C.source,fe=p.get(Q);delete fe[T.__cacheKey],o.memory.textures--}function I(C){const T=i.get(C);T.__depthDisposeCallback&&T.__depthDisposeCallback();const Q=C.depthTexture;if(Q&&Q.renderTarget===C&&W(Q),C.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(T.__webglFramebuffer[ue]))for(let Me=0;Me<T.__webglFramebuffer[ue].length;Me++)n.deleteFramebuffer(T.__webglFramebuffer[ue][Me]);else n.deleteFramebuffer(T.__webglFramebuffer[ue]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ue])}else{if(Array.isArray(T.__webglFramebuffer))for(let ue=0;ue<T.__webglFramebuffer.length;ue++)n.deleteFramebuffer(T.__webglFramebuffer[ue]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ue=0;ue<T.__webglColorRenderbuffer.length;ue++)T.__webglColorRenderbuffer[ue]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ue]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const fe=C.textures;for(let ue=0,Me=fe.length;ue<Me;ue++){const ge=i.get(fe[ue]);ge.__webglTexture&&(n.deleteTexture(ge.__webglTexture),o.memory.textures--),i.remove(fe[ue])}i.remove(C)}let F=0;function G(){F=0}function Z(){return F}function pe(C){F=C}function Ce(){const C=F;return C>=r.maxTextures&&nt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),F+=1,C}function K(C){const T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.mipmapsAutoUpdate),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function de(C,T){const Q=i.get(C);if(C.isVideoTexture&&xt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&Q.__version!==C.version){const fe=C.image;if(fe===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{J(Q,C,T);return}}else C.isExternalTexture&&(Q.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+T)}function ye(C,T){const Q=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Q.__version!==C.version){J(Q,C,T);return}else C.isExternalTexture&&(Q.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+T)}function we(C,T){const Q=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&Q.__version!==C.version){J(Q,C,T);return}t.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+T)}function ve(C,T){const Q=i.get(C);if(C.version>0&&Q.__version!==C.version){ee(Q,C,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+T)}const De={[tl]:n.REPEAT,[pr]:n.CLAMP_TO_EDGE,[ud]:n.MIRRORED_REPEAT},ft={[_n]:n.NEAREST,[g1]:n.NEAREST_MIPMAP_NEAREST,[Hl]:n.NEAREST_MIPMAP_LINEAR,[Jn]:n.LINEAR,[yh]:n.LINEAR_MIPMAP_NEAREST,[Wr]:n.LINEAR_MIPMAP_LINEAR},Ve={[M1]:n.NEVER,[C_]:n.ALWAYS,[S1]:n.LESS,[b_]:n.LEQUAL,[w1]:n.EQUAL,[R_]:n.GEQUAL,[E1]:n.GREATER,[T1]:n.NOTEQUAL};function je(C,T){if(T.type===zi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Jn||T.magFilter===yh||T.magFilter===Hl||T.magFilter===Wr||T.minFilter===Jn||T.minFilter===yh||T.minFilter===Hl||T.minFilter===Wr)&&nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,De[T.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,De[T.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,De[T.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,ft[T.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,ft[T.minFilter]),T.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Ve[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===_n||T.minFilter!==Hl&&T.minFilter!==Wr||T.type===zi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const Q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ke(C,T){let Q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",N),D(T));const fe=T.source;let ue=p.get(fe);ue===void 0&&(ue={},p.set(fe,ue));const Me=K(T);if(Me!==C.__cacheKey){ue[Me]===void 0&&(ue[Me]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),ue[Me].usedTimes++;const ge=ue[C.__cacheKey];ge!==void 0&&(ue[C.__cacheKey].usedTimes--,ge.usedTimes===0&&b(T)),C.__cacheKey=Me,C.__webglTexture=ue[Me].texture}return Q}function se(C,T,Q){return Math.floor(Math.floor(C/Q)/T)}function X(C,T,Q,fe){const Me=C.updateRanges;if(Me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,Q,fe,T.data);else{Me.sort((O,ae)=>O.start-ae.start);let ge=0;for(let O=1;O<Me.length;O++){const ae=Me[ge],re=Me[O],be=ae.start+ae.count,Ee=se(re.start,T.width,4),B=se(ae.start,T.width,4);re.start<=be+1&&Ee===B&&se(re.start+re.count-1,T.width,4)===Ee?ae.count=Math.max(ae.count,re.start+re.count-ae.start):(++ge,Me[ge]=re)}Me.length=ge+1;const ie=t.getParameter(n.UNPACK_ROW_LENGTH),oe=t.getParameter(n.UNPACK_SKIP_PIXELS),xe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let O=0,ae=Me.length;O<ae;O++){const re=Me[O],be=Math.floor(re.start/4),Ee=Math.ceil(re.count/4),B=be%T.width,q=Math.floor(be/T.width),he=Ee,$=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,B),t.pixelStorei(n.UNPACK_SKIP_ROWS,q),t.texSubImage2D(n.TEXTURE_2D,0,B,q,he,$,Q,fe,T.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ie),t.pixelStorei(n.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(n.UNPACK_SKIP_ROWS,xe)}}function J(C,T,Q){let fe=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(fe=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(fe=n.TEXTURE_3D);const ue=Ke(C,T),Me=T.source;t.bindTexture(fe,C.__webglTexture,n.TEXTURE0+Q);const ge=i.get(Me);if(Me.version!==ge.__version||ue===!0){if(t.activeTexture(n.TEXTURE0+Q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const $=gt.getPrimaries(gt.workingColorSpace),_e=T.colorSpace===Br?null:gt.getPrimaries(T.colorSpace),He=T.colorSpace===Br||$===_e?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let oe=g(T.image,!1,r.maxTextureSize);oe=ke(T,oe);const xe=s.convert(T.format,T.colorSpace),O=s.convert(T.type);let ae=E(T.internalFormat,xe,O,T.normalized,T.colorSpace,T.isVideoTexture);je(fe,T);let re;const be=T.mipmaps,Ee=T.isVideoTexture!==!0,B=ge.__version===void 0||ue===!0,q=Me.dataReady,he=w(T,oe);if(T.isDepthTexture)ae=x(T.format===Xr,T.type),B&&(Ee?t.texStorage2D(n.TEXTURE_2D,1,ae,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,ae,oe.width,oe.height,0,xe,O,null));else if(T.isDataTexture)if(be.length>0){Ee&&B&&t.texStorage2D(n.TEXTURE_2D,he,ae,be[0].width,be[0].height);for(let $=0,_e=be.length;$<_e;$++)re=be[$],Ee?q&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,re.width,re.height,xe,O,re.data):t.texImage2D(n.TEXTURE_2D,$,ae,re.width,re.height,0,xe,O,re.data);T.generateMipmaps=!1}else Ee?(B&&t.texStorage2D(n.TEXTURE_2D,he,ae,oe.width,oe.height),q&&X(T,oe,xe,O)):t.texImage2D(n.TEXTURE_2D,0,ae,oe.width,oe.height,0,xe,O,oe.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Ee&&B&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,ae,be[0].width,be[0].height,oe.depth);for(let $=0,_e=be.length;$<_e;$++)if(re=be[$],T.format!==Zi)if(xe!==null)if(Ee){if(q)if(T.layerUpdates.size>0){const He=Mg(re.width,re.height,T.format,T.type);for(const Se of T.layerUpdates){const lt=re.data.subarray(Se*He/re.data.BYTES_PER_ELEMENT,(Se+1)*He/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,Se,re.width,re.height,1,xe,lt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,re.width,re.height,oe.depth,xe,re.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,$,ae,re.width,re.height,oe.depth,0,re.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?q&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,re.width,re.height,oe.depth,xe,O,re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,$,ae,re.width,re.height,oe.depth,0,xe,O,re.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Ee&&B&&t.texStorage2D(n.TEXTURE_2D,he,ae,be[0].width,be[0].height);for(let $=0,_e=be.length;$<_e;$++)re=be[$],T.format!==Zi?xe!==null?Ee?q&&t.compressedTexSubImage2D(n.TEXTURE_2D,$,0,0,re.width,re.height,xe,re.data):t.compressedTexImage2D(n.TEXTURE_2D,$,ae,re.width,re.height,0,re.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?q&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,re.width,re.height,xe,O,re.data):t.texImage2D(n.TEXTURE_2D,$,ae,re.width,re.height,0,xe,O,re.data)}else if(T.isDataArrayTexture)if(Ee){if(B&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,ae,oe.width,oe.height,oe.depth),q)if(T.layerUpdates.size>0){const $=Mg(oe.width,oe.height,T.format,T.type);for(const _e of T.layerUpdates){const He=oe.data.subarray(_e*$/oe.data.BYTES_PER_ELEMENT,(_e+1)*$/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,_e,oe.width,oe.height,1,xe,O,He)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,xe,O,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ae,oe.width,oe.height,oe.depth,0,xe,O,oe.data);else if(T.isData3DTexture)Ee?(B&&t.texStorage3D(n.TEXTURE_3D,he,ae,oe.width,oe.height,oe.depth),q&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,xe,O,oe.data)):t.texImage3D(n.TEXTURE_3D,0,ae,oe.width,oe.height,oe.depth,0,xe,O,oe.data);else if(T.isFramebufferTexture){if(B)if(Ee)t.texStorage2D(n.TEXTURE_2D,he,ae,oe.width,oe.height);else{let $=oe.width,_e=oe.height;for(let He=0;He<he;He++)t.texImage2D(n.TEXTURE_2D,He,ae,$,_e,0,xe,O,null),$>>=1,_e>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){const $=n.canvas;if($.hasAttribute("layoutsubtree")||$.setAttribute("layoutsubtree","true"),oe.parentNode!==$){$.appendChild(oe),f.add(T),$.onpaint=_e=>{const He=_e.changedElements;for(const Se of f)He.includes(Se.image)&&(Se.needsUpdate=!0)},$.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,oe);else{const He=n.RGBA,Se=n.RGBA,lt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,He,Se,lt,oe)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(be.length>0){if(Ee&&B){const $=Qe(be[0]);t.texStorage2D(n.TEXTURE_2D,he,ae,$.width,$.height)}for(let $=0,_e=be.length;$<_e;$++)re=be[$],Ee?q&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,xe,O,re):t.texImage2D(n.TEXTURE_2D,$,ae,xe,O,re);T.generateMipmaps=!1}else if(Ee){if(B){const $=Qe(oe);t.texStorage2D(n.TEXTURE_2D,he,ae,$.width,$.height)}q&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,O,oe)}else t.texImage2D(n.TEXTURE_2D,0,ae,xe,O,oe);y(T)&&T.mipmapsAutoUpdate===!0&&_(fe),ge.__version=Me.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function ee(C,T,Q){if(T.image.length!==6)return;const fe=Ke(C,T),ue=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+Q);const Me=i.get(ue);if(ue.version!==Me.__version||fe===!0){t.activeTexture(n.TEXTURE0+Q);const ge=gt.getPrimaries(gt.workingColorSpace),ie=T.colorSpace===Br?null:gt.getPrimaries(T.colorSpace),oe=T.colorSpace===Br||ge===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);const xe=T.isCompressedTexture||T.image[0].isCompressedTexture,O=T.image[0]&&T.image[0].isDataTexture,ae=[];for(let Se=0;Se<6;Se++)!xe&&!O?ae[Se]=g(T.image[Se],!0,r.maxCubemapSize):ae[Se]=O?T.image[Se].image:T.image[Se],ae[Se]=ke(T,ae[Se]);const re=ae[0],be=s.convert(T.format,T.colorSpace),Ee=s.convert(T.type);let B=E(T.internalFormat,be,Ee,T.normalized,T.colorSpace);const q=T.isVideoTexture!==!0,he=Me.__version===void 0||fe===!0,$=ue.dataReady;let _e=w(T,re);je(n.TEXTURE_CUBE_MAP,T);let He;if(T.isDepthTexture){if(B=x(T.format===Xr,T.type),he)if(q)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,B,re.width,re.height);else for(let Se=0;Se<6;Se++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,B,re.width,re.height,0,be,Ee,null)}else if(xe){q&&he&&t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,B,re.width,re.height);for(let Se=0;Se<6;Se++){He=ae[Se].mipmaps;for(let lt=0;lt<He.length;lt++){const Rt=He[lt];T.format!==Zi?be!==null?q?$&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,lt,0,0,Rt.width,Rt.height,be,Rt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,lt,B,Rt.width,Rt.height,0,Rt.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,lt,0,0,Rt.width,Rt.height,be,Ee,Rt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,lt,B,Rt.width,Rt.height,0,be,Ee,Rt.data)}}}else{if(He=T.mipmaps,q&&he){He.length>0&&_e++;const Se=Qe(ae[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,_e,B,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(O){q?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ae[Se].width,ae[Se].height,be,Ee,ae[Se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,B,ae[Se].width,ae[Se].height,0,be,Ee,ae[Se].data);for(let lt=0;lt<He.length;lt++){const Nt=He[lt].image[Se].image;q?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,lt+1,0,0,Nt.width,Nt.height,be,Ee,Nt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,lt+1,B,Nt.width,Nt.height,0,be,Ee,Nt.data)}}else{q?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,be,Ee,ae[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,B,be,Ee,ae[Se]);for(let lt=0;lt<He.length;lt++){const Rt=He[lt];q?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,lt+1,0,0,be,Ee,Rt.image[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,lt+1,B,be,Ee,Rt.image[Se])}}}y(T)&&T.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),Me.__version=ue.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function le(C,T,Q,fe,ue,Me){const ge=s.convert(Q.format,Q.colorSpace),ie=s.convert(Q.type),oe=E(Q.internalFormat,ge,ie,Q.normalized,Q.colorSpace),xe=i.get(T),O=i.get(Q);if(O.__renderTarget=T,!xe.__hasExternalTextures){const ae=Math.max(1,T.width>>Me),re=Math.max(1,T.height>>Me);ue===n.TEXTURE_3D||ue===n.TEXTURE_2D_ARRAY?t.texImage3D(ue,Me,oe,ae,re,T.depth,0,ge,ie,null):t.texImage2D(ue,Me,oe,ae,re,0,ge,ie,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),Re(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,ue,O.__webglTexture,0,ut(T)):(ue===n.TEXTURE_2D||ue>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,fe,ue,O.__webglTexture,Me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ze(C,T,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,C),T.depthBuffer){const fe=T.depthTexture,ue=fe&&fe.isDepthTexture?fe.type:null,Me=x(T.stencilBuffer,ue),ge=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Re(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut(T),Me,T.width,T.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut(T),Me,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Me,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,C)}else{const fe=T.textures;for(let ue=0;ue<fe.length;ue++){const Me=fe[ue],ge=s.convert(Me.format,Me.colorSpace),ie=s.convert(Me.type),oe=E(Me.internalFormat,ge,ie,Me.normalized,Me.colorSpace);Re(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ut(T),oe,T.width,T.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,ut(T),oe,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,oe,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ae(C,T,Q){const fe=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ue=i.get(T.depthTexture);ue.__renderTarget=T;const Me=fe?T.depthTexture.image[0]:T.depthTexture.image;(!ue.__webglTexture||Me.width!==T.width||Me.height!==T.height)&&(Me.width=T.width,Me.height=T.height,T.depthTexture.needsUpdate=!0),fe?ve(T.depthTexture,0):de(T.depthTexture,0);const ge=ue.__webglTexture,ie=ut(T),oe=fe?n.TEXTURE_CUBE_MAP_POSITIVE_X+Q:n.TEXTURE_2D,xe=T.depthTexture.format===Xr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===ns)Re(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,oe,ge,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,xe,oe,ge,0);else if(T.depthTexture.format===Xr)Re(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xe,oe,ge,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,xe,oe,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Je(C){const T=i.get(C),Q=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){const fe=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),fe){const ue=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,fe.removeEventListener("dispose",ue)};fe.addEventListener("dispose",ue),T.__depthDisposeCallback=ue}T.__boundDepthTexture=fe}if(C.depthTexture&&!T.__autoAllocateDepthBuffer)if(Q)for(let fe=0;fe<6;fe++)Ae(T.__webglFramebuffer[fe],C,fe);else C.texture.mipmaps.length>0?Ae(T.__webglFramebuffer[0],C,0):Ae(T.__webglFramebuffer,C,0);else if(Q){T.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[fe]),T.__webglDepthbuffer[fe]===void 0)T.__webglDepthbuffer[fe]=n.createRenderbuffer(),ze(T.__webglDepthbuffer[fe],C,!1);else{const ue=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=T.__webglDepthbuffer[fe];n.bindRenderbuffer(n.RENDERBUFFER,Me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,Me)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ze(T.__webglDepthbuffer,C,!1);else{const ue=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Me),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,Me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ze(C,T,Q){const fe=i.get(C);T!==void 0&&le(fe.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&Je(C)}function at(C){const T=C.texture,Q=i.get(C),fe=i.get(T);C.addEventListener("dispose",U),D(C);const ue=C.textures,Me=C.isWebGLCubeRenderTarget===!0,ge=ue.length>1;if(ge||(fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture()),fe.__version=T.version,o.memory.textures++),Me){Q.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(T.mipmaps.length>0){Q.__webglFramebuffer[ie]=[];for(let oe=0;oe<T.mipmaps.length;oe++)Q.__webglFramebuffer[ie][oe]=n.createFramebuffer()}else Q.__webglFramebuffer[ie]=n.createFramebuffer()}else{if(T.mipmaps.length>0){Q.__webglFramebuffer=[];for(let ie=0;ie<T.mipmaps.length;ie++)Q.__webglFramebuffer[ie]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(ge)for(let ie=0,oe=ue.length;ie<oe;ie++){const xe=i.get(ue[ie]);xe.__webglTexture===void 0&&(xe.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&Re(C)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let ie=0;ie<ue.length;ie++){const oe=ue[ie];Q.__webglColorRenderbuffer[ie]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[ie]);const xe=s.convert(oe.format,oe.colorSpace),O=s.convert(oe.type),ae=E(oe.internalFormat,xe,O,oe.normalized,oe.colorSpace,C.isXRRenderTarget===!0),re=ut(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,re,ae,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,Q.__webglColorRenderbuffer[ie])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),ze(Q.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Me){t.bindTexture(n.TEXTURE_CUBE_MAP,fe.__webglTexture),je(n.TEXTURE_CUBE_MAP,T);for(let ie=0;ie<6;ie++)if(T.mipmaps.length>0)for(let oe=0;oe<T.mipmaps.length;oe++)le(Q.__webglFramebuffer[ie][oe],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,oe);else le(Q.__webglFramebuffer[ie],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);y(T)?_(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let ie=0,oe=ue.length;ie<oe;ie++){const xe=ue[ie],O=i.get(xe);let ae=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ae=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ae,O.__webglTexture),je(ae,xe),le(Q.__webglFramebuffer,C,xe,n.COLOR_ATTACHMENT0+ie,ae,0),y(xe)&&_(ae)}t.unbindTexture()}else{let ie=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ie=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,fe.__webglTexture),je(ie,T),T.mipmaps.length>0)for(let oe=0;oe<T.mipmaps.length;oe++)le(Q.__webglFramebuffer[oe],C,T,n.COLOR_ATTACHMENT0,ie,oe);else le(Q.__webglFramebuffer,C,T,n.COLOR_ATTACHMENT0,ie,0);y(T)?_(ie):T.mipmaps.length>0&&n.texParameteri(ie,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Je(C)}function H(C){const T=C.textures;for(let Q=0,fe=T.length;Q<fe;Q++){const ue=T[Q];if(y(ue)&&ue.mipmapsAutoUpdate===!0){const Me=M(C),ge=i.get(ue).__webglTexture;t.bindTexture(Me,ge),_(Me),t.unbindTexture()}}}const Tt=[];function Be(C){if(C.samples>0){if(Re(C)===!1){const T=C.textures,Q=C.width,fe=C.height;let ue=n.COLOR_BUFFER_BIT;const Me=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=i.get(C),ie=T.length>1;if(ie)for(let xe=0;xe<T.length;xe++)t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let xe=0;xe<T.length;xe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ue|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ue|=n.STENCIL_BUFFER_BIT)),ie){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ge.__webglColorRenderbuffer[xe]);const O=i.get(T[xe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,O,0)}n.blitFramebuffer(0,0,Q,fe,0,0,Q,fe,ue,n.NEAREST),l===!0&&(Tt.length=0,Tt.push(n.COLOR_ATTACHMENT0+xe),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Tt.push(Me),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Tt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ie)for(let xe=0;xe<T.length;xe++){t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.RENDERBUFFER,ge.__webglColorRenderbuffer[xe]);const O=i.get(T[xe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xe,n.TEXTURE_2D,O,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const T=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function ut(C){return Math.min(r.maxSamples,C.samples)}function Re(C){const T=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function xt(C){const T=o.render.frame;u.get(C)!==T&&(u.set(C,T),C.update())}function ke(C,T){const Q=C.colorSpace,fe=C.format,ue=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Q!==mu&&Q!==Br&&(gt.getTransfer(Q)===At?(fe!==Zi||ue!==oi)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):St("WebGLTextures: Unsupported texture color space:",Q)),T}function Qe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ce,this.resetTextureUnits=G,this.getTextureUnits=Z,this.setTextureUnits=pe,this.setTexture2D=de,this.setTexture2DArray=ye,this.setTexture3D=we,this.setTextureCube=ve,this.rebindTextures=Ze,this.setupRenderTarget=at,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=le,this.useMultisampledRTT=Re,this.dispose=P}function Nb(n,e){function t(i,r=Br){let s;const o=gt.getTransfer(r);if(i===oi)return n.UNSIGNED_BYTE;if(i===Jp)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Qp)return n.UNSIGNED_SHORT_5_5_5_1;if(i===w_)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===E_)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===M_)return n.BYTE;if(i===S_)return n.SHORT;if(i===nl)return n.UNSIGNED_SHORT;if(i===Zp)return n.INT;if(i===ji)return n.UNSIGNED_INT;if(i===zi)return n.FLOAT;if(i===Vn)return n.HALF_FLOAT;if(i===T_)return n.ALPHA;if(i===A_)return n.RGB;if(i===Zi)return n.RGBA;if(i===ns)return n.DEPTH_COMPONENT;if(i===Xr)return n.DEPTH_STENCIL;if(i===jp)return n.RED;if(i===em)return n.RED_INTEGER;if(i===Ls)return n.RG;if(i===tm)return n.RG_INTEGER;if(i===nm)return n.RGBA_INTEGER;if(i===Uc||i===Fc||i===zc||i===Oc)if(o===At)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Uc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Oc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Uc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Oc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===hd||i===fd||i===dd||i===pd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===hd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===fd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===dd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===pd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===md||i===gd||i===vd||i===xd||i===_d||i===du||i===yd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===md||i===gd)return o===At?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===vd)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===xd)return s.COMPRESSED_R11_EAC;if(i===_d)return s.COMPRESSED_SIGNED_R11_EAC;if(i===du)return s.COMPRESSED_RG11_EAC;if(i===yd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Md||i===Sd||i===wd||i===Ed||i===Td||i===Ad||i===bd||i===Rd||i===Cd||i===Pd||i===Ld||i===Id||i===Nd||i===Dd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Md)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Sd)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wd)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ed)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Td)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ad)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===bd)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Rd)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Cd)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Pd)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ld)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Id)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Nd)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Dd)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ud||i===Fd||i===zd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ud)return o===At?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Fd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Od||i===kd||i===pu||i===Bd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Od)return s.COMPRESSED_RED_RGTC1_EXT;if(i===kd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Io?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Db=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ub=`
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

}`;class Fb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new B_(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Bn({vertexShader:Db,fragmentShader:Ub,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new It(new wr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zb extends zs{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,p=null,m=null;const S=typeof XRWebGLBinding<"u",v=new Fb,d={},g=t.getContextAttributes();let y=null,_=null;const M=[],E=[],x=new me;let w=null,D=null;const R=new Kn;R.viewport=new Xt;const N=new Kn;N.viewport=new Xt;const U=[R,N],W=new qw;let L=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let de=M[K];return de===void 0&&(de=new Ch,M[K]=de),de.getTargetRaySpace()},this.getControllerGrip=function(K){let de=M[K];return de===void 0&&(de=new Ch,M[K]=de),de.getGripSpace()},this.getHand=function(K){let de=M[K];return de===void 0&&(de=new Ch,M[K]=de),de.getHandSpace()};function z(K){const de=E.indexOf(K.inputSource);if(de===-1)return;const ye=M[de];ye!==void 0&&(ye.update(K.inputSource,K.frame,c||o),ye.dispatchEvent({type:K.type,data:K.inputSource}))}function b(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",b),r.removeEventListener("inputsourceschange",I);for(let K=0;K<M.length;K++){const de=E[K];de!==null&&(E[K]=null,M[K].disconnect(de))}L=null,P=null,v.reset();for(const K in d)delete d[K];if(e.setRenderTarget(y),p=null,h=null,f=null,r=null,_=null,Ce.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),D!==null){const K=D.camera;K.fov=D.fov,K.zoom=D.zoom,K.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&S&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",b),r.addEventListener("inputsourceschange",I),g.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,we=null,ve=null;g.depth&&(ve=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=g.stencil?Xr:ns,we=g.stencil?Io:ji);const De={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(De),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new Wn(h.textureWidth,h.textureHeight,{format:Zi,type:oi,depthTexture:new Do(h.textureWidth,h.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const ye={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ye),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Wn(p.framebufferWidth,p.framebufferHeight,{format:Zi,type:oi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Ce.setContext(r),Ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function I(K){for(let de=0;de<K.removed.length;de++){const ye=K.removed[de],we=E.indexOf(ye);we>=0&&(E[we]=null,M[we].disconnect(ye))}for(let de=0;de<K.added.length;de++){const ye=K.added[de];let we=E.indexOf(ye);if(we===-1){for(let De=0;De<M.length;De++)if(De>=E.length){E.push(ye),we=De;break}else if(E[De]===null){E[De]=ye,we=De;break}if(we===-1)break}const ve=M[we];ve&&ve.connect(ye)}}function F(K,de){de===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(de.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let de=K.near,ye=K.far;v.texture!==null&&(v.depthNear>0&&(de=v.depthNear),v.depthFar>0&&(ye=v.depthFar)),W.near=N.near=R.near=de,W.far=N.far=R.far=ye,(L!==W.near||P!==W.far)&&(r.updateRenderState({depthNear:W.near,depthFar:W.far}),L=W.near,P=W.far),W.layers.mask=K.layers.mask|6,R.layers.mask=W.layers.mask&-5,N.layers.mask=W.layers.mask&-3;const we=K.parent,ve=W.cameras;F(W,we);for(let De=0;De<ve.length;De++)F(ve[De],we);W.projectionMatrix.copy(R.projectionMatrix),W.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&K.isPerspectiveCamera&&(D={camera:K,fov:K.fov,zoom:K.zoom}),G(K,W,we)};function G(K,de,ye){ye===null?K.matrix.copy(de.matrixWorld):(K.matrix.copy(ye.matrixWorld),K.matrix.invert(),K.matrix.multiply(de.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(de.projectionMatrix),K.projectionMatrixInverse.copy(de.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=xu*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(K){l=K,h!==null&&(h.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(W)},this.getCameraTexture=function(K){return d[K]};let Z=null;function pe(K,de){if(u=de.getViewerPose(c||o),m=de,u!==null){const ye=u.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let we=!1;ye.length!==W.cameras.length&&(W.cameras.length=0,we=!0);for(let Ve=0;Ve<ye.length;Ve++){const je=ye[Ve];let Ke=null;if(p!==null)Ke=p.getViewport(je);else{const X=f.getViewSubImage(h,je);Ke=X.viewport,Ve===0&&(e.setRenderTargetTextures(_,X.colorTexture,X.depthStencilTexture),e.setRenderTarget(_))}let se=U[Ve];se===void 0&&(se=new Kn,se.layers.enable(Ve),se.viewport=new Xt,U[Ve]=se),se.matrix.fromArray(je.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(je.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),Ve===0&&(W.matrix.copy(se.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),we===!0&&W.cameras.push(se)}const ve=r.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){f=i.getBinding();const Ve=f.getDepthInformation(ye[0]);Ve&&Ve.isValid&&Ve.texture&&v.init(Ve,r.renderState)}if(ve&&ve.includes("camera-access")&&S){e.state.unbindTexture(),f=i.getBinding();for(let Ve=0;Ve<ye.length;Ve++){const je=ye[Ve].camera;if(je){let Ke=d[je];Ke||(Ke=new B_,d[je]=Ke);const se=f.getCameraImage(je);Ke.sourceTexture=se}}}}for(let ye=0;ye<M.length;ye++){const we=E[ye],ve=M[ye];we!==null&&ve!==void 0&&ve.update(we,de,c||o)}Z&&Z(K,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),m=null}const Ce=new ty;Ce.setAnimationLoop(pe),this.setAnimationLoop=function(K){Z=K},this.dispose=function(){}}}const Ob=new wt,hy=new rt;hy.set(-1,0,0,0,1,0,0,0,1);function kb(n,e){function t(v,d){v.matrixAutoUpdate===!0&&v.updateMatrix(),d.value.copy(v.matrix)}function i(v,d){d.color.getRGB(v.fogColor.value,Z_(n)),d.isFog?(v.fogNear.value=d.near,v.fogFar.value=d.far):d.isFogExp2&&(v.fogDensity.value=d.density)}function r(v,d,g,y,_){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(v,d):d.isMeshLambertMaterial?(s(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(v,d),f(v,d)):d.isMeshPhongMaterial?(s(v,d),u(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(v,d),h(v,d),d.isMeshPhysicalMaterial&&p(v,d,_)):d.isMeshMatcapMaterial?(s(v,d),m(v,d)):d.isMeshDepthMaterial?s(v,d):d.isMeshDistanceMaterial?(s(v,d),S(v,d)):d.isMeshNormalMaterial?s(v,d):d.isLineBasicMaterial?(o(v,d),d.isLineDashedMaterial&&a(v,d)):d.isPointsMaterial?l(v,d,g,y):d.isSpriteMaterial?c(v,d):d.isShadowMaterial?(v.color.value.copy(d.color),v.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(v,d){v.opacity.value=d.opacity,d.color&&v.diffuse.value.copy(d.color),d.emissive&&v.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.bumpMap&&(v.bumpMap.value=d.bumpMap,t(d.bumpMap,v.bumpMapTransform),v.bumpScale.value=d.bumpScale,d.side===Gn&&(v.bumpScale.value*=-1)),d.normalMap&&(v.normalMap.value=d.normalMap,t(d.normalMap,v.normalMapTransform),v.normalScale.value.copy(d.normalScale),d.side===Gn&&v.normalScale.value.negate()),d.displacementMap&&(v.displacementMap.value=d.displacementMap,t(d.displacementMap,v.displacementMapTransform),v.displacementScale.value=d.displacementScale,v.displacementBias.value=d.displacementBias),d.emissiveMap&&(v.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,v.emissiveMapTransform)),d.specularMap&&(v.specularMap.value=d.specularMap,t(d.specularMap,v.specularMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest);const g=e.get(d),y=g.envMap,_=g.envMapRotation;y&&(v.envMap.value=y,v.envMapRotation.value.setFromMatrix4(Ob.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(hy),v.reflectivity.value=d.reflectivity,v.ior.value=d.ior,v.refractionRatio.value=d.refractionRatio),d.lightMap&&(v.lightMap.value=d.lightMap,v.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,v.lightMapTransform)),d.aoMap&&(v.aoMap.value=d.aoMap,v.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,v.aoMapTransform))}function o(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform))}function a(v,d){v.dashSize.value=d.dashSize,v.totalSize.value=d.dashSize+d.gapSize,v.scale.value=d.scale}function l(v,d,g,y){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.size.value=d.size*g,v.scale.value=y*.5,d.map&&(v.map.value=d.map,t(d.map,v.uvTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function c(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.rotation.value=d.rotation,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function u(v,d){v.specular.value.copy(d.specular),v.shininess.value=Math.max(d.shininess,1e-4)}function f(v,d){d.gradientMap&&(v.gradientMap.value=d.gradientMap)}function h(v,d){v.metalness.value=d.metalness,d.metalnessMap&&(v.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,v.metalnessMapTransform)),v.roughness.value=d.roughness,d.roughnessMap&&(v.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,v.roughnessMapTransform)),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)}function p(v,d,g){v.ior.value=d.ior,d.diffuseRoughness>0&&(v.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),d.sheen>0&&(v.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),v.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(v.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,v.sheenColorMapTransform)),d.sheenRoughnessMap&&(v.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,v.sheenRoughnessMapTransform))),d.clearcoat>0&&(v.clearcoat.value=d.clearcoat,v.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(v.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,v.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(v.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Gn&&v.clearcoatNormalScale.value.negate())),d.dispersion>0&&(v.dispersion.value=d.dispersion),d.retroreflectivity>0&&(v.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(v.iridescence.value=d.iridescence,v.iridescenceIOR.value=d.iridescenceIOR,v.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(v.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,v.iridescenceMapTransform)),d.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),d.transmission>0&&(v.transmission.value=d.transmission,v.transmissionSamplerMap.value=g.texture,v.transmissionSamplerSize.value.set(g.width,g.height),d.transmissionMap&&(v.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,v.transmissionMapTransform)),v.thickness.value=d.thickness,d.thicknessMap&&(v.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=d.attenuationDistance,v.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(v.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(v.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=d.specularIntensity,v.specularColor.value.copy(d.specularColor),d.specularColorMap&&(v.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,v.specularColorMapTransform)),d.specularIntensityMap&&(v.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,d){d.matcap&&(v.matcap.value=d.matcap)}function S(v,d){const g=e.get(d).light;v.referencePosition.value.setFromMatrixPosition(g.matrixWorld),v.nearDistance.value=g.shadow.camera.near,v.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Bb(n,e,t,i){let r={},s={};function o(g,y){const _=y.program;i.uniformBlockBinding(g,_,r[g.id])}function a(g,y){let _=r[g.id];_===void 0&&(m(g),_=l(g),r[g.id]=_,g.addEventListener("dispose",v));const M=y.program;i.updateUBOMapping(g,M);const E=e.render.frame;s[g.id]!==E&&(c(g),s[g.id]=E)}function l(g){const y=n.createBuffer(),_=g.__size,M=g.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,_,M),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(g){const y=r[g.id],_=g.uniforms,M=g.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let E=0,x=_.length;E<x;E++){const w=_[E];if(Array.isArray(w))for(let D=0,R=w.length;D<R;D++)u(w[D],E,D,M);else u(w,E,0,M)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(g,y,_,M){if(h(g,y,_,M)===!0){const E=g.__offset,x=g.value;if(Array.isArray(x)){let w=0;for(let D=0;D<x.length;D++){const R=x[D],N=S(R,!0);f(R,g.__data,w),w+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,g.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,g.__data)}}function f(g,y,_){typeof g=="number"||typeof g=="boolean"?y[_]=g:g.isMatrix3?(y[_]=g.elements[0],y[_+1]=g.elements[1],y[_+2]=g.elements[2],y[_+3]=0,y[_+4]=g.elements[3],y[_+5]=g.elements[4],y[_+6]=g.elements[5],y[_+7]=0,y[_+8]=g.elements[6],y[_+9]=g.elements[7],y[_+10]=g.elements[8],y[_+11]=0):ArrayBuffer.isView(g)?y.set(g.subarray(0,y.length-_),_):g.toArray(y,_)}function h(g,y,_,M){const E=g.value,x=y+"_"+_;if(Array.isArray(E)){M[x]===void 0&&(M[x]=[]);const w=M[x];let D=!1;for(let R=0;R<E.length;R++)p(E[R],w,R)===!0&&(D=!0);return D}return p(E,M,x)}function p(g,y,_){if(y[_]===void 0)return typeof g=="number"||typeof g=="boolean"?y[_]=g:ArrayBuffer.isView(g)?y[_]=g.slice():y[_]=g.clone(),!0;{const M=y[_];if(typeof g=="number"||typeof g=="boolean"){if(M!==g)return y[_]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(M.equals(g)===!1)return M.copy(g),!0}}return!1}function m(g){const y=g.uniforms;let _=0;const M=16;for(let x=0,w=y.length;x<w;x++){const D=Array.isArray(y[x])?y[x]:[y[x]];for(let R=0,N=D.length;R<N;R++){const U=D[R],W=Array.isArray(U.value)?U.value:[U.value],L=Array.isArray(y[x])||Array.isArray(U.value);let P=_;for(let b=0,I=W.length;b<I;b++){const F=W[b],G=S(F,L),Z=_%M,pe=Z%G.boundary,Ce=Z+pe;_+=pe,Ce!==0&&M-Ce<G.storage&&(_+=M-Ce),b===0&&(P=_),_+=G.storage}const z=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new z((_-P)/Float32Array.BYTES_PER_ELEMENT),U.__offset=P}}const E=_%M;return E>0&&(_+=M-E),g.__size=_,g.__cache={},this}function S(g,y){const _={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(_.boundary=4,_.storage=4):g.isVector2?(_.boundary=8,_.storage=8):g.isVector3||g.isColor?(_.boundary=16,_.storage=12):g.isVector4?(_.boundary=16,_.storage=16):g.isMatrix3?(_.boundary=16,_.storage=48):g.isMatrix4?(_.boundary=16,_.storage=64):g.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(_.boundary=16,_.storage=g.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",g),y===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function v(g){const y=g.target;y.removeEventListener("dispose",v),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function d(){for(const g in r)n.deleteBuffer(r[g]);r={},s={}}return{bind:o,update:a,dispose:d}}const Hb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Xi=null;function Gb(){return Xi===null&&(Xi=new z_(Hb,16,16,Ls,Vn),Xi.name="DFG_LUT",Xi.minFilter=Jn,Xi.magFilter=Jn,Xi.wrapS=pr,Xi.wrapT=pr,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}class Vb{constructor(e={}){const{canvas:t=R1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:p=oi}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const S=p,v=new Set([nm,tm,em]),d=new Set([oi,ji,nl,Io,Jp,Qp]),g=new Uint32Array(4),y=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]};let M=null,E=null;const x=[],w=[];let D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let N=!1,U=null,W=null,L=null,P=null;this._outputColorSpace=ri;let z=0,b=0,I=null,F=-1,G=null;const Z=new Xt,pe=new Xt;let Ce=null;const K=new Ge(0);let de=0,ye=t.width,we=t.height,ve=1,De=null,ft=null;const Ve=new Xt(0,0,ye,we),je=new Xt(0,0,ye,we);let Ke=!1;const se=new sl,X=new am;let J=!1,ee=!1;const le=new wt,ze=new k,Ae=new Xt,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ze=!1;function at(){return I===null?ve:1}let H=i;function Tt(A,V){return t.getContext(A,V)}let Be,ut,Re,xt,ke,Qe,C,T,Q,fe,ue,Me,ge,ie,oe,xe,O,ae,re,be,Ee,B,q;try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Vp}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",Se,!1),H===null){const V="webgl2";if(H=Tt(V,A),H===null)throw Tt(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}he()}catch(A){throw t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),St("WebGLRenderer: "+A.message),A}function he(){Be=new Y2(H),Be.init(),Ee=new Nb(H,Be),ut=new U2(H,Be,e,Ee),Re=new Lb(H,Be),ut.reversedDepthBuffer&&h&&Re.buffers.depth.setReversed(!0),W=H.createFramebuffer(),L=H.createFramebuffer(),P=H.createFramebuffer(),xt=new K2(H),ke=new vb,Qe=new Ib(H,Be,Re,ke,ut,Ee,xt),C=new X2(R),T=new Jw(H),B=new N2(H,T),Q=new q2(H,T,xt,B),fe=new J2(H,Q,T,B,xt),ae=new Z2(H,ut,Qe),oe=new F2(ke),ue=new gb(R,C,Be,ut,B,oe),Me=new kb(R,ke),ge=new _b,ie=new Tb(Be),O=new I2(R,C,Re,fe,m,l),xe=new Pb(R,fe,ut),q=new Bb(H,xt,ut,Re),re=new D2(H,Be,xt),be=new $2(H,Be,xt),xt.programs=ue.programs,R.capabilities=ut,R.extensions=Be,R.properties=ke,R.renderLists=ge,R.shadowMap=xe,R.state=Re,R.info=xt}S!==oi&&(D=new j2(S,t.width,t.height,a,r,s));const $=new zb(R,H);this.xr=$,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const A=Be.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Be.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(A){A!==void 0&&(ve=A,this.setSize(ye,we,!1))},this.getSize=function(A){return A.set(ye,we)},this.setSize=function(A,V,ne=!0){if($.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=A,we=V,t.width=Math.floor(A*ve),t.height=Math.floor(V*ve),ne===!0&&(t.style.width=A+"px",t.style.height=V+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(ye*ve,we*ve).floor()},this.setDrawingBufferSize=function(A,V,ne){ye=A,we=V,ve=ne,t.width=Math.floor(A*ne),t.height=Math.floor(V*ne),this.setViewport(0,0,A,V)},this.setEffects=function(A){if(S===oi){St("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let V=0;V<A.length;V++)if(A[V].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Z)},this.getViewport=function(A){return A.copy(Ve)},this.setViewport=function(A,V,ne,j){A.isVector4?Ve.set(A.x,A.y,A.z,A.w):Ve.set(A,V,ne,j),Re.viewport(Z.copy(Ve).multiplyScalar(at()).round())},this.getScissor=function(A){return A.copy(je)},this.setScissor=function(A,V,ne,j){A.isVector4?je.set(A.x,A.y,A.z,A.w):je.set(A,V,ne,j),Re.scissor(pe.copy(je).multiplyScalar(at()).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(A){Re.setScissorTest(Ke=A)},this.setOpaqueSort=function(A){De=A},this.setTransparentSort=function(A){ft=A},this.getClearColor=function(A){return A.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,ne=!0){let j=0;if(A){let te=!1;if(I!==null){const Le=I.texture.format;te=v.has(Le)}if(te){const Le=I.texture.type,Xe=d.has(Le),Pe=O.getClearColor(),Oe=O.getClearAlpha(),$e=Pe.r,ot=Pe.g,pt=Pe.b;Xe?(g[0]=$e,g[1]=ot,g[2]=pt,g[3]=Oe,H.clearBufferuiv(H.COLOR,0,g)):(y[0]=$e,y[1]=ot,y[2]=pt,y[3]=Oe,H.clearBufferiv(H.COLOR,0,y))}else j|=H.COLOR_BUFFER_BIT}V&&(j|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(j|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&H.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),U=A},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),O.dispose(),ge.dispose(),ie.dispose(),Qe.dispose(),ke.dispose(),C.dispose(),fe.dispose(),Q.dispose(),B.dispose(),q.dispose(),ue.dispose(),$.dispose(),$.removeEventListener("sessionstart",Ai),$.removeEventListener("sessionend",mi),Y.stop()};function _e(A){A.preventDefault(),H0("WebGLRenderer: Context Lost."),N=!0}function He(){H0("WebGLRenderer: Context Restored."),N=!1;const A=xt.autoReset,V=xe.enabled,ne=xe.autoUpdate,j=xe.needsUpdate,te=xe.type;he(),xt.autoReset=A,xe.enabled=V,xe.autoUpdate=ne,xe.needsUpdate=j,xe.type=te}function Se(A){St("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function lt(A){const V=A.target;V.removeEventListener("dispose",lt),Rt(V)}function Rt(A){Nt(A),ke.remove(A)}function Nt(A){const V=ke.get(A).programs;V!==void 0&&(V.forEach(function(ne){ue.releaseProgram(ne)}),A.isShaderMaterial&&ue.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,ne,j,te,Le){V===null&&(V=Je);const Xe=te.isMesh&&te.matrixWorld.determinantAffine()<0,Pe=Un(A,V,ne,j,te);Re.setMaterial(j,Xe);let Oe=ne.index,$e=1;if(j.wireframe===!0){if(Oe=Q.getWireframeAttribute(ne),Oe===void 0)return;$e=2}const ot=ne.drawRange,pt=ne.attributes.position;let Ye=ot.start*$e,mt=(ot.start+ot.count)*$e;Le!==null&&(Ye=Math.max(Ye,Le.start*$e),mt=Math.min(mt,(Le.start+Le.count)*$e)),Oe!==null?(Ye=Math.max(Ye,0),mt=Math.min(mt,Oe.count)):pt!=null&&(Ye=Math.max(Ye,0),mt=Math.min(mt,pt.count));const jt=mt-Ye;if(jt<0||jt===1/0)return;B.setup(te,j,Pe,ne,Oe);let Ut,Pt=re;if(Oe!==null&&(Ut=T.get(Oe),Pt=be,Pt.setIndex(Ut)),te.isMesh)j.wireframe===!0?(Re.setLineWidth(j.wireframeLinewidth*at()),Pt.setMode(H.LINES)):Pt.setMode(H.TRIANGLES);else if(te.isLine){let En=j.linewidth;En===void 0&&(En=1),Re.setLineWidth(En*at()),te.isLineSegments?Pt.setMode(H.LINES):te.isLineLoop?Pt.setMode(H.LINE_LOOP):Pt.setMode(H.LINE_STRIP)}else te.isPoints?Pt.setMode(H.POINTS):te.isSprite&&Pt.setMode(H.TRIANGLES);if(te.isBatchedMesh)if(Be.get("WEBGL_multi_draw"))Pt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{const En=te._multiDrawStarts,qe=te._multiDrawCounts,Fn=te._multiDrawCount,Et=Oe?T.get(Oe).bytesPerElement:1,ls=ke.get(j).currentProgram.getUniforms();for(let Tn=0;Tn<Fn;Tn++)ls.setValue(H,"_gl_DrawID",Tn),Pt.render(En[Tn]/Et,qe[Tn])}else if(te.isInstancedMesh)Pt.renderInstances(Ye,jt,te.count);else if(ne.isInstancedBufferGeometry){const En=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,qe=Math.min(ne.instanceCount,En);Pt.renderInstances(Ye,jt,qe)}else Pt.render(Ye,jt)};function Kt(A,V,ne,j){U!==null&&A.isNodeMaterial&&U.setObject(j,A),J===!0&&oe.setState(A,ne,!1),A.transparent===!0&&A.side===dn&&A.forceSinglePass===!1?(A.side=Gn,A.needsUpdate=!0,Dt(A,V,j),A.side=Ps,A.needsUpdate=!0,Dt(A,V,j),A.side=dn):Dt(A,V,j)}this.compile=function(A,V,ne=null){ne===null&&(ne=A),U!==null&&U.renderStart(A,V,ne),E=ie.get(ne),E.init(V),w.push(E),ne.traverseVisible(function(te){te.isLight&&te.layers.test(V.layers)&&(E.pushLight(te),te.castShadow&&E.pushShadow(te))}),A!==ne&&A.traverseVisible(function(te){te.isLight&&te.layers.test(V.layers)&&(E.pushLight(te),te.castShadow&&E.pushShadow(te))}),E.setupLights(),U!==null&&U.updateLights(E.state.lightsArray),ee=this.localClippingEnabled,J=oe.init(this.clippingPlanes,ee),J===!0&&oe.setGlobalState(this.clippingPlanes,V),U!==null&&xe.render(E.state.shadowsArray,ne,V);const j=new Set;return A.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;const Le=te.material;if(Le)if(Array.isArray(Le))for(let Xe=0;Xe<Le.length;Xe++){const Pe=Le[Xe];Kt(Pe,ne,V,te),j.add(Pe)}else Kt(Le,ne,V,te),j.add(Le)}),E=w.pop(),U!==null&&U.renderEnd(),j},this.compileAsync=function(A,V,ne=null){const j=this.compile(A,V,ne);return new Promise(te=>{function Le(){if(j.forEach(function(Xe){const Oe=ke.get(Xe).currentProgram;(Oe===void 0||Oe.isReady())&&j.delete(Xe)}),j.size===0){te(A);return}setTimeout(Le,10)}Be.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let mn=null;function Dn(A){mn&&mn(A)}function Ai(){Y.stop()}function mi(){Y.start()}const Y=new ty;Y.setAnimationLoop(Dn),typeof self<"u"&&Y.setContext(self),this.setAnimationLoop=function(A){mn=A,$.setAnimationLoop(A),A===null?Y.stop():Y.start()},$.addEventListener("sessionstart",Ai),$.addEventListener("sessionend",mi),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){St("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;U!==null&&U.renderStart(A,V);const ne=$.enabled===!0&&$.isPresenting===!0,j=D!==null&&(I===null||ne)&&D.begin(R,I);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&($.cameraAutoUpdate===!0&&$.updateCamera(V),V=$.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,V,I),E=ie.get(A,w.length),E.init(V),E.state.textureUnits=Qe.getTextureUnits(),w.push(E),le.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?X.setFromArrayCamera(V):se.setFromProjectionMatrix(le,Oi,V.reversedDepth),ee=this.localClippingEnabled,J=oe.init(this.clippingPlanes,ee),M=ge.get(A,x.length),M.init(),x.push(M),this.info.render.frame++,$.enabled===!0&&$.isPresenting===!0){const Xe=R.xr.getDepthSensingMesh();Xe!==null&&ce(Xe,V,-1/0,R.sortObjects)}ce(A,V,0,R.sortObjects),M.finish(),U!==null&&U.updateLights(E.state.lightsArray),R.sortObjects===!0&&M.sort(De,ft),Ze=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Ze&&O.addToRenderList(M,A),this.info.autoReset===!0&&this.info.reset(),J===!0&&oe.beginShadows();const te=E.state.shadowsArray;if(xe.render(te,A,V),J===!0&&oe.endShadows(),(j&&D.hasRenderPass())===!1){const Xe=M.opaque,Pe=M.transmissive;if(E.setupLights(),V.isArrayCamera){const Oe=V.cameras;if(Pe.length>0)for(let $e=0,ot=Oe.length;$e<ot;$e++){const pt=Oe[$e];et(Xe,Pe,A,pt)}Ze&&O.render(A);for(let $e=0,ot=Oe.length;$e<ot;$e++){const pt=Oe[$e];Ie(M,A,pt,pt.viewport)}}else Pe.length>0&&et(Xe,Pe,A,V),Ze&&O.render(A),Ie(M,A,V)}I!==null&&b===0&&(Qe.updateMultisampleRenderTarget(I),Qe.updateRenderTargetMipmap(I)),j&&D.end(R),A.isScene===!0&&A.onAfterRender(R,A,V),B.resetDefaultState(),F=-1,G=null,w.pop(),w.length>0?(E=w[w.length-1],Qe.setTextureUnits(E.state.textureUnits),J===!0&&oe.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?M=x[x.length-1]:M=null,U!==null&&U.renderEnd()};function ce(A,V,ne,j){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)ne=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){const Xe=V.isArrayCamera?X:se;if(!A.frustumCulled||A.intersectsFrustum(Xe)){j&&Ae.setFromMatrixPosition(A.matrixWorld).applyMatrix4(le);const Pe=fe.update(A),Oe=A.material;Oe.visible&&M.push(A,Pe,Oe,ne,Ae.z,null,V)}}else if(A.isMesh||A.isLine||A.isPoints){const Xe=V.isArrayCamera?X:se;if(!A.frustumCulled||A.intersectsFrustum(Xe)){const Pe=fe.update(A),Oe=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ae.copy(A.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Ae.copy(Pe.boundingSphere.center)),Ae.applyMatrix4(A.matrixWorld).applyMatrix4(le)),Array.isArray(Oe)){const $e=Pe.groups;for(let ot=0,pt=$e.length;ot<pt;ot++){const Ye=$e[ot],mt=Oe[Ye.materialIndex];mt&&mt.visible&&M.push(A,Pe,mt,ne,Ae.z,Ye,V)}}else Oe.visible&&M.push(A,Pe,Oe,ne,Ae.z,null,V)}}}const Le=A.children;for(let Xe=0,Pe=Le.length;Xe<Pe;Xe++)ce(Le[Xe],V,ne,j)}function Ie(A,V,ne,j){const{opaque:te,transmissive:Le,transparent:Xe}=A;E.setupLightsView(ne),J===!0&&oe.setGlobalState(R.clippingPlanes,ne),j&&Re.viewport(Z.copy(j)),te.length>0&&tt(te,V,ne),Le.length>0&&tt(Le,V,ne),Xe.length>0&&tt(Xe,V,ne),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function et(A,V,ne,j){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[j.id]===void 0){const Ye=Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[j.id]=new Wn(1,1,{generateMipmaps:!0,type:Ye?Vn:oi,minFilter:Wr,samples:Math.max(4,ut.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}const Le=E.state.transmissionRenderTarget[j.id],Xe=j.viewport||Z;Le.setSize(Xe.z*R.transmissionResolutionScale,Xe.w*R.transmissionResolutionScale);const Pe=R.getRenderTarget(),Oe=R.getActiveCubeFace(),$e=R.getActiveMipmapLevel();R.setRenderTarget(Le),R.getClearColor(K),de=R.getClearAlpha(),de<1&&R.setClearColor(16777215,.5),R.clear(),Ze&&O.render(ne);const ot=R.toneMapping;R.toneMapping=gr;const pt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),E.setupLightsView(j),J===!0&&oe.setGlobalState(R.clippingPlanes,j),tt(A,ne,j),Qe.updateMultisampleRenderTarget(Le),Qe.updateRenderTargetMipmap(Le),Be.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let mt=0,jt=V.length;mt<jt;mt++){const Ut=V[mt],{object:Pt,geometry:En,material:qe,group:Fn}=Ut;if(qe.side===dn&&Pt.layers.test(j.layers)){const Et=qe.side;qe.side=Gn,qe.needsUpdate=!0,sn(Pt,ne,j,En,qe,Fn),qe.side=Et,qe.needsUpdate=!0,Ye=!0}}Ye===!0&&(Qe.updateMultisampleRenderTarget(Le),Qe.updateRenderTargetMipmap(Le))}R.setRenderTarget(Pe,Oe,$e),R.setClearColor(K,de),pt!==void 0&&(j.viewport=pt),R.toneMapping=ot}function tt(A,V,ne){const j=V.isScene===!0?V.overrideMaterial:null;for(let te=0,Le=A.length;te<Le;te++){const Xe=A[te],{object:Pe,geometry:Oe,group:$e}=Xe;let ot=Xe.material;ot.allowOverride===!0&&j!==null&&(ot=j),Pe.layers.test(ne.layers)&&sn(Pe,V,ne,Oe,ot,$e)}}function sn(A,V,ne,j,te,Le){U!==null&&te.isNodeMaterial&&U.setObject(A,te),A.onBeforeRender(R,V,ne,j,te,Le),A.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),te.onBeforeRender(R,V,ne,j,A,Le),te.transparent===!0&&te.side===dn&&te.forceSinglePass===!1?(te.side=Gn,te.needsUpdate=!0,R.renderBufferDirect(ne,V,j,te,A,Le),te.side=Ps,te.needsUpdate=!0,R.renderBufferDirect(ne,V,j,te,A,Le),te.side=dn):R.renderBufferDirect(ne,V,j,te,A,Le),A.onAfterRender(R,V,ne,j,te,Le)}function it(A){let V=0;for(const ne of A)ne.texture!==null&&V++;return V}function Dt(A,V,ne){V.isScene!==!0&&(V=Je);const j=ke.get(A),te=E.state.lights,Le=E.state.shadowsArray,Xe=te.state.version,Pe=ue.getParameters(A,te.state,Le,V,ne,E.state.lightProbeGridArray),Oe=ue.getProgramCacheKey(Pe);let $e=j.programs;j.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?V.environment:null,j.fog=V.fog;const ot=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;j.envMap=C.get(A.envMap||j.environment,ot),j.envMapRotation=j.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,$e===void 0&&(A.addEventListener("dispose",lt),$e=new Map,j.programs=$e,j.programVariants=new Map);let pt=$e.get(Oe);if(pt!==void 0){if(j.currentProgram===pt&&j.lightsStateVersion===Xe)return as(A,Pe),pt}else Pe.uniforms=ue.getUniforms(A),U!==null&&A.isNodeMaterial&&U.build(A,ne,Pe),A.onBeforeCompile(Pe,R),pt=ue.acquireProgram(Pe,Oe),$e.set(Oe,pt),j.uniforms=Pe.uniforms;const Ye=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ye.clippingPlanes=oe.uniform),as(A,Pe),j.needsLights=Sl(A),j.lightsStateVersion=Xe,j.needsLights&&(Ye.ambientLightColor.value=te.state.ambient,Ye.lightProbe.value=te.state.probe,Ye.sunLights.value=te.state.sun,Ye.sunLightShadows.value=te.state.sunShadow,Ye.directionalLights.value=te.state.directional,Ye.directionalLightShadows.value=te.state.directionalShadow,Ye.spotLights.value=te.state.spot,Ye.spotLightShadows.value=te.state.spotShadow,Ye.rectAreaLights.value=te.state.rectArea,Ye.ltc_1.value=te.state.rectAreaLTC1,Ye.ltc_2.value=te.state.rectAreaLTC2,Ye.pointLights.value=te.state.point,Ye.pointLightShadows.value=te.state.pointShadow,Ye.hemisphereLights.value=te.state.hemi,Ye.sunShadowMatrix.value=te.state.sunShadowMatrix,Ye.sunShadowCascade.value=te.state.sunShadowCascade,Ye.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Ye.spotLightMatrix.value=te.state.spotLightMatrix,Ye.spotLightMap.value=te.state.spotLightMap,Ye.pointShadowMatrix.value=te.state.pointShadowMatrix),j.numLightProbeGrids=it(E.state.lightProbeGridArray),j.currentProgram=pt,j.uniformsList=null,pt}function qn(A,V,ne,j,te){const Le=ke.get(A),Xe=Le.currentProgram.id+","+j+","+te;let Pe=Le.programVariants.get(Xe);return Pe===void 0?(Pe=Dt(A,V,ne),Le.programVariants.set(Xe,Pe)):(Le.currentProgram=Pe,Le.uniformsList=null,Le.outputColorSpace=j,Le.toneMapping=te),Pe}function tr(A){if(A.uniformsList===null){const V=A.currentProgram.getUniforms();A.uniformsList=Hc.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function as(A,V){const ne=ke.get(A);ne.outputColorSpace=V.outputColorSpace,ne.batching=V.batching,ne.batchingColor=V.batchingColor,ne.instancing=V.instancing,ne.instancingColor=V.instancingColor,ne.instancingMorph=V.instancingMorph,ne.skinning=V.skinning,ne.morphTargets=V.morphTargets,ne.morphNormals=V.morphNormals,ne.morphColors=V.morphColors,ne.morphTargetsCount=V.morphTargetsCount,ne.numClippingPlanes=V.numClippingPlanes,ne.numIntersection=V.numClipIntersection,ne.vertexAlphas=V.vertexAlphas,ne.vertexTangents=V.vertexTangents,ne.toneMapping=V.toneMapping}function Un(A,V,ne,j,te){V.isScene!==!0&&(V=Je),Qe.resetTextureUnits();const Le=V.fog,Xe=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?V.environment:null,Pe=I===null?R.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:gt.workingColorSpace,Oe=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,$e=C.get(j.envMap||Xe,Oe),ot=j.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,pt=!!ne.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ye=!!ne.morphAttributes.position,mt=!!ne.morphAttributes.normal,jt=!!ne.morphAttributes.color;let Ut=gr;j.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ut=R.toneMapping);const Pt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,En=Pt!==void 0?Pt.length:0,qe=ke.get(j),Fn=E.state.lights;if(J===!0&&(ee===!0||A!==G)){const Gt=A===G&&j.id===F;oe.setState(j,A,Gt)}let Et=!1,ls=!1;j.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==Fn.state.version||te.isBatchedMesh&&qe.batching===!1||!te.isBatchedMesh&&qe.batching===!0||te.isBatchedMesh&&qe.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&qe.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&qe.instancing===!1||!te.isInstancedMesh&&qe.instancing===!0||te.isSkinnedMesh&&qe.skinning===!1||!te.isSkinnedMesh&&qe.skinning===!0||te.isInstancedMesh&&qe.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&qe.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&qe.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&qe.instancingMorph===!1&&te.morphTexture!==null||qe.envMap!==$e||j.fog===!0&&qe.fog!==Le||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==oe.numPlanes||qe.numIntersection!==oe.numIntersection)||qe.vertexAlphas!==ot||qe.vertexTangents!==pt||qe.morphTargets!==Ye||qe.morphNormals!==mt||qe.morphColors!==jt||qe.morphTargetsCount!==En||qe.numLightProbeGrids!==it(E.state.lightProbeGridArray)?Et=!0:(qe.outputColorSpace!==Pe||qe.toneMapping!==Ut)&&(ls=!0):(Et=!0,qe.__version=j.version);let Tn=qe.currentProgram;(Et===!0||ls===!0)&&(Tn=ls===!0?qn(j,V,te,Pe,Ut):Dt(j,V,te),U&&j.isNodeMaterial&&U.onUpdateProgram(j,Tn,qe));let wl=!1,br=!1,cs=!1;const _t=Tn.getUniforms(),gn=qe.uniforms;if(Re.useProgram(Tn.program)&&(wl=!0,br=!0,cs=!0),j.id!==F&&(F=j.id,br=!0),wl||G!==A){Re.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),_t.setValue(H,"projectionMatrix",A.projectionMatrix),_t.setValue(H,"viewMatrix",A.matrixWorldInverse);const un=_t.map.cameraPosition;un!==void 0&&un.setValue(H,ze.setFromMatrixPosition(A.matrixWorld)),ut.logarithmicDepthBuffer&&_t.setValue(H,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&_t.setValue(H,"isOrthographic",A.isOrthographicCamera===!0),G!==A&&(G=A,br=!0,cs=!0)}if(qe.needsLights&&(Fn.state.sunShadowMap.length>0&&_t.setValue(H,"sunShadowMap",Fn.state.sunShadowMap,Qe),Fn.state.directionalShadowMap.length>0&&_t.setValue(H,"directionalShadowMap",Fn.state.directionalShadowMap,Qe),Fn.state.spotShadowMap.length>0&&_t.setValue(H,"spotShadowMap",Fn.state.spotShadowMap,Qe),Fn.state.pointShadowMap.length>0&&_t.setValue(H,"pointShadowMap",Fn.state.pointShadowMap,Qe)),te.isSkinnedMesh){_t.setOptional(H,te,"bindMatrix"),_t.setOptional(H,te,"bindMatrixInverse");const Gt=te.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),_t.setValue(H,"boneTexture",Gt.boneTexture,Qe))}te.isBatchedMesh&&(_t.setOptional(H,te,"batchingTexture"),_t.setValue(H,"batchingTexture",te._matricesTexture,Qe),_t.setOptional(H,te,"batchingIdTexture"),_t.setValue(H,"batchingIdTexture",te._indirectTexture,Qe),_t.setOptional(H,te,"batchingColorTexture"),te._colorsTexture!==null&&_t.setValue(H,"batchingColorTexture",te._colorsTexture,Qe));const bi=ne.morphAttributes;if((bi.position!==void 0||bi.normal!==void 0||bi.color!==void 0)&&ae.update(te,ne,Tn),(br||qe.receiveShadow!==te.receiveShadow)&&(qe.receiveShadow=te.receiveShadow,_t.setValue(H,"receiveShadow",te.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&V.environment!==null&&(gn.envMapIntensity.value=V.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=Gb()),br){if(_t.setValue(H,"toneMappingExposure",R.toneMappingExposure),qe.needsLights&&Ml(gn,cs),Le&&j.fog===!0&&Me.refreshFogUniforms(gn,Le),Me.refreshMaterialUniforms(gn,j,ve,we,E.state.transmissionRenderTarget[A.id]),qe.needsLights&&qe.numLightProbeGrids>0){const Gt=_;let un=0;for(const nr of E.state.lightProbeGridArray)nr.texture!==null&&(Gt.textures[un]=nr.texture,Gt.min[un]=nr.boundingBox.min,Gt.max[un]=nr.boundingBox.max,Gt.resolution[un]=nr.resolution,un++);for(const nr in Gt)Gt[nr].length=un;gn.probesSH.value=Gt.textures,gn.probesMin.value=Gt.min,gn.probesMax.value=Gt.max,gn.probesResolution.value=Gt.resolution}Hc.upload(H,tr(qe),gn,Qe)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Hc.upload(H,tr(qe),gn,Qe),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&_t.setValue(H,"center",te.center),_t.setValue(H,"modelViewMatrix",te.modelViewMatrix),_t.setValue(H,"normalMatrix",te.normalMatrix),_t.setValue(H,"modelMatrix",te.matrixWorld),j.uniformsGroups!==void 0){const Gt=j.uniformsGroups;for(let un=0,nr=Gt.length;un<nr;un++){const Tm=Gt[un];q.update(Tm,Tn),q.bind(Tm,Tn)}}return Tn}function Ml(A,V){A.ambientLightColor.needsUpdate=V,A.lightProbe.needsUpdate=V,A.sunLights.needsUpdate=V,A.sunLightShadows.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function Sl(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(A,V,ne){const j=ke.get(A);j.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),ke.get(A.texture).__webglTexture=V,ke.get(A.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:ne,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){const ne=ke.get(A);ne.__webglFramebuffer=V,ne.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,ne=0){I=A,z=V,b=ne;let j=null,te=!1,Le=!1;if(A){const Pe=ke.get(A);if(Pe.__useDefaultFramebuffer!==void 0){Re.bindFramebuffer(H.FRAMEBUFFER,Pe.__webglFramebuffer),Z.copy(A.viewport),pe.copy(A.scissor),Ce=A.scissorTest,Re.viewport(Z),Re.scissor(pe),Re.setScissorTest(Ce),F=-1;return}else if(Pe.__webglFramebuffer===void 0)Qe.setupRenderTarget(A);else if(Pe.__hasExternalTextures)Qe.rebindTextures(A,ke.get(A.texture).__webglTexture,ke.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const ot=A.depthTexture;if(Pe.__boundDepthTexture!==ot){if(ot!==null&&ke.has(ot)&&(A.width!==ot.image.width||A.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(A)}}const Oe=A.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Le=!0);const $e=ke.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray($e[V])?j=$e[V][ne]:j=$e[V],te=!0):A.samples>0&&Qe.useMultisampledRTT(A)===!1?j=ke.get(A).__webglMultisampledFramebuffer:Array.isArray($e)?j=$e[ne]:j=$e,Z.copy(A.viewport),pe.copy(A.scissor),Ce=A.scissorTest}else Z.copy(Ve).multiplyScalar(ve).floor(),pe.copy(je).multiplyScalar(ve).floor(),Ce=Ke;if(ne!==0&&(j=W),Re.bindFramebuffer(H.FRAMEBUFFER,j)&&Re.drawBuffers(A,j),Re.viewport(Z),Re.scissor(pe),Re.setScissorTest(Ce),te){const Pe=ke.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+V,Pe.__webglTexture,ne)}else if(Le){const Pe=V;for(let Oe=0;Oe<A.textures.length;Oe++){const $e=ke.get(A.textures[Oe]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Oe,$e.__webglTexture,ne,Pe)}}else if(A!==null&&ne!==0){const Pe=ke.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Pe.__webglTexture,ne)}F=-1};function Os(A){const V=ke.get(A);return(V.__readFormat!==A.format||V.__readType!==A.type)&&(V.__readFormat=A.format,V.__readType=A.type,V.__formatReadable=ut.textureFormatReadable(A.format),V.__typeReadable=ut.textureTypeReadable(A.type)),V}this.readRenderTargetPixels=function(A,V,ne,j,te,Le,Xe,Pe=0){if(!(A&&A.isWebGLRenderTarget)){St("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=ke.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Xe!==void 0&&(Oe=Oe[Xe],Array.isArray(Oe)&&(Oe=Oe[0])),Oe){Re.bindFramebuffer(H.FRAMEBUFFER,Oe);try{const $e=A.textures[Pe],ot=$e.format,pt=$e.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Pe);const Ye=Os($e);if(Ye.__formatReadable===!1){St("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ye.__typeReadable===!1){St("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-j&&ne>=0&&ne<=A.height-te&&H.readPixels(V,ne,j,te,Ee.convert(ot),Ee.convert(pt),Le)}finally{const $e=I!==null?ke.get(I).__webglFramebuffer:null;Re.bindFramebuffer(H.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(A,V,ne,j,te,Le,Xe,Pe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=ke.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Xe!==void 0&&(Oe=Oe[Xe],Array.isArray(Oe)&&(Oe=Oe[0])),Oe)if(V>=0&&V<=A.width-j&&ne>=0&&ne<=A.height-te){Re.bindFramebuffer(H.FRAMEBUFFER,Oe);const $e=A.textures[Pe],ot=$e.format,pt=$e.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Pe);const Ye=Os($e);if(Ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const mt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,mt),H.bufferData(H.PIXEL_PACK_BUFFER,Le.byteLength,H.STREAM_READ),H.readPixels(V,ne,j,te,Ee.convert(ot),Ee.convert(pt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);const jt=I!==null?ke.get(I).__webglFramebuffer:null;Re.bindFramebuffer(H.FRAMEBUFFER,jt);const Ut=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await C1(H,Ut,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,mt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Le),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(mt),H.deleteSync(Ut),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,ne=0){const j=Math.pow(2,-ne),te=Math.floor(A.image.width*j),Le=Math.floor(A.image.height*j),Xe=V!==null?V.x:0,Pe=V!==null?V.y:0;Qe.setTexture2D(A,0),H.copyTexSubImage2D(H.TEXTURE_2D,ne,0,0,Xe,Pe,te,Le),Re.unbindTexture()},this.copyTextureToTexture=function(A,V,ne=null,j=null,te=0,Le=0){let Xe,Pe,Oe,$e,ot,pt,Ye,mt,jt;const Ut=A.isCompressedTexture?A.mipmaps[Le]:A.image;if(ne!==null)Xe=ne.max.x-ne.min.x,Pe=ne.max.y-ne.min.y,Oe=ne.isBox3?ne.max.z-ne.min.z:1,$e=ne.min.x,ot=ne.min.y,pt=ne.isBox3?ne.min.z:0;else{const _t=Math.pow(2,-te);Xe=Math.floor(Ut.width*_t),Pe=Math.floor(Ut.height*_t),A.isDataArrayTexture?Oe=Ut.depth:A.isData3DTexture?Oe=Math.floor(Ut.depth*_t):Oe=1,$e=0,ot=0,pt=0}j!==null?(Ye=j.x,mt=j.y,jt=j.z):(Ye=0,mt=0,jt=0);const Pt=Ee.convert(V.format),En=Ee.convert(V.type);let qe;V.isData3DTexture?(Qe.setTexture3D(V,0),qe=H.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Qe.setTexture2DArray(V,0),qe=H.TEXTURE_2D_ARRAY):(Qe.setTexture2D(V,0),qe=H.TEXTURE_2D),Re.activeTexture(H.TEXTURE0),Re.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,V.flipY),Re.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Re.pixelStorei(H.UNPACK_ALIGNMENT,V.unpackAlignment);const Fn=Re.getParameter(H.UNPACK_ROW_LENGTH),Et=Re.getParameter(H.UNPACK_IMAGE_HEIGHT),ls=Re.getParameter(H.UNPACK_SKIP_PIXELS),Tn=Re.getParameter(H.UNPACK_SKIP_ROWS),wl=Re.getParameter(H.UNPACK_SKIP_IMAGES);Re.pixelStorei(H.UNPACK_ROW_LENGTH,Ut.width),Re.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ut.height),Re.pixelStorei(H.UNPACK_SKIP_PIXELS,$e),Re.pixelStorei(H.UNPACK_SKIP_ROWS,ot),Re.pixelStorei(H.UNPACK_SKIP_IMAGES,pt);const br=A.isDataArrayTexture||A.isData3DTexture,cs=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){const _t=ke.get(A),gn=ke.get(V),bi=ke.get(_t.__renderTarget),Gt=ke.get(gn.__renderTarget);Re.bindFramebuffer(H.READ_FRAMEBUFFER,bi.__webglFramebuffer),Re.bindFramebuffer(H.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let un=0;un<Oe;un++)br&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ke.get(A).__webglTexture,te,pt+un),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ke.get(V).__webglTexture,Le,jt+un)),H.blitFramebuffer($e,ot,$e+Xe,ot+Pe,Ye,mt,Ye+Xe,mt+Pe,H.DEPTH_BUFFER_BIT,H.NEAREST);Re.bindFramebuffer(H.READ_FRAMEBUFFER,null),Re.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(te!==0||A.isRenderTargetTexture||ke.has(A)){const _t=ke.get(A),gn=ke.get(V);Re.bindFramebuffer(H.READ_FRAMEBUFFER,L),Re.bindFramebuffer(H.DRAW_FRAMEBUFFER,P);for(let bi=0;bi<Oe;bi++)br?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,_t.__webglTexture,te,pt+bi):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,_t.__webglTexture,te),cs?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,gn.__webglTexture,Le,jt+bi):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,gn.__webglTexture,Le),te!==0?H.blitFramebuffer($e,ot,$e+Xe,ot+Pe,Ye,mt,Ye+Xe,mt+Pe,H.COLOR_BUFFER_BIT,H.NEAREST):cs?H.copyTexSubImage3D(qe,Le,Ye,mt,jt+bi,$e,ot,Xe,Pe):H.copyTexSubImage2D(qe,Le,Ye,mt,$e,ot,Xe,Pe);Re.bindFramebuffer(H.READ_FRAMEBUFFER,null),Re.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else cs?A.isDataTexture||A.isData3DTexture?H.texSubImage3D(qe,Le,Ye,mt,jt,Xe,Pe,Oe,Pt,En,Ut.data):V.isCompressedArrayTexture?H.compressedTexSubImage3D(qe,Le,Ye,mt,jt,Xe,Pe,Oe,Pt,Ut.data):H.texSubImage3D(qe,Le,Ye,mt,jt,Xe,Pe,Oe,Pt,En,Ut):A.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Le,Ye,mt,Xe,Pe,Pt,En,Ut.data):A.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Le,Ye,mt,Ut.width,Ut.height,Pt,Ut.data):H.texSubImage2D(H.TEXTURE_2D,Le,Ye,mt,Xe,Pe,Pt,En,Ut);Re.pixelStorei(H.UNPACK_ROW_LENGTH,Fn),Re.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Et),Re.pixelStorei(H.UNPACK_SKIP_PIXELS,ls),Re.pixelStorei(H.UNPACK_SKIP_ROWS,Tn),Re.pixelStorei(H.UNPACK_SKIP_IMAGES,wl),Le===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&H.generateMipmap(qe),Re.unbindTexture()},this.initRenderTarget=function(A){ke.get(A).__webglFramebuffer===void 0&&Qe.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Qe.setTextureCube(A,0):A.isData3DTexture?Qe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Qe.setTexture2DArray(A,0):Qe.setTexture2D(A,0),Re.unbindTexture()},this.resetState=function(){z=0,b=0,I=null,Re.reset(),B.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}}const Wb=130.81,Vt=n=>Wb*Math.pow(2,n/12),ca=[[-12,-5,2,4],[-15,-8,0,7],[-10,-3,5,9],[-17,-5,0,4]],Zh=[12,14,16,19,21,24,26,28,31,33,36,38,40,43,45,48];function Xb(n){const{ctx:e,out:t}=n.audio,i=e.createGain();i.connect(t);const r=e.createBuffer(2,Math.floor(e.sampleRate*3.2),e.sampleRate);for(let P=0;P<2;P+=1){const z=r.getChannelData(P);let b=0;for(let I=0;I<z.length;I+=1){const F=I/z.length;b+=(Math.random()*2-1-b)*(.5-F*.38),z[I]=b*Math.pow(1-F,2.6)*1.6}}const s=e.createConvolver();s.buffer=r;const o=e.createGain();o.gain.value=.42,s.connect(o).connect(t);const a=e.createGain();a.connect(s);const l=e.createBuffer(1,e.sampleRate*2,e.sampleRate),c=l.getChannelData(0);for(let P=0;P<c.length;P+=1)c[P]=Math.random()*2-1;const u=(P,z,b,I)=>{const F=e.createBufferSource();F.buffer=l,F.loop=!0;const G=e.createBiquadFilter();G.type=P,G.frequency.value=z,G.Q.value=b;const Z=e.createGain();return Z.gain.value=I,F.connect(G).connect(Z).connect(i),F.start(0,Math.random()),{filter:G,gain:Z}},f=u("lowpass",140,.6,.34),h=u("bandpass",320,.8,.06),p=u("bandpass",620,.9,0),m=e.createBiquadFilter();m.type="lowpass",m.frequency.value=420;const S=e.createGain();S.gain.value=0,m.connect(S).connect(i),S.connect(a);const v=ca[0].map(P=>[-6,5].map(z=>{const b=e.createOscillator();return b.type="sawtooth",b.frequency.value=Vt(P),b.detune.value=z,b.connect(m),b.start(),b})),d=e.createGain();d.gain.value=0,d.connect(i);for(const P of[46,49.2]){const z=e.createOscillator();z.type="triangle",z.frequency.value=P,z.connect(d),z.start()}const g=e.createGain();g.gain.value=0,g.connect(i),g.connect(a);for(const P of[12,19,24.06]){const z=e.createOscillator();z.type="sine",z.frequency.value=Vt(P),z.connect(g),z.start()}const y=u("bandpass",1500,.7,0),_=(P,z,b,I,F,G,Z=.3,pe=.008)=>{const Ce=e.createOscillator(),K=e.createGain();if(Ce.type=P,Ce.frequency.setValueAtTime(z,I),b!==z&&Ce.frequency.exponentialRampToValueAtTime(Math.max(20,b),I+F),K.gain.setValueAtTime(1e-4,I),K.gain.exponentialRampToValueAtTime(G,I+pe),K.gain.exponentialRampToValueAtTime(1e-4,I+F),Ce.connect(K).connect(i),Z>0){const de=e.createGain();de.gain.value=Z,K.connect(de).connect(a)}Ce.start(I),Ce.stop(I+F+.05)},M=(P,z,b,I,F,G,Z=.2,pe=.01,Ce=.8)=>{const K=e.createBufferSource();K.buffer=l,K.loop=!0;const de=e.createBiquadFilter();de.type=P,de.Q.value=Ce,de.frequency.setValueAtTime(z,I),b!==z&&de.frequency.exponentialRampToValueAtTime(b,I+F);const ye=e.createGain();if(ye.gain.setValueAtTime(1e-4,I),ye.gain.exponentialRampToValueAtTime(G,I+pe),ye.gain.exponentialRampToValueAtTime(1e-4,I+F),K.connect(de).connect(ye).connect(i),Z>0){const we=e.createGain();we.gain.value=Z,ye.connect(we).connect(a)}K.start(I,Math.random()),K.stop(I+F+.05)},E=(P,z,b,I)=>{for(const[F,G,Z]of[[1,1,1],[2.01,.45,.7],[2.76,.3,.5],[5.4,.12,.25]])_("sine",Vt(P)*F,Vt(P)*F,z,I*Z,b*G,.8,.004)},x=(P,z,b)=>{for(let I=0;I<z;I+=1){const F=380+Math.random()*700;_("sine",F,F*1.9,P+I*.055+Math.random()*.05,.07+Math.random()*.06,b*(.5+Math.random()*.5),.4,.01)}};let w=0,D=0,R=0,N=0,U=0,W=0,L=0;return{update(P,z){U+=P;const b=e.currentTime;for(f.gain.gain.setTargetAtTime(.3+Math.sin(U*.23)*.06+z.tide*.12,b,.5),h.filter.frequency.setTargetAtTime(280+Math.sin(U*.31)*120+z.tide*260,b,.5),h.gain.gain.setTargetAtTime(.05+Math.sin(U*.41)*.025+z.tide*.12,b,.5),p.gain.gain.setTargetAtTime(z.speed*.045*(.7+.3*Math.sin(U*6)),b,.09),m.frequency.setTargetAtTime(360+z.warmth*1300-z.tide*120,b,1),S.gain.setTargetAtTime(.042+z.warmth*.02,b,1.4),d.gain.setTargetAtTime(z.danger*.2,b,.25),g.gain.setTargetAtTime(z.lure*.045*(1+Math.sin(U*5)*.25),b,.12),y.gain.gain.setTargetAtTime(z.vent*.1,b,.12),W<b-1&&(W=b);z.playing&&z.drive>.05&&W<b+.12;){const I=L%4===0;(I||L%4===1||z.drive>.6&&L%2===0)&&_("sine",I?82:66,38,W,.26,.07+z.drive*(I?.2:.12),.15),z.drive>.75&&L%2===1&&M("highpass",5200,3600,W,.07,.022*z.drive,.2),z.drive>.4&&L%8===6&&_("triangle",Vt(ca[w][1]),Vt(ca[w][1]),W,.5,.05*z.drive,.4),L+=1,W+=.46-z.drive*.14}for(b>=D&&(D=b+8.5,w=(w+1)%ca.length,v.forEach((I,F)=>I.forEach(G=>G.frequency.setTargetAtTime(Vt(ca[w][F]),b,1.2)))),R<b-1&&(R=b);R<b+.15;){if(Math.random()<.2+z.warmth*.5){const I=Zh[Math.floor(Math.random()*8)];_("sine",Vt(I),Vt(I),R,1.9,.028+z.warmth*.02,1,.02)}R+=.7}N<b-6&&(N=b+1),z.playing&&b>=N&&(N=b+3.8-z.speed,M("bandpass",900,1500,b,.9,.028,.2,.35,2.4),x(b+1.25,5,.03))},play(P,z=0){const b=e.currentTime+.005;if(P==="chime")E(19,b,.17,2.6),E(24,b+.16,.13,2.4),E(28,b+.32,.1,2.2);else if(P==="still")_("triangle",200,150,b,.12,.09,.1);else if(P==="flare")M("lowpass",3800,240,b,1,.55,.6,.008),_("sine",150,44,b,.7,.5,.3),_("triangle",1250,420,b,.5,.08,.8);else if(P==="kick")M("bandpass",380,1300,b,.36,.34,.3,.03,1.1),x(b+.06,6,.06);else if(P==="penned"){const I=Zh[Math.min(Zh.length-1,z)];E(I,b,.15,1.8),x(b+.05,4,.05)}else P==="closed"?([0,4,7,12,16].forEach((I,F)=>E(I+12,b+F*.11,.13,2.8)),M("lowpass",260,700,b,1.2,.22,.5,.2)):P==="leaves"?(_("sawtooth",52,38,b,1.8,.12,.6,.5),M("lowpass",180,420,b,1.6,.3,.5,.5)):P==="coil"?(M("highpass",1600,4600,b,.85,.15,.4,.6),_("sawtooth",70,118,b,.85,.12,.3,.6)):P==="strike"?(M("bandpass",1500,260,b,.4,.55,.4,.01,1),_("sine",130,40,b,.35,.4,.2)):P==="catch"?(_("square",150,62,b,.22,.14,.3),E(13,b+.02,.12,1.1),E(18,b+.1,.1,1.1)):P==="drop"?([12,16,19,24].forEach((I,F)=>E(I,b+F*.07,.12,1.4)),x(b,9,.06)):P==="eaten"?(_("sine",Vt(7),Vt(-5),b,1.4,.16,.9,.02),_("sine",Vt(3),Vt(-9),b+.12,1.5,.13,.9,.02),M("lowpass",300,90,b,.9,.4,.5)):P==="bite"?(_("square",118,44,b,.3,.2,.2),M("lowpass",620,130,b,.35,.6,.3),x(b+.05,14,.07)):P==="driven"?(_("sawtooth",210,52,b,.8,.13,.7),M("bandpass",1700,320,b,.7,.24,.6)):P==="tide"?(_("sine",Vt(-12),Vt(-12),b,2.8,.34,.7,.12),_("sine",Vt(-5),Vt(-5),b+.02,2.4,.16,.7,.12)):P==="sting"?([0,.05,.1,.17].forEach(I=>_("sawtooth",900+Math.random()*900,180,b+I,.07,.1,.4)),_("sine",520,120,b,.4,.14,.6)):P==="wake"?(E(24,b,.1,.9),E(31,b+.08,.08,.9)):P==="stun"?([0,.06,.12,.2,.3].forEach(I=>_("sawtooth",1300-I*1800,90,b+I,.1,.12,.5)),_("sine",190,40,b,.9,.35,.5),E(26,b+.1,.1,1.5)):P==="parry"?(_("sine",210,48,b,.32,.5,.3),M("bandpass",2100,500,b,.25,.4,.4),[19,26].forEach((I,F)=>E(I,b+F*.06,.14,1.2))):P==="crab"?[0,.12,.24,.42].forEach(I=>M("bandpass",2300,1500,b+I,.05,.3,.3,.004,5)):P==="snip"?(M("highpass",2600,5200,b,.06,.2,.25,.004),_("square",640,420,b+.05,.04,.05,.2)):P==="toss"?(_("triangle",240,620,b,.28,.2,.4),M("bandpass",700,1800,b,.24,.3,.3),x(b+.05,7,.05)):P==="ram"?(_("sine",105,34,b,.6,.6,.4),M("lowpass",900,160,b,.4,.5,.5),_("triangle",310,170,b,.3,.12,.5)):P==="burst"?(M("bandpass",2600,300,b,.8,.5,.6),[16,11,7,2].forEach((I,F)=>E(I,b+F*.1,.13,1.4))):P==="lit"?[7,12,19].forEach((I,F)=>E(I,b+F*.13,.12,2.4)):P==="wave"?[12,19,16,24,28].forEach((I,F)=>E(I,b+F*.09,.06,1.6)):P==="low"?(_("sine",74,44,b,.16,.34,.1),_("sine",68,42,b+.2,.16,.24,.1)):P==="shove"?M("bandpass",500,1500,b,.4,.2,.5,.05,2):P==="surge"?(M("lowpass",140,900,b,3.4,.6,.6,1.4),[-12,-5,0].forEach(I=>_("sawtooth",Vt(I),Vt(I),b+.3,3.2,.07,.7,.8))):P==="ready"?_("sine",Vt(31),Vt(31),b,.3,.035,.6):P==="win"?[0,4,7,12,16,19,24,28].forEach((I,F)=>E(I+7,b+F*.15,.13,3)):[7,4,0,-5,-12].forEach((I,F)=>_("triangle",Vt(I),Vt(I-.4),b+F*.36,2,.16,.9,.04))}}}const Fi=50,qi={x:0,z:27},Mt={x:36,z:-34},vt=5,vs=.62,Oo=[{x:-2,z:-38},{x:-35,z:17},{x:36,z:15}],ya=["north","west","east"],fy=1,Mu=[[{x:-8,z:15},{x:-22,z:9},{x:-6,z:31},{x:-31,z:28}],[{x:14,z:10},{x:25,z:31},{x:24,z:-9},{x:40,z:5}],[{x:-20,z:-30},{x:5,z:-14},{x:24,z:-29},{x:-33,z:-27}]],Yb=[{x:1,z:10},{x:-20,z:13.5},{x:29,z:-7},{x:-13,z:-34}],dy=[{x:-13,z:3,r:6},{x:6,z:1,r:4.5},{x:22,z:1,r:6},{x:-28,z:-14,r:7},{x:-9,z:-23,r:5.5},{x:14,z:-24,r:6.5},{x:-19,z:25,r:5.5},{x:18,z:25,r:6},{x:-42,z:0,r:6},{x:43,z:-5,r:5.5},{x:-27,z:-38,r:6},{x:18,z:-43,r:5},{x:-20,z:43,r:6},{x:19,z:43,r:6},{x:0,z:46,r:4.5},{x:44,z:28,r:4.5}],ko=[{x:-3,z:-5,r:2.6},{x:28,z:-20,r:2.8},{x:-31,z:4,r:2.4},{x:9,z:18,r:1.9},{x:-10,z:34,r:2.4},{x:27,z:36,r:2.8},{x:-44,z:-20,r:3},{x:12,z:-33,r:1.9},{x:-13,z:-13,r:1.7},{x:33,z:2,r:1.8}],Fe={herd:30,penHolds:8,tideStart:100,tidePerPen:20,chainTime:4.5,chainMost:5,swim:6.6,kick:15,kickTime:.28,kickRest:2.2,chimeReach:13,chimeHolds:4,chimeTime:5.5,chimeRest:10,flareReach:11,flareCharges:2,flareRest:14,bite:.22,sting:.13,kickAir:.012,lureReach:11,lureSwim:.62,lureAir:3.2,ventReach:3,ventFlow:.26,ventHolds:.8,ventRest:34,jellyReach:2.1,jellyLit:1.9,hold:35},qb={tidePerSeahorse:8,tank:105,moray:.95,jellies:[3,5],snip:10,crabRest:26,rams:2,grace:70,score:1},$b={tidePerSeahorse:13,tank:160,moray:.8,jellies:[2,3],snip:16,crabRest:45,rams:3,grace:100,score:.7},Kb={tidePerSeahorse:6,tank:80,moray:1.12,jellies:[5,8],snip:8,crabRest:20,rams:2,grace:65,score:1.5},Zb={id:"water",label:"Water",choices:[{id:"steady",label:"Steady"},{id:"gentle",label:"Gentle"},{id:"fierce",label:"Fierce"}]};function Vg(n){const e=n.water;return e==="gentle"?$b:e==="fierce"?Kb:qb}const vi=Oo.length*Fe.penHolds,py=(n,e,t)=>{const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)};function Ct(n,e){const t=Math.hypot(n,e);let i=Math.sin(n*.11+1.3)*Math.cos(e*.09)*.8+Math.sin(n*.23-e*.17)*.35,r=1;for(const s of Oo)r=Math.min(r,py(vt+1,vt+7,Math.hypot(n-s.x,e-s.z)));return i*=r,t>52&&(i+=Math.pow(t-52,1.3)*.36*(1+.25*Math.sin(Math.atan2(e,n)*9))),i}function gm(n,e){let t=0;for(const i of dy)t=Math.max(t,1-py(i.r*.5,i.r+.6,Math.hypot(n-i.x,e-i.z)));return t}function wo(n,e,t){let i=(e-n)%(Math.PI*2);return i>Math.PI&&(i-=Math.PI*2),i<-Math.PI&&(i+=Math.PI*2),n+Math.max(-t,Math.min(t,i))}function Jb(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new kt;l.morphTargetsRelative=a;let c=0;for(let u=0;u<n.length;++u){const f=n[u];let h=0,p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in f.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(f.attributes[m]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in f.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(t){let u=0;const f=[];for(let h=0;h<n.length;++h){const p=n[h].index;for(let m=0;m<p.count;++m)f.push(p.getX(m)+u);u+=n[h].attributes.position.count}l.setIndex(f)}for(const u in s){const f=Wg(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(const u in o){const f=o[u][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<f;++h){const p=[];for(let S=0;S<o[u].length;++S)p.push(o[u][S][h]);const m=Wg(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function Wg(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const o=new e(s),a=new Sn(o,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const f=l/t;for(let h=0,p=u.count;h<p;h++)for(let m=0;m<t;m++){const S=u.getComponent(h,m);a.setComponent(h+f,m,S)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}function Gi(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function ci(n,e,t,i){const r=new Float32Array(n*n),s=Gi(i);let o=.5,a=0,l=e;for(let c=0;c<t;c+=1){const u=new Float32Array(l*l);for(let h=0;h<u.length;h+=1)u[h]=s();const f=n/l;for(let h=0;h<n;h+=1){const p=h/f,m=Math.floor(p)%l,S=(m+1)%l;let v=p-Math.floor(p);v=v*v*(3-2*v);for(let d=0;d<n;d+=1){const g=d/f,y=Math.floor(g)%l,_=(y+1)%l;let M=g-Math.floor(g);M=M*M*(3-2*M);const E=u[m*l+y],x=u[m*l+_],w=u[S*l+y],D=u[S*l+_];r[h*n+d]+=o*(E+(x-E)*M+(w-E)*v+(E-x-w+D)*M*v)}}a+=o,o*=.5,l*=2}for(let c=0;c<r.length;c+=1)r[c]/=a;return r}function Jt(n,e,t){const i=new sw(n);return e&&(i.wrapS=tl,i.wrapT=tl),t&&(i.colorSpace=ri),i.anisotropy=8,i.needsUpdate=!0,i}function vm(n){return n.getContext("2d")}function rn(n,e,t){const i=n.canvas2d(e,e),r=vm(i),s=r.createImageData(e,e);for(let o=0;o<e;o+=1)for(let a=0;a<e;a+=1){const l=o*e+a,c=t(l,a,o);s.data[l*4]=Math.max(0,Math.min(255,c[0]*255)),s.data[l*4+1]=Math.max(0,Math.min(255,c[1]*255)),s.data[l*4+2]=Math.max(0,Math.min(255,c[2]*255)),s.data[l*4+3]=255}return r.putImageData(s,0,0),i}function Qb(n){const t=ci(512,3,4,11),i=ci(512,64,2,12),r=ci(512,4,4,13),s=new Float32Array(512*512);for(let l=0;l<512;l+=1)for(let c=0;c<512;c+=1){const u=l*512+c,f=Math.sin(l/512*Math.PI*2*9+(t[u]-.5)*26);s[u]=.5+f*.24*Math.max(.1,r[u]*2.6-.75)+(i[u]-.5)*.3}const o=rn(n,512,l=>{const c=.62+(s[l]-.5)*.3+(r[l]-.5)*.35,u=i[l]>.83?.22:0;return[.86*c+u,.78*c+u,.6*c+u]}),a=rn(n,512,l=>[s[l],s[l],s[l]]);return{map:Jt(o,!0,!0),bump:Jt(a,!0,!1)}}function xm(n){const t=ci(512,4,6,21),i=ci(512,5,4,22),r=ci(512,32,3,23),s=rn(n,512,a=>{const l=.35+t[a]*.95-Math.max(0,r[a]-.6)*1.4,c=Math.min(1,Math.max(0,(i[a]-.54)*4))*r[a],u=Math.min(1,Math.max(0,(.44-i[a])*4))*r[a];return[l*(.56+c*.3-u*.12),l*(.52-c*.06+u*.06),l*(.5+c*.04-u*.18)]}),o=rn(n,512,a=>{const l=t[a]*.8+.2-Math.max(0,r[a]-.58)*1.6;return[l,l,l]});return{map:Jt(s,!0,!0),bump:Jt(o,!0,!1)}}function my(n){const t=ci(256,8,3,31),i=256/16,r=(a,l)=>{const c=Math.floor(l/i),u=(a+c%2*i*.5)%i-i/2,f=l%i-i/2;return Math.max(0,1-Math.hypot(u,f)/(i*.46))},s=rn(n,256,(a,l,c)=>{const u=.55+r(l,c)*.4+(t[a]-.5)*.4;return[u,u,u]}),o=rn(n,256,(a,l,c)=>{const u=r(l,c)*.8+t[a]*.2;return[u,u,u]});return{map:Jt(s,!0,!0),bump:Jt(o,!0,!1)}}function jb(n){const t=ci(256,6,4,41),i=(o,a,l)=>{const c=Math.abs(a/256-.5)*2,u=Math.max(0,1-c*9),f=Math.sin(l/256*Math.PI*2*9+c*5)*.5+.5;return .4+u*.4+f*c*.35+(t[o]-.5)*.4},r=rn(n,256,(o,a,l)=>{const c=.45+i(o,a,l)*.65;return[c,c,c*.92]}),s=rn(n,256,(o,a,l)=>{const c=i(o,a,l);return[c,c,c]});return{map:Jt(r,!0,!0),bump:Jt(s,!0,!1)}}function eR(n){const t=ci(256,8,4,45),i=a=>Math.pow(Math.abs(Math.cos(a/256*Math.PI*16)),7),r=(a,l,c)=>{const u=c/256,f=Math.max(0,1-Math.abs(u-.2-.07*Math.sin(l/256*Math.PI*8))*16),h=Math.max(0,1-Math.abs(u-.72)*14);return .16+i(l)*.3*Math.min(1,u*3)+f*.65+h*.5+(t[a]-.5)*.3},s=rn(n,256,(a,l,c)=>{const u=r(a,l,255-c);return[u*1.05,u*.9,u*1.15]}),o=rn(n,256,(a,l)=>{const c=.3+i(l)*.5+t[a]*.2;return[c,c,c]});return{map:Jt(s,!0,!0),bump:Jt(o,!0,!1)}}function tR(n){const t=ci(128,8,3,51),i=o=>Math.pow(Math.abs(Math.sin(o/128*Math.PI*4)),.6),r=rn(n,128,(o,a,l)=>{const c=.42+i(l)*.5+(t[o]-.5)*.25;return[c,c,c]}),s=rn(n,128,(o,a,l)=>{const c=i(l)*.85+t[o]*.15;return[c,c,c]});return{map:Jt(r,!0,!0),bump:Jt(s,!0,!1)}}function nR(n){const t=gy(256,9,61),i=ci(256,8,3,62),r=rn(n,256,o=>{const a=Math.max(0,1-t[o]*5),l=.7+i[o]*.6;return[(.13+a*.5)*l,(.2+a*.52)*l,(.1+a*.2)*l]}),s=rn(n,256,o=>{const a=Math.min(1,t[o]*3)*.7+i[o]*.3;return[a,a,a]});return{map:Jt(r,!0,!0),bump:Jt(s,!0,!1)}}function iR(n){const t=ci(128,8,3,71),i=(o,a)=>.5+.25*Math.sin(o/128*Math.PI*32)+.25*Math.sin(a/128*Math.PI*32),r=rn(n,128,(o,a,l)=>{const c=.8+i(a,l)*.05+(t[o]-.5)*.35;return[c,c,c]}),s=rn(n,128,(o,a,l)=>{const c=i(a,l);return[c,c,c]});return{map:Jt(r,!0,!0),bump:Jt(s,!0,!1)}}function rR(n){const t=ci(256,4,5,81),i=(o,a)=>.5+.5*Math.sin(a/256*Math.PI*24+t[o]*9),r=rn(n,256,(o,a)=>{const l=.45+i(o,a)*.3+t[o]*.4;return[.72*l,.6*l,.46*l]}),s=rn(n,256,(o,a)=>{const l=i(o,a);return[l,l,l]});return{map:Jt(r,!0,!0),bump:Jt(s,!0,!1)}}function gy(n,e,t){const i=Gi(t),r=new Float32Array(e*e),s=new Float32Array(e*e);for(let a=0;a<r.length;a+=1)r[a]=i(),s[a]=i();const o=new Float32Array(n*n);for(let a=0;a<n;a+=1)for(let l=0;l<n;l+=1){const c=l/n*e,u=a/n*e,f=Math.floor(c),h=Math.floor(u);let p=9,m=9;for(let S=-1;S<=1;S+=1)for(let v=-1;v<=1;v+=1){const d=(h+S+e)%e*e+(f+v+e)%e,g=Math.hypot(f+v+r[d]-c,h+S+s[d]-u);g<p?(m=p,p=g):g<m&&(m=g)}o[a*n+l]=m-p}return o}function sR(n){const t=gy(256,6,91),i=rn(n,256,r=>{const s=Math.pow(Math.max(0,1-t[r]*1.5),2.2);return[s,s,s]});return Jt(i,!0,!1)}function oR(n){const t=n.canvas2d(128,128),i=vm(t);i.clearRect(0,0,128,128),i.strokeStyle="#d9c9a0",i.lineWidth=7,i.beginPath();for(let r=-1;r<=2;r+=1)i.moveTo(r*64-64,-64),i.lineTo(r*64+128,128),i.moveTo(r*64+128,-64),i.lineTo(r*64-64,128);return i.stroke(),Jt(t,!0,!0)}function Xu(n){const t=n.canvas2d(128,128),i=vm(t),r=i.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return r.addColorStop(0,"rgba(255, 255, 255, 1)"),r.addColorStop(.25,"rgba(255, 255, 255, 0.45)"),r.addColorStop(.6,"rgba(255, 255, 255, 0.1)"),r.addColorStop(1,"rgba(255, 255, 255, 0)"),i.fillStyle=r,i.fillRect(0,0,128,128),Jt(t,!1,!0)}function aR(n){const e=rn(n,128,(t,i,r)=>{const s=Math.sin(i/127*Math.PI),o=s*s*Math.pow(1-r/127,1.4)*Math.min(1,r/12);return[o,o,o]});return Jt(e,!1,!0)}function si(n,e,t){const i=n.index?n.toNonIndexed():n,r=i.attributes.position.count,s=new Float32Array(r*3),o=new Ge(e),a=new Ge(t??e),l=new Ge;i.computeBoundingBox();const c=i.boundingBox?i.boundingBox.min.y:0,u=i.boundingBox?Math.max(1e-4,i.boundingBox.max.y-c):1;for(let f=0;f<r;f+=1)l.copy(o).lerp(a,(i.attributes.position.getY(f)-c)/u),s[f*3]=l.r,s[f*3+1]=l.g,s[f*3+2]=l.b;return i.setAttribute("color",new Sn(s,3)),i}function hl(n){return Jb(n.map(e=>e.index?e.toNonIndexed():e))}function xn(n,e,t,i,r=1){const s=new um(n.map(h=>new k(h[0],h[1],h[2]))),o=s.computeFrenetFrames(i,!1),a=[],l=[],c=[],u=new k;for(let h=0;h<=i;h+=1){const p=h/i;s.getPoint(p,u);const m=p*(e.length-1),S=Math.min(e.length-2,Math.floor(m)),v=e[S]+(e[S+1]-e[S])*(m-S),d=o.normals[h],g=o.binormals[h];for(let y=0;y<=t;y+=1){const _=y/t*Math.PI*2,M=Math.cos(_)*v,E=Math.sin(_)*v;if(a.push(u.x+d.x*M+g.x*E,u.y+d.y*M+g.y*E,u.z+d.z*M+g.z*E),l.push(y/t,p*r),h<i&&y<t){const x=h*(t+1)+y;c.push(x,x+t+1,x+1,x+1,x+t+1,x+t+2)}}}const f=new kt;return f.setAttribute("position",new st(a,3)),f.setAttribute("uv",new st(l,2)),f.setIndex(c),f.computeVertexNormals(),f}function xs(n,e=18,t=12){const i=Gi(n),r=new In(1,e,t);r.rotateX(Math.PI/2);const s=r.attributes.position,o=r.attributes.uv,a=Array.from({length:7},()=>({x:(i()-.5)*5,y:(i()-.5)*5,z:(i()-.5)*5,o:i()*6.3,a:.05+i()*.09}));for(let l=0;l<s.count;l+=1){const c=s.getX(l),u=s.getY(l),f=s.getZ(l);let h=1;for(const p of a)h+=p.a*(1-2*Math.abs(Math.sin(c*p.x+u*p.y+f*p.z+p.o)));s.setXYZ(l,c*h,u*h*.86,f*h),o.setXY(l,c*.75+u*.4,f*.75+u*.4)}return r.computeVertexNormals(),r}function Jh(n,e){const t=Gi(n),i=xn([[0,0,0],[.05,.3,.04],[-.04,.65,0],[0,.97,.03]],[.09,.07,.05,.02],5,7,6),r=[si(i,4868636,10130484)];for(let s=0;s<e;s+=1){const o=.1+s/e*.86,a=s*2.4+t()*.7,l=(2.1-o*.9)*(.8+t()*.4),c=.12+t()*.05,u=[],f=[],h=[];for(let S=0;S<=4;S+=1){const v=S/4,d=l*v,g=o+(.13*Math.sin(v*2.6)-.07*v*v),y=c*Math.sin(Math.PI*(.1+v*.88))+.008,_=.5*Math.sin(v*3+s);for(const M of[-1,1])u.push(Math.cos(a)*d-Math.sin(a)*y*M,g+_*y*M*.08,Math.sin(a)*d+Math.cos(a)*y*M),f.push(M<0?0:1,v*1.6);if(S<4){const M=S*2;h.push(M,M+1,M+2,M+1,M+3,M+2)}}const p=new kt;p.setAttribute("position",new st(u,3)),p.setAttribute("uv",new st(f,2)),p.setIndex(h),p.computeVertexNormals();const m=new Ge(4147734).lerp(new Ge(12622388),Math.min(1,o*.85+t()*.25));r.push(si(p,m.getHex()))}return hl(r)}function lR(n,e){const t=Gi(n),i=[];for(let r=0;r<e;r+=1){const s=t()*Math.PI*2,o=Math.cos(s)*t()*.5,a=Math.sin(s)*t()*.5,l=.55+t()*.45,c=.25+t()*.45,u=new wr(.075,l,1,3);u.translate(0,l/2,0);const f=u.attributes.position;for(let h=0;h<f.count;h+=1){const p=f.getY(h)/l;f.setXYZ(h,f.getX(h)*(1-p*.8),f.getY(h),p*p*c)}u.rotateY(s),u.translate(o,0,a),u.computeVertexNormals(),i.push(si(u,2904112,8824912))}return hl(i)}class cR{constructor(e,t){this.mood="away",this.x=0,this.z=0,this.cut=0,this.target=-1,this.wait=10,this.heading=0,this.vx=0,this.vz=0,this.roll=0,this.step=0,this.tick=0,this.lost=0,this.group=new Bt,this.body=new Bt,this.legs=[],this.claws=[];const i=xm(e),r=my(e),s=new Lt({color:16738890,map:i.map,bumpMap:r.bump,bumpScale:2.2,roughness:.45,envMapIntensity:1.4,emissive:6951944,emissiveIntensity:.9}),o=new Lt({color:14833724,map:r.map,bumpMap:r.bump,bumpScale:1,roughness:.55,emissive:4853766,emissiveIntensity:.7}),a=new Lt({color:16770760,map:r.map,roughness:.35,emissive:5583650}),l=new Lt({color:2098180,map:r.map,emissive:16733288,emissiveIntensity:2.6}),c=(u,f,h,p=0,m=0,S=0)=>{const v=new It(u,f);return v.position.set(p,m,S),v.castShadow=!0,v.receiveShadow=!0,h.add(v),v};this.group.add(this.body),t.add(this.group),c(xs(12,20,12),s,this.body,0,.62,0).scale.set(1.05,.5,.78);for(let u=0;u<7;u+=1)c(new Uo(.09,.26,6),a,this.body,(u-3)*.27,.98-Math.abs(u-3)*.05,-.12+Math.abs(u-3)*.05);for(const u of[-1,1]){c(new xr(.045,.06,.34,7),o,this.body,u*.26,1,.6),c(new In(.11,10,8),l,this.body,u*.26,1.2,.62);for(let p=0;p<4;p+=1){const m=new Bt;m.position.set(u*.78,.55,.32-p*.28),m.rotation.y=u*(.45-p*.32),this.body.add(m),c(xn([[0,0,0],[u*.6,.38,0],[u*1,.05,0],[u*1.32,-.55,0]],[.13,.11,.08,.02],7,12),o,m),this.legs.push({hip:m,side:u,phase:p*1.6+(u>0?Math.PI:0)})}const f=new Bt;f.position.set(u*.7,.6,.5),this.body.add(f),c(xn([[0,0,0],[u*.45,.1,.3],[u*.3,.1,.78]],[.15,.17,.15],9,10),o,f),c(xn([[u*.3,.1,.72],[u*.46,.12,1.1],[u*.24,.1,1.62]],[.2,.27,.04],10,10),s,f);const h=new Bt;h.position.set(u*.26,.1,.92),f.add(h),c(xn([[0,0,0],[-u*.2,0,.28],[-u*.06,0,.7]],[.12,.1,.03],8,8),a,h),this.claws.push({arm:f,finger:h,side:u})}this.group.scale.setScalar(1.2),this.group.visible=!1}reset(){this.mood="away",this.wait=6,this.target=-1,this.cut=0,this.group.visible=!1}get active(){return this.mood==="walk"||this.mood==="snip"}toss(e,t,i){if(!this.active)return!1;const r=Math.hypot(this.x-e,this.z-t)||.01;return r>3.3?!1:(this.vx=(this.x-e)/r*11,this.vz=(this.z-t)/r*11,this.mood="tossed",this.wait=2.4,this.cut=0,i.tossed(),!0)}spotAt(e){const t=e.mouth+Math.PI*.42;return{x:e.x+Math.sin(t)*(vt+1.5),z:e.z+Math.cos(t)*(vt+1.5)}}update(e,t,i,r,s,o){if(this.tick-=e,this.mood==="away"){if(!i||(this.wait-=e,this.wait>0))return;const a=t.map((h,p)=>({p:h,i:p})).filter(h=>h.p.closed);if(a.length===0)return;const l=a[Math.floor(Math.random()*a.length)];this.target=l.i;const c=this.spotAt(l.p),u=Math.hypot(c.x,c.z)||1,f=Math.atan2(c.x,c.z)+(l.i===0?-.36:.36);this.x=Math.sin(f)*Math.min(52,u+14),this.z=Math.cos(f)*Math.min(52,u+14),this.heading=f+Math.PI,this.mood="walk",this.lost=0,this.cut=0,o.sets(l.p,ya[l.i])}else if(this.mood==="walk"){const a=t[this.target];if(!a.closed){this.leave();return}const l=this.spotAt(a);this.go(e,l.x,l.z,2.7),this.lost+=e,(Math.hypot(l.x-this.x,l.z-this.z)<.7||this.lost>14&&Math.hypot(a.x-this.x,a.z-this.z)<vt+2.4)&&(this.mood="snip")}else if(this.mood==="snip"){const a=t[this.target];if(!a.closed){this.leave();return}this.heading=wo(this.heading,Math.atan2(a.x-this.x,a.z-this.z),e*5),this.cut+=e/r,this.tick<=0&&(this.tick=.85,o.snips()),this.cut>=1&&(o.cuts(a),this.leave())}else if(this.mood==="tossed")this.wait-=e,this.x+=this.vx*e,this.z+=this.vz*e,this.vx*=Math.max(0,1-e*2.4),this.vz*=Math.max(0,1-e*2.4),this.wait<=0&&this.leave();else{const a=Math.hypot(this.x,this.z)||1;this.go(e,this.x/a*60,this.z/a*60,5),a>53&&(this.mood="away",this.wait=s)}}leave(){this.mood="leave",this.cut=0,this.target=-1}go(e,t,i,r){const s=Math.atan2(t-this.x,i-this.z);this.heading=wo(this.heading,s,e*3),this.x+=Math.sin(s)*r*e,this.z+=Math.cos(s)*r*e,this.step+=e*r*3.4;for(const o of ko){const a=this.x-o.x,l=this.z-o.z,c=Math.hypot(a,l)||.01;c<o.r+1.2&&(this.x=o.x+a/c*(o.r+1.2),this.z=o.z+l/c*(o.r+1.2))}}hide(){this.mood="away",this.group.visible=!1}draw(e,t){if(this.group.visible=this.mood!=="away",!this.group.visible)return;const i=this.mood==="tossed";this.roll+=((i?Math.min(1,(2.4-this.wait)*3)*Math.PI:0)-this.roll)*Math.min(1,e*11);const r=i?Math.max(0,Math.sin(Math.min(1,(2.4-this.wait)*1.6)*Math.PI))*2.4+.9:0;this.group.position.set(this.x,Ct(this.x,this.z)+r,this.z),this.group.rotation.y=this.heading,this.body.rotation.z=this.roll,this.body.position.y=this.mood==="walk"?Math.abs(Math.sin(this.step))*.07:0;for(const o of this.legs){const a=i?Math.sin(t*19+o.phase)*.5:Math.sin(this.step+o.phase)*.3;o.hip.rotation.z=o.side*Math.max(-.1,a)*.7,o.hip.rotation.x=a*.3}const s=this.mood==="snip";for(const o of this.claws){const a=s?Math.max(0,Math.sin(t*7.4+(o.side>0?Math.PI:0))):.25;o.finger.rotation.y=o.side*a*.7,o.arm.rotation.y=o.side*(s?-.12:.2)+Math.sin(t*2+o.side)*.08,o.arm.rotation.x=s?-.14-a*.16:0}}}function uR(n,e){const t=iR(n),i=(N,U,W=0)=>new Lt({color:N,map:t.map,bumpMap:t.bump,bumpScale:.2,roughness:U,metalness:W,envMapIntensity:1.4}),r=i(2572364,.6),s=i(15761466,.55),o=i(15909692,.32,.35),a=i(15761466,.45),l=i(12109e3,.3,.85),c=i(13209450,.7),u=new Lt({color:666160,roughness:.08,metalness:.2,map:t.map,emissive:3116944,emissiveIntensity:.35}),f=new Lt({color:3811856,map:t.map,emissive:16762984,emissiveIntensity:2.6,roughness:.2}),h=i(10121280,.8),p=new Bt,m=new Bt;p.add(m),e.add(p);const S=(N,U,W,L=0,P=0,z=0)=>{const b=new It(N,U);return b.position.set(L,P,z),b.castShadow=!0,b.receiveShadow=!0,W.add(b),b};S(xn([[0,0,-.62],[0,.02,-.2],[0,.05,.25],[0,.04,.62]],[.2,.27,.36,.16],14,12),r,m).scale.set(1.18,.86,1),S(new Ua(.29,.055,8,22),s,m,0,.01,-.24).scale.set(1.18,.9,1);for(const N of[-1,1])S(new _u(.16,.72,6,14).rotateX(Math.PI/2),o,m,N*.18,.4,.04),S(new xr(.06,.06,.16,10).rotateX(Math.PI/2),l,m,N*.18,.4,.58),S(xn([[N*.18,.42,.62],[N*.34,.4,.75],[N*.24,.12,.98]],[.035,.035,.035],6,10),a,m),S(new Is(.07,.05,.7),s,m,N*.3,.27,.12);S(new Is(.56,.05,.09),l,m,0,.5,.2);const v=new Bt;v.position.set(0,.1,.84),m.add(v),S(new In(.23,18,14),r,v),S(new In(.19,14,10),c,v,0,-.03,.08),S(new _u(.09,.2,6,12).rotateZ(Math.PI/2),u,v,0,.05,.2),S(new Ua(.235,.03,6,20),s,v).rotation.x=.35;const d=[-1,1].map(N=>{const U=new Bt;U.position.set(N*.16,0,-.6),m.add(U),S(xn([[0,0,0],[0,0,-.3],[0,0,-.6]],[.15,.13,.1],10,6),r,U);const W=new Bt;W.position.z=-.58,U.add(W),S(xn([[0,0,0],[0,0,-.26],[0,0,-.5]],[.1,.1,.07],10,6),r,W),S(new Ua(.1,.03,6,14),s,W,0,0,-.3);const L=new Bt;L.position.z=-.5,W.add(L);const P=new hm;return P.moveTo(-.08,.05),P.lineTo(-.2,-.72),P.quadraticCurveTo(0,-.62,.2,-.72),P.lineTo(.08,.05),P.closePath(),S(new Hu(P,{depth:.03,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:1}).rotateX(Math.PI/2),a,L),{hip:U,knee:W,fin:L,side:N}}),g=new Bt;g.position.set(-.36,.05,.42),m.add(g),S(xn([[0,0,0],[-.28,-.05,-.18],[-.32,-.08,-.52]],[.12,.09,.07],9,8),r,g),S(new In(.085,10,8),a,g,-.32,-.08,-.58);const y=new Bt;y.position.set(.36,.05,.42),m.add(y),S(xn([[0,0,0],[.24,-.02,.2],[.2,0,.56]],[.12,.09,.07],9,8),r,y),S(new In(.09,10,8),a,y,.2,0,.6),S(xn([[.22,.02,-.5],[.2,.02,.6],[.2,.04,1.35],[.05,.06,1.72],[-.2,.06,1.62],[-.2,.04,1.4]],[.04,.042,.04,.036,.032,.03],7,30,4),h,y);const _=S(new In(.15,14,10),f,y,-.2,-.02,1.26);_.castShadow=!1,S(new xr(.06,.13,.09,10),l,y,-.2,.14,1.26),m.scale.setScalar(1.32);const M=new _l(16761466,46,17,1.6);e.add(M);const E=new Ww(16769712,190,24,.44,.75,1.5);e.add(E,E.target);const x=new k;let w=0,D=0,R=0;return{group:p,lantern:M,beam:E,lampAt:x,update(N,U){const W=U.kicking?19:2.4+U.speed*6.5;w+=N*W;const L=U.kicking?.62:.14+U.speed*.3;for(const z of d){const b=Math.sin(w+(z.side>0?Math.PI:0)),I=Math.sin(w-.9+(z.side>0?Math.PI:0));z.hip.rotation.x=b*L*.8,z.knee.rotation.x=I*L*.7-L*.3,z.fin.rotation.x=Math.sin(w-1.7+(z.side>0?Math.PI:0))*L*1.3}D+=(Math.max(-.5,Math.min(.5,U.turning*.12))-D)*Math.min(1,N*7),R+=((U.speed>.1?.04:-.24)-R)*Math.min(1,N*3),m.rotation.set(R,0,D+Math.sin(w)*.05),m.position.y=Math.sin(U.time*1.3)*.09,v.rotation.y=Math.sin(U.time*.7)*.14,y.rotation.set(-.1-U.ringing*.35*Math.sin(U.ringing*26),Math.sin(U.time*1.1)*.05+U.ringing*.3,0),g.rotation.y=Math.sin(w*.5)*.16,f.emissiveIntensity=2.4+U.ringing*3.5,p.updateMatrixWorld(!0),_.getWorldPosition(x),M.position.set(x.x,x.y+.5,x.z),E.position.copy(x);const P=p.rotation.y;E.target.position.set(x.x+Math.sin(P)*9,x.y-3.4,x.z+Math.cos(P)*9)}}}const Dr=40,Qh=.23,xi=12,lr=Math.atan2(Mt.x,Mt.z);class hR{constructor(e,t){this.mood="den",this.x=Mt.x,this.z=Mt.z,this.held=null,this.warning=0,this.y=0,this.heading=lr+Math.PI,this.wait=0,this.rest=0,this.rethink=0,this.prey=null,this.atDiver=!1,this.net=-1,this.lastNet=-1,this.grudge=0,this.heardFor=0,this.heardX=0,this.heardZ=0,this.speed=0,this.wave=0,this.group=new Bt,this.head=new Bt,this.jaw=new Bt,this.spine=[],this.side=new k,this.along=new k,this.point=new k;const i=nR(e);i.map.repeat.set(2,1),i.bump.repeat.set(2,1);const r=new Lt({map:i.map,bumpMap:i.bump,bumpScale:1.6,roughness:.36,envMapIntensity:1.6,side:dn,emissive:2767378,emissiveMap:i.map,emissiveIntensity:1.6}),s=new Lt({color:10500682,map:i.bump,roughness:.4}),o=new Lt({color:16052186,map:i.bump,roughness:.35,emissive:6314568});this.eye=new Lt({color:1054720,map:i.bump,emissive:14090042,emissiveIntensity:3});const a=(Dr+1)*(xi+1);this.body=new kt,this.body.setAttribute("position",new Sn(new Float32Array(a*3),3).setUsage(kc));const l=new Float32Array(a*2),c=[];for(let h=0;h<=Dr;h+=1){for(let p=0;p<=xi;p+=1){const m=h*(xi+1)+p;l[m*2]=p/xi,l[m*2+1]=h/Dr*5,h<Dr&&p<xi&&c.push(m,m+1,m+xi+1,m+1,m+xi+2,m+xi+1)}this.spine.push(new k)}this.body.setAttribute("uv",new Sn(l,2)),this.body.setIndex(c);const u=new It(this.body,r);u.castShadow=!0,u.receiveShadow=!0,u.frustumCulled=!1,this.group.add(u);const f=(h,p,m,S=0,v=0,d=0)=>{const g=new It(h,p);return g.position.set(S,v,d),g.castShadow=!0,m.add(g),g};f(xn([[0,.02,-.35],[0,.14,.05],[0,.12,.5],[0,.05,1.02]],[.4,.46,.33,.13],14,12,.6),r,this.head).scale.y=.85,this.head.add(this.jaw),this.jaw.position.set(0,-.1,.05),f(xn([[0,-.06,-.1],[0,-.1,.4],[0,-.04,.92]],[.33,.24,.1],12,10,.5),r,this.jaw).scale.y=.6,f(new In(.2,10,8),s,this.head,0,-.03,.42).scale.set(1,.5,2);for(let h=0;h<6;h+=1){const p=.42+h*.1;for(const m of[-1,1])f(new Uo(.028,.16,5).rotateX(Math.PI),o,this.head,m*(.25-h*.03),-.06,p),f(new Uo(.026,.14,5),o,this.jaw,m*(.22-h*.028),.06,p-.05)}for(const h of[-1,1])f(new In(.075,12,10),this.eye,this.head,h*.25,.32,.42).castShadow=!1;this.head.scale.setScalar(1.15),this.group.add(this.head),t.add(this.group),this.reset()}reset(){this.held=null,this.prey=null,this.hide(14),this.grudge=0,this.heardFor=0,this.warning=0,this.net=-1,this.lastNet=-1}get hunting(){return this.mood!=="den"&&this.mood!=="slip"}get pen(){return this.hunting?this.net:-1}get threatening(){return this.mood==="coil"||this.mood==="strike"}hear(e,t){this.heardFor=9,this.heardX=e,this.heardZ=t,this.mood==="den"&&(this.wait=Math.min(this.wait,2.5))}dazzle(e,t,i,r){return!this.hunting||this.mood==="flee"||Math.hypot(this.x-e,this.z-t)>i?!1:(this.letGo(r),this.mood="flee",this.warning=0,this.net>=0&&(this.lastNet=this.net,this.net=-1),!0)}letGo(e){const t=this.held;this.held=null,this.prey=null,t&&(t.state="free",t.panic=1.2,t.stirred=9,e.drops(t))}hide(e){this.mood="den",this.wait=e,this.x=Mt.x+Math.sin(lr)*5,this.z=Mt.z+Math.cos(lr)*5,this.heading=lr+Math.PI,this.speed=0,this.y=Ct(Mt.x,Mt.z)+1.1,this.spine.forEach((t,i)=>t.set(this.x+Math.sin(lr)*i*Qh,this.y,this.z+Math.cos(lr)*i*Qh))}pick(e){let t=-1/0;const i=this.prey;this.prey=null;for(const r of e.flock.horses){if(r.state!=="free")continue;let s=12;for(const l of e.flock.horses)l!==r&&l.state==="free"&&(s=Math.min(s,Math.hypot(l.x-r.x,l.z-r.z)));const o=Math.min(16,Math.hypot(r.x-e.diverX,r.z-e.diverZ));let a=s*.8+o*.7-Math.hypot(r.x-this.x,r.z-this.z)*.4;e.flock.hidden(r)&&(a-=9),this.heardFor>0&&Math.hypot(r.x-this.heardX,r.z-this.heardZ)<14&&(a+=14),r===i&&(a+=2),r.numb>0&&(a+=10),a>t&&(t=a,this.prey=r)}}swim(e,t,i,r,s){return this.heading=wo(this.heading,Math.atan2(t-this.x,i-this.z),s*e),this.speed+=(r-this.speed)*Math.min(1,e*4),this.x+=Math.sin(this.heading)*this.speed*e,this.z+=Math.cos(this.heading)*this.speed*e,Math.hypot(t-this.x,i-this.z)}update(e,t,i){var s;this.heardFor=Math.max(0,this.heardFor-e),this.rest=Math.max(0,this.rest-e);const r=Math.hypot(t.diverX-this.x,t.diverZ-this.z);if(this.mood==="den")t.awake&&(this.wait-=e),t.ramming&&(this.wait=Math.min(this.wait,4)),this.wait<=0&&(t.flock.count("free")>0||t.ramming)&&(this.mood="prowl",this.rest=1.5,this.rethink=0,i.leaves());else if(this.mood==="prowl"){if(this.rethink-=e,t.ramming&&t.pens.every(a=>a.closed)){this.stalkNet(e,t,i),this.clear(t),this.follow(e);return}if(this.net=-1,(this.rethink<=0||!this.prey||this.prey.state!=="free")&&(this.pick(t),this.rethink=1.6),this.grudge=r<6.5?this.grudge+e:Math.max(0,this.grudge-e*.5),!this.prey){this.mood="flee";return}const o=this.swim(e,this.prey.x,this.prey.z,5.2*t.pace,2.6);this.rest<=0&&this.grudge>1.6&&r<7.5?(this.atDiver=!0,this.coil(t,i)):this.rest<=0&&o<6.2&&(this.atDiver=!1,this.coil(t,i))}else if(this.mood==="coil"){if(this.wait-=e,this.warning=1,t.diverKicking&&r<3){this.warning=0,this.settle(5),i.parried(),this.clear(t),this.follow(e);return}const o=this.net>=0?t.pens[this.net]:this.prey,a=this.atDiver||!o?t.diverX:o.x,l=this.atDiver||!o?t.diverZ:o.z;this.speed+=(.7-this.speed)*Math.min(1,e*6),this.wait>.2&&(this.heading=wo(this.heading,Math.atan2(a-this.x,l-this.z),5*e)),this.x+=Math.sin(this.heading)*this.speed*e,this.z+=Math.cos(this.heading)*this.speed*e,this.wait<=0&&(this.mood="strike",this.wait=.6,this.speed=15.5,i.strikes())}else if(this.mood==="strike"){this.wait-=e,this.warning=Math.max(0,this.warning-e*3),this.x+=Math.sin(this.heading)*this.speed*e,this.z+=Math.cos(this.heading)*this.speed*e;const o=this.x+Math.sin(this.heading)*.9,a=this.z+Math.cos(this.heading)*.9;if(t.jellies.touching(o,a,.5))this.stun(i);else if(this.net>=0&&Math.hypot(this.x-t.pens[this.net].x,this.z-t.pens[this.net].z)<vt+1.7){const l=t.pens[this.net];this.settle(2.8),i.rams(l),l.closed||(this.lastNet=this.net,this.net=-1)}else if(Math.hypot(t.diverX-o,t.diverZ-a)<1.6&&!t.diverKicking&&i.bites(this.x,this.z))this.settle(6);else for(const l of t.flock.horses)if(!(l.state!=="free"||Math.hypot(l.x-o,l.z-a)>1.45)){l.state="held",l.called=0,this.held=l,this.mood="carry",i.catches(l);break}this.mood==="strike"&&this.wait<=0&&this.settle(2.6)}else if(this.mood==="recoil")this.wait-=e,this.swim(e,this.x+Math.sin(this.heading+1.2)*5,this.z+Math.cos(this.heading+1.2)*5,3,1.6),this.wait<=0&&(this.mood="prowl",this.rethink=0);else if(this.mood==="carry"){if(t.diverKicking&&r<2.6){this.letGo(i),this.mood="flee";return}if(this.swim(e,Mt.x,Mt.z,3.9*Math.sqrt(t.pace),2.6)<1.8){const o=this.held;this.held=null,o&&(o.state="gone",i.eats(o)),this.mood="slip",this.wait=1.8}}else this.mood==="stun"?(this.wait-=e,this.speed*=Math.max(0,1-e*5),this.heading+=Math.sin(this.wait*9)*e*1.4,this.wait<=0&&(this.mood="flee")):this.mood==="flee"?this.swim(e,Mt.x,Mt.z,9.5,4)<1.8&&(this.mood="slip",this.wait=1.6):this.slip(e,t.pace);(this.mood==="prowl"||this.mood==="coil"||this.mood==="carry")&&((s=t.jellies.touching(this.x,this.z,.3))!=null&&s.lit)&&this.stun(i),this.clear(t),this.follow(e),this.carry(e)}stun(e){this.letGo(e),this.mood="stun",this.wait=5,this.warning=0,this.net=-1,e.stung()}stalkNet(e,t,i){if(this.net<0){let o=1/0;t.pens.forEach((a,l)=>{const c=Math.hypot(a.x-this.x,a.z-this.z)+(l===this.lastNet?60:0)+Math.random()*40;c<o&&(o=c,this.net=l)}),this.lastNet=this.net}const r=t.pens[this.net],s=this.swim(e,r.x,r.z,5.6*t.pace,2.8);this.rest<=0&&s<vt+5.4&&(this.atDiver=!1,this.coil(t,i))}idle(e,t){this.warning=0,this.mood==="slip"?this.slip(e,1):this.mood!=="den"?this.swim(e,Mt.x,Mt.z,4,2.4)<1.8&&(this.mood="slip",this.wait=1.8):this.wait=11,this.around(t),this.follow(e),this.carry(e)}coil(e,t){this.mood="coil",this.wait=(this.net>=0?1.5:.95)/Math.sqrt(e.pace),t.coils(this.atDiver,this.net>=0)}settle(e){this.mood="recoil",this.wait=1.3,this.rest=e,this.grudge=0}slip(e,t){this.wait-=e,this.heading=wo(this.heading,lr,6*e),this.x+=Math.sin(lr)*6*e,this.z+=Math.cos(lr)*6*e,this.wait<=0&&this.hide(12/t)}clear(e){if(this.around(e.pens),!(this.mood!=="prowl"&&this.mood!=="carry"))for(const t of e.jellies.list){if(!t.live)continue;const i=this.x-t.x,r=this.z-t.z,s=Math.hypot(i,r)||.01,o=Fe.jellyReach+1.2;s<o&&(this.x=t.x+i/s*o,this.z=t.z+r/s*o)}}around(e){const t=(i,r,s)=>{const o=this.x-i,a=this.z-r,l=Math.hypot(o,a)||.01;l<s&&(this.x=i+o/l*s,this.z=r+a/l*s)};for(const i of e)t(i.x,i.z,vt+1);for(const i of ko)t(i.x,i.z,i.r+.6)}carry(e){if(!this.held)return;const t=this.held,i=Math.min(1,e*18);t.x+=(this.x+Math.sin(this.heading)*1.15-t.x)*i,t.z+=(this.z+Math.cos(this.heading)*1.15-t.z)*i,t.y+=(this.y+.1-t.y)*i,t.vx=0,t.vz=0,t.heading=this.heading+Math.PI/2+Math.sin(this.wave*3)*.4}follow(e){this.group.visible=this.mood!=="den";const i=(this.mood==="slip"||this.mood==="den"?Ct(Mt.x,Mt.z):Ct(this.x,this.z))+1.15;this.y+=(i+(this.mood==="coil"?.5:0)-this.y)*Math.min(1,e*5),this.wave+=e*(1.6+this.speed*.9);const r=this.spine[0];r.set(this.x,this.y,this.z);for(let l=1;l<=Dr;l+=1){const c=this.spine[l],u=this.spine[l-1];this.along.subVectors(c,u);const f=this.along.length()||1;c.copy(u).addScaledVector(this.along,Qh/f)}const s=this.body.attributes.position,o=this.mood==="coil"?.55:.3;for(let l=0;l<=Dr;l+=1){const c=l/Dr,u=this.spine[Math.max(0,l-1)],f=this.spine[Math.min(Dr,l+1)];this.along.subVectors(u,f).normalize(),this.side.set(this.along.z,0,-this.along.x).normalize(),this.point.copy(this.spine[l]).addScaledVector(this.side,Math.sin(this.wave-l*.3)*o*Math.min(1,c*3));const h=.42*Math.min(1,.85+c*2)*Math.pow(1-c*.98,.55);for(let p=0;p<=xi;p+=1){const m=p/xi*Math.PI*2,S=Math.cos(m),v=p===0||p===xi?.3*Math.min(1,c*6)*(1-c*.7):0,d=Math.sin(m)*h*.82;s.setXYZ(l*(xi+1)+p,this.point.x+this.side.x*d,this.point.y+S*h+v,this.point.z+this.side.z*d)}}s.needsUpdate=!0,this.body.computeVertexNormals(),this.head.position.copy(r),this.head.rotation.set(this.mood==="coil"?-.12:0,this.heading,Math.sin(this.wave)*.05);const a=this.mood==="stun"?.7:this.mood==="coil"?.5:this.mood==="strike"?.8:this.mood==="carry"?.42:.12+Math.sin(this.wave*.7)*.06;this.jaw.rotation.x+=(a-this.jaw.rotation.x)*Math.min(1,e*12),this.eye.emissiveIntensity=this.mood==="stun"?.3:2.4+this.warning*5}get homeward(){return Math.hypot(this.x-Mt.x,this.z-Mt.z)}}const fR=`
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
  transformed += inverse(mat3(instanceMatrix)) * lean;
}
#endif
`,dR=`
#include <project_vertex>
{
  vec4 seaPoint = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
    seaPoint = instanceMatrix * seaPoint;
  #endif
  vSea = (modelMatrix * seaPoint).xyz;
}
`,pR=`
#include <clipping_planes_fragment>
{
  vec3 line = uFocus - cameraPosition;
  float t = clamp(dot(vSea - cameraPosition, line) / dot(line, line), 0.0, 1.0);
  float gap = distance(vSea, cameraPosition + line * t);
  float keep = max(smoothstep(2.6, 7.0, gap), 1.0 - smoothstep(uFocus.y - 1.6, uFocus.y + 0.4, vSea.y));
  float grain = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715))));
  if (keep < grain + 0.02) discard;
}
`,mR=`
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
  totalEmissiveRadiance += diffuseColor.rgb * uCausticLight * (min(a, b) * 1.25 + a * b * 0.9) * smoothstep(0.1, 0.8, abs(seaFacing.y));
}
#endif
`;function Hr(n,e,t){const i=`sea-${t.caustics?1:0}${t.sway?1:0}${t.thin?1:0}${t.glow?1:0}`;return n.customProgramCacheKey=()=>i,n.onBeforeCompile=r=>{r.uniforms.uTime=e.uTime,r.uniforms.uFocus=e.uFocus,r.uniforms.uCaustic=e.uCaustic,r.uniforms.uCausticLight=e.uCausticLight,r.uniforms.uSurge=e.uSurge;const s=`uniform float uTime;
uniform vec3 uFocus;
varying vec3 vSea;
`;r.vertexShader=s+`uniform float uSurge;
`+r.vertexShader.replace("#include <project_vertex>",dR),t.sway&&(r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",fR));const o=`${t.caustics?`#define SEA_CAUSTICS
`:""}${t.glow?`#define SEA_GLOW
`:""}`;r.fragmentShader=o+s+`uniform sampler2D uCaustic;
uniform vec3 uCausticLight;
`+r.fragmentShader.replace("#include <emissivemap_fragment>",mR),t.thin&&(r.fragmentShader=r.fragmentShader.replace("#include <clipping_planes_fragment>",pR))},n}const ua=15,pc=new Ge(16757066),gR=new Ge(5238976),vR=new Ge(2779770),xR=new Ge(16733288);function _R(n,e,t){const i=Gi(77),r=rR(n),s=Hr(new Lt({map:r.map,bumpMap:r.bump,bumpScale:2,roughness:.85}),t,{caustics:!0}),o=new Lt({map:r.map,bumpMap:r.bump,bumpScale:1,color:15259816,roughness:.95}),a=oR(n),l=new Lt({map:a,alphaTest:.4,side:dn,roughness:.9}),c=Xu(n),u=[],f=[],h=new xr(.13,.19,2.6,8),p=new xr(.18,.26,3.9,10),m=new In(.36,16,12),S=new k(0,1,0),v=(g,y,_,M,E,x,w)=>{const D=[],R=[],N=[];for(let W=0;W<=w;W+=1){const L=W/w,P=g+(y-g)*L,z=x*Math.abs(Math.sin(L*Math.PI*(w/3)));if(D.push(Math.sin(P)*_,M,Math.cos(P)*_,Math.sin(P)*_,E-z,Math.cos(P)*_),R.push((y-g)*_*L/1.5,0,(y-g)*_*L/1.5,(E-M)/1.5),W<w){const b=W*2;N.push(b,b+2,b+1,b+1,b+2,b+3)}}const U=new kt;return U.setAttribute("position",new st(D,3)),U.setAttribute("uv",new st(R,2)),U.setIndex(N),U.computeVertexNormals(),U};for(const g of Oo){const y=Math.atan2(-g.x,-g.z),_=new Bt;_.position.set(g.x,Ct(g.x,g.z),g.z),e.add(_);const M=(L,P)=>{const z=new It(L,P);return z.castShadow=!0,z.receiveShadow=!0,_.add(z),z},E=y+vs,x=y+Math.PI*2-vs,w=[];for(let L=0;L<ua;L+=1){const P=E+(x-E)*L/(ua-1),z=L===0||L===ua-1,b=M(z?p:h,s);b.position.set(Math.sin(P)*vt,z?1.7:1.1,Math.cos(P)*vt),b.rotation.set((i()-.5)*.14,i()*6,(i()-.5)*.14),w.push(new k(Math.sin(P)*vt,2.05,Math.cos(P)*vt))}M(v(E,x,vt,0,2.05,.25,(ua-1)*3),l);for(const L of[.15,-.95]){const P=w.flatMap((z,b)=>{const I=new k(z.x,z.y+L,z.z);return b===w.length-1?[I]:[I,I.clone().lerp(w[b+1],.5).setY(z.y+L-.22)]});M(new fm(new um(P),ua*6,.055,5,!1),o)}for(const L of[-1,1]){const P=y+L*vs,z=new k(Math.sin(P)*vt,.95,Math.cos(P)*vt);for(let b=1;b<=2;b+=1){const I=b*1.7,F=y+L*.75,G=M(h,s);G.position.set(Math.sin(P)*vt+Math.sin(F)*I,.4,Math.cos(P)*vt+Math.cos(F)*I);const Z=G.position.clone().setY(.95),pe=M(new xr(.055,.055,z.distanceTo(Z),5),o);pe.position.copy(z).add(Z).multiplyScalar(.5),pe.quaternion.setFromUnitVectors(S,Z.clone().sub(z).normalize()),z.copy(Z)}}const D=new Lt({color:3351057,emissive:pc.clone(),emissiveIntensity:2.4,roughness:.25,map:r.map}),R=new fi({map:c,color:pc.clone(),transparent:!0,opacity:.35,blending:Ti,depthWrite:!1});for(const L of[-1,1]){const P=y+L*vs,z=M(m,D);z.castShadow=!1,z.position.set(Math.sin(P)*vt,3.85,Math.cos(P)*vt)}const N=new It(new Ns(vt*1.5,40).rotateX(-Math.PI/2),R);N.position.y=.12,_.add(N);const U=new _l(pc,60,20,1.7);U.position.set(Math.sin(y)*3,4.2,Math.cos(y)*3),_.add(U);const W=M(v(y-vs,y+vs,vt,0,2.4,.15,9),l);W.scale.y=.02,u.push({x:g.x,z:g.z,mouth:y,count:0,closed:!1,lit:!1,wear:0,jolt:0,paid:!1}),f.push({lamp:D,halo:R,light:U,gate:W,group:_,glow:0,lit:0,flash:0})}const d=new Ge;return{list:u,reset(){u.forEach((g,y)=>{g.count=0,g.closed=!1,g.wear=0,g.jolt=0,g.paid=!1,g.lit=y===fy})},update(g,y){u.forEach((_,M)=>{const E=f[M],x=_.closed?1:0;x===1&&E.glow<.01&&(E.flash=1),E.glow+=(x-E.glow)*Math.min(1,g*3.5),_.lit&&E.lit<.01&&(E.flash=1),E.lit+=((_.lit?1:0)-E.lit)*Math.min(1,g*3),E.flash=Math.max(0,E.flash-g*.8),_.jolt=Math.max(0,_.jolt-g*1.6),d.copy(vR).lerp(pc,E.lit).lerp(gR,E.glow).lerp(xR,Math.min(.85,_.jolt+(_.closed?_.wear*.3:0)));const w=n.reducedMotion?0:_.jolt*.07;E.group.rotation.set(Math.sin(y*31)*w,0,Math.cos(y*27)*w);const D=1+Math.sin(y*1.7+M*2)*.12,R=(.6+_.count/Fe.penHolds*.7)*(.22+E.lit*.78);E.lamp.emissive.copy(d),E.lamp.emissiveIntensity=2.1*D+E.flash*2,E.halo.color.copy(d),E.halo.opacity=(.22+E.flash*.3)*R*D,E.light.color.copy(d),E.light.intensity=52*R*D+E.flash*160,E.gate.scale.y=.02+Math.max(E.glow,1-E.lit)*.98})}}}function yR(n,e,t,i){const r=e-n.x,s=t-n.z,o=Math.hypot(r,s),a=vt+.7;if(o>a||o<.001)return null;if(i&&n.lit&&!n.closed&&o>vt-1.2){let l=(Math.atan2(r,s)-n.mouth)%(Math.PI*2);if(l>Math.PI&&(l-=Math.PI*2),l<-Math.PI&&(l+=Math.PI*2),Math.abs(l)<vs-.08)return null}return{x:n.x+r/o*a,z:n.z+s/o*a}}const mc=Fe.herd/Mu.length,MR=new Ge(6966480),Xg=[16757310,16747082,16765802,16740221];function SR(){const t=[];t.push(si(xn([[0,.72,.16],[0,.6,-.04],[0,.34,-.02],[0,.06,.12],[0,-.24,.02],[0,-.5,-.1],[0,-.72,-.02],[0,-.74,.16],[0,-.6,.2],[0,-.54,.1]],[.13,.13,.17,.23,.15,.095,.07,.052,.036,.018],12,34,5),9067080,16777215));const i=new In(.17,14,10);i.scale(.82,.95,1.15),i.translate(0,.78,.22),t.push(si(i,16777215)),t.push(si(xn([[0,.76,.32],[0,.71,.48],[0,.66,.66]],[.085,.052,.07],9,6),16777215));for(const[o,a,l,c]of[[0,1.02,.14,.2],[.07,.97,.2,.13],[-.07,.97,.2,.13],[0,.95,.04,.13]]){const u=new Uo(.035,c,5);u.translate(o,a,l),t.push(si(u,16777215))}const r=(o,a)=>{const l=new hm;return l.moveTo(0,-a/2),l.quadraticCurveTo(-o*1.3,-a*.4,-o,a*.1),l.quadraticCurveTo(-o*.7,a*.6,0,a/2),l.closePath(),new Hu(l,{depth:.015,bevelEnabled:!1})},s=r(.26,.46);s.rotateY(-Math.PI/2),s.translate(0,.16,-.08),t.push(si(s,14211288));for(const o of[-1,1]){const a=r(.17,.2);a.rotateY(o>0?Math.PI-.5:.5),a.translate(o*.1,.64,.1),t.push(si(a,15263976));const l=new In(.045,8,6);l.translate(o*.125,.81,.29),t.push(si(l,394244))}return hl(t)}class wR{constructor(e,t,i){this.horses=[],this.tones=[],this.matrix=new wt,this.lift=new k,this.ahead=new k,this.side=new k,this.scale=new k,this.tint=new Ge,this.cover=()=>!1;const r=tR(e),s=Hr(new Lt({map:r.map,bumpMap:r.bump,bumpScale:1.4,roughness:.42,vertexColors:!0,emissive:16777215,emissiveMap:r.map,emissiveIntensity:.8}),i,{glow:!0});this.mesh=new rl(SR(),s,Fe.herd),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,t.add(this.mesh);const o=new fi({map:Xu(e),transparent:!0,opacity:.3,blending:Ti,depthWrite:!1});this.halo=new rl(new wr(1,1),o,Fe.herd*2),this.halo.frustumCulled=!1,this.halo.renderOrder=4,t.add(this.halo),this.light=new _l(16754768,0,18,1.6),t.add(this.light);for(let a=0;a<Fe.herd;a+=1){const l=new Ge(Xg[a*7%Xg.length]);this.tones.push(l),this.mesh.setColorAt(a,l),this.halo.setColorAt(a*2,l),this.halo.setColorAt(a*2+1,l),this.horses.push({state:"free",x:0,y:0,z:0,vx:0,vz:0,heading:0,called:0,panic:0,stirred:0,numb:0,shown:0,pen:-1,slot:0,phase:a*1.7,size:.92+a*5%7*.035,glow:1})}this.reset()}reset(){this.horses.forEach((e,t)=>{const i=t%mc,r=Mu[Math.floor(t/mc)][Math.floor(i/3)],s=i%3/3*Math.PI*2+t;e.state="away",e.numb=0,e.shown=0,e.x=r.x+Math.cos(s)*1.8,e.z=r.z+Math.sin(s)*1.8,e.y=Ct(e.x,e.z)+1.7,e.vx=0,e.vz=0,e.heading=s,e.called=0,e.panic=0,e.stirred=0,e.pen=-1,e.slot=0,e.glow=1})}bring(e){const t=this.horses.slice(e*mc,(e+1)*mc).filter(i=>i.state==="away");for(const i of t)i.state="free",i.shown=0,i.glow=2.4;return t}escape(e,t,i){const r=this.horses.filter(s=>s.state==="penned"&&s.pen===e).sort((s,o)=>o.slot-s.slot).slice(0,i);return r.forEach((s,o)=>{const a=t.mouth+(o-(r.length-1)/2)*.5;s.state="free",s.pen=-1,s.x=t.x+Math.sin(a)*(vt+1.4),s.z=t.z+Math.cos(a)*(vt+1.4),s.vx=Math.sin(a)*6,s.vz=Math.cos(a)*6,s.panic=1.4,s.stirred=0,s.called=0,s.glow=2.6}),r}count(e){let t=0;for(const i of this.horses)i.state===e&&(t+=1);return t}call(e,t){const i=s=>Math.hypot(s.x-e,s.z-t),r=this.horses.filter(s=>s.state==="free"&&s.numb<=0&&i(s)<Fe.chimeReach).sort((s,o)=>i(s)-i(o)).slice(0,Fe.chimeHolds);for(const s of r)s.called=Fe.chimeTime,s.panic=0,s.stirred=14,s.glow=1.9;return r.length}scatter(e,t,i,r){for(const s of this.horses){const o=Math.hypot(s.x-e,s.z-t);s.state!=="free"||s.numb>0||o>i||(s.panic=r,s.called=0,s.vx=(s.x-e)/(o||1)*7,s.vz=(s.z-t)/(o||1)*7)}}update(e,t,i){for(const r of this.horses){if(r.state==="gone"||r.state==="held"||r.state==="away")continue;r.shown=Math.min(1,r.shown+e*.8),r.called=Math.max(0,r.called-e),r.panic=Math.max(0,r.panic-e),r.stirred=Math.max(0,r.stirred-e),r.glow+=(1-r.glow)*Math.min(1,e*1.2),r.state==="penned"?this.rest(r,e,t,i.pens[r.pen]):r.numb>0?this.hang(r,e,i):this.roam(r,e,t,i);const s=r.numb>0?-.7:Math.sin(t*1.6+r.phase)*.22;r.y+=(Ct(r.x,r.z)+1.75+s-r.y)*Math.min(1,e*5);const o=Math.hypot(r.vx,r.vz);if(o>.25){let a=(Math.atan2(r.vx,r.vz)-r.heading)%(Math.PI*2);a>Math.PI&&(a-=Math.PI*2),a<-Math.PI&&(a+=Math.PI*2),r.heading+=a*Math.min(1,e*(2+o))}}}rest(e,t,i,r){const s=e.slot/Fe.penHolds*Math.PI*2+i*.22,o=e.slot===0?.6:2.5,a=r.x+Math.cos(s)*o-e.x,l=r.z+Math.sin(s)*o-e.z,c=Math.min(1,t*2);e.vx+=(a*1.2-e.vx)*c,e.vz+=(l*1.2-e.vz)*c,e.x+=e.vx*t,e.z+=e.vz*t}hang(e,t,i){e.numb=Math.max(0,e.numb-t);const r=Math.min(1,t*2);e.vx+=(i.currentX*.5-e.vx)*r,e.vz+=(i.currentZ*.5-e.vz)*r,e.x+=e.vx*t,e.z+=e.vz*t,this.contain(e,i),!(!i.playing||Math.hypot(e.x-i.diverX,e.z-i.diverZ)>2.1)&&(e.numb=0,e.glow=2.4,e.stirred=9,i.woke(e))}roam(e,t,i,r){let s=Math.sin(i*.31+e.phase*2.1)*.55+r.currentX,o=Math.cos(i*.27+e.phase*1.7)*.55+r.currentZ,a=1.4,l=0,c=0,u=0;for(const m of this.horses){if(m===e||m.state!=="free")continue;const S=m.x-e.x,v=m.z-e.z,d=Math.hypot(S,v)||.01;if(d<1.7){const g=(1.7-d)*2.4;s-=S/d*g,o-=v/d*g}d<8&&(l+=1,c+=S,u+=v,s+=m.vx*.05,o+=m.vz*.05)}if(l>0&&(s+=c/l*.16,o+=u/l*.16),r.playing){const m=e.x-r.diverX,S=e.z-r.diverZ,v=Math.hypot(m,S)||.01;if(r.lure&&v<Fe.lureReach&&e.panic<=0&&(e.called=Math.max(e.called,.4),e.stirred=9,e.glow=Math.max(e.glow,1.5)),r.stings(e.x,e.z)){e.numb=14,e.called=0,e.panic=0,e.glow=2.2,r.stung(e);return}if(e.called<=0)for(const d of r.jellies){const g=e.x-d.x,y=e.z-d.z,_=Math.hypot(g,y)||.01;d.live&&_<4.6&&(s+=g/_*(4.6-_)*2.2,o+=y/_*(4.6-_)*2.2,a=Math.max(a,2.6))}if(e.called>0){const d=v>2.8?Math.min(6.4,(v-2.8)*2.2+1):-1.2;s-=m/v*d,o-=S/v*d,a=6.3}else if(v<7){const d=1-v/7;s+=m/v*(1.4+d*6),o+=S/v*(1.4+d*6),a=2.6+d*4,e.stirred=9}if(r.threat){const d=e.x-r.threat.x,g=e.z-r.threat.z,y=Math.hypot(d,g)||.01;y<7&&(s+=d/y*(7-y)*1.6,o+=g/y*(7-y)*1.6,a=Math.max(a,4.6),e.called=Math.min(e.called,.3))}}if(e.panic>0&&(a=7),r.pens.forEach((m,S)=>{const v=m.x-e.x,d=m.z-e.z,g=Math.hypot(v,d);if(!r.playing||!m.lit||m.closed||e.stirred<=0||g>vt+6.5)return;if(g<vt-1.1){e.state="penned",e.pen=S,e.slot=m.count,e.called=0,e.glow=3,r.penned(e,m);return}let y=(Math.atan2(-v,-d)-m.mouth)%(Math.PI*2);if(y>Math.PI&&(y-=Math.PI*2),y<-Math.PI&&(y+=Math.PI*2),Math.abs(y)<1){const _=1.5+(1-(g-vt)/7)*3.4;s+=v/g*_,o+=d/g*_,a=Math.max(a,4)}else if(e.called>0&&Math.hypot(m.x-r.diverX,m.z-r.diverZ)<vt+1){const _=y>0?-1:1;s=-d/g*_*5-v/g*.6,o=v/g*_*5-d/g*.6}}),e.state!=="free")return;const f=Math.hypot(e.x,e.z);if(f>Fi-5){const m=(f-(Fi-5))*1.3;s-=e.x/f*m,o-=e.z/f*m}const h=Math.hypot(s,o);h>a&&(s*=a/h,o*=a/h);const p=Math.min(1,t*(e.panic>0?1.2:3.6));e.vx+=(s-e.vx)*p,e.vz+=(o-e.vz)*p,e.x+=e.vx*t,e.z+=e.vz*t,this.contain(e,r)}contain(e,t){for(const r of ko){const s=e.x-r.x,o=e.z-r.z,a=Math.hypot(s,o)||.01;a<r.r+.6&&(e.x=r.x+s/a*(r.r+.6),e.z=r.z+o/a*(r.r+.6))}for(const r of t.pens){const s=yR(r,e.x,e.z,e.stirred>0);s&&(e.x=s.x,e.z=s.z)}const i=Math.hypot(e.x,e.z);i>Fi&&(e.x*=Fi/i,e.z*=Fi/i)}hidden(e){return gm(e.x,e.z)>.55||this.cover(e.x,e.z)}draw(e,t,i){this.lift.set(0,1,0).applyQuaternion(t.quaternion).lerp(new k(0,1,0),.3).normalize();let r=0,s=0,o=0;if(this.horses.forEach((a,l)=>{if(a.state==="gone"||a.state==="away"){this.matrix.makeScale(0,0,0),this.mesh.setMatrixAt(l,this.matrix),this.halo.setMatrixAt(l*2,this.matrix),this.halo.setMatrixAt(l*2+1,this.matrix);return}const c=Math.sin(e*9+a.phase)*.05;this.ahead.set(Math.sin(a.heading+c),0,Math.cos(a.heading+c)),this.side.crossVectors(this.lift,this.ahead).normalize(),this.ahead.crossVectors(this.side,this.lift).normalize(),this.matrix.makeBasis(this.side,this.lift,this.ahead),this.scale.setScalar(1.25*a.size*(.05+a.shown*.95)),this.matrix.scale(this.scale).setPosition(a.x,a.y,a.z),this.mesh.setMatrixAt(l,this.matrix);const u=1+Math.sin(e*2.2+a.phase)*.1;this.matrix.makeRotationFromQuaternion(t.quaternion),this.scale.setScalar(3.3*u*(.8+a.glow*.25)*a.shown),this.matrix.scale(this.scale).setPosition(a.x,a.y,a.z),this.halo.setMatrixAt(l*2,this.matrix),this.matrix.makeRotationX(-Math.PI/2),this.scale.setScalar(6*u*a.shown),this.matrix.scale(this.scale).setPosition(a.x,Ct(a.x,a.z)+.25,a.z),this.halo.setMatrixAt(l*2+1,this.matrix),this.tint.copy(this.tones[l]).multiplyScalar(.55+a.glow*.45),a.numb>0&&this.tint.lerp(MR,.8),this.mesh.setColorAt(l,this.tint),this.halo.setColorAt(l*2,this.tint),this.halo.setColorAt(l*2+1,this.tint),a.state==="free"&&Math.hypot(a.x-i.x,a.z-i.z)<16&&(r+=1,s+=a.x,o+=a.z)}),this.mesh.instanceMatrix.needsUpdate=!0,this.halo.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),this.halo.instanceColor&&(this.halo.instanceColor.needsUpdate=!0),r>0){const a=s/r,l=o/r;this.light.position.lerp(this.ahead.set(a,Ct(a,l)+3,l),.12)}this.light.intensity+=(Math.min(5,r)*6.5-this.light.intensity)*.08}}const jh=8,Yg=9;function ER(){const n=[];for(let i=0;i<=14;i+=1){const r=i/14;n.push(new me(Math.max(.001,Math.sin(r*1.75)*1.02),Math.cos(r*1.75)*.82))}for(const[i,r]of[[.86,-.2],[.6,.02],[.3,.16],[.001,.2]])n.push(new me(i,r));const e=new Gu(n,32),t=e.attributes.position;for(let i=0;i<t.count;i+=1){const r=Math.atan2(t.getZ(i),t.getX(i)),s=Math.hypot(t.getX(i),t.getZ(i)),o=1+Math.cos(r*8)*.075*s;t.setXYZ(i,t.getX(i)*o,t.getY(i)+Math.cos(r*16)*.025*s,t.getZ(i)*o)}return e.computeVertexNormals(),e}function TR(){const n=Gi(515),e=[],t=[],i=[];for(let s=0;s<Yg;s+=1){const o=s/Yg*Math.PI*2,a=s%3===0?.25:.72,l=s%3===0?.13:.045,c=.7+n()*.5,u=e.length/3;for(let f=0;f<=10;f+=1){const h=f/10,p=a+h*.8;for(const m of[-1,1])e.push(Math.cos(o)*p-Math.sin(o)*l*m*(1-h*.7),-h*c,Math.sin(o)*p+Math.cos(o)*l*m*(1-h*.7)),t.push(m<0?0:1,h);if(f<10){const m=u+f*2;i.push(m,m+1,m+2,m+1,m+3,m+2)}}}const r=new kt;return r.setAttribute("position",new st(e,3)),r.setAttribute("uv",new st(t,2)),r.setIndex(i),r.computeVertexNormals(),r}class AR{constructor(e,t){this.list=[],this.time={value:0},this.matrix=new wt,this.spin=new Tr,this.euler=new hi,this.at=new k,this.scale=new k,this.tint=new Ge,this.rand=Gi(77);const i=eR(e),r=new Lt({color:13153535,map:i.map,bumpMap:i.bump,bumpScale:1.2,roughness:.22,envMapIntensity:2.2,emissive:10514687,emissiveMap:i.map,emissiveIntensity:1.5,transparent:!0,opacity:.72,side:dn,depthWrite:!1}),s=new Lt({color:14203135,map:i.map,roughness:.5,emissive:10510591,emissiveIntensity:.7,transparent:!0,opacity:.6,side:dn,depthWrite:!1}),o=this.time;s.customProgramCacheKey=()=>"jelly-arms",s.onBeforeCompile=l=>{l.uniforms.uTime=o,l.vertexShader=`uniform float uTime;
`+l.vertexShader.replace("#include <begin_vertex>",`
#include <begin_vertex>
{
  float k = -position.y;
  float phase = instanceMatrix[3].x * 0.7 + position.x * 2.0;
  transformed.x += sin(uTime * 1.9 + phase - k * 4.0) * k * 0.34;
  transformed.z += cos(uTime * 1.6 + phase - k * 3.4) * k * 0.34;
}`)};const a=(l,c,u)=>{const f=new rl(l,c,jh);return f.frustumCulled=!1,f.renderOrder=u,t.add(f),f};this.arms=a(TR(),s,1),this.bell=a(ER(),r,2),this.bell.castShadow=!0,this.pool=a(new wr(1,1).rotateX(-Math.PI/2),new fi({map:Xu(e),color:9067775,transparent:!0,opacity:.4,blending:Ti,depthWrite:!1}),1),this.edge=a(new vl(.95,1,48).rotateX(-Math.PI/2),new fi({color:11044095,transparent:!0,opacity:.55,blending:Ti,depthWrite:!1}),1);for(let l=0;l<jh;l+=1)this.list.push({live:!1,x:0,z:0,vx:0,vz:0,toX:0,toZ:0,lit:0,shown:0,phase:l*1.9}),this.bell.setColorAt(l,this.tint.set(16777215)),this.arms.setColorAt(l,this.tint),this.pool.setColorAt(l,this.tint),this.edge.setColorAt(l,this.tint)}reset(){this.rand=Gi(77);for(const e of this.list)e.live=!1,e.shown=0,e.lit=0}get count(){return this.list.filter(e=>e.live).length}bring(e,t,i){for(const r of this.list){if(this.count>=Math.min(jh,e))return;if(r.live)continue;let s=this.rand()*Math.PI*2;for(let o=0;o<8&&Math.hypot(Math.cos(s)*42-t,Math.sin(s)*42-i)<26;o+=1)s=this.rand()*Math.PI*2;r.live=!0,r.x=Math.cos(s)*42,r.z=Math.sin(s)*42,r.vx=0,r.vz=0,r.lit=0,r.shown=0,this.aim(r)}}aim(e){const t=this.rand()*Math.PI*2,i=6+this.rand()*28;e.toX=Math.cos(t)*i,e.toZ=Math.sin(t)*i}reach(e){return Fe.jellyReach*(e.lit>0?Fe.jellyLit:1)}touching(e,t,i=0){for(const r of this.list)if(r.live&&r.shown>.7&&Math.hypot(r.x-e,r.z-t)<this.reach(r)+i)return r;return null}shove(e,t,i,r){let s=0;for(const o of this.list){if(!o.live)continue;const a=o.x-e,l=o.z-t,c=Math.hypot(a,l)||.01;c>5||(o.vx=a/c*9+i*2,o.vz=l/c*9+r*2,s+=1)}return s}light(e,t,i){let r=0;for(const s of this.list)s.live&&Math.hypot(s.x-e,s.z-t)<i&&(s.lit=5,r+=1);return r}update(e,t,i,r){this.time.value=t;for(const s of this.list){if(!s.live)continue;s.shown=Math.min(1,s.shown+e*.5),s.lit=Math.max(0,s.lit-e);const o=s.toX-s.x,a=s.toZ-s.z,l=Math.hypot(o,a)||.01;l<3&&this.aim(s);const c=.55+Math.max(0,Math.sin(t*1.9+s.phase))*1.1,u=o/l*c+i*.7,f=a/l*c+r*.7,h=Math.min(1,e*1.1);s.vx+=(u-s.vx)*h,s.vz+=(f-s.vz)*h,s.x+=s.vx*e,s.z+=s.vz*e;for(const m of Oo){const S=s.x-m.x,v=s.z-m.z,d=Math.hypot(S,v)||.01,g=vt+3.4;d<g&&(s.x=m.x+S/d*g,s.z=m.z+v/d*g,(Math.hypot(s.toX-m.x,s.toZ-m.z)<g+2||d<g-.05)&&(s.toX+=v/d*e*14))}const p=Math.hypot(s.x,s.z);p>Fi&&(s.x*=Fi/p,s.z*=Fi/p,this.aim(s))}}draw(e,t){this.list.forEach((i,r)=>{const s=i.live?.001+i.shown:0,o=Ct(i.x,i.z),a=Math.sin(e*1.9+i.phase),l=Math.min(1,i.lit),c=l>0&&!t?1+Math.sin(e*17)*.05:1,u=s*(1.32-a*.13)*(1+l*.35)*c;this.at.set(i.x,o+3.1+a*.2,i.z),this.spin.setFromEuler(this.euler.set(i.vz*.09,e*.1+i.phase,-i.vx*.09)),this.matrix.compose(this.at,this.spin,this.scale.set(u,s*(1.3+a*.16),u)),this.bell.setMatrixAt(r,this.matrix),this.matrix.compose(this.at,this.spin,this.scale.set(u,s*2.2,u)),this.arms.setMatrixAt(r,this.matrix),this.spin.identity();const f=this.reach(i)*s;this.matrix.compose(this.at.set(i.x,o+.3,i.z),this.spin,this.scale.set(f*3,1,f*3)),this.pool.setMatrixAt(r,this.matrix),this.matrix.compose(this.at.set(i.x,o+.45,i.z),this.spin,this.scale.set(f,1,f)),this.edge.setMatrixAt(r,this.matrix),this.tint.setScalar(1+l*2.2),this.bell.setColorAt(r,this.tint),this.arms.setColorAt(r,this.tint),this.pool.setColorAt(r,this.tint),this.edge.setColorAt(r,this.tint)});for(const i of[this.bell,this.arms,this.pool,this.edge])i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0)}}const Gc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class qo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const bR=new pm(-1,1,1,-1,0,1);class RR extends kt{constructor(){super(),this.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new st([0,2,0,0,2,0],2))}}const CR=new RR;class _m{constructor(e){this._mesh=new It(CR,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,bR)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class vy extends qo{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Bn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=cl.clone(e.uniforms),this.material=new Bn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new _m(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class qg extends qo{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class PR extends qo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class LR{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new me);this._width=i.width,this._height=i.height,t=new Wn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Vn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new vy(Gc),this.copyPass.material.blending=Es,this.timer=new $w}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}qg!==void 0&&(o instanceof qg?i=!0:o instanceof PR&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new me);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class IR extends qo{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ge}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const NR={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ge(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Bo extends qo{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new me(e.x,e.y):new me(256,256),this.clearColor=new Ge(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Wn(s,o,{type:Vn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new Wn(s,o,{type:Vn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const h=new Wn(s,o,{type:Vn,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),s=Math.round(s/2),o=Math.round(o/2)}const a=NR;this.highPassUniforms=cl.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Bn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new me(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=cl.clone(Gc.uniforms),this.blendMaterial=new Bn({uniforms:this.copyUniforms,vertexShader:Gc.vertexShader,fragmentShader:Gc.fragmentShader,premultipliedAlpha:!0,blending:Ti,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ge,this._oldClearAlpha=1,this._basic=new fi,this._fsQuad=new _m(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new me(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Bo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Bo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,c=a+l;r.push((o*a+(o+1)*l)/c),s.push(c)}return new Bn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new me(.5,.5)},direction:{value:new me(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Bn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Bo.BlurDirectionX=new me(1,0);Bo.BlurDirectionY=new me(0,1);const gc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class DR extends qo{constructor(){super(),this.isOutputPass=!0,this.uniforms=cl.clone(gc.uniforms),this.material=new J_({name:gc.name,uniforms:this.uniforms,vertexShader:gc.vertexShader,fragmentShader:gc.fragmentShader}),this._fsQuad=new _m(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},gt.getTransfer(this._outputColorSpace)===At&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Wp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Xp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Yp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Bu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===$p?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Kp?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===qp&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const UR=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,FR=`
uniform sampler2D tDiffuse;
uniform float uTime;
uniform float uBend;
uniform float uHurt;
uniform float uTide;
varying vec2 vUv;
void main() {
  vec2 edge = smoothstep(0.0, 0.06, vUv) * smoothstep(0.0, 0.06, 1.0 - vUv);
  vec2 bend = vec2(sin(vUv.y * 13.0 + uTime * 1.1), cos(vUv.x * 11.0 + uTime * 0.9)) * 0.0011 * uBend * edge.x * edge.y;
  vec3 color = texture2D(tDiffuse, vUv + bend).rgb;
  float corner = smoothstep(0.32, 0.86, length((vUv - 0.5) * vec2(1.05, 1.0)));
  color = mix(color, color * vec3(0.8, 0.84, 1.42) + vec3(0.0, 0.004, 0.02), uTide * 0.8);
  color *= 1.0 - corner * (0.6 + uTide * 0.2);
  color = mix(color, vec3(0.5, 0.03, 0.06) * (0.35 + dot(color, vec3(0.4))), corner * uHurt);
  gl_FragColor = vec4(color, 1.0);
}`;function zR(n,e,t){const i={tDiffuse:{value:new Mn},uTime:{value:0},uBend:{value:1},uHurt:{value:0},uTide:{value:0}},r=new me;let s=0,o=0,a=null;return{hurt:i.uHurt,tide:i.uTide,time:i.uTime,render(l){if(n.quality==="low"){l.render(e,t);return}l.getDrawingBufferSize(r),a||(a=new LR(l,new Wn(r.x,r.y,{type:Vn,samples:n.quality==="high"?4:0})),a.addPass(new IR(e,t)),a.addPass(new Bo(new me(r.x/2,r.y/2),.55,.65,.95)),a.addPass(new vy(new Bn({uniforms:i,vertexShader:UR,fragmentShader:FR}))),a.addPass(new DR)),(r.x!==s||r.y!==o)&&(s=r.x,o=r.y,a.setSize(s,o)),i.uBend.value=n.reducedMotion?0:1,a.render()}}}const cr=new k,OR={pen:"#ffc873",shut:"#7ff2cf",moray:"#ff8f9b",crab:"#ffa07f",vent:"#93e6ff",seahorse:"#ffe3a8"},xy=1.5;function kR(n){const e=n.getContext("2d");e&&e.clearRect(0,0,n.width,n.height)}function BR(n,e,t,i,r,s){const o=n.getContext("2d");if(!o)return;o.clearRect(0,0,n.width,n.height);const a=e.shape==="wide",l=a?20:12,c=e.free.left+l,u=e.free.right-l,f=e.free.bottom-l,h=e.free.top+l;if(u-c<60||f-h<40)return;o.font=`600 ${a?15:13}px ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif`,o.textBaseline="middle",o.lineJoin="round";const p=a?20:18,m=[],S=v=>m.some(d=>Math.abs(d.x-v.x)<(d.w+v.w)/2&&Math.abs(d.y-v.y)<(d.h+v.h)/2);o.textAlign="center",o.strokeStyle="rgba(2, 16, 22, 0.75)",o.lineWidth=3.5;for(const v of r){if(cr.set(v.x,v.y,v.z).project(t),cr.z>1)continue;const d=o.measureText(v.text).width,g=(cr.x*.5+.5)*e.width,y=(.5-cr.y*.5)*e.height-(s?0:v.age*34),_={x:g,y,w:d+8,h:p};g-d/2<c||g+d/2>u||y<h+p||y>f-p||S(_)||(m.push(_),o.globalAlpha=Math.min(1,(xy-v.age)*2.5),o.fillStyle=v.color,o.strokeText(v.text,g,y),o.fillText(v.text,g,y))}o.globalAlpha=1;for(const v of i){cr.set(v.x,v.y,v.z).applyMatrix4(t.matrixWorldInverse);const d=cr.z>-.1,g=Math.max(.1,Math.abs(cr.z)),y=Math.tan(t.fov*Math.PI/360);let _=e.width/2+cr.x/(g*y*t.aspect)*(e.width/2),M=e.height/2-cr.y/(g*y)*(e.height/2);if(d&&(M=e.height*2),v.kind==="seahorse"&&!d&&_>0&&_<e.width&&M>0&&M<e.height)continue;const E=v.text?o.measureText(v.text).width:0,x=!d&&_>c&&_<u&&M>h&&M<f;if(o.fillStyle=OR[v.kind],o.strokeStyle="rgba(2, 16, 22, 0.75)",o.lineWidth=3.5,x){const K={x:Math.max(c+E/2,Math.min(u-E/2,_)),y:Math.max(h+p/2,M),w:E+8,h:p};if(S(K))continue;m.push(K),o.textAlign="center",o.strokeText(v.text,K.x,K.y),o.fillText(v.text,K.x,K.y);continue}const w=(c+u)/2,D=(f+h)/2,R=_-w,N=M-D,U=11,W=Math.min((u-c)/2-U,1e6)/Math.max(1,Math.abs(R)),L=((f-h)/2-U)/Math.max(1,Math.abs(N)),P=Math.min(W,L);_=w+R*P,M=D+N*P;const z=W<L,b=v.kind==="seahorse"?6:9;let I={x:_,y:M,w:b*2+4,h:p},F=_,G=M;const Z=()=>{if(!E){I={x:_,y:M,w:b*2+4,h:b*2+4};return}if(z){const K=R>0?-1:1;F=_+K*(U+6+E/2),G=M,I={x:_+K*(E/2+6),y:M,w:E+34,h:p}}else F=Math.max(c+E/2,Math.min(u-E/2,_)),G=M+(N>0?-1:1)*(U+10),I={x:F,y:(M+G)/2,w:Math.max(E,20)+8,h:p+22}};Z();const pe=_,Ce=M;for(let K=1;K<16&&S(I);K+=1){const de=(K%2===0?1:-1)*Math.ceil(K/2)*(z?14:26);z?M=Math.max(h+U,Math.min(f-U,Ce+de)):_=Math.max(c+U,Math.min(u-U,pe+de)),Z()}S(I)||(m.push(I),o.save(),o.translate(_,M),o.rotate(Math.atan2(N,R)),o.globalAlpha=v.kind==="seahorse"?.8:1,o.beginPath(),o.moveTo(b,0),o.lineTo(-b*.7,-b*.8),o.lineTo(-b*.3,0),o.lineTo(-b*.7,b*.8),o.closePath(),o.stroke(),o.fill(),o.restore(),E&&(o.textAlign="center",o.strokeText(v.text,F,G),o.fillText(v.text,F,G)))}}const HR=`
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
}`,GR=`
varying vec4 vColor;
void main() {
  vec2 p = gl_PointCoord - 0.5;
  float d = length(p) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,mo=class mo{constructor(e){this.count=0,this.geometry=new kt,this.scale={value:600},this.capacity=e,this.data=new Float32Array(e*mo.STRIDE),this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*4),this.sizes=new Float32Array(e),this.geometry.setAttribute("position",new Sn(this.positions,3).setUsage(kc)),this.geometry.setAttribute("aColor",new Sn(this.colors,4).setUsage(kc)),this.geometry.setAttribute("aSize",new Sn(this.sizes,1).setUsage(kc));const t=new Bn({vertexShader:HR,fragmentShader:GR,uniforms:{uScale:this.scale},blending:Ti,depthWrite:!1,transparent:!0});this.points=new rw(this.geometry,t),this.points.frustumCulled=!1,this.points.renderOrder=5,this.geometry.setDrawRange(0,0)}emit(e){if(this.count>=this.capacity)return;const t=this.count*mo.STRIDE,i=this.data;i[t]=e.x,i[t+1]=e.y,i[t+2]=e.z,i[t+3]=e.vx,i[t+4]=e.vy,i[t+5]=e.vz,i[t+6]=e.life,i[t+7]=e.life,i[t+8]=e.size,i[t+9]=e.r,i[t+10]=e.g,i[t+11]=e.b,i[t+12]=e.lift??0,i[t+13]=e.drag??0,this.count+=1}burst(e,t,i,r,s,o,a,l,c,u,f=0){for(let h=0;h<r;h+=1){const p=Math.random()*Math.PI*2,m=Math.random()*2-1,S=Math.sqrt(1-m*m),v=s*(.35+Math.random()*.65);this.emit({x:e,y:t,z:i,vx:Math.cos(p)*S*v,vy:m*v*.6+s*.2,vz:Math.sin(p)*S*v,life:o*(.5+Math.random()*.5),size:a*(.6+Math.random()*.8),r:l,g:c,b:u,lift:f,drag:1.6})}}clear(){this.count=0,this.geometry.setDrawRange(0,0)}update(e,t,i){const r=this.data,s=mo.STRIDE;let o=0;for(;o<this.count;){const a=o*s;if(r[a+6]-=e,r[a+6]<=0){this.count-=1;const f=this.count*s;if(f!==a)for(let h=0;h<s;h+=1)r[a+h]=r[f+h];continue}const l=Math.max(0,1-r[a+13]*e);r[a+3]*=l,r[a+4]=r[a+4]*l+r[a+12]*e,r[a+5]*=l,r[a]+=r[a+3]*e,r[a+1]+=r[a+4]*e,r[a+2]+=r[a+5]*e;const c=r[a+6]/r[a+7],u=Math.min(1,c*2.5)*Math.min(1,(1-c)*8);this.positions[o*3]=r[a],this.positions[o*3+1]=r[a+1],this.positions[o*3+2]=r[a+2],this.colors[o*4]=r[a+9],this.colors[o*4+1]=r[a+10],this.colors[o*4+2]=r[a+11],this.colors[o*4+3]=u,this.sizes[o]=r[a+8]*(.6+.4*c),o+=1}this.geometry.setDrawRange(0,this.count),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.scale.value=t/(2*Math.tan(i*Math.PI/360))}};mo.STRIDE=14;let qd=mo;const ef=9;class VR{constructor(e,t,i){this.list=Yb.map(m=>({x:m.x,z:m.z,left:1,rest:0})),this.halos=[],this.edges=[],this.light=new _l(6479103,0,13,1.7);const r=Gi(303),s=xm(e),o=Hr(new Lt({map:s.map,bumpMap:s.bump,bumpScale:3,roughness:.8,color:10467004}),i,{caustics:!0}),a=new Lt({color:666160,map:s.map,emissive:5232895,emissiveIntensity:.9,roughness:.6}),l=xs(41,12,8),c=Xu(e),u=new rl(l,o,this.list.length*ef);u.castShadow=!0,u.receiveShadow=!0,u.frustumCulled=!1,t.add(u,this.light);const f=new wt,h=new Tr;let p=0;for(const m of this.list){const S=Ct(m.x,m.z),v=new Bt;v.position.set(m.x,S,m.z),t.add(v);for(let E=0;E<ef;E+=1){const x=E/ef*Math.PI*2+r()*.4,w=.36+r()*.34,D=.95+r()*.25;h.setFromEuler(new hi(r()*3,r()*6,0)),u.setMatrixAt(p,f.compose(new k(m.x+Math.cos(x)*D,S+.05,m.z+Math.sin(x)*D),h,new k(w,w*.9,w))),p+=1}const d=new It(new Ns(.8,20).rotateX(-Math.PI/2),a);d.position.y=.16,v.add(d);const g=new fi({map:c,color:5822719,transparent:!0,opacity:.4,blending:Ti,depthWrite:!1}),y=new It(new Ns(Fe.ventReach*1.7,32).rotateX(-Math.PI/2),g);y.position.y=.25,v.add(y);const _=new fi({color:8382207,transparent:!0,opacity:.4,blending:Ti,depthWrite:!1}),M=new It(new vl(Fe.ventReach-.09,Fe.ventReach,56).rotateX(-Math.PI/2),_);M.position.y=.4,v.add(M),this.halos.push(g),this.edges.push(_)}}reset(){for(const e of this.list)e.left=1,e.rest=0}covers(e,t){return this.list.some(i=>i.rest<=0&&Math.hypot(i.x-e,i.z-t)<Fe.ventReach)}breathe(e,t,i,r){for(const s of this.list){if(s.rest>0||r<=0||Math.hypot(s.x-t,s.z-i)>Fe.ventReach)continue;const o=Math.min(r,Fe.ventFlow*e,s.left*Fe.ventHolds);return s.left-=o/Fe.ventHolds,s.left<=.02&&(s.left=0,s.rest=Fe.ventRest),o}return 0}update(e,t,i,r){let s=1/0;this.list.forEach((o,a)=>{o.rest>0?(o.rest-=e,o.rest<=0&&(o.left=1)):o.left=Math.min(1,o.left+e/60);const l=o.rest>0?.06:.45+o.left*.55,c=l*(1+Math.sin(t*2.1+a*2)*.14);this.halos[a].opacity=c*.5,this.edges[a].opacity=c*.42;const u=Math.hypot(o.x-i.x,o.z-i.z);if(u<s&&(s=u,this.light.position.set(o.x,Ct(o.x,o.z)+2.2,o.z),this.light.intensity=c*46),u>30||Math.random()>e*34*l)return;const f=Math.random()*Math.PI*2,h=Math.random()*.8;r.emit({x:o.x+Math.cos(f)*h,y:Ct(o.x,o.z)+.3,z:o.z+Math.sin(f)*h,vx:Math.cos(f)*.7,vy:2.2,vz:Math.sin(f)*.7,life:2.6,size:.2+Math.random()*.3,r:.4,g:.95,b:1.15,lift:1.5,drag:.35})})}}function WR(n){const e=new om,t=new In(20,24,12),i=t.attributes.position.count,r=new Float32Array(i*3);for(let c=0;c<i;c+=1){const u=Math.pow(Math.max(0,t.attributes.position.getY(c)/40+.5),2);r[c*3]=.02+u*.3,r[c*3+1]=.06+u*.95,r[c*3+2]=.1+u*1.05}t.setAttribute("color",new Sn(r,3)),e.add(new It(t,new fi({side:Gn,vertexColors:!0})));const s=new fi;s.color.setRGB(5,6,5);const o=new It(new In(3,12,8),s);o.position.set(5,15,-5),e.add(o);const a=new ul(n.renderer),l=a.fromScene(e,.05).texture;return a.dispose(),l}function XR(n,e){const t=Gi(4107),i=n.quality==="high"?1:n.quality==="medium"?.7:.45,r={uTime:{value:0},uFocus:{value:new k(qi.x,3,qi.z)},uCaustic:{value:sR(n)},uCausticLight:{value:new Ge(.5,.88,.95)},uSurge:{value:0}},s=new Ge(471615),o=new Ge(1712968),a=s.clone(),l=new Ge,c=new sm(s.getHex(),.0165);e.fog=c,e.background=a,e.environment=WR(n),e.environmentIntensity=.42,e.add(new j_(7321298,1319982,.72));const u=new Wd(12904178,1.55);u.castShadow=!0;const f=n.quality==="high"?2048:1024;u.shadow.mapSize.set(f,f),u.shadow.camera.left=-30,u.shadow.camera.right=30,u.shadow.camera.top=30,u.shadow.camera.bottom=-30,u.shadow.camera.near=1,u.shadow.camera.far=90,u.shadow.bias=-8e-4,u.shadow.normalBias=.06,e.add(u,u.target);const h=Qb(n);h.map.repeat.set(26,26),h.bump.repeat.set(26,26);const p=Hr(new Lt({map:h.map,bumpMap:h.bump,bumpScale:2.4,roughness:.92,vertexColors:!0}),r,{caustics:!0}),m=xm(n),S=Hr(new Lt({map:m.map,bumpMap:m.bump,bumpScale:3,roughness:.86}),r,{caustics:!0}),v=my(n),d=Hr(new Lt({map:v.map,bumpMap:v.bump,bumpScale:1.6,roughness:.7,vertexColors:!0,side:dn}),r,{caustics:!0}),g=jb(n),y=Hr(new Lt({map:g.map,bumpMap:g.bump,bumpScale:1,roughness:.5,vertexColors:!0,side:dn,emissive:1844744}),r,{sway:!0,thin:!0}),_=Hr(new Q_({depthPacking:x1,side:dn}),r,{sway:!0}),M=new Tr,E=new hi,x=(X,J,ee,le,ze,Ae,Je,Ze=0)=>new wt().compose(new k(X,J,ee),M.setFromEuler(E.set(Ze,le,Ze*.7)),new k(ze,Ae,Je)),w=new Ge,D=(X,J,ee,le,ze)=>{const Ae=new rl(X,J,Math.max(1,ee.length));return Ae.count=ee.length,ee.forEach((Je,Ze)=>{Ae.setMatrixAt(Ze,Je),Ae.setColorAt(Ze,le?le[Ze]:w.setScalar(.7+t()*.45))}),Ae.castShadow=ze,Ae.receiveShadow=!0,Ae.frustumCulled=!1,e.add(Ae),Ae},R=(X,J,ee,le)=>{const ze=t()*Math.PI*2,Ae=Math.sqrt(ee*ee+t()*(le*le-ee*ee));return{x:X+Math.cos(ze)*Ae,z:J+Math.sin(ze)*Ae}},N=new wr(210,210,150,150);N.rotateX(-Math.PI/2);const U=N.attributes.position,W=new Float32Array(U.count*3);for(let X=0;X<U.count;X+=1){const J=U.getX(X),ee=U.getZ(X);U.setY(X,Ct(J,ee));const le=gm(J,ee),ze=Math.min(1,Math.max(0,(Math.hypot(J,ee)-51)/7)),Ae=.86+t()*.2;W[X*3]=(.52-le*.28-ze*.22)*Ae,W[X*3+1]=(.62-le*.24-ze*.24)*Ae,W[X*3+2]=(.72-le*.38-ze*.22)*Ae}N.setAttribute("color",new Sn(W,3)),N.computeVertexNormals();const L=new It(N,p);L.receiveShadow=!0,e.add(L);const P=[xs(3),xs(8),xs(15)],z=[],b=P.map(()=>[]),I=(X,J,ee,le,ze=1)=>{(ee<1?z:b[Math.floor(t()*P.length)]).push(x(X,Ct(X,J)+ee*ze*(.5-le),J,t()*6.3,ee*(.9+t()*.2),ee*ze,ee*(.9+t()*.2),(t()-.5)*.4))};for(const X of ko){I(X.x,X.z,X.r,.15);for(let J=0;J<4;J+=1){const ee=R(X.x,X.z,X.r,X.r*1.35);I(ee.x,ee.z,.3+t()*.6,.1)}}for(let X=0;X<84;X+=1){const J=X/84*Math.PI*2+(t()-.5)*.05;for(const ee of[53.5,60,68]){const le=ee+(t()-.5)*3,ze=Math.cos(J)*le,Ae=Math.sin(J)*le;Math.hypot(ze-Mt.x,Ae-Mt.z)<5.4||I(ze,Ae,ee<55?1.5+t()*1.7:2.6+t()*2.6,.2,.8+t()*.5)}}for(let X=0;X<90;X+=1){const J=R(0,0,0,50);I(J.x,J.z,.15+t()*.35,.1)}const F=Math.atan2(Mt.x,Mt.z);for(let X=0;X<9;X+=1){const J=X/8*Math.PI,ee=Math.cos(J)*3.1,le=Mt.x+Math.cos(F)*ee+Math.sin(F)*1.4,ze=Mt.z-Math.sin(F)*ee+Math.cos(F)*1.4;b[X%3].push(x(le,Ct(Mt.x,Mt.z)+Math.sin(J)*2.9+.3,ze,t()*6.3,1.5,1.25,1.5,t()))}P.forEach((X,J)=>D(X,S,b[J],null,!0)),D(xs(22,9,6),S,z,null,!0);const G=new It(new Ns(2.6,28),new Lt({color:132359,roughness:1,map:m.map}));G.position.set(Mt.x+Math.sin(F)*1.7,Ct(Mt.x,Mt.z)+1.3,Mt.z+Math.cos(F)*1.7),G.rotation.y=F+Math.PI,e.add(G);const Z=[];for(let X=0;X<9;X+=1){const J=X*2.4,ee=.25+X%3*.22;Z.push(si(xn([[0,0,0],[Math.cos(J)*ee*.5,.4,Math.sin(J)*ee*.5],[Math.cos(J+.3)*ee,.75+X%4*.14,Math.sin(J+.3)*ee]],[.1,.075,.05],6,5,3),9067098,16777215))}const pe=[];for(let X=0;X<6;X+=1){const J=.5+X*7%5*.18,ee=new Gu([new me(.09,0),new me(.15,J*.6),new me(.2,J),new me(.15,J),new me(.1,J*.5)],12);ee.translate(Math.cos(X*1.9)*.3,0,Math.sin(X*1.9)*.3),pe.push(si(ee,6969978,16777215))}const Ce=xs(29,14,9);Ce.scale(.6,.5,.6);const K=[hl(Z),hl(pe),si(Ce,10526880,16777215)],de=K.map(()=>[]),ye=K.map(()=>[]),we=[[14708826,14177674,15243852],[12093656,14729312,6863040],[9416282,13138528,10127032]],ve=X=>{const J=Math.floor(t()*K.length),ee=.7+t()*1.1;de[J].push(x(X.x,Ct(X.x,X.z)-.05,X.z,t()*6.3,ee,ee,ee)),ye[J].push(new Ge(we[J][Math.floor(t()*3)]))};for(const X of ko)for(let J=0;J<9;J+=1)ve(R(X.x,X.z,X.r,X.r*1.8));for(let X=0;X<150*i;X+=1)ve(R(0,0,47,54));for(const X of Oo)for(let J=0;J<12;J+=1){const ee=R(X.x,X.z,vt+1.2,vt+2.6);Math.hypot(ee.x,ee.z)>Math.hypot(X.x,X.z)-2&&ve(ee)}K.forEach((X,J)=>D(X,d,de[J],ye[J],!0));const De=[Jh(5,26),Jh(6,22),Jh(7,30)],ft=De.map(()=>[]),Ve=(X,J,ee)=>{const le=.75+t()*.45;ft[Math.floor(t()*De.length)].push(x(X,Ct(X,J)-.1,J,t()*6.3,le,ee,le))};for(const X of dy){const J=Math.round(X.r*X.r*.95*i);for(let ee=0;ee<J;ee+=1){const le=R(X.x,X.z,0,X.r);Ve(le.x,le.z,4.2+t()*4.4*(1-Math.hypot(le.x-X.x,le.z-X.z)/X.r*.5))}}for(let X=0;X<260*i;X+=1){const J=R(0,0,53,66);Math.hypot(J.x-Mt.x,J.z-Mt.z)>6&&Ve(J.x,J.z,4+t()*4)}De.forEach((X,J)=>{D(X,y,ft[J],null,!0).customDepthMaterial=_});const je=[];for(let X=0;X<520*i;X+=1){const J=R(0,0,0,52);if(Oo.some(le=>Math.hypot(J.x-le.x,J.z-le.z)<vt+.6))continue;const ee=.9+t()*.9;je.push(x(J.x,Ct(J.x,J.z)-.05,J.z,t()*6.3,ee,.8+t()*.9,ee))}D(lR(9,13),y,je,null,!1);const Ke=new fi({map:aR(n),color:3967616,transparent:!0,opacity:.2,blending:Ti,depthWrite:!1,side:dn,fog:!1}),se=[];for(let X=0;X<14;X+=1){const J=new It(new wr(5+t()*6,34),Ke),ee=R(0,0,12,54);J.position.set(ee.x,14,ee.z),J.rotation.set(0,t()*3.1,.24),e.add(J),se.push(J)}return{uniforms:r,update(X,J,ee,le){r.uTime.value=J,r.uFocus.value.copy(ee),r.uSurge.value+=(le-r.uSurge.value)*Math.min(1,X),a.lerp(l.copy(s).lerp(o,le),Math.min(1,X*1.5)),c.color.copy(a),u.intensity=1.55-le*.6,r.uCausticLight.value.setRGB(.5-le*.15,.88-le*.45,.95-le*.2),u.target.position.set(ee.x,0,ee.z),u.position.set(ee.x+14,44,ee.z-16),se.forEach((ze,Ae)=>{ze.rotation.z=.24+Math.sin(J*.17+Ae)*.06}),Ke.opacity=.17+Math.sin(J*.4)*.04}}}const YR=24,$g=1.02,Kg=45,tf="#ffc873",js="#7ff2cf",Zg="#ff8f9b",qR="#93e6ff",nf=n=>{const e=Math.max(0,Math.ceil(n));return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`};function $R(n){const e=new om,t=new Kn(Kg,16/9,.5,260);n.renderer.toneMappingExposure=1.12;const i=XR(n,e),r=_R(n,e,i.uniforms),s=uR(n,e),o=new wR(n,e,i.uniforms),a=new hR(n,e),l=new AR(n,e),c=new cR(n,e),u=new VR(n,e,i.uniforms);o.cover=(Y,ce)=>u.covers(Y,ce);const f=new qd(n.quality==="low"?500:1400);e.add(f.points);const h=Xb(n),p=zR(n,e,t),m=Y=>{const ce=new fi({color:Y,transparent:!0,opacity:0,blending:Ti,depthWrite:!1,depthTest:!1,side:dn}),Ie=new It(new vl(.974,1,96).rotateX(-Math.PI/2),ce);return Ie.visible=!1,Ie.renderOrder=3,e.add(Ie),{mesh:Ie,material:ce,age:1}},S=m(16762995),v=m(14679295),d=m(16733288),g=m(16757575),y=m(5238976),_=new _l(15268863,0,40,1.3);e.add(_);const M=new k(qi.x,0,qi.z),E=new k,x=new k,w=new k,D=new me;let R=Math.PI,N=0,U=0,W=$g,L=0,P=0,z=!1,b=0,I=Fe.tideStart,F=0,G=1,Z=0,pe=0,Ce=0,K=0,de=1,ye=Fe.flareCharges,we=0,ve=0,De=0,ft=0,Ve=0,je=0,Ke=0,se=Vg({}),X=0,J=!1,ee=0,le=0,ze=0,Ae=0,Je=0,Ze=0,at=0,H=0,Tt=0,Be=!1,ut=Fe.hold,Re=-99,xt=-99,ke=0,Qe=!1,C=0;const T=[],Q=new Set,fe=[],ue=(Y,ce,Ie,et)=>Y.device==="touch"?et:Y.device==="gamepad"?Ie:ce,Me=()=>Be?1:Math.min(.85,Math.max(0,1-I/40)),ge=(Y,ce)=>{n.hud.say(Y,ce),C=ce},ie=(Y,ce)=>{Q.has(Y)||(Q.add(Y),T.push(ce))},oe=(Y,ce,Ie,et,tt)=>{fe.length>7&&fe.shift(),fe.push({x:Y,y:ce,z:Ie,text:et,color:tt,age:0})},xe=Y=>{const ce=Math.round(Y*se.score);return F+=ce,ce},O=Y=>{if(!(Y>=Mu.length||Tt>Y)){Tt=Y+1;for(const ce of o.bring(Y))f.burst(ce.x,ce.y,ce.z,14,2.5,1.4,.24,1.6,1.1,.5,.6);Y>0&&h.play("wave")}},ae=Y=>{z||(z=!0,h.play(Y.won?"win":"lose"),n.end({...Y,results:[{label:"Seahorses penned",value:`${ve}/${vi}`},{label:"Pens closed",value:`${De}/${r.list.length}`},{label:"Saved from the moray",value:String(ft)},{label:"Lost to the moray",value:String(Ve)},{label:"Most at once",value:String(H)},{label:"Time in the water",value:nf(Math.floor(b))}]}))},re={leaves(){h.play("leaves"),Ke<3?(Ke=3,ge("The moray is out. It goes for seahorses that stray far from you.",5)):Be&&ge("The moray is out. It wants the nets.",3)},coils(Y,ce){h.play("coil"),ce?ie("net","It coils in front of a net before it rams it. Flare it, or kick into it."):Y&&ie("parry","It coils before it strikes. Kick into it then and it breaks off.")},strikes(){h.play("strike")},catches(Y){h.play("catch"),f.burst(Y.x,Y.y,Y.z,26,4,.8,.3,2,.6,.4),ge("The moray has one. Flare or kick into it before it gets home.",4.5)},drops(Y){ft+=1,oe(Y.x,Y.y+1,Y.z,`Saved +${xe(75)}`,tf),h.play("drop"),f.burst(Y.x,Y.y,Y.z,40,5,1,.3,2,1.4,.5,1),ge("It let go.",2.5)},eats(){Ve+=1,h.play("eaten");const Y=Fe.herd-Ve-vi;ge(Y>0?`Lost one. You can spare ${Y} more.`:Y===0?"Lost one. You cannot spare another.":"Too few are left.",4.5)},bites(Y,ce){if(z||Z>0)return!1;G=Math.max(0,G-Fe.bite),Re=b,oe(M.x,M.y+1.4,M.z,"Bitten, air lost",Zg),Z=1.4,pe=1;const Ie=Math.hypot(M.x-Y,M.z-ce)||1;return E.x+=(M.x-Y)/Ie*12,E.z+=(M.z-ce)/Ie*12,L=.5,h.play("bite"),f.burst(M.x,M.y,M.z,50,5,1.4,.3,.7,1,1.1,3),!0},parried(){const Y=ye<Fe.flareCharges;ye=Math.min(Fe.flareCharges,ye+1),h.play("parry"),be(.35);const ce=xe(60);oe(a.x,3,a.z,Y?`Strike broken +${ce}, flare back`:`Strike broken +${ce}`,js),f.burst(a.x,1.6,a.z,46,9,.7,.3,.9,2,1.7)},stung(){h.play("stun"),be(.3),oe(a.x,3,a.z,`Moray stung +${xe(90)}`,js),f.burst(a.x,1.6,a.z,70,8,1.1,.32,1.1,.8,2.2),ge("It struck a jellyfish and it is stunned.",3)},rams(Y){const ce=r.list.indexOf(Y);Y.wear+=1,Y.jolt=1,L=Math.max(L,.3),h.play("ram"),f.burst(a.x,1.5,a.z,40,7,.9,.34,1.6,.7,.6),Y.wear>=se.rams?Ee(Y,ce,"rammed"):ge(`The ${ya[ce]} net is holding. ${Y.wear+1===se.rams?"One more ram will":"Two more rams will"} open it.`,3.5)}},be=Y=>{L=Math.max(L,Y),n.reducedMotion||(Ae=.1)},Ee=(Y,ce,Ie)=>{Y.closed=!1,Y.wear=0,Y.jolt=1;const et=o.escape(ce,Y,2);Y.count-=et.length,ve-=et.length,De-=1;for(const tt of et)f.burst(tt.x,tt.y,tt.z,20,4,.9,.28,2,1,.5);h.play("burst"),ge(`The ${ya[ce]} pen is ${Ie} open and two are out. ${Be?"Herd them back in before the tide clock runs out.":"Herd them back in."}`,5)},B={sets(Y,ce){h.play("crab"),ge(`A crab is going for the ${ce} net. Kick into it. Light does not scare it.`,5)},snips(){Math.max(0,1-Math.hypot(c.x-M.x,c.z-M.z)/40)>.1&&h.play("snip");const ce=r.list[c.target];ce&&(ce.jolt=Math.max(ce.jolt,.4)),f.burst(c.x,1.2,c.z,6,3,.5,.2,1.6,1.3,.8)},cuts(Y){Ee(Y,r.list.indexOf(Y),"cut")},tossed(){h.play("toss"),be(.22),oe(c.x,2.4,c.z,`Crab off +${xe(50)}`,js),f.burst(c.x,1.2,c.z,40,6,.9,.34,.5,.42,.3)}},q={diverX:0,diverZ:0,playing:!1,threat:null,currentX:0,currentZ:0,pens:r.list,lure:!1,jellies:l.list,stings:(Y,ce)=>l.touching(Y,ce)!==null,stung(Y){h.play("sting"),f.burst(Y.x,Y.y,Y.z,18,4,.7,.24,1,.7,2.1),ie("numb","A stung seahorse hangs numb. Brush against it to wake it before the moray comes.")},woke(Y){h.play("wake"),oe(Y.x,Y.y+1,Y.z,"Awake",tf),f.burst(Y.x,Y.y,Y.z,22,4,.9,.24,2,1.4,.6,1)},penned(Y,ce){if(ce.count+=1,ve+=1,Ze=at>0?Ze+1:1,at=Fe.chainTime,H=Math.max(H,Ze),ve>Je){Je=ve;const Ie=Math.min(Fe.chainMost,Ze)-1,et=se.tidePerSeahorse+Ie*1.5;Be||(I+=et);const tt=xe(100+Ie*30);oe(Y.x,Y.y+1.4,Y.z,Ze>1?`${Ze} together +${tt}, tide +${Math.round(et)} s`:`+${tt}, tide +${Math.round(et)} s`,Ze>1?js:tf)}if(h.play("penned",ve-1),f.burst(Y.x,Y.y,Y.z,24,4,.9,.26,2,1.3,.5,1),ce.count<Fe.penHolds){ve===1&&ie("together","Penned. Each one holds the tide back, and longer when they come in together.");return}if(ce.closed=!0,De+=1,ce.wear=0,h.play("closed"),y.age=0,y.mesh.position.set(ce.x,Ct(ce.x,ce.z)+.6,ce.z),f.burst(ce.x,3,ce.z,90,8,1.8,.3,.5,2,1.5,1),ce.paid){ge("That net is drawn again.",3);return}if(ce.paid=!0,Be||(I+=Fe.tidePerPen),G=Math.min(1,G+Fe.bite),oe(ce.x,4.6,ce.z,`Pen full +${xe(250)}, tide +${Fe.tidePerPen} s`,js),De<r.list.length){for(const Ie of r.list)Ie.lit=!0;r.list.filter(Ie=>Ie.paid).length===1?(h.play("lit"),ge("That pen is full. The other two are lit, and more seahorses have come in to the east.",6)):ge("Two pens are full. One to go, and the moray is getting bolder.",5)}}},he={diverX:0,diverZ:0,diverKicking:!1,pace:1,flock:o,pens:r.list,jellies:l,awake:!1,ramming:!1},$=(Y,ce,Ie)=>{const et=YR*Math.min(1.5,Math.max(1,1.15/t.aspect))*(1+le*.1),tt=Kg+(n.reducedMotion?0:ze*6-X*2.5);Math.abs(t.fov-tt)>.01&&(t.fov=tt,t.updateProjectionMatrix());const sn=Ie&&t.aspect>1.2?-5.5:0,it=Ie?0:.22,Dt=M.x+E.x*it+Math.cos(U)*sn,qn=M.z+E.z*it-Math.sin(U)*sn,tr=ce?1:1-Math.exp(-Y*6);w.x+=(Dt-w.x)*tr,w.z+=(qn-w.z)*tr,w.y+=(M.y-w.y)*tr;const as=Ie?.62:W,Un=Math.cos(as)*et;t.position.set(w.x+Math.sin(U)*Un,w.y+Math.sin(as)*et,w.z+Math.cos(U)*Un),t.position.y=Math.max(t.position.y,Ct(t.position.x,t.position.z)+5),L>.001&&(n.reducedMotion||(t.position.x+=(Math.random()-.5)*L,t.position.y+=(Math.random()-.5)*L),L*=Math.max(0,1-Y*7)),t.lookAt(w),le>.02&&!n.reducedMotion&&t.rotateZ(Math.sin(P*.9)*.022*le),t.updateMatrixWorld(!0)},_e=Y=>{if(Math.random()<Y*26){const ce=Math.random()*Math.PI*2,Ie=Math.random()*19;f.emit({x:w.x+Math.cos(ce)*Ie,y:.5+Math.random()*10,z:w.z+Math.sin(ce)*Ie,vx:q.currentX*.8,vy:.08,vz:q.currentZ*.8,life:5,size:.1,r:.35,g:.75,b:.65})}if(Math.sin(P*1.7)>.55&&Math.random()<Y*22&&f.emit({x:M.x+Math.sin(R)*1.3+(Math.random()-.5)*.3,y:M.y+.3,z:M.z+Math.cos(R)*1.3+(Math.random()-.5)*.3,vx:(Math.random()-.5)*.5,vy:1.2,vz:(Math.random()-.5)*.5,life:2.4,size:.16+Math.random()*.12,r:.5,g:.85,b:.9,lift:1.4,drag:.4}),Math.random()<Y*90*le){const ce=Math.random()*Math.PI*2,Ie=Math.random()*20;f.emit({x:w.x+Math.cos(ce)*Ie-q.currentX*3,y:.5+Math.random()*5,z:w.z+Math.sin(ce)*Ie-q.currentZ*3,vx:q.currentX*6,vy:.2,vz:q.currentZ*6,life:1.6,size:.12+Math.random()*.16,r:.7,g:.85,b:1.4})}if(X>.3)for(const ce of o.horses)ce.state==="free"&&ce.called>0&&Math.random()<Y*5&&f.emit({x:ce.x,y:ce.y+.5,z:ce.z,vx:(s.lampAt.x-ce.x)*.9,vy:.3,vz:(s.lampAt.z-ce.z)*.9,life:.9,size:.17,r:2,g:1.3,b:.5});a.mood==="stun"&&Math.random()<Y*30&&f.emit({x:a.x+(Math.random()-.5)*1.6,y:2+Math.random(),z:a.z+(Math.random()-.5)*1.6,vx:0,vy:1,vz:0,life:.5,size:.26,r:1.2,g:.8,b:2.4}),a.hunting&&Math.random()<Y*14&&f.emit({x:a.x,y:Ct(a.x,a.z)+.4,z:a.z,vx:(Math.random()-.5)*1.4,vy:.5,vz:(Math.random()-.5)*1.4,life:1.6,size:.5,r:.16,g:.18,b:.12,drag:.8})},He=(Y,ce,Ie,et)=>{if(Y.age>=1)return;Y.age=Math.min(1,Y.age+ce/et);const tt=1-Math.pow(1-Y.age,2.4);Y.mesh.visible=Y.age<1,Y.mesh.scale.setScalar(.5+tt*(Ie-.5)),Y.material.opacity=(1-Y.age)*(n.reducedMotion?.45:.85)},Se=(Y,ce)=>{P+=Y,we=Math.max(0,we-Y*1.1),pe=Math.max(0,pe-Y*1.6),M.y+=(Ct(M.x,M.z)+2.7-M.y)*Math.min(1,Y*5),s.group.position.copy(M),s.group.rotation.y=R,s.group.visible=!(Z>0&&!z&&!n.reducedMotion&&Math.floor(P*12)%2===0),s.update(Y,{time:P,speed:ce,kicking:Ce>0,ringing:Math.max(we,X*.4),turning:N}),s.lantern.intensity=46+we*60+X*110,s.lantern.distance=17+X*8,ze=Math.max(0,ze-Y*3.2),le+=((Be||Me()>.6?1:0)-le)*Math.min(1,Y*.8),g.mesh.visible=X>.05,g.mesh.visible&&(g.mesh.position.set(M.x,Ct(M.x,M.z)+.6,M.z),g.mesh.scale.setScalar(Fe.lureReach*X*(n.reducedMotion?1:1+Math.sin(P*7)*.012)),g.material.opacity=X*.6),He(y,Y,vt*3,1.4),l.draw(P,n.reducedMotion),c.draw(Y,P),u.update(Y,P,w,f);for(let et=fe.length-1;et>=0;et-=1)fe[et].age+=Y,fe[et].age>xy&&fe.splice(et,1);_.intensity=Math.max(0,_.intensity-_.intensity*Y*5),He(S,Y,Fe.chimeReach,1),He(v,Y,Fe.flareReach,.55),d.mesh.visible=a.warning>.02,d.mesh.visible&&(d.mesh.position.set(a.x,Ct(a.x,a.z)+.4,a.z),d.mesh.scale.setScalar(2.4+(n.reducedMotion?0:Math.sin(P*16)*.2)),d.material.opacity=a.warning*.9),_e(Y),i.update(Y,P,M,Me()),r.update(Y,P),o.draw(P,t,M),n.renderer.getDrawingBufferSize(D),f.update(Y,D.y,t.fov),p.time.value=P,p.tide.value=Me();const Ie=Math.max(0,.4-G)*1.4;p.hurt.value=Math.min(.85,Ie+(n.reducedMotion?pe*.3:pe*.8))},lt=(Y,ce)=>{U-=ce.look.x,W=Math.max(.84,Math.min(1.34,W-ce.look.y));const Ie=-Math.sin(U)*ce.move.y+Math.cos(U)*ce.move.x,et=-Math.cos(U)*ce.move.y-Math.sin(U)*ce.move.x,tt=Math.hypot(Ie,et),sn=gm(M.x,M.z),it=Fe.swim*(1-sn*.32)*(1-X*(1-Fe.lureSwim)),Dt=K<=0;if(K=Math.max(0,K-Y),!Dt&&K<=0&&h.play("ready"),ce.pressed("dash")&&(K<=0?(Ce=Fe.kickTime,J=!1,K=Fe.kickRest,tt>.2?x.set(Ie/tt,0,et/tt):x.set(Math.sin(R),0,Math.cos(R)),h.play("kick"),ze=1,G-=Fe.kickAir,f.burst(M.x-x.x,M.y,M.z-x.z,22,3,1,.24,.5,.9,1,2)):h.play("still")),Ce>0)Ce-=Y,E.copy(x).multiplyScalar(Fe.kick),Math.random()<.7&&f.emit({x:M.x-x.x*1.6,y:M.y,z:M.z-x.z*1.6,vx:-x.x*3,vy:.8,vz:-x.z*3,life:.8,size:.3,r:.6,g:1.1,b:1.2,drag:1}),l.shove(M.x,M.z,x.x,x.z)>0&&!J&&(J=!0,h.play("shove")),c.toss(M.x,M.z,B);else{const Un=1-Math.exp(-Y*(tt>.05?7:3.2));E.x+=(Ie*it-E.x)*Un,E.z+=(et*it-E.z)*Un}M.x+=(E.x+q.currentX*le*.8)*Y,M.z+=(E.z+q.currentZ*le*.8)*Y;for(const Un of ko){const Ml=M.x-Un.x,Sl=M.z-Un.z,Os=Math.hypot(Ml,Sl)||.01;Os<Un.r+.7&&(M.x=Un.x+Ml/Os*(Un.r+.7),M.z=Un.z+Sl/Os*(Un.r+.7))}const qn=Math.hypot(M.x,M.z);qn>Fi&&(M.x*=Fi/qn,M.z*=Fi/qn);const tr=Math.hypot(E.x,E.z),as=R;return tr>.6&&(R=wo(R,Math.atan2(E.x,E.z),Y*9)),N=(R-as)/Math.max(Y,.001),Math.min(1,tr/Fe.swim)},Rt=(Y,ce)=>{if(de<1&&(de=Math.min(1,de+Y/Fe.chimeRest),de>=1&&h.play("ready")),ye<Fe.flareCharges&&(ye=Math.min(Fe.flareCharges,ye+Y/Fe.flareRest)),ce.pressed("primary"))if(de>=1){de=0,we=1,S.age=0,S.mesh.position.set(M.x,M.y,M.z),h.play("chime");const Ie=o.call(M.x,M.z);a.hear(M.x,M.z),f.burst(s.lampAt.x,s.lampAt.y,s.lampAt.z,30,5,1,.22,2,1.4,.5),Ie>0&&Ke<2&&(Ke=2,ie("chime","They follow the chime for a few breaths, four at a time. The moray hears it too.")),Ie===0&&oe(M.x,M.y+1.4,M.z,"Too far to hear",qR)}else h.play("still");ce.pressed("secondary")&&(ye>=1?(ye-=1,v.age=0,v.mesh.position.set(M.x,M.y,M.z),_.position.set(M.x,M.y+3,M.z),_.intensity=n.reducedMotion?130:520,h.play("flare"),f.burst(M.x,M.y,M.z,70,13,.8,.26,1.4,2,2.1),o.scatter(M.x,M.z,6,1.1),l.light(M.x,M.z,Fe.flareReach)>0&&ie("lit","A flare lights jellyfish up. For a few seconds they sting further: you, the herd, and the moray."),a.dazzle(M.x,M.z,Fe.flareReach,re)&&(oe(a.x,3,a.z,`Driven off +${xe(25)}`,js),h.play("driven"))):h.play("still"))},Nt=Y=>{const ce=u.breathe(Y,M.x,M.z,1-G);if(ee+=((ce>0?1:0)-ee)*Math.min(1,Y*8),ce>0?(G=Math.min(1,G+ce),Math.random()<Y*30&&f.emit({x:M.x+(Math.random()-.5)*1.4,y:M.y-.4,z:M.z+(Math.random()-.5)*1.4,vx:0,vy:2,vz:0,life:.9,size:.24,r:.5,g:1.2,b:1.4}),ie("vent","A vent runs dry for a while once you have used it. Seahorses in its bubbles are hidden from the moray.")):G-=Y/se.tank*(1+X*(Fe.lureAir-1)),Z<=0&&Ce<=0){const Ie=l.touching(M.x,M.z);if(Ie){const et=M.x-Ie.x,tt=M.z-Ie.z,sn=Math.hypot(et,tt)||1;G-=Fe.sting,xt=b,Z=1.6,pe=.7,L=Math.max(L,.3),E.set(et/sn*11,0,tt/sn*11),h.play("sting"),oe(M.x,M.y+1.4,M.z,"Stung, air lost",Zg),f.burst(M.x,M.y,M.z,40,6,.9,.28,1.1,.7,2.2),ie("shove","Kick beside a jellyfish and the wake shoves it away.")}}G=Math.max(0,G),G<.62&&ie("air","Your air is running down. Breathe in the bubbles of a vent, marked in blue."),G>.4&&(Qe=!1),G<.25&&(Qe||(Qe=!0,ge("Almost out of air. Get to a vent.",4)),b>ke&&(ke=b+.5+G*2.4,h.play("low")))},Kt=(Y,ce)=>{at=Math.max(0,at-Y),at<=0&&(Ze=0);const Ie=r.list.filter(sn=>sn.paid).length,et=o.count("free")+(a.held?1:0);if(Ie>=1&&Tt===1?O(1):Tt===2&&(Je>=14||et<=2)&&(O(2),ge("The last seahorses have come in to the north, close to the moray's den.",5)),Ie>=1&&(l.bring(Je>=16?se.jellies[1]:se.jellies[0],M.x,M.z),ie("jelly","Jellyfish drift with the tide and sting. Lead the herd round them, or shove them off with a kick.")),Tt===1&&et===0){for(const sn of r.list)sn.lit=!0;O(1)}!Be&&De===r.list.length&&(Be=!0,ut=Fe.hold,I=Math.min(I,se.grace),je=0,ye=Fe.flareCharges,h.play("surge"),L=.5,ge("The tide is turning. Keep all three nets shut until it is over.",6)),Be&&De===r.list.length&&(ut-=Y),Ke===0&&b>.4&&(Ke=1,ge("Swim up behind a seahorse and it backs away. Drive it into the lit pen, to the west.",7)),Ke<2&&b>13&&ie("call",`${ue(ce,"Click or press F","Pull the right trigger","Tap Chime")} to ring the chime. The nearest four follow it.`),(Je>=3||b>45)&&ie("lure",`${ue(ce,"Hold E","Hold X","Hold Lantern")} and everything near follows for as long as you hold it. It burns air and draws the moray.`),C-=Y;const tt=T[0];C<=0&&tt&&(T.shift(),ge(tt,5.5))},mn=()=>{const Y=Math.round(Math.hypot(a.x-M.x,a.z-M.z));return a.mood==="stun"?"Moray stunned":a.pen>=0?a.mood==="coil"?`Moray about to ram the ${ya[a.pen]} net`:`Moray after the ${ya[a.pen]} net, ${Y} m`:a.mood==="carry"?`Moray has one, ${Math.max(0,Math.round(a.homeward))} m from home`:a.mood==="coil"?"Moray about to strike":`Moray ${Y} m`},Dn=Y=>{const ce=n.hud,Ie=De===r.list.length,et=r.list[fy];ce.objective(Be?Ie?"Keep the nets shut":"Herd them back in":et.paid||r.list.every(it=>it.lit)?`Pen seahorses: ${ve}/${vi}`:`Fill west pen: ${et.count}/${Fe.penHolds}`),ce.meter("air","Air",G),ce.meter("chime","Chime",de),ce.meter("flare","Flares",ye/Fe.flareCharges),ce.counter("tide","Tide turns",Be&&Ie?null:nf(I)),ce.counter("hold","Hold for",Be?nf(ut):null),ce.counter("spare","Can lose",String(Math.max(0,Fe.herd-Ve-vi))),ce.counter("score","Score",String(F));const tt=[];if(a.hunting&&tt.push({x:a.x,y:3.4,z:a.z,kind:"moray",text:mn()}),c.active){const it=Math.round(Math.hypot(c.x-M.x,c.z-M.z));tt.push({x:c.x,y:2.6,z:c.z,kind:"crab",text:c.mood==="snip"?`Crab cutting the net ${Math.round(c.cut*100)}%, ${it} m`:`Crab ${it} m`})}for(const it of r.list){if(!it.lit)continue;const Dt=Math.round(Math.hypot(it.x-M.x,it.z-M.z));it.closed?Be&&tt.push({x:it.x,y:5.4,z:it.z,kind:"shut",text:it.wear>0?`Net torn, ${Dt} m`:`Net shut, ${Dt} m`}):tt.push({x:it.x,y:5.4,z:it.z,kind:"pen",text:`Pen ${it.count}/${Fe.penHolds}, ${Dt} m`})}if(G<.62){const it=u.list.filter(Dt=>Dt.rest<=0&&Dt.left>.2).map(Dt=>({v:Dt,d:Math.hypot(Dt.x-M.x,Dt.z-M.z)})).sort((Dt,qn)=>Dt.d-qn.d)[0];it&&it.d>Fe.ventReach&&tt.push({x:it.v.x,y:1.6,z:it.v.z,kind:"vent",text:`Air ${Math.round(it.d)} m`})}const sn=o.horses.filter(it=>it.state==="free").map(it=>({h:it,d:Math.hypot(it.x-M.x,it.z-M.z)})).sort((it,Dt)=>it.d-Dt.d);for(const{h:it}of sn.slice(0,8))tt.push({x:it.x,y:it.y,z:it.z,kind:"seahorse",text:""});BR(ce.canvas,ce.layout(),t,tt,fe,n.reducedMotion)},Ai=Y=>{for(const ce of Y)ce.state==="penned"&&f.burst(ce.x,ce.y,ce.z,16,5,1.8,.28,1.4,1.9,1,1.4)},mi={scene:e,camera:t,render:Y=>p.render(Y),start(Y){se=Vg(Y),M.set(qi.x,Ct(qi.x,qi.z)+2.7,qi.z),E.set(0,0,0),R=Math.PI,U=0,W=$g,b=0,I=Fe.tideStart,F=0,G=1,Z=0,pe=0,L=0,Ce=0,K=0,de=1,ye=Fe.flareCharges,we=0,ve=0,De=0,ft=0,Ve=0,je=0,Ke=0,X=0,ee=0,le=0,ze=0,Ae=0,Je=0,Ze=0,at=0,H=0,Tt=0,Be=!1,ut=Fe.hold,Re=-99,xt=-99,ke=0,Qe=!1,C=0,T.length=0,fe.length=0,Q.clear(),z=!1,S.age=1,v.age=1,y.age=1,S.mesh.visible=!1,v.mesh.visible=!1,y.mesh.visible=!1,_.intensity=0,o.reset(),r.reset(),a.reset(),l.reset(),c.reset(),u.reset(),f.clear(),O(0),$(0,!0,!1)},update(Y,ce){const Ie=Ae>0?Y*.25:Y;Ae=Math.max(0,Ae-Y),b+=Ie;const et=Be&&De===r.list.length;et||(I-=Ie),Z=Math.max(0,Z-Ie);const tt=ce.held("use")&&Ce<=0;X+=((tt?1:0)-X)*Math.min(1,Ie*7);const sn=lt(Ie,ce);Rt(Ie,ce),Nt(Ie);const it=.2+Me()*1.3+(Be?Math.max(0,Math.sin(b*.9))*.8:0);q.currentX=Math.cos(b*.05+.6)*it,q.currentZ=Math.sin(b*.05+.6)*it,q.diverX=M.x,q.diverZ=M.z,q.playing=!0,q.lure=tt,l.update(Ie,P,q.currentX,q.currentZ),q.threat=a.threatening?a:null,o.update(Ie,P,q),he.diverX=M.x,he.diverZ=M.z,he.diverKicking=Ce>0,tt&&a.hear(M.x,M.z),he.pace=se.moray*(1+Math.min(Je,vi)/vi*.45),he.awake=Je>=4||b>40,he.ramming=Be,a.update(Ie,he,re),c.update(Ie,r.list,Je>=12,se.snip,Be?se.crabRest*.8:se.crabRest,B),Kt(Ie,ce),$(Ie,!1,!1),Se(Ie,sn);const Dt=a.hunting?Math.max(0,1-Math.hypot(a.x-M.x,a.z-M.z)/26):0;if(h.update(Ie,{warmth:ve/vi,speed:sn,danger:Dt,tide:Me(),drive:Be?1:Math.min(.75,Je*.03+Me()*.35),lure:X,vent:ee,playing:!0}),!et)for(const qn of[30,10])I<qn&&(je===0||je>qn)&&(je=qn,h.play("tide"),ge(qn===30?Be?"Thirty seconds to shut that net.":"The tide is about to turn. Pen a seahorse to hold it.":"Ten seconds.",4));I>34&&(je=0),Dn(),Be&&ut<=0?(xe(Math.round(I)*5+Math.round(G*200)+(Fe.herd-vi-Ve)*150),Ai(o.horses),ae({won:!0,title:"Safe through the tide",reason:"The tide has turned, the nets held, and all three pens are full of light."})):G<=0?ae({won:!1,title:"Out of air",reason:b-Re<4?"The moray bit you once too often and you had to surface without your herd.":b-xt<4?"A jellyfish sting took the last of your air and you had to surface without your herd.":"Your tank ran dry and you had to surface without your herd. The vents would have filled it."}):Fe.herd-Ve<vi?ae({won:!1,title:"The herd is gone",reason:`The moray took ${Ve} seahorses, and too few are left to fill the pens.`}):I<=0&&ae({won:!1,title:"The tide has turned",reason:`The current swept the kelp and took ${vi-ve===1?"the last seahorse":"the seahorses"} you had not penned.`})},idle(Y){U+=Y*(n.reducedMotion?.015:.05),E.multiplyScalar(Math.max(0,1-Y*3)),Ce=0,X*=Math.max(0,1-Y*5),ee=0,N=0,Z=0,q.playing=!1,q.threat=null,q.currentX=0,q.currentZ=0,q.lure=!1,l.update(Y,P,.2,.1),o.update(Y,P,q),a.idle(Y,r.list),c.hide(),$(Y,!1,!0),Se(Y,0),h.update(Y,{warmth:ve/vi,speed:0,danger:0,tide:z?Me():0,drive:0,lure:0,vent:0,playing:!1}),kR(n.hud.canvas)},snapshot(){return{score:F,progress:Math.min(1,Je/vi*.85+(Be?(1-Math.max(0,ut)/Fe.hold)*.15:0)),health:G,stats:{swimSpeed:Fe.swim,kickSpeed:Fe.kick,chimeRange:Fe.chimeReach,chimeHolds:Fe.chimeHolds,flareRange:Fe.flareReach,flares:Math.floor(ye),bitesToDrown:Math.ceil(1/Fe.bite),lanternRange:Fe.lureReach,tankSeconds:se.tank,tidePerSeahorse:se.tidePerSeahorse,jellyfish:l.count,ramsToOpen:se.rams,holdSeconds:Math.max(0,Math.round(ut)),herdLeft:Fe.herd-Ve,tideSeconds:Math.max(0,Math.round(I))}}}};r.reset();for(let Y=0;Y<Mu.length;Y+=1)o.bring(Y);return l.bring(3,qi.x,qi.z),U=.6,M.y=Ct(M.x,M.z)+2.7,$(0,!0,!0),mi}const KR={title:"Kelp Shepherd",tagline:"Herd the glow. Beat the tide.",briefing:"Glowing seahorses are loose in the kelp and the tide is about to turn. Herd eight into each of the three pens, breathe at the vents, and hold the nets shut when it does. A moray eel hunts the strays.",theme:{accent:"#ffc05c",ink:"#eaf6f0",surface:"#04181f"},actions:{primary:"Chime",secondary:"Flare",dash:"Kick",use:"Lantern"},options:[Zb],setup:$R},ZR=["primary","secondary","jump","dash","use"],Jg=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],Qg={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},vc={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},JR={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},rf=56,QR=.16;class jR{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,rf);this.stickVector={x:s/a*(l/rf),y:-o/a*(l/rf)};const c=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-c.left,y:this.stickOrigin.y-c.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var h,p;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const m of t)vc[m]&&a.add(vc[m]);for(const m of this.tapped)vc[m]&&a.add(vc[m]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let c=!1;for(const m of l){if(!m||!m.connected)continue;const S=M=>Math.abs(m.axes[M]??0)>QR?m.axes[M]:0,v=S(0),d=S(1),g=S(2),y=S(3);let _=v!==0||d!==0||g!==0||y!==0;i+=v,r-=d,s+=g*2.6*e,o-=y*1.8*e;for(const[M,E]of Object.entries(JR))(h=m.buttons[Number(M)])!=null&&h.pressed&&(a.add(E),_=!0);(p=m.buttons[9])!=null&&p.pressed&&(c=!0),_&&(this.device="gamepad")}c&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=c;const u=Math.hypot(i,r);u>1&&(i/=u,r/=u);const f=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*f,y:o*f*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const eC=[],sf={items:eC},jg=sf==null?void 0:sf.items,ym=(Array.isArray(jg)?jg:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),tC=new Set(ym.map(n=>n.id)),ev=ym.some(n=>n.kind==="coin"),xc={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},nC={low:1,medium:1.5,high:2},iC={low:1e6,medium:16e5,high:16e5},$d=new Set,zn=n=>(n&&$d.size<4e3&&$d.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...$d],writable:!1,configurable:!1});function Ne(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function rC(n,e){var Ee;await Gy();let t={...xc},i={},r=0;try{const B=JSON.parse(An.loadSaved()||"{}");if(B&&typeof B=="object"){const q=B.settings||{};t={volume:typeof q.volume=="number"?Math.min(1,Math.max(0,q.volume)):xc.volume,sensitivity:typeof q.sensitivity=="number"?Math.min(3,Math.max(.2,q.sensitivity)):xc.sensitivity,invertY:q.invertY===!0,quality:["low","medium","high"].includes(q.quality)?q.quality:xc.quality,reducedMotion:typeof q.reducedMotion=="boolean"?q.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},B.store&&typeof B.store=="object"&&(i=B.store),typeof B.best=="number"&&Number.isFinite(B.best)&&(r=Math.max(0,Math.floor(B.best)))}}catch{}const s=()=>An.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),c=Ne("canvas",{id:"toki-view",tabindex:0}),u=Ne("canvas",{id:"toki-hud-canvas"}),f=Ne("div",{class:"toki-objective"}),h=Ne("div",{class:"toki-meters"}),p=Ne("div",{class:"toki-counters"}),m=Ne("div",{class:"toki-say",role:"status"}),S=Ne("div",{class:"toki-crosshair",hidden:!0}),v=Ne("div",{class:"toki-say-room"},[m]),d=Ne("div",{id:"toki-hud"},[f,h,p,v,S]),g=Ne("div",{class:"toki-safe"}),y=Ne("div",{class:"toki-stick",hidden:!0},[Ne("div",{class:"toki-knob"})]),_=Ne("div",{class:"toki-touch-buttons",hidden:!0}),M=Ne("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Ze()}),E=Ne("div",{id:"toki-screen",hidden:!0}),x=Ne("div",{id:"toki-shell"},[c,u,d,y,_,M,E,g]);x.style.setProperty("--accent",n.theme.accent),x.style.setProperty("--ink",n.theme.ink),x.style.setProperty("--surface",n.theme.surface),e.replaceChildren(x),document.title=n.title;const w=new Vb({canvas:c,antialias:t.quality!=="low",powerPreference:"high-performance"});w.shadowMap.enabled=t.quality!=="low",w.shadowMap.type=v_,w.toneMapping=Bu,w.info.autoReset=!1;let D=1,R=0,N=!1;const U=()=>{const B=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),q=Math.sqrt(iC[t.quality]/B),he=Math.min(window.devicePixelRatio||1,nC[t.quality],q)*D;Math.abs(he-w.getPixelRatio())>.01&&w.setPixelRatio(he)};U();const W=new AudioContext,L=W.createGain(),P=W.createAnalyser();P.fftSize=512,L.gain.value=t.volume,L.connect(P),P.connect(W.destination);const z=new Float32Array(P.fftSize);let b=0;const I=new Map,F=new Map;let G=0,Z=null,pe=!1;const Ce=[],K=()=>{const B=x.getBoundingClientRect(),q=e.clientWidth||1,he=e.clientHeight||1,$=et=>{const tt=et.getBoundingClientRect();return tt.width<1||tt.height<1?null:Object.freeze({left:Math.floor(tt.left-B.left),top:Math.floor(tt.top-B.top),right:Math.ceil(tt.right-B.left),bottom:Math.ceil(tt.bottom-B.top)})},_e=window.getComputedStyle(g),He=et=>Math.max(0,Math.round(parseFloat(et)||0)),Se=Object.freeze({top:He(_e.paddingTop),right:He(_e.paddingRight),bottom:He(_e.paddingBottom),left:He(_e.paddingLeft)}),lt=window.getComputedStyle(x).getPropertyValue("--toki-shape").trim(),Rt=$(f),Nt=$(h),Kt=$(p),mn=$(v),Dn=$(_),Ai=$(M);let mi=Se.left,Y=Se.top,ce=q-Se.right,Ie=he-Se.bottom;for(const et of[Rt,Ai,Kt,Nt,mn])et&&(et.top+et.bottom<he?Y=Math.max(Y,et.bottom):Ie=Math.min(Ie,et.top));return Dn&&Dn.top<Ie&&Dn.bottom>Y&&((Dn.left-mi)*(Ie-Y)>=(ce-mi)*(Dn.top-Y)?ce=Math.min(ce,Dn.left):Ie=Dn.top),ce=Math.max(mi,ce),Ie=Math.max(Y,Ie),Object.freeze({width:q,height:he,shape:lt==="upright"||lt==="short"?lt:"wide",touch:!M.hidden,inset:Se,objective:Rt,meters:Nt,counters:Kt,say:mn,actions:Dn,pause:Ai,free:Object.freeze({left:mi,top:Y,right:ce,bottom:Ie})})},de={layout(){return Z??(Z=K())},onLayout(B){typeof B=="function"&&Ce.length<8&&Ce.push(B)},objective(B){f.textContent!==B&&(Z=null),f.textContent=zn(B),f.hidden=!B},meter(B,q,he){let $=I.get(B);if(he===null){$==null||$.row.remove(),I.delete(B),Z=null;return}if(!$){Z=null;const _e=Ne("div",{class:"toki-meter-fill"}),He=Ne("div",{class:"toki-meter"},[Ne("span",{text:zn(q)}),Ne("div",{class:"toki-meter-track"},[_e])]);h.append(He),$={row:He,fill:_e},I.set(B,$)}$.fill.style.width=`${Math.round(Math.min(1,Math.max(0,he))*100)}%`},counter(B,q,he){let $=F.get(B);if(he===null){$==null||$.row.remove(),F.delete(B),Z=null;return}if(!$){Z=null;const _e=Ne("strong"),He=Ne("div",{class:"toki-counter"},[Ne("span",{text:zn(q)}),_e]);p.append(He),$={row:He,value:_e},F.set(B,$)}$.value.textContent!==he&&(($.value.textContent||"").length!==he.length&&(Z=null),$.value.textContent=zn(he))},say(B,q=4){m.textContent=zn(B),m.hidden=!B,Z=null,window.clearTimeout(G),B&&(G=window.setTimeout(()=>{m.hidden=!0,Z=null},q*1e3))},crosshair(B){S.hidden=!B},canvas:u},ye=()=>{var B;de.objective("");for(const q of[...I.keys()])de.meter(q,"",null);for(const q of[...F.keys()])de.counter(q,"",null);de.say(""),de.crosshair(!1),(B=u.getContext("2d"))==null||B.clearRect(0,0,u.width,u.height)};let we=a?"preview":"title",ve=!1,De={title:"",reason:"",results:[],newBest:!1};const ft=(B,q)=>typeof B=="string"||typeof B=="number"?String(B).replace(/\s+/g," ").trim().slice(0,q):"",Ve={renderer:w,audio:{ctx:W,out:L},hud:de,owns:B=>tC.has(B)&&An.owns(B),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(B,q){const he=document.createElement("canvas");return he.width=Math.max(1,Math.min(4096,Math.floor(B))),he.height=Math.max(1,Math.min(4096,Math.floor(q))),he},end(B){if(we!=="playing")return;we="ended",ve=!!(B!=null&&B.won),Ke.releaseAll(),J();const q=Math.max(0,Math.floor(ee.snapshot().score||0)),he=(Array.isArray(B==null?void 0:B.results)?B.results:[]).slice(0,6).map(_e=>({label:ft(_e==null?void 0:_e.label,24),value:ft(_e==null?void 0:_e.value,24)})).filter(_e=>_e.label&&_e.value),$=q>r;$&&(r=q,s()),De={title:ft(B==null?void 0:B.title,40),reason:ft(B==null?void 0:B.reason,160),results:he,newBest:$},An.gameOver(q,ve),fe("ended")},store:{get:B=>i[B],set(B,q){B.length>32||Object.keys(i).length>=16&&!(B in i)||(i[B]=typeof q=="string"?q.slice(0,120):q,s())}}};if(a){const B=(o.get("preview")||"").split(",").filter(Boolean);An.setOwnedForPreview(B),d.hidden=!0;const q=new om;q.background=new Ge(1645345),q.add(new j_(14673663,2105898,1.1));const he=new Wd(16777215,2.4);he.position.set(3,5,4),he.castShadow=!0,q.add(he);const $=new Wd(10467327,1.2);$.position.set(-4,2,-3),q.add($);const _e=new It(new Ns(1.6,48),new Lt({color:2369070,roughness:.9}));_e.rotation.x=-Math.PI/2,_e.receiveShadow=!0,q.add(_e);const He=n.preview?n.preview(Ve,B):new Bt,Se=new os().setFromObject(He),lt=Se.getSize(new k),Rt=Se.getCenter(new k),Nt=1.5/Math.max(lt.x,lt.y,lt.z,.001),Kt=new Bt;He.position.sub(Rt),Kt.add(He),Kt.scale.setScalar(Nt),Kt.position.y=lt.y*Nt/2+.02,q.add(Kt);const mn=new Kn(38,1,.1,50);mn.position.set(2.1,1.5,2.6),mn.lookAt(0,.7,0);const Dn=()=>{const Y=e.clientWidth||1,ce=e.clientHeight||1;w.setSize(Y,ce,!1),mn.aspect=Y/ce,mn.updateProjectionMatrix()};new ResizeObserver(Dn).observe(e),Dn();let Ai=0;const mi=Y=>{l||(Kt.rotation.y=Y*6e-4),w.info.reset(),w.render(q,mn),Ai+=1,An.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Ai,runSeconds:0,fps:0,triangles:w.info.render.triangles,drawCalls:w.info.render.calls,shadows:!0,look:Mc,audioPeak:0,camera:[mn.position.x,mn.position.y,mn.position.z],yaw:0,pitch:0,device:"keyboard"}),Ai===3&&An.ready(),window.requestAnimationFrame(mi)};window.requestAnimationFrame(mi);return}const je=ZR.filter(B=>typeof n.actions[B]=="string"),Ke=new jR({surface:c,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{we==="playing"?Ze():we==="paused"&&Be==="pause"&&at()},onTouch:()=>{ut=!0,Re()},onStick:B=>{y.hidden=!B,B&&(y.style.left=`${B.x}px`,y.style.top=`${B.y}px`,y.firstElementChild.style.transform=`translate(${B.dx}px, ${B.dy}px)`)}});for(const B of je){const q=Ne("button",{type:"button",class:`toki-touch toki-touch-${B}`,text:zn(n.actions[B])}),he=$=>_e=>{_e.preventDefault(),Ke.setTouchAction(B,$)};q.addEventListener("pointerdown",he(!0));for(const $ of["pointerup","pointercancel","pointerleave"])q.addEventListener($,he(!1));_.append(q)}let se=!1;const X=()=>{var B;if(Ke.device==="keyboard")try{const q=c.requestPointerLock();(B=q==null?void 0:q.catch)==null||B.call(q,()=>{})}catch{}},J=()=>{document.pointerLockElement&&document.exitPointerLock(),se=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===c?se=!0:se&&we==="playing"&&(se=!1,Ze())}),document.addEventListener("visibilitychange",()=>{document.hidden&&we==="playing"&&Ze()}),c.addEventListener("pointerdown",B=>{window.focus(),we==="playing"&&B.pointerType==="mouse"&&X()});const ee=n.setup(Ve),le={};for(const B of n.options||[])le[B.id]=((Ee=B.choices[0])==null?void 0:Ee.id)??"";let ze=0,Ae=0;const Je=()=>{ye(),Ke.releaseAll(),ee.start({...le}),ze=0,Ae=0,b=0,we="playing",fe(null),W.resume(),An.gameplayStart(),X(),N=!1,R=0},Ze=()=>{we==="playing"&&(we="paused",Ke.releaseAll(),J(),W.suspend(),fe("pause"))},at=()=>{we==="paused"&&(we="playing",fe(null),W.resume(),X())},H=()=>{ye(),we="title",W.resume(),fe("title")};An.onPause(()=>Ze()),An.onContinue(()=>{we!=="ended"||ve||!ev||!ee.resume||(Ke.releaseAll(),ee.resume(),we="playing",fe(null),W.resume())}),window.addEventListener("keydown",B=>{B.code!=="Enter"||B.repeat||Be!=="title"&&Be!=="ended"&&Be!=="pause"||(B.preventDefault(),Be==="pause"?at():Je())});const Tt=B=>{var q;B&&(window.parent===window||(q=navigator.userActivation)!=null&&q.hasBeenActive)&&B.focus({preventScroll:!0})};let Be=null,ut=!1;function Re(){const B=ut&&Be===null;_.hidden===B&&(Z=null,pe=!0),_.hidden=!B,M.hidden=!B}let xt="title";const ke=(B,q,he,$=!1)=>Ne("button",{id:B,type:"button",class:$?"toki-button toki-primary":"toki-button",text:q,onclick:he}),Qe=(B,q,he,$)=>Ne("div",{class:"toki-field"},[Ne("span",{class:"toki-label",text:B}),Ne("div",{class:"toki-segmented",role:"group","aria-label":B},q.map(_e=>Ne("button",{type:"button",class:"toki-segment","aria-pressed":String(he()===_e.id),text:_e.label,onclick:()=>{$(_e.id),fe(Be)}})))]),C=(B,q,he,$,_e,He)=>{const Se=Ne("input",{type:"range",min:q,max:he,step:$,value:_e,"aria-label":B,oninput:()=>{He(Number(Se.value)),s()}});return Ne("label",{class:"toki-field"},[Ne("span",{class:"toki-label",text:B}),Se])},T=(B,q,he)=>{const $=Ne("input",{type:"checkbox","aria-label":B,oninput:()=>{he($.checked),s()}});return $.checked=q,Ne("label",{class:"toki-field toki-toggle"},[Ne("span",{class:"toki-label",text:B}),$])},Q=()=>ym.length>0&&An.hasStore()?ke("toki-store","Store",()=>An.openStore()):null;function fe(B){if(Be=B,Re(),E.hidden=B===null,E.dataset.screen=B??"",d.hidden=we!=="playing"&&we!=="paused",Z=null,B===null){E.replaceChildren(),Tt(c);return}let q;if(B==="title")q=Ne("div",{class:"toki-panel toki-title"},[Ne("h1",{text:zn(n.title)}),Ne("p",{class:"toki-tagline",text:zn(n.tagline)}),Ne("p",{class:"toki-briefing",text:zn(n.briefing)}),...(n.options||[]).map(he=>Qe(zn(he.label),he.choices.map($=>({id:$.id,label:zn($.label)})),()=>le[he.id],$=>{le[he.id]=$})),Ne("div",{class:"toki-row"},[ke("toki-play","Play",Je,!0),Q(),ke("toki-settings","Settings",()=>{xt="title",fe("settings")}),ke("toki-controls","Controls",()=>{xt="title",fe("controls")})])]);else if(B==="pause")q=Ne("div",{class:"toki-panel"},[Ne("h2",{text:"Paused"}),Ne("div",{class:"toki-column"},[ke("toki-resume","Resume",at,!0),Q(),ke("toki-settings","Settings",()=>{xt="pause",fe("settings")}),ke("toki-controls","Controls",()=>{xt="pause",fe("controls")}),ke("toki-restart","Restart",Je),ke("toki-title","Quit to title",H)])]);else if(B==="ended"){const he=Math.max(0,Math.floor(ee.snapshot().score||0)),$=_e=>_e.toLocaleString("en-US");q=Ne("div",{class:`toki-panel toki-ended ${ve?"toki-won":"toki-lost"}`},[Ne("p",{class:"toki-tagline",text:ve?"Run complete":"Run over"}),Ne("h2",{text:zn(De.title)||(ve?"You made it":"Not this time")}),De.reason?Ne("p",{class:"toki-briefing",text:zn(De.reason)}):null,Ne("div",{class:"toki-scoreline"},[Ne("div",{class:"toki-score"},[Ne("span",{class:"toki-label",text:"Score"}),Ne("strong",{text:$(he)})]),Ne("div",{class:"toki-score toki-best"},[Ne("span",{class:"toki-label",text:De.newBest?"New best":"Best"}),Ne("strong",{text:$(Math.max(r,he))})])]),De.results.length?Ne("dl",{class:"toki-results"},De.results.flatMap(_e=>[Ne("dt",{text:zn(_e.label)}),Ne("dd",{text:zn(_e.value)})])):null,Ne("div",{class:"toki-row"},[ke("toki-again","Play again",Je,!0),!ve&&ev&&ee.resume&&An.hasContinue()?ke("toki-continue","Continue",()=>An.offerContinue()):null,Q(),ke("toki-title","Title",H)])])}else if(B==="settings")q=Ne("div",{class:"toki-panel"},[Ne("h2",{text:"Settings"}),C("Volume",0,1,.05,t.volume,he=>{t.volume=he,L.gain.value=he}),C("Look sensitivity",.2,3,.1,t.sensitivity,he=>{t.sensitivity=he}),T("Invert look up and down",t.invertY,he=>{t.invertY=he}),Qe("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,he=>{t.quality=he,w.shadowMap.enabled=he!=="low",D=1,N=!1,R=0,U(),s()}),T("Reduce motion",t.reducedMotion,he=>{t.reducedMotion=he}),Ne("div",{class:"toki-row"},[ke("toki-back","Back",()=>fe(xt),!0)])]);else{const he=[["Move",Jg[0][1],"Left stick"],["Look",Jg[1][1],"Right stick"],...je.map($=>[n.actions[$],Qg[$].keyboard,Qg[$].controller]),["Pause","Esc or P","Start"]];q=Ne("div",{class:"toki-panel"},[Ne("h2",{text:"Controls"}),Ne("table",{class:"toki-table"},[Ne("thead",{},[Ne("tr",{},[Ne("th",{text:""}),Ne("th",{text:"Keyboard and mouse"}),Ne("th",{text:"Controller"})])]),Ne("tbody",{},he.map(([$,_e,He])=>Ne("tr",{},[Ne("th",{text:$}),Ne("td",{text:_e}),Ne("td",{text:He})])))]),Ne("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Ne("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Ne("div",{class:"toki-row"},[ke("toki-back","Back",()=>fe(xt),!0)])])}E.replaceChildren(q),E.scrollTop=0,Tt(q.querySelector(".toki-primary"))}const ue=()=>{var he;const B=e.clientWidth||1,q=e.clientHeight||1;U(),w.setSize(B,q,!1),ee.camera.aspect=B/q,ee.camera.updateProjectionMatrix(),u.width=B,u.height=q,Z=null,pe=!0,(he=ee.resize)==null||he.call(ee,B,q)};new ResizeObserver(ue).observe(e),ue();const Me=new k,ge=new k;let ie=Mc;const oe=()=>{const B=ee.scene,q={...Mc,environment:B.environment!==null,fog:B.fog!==null,post:typeof ee.render=="function"};return B.traverseVisible(he=>{if(he instanceof xl){q.lights+=1,he.castShadow&&(q.shadowLights+=1);return}if(!(he instanceof It))return;q.meshes+=1,he.castShadow&&(q.casters+=1);const $=Array.isArray(he.material)?he.material[0]:he.material;$&&($ instanceof Lt?(q.lit+=1,($.map||$.bumpMap||$.normalMap||$.roughnessMap)&&(q.textured+=1),($.bumpMap||$.normalMap)&&(q.relief+=1),(q.environment||$.envMap)&&(q.reflecting+=1)):$ instanceof Hw||$ instanceof Bw||$ instanceof gg?(q.lit+=1,($.map||$.bumpMap||$.normalMap)&&(q.textured+=1),($.bumpMap||$.normalMap)&&(q.relief+=1),!($ instanceof gg)&&$.envMap&&(q.reflecting+=1)):$ instanceof fi?q.unlit+=1:q.custom+=1)}),q},xe=[];let O=performance.now(),ae=0,re=0;const be=B=>{var Rt;const q=(B-O)/1e3;O=B;const he=Math.min(Math.max(q,0),1/20);if(re+=1,pe){pe=!1;const Nt=de.layout();for(const Kt of Ce)Kt(Nt)}we==="playing"?(Ke.beginFrame(he),ee.update(he,Ke),ze+=1,Ae+=he):(we==="title"||we==="ended")&&((Rt=ee.idle)==null||Rt.call(ee,he)),w.info.reset(),ee.render?ee.render(w):w.render(ee.scene,ee.camera);const $=q>.25;we!=="paused"&&!$&&(xe.push(q),xe.length>90&&xe.shift());const _e=xe.reduce((Nt,Kt)=>Nt+Kt,0)/Math.max(1,xe.length),He=_e>0?1/_e:0;if(re%6===0&&W.state==="running"){P.getFloatTimeDomainData(z);let Nt=0;for(let Kt=0;Kt<z.length;Kt+=1)Nt+=z[Kt]*z[Kt];b=Math.max(b,Math.sqrt(Nt/z.length))}if($)ae=0;else if(we!=="paused"&&xe.length>=45&&!N){if(R>0)He<R*1.1&&(N=!0,D=1,U(),xe.length=0),R=0,ae=0;else if(ae=He<50?ae+q:0,ae>1.5&&D>.5){const Nt=D===1;Nt&&(R=He),D=Math.max(.5,D*(Nt?.7:.85)),U(),ae=0,xe.length=0}}(re===2||re%60===0)&&(ie=oe());const Se=ee.snapshot();ee.camera.getWorldPosition(ge),ee.camera.getWorldDirection(Me);const lt={phase:we,score:Math.max(0,Math.floor(Se.score||0)),progress:Math.min(1,Math.max(0,Se.progress||0)),health:Math.min(1,Math.max(0,Se.health??1)),stats:Se.stats||{},tick:ze,runSeconds:Ae,fps:He,triangles:w.info.render.triangles,drawCalls:w.info.render.calls,shadows:w.shadowMap.enabled,look:ie,audioPeak:b,camera:[ge.x,ge.y,ge.z],yaw:Math.atan2(Me.x,Me.z),pitch:Math.asin(Math.max(-1,Math.min(1,Me.y))),device:Ke.device};An.report(lt),re===2&&An.ready(),window.requestAnimationFrame(be)};fe("title"),window.requestAnimationFrame(be)}function sC(){const n=Ma.useRef(null),e=Ma.useRef(!1);return Ma.useEffect(()=>{e.current||!n.current||(e.current=!0,rC(KR,n.current))},[]),fv.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}g_(document.getElementById("root")).render(fv.jsx(sC,{}));
