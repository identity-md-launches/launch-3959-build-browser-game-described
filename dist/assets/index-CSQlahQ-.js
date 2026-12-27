(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var kg={exports:{}},oc={},Bg={exports:{}},lt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ja=Symbol.for("react.element"),sy=Symbol.for("react.portal"),oy=Symbol.for("react.fragment"),ay=Symbol.for("react.strict_mode"),ly=Symbol.for("react.profiler"),uy=Symbol.for("react.provider"),cy=Symbol.for("react.context"),hy=Symbol.for("react.forward_ref"),fy=Symbol.for("react.suspense"),dy=Symbol.for("react.memo"),py=Symbol.for("react.lazy"),dm=Symbol.iterator;function my(n){return n===null||typeof n!="object"?null:(n=dm&&n[dm]||n["@@iterator"],typeof n=="function"?n:null)}var Hg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Gg=Object.assign,Vg={};function To(n,e,t){this.props=n,this.context=e,this.refs=Vg,this.updater=t||Hg}To.prototype.isReactComponent={};To.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};To.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function Wg(){}Wg.prototype=To.prototype;function Pd(n,e,t){this.props=n,this.context=e,this.refs=Vg,this.updater=t||Hg}var Ld=Pd.prototype=new Wg;Ld.constructor=Pd;Gg(Ld,To.prototype);Ld.isPureReactComponent=!0;var pm=Array.isArray,Xg=Object.prototype.hasOwnProperty,Nd={current:null},Yg={key:!0,ref:!0,__self:!0,__source:!0};function qg(n,e,t){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)Xg.call(e,i)&&!Yg.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=t;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(n&&n.defaultProps)for(i in a=n.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:ja,type:n,key:s,ref:o,props:r,_owner:Nd.current}}function gy(n,e){return{$$typeof:ja,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function Id(n){return typeof n=="object"&&n!==null&&n.$$typeof===ja}function vy(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var mm=/\/+/g;function Cc(n,e){return typeof n=="object"&&n!==null&&n.key!=null?vy(""+n.key):e.toString(36)}function nu(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var o=!1;if(n===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(n.$$typeof){case ja:case sy:o=!0}}if(o)return o=n,r=r(o),n=i===""?"."+Cc(o,0):i,pm(r)?(t="",n!=null&&(t=n.replace(mm,"$&/")+"/"),nu(r,e,t,"",function(u){return u})):r!=null&&(Id(r)&&(r=gy(r,t+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(mm,"$&/")+"/")+n)),e.push(r)),1;if(o=0,i=i===""?".":i+":",pm(n))for(var a=0;a<n.length;a++){s=n[a];var l=i+Cc(s,a);o+=nu(s,e,t,l,r)}else if(l=my(n),typeof l=="function")for(n=l.call(n),a=0;!(s=n.next()).done;)s=s.value,l=i+Cc(s,a++),o+=nu(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function ll(n,e,t){if(n==null)return n;var i=[],r=0;return nu(n,i,"","",function(s){return e.call(t,s,r++)}),i}function xy(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Un={current:null},iu={transition:null},_y={ReactCurrentDispatcher:Un,ReactCurrentBatchConfig:iu,ReactCurrentOwner:Nd};function $g(){throw Error("act(...) is not supported in production builds of React.")}lt.Children={map:ll,forEach:function(n,e,t){ll(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return ll(n,function(){e++}),e},toArray:function(n){return ll(n,function(e){return e})||[]},only:function(n){if(!Id(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};lt.Component=To;lt.Fragment=oy;lt.Profiler=ly;lt.PureComponent=Pd;lt.StrictMode=ay;lt.Suspense=fy;lt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=_y;lt.act=$g;lt.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=Gg({},n.props),r=n.key,s=n.ref,o=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Nd.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var a=n.type.defaultProps;for(l in e)Xg.call(e,l)&&!Yg.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:ja,type:n.type,key:r,ref:s,props:i,_owner:o}};lt.createContext=function(n){return n={$$typeof:cy,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:uy,_context:n},n.Consumer=n};lt.createElement=qg;lt.createFactory=function(n){var e=qg.bind(null,n);return e.type=n,e};lt.createRef=function(){return{current:null}};lt.forwardRef=function(n){return{$$typeof:hy,render:n}};lt.isValidElement=Id;lt.lazy=function(n){return{$$typeof:py,_payload:{_status:-1,_result:n},_init:xy}};lt.memo=function(n,e){return{$$typeof:dy,type:n,compare:e===void 0?null:e}};lt.startTransition=function(n){var e=iu.transition;iu.transition={};try{n()}finally{iu.transition=e}};lt.unstable_act=$g;lt.useCallback=function(n,e){return Un.current.useCallback(n,e)};lt.useContext=function(n){return Un.current.useContext(n)};lt.useDebugValue=function(){};lt.useDeferredValue=function(n){return Un.current.useDeferredValue(n)};lt.useEffect=function(n,e){return Un.current.useEffect(n,e)};lt.useId=function(){return Un.current.useId()};lt.useImperativeHandle=function(n,e,t){return Un.current.useImperativeHandle(n,e,t)};lt.useInsertionEffect=function(n,e){return Un.current.useInsertionEffect(n,e)};lt.useLayoutEffect=function(n,e){return Un.current.useLayoutEffect(n,e)};lt.useMemo=function(n,e){return Un.current.useMemo(n,e)};lt.useReducer=function(n,e,t){return Un.current.useReducer(n,e,t)};lt.useRef=function(n){return Un.current.useRef(n)};lt.useState=function(n){return Un.current.useState(n)};lt.useSyncExternalStore=function(n,e,t){return Un.current.useSyncExternalStore(n,e,t)};lt.useTransition=function(){return Un.current.useTransition()};lt.version="18.3.1";Bg.exports=lt;var oa=Bg.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var yy=oa,My=Symbol.for("react.element"),Sy=Symbol.for("react.fragment"),wy=Object.prototype.hasOwnProperty,Ey=yy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Ty={key:!0,ref:!0,__self:!0,__source:!0};function Kg(n,e,t){var i,r={},s=null,o=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)wy.call(e,i)&&!Ty.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:My,type:n,key:s,ref:o,props:r,_owner:Ey.current}}oc.Fragment=Sy;oc.jsx=Kg;oc.jsxs=Kg;kg.exports=oc;var Zg=kg.exports;const ru={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},Ay="arcade-sdk",Ry="arcade-host",Jg=2,kh=/^[a-z][a-z0-9-]{1,23}$/,Qg=4096;let su={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:ru,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},gm=!1,Bh=new Set,Hh="",Gh=null,aa=!1,Vh=null,Jo=!1,ou="",Qo=null;function is(n){window.parent!==window&&window.parent.postMessage({ns:Ay,v:Jg,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==Ry||e.v!==Jg||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(Bh=new Set(e.owned.filter(t=>typeof t=="string"&&kh.test(t))),typeof e.saved=="string"&&e.saved.length<=Qg&&(Hh=e.saved),Jo=e.store===!0,ou=typeof e.coin=="string"&&kh.test(e.coin)?e.coin:"",Qo==null||Qo(),Qo=null):e.type==="continue"&&aa&&Gh?(aa=!1,Gh()):e.type==="pause"&&Vh&&Vh())});function Cy(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);Qo=()=>{window.clearTimeout(t),e()},is({type:"hello"})})}const gn={ready(){gm||(gm=!0,is({type:"ready"}))},gameplayStart(){aa=!1,is({type:"gameplayStart"})},gameOver(n,e){aa=!e,is({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){su=n},owns(n){return Bh.has(n)},setOwnedForPreview(n){Bh=new Set(n.filter(e=>kh.test(e)))},onContinue(n){Gh=n},onPause(n){Vh=n},hasStore(){return Jo},hasContinue(){return Jo&&ou!==""},openStore(){Jo&&is({type:"store"})},offerContinue(){Jo&&ou&&aa&&is({type:"store",item:ou})},loadSaved(){return Hh},save(n){n.length>Qg||(Hh=n,is({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...su,stats:{...su.stats},camera:[...su.camera]}),writable:!1,configurable:!1});var jg={exports:{}},ni={},ev={exports:{}},tv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(V,B){var X=V.length;V.push(B);e:for(;0<X;){var $=X-1>>>1,le=V[$];if(0<r(le,B))V[$]=B,V[X]=le,X=$;else break e}}function t(V){return V.length===0?null:V[0]}function i(V){if(V.length===0)return null;var B=V[0],X=V.pop();if(X!==B){V[0]=X;e:for(var $=0,le=V.length,be=le>>>1;$<be;){var ee=2*($+1)-1,me=V[ee],Ee=ee+1,we=V[Ee];if(0>r(me,X))Ee<le&&0>r(we,me)?(V[$]=we,V[Ee]=X,$=Ee):(V[$]=me,V[ee]=X,$=ee);else if(Ee<le&&0>r(we,X))V[$]=we,V[Ee]=X,$=Ee;else break e}}return B}function r(V,B){var X=V.sortIndex-B.sortIndex;return X!==0?X:V.id-B.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();n.unstable_now=function(){return o.now()-a}}var l=[],u=[],c=1,d=null,h=3,p=!1,v=!1,y=!1,g=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(V){for(var B=t(u);B!==null;){if(B.callback===null)i(u);else if(B.startTime<=V)i(u),B.sortIndex=B.expirationTime,e(l,B);else break;B=t(u)}}function M(V){if(y=!1,x(V),!v)if(t(l)!==null)v=!0,G(E);else{var B=t(u);B!==null&&O(M,B.startTime-V)}}function E(V,B){v=!1,y&&(y=!1,f(S),S=-1),p=!0;var X=h;try{for(x(B),d=t(l);d!==null&&(!(d.expirationTime>B)||V&&!b());){var $=d.callback;if(typeof $=="function"){d.callback=null,h=d.priorityLevel;var le=$(d.expirationTime<=B);B=n.unstable_now(),typeof le=="function"?d.callback=le:d===t(l)&&i(l),x(B)}else i(l);d=t(l)}if(d!==null)var be=!0;else{var ee=t(u);ee!==null&&O(M,ee.startTime-B),be=!1}return be}finally{d=null,h=X,p=!1}}var w=!1,_=null,S=-1,I=5,R=-1;function b(){return!(n.unstable_now()-R<I)}function N(){if(_!==null){var V=n.unstable_now();R=V;var B=!0;try{B=_(!0,V)}finally{B?L():(w=!1,_=null)}}else w=!1}var L;if(typeof m=="function")L=function(){m(N)};else if(typeof MessageChannel<"u"){var C=new MessageChannel,D=C.port2;C.port1.onmessage=N,L=function(){D.postMessage(null)}}else L=function(){g(N,0)};function G(V){_=V,w||(w=!0,L())}function O(V,B){S=g(function(){V(n.unstable_now())},B)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(V){V.callback=null},n.unstable_continueExecution=function(){v||p||(v=!0,G(E))},n.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):I=0<V?Math.floor(1e3/V):5},n.unstable_getCurrentPriorityLevel=function(){return h},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(V){switch(h){case 1:case 2:case 3:var B=3;break;default:B=h}var X=h;h=B;try{return V()}finally{h=X}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(V,B){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var X=h;h=V;try{return B()}finally{h=X}},n.unstable_scheduleCallback=function(V,B,X){var $=n.unstable_now();switch(typeof X=="object"&&X!==null?(X=X.delay,X=typeof X=="number"&&0<X?$+X:$):X=$,V){case 1:var le=-1;break;case 2:le=250;break;case 5:le=1073741823;break;case 4:le=1e4;break;default:le=5e3}return le=X+le,V={id:c++,callback:B,priorityLevel:V,startTime:X,expirationTime:le,sortIndex:-1},X>$?(V.sortIndex=X,e(u,V),t(l)===null&&V===t(u)&&(y?(f(S),S=-1):y=!0,O(M,X-$))):(V.sortIndex=le,e(l,V),v||p||(v=!0,G(E))),V},n.unstable_shouldYield=b,n.unstable_wrapCallback=function(V){var B=h;return function(){var X=h;h=B;try{return V.apply(this,arguments)}finally{h=X}}}})(tv);ev.exports=tv;var by=ev.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Py=oa,ti=by;function _e(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var nv=new Set,Ma={};function ws(n,e){co(n,e),co(n+"Capture",e)}function co(n,e){for(Ma[n]=e,n=0;n<e.length;n++)nv.add(e[n])}var or=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Wh=Object.prototype.hasOwnProperty,Ly=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,vm={},xm={};function Ny(n){return Wh.call(xm,n)?!0:Wh.call(vm,n)?!1:Ly.test(n)?xm[n]=!0:(vm[n]=!0,!1)}function Iy(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function Dy(n,e,t,i){if(e===null||typeof e>"u"||Iy(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Fn(n,e,t,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var dn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){dn[n]=new Fn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];dn[e]=new Fn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){dn[n]=new Fn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){dn[n]=new Fn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){dn[n]=new Fn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){dn[n]=new Fn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){dn[n]=new Fn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){dn[n]=new Fn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){dn[n]=new Fn(n,5,!1,n.toLowerCase(),null,!1,!1)});var Dd=/[\-:]([a-z])/g;function Ud(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(Dd,Ud);dn[e]=new Fn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(Dd,Ud);dn[e]=new Fn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(Dd,Ud);dn[e]=new Fn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){dn[n]=new Fn(n,1,!1,n.toLowerCase(),null,!1,!1)});dn.xlinkHref=new Fn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){dn[n]=new Fn(n,1,!1,n.toLowerCase(),null,!0,!0)});function Fd(n,e,t,i){var r=dn.hasOwnProperty(e)?dn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Dy(e,t,r,i)&&(t=null),i||r===null?Ny(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var hr=Py.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ul=Symbol.for("react.element"),Vs=Symbol.for("react.portal"),Ws=Symbol.for("react.fragment"),Od=Symbol.for("react.strict_mode"),Xh=Symbol.for("react.profiler"),iv=Symbol.for("react.provider"),rv=Symbol.for("react.context"),zd=Symbol.for("react.forward_ref"),Yh=Symbol.for("react.suspense"),qh=Symbol.for("react.suspense_list"),kd=Symbol.for("react.memo"),Mr=Symbol.for("react.lazy"),sv=Symbol.for("react.offscreen"),_m=Symbol.iterator;function Io(n){return n===null||typeof n!="object"?null:(n=_m&&n[_m]||n["@@iterator"],typeof n=="function"?n:null)}var Ot=Object.assign,bc;function jo(n){if(bc===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);bc=e&&e[1]||""}return`
`+bc+n}var Pc=!1;function Lc(n,e){if(!n||Pc)return"";Pc=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(n,[],e)}else{try{e.call()}catch(u){i=u}n.call(e.prototype)}else{try{throw Error()}catch(u){i=u}n()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=o&&0<=a);break}}}finally{Pc=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?jo(n):""}function Uy(n){switch(n.tag){case 5:return jo(n.type);case 16:return jo("Lazy");case 13:return jo("Suspense");case 19:return jo("SuspenseList");case 0:case 2:case 15:return n=Lc(n.type,!1),n;case 11:return n=Lc(n.type.render,!1),n;case 1:return n=Lc(n.type,!0),n;default:return""}}function $h(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Ws:return"Fragment";case Vs:return"Portal";case Xh:return"Profiler";case Od:return"StrictMode";case Yh:return"Suspense";case qh:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case rv:return(n.displayName||"Context")+".Consumer";case iv:return(n._context.displayName||"Context")+".Provider";case zd:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case kd:return e=n.displayName||null,e!==null?e:$h(n.type)||"Memo";case Mr:e=n._payload,n=n._init;try{return $h(n(e))}catch{}}return null}function Fy(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return $h(e);case 8:return e===Od?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Gr(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function ov(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Oy(n){var e=ov(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function cl(n){n._valueTracker||(n._valueTracker=Oy(n))}function av(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=ov(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function Ru(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Kh(n,e){var t=e.checked;return Ot({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function ym(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=Gr(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function lv(n,e){e=e.checked,e!=null&&Fd(n,"checked",e,!1)}function Zh(n,e){lv(n,e);var t=Gr(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?Jh(n,e.type,t):e.hasOwnProperty("defaultValue")&&Jh(n,e.type,Gr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function Mm(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function Jh(n,e,t){(e!=="number"||Ru(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var ea=Array.isArray;function io(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+Gr(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function Qh(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(_e(91));return Ot({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Sm(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(_e(92));if(ea(t)){if(1<t.length)throw Error(_e(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:Gr(t)}}function uv(n,e){var t=Gr(e.value),i=Gr(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function wm(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function cv(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function jh(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?cv(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var hl,hv=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(hl=hl||document.createElement("div"),hl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=hl.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function Sa(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var la={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},zy=["Webkit","ms","Moz","O"];Object.keys(la).forEach(function(n){zy.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),la[e]=la[n]})});function fv(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||la.hasOwnProperty(n)&&la[n]?(""+e).trim():e+"px"}function dv(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=fv(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var ky=Ot({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ef(n,e){if(e){if(ky[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(_e(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(_e(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(_e(61))}if(e.style!=null&&typeof e.style!="object")throw Error(_e(62))}}function tf(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var nf=null;function Bd(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var rf=null,ro=null,so=null;function Em(n){if(n=nl(n)){if(typeof rf!="function")throw Error(_e(280));var e=n.stateNode;e&&(e=hc(e),rf(n.stateNode,n.type,e))}}function pv(n){ro?so?so.push(n):so=[n]:ro=n}function mv(){if(ro){var n=ro,e=so;if(so=ro=null,Em(n),e)for(n=0;n<e.length;n++)Em(e[n])}}function gv(n,e){return n(e)}function vv(){}var Nc=!1;function xv(n,e,t){if(Nc)return n(e,t);Nc=!0;try{return gv(n,e,t)}finally{Nc=!1,(ro!==null||so!==null)&&(vv(),mv())}}function wa(n,e){var t=n.stateNode;if(t===null)return null;var i=hc(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(_e(231,e,typeof t));return t}var sf=!1;if(or)try{var Do={};Object.defineProperty(Do,"passive",{get:function(){sf=!0}}),window.addEventListener("test",Do,Do),window.removeEventListener("test",Do,Do)}catch{sf=!1}function By(n,e,t,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(t,u)}catch(c){this.onError(c)}}var ua=!1,Cu=null,bu=!1,of=null,Hy={onError:function(n){ua=!0,Cu=n}};function Gy(n,e,t,i,r,s,o,a,l){ua=!1,Cu=null,By.apply(Hy,arguments)}function Vy(n,e,t,i,r,s,o,a,l){if(Gy.apply(this,arguments),ua){if(ua){var u=Cu;ua=!1,Cu=null}else throw Error(_e(198));bu||(bu=!0,of=u)}}function Es(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function _v(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function Tm(n){if(Es(n)!==n)throw Error(_e(188))}function Wy(n){var e=n.alternate;if(!e){if(e=Es(n),e===null)throw Error(_e(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return Tm(r),n;if(s===i)return Tm(r),e;s=s.sibling}throw Error(_e(188))}if(t.return!==i.return)t=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===t){o=!0,t=r,i=s;break}if(a===i){o=!0,i=r,t=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===t){o=!0,t=s,i=r;break}if(a===i){o=!0,i=s,t=r;break}a=a.sibling}if(!o)throw Error(_e(189))}}if(t.alternate!==i)throw Error(_e(190))}if(t.tag!==3)throw Error(_e(188));return t.stateNode.current===t?n:e}function yv(n){return n=Wy(n),n!==null?Mv(n):null}function Mv(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=Mv(n);if(e!==null)return e;n=n.sibling}return null}var Sv=ti.unstable_scheduleCallback,Am=ti.unstable_cancelCallback,Xy=ti.unstable_shouldYield,Yy=ti.unstable_requestPaint,Bt=ti.unstable_now,qy=ti.unstable_getCurrentPriorityLevel,Hd=ti.unstable_ImmediatePriority,wv=ti.unstable_UserBlockingPriority,Pu=ti.unstable_NormalPriority,$y=ti.unstable_LowPriority,Ev=ti.unstable_IdlePriority,ac=null,Bi=null;function Ky(n){if(Bi&&typeof Bi.onCommitFiberRoot=="function")try{Bi.onCommitFiberRoot(ac,n,void 0,(n.current.flags&128)===128)}catch{}}var Ri=Math.clz32?Math.clz32:Qy,Zy=Math.log,Jy=Math.LN2;function Qy(n){return n>>>=0,n===0?32:31-(Zy(n)/Jy|0)|0}var fl=64,dl=4194304;function ta(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Lu(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,o=t&268435455;if(o!==0){var a=o&~r;a!==0?i=ta(a):(s&=o,s!==0&&(i=ta(s)))}else o=t&~r,o!==0?i=ta(o):s!==0&&(i=ta(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Ri(e),r=1<<t,i|=n[t],e&=~r;return i}function jy(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function eM(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var o=31-Ri(s),a=1<<o,l=r[o];l===-1?(!(a&t)||a&i)&&(r[o]=jy(a,e)):l<=e&&(n.expiredLanes|=a),s&=~a}}function af(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Tv(){var n=fl;return fl<<=1,!(fl&4194240)&&(fl=64),n}function Ic(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function el(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Ri(e),n[e]=t}function tM(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Ri(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function Gd(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Ri(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var yt=0;function Av(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var Rv,Vd,Cv,bv,Pv,lf=!1,pl=[],Ir=null,Dr=null,Ur=null,Ea=new Map,Ta=new Map,Tr=[],nM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Rm(n,e){switch(n){case"focusin":case"focusout":Ir=null;break;case"dragenter":case"dragleave":Dr=null;break;case"mouseover":case"mouseout":Ur=null;break;case"pointerover":case"pointerout":Ea.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ta.delete(e.pointerId)}}function Uo(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=nl(e),e!==null&&Vd(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function iM(n,e,t,i,r){switch(e){case"focusin":return Ir=Uo(Ir,n,e,t,i,r),!0;case"dragenter":return Dr=Uo(Dr,n,e,t,i,r),!0;case"mouseover":return Ur=Uo(Ur,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return Ea.set(s,Uo(Ea.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Ta.set(s,Uo(Ta.get(s)||null,n,e,t,i,r)),!0}return!1}function Lv(n){var e=ls(n.target);if(e!==null){var t=Es(e);if(t!==null){if(e=t.tag,e===13){if(e=_v(t),e!==null){n.blockedOn=e,Pv(n.priority,function(){Cv(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function au(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=uf(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);nf=i,t.target.dispatchEvent(i),nf=null}else return e=nl(t),e!==null&&Vd(e),n.blockedOn=t,!1;e.shift()}return!0}function Cm(n,e,t){au(n)&&t.delete(e)}function rM(){lf=!1,Ir!==null&&au(Ir)&&(Ir=null),Dr!==null&&au(Dr)&&(Dr=null),Ur!==null&&au(Ur)&&(Ur=null),Ea.forEach(Cm),Ta.forEach(Cm)}function Fo(n,e){n.blockedOn===e&&(n.blockedOn=null,lf||(lf=!0,ti.unstable_scheduleCallback(ti.unstable_NormalPriority,rM)))}function Aa(n){function e(r){return Fo(r,n)}if(0<pl.length){Fo(pl[0],n);for(var t=1;t<pl.length;t++){var i=pl[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Ir!==null&&Fo(Ir,n),Dr!==null&&Fo(Dr,n),Ur!==null&&Fo(Ur,n),Ea.forEach(e),Ta.forEach(e),t=0;t<Tr.length;t++)i=Tr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Tr.length&&(t=Tr[0],t.blockedOn===null);)Lv(t),t.blockedOn===null&&Tr.shift()}var oo=hr.ReactCurrentBatchConfig,Nu=!0;function sM(n,e,t,i){var r=yt,s=oo.transition;oo.transition=null;try{yt=1,Wd(n,e,t,i)}finally{yt=r,oo.transition=s}}function oM(n,e,t,i){var r=yt,s=oo.transition;oo.transition=null;try{yt=4,Wd(n,e,t,i)}finally{yt=r,oo.transition=s}}function Wd(n,e,t,i){if(Nu){var r=uf(n,e,t,i);if(r===null)Vc(n,e,i,Iu,t),Rm(n,i);else if(iM(r,n,e,t,i))i.stopPropagation();else if(Rm(n,i),e&4&&-1<nM.indexOf(n)){for(;r!==null;){var s=nl(r);if(s!==null&&Rv(s),s=uf(n,e,t,i),s===null&&Vc(n,e,i,Iu,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else Vc(n,e,i,null,t)}}var Iu=null;function uf(n,e,t,i){if(Iu=null,n=Bd(i),n=ls(n),n!==null)if(e=Es(n),e===null)n=null;else if(t=e.tag,t===13){if(n=_v(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return Iu=n,null}function Nv(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(qy()){case Hd:return 1;case wv:return 4;case Pu:case $y:return 16;case Ev:return 536870912;default:return 16}default:return 16}}var br=null,Xd=null,lu=null;function Iv(){if(lu)return lu;var n,e=Xd,t=e.length,i,r="value"in br?br.value:br.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var o=t-n;for(i=1;i<=o&&e[t-i]===r[s-i];i++);return lu=r.slice(n,1<i?1-i:void 0)}function uu(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function ml(){return!0}function bm(){return!1}function ii(n){function e(t,i,r,s,o){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in n)n.hasOwnProperty(a)&&(t=n[a],this[a]=t?t(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?ml:bm,this.isPropagationStopped=bm,this}return Ot(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=ml)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=ml)},persist:function(){},isPersistent:ml}),e}var Ao={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Yd=ii(Ao),tl=Ot({},Ao,{view:0,detail:0}),aM=ii(tl),Dc,Uc,Oo,lc=Ot({},tl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:qd,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Oo&&(Oo&&n.type==="mousemove"?(Dc=n.screenX-Oo.screenX,Uc=n.screenY-Oo.screenY):Uc=Dc=0,Oo=n),Dc)},movementY:function(n){return"movementY"in n?n.movementY:Uc}}),Pm=ii(lc),lM=Ot({},lc,{dataTransfer:0}),uM=ii(lM),cM=Ot({},tl,{relatedTarget:0}),Fc=ii(cM),hM=Ot({},Ao,{animationName:0,elapsedTime:0,pseudoElement:0}),fM=ii(hM),dM=Ot({},Ao,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),pM=ii(dM),mM=Ot({},Ao,{data:0}),Lm=ii(mM),gM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},vM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},xM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function _M(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=xM[n])?!!e[n]:!1}function qd(){return _M}var yM=Ot({},tl,{key:function(n){if(n.key){var e=gM[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=uu(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?vM[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:qd,charCode:function(n){return n.type==="keypress"?uu(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?uu(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),MM=ii(yM),SM=Ot({},lc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Nm=ii(SM),wM=Ot({},tl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:qd}),EM=ii(wM),TM=Ot({},Ao,{propertyName:0,elapsedTime:0,pseudoElement:0}),AM=ii(TM),RM=Ot({},lc,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),CM=ii(RM),bM=[9,13,27,32],$d=or&&"CompositionEvent"in window,ca=null;or&&"documentMode"in document&&(ca=document.documentMode);var PM=or&&"TextEvent"in window&&!ca,Dv=or&&(!$d||ca&&8<ca&&11>=ca),Im=" ",Dm=!1;function Uv(n,e){switch(n){case"keyup":return bM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Fv(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Xs=!1;function LM(n,e){switch(n){case"compositionend":return Fv(e);case"keypress":return e.which!==32?null:(Dm=!0,Im);case"textInput":return n=e.data,n===Im&&Dm?null:n;default:return null}}function NM(n,e){if(Xs)return n==="compositionend"||!$d&&Uv(n,e)?(n=Iv(),lu=Xd=br=null,Xs=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Dv&&e.locale!=="ko"?null:e.data;default:return null}}var IM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Um(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!IM[n.type]:e==="textarea"}function Ov(n,e,t,i){pv(i),e=Du(e,"onChange"),0<e.length&&(t=new Yd("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var ha=null,Ra=null;function DM(n){$v(n,0)}function uc(n){var e=$s(n);if(av(e))return n}function UM(n,e){if(n==="change")return e}var zv=!1;if(or){var Oc;if(or){var zc="oninput"in document;if(!zc){var Fm=document.createElement("div");Fm.setAttribute("oninput","return;"),zc=typeof Fm.oninput=="function"}Oc=zc}else Oc=!1;zv=Oc&&(!document.documentMode||9<document.documentMode)}function Om(){ha&&(ha.detachEvent("onpropertychange",kv),Ra=ha=null)}function kv(n){if(n.propertyName==="value"&&uc(Ra)){var e=[];Ov(e,Ra,n,Bd(n)),xv(DM,e)}}function FM(n,e,t){n==="focusin"?(Om(),ha=e,Ra=t,ha.attachEvent("onpropertychange",kv)):n==="focusout"&&Om()}function OM(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return uc(Ra)}function zM(n,e){if(n==="click")return uc(e)}function kM(n,e){if(n==="input"||n==="change")return uc(e)}function BM(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var bi=typeof Object.is=="function"?Object.is:BM;function Ca(n,e){if(bi(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!Wh.call(e,r)||!bi(n[r],e[r]))return!1}return!0}function zm(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function km(n,e){var t=zm(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=zm(t)}}function Bv(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?Bv(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function Hv(){for(var n=window,e=Ru();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Ru(n.document)}return e}function Kd(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function HM(n){var e=Hv(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&Bv(t.ownerDocument.documentElement,t)){if(i!==null&&Kd(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=km(t,s);var o=km(t,i);r&&o&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==o.node||n.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var GM=or&&"documentMode"in document&&11>=document.documentMode,Ys=null,cf=null,fa=null,hf=!1;function Bm(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;hf||Ys==null||Ys!==Ru(i)||(i=Ys,"selectionStart"in i&&Kd(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),fa&&Ca(fa,i)||(fa=i,i=Du(cf,"onSelect"),0<i.length&&(e=new Yd("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=Ys)))}function gl(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var qs={animationend:gl("Animation","AnimationEnd"),animationiteration:gl("Animation","AnimationIteration"),animationstart:gl("Animation","AnimationStart"),transitionend:gl("Transition","TransitionEnd")},kc={},Gv={};or&&(Gv=document.createElement("div").style,"AnimationEvent"in window||(delete qs.animationend.animation,delete qs.animationiteration.animation,delete qs.animationstart.animation),"TransitionEvent"in window||delete qs.transitionend.transition);function cc(n){if(kc[n])return kc[n];if(!qs[n])return n;var e=qs[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in Gv)return kc[n]=e[t];return n}var Vv=cc("animationend"),Wv=cc("animationiteration"),Xv=cc("animationstart"),Yv=cc("transitionend"),qv=new Map,Hm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function qr(n,e){qv.set(n,e),ws(e,[n])}for(var Bc=0;Bc<Hm.length;Bc++){var Hc=Hm[Bc],VM=Hc.toLowerCase(),WM=Hc[0].toUpperCase()+Hc.slice(1);qr(VM,"on"+WM)}qr(Vv,"onAnimationEnd");qr(Wv,"onAnimationIteration");qr(Xv,"onAnimationStart");qr("dblclick","onDoubleClick");qr("focusin","onFocus");qr("focusout","onBlur");qr(Yv,"onTransitionEnd");co("onMouseEnter",["mouseout","mouseover"]);co("onMouseLeave",["mouseout","mouseover"]);co("onPointerEnter",["pointerout","pointerover"]);co("onPointerLeave",["pointerout","pointerover"]);ws("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ws("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ws("onBeforeInput",["compositionend","keypress","textInput","paste"]);ws("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ws("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ws("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var na="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),XM=new Set("cancel close invalid load scroll toggle".split(" ").concat(na));function Gm(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,Vy(i,e,void 0,n),n.currentTarget=null}function $v(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;Gm(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;Gm(r,a,u),s=l}}}if(bu)throw n=of,bu=!1,of=null,n}function Tt(n,e){var t=e[gf];t===void 0&&(t=e[gf]=new Set);var i=n+"__bubble";t.has(i)||(Kv(e,n,2,!1),t.add(i))}function Gc(n,e,t){var i=0;e&&(i|=4),Kv(t,n,i,e)}var vl="_reactListening"+Math.random().toString(36).slice(2);function ba(n){if(!n[vl]){n[vl]=!0,nv.forEach(function(t){t!=="selectionchange"&&(XM.has(t)||Gc(t,!1,n),Gc(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[vl]||(e[vl]=!0,Gc("selectionchange",!1,e))}}function Kv(n,e,t,i){switch(Nv(e)){case 1:var r=sM;break;case 4:r=oM;break;default:r=Wd}t=r.bind(null,e,t,n),r=void 0,!sf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function Vc(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=ls(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}xv(function(){var u=s,c=Bd(t),d=[];e:{var h=qv.get(n);if(h!==void 0){var p=Yd,v=n;switch(n){case"keypress":if(uu(t)===0)break e;case"keydown":case"keyup":p=MM;break;case"focusin":v="focus",p=Fc;break;case"focusout":v="blur",p=Fc;break;case"beforeblur":case"afterblur":p=Fc;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Pm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=uM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=EM;break;case Vv:case Wv:case Xv:p=fM;break;case Yv:p=AM;break;case"scroll":p=aM;break;case"wheel":p=CM;break;case"copy":case"cut":case"paste":p=pM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Nm}var y=(e&4)!==0,g=!y&&n==="scroll",f=y?h!==null?h+"Capture":null:h;y=[];for(var m=u,x;m!==null;){x=m;var M=x.stateNode;if(x.tag===5&&M!==null&&(x=M,f!==null&&(M=wa(m,f),M!=null&&y.push(Pa(m,M,x)))),g)break;m=m.return}0<y.length&&(h=new p(h,v,null,t,c),d.push({event:h,listeners:y}))}}if(!(e&7)){e:{if(h=n==="mouseover"||n==="pointerover",p=n==="mouseout"||n==="pointerout",h&&t!==nf&&(v=t.relatedTarget||t.fromElement)&&(ls(v)||v[ar]))break e;if((p||h)&&(h=c.window===c?c:(h=c.ownerDocument)?h.defaultView||h.parentWindow:window,p?(v=t.relatedTarget||t.toElement,p=u,v=v?ls(v):null,v!==null&&(g=Es(v),v!==g||v.tag!==5&&v.tag!==6)&&(v=null)):(p=null,v=u),p!==v)){if(y=Pm,M="onMouseLeave",f="onMouseEnter",m="mouse",(n==="pointerout"||n==="pointerover")&&(y=Nm,M="onPointerLeave",f="onPointerEnter",m="pointer"),g=p==null?h:$s(p),x=v==null?h:$s(v),h=new y(M,m+"leave",p,t,c),h.target=g,h.relatedTarget=x,M=null,ls(c)===u&&(y=new y(f,m+"enter",v,t,c),y.target=x,y.relatedTarget=g,M=y),g=M,p&&v)t:{for(y=p,f=v,m=0,x=y;x;x=Cs(x))m++;for(x=0,M=f;M;M=Cs(M))x++;for(;0<m-x;)y=Cs(y),m--;for(;0<x-m;)f=Cs(f),x--;for(;m--;){if(y===f||f!==null&&y===f.alternate)break t;y=Cs(y),f=Cs(f)}y=null}else y=null;p!==null&&Vm(d,h,p,y,!1),v!==null&&g!==null&&Vm(d,g,v,y,!0)}}e:{if(h=u?$s(u):window,p=h.nodeName&&h.nodeName.toLowerCase(),p==="select"||p==="input"&&h.type==="file")var E=UM;else if(Um(h))if(zv)E=kM;else{E=OM;var w=FM}else(p=h.nodeName)&&p.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(E=zM);if(E&&(E=E(n,u))){Ov(d,E,t,c);break e}w&&w(n,h,u),n==="focusout"&&(w=h._wrapperState)&&w.controlled&&h.type==="number"&&Jh(h,"number",h.value)}switch(w=u?$s(u):window,n){case"focusin":(Um(w)||w.contentEditable==="true")&&(Ys=w,cf=u,fa=null);break;case"focusout":fa=cf=Ys=null;break;case"mousedown":hf=!0;break;case"contextmenu":case"mouseup":case"dragend":hf=!1,Bm(d,t,c);break;case"selectionchange":if(GM)break;case"keydown":case"keyup":Bm(d,t,c)}var _;if($d)e:{switch(n){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else Xs?Uv(n,t)&&(S="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(S="onCompositionStart");S&&(Dv&&t.locale!=="ko"&&(Xs||S!=="onCompositionStart"?S==="onCompositionEnd"&&Xs&&(_=Iv()):(br=c,Xd="value"in br?br.value:br.textContent,Xs=!0)),w=Du(u,S),0<w.length&&(S=new Lm(S,n,null,t,c),d.push({event:S,listeners:w}),_?S.data=_:(_=Fv(t),_!==null&&(S.data=_)))),(_=PM?LM(n,t):NM(n,t))&&(u=Du(u,"onBeforeInput"),0<u.length&&(c=new Lm("onBeforeInput","beforeinput",null,t,c),d.push({event:c,listeners:u}),c.data=_))}$v(d,e)})}function Pa(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Du(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=wa(n,t),s!=null&&i.unshift(Pa(n,s,r)),s=wa(n,e),s!=null&&i.push(Pa(n,s,r))),n=n.return}return i}function Cs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Vm(n,e,t,i,r){for(var s=e._reactName,o=[];t!==null&&t!==i;){var a=t,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=wa(t,s),l!=null&&o.unshift(Pa(t,l,a))):r||(l=wa(t,s),l!=null&&o.push(Pa(t,l,a)))),t=t.return}o.length!==0&&n.push({event:e,listeners:o})}var YM=/\r\n?/g,qM=/\u0000|\uFFFD/g;function Wm(n){return(typeof n=="string"?n:""+n).replace(YM,`
`).replace(qM,"")}function xl(n,e,t){if(e=Wm(e),Wm(n)!==e&&t)throw Error(_e(425))}function Uu(){}var ff=null,df=null;function pf(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var mf=typeof setTimeout=="function"?setTimeout:void 0,$M=typeof clearTimeout=="function"?clearTimeout:void 0,Xm=typeof Promise=="function"?Promise:void 0,KM=typeof queueMicrotask=="function"?queueMicrotask:typeof Xm<"u"?function(n){return Xm.resolve(null).then(n).catch(ZM)}:mf;function ZM(n){setTimeout(function(){throw n})}function Wc(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),Aa(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);Aa(e)}function Fr(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function Ym(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Ro=Math.random().toString(36).slice(2),zi="__reactFiber$"+Ro,La="__reactProps$"+Ro,ar="__reactContainer$"+Ro,gf="__reactEvents$"+Ro,JM="__reactListeners$"+Ro,QM="__reactHandles$"+Ro;function ls(n){var e=n[zi];if(e)return e;for(var t=n.parentNode;t;){if(e=t[ar]||t[zi]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=Ym(n);n!==null;){if(t=n[zi])return t;n=Ym(n)}return e}n=t,t=n.parentNode}return null}function nl(n){return n=n[zi]||n[ar],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function $s(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(_e(33))}function hc(n){return n[La]||null}var vf=[],Ks=-1;function $r(n){return{current:n}}function At(n){0>Ks||(n.current=vf[Ks],vf[Ks]=null,Ks--)}function Et(n,e){Ks++,vf[Ks]=n.current,n.current=e}var Vr={},wn=$r(Vr),Hn=$r(!1),ps=Vr;function ho(n,e){var t=n.type.contextTypes;if(!t)return Vr;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function Gn(n){return n=n.childContextTypes,n!=null}function Fu(){At(Hn),At(wn)}function qm(n,e,t){if(wn.current!==Vr)throw Error(_e(168));Et(wn,e),Et(Hn,t)}function Zv(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(_e(108,Fy(n)||"Unknown",r));return Ot({},t,i)}function Ou(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Vr,ps=wn.current,Et(wn,n),Et(Hn,Hn.current),!0}function $m(n,e,t){var i=n.stateNode;if(!i)throw Error(_e(169));t?(n=Zv(n,e,ps),i.__reactInternalMemoizedMergedChildContext=n,At(Hn),At(wn),Et(wn,n)):At(Hn),Et(Hn,t)}var ji=null,fc=!1,Xc=!1;function Jv(n){ji===null?ji=[n]:ji.push(n)}function jM(n){fc=!0,Jv(n)}function Kr(){if(!Xc&&ji!==null){Xc=!0;var n=0,e=yt;try{var t=ji;for(yt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}ji=null,fc=!1}catch(r){throw ji!==null&&(ji=ji.slice(n+1)),Sv(Hd,Kr),r}finally{yt=e,Xc=!1}}return null}var Zs=[],Js=0,zu=null,ku=0,ai=[],li=0,ms=null,er=1,tr="";function rs(n,e){Zs[Js++]=ku,Zs[Js++]=zu,zu=n,ku=e}function Qv(n,e,t){ai[li++]=er,ai[li++]=tr,ai[li++]=ms,ms=n;var i=er;n=tr;var r=32-Ri(i)-1;i&=~(1<<r),t+=1;var s=32-Ri(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,er=1<<32-Ri(e)+r|t<<r|i,tr=s+n}else er=1<<s|t<<r|i,tr=n}function Zd(n){n.return!==null&&(rs(n,1),Qv(n,1,0))}function Jd(n){for(;n===zu;)zu=Zs[--Js],Zs[Js]=null,ku=Zs[--Js],Zs[Js]=null;for(;n===ms;)ms=ai[--li],ai[li]=null,tr=ai[--li],ai[li]=null,er=ai[--li],ai[li]=null}var ei=null,jn=null,bt=!1,wi=null;function jv(n,e){var t=ui(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function Km(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,ei=n,jn=Fr(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,ei=n,jn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=ms!==null?{id:er,overflow:tr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=ui(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,ei=n,jn=null,!0):!1;default:return!1}}function xf(n){return(n.mode&1)!==0&&(n.flags&128)===0}function _f(n){if(bt){var e=jn;if(e){var t=e;if(!Km(n,e)){if(xf(n))throw Error(_e(418));e=Fr(t.nextSibling);var i=ei;e&&Km(n,e)?jv(i,t):(n.flags=n.flags&-4097|2,bt=!1,ei=n)}}else{if(xf(n))throw Error(_e(418));n.flags=n.flags&-4097|2,bt=!1,ei=n}}}function Zm(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;ei=n}function _l(n){if(n!==ei)return!1;if(!bt)return Zm(n),bt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!pf(n.type,n.memoizedProps)),e&&(e=jn)){if(xf(n))throw ex(),Error(_e(418));for(;e;)jv(n,e),e=Fr(e.nextSibling)}if(Zm(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(_e(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){jn=Fr(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}jn=null}}else jn=ei?Fr(n.stateNode.nextSibling):null;return!0}function ex(){for(var n=jn;n;)n=Fr(n.nextSibling)}function fo(){jn=ei=null,bt=!1}function Qd(n){wi===null?wi=[n]:wi.push(n)}var eS=hr.ReactCurrentBatchConfig;function zo(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(_e(309));var i=t.stateNode}if(!i)throw Error(_e(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof n!="string")throw Error(_e(284));if(!t._owner)throw Error(_e(290,n))}return n}function yl(n,e){throw n=Object.prototype.toString.call(e),Error(_e(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function Jm(n){var e=n._init;return e(n._payload)}function tx(n){function e(f,m){if(n){var x=f.deletions;x===null?(f.deletions=[m],f.flags|=16):x.push(m)}}function t(f,m){if(!n)return null;for(;m!==null;)e(f,m),m=m.sibling;return null}function i(f,m){for(f=new Map;m!==null;)m.key!==null?f.set(m.key,m):f.set(m.index,m),m=m.sibling;return f}function r(f,m){return f=Br(f,m),f.index=0,f.sibling=null,f}function s(f,m,x){return f.index=x,n?(x=f.alternate,x!==null?(x=x.index,x<m?(f.flags|=2,m):x):(f.flags|=2,m)):(f.flags|=1048576,m)}function o(f){return n&&f.alternate===null&&(f.flags|=2),f}function a(f,m,x,M){return m===null||m.tag!==6?(m=Qc(x,f.mode,M),m.return=f,m):(m=r(m,x),m.return=f,m)}function l(f,m,x,M){var E=x.type;return E===Ws?c(f,m,x.props.children,M,x.key):m!==null&&(m.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Mr&&Jm(E)===m.type)?(M=r(m,x.props),M.ref=zo(f,m,x),M.return=f,M):(M=gu(x.type,x.key,x.props,null,f.mode,M),M.ref=zo(f,m,x),M.return=f,M)}function u(f,m,x,M){return m===null||m.tag!==4||m.stateNode.containerInfo!==x.containerInfo||m.stateNode.implementation!==x.implementation?(m=jc(x,f.mode,M),m.return=f,m):(m=r(m,x.children||[]),m.return=f,m)}function c(f,m,x,M,E){return m===null||m.tag!==7?(m=fs(x,f.mode,M,E),m.return=f,m):(m=r(m,x),m.return=f,m)}function d(f,m,x){if(typeof m=="string"&&m!==""||typeof m=="number")return m=Qc(""+m,f.mode,x),m.return=f,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case ul:return x=gu(m.type,m.key,m.props,null,f.mode,x),x.ref=zo(f,null,m),x.return=f,x;case Vs:return m=jc(m,f.mode,x),m.return=f,m;case Mr:var M=m._init;return d(f,M(m._payload),x)}if(ea(m)||Io(m))return m=fs(m,f.mode,x,null),m.return=f,m;yl(f,m)}return null}function h(f,m,x,M){var E=m!==null?m.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return E!==null?null:a(f,m,""+x,M);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case ul:return x.key===E?l(f,m,x,M):null;case Vs:return x.key===E?u(f,m,x,M):null;case Mr:return E=x._init,h(f,m,E(x._payload),M)}if(ea(x)||Io(x))return E!==null?null:c(f,m,x,M,null);yl(f,x)}return null}function p(f,m,x,M,E){if(typeof M=="string"&&M!==""||typeof M=="number")return f=f.get(x)||null,a(m,f,""+M,E);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case ul:return f=f.get(M.key===null?x:M.key)||null,l(m,f,M,E);case Vs:return f=f.get(M.key===null?x:M.key)||null,u(m,f,M,E);case Mr:var w=M._init;return p(f,m,x,w(M._payload),E)}if(ea(M)||Io(M))return f=f.get(x)||null,c(m,f,M,E,null);yl(m,M)}return null}function v(f,m,x,M){for(var E=null,w=null,_=m,S=m=0,I=null;_!==null&&S<x.length;S++){_.index>S?(I=_,_=null):I=_.sibling;var R=h(f,_,x[S],M);if(R===null){_===null&&(_=I);break}n&&_&&R.alternate===null&&e(f,_),m=s(R,m,S),w===null?E=R:w.sibling=R,w=R,_=I}if(S===x.length)return t(f,_),bt&&rs(f,S),E;if(_===null){for(;S<x.length;S++)_=d(f,x[S],M),_!==null&&(m=s(_,m,S),w===null?E=_:w.sibling=_,w=_);return bt&&rs(f,S),E}for(_=i(f,_);S<x.length;S++)I=p(_,f,S,x[S],M),I!==null&&(n&&I.alternate!==null&&_.delete(I.key===null?S:I.key),m=s(I,m,S),w===null?E=I:w.sibling=I,w=I);return n&&_.forEach(function(b){return e(f,b)}),bt&&rs(f,S),E}function y(f,m,x,M){var E=Io(x);if(typeof E!="function")throw Error(_e(150));if(x=E.call(x),x==null)throw Error(_e(151));for(var w=E=null,_=m,S=m=0,I=null,R=x.next();_!==null&&!R.done;S++,R=x.next()){_.index>S?(I=_,_=null):I=_.sibling;var b=h(f,_,R.value,M);if(b===null){_===null&&(_=I);break}n&&_&&b.alternate===null&&e(f,_),m=s(b,m,S),w===null?E=b:w.sibling=b,w=b,_=I}if(R.done)return t(f,_),bt&&rs(f,S),E;if(_===null){for(;!R.done;S++,R=x.next())R=d(f,R.value,M),R!==null&&(m=s(R,m,S),w===null?E=R:w.sibling=R,w=R);return bt&&rs(f,S),E}for(_=i(f,_);!R.done;S++,R=x.next())R=p(_,f,S,R.value,M),R!==null&&(n&&R.alternate!==null&&_.delete(R.key===null?S:R.key),m=s(R,m,S),w===null?E=R:w.sibling=R,w=R);return n&&_.forEach(function(N){return e(f,N)}),bt&&rs(f,S),E}function g(f,m,x,M){if(typeof x=="object"&&x!==null&&x.type===Ws&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case ul:e:{for(var E=x.key,w=m;w!==null;){if(w.key===E){if(E=x.type,E===Ws){if(w.tag===7){t(f,w.sibling),m=r(w,x.props.children),m.return=f,f=m;break e}}else if(w.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Mr&&Jm(E)===w.type){t(f,w.sibling),m=r(w,x.props),m.ref=zo(f,w,x),m.return=f,f=m;break e}t(f,w);break}else e(f,w);w=w.sibling}x.type===Ws?(m=fs(x.props.children,f.mode,M,x.key),m.return=f,f=m):(M=gu(x.type,x.key,x.props,null,f.mode,M),M.ref=zo(f,m,x),M.return=f,f=M)}return o(f);case Vs:e:{for(w=x.key;m!==null;){if(m.key===w)if(m.tag===4&&m.stateNode.containerInfo===x.containerInfo&&m.stateNode.implementation===x.implementation){t(f,m.sibling),m=r(m,x.children||[]),m.return=f,f=m;break e}else{t(f,m);break}else e(f,m);m=m.sibling}m=jc(x,f.mode,M),m.return=f,f=m}return o(f);case Mr:return w=x._init,g(f,m,w(x._payload),M)}if(ea(x))return v(f,m,x,M);if(Io(x))return y(f,m,x,M);yl(f,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,m!==null&&m.tag===6?(t(f,m.sibling),m=r(m,x),m.return=f,f=m):(t(f,m),m=Qc(x,f.mode,M),m.return=f,f=m),o(f)):t(f,m)}return g}var po=tx(!0),nx=tx(!1),Bu=$r(null),Hu=null,Qs=null,jd=null;function ep(){jd=Qs=Hu=null}function tp(n){var e=Bu.current;At(Bu),n._currentValue=e}function yf(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function ao(n,e){Hu=n,jd=Qs=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(kn=!0),n.firstContext=null)}function fi(n){var e=n._currentValue;if(jd!==n)if(n={context:n,memoizedValue:e,next:null},Qs===null){if(Hu===null)throw Error(_e(308));Qs=n,Hu.dependencies={lanes:0,firstContext:n}}else Qs=Qs.next=n;return e}var us=null;function np(n){us===null?us=[n]:us.push(n)}function ix(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,np(e)):(t.next=r.next,r.next=t),e.interleaved=t,lr(n,i)}function lr(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Sr=!1;function ip(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function rx(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function ir(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Or(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,pt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,lr(n,t)}return r=i.interleaved,r===null?(e.next=e,np(i)):(e.next=r.next,r.next=e),i.interleaved=e,lr(n,t)}function cu(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Gd(n,t)}}function Qm(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var o={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=o:s=s.next=o,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function Gu(n,e,t,i){var r=n.updateQueue;Sr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var c=n.alternate;c!==null&&(c=c.updateQueue,a=c.lastBaseUpdate,a!==o&&(a===null?c.firstBaseUpdate=u:a.next=u,c.lastBaseUpdate=l))}if(s!==null){var d=r.baseState;o=0,c=u=l=null,a=s;do{var h=a.lane,p=a.eventTime;if((i&h)===h){c!==null&&(c=c.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var v=n,y=a;switch(h=e,p=t,y.tag){case 1:if(v=y.payload,typeof v=="function"){d=v.call(p,d,h);break e}d=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=y.payload,h=typeof v=="function"?v.call(p,d,h):v,h==null)break e;d=Ot({},d,h);break e;case 2:Sr=!0}}a.callback!==null&&a.lane!==0&&(n.flags|=64,h=r.effects,h===null?r.effects=[a]:h.push(a))}else p={eventTime:p,lane:h,tag:a.tag,payload:a.payload,callback:a.callback,next:null},c===null?(u=c=p,l=d):c=c.next=p,o|=h;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;h=a,a=h.next,h.next=null,r.lastBaseUpdate=h,r.shared.pending=null}}while(!0);if(c===null&&(l=d),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);vs|=o,n.lanes=o,n.memoizedState=d}}function jm(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(_e(191,r));r.call(i)}}}var il={},Hi=$r(il),Na=$r(il),Ia=$r(il);function cs(n){if(n===il)throw Error(_e(174));return n}function rp(n,e){switch(Et(Ia,e),Et(Na,n),Et(Hi,il),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:jh(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=jh(e,n)}At(Hi),Et(Hi,e)}function mo(){At(Hi),At(Na),At(Ia)}function sx(n){cs(Ia.current);var e=cs(Hi.current),t=jh(e,n.type);e!==t&&(Et(Na,n),Et(Hi,t))}function sp(n){Na.current===n&&(At(Hi),At(Na))}var Nt=$r(0);function Vu(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Yc=[];function op(){for(var n=0;n<Yc.length;n++)Yc[n]._workInProgressVersionPrimary=null;Yc.length=0}var hu=hr.ReactCurrentDispatcher,qc=hr.ReactCurrentBatchConfig,gs=0,Ut=null,$t=null,nn=null,Wu=!1,da=!1,Da=0,tS=0;function vn(){throw Error(_e(321))}function ap(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!bi(n[t],e[t]))return!1;return!0}function lp(n,e,t,i,r,s){if(gs=s,Ut=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,hu.current=n===null||n.memoizedState===null?sS:oS,n=t(i,r),da){s=0;do{if(da=!1,Da=0,25<=s)throw Error(_e(301));s+=1,nn=$t=null,e.updateQueue=null,hu.current=aS,n=t(i,r)}while(da)}if(hu.current=Xu,e=$t!==null&&$t.next!==null,gs=0,nn=$t=Ut=null,Wu=!1,e)throw Error(_e(300));return n}function up(){var n=Da!==0;return Da=0,n}function Fi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return nn===null?Ut.memoizedState=nn=n:nn=nn.next=n,nn}function di(){if($t===null){var n=Ut.alternate;n=n!==null?n.memoizedState:null}else n=$t.next;var e=nn===null?Ut.memoizedState:nn.next;if(e!==null)nn=e,$t=n;else{if(n===null)throw Error(_e(310));$t=n,n={memoizedState:$t.memoizedState,baseState:$t.baseState,baseQueue:$t.baseQueue,queue:$t.queue,next:null},nn===null?Ut.memoizedState=nn=n:nn=nn.next=n}return nn}function Ua(n,e){return typeof e=="function"?e(n):e}function $c(n){var e=di(),t=e.queue;if(t===null)throw Error(_e(311));t.lastRenderedReducer=n;var i=$t,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var c=u.lane;if((gs&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:n(i,u.action);else{var d={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=d,o=i):l=l.next=d,Ut.lanes|=c,vs|=c}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,bi(i,e.memoizedState)||(kn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Ut.lanes|=s,vs|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function Kc(n){var e=di(),t=e.queue;if(t===null)throw Error(_e(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var o=r=r.next;do s=n(s,o.action),o=o.next;while(o!==r);bi(s,e.memoizedState)||(kn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function ox(){}function ax(n,e){var t=Ut,i=di(),r=e(),s=!bi(i.memoizedState,r);if(s&&(i.memoizedState=r,kn=!0),i=i.queue,cp(cx.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||nn!==null&&nn.memoizedState.tag&1){if(t.flags|=2048,Fa(9,ux.bind(null,t,i,r,e),void 0,null),sn===null)throw Error(_e(349));gs&30||lx(t,e,r)}return r}function lx(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Ut.updateQueue,e===null?(e={lastEffect:null,stores:null},Ut.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function ux(n,e,t,i){e.value=t,e.getSnapshot=i,hx(e)&&fx(n)}function cx(n,e,t){return t(function(){hx(e)&&fx(n)})}function hx(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!bi(n,t)}catch{return!0}}function fx(n){var e=lr(n,1);e!==null&&Ci(e,n,1,-1)}function e0(n){var e=Fi();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ua,lastRenderedState:n},e.queue=n,n=n.dispatch=rS.bind(null,Ut,n),[e.memoizedState,n]}function Fa(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Ut.updateQueue,e===null?(e={lastEffect:null,stores:null},Ut.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function dx(){return di().memoizedState}function fu(n,e,t,i){var r=Fi();Ut.flags|=n,r.memoizedState=Fa(1|e,t,void 0,i===void 0?null:i)}function dc(n,e,t,i){var r=di();i=i===void 0?null:i;var s=void 0;if($t!==null){var o=$t.memoizedState;if(s=o.destroy,i!==null&&ap(i,o.deps)){r.memoizedState=Fa(e,t,s,i);return}}Ut.flags|=n,r.memoizedState=Fa(1|e,t,s,i)}function t0(n,e){return fu(8390656,8,n,e)}function cp(n,e){return dc(2048,8,n,e)}function px(n,e){return dc(4,2,n,e)}function mx(n,e){return dc(4,4,n,e)}function gx(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function vx(n,e,t){return t=t!=null?t.concat([n]):null,dc(4,4,gx.bind(null,e,n),t)}function hp(){}function xx(n,e){var t=di();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&ap(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function _x(n,e){var t=di();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&ap(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function yx(n,e,t){return gs&21?(bi(t,e)||(t=Tv(),Ut.lanes|=t,vs|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,kn=!0),n.memoizedState=t)}function nS(n,e){var t=yt;yt=t!==0&&4>t?t:4,n(!0);var i=qc.transition;qc.transition={};try{n(!1),e()}finally{yt=t,qc.transition=i}}function Mx(){return di().memoizedState}function iS(n,e,t){var i=kr(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},Sx(n))wx(e,t);else if(t=ix(n,e,t,i),t!==null){var r=Ln();Ci(t,n,i,r),Ex(t,e,i)}}function rS(n,e,t){var i=kr(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(Sx(n))wx(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,t);if(r.hasEagerState=!0,r.eagerState=a,bi(a,o)){var l=e.interleaved;l===null?(r.next=r,np(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=ix(n,e,r,i),t!==null&&(r=Ln(),Ci(t,n,i,r),Ex(t,e,i))}}function Sx(n){var e=n.alternate;return n===Ut||e!==null&&e===Ut}function wx(n,e){da=Wu=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function Ex(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Gd(n,t)}}var Xu={readContext:fi,useCallback:vn,useContext:vn,useEffect:vn,useImperativeHandle:vn,useInsertionEffect:vn,useLayoutEffect:vn,useMemo:vn,useReducer:vn,useRef:vn,useState:vn,useDebugValue:vn,useDeferredValue:vn,useTransition:vn,useMutableSource:vn,useSyncExternalStore:vn,useId:vn,unstable_isNewReconciler:!1},sS={readContext:fi,useCallback:function(n,e){return Fi().memoizedState=[n,e===void 0?null:e],n},useContext:fi,useEffect:t0,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,fu(4194308,4,gx.bind(null,e,n),t)},useLayoutEffect:function(n,e){return fu(4194308,4,n,e)},useInsertionEffect:function(n,e){return fu(4,2,n,e)},useMemo:function(n,e){var t=Fi();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Fi();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=iS.bind(null,Ut,n),[i.memoizedState,n]},useRef:function(n){var e=Fi();return n={current:n},e.memoizedState=n},useState:e0,useDebugValue:hp,useDeferredValue:function(n){return Fi().memoizedState=n},useTransition:function(){var n=e0(!1),e=n[0];return n=nS.bind(null,n[1]),Fi().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Ut,r=Fi();if(bt){if(t===void 0)throw Error(_e(407));t=t()}else{if(t=e(),sn===null)throw Error(_e(349));gs&30||lx(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,t0(cx.bind(null,i,s,n),[n]),i.flags|=2048,Fa(9,ux.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=Fi(),e=sn.identifierPrefix;if(bt){var t=tr,i=er;t=(i&~(1<<32-Ri(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Da++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=tS++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},oS={readContext:fi,useCallback:xx,useContext:fi,useEffect:cp,useImperativeHandle:vx,useInsertionEffect:px,useLayoutEffect:mx,useMemo:_x,useReducer:$c,useRef:dx,useState:function(){return $c(Ua)},useDebugValue:hp,useDeferredValue:function(n){var e=di();return yx(e,$t.memoizedState,n)},useTransition:function(){var n=$c(Ua)[0],e=di().memoizedState;return[n,e]},useMutableSource:ox,useSyncExternalStore:ax,useId:Mx,unstable_isNewReconciler:!1},aS={readContext:fi,useCallback:xx,useContext:fi,useEffect:cp,useImperativeHandle:vx,useInsertionEffect:px,useLayoutEffect:mx,useMemo:_x,useReducer:Kc,useRef:dx,useState:function(){return Kc(Ua)},useDebugValue:hp,useDeferredValue:function(n){var e=di();return $t===null?e.memoizedState=n:yx(e,$t.memoizedState,n)},useTransition:function(){var n=Kc(Ua)[0],e=di().memoizedState;return[n,e]},useMutableSource:ox,useSyncExternalStore:ax,useId:Mx,unstable_isNewReconciler:!1};function Mi(n,e){if(n&&n.defaultProps){e=Ot({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function Mf(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Ot({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var pc={isMounted:function(n){return(n=n._reactInternals)?Es(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Ln(),r=kr(n),s=ir(i,r);s.payload=e,t!=null&&(s.callback=t),e=Or(n,s,r),e!==null&&(Ci(e,n,r,i),cu(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Ln(),r=kr(n),s=ir(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=Or(n,s,r),e!==null&&(Ci(e,n,r,i),cu(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Ln(),i=kr(n),r=ir(t,i);r.tag=2,e!=null&&(r.callback=e),e=Or(n,r,i),e!==null&&(Ci(e,n,i,t),cu(e,n,i))}};function n0(n,e,t,i,r,s,o){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Ca(t,i)||!Ca(r,s):!0}function Tx(n,e,t){var i=!1,r=Vr,s=e.contextType;return typeof s=="object"&&s!==null?s=fi(s):(r=Gn(e)?ps:wn.current,i=e.contextTypes,s=(i=i!=null)?ho(n,r):Vr),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=pc,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function i0(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&pc.enqueueReplaceState(e,e.state,null)}function Sf(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},ip(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=fi(s):(s=Gn(e)?ps:wn.current,r.context=ho(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Mf(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&pc.enqueueReplaceState(r,r.state,null),Gu(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function go(n,e){try{var t="",i=e;do t+=Uy(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function Zc(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function wf(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var lS=typeof WeakMap=="function"?WeakMap:Map;function Ax(n,e,t){t=ir(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){qu||(qu=!0,If=i),wf(n,e)},t}function Rx(n,e,t){t=ir(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){wf(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){wf(n,e),typeof i!="function"&&(zr===null?zr=new Set([this]):zr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),t}function r0(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new lS;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=SS.bind(null,n,e,t),e.then(n,n))}function s0(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function o0(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=ir(-1,1),e.tag=2,Or(t,e,1))),t.lanes|=1),n)}var uS=hr.ReactCurrentOwner,kn=!1;function Cn(n,e,t,i){e.child=n===null?nx(e,null,t,i):po(e,n.child,t,i)}function a0(n,e,t,i,r){t=t.render;var s=e.ref;return ao(e,r),i=lp(n,e,t,i,s,r),t=up(),n!==null&&!kn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,ur(n,e,r)):(bt&&t&&Zd(e),e.flags|=1,Cn(n,e,i,r),e.child)}function l0(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!_p(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,Cx(n,e,s,i,r)):(n=gu(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var o=s.memoizedProps;if(t=t.compare,t=t!==null?t:Ca,t(o,i)&&n.ref===e.ref)return ur(n,e,r)}return e.flags|=1,n=Br(s,i),n.ref=e.ref,n.return=e,e.child=n}function Cx(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(Ca(s,i)&&n.ref===e.ref)if(kn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(kn=!0);else return e.lanes=n.lanes,ur(n,e,r)}return Ef(n,e,t,i,r)}function bx(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Et(eo,$n),$n|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Et(eo,$n),$n|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Et(eo,$n),$n|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Et(eo,$n),$n|=i;return Cn(n,e,r,t),e.child}function Px(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function Ef(n,e,t,i,r){var s=Gn(t)?ps:wn.current;return s=ho(e,s),ao(e,r),t=lp(n,e,t,i,s,r),i=up(),n!==null&&!kn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,ur(n,e,r)):(bt&&i&&Zd(e),e.flags|=1,Cn(n,e,t,r),e.child)}function u0(n,e,t,i,r){if(Gn(t)){var s=!0;Ou(e)}else s=!1;if(ao(e,r),e.stateNode===null)du(n,e),Tx(e,t,i),Sf(e,t,i,r),i=!0;else if(n===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=t.contextType;typeof u=="object"&&u!==null?u=fi(u):(u=Gn(t)?ps:wn.current,u=ho(e,u));var c=t.getDerivedStateFromProps,d=typeof c=="function"||typeof o.getSnapshotBeforeUpdate=="function";d||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&i0(e,o,i,u),Sr=!1;var h=e.memoizedState;o.state=h,Gu(e,i,o,r),l=e.memoizedState,a!==i||h!==l||Hn.current||Sr?(typeof c=="function"&&(Mf(e,t,c,i),l=e.memoizedState),(a=Sr||n0(e,t,a,i,h,l,u))?(d||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,rx(n,e),a=e.memoizedProps,u=e.type===e.elementType?a:Mi(e.type,a),o.props=u,d=e.pendingProps,h=o.context,l=t.contextType,typeof l=="object"&&l!==null?l=fi(l):(l=Gn(t)?ps:wn.current,l=ho(e,l));var p=t.getDerivedStateFromProps;(c=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==d||h!==l)&&i0(e,o,i,l),Sr=!1,h=e.memoizedState,o.state=h,Gu(e,i,o,r);var v=e.memoizedState;a!==d||h!==v||Hn.current||Sr?(typeof p=="function"&&(Mf(e,t,p,i),v=e.memoizedState),(u=Sr||n0(e,t,u,i,h,v,l)||!1)?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,v,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,v,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=v),o.props=i,o.state=v,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===n.memoizedProps&&h===n.memoizedState||(e.flags|=1024),i=!1)}return Tf(n,e,t,i,s,r)}function Tf(n,e,t,i,r,s){Px(n,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&$m(e,t,!1),ur(n,e,s);i=e.stateNode,uS.current=e;var a=o&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&o?(e.child=po(e,n.child,null,s),e.child=po(e,null,a,s)):Cn(n,e,a,s),e.memoizedState=i.state,r&&$m(e,t,!0),e.child}function Lx(n){var e=n.stateNode;e.pendingContext?qm(n,e.pendingContext,e.pendingContext!==e.context):e.context&&qm(n,e.context,!1),rp(n,e.containerInfo)}function c0(n,e,t,i,r){return fo(),Qd(r),e.flags|=256,Cn(n,e,t,i),e.child}var Af={dehydrated:null,treeContext:null,retryLane:0};function Rf(n){return{baseLanes:n,cachePool:null,transitions:null}}function Nx(n,e,t){var i=e.pendingProps,r=Nt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=n!==null&&n.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Et(Nt,r&1),n===null)return _f(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,n=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=vc(o,i,0,null),n=fs(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=Rf(t),e.memoizedState=Af,n):fp(e,o));if(r=n.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return cS(n,e,o,i,a,r,t);if(s){s=i.fallback,o=e.mode,r=n.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Br(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Br(a,s):(s=fs(s,o,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=n.child.memoizedState,o=o===null?Rf(t):{baseLanes:o.baseLanes|t,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=n.childLanes&~t,e.memoizedState=Af,i}return s=n.child,n=s.sibling,i=Br(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function fp(n,e){return e=vc({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function Ml(n,e,t,i){return i!==null&&Qd(i),po(e,n.child,null,t),n=fp(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function cS(n,e,t,i,r,s,o){if(t)return e.flags&256?(e.flags&=-257,i=Zc(Error(_e(422))),Ml(n,e,o,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=vc({mode:"visible",children:i.children},r,0,null),s=fs(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&po(e,n.child,null,o),e.child.memoizedState=Rf(o),e.memoizedState=Af,s);if(!(e.mode&1))return Ml(n,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(_e(419)),i=Zc(s,i,void 0),Ml(n,e,o,i)}if(a=(o&n.childLanes)!==0,kn||a){if(i=sn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,lr(n,r),Ci(i,n,r,-1))}return xp(),i=Zc(Error(_e(421))),Ml(n,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=wS.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,jn=Fr(r.nextSibling),ei=e,bt=!0,wi=null,n!==null&&(ai[li++]=er,ai[li++]=tr,ai[li++]=ms,er=n.id,tr=n.overflow,ms=e),e=fp(e,i.children),e.flags|=4096,e)}function h0(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),yf(n.return,e,t)}function Jc(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function Ix(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Cn(n,e,i.children,t),i=Nt.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&h0(n,t,e);else if(n.tag===19)h0(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Et(Nt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&Vu(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),Jc(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&Vu(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}Jc(e,!0,t,null,s);break;case"together":Jc(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function du(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function ur(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),vs|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(_e(153));if(e.child!==null){for(n=e.child,t=Br(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Br(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function hS(n,e,t){switch(e.tag){case 3:Lx(e),fo();break;case 5:sx(e);break;case 1:Gn(e.type)&&Ou(e);break;case 4:rp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Et(Bu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Et(Nt,Nt.current&1),e.flags|=128,null):t&e.child.childLanes?Nx(n,e,t):(Et(Nt,Nt.current&1),n=ur(n,e,t),n!==null?n.sibling:null);Et(Nt,Nt.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return Ix(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Et(Nt,Nt.current),i)break;return null;case 22:case 23:return e.lanes=0,bx(n,e,t)}return ur(n,e,t)}var Dx,Cf,Ux,Fx;Dx=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Cf=function(){};Ux=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,cs(Hi.current);var s=null;switch(t){case"input":r=Kh(n,r),i=Kh(n,i),s=[];break;case"select":r=Ot({},r,{value:void 0}),i=Ot({},i,{value:void 0}),s=[];break;case"textarea":r=Qh(n,r),i=Qh(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Uu)}ef(t,i);var o;t=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(t||(t={}),t[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Ma.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(t||(t={}),t[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(t||(t={}),t[o]=l[o])}else t||(s||(s=[]),s.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Ma.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&Tt("scroll",n),s||a===l||(s=[])):(s=s||[]).push(u,l))}t&&(s=s||[]).push("style",t);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};Fx=function(n,e,t,i){t!==i&&(e.flags|=4)};function ko(n,e){if(!bt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function xn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function fS(n,e,t){var i=e.pendingProps;switch(Jd(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return xn(e),null;case 1:return Gn(e.type)&&Fu(),xn(e),null;case 3:return i=e.stateNode,mo(),At(Hn),At(wn),op(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(_l(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,wi!==null&&(Ff(wi),wi=null))),Cf(n,e),xn(e),null;case 5:sp(e);var r=cs(Ia.current);if(t=e.type,n!==null&&e.stateNode!=null)Ux(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(_e(166));return xn(e),null}if(n=cs(Hi.current),_l(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[zi]=e,i[La]=s,n=(e.mode&1)!==0,t){case"dialog":Tt("cancel",i),Tt("close",i);break;case"iframe":case"object":case"embed":Tt("load",i);break;case"video":case"audio":for(r=0;r<na.length;r++)Tt(na[r],i);break;case"source":Tt("error",i);break;case"img":case"image":case"link":Tt("error",i),Tt("load",i);break;case"details":Tt("toggle",i);break;case"input":ym(i,s),Tt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Tt("invalid",i);break;case"textarea":Sm(i,s),Tt("invalid",i)}ef(t,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&xl(i.textContent,a,n),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&xl(i.textContent,a,n),r=["children",""+a]):Ma.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Tt("scroll",i)}switch(t){case"input":cl(i),Mm(i,s,!0);break;case"textarea":cl(i),wm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Uu)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=cv(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=o.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=o.createElement(t,{is:i.is}):(n=o.createElement(t),t==="select"&&(o=n,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):n=o.createElementNS(n,t),n[zi]=e,n[La]=i,Dx(n,e,!1,!1),e.stateNode=n;e:{switch(o=tf(t,i),t){case"dialog":Tt("cancel",n),Tt("close",n),r=i;break;case"iframe":case"object":case"embed":Tt("load",n),r=i;break;case"video":case"audio":for(r=0;r<na.length;r++)Tt(na[r],n);r=i;break;case"source":Tt("error",n),r=i;break;case"img":case"image":case"link":Tt("error",n),Tt("load",n),r=i;break;case"details":Tt("toggle",n),r=i;break;case"input":ym(n,i),r=Kh(n,i),Tt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Ot({},i,{value:void 0}),Tt("invalid",n);break;case"textarea":Sm(n,i),r=Qh(n,i),Tt("invalid",n);break;default:r=i}ef(t,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?dv(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&hv(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&Sa(n,l):typeof l=="number"&&Sa(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Ma.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Tt("scroll",n):l!=null&&Fd(n,s,l,o))}switch(t){case"input":cl(n),Mm(n,i,!1);break;case"textarea":cl(n),wm(n);break;case"option":i.value!=null&&n.setAttribute("value",""+Gr(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?io(n,!!i.multiple,s,!1):i.defaultValue!=null&&io(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=Uu)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return xn(e),null;case 6:if(n&&e.stateNode!=null)Fx(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(_e(166));if(t=cs(Ia.current),cs(Hi.current),_l(e)){if(i=e.stateNode,t=e.memoizedProps,i[zi]=e,(s=i.nodeValue!==t)&&(n=ei,n!==null))switch(n.tag){case 3:xl(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&xl(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[zi]=e,e.stateNode=i}return xn(e),null;case 13:if(At(Nt),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(bt&&jn!==null&&e.mode&1&&!(e.flags&128))ex(),fo(),e.flags|=98560,s=!1;else if(s=_l(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(_e(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(_e(317));s[zi]=e}else fo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;xn(e),s=!1}else wi!==null&&(Ff(wi),wi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Nt.current&1?Zt===0&&(Zt=3):xp())),e.updateQueue!==null&&(e.flags|=4),xn(e),null);case 4:return mo(),Cf(n,e),n===null&&ba(e.stateNode.containerInfo),xn(e),null;case 10:return tp(e.type._context),xn(e),null;case 17:return Gn(e.type)&&Fu(),xn(e),null;case 19:if(At(Nt),s=e.memoizedState,s===null)return xn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)ko(s,!1);else{if(Zt!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(o=Vu(n),o!==null){for(e.flags|=128,ko(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,n=o.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Et(Nt,Nt.current&1|2),e.child}n=n.sibling}s.tail!==null&&Bt()>vo&&(e.flags|=128,i=!0,ko(s,!1),e.lanes=4194304)}else{if(!i)if(n=Vu(o),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),ko(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!bt)return xn(e),null}else 2*Bt()-s.renderingStartTime>vo&&t!==1073741824&&(e.flags|=128,i=!0,ko(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(t=s.last,t!==null?t.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Bt(),e.sibling=null,t=Nt.current,Et(Nt,i?t&1|2:t&1),e):(xn(e),null);case 22:case 23:return vp(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?$n&1073741824&&(xn(e),e.subtreeFlags&6&&(e.flags|=8192)):xn(e),null;case 24:return null;case 25:return null}throw Error(_e(156,e.tag))}function dS(n,e){switch(Jd(e),e.tag){case 1:return Gn(e.type)&&Fu(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return mo(),At(Hn),At(wn),op(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return sp(e),null;case 13:if(At(Nt),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(_e(340));fo()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return At(Nt),null;case 4:return mo(),null;case 10:return tp(e.type._context),null;case 22:case 23:return vp(),null;case 24:return null;default:return null}}var Sl=!1,Mn=!1,pS=typeof WeakSet=="function"?WeakSet:Set,Oe=null;function js(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){zt(n,e,i)}else t.current=null}function bf(n,e,t){try{t()}catch(i){zt(n,e,i)}}var f0=!1;function mS(n,e){if(ff=Nu,n=Hv(),Kd(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var o=0,a=-1,l=-1,u=0,c=0,d=n,h=null;t:for(;;){for(var p;d!==t||r!==0&&d.nodeType!==3||(a=o+r),d!==s||i!==0&&d.nodeType!==3||(l=o+i),d.nodeType===3&&(o+=d.nodeValue.length),(p=d.firstChild)!==null;)h=d,d=p;for(;;){if(d===n)break t;if(h===t&&++u===r&&(a=o),h===s&&++c===i&&(l=o),(p=d.nextSibling)!==null)break;d=h,h=d.parentNode}d=p}t=a===-1||l===-1?null:{start:a,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(df={focusedElem:n,selectionRange:t},Nu=!1,Oe=e;Oe!==null;)if(e=Oe,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,Oe=n;else for(;Oe!==null;){e=Oe;try{var v=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var y=v.memoizedProps,g=v.memoizedState,f=e.stateNode,m=f.getSnapshotBeforeUpdate(e.elementType===e.type?y:Mi(e.type,y),g);f.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var x=e.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(_e(163))}}catch(M){zt(e,e.return,M)}if(n=e.sibling,n!==null){n.return=e.return,Oe=n;break}Oe=e.return}return v=f0,f0=!1,v}function pa(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&bf(e,t,s)}r=r.next}while(r!==i)}}function mc(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function Pf(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function Ox(n){var e=n.alternate;e!==null&&(n.alternate=null,Ox(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[zi],delete e[La],delete e[gf],delete e[JM],delete e[QM])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function zx(n){return n.tag===5||n.tag===3||n.tag===4}function d0(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||zx(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Lf(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Uu));else if(i!==4&&(n=n.child,n!==null))for(Lf(n,e,t),n=n.sibling;n!==null;)Lf(n,e,t),n=n.sibling}function Nf(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(Nf(n,e,t),n=n.sibling;n!==null;)Nf(n,e,t),n=n.sibling}var ln=null,Si=!1;function pr(n,e,t){for(t=t.child;t!==null;)kx(n,e,t),t=t.sibling}function kx(n,e,t){if(Bi&&typeof Bi.onCommitFiberUnmount=="function")try{Bi.onCommitFiberUnmount(ac,t)}catch{}switch(t.tag){case 5:Mn||js(t,e);case 6:var i=ln,r=Si;ln=null,pr(n,e,t),ln=i,Si=r,ln!==null&&(Si?(n=ln,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):ln.removeChild(t.stateNode));break;case 18:ln!==null&&(Si?(n=ln,t=t.stateNode,n.nodeType===8?Wc(n.parentNode,t):n.nodeType===1&&Wc(n,t),Aa(n)):Wc(ln,t.stateNode));break;case 4:i=ln,r=Si,ln=t.stateNode.containerInfo,Si=!0,pr(n,e,t),ln=i,Si=r;break;case 0:case 11:case 14:case 15:if(!Mn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&bf(t,e,o),r=r.next}while(r!==i)}pr(n,e,t);break;case 1:if(!Mn&&(js(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(a){zt(t,e,a)}pr(n,e,t);break;case 21:pr(n,e,t);break;case 22:t.mode&1?(Mn=(i=Mn)||t.memoizedState!==null,pr(n,e,t),Mn=i):pr(n,e,t);break;default:pr(n,e,t)}}function p0(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new pS),e.forEach(function(i){var r=ES.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function vi(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:ln=a.stateNode,Si=!1;break e;case 3:ln=a.stateNode.containerInfo,Si=!0;break e;case 4:ln=a.stateNode.containerInfo,Si=!0;break e}a=a.return}if(ln===null)throw Error(_e(160));kx(s,o,r),ln=null,Si=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){zt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Bx(e,n),e=e.sibling}function Bx(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(vi(e,n),Ni(n),i&4){try{pa(3,n,n.return),mc(3,n)}catch(y){zt(n,n.return,y)}try{pa(5,n,n.return)}catch(y){zt(n,n.return,y)}}break;case 1:vi(e,n),Ni(n),i&512&&t!==null&&js(t,t.return);break;case 5:if(vi(e,n),Ni(n),i&512&&t!==null&&js(t,t.return),n.flags&32){var r=n.stateNode;try{Sa(r,"")}catch(y){zt(n,n.return,y)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,o=t!==null?t.memoizedProps:s,a=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&lv(r,s),tf(a,o);var u=tf(a,s);for(o=0;o<l.length;o+=2){var c=l[o],d=l[o+1];c==="style"?dv(r,d):c==="dangerouslySetInnerHTML"?hv(r,d):c==="children"?Sa(r,d):Fd(r,c,d,u)}switch(a){case"input":Zh(r,s);break;case"textarea":uv(r,s);break;case"select":var h=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?io(r,!!s.multiple,p,!1):h!==!!s.multiple&&(s.defaultValue!=null?io(r,!!s.multiple,s.defaultValue,!0):io(r,!!s.multiple,s.multiple?[]:"",!1))}r[La]=s}catch(y){zt(n,n.return,y)}}break;case 6:if(vi(e,n),Ni(n),i&4){if(n.stateNode===null)throw Error(_e(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(y){zt(n,n.return,y)}}break;case 3:if(vi(e,n),Ni(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{Aa(e.containerInfo)}catch(y){zt(n,n.return,y)}break;case 4:vi(e,n),Ni(n);break;case 13:vi(e,n),Ni(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(mp=Bt())),i&4&&p0(n);break;case 22:if(c=t!==null&&t.memoizedState!==null,n.mode&1?(Mn=(u=Mn)||c,vi(e,n),Mn=u):vi(e,n),Ni(n),i&8192){if(u=n.memoizedState!==null,(n.stateNode.isHidden=u)&&!c&&n.mode&1)for(Oe=n,c=n.child;c!==null;){for(d=Oe=c;Oe!==null;){switch(h=Oe,p=h.child,h.tag){case 0:case 11:case 14:case 15:pa(4,h,h.return);break;case 1:js(h,h.return);var v=h.stateNode;if(typeof v.componentWillUnmount=="function"){i=h,t=h.return;try{e=i,v.props=e.memoizedProps,v.state=e.memoizedState,v.componentWillUnmount()}catch(y){zt(i,t,y)}}break;case 5:js(h,h.return);break;case 22:if(h.memoizedState!==null){g0(d);continue}}p!==null?(p.return=h,Oe=p):g0(d)}c=c.sibling}e:for(c=null,d=n;;){if(d.tag===5){if(c===null){c=d;try{r=d.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=d.stateNode,l=d.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=fv("display",o))}catch(y){zt(n,n.return,y)}}}else if(d.tag===6){if(c===null)try{d.stateNode.nodeValue=u?"":d.memoizedProps}catch(y){zt(n,n.return,y)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===n)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===n)break e;for(;d.sibling===null;){if(d.return===null||d.return===n)break e;c===d&&(c=null),d=d.return}c===d&&(c=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:vi(e,n),Ni(n),i&4&&p0(n);break;case 21:break;default:vi(e,n),Ni(n)}}function Ni(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(zx(t)){var i=t;break e}t=t.return}throw Error(_e(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Sa(r,""),i.flags&=-33);var s=d0(n);Nf(n,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=d0(n);Lf(n,a,o);break;default:throw Error(_e(161))}}catch(l){zt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function gS(n,e,t){Oe=n,Hx(n)}function Hx(n,e,t){for(var i=(n.mode&1)!==0;Oe!==null;){var r=Oe,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Sl;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||Mn;a=Sl;var u=Mn;if(Sl=o,(Mn=l)&&!u)for(Oe=r;Oe!==null;)o=Oe,l=o.child,o.tag===22&&o.memoizedState!==null?v0(r):l!==null?(l.return=o,Oe=l):v0(r);for(;s!==null;)Oe=s,Hx(s),s=s.sibling;Oe=r,Sl=a,Mn=u}m0(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Oe=s):m0(n)}}function m0(n){for(;Oe!==null;){var e=Oe;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Mn||mc(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Mn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Mi(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&jm(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}jm(e,o,t)}break;case 5:var a=e.stateNode;if(t===null&&e.flags&4){t=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var d=c.dehydrated;d!==null&&Aa(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(_e(163))}Mn||e.flags&512&&Pf(e)}catch(h){zt(e,e.return,h)}}if(e===n){Oe=null;break}if(t=e.sibling,t!==null){t.return=e.return,Oe=t;break}Oe=e.return}}function g0(n){for(;Oe!==null;){var e=Oe;if(e===n){Oe=null;break}var t=e.sibling;if(t!==null){t.return=e.return,Oe=t;break}Oe=e.return}}function v0(n){for(;Oe!==null;){var e=Oe;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{mc(4,e)}catch(l){zt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){zt(e,r,l)}}var s=e.return;try{Pf(e)}catch(l){zt(e,s,l)}break;case 5:var o=e.return;try{Pf(e)}catch(l){zt(e,o,l)}}}catch(l){zt(e,e.return,l)}if(e===n){Oe=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Oe=a;break}Oe=e.return}}var vS=Math.ceil,Yu=hr.ReactCurrentDispatcher,dp=hr.ReactCurrentOwner,ci=hr.ReactCurrentBatchConfig,pt=0,sn=null,Xt=null,cn=0,$n=0,eo=$r(0),Zt=0,Oa=null,vs=0,gc=0,pp=0,ma=null,On=null,mp=0,vo=1/0,Qi=null,qu=!1,If=null,zr=null,wl=!1,Pr=null,$u=0,ga=0,Df=null,pu=-1,mu=0;function Ln(){return pt&6?Bt():pu!==-1?pu:pu=Bt()}function kr(n){return n.mode&1?pt&2&&cn!==0?cn&-cn:eS.transition!==null?(mu===0&&(mu=Tv()),mu):(n=yt,n!==0||(n=window.event,n=n===void 0?16:Nv(n.type)),n):1}function Ci(n,e,t,i){if(50<ga)throw ga=0,Df=null,Error(_e(185));el(n,t,i),(!(pt&2)||n!==sn)&&(n===sn&&(!(pt&2)&&(gc|=t),Zt===4&&Ar(n,cn)),Vn(n,i),t===1&&pt===0&&!(e.mode&1)&&(vo=Bt()+500,fc&&Kr()))}function Vn(n,e){var t=n.callbackNode;eM(n,e);var i=Lu(n,n===sn?cn:0);if(i===0)t!==null&&Am(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&Am(t),e===1)n.tag===0?jM(x0.bind(null,n)):Jv(x0.bind(null,n)),KM(function(){!(pt&6)&&Kr()}),t=null;else{switch(Av(i)){case 1:t=Hd;break;case 4:t=wv;break;case 16:t=Pu;break;case 536870912:t=Ev;break;default:t=Pu}t=Kx(t,Gx.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function Gx(n,e){if(pu=-1,mu=0,pt&6)throw Error(_e(327));var t=n.callbackNode;if(lo()&&n.callbackNode!==t)return null;var i=Lu(n,n===sn?cn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=Ku(n,i);else{e=i;var r=pt;pt|=2;var s=Wx();(sn!==n||cn!==e)&&(Qi=null,vo=Bt()+500,hs(n,e));do try{yS();break}catch(a){Vx(n,a)}while(!0);ep(),Yu.current=s,pt=r,Xt!==null?e=0:(sn=null,cn=0,e=Zt)}if(e!==0){if(e===2&&(r=af(n),r!==0&&(i=r,e=Uf(n,r))),e===1)throw t=Oa,hs(n,0),Ar(n,i),Vn(n,Bt()),t;if(e===6)Ar(n,i);else{if(r=n.current.alternate,!(i&30)&&!xS(r)&&(e=Ku(n,i),e===2&&(s=af(n),s!==0&&(i=s,e=Uf(n,s))),e===1))throw t=Oa,hs(n,0),Ar(n,i),Vn(n,Bt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(_e(345));case 2:ss(n,On,Qi);break;case 3:if(Ar(n,i),(i&130023424)===i&&(e=mp+500-Bt(),10<e)){if(Lu(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){Ln(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=mf(ss.bind(null,n,On,Qi),e);break}ss(n,On,Qi);break;case 4:if(Ar(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var o=31-Ri(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Bt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*vS(i/1960))-i,10<i){n.timeoutHandle=mf(ss.bind(null,n,On,Qi),i);break}ss(n,On,Qi);break;case 5:ss(n,On,Qi);break;default:throw Error(_e(329))}}}return Vn(n,Bt()),n.callbackNode===t?Gx.bind(null,n):null}function Uf(n,e){var t=ma;return n.current.memoizedState.isDehydrated&&(hs(n,e).flags|=256),n=Ku(n,e),n!==2&&(e=On,On=t,e!==null&&Ff(e)),n}function Ff(n){On===null?On=n:On.push.apply(On,n)}function xS(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!bi(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ar(n,e){for(e&=~pp,e&=~gc,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Ri(e),i=1<<t;n[t]=-1,e&=~i}}function x0(n){if(pt&6)throw Error(_e(327));lo();var e=Lu(n,0);if(!(e&1))return Vn(n,Bt()),null;var t=Ku(n,e);if(n.tag!==0&&t===2){var i=af(n);i!==0&&(e=i,t=Uf(n,i))}if(t===1)throw t=Oa,hs(n,0),Ar(n,e),Vn(n,Bt()),t;if(t===6)throw Error(_e(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,ss(n,On,Qi),Vn(n,Bt()),null}function gp(n,e){var t=pt;pt|=1;try{return n(e)}finally{pt=t,pt===0&&(vo=Bt()+500,fc&&Kr())}}function xs(n){Pr!==null&&Pr.tag===0&&!(pt&6)&&lo();var e=pt;pt|=1;var t=ci.transition,i=yt;try{if(ci.transition=null,yt=1,n)return n()}finally{yt=i,ci.transition=t,pt=e,!(pt&6)&&Kr()}}function vp(){$n=eo.current,At(eo)}function hs(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,$M(t)),Xt!==null)for(t=Xt.return;t!==null;){var i=t;switch(Jd(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Fu();break;case 3:mo(),At(Hn),At(wn),op();break;case 5:sp(i);break;case 4:mo();break;case 13:At(Nt);break;case 19:At(Nt);break;case 10:tp(i.type._context);break;case 22:case 23:vp()}t=t.return}if(sn=n,Xt=n=Br(n.current,null),cn=$n=e,Zt=0,Oa=null,pp=gc=vs=0,On=ma=null,us!==null){for(e=0;e<us.length;e++)if(t=us[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}t.pending=i}us=null}return n}function Vx(n,e){do{var t=Xt;try{if(ep(),hu.current=Xu,Wu){for(var i=Ut.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Wu=!1}if(gs=0,nn=$t=Ut=null,da=!1,Da=0,dp.current=null,t===null||t.return===null){Zt=1,Oa=e,Xt=null;break}e:{var s=n,o=t.return,a=t,l=e;if(e=cn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=a,d=c.tag;if(!(c.mode&1)&&(d===0||d===11||d===15)){var h=c.alternate;h?(c.updateQueue=h.updateQueue,c.memoizedState=h.memoizedState,c.lanes=h.lanes):(c.updateQueue=null,c.memoizedState=null)}var p=s0(o);if(p!==null){p.flags&=-257,o0(p,o,a,s,e),p.mode&1&&r0(s,u,e),e=p,l=u;var v=e.updateQueue;if(v===null){var y=new Set;y.add(l),e.updateQueue=y}else v.add(l);break e}else{if(!(e&1)){r0(s,u,e),xp();break e}l=Error(_e(426))}}else if(bt&&a.mode&1){var g=s0(o);if(g!==null){!(g.flags&65536)&&(g.flags|=256),o0(g,o,a,s,e),Qd(go(l,a));break e}}s=l=go(l,a),Zt!==4&&(Zt=2),ma===null?ma=[s]:ma.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var f=Ax(s,l,e);Qm(s,f);break e;case 1:a=l;var m=s.type,x=s.stateNode;if(!(s.flags&128)&&(typeof m.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(zr===null||!zr.has(x)))){s.flags|=65536,e&=-e,s.lanes|=e;var M=Rx(s,a,e);Qm(s,M);break e}}s=s.return}while(s!==null)}Yx(t)}catch(E){e=E,Xt===t&&t!==null&&(Xt=t=t.return);continue}break}while(!0)}function Wx(){var n=Yu.current;return Yu.current=Xu,n===null?Xu:n}function xp(){(Zt===0||Zt===3||Zt===2)&&(Zt=4),sn===null||!(vs&268435455)&&!(gc&268435455)||Ar(sn,cn)}function Ku(n,e){var t=pt;pt|=2;var i=Wx();(sn!==n||cn!==e)&&(Qi=null,hs(n,e));do try{_S();break}catch(r){Vx(n,r)}while(!0);if(ep(),pt=t,Yu.current=i,Xt!==null)throw Error(_e(261));return sn=null,cn=0,Zt}function _S(){for(;Xt!==null;)Xx(Xt)}function yS(){for(;Xt!==null&&!Xy();)Xx(Xt)}function Xx(n){var e=$x(n.alternate,n,$n);n.memoizedProps=n.pendingProps,e===null?Yx(n):Xt=e,dp.current=null}function Yx(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=dS(t,e),t!==null){t.flags&=32767,Xt=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{Zt=6,Xt=null;return}}else if(t=fS(t,e,$n),t!==null){Xt=t;return}if(e=e.sibling,e!==null){Xt=e;return}Xt=e=n}while(e!==null);Zt===0&&(Zt=5)}function ss(n,e,t){var i=yt,r=ci.transition;try{ci.transition=null,yt=1,MS(n,e,t,i)}finally{ci.transition=r,yt=i}return null}function MS(n,e,t,i){do lo();while(Pr!==null);if(pt&6)throw Error(_e(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(_e(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(tM(n,s),n===sn&&(Xt=sn=null,cn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||wl||(wl=!0,Kx(Pu,function(){return lo(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=ci.transition,ci.transition=null;var o=yt;yt=1;var a=pt;pt|=4,dp.current=null,mS(n,t),Bx(t,n),HM(df),Nu=!!ff,df=ff=null,n.current=t,gS(t),Yy(),pt=a,yt=o,ci.transition=s}else n.current=t;if(wl&&(wl=!1,Pr=n,$u=r),s=n.pendingLanes,s===0&&(zr=null),Ky(t.stateNode),Vn(n,Bt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(qu)throw qu=!1,n=If,If=null,n;return $u&1&&n.tag!==0&&lo(),s=n.pendingLanes,s&1?n===Df?ga++:(ga=0,Df=n):ga=0,Kr(),null}function lo(){if(Pr!==null){var n=Av($u),e=ci.transition,t=yt;try{if(ci.transition=null,yt=16>n?16:n,Pr===null)var i=!1;else{if(n=Pr,Pr=null,$u=0,pt&6)throw Error(_e(331));var r=pt;for(pt|=4,Oe=n.current;Oe!==null;){var s=Oe,o=s.child;if(Oe.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(Oe=u;Oe!==null;){var c=Oe;switch(c.tag){case 0:case 11:case 15:pa(8,c,s)}var d=c.child;if(d!==null)d.return=c,Oe=d;else for(;Oe!==null;){c=Oe;var h=c.sibling,p=c.return;if(Ox(c),c===u){Oe=null;break}if(h!==null){h.return=p,Oe=h;break}Oe=p}}}var v=s.alternate;if(v!==null){var y=v.child;if(y!==null){v.child=null;do{var g=y.sibling;y.sibling=null,y=g}while(y!==null)}}Oe=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Oe=o;else e:for(;Oe!==null;){if(s=Oe,s.flags&2048)switch(s.tag){case 0:case 11:case 15:pa(9,s,s.return)}var f=s.sibling;if(f!==null){f.return=s.return,Oe=f;break e}Oe=s.return}}var m=n.current;for(Oe=m;Oe!==null;){o=Oe;var x=o.child;if(o.subtreeFlags&2064&&x!==null)x.return=o,Oe=x;else e:for(o=m;Oe!==null;){if(a=Oe,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:mc(9,a)}}catch(E){zt(a,a.return,E)}if(a===o){Oe=null;break e}var M=a.sibling;if(M!==null){M.return=a.return,Oe=M;break e}Oe=a.return}}if(pt=r,Kr(),Bi&&typeof Bi.onPostCommitFiberRoot=="function")try{Bi.onPostCommitFiberRoot(ac,n)}catch{}i=!0}return i}finally{yt=t,ci.transition=e}}return!1}function _0(n,e,t){e=go(t,e),e=Ax(n,e,1),n=Or(n,e,1),e=Ln(),n!==null&&(el(n,1,e),Vn(n,e))}function zt(n,e,t){if(n.tag===3)_0(n,n,t);else for(;e!==null;){if(e.tag===3){_0(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(zr===null||!zr.has(i))){n=go(t,n),n=Rx(e,n,1),e=Or(e,n,1),n=Ln(),e!==null&&(el(e,1,n),Vn(e,n));break}}e=e.return}}function SS(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=Ln(),n.pingedLanes|=n.suspendedLanes&t,sn===n&&(cn&t)===t&&(Zt===4||Zt===3&&(cn&130023424)===cn&&500>Bt()-mp?hs(n,0):pp|=t),Vn(n,e)}function qx(n,e){e===0&&(n.mode&1?(e=dl,dl<<=1,!(dl&130023424)&&(dl=4194304)):e=1);var t=Ln();n=lr(n,e),n!==null&&(el(n,e,t),Vn(n,t))}function wS(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),qx(n,t)}function ES(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(_e(314))}i!==null&&i.delete(e),qx(n,t)}var $x;$x=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Hn.current)kn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return kn=!1,hS(n,e,t);kn=!!(n.flags&131072)}else kn=!1,bt&&e.flags&1048576&&Qv(e,ku,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;du(n,e),n=e.pendingProps;var r=ho(e,wn.current);ao(e,t),r=lp(null,e,i,n,r,t);var s=up();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Gn(i)?(s=!0,Ou(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,ip(e),r.updater=pc,e.stateNode=r,r._reactInternals=e,Sf(e,i,n,t),e=Tf(null,e,i,!0,s,t)):(e.tag=0,bt&&s&&Zd(e),Cn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(du(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=AS(i),n=Mi(i,n),r){case 0:e=Ef(null,e,i,n,t);break e;case 1:e=u0(null,e,i,n,t);break e;case 11:e=a0(null,e,i,n,t);break e;case 14:e=l0(null,e,i,Mi(i.type,n),t);break e}throw Error(_e(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Mi(i,r),Ef(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Mi(i,r),u0(n,e,i,r,t);case 3:e:{if(Lx(e),n===null)throw Error(_e(387));i=e.pendingProps,s=e.memoizedState,r=s.element,rx(n,e),Gu(e,i,null,t);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=go(Error(_e(423)),e),e=c0(n,e,i,t,r);break e}else if(i!==r){r=go(Error(_e(424)),e),e=c0(n,e,i,t,r);break e}else for(jn=Fr(e.stateNode.containerInfo.firstChild),ei=e,bt=!0,wi=null,t=nx(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(fo(),i===r){e=ur(n,e,t);break e}Cn(n,e,i,t)}e=e.child}return e;case 5:return sx(e),n===null&&_f(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,o=r.children,pf(i,r)?o=null:s!==null&&pf(i,s)&&(e.flags|=32),Px(n,e),Cn(n,e,o,t),e.child;case 6:return n===null&&_f(e),null;case 13:return Nx(n,e,t);case 4:return rp(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=po(e,null,i,t):Cn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Mi(i,r),a0(n,e,i,r,t);case 7:return Cn(n,e,e.pendingProps,t),e.child;case 8:return Cn(n,e,e.pendingProps.children,t),e.child;case 12:return Cn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Et(Bu,i._currentValue),i._currentValue=o,s!==null)if(bi(s.value,o)){if(s.children===r.children&&!Hn.current){e=ur(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=ir(-1,t&-t),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),yf(s.return,t,e),a.lanes|=t;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(_e(341));o.lanes|=t,a=o.alternate,a!==null&&(a.lanes|=t),yf(o,t,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Cn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,ao(e,t),r=fi(r),i=i(r),e.flags|=1,Cn(n,e,i,t),e.child;case 14:return i=e.type,r=Mi(i,e.pendingProps),r=Mi(i.type,r),l0(n,e,i,r,t);case 15:return Cx(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Mi(i,r),du(n,e),e.tag=1,Gn(i)?(n=!0,Ou(e)):n=!1,ao(e,t),Tx(e,i,r),Sf(e,i,r,t),Tf(null,e,i,!0,n,t);case 19:return Ix(n,e,t);case 22:return bx(n,e,t)}throw Error(_e(156,e.tag))};function Kx(n,e){return Sv(n,e)}function TS(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ui(n,e,t,i){return new TS(n,e,t,i)}function _p(n){return n=n.prototype,!(!n||!n.isReactComponent)}function AS(n){if(typeof n=="function")return _p(n)?1:0;if(n!=null){if(n=n.$$typeof,n===zd)return 11;if(n===kd)return 14}return 2}function Br(n,e){var t=n.alternate;return t===null?(t=ui(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function gu(n,e,t,i,r,s){var o=2;if(i=n,typeof n=="function")_p(n)&&(o=1);else if(typeof n=="string")o=5;else e:switch(n){case Ws:return fs(t.children,r,s,e);case Od:o=8,r|=8;break;case Xh:return n=ui(12,t,e,r|2),n.elementType=Xh,n.lanes=s,n;case Yh:return n=ui(13,t,e,r),n.elementType=Yh,n.lanes=s,n;case qh:return n=ui(19,t,e,r),n.elementType=qh,n.lanes=s,n;case sv:return vc(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case iv:o=10;break e;case rv:o=9;break e;case zd:o=11;break e;case kd:o=14;break e;case Mr:o=16,i=null;break e}throw Error(_e(130,n==null?n:typeof n,""))}return e=ui(o,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function fs(n,e,t,i){return n=ui(7,n,i,e),n.lanes=t,n}function vc(n,e,t,i){return n=ui(22,n,i,e),n.elementType=sv,n.lanes=t,n.stateNode={isHidden:!1},n}function Qc(n,e,t){return n=ui(6,n,null,e),n.lanes=t,n}function jc(n,e,t){return e=ui(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function RS(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ic(0),this.expirationTimes=Ic(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ic(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function yp(n,e,t,i,r,s,o,a,l){return n=new RS(n,e,t,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=ui(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},ip(s),n}function CS(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Vs,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function Zx(n){if(!n)return Vr;n=n._reactInternals;e:{if(Es(n)!==n||n.tag!==1)throw Error(_e(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Gn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(_e(171))}if(n.tag===1){var t=n.type;if(Gn(t))return Zv(n,t,e)}return e}function Jx(n,e,t,i,r,s,o,a,l){return n=yp(t,i,!0,n,r,s,o,a,l),n.context=Zx(null),t=n.current,i=Ln(),r=kr(t),s=ir(i,r),s.callback=e??null,Or(t,s,r),n.current.lanes=r,el(n,r,i),Vn(n,i),n}function xc(n,e,t,i){var r=e.current,s=Ln(),o=kr(r);return t=Zx(t),e.context===null?e.context=t:e.pendingContext=t,e=ir(s,o),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Or(r,e,o),n!==null&&(Ci(n,r,o,s),cu(n,r,o)),o}function Zu(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function y0(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function Mp(n,e){y0(n,e),(n=n.alternate)&&y0(n,e)}function bS(){return null}var Qx=typeof reportError=="function"?reportError:function(n){console.error(n)};function Sp(n){this._internalRoot=n}_c.prototype.render=Sp.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(_e(409));xc(n,e,null,null)};_c.prototype.unmount=Sp.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;xs(function(){xc(null,n,null,null)}),e[ar]=null}};function _c(n){this._internalRoot=n}_c.prototype.unstable_scheduleHydration=function(n){if(n){var e=bv();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Tr.length&&e!==0&&e<Tr[t].priority;t++);Tr.splice(t,0,n),t===0&&Lv(n)}};function wp(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function yc(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function M0(){}function PS(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=Zu(o);s.call(u)}}var o=Jx(e,i,n,0,null,!1,!1,"",M0);return n._reactRootContainer=o,n[ar]=o.current,ba(n.nodeType===8?n.parentNode:n),xs(),o}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=Zu(l);a.call(u)}}var l=yp(n,0,!1,null,null,!1,!1,"",M0);return n._reactRootContainer=l,n[ar]=l.current,ba(n.nodeType===8?n.parentNode:n),xs(function(){xc(e,l,t,i)}),l}function Mc(n,e,t,i,r){var s=t._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=Zu(o);a.call(l)}}xc(e,o,n,r)}else o=PS(t,e,n,r,i);return Zu(o)}Rv=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=ta(e.pendingLanes);t!==0&&(Gd(e,t|1),Vn(e,Bt()),!(pt&6)&&(vo=Bt()+500,Kr()))}break;case 13:xs(function(){var i=lr(n,1);if(i!==null){var r=Ln();Ci(i,n,1,r)}}),Mp(n,1)}};Vd=function(n){if(n.tag===13){var e=lr(n,134217728);if(e!==null){var t=Ln();Ci(e,n,134217728,t)}Mp(n,134217728)}};Cv=function(n){if(n.tag===13){var e=kr(n),t=lr(n,e);if(t!==null){var i=Ln();Ci(t,n,e,i)}Mp(n,e)}};bv=function(){return yt};Pv=function(n,e){var t=yt;try{return yt=n,e()}finally{yt=t}};rf=function(n,e,t){switch(e){case"input":if(Zh(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=hc(i);if(!r)throw Error(_e(90));av(i),Zh(i,r)}}}break;case"textarea":uv(n,t);break;case"select":e=t.value,e!=null&&io(n,!!t.multiple,e,!1)}};gv=gp;vv=xs;var LS={usingClientEntryPoint:!1,Events:[nl,$s,hc,pv,mv,gp]},Bo={findFiberByHostInstance:ls,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},NS={bundleType:Bo.bundleType,version:Bo.version,rendererPackageName:Bo.rendererPackageName,rendererConfig:Bo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:hr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=yv(n),n===null?null:n.stateNode},findFiberByHostInstance:Bo.findFiberByHostInstance||bS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var El=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!El.isDisabled&&El.supportsFiber)try{ac=El.inject(NS),Bi=El}catch{}}ni.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=LS;ni.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!wp(e))throw Error(_e(200));return CS(n,e,null,t)};ni.createRoot=function(n,e){if(!wp(n))throw Error(_e(299));var t=!1,i="",r=Qx;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=yp(n,1,!1,null,null,t,!1,i,r),n[ar]=e.current,ba(n.nodeType===8?n.parentNode:n),new Sp(e)};ni.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(_e(188)):(n=Object.keys(n).join(","),Error(_e(268,n)));return n=yv(e),n=n===null?null:n.stateNode,n};ni.flushSync=function(n){return xs(n)};ni.hydrate=function(n,e,t){if(!yc(e))throw Error(_e(200));return Mc(null,n,e,!0,t)};ni.hydrateRoot=function(n,e,t){if(!wp(n))throw Error(_e(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",o=Qx;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),e=Jx(e,null,n,1,t??null,r,!1,s,o),n[ar]=e.current,ba(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new _c(e)};ni.render=function(n,e,t){if(!yc(e))throw Error(_e(200));return Mc(null,n,e,!1,t)};ni.unmountComponentAtNode=function(n){if(!yc(n))throw Error(_e(40));return n._reactRootContainer?(xs(function(){Mc(null,null,n,!1,function(){n._reactRootContainer=null,n[ar]=null})}),!0):!1};ni.unstable_batchedUpdates=gp;ni.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!yc(t))throw Error(_e(200));if(n==null||n._reactInternals===void 0)throw Error(_e(38));return Mc(n,e,t,!1,i)};ni.version="18.3.1-next-f1338f8080-20240426";function jx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(jx)}catch(n){console.error(n)}}jx(),jg.exports=ni;var IS=jg.exports,e_,S0=IS;e_=S0.createRoot,S0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ep="187",DS=0,w0=1,US=2,vu=1,t_=2,ia=3,_s=0,Nn=1,Sn=2,ds=0,va=1,Wr=2,E0=3,T0=4,FS=5,Gs=100,OS=101,zS=102,kS=103,BS=104,HS=200,GS=201,VS=202,WS=203,n_=204,i_=205,XS=206,YS=207,qS=208,$S=209,KS=210,ZS=211,JS=212,QS=213,jS=214,Of=0,zf=1,kf=2,za=3,Bf=4,Hf=5,Gf=6,Vf=7,Sc=0,e1=1,t1=2,rr=0,Tp=1,Ap=2,Rp=3,wc=4,Cp=5,bp=6,Pp=7,r_=300,xo=301,ka=302,eh=303,th=304,Ba=1e3,nr=1001,Wf=1002,un=1003,n1=1004,Tl=1005,Bn=1006,nh=1007,Lr=1008,Qn=1009,s_=1010,o_=1011,Ha=1012,Lp=1013,Gi=1014,Ti=1015,In=1016,Np=1017,Ip=1018,_o=1020,a_=35902,l_=35899,u_=1021,c_=1022,ki=1023,Xr=1026,Nr=1027,Dp=1028,Up=1029,ys=1030,Fp=1031,Op=1033,xu=33776,_u=33777,yu=33778,Mu=33779,Xf=35840,Yf=35841,qf=35842,$f=35843,Kf=36196,Zf=37492,Jf=37496,Qf=37488,jf=37489,Ju=37490,ed=37491,td=37808,nd=37809,id=37810,rd=37811,sd=37812,od=37813,ad=37814,ld=37815,ud=37816,cd=37817,hd=37818,fd=37819,dd=37820,pd=37821,md=36492,gd=36494,vd=36495,xd=36283,_d=36284,Qu=36285,yd=36286,i1=3200,r1=3201,yo=0,s1=1,Rr="",Kn="srgb",ju="srgb-linear",ec="linear",xt="srgb",ih=7680,o1=519,a1=512,l1=513,u1=514,h_=515,c1=516,h1=517,f_=518,d_=519,f1=35044,Su=35048,A0="300 es",Ai=2e3,Ga=2001;function d1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function tc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function p1(){const n=tc("canvas");return n.style.display="block",n}const R0={};function C0(...n){const e="THREE."+n.shift();console.log(e,...n)}function p_(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function je(...n){n=p_(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function gt(...n){n=p_(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function wu(...n){const e=n.join(" ");e in R0||(R0[e]=!0,je(...n))}function m1(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const g1={[Of]:Of,[kf]:Gf,[Bf]:Bf,[za]:Hf,[zf]:zf,[Gf]:kf,[Vf]:Vf,[Hf]:za};class Ts{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const _n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rh=Math.PI/180,nc=180/Math.PI;function Co(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]).toLowerCase()}function at(n,e,t){return Math.max(e,Math.min(t,n))}function v1(n,e){return(n%e+e)%e}function sh(n,e,t){return(1-t)*n+t*e}function x1(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function zp(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _1(n,e){if(e.constructor===Float32Array)return n;const t=zp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function y1(n,e){if(e.constructor===Float32Array)return n;const t=zp(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const im=class im{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};im.prototype.isVector2=!0;let de=im;class As{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],u=i[r+1],c=i[r+2],d=i[r+3],h=s[o+0],p=s[o+1],v=s[o+2],y=s[o+3];if(d!==y||l!==h||u!==p||c!==v){let g=l*h+u*p+c*v+d*y;g<0&&(h=-h,p=-p,v=-v,y=-y,g=-g);let f=1-a;if(g<.9995){const m=Math.acos(g),x=Math.sin(m);f=Math.sin(f*m)/x,a=Math.sin(a*m)/x,l=l*f+h*a,u=u*f+p*a,c=c*f+v*a,d=d*f+y*a}else{l=l*f+h*a,u=u*f+p*a,c=c*f+v*a,d=d*f+y*a;const m=1/Math.sqrt(l*l+u*u+c*c+d*d);l*=m,u*=m,c*=m,d*=m}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],c=i[r+3],d=s[o],h=s[o+1],p=s[o+2],v=s[o+3];return e[t]=a*v+c*d+l*p-u*h,e[t+1]=l*v+c*h+u*d-a*p,e[t+2]=u*v+c*p+a*h-l*d,e[t+3]=c*v-a*d-l*h-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(r/2),d=a(s/2),h=l(i/2),p=l(r/2),v=l(s/2);switch(o){case"XYZ":this._x=h*c*d+u*p*v,this._y=u*p*d-h*c*v,this._z=u*c*v+h*p*d,this._w=u*c*d-h*p*v;break;case"YXZ":this._x=h*c*d+u*p*v,this._y=u*p*d-h*c*v,this._z=u*c*v-h*p*d,this._w=u*c*d+h*p*v;break;case"ZXY":this._x=h*c*d-u*p*v,this._y=u*p*d+h*c*v,this._z=u*c*v+h*p*d,this._w=u*c*d-h*p*v;break;case"ZYX":this._x=h*c*d-u*p*v,this._y=u*p*d+h*c*v,this._z=u*c*v-h*p*d,this._w=u*c*d+h*p*v;break;case"YZX":this._x=h*c*d+u*p*v,this._y=u*p*d+h*c*v,this._z=u*c*v-h*p*d,this._w=u*c*d-h*p*v;break;case"XZY":this._x=h*c*d-u*p*v,this._y=u*p*d-h*c*v,this._z=u*c*v+h*p*d,this._w=u*c*d+h*p*v;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],u=t[2],c=t[6],d=t[10],h=i+a+d;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(c-l)*p,this._y=(s-u)*p,this._z=(o-r)*p}else if(i>a&&i>d){const p=2*Math.sqrt(1+i-a-d);this._w=(c-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+u)/p}else if(a>d){const p=2*Math.sqrt(1+a-i-d);this._w=(s-u)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+c)/p}else{const p=2*Math.sqrt(1+d-i-a);this._w=(o-r)/p,this._x=(s+u)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+o*a+r*u-s*l,this._y=r*c+o*l+s*a-i*u,this._z=s*c+o*u+i*l-r*a,this._w=o*c-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const rm=class rm{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(b0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(b0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),c=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+l*u+o*d-a*c,this.y=i+l*c+a*u-s*d,this.z=r+l*d+s*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return oh.copy(this).projectOnVector(e),this.sub(oh)}reflect(e){return this.sub(oh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};rm.prototype.isVector3=!0;let z=rm;const oh=new z,b0=new As,sm=class sm{constructor(e,t,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u)}set(e,t,i,r,s,o,a,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=t,c[4]=s,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],d=i[7],h=i[2],p=i[5],v=i[8],y=r[0],g=r[3],f=r[6],m=r[1],x=r[4],M=r[7],E=r[2],w=r[5],_=r[8];return s[0]=o*y+a*m+l*E,s[3]=o*g+a*x+l*w,s[6]=o*f+a*M+l*_,s[1]=u*y+c*m+d*E,s[4]=u*g+c*x+d*w,s[7]=u*f+c*M+d*_,s[2]=h*y+p*m+v*E,s[5]=h*g+p*x+v*w,s[8]=h*f+p*M+v*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return t*o*c-t*a*u-i*s*c+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],d=c*o-a*u,h=a*l-c*s,p=u*s-o*l,v=t*d+i*h+r*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/v;return e[0]=d*y,e[1]=(r*u-c*i)*y,e[2]=(a*i-r*o)*y,e[3]=h*y,e[4]=(c*t-r*l)*y,e[5]=(r*s-a*t)*y,e[6]=p*y,e[7]=(i*l-u*t)*y,e[8]=(o*t-i*s)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+t,0,0,1),this}scale(e,t){return wu("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ah.makeScale(e,t)),this}rotate(e){return wu("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ah.makeRotation(-e)),this}translate(e,t){return wu("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ah.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};sm.prototype.isMatrix3=!0;let et=sm;const ah=new et,P0=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),L0=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function M1(){const n={enabled:!0,workingColorSpace:ju,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===xt&&(r.r=sr(r.r),r.g=sr(r.g),r.b=sr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===xt&&(r.r=uo(r.r),r.g=uo(r.g),r.b=uo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Rr?ec:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ju]:{primaries:e,whitePoint:i,transfer:ec,toXYZ:P0,fromXYZ:L0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kn},outputColorSpaceConfig:{drawingBufferColorSpace:Kn}},[Kn]:{primaries:e,whitePoint:i,transfer:xt,toXYZ:P0,fromXYZ:L0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kn}}}),n}const ht=M1();function sr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function uo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let bs;class S1{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{bs===void 0&&(bs=tc("canvas")),bs.width=e.width,bs.height=e.height;const r=bs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=bs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=tc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=sr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(sr(t[i]/255)*255):t[i]=sr(t[i]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let w1=0;class kp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:w1++}),this.uuid=Co(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(lh(r[o].image)):s.push(lh(r[o]))}else s=lh(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function lh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?S1.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}let E1=0;const uh=new z;class hn extends Ts{constructor(e=hn.DEFAULT_IMAGE,t=hn.DEFAULT_MAPPING,i=nr,r=nr,s=Bn,o=Lr,a=ki,l=Qn,u=hn.DEFAULT_ANISOTROPY,c=Rr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:E1++}),this.uuid=Co(),this.name="",this.source=new kp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(uh).x}get height(){return this.source.getSize(uh).y}get depth(){return this.source.getSize(uh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==r_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ba:e.x=e.x-Math.floor(e.x);break;case nr:e.x=e.x<0?0:1;break;case Wf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ba:e.y=e.y-Math.floor(e.y);break;case nr:e.y=e.y<0?0:1;break;case Wf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=r_;hn.DEFAULT_ANISOTROPY=1;const om=class om{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,u=l[0],c=l[4],d=l[8],h=l[1],p=l[5],v=l[9],y=l[2],g=l[6],f=l[10];if(Math.abs(c-h)<.01&&Math.abs(d-y)<.01&&Math.abs(v-g)<.01){if(Math.abs(c+h)<.1&&Math.abs(d+y)<.1&&Math.abs(v+g)<.1&&Math.abs(u+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(u+1)/2,M=(p+1)/2,E=(f+1)/2,w=(c+h)/4,_=(d+y)/4,S=(v+g)/4;return x>M&&x>E?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=w/i,s=_/i):M>E?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=w/r,s=S/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=_/s,r=S/s),this.set(i,r,s,t),this}let m=Math.sqrt((g-v)*(g-v)+(d-y)*(d-y)+(h-c)*(h-c));return Math.abs(m)<.001&&(m=1),this.x=(g-v)/m,this.y=(d-y)/m,this.z=(h-c)/m,this.w=Math.acos((u+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};om.prototype.isVector4=!0;let It=om;class T1 extends Ts{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new hn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new kp(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Dn extends T1{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class m_ extends hn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class A1 extends hn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=un,this.minFilter=un,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const sc=class sc{constructor(e,t,i,r,s,o,a,l,u,c,d,h,p,v,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,u,c,d,h,p,v,y,g)}set(e,t,i,r,s,o,a,l,u,c,d,h,p,v,y,g){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=u,f[6]=c,f[10]=d,f[14]=h,f[3]=p,f[7]=v,f[11]=y,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new sc().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Ps.setFromMatrixColumn(e,0).length(),s=1/Ps.setFromMatrixColumn(e,1).length(),o=1/Ps.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const h=o*c,p=o*d,v=a*c,y=a*d;t[0]=l*c,t[4]=-l*d,t[8]=u,t[1]=p+v*u,t[5]=h-y*u,t[9]=-a*l,t[2]=y-h*u,t[6]=v+p*u,t[10]=o*l}else if(e.order==="YXZ"){const h=l*c,p=l*d,v=u*c,y=u*d;t[0]=h+y*a,t[4]=v*a-p,t[8]=o*u,t[1]=o*d,t[5]=o*c,t[9]=-a,t[2]=p*a-v,t[6]=y+h*a,t[10]=o*l}else if(e.order==="ZXY"){const h=l*c,p=l*d,v=u*c,y=u*d;t[0]=h-y*a,t[4]=-o*d,t[8]=v+p*a,t[1]=p+v*a,t[5]=o*c,t[9]=y-h*a,t[2]=-o*u,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const h=o*c,p=o*d,v=a*c,y=a*d;t[0]=l*c,t[4]=v*u-p,t[8]=h*u+y,t[1]=l*d,t[5]=y*u+h,t[9]=p*u-v,t[2]=-u,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const h=o*l,p=o*u,v=a*l,y=a*u;t[0]=l*c,t[4]=y-h*d,t[8]=v*d+p,t[1]=d,t[5]=o*c,t[9]=-a*c,t[2]=-u*c,t[6]=p*d+v,t[10]=h-y*d}else if(e.order==="XZY"){const h=o*l,p=o*u,v=a*l,y=a*u;t[0]=l*c,t[4]=-d,t[8]=u*c,t[1]=h*d+y,t[5]=o*c,t[9]=p*d-v,t[2]=v*d-p,t[6]=a*c,t[10]=y*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(R1,e,C1)}lookAt(e,t,i){const r=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),mr.crossVectors(i,Yn),mr.lengthSq()===0&&(Math.abs(i.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),mr.crossVectors(i,Yn)),mr.normalize(),Al.crossVectors(Yn,mr),r[0]=mr.x,r[4]=Al.x,r[8]=Yn.x,r[1]=mr.y,r[5]=Al.y,r[9]=Yn.y,r[2]=mr.z,r[6]=Al.z,r[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],d=i[5],h=i[9],p=i[13],v=i[2],y=i[6],g=i[10],f=i[14],m=i[3],x=i[7],M=i[11],E=i[15],w=r[0],_=r[4],S=r[8],I=r[12],R=r[1],b=r[5],N=r[9],L=r[13],C=r[2],D=r[6],G=r[10],O=r[14],V=r[3],B=r[7],X=r[11],$=r[15];return s[0]=o*w+a*R+l*C+u*V,s[4]=o*_+a*b+l*D+u*B,s[8]=o*S+a*N+l*G+u*X,s[12]=o*I+a*L+l*O+u*$,s[1]=c*w+d*R+h*C+p*V,s[5]=c*_+d*b+h*D+p*B,s[9]=c*S+d*N+h*G+p*X,s[13]=c*I+d*L+h*O+p*$,s[2]=v*w+y*R+g*C+f*V,s[6]=v*_+y*b+g*D+f*B,s[10]=v*S+y*N+g*G+f*X,s[14]=v*I+y*L+g*O+f*$,s[3]=m*w+x*R+M*C+E*V,s[7]=m*_+x*b+M*D+E*B,s[11]=m*S+x*N+M*G+E*X,s[15]=m*I+x*L+M*O+E*$,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],c=e[2],d=e[6],h=e[10],p=e[14],v=e[3],y=e[7],g=e[11],f=e[15],m=l*p-u*h,x=a*p-u*d,M=a*h-l*d,E=o*p-u*c,w=o*h-l*c,_=o*d-a*c;return t*(y*m-g*x+f*M)-i*(v*m-g*E+f*w)+r*(v*x-y*E+f*_)-s*(v*M-y*w+g*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],c=e[10];return t*(o*c-a*u)-i*(s*c-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],d=e[9],h=e[10],p=e[11],v=e[12],y=e[13],g=e[14],f=e[15],m=t*a-i*o,x=t*l-r*o,M=t*u-s*o,E=i*l-r*a,w=i*u-s*a,_=r*u-s*l,S=c*y-d*v,I=c*g-h*v,R=c*f-p*v,b=d*g-h*y,N=d*f-p*y,L=h*f-p*g,C=m*L-x*N+M*b+E*R-w*I+_*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/C;return e[0]=(a*L-l*N+u*b)*D,e[1]=(r*N-i*L-s*b)*D,e[2]=(y*_-g*w+f*E)*D,e[3]=(h*w-d*_-p*E)*D,e[4]=(l*R-o*L-u*I)*D,e[5]=(t*L-r*R+s*I)*D,e[6]=(g*M-v*_-f*x)*D,e[7]=(c*_-h*M+p*x)*D,e[8]=(o*N-a*R+u*S)*D,e[9]=(i*R-t*N-s*S)*D,e[10]=(v*w-y*M+f*m)*D,e[11]=(d*M-c*w-p*m)*D,e[12]=(a*I-o*b-l*S)*D,e[13]=(t*b-i*I+r*S)*D,e[14]=(y*x-v*E-g*m)*D,e[15]=(c*E-d*x+h*m)*D,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,c=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,c*a+i,c*l-r*o,0,u*l-r*a,c*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,u=s+s,c=o+o,d=a+a,h=s*u,p=s*c,v=s*d,y=o*c,g=o*d,f=a*d,m=l*u,x=l*c,M=l*d,E=i.x,w=i.y,_=i.z;return r[0]=(1-(y+f))*E,r[1]=(p+M)*E,r[2]=(v-x)*E,r[3]=0,r[4]=(p-M)*w,r[5]=(1-(h+f))*w,r[6]=(g+m)*w,r[7]=0,r[8]=(v+x)*_,r[9]=(g-m)*_,r[10]=(1-(h+y))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Ps.set(r[0],r[1],r[2]).length();const a=Ps.set(r[4],r[5],r[6]).length(),l=Ps.set(r[8],r[9],r[10]).length();s<0&&(o=-o),xi.copy(this);const u=1/o,c=1/a,d=1/l;return xi.elements[0]*=u,xi.elements[1]*=u,xi.elements[2]*=u,xi.elements[4]*=c,xi.elements[5]*=c,xi.elements[6]*=c,xi.elements[8]*=d,xi.elements[9]*=d,xi.elements[10]*=d,t.setFromRotationMatrix(xi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Ai,l=!1){const u=this.elements,c=2*s/(t-e),d=2*s/(i-r),h=(t+e)/(t-e),p=(i+r)/(i-r);let v,y;if(l)v=s/(o-s),y=o*s/(o-s);else if(a===Ai)v=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===Ga)v=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=d,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=v,u[14]=y,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Ai,l=!1){const u=this.elements,c=2/(t-e),d=2/(i-r),h=-(t+e)/(t-e),p=-(i+r)/(i-r);let v,y;if(l)v=1/(o-s),y=o/(o-s);else if(a===Ai)v=-2/(o-s),y=-(o+s)/(o-s);else if(a===Ga)v=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=h,u[1]=0,u[5]=d,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=v,u[14]=y,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};sc.prototype.isMatrix4=!0;let _t=sc;const Ps=new z,xi=new _t,R1=new z(0,0,0),C1=new z(1,1,1),mr=new z,Al=new z,Yn=new z,N0=new _t,I0=new As;class Pi{constructor(e=0,t=0,i=0,r=Pi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],c=r[9],d=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-at(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-at(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(at(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,p),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return N0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(N0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return I0.setFromEuler(this),this.setFromQuaternion(I0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pi.DEFAULT_ORDER="XYZ";class g_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let b1=0;const D0=new z,Ls=new As,Yi=new _t,Rl=new z,Ho=new z,P1=new z,L1=new As,U0=new z(1,0,0),F0=new z(0,1,0),O0=new z(0,0,1),z0={type:"added"},N1={type:"removed"},Ns={type:"childadded",child:null},ch={type:"childremoved",child:null};class Yt extends Ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:b1++}),this.uuid=Co(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Yt.DEFAULT_UP.clone();const e=new z,t=new Pi,i=new As,r=new z(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new _t},normalMatrix:{value:new et}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=Yt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new g_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.premultiply(Ls),this}rotateX(e){return this.rotateOnAxis(U0,e)}rotateY(e){return this.rotateOnAxis(F0,e)}rotateZ(e){return this.rotateOnAxis(O0,e)}translateOnAxis(e,t){return D0.copy(e).applyQuaternion(this.quaternion),this.position.add(D0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(U0,e)}translateY(e){return this.translateOnAxis(F0,e)}translateZ(e){return this.translateOnAxis(O0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Rl.copy(e):Rl.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(Ho,Rl,this.up):Yi.lookAt(Rl,Ho,this.up),this.quaternion.setFromRotationMatrix(Yi),r&&(Yi.extractRotation(r.matrixWorld),Ls.setFromRotationMatrix(Yi),this.quaternion.premultiply(Ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(z0),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null):gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(N1),ch.child=e,this.dispatchEvent(ch),ch.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(z0),Ns.child=e,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,e,P1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,L1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const d=l[u];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),c=o(e.images),d=o(e.shapes),h=o(e.skeletons),p=o(e.animations),v=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),v.length>0&&(i.nodes=v)}return i.object=r,i;function o(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Yt.DEFAULT_UP=new z(0,1,0);Yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class rn extends Yt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const I1={type:"move"};class hh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const y of e.hand.values()){const g=t.getJointPose(y,i),f=this._getHandJoint(u,y);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}const c=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],h=c.position.distanceTo(d.position),p=.02,v=.005;u.inputState.pinching&&h>p+v?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&h<=p-v&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(I1)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new rn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const v_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gr={h:0,s:0,l:0},Cl={h:0,s:0,l:0};function fh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class He{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,ht.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=ht.workingColorSpace){if(e=v1(e,1),t=at(t,0,1),i=at(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=fh(o,s,e+1/3),this.g=fh(o,s,e),this.b=fh(o,s,e-1/3)}return ht.colorSpaceToWorking(this,r),this}setStyle(e,t=Kn){function i(s){s!==void 0&&parseFloat(s)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kn){const i=v_[e.toLowerCase()];return i!==void 0?this.setHex(i,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}copyLinearToSRGB(e){return this.r=uo(e.r),this.g=uo(e.g),this.b=uo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kn){return ht.workingToColorSpace(yn.copy(this),e),Math.round(at(yn.r*255,0,255))*65536+Math.round(at(yn.g*255,0,255))*256+Math.round(at(yn.b*255,0,255))}getHexString(e=Kn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(yn.copy(this),t);const i=yn.r,r=yn.g,s=yn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const c=(a+o)/2;if(a===o)l=0,u=0;else{const d=o-a;switch(u=c<=.5?d/(o+a):d/(2-o-a),o){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=Kn){ht.workingToColorSpace(yn.copy(this),e);const t=yn.r,i=yn.g,r=yn.b;return e!==Kn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(gr),this.setHSL(gr.h+e,gr.s+t,gr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(gr),e.getHSL(Cl);const i=sh(gr.h,Cl.h,t),r=sh(gr.s,Cl.s,t),s=sh(gr.l,Cl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new He;He.NAMES=v_;class Bp{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new He(e),this.density=t}clone(){return new Bp(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Hp extends Yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const _i=new z,qi=new z,dh=new z,$i=new z,Is=new z,Ds=new z,k0=new z,ph=new z,mh=new z,gh=new z,vh=new It,xh=new It,_h=new It;class Ei{constructor(e=new z,t=new z,i=new z){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),_i.subVectors(e,t),r.cross(_i);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){_i.subVectors(r,t),qi.subVectors(i,t),dh.subVectors(e,t);const o=_i.dot(_i),a=_i.dot(qi),l=_i.dot(dh),u=qi.dot(qi),c=qi.dot(dh),d=o*u-a*a;if(d===0)return s.set(0,0,0),null;const h=1/d,p=(u*l-a*c)*h,v=(o*c-a*l)*h;return s.set(1-p-v,v,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,$i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,$i.x),l.addScaledVector(o,$i.y),l.addScaledVector(a,$i.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return vh.setScalar(0),xh.setScalar(0),_h.setScalar(0),vh.fromBufferAttribute(e,t),xh.fromBufferAttribute(e,i),_h.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(vh,s.x),o.addScaledVector(xh,s.y),o.addScaledVector(_h,s.z),o}static isFrontFacing(e,t,i,r){return _i.subVectors(i,t),qi.subVectors(e,t),_i.cross(qi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),_i.cross(qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ei.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ei.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Ei.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Ei.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ei.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Is.subVectors(r,i),Ds.subVectors(s,i),ph.subVectors(e,i);const l=Is.dot(ph),u=Ds.dot(ph);if(l<=0&&u<=0)return t.copy(i);mh.subVectors(e,r);const c=Is.dot(mh),d=Ds.dot(mh);if(c>=0&&d<=c)return t.copy(r);const h=l*d-c*u;if(h<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),t.copy(i).addScaledVector(Is,o);gh.subVectors(e,s);const p=Is.dot(gh),v=Ds.dot(gh);if(v>=0&&p<=v)return t.copy(s);const y=p*u-l*v;if(y<=0&&u>=0&&v<=0)return a=u/(u-v),t.copy(i).addScaledVector(Ds,a);const g=c*v-p*d;if(g<=0&&d-c>=0&&p-v>=0)return k0.subVectors(s,r),a=(d-c)/(d-c+(p-v)),t.copy(r).addScaledVector(k0,a);const f=1/(g+y+h);return o=y*f,a=h*f,t.copy(i).addScaledVector(Is,o).addScaledVector(Ds,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Zr{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,yi):yi.fromBufferAttribute(s,o),yi.applyMatrix4(e.matrixWorld),this.expandByPoint(yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),bl.copy(i.boundingBox)),bl.applyMatrix4(e.matrixWorld),this.union(bl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,yi),yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Go),Pl.subVectors(this.max,Go),Us.subVectors(e.a,Go),Fs.subVectors(e.b,Go),Os.subVectors(e.c,Go),vr.subVectors(Fs,Us),xr.subVectors(Os,Fs),jr.subVectors(Us,Os);let t=[0,-vr.z,vr.y,0,-xr.z,xr.y,0,-jr.z,jr.y,vr.z,0,-vr.x,xr.z,0,-xr.x,jr.z,0,-jr.x,-vr.y,vr.x,0,-xr.y,xr.x,0,-jr.y,jr.x,0];return!yh(t,Us,Fs,Os,Pl)||(t=[1,0,0,0,1,0,0,0,1],!yh(t,Us,Fs,Os,Pl))?!1:(Ll.crossVectors(vr,xr),t=[Ll.x,Ll.y,Ll.z],yh(t,Us,Fs,Os,Pl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ki[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ki[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ki[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ki[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ki[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ki[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ki[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ki[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ki),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ki=[new z,new z,new z,new z,new z,new z,new z,new z],yi=new z,bl=new Zr,Us=new z,Fs=new z,Os=new z,vr=new z,xr=new z,jr=new z,Go=new z,Pl=new z,Ll=new z,es=new z;function yh(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){es.fromArray(n,s);const a=r.x*Math.abs(es.x)+r.y*Math.abs(es.y)+r.z*Math.abs(es.z),l=e.dot(es),u=t.dot(es),c=i.dot(es);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const Wt=new z,Nl=new de;let D1=0;class fn extends Ts{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:D1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=f1,this.updateRanges=[],this.gpuType=Ti,this.version=0,this._normalizationScale=e!==void 0?zp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Nl.fromBufferAttribute(this,t),Nl.applyMatrix3(e),this.setXY(t,Nl.x,Nl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):_1(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):y1(e,this.array)}}class x_ extends fn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class __ extends fn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class it extends fn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const U1=new Zr,Vo=new z,Mh=new z;class bo{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):U1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vo.subVectors(e,this.center);const t=Vo.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Vo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vo.copy(e.center).add(Mh)),this.expandByPoint(Vo.copy(e.center).sub(Mh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let F1=0;const si=new _t,Sh=new Yt,zs=new z,qn=new Zr,Wo=new Zr,en=new z;class Pt extends Ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:F1++}),this.uuid=Co(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(d1(e)?__:x_)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new et().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,t,i){return si.makeTranslation(e,t,i),this.applyMatrix4(si),this}scale(e,t,i){return si.makeScale(e,t,i),this.applyMatrix4(si),this}lookAt(e){return Sh.lookAt(e),Sh.updateMatrix(),this.applyMatrix4(Sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new it(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];qn.setFromBufferAttribute(s),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){const i=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];Wo.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(qn.min,Wo.min),qn.expandByPoint(en),en.addVectors(qn.max,Wo.max),qn.expandByPoint(en)):(qn.expandByPoint(Wo.min),qn.expandByPoint(Wo.max))}qn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)en.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(en));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)en.fromBufferAttribute(a,u),l&&(zs.fromBufferAttribute(e,u),en.add(zs)),r=Math.max(r,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new fn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let I=0;I<i.count;I++)a[I]=new z,l[I]=new z;const c=new z,d=new z,h=new z,p=new de,v=new de,y=new de,g=new z,f=new z;function m(I,R,b){u[I]=u[R]=u[b]=1,c.fromBufferAttribute(i,I),d.fromBufferAttribute(i,R),h.fromBufferAttribute(i,b),p.fromBufferAttribute(s,I),v.fromBufferAttribute(s,R),y.fromBufferAttribute(s,b),d.sub(c),h.sub(c),v.sub(p),y.sub(p);const N=1/(v.x*y.y-y.x*v.y);isFinite(N)&&(g.copy(d).multiplyScalar(y.y).addScaledVector(h,-v.y).multiplyScalar(N),f.copy(h).multiplyScalar(v.x).addScaledVector(d,-y.x).multiplyScalar(N),a[I].add(g),a[R].add(g),a[b].add(g),l[I].add(f),l[R].add(f),l[b].add(f))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let I=0,R=x.length;I<R;++I){const b=x[I],N=b.start,L=b.count;for(let C=N,D=N+L;C<D;C+=3)m(e.getX(C+0),e.getX(C+1),e.getX(C+2))}const M=new z,E=new z,w=new z,_=new z;function S(I){w.fromBufferAttribute(r,I),_.copy(w);const R=a[I];M.copy(R),M.sub(w.multiplyScalar(w.dot(R))).normalize(),E.crossVectors(_,R);const N=E.dot(l[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,N)}for(let I=0,R=i.count;I<R;++I)u[I]&&S(I);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new fn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);const r=new z,s=new z,o=new z,a=new z,l=new z,u=new z,c=new z,d=new z;if(e)for(let h=0,p=e.count;h<p;h+=3){const v=e.getX(h+0),y=e.getX(h+1),g=e.getX(h+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),c.subVectors(o,s),d.subVectors(r,s),c.cross(d),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,y),u.fromBufferAttribute(i,g),a.add(c),l.add(c),u.add(c),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,u.x,u.y,u.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),c.subVectors(o,s),d.subVectors(r,s),c.cross(d),i.setXYZ(h+0,c.x,c.y,c.z),i.setXYZ(h+1,c.x,c.y,c.z),i.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,d=a.normalized,h=new u.constructor(l.length*c);let p=0,v=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*c;for(let f=0;f<c;f++)h[v++]=u[p++]}return new fn(h,c,d)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Pt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);t.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let c=0,d=u.length;c<d;c++){const h=u[c],p=e(h,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let d=0,h=u.length;d<h;d++){const p=u[d];c.push(p.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(t))}const s=e.morphAttributes;for(const u in s){const c=[],d=s[u];for(let h=0,p=d.length;h<p;h++)c.push(d[h].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const d=o[u];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const wh=new z,O1=new z,z1=new et;class wr{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=wh.subVectors(i,t).cross(O1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(wh),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||z1.getNormalMatrix(e),r=this.coplanarPoint(wh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let k1=0;class fr extends Ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:k1++}),this.uuid=Co(),this.name="",this.type="Material",this.blending=va,this.side=_s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=n_,this.blendDst=i_,this.blendEquation=Gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=za,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=o1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ih,this.stencilZFail=ih,this.stencilZPass=ih,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new wr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new de().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Zi=new z,Eh=new z,Il=new z,Dl=new z;class y_{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Eh.copy(e).add(t).multiplyScalar(.5),Il.copy(t).sub(e).normalize(),Dl.copy(this.origin).sub(Eh);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Il),a=Dl.dot(this.direction),l=-Dl.dot(Il),u=Dl.lengthSq(),c=Math.abs(1-o*o);let d,h,p,v;if(c>0)if(d=o*l-a,h=o*a-l,v=s*c,d>=0)if(h>=-v)if(h<=v){const y=1/c;d*=y,h*=y,p=d*(d+o*h+2*a)+h*(o*d+h+2*l)+u}else h=s,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+u;else h=-s,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+u;else h<=-v?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+h*(h+2*l)+u):h<=v?(d=0,h=Math.min(Math.max(-s,-l),s),p=h*(h+2*l)+u):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+h*(h+2*l)+u);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),p=-d*d+h*(h+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Eh).addScaledVector(Il,h),p}intersectSphere(e,t){if(e.radius<0)return null;Zi.subVectors(e.center,this.origin);const i=Zi.dot(this.direction),r=Zi.dot(Zi)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const u=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,h=this.origin;return u>=0?(i=(e.min.x-h.x)*u,r=(e.max.x-h.x)*u):(i=(e.max.x-h.x)*u,r=(e.min.x-h.x)*u),c>=0?(s=(e.min.y-h.y)*c,o=(e.max.y-h.y)*c):(s=(e.max.y-h.y)*c,o=(e.min.y-h.y)*c),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,d=e.x-o.x,h=e.y-o.y,p=e.z-o.z,v=t.x-o.x,y=t.y-o.y,g=t.z-o.z,f=i.x-o.x,m=i.y-o.y,x=i.z-o.z,M=Math.abs(l),E=Math.abs(u),w=Math.abs(c);let _,S,I,R,b,N,L,C,D,G,O,V;if(M>=E&&M>=w?(I=l,N=d,D=v,V=f,l>=0?(_=u,S=c,R=h,b=p,L=y,C=g,G=m,O=x):(_=c,S=u,R=p,b=h,L=g,C=y,G=x,O=m)):E>=w?(I=u,N=h,D=y,V=m,u>=0?(_=c,S=l,R=p,b=d,L=g,C=v,G=x,O=f):(_=l,S=c,R=d,b=p,L=v,C=g,G=f,O=x)):(I=c,N=p,D=g,V=x,c>=0?(_=l,S=u,R=d,b=h,L=v,C=y,G=f,O=m):(_=u,S=l,R=h,b=d,L=y,C=v,G=m,O=f)),I===0)return null;const B=_/I,X=S/I,$=1/I,le=R-B*N,be=b-X*N,ee=L-B*D,me=C-X*D,Ee=G-B*V,we=O-X*V,ge=Ee*me-we*ee,Fe=le*we-be*Ee,ot=ee*be-me*le;if(r){if(ge<0||Fe<0||ot<0)return null}else if((ge<0||Fe<0||ot<0)&&(ge>0||Fe>0||ot>0))return null;const Ye=ge+Fe+ot;if(Ye===0)return null;const Je=$*(ge*N+Fe*D+ot*V);return(Ye>0?Je<0:Je>0)?null:this.at(Je/Ye,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class cr extends fr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const B0=new _t,ts=new y_,Ul=new bo,H0=new z,Fl=new z,Ol=new z,zl=new z,Th=new z,kl=new z,G0=new z,Bl=new z;class Ft extends Yt{constructor(e=new Pt,t=new cr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){kl.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=a[l],d=s[l];c!==0&&(Th.fromBufferAttribute(d,e),o?kl.addScaledVector(Th,c):kl.addScaledVector(Th.sub(t),c))}t.add(kl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ul.copy(i.boundingSphere),Ul.applyMatrix4(s),ts.copy(e.ray).recast(e.near),!(Ul.containsPoint(ts.origin)===!1&&(ts.intersectSphere(Ul,H0)===null||ts.origin.distanceToSquared(H0)>(e.far-e.near)**2))&&(B0.copy(s).invert(),ts.copy(e.ray).applyMatrix4(B0),!(i.boundingBox!==null&&ts.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ts)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,d=s.attributes.normal,h=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,y=h.length;v<y;v++){const g=h[v],f=o[g.materialIndex],m=Math.max(g.start,p.start),x=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let M=m,E=x;M<E;M+=3){const w=a.getX(M),_=a.getX(M+1),S=a.getX(M+2);r=Hl(this,f,e,i,u,c,d,w,_,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const v=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let g=v,f=y;g<f;g+=3){const m=a.getX(g),x=a.getX(g+1),M=a.getX(g+2);r=Hl(this,o,e,i,u,c,d,m,x,M),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,y=h.length;v<y;v++){const g=h[v],f=o[g.materialIndex],m=Math.max(g.start,p.start),x=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let M=m,E=x;M<E;M+=3){const w=M,_=M+1,S=M+2;r=Hl(this,f,e,i,u,c,d,w,_,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const v=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=v,f=y;g<f;g+=3){const m=g,x=g+1,M=g+2;r=Hl(this,o,e,i,u,c,d,m,x,M),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function B1(n,e,t,i,r,s,o,a){let l;if(e.side===Nn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===_s,a),l===null)return null;Bl.copy(a),Bl.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(Bl);return u<t.near||u>t.far?null:{distance:u,point:Bl.clone(),object:n}}function Hl(n,e,t,i,r,s,o,a,l,u){n.getVertexPosition(a,Fl),n.getVertexPosition(l,Ol),n.getVertexPosition(u,zl);const c=B1(n,e,t,i,Fl,Ol,zl,G0);if(c){const d=new z;Ei.getBarycoord(G0,Fl,Ol,zl,d),r&&(c.uv=Ei.getInterpolatedAttribute(r,a,l,u,d,new de)),s&&(c.uv1=Ei.getInterpolatedAttribute(s,a,l,u,d,new de)),o&&(c.normal=Ei.getInterpolatedAttribute(o,a,l,u,d,new z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const h={a,b:l,c:u,normal:new z,materialIndex:0};Ei.getNormal(Fl,Ol,zl,h.normal),c.face=h,c.barycoord=d}return c}class M_ extends hn{constructor(e=null,t=1,i=1,r,s,o,a,l,u=un,c=un,d,h){super(null,o,a,l,u,c,r,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class V0 extends fn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ks=new _t,W0=new _t,Gl=[],X0=new Zr,H1=new _t,Xo=new Ft,Yo=new bo;class Md extends Ft{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new V0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,H1)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ks),X0.copy(e.boundingBox).applyMatrix4(ks),this.boundingBox.union(X0)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ks),Yo.copy(e.boundingSphere).applyMatrix4(ks),this.boundingSphere.union(Yo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Xo.geometry=this.geometry,Xo.material=this.material,Xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yo.copy(this.boundingSphere),Yo.applyMatrix4(i),e.ray.intersectsSphere(Yo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ks),W0.multiplyMatrices(i,ks),Xo.matrixWorld=W0,Xo.raycast(e,Gl);for(let o=0,a=Gl.length;o<a;o++){const l=Gl[o];l.instanceId=s,l.object=this,t.push(l)}Gl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new V0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new M_(new Float32Array(r*this.count),r,this.count,Dp,Ti));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ns=new bo,G1=new de(.5,.5),Vl=new z;class Va{constructor(e=new wr,t=new wr,i=new wr,r=new wr,s=new wr,o=new wr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ai,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],c=s[4],d=s[5],h=s[6],p=s[7],v=s[8],y=s[9],g=s[10],f=s[11],m=s[12],x=s[13],M=s[14],E=s[15];if(r[0].setComponents(u-o,p-c,f-v,E-m).normalize(),r[1].setComponents(u+o,p+c,f+v,E+m).normalize(),r[2].setComponents(u+a,p+d,f+y,E+x).normalize(),r[3].setComponents(u-a,p-d,f-y,E-x).normalize(),i)r[4].setComponents(l,h,g,M).normalize(),r[5].setComponents(u-l,p-h,f-g,E-M).normalize();else if(r[4].setComponents(u-l,p-h,f-g,E-M).normalize(),t===Ai)r[5].setComponents(u+l,p+h,f+g,E+M).normalize();else if(t===Ga)r[5].setComponents(l,h,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(e){ns.center.set(0,0,0);const t=G1.distanceTo(e.center);return ns.radius=.7071067811865476+t,ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Vl.x=r.normal.x>0?e.max.x:e.min.x,Vl.y=r.normal.y>0?e.max.y:e.min.y,Vl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Vl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Y0=new _t;class Gp{constructor(){this.coordinateSystem=Ai,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];Y0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Va),i[r].setFromProjectionMatrix(Y0,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Va),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new Gp().copy(this)}}class V1 extends fr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const q0=new _t,Sd=new y_,Wl=new bo,Xl=new z;class W1 extends Yt{constructor(e=new Pt,t=new V1){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wl.copy(i.boundingSphere),Wl.applyMatrix4(r),Wl.radius+=s,e.ray.intersectsSphere(Wl)===!1)return;q0.copy(r).invert(),Sd.copy(e.ray).applyMatrix4(q0);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,d=i.attributes.position;if(u!==null){const h=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let v=h,y=p;v<y;v++){const g=u.getX(v);Xl.fromBufferAttribute(d,g),$0(Xl,g,l,r,e,t,this)}}else{const h=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let v=h,y=p;v<y;v++)Xl.fromBufferAttribute(d,v),$0(Xl,v,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function $0(n,e,t,i,r,s,o){const a=Sd.distanceSqToPoint(n);if(a<t){const l=new z;Sd.closestPointToPoint(n,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class S_ extends hn{constructor(e=[],t=xo,i,r,s,o,a,l,u,c){super(e,t,i,r,s,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class X1 extends hn{constructor(e,t,i,r,s,o,a,l,u){super(e,t,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Mo extends hn{constructor(e,t,i=Gi,r,s,o,a=un,l=un,u,c=Xr,d=1){if(c!==Xr&&c!==Nr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:d};super(h,r,s,o,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new kp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class w_ extends Mo{constructor(e,t=Gi,i=xo,r,s,o=un,a=un,l,u=Xr){const c={width:e,height:e,depth:1},d=[c,c,c,c,c,c];super(e,e,t,i,r,s,o,a,l,u),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class E_ extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ms extends Pt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],c=[],d=[];let h=0,p=0;v("z","y","x",-1,-1,i,t,e,o,s,0),v("z","y","x",1,-1,i,t,-e,o,s,1),v("x","z","y",1,1,e,i,t,r,o,2),v("x","z","y",1,-1,e,i,-t,r,o,3),v("x","y","z",1,-1,e,t,i,r,s,4),v("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(d,2));function v(y,g,f,m,x,M,E,w,_,S,I){const R=M/_,b=E/S,N=M/2,L=E/2,C=w/2,D=_+1,G=S+1;let O=0,V=0;const B=new z;for(let X=0;X<G;X++){const $=X*b-L;for(let le=0;le<D;le++){const be=le*R-N;B[y]=be*m,B[g]=$*x,B[f]=C,u.push(B.x,B.y,B.z),B[y]=0,B[g]=0,B[f]=w>0?1:-1,c.push(B.x,B.y,B.z),d.push(le/_),d.push(1-X/S),O+=1}}for(let X=0;X<S;X++)for(let $=0;$<_;$++){const le=h+$+D*X,be=h+$+D*(X+1),ee=h+($+1)+D*(X+1),me=h+($+1)+D*X;l.push(le,be,me),l.push(be,ee,me),V+=6}a.addGroup(p,V,I),p+=V,h+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ms(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ic extends Pt{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],u=[],c=t/2,d=Math.PI/2*e,h=t,p=2*d+h,v=i*2+s,y=r+1,g=new z,f=new z;for(let m=0;m<=v;m++){let x=0,M=0,E=0,w=0;if(m<=i){const I=m/i,R=I*Math.PI/2;M=-c-e*Math.cos(R),E=e*Math.sin(R),w=-e*Math.cos(R),x=I*d}else if(m<=i+s){const I=(m-i)/s;M=-c+I*t,E=e,w=0,x=d+I*h}else{const I=(m-i-s)/i,R=I*Math.PI/2;M=c+e*Math.sin(R),E=e*Math.cos(R),w=e*Math.sin(R),x=d+h+I*d}const _=Math.max(0,Math.min(1,x/p));let S=0;m===0?S=.5/r:m===v&&(S=-.5/r);for(let I=0;I<=r;I++){const R=I/r,b=R*Math.PI*2,N=Math.sin(b),L=Math.cos(b);f.x=-E*L,f.y=M,f.z=E*N,a.push(f.x,f.y,f.z),g.set(-E*L,w,E*N),g.normalize(),l.push(g.x,g.y,g.z),u.push(R+S,_)}if(m>0){const I=(m-1)*y;for(let R=0;R<r;R++){const b=I+R,N=I+R+1,L=m*y+R,C=m*y+R+1;o.push(b,N,L),o.push(N,C,L)}}}this.setIndex(o),this.setAttribute("position",new it(a,3)),this.setAttribute("normal",new it(l,3)),this.setAttribute("uv",new it(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ic(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class rl extends Pt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],o=[],a=[],l=[],u=new z,c=new de;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){const p=i+d/t*r;u.x=e*Math.cos(p),u.y=e*Math.sin(p),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[h]/e+1)/2,c.y=(o[h+1]/e+1)/2,l.push(c.x,c.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new it(o,3)),this.setAttribute("normal",new it(a,3)),this.setAttribute("uv",new it(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Hr extends Pt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const c=[],d=[],h=[],p=[];let v=0;const y=[],g=i/2;let f=0;m(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new it(d,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(p,2));function m(){const M=new z,E=new z;let w=0;const _=(t-e)/i;for(let S=0;S<=s;S++){const I=[],R=S/s,b=R*(t-e)+e;for(let N=0;N<=r;N++){const L=N/r,C=L*l+a,D=Math.sin(C),G=Math.cos(C);E.x=b*D,E.y=-R*i+g,E.z=b*G,d.push(E.x,E.y,E.z),M.set(D,_,G).normalize(),h.push(M.x,M.y,M.z),p.push(L,1-R),I.push(v++)}y.push(I)}for(let S=0;S<r;S++)for(let I=0;I<s;I++){const R=y[I][S],b=y[I+1][S],N=y[I+1][S+1],L=y[I][S+1];(e>0||I!==0)&&(c.push(R,b,L),w+=3),(t>0||I!==s-1)&&(c.push(b,N,L),w+=3)}u.addGroup(f,w,0),f+=w}function x(M){const E=v,w=new de,_=new z;let S=0;const I=M===!0?e:t,R=M===!0?1:-1;for(let N=1;N<=r;N++)d.push(0,g*R,0),h.push(0,R,0),p.push(.5,.5),v++;const b=v;for(let N=0;N<=r;N++){const C=N/r*l+a,D=Math.cos(C),G=Math.sin(C);_.x=I*G,_.y=g*R,_.z=I*D,d.push(_.x,_.y,_.z),h.push(0,R,0),w.x=D*.5+.5,w.y=G*.5*R+.5,p.push(w.x,w.y),v++}for(let N=0;N<r;N++){const L=E+N,C=b+N;M===!0?c.push(C,C+1,L):c.push(C+1,C,L),S+=3}u.addGroup(f,S,M===!0?1:2),f+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hr(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Wa extends Hr{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Wa(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Vi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let o;t?o=t:o=e*i[s-1];let a=0,l=s-1,u;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),u=i[r]-o,u<0)a=r+1;else if(u>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const c=i[r],h=i[r+1]-c,p=(o-c)/h;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new de:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new z,r=[],s=[],o=[],a=new z,l=new _t;for(let p=0;p<=e;p++){const v=p/e;r[p]=this.getTangentAt(v,new z)}s[0]=new z,o[0]=new z;let u=Number.MAX_VALUE;const c=Math.abs(r[0].x),d=Math.abs(r[0].y),h=Math.abs(r[0].z);c<=u&&(u=c,i.set(1,0,0)),d<=u&&(u=d,i.set(0,1,0)),h<=u&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos(at(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,v))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(at(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let v=1;v<=e;v++)s[v].applyMatrix4(l.makeRotationAxis(r[v],p*v)),o[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Vp extends Vi{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new de){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=l-this.aX,p=u-this.aY;l=h*c-p*d+this.aX,u=h*d+p*c+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Y1 extends Vp{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Wp(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,u){r(o,a,u*(a-s),u*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,u,c,d){let h=(o-s)/u-(a-s)/(u+c)+(a-o)/c,p=(a-o)/c-(l-o)/(c+d)+(l-a)/d;h*=c,p*=c,r(o,a,h,p)},calc:function(s){const o=s*s,a=o*s;return n+e*s+t*o+i*a}}}const K0=new z,Z0=new z,Ah=new Wp,Rh=new Wp,Ch=new Wp;class Xp extends Vi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new z){const i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let u,c;this.closed||a>0?u=r[(a-1)%s]:(Z0.subVectors(r[0],r[1]).add(r[0]),u=Z0);const d=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?c=r[(a+2)%s]:(K0.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=K0),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let v=Math.pow(u.distanceToSquared(d),p),y=Math.pow(d.distanceToSquared(h),p),g=Math.pow(h.distanceToSquared(c),p);y<1e-4&&(y=1),v<1e-4&&(v=y),g<1e-4&&(g=y),Ah.initNonuniformCatmullRom(u.x,d.x,h.x,c.x,v,y,g),Rh.initNonuniformCatmullRom(u.y,d.y,h.y,c.y,v,y,g),Ch.initNonuniformCatmullRom(u.z,d.z,h.z,c.z,v,y,g)}else this.curveType==="catmullrom"&&(Ah.initCatmullRom(u.x,d.x,h.x,c.x,this.tension),Rh.initCatmullRom(u.y,d.y,h.y,c.y,this.tension),Ch.initCatmullRom(u.z,d.z,h.z,c.z,this.tension));return i.set(Ah.calc(l),Rh.calc(l),Ch.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new z().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function J0(n,e,t,i,r){const s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function q1(n,e){const t=1-n;return t*t*e}function $1(n,e){return 2*(1-n)*n*e}function K1(n,e){return n*n*e}function xa(n,e,t,i){return q1(n,e)+$1(n,t)+K1(n,i)}function Z1(n,e){const t=1-n;return t*t*t*e}function J1(n,e){const t=1-n;return 3*t*t*n*e}function Q1(n,e){return 3*(1-n)*n*n*e}function j1(n,e){return n*n*n*e}function _a(n,e,t,i,r){return Z1(n,e)+J1(n,t)+Q1(n,i)+j1(n,r)}class T_ extends Vi{constructor(e=new de,t=new de,i=new de,r=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new de){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(_a(e,r.x,s.x,o.x,a.x),_a(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ew extends Vi{constructor(e=new z,t=new z,i=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new z){const i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(_a(e,r.x,s.x,o.x,a.x),_a(e,r.y,s.y,o.y,a.y),_a(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class A_ extends Vi{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class tw extends Vi{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class R_ extends Vi{constructor(e=new de,t=new de,i=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new de){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(xa(e,r.x,s.x,o.x),xa(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class C_ extends Vi{constructor(e=new z,t=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new z){const i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(xa(e,r.x,s.x,o.x),xa(e,r.y,s.y,o.y),xa(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class b_ extends Vi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){const i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],u=r[o],c=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return i.set(J0(a,l.x,u.x,c.x,d.x),J0(a,l.y,u.y,c.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new de().fromArray(r))}return this}}var rc=Object.freeze({__proto__:null,ArcCurve:Y1,CatmullRomCurve3:Xp,CubicBezierCurve:T_,CubicBezierCurve3:ew,EllipseCurve:Vp,LineCurve:A_,LineCurve3:tw,QuadraticBezierCurve:R_,QuadraticBezierCurve3:C_,SplineCurve:b_});class nw extends Vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rc[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const o=r[s]-i,a=this.curves[s],l=a.getLength(),u=l===0?0:1-o/l;return a.getPointAt(u,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let u=0;u<l.length;u++){const c=l[u];i&&i.equals(c)||(t.push(c),i=c)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new rc[r.type]().fromJSON(r))}return this.cacheLengths=null,this}}class Q0 extends nw{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new A_(this.currentPoint.clone(),new de(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new R_(this.currentPoint.clone(),new de(e,t),new de(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){const a=new T_(this.currentPoint.clone(),new de(e,t),new de(i,r),new de(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new b_(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){const u=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+u,t+c,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){const u=new Vp(e,t,i,r,s,o,a,l);if(this.curves.length>0){const d=u.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(u);const c=u.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Yp extends Q0{constructor(e){super(e),this.uuid=Co(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new Q0().fromJSON(r))}return this}}function iw(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=P_(n,0,r,t,!0);const o=[];if(!s||s.next===s.prev)return o;let a,l,u;if(i&&(s=lw(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let c=a,d=l;for(let h=t;h<r;h+=t){const p=n[h],v=n[h+1];p<a&&(a=p),v<l&&(l=v),p>c&&(c=p),v>d&&(d=v)}u=Math.max(c-a,d-l),u=u!==0?32767/u:0}return Xa(s,o,t,a,l,u,0),o}function P_(n,e,t,i,r){let s;if(r===_w(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=j0(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=j0(o/i|0,n[o],n[o+1],s);return s&&So(s,s.next)&&(qa(s),s=s.next),s}function Ss(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(So(t,t.next)||Dt(t.prev,t,t.next)===0)){if(qa(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Xa(n,e,t,i,r,s,o){if(!n)return;!o&&s&&dw(n,i,r,s);let a=n;for(;n.prev!==n.next;){const l=n.prev,u=n.next;if(s?sw(n,i,r,s):rw(n)){e.push(l.i,n.i,u.i),qa(n),n=u.next,a=u.next;continue}if(n=u,n===a){o?o===1?(n=ow(Ss(n),e),Xa(n,e,t,i,r,s,2)):o===2&&aw(n,e,t,i,r,s):Xa(Ss(n),e,t,i,r,s,1);break}}}function rw(n){const e=n.prev,t=n,i=n.next;if(Dt(e,t,i)>=0)return!1;const r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,u=i.y,c=Math.min(r,s,o),d=Math.min(a,l,u),h=Math.max(r,s,o),p=Math.max(a,l,u);let v=i.next;for(;v!==e;){if(v.x>=c&&v.x<=h&&v.y>=d&&v.y<=p&&ra(r,a,s,l,o,u,v.x,v.y)&&Dt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function sw(n,e,t,i){const r=n.prev,s=n,o=n.next;if(Dt(r,s,o)>=0)return!1;const a=r.x,l=s.x,u=o.x,c=r.y,d=s.y,h=o.y,p=Math.min(a,l,u),v=Math.min(c,d,h),y=Math.max(a,l,u),g=Math.max(c,d,h),f=wd(p,v,e,t,i),m=wd(y,g,e,t,i);let x=n.prevZ,M=n.nextZ;for(;x&&x.z>=f&&M&&M.z<=m;){if(x.x>=p&&x.x<=y&&x.y>=v&&x.y<=g&&x!==r&&x!==o&&ra(a,c,l,d,u,h,x.x,x.y)&&Dt(x.prev,x,x.next)>=0||(x=x.prevZ,M.x>=p&&M.x<=y&&M.y>=v&&M.y<=g&&M!==r&&M!==o&&ra(a,c,l,d,u,h,M.x,M.y)&&Dt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;x&&x.z>=f;){if(x.x>=p&&x.x<=y&&x.y>=v&&x.y<=g&&x!==r&&x!==o&&ra(a,c,l,d,u,h,x.x,x.y)&&Dt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;M&&M.z<=m;){if(M.x>=p&&M.x<=y&&M.y>=v&&M.y<=g&&M!==r&&M!==o&&ra(a,c,l,d,u,h,M.x,M.y)&&Dt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function ow(n,e){let t=n;do{const i=t.prev,r=t.next.next;!So(i,r)&&N_(i,t,t.next,r)&&Ya(i,r)&&Ya(r,i)&&(e.push(i.i,t.i,r.i),qa(t),qa(t.next),t=n=r),t=t.next}while(t!==n);return Ss(t)}function aw(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&gw(o,a)){let l=I_(o,a);o=Ss(o,o.next),l=Ss(l,l.next),Xa(o,e,t,i,r,s,0),Xa(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function lw(n,e,t,i){const r=[];for(let s=0,o=e.length;s<o;s++){const a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,u=P_(n,a,l,i,!1);u===u.next&&(u.steiner=!0),r.push(mw(u))}r.sort(uw);for(let s=0;s<r.length;s++)t=cw(r[s],t);return t}function uw(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function cw(n,e){const t=hw(n,e);if(!t)return e;const i=I_(t,n);return Ss(i,i.next),Ss(t,t.next)}function hw(n,e){let t=e;const i=n.x,r=n.y;let s=-1/0,o;if(So(n,t))return t;do{if(So(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>s&&(s=d,o=t.x<t.next.x?t:t.next,d===i))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,u=o.y;let c=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&L_(r<u?i:s,r,l,u,r<u?s:i,r,t.x,t.y)){const d=Math.abs(r-t.y)/(i-t.x);Ya(t,n)&&(d<c||d===c&&(t.x>o.x||t.x===o.x&&fw(o,t)))&&(o=t,c=d)}t=t.next}while(t!==a);return o}function fw(n,e){return Dt(n.prev,n,e.prev)<0&&Dt(e.next,n,n.next)<0}function dw(n,e,t,i){let r=n;do r.z===0&&(r.z=wd(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,pw(r)}function pw(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let u=0;u<t&&(a++,o=o.nextZ,!!o);u++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function wd(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function mw(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function L_(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function ra(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&L_(n,e,t,i,r,s,o,a)}function gw(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!vw(n,e)&&(Ya(n,e)&&Ya(e,n)&&xw(n,e)&&(Dt(n.prev,n,e.prev)||Dt(n,e.prev,e))||So(n,e)&&Dt(n.prev,n,n.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function So(n,e){return n.x===e.x&&n.y===e.y}function N_(n,e,t,i){const r=ql(Dt(n,e,t)),s=ql(Dt(n,e,i)),o=ql(Dt(t,i,n)),a=ql(Dt(t,i,e));return!!(r!==s&&o!==a||r===0&&Yl(n,t,e)||s===0&&Yl(n,i,e)||o===0&&Yl(t,n,i)||a===0&&Yl(t,e,i))}function Yl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ql(n){return n>0?1:n<0?-1:0}function vw(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&N_(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ya(n,e){return Dt(n.prev,n,n.next)<0?Dt(n,e,n.next)>=0&&Dt(n,n.prev,e)>=0:Dt(n,e,n.prev)<0||Dt(n,n.next,e)<0}function xw(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function I_(n,e){const t=Ed(n.i,n.x,n.y),i=Ed(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function j0(n,e,t,i){const r=Ed(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function qa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ed(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _w(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}class yw{static triangulate(e,t,i=2){return iw(e,t,i)}}class to{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return to.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];eg(e),tg(i,e);let o=e.length;t.forEach(eg);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,tg(i,t[l]);const a=yw.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}}function eg(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function tg(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Ec extends Pt{constructor(e=new Yp([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){const u=e[a];o(u)}this.setAttribute("position",new it(r,3)),this.setAttribute("uv",new it(s,2)),this.computeVertexNormals();function o(a){const l=[],u=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const f=t.extrudePath,m=t.UVGenerator!==void 0?t.UVGenerator:Mw;let x,M=!1,E,w,_,S;if(f){x=f.getSpacedPoints(c),M=!0,h=!1;const se=f.isCatmullRomCurve3?f.closed:!1;E=f.computeFrenetFrames(c,se),w=new z,_=new z,S=new z}h||(g=0,p=0,v=0,y=0);const I=a.extractPoints(u);let R=I.shape;const b=I.holes;if(!to.isClockWise(R)){R=R.reverse();for(let se=0,W=b.length;se<W;se++){const K=b[se];to.isClockWise(K)&&(b[se]=K.reverse())}}function L(se){const K=10000000000000001e-36;let J=se[0];for(let ue=1;ue<=se.length;ue++){const Ue=ue%se.length,Te=se[Ue],Qe=Te.x-J.x,Ze=Te.y-J.y,oe=Qe*Qe+Ze*Ze,U=Math.max(Math.abs(Te.x),Math.abs(Te.y),Math.abs(J.x),Math.abs(J.y)),$e=K*U*U;if(oe<=$e){se.splice(Ue,1),ue--;continue}J=Te}}L(R),b.forEach(L);const C=b.length,D=R;for(let se=0;se<C;se++){const W=b[se];R=R.concat(W)}function G(se,W,K){return W||gt("ExtrudeGeometry: vec does not exist"),se.clone().addScaledVector(W,K)}const O=R.length;function V(se,W,K){let J,ue,Ue;const Te=se.x-W.x,Qe=se.y-W.y,Ze=K.x-se.x,oe=K.y-se.y,U=Te*Te+Qe*Qe,$e=Te*oe-Qe*Ze;if(Math.abs($e)>Number.EPSILON){const Ge=Math.sqrt(U),Ve=Math.sqrt(Ze*Ze+oe*oe),ve=W.x-Qe/Ge,ft=W.y+Te/Ge,De=K.x-oe/Ve,Ke=K.y+Ze/Ve,P=((De-ve)*oe-(Ke-ft)*Ze)/(Te*oe-Qe*Ze);J=ve+Te*P-se.x,ue=ft+Qe*P-se.y;const T=J*J+ue*ue;if(T<=2)return new de(J,ue);Ue=Math.sqrt(T/2)}else{let Ge=!1;Te>Number.EPSILON?Ze>Number.EPSILON&&(Ge=!0):Te<-Number.EPSILON?Ze<-Number.EPSILON&&(Ge=!0):Math.sign(Qe)===Math.sign(oe)&&(Ge=!0),Ge?(J=-Qe,ue=Te,Ue=Math.sqrt(U)):(J=Te,ue=Qe,Ue=Math.sqrt(U/2))}return new de(J/Ue,ue/Ue)}const B=[];for(let se=0,W=D.length,K=W-1,J=se+1;se<W;se++,K++,J++)K===W&&(K=0),J===W&&(J=0),B[se]=V(D[se],D[K],D[J]);const X=[];let $,le=B.concat();for(let se=0,W=C;se<W;se++){const K=b[se];$=[];for(let J=0,ue=K.length,Ue=ue-1,Te=J+1;J<ue;J++,Ue++,Te++)Ue===ue&&(Ue=0),Te===ue&&(Te=0),$[J]=V(K[J],K[Ue],K[Te]);X.push($),le=le.concat($)}let be;if(g===0)be=to.triangulateShape(D,b);else{const se=[],W=[];for(let K=0;K<g;K++){const J=K/g,ue=p*Math.cos(J*Math.PI/2),Ue=v*Math.sin(J*Math.PI/2)+y;for(let Te=0,Qe=D.length;Te<Qe;Te++){const Ze=G(D[Te],B[Te],Ue);Fe(Ze.x,Ze.y,-ue),J===0&&se.push(Ze)}for(let Te=0,Qe=C;Te<Qe;Te++){const Ze=b[Te];$=X[Te];const oe=[];for(let U=0,$e=Ze.length;U<$e;U++){const Ge=G(Ze[U],$[U],Ue);Fe(Ge.x,Ge.y,-ue),J===0&&oe.push(Ge)}J===0&&W.push(oe)}}be=to.triangulateShape(se,W)}const ee=be.length,me=v+y;for(let se=0;se<O;se++){const W=h?G(R[se],le[se],me):R[se];M?(_.copy(E.normals[0]).multiplyScalar(W.x),w.copy(E.binormals[0]).multiplyScalar(W.y),S.copy(x[0]).add(_).add(w),Fe(S.x,S.y,S.z)):Fe(W.x,W.y,0)}for(let se=1;se<=c;se++)for(let W=0;W<O;W++){const K=h?G(R[W],le[W],me):R[W];M?(_.copy(E.normals[se]).multiplyScalar(K.x),w.copy(E.binormals[se]).multiplyScalar(K.y),S.copy(x[se]).add(_).add(w),Fe(S.x,S.y,S.z)):Fe(K.x,K.y,d/c*se)}for(let se=g-1;se>=0;se--){const W=se/g,K=p*Math.cos(W*Math.PI/2),J=v*Math.sin(W*Math.PI/2)+y;for(let ue=0,Ue=D.length;ue<Ue;ue++){const Te=G(D[ue],B[ue],J);Fe(Te.x,Te.y,d+K)}for(let ue=0,Ue=b.length;ue<Ue;ue++){const Te=b[ue];$=X[ue];for(let Qe=0,Ze=Te.length;Qe<Ze;Qe++){const oe=G(Te[Qe],$[Qe],J);M?Fe(oe.x,oe.y+x[c-1].y,x[c-1].x+K):Fe(oe.x,oe.y,d+K)}}}Ee(),we();function Ee(){const se=r.length/3;if(h){let W=0,K=O*W;for(let J=0;J<ee;J++){const ue=be[J];ot(ue[2]+K,ue[1]+K,ue[0]+K)}W=c+g*2,K=O*W;for(let J=0;J<ee;J++){const ue=be[J];ot(ue[0]+K,ue[1]+K,ue[2]+K)}}else{for(let W=0;W<ee;W++){const K=be[W];ot(K[2],K[1],K[0])}for(let W=0;W<ee;W++){const K=be[W];ot(K[0]+O*c,K[1]+O*c,K[2]+O*c)}}i.addGroup(se,r.length/3-se,0)}function we(){const se=r.length/3;let W=0;ge(D,W),W+=D.length;for(let K=0,J=b.length;K<J;K++){const ue=b[K];ge(ue,W),W+=ue.length}i.addGroup(se,r.length/3-se,1)}function ge(se,W){let K=se.length;for(;--K>=0;){const J=K;let ue=K-1;ue<0&&(ue=se.length-1);for(let Ue=0,Te=c+g*2;Ue<Te;Ue++){const Qe=O*Ue,Ze=O*(Ue+1),oe=W+J+Qe,U=W+ue+Qe,$e=W+ue+Ze,Ge=W+J+Ze;Ye(oe,U,$e,Ge)}}}function Fe(se,W,K){l.push(se),l.push(W),l.push(K)}function ot(se,W,K){Je(se),Je(W),Je(K);const J=r.length/3,ue=m.generateTopUV(i,r,J-3,J-2,J-1);ze(ue[0]),ze(ue[1]),ze(ue[2])}function Ye(se,W,K,J){Je(se),Je(W),Je(J),Je(W),Je(K),Je(J);const ue=r.length/3,Ue=m.generateSideWallUV(i,r,ue-6,ue-3,ue-2,ue-1);ze(Ue[0]),ze(Ue[1]),ze(Ue[3]),ze(Ue[1]),ze(Ue[2]),ze(Ue[3])}function Je(se){r.push(l[se*3+0]),r.push(l[se*3+1]),r.push(l[se*3+2])}function ze(se){s.push(se.x),s.push(se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Sw(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,o=e.shapes.length;s<o;s++){const a=t[e.shapes[s]];i.push(a)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new rc[r.type]().fromJSON(r)),new Ec(i,e.options)}}const Mw={generateTopUV:function(n,e,t,i,r){const s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],u=e[r*3],c=e[r*3+1];return[new de(s,o),new de(a,l),new de(u,c)]},generateSideWallUV:function(n,e,t,i,r,s){const o=e[t*3],a=e[t*3+1],l=e[t*3+2],u=e[i*3],c=e[i*3+1],d=e[i*3+2],h=e[r*3],p=e[r*3+1],v=e[r*3+2],y=e[s*3],g=e[s*3+1],f=e[s*3+2];return Math.abs(a-c)<Math.abs(o-u)?[new de(o,1-l),new de(u,1-d),new de(h,1-v),new de(y,1-f)]:[new de(a,1-l),new de(c,1-d),new de(p,1-v),new de(g,1-f)]}};function Sw(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class qp extends Pt{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=at(r,0,Math.PI*2);const s=[],o=[],a=[],l=[],u=[],c=1/t,d=new z,h=new de,p=new z,v=new z,y=new z;let g=0,f=0;for(let m=0;m<=e.length-1;m++)switch(m){case 0:g=e[m+1].x-e[m].x,f=e[m+1].y-e[m].y,p.x=f*1,p.y=-g,p.z=f*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:g=e[m+1].x-e[m].x,f=e[m+1].y-e[m].y,p.x=f*1,p.y=-g,p.z=f*0,v.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(v)}for(let m=0;m<=t;m++){const x=i+m*c*r,M=Math.sin(x),E=Math.cos(x);for(let w=0;w<=e.length-1;w++){d.x=e[w].x*M,d.y=e[w].y,d.z=e[w].x*E,o.push(d.x,d.y,d.z),h.x=m/t,h.y=w/(e.length-1),a.push(h.x,h.y);const _=l[3*w+0]*M,S=l[3*w+1],I=l[3*w+0]*E;u.push(_,S,I)}}for(let m=0;m<t;m++)for(let x=0;x<e.length-1;x++){const M=x+m*e.length,E=M,w=M+e.length,_=M+e.length+1,S=M+1;s.push(E,w,S),s.push(_,S,w)}this.setIndex(s),this.setAttribute("position",new it(o,3)),this.setAttribute("uv",new it(a,2)),this.setAttribute("normal",new it(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qp(e.points,e.segments,e.phiStart,e.phiLength)}}class Yr extends Pt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),u=a+1,c=l+1,d=e/a,h=t/l,p=[],v=[],y=[],g=[];for(let f=0;f<c;f++){const m=f*h-o;for(let x=0;x<u;x++){const M=x*d-s;v.push(M,-m,0),y.push(0,0,1),g.push(x/a),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let m=0;m<a;m++){const x=m+u*f,M=m+u*(f+1),E=m+1+u*(f+1),w=m+1+u*f;p.push(x,M,w),p.push(M,E,w)}this.setIndex(p),this.setAttribute("position",new it(v,3)),this.setAttribute("normal",new it(y,3)),this.setAttribute("uv",new it(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yr(e.width,e.height,e.widthSegments,e.heightSegments)}}class $p extends Pt{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],u=[],c=[];let d=e;const h=(t-e)/r,p=new z,v=new de;for(let y=0;y<=r;y++){for(let g=0;g<=i;g++){const f=s+g/i*o;p.x=d*Math.cos(f),p.y=d*Math.sin(f),l.push(p.x,p.y,p.z),u.push(0,0,1),v.x=(p.x/t+1)/2,v.y=(p.y/t+1)/2,c.push(v.x,v.y)}d+=h}for(let y=0;y<r;y++){const g=y*(i+1);for(let f=0;f<i;f++){const m=f+g,x=m,M=m+i+1,E=m+i+2,w=m+1;a.push(x,M,w),a.push(M,E,w)}}this.setIndex(a),this.setAttribute("position",new it(l,3)),this.setAttribute("normal",new it(u,3)),this.setAttribute("uv",new it(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $p(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class bn extends Pt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const c=[],d=new z,h=new z,p=[],v=[],y=[],g=[];for(let f=0;f<=i;f++){const m=[],x=f/i,M=o+x*a,E=e*Math.cos(M),w=Math.sqrt(e*e-E*E);let _=0;f===0&&o===0?_=.5/t:f===i&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){const I=S/t,R=r+I*s;d.x=-w*Math.cos(R),d.y=E,d.z=w*Math.sin(R),v.push(d.x,d.y,d.z),h.copy(d).normalize(),y.push(h.x,h.y,h.z),g.push(I+_,1-x),m.push(u++)}c.push(m)}for(let f=0;f<i;f++)for(let m=0;m<t;m++){const x=c[f][m+1],M=c[f][m],E=c[f+1][m],w=c[f+1][m+1];(f!==0||o>0)&&p.push(x,M,w),(f!==i-1||l<Math.PI)&&p.push(M,E,w)}this.setIndex(p),this.setAttribute("position",new it(v,3)),this.setAttribute("normal",new it(y,3)),this.setAttribute("uv",new it(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ya extends Pt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],c=[],d=[],h=new z,p=new z,v=new z;for(let y=0;y<=i;y++){const g=o+y/i*a;for(let f=0;f<=r;f++){const m=f/r*s;p.x=(e+t*Math.cos(g))*Math.cos(m),p.y=(e+t*Math.cos(g))*Math.sin(m),p.z=t*Math.sin(g),u.push(p.x,p.y,p.z),h.x=e*Math.cos(m),h.y=e*Math.sin(m),v.subVectors(p,h).normalize(),c.push(v.x,v.y,v.z),d.push(f/r),d.push(y/i)}}for(let y=1;y<=i;y++)for(let g=1;g<=r;g++){const f=(r+1)*y+g-1,m=(r+1)*(y-1)+g-1,x=(r+1)*(y-1)+g,M=(r+1)*y+g;l.push(f,m,M),l.push(m,x,M)}this.setIndex(l),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(c,3)),this.setAttribute("uv",new it(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ya(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Kp extends Pt{constructor(e=new C_(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new z,l=new z,u=new de;let c=new z;const d=[],h=[],p=[],v=[];y(),this.setIndex(v),this.setAttribute("position",new it(d,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(p,2));function y(){for(let x=0;x<t;x++)g(x);g(s===!1?t:0),m(),f()}function g(x){c=e.getPointAt(x/t,c);const M=o.normals[x],E=o.binormals[x];for(let w=0;w<=r;w++){const _=w/r*Math.PI*2,S=Math.sin(_),I=-Math.cos(_);l.x=I*M.x+S*E.x,l.y=I*M.y+S*E.y,l.z=I*M.z+S*E.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=c.x+i*l.x,a.y=c.y+i*l.y,a.z=c.z+i*l.z,d.push(a.x,a.y,a.z)}}function f(){for(let x=1;x<=t;x++)for(let M=1;M<=r;M++){const E=(r+1)*(x-1)+(M-1),w=(r+1)*x+(M-1),_=(r+1)*x+M,S=(r+1)*(x-1)+M;v.push(E,w,S),v.push(w,_,S)}}function m(){for(let x=0;x<=t;x++)for(let M=0;M<=r;M++)u.x=x/t,u.y=M/r,p.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Kp(new rc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function wo(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(ng(r))r.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(ng(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Rn(n){const e={};for(let t=0;t<n.length;t++){const i=wo(n[t]);for(const r in i)e[r]=i[r]}return e}function ng(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ww(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function D_(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}const $a={clone:wo,merge:Rn};var Ew=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pn extends fr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ew,this.fragmentShader=Tw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wo(e.uniforms),this.uniformsGroups=ww(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new He().setHex(r.value);break;case"v2":this.uniforms[i].value=new de().fromArray(r.value);break;case"v3":this.uniforms[i].value=new z().fromArray(r.value);break;case"v4":this.uniforms[i].value=new It().fromArray(r.value);break;case"m3":this.uniforms[i].value=new et().fromArray(r.value);break;case"m4":this.uniforms[i].value=new _t().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class U_ extends Pn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Kt extends fr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Aw extends fr{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new He(16777215),this.specular=new He(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=Sc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ig extends fr{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new He(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class Rw extends fr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=Sc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class F_ extends fr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=i1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Cw extends fr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class sl extends Yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class O_ extends sl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const bh=new _t,rg=new z,sg=new z;class Zp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Va,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;rg.setFromMatrixPosition(e.matrixWorld),t.position.copy(rg),sg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){bh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(bh,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===Ga||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),t.multiply(bh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const $l=new z,Kl=new As,Ii=new z;class z_ extends Yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose($l,Kl,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($l,Kl,Ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose($l,Kl,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($l,Kl,Ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const _r=new z,og=new de,ag=new de;class zn extends z_{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=nc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(rh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nc*2*Math.atan(Math.tan(rh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){_r.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_r.x,_r.y).multiplyScalar(-e/_r.z),_r.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_r.x,_r.y).multiplyScalar(-e/_r.z)}getViewSize(e,t){return this.getViewBounds(e,og,ag),t.subVectors(ag,og)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(rh*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class bw extends Zp{constructor(){super(new zn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=nc*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Pw extends sl{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new bw}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Lw extends Zp{constructor(){super(new zn(90,1,.5,500)),this.isPointLightShadow=!0}}class Tc extends sl{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Lw}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Jp extends z_{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Nw extends Zp{constructor(){super(new Jp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Td extends sl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yt.DEFAULT_UP),this.updateMatrix(),this.target=new Yt,this.shadow=new Nw}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Bs=-90,Hs=1;class Ad extends Yt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new zn(Bs,Hs,e,t);r.layers=this.layers,this.add(r);const s=new zn(Bs,Hs,e,t);s.layers=this.layers,this.add(s);const o=new zn(Bs,Hs,e,t);o.layers=this.layers,this.add(o);const a=new zn(Bs,Hs,e,t);a.layers=this.layers,this.add(a);const l=new zn(Bs,Hs,e,t);l.layers=this.layers,this.add(l);const u=new zn(Bs,Hs,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const u of t)this.remove(u);if(e===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ga)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,c]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(d,h,p),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class Iw extends zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Dw{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Uw.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Uw(){this._document.hidden===!1&&this.reset()}function lg(n,e,t,i){const r=Fw(i);switch(t){case u_:return n*e;case Dp:return n*e/r.components*r.byteLength;case Up:return n*e/r.components*r.byteLength;case ys:return n*e*2/r.components*r.byteLength;case Fp:return n*e*2/r.components*r.byteLength;case c_:return n*e*3/r.components*r.byteLength;case ki:return n*e*4/r.components*r.byteLength;case Op:return n*e*4/r.components*r.byteLength;case xu:case _u:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case yu:case Mu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yf:case $f:return Math.max(n,16)*Math.max(e,8)/4;case Xf:case qf:return Math.max(n,8)*Math.max(e,8)/2;case Kf:case Zf:case Qf:case jf:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Jf:case Ju:case ed:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case td:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case id:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case rd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case sd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case od:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ad:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ld:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ud:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case cd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case hd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case fd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case dd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case pd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case md:case gd:case vd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case xd:case _d:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Qu:case yd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Fw(n){switch(n){case Qn:case s_:return{byteLength:1,components:1};case Ha:case o_:case In:return{byteLength:2,components:1};case Np:case Ip:return{byteLength:2,components:4};case Gi:case Lp:case Ti:return{byteLength:4,components:1};case a_:case l_:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ep}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ep);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function k_(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Ow(n){const e=new WeakMap;function t(a,l){const u=a.array,c=a.usage,d=u.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,u,c),a.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,u){const c=l.array,d=l.updateRanges;if(n.bindBuffer(u,a),d.length===0)n.bufferSubData(u,0,c);else{d.sort((p,v)=>p.start-v.start);let h=0;for(let p=1;p<d.length;p++){const v=d[h],y=d[p];y.start<=v.start+v.count+1?v.count=Math.max(v.count,y.start+y.count-v.start):(++h,d[h]=y)}d.length=h+1;for(let p=0,v=d.length;p<v;p++){const y=d[p];n.bufferSubData(u,y.start*c.BYTES_PER_ELEMENT,c,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var zw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kw=`#ifdef USE_ALPHAHASH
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
#endif`,Bw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ww=`#ifdef USE_AOMAP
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
#endif`,Xw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yw=`#ifdef USE_BATCHING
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
#endif`,qw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$w=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jw=`#ifdef USE_IRIDESCENCE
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
#endif`,Qw=`#ifdef USE_BUMPMAP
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
#endif`,jw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,eE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,iE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,oE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,aE=`#define PI 3.141592653589793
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
} // validated`,lE=`vec3 transformedNormal = objectNormal;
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
#endif`,uE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dE="gl_FragColor = linearToOutputTexel( gl_FragColor );",pE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mE=`#ifdef USE_ENVMAP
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
#endif`,gE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vE=`#ifdef USE_ENVMAP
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
#endif`,xE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_E=`#ifdef USE_ENVMAP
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
#endif`,yE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ME=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,SE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,EE=`#ifdef USE_GRADIENTMAP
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
}`,TE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,AE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,RE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,CE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,bE=`#ifdef USE_ENVMAP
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
#endif`,PE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,LE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,NE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,IE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,DE=`PhysicalMaterial material;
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
#endif`,UE=`uniform sampler2D dfgLUT;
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
}`,FE=`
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
#endif`,OE=`#if defined( RE_IndirectDiffuse )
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
#endif`,zE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,BE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,HE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,GE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,VE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,WE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,XE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,YE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qE=`#if defined( USE_POINTS_UV )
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
#endif`,$E=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,KE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ZE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,JE=`#if defined( USE_MORPHCOLORS )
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
#endif`,QE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jE=`#ifdef USE_MORPHTARGETS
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
#endif`,eT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,iT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,oT=`#ifdef USE_NORMALMAP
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
#endif`,aT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,uT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_T=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,MT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ST=`float getShadowMask() {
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
}`,wT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ET=`#ifdef USE_SKINNING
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
#endif`,TT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,AT=`#ifdef USE_SKINNING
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
#endif`,RT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,CT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,PT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,LT=`#ifdef USE_TRANSMISSION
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
#endif`,NT=`#ifdef USE_TRANSMISSION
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
#endif`,IT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,DT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,UT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,FT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const OT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zT=`uniform sampler2D t2D;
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
}`,kT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,BT=`uniform float backgroundBlurriness;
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
}`,HT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,GT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,VT=`#include <common>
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
}`,WT=`#if DEPTH_PACKING == 3200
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
}`,XT=`#define DISTANCE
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
}`,YT=`#define DISTANCE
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
}`,qT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$T=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,KT=`uniform float scale;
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
}`,ZT=`uniform vec3 diffuse;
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
}`,JT=`#include <common>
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
}`,QT=`uniform vec3 diffuse;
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
}`,jT=`#define LAMBERT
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
}`,eA=`#define LAMBERT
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
}`,tA=`#define MATCAP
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
}`,nA=`#define MATCAP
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
}`,iA=`#define NORMAL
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
}`,rA=`#define NORMAL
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
}`,sA=`#define PHONG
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
}`,oA=`#define PHONG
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
}`,aA=`#define STANDARD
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
}`,lA=`#define STANDARD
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
}`,uA=`#define TOON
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
}`,cA=`#define TOON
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
}`,hA=`uniform float size;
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
}`,fA=`uniform vec3 diffuse;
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
}`,dA=`#include <common>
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
}`,pA=`uniform vec3 color;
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
}`,mA=`uniform float rotation;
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
}`,gA=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:zw,alphahash_pars_fragment:kw,alphamap_fragment:Bw,alphamap_pars_fragment:Hw,alphatest_fragment:Gw,alphatest_pars_fragment:Vw,aomap_fragment:Ww,aomap_pars_fragment:Xw,batching_pars_vertex:Yw,batching_vertex:qw,begin_vertex:$w,beginnormal_vertex:Kw,bsdfs:Zw,iridescence_fragment:Jw,bumpmap_pars_fragment:Qw,clipping_planes_fragment:jw,clipping_planes_pars_fragment:eE,clipping_planes_pars_vertex:tE,clipping_planes_vertex:nE,color_fragment:iE,color_pars_fragment:rE,color_pars_vertex:sE,color_vertex:oE,common:aE,defaultnormal_vertex:lE,displacementmap_pars_vertex:uE,displacementmap_vertex:cE,emissivemap_fragment:hE,emissivemap_pars_fragment:fE,colorspace_fragment:dE,colorspace_pars_fragment:pE,envmap_fragment:mE,envmap_common_pars_fragment:gE,envmap_pars_fragment:vE,envmap_pars_vertex:xE,envmap_physical_pars_fragment:bE,envmap_vertex:_E,fog_vertex:yE,fog_pars_vertex:ME,fog_fragment:SE,fog_pars_fragment:wE,gradientmap_pars_fragment:EE,lightmap_pars_fragment:TE,lights_lambert_fragment:AE,lights_lambert_pars_fragment:RE,lights_pars_begin:CE,lights_toon_fragment:PE,lights_toon_pars_fragment:LE,lights_phong_fragment:NE,lights_phong_pars_fragment:IE,lights_physical_fragment:DE,lights_physical_pars_fragment:UE,lights_fragment_begin:FE,lights_fragment_maps:OE,lights_fragment_end:zE,lightprobes_pars_fragment:kE,logdepthbuf_fragment:BE,logdepthbuf_pars_fragment:HE,logdepthbuf_pars_vertex:GE,logdepthbuf_vertex:VE,map_fragment:WE,map_pars_fragment:XE,map_particle_fragment:YE,map_particle_pars_fragment:qE,metalnessmap_fragment:$E,metalnessmap_pars_fragment:KE,morphinstance_vertex:ZE,morphcolor_vertex:JE,morphnormal_vertex:QE,morphtarget_pars_vertex:jE,morphtarget_vertex:eT,normal_fragment_begin:tT,normal_fragment_maps:nT,normal_pars_fragment:iT,normal_pars_vertex:rT,normal_vertex:sT,normalmap_pars_fragment:oT,clearcoat_normal_fragment_begin:aT,clearcoat_normal_fragment_maps:lT,clearcoat_pars_fragment:uT,iridescence_pars_fragment:cT,opaque_fragment:hT,packing:fT,premultiplied_alpha_fragment:dT,project_vertex:pT,dithering_fragment:mT,dithering_pars_fragment:gT,roughnessmap_fragment:vT,roughnessmap_pars_fragment:xT,shadowmap_pars_fragment:_T,shadowmap_pars_vertex:yT,shadowmap_vertex:MT,shadowmask_pars_fragment:ST,skinbase_vertex:wT,skinning_pars_vertex:ET,skinning_vertex:TT,skinnormal_vertex:AT,specularmap_fragment:RT,specularmap_pars_fragment:CT,tonemapping_fragment:bT,tonemapping_pars_fragment:PT,transmission_fragment:LT,transmission_pars_fragment:NT,uv_pars_fragment:IT,uv_pars_vertex:DT,uv_vertex:UT,worldpos_vertex:FT,background_vert:OT,background_frag:zT,backgroundCube_vert:kT,backgroundCube_frag:BT,cube_vert:HT,cube_frag:GT,depth_vert:VT,depth_frag:WT,distance_vert:XT,distance_frag:YT,equirect_vert:qT,equirect_frag:$T,linedashed_vert:KT,linedashed_frag:ZT,meshbasic_vert:JT,meshbasic_frag:QT,meshlambert_vert:jT,meshlambert_frag:eA,meshmatcap_vert:tA,meshmatcap_frag:nA,meshnormal_vert:iA,meshnormal_frag:rA,meshphong_vert:sA,meshphong_frag:oA,meshphysical_vert:aA,meshphysical_frag:lA,meshtoon_vert:uA,meshtoon_frag:cA,points_vert:hA,points_frag:fA,shadow_vert:dA,shadow_frag:pA,sprite_vert:mA,sprite_frag:gA},Ne={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Oi={basic:{uniforms:Rn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:Rn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:Rn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:Rn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:Rn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new He(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:Rn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:Rn([Ne.points,Ne.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:Rn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:Rn([Ne.common,Ne.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:Rn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:Rn([Ne.sprite,Ne.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:Rn([Ne.common,Ne.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:Rn([Ne.lights,Ne.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Oi.physical={uniforms:Rn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};const Zl={r:0,b:0,g:0},vA=new _t,B_=new et;B_.set(-1,0,0,0,1,0,0,0,1);function xA(n,e,t,i,r,s){const o=new He(0);let a=r===!0?0:1,l,u,c=null,d=0,h=null;function p(m){let x=m.isScene===!0?m.background:null;if(x&&x.isTexture){const M=m.backgroundBlurriness>0;x=e.get(x,M)}return x}function v(m){let x=!1;const M=p(m);M===null?g(o,a):M&&M.isColor&&(g(M,1),x=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||x)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(m,x){const M=p(x);M&&M.isCubeTexture?(u===void 0&&(u=new Ft(new Ms(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:wo(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=M,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(vA.makeRotationFromEuler(x.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(B_),u.material.toneMapped=ht.getTransfer(M.colorSpace)!==xt,(c!==M||d!==M.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,c=M,d=M.version,h=n.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Ft(new Yr(2,2),new Pn({name:"BackgroundMaterial",uniforms:wo(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:_s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ht.getTransfer(M.colorSpace)!==xt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(c!==M||d!==M.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,c=M,d=M.version,h=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function g(m,x){m.getRGB(Zl,D_(n)),t.buffers.color.setClear(Zl.r,Zl.g,Zl.b,x,s)}function f(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(m,x=1){o.set(m),a=x,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(m){a=m,g(o,a)},render:v,addToRenderList:y,dispose:f}}function _A(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,o=!1;function a(b,N,L,C,D){let G=!1;const O=d(b,C,L,N);s!==O&&(s=O,u(s.object)),G=p(b,C,L,D),G&&v(b,C,L,D),D!==null&&e.update(D,n.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,M(b,N,L,C),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return n.createVertexArray()}function u(b){return n.bindVertexArray(b)}function c(b){return n.deleteVertexArray(b)}function d(b,N,L,C){const D=C.wireframe===!0;let G=i[N.id];G===void 0&&(G={},i[N.id]=G);const O=b.isInstancedMesh===!0?b.id:0;let V=G[O];V===void 0&&(V={},G[O]=V);let B=V[L.id];B===void 0&&(B={},V[L.id]=B);let X=B[D];return X===void 0&&(X=h(l()),B[D]=X),X}function h(b){const N=[],L=[],C=[];for(let D=0;D<t;D++)N[D]=0,L[D]=0,C[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:L,attributeDivisors:C,object:b,attributes:{},index:null}}function p(b,N,L,C){const D=s.attributes,G=N.attributes;let O=0;const V=L.getAttributes();for(const B in V)if(V[B].location>=0){const $=D[B];let le=G[B];if(le===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(le=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(le=b.instanceColor)),$===void 0||$.attribute!==le||le&&$.data!==le.data)return!0;O++}return s.attributesNum!==O||s.index!==C}function v(b,N,L,C){const D={},G=N.attributes;let O=0;const V=L.getAttributes();for(const B in V)if(V[B].location>=0){let $=G[B];$===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&($=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&($=b.instanceColor));const le={};le.attribute=$,$&&$.data&&(le.data=$.data),D[B]=le,O++}s.attributes=D,s.attributesNum=O,s.index=C}function y(){const b=s.newAttributes;for(let N=0,L=b.length;N<L;N++)b[N]=0}function g(b){f(b,0)}function f(b,N){const L=s.newAttributes,C=s.enabledAttributes,D=s.attributeDivisors;L[b]=1,C[b]===0&&(n.enableVertexAttribArray(b),C[b]=1),D[b]!==N&&(n.vertexAttribDivisor(b,N),D[b]=N)}function m(){const b=s.newAttributes,N=s.enabledAttributes;for(let L=0,C=N.length;L<C;L++)N[L]!==b[L]&&(n.disableVertexAttribArray(L),N[L]=0)}function x(b,N,L,C,D,G,O){O===!0?n.vertexAttribIPointer(b,N,L,D,G):n.vertexAttribPointer(b,N,L,C,D,G)}function M(b,N,L,C){y();const D=C.attributes,G=L.getAttributes(),O=N.defaultAttributeValues;for(const V in G){const B=G[V];if(B.location>=0){let X=D[V];if(X===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(X=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(X=b.instanceColor)),X!==void 0){const $=X.normalized,le=X.itemSize,be=e.get(X);if(be===void 0)continue;const ee=be.buffer,me=be.type,Ee=be.bytesPerElement,we=me===n.INT||me===n.UNSIGNED_INT||X.gpuType===Lp;if(X.isInterleavedBufferAttribute){const ge=X.data,Fe=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,ot=X.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let Ye=0;Ye<B.locationSize;Ye++)f(B.location+Ye,ge.meshPerAttribute);b.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Ye=0;Ye<B.locationSize;Ye++)g(B.location+Ye);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let Ye=0;Ye<B.locationSize;Ye++)x(B.location+Ye,le/B.locationSize,me,$,Fe*Ee,(ot+le/B.locationSize*Ye)*Ee,we)}else{if(X.isInstancedBufferAttribute){for(let ge=0;ge<B.locationSize;ge++)f(B.location+ge,X.meshPerAttribute);b.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ge=0;ge<B.locationSize;ge++)g(B.location+ge);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let ge=0;ge<B.locationSize;ge++)x(B.location+ge,le/B.locationSize,me,$,le*Ee,le/B.locationSize*ge*Ee,we)}}else if(O!==void 0){const $=O[V];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(B.location,$);break;case 3:n.vertexAttrib3fv(B.location,$);break;case 4:n.vertexAttrib4fv(B.location,$);break;default:n.vertexAttrib1fv(B.location,$)}}}}m()}function E(){I();for(const b in i){const N=i[b];for(const L in N){const C=N[L];for(const D in C){const G=C[D];for(const O in G)c(G[O].object),delete G[O];delete C[D]}}delete i[b]}}function w(b){if(i[b.id]===void 0)return;const N=i[b.id];for(const L in N){const C=N[L];for(const D in C){const G=C[D];for(const O in G)c(G[O].object),delete G[O];delete C[D]}}delete i[b.id]}function _(b){for(const N in i){const L=i[N];for(const C in L){const D=L[C];if(D[b.id]===void 0)continue;const G=D[b.id];for(const O in G)c(G[O].object),delete G[O];delete D[b.id]}}}function S(b){for(const N in i){const L=i[N],C=b.isInstancedMesh===!0?b.id:0,D=L[C];if(D!==void 0){for(const G in D){const O=D[G];for(const V in O)c(O[V].object),delete O[V];delete D[G]}delete L[C],Object.keys(L).length===0&&delete i[N]}}}function I(){R(),o=!0,s!==r&&(s=r,u(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:I,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:g,disableUnusedAttributes:m}}function yA(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),t.update(u,i,c))}function a(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let h=0;for(let p=0;p<c;p++)h+=u[p];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function MA(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(_){return!(_!==ki&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){const S=_===In&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Qn&&_!==Ti&&!S&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const c=l(u);c!==u&&(je("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:v,maxTextureSize:y,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:m,maxVaryings:x,maxFragmentUniforms:M,maxSamples:E,samples:w}}function SA(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new wr,a=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const p=d.length!==0||h||i!==0||r;return r=h,i=d.length,p},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=c(d,h,0)},this.setState=function(d,h,p){const v=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,f=n.get(d);if(!r||v===null||v.length===0||s&&!g)s?c(null):u();else{const m=s?0:i,x=m*4;let M=f.clippingState||null;l.value=M,M=c(v,h,x,p);for(let E=0;E!==x;++E)M[E]=t[E];f.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=m}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(d,h,p,v){const y=d!==null?d.length:0;let g=null;if(y!==0){if(g=l.value,v!==!0||g===null){const f=p+y*4,m=h.matrixWorldInverse;a.getNormalMatrix(m),(g===null||g.length<f)&&(g=new Float32Array(f));for(let x=0,M=p;x!==y;++x,M+=4)o.copy(d[x]).applyMatrix4(m,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}class Qp extends Dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new S_(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ms(5,5,5),s=new Pn({name:"CubemapFromEquirect",uniforms:wo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nn,blending:ds});s.uniforms.tEquirect.value=t;const o=new Ft(r,s),a=t.minFilter;return t.minFilter===Lr&&(t.minFilter=Bn),new Ad(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const ug=256,wA=3,EA=20,H_=256,G_=16,TA=3,AA=new z,RA=new He;class Ka{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ad(1,10,null),this._boxMesh=new Ft(new Ms(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:a=AA}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,v=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(RA));const g=new Ad(i,r,c);return g.position.copy(a),g.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=v,e.background=y,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ug,x1(e))}_fromTexture(e,t){e.mapping===xo||e.mapping===ka?this._setSize(e.image.length===0?ug:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=cg(e,!1,!1),i=Math.log2(e)-wA;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=cg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===xo||e.mapping===ka?(this._cubemapMaterial===null&&(this._cubemapMaterial=fg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=CA(),this._integrationMaterial=bA());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/G_);for(let o=0;o<=i;o++){const a=Ka.lodToRoughness(o,i);if(o>i-TA)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(t)+.5*Math.log2(6/(H_*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=PA());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function cg(n,e,t){return new Qp(n,{minFilter:Lr,generateMipmaps:e,type:In,colorSpace:ju,depthBuffer:t})}function ol(n,e,t){return new Pn({name:n,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:Nn,blending:ds,depthTest:!1,depthWrite:!1})}function CA(){return ol("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${H_}u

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
	`)}function bA(){return ol("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:G_}},`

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
	`)}function PA(){return ol("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${EA}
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
	`)}function hg(){return ol("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function fg(){return ol("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function LA(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,p=!1){return h==null?null:p?o(h):s(h)}function s(h){if(h&&h.isTexture){const p=h.mapping;if(p===eh||p===th)if(e.has(h)){const v=e.get(h).texture;return a(v,h.mapping)}else{const v=h.image;if(v&&v.height>0){const y=new Qp(v.height);return y.fromEquirectangularTexture(n,h),e.set(h,y),h.addEventListener("dispose",u),a(y.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const p=h.mapping,v=p===eh||p===th,y=p===xo||p===ka;if(v||y){let g=t.get(h);const f=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return i===null&&(i=new Ka(n)),g=v?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{const m=h.image;return v&&m&&m.height>0||y&&m&&l(m)?(i===null&&(i=new Ka(n)),g=v?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",c),g.texture):null}}}return h}function a(h,p){return p===eh?h.mapping=xo:p===th&&(h.mapping=ka),h}function l(h){let p=0;const v=6;for(let y=0;y<v;y++)h[y]!==void 0&&p++;return p===v}function u(h){const p=h.target;p.removeEventListener("dispose",u);const v=e.get(p);v!==void 0&&(e.delete(p),v.dispose())}function c(h){const p=h.target;p.removeEventListener("dispose",c);const v=t.get(p);v!==void 0&&(t.delete(p),v.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function NA(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&wu("WebGLRenderer: "+i+" extension not supported."),r}}}function IA(n,e,t,i){const r={},s=new WeakMap,o=new FinalizationRegistry(v=>delete r[v]);function a(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(const g in v.attributes)e.remove(v.attributes[g]);v.removeEventListener("dispose",a),delete r[v.id],o.unregister(v);const y=s.get(v);y&&(e.remove(y),s.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function u(v,y){return r[y.id]!==void 0||(y.addEventListener("dispose",a),r[y.id]=new WeakRef(y),o.register(y,y.id,y),t.memory.geometries++),y}function c(v){const y=v.attributes;for(const g in y)e.update(y[g],n.ARRAY_BUFFER)}function d(v){const y=v.index,g=v.attributes.position;let f=0;if(g===void 0)return;const m=y!==null?y.array.length:g.array.length/3-1,x=g.count>=65535?__:x_,M=new x(Math.ceil(m/3)*6,1),E=M.array;if(y!==null){const _=y.array;f=y.version;for(let S=0,I=0;S<m;S+=3){const R=_[S+0],b=_[S+1],N=_[S+2];E[I++]=R,E[I++]=b,E[I++]=b,E[I++]=N,E[I++]=N,E[I++]=R}}else{f=g.version;for(let _=0,S=0;_<m;_+=3){const I=_+0,R=_+1,b=_+2;E[S++]=I,E[S++]=R,E[S++]=R,E[S++]=b,E[S++]=b,E[S++]=I}}M.version=f;const w=s.get(v);w&&e.remove(w),s.set(v,M)}function h(v){const y=s.get(v);if(y){const g=v.index;g!==null&&y.version<g.version&&d(v)}else d(v);return s.get(v)}function p(){for(const v in r){const y=r[v].deref();y!==void 0&&l(y)}}return{get:u,update:c,getWireframeAttribute:h,dispose:p}}function DA(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,h){n.drawElements(i,h,s,d*o),t.update(h,i,1)}function u(d,h,p){p!==0&&(n.drawElementsInstanced(i,h,s,d*o,p),t.update(h,i,p))}function c(d,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,d,0,p);let y=0;for(let g=0;g<p;g++)y+=h[g];t.update(y,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function UA(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:gt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function FA(n,e,t){const i=new WeakMap,r=new It;function s(o,a,l){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=c!==void 0?c.length:0;let h=i.get(a);if(h===void 0||h.count!==d){let R=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",R)};var p=R;h!==void 0&&h.texture.dispose();const v=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;v===!0&&(M=1),y===!0&&(M=2),g===!0&&(M=3);let E=a.attributes.position.count*M,w=1;E>e.maxTextureSize&&(w=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const _=new Float32Array(E*w*4*d),S=new m_(_,E,w,d);S.type=Ti,S.needsUpdate=!0;const I=M*4;for(let b=0;b<d;b++){const N=f[b],L=m[b],C=x[b],D=E*w*4*b;for(let G=0;G<N.count;G++){const O=G*I;v===!0&&(r.fromBufferAttribute(N,G),_[D+O+0]=r.x,_[D+O+1]=r.y,_[D+O+2]=r.z,_[D+O+3]=0),y===!0&&(r.fromBufferAttribute(L,G),_[D+O+4]=r.x,_[D+O+5]=r.y,_[D+O+6]=r.z,_[D+O+7]=0),g===!0&&(r.fromBufferAttribute(C,G),_[D+O+8]=r.x,_[D+O+9]=r.y,_[D+O+10]=r.z,_[D+O+11]=C.itemSize===4?r.w:1)}}h={count:d,texture:S,size:new de(E,w)},i.set(a,h),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let v=0;for(let g=0;g<u.length;g++)v+=u[g];const y=a.morphTargetsRelative?1:1-v;l.getUniforms().setValue(n,"morphTargetBaseInfluence",y),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function OA(n,e,t,i,r){let s=new WeakMap;function o(u){const c=r.render.frame,d=u.geometry,h=e.get(u,d);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const p=u.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return h}function a(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:o,dispose:a}}const zA={[Tp]:"LINEAR_TONE_MAPPING",[Ap]:"REINHARD_TONE_MAPPING",[Rp]:"CINEON_TONE_MAPPING",[wc]:"ACES_FILMIC_TONE_MAPPING",[bp]:"AGX_TONE_MAPPING",[Pp]:"NEUTRAL_TONE_MAPPING",[Cp]:"CUSTOM_TONE_MAPPING"};function kA(n,e,t,i,r,s){const o=new Dn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const c=new Pt;c.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new it([0,2,0,0,2,0],2));const d=new U_({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ft(c,d),p=new Jp(-1,1,1,-1,0,1);let v=null,y=null,g=!1,f,m=null,x=[],M=!1;this.setSize=function(E,w){o.setSize(E,w),a!==null&&a.setSize(E,w),l!==null&&l.setSize(E,w);for(let _=0;_<x.length;_++){const S=x[_];S.setSize&&S.setSize(E,w)}},this.setEffects=function(E){x=E,M=x.length>0&&x[0].isRenderPass===!0;const w=o.width,_=o.height;x.length>0&&a===null&&(a=new Dn(w,_,{type:In,depthBuffer:!1,stencilBuffer:!1}),l=new Dn(w,_,{type:In,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&x.some(I=>I.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&u===null&&(u=new Mo(w,_),s===!0&&(u.format=Nr,u.type=_o)),o.dispose(),o.depthTexture=S?u:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let I=0;I<x.length;I++){const R=x[I];R.setSize&&R.setSize(w,_),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(u)}},this.begin=function(E,w){if(g||E.toneMapping===rr&&x.length===0)return!1;if(m=w,w!==null){const _=w.width,S=w.height;(o.width!==_||o.height!==S)&&this.setSize(_,S)}return M===!1&&E.setRenderTarget(o),f=E.toneMapping,E.toneMapping=rr,!0},this.hasRenderPass=function(){return M},this.end=function(E,w){E.toneMapping=f,g=!0;let _=o,S=a;for(let I=0;I<x.length;I++){const R=x[I];R.enabled!==!1&&(R.render(E,S,_,w),R.needsSwap!==!1&&(_=S,S=S===a?l:a))}if(v!==E.outputColorSpace||y!==E.toneMapping){v=E.outputColorSpace,y=E.toneMapping,d.defines={},ht.getTransfer(v)===xt&&(d.defines.SRGB_TRANSFER="");const I=zA[y];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,E.setRenderTarget(m),E.render(h,p),m=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),d.dispose()}}const V_=new hn,W_=new Mo(1,1),X_=new w_(1),Y_=new m_,q_=new A1,$_=new S_,dg=[],pg=[],mg=new Float32Array(16),gg=new Float32Array(9),vg=new Float32Array(4);function Po(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=dg[r];if(s===void 0&&(s=new Float32Array(r),dg[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Jt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ac(n,e){let t=pg[e];t===void 0&&(t=new Int32Array(e),pg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function BA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function HA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2fv(this.addr,e),Qt(t,e)}}function GA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;n.uniform3fv(this.addr,e),Qt(t,e)}}function VA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4fv(this.addr,e),Qt(t,e)}}function WA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,i))return;vg.set(i),n.uniformMatrix2fv(this.addr,!1,vg),Qt(t,i)}}function XA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,i))return;gg.set(i),n.uniformMatrix3fv(this.addr,!1,gg),Qt(t,i)}}function YA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Jt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(Jt(t,i))return;mg.set(i),n.uniformMatrix4fv(this.addr,!1,mg),Qt(t,i)}}function qA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function $A(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2iv(this.addr,e),Qt(t,e)}}function KA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3iv(this.addr,e),Qt(t,e)}}function ZA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4iv(this.addr,e),Qt(t,e)}}function JA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function QA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;n.uniform2uiv(this.addr,e),Qt(t,e)}}function jA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;n.uniform3uiv(this.addr,e),Qt(t,e)}}function e2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;n.uniform4uiv(this.addr,e),Qt(t,e)}}function Rc(n){return n.version===0&&(n.compareFunction=d_,n.needsUpdate=!0),n}function t2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Rc(W_):s=V_,t.setTexture2D(e||s,r)}function n2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||q_,r)}function i2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Rc(X_):s=$_,t.setTextureCube(e||s,r)}function r2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Y_,r)}function s2(n){switch(n){case 5126:return BA;case 35664:return HA;case 35665:return GA;case 35666:return VA;case 35674:return WA;case 35675:return XA;case 35676:return YA;case 5124:case 35670:return qA;case 35667:case 35671:return $A;case 35668:case 35672:return KA;case 35669:case 35673:return ZA;case 5125:return JA;case 36294:return QA;case 36295:return jA;case 36296:return e2;case 35678:case 36198:case 36298:case 36306:case 35682:return t2;case 35679:case 36299:case 36307:return n2;case 35680:case 36300:case 36308:case 36293:return i2;case 36289:case 36303:case 36311:case 36292:return r2}}function o2(n,e){n.uniform1fv(this.addr,e)}function a2(n,e){const t=Po(e,this.size,2);n.uniform2fv(this.addr,t)}function l2(n,e){const t=Po(e,this.size,3);n.uniform3fv(this.addr,t)}function u2(n,e){const t=Po(e,this.size,4);n.uniform4fv(this.addr,t)}function c2(n,e){const t=Po(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function h2(n,e){const t=Po(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function f2(n,e){const t=Po(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function d2(n,e){n.uniform1iv(this.addr,e)}function p2(n,e){n.uniform2iv(this.addr,e)}function m2(n,e){n.uniform3iv(this.addr,e)}function g2(n,e){n.uniform4iv(this.addr,e)}function v2(n,e){n.uniform1uiv(this.addr,e)}function x2(n,e){n.uniform2uiv(this.addr,e)}function _2(n,e){n.uniform3uiv(this.addr,e)}function y2(n,e){n.uniform4uiv(this.addr,e)}function M2(n,e,t){const i=this.cache,r=e.length,s=Ac(t,r);Jt(i,s)||(n.uniform1iv(this.addr,s),Qt(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Rc(W_):o=V_;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function S2(n,e,t){const i=this.cache,r=e.length,s=Ac(t,r);Jt(i,s)||(n.uniform1iv(this.addr,s),Qt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||q_,s[o])}function w2(n,e,t){const i=this.cache,r=e.length,s=Ac(t,r);Jt(i,s)||(n.uniform1iv(this.addr,s),Qt(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Rc(X_):o=$_;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function E2(n,e,t){const i=this.cache,r=e.length,s=Ac(t,r);Jt(i,s)||(n.uniform1iv(this.addr,s),Qt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Y_,s[o])}function T2(n){switch(n){case 5126:return o2;case 35664:return a2;case 35665:return l2;case 35666:return u2;case 35674:return c2;case 35675:return h2;case 35676:return f2;case 5124:case 35670:return d2;case 35667:case 35671:return p2;case 35668:case 35672:return m2;case 35669:case 35673:return g2;case 5125:return v2;case 36294:return x2;case 36295:return _2;case 36296:return y2;case 35678:case 36198:case 36298:case 36306:case 35682:return M2;case 35679:case 36299:case 36307:return S2;case 35680:case 36300:case 36308:case 36293:return w2;case 36289:case 36303:case 36311:case 36292:return E2}}class A2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=s2(t.type)}}class R2{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=T2(t.type)}}class C2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Ph=/(\w+)(\])?(\[|\.)?/g;function xg(n,e){n.seq.push(e),n.map[e.id]=e}function b2(n,e,t){const i=n.name,r=i.length;for(Ph.lastIndex=0;;){const s=Ph.exec(i),o=Ph.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){xg(t,u===void 0?new A2(a,n,e):new R2(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new C2(a),xg(t,d)),t=d}}}class Eu{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);b2(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function _g(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const P2=37297;let L2=0;function N2(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}const yg=new et;function I2(n){ht._getMatrix(yg,ht.workingColorSpace,n);const e=`mat3( ${yg.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(n)){case ec:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Mg(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+N2(n.getShaderSource(e),a)}else return s}function D2(n,e){const t=I2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const U2={[Tp]:"Linear",[Ap]:"Reinhard",[Rp]:"Cineon",[wc]:"ACESFilmic",[bp]:"AgX",[Pp]:"Neutral",[Cp]:"Custom"};function F2(n,e){const t=U2[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Jl=new z;function O2(){ht.getLuminanceCoefficients(Jl);const n=Jl.x.toFixed(4),e=Jl.y.toFixed(4),t=Jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sa).join(`
`)}function k2(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function B2(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function sa(n){return n!==""}function Sg(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function wg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const H2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rd(n){return n.replace(H2,G2)}function G2(n,e){const t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Rd(t)}const V2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Eg(n){return n.replace(V2,W2)}function W2(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Tg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const X2={[vu]:"SHADOWMAP_TYPE_PCF",[ia]:"SHADOWMAP_TYPE_VSM"};function Y2(n){return X2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const q2={[ka]:"ENVMAP_MODE_REFRACTION"};function $2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":q2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const K2={[Sc]:"ENVMAP_BLENDING_MULTIPLY",[e1]:"ENVMAP_BLENDING_MIX",[t1]:"ENVMAP_BLENDING_ADD"};function Z2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":K2[n.combine]||"ENVMAP_BLENDING_NONE"}function J2(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Y2(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=$2(t),d=Z2(t),h=z2(t),p=k2(s),v=r.createProgram();let y,g,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(sa).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(sa).join(`
`),g.length>0&&(g+=`
`)):(y=[Tg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sa).join(`
`),g=[Tg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==rr?"#define TONE_MAPPING":"",t.toneMapping!==rr?st.tonemapping_pars_fragment:"",t.toneMapping!==rr?F2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,D2("linearToOutputTexel",t.outputColorSpace),O2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(sa).join(`
`)),o=Rd(o),o=Sg(o,t),o=wg(o,t),a=Rd(a),a=Sg(a,t),a=wg(a,t),o=Eg(o),a=Eg(a),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===A0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===A0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const m=f+y+o,x=f+g+a,M=_g(r,r.VERTEX_SHADER,m),E=_g(r,r.FRAGMENT_SHADER,x);r.attachShader(v,M),r.attachShader(v,E),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function w(R){if(n.debug.checkShaderErrors){const b=r.getProgramInfoLog(v)||"",N=r.getShaderInfoLog(M)||"",L=r.getShaderInfoLog(E)||"",C=b.trim(),D=N.trim(),G=L.trim();let O=!0,V=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,M,E);else{const B=Mg(r,M,"vertex"),X=Mg(r,E,"fragment");gt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+C+`
`+B+`
`+X)}else C!==""?je("WebGLProgram: Program Info Log:",C):(D===""||G==="")&&(V=!1);V&&(R.diagnostics={runnable:O,programLog:C,vertexShader:{log:D,prefix:y},fragmentShader:{log:G,prefix:g}})}r.deleteShader(M),r.deleteShader(E),_=new Eu(r,v),S=B2(r,v)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(v,P2)),I},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=L2++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=M,this.fragmentShader=E,this}let Q2=0;class j2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new eR(e),t.set(e,i)),i}}class eR{constructor(e){this.id=Q2++,this.code=e,this.usedTimes=0}}function tR(n){return n===ys||n===Ju||n===Qu}function nR(n,e,t,i,r,s){const o=new g_,a=new j2,l=new Set,u=[],c=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function v(_,S,I,R,b,N){const L=R.fog,C=b.geometry,D=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,O=e.get(_.envMap||D,G),V=h[_.type];let B=i.precision;_.precision!==null&&(B=i.getMaxPrecision(_.precision),B!==_.precision&&je("WebGLProgram.getParameters:",_.precision,"not supported, using",B,"instead."));const X=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,$=X!==void 0?X.length:0;let le=0;C.morphAttributes.position!==void 0&&(le=1),C.morphAttributes.normal!==void 0&&(le=2),C.morphAttributes.color!==void 0&&(le=3);let be,ee,me,Ee;if(V){const Me=Oi[V];be=Me.vertexShader,ee=Me.fragmentShader}else{be=_.vertexShader,ee=_.fragmentShader;const Me=a.getVertexShaderStage(_),rt=a.getFragmentShaderStage(_);a.update(_,Me,rt),me=Me.id,Ee=rt.id}const we=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),Fe=b.isInstancedMesh===!0,ot=b.isBatchedMesh===!0,Ye=!!_.map,Je=!!_.matcap,ze=!!O,se=ze&&O.isPMREMTexture===!0,W=!!_.aoMap,K=!!_.lightMap,J=!!_.bumpMap&&_.wireframe===!1,ue=!!_.normalMap,Ue=!!_.displacementMap,Te=!!_.emissiveMap,Qe=!!_.metalnessMap,Ze=!!_.roughnessMap,oe=_.anisotropy>0,U=_.clearcoat>0,$e=_.diffuseRoughness>0,Ge=_.dispersion>0,Ve=_.retroreflectivity>0,ve=_.iridescence>0,ft=_.sheen>0,De=_.transmission>0,Ke=oe&&!!_.anisotropyMap,P=U&&!!_.clearcoatMap,T=U&&!!_.clearcoatNormalMap,Y=U&&!!_.clearcoatRoughnessMap,fe=$e&&!!_.diffuseRoughnessMap,ce=ve&&!!_.iridescenceMap,xe=ve&&!!_.iridescenceThicknessMap,Ae=ft&&!!_.sheenColorMap,ie=ft&&!!_.sheenRoughnessMap,ae=!!_.specularMap,ye=!!_.specularColorMap,F=!!_.specularIntensityMap,re=De&&!!_.transmissionMap,ne=De&&!!_.thicknessMap,Re=!!_.gradientMap,Se=!!_.alphaMap,k=_.alphaTest>0,j=!!_.alphaHash,he=!!_.extensions;let q=rr;_.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(q=n.toneMapping);const pe=se?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,ke={shaderID:V,shaderType:_.type,shaderName:_.name,vertexShader:be,fragmentShader:ee,defines:_.defines,customVertexShaderID:me,customFragmentShaderID:Ee,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:B,batching:ot,batchingColor:ot&&b._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&b.instanceColor!==null,instancingMorph:Fe&&b.morphTexture!==null,outputColorSpace:we===null?n.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ye,matcap:Je,envMap:ze,envMapMode:ze&&O.mapping,envMapPMREM:se,envMapMaxLod:se?pe.length-1:null,envMapSize:se?pe[0].width:null,aoMap:W,lightMap:K,bumpMap:J,normalMap:ue,displacementMap:Ue,emissiveMap:Te,normalMapObjectSpace:ue&&_.normalMapType===s1,normalMapTangentSpace:ue&&_.normalMapType===yo,packedNormalMap:ue&&_.normalMapType===yo&&tR(_.normalMap.format),metalnessMap:Qe,roughnessMap:Ze,anisotropy:oe,anisotropyMap:Ke,clearcoat:U,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:Y,diffuseRoughness:$e,diffuseRoughnessMap:fe,dispersion:Ge,retroreflection:Ve,iridescence:ve,iridescenceMap:ce,iridescenceThicknessMap:xe,sheen:ft,sheenColorMap:Ae,sheenRoughnessMap:ie,specularMap:ae,specularColorMap:ye,specularIntensityMap:F,transmission:De,transmissionMap:re,thicknessMap:ne,gradientMap:Re,opaque:_.transparent===!1&&_.blending===va&&_.alphaToCoverage===!1,alphaMap:Se,alphaTest:k,alphaHash:j,combine:_.combine,mapUv:Ye&&p(_.map.channel),aoMapUv:W&&p(_.aoMap.channel),lightMapUv:K&&p(_.lightMap.channel),bumpMapUv:J&&p(_.bumpMap.channel),normalMapUv:ue&&p(_.normalMap.channel),displacementMapUv:Ue&&p(_.displacementMap.channel),emissiveMapUv:Te&&p(_.emissiveMap.channel),metalnessMapUv:Qe&&p(_.metalnessMap.channel),roughnessMapUv:Ze&&p(_.roughnessMap.channel),anisotropyMapUv:Ke&&p(_.anisotropyMap.channel),clearcoatMapUv:P&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:ie&&p(_.sheenRoughnessMap.channel),specularMapUv:ae&&p(_.specularMap.channel),specularColorMapUv:ye&&p(_.specularColorMap.channel),specularIntensityMapUv:F&&p(_.specularIntensityMap.channel),transmissionMapUv:re&&p(_.transmissionMap.channel),thicknessMapUv:ne&&p(_.thicknessMap.channel),alphaMapUv:Se&&p(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(ue||oe),vertexNormals:!!C.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!C.attributes.uv&&(Ye||Se),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||C.attributes.normal===void 0&&ue===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ge,skinning:b.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:le,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:N.filter(Me=>Me.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:q,decodeVideoTexture:Ye&&_.map.isVideoTexture===!0&&ht.getTransfer(_.map.colorSpace)===xt,decodeVideoTextureEmissive:Te&&_.emissiveMap.isVideoTexture===!0&&ht.getTransfer(_.emissiveMap.colorSpace)===xt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Sn,flipSided:_.side===Nn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:he&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&_.extensions.multiDraw===!0||ot)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function y(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const I in _.defines)S.push(I),S.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(g(S,_),f(S,_),S.push(n.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function g(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function f(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function m(_){const S=h[_.type];let I;if(S){const R=Oi[S];I=$a.clone(R.uniforms)}else I=_.uniforms;return I}function x(_,S){let I=c.get(S);return I!==void 0?++I.usedTimes:(I=new J2(n,S,_,r),u.push(I),c.set(S,I)),I}function M(_){if(--_.usedTimes===0){const S=u.indexOf(_);u[S]=u[u.length-1],u.pop(),c.delete(_.cacheKey),_.destroy()}}function E(_){a.remove(_)}function w(){a.dispose()}return{getParameters:v,getProgramCacheKey:y,getUniforms:m,acquireProgram:x,releaseProgram:M,releaseShaderCache:E,programs:u,dispose:w}}function iR(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function rR(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Ag(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Rg(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function a(h,p,v,y,g,f){let m=n[e];return m===void 0?(m={id:h.id,object:h,geometry:p,material:v,materialVariant:o(h),groupOrder:y,renderOrder:h.renderOrder,z:g,group:f},n[e]=m):(m.id=h.id,m.object=h,m.geometry=p,m.material=v,m.materialVariant=o(h),m.groupOrder=y,m.renderOrder=h.renderOrder,m.z=g,m.group=f),e++,m}function l(h,p,v,y,g,f,m){m.reversedDepth===!0&&(g=-g);const x=a(h,p,v,y,g,f);v.transmission>0?i.push(x):v.transparent===!0?r.push(x):t.push(x)}function u(h,p,v,y,g,f){const m=a(h,p,v,y,g,f);v.transmission>0?i.unshift(m):v.transparent===!0?r.unshift(m):t.unshift(m)}function c(h,p){t.length>1&&t.sort(h||rR),i.length>1&&i.sort(p||Ag),r.length>1&&r.sort(p||Ag)}function d(){for(let h=e,p=n.length;h<p;h++){const v=n[h];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:d,sort:c}}function sR(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new Rg,n.set(i,[o])):r>=s.length?(o=new Rg,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function oR(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new He};break;case"SpotLight":t={position:new z,direction:new z,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new z,halfWidth:new z,halfHeight:new z};break}return n[e.id]=t,t}}}function aR(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let lR=0;function uR(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function cR(n){const e=new oR,t=aR(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new z);const r=new z,s=new _t,o=new _t;function a(u){let c=0,d=0,h=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let p=0,v=0,y=0,g=0,f=0,m=0,x=0,M=0,E=0,w=0,_=0,S=0,I=0,R=0;u.sort(uR);for(let N=0,L=u.length;N<L;N++){const C=u[N],D=C.color,G=C.intensity,O=C.distance;let V=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===ys?V=C.shadow.map.texture:V=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)c+=D.r*G,d+=D.g*G,h+=D.b*G;else if(C.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(C.sh.coefficients[B],G);R++}else if(C.isSunLight){const B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const X=C.shadow,$=t.get(C);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[v]=$,i.sunShadowMap[v]=V;const le=X.getViewportCount();for(let be=0;be<le;be++)i.sunShadowMatrix[y+be]=X.getMatrix(be),i.sunShadowCascade[y+be]=X._cascadeData[be];y+=le,v++}i.sun[p]=B,p++}else if(C.isDirectionalLight){const B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const X=C.shadow,$=t.get(C);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,i.directionalShadow[g]=$,i.directionalShadowMap[g]=V,i.directionalShadowMatrix[g]=C.shadow.matrix,E++}i.directional[g]=B,g++}else if(C.isSpotLight){const B=e.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(D).multiplyScalar(G),B.distance=O,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,i.spot[m]=B;const X=C.shadow;if(C.map&&(i.spotLightMap[S]=C.map,S++,X.updateMatrices(C),C.castShadow&&I++),i.spotLightMatrix[m]=X.matrix,C.castShadow){const $=t.get(C);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,i.spotShadow[m]=$,i.spotShadowMap[m]=V,_++}m++}else if(C.isRectAreaLight){const B=e.get(C);B.color.copy(D).multiplyScalar(G),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),i.rectArea[x]=B,x++}else if(C.isPointLight){const B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){const X=C.shadow,$=t.get(C);$.shadowIntensity=X.intensity,$.shadowBias=X.bias,$.shadowNormalBias=X.normalBias,$.shadowRadius=X.radius,$.shadowMapSize=X.mapSize,$.shadowCameraNear=X.camera.near,$.shadowCameraFar=X.camera.far,i.pointShadow[f]=$,i.pointShadowMap[f]=V,i.pointShadowMatrix[f]=C.shadow.matrix,w++}i.point[f]=B,f++}else if(C.isHemisphereLight){const B=e.get(C);B.skyColor.copy(C.color).multiplyScalar(G),B.groundColor.copy(C.groundColor).multiplyScalar(G),i.hemi[M]=B,M++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ne.LTC_FLOAT_1,i.rectAreaLTC2=Ne.LTC_FLOAT_2):(i.rectAreaLTC1=Ne.LTC_HALF_1,i.rectAreaLTC2=Ne.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=d,i.ambient[2]=h;const b=i.hash;(b.sunLength!==p||b.directionalLength!==g||b.pointLength!==f||b.spotLength!==m||b.rectAreaLength!==x||b.hemiLength!==M||b.numSunShadows!==v||b.numDirectionalShadows!==E||b.numPointShadows!==w||b.numSpotShadows!==_||b.numSpotMaps!==S||b.numLightProbes!==R)&&(i.sun.length=p,i.directional.length=g,i.spot.length=m,i.rectArea.length=x,i.point.length=f,i.hemi.length=M,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+S-I,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=R,b.sunLength=p,b.directionalLength=g,b.pointLength=f,b.spotLength=m,b.rectAreaLength=x,b.hemiLength=M,b.numSunShadows=v,b.numDirectionalShadows=E,b.numPointShadows=w,b.numSpotShadows=_,b.numSpotMaps=S,b.numLightProbes=R,i.version=lR++)}function l(u,c){let d=0,h=0,p=0,v=0,y=0,g=0;const f=c.matrixWorldInverse;for(let m=0,x=u.length;m<x;m++){const M=u[m];if(M.isSunLight){const E=i.sun[d];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(f),d++}else if(M.isDirectionalLight){const E=i.directional[h];E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(f),h++}else if(M.isSpotLight){const E=i.spot[v];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(f),v++}else if(M.isRectAreaLight){const E=i.rectArea[y];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(f),o.identity(),s.copy(M.matrixWorld),s.premultiply(f),o.extractRotation(s),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),y++}else if(M.isPointLight){const E=i.point[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(f),p++}else if(M.isHemisphereLight){const E=i.hemi[g];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(f),g++}}}return{setup:a,setupView:l,state:i}}function Cg(n){const e=new cR(n),t=[],i=[],r=[];function s(d){c.camera=d,t.length=0,i.length=0,r.length=0}function o(d){d.isLightProbeGrid?r.push(d):t.push(d)}function a(d){i.push(d)}function l(){e.setup(t),r.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function u(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function hR(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new Cg(n),e.set(r,[a])):s>=o.length?(a=new Cg(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}const fR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dR=`uniform sampler2D shadow_pass;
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
}`,pR=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],mR=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],bg=new _t,qo=new z,Lh=new z;function gR(n,e,t){let i=new Va;const r=new de,s=new de,o=new It,a=new F_,l=new Cw,u={},c=t.maxTextureSize,d={[_s]:Nn,[Nn]:_s,[Sn]:Sn},h=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:fR,fragmentShader:dR}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const v=new Pt;v.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new Ft(v,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vu;let f=this.type;this.render=function(w,_,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===t_&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vu);const I=n.getRenderTarget(),R=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),N=n.state;N.setBlending(ds),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const L=f!==this.type;L&&_.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(D=>D.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,D=w.length;C<D;C++){const G=w[C],O=G.shadow;if(O===void 0){je("WebGLShadowMap:",G,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);const V=O.getFrameExtents();r.multiply(V),s.copy(O.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/V.x),r.x=s.x*V.x,O.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/V.y),r.y=s.y*V.y,O.mapSize.y=s.y));const B=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=B,O.map===null||L===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===ia){if(G.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Dn(r.x,r.y,{format:ys,type:In,minFilter:Bn,magFilter:Bn,generateMipmaps:!1}),O.map.texture.name=G.name+".shadowMap",O.map.depthTexture=new Mo(r.x,r.y,Ti),O.map.depthTexture.name=G.name+".shadowMapDepth",O.map.depthTexture.format=Xr,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=un,O.map.depthTexture.magFilter=un}else G.isPointLight?(O.map=new Qp(r.x),O.map.depthTexture=new w_(r.x,Gi)):(O.map=new Dn(r.x,r.y),O.map.depthTexture=new Mo(r.x,r.y,Gi)),O.map.depthTexture.name=G.name+".shadowMap",O.map.depthTexture.format=Xr,this.type===vu?(O.map.depthTexture.compareFunction=B?f_:h_,O.map.depthTexture.minFilter=Bn,O.map.depthTexture.magFilter=Bn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=un,O.map.depthTexture.magFilter=un);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==r.x||O.map.height!==r.y)&&O.map.setSize(r.x,r.y);const X=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();G.isPointLight!==!0&&O.updateMatrices(G,S);const $=O.camera.layers.mask&4294967294?O.camera.layers:S.layers;for(let le=0;le<X;le++){const be=O.getCamera(le);if(G.isPointLight){const ee=O.camera,me=O.matrix,Ee=G.distance||ee.far;Ee!==ee.far&&(ee.far=Ee,ee.updateProjectionMatrix()),qo.setFromMatrixPosition(G.matrixWorld),ee.position.copy(qo),Lh.copy(ee.position),Lh.add(pR[le]),ee.up.copy(mR[le]),ee.lookAt(Lh),ee.updateMatrixWorld(),me.makeTranslation(-qo.x,-qo.y,-qo.z),bg.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),O._frustum.setFromProjectionMatrix(bg,ee.coordinateSystem,ee.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,le),n.clear();else{le===0&&(n.setRenderTarget(O.map),n.clear());const ee=O.getViewport(le);o.set(s.x*ee.x,s.y*ee.y,s.x*ee.z,s.y*ee.w),N.viewport(o)}i=O.getFrustum(le),M(_,S,be,G,$,this.type)}O.isPointLightShadow!==!0&&this.type===ia&&m(O,S),O.needsUpdate=!1}f=this.type,g.needsUpdate=!1,n.setRenderTarget(I,R,b)};function m(w,_){const S=e.update(y);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new Dn(r.x,r.y,{format:ys,type:In}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(_,null,S,h,y,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(_,null,S,p,y,null)}function x(w,_,S,I){let R=null;const b=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(b!==void 0)R=b;else if(R=S.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const N=R.uuid,L=_.uuid;let C=u[N];C===void 0&&(C={},u[N]=C);let D=C[L];D===void 0&&(D=R.clone(),C[L]=D,_.addEventListener("dispose",E)),R=D}if(R.visible=_.visible,R.wireframe=_.wireframe,I===ia?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:d[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const N=n.properties.get(R);N.light=S}return R}function M(w,_,S,I,R,b){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===ia)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);const C=e.update(w),D=w.material;if(Array.isArray(D)){const G=C.groups;for(let O=0,V=G.length;O<V;O++){const B=G[O],X=D[B.materialIndex];if(X&&X.visible){const $=x(w,X,I,b);w.onBeforeShadow(n,w,_,S,C,$,B),n.renderBufferDirect(S,null,C,$,w,B),w.onAfterShadow(n,w,_,S,C,$,B)}}}else if(D.visible){const G=x(w,D,I,b);w.onBeforeShadow(n,w,_,S,C,G,null),n.renderBufferDirect(S,null,C,G,w,null),w.onAfterShadow(n,w,_,S,C,G,null)}}const L=w.children;for(let C=0,D=L.length;C<D;C++)M(L[C],_,S,I,R,b)}function E(w){w.target.removeEventListener("dispose",E);for(const S in u){const I=u[S],R=w.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function vR(n,e){function t(){let F=!1;const re=new It;let ne=null;const Re=new It(0,0,0,0);return{setMask:function(Se){ne!==Se&&!F&&(n.colorMask(Se,Se,Se,Se),ne=Se)},setLocked:function(Se){F=Se},setClear:function(Se,k,j,he,q){q===!0&&(Se*=he,k*=he,j*=he),re.set(Se,k,j,he),Re.equals(re)===!1&&(n.clearColor(Se,k,j,he),Re.copy(re))},reset:function(){F=!1,ne=null,Re.set(-1,0,0,0)}}}function i(){let F=!1,re=!1,ne=null,Re=null,Se=null;return{setReversed:function(k){if(re!==k){const j=e.get("EXT_clip_control");k?j.clipControlEXT(j.LOWER_LEFT_EXT,j.ZERO_TO_ONE_EXT):j.clipControlEXT(j.LOWER_LEFT_EXT,j.NEGATIVE_ONE_TO_ONE_EXT),re=k;const he=Se;Se=null,this.setClear(he)}},getReversed:function(){return re},setTest:function(k){k?ge(n.DEPTH_TEST):Fe(n.DEPTH_TEST)},setMask:function(k){ne!==k&&!F&&(n.depthMask(k),ne=k)},setFunc:function(k){if(re&&(k=g1[k]),Re!==k){switch(k){case Of:n.depthFunc(n.NEVER);break;case zf:n.depthFunc(n.ALWAYS);break;case kf:n.depthFunc(n.LESS);break;case za:n.depthFunc(n.LEQUAL);break;case Bf:n.depthFunc(n.EQUAL);break;case Hf:n.depthFunc(n.GEQUAL);break;case Gf:n.depthFunc(n.GREATER);break;case Vf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Re=k}},setLocked:function(k){F=k},setClear:function(k){Se!==k&&(Se=k,re&&(k=1-k),n.clearDepth(k))},reset:function(){F=!1,ne=null,Re=null,Se=null,re=!1}}}function r(){let F=!1,re=null,ne=null,Re=null,Se=null,k=null,j=null,he=null,q=null;return{setTest:function(pe){F||(pe?ge(n.STENCIL_TEST):Fe(n.STENCIL_TEST))},setMask:function(pe){re!==pe&&!F&&(n.stencilMask(pe),re=pe)},setFunc:function(pe,ke,Me){(ne!==pe||Re!==ke||Se!==Me)&&(n.stencilFunc(pe,ke,Me),ne=pe,Re=ke,Se=Me)},setOp:function(pe,ke,Me){(k!==pe||j!==ke||he!==Me)&&(n.stencilOp(pe,ke,Me),k=pe,j=ke,he=Me)},setLocked:function(pe){F=pe},setClear:function(pe){q!==pe&&(n.clearStencil(pe),q=pe)},reset:function(){F=!1,re=null,ne=null,Re=null,Se=null,k=null,j=null,he=null,q=null}}}const s=new t,o=new i,a=new r;let l={};const u=new WeakMap;let c={},d={},h={},p=new WeakMap,v=[],y=null,g=!1,f=null,m=null,x=null,M=null,E=null,w=null,_=null,S=new He(0,0,0),I=0,R=!1,b=null,N=null,L=null,C=null,D=null;const G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,V=0;const B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(B)[1]),O=V>=1):B.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),O=V>=2);let X=null,$={};const le=n.getParameter(n.SCISSOR_BOX),be=n.getParameter(n.VIEWPORT),ee=new It().fromArray(le),me=new It().fromArray(be);function Ee(F,re,ne,Re){const Se=new Uint8Array(4),k=n.createTexture();n.bindTexture(F,k),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let j=0;j<ne;j++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(re,0,n.RGBA,1,1,Re,0,n.RGBA,n.UNSIGNED_BYTE,Se):n.texImage2D(re+j,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Se);return k}const we={};we[n.TEXTURE_2D]=Ee(n.TEXTURE_2D,n.TEXTURE_2D,1),we[n.TEXTURE_CUBE_MAP]=Ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[n.TEXTURE_2D_ARRAY]=Ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),we[n.TEXTURE_3D]=Ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ge(n.DEPTH_TEST),o.setFunc(za),J(!1),ue(w0),ge(n.CULL_FACE),W(ds);function ge(F){c[F]!==!0&&(n.enable(F),c[F]=!0)}function Fe(F){c[F]!==!1&&(n.disable(F),c[F]=!1)}function ot(F,re){return h[F]!==re?(n.bindFramebuffer(F,re),h[F]=re,F===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=re),F===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=re),!0):!1}function Ye(F,re){let ne=v,Re=!1;if(F){ne=p.get(re),ne===void 0&&(ne=[],p.set(re,ne));const Se=F.textures;if(ne.length!==Se.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let k=0,j=Se.length;k<j;k++)ne[k]=n.COLOR_ATTACHMENT0+k;ne.length=Se.length,Re=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,Re=!0);Re&&n.drawBuffers(ne)}function Je(F){return y!==F?(n.useProgram(F),y=F,!0):!1}const ze={[Gs]:n.FUNC_ADD,[OS]:n.FUNC_SUBTRACT,[zS]:n.FUNC_REVERSE_SUBTRACT};ze[kS]=n.MIN,ze[BS]=n.MAX;const se={[HS]:n.ZERO,[GS]:n.ONE,[VS]:n.SRC_COLOR,[n_]:n.SRC_ALPHA,[KS]:n.SRC_ALPHA_SATURATE,[qS]:n.DST_COLOR,[XS]:n.DST_ALPHA,[WS]:n.ONE_MINUS_SRC_COLOR,[i_]:n.ONE_MINUS_SRC_ALPHA,[$S]:n.ONE_MINUS_DST_COLOR,[YS]:n.ONE_MINUS_DST_ALPHA,[ZS]:n.CONSTANT_COLOR,[JS]:n.ONE_MINUS_CONSTANT_COLOR,[QS]:n.CONSTANT_ALPHA,[jS]:n.ONE_MINUS_CONSTANT_ALPHA};function W(F,re,ne,Re,Se,k,j,he,q,pe){if(F===ds){g===!0&&(Fe(n.BLEND),g=!1);return}if(g===!1&&(ge(n.BLEND),g=!0),F!==FS){if(F!==f||pe!==R){if((m!==Gs||E!==Gs)&&(n.blendEquation(n.FUNC_ADD),m=Gs,E=Gs),pe)switch(F){case va:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wr:n.blendFunc(n.ONE,n.ONE);break;case E0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case T0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:gt("WebGLState: Invalid blending: ",F);break}else switch(F){case va:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Wr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case E0:gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case T0:gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:gt("WebGLState: Invalid blending: ",F);break}x=null,M=null,w=null,_=null,S.set(0,0,0),I=0,f=F,R=pe}return}Se=Se||re,k=k||ne,j=j||Re,(re!==m||Se!==E)&&(n.blendEquationSeparate(ze[re],ze[Se]),m=re,E=Se),(ne!==x||Re!==M||k!==w||j!==_)&&(n.blendFuncSeparate(se[ne],se[Re],se[k],se[j]),x=ne,M=Re,w=k,_=j),(he.equals(S)===!1||q!==I)&&(n.blendColor(he.r,he.g,he.b,q),S.copy(he),I=q),f=F,R=!1}function K(F,re){F.side===Sn?Fe(n.CULL_FACE):ge(n.CULL_FACE);let ne=F.side===Nn;re&&(ne=!ne),J(ne),F.blending===va&&F.transparent===!1?W(ds):W(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);const Re=F.stencilWrite;a.setTest(Re),Re&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Te(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ge(n.SAMPLE_ALPHA_TO_COVERAGE):Fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function J(F){b!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),b=F)}function ue(F){F!==DS?(ge(n.CULL_FACE),F!==N&&(F===w0?n.cullFace(n.BACK):F===US?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Fe(n.CULL_FACE),N=F}function Ue(F){F!==L&&(O&&n.lineWidth(F),L=F)}function Te(F,re,ne){F?(ge(n.POLYGON_OFFSET_FILL),(C!==re||D!==ne)&&(C=re,D=ne,o.getReversed()&&(re=-re,ne=-ne),n.polygonOffset(re,ne))):Fe(n.POLYGON_OFFSET_FILL)}function Qe(F){F?ge(n.SCISSOR_TEST):Fe(n.SCISSOR_TEST)}function Ze(F){F===void 0&&(F=n.TEXTURE0+G-1),X!==F&&(n.activeTexture(F),X=F)}function oe(F,re,ne){ne===void 0&&(X===null?ne=n.TEXTURE0+G-1:ne=X);let Re=$[ne];Re===void 0&&(Re={type:void 0,texture:void 0},$[ne]=Re),(Re.type!==F||Re.texture!==re)&&(X!==ne&&(n.activeTexture(ne),X=ne),n.bindTexture(F,re||we[F]),Re.type=F,Re.texture=re)}function U(){const F=$[X];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function $e(){try{n.compressedTexImage2D(...arguments)}catch(F){gt("WebGLState:",F)}}function Ge(){try{n.compressedTexImage3D(...arguments)}catch(F){gt("WebGLState:",F)}}function Ve(){try{n.texSubImage2D(...arguments)}catch(F){gt("WebGLState:",F)}}function ve(){try{n.texSubImage3D(...arguments)}catch(F){gt("WebGLState:",F)}}function ft(){try{n.compressedTexSubImage2D(...arguments)}catch(F){gt("WebGLState:",F)}}function De(){try{n.compressedTexSubImage3D(...arguments)}catch(F){gt("WebGLState:",F)}}function Ke(){try{n.texStorage2D(...arguments)}catch(F){gt("WebGLState:",F)}}function P(){try{n.texStorage3D(...arguments)}catch(F){gt("WebGLState:",F)}}function T(){try{n.texImage2D(...arguments)}catch(F){gt("WebGLState:",F)}}function Y(){try{n.texImage3D(...arguments)}catch(F){gt("WebGLState:",F)}}function fe(F){return d[F]!==void 0?d[F]:n.getParameter(F)}function ce(F,re){d[F]!==re&&(n.pixelStorei(F,re),d[F]=re)}function xe(F){ee.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),ee.copy(F))}function Ae(F){me.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),me.copy(F))}function ie(F,re){let ne=u.get(re);ne===void 0&&(ne=new WeakMap,u.set(re,ne));let Re=ne.get(F);Re===void 0&&(Re=n.getUniformBlockIndex(re,F.name),n.uniformBlockBinding(re,Re,Re),ne.set(F,Re))}function ae(F,re,ne){const Se=u.get(re).get(F);l[Se]!==ne&&(n.bindBufferBase(n.UNIFORM_BUFFER,Se,ne),l[Se]=ne)}function ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},d={},X=null,$={},h={},l={},p=new WeakMap,v=[],y=null,g=!1,f=null,m=null,x=null,M=null,E=null,w=null,_=null,S=new He(0,0,0),I=0,R=!1,b=null,N=null,L=null,C=null,D=null,ee.set(0,0,n.canvas.width,n.canvas.height),me.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ge,disable:Fe,bindFramebuffer:ot,drawBuffers:Ye,useProgram:Je,setBlending:W,setMaterial:K,setFlipSided:J,setCullFace:ue,setLineWidth:Ue,setPolygonOffset:Te,setScissorTest:Qe,activeTexture:Ze,bindTexture:oe,unbindTexture:U,compressedTexImage2D:$e,compressedTexImage3D:Ge,texImage2D:T,texImage3D:Y,pixelStorei:ce,getParameter:fe,updateUBOMapping:ie,uniformBlockBinding:ae,texStorage2D:Ke,texStorage3D:P,texSubImage2D:Ve,texSubImage3D:ve,compressedTexSubImage2D:ft,compressedTexSubImage3D:De,scissor:xe,viewport:Ae,reset:ye}}function xR(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new de,c=new WeakMap,d=new Set;let h;const p=new WeakMap,v=new Set,y=new FinalizationRegistry(P=>v.delete(P));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(P,T){return g?new OffscreenCanvas(P,T):tc("canvas")}function m(P,T,Y){let fe=1;const ce=Ke(P);if((ce.width>Y||ce.height>Y)&&(fe=Y/Math.max(ce.width,ce.height)),fe<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const xe=Math.floor(fe*ce.width),Ae=Math.floor(fe*ce.height);h===void 0&&(h=f(xe,Ae));const ie=T?f(xe,Ae):h;return ie.width=xe,ie.height=Ae,ie.getContext("2d").drawImage(P,0,0,xe,Ae),je("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+xe+"x"+Ae+")."),ie}else return"data"in P&&je("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),P;return P}function x(P){return P.generateMipmaps}function M(P){n.generateMipmap(P)}function E(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(P,T,Y,fe,ce,xe=!1){if(P!==null){if(n[P]!==void 0)return n[P];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ae;fe&&(Ae=e.get("EXT_texture_norm16"),Ae||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=T;if(T===n.RED&&(Y===n.FLOAT&&(ie=n.R32F),Y===n.HALF_FLOAT&&(ie=n.R16F),Y===n.UNSIGNED_BYTE&&(ie=n.R8),Y===n.UNSIGNED_SHORT&&Ae&&(ie=Ae.R16_EXT),Y===n.SHORT&&Ae&&(ie=Ae.R16_SNORM_EXT)),T===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ie=n.R8UI),Y===n.UNSIGNED_SHORT&&(ie=n.R16UI),Y===n.UNSIGNED_INT&&(ie=n.R32UI),Y===n.BYTE&&(ie=n.R8I),Y===n.SHORT&&(ie=n.R16I),Y===n.INT&&(ie=n.R32I)),T===n.RG&&(Y===n.FLOAT&&(ie=n.RG32F),Y===n.HALF_FLOAT&&(ie=n.RG16F),Y===n.UNSIGNED_BYTE&&(ie=n.RG8),Y===n.UNSIGNED_SHORT&&Ae&&(ie=Ae.RG16_EXT),Y===n.SHORT&&Ae&&(ie=Ae.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ie=n.RG8UI),Y===n.UNSIGNED_SHORT&&(ie=n.RG16UI),Y===n.UNSIGNED_INT&&(ie=n.RG32UI),Y===n.BYTE&&(ie=n.RG8I),Y===n.SHORT&&(ie=n.RG16I),Y===n.INT&&(ie=n.RG32I)),T===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ie=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(ie=n.RGB16UI),Y===n.UNSIGNED_INT&&(ie=n.RGB32UI),Y===n.BYTE&&(ie=n.RGB8I),Y===n.SHORT&&(ie=n.RGB16I),Y===n.INT&&(ie=n.RGB32I)),T===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(ie=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(ie=n.RGBA16UI),Y===n.UNSIGNED_INT&&(ie=n.RGBA32UI),Y===n.BYTE&&(ie=n.RGBA8I),Y===n.SHORT&&(ie=n.RGBA16I),Y===n.INT&&(ie=n.RGBA32I)),T===n.RGB&&(Y===n.UNSIGNED_SHORT&&Ae&&(ie=Ae.RGB16_EXT),Y===n.SHORT&&Ae&&(ie=Ae.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(ie=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(ie=n.R11F_G11F_B10F)),T===n.RGBA){const ae=xe?ec:ht.getTransfer(ce);Y===n.FLOAT&&(ie=n.RGBA32F),Y===n.HALF_FLOAT&&(ie=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(ie=ae===xt?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&Ae&&(ie=Ae.RGBA16_EXT),Y===n.SHORT&&Ae&&(ie=Ae.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function _(P,T){let Y;return P?T===null||T===Gi||T===_o?Y=n.DEPTH24_STENCIL8:T===Ti?Y=n.DEPTH32F_STENCIL8:T===Ha&&(Y=n.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Gi||T===_o?Y=n.DEPTH_COMPONENT24:T===Ti?Y=n.DEPTH_COMPONENT32F:T===Ha&&(Y=n.DEPTH_COMPONENT16),Y}function S(P,T){return x(P)===!0||P.isFramebufferTexture&&P.minFilter!==un&&P.minFilter!==Bn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function I(P){const T=new WeakRef(P);i.get(P).__ref=T,v.add(T),y.register(P,T,T)}function R(P){const T=i.get(P).__ref;T!==void 0&&(v.delete(T),y.unregister(T))}function b(P){L(P.target)}function N(P){C(P.target)}function L(P){P.removeEventListener("dispose",b),R(P),G(P),P.isVideoTexture&&c.delete(P),P.isHTMLTexture&&d.delete(P)}function C(P){P.removeEventListener("dispose",N),R(P),V(P)}function D(){for(const P of v){const T=P.deref();T!==void 0&&(T.isRenderTarget===!0?C(T):L(T))}v.clear(),d.clear()}function G(P){const T=i.get(P);if(T.__webglInit===void 0)return;const Y=P.source,fe=p.get(Y);if(fe){const ce=fe[T.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&O(P),Object.keys(fe).length===0&&p.delete(Y)}i.remove(P)}function O(P){const T=i.get(P);n.deleteTexture(T.__webglTexture);const Y=P.source,fe=p.get(Y);delete fe[T.__cacheKey],o.memory.textures--}function V(P){const T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();const Y=P.depthTexture;if(Y&&Y.renderTarget===P&&L(Y),P.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(T.__webglFramebuffer[ce]))for(let xe=0;xe<T.__webglFramebuffer[ce].length;xe++)n.deleteFramebuffer(T.__webglFramebuffer[ce][xe]);else n.deleteFramebuffer(T.__webglFramebuffer[ce]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ce])}else{if(Array.isArray(T.__webglFramebuffer))for(let ce=0;ce<T.__webglFramebuffer.length;ce++)n.deleteFramebuffer(T.__webglFramebuffer[ce]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ce=0;ce<T.__webglColorRenderbuffer.length;ce++)T.__webglColorRenderbuffer[ce]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ce]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const fe=P.textures;for(let ce=0,xe=fe.length;ce<xe;ce++){const Ae=i.get(fe[ce]);Ae.__webglTexture&&(n.deleteTexture(Ae.__webglTexture),o.memory.textures--),i.remove(fe[ce])}i.remove(P)}let B=0;function X(){B=0}function $(){return B}function le(P){B=P}function be(){const P=B;return P>=r.maxTextures&&je("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+r.maxTextures),B+=1,P}function ee(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function me(P,T){const Y=i.get(P);if(P.isVideoTexture&&ft(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Y.__version!==P.version){const fe=P.image;if(fe===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{K(Y,P,T);return}}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+T)}function Ee(P,T){const Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){K(Y,P,T);return}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+T)}function we(P,T){const Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){K(Y,P,T);return}t.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+T)}function ge(P,T){const Y=i.get(P);if(P.version>0&&Y.__version!==P.version){J(Y,P,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+T)}const Fe={[Ba]:n.REPEAT,[nr]:n.CLAMP_TO_EDGE,[Wf]:n.MIRRORED_REPEAT},ot={[un]:n.NEAREST,[n1]:n.NEAREST_MIPMAP_NEAREST,[Tl]:n.NEAREST_MIPMAP_LINEAR,[Bn]:n.LINEAR,[nh]:n.LINEAR_MIPMAP_NEAREST,[Lr]:n.LINEAR_MIPMAP_LINEAR},Ye={[a1]:n.NEVER,[d_]:n.ALWAYS,[l1]:n.LESS,[h_]:n.LEQUAL,[u1]:n.EQUAL,[f_]:n.GEQUAL,[c1]:n.GREATER,[h1]:n.NOTEQUAL};function Je(P,T){if(T.type===Ti&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Bn||T.magFilter===nh||T.magFilter===Tl||T.magFilter===Lr||T.minFilter===Bn||T.minFilter===nh||T.minFilter===Tl||T.minFilter===Lr)&&je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,Fe[T.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,Fe[T.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,Fe[T.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,ot[T.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,ot[T.minFilter]),T.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,Ye[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===un||T.minFilter!==Tl&&T.minFilter!==Lr||T.type===Ti&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const Y=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ze(P,T){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",b),I(T));const fe=T.source;let ce=p.get(fe);ce===void 0&&(ce={},p.set(fe,ce));const xe=ee(T);if(xe!==P.__cacheKey){ce[xe]===void 0&&(ce[xe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ce[xe].usedTimes++;const Ae=ce[P.__cacheKey];Ae!==void 0&&(ce[P.__cacheKey].usedTimes--,Ae.usedTimes===0&&O(T)),P.__cacheKey=xe,P.__webglTexture=ce[xe].texture}return Y}function se(P,T,Y){return Math.floor(Math.floor(P/Y)/T)}function W(P,T,Y,fe){const xe=P.updateRanges;if(xe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,Y,fe,T.data);else{xe.sort((F,re)=>F.start-re.start);let Ae=0;for(let F=1;F<xe.length;F++){const re=xe[Ae],ne=xe[F],Re=re.start+re.count,Se=se(ne.start,T.width,4),k=se(re.start,T.width,4);ne.start<=Re+1&&Se===k&&se(ne.start+ne.count-1,T.width,4)===Se?re.count=Math.max(re.count,ne.start+ne.count-re.start):(++Ae,xe[Ae]=ne)}xe.length=Ae+1;const ie=t.getParameter(n.UNPACK_ROW_LENGTH),ae=t.getParameter(n.UNPACK_SKIP_PIXELS),ye=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let F=0,re=xe.length;F<re;F++){const ne=xe[F],Re=Math.floor(ne.start/4),Se=Math.ceil(ne.count/4),k=Re%T.width,j=Math.floor(Re/T.width),he=Se,q=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,k),t.pixelStorei(n.UNPACK_SKIP_ROWS,j),t.texSubImage2D(n.TEXTURE_2D,0,k,j,he,q,Y,fe,T.data)}P.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ie),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,ye)}}function K(P,T,Y){let fe=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(fe=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(fe=n.TEXTURE_3D);const ce=ze(P,T),xe=T.source;t.bindTexture(fe,P.__webglTexture,n.TEXTURE0+Y);const Ae=i.get(xe);if(xe.version!==Ae.__version||ce===!0){if(t.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const q=ht.getPrimaries(ht.workingColorSpace),pe=T.colorSpace===Rr?null:ht.getPrimaries(T.colorSpace),ke=T.colorSpace===Rr||q===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let ae=m(T.image,!1,r.maxTextureSize);ae=De(T,ae);const ye=s.convert(T.format,T.colorSpace),F=s.convert(T.type);let re=w(T.internalFormat,ye,F,T.normalized,T.colorSpace,T.isVideoTexture);Je(fe,T);let ne;const Re=T.mipmaps,Se=T.isVideoTexture!==!0,k=Ae.__version===void 0||ce===!0,j=xe.dataReady,he=S(T,ae);if(T.isDepthTexture)re=_(T.format===Nr,T.type),k&&(Se?t.texStorage2D(n.TEXTURE_2D,1,re,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,re,ae.width,ae.height,0,ye,F,null));else if(T.isDataTexture)if(Re.length>0){Se&&k&&t.texStorage2D(n.TEXTURE_2D,he,re,Re[0].width,Re[0].height);for(let q=0,pe=Re.length;q<pe;q++)ne=Re[q],Se?j&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,ne.width,ne.height,ye,F,ne.data):t.texImage2D(n.TEXTURE_2D,q,re,ne.width,ne.height,0,ye,F,ne.data);T.generateMipmaps=!1}else Se?(k&&t.texStorage2D(n.TEXTURE_2D,he,re,ae.width,ae.height),j&&W(T,ae,ye,F)):t.texImage2D(n.TEXTURE_2D,0,re,ae.width,ae.height,0,ye,F,ae.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Se&&k&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,re,Re[0].width,Re[0].height,ae.depth);for(let q=0,pe=Re.length;q<pe;q++)if(ne=Re[q],T.format!==ki)if(ye!==null)if(Se){if(j)if(T.layerUpdates.size>0){const ke=lg(ne.width,ne.height,T.format,T.type);for(const Me of T.layerUpdates){const rt=ne.data.subarray(Me*ke/ne.data.BYTES_PER_ELEMENT,(Me+1)*ke/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,Me,ne.width,ne.height,1,ye,rt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,ne.width,ne.height,ae.depth,ye,ne.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,q,re,ne.width,ne.height,ae.depth,0,ne.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?j&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,q,0,0,0,ne.width,ne.height,ae.depth,ye,F,ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,q,re,ne.width,ne.height,ae.depth,0,ye,F,ne.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Se&&k&&t.texStorage2D(n.TEXTURE_2D,he,re,Re[0].width,Re[0].height);for(let q=0,pe=Re.length;q<pe;q++)ne=Re[q],T.format!==ki?ye!==null?Se?j&&t.compressedTexSubImage2D(n.TEXTURE_2D,q,0,0,ne.width,ne.height,ye,ne.data):t.compressedTexImage2D(n.TEXTURE_2D,q,re,ne.width,ne.height,0,ne.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?j&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,ne.width,ne.height,ye,F,ne.data):t.texImage2D(n.TEXTURE_2D,q,re,ne.width,ne.height,0,ye,F,ne.data)}else if(T.isDataArrayTexture)if(Se){if(k&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,re,ae.width,ae.height,ae.depth),j)if(T.layerUpdates.size>0){const q=lg(ae.width,ae.height,T.format,T.type);for(const pe of T.layerUpdates){const ke=ae.data.subarray(pe*q/ae.data.BYTES_PER_ELEMENT,(pe+1)*q/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,pe,ae.width,ae.height,1,ye,F,ke)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,ye,F,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,re,ae.width,ae.height,ae.depth,0,ye,F,ae.data);else if(T.isData3DTexture)Se?(k&&t.texStorage3D(n.TEXTURE_3D,he,re,ae.width,ae.height,ae.depth),j&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,ye,F,ae.data)):t.texImage3D(n.TEXTURE_3D,0,re,ae.width,ae.height,ae.depth,0,ye,F,ae.data);else if(T.isFramebufferTexture){if(k)if(Se)t.texStorage2D(n.TEXTURE_2D,he,re,ae.width,ae.height);else{let q=ae.width,pe=ae.height;for(let ke=0;ke<he;ke++)t.texImage2D(n.TEXTURE_2D,ke,re,q,pe,0,ye,F,null),q>>=1,pe>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){const q=n.canvas;if(q.hasAttribute("layoutsubtree")||q.setAttribute("layoutsubtree","true"),ae.parentNode!==q){q.appendChild(ae),d.add(T),q.onpaint=pe=>{const ke=pe.changedElements;for(const Me of d)ke.includes(Me.image)&&(Me.needsUpdate=!0)},q.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ae);else{const ke=n.RGBA,Me=n.RGBA,rt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ke,Me,rt,ae)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Re.length>0){if(Se&&k){const q=Ke(Re[0]);t.texStorage2D(n.TEXTURE_2D,he,re,q.width,q.height)}for(let q=0,pe=Re.length;q<pe;q++)ne=Re[q],Se?j&&t.texSubImage2D(n.TEXTURE_2D,q,0,0,ye,F,ne):t.texImage2D(n.TEXTURE_2D,q,re,ye,F,ne);T.generateMipmaps=!1}else if(Se){if(k){const q=Ke(ae);t.texStorage2D(n.TEXTURE_2D,he,re,q.width,q.height)}j&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye,F,ae)}else t.texImage2D(n.TEXTURE_2D,0,re,ye,F,ae);x(T)&&T.mipmapsAutoUpdate===!0&&M(fe),Ae.__version=xe.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function J(P,T,Y){if(T.image.length!==6)return;const fe=ze(P,T),ce=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+Y);const xe=i.get(ce);if(ce.version!==xe.__version||fe===!0){t.activeTexture(n.TEXTURE0+Y);const Ae=ht.getPrimaries(ht.workingColorSpace),ie=T.colorSpace===Rr?null:ht.getPrimaries(T.colorSpace),ae=T.colorSpace===Rr||Ae===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);const ye=T.isCompressedTexture||T.image[0].isCompressedTexture,F=T.image[0]&&T.image[0].isDataTexture,re=[];for(let Me=0;Me<6;Me++)!ye&&!F?re[Me]=m(T.image[Me],!0,r.maxCubemapSize):re[Me]=F?T.image[Me].image:T.image[Me],re[Me]=De(T,re[Me]);const ne=re[0],Re=s.convert(T.format,T.colorSpace),Se=s.convert(T.type);let k=w(T.internalFormat,Re,Se,T.normalized,T.colorSpace);const j=T.isVideoTexture!==!0,he=xe.__version===void 0||fe===!0,q=ce.dataReady;let pe=S(T,ne);Je(n.TEXTURE_CUBE_MAP,T);let ke;if(T.isDepthTexture){if(k=_(T.format===Nr,T.type),he)if(j)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,k,ne.width,ne.height);else for(let Me=0;Me<6;Me++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,k,ne.width,ne.height,0,Re,Se,null)}else if(ye){j&&he&&t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,k,ne.width,ne.height);for(let Me=0;Me<6;Me++){ke=re[Me].mipmaps;for(let rt=0;rt<ke.length;rt++){const St=ke[rt];T.format!==ki?Re!==null?j?q&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,rt,0,0,St.width,St.height,Re,St.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,rt,k,St.width,St.height,0,St.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,rt,0,0,St.width,St.height,Re,Se,St.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,rt,k,St.width,St.height,0,Re,Se,St.data)}}}else{if(ke=T.mipmaps,j&&he){ke.length>0&&pe++;const Me=Ke(re[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,k,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(F){j?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,re[Me].width,re[Me].height,Re,Se,re[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,k,re[Me].width,re[Me].height,0,Re,Se,re[Me].data);for(let rt=0;rt<ke.length;rt++){const Rt=ke[rt].image[Me].image;j?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,rt+1,0,0,Rt.width,Rt.height,Re,Se,Rt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,rt+1,k,Rt.width,Rt.height,0,Re,Se,Rt.data)}}else{j?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,Re,Se,re[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,k,Re,Se,re[Me]);for(let rt=0;rt<ke.length;rt++){const St=ke[rt];j?q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,rt+1,0,0,Re,Se,St.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,rt+1,k,Re,Se,St.image[Me])}}}x(T)&&T.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),xe.__version=ce.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ue(P,T,Y,fe,ce,xe){const Ae=s.convert(Y.format,Y.colorSpace),ie=s.convert(Y.type),ae=w(Y.internalFormat,Ae,ie,Y.normalized,Y.colorSpace),ye=i.get(T),F=i.get(Y);if(F.__renderTarget=T,!ye.__hasExternalTextures){const re=Math.max(1,T.width>>xe),ne=Math.max(1,T.height>>xe);ce===n.TEXTURE_3D||ce===n.TEXTURE_2D_ARRAY?t.texImage3D(ce,xe,ae,re,ne,T.depth,0,Ae,ie,null):t.texImage2D(ce,xe,ae,re,ne,0,Ae,ie,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),ve(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,ce,F.__webglTexture,0,Ve(T)):(ce===n.TEXTURE_2D||ce>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,fe,ce,F.__webglTexture,xe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ue(P,T,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,P),T.depthBuffer){const fe=T.depthTexture,ce=fe&&fe.isDepthTexture?fe.type:null,xe=_(T.stencilBuffer,ce),Ae=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ve(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ve(T),xe,T.width,T.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve(T),xe,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,xe,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ae,n.RENDERBUFFER,P)}else{const fe=T.textures;for(let ce=0;ce<fe.length;ce++){const xe=fe[ce],Ae=s.convert(xe.format,xe.colorSpace),ie=s.convert(xe.type),ae=w(xe.internalFormat,Ae,ie,xe.normalized,xe.colorSpace);ve(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ve(T),ae,T.width,T.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve(T),ae,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ae,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Te(P,T,Y){const fe=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ce=i.get(T.depthTexture);ce.__renderTarget=T;const xe=fe?T.depthTexture.image[0]:T.depthTexture.image;(!ce.__webglTexture||xe.width!==T.width||xe.height!==T.height)&&(xe.width=T.width,xe.height=T.height,T.depthTexture.needsUpdate=!0),fe?ge(T.depthTexture,0):me(T.depthTexture,0);const Ae=ce.__webglTexture,ie=Ve(T),ae=fe?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,ye=T.depthTexture.format===Nr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Xr)ve(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ye,ae,Ae,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,ye,ae,Ae,0);else if(T.depthTexture.format===Nr)ve(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ye,ae,Ae,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,ye,ae,Ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qe(P){const T=i.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const fe=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),fe){const ce=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,fe.removeEventListener("dispose",ce)};fe.addEventListener("dispose",ce),T.__depthDisposeCallback=ce}T.__boundDepthTexture=fe}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(Y)for(let fe=0;fe<6;fe++)Te(T.__webglFramebuffer[fe],P,fe);else P.texture.mipmaps.length>0?Te(T.__webglFramebuffer[0],P,0):Te(T.__webglFramebuffer,P,0);else if(Y){T.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[fe]),T.__webglDepthbuffer[fe]===void 0)T.__webglDepthbuffer[fe]=n.createRenderbuffer(),Ue(T.__webglDepthbuffer[fe],P,!1);else{const ce=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=T.__webglDepthbuffer[fe];n.bindRenderbuffer(n.RENDERBUFFER,xe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,xe)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Ue(T.__webglDepthbuffer,P,!1);else{const ce=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,xe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,xe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ze(P,T,Y){const fe=i.get(P);T!==void 0&&ue(fe.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&Qe(P)}function oe(P){const T=P.texture,Y=i.get(P),fe=i.get(T);P.addEventListener("dispose",N),I(P);const ce=P.textures,xe=P.isWebGLCubeRenderTarget===!0,Ae=ce.length>1;if(Ae||(fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture()),fe.__version=T.version,o.memory.textures++),xe){Y.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(T.mipmaps.length>0){Y.__webglFramebuffer[ie]=[];for(let ae=0;ae<T.mipmaps.length;ae++)Y.__webglFramebuffer[ie][ae]=n.createFramebuffer()}else Y.__webglFramebuffer[ie]=n.createFramebuffer()}else{if(T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ie=0;ie<T.mipmaps.length;ie++)Y.__webglFramebuffer[ie]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Ae)for(let ie=0,ae=ce.length;ie<ae;ie++){const ye=i.get(ce[ie]);ye.__webglTexture===void 0&&(ye.__webglTexture=n.createTexture(),o.memory.textures++)}if(P.samples>0&&ve(P)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ie=0;ie<ce.length;ie++){const ae=ce[ie];Y.__webglColorRenderbuffer[ie]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[ie]);const ye=s.convert(ae.format,ae.colorSpace),F=s.convert(ae.type),re=w(ae.internalFormat,ye,F,ae.normalized,ae.colorSpace,P.isXRRenderTarget===!0),ne=Ve(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,re,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,Y.__webglColorRenderbuffer[ie])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),Ue(Y.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(xe){t.bindTexture(n.TEXTURE_CUBE_MAP,fe.__webglTexture),Je(n.TEXTURE_CUBE_MAP,T);for(let ie=0;ie<6;ie++)if(T.mipmaps.length>0)for(let ae=0;ae<T.mipmaps.length;ae++)ue(Y.__webglFramebuffer[ie][ae],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ae);else ue(Y.__webglFramebuffer[ie],P,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);x(T)?M(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Ae){for(let ie=0,ae=ce.length;ie<ae;ie++){const ye=ce[ie],F=i.get(ye);let re=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(re=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,F.__webglTexture),Je(re,ye),ue(Y.__webglFramebuffer,P,ye,n.COLOR_ATTACHMENT0+ie,re,0),x(ye)&&M(re)}t.unbindTexture()}else{let ie=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ie=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,fe.__webglTexture),Je(ie,T),T.mipmaps.length>0)for(let ae=0;ae<T.mipmaps.length;ae++)ue(Y.__webglFramebuffer[ae],P,T,n.COLOR_ATTACHMENT0,ie,ae);else ue(Y.__webglFramebuffer,P,T,n.COLOR_ATTACHMENT0,ie,0);x(T)?M(ie):T.mipmaps.length>0&&n.texParameteri(ie,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&Qe(P)}function U(P){const T=P.textures;for(let Y=0,fe=T.length;Y<fe;Y++){const ce=T[Y];if(x(ce)&&ce.mipmapsAutoUpdate===!0){const xe=E(P),Ae=i.get(ce).__webglTexture;t.bindTexture(xe,Ae),M(xe),t.unbindTexture()}}}const $e=[];function Ge(P){if(P.samples>0){if(ve(P)===!1){const T=P.textures,Y=P.width,fe=P.height;let ce=n.COLOR_BUFFER_BIT;const xe=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=i.get(P),ie=T.length>1;if(ie)for(let ye=0;ye<T.length;ye++)t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let ye=0;ye<T.length;ye++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ce|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ce|=n.STENCIL_BUFFER_BIT)),ie){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[ye]);const F=i.get(T[ye]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,F,0)}n.blitFramebuffer(0,0,Y,fe,0,0,Y,fe,ce,n.NEAREST),l===!0&&($e.length=0,$e.push(n.COLOR_ATTACHMENT0+ye),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&$e.push(xe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$e))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ie)for(let ye=0;ye<T.length;ye++){t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[ye]);const F=i.get(T[ye]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,F,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){const T=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Ve(P){return Math.min(r.maxSamples,P.samples)}function ve(P){const T=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ft(P){const T=o.render.frame;c.get(P)!==T&&(c.set(P,T),P.update())}function De(P,T){const Y=P.colorSpace,fe=P.format,ce=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==ju&&Y!==Rr&&(ht.getTransfer(Y)===xt?(fe!==ki||ce!==Qn)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):gt("WebGLTextures: Unsupported texture color space:",Y)),T}function Ke(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(u.width=P.naturalWidth||P.width,u.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(u.width=P.displayWidth,u.height=P.displayHeight):(u.width=P.width,u.height=P.height),u}this.allocateTextureUnit=be,this.resetTextureUnits=X,this.getTextureUnits=$,this.setTextureUnits=le,this.setTexture2D=me,this.setTexture2DArray=Ee,this.setTexture3D=we,this.setTextureCube=ge,this.rebindTextures=Ze,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ve,this.dispose=D}function _R(n,e){function t(i,r=Rr){let s;const o=ht.getTransfer(r);if(i===Qn)return n.UNSIGNED_BYTE;if(i===Np)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ip)return n.UNSIGNED_SHORT_5_5_5_1;if(i===a_)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===l_)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===s_)return n.BYTE;if(i===o_)return n.SHORT;if(i===Ha)return n.UNSIGNED_SHORT;if(i===Lp)return n.INT;if(i===Gi)return n.UNSIGNED_INT;if(i===Ti)return n.FLOAT;if(i===In)return n.HALF_FLOAT;if(i===u_)return n.ALPHA;if(i===c_)return n.RGB;if(i===ki)return n.RGBA;if(i===Xr)return n.DEPTH_COMPONENT;if(i===Nr)return n.DEPTH_STENCIL;if(i===Dp)return n.RED;if(i===Up)return n.RED_INTEGER;if(i===ys)return n.RG;if(i===Fp)return n.RG_INTEGER;if(i===Op)return n.RGBA_INTEGER;if(i===xu||i===_u||i===yu||i===Mu)if(o===xt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===xu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_u)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===yu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Mu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===xu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_u)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===yu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Mu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xf||i===Yf||i===qf||i===$f)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Xf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Yf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===qf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$f)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Kf||i===Zf||i===Jf||i===Qf||i===jf||i===Ju||i===ed)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Kf||i===Zf)return o===xt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Jf)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Qf)return s.COMPRESSED_R11_EAC;if(i===jf)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Ju)return s.COMPRESSED_RG11_EAC;if(i===ed)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===td||i===nd||i===id||i===rd||i===sd||i===od||i===ad||i===ld||i===ud||i===cd||i===hd||i===fd||i===dd||i===pd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===td)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nd)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===id)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rd)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===sd)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===od)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ad)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ld)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ud)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===cd)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===hd)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fd)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dd)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===pd)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===md||i===gd||i===vd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===md)return o===xt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===gd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===vd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xd||i===_d||i===Qu||i===yd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===xd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===_d)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Qu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_o?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const yR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,MR=`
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

}`;class SR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new E_(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Pn({vertexShader:yR,fragmentShader:MR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ft(new Yr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class wR extends Ts{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,c=null,d=null,h=null,p=null,v=null;const y=typeof XRWebGLBinding<"u",g=new SR,f={},m=t.getContextAttributes();let x=null,M=null;const E=[],w=[],_=new de;let S=null,I=null;const R=new zn;R.viewport=new It;const b=new zn;b.viewport=new It;const N=[R,b],L=new Iw;let C=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let me=E[ee];return me===void 0&&(me=new hh,E[ee]=me),me.getTargetRaySpace()},this.getControllerGrip=function(ee){let me=E[ee];return me===void 0&&(me=new hh,E[ee]=me),me.getGripSpace()},this.getHand=function(ee){let me=E[ee];return me===void 0&&(me=new hh,E[ee]=me),me.getHandSpace()};function G(ee){const me=w.indexOf(ee.inputSource);if(me===-1)return;const Ee=E[me];Ee!==void 0&&(Ee.update(ee.inputSource,ee.frame,u||o),Ee.dispatchEvent({type:ee.type,data:ee.inputSource}))}function O(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",V);for(let ee=0;ee<E.length;ee++){const me=w[ee];me!==null&&(w[ee]=null,E[ee].disconnect(me))}C=null,D=null,g.reset();for(const ee in f)delete f[ee];if(e.setRenderTarget(x),p=null,h=null,d=null,r=null,M=null,be.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),I!==null){const ee=I.camera;ee.fov=I.fov,ee.zoom=I.zoom,ee.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){s=ee,i.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,i.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(ee){u=ee},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(ee){if(r=ee,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",O),r.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,we=null,ge=null;m.depth&&(ge=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=m.stencil?Nr:Xr,we=m.stencil?_o:Gi);const Fe={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(Fe),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new Dn(h.textureWidth,h.textureHeight,{format:ki,type:Qn,depthTexture:new Mo(h.textureWidth,h.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const Ee={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,Ee),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Dn(p.framebufferWidth,p.framebufferHeight,{format:ki,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),be.setContext(r),be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function V(ee){for(let me=0;me<ee.removed.length;me++){const Ee=ee.removed[me],we=w.indexOf(Ee);we>=0&&(w[we]=null,E[we].disconnect(Ee))}for(let me=0;me<ee.added.length;me++){const Ee=ee.added[me];let we=w.indexOf(Ee);if(we===-1){for(let Fe=0;Fe<E.length;Fe++)if(Fe>=w.length){w.push(Ee),we=Fe;break}else if(w[Fe]===null){w[Fe]=Ee,we=Fe;break}if(we===-1)break}const ge=E[we];ge&&ge.connect(Ee)}}function B(ee,me){me===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(me.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;let me=ee.near,Ee=ee.far;g.texture!==null&&(g.depthNear>0&&(me=g.depthNear),g.depthFar>0&&(Ee=g.depthFar)),L.near=b.near=R.near=me,L.far=b.far=R.far=Ee,(C!==L.near||D!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),C=L.near,D=L.far),L.layers.mask=ee.layers.mask|6,R.layers.mask=L.layers.mask&-5,b.layers.mask=L.layers.mask&-3;const we=ee.parent,ge=L.cameras;B(L,we);for(let Fe=0;Fe<ge.length;Fe++)B(ge[Fe],we);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&ee.isPerspectiveCamera&&(I={camera:ee,fov:ee.fov,zoom:ee.zoom}),X(ee,L,we)};function X(ee,me,Ee){Ee===null?ee.matrix.copy(me.matrixWorld):(ee.matrix.copy(Ee.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(me.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(me.projectionMatrix),ee.projectionMatrixInverse.copy(me.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=nc*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(ee){l=ee,h!==null&&(h.fixedFoveation=ee),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ee)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(ee){return f[ee]};let $=null;function le(ee,me){if(c=me.getViewerPose(u||o),v=me,c!==null){const Ee=c.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let we=!1;Ee.length!==L.cameras.length&&(L.cameras.length=0,we=!0);for(let Ye=0;Ye<Ee.length;Ye++){const Je=Ee[Ye];let ze=null;if(p!==null)ze=p.getViewport(Je);else{const W=d.getViewSubImage(h,Je);ze=W.viewport,Ye===0&&(e.setRenderTargetTextures(M,W.colorTexture,W.depthStencilTexture),e.setRenderTarget(M))}let se=N[Ye];se===void 0&&(se=new zn,se.layers.enable(Ye),se.viewport=new It,N[Ye]=se),se.matrix.fromArray(Je.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(Je.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(ze.x,ze.y,ze.width,ze.height),Ye===0&&(L.matrix.copy(se.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),we===!0&&L.cameras.push(se)}const ge=r.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){d=i.getBinding();const Ye=d.getDepthInformation(Ee[0]);Ye&&Ye.isValid&&Ye.texture&&g.init(Ye,r.renderState)}if(ge&&ge.includes("camera-access")&&y){e.state.unbindTexture(),d=i.getBinding();for(let Ye=0;Ye<Ee.length;Ye++){const Je=Ee[Ye].camera;if(Je){let ze=f[Je];ze||(ze=new E_,f[Je]=ze);const se=d.getCameraImage(Je);ze.sourceTexture=se}}}}for(let Ee=0;Ee<E.length;Ee++){const we=w[Ee],ge=E[Ee];we!==null&&ge!==void 0&&ge.update(we,me,u||o)}$&&$(ee,me),me.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:me}),v=null}const be=new k_;be.setAnimationLoop(le),this.setAnimationLoop=function(ee){$=ee},this.dispose=function(){}}}const ER=new _t,K_=new et;K_.set(-1,0,0,0,1,0,0,0,1);function TR(n,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,D_(n)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function r(g,f,m,x,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(g,f):f.isMeshLambertMaterial?(s(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(g,f),d(g,f)):f.isMeshPhongMaterial?(s(g,f),c(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(g,f),h(g,f),f.isMeshPhysicalMaterial&&p(g,f,M)):f.isMeshMatcapMaterial?(s(g,f),v(g,f)):f.isMeshDepthMaterial?s(g,f):f.isMeshDistanceMaterial?(s(g,f),y(g,f)):f.isMeshNormalMaterial?s(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?l(g,f,m,x):f.isSpriteMaterial?u(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Nn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Nn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);const m=e.get(f),x=m.envMap,M=m.envMapRotation;x&&(g.envMap.value=x,g.envMapRotation.value.setFromMatrix4(ER.makeRotationFromEuler(M)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(K_),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,m,x){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*m,g.scale.value=x*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function d(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function h(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,m){g.ior.value=f.ior,f.diffuseRoughness>0&&(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Nn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=m.texture,g.transmissionSamplerSize.value.set(m.width,m.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,f){f.matcap&&(g.matcap.value=f.matcap)}function y(g,f){const m=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(m.matrixWorld),g.nearDistance.value=m.shadow.camera.near,g.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function AR(n,e,t,i){let r={},s={};function o(m,x){const M=x.program;i.uniformBlockBinding(m,M,r[m.id])}function a(m,x){let M=r[m.id];M===void 0&&(v(m),M=l(m),r[m.id]=M,m.addEventListener("dispose",g));const E=x.program;i.updateUBOMapping(m,E);const w=e.render.frame;s[m.id]!==w&&(u(m),s[m.id]=w)}function l(m){const x=n.createBuffer(),M=m.__size,E=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,M,E),n.bindBuffer(n.UNIFORM_BUFFER,null),x}function u(m){const x=r[m.id],M=m.uniforms,E=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let w=0,_=M.length;w<_;w++){const S=M[w];if(Array.isArray(S))for(let I=0,R=S.length;I<R;I++)c(S[I],w,I,E);else c(S,w,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(m,x,M,E){if(h(m,x,M,E)===!0){const w=m.__offset,_=m.value;if(Array.isArray(_)){let S=0;for(let I=0;I<_.length;I++){const R=_[I],b=y(R,!0);d(R,m.__data,S),S+=b.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,m.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,m.__data)}}function d(m,x,M){typeof m=="number"||typeof m=="boolean"?x[M]=m:m.isMatrix3?(x[M]=m.elements[0],x[M+1]=m.elements[1],x[M+2]=m.elements[2],x[M+3]=0,x[M+4]=m.elements[3],x[M+5]=m.elements[4],x[M+6]=m.elements[5],x[M+7]=0,x[M+8]=m.elements[6],x[M+9]=m.elements[7],x[M+10]=m.elements[8],x[M+11]=0):ArrayBuffer.isView(m)?x.set(m.subarray(0,x.length-M),M):m.toArray(x,M)}function h(m,x,M,E){const w=m.value,_=x+"_"+M;if(Array.isArray(w)){E[_]===void 0&&(E[_]=[]);const S=E[_];let I=!1;for(let R=0;R<w.length;R++)p(w[R],S,R)===!0&&(I=!0);return I}return p(w,E,_)}function p(m,x,M){if(x[M]===void 0)return typeof m=="number"||typeof m=="boolean"?x[M]=m:ArrayBuffer.isView(m)?x[M]=m.slice():x[M]=m.clone(),!0;{const E=x[M];if(typeof m=="number"||typeof m=="boolean"){if(E!==m)return x[M]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(E.equals(m)===!1)return E.copy(m),!0}}return!1}function v(m){const x=m.uniforms;let M=0;const E=16;for(let _=0,S=x.length;_<S;_++){const I=Array.isArray(x[_])?x[_]:[x[_]];for(let R=0,b=I.length;R<b;R++){const N=I[R],L=Array.isArray(N.value)?N.value:[N.value],C=Array.isArray(x[_])||Array.isArray(N.value);let D=M;for(let O=0,V=L.length;O<V;O++){const B=L[O],X=y(B,C),$=M%E,le=$%X.boundary,be=$+le;M+=le,be!==0&&E-be<X.storage&&(M+=E-be),O===0&&(D=M),M+=X.storage}const G=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new G((M-D)/Float32Array.BYTES_PER_ELEMENT),N.__offset=D}}const w=M%E;return w>0&&(M+=E-w),m.__size=M,m.__cache={},this}function y(m,x){const M={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(M.boundary=4,M.storage=4):m.isVector2?(M.boundary=8,M.storage=8):m.isVector3||m.isColor?(M.boundary=16,M.storage=12):m.isVector4?(M.boundary=16,M.storage=16):m.isMatrix3?(M.boundary=16,M.storage=48):m.isMatrix4?(M.boundary=16,M.storage=64):m.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(M.boundary=16,M.storage=m.byteLength):je("WebGLRenderer: Unsupported uniform value type.",m),x===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(m){const x=m.target;x.removeEventListener("dispose",g),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function f(){for(const m in r)n.deleteBuffer(r[m]);r={},s={}}return{bind:o,update:a,dispose:f}}const RR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Di=null;function CR(){return Di===null&&(Di=new M_(RR,16,16,ys,In),Di.name="DFG_LUT",Di.minFilter=Bn,Di.magFilter=Bn,Di.wrapS=nr,Di.wrapT=nr,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}class bR{constructor(e={}){const{canvas:t=p1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:p=Qn}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=o;const y=p,g=new Set([Op,Fp,Up]),f=new Set([Qn,Gi,Ha,_o,Np,Ip]),m=new Uint32Array(4),x=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let E=null,w=null;const _=[],S=[];let I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let b=!1,N=null,L=null,C=null,D=null;this._outputColorSpace=Kn;let G=0,O=0,V=null,B=-1,X=null;const $=new It,le=new It;let be=null;const ee=new He(0);let me=0,Ee=t.width,we=t.height,ge=1,Fe=null,ot=null;const Ye=new It(0,0,Ee,we),Je=new It(0,0,Ee,we);let ze=!1;const se=new Va,W=new Gp;let K=!1,J=!1;const ue=new _t,Ue=new z,Te=new It,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ze=!1;function oe(){return V===null?ge:1}let U=i;function $e(A,H){return t.getContext(A,H)}let Ge,Ve,ve,ft,De,Ke,P,T,Y,fe,ce,xe,Ae,ie,ae,ye,F,re,ne,Re,Se,k,j;try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ep}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",Me,!1),U===null){const H="webgl2";if(U=$e(H,A),U===null)throw $e(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}he()}catch(A){throw t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),gt("WebGLRenderer: "+A.message),A}function he(){Ge=new NA(U),Ge.init(),Se=new _R(U,Ge),Ve=new MA(U,Ge,e,Se),ve=new vR(U,Ge),Ve.reversedDepthBuffer&&h&&ve.buffers.depth.setReversed(!0),L=U.createFramebuffer(),C=U.createFramebuffer(),D=U.createFramebuffer(),ft=new UA(U),De=new iR,Ke=new xR(U,Ge,ve,De,Ve,Se,ft),P=new LA(R),T=new Ow(U),k=new _A(U,T),Y=new IA(U,T,ft,k),fe=new OA(U,Y,T,k,ft),re=new FA(U,Ve,Ke),ae=new SA(De),ce=new nR(R,P,Ge,Ve,k,ae),xe=new TR(R,De),Ae=new sR,ie=new hR(Ge),F=new xA(R,P,ve,fe,v,l),ye=new gR(R,fe,Ve),j=new AR(U,ft,Ve,ve),ne=new yA(U,Ge,ft),Re=new DA(U,Ge,ft),ft.programs=ce.programs,R.capabilities=Ve,R.extensions=Ge,R.properties=De,R.renderLists=Ae,R.shadowMap=ye,R.state=ve,R.info=ft}y!==Qn&&(I=new kA(y,t.width,t.height,a,r,s));const q=new wR(R,U);this.xr=q,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const A=Ge.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Ge.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(A){A!==void 0&&(ge=A,this.setSize(Ee,we,!1))},this.getSize=function(A){return A.set(Ee,we)},this.setSize=function(A,H,te=!0){if(q.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=A,we=H,t.width=Math.floor(A*ge),t.height=Math.floor(H*ge),te===!0&&(t.style.width=A+"px",t.style.height=H+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(Ee*ge,we*ge).floor()},this.setDrawingBufferSize=function(A,H,te){Ee=A,we=H,ge=te,t.width=Math.floor(A*te),t.height=Math.floor(H*te),this.setViewport(0,0,A,H)},this.setEffects=function(A){if(y===Qn){gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let H=0;H<A.length;H++)if(A[H].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy($)},this.getViewport=function(A){return A.copy(Ye)},this.setViewport=function(A,H,te,Z){A.isVector4?Ye.set(A.x,A.y,A.z,A.w):Ye.set(A,H,te,Z),ve.viewport($.copy(Ye).multiplyScalar(oe()).round())},this.getScissor=function(A){return A.copy(Je)},this.setScissor=function(A,H,te,Z){A.isVector4?Je.set(A.x,A.y,A.z,A.w):Je.set(A,H,te,Z),ve.scissor(le.copy(Je).multiplyScalar(oe()).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(A){ve.setScissorTest(ze=A)},this.setOpaqueSort=function(A){Fe=A},this.setTransparentSort=function(A){ot=A},this.getClearColor=function(A){return A.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(A=!0,H=!0,te=!0){let Z=0;if(A){let Q=!1;if(V!==null){const Pe=V.texture.format;Q=g.has(Pe)}if(Q){const Pe=V.texture.type,Be=f.has(Pe),Ce=F.getClearColor(),Ie=F.getClearAlpha(),qe=Ce.r,tt=Ce.g,ut=Ce.b;Be?(m[0]=qe,m[1]=tt,m[2]=ut,m[3]=Ie,U.clearBufferuiv(U.COLOR,0,m)):(x[0]=qe,x[1]=tt,x[2]=ut,x[3]=Ie,U.clearBufferiv(U.COLOR,0,x))}else Z|=U.COLOR_BUFFER_BIT}H&&(Z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(Z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&U.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),N=A},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),F.dispose(),Ae.dispose(),ie.dispose(),Ke.dispose(),De.dispose(),P.dispose(),fe.dispose(),Y.dispose(),k.dispose(),j.dispose(),ce.dispose(),q.dispose(),q.removeEventListener("sessionstart",Wi),q.removeEventListener("sessionend",Li),Gt.stop()};function pe(A){A.preventDefault(),C0("WebGLRenderer: Context Lost."),b=!0}function ke(){C0("WebGLRenderer: Context Restored."),b=!1;const A=ft.autoReset,H=ye.enabled,te=ye.autoUpdate,Z=ye.needsUpdate,Q=ye.type;he(),ft.autoReset=A,ye.enabled=H,ye.autoUpdate=te,ye.needsUpdate=Z,ye.type=Q}function Me(A){gt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function rt(A){const H=A.target;H.removeEventListener("dispose",rt),St(H)}function St(A){Rt(A),De.remove(A)}function Rt(A){const H=De.get(A).programs;H!==void 0&&(H.forEach(function(te){ce.releaseProgram(te)}),A.isShaderMaterial&&ce.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,te,Z,Q,Pe){H===null&&(H=Qe);const Be=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Ce=ny(A,H,te,Z,Q);ve.setMaterial(Z,Be);let Ie=te.index,qe=1;if(Z.wireframe===!0){if(Ie=Y.getWireframeAttribute(te),Ie===void 0)return;qe=2}const tt=te.drawRange,ut=te.attributes.position;let We=tt.start*qe,ct=(tt.start+tt.count)*qe;Pe!==null&&(We=Math.max(We,Pe.start*qe),ct=Math.min(ct,(Pe.start+Pe.count)*qe)),Ie!==null?(We=Math.max(We,0),ct=Math.min(ct,Ie.count)):ut!=null&&(We=Math.max(We,0),ct=Math.min(ct,ut.count));const Vt=ct-We;if(Vt<0||Vt===1/0)return;k.setup(Q,Z,Ce,te,Ie);let wt,Mt=ne;if(Ie!==null&&(wt=T.get(Ie),Mt=Re,Mt.setIndex(wt)),Q.isMesh)Z.wireframe===!0?(ve.setLineWidth(Z.wireframeLinewidth*oe()),Mt.setMode(U.LINES)):Mt.setMode(U.TRIANGLES);else if(Q.isLine){let pn=Z.linewidth;pn===void 0&&(pn=1),ve.setLineWidth(pn*oe()),Q.isLineSegments?Mt.setMode(U.LINES):Q.isLineLoop?Mt.setMode(U.LINE_LOOP):Mt.setMode(U.LINE_STRIP)}else Q.isPoints?Mt.setMode(U.POINTS):Q.isSprite&&Mt.setMode(U.TRIANGLES);if(Q.isBatchedMesh)if(Ge.get("WEBGL_multi_draw"))Mt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const pn=Q._multiDrawStarts,Xe=Q._multiDrawCounts,Tn=Q._multiDrawCount,vt=Ie?T.get(Ie).bytesPerElement:1,Jr=De.get(Z).currentProgram.getUniforms();for(let mn=0;mn<Tn;mn++)Jr.setValue(U,"_gl_DrawID",mn),Mt.render(pn[mn]/vt,Xe[mn])}else if(Q.isInstancedMesh)Mt.renderInstances(We,Vt,Q.count);else if(te.isInstancedBufferGeometry){const pn=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Xe=Math.min(te.instanceCount,pn);Mt.renderInstances(We,Vt,Xe)}else Mt.render(We,Vt)};function Ht(A,H,te,Z){N!==null&&A.isNodeMaterial&&N.setObject(Z,A),K===!0&&ae.setState(A,te,!1),A.transparent===!0&&A.side===Sn&&A.forceSinglePass===!1?(A.side=Nn,A.needsUpdate=!0,No(A,H,Z),A.side=_s,A.needsUpdate=!0,No(A,H,Z),A.side=Sn):No(A,H,Z)}this.compile=function(A,H,te=null){te===null&&(te=A),N!==null&&N.renderStart(A,H,te),w=ie.get(te),w.init(H),S.push(w),te.traverseVisible(function(Q){Q.isLight&&Q.layers.test(H.layers)&&(w.pushLight(Q),Q.castShadow&&w.pushShadow(Q))}),A!==te&&A.traverseVisible(function(Q){Q.isLight&&Q.layers.test(H.layers)&&(w.pushLight(Q),Q.castShadow&&w.pushShadow(Q))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),J=this.localClippingEnabled,K=ae.init(this.clippingPlanes,J),K===!0&&ae.setGlobalState(this.clippingPlanes,H),N!==null&&ye.render(w.state.shadowsArray,te,H);const Z=new Set;return A.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Pe=Q.material;if(Pe)if(Array.isArray(Pe))for(let Be=0;Be<Pe.length;Be++){const Ce=Pe[Be];Ht(Ce,te,H,Q),Z.add(Ce)}else Ht(Pe,te,H,Q),Z.add(Pe)}),w=S.pop(),N!==null&&N.renderEnd(),Z},this.compileAsync=function(A,H,te=null){const Z=this.compile(A,H,te);return new Promise(Q=>{function Pe(){if(Z.forEach(function(Be){const Ie=De.get(Be).currentProgram;(Ie===void 0||Ie.isReady())&&Z.delete(Be)}),Z.size===0){Q(A);return}setTimeout(Pe,10)}Ge.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let En=null;function Wn(A){En&&En(A)}function Wi(){Gt.stop()}function Li(){Gt.start()}const Gt=new k_;Gt.setAnimationLoop(Wn),typeof self<"u"&&Gt.setContext(self),this.setAnimationLoop=function(A){En=A,q.setAnimationLoop(A),A===null?Gt.stop():Gt.start()},q.addEventListener("sessionstart",Wi),q.addEventListener("sessionend",Li),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;N!==null&&N.renderStart(A,H);const te=q.enabled===!0&&q.isPresenting===!0,Z=I!==null&&(V===null||te)&&I.begin(R,V);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(q.cameraAutoUpdate===!0&&q.updateCamera(H),H=q.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,H,V),w=ie.get(A,S.length),w.init(H),w.state.textureUnits=Ke.getTextureUnits(),S.push(w),ue.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?W.setFromArrayCamera(H):se.setFromProjectionMatrix(ue,Ai,H.reversedDepth),J=this.localClippingEnabled,K=ae.init(this.clippingPlanes,J),E=Ae.get(A,_.length),E.init(),_.push(E),this.info.render.frame++,q.enabled===!0&&q.isPresenting===!0){const Be=R.xr.getDepthSensingMesh();Be!==null&&Xn(Be,H,-1/0,R.sortObjects)}Xn(A,H,0,R.sortObjects),E.finish(),N!==null&&N.updateLights(w.state.lightsArray),R.sortObjects===!0&&E.sort(Fe,ot),Ze=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Ze&&F.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),K===!0&&ae.beginShadows();const Q=w.state.shadowsArray;if(ye.render(Q,A,H),K===!0&&ae.endShadows(),(Z&&I.hasRenderPass())===!1){const Be=E.opaque,Ce=E.transmissive;if(w.setupLights(),H.isArrayCamera){const Ie=H.cameras;if(Ce.length>0)for(let qe=0,tt=Ie.length;qe<tt;qe++){const ut=Ie[qe];ri(Be,Ce,A,ut)}Ze&&F.render(A);for(let qe=0,tt=Ie.length;qe<tt;qe++){const ut=Ie[qe];pi(E,A,ut,ut.viewport)}}else Ce.length>0&&ri(Be,Ce,A,H),Ze&&F.render(A),pi(E,A,H)}V!==null&&O===0&&(Ke.updateMultisampleRenderTarget(V),Ke.updateRenderTargetMipmap(V)),Z&&I.end(R),A.isScene===!0&&A.onAfterRender(R,A,H),k.resetDefaultState(),B=-1,X=null,S.pop(),S.length>0?(w=S[S.length-1],Ke.setTextureUnits(w.state.textureUnits),K===!0&&ae.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?E=_[_.length-1]:E=null,N!==null&&N.renderEnd()};function Xn(A,H,te,Z){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)te=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){const Be=H.isArrayCamera?W:se;if(!A.frustumCulled||A.intersectsFrustum(Be)){Z&&Te.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ue);const Ce=fe.update(A),Ie=A.material;Ie.visible&&E.push(A,Ce,Ie,te,Te.z,null,H)}}else if(A.isMesh||A.isLine||A.isPoints){const Be=H.isArrayCamera?W:se;if(!A.frustumCulled||A.intersectsFrustum(Be)){const Ce=fe.update(A),Ie=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Te.copy(A.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Te.copy(Ce.boundingSphere.center)),Te.applyMatrix4(A.matrixWorld).applyMatrix4(ue)),Array.isArray(Ie)){const qe=Ce.groups;for(let tt=0,ut=qe.length;tt<ut;tt++){const We=qe[tt],ct=Ie[We.materialIndex];ct&&ct.visible&&E.push(A,Ce,ct,te,Te.z,We,H)}}else Ie.visible&&E.push(A,Ce,Ie,te,Te.z,null,H)}}}const Pe=A.children;for(let Be=0,Ce=Pe.length;Be<Ce;Be++)Xn(Pe[Be],H,te,Z)}function pi(A,H,te,Z){const{opaque:Q,transmissive:Pe,transparent:Be}=A;w.setupLightsView(te),K===!0&&ae.setGlobalState(R.clippingPlanes,te),Z&&ve.viewport($.copy(Z)),Q.length>0&&mi(Q,H,te),Pe.length>0&&mi(Pe,H,te),Be.length>0&&mi(Be,H,te),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function ri(A,H,te,Z){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Z.id]===void 0){const We=Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Z.id]=new Dn(1,1,{generateMipmaps:!0,type:We?In:Qn,minFilter:Lr,samples:Math.max(4,Ve.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}const Pe=w.state.transmissionRenderTarget[Z.id],Be=Z.viewport||$;Pe.setSize(Be.z*R.transmissionResolutionScale,Be.w*R.transmissionResolutionScale);const Ce=R.getRenderTarget(),Ie=R.getActiveCubeFace(),qe=R.getActiveMipmapLevel();R.setRenderTarget(Pe),R.getClearColor(ee),me=R.getClearAlpha(),me<1&&R.setClearColor(16777215,.5),R.clear(),Ze&&F.render(te);const tt=R.toneMapping;R.toneMapping=rr;const ut=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),w.setupLightsView(Z),K===!0&&ae.setGlobalState(R.clippingPlanes,Z),mi(A,te,Z),Ke.updateMultisampleRenderTarget(Pe),Ke.updateRenderTargetMipmap(Pe),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let ct=0,Vt=H.length;ct<Vt;ct++){const wt=H[ct],{object:Mt,geometry:pn,material:Xe,group:Tn}=wt;if(Xe.side===Sn&&Mt.layers.test(Z.layers)){const vt=Xe.side;Xe.side=Nn,Xe.needsUpdate=!0,am(Mt,te,Z,pn,Xe,Tn),Xe.side=vt,Xe.needsUpdate=!0,We=!0}}We===!0&&(Ke.updateMultisampleRenderTarget(Pe),Ke.updateRenderTargetMipmap(Pe))}R.setRenderTarget(Ce,Ie,qe),R.setClearColor(ee,me),ut!==void 0&&(Z.viewport=ut),R.toneMapping=tt}function mi(A,H,te){const Z=H.isScene===!0?H.overrideMaterial:null;for(let Q=0,Pe=A.length;Q<Pe;Q++){const Be=A[Q],{object:Ce,geometry:Ie,group:qe}=Be;let tt=Be.material;tt.allowOverride===!0&&Z!==null&&(tt=Z),Ce.layers.test(te.layers)&&am(Ce,H,te,Ie,tt,qe)}}function am(A,H,te,Z,Q,Pe){N!==null&&Q.isNodeMaterial&&N.setObject(A,Q),A.onBeforeRender(R,H,te,Z,Q,Pe),A.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Q.onBeforeRender(R,H,te,Z,A,Pe),Q.transparent===!0&&Q.side===Sn&&Q.forceSinglePass===!1?(Q.side=Nn,Q.needsUpdate=!0,R.renderBufferDirect(te,H,Z,Q,A,Pe),Q.side=_s,Q.needsUpdate=!0,R.renderBufferDirect(te,H,Z,Q,A,Pe),Q.side=Sn):R.renderBufferDirect(te,H,Z,Q,A,Pe),A.onAfterRender(R,H,te,Z,Q,Pe)}function lm(A){let H=0;for(const te of A)te.texture!==null&&H++;return H}function No(A,H,te){H.isScene!==!0&&(H=Qe);const Z=De.get(A),Q=w.state.lights,Pe=w.state.shadowsArray,Be=Q.state.version,Ce=ce.getParameters(A,Q.state,Pe,H,te,w.state.lightProbeGridArray),Ie=ce.getProgramCacheKey(Ce);let qe=Z.programs;Z.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?H.environment:null,Z.fog=H.fog;const tt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Z.envMap=P.get(A.envMap||Z.environment,tt),Z.envMapRotation=Z.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,qe===void 0&&(A.addEventListener("dispose",rt),qe=new Map,Z.programs=qe,Z.programVariants=new Map);let ut=qe.get(Ie);if(ut!==void 0){if(Z.currentProgram===ut&&Z.lightsStateVersion===Be)return cm(A,Ce),ut}else Ce.uniforms=ce.getUniforms(A),N!==null&&A.isNodeMaterial&&N.build(A,te,Ce),A.onBeforeCompile(Ce,R),ut=ce.acquireProgram(Ce,Ie),qe.set(Ie,ut),Z.uniforms=Ce.uniforms;const We=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(We.clippingPlanes=ae.uniform),cm(A,Ce),Z.needsLights=ry(A),Z.lightsStateVersion=Be,Z.needsLights&&(We.ambientLightColor.value=Q.state.ambient,We.lightProbe.value=Q.state.probe,We.sunLights.value=Q.state.sun,We.sunLightShadows.value=Q.state.sunShadow,We.directionalLights.value=Q.state.directional,We.directionalLightShadows.value=Q.state.directionalShadow,We.spotLights.value=Q.state.spot,We.spotLightShadows.value=Q.state.spotShadow,We.rectAreaLights.value=Q.state.rectArea,We.ltc_1.value=Q.state.rectAreaLTC1,We.ltc_2.value=Q.state.rectAreaLTC2,We.pointLights.value=Q.state.point,We.pointLightShadows.value=Q.state.pointShadow,We.hemisphereLights.value=Q.state.hemi,We.sunShadowMatrix.value=Q.state.sunShadowMatrix,We.sunShadowCascade.value=Q.state.sunShadowCascade,We.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,We.spotLightMatrix.value=Q.state.spotLightMatrix,We.spotLightMap.value=Q.state.spotLightMap,We.pointShadowMatrix.value=Q.state.pointShadowMatrix),Z.numLightProbeGrids=lm(w.state.lightProbeGridArray),Z.currentProgram=ut,Z.uniformsList=null,ut}function ty(A,H,te,Z,Q){const Pe=De.get(A),Be=Pe.currentProgram.id+","+Z+","+Q;let Ce=Pe.programVariants.get(Be);return Ce===void 0?(Ce=No(A,H,te),Pe.programVariants.set(Be,Ce)):(Pe.currentProgram=Ce,Pe.uniformsList=null,Pe.outputColorSpace=Z,Pe.toneMapping=Q),Ce}function um(A){if(A.uniformsList===null){const H=A.currentProgram.getUniforms();A.uniformsList=Eu.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function cm(A,H){const te=De.get(A);te.outputColorSpace=H.outputColorSpace,te.batching=H.batching,te.batchingColor=H.batchingColor,te.instancing=H.instancing,te.instancingColor=H.instancingColor,te.instancingMorph=H.instancingMorph,te.skinning=H.skinning,te.morphTargets=H.morphTargets,te.morphNormals=H.morphNormals,te.morphColors=H.morphColors,te.morphTargetsCount=H.morphTargetsCount,te.numClippingPlanes=H.numClippingPlanes,te.numIntersection=H.numClipIntersection,te.vertexAlphas=H.vertexAlphas,te.vertexTangents=H.vertexTangents,te.toneMapping=H.toneMapping}function ny(A,H,te,Z,Q){H.isScene!==!0&&(H=Qe),Ke.resetTextureUnits();const Pe=H.fog,Be=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?H.environment:null,Ce=V===null?R.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ht.workingColorSpace,Ie=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,qe=P.get(Z.envMap||Be,Ie),tt=Z.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,ut=!!te.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),We=!!te.morphAttributes.position,ct=!!te.morphAttributes.normal,Vt=!!te.morphAttributes.color;let wt=rr;Z.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(wt=R.toneMapping);const Mt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,pn=Mt!==void 0?Mt.length:0,Xe=De.get(Z),Tn=w.state.lights;if(K===!0&&(J===!0||A!==X)){const Lt=A===X&&Z.id===B;ae.setState(Z,A,Lt)}let vt=!1,Jr=!1;Z.version===Xe.__version?Xe.needsLights&&Xe.lightsStateVersion!==Tn.state.version||Q.isBatchedMesh&&Xe.batching===!1||!Q.isBatchedMesh&&Xe.batching===!0||Q.isBatchedMesh&&Xe.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Xe.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Xe.instancing===!1||!Q.isInstancedMesh&&Xe.instancing===!0||Q.isSkinnedMesh&&Xe.skinning===!1||!Q.isSkinnedMesh&&Xe.skinning===!0||Q.isInstancedMesh&&Xe.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Xe.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Xe.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Xe.instancingMorph===!1&&Q.morphTexture!==null||Xe.envMap!==qe||Z.fog===!0&&Xe.fog!==Pe||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==ae.numPlanes||Xe.numIntersection!==ae.numIntersection)||Xe.vertexAlphas!==tt||Xe.vertexTangents!==ut||Xe.morphTargets!==We||Xe.morphNormals!==ct||Xe.morphColors!==Vt||Xe.morphTargetsCount!==pn||Xe.numLightProbeGrids!==lm(w.state.lightProbeGridArray)?vt=!0:(Xe.outputColorSpace!==Ce||Xe.toneMapping!==wt)&&(Jr=!0):(vt=!0,Xe.__version=Z.version);let mn=Xe.currentProgram;(vt===!0||Jr===!0)&&(mn=Jr===!0?ty(Z,H,Q,Ce,wt):No(Z,H,Q),N&&Z.isNodeMaterial&&N.onUpdateProgram(Z,mn,Xe));let al=!1,dr=!1,Qr=!1;const dt=mn.getUniforms(),an=Xe.uniforms;if(ve.useProgram(mn.program)&&(al=!0,dr=!0,Qr=!0),Z.id!==B&&(B=Z.id,dr=!0),al||X!==A){ve.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),dt.setValue(U,"projectionMatrix",A.projectionMatrix),dt.setValue(U,"viewMatrix",A.matrixWorldInverse);const jt=dt.map.cameraPosition;jt!==void 0&&jt.setValue(U,Ue.setFromMatrixPosition(A.matrixWorld)),Ve.logarithmicDepthBuffer&&dt.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&dt.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),X!==A&&(X=A,dr=!0,Qr=!0)}if(Xe.needsLights&&(Tn.state.sunShadowMap.length>0&&dt.setValue(U,"sunShadowMap",Tn.state.sunShadowMap,Ke),Tn.state.directionalShadowMap.length>0&&dt.setValue(U,"directionalShadowMap",Tn.state.directionalShadowMap,Ke),Tn.state.spotShadowMap.length>0&&dt.setValue(U,"spotShadowMap",Tn.state.spotShadowMap,Ke),Tn.state.pointShadowMap.length>0&&dt.setValue(U,"pointShadowMap",Tn.state.pointShadowMap,Ke)),Q.isSkinnedMesh){dt.setOptional(U,Q,"bindMatrix"),dt.setOptional(U,Q,"bindMatrixInverse");const Lt=Q.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),dt.setValue(U,"boneTexture",Lt.boneTexture,Ke))}Q.isBatchedMesh&&(dt.setOptional(U,Q,"batchingTexture"),dt.setValue(U,"batchingTexture",Q._matricesTexture,Ke),dt.setOptional(U,Q,"batchingIdTexture"),dt.setValue(U,"batchingIdTexture",Q._indirectTexture,Ke),dt.setOptional(U,Q,"batchingColorTexture"),Q._colorsTexture!==null&&dt.setValue(U,"batchingColorTexture",Q._colorsTexture,Ke));const gi=te.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&re.update(Q,te,mn),(dr||Xe.receiveShadow!==Q.receiveShadow)&&(Xe.receiveShadow=Q.receiveShadow,dt.setValue(U,"receiveShadow",Q.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&H.environment!==null&&(an.envMapIntensity.value=H.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=CR()),dr){if(dt.setValue(U,"toneMappingExposure",R.toneMappingExposure),Xe.needsLights&&iy(an,Qr),Pe&&Z.fog===!0&&xe.refreshFogUniforms(an,Pe),xe.refreshMaterialUniforms(an,Z,ge,we,w.state.transmissionRenderTarget[A.id]),Xe.needsLights&&Xe.numLightProbeGrids>0){const Lt=M;let jt=0;for(const Xi of w.state.lightProbeGridArray)Xi.texture!==null&&(Lt.textures[jt]=Xi.texture,Lt.min[jt]=Xi.boundingBox.min,Lt.max[jt]=Xi.boundingBox.max,Lt.resolution[jt]=Xi.resolution,jt++);for(const Xi in Lt)Lt[Xi].length=jt;an.probesSH.value=Lt.textures,an.probesMin.value=Lt.min,an.probesMax.value=Lt.max,an.probesResolution.value=Lt.resolution}Eu.upload(U,um(Xe),an,Ke)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Eu.upload(U,um(Xe),an,Ke),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&dt.setValue(U,"center",Q.center),dt.setValue(U,"modelViewMatrix",Q.modelViewMatrix),dt.setValue(U,"normalMatrix",Q.normalMatrix),dt.setValue(U,"modelMatrix",Q.matrixWorld),Z.uniformsGroups!==void 0){const Lt=Z.uniformsGroups;for(let jt=0,Xi=Lt.length;jt<Xi;jt++){const fm=Lt[jt];j.update(fm,mn),j.bind(fm,mn)}}return mn}function iy(A,H){A.ambientLightColor.needsUpdate=H,A.lightProbe.needsUpdate=H,A.sunLights.needsUpdate=H,A.sunLightShadows.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function ry(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(A,H,te){const Z=De.get(A);Z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),De.get(A.texture).__webglTexture=H,De.get(A.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:te,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,H){const te=De.get(A);te.__webglFramebuffer=H,te.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(A,H=0,te=0){V=A,G=H,O=te;let Z=null,Q=!1,Pe=!1;if(A){const Ce=De.get(A);if(Ce.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(U.FRAMEBUFFER,Ce.__webglFramebuffer),$.copy(A.viewport),le.copy(A.scissor),be=A.scissorTest,ve.viewport($),ve.scissor(le),ve.setScissorTest(be),B=-1;return}else if(Ce.__webglFramebuffer===void 0)Ke.setupRenderTarget(A);else if(Ce.__hasExternalTextures)Ke.rebindTextures(A,De.get(A.texture).__webglTexture,De.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const tt=A.depthTexture;if(Ce.__boundDepthTexture!==tt){if(tt!==null&&De.has(tt)&&(A.width!==tt.image.width||A.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ke.setupDepthRenderbuffer(A)}}const Ie=A.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Pe=!0);const qe=De.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(qe[H])?Z=qe[H][te]:Z=qe[H],Q=!0):A.samples>0&&Ke.useMultisampledRTT(A)===!1?Z=De.get(A).__webglMultisampledFramebuffer:Array.isArray(qe)?Z=qe[te]:Z=qe,$.copy(A.viewport),le.copy(A.scissor),be=A.scissorTest}else $.copy(Ye).multiplyScalar(ge).floor(),le.copy(Je).multiplyScalar(ge).floor(),be=ze;if(te!==0&&(Z=L),ve.bindFramebuffer(U.FRAMEBUFFER,Z)&&ve.drawBuffers(A,Z),ve.viewport($),ve.scissor(le),ve.setScissorTest(be),Q){const Ce=De.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ce.__webglTexture,te)}else if(Pe){const Ce=H;for(let Ie=0;Ie<A.textures.length;Ie++){const qe=De.get(A.textures[Ie]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ie,qe.__webglTexture,te,Ce)}}else if(A!==null&&te!==0){const Ce=De.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ce.__webglTexture,te)}B=-1};function hm(A){const H=De.get(A);return(H.__readFormat!==A.format||H.__readType!==A.type)&&(H.__readFormat=A.format,H.__readType=A.type,H.__formatReadable=Ve.textureFormatReadable(A.format),H.__typeReadable=Ve.textureTypeReadable(A.type)),H}this.readRenderTargetPixels=function(A,H,te,Z,Q,Pe,Be,Ce=0){if(!(A&&A.isWebGLRenderTarget)){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=De.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Be!==void 0&&(Ie=Ie[Be],Array.isArray(Ie)&&(Ie=Ie[0])),Ie){ve.bindFramebuffer(U.FRAMEBUFFER,Ie);try{const qe=A.textures[Ce],tt=qe.format,ut=qe.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ce);const We=hm(qe);if(We.__formatReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(We.__typeReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-Z&&te>=0&&te<=A.height-Q&&U.readPixels(H,te,Z,Q,Se.convert(tt),Se.convert(ut),Pe)}finally{const qe=V!==null?De.get(V).__webglFramebuffer:null;ve.bindFramebuffer(U.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(A,H,te,Z,Q,Pe,Be,Ce=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=De.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Be!==void 0&&(Ie=Ie[Be],Array.isArray(Ie)&&(Ie=Ie[0])),Ie)if(H>=0&&H<=A.width-Z&&te>=0&&te<=A.height-Q){ve.bindFramebuffer(U.FRAMEBUFFER,Ie);const qe=A.textures[Ce],tt=qe.format,ut=qe.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ce);const We=hm(qe);if(We.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(We.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ct=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ct),U.bufferData(U.PIXEL_PACK_BUFFER,Pe.byteLength,U.STREAM_READ),U.readPixels(H,te,Z,Q,Se.convert(tt),Se.convert(ut),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);const Vt=V!==null?De.get(V).__webglFramebuffer:null;ve.bindFramebuffer(U.FRAMEBUFFER,Vt);const wt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await m1(U,wt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ct),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Pe),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(ct),U.deleteSync(wt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,H=null,te=0){const Z=Math.pow(2,-te),Q=Math.floor(A.image.width*Z),Pe=Math.floor(A.image.height*Z),Be=H!==null?H.x:0,Ce=H!==null?H.y:0;Ke.setTexture2D(A,0),U.copyTexSubImage2D(U.TEXTURE_2D,te,0,0,Be,Ce,Q,Pe),ve.unbindTexture()},this.copyTextureToTexture=function(A,H,te=null,Z=null,Q=0,Pe=0){let Be,Ce,Ie,qe,tt,ut,We,ct,Vt;const wt=A.isCompressedTexture?A.mipmaps[Pe]:A.image;if(te!==null)Be=te.max.x-te.min.x,Ce=te.max.y-te.min.y,Ie=te.isBox3?te.max.z-te.min.z:1,qe=te.min.x,tt=te.min.y,ut=te.isBox3?te.min.z:0;else{const dt=Math.pow(2,-Q);Be=Math.floor(wt.width*dt),Ce=Math.floor(wt.height*dt),A.isDataArrayTexture?Ie=wt.depth:A.isData3DTexture?Ie=Math.floor(wt.depth*dt):Ie=1,qe=0,tt=0,ut=0}Z!==null?(We=Z.x,ct=Z.y,Vt=Z.z):(We=0,ct=0,Vt=0);const Mt=Se.convert(H.format),pn=Se.convert(H.type);let Xe;H.isData3DTexture?(Ke.setTexture3D(H,0),Xe=U.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Ke.setTexture2DArray(H,0),Xe=U.TEXTURE_2D_ARRAY):(Ke.setTexture2D(H,0),Xe=U.TEXTURE_2D),ve.activeTexture(U.TEXTURE0),ve.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,H.flipY),ve.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),ve.pixelStorei(U.UNPACK_ALIGNMENT,H.unpackAlignment);const Tn=ve.getParameter(U.UNPACK_ROW_LENGTH),vt=ve.getParameter(U.UNPACK_IMAGE_HEIGHT),Jr=ve.getParameter(U.UNPACK_SKIP_PIXELS),mn=ve.getParameter(U.UNPACK_SKIP_ROWS),al=ve.getParameter(U.UNPACK_SKIP_IMAGES);ve.pixelStorei(U.UNPACK_ROW_LENGTH,wt.width),ve.pixelStorei(U.UNPACK_IMAGE_HEIGHT,wt.height),ve.pixelStorei(U.UNPACK_SKIP_PIXELS,qe),ve.pixelStorei(U.UNPACK_SKIP_ROWS,tt),ve.pixelStorei(U.UNPACK_SKIP_IMAGES,ut);const dr=A.isDataArrayTexture||A.isData3DTexture,Qr=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){const dt=De.get(A),an=De.get(H),gi=De.get(dt.__renderTarget),Lt=De.get(an.__renderTarget);ve.bindFramebuffer(U.READ_FRAMEBUFFER,gi.__webglFramebuffer),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let jt=0;jt<Ie;jt++)dr&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,De.get(A).__webglTexture,Q,ut+jt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,De.get(H).__webglTexture,Pe,Vt+jt)),U.blitFramebuffer(qe,tt,qe+Be,tt+Ce,We,ct,We+Be,ct+Ce,U.DEPTH_BUFFER_BIT,U.NEAREST);ve.bindFramebuffer(U.READ_FRAMEBUFFER,null),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Q!==0||A.isRenderTargetTexture||De.has(A)){const dt=De.get(A),an=De.get(H);ve.bindFramebuffer(U.READ_FRAMEBUFFER,C),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,D);for(let gi=0;gi<Ie;gi++)dr?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,dt.__webglTexture,Q,ut+gi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,dt.__webglTexture,Q),Qr?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,an.__webglTexture,Pe,Vt+gi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,an.__webglTexture,Pe),Q!==0?U.blitFramebuffer(qe,tt,qe+Be,tt+Ce,We,ct,We+Be,ct+Ce,U.COLOR_BUFFER_BIT,U.NEAREST):Qr?U.copyTexSubImage3D(Xe,Pe,We,ct,Vt+gi,qe,tt,Be,Ce):U.copyTexSubImage2D(Xe,Pe,We,ct,qe,tt,Be,Ce);ve.bindFramebuffer(U.READ_FRAMEBUFFER,null),ve.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Qr?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(Xe,Pe,We,ct,Vt,Be,Ce,Ie,Mt,pn,wt.data):H.isCompressedArrayTexture?U.compressedTexSubImage3D(Xe,Pe,We,ct,Vt,Be,Ce,Ie,Mt,wt.data):U.texSubImage3D(Xe,Pe,We,ct,Vt,Be,Ce,Ie,Mt,pn,wt):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Pe,We,ct,Be,Ce,Mt,pn,wt.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Pe,We,ct,wt.width,wt.height,Mt,wt.data):U.texSubImage2D(U.TEXTURE_2D,Pe,We,ct,Be,Ce,Mt,pn,wt);ve.pixelStorei(U.UNPACK_ROW_LENGTH,Tn),ve.pixelStorei(U.UNPACK_IMAGE_HEIGHT,vt),ve.pixelStorei(U.UNPACK_SKIP_PIXELS,Jr),ve.pixelStorei(U.UNPACK_SKIP_ROWS,mn),ve.pixelStorei(U.UNPACK_SKIP_IMAGES,al),Pe===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&U.generateMipmap(Xe),ve.unbindTexture()},this.initRenderTarget=function(A){De.get(A).__webglFramebuffer===void 0&&Ke.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ke.setTextureCube(A,0):A.isData3DTexture?Ke.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ke.setTexture2DArray(A,0):Ke.setTexture2D(A,0),ve.unbindTexture()},this.resetState=function(){G=0,O=0,V=null,ve.reset(),k.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}}const PR=130.81,tn=n=>PR*Math.pow(2,n/12),Nh=[[-12,-5,2,4],[-15,-8,0,7],[-10,-3,5,9],[-17,-5,0,4]],Ih=[12,14,16,19,21,24,26,28,31,33,36,38,40,43,45,48];function LR(n){const{ctx:e,out:t}=n.audio,i=e.createGain();i.connect(t);const r=e.createBuffer(2,Math.floor(e.sampleRate*3.2),e.sampleRate);for(let b=0;b<2;b+=1){const N=r.getChannelData(b);let L=0;for(let C=0;C<N.length;C+=1){const D=C/N.length;L+=(Math.random()*2-1-L)*(.5-D*.38),N[C]=L*Math.pow(1-D,2.6)*1.6}}const s=e.createConvolver();s.buffer=r;const o=e.createGain();o.gain.value=.42,s.connect(o).connect(t);const a=e.createGain();a.connect(s);const l=e.createBuffer(1,e.sampleRate*2,e.sampleRate),u=l.getChannelData(0);for(let b=0;b<u.length;b+=1)u[b]=Math.random()*2-1;const c=(b,N,L,C)=>{const D=e.createBufferSource();D.buffer=l,D.loop=!0;const G=e.createBiquadFilter();G.type=b,G.frequency.value=N,G.Q.value=L;const O=e.createGain();return O.gain.value=C,D.connect(G).connect(O).connect(i),D.start(0,Math.random()),{filter:G,gain:O}},d=c("lowpass",140,.6,.34),h=c("bandpass",320,.8,.06),p=c("bandpass",620,.9,0),v=e.createBiquadFilter();v.type="lowpass",v.frequency.value=420;const y=e.createGain();y.gain.value=0,v.connect(y).connect(i),y.connect(a);const g=Nh[0].map(b=>[-6,5].map(N=>{const L=e.createOscillator();return L.type="sawtooth",L.frequency.value=tn(b),L.detune.value=N,L.connect(v),L.start(),L})),f=e.createGain();f.gain.value=0,f.connect(i);for(const b of[46,49.2]){const N=e.createOscillator();N.type="triangle",N.frequency.value=b,N.connect(f),N.start()}const m=(b,N,L,C,D,G,O=.3,V=.008)=>{const B=e.createOscillator(),X=e.createGain();if(B.type=b,B.frequency.setValueAtTime(N,C),L!==N&&B.frequency.exponentialRampToValueAtTime(Math.max(20,L),C+D),X.gain.setValueAtTime(1e-4,C),X.gain.exponentialRampToValueAtTime(G,C+V),X.gain.exponentialRampToValueAtTime(1e-4,C+D),B.connect(X).connect(i),O>0){const $=e.createGain();$.gain.value=O,X.connect($).connect(a)}B.start(C),B.stop(C+D+.05)},x=(b,N,L,C,D,G,O=.2,V=.01,B=.8)=>{const X=e.createBufferSource();X.buffer=l,X.loop=!0;const $=e.createBiquadFilter();$.type=b,$.Q.value=B,$.frequency.setValueAtTime(N,C),L!==N&&$.frequency.exponentialRampToValueAtTime(L,C+D);const le=e.createGain();if(le.gain.setValueAtTime(1e-4,C),le.gain.exponentialRampToValueAtTime(G,C+V),le.gain.exponentialRampToValueAtTime(1e-4,C+D),X.connect($).connect(le).connect(i),O>0){const be=e.createGain();be.gain.value=O,le.connect(be).connect(a)}X.start(C,Math.random()),X.stop(C+D+.05)},M=(b,N,L,C)=>{for(const[D,G,O]of[[1,1,1],[2.01,.45,.7],[2.76,.3,.5],[5.4,.12,.25]])m("sine",tn(b)*D,tn(b)*D,N,C*O,L*G,.8,.004)},E=(b,N,L)=>{for(let C=0;C<N;C+=1){const D=380+Math.random()*700;m("sine",D,D*1.9,b+C*.055+Math.random()*.05,.07+Math.random()*.06,L*(.5+Math.random()*.5),.4,.01)}};let w=0,_=0,S=0,I=0,R=0;return{update(b,N){R+=b;const L=e.currentTime;for(d.gain.gain.setTargetAtTime(.3+Math.sin(R*.23)*.06+N.tide*.12,L,.5),h.filter.frequency.setTargetAtTime(280+Math.sin(R*.31)*120+N.tide*260,L,.5),h.gain.gain.setTargetAtTime(.05+Math.sin(R*.41)*.025+N.tide*.12,L,.5),p.gain.gain.setTargetAtTime(N.speed*.045*(.7+.3*Math.sin(R*6)),L,.09),v.frequency.setTargetAtTime(360+N.warmth*1300-N.tide*120,L,1),y.gain.setTargetAtTime(.042+N.warmth*.02,L,1.4),f.gain.setTargetAtTime(N.danger*.2,L,.25),L>=_&&(_=L+8.5,w=(w+1)%Nh.length,g.forEach((C,D)=>C.forEach(G=>G.frequency.setTargetAtTime(tn(Nh[w][D]),L,1.2)))),S<L-1&&(S=L);S<L+.15;){if(Math.random()<.2+N.warmth*.5){const C=Ih[Math.floor(Math.random()*8)];m("sine",tn(C),tn(C),S,1.9,.028+N.warmth*.02,1,.02)}S+=.7}I<L-6&&(I=L+1),N.playing&&L>=I&&(I=L+3.8-N.speed,x("bandpass",900,1500,L,.9,.028,.2,.35,2.4),E(L+1.25,5,.03))},play(b,N=0){const L=e.currentTime+.005;if(b==="chime")M(19,L,.17,2.6),M(24,L+.16,.13,2.4),M(28,L+.32,.1,2.2);else if(b==="still")m("triangle",200,150,L,.12,.09,.1);else if(b==="flare")x("lowpass",3800,240,L,1,.55,.6,.008),m("sine",150,44,L,.7,.5,.3),m("triangle",1250,420,L,.5,.08,.8);else if(b==="kick")x("bandpass",380,1300,L,.36,.34,.3,.03,1.1),E(L+.06,6,.06);else if(b==="penned"){const C=Ih[Math.min(Ih.length-1,N)];M(C,L,.15,1.8),E(L+.05,4,.05)}else b==="closed"?([0,4,7,12,16].forEach((C,D)=>M(C+12,L+D*.11,.13,2.8)),x("lowpass",260,700,L,1.2,.22,.5,.2)):b==="leaves"?(m("sawtooth",52,38,L,1.8,.12,.6,.5),x("lowpass",180,420,L,1.6,.3,.5,.5)):b==="coil"?(x("highpass",1600,4600,L,.85,.15,.4,.6),m("sawtooth",70,118,L,.85,.12,.3,.6)):b==="strike"?(x("bandpass",1500,260,L,.4,.55,.4,.01,1),m("sine",130,40,L,.35,.4,.2)):b==="catch"?(m("square",150,62,L,.22,.14,.3),M(13,L+.02,.12,1.1),M(18,L+.1,.1,1.1)):b==="drop"?([12,16,19,24].forEach((C,D)=>M(C,L+D*.07,.12,1.4)),E(L,9,.06)):b==="eaten"?(m("sine",tn(7),tn(-5),L,1.4,.16,.9,.02),m("sine",tn(3),tn(-9),L+.12,1.5,.13,.9,.02),x("lowpass",300,90,L,.9,.4,.5)):b==="bite"?(m("square",118,44,L,.3,.2,.2),x("lowpass",620,130,L,.35,.6,.3),E(L+.05,14,.07)):b==="driven"?(m("sawtooth",210,52,L,.8,.13,.7),x("bandpass",1700,320,L,.7,.24,.6)):b==="tide"?(m("sine",tn(-12),tn(-12),L,2.8,.34,.7,.12),m("sine",tn(-5),tn(-5),L+.02,2.4,.16,.7,.12)):b==="ready"?m("sine",tn(31),tn(31),L,.3,.035,.6):b==="win"?[0,4,7,12,16,19,24,28].forEach((C,D)=>M(C+7,L+D*.15,.13,3)):[7,4,0,-5,-12].forEach((C,D)=>m("triangle",tn(C),tn(C-.4),L+D*.36,2,.16,.9,.04))}}}function NR(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,l=new Pt;l.morphTargetsRelative=a;let u=0;for(let c=0;c<n.length;++c){const d=n[c];let h=0,p=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const v in d.attributes){if(!i.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+v+'" attribute exists among all geometries, or in none of them.'),null;s[v]===void 0&&(s[v]=[]),s[v].push(d.attributes[v]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const v in d.morphAttributes){if(!r.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[v].length!==n[0].morphAttributes[v].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+v+'" morph attribute.'),null;o[v]===void 0&&(o[v]=[]),o[v].push(d.morphAttributes[v]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let v;if(t)v=d.index.count;else if(d.attributes.position!==void 0)v=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,v,c),u+=v}}if(t){let c=0;const d=[];for(let h=0;h<n.length;++h){const p=n[h].index;for(let v=0;v<p.count;++v)d.push(p.getX(v)+c);c+=n[h].attributes.position.count}l.setIndex(d)}for(const c in s){const d=Pg(s[c]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,d)}for(const c in o){const d=o[c][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let h=0;h<d;++h){const p=[];for(let y=0;y<o[c].length;++y)p.push(o[c][y][h]);const v=Pg(p);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(v)}}}return l}function Pg(n){let e,t,i,r=-1,s=0;for(let u=0;u<n.length;++u){const c=n[u];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=c.itemSize),t!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=c.gpuType),r!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*t}const o=new e(s),a=new fn(o,t,i);let l=0;for(let u=0;u<n.length;++u){const c=n[u];if(c.isInterleavedBufferAttribute){const d=l/t;for(let h=0,p=c.count;h<p;h++)for(let v=0;v<t;v++){const y=c.getComponent(h,v);a.setComponent(h+d,v,y)}}else o.set(c.array,l);l+=c.count*t}return r!==void 0&&(a.gpuType=r),a}function Rs(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function hi(n,e,t,i){const r=new Float32Array(n*n),s=Rs(i);let o=.5,a=0,l=e;for(let u=0;u<t;u+=1){const c=new Float32Array(l*l);for(let h=0;h<c.length;h+=1)c[h]=s();const d=n/l;for(let h=0;h<n;h+=1){const p=h/d,v=Math.floor(p)%l,y=(v+1)%l;let g=p-Math.floor(p);g=g*g*(3-2*g);for(let f=0;f<n;f+=1){const m=f/d,x=Math.floor(m)%l,M=(x+1)%l;let E=m-Math.floor(m);E=E*E*(3-2*E);const w=c[v*l+x],_=c[v*l+M],S=c[y*l+x],I=c[y*l+M];r[h*n+f]+=o*(w+(_-w)*E+(S-w)*g+(w-_-S+I)*E*g)}}a+=o,o*=.5,l*=2}for(let u=0;u<r.length;u+=1)r[u]/=a;return r}function qt(n,e,t){const i=new X1(n);return e&&(i.wrapS=Ba,i.wrapT=Ba),t&&(i.colorSpace=Kn),i.anisotropy=8,i.needsUpdate=!0,i}function jp(n){return n.getContext("2d")}function on(n,e,t){const i=n.canvas2d(e,e),r=jp(i),s=r.createImageData(e,e);for(let o=0;o<e;o+=1)for(let a=0;a<e;a+=1){const l=o*e+a,u=t(l,a,o);s.data[l*4]=Math.max(0,Math.min(255,u[0]*255)),s.data[l*4+1]=Math.max(0,Math.min(255,u[1]*255)),s.data[l*4+2]=Math.max(0,Math.min(255,u[2]*255)),s.data[l*4+3]=255}return r.putImageData(s,0,0),i}function IR(n){const t=hi(512,3,4,11),i=hi(512,64,2,12),r=hi(512,4,4,13),s=new Float32Array(512*512);for(let l=0;l<512;l+=1)for(let u=0;u<512;u+=1){const c=l*512+u,d=Math.sin(l/512*Math.PI*2*9+(t[c]-.5)*26);s[c]=.5+d*.24*Math.max(.1,r[c]*2.6-.75)+(i[c]-.5)*.3}const o=on(n,512,l=>{const u=.62+(s[l]-.5)*.3+(r[l]-.5)*.35,c=i[l]>.83?.22:0;return[.86*u+c,.78*u+c,.6*u+c]}),a=on(n,512,l=>[s[l],s[l],s[l]]);return{map:qt(o,!0,!0),bump:qt(a,!0,!1)}}function DR(n){const t=hi(512,4,6,21),i=hi(512,5,4,22),r=hi(512,32,3,23),s=on(n,512,a=>{const l=.35+t[a]*.95-Math.max(0,r[a]-.6)*1.4,u=Math.min(1,Math.max(0,(i[a]-.54)*4))*r[a],c=Math.min(1,Math.max(0,(.44-i[a])*4))*r[a];return[l*(.56+u*.3-c*.12),l*(.52-u*.06+c*.06),l*(.5+u*.04-c*.18)]}),o=on(n,512,a=>{const l=t[a]*.8+.2-Math.max(0,r[a]-.58)*1.6;return[l,l,l]});return{map:qt(s,!0,!0),bump:qt(o,!0,!1)}}function UR(n){const t=hi(256,8,3,31),i=256/16,r=(a,l)=>{const u=Math.floor(l/i),c=(a+u%2*i*.5)%i-i/2,d=l%i-i/2;return Math.max(0,1-Math.hypot(c,d)/(i*.46))},s=on(n,256,(a,l,u)=>{const c=.55+r(l,u)*.4+(t[a]-.5)*.4;return[c,c,c]}),o=on(n,256,(a,l,u)=>{const c=r(l,u)*.8+t[a]*.2;return[c,c,c]});return{map:qt(s,!0,!0),bump:qt(o,!0,!1)}}function FR(n){const t=hi(256,6,4,41),i=(o,a,l)=>{const u=Math.abs(a/256-.5)*2,c=Math.max(0,1-u*9),d=Math.sin(l/256*Math.PI*2*9+u*5)*.5+.5;return .4+c*.4+d*u*.35+(t[o]-.5)*.4},r=on(n,256,(o,a,l)=>{const u=.45+i(o,a,l)*.65;return[u,u,u*.92]}),s=on(n,256,(o,a,l)=>{const u=i(o,a,l);return[u,u,u]});return{map:qt(r,!0,!0),bump:qt(s,!0,!1)}}function OR(n){const t=hi(128,8,3,51),i=o=>Math.pow(Math.abs(Math.sin(o/128*Math.PI*4)),.6),r=on(n,128,(o,a,l)=>{const u=.42+i(l)*.5+(t[o]-.5)*.25;return[u,u,u]}),s=on(n,128,(o,a,l)=>{const u=i(l)*.85+t[o]*.15;return[u,u,u]});return{map:qt(r,!0,!0),bump:qt(s,!0,!1)}}function zR(n){const t=Z_(256,9,61),i=hi(256,8,3,62),r=on(n,256,o=>{const a=Math.max(0,1-t[o]*5),l=.7+i[o]*.6;return[(.13+a*.5)*l,(.2+a*.52)*l,(.1+a*.2)*l]}),s=on(n,256,o=>{const a=Math.min(1,t[o]*3)*.7+i[o]*.3;return[a,a,a]});return{map:qt(r,!0,!0),bump:qt(s,!0,!1)}}function kR(n){const t=hi(128,8,3,71),i=(o,a)=>.5+.25*Math.sin(o/128*Math.PI*32)+.25*Math.sin(a/128*Math.PI*32),r=on(n,128,(o,a,l)=>{const u=.8+i(a,l)*.05+(t[o]-.5)*.35;return[u,u,u]}),s=on(n,128,(o,a,l)=>{const u=i(a,l);return[u,u,u]});return{map:qt(r,!0,!0),bump:qt(s,!0,!1)}}function BR(n){const t=hi(256,4,5,81),i=(o,a)=>.5+.5*Math.sin(a/256*Math.PI*24+t[o]*9),r=on(n,256,(o,a)=>{const l=.45+i(o,a)*.3+t[o]*.4;return[.72*l,.6*l,.46*l]}),s=on(n,256,(o,a)=>{const l=i(o,a);return[l,l,l]});return{map:qt(r,!0,!0),bump:qt(s,!0,!1)}}function Z_(n,e,t){const i=Rs(t),r=new Float32Array(e*e),s=new Float32Array(e*e);for(let a=0;a<r.length;a+=1)r[a]=i(),s[a]=i();const o=new Float32Array(n*n);for(let a=0;a<n;a+=1)for(let l=0;l<n;l+=1){const u=l/n*e,c=a/n*e,d=Math.floor(u),h=Math.floor(c);let p=9,v=9;for(let y=-1;y<=1;y+=1)for(let g=-1;g<=1;g+=1){const f=(h+y+e)%e*e+(d+g+e)%e,m=Math.hypot(d+g+r[f]-u,h+y+s[f]-c);m<p?(v=p,p=m):m<v&&(v=m)}o[a*n+l]=v-p}return o}function HR(n){const t=Z_(256,6,91),i=on(n,256,r=>{const s=Math.pow(Math.max(0,1-t[r]*1.5),2.2);return[s,s,s]});return qt(i,!0,!1)}function GR(n){const t=n.canvas2d(128,128),i=jp(t);i.clearRect(0,0,128,128),i.strokeStyle="#d9c9a0",i.lineWidth=7,i.beginPath();for(let r=-1;r<=2;r+=1)i.moveTo(r*64-64,-64),i.lineTo(r*64+128,128),i.moveTo(r*64+128,-64),i.lineTo(r*64-64,128);return i.stroke(),qt(t,!0,!0)}function J_(n){const t=n.canvas2d(128,128),i=jp(t),r=i.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return r.addColorStop(0,"rgba(255, 255, 255, 1)"),r.addColorStop(.25,"rgba(255, 255, 255, 0.45)"),r.addColorStop(.6,"rgba(255, 255, 255, 0.1)"),r.addColorStop(1,"rgba(255, 255, 255, 0)"),i.fillStyle=r,i.fillRect(0,0,128,128),qt(t,!1,!0)}function VR(n){const e=on(n,128,(t,i,r)=>{const s=Math.sin(i/127*Math.PI),o=s*s*Math.pow(1-r/127,1.4)*Math.min(1,r/12);return[o,o,o]});return qt(e,!1,!0)}function Zn(n,e,t){const i=n.index?n.toNonIndexed():n,r=i.attributes.position.count,s=new Float32Array(r*3),o=new He(e),a=new He(t??e),l=new He;i.computeBoundingBox();const u=i.boundingBox?i.boundingBox.min.y:0,c=i.boundingBox?Math.max(1e-4,i.boundingBox.max.y-u):1;for(let d=0;d<r;d+=1)l.copy(o).lerp(a,(i.attributes.position.getY(d)-u)/c),s[d*3]=l.r,s[d*3+1]=l.g,s[d*3+2]=l.b;return i.setAttribute("color",new fn(s,3)),i}function Za(n){return NR(n.map(e=>e.index?e.toNonIndexed():e))}function Jn(n,e,t,i,r=1){const s=new Xp(n.map(h=>new z(h[0],h[1],h[2]))),o=s.computeFrenetFrames(i,!1),a=[],l=[],u=[],c=new z;for(let h=0;h<=i;h+=1){const p=h/i;s.getPoint(p,c);const v=p*(e.length-1),y=Math.min(e.length-2,Math.floor(v)),g=e[y]+(e[y+1]-e[y])*(v-y),f=o.normals[h],m=o.binormals[h];for(let x=0;x<=t;x+=1){const M=x/t*Math.PI*2,E=Math.cos(M)*g,w=Math.sin(M)*g;if(a.push(c.x+f.x*E+m.x*w,c.y+f.y*E+m.y*w,c.z+f.z*E+m.z*w),l.push(x/t,p*r),h<i&&x<t){const _=h*(t+1)+x;u.push(_,_+t+1,_+1,_+1,_+t+1,_+t+2)}}}const d=new Pt;return d.setAttribute("position",new it(a,3)),d.setAttribute("uv",new it(l,2)),d.setIndex(u),d.computeVertexNormals(),d}function $o(n,e=18,t=12){const i=Rs(n),r=new bn(1,e,t);r.rotateX(Math.PI/2);const s=r.attributes.position,o=r.attributes.uv,a=Array.from({length:7},()=>({x:(i()-.5)*5,y:(i()-.5)*5,z:(i()-.5)*5,o:i()*6.3,a:.05+i()*.09}));for(let l=0;l<s.count;l+=1){const u=s.getX(l),c=s.getY(l),d=s.getZ(l);let h=1;for(const p of a)h+=p.a*(1-2*Math.abs(Math.sin(u*p.x+c*p.y+d*p.z+p.o)));s.setXYZ(l,u*h,c*h*.86,d*h),o.setXY(l,u*.75+c*.4,d*.75+c*.4)}return r.computeVertexNormals(),r}function Dh(n,e){const t=Rs(n),i=Jn([[0,0,0],[.05,.3,.04],[-.04,.65,0],[0,.97,.03]],[.09,.07,.05,.02],5,7,6),r=[Zn(i,4868636,10130484)];for(let s=0;s<e;s+=1){const o=.1+s/e*.86,a=s*2.4+t()*.7,l=(2.1-o*.9)*(.8+t()*.4),u=.12+t()*.05,c=[],d=[],h=[];for(let y=0;y<=4;y+=1){const g=y/4,f=l*g,m=o+(.13*Math.sin(g*2.6)-.07*g*g),x=u*Math.sin(Math.PI*(.1+g*.88))+.008,M=.5*Math.sin(g*3+s);for(const E of[-1,1])c.push(Math.cos(a)*f-Math.sin(a)*x*E,m+M*x*E*.08,Math.sin(a)*f+Math.cos(a)*x*E),d.push(E<0?0:1,g*1.6);if(y<4){const E=y*2;h.push(E,E+1,E+2,E+1,E+3,E+2)}}const p=new Pt;p.setAttribute("position",new it(c,3)),p.setAttribute("uv",new it(d,2)),p.setIndex(h),p.computeVertexNormals();const v=new He(4147734).lerp(new He(12622388),Math.min(1,o*.85+t()*.25));r.push(Zn(p,v.getHex()))}return Za(r)}function WR(n,e){const t=Rs(n),i=[];for(let r=0;r<e;r+=1){const s=t()*Math.PI*2,o=Math.cos(s)*t()*.5,a=Math.sin(s)*t()*.5,l=.55+t()*.45,u=.25+t()*.45,c=new Yr(.075,l,1,3);c.translate(0,l/2,0);const d=c.attributes.position;for(let h=0;h<d.count;h+=1){const p=d.getY(h)/l;d.setXYZ(h,d.getX(h)*(1-p*.8),d.getY(h),p*p*u)}c.rotateY(s),c.translate(o,0,a),c.computeVertexNormals(),i.push(Zn(c,2904112,8824912))}return Za(i)}function XR(n,e){const t=kR(n),i=(b,N,L=0)=>new Kt({color:b,map:t.map,bumpMap:t.bump,bumpScale:.2,roughness:N,metalness:L,envMapIntensity:1.4}),r=i(2572364,.6),s=i(15761466,.55),o=i(15909692,.32,.35),a=i(15761466,.45),l=i(12109e3,.3,.85),u=i(13209450,.7),c=new Kt({color:666160,roughness:.08,metalness:.2,map:t.map,emissive:3116944,emissiveIntensity:.35}),d=new Kt({color:3811856,map:t.map,emissive:16762984,emissiveIntensity:2.6,roughness:.2}),h=i(10121280,.8),p=new rn,v=new rn;p.add(v),e.add(p);const y=(b,N,L,C=0,D=0,G=0)=>{const O=new Ft(b,N);return O.position.set(C,D,G),O.castShadow=!0,O.receiveShadow=!0,L.add(O),O};y(Jn([[0,0,-.62],[0,.02,-.2],[0,.05,.25],[0,.04,.62]],[.2,.27,.36,.16],14,12),r,v).scale.set(1.18,.86,1),y(new ya(.29,.055,8,22),s,v,0,.01,-.24).scale.set(1.18,.9,1);for(const b of[-1,1])y(new ic(.16,.72,6,14).rotateX(Math.PI/2),o,v,b*.18,.4,.04),y(new Hr(.06,.06,.16,10).rotateX(Math.PI/2),l,v,b*.18,.4,.58),y(Jn([[b*.18,.42,.62],[b*.34,.4,.75],[b*.24,.12,.98]],[.035,.035,.035],6,10),a,v),y(new Ms(.07,.05,.7),s,v,b*.3,.27,.12);y(new Ms(.56,.05,.09),l,v,0,.5,.2);const g=new rn;g.position.set(0,.1,.84),v.add(g),y(new bn(.23,18,14),r,g),y(new bn(.19,14,10),u,g,0,-.03,.08),y(new ic(.09,.2,6,12).rotateZ(Math.PI/2),c,g,0,.05,.2),y(new ya(.235,.03,6,20),s,g).rotation.x=.35;const f=[-1,1].map(b=>{const N=new rn;N.position.set(b*.16,0,-.6),v.add(N),y(Jn([[0,0,0],[0,0,-.3],[0,0,-.6]],[.15,.13,.1],10,6),r,N);const L=new rn;L.position.z=-.58,N.add(L),y(Jn([[0,0,0],[0,0,-.26],[0,0,-.5]],[.1,.1,.07],10,6),r,L),y(new ya(.1,.03,6,14),s,L,0,0,-.3);const C=new rn;C.position.z=-.5,L.add(C);const D=new Yp;return D.moveTo(-.08,.05),D.lineTo(-.2,-.72),D.quadraticCurveTo(0,-.62,.2,-.72),D.lineTo(.08,.05),D.closePath(),y(new Ec(D,{depth:.03,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:1}).rotateX(Math.PI/2),a,C),{hip:N,knee:L,fin:C,side:b}}),m=new rn;m.position.set(-.36,.05,.42),v.add(m),y(Jn([[0,0,0],[-.28,-.05,-.18],[-.32,-.08,-.52]],[.12,.09,.07],9,8),r,m),y(new bn(.085,10,8),a,m,-.32,-.08,-.58);const x=new rn;x.position.set(.36,.05,.42),v.add(x),y(Jn([[0,0,0],[.24,-.02,.2],[.2,0,.56]],[.12,.09,.07],9,8),r,x),y(new bn(.09,10,8),a,x,.2,0,.6),y(Jn([[.22,.02,-.5],[.2,.02,.6],[.2,.04,1.35],[.05,.06,1.72],[-.2,.06,1.62],[-.2,.04,1.4]],[.04,.042,.04,.036,.032,.03],7,30,4),h,x);const M=y(new bn(.15,14,10),d,x,-.2,-.02,1.26);M.castShadow=!1,y(new Hr(.06,.13,.09,10),l,x,-.2,.14,1.26),v.scale.setScalar(1.32);const E=new Tc(16761466,46,17,1.6);e.add(E);const w=new Pw(16769712,190,24,.44,.75,1.5);e.add(w,w.target);const _=new z;let S=0,I=0,R=0;return{group:p,lantern:E,beam:w,lampAt:_,update(b,N){const L=N.kicking?19:2.4+N.speed*6.5;S+=b*L;const C=N.kicking?.62:.14+N.speed*.3;for(const G of f){const O=Math.sin(S+(G.side>0?Math.PI:0)),V=Math.sin(S-.9+(G.side>0?Math.PI:0));G.hip.rotation.x=O*C*.8,G.knee.rotation.x=V*C*.7-C*.3,G.fin.rotation.x=Math.sin(S-1.7+(G.side>0?Math.PI:0))*C*1.3}I+=(Math.max(-.5,Math.min(.5,N.turning*.12))-I)*Math.min(1,b*7),R+=((N.speed>.1?.04:-.24)-R)*Math.min(1,b*3),v.rotation.set(R,0,I+Math.sin(S)*.05),v.position.y=Math.sin(N.time*1.3)*.09,g.rotation.y=Math.sin(N.time*.7)*.14,x.rotation.set(-.1-N.ringing*.35*Math.sin(N.ringing*26),Math.sin(N.time*1.1)*.05+N.ringing*.3,0),m.rotation.y=Math.sin(S*.5)*.16,d.emissiveIntensity=2.4+N.ringing*3.5,p.updateMatrixWorld(!0),M.getWorldPosition(_),E.position.set(_.x,_.y+.5,_.z),w.position.copy(_);const D=p.rotation.y;w.target.position.set(_.x+Math.sin(D)*9,_.y-3.4,_.z+Math.cos(D)*9)}}}const Cr=50,Er={x:0,z:27},mt={x:36,z:-34},Ct=5,os=.62,Ja=[{x:-2,z:-38},{x:-35,z:17},{x:36,z:15}],Uh=[{x:-9,z:14},{x:14,z:11},{x:-21,z:-5},{x:22,z:-10},{x:-19,z:-30},{x:5,z:-14},{x:-29,z:34},{x:24,z:30}],Q_=[{x:-13,z:3,r:6},{x:6,z:1,r:4.5},{x:22,z:1,r:6},{x:-28,z:-14,r:7},{x:-9,z:-23,r:5.5},{x:14,z:-24,r:6.5},{x:-19,z:25,r:5.5},{x:18,z:25,r:6},{x:-42,z:0,r:6},{x:43,z:-5,r:5.5},{x:-27,z:-38,r:6},{x:18,z:-43,r:5},{x:-20,z:43,r:6},{x:19,z:43,r:6},{x:0,z:46,r:4.5},{x:44,z:28,r:4.5}],Qa=[{x:-3,z:-5,r:2.6},{x:28,z:-20,r:2.8},{x:-31,z:4,r:2.4},{x:9,z:18,r:1.9},{x:-10,z:34,r:2.4},{x:27,z:36,r:2.8},{x:-44,z:-20,r:3},{x:12,z:-33,r:1.9},{x:-13,z:-13,r:1.7},{x:33,z:2,r:1.8}],nt={herd:24,penHolds:6,tideStart:100,tidePerSeahorse:9,tidePerPen:25,swim:6.6,kick:15,kickTime:.28,kickRest:2.2,chimeReach:13,chimeHolds:4,chimeTime:5.5,chimeRest:10,flareReach:11,flareCharges:2,flareRest:14,bite:.25},Ui=Ja.length*nt.penHolds,j_=(n,e,t)=>{const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)};function kt(n,e){const t=Math.hypot(n,e);let i=Math.sin(n*.11+1.3)*Math.cos(e*.09)*.8+Math.sin(n*.23-e*.17)*.35,r=1;for(const s of Ja)r=Math.min(r,j_(Ct+1,Ct+7,Math.hypot(n-s.x,e-s.z)));return i*=r,t>52&&(i+=Math.pow(t-52,1.3)*.36*(1+.25*Math.sin(Math.atan2(e,n)*9))),i}function em(n,e){let t=0;for(const i of Q_)t=Math.max(t,1-j_(i.r*.5,i.r+.6,Math.hypot(n-i.x,e-i.z)));return t}function Tu(n,e,t){let i=(e-n)%(Math.PI*2);return i>Math.PI&&(i-=Math.PI*2),i<-Math.PI&&(i+=Math.PI*2),n+Math.max(-t,Math.min(t,i))}const yr=40,Fh=.23,oi=12,Ji=Math.atan2(mt.x,mt.z);class YR{constructor(e,t){this.mood="den",this.x=mt.x,this.z=mt.z,this.held=null,this.warning=0,this.y=0,this.heading=Ji+Math.PI,this.wait=0,this.rest=0,this.rethink=0,this.prey=null,this.atDiver=!1,this.grudge=0,this.heardFor=0,this.heardX=0,this.heardZ=0,this.speed=0,this.wave=0,this.group=new rn,this.head=new rn,this.jaw=new rn,this.spine=[],this.side=new z,this.along=new z,this.point=new z;const i=zR(e);i.map.repeat.set(2,1),i.bump.repeat.set(2,1);const r=new Kt({map:i.map,bumpMap:i.bump,bumpScale:1.6,roughness:.36,envMapIntensity:1.6,side:Sn,emissive:2767378,emissiveMap:i.map,emissiveIntensity:1.6}),s=new Kt({color:10500682,map:i.bump,roughness:.4}),o=new Kt({color:16052186,map:i.bump,roughness:.35,emissive:6314568});this.eye=new Kt({color:1054720,map:i.bump,emissive:14090042,emissiveIntensity:3});const a=(yr+1)*(oi+1);this.body=new Pt,this.body.setAttribute("position",new fn(new Float32Array(a*3),3).setUsage(Su));const l=new Float32Array(a*2),u=[];for(let h=0;h<=yr;h+=1){for(let p=0;p<=oi;p+=1){const v=h*(oi+1)+p;l[v*2]=p/oi,l[v*2+1]=h/yr*5,h<yr&&p<oi&&u.push(v,v+1,v+oi+1,v+1,v+oi+2,v+oi+1)}this.spine.push(new z)}this.body.setAttribute("uv",new fn(l,2)),this.body.setIndex(u);const c=new Ft(this.body,r);c.castShadow=!0,c.receiveShadow=!0,c.frustumCulled=!1,this.group.add(c);const d=(h,p,v,y=0,g=0,f=0)=>{const m=new Ft(h,p);return m.position.set(y,g,f),m.castShadow=!0,v.add(m),m};d(Jn([[0,.02,-.35],[0,.14,.05],[0,.12,.5],[0,.05,1.02]],[.4,.46,.33,.13],14,12,.6),r,this.head).scale.y=.85,this.head.add(this.jaw),this.jaw.position.set(0,-.1,.05),d(Jn([[0,-.06,-.1],[0,-.1,.4],[0,-.04,.92]],[.33,.24,.1],12,10,.5),r,this.jaw).scale.y=.6,d(new bn(.2,10,8),s,this.head,0,-.03,.42).scale.set(1,.5,2);for(let h=0;h<6;h+=1){const p=.42+h*.1;for(const v of[-1,1])d(new Wa(.028,.16,5).rotateX(Math.PI),o,this.head,v*(.25-h*.03),-.06,p),d(new Wa(.026,.14,5),o,this.jaw,v*(.22-h*.028),.06,p-.05)}for(const h of[-1,1])d(new bn(.075,12,10),this.eye,this.head,h*.25,.32,.42).castShadow=!1;this.head.scale.setScalar(1.15),this.group.add(this.head),t.add(this.group),this.reset()}reset(){this.held=null,this.prey=null,this.hide(14),this.grudge=0,this.heardFor=0,this.warning=0}get hunting(){return this.mood!=="den"&&this.mood!=="slip"}get threatening(){return this.mood==="coil"||this.mood==="strike"}hear(e,t){this.heardFor=9,this.heardX=e,this.heardZ=t,this.mood==="den"&&(this.wait=Math.min(this.wait,2.5))}dazzle(e,t,i,r){return!this.hunting||this.mood==="flee"||Math.hypot(this.x-e,this.z-t)>i?!1:(this.letGo(r),this.mood="flee",this.warning=0,!0)}letGo(e){const t=this.held;this.held=null,this.prey=null,t&&(t.state="free",t.panic=1.2,t.stirred=9,e.drops(t))}hide(e){this.mood="den",this.wait=e,this.x=mt.x+Math.sin(Ji)*5,this.z=mt.z+Math.cos(Ji)*5,this.heading=Ji+Math.PI,this.speed=0,this.y=kt(mt.x,mt.z)+1.1,this.spine.forEach((t,i)=>t.set(this.x+Math.sin(Ji)*i*Fh,this.y,this.z+Math.cos(Ji)*i*Fh))}pick(e){let t=-1/0;this.prey=null;for(const i of e.flock.horses){if(i.state!=="free")continue;let r=12;for(const a of e.flock.horses)a!==i&&a.state==="free"&&(r=Math.min(r,Math.hypot(a.x-i.x,a.z-i.z)));const s=Math.min(16,Math.hypot(i.x-e.diverX,i.z-e.diverZ));let o=r*.8+s*.7-Math.hypot(i.x-this.x,i.z-this.z)*.4;e.flock.hidden(i)&&(o-=9),this.heardFor>0&&Math.hypot(i.x-this.heardX,i.z-this.heardZ)<14&&(o+=14),i===this.prey&&(o+=2),o>t&&(t=o,this.prey=i)}}swim(e,t,i,r,s){return this.heading=Tu(this.heading,Math.atan2(t-this.x,i-this.z),s*e),this.speed+=(r-this.speed)*Math.min(1,e*4),this.x+=Math.sin(this.heading)*this.speed*e,this.z+=Math.cos(this.heading)*this.speed*e,Math.hypot(t-this.x,i-this.z)}update(e,t,i){this.heardFor=Math.max(0,this.heardFor-e),this.rest=Math.max(0,this.rest-e);const r=Math.hypot(t.diverX-this.x,t.diverZ-this.z);if(this.mood==="den")this.wait-=e,this.wait<=0&&t.flock.count("free")>0&&(this.mood="prowl",this.rest=1.5,this.rethink=0,i.leaves());else if(this.mood==="prowl"){if(this.rethink-=e,(this.rethink<=0||!this.prey||this.prey.state!=="free")&&(this.pick(t),this.rethink=1.6),this.grudge=r<6.5?this.grudge+e:Math.max(0,this.grudge-e*.5),!this.prey){this.mood="flee";return}const s=this.swim(e,this.prey.x,this.prey.z,5.2*t.pace,2.6);this.rest<=0&&this.grudge>1.6&&r<7.5?(this.atDiver=!0,this.coil(t,i)):this.rest<=0&&s<6.2&&(this.atDiver=!1,this.coil(t,i))}else if(this.mood==="coil"){this.wait-=e,this.warning=1;const s=this.atDiver||!this.prey?t.diverX:this.prey.x,o=this.atDiver||!this.prey?t.diverZ:this.prey.z;this.speed+=(.7-this.speed)*Math.min(1,e*6),this.wait>.2&&(this.heading=Tu(this.heading,Math.atan2(s-this.x,o-this.z),5*e)),this.x+=Math.sin(this.heading)*this.speed*e,this.z+=Math.cos(this.heading)*this.speed*e,this.wait<=0&&(this.mood="strike",this.wait=.6,this.speed=15.5,i.strikes())}else if(this.mood==="strike"){this.wait-=e,this.warning=Math.max(0,this.warning-e*3),this.x+=Math.sin(this.heading)*this.speed*e,this.z+=Math.cos(this.heading)*this.speed*e;const s=this.x+Math.sin(this.heading)*.9,o=this.z+Math.cos(this.heading)*.9;if(Math.hypot(t.diverX-s,t.diverZ-o)<1.6&&!t.diverKicking&&i.bites(this.x,this.z))this.settle(6);else for(const a of t.flock.horses)if(!(a.state!=="free"||Math.hypot(a.x-s,a.z-o)>1.45)){a.state="held",a.called=0,this.held=a,this.mood="carry",i.catches(a);break}this.mood==="strike"&&this.wait<=0&&this.settle(2.6)}else if(this.mood==="recoil")this.wait-=e,this.swim(e,this.x+Math.sin(this.heading+1.2)*5,this.z+Math.cos(this.heading+1.2)*5,3,1.6),this.wait<=0&&(this.mood="prowl",this.rethink=0);else if(this.mood==="carry"){if(t.diverKicking&&r<2.6){this.letGo(i),this.mood="flee";return}if(this.swim(e,mt.x,mt.z,3.9*Math.sqrt(t.pace),2.6)<1.8){const s=this.held;this.held=null,s&&(s.state="gone",i.eats(s)),this.mood="slip",this.wait=1.8}}else this.mood==="flee"?this.swim(e,mt.x,mt.z,9.5,4)<1.8&&(this.mood="slip",this.wait=1.6):this.slip(e,t.pace);this.clear(t.pens),this.follow(e),this.carry(e)}idle(e,t){this.warning=0,this.mood==="slip"?this.slip(e,1):this.mood!=="den"?this.swim(e,mt.x,mt.z,4,2.4)<1.8&&(this.mood="slip",this.wait=1.8):this.wait=11,this.clear(t),this.follow(e),this.carry(e)}coil(e,t){this.mood="coil",this.wait=.95/Math.sqrt(e.pace),t.coils(this.atDiver)}settle(e){this.mood="recoil",this.wait=1.3,this.rest=e,this.grudge=0}slip(e,t){this.wait-=e,this.heading=Tu(this.heading,Ji,6*e),this.x+=Math.sin(Ji)*6*e,this.z+=Math.cos(Ji)*6*e,this.wait<=0&&this.hide(12/t)}clear(e){const t=(i,r,s)=>{const o=this.x-i,a=this.z-r,l=Math.hypot(o,a)||.01;l<s&&(this.x=i+o/l*s,this.z=r+a/l*s)};for(const i of e)t(i.x,i.z,Ct+1);for(const i of Qa)t(i.x,i.z,i.r+.6)}carry(e){if(!this.held)return;const t=this.held,i=Math.min(1,e*18);t.x+=(this.x+Math.sin(this.heading)*1.15-t.x)*i,t.z+=(this.z+Math.cos(this.heading)*1.15-t.z)*i,t.y+=(this.y+.1-t.y)*i,t.vx=0,t.vz=0,t.heading=this.heading+Math.PI/2+Math.sin(this.wave*3)*.4}follow(e){this.group.visible=this.mood!=="den";const i=(this.mood==="slip"||this.mood==="den"?kt(mt.x,mt.z):kt(this.x,this.z))+1.15;this.y+=(i+(this.mood==="coil"?.5:0)-this.y)*Math.min(1,e*5),this.wave+=e*(1.6+this.speed*.9);const r=this.spine[0];r.set(this.x,this.y,this.z);for(let l=1;l<=yr;l+=1){const u=this.spine[l],c=this.spine[l-1];this.along.subVectors(u,c);const d=this.along.length()||1;u.copy(c).addScaledVector(this.along,Fh/d)}const s=this.body.attributes.position,o=this.mood==="coil"?.55:.3;for(let l=0;l<=yr;l+=1){const u=l/yr,c=this.spine[Math.max(0,l-1)],d=this.spine[Math.min(yr,l+1)];this.along.subVectors(c,d).normalize(),this.side.set(this.along.z,0,-this.along.x).normalize(),this.point.copy(this.spine[l]).addScaledVector(this.side,Math.sin(this.wave-l*.3)*o*Math.min(1,u*3));const h=.42*Math.min(1,.85+u*2)*Math.pow(1-u*.98,.55);for(let p=0;p<=oi;p+=1){const v=p/oi*Math.PI*2,y=Math.cos(v),g=p===0||p===oi?.3*Math.min(1,u*6)*(1-u*.7):0,f=Math.sin(v)*h*.82;s.setXYZ(l*(oi+1)+p,this.point.x+this.side.x*f,this.point.y+y*h+g,this.point.z+this.side.z*f)}}s.needsUpdate=!0,this.body.computeVertexNormals(),this.head.position.copy(r),this.head.rotation.set(this.mood==="coil"?-.12:0,this.heading,Math.sin(this.wave)*.05);const a=this.mood==="coil"?.5:this.mood==="strike"?.8:this.mood==="carry"?.42:.12+Math.sin(this.wave*.7)*.06;this.jaw.rotation.x+=(a-this.jaw.rotation.x)*Math.min(1,e*12),this.eye.emissiveIntensity=2.4+this.warning*5}get homeward(){return Math.hypot(this.x-mt.x,this.z-mt.z)}}const qR=`
#include <begin_vertex>
#ifdef USE_INSTANCING
{
  vec3 root = instanceMatrix[3].xyz;
  float k = clamp(position.y, 0.0, 1.0);
  float phase = root.x * 0.16 + root.z * 0.13;
  vec3 lean = vec3(sin(uTime * 0.8 + phase + k * 2.6), 0.0, cos(uTime * 0.62 + phase * 1.3 + k * 2.1)) * k * k * vec3(1.15, 0.0, 0.8);
  lean.x += k * k * 0.7;
  vec2 away = root.xz - uFocus.xz;
  float near = 1.0 - smoothstep(0.4, 4.6, length(away));
  lean.xz += normalize(away + vec2(0.001)) * near * k * 2.6;
  transformed += inverse(mat3(instanceMatrix)) * lean;
}
#endif
`,$R=`
#include <project_vertex>
{
  vec4 seaPoint = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
    seaPoint = instanceMatrix * seaPoint;
  #endif
  vSea = (modelMatrix * seaPoint).xyz;
}
`,KR=`
#include <clipping_planes_fragment>
{
  vec3 line = uFocus - cameraPosition;
  float t = clamp(dot(vSea - cameraPosition, line) / dot(line, line), 0.0, 1.0);
  float gap = distance(vSea, cameraPosition + line * t);
  float keep = max(smoothstep(2.6, 7.0, gap), 1.0 - smoothstep(uFocus.y - 1.6, uFocus.y + 0.4, vSea.y));
  float grain = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715))));
  if (keep < grain + 0.02) discard;
}
`,ZR=`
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
`;function as(n,e,t){const i=`sea-${t.caustics?1:0}${t.sway?1:0}${t.thin?1:0}${t.glow?1:0}`;return n.customProgramCacheKey=()=>i,n.onBeforeCompile=r=>{r.uniforms.uTime=e.uTime,r.uniforms.uFocus=e.uFocus,r.uniforms.uCaustic=e.uCaustic,r.uniforms.uCausticLight=e.uCausticLight;const s=`uniform float uTime;
uniform vec3 uFocus;
varying vec3 vSea;
`;r.vertexShader=s+r.vertexShader.replace("#include <project_vertex>",$R),t.sway&&(r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",qR));const o=`${t.caustics?`#define SEA_CAUSTICS
`:""}${t.glow?`#define SEA_GLOW
`:""}`;r.fragmentShader=o+s+`uniform sampler2D uCaustic;
uniform vec3 uCausticLight;
`+r.fragmentShader.replace("#include <emissivemap_fragment>",ZR),t.thin&&(r.fragmentShader=r.fragmentShader.replace("#include <clipping_planes_fragment>",KR))},n}const Ko=15,Ql=new He(16757066),JR=new He(5238976);function QR(n,e,t){const i=Rs(77),r=BR(n),s=as(new Kt({map:r.map,bumpMap:r.bump,bumpScale:2,roughness:.85}),t,{caustics:!0}),o=new Kt({map:r.map,bumpMap:r.bump,bumpScale:1,color:15259816,roughness:.95}),a=GR(n),l=new Kt({map:a,alphaTest:.4,side:Sn,roughness:.9}),u=J_(n),c=[],d=[],h=new Hr(.13,.19,2.6,8),p=new Hr(.18,.26,3.9,10),v=new bn(.36,16,12),y=new z(0,1,0),g=(m,x,M,E,w,_,S)=>{const I=[],R=[],b=[];for(let L=0;L<=S;L+=1){const C=L/S,D=m+(x-m)*C,G=_*Math.abs(Math.sin(C*Math.PI*(S/3)));if(I.push(Math.sin(D)*M,E,Math.cos(D)*M,Math.sin(D)*M,w-G,Math.cos(D)*M),R.push((x-m)*M*C/1.5,0,(x-m)*M*C/1.5,(w-E)/1.5),L<S){const O=L*2;b.push(O,O+2,O+1,O+1,O+2,O+3)}}const N=new Pt;return N.setAttribute("position",new it(I,3)),N.setAttribute("uv",new it(R,2)),N.setIndex(b),N.computeVertexNormals(),N};for(const m of Ja){const x=Math.atan2(-m.x,-m.z),M=new rn;M.position.set(m.x,kt(m.x,m.z),m.z),e.add(M);const E=(C,D)=>{const G=new Ft(C,D);return G.castShadow=!0,G.receiveShadow=!0,M.add(G),G},w=x+os,_=x+Math.PI*2-os,S=[];for(let C=0;C<Ko;C+=1){const D=w+(_-w)*C/(Ko-1),G=C===0||C===Ko-1,O=E(G?p:h,s);O.position.set(Math.sin(D)*Ct,G?1.7:1.1,Math.cos(D)*Ct),O.rotation.set((i()-.5)*.14,i()*6,(i()-.5)*.14),S.push(new z(Math.sin(D)*Ct,2.05,Math.cos(D)*Ct))}E(g(w,_,Ct,0,2.05,.25,(Ko-1)*3),l);for(const C of[.15,-.95]){const D=S.flatMap((G,O)=>{const V=new z(G.x,G.y+C,G.z);return O===S.length-1?[V]:[V,V.clone().lerp(S[O+1],.5).setY(G.y+C-.22)]});E(new Kp(new Xp(D),Ko*6,.055,5,!1),o)}for(const C of[-1,1]){const D=x+C*os,G=new z(Math.sin(D)*Ct,.95,Math.cos(D)*Ct);for(let O=1;O<=2;O+=1){const V=O*1.7,B=x+C*.75,X=E(h,s);X.position.set(Math.sin(D)*Ct+Math.sin(B)*V,.4,Math.cos(D)*Ct+Math.cos(B)*V);const $=X.position.clone().setY(.95),le=E(new Hr(.055,.055,G.distanceTo($),5),o);le.position.copy(G).add($).multiplyScalar(.5),le.quaternion.setFromUnitVectors(y,$.clone().sub(G).normalize()),G.copy($)}}const I=new Kt({color:3351057,emissive:Ql.clone(),emissiveIntensity:2.4,roughness:.25,map:r.map}),R=new cr({map:u,color:Ql.clone(),transparent:!0,opacity:.35,blending:Wr,depthWrite:!1});for(const C of[-1,1]){const D=x+C*os,G=E(v,I);G.castShadow=!1,G.position.set(Math.sin(D)*Ct,3.85,Math.cos(D)*Ct)}const b=new Ft(new rl(Ct*1.5,40).rotateX(-Math.PI/2),R);b.position.y=.12,M.add(b);const N=new Tc(Ql,60,20,1.7);N.position.set(Math.sin(x)*3,4.2,Math.cos(x)*3),M.add(N);const L=E(g(x-os,x+os,Ct,0,2.4,.15,9),l);L.scale.y=.02,c.push({x:m.x,z:m.z,mouth:x,count:0,closed:!1}),d.push({lamp:I,halo:R,light:N,gate:L,glow:0,flash:0})}const f=new He;return{list:c,reset(){for(const m of c)m.count=0,m.closed=!1},update(m,x){c.forEach((M,E)=>{const w=d[E],_=M.closed?1:0;_===1&&w.glow<.01&&(w.flash=1),w.glow+=(_-w.glow)*Math.min(1,m*3.5),w.flash=Math.max(0,w.flash-m*.8),f.copy(Ql).lerp(JR,w.glow);const S=1+Math.sin(x*1.7+E*2)*.12,I=.6+M.count/nt.penHolds*.7;w.lamp.emissive.copy(f),w.lamp.emissiveIntensity=2.1*S+w.flash*2,w.halo.color.copy(f),w.halo.opacity=(.22+w.flash*.3)*I*S,w.light.color.copy(f),w.light.intensity=52*I*S+w.flash*160,w.gate.scale.y=.02+w.glow*.98})}}}function jR(n,e,t,i){const r=e-n.x,s=t-n.z,o=Math.hypot(r,s),a=Ct+.7;if(o>a||o<.001)return null;if(i&&!n.closed&&o>Ct-1.2){let l=(Math.atan2(r,s)-n.mouth)%(Math.PI*2);if(l>Math.PI&&(l-=Math.PI*2),l<-Math.PI&&(l+=Math.PI*2),Math.abs(l)<os-.08)return null}return{x:n.x+r/o*a,z:n.z+s/o*a}}const Lg=[16757310,16747082,16765802,16740221];function eC(){const t=[];t.push(Zn(Jn([[0,.72,.16],[0,.6,-.04],[0,.34,-.02],[0,.06,.12],[0,-.24,.02],[0,-.5,-.1],[0,-.72,-.02],[0,-.74,.16],[0,-.6,.2],[0,-.54,.1]],[.13,.13,.17,.23,.15,.095,.07,.052,.036,.018],12,34,5),9067080,16777215));const i=new bn(.17,14,10);i.scale(.82,.95,1.15),i.translate(0,.78,.22),t.push(Zn(i,16777215)),t.push(Zn(Jn([[0,.76,.32],[0,.71,.48],[0,.66,.66]],[.085,.052,.07],9,6),16777215));for(const[o,a,l,u]of[[0,1.02,.14,.2],[.07,.97,.2,.13],[-.07,.97,.2,.13],[0,.95,.04,.13]]){const c=new Wa(.035,u,5);c.translate(o,a,l),t.push(Zn(c,16777215))}const r=(o,a)=>{const l=new Yp;return l.moveTo(0,-a/2),l.quadraticCurveTo(-o*1.3,-a*.4,-o,a*.1),l.quadraticCurveTo(-o*.7,a*.6,0,a/2),l.closePath(),new Ec(l,{depth:.015,bevelEnabled:!1})},s=r(.26,.46);s.rotateY(-Math.PI/2),s.translate(0,.16,-.08),t.push(Zn(s,14211288));for(const o of[-1,1]){const a=r(.17,.2);a.rotateY(o>0?Math.PI-.5:.5),a.translate(o*.1,.64,.1),t.push(Zn(a,15263976));const l=new bn(.045,8,6);l.translate(o*.125,.81,.29),t.push(Zn(l,394244))}return Za(t)}class tC{constructor(e,t,i){this.horses=[],this.tones=[],this.matrix=new _t,this.lift=new z,this.ahead=new z,this.side=new z,this.scale=new z,this.tint=new He;const r=OR(e),s=as(new Kt({map:r.map,bumpMap:r.bump,bumpScale:1.4,roughness:.42,vertexColors:!0,emissive:16777215,emissiveMap:r.map,emissiveIntensity:.8}),i,{glow:!0});this.mesh=new Md(eC(),s,nt.herd),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,t.add(this.mesh);const o=new cr({map:J_(e),transparent:!0,opacity:.3,blending:Wr,depthWrite:!1});this.halo=new Md(new Yr(1,1),o,nt.herd*2),this.halo.frustumCulled=!1,this.halo.renderOrder=4,t.add(this.halo),this.light=new Tc(16754768,0,18,1.6),t.add(this.light);for(let a=0;a<nt.herd;a+=1){const l=new He(Lg[a*7%Lg.length]);this.tones.push(l),this.mesh.setColorAt(a,l),this.halo.setColorAt(a*2,l),this.halo.setColorAt(a*2+1,l),this.horses.push({state:"free",x:0,y:0,z:0,vx:0,vz:0,heading:0,called:0,panic:0,stirred:0,pen:-1,slot:0,phase:a*1.7,size:.92+a*5%7*.035,glow:1})}this.reset()}reset(){this.horses.forEach((e,t)=>{const i=Uh[t%Uh.length],r=Math.floor(t/Uh.length)/3*Math.PI*2+t;e.state="free",e.x=i.x+Math.cos(r)*1.8,e.z=i.z+Math.sin(r)*1.8,e.y=kt(e.x,e.z)+1.7,e.vx=0,e.vz=0,e.heading=r,e.called=0,e.panic=0,e.stirred=0,e.pen=-1,e.slot=0,e.glow=1})}count(e){let t=0;for(const i of this.horses)i.state===e&&(t+=1);return t}call(e,t){const i=s=>Math.hypot(s.x-e,s.z-t),r=this.horses.filter(s=>s.state==="free"&&i(s)<nt.chimeReach).sort((s,o)=>i(s)-i(o)).slice(0,nt.chimeHolds);for(const s of r)s.called=nt.chimeTime,s.panic=0,s.stirred=14,s.glow=1.9;return r.length}scatter(e,t,i,r){for(const s of this.horses){const o=Math.hypot(s.x-e,s.z-t);s.state!=="free"||o>i||(s.panic=r,s.called=0,s.vx=(s.x-e)/(o||1)*7,s.vz=(s.z-t)/(o||1)*7)}}update(e,t,i){for(const r of this.horses){if(r.state==="gone"||r.state==="held")continue;r.called=Math.max(0,r.called-e),r.panic=Math.max(0,r.panic-e),r.stirred=Math.max(0,r.stirred-e),r.glow+=(1-r.glow)*Math.min(1,e*1.2),r.state==="penned"?this.rest(r,e,t,i.pens[r.pen]):this.roam(r,e,t,i);const s=Math.sin(t*1.6+r.phase)*.22;r.y+=(kt(r.x,r.z)+1.75+s-r.y)*Math.min(1,e*5);const o=Math.hypot(r.vx,r.vz);if(o>.25){let a=(Math.atan2(r.vx,r.vz)-r.heading)%(Math.PI*2);a>Math.PI&&(a-=Math.PI*2),a<-Math.PI&&(a+=Math.PI*2),r.heading+=a*Math.min(1,e*(2+o))}}}rest(e,t,i,r){const s=e.slot/nt.penHolds*Math.PI*2+i*.22,o=e.slot===0?.6:2.5,a=r.x+Math.cos(s)*o-e.x,l=r.z+Math.sin(s)*o-e.z,u=Math.min(1,t*2);e.vx+=(a*1.2-e.vx)*u,e.vz+=(l*1.2-e.vz)*u,e.x+=e.vx*t,e.z+=e.vz*t}roam(e,t,i,r){let s=Math.sin(i*.31+e.phase*2.1)*.55+r.currentX,o=Math.cos(i*.27+e.phase*1.7)*.55+r.currentZ,a=1.4,l=0,u=0,c=0;for(const y of this.horses){if(y===e||y.state!=="free")continue;const g=y.x-e.x,f=y.z-e.z,m=Math.hypot(g,f)||.01;if(m<1.7){const x=(1.7-m)*2.4;s-=g/m*x,o-=f/m*x}m<8&&(l+=1,u+=g,c+=f,s+=y.vx*.05,o+=y.vz*.05)}if(l>0&&(s+=u/l*.16,o+=c/l*.16),r.playing){const y=e.x-r.diverX,g=e.z-r.diverZ,f=Math.hypot(y,g)||.01;if(e.called>0){const m=f>2.8?Math.min(6.4,(f-2.8)*2.2+1):-1.2;s-=y/f*m,o-=g/f*m,a=6.3}else if(f<7){const m=1-f/7;s+=y/f*(1.4+m*6),o+=g/f*(1.4+m*6),a=2.6+m*4,e.stirred=9}if(r.threat){const m=e.x-r.threat.x,x=e.z-r.threat.z,M=Math.hypot(m,x)||.01;M<7&&(s+=m/M*(7-M)*1.6,o+=x/M*(7-M)*1.6,a=Math.max(a,4.6),e.called=Math.min(e.called,.3))}}if(e.panic>0&&(a=7),r.pens.forEach((y,g)=>{const f=y.x-e.x,m=y.z-e.z,x=Math.hypot(f,m);if(!r.playing||y.closed||e.stirred<=0||x>Ct+6.5)return;if(x<Ct-1.1){e.state="penned",e.pen=g,e.slot=y.count,e.called=0,e.glow=3,r.penned(e,y);return}let M=(Math.atan2(-f,-m)-y.mouth)%(Math.PI*2);if(M>Math.PI&&(M-=Math.PI*2),M<-Math.PI&&(M+=Math.PI*2),Math.abs(M)<1){const E=1.5+(1-(x-Ct)/7)*3.4;s+=f/x*E,o+=m/x*E,a=Math.max(a,4)}}),e.state!=="free")return;const d=Math.hypot(e.x,e.z);if(d>Cr-5){const y=(d-(Cr-5))*1.3;s-=e.x/d*y,o-=e.z/d*y}const h=Math.hypot(s,o);h>a&&(s*=a/h,o*=a/h);const p=Math.min(1,t*(e.panic>0?1.2:3.6));e.vx+=(s-e.vx)*p,e.vz+=(o-e.vz)*p,e.x+=e.vx*t,e.z+=e.vz*t;for(const y of Qa){const g=e.x-y.x,f=e.z-y.z,m=Math.hypot(g,f)||.01;m<y.r+.6&&(e.x=y.x+g/m*(y.r+.6),e.z=y.z+f/m*(y.r+.6))}for(const y of r.pens){const g=jR(y,e.x,e.z,e.stirred>0);g&&(e.x=g.x,e.z=g.z)}const v=Math.hypot(e.x,e.z);v>Cr&&(e.x*=Cr/v,e.z*=Cr/v)}hidden(e){return em(e.x,e.z)>.55}draw(e,t,i){this.lift.set(0,1,0).applyQuaternion(t.quaternion).lerp(new z(0,1,0),.3).normalize();let r=0,s=0,o=0;if(this.horses.forEach((a,l)=>{if(a.state==="gone"){this.matrix.makeScale(0,0,0),this.mesh.setMatrixAt(l,this.matrix),this.halo.setMatrixAt(l*2,this.matrix),this.halo.setMatrixAt(l*2+1,this.matrix);return}const u=Math.sin(e*9+a.phase)*.05;this.ahead.set(Math.sin(a.heading+u),0,Math.cos(a.heading+u)),this.side.crossVectors(this.lift,this.ahead).normalize(),this.ahead.crossVectors(this.side,this.lift).normalize(),this.matrix.makeBasis(this.side,this.lift,this.ahead),this.scale.setScalar(1.25*a.size),this.matrix.scale(this.scale).setPosition(a.x,a.y,a.z),this.mesh.setMatrixAt(l,this.matrix);const c=1+Math.sin(e*2.2+a.phase)*.1;this.matrix.makeRotationFromQuaternion(t.quaternion),this.scale.setScalar(3.3*c*(.8+a.glow*.25)),this.matrix.scale(this.scale).setPosition(a.x,a.y,a.z),this.halo.setMatrixAt(l*2,this.matrix),this.matrix.makeRotationX(-Math.PI/2),this.scale.setScalar(6*c),this.matrix.scale(this.scale).setPosition(a.x,kt(a.x,a.z)+.25,a.z),this.halo.setMatrixAt(l*2+1,this.matrix),this.tint.copy(this.tones[l]).multiplyScalar(.55+a.glow*.45),this.mesh.setColorAt(l,this.tint),this.halo.setColorAt(l*2,this.tint),this.halo.setColorAt(l*2+1,this.tint),a.state==="free"&&Math.hypot(a.x-i.x,a.z-i.z)<16&&(r+=1,s+=a.x,o+=a.z)}),this.mesh.instanceMatrix.needsUpdate=!0,this.halo.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),this.halo.instanceColor&&(this.halo.instanceColor.needsUpdate=!0),r>0){const a=s/r,l=o/r;this.light.position.lerp(this.ahead.set(a,kt(a,l)+3,l),.12)}this.light.intensity+=(Math.min(5,r)*6.5-this.light.intensity)*.08}}const Au={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Lo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const nC=new Jp(-1,1,1,-1,0,1);class iC extends Pt{constructor(){super(),this.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new it([0,2,0,0,2,0],2))}}const rC=new iC;class tm{constructor(e){this._mesh=new Ft(rC,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,nC)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class ey extends Lo{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Pn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=$a.clone(e.uniforms),this.material=new Pn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new tm(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Ng extends Lo{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class sC extends Lo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class oC{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new de);this._width=i.width,this._height=i.height,t=new Dn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:In}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ey(Au),this.copyPass.material.blending=ds,this.timer=new Dw}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ng!==void 0&&(o instanceof Ng?i=!0:o instanceof sC&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new de);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class aC extends Lo{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new He}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const lC={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new He(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Eo extends Lo{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new de(e.x,e.y):new de(256,256),this.clearColor=new He(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Dn(s,o,{type:In,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const d=new Dn(s,o,{type:In,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+c,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const h=new Dn(s,o,{type:In,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+c,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),s=Math.round(s/2),o=Math.round(o/2)}const a=lC;this.highPassUniforms=$a.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Pn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new de(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=$a.clone(Au.uniforms),this.blendMaterial=new Pn({uniforms:this.copyUniforms,vertexShader:Au.vertexShader,fragmentShader:Au.fragmentShader,premultipliedAlpha:!0,blending:Wr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new He,this._oldClearAlpha=1,this._basic=new cr,this._fsQuad=new tm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new de(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Eo.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Eo.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=t[o],l=o+1<e?t[o+1]:0,u=a+l;r.push((o*a+(o+1)*l)/u),s.push(u)}return new Pn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new de(.5,.5)},direction:{value:new de(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Pn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Eo.BlurDirectionX=new de(1,0);Eo.BlurDirectionY=new de(0,1);const jl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class uC extends Lo{constructor(){super(),this.isOutputPass=!0,this.uniforms=$a.clone(jl.uniforms),this.material=new U_({name:jl.name,uniforms:this.uniforms,vertexShader:jl.vertexShader,fragmentShader:jl.fragmentShader}),this._fsQuad=new tm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ht.getTransfer(this._outputColorSpace)===xt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Tp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ap?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Rp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===wc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===bp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Pp?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Cp&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const cC=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,hC=`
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
  color *= 1.0 - corner * (0.6 + uTide * 0.2);
  color = mix(color, vec3(0.5, 0.03, 0.06) * (0.35 + dot(color, vec3(0.4))), corner * uHurt);
  gl_FragColor = vec4(color, 1.0);
}`;function fC(n,e,t){const i={tDiffuse:{value:new hn},uTime:{value:0},uBend:{value:1},uHurt:{value:0},uTide:{value:0}},r=new de;let s=0,o=0,a=null;return{hurt:i.uHurt,tide:i.uTide,time:i.uTime,render(l){if(n.quality==="low"){l.render(e,t);return}l.getDrawingBufferSize(r),a||(a=new oC(l,new Dn(r.x,r.y,{type:In,samples:n.quality==="high"?4:0})),a.addPass(new aC(e,t)),a.addPass(new Eo(new de(r.x/2,r.y/2),.55,.65,.95)),a.addPass(new ey(new Pn({uniforms:i,vertexShader:cC,fragmentShader:hC}))),a.addPass(new uC)),(r.x!==s||r.y!==o)&&(s=r.x,o=r.y,a.setSize(s,o)),i.uBend.value=n.reducedMotion?0:1,a.render()}}}const Zo=new z,dC={pen:"#ffc873",moray:"#ff8f9b",seahorse:"#ffe3a8"};function pC(n){const e=n.getContext("2d");e&&e.clearRect(0,0,n.width,n.height)}function mC(n,e,t,i){const r=n.getContext("2d");if(!r)return;r.clearRect(0,0,n.width,n.height);const s=e.shape==="wide",o=s?20:12,a=e.free.left+o,l=e.free.right-o,u=e.free.bottom-o,c=e.free.top+o;if(l-a<60||u-c<40)return;r.font=`600 ${s?15:13}px ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif`,r.textBaseline="middle",r.lineJoin="round";const d=s?20:18,h=[],p=v=>h.some(y=>Math.abs(y.x-v.x)<(y.w+v.w)/2&&Math.abs(y.y-v.y)<(y.h+v.h)/2);for(const v of i){Zo.set(v.x,v.y,v.z).applyMatrix4(t.matrixWorldInverse);const y=Zo.z>-.1,g=Math.max(.1,Math.abs(Zo.z)),f=Math.tan(t.fov*Math.PI/360);let m=e.width/2+Zo.x/(g*f*t.aspect)*(e.width/2),x=e.height/2-Zo.y/(g*f)*(e.height/2);if(y&&(x=e.height*2),v.kind==="seahorse"&&!y&&m>0&&m<e.width&&x>0&&x<e.height)continue;const M=v.text?r.measureText(v.text).width:0,E=!y&&m>a&&m<l&&x>c&&x<u;if(r.fillStyle=dC[v.kind],r.strokeStyle="rgba(2, 16, 22, 0.75)",r.lineWidth=3.5,E){const le={x:Math.max(a+M/2,Math.min(l-M/2,m)),y:Math.max(c+d/2,x),w:M+8,h:d};if(p(le))continue;h.push(le),r.textAlign="center",r.strokeText(v.text,le.x,le.y),r.fillText(v.text,le.x,le.y);continue}const w=(a+l)/2,_=(u+c)/2,S=m-w,I=x-_,R=11,b=Math.min((l-a)/2-R,1e6)/Math.max(1,Math.abs(S)),N=((u-c)/2-R)/Math.max(1,Math.abs(I)),L=Math.min(b,N);m=w+S*L,x=_+I*L;const C=b<N,D=v.kind==="seahorse"?6:9;let G={x:m,y:x,w:D*2+4,h:d},O=m,V=x;const B=()=>{if(!M){G={x:m,y:x,w:D*2+4,h:D*2+4};return}if(C){const le=S>0?-1:1;O=m+le*(R+6+M/2),V=x,G={x:m+le*(M/2+6),y:x,w:M+34,h:d}}else O=Math.max(a+M/2,Math.min(l-M/2,m)),V=x+(I>0?-1:1)*(R+10),G={x:O,y:(x+V)/2,w:Math.max(M,20)+8,h:d+22}};B();const X=m,$=x;for(let le=1;le<16&&p(G);le+=1){const be=(le%2===0?1:-1)*Math.ceil(le/2)*(C?14:26);C?x=Math.max(c+R,Math.min(u-R,$+be)):m=Math.max(a+R,Math.min(l-R,X+be)),B()}p(G)||(h.push(G),r.save(),r.translate(m,x),r.rotate(Math.atan2(I,S)),r.globalAlpha=v.kind==="seahorse"?.8:1,r.beginPath(),r.moveTo(D,0),r.lineTo(-D*.7,-D*.8),r.lineTo(-D*.3,0),r.lineTo(-D*.7,D*.8),r.closePath(),r.stroke(),r.fill(),r.restore(),M&&(r.textAlign="center",r.strokeText(v.text,O,V),r.fillText(v.text,O,V)))}}const gC=`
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
}`,vC=`
varying vec4 vColor;
void main() {
  vec2 p = gl_PointCoord - 0.5;
  float d = length(p) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,no=class no{constructor(e){this.count=0,this.geometry=new Pt,this.scale={value:600},this.capacity=e,this.data=new Float32Array(e*no.STRIDE),this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*4),this.sizes=new Float32Array(e),this.geometry.setAttribute("position",new fn(this.positions,3).setUsage(Su)),this.geometry.setAttribute("aColor",new fn(this.colors,4).setUsage(Su)),this.geometry.setAttribute("aSize",new fn(this.sizes,1).setUsage(Su));const t=new Pn({vertexShader:gC,fragmentShader:vC,uniforms:{uScale:this.scale},blending:Wr,depthWrite:!1,transparent:!0});this.points=new W1(this.geometry,t),this.points.frustumCulled=!1,this.points.renderOrder=5,this.geometry.setDrawRange(0,0)}emit(e){if(this.count>=this.capacity)return;const t=this.count*no.STRIDE,i=this.data;i[t]=e.x,i[t+1]=e.y,i[t+2]=e.z,i[t+3]=e.vx,i[t+4]=e.vy,i[t+5]=e.vz,i[t+6]=e.life,i[t+7]=e.life,i[t+8]=e.size,i[t+9]=e.r,i[t+10]=e.g,i[t+11]=e.b,i[t+12]=e.lift??0,i[t+13]=e.drag??0,this.count+=1}burst(e,t,i,r,s,o,a,l,u,c,d=0){for(let h=0;h<r;h+=1){const p=Math.random()*Math.PI*2,v=Math.random()*2-1,y=Math.sqrt(1-v*v),g=s*(.35+Math.random()*.65);this.emit({x:e,y:t,z:i,vx:Math.cos(p)*y*g,vy:v*g*.6+s*.2,vz:Math.sin(p)*y*g,life:o*(.5+Math.random()*.5),size:a*(.6+Math.random()*.8),r:l,g:u,b:c,lift:d,drag:1.6})}}clear(){this.count=0,this.geometry.setDrawRange(0,0)}update(e,t,i){const r=this.data,s=no.STRIDE;let o=0;for(;o<this.count;){const a=o*s;if(r[a+6]-=e,r[a+6]<=0){this.count-=1;const d=this.count*s;if(d!==a)for(let h=0;h<s;h+=1)r[a+h]=r[d+h];continue}const l=Math.max(0,1-r[a+13]*e);r[a+3]*=l,r[a+4]=r[a+4]*l+r[a+12]*e,r[a+5]*=l,r[a]+=r[a+3]*e,r[a+1]+=r[a+4]*e,r[a+2]+=r[a+5]*e;const u=r[a+6]/r[a+7],c=Math.min(1,u*2.5)*Math.min(1,(1-u)*8);this.positions[o*3]=r[a],this.positions[o*3+1]=r[a+1],this.positions[o*3+2]=r[a+2],this.colors[o*4]=r[a+9],this.colors[o*4+1]=r[a+10],this.colors[o*4+2]=r[a+11],this.colors[o*4+3]=c,this.sizes[o]=r[a+8]*(.6+.4*u),o+=1}this.geometry.setDrawRange(0,this.count),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.scale.value=t/(2*Math.tan(i*Math.PI/360))}};no.STRIDE=14;let Cd=no;function xC(n){const e=new Hp,t=new bn(20,24,12),i=t.attributes.position.count,r=new Float32Array(i*3);for(let u=0;u<i;u+=1){const c=Math.pow(Math.max(0,t.attributes.position.getY(u)/40+.5),2);r[u*3]=.02+c*.3,r[u*3+1]=.06+c*.95,r[u*3+2]=.1+c*1.05}t.setAttribute("color",new fn(r,3)),e.add(new Ft(t,new cr({side:Nn,vertexColors:!0})));const s=new cr;s.color.setRGB(5,6,5);const o=new Ft(new bn(3,12,8),s);o.position.set(5,15,-5),e.add(o);const a=new Ka(n.renderer),l=a.fromScene(e,.05).texture;return a.dispose(),l}function _C(n,e){const t=Rs(4107),i=n.quality==="high"?1:n.quality==="medium"?.7:.45,r={uTime:{value:0},uFocus:{value:new z(Er.x,3,Er.z)},uCaustic:{value:HR(n)},uCausticLight:{value:new He(.5,.88,.95)}},s=new He(471615),o=new He(1712968),a=s.clone(),l=new He,u=new Bp(s.getHex(),.0165);e.fog=u,e.background=a,e.environment=xC(n),e.environmentIntensity=.42,e.add(new O_(7321298,1319982,.72));const c=new Td(12904178,1.55);c.castShadow=!0;const d=n.quality==="high"?2048:1024;c.shadow.mapSize.set(d,d),c.shadow.camera.left=-30,c.shadow.camera.right=30,c.shadow.camera.top=30,c.shadow.camera.bottom=-30,c.shadow.camera.near=1,c.shadow.camera.far=90,c.shadow.bias=-8e-4,c.shadow.normalBias=.06,e.add(c,c.target);const h=IR(n);h.map.repeat.set(26,26),h.bump.repeat.set(26,26);const p=as(new Kt({map:h.map,bumpMap:h.bump,bumpScale:2.4,roughness:.92,vertexColors:!0}),r,{caustics:!0}),v=DR(n),y=as(new Kt({map:v.map,bumpMap:v.bump,bumpScale:3,roughness:.86}),r,{caustics:!0}),g=UR(n),f=as(new Kt({map:g.map,bumpMap:g.bump,bumpScale:1.6,roughness:.7,vertexColors:!0,side:Sn}),r,{caustics:!0}),m=FR(n),x=as(new Kt({map:m.map,bumpMap:m.bump,bumpScale:1,roughness:.5,vertexColors:!0,side:Sn,emissive:1844744}),r,{sway:!0,thin:!0}),M=as(new F_({depthPacking:r1,side:Sn}),r,{sway:!0}),E=new As,w=new Pi,_=(W,K,J,ue,Ue,Te,Qe,Ze=0)=>new _t().compose(new z(W,K,J),E.setFromEuler(w.set(Ze,ue,Ze*.7)),new z(Ue,Te,Qe)),S=new He,I=(W,K,J,ue,Ue)=>{const Te=new Md(W,K,Math.max(1,J.length));return Te.count=J.length,J.forEach((Qe,Ze)=>{Te.setMatrixAt(Ze,Qe),Te.setColorAt(Ze,ue?ue[Ze]:S.setScalar(.7+t()*.45))}),Te.castShadow=Ue,Te.receiveShadow=!0,Te.frustumCulled=!1,e.add(Te),Te},R=(W,K,J,ue)=>{const Ue=t()*Math.PI*2,Te=Math.sqrt(J*J+t()*(ue*ue-J*J));return{x:W+Math.cos(Ue)*Te,z:K+Math.sin(Ue)*Te}},b=new Yr(210,210,150,150);b.rotateX(-Math.PI/2);const N=b.attributes.position,L=new Float32Array(N.count*3);for(let W=0;W<N.count;W+=1){const K=N.getX(W),J=N.getZ(W);N.setY(W,kt(K,J));const ue=em(K,J),Ue=Math.min(1,Math.max(0,(Math.hypot(K,J)-51)/7)),Te=.86+t()*.2;L[W*3]=(.52-ue*.28-Ue*.22)*Te,L[W*3+1]=(.62-ue*.24-Ue*.24)*Te,L[W*3+2]=(.72-ue*.38-Ue*.22)*Te}b.setAttribute("color",new fn(L,3)),b.computeVertexNormals();const C=new Ft(b,p);C.receiveShadow=!0,e.add(C);const D=[$o(3),$o(8),$o(15)],G=[],O=D.map(()=>[]),V=(W,K,J,ue,Ue=1)=>{(J<1?G:O[Math.floor(t()*D.length)]).push(_(W,kt(W,K)+J*Ue*(.5-ue),K,t()*6.3,J*(.9+t()*.2),J*Ue,J*(.9+t()*.2),(t()-.5)*.4))};for(const W of Qa){V(W.x,W.z,W.r,.15);for(let K=0;K<4;K+=1){const J=R(W.x,W.z,W.r,W.r*1.35);V(J.x,J.z,.3+t()*.6,.1)}}for(let W=0;W<84;W+=1){const K=W/84*Math.PI*2+(t()-.5)*.05;for(const J of[53.5,60,68]){const ue=J+(t()-.5)*3,Ue=Math.cos(K)*ue,Te=Math.sin(K)*ue;Math.hypot(Ue-mt.x,Te-mt.z)<5.4||V(Ue,Te,J<55?1.5+t()*1.7:2.6+t()*2.6,.2,.8+t()*.5)}}for(let W=0;W<90;W+=1){const K=R(0,0,0,50);V(K.x,K.z,.15+t()*.35,.1)}const B=Math.atan2(mt.x,mt.z);for(let W=0;W<9;W+=1){const K=W/8*Math.PI,J=Math.cos(K)*3.1,ue=mt.x+Math.cos(B)*J+Math.sin(B)*1.4,Ue=mt.z-Math.sin(B)*J+Math.cos(B)*1.4;O[W%3].push(_(ue,kt(mt.x,mt.z)+Math.sin(K)*2.9+.3,Ue,t()*6.3,1.5,1.25,1.5,t()))}D.forEach((W,K)=>I(W,y,O[K],null,!0)),I($o(22,9,6),y,G,null,!0);const X=new Ft(new rl(2.6,28),new Kt({color:132359,roughness:1,map:v.map}));X.position.set(mt.x+Math.sin(B)*1.7,kt(mt.x,mt.z)+1.3,mt.z+Math.cos(B)*1.7),X.rotation.y=B+Math.PI,e.add(X);const $=[];for(let W=0;W<9;W+=1){const K=W*2.4,J=.25+W%3*.22;$.push(Zn(Jn([[0,0,0],[Math.cos(K)*J*.5,.4,Math.sin(K)*J*.5],[Math.cos(K+.3)*J,.75+W%4*.14,Math.sin(K+.3)*J]],[.1,.075,.05],6,5,3),9067098,16777215))}const le=[];for(let W=0;W<6;W+=1){const K=.5+W*7%5*.18,J=new qp([new de(.09,0),new de(.15,K*.6),new de(.2,K),new de(.15,K),new de(.1,K*.5)],12);J.translate(Math.cos(W*1.9)*.3,0,Math.sin(W*1.9)*.3),le.push(Zn(J,6969978,16777215))}const be=$o(29,14,9);be.scale(.6,.5,.6);const ee=[Za($),Za(le),Zn(be,10526880,16777215)],me=ee.map(()=>[]),Ee=ee.map(()=>[]),we=[[14708826,14177674,15243852],[12093656,14729312,6863040],[9416282,13138528,10127032]],ge=W=>{const K=Math.floor(t()*ee.length),J=.7+t()*1.1;me[K].push(_(W.x,kt(W.x,W.z)-.05,W.z,t()*6.3,J,J,J)),Ee[K].push(new He(we[K][Math.floor(t()*3)]))};for(const W of Qa)for(let K=0;K<9;K+=1)ge(R(W.x,W.z,W.r,W.r*1.8));for(let W=0;W<150*i;W+=1)ge(R(0,0,47,54));for(const W of Ja)for(let K=0;K<12;K+=1){const J=R(W.x,W.z,Ct+1.2,Ct+2.6);Math.hypot(J.x,J.z)>Math.hypot(W.x,W.z)-2&&ge(J)}ee.forEach((W,K)=>I(W,f,me[K],Ee[K],!0));const Fe=[Dh(5,26),Dh(6,22),Dh(7,30)],ot=Fe.map(()=>[]),Ye=(W,K,J)=>{const ue=.75+t()*.45;ot[Math.floor(t()*Fe.length)].push(_(W,kt(W,K)-.1,K,t()*6.3,ue,J,ue))};for(const W of Q_){const K=Math.round(W.r*W.r*.95*i);for(let J=0;J<K;J+=1){const ue=R(W.x,W.z,0,W.r);Ye(ue.x,ue.z,4.2+t()*4.4*(1-Math.hypot(ue.x-W.x,ue.z-W.z)/W.r*.5))}}for(let W=0;W<260*i;W+=1){const K=R(0,0,53,66);Math.hypot(K.x-mt.x,K.z-mt.z)>6&&Ye(K.x,K.z,4+t()*4)}Fe.forEach((W,K)=>{I(W,x,ot[K],null,!0).customDepthMaterial=M});const Je=[];for(let W=0;W<520*i;W+=1){const K=R(0,0,0,52);if(Ja.some(ue=>Math.hypot(K.x-ue.x,K.z-ue.z)<Ct+.6))continue;const J=.9+t()*.9;Je.push(_(K.x,kt(K.x,K.z)-.05,K.z,t()*6.3,J,.8+t()*.9,J))}I(WR(9,13),x,Je,null,!1);const ze=new cr({map:VR(n),color:3967616,transparent:!0,opacity:.2,blending:Wr,depthWrite:!1,side:Sn,fog:!1}),se=[];for(let W=0;W<14;W+=1){const K=new Ft(new Yr(5+t()*6,34),ze),J=R(0,0,12,54);K.position.set(J.x,14,J.z),K.rotation.set(0,t()*3.1,.24),e.add(K),se.push(K)}return{uniforms:r,update(W,K,J,ue){r.uTime.value=K,r.uFocus.value.copy(J),a.lerp(l.copy(s).lerp(o,ue),Math.min(1,W*1.5)),u.color.copy(a),c.intensity=1.55-ue*.6,r.uCausticLight.value.setRGB(.5-ue*.15,.88-ue*.45,.95-ue*.2),c.target.position.set(J.x,0,J.z),c.position.set(J.x+14,44,J.z-16),se.forEach((Ue,Te)=>{Ue.rotation.z=.24+Math.sin(K*.17+Te)*.06}),ze.opacity=.17+Math.sin(K*.4)*.04}}}const yC=24,Ig=1.02,Dg=n=>{const e=Math.max(0,Math.ceil(n));return`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`};function MC(n){const e=new Hp,t=new zn(45,16/9,.5,260);n.renderer.toneMappingExposure=1.12;const i=_C(n,e),r=QR(n,e,i.uniforms),s=XR(n,e),o=new tC(n,e,i.uniforms),a=new YR(n,e),l=new Cd(n.quality==="low"?500:1400);e.add(l.points);const u=LR(n),c=fC(n,e,t),d=oe=>{const U=new cr({color:oe,transparent:!0,opacity:0,blending:Wr,depthWrite:!1,depthTest:!1,side:Sn}),$e=new Ft(new $p(.974,1,96).rotateX(-Math.PI/2),U);return $e.visible=!1,$e.renderOrder=3,e.add($e),{mesh:$e,material:U,age:1}},h=d(16762995),p=d(14679295),v=d(16733288),y=new Tc(15268863,0,40,1.3);e.add(y);const g=new z(Er.x,0,Er.z),f=new z,m=new z,x=new z,M=new de;let E=Math.PI,w=0,_=0,S=Ig,I=0,R=0,b=!1,N=0,L=nt.tideStart,C=0,D=1,G=0,O=0,V=0,B=0,X=1,$=nt.flareCharges,le=0,be=0,ee=0,me=0,Ee=0,we=0,ge=0;const Fe=(oe,U,$e,Ge)=>oe.device==="touch"?Ge:oe.device==="gamepad"?$e:U,ot=()=>Math.min(1,Math.max(0,1-L/40)),Ye=oe=>{b||(b=!0,u.play(oe.won?"win":"lose"),n.end({...oe,results:[{label:"Seahorses penned",value:`${be} of ${Ui}`},{label:"Pens closed",value:`${ee} of ${r.list.length}`},{label:"Saved from the moray",value:String(me)},{label:"Lost to the moray",value:String(Ee)},{label:"Time in the water",value:Dg(Math.floor(N))}]}))},Je={leaves(){u.play("leaves"),ge<3&&(ge=3,n.hud.say("The moray is out. It goes for seahorses that stray far from you.",5))},coils(){u.play("coil")},strikes(){u.play("strike")},catches(oe){u.play("catch"),l.burst(oe.x,oe.y,oe.z,26,4,.8,.3,2,.6,.4),n.hud.say("The moray has one. Flare or kick into it before it gets home.",4.5)},drops(oe){me+=1,C+=75,u.play("drop"),l.burst(oe.x,oe.y,oe.z,40,5,1,.3,2,1.4,.5,1),n.hud.say("It let go.",2.5)},eats(){Ee+=1,u.play("eaten");const oe=nt.herd-Ee-Ui;n.hud.say(oe>0?`Lost one. You can spare ${oe} more.`:oe===0?"Lost one. You cannot spare another.":"Too few are left.",4.5)},bites(oe,U){if(b||G>0)return!1;D=Math.max(0,D-nt.bite),G=1.4,O=1;const $e=Math.hypot(g.x-oe,g.z-U)||1;return f.x+=(g.x-oe)/$e*12,f.z+=(g.z-U)/$e*12,I=.5,u.play("bite"),l.burst(g.x,g.y,g.z,50,5,1.4,.3,.7,1,1.1,3),!0}},ze={diverX:0,diverZ:0,playing:!1,threat:null,currentX:0,currentZ:0,pens:r.list,penned(oe,U){if(U.count+=1,be+=1,C+=100,L+=nt.tidePerSeahorse,u.play("penned",be-1),l.burst(oe.x,oe.y,oe.z,24,4,.9,.26,2,1.3,.5,1),U.count<nt.penHolds){be===1&&n.hud.say("Penned. Each one safe holds the tide back a little longer.",4.5);return}U.closed=!0,ee+=1,C+=250,L+=nt.tidePerPen,D=Math.min(1,D+nt.bite),u.play("closed"),l.burst(U.x,3,U.z,90,8,1.8,.3,.5,2,1.5,1),ee<r.list.length&&n.hud.say(`That pen is full. ${r.list.length-ee===1?"One":"Two"} to go, and the moray is getting bolder.`,5)}},se={diverX:0,diverZ:0,diverKicking:!1,pace:1,flock:o,pens:r.list},W=(oe,U,$e)=>{const Ge=yC*Math.min(1.5,Math.max(1,1.15/t.aspect)),Ve=$e&&t.aspect>1.2?-5.5:0,ve=$e?0:.22,ft=g.x+f.x*ve+Math.cos(_)*Ve,De=g.z+f.z*ve-Math.sin(_)*Ve,Ke=U?1:1-Math.exp(-oe*6);x.x+=(ft-x.x)*Ke,x.z+=(De-x.z)*Ke,x.y+=(g.y-x.y)*Ke;const P=$e?.62:S,T=Math.cos(P)*Ge;t.position.set(x.x+Math.sin(_)*T,x.y+Math.sin(P)*Ge,x.z+Math.cos(_)*T),t.position.y=Math.max(t.position.y,kt(t.position.x,t.position.z)+5),I>.001&&(n.reducedMotion||(t.position.x+=(Math.random()-.5)*I,t.position.y+=(Math.random()-.5)*I),I*=Math.max(0,1-oe*7)),t.lookAt(x),t.updateMatrixWorld(!0)},K=oe=>{if(Math.random()<oe*26){const U=Math.random()*Math.PI*2,$e=Math.random()*19;l.emit({x:x.x+Math.cos(U)*$e,y:.5+Math.random()*10,z:x.z+Math.sin(U)*$e,vx:ze.currentX*.8,vy:.08,vz:ze.currentZ*.8,life:5,size:.1,r:.35,g:.75,b:.65})}Math.sin(R*1.7)>.55&&Math.random()<oe*22&&l.emit({x:g.x+Math.sin(E)*1.3+(Math.random()-.5)*.3,y:g.y+.3,z:g.z+Math.cos(E)*1.3+(Math.random()-.5)*.3,vx:(Math.random()-.5)*.5,vy:1.2,vz:(Math.random()-.5)*.5,life:2.4,size:.16+Math.random()*.12,r:.5,g:.85,b:.9,lift:1.4,drag:.4}),a.hunting&&Math.random()<oe*14&&l.emit({x:a.x,y:kt(a.x,a.z)+.4,z:a.z,vx:(Math.random()-.5)*1.4,vy:.5,vz:(Math.random()-.5)*1.4,life:1.6,size:.5,r:.16,g:.18,b:.12,drag:.8})},J=(oe,U,$e,Ge)=>{if(oe.age>=1)return;oe.age=Math.min(1,oe.age+U/Ge);const Ve=1-Math.pow(1-oe.age,2.4);oe.mesh.visible=oe.age<1,oe.mesh.scale.setScalar(.5+Ve*($e-.5)),oe.material.opacity=(1-oe.age)*(n.reducedMotion?.45:.85)},ue=(oe,U)=>{R+=oe,le=Math.max(0,le-oe*1.1),O=Math.max(0,O-oe*1.6),g.y+=(kt(g.x,g.z)+2.7-g.y)*Math.min(1,oe*5),s.group.position.copy(g),s.group.rotation.y=E,s.group.visible=!(G>0&&!b&&!n.reducedMotion&&Math.floor(R*12)%2===0),s.update(oe,{time:R,speed:U,kicking:V>0,ringing:le,turning:w}),s.lantern.intensity=46+le*60,y.intensity=Math.max(0,y.intensity-y.intensity*oe*5),J(h,oe,nt.chimeReach,1),J(p,oe,nt.flareReach,.55),v.mesh.visible=a.warning>.02,v.mesh.visible&&(v.mesh.position.set(a.x,kt(a.x,a.z)+.4,a.z),v.mesh.scale.setScalar(2.4+(n.reducedMotion?0:Math.sin(R*16)*.2)),v.material.opacity=a.warning*.9),K(oe),i.update(oe,R,g,ot()),r.update(oe,R),o.draw(R,t,g),n.renderer.getDrawingBufferSize(M),l.update(oe,M.y,t.fov),c.time.value=R,c.tide.value=ot();const $e=Math.max(0,.5-D)*1.1;c.hurt.value=Math.min(.85,$e+(n.reducedMotion?O*.3:O*.8))},Ue=(oe,U)=>{_-=U.look.x,S=Math.max(.84,Math.min(1.34,S-U.look.y));const $e=-Math.sin(_)*U.move.y+Math.cos(_)*U.move.x,Ge=-Math.cos(_)*U.move.y-Math.sin(_)*U.move.x,Ve=Math.hypot($e,Ge),ve=em(g.x,g.z),ft=nt.swim*(1-ve*.32),De=B<=0;if(B=Math.max(0,B-oe),!De&&B<=0&&u.play("ready"),U.pressed("dash")&&(B<=0?(V=nt.kickTime,B=nt.kickRest,Ve>.2?m.set($e/Ve,0,Ge/Ve):m.set(Math.sin(E),0,Math.cos(E)),u.play("kick"),l.burst(g.x-m.x,g.y,g.z-m.z,22,3,1,.24,.5,.9,1,2)):u.play("still")),V>0)V-=oe,f.copy(m).multiplyScalar(nt.kick);else{const Y=1-Math.exp(-oe*(Ve>.05?7:3.2));f.x+=($e*ft-f.x)*Y,f.z+=(Ge*ft-f.z)*Y}g.x+=f.x*oe,g.z+=f.z*oe;for(const Y of Qa){const fe=g.x-Y.x,ce=g.z-Y.z,xe=Math.hypot(fe,ce)||.01;xe<Y.r+.7&&(g.x=Y.x+fe/xe*(Y.r+.7),g.z=Y.z+ce/xe*(Y.r+.7))}const Ke=Math.hypot(g.x,g.z);Ke>Cr&&(g.x*=Cr/Ke,g.z*=Cr/Ke);const P=Math.hypot(f.x,f.z),T=E;return P>.6&&(E=Tu(E,Math.atan2(f.x,f.z),oe*9)),w=(E-T)/Math.max(oe,.001),Math.min(1,P/nt.swim)},Te=(oe,U)=>{if(X<1&&(X=Math.min(1,X+oe/nt.chimeRest),X>=1&&u.play("ready")),$<nt.flareCharges&&($=Math.min(nt.flareCharges,$+oe/nt.flareRest)),U.pressed("primary"))if(X>=1){X=0,le=1,h.age=0,h.mesh.position.set(g.x,g.y,g.z),u.play("chime");const $e=o.call(g.x,g.z);a.hear(g.x,g.z),l.burst(s.lampAt.x,s.lampAt.y,s.lampAt.z,30,5,1,.22,2,1.4,.5),ge<2&&(ge=2,n.hud.say($e>0?"They follow the chime for a few breaths. Lead them to an amber pen. The moray hears it too.":"Nothing close enough to hear it. Get nearer to a glow first.",6))}else u.play("still");U.pressed("secondary")&&($>=1?($-=1,p.age=0,p.mesh.position.set(g.x,g.y,g.z),y.position.set(g.x,g.y+3,g.z),y.intensity=n.reducedMotion?130:520,u.play("flare"),l.burst(g.x,g.y,g.z,70,13,.8,.26,1.4,2,2.1),o.scatter(g.x,g.z,6,1.1),a.dazzle(g.x,g.z,nt.flareReach,Je)&&(C+=25,u.play("driven"))):u.play("still"))},Qe=oe=>{const U=n.hud;U.objective(`Pen the seahorses: ${be} of ${Ui}`),U.meter("air","Air",D),U.meter("chime","Chime",X),U.meter("flare","Flares",$/nt.flareCharges),U.counter("tide","Tide turns",Dg(L)),U.counter("spare","Can lose",String(Math.max(0,nt.herd-Ee-Ui))),U.counter("score","Score",String(C)),ge===0&&N>.4&&(ge=1,U.say(`Seahorses back away as you swim at them. ${Fe(oe,"Click or press F","Pull the right trigger","Tap Chime")} to make them follow you.`,7));const $e=[];if(a.hunting){const Ve=Math.round(Math.hypot(a.x-g.x,a.z-g.z));$e.push({x:a.x,y:3.4,z:a.z,kind:"moray",text:a.mood==="carry"?`Moray has one, ${Math.max(0,Math.round(a.homeward))} m from home`:a.mood==="coil"?"Moray about to strike":`Moray ${Ve} m`})}for(const Ve of r.list)Ve.closed||$e.push({x:Ve.x,y:5.4,z:Ve.z,kind:"pen",text:`Pen ${Ve.count}/${nt.penHolds}, ${Math.round(Math.hypot(Ve.x-g.x,Ve.z-g.z))} m`});const Ge=o.horses.filter(Ve=>Ve.state==="free").map(Ve=>({h:Ve,d:Math.hypot(Ve.x-g.x,Ve.z-g.z)})).sort((Ve,ve)=>Ve.d-ve.d);for(const{h:Ve}of Ge.slice(0,8))$e.push({x:Ve.x,y:Ve.y,z:Ve.z,kind:"seahorse",text:""});mC(U.canvas,U.layout(),t,$e)},Ze={scene:e,camera:t,render:oe=>c.render(oe),start(){g.set(Er.x,kt(Er.x,Er.z)+2.7,Er.z),f.set(0,0,0),E=Math.PI,_=0,S=Ig,N=0,L=nt.tideStart,C=0,D=1,G=0,O=0,I=0,V=0,B=0,X=1,$=nt.flareCharges,le=0,be=0,ee=0,me=0,Ee=0,we=0,ge=0,b=!1,h.age=1,p.age=1,h.mesh.visible=!1,p.mesh.visible=!1,y.intensity=0,o.reset(),r.reset(),a.reset(),l.clear(),W(0,!0,!1)},update(oe,U){N+=oe,L-=oe,G=Math.max(0,G-oe);const $e=Ue(oe,U);Te(oe,U);const Ge=.2+ot()*1.5;ze.currentX=Math.cos(N*.05+.6)*Ge,ze.currentZ=Math.sin(N*.05+.6)*Ge,ze.diverX=g.x,ze.diverZ=g.z,ze.playing=!0,ze.threat=a.threatening?a:null,o.update(oe,R,ze),se.diverX=g.x,se.diverZ=g.z,se.diverKicking=V>0,se.pace=1+ee*.16,a.update(oe,se,Je),W(oe,!1,!1),ue(oe,$e);const Ve=a.hunting?Math.max(0,1-Math.hypot(a.x-g.x,a.z-g.z)/26):0;u.update(oe,{warmth:be/Ui,speed:$e,danger:Ve,tide:ot(),playing:!0});for(const ve of[30,10])L<ve&&(we===0||we>ve)&&(we=ve,u.play("tide"),n.hud.say(ve===30?"The tide is about to turn. Pen a seahorse to hold it.":"Ten seconds.",4));L>34&&(we=0),Qe(U),ee===r.list.length?(C+=Math.round(L)*5+Math.round(D*200)+(nt.herd-Ui-Ee)*150,Ye({won:!0,title:"Safe before the tide",reason:"All three pens are full, and the seahorses will ride out the turn of the tide inside them."})):D<=0?Ye({won:!1,title:"Out of air",reason:"The moray bit you once too often and you had to surface without your herd."}):nt.herd-Ee<Ui?Ye({won:!1,title:"The herd is gone",reason:`The moray took ${Ee} seahorses, and too few are left to fill the pens.`}):L<=0&&Ye({won:!1,title:"The tide has turned",reason:`The current swept the kelp and took ${Ui-be===1?"the last seahorse":"the seahorses"} you had not penned.`})},idle(oe){_+=oe*(n.reducedMotion?.015:.05),f.multiplyScalar(Math.max(0,1-oe*3)),V=0,w=0,G=0,ze.playing=!1,ze.threat=null,ze.currentX=0,ze.currentZ=0,o.update(oe,R,ze),a.idle(oe,r.list),W(oe,!1,!0),ue(oe,0),u.update(oe,{warmth:be/Ui,speed:0,danger:0,tide:b?ot():0,playing:!1}),pC(n.hud.canvas)},snapshot(){return{score:C,progress:Math.min(1,be/Ui),health:D,stats:{swimSpeed:nt.swim,kickSpeed:nt.kick,chimeRange:nt.chimeReach,chimeHolds:nt.chimeHolds,flareRange:nt.flareReach,flares:Math.floor($),bitesToDrown:Math.round(1/nt.bite),herdLeft:nt.herd-Ee,tideSeconds:Math.max(0,Math.round(L))}}}};return _=.6,g.y=kt(g.x,g.z)+2.7,W(0,!0,!0),Ze}const SC={title:"Kelp Shepherd",tagline:"Herd the glow. Beat the tide.",briefing:"Glowing seahorses are loose in the kelp and the tide is about to turn. Lead or drive six into each of the three pens. A moray eel hunts the strays, so do not leave them alone for long.",theme:{accent:"#ffc05c",ink:"#eaf6f0",surface:"#04181f"},actions:{primary:"Chime",secondary:"Flare",dash:"Kick"},setup:MC},wC=["primary","secondary","jump","dash","use"],Ug=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],Fg={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},eu={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},EC={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Oh=56,TC=.16;class AC{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,Oh);this.stickVector={x:s/a*(l/Oh),y:-o/a*(l/Oh)};const u=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var h,p;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const v of t)eu[v]&&a.add(eu[v]);for(const v of this.tapped)eu[v]&&a.add(eu[v]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const v of l){if(!v||!v.connected)continue;const y=E=>Math.abs(v.axes[E]??0)>TC?v.axes[E]:0,g=y(0),f=y(1),m=y(2),x=y(3);let M=g!==0||f!==0||m!==0||x!==0;i+=g,r-=f,s+=m*2.6*e,o-=x*1.8*e;for(const[E,w]of Object.entries(EC))(h=v.buttons[Number(E)])!=null&&h.pressed&&(a.add(w),M=!0);(p=v.buttons[9])!=null&&p.pressed&&(u=!0),M&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const c=Math.hypot(i,r);c>1&&(i/=c,r/=c);const d=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*d,y:o*d*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const RC=[],zh={items:RC},Og=zh==null?void 0:zh.items,nm=(Array.isArray(Og)?Og:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),CC=new Set(nm.map(n=>n.id)),zg=nm.some(n=>n.kind==="coin"),tu={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},bC={low:1,medium:1.5,high:2},PC={low:1e6,medium:16e5,high:16e5},bd=new Set,An=n=>(n&&bd.size<4e3&&bd.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...bd],writable:!1,configurable:!1});function Le(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function LC(n,e){var Se;await Cy();let t={...tu},i={},r=0;try{const k=JSON.parse(gn.loadSaved()||"{}");if(k&&typeof k=="object"){const j=k.settings||{};t={volume:typeof j.volume=="number"?Math.min(1,Math.max(0,j.volume)):tu.volume,sensitivity:typeof j.sensitivity=="number"?Math.min(3,Math.max(.2,j.sensitivity)):tu.sensitivity,invertY:j.invertY===!0,quality:["low","medium","high"].includes(j.quality)?j.quality:tu.quality,reducedMotion:typeof j.reducedMotion=="boolean"?j.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},k.store&&typeof k.store=="object"&&(i=k.store),typeof k.best=="number"&&Number.isFinite(k.best)&&(r=Math.max(0,Math.floor(k.best)))}}catch{}const s=()=>gn.save(JSON.stringify({settings:t,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=Le("canvas",{id:"toki-view",tabindex:0}),c=Le("canvas",{id:"toki-hud-canvas"}),d=Le("div",{class:"toki-objective"}),h=Le("div",{class:"toki-meters"}),p=Le("div",{class:"toki-counters"}),v=Le("div",{class:"toki-say",role:"status"}),y=Le("div",{class:"toki-crosshair",hidden:!0}),g=Le("div",{class:"toki-say-room"},[v]),f=Le("div",{id:"toki-hud"},[d,h,p,g,y]),m=Le("div",{class:"toki-safe"}),x=Le("div",{class:"toki-stick",hidden:!0},[Le("div",{class:"toki-knob"})]),M=Le("div",{class:"toki-touch-buttons",hidden:!0}),E=Le("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Ze()}),w=Le("div",{id:"toki-screen",hidden:!0}),_=Le("div",{id:"toki-shell"},[u,c,f,x,M,E,w,m]);_.style.setProperty("--accent",n.theme.accent),_.style.setProperty("--ink",n.theme.ink),_.style.setProperty("--surface",n.theme.surface),e.replaceChildren(_),document.title=n.title;const S=new bR({canvas:u,antialias:t.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=t.quality!=="low",S.shadowMap.type=t_,S.toneMapping=wc,S.info.autoReset=!1;let I=1,R=0,b=!1;const N=()=>{const k=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),j=Math.sqrt(PC[t.quality]/k),he=Math.min(window.devicePixelRatio||1,bC[t.quality],j)*I;Math.abs(he-S.getPixelRatio())>.01&&S.setPixelRatio(he)};N();const L=new AudioContext,C=L.createGain(),D=L.createAnalyser();D.fftSize=512,C.gain.value=t.volume,C.connect(D),D.connect(L.destination);const G=new Float32Array(D.fftSize);let O=0;const V=new Map,B=new Map;let X=0,$=null,le=!1;const be=[],ee=()=>{const k=_.getBoundingClientRect(),j=e.clientWidth||1,he=e.clientHeight||1,q=ri=>{const mi=ri.getBoundingClientRect();return mi.width<1||mi.height<1?null:Object.freeze({left:Math.floor(mi.left-k.left),top:Math.floor(mi.top-k.top),right:Math.ceil(mi.right-k.left),bottom:Math.ceil(mi.bottom-k.top)})},pe=window.getComputedStyle(m),ke=ri=>Math.max(0,Math.round(parseFloat(ri)||0)),Me=Object.freeze({top:ke(pe.paddingTop),right:ke(pe.paddingRight),bottom:ke(pe.paddingBottom),left:ke(pe.paddingLeft)}),rt=window.getComputedStyle(_).getPropertyValue("--toki-shape").trim(),St=q(d),Rt=q(h),Ht=q(p),En=q(g),Wn=q(M),Wi=q(E);let Li=Me.left,Gt=Me.top,Xn=j-Me.right,pi=he-Me.bottom;for(const ri of[St,Wi,Ht,Rt,En])ri&&(ri.top+ri.bottom<he?Gt=Math.max(Gt,ri.bottom):pi=Math.min(pi,ri.top));return Wn&&Wn.top<pi&&Wn.bottom>Gt&&((Wn.left-Li)*(pi-Gt)>=(Xn-Li)*(Wn.top-Gt)?Xn=Math.min(Xn,Wn.left):pi=Wn.top),Xn=Math.max(Li,Xn),pi=Math.max(Gt,pi),Object.freeze({width:j,height:he,shape:rt==="upright"||rt==="short"?rt:"wide",touch:!E.hidden,inset:Me,objective:St,meters:Rt,counters:Ht,say:En,actions:Wn,pause:Wi,free:Object.freeze({left:Li,top:Gt,right:Xn,bottom:pi})})},me={layout(){return $??($=ee())},onLayout(k){typeof k=="function"&&be.length<8&&be.push(k)},objective(k){d.textContent!==k&&($=null),d.textContent=An(k),d.hidden=!k},meter(k,j,he){let q=V.get(k);if(he===null){q==null||q.row.remove(),V.delete(k),$=null;return}if(!q){$=null;const pe=Le("div",{class:"toki-meter-fill"}),ke=Le("div",{class:"toki-meter"},[Le("span",{text:An(j)}),Le("div",{class:"toki-meter-track"},[pe])]);h.append(ke),q={row:ke,fill:pe},V.set(k,q)}q.fill.style.width=`${Math.round(Math.min(1,Math.max(0,he))*100)}%`},counter(k,j,he){let q=B.get(k);if(he===null){q==null||q.row.remove(),B.delete(k),$=null;return}if(!q){$=null;const pe=Le("strong"),ke=Le("div",{class:"toki-counter"},[Le("span",{text:An(j)}),pe]);p.append(ke),q={row:ke,value:pe},B.set(k,q)}q.value.textContent!==he&&((q.value.textContent||"").length!==he.length&&($=null),q.value.textContent=An(he))},say(k,j=4){v.textContent=An(k),v.hidden=!k,$=null,window.clearTimeout(X),k&&(X=window.setTimeout(()=>{v.hidden=!0,$=null},j*1e3))},crosshair(k){y.hidden=!k},canvas:c},Ee=()=>{var k;me.objective("");for(const j of[...V.keys()])me.meter(j,"",null);for(const j of[...B.keys()])me.counter(j,"",null);me.say(""),me.crosshair(!1),(k=c.getContext("2d"))==null||k.clearRect(0,0,c.width,c.height)};let we=a?"preview":"title",ge=!1,Fe={title:"",reason:"",results:[],newBest:!1};const ot=(k,j)=>typeof k=="string"||typeof k=="number"?String(k).replace(/\s+/g," ").trim().slice(0,j):"",Ye={renderer:S,audio:{ctx:L,out:C},hud:me,owns:k=>CC.has(k)&&gn.owns(k),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(k,j){const he=document.createElement("canvas");return he.width=Math.max(1,Math.min(4096,Math.floor(k))),he.height=Math.max(1,Math.min(4096,Math.floor(j))),he},end(k){if(we!=="playing")return;we="ended",ge=!!(k!=null&&k.won),ze.releaseAll(),K();const j=Math.max(0,Math.floor(J.snapshot().score||0)),he=(Array.isArray(k==null?void 0:k.results)?k.results:[]).slice(0,6).map(pe=>({label:ot(pe==null?void 0:pe.label,24),value:ot(pe==null?void 0:pe.value,24)})).filter(pe=>pe.label&&pe.value),q=j>r;q&&(r=j,s()),Fe={title:ot(k==null?void 0:k.title,40),reason:ot(k==null?void 0:k.reason,160),results:he,newBest:q},gn.gameOver(j,ge),fe("ended")},store:{get:k=>i[k],set(k,j){k.length>32||Object.keys(i).length>=16&&!(k in i)||(i[k]=typeof j=="string"?j.slice(0,120):j,s())}}};if(a){const k=(o.get("preview")||"").split(",").filter(Boolean);gn.setOwnedForPreview(k),f.hidden=!0;const j=new Hp;j.background=new He(1645345),j.add(new O_(14673663,2105898,1.1));const he=new Td(16777215,2.4);he.position.set(3,5,4),he.castShadow=!0,j.add(he);const q=new Td(10467327,1.2);q.position.set(-4,2,-3),j.add(q);const pe=new Ft(new rl(1.6,48),new Kt({color:2369070,roughness:.9}));pe.rotation.x=-Math.PI/2,pe.receiveShadow=!0,j.add(pe);const ke=n.preview?n.preview(Ye,k):new rn,Me=new Zr().setFromObject(ke),rt=Me.getSize(new z),St=Me.getCenter(new z),Rt=1.5/Math.max(rt.x,rt.y,rt.z,.001),Ht=new rn;ke.position.sub(St),Ht.add(ke),Ht.scale.setScalar(Rt),Ht.position.y=rt.y*Rt/2+.02,j.add(Ht);const En=new zn(38,1,.1,50);En.position.set(2.1,1.5,2.6),En.lookAt(0,.7,0);const Wn=()=>{const Gt=e.clientWidth||1,Xn=e.clientHeight||1;S.setSize(Gt,Xn,!1),En.aspect=Gt/Xn,En.updateProjectionMatrix()};new ResizeObserver(Wn).observe(e),Wn();let Wi=0;const Li=Gt=>{l||(Ht.rotation.y=Gt*6e-4),S.info.reset(),S.render(j,En),Wi+=1,gn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Wi,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:ru,audioPeak:0,camera:[En.position.x,En.position.y,En.position.z],yaw:0,pitch:0,device:"keyboard"}),Wi===3&&gn.ready(),window.requestAnimationFrame(Li)};window.requestAnimationFrame(Li);return}const Je=wC.filter(k=>typeof n.actions[k]=="string"),ze=new AC({surface:u,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{we==="playing"?Ze():we==="paused"&&Ge==="pause"&&oe()},onTouch:()=>{Ve=!0,ve()},onStick:k=>{x.hidden=!k,k&&(x.style.left=`${k.x}px`,x.style.top=`${k.y}px`,x.firstElementChild.style.transform=`translate(${k.dx}px, ${k.dy}px)`)}});for(const k of Je){const j=Le("button",{type:"button",class:`toki-touch toki-touch-${k}`,text:An(n.actions[k])}),he=q=>pe=>{pe.preventDefault(),ze.setTouchAction(k,q)};j.addEventListener("pointerdown",he(!0));for(const q of["pointerup","pointercancel","pointerleave"])j.addEventListener(q,he(!1));M.append(j)}let se=!1;const W=()=>{var k;if(ze.device==="keyboard")try{const j=u.requestPointerLock();(k=j==null?void 0:j.catch)==null||k.call(j,()=>{})}catch{}},K=()=>{document.pointerLockElement&&document.exitPointerLock(),se=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?se=!0:se&&we==="playing"&&(se=!1,Ze())}),document.addEventListener("visibilitychange",()=>{document.hidden&&we==="playing"&&Ze()}),u.addEventListener("pointerdown",k=>{window.focus(),we==="playing"&&k.pointerType==="mouse"&&W()});const J=n.setup(Ye),ue={};for(const k of n.options||[])ue[k.id]=((Se=k.choices[0])==null?void 0:Se.id)??"";let Ue=0,Te=0;const Qe=()=>{Ee(),ze.releaseAll(),J.start({...ue}),Ue=0,Te=0,O=0,we="playing",fe(null),L.resume(),gn.gameplayStart(),W(),b=!1,R=0},Ze=()=>{we==="playing"&&(we="paused",ze.releaseAll(),K(),L.suspend(),fe("pause"))},oe=()=>{we==="paused"&&(we="playing",fe(null),L.resume(),W())},U=()=>{Ee(),we="title",L.resume(),fe("title")};gn.onPause(()=>Ze()),gn.onContinue(()=>{we!=="ended"||ge||!zg||!J.resume||(ze.releaseAll(),J.resume(),we="playing",fe(null),L.resume())}),window.addEventListener("keydown",k=>{k.code!=="Enter"||k.repeat||Ge!=="title"&&Ge!=="ended"&&Ge!=="pause"||(k.preventDefault(),Ge==="pause"?oe():Qe())});const $e=k=>{var j;k&&(window.parent===window||(j=navigator.userActivation)!=null&&j.hasBeenActive)&&k.focus({preventScroll:!0})};let Ge=null,Ve=!1;function ve(){const k=Ve&&Ge===null;M.hidden===k&&($=null,le=!0),M.hidden=!k,E.hidden=!k}let ft="title";const De=(k,j,he,q=!1)=>Le("button",{id:k,type:"button",class:q?"toki-button toki-primary":"toki-button",text:j,onclick:he}),Ke=(k,j,he,q)=>Le("div",{class:"toki-field"},[Le("span",{class:"toki-label",text:k}),Le("div",{class:"toki-segmented",role:"group","aria-label":k},j.map(pe=>Le("button",{type:"button",class:"toki-segment","aria-pressed":String(he()===pe.id),text:pe.label,onclick:()=>{q(pe.id),fe(Ge)}})))]),P=(k,j,he,q,pe,ke)=>{const Me=Le("input",{type:"range",min:j,max:he,step:q,value:pe,"aria-label":k,oninput:()=>{ke(Number(Me.value)),s()}});return Le("label",{class:"toki-field"},[Le("span",{class:"toki-label",text:k}),Me])},T=(k,j,he)=>{const q=Le("input",{type:"checkbox","aria-label":k,oninput:()=>{he(q.checked),s()}});return q.checked=j,Le("label",{class:"toki-field toki-toggle"},[Le("span",{class:"toki-label",text:k}),q])},Y=()=>nm.length>0&&gn.hasStore()?De("toki-store","Store",()=>gn.openStore()):null;function fe(k){if(Ge=k,ve(),w.hidden=k===null,w.dataset.screen=k??"",f.hidden=we!=="playing"&&we!=="paused",$=null,k===null){w.replaceChildren(),$e(u);return}let j;if(k==="title")j=Le("div",{class:"toki-panel toki-title"},[Le("h1",{text:An(n.title)}),Le("p",{class:"toki-tagline",text:An(n.tagline)}),Le("p",{class:"toki-briefing",text:An(n.briefing)}),...(n.options||[]).map(he=>Ke(An(he.label),he.choices.map(q=>({id:q.id,label:An(q.label)})),()=>ue[he.id],q=>{ue[he.id]=q})),Le("div",{class:"toki-row"},[De("toki-play","Play",Qe,!0),Y(),De("toki-settings","Settings",()=>{ft="title",fe("settings")}),De("toki-controls","Controls",()=>{ft="title",fe("controls")})])]);else if(k==="pause")j=Le("div",{class:"toki-panel"},[Le("h2",{text:"Paused"}),Le("div",{class:"toki-column"},[De("toki-resume","Resume",oe,!0),Y(),De("toki-settings","Settings",()=>{ft="pause",fe("settings")}),De("toki-controls","Controls",()=>{ft="pause",fe("controls")}),De("toki-restart","Restart",Qe),De("toki-title","Quit to title",U)])]);else if(k==="ended"){const he=Math.max(0,Math.floor(J.snapshot().score||0)),q=pe=>pe.toLocaleString("en-US");j=Le("div",{class:`toki-panel toki-ended ${ge?"toki-won":"toki-lost"}`},[Le("p",{class:"toki-tagline",text:ge?"Run complete":"Run over"}),Le("h2",{text:An(Fe.title)||(ge?"You made it":"Not this time")}),Fe.reason?Le("p",{class:"toki-briefing",text:An(Fe.reason)}):null,Le("div",{class:"toki-scoreline"},[Le("div",{class:"toki-score"},[Le("span",{class:"toki-label",text:"Score"}),Le("strong",{text:q(he)})]),Le("div",{class:"toki-score toki-best"},[Le("span",{class:"toki-label",text:Fe.newBest?"New best":"Best"}),Le("strong",{text:q(Math.max(r,he))})])]),Fe.results.length?Le("dl",{class:"toki-results"},Fe.results.flatMap(pe=>[Le("dt",{text:An(pe.label)}),Le("dd",{text:An(pe.value)})])):null,Le("div",{class:"toki-row"},[De("toki-again","Play again",Qe,!0),!ge&&zg&&J.resume&&gn.hasContinue()?De("toki-continue","Continue",()=>gn.offerContinue()):null,Y(),De("toki-title","Title",U)])])}else if(k==="settings")j=Le("div",{class:"toki-panel"},[Le("h2",{text:"Settings"}),P("Volume",0,1,.05,t.volume,he=>{t.volume=he,C.gain.value=he}),P("Look sensitivity",.2,3,.1,t.sensitivity,he=>{t.sensitivity=he}),T("Invert look up and down",t.invertY,he=>{t.invertY=he}),Ke("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,he=>{t.quality=he,S.shadowMap.enabled=he!=="low",I=1,b=!1,R=0,N(),s()}),T("Reduce motion",t.reducedMotion,he=>{t.reducedMotion=he}),Le("div",{class:"toki-row"},[De("toki-back","Back",()=>fe(ft),!0)])]);else{const he=[["Move",Ug[0][1],"Left stick"],["Look",Ug[1][1],"Right stick"],...Je.map(q=>[n.actions[q],Fg[q].keyboard,Fg[q].controller]),["Pause","Esc or P","Start"]];j=Le("div",{class:"toki-panel"},[Le("h2",{text:"Controls"}),Le("table",{class:"toki-table"},[Le("thead",{},[Le("tr",{},[Le("th",{text:""}),Le("th",{text:"Keyboard and mouse"}),Le("th",{text:"Controller"})])]),Le("tbody",{},he.map(([q,pe,ke])=>Le("tr",{},[Le("th",{text:q}),Le("td",{text:pe}),Le("td",{text:ke})])))]),Le("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Le("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Le("div",{class:"toki-row"},[De("toki-back","Back",()=>fe(ft),!0)])])}w.replaceChildren(j),w.scrollTop=0,$e(j.querySelector(".toki-primary"))}const ce=()=>{var he;const k=e.clientWidth||1,j=e.clientHeight||1;N(),S.setSize(k,j,!1),J.camera.aspect=k/j,J.camera.updateProjectionMatrix(),c.width=k,c.height=j,$=null,le=!0,(he=J.resize)==null||he.call(J,k,j)};new ResizeObserver(ce).observe(e),ce();const xe=new z,Ae=new z;let ie=ru;const ae=()=>{const k=J.scene,j={...ru,environment:k.environment!==null,fog:k.fog!==null,post:typeof J.render=="function"};return k.traverseVisible(he=>{if(he instanceof sl){j.lights+=1,he.castShadow&&(j.shadowLights+=1);return}if(!(he instanceof Ft))return;j.meshes+=1,he.castShadow&&(j.casters+=1);const q=Array.isArray(he.material)?he.material[0]:he.material;q&&(q instanceof Kt?(j.lit+=1,(q.map||q.bumpMap||q.normalMap||q.roughnessMap)&&(j.textured+=1),(q.bumpMap||q.normalMap)&&(j.relief+=1),(j.environment||q.envMap)&&(j.reflecting+=1)):q instanceof Rw||q instanceof Aw||q instanceof ig?(j.lit+=1,(q.map||q.bumpMap||q.normalMap)&&(j.textured+=1),(q.bumpMap||q.normalMap)&&(j.relief+=1),!(q instanceof ig)&&q.envMap&&(j.reflecting+=1)):q instanceof cr?j.unlit+=1:j.custom+=1)}),j},ye=[];let F=performance.now(),re=0,ne=0;const Re=k=>{var St;const j=(k-F)/1e3;F=k;const he=Math.min(Math.max(j,0),1/20);if(ne+=1,le){le=!1;const Rt=me.layout();for(const Ht of be)Ht(Rt)}we==="playing"?(ze.beginFrame(he),J.update(he,ze),Ue+=1,Te+=he):(we==="title"||we==="ended")&&((St=J.idle)==null||St.call(J,he)),S.info.reset(),J.render?J.render(S):S.render(J.scene,J.camera);const q=j>.25;we!=="paused"&&!q&&(ye.push(j),ye.length>90&&ye.shift());const pe=ye.reduce((Rt,Ht)=>Rt+Ht,0)/Math.max(1,ye.length),ke=pe>0?1/pe:0;if(ne%6===0&&L.state==="running"){D.getFloatTimeDomainData(G);let Rt=0;for(let Ht=0;Ht<G.length;Ht+=1)Rt+=G[Ht]*G[Ht];O=Math.max(O,Math.sqrt(Rt/G.length))}if(q)re=0;else if(we!=="paused"&&ye.length>=45&&!b){if(R>0)ke<R*1.1&&(b=!0,I=1,N(),ye.length=0),R=0,re=0;else if(re=ke<50?re+j:0,re>1.5&&I>.5){const Rt=I===1;Rt&&(R=ke),I=Math.max(.5,I*(Rt?.7:.85)),N(),re=0,ye.length=0}}(ne===2||ne%60===0)&&(ie=ae());const Me=J.snapshot();J.camera.getWorldPosition(Ae),J.camera.getWorldDirection(xe);const rt={phase:we,score:Math.max(0,Math.floor(Me.score||0)),progress:Math.min(1,Math.max(0,Me.progress||0)),health:Math.min(1,Math.max(0,Me.health??1)),stats:Me.stats||{},tick:Ue,runSeconds:Te,fps:ke,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:ie,audioPeak:O,camera:[Ae.x,Ae.y,Ae.z],yaw:Math.atan2(xe.x,xe.z),pitch:Math.asin(Math.max(-1,Math.min(1,xe.y))),device:ze.device};gn.report(rt),ne===2&&gn.ready(),window.requestAnimationFrame(Re)};fe("title"),window.requestAnimationFrame(Re)}function NC(){const n=oa.useRef(null),e=oa.useRef(!1);return oa.useEffect(()=>{e.current||!n.current||(e.current=!0,LC(SC,n.current))},[]),Zg.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}e_(document.getElementById("root")).render(Zg.jsx(NC,{}));
