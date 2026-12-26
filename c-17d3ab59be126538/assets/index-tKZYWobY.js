(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&s(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function s(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();var ad={exports:{}},qa={},od={exports:{}},St={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vm;function Bv(){if(vm)return St;vm=1;var r=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),y=Symbol.iterator;function x(F){return F===null||typeof F!="object"?null:(F=y&&F[y]||F["@@iterator"],typeof F=="function"?F:null)}var w={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,T={};function v(F,H,De){this.props=F,this.context=H,this.refs=T,this.updater=De||w}v.prototype.isReactComponent={},v.prototype.setState=function(F,H){if(typeof F!="object"&&typeof F!="function"&&F!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,F,H,"setState")},v.prototype.forceUpdate=function(F){this.updater.enqueueForceUpdate(this,F,"forceUpdate")};function S(){}S.prototype=v.prototype;function P(F,H,De){this.props=F,this.context=H,this.refs=T,this.updater=De||w}var U=P.prototype=new S;U.constructor=P,E(U,v.prototype),U.isPureReactComponent=!0;var D=Array.isArray,O=Object.prototype.hasOwnProperty,N={current:null},_={key:!0,ref:!0,__self:!0,__source:!0};function C(F,H,De){var j,ue={},_e=null,be=null;if(H!=null)for(j in H.ref!==void 0&&(be=H.ref),H.key!==void 0&&(_e=""+H.key),H)O.call(H,j)&&!_.hasOwnProperty(j)&&(ue[j]=H[j]);var ve=arguments.length-2;if(ve===1)ue.children=De;else if(1<ve){for(var Ve=Array(ve),ct=0;ct<ve;ct++)Ve[ct]=arguments[ct+2];ue.children=Ve}if(F&&F.defaultProps)for(j in ve=F.defaultProps,ve)ue[j]===void 0&&(ue[j]=ve[j]);return{$$typeof:r,type:F,key:_e,ref:be,props:ue,_owner:N.current}}function z(F,H){return{$$typeof:r,type:F.type,key:H,ref:F.ref,props:F.props,_owner:F._owner}}function I(F){return typeof F=="object"&&F!==null&&F.$$typeof===r}function X(F){var H={"=":"=0",":":"=2"};return"$"+F.replace(/[=:]/g,function(De){return H[De]})}var te=/\/+/g;function G(F,H){return typeof F=="object"&&F!==null&&F.key!=null?X(""+F.key):H.toString(36)}function se(F,H,De,j,ue){var _e=typeof F;(_e==="undefined"||_e==="boolean")&&(F=null);var be=!1;if(F===null)be=!0;else switch(_e){case"string":case"number":be=!0;break;case"object":switch(F.$$typeof){case r:case e:be=!0}}if(be)return be=F,ue=ue(be),F=j===""?"."+G(be,0):j,D(ue)?(De="",F!=null&&(De=F.replace(te,"$&/")+"/"),se(ue,H,De,"",function(ct){return ct})):ue!=null&&(I(ue)&&(ue=z(ue,De+(!ue.key||be&&be.key===ue.key?"":(""+ue.key).replace(te,"$&/")+"/")+F)),H.push(ue)),1;if(be=0,j=j===""?".":j+":",D(F))for(var ve=0;ve<F.length;ve++){_e=F[ve];var Ve=j+G(_e,ve);be+=se(_e,H,De,Ve,ue)}else if(Ve=x(F),typeof Ve=="function")for(F=Ve.call(F),ve=0;!(_e=F.next()).done;)_e=_e.value,Ve=j+G(_e,ve++),be+=se(_e,H,De,Ve,ue);else if(_e==="object")throw H=String(F),Error("Objects are not valid as a React child (found: "+(H==="[object Object]"?"object with keys {"+Object.keys(F).join(", ")+"}":H)+"). If you meant to render a collection of children, use an array instead.");return be}function re(F,H,De){if(F==null)return F;var j=[],ue=0;return se(F,j,"","",function(_e){return H.call(De,_e,ue++)}),j}function de(F){if(F._status===-1){var H=F._result;H=H(),H.then(function(De){(F._status===0||F._status===-1)&&(F._status=1,F._result=De)},function(De){(F._status===0||F._status===-1)&&(F._status=2,F._result=De)}),F._status===-1&&(F._status=0,F._result=H)}if(F._status===1)return F._result.default;throw F._result}var Y={current:null},$={transition:null},K={ReactCurrentDispatcher:Y,ReactCurrentBatchConfig:$,ReactCurrentOwner:N};function Q(){throw Error("act(...) is not supported in production builds of React.")}return St.Children={map:re,forEach:function(F,H,De){re(F,function(){H.apply(this,arguments)},De)},count:function(F){var H=0;return re(F,function(){H++}),H},toArray:function(F){return re(F,function(H){return H})||[]},only:function(F){if(!I(F))throw Error("React.Children.only expected to receive a single React element child.");return F}},St.Component=v,St.Fragment=t,St.Profiler=o,St.PureComponent=P,St.StrictMode=s,St.Suspense=h,St.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=K,St.act=Q,St.cloneElement=function(F,H,De){if(F==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+F+".");var j=E({},F.props),ue=F.key,_e=F.ref,be=F._owner;if(H!=null){if(H.ref!==void 0&&(_e=H.ref,be=N.current),H.key!==void 0&&(ue=""+H.key),F.type&&F.type.defaultProps)var ve=F.type.defaultProps;for(Ve in H)O.call(H,Ve)&&!_.hasOwnProperty(Ve)&&(j[Ve]=H[Ve]===void 0&&ve!==void 0?ve[Ve]:H[Ve])}var Ve=arguments.length-2;if(Ve===1)j.children=De;else if(1<Ve){ve=Array(Ve);for(var ct=0;ct<Ve;ct++)ve[ct]=arguments[ct+2];j.children=ve}return{$$typeof:r,type:F.type,key:ue,ref:_e,props:j,_owner:be}},St.createContext=function(F){return F={$$typeof:u,_currentValue:F,_currentValue2:F,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},F.Provider={$$typeof:l,_context:F},F.Consumer=F},St.createElement=C,St.createFactory=function(F){var H=C.bind(null,F);return H.type=F,H},St.createRef=function(){return{current:null}},St.forwardRef=function(F){return{$$typeof:d,render:F}},St.isValidElement=I,St.lazy=function(F){return{$$typeof:g,_payload:{_status:-1,_result:F},_init:de}},St.memo=function(F,H){return{$$typeof:p,type:F,compare:H===void 0?null:H}},St.startTransition=function(F){var H=$.transition;$.transition={};try{F()}finally{$.transition=H}},St.unstable_act=Q,St.useCallback=function(F,H){return Y.current.useCallback(F,H)},St.useContext=function(F){return Y.current.useContext(F)},St.useDebugValue=function(){},St.useDeferredValue=function(F){return Y.current.useDeferredValue(F)},St.useEffect=function(F,H){return Y.current.useEffect(F,H)},St.useId=function(){return Y.current.useId()},St.useImperativeHandle=function(F,H,De){return Y.current.useImperativeHandle(F,H,De)},St.useInsertionEffect=function(F,H){return Y.current.useInsertionEffect(F,H)},St.useLayoutEffect=function(F,H){return Y.current.useLayoutEffect(F,H)},St.useMemo=function(F,H){return Y.current.useMemo(F,H)},St.useReducer=function(F,H,De){return Y.current.useReducer(F,H,De)},St.useRef=function(F){return Y.current.useRef(F)},St.useState=function(F){return Y.current.useState(F)},St.useSyncExternalStore=function(F,H,De){return Y.current.useSyncExternalStore(F,H,De)},St.useTransition=function(){return Y.current.useTransition()},St.version="18.3.1",St}var xm;function Hf(){return xm||(xm=1,od.exports=Bv()),od.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Sm;function zv(){if(Sm)return qa;Sm=1;var r=Hf(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),s=Object.prototype.hasOwnProperty,o=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(d,h,p){var g,y={},x=null,w=null;p!==void 0&&(x=""+p),h.key!==void 0&&(x=""+h.key),h.ref!==void 0&&(w=h.ref);for(g in h)s.call(h,g)&&!l.hasOwnProperty(g)&&(y[g]=h[g]);if(d&&d.defaultProps)for(g in h=d.defaultProps,h)y[g]===void 0&&(y[g]=h[g]);return{$$typeof:e,type:d,key:x,ref:w,props:y,_owner:o.current}}return qa.Fragment=t,qa.jsx=u,qa.jsxs=u,qa}var ym;function Hv(){return ym||(ym=1,ad.exports=zv()),ad.exports}var M=Hv(),he=Hf(),El={},ld={exports:{}},zn={},cd={exports:{}},ud={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mm;function Gv(){return Mm||(Mm=1,(function(r){function e($,K){var Q=$.length;$.push(K);e:for(;0<Q;){var F=Q-1>>>1,H=$[F];if(0<o(H,K))$[F]=K,$[Q]=H,Q=F;else break e}}function t($){return $.length===0?null:$[0]}function s($){if($.length===0)return null;var K=$[0],Q=$.pop();if(Q!==K){$[0]=Q;e:for(var F=0,H=$.length,De=H>>>1;F<De;){var j=2*(F+1)-1,ue=$[j],_e=j+1,be=$[_e];if(0>o(ue,Q))_e<H&&0>o(be,ue)?($[F]=be,$[_e]=Q,F=_e):($[F]=ue,$[j]=Q,F=j);else if(_e<H&&0>o(be,Q))$[F]=be,$[_e]=Q,F=_e;else break e}}return K}function o($,K){var Q=$.sortIndex-K.sortIndex;return Q!==0?Q:$.id-K.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;r.unstable_now=function(){return l.now()}}else{var u=Date,d=u.now();r.unstable_now=function(){return u.now()-d}}var h=[],p=[],g=1,y=null,x=3,w=!1,E=!1,T=!1,v=typeof setTimeout=="function"?setTimeout:null,S=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function U($){for(var K=t(p);K!==null;){if(K.callback===null)s(p);else if(K.startTime<=$)s(p),K.sortIndex=K.expirationTime,e(h,K);else break;K=t(p)}}function D($){if(T=!1,U($),!E)if(t(h)!==null)E=!0,de(O);else{var K=t(p);K!==null&&Y(D,K.startTime-$)}}function O($,K){E=!1,T&&(T=!1,S(C),C=-1),w=!0;var Q=x;try{for(U(K),y=t(h);y!==null&&(!(y.expirationTime>K)||$&&!X());){var F=y.callback;if(typeof F=="function"){y.callback=null,x=y.priorityLevel;var H=F(y.expirationTime<=K);K=r.unstable_now(),typeof H=="function"?y.callback=H:y===t(h)&&s(h),U(K)}else s(h);y=t(h)}if(y!==null)var De=!0;else{var j=t(p);j!==null&&Y(D,j.startTime-K),De=!1}return De}finally{y=null,x=Q,w=!1}}var N=!1,_=null,C=-1,z=5,I=-1;function X(){return!(r.unstable_now()-I<z)}function te(){if(_!==null){var $=r.unstable_now();I=$;var K=!0;try{K=_(!0,$)}finally{K?G():(N=!1,_=null)}}else N=!1}var G;if(typeof P=="function")G=function(){P(te)};else if(typeof MessageChannel<"u"){var se=new MessageChannel,re=se.port2;se.port1.onmessage=te,G=function(){re.postMessage(null)}}else G=function(){v(te,0)};function de($){_=$,N||(N=!0,G())}function Y($,K){C=v(function(){$(r.unstable_now())},K)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function($){$.callback=null},r.unstable_continueExecution=function(){E||w||(E=!0,de(O))},r.unstable_forceFrameRate=function($){0>$||125<$?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):z=0<$?Math.floor(1e3/$):5},r.unstable_getCurrentPriorityLevel=function(){return x},r.unstable_getFirstCallbackNode=function(){return t(h)},r.unstable_next=function($){switch(x){case 1:case 2:case 3:var K=3;break;default:K=x}var Q=x;x=K;try{return $()}finally{x=Q}},r.unstable_pauseExecution=function(){},r.unstable_requestPaint=function(){},r.unstable_runWithPriority=function($,K){switch($){case 1:case 2:case 3:case 4:case 5:break;default:$=3}var Q=x;x=$;try{return K()}finally{x=Q}},r.unstable_scheduleCallback=function($,K,Q){var F=r.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?F+Q:F):Q=F,$){case 1:var H=-1;break;case 2:H=250;break;case 5:H=1073741823;break;case 4:H=1e4;break;default:H=5e3}return H=Q+H,$={id:g++,callback:K,priorityLevel:$,startTime:Q,expirationTime:H,sortIndex:-1},Q>F?($.sortIndex=Q,e(p,$),t(h)===null&&$===t(p)&&(T?(S(C),C=-1):T=!0,Y(D,Q-F))):($.sortIndex=H,e(h,$),E||w||(E=!0,de(O))),$},r.unstable_shouldYield=X,r.unstable_wrapCallback=function($){var K=x;return function(){var Q=x;x=K;try{return $.apply(this,arguments)}finally{x=Q}}}})(ud)),ud}var Em;function Vv(){return Em||(Em=1,cd.exports=Gv()),cd.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var wm;function Wv(){if(wm)return zn;wm=1;var r=Hf(),e=Vv();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var s=new Set,o={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(o[n]=i,n=0;n<i.length;n++)s.add(i[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,g={},y={};function x(n){return h.call(y,n)?!0:h.call(g,n)?!1:p.test(n)?y[n]=!0:(g[n]=!0,!1)}function w(n,i,a,c){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function E(n,i,a,c){if(i===null||typeof i>"u"||w(n,i,a,c))return!0;if(c)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function T(n,i,a,c,f,m,b){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=f,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=m,this.removeEmptyString=b}var v={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){v[n]=new T(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];v[i]=new T(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){v[n]=new T(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){v[n]=new T(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){v[n]=new T(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){v[n]=new T(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){v[n]=new T(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){v[n]=new T(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){v[n]=new T(n,5,!1,n.toLowerCase(),null,!1,!1)});var S=/[\-:]([a-z])/g;function P(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(S,P);v[i]=new T(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(S,P);v[i]=new T(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(S,P);v[i]=new T(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){v[n]=new T(n,1,!1,n.toLowerCase(),null,!1,!1)}),v.xlinkHref=new T("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){v[n]=new T(n,1,!1,n.toLowerCase(),null,!0,!0)});function U(n,i,a,c){var f=v.hasOwnProperty(i)?v[i]:null;(f!==null?f.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(E(i,a,f,c)&&(a=null),c||f===null?x(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):f.mustUseProperty?n[f.propertyName]=a===null?f.type===3?!1:"":a:(i=f.attributeName,c=f.attributeNamespace,a===null?n.removeAttribute(i):(f=f.type,a=f===3||f===4&&a===!0?"":""+a,c?n.setAttributeNS(c,i,a):n.setAttribute(i,a))))}var D=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,O=Symbol.for("react.element"),N=Symbol.for("react.portal"),_=Symbol.for("react.fragment"),C=Symbol.for("react.strict_mode"),z=Symbol.for("react.profiler"),I=Symbol.for("react.provider"),X=Symbol.for("react.context"),te=Symbol.for("react.forward_ref"),G=Symbol.for("react.suspense"),se=Symbol.for("react.suspense_list"),re=Symbol.for("react.memo"),de=Symbol.for("react.lazy"),Y=Symbol.for("react.offscreen"),$=Symbol.iterator;function K(n){return n===null||typeof n!="object"?null:(n=$&&n[$]||n["@@iterator"],typeof n=="function"?n:null)}var Q=Object.assign,F;function H(n){if(F===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);F=i&&i[1]||""}return`
`+F+n}var De=!1;function j(n,i){if(!n||De)return"";De=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(ce){var c=ce}Reflect.construct(n,[],i)}else{try{i.call()}catch(ce){c=ce}n.call(i.prototype)}else{try{throw Error()}catch(ce){c=ce}n()}}catch(ce){if(ce&&c&&typeof ce.stack=="string"){for(var f=ce.stack.split(`
`),m=c.stack.split(`
`),b=f.length-1,k=m.length-1;1<=b&&0<=k&&f[b]!==m[k];)k--;for(;1<=b&&0<=k;b--,k--)if(f[b]!==m[k]){if(b!==1||k!==1)do if(b--,k--,0>k||f[b]!==m[k]){var W=`
`+f[b].replace(" at new "," at ");return n.displayName&&W.includes("<anonymous>")&&(W=W.replace("<anonymous>",n.displayName)),W}while(1<=b&&0<=k);break}}}finally{De=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?H(n):""}function ue(n){switch(n.tag){case 5:return H(n.type);case 16:return H("Lazy");case 13:return H("Suspense");case 19:return H("SuspenseList");case 0:case 2:case 15:return n=j(n.type,!1),n;case 11:return n=j(n.type.render,!1),n;case 1:return n=j(n.type,!0),n;default:return""}}function _e(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case _:return"Fragment";case N:return"Portal";case z:return"Profiler";case C:return"StrictMode";case G:return"Suspense";case se:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case X:return(n.displayName||"Context")+".Consumer";case I:return(n._context.displayName||"Context")+".Provider";case te:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case re:return i=n.displayName||null,i!==null?i:_e(n.type)||"Memo";case de:i=n._payload,n=n._init;try{return _e(n(i))}catch{}}return null}function be(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return _e(i);case 8:return i===C?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function ve(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Ve(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function ct(n){var i=Ve(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var f=a.get,m=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return f.call(this)},set:function(b){c=""+b,m.call(this,b)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return c},setValue:function(b){c=""+b},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function He(n){n._valueTracker||(n._valueTracker=ct(n))}function rt(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),c="";return n&&(c=Ve(n)?n.checked?"true":"false":n.value),n=c,n!==a?(i.setValue(n),!0):!1}function ht(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function st(n,i){var a=i.checked;return Q({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function yt(n,i){var a=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;a=ve(i.value!=null?i.value:a),n._wrapperState={initialChecked:c,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function Mt(n,i){i=i.checked,i!=null&&U(n,"checked",i,!1)}function Vt(n,i){Mt(n,i);var a=ve(i.value),c=i.type;if(a!=null)c==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?Ct(n,i.type,a):i.hasOwnProperty("defaultValue")&&Ct(n,i.type,ve(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Et(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function Ct(n,i,a){(i!=="number"||ht(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var Nt=Array.isArray;function Ht(n,i,a,c){if(n=n.options,i){i={};for(var f=0;f<a.length;f++)i["$"+a[f]]=!0;for(a=0;a<n.length;a++)f=i.hasOwnProperty("$"+n[a].value),n[a].selected!==f&&(n[a].selected=f),f&&c&&(n[a].defaultSelected=!0)}else{for(a=""+ve(a),i=null,f=0;f<n.length;f++){if(n[f].value===a){n[f].selected=!0,c&&(n[f].defaultSelected=!0);return}i!==null||n[f].disabled||(i=n[f])}i!==null&&(i.selected=!0)}}function en(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return Q({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function bt(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(Nt(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:ve(a)}}function q(n,i){var a=ve(i.value),c=ve(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),c!=null&&(n.defaultValue=""+c)}function un(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function Ot(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ut(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?Ot(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Pe,Te=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,c,f){MSApp.execUnsafeLocalFunction(function(){return n(i,a,c,f)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Pe=Pe||document.createElement("div"),Pe.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Pe.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function xe(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var je={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},L=["Webkit","ms","Moz","O"];Object.keys(je).forEach(function(n){L.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),je[i]=je[n]})});function A(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||je.hasOwnProperty(n)&&je[n]?(""+i).trim():i+"px"}function J(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var c=a.indexOf("--")===0,f=A(a,i[a],c);a==="float"&&(a="cssFloat"),c?n.setProperty(a,f):n[a]=f}}var ye=Q({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ge(n,i){if(i){if(ye[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function Le(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ie=null;function pe(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var me=null,Ce=null,We=null;function B(n){if(n=Da(n)){if(typeof me!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Oo(i),me(n.stateNode,n.type,i))}}function fe(n){Ce?We?We.push(n):We=[n]:Ce=n}function Me(){if(Ce){var n=Ce,i=We;if(We=Ce=null,B(n),i)for(n=0;n<i.length;n++)B(i[n])}}function Re(n,i){return n(i)}function ke(){}var Oe=!1;function at(n,i,a){if(Oe)return n(i,a);Oe=!0;try{return Re(n,i,a)}finally{Oe=!1,(Ce!==null||We!==null)&&(ke(),Me())}}function Se(n,i){var a=n.stateNode;if(a===null)return null;var c=Oo(a);if(c===null)return null;a=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var mt=!1;if(d)try{var qe={};Object.defineProperty(qe,"passive",{get:function(){mt=!0}}),window.addEventListener("test",qe,qe),window.removeEventListener("test",qe,qe)}catch{mt=!1}function Be(n,i,a,c,f,m,b,k,W){var ce=Array.prototype.slice.call(arguments,3);try{i.apply(a,ce)}catch(we){this.onError(we)}}var pt=!1,jt=null,En=!1,cs=null,ha={onError:function(n){pt=!0,jt=n}};function Nc(n,i,a,c,f,m,b,k,W){pt=!1,jt=null,Be.apply(ha,arguments)}function xo(n,i,a,c,f,m,b,k,W){if(Nc.apply(this,arguments),pt){if(pt){var ce=jt;pt=!1,jt=null}else throw Error(t(198));En||(En=!0,cs=ce)}}function Ti(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function Ai(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function us(n){if(Ti(n)!==n)throw Error(t(188))}function So(n){var i=n.alternate;if(!i){if(i=Ti(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,c=i;;){var f=a.return;if(f===null)break;var m=f.alternate;if(m===null){if(c=f.return,c!==null){a=c;continue}break}if(f.child===m.child){for(m=f.child;m;){if(m===a)return us(f),n;if(m===c)return us(f),i;m=m.sibling}throw Error(t(188))}if(a.return!==c.return)a=f,c=m;else{for(var b=!1,k=f.child;k;){if(k===a){b=!0,a=f,c=m;break}if(k===c){b=!0,c=f,a=m;break}k=k.sibling}if(!b){for(k=m.child;k;){if(k===a){b=!0,a=m,c=f;break}if(k===c){b=!0,c=m,a=f;break}k=k.sibling}if(!b)throw Error(t(189))}}if(a.alternate!==c)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function pa(n){return n=So(n),n!==null?Ur(n):null}function Ur(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=Ur(n);if(i!==null)return i;n=n.sibling}return null}var ma=e.unstable_scheduleCallback,ga=e.unstable_cancelCallback,Fr=e.unstable_shouldYield,Pc=e.unstable_requestPaint,Yt=e.unstable_now,yo=e.unstable_getCurrentPriorityLevel,_a=e.unstable_ImmediatePriority,Mo=e.unstable_UserBlockingPriority,ds=e.unstable_NormalPriority,Eo=e.unstable_LowPriority,R=e.unstable_IdlePriority,V=null,ae=null;function ne(n){if(ae&&typeof ae.onCommitFiberRoot=="function")try{ae.onCommitFiberRoot(V,n,void 0,(n.current.flags&128)===128)}catch{}}var ee=Math.clz32?Math.clz32:Fe,Ue=Math.log,Ye=Math.LN2;function Fe(n){return n>>>=0,n===0?32:31-(Ue(n)/Ye|0)|0}var ze=64,nt=4194304;function it(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function _t(n,i){var a=n.pendingLanes;if(a===0)return 0;var c=0,f=n.suspendedLanes,m=n.pingedLanes,b=a&268435455;if(b!==0){var k=b&~f;k!==0?c=it(k):(m&=b,m!==0&&(c=it(m)))}else b=a&~f,b!==0?c=it(b):m!==0&&(c=it(m));if(c===0)return 0;if(i!==0&&i!==c&&(i&f)===0&&(f=c&-c,m=i&-i,f>=m||f===16&&(m&4194240)!==0))return i;if((c&4)!==0&&(c|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)a=31-ee(i),f=1<<a,c|=n[a],i&=~f;return c}function Je(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function vt(n,i){for(var a=n.suspendedLanes,c=n.pingedLanes,f=n.expirationTimes,m=n.pendingLanes;0<m;){var b=31-ee(m),k=1<<b,W=f[b];W===-1?((k&a)===0||(k&c)!==0)&&(f[b]=Je(k,i)):W<=i&&(n.expiredLanes|=k),m&=~k}}function Wt(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Bt(){var n=ze;return ze<<=1,(ze&4194240)===0&&(ze=64),n}function Ft(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function tn(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-ee(i),n[i]=a}function Ke(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<a;){var f=31-ee(a),m=1<<f;i[f]=0,c[f]=-1,n[f]=-1,a&=~m}}function dn(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var c=31-ee(a),f=1<<c;f&i|n[c]&i&&(n[c]|=i),a&=~f}}var et=0;function bi(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var fn,lr,li,Ri,wt,nn=!1,wn=[],Rt=null,Gt=null,hn=null,cr=new Map,va=new Map,ur=[],o_="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function th(n,i){switch(n){case"focusin":case"focusout":Rt=null;break;case"dragenter":case"dragleave":Gt=null;break;case"mouseover":case"mouseout":hn=null;break;case"pointerover":case"pointerout":cr.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":va.delete(i.pointerId)}}function xa(n,i,a,c,f,m){return n===null||n.nativeEvent!==m?(n={blockedOn:i,domEventName:a,eventSystemFlags:c,nativeEvent:m,targetContainers:[f]},i!==null&&(i=Da(i),i!==null&&lr(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),n)}function l_(n,i,a,c,f){switch(i){case"focusin":return Rt=xa(Rt,n,i,a,c,f),!0;case"dragenter":return Gt=xa(Gt,n,i,a,c,f),!0;case"mouseover":return hn=xa(hn,n,i,a,c,f),!0;case"pointerover":var m=f.pointerId;return cr.set(m,xa(cr.get(m)||null,n,i,a,c,f)),!0;case"gotpointercapture":return m=f.pointerId,va.set(m,xa(va.get(m)||null,n,i,a,c,f)),!0}return!1}function nh(n){var i=kr(n.target);if(i!==null){var a=Ti(i);if(a!==null){if(i=a.tag,i===13){if(i=Ai(a),i!==null){n.blockedOn=i,wt(n.priority,function(){li(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function wo(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=Dc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var c=new a.constructor(a.type,a);Ie=c,a.target.dispatchEvent(c),Ie=null}else return i=Da(a),i!==null&&lr(i),n.blockedOn=a,!1;i.shift()}return!0}function ih(n,i,a){wo(n)&&a.delete(i)}function c_(){nn=!1,Rt!==null&&wo(Rt)&&(Rt=null),Gt!==null&&wo(Gt)&&(Gt=null),hn!==null&&wo(hn)&&(hn=null),cr.forEach(ih),va.forEach(ih)}function Sa(n,i){n.blockedOn===i&&(n.blockedOn=null,nn||(nn=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,c_)))}function ya(n){function i(f){return Sa(f,n)}if(0<wn.length){Sa(wn[0],n);for(var a=1;a<wn.length;a++){var c=wn[a];c.blockedOn===n&&(c.blockedOn=null)}}for(Rt!==null&&Sa(Rt,n),Gt!==null&&Sa(Gt,n),hn!==null&&Sa(hn,n),cr.forEach(i),va.forEach(i),a=0;a<ur.length;a++)c=ur[a],c.blockedOn===n&&(c.blockedOn=null);for(;0<ur.length&&(a=ur[0],a.blockedOn===null);)nh(a),a.blockedOn===null&&ur.shift()}var fs=D.ReactCurrentBatchConfig,To=!0;function u_(n,i,a,c){var f=et,m=fs.transition;fs.transition=null;try{et=1,Lc(n,i,a,c)}finally{et=f,fs.transition=m}}function d_(n,i,a,c){var f=et,m=fs.transition;fs.transition=null;try{et=4,Lc(n,i,a,c)}finally{et=f,fs.transition=m}}function Lc(n,i,a,c){if(To){var f=Dc(n,i,a,c);if(f===null)Kc(n,i,c,Ao,a),th(n,c);else if(l_(f,n,i,a,c))c.stopPropagation();else if(th(n,c),i&4&&-1<o_.indexOf(n)){for(;f!==null;){var m=Da(f);if(m!==null&&fn(m),m=Dc(n,i,a,c),m===null&&Kc(n,i,c,Ao,a),m===f)break;f=m}f!==null&&c.stopPropagation()}else Kc(n,i,c,null,a)}}var Ao=null;function Dc(n,i,a,c){if(Ao=null,n=pe(c),n=kr(n),n!==null)if(i=Ti(n),i===null)n=null;else if(a=i.tag,a===13){if(n=Ai(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return Ao=n,null}function rh(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(yo()){case _a:return 1;case Mo:return 4;case ds:case Eo:return 16;case R:return 536870912;default:return 16}default:return 16}}var dr=null,Ic=null,bo=null;function sh(){if(bo)return bo;var n,i=Ic,a=i.length,c,f="value"in dr?dr.value:dr.textContent,m=f.length;for(n=0;n<a&&i[n]===f[n];n++);var b=a-n;for(c=1;c<=b&&i[a-c]===f[m-c];c++);return bo=f.slice(n,1<c?1-c:void 0)}function Ro(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function Co(){return!0}function ah(){return!1}function Wn(n){function i(a,c,f,m,b){this._reactName=a,this._targetInst=f,this.type=c,this.nativeEvent=m,this.target=b,this.currentTarget=null;for(var k in n)n.hasOwnProperty(k)&&(a=n[k],this[k]=a?a(m):m[k]);return this.isDefaultPrevented=(m.defaultPrevented!=null?m.defaultPrevented:m.returnValue===!1)?Co:ah,this.isPropagationStopped=ah,this}return Q(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Co)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Co)},persist:function(){},isPersistent:Co}),i}var hs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Uc=Wn(hs),Ma=Q({},hs,{view:0,detail:0}),f_=Wn(Ma),Fc,kc,Ea,No=Q({},Ma,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Bc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Ea&&(Ea&&n.type==="mousemove"?(Fc=n.screenX-Ea.screenX,kc=n.screenY-Ea.screenY):kc=Fc=0,Ea=n),Fc)},movementY:function(n){return"movementY"in n?n.movementY:kc}}),oh=Wn(No),h_=Q({},No,{dataTransfer:0}),p_=Wn(h_),m_=Q({},Ma,{relatedTarget:0}),Oc=Wn(m_),g_=Q({},hs,{animationName:0,elapsedTime:0,pseudoElement:0}),__=Wn(g_),v_=Q({},hs,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),x_=Wn(v_),S_=Q({},hs,{data:0}),lh=Wn(S_),y_={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},M_={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},E_={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function w_(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=E_[n])?!!i[n]:!1}function Bc(){return w_}var T_=Q({},Ma,{key:function(n){if(n.key){var i=y_[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=Ro(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?M_[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Bc,charCode:function(n){return n.type==="keypress"?Ro(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Ro(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),A_=Wn(T_),b_=Q({},No,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ch=Wn(b_),R_=Q({},Ma,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Bc}),C_=Wn(R_),N_=Q({},hs,{propertyName:0,elapsedTime:0,pseudoElement:0}),P_=Wn(N_),L_=Q({},No,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),D_=Wn(L_),I_=[9,13,27,32],zc=d&&"CompositionEvent"in window,wa=null;d&&"documentMode"in document&&(wa=document.documentMode);var U_=d&&"TextEvent"in window&&!wa,uh=d&&(!zc||wa&&8<wa&&11>=wa),dh=" ",fh=!1;function hh(n,i){switch(n){case"keyup":return I_.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ph(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var ps=!1;function F_(n,i){switch(n){case"compositionend":return ph(i);case"keypress":return i.which!==32?null:(fh=!0,dh);case"textInput":return n=i.data,n===dh&&fh?null:n;default:return null}}function k_(n,i){if(ps)return n==="compositionend"||!zc&&hh(n,i)?(n=sh(),bo=Ic=dr=null,ps=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return uh&&i.locale!=="ko"?null:i.data;default:return null}}var O_={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function mh(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!O_[n.type]:i==="textarea"}function gh(n,i,a,c){fe(c),i=Uo(i,"onChange"),0<i.length&&(a=new Uc("onChange","change",null,a,c),n.push({event:a,listeners:i}))}var Ta=null,Aa=null;function B_(n){Ih(n,0)}function Po(n){var i=xs(n);if(rt(i))return n}function z_(n,i){if(n==="change")return i}var _h=!1;if(d){var Hc;if(d){var Gc="oninput"in document;if(!Gc){var vh=document.createElement("div");vh.setAttribute("oninput","return;"),Gc=typeof vh.oninput=="function"}Hc=Gc}else Hc=!1;_h=Hc&&(!document.documentMode||9<document.documentMode)}function xh(){Ta&&(Ta.detachEvent("onpropertychange",Sh),Aa=Ta=null)}function Sh(n){if(n.propertyName==="value"&&Po(Aa)){var i=[];gh(i,Aa,n,pe(n)),at(B_,i)}}function H_(n,i,a){n==="focusin"?(xh(),Ta=i,Aa=a,Ta.attachEvent("onpropertychange",Sh)):n==="focusout"&&xh()}function G_(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Po(Aa)}function V_(n,i){if(n==="click")return Po(i)}function W_(n,i){if(n==="input"||n==="change")return Po(i)}function X_(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var ci=typeof Object.is=="function"?Object.is:X_;function ba(n,i){if(ci(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),c=Object.keys(i);if(a.length!==c.length)return!1;for(c=0;c<a.length;c++){var f=a[c];if(!h.call(i,f)||!ci(n[f],i[f]))return!1}return!0}function yh(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Mh(n,i){var a=yh(n);n=0;for(var c;a;){if(a.nodeType===3){if(c=n+a.textContent.length,n<=i&&c>=i)return{node:a,offset:i-n};n=c}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=yh(a)}}function Eh(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?Eh(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function wh(){for(var n=window,i=ht();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=ht(n.document)}return i}function Vc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function j_(n){var i=wh(),a=n.focusedElem,c=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&Eh(a.ownerDocument.documentElement,a)){if(c!==null&&Vc(a)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var f=a.textContent.length,m=Math.min(c.start,f);c=c.end===void 0?m:Math.min(c.end,f),!n.extend&&m>c&&(f=c,c=m,m=f),f=Mh(a,m);var b=Mh(a,c);f&&b&&(n.rangeCount!==1||n.anchorNode!==f.node||n.anchorOffset!==f.offset||n.focusNode!==b.node||n.focusOffset!==b.offset)&&(i=i.createRange(),i.setStart(f.node,f.offset),n.removeAllRanges(),m>c?(n.addRange(i),n.extend(b.node,b.offset)):(i.setEnd(b.node,b.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var $_=d&&"documentMode"in document&&11>=document.documentMode,ms=null,Wc=null,Ra=null,Xc=!1;function Th(n,i,a){var c=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Xc||ms==null||ms!==ht(c)||(c=ms,"selectionStart"in c&&Vc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),Ra&&ba(Ra,c)||(Ra=c,c=Uo(Wc,"onSelect"),0<c.length&&(i=new Uc("onSelect","select",null,i,a),n.push({event:i,listeners:c}),i.target=ms)))}function Lo(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var gs={animationend:Lo("Animation","AnimationEnd"),animationiteration:Lo("Animation","AnimationIteration"),animationstart:Lo("Animation","AnimationStart"),transitionend:Lo("Transition","TransitionEnd")},jc={},Ah={};d&&(Ah=document.createElement("div").style,"AnimationEvent"in window||(delete gs.animationend.animation,delete gs.animationiteration.animation,delete gs.animationstart.animation),"TransitionEvent"in window||delete gs.transitionend.transition);function Do(n){if(jc[n])return jc[n];if(!gs[n])return n;var i=gs[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in Ah)return jc[n]=i[a];return n}var bh=Do("animationend"),Rh=Do("animationiteration"),Ch=Do("animationstart"),Nh=Do("transitionend"),Ph=new Map,Lh="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function fr(n,i){Ph.set(n,i),l(i,[n])}for(var $c=0;$c<Lh.length;$c++){var qc=Lh[$c],q_=qc.toLowerCase(),Y_=qc[0].toUpperCase()+qc.slice(1);fr(q_,"on"+Y_)}fr(bh,"onAnimationEnd"),fr(Rh,"onAnimationIteration"),fr(Ch,"onAnimationStart"),fr("dblclick","onDoubleClick"),fr("focusin","onFocus"),fr("focusout","onBlur"),fr(Nh,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ca="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),K_=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ca));function Dh(n,i,a){var c=n.type||"unknown-event";n.currentTarget=a,xo(c,i,void 0,n),n.currentTarget=null}function Ih(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var c=n[a],f=c.event;c=c.listeners;e:{var m=void 0;if(i)for(var b=c.length-1;0<=b;b--){var k=c[b],W=k.instance,ce=k.currentTarget;if(k=k.listener,W!==m&&f.isPropagationStopped())break e;Dh(f,k,ce),m=W}else for(b=0;b<c.length;b++){if(k=c[b],W=k.instance,ce=k.currentTarget,k=k.listener,W!==m&&f.isPropagationStopped())break e;Dh(f,k,ce),m=W}}}if(En)throw n=cs,En=!1,cs=null,n}function $t(n,i){var a=i[nu];a===void 0&&(a=i[nu]=new Set);var c=n+"__bubble";a.has(c)||(Uh(i,n,2,!1),a.add(c))}function Yc(n,i,a){var c=0;i&&(c|=4),Uh(a,n,c,i)}var Io="_reactListening"+Math.random().toString(36).slice(2);function Na(n){if(!n[Io]){n[Io]=!0,s.forEach(function(a){a!=="selectionchange"&&(K_.has(a)||Yc(a,!1,n),Yc(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[Io]||(i[Io]=!0,Yc("selectionchange",!1,i))}}function Uh(n,i,a,c){switch(rh(i)){case 1:var f=u_;break;case 4:f=d_;break;default:f=Lc}a=f.bind(null,i,a,n),f=void 0,!mt||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),c?f!==void 0?n.addEventListener(i,a,{capture:!0,passive:f}):n.addEventListener(i,a,!0):f!==void 0?n.addEventListener(i,a,{passive:f}):n.addEventListener(i,a,!1)}function Kc(n,i,a,c,f){var m=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var b=c.tag;if(b===3||b===4){var k=c.stateNode.containerInfo;if(k===f||k.nodeType===8&&k.parentNode===f)break;if(b===4)for(b=c.return;b!==null;){var W=b.tag;if((W===3||W===4)&&(W=b.stateNode.containerInfo,W===f||W.nodeType===8&&W.parentNode===f))return;b=b.return}for(;k!==null;){if(b=kr(k),b===null)return;if(W=b.tag,W===5||W===6){c=m=b;continue e}k=k.parentNode}}c=c.return}at(function(){var ce=m,we=pe(a),Ae=[];e:{var Ee=Ph.get(n);if(Ee!==void 0){var Xe=Uc,Ze=n;switch(n){case"keypress":if(Ro(a)===0)break e;case"keydown":case"keyup":Xe=A_;break;case"focusin":Ze="focus",Xe=Oc;break;case"focusout":Ze="blur",Xe=Oc;break;case"beforeblur":case"afterblur":Xe=Oc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Xe=oh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Xe=p_;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Xe=C_;break;case bh:case Rh:case Ch:Xe=__;break;case Nh:Xe=P_;break;case"scroll":Xe=f_;break;case"wheel":Xe=D_;break;case"copy":case"cut":case"paste":Xe=x_;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Xe=ch}var Qe=(i&4)!==0,on=!Qe&&n==="scroll",ie=Qe?Ee!==null?Ee+"Capture":null:Ee;Qe=[];for(var Z=ce,oe;Z!==null;){oe=Z;var Ne=oe.stateNode;if(oe.tag===5&&Ne!==null&&(oe=Ne,ie!==null&&(Ne=Se(Z,ie),Ne!=null&&Qe.push(Pa(Z,Ne,oe)))),on)break;Z=Z.return}0<Qe.length&&(Ee=new Xe(Ee,Ze,null,a,we),Ae.push({event:Ee,listeners:Qe}))}}if((i&7)===0){e:{if(Ee=n==="mouseover"||n==="pointerover",Xe=n==="mouseout"||n==="pointerout",Ee&&a!==Ie&&(Ze=a.relatedTarget||a.fromElement)&&(kr(Ze)||Ze[Hi]))break e;if((Xe||Ee)&&(Ee=we.window===we?we:(Ee=we.ownerDocument)?Ee.defaultView||Ee.parentWindow:window,Xe?(Ze=a.relatedTarget||a.toElement,Xe=ce,Ze=Ze?kr(Ze):null,Ze!==null&&(on=Ti(Ze),Ze!==on||Ze.tag!==5&&Ze.tag!==6)&&(Ze=null)):(Xe=null,Ze=ce),Xe!==Ze)){if(Qe=oh,Ne="onMouseLeave",ie="onMouseEnter",Z="mouse",(n==="pointerout"||n==="pointerover")&&(Qe=ch,Ne="onPointerLeave",ie="onPointerEnter",Z="pointer"),on=Xe==null?Ee:xs(Xe),oe=Ze==null?Ee:xs(Ze),Ee=new Qe(Ne,Z+"leave",Xe,a,we),Ee.target=on,Ee.relatedTarget=oe,Ne=null,kr(we)===ce&&(Qe=new Qe(ie,Z+"enter",Ze,a,we),Qe.target=oe,Qe.relatedTarget=on,Ne=Qe),on=Ne,Xe&&Ze)t:{for(Qe=Xe,ie=Ze,Z=0,oe=Qe;oe;oe=_s(oe))Z++;for(oe=0,Ne=ie;Ne;Ne=_s(Ne))oe++;for(;0<Z-oe;)Qe=_s(Qe),Z--;for(;0<oe-Z;)ie=_s(ie),oe--;for(;Z--;){if(Qe===ie||ie!==null&&Qe===ie.alternate)break t;Qe=_s(Qe),ie=_s(ie)}Qe=null}else Qe=null;Xe!==null&&Fh(Ae,Ee,Xe,Qe,!1),Ze!==null&&on!==null&&Fh(Ae,on,Ze,Qe,!0)}}e:{if(Ee=ce?xs(ce):window,Xe=Ee.nodeName&&Ee.nodeName.toLowerCase(),Xe==="select"||Xe==="input"&&Ee.type==="file")var tt=z_;else if(mh(Ee))if(_h)tt=W_;else{tt=G_;var ot=H_}else(Xe=Ee.nodeName)&&Xe.toLowerCase()==="input"&&(Ee.type==="checkbox"||Ee.type==="radio")&&(tt=V_);if(tt&&(tt=tt(n,ce))){gh(Ae,tt,a,we);break e}ot&&ot(n,Ee,ce),n==="focusout"&&(ot=Ee._wrapperState)&&ot.controlled&&Ee.type==="number"&&Ct(Ee,"number",Ee.value)}switch(ot=ce?xs(ce):window,n){case"focusin":(mh(ot)||ot.contentEditable==="true")&&(ms=ot,Wc=ce,Ra=null);break;case"focusout":Ra=Wc=ms=null;break;case"mousedown":Xc=!0;break;case"contextmenu":case"mouseup":case"dragend":Xc=!1,Th(Ae,a,we);break;case"selectionchange":if($_)break;case"keydown":case"keyup":Th(Ae,a,we)}var lt;if(zc)e:{switch(n){case"compositionstart":var ut="onCompositionStart";break e;case"compositionend":ut="onCompositionEnd";break e;case"compositionupdate":ut="onCompositionUpdate";break e}ut=void 0}else ps?hh(n,a)&&(ut="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(ut="onCompositionStart");ut&&(uh&&a.locale!=="ko"&&(ps||ut!=="onCompositionStart"?ut==="onCompositionEnd"&&ps&&(lt=sh()):(dr=we,Ic="value"in dr?dr.value:dr.textContent,ps=!0)),ot=Uo(ce,ut),0<ot.length&&(ut=new lh(ut,n,null,a,we),Ae.push({event:ut,listeners:ot}),lt?ut.data=lt:(lt=ph(a),lt!==null&&(ut.data=lt)))),(lt=U_?F_(n,a):k_(n,a))&&(ce=Uo(ce,"onBeforeInput"),0<ce.length&&(we=new lh("onBeforeInput","beforeinput",null,a,we),Ae.push({event:we,listeners:ce}),we.data=lt))}Ih(Ae,i)})}function Pa(n,i,a){return{instance:n,listener:i,currentTarget:a}}function Uo(n,i){for(var a=i+"Capture",c=[];n!==null;){var f=n,m=f.stateNode;f.tag===5&&m!==null&&(f=m,m=Se(n,a),m!=null&&c.unshift(Pa(n,m,f)),m=Se(n,i),m!=null&&c.push(Pa(n,m,f))),n=n.return}return c}function _s(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Fh(n,i,a,c,f){for(var m=i._reactName,b=[];a!==null&&a!==c;){var k=a,W=k.alternate,ce=k.stateNode;if(W!==null&&W===c)break;k.tag===5&&ce!==null&&(k=ce,f?(W=Se(a,m),W!=null&&b.unshift(Pa(a,W,k))):f||(W=Se(a,m),W!=null&&b.push(Pa(a,W,k)))),a=a.return}b.length!==0&&n.push({event:i,listeners:b})}var Z_=/\r\n?/g,J_=/\u0000|\uFFFD/g;function kh(n){return(typeof n=="string"?n:""+n).replace(Z_,`
`).replace(J_,"")}function Fo(n,i,a){if(i=kh(i),kh(n)!==i&&a)throw Error(t(425))}function ko(){}var Zc=null,Jc=null;function Qc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var eu=typeof setTimeout=="function"?setTimeout:void 0,Q_=typeof clearTimeout=="function"?clearTimeout:void 0,Oh=typeof Promise=="function"?Promise:void 0,ev=typeof queueMicrotask=="function"?queueMicrotask:typeof Oh<"u"?function(n){return Oh.resolve(null).then(n).catch(tv)}:eu;function tv(n){setTimeout(function(){throw n})}function tu(n,i){var a=i,c=0;do{var f=a.nextSibling;if(n.removeChild(a),f&&f.nodeType===8)if(a=f.data,a==="/$"){if(c===0){n.removeChild(f),ya(i);return}c--}else a!=="$"&&a!=="$?"&&a!=="$!"||c++;a=f}while(a);ya(i)}function hr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function Bh(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var vs=Math.random().toString(36).slice(2),Ci="__reactFiber$"+vs,La="__reactProps$"+vs,Hi="__reactContainer$"+vs,nu="__reactEvents$"+vs,nv="__reactListeners$"+vs,iv="__reactHandles$"+vs;function kr(n){var i=n[Ci];if(i)return i;for(var a=n.parentNode;a;){if(i=a[Hi]||a[Ci]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=Bh(n);n!==null;){if(a=n[Ci])return a;n=Bh(n)}return i}n=a,a=n.parentNode}return null}function Da(n){return n=n[Ci]||n[Hi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function xs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Oo(n){return n[La]||null}var iu=[],Ss=-1;function pr(n){return{current:n}}function qt(n){0>Ss||(n.current=iu[Ss],iu[Ss]=null,Ss--)}function Xt(n,i){Ss++,iu[Ss]=n.current,n.current=i}var mr={},Tn=pr(mr),Un=pr(!1),Or=mr;function ys(n,i){var a=n.type.contextTypes;if(!a)return mr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var f={},m;for(m in a)f[m]=i[m];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=f),f}function Fn(n){return n=n.childContextTypes,n!=null}function Bo(){qt(Un),qt(Tn)}function zh(n,i,a){if(Tn.current!==mr)throw Error(t(168));Xt(Tn,i),Xt(Un,a)}function Hh(n,i,a){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return a;c=c.getChildContext();for(var f in c)if(!(f in i))throw Error(t(108,be(n)||"Unknown",f));return Q({},a,c)}function zo(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||mr,Or=Tn.current,Xt(Tn,n),Xt(Un,Un.current),!0}function Gh(n,i,a){var c=n.stateNode;if(!c)throw Error(t(169));a?(n=Hh(n,i,Or),c.__reactInternalMemoizedMergedChildContext=n,qt(Un),qt(Tn),Xt(Tn,n)):qt(Un),Xt(Un,a)}var Gi=null,Ho=!1,ru=!1;function Vh(n){Gi===null?Gi=[n]:Gi.push(n)}function rv(n){Ho=!0,Vh(n)}function gr(){if(!ru&&Gi!==null){ru=!0;var n=0,i=et;try{var a=Gi;for(et=1;n<a.length;n++){var c=a[n];do c=c(!0);while(c!==null)}Gi=null,Ho=!1}catch(f){throw Gi!==null&&(Gi=Gi.slice(n+1)),ma(_a,gr),f}finally{et=i,ru=!1}}return null}var Ms=[],Es=0,Go=null,Vo=0,Zn=[],Jn=0,Br=null,Vi=1,Wi="";function zr(n,i){Ms[Es++]=Vo,Ms[Es++]=Go,Go=n,Vo=i}function Wh(n,i,a){Zn[Jn++]=Vi,Zn[Jn++]=Wi,Zn[Jn++]=Br,Br=n;var c=Vi;n=Wi;var f=32-ee(c)-1;c&=~(1<<f),a+=1;var m=32-ee(i)+f;if(30<m){var b=f-f%5;m=(c&(1<<b)-1).toString(32),c>>=b,f-=b,Vi=1<<32-ee(i)+f|a<<f|c,Wi=m+n}else Vi=1<<m|a<<f|c,Wi=n}function su(n){n.return!==null&&(zr(n,1),Wh(n,1,0))}function au(n){for(;n===Go;)Go=Ms[--Es],Ms[Es]=null,Vo=Ms[--Es],Ms[Es]=null;for(;n===Br;)Br=Zn[--Jn],Zn[Jn]=null,Wi=Zn[--Jn],Zn[Jn]=null,Vi=Zn[--Jn],Zn[Jn]=null}var Xn=null,jn=null,Kt=!1,ui=null;function Xh(n,i){var a=ni(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function jh(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Xn=n,jn=hr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Xn=n,jn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Br!==null?{id:Vi,overflow:Wi}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=ni(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,Xn=n,jn=null,!0):!1;default:return!1}}function ou(n){return(n.mode&1)!==0&&(n.flags&128)===0}function lu(n){if(Kt){var i=jn;if(i){var a=i;if(!jh(n,i)){if(ou(n))throw Error(t(418));i=hr(a.nextSibling);var c=Xn;i&&jh(n,i)?Xh(c,a):(n.flags=n.flags&-4097|2,Kt=!1,Xn=n)}}else{if(ou(n))throw Error(t(418));n.flags=n.flags&-4097|2,Kt=!1,Xn=n}}}function $h(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Xn=n}function Wo(n){if(n!==Xn)return!1;if(!Kt)return $h(n),Kt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Qc(n.type,n.memoizedProps)),i&&(i=jn)){if(ou(n))throw qh(),Error(t(418));for(;i;)Xh(n,i),i=hr(i.nextSibling)}if($h(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){jn=hr(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}jn=null}}else jn=Xn?hr(n.stateNode.nextSibling):null;return!0}function qh(){for(var n=jn;n;)n=hr(n.nextSibling)}function ws(){jn=Xn=null,Kt=!1}function cu(n){ui===null?ui=[n]:ui.push(n)}var sv=D.ReactCurrentBatchConfig;function Ia(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var c=a.stateNode}if(!c)throw Error(t(147,n));var f=c,m=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===m?i.ref:(i=function(b){var k=f.refs;b===null?delete k[m]:k[m]=b},i._stringRef=m,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function Xo(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Yh(n){var i=n._init;return i(n._payload)}function Kh(n){function i(ie,Z){if(n){var oe=ie.deletions;oe===null?(ie.deletions=[Z],ie.flags|=16):oe.push(Z)}}function a(ie,Z){if(!n)return null;for(;Z!==null;)i(ie,Z),Z=Z.sibling;return null}function c(ie,Z){for(ie=new Map;Z!==null;)Z.key!==null?ie.set(Z.key,Z):ie.set(Z.index,Z),Z=Z.sibling;return ie}function f(ie,Z){return ie=wr(ie,Z),ie.index=0,ie.sibling=null,ie}function m(ie,Z,oe){return ie.index=oe,n?(oe=ie.alternate,oe!==null?(oe=oe.index,oe<Z?(ie.flags|=2,Z):oe):(ie.flags|=2,Z)):(ie.flags|=1048576,Z)}function b(ie){return n&&ie.alternate===null&&(ie.flags|=2),ie}function k(ie,Z,oe,Ne){return Z===null||Z.tag!==6?(Z=ed(oe,ie.mode,Ne),Z.return=ie,Z):(Z=f(Z,oe),Z.return=ie,Z)}function W(ie,Z,oe,Ne){var tt=oe.type;return tt===_?we(ie,Z,oe.props.children,Ne,oe.key):Z!==null&&(Z.elementType===tt||typeof tt=="object"&&tt!==null&&tt.$$typeof===de&&Yh(tt)===Z.type)?(Ne=f(Z,oe.props),Ne.ref=Ia(ie,Z,oe),Ne.return=ie,Ne):(Ne=ml(oe.type,oe.key,oe.props,null,ie.mode,Ne),Ne.ref=Ia(ie,Z,oe),Ne.return=ie,Ne)}function ce(ie,Z,oe,Ne){return Z===null||Z.tag!==4||Z.stateNode.containerInfo!==oe.containerInfo||Z.stateNode.implementation!==oe.implementation?(Z=td(oe,ie.mode,Ne),Z.return=ie,Z):(Z=f(Z,oe.children||[]),Z.return=ie,Z)}function we(ie,Z,oe,Ne,tt){return Z===null||Z.tag!==7?(Z=qr(oe,ie.mode,Ne,tt),Z.return=ie,Z):(Z=f(Z,oe),Z.return=ie,Z)}function Ae(ie,Z,oe){if(typeof Z=="string"&&Z!==""||typeof Z=="number")return Z=ed(""+Z,ie.mode,oe),Z.return=ie,Z;if(typeof Z=="object"&&Z!==null){switch(Z.$$typeof){case O:return oe=ml(Z.type,Z.key,Z.props,null,ie.mode,oe),oe.ref=Ia(ie,null,Z),oe.return=ie,oe;case N:return Z=td(Z,ie.mode,oe),Z.return=ie,Z;case de:var Ne=Z._init;return Ae(ie,Ne(Z._payload),oe)}if(Nt(Z)||K(Z))return Z=qr(Z,ie.mode,oe,null),Z.return=ie,Z;Xo(ie,Z)}return null}function Ee(ie,Z,oe,Ne){var tt=Z!==null?Z.key:null;if(typeof oe=="string"&&oe!==""||typeof oe=="number")return tt!==null?null:k(ie,Z,""+oe,Ne);if(typeof oe=="object"&&oe!==null){switch(oe.$$typeof){case O:return oe.key===tt?W(ie,Z,oe,Ne):null;case N:return oe.key===tt?ce(ie,Z,oe,Ne):null;case de:return tt=oe._init,Ee(ie,Z,tt(oe._payload),Ne)}if(Nt(oe)||K(oe))return tt!==null?null:we(ie,Z,oe,Ne,null);Xo(ie,oe)}return null}function Xe(ie,Z,oe,Ne,tt){if(typeof Ne=="string"&&Ne!==""||typeof Ne=="number")return ie=ie.get(oe)||null,k(Z,ie,""+Ne,tt);if(typeof Ne=="object"&&Ne!==null){switch(Ne.$$typeof){case O:return ie=ie.get(Ne.key===null?oe:Ne.key)||null,W(Z,ie,Ne,tt);case N:return ie=ie.get(Ne.key===null?oe:Ne.key)||null,ce(Z,ie,Ne,tt);case de:var ot=Ne._init;return Xe(ie,Z,oe,ot(Ne._payload),tt)}if(Nt(Ne)||K(Ne))return ie=ie.get(oe)||null,we(Z,ie,Ne,tt,null);Xo(Z,Ne)}return null}function Ze(ie,Z,oe,Ne){for(var tt=null,ot=null,lt=Z,ut=Z=0,Sn=null;lt!==null&&ut<oe.length;ut++){lt.index>ut?(Sn=lt,lt=null):Sn=lt.sibling;var Lt=Ee(ie,lt,oe[ut],Ne);if(Lt===null){lt===null&&(lt=Sn);break}n&&lt&&Lt.alternate===null&&i(ie,lt),Z=m(Lt,Z,ut),ot===null?tt=Lt:ot.sibling=Lt,ot=Lt,lt=Sn}if(ut===oe.length)return a(ie,lt),Kt&&zr(ie,ut),tt;if(lt===null){for(;ut<oe.length;ut++)lt=Ae(ie,oe[ut],Ne),lt!==null&&(Z=m(lt,Z,ut),ot===null?tt=lt:ot.sibling=lt,ot=lt);return Kt&&zr(ie,ut),tt}for(lt=c(ie,lt);ut<oe.length;ut++)Sn=Xe(lt,ie,ut,oe[ut],Ne),Sn!==null&&(n&&Sn.alternate!==null&&lt.delete(Sn.key===null?ut:Sn.key),Z=m(Sn,Z,ut),ot===null?tt=Sn:ot.sibling=Sn,ot=Sn);return n&&lt.forEach(function(Tr){return i(ie,Tr)}),Kt&&zr(ie,ut),tt}function Qe(ie,Z,oe,Ne){var tt=K(oe);if(typeof tt!="function")throw Error(t(150));if(oe=tt.call(oe),oe==null)throw Error(t(151));for(var ot=tt=null,lt=Z,ut=Z=0,Sn=null,Lt=oe.next();lt!==null&&!Lt.done;ut++,Lt=oe.next()){lt.index>ut?(Sn=lt,lt=null):Sn=lt.sibling;var Tr=Ee(ie,lt,Lt.value,Ne);if(Tr===null){lt===null&&(lt=Sn);break}n&&lt&&Tr.alternate===null&&i(ie,lt),Z=m(Tr,Z,ut),ot===null?tt=Tr:ot.sibling=Tr,ot=Tr,lt=Sn}if(Lt.done)return a(ie,lt),Kt&&zr(ie,ut),tt;if(lt===null){for(;!Lt.done;ut++,Lt=oe.next())Lt=Ae(ie,Lt.value,Ne),Lt!==null&&(Z=m(Lt,Z,ut),ot===null?tt=Lt:ot.sibling=Lt,ot=Lt);return Kt&&zr(ie,ut),tt}for(lt=c(ie,lt);!Lt.done;ut++,Lt=oe.next())Lt=Xe(lt,ie,ut,Lt.value,Ne),Lt!==null&&(n&&Lt.alternate!==null&&lt.delete(Lt.key===null?ut:Lt.key),Z=m(Lt,Z,ut),ot===null?tt=Lt:ot.sibling=Lt,ot=Lt);return n&&lt.forEach(function(Ov){return i(ie,Ov)}),Kt&&zr(ie,ut),tt}function on(ie,Z,oe,Ne){if(typeof oe=="object"&&oe!==null&&oe.type===_&&oe.key===null&&(oe=oe.props.children),typeof oe=="object"&&oe!==null){switch(oe.$$typeof){case O:e:{for(var tt=oe.key,ot=Z;ot!==null;){if(ot.key===tt){if(tt=oe.type,tt===_){if(ot.tag===7){a(ie,ot.sibling),Z=f(ot,oe.props.children),Z.return=ie,ie=Z;break e}}else if(ot.elementType===tt||typeof tt=="object"&&tt!==null&&tt.$$typeof===de&&Yh(tt)===ot.type){a(ie,ot.sibling),Z=f(ot,oe.props),Z.ref=Ia(ie,ot,oe),Z.return=ie,ie=Z;break e}a(ie,ot);break}else i(ie,ot);ot=ot.sibling}oe.type===_?(Z=qr(oe.props.children,ie.mode,Ne,oe.key),Z.return=ie,ie=Z):(Ne=ml(oe.type,oe.key,oe.props,null,ie.mode,Ne),Ne.ref=Ia(ie,Z,oe),Ne.return=ie,ie=Ne)}return b(ie);case N:e:{for(ot=oe.key;Z!==null;){if(Z.key===ot)if(Z.tag===4&&Z.stateNode.containerInfo===oe.containerInfo&&Z.stateNode.implementation===oe.implementation){a(ie,Z.sibling),Z=f(Z,oe.children||[]),Z.return=ie,ie=Z;break e}else{a(ie,Z);break}else i(ie,Z);Z=Z.sibling}Z=td(oe,ie.mode,Ne),Z.return=ie,ie=Z}return b(ie);case de:return ot=oe._init,on(ie,Z,ot(oe._payload),Ne)}if(Nt(oe))return Ze(ie,Z,oe,Ne);if(K(oe))return Qe(ie,Z,oe,Ne);Xo(ie,oe)}return typeof oe=="string"&&oe!==""||typeof oe=="number"?(oe=""+oe,Z!==null&&Z.tag===6?(a(ie,Z.sibling),Z=f(Z,oe),Z.return=ie,ie=Z):(a(ie,Z),Z=ed(oe,ie.mode,Ne),Z.return=ie,ie=Z),b(ie)):a(ie,Z)}return on}var Ts=Kh(!0),Zh=Kh(!1),jo=pr(null),$o=null,As=null,uu=null;function du(){uu=As=$o=null}function fu(n){var i=jo.current;qt(jo),n._currentValue=i}function hu(n,i,a){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===a)break;n=n.return}}function bs(n,i){$o=n,uu=As=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(kn=!0),n.firstContext=null)}function Qn(n){var i=n._currentValue;if(uu!==n)if(n={context:n,memoizedValue:i,next:null},As===null){if($o===null)throw Error(t(308));As=n,$o.dependencies={lanes:0,firstContext:n}}else As=As.next=n;return i}var Hr=null;function pu(n){Hr===null?Hr=[n]:Hr.push(n)}function Jh(n,i,a,c){var f=i.interleaved;return f===null?(a.next=a,pu(i)):(a.next=f.next,f.next=a),i.interleaved=a,Xi(n,c)}function Xi(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var _r=!1;function mu(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Qh(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function ji(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function vr(n,i,a){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(Pt&2)!==0){var f=c.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),c.pending=i,Xi(n,a)}return f=c.interleaved,f===null?(i.next=i,pu(c)):(i.next=f.next,f.next=i),c.interleaved=i,Xi(n,a)}function qo(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,dn(n,a)}}function ep(n,i){var a=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,a===c)){var f=null,m=null;if(a=a.firstBaseUpdate,a!==null){do{var b={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};m===null?f=m=b:m=m.next=b,a=a.next}while(a!==null);m===null?f=m=i:m=m.next=i}else f=m=i;a={baseState:c.baseState,firstBaseUpdate:f,lastBaseUpdate:m,shared:c.shared,effects:c.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function Yo(n,i,a,c){var f=n.updateQueue;_r=!1;var m=f.firstBaseUpdate,b=f.lastBaseUpdate,k=f.shared.pending;if(k!==null){f.shared.pending=null;var W=k,ce=W.next;W.next=null,b===null?m=ce:b.next=ce,b=W;var we=n.alternate;we!==null&&(we=we.updateQueue,k=we.lastBaseUpdate,k!==b&&(k===null?we.firstBaseUpdate=ce:k.next=ce,we.lastBaseUpdate=W))}if(m!==null){var Ae=f.baseState;b=0,we=ce=W=null,k=m;do{var Ee=k.lane,Xe=k.eventTime;if((c&Ee)===Ee){we!==null&&(we=we.next={eventTime:Xe,lane:0,tag:k.tag,payload:k.payload,callback:k.callback,next:null});e:{var Ze=n,Qe=k;switch(Ee=i,Xe=a,Qe.tag){case 1:if(Ze=Qe.payload,typeof Ze=="function"){Ae=Ze.call(Xe,Ae,Ee);break e}Ae=Ze;break e;case 3:Ze.flags=Ze.flags&-65537|128;case 0:if(Ze=Qe.payload,Ee=typeof Ze=="function"?Ze.call(Xe,Ae,Ee):Ze,Ee==null)break e;Ae=Q({},Ae,Ee);break e;case 2:_r=!0}}k.callback!==null&&k.lane!==0&&(n.flags|=64,Ee=f.effects,Ee===null?f.effects=[k]:Ee.push(k))}else Xe={eventTime:Xe,lane:Ee,tag:k.tag,payload:k.payload,callback:k.callback,next:null},we===null?(ce=we=Xe,W=Ae):we=we.next=Xe,b|=Ee;if(k=k.next,k===null){if(k=f.shared.pending,k===null)break;Ee=k,k=Ee.next,Ee.next=null,f.lastBaseUpdate=Ee,f.shared.pending=null}}while(!0);if(we===null&&(W=Ae),f.baseState=W,f.firstBaseUpdate=ce,f.lastBaseUpdate=we,i=f.shared.interleaved,i!==null){f=i;do b|=f.lane,f=f.next;while(f!==i)}else m===null&&(f.shared.lanes=0);Wr|=b,n.lanes=b,n.memoizedState=Ae}}function tp(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],f=c.callback;if(f!==null){if(c.callback=null,c=a,typeof f!="function")throw Error(t(191,f));f.call(c)}}}var Ua={},Ni=pr(Ua),Fa=pr(Ua),ka=pr(Ua);function Gr(n){if(n===Ua)throw Error(t(174));return n}function gu(n,i){switch(Xt(ka,i),Xt(Fa,n),Xt(Ni,Ua),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Ut(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Ut(i,n)}qt(Ni),Xt(Ni,i)}function Rs(){qt(Ni),qt(Fa),qt(ka)}function np(n){Gr(ka.current);var i=Gr(Ni.current),a=Ut(i,n.type);i!==a&&(Xt(Fa,n),Xt(Ni,a))}function _u(n){Fa.current===n&&(qt(Ni),qt(Fa))}var Zt=pr(0);function Ko(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var vu=[];function xu(){for(var n=0;n<vu.length;n++)vu[n]._workInProgressVersionPrimary=null;vu.length=0}var Zo=D.ReactCurrentDispatcher,Su=D.ReactCurrentBatchConfig,Vr=0,Jt=null,pn=null,vn=null,Jo=!1,Oa=!1,Ba=0,av=0;function An(){throw Error(t(321))}function yu(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!ci(n[a],i[a]))return!1;return!0}function Mu(n,i,a,c,f,m){if(Vr=m,Jt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Zo.current=n===null||n.memoizedState===null?uv:dv,n=a(c,f),Oa){m=0;do{if(Oa=!1,Ba=0,25<=m)throw Error(t(301));m+=1,vn=pn=null,i.updateQueue=null,Zo.current=fv,n=a(c,f)}while(Oa)}if(Zo.current=tl,i=pn!==null&&pn.next!==null,Vr=0,vn=pn=Jt=null,Jo=!1,i)throw Error(t(300));return n}function Eu(){var n=Ba!==0;return Ba=0,n}function Pi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return vn===null?Jt.memoizedState=vn=n:vn=vn.next=n,vn}function ei(){if(pn===null){var n=Jt.alternate;n=n!==null?n.memoizedState:null}else n=pn.next;var i=vn===null?Jt.memoizedState:vn.next;if(i!==null)vn=i,pn=n;else{if(n===null)throw Error(t(310));pn=n,n={memoizedState:pn.memoizedState,baseState:pn.baseState,baseQueue:pn.baseQueue,queue:pn.queue,next:null},vn===null?Jt.memoizedState=vn=n:vn=vn.next=n}return vn}function za(n,i){return typeof i=="function"?i(n):i}function wu(n){var i=ei(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=pn,f=c.baseQueue,m=a.pending;if(m!==null){if(f!==null){var b=f.next;f.next=m.next,m.next=b}c.baseQueue=f=m,a.pending=null}if(f!==null){m=f.next,c=c.baseState;var k=b=null,W=null,ce=m;do{var we=ce.lane;if((Vr&we)===we)W!==null&&(W=W.next={lane:0,action:ce.action,hasEagerState:ce.hasEagerState,eagerState:ce.eagerState,next:null}),c=ce.hasEagerState?ce.eagerState:n(c,ce.action);else{var Ae={lane:we,action:ce.action,hasEagerState:ce.hasEagerState,eagerState:ce.eagerState,next:null};W===null?(k=W=Ae,b=c):W=W.next=Ae,Jt.lanes|=we,Wr|=we}ce=ce.next}while(ce!==null&&ce!==m);W===null?b=c:W.next=k,ci(c,i.memoizedState)||(kn=!0),i.memoizedState=c,i.baseState=b,i.baseQueue=W,a.lastRenderedState=c}if(n=a.interleaved,n!==null){f=n;do m=f.lane,Jt.lanes|=m,Wr|=m,f=f.next;while(f!==n)}else f===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function Tu(n){var i=ei(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=a.dispatch,f=a.pending,m=i.memoizedState;if(f!==null){a.pending=null;var b=f=f.next;do m=n(m,b.action),b=b.next;while(b!==f);ci(m,i.memoizedState)||(kn=!0),i.memoizedState=m,i.baseQueue===null&&(i.baseState=m),a.lastRenderedState=m}return[m,c]}function ip(){}function rp(n,i){var a=Jt,c=ei(),f=i(),m=!ci(c.memoizedState,f);if(m&&(c.memoizedState=f,kn=!0),c=c.queue,Au(op.bind(null,a,c,n),[n]),c.getSnapshot!==i||m||vn!==null&&vn.memoizedState.tag&1){if(a.flags|=2048,Ha(9,ap.bind(null,a,c,f,i),void 0,null),xn===null)throw Error(t(349));(Vr&30)!==0||sp(a,i,f)}return f}function sp(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=Jt.updateQueue,i===null?(i={lastEffect:null,stores:null},Jt.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function ap(n,i,a,c){i.value=a,i.getSnapshot=c,lp(i)&&cp(n)}function op(n,i,a){return a(function(){lp(i)&&cp(n)})}function lp(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!ci(n,a)}catch{return!0}}function cp(n){var i=Xi(n,1);i!==null&&pi(i,n,1,-1)}function up(n){var i=Pi();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:za,lastRenderedState:n},i.queue=n,n=n.dispatch=cv.bind(null,Jt,n),[i.memoizedState,n]}function Ha(n,i,a,c){return n={tag:n,create:i,destroy:a,deps:c,next:null},i=Jt.updateQueue,i===null?(i={lastEffect:null,stores:null},Jt.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(c=a.next,a.next=n,n.next=c,i.lastEffect=n)),n}function dp(){return ei().memoizedState}function Qo(n,i,a,c){var f=Pi();Jt.flags|=n,f.memoizedState=Ha(1|i,a,void 0,c===void 0?null:c)}function el(n,i,a,c){var f=ei();c=c===void 0?null:c;var m=void 0;if(pn!==null){var b=pn.memoizedState;if(m=b.destroy,c!==null&&yu(c,b.deps)){f.memoizedState=Ha(i,a,m,c);return}}Jt.flags|=n,f.memoizedState=Ha(1|i,a,m,c)}function fp(n,i){return Qo(8390656,8,n,i)}function Au(n,i){return el(2048,8,n,i)}function hp(n,i){return el(4,2,n,i)}function pp(n,i){return el(4,4,n,i)}function mp(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function gp(n,i,a){return a=a!=null?a.concat([n]):null,el(4,4,mp.bind(null,i,n),a)}function bu(){}function _p(n,i){var a=ei();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&yu(i,c[1])?c[0]:(a.memoizedState=[n,i],n)}function vp(n,i){var a=ei();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&yu(i,c[1])?c[0]:(n=n(),a.memoizedState=[n,i],n)}function xp(n,i,a){return(Vr&21)===0?(n.baseState&&(n.baseState=!1,kn=!0),n.memoizedState=a):(ci(a,i)||(a=Bt(),Jt.lanes|=a,Wr|=a,n.baseState=!0),i)}function ov(n,i){var a=et;et=a!==0&&4>a?a:4,n(!0);var c=Su.transition;Su.transition={};try{n(!1),i()}finally{et=a,Su.transition=c}}function Sp(){return ei().memoizedState}function lv(n,i,a){var c=Mr(n);if(a={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null},yp(n))Mp(i,a);else if(a=Jh(n,i,a,c),a!==null){var f=Dn();pi(a,n,c,f),Ep(a,i,c)}}function cv(n,i,a){var c=Mr(n),f={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null};if(yp(n))Mp(i,f);else{var m=n.alternate;if(n.lanes===0&&(m===null||m.lanes===0)&&(m=i.lastRenderedReducer,m!==null))try{var b=i.lastRenderedState,k=m(b,a);if(f.hasEagerState=!0,f.eagerState=k,ci(k,b)){var W=i.interleaved;W===null?(f.next=f,pu(i)):(f.next=W.next,W.next=f),i.interleaved=f;return}}catch{}finally{}a=Jh(n,i,f,c),a!==null&&(f=Dn(),pi(a,n,c,f),Ep(a,i,c))}}function yp(n){var i=n.alternate;return n===Jt||i!==null&&i===Jt}function Mp(n,i){Oa=Jo=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function Ep(n,i,a){if((a&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,dn(n,a)}}var tl={readContext:Qn,useCallback:An,useContext:An,useEffect:An,useImperativeHandle:An,useInsertionEffect:An,useLayoutEffect:An,useMemo:An,useReducer:An,useRef:An,useState:An,useDebugValue:An,useDeferredValue:An,useTransition:An,useMutableSource:An,useSyncExternalStore:An,useId:An,unstable_isNewReconciler:!1},uv={readContext:Qn,useCallback:function(n,i){return Pi().memoizedState=[n,i===void 0?null:i],n},useContext:Qn,useEffect:fp,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,Qo(4194308,4,mp.bind(null,i,n),a)},useLayoutEffect:function(n,i){return Qo(4194308,4,n,i)},useInsertionEffect:function(n,i){return Qo(4,2,n,i)},useMemo:function(n,i){var a=Pi();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var c=Pi();return i=a!==void 0?a(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=lv.bind(null,Jt,n),[c.memoizedState,n]},useRef:function(n){var i=Pi();return n={current:n},i.memoizedState=n},useState:up,useDebugValue:bu,useDeferredValue:function(n){return Pi().memoizedState=n},useTransition:function(){var n=up(!1),i=n[0];return n=ov.bind(null,n[1]),Pi().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var c=Jt,f=Pi();if(Kt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),xn===null)throw Error(t(349));(Vr&30)!==0||sp(c,i,a)}f.memoizedState=a;var m={value:a,getSnapshot:i};return f.queue=m,fp(op.bind(null,c,m,n),[n]),c.flags|=2048,Ha(9,ap.bind(null,c,m,a,i),void 0,null),a},useId:function(){var n=Pi(),i=xn.identifierPrefix;if(Kt){var a=Wi,c=Vi;a=(c&~(1<<32-ee(c)-1)).toString(32)+a,i=":"+i+"R"+a,a=Ba++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=av++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},dv={readContext:Qn,useCallback:_p,useContext:Qn,useEffect:Au,useImperativeHandle:gp,useInsertionEffect:hp,useLayoutEffect:pp,useMemo:vp,useReducer:wu,useRef:dp,useState:function(){return wu(za)},useDebugValue:bu,useDeferredValue:function(n){var i=ei();return xp(i,pn.memoizedState,n)},useTransition:function(){var n=wu(za)[0],i=ei().memoizedState;return[n,i]},useMutableSource:ip,useSyncExternalStore:rp,useId:Sp,unstable_isNewReconciler:!1},fv={readContext:Qn,useCallback:_p,useContext:Qn,useEffect:Au,useImperativeHandle:gp,useInsertionEffect:hp,useLayoutEffect:pp,useMemo:vp,useReducer:Tu,useRef:dp,useState:function(){return Tu(za)},useDebugValue:bu,useDeferredValue:function(n){var i=ei();return pn===null?i.memoizedState=n:xp(i,pn.memoizedState,n)},useTransition:function(){var n=Tu(za)[0],i=ei().memoizedState;return[n,i]},useMutableSource:ip,useSyncExternalStore:rp,useId:Sp,unstable_isNewReconciler:!1};function di(n,i){if(n&&n.defaultProps){i=Q({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function Ru(n,i,a,c){i=n.memoizedState,a=a(c,i),a=a==null?i:Q({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var nl={isMounted:function(n){return(n=n._reactInternals)?Ti(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var c=Dn(),f=Mr(n),m=ji(c,f);m.payload=i,a!=null&&(m.callback=a),i=vr(n,m,f),i!==null&&(pi(i,n,f,c),qo(i,n,f))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var c=Dn(),f=Mr(n),m=ji(c,f);m.tag=1,m.payload=i,a!=null&&(m.callback=a),i=vr(n,m,f),i!==null&&(pi(i,n,f,c),qo(i,n,f))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=Dn(),c=Mr(n),f=ji(a,c);f.tag=2,i!=null&&(f.callback=i),i=vr(n,f,c),i!==null&&(pi(i,n,c,a),qo(i,n,c))}};function wp(n,i,a,c,f,m,b){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,m,b):i.prototype&&i.prototype.isPureReactComponent?!ba(a,c)||!ba(f,m):!0}function Tp(n,i,a){var c=!1,f=mr,m=i.contextType;return typeof m=="object"&&m!==null?m=Qn(m):(f=Fn(i)?Or:Tn.current,c=i.contextTypes,m=(c=c!=null)?ys(n,f):mr),i=new i(a,m),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=nl,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=f,n.__reactInternalMemoizedMaskedChildContext=m),i}function Ap(n,i,a,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,c),i.state!==n&&nl.enqueueReplaceState(i,i.state,null)}function Cu(n,i,a,c){var f=n.stateNode;f.props=a,f.state=n.memoizedState,f.refs={},mu(n);var m=i.contextType;typeof m=="object"&&m!==null?f.context=Qn(m):(m=Fn(i)?Or:Tn.current,f.context=ys(n,m)),f.state=n.memoizedState,m=i.getDerivedStateFromProps,typeof m=="function"&&(Ru(n,i,m,a),f.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(i=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),i!==f.state&&nl.enqueueReplaceState(f,f.state,null),Yo(n,a,f,c),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308)}function Cs(n,i){try{var a="",c=i;do a+=ue(c),c=c.return;while(c);var f=a}catch(m){f=`
Error generating stack: `+m.message+`
`+m.stack}return{value:n,source:i,stack:f,digest:null}}function Nu(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function Pu(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var hv=typeof WeakMap=="function"?WeakMap:Map;function bp(n,i,a){a=ji(-1,a),a.tag=3,a.payload={element:null};var c=i.value;return a.callback=function(){cl||(cl=!0,ju=c),Pu(n,i)},a}function Rp(n,i,a){a=ji(-1,a),a.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var f=i.value;a.payload=function(){return c(f)},a.callback=function(){Pu(n,i)}}var m=n.stateNode;return m!==null&&typeof m.componentDidCatch=="function"&&(a.callback=function(){Pu(n,i),typeof c!="function"&&(Sr===null?Sr=new Set([this]):Sr.add(this));var b=i.stack;this.componentDidCatch(i.value,{componentStack:b!==null?b:""})}),a}function Cp(n,i,a){var c=n.pingCache;if(c===null){c=n.pingCache=new hv;var f=new Set;c.set(i,f)}else f=c.get(i),f===void 0&&(f=new Set,c.set(i,f));f.has(a)||(f.add(a),n=bv.bind(null,n,i,a),i.then(n,n))}function Np(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function Pp(n,i,a,c,f){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=ji(-1,1),i.tag=2,vr(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=f,n)}var pv=D.ReactCurrentOwner,kn=!1;function Ln(n,i,a,c){i.child=n===null?Zh(i,null,a,c):Ts(i,n.child,a,c)}function Lp(n,i,a,c,f){a=a.render;var m=i.ref;return bs(i,f),c=Mu(n,i,a,c,m,f),a=Eu(),n!==null&&!kn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,$i(n,i,f)):(Kt&&a&&su(i),i.flags|=1,Ln(n,i,c,f),i.child)}function Dp(n,i,a,c,f){if(n===null){var m=a.type;return typeof m=="function"&&!Qu(m)&&m.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=m,Ip(n,i,m,c,f)):(n=ml(a.type,null,c,i,i.mode,f),n.ref=i.ref,n.return=i,i.child=n)}if(m=n.child,(n.lanes&f)===0){var b=m.memoizedProps;if(a=a.compare,a=a!==null?a:ba,a(b,c)&&n.ref===i.ref)return $i(n,i,f)}return i.flags|=1,n=wr(m,c),n.ref=i.ref,n.return=i,i.child=n}function Ip(n,i,a,c,f){if(n!==null){var m=n.memoizedProps;if(ba(m,c)&&n.ref===i.ref)if(kn=!1,i.pendingProps=c=m,(n.lanes&f)!==0)(n.flags&131072)!==0&&(kn=!0);else return i.lanes=n.lanes,$i(n,i,f)}return Lu(n,i,a,c,f)}function Up(n,i,a){var c=i.pendingProps,f=c.children,m=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Xt(Ps,$n),$n|=a;else{if((a&1073741824)===0)return n=m!==null?m.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Xt(Ps,$n),$n|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=m!==null?m.baseLanes:a,Xt(Ps,$n),$n|=c}else m!==null?(c=m.baseLanes|a,i.memoizedState=null):c=a,Xt(Ps,$n),$n|=c;return Ln(n,i,f,a),i.child}function Fp(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function Lu(n,i,a,c,f){var m=Fn(a)?Or:Tn.current;return m=ys(i,m),bs(i,f),a=Mu(n,i,a,c,m,f),c=Eu(),n!==null&&!kn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,$i(n,i,f)):(Kt&&c&&su(i),i.flags|=1,Ln(n,i,a,f),i.child)}function kp(n,i,a,c,f){if(Fn(a)){var m=!0;zo(i)}else m=!1;if(bs(i,f),i.stateNode===null)rl(n,i),Tp(i,a,c),Cu(i,a,c,f),c=!0;else if(n===null){var b=i.stateNode,k=i.memoizedProps;b.props=k;var W=b.context,ce=a.contextType;typeof ce=="object"&&ce!==null?ce=Qn(ce):(ce=Fn(a)?Or:Tn.current,ce=ys(i,ce));var we=a.getDerivedStateFromProps,Ae=typeof we=="function"||typeof b.getSnapshotBeforeUpdate=="function";Ae||typeof b.UNSAFE_componentWillReceiveProps!="function"&&typeof b.componentWillReceiveProps!="function"||(k!==c||W!==ce)&&Ap(i,b,c,ce),_r=!1;var Ee=i.memoizedState;b.state=Ee,Yo(i,c,b,f),W=i.memoizedState,k!==c||Ee!==W||Un.current||_r?(typeof we=="function"&&(Ru(i,a,we,c),W=i.memoizedState),(k=_r||wp(i,a,k,c,Ee,W,ce))?(Ae||typeof b.UNSAFE_componentWillMount!="function"&&typeof b.componentWillMount!="function"||(typeof b.componentWillMount=="function"&&b.componentWillMount(),typeof b.UNSAFE_componentWillMount=="function"&&b.UNSAFE_componentWillMount()),typeof b.componentDidMount=="function"&&(i.flags|=4194308)):(typeof b.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=W),b.props=c,b.state=W,b.context=ce,c=k):(typeof b.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{b=i.stateNode,Qh(n,i),k=i.memoizedProps,ce=i.type===i.elementType?k:di(i.type,k),b.props=ce,Ae=i.pendingProps,Ee=b.context,W=a.contextType,typeof W=="object"&&W!==null?W=Qn(W):(W=Fn(a)?Or:Tn.current,W=ys(i,W));var Xe=a.getDerivedStateFromProps;(we=typeof Xe=="function"||typeof b.getSnapshotBeforeUpdate=="function")||typeof b.UNSAFE_componentWillReceiveProps!="function"&&typeof b.componentWillReceiveProps!="function"||(k!==Ae||Ee!==W)&&Ap(i,b,c,W),_r=!1,Ee=i.memoizedState,b.state=Ee,Yo(i,c,b,f);var Ze=i.memoizedState;k!==Ae||Ee!==Ze||Un.current||_r?(typeof Xe=="function"&&(Ru(i,a,Xe,c),Ze=i.memoizedState),(ce=_r||wp(i,a,ce,c,Ee,Ze,W)||!1)?(we||typeof b.UNSAFE_componentWillUpdate!="function"&&typeof b.componentWillUpdate!="function"||(typeof b.componentWillUpdate=="function"&&b.componentWillUpdate(c,Ze,W),typeof b.UNSAFE_componentWillUpdate=="function"&&b.UNSAFE_componentWillUpdate(c,Ze,W)),typeof b.componentDidUpdate=="function"&&(i.flags|=4),typeof b.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof b.componentDidUpdate!="function"||k===n.memoizedProps&&Ee===n.memoizedState||(i.flags|=4),typeof b.getSnapshotBeforeUpdate!="function"||k===n.memoizedProps&&Ee===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=Ze),b.props=c,b.state=Ze,b.context=W,c=ce):(typeof b.componentDidUpdate!="function"||k===n.memoizedProps&&Ee===n.memoizedState||(i.flags|=4),typeof b.getSnapshotBeforeUpdate!="function"||k===n.memoizedProps&&Ee===n.memoizedState||(i.flags|=1024),c=!1)}return Du(n,i,a,c,m,f)}function Du(n,i,a,c,f,m){Fp(n,i);var b=(i.flags&128)!==0;if(!c&&!b)return f&&Gh(i,a,!1),$i(n,i,m);c=i.stateNode,pv.current=i;var k=b&&typeof a.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&b?(i.child=Ts(i,n.child,null,m),i.child=Ts(i,null,k,m)):Ln(n,i,k,m),i.memoizedState=c.state,f&&Gh(i,a,!0),i.child}function Op(n){var i=n.stateNode;i.pendingContext?zh(n,i.pendingContext,i.pendingContext!==i.context):i.context&&zh(n,i.context,!1),gu(n,i.containerInfo)}function Bp(n,i,a,c,f){return ws(),cu(f),i.flags|=256,Ln(n,i,a,c),i.child}var Iu={dehydrated:null,treeContext:null,retryLane:0};function Uu(n){return{baseLanes:n,cachePool:null,transitions:null}}function zp(n,i,a){var c=i.pendingProps,f=Zt.current,m=!1,b=(i.flags&128)!==0,k;if((k=b)||(k=n!==null&&n.memoizedState===null?!1:(f&2)!==0),k?(m=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(f|=1),Xt(Zt,f&1),n===null)return lu(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(b=c.children,n=c.fallback,m?(c=i.mode,m=i.child,b={mode:"hidden",children:b},(c&1)===0&&m!==null?(m.childLanes=0,m.pendingProps=b):m=gl(b,c,0,null),n=qr(n,c,a,null),m.return=i,n.return=i,m.sibling=n,i.child=m,i.child.memoizedState=Uu(a),i.memoizedState=Iu,n):Fu(i,b));if(f=n.memoizedState,f!==null&&(k=f.dehydrated,k!==null))return mv(n,i,b,c,k,f,a);if(m){m=c.fallback,b=i.mode,f=n.child,k=f.sibling;var W={mode:"hidden",children:c.children};return(b&1)===0&&i.child!==f?(c=i.child,c.childLanes=0,c.pendingProps=W,i.deletions=null):(c=wr(f,W),c.subtreeFlags=f.subtreeFlags&14680064),k!==null?m=wr(k,m):(m=qr(m,b,a,null),m.flags|=2),m.return=i,c.return=i,c.sibling=m,i.child=c,c=m,m=i.child,b=n.child.memoizedState,b=b===null?Uu(a):{baseLanes:b.baseLanes|a,cachePool:null,transitions:b.transitions},m.memoizedState=b,m.childLanes=n.childLanes&~a,i.memoizedState=Iu,c}return m=n.child,n=m.sibling,c=wr(m,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=a),c.return=i,c.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=c,i.memoizedState=null,c}function Fu(n,i){return i=gl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function il(n,i,a,c){return c!==null&&cu(c),Ts(i,n.child,null,a),n=Fu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function mv(n,i,a,c,f,m,b){if(a)return i.flags&256?(i.flags&=-257,c=Nu(Error(t(422))),il(n,i,b,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(m=c.fallback,f=i.mode,c=gl({mode:"visible",children:c.children},f,0,null),m=qr(m,f,b,null),m.flags|=2,c.return=i,m.return=i,c.sibling=m,i.child=c,(i.mode&1)!==0&&Ts(i,n.child,null,b),i.child.memoizedState=Uu(b),i.memoizedState=Iu,m);if((i.mode&1)===0)return il(n,i,b,null);if(f.data==="$!"){if(c=f.nextSibling&&f.nextSibling.dataset,c)var k=c.dgst;return c=k,m=Error(t(419)),c=Nu(m,c,void 0),il(n,i,b,c)}if(k=(b&n.childLanes)!==0,kn||k){if(c=xn,c!==null){switch(b&-b){case 4:f=2;break;case 16:f=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:f=32;break;case 536870912:f=268435456;break;default:f=0}f=(f&(c.suspendedLanes|b))!==0?0:f,f!==0&&f!==m.retryLane&&(m.retryLane=f,Xi(n,f),pi(c,n,f,-1))}return Ju(),c=Nu(Error(t(421))),il(n,i,b,c)}return f.data==="$?"?(i.flags|=128,i.child=n.child,i=Rv.bind(null,n),f._reactRetry=i,null):(n=m.treeContext,jn=hr(f.nextSibling),Xn=i,Kt=!0,ui=null,n!==null&&(Zn[Jn++]=Vi,Zn[Jn++]=Wi,Zn[Jn++]=Br,Vi=n.id,Wi=n.overflow,Br=i),i=Fu(i,c.children),i.flags|=4096,i)}function Hp(n,i,a){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),hu(n.return,i,a)}function ku(n,i,a,c,f){var m=n.memoizedState;m===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:a,tailMode:f}:(m.isBackwards=i,m.rendering=null,m.renderingStartTime=0,m.last=c,m.tail=a,m.tailMode=f)}function Gp(n,i,a){var c=i.pendingProps,f=c.revealOrder,m=c.tail;if(Ln(n,i,c.children,a),c=Zt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Hp(n,a,i);else if(n.tag===19)Hp(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(Xt(Zt,c),(i.mode&1)===0)i.memoizedState=null;else switch(f){case"forwards":for(a=i.child,f=null;a!==null;)n=a.alternate,n!==null&&Ko(n)===null&&(f=a),a=a.sibling;a=f,a===null?(f=i.child,i.child=null):(f=a.sibling,a.sibling=null),ku(i,!1,f,a,m);break;case"backwards":for(a=null,f=i.child,i.child=null;f!==null;){if(n=f.alternate,n!==null&&Ko(n)===null){i.child=f;break}n=f.sibling,f.sibling=a,a=f,f=n}ku(i,!0,a,null,m);break;case"together":ku(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function rl(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function $i(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),Wr|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=wr(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=wr(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function gv(n,i,a){switch(i.tag){case 3:Op(i),ws();break;case 5:np(i);break;case 1:Fn(i.type)&&zo(i);break;case 4:gu(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,f=i.memoizedProps.value;Xt(jo,c._currentValue),c._currentValue=f;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(Xt(Zt,Zt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?zp(n,i,a):(Xt(Zt,Zt.current&1),n=$i(n,i,a),n!==null?n.sibling:null);Xt(Zt,Zt.current&1);break;case 19:if(c=(a&i.childLanes)!==0,(n.flags&128)!==0){if(c)return Gp(n,i,a);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),Xt(Zt,Zt.current),c)break;return null;case 22:case 23:return i.lanes=0,Up(n,i,a)}return $i(n,i,a)}var Vp,Ou,Wp,Xp;Vp=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},Ou=function(){},Wp=function(n,i,a,c){var f=n.memoizedProps;if(f!==c){n=i.stateNode,Gr(Ni.current);var m=null;switch(a){case"input":f=st(n,f),c=st(n,c),m=[];break;case"select":f=Q({},f,{value:void 0}),c=Q({},c,{value:void 0}),m=[];break;case"textarea":f=en(n,f),c=en(n,c),m=[];break;default:typeof f.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=ko)}ge(a,c);var b;a=null;for(ce in f)if(!c.hasOwnProperty(ce)&&f.hasOwnProperty(ce)&&f[ce]!=null)if(ce==="style"){var k=f[ce];for(b in k)k.hasOwnProperty(b)&&(a||(a={}),a[b]="")}else ce!=="dangerouslySetInnerHTML"&&ce!=="children"&&ce!=="suppressContentEditableWarning"&&ce!=="suppressHydrationWarning"&&ce!=="autoFocus"&&(o.hasOwnProperty(ce)?m||(m=[]):(m=m||[]).push(ce,null));for(ce in c){var W=c[ce];if(k=f?.[ce],c.hasOwnProperty(ce)&&W!==k&&(W!=null||k!=null))if(ce==="style")if(k){for(b in k)!k.hasOwnProperty(b)||W&&W.hasOwnProperty(b)||(a||(a={}),a[b]="");for(b in W)W.hasOwnProperty(b)&&k[b]!==W[b]&&(a||(a={}),a[b]=W[b])}else a||(m||(m=[]),m.push(ce,a)),a=W;else ce==="dangerouslySetInnerHTML"?(W=W?W.__html:void 0,k=k?k.__html:void 0,W!=null&&k!==W&&(m=m||[]).push(ce,W)):ce==="children"?typeof W!="string"&&typeof W!="number"||(m=m||[]).push(ce,""+W):ce!=="suppressContentEditableWarning"&&ce!=="suppressHydrationWarning"&&(o.hasOwnProperty(ce)?(W!=null&&ce==="onScroll"&&$t("scroll",n),m||k===W||(m=[])):(m=m||[]).push(ce,W))}a&&(m=m||[]).push("style",a);var ce=m;(i.updateQueue=ce)&&(i.flags|=4)}},Xp=function(n,i,a,c){a!==c&&(i.flags|=4)};function Ga(n,i){if(!Kt)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var c=null;a!==null;)a.alternate!==null&&(c=a),a=a.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function bn(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,c=0;if(i)for(var f=n.child;f!==null;)a|=f.lanes|f.childLanes,c|=f.subtreeFlags&14680064,c|=f.flags&14680064,f.return=n,f=f.sibling;else for(f=n.child;f!==null;)a|=f.lanes|f.childLanes,c|=f.subtreeFlags,c|=f.flags,f.return=n,f=f.sibling;return n.subtreeFlags|=c,n.childLanes=a,i}function _v(n,i,a){var c=i.pendingProps;switch(au(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return bn(i),null;case 1:return Fn(i.type)&&Bo(),bn(i),null;case 3:return c=i.stateNode,Rs(),qt(Un),qt(Tn),xu(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(Wo(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,ui!==null&&(Yu(ui),ui=null))),Ou(n,i),bn(i),null;case 5:_u(i);var f=Gr(ka.current);if(a=i.type,n!==null&&i.stateNode!=null)Wp(n,i,a,c,f),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return bn(i),null}if(n=Gr(Ni.current),Wo(i)){c=i.stateNode,a=i.type;var m=i.memoizedProps;switch(c[Ci]=i,c[La]=m,n=(i.mode&1)!==0,a){case"dialog":$t("cancel",c),$t("close",c);break;case"iframe":case"object":case"embed":$t("load",c);break;case"video":case"audio":for(f=0;f<Ca.length;f++)$t(Ca[f],c);break;case"source":$t("error",c);break;case"img":case"image":case"link":$t("error",c),$t("load",c);break;case"details":$t("toggle",c);break;case"input":yt(c,m),$t("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!m.multiple},$t("invalid",c);break;case"textarea":bt(c,m),$t("invalid",c)}ge(a,m),f=null;for(var b in m)if(m.hasOwnProperty(b)){var k=m[b];b==="children"?typeof k=="string"?c.textContent!==k&&(m.suppressHydrationWarning!==!0&&Fo(c.textContent,k,n),f=["children",k]):typeof k=="number"&&c.textContent!==""+k&&(m.suppressHydrationWarning!==!0&&Fo(c.textContent,k,n),f=["children",""+k]):o.hasOwnProperty(b)&&k!=null&&b==="onScroll"&&$t("scroll",c)}switch(a){case"input":He(c),Et(c,m,!0);break;case"textarea":He(c),un(c);break;case"select":case"option":break;default:typeof m.onClick=="function"&&(c.onclick=ko)}c=f,i.updateQueue=c,c!==null&&(i.flags|=4)}else{b=f.nodeType===9?f:f.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Ot(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=b.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=b.createElement(a,{is:c.is}):(n=b.createElement(a),a==="select"&&(b=n,c.multiple?b.multiple=!0:c.size&&(b.size=c.size))):n=b.createElementNS(n,a),n[Ci]=i,n[La]=c,Vp(n,i,!1,!1),i.stateNode=n;e:{switch(b=Le(a,c),a){case"dialog":$t("cancel",n),$t("close",n),f=c;break;case"iframe":case"object":case"embed":$t("load",n),f=c;break;case"video":case"audio":for(f=0;f<Ca.length;f++)$t(Ca[f],n);f=c;break;case"source":$t("error",n),f=c;break;case"img":case"image":case"link":$t("error",n),$t("load",n),f=c;break;case"details":$t("toggle",n),f=c;break;case"input":yt(n,c),f=st(n,c),$t("invalid",n);break;case"option":f=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},f=Q({},c,{value:void 0}),$t("invalid",n);break;case"textarea":bt(n,c),f=en(n,c),$t("invalid",n);break;default:f=c}ge(a,f),k=f;for(m in k)if(k.hasOwnProperty(m)){var W=k[m];m==="style"?J(n,W):m==="dangerouslySetInnerHTML"?(W=W?W.__html:void 0,W!=null&&Te(n,W)):m==="children"?typeof W=="string"?(a!=="textarea"||W!=="")&&xe(n,W):typeof W=="number"&&xe(n,""+W):m!=="suppressContentEditableWarning"&&m!=="suppressHydrationWarning"&&m!=="autoFocus"&&(o.hasOwnProperty(m)?W!=null&&m==="onScroll"&&$t("scroll",n):W!=null&&U(n,m,W,b))}switch(a){case"input":He(n),Et(n,c,!1);break;case"textarea":He(n),un(n);break;case"option":c.value!=null&&n.setAttribute("value",""+ve(c.value));break;case"select":n.multiple=!!c.multiple,m=c.value,m!=null?Ht(n,!!c.multiple,m,!1):c.defaultValue!=null&&Ht(n,!!c.multiple,c.defaultValue,!0);break;default:typeof f.onClick=="function"&&(n.onclick=ko)}switch(a){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return bn(i),null;case 6:if(n&&i.stateNode!=null)Xp(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(a=Gr(ka.current),Gr(Ni.current),Wo(i)){if(c=i.stateNode,a=i.memoizedProps,c[Ci]=i,(m=c.nodeValue!==a)&&(n=Xn,n!==null))switch(n.tag){case 3:Fo(c.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Fo(c.nodeValue,a,(n.mode&1)!==0)}m&&(i.flags|=4)}else c=(a.nodeType===9?a:a.ownerDocument).createTextNode(c),c[Ci]=i,i.stateNode=c}return bn(i),null;case 13:if(qt(Zt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Kt&&jn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)qh(),ws(),i.flags|=98560,m=!1;else if(m=Wo(i),c!==null&&c.dehydrated!==null){if(n===null){if(!m)throw Error(t(318));if(m=i.memoizedState,m=m!==null?m.dehydrated:null,!m)throw Error(t(317));m[Ci]=i}else ws(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;bn(i),m=!1}else ui!==null&&(Yu(ui),ui=null),m=!0;if(!m)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Zt.current&1)!==0?mn===0&&(mn=3):Ju())),i.updateQueue!==null&&(i.flags|=4),bn(i),null);case 4:return Rs(),Ou(n,i),n===null&&Na(i.stateNode.containerInfo),bn(i),null;case 10:return fu(i.type._context),bn(i),null;case 17:return Fn(i.type)&&Bo(),bn(i),null;case 19:if(qt(Zt),m=i.memoizedState,m===null)return bn(i),null;if(c=(i.flags&128)!==0,b=m.rendering,b===null)if(c)Ga(m,!1);else{if(mn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(b=Ko(n),b!==null){for(i.flags|=128,Ga(m,!1),c=b.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=a,a=i.child;a!==null;)m=a,n=c,m.flags&=14680066,b=m.alternate,b===null?(m.childLanes=0,m.lanes=n,m.child=null,m.subtreeFlags=0,m.memoizedProps=null,m.memoizedState=null,m.updateQueue=null,m.dependencies=null,m.stateNode=null):(m.childLanes=b.childLanes,m.lanes=b.lanes,m.child=b.child,m.subtreeFlags=0,m.deletions=null,m.memoizedProps=b.memoizedProps,m.memoizedState=b.memoizedState,m.updateQueue=b.updateQueue,m.type=b.type,n=b.dependencies,m.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return Xt(Zt,Zt.current&1|2),i.child}n=n.sibling}m.tail!==null&&Yt()>Ls&&(i.flags|=128,c=!0,Ga(m,!1),i.lanes=4194304)}else{if(!c)if(n=Ko(b),n!==null){if(i.flags|=128,c=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),Ga(m,!0),m.tail===null&&m.tailMode==="hidden"&&!b.alternate&&!Kt)return bn(i),null}else 2*Yt()-m.renderingStartTime>Ls&&a!==1073741824&&(i.flags|=128,c=!0,Ga(m,!1),i.lanes=4194304);m.isBackwards?(b.sibling=i.child,i.child=b):(a=m.last,a!==null?a.sibling=b:i.child=b,m.last=b)}return m.tail!==null?(i=m.tail,m.rendering=i,m.tail=i.sibling,m.renderingStartTime=Yt(),i.sibling=null,a=Zt.current,Xt(Zt,c?a&1|2:a&1),i):(bn(i),null);case 22:case 23:return Zu(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?($n&1073741824)!==0&&(bn(i),i.subtreeFlags&6&&(i.flags|=8192)):bn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function vv(n,i){switch(au(i),i.tag){case 1:return Fn(i.type)&&Bo(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Rs(),qt(Un),qt(Tn),xu(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return _u(i),null;case 13:if(qt(Zt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));ws()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return qt(Zt),null;case 4:return Rs(),null;case 10:return fu(i.type._context),null;case 22:case 23:return Zu(),null;case 24:return null;default:return null}}var sl=!1,Rn=!1,xv=typeof WeakSet=="function"?WeakSet:Set,$e=null;function Ns(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(c){rn(n,i,c)}else a.current=null}function Bu(n,i,a){try{a()}catch(c){rn(n,i,c)}}var jp=!1;function Sv(n,i){if(Zc=To,n=wh(),Vc(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var c=a.getSelection&&a.getSelection();if(c&&c.rangeCount!==0){a=c.anchorNode;var f=c.anchorOffset,m=c.focusNode;c=c.focusOffset;try{a.nodeType,m.nodeType}catch{a=null;break e}var b=0,k=-1,W=-1,ce=0,we=0,Ae=n,Ee=null;t:for(;;){for(var Xe;Ae!==a||f!==0&&Ae.nodeType!==3||(k=b+f),Ae!==m||c!==0&&Ae.nodeType!==3||(W=b+c),Ae.nodeType===3&&(b+=Ae.nodeValue.length),(Xe=Ae.firstChild)!==null;)Ee=Ae,Ae=Xe;for(;;){if(Ae===n)break t;if(Ee===a&&++ce===f&&(k=b),Ee===m&&++we===c&&(W=b),(Xe=Ae.nextSibling)!==null)break;Ae=Ee,Ee=Ae.parentNode}Ae=Xe}a=k===-1||W===-1?null:{start:k,end:W}}else a=null}a=a||{start:0,end:0}}else a=null;for(Jc={focusedElem:n,selectionRange:a},To=!1,$e=i;$e!==null;)if(i=$e,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,$e=n;else for(;$e!==null;){i=$e;try{var Ze=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(Ze!==null){var Qe=Ze.memoizedProps,on=Ze.memoizedState,ie=i.stateNode,Z=ie.getSnapshotBeforeUpdate(i.elementType===i.type?Qe:di(i.type,Qe),on);ie.__reactInternalSnapshotBeforeUpdate=Z}break;case 3:var oe=i.stateNode.containerInfo;oe.nodeType===1?oe.textContent="":oe.nodeType===9&&oe.documentElement&&oe.removeChild(oe.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Ne){rn(i,i.return,Ne)}if(n=i.sibling,n!==null){n.return=i.return,$e=n;break}$e=i.return}return Ze=jp,jp=!1,Ze}function Va(n,i,a){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var f=c=c.next;do{if((f.tag&n)===n){var m=f.destroy;f.destroy=void 0,m!==void 0&&Bu(i,a,m)}f=f.next}while(f!==c)}}function al(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var c=a.create;a.destroy=c()}a=a.next}while(a!==i)}}function zu(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function $p(n){var i=n.alternate;i!==null&&(n.alternate=null,$p(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Ci],delete i[La],delete i[nu],delete i[nv],delete i[iv])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function qp(n){return n.tag===5||n.tag===3||n.tag===4}function Yp(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||qp(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Hu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=ko));else if(c!==4&&(n=n.child,n!==null))for(Hu(n,i,a),n=n.sibling;n!==null;)Hu(n,i,a),n=n.sibling}function Gu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(Gu(n,i,a),n=n.sibling;n!==null;)Gu(n,i,a),n=n.sibling}var yn=null,fi=!1;function xr(n,i,a){for(a=a.child;a!==null;)Kp(n,i,a),a=a.sibling}function Kp(n,i,a){if(ae&&typeof ae.onCommitFiberUnmount=="function")try{ae.onCommitFiberUnmount(V,a)}catch{}switch(a.tag){case 5:Rn||Ns(a,i);case 6:var c=yn,f=fi;yn=null,xr(n,i,a),yn=c,fi=f,yn!==null&&(fi?(n=yn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):yn.removeChild(a.stateNode));break;case 18:yn!==null&&(fi?(n=yn,a=a.stateNode,n.nodeType===8?tu(n.parentNode,a):n.nodeType===1&&tu(n,a),ya(n)):tu(yn,a.stateNode));break;case 4:c=yn,f=fi,yn=a.stateNode.containerInfo,fi=!0,xr(n,i,a),yn=c,fi=f;break;case 0:case 11:case 14:case 15:if(!Rn&&(c=a.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){f=c=c.next;do{var m=f,b=m.destroy;m=m.tag,b!==void 0&&((m&2)!==0||(m&4)!==0)&&Bu(a,i,b),f=f.next}while(f!==c)}xr(n,i,a);break;case 1:if(!Rn&&(Ns(a,i),c=a.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=a.memoizedProps,c.state=a.memoizedState,c.componentWillUnmount()}catch(k){rn(a,i,k)}xr(n,i,a);break;case 21:xr(n,i,a);break;case 22:a.mode&1?(Rn=(c=Rn)||a.memoizedState!==null,xr(n,i,a),Rn=c):xr(n,i,a);break;default:xr(n,i,a)}}function Zp(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new xv),i.forEach(function(c){var f=Cv.bind(null,n,c);a.has(c)||(a.add(c),c.then(f,f))})}}function hi(n,i){var a=i.deletions;if(a!==null)for(var c=0;c<a.length;c++){var f=a[c];try{var m=n,b=i,k=b;e:for(;k!==null;){switch(k.tag){case 5:yn=k.stateNode,fi=!1;break e;case 3:yn=k.stateNode.containerInfo,fi=!0;break e;case 4:yn=k.stateNode.containerInfo,fi=!0;break e}k=k.return}if(yn===null)throw Error(t(160));Kp(m,b,f),yn=null,fi=!1;var W=f.alternate;W!==null&&(W.return=null),f.return=null}catch(ce){rn(f,i,ce)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)Jp(i,n),i=i.sibling}function Jp(n,i){var a=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(hi(i,n),Li(n),c&4){try{Va(3,n,n.return),al(3,n)}catch(Qe){rn(n,n.return,Qe)}try{Va(5,n,n.return)}catch(Qe){rn(n,n.return,Qe)}}break;case 1:hi(i,n),Li(n),c&512&&a!==null&&Ns(a,a.return);break;case 5:if(hi(i,n),Li(n),c&512&&a!==null&&Ns(a,a.return),n.flags&32){var f=n.stateNode;try{xe(f,"")}catch(Qe){rn(n,n.return,Qe)}}if(c&4&&(f=n.stateNode,f!=null)){var m=n.memoizedProps,b=a!==null?a.memoizedProps:m,k=n.type,W=n.updateQueue;if(n.updateQueue=null,W!==null)try{k==="input"&&m.type==="radio"&&m.name!=null&&Mt(f,m),Le(k,b);var ce=Le(k,m);for(b=0;b<W.length;b+=2){var we=W[b],Ae=W[b+1];we==="style"?J(f,Ae):we==="dangerouslySetInnerHTML"?Te(f,Ae):we==="children"?xe(f,Ae):U(f,we,Ae,ce)}switch(k){case"input":Vt(f,m);break;case"textarea":q(f,m);break;case"select":var Ee=f._wrapperState.wasMultiple;f._wrapperState.wasMultiple=!!m.multiple;var Xe=m.value;Xe!=null?Ht(f,!!m.multiple,Xe,!1):Ee!==!!m.multiple&&(m.defaultValue!=null?Ht(f,!!m.multiple,m.defaultValue,!0):Ht(f,!!m.multiple,m.multiple?[]:"",!1))}f[La]=m}catch(Qe){rn(n,n.return,Qe)}}break;case 6:if(hi(i,n),Li(n),c&4){if(n.stateNode===null)throw Error(t(162));f=n.stateNode,m=n.memoizedProps;try{f.nodeValue=m}catch(Qe){rn(n,n.return,Qe)}}break;case 3:if(hi(i,n),Li(n),c&4&&a!==null&&a.memoizedState.isDehydrated)try{ya(i.containerInfo)}catch(Qe){rn(n,n.return,Qe)}break;case 4:hi(i,n),Li(n);break;case 13:hi(i,n),Li(n),f=n.child,f.flags&8192&&(m=f.memoizedState!==null,f.stateNode.isHidden=m,!m||f.alternate!==null&&f.alternate.memoizedState!==null||(Xu=Yt())),c&4&&Zp(n);break;case 22:if(we=a!==null&&a.memoizedState!==null,n.mode&1?(Rn=(ce=Rn)||we,hi(i,n),Rn=ce):hi(i,n),Li(n),c&8192){if(ce=n.memoizedState!==null,(n.stateNode.isHidden=ce)&&!we&&(n.mode&1)!==0)for($e=n,we=n.child;we!==null;){for(Ae=$e=we;$e!==null;){switch(Ee=$e,Xe=Ee.child,Ee.tag){case 0:case 11:case 14:case 15:Va(4,Ee,Ee.return);break;case 1:Ns(Ee,Ee.return);var Ze=Ee.stateNode;if(typeof Ze.componentWillUnmount=="function"){c=Ee,a=Ee.return;try{i=c,Ze.props=i.memoizedProps,Ze.state=i.memoizedState,Ze.componentWillUnmount()}catch(Qe){rn(c,a,Qe)}}break;case 5:Ns(Ee,Ee.return);break;case 22:if(Ee.memoizedState!==null){tm(Ae);continue}}Xe!==null?(Xe.return=Ee,$e=Xe):tm(Ae)}we=we.sibling}e:for(we=null,Ae=n;;){if(Ae.tag===5){if(we===null){we=Ae;try{f=Ae.stateNode,ce?(m=f.style,typeof m.setProperty=="function"?m.setProperty("display","none","important"):m.display="none"):(k=Ae.stateNode,W=Ae.memoizedProps.style,b=W!=null&&W.hasOwnProperty("display")?W.display:null,k.style.display=A("display",b))}catch(Qe){rn(n,n.return,Qe)}}}else if(Ae.tag===6){if(we===null)try{Ae.stateNode.nodeValue=ce?"":Ae.memoizedProps}catch(Qe){rn(n,n.return,Qe)}}else if((Ae.tag!==22&&Ae.tag!==23||Ae.memoizedState===null||Ae===n)&&Ae.child!==null){Ae.child.return=Ae,Ae=Ae.child;continue}if(Ae===n)break e;for(;Ae.sibling===null;){if(Ae.return===null||Ae.return===n)break e;we===Ae&&(we=null),Ae=Ae.return}we===Ae&&(we=null),Ae.sibling.return=Ae.return,Ae=Ae.sibling}}break;case 19:hi(i,n),Li(n),c&4&&Zp(n);break;case 21:break;default:hi(i,n),Li(n)}}function Li(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(qp(a)){var c=a;break e}a=a.return}throw Error(t(160))}switch(c.tag){case 5:var f=c.stateNode;c.flags&32&&(xe(f,""),c.flags&=-33);var m=Yp(n);Gu(n,m,f);break;case 3:case 4:var b=c.stateNode.containerInfo,k=Yp(n);Hu(n,k,b);break;default:throw Error(t(161))}}catch(W){rn(n,n.return,W)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function yv(n,i,a){$e=n,Qp(n)}function Qp(n,i,a){for(var c=(n.mode&1)!==0;$e!==null;){var f=$e,m=f.child;if(f.tag===22&&c){var b=f.memoizedState!==null||sl;if(!b){var k=f.alternate,W=k!==null&&k.memoizedState!==null||Rn;k=sl;var ce=Rn;if(sl=b,(Rn=W)&&!ce)for($e=f;$e!==null;)b=$e,W=b.child,b.tag===22&&b.memoizedState!==null?nm(f):W!==null?(W.return=b,$e=W):nm(f);for(;m!==null;)$e=m,Qp(m),m=m.sibling;$e=f,sl=k,Rn=ce}em(n)}else(f.subtreeFlags&8772)!==0&&m!==null?(m.return=f,$e=m):em(n)}}function em(n){for(;$e!==null;){var i=$e;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Rn||al(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!Rn)if(a===null)c.componentDidMount();else{var f=i.elementType===i.type?a.memoizedProps:di(i.type,a.memoizedProps);c.componentDidUpdate(f,a.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var m=i.updateQueue;m!==null&&tp(i,m,c);break;case 3:var b=i.updateQueue;if(b!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}tp(i,b,a)}break;case 5:var k=i.stateNode;if(a===null&&i.flags&4){a=k;var W=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":W.autoFocus&&a.focus();break;case"img":W.src&&(a.src=W.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var ce=i.alternate;if(ce!==null){var we=ce.memoizedState;if(we!==null){var Ae=we.dehydrated;Ae!==null&&ya(Ae)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Rn||i.flags&512&&zu(i)}catch(Ee){rn(i,i.return,Ee)}}if(i===n){$e=null;break}if(a=i.sibling,a!==null){a.return=i.return,$e=a;break}$e=i.return}}function tm(n){for(;$e!==null;){var i=$e;if(i===n){$e=null;break}var a=i.sibling;if(a!==null){a.return=i.return,$e=a;break}$e=i.return}}function nm(n){for(;$e!==null;){var i=$e;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{al(4,i)}catch(W){rn(i,a,W)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var f=i.return;try{c.componentDidMount()}catch(W){rn(i,f,W)}}var m=i.return;try{zu(i)}catch(W){rn(i,m,W)}break;case 5:var b=i.return;try{zu(i)}catch(W){rn(i,b,W)}}}catch(W){rn(i,i.return,W)}if(i===n){$e=null;break}var k=i.sibling;if(k!==null){k.return=i.return,$e=k;break}$e=i.return}}var Mv=Math.ceil,ol=D.ReactCurrentDispatcher,Vu=D.ReactCurrentOwner,ti=D.ReactCurrentBatchConfig,Pt=0,xn=null,ln=null,Mn=0,$n=0,Ps=pr(0),mn=0,Wa=null,Wr=0,ll=0,Wu=0,Xa=null,On=null,Xu=0,Ls=1/0,qi=null,cl=!1,ju=null,Sr=null,ul=!1,yr=null,dl=0,ja=0,$u=null,fl=-1,hl=0;function Dn(){return(Pt&6)!==0?Yt():fl!==-1?fl:fl=Yt()}function Mr(n){return(n.mode&1)===0?1:(Pt&2)!==0&&Mn!==0?Mn&-Mn:sv.transition!==null?(hl===0&&(hl=Bt()),hl):(n=et,n!==0||(n=window.event,n=n===void 0?16:rh(n.type)),n)}function pi(n,i,a,c){if(50<ja)throw ja=0,$u=null,Error(t(185));tn(n,a,c),((Pt&2)===0||n!==xn)&&(n===xn&&((Pt&2)===0&&(ll|=a),mn===4&&Er(n,Mn)),Bn(n,c),a===1&&Pt===0&&(i.mode&1)===0&&(Ls=Yt()+500,Ho&&gr()))}function Bn(n,i){var a=n.callbackNode;vt(n,i);var c=_t(n,n===xn?Mn:0);if(c===0)a!==null&&ga(a),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(a!=null&&ga(a),i===1)n.tag===0?rv(rm.bind(null,n)):Vh(rm.bind(null,n)),ev(function(){(Pt&6)===0&&gr()}),a=null;else{switch(bi(c)){case 1:a=_a;break;case 4:a=Mo;break;case 16:a=ds;break;case 536870912:a=R;break;default:a=ds}a=fm(a,im.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function im(n,i){if(fl=-1,hl=0,(Pt&6)!==0)throw Error(t(327));var a=n.callbackNode;if(Ds()&&n.callbackNode!==a)return null;var c=_t(n,n===xn?Mn:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=pl(n,c);else{i=c;var f=Pt;Pt|=2;var m=am();(xn!==n||Mn!==i)&&(qi=null,Ls=Yt()+500,jr(n,i));do try{Tv();break}catch(k){sm(n,k)}while(!0);du(),ol.current=m,Pt=f,ln!==null?i=0:(xn=null,Mn=0,i=mn)}if(i!==0){if(i===2&&(f=Wt(n),f!==0&&(c=f,i=qu(n,f))),i===1)throw a=Wa,jr(n,0),Er(n,c),Bn(n,Yt()),a;if(i===6)Er(n,c);else{if(f=n.current.alternate,(c&30)===0&&!Ev(f)&&(i=pl(n,c),i===2&&(m=Wt(n),m!==0&&(c=m,i=qu(n,m))),i===1))throw a=Wa,jr(n,0),Er(n,c),Bn(n,Yt()),a;switch(n.finishedWork=f,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:$r(n,On,qi);break;case 3:if(Er(n,c),(c&130023424)===c&&(i=Xu+500-Yt(),10<i)){if(_t(n,0)!==0)break;if(f=n.suspendedLanes,(f&c)!==c){Dn(),n.pingedLanes|=n.suspendedLanes&f;break}n.timeoutHandle=eu($r.bind(null,n,On,qi),i);break}$r(n,On,qi);break;case 4:if(Er(n,c),(c&4194240)===c)break;for(i=n.eventTimes,f=-1;0<c;){var b=31-ee(c);m=1<<b,b=i[b],b>f&&(f=b),c&=~m}if(c=f,c=Yt()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*Mv(c/1960))-c,10<c){n.timeoutHandle=eu($r.bind(null,n,On,qi),c);break}$r(n,On,qi);break;case 5:$r(n,On,qi);break;default:throw Error(t(329))}}}return Bn(n,Yt()),n.callbackNode===a?im.bind(null,n):null}function qu(n,i){var a=Xa;return n.current.memoizedState.isDehydrated&&(jr(n,i).flags|=256),n=pl(n,i),n!==2&&(i=On,On=a,i!==null&&Yu(i)),n}function Yu(n){On===null?On=n:On.push.apply(On,n)}function Ev(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var c=0;c<a.length;c++){var f=a[c],m=f.getSnapshot;f=f.value;try{if(!ci(m(),f))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Er(n,i){for(i&=~Wu,i&=~ll,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-ee(i),c=1<<a;n[a]=-1,i&=~c}}function rm(n){if((Pt&6)!==0)throw Error(t(327));Ds();var i=_t(n,0);if((i&1)===0)return Bn(n,Yt()),null;var a=pl(n,i);if(n.tag!==0&&a===2){var c=Wt(n);c!==0&&(i=c,a=qu(n,c))}if(a===1)throw a=Wa,jr(n,0),Er(n,i),Bn(n,Yt()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,$r(n,On,qi),Bn(n,Yt()),null}function Ku(n,i){var a=Pt;Pt|=1;try{return n(i)}finally{Pt=a,Pt===0&&(Ls=Yt()+500,Ho&&gr())}}function Xr(n){yr!==null&&yr.tag===0&&(Pt&6)===0&&Ds();var i=Pt;Pt|=1;var a=ti.transition,c=et;try{if(ti.transition=null,et=1,n)return n()}finally{et=c,ti.transition=a,Pt=i,(Pt&6)===0&&gr()}}function Zu(){$n=Ps.current,qt(Ps)}function jr(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,Q_(a)),ln!==null)for(a=ln.return;a!==null;){var c=a;switch(au(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&Bo();break;case 3:Rs(),qt(Un),qt(Tn),xu();break;case 5:_u(c);break;case 4:Rs();break;case 13:qt(Zt);break;case 19:qt(Zt);break;case 10:fu(c.type._context);break;case 22:case 23:Zu()}a=a.return}if(xn=n,ln=n=wr(n.current,null),Mn=$n=i,mn=0,Wa=null,Wu=ll=Wr=0,On=Xa=null,Hr!==null){for(i=0;i<Hr.length;i++)if(a=Hr[i],c=a.interleaved,c!==null){a.interleaved=null;var f=c.next,m=a.pending;if(m!==null){var b=m.next;m.next=f,c.next=b}a.pending=c}Hr=null}return n}function sm(n,i){do{var a=ln;try{if(du(),Zo.current=tl,Jo){for(var c=Jt.memoizedState;c!==null;){var f=c.queue;f!==null&&(f.pending=null),c=c.next}Jo=!1}if(Vr=0,vn=pn=Jt=null,Oa=!1,Ba=0,Vu.current=null,a===null||a.return===null){mn=1,Wa=i,ln=null;break}e:{var m=n,b=a.return,k=a,W=i;if(i=Mn,k.flags|=32768,W!==null&&typeof W=="object"&&typeof W.then=="function"){var ce=W,we=k,Ae=we.tag;if((we.mode&1)===0&&(Ae===0||Ae===11||Ae===15)){var Ee=we.alternate;Ee?(we.updateQueue=Ee.updateQueue,we.memoizedState=Ee.memoizedState,we.lanes=Ee.lanes):(we.updateQueue=null,we.memoizedState=null)}var Xe=Np(b);if(Xe!==null){Xe.flags&=-257,Pp(Xe,b,k,m,i),Xe.mode&1&&Cp(m,ce,i),i=Xe,W=ce;var Ze=i.updateQueue;if(Ze===null){var Qe=new Set;Qe.add(W),i.updateQueue=Qe}else Ze.add(W);break e}else{if((i&1)===0){Cp(m,ce,i),Ju();break e}W=Error(t(426))}}else if(Kt&&k.mode&1){var on=Np(b);if(on!==null){(on.flags&65536)===0&&(on.flags|=256),Pp(on,b,k,m,i),cu(Cs(W,k));break e}}m=W=Cs(W,k),mn!==4&&(mn=2),Xa===null?Xa=[m]:Xa.push(m),m=b;do{switch(m.tag){case 3:m.flags|=65536,i&=-i,m.lanes|=i;var ie=bp(m,W,i);ep(m,ie);break e;case 1:k=W;var Z=m.type,oe=m.stateNode;if((m.flags&128)===0&&(typeof Z.getDerivedStateFromError=="function"||oe!==null&&typeof oe.componentDidCatch=="function"&&(Sr===null||!Sr.has(oe)))){m.flags|=65536,i&=-i,m.lanes|=i;var Ne=Rp(m,k,i);ep(m,Ne);break e}}m=m.return}while(m!==null)}lm(a)}catch(tt){i=tt,ln===a&&a!==null&&(ln=a=a.return);continue}break}while(!0)}function am(){var n=ol.current;return ol.current=tl,n===null?tl:n}function Ju(){(mn===0||mn===3||mn===2)&&(mn=4),xn===null||(Wr&268435455)===0&&(ll&268435455)===0||Er(xn,Mn)}function pl(n,i){var a=Pt;Pt|=2;var c=am();(xn!==n||Mn!==i)&&(qi=null,jr(n,i));do try{wv();break}catch(f){sm(n,f)}while(!0);if(du(),Pt=a,ol.current=c,ln!==null)throw Error(t(261));return xn=null,Mn=0,mn}function wv(){for(;ln!==null;)om(ln)}function Tv(){for(;ln!==null&&!Fr();)om(ln)}function om(n){var i=dm(n.alternate,n,$n);n.memoizedProps=n.pendingProps,i===null?lm(n):ln=i,Vu.current=null}function lm(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=_v(a,i,$n),a!==null){ln=a;return}}else{if(a=vv(a,i),a!==null){a.flags&=32767,ln=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{mn=6,ln=null;return}}if(i=i.sibling,i!==null){ln=i;return}ln=i=n}while(i!==null);mn===0&&(mn=5)}function $r(n,i,a){var c=et,f=ti.transition;try{ti.transition=null,et=1,Av(n,i,a,c)}finally{ti.transition=f,et=c}return null}function Av(n,i,a,c){do Ds();while(yr!==null);if((Pt&6)!==0)throw Error(t(327));a=n.finishedWork;var f=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var m=a.lanes|a.childLanes;if(Ke(n,m),n===xn&&(ln=xn=null,Mn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||ul||(ul=!0,fm(ds,function(){return Ds(),null})),m=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||m){m=ti.transition,ti.transition=null;var b=et;et=1;var k=Pt;Pt|=4,Vu.current=null,Sv(n,a),Jp(a,n),j_(Jc),To=!!Zc,Jc=Zc=null,n.current=a,yv(a),Pc(),Pt=k,et=b,ti.transition=m}else n.current=a;if(ul&&(ul=!1,yr=n,dl=f),m=n.pendingLanes,m===0&&(Sr=null),ne(a.stateNode),Bn(n,Yt()),i!==null)for(c=n.onRecoverableError,a=0;a<i.length;a++)f=i[a],c(f.value,{componentStack:f.stack,digest:f.digest});if(cl)throw cl=!1,n=ju,ju=null,n;return(dl&1)!==0&&n.tag!==0&&Ds(),m=n.pendingLanes,(m&1)!==0?n===$u?ja++:(ja=0,$u=n):ja=0,gr(),null}function Ds(){if(yr!==null){var n=bi(dl),i=ti.transition,a=et;try{if(ti.transition=null,et=16>n?16:n,yr===null)var c=!1;else{if(n=yr,yr=null,dl=0,(Pt&6)!==0)throw Error(t(331));var f=Pt;for(Pt|=4,$e=n.current;$e!==null;){var m=$e,b=m.child;if(($e.flags&16)!==0){var k=m.deletions;if(k!==null){for(var W=0;W<k.length;W++){var ce=k[W];for($e=ce;$e!==null;){var we=$e;switch(we.tag){case 0:case 11:case 15:Va(8,we,m)}var Ae=we.child;if(Ae!==null)Ae.return=we,$e=Ae;else for(;$e!==null;){we=$e;var Ee=we.sibling,Xe=we.return;if($p(we),we===ce){$e=null;break}if(Ee!==null){Ee.return=Xe,$e=Ee;break}$e=Xe}}}var Ze=m.alternate;if(Ze!==null){var Qe=Ze.child;if(Qe!==null){Ze.child=null;do{var on=Qe.sibling;Qe.sibling=null,Qe=on}while(Qe!==null)}}$e=m}}if((m.subtreeFlags&2064)!==0&&b!==null)b.return=m,$e=b;else e:for(;$e!==null;){if(m=$e,(m.flags&2048)!==0)switch(m.tag){case 0:case 11:case 15:Va(9,m,m.return)}var ie=m.sibling;if(ie!==null){ie.return=m.return,$e=ie;break e}$e=m.return}}var Z=n.current;for($e=Z;$e!==null;){b=$e;var oe=b.child;if((b.subtreeFlags&2064)!==0&&oe!==null)oe.return=b,$e=oe;else e:for(b=Z;$e!==null;){if(k=$e,(k.flags&2048)!==0)try{switch(k.tag){case 0:case 11:case 15:al(9,k)}}catch(tt){rn(k,k.return,tt)}if(k===b){$e=null;break e}var Ne=k.sibling;if(Ne!==null){Ne.return=k.return,$e=Ne;break e}$e=k.return}}if(Pt=f,gr(),ae&&typeof ae.onPostCommitFiberRoot=="function")try{ae.onPostCommitFiberRoot(V,n)}catch{}c=!0}return c}finally{et=a,ti.transition=i}}return!1}function cm(n,i,a){i=Cs(a,i),i=bp(n,i,1),n=vr(n,i,1),i=Dn(),n!==null&&(tn(n,1,i),Bn(n,i))}function rn(n,i,a){if(n.tag===3)cm(n,n,a);else for(;i!==null;){if(i.tag===3){cm(i,n,a);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(Sr===null||!Sr.has(c))){n=Cs(a,n),n=Rp(i,n,1),i=vr(i,n,1),n=Dn(),i!==null&&(tn(i,1,n),Bn(i,n));break}}i=i.return}}function bv(n,i,a){var c=n.pingCache;c!==null&&c.delete(i),i=Dn(),n.pingedLanes|=n.suspendedLanes&a,xn===n&&(Mn&a)===a&&(mn===4||mn===3&&(Mn&130023424)===Mn&&500>Yt()-Xu?jr(n,0):Wu|=a),Bn(n,i)}function um(n,i){i===0&&((n.mode&1)===0?i=1:(i=nt,nt<<=1,(nt&130023424)===0&&(nt=4194304)));var a=Dn();n=Xi(n,i),n!==null&&(tn(n,i,a),Bn(n,a))}function Rv(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),um(n,a)}function Cv(n,i){var a=0;switch(n.tag){case 13:var c=n.stateNode,f=n.memoizedState;f!==null&&(a=f.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),um(n,a)}var dm;dm=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||Un.current)kn=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return kn=!1,gv(n,i,a);kn=(n.flags&131072)!==0}else kn=!1,Kt&&(i.flags&1048576)!==0&&Wh(i,Vo,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;rl(n,i),n=i.pendingProps;var f=ys(i,Tn.current);bs(i,a),f=Mu(null,i,c,n,f,a);var m=Eu();return i.flags|=1,typeof f=="object"&&f!==null&&typeof f.render=="function"&&f.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Fn(c)?(m=!0,zo(i)):m=!1,i.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,mu(i),f.updater=nl,i.stateNode=f,f._reactInternals=i,Cu(i,c,n,a),i=Du(null,i,c,!0,m,a)):(i.tag=0,Kt&&m&&su(i),Ln(null,i,f,a),i=i.child),i;case 16:c=i.elementType;e:{switch(rl(n,i),n=i.pendingProps,f=c._init,c=f(c._payload),i.type=c,f=i.tag=Pv(c),n=di(c,n),f){case 0:i=Lu(null,i,c,n,a);break e;case 1:i=kp(null,i,c,n,a);break e;case 11:i=Lp(null,i,c,n,a);break e;case 14:i=Dp(null,i,c,di(c.type,n),a);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:di(c,f),Lu(n,i,c,f,a);case 1:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:di(c,f),kp(n,i,c,f,a);case 3:e:{if(Op(i),n===null)throw Error(t(387));c=i.pendingProps,m=i.memoizedState,f=m.element,Qh(n,i),Yo(i,c,null,a);var b=i.memoizedState;if(c=b.element,m.isDehydrated)if(m={element:c,isDehydrated:!1,cache:b.cache,pendingSuspenseBoundaries:b.pendingSuspenseBoundaries,transitions:b.transitions},i.updateQueue.baseState=m,i.memoizedState=m,i.flags&256){f=Cs(Error(t(423)),i),i=Bp(n,i,c,a,f);break e}else if(c!==f){f=Cs(Error(t(424)),i),i=Bp(n,i,c,a,f);break e}else for(jn=hr(i.stateNode.containerInfo.firstChild),Xn=i,Kt=!0,ui=null,a=Zh(i,null,c,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(ws(),c===f){i=$i(n,i,a);break e}Ln(n,i,c,a)}i=i.child}return i;case 5:return np(i),n===null&&lu(i),c=i.type,f=i.pendingProps,m=n!==null?n.memoizedProps:null,b=f.children,Qc(c,f)?b=null:m!==null&&Qc(c,m)&&(i.flags|=32),Fp(n,i),Ln(n,i,b,a),i.child;case 6:return n===null&&lu(i),null;case 13:return zp(n,i,a);case 4:return gu(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=Ts(i,null,c,a):Ln(n,i,c,a),i.child;case 11:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:di(c,f),Lp(n,i,c,f,a);case 7:return Ln(n,i,i.pendingProps,a),i.child;case 8:return Ln(n,i,i.pendingProps.children,a),i.child;case 12:return Ln(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(c=i.type._context,f=i.pendingProps,m=i.memoizedProps,b=f.value,Xt(jo,c._currentValue),c._currentValue=b,m!==null)if(ci(m.value,b)){if(m.children===f.children&&!Un.current){i=$i(n,i,a);break e}}else for(m=i.child,m!==null&&(m.return=i);m!==null;){var k=m.dependencies;if(k!==null){b=m.child;for(var W=k.firstContext;W!==null;){if(W.context===c){if(m.tag===1){W=ji(-1,a&-a),W.tag=2;var ce=m.updateQueue;if(ce!==null){ce=ce.shared;var we=ce.pending;we===null?W.next=W:(W.next=we.next,we.next=W),ce.pending=W}}m.lanes|=a,W=m.alternate,W!==null&&(W.lanes|=a),hu(m.return,a,i),k.lanes|=a;break}W=W.next}}else if(m.tag===10)b=m.type===i.type?null:m.child;else if(m.tag===18){if(b=m.return,b===null)throw Error(t(341));b.lanes|=a,k=b.alternate,k!==null&&(k.lanes|=a),hu(b,a,i),b=m.sibling}else b=m.child;if(b!==null)b.return=m;else for(b=m;b!==null;){if(b===i){b=null;break}if(m=b.sibling,m!==null){m.return=b.return,b=m;break}b=b.return}m=b}Ln(n,i,f.children,a),i=i.child}return i;case 9:return f=i.type,c=i.pendingProps.children,bs(i,a),f=Qn(f),c=c(f),i.flags|=1,Ln(n,i,c,a),i.child;case 14:return c=i.type,f=di(c,i.pendingProps),f=di(c.type,f),Dp(n,i,c,f,a);case 15:return Ip(n,i,i.type,i.pendingProps,a);case 17:return c=i.type,f=i.pendingProps,f=i.elementType===c?f:di(c,f),rl(n,i),i.tag=1,Fn(c)?(n=!0,zo(i)):n=!1,bs(i,a),Tp(i,c,f),Cu(i,c,f,a),Du(null,i,c,!0,n,a);case 19:return Gp(n,i,a);case 22:return Up(n,i,a)}throw Error(t(156,i.tag))};function fm(n,i){return ma(n,i)}function Nv(n,i,a,c){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ni(n,i,a,c){return new Nv(n,i,a,c)}function Qu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function Pv(n){if(typeof n=="function")return Qu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===te)return 11;if(n===re)return 14}return 2}function wr(n,i){var a=n.alternate;return a===null?(a=ni(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function ml(n,i,a,c,f,m){var b=2;if(c=n,typeof n=="function")Qu(n)&&(b=1);else if(typeof n=="string")b=5;else e:switch(n){case _:return qr(a.children,f,m,i);case C:b=8,f|=8;break;case z:return n=ni(12,a,i,f|2),n.elementType=z,n.lanes=m,n;case G:return n=ni(13,a,i,f),n.elementType=G,n.lanes=m,n;case se:return n=ni(19,a,i,f),n.elementType=se,n.lanes=m,n;case Y:return gl(a,f,m,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case I:b=10;break e;case X:b=9;break e;case te:b=11;break e;case re:b=14;break e;case de:b=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=ni(b,a,i,f),i.elementType=n,i.type=c,i.lanes=m,i}function qr(n,i,a,c){return n=ni(7,n,c,i),n.lanes=a,n}function gl(n,i,a,c){return n=ni(22,n,c,i),n.elementType=Y,n.lanes=a,n.stateNode={isHidden:!1},n}function ed(n,i,a){return n=ni(6,n,null,i),n.lanes=a,n}function td(n,i,a){return i=ni(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function Lv(n,i,a,c,f){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ft(0),this.expirationTimes=Ft(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ft(0),this.identifierPrefix=c,this.onRecoverableError=f,this.mutableSourceEagerHydrationData=null}function nd(n,i,a,c,f,m,b,k,W){return n=new Lv(n,i,a,k,W),i===1?(i=1,m===!0&&(i|=8)):i=0,m=ni(3,null,null,i),n.current=m,m.stateNode=n,m.memoizedState={element:c,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},mu(m),n}function Dv(n,i,a){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:N,key:c==null?null:""+c,children:n,containerInfo:i,implementation:a}}function hm(n){if(!n)return mr;n=n._reactInternals;e:{if(Ti(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Fn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(Fn(a))return Hh(n,a,i)}return i}function pm(n,i,a,c,f,m,b,k,W){return n=nd(a,c,!0,n,f,m,b,k,W),n.context=hm(null),a=n.current,c=Dn(),f=Mr(a),m=ji(c,f),m.callback=i??null,vr(a,m,f),n.current.lanes=f,tn(n,f,c),Bn(n,c),n}function _l(n,i,a,c){var f=i.current,m=Dn(),b=Mr(f);return a=hm(a),i.context===null?i.context=a:i.pendingContext=a,i=ji(m,b),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=vr(f,i,b),n!==null&&(pi(n,f,b,m),qo(n,f,b)),b}function vl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function mm(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function id(n,i){mm(n,i),(n=n.alternate)&&mm(n,i)}function Iv(){return null}var gm=typeof reportError=="function"?reportError:function(n){console.error(n)};function rd(n){this._internalRoot=n}xl.prototype.render=rd.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));_l(n,i,null,null)},xl.prototype.unmount=rd.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;Xr(function(){_l(null,n,null,null)}),i[Hi]=null}};function xl(n){this._internalRoot=n}xl.prototype.unstable_scheduleHydration=function(n){if(n){var i=Ri();n={blockedOn:null,target:n,priority:i};for(var a=0;a<ur.length&&i!==0&&i<ur[a].priority;a++);ur.splice(a,0,n),a===0&&nh(n)}};function sd(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Sl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function _m(){}function Uv(n,i,a,c,f){if(f){if(typeof c=="function"){var m=c;c=function(){var ce=vl(b);m.call(ce)}}var b=pm(i,c,n,0,null,!1,!1,"",_m);return n._reactRootContainer=b,n[Hi]=b.current,Na(n.nodeType===8?n.parentNode:n),Xr(),b}for(;f=n.lastChild;)n.removeChild(f);if(typeof c=="function"){var k=c;c=function(){var ce=vl(W);k.call(ce)}}var W=nd(n,0,!1,null,null,!1,!1,"",_m);return n._reactRootContainer=W,n[Hi]=W.current,Na(n.nodeType===8?n.parentNode:n),Xr(function(){_l(i,W,a,c)}),W}function yl(n,i,a,c,f){var m=a._reactRootContainer;if(m){var b=m;if(typeof f=="function"){var k=f;f=function(){var W=vl(b);k.call(W)}}_l(i,b,n,f)}else b=Uv(a,i,n,f,c);return vl(b)}fn=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=it(i.pendingLanes);a!==0&&(dn(i,a|1),Bn(i,Yt()),(Pt&6)===0&&(Ls=Yt()+500,gr()))}break;case 13:Xr(function(){var c=Xi(n,1);if(c!==null){var f=Dn();pi(c,n,1,f)}}),id(n,1)}},lr=function(n){if(n.tag===13){var i=Xi(n,134217728);if(i!==null){var a=Dn();pi(i,n,134217728,a)}id(n,134217728)}},li=function(n){if(n.tag===13){var i=Mr(n),a=Xi(n,i);if(a!==null){var c=Dn();pi(a,n,i,c)}id(n,i)}},Ri=function(){return et},wt=function(n,i){var a=et;try{return et=n,i()}finally{et=a}},me=function(n,i,a){switch(i){case"input":if(Vt(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var c=a[i];if(c!==n&&c.form===n.form){var f=Oo(c);if(!f)throw Error(t(90));rt(c),Vt(c,f)}}}break;case"textarea":q(n,a);break;case"select":i=a.value,i!=null&&Ht(n,!!a.multiple,i,!1)}},Re=Ku,ke=Xr;var Fv={usingClientEntryPoint:!1,Events:[Da,xs,Oo,fe,Me,Ku]},$a={findFiberByHostInstance:kr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},kv={bundleType:$a.bundleType,version:$a.version,rendererPackageName:$a.rendererPackageName,rendererConfig:$a.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:D.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=pa(n),n===null?null:n.stateNode},findFiberByHostInstance:$a.findFiberByHostInstance||Iv,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ml=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ml.isDisabled&&Ml.supportsFiber)try{V=Ml.inject(kv),ae=Ml}catch{}}return zn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Fv,zn.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!sd(i))throw Error(t(200));return Dv(n,i,null,a)},zn.createRoot=function(n,i){if(!sd(n))throw Error(t(299));var a=!1,c="",f=gm;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(f=i.onRecoverableError)),i=nd(n,1,!1,null,null,a,!1,c,f),n[Hi]=i.current,Na(n.nodeType===8?n.parentNode:n),new rd(i)},zn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=pa(i),n=n===null?null:n.stateNode,n},zn.flushSync=function(n){return Xr(n)},zn.hydrate=function(n,i,a){if(!Sl(i))throw Error(t(200));return yl(null,n,i,!0,a)},zn.hydrateRoot=function(n,i,a){if(!sd(n))throw Error(t(405));var c=a!=null&&a.hydratedSources||null,f=!1,m="",b=gm;if(a!=null&&(a.unstable_strictMode===!0&&(f=!0),a.identifierPrefix!==void 0&&(m=a.identifierPrefix),a.onRecoverableError!==void 0&&(b=a.onRecoverableError)),i=pm(i,null,n,1,a??null,f,!1,m,b),n[Hi]=i.current,Na(n),c)for(n=0;n<c.length;n++)a=c[n],f=a._getVersion,f=f(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,f]:i.mutableSourceEagerHydrationData.push(a,f);return new xl(i)},zn.render=function(n,i,a){if(!Sl(i))throw Error(t(200));return yl(null,n,i,!1,a)},zn.unmountComponentAtNode=function(n){if(!Sl(n))throw Error(t(40));return n._reactRootContainer?(Xr(function(){yl(null,null,n,!1,function(){n._reactRootContainer=null,n[Hi]=null})}),!0):!1},zn.unstable_batchedUpdates=Ku,zn.unstable_renderSubtreeIntoContainer=function(n,i,a,c){if(!Sl(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return yl(n,i,a,!1,c)},zn.version="18.3.1-next-f1338f8080-20240426",zn}var Tm;function Xv(){if(Tm)return ld.exports;Tm=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),ld.exports=Wv(),ld.exports}var Am;function jv(){if(Am)return El;Am=1;var r=Xv();return El.createRoot=r.createRoot,El.hydrateRoot=r.hydrateRoot,El}var $v=jv();const lo="cami_hud_pw_v1",eg="cami_hud_settings_v1",tg="../data/council/status.json",ng="https://ntfy.sh",qv="https://cami-box.tail12e81d.ts.net",ig=r=>r&&!(location.protocol==="https:"&&r.startsWith("http:"))?r:qv,Yv=25e3,bm="realtime voice needs the Mac app",Rm="wake word needs the Mac app",rg="cami_api_pw_v1";function Wd(){try{return localStorage.getItem(rg)}catch{return null}}let io=null;async function Ys(r,e={}){const t=Wd();if(!t)throw new Error("set the Cami password in Settings");const s=ig(la().cami_api_url).trim().replace(/\/+$/,"");for(let o=0;;o++){if(!io){const u=await fetch(`${s}/api/login`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:t})}),d=await u.json().catch(()=>({}));if(!u.ok||!d.ok||!d.token)throw new Error("Cami login refused: check the Cami password in Settings");io=d.token}const l=await fetch(`${s}${r}`,{...e,cache:"no-store",headers:{...e.headers,Authorization:`Bearer ${io}`}});if(l.status===401&&o===0){io=null;continue}return l}}async function wl(r){try{const e=await Ys(r,{method:"POST"}),t=await e.json().catch(()=>({}));return e.ok?{ok:!0,...t}:{ok:!1,error:String(t.error||`Cami API HTTP ${e.status}`)}}catch(e){return{ok:!1,error:e instanceof Error?e.message:String(e)}}}const ro={};function er(r,e){const t=ro[r];if(t)for(const s of t)try{s(e)}catch{}}let fc="",ts="",hc="",pc="",Zs=null,tc="",Cm=null,co=null,Xd="";const Nm=new Set;function la(){try{return JSON.parse(localStorage.getItem(eg)||"{}")}catch{return{}}}function Kv(r){const e=la();localStorage.setItem(eg,JSON.stringify({...e,...r}))}function na(){if(fc)return fc;try{return localStorage.getItem(lo)||""}catch{return""}}function sg(r,e){fc=r;try{e&&r&&localStorage.getItem(lo)!==r?(localStorage.setItem(lo,r),window.__CAMI_NATIVE__?.saveSettings({password:r}).catch(()=>{})):r||localStorage.removeItem(lo)}catch{}}function Zv(){fc="",ts="",hc="",pc="",Zs=null;try{localStorage.removeItem(lo)}catch{}ag(),er("conn",{state:"error",detail:"locked"})}function jd(){return tc}function nc(r){const e=atob(r),t=new Uint8Array(new ArrayBuffer(e.length));for(let s=0;s<e.length;s++)t[s]=e.charCodeAt(s);return t}function Jv(r){const e="=".repeat((4-r.length%4)%4),t=(r+e).replace(/-/g,"+").replace(/_/g,"/");return nc(t)}async function Qv(r,e){if(!r||r.v!==1||r.alg!=="AES-256-GCM")throw new Error("Unsupported status envelope");const t=new TextEncoder,s=await crypto.subtle.importKey("raw",t.encode(e),"PBKDF2",!1,["deriveKey"]),o=await crypto.subtle.deriveKey({name:"PBKDF2",salt:nc(r.salt),iterations:r.iter,hash:"SHA-256"},s,{name:"AES-GCM",length:256},!1,["decrypt"]),l=await crypto.subtle.decrypt({name:"AES-GCM",iv:nc(r.iv)},o,nc(r.ct));return new TextDecoder().decode(l)}function ex(r){const e=String(r.generated_at||r.updated||"");let t=[];if(Array.isArray(r.funnel))t=r.funnel;else if(r.funnel&&typeof r.funnel=="object"){const T=r.funnel;t=["filling","ready_for_review","tailored","applied","oa","interview","offer","rejected"].filter(S=>S in T).map(S=>({stage:S.replace(/_/g," "),count:Number(T[S]||0)}))}let s=r.week;if(!s&&r.week_mix&&typeof r.week_mix=="object"){const T=r.week_mix;s={reach:Number(T.reach||0),target:Number(T.target||0),safety:Number(T.safety||0),goal:{reach:3,target:4,safety:3}}}let o=r.today;if(!o&&("plan"in r||"plan_actions"in r)){const T=[];typeof r.plan=="string"&&r.plan.trim()&&T.push({id:"plan",title:r.plan.trim(),detail:r.plan.trim()}),Array.isArray(r.plan_actions)&&r.plan_actions.forEach((v,S)=>{let P="";if(typeof v=="string")P=v;else if(v&&typeof v=="object"){const U=v;P=String(U.title||U.text||U.do||U.action||JSON.stringify(v))}else P=String(v);T.push({id:`plan-${S+1}`,title:P,detail:typeof v=="string"?v:JSON.stringify(v)})}),o={plan:T}}const l=Array.isArray(r.builds)?r.builds.map(T=>{if(!(typeof T.phase=="string"||"done"in T))return T;const S=Number(T.done||0),P=Number(T.total||0),U=typeof T.phase=="string"?T.phase:"";return{id:String(T.id||T.name||""),name:String(T.name||""),state:String(T.state||""),phase:S,phases_total:P,cost:Number(T.cost||0),phases:Array.isArray(T.phases)?T.phases:U?[{title:U,state:String(T.state||"")}]:[]}}):[],u=Array.isArray(r.ready)?r.ready.filter(T=>T&&T.id).map(T=>{const v=String(T.label||""),[S,P]=v.includes(" - ")?v.split(" - ",2):["",v||String(T.id)];return{id:String(T.id),kind:String(T.kind||T.type||""),company:String(T.company??S),title:String(T.title??P)}}):[],d=Array.isArray(r.needs)?r.needs.map(T=>({qid:String(T.qid||""),question:String(T.question||""),ref:T.ref?String(T.ref):void 0,kind:T.kind?String(T.kind):void 0,created:T.created?String(T.created):void 0})):[],h=Array.isArray(r.manual_apps)?r.manual_apps:[],p={};if(r.threads&&typeof r.threads=="object")for(const[T,v]of Object.entries(r.threads))Array.isArray(v)?p[T]=v.map(S=>String(S)).join(`
`):typeof v=="string"?p[T]=v:p[T]=JSON.stringify(v);const g=Array.isArray(r.activity)?r.activity.map((T,v)=>{if("text"in T&&!("line"in T))return T;const S=String(T.line||""),P=String(T.item||"");let U="",D=S;if(S.startsWith("[")&&S.includes("]")){const O=S.indexOf("]");U=S.slice(1,O),D=S.slice(O+1).trim()}return{id:P||`activity-${v+1}`,ts:U,text:P?`${P}: ${D}`:D}}):[];let y=[];Array.isArray(r.company_check)?y=r.company_check:typeof r.company_check=="string"&&r.company_check.trim()&&(y=[{id:"company_check",company:"Company check",note:r.company_check.trim()}]);const x=r.app_metrics&&typeof r.app_metrics=="object"?r.app_metrics:void 0,w={generated_at:e,today:o,funnel:t,week:s,builds:l,ready:u,needs:d,company_check:y,activity:g,manual_apps:h,app_metrics:x,threads:p},E={needs:d.length,ready:u.length,builds_running:l.filter(T=>T.state==="building"||T.state==="planning").length};return{status:w,counts:E,ask_topic:String(r.ask_topic||""),council_pin:String(r.council_pin||""),vapid_public_key:String(r.vapid_public_key||"")}}function ag(){co&&(co.close(),co=null,Xd="")}function tx(r){if(!r)return;const t=(la().ntfy_base||ng).replace(/\/+$/,""),s=`${r}-reply`;if(!(co&&Xd===s)){ag(),Xd=s;try{const o=new EventSource(`${t}/${encodeURIComponent(s)}/sse`);o.onmessage=l=>{try{const u=JSON.parse(l.data);if(u.event!=="message"||!u.message||u.id&&Nm.has(u.id))return;u.id&&Nm.add(u.id),er("reply",{text:u.message,ts:(u.time||Math.floor(Date.now()/1e3))*1e3})}catch{}},co=o}catch{}}}function nx(r,e){if(!r)return[];const t=["today","funnel","week","builds","ready","needs","company","activity","manual"],s={today:"today",funnel:"funnel",week:"week",builds:"builds",ready:"ready",needs:"needs",company:"company_check",activity:"activity",manual:"manual_apps"};return t.filter(o=>JSON.stringify(r[s[o]])!==JSON.stringify(e[s[o]]))}async function Js(r){const e=r??na();if(!e)throw tc="",er("conn",{state:"error",detail:"locked"}),new Error("locked");const s=la().status_url||tg,o=s.includes("?")?"&":"?";er("conn",{state:Zs?"live":"connecting",detail:"fetching"});const l=await fetch(`${s}${o}t=${Date.now()}`,{cache:"no-store"});if(!l.ok)throw er("conn",{state:"retrying",detail:`HTTP ${l.status}`}),new Error(`Status fetch failed (${l.status})`);const u=await l.json();let d="";try{d=await Qv(u,e)}catch{throw tc="Wrong password — couldn't decrypt status.",er("conn",{state:"error",detail:"wrong password"}),new Error("wrong_password")}tc="";const h=JSON.parse(d),p=ex(h);ts=p.ask_topic,hc=p.council_pin,pc=p.vapid_public_key;const g=nx(Zs?.status??null,p.status),y={status:p.status,counts:p.counts,changed:g};return Zs=y,er("conn",{state:"live",detail:"ok"}),er("status",y),ts&&tx(ts),ix(),y}function ix(){Cm===null&&(Cm=window.setInterval(()=>{document.visibilityState!=="hidden"&&na()&&Js().catch(()=>{})},Yv))}const rx=["https://ntfy.envs.net","https://ntfy.adminforge.de"];function sx(){const e=(la().ntfy_base||"").replace(/\/+$/,""),t=[...rx];return e&&!/ntfy\.sh$/i.test(e)&&!t.includes(e)&&t.unshift(e),t}async function og(r){if(!ts)throw new Error("Not connected to council topic yet.");const e=hc?`${r} #${hc}`:r;let t="";for(const s of sx())try{const o=await fetch(`${s}/${encodeURIComponent(ts)}`,{method:"POST",body:e});if(o.ok)return;t=`HTTP ${o.status}`}catch(o){t=o instanceof Error?o.message:String(o)}throw new Error(`Couldn't send to Cami (${t||"network error"}). Check your connection and try again.`)}function ax(r){const e=r.trim().replace(/\s+/g," ");if(!e)throw new Error("Empty command");const t=e.toLowerCase();return/^approve (apps|emails|all)$/.test(t)?{kind:"approve",body:t}:/^answer [A-Za-z0-9_-]+ .+/.test(e)?{kind:"answer",body:e}:/^(manual_applied|mark_applied) [A-Za-z0-9_-]+$/.test(e)?{kind:"manual_applied",body:e}:t.startsWith("ask ")&&e.length>4?{kind:"ask",body:e}:{kind:"cami",body:t.startsWith("cami ")?`cami ${e.slice(5)}`:`cami ${e}`}}function lg(){return!!navigator.standalone||window.matchMedia?.("(display-mode: standalone)")?.matches===!0}function cg(){const r=navigator.userAgent||"";return/iPhone|iPad|iPod/i.test(r)}async function Pm(){if(typeof window>"u"||!("serviceWorker"in navigator))return"unsupported";if(cg()&&!lg())return"needs-home-screen";if(!("PushManager"in window)||!("Notification"in window))return"unsupported";if(Notification.permission==="denied")return"denied";try{if(await(await navigator.serviceWorker.getRegistration())?.pushManager.getSubscription()&&Notification.permission==="granted")return"enabled"}catch{}return"prompt"}async function ox(){if(!("serviceWorker"in navigator))return{ok:!1,message:"Service Worker not supported in this browser.",state:"unsupported"};if(cg()&&!lg())return{ok:!1,message:"On iPhone, tap Share -> Add to Home Screen first, then open Cami from your Home Screen and tap Push.",state:"needs-home-screen"};if(!("PushManager"in window)||!("Notification"in window))return{ok:!1,message:"Web Push is not supported in this browser.",state:"unsupported"};if(!pc)return{ok:!1,message:"VAPID key not loaded yet — unlock and wait for live status.",state:"prompt"};const r=await Notification.requestPermission();if(r!=="granted")return{ok:!1,message:"Notification permission was not granted.",state:r==="denied"?"denied":"prompt"};const e=await navigator.serviceWorker.ready;let t=await e.pushManager.getSubscription();return t||(t=await e.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:Jv(pc)})),await og(`subscribe ${JSON.stringify(t.toJSON())}`),{ok:!0,message:"Push notifications enabled for this device.",state:"enabled"}}const dt={async getStatus(){if(Zs)return Zs;if(!na())return null;try{return await Js()}catch{return null}},async runCommand(r){const e=ax(r);return await og(e.body),e.kind!=="ask"&&e.kind!=="cami"&&window.setTimeout(()=>void Js().catch(()=>{}),4500),{kind:e.kind,body_preview:e.body}},async speak(r){if("speechSynthesis"in window&&r){window.speechSynthesis.cancel();const e=new SpeechSynthesisUtterance(r);window.speechSynthesis.speak(e)}},async ttsAudio(){return null},async stopSpeaking(){"speechSynthesis"in window&&window.speechSynthesis.cancel()},async listenVoice(){throw new Error("Use the browser microphone button.")},async stopListening(){},async getHostedUiInfo(){return{available:!1,version:"web-pwa"}},async checkUpdate(){return{available:!1,version:"web-pwa",notes:"Web PWA updates automatically on reload."}},async installUpdate(){return window.location.reload(),!0},async getSettings(){const r=la();return{status_url:r.status_url||tg,ntfy_base:r.ntfy_base||ng,has_password:!!na(),has_ntfy_topic:!!ts,has_openai_key:!1,voice:r.voice||"nova",muted:r.muted??!0,wake_word:!1,reduce_motion:r.reduce_motion??!1,cami_api_url:ig(r.cami_api_url),has_cami_password:!!Wd()}},async saveSettings(r){const e={};r.status_url!==void 0&&(e.status_url=r.status_url),r.ntfy_base!==void 0&&(e.ntfy_base=r.ntfy_base),r.voice!==void 0&&(e.voice=r.voice),r.muted!==void 0&&(e.muted=r.muted),r.reduce_motion!==void 0&&(e.reduce_motion=r.reduce_motion),r.cami_api_url!==void 0&&(e.cami_api_url=r.cami_api_url),Kv(e),(r.cami_api_url!==void 0||r.cami_api_password)&&(io=null);const t=window.__CAMI_NATIVE__;if(t&&(r.cami_api_url!==void 0||r.cami_api_password)){const s={};r.cami_api_url!==void 0&&(s.cami_api_url=r.cami_api_url),r.cami_api_password&&(s.cami_api_password=r.cami_api_password),await t.saveSettings(s).catch(()=>{})}else if(r.cami_api_password)try{localStorage.setItem(rg,r.cami_api_password)}catch{}r.password&&(sg(r.password,!0),await Js(r.password))},async openUrl(r){/^https?:\/\//i.test(r)&&window.open(r,"_blank","noopener,noreferrer")},async openTarget(r){const e=typeof r.url=="string"?r.url:"";/^https?:\/\//i.test(e)&&window.open(e,"_blank","noopener,noreferrer")},async camiTasks(){try{const r=await Ys("/api/tasks");return r.ok?await r.json():{running:[],history:[],browser:null,live_url:""}}catch{return{running:[],history:[],browser:null,live_url:""}}},async camiLiveUrl(){try{const r=await Ys("/api/live");return r.ok&&String((await r.json()).url||"")||null}catch{return null}},async camiBoard(){const r=await Ys("/api/board");if(!r.ok)throw new Error(`Cami API HTTP ${r.status}`);const e=await r.json();return{tasks:Array.isArray(e.tasks)?e.tasks:[],summary:Array.isArray(e.summary)?e.summary:[]}},async camiApprove(r){return wl(`/api/approve/${encodeURIComponent(r)}`)},async camiAnswer(r,e){try{const t=await Ys(`/api/board/${encodeURIComponent(r)}/answer`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:e})}),s=await t.json().catch(()=>({}));return t.ok?{ok:!0,...s}:{ok:!1,error:String(s.error||`Cami API HTTP ${t.status}`)}}catch(t){return{ok:!1,error:t instanceof Error?t.message:String(t)}}},async camiStop(r){return wl(`/api/tasks/${encodeURIComponent(r)}/stop`)},async camiTakeover(){return wl("/api/browser/takeover")},async camiHandback(){return wl("/api/browser/handback")},async realtimeSession(r,e){const t=window.__CAMI_NATIVE__;if(t?.realtimeSession)return t.realtimeSession(r,e);throw new Error(bm)},async camiAct(r){const e=window.__CAMI_NATIVE__;if(e?.camiAct)return await e.camiAct(r);if(!Wd())throw new Error(`${bm}, or set the Cami password in Settings`);const t=await Ys("/api/act",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:r})}),s=await t.json().catch(()=>({}));if(!t.ok)throw new Error(String(s.error||`Cami API HTTP ${t.status}`));return s},async wakeStart(){throw er("wake-error",{message:Rm}),new Error(Rm)},async wakeStop(){},async on(r,e){return ro[r]||(ro[r]=new Set),ro[r].add(e),()=>{ro[r]?.delete(e)}}},lx=1200;function cx(){const[r,e]=he.useState(new Set),t=he.useRef(new Map),s=he.useCallback(o=>{if(o.length){e(l=>new Set([...l,...o]));for(const l of o)clearTimeout(t.current.get(l)),t.current.set(l,setTimeout(()=>{t.current.delete(l),e(u=>{const d=new Set(u);return d.delete(l),d})},lx))}},[]);return he.useEffect(()=>()=>t.current.forEach(clearTimeout),[]),{pulsing:r,pulse:s}}const ug="Voice capture unavailable; type with Cmd/Ctrl+K.";let dd=!1;function Lm(r){return dd?(dt.stopListening(),!1):(dd=!0,dt.listenVoice().then(e=>{const t=e.trim();t?r.onFinal(t):r.onError("No speech detected.")}).catch(e=>{const t=String(e instanceof Error?e.message:e).replace(/^Error:\s*/i,"");r.onError(t||ug)}).finally(()=>{dd=!1,r.onEnd?.()}),!0)}function ux(r){const e=atob(r),t=new Uint8Array(e.length);for(let s=0;s<e.length;s++)t[s]=e.charCodeAt(s);return t.buffer}class dx{ctx=null;source=null;analyser=null;rafId=null;fallbackTimer=null;seq=0;levelRef;onState;ipc;constructor(e,t,s){this.ipc=e,this.levelRef=t,this.onState=s}stop(){if(this.seq++,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.fallbackTimer!==null&&(window.clearInterval(this.fallbackTimer),this.fallbackTimer=null),this.source){try{this.source.onended=null,this.source.stop(),this.source.disconnect()}catch{}this.source=null}this.levelRef.current=0,this.onState(!1),this.ipc.stopSpeaking().catch(()=>{})}async playReply(e,t){this.stop();const s=this.seq;if(t.muted||!e.trim())return;let o=null;try{o=await this.ipc.ttsAudio(e,t.voice)}catch{o=null}if(s!==this.seq)return;const l=window.AudioContext||window.webkitAudioContext;if(o&&l)try{this.ctx||(this.ctx=new l),this.ctx.state==="suspended"&&await this.ctx.resume().catch(()=>{});const d=await this.ctx.decodeAudioData(ux(o));if(s!==this.seq)return;const h=this.ctx.createAnalyser();h.fftSize=256,h.smoothingTimeConstant=.65;const p=this.ctx.createBufferSource();p.buffer=d,p.connect(h),h.connect(this.ctx.destination),this.source=p,this.analyser=h,this.onState(!0);const g=new Uint8Array(h.fftSize),y=()=>{if(s!==this.seq||!this.analyser)return;this.analyser.getByteTimeDomainData(g);let x=0;for(let T=0;T<g.length;T++){const v=(g[T]-128)/128;x+=v*v}const w=Math.sqrt(x/g.length),E=Math.min(1,w*5.2);this.levelRef.current=this.levelRef.current*.35+E*.65,this.rafId=requestAnimationFrame(y)};this.rafId=requestAnimationFrame(y),await new Promise(x=>{p.onended=()=>x(),p.start(0)}),s===this.seq&&(this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=null,this.source=null,this.levelRef.current=0,this.onState(!1));return}catch{}if(s!==this.seq)return;this.onState(!0);let u=0;this.fallbackTimer=window.setInterval(()=>{s===this.seq&&(u+=.35,this.levelRef.current=.28+.32*Math.abs(Math.sin(u)*Math.cos(u*.43)))},50);try{await this.ipc.speak(e)}catch{}finally{s===this.seq&&(this.fallbackTimer!==null&&(window.clearInterval(this.fallbackTimer),this.fallbackTimer=null),this.levelRef.current=0,this.onState(!1))}}}const fd=r=>typeof r=="string"?r:"";function fx(r){let e;try{e=JSON.parse(r)}catch{return null}if(!e||typeof e!="object"||Array.isArray(e)||e.cami!==1)return null;const t=e,s=t.action&&typeof t.action=="object"&&!Array.isArray(t.action)?t.action:null;return{say:fd(t.say),show:fd(t.show),action:s,task_id:fd(t.task_id)||null,needs_approval:t.needs_approval===!0}}const $d=r=>!!r&&("open"in r||"open_app"in r);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Gf="188",hx=0,Dm=1,px=2,ic=1,mx=2,so=3,ns=0,Vn=1,tr=2,Qs=0,uo=1,fo=2,Im=3,Um=4,gx=5,Ks=100,_x=101,vx=102,xx=103,Sx=104,yx=200,Mx=201,Ex=202,wx=203,dg=204,fg=205,Tx=206,Ax=207,bx=208,Rx=209,Cx=210,Nx=211,Px=212,Lx=213,Dx=214,qd=0,Yd=1,Kd=2,ho=3,Zd=4,Jd=5,Qd=6,ef=7,hg=0,Ix=1,Ux=2,sr=0,pg=1,mg=2,gg=3,_g=4,vg=5,xg=6,Sg=7,yg=300,Ir=301,is=302,rc=303,sc=304,tf=1e3,ir=1001,nf=1002,sn=1003,hd=1004,Fm=1005,Gn=1006,Fx=1007,ia=1008,si=1009,Mg=1010,Eg=1011,po=1012,Vf=1013,Bi=1014,Si=1015,zi=1016,Wf=1017,Xf=1018,ra=1020,wg=35902,Tg=35899,Ag=1021,bg=1022,ki=1023,or=1026,nr=1027,Rg=1028,jf=1029,rs=1030,$f=1031,qf=1033,ac=33776,oc=33777,lc=33778,cc=33779,rf=35840,sf=35841,af=35842,of=35843,lf=36196,cf=37492,uf=37496,df=37488,ff=37489,mc=37490,hf=37491,pf=37808,mf=37809,gf=37810,_f=37811,vf=37812,xf=37813,Sf=37814,yf=37815,Mf=37816,Ef=37817,wf=37818,Tf=37819,Af=37820,bf=37821,Rf=36492,Cf=36494,Nf=36495,Pf=36283,Lf=36284,gc=36285,Df=36286,kx=3200,km=0,Ox=1,Lr="",ri="srgb",_c="srgb-linear",vc="linear",zt="srgb",pd=7680,Bx=519,zx=512,Hx=513,Gx=514,Cg=515,Vx=516,Wx=517,Ng=518,Pg=519,Xx=35044,Om=35048,Bm="300 es",yi=2e3,xc=2001;function jx(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Sc(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function $x(){const r=Sc("canvas");return r.style.display="block",r}const zm={};function Hm(...r){const e="THREE."+r.shift();console.log(e,...r)}function Lg(r){const e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function ft(...r){r=Lg(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function kt(...r){r=Lg(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function rr(...r){const e=r.join(" ");e in zm||(zm[e]=!0,ft(...r))}function qx(r,e,t){return new Promise(function(s,o){function l(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:o();break;case r.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:s()}}setTimeout(l,t)})}const Yx={[qd]:qd,[Kd]:Qd,[Zd]:Zd,[ho]:Jd,[Yd]:Yd,[Qd]:Kd,[ef]:ef,[Jd]:ho};class ls{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(t)===-1&&s[e].push(t)}hasEventListener(e,t){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(t)!==-1}removeEventListener(e,t){const s=this._listeners;if(s===void 0)return;const o=s[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const s=t[e.type];if(s!==void 0){e.target=this;const o=s.slice(0);for(let l=0,u=o.length;l<u;l++)o[l].call(this,e);e.target=null}}}const Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],md=Math.PI/180,If=180/Math.PI;function mo(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Cn[r&255]+Cn[r>>8&255]+Cn[r>>16&255]+Cn[r>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[s&255]+Cn[s>>8&255]+Cn[s>>16&255]+Cn[s>>24&255]).toLowerCase()}function Tt(r,e,t){return Math.max(e,Math.min(t,r))}function Kx(r,e){return(r%e+e)%e}function gd(r,e,t){return(1-t)*r+t*e}function Uf(r){return Math.pow(2,Math.floor(Math.log2(r)))}function Yf(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zx(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;const t=Yf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function Jx(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;const t=Yf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}class It{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,s=this.y,o=e.elements;return this.x=o[0]*t+o[3]*s+o[6],this.y=o[1]*t+o[4]*s+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Tt(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const s=this.dot(e)/t;return Math.acos(Tt(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,s=this.y-e.y;return t*t+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const s=Math.cos(t),o=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*s-u*o+e.x,this.y=l*o+u*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ca{constructor(e=0,t=0,s=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=s,this._w=o}static slerpFlat(e,t,s,o,l,u,d){let h=s[o+0],p=s[o+1],g=s[o+2],y=s[o+3],x=l[u+0],w=l[u+1],E=l[u+2],T=l[u+3];if(y!==T||h!==x||p!==w||g!==E){let v=h*x+p*w+g*E+y*T;v<0&&(x=-x,w=-w,E=-E,T=-T,v=-v);let S=1-d;if(v<.9995){const P=Math.acos(v),U=Math.sin(P);S=Math.sin(S*P)/U,d=Math.sin(d*P)/U,h=h*S+x*d,p=p*S+w*d,g=g*S+E*d,y=y*S+T*d}else{h=h*S+x*d,p=p*S+w*d,g=g*S+E*d,y=y*S+T*d;const P=1/Math.sqrt(h*h+p*p+g*g+y*y);h*=P,p*=P,g*=P,y*=P}}e[t]=h,e[t+1]=p,e[t+2]=g,e[t+3]=y}static multiplyQuaternionsFlat(e,t,s,o,l,u){const d=s[o],h=s[o+1],p=s[o+2],g=s[o+3],y=l[u],x=l[u+1],w=l[u+2],E=l[u+3];return e[t]=d*E+g*y+h*w-p*x,e[t+1]=h*E+g*x+p*y-d*w,e[t+2]=p*E+g*w+d*x-h*y,e[t+3]=g*E-d*y-h*x-p*w,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,s,o){return this._x=e,this._y=t,this._z=s,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const s=e._x,o=e._y,l=e._z,u=e._order,d=Math.cos,h=Math.sin,p=d(s/2),g=d(o/2),y=d(l/2),x=h(s/2),w=h(o/2),E=h(l/2);switch(u){case"XYZ":this._x=x*g*y+p*w*E,this._y=p*w*y-x*g*E,this._z=p*g*E+x*w*y,this._w=p*g*y-x*w*E;break;case"YXZ":this._x=x*g*y+p*w*E,this._y=p*w*y-x*g*E,this._z=p*g*E-x*w*y,this._w=p*g*y+x*w*E;break;case"ZXY":this._x=x*g*y-p*w*E,this._y=p*w*y+x*g*E,this._z=p*g*E+x*w*y,this._w=p*g*y-x*w*E;break;case"ZYX":this._x=x*g*y-p*w*E,this._y=p*w*y+x*g*E,this._z=p*g*E-x*w*y,this._w=p*g*y+x*w*E;break;case"YZX":this._x=x*g*y+p*w*E,this._y=p*w*y+x*g*E,this._z=p*g*E-x*w*y,this._w=p*g*y-x*w*E;break;case"XZY":this._x=x*g*y-p*w*E,this._y=p*w*y-x*g*E,this._z=p*g*E+x*w*y,this._w=p*g*y+x*w*E;break;default:ft("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const s=t/2,o=Math.sin(s);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,s=t[0],o=t[4],l=t[8],u=t[1],d=t[5],h=t[9],p=t[2],g=t[6],y=t[10],x=s+d+y;if(x>0){const w=.5/Math.sqrt(x+1);this._w=.25/w,this._x=(g-h)*w,this._y=(l-p)*w,this._z=(u-o)*w}else if(s>d&&s>y){const w=2*Math.sqrt(1+s-d-y);this._w=(g-h)/w,this._x=.25*w,this._y=(o+u)/w,this._z=(l+p)/w}else if(d>y){const w=2*Math.sqrt(1+d-s-y);this._w=(l-p)/w,this._x=(o+u)/w,this._y=.25*w,this._z=(h+g)/w}else{const w=2*Math.sqrt(1+y-s-d);this._w=(u-o)/w,this._x=(l+p)/w,this._y=(h+g)/w,this._z=.25*w}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let s=e.dot(t)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){const s=this.angleTo(e);if(s===0)return this;const o=Math.min(1,t/s);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const s=e._x,o=e._y,l=e._z,u=e._w,d=t._x,h=t._y,p=t._z,g=t._w;return this._x=s*g+u*d+o*p-l*h,this._y=o*g+u*h+l*d-s*p,this._z=l*g+u*p+s*h-o*d,this._w=u*g-s*d-o*h-l*p,this._onChangeCallback(),this}slerp(e,t){let s=e._x,o=e._y,l=e._z,u=e._w,d=this.dot(e);d<0&&(s=-s,o=-o,l=-l,u=-u,d=-d);let h=1-t;if(d<.9995){const p=Math.acos(d),g=Math.sin(p);h=Math.sin(h*p)/g,t=Math.sin(t*p)/g,this._x=this._x*h+s*t,this._y=this._y*h+o*t,this._z=this._z*h+l*t,this._w=this._w*h+u*t,this._onChangeCallback()}else this._x=this._x*h+s*t,this._y=this._y*h+o*t,this._z=this._z*h+l*t,this._w=this._w*h+u*t,this.normalize();return this}slerpQuaternions(e,t,s){return this.copy(e).slerp(t,s)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),s=Math.random(),o=Math.sqrt(1-s),l=Math.sqrt(s);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class le{static{this.prototype.isVector3=!0}constructor(e=0,t=0,s=0){this.x=e,this.y=t,this.z=s}set(e,t,s){return s===void 0&&(s=this.z),this.x=e,this.y=t,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,s=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*s+l[6]*o,this.y=l[1]*t+l[4]*s+l[7]*o,this.z=l[2]*t+l[5]*s+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,s=this.y,o=this.z,l=e.elements,u=1/(l[3]*t+l[7]*s+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*s+l[8]*o+l[12])*u,this.y=(l[1]*t+l[5]*s+l[9]*o+l[13])*u,this.z=(l[2]*t+l[6]*s+l[10]*o+l[14])*u,this}applyQuaternion(e){const t=this.x,s=this.y,o=this.z,l=e.x,u=e.y,d=e.z,h=e.w,p=2*(u*o-d*s),g=2*(d*t-l*o),y=2*(l*s-u*t);return this.x=t+h*p+u*y-d*g,this.y=s+h*g+d*p-l*y,this.z=o+h*y+l*g-u*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,s=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*s+l[8]*o,this.y=l[1]*t+l[5]*s+l[9]*o,this.z=l[2]*t+l[6]*s+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Tt(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const s=e.x,o=e.y,l=e.z,u=t.x,d=t.y,h=t.z;return this.x=o*h-l*d,this.y=l*u-s*h,this.z=s*d-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const s=e.dot(this)/t;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return _d.copy(this).projectOnVector(e),this.sub(_d)}reflect(e){return this.sub(_d.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const s=this.dot(e)/t;return Math.acos(Tt(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,s=this.y-e.y,o=this.z-e.z;return t*t+s*s+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,s){const o=Math.sin(t)*e;return this.x=o*Math.sin(s),this.y=Math.cos(t)*e,this.z=o*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,s){return this.x=e*Math.sin(t),this.y=s,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=s,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,s=Math.sqrt(1-t*t);return this.x=s*Math.cos(e),this.y=t,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const _d=new le,Gm=new ca;class gt{static{this.prototype.isMatrix3=!0}constructor(e,t,s,o,l,u,d,h,p){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,s,o,l,u,d,h,p)}set(e,t,s,o,l,u,d,h,p){const g=this.elements;return g[0]=e,g[1]=o,g[2]=d,g[3]=t,g[4]=l,g[5]=h,g[6]=s,g[7]=u,g[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],this}extractBasis(e,t,s){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const s=e.elements,o=t.elements,l=this.elements,u=s[0],d=s[3],h=s[6],p=s[1],g=s[4],y=s[7],x=s[2],w=s[5],E=s[8],T=o[0],v=o[3],S=o[6],P=o[1],U=o[4],D=o[7],O=o[2],N=o[5],_=o[8];return l[0]=u*T+d*P+h*O,l[3]=u*v+d*U+h*N,l[6]=u*S+d*D+h*_,l[1]=p*T+g*P+y*O,l[4]=p*v+g*U+y*N,l[7]=p*S+g*D+y*_,l[2]=x*T+w*P+E*O,l[5]=x*v+w*U+E*N,l[8]=x*S+w*D+E*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],u=e[4],d=e[5],h=e[6],p=e[7],g=e[8];return t*u*g-t*d*p-s*l*g+s*d*h+o*l*p-o*u*h}invert(){const e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],u=e[4],d=e[5],h=e[6],p=e[7],g=e[8],y=g*u-d*p,x=d*h-g*l,w=p*l-u*h,E=t*y+s*x+o*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/E;return e[0]=y*T,e[1]=(o*p-g*s)*T,e[2]=(d*s-o*u)*T,e[3]=x*T,e[4]=(g*t-o*h)*T,e[5]=(o*l-d*t)*T,e[6]=w*T,e[7]=(s*h-p*t)*T,e[8]=(u*t-s*l)*T,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,s,o,l,u,d){const h=Math.cos(l),p=Math.sin(l);return this.set(s*h,s*p,-s*(h*u+p*d)+u+e,-o*p,o*h,-o*(-p*u+h*d)+d+t,0,0,1),this}scale(e,t){return rr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vd.makeScale(e,t)),this}rotate(e){return rr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vd.makeRotation(-e)),this}translate(e,t){return rr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,s,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,s=e.elements;for(let o=0;o<9;o++)if(t[o]!==s[o])return!1;return!0}fromArray(e,t=0){for(let s=0;s<9;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){const s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const vd=new gt,Vm=new gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wm=new gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qx(){const r={enabled:!0,workingColorSpace:_c,spaces:{},convert:function(o,l,u){return this.enabled===!1||l===u||!l||!u||(this.spaces[l].transfer===zt&&(o.r=ar(o.r),o.g=ar(o.g),o.b=ar(o.b)),this.spaces[l].primaries!==this.spaces[u].primaries&&(o.applyMatrix3(this.spaces[l].toXYZ),o.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===zt&&(o.r=ea(o.r),o.g=ea(o.g),o.b=ea(o.b))),o},workingToColorSpace:function(o,l){return this.convert(o,this.workingColorSpace,l)},colorSpaceToWorking:function(o,l){return this.convert(o,l,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Lr?vc:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,l=this.workingColorSpace){return o.fromArray(this.spaces[l].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,l,u){return o.copy(this.spaces[u].fromXYZ).multiply(this.spaces[l].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],s=[.3127,.329];return r.define({[_c]:{primaries:e,whitePoint:s,transfer:vc,toXYZ:Vm,fromXYZ:Wm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ri},outputColorSpaceConfig:{drawingBufferColorSpace:ri}},[ri]:{primaries:e,whitePoint:s,transfer:zt,toXYZ:Vm,fromXYZ:Wm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ri}}}),r}const At=Qx();function ar(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function ea(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Is;class e1{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{Is===void 0&&(Is=Sc("canvas")),Is.width=e.width,Is.height=e.height;const o=Is.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),s=Is}return s.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Sc("canvas");t.width=e.width,t.height=e.height;const s=t.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const o=s.getImageData(0,0,e.width,e.height),l=o.data;for(let u=0;u<l.length;u++)l[u]=ar(l[u]/255)*255;return s.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let s=0;s<t.length;s++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[s]=Math.floor(ar(t[s]/255)*255):t[s]=ar(t[s]);return{data:t,width:e.width,height:e.height}}else return ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let t1=0;class Kf{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:t1++}),this.uuid=mo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let u=0,d=o.length;u<d;u++)o[u].isDataTexture?l.push(xd(o[u].image)):l.push(xd(o[u]))}else l=xd(o);s.url=l}return t||(e.images[this.uuid]=s),s}}function xd(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?e1.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(ft("Texture: Unable to serialize Texture."),{})}let n1=0;const Sd=new le;class Pn extends ls{constructor(e=Pn.DEFAULT_IMAGE,t=Pn.DEFAULT_MAPPING,s=ir,o=ir,l=Gn,u=ia,d=ki,h=si,p=Pn.DEFAULT_ANISOTROPY,g=Lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:n1++}),this.uuid=mo(),this.name="",this.source=new Kf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=s,this.wrapT=o,this.magFilter=l,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=h,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sd).x}get height(){return this.source.getSize(Sd).y}get depth(){return this.source.getSize(Sd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const s=e[t];if(s===void 0){ft(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){ft(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&s&&o.isVector2&&s.isVector2||o&&s&&o.isVector3&&s.isVector3||o&&s&&o.isMatrix3&&s.isMatrix3?o.copy(s):this[t]=s}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),t||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case tf:e.x=e.x-Math.floor(e.x);break;case ir:e.x=e.x<0?0:1;break;case nf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case tf:e.y=e.y-Math.floor(e.y);break;case ir:e.y=e.y<0?0:1;break;case nf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=yg;Pn.DEFAULT_ANISOTROPY=1;class an{static{this.prototype.isVector4=!0}constructor(e=0,t=0,s=0,o=1){this.x=e,this.y=t,this.z=s,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,s,o){return this.x=e,this.y=t,this.z=s,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,s=this.y,o=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*s+u[8]*o+u[12]*l,this.y=u[1]*t+u[5]*s+u[9]*o+u[13]*l,this.z=u[2]*t+u[6]*s+u[10]*o+u[14]*l,this.w=u[3]*t+u[7]*s+u[11]*o+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=Tt(e.w,-1,1);this.w=2*Math.acos(t);const s=Math.sqrt(1-t*t);return s<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/s,this.y=e.y/s,this.z=e.z/s),this}setAxisAngleFromRotationMatrix(e){let t,s,o,l;const h=e.elements,p=h[0],g=h[4],y=h[8],x=h[1],w=h[5],E=h[9],T=h[2],v=h[6],S=h[10];if(Math.abs(g-x)<.01&&Math.abs(y-T)<.01&&Math.abs(E-v)<.01){if(Math.abs(g+x)<.1&&Math.abs(y+T)<.1&&Math.abs(E+v)<.1&&Math.abs(p+w+S-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const U=(p+1)/2,D=(w+1)/2,O=(S+1)/2,N=(g+x)/4,_=(y+T)/4,C=(E+v)/4;return U>D&&U>O?U<.01?(s=0,o=.707106781,l=.707106781):(s=Math.sqrt(U),o=N/s,l=_/s):D>O?D<.01?(s=.707106781,o=0,l=.707106781):(o=Math.sqrt(D),s=N/o,l=C/o):O<.01?(s=.707106781,o=.707106781,l=0):(l=Math.sqrt(O),s=_/l,o=C/l),this.set(s,o,l,t),this}let P=Math.sqrt((v-E)*(v-E)+(y-T)*(y-T)+(x-g)*(x-g));return Math.abs(P)<.001&&(P=1),this.x=(v-E)/P,this.y=(y-T)/P,this.z=(x-g)/P,this.w=Math.acos((p+w+S-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this.w=Tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this.w=Tt(this.w,e,t),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Tt(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this.w=e.w+(t.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class i1 extends ls{constructor(e=1,t=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=s.depth,this.scissor=new an(0,0,e,t),this.scissorTest=!1,this.viewport=new an(0,0,e,t),this.textures=[];const o=s.count;for(let l=0;l<o;l++)this.textures[l]=new Pn({width:e,height:t,depth:s.depth}),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,s=1){if(this.width!==e||this.height!==t||this.depth!==s){this.width=e,this.height=t,this.depth=s;for(let l=0,u=this.textures.length;l<u;l++){const d=this.textures[l],h=d.images?d.images[0]:d.image;h.width=e,h.height=t,h.depth=s,d.isData3DTexture!==!0&&(d.isArrayTexture=h.depth>1)}const o=this._depthTexture;this.textures.length===0&&o!==null&&o.renderTarget===this&&(o.image.width=e,o.image.height=t,o.image.depth=s),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,s=e.textures.length;t<s;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new Kf(o)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Oi extends i1{constructor(e=1,t=1,s={}){super(e,t,s),this.isWebGLRenderTarget=!0}}class Dg extends Pn{constructor(e=null,t=1,s=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:s,depth:o},this.magFilter=sn,this.minFilter=sn,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class r1 extends Pn{constructor(e=null,t=1,s=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:s,depth:o},this.magFilter=sn,this.minFilter=sn,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Qt{static{this.prototype.isMatrix4=!0}constructor(e,t,s,o,l,u,d,h,p,g,y,x,w,E,T,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,s,o,l,u,d,h,p,g,y,x,w,E,T,v)}set(e,t,s,o,l,u,d,h,p,g,y,x,w,E,T,v){const S=this.elements;return S[0]=e,S[4]=t,S[8]=s,S[12]=o,S[1]=l,S[5]=u,S[9]=d,S[13]=h,S[2]=p,S[6]=g,S[10]=y,S[14]=x,S[3]=w,S[7]=E,S[11]=T,S[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qt().fromArray(this.elements)}copy(e){const t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],t[9]=s[9],t[10]=s[10],t[11]=s[11],t[12]=s[12],t[13]=s[13],t[14]=s[14],t[15]=s[15],this}copyPosition(e){const t=this.elements,s=e.elements;return t[12]=s[12],t[13]=s[13],t[14]=s[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,s){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),s.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(e,t,s){return this.set(e.x,t.x,s.x,0,e.y,t.y,s.y,0,e.z,t.z,s.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,s=e.elements,o=1/Us.setFromMatrixColumn(e,0).length(),l=1/Us.setFromMatrixColumn(e,1).length(),u=1/Us.setFromMatrixColumn(e,2).length();return t[0]=s[0]*o,t[1]=s[1]*o,t[2]=s[2]*o,t[3]=0,t[4]=s[4]*l,t[5]=s[5]*l,t[6]=s[6]*l,t[7]=0,t[8]=s[8]*u,t[9]=s[9]*u,t[10]=s[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,s=e.x,o=e.y,l=e.z,u=Math.cos(s),d=Math.sin(s),h=Math.cos(o),p=Math.sin(o),g=Math.cos(l),y=Math.sin(l);if(e.order==="XYZ"){const x=u*g,w=u*y,E=d*g,T=d*y;t[0]=h*g,t[4]=-h*y,t[8]=p,t[1]=w+E*p,t[5]=x-T*p,t[9]=-d*h,t[2]=T-x*p,t[6]=E+w*p,t[10]=u*h}else if(e.order==="YXZ"){const x=h*g,w=h*y,E=p*g,T=p*y;t[0]=x+T*d,t[4]=E*d-w,t[8]=u*p,t[1]=u*y,t[5]=u*g,t[9]=-d,t[2]=w*d-E,t[6]=T+x*d,t[10]=u*h}else if(e.order==="ZXY"){const x=h*g,w=h*y,E=p*g,T=p*y;t[0]=x-T*d,t[4]=-u*y,t[8]=E+w*d,t[1]=w+E*d,t[5]=u*g,t[9]=T-x*d,t[2]=-u*p,t[6]=d,t[10]=u*h}else if(e.order==="ZYX"){const x=u*g,w=u*y,E=d*g,T=d*y;t[0]=h*g,t[4]=E*p-w,t[8]=x*p+T,t[1]=h*y,t[5]=T*p+x,t[9]=w*p-E,t[2]=-p,t[6]=d*h,t[10]=u*h}else if(e.order==="YZX"){const x=u*h,w=u*p,E=d*h,T=d*p;t[0]=h*g,t[4]=T-x*y,t[8]=E*y+w,t[1]=y,t[5]=u*g,t[9]=-d*g,t[2]=-p*g,t[6]=w*y+E,t[10]=x-T*y}else if(e.order==="XZY"){const x=u*h,w=u*p,E=d*h,T=d*p;t[0]=h*g,t[4]=-y,t[8]=p*g,t[1]=x*y+T,t[5]=u*g,t[9]=w*y-E,t[2]=E*y-w,t[6]=d*g,t[10]=T*y+x}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(s1,e,a1)}lookAt(e,t,s){const o=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),Ar.crossVectors(s,qn),Ar.lengthSq()===0&&(Math.abs(s.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),Ar.crossVectors(s,qn)),Ar.normalize(),Tl.crossVectors(qn,Ar),o[0]=Ar.x,o[4]=Tl.x,o[8]=qn.x,o[1]=Ar.y,o[5]=Tl.y,o[9]=qn.y,o[2]=Ar.z,o[6]=Tl.z,o[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const s=e.elements,o=t.elements,l=this.elements,u=s[0],d=s[4],h=s[8],p=s[12],g=s[1],y=s[5],x=s[9],w=s[13],E=s[2],T=s[6],v=s[10],S=s[14],P=s[3],U=s[7],D=s[11],O=s[15],N=o[0],_=o[4],C=o[8],z=o[12],I=o[1],X=o[5],te=o[9],G=o[13],se=o[2],re=o[6],de=o[10],Y=o[14],$=o[3],K=o[7],Q=o[11],F=o[15];return l[0]=u*N+d*I+h*se+p*$,l[4]=u*_+d*X+h*re+p*K,l[8]=u*C+d*te+h*de+p*Q,l[12]=u*z+d*G+h*Y+p*F,l[1]=g*N+y*I+x*se+w*$,l[5]=g*_+y*X+x*re+w*K,l[9]=g*C+y*te+x*de+w*Q,l[13]=g*z+y*G+x*Y+w*F,l[2]=E*N+T*I+v*se+S*$,l[6]=E*_+T*X+v*re+S*K,l[10]=E*C+T*te+v*de+S*Q,l[14]=E*z+T*G+v*Y+S*F,l[3]=P*N+U*I+D*se+O*$,l[7]=P*_+U*X+D*re+O*K,l[11]=P*C+U*te+D*de+O*Q,l[15]=P*z+U*G+D*Y+O*F,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],s=e[4],o=e[8],l=e[12],u=e[1],d=e[5],h=e[9],p=e[13],g=e[2],y=e[6],x=e[10],w=e[14],E=e[3],T=e[7],v=e[11],S=e[15],P=h*w-p*x,U=d*w-p*y,D=d*x-h*y,O=u*w-p*g,N=u*x-h*g,_=u*y-d*g;return t*(T*P-v*U+S*D)-s*(E*P-v*O+S*N)+o*(E*U-T*O+S*_)-l*(E*D-T*N+v*_)}determinantAffine(){const e=this.elements,t=e[0],s=e[4],o=e[8],l=e[1],u=e[5],d=e[9],h=e[2],p=e[6],g=e[10];return t*(u*g-d*p)-s*(l*g-d*h)+o*(l*p-u*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,s){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=s),this}invert(){const e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],u=e[4],d=e[5],h=e[6],p=e[7],g=e[8],y=e[9],x=e[10],w=e[11],E=e[12],T=e[13],v=e[14],S=e[15],P=t*d-s*u,U=t*h-o*u,D=t*p-l*u,O=s*h-o*d,N=s*p-l*d,_=o*p-l*h,C=g*T-y*E,z=g*v-x*E,I=g*S-w*E,X=y*v-x*T,te=y*S-w*T,G=x*S-w*v,se=P*G-U*te+D*X+O*I-N*z+_*C;if(se===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const re=1/se;return e[0]=(d*G-h*te+p*X)*re,e[1]=(o*te-s*G-l*X)*re,e[2]=(T*_-v*N+S*O)*re,e[3]=(x*N-y*_-w*O)*re,e[4]=(h*I-u*G-p*z)*re,e[5]=(t*G-o*I+l*z)*re,e[6]=(v*D-E*_-S*U)*re,e[7]=(g*_-x*D+w*U)*re,e[8]=(u*te-d*I+p*C)*re,e[9]=(s*I-t*te-l*C)*re,e[10]=(E*N-T*D+S*P)*re,e[11]=(y*D-g*N-w*P)*re,e[12]=(d*z-u*X-h*C)*re,e[13]=(t*X-s*z+o*C)*re,e[14]=(T*U-E*O-v*P)*re,e[15]=(g*O-y*U+x*P)*re,this}scale(e){const t=this.elements,s=e.x,o=e.y,l=e.z;return t[0]*=s,t[4]*=o,t[8]*=l,t[1]*=s,t[5]*=o,t[9]*=l,t[2]*=s,t[6]*=o,t[10]*=l,t[3]*=s,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,s,o))}makeTranslation(e,t,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,s,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,t,-s,0,0,s,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,0,s,0,0,1,0,0,-s,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,0,s,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const s=Math.cos(t),o=Math.sin(t),l=1-s,u=e.x,d=e.y,h=e.z,p=l*u,g=l*d;return this.set(p*u+s,p*d-o*h,p*h+o*d,0,p*d+o*h,g*d+s,g*h-o*u,0,p*h-o*d,g*h+o*u,l*h*h+s,0,0,0,0,1),this}makeScale(e,t,s){return this.set(e,0,0,0,0,t,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,t,s,o,l,u){return this.set(1,s,l,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,s){const o=this.elements,l=t._x,u=t._y,d=t._z,h=t._w,p=l+l,g=u+u,y=d+d,x=l*p,w=l*g,E=l*y,T=u*g,v=u*y,S=d*y,P=h*p,U=h*g,D=h*y,O=s.x,N=s.y,_=s.z;return o[0]=(1-(T+S))*O,o[1]=(w+D)*O,o[2]=(E-U)*O,o[3]=0,o[4]=(w-D)*N,o[5]=(1-(x+S))*N,o[6]=(v+P)*N,o[7]=0,o[8]=(E+U)*_,o[9]=(v-P)*_,o[10]=(1-(x+T))*_,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,s){const o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];const l=this.determinantAffine();if(l===0)return s.set(1,1,1),t.identity(),this;let u=Us.set(o[0],o[1],o[2]).length();const d=Us.set(o[4],o[5],o[6]).length(),h=Us.set(o[8],o[9],o[10]).length();l<0&&(u=-u),mi.copy(this);const p=1/u,g=1/d,y=1/h;return mi.elements[0]*=p,mi.elements[1]*=p,mi.elements[2]*=p,mi.elements[4]*=g,mi.elements[5]*=g,mi.elements[6]*=g,mi.elements[8]*=y,mi.elements[9]*=y,mi.elements[10]*=y,t.setFromRotationMatrix(mi),s.x=u,s.y=d,s.z=h,this}makePerspective(e,t,s,o,l,u,d=yi,h=!1){const p=this.elements,g=2*l/(t-e),y=2*l/(s-o),x=(t+e)/(t-e),w=(s+o)/(s-o);let E,T;if(h)E=l/(u-l),T=u*l/(u-l);else if(d===yi)E=-(u+l)/(u-l),T=-2*u*l/(u-l);else if(d===xc)E=-u/(u-l),T=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=g,p[4]=0,p[8]=x,p[12]=0,p[1]=0,p[5]=y,p[9]=w,p[13]=0,p[2]=0,p[6]=0,p[10]=E,p[14]=T,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,t,s,o,l,u,d=yi,h=!1){const p=this.elements,g=2/(t-e),y=2/(s-o),x=-(t+e)/(t-e),w=-(s+o)/(s-o);let E,T;if(h)E=1/(u-l),T=u/(u-l);else if(d===yi)E=-2/(u-l),T=-(u+l)/(u-l);else if(d===xc)E=-1/(u-l),T=-l/(u-l);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=g,p[4]=0,p[8]=0,p[12]=x,p[1]=0,p[5]=y,p[9]=0,p[13]=w,p[2]=0,p[6]=0,p[10]=E,p[14]=T,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const t=this.elements,s=e.elements;for(let o=0;o<16;o++)if(t[o]!==s[o])return!1;return!0}fromArray(e,t=0){for(let s=0;s<16;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){const s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e[t+9]=s[9],e[t+10]=s[10],e[t+11]=s[11],e[t+12]=s[12],e[t+13]=s[13],e[t+14]=s[14],e[t+15]=s[15],e}}const Us=new le,mi=new Qt,s1=new le(0,0,0),a1=new le(1,1,1),Ar=new le,Tl=new le,qn=new le,Xm=new Qt,jm=new ca;class ss{constructor(e=0,t=0,s=0,o=ss.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=s,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,s,o=this._order){return this._x=e,this._y=t,this._z=s,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,s=!0){const o=e.elements,l=o[0],u=o[4],d=o[8],h=o[1],p=o[5],g=o[9],y=o[2],x=o[6],w=o[10];switch(t){case"XYZ":this._y=Math.asin(Tt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-g,w),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(x,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(d,w),this._z=Math.atan2(h,p)):(this._y=Math.atan2(-y,l),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-y,w),this._z=Math.atan2(-u,p)):(this._y=0,this._z=Math.atan2(h,l));break;case"ZYX":this._y=Math.asin(-Tt(y,-1,1)),Math.abs(y)<.9999999?(this._x=Math.atan2(x,w),this._z=Math.atan2(h,l)):(this._x=0,this._z=Math.atan2(-u,p));break;case"YZX":this._z=Math.asin(Tt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,p),this._y=Math.atan2(-y,l)):(this._x=0,this._y=Math.atan2(d,w));break;case"XZY":this._z=Math.asin(-Tt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(x,p),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-g,w),this._y=0);break;default:ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,s){return Xm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xm,t,s)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jm.setFromEuler(this),this.setFromQuaternion(jm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ss.DEFAULT_ORDER="XYZ";class Ig{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let o1=0;const $m=new le,Fs=new ca,Yi=new Qt,Al=new le,Ya=new le,l1=new le,c1=new ca,qm=new le(1,0,0),Ym=new le(0,1,0),Km=new le(0,0,1),Zm={type:"added"},u1={type:"removed"},ks={type:"childadded",child:null},yd={type:"childremoved",child:null};let Md=!0,Ed=!0;class wi extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:o1++}),this.uuid=mo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wi.DEFAULT_UP.clone();const e=new le,t=new ss,s=new ca,o=new le(1,1,1);function l(){s.setFromEuler(t,!1)}function u(){t.setFromQuaternion(s,void 0,!1)}t._onChange(l),s._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Qt},normalMatrix:{value:new gt}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=Md,this.matrixWorldAutoUpdate=Ed,this.matrixWorldNeedsUpdate=!1,this.layers=new Ig,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.premultiply(Fs),this}rotateX(e){return this.rotateOnAxis(qm,e)}rotateY(e){return this.rotateOnAxis(Ym,e)}rotateZ(e){return this.rotateOnAxis(Km,e)}translateOnAxis(e,t){return $m.copy(e).applyQuaternion(this.quaternion),this.position.add($m.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qm,e)}translateY(e){return this.translateOnAxis(Ym,e)}translateZ(e){return this.translateOnAxis(Km,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(e,t,s){e.isVector3?Al.copy(e):Al.set(e,t,s);const o=this.parent;this.updateWorldMatrix(!0,!1),Ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(Ya,Al,this.up):Yi.lookAt(Al,Ya,this.up),this.quaternion.setFromRotationMatrix(Yi),o&&(Yi.extractRotation(o.matrixWorld),Fs.setFromRotationMatrix(Yi),this.quaternion.premultiply(Fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(kt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zm),ks.child=e,this.dispatchEvent(ks),ks.child=null):kt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(u1),yd.child=e,this.dispatchEvent(yd),yd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zm),ks.child=e,this.dispatchEvent(ks),ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let s=0,o=this.children.length;s<o;s++){const u=this.children[s].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,s=[]){this[e]===t&&s.push(this);const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].getObjectsByProperty(e,t,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ya,e,l1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ya,c1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,s=e.y,o=e.z,l=this.matrix.elements;l[12]+=t-l[0]*t-l[4]*s-l[8]*o,l[13]+=s-l[1]*t-l[5]*s-l[9]*o,l[14]+=o-l[2]*t-l[6]*s-l[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].updateMatrixWorld(e)}updateWorldMatrix(e,t,s=!1){const o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1)===!0&&(s=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),t===!0){const l=this.children;for(let u=0,d=l.length;u<d;u++)l[u].updateWorldMatrix(!1,!0,s)}return s}toJSON(e){const t=e===void 0||typeof e=="string",s={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,o.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(o.count=this.count),this.isInstancedMesh&&(o.type="InstancedMesh",o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(o.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(d=>({...d})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function l(d,h){return d[h.uuid]===void 0&&(d[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const h=d.shapes;if(Array.isArray(h))for(let p=0,g=h.length;p<g;p++){const y=h[p];l(e.shapes,y)}else l(e.shapes,h)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let h=0,p=this.material.length;h<p;h++)d.push(l(e.materials,this.material[h]));o.material=d}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let d=0;d<this.children.length;d++)o.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let d=0;d<this.animations.length;d++){const h=this.animations[d];o.animations.push(l(e.animations,h))}}if(t){const d=u(e.geometries),h=u(e.materials),p=u(e.textures),g=u(e.images),y=u(e.shapes),x=u(e.skeletons),w=u(e.animations),E=u(e.nodes);d.length>0&&(s.geometries=d),h.length>0&&(s.materials=h),p.length>0&&(s.textures=p),g.length>0&&(s.images=g),y.length>0&&(s.shapes=y),x.length>0&&(s.skeletons=x),w.length>0&&(s.animations=w),E.length>0&&(s.nodes=E)}return s.object=o,s;function u(d){const h=[];for(const p in d){const g=d[p];delete g.metadata,h.push(g)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let s=0;s<e.children.length;s++){const o=e.children[s];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return rr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Md}static set DEFAULT_MATRIX_AUTO_UPDATE(e){rr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Md=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return rr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ed}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){rr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ed=e}}wi.DEFAULT_UP=new le(0,1,0);class ao extends wi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const d1={type:"move"};class wd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ao,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ao,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new le,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new le),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ao,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new le,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new le,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const s of e.hand.values())this._getHandJoint(t,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,s){let o=null,l=null,u=null;const d=this._targetRay,h=this._grip,p=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(p&&e.hand){u=!0;for(const T of e.hand.values()){const v=t.getJointPose(T,s),S=this._getHandJoint(p,T);v!==null&&(S.matrix.fromArray(v.transform.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=v.radius),S.visible=v!==null}const g=p.joints["index-finger-tip"],y=p.joints["thumb-tip"],x=g.position.distanceTo(y.position),w=.02,E=.005;p.inputState.pinching&&x>w+E?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&x<=w-E&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,s),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));d!==null&&(o=t.getPose(e.targetRaySpace,s),o===null&&l!==null&&(o=l),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(d1)))}return d!==null&&(d.visible=o!==null),h!==null&&(h.visible=l!==null),p!==null&&(p.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const s=new ao;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[t.jointName]=s,e.add(s)}return e.joints[t.jointName]}}const Ug={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Yr={h:0,s:0,l:0};function Td(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class Dt{constructor(e,t,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,s)}set(e,t,s){if(t===void 0&&s===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ri){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,s,o=At.workingColorSpace){return this.r=e,this.g=t,this.b=s,At.colorSpaceToWorking(this,o),this}setHSL(e,t,s,o=At.workingColorSpace){if(e=Kx(e,1),t=Tt(t,0,1),s=Tt(s,0,1),t===0)this.r=this.g=this.b=s;else{const l=s<=.5?s*(1+t):s+t-s*t,u=2*s-l;this.r=Td(u,l,e+1/3),this.g=Td(u,l,e),this.b=Td(u,l,e-1/3)}return At.colorSpaceToWorking(this,o),this}setStyle(e,t=ri){function s(l){l!==void 0&&parseFloat(l)<1&&ft("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=o[1],d=o[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(l[4]),this.setRGB(Math.min(100,parseFloat(l[1]))/100,Math.min(100,parseFloat(l[2]))/100,Math.min(100,parseFloat(l[3]))/100,t);break;case"hsl":case"hsla":if(l=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return s(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:ft("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);ft("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ri){const s=Ug[e.toLowerCase()];return s!==void 0?this.setHex(s,t):ft("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}copyLinearToSRGB(e){return this.r=ea(e.r),this.g=ea(e.g),this.b=ea(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ri){return At.workingToColorSpace(Nn.copy(this),e),Math.round(Tt(Nn.r*255,0,255))*65536+Math.round(Tt(Nn.g*255,0,255))*256+Math.round(Tt(Nn.b*255,0,255))}getHexString(e=ri){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(Nn.copy(this),t);const s=Nn.r,o=Nn.g,l=Nn.b,u=Math.max(s,o,l),d=Math.min(s,o,l);let h,p;const g=(d+u)/2;if(d===u)h=0,p=0;else{const y=u-d;switch(p=g<=.5?y/(u+d):y/(2-u-d),u){case s:h=(o-l)/y+(o<l?6:0);break;case o:h=(l-s)/y+2;break;case l:h=(s-o)/y+4;break}h/=6}return e.h=h,e.s=p,e.l=g,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=ri){At.workingToColorSpace(Nn.copy(this),e);const t=Nn.r,s=Nn.g,o=Nn.b;return e!==ri?`color(${e} ${t.toFixed(3)} ${s.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(s*255)},${Math.round(o*255)})`}offsetHSL(e,t,s){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,s){return this.r=e.r+(t.r-e.r)*s,this.g=e.g+(t.g-e.g)*s,this.b=e.b+(t.b-e.b)*s,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(Yr),gi.s===0&&(gi.h=Yr.h),Yr.s===0&&(Yr.h=gi.h);const s=gd(gi.h,Yr.h,t),o=gd(gi.s,Yr.s,t),l=gd(gi.l,Yr.l,t);return this.setHSL(s,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,s=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*s+l[6]*o,this.g=l[1]*t+l[4]*s+l[7]*o,this.b=l[2]*t+l[5]*s+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Nn=new Dt;Dt.NAMES=Ug;class f1 extends wi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ss,this.environmentIntensity=1,this.environmentRotation=new ss,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const _i=new le,Ki=new le,Ad=new le,Zi=new le,Os=new le,Bs=new le,Jm=new le,bd=new le,Rd=new le,Cd=new le,Nd=new an,Pd=new an,Ld=new an;class Dr{constructor(e=new le,t=new le,s=new le){this.a=e,this.b=t,this.c=s}static getNormal(e,t,s,o){o.subVectors(s,t),_i.subVectors(e,t),o.cross(_i);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,s,o,l){_i.subVectors(o,t),Ki.subVectors(s,t),Ad.subVectors(e,t);const u=_i.dot(_i),d=_i.dot(Ki),h=_i.dot(Ad),p=Ki.dot(Ki),g=Ki.dot(Ad),y=u*p-d*d;if(y===0)return l.set(0,0,0),null;const x=1/y,w=(p*h-d*g)*x,E=(u*g-d*h)*x;return l.set(1-w-E,E,w)}static containsPoint(e,t,s,o){return this.getBarycoord(e,t,s,o,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,t,s,o,l,u,d,h){return this.getBarycoord(e,t,s,o,Zi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(l,Zi.x),h.addScaledVector(u,Zi.y),h.addScaledVector(d,Zi.z),h)}static getInterpolatedAttribute(e,t,s,o,l,u){return Nd.setScalar(0),Pd.setScalar(0),Ld.setScalar(0),Nd.fromBufferAttribute(e,t),Pd.fromBufferAttribute(e,s),Ld.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(Nd,l.x),u.addScaledVector(Pd,l.y),u.addScaledVector(Ld,l.z),u}static isFrontFacing(e,t,s,o){return _i.subVectors(s,t),Ki.subVectors(e,t),_i.cross(Ki).dot(o)<0}set(e,t,s){return this.a.copy(e),this.b.copy(t),this.c.copy(s),this}setFromPointsAndIndices(e,t,s,o){return this.a.copy(e[t]),this.b.copy(e[s]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,s,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),_i.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Dr.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Dr.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,s,o,l){return Dr.getInterpolation(e,this.a,this.b,this.c,t,s,o,l)}containsPoint(e){return Dr.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Dr.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const s=this.a,o=this.b,l=this.c;let u,d;Os.subVectors(o,s),Bs.subVectors(l,s),bd.subVectors(e,s);const h=Os.dot(bd),p=Bs.dot(bd);if(h<=0&&p<=0)return t.copy(s);Rd.subVectors(e,o);const g=Os.dot(Rd),y=Bs.dot(Rd);if(g>=0&&y<=g)return t.copy(o);const x=h*y-g*p;if(x<=0&&h>=0&&g<=0&&h-g>0)return u=h/(h-g),t.copy(s).addScaledVector(Os,u);Cd.subVectors(e,l);const w=Os.dot(Cd),E=Bs.dot(Cd);if(E>=0&&w<=E)return t.copy(l);const T=w*p-h*E;if(T<=0&&p>=0&&E<=0)return d=p/(p-E),t.copy(s).addScaledVector(Bs,d);const v=g*E-w*y;if(v<=0&&y-g>=0&&w-E>=0)return Jm.subVectors(l,o),d=(y-g)/(y-g+(w-E)),t.copy(o).addScaledVector(Jm,d);const S=1/(v+T+x);return u=T*S,d=x*S,t.copy(s).addScaledVector(Os,u).addScaledVector(Bs,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class go{constructor(e=new le(1/0,1/0,1/0),t=new le(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,s=e.count;t<s;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const s=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const l=s.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let u=0,d=l.count;u<d;u++)e.isMesh===!0?e.getVertexPosition(u,vi):vi.fromBufferAttribute(l,u),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bl.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),bl.copy(s.boundingBox)),bl.applyMatrix4(e.matrixWorld),this.union(bl)}const o=e.children;for(let l=0,u=o.length;l<u;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,s;return e.normal.x>0?(t=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),t<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ka),Rl.subVectors(this.max,Ka),zs.subVectors(e.a,Ka),Hs.subVectors(e.b,Ka),Gs.subVectors(e.c,Ka),!Dd(h1,zs,Hs,Gs,Rl)))return!1;br.subVectors(Hs,zs),Rr.subVectors(Gs,Hs),Kr.subVectors(zs,Gs);let t=[0,-br.z,br.y,0,-Rr.z,Rr.y,0,-Kr.z,Kr.y,br.z,0,-br.x,Rr.z,0,-Rr.x,Kr.z,0,-Kr.x,-br.y,br.x,0,-Rr.y,Rr.x,0,-Kr.y,Kr.x,0];return Dd(t,zs,Hs,Gs,Rl)?(Cl.crossVectors(br,Rr),t=[Cl.x,Cl.y,Cl.z],Dd(t,zs,Hs,Gs,Rl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ji=[new le,new le,new le,new le,new le,new le,new le,new le],vi=new le,bl=new go,zs=new le,Hs=new le,Gs=new le,br=new le,Rr=new le,Kr=new le,Ka=new le,Rl=new le,Cl=new le,Zr=new le,h1=[1,0,0,0,1,0,0,0,1];function Dd(r,e,t,s,o){for(let l=0,u=r.length-3;l<=u;l+=3){Zr.fromArray(r,l);const d=o.x*Math.abs(Zr.x)+o.y*Math.abs(Zr.y)+o.z*Math.abs(Zr.z),h=e.dot(Zr),p=t.dot(Zr),g=s.dot(Zr);if(Math.max(-Math.max(h,p,g),Math.min(h,p,g))>d)return!1}return!0}const cn=new le,Nl=new It;let p1=0;class Mi extends ls{constructor(e,t,s=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:p1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=s,this.usage=Xx,this.updateRanges=[],this.gpuType=Si,this.version=0,this._normalizationScale=e!==void 0?Yf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,s){e*=this.itemSize,s*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[s+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,s=this.count;t<s;t++)Nl.fromBufferAttribute(this,t),Nl.applyMatrix3(e),this.setXY(t,Nl.x,Nl.y);else if(this.itemSize===3)for(let t=0,s=this.count;t<s;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,s=this.count;t<s;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,s=this.count;t<s;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,s=this.count;t<s;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let s=this.array[e*this.itemSize+t];return this.normalized&&(s=this._denormalize(s)),s}setComponent(e,t,s){return this.normalized&&(s=this._normalize(s)),this.array[e*this.itemSize+t]=s,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=s,this}setXYZ(e,t,s,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),s=this._normalize(s),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=o,this}setXYZW(e,t,s,o,l){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),s=this._normalize(s),o=this._normalize(o),l=this._normalize(l)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zx(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jx(e,this.array)}}class Fg extends Mi{constructor(e,t,s){super(new Uint16Array(e),t,s)}}class kg extends Mi{constructor(e,t,s){super(new Uint32Array(e),t,s)}}class Ei extends Mi{constructor(e,t,s){super(new Float32Array(e),t,s)}}const m1=new go,Za=new le,Id=new le;class _o{constructor(e=new le,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const s=this.center;t!==void 0?s.copy(t):m1.setFromPoints(e).getCenter(s);let o=0;for(let l=0,u=e.length;l<u;l++)o=Math.max(o,s.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const s=this.center.distanceToSquared(e);return t.copy(e),s>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Za.subVectors(e,this.center);const t=Za.lengthSq();if(t>this.radius*this.radius){const s=Math.sqrt(t),o=(s-this.radius)*.5;this.center.addScaledVector(Za,o/s),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Id.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Za.copy(e.center).add(Id)),this.expandByPoint(Za.copy(e.center).sub(Id))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let g1=0;const ii=new Qt,Ud=new wi,Vs=new le,Yn=new go,Ja=new go,Di=new le,Pl=new le,Ll=new le;class ai extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:g1++}),this.uuid=mo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jx(e)?kg:Fg)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,s=0){this.groups.push({start:e,count:t,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const l=new gt().getNormalMatrix(e);s.applyNormalMatrix(l),s.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,s){return ii.makeTranslation(e,t,s),this.applyMatrix4(ii),this}scale(e,t,s){return ii.makeScale(e,t,s),this.applyMatrix4(ii),this}lookAt(e){return Ud.lookAt(e),Ud.updateMatrix(),this.applyMatrix4(Ud.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const s=[];for(let o=0,l=e.length;o<l;o++){const u=e[o];s.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Ei(s,3))}else{const s=Math.min(e.length,t.count);for(let o=0;o<s;o++){const l=e[o];t.setXYZ(o,l.x,l.y,l.z||0)}e.length>t.count&&ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new go);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new le(-1/0,-1/0,-1/0),new le(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const l=t[s];Yn.setFromBufferAttribute(l),this.morphTargetsRelative?(Pl.addVectors(this.boundingBox.min,Yn.min),Ll.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(Pl),this.boundingBox.expandByPoint(Ll)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _o);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new le,1/0);return}if(e){const s=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const d=t[l];Ja.setFromBufferAttribute(d),this.morphTargetsRelative?(Pl.addVectors(Yn.min,Ja.min),Ll.addVectors(Yn.max,Ja.max),Yn.expandByPoint(Pl),Yn.expandByPoint(Ll)):(Yn.expandByPoint(Ja.min),Yn.expandByPoint(Ja.max))}Yn.getCenter(s);let o=0;for(let l=0,u=e.count;l<u;l++)Di.fromBufferAttribute(e,l),o=Math.max(o,s.distanceToSquared(Di));if(t)for(let l=0,u=t.length;l<u;l++){const d=t[l],h=this.morphTargetsRelative;for(let p=0,g=d.count;p<g;p++)Di.fromBufferAttribute(d,p),h&&(Vs.fromBufferAttribute(e,p),Di.add(Vs)),o=Math.max(o,s.distanceToSquared(Di))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=t.position,o=t.normal,l=t.uv;let u=this.getAttribute("tangent");(u===void 0||u.count!==s.count)&&(u=new Mi(new Float32Array(4*s.count),4),this.setAttribute("tangent",u));const d=[],h=[],p=new Uint8Array(s.count);for(let z=0;z<s.count;z++)d[z]=new le,h[z]=new le;const g=new le,y=new le,x=new le,w=new It,E=new It,T=new It,v=new le,S=new le;function P(z,I,X){p[z]=p[I]=p[X]=1,g.fromBufferAttribute(s,z),y.fromBufferAttribute(s,I),x.fromBufferAttribute(s,X),w.fromBufferAttribute(l,z),E.fromBufferAttribute(l,I),T.fromBufferAttribute(l,X),y.sub(g),x.sub(g),E.sub(w),T.sub(w);const te=1/(E.x*T.y-T.x*E.y);isFinite(te)&&(v.copy(y).multiplyScalar(T.y).addScaledVector(x,-E.y).multiplyScalar(te),S.copy(x).multiplyScalar(E.x).addScaledVector(y,-T.x).multiplyScalar(te),d[z].add(v),d[I].add(v),d[X].add(v),h[z].add(S),h[I].add(S),h[X].add(S))}let U=this.groups;U.length===0&&(U=[{start:0,count:e.count}]);for(let z=0,I=U.length;z<I;++z){const X=U[z],te=X.start,G=X.count;for(let se=te,re=Math.min(e.count,te+G);se<re;se+=3)P(e.getX(se+0),e.getX(se+1),e.getX(se+2))}const D=new le,O=new le,N=new le,_=new le;function C(z){N.fromBufferAttribute(o,z),_.copy(N);const I=d[z];D.copy(I),D.sub(N.multiplyScalar(N.dot(I))).normalize(),D.lengthSq()===0&&(Math.abs(_.x)<.9?D.set(1,0,0):D.set(0,1,0),D.crossVectors(_,D).normalize()),O.crossVectors(_,I);const te=O.dot(h[z])<0?-1:1;u.setXYZW(z,D.x,D.y,D.z,te)}for(let z=0,I=s.count;z<I;++z)p[z]&&C(z);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==t.count)s=new Mi(new Float32Array(t.count*3),3),this.setAttribute("normal",s);else for(let x=0,w=s.count;x<w;x++)s.setXYZ(x,0,0,0);const o=new le,l=new le,u=new le,d=new le,h=new le,p=new le,g=new le,y=new le;if(e)for(let x=0,w=e.count;x<w;x+=3){const E=e.getX(x+0),T=e.getX(x+1),v=e.getX(x+2);o.fromBufferAttribute(t,E),l.fromBufferAttribute(t,T),u.fromBufferAttribute(t,v),g.subVectors(u,l),y.subVectors(o,l),g.cross(y),d.fromBufferAttribute(s,E),h.fromBufferAttribute(s,T),p.fromBufferAttribute(s,v),d.add(g),h.add(g),p.add(g),s.setXYZ(E,d.x,d.y,d.z),s.setXYZ(T,h.x,h.y,h.z),s.setXYZ(v,p.x,p.y,p.z)}else for(let x=0,w=t.count;x<w;x+=3)o.fromBufferAttribute(t,x+0),l.fromBufferAttribute(t,x+1),u.fromBufferAttribute(t,x+2),g.subVectors(u,l),y.subVectors(o,l),g.cross(y),s.setXYZ(x+0,g.x,g.y,g.z),s.setXYZ(x+1,g.x,g.y,g.z),s.setXYZ(x+2,g.x,g.y,g.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,s=e.count;t<s;t++)Di.fromBufferAttribute(e,t),Di.normalize(),e.setXYZ(t,Di.x,Di.y,Di.z)}toNonIndexed(){function e(d,h){const p=d.array,g=d.itemSize,y=d.normalized,x=new p.constructor(h.length*g);let w=0,E=0;for(let T=0,v=h.length;T<v;T++){d.isInterleavedBufferAttribute?w=h[T]*d.data.stride+d.offset:w=h[T]*g;for(let S=0;S<g;S++)x[E++]=p[w++]}return new Mi(x,g,y)}if(this.index===null)return ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ai,s=this.index.array,o=this.attributes;for(const d in o){const h=o[d],p=e(h,s);t.setAttribute(d,p)}const l=this.morphAttributes;for(const d in l){const h=[],p=l[d];for(let g=0,y=p.length;g<y;g++){const x=p[g],w=e(x,s);h.push(w)}t.morphAttributes[d]=h}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let d=0,h=u.length;d<h;d++){const p=u[d];t.addGroup(p.start,p.count,p.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const h=this.parameters;for(const p in h)h[p]!==void 0&&(e[p]=h[p]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const s=this.attributes;for(const h in s){const p=s[h];e.data.attributes[h]=p.toJSON(e.data)}const o={};let l=!1;for(const h in this.morphAttributes){const p=this.morphAttributes[h],g=[];for(let y=0,x=p.length;y<x;y++){const w=p[y];g.push(w.toJSON(e.data))}g.length>0&&(o[h]=g,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const o=e.attributes;for(const p in o){const g=o[p];this.setAttribute(p,g.clone(t))}const l=e.morphAttributes;for(const p in l){const g=[],y=l[p];for(let x=0,w=y.length;x<w;x++)g.push(y[x].clone(t));this.morphAttributes[p]=g}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let p=0,g=u.length;p<g;p++){const y=u[p];this.addGroup(y.start,y.count,y.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Fd=new le,_1=new le,v1=new gt;class Pr{constructor(e=new le(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,s,o){return this.normal.set(e,t,s),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,s){const o=Fd.subVectors(s,t).cross(_1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,s=!0){const o=e.delta(Fd),l=this.normal.dot(o);if(l===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/l;return s===!0&&(u<0||u>1)?null:t.copy(e.start).addScaledVector(o,u)}intersectsLine(e){const t=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return t<0&&s>0||s<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const s=t||v1.getNormalMatrix(e),o=this.coplanarPoint(Fd).applyMatrix4(e),l=this.normal.applyMatrix3(s).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let x1=0;class ua extends ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:x1++}),this.uuid=mo(),this.name="",this.type="Material",this.blending=uo,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dg,this.blendDst=fg,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=ho,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pd,this.stencilZFail=pd,this.stencilZPass=pd,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const s=e[t];if(s===void 0){ft(`Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){ft(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(s):o&&o.isVector2&&s&&s.isVector2||o&&o.isEuler&&s&&s.isEuler||o&&o.isVector3&&s&&s.isVector3?o.copy(s):this[t]=s}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(l=>l.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function o(l){const u=[];for(const d in l){const h=l[d];delete h.metadata,u.push(h)}return u}if(t){const l=o(e.textures),u=o(e.images);l.length>0&&(s.textures=l),u.length>0&&(s.images=u)}return s}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Dt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(s=>new Pr().fromJSON(s))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new It().fromArray(s)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new It().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let s=null;if(t!==null){const o=t.length;s=new Array(o);for(let l=0;l!==o;++l)s[l]=t[l].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Qi=new le,kd=new le,Dl=new le,Il=new le;class Zf{constructor(e=new le,t=new le(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const s=t.dot(this.direction);return s<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,t),Qi.distanceToSquared(e))}distanceSqToSegment(e,t,s,o){kd.copy(e).add(t).multiplyScalar(.5),Dl.copy(t).sub(e).normalize(),Il.copy(this.origin).sub(kd);const l=e.distanceTo(t)*.5,u=-this.direction.dot(Dl),d=Il.dot(this.direction),h=-Il.dot(Dl),p=Il.lengthSq(),g=Math.abs(1-u*u);let y,x,w,E;if(g>0)if(y=u*h-d,x=u*d-h,E=l*g,y>=0)if(x>=-E)if(x<=E){const T=1/g;y*=T,x*=T,w=y*(y+u*x+2*d)+x*(u*y+x+2*h)+p}else x=l,y=Math.max(0,-(u*x+d)),w=-y*y+x*(x+2*h)+p;else x=-l,y=Math.max(0,-(u*x+d)),w=-y*y+x*(x+2*h)+p;else x<=-E?(y=Math.max(0,-(-u*l+d)),x=y>0?-l:Math.min(Math.max(-l,-h),l),w=-y*y+x*(x+2*h)+p):x<=E?(y=0,x=Math.min(Math.max(-l,-h),l),w=x*(x+2*h)+p):(y=Math.max(0,-(u*l+d)),x=y>0?l:Math.min(Math.max(-l,-h),l),w=-y*y+x*(x+2*h)+p);else x=u>0?-l:l,y=Math.max(0,-(u*x+d)),w=-y*y+x*(x+2*h)+p;return s&&s.copy(this.origin).addScaledVector(this.direction,y),o&&o.copy(kd).addScaledVector(Dl,x),w}intersectSphere(e,t){if(e.radius<0)return null;Qi.subVectors(e.center,this.origin);const s=Qi.dot(this.direction),o=Qi.dot(Qi)-s*s,l=e.radius*e.radius;if(o>l)return null;const u=Math.sqrt(l-o),d=s-u,h=s+u;return h<0?null:d<0?this.at(h,t):this.at(d,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/t;return s>=0?s:null}intersectPlane(e,t){const s=this.distanceToPlane(e);return s===null?null:this.at(s,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let s,o,l,u,d,h;const p=1/this.direction.x,g=1/this.direction.y,y=1/this.direction.z,x=this.origin;return p>=0?(s=(e.min.x-x.x)*p,o=(e.max.x-x.x)*p):(s=(e.max.x-x.x)*p,o=(e.min.x-x.x)*p),g>=0?(l=(e.min.y-x.y)*g,u=(e.max.y-x.y)*g):(l=(e.max.y-x.y)*g,u=(e.min.y-x.y)*g),s>u||l>o||((l>s||isNaN(s))&&(s=l),(u<o||isNaN(o))&&(o=u),y>=0?(d=(e.min.z-x.z)*y,h=(e.max.z-x.z)*y):(d=(e.max.z-x.z)*y,h=(e.min.z-x.z)*y),s>h||d>o)||((d>s||s!==s)&&(s=d),(h<o||o!==o)&&(o=h),o<0)?null:this.at(s>=0?s:o,t)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,t,s,o,l){const u=this.origin,d=this.direction,h=d.x,p=d.y,g=d.z,y=e.x-u.x,x=e.y-u.y,w=e.z-u.z,E=t.x-u.x,T=t.y-u.y,v=t.z-u.z,S=s.x-u.x,P=s.y-u.y,U=s.z-u.z,D=Math.abs(h),O=Math.abs(p),N=Math.abs(g);let _,C,z,I,X,te,G,se,re,de,Y,$;if(D>=O&&D>=N?(z=h,te=y,re=E,$=S,h>=0?(_=p,C=g,I=x,X=w,G=T,se=v,de=P,Y=U):(_=g,C=p,I=w,X=x,G=v,se=T,de=U,Y=P)):O>=N?(z=p,te=x,re=T,$=P,p>=0?(_=g,C=h,I=w,X=y,G=v,se=E,de=U,Y=S):(_=h,C=g,I=y,X=w,G=E,se=v,de=S,Y=U)):(z=g,te=w,re=v,$=U,g>=0?(_=h,C=p,I=y,X=x,G=E,se=T,de=S,Y=P):(_=p,C=h,I=x,X=y,G=T,se=E,de=P,Y=S)),z===0)return null;const K=_/z,Q=C/z,F=1/z,H=I-K*te,De=X-Q*te,j=G-K*re,ue=se-Q*re,_e=de-K*$,be=Y-Q*$,ve=_e*ue-be*j,Ve=H*be-De*_e,ct=j*De-ue*H;if(o){if(ve<0||Ve<0||ct<0)return null}else if((ve<0||Ve<0||ct<0)&&(ve>0||Ve>0||ct>0))return null;const He=ve+Ve+ct;if(He===0)return null;const rt=F*(ve*te+Ve*re+ct*$);return(He>0?rt<0:rt>0)?null:this.at(rt/He,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class S1 extends ua{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ss,this.combine=hg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Qm=new Qt,Jr=new Zf,Ul=new _o,e0=new le,Fl=new le,kl=new le,Ol=new le,t0=new le,n0=new le,i0=new le,Bl=new It,zl=new It,Hl=new It,Od=new an,Gl=new an,r0=new le,Vl=new le;class as extends wi{constructor(e=new ai,t=new S1){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){const o=t[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,s){const o=this.geometry,l=o.attributes[e],u=o.morphAttributes[e],d=o.morphTargetsRelative;s.fromBufferAttribute(l,t);const h=this.morphTargetInfluences;if(u&&h){Gl.setScalar(0);for(let p=0,g=u.length;p<g;p++){const y=h[p];y!==0&&(Od.fromBufferAttribute(u[p],t),d?Gl.addScaledVector(Od,y):Gl.addScaledVector(Od.sub(s),y))}s.add(Gl)}return s}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const s=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Ul.copy(s.boundingSphere),Ul.applyMatrix4(l),Jr.copy(e.ray).recast(e.near),!(Ul.containsPoint(Jr.origin)===!1&&(Jr.intersectSphere(Ul,e0)===null||Jr.origin.distanceToSquared(e0)>(e.far-e.near)**2))&&(Qm.copy(l).invert(),Jr.copy(e.ray).applyMatrix4(Qm),!(s.boundingBox!==null&&Jr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,t,Jr)))}_computeIntersections(e,t,s){let o;const l=this.geometry,u=this.material,d=l.index,h=l.attributes.position,p=l.attributes.uv,g=l.attributes.uv1,y=l.attributes.normal,x=l.groups,w=l.drawRange;if(d!==null)if(Array.isArray(u))for(let E=0,T=x.length;E<T;E++){const v=x[E],S=u[v.materialIndex],P=Math.max(v.start,w.start),U=Math.min(d.count,Math.min(v.start+v.count,w.start+w.count));for(let D=P,O=U;D<O;D+=3){const N=d.getX(D),_=d.getX(D+1),C=d.getX(D+2);o=Wl(this,S,e,s,p,g,y,N,_,C),o&&(o.faceIndex=Math.floor(D/3),o.face.materialIndex=v.materialIndex,t.push(o))}}else{const E=Math.max(0,w.start),T=Math.min(d.count,w.start+w.count);for(let v=E,S=T;v<S;v+=3){const P=d.getX(v),U=d.getX(v+1),D=d.getX(v+2);o=Wl(this,u,e,s,p,g,y,P,U,D),o&&(o.faceIndex=Math.floor(v/3),t.push(o))}}else if(h!==void 0)if(Array.isArray(u))for(let E=0,T=x.length;E<T;E++){const v=x[E],S=u[v.materialIndex],P=Math.max(v.start,w.start),U=Math.min(h.count,Math.min(v.start+v.count,w.start+w.count));for(let D=P,O=U;D<O;D+=3){const N=D,_=D+1,C=D+2;o=Wl(this,S,e,s,p,g,y,N,_,C),o&&(o.faceIndex=Math.floor(D/3),o.face.materialIndex=v.materialIndex,t.push(o))}}else{const E=Math.max(0,w.start),T=Math.min(h.count,w.start+w.count);for(let v=E,S=T;v<S;v+=3){const P=v,U=v+1,D=v+2;o=Wl(this,u,e,s,p,g,y,P,U,D),o&&(o.faceIndex=Math.floor(v/3),t.push(o))}}}}function y1(r,e,t,s,o,l,u,d){let h;if(e.side===Vn?h=s.intersectTriangle(u,l,o,!0,d):h=s.intersectTriangle(o,l,u,e.side===ns,d),h===null)return null;Vl.copy(d),Vl.applyMatrix4(r.matrixWorld);const p=t.ray.origin.distanceTo(Vl);return p<t.near||p>t.far?null:{distance:p,point:Vl.clone(),object:r}}function Wl(r,e,t,s,o,l,u,d,h,p){r.getVertexAttribute("position",d,Fl),r.getVertexAttribute("position",h,kl),r.getVertexAttribute("position",p,Ol);const g=y1(r,e,t,s,Fl,kl,Ol,r0);if(g){const y=new le;Dr.getBarycoord(r0,Fl,kl,Ol,y),o&&(r.getVertexAttribute("uv",d,Bl),r.getVertexAttribute("uv",h,zl),r.getVertexAttribute("uv",p,Hl),g.uv=new It().addScaledVector(Bl,y.x).addScaledVector(zl,y.y).addScaledVector(Hl,y.z)),l&&(r.getVertexAttribute("uv1",d,Bl),r.getVertexAttribute("uv1",h,zl),r.getVertexAttribute("uv1",p,Hl),g.uv1=new It().addScaledVector(Bl,y.x).addScaledVector(zl,y.y).addScaledVector(Hl,y.z)),u&&(r.getVertexAttribute("normal",d,t0),r.getVertexAttribute("normal",h,n0),r.getVertexAttribute("normal",p,i0),g.normal=new le().addScaledVector(t0,y.x).addScaledVector(n0,y.y).addScaledVector(i0,y.z),g.normal.dot(s.direction)>0&&g.normal.multiplyScalar(-1));const x={a:d,b:h,c:p,normal:new le,materialIndex:0};Dr.getNormal(Fl,kl,Ol,x.normal),g.face=x,g.barycoord=y}return g}class M1 extends Pn{constructor(e=null,t=1,s=1,o,l,u,d,h,p=sn,g=sn,y,x){super(null,u,d,h,p,g,o,l,y,x),this.isDataTexture=!0,this.image={data:e,width:t,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Qr=new _o,E1=new It(.5,.5),Xl=new le;class yc{constructor(e=new Pr,t=new Pr,s=new Pr,o=new Pr,l=new Pr,u=new Pr){this.planes=[e,t,s,o,l,u]}set(e,t,s,o,l,u){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(s),d[3].copy(o),d[4].copy(l),d[5].copy(u),this}copy(e){const t=this.planes;for(let s=0;s<6;s++)t[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,t=yi,s=!1){const o=this.planes,l=e.elements,u=l[0],d=l[1],h=l[2],p=l[3],g=l[4],y=l[5],x=l[6],w=l[7],E=l[8],T=l[9],v=l[10],S=l[11],P=l[12],U=l[13],D=l[14],O=l[15];if(o[0].setComponents(p-u,w-g,S-E,O-P).normalize(),o[1].setComponents(p+u,w+g,S+E,O+P).normalize(),o[2].setComponents(p+d,w+y,S+T,O+U).normalize(),o[3].setComponents(p-d,w-y,S-T,O-U).normalize(),s)o[4].setComponents(h,x,v,D).normalize(),o[5].setComponents(p-h,w-x,S-v,O-D).normalize();else if(o[4].setComponents(p-h,w-x,S-v,O-D).normalize(),t===yi)o[5].setComponents(p+h,w+x,S+v,O+D).normalize();else if(t===xc)o[5].setComponents(h,x,v,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qr)}intersectsSprite(e){Qr.center.set(0,0,0);const t=E1.distanceTo(e.center);return Qr.radius=.7071067811865476+t,Qr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qr)}intersectsSphere(e){const t=this.planes,s=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(s)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let s=0;s<6;s++){const o=t[s];if(Xl.x=o.normal.x>0?e.max.x:e.min.x,Xl.y=o.normal.y>0?e.max.y:e.min.y,Xl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Xl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let s=0;s<6;s++)if(t[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const s0=new Qt;class Jf{constructor(){this.coordinateSystem=yi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,s=this._frustums;for(let o=0;o<t.length;o++){const l=t[o];s0.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),s[o]===void 0&&(s[o]=new yc),s[o].setFromProjectionMatrix(s0,l.coordinateSystem,l.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let s=0;s<this._count;s++)if(t[s].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let s=0;s<this._count;s++)if(t[s].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let s=0;s<this._count;s++)if(t[s].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let s=0;s<this._count;s++)if(t[s].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let s=0;s<this._count;s++)if(t[s].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,s=e._frustums;for(let o=0;o<e._count;o++)t[o]===void 0&&(t[o]=new yc),t[o].copy(s[o]);return this._count=e._count,this}clone(){return new Jf().copy(this)}}class Og extends ua{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Mc=new le,Ec=new le,a0=new Qt,Qa=new Zf,jl=new _o,Bd=new le,o0=new le;class w1 extends wi{constructor(e=new ai,t=new Og){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,s=[0];for(let o=1,l=t.count;o<l;o++)Mc.fromBufferAttribute(t,o-1),Ec.fromBufferAttribute(t,o),s[o]=s[o-1],s[o]+=Mc.distanceTo(Ec);e.setAttribute("lineDistance",new Ei(s,1))}else ft("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const s=this.geometry,o=this.matrixWorld,l=e.params.Line.threshold,u=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),jl.copy(s.boundingSphere),jl.applyMatrix4(o),jl.radius+=l,e.ray.intersectsSphere(jl)===!1)return;a0.copy(o).invert(),Qa.copy(e.ray).applyMatrix4(a0);const d=l/o.getMaxScaleOnAxis(),h=d*d,p=this.isLineSegments?2:1,g=s.index,x=s.attributes.position;if(g!==null){const w=Math.max(0,u.start),E=Math.min(g.count,u.start+u.count);for(let T=w,v=E-1;T<v;T+=p){const S=g.getX(T),P=g.getX(T+1),U=$l(this,e,Qa,h,S,P,T);U&&t.push(U)}if(this.isLineLoop){const T=g.getX(E-1),v=g.getX(w),S=$l(this,e,Qa,h,T,v,E-1);S&&t.push(S)}}else{const w=Math.max(0,u.start),E=Math.min(x.count,u.start+u.count);for(let T=w,v=E-1;T<v;T+=p){const S=$l(this,e,Qa,h,T,T+1,T);S&&t.push(S)}if(this.isLineLoop){const T=$l(this,e,Qa,h,E-1,w,E-1);T&&t.push(T)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){const o=t[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function $l(r,e,t,s,o,l,u){const d=r.geometry.attributes.position;if(Mc.fromBufferAttribute(d,o),Ec.fromBufferAttribute(d,l),t.distanceSqToSegment(Mc,Ec,Bd,o0)>s)return;Bd.applyMatrix4(r.matrixWorld);const p=e.ray.origin.distanceTo(Bd);if(!(p<e.near||p>e.far))return{distance:p,point:o0.clone().applyMatrix4(r.matrixWorld),index:u,face:null,faceIndex:null,barycoord:null,object:r}}const l0=new le,c0=new le;class T1 extends w1{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,s=[];for(let o=0,l=t.count;o<l;o+=2)l0.fromBufferAttribute(t,o),c0.fromBufferAttribute(t,o+1),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+l0.distanceTo(c0);e.setAttribute("lineDistance",new Ei(s,1))}else ft("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ff extends ua{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const u0=new Qt,kf=new Zf,ql=new _o,Yl=new le;class d0 extends wi{constructor(e=new ai,t=new Ff){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const s=this.geometry,o=this.matrixWorld,l=e.params.Points.threshold,u=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),ql.copy(s.boundingSphere),ql.applyMatrix4(o),ql.radius+=l,e.ray.intersectsSphere(ql)===!1)return;u0.copy(o).invert(),kf.copy(e.ray).applyMatrix4(u0);const d=l/o.getMaxScaleOnAxis(),h=d*d,p=s.index,y=s.attributes.position;if(p!==null){const x=Math.max(0,u.start),w=Math.min(p.count,u.start+u.count);for(let E=x,T=w;E<T;E++){const v=p.getX(E);Yl.fromBufferAttribute(y,v),f0(Yl,v,h,o,e,t,this)}}else{const x=Math.max(0,u.start),w=Math.min(y.count,u.start+u.count);for(let E=x,T=w;E<T;E++)Yl.fromBufferAttribute(y,E),f0(Yl,E,h,o,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){const o=t[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function f0(r,e,t,s,o,l,u){const d=kf.distanceSqToPoint(r);if(d<t){const h=new le;kf.closestPointToPoint(r,h),h.applyMatrix4(s);const p=o.ray.origin.distanceTo(h);if(p<o.near||p>o.far)return;l.push({distance:p,distanceToRay:Math.sqrt(d),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:u})}}class Bg extends Pn{constructor(e=[],t=Ir,s,o,l,u,d,h,p,g){super(e,t,s,o,l,u,d,h,p,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class A1 extends Pn{constructor(e,t,s,o,l,u,d,h,p){super(e,t,s,o,l,u,d,h,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class sa extends Pn{constructor(e,t,s=Bi,o,l,u,d=sn,h=sn,p,g=or,y=1){if(g!==or&&g!==nr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:e,height:t,depth:y};super(x,o,l,u,d,h,g,s,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Kf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class zg extends sa{constructor(e,t=Bi,s=Ir,o,l,u=sn,d=sn,h,p=or){const g={width:e,height:e,depth:1},y=[g,g,g,g,g,g];super(e,e,t,s,o,l,u,d,h,p),this.image=y,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Hg extends Pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class vo extends ai{constructor(e=1,t=1,s=1,o=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:s,widthSegments:o,heightSegments:l,depthSegments:u};const d=this;o=Math.floor(o),l=Math.floor(l),u=Math.floor(u);const h=[],p=[],g=[],y=[];let x=0,w=0;E("z","y","x",-1,-1,s,t,e,u,l,0),E("z","y","x",1,-1,s,t,-e,u,l,1),E("x","z","y",1,1,e,s,t,o,u,2),E("x","z","y",1,-1,e,s,-t,o,u,3),E("x","y","z",1,-1,e,t,s,o,l,4),E("x","y","z",-1,-1,e,t,-s,o,l,5),this.setIndex(h),this.setAttribute("position",new Ei(p,3)),this.setAttribute("normal",new Ei(g,3)),this.setAttribute("uv",new Ei(y,2));function E(T,v,S,P,U,D,O,N,_,C,z){const I=D/_,X=O/C,te=D/2,G=O/2,se=N/2,re=_+1,de=C+1;let Y=0,$=0;const K=new le;for(let Q=0;Q<de;Q++){const F=Q*X-G;for(let H=0;H<re;H++){const De=H*I-te;K[T]=De*P,K[v]=F*U,K[S]=se,p.push(K.x,K.y,K.z),K[T]=0,K[v]=0,K[S]=N>0?1:-1,g.push(K.x,K.y,K.z),y.push(H/_),y.push(1-Q/C),Y+=1}}for(let Q=0;Q<C;Q++)for(let F=0;F<_;F++){const H=x+F+re*Q,De=x+F+re*(Q+1),j=x+(F+1)+re*(Q+1),ue=x+(F+1)+re*Q;h.push(H,De,ue),h.push(De,j,ue),$+=6}d.addGroup(w,$,z),w+=$,x+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class bc extends ai{constructor(e=1,t=1,s=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:s,heightSegments:o};const l=e/2,u=t/2,d=Math.floor(s),h=Math.floor(o),p=d+1,g=h+1,y=e/d,x=t/h,w=[],E=[],T=[],v=[];for(let S=0;S<g;S++){const P=S*x-u;for(let U=0;U<p;U++){const D=U*y-l;E.push(D,-P,0),T.push(0,0,1),v.push(U/d),v.push(1-S/h)}}for(let S=0;S<h;S++)for(let P=0;P<d;P++){const U=P+p*S,D=P+p*(S+1),O=P+1+p*(S+1),N=P+1+p*S;w.push(U,D,N),w.push(D,O,N)}this.setIndex(w),this.setAttribute("position",new Ei(E,3)),this.setAttribute("normal",new Ei(T,3)),this.setAttribute("uv",new Ei(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bc(e.width,e.height,e.widthSegments,e.heightSegments)}}function aa(r){const e={};for(const t in r){e[t]={};for(const s in r[t]){const o=r[t][s];if(h0(o))o.isRenderTargetTexture?(ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][s]=null):e[t][s]=o.clone();else if(Array.isArray(o))if(h0(o[0])){const l=[];for(let u=0,d=o.length;u<d;u++)l[u]=o[u].clone();e[t][s]=l}else e[t][s]=o.slice();else e[t][s]=o}}return e}function In(r){const e={};for(let t=0;t<r.length;t++){const s=aa(r[t]);for(const o in s)e[o]=s[o]}return e}function h0(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function b1(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Gg(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}const R1={clone:aa,merge:In};var C1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,N1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class os extends ua{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=C1,this.fragmentShader=N1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=aa(e.uniforms),this.uniformsGroups=b1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const s={};for(const o in this.extensions)this.extensions[o]===!0&&(s[o]=!0);return Object.keys(s).length>0&&(t.extensions=s),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const s in e.uniforms){const o=e.uniforms[s];switch(this.uniforms[s]={},o.type){case"t":this.uniforms[s].value=t[o.value]||null;break;case"c":this.uniforms[s].value=new Dt().setHex(o.value);break;case"v2":this.uniforms[s].value=new It().fromArray(o.value);break;case"v3":this.uniforms[s].value=new le().fromArray(o.value);break;case"v4":this.uniforms[s].value=new an().fromArray(o.value);break;case"m3":this.uniforms[s].value=new gt().fromArray(o.value);break;case"m4":this.uniforms[s].value=new Qt().fromArray(o.value);break;default:this.uniforms[s].value=o.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const s in e.extensions)this.extensions[s]=e.extensions[s];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class P1 extends os{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class L1 extends ua{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class D1 extends ua{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Kl=new le,Zl=new ca,Ii=new le;class Vg extends wi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Kl,Zl,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kl,Zl,Ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,s=!1){const o=super.updateWorldMatrix(e,t,s);return this.matrixWorld.decompose(Kl,Zl,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kl,Zl,Ii.set(1,1,1)).invert(),o}clone(){return new this.constructor().copy(this)}}const Cr=new le,p0=new It,m0=new It;class xi extends Vg{constructor(e=50,t=1,s=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=If*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(md*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return If*2*Math.atan(Math.tan(md*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,s){Cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z),Cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z)}getViewSize(e,t){return this.getViewBounds(e,p0,m0),t.subVectors(m0,p0)}setViewOffset(e,t,s,o,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(md*.5*this.fov)/this.zoom,s=2*t,o=this.aspect*s,l=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const h=u.fullWidth,p=u.fullHeight;l+=u.offsetX*o/h,t-=u.offsetY*s/p,o*=u.width/h,s*=u.height/p}const d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class I1 extends Vg{constructor(e=-1,t=1,s=1,o=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=s,this.bottom=o,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,s,o,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=s-e,u=s+e,d=o+t,h=o-t;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=p*this.view.offsetX,u=l+p*this.view.width,d-=g*this.view.offsetY,h=d-g*this.view.height}this.projectionMatrix.makeOrthographic(l,u,d,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ws=-90,Xs=1;class Qf extends wi{constructor(e,t,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new xi(Ws,Xs,e,t);o.layers=this.layers,this.add(o);const l=new xi(Ws,Xs,e,t);l.layers=this.layers,this.add(l);const u=new xi(Ws,Xs,e,t);u.layers=this.layers,this.add(u);const d=new xi(Ws,Xs,e,t);d.layers=this.layers,this.add(d);const h=new xi(Ws,Xs,e,t);h.layers=this.layers,this.add(h);const p=new xi(Ws,Xs,e,t);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[s,o,l,u,d,h]=t;for(const p of t)this.remove(p);if(e===yi)s.up.set(0,1,0),s.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===xc)s.up.set(0,-1,0),s.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of t)this.add(p),p.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,d,h,p,g]=this.children,y=e.getRenderTarget(),x=e.getActiveCubeFace(),w=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const T=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(s,0,o),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(s,1,o),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(s,2,o),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(s,3,o),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(s,4,o),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),s.texture.mipmapsAutoUpdate=T,e.setRenderTarget(s,5,o),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,g),e.setRenderTarget(y,x,w),e.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class U1 extends xi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function g0(r,e,t,s){const o=F1(s);switch(t){case Ag:return r*e;case Rg:return r*e/o.components*o.byteLength;case jf:return r*e/o.components*o.byteLength;case rs:return r*e*2/o.components*o.byteLength;case $f:return r*e*2/o.components*o.byteLength;case bg:return r*e*3/o.components*o.byteLength;case ki:return r*e*4/o.components*o.byteLength;case qf:return r*e*4/o.components*o.byteLength;case ac:case oc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case lc:case cc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case sf:case of:return Math.max(r,16)*Math.max(e,8)/4;case rf:case af:return Math.max(r,8)*Math.max(e,8)/2;case lf:case cf:case df:case ff:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case uf:case mc:case hf:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case pf:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case mf:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case gf:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case _f:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case vf:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case xf:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Sf:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case yf:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Mf:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Ef:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case wf:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Tf:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Af:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case bf:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Rf:case Cf:case Nf:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Pf:case Lf:return Math.ceil(r/4)*Math.ceil(e/4)*8;case gc:case Df:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function F1(r){switch(r){case si:case Mg:return{byteLength:1,components:1};case po:case Eg:case zi:return{byteLength:2,components:1};case Wf:case Xf:return{byteLength:2,components:4};case Bi:case Vf:case Si:return{byteLength:4,components:1};case wg:case Tg:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gf}}));typeof window<"u"&&(window.__THREE__?ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gf);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Wg(){let r=null,e=!1,t=null,s=null;function o(l,u){s=r.requestAnimationFrame(o),t(l,u)}return{start:function(){e!==!0&&t!==null&&r!==null&&(s=r.requestAnimationFrame(o),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){r=l}}}function k1(r){const e=new WeakMap;function t(h,p){const g=h.array,y=h.usage,x=g.byteLength,w=r.createBuffer();r.bindBuffer(p,w),r.bufferData(p,g,y),h.onUploadCallback();let E;if(g instanceof Float32Array)E=r.FLOAT;else if(typeof Float16Array<"u"&&g instanceof Float16Array)E=r.HALF_FLOAT;else if(g instanceof Uint16Array)E=r.UNSIGNED_SHORT;else if(g instanceof Int16Array)E=r.SHORT;else if(g instanceof Uint32Array)E=r.UNSIGNED_INT;else if(g instanceof Int32Array)E=r.INT;else if(g instanceof Int8Array)E=r.BYTE;else if(g instanceof Uint8Array)E=r.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)E=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:w,type:E,bytesPerElement:g.BYTES_PER_ELEMENT,version:h.version,size:x}}function s(h,p,g){const y=p.array,x=p.updateRanges;if(r.bindBuffer(g,h),x.length===0)r.bufferSubData(g,0,y);else{x.sort(o);let w=0;for(let E=1;E<x.length;E++){const T=x[w],v=x[E];v.start<=T.start+T.count+1?T.count=Math.max(T.count,v.start+v.count-T.start):(++w,x[w]=v)}x.length=w+1;for(let E=0,T=x.length;E<T;E++){const v=x[E];r.bufferSubData(g,v.start*y.BYTES_PER_ELEMENT,y,v.start,v.count)}p.clearUpdateRanges()}p.onUploadCallback()}function o(h,p){return h.start-p.start}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function u(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=e.get(h);p&&(r.deleteBuffer(p.buffer),e.delete(h))}function d(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const y=e.get(h);(!y||y.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const g=e.get(h);if(g===void 0)e.set(h,t(h,p));else if(g.version<h.version){if(g.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(g.buffer,h,p),g.version=h.version}}return{get:l,remove:u,update:d}}var O1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,B1=`#ifdef USE_ALPHAHASH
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
#endif`,z1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,H1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,G1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,V1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,W1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,X1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,j1=`#ifdef USE_BATCHING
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
#endif`,$1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,q1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Y1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,K1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Z1=`#ifdef USE_IRIDESCENCE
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
#endif`,J1=`#ifdef USE_BUMPMAP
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
#endif`,Q1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,eS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,iS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,aS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,oS=`#define PI 3.141592653589793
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
} // validated`,lS=`vec3 transformedNormal = objectNormal;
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
#endif`,cS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hS="gl_FragColor = linearToOutputTexel( gl_FragColor );",pS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mS=`#ifdef USE_ENVMAP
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
#endif`,gS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_S=`#ifdef USE_ENVMAP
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
#endif`,vS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xS=`#ifdef USE_ENVMAP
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
#endif`,SS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,MS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ES=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wS=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,TS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,AS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,RS=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,CS=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,NS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,PS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,LS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,DS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,IS=`PhysicalMaterial material;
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
#endif`,US=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,FS=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,kS=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,OS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,BS=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,zS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,HS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,GS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,VS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,WS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,XS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$S=`#if defined( USE_POINTS_UV )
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
#endif`,qS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,YS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,KS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ZS=`#if defined( USE_MORPHCOLORS )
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
#endif`,JS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,QS=`#ifdef USE_MORPHTARGETS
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
#endif`,ey=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ty=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ny=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,iy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ry=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ay=`#ifdef USE_NORMALMAP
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
#endif`,oy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ly=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,py=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,my=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_y=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Sy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,My=`float getShadowMask() {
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
}`,Ey=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wy=`#ifdef USE_SKINNING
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
#endif`,Ty=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ay=`#ifdef USE_SKINNING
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
#endif`,by=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ry=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ny=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Py=`#ifdef USE_TRANSMISSION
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
#endif`,Ly=`#ifdef USE_TRANSMISSION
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
#endif`,Dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ky=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Oy=`uniform sampler2D t2D;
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
}`,By=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zy=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vy=`#include <common>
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
}`,Wy=`#if DEPTH_PACKING == 3200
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
}`,Xy=`#define DISTANCE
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
}`,jy=`#define DISTANCE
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
}`,$y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yy=`uniform float scale;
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
}`,Ky=`uniform vec3 diffuse;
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
}`,Zy=`#include <common>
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
}`,Jy=`uniform vec3 diffuse;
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
}`,Qy=`#define LAMBERT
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
}`,eM=`#define LAMBERT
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
}`,tM=`#define MATCAP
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
}`,nM=`#define MATCAP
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
}`,iM=`#define NORMAL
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
}`,rM=`#define NORMAL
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
}`,sM=`#define PHONG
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
}`,aM=`#define PHONG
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
}`,oM=`#define STANDARD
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
}`,lM=`#define STANDARD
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
}`,cM=`#define TOON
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
}`,uM=`#define TOON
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
}`,dM=`uniform float size;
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
}`,fM=`uniform vec3 diffuse;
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
}`,hM=`#include <common>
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
}`,pM=`uniform vec3 color;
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
}`,mM=`uniform float rotation;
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
}`,gM=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:O1,alphahash_pars_fragment:B1,alphamap_fragment:z1,alphamap_pars_fragment:H1,alphatest_fragment:G1,alphatest_pars_fragment:V1,aomap_fragment:W1,aomap_pars_fragment:X1,batching_pars_vertex:j1,batching_vertex:$1,begin_vertex:q1,beginnormal_vertex:Y1,bsdfs:K1,iridescence_fragment:Z1,bumpmap_pars_fragment:J1,clipping_planes_fragment:Q1,clipping_planes_pars_fragment:eS,clipping_planes_pars_vertex:tS,clipping_planes_vertex:nS,color_fragment:iS,color_pars_fragment:rS,color_pars_vertex:sS,color_vertex:aS,common:oS,defaultnormal_vertex:lS,displacementmap_pars_vertex:cS,displacementmap_vertex:uS,emissivemap_fragment:dS,emissivemap_pars_fragment:fS,colorspace_fragment:hS,colorspace_pars_fragment:pS,envmap_fragment:mS,envmap_common_pars_fragment:gS,envmap_pars_fragment:_S,envmap_pars_vertex:vS,envmap_physical_pars_fragment:CS,envmap_vertex:xS,fog_vertex:SS,fog_pars_vertex:yS,fog_fragment:MS,fog_pars_fragment:ES,gradientmap_pars_fragment:wS,lightmap_pars_fragment:TS,lights_lambert_fragment:AS,lights_lambert_pars_fragment:bS,lights_pars_begin:RS,lights_toon_fragment:NS,lights_toon_pars_fragment:PS,lights_phong_fragment:LS,lights_phong_pars_fragment:DS,lights_physical_fragment:IS,lights_physical_pars_fragment:US,lights_fragment_begin:FS,lights_fragment_maps:kS,lights_fragment_end:OS,lightprobes_pars_fragment:BS,logdepthbuf_fragment:zS,logdepthbuf_pars_fragment:HS,logdepthbuf_pars_vertex:GS,logdepthbuf_vertex:VS,map_fragment:WS,map_pars_fragment:XS,map_particle_fragment:jS,map_particle_pars_fragment:$S,metalnessmap_fragment:qS,metalnessmap_pars_fragment:YS,morphinstance_vertex:KS,morphcolor_vertex:ZS,morphnormal_vertex:JS,morphtarget_pars_vertex:QS,morphtarget_vertex:ey,normal_fragment_begin:ty,normal_fragment_maps:ny,normal_pars_fragment:iy,normal_pars_vertex:ry,normal_vertex:sy,normalmap_pars_fragment:ay,clearcoat_normal_fragment_begin:oy,clearcoat_normal_fragment_maps:ly,clearcoat_pars_fragment:cy,iridescence_pars_fragment:uy,opaque_fragment:dy,packing:fy,premultiplied_alpha_fragment:hy,project_vertex:py,dithering_fragment:my,dithering_pars_fragment:gy,roughnessmap_fragment:_y,roughnessmap_pars_fragment:vy,shadowmap_pars_fragment:xy,shadowmap_pars_vertex:Sy,shadowmap_vertex:yy,shadowmask_pars_fragment:My,skinbase_vertex:Ey,skinning_pars_vertex:wy,skinning_vertex:Ty,skinnormal_vertex:Ay,specularmap_fragment:by,specularmap_pars_fragment:Ry,tonemapping_fragment:Cy,tonemapping_pars_fragment:Ny,transmission_fragment:Py,transmission_pars_fragment:Ly,uv_pars_fragment:Dy,uv_pars_vertex:Iy,uv_vertex:Uy,worldpos_vertex:Fy,background_vert:ky,background_frag:Oy,backgroundCube_vert:By,backgroundCube_frag:zy,cube_vert:Hy,cube_frag:Gy,depth_vert:Vy,depth_frag:Wy,distance_vert:Xy,distance_frag:jy,equirect_vert:$y,equirect_frag:qy,linedashed_vert:Yy,linedashed_frag:Ky,meshbasic_vert:Zy,meshbasic_frag:Jy,meshlambert_vert:Qy,meshlambert_frag:eM,meshmatcap_vert:tM,meshmatcap_frag:nM,meshnormal_vert:iM,meshnormal_frag:rM,meshphong_vert:sM,meshphong_frag:aM,meshphysical_vert:oM,meshphysical_frag:lM,meshtoon_vert:cM,meshtoon_frag:uM,points_vert:dM,points_frag:fM,shadow_vert:hM,shadow_frag:pM,sprite_vert:mM,sprite_frag:gM};class eh extends Oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},o=[s,s,s,s,s,s];this.texture=new Bg(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new vo(5,5,5),l=new os({name:"CubemapFromEquirect",uniforms:aa(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Vn,blending:Qs});l.uniforms.tEquirect.value=t;const u=new as(o,l),d=t.minFilter;return t.minFilter===ia&&(t.minFilter=Gn),new Qf(1,10,this).update(e,u),t.minFilter=d,u.geometry.dispose(),u.material.dispose(),this}clear(e,t=!0,s=!0,o=!0){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,s,o);e.setRenderTarget(l)}}class Xg{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Qf(1,10,null),this._boxMesh=new as(new vo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let s;return e.mapping===Ir||e.mapping===is?(this._cubemapMaterial===null&&(this._cubemapMaterial=v0(this._name)),s=this._cubemapMaterial,s.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_0(this._name)),s=this._equirectMaterial),s.uniforms.envMap.value=e,this.render(t,0,s),t}render(e,t,s){const o=this._boxMesh,l=this._cubeCamera;o.material=s,l.renderTarget=e,l.activeMipmapLevel=t;const u=e.width>>t;e.viewport.set(0,0,u,u),l.update(this._renderer,o),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=v0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function wc(r,e,t){return new eh(r,{minFilter:ia,generateMipmaps:e,type:zi,colorSpace:_c,depthBuffer:t})}function da(r,e,t){return new os({name:r,uniforms:e,vertexShader:xt.cube_vert,fragmentShader:t,side:Vn,blending:Qs,depthTest:!1,depthWrite:!1})}function _0(r){return da(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function v0(r){return da(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const _M=256,x0=256,vM=512;class xM{constructor(e){this._cubeMapGenerator=new Xg(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,s=null){const o=t*9-1,l=(o<0?Math.max(o+1,0):Math.pow(2,o))/64,u=Math.min(Math.max(Uf(6/l),16),_M),d=Math.min(2*u,x0),h=2/d,p=2/u,g=Math.max(Math.sqrt(Math.max(l*l-p*p/3-h*h/6,0)),.25*p);s!==null&&s.width!==u&&(s.dispose(),s=null),s===null&&(s=wc(u,!1,!1),s.texture.minFilter=Gn);const y=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=SM());const x=this._blurMaterial.uniforms;return x.envMap.value=y.texture,x.falloff.value=-.5/(g*g),x.level.value=Math.log2(y.width/d),x.sourceSize.value=d,x.radius.value=u>16?Math.ceil(4*g/h):0,this._cubeMapGenerator.render(s,0,this._blurMaterial),s}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,o=e.mapping===Ir||e.mapping===is?t[0].width||t[0].image.width:t.width/8,l=Math.min(Math.max(Uf(o),x0),vM);return this._sourceTarget!==null&&this._sourceTarget.width!==l&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wc(l,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function SM(){return da("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const Ge={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gt}},envmap:{envMap:{value:null},envMapRotation:{value:new gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gt},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0},uvTransform:{value:new gt}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}}},Fi={basic:{uniforms:In([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:In([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Dt(0)},envMapIntensity:{value:1}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:In([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:In([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:In([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new Dt(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:In([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:In([Ge.points,Ge.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:In([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:In([Ge.common,Ge.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:In([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:In([Ge.sprite,Ge.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distance:{uniforms:In([Ge.common,Ge.displacementmap,{referencePosition:{value:new le},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distance_vert,fragmentShader:xt.distance_frag},shadow:{uniforms:In([Ge.lights,Ge.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};Fi.physical={uniforms:In([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gt},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gt},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gt},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gt},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gt},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};const Jl={r:0,b:0,g:0},yM=new Qt,jg=new gt;jg.set(-1,0,0,0,1,0,0,0,1);function MM(r,e,t,s,o,l){const u=new Dt(0);let d=o===!0?0:1,h,p,g=null,y=0,x=null,w=new WeakMap,E=null;function T(O){let N=O.isScene===!0?O.background:null;if(N&&N.isTexture){const _=N.mapping;(_===Ir||_===is||_===rc||_===sc)&&O.backgroundBlurriness>0&&N.isPMREMTexture===!1?N=v(O):N=e.get(N)}return N}function v(O){const N=O.background;let _=w.get(O);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},w.set(O,_));const C=O.backgroundBlurriness;if(_.texture!==N||_.version!==N.pmremVersion||_.blurriness!==C){const z=N.image;if(!(z&&(N.isCubeTexture===!0?z.length===6&&z.includes(void 0)===!1:z.height>0)))return null;E===null&&(E=new xM(r)),_.renderTarget=E.fromTexture(N,C,_.renderTarget),_.texture!==N&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),N.addEventListener("dispose",_.onTextureDispose),_.texture=N),_.version=N.pmremVersion,_.blurriness=C}return _.renderTarget.texture}function S(O){let N=!1;const _=T(O);_===null?U(u,d):_&&_.isColor&&(U(_,1),N=!0);const C=r.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,l):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,l),(r.autoClear||N)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function P(O,N){const _=T(N);_&&_.isCubeTexture?(p===void 0&&(p=new as(new vo(1,1,1),new os({name:"BackgroundCubeMaterial",uniforms:aa(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(C,z,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(p)),p.material.uniforms.envMap.value=_,p.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(yM.makeRotationFromEuler(N.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(jg),p.material.toneMapped=At.getTransfer(_.colorSpace)!==zt,(g!==_||y!==_.version||x!==r.toneMapping)&&(p.material.needsUpdate=!0,g=_,y=_.version,x=r.toneMapping),p.layers.enableAll(),O.unshift(p,p.geometry,p.material,0,0,null)):_&&_.isTexture&&(h===void 0&&(h=new as(new bc(2,2),new os({name:"BackgroundMaterial",uniforms:aa(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=_,h.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,h.material.toneMapped=At.getTransfer(_.colorSpace)!==zt,_.matrixAutoUpdate===!0&&_.updateMatrix(),h.material.uniforms.uvTransform.value.copy(_.matrix),(g!==_||y!==_.version||x!==r.toneMapping)&&(h.material.needsUpdate=!0,g=_,y=_.version,x=r.toneMapping),h.layers.enableAll(),O.unshift(h,h.geometry,h.material,0,0,null))}function U(O,N){O.getRGB(Jl,Gg(r)),t.buffers.color.setClear(Jl.r,Jl.g,Jl.b,N,l)}function D(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),w=new WeakMap,E!==null&&(E.dispose(),E=null)}return{getClearColor:function(){return u},setClearColor:function(O,N=1){u.set(O),d=N,U(u,d)},getClearAlpha:function(){return d},setClearAlpha:function(O){d=O,U(u,d)},render:S,addToRenderList:P,dispose:D}}function EM(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),s={},o=x(null);let l=o,u=!1;function d(X,te,G,se,re){let de=!1;const Y=y(X,se,G,te);l!==Y&&(l=Y,p(l.object)),de=w(X,se,G,re),de&&E(X,se,G,re),re!==null&&e.update(re,r.ELEMENT_ARRAY_BUFFER),(de||u)&&(u=!1,D(X,te,G,se),re!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(re).buffer))}function h(){return r.createVertexArray()}function p(X){return r.bindVertexArray(X)}function g(X){return r.deleteVertexArray(X)}function y(X,te,G,se){const re=se.wireframe===!0;let de=s[te.id];de===void 0&&(de={},s[te.id]=de);const Y=X.isInstancedMesh===!0?X.id:0;let $=de[Y];$===void 0&&($={},de[Y]=$);let K=$[G.id];K===void 0&&(K={},$[G.id]=K);let Q=K[re];return Q===void 0&&(Q=x(h()),K[re]=Q),Q}function x(X){const te=[],G=[],se=[];for(let re=0;re<t;re++)te[re]=0,G[re]=0,se[re]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:te,enabledAttributes:G,attributeDivisors:se,object:X,attributes:{},index:null}}function w(X,te,G,se){const re=l.attributes,de=te.attributes;let Y=0;const $=G.getAttributes();for(const K in $)if($[K].location>=0){const F=re[K];let H=de[K];if(H===void 0&&(K==="instanceMatrix"&&X.instanceMatrix&&(H=X.instanceMatrix),K==="instanceColor"&&X.instanceColor&&(H=X.instanceColor)),F===void 0||F.attribute!==H||H&&F.data!==H.data)return!0;Y++}return l.attributesNum!==Y||l.index!==se}function E(X,te,G,se){const re={},de=te.attributes;let Y=0;const $=G.getAttributes();for(const K in $)if($[K].location>=0){let F=de[K];F===void 0&&(K==="instanceMatrix"&&X.instanceMatrix&&(F=X.instanceMatrix),K==="instanceColor"&&X.instanceColor&&(F=X.instanceColor));const H={};H.attribute=F,F&&F.data&&(H.data=F.data),re[K]=H,Y++}l.attributes=re,l.attributesNum=Y,l.index=se}function T(){const X=l.newAttributes;for(let te=0,G=X.length;te<G;te++)X[te]=0}function v(X){S(X,0)}function S(X,te){const G=l.newAttributes,se=l.enabledAttributes,re=l.attributeDivisors;G[X]=1,se[X]===0&&(r.enableVertexAttribArray(X),se[X]=1),re[X]!==te&&(r.vertexAttribDivisor(X,te),re[X]=te)}function P(){const X=l.newAttributes,te=l.enabledAttributes;for(let G=0,se=te.length;G<se;G++)te[G]!==X[G]&&(r.disableVertexAttribArray(G),te[G]=0)}function U(X,te,G,se,re,de,Y){Y===!0?r.vertexAttribIPointer(X,te,G,re,de):r.vertexAttribPointer(X,te,G,se,re,de)}function D(X,te,G,se){T();const re=se.attributes,de=G.getAttributes(),Y=te.defaultAttributeValues;for(const $ in de){const K=de[$];if(K.location>=0){let Q=re[$];if(Q===void 0&&($==="instanceMatrix"&&X.instanceMatrix&&(Q=X.instanceMatrix),$==="instanceColor"&&X.instanceColor&&(Q=X.instanceColor)),Q!==void 0){const F=Q.normalized,H=Q.itemSize,De=e.get(Q);if(De===void 0)continue;const j=De.buffer,ue=De.type,_e=De.bytesPerElement,be=ue===r.INT||ue===r.UNSIGNED_INT||Q.gpuType===Vf;if(Q.isInterleavedBufferAttribute){const ve=Q.data,Ve=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,ct=Q.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let He=0;He<K.locationSize;He++)S(K.location+He,ve.meshPerAttribute);X.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let He=0;He<K.locationSize;He++)v(K.location+He);r.bindBuffer(r.ARRAY_BUFFER,j);for(let He=0;He<K.locationSize;He++)U(K.location+He,H/K.locationSize,ue,F,Ve*_e,(ct+H/K.locationSize*He)*_e,be)}else{if(Q.isInstancedBufferAttribute){for(let ve=0;ve<K.locationSize;ve++)S(K.location+ve,Q.meshPerAttribute);X.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ve=0;ve<K.locationSize;ve++)v(K.location+ve);r.bindBuffer(r.ARRAY_BUFFER,j);for(let ve=0;ve<K.locationSize;ve++)U(K.location+ve,H/K.locationSize,ue,F,H*_e,H/K.locationSize*ve*_e,be)}}else if(Y!==void 0){const F=Y[$];if(F!==void 0)switch(F.length){case 2:r.vertexAttrib2fv(K.location,F);break;case 3:r.vertexAttrib3fv(K.location,F);break;case 4:r.vertexAttrib4fv(K.location,F);break;default:r.vertexAttrib1fv(K.location,F)}}}}P()}function O(){z();for(const X in s){const te=s[X];for(const G in te){const se=te[G];for(const re in se){const de=se[re];for(const Y in de)g(de[Y].object),delete de[Y];delete se[re]}}delete s[X]}}function N(X){if(s[X.id]===void 0)return;const te=s[X.id];for(const G in te){const se=te[G];for(const re in se){const de=se[re];for(const Y in de)g(de[Y].object),delete de[Y];delete se[re]}}delete s[X.id]}function _(X){for(const te in s){const G=s[te];for(const se in G){const re=G[se];if(re[X.id]===void 0)continue;const de=re[X.id];for(const Y in de)g(de[Y].object),delete de[Y];delete re[X.id]}}}function C(X){for(const te in s){const G=s[te],se=X.isInstancedMesh===!0?X.id:0,re=G[se];if(re!==void 0){for(const de in re){const Y=re[de];for(const $ in Y)g(Y[$].object),delete Y[$];delete re[de]}delete G[se],Object.keys(G).length===0&&delete s[te]}}}function z(){I(),u=!0,l!==o&&(l=o,p(l.object))}function I(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:d,reset:z,resetDefaultState:I,dispose:O,releaseStatesOfGeometry:N,releaseStatesOfObject:C,releaseStatesOfProgram:_,initAttributes:T,enableAttribute:v,disableUnusedAttributes:P}}function wM(r,e,t){let s;function o(h){s=h}function l(h,p){r.drawArrays(s,h,p),t.update(p,s,1)}function u(h,p,g){g!==0&&(r.drawArraysInstanced(s,h,p,g),t.update(p,s,g))}function d(h,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,h,0,p,0,g);let x=0;for(let w=0;w<g;w++)x+=p[w];t.update(x,s,1)}this.setMode=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=d}function TM(r,e,t,s){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");o=r.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(_){return!(_!==ki&&s.convert(_)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(_){const C=_===zi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==si&&_!==Si&&!C&&s.convert(_)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function h(_){if(_==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp";const g=h(p);g!==p&&(ft("WebGLRenderer:",p,"not supported, using",g,"instead."),p=g);const y=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),x=t.logarithmicDepthBuffer===!0&&y===!1;t.reversedDepthBuffer===!0&&y===!1&&ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&y===!0&&ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const w=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),E=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=r.getParameter(r.MAX_TEXTURE_SIZE),v=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),S=r.getParameter(r.MAX_VERTEX_ATTRIBS),P=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),U=r.getParameter(r.MAX_VARYING_VECTORS),D=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),O=r.getParameter(r.MAX_SAMPLES),N=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:h,textureFormatReadable:u,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:x,reversedDepthBuffer:y,maxTextures:w,maxVertexTextures:E,maxTextureSize:T,maxCubemapSize:v,maxAttributes:S,maxVertexUniforms:P,maxVaryings:U,maxFragmentUniforms:D,maxSamples:O,samples:N}}function AM(r){const e=this;let t=null,s=0,o=!1,l=!1;const u=new Pr,d=new gt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(y,x){const w=y.length!==0||x||s!==0||o;return o=x,s=y.length,w},this.beginShadows=function(){l=!0,g(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(y,x){t=g(y,x,0)},this.setState=function(y,x,w){const E=y.clippingPlanes,T=y.clipIntersection,v=y.clipShadows,S=r.get(y);if(!o||E===null||E.length===0||l&&!v)l?g(null):p();else{const P=l?0:s,U=P*4;let D=S.clippingState||null;h.value=D,D=g(E,x,U,w);for(let O=0;O!==U;++O)D[O]=t[O];S.clippingState=D,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=P}};function p(){h.value!==t&&(h.value=t,h.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function g(y,x,w,E){const T=y!==null?y.length:0;let v=null;if(T!==0){if(v=h.value,E!==!0||v===null){const S=w+T*4,P=x.matrixWorldInverse;d.getNormalMatrix(P),(v===null||v.length<S)&&(v=new Float32Array(S));for(let U=0,D=w;U!==T;++U,D+=4)u.copy(y[U]).applyMatrix4(P,d),u.normal.toArray(v,D),v[D+3]=u.constant}h.value=v,h.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,v}}const S0=256,bM=3,RM=20,$g=256,qg=16,CM=3,NM=new le,PM=new Dt;class Tc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Xg(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,s=.1,o=100,l={}){const{size:u=256,position:d=NM}=l,h=this._renderer;this._setSize(u);const p=this._allocateTarget(),g=this._getSourceTarget(!0);t>0&&(g.texture.mipmapsAutoUpdate=!1);const y=h.autoClear,x=h.autoClearColor,w=h.autoClearDepth,E=h.autoClearStencil,T=e.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,T===null&&(e.background=h.getClearColor(PM));const v=new Qf(s,o,g);return v.position.copy(d),v.update(h,e),h.autoClear=y,h.autoClearColor=x,h.autoClearDepth=w,h.autoClearStencil=E,e.background=T,t>0&&(g.texture.mipmapsAutoUpdate=!0,this._blur(p,t)),this._applyPMREM(p),p}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(S0,Uf(e))}_fromTexture(e,t){e.mapping===Ir||e.mapping===is?this._setSize(e.image.length===0?S0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const s=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(s),s}_allocateTarget(){const e=this._cubeSize,t=wc(e,!1,!1),s=Math.log2(e)-bM;for(let o=0;o<=s;o++)t.texture.mipmaps.push({width:e>>o,height:e>>o});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==t||e&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=wc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=LM(),this._integrationMaterial=DM());const t=this._cubeSize,s=e.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;const l=this._integrationMaterial.uniforms;l.envMap.value=this._sourceTarget.texture,l.sourceLod.value=Math.log2(t/qg);for(let u=0;u<=s;u++){const d=Tc.lodToRoughness(u,s);if(u>s-CM)l.roughness.value=d,this._cubeMapGenerator.render(e,u,this._integrationMaterial);else{const h=d>0?Math.log2(t)+.5*Math.log2(6/($g*Math.pow(d,4)))+.5:0;o.roughness.value=d,o.lodBias.value=h,this._cubeMapGenerator.render(e,u,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=IM());const s=this._blurMaterial,o=s.uniforms,l=this._sourceTarget;o.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,o.envMap.value=l.texture,this._cubeMapGenerator.render(e,0,s),o.envMap.value=e.texture,this._cubeMapGenerator.render(l,0,s)}}function LM(){return da("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$g}u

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
	`)}function DM(){return da("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qg}},`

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
	`)}function IM(){return da("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${RM}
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
	`)}function UM(r){let e=new WeakMap,t=new WeakMap,s=null;function o(x,w=!1){return x==null?null:w?u(x):l(x)}function l(x){if(x&&x.isTexture){const w=x.mapping;if(w===rc||w===sc)if(e.has(x)){const E=e.get(x).texture;return d(E,x.mapping)}else{const E=x.image;if(E&&E.height>0){const T=new eh(E.height);return T.fromEquirectangularTexture(r,x),e.set(x,T),x.addEventListener("dispose",p),d(T.texture,x.mapping)}else return null}}return x}function u(x){if(x&&x.isTexture&&x.isPMREMTexture!==!0){const w=x.mapping,E=w===rc||w===sc,T=w===Ir||w===is;if(E||T){let v=t.get(x);const S=v!==void 0?v.texture.pmremVersion:0;if(x.isRenderTargetTexture&&x.pmremVersion!==S)return s===null&&(s=new Tc(r)),v=E?s.fromEquirectangular(x,v):s.fromCubemap(x,v),v.texture.pmremVersion=x.pmremVersion,t.set(x,v),v.texture;if(v!==void 0)return v.texture;{const P=x.image;return E&&P&&P.height>0||T&&P&&h(P)?(s===null&&(s=new Tc(r)),v=E?s.fromEquirectangular(x):s.fromCubemap(x),v.texture.pmremVersion=x.pmremVersion,t.set(x,v),x.addEventListener("dispose",g),v.texture):null}}}return x}function d(x,w){return w===rc?x.mapping=Ir:w===sc&&(x.mapping=is),x}function h(x){let w=0;const E=6;for(let T=0;T<E;T++)x[T]!==void 0&&w++;return w===E}function p(x){const w=x.target;w.removeEventListener("dispose",p);const E=e.get(w);E!==void 0&&(e.delete(w),E.dispose())}function g(x){const w=x.target;w.removeEventListener("dispose",g);const E=t.get(w);E!==void 0&&(t.delete(w),E.dispose())}function y(){e=new WeakMap,t=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:o,dispose:y}}function FM(r){const e={};function t(s){if(e[s]!==void 0)return e[s];const o=r.getExtension(s);return e[s]=o,o}return{has:function(s){return t(s)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(s){const o=t(s);return o===null&&rr("WebGLRenderer: "+s+" extension not supported."),o}}}function kM(r,e,t,s){const o={},l=new WeakMap,u=new FinalizationRegistry(E=>delete o[E]);function d(E){h(E.target)}function h(E){E.index!==null&&e.remove(E.index);for(const v in E.attributes)e.remove(E.attributes[v]);E.removeEventListener("dispose",d),delete o[E.id],u.unregister(E);const T=l.get(E);T&&(e.remove(T),l.delete(E)),s.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0&&delete E._maxInstanceCount,t.memory.geometries--}function p(E,T){return o[T.id]!==void 0||(T.addEventListener("dispose",d),o[T.id]=new WeakRef(T),u.register(T,T.id,T),t.memory.geometries++),T}function g(E){const T=E.attributes;for(const v in T)e.update(T[v],r.ARRAY_BUFFER)}function y(E){const T=E.index,v=E.attributes.position;let S=0;if(v===void 0)return;const P=T!==null?T.count:v.count-1,U=v.count>=65535?kg:Fg,D=new U(Math.ceil(P/3)*6,1),O=D.array;if(T!==null){const _=T.array;S=T.version;for(let C=0,z=0;C<P;C+=3){const I=_[C+0],X=_[C+1],te=_[C+2];O[z++]=I,O[z++]=X,O[z++]=X,O[z++]=te,O[z++]=te,O[z++]=I}}else{S=v.version;for(let _=0,C=0;_<P;_+=3){const z=_+0,I=_+1,X=_+2;O[C++]=z,O[C++]=I,O[C++]=I,O[C++]=X,O[C++]=X,O[C++]=z}}D.version=S;const N=l.get(E);N&&e.remove(N),l.set(E,D)}function x(E){const T=l.get(E);if(T){const v=E.index;v!==null&&T.version<v.version&&y(E)}else y(E);return l.get(E)}function w(){for(const E in o){const T=o[E].deref();T!==void 0&&h(T)}}return{get:p,update:g,getWireframeAttribute:x,dispose:w}}function OM(r,e,t){let s;function o(y){s=y}let l,u;function d(y){l=y.type,u=y.bytesPerElement}function h(y,x){r.drawElements(s,x,l,y*u),t.update(x,s,1)}function p(y,x,w){w!==0&&(r.drawElementsInstanced(s,x,l,y*u,w),t.update(x,s,w))}function g(y,x,w){if(w===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,x,0,l,y,0,w);let T=0;for(let v=0;v<w;v++)T+=x[v];t.update(T,s,1)}this.setMode=o,this.setIndex=d,this.render=h,this.renderInstances=p,this.renderMultiDraw=g}function BM(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function s(l,u,d){switch(t.calls++,u){case r.TRIANGLES:t.triangles+=d*(l/3);break;case r.LINES:t.lines+=d*(l/2);break;case r.LINE_STRIP:t.lines+=d*(l-1);break;case r.LINE_LOOP:t.lines+=d*l;break;case r.POINTS:t.points+=d*l;break;default:kt("WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:s}}function zM(r,e,t){const s=new WeakMap,o=new an;function l(u,d,h){const p=u.morphTargetInfluences,g=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,y=g!==void 0?g.length:0;let x=s.get(d);if(x===void 0||x.count!==y){let I=function(){C.dispose(),s.delete(d),d.removeEventListener("dispose",I)};var w=I;x!==void 0&&x.texture.dispose();const E=d.morphAttributes.position!==void 0,T=d.morphAttributes.normal!==void 0,v=d.morphAttributes.color!==void 0,S=d.morphAttributes.position||[],P=d.morphAttributes.normal||[],U=d.morphAttributes.color||[];let D=0;E===!0&&(D=1),T===!0&&(D=2),v===!0&&(D=3);let O=d.attributes.position.count*D,N=1;O>e.maxTextureSize&&(N=Math.ceil(O/e.maxTextureSize),O=e.maxTextureSize);const _=new Float32Array(O*N*4*y),C=new Dg(_,O,N,y);C.type=Si,C.needsUpdate=!0;const z=D*4;for(let X=0;X<y;X++){const te=S[X],G=P[X],se=U[X],re=O*N*4*X;for(let de=0;de<te.count;de++){const Y=de*z;E===!0&&(o.fromBufferAttribute(te,de),_[re+Y+0]=o.x,_[re+Y+1]=o.y,_[re+Y+2]=o.z,_[re+Y+3]=0),T===!0&&(o.fromBufferAttribute(G,de),_[re+Y+4]=o.x,_[re+Y+5]=o.y,_[re+Y+6]=o.z,_[re+Y+7]=0),v===!0&&(o.fromBufferAttribute(se,de),_[re+Y+8]=o.x,_[re+Y+9]=o.y,_[re+Y+10]=o.z,_[re+Y+11]=se.itemSize===4?o.w:1)}}x={count:y,texture:C,size:new It(O,N)},s.set(d,x),d.addEventListener("dispose",I)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)h.getUniforms().setValue(r,"morphTexture",u.morphTexture,t);else{let E=0;for(let v=0;v<p.length;v++)E+=p[v];const T=d.morphTargetsRelative?1:1-E;h.getUniforms().setValue(r,"morphTargetBaseInfluence",T),h.getUniforms().setValue(r,"morphTargetInfluences",p)}h.getUniforms().setValue(r,"morphTargetsTexture",x.texture,t),h.getUniforms().setValue(r,"morphTargetsTextureSize",x.size)}return{update:l}}function HM(r,e,t,s,o){let l=new WeakMap;function u(p){const g=o.render.frame,y=p.geometry,x=e.get(p,y);if(l.get(x)!==g&&(e.update(x),l.set(x,g)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),l.get(p)!==g&&(t.update(p.instanceMatrix,r.ARRAY_BUFFER),p.instanceColor!==null&&t.update(p.instanceColor,r.ARRAY_BUFFER),l.set(p,g))),p.isSkinnedMesh){const w=p.skeleton;l.get(w)!==g&&(w.update(),l.set(w,g))}return x}function d(){l=new WeakMap}function h(p){const g=p.target;g.removeEventListener("dispose",h),s.releaseStatesOfObject(g),t.remove(g.instanceMatrix),g.instanceColor!==null&&t.remove(g.instanceColor)}return{update:u,dispose:d}}const GM={[pg]:"LINEAR_TONE_MAPPING",[mg]:"REINHARD_TONE_MAPPING",[gg]:"CINEON_TONE_MAPPING",[_g]:"ACES_FILMIC_TONE_MAPPING",[xg]:"AGX_TONE_MAPPING",[Sg]:"NEUTRAL_TONE_MAPPING",[vg]:"CUSTOM_TONE_MAPPING"};function VM(r,e,t,s,o,l){const u=new Oi(e,t,{type:r,depthBuffer:o,stencilBuffer:l,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let d=null,h=null,p=null;const g=new ai;g.setAttribute("position",new Ei([-1,3,0,-1,-1,0,3,-1,0],3)),g.setAttribute("uv",new Ei([0,2,0,0,2,0],2));const y=new P1({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),x=new as(g,y),w=new I1(-1,1,1,-1,0,1);let E=null,T=null,v=!1,S,P=null,U=[],D=!1,O=performance.now();this.setSize=function(N,_){u.setSize(N,_),d!==null&&d.setSize(N,_),h!==null&&h.setSize(N,_);for(let C=0;C<U.length;C++){const z=U[C];z.setSize&&z.setSize(N,_)}},this.setEffects=function(N){U=N,D=U.length>0&&U[0].isRenderPass===!0;const _=u.width,C=u.height;U.length>0&&d===null&&(d=new Oi(_,C,{type:zi,depthBuffer:!1,stencilBuffer:!1}),h=new Oi(_,C,{type:zi,depthBuffer:!1,stencilBuffer:!1}));const z=o===!0&&U.some(I=>I.needsDepthTexture===!0);z!==(u.depthTexture!==null)&&(z===!0&&p===null&&(p=new sa(_,C),l===!0&&(p.format=nr,p.type=ra)),u.dispose(),u.depthTexture=z?p:null,u.resolveDepthBuffer=z,u.storeMultisampledDepthBuffer=z);for(let I=0;I<U.length;I++){const X=U[I];X.setSize&&X.setSize(_,C),z&&X.needsDepthTexture===!0&&X.setDepthTexture&&X.setDepthTexture(p)}},this.begin=function(N,_){if(v||N.toneMapping===sr&&U.length===0)return!1;if(P=_,_!==null){const C=_.width,z=_.height;(u.width!==C||u.height!==z)&&this.setSize(C,z)}return D===!1&&N.setRenderTarget(u),S=N.toneMapping,N.toneMapping=sr,!0},this.hasRenderPass=function(){return D},this.end=function(N){N.toneMapping=S,v=!0;const _=performance.now(),C=(_-O)/1e3;O=_;let z=u,I=d;for(let X=0;X<U.length;X++){const te=U[X];te.enabled!==!1&&(te.render(N,I,z,C),te.needsSwap!==!1&&(z=I,I=I===d?h:d))}if(E!==N.outputColorSpace||T!==N.toneMapping){E=N.outputColorSpace,T=N.toneMapping,y.defines={},At.getTransfer(E)===zt&&(y.defines.SRGB_TRANSFER="");const X=GM[T];X&&(y.defines[X]=""),y.needsUpdate=!0}y.uniforms.tDiffuse.value=z.texture,N.setRenderTarget(P),N.render(x,w),P=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){u.dispose(),d!==null&&d.dispose(),h!==null&&h.dispose(),p!==null&&p.dispose(),g.dispose(),y.dispose()}}const Yg=new Pn,Kg=new sa(1,1),Zg=new zg(1),Jg=new Dg,Qg=new r1,e_=new Bg,y0=[],M0=[],E0=new Float32Array(16),w0=new Float32Array(9),T0=new Float32Array(4);function fa(r,e,t){const s=r[0];if(s<=0||s>0)return r;const o=e*t;let l=y0[o];if(l===void 0&&(l=new Float32Array(o),y0[o]=l),e!==0){s.toArray(l,0);for(let u=1,d=0;u!==e;++u)d+=t,r[u].toArray(l,d)}return l}function gn(r,e){if(r.length!==e.length)return!1;for(let t=0,s=r.length;t<s;t++)if(r[t]!==e[t])return!1;return!0}function _n(r,e){for(let t=0,s=e.length;t<s;t++)r[t]=e[t]}function Rc(r,e){let t=M0[e];t===void 0&&(t=new Int32Array(e),M0[e]=t);for(let s=0;s!==e;++s)t[s]=r.allocateTextureUnit();return t}function WM(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function XM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;r.uniform2fv(this.addr,e),_n(t,e)}}function jM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;r.uniform3fv(this.addr,e),_n(t,e)}}function $M(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;r.uniform4fv(this.addr,e),_n(t,e)}}function qM(r,e){const t=this.cache,s=e.elements;if(s===void 0){if(gn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(gn(t,s))return;T0.set(s),r.uniformMatrix2fv(this.addr,!1,T0),_n(t,s)}}function YM(r,e){const t=this.cache,s=e.elements;if(s===void 0){if(gn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(gn(t,s))return;w0.set(s),r.uniformMatrix3fv(this.addr,!1,w0),_n(t,s)}}function KM(r,e){const t=this.cache,s=e.elements;if(s===void 0){if(gn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(gn(t,s))return;E0.set(s),r.uniformMatrix4fv(this.addr,!1,E0),_n(t,s)}}function ZM(r,e){const t=this.cache;e=Number(e),t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function JM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;r.uniform2iv(this.addr,e),_n(t,e)}}function QM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;r.uniform3iv(this.addr,e),_n(t,e)}}function e2(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;r.uniform4iv(this.addr,e),_n(t,e)}}function t2(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function n2(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;r.uniform2uiv(this.addr,e),_n(t,e)}}function i2(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;r.uniform3uiv(this.addr,e),_n(t,e)}}function r2(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;r.uniform4uiv(this.addr,e),_n(t,e)}}function Cc(r){return r.version===0&&(r.compareFunction=Pg,r.needsUpdate=!0),r}function s2(r,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o);let l;this.type===r.SAMPLER_2D_SHADOW?l=Cc(Kg):l=Yg,t.setTexture2D(e||l,o)}function a2(r,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o),t.setTexture3D(e||Qg,o)}function o2(r,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o);let l;this.type===r.SAMPLER_CUBE_SHADOW?l=Cc(Zg):l=e_,t.setTextureCube(e||l,o)}function l2(r,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o),t.setTexture2DArray(e||Jg,o)}function c2(r){switch(r){case 5126:return WM;case 35664:return XM;case 35665:return jM;case 35666:return $M;case 35674:return qM;case 35675:return YM;case 35676:return KM;case 5124:case 35670:return ZM;case 35667:case 35671:return JM;case 35668:case 35672:return QM;case 35669:case 35673:return e2;case 5125:return t2;case 36294:return n2;case 36295:return i2;case 36296:return r2;case 35678:case 36198:case 36298:case 36306:case 35682:return s2;case 35679:case 36299:case 36307:return a2;case 35680:case 36300:case 36308:case 36293:return o2;case 36289:case 36303:case 36311:case 36292:return l2}}function u2(r,e){r.uniform1fv(this.addr,e)}function d2(r,e){const t=fa(e,this.size,2);r.uniform2fv(this.addr,t)}function f2(r,e){const t=fa(e,this.size,3);r.uniform3fv(this.addr,t)}function h2(r,e){const t=fa(e,this.size,4);r.uniform4fv(this.addr,t)}function p2(r,e){const t=fa(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function m2(r,e){const t=fa(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function g2(r,e){const t=fa(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function _2(r,e){r.uniform1iv(this.addr,e)}function v2(r,e){r.uniform2iv(this.addr,e)}function x2(r,e){r.uniform3iv(this.addr,e)}function S2(r,e){r.uniform4iv(this.addr,e)}function y2(r,e){r.uniform1uiv(this.addr,e)}function M2(r,e){r.uniform2uiv(this.addr,e)}function E2(r,e){r.uniform3uiv(this.addr,e)}function w2(r,e){r.uniform4uiv(this.addr,e)}function T2(r,e,t){const s=this.cache,o=e.length,l=Rc(t,o);gn(s,l)||(r.uniform1iv(this.addr,l),_n(s,l));let u;this.type===r.SAMPLER_2D_SHADOW?u=Cc(Kg):u=Yg;for(let d=0;d!==o;++d)t.setTexture2D(e[d]||u,l[d])}function A2(r,e,t){const s=this.cache,o=e.length,l=Rc(t,o);gn(s,l)||(r.uniform1iv(this.addr,l),_n(s,l));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||Qg,l[u])}function b2(r,e,t){const s=this.cache,o=e.length,l=Rc(t,o);gn(s,l)||(r.uniform1iv(this.addr,l),_n(s,l));let u;this.type===r.SAMPLER_CUBE_SHADOW?u=Cc(Zg):u=e_;for(let d=0;d!==o;++d)t.setTextureCube(e[d]||u,l[d])}function R2(r,e,t){const s=this.cache,o=e.length,l=Rc(t,o);gn(s,l)||(r.uniform1iv(this.addr,l),_n(s,l));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||Jg,l[u])}function C2(r){switch(r){case 5126:return u2;case 35664:return d2;case 35665:return f2;case 35666:return h2;case 35674:return p2;case 35675:return m2;case 35676:return g2;case 5124:case 35670:return _2;case 35667:case 35671:return v2;case 35668:case 35672:return x2;case 35669:case 35673:return S2;case 5125:return y2;case 36294:return M2;case 36295:return E2;case 36296:return w2;case 35678:case 36198:case 36298:case 36306:case 35682:return T2;case 35679:case 36299:case 36307:return A2;case 35680:case 36300:case 36308:case 36293:return b2;case 36289:case 36303:case 36311:case 36292:return R2}}class N2{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.setValue=c2(t.type)}}class P2{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=C2(t.type)}}class L2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,s){const o=this.seq;for(let l=0,u=o.length;l!==u;++l){const d=o[l];d.setValue(e,t[d.id],s)}}}const zd=/(\w+)(\])?(\[|\.)?/g;function A0(r,e){r.seq.push(e),r.map[e.id]=e}function D2(r,e,t){const s=r.name,o=s.length;for(zd.lastIndex=0;;){const l=zd.exec(s),u=zd.lastIndex;let d=l[1];const h=l[2]==="]",p=l[3];if(h&&(d=d|0),p===void 0||p==="["&&u+2===o){A0(t,p===void 0?new N2(d,r,e):new P2(d,r,e));break}else{let y=t.map[d];y===void 0&&(y=new L2(d),A0(t,y)),t=y}}}class uc{constructor(e,t){this.seq=[],this.map={};const s=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let u=0;u<s;++u){const d=e.getActiveUniform(t,u),h=e.getUniformLocation(t,d.name);D2(d,h,this)}const o=[],l=[];for(const u of this.seq)u.type===e.SAMPLER_2D_SHADOW||u.type===e.SAMPLER_CUBE_SHADOW||u.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(u):l.push(u);o.length>0&&(this.seq=o.concat(l))}setValue(e,t,s,o){const l=this.map[t];l!==void 0&&l.setValue(e,s,o)}setOptional(e,t,s){const o=t[s];o!==void 0&&this.setValue(e,s,o)}static upload(e,t,s,o){for(let l=0,u=t.length;l!==u;++l){const d=t[l],h=s[d.id];h.needsUpdate!==!1&&d.setValue(e,h.value,o)}}static seqWithValue(e,t){const s=[];for(let o=0,l=e.length;o!==l;++o){const u=e[o];u.id in t&&s.push(u)}return s}}function b0(r,e,t){const s=r.createShader(e);return r.shaderSource(s,t),r.compileShader(s),s}const I2=37297;let U2=0;function F2(r,e){const t=r.split(`
`),s=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=o;u<l;u++){const d=u+1;s.push(`${d===e?">":" "} ${d}: ${t[u]}`)}return s.join(`
`)}const R0=new gt;function k2(r){At._getMatrix(R0,At.workingColorSpace,r);const e=`mat3( ${R0.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(r)){case vc:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return ft("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function C0(r,e,t){const s=r.getShaderParameter(e,r.COMPILE_STATUS),l=(r.getShaderInfoLog(e)||"").trim();if(s&&l==="")return"";const u=/ERROR: 0:(\d+)/.exec(l);if(u){const d=parseInt(u[1]);return t.toUpperCase()+`

`+l+`

`+F2(r.getShaderSource(e),d)}else return l}function O2(r,e){const t=k2(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const B2={[pg]:"Linear",[mg]:"Reinhard",[gg]:"Cineon",[_g]:"ACESFilmic",[xg]:"AgX",[Sg]:"Neutral",[vg]:"Custom"};function z2(r,e){const t=B2[e];return t===void 0?(ft("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ql=new le;function H2(){At.getLuminanceCoefficients(Ql);const r=Ql.x.toFixed(4),e=Ql.y.toFixed(4),t=Ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G2(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oo).join(`
`)}function V2(r){const e=[];for(const t in r){const s=r[t];s!==!1&&e.push("#define "+t+" "+s)}return e.join(`
`)}function W2(r,e){const t={},s=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let o=0;o<s;o++){const l=r.getActiveAttrib(e,o),u=l.name;let d=1;l.type===r.FLOAT_MAT2&&(d=2),l.type===r.FLOAT_MAT3&&(d=3),l.type===r.FLOAT_MAT4&&(d=4),t[u]={type:l.type,location:r.getAttribLocation(e,u),locationSize:d}}return t}function oo(r){return r!==""}function N0(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function P0(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const X2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Of(r){return r.replace(X2,j2)}function j2(r,e){const t=xt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Of(t)}const $2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function L0(r){return r.replace($2,q2)}function q2(r,e,t,s){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=s.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function D0(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Y2={[ic]:"SHADOWMAP_TYPE_PCF",[so]:"SHADOWMAP_TYPE_VSM"};function K2(r){return Y2[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Z2={[is]:"ENVMAP_MODE_REFRACTION"};function J2(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Z2[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Q2={[hg]:"ENVMAP_BLENDING_MULTIPLY",[Ix]:"ENVMAP_BLENDING_MIX",[Ux]:"ENVMAP_BLENDING_ADD"};function e3(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Q2[r.combine]||"ENVMAP_BLENDING_NONE"}function t3(r,e,t,s){const o=r.getContext(),l=t.defines;let u=t.vertexShader,d=t.fragmentShader;const h=K2(t),p=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",g=J2(t),y=e3(t),x=G2(t),w=V2(l),E=o.createProgram();let T,v,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(T=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(oo).join(`
`),T.length>0&&(T+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(oo).join(`
`),v.length>0&&(v+=`
`)):(T=[D0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),v=[D0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+g:"",t.envMap?"#define "+y:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==sr?"#define TONE_MAPPING":"",t.toneMapping!==sr?xt.tonemapping_pars_fragment:"",t.toneMapping!==sr?z2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,O2("linearToOutputTexel",t.outputColorSpace),H2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oo).join(`
`)),u=Of(u),u=N0(u,t),u=P0(u,t),d=Of(d),d=N0(d,t),d=P0(d,t),u=L0(u),d=L0(d),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,T=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,v=["#define varying in",t.glslVersion===Bm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const P=S+T+u,U=S+v+d,D=b0(o,o.VERTEX_SHADER,P),O=b0(o,o.FRAGMENT_SHADER,U);o.attachShader(E,D),o.attachShader(E,O),t.index0AttributeName!==void 0?o.bindAttribLocation(E,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(E,0,"position"),o.linkProgram(E);function N(I){if(r.debug.checkShaderErrors){const X=o.getProgramInfoLog(E)||"",te=o.getShaderInfoLog(D)||"",G=o.getShaderInfoLog(O)||"",se=X.trim(),re=te.trim(),de=G.trim();let Y=!0,$=!0;if(o.getProgramParameter(E,o.LINK_STATUS)===!1)if(Y=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(o,E,D,O);else{const K=C0(o,D,"vertex"),Q=C0(o,O,"fragment");kt("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(E,o.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+se+`
`+K+`
`+Q)}else se!==""?ft("WebGLProgram: Program Info Log:",se):(re===""||de==="")&&($=!1);$&&(I.diagnostics={runnable:Y,programLog:se,vertexShader:{log:re,prefix:T},fragmentShader:{log:de,prefix:v}})}o.deleteShader(D),o.deleteShader(O),_=new uc(o,E),C=W2(o,E)}let _;this.getUniforms=function(){return _===void 0&&N(this),_};let C;this.getAttributes=function(){return C===void 0&&N(this),C};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=o.getProgramParameter(E,I2)),z},this.destroy=function(){s.releaseStatesOfProgram(this),o.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=U2++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=D,this.fragmentShader=O,this}let n3=0;class i3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,s){const o=this._getShaderCacheForMaterial(e);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const s of t)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let s=t.get(e);return s===void 0&&(s=new Set,t.set(e,s)),s}_getShaderStage(e){const t=this.shaderCache;let s=t.get(e);return s===void 0&&(s=new r3(e),t.set(e,s)),s}}class r3{constructor(e){this.id=n3++,this.code=e,this.usedTimes=0}}function s3(r){return r===rs||r===mc||r===gc}function a3(r,e,t,s,o,l){const u=new Ig,d=new i3,h=new Set,p=[],g=new Map,y=s.logarithmicDepthBuffer,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(_){return h.add(_),_===0?"uv":`uv${_}`}function E(_,C,z,I,X,te){const G=I.fog,se=X.geometry,re=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,de=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,Y=e.get(_.envMap||re,de),$=x[_.type];let K=s.precision;_.precision!==null&&(K=s.getMaxPrecision(_.precision),K!==_.precision&&ft("WebGLProgram.getParameters:",_.precision,"not supported, using",K,"instead."));const Q=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,F=Q!==void 0?Q.length:0;let H=0;se.morphAttributes.position!==void 0&&(H=1),se.morphAttributes.normal!==void 0&&(H=2),se.morphAttributes.color!==void 0&&(H=3);let De,j,ue,_e;if($){const Be=Fi[$];De=Be.vertexShader,j=Be.fragmentShader}else{De=_.vertexShader,j=_.fragmentShader;const Be=d.getVertexShaderStage(_),pt=d.getFragmentShaderStage(_);d.update(_,Be,pt),ue=Be.id,_e=pt.id}const be=r.getRenderTarget(),ve=r.state.buffers.depth.getReversed(),Ve=X.isInstancedMesh===!0,ct=X.isBatchedMesh===!0,He=!!_.map,rt=!!_.matcap,ht=!!Y,st=ht&&Y.isPMREMTexture===!0,yt=!!_.aoMap,Mt=!!_.lightMap,Vt=!!_.bumpMap&&_.wireframe===!1,Et=!!_.normalMap,Ct=!!_.displacementMap,Nt=!!_.emissiveMap,Ht=!!_.metalnessMap,en=!!_.roughnessMap,bt=_.anisotropy>0,q=_.clearcoat>0,un=_.diffuseRoughness>0,Ot=_.dispersion>0,Ut=_.retroreflectivity>0,Pe=_.iridescence>0,Te=_.sheen>0,xe=_.transmission>0,je=bt&&!!_.anisotropyMap,L=q&&!!_.clearcoatMap,A=q&&!!_.clearcoatNormalMap,J=q&&!!_.clearcoatRoughnessMap,ye=un&&!!_.diffuseRoughnessMap,ge=Pe&&!!_.iridescenceMap,Le=Pe&&!!_.iridescenceThicknessMap,Ie=Te&&!!_.sheenColorMap,pe=Te&&!!_.sheenRoughnessMap,me=!!_.specularMap,Ce=!!_.specularColorMap,We=!!_.specularIntensityMap,B=xe&&!!_.transmissionMap,fe=xe&&!!_.thicknessMap,Me=!!_.gradientMap,Re=!!_.alphaMap,ke=_.alphaTest>0,Oe=!!_.alphaHash,at=!!_.extensions;let Se=sr;_.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(Se=r.toneMapping);const mt=st?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,qe={shaderID:$,shaderType:_.type,shaderName:_.name,vertexShader:De,fragmentShader:j,defines:_.defines,customVertexShaderID:ue,customFragmentShaderID:_e,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:K,batching:ct,batchingColor:ct&&X._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&X.instanceColor!==null,instancingMorph:Ve&&X.morphTexture!==null,outputColorSpace:be===null?r.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:At.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:He,matcap:rt,envMap:ht,envMapMode:ht&&Y.mapping,envMapPMREM:st,envMapMaxLod:st?mt.length-1:null,envMapSize:st?mt[0].width:null,aoMap:yt,lightMap:Mt,bumpMap:Vt,normalMap:Et,displacementMap:Ct,emissiveMap:Nt,normalMapObjectSpace:Et&&_.normalMapType===Ox,normalMapTangentSpace:Et&&_.normalMapType===km,packedNormalMap:Et&&_.normalMapType===km&&s3(_.normalMap.format),metalnessMap:Ht,roughnessMap:en,anisotropy:bt,anisotropyMap:je,clearcoat:q,clearcoatMap:L,clearcoatNormalMap:A,clearcoatRoughnessMap:J,diffuseRoughness:un,diffuseRoughnessMap:ye,dispersion:Ot,retroreflection:Ut,iridescence:Pe,iridescenceMap:ge,iridescenceThicknessMap:Le,sheen:Te,sheenColorMap:Ie,sheenRoughnessMap:pe,specularMap:me,specularColorMap:Ce,specularIntensityMap:We,transmission:xe,transmissionMap:B,thicknessMap:fe,gradientMap:Me,opaque:_.transparent===!1&&_.blending===uo&&_.alphaToCoverage===!1,alphaMap:Re,alphaTest:ke,alphaHash:Oe,combine:_.combine,mapUv:He&&w(_.map.channel),aoMapUv:yt&&w(_.aoMap.channel),lightMapUv:Mt&&w(_.lightMap.channel),bumpMapUv:Vt&&w(_.bumpMap.channel),normalMapUv:Et&&w(_.normalMap.channel),displacementMapUv:Ct&&w(_.displacementMap.channel),emissiveMapUv:Nt&&w(_.emissiveMap.channel),metalnessMapUv:Ht&&w(_.metalnessMap.channel),roughnessMapUv:en&&w(_.roughnessMap.channel),anisotropyMapUv:je&&w(_.anisotropyMap.channel),clearcoatMapUv:L&&w(_.clearcoatMap.channel),clearcoatNormalMapUv:A&&w(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&w(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&w(_.diffuseRoughnessMap.channel),iridescenceMapUv:ge&&w(_.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&w(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&w(_.sheenColorMap.channel),sheenRoughnessMapUv:pe&&w(_.sheenRoughnessMap.channel),specularMapUv:me&&w(_.specularMap.channel),specularColorMapUv:Ce&&w(_.specularColorMap.channel),specularIntensityMapUv:We&&w(_.specularIntensityMap.channel),transmissionMapUv:B&&w(_.transmissionMap.channel),thicknessMapUv:fe&&w(_.thicknessMap.channel),alphaMapUv:Re&&w(_.alphaMap.channel),vertexTangents:!!se.attributes.tangent&&(Et||bt),vertexNormals:!!se.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!se.attributes.uv&&(He||Re),fog:!!G,useFog:_.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||se.attributes.normal===void 0&&Et===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:y,reversedDepthBuffer:ve,skinning:X.isSkinnedMesh===!0,hasPositionAttribute:se.attributes.position!==void 0,morphTargets:se.morphAttributes.position!==void 0,morphNormals:se.morphAttributes.normal!==void 0,morphColors:se.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:H,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbeGrids:te.filter(Be=>Be.texture!==null).length,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:_.dithering,shadowMapEnabled:r.shadowMap.enabled&&z.length>0,shadowMapType:r.shadowMap.type,toneMapping:Se,decodeVideoTexture:He&&_.map.isVideoTexture===!0&&At.getTransfer(_.map.colorSpace)===zt,decodeVideoTextureEmissive:Nt&&_.emissiveMap.isVideoTexture===!0&&At.getTransfer(_.emissiveMap.colorSpace)===zt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===tr,flipSided:_.side===Vn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:at&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&_.extensions.multiDraw===!0||ct)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return qe.vertexUv1s=h.has(1),qe.vertexUv2s=h.has(2),qe.vertexUv3s=h.has(3),h.clear(),qe}function T(_){const C=[];if(_.shaderID?C.push(_.shaderID):(C.push(_.customVertexShaderID),C.push(_.customFragmentShaderID)),_.defines!==void 0)for(const z in _.defines)C.push(z),C.push(_.defines[z]);return _.isRawShaderMaterial===!1&&(v(C,_),S(C,_)),C.push(_.customProgramCacheKey),C.join()}function v(_,C){_.push(C.precision),_.push(C.outputColorSpace),_.push(C.envMapMode),_.push(C.envMapPMREM),_.push(C.envMapMaxLod),_.push(C.envMapSize),_.push(C.mapUv),_.push(C.alphaMapUv),_.push(C.lightMapUv),_.push(C.aoMapUv),_.push(C.bumpMapUv),_.push(C.normalMapUv),_.push(C.displacementMapUv),_.push(C.emissiveMapUv),_.push(C.metalnessMapUv),_.push(C.roughnessMapUv),_.push(C.anisotropyMapUv),_.push(C.clearcoatMapUv),_.push(C.clearcoatNormalMapUv),_.push(C.clearcoatRoughnessMapUv),_.push(C.diffuseRoughnessMapUv),_.push(C.iridescenceMapUv),_.push(C.iridescenceThicknessMapUv),_.push(C.sheenColorMapUv),_.push(C.sheenRoughnessMapUv),_.push(C.specularMapUv),_.push(C.specularColorMapUv),_.push(C.specularIntensityMapUv),_.push(C.transmissionMapUv),_.push(C.thicknessMapUv),_.push(C.combine),_.push(C.fogExp2),_.push(C.sizeAttenuation),_.push(C.morphTargetsCount),_.push(C.numSunLights),_.push(C.numDirLights),_.push(C.numPointLights),_.push(C.numSpotLights),_.push(C.numSpotLightMaps),_.push(C.numHemiLights),_.push(C.numRectAreaLights),_.push(C.numSunLightShadows),_.push(C.numDirLightShadows),_.push(C.numPointLightShadows),_.push(C.numSpotLightShadows),_.push(C.numSpotLightShadowsWithMaps),_.push(C.numLightProbeGrids),_.push(C.shadowMapType),_.push(C.toneMapping),_.push(C.numClippingPlanes),_.push(C.numClipIntersection),_.push(C.depthPacking)}function S(_,C){u.disableAll(),C.instancing&&u.enable(0),C.instancingColor&&u.enable(1),C.instancingMorph&&u.enable(2),C.matcap&&u.enable(3),C.envMap&&u.enable(4),C.normalMapObjectSpace&&u.enable(5),C.normalMapTangentSpace&&u.enable(6),C.clearcoat&&u.enable(7),C.iridescence&&u.enable(8),C.alphaTest&&u.enable(9),C.vertexColors&&u.enable(10),C.vertexAlphas&&u.enable(11),C.vertexUv1s&&u.enable(12),C.vertexUv2s&&u.enable(13),C.vertexUv3s&&u.enable(14),C.vertexTangents&&u.enable(15),C.anisotropy&&u.enable(16),C.alphaHash&&u.enable(17),C.batching&&u.enable(18),C.dispersion&&u.enable(19),C.retroreflection&&u.enable(24),C.diffuseRoughness&&u.enable(25),C.batchingColor&&u.enable(20),C.gradientMap&&u.enable(21),C.packedNormalMap&&u.enable(22),C.vertexNormals&&u.enable(23),_.push(u.mask),u.disableAll(),C.fog&&u.enable(0),C.useFog&&u.enable(1),C.flatShading&&u.enable(2),C.logarithmicDepthBuffer&&u.enable(3),C.reversedDepthBuffer&&u.enable(4),C.skinning&&u.enable(5),C.morphTargets&&u.enable(6),C.morphNormals&&u.enable(7),C.morphColors&&u.enable(8),C.premultipliedAlpha&&u.enable(9),C.shadowMapEnabled&&u.enable(10),C.doubleSided&&u.enable(11),C.flipSided&&u.enable(12),C.useDepthPacking&&u.enable(13),C.dithering&&u.enable(14),C.transmission&&u.enable(15),C.sheen&&u.enable(16),C.opaque&&u.enable(17),C.pointsUvs&&u.enable(18),C.decodeVideoTexture&&u.enable(19),C.decodeVideoTextureEmissive&&u.enable(20),C.alphaToCoverage&&u.enable(21),C.numLightProbeGrids>0&&u.enable(22),C.hasPositionAttribute&&u.enable(23),_.push(u.mask)}function P(_){const C=x[_.type];let z;if(C){const I=Fi[C];z=R1.clone(I.uniforms)}else z=_.uniforms;return z}function U(_,C){let z=g.get(C);return z!==void 0?++z.usedTimes:(z=new t3(r,C,_,o),p.push(z),g.set(C,z)),z}function D(_){if(--_.usedTimes===0){const C=p.indexOf(_);p[C]=p[p.length-1],p.pop(),g.delete(_.cacheKey),_.destroy()}}function O(_){d.remove(_)}function N(){d.dispose()}return{getParameters:E,getProgramCacheKey:T,getUniforms:P,acquireProgram:U,releaseProgram:D,releaseShaderCache:O,programs:p,dispose:N}}function o3(){let r=new WeakMap;function e(u){return r.has(u)}function t(u){let d=r.get(u);return d===void 0&&(d={},r.set(u,d)),d}function s(u){r.delete(u)}function o(u,d,h){r.get(u)[d]=h}function l(){r=new WeakMap}return{has:e,get:t,remove:s,update:o,dispose:l}}function l3(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function I0(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function U0(){const r=[];let e=0;const t=[],s=[],o=[];function l(){e=0,t.length=0,s.length=0,o.length=0}function u(x){let w=0;return x.isInstancedMesh&&(w+=2),x.isSkinnedMesh&&(w+=1),w}function d(x,w,E,T,v,S){let P=r[e];return P===void 0?(P={id:x.id,object:x,geometry:w,material:E,materialVariant:u(x),groupOrder:T,renderOrder:x.renderOrder,z:v,group:S},r[e]=P):(P.id=x.id,P.object=x,P.geometry=w,P.material=E,P.materialVariant=u(x),P.groupOrder=T,P.renderOrder=x.renderOrder,P.z=v,P.group=S),e++,P}function h(x,w,E,T,v,S,P){P.reversedDepth===!0&&(v=-v);const U=d(x,w,E,T,v,S);E.transmission>0?s.push(U):E.transparent===!0?o.push(U):t.push(U)}function p(x,w,E,T,v,S){const P=d(x,w,E,T,v,S);E.transmission>0?s.unshift(P):E.transparent===!0?o.unshift(P):t.unshift(P)}function g(x,w){t.length>1&&t.sort(x||l3),s.length>1&&s.sort(w||I0),o.length>1&&o.sort(w||I0)}function y(){for(let x=e,w=r.length;x<w;x++){const E=r[x];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:t,transmissive:s,transparent:o,init:l,push:h,unshift:p,finish:y,sort:g}}function c3(){let r=new WeakMap;function e(s,o){const l=r.get(s);let u;return l===void 0?(u=new U0,r.set(s,[u])):o>=l.length?(u=new U0,l.push(u)):u=l[o],u}function t(){r=new WeakMap}return{get:e,dispose:t}}function u3(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new le,color:new Dt};break;case"SpotLight":t={position:new le,direction:new le,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new le,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new le,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":t={color:new Dt,position:new le,halfWidth:new le,halfHeight:new le};break}return r[e.id]=t,t}}}function d3(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let f3=0;function h3(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function p3(r){const e=new u3,t=d3(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},o=new le,l=new Qt,u=new Qt;function d(p){let g=0,y=0,x=0,w=0,E=0,T=0,v=0,S=0,P=0,U=0,D=0,O=0,N=0,_=0,C=0,z=0;p.sort(h3);for(let X=0,te=p.length;X<te;X++){const G=p[X],se=G.color,re=G.intensity,de=G.distance;let Y=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===rs?Y=G.shadow.map.texture:Y=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)g+=se.r*re,y+=se.g*re,x+=se.b*re;else if(G.isSunLight){const $=e.get(G);if($.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const K=G.shadow,Q=t.get(G);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),s.sunShadow[E]=Q,s.sunShadowMap[E]=Y;const F=K.getViewportCount();for(let H=0;H<F;H++)s.sunShadowMatrix[T+H]=K.getMatrix(H),s.sunShadowCascade[T+H]=K._cascadeData[H];T+=F,E++}s.sun[w]=$,w++}else if(G.isDirectionalLight){const $=e.get(G);if($.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const K=G.shadow,Q=t.get(G);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,s.directionalShadow[v]=Q,s.directionalShadowMap[v]=Y,s.directionalShadowMatrix[v]=G.shadow.matrix,O++}s.directional[v]=$,v++}else if(G.isSpotLight){const $=e.get(G);$.position.setFromMatrixPosition(G.matrixWorld),$.color.copy(se).multiplyScalar(re),$.distance=de,$.coneCos=Math.cos(G.angle),$.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),$.decay=G.decay,s.spot[P]=$;const K=G.shadow;if(G.map&&(s.spotLightMap[C]=G.map,C++,K.updateMatrices(G),G.castShadow&&z++),s.spotLightMatrix[P]=K.matrix,G.castShadow){const Q=t.get(G);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,s.spotShadow[P]=Q,s.spotShadowMap[P]=Y,_++}P++}else if(G.isRectAreaLight){const $=e.get(G);$.color.copy(se).multiplyScalar(re),$.halfWidth.set(G.width*.5,0,0),$.halfHeight.set(0,G.height*.5,0),s.rectArea[U]=$,U++}else if(G.isPointLight){const $=e.get(G);if($.color.copy(G.color).multiplyScalar(G.intensity),$.distance=G.distance,$.decay=G.decay,G.castShadow){const K=G.shadow,Q=t.get(G);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,Q.shadowCameraNear=K.camera.near,Q.shadowCameraFar=K.camera.far,s.pointShadow[S]=Q,s.pointShadowMap[S]=Y,s.pointShadowMatrix[S]=G.shadow.matrix,N++}s.point[S]=$,S++}else if(G.isHemisphereLight){const $=e.get(G);$.skyColor.copy(G.color).multiplyScalar(re),$.groundColor.copy(G.groundColor).multiplyScalar(re),s.hemi[D]=$,D++}}U>0&&(r.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ge.LTC_FLOAT_1,s.rectAreaLTC2=Ge.LTC_FLOAT_2):(s.rectAreaLTC1=Ge.LTC_HALF_1,s.rectAreaLTC2=Ge.LTC_HALF_2)),s.ambient[0]=g,s.ambient[1]=y,s.ambient[2]=x;const I=s.hash;(I.sunLength!==w||I.directionalLength!==v||I.pointLength!==S||I.spotLength!==P||I.rectAreaLength!==U||I.hemiLength!==D||I.numSunShadows!==E||I.numDirectionalShadows!==O||I.numPointShadows!==N||I.numSpotShadows!==_||I.numSpotMaps!==C)&&(s.sun.length=w,s.directional.length=v,s.spot.length=P,s.rectArea.length=U,s.point.length=S,s.hemi.length=D,s.sunShadow.length=E,s.sunShadowMap.length=E,s.sunShadowMatrix.length=T,s.sunShadowCascade.length=T,s.directionalShadow.length=O,s.directionalShadowMap.length=O,s.directionalShadowMatrix.length=O,s.pointShadow.length=N,s.pointShadowMap.length=N,s.pointShadowMatrix.length=N,s.spotShadow.length=_,s.spotShadowMap.length=_,s.spotLightMatrix.length=_+C-z,s.spotLightMap.length=C,s.numSpotLightShadowsWithMaps=z,I.sunLength=w,I.directionalLength=v,I.pointLength=S,I.spotLength=P,I.rectAreaLength=U,I.hemiLength=D,I.numSunShadows=E,I.numDirectionalShadows=O,I.numPointShadows=N,I.numSpotShadows=_,I.numSpotMaps=C,s.version=f3++)}function h(p,g){let y=0,x=0,w=0,E=0,T=0,v=0;const S=g.matrixWorldInverse;for(let P=0,U=p.length;P<U;P++){const D=p[P];if(D.isSunLight){const O=s.sun[y];O.direction.setFromMatrixPosition(D.matrixWorld),O.direction.transformDirection(S),y++}else if(D.isDirectionalLight){const O=s.directional[x];O.direction.setFromMatrixPosition(D.matrixWorld),o.setFromMatrixPosition(D.target.matrixWorld),O.direction.sub(o),O.direction.transformDirection(S),x++}else if(D.isSpotLight){const O=s.spot[E];O.position.setFromMatrixPosition(D.matrixWorld),O.position.applyMatrix4(S),O.direction.setFromMatrixPosition(D.matrixWorld),o.setFromMatrixPosition(D.target.matrixWorld),O.direction.sub(o),O.direction.transformDirection(S),E++}else if(D.isRectAreaLight){const O=s.rectArea[T];O.position.setFromMatrixPosition(D.matrixWorld),O.position.applyMatrix4(S),u.identity(),l.copy(D.matrixWorld),l.premultiply(S),u.extractRotation(l),O.halfWidth.set(D.width*.5,0,0),O.halfHeight.set(0,D.height*.5,0),O.halfWidth.applyMatrix4(u),O.halfHeight.applyMatrix4(u),T++}else if(D.isPointLight){const O=s.point[w];O.position.setFromMatrixPosition(D.matrixWorld),O.position.applyMatrix4(S),w++}else if(D.isHemisphereLight){const O=s.hemi[v];O.direction.setFromMatrixPosition(D.matrixWorld),O.direction.transformDirection(S),v++}}}return{setup:d,setupView:h,state:s}}function F0(r){const e=new p3(r),t=[],s=[],o=[];function l(y){g.camera=y,t.length=0,s.length=0,o.length=0}function u(y){y.isLightProbeGrid?o.push(y):t.push(y)}function d(y){s.push(y)}function h(){e.setup(t),o.sort((y,x)=>y.priority-x.priority||y.id-x.id)}function p(y){e.setupView(t,y)}const g={lightsArray:t,shadowsArray:s,lightProbeGridArray:o,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:l,state:g,setupLights:h,setupLightsView:p,pushLight:u,pushShadow:d}}function m3(r){let e=new WeakMap;function t(o,l=0){const u=e.get(o);let d;return u===void 0?(d=new F0(r),e.set(o,[d])):l>=u.length?(d=new F0(r),u.push(d)):d=u[l],d}function s(){e=new WeakMap}return{get:t,dispose:s}}const g3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_3=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,v3=[new le(1,0,0),new le(-1,0,0),new le(0,1,0),new le(0,-1,0),new le(0,0,1),new le(0,0,-1)],x3=[new le(0,-1,0),new le(0,-1,0),new le(0,0,1),new le(0,0,-1),new le(0,-1,0),new le(0,-1,0)],k0=new Qt,eo=new le,Hd=new le;function S3(r,e,t){let s=new yc;const o=new It,l=new It,u=new an,d=new L1,h=new D1,p={},g=t.maxTextureSize,y={[ns]:Vn,[Vn]:ns,[tr]:tr},x=new os({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:g3,fragmentShader:_3}),w=x.clone();w.defines.HORIZONTAL_PASS=1;const E=new ai;E.setAttribute("position",new Mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new as(E,x),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ic;let S=this.type;this.render=function(N,_,C){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||N.length===0)return;this.type===mx&&(ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ic);const z=r.getRenderTarget(),I=r.getActiveCubeFace(),X=r.getActiveMipmapLevel(),te=r.state;te.setBlending(Qs),te.buffers.depth.getReversed()===!0?te.buffers.color.setClear(0,0,0,0):te.buffers.color.setClear(1,1,1,1),te.buffers.depth.setTest(!0),te.setScissorTest(!1);const G=S!==this.type;G&&_.traverse(function(se){se.material&&(Array.isArray(se.material)?se.material.forEach(re=>re.needsUpdate=!0):se.material.needsUpdate=!0)});for(let se=0,re=N.length;se<re;se++){const de=N[se],Y=de.shadow;if(Y===void 0){ft("WebGLShadowMap:",de,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;o.copy(Y.mapSize);const $=Y.getFrameExtents();o.multiply($),l.copy(Y.mapSize),(o.x>g||o.y>g)&&(o.x>g&&(l.x=Math.floor(g/$.x),o.x=l.x*$.x,Y.mapSize.x=l.x),o.y>g&&(l.y=Math.floor(g/$.y),o.y=l.y*$.y,Y.mapSize.y=l.y));const K=r.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=K,Y.map===null||G===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===so){if(de.isPointLight){ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new Oi(o.x,o.y,{format:rs,type:zi,minFilter:Gn,magFilter:Gn,generateMipmaps:!1}),Y.map.texture.name=de.name+".shadowMap",Y.map.depthTexture=new sa(o.x,o.y,Si),Y.map.depthTexture.name=de.name+".shadowMapDepth",Y.map.depthTexture.format=or,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=sn,Y.map.depthTexture.magFilter=sn}else de.isPointLight?(Y.map=new eh(o.x),Y.map.depthTexture=new zg(o.x,Bi)):(Y.map=new Oi(o.x,o.y),Y.map.depthTexture=new sa(o.x,o.y,Bi)),Y.map.depthTexture.name=de.name+".shadowMap",Y.map.depthTexture.format=or,this.type===ic?(Y.map.depthTexture.compareFunction=K?Ng:Cg,Y.map.depthTexture.minFilter=Gn,Y.map.depthTexture.magFilter=Gn):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=sn,Y.map.depthTexture.magFilter=sn);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==o.x||Y.map.height!==o.y)&&Y.map.setSize(o.x,o.y);const Q=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();de.isPointLight!==!0&&Y.updateMatrices(de,C);const F=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:C.layers;for(let H=0;H<Q;H++){const De=Y.getCamera(H);if(de.isPointLight){const j=Y.camera,ue=Y.matrix,_e=de.distance||j.far;_e!==j.far&&(j.far=_e,j.updateProjectionMatrix()),eo.setFromMatrixPosition(de.matrixWorld),j.position.copy(eo),Hd.copy(j.position),Hd.add(v3[H]),j.up.copy(x3[H]),j.lookAt(Hd),j.updateMatrixWorld(),ue.makeTranslation(-eo.x,-eo.y,-eo.z),k0.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(k0,j.coordinateSystem,j.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)r.setRenderTarget(Y.map,H),r.clear();else{H===0&&(r.setRenderTarget(Y.map),r.clear());const j=Y.getViewport(H);u.set(l.x*j.x,l.y*j.y,l.x*j.z,l.y*j.w),te.viewport(u)}s=Y.getFrustum(H),D(_,C,De,de,F,this.type)}Y.isPointLightShadow!==!0&&this.type===so&&P(Y,C),Y.needsUpdate=!1}S=this.type,v.needsUpdate=!1,r.setRenderTarget(z,I,X)};function P(N,_){const C=e.update(T);x.defines.VSM_SAMPLES!==N.blurSamples&&(x.defines.VSM_SAMPLES=N.blurSamples,w.defines.VSM_SAMPLES=N.blurSamples,x.needsUpdate=!0,w.needsUpdate=!0),N.mapPass===null?N.mapPass=new Oi(o.x,o.y,{format:rs,type:zi}):(N.mapPass.width!==N.map.width||N.mapPass.height!==N.map.height)&&N.mapPass.setSize(N.map.width,N.map.height),x.uniforms.shadow_pass.value=N.map.depthTexture,x.uniforms.resolution.value.set(N.map.width,N.map.height),x.uniforms.radius.value=N.radius,r.setRenderTarget(N.mapPass),r.clear(),r.renderBufferDirect(_,null,C,x,T,null),w.uniforms.shadow_pass.value=N.mapPass.texture,w.uniforms.resolution.value.set(N.map.width,N.map.height),w.uniforms.radius.value=N.radius,r.setRenderTarget(N.map),r.clear(),r.renderBufferDirect(_,null,C,w,T,null)}function U(N,_,C,z){let I=null;const X=C.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(X!==void 0)I=X;else if(I=C.isPointLight===!0?h:d,r.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const te=I.uuid,G=_.uuid;let se=p[te];se===void 0&&(se={},p[te]=se);let re=se[G];re===void 0&&(re=I.clone(),se[G]=re,_.addEventListener("dispose",O)),I=re}if(I.visible=_.visible,I.wireframe=_.wireframe,z===so?I.side=_.shadowSide!==null?_.shadowSide:_.side:I.side=_.shadowSide!==null?_.shadowSide:y[_.side],I.alphaMap=_.alphaMap,I.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,I.map=_.map,I.clipShadows=_.clipShadows,I.clippingPlanes=_.clippingPlanes,I.clipIntersection=_.clipIntersection,I.displacementMap=_.displacementMap,I.displacementScale=_.displacementScale,I.displacementBias=_.displacementBias,I.wireframeLinewidth=_.wireframeLinewidth,I.linewidth=_.linewidth,C.isPointLight===!0&&I.isMeshDistanceMaterial===!0){const te=r.properties.get(I);te.light=C}return I}function D(N,_,C,z,I,X){if(N.visible===!1)return;if(N.layers.test(I)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&X===so)&&(!N.frustumCulled||N.intersectsFrustum(s))){N.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,N.matrixWorld);const se=e.update(N),re=N.material;if(Array.isArray(re)){const de=se.groups;for(let Y=0,$=de.length;Y<$;Y++){const K=de[Y],Q=re[K.materialIndex];if(Q&&Q.visible){const F=U(N,Q,z,X);N.onBeforeShadow(r,N,_,C,se,F,K),r.renderBufferDirect(C,null,se,F,N,K),N.onAfterShadow(r,N,_,C,se,F,K)}}}else if(re.visible){const de=U(N,re,z,X);N.onBeforeShadow(r,N,_,C,se,de,null),r.renderBufferDirect(C,null,se,de,N,null),N.onAfterShadow(r,N,_,C,se,de,null)}}const G=N.children;for(let se=0,re=G.length;se<re;se++)D(G[se],_,C,z,I,X)}function O(N){N.target.removeEventListener("dispose",O);for(const C in p){const z=p[C],I=N.target.uuid;I in z&&(z[I].dispose(),delete z[I])}}}function y3(r,e){function t(){let B=!1;const fe=new an;let Me=null;const Re=new an(0,0,0,0);return{setMask:function(ke){Me!==ke&&!B&&(r.colorMask(ke,ke,ke,ke),Me=ke)},setLocked:function(ke){B=ke},setClear:function(ke,Oe,at,Se,mt){mt===!0&&(ke*=Se,Oe*=Se,at*=Se),fe.set(ke,Oe,at,Se),Re.equals(fe)===!1&&(r.clearColor(ke,Oe,at,Se),Re.copy(fe))},reset:function(){B=!1,Me=null,Re.set(-1,0,0,0)}}}function s(){let B=!1,fe=!1,Me=null,Re=null,ke=null;return{setReversed:function(Oe){if(fe!==Oe){const at=e.get("EXT_clip_control");Oe?at.clipControlEXT(at.LOWER_LEFT_EXT,at.ZERO_TO_ONE_EXT):at.clipControlEXT(at.LOWER_LEFT_EXT,at.NEGATIVE_ONE_TO_ONE_EXT),fe=Oe;const Se=ke;ke=null,this.setClear(Se)}},getReversed:function(){return fe},setTest:function(Oe){Oe?ve(r.DEPTH_TEST):Ve(r.DEPTH_TEST)},setMask:function(Oe){Me!==Oe&&!B&&(r.depthMask(Oe),Me=Oe)},setFunc:function(Oe){if(fe&&(Oe=Yx[Oe]),Re!==Oe){switch(Oe){case qd:r.depthFunc(r.NEVER);break;case Yd:r.depthFunc(r.ALWAYS);break;case Kd:r.depthFunc(r.LESS);break;case ho:r.depthFunc(r.LEQUAL);break;case Zd:r.depthFunc(r.EQUAL);break;case Jd:r.depthFunc(r.GEQUAL);break;case Qd:r.depthFunc(r.GREATER);break;case ef:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Re=Oe}},setLocked:function(Oe){B=Oe},setClear:function(Oe){ke!==Oe&&(ke=Oe,fe&&(Oe=1-Oe),r.clearDepth(Oe))},reset:function(){B=!1,Me=null,Re=null,ke=null,fe=!1}}}function o(){let B=!1,fe=null,Me=null,Re=null,ke=null,Oe=null,at=null,Se=null,mt=null;return{setTest:function(qe){B||(qe?ve(r.STENCIL_TEST):Ve(r.STENCIL_TEST))},setMask:function(qe){fe!==qe&&!B&&(r.stencilMask(qe),fe=qe)},setFunc:function(qe,Be,pt){(Me!==qe||Re!==Be||ke!==pt)&&(r.stencilFunc(qe,Be,pt),Me=qe,Re=Be,ke=pt)},setOp:function(qe,Be,pt){(Oe!==qe||at!==Be||Se!==pt)&&(r.stencilOp(qe,Be,pt),Oe=qe,at=Be,Se=pt)},setLocked:function(qe){B=qe},setClear:function(qe){mt!==qe&&(r.clearStencil(qe),mt=qe)},reset:function(){B=!1,fe=null,Me=null,Re=null,ke=null,Oe=null,at=null,Se=null,mt=null}}}const l=new t,u=new s,d=new o;let h={};const p=new WeakMap;let g={},y={},x={},w=new WeakMap,E=[],T=null,v=!1,S=null,P=null,U=null,D=null,O=null,N=null,_=null,C=new Dt(0,0,0),z=0,I=!1,X=null,te=null,G=null,se=null,re=null;const de=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,$=0;const K=r.getParameter(r.VERSION);K.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(K)[1]),Y=$>=1):K.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),Y=$>=2);let Q=null,F={};const H=r.getParameter(r.SCISSOR_BOX),De=r.getParameter(r.VIEWPORT),j=new an().fromArray(H),ue=new an().fromArray(De);function _e(B,fe,Me,Re){const ke=new Uint8Array(4),Oe=r.createTexture();r.bindTexture(B,Oe),r.texParameteri(B,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(B,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let at=0;at<Me;at++)B===r.TEXTURE_3D||B===r.TEXTURE_2D_ARRAY?r.texImage3D(fe,0,r.RGBA,1,1,Re,0,r.RGBA,r.UNSIGNED_BYTE,ke):r.texImage2D(fe+at,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,ke);return Oe}const be={};be[r.TEXTURE_2D]=_e(r.TEXTURE_2D,r.TEXTURE_2D,1),be[r.TEXTURE_CUBE_MAP]=_e(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[r.TEXTURE_2D_ARRAY]=_e(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),be[r.TEXTURE_3D]=_e(r.TEXTURE_3D,r.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),d.setClear(0),ve(r.DEPTH_TEST),u.setFunc(ho),Et(!1),Ct(Dm),ve(r.CULL_FACE),Mt(Qs);function ve(B){g[B]!==!0&&(r.enable(B),g[B]=!0)}function Ve(B){g[B]!==!1&&(r.disable(B),g[B]=!1)}function ct(B,fe){return B===r.FRAMEBUFFER?x[r.DRAW_FRAMEBUFFER]===fe&&x[r.READ_FRAMEBUFFER]===fe?!1:(r.bindFramebuffer(r.FRAMEBUFFER,fe),x[r.DRAW_FRAMEBUFFER]=fe,x[r.READ_FRAMEBUFFER]=fe,!0):x[B]===fe?!1:(r.bindFramebuffer(B,fe),x[B]=fe,!0)}function He(B){return B===r.FRAMEBUFFER&&(B=r.DRAW_FRAMEBUFFER),x[B]||null}function rt(B,fe){let Me=E,Re=!1;if(B){Me=w.get(fe),Me===void 0&&(Me=[],w.set(fe,Me));const ke=B.textures;if(Me.length!==ke.length||Me[0]!==r.COLOR_ATTACHMENT0){for(let Oe=0,at=ke.length;Oe<at;Oe++)Me[Oe]=r.COLOR_ATTACHMENT0+Oe;Me.length=ke.length,Re=!0}}else Me[0]!==r.BACK&&(Me[0]=r.BACK,Re=!0);Re&&r.drawBuffers(Me)}function ht(B){return T!==B?(r.useProgram(B),T=B,!0):!1}const st={[Ks]:r.FUNC_ADD,[_x]:r.FUNC_SUBTRACT,[vx]:r.FUNC_REVERSE_SUBTRACT};st[xx]=r.MIN,st[Sx]=r.MAX;const yt={[yx]:r.ZERO,[Mx]:r.ONE,[Ex]:r.SRC_COLOR,[dg]:r.SRC_ALPHA,[Cx]:r.SRC_ALPHA_SATURATE,[bx]:r.DST_COLOR,[Tx]:r.DST_ALPHA,[wx]:r.ONE_MINUS_SRC_COLOR,[fg]:r.ONE_MINUS_SRC_ALPHA,[Rx]:r.ONE_MINUS_DST_COLOR,[Ax]:r.ONE_MINUS_DST_ALPHA,[Nx]:r.CONSTANT_COLOR,[Px]:r.ONE_MINUS_CONSTANT_COLOR,[Lx]:r.CONSTANT_ALPHA,[Dx]:r.ONE_MINUS_CONSTANT_ALPHA};function Mt(B,fe,Me,Re,ke,Oe,at,Se,mt,qe){if(B===Qs){v===!0&&(Ve(r.BLEND),v=!1);return}if(v===!1&&(ve(r.BLEND),v=!0),B!==gx){if(B!==S||qe!==I){if((P!==Ks||O!==Ks)&&(r.blendEquation(r.FUNC_ADD),P=Ks,O=Ks),qe)switch(B){case uo:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case fo:r.blendFunc(r.ONE,r.ONE);break;case Im:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Um:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:kt("WebGLState: Invalid blending: ",B);break}else switch(B){case uo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case fo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Im:kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Um:kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:kt("WebGLState: Invalid blending: ",B);break}U=null,D=null,N=null,_=null,C.set(0,0,0),z=0,S=B,I=qe}return}ke=ke||fe,Oe=Oe||Me,at=at||Re,(fe!==P||ke!==O)&&(r.blendEquationSeparate(st[fe],st[ke]),P=fe,O=ke),(Me!==U||Re!==D||Oe!==N||at!==_)&&(r.blendFuncSeparate(yt[Me],yt[Re],yt[Oe],yt[at]),U=Me,D=Re,N=Oe,_=at),(Se.equals(C)===!1||mt!==z)&&(r.blendColor(Se.r,Se.g,Se.b,mt),C.copy(Se),z=mt),S=B,I=!1}function Vt(B,fe){B.side===tr?Ve(r.CULL_FACE):ve(r.CULL_FACE);let Me=B.side===Vn;fe&&(Me=!Me),Et(Me),B.blending===uo&&B.transparent===!1?Mt(Qs):Mt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),u.setFunc(B.depthFunc),u.setTest(B.depthTest),u.setMask(B.depthWrite),l.setMask(B.colorWrite);const Re=B.stencilWrite;d.setTest(Re),Re&&(d.setMask(B.stencilWriteMask),d.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),d.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ht(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ve(r.SAMPLE_ALPHA_TO_COVERAGE):Ve(r.SAMPLE_ALPHA_TO_COVERAGE)}function Et(B){X!==B&&(B?r.frontFace(r.CW):r.frontFace(r.CCW),X=B)}function Ct(B){B!==hx?(ve(r.CULL_FACE),B!==te&&(B===Dm?r.cullFace(r.BACK):B===px?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ve(r.CULL_FACE),te=B}function Nt(B){B!==G&&(Y&&r.lineWidth(B),G=B)}function Ht(B,fe,Me){B?(ve(r.POLYGON_OFFSET_FILL),(se!==fe||re!==Me)&&(se=fe,re=Me,u.getReversed()&&(fe=-fe,Me=-Me),r.polygonOffset(fe,Me))):Ve(r.POLYGON_OFFSET_FILL)}function en(B){B?ve(r.SCISSOR_TEST):Ve(r.SCISSOR_TEST)}function bt(B){B===void 0&&(B=r.TEXTURE0+de-1),Q!==B&&(r.activeTexture(B),Q=B)}function q(B,fe,Me){Me===void 0&&(Q===null?Me=r.TEXTURE0+de-1:Me=Q);let Re=F[Me];Re===void 0&&(Re={type:void 0,texture:void 0},F[Me]=Re),(Re.type!==B||Re.texture!==fe)&&(Q!==Me&&(r.activeTexture(Me),Q=Me),r.bindTexture(B,fe||be[B]),Re.type=B,Re.texture=fe)}function un(){const B=F[Q];B!==void 0&&B.type!==void 0&&(r.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Ot(){try{r.compressedTexImage2D(...arguments)}catch(B){kt("WebGLState:",B)}}function Ut(){try{r.compressedTexImage3D(...arguments)}catch(B){kt("WebGLState:",B)}}function Pe(){try{r.texSubImage2D(...arguments)}catch(B){kt("WebGLState:",B)}}function Te(){try{r.texSubImage3D(...arguments)}catch(B){kt("WebGLState:",B)}}function xe(){try{r.compressedTexSubImage2D(...arguments)}catch(B){kt("WebGLState:",B)}}function je(){try{r.compressedTexSubImage3D(...arguments)}catch(B){kt("WebGLState:",B)}}function L(){try{r.texStorage2D(...arguments)}catch(B){kt("WebGLState:",B)}}function A(){try{r.texStorage3D(...arguments)}catch(B){kt("WebGLState:",B)}}function J(){try{r.texImage2D(...arguments)}catch(B){kt("WebGLState:",B)}}function ye(){try{r.texImage3D(...arguments)}catch(B){kt("WebGLState:",B)}}function ge(B){return y[B]!==void 0?y[B]:r.getParameter(B)}function Le(B,fe){y[B]!==fe&&(r.pixelStorei(B,fe),y[B]=fe)}function Ie(B){j.equals(B)===!1&&(r.scissor(B.x,B.y,B.z,B.w),j.copy(B))}function pe(B){ue.equals(B)===!1&&(r.viewport(B.x,B.y,B.z,B.w),ue.copy(B))}function me(B,fe){let Me=p.get(fe);Me===void 0&&(Me=new WeakMap,p.set(fe,Me));let Re=Me.get(B);Re===void 0&&(Re=r.getUniformBlockIndex(fe,B.name),r.uniformBlockBinding(fe,Re,Re),Me.set(B,Re))}function Ce(B,fe,Me){const ke=p.get(fe).get(B);h[ke]!==Me&&(r.bindBufferBase(r.UNIFORM_BUFFER,ke,Me),h[ke]=Me)}function We(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),u.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),g={},y={},Q=null,F={},x={},h={},w=new WeakMap,E=[],T=null,v=!1,S=null,P=null,U=null,D=null,O=null,N=null,_=null,C=new Dt(0,0,0),z=0,I=!1,X=null,te=null,G=null,se=null,re=null,j.set(0,0,r.canvas.width,r.canvas.height),ue.set(0,0,r.canvas.width,r.canvas.height),l.reset(),u.reset(),d.reset()}return{buffers:{color:l,depth:u,stencil:d},enable:ve,disable:Ve,bindFramebuffer:ct,getBoundFramebuffer:He,drawBuffers:rt,useProgram:ht,setBlending:Mt,setMaterial:Vt,setFlipSided:Et,setCullFace:Ct,setLineWidth:Nt,setPolygonOffset:Ht,setScissorTest:en,activeTexture:bt,bindTexture:q,unbindTexture:un,compressedTexImage2D:Ot,compressedTexImage3D:Ut,texImage2D:J,texImage3D:ye,pixelStorei:Le,getParameter:ge,updateUBOMapping:me,uniformBlockBinding:Ce,texStorage2D:L,texStorage3D:A,texSubImage2D:Pe,texSubImage3D:Te,compressedTexSubImage2D:xe,compressedTexSubImage3D:je,scissor:Ie,viewport:pe,reset:We}}function M3(r,e,t,s,o,l,u){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new It,g=new WeakMap,y=new Set;let x;const w=new WeakMap,E=new Set,T=new FinalizationRegistry(L=>E.delete(L));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(L,A){return v?new OffscreenCanvas(L,A):Sc("canvas")}function P(L,A,J){let ye=1;const ge=je(L);if((ge.width>J||ge.height>J)&&(ye=J/Math.max(ge.width,ge.height)),ye<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Le=Math.floor(ye*ge.width),Ie=Math.floor(ye*ge.height);x===void 0&&(x=S(Le,Ie));const pe=A?S(Le,Ie):x;return pe.width=Le,pe.height=Ie,pe.getContext("2d").drawImage(L,0,0,Le,Ie),ft("WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+Le+"x"+Ie+")."),pe}else return"data"in L&&ft("WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),L;return L}function U(L){return L.type===Si&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function D(L){r.generateMipmap(L)}function O(L){return L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?r.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function N(L,A,J,ye,ge,Le=!1){if(L!==null){if(r[L]!==void 0)return r[L];ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Ie;ye&&(Ie=e.get("EXT_texture_norm16"),Ie||ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pe=A;if(A===r.RED&&(J===r.FLOAT&&(pe=r.R32F),J===r.HALF_FLOAT&&(pe=r.R16F),J===r.UNSIGNED_BYTE&&(pe=r.R8),J===r.UNSIGNED_SHORT&&Ie&&(pe=Ie.R16_EXT),J===r.SHORT&&Ie&&(pe=Ie.R16_SNORM_EXT)),A===r.RED_INTEGER&&(J===r.UNSIGNED_BYTE&&(pe=r.R8UI),J===r.UNSIGNED_SHORT&&(pe=r.R16UI),J===r.UNSIGNED_INT&&(pe=r.R32UI),J===r.BYTE&&(pe=r.R8I),J===r.SHORT&&(pe=r.R16I),J===r.INT&&(pe=r.R32I)),A===r.RG&&(J===r.FLOAT&&(pe=r.RG32F),J===r.HALF_FLOAT&&(pe=r.RG16F),J===r.UNSIGNED_BYTE&&(pe=r.RG8),J===r.UNSIGNED_SHORT&&Ie&&(pe=Ie.RG16_EXT),J===r.SHORT&&Ie&&(pe=Ie.RG16_SNORM_EXT)),A===r.RG_INTEGER&&(J===r.UNSIGNED_BYTE&&(pe=r.RG8UI),J===r.UNSIGNED_SHORT&&(pe=r.RG16UI),J===r.UNSIGNED_INT&&(pe=r.RG32UI),J===r.BYTE&&(pe=r.RG8I),J===r.SHORT&&(pe=r.RG16I),J===r.INT&&(pe=r.RG32I)),A===r.RGB_INTEGER&&(J===r.UNSIGNED_BYTE&&(pe=r.RGB8UI),J===r.UNSIGNED_SHORT&&(pe=r.RGB16UI),J===r.UNSIGNED_INT&&(pe=r.RGB32UI),J===r.BYTE&&(pe=r.RGB8I),J===r.SHORT&&(pe=r.RGB16I),J===r.INT&&(pe=r.RGB32I)),A===r.RGBA_INTEGER&&(J===r.UNSIGNED_BYTE&&(pe=r.RGBA8UI),J===r.UNSIGNED_SHORT&&(pe=r.RGBA16UI),J===r.UNSIGNED_INT&&(pe=r.RGBA32UI),J===r.BYTE&&(pe=r.RGBA8I),J===r.SHORT&&(pe=r.RGBA16I),J===r.INT&&(pe=r.RGBA32I)),A===r.RGB&&(J===r.UNSIGNED_SHORT&&Ie&&(pe=Ie.RGB16_EXT),J===r.SHORT&&Ie&&(pe=Ie.RGB16_SNORM_EXT),J===r.UNSIGNED_INT_5_9_9_9_REV&&(pe=r.RGB9_E5),J===r.UNSIGNED_INT_10F_11F_11F_REV&&(pe=r.R11F_G11F_B10F)),A===r.RGBA){const me=Le?vc:At.getTransfer(ge);J===r.FLOAT&&(pe=r.RGBA32F),J===r.HALF_FLOAT&&(pe=r.RGBA16F),J===r.UNSIGNED_BYTE&&(pe=me===zt?r.SRGB8_ALPHA8:r.RGBA8),J===r.UNSIGNED_SHORT&&Ie&&(pe=Ie.RGBA16_EXT),J===r.SHORT&&Ie&&(pe=Ie.RGBA16_SNORM_EXT),J===r.UNSIGNED_SHORT_4_4_4_4&&(pe=r.RGBA4),J===r.UNSIGNED_SHORT_5_5_5_1&&(pe=r.RGB5_A1)}return(pe===r.R16F||pe===r.R32F||pe===r.RG16F||pe===r.RG32F||pe===r.RGBA16F||pe===r.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function _(L,A){let J;return L?A===null||A===Bi||A===ra?J=r.DEPTH24_STENCIL8:A===Si?J=r.DEPTH32F_STENCIL8:A===po&&(J=r.DEPTH24_STENCIL8,ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Bi||A===ra?J=r.DEPTH_COMPONENT24:A===Si?J=r.DEPTH_COMPONENT32F:A===po&&(J=r.DEPTH_COMPONENT16),J}function C(L,A){return U(L)===!0||L.isFramebufferTexture&&L.minFilter!==sn&&L.minFilter!==Gn?Math.log2(Math.max(A.width,A.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?A.mipmaps.length:1}function z(L){const A=new WeakRef(L);s.get(L).__ref=A,E.add(A),T.register(L,A,A)}function I(L){const A=s.get(L).__ref;A!==void 0&&(E.delete(A),T.unregister(A))}function X(L){G(L.target)}function te(L){se(L.target)}function G(L){L.removeEventListener("dispose",X),I(L),de(L),L.isVideoTexture&&g.delete(L),L.isHTMLTexture&&y.delete(L)}function se(L){L.removeEventListener("dispose",te),I(L),$(L)}function re(){for(const L of E){const A=L.deref();A!==void 0&&(A.isRenderTarget===!0?se(A):G(A))}E.clear(),y.clear()}function de(L){const A=s.get(L);if(A.__webglInit===void 0)return;const J=L.source,ye=w.get(J);if(ye){const ge=ye[A.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&Y(L),Object.keys(ye).length===0&&w.delete(J)}s.remove(L)}function Y(L){const A=s.get(L);r.deleteTexture(A.__webglTexture);const J=L.source,ye=w.get(J);delete ye[A.__cacheKey],u.memory.textures--}function $(L){const A=s.get(L);A.__depthDisposeCallback&&A.__depthDisposeCallback();const J=L.depthTexture;if(J&&J.renderTarget===L&&G(J),L.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(A.__webglFramebuffer[ge]))for(let Le=0;Le<A.__webglFramebuffer[ge].length;Le++)r.deleteFramebuffer(A.__webglFramebuffer[ge][Le]);else r.deleteFramebuffer(A.__webglFramebuffer[ge]);A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer[ge])}else{if(Array.isArray(A.__webglFramebuffer))for(let ge=0;ge<A.__webglFramebuffer.length;ge++)r.deleteFramebuffer(A.__webglFramebuffer[ge]);else r.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&r.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&r.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ge=0;ge<A.__webglColorRenderbuffer.length;ge++)A.__webglColorRenderbuffer[ge]&&r.deleteRenderbuffer(A.__webglColorRenderbuffer[ge]);A.__webglDepthRenderbuffer&&r.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const ye=L.textures;for(let ge=0,Le=ye.length;ge<Le;ge++){const Ie=s.get(ye[ge]);Ie.__webglTexture&&(r.deleteTexture(Ie.__webglTexture),u.memory.textures--),s.remove(ye[ge])}s.remove(L)}let K=0;function Q(){K=0}function F(){return K}function H(L){K=L}function De(){const L=K;return L>=o.maxTextures&&ft("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+o.maxTextures),K+=1,L}function j(L){const A=[];return A.push(L.wrapS),A.push(L.wrapT),A.push(L.wrapR||0),A.push(L.magFilter),A.push(L.minFilter),A.push(L.anisotropy),A.push(L.internalFormat),A.push(L.format),A.push(L.type),A.push(L.generateMipmaps),A.push(L.mipmapsAutoUpdate),A.push(L.premultiplyAlpha),A.push(L.flipY),A.push(L.unpackAlignment),A.push(L.colorSpace),A.join()}function ue(L,A){const J=s.get(L);if(L.isVideoTexture&&Te(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&J.__version!==L.version){const ye=L.image;if(ye===null)ft("WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)ft("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(J,L,A);return}}else L.isExternalTexture&&(J.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,J.__webglTexture,r.TEXTURE0+A)}function _e(L,A){const J=s.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&J.__version!==L.version){Mt(J,L,A);return}else L.isExternalTexture&&(J.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,J.__webglTexture,r.TEXTURE0+A)}function be(L,A){const J=s.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&J.__version!==L.version){Mt(J,L,A);return}t.bindTexture(r.TEXTURE_3D,J.__webglTexture,r.TEXTURE0+A)}function ve(L,A){const J=s.get(L);if(L.version>0&&J.__version!==L.version){Vt(J,L,A);return}t.bindTexture(r.TEXTURE_CUBE_MAP,J.__webglTexture,r.TEXTURE0+A)}const Ve={[tf]:r.REPEAT,[ir]:r.CLAMP_TO_EDGE,[nf]:r.MIRRORED_REPEAT},ct={[sn]:r.NEAREST,[hd]:r.NEAREST_MIPMAP_NEAREST,[Fm]:r.NEAREST_MIPMAP_LINEAR,[Gn]:r.LINEAR,[Fx]:r.LINEAR_MIPMAP_NEAREST,[ia]:r.LINEAR_MIPMAP_LINEAR},He={[zx]:r.NEVER,[Pg]:r.ALWAYS,[Hx]:r.LESS,[Cg]:r.LEQUAL,[Gx]:r.EQUAL,[Ng]:r.GEQUAL,[Vx]:r.GREATER,[Wx]:r.NOTEQUAL};function rt(L,A){let J=A.magFilter,ye=A.minFilter;if(A.type===Si&&A.format!==or&&A.format!==nr&&e.has("OES_texture_float_linear")===!1&&((J!==sn||ye!==sn&&ye!==hd)&&rr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=sn,ye=ye!==sn&&ye!==Gn&&A.mipmaps.length>0?hd:sn),r.texParameteri(L,r.TEXTURE_WRAP_S,Ve[A.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,Ve[A.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,Ve[A.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,ct[J]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,ct[ye]),A.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,He[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===sn||A.minFilter!==Fm&&A.minFilter!==ia||A.type===Si&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||s.get(A).__currentAnisotropy){const ge=e.get("EXT_texture_filter_anisotropic");r.texParameterf(L,ge.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,o.getMaxAnisotropy())),s.get(A).__currentAnisotropy=A.anisotropy}}}function ht(L,A){let J=!1;L.__webglInit===void 0&&(L.__webglInit=!0,A.addEventListener("dispose",X),z(A));const ye=A.source;let ge=w.get(ye);ge===void 0&&(ge={},w.set(ye,ge));const Le=j(A);if(Le!==L.__cacheKey){ge[Le]===void 0&&(ge[Le]={texture:r.createTexture(),usedTimes:0},u.memory.textures++,J=!0),ge[Le].usedTimes++;const Ie=ge[L.__cacheKey];Ie!==void 0&&(ge[L.__cacheKey].usedTimes--,Ie.usedTimes===0&&Y(A)),L.__cacheKey=Le,L.__webglTexture=ge[Le].texture}return J}function st(L,A,J){return Math.floor(Math.floor(L/J)/A)}function yt(L,A,J,ye){const Le=L.updateRanges;if(Le.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,A.width,A.height,J,ye,A.data);else{Le.sort((We,B)=>We.start-B.start);let Ie=0;for(let We=1;We<Le.length;We++){const B=Le[Ie],fe=Le[We],Me=B.start+B.count,Re=st(fe.start,A.width,4),ke=st(B.start,A.width,4);fe.start<=Me+1&&Re===ke&&st(fe.start+fe.count-1,A.width,4)===Re?B.count=Math.max(B.count,fe.start+fe.count-B.start):(++Ie,Le[Ie]=fe)}Le.length=Ie+1;const pe=t.getParameter(r.UNPACK_ROW_LENGTH),me=t.getParameter(r.UNPACK_SKIP_PIXELS),Ce=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,A.width);for(let We=0,B=Le.length;We<B;We++){const fe=Le[We],Me=Math.floor(fe.start/4),Re=Math.ceil(fe.count/4),ke=Me%A.width,Oe=Math.floor(Me/A.width),at=Re,Se=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,ke),t.pixelStorei(r.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(r.TEXTURE_2D,0,ke,Oe,at,Se,J,ye,A.data)}L.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,pe),t.pixelStorei(r.UNPACK_SKIP_PIXELS,me),t.pixelStorei(r.UNPACK_SKIP_ROWS,Ce)}}function Mt(L,A,J){let ye=r.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ye=r.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ye=r.TEXTURE_3D);const ge=ht(L,A),Le=A.source;t.bindTexture(ye,L.__webglTexture,r.TEXTURE0+J);const Ie=s.get(Le);if(Le.version!==Ie.__version||ge===!0){if(t.activeTexture(r.TEXTURE0+J),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const Se=At.getPrimaries(At.workingColorSpace),mt=A.colorSpace===Lr?null:At.getPrimaries(A.colorSpace),qe=A.colorSpace===Lr||Se===mt?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe)}t.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment);let me=P(A.image,!1,o.maxTextureSize);me=xe(A,me);const Ce=l.convert(A.format,A.colorSpace),We=l.convert(A.type);let B=N(A.internalFormat,Ce,We,A.normalized,A.colorSpace,A.isVideoTexture);rt(ye,A);let fe;const Me=A.mipmaps,Re=A.isVideoTexture!==!0,ke=Ie.__version===void 0||ge===!0,Oe=Le.dataReady,at=C(A,me);if(A.isDepthTexture)B=_(A.format===nr,A.type),ke&&(Re?t.texStorage2D(r.TEXTURE_2D,1,B,me.width,me.height):t.texImage2D(r.TEXTURE_2D,0,B,me.width,me.height,0,Ce,We,null));else if(A.isDataTexture)if(Me.length>0){Re&&ke&&t.texStorage2D(r.TEXTURE_2D,at,B,Me[0].width,Me[0].height);for(let Se=0,mt=Me.length;Se<mt;Se++)fe=Me[Se],Re?Oe&&t.texSubImage2D(r.TEXTURE_2D,Se,0,0,fe.width,fe.height,Ce,We,fe.data):t.texImage2D(r.TEXTURE_2D,Se,B,fe.width,fe.height,0,Ce,We,fe.data);A.generateMipmaps=!1}else Re?(ke&&t.texStorage2D(r.TEXTURE_2D,at,B,me.width,me.height),Oe&&yt(A,me,Ce,We)):t.texImage2D(r.TEXTURE_2D,0,B,me.width,me.height,0,Ce,We,me.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Re&&ke&&t.texStorage3D(r.TEXTURE_2D_ARRAY,at,B,Me[0].width,Me[0].height,me.depth);for(let Se=0,mt=Me.length;Se<mt;Se++)if(fe=Me[Se],A.format!==ki)if(Ce!==null)if(Re){if(Oe)if(A.layerUpdates.size>0){const qe=g0(fe.width,fe.height,A.format,A.type);for(const Be of A.layerUpdates){const pt=fe.data.subarray(Be*qe/fe.data.BYTES_PER_ELEMENT,(Be+1)*qe/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Se,0,0,Be,fe.width,fe.height,1,Ce,pt)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Se,0,0,0,fe.width,fe.height,me.depth,Ce,fe.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Se,B,fe.width,fe.height,me.depth,0,fe.data,0,0);else ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?Oe&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,Se,0,0,0,fe.width,fe.height,me.depth,Ce,We,fe.data):t.texImage3D(r.TEXTURE_2D_ARRAY,Se,B,fe.width,fe.height,me.depth,0,Ce,We,fe.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Re&&ke&&t.texStorage2D(r.TEXTURE_2D,at,B,Me[0].width,Me[0].height);for(let Se=0,mt=Me.length;Se<mt;Se++)fe=Me[Se],A.format!==ki?Ce!==null?Re?Oe&&t.compressedTexSubImage2D(r.TEXTURE_2D,Se,0,0,fe.width,fe.height,Ce,fe.data):t.compressedTexImage2D(r.TEXTURE_2D,Se,B,fe.width,fe.height,0,fe.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?Oe&&t.texSubImage2D(r.TEXTURE_2D,Se,0,0,fe.width,fe.height,Ce,We,fe.data):t.texImage2D(r.TEXTURE_2D,Se,B,fe.width,fe.height,0,Ce,We,fe.data)}else if(A.isDataArrayTexture)if(Re){if(ke&&t.texStorage3D(r.TEXTURE_2D_ARRAY,at,B,me.width,me.height,me.depth),Oe)if(A.layerUpdates.size>0){const Se=g0(me.width,me.height,A.format,A.type);for(const mt of A.layerUpdates){const qe=me.data.subarray(mt*Se/me.data.BYTES_PER_ELEMENT,(mt+1)*Se/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,mt,me.width,me.height,1,Ce,We,qe)}A.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Ce,We,me.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,B,me.width,me.height,me.depth,0,Ce,We,me.data);else if(A.isData3DTexture)Re?(ke&&t.texStorage3D(r.TEXTURE_3D,at,B,me.width,me.height,me.depth),Oe&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Ce,We,me.data)):t.texImage3D(r.TEXTURE_3D,0,B,me.width,me.height,me.depth,0,Ce,We,me.data);else if(A.isFramebufferTexture){if(ke)if(Re)t.texStorage2D(r.TEXTURE_2D,at,B,me.width,me.height);else{let Se=me.width,mt=me.height;for(let qe=0;qe<at;qe++)t.texImage2D(r.TEXTURE_2D,qe,B,Se,mt,0,Ce,We,null),Se>>=1,mt>>=1}}else if(A.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){const Se=r.canvas;if(Se.getAttribute("content")!=="drawable"&&Se.setAttribute("content","drawable"),me.hasAttribute("drawable")||me.setAttribute("drawable",""),me.parentNode!==Se){Se.appendChild(me),y.add(A),Se.onpaint=pt=>{const jt=pt.changedElements;for(const En of y)jt.includes(En.image)&&(En.needsUpdate=!0)},Se.requestPaint();return}let mt;try{mt=Se.getElementImageDefaultSize(me)}catch(pt){if(pt.name!=="InvalidStateError")throw pt;Se.requestPaint();return}const qe=Math.ceil(mt.width),Be=Math.ceil(mt.height);if(qe===0||Be===0)return;(ke||L.__width!==qe||L.__height!==Be)&&(t.texImage2D(r.TEXTURE_2D,0,r.RGBA8,qe,Be,0,r.RGBA,r.UNSIGNED_BYTE,null),L.__width=qe,L.__height=Be),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,me,{width:qe,height:Be}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(Me.length>0){if(Re&&ke){const Se=je(Me[0]);t.texStorage2D(r.TEXTURE_2D,at,B,Se.width,Se.height)}for(let Se=0,mt=Me.length;Se<mt;Se++)fe=Me[Se],Re?Oe&&t.texSubImage2D(r.TEXTURE_2D,Se,0,0,Ce,We,fe):t.texImage2D(r.TEXTURE_2D,Se,B,Ce,We,fe);A.generateMipmaps=!1}else if(Re){if(ke){const Se=je(me);t.texStorage2D(r.TEXTURE_2D,at,B,Se.width,Se.height)}Oe&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Ce,We,me)}else t.texImage2D(r.TEXTURE_2D,0,B,Ce,We,me);U(A)&&A.mipmapsAutoUpdate===!0&&D(ye),Ie.__version=Le.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Vt(L,A,J){if(A.image.length!==6)return;const ye=ht(L,A),ge=A.source;t.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+J);const Le=s.get(ge);if(ge.version!==Le.__version||ye===!0){t.activeTexture(r.TEXTURE0+J);const Ie=At.getPrimaries(At.workingColorSpace),pe=A.colorSpace===Lr?null:At.getPrimaries(A.colorSpace),me=A.colorSpace===Lr||Ie===pe?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);const Ce=A.isCompressedTexture||A.image[0].isCompressedTexture,We=A.image[0]&&A.image[0].isDataTexture,B=[];for(let Be=0;Be<6;Be++)!Ce&&!We?B[Be]=P(A.image[Be],!0,o.maxCubemapSize):B[Be]=We?A.image[Be].image:A.image[Be],B[Be]=xe(A,B[Be]);const fe=B[0],Me=l.convert(A.format,A.colorSpace),Re=l.convert(A.type);let ke=N(A.internalFormat,Me,Re,A.normalized,A.colorSpace);const Oe=A.isVideoTexture!==!0,at=Le.__version===void 0||ye===!0,Se=ge.dataReady;let mt=C(A,fe);rt(r.TEXTURE_CUBE_MAP,A);let qe;if(A.isDepthTexture){if(ke=_(A.format===nr,A.type),at)if(Oe)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,ke,fe.width,fe.height);else for(let Be=0;Be<6;Be++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,ke,fe.width,fe.height,0,Me,Re,null)}else if(Ce){Oe&&at&&t.texStorage2D(r.TEXTURE_CUBE_MAP,mt,ke,fe.width,fe.height);for(let Be=0;Be<6;Be++){qe=B[Be].mipmaps;for(let pt=0;pt<qe.length;pt++){const jt=qe[pt];A.format!==ki?Me!==null?Oe?Se&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,pt,0,0,jt.width,jt.height,Me,jt.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,pt,ke,jt.width,jt.height,0,jt.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?Se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,pt,0,0,jt.width,jt.height,Me,Re,jt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,pt,ke,jt.width,jt.height,0,Me,Re,jt.data)}}}else{if(qe=A.mipmaps,Oe&&at){qe.length>0&&mt++;const Be=je(B[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,mt,ke,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(We){Oe?Se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,B[Be].width,B[Be].height,Me,Re,B[Be].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,ke,B[Be].width,B[Be].height,0,Me,Re,B[Be].data);for(let pt=0;pt<qe.length;pt++){const En=qe[pt].image[Be].image;Oe?Se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,pt+1,0,0,En.width,En.height,Me,Re,En.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,pt+1,ke,En.width,En.height,0,Me,Re,En.data)}}else{Oe?Se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,Me,Re,B[Be]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,ke,Me,Re,B[Be]);for(let pt=0;pt<qe.length;pt++){const jt=qe[pt];Oe?Se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,pt+1,0,0,Me,Re,jt.image[Be]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,pt+1,ke,Me,Re,jt.image[Be])}}}U(A)&&A.mipmapsAutoUpdate===!0&&D(r.TEXTURE_CUBE_MAP),Le.__version=ge.version,A.onUpdate&&A.onUpdate(A)}L.__version=A.version}function Et(L,A,J,ye,ge,Le){const Ie=l.convert(J.format,J.colorSpace),pe=l.convert(J.type),me=N(J.internalFormat,Ie,pe,J.normalized,J.colorSpace),Ce=s.get(A),We=s.get(J);if(We.__renderTarget=A,!Ce.__hasExternalTextures){const B=Math.max(1,A.width>>Le),fe=Math.max(1,A.height>>Le);ge===r.TEXTURE_3D||ge===r.TEXTURE_2D_ARRAY?t.texImage3D(ge,Le,me,B,fe,A.depth,0,Ie,pe,null):t.texImage2D(ge,Le,me,B,fe,0,Ie,pe,null)}t.bindFramebuffer(r.FRAMEBUFFER,L),Pe(A)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ye,ge,We.__webglTexture,0,Ut(A)):(ge===r.TEXTURE_2D||ge>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ye,ge,We.__webglTexture,Le),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ct(L,A,J){if(r.bindRenderbuffer(r.RENDERBUFFER,L),A.depthBuffer){const ye=A.depthTexture,ge=ye&&ye.isDepthTexture?ye.type:null,Le=_(A.stencilBuffer,ge),Ie=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;Pe(A)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ut(A),Le,A.width,A.height):J?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ut(A),Le,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,Le,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Ie,r.RENDERBUFFER,L)}else{const ye=A.textures;for(let ge=0;ge<ye.length;ge++){const Le=ye[ge],Ie=l.convert(Le.format,Le.colorSpace),pe=l.convert(Le.type),me=N(Le.internalFormat,Ie,pe,Le.normalized,Le.colorSpace);Pe(A)?d.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ut(A),me,A.width,A.height):J?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ut(A),me,A.width,A.height):r.renderbufferStorage(r.RENDERBUFFER,me,A.width,A.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Nt(L,A,J){const ye=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,L),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ge=s.get(A.depthTexture);ge.__renderTarget=A;const Le=ye?A.depthTexture.image[0]:A.depthTexture.image;(!ge.__webglTexture||Le.width!==A.width||Le.height!==A.height)&&(Le.width=A.width,Le.height=A.height,A.depthTexture.needsUpdate=!0),ye?ve(A.depthTexture,0):ue(A.depthTexture,0);const Ie=ge.__webglTexture,pe=Ut(A),me=ye?r.TEXTURE_CUBE_MAP_POSITIVE_X+J:r.TEXTURE_2D,Ce=A.depthTexture.format===nr?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(A.depthTexture.format===or)Pe(A)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Ce,me,Ie,0,pe):r.framebufferTexture2D(r.FRAMEBUFFER,Ce,me,Ie,0);else if(A.depthTexture.format===nr)Pe(A)?d.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Ce,me,Ie,0,pe):r.framebufferTexture2D(r.FRAMEBUFFER,Ce,me,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ht(L){const A=s.get(L),J=L.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==L.depthTexture){const ye=L.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ye){const ge=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ye.removeEventListener("dispose",ge)};ye.addEventListener("dispose",ge),A.__depthDisposeCallback=ge}A.__boundDepthTexture=ye}if(L.depthTexture&&!A.__autoAllocateDepthBuffer)if(J)for(let ye=0;ye<6;ye++)Nt(A.__webglFramebuffer[ye],L,ye);else L.texture.mipmaps.length>0?Nt(A.__webglFramebuffer[0],L,0):Nt(A.__webglFramebuffer,L,0);else if(J){A.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[ye]),A.__webglDepthbuffer[ye]===void 0)A.__webglDepthbuffer[ye]=r.createRenderbuffer(),Ct(A.__webglDepthbuffer[ye],L,!1);else{const ge=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Le=A.__webglDepthbuffer[ye];r.bindRenderbuffer(r.RENDERBUFFER,Le),r.framebufferRenderbuffer(r.FRAMEBUFFER,ge,r.RENDERBUFFER,Le)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=r.createRenderbuffer(),Ct(A.__webglDepthbuffer,L,!1);else{const ge=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Le=A.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Le),r.framebufferRenderbuffer(r.FRAMEBUFFER,ge,r.RENDERBUFFER,Le)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function en(L,A,J){const ye=s.get(L);A!==void 0&&Et(ye.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),J!==void 0&&Ht(L)}function bt(L){const A=L.texture,J=s.get(L),ye=s.get(A);L.addEventListener("dispose",te),z(L);const ge=L.textures,Le=L.isWebGLCubeRenderTarget===!0,Ie=ge.length>1;if(Ie||(ye.__webglTexture===void 0&&(ye.__webglTexture=r.createTexture()),ye.__version=A.version,u.memory.textures++),Le){J.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(A.mipmaps.length>0){J.__webglFramebuffer[pe]=[];for(let me=0;me<A.mipmaps.length;me++)J.__webglFramebuffer[pe][me]=r.createFramebuffer()}else J.__webglFramebuffer[pe]=r.createFramebuffer()}else{if(A.mipmaps.length>0){J.__webglFramebuffer=[];for(let pe=0;pe<A.mipmaps.length;pe++)J.__webglFramebuffer[pe]=r.createFramebuffer()}else J.__webglFramebuffer=r.createFramebuffer();if(Ie)for(let pe=0,me=ge.length;pe<me;pe++){const Ce=s.get(ge[pe]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=r.createTexture(),u.memory.textures++)}if(L.samples>0&&Pe(L)===!1){J.__webglMultisampledFramebuffer=r.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let pe=0;pe<ge.length;pe++){const me=ge[pe];J.__webglColorRenderbuffer[pe]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,J.__webglColorRenderbuffer[pe]);const Ce=l.convert(me.format,me.colorSpace),We=l.convert(me.type),B=N(me.internalFormat,Ce,We,me.normalized,me.colorSpace,L.isXRRenderTarget===!0),fe=Ut(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,fe,B,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pe,r.RENDERBUFFER,J.__webglColorRenderbuffer[pe])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(J.__webglDepthRenderbuffer=r.createRenderbuffer(),Ct(J.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Le){t.bindTexture(r.TEXTURE_CUBE_MAP,ye.__webglTexture),rt(r.TEXTURE_CUBE_MAP,A);for(let pe=0;pe<6;pe++)if(A.mipmaps.length>0)for(let me=0;me<A.mipmaps.length;me++)Et(J.__webglFramebuffer[pe][me],L,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,me);else Et(J.__webglFramebuffer[pe],L,A,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);U(A)?D(r.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Ie){for(let pe=0,me=ge.length;pe<me;pe++){const Ce=ge[pe],We=s.get(Ce);let B=r.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(B=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(B,We.__webglTexture),rt(B,Ce),Et(J.__webglFramebuffer,L,Ce,r.COLOR_ATTACHMENT0+pe,B,0),U(Ce)&&D(B)}t.unbindTexture()}else{let pe=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(pe=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(pe,ye.__webglTexture),rt(pe,A),A.mipmaps.length>0)for(let me=0;me<A.mipmaps.length;me++)Et(J.__webglFramebuffer[me],L,A,r.COLOR_ATTACHMENT0,pe,me);else Et(J.__webglFramebuffer,L,A,r.COLOR_ATTACHMENT0,pe,0);U(A)?D(pe):A.mipmaps.length>0&&r.texParameteri(pe,r.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&Ht(L)}function q(L){const A=L.textures;for(let J=0,ye=A.length;J<ye;J++){const ge=A[J];if(U(ge)&&ge.mipmapsAutoUpdate===!0){const Le=O(L),Ie=s.get(ge).__webglTexture;t.bindTexture(Le,Ie),D(Le),t.unbindTexture()}}}const un=[];function Ot(L){if(L.samples>0){if(Pe(L)===!1){const A=L.textures,J=L.width,ye=L.height;let ge=r.COLOR_BUFFER_BIT;const Le=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ie=s.get(L),pe=A.length>1;if(pe)for(let Ce=0;Ce<A.length;Ce++)t.bindFramebuffer(r.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ce,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Ie.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ce,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Ce=0;Ce<A.length;Ce++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ge|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ge|=r.STENCIL_BUFFER_BIT)),pe){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ce]);const We=s.get(A[Ce]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,We,0)}r.blitFramebuffer(0,0,J,ye,0,0,J,ye,ge,r.NEAREST),h===!0&&(un.length=0,un.push(r.COLOR_ATTACHMENT0+Ce),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&un.push(Le),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,un))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),pe)for(let Ce=0;Ce<A.length;Ce++){t.bindFramebuffer(r.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ce,r.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ce]);const We=s.get(A[Ce]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Ie.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Ce,r.TEXTURE_2D,We,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&h){const A=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[A])}}}function Ut(L){return Math.min(o.maxSamples,L.samples)}function Pe(L){const A=s.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Te(L){const A=u.render.frame;g.get(L)!==A&&(g.set(L,A),L.update())}function xe(L,A){const J=L.colorSpace,ye=L.format,ge=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||J!==_c&&J!==Lr&&(At.getTransfer(J)===zt?(ye!==ki||ge!==si)&&ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):kt("WebGLTextures: Unsupported texture color space:",J)),A}function je(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(p.width=L.naturalWidth||L.width,p.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(p.width=L.displayWidth,p.height=L.displayHeight):(p.width=L.width,p.height=L.height),p}this.allocateTextureUnit=De,this.resetTextureUnits=Q,this.getTextureUnits=F,this.setTextureUnits=H,this.setTexture2D=ue,this.setTexture2DArray=_e,this.setTexture3D=be,this.setTextureCube=ve,this.rebindTextures=en,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=Pe,this.dispose=re}function E3(r,e){function t(s,o=Lr){let l;const u=At.getTransfer(o);if(s===si)return r.UNSIGNED_BYTE;if(s===Wf)return r.UNSIGNED_SHORT_4_4_4_4;if(s===Xf)return r.UNSIGNED_SHORT_5_5_5_1;if(s===wg)return r.UNSIGNED_INT_5_9_9_9_REV;if(s===Tg)return r.UNSIGNED_INT_10F_11F_11F_REV;if(s===Mg)return r.BYTE;if(s===Eg)return r.SHORT;if(s===po)return r.UNSIGNED_SHORT;if(s===Vf)return r.INT;if(s===Bi)return r.UNSIGNED_INT;if(s===Si)return r.FLOAT;if(s===zi)return r.HALF_FLOAT;if(s===Ag)return r.ALPHA;if(s===bg)return r.RGB;if(s===ki)return r.RGBA;if(s===or)return r.DEPTH_COMPONENT;if(s===nr)return r.DEPTH_STENCIL;if(s===Rg)return r.RED;if(s===jf)return r.RED_INTEGER;if(s===rs)return r.RG;if(s===$f)return r.RG_INTEGER;if(s===qf)return r.RGBA_INTEGER;if(s===ac||s===oc||s===lc||s===cc)if(u===zt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(s===ac)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===oc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===lc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===cc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(s===ac)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===oc)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===lc)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===cc)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===rf||s===sf||s===af||s===of)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(s===rf)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===sf)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===af)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===of)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===lf||s===cf||s===uf||s===df||s===ff||s===mc||s===hf)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(s===lf||s===cf)return u===zt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(s===uf)return u===zt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC;if(s===df)return l.COMPRESSED_R11_EAC;if(s===ff)return l.COMPRESSED_SIGNED_R11_EAC;if(s===mc)return l.COMPRESSED_RG11_EAC;if(s===hf)return l.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===pf||s===mf||s===gf||s===_f||s===vf||s===xf||s===Sf||s===yf||s===Mf||s===Ef||s===wf||s===Tf||s===Af||s===bf)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(s===pf)return u===zt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===mf)return u===zt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===gf)return u===zt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===_f)return u===zt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===vf)return u===zt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===xf)return u===zt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Sf)return u===zt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===yf)return u===zt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Mf)return u===zt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Ef)return u===zt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===wf)return u===zt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Tf)return u===zt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Af)return u===zt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===bf)return u===zt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Rf||s===Cf||s===Nf)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(s===Rf)return u===zt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Cf)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Nf)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Pf||s===Lf||s===gc||s===Df)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(s===Pf)return l.COMPRESSED_RED_RGTC1_EXT;if(s===Lf)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===gc)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Df)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===ra?r.UNSIGNED_INT_24_8:r[s]!==void 0?r[s]:null}return{convert:t}}const w3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,T3=`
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

}`;class A3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const s=new Hg(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,s=new os({vertexShader:w3,fragmentShader:T3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new as(new bc(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class b3 extends ls{constructor(e,t){super();const s=this;let o=null,l=1,u=null,d="local-floor",h=1,p=null,g=null,y=null,x=null,w=null,E=null;const T=typeof XRWebGLBinding<"u",v=new A3,S={},P=t.getContextAttributes();let U=null,D=null;const O=[],N=[],_=new It;let C=null,z=null;const I=new xi;I.viewport=new an;const X=new xi;X.viewport=new an;const te=[I,X],G=new U1;let se=null,re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ue=O[j];return ue===void 0&&(ue=new wd,O[j]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(j){let ue=O[j];return ue===void 0&&(ue=new wd,O[j]=ue),ue.getGripSpace()},this.getHand=function(j){let ue=O[j];return ue===void 0&&(ue=new wd,O[j]=ue),ue.getHandSpace()};function de(j){const ue=N.indexOf(j.inputSource);if(ue===-1)return;const _e=O[ue];_e!==void 0&&(_e.update(j.inputSource,j.frame,p||u),_e.dispatchEvent({type:j.type,data:j.inputSource}))}function Y(){o.removeEventListener("select",de),o.removeEventListener("selectstart",de),o.removeEventListener("selectend",de),o.removeEventListener("squeeze",de),o.removeEventListener("squeezestart",de),o.removeEventListener("squeezeend",de),o.removeEventListener("end",Y),o.removeEventListener("inputsourceschange",$);for(let j=0;j<O.length;j++){const ue=N[j];ue!==null&&(N[j]=null,O[j].disconnect(ue))}se=null,re=null,v.reset();for(const j in S)delete S[j];if(e.setRenderTarget(U),w=null,x=null,y=null,o=null,D=null,De.stop(),s.isPresenting=!1,e.setPixelRatio(C),e.setSize(_.width,_.height,!1),z!==null){const j=z.camera;j.fov=z.fov,j.zoom=z.zoom,j.updateProjectionMatrix(),z=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){l=j,s.isPresenting===!0&&ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){d=j,s.isPresenting===!0&&ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||u},this.setReferenceSpace=function(j){p=j},this.getBaseLayer=function(){return x!==null?x:w},this.getBinding=function(){return y===null&&T&&(y=new XRWebGLBinding(o,t)),y},this.getFrame=function(){return E},this.getSession=function(){return o},this.setSession=async function(j){if(o=j,o!==null){if(U=e.getRenderTarget(),o.addEventListener("select",de),o.addEventListener("selectstart",de),o.addEventListener("selectend",de),o.addEventListener("squeeze",de),o.addEventListener("squeezestart",de),o.addEventListener("squeezeend",de),o.addEventListener("end",Y),o.addEventListener("inputsourceschange",$),P.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(_),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,be=null,ve=null;P.depth&&(ve=P.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=P.stencil?nr:or,be=P.stencil?ra:Bi);const Ve={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:l};y=this.getBinding(),x=y.createProjectionLayer(Ve),o.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),D=new Oi(x.textureWidth,x.textureHeight,{format:ki,type:si,depthTexture:new sa(x.textureWidth,x.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:P.stencil,colorSpace:e.outputColorSpace,samples:P.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}else{const _e={antialias:P.antialias,alpha:!0,depth:P.depth,stencil:P.stencil,framebufferScaleFactor:l};w=new XRWebGLLayer(o,t,_e),o.updateRenderState({baseLayer:w}),e.setPixelRatio(1),e.setSize(w.framebufferWidth,w.framebufferHeight,!1),D=new Oi(w.framebufferWidth,w.framebufferHeight,{format:ki,type:si,colorSpace:e.outputColorSpace,stencilBuffer:P.stencil,resolveDepthBuffer:w.ignoreDepthValues===!1,resolveStencilBuffer:w.ignoreDepthValues===!1,storeMultisampledDepthBuffer:w.ignoreDepthValues===!1,storeMultisampledStencilBuffer:w.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(h),p=null,u=await o.requestReferenceSpace(d),De.setContext(o),De.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function $(j){for(let ue=0;ue<j.removed.length;ue++){const _e=j.removed[ue],be=N.indexOf(_e);be>=0&&(N[be]=null,O[be].disconnect(_e))}for(let ue=0;ue<j.added.length;ue++){const _e=j.added[ue];let be=N.indexOf(_e);if(be===-1){for(let Ve=0;Ve<O.length;Ve++)if(Ve>=N.length){N.push(_e),be=Ve;break}else if(N[Ve]===null){N[Ve]=_e,be=Ve;break}if(be===-1)break}const ve=O[be];ve&&ve.connect(_e)}}function K(j,ue){ue===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ue.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(o===null)return;let ue=j.near,_e=j.far;v.texture!==null&&(v.depthNear>0&&(ue=v.depthNear),v.depthFar>0&&(_e=v.depthFar)),G.near=X.near=I.near=ue,G.far=X.far=I.far=_e,(se!==G.near||re!==G.far)&&(o.updateRenderState({depthNear:G.near,depthFar:G.far}),se=G.near,re=G.far),G.layers.mask=j.layers.mask|6,I.layers.mask=G.layers.mask&-5,X.layers.mask=G.layers.mask&-3;const be=j.parent,ve=G.cameras;K(G,be);for(let Ve=0;Ve<ve.length;Ve++)K(ve[Ve],be);G.projectionMatrix.copy(I.projectionMatrix),G.projectionMatrixInverse.copy(I.projectionMatrixInverse),z===null&&j.isPerspectiveCamera&&(z={camera:j,fov:j.fov,zoom:j.zoom}),Q(j,G,be)};function Q(j,ue,_e){_e===null?j.matrix.copy(ue.matrixWorld):(j.matrix.copy(_e.matrixWorld),j.matrix.invert(),j.matrix.multiply(ue.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ue.projectionMatrix),j.projectionMatrixInverse.copy(ue.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=If*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(x===null&&w===null))return h},this.setFoveation=function(j){h=j,x!==null&&(x.fixedFoveation=j),w!==null&&w.fixedFoveation!==void 0&&(w.fixedFoveation=j)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(G)},this.getCameraTexture=function(j){return S[j]};let F=null;function H(j,ue){if(g=ue.getViewerPose(p||u),E=ue,g!==null){const _e=g.views;w!==null&&(e.setRenderTargetFramebuffer(D,w.framebuffer),e.setRenderTarget(D));let be=!1;_e.length!==G.cameras.length&&(G.cameras.length=0,be=!0);for(let He=0;He<_e.length;He++){const rt=_e[He];let ht=null;if(w!==null)ht=w.getViewport(rt);else{const yt=y.getViewSubImage(x,rt);ht=yt.viewport,He===0&&(e.setRenderTargetTextures(D,yt.colorTexture,yt.depthStencilTexture),e.setRenderTarget(D))}let st=te[He];st===void 0&&(st=new xi,st.layers.enable(He),st.viewport=new an,te[He]=st),st.matrix.fromArray(rt.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(rt.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(ht.x,ht.y,ht.width,ht.height),He===0&&(G.matrix.copy(st.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),be===!0&&G.cameras.push(st)}const ve=o.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&T){y=s.getBinding();const He=y.getDepthInformation(_e[0]);He&&He.isValid&&He.texture&&v.init(He,o.renderState)}if(ve&&ve.includes("camera-access")&&T){e.state.unbindTexture(),y=s.getBinding();for(let He=0;He<_e.length;He++){const rt=_e[He].camera;if(rt){let ht=S[rt];ht||(ht=new Hg,S[rt]=ht);const st=y.getCameraImage(rt);ht.sourceTexture=st}}}}for(let _e=0;_e<O.length;_e++){const be=N[_e],ve=O[_e];be!==null&&ve!==void 0&&ve.update(be,ue,p||u)}F&&F(j,ue),ue.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ue}),E=null}const De=new Wg;De.setAnimationLoop(H),this.setAnimationLoop=function(j){F=j},this.dispose=function(){}}}const R3=new Qt,t_=new gt;t_.set(-1,0,0,0,1,0,0,0,1);function C3(r,e){function t(v,S){v.matrixAutoUpdate===!0&&v.updateMatrix(),S.value.copy(v.matrix)}function s(v,S){S.color.getRGB(v.fogColor.value,Gg(r)),S.isFog?(v.fogNear.value=S.near,v.fogFar.value=S.far):S.isFogExp2&&(v.fogDensity.value=S.density)}function o(v,S,P,U,D){S.isNodeMaterial?S.uniformsNeedUpdate=!1:S.isMeshBasicMaterial?l(v,S):S.isMeshLambertMaterial?(l(v,S),S.envMap&&(v.envMapIntensity.value=S.envMapIntensity)):S.isMeshToonMaterial?(l(v,S),y(v,S)):S.isMeshPhongMaterial?(l(v,S),g(v,S),S.envMap&&(v.envMapIntensity.value=S.envMapIntensity)):S.isMeshStandardMaterial?(l(v,S),x(v,S),S.isMeshPhysicalMaterial&&w(v,S,D)):S.isMeshMatcapMaterial?(l(v,S),E(v,S)):S.isMeshDepthMaterial?l(v,S):S.isMeshDistanceMaterial?(l(v,S),T(v,S)):S.isMeshNormalMaterial?l(v,S):S.isLineBasicMaterial?(u(v,S),S.isLineDashedMaterial&&d(v,S)):S.isPointsMaterial?h(v,S,P,U):S.isSpriteMaterial?p(v,S):S.isShadowMaterial?(v.color.value.copy(S.color),v.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function l(v,S){v.opacity.value=S.opacity,S.color&&v.diffuse.value.copy(S.color),S.emissive&&v.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(v.map.value=S.map,t(S.map,v.mapTransform)),S.alphaMap&&(v.alphaMap.value=S.alphaMap,t(S.alphaMap,v.alphaMapTransform)),S.bumpMap&&(v.bumpMap.value=S.bumpMap,t(S.bumpMap,v.bumpMapTransform),v.bumpScale.value=S.bumpScale,S.side===Vn&&(v.bumpScale.value*=-1)),S.normalMap&&(v.normalMap.value=S.normalMap,t(S.normalMap,v.normalMapTransform),v.normalScale.value.copy(S.normalScale),S.side===Vn&&v.normalScale.value.negate()),S.displacementMap&&(v.displacementMap.value=S.displacementMap,t(S.displacementMap,v.displacementMapTransform),v.displacementScale.value=S.displacementScale,v.displacementBias.value=S.displacementBias),S.emissiveMap&&(v.emissiveMap.value=S.emissiveMap,t(S.emissiveMap,v.emissiveMapTransform)),S.specularMap&&(v.specularMap.value=S.specularMap,t(S.specularMap,v.specularMapTransform)),S.alphaTest>0&&(v.alphaTest.value=S.alphaTest);const P=e.get(S),U=P.envMap,D=P.envMapRotation;U&&(v.envMap.value=U,v.envMapRotation.value.setFromMatrix4(R3.makeRotationFromEuler(D)).transpose(),U.isCubeTexture&&U.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(t_),v.reflectivity.value=S.reflectivity,v.ior.value=S.ior,v.refractionRatio.value=S.refractionRatio),S.lightMap&&(v.lightMap.value=S.lightMap,v.lightMapIntensity.value=S.lightMapIntensity,t(S.lightMap,v.lightMapTransform)),S.aoMap&&(v.aoMap.value=S.aoMap,v.aoMapIntensity.value=S.aoMapIntensity,t(S.aoMap,v.aoMapTransform))}function u(v,S){v.diffuse.value.copy(S.color),v.opacity.value=S.opacity,S.map&&(v.map.value=S.map,t(S.map,v.mapTransform))}function d(v,S){v.dashSize.value=S.dashSize,v.totalSize.value=S.dashSize+S.gapSize,v.scale.value=S.scale}function h(v,S,P,U){v.diffuse.value.copy(S.color),v.opacity.value=S.opacity,v.size.value=S.size*P,v.scale.value=U*.5,S.map&&(v.map.value=S.map,t(S.map,v.uvTransform)),S.alphaMap&&(v.alphaMap.value=S.alphaMap,t(S.alphaMap,v.alphaMapTransform)),S.alphaTest>0&&(v.alphaTest.value=S.alphaTest)}function p(v,S){v.diffuse.value.copy(S.color),v.opacity.value=S.opacity,v.rotation.value=S.rotation,S.map&&(v.map.value=S.map,t(S.map,v.mapTransform)),S.alphaMap&&(v.alphaMap.value=S.alphaMap,t(S.alphaMap,v.alphaMapTransform)),S.alphaTest>0&&(v.alphaTest.value=S.alphaTest)}function g(v,S){v.specular.value.copy(S.specular),v.shininess.value=Math.max(S.shininess,1e-4)}function y(v,S){S.gradientMap&&(v.gradientMap.value=S.gradientMap)}function x(v,S){v.metalness.value=S.metalness,S.metalnessMap&&(v.metalnessMap.value=S.metalnessMap,t(S.metalnessMap,v.metalnessMapTransform)),v.roughness.value=S.roughness,S.roughnessMap&&(v.roughnessMap.value=S.roughnessMap,t(S.roughnessMap,v.roughnessMapTransform)),S.envMap&&(v.envMapIntensity.value=S.envMapIntensity)}function w(v,S,P){v.ior.value=S.ior,S.diffuseRoughness>0&&(v.diffuseRoughness.value=S.diffuseRoughness,S.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=S.diffuseRoughnessMap,t(S.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),S.sheen>0&&(v.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),v.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(v.sheenColorMap.value=S.sheenColorMap,t(S.sheenColorMap,v.sheenColorMapTransform)),S.sheenRoughnessMap&&(v.sheenRoughnessMap.value=S.sheenRoughnessMap,t(S.sheenRoughnessMap,v.sheenRoughnessMapTransform))),S.clearcoat>0&&(v.clearcoat.value=S.clearcoat,v.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(v.clearcoatMap.value=S.clearcoatMap,t(S.clearcoatMap,v.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,t(S.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(v.clearcoatNormalMap.value=S.clearcoatNormalMap,t(S.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===Vn&&v.clearcoatNormalScale.value.negate())),S.dispersion>0&&(v.dispersion.value=S.dispersion),S.retroreflectivity>0&&(v.retroreflectivity.value=S.retroreflectivity),S.iridescence>0&&(v.iridescence.value=S.iridescence,v.iridescenceIOR.value=S.iridescenceIOR,v.iridescenceThicknessMinimum.value=S.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=S.iridescenceThicknessMaximum,S.iridescenceMap&&(v.iridescenceMap.value=S.iridescenceMap,t(S.iridescenceMap,v.iridescenceMapTransform)),S.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=S.iridescenceThicknessMap,t(S.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),S.transmission>0&&(v.transmission.value=S.transmission,v.transmissionSamplerMap.value=P.texture,v.transmissionSamplerSize.value.set(P.width,P.height),S.transmissionMap&&(v.transmissionMap.value=S.transmissionMap,t(S.transmissionMap,v.transmissionMapTransform)),v.thickness.value=S.thickness,S.thicknessMap&&(v.thicknessMap.value=S.thicknessMap,t(S.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=S.attenuationDistance,v.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(v.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(v.anisotropyMap.value=S.anisotropyMap,t(S.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=S.specularIntensity,v.specularColor.value.copy(S.specularColor),S.specularColorMap&&(v.specularColorMap.value=S.specularColorMap,t(S.specularColorMap,v.specularColorMapTransform)),S.specularIntensityMap&&(v.specularIntensityMap.value=S.specularIntensityMap,t(S.specularIntensityMap,v.specularIntensityMapTransform))}function E(v,S){S.matcap&&(v.matcap.value=S.matcap)}function T(v,S){const P=e.get(S).light;v.referencePosition.value.setFromMatrixPosition(P.matrixWorld),v.nearDistance.value=P.shadow.camera.near,v.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:o}}function N3(r,e,t,s){let o={},l={};function u(P,U){const D=U.program;s.uniformBlockBinding(P,D,o[P.id])}function d(P,U){let D=o[P.id];D===void 0&&(E(P),D=h(P),o[P.id]=D,P.addEventListener("dispose",v));const O=U.program;s.updateUBOMapping(P,O);const N=e.render.frame;l[P.id]!==N&&(p(P),l[P.id]=N)}function h(P){const U=r.createBuffer(),D=P.__size,O=P.usage;return r.bindBuffer(r.UNIFORM_BUFFER,U),r.bufferData(r.UNIFORM_BUFFER,D,O),r.bindBuffer(r.UNIFORM_BUFFER,null),U}function p(P){const U=o[P.id],D=P.uniforms,O=P.__cache;r.bindBuffer(r.UNIFORM_BUFFER,U);for(let N=0,_=D.length;N<_;N++){const C=D[N];if(Array.isArray(C))for(let z=0,I=C.length;z<I;z++)g(C[z],N,z,O);else g(C,N,0,O)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function g(P,U,D,O){if(x(P,U,D,O)===!0){const N=P.__offset,_=P.value;if(Array.isArray(_)){let C=0;for(let z=0;z<_.length;z++){const I=_[z],X=T(I,!0);y(I,P.__data,C),C+=X.storage/Float32Array.BYTES_PER_ELEMENT}}else y(_,P.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,N,P.__data)}}function y(P,U,D){typeof P=="number"||typeof P=="boolean"?U[D]=P:P.isMatrix3?(U[D]=P.elements[0],U[D+1]=P.elements[1],U[D+2]=P.elements[2],U[D+3]=0,U[D+4]=P.elements[3],U[D+5]=P.elements[4],U[D+6]=P.elements[5],U[D+7]=0,U[D+8]=P.elements[6],U[D+9]=P.elements[7],U[D+10]=P.elements[8],U[D+11]=0):ArrayBuffer.isView(P)?U.set(P.subarray(0,U.length-D),D):P.toArray(U,D)}function x(P,U,D,O){const N=P.value,_=U+"_"+D;if(Array.isArray(N)){O[_]===void 0&&(O[_]=[]);const C=O[_];let z=!1;for(let I=0;I<N.length;I++)w(N[I],C,I)===!0&&(z=!0);return z}return w(N,O,_)}function w(P,U,D){if(U[D]===void 0)return typeof P=="number"||typeof P=="boolean"?U[D]=P:ArrayBuffer.isView(P)?U[D]=P.slice():U[D]=P.clone(),!0;{const O=U[D];if(typeof P=="number"||typeof P=="boolean"){if(O!==P)return U[D]=P,!0}else{if(ArrayBuffer.isView(P))return!0;if(O.equals(P)===!1)return O.copy(P),!0}}return!1}function E(P){const U=P.uniforms;let D=0;const O=16;for(let _=0,C=U.length;_<C;_++){const z=Array.isArray(U[_])?U[_]:[U[_]];for(let I=0,X=z.length;I<X;I++){const te=z[I],G=Array.isArray(te.value)?te.value:[te.value],se=Array.isArray(U[_])||Array.isArray(te.value);let re=D;for(let Y=0,$=G.length;Y<$;Y++){const K=G[Y],Q=T(K,se),F=D%O,H=F%Q.boundary,De=F+H;D+=H,De!==0&&O-De<Q.storage&&(D+=O-De),Y===0&&(re=D),D+=Q.storage}const de=te.type==="int"?Int32Array:te.type==="uint"?Uint32Array:Float32Array;te.__data=new de((D-re)/Float32Array.BYTES_PER_ELEMENT),te.__offset=re}}const N=D%O;return N>0&&(D+=O-N),P.__size=D,P.__cache={},this}function T(P,U){const D={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(D.boundary=4,D.storage=4):P.isVector2?(D.boundary=8,D.storage=8):P.isVector3||P.isColor?(D.boundary=16,D.storage=12):P.isVector4?(D.boundary=16,D.storage=16):P.isMatrix3?(D.boundary=16,D.storage=48):P.isMatrix4?(D.boundary=16,D.storage=64):P.isTexture?ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(P)?(D.boundary=16,D.storage=P.byteLength):ft("WebGLRenderer: Unsupported uniform value type.",P),U===!0&&(D.boundary=16,D.storage=Math.ceil(D.storage/16)*16),D}function v(P){const U=P.target;U.removeEventListener("dispose",v),r.deleteBuffer(o[U.id]),delete o[U.id],delete l[U.id]}function S(){for(const P in o)r.deleteBuffer(o[P]);o={},l={}}return{bind:u,update:d,dispose:S}}const P3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ui=null;function L3(){return Ui===null&&(Ui=new M1(P3,16,16,rs,zi),Ui.name="DFG_LUT",Ui.minFilter=Gn,Ui.magFilter=Gn,Ui.wrapS=ir,Ui.wrapT=ir,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}class D3{constructor(e={}){const{canvas:t=$x(),context:s=null,depth:o=!0,stencil:l=!1,alpha:u=!1,antialias:d=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:p=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:y=!1,reversedDepthBuffer:x=!1,outputBufferType:w=si}=e;this.isWebGLRenderer=!0;let E;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=s.getContextAttributes().alpha}else E=u;const T=w,v=new Set([qf,$f,jf]),S=new Set([si,Bi,po,ra,Wf,Xf]),P=new Uint32Array(4),U=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]};let O=null,N=null;const _=[],C=[];let z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=sr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const I=this;let X=!1,te=null,G=null,se=null,re=null;this._outputColorSpace=ri;let de=0,Y=0,$=null,K=-1,Q=null;const F=new an,H=new an;let De=null;const j=new Dt(0);let ue=0,_e=t.width,be=t.height,ve=1,Ve=null,ct=null;const He=new an(0,0,_e,be),rt=new an(0,0,_e,be);let ht=!1;const st=new yc,yt=new Jf;let Mt=!1,Vt=!1;const Et=new Qt,Ct=new le,Nt=new an,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let en=!1;function bt(){return $===null?ve:1}let q=s;function un(R,V){return t.getContext(R,V)}let Ot,Ut,Pe,Te,xe,je,L,A,J,ye,ge,Le,Ie,pe,me,Ce,We,B,fe,Me,Re,ke,Oe;try{const R={alpha:!0,depth:o,stencil:l,antialias:d,premultipliedAlpha:h,preserveDrawingBuffer:p,powerPreference:g,failIfMajorPerformanceCaveat:y};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Gf}`),t.addEventListener("webglcontextlost",mt,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",Be,!1),q===null){const V="webgl2";if(q=un(V,R),q===null)throw un(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}at()}catch(R){throw t.removeEventListener("webglcontextlost",mt,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),kt("WebGLRenderer: "+R.message),R}function at(){Ot=new FM(q),Ot.init(),Re=new E3(q,Ot),Ut=new TM(q,Ot,e,Re),Pe=new y3(q,Ot),Ut.reversedDepthBuffer&&x&&Pe.buffers.depth.setReversed(!0),G=q.createFramebuffer(),se=q.createFramebuffer(),re=q.createFramebuffer(),Te=new BM(q),xe=new o3,je=new M3(q,Ot,Pe,xe,Ut,Re,Te),L=new UM(I),A=new k1(q),ke=new EM(q,A),J=new kM(q,A,Te,ke),ye=new HM(q,J,A,ke,Te),B=new zM(q,Ut,je),me=new AM(xe),ge=new a3(I,L,Ot,Ut,ke,me),Le=new C3(I,xe),Ie=new c3,pe=new m3(Ot),We=new MM(I,L,Pe,ye,E,h),Ce=new S3(I,ye,Ut),Oe=new N3(q,Te,Ut,Pe),fe=new wM(q,Ot,Te),Me=new OM(q,Ot,Te),Te.programs=ge.programs,I.capabilities=Ut,I.extensions=Ot,I.properties=xe,I.renderLists=Ie,I.shadowMap=Ce,I.state=Pe,I.info=Te}T!==si&&(z=new VM(T,t.width,t.height,d,o,l));const Se=new b3(I,q);this.xr=Se,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const R=Ot.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Ot.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(R){R===void 0||R===ve||(ve=R,this.setSize(_e,be,!1))},this.getSize=function(R){return R.set(_e,be)},this.setSize=function(R,V,ae=!0){if(Se.isPresenting){ft("WebGLRenderer: Can't change size while VR device is presenting.");return}_e=R,be=V,t.width=Math.floor(R*ve),t.height=Math.floor(V*ve),ae===!0&&(t.style.width=R+"px",t.style.height=V+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(_e*ve,be*ve).floor()},this.setDrawingBufferSize=function(R,V,ae){_e=R,be=V,ve=ae,t.width=Math.floor(R*ae),t.height=Math.floor(V*ae),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,R,V)},this.setEffects=function(R){if(T===si){kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let V=0;V<R.length;V++)if(R[V].isOutputPass===!0){ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(F)},this.getViewport=function(R){return R.copy(He)},this.setViewport=function(R,V,ae,ne){R.isVector4?He.set(R.x,R.y,R.z,R.w):He.set(R,V,ae,ne),Pe.viewport(F.copy(He).multiplyScalar(bt()).round())},this.getScissor=function(R){return R.copy(rt)},this.setScissor=function(R,V,ae,ne){R.isVector4?rt.set(R.x,R.y,R.z,R.w):rt.set(R,V,ae,ne),Pe.scissor(H.copy(rt).multiplyScalar(bt()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(R){Pe.setScissorTest(ht=R)},this.setOpaqueSort=function(R){Ve=R},this.setTransparentSort=function(R){ct=R},this.getClearColor=function(R){return R.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor(...arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,ae=!0){let ne=0;if(R){let ee=!1;if($!==null){const Ue=$.texture.format;ee=v.has(Ue)}if(ee){const Ue=$.texture.type,Ye=S.has(Ue),Fe=We.getClearColor(),ze=We.getClearAlpha(),nt=Fe.r,it=Fe.g,_t=Fe.b;Ye?(P[0]=nt,P[1]=it,P[2]=_t,P[3]=ze,q.clearBufferuiv(q.COLOR,0,P)):(U[0]=nt,U[1]=it,U[2]=_t,U[3]=ze,q.clearBufferiv(q.COLOR,0,U))}else ne|=q.COLOR_BUFFER_BIT}V&&(ne|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(ne|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&q.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),te=R},this.dispose=function(){t.removeEventListener("webglcontextlost",mt,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),z!==null&&z.dispose(),We.dispose(),Ie.dispose(),pe.dispose(),je.dispose(),xe.dispose(),L.dispose(),ye.dispose(),J.dispose(),ke.dispose(),Oe.dispose(),ge.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",xo),Se.removeEventListener("sessionend",Ti),Ai.stop()};function mt(R){R.preventDefault(),Hm("WebGLRenderer: Context Lost."),X=!0}function qe(){Hm("WebGLRenderer: Context Restored."),X=!1;const R=Te.autoReset,V=Ce.enabled,ae=Ce.autoUpdate,ne=Ce.needsUpdate,ee=Ce.type;at(),Te.autoReset=R,Ce.enabled=V,Ce.autoUpdate=ae,Ce.needsUpdate=ne,Ce.type=ee}function Be(R){kt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function pt(R){const V=R.target;V.removeEventListener("dispose",pt),jt(V)}function jt(R){En(R),xe.remove(R)}function En(R){const V=xe.get(R).programs;V!==void 0&&(V.forEach(function(ae){ge.releaseProgram(ae)}),(R.isShaderMaterial||R.isNodeMaterial)&&ge.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,ae,ne,ee,Ue){V===null&&(V=Ht);const Ye=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Fe=_a(R,V,ae,ne,ee);Pe.setMaterial(ne,Ye);let ze=ae.index,nt=1;if(ne.wireframe===!0){if(ze=J.getWireframeAttribute(ae),ze===void 0)return;nt=2}const it=ae.drawRange,_t=ae.attributes.position;let Je=it.start*nt,vt=(it.start+it.count)*nt;Ue!==null&&(Je=Math.max(Je,Ue.start*nt),vt=Math.min(vt,(Ue.start+Ue.count)*nt)),ze!==null?(Je=Math.max(Je,0),vt=Math.min(vt,ze.count)):_t!=null&&(Je=Math.max(Je,0),vt=Math.min(vt,_t.count));const Wt=vt-Je;if(Wt<0||Wt===1/0)return;ke.setup(ee,ne,Fe,ae,ze);let Bt,Ft=fe;if(ze!==null&&(Bt=A.get(ze),Ft=Me,Ft.setIndex(Bt)),ee.isMesh)ne.wireframe===!0?(Pe.setLineWidth(ne.wireframeLinewidth*bt()),Ft.setMode(q.LINES)):Ft.setMode(q.TRIANGLES);else if(ee.isLine){let tn=ne.linewidth;tn===void 0&&(tn=1),Pe.setLineWidth(tn*bt()),ee.isLineSegments?Ft.setMode(q.LINES):ee.isLineLoop?Ft.setMode(q.LINE_LOOP):Ft.setMode(q.LINE_STRIP)}else ee.isPoints?Ft.setMode(q.POINTS):ee.isSprite&&Ft.setMode(q.TRIANGLES);if(ee.isBatchedMesh)if(Ot.get("WEBGL_multi_draw"))Ft.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{const tn=ee._multiDrawStarts,Ke=ee._multiDrawCounts,dn=ee._multiDrawCount,et=ze?A.get(ze).bytesPerElement:1,bi=xe.get(ne).currentProgram.getUniforms();for(let fn=0;fn<dn;fn++)bi.setValue(q,"_gl_DrawID",fn),Ft.render(tn[fn]/et,Ke[fn])}else if(ee.isInstancedMesh)Ft.renderInstances(Je,Wt,ee.count);else if(ae.isInstancedBufferGeometry){const tn=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Ke=Math.min(ae.instanceCount,tn);Ft.renderInstances(Je,Wt,Ke)}else Ft.render(Je,Wt)};function cs(R,V,ae,ne){te!==null&&R.isNodeMaterial&&te.setObject(ne,R),Mt===!0&&me.setState(R,ae,!1),R.transparent===!0&&R.side===tr&&R.forceSinglePass===!1?(R.side=Vn,R.needsUpdate=!0,Fr(R,V,ne),R.side=ns,R.needsUpdate=!0,Fr(R,V,ne),R.side=tr):Fr(R,V,ne)}this.compile=function(R,V,ae=null){ae===null&&(ae=R),te!==null&&te.renderStart(R,V,ae),N=pe.get(ae),N.init(V),C.push(N),ae.traverseVisible(function(ee){ee.isLight&&ee.layers.test(V.layers)&&(N.pushLight(ee),ee.castShadow&&N.pushShadow(ee))}),R!==ae&&R.traverseVisible(function(ee){ee.isLight&&ee.layers.test(V.layers)&&(N.pushLight(ee),ee.castShadow&&N.pushShadow(ee))}),N.setupLights(),te!==null&&te.updateLights(N.state.lightsArray),Vt=this.localClippingEnabled,Mt=me.init(this.clippingPlanes,Vt),Mt===!0&&me.setGlobalState(this.clippingPlanes,V),te!==null&&Ce.render(N.state.shadowsArray,ae,V);const ne=new Set;return R.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;const Ue=ee.material;if(Ue)if(Array.isArray(Ue))for(let Ye=0;Ye<Ue.length;Ye++){const Fe=Ue[Ye];cs(Fe,ae,V,ee),ne.add(Fe)}else cs(Ue,ae,V,ee),ne.add(Ue)}),N=C.pop(),te!==null&&te.renderEnd(),ne},this.compileAsync=function(R,V,ae=null){const ne=this.compile(R,V,ae);return new Promise(ee=>{function Ue(){if(ne.forEach(function(Ye){const ze=xe.get(Ye).currentProgram;(ze===void 0||ze.isReady())&&ne.delete(Ye)}),ne.size===0){ee(R);return}setTimeout(Ue,10)}Ot.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let ha=null;function Nc(R){ha&&ha(R)}function xo(){Ai.stop()}function Ti(){Ai.start()}const Ai=new Wg;Ai.setAnimationLoop(Nc),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(R){ha=R,Se.setAnimationLoop(R),R===null?Ai.stop():Ai.start()},Se.addEventListener("sessionstart",xo),Se.addEventListener("sessionend",Ti),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;te!==null&&te.renderStart(R,V);const ae=Se.enabled===!0&&Se.isPresenting===!0,ne=z!==null&&($===null||ae)&&z.begin(I,$);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(V),V=Se.getCamera()),R.isScene===!0&&R.onBeforeRender(I,R,V,$),N=pe.get(R,C.length),N.init(V),N.state.textureUnits=je.getTextureUnits(),C.push(N),Et.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?yt.setFromArrayCamera(V):st.setFromProjectionMatrix(Et,yi,V.reversedDepth),Vt=this.localClippingEnabled,Mt=me.init(this.clippingPlanes,Vt),O=Ie.get(R,_.length),O.init(),_.push(O),this.info.render.frame++,Se.enabled===!0&&Se.isPresenting===!0){const Ye=I.xr.getDepthSensingMesh();Ye!==null&&us(Ye,V,-1/0,I.sortObjects)}us(R,V,0,I.sortObjects),O.finish(),te!==null&&te.updateLights(N.state.lightsArray),I.sortObjects===!0&&O.sort(Ve,ct),en=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,en&&We.addToRenderList(O,R),this.info.autoReset===!0&&this.info.reset(),Mt===!0&&me.beginShadows();const ee=N.state.shadowsArray;if(Ce.render(ee,R,V),Mt===!0&&me.endShadows(),(ne&&z.hasRenderPass())===!1){const Ye=O.opaque,Fe=O.transmissive;if(N.setupLights(),V.isArrayCamera){const ze=V.cameras;if(Fe.length>0)for(let nt=0,it=ze.length;nt<it;nt++){const _t=ze[nt];pa(Ye,Fe,R,_t)}en&&We.render(R);for(let nt=0,it=ze.length;nt<it;nt++){const _t=ze[nt];So(O,R,_t,_t.viewport)}}else Fe.length>0&&pa(Ye,Fe,R,V),en&&We.render(R),So(O,R,V)}$!==null&&Y===0&&(je.updateMultisampleRenderTarget($),je.updateRenderTargetMipmap($)),ne&&z.end(I),R.isScene===!0&&R.onAfterRender(I,R,V),ke.resetDefaultState(),K=-1,Q=null,C.pop(),C.length>0?(N=C[C.length-1],je.setTextureUnits(N.state.textureUnits),Mt===!0&&me.setGlobalState(I.clippingPlanes,N.state.camera)):N=null,_.pop(),_.length>0?O=_[_.length-1]:O=null,te!==null&&te.renderEnd()};function us(R,V,ae,ne){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)ae=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)N.pushLight(R),R.castShadow&&N.pushShadow(R);else if(R.isSprite){const Ye=V.isArrayCamera?yt:st;if(!R.frustumCulled||R.intersectsFrustum(Ye)){ne&&Nt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Et);const Fe=ye.update(R),ze=R.material;ze.visible&&O.push(R,Fe,ze,ae,Nt.z,null,V)}}else if(R.isMesh||R.isLine||R.isPoints){const Ye=V.isArrayCamera?yt:st;if(!R.frustumCulled||R.intersectsFrustum(Ye)){const Fe=ye.update(R),ze=R.material;if(ne&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Nt.copy(R.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),Nt.copy(Fe.boundingSphere.center)),Nt.applyMatrix4(R.matrixWorld).applyMatrix4(Et)),Array.isArray(ze)){const nt=Fe.groups;for(let it=0,_t=nt.length;it<_t;it++){const Je=nt[it],vt=ze[Je.materialIndex];vt&&vt.visible&&O.push(R,Fe,vt,ae,Nt.z,Je,V)}}else ze.visible&&O.push(R,Fe,ze,ae,Nt.z,null,V)}}}const Ue=R.children;for(let Ye=0,Fe=Ue.length;Ye<Fe;Ye++)us(Ue[Ye],V,ae,ne)}function So(R,V,ae,ne){const{opaque:ee,transmissive:Ue,transparent:Ye}=R;N.setupLightsView(ae),Mt===!0&&me.setGlobalState(I.clippingPlanes,ae),ne&&Pe.viewport(F.copy(ne)),ee.length>0&&Ur(ee,V,ae),Ue.length>0&&Ur(Ue,V,ae),Ye.length>0&&Ur(Ye,V,ae),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function pa(R,V,ae,ne){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[ne.id]===void 0){const Je=Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float");N.state.transmissionRenderTarget[ne.id]=new Oi(1,1,{generateMipmaps:!0,type:Je?zi:si,minFilter:ia,samples:Math.max(4,Ut.samples),stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:At.workingColorSpace})}const Ue=N.state.transmissionRenderTarget[ne.id],Ye=ne.viewport||F;Ue.setSize(Ye.z*I.transmissionResolutionScale,Ye.w*I.transmissionResolutionScale);const Fe=I.getRenderTarget(),ze=I.getActiveCubeFace(),nt=I.getActiveMipmapLevel();I.setRenderTarget(Ue),I.getClearColor(j),ue=I.getClearAlpha(),ue<1&&I.setClearColor(16777215,.5),I.clear(),en&&We.render(ae);const it=I.toneMapping;I.toneMapping=sr;const _t=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),N.setupLightsView(ne),Mt===!0&&me.setGlobalState(I.clippingPlanes,ne),Ur(R,ae,ne),je.updateMultisampleRenderTarget(Ue),je.updateRenderTargetMipmap(Ue),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let vt=0,Wt=V.length;vt<Wt;vt++){const Bt=V[vt],{object:Ft,geometry:tn,material:Ke,group:dn}=Bt;if(Ke.side===tr&&Ft.layers.test(ne.layers)){const et=Ke.side;Ke.side=Vn,Ke.needsUpdate=!0,ma(Ft,ae,ne,tn,Ke,dn),Ke.side=et,Ke.needsUpdate=!0,Je=!0}}Je===!0&&(je.updateMultisampleRenderTarget(Ue),je.updateRenderTargetMipmap(Ue))}I.setRenderTarget(Fe,ze,nt),I.setClearColor(j,ue),_t!==void 0&&(ne.viewport=_t),I.toneMapping=it}function Ur(R,V,ae){const ne=V.isScene===!0?V.overrideMaterial:null;for(let ee=0,Ue=R.length;ee<Ue;ee++){const Ye=R[ee],{object:Fe,geometry:ze,group:nt}=Ye;let it=Ye.material;it.allowOverride===!0&&ne!==null&&(it=ne),Fe.layers.test(ae.layers)&&ma(Fe,V,ae,ze,it,nt)}}function ma(R,V,ae,ne,ee,Ue){te!==null&&ee.isNodeMaterial&&te.setObject(R,ee),R.onBeforeRender(I,V,ae,ne,ee,Ue),R.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ee.onBeforeRender(I,V,ae,ne,R,Ue),ee.transparent===!0&&ee.side===tr&&ee.forceSinglePass===!1?(ee.side=Vn,ee.needsUpdate=!0,I.renderBufferDirect(ae,V,ne,ee,R,Ue),ee.side=ns,ee.needsUpdate=!0,I.renderBufferDirect(ae,V,ne,ee,R,Ue),ee.side=tr):I.renderBufferDirect(ae,V,ne,ee,R,Ue),R.onAfterRender(I,V,ae,ne,ee,Ue)}function ga(R){let V=0;for(const ae of R)ae.texture!==null&&V++;return V}function Fr(R,V,ae){V.isScene!==!0&&(V=Ht);const ne=xe.get(R),ee=N.state.lights,Ue=N.state.shadowsArray,Ye=ee.state.version,Fe=ge.getParameters(R,ee.state,Ue,V,ae,N.state.lightProbeGridArray),ze=ge.getProgramCacheKey(Fe);let nt=ne.programs;ne.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?V.environment:null,ne.fog=V.fog;const it=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;ne.envMap=L.get(R.envMap||ne.environment,it),ne.envMapRotation=ne.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,nt===void 0&&(R.addEventListener("dispose",pt),nt=new Map,ne.programs=nt,ne.programVariants=new Map);let _t=nt.get(ze);if(_t!==void 0){if(ne.currentProgram===_t&&ne.lightsStateVersion===Ye)return yo(R,Fe),_t}else Fe.uniforms=ge.getUniforms(R),te!==null&&R.isNodeMaterial&&te.build(R,ae,Fe),R.onBeforeCompile(Fe,I),_t=ge.acquireProgram(Fe,ze),nt.set(ze,_t),ne.uniforms=Fe.uniforms;const Je=ne.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Je.clippingPlanes=me.uniform),yo(R,Fe),ne.needsLights=ds(R),ne.lightsStateVersion=Ye,ne.needsLights&&(Je.ambientLightColor.value=ee.state.ambient,Je.sunLights.value=ee.state.sun,Je.sunLightShadows.value=ee.state.sunShadow,Je.directionalLights.value=ee.state.directional,Je.directionalLightShadows.value=ee.state.directionalShadow,Je.spotLights.value=ee.state.spot,Je.spotLightShadows.value=ee.state.spotShadow,Je.rectAreaLights.value=ee.state.rectArea,Je.ltc_1.value=ee.state.rectAreaLTC1,Je.ltc_2.value=ee.state.rectAreaLTC2,Je.pointLights.value=ee.state.point,Je.pointLightShadows.value=ee.state.pointShadow,Je.hemisphereLights.value=ee.state.hemi,Je.sunShadowMatrix.value=ee.state.sunShadowMatrix,Je.sunShadowCascade.value=ee.state.sunShadowCascade,Je.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Je.spotLightMatrix.value=ee.state.spotLightMatrix,Je.spotLightMap.value=ee.state.spotLightMap,Je.pointShadowMatrix.value=ee.state.pointShadowMatrix),ne.numLightProbeGrids=ga(N.state.lightProbeGridArray),ne.currentProgram=_t,ne.uniformsList=null,_t}function Pc(R,V,ae,ne,ee){const Ue=xe.get(R),Ye=Ue.currentProgram.id+","+ne+","+ee;let Fe=Ue.programVariants.get(Ye);return Fe===void 0?(Fe=Fr(R,V,ae),Ue.programVariants.set(Ye,Fe)):(Ue.currentProgram=Fe,Ue.uniformsList=null,Ue.outputColorSpace=ne,Ue.toneMapping=ee),Fe}function Yt(R){if(R.uniformsList===null){const V=R.currentProgram.getUniforms();R.uniformsList=uc.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function yo(R,V){const ae=xe.get(R);ae.outputColorSpace=V.outputColorSpace,ae.batching=V.batching,ae.batchingColor=V.batchingColor,ae.instancing=V.instancing,ae.instancingColor=V.instancingColor,ae.instancingMorph=V.instancingMorph,ae.skinning=V.skinning,ae.morphTargets=V.morphTargets,ae.morphNormals=V.morphNormals,ae.morphColors=V.morphColors,ae.morphTargetsCount=V.morphTargetsCount,ae.numClippingPlanes=V.numClippingPlanes,ae.numIntersection=V.numClipIntersection,ae.vertexAlphas=V.vertexAlphas,ae.vertexTangents=V.vertexTangents,ae.toneMapping=V.toneMapping}function _a(R,V,ae,ne,ee){V.isScene!==!0&&(V=Ht),je.resetTextureUnits();const Ue=V.fog,Ye=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?V.environment:null,Fe=$===null?I.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:At.workingColorSpace,ze=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,nt=L.get(ne.envMap||Ye,ze),it=ne.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,_t=!!ae.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Je=!!ae.morphAttributes.position,vt=!!ae.morphAttributes.normal,Wt=!!ae.morphAttributes.color;let Bt=sr;ne.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Bt=I.toneMapping);const Ft=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,tn=Ft!==void 0?Ft.length:0,Ke=xe.get(ne),dn=N.state.lights;if(Mt===!0&&(Vt===!0||R!==Q)){const Rt=R===Q&&ne.id===K;me.setState(ne,R,Rt)}let et=!1,bi=!1;ne.version===Ke.__version?Ke.needsLights&&Ke.lightsStateVersion!==dn.state.version||ee.isBatchedMesh&&Ke.batching===!1||!ee.isBatchedMesh&&Ke.batching===!0||ee.isBatchedMesh&&Ke.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&Ke.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&Ke.instancing===!1||!ee.isInstancedMesh&&Ke.instancing===!0||ee.isSkinnedMesh&&Ke.skinning===!1||!ee.isSkinnedMesh&&Ke.skinning===!0||ee.isInstancedMesh&&Ke.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Ke.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Ke.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Ke.instancingMorph===!1&&ee.morphTexture!==null||Ke.envMap!==nt||ne.fog===!0&&Ke.fog!==Ue||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==me.numPlanes||Ke.numIntersection!==me.numIntersection)||Ke.vertexAlphas!==it||Ke.vertexTangents!==_t||Ke.morphTargets!==Je||Ke.morphNormals!==vt||Ke.morphColors!==Wt||Ke.morphTargetsCount!==tn||Ke.numLightProbeGrids!==ga(N.state.lightProbeGridArray)?et=!0:(Ke.outputColorSpace!==Fe||Ke.toneMapping!==Bt)&&(bi=!0):(et=!0,Ke.__version=ne.version);let fn=Ke.currentProgram;(et===!0||bi===!0)&&(fn=bi===!0?Pc(ne,V,ee,Fe,Bt):Fr(ne,V,ee),te&&ne.isNodeMaterial&&te.onUpdateProgram(ne,fn,Ke));let lr=!1,li=!1,Ri=!1;const wt=fn.getUniforms(),nn=Ke.uniforms;if(Pe.useProgram(fn.program)&&(lr=!0,li=!0,Ri=!0),ne.id!==K&&(K=ne.id,li=!0),lr||Q!==R){Pe.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),wt.setValue(q,"projectionMatrix",R.projectionMatrix),wt.setValue(q,"viewMatrix",R.matrixWorldInverse);const Gt=wt.map.cameraPosition;Gt!==void 0&&Gt.setValue(q,Ct.setFromMatrixPosition(R.matrixWorld)),Ut.logarithmicDepthBuffer&&wt.setValue(q,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&wt.setValue(q,"isOrthographic",R.isOrthographicCamera===!0),Q!==R&&(Q=R,li=!0,Ri=!0)}if(Ke.needsLights&&(dn.state.sunShadowMap.length>0&&wt.setValue(q,"sunShadowMap",dn.state.sunShadowMap,je),dn.state.directionalShadowMap.length>0&&wt.setValue(q,"directionalShadowMap",dn.state.directionalShadowMap,je),dn.state.spotShadowMap.length>0&&wt.setValue(q,"spotShadowMap",dn.state.spotShadowMap,je),dn.state.pointShadowMap.length>0&&wt.setValue(q,"pointShadowMap",dn.state.pointShadowMap,je)),ee.isSkinnedMesh){wt.setOptional(q,ee,"bindMatrix"),wt.setOptional(q,ee,"bindMatrixInverse");const Rt=ee.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),wt.setValue(q,"boneTexture",Rt.boneTexture,je))}ee.isBatchedMesh&&(wt.setOptional(q,ee,"batchingTexture"),wt.setValue(q,"batchingTexture",ee._matricesTexture,je),wt.setOptional(q,ee,"batchingIdTexture"),wt.setValue(q,"batchingIdTexture",ee._indirectTexture,je),wt.setOptional(q,ee,"batchingColorTexture"),ee._colorsTexture!==null&&wt.setValue(q,"batchingColorTexture",ee._colorsTexture,je));const wn=ae.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&B.update(ee,ae,fn),(li||Ke.receiveShadow!==ee.receiveShadow)&&(Ke.receiveShadow=ee.receiveShadow,wt.setValue(q,"receiveShadow",ee.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&V.environment!==null&&(nn.envMapIntensity.value=V.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=L3()),li){if(wt.setValue(q,"toneMappingExposure",I.toneMappingExposure),Ke.needsLights&&Mo(nn,Ri),Ue&&ne.fog===!0&&Le.refreshFogUniforms(nn,Ue),Le.refreshMaterialUniforms(nn,ne,ve,be,N.state.transmissionRenderTarget[R.id]),Ke.needsLights&&Ke.numLightProbeGrids>0){const Rt=D;let Gt=0;for(const hn of N.state.lightProbeGridArray)hn.texture!==null&&(Rt.textures[Gt]=hn.texture,Rt.min[Gt]=hn.boundingBox.min,Rt.max[Gt]=hn.boundingBox.max,Rt.resolution[Gt]=hn.resolution,Rt.intensity[Gt]=hn.intensity,Gt++);for(const hn in Rt)Rt[hn].length=Gt;nn.probesSH.value=Rt.textures,nn.probesMin.value=Rt.min,nn.probesMax.value=Rt.max,nn.probesResolution.value=Rt.resolution,nn.probesIntensity.value=Rt.intensity}uc.upload(q,Yt(Ke),nn,je)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(uc.upload(q,Yt(Ke),nn,je),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&wt.setValue(q,"center",ee.center),wt.setValue(q,"modelViewMatrix",ee.modelViewMatrix),wt.setValue(q,"normalMatrix",ee.normalMatrix),wt.setValue(q,"modelMatrix",ee.matrixWorld),ne.uniformsGroups!==void 0){const Rt=ne.uniformsGroups;for(let Gt=0,hn=Rt.length;Gt<hn;Gt++){const cr=Rt[Gt];Oe.update(cr,fn),Oe.bind(cr,fn)}}return fn}function Mo(R,V){R.ambientLightColor.needsUpdate=V,R.sunLights.needsUpdate=V,R.sunLightShadows.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function ds(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return de},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(R,V,ae){const ne=xe.get(R);ne.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),xe.get(R.texture).__webglTexture=V,xe.get(R.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:ae,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){const ae=xe.get(R);ae.__webglFramebuffer=V,ae.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,ae=0){$=R,de=V,Y=ae;let ne=null,ee=!1,Ue=!1;if(R){const Fe=xe.get(R);if(Fe.__useDefaultFramebuffer!==void 0){Pe.bindFramebuffer(q.FRAMEBUFFER,Fe.__webglFramebuffer),F.copy(R.viewport),H.copy(R.scissor),De=R.scissorTest,Pe.viewport(F),Pe.scissor(H),Pe.setScissorTest(De),K=-1;return}else if(Fe.__webglFramebuffer===void 0)je.setupRenderTarget(R);else if(Fe.__hasExternalTextures)je.rebindTextures(R,xe.get(R.texture).__webglTexture,xe.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const it=R.depthTexture;if(Fe.__boundDepthTexture!==it){if(it!==null&&xe.has(it)&&(R.width!==it.image.width||R.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(R)}}const ze=R.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Ue=!0);const nt=xe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(nt[V])?ne=nt[V][ae]:ne=nt[V],ee=!0):R.samples>0&&je.useMultisampledRTT(R)===!1?ne=xe.get(R).__webglMultisampledFramebuffer:Array.isArray(nt)?ne=nt[ae]:ne=nt,F.copy(R.viewport),H.copy(R.scissor),De=R.scissorTest}else F.copy(He).multiplyScalar(ve).round(),H.copy(rt).multiplyScalar(ve).round(),De=ht;if(ae!==0&&(ne=G),Pe.bindFramebuffer(q.FRAMEBUFFER,ne)&&Pe.drawBuffers(R,ne),Pe.viewport(F),Pe.scissor(H),Pe.setScissorTest(De),ee){const Fe=xe.get(R.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+V,Fe.__webglTexture,ae)}else if(Ue){const Fe=V;for(let ze=0;ze<R.textures.length;ze++){const nt=xe.get(R.textures[ze]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+ze,nt.__webglTexture,ae,Fe)}}else if(R!==null&&ae!==0){const Fe=xe.get(R.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Fe.__webglTexture,ae)}K=-1};function Eo(R){const V=xe.get(R);return(V.__readFormat!==R.format||V.__readType!==R.type)&&(V.__readFormat=R.format,V.__readType=R.type,V.__formatReadable=Ut.textureFormatReadable(R.format),V.__typeReadable=Ut.textureTypeReadable(R.type)),V}this.readRenderTargetPixels=function(R,V,ae,ne,ee,Ue,Ye,Fe=0){if(!(R&&R.isWebGLRenderTarget)){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=xe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ye!==void 0&&(ze=ze[Ye]),Array.isArray(ze)&&(ze=ze[0]),ze){const nt=Pe.getBoundFramebuffer(q.READ_FRAMEBUFFER);Pe.bindFramebuffer(q.READ_FRAMEBUFFER,ze);try{const it=R.textures[Fe],_t=it.format,Je=it.type;R.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Fe);const vt=Eo(it);if(vt.__formatReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(vt.__typeReadable===!1){kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-ne&&ae>=0&&ae<=R.height-ee&&q.readPixels(V,ae,ne,ee,Re.convert(_t),Re.convert(Je),Ue)}finally{Pe.bindFramebuffer(q.READ_FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(R,V,ae,ne,ee,Ue,Ye,Fe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=xe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ye!==void 0&&(ze=ze[Ye]),Array.isArray(ze)&&(ze=ze[0]),ze)if(V>=0&&V<=R.width-ne&&ae>=0&&ae<=R.height-ee){const nt=Pe.getBoundFramebuffer(q.READ_FRAMEBUFFER);Pe.bindFramebuffer(q.READ_FRAMEBUFFER,ze);const it=R.textures[Fe],_t=it.format,Je=it.type;R.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Fe);const vt=Eo(it);if(vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Wt=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Wt),q.bufferData(q.PIXEL_PACK_BUFFER,Ue.byteLength,q.STREAM_READ),q.readPixels(V,ae,ne,ee,Re.convert(_t),Re.convert(Je),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),Pe.bindFramebuffer(q.READ_FRAMEBUFFER,nt);const Bt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await qx(q,Bt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Wt),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Ue),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(Wt),q.deleteSync(Bt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,V=null,ae=0){const ne=Math.pow(2,-ae),ee=Math.floor(R.image.width*ne),Ue=Math.floor(R.image.height*ne),Ye=V!==null?V.x:0,Fe=V!==null?V.y:0;je.setTexture2D(R,0),Pe.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,ae,0,0,Ye,Fe,ee,Ue),Pe.unbindTexture()},this.copyTextureToTexture=function(R,V,ae=null,ne=null,ee=0,Ue=0){let Ye,Fe,ze,nt,it,_t,Je,vt,Wt;const Bt=R.isCompressedTexture?R.mipmaps[Ue]:R.image;if(ae!==null)Ye=ae.max.x-ae.min.x,Fe=ae.max.y-ae.min.y,ze=ae.isBox3?ae.max.z-ae.min.z:1,nt=ae.min.x,it=ae.min.y,_t=ae.isBox3?ae.min.z:0;else{const wt=Math.pow(2,-ee);Ye=Math.floor(R.width*wt),Fe=Math.floor(R.height*wt),R.isDataArrayTexture?ze=Bt.depth:R.isData3DTexture?ze=Math.floor(Bt.depth*wt):ze=1,nt=0,it=0,_t=0}ne!==null?(Je=ne.x,vt=ne.y,Wt=ne.z):(Je=0,vt=0,Wt=0);const Ft=Re.convert(V.format),tn=Re.convert(V.type);let Ke;V.isData3DTexture?(je.setTexture3D(V,0),Ke=q.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(je.setTexture2DArray(V,0),Ke=q.TEXTURE_2D_ARRAY):(je.setTexture2D(V,0),Ke=q.TEXTURE_2D),Pe.activeTexture(q.TEXTURE0),Pe.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,V.flipY),Pe.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Pe.pixelStorei(q.UNPACK_ALIGNMENT,V.unpackAlignment);const dn=Pe.getParameter(q.UNPACK_ROW_LENGTH),et=Pe.getParameter(q.UNPACK_IMAGE_HEIGHT),bi=Pe.getParameter(q.UNPACK_SKIP_PIXELS),fn=Pe.getParameter(q.UNPACK_SKIP_ROWS),lr=Pe.getParameter(q.UNPACK_SKIP_IMAGES);Pe.pixelStorei(q.UNPACK_ROW_LENGTH,Bt.width),Pe.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Bt.height),Pe.pixelStorei(q.UNPACK_SKIP_PIXELS,nt),Pe.pixelStorei(q.UNPACK_SKIP_ROWS,it),Pe.pixelStorei(q.UNPACK_SKIP_IMAGES,_t);const li=R.isDataArrayTexture||R.isData3DTexture,Ri=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){const wt=xe.get(R),nn=xe.get(V),wn=xe.get(wt.__renderTarget),Rt=xe.get(nn.__renderTarget);Pe.bindFramebuffer(q.READ_FRAMEBUFFER,wn.__webglFramebuffer),Pe.bindFramebuffer(q.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Gt=0;Gt<ze;Gt++)li&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,xe.get(R).__webglTexture,ee,_t+Gt),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,xe.get(V).__webglTexture,Ue,Wt+Gt)),q.blitFramebuffer(nt,it,nt+Ye,it+Fe,Je,vt,Je+Ye,vt+Fe,q.DEPTH_BUFFER_BIT,q.NEAREST);Pe.bindFramebuffer(q.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(ee!==0||R.isRenderTargetTexture||xe.has(R)){const wt=xe.get(R),nn=xe.get(V);Pe.bindFramebuffer(q.READ_FRAMEBUFFER,se),Pe.bindFramebuffer(q.DRAW_FRAMEBUFFER,re);for(let wn=0;wn<ze;wn++)li?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,wt.__webglTexture,ee,_t+wn):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,wt.__webglTexture,ee),Ri?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,nn.__webglTexture,Ue,Wt+wn):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,nn.__webglTexture,Ue),ee!==0?q.blitFramebuffer(nt,it,nt+Ye,it+Fe,Je,vt,Je+Ye,vt+Fe,q.COLOR_BUFFER_BIT,q.NEAREST):Ri?q.copyTexSubImage3D(Ke,Ue,Je,vt,Wt+wn,nt,it,Ye,Fe):q.copyTexSubImage2D(Ke,Ue,Je,vt,nt,it,Ye,Fe);Pe.bindFramebuffer(q.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Ri?R.isDataTexture||R.isData3DTexture?q.texSubImage3D(Ke,Ue,Je,vt,Wt,Ye,Fe,ze,Ft,tn,Bt.data):V.isCompressedArrayTexture?q.compressedTexSubImage3D(Ke,Ue,Je,vt,Wt,Bt.width,Bt.height,ze,Ft,Bt.data):q.texSubImage3D(Ke,Ue,Je,vt,Wt,Ye,Fe,ze,Ft,tn,Bt):R.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Ue,Je,vt,Ye,Fe,Ft,tn,Bt.data):R.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Ue,Je,vt,Bt.width,Bt.height,Ft,Bt.data):q.texSubImage2D(q.TEXTURE_2D,Ue,Je,vt,Ye,Fe,Ft,tn,Bt);Pe.pixelStorei(q.UNPACK_ROW_LENGTH,dn),Pe.pixelStorei(q.UNPACK_IMAGE_HEIGHT,et),Pe.pixelStorei(q.UNPACK_SKIP_PIXELS,bi),Pe.pixelStorei(q.UNPACK_SKIP_ROWS,fn),Pe.pixelStorei(q.UNPACK_SKIP_IMAGES,lr),Ue===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&q.generateMipmap(Ke),Pe.unbindTexture()},this.initRenderTarget=function(R){xe.get(R).__webglFramebuffer===void 0&&je.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?je.setTextureCube(R,0):R.isData3DTexture?je.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?je.setTexture2DArray(R,0):je.setTexture2D(R,0),Pe.unbindTexture()},this.resetState=function(){de=0,Y=0,$=null,Pe.reset(),ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}}const js=468,Hn=new Float32Array([0,-.321,.3854,0,-.063,.5548,0,-.1719,.3943,-.0525,.1728,.4595,0,.0122,.5674,0,.106,.5284,0,.3446,.3638,-.4815,.3565,.0797,0,.5196,.3068,0,.6178,.3181,0,1,.2158,0,-.3551,.3724,0,-.379,.339,0,-.3876,.2994,0,-.4497,.3203,0,-.4727,.3345,0,-.5037,.3426,0,-.5428,.3351,0,-.6316,.2826,0,-.1053,.5136,-.0471,-.1014,.4384,-.8025,.6799,-.2803,-.2976,.2951,.1441,-.3621,.2895,.1383,-.4274,.2955,.1212,-.5056,.3389,.0656,-.245,.3126,.1445,-.3632,.4296,.1744,-.3027,.4275,.1717,-.424,.423,.1582,-.4711,.411,.1295,-.5731,.2836,.0227,-.2566,-.7761,.2054,-.5033,.3662,.0677,-.8168,.3208,-.2833,-.6566,.3306,-.042,-.3221,-.017,.2103,-.0805,-.3123,.3738,-.0686,-.3797,.3249,-.1621,-.3317,.3307,-.2168,-.366,.2778,-.1281,-.3853,.296,-.177,-.3976,.2567,-.3,-.5019,.1826,-.0483,-.0593,.5418,-.0562,.0108,.5508,-.5948,.5041,.0892,-.1946,.175,.2245,-.1821,-.0421,.3667,-.187,-.0045,.3403,-.5395,-.0148,.1086,-.0542,.0981,.5124,-.4229,.575,.2236,-.5195,.5517,.1668,-.7109,.8136,-.1301,-.1382,.5336,.2865,-.2483,.4156,.1614,-.3513,-.4282,.1722,-.7608,-.4775,-.4892,-.1352,-.0833,.358,-.0826,-.1158,.3688,-.2781,-.427,.1934,-.2496,-.4227,.1797,-.5645,.6083,.1332,-.1803,-.0778,.3262,-.2994,.5769,.2656,-.3125,.6421,.2763,-.399,.971,.1306,-.634,.7117,.0169,-.3469,.808,.2213,-.6477,.5463,.0289,-.7217,.6064,-.1114,-.0762,-.3529,.358,-.1429,-.3642,.3218,-.1962,-.3829,.2746,-.1182,-.1012,.3495,-.2628,-.4255,.1905,-.2329,-.4423,.2203,-.2438,-.4195,.1656,-.1072,-.0526,.4457,-.1663,-.3924,.2298,-.116,-.3871,.2662,-.0604,-.3875,.2902,-.0871,-.6255,.2729,-.0792,-.5345,.3253,-.0758,-.4958,.3322,-.0714,-.4669,.3254,-.066,-.4469,.313,-.174,-.4362,.2457,-.1829,-.4421,.2534,-.1958,-.4583,.258,-.2082,-.4821,.2546,-.2681,-.2871,.2596,-.8539,-.0542,-.5668,0,-.1306,.4558,-.2068,-.4335,.2065,-.2185,-.4349,.2176,-.0676,-.1634,.3726,-.1591,-.1295,.3018,-.075,-.1414,.3723,-.2652,.1294,.1946,-.3767,.0765,.1742,-.1954,-.0394,.3055,-.5812,.9121,.0096,-.5139,.7801,.1255,-.4513,.6431,.2141,-.2456,-.5513,.2129,-.158,.6321,.3103,-.1834,.8118,.2656,-.2141,.9971,.1924,-.475,.3177,.0905,-.6491,.2245,-.0163,-.2106,.3313,.1435,-.5648,.4127,.0576,-.1476,.225,.2554,-.1478,-.0115,.4348,-.732,.1707,-.1003,-.5954,.1717,.0452,-.5018,.1464,.1072,-.3737,.1622,.1469,-.2751,.1927,.1657,-.2061,.2308,.1867,-.0638,.3259,.3387,-.7176,.0047,-.0786,-.6326,.4278,.0127,-.0275,-.101,.509,-.1824,.103,.2627,-.8767,.3324,-.5186,-.1575,.2742,.2121,-.2022,-.0461,.2576,-.5288,.3663,.0576,-.151,.0325,.3987,-.8232,-.2627,-.5466,-.2102,.3573,.1339,-.1045,.0729,.4638,-.5662,-.63,-.0773,-.5757,-.7481,-.2107,-.8106,-.0273,-.2997,-.6615,-.5295,-.187,-.7752,.4793,-.2095,-.2732,-.8704,.1748,-.0204,-.1267,.4526,-.2382,.0461,.2254,-.7254,.3178,-.1149,-.4155,.3318,.12,-.3597,.3244,.1359,-.2486,-.456,.2156,-.7059,-.1555,-.1032,-.1464,-.9878,.1719,-.3635,-.9015,.0257,-.4607,-.8403,-.0736,0,.8057,.2776,0,-1,.1912,-.3084,.3268,.1361,-.2591,.3362,.1271,-.2262,.3473,.1261,-.694,.4495,-.0608,-.2591,.3914,.1358,-.3084,.4,.1468,-.3597,.4002,.1474,-.4155,.3961,.1301,-.455,.3881,.1028,-.8554,.5296,-.4039,-.455,.3458,.098,0,-.2209,.3801,-.2011,-.2392,.2986,-.1384,-.0692,.3823,-.0828,-.2226,.3668,0,.435,.3012,-.4682,-.7275,.0109,-.375,-.8027,.0914,-.1487,-.9136,.2408,-.6726,-.64,-.3631,-.2262,.3753,.1323,-.1021,.2047,.3599,0,-.9278,.2622,-.2614,-.9514,.117,-.7873,-.2116,-.3064,-.1244,-.4402,.2882,-.1337,-.4539,.296,-.1422,-.4774,.3013,-.15,-.5135,.2977,-.1751,-.5942,.2471,-.2212,-.4091,.2102,-.2398,-.4038,.2241,-.2587,-.394,.2272,-.3227,-.3504,.2162,-.5976,-.1889,.0324,-.1072,.2806,.2968,-.1488,.4162,.1875,-.2015,.3884,.1479,-.2089,-.3994,.1893,-.6155,-.3917,-.0527,-.0868,.4249,.2588,-.2195,-.6842,.2203,0,.1846,.4754,-.0585,.2439,.4045,0,.2603,.4236,-.1412,.0907,.3516,0,-.8346,.295,0,-.7269,.2919,-.113,-.7201,.2722,-.3723,-.5448,.1382,-.2617,-.1127,.2281,-.3035,-.6273,.1722,-.434,-.1094,.1769,-.3353,-.1929,.2112,-.4967,-.2392,.121,-.1378,-.8224,.271,-.1746,.0491,.2973,-.4391,-.6194,.0833,-.3492,-.7064,.1403,-.4243,-.4453,.1303,-.69,-.2983,-.1248,-.5196,-.4707,.0462,-.7453,-.3816,-.2836,-.3954,-.2972,.176,-.1421,.1555,.3093,-.1275,-.0411,.4487,-.1634,-.0648,.377,-.1045,.0047,.5013,-.1987,.4642,.1984,-.2981,.4851,.2026,-.3836,.486,.1963,-.4614,.4807,.1699,-.5234,.458,.1213,-.5855,.3517,.0108,-.8262,.151,-.2971,-.5329,.2515,.0605,-.461,.2318,.1021,-.3702,.2311,.1309,-.2862,.2477,.1461,-.2231,.275,.157,-.1788,.3021,.1709,-.8677,.1408,-.5674,-.1582,-.0871,.3459,-.1002,.1392,.4141,-.0868,-.045,.5098,-.0521,-.0864,.4769,-.0848,-.0563,.4781,-.14,-.1149,.3289,-.0438,-.095,.4962,-.0362,-.1174,.4453,-.1856,.354,.1459,-.1422,.3439,.1844,-.1168,.3344,.231,-.4815,.3785,.0838,-.5129,.3941,.0865,.0525,.1728,.4595,.4815,.3565,.0797,.0471,-.1014,.4384,.8025,.6799,-.2803,.2976,.2951,.1441,.3621,.2895,.1383,.4274,.2955,.1212,.5056,.3389,.0656,.245,.3126,.1445,.3632,.4296,.1744,.3027,.4275,.1717,.424,.423,.1582,.4711,.411,.1295,.5731,.2836,.0227,.2566,-.7761,.2054,.5033,.3662,.0677,.8168,.3208,-.2833,.6566,.3306,-.042,.3221,-.017,.2103,.0805,-.3123,.3738,.0686,-.3797,.3249,.1621,-.3317,.3307,.2168,-.366,.2778,.1281,-.3853,.296,.177,-.3976,.2567,.3,-.5019,.1826,.0483,-.0593,.5418,.0562,.0108,.5508,.5948,.5041,.0892,.1946,.175,.2245,.1821,-.0421,.3667,.187,-.0045,.3403,.5395,-.0148,.1086,.0542,.0981,.5124,.4229,.575,.2236,.5195,.5517,.1668,.7109,.8136,-.1301,.1382,.5336,.2865,.2483,.4156,.1614,.3513,-.4282,.1722,.7608,-.4775,-.4892,.1352,-.0833,.358,.0826,-.1158,.3688,.2781,-.427,.1934,.2496,-.4227,.1797,.5645,.6083,.1332,.1803,-.0778,.3262,.2994,.5769,.2656,.3125,.6421,.2763,.399,.971,.1306,.634,.7117,.0169,.3469,.808,.2213,.6477,.5463,.0289,.7217,.6064,-.1114,.0762,-.3529,.358,.1429,-.3642,.3218,.1962,-.3829,.2746,.1182,-.1012,.3495,.2628,-.4255,.1905,.2329,-.4423,.2203,.2438,-.4195,.1656,.1072,-.0526,.4457,.1663,-.3924,.2298,.116,-.3871,.2662,.0604,-.3875,.2902,.0871,-.6255,.2729,.0792,-.5345,.3253,.0758,-.4958,.3322,.0714,-.4669,.3254,.066,-.4469,.313,.174,-.4362,.2457,.1829,-.4421,.2534,.1958,-.4583,.258,.2082,-.4821,.2546,.2681,-.2871,.2596,.8539,-.0542,-.5668,.2068,-.4335,.2065,.2185,-.4349,.2176,.0676,-.1634,.3726,.1591,-.1295,.3018,.075,-.1414,.3723,.2652,.1294,.1946,.3767,.0765,.1742,.1954,-.0394,.3055,.5812,.9121,.0096,.5139,.7801,.1255,.4513,.6431,.2141,.2456,-.5513,.2129,.158,.6321,.3103,.1834,.8118,.2656,.2141,.9971,.1924,.475,.3177,.0905,.6491,.2245,-.0163,.2106,.3313,.1435,.5648,.4127,.0576,.1476,.225,.2554,.1478,-.0115,.4348,.732,.1707,-.1003,.5954,.1717,.0452,.5018,.1464,.1072,.3737,.1622,.1469,.2751,.1927,.1657,.2061,.2308,.1867,.0638,.3259,.3387,.7176,.0047,-.0786,.6326,.4278,.0127,.0275,-.101,.509,.1824,.103,.2627,.8767,.3324,-.5186,.1575,.2742,.2121,.2022,-.0461,.2576,.5288,.3663,.0576,.151,.0325,.3987,.8232,-.2627,-.5466,.2102,.3573,.1339,.1045,.0729,.4638,.5662,-.63,-.0773,.5757,-.7481,-.2107,.8106,-.0273,-.2997,.6615,-.5295,-.187,.7752,.4793,-.2095,.2732,-.8704,.1748,.0204,-.1267,.4526,.2382,.0461,.2254,.7254,.3178,-.1149,.4155,.3318,.12,.3597,.3244,.1359,.2486,-.456,.2156,.7059,-.1555,-.1032,.1464,-.9878,.1719,.3635,-.9015,.0257,.4607,-.8403,-.0736,.3084,.3268,.1361,.2591,.3362,.1271,.2262,.3473,.1261,.694,.4495,-.0608,.2591,.3914,.1358,.3084,.4,.1468,.3597,.4002,.1474,.4155,.3961,.1301,.455,.3881,.1028,.8554,.5296,-.4039,.455,.3458,.098,.2011,-.2392,.2986,.1384,-.0692,.3823,.0828,-.2226,.3668,.4682,-.7275,.0109,.375,-.8027,.0914,.1487,-.9136,.2408,.6726,-.64,-.3631,.2262,.3753,.1323,.1021,.2047,.3599,.2614,-.9514,.117,.7873,-.2116,-.3064,.1244,-.4402,.2882,.1337,-.4539,.296,.1422,-.4774,.3013,.15,-.5135,.2977,.1751,-.5942,.2471,.2212,-.4091,.2102,.2398,-.4038,.2241,.2587,-.394,.2272,.3227,-.3504,.2162,.5976,-.1889,.0324,.1072,.2806,.2968,.1488,.4162,.1875,.2015,.3884,.1479,.2089,-.3994,.1893,.6155,-.3917,-.0527,.0868,.4249,.2588,.2195,-.6842,.2203,.0585,.2439,.4045,.1412,.0907,.3516,.113,-.7201,.2722,.3723,-.5448,.1382,.2617,-.1127,.2281,.3035,-.6273,.1722,.434,-.1094,.1769,.3353,-.1929,.2112,.4967,-.2392,.121,.1378,-.8224,.271,.1746,.0491,.2973,.4391,-.6194,.0833,.3492,-.7064,.1403,.4243,-.4453,.1303,.69,-.2983,-.1248,.5196,-.4707,.0462,.7453,-.3816,-.2836,.3954,-.2972,.176,.1421,.1555,.3093,.1275,-.0411,.4487,.1634,-.0648,.377,.1045,.0047,.5013,.1987,.4642,.1984,.2981,.4851,.2026,.3836,.486,.1963,.4614,.4807,.1699,.5234,.458,.1213,.5855,.3517,.0108,.8262,.151,-.2971,.5329,.2515,.0605,.461,.2318,.1021,.3702,.2311,.1309,.2862,.2477,.1461,.2231,.275,.157,.1788,.3021,.1709,.8677,.1408,-.5674,.1582,-.0871,.3459,.1002,.1392,.4141,.0868,-.045,.5098,.0521,-.0864,.4769,.0848,-.0563,.4781,.14,-.1149,.3289,.0438,-.095,.4962,.0362,-.1174,.4453,.1856,.354,.1459,.1422,.3439,.1844,.1168,.3344,.231,.4815,.3785,.0838,.5129,.3941,.0865]),$s=new Uint16Array([0,11,0,37,0,72,0,164,0,267,0,302,1,4,1,19,1,44,1,45,1,274,1,275,2,94,2,97,2,141,2,164,2,326,2,370,3,51,3,195,3,196,3,197,3,236,4,5,4,45,4,275,5,45,5,51,5,195,5,275,5,281,6,122,6,168,6,196,6,197,6,351,6,419,7,25,7,33,7,110,7,163,7,246,8,9,8,55,8,168,8,193,8,285,8,417,9,55,9,107,9,151,9,285,9,336,10,108,10,109,10,151,10,337,10,338,11,12,11,72,11,302,12,13,12,38,12,72,12,268,12,302,13,14,13,38,13,82,13,87,13,268,13,312,13,317,14,15,14,86,14,87,14,316,14,317,15,16,15,85,15,86,15,315,15,316,16,17,16,84,16,85,16,314,16,315,17,18,17,84,17,314,18,83,18,84,18,200,18,313,18,314,19,44,19,94,19,125,19,274,19,354,20,60,20,79,20,99,20,238,20,242,21,54,21,71,21,139,21,162,22,23,22,26,22,153,22,154,22,231,22,232,23,24,23,144,23,145,23,153,23,230,23,231,24,110,24,144,24,229,24,230,25,31,25,33,25,110,25,130,25,226,25,228,26,112,26,154,26,155,26,232,27,28,27,29,27,159,27,223,28,56,28,158,28,159,28,222,28,223,29,30,29,159,29,160,29,223,29,224,30,160,30,161,30,224,30,225,30,247,31,35,31,111,31,117,31,226,31,228,32,140,32,170,32,194,32,201,32,208,32,211,33,130,33,246,33,247,34,116,34,127,34,139,34,143,34,162,34,227,35,111,35,124,35,143,35,156,35,226,36,100,36,101,36,129,36,142,36,203,36,205,36,206,37,39,37,72,37,164,37,167,38,41,38,72,38,73,38,82,39,40,39,72,39,73,39,92,39,165,39,167,40,73,40,74,40,92,40,184,40,185,40,186,41,42,41,73,41,74,41,81,41,82,42,74,42,80,42,81,42,183,42,184,43,57,43,91,43,106,43,146,43,202,43,212,44,45,44,125,44,220,44,237,44,241,45,51,45,134,45,220,46,53,46,63,46,70,46,113,46,124,46,225,47,100,47,114,47,120,47,121,47,126,47,217,48,49,48,64,48,102,48,115,48,131,48,219,49,102,49,129,49,131,49,198,49,209,50,101,50,117,50,118,50,123,50,187,50,205,51,134,51,195,51,236,52,53,52,65,52,66,52,105,52,222,52,223,52,224,53,63,53,105,53,224,53,225,54,68,54,71,54,103,55,65,55,107,55,193,55,221,55,222,56,157,56,158,56,189,56,190,56,221,56,222,57,61,57,146,57,185,57,186,57,212,58,132,58,172,58,177,58,215,59,75,59,166,59,219,59,235,60,75,60,79,60,99,60,166,61,76,61,146,61,185,62,76,62,77,62,78,62,95,62,96,62,183,62,191,63,68,63,70,63,104,63,105,64,98,64,102,64,129,64,219,64,235,64,240,65,66,65,107,65,222,66,69,66,105,66,107,66,108,67,69,67,103,67,104,67,109,68,70,68,71,68,103,68,104,69,104,69,105,69,108,69,109,70,71,70,124,70,156,71,139,71,156,72,73,73,74,74,184,75,99,75,166,75,235,75,240,76,77,76,146,76,183,76,184,76,185,77,90,77,91,77,96,77,146,78,95,78,191,79,166,79,218,79,238,79,239,80,81,80,88,80,95,80,183,80,191,81,82,81,88,81,178,82,87,82,178,83,84,83,182,83,200,83,201,84,85,84,181,84,182,85,86,85,180,85,181,86,87,86,179,86,180,87,178,87,179,88,89,88,95,88,96,88,178,88,179,89,90,89,96,89,179,90,91,90,96,90,179,90,180,91,106,91,146,91,180,91,181,91,182,92,165,92,186,92,206,92,216,93,132,93,137,93,177,93,234,94,125,94,141,94,354,94,370,95,96,95,191,97,98,97,99,97,141,97,164,97,167,97,240,97,242,98,129,98,165,98,167,98,203,98,240,99,240,99,242,100,101,100,119,100,120,100,126,100,142,101,118,101,119,101,205,102,129,103,104,104,105,106,182,106,202,106,204,107,108,107,151,108,109,108,151,110,144,110,163,110,228,110,229,111,116,111,117,111,143,112,133,112,155,112,232,112,233,112,243,113,124,113,130,113,225,113,226,113,247,114,121,114,128,114,174,114,188,114,217,114,245,115,131,115,218,115,219,115,220,116,117,116,123,116,143,116,227,117,118,117,123,117,228,118,119,118,228,118,229,119,120,119,229,119,230,120,121,120,230,120,231,121,128,121,231,121,232,122,168,122,188,122,193,122,196,122,245,123,137,123,147,123,187,123,227,124,156,124,226,125,141,125,241,126,142,126,198,126,209,126,217,127,162,127,227,127,234,128,232,128,233,128,244,128,245,129,142,129,203,129,209,130,226,130,247,131,134,131,198,131,220,132,177,133,155,133,173,133,243,134,198,134,220,134,236,135,136,135,138,135,150,135,169,135,192,135,210,135,214,136,138,136,150,136,172,137,147,137,177,137,227,137,234,138,172,138,192,138,215,139,143,139,156,139,162,140,149,140,170,140,171,140,176,140,208,141,241,141,242,142,209,143,156,144,145,144,160,144,161,144,163,145,153,145,159,145,160,147,177,147,187,147,192,147,213,148,152,148,171,148,176,149,150,149,169,149,170,149,176,150,169,151,336,151,337,152,171,152,175,152,377,152,396,153,154,153,158,153,159,154,155,154,157,154,158,155,157,155,173,157,158,157,173,157,190,158,159,159,160,160,161,161,163,161,246,161,247,163,246,164,167,164,267,164,326,164,393,165,167,165,203,165,206,166,218,166,219,168,193,168,351,168,417,169,170,169,210,170,210,170,211,171,175,171,176,171,208,172,215,173,190,173,243,174,188,174,196,174,198,174,217,174,236,175,199,175,208,175,396,175,428,177,213,177,215,178,179,179,180,180,181,181,182,182,194,182,201,182,204,183,184,183,191,184,185,185,186,186,212,186,216,187,192,187,205,187,207,188,196,188,245,189,190,189,193,189,221,189,244,189,245,190,243,190,244,192,207,192,213,192,214,192,215,193,221,193,245,194,201,194,204,194,211,195,197,195,248,195,281,196,197,196,236,197,248,197,419,198,209,198,217,198,236,199,200,199,208,199,428,200,201,200,208,200,313,200,421,200,428,201,208,202,204,202,210,202,211,202,212,203,206,204,211,205,206,205,207,206,207,206,216,207,214,207,216,210,211,210,212,210,214,212,214,212,216,213,215,214,216,218,219,218,220,218,237,218,239,219,235,220,237,221,222,222,223,223,224,224,225,225,247,227,234,228,229,229,230,230,231,231,232,232,233,233,243,233,244,235,240,237,239,237,241,238,239,238,241,238,242,239,241,241,242,243,244,244,245,246,247,248,281,248,419,248,456,249,255,249,263,249,339,249,390,249,466,250,290,250,309,250,328,250,458,250,462,251,284,251,301,251,368,251,389,252,253,252,256,252,380,252,381,252,451,252,452,253,254,253,373,253,374,253,380,253,450,253,451,254,339,254,373,254,449,254,450,255,261,255,263,255,339,255,359,255,446,255,448,256,341,256,381,256,382,256,452,257,258,257,259,257,386,257,443,258,286,258,385,258,386,258,442,258,443,259,260,259,386,259,387,259,443,259,444,260,387,260,388,260,444,260,445,260,467,261,265,261,340,261,346,261,446,261,448,262,369,262,395,262,418,262,421,262,428,262,431,263,359,263,466,263,467,264,345,264,356,264,368,264,372,264,389,264,447,265,340,265,353,265,372,265,383,265,446,266,329,266,330,266,358,266,371,266,423,266,425,266,426,267,269,267,302,267,393,268,271,268,302,268,303,268,312,269,270,269,302,269,303,269,322,269,391,269,393,270,303,270,304,270,322,270,408,270,409,270,410,271,272,271,303,271,304,271,311,271,312,272,304,272,310,272,311,272,407,272,408,273,287,273,321,273,335,273,375,273,422,273,432,274,275,274,354,274,440,274,457,274,461,275,281,275,363,275,440,276,283,276,293,276,300,276,342,276,353,276,445,277,329,277,343,277,349,277,350,277,355,277,437,278,279,278,294,278,331,278,344,278,360,278,439,279,331,279,358,279,360,279,420,279,429,280,330,280,346,280,347,280,352,280,411,280,425,281,363,281,456,282,283,282,295,282,296,282,334,282,442,282,443,282,444,283,293,283,334,283,444,283,445,284,298,284,301,284,332,285,295,285,336,285,417,285,441,285,442,286,384,286,385,286,413,286,414,286,441,286,442,287,291,287,375,287,409,287,410,287,432,288,361,288,397,288,401,288,435,289,305,289,392,289,439,289,455,290,305,290,309,290,328,290,392,291,306,291,375,291,409,292,306,292,307,292,308,292,324,292,325,292,407,292,415,293,298,293,300,293,333,293,334,294,327,294,331,294,358,294,439,294,455,294,460,295,296,295,336,295,442,296,299,296,334,296,336,296,337,297,299,297,332,297,333,297,338,298,300,298,301,298,332,298,333,299,333,299,334,299,337,299,338,300,301,300,353,300,383,301,368,301,383,302,303,303,304,304,408,305,328,305,392,305,455,305,460,306,307,306,375,306,407,306,408,306,409,307,320,307,321,307,325,307,375,308,324,308,415,309,392,309,438,309,458,309,459,310,311,310,318,310,324,310,407,310,415,311,312,311,318,311,402,312,317,312,402,313,314,313,406,313,421,314,315,314,405,314,406,315,316,315,404,315,405,316,317,316,403,316,404,317,402,317,403,318,319,318,324,318,325,318,402,318,403,319,320,319,325,319,403,320,321,320,325,320,403,320,404,321,335,321,375,321,404,321,405,321,406,322,391,322,410,322,426,322,436,323,361,323,366,323,401,323,454,324,325,324,415,326,327,326,328,326,370,326,393,326,460,326,462,327,358,327,391,327,393,327,423,327,460,328,460,328,462,329,330,329,348,329,349,329,355,329,371,330,347,330,348,330,425,331,358,332,333,333,334,335,406,335,422,335,424,336,337,337,338,339,373,339,390,339,448,339,449,340,345,340,346,340,372,341,362,341,382,341,452,341,453,341,463,342,353,342,359,342,445,342,446,342,467,343,350,343,357,343,399,343,412,343,437,343,465,344,360,344,438,344,439,344,440,345,346,345,352,345,372,345,447,346,347,346,352,346,448,347,348,347,448,347,449,348,349,348,449,348,450,349,350,349,450,349,451,350,357,350,451,350,452,351,412,351,417,351,419,351,465,352,366,352,376,352,411,352,447,353,383,353,446,354,370,354,461,355,371,355,420,355,429,355,437,356,389,356,447,356,454,357,452,357,453,357,464,357,465,358,371,358,423,358,429,359,446,359,467,360,363,360,420,360,440,361,401,362,382,362,398,362,463,363,420,363,440,363,456,364,365,364,367,364,379,364,394,364,416,364,430,364,434,365,367,365,379,365,397,366,376,366,401,366,447,366,454,367,397,367,416,367,435,368,372,368,383,368,389,369,378,369,395,369,396,369,400,369,428,370,461,370,462,371,429,372,383,373,374,373,387,373,388,373,390,374,380,374,386,374,387,376,401,376,411,376,416,376,433,377,396,377,400,378,379,378,394,378,395,378,400,379,394,380,381,380,385,380,386,381,382,381,384,381,385,382,384,382,398,384,385,384,398,384,414,385,386,386,387,387,388,388,390,388,466,388,467,390,466,391,393,391,423,391,426,392,438,392,439,394,395,394,430,395,430,395,431,396,400,396,428,397,435,398,414,398,463,399,412,399,419,399,420,399,437,399,456,401,433,401,435,402,403,403,404,404,405,405,406,406,418,406,421,406,424,407,408,407,415,408,409,409,410,410,432,410,436,411,416,411,425,411,427,412,419,412,465,413,414,413,417,413,441,413,464,413,465,414,463,414,464,416,427,416,433,416,434,416,435,417,441,417,465,418,421,418,424,418,431,419,456,420,429,420,437,420,456,421,428,422,424,422,430,422,431,422,432,423,426,424,431,425,426,425,427,426,427,426,436,427,434,427,436,430,431,430,432,430,434,432,434,432,436,433,435,434,436,438,439,438,440,438,457,438,459,439,455,440,457,441,442,442,443,443,444,444,445,445,467,447,454,448,449,449,450,450,451,451,452,452,453,453,463,453,464,455,460,457,459,457,461,458,459,458,461,458,462,459,461,461,462,463,464,464,465,466,467]),I3=[61,185,40,39,37,0,267,269,270,409,291,78,191,80,81,82,13,312,311,310,415,308],U3=[146,91,181,84,17,314,405,321,375,291,61,95,88,178,87,14,317,402,318,324,308],F3=[152,148,176,149,150,136,172,377,400,378,379,365,397,200,199,175,18,83,182,194,32,140,170,169,135,313,406,418,262,369,395,394,364],k3=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;function dc({value:r,testId:e}){const[t,s]=he.useState(r),o=he.useRef(r);return he.useEffect(()=>{const l=o.current;if(o.current=r,l===r||k3()||typeof requestAnimationFrame!="function"){s(r);return}let u=0;const d=performance.now(),h=p=>{const g=Math.min((p-d)/600,1);s(Math.round(l+(r-l)*g)),g<1&&(u=requestAnimationFrame(h))};return u=requestAnimationFrame(h),()=>{cancelAnimationFrame(u),s(r)}},[r]),M.jsx("span",{"data-testid":e,"data-value":r,children:t})}const O0=new Set(I3),B0=new Set(U3),O3=new Set(F3);function B3(){const r=document.createElement("canvas");r.width=64,r.height=64;const e=r.getContext("2d");if(!e)return null;const t=e.createRadialGradient(32,32,2,32,32,30);t.addColorStop(0,"rgba(255, 225, 230, 1)"),t.addColorStop(.28,"rgba(255, 42, 75, 0.92)"),t.addColorStop(.62,"rgba(180, 12, 40, 0.35)"),t.addColorStop(1,"rgba(90, 0, 18, 0)"),e.fillStyle=t,e.fillRect(0,0,64,64);const s=new A1(r);return s.needsUpdate=!0,s}function z3({counts:r,pulsing:e,state:t,audioLevelRef:s,reduceMotion:o}){const l=he.useRef(null),u=he.useRef(t),d=he.useRef(o);u.current=t,d.current=o,he.useEffect(()=>{const p=l.current;if(!p)return;const g=Math.max(p.clientWidth||300,180),y=Math.max(p.clientHeight||300,180),x=new Float32Array(js);for(let j=0;j<js;j++)B0.has(j)?x[j]=-1:O0.has(j)?x[j]=.24:O3.has(j)&&(x[j]=-.45);if(typeof navigator<"u"&&/jsdom/i.test(navigator.userAgent))return;let E=null;try{E=new D3({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{E=null}if(!E){const j=document.createElement("canvas");j.width=g,j.height=y,j.className="cami-canvas",p.innerHTML="",p.appendChild(j);const ue=j.getContext("2d");if(!ue)return;let _e=0;const be=ve=>{const Ve=ve*.001,ct=u.current,He=d.current,rt=ct==="speaking"?Math.max(.08,s.current):0;ue.clearRect(0,0,g,y);const ht=g*.5,st=y*.52,yt=Math.min(g,y)*.36,Mt=He?0:Math.sin(Ve*.6)*.16,Vt=Math.cos(Mt),Et=Math.sin(Mt);ue.strokeStyle=`rgba(220, 20, 60, ${ct==="speaking"?.38+rt*.25:.22})`,ue.lineWidth=.7,ue.beginPath();for(let Ct=0;Ct<$s.length;Ct+=2){const Nt=$s[Ct]*3,Ht=$s[Ct+1]*3,en=Hn[Nt]*Vt+Hn[Nt+2]*Et,bt=Hn[Nt+1]+x[$s[Ct]]*rt*.11,q=Hn[Ht]*Vt+Hn[Ht+2]*Et,un=Hn[Ht+1]+x[$s[Ct+1]]*rt*.11;ue.moveTo(ht+en*yt,st-bt*yt),ue.lineTo(ht+q*yt,st-un*yt)}ue.stroke(),ue.fillStyle=ct==="speaking"?"#ff4d6d":"#e11d48";for(let Ct=0;Ct<js;Ct++){const Nt=Ct*3,Ht=Hn[Nt]*Vt+Hn[Nt+2]*Et,en=Hn[Nt+1]+x[Ct]*rt*.11;ue.fillRect(ht+Ht*yt-1,st-en*yt-1,2,2)}He||(_e=requestAnimationFrame(be))};return _e=requestAnimationFrame(be),()=>{cancelAnimationFrame(_e),p.innerHTML=""}}E.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),E.setSize(g,y),E.setClearColor(0,0),E.domElement.className="cami-canvas",p.innerHTML="",p.appendChild(E.domElement);const T=new f1,v=new xi(34,g/y,.1,20);v.position.set(0,.03,3.05);const S=new ao;T.add(S);const P=new Float32Array(Hn),U=new ai,D=new Mi(P,3);D.setUsage(Om),U.setAttribute("position",D);const O=new Float32Array(js*3);for(let j=0;j<js;j++){const ue=Hn[j*3+2],_e=Math.max(0,Math.min(1,(ue+.6)/1.3)),be=B0.has(j)||O0.has(j);O[j*3]=be?1:.72+_e*.28,O[j*3+1]=be?.22:.05+_e*.14,O[j*3+2]=be?.3:.1+_e*.16}U.setAttribute("color",new Mi(O,3));const N=B3(),_=new Ff({size:.058,map:N??void 0,vertexColors:!0,transparent:!0,opacity:.92,blending:fo,depthWrite:!1,sizeAttenuation:!0}),C=new d0(U,_);S.add(C);const z=new ai;z.setAttribute("position",D),z.setIndex(new Mi($s,1));const I=new Og({color:14423100,transparent:!0,opacity:.26,blending:fo,depthWrite:!1}),X=new T1(z,I);S.add(X);const te=96,G=new Float32Array(te*3),se=new Float32Array(te*3);for(let j=0;j<te;j++){const ue=j/te*Math.PI*2,_e=1.08+j%7*.045,be=(j%11-5)*.16;G[j*3]=Math.cos(ue)*_e,G[j*3+1]=be,G[j*3+2]=Math.sin(ue)*_e*.45-.15}se.set(G);const re=new ai,de=new Mi(se,3);de.setUsage(Om),re.setAttribute("position",de);const Y=new Ff({size:.042,map:N??void 0,color:16722507,transparent:!0,opacity:.35,blending:fo,depthWrite:!1}),$=new d0(re,Y);T.add($);let K=0,Q=0,F=!0;const H=typeof ResizeObserver<"u"?new ResizeObserver(()=>{if(!E||!p)return;const j=Math.max(p.clientWidth||300,180),ue=Math.max(p.clientHeight||300,180);v.aspect=j/ue,v.updateProjectionMatrix(),E.setSize(j,ue)}):null;H?.observe(p);const De=j=>{if(!F||!E)return;const ue=j*.001,_e=u.current,be=d.current,ve=_e==="speaking"?Math.max(.05,Math.min(1,s.current)):0;K+=((!be&&_e==="thinking"?1:0)-K)*.08;for(let He=0;He<js;He++){const rt=He*3;let ht=Hn[rt],st=Hn[rt+1],yt=Hn[rt+2];const Mt=x[He];if(Mt!==0&&ve>.002&&(st+=Mt*ve*.135,Mt<0&&(yt+=ve*.032)),K>.005){const Vt=Math.hypot(ht,yt),Et=Math.atan2(yt,ht)+K*(.55*Math.sin(ue*2.4+st*3.1)),Ct=1+K*.08*Math.sin(ue*3+He*.15);ht=Math.cos(Et)*Vt*Ct,yt=Math.sin(Et)*Vt*Ct}P[rt]=ht,P[rt+1]=st,P[rt+2]=yt}if(D.needsUpdate=!0,be)S.rotation.set(0,0,0),S.position.set(0,0,0),$.rotation.set(0,0,0);else{const He=_e==="speaking"?ve*.05:0;S.rotation.y=Math.sin(ue*.55)*.18+Math.sin(ue*.23)*.06,S.rotation.x=Math.sin(ue*.42)*.06-He,S.rotation.z=Math.cos(ue*.35)*.025,S.position.y=Math.sin(ue*1.15)*.032;const rt=_e==="thinking"?1.85:_e==="listening"?.65:.22;$.rotation.y=ue*rt,$.rotation.z=Math.sin(ue*.4)*.12}const ct=be?.5:.5+.5*Math.sin(ue*1.6);_e==="speaking"?(_.size=.062+ve*.032,_.opacity=.92+ve*.08,I.opacity=.3+ve*.26,Y.opacity=.45+ve*.35):_e==="thinking"?(_.size=.062+ct*.012,_.opacity=.88,I.opacity=.18+ct*.14,Y.opacity=.62):_e==="listening"?(_.size=.064+ct*.01,_.opacity=.94,I.opacity=.34,Y.opacity=.55):(_.size=.054+ct*.008,_.opacity=.8+ct*.14,I.opacity=.2+ct*.1,Y.opacity=.24+ct*.14),E.render(T,v),Q=requestAnimationFrame(De)};return Q=requestAnimationFrame(De),()=>{F=!1,cancelAnimationFrame(Q),H?.disconnect(),U.dispose(),z.dispose(),re.dispose(),_.dispose(),I.dispose(),Y.dispose(),N?.dispose(),E?.dispose(),p.innerHTML=""}},[s]);const h=r.needs>0;return M.jsxs("div",{className:`reactor cami-stage state-${t}${h?" hot":""}${e?" pulse":""}`,"data-testid":"reactor","data-cami-state":t,role:"img","aria-label":`Cami (${t}): ${r.needs} need you, ${r.ready} ready, ${r.builds_running} builds running`,children:[M.jsxs("svg",{className:"cami-rings",viewBox:"0 0 240 240","aria-hidden":"true",children:[M.jsx("defs",{children:M.jsxs("radialGradient",{id:"cami-core",cx:"50%",cy:"50%",r:"50%",children:[M.jsx("stop",{offset:"0%",stopColor:"#dc143c",stopOpacity:"0.32"}),M.jsx("stop",{offset:"58%",stopColor:"#5c0617",stopOpacity:"0.18"}),M.jsx("stop",{offset:"100%",stopColor:"#050203",stopOpacity:"0"})]})}),M.jsx("circle",{cx:"120",cy:"120",r:"108",fill:"url(#cami-core)"}),M.jsx("circle",{cx:"120",cy:"120",r:"114",className:"rr ring-outer spin slow",strokeDasharray:"3 7"}),M.jsx("circle",{cx:"120",cy:"120",r:"105",className:"rr ring-crimson spin rev",strokeDasharray:"70 26 14 26"}),M.jsx("circle",{cx:"120",cy:"120",r:"96",className:"rr ring-ember spin med",strokeDasharray:"110 48"}),M.jsx("circle",{cx:"120",cy:"120",r:"88",className:"rr ring-thin",strokeDasharray:"2 5"}),M.jsx("circle",{cx:"120",cy:"120",r:"92",className:"ripple ripple-1"}),M.jsx("circle",{cx:"120",cy:"120",r:"92",className:"ripple ripple-2"}),M.jsx("circle",{cx:"120",cy:"120",r:"92",className:"ripple ripple-3"})]}),M.jsx("div",{className:"cami-mount",ref:l,"data-testid":"cami-face"}),M.jsxs("div",{className:"cami-ring-counts",children:[M.jsxs("div",{className:"count-pill count-needs",title:"Needs you",children:[M.jsx(dc,{value:r.needs,testId:"count-needs"}),M.jsx("small",{children:"need you"})]}),M.jsxs("div",{className:"count-pill count-ready",title:"Ready to approve",children:[M.jsx(dc,{value:r.ready,testId:"count-ready"}),M.jsx("small",{children:"ready"})]}),M.jsxs("div",{className:"count-pill count-builds",title:"Builds running",children:[M.jsx(dc,{value:r.builds_running,testId:"count-builds"}),M.jsx("small",{children:"running"})]})]}),M.jsxs("div",{className:"cami-caption",children:[M.jsx("span",{className:"cami-name",children:"CAMI"}),M.jsx("span",{className:"cami-state-tag","data-testid":"cami-state",children:t})]})]})}const H3=12,G3={shield:"Shield AI",skydio:"Skydio",cobot:"Collaborative Robotics",anduril:"Anduril",astranis:"Astranis",whisker:"Whisker",rivian:"Rivian",gofundme:"GoFundMe",podium:"Podium",waymo:"Waymo",zoox:"Zoox",figma:"Figma",rippling:"Rippling",terrapower:"TerraPower",smartsheet:"Smartsheet",starfish:"Starfish Space",nvidia:"NVIDIA"};function ta(r,e=H3){const t=r.trim().split(/\s+/).filter(Boolean);return t.length<=e?t.join(" "):t.slice(0,e).join(" ").replace(/[,;:\-]+$/,"")+"…"}function Bf(r){return r&&r[0].toUpperCase()+r.slice(1)}function n_(r,e){const t=(r??"").trim();if(!t)return e?Bf(e.replace(/[:_]+/g," ").trim()):"Needs your decision";const s=t.match(/^Didn't go through:\s*([^:\n]+?):/i);if(s){const p=s[1].replace(/\s*[-–—]\s*/," — ").trim(),g=/by hand/i.test(t)?" — do it by hand?":" — submit failed";return ta(p+g)}const o=t.match(/^([a-z0-9_-]+):\s*(?:\1\s+)?is ready to deploy/i);if(o){const p=Bf(o[1]);return ta(p+" is ready to deploy — needs keys & approval")}let l=t.replace(/Screenshot:\s*\S+/gi,"").replace(/(?:\/[A-Za-z0-9._-]+){2,}/g,"").replace(/\b[A-Z][A-Z0-9_]{3,}\b/g,"").replace(/\b\d+\)\s*/g,"").replace(/\s+/g," ").trim();const u=l.match(/^([A-Za-z0-9_-]+):\s*\1\b/i);u&&(l=l.slice(u[1].length+1).trim());const h=(l.split(/(?<=[.?!])\s+/)[0]??l).replace(/[,;:\s]+$/,"");return ta(h||t)}function Gd(r,e){const t=r.trim();if(!t)return"";const s=e.manual_apps??[];for(const l of s){if(l.id===t&&l.company)return l.role?l.company+" — "+l.role:l.company;const u=t.match(/[0-9a-f]{8}-[0-9a-f]{4}/i)?.[0];if(u&&l.url?.includes(u)&&l.company)return l.role?l.company+" — "+l.role:l.company}const o=e.threads?.[t]??"";if(o){const l=o.match(/filler:\s*([^\n]+)/i)?.[1]?.trim();if(l&&l.includes(" - ")&&!l.startsWith("tern "))return l.replace(/\s+-\s+/," — ");const u=o.match(/Didn't go through:\s*([^:\n]+)/i)?.[1]?.trim();if(u)return u.replace(/\s+-\s+/," — ");if(/Rivian/i.test(o))return"Rivian — Intern"}if(/^ab-/i.test(t)){const l=t.slice(3).split("-")[0]?.toLowerCase()??"";return G3[l]??(l?Bf(l):"Application")}return/^sim-/i.test(t)?"Application":/^c\d+$/i.test(t)?"Cold email":t.includes("_-_")||t.includes("_")?t.replace(/_-_/g," — ").replace(/_/g," ").replace(/\s+/g," ").trim():t}function V3(r,e,t=Date.now()){const s=(r.text??"").trim(),o=(r.id??"").trim();let l=Gd(o,e),u=s.replace(/^\[[^\]]+\]\s*/,"");const d=u.match(/^([^:]{1,90}):\s*(.*)$/);if(d){const p=d[1].trim(),g=d[2].trim();/^(?:ab-|sim-|c\d+$)/i.test(p)||p===o||p===l?((!l||/^(?:ab-|sim-|c\d+$)/i.test(l))&&(l=Gd(p,e)),u=g):!l&&!/^(?:karen|council|claude|filler)$/i.test(p)&&(l=p.replace(/_-_/g," — ").replace(/_/g," ").trim(),u=g)}u=u.replace(/^(?:karen|council|claude|filler):\s*/i,"");let h;if(/^Screenshot:\s*\//i.test(u))h="Form fill screenshot captured for review";else if(/^approved by Krishaan;\s*draft placed in Gmail/i.test(u))h="Approved — draft placed in Gmail";else if(/^asked Krishaan\s*\(q\d+\):/i.test(u)){const p=u.replace(/^asked Krishaan\s*\(q\d+\):\s*/i,"");h="Needs you: "+n_(p)}else if(/^approve:/i.test(u)){const p=u.replace(/^approve:\s*/i,"");h=ta("Approved — "+p,14)}else if(/^resume:/i.test(u)){const p=u.replace(/^resume:\s*/i,"");h=ta(p,14)}else{const p=u.replace(/Screenshot:\s*\S+/gi,"").replace(/(?:\/[A-Za-z0-9._-]+){2,}/g,"").replace(/\b(?:ab-[a-z0-9-]+|sim-[0-9a-f-]+)\b/gi,"").replace(/\s+/g," ").trim();h=ta(p||"Updated",14)}return(!l||/^(?:ab-|sim-)/i.test(l)||/^c\d+$/i.test(l))&&(l=Gd(l||o,e)||"Activity"),/^(?:activity-\d+|a\d+)$/i.test(l)&&(l=""),{title:l,summary:h,relTime:zf(r.ts,t),rawText:s}}function zf(r,e=Date.now()){if(!r)return"";const t=r.trim();if(!t)return"";const s=/^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}/.test(t)?t.replace(/\s+/,"T"):t,o=Date.parse(s);if(Number.isNaN(o))return t;const l=Math.max(0,Math.floor((e-o)/1e3));if(l<60)return"just now";const u=Math.floor(l/60);if(u<60)return u+"m ago";const d=Math.floor(u/60);if(d<24)return d+"h ago";const h=Math.floor(d/24);return h<30?h+"d ago":new Date(o).toLocaleDateString([],{month:"short",day:"numeric"})}const W3=1800*1e3,X3=600*1e3;function z0(r,e=Date.now(),t=W3){const s=(r||"").trim(),o=Date.parse(/^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}/.test(s)?s.replace(/\s+/,"T"):s);return Number.isNaN(o)||e-o>t}function i_(r,e){const t=Math.max(0,Number(r)||0),s=Number(e)||0;return s<=0?t>0?1:0:Math.min(t/s,1)}function j3(r,e,t){const s=2*Math.PI*t;return{circumference:s,offset:s*(1-i_(r,e))}}const H0={reach:3,target:4,safety:3};function G0(r){return Object.keys(H0).map(e=>{const t=Math.max(0,Number(r?.[e])||0),s=r?.goal?.[e],o=typeof s=="number"&&s>=0?s:H0[e];return{key:e,value:t,goal:o,label:`${t}/${o}`,frac:i_(t,o),over:t>o}})}const oa=r=>`$${(Number(r)||0).toFixed(2)}`;function $3(r){return r.slice(0,-1).map((e,t)=>{const s=Number(e.count)||0,o=r[t+1];return{stage:e.stage??"?",next:o.stage??"?",count:s,stuck:Math.max(0,s-(Number(o.count)||0))}})}function Kn(r){const{name:e,title:t,pulsing:s,accent:o="blue",children:l,extra:u,testId:d=`panel-${e}`}=r;return M.jsxs("section",{className:`panel panel-${e} accent-${o}${s?" pulse":""}`,"data-panel":e,"data-testid":d,"aria-label":t,children:[M.jsx("span",{className:"corner tl"}),M.jsx("span",{className:"corner tr"}),M.jsx("span",{className:"corner bl"}),M.jsx("span",{className:"corner br"}),M.jsxs("header",{className:"panel-head",children:[M.jsx("h2",{children:t}),u]}),M.jsx("div",{className:"panel-body",children:l})]})}const oi=({children:r})=>M.jsx("p",{className:"empty",children:r});function r_({value:r,total:e,size:t=72,label:s,sub:o}){const{circumference:u,offset:d}=j3(r,e,30);return M.jsxs("svg",{className:"ring",width:t,height:t,viewBox:"0 0 72 72","aria-hidden":"true",children:[M.jsx("circle",{cx:"36",cy:"36",r:30,className:"ring-track"}),M.jsx("circle",{cx:"36",cy:"36",r:30,className:"ring-fill",strokeDasharray:u,strokeDashoffset:d,transform:"rotate(-90 36 36)"}),M.jsx("text",{x:"36",y:o?36:40,textAnchor:"middle",className:"ring-label",children:s}),o&&M.jsx("text",{x:"36",y:"48",textAnchor:"middle",className:"ring-sub",children:o})]})}function q3({plan:r=[],pulsing:e,open:t}){return M.jsx(Kn,{name:"today",title:"Today plan",pulsing:e.has("today"),children:r.length===0?M.jsx(oi,{children:"Nothing planned for today."}):M.jsx("ul",{className:"list panel-scroll",children:r.map((s,o)=>M.jsx("li",{children:M.jsxs("button",{className:`item${s.done?" done":""}`,"data-testid":`item-${s.id}`,onClick:()=>t({id:s.id??"",title:s.title??"Plan item",detail:s.detail}),children:[M.jsx("span",{className:"tick","aria-label":s.done?"done":"open",children:s.done?"✓":"○"}),M.jsx("span",{children:s.title})]})},s.id??o))})})}function Y3(r){if(!r||r.median==null)return"—";const e=r.median>=48?`${(r.median/24).toFixed(1)}d`:`${r.median.toFixed(0)}h`,t=r.average!=null?r.average>=48?`${(r.average/24).toFixed(1)}d`:`${r.average.toFixed(0)}h`:"—";return`${e} med · ${t} avg`}function K3({week:r,metrics:e,pulsing:t}){const s=e?.apps_per_day??[],o=Math.max(1,...s.map(l=>Number(l.count)||0));return M.jsxs(Kn,{name:"week",title:"This week",pulsing:t.has("week"),extra:M.jsxs("span",{className:"muted",children:["goal ",G0(r).map(l=>l.goal).join("/")]}),children:[M.jsx("div",{className:"gauges",children:G0(r).map(l=>M.jsxs("div",{className:`gauge${l.over?" over":""}${l.frac>=1?" met":""}`,"data-testid":`gauge-${l.key}`,children:[M.jsx(r_,{value:l.value,total:l.goal,label:l.label,size:56}),M.jsx("span",{className:"gauge-name",children:l.key})]},l.key))}),e&&M.jsxs("div",{className:"metrics-sub","data-testid":"app-velocity",children:[M.jsxs("div",{className:"metrics-kpis",children:[M.jsxs("span",{className:"kpi",children:[M.jsx("strong",{children:e.apps_today??0})," today"]}),M.jsxs("span",{className:"kpi",children:[M.jsx("strong",{children:e.apps_this_week??0})," / wk"]}),M.jsxs("span",{className:"kpi",title:"Time from found to submitted",children:[M.jsx("strong",{children:Y3(e.found_to_submitted_hours)})," found→sub"]})]}),s.length>0&&M.jsx("div",{className:"sparkbars","aria-label":"Applications per day (last 7 days)",children:s.map(l=>M.jsxs("div",{className:"spark-col",title:`${l.date}: ${l.count} apps`,children:[M.jsx("span",{className:"spark-val",children:l.count}),M.jsx("span",{className:"spark-track",children:M.jsx("span",{className:"spark-fill",style:{height:`${Math.max(l.count?14:4,Math.round(l.count/o*100))}%`}})}),M.jsx("span",{className:"spark-day",children:l.date.slice(5)})]},l.date))})]})]})}function Z3({builds:r=[],pulsing:e,open:t}){return M.jsx(Kn,{name:"builds",title:"Builds",pulsing:e.has("builds"),extra:M.jsxs("span",{className:"muted",children:[r.length," projects · click ring for details"]}),children:r.length===0?M.jsx(oi,{children:"No builds."}):M.jsx("ul",{className:"rings rings-compact","data-testid":"builds-row",children:r.map((s,o)=>M.jsx("li",{children:M.jsxs("button",{className:`build build-compact state-${s.state}`,"data-testid":`item-${s.id}`,title:`${s.name} (${s.state}) — ${s.phase??0}/${s.phases_total??0}`,onClick:()=>t({id:s.id??"",title:s.name??"Build",build:s}),children:[M.jsx(r_,{value:s.phase??0,total:s.phases_total??0,label:`${s.phase??0}/${s.phases_total??0}`,size:42}),M.jsx("span",{className:"build-name",children:s.name})]})},s.id??o))})})}function J3({ready:r=[],pulsing:e,open:t,run:s}){const[o,l]=he.useState(!1),[u,d]=he.useState(""),[h,p]=he.useState(new Set),[g,y]=he.useState({}),x=async E=>{l(!1),d(await s(`approve ${E}`))},w=async(E,T)=>{p(S=>new Set(S).add(E));const v=await s(`${T} ${E}`);d(v),p(S=>{const P=new Set(S);return P.delete(E),P}),v.startsWith("Error")||y(S=>({...S,[E]:T==="approve_item"?"approved":"skipped"}))};return M.jsxs(Kn,{name:"ready",title:"Ready to approve",accent:"red",pulsing:e.has("ready"),children:[r.length===0?M.jsx(oi,{children:"Nothing waiting for approval."}):M.jsx("ul",{className:"list panel-scroll",children:r.map((E,T)=>{const v=`${E.company??""}: ${E.title??""}`,S=E.id?g[E.id]:void 0;return M.jsxs("li",{className:`ready-row${S?" sent":""}`,"aria-label":S?`${v} (${S}, sent)`:void 0,children:[M.jsxs("button",{className:"item","data-testid":`item-${E.id}`,onClick:()=>t({id:E.id??"",title:v}),children:[M.jsx("span",{className:`tag tag-${E.kind}`,children:E.kind}),M.jsx("span",{children:E.title}),M.jsx("span",{className:"muted",children:E.company})]}),E.id&&M.jsxs("span",{className:"ready-row-actions",children:[M.jsx("button",{className:"btn btn-sm","data-testid":`approve-item-${E.id}`,"aria-label":`Approve ${v}`,disabled:h.has(E.id),onClick:()=>w(E.id,"approve_item"),children:"Approve"}),M.jsx("button",{className:"btn btn-sm","data-testid":`skip-item-${E.id}`,"aria-label":`Skip ${v}`,disabled:h.has(E.id),onClick:()=>w(E.id,"skip_item"),children:"Skip"})]})]},E.id??T)})}),M.jsxs("div",{className:"actions",children:[M.jsx("button",{className:"btn btn-sm","data-testid":"approve-apps",onClick:()=>x("apps"),children:"Approve apps"}),M.jsx("button",{className:"btn btn-sm","data-testid":"approve-emails",onClick:()=>x("emails"),children:"Approve emails"}),o?M.jsxs("span",{className:"confirm",role:"group","aria-label":"Confirm approve all",children:[M.jsx("span",{children:"Approve everything?"}),M.jsx("button",{className:"btn btn-sm btn-red","data-testid":"approve-confirm",onClick:()=>x("all"),children:"Yes, approve all"}),M.jsx("button",{className:"btn btn-sm","data-testid":"approve-cancel",onClick:()=>l(!1),children:"Cancel"})]}):M.jsx("button",{className:"btn btn-sm btn-red","data-testid":"approve-all",onClick:()=>l(!0),children:"Approve all"})]}),u&&M.jsx("p",{className:"result","data-testid":"ready-result",children:u})]})}function Q3({need:r,open:e,run:t}){const[s,o]=he.useState(""),[l,u]=he.useState(""),[d,h]=he.useState(!1),p=r.qid??"",g=n_(r.question,r.ref),y=async w=>{const E=w.trim();if(!E)return;const T=await t(`answer ${p} ${E}`);u(T),T.startsWith("Error")||o("")},x=w=>{w.key==="Enter"&&(w.preventDefault(),y(s))};return M.jsxs("li",{className:"need","data-testid":`need-${p}`,children:[M.jsxs("div",{className:"need-head",children:[M.jsx("button",{type:"button",className:"need-headline","data-testid":`item-${p}`,title:g,onClick:()=>e({id:p,title:g,detail:r.question}),children:g}),M.jsx("button",{type:"button",className:"btn-link","data-testid":`details-${p}`,"aria-expanded":d,onClick:()=>h(w=>!w),children:d?"hide":"details"})]}),d&&M.jsxs("div",{className:"need-details","data-testid":`details-body-${p}`,children:[M.jsx("p",{className:"need-full",children:r.question}),M.jsxs("button",{type:"button",className:"btn-link","data-testid":`open-thread-${p}`,onClick:()=>e({id:p,title:g,detail:r.question}),children:["Open thread (",p,")"]})]}),M.jsxs("div",{className:"quick-answers",role:"group","aria-label":`Quick answers for ${p}`,children:[M.jsx("button",{type:"button",className:"btn btn-xs","data-testid":`quick-yes-${p}`,onClick:()=>void y("Yes"),children:"Yes"}),M.jsx("button",{type:"button",className:"btn btn-xs","data-testid":`quick-no-${p}`,onClick:()=>void y("No"),children:"No"}),M.jsx("button",{type:"button",className:"btn btn-xs","data-testid":`quick-manual-${p}`,onClick:()=>void y("I'll do it by hand"),children:"I'll do it by hand"})]}),M.jsxs("div",{className:"answer",children:[M.jsx("input",{"aria-label":`Answer ${p}`,"data-testid":`answer-${p}`,value:s,placeholder:"Or type an answer…",onChange:w=>o(w.target.value),onKeyDown:x}),M.jsx("button",{className:"btn btn-xs","data-testid":`send-${p}`,onClick:()=>void y(s),children:"Send"})]}),l&&M.jsx("p",{className:"result",children:l})]})}function eE({needs:r=[],pulsing:e,open:t,run:s}){return M.jsx(Kn,{name:"needs",title:"Needs you",accent:"red",pulsing:e.has("needs"),extra:r.length>0?M.jsxs("span",{className:"muted",children:[r.length," open"]}):void 0,children:r.length===0?M.jsx(oi,{children:"Nothing needs you right now."}):M.jsx("ul",{className:"list panel-scroll",children:r.map((o,l)=>M.jsx(Q3,{need:o,open:t,run:s},o.qid??l))})})}const tE=(r,e)=>(Date.parse((e.ts??"").replace(/\s+/,"T"))||0)-(Date.parse((r.ts??"").replace(/\s+/,"T"))||0);function nE({checks:r=[],activity:e=[],status:t,pulsing:s,open:o}){const[l,u]=he.useState("activity"),d=[...e].sort(tE);return M.jsx(Kn,{name:l==="activity"?"activity":"company",title:l==="activity"?"Activity log":"Company check",pulsing:s.has("activity")||s.has("company"),extra:M.jsxs("div",{className:"tab-bar",role:"tablist","aria-label":"Activity and company checks",children:[M.jsxs("button",{type:"button",role:"tab","aria-selected":l==="activity",className:`tab-btn${l==="activity"?" active":""}`,"data-testid":"tab-activity",onClick:()=>u("activity"),children:["Activity (",d.length,")"]}),M.jsxs("button",{type:"button",role:"tab","aria-selected":l==="company",className:`tab-btn${l==="company"?" active":""}`,"data-testid":"tab-company",onClick:()=>u("company"),children:["Company check (",r.length,")"]})]}),children:l==="activity"?d.length===0?M.jsx(oi,{children:"No activity yet."}):M.jsx("ol",{className:"list log panel-scroll",children:d.map((h,p)=>{const g=V3(h,t);return M.jsx("li",{children:M.jsxs("button",{className:"item activity-item","data-testid":`item-${h.id}`,onClick:()=>o({id:h.id??"",title:g.title||"Activity",detail:g.rawText}),children:[M.jsx("time",{dateTime:h.ts,children:g.relTime||rE(h.ts)}),M.jsxs("span",{className:"activity-body",children:[g.title&&M.jsx("strong",{className:"activity-title",children:g.title}),M.jsx("span",{className:"activity-summary",children:g.summary})]})]})},h.id?`${h.id}-${p}`:p)})}):r.length===0?M.jsx(oi,{children:"No company checks."}):M.jsx("ul",{className:"list panel-scroll",children:r.map((h,p)=>M.jsx("li",{children:M.jsxs("button",{className:"item","data-testid":`item-${h.id}`,onClick:()=>o({id:h.id??"",title:h.company??"Company",detail:h.note}),children:[M.jsx("span",{className:`verdict verdict-${h.verdict}`,children:h.verdict}),M.jsx("span",{children:h.company}),M.jsx("span",{className:"muted",children:h.note})]})},h.id??p))})})}function iE({items:r=[],pulsing:e,run:t,openUrl:s}){const[o,l]=he.useState({}),[u,d]=he.useState({}),h=(y,x)=>{const w=y.id??String(x);return!!(y.applied||o[w])},p=r.filter((y,x)=>!h(y,x)).length,g=async(y,x)=>{const w=y.id??String(x);if(!(!y.id||h(y,x)||u[w])){l(E=>({...E,[w]:!0})),d(E=>({...E,[w]:!0}));try{await t(`manual_applied ${y.id}`)}finally{d(E=>({...E,[w]:!1}))}}};return M.jsx(Kn,{name:"manual",title:"Manual apps",pulsing:e.has("manual"),extra:M.jsxs("span",{className:"muted",children:[p," left"]}),children:r.length===0?M.jsx(oi,{children:"No manual apps queued."}):M.jsx("ul",{className:"list manual-list panel-scroll",children:r.map((y,x)=>{const w=y.id??String(x),E=h(y,x);return M.jsxs("li",{className:`manual-row${E?" applied":""}`,"data-testid":`manual-row-${w}`,children:[M.jsx("button",{type:"button",className:`manual-tick${E?" checked":""}`,"data-testid":`tick-${w}`,"aria-pressed":E,"aria-label":`Mark ${y.company??"job"} applied`,disabled:E||!!u[w],onClick:()=>void g(y,x),children:E?"✓":""}),M.jsxs("a",{className:"manual-link","data-testid":`manual-link-${w}`,href:y.url||"#",target:"_blank",rel:"noopener noreferrer",onClick:T=>{T.preventDefault(),y.url&&s(y.url)},children:[M.jsxs("span",{className:"manual-meta",children:[y.num&&M.jsxs("span",{className:"manual-num",children:[y.num,"."]}),M.jsx("strong",{className:"manual-co",children:y.company}),y.site&&M.jsx("span",{className:"tag tag-site",children:y.site})]}),M.jsx("span",{className:"manual-role",children:y.role})]})]},w)})})})}function rE(r){const e=new Date((r??"").replace(/\s+/,"T"));return isNaN(e.getTime())?r??"":e.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}const sE=r=>(Number(r?.reach)||0)+(Number(r?.target)||0)+(Number(r?.safety)||0);function aE({counts:r,week:e}){const t=[{key:"needs",label:"needs you",value:r.needs},{key:"ready",label:"ready",value:r.ready},{key:"applied",label:"applied this week",value:sE(e)}];return M.jsx("div",{className:"big-nums","data-testid":"home-stats",children:t.map(s=>M.jsxs("div",{className:`big-num big-${s.key}${s.key==="needs"&&s.value>0?" hot":""}`,children:[M.jsx(dc,{value:s.value,testId:`big-${s.key}`}),M.jsx("span",{className:"big-label",children:s.label})]},s.key))})}function oE({needs:r=[],pulsing:e,open:t,run:s}){const[o,l]=he.useState(0),u=he.useRef(null);he.useEffect(()=>{const h=r.map(g=>g.qid??""),p=u.current?h.findIndex(g=>g&&!u.current.has(g)):-1;p>=0&&l(p),u.current=new Set(h)},[r]);const d=r.length?Math.min(o,r.length-1):0;return M.jsxs("div",{className:"top-need",children:[M.jsx(eE,{needs:r.slice(d,d+1),pulsing:e,open:t,run:s}),r.length>1&&M.jsxs("div",{className:"top-need-nav",children:[M.jsx("button",{type:"button",className:"btn btn-xs","data-testid":"need-prev",disabled:d===0,onClick:()=>l(d-1),children:"Previous"}),M.jsxs("span",{className:"muted","data-testid":"need-pos",children:[d+1," of ",r.length]}),M.jsx("button",{type:"button",className:"btn btn-xs","data-testid":"need-next",disabled:d>=r.length-1,onClick:()=>l(d+1),children:"Next"})]})]})}const lE=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];function cE({week:r,pulsing:e}){const t=(r?.per_day??[]).slice(0,7).map(o=>Number(o)||0),s=Math.max(1,...t);return M.jsx(Kn,{name:"week",testId:"panel-per-day",title:"Apps per day",pulsing:e.has("week"),children:t.length===0?M.jsx(oi,{children:"No per-day data in status.json yet."}):M.jsx("ol",{className:"per-day","data-testid":"per-day",children:t.map((o,l)=>M.jsxs("li",{className:"day",children:[M.jsx("span",{className:"day-bar",children:M.jsx("span",{className:"day-fill",style:{height:`${o/s*100}%`}})}),M.jsx("span",{className:"day-count",children:o}),M.jsx("span",{className:"day-name",children:lE[l]})]},l))})})}function uE({funnel:r=[],pulsing:e}){const t=$3(r);return M.jsx(Kn,{name:"funnel",title:"Stuck by stage",pulsing:e.has("funnel"),children:t.length===0?M.jsx(oi,{children:"No funnel data yet."}):M.jsx("ul",{className:"stuck","data-testid":"stuck",children:t.map(s=>M.jsxs("li",{className:"stuck-row",children:[M.jsx("span",{className:"stuck-count",children:s.stuck}),M.jsxs("span",{children:["at ",M.jsx("strong",{children:s.stage})," ",M.jsxs("span",{className:"muted",children:["(of ",s.count,", not yet ",s.next,")"]})]})]},s.stage))})})}const dE=r=>r instanceof HTMLElement&&(r.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(r.tagName));function fE({pages:r,goto:e}){const t=he.useRef(null),[s,o]=he.useState(0),l=r.length,u=he.useCallback(h=>{const p=Math.max(0,Math.min(l-1,h));o(p);const g=t.current;g?.scrollTo?.({left:p*g.clientWidth,behavior:"smooth"})},[l]);he.useEffect(()=>{e&&u(r.findIndex(h=>h.id===e.id))},[e?.n]),he.useEffect(()=>{const h=p=>{p.defaultPrevented||p.metaKey||p.ctrlKey||p.altKey||dE(p.target)||document.querySelector(".overlay, .drawer")||(p.key==="ArrowRight"&&(p.preventDefault(),u(s+1)),p.key==="ArrowLeft"&&(p.preventDefault(),u(s-1)))};return window.addEventListener("keydown",h),()=>window.removeEventListener("keydown",h)},[s,u]);const d=()=>{const h=t.current;h&&h.clientWidth&&o(Math.round(h.scrollLeft/h.clientWidth))};return M.jsxs(M.Fragment,{children:[M.jsx("div",{className:"pager",ref:t,onScroll:d,"data-testid":"pager",children:r.map((h,p)=>M.jsx("section",{className:`page page-${h.id}`,"data-testid":`page-${h.id}`,"aria-label":h.label,"aria-roledescription":"page","data-active":p===s,children:M.jsx("div",{className:"page-inner",children:h.body})},h.id))}),M.jsxs("nav",{className:"dots","aria-label":"Pages","data-testid":"dots",children:[r.map((h,p)=>M.jsx("button",{type:"button",className:`dot-btn${p===s?" on":""}${h.hot?" hot":""}`,"data-page-btn":h.id,"aria-label":h.label,"aria-current":p===s?"page":void 0,title:h.label,onClick:()=>u(p)},h.id)),M.jsx("span",{className:"dots-label","data-testid":"page-label",children:r[s]?.label})]})]})}function hE({sel:r,thread:e,onClose:t}){he.useEffect(()=>{const d=h=>{h.key==="Escape"&&t()};return window.addEventListener("keydown",d),()=>window.removeEventListener("keydown",d)},[t]);const s=r.build,o=s?.phases??[],l=o.length?o.reduce((d,h)=>d+(Number(h.cost)||0),0):s?.cost,u=e??"No thread for this item yet.";return M.jsxs("aside",{className:"drawer","data-testid":"drawer",role:"dialog","aria-label":r.title,children:[M.jsxs("header",{className:"drawer-head",children:[M.jsx("h2",{children:r.title}),M.jsx("button",{className:"btn icon",onClick:t,"aria-label":"Close","data-testid":"drawer-close",children:"×"})]}),r.detail&&M.jsx("p",{className:"detail","data-testid":"drawer-detail",children:r.detail}),s&&M.jsxs(M.Fragment,{children:[M.jsxs("table",{className:"phases","data-testid":"phases-table",children:[M.jsx("thead",{children:M.jsxs("tr",{children:[M.jsx("th",{children:"Phase"}),M.jsx("th",{children:"Engine"}),M.jsx("th",{children:"State"}),M.jsx("th",{children:"Cost"})]})}),M.jsx("tbody",{children:o.map((d,h)=>M.jsxs("tr",{className:`state-${d.state}`,children:[M.jsx("td",{children:d.title}),M.jsx("td",{children:d.engine}),M.jsx("td",{children:d.state}),M.jsx("td",{children:oa(d.cost)})]},h))})]}),M.jsxs("p",{className:"total","data-testid":"total-cost",children:["Total cost: ",oa(l)]})]}),M.jsx("h3",{children:"Thread"}),M.jsx("pre",{className:"thread-text","data-testid":"thread-text",children:u})]})}function pE({hint:r,result:e,onSubmit:t,onClose:s}){const[o,l]=he.useState(""),u=he.useRef(null);return he.useEffect(()=>{u.current?.focus()},[]),M.jsx("div",{className:"overlay",onMouseDown:d=>{d.target===d.currentTarget&&s()},children:M.jsxs("div",{className:"command-bar","data-testid":"command-bar",role:"dialog","aria-label":"Command bar",children:[M.jsx("input",{ref:u,"data-testid":"command-input","aria-label":"Command",value:o,placeholder:"approve apps · answer q1 yes · or ask anything",onChange:d=>l(d.target.value),onKeyDown:d=>{d.key==="Escape"?(d.preventDefault(),s()):d.key==="Enter"&&o.trim()&&(d.preventDefault(),t(o),l(""))}}),r&&M.jsx("p",{className:"hint","data-testid":"command-hint",children:r}),e&&M.jsx("p",{className:"result","data-testid":"command-result",children:e})]})})}function mE({initial:r,onSave:e,onClose:t}){const[s,o]=he.useState(r?.status_url??""),[l,u]=he.useState(r?.ntfy_base??"https://ntfy.sh"),[d,h]=he.useState(""),[p,g]=he.useState(""),[y,x]=he.useState(""),[w,E]=he.useState(r?.cami_api_url??""),[T,v]=he.useState(""),[S,P]=he.useState(""),[U,D]=he.useState(r?.voice??"nova"),[O,N]=he.useState(r?.muted??!1),[_,C]=he.useState(r?.wake_word??!1),[z,I]=he.useState(r?.reduce_motion??!1),[X,te]=he.useState(""),[G,se]=he.useState(null),[re,de]=he.useState(""),[Y,$]=he.useState(null);he.useEffect(()=>{dt.getHostedUiInfo().then(se).catch(()=>{})},[]);const K=async()=>{const H={status_url:s.trim(),ntfy_base:l.trim(),voice:U,muted:O,wake_word:_,reduce_motion:z,cami_api_url:w.trim()};d&&(H.ntfy_topic=d),p&&(H.password=p),y&&(H.openai_api_key=y),T&&(H.cami_api_password=T),S&&(H.github_token=S);try{await e(H),te("saved")}catch(De){te(`Error: ${String(De)}`)}finally{h(""),g(""),x(""),v(""),P("")}},Q=async()=>{de("Checking…");try{const H=await dt.checkUpdate();$(H.available?H:null),de(H.available?`Update v${H.version} available`:"Up to date")}catch(H){de(`Update check: ${String(H)}`)}},F=async()=>{de("Installing update…");try{await dt.installUpdate()}catch(H){de(`Install failed: ${String(H)}`)}};return M.jsx("div",{className:"overlay",children:M.jsxs("form",{className:"settings","data-testid":"settings","aria-label":"Settings",autoComplete:"off",onSubmit:H=>{H.preventDefault(),K()},children:[M.jsx("h2",{children:"Cami Settings"}),M.jsxs("label",{children:["Status URL",M.jsx("input",{"data-testid":"set-status-url",value:s,onChange:H=>o(H.target.value),placeholder:"https://…/data/council/status.json"})]}),M.jsxs("label",{children:["ntfy base",M.jsx("input",{"data-testid":"set-ntfy-base",value:l,onChange:H=>u(H.target.value)})]}),M.jsxs("label",{children:["ntfy topic",M.jsx("input",{type:"password","data-testid":"set-ntfy-topic",value:d,onChange:H=>h(H.target.value),placeholder:r?.has_ntfy_topic?"saved (type to replace)":"not set"})]}),M.jsxs("label",{children:["Password",M.jsx("input",{type:"password","data-testid":"set-password",value:p,onChange:H=>g(H.target.value),placeholder:r?.has_password?"saved (type to replace)":"not set"})]}),M.jsxs("label",{children:["OpenAI API key (voice transcription & TTS)",M.jsx("input",{type:"password","data-testid":"set-openai-key",value:y,onChange:H=>x(H.target.value),placeholder:r?.has_openai_key?"saved or env set (type to replace)":"optional — uses macOS Speech Recognition"})]}),M.jsxs("label",{children:["Cami address (box API)",M.jsx("input",{"data-testid":"set-cami-url",value:w,onChange:H=>E(H.target.value),placeholder:"https://cami-box.tail12e81d.ts.net"})]}),M.jsxs("label",{children:["Cami password",M.jsx("input",{type:"password","data-testid":"set-cami-password",value:T,onChange:H=>v(H.target.value),placeholder:r?.has_cami_password?"saved (type to replace)":"not set"})]}),M.jsxs("label",{children:["GitHub update token (read-only, jarvis-hud)",M.jsx("input",{type:"password","data-testid":"set-github-token",value:S,onChange:H=>P(H.target.value),placeholder:r?.has_github_token?"saved (type to replace)":"needed for updates"})]}),M.jsxs("label",{children:["Cami voice (OpenAI TTS)",M.jsxs("select",{"data-testid":"set-voice",value:U,onChange:H=>D(H.target.value),children:[M.jsx("option",{value:"nova",children:"Nova (warm, default)"}),M.jsx("option",{value:"shimmer",children:"Shimmer (soft, bright)"}),M.jsx("option",{value:"coral",children:"Coral (expressive, calm)"})]})]}),M.jsxs("div",{className:"toggle-group",children:[M.jsxs("label",{className:"toggle-row",children:[M.jsx("input",{type:"checkbox","data-testid":"set-wake-word",checked:_,onChange:H=>C(H.target.checked)}),M.jsx("span",{children:'Old wake word setting (unused: the mic button on the voice panel controls "Hey Cami")'})]}),M.jsxs("label",{className:"toggle-row",children:[M.jsx("input",{type:"checkbox","data-testid":"set-reduce-motion",checked:z,onChange:H=>I(H.target.checked)}),M.jsx("span",{children:"Reduce motion (minimal animation & glow)"})]}),M.jsxs("label",{className:"toggle-row",children:[M.jsx("input",{type:"checkbox","data-testid":"set-muted",checked:O,onChange:H=>N(H.target.checked)}),M.jsx("span",{children:"Mute Cami voice output"})]})]}),M.jsxs("div",{className:"update-row",children:[M.jsxs("span",{className:"muted",children:["UI: ",G?.available?`hosted (${G.version??"cached"})`:"bundled v0.5.0"]}),M.jsx("button",{type:"button",className:"btn btn-xs","data-testid":"check-update",onClick:()=>void Q(),children:"Check updates"}),Y?.available&&M.jsxs("button",{type:"button",className:"btn btn-xs btn-red","data-testid":"install-update",onClick:()=>void F(),children:["Install v",Y.version]})]}),re&&M.jsx("p",{className:"result","data-testid":"update-msg",children:re}),M.jsxs("div",{className:"actions",children:[M.jsx("button",{type:"submit",className:"btn","data-testid":"settings-save",children:"Save"}),t&&M.jsx("button",{type:"button",className:"btn",onClick:t,"data-testid":"settings-close",children:"Close"})]}),X&&M.jsx("p",{className:"result","data-testid":"settings-msg",children:X})]})})}const gE=4e3;async function _E(r,e=gE){const t=window.__CAMI_NATIVE__;if(t?.boxStatus)try{return(await t.boxStatus()).reachable===!0}catch{return!1}const s=(r||"").trim().replace(/\/+$/,"");if(!/^https?:\/\//i.test(s))return!1;const o=new AbortController,l=setTimeout(()=>o.abort(),e);try{return await fetch(`${s}/api/health`,{mode:"no-cors",cache:"no-store",signal:o.signal}),!0}catch{return!1}finally{clearTimeout(l)}}const to=({d:r})=>M.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:M.jsx("path",{d:r})}),vE="M11 5 6 9H2v6h4l5 4V5z",xE="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14",SE="m16 9 6 6m0-6-6 6",yE="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3zM19 10v2a7 7 0 0 1-14 0v-2M12 19v3",ME="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0",EE="M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15",wE="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1",V0=r=>r==="enabled"?"Push notifications ON":r==="needs-home-screen"?"Add to Home Screen in Safari to enable iOS push":"Enable push notifications";function TE({conn:r,generatedAt:e,camiState:t,muted:s,onToggleMute:o,onMic:l,onSettings:u,web:d,apiUrl:h}){const[,p]=he.useState(0),[g,y]=he.useState(null),[x,w]=he.useState(""),E=he.useCallback(()=>{_E(h).then(y)},[h]);he.useEffect(()=>{E();const U=window.setInterval(()=>{p(D=>D+1),E()},3e4);return window.addEventListener("online",E),window.addEventListener("focus",E),()=>{window.clearInterval(U),window.removeEventListener("online",E),window.removeEventListener("focus",E)}},[E]);const T=window.__CAMI_NATIVE__,v=async()=>{let U;try{U=await T.tailscaleConnect()}catch(D){U=String(D)}w(U),window.setTimeout(()=>w(""),6e3),E()},S=z0(e,Date.now(),X3),P=z0(e);return M.jsxs("div",{className:"strip","data-testid":"status-strip",children:[M.jsx("span",{className:"brand",children:"CAMI"}),M.jsxs("span",{className:`conn conn-${r}`,"data-testid":"conn",children:[M.jsx("i",{className:"dot"}),r]}),S?M.jsxs("span",{className:"stale-warn","data-testid":"stale-warning",title:P?"status.json has not changed for over 30 minutes: the publisher on the box may be down, so these numbers can be out of date.":"status.json has not changed for over 10 minutes: the box is probably asleep or off, so these numbers can be out of date.",children:["⚠ ",P?"data stale":"box offline"," — last update ",e?zf(e):"never"]}):M.jsxs("span",{className:"muted","data-testid":"updated",children:["updated ",zf(e)]}),M.jsx("span",{className:`box-conn${g===!1?" box-down":""}`,"data-testid":"box-conn",title:"Cami box over Tailscale",children:g?"Tailscale/box: connected":g===!1?"Tailscale/box: not reachable":"Tailscale/box: checking…"}),M.jsx("span",{className:`state-pill state-${t}`,children:t}),M.jsx("span",{className:"spacer"}),d?M.jsxs(M.Fragment,{children:[M.jsx("button",{className:"btn btn-xs",onClick:d.onAsk,"aria-label":"Ask Cami or type a command","data-testid":"open-command",children:"Ask"}),M.jsx("button",{className:`btn icon${d.pushState==="enabled"?" btn-push-on":""}`,onClick:d.onEnablePush,"aria-label":V0(d.pushState),title:V0(d.pushState),"data-testid":"push-toggle",children:M.jsx(to,{d:ME})}),M.jsx("button",{className:"btn icon",onClick:d.onRefresh,"aria-label":"Refresh",title:"Refresh status","data-testid":"refresh",children:M.jsx(to,{d:EE})})]}):M.jsx("span",{className:"muted kbd",children:"⌘K"}),M.jsx("button",{className:`btn icon${s?" btn-muted":""}`,onClick:o,"aria-label":s?"Unmute Cami":"Mute Cami",title:s?"Unmute voice":"Mute voice","data-testid":"mute-toggle",children:M.jsx(to,{d:vE+(s?SE:xE)})}),M.jsx("button",{className:"btn icon",onClick:l,"aria-label":"Voice",title:"Talk to Cami (Option+Space)","data-testid":"mic",children:M.jsx(to,{d:yE})}),M.jsx("button",{className:"btn icon",onClick:u,"aria-label":"Settings",title:"Settings","data-testid":"open-settings",children:M.jsx(to,{d:wE})}),g===!1&&M.jsxs("div",{className:"box-tip","data-testid":"box-tip",role:"status",children:[M.jsx("span",{children:x||"Open Tailscale and connect, then check the box is online."}),T?.tailscaleConnect&&M.jsx("button",{className:"btn btn-xs",onClick:()=>void v(),"data-testid":"tailscale-connect",children:"Connect Tailscale"})]})]})}function AE({text:r,hint:e="Ask Cami with ⌘K or Option+Space."}){return M.jsxs("div",{className:"reply","data-testid":"reply-panel","aria-live":"polite",children:[M.jsx("span",{className:"reply-label",children:"CAMI"}),M.jsx("p",{"data-testid":"reply-text",children:r||e})]})}const bE=3e3,ec=({label:r,children:e})=>M.jsxs("div",{className:"cami-field",children:[M.jsx("span",{className:"cami-label","data-label":r,children:r}),M.jsx("span",{className:"cami-value",children:e})]});function RE({t:r,onStop:e}){return M.jsxs("li",{className:"cami-card","data-testid":"cami-task-card",children:[M.jsxs("div",{className:"cami-card-head",children:[M.jsx("strong",{className:"cami-goal",children:r.goal}),M.jsx("button",{type:"button",className:"btn btn-xs btn-red","data-testid":"cami-stop",onClick:()=>e(r.id),children:"Stop"})]}),r.status&&r.status!=="running"&&M.jsx("span",{className:"tag cami-status",children:r.status}),M.jsx(ec,{label:"Step",children:r.step||"-"}),M.jsx(ec,{label:"Tool",children:r.tool||"-"}),M.jsx(ec,{label:"Cost",children:oa(r.cost)}),M.jsx(ec,{label:"Log",children:M.jsx("ul",{className:"cami-log",children:(r.log??[]).slice(-3).map((t,s)=>M.jsx("li",{children:t},s))})})]})}function CE({data:r,error:e,onStop:t}){const s=r?.running??[],o=r?.history??[];return M.jsx(Kn,{name:"tasks",title:"Cami tasks",pulsing:!1,testId:"cami-tasks-panel",children:M.jsxs("div",{className:"panel-scroll",children:[e&&M.jsx("p",{className:"result","data-testid":"cami-error",children:e}),s.length===0?M.jsx(oi,{children:"Cami isn't working on anything."}):M.jsx("ul",{className:"list",children:s.map(l=>M.jsx(RE,{t:l,onStop:t},l.id))}),o.length>0&&M.jsxs(M.Fragment,{children:[M.jsx("h3",{className:"cami-sub",children:"History"}),M.jsx("ul",{className:"list cami-history",children:o.map(l=>M.jsxs("li",{className:"cami-history-row",children:[M.jsx("span",{className:"cami-goal",children:l.goal}),M.jsx("span",{className:"muted",children:l.status}),M.jsx("span",{className:"muted",children:oa(l.cost)})]},l.id))})]})]})})}function NE({camiUrl:r,data:e,onTakeover:t,onHandback:s}){const o=e?.browser??null,[l,u]=he.useState(null);return he.useEffect(()=>{let d=!0;return r&&dt.camiLiveUrl&&dt.camiLiveUrl().then(h=>{d&&u(h)}),()=>{d=!1}},[r]),M.jsxs(Kn,{name:"live",title:"Browser Automator",pulsing:!1,testId:"cami-live-panel",children:[M.jsx("p",{className:"cami-owner","data-testid":"cami-owner",children:o?`Browser: ${o.goal}`:"Browser: idle"}),M.jsxs("div",{className:"cami-live-controls",children:[M.jsx("span",{className:"muted","data-testid":"cami-mode",children:o?o.mode==="human"?"Mode: you're driving":"Mode: Cami is driving":"Mode: -"}),M.jsx("button",{type:"button",className:"btn btn-xs","data-testid":"cami-takeover",disabled:!o||o.mode==="human",onClick:t,children:"Take over"}),M.jsx("button",{type:"button",className:"btn btn-xs","data-testid":"cami-handback",disabled:!o||o.mode!=="human",onClick:s,children:"Hand back"})]}),r?M.jsx("iframe",{className:"cami-live","data-testid":"cami-live-frame",title:"Browser Automator",src:l||`${r}/live`,sandbox:"allow-scripts allow-same-origin allow-forms"}):M.jsx(oi,{children:"Set the Cami address in Settings."})]})}function PE(){const[r,e]=he.useState(null),[t,s]=he.useState(""),o=he.useCallback(async()=>{try{e(await dt.camiTasks()),s("")}catch(u){s(String(u))}},[]);he.useEffect(()=>{o();const u=window.setInterval(()=>void o(),bE);return()=>window.clearInterval(u)},[o]);const l=he.useCallback(async u=>{try{const d=await u;s(d.error??"")}catch(d){s(String(d))}await o()},[o]);return{data:r,error:t,act:l}}const LE=[{id:"gpt-4o-mini-realtime-preview",label:"Mini (fast)",fallback:"gpt-realtime-mini"},{id:"gpt-4o-realtime-preview",label:"Full",fallback:"gpt-realtime"}],DE="gpt-4o-mini-realtime-preview",IE=[{id:"marin",label:"Marin"},{id:"coral",label:"Coral"},{id:"shimmer",label:"Shimmer"}],UE="marin",FE=2e4,Nr={models:LE,default_model:DE,voices:IE,default_voice:UE,silence_ms:FE};function kE(r){const e=r.silenceMs??Nr.silence_ms,t=r.setTimeout??((T,v)=>setTimeout(T,v)),s=r.clearTimeout??(T=>clearTimeout(T));let o="off",l=null,u=null,d=0;const h=T=>r.onError?.(String(T instanceof Error?T.message:T).replace(/^Error:\s*/i,"")),p=T=>{o=T,r.onMode(T)},g=()=>{u!==null&&(s(u),u=null)},y=()=>{g(),u=t(w,e)},x=()=>{p("standby"),r.wakeStart().catch(h)};function w(){o==="conversation"&&(g(),l?.close(),l=null,x())}async function E(){if(o!=="standby")return;const T=++d;p("connecting"),await r.wakeStop().catch(()=>{});try{const v=await r.startSession();if(T!==d){v.close();return}l=v,p("conversation"),y()}catch(v){if(T!==d)return;h(v),x()}}return{get mode(){return o},get session(){return l},start(){o==="off"&&x()},wake(){E()},talkNow(){E()},activity(){o==="conversation"&&y()},hangUp:w,setMicOff(T){if(!T){o==="off"&&x();return}o!=="off"&&(d++,g(),l?.close(),l=null,p("off"),r.wakeStop().catch(h))}}}const OE="https://api.openai.com/v1/realtime/calls",W0=4e3,Vd=r=>r.length>W0?r.slice(0,W0)+"...(cut)":r,X0=r=>r instanceof Error?r.message:typeof r=="string"?r:"unknown error";function BE(r){return async(e,t)=>{if(e==="status"){const s=await r.getStatus();if(!s)return"Status is not loaded yet.";const o=s.status,l=typeof t.panel=="string"?t.panel:"all",u={today:{plan:o.today?.plan,week:o.week,funnel:o.funnel},needs:o.needs,ready:o.ready,builds:o.builds,activity:o.activity?.slice(0,15)},d=l in u?{counts:s.counts,[l]:u[l]}:{generated_at:o.generated_at,counts:s.counts,...u,builds:o.builds?.map(({phases:h,...p})=>p)};return Vd(JSON.stringify(d))}if(e==="act"){const s=typeof t.text=="string"?t.text.trim():"";if(!s)return"Error: act needs a text command.";const o=await r.camiAct(s);return $d(o.action)&&await r.openTarget(o.action),Vd(JSON.stringify({say:o.say,needs_approval:o.needs_approval,task_id:o.task_id}))}if(e==="task_status"){const s=await r.camiTasks(),o=typeof t.id=="string"&&t.id?t.id:null,l=u=>o?u.filter(d=>d.id===o):u;return Vd(JSON.stringify({running:l(s.running).map(u=>({id:u.id,goal:u.goal,step:u.step,tool:u.tool,cost:u.cost,status:u.status,needs_approval:u.needs_approval})),history:l(s.history).slice(0,3).map(u=>({id:u.id,goal:u.goal,status:u.status,cost:u.cost}))}))}return`Error: unknown tool ${e}.`}}async function zE(r,e={}){const t=e.ipc??dt,s=e.fetch??fetch.bind(globalThis),o=r.tools??BE(t);let l="";const u=N=>(l?N.split(l).join("[key]"):N).slice(0,200);let d="connecting";const h=N=>{N!==d&&(d=N,r.onState?.(N))};r.onState?.(d);let p=null,g=null,y=null,x=null,w=!1,E=!1,T=!1,v=null;const S=N=>{y?.readyState==="open"&&y.send(JSON.stringify(N))},P=()=>{if(!w){w=!0,p?.getTracks().forEach(N=>N.stop());try{y?.close()}catch{}try{g?.close()}catch{}x&&(x.srcObject=null),h("closed")}},U=()=>{v!==null&&(r.onLatency?.(Math.max(0,Math.round(performance.now()-v))),v=null)},D=async(N,_,C)=>{let z,I;try{I=C?JSON.parse(C):{}}catch{I=void 0}if(!I||typeof I!="object"||Array.isArray(I))z=`Error: arguments for ${_} were not valid JSON.`;else try{z=await o(_,I)}catch(X){z=`Error: ${_} failed: ${u(X0(X))}`}w||(S({type:"conversation.item.create",item:{type:"function_call_output",call_id:N,output:z}}),S({type:"response.create"}))},O=N=>{let _;try{_=JSON.parse(N)}catch{return}switch(_.type){case"input_audio_buffer.speech_started":r.onActivity?.(),E&&S({type:"response.cancel"}),(E||T)&&S({type:"output_audio_buffer.clear"}),E=T=!1,v=null,h("listening");break;case"input_audio_buffer.speech_stopped":r.onActivity?.(),v=performance.now(),h("thinking");break;case"response.created":E=!0,T||h("thinking");break;case"output_audio_buffer.started":r.onActivity?.(),T=!0,U(),h("speaking");break;case"output_audio_buffer.stopped":case"output_audio_buffer.cleared":r.onActivity?.(),T=!1,E||h("listening");break;case"response.output_audio_transcript.delta":U();break;case"response.output_audio_transcript.done":typeof _.transcript=="string"&&_.transcript.trim()&&r.onTranscript?.("cami",_.transcript.trim());break;case"conversation.item.input_audio_transcription.completed":typeof _.transcript=="string"&&_.transcript.trim()&&r.onTranscript?.("user",_.transcript.trim());break;case"response.function_call_arguments.done":D(String(_.call_id??""),String(_.name??""),typeof _.arguments=="string"?_.arguments:"");break;case"response.done":E=!1,T||h("listening");break;case"error":{const C=_.error;if(C?.code==="response_cancel_not_active")break;r.onError?.(u(typeof C?.message=="string"?C.message:"Voice error."));break}}};try{const N=await t.realtimeSession(r.model,r.voice);l=N.client_secret,r.onModel?.(N.model);const _=e.getUserMedia??(X=>navigator.mediaDevices.getUserMedia(X));try{p=await _({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}})}catch{throw new Error("I can't use the microphone. Check mic permission.")}g=(e.createPeer??(()=>new RTCPeerConnection))(),x=(e.createAudio??(()=>document.createElement("audio")))(),x.autoplay=!0;const C=x;g.ontrack=X=>{C.srcObject=X.streams[0]??new MediaStream([X.track])};for(const X of p.getAudioTracks())g.addTrack(X,p);y=g.createDataChannel("oai-events"),y.onmessage=X=>O(typeof X.data=="string"?X.data:""),y.onclose=()=>{w||(r.onError?.("Voice connection closed."),P())};const z=await g.createOffer();await g.setLocalDescription(z);const I=await s(OE,{method:"POST",body:z.sdp,headers:{Authorization:`Bearer ${l}`,"Content-Type":"application/sdp"}});if(!I.ok)throw new Error(`OpenAI refused the voice call (HTTP ${I.status}).`);await g.setRemoteDescription({type:"answer",sdp:await I.text()}),h("listening")}catch(N){const _=u(`Voice didn't start: ${X0(N)}`);throw P(),r.onError?.(_),new Error(_)}return{close:P,notify(N){S({type:"conversation.item.create",item:{type:"message",role:"system",content:[{type:"input_text",text:`Task update: ${N}. Tell Krishaan briefly.`}]}}),S({type:"response.create"})},setMuted(N){p?.getAudioTracks().forEach(_=>{_.enabled=!N})}}}const HE=5e3,qs={micOff:"cami.micOff",model:"cami.model",voice:"cami.voice"},GE={off:"Mic off",standby:'Waiting for "Hey Cami"',connecting:"Connecting",listening:"Listening",thinking:"Thinking",speaking:"Speaking"},j0=(r,e,t)=>{const s=localStorage.getItem(r);return s&&e.includes(s)?s:t};function VE(){const[r,e]=he.useState("off"),[t,s]=he.useState("listening"),[o,l]=he.useState(()=>localStorage.getItem(qs.micOff)==="1"),[u,d]=he.useState(()=>j0(qs.model,Nr.models.map(z=>z.id),Nr.default_model)),[h,p]=he.useState(()=>j0(qs.voice,Nr.voices.map(z=>z.id),Nr.default_voice)),[g,y]=he.useState(""),[x,w]=he.useState(""),[E,T]=he.useState(null),[v,S]=he.useState(""),P=he.useRef({model:u,voice:h});P.current={model:u,voice:h};const U=he.useRef(null);if(!U.current){const z=kE({startSession:()=>(S(""),s("listening"),zE({...P.current,onState:I=>I==="closed"?z.hangUp():I!=="connecting"&&s(I),onTranscript:(I,X)=>w(`${I==="user"?"You":"Cami"}: ${X}`),onActivity:()=>z.activity(),onLatency:T,onModel:y,onError:S})),wakeStart:()=>window.__CAMI_NATIVE__?Promise.resolve():dt.wakeStart(),wakeStop:()=>dt.wakeStop(),onMode:e,onError:S});U.current=z}const D=U.current;he.useEffect(()=>{o||D.start();const z=[dt.on("wake",()=>D.wake()),dt.on("wake-error",X=>S(X.message))],I=()=>D.talkNow();return window.addEventListener("cami:talk",I),()=>{window.removeEventListener("cami:talk",I),D.setMicOff(!0),z.forEach(X=>void X.then(te=>te()))}},[D]),he.useEffect(()=>{if(r!=="conversation")return;let z=null;const I=async()=>{try{const te=await dt.camiTasks();if(z){const G=[...te.running,...te.history];for(const[se,re]of z){const de=G.find(Y=>Y.id===se);de?.status&&de.status!=="running"&&D.session?.notify(`${re} is ${de.status}`)}}z=new Map(te.running.filter(G=>(G.status??"running")==="running").map(G=>[G.id,G.goal]))}catch{}};I();const X=window.setInterval(()=>void I(),HE);return()=>window.clearInterval(X)},[r,D]);const O=()=>{const z=!o;l(z),localStorage.setItem(qs.micOff,z?"1":"0"),D.setMicOff(z)},N=(z,I,X)=>{X(I),localStorage.setItem(z,I)},_=r==="conversation"?t:r,C=u!==Nr.models[0].id;return M.jsxs("section",{className:"voice","data-testid":"voice-panel","aria-label":"Voice",children:[M.jsxs("div",{className:"voice-row",children:[M.jsxs("span",{className:`voice-indicator voice-${_}`,"data-testid":"voice-indicator","data-mode":_,role:"status","aria-live":"polite",children:[M.jsx("i",{className:"voice-dot","aria-hidden":"true"}),GE[_]]}),M.jsx("span",{className:"spacer"}),M.jsx("button",{type:"button",className:"btn btn-xs","data-testid":"talk",disabled:r!=="standby",onClick:()=>D.talkNow(),title:"Talk without the wake word",children:"Talk"}),M.jsx("button",{type:"button",className:`btn btn-xs${o?" btn-muted":""}`,"data-testid":"mic-toggle","aria-pressed":!o,"aria-label":o?"Turn mic on":"Turn mic off",onClick:O,children:o?"Mic off":"Mic on"})]}),M.jsxs("div",{className:"voice-row",children:[M.jsx("button",{type:"button",className:"btn btn-xs","data-testid":"model-toggle","aria-label":`Model: ${C?"Full":"Mini"}, switch`,onClick:()=>N(qs.model,Nr.models[C?0:1].id,d),children:C?"Full":"Mini"}),M.jsxs("label",{className:"voice-pick",children:[M.jsx("span",{className:"muted",children:"Voice"}),M.jsx("select",{"data-testid":"voice-picker",value:h,onChange:z=>N(qs.voice,z.target.value,p),children:Nr.voices.map(z=>M.jsx("option",{value:z.id,children:z.label},z.id))})]}),g&&M.jsx("small",{className:"muted","data-testid":"voice-model",children:g}),E!==null&&M.jsxs("small",{className:"muted","data-testid":"voice-latency",children:["first audio ",Math.round(E)," ms"]})]}),x&&M.jsx("p",{className:"voice-line","data-testid":"voice-line",children:x}),v&&M.jsx("p",{className:"result","data-testid":"voice-error",children:v})]})}const WE=4e3,Ac=r=>r.charAt(0).toUpperCase()+r.slice(1),s_=r=>r?r.slice(11,16):"";function XE(){const[r,e]=he.useState(null),[t,s]=he.useState(""),o=he.useCallback(async()=>{if(dt.camiBoard)try{e(await dt.camiBoard()),s("")}catch(l){s(l instanceof Error?l.message:String(l))}},[]);return he.useEffect(()=>{o();const l=window.setInterval(()=>{document.visibilityState!=="hidden"&&o()},WE);return()=>window.clearInterval(l)},[o]),{board:r,error:t,refresh:o}}const jE=r=>`${Ac(r.owner)}: ${r.title}${r.step?`, ${r.step}`:""} (${r.status})`;function $E({board:r,error:e,open:t}){const s=r?.tasks??[];return M.jsx(Kn,{name:"board",title:"Board",pulsing:!1,testId:"board-panel",children:M.jsxs("div",{className:"panel-scroll",children:[e&&M.jsx("p",{className:"result","data-testid":"board-error",children:e}),s.length===0?M.jsx(oi,{children:"No bot tasks yet."}):M.jsxs("table",{className:"board-table","data-testid":"board-table",children:[M.jsx("thead",{children:M.jsxs("tr",{children:[M.jsx("th",{children:"Who"}),M.jsx("th",{children:"Task"}),M.jsx("th",{children:"Status"}),M.jsx("th",{children:"Step"}),M.jsx("th",{children:"Cost"}),M.jsx("th",{children:"Updated"})]})}),M.jsx("tbody",{children:s.map(o=>M.jsxs("tr",{className:`board-row st-${o.status}`,"data-testid":"board-row",tabIndex:0,onClick:()=>t(o.id),onKeyDown:l=>{l.key==="Enter"&&t(o.id)},children:[M.jsx("td",{children:Ac(o.owner)}),M.jsx("td",{children:o.title}),M.jsx("td",{children:o.status}),M.jsx("td",{children:o.step||"-"}),M.jsx("td",{children:oa(o.cost_usd)}),M.jsx("td",{children:s_(o.updated)})]},o.id))})]})]})})}function qE({task:r,onClose:e}){return he.useEffect(()=>{const t=s=>{s.key==="Escape"&&e()};return window.addEventListener("keydown",t),()=>window.removeEventListener("keydown",t)},[e]),M.jsxs("aside",{className:"drawer","data-testid":"board-drawer",role:"dialog","aria-label":r.title,children:[M.jsxs("header",{className:"drawer-head",children:[M.jsx("h2",{children:r.title}),M.jsx("button",{className:"btn icon",onClick:e,"aria-label":"Close","data-testid":"drawer-close",children:"×"})]}),M.jsxs("p",{className:"detail",children:[Ac(r.owner)," · ",r.status,r.step?` · ${r.step}`:""," · ",oa(r.cost_usd)]}),M.jsx("h3",{children:"History"}),M.jsx("ol",{className:"board-events","data-testid":"board-events",children:r.events.map((t,s)=>M.jsxs("li",{children:[M.jsx("span",{className:"muted",children:s_(t.at)})," ",M.jsx("strong",{children:Ac(t.who)})," ",t.what]},s))})]})}function YE({board:r}){const e=r?.summary??[];return e.length?M.jsx("ul",{className:"now-feed","data-testid":"now-feed","aria-label":"Now",children:e.map(t=>M.jsx("li",{children:t},t))}):null}const KE=/^https?:\/\/[^\s<>"']+$/i,ZE=/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\)|https?:\/\/[^\s<>()"']+)/g,$0=(r,e,t)=>KE.test(r)?M.jsx("a",{href:r,target:"_blank",rel:"noopener noreferrer",children:e},t):M.jsx("span",{children:e},t);function no(r){return r.split(ZE).filter(Boolean).map((e,t)=>{if(e.startsWith("**")&&e.endsWith("**")&&e.length>4)return M.jsx("strong",{children:e.slice(2,-2)},t);if(e.startsWith("`")&&e.endsWith("`")&&e.length>2)return M.jsx("code",{children:e.slice(1,-1)},t);const s=/^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(e);if(s)return $0(s[2],s[1],t);if(/^https?:\/\//i.test(e)){const o=e.replace(/[.,;:!?]+$/,"");return[$0(o,o,t),e.slice(o.length)]}return e}).flat()}const q0=r=>r.trim().replace(/^\||\|$/g,"").split("|").map(e=>e.trim()),Y0=r=>/^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(r);function JE({text:r}){const e=r.replace(/\r\n?/g,`
`).split(`
`),t=[];let s=0;for(;s<e.length;){const o=e[s],l=t.length;if(/^\s*```/.test(o)){const u=[];for(s++;s<e.length&&!/^\s*```/.test(e[s]);s++)u.push(e[s]);s++,t.push(M.jsx("pre",{className:"md-code",children:M.jsx("code",{children:u.join(`
`)})},l))}else if(/^#{1,6}\s/.test(o)){const d=`h${Math.min(4,o.match(/^#+/)[0].length+1)}`;t.push(M.jsx(d,{className:"md-h",children:no(o.replace(/^#+\s*/,""))},l)),s++}else if(/^\s*([-*•])\s+/.test(o)||/^\s*\d+[.)]\s+/.test(o)){const u=/^\s*\d+[.)]\s+/.test(o),d=u?/^\s*\d+[.)]\s+/:/^\s*[-*•]\s+/,h=[];for(;s<e.length&&d.test(e[s]);s++)h.push(M.jsx("li",{children:no(e[s].replace(d,""))},s));t.push(u?M.jsx("ol",{children:h},l):M.jsx("ul",{children:h},l))}else if(o.includes("|")&&s+1<e.length&&Y0(e[s+1])){const u=q0(o),d=[];for(s+=2;s<e.length&&e[s].includes("|")&&e[s].trim();s++)d.push(q0(e[s]));t.push(M.jsx("div",{className:"md-table-wrap",children:M.jsxs("table",{className:"md-table",children:[M.jsx("thead",{children:M.jsx("tr",{children:u.map((h,p)=>M.jsx("th",{children:no(h)},p))})}),M.jsx("tbody",{children:d.map((h,p)=>M.jsx("tr",{children:h.map((g,y)=>M.jsx("td",{children:no(g)},y))},p))})]})},l))}else if(!o.trim())s++;else{const u=[];for(;s<e.length&&e[s].trim()&&!/^(#{1,6}\s|\s*```|\s*[-*•]\s+|\s*\d+[.)]\s+)/.test(e[s])&&!(e[s].includes("|")&&s+1<e.length&&Y0(e[s+1]));s++)u.push(e[s]);t.push(M.jsx("p",{children:no(u.join(" "))},l))}}return M.jsx("div",{className:"md",children:t})}const a_="cami_ask_thread_v1",K0="cami_ask_speak_v1",Z0=200,QE=60,ew=()=>{try{const r=JSON.parse(localStorage.getItem(a_)||"[]");return Array.isArray(r)?r:[]}catch{return[]}};function tw(){const[r,e]=he.useState(ew);he.useEffect(()=>{try{localStorage.setItem(a_,JSON.stringify(r.slice(-Z0)))}catch{}},[r]);const t=he.useCallback(l=>e(u=>[...u,{...l,id:`${Date.now()}-${u.length}`,ts:Date.now()}].slice(-Z0)),[]),s=he.useCallback((l,u)=>e(d=>d.map(h=>h.id===l?{...h,done:u}:h)),[]),o=he.useCallback(()=>e([]),[]);return{msgs:r,add:t,mark:s,clear:o}}function nw(){const[r,e]=he.useState(()=>{try{return localStorage.getItem(K0)==="1"}catch{return!1}}),t=he.useCallback(()=>e(s=>{try{localStorage.setItem(K0,s?"0":"1")}catch{}return!s}),[]);return{on:r,toggle:t}}const iw=r=>typeof r.action?.board=="string"?r.action.board:null,rw=r=>{const e=r.action?.browser;return typeof e?.url=="string"&&/^https?:\/\//i.test(e.url)?e.url:null},sw=r=>r.status==="waiting-you"?[...r.events].reverse().find(e=>/^ASK:/i.test(e.what))?.what.replace(/^ASK:\s*/i,"")??null:null;function aw({t:r,onView:e,onAnswer:t}){const s=sw(r),[o,l]=he.useState("");return M.jsxs("div",{className:`ask-status st-${r.status}`,"data-testid":"ask-status",children:[M.jsx("button",{type:"button",className:"linkish",onClick:e,children:jE(r)}),s&&M.jsxs("form",{className:"ask-answer",onSubmit:u=>{u.preventDefault(),o.trim()&&(t(o.trim()),l(""))},children:[M.jsxs("p",{children:[M.jsx("strong",{children:r.owner==="edith"?"Edith asks:":"Question:"})," ",s]}),M.jsx("input",{"aria-label":"Your answer","data-testid":"ask-answer-input",value:o,onChange:u=>l(u.target.value)}),M.jsx("button",{type:"submit",className:"btn btn-xs",disabled:!o.trim(),children:"Reply"})]})]})}function ow(r){const{msgs:e,board:t,draft:s,setDraft:o}=r,l=he.useRef(null);he.useEffect(()=>{l.current?.scrollIntoView?.({block:"end"})},[e.length]);const u=()=>{s.trim()&&(r.onSend(s.trim()),o(""))};return M.jsxs(Kn,{name:"ask",title:"Ask Cami",pulsing:!1,testId:"ask-page",extra:M.jsxs("span",{className:"ask-tools",children:[M.jsxs("label",{className:"ask-speak",children:[M.jsx("input",{type:"checkbox",checked:r.speakOn,onChange:r.onToggleSpeak,"data-testid":"ask-speak"})," Speak replies"]}),e.length>0&&M.jsx("button",{type:"button",className:"btn btn-xs",onClick:r.onClear,children:"Clear"})]}),children:[M.jsxs("div",{className:"ask-thread","data-testid":"ask-thread","aria-live":"polite",children:[e.length===0&&M.jsx("p",{className:"empty",children:"Ask Cami anything. She can load apps in the Browser Automator, ask Jarvis, or hand work to Edith."}),e.map(d=>{const h=iw(d),p=h?t?.tasks.find(x=>x.id===h):void 0,g=rw(d),y=!!d.action&&("browser"in d.action||p?.owner==="scripts");return M.jsx("div",{className:`ask-msg ask-${d.who}`,"data-testid":`ask-msg-${d.who}`,children:d.who==="me"?M.jsx("p",{className:"ask-text",children:d.text}):M.jsxs(M.Fragment,{children:[M.jsx("p",{className:"ask-say",children:d.text}),d.show&&d.show.trim()!==d.text.trim()&&M.jsx(JE,{text:d.show}),p&&M.jsx(aw,{t:p,onView:()=>r.onViewTask(p.id),onAnswer:x=>r.onAnswer(p.id,x)}),M.jsxs("div",{className:"ask-actions",children:[d.needs_approval&&d.task_id&&!d.done&&M.jsxs(M.Fragment,{children:[M.jsx("button",{type:"button",className:"btn btn-xs btn-red","data-testid":"ask-approve",onClick:()=>r.onApprove(d),children:"Approve"}),M.jsx("button",{type:"button",className:"btn btn-xs","data-testid":"ask-skip",onClick:()=>r.onSkip(d),children:"Skip"})]}),d.done&&M.jsx("span",{className:"muted",children:d.done}),y&&M.jsx("button",{type:"button",className:"btn btn-xs","data-testid":"ask-open-live",onClick:r.onOpenLive,children:"Open Browser Automator"}),h&&M.jsx("button",{type:"button",className:"btn btn-xs","data-testid":"ask-view-task",onClick:()=>r.onViewTask(h),children:"View task"}),g&&M.jsx("a",{className:"btn btn-xs",href:g,target:"_blank",rel:"noopener noreferrer",children:"Application page"})]})]})},d.id)}),r.busy&&M.jsx("p",{className:"muted","data-testid":"ask-busy",children:"Cami is thinking…"}),M.jsx("div",{ref:l})]}),M.jsxs("div",{className:"ask-box",children:[M.jsx("textarea",{"data-testid":"ask-input","aria-label":"Message Cami",rows:3,value:s,placeholder:"Ask Cami… (Enter sends, Shift+Enter for a new line)",onChange:d=>o(d.target.value),onKeyDown:d=>{d.key==="Enter"&&!d.shiftKey&&!d.nativeEvent.isComposing&&(d.preventDefault(),u())}}),M.jsxs("div",{className:"ask-box-btns",children:[M.jsx("button",{type:"button",className:`btn${r.listening?" btn-red":""}`,"data-testid":"ask-mic",onClick:r.onMic,"aria-label":r.listening?"Stop listening":"Speak to Cami",children:r.listening?"Stop":"Mic"}),M.jsx("button",{type:"button",className:"btn","data-testid":"ask-send",disabled:!s.trim(),onClick:u,children:"Send"})]})]})]})}function lw({onSend:r,onOpen:e}){const[t,s]=he.useState("");return M.jsxs("form",{className:"quick-ask","data-testid":"quick-ask",onSubmit:o=>{o.preventDefault();const l=t.trim();if(!l)return e("");l.length>QE?e(l):r(l),s("")},children:[M.jsx("input",{"aria-label":"Quick ask","data-testid":"quick-ask-input",value:t,placeholder:"Quick ask Cami…",onChange:o=>s(o.target.value)}),M.jsx("button",{type:"submit",className:"btn btn-xs",children:"Ask"})]})}const cw={needs:0,ready:0,builds_running:0},uw=2e4,dw="Cami didn't answer: box offline?",fw=r=>!r||!r.status_url||!r.has_password||!r.has_ntfy_topic,es=dt===dt,J0=typeof window<"u"&&!!window.__CAMI_NATIVE__;function hw({onUnlocked:r}){const[e,t]=he.useState(""),[s,o]=he.useState(!0),[l,u]=he.useState(!1),[d,h]=he.useState(jd()),p=async g=>{if(g.preventDefault(),!!e.trim()){u(!0),h("");try{sg(e,s);const y=await Js(e);r(y)}catch{Zv(),h(jd()||"Wrong password — couldn't decrypt Cami HUD.")}finally{u(!1)}}};return M.jsx("div",{className:"unlock-wrap",children:M.jsxs("form",{className:"unlock-card",onSubmit:g=>void p(g),children:[M.jsx("div",{className:"unlock-brand",children:"CAMI HUD"}),M.jsx("p",{className:"unlock-sub",children:"Karen & approvals console. Enter your dashboard password to decrypt."}),M.jsx("input",{className:"unlock-input",type:"password",autoComplete:"current-password",placeholder:"Dashboard password",value:e,onChange:g=>t(g.target.value),autoFocus:!0}),M.jsxs("label",{className:"unlock-remember",children:[M.jsx("input",{type:"checkbox",checked:s,onChange:g=>o(g.target.checked)}),M.jsx("span",{children:"Remember on this device"})]}),d&&M.jsx("p",{className:"unlock-err",children:d}),M.jsx("button",{className:"btn unlock-btn",type:"submit",disabled:l||!e.trim(),children:l?"Decrypting…":"Unlock Cami"})]})})}function pw(){const[r,e]=he.useState(null),[t,s]=he.useState("connecting"),[o,l]=he.useState(null),[u,d]=he.useState(!1),[h,p]=he.useState(null),[g,y]=he.useState(null),[x,w]=he.useState(""),[E,T]=he.useState("idle"),{pulsing:v,pulse:S}=cx(),P=PE(),U=XE(),[D,O]=he.useState(null),N=U.board?.tasks.find(Te=>Te.id===D)??null,_=tw(),C=nw(),z=he.useRef(!1);z.current=C.on;const[I,X]=he.useState(""),[te,G]=he.useState(!1),[se,re]=he.useState(!1),[de,Y]=he.useState(),$=he.useCallback(Te=>Y(xe=>({id:Te,n:(xe?.n??0)+1})),[]),[K,Q]=he.useState(null),[F,H]=he.useState(!1),[De,j]=he.useState(""),[ue,_e]=he.useState(()=>es&&!na()),[be,ve]=he.useState("prompt"),Ve=he.useRef(0),ct=he.useRef(null);ct.current=o;const He=he.useRef(null),rt=he.useRef(null);rt.current||(rt.current=new dx(dt,Ve,Te=>{T(xe=>Te?"speaking":xe==="speaking"?"idle":xe)}));const ht=he.useCallback(async Te=>{try{const xe=await dt.runCommand(Te),je=xe.kind==="ask"||xe.kind==="cami";je&&(T("thinking"),He.current!==null&&window.clearTimeout(He.current),He.current=window.setTimeout(()=>{He.current=null,T(A=>A!=="thinking"?A:(w(dw),"idle"))},uw));const L=je?xe.body_preview.replace(/^(ask|cami)\s+/,""):xe.body_preview;return je?`Asked Cami: ${L}`:`Sent: ${L}`}catch(xe){return T("idle"),`Error: ${String(xe)}`}},[]),st=he.useCallback(async Te=>{_.add({who:"me",text:Te}),G(!0);try{const xe=await dt.camiAct(Te);_.add({who:"cami",text:xe.say,show:xe.show,action:xe.action,task_id:xe.task_id,needs_approval:xe.needs_approval}),w(xe.show||xe.say),z.current&&xe.say&&dt.speak(xe.say),$d(xe.action)&&dt.openTarget(xe.action).catch(()=>{})}catch{await ht(Te.toLowerCase().startsWith("cami ")?Te:`cami ${Te}`)}finally{G(!1)}},[ht,_.add]),yt=he.useCallback(()=>{rt.current?.stop();const Te=Lm({onFinal:xe=>void st(xe),onError:xe=>_.add({who:"cami",text:xe}),onEnd:()=>re(!1)});re(Te)},[st,_.add]),Mt=he.useCallback(async Te=>{y(je=>({hint:je?.hint,result:"…"}));const xe=await ht(Te);y(je=>je?{...je,result:xe}:{result:xe})},[ht]),Vt=he.useCallback(()=>{rt.current?.stop(),Lm({onFinal:xe=>{y({result:`heard: ${xe}`}),Mt(xe)},onError:xe=>{T("idle"),y({hint:xe})},onEnd:()=>{T(xe=>xe==="listening"?"idle":xe)}})?(T("listening"),y({hint:"Listening… (press mic again to stop)"})):(T("idle"),y({hint:ug}))},[Mt]),Et=he.useCallback(async()=>{const Te=!(ct.current?.muted??!1);Te&&rt.current?.stop(),l(xe=>xe&&{...xe,muted:Te});try{await dt.saveSettings({muted:Te}),l(await dt.getSettings())}catch{}},[]);he.useEffect(()=>{let Te=!0;const xe=rt.current,je=[dt.on("status",A=>{e(A),_e(!1),S(A.changed??[])}),dt.on("reply",A=>{He.current!==null&&(window.clearTimeout(He.current),He.current=null);const J=fx(A.text);w(J?J.show||J.say:A.text),G(!1),_.add(J?{who:"cami",text:J.say,show:J.show,action:J.action,task_id:J.task_id,needs_approval:J.needs_approval}:{who:"cami",text:A.text}),T("idle"),J&&$d(J.action)&&dt.openTarget(J.action).catch(ge=>w(`Couldn't open that: ${String(ge)}`));const ye=ct.current;xe.playReply(J?J.say:A.text,{muted:ye?.muted??!1,voice:ye?.voice??"nova"})}),dt.on("conn",A=>s(A.state)),dt.on("voice-start",()=>Vt())],L=()=>{if(J0){$("home");return}$("ask"),yt()};return window.addEventListener("cami:talk",L),Promise.all([dt.getStatus().catch(()=>null),dt.getSettings().catch(()=>null)]).then(([A,J])=>{Te&&(A&&e(A),l(J),es?!A&&(!na()||jd())&&_e(!0):!A&&fw(J)&&d(!0))}),()=>{Te=!1,window.removeEventListener("cami:talk",L),xe.stop(),He.current!==null&&window.clearTimeout(He.current),je.forEach(A=>void A.then(J=>J()))}},[S,Vt,yt,$,_.add]);const Ct=he.useRef(null);he.useEffect(()=>{const Te=U.board?.tasks??[],xe=Ct.current;if(Ct.current=Object.fromEntries(Te.map(L=>[L.id,L.status])),!xe||!z.current)return;const je=L=>L.owner.charAt(0).toUpperCase()+L.owner.slice(1);for(const L of Te){if(xe[L.id]===L.status||!["done","failed","waiting-you"].includes(L.status))continue;const A=L.status==="done"?"finished":L.status==="failed"?"hit a problem with":"needs you on";dt.speak(`${je(L)} ${A} ${L.title.slice(0,60)}.`)}},[U.board]),he.useEffect(()=>{const Te=xe=>{(xe.metaKey||xe.ctrlKey)&&xe.key.toLowerCase()==="k"&&(xe.preventDefault(),y(je=>je??{}))};return window.addEventListener("keydown",Te),()=>window.removeEventListener("keydown",Te)},[]),he.useEffect(()=>{dt.checkUpdate().then(Te=>{Te.available&&Q(Te)}).catch(Te=>console.warn("update check:",Te))},[]);const Nt=async()=>{H(!0),j("Downloading and installing… Cami will restart.");try{await dt.installUpdate(),j("No update was installed.")}catch(Te){j(`Install failed: ${String(Te)}`)}H(!1)};he.useEffect(()=>{es&&Pm().then(ve)},[]);const Ht=async()=>{const Te=await ox();ve(Te.state),w(Te.message)},en=async Te=>{await dt.saveSettings(Te),l(await dt.getSettings())},bt=r?.status??{},q=r?.counts??cw,un=he.useCallback(()=>p(null),[]);if(ue)return M.jsx(hw,{onUnlocked:Te=>{e(Te),_e(!1),dt.getSettings().then(l),Pm().then(ve)}});const Ot=["needs","ready","builds"].some(Te=>v.has(Te)),Ut=o?.reduce_motion??!1,Pe=o?.muted??!1;return M.jsxs("div",{className:`hud${es?" hud-web":""}${Ut?" reduce-motion":""}`,children:[M.jsx(TE,{conn:t,generatedAt:bt.generated_at,camiState:E,muted:Pe,onToggleMute:()=>void Et(),onMic:Vt,onSettings:()=>d(!0),apiUrl:o?.cami_api_url,web:es?{pushState:be,onEnablePush:()=>void Ht(),onRefresh:()=>void Js().catch(()=>{}),onAsk:()=>$("ask")}:void 0}),K&&M.jsxs("div",{className:"update-banner",role:"status","data-testid":"update-banner",children:[M.jsx("span",{children:K.version?`v${K.version} is ready`:"A new version is ready"}),M.jsx("button",{type:"button",className:"btn btn-xs btn-red","data-testid":"update-banner-install",disabled:F,onClick:()=>void Nt(),children:"Update available — Install & Restart"}),De&&M.jsx("span",{className:"result","data-testid":"update-banner-msg",children:De})]}),M.jsx(fE,{goto:de,pages:[{id:"home",label:"Home",hot:Ot,body:M.jsxs(M.Fragment,{children:[M.jsx(z3,{counts:q,pulsing:Ot,state:E,audioLevelRef:Ve,reduceMotion:Ut}),M.jsx(aE,{counts:q,week:bt.week}),M.jsx(lw,{onSend:Te=>void st(Te),onOpen:Te=>{Te&&X(Te),$("ask")}}),M.jsx(YE,{board:U.board}),M.jsx(oE,{needs:bt.needs,pulsing:v,open:p,run:ht}),(!es||J0)&&M.jsx(VE,{})]})},{id:"ask",label:"Ask Cami",body:M.jsx(ow,{msgs:_.msgs,board:U.board,busy:te,listening:se,speakOn:C.on,draft:I,setDraft:X,onSend:Te=>void st(Te),onMic:yt,onToggleSpeak:C.toggle,onClear:_.clear,onApprove:Te=>{Te.task_id&&dt.camiApprove&&dt.camiApprove(Te.task_id).then(xe=>_.mark(Te.id,xe.ok===!1?`Approve failed: ${xe.error}`:"Approved"))},onSkip:Te=>{Te.task_id&&dt.camiStop(Te.task_id).then(()=>_.mark(Te.id,"Skipped"))},onOpenLive:()=>$("live"),onViewTask:Te=>{$("board"),O(Te)},onAnswer:(Te,xe)=>{_.add({who:"me",text:xe}),dt.camiAnswer&&dt.camiAnswer(Te,xe).then(je=>{je.ok===!1&&_.add({who:"cami",text:`I couldn't pass that on: ${je.error}`}),U.refresh()})}})},{id:"approve",label:"Approve",hot:v.has("ready"),body:M.jsx(J3,{ready:bt.ready,pulsing:v,open:p,run:ht})},{id:"apps",label:"Applications",hot:["week","funnel","manual"].some(Te=>v.has(Te)),body:M.jsxs(M.Fragment,{children:[M.jsx(K3,{week:bt.week,metrics:bt.app_metrics,pulsing:v}),!bt.app_metrics&&M.jsx(cE,{week:bt.week,pulsing:v}),M.jsx(uE,{funnel:bt.funnel,pulsing:v}),M.jsx(iE,{items:bt.manual_apps,pulsing:v,run:ht,openUrl:dt.openUrl})]})},{id:"builds",label:"Builds",hot:v.has("builds"),body:M.jsx(Z3,{builds:bt.builds,pulsing:v,open:p})},{id:"activity",label:"Activity",hot:["today","activity","company"].some(Te=>v.has(Te)),body:M.jsxs(M.Fragment,{children:[M.jsx(q3,{plan:bt.today?.plan,pulsing:v,open:p}),M.jsx(CE,{data:P.data,error:P.error,onStop:Te=>void P.act(dt.camiStop(Te))}),M.jsx(nE,{checks:bt.company_check,activity:bt.activity,status:bt,pulsing:v,open:p})]})},{id:"board",label:"Board",body:M.jsx($E,{board:U.board,error:U.error,open:O})},{id:"live",label:"Browser Automator",body:M.jsx(NE,{camiUrl:o?.cami_api_url,data:P.data,onTakeover:()=>void P.act(dt.camiTakeover()),onHandback:()=>void P.act(dt.camiHandback())})}]}),M.jsx(AE,{text:x,hint:es?"Tap Ask or the mic to talk to Cami.":void 0}),N&&M.jsx(qE,{task:N,onClose:()=>O(null)}),h&&M.jsx(hE,{sel:h,thread:bt.threads?.[h.id],onClose:un}),g&&M.jsx(pE,{hint:g.hint,result:g.result,onSubmit:Te=>void Mt(Te),onClose:()=>y(null)}),u&&M.jsx(mE,{initial:o,onSave:en,onClose:()=>d(!1)})]})}class mw extends he.Component{state={error:""};static getDerivedStateFromError(e){return{error:String(e)}}render(){return this.state.error?M.jsx("div",{className:"unlock-wrap",children:M.jsxs("div",{className:"unlock-card",children:[M.jsx("div",{className:"unlock-brand",children:"CAMI HUD"}),M.jsxs("p",{className:"unlock-err",children:["Something went wrong: ",this.state.error]}),M.jsx("button",{className:"btn unlock-btn",onClick:()=>window.location.reload(),children:"Reload"})]})}):this.props.children}}"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});const Q0=document.getElementById("root");Q0&&$v.createRoot(Q0).render(M.jsx(he.StrictMode,{children:M.jsx(mw,{children:M.jsx(pw,{})})}));
