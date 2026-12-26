(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&s(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function s(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();var id={exports:{}},ja={},rd={exports:{}},xt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var mm;function Rv(){if(mm)return xt;mm=1;var r=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),y=Symbol.iterator;function x(U){return U===null||typeof U!="object"?null:(U=y&&U[y]||U["@@iterator"],typeof U=="function"?U:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,w={};function g(U,G,Ie){this.props=U,this.context=G,this.refs=w,this.updater=Ie||E}g.prototype.isReactComponent={},g.prototype.setState=function(U,G){if(typeof U!="object"&&typeof U!="function"&&U!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,U,G,"setState")},g.prototype.forceUpdate=function(U){this.updater.enqueueForceUpdate(this,U,"forceUpdate")};function S(){}S.prototype=g.prototype;function P(U,G,Ie){this.props=U,this.context=G,this.refs=w,this.updater=Ie||E}var O=P.prototype=new S;O.constructor=P,M(O,g.prototype),O.isPureReactComponent=!0;var D=Array.isArray,k=Object.prototype.hasOwnProperty,N={current:null},v={key:!0,ref:!0,__self:!0,__source:!0};function C(U,G,Ie){var H,de={},ge=null,Ae=null;if(G!=null)for(H in G.ref!==void 0&&(Ae=G.ref),G.key!==void 0&&(ge=""+G.key),G)k.call(G,H)&&!v.hasOwnProperty(H)&&(de[H]=G[H]);var _e=arguments.length-2;if(_e===1)de.children=Ie;else if(1<_e){for(var Ge=Array(_e),Ce=0;Ce<_e;Ce++)Ge[Ce]=arguments[Ce+2];de.children=Ge}if(U&&U.defaultProps)for(H in _e=U.defaultProps,_e)de[H]===void 0&&(de[H]=_e[H]);return{$$typeof:r,type:U,key:ge,ref:Ae,props:de,_owner:N.current}}function z(U,G){return{$$typeof:r,type:U.type,key:G,ref:U.ref,props:U.props,_owner:U._owner}}function I(U){return typeof U=="object"&&U!==null&&U.$$typeof===r}function j(U){var G={"=":"=0",":":"=2"};return"$"+U.replace(/[=:]/g,function(Ie){return G[Ie]})}var te=/\/+/g;function V(U,G){return typeof U=="object"&&U!==null&&U.key!=null?j(""+U.key):G.toString(36)}function se(U,G,Ie,H,de){var ge=typeof U;(ge==="undefined"||ge==="boolean")&&(U=null);var Ae=!1;if(U===null)Ae=!0;else switch(ge){case"string":case"number":Ae=!0;break;case"object":switch(U.$$typeof){case r:case e:Ae=!0}}if(Ae)return Ae=U,de=de(Ae),U=H===""?"."+V(Ae,0):H,D(de)?(Ie="",U!=null&&(Ie=U.replace(te,"$&/")+"/"),se(de,G,Ie,"",function(Ce){return Ce})):de!=null&&(I(de)&&(de=z(de,Ie+(!de.key||Ae&&Ae.key===de.key?"":(""+de.key).replace(te,"$&/")+"/")+U)),G.push(de)),1;if(Ae=0,H=H===""?".":H+":",D(U))for(var _e=0;_e<U.length;_e++){ge=U[_e];var Ge=H+V(ge,_e);Ae+=se(ge,G,Ie,Ge,de)}else if(Ge=x(U),typeof Ge=="function")for(U=Ge.call(U),_e=0;!(ge=U.next()).done;)ge=ge.value,Ge=H+V(ge,_e++),Ae+=se(ge,G,Ie,Ge,de);else if(ge==="object")throw G=String(U),Error("Objects are not valid as a React child (found: "+(G==="[object Object]"?"object with keys {"+Object.keys(U).join(", ")+"}":G)+"). If you meant to render a collection of children, use an array instead.");return Ae}function ee(U,G,Ie){if(U==null)return U;var H=[],de=0;return se(U,H,"","",function(ge){return G.call(Ie,ge,de++)}),H}function ue(U){if(U._status===-1){var G=U._result;G=G(),G.then(function(Ie){(U._status===0||U._status===-1)&&(U._status=1,U._result=Ie)},function(Ie){(U._status===0||U._status===-1)&&(U._status=2,U._result=Ie)}),U._status===-1&&(U._status=0,U._result=G)}if(U._status===1)return U._result.default;throw U._result}var $={current:null},Y={transition:null},K={ReactCurrentDispatcher:$,ReactCurrentBatchConfig:Y,ReactCurrentOwner:N};function J(){throw Error("act(...) is not supported in production builds of React.")}return xt.Children={map:ee,forEach:function(U,G,Ie){ee(U,function(){G.apply(this,arguments)},Ie)},count:function(U){var G=0;return ee(U,function(){G++}),G},toArray:function(U){return ee(U,function(G){return G})||[]},only:function(U){if(!I(U))throw Error("React.Children.only expected to receive a single React element child.");return U}},xt.Component=g,xt.Fragment=t,xt.Profiler=o,xt.PureComponent=P,xt.StrictMode=s,xt.Suspense=h,xt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=K,xt.act=J,xt.cloneElement=function(U,G,Ie){if(U==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+U+".");var H=M({},U.props),de=U.key,ge=U.ref,Ae=U._owner;if(G!=null){if(G.ref!==void 0&&(ge=G.ref,Ae=N.current),G.key!==void 0&&(de=""+G.key),U.type&&U.type.defaultProps)var _e=U.type.defaultProps;for(Ge in G)k.call(G,Ge)&&!v.hasOwnProperty(Ge)&&(H[Ge]=G[Ge]===void 0&&_e!==void 0?_e[Ge]:G[Ge])}var Ge=arguments.length-2;if(Ge===1)H.children=Ie;else if(1<Ge){_e=Array(Ge);for(var Ce=0;Ce<Ge;Ce++)_e[Ce]=arguments[Ce+2];H.children=_e}return{$$typeof:r,type:U.type,key:de,ref:ge,props:H,_owner:Ae}},xt.createContext=function(U){return U={$$typeof:u,_currentValue:U,_currentValue2:U,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},U.Provider={$$typeof:l,_context:U},U.Consumer=U},xt.createElement=C,xt.createFactory=function(U){var G=C.bind(null,U);return G.type=U,G},xt.createRef=function(){return{current:null}},xt.forwardRef=function(U){return{$$typeof:f,render:U}},xt.isValidElement=I,xt.lazy=function(U){return{$$typeof:_,_payload:{_status:-1,_result:U},_init:ue}},xt.memo=function(U,G){return{$$typeof:p,type:U,compare:G===void 0?null:G}},xt.startTransition=function(U){var G=Y.transition;Y.transition={};try{U()}finally{Y.transition=G}},xt.unstable_act=J,xt.useCallback=function(U,G){return $.current.useCallback(U,G)},xt.useContext=function(U){return $.current.useContext(U)},xt.useDebugValue=function(){},xt.useDeferredValue=function(U){return $.current.useDeferredValue(U)},xt.useEffect=function(U,G){return $.current.useEffect(U,G)},xt.useId=function(){return $.current.useId()},xt.useImperativeHandle=function(U,G,Ie){return $.current.useImperativeHandle(U,G,Ie)},xt.useInsertionEffect=function(U,G){return $.current.useInsertionEffect(U,G)},xt.useLayoutEffect=function(U,G){return $.current.useLayoutEffect(U,G)},xt.useMemo=function(U,G){return $.current.useMemo(U,G)},xt.useReducer=function(U,G,Ie){return $.current.useReducer(U,G,Ie)},xt.useRef=function(U){return $.current.useRef(U)},xt.useState=function(U){return $.current.useState(U)},xt.useSyncExternalStore=function(U,G,Ie){return $.current.useSyncExternalStore(U,G,Ie)},xt.useTransition=function(){return $.current.useTransition()},xt.version="18.3.1",xt}var gm;function kf(){return gm||(gm=1,rd.exports=Rv()),rd.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _m;function bv(){if(_m)return ja;_m=1;var r=kf(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),s=Object.prototype.hasOwnProperty,o=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(f,h,p){var _,y={},x=null,E=null;p!==void 0&&(x=""+p),h.key!==void 0&&(x=""+h.key),h.ref!==void 0&&(E=h.ref);for(_ in h)s.call(h,_)&&!l.hasOwnProperty(_)&&(y[_]=h[_]);if(f&&f.defaultProps)for(_ in h=f.defaultProps,h)y[_]===void 0&&(y[_]=h[_]);return{$$typeof:e,type:f,key:x,ref:E,props:y,_owner:o.current}}return ja.Fragment=t,ja.jsx=u,ja.jsxs=u,ja}var vm;function Cv(){return vm||(vm=1,id.exports=bv()),id.exports}var T=Cv(),xe=kf(),Sl={},sd={exports:{}},zn={},ad={exports:{}},od={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xm;function Pv(){return xm||(xm=1,(function(r){function e(Y,K){var J=Y.length;Y.push(K);e:for(;0<J;){var U=J-1>>>1,G=Y[U];if(0<o(G,K))Y[U]=K,Y[J]=G,J=U;else break e}}function t(Y){return Y.length===0?null:Y[0]}function s(Y){if(Y.length===0)return null;var K=Y[0],J=Y.pop();if(J!==K){Y[0]=J;e:for(var U=0,G=Y.length,Ie=G>>>1;U<Ie;){var H=2*(U+1)-1,de=Y[H],ge=H+1,Ae=Y[ge];if(0>o(de,J))ge<G&&0>o(Ae,de)?(Y[U]=Ae,Y[ge]=J,U=ge):(Y[U]=de,Y[H]=J,U=H);else if(ge<G&&0>o(Ae,J))Y[U]=Ae,Y[ge]=J,U=ge;else break e}}return K}function o(Y,K){var J=Y.sortIndex-K.sortIndex;return J!==0?J:Y.id-K.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;r.unstable_now=function(){return l.now()}}else{var u=Date,f=u.now();r.unstable_now=function(){return u.now()-f}}var h=[],p=[],_=1,y=null,x=3,E=!1,M=!1,w=!1,g=typeof setTimeout=="function"?setTimeout:null,S=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function O(Y){for(var K=t(p);K!==null;){if(K.callback===null)s(p);else if(K.startTime<=Y)s(p),K.sortIndex=K.expirationTime,e(h,K);else break;K=t(p)}}function D(Y){if(w=!1,O(Y),!M)if(t(h)!==null)M=!0,ue(k);else{var K=t(p);K!==null&&$(D,K.startTime-Y)}}function k(Y,K){M=!1,w&&(w=!1,S(C),C=-1),E=!0;var J=x;try{for(O(K),y=t(h);y!==null&&(!(y.expirationTime>K)||Y&&!j());){var U=y.callback;if(typeof U=="function"){y.callback=null,x=y.priorityLevel;var G=U(y.expirationTime<=K);K=r.unstable_now(),typeof G=="function"?y.callback=G:y===t(h)&&s(h),O(K)}else s(h);y=t(h)}if(y!==null)var Ie=!0;else{var H=t(p);H!==null&&$(D,H.startTime-K),Ie=!1}return Ie}finally{y=null,x=J,E=!1}}var N=!1,v=null,C=-1,z=5,I=-1;function j(){return!(r.unstable_now()-I<z)}function te(){if(v!==null){var Y=r.unstable_now();I=Y;var K=!0;try{K=v(!0,Y)}finally{K?V():(N=!1,v=null)}}else N=!1}var V;if(typeof P=="function")V=function(){P(te)};else if(typeof MessageChannel<"u"){var se=new MessageChannel,ee=se.port2;se.port1.onmessage=te,V=function(){ee.postMessage(null)}}else V=function(){g(te,0)};function ue(Y){v=Y,N||(N=!0,V())}function $(Y,K){C=g(function(){Y(r.unstable_now())},K)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(Y){Y.callback=null},r.unstable_continueExecution=function(){M||E||(M=!0,ue(k))},r.unstable_forceFrameRate=function(Y){0>Y||125<Y?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):z=0<Y?Math.floor(1e3/Y):5},r.unstable_getCurrentPriorityLevel=function(){return x},r.unstable_getFirstCallbackNode=function(){return t(h)},r.unstable_next=function(Y){switch(x){case 1:case 2:case 3:var K=3;break;default:K=x}var J=x;x=K;try{return Y()}finally{x=J}},r.unstable_pauseExecution=function(){},r.unstable_requestPaint=function(){},r.unstable_runWithPriority=function(Y,K){switch(Y){case 1:case 2:case 3:case 4:case 5:break;default:Y=3}var J=x;x=Y;try{return K()}finally{x=J}},r.unstable_scheduleCallback=function(Y,K,J){var U=r.unstable_now();switch(typeof J=="object"&&J!==null?(J=J.delay,J=typeof J=="number"&&0<J?U+J:U):J=U,Y){case 1:var G=-1;break;case 2:G=250;break;case 5:G=1073741823;break;case 4:G=1e4;break;default:G=5e3}return G=J+G,Y={id:_++,callback:K,priorityLevel:Y,startTime:J,expirationTime:G,sortIndex:-1},J>U?(Y.sortIndex=J,e(p,Y),t(h)===null&&Y===t(p)&&(w?(S(C),C=-1):w=!0,$(D,J-U))):(Y.sortIndex=G,e(h,Y),M||E||(M=!0,ue(k))),Y},r.unstable_shouldYield=j,r.unstable_wrapCallback=function(Y){var K=x;return function(){var J=x;x=K;try{return Y.apply(this,arguments)}finally{x=J}}}})(od)),od}var Sm;function Nv(){return Sm||(Sm=1,ad.exports=Pv()),ad.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ym;function Lv(){if(ym)return zn;ym=1;var r=kf(),e=Nv();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var s=new Set,o={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(o[n]=i,n=0;n<i.length;n++)s.add(i[n])}var f=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,_={},y={};function x(n){return h.call(y,n)?!0:h.call(_,n)?!1:p.test(n)?y[n]=!0:(_[n]=!0,!1)}function E(n,i,a,c){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function M(n,i,a,c){if(i===null||typeof i>"u"||E(n,i,a,c))return!0;if(c)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function w(n,i,a,c,d,m,A){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=d,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=m,this.removeEmptyString=A}var g={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){g[n]=new w(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];g[i]=new w(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){g[n]=new w(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){g[n]=new w(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){g[n]=new w(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){g[n]=new w(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){g[n]=new w(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){g[n]=new w(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){g[n]=new w(n,5,!1,n.toLowerCase(),null,!1,!1)});var S=/[\-:]([a-z])/g;function P(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(S,P);g[i]=new w(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(S,P);g[i]=new w(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(S,P);g[i]=new w(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){g[n]=new w(n,1,!1,n.toLowerCase(),null,!1,!1)}),g.xlinkHref=new w("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){g[n]=new w(n,1,!1,n.toLowerCase(),null,!0,!0)});function O(n,i,a,c){var d=g.hasOwnProperty(i)?g[i]:null;(d!==null?d.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(M(i,a,d,c)&&(a=null),c||d===null?x(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):d.mustUseProperty?n[d.propertyName]=a===null?d.type===3?!1:"":a:(i=d.attributeName,c=d.attributeNamespace,a===null?n.removeAttribute(i):(d=d.type,a=d===3||d===4&&a===!0?"":""+a,c?n.setAttributeNS(c,i,a):n.setAttribute(i,a))))}var D=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,k=Symbol.for("react.element"),N=Symbol.for("react.portal"),v=Symbol.for("react.fragment"),C=Symbol.for("react.strict_mode"),z=Symbol.for("react.profiler"),I=Symbol.for("react.provider"),j=Symbol.for("react.context"),te=Symbol.for("react.forward_ref"),V=Symbol.for("react.suspense"),se=Symbol.for("react.suspense_list"),ee=Symbol.for("react.memo"),ue=Symbol.for("react.lazy"),$=Symbol.for("react.offscreen"),Y=Symbol.iterator;function K(n){return n===null||typeof n!="object"?null:(n=Y&&n[Y]||n["@@iterator"],typeof n=="function"?n:null)}var J=Object.assign,U;function G(n){if(U===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);U=i&&i[1]||""}return`
`+U+n}var Ie=!1;function H(n,i){if(!n||Ie)return"";Ie=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(ce){var c=ce}Reflect.construct(n,[],i)}else{try{i.call()}catch(ce){c=ce}n.call(i.prototype)}else{try{throw Error()}catch(ce){c=ce}n()}}catch(ce){if(ce&&c&&typeof ce.stack=="string"){for(var d=ce.stack.split(`
`),m=c.stack.split(`
`),A=d.length-1,F=m.length-1;1<=A&&0<=F&&d[A]!==m[F];)F--;for(;1<=A&&0<=F;A--,F--)if(d[A]!==m[F]){if(A!==1||F!==1)do if(A--,F--,0>F||d[A]!==m[F]){var X=`
`+d[A].replace(" at new "," at ");return n.displayName&&X.includes("<anonymous>")&&(X=X.replace("<anonymous>",n.displayName)),X}while(1<=A&&0<=F);break}}}finally{Ie=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?G(n):""}function de(n){switch(n.tag){case 5:return G(n.type);case 16:return G("Lazy");case 13:return G("Suspense");case 19:return G("SuspenseList");case 0:case 2:case 15:return n=H(n.type,!1),n;case 11:return n=H(n.type.render,!1),n;case 1:return n=H(n.type,!0),n;default:return""}}function ge(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case v:return"Fragment";case N:return"Portal";case z:return"Profiler";case C:return"StrictMode";case V:return"Suspense";case se:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case j:return(n.displayName||"Context")+".Consumer";case I:return(n._context.displayName||"Context")+".Provider";case te:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case ee:return i=n.displayName||null,i!==null?i:ge(n.type)||"Memo";case ue:i=n._payload,n=n._init;try{return ge(n(i))}catch{}}return null}function Ae(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ge(i);case 8:return i===C?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function _e(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Ge(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Ce(n){var i=Ge(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var d=a.get,m=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return d.call(this)},set:function(A){c=""+A,m.call(this,A)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return c},setValue:function(A){c=""+A},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function we(n){n._valueTracker||(n._valueTracker=Ce(n))}function tt(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),c="";return n&&(c=Ge(n)?n.checked?"true":"false":n.value),n=c,n!==a?(i.setValue(n),!0):!1}function pt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Xe(n,i){var a=i.checked;return J({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function ct(n,i){var a=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;a=_e(i.value!=null?i.value:a),n._wrapperState={initialChecked:c,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function Et(n,i){i=i.checked,i!=null&&O(n,"checked",i,!1)}function Vt(n,i){Et(n,i);var a=_e(i.value),c=i.type;if(a!=null)c==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?It(n,i.type,a):i.hasOwnProperty("defaultValue")&&It(n,i.type,_e(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Tt(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function It(n,i,a){(i!=="number"||pt(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var Nt=Array.isArray;function zt(n,i,a,c){if(n=n.options,i){i={};for(var d=0;d<a.length;d++)i["$"+a[d]]=!0;for(a=0;a<n.length;a++)d=i.hasOwnProperty("$"+n[a].value),n[a].selected!==d&&(n[a].selected=d),d&&c&&(n[a].defaultSelected=!0)}else{for(a=""+_e(a),i=null,d=0;d<n.length;d++){if(n[d].value===a){n[d].selected=!0,c&&(n[d].defaultSelected=!0);return}i!==null||n[d].disabled||(i=n[d])}i!==null&&(i.selected=!0)}}function an(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return J({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function xn(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(Nt(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:_e(a)}}function q(n,i){var a=_e(i.value),c=_e(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),c!=null&&(n.defaultValue=""+c)}function Sn(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function Bt(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ot(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?Bt(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Le,Jt=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,c,d){MSApp.execUnsafeLocalFunction(function(){return n(i,a,c,d)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Le=Le||document.createElement("div"),Le.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Le.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function it(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var lt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},L=["Webkit","ms","Moz","O"];Object.keys(lt).forEach(function(n){L.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),lt[i]=lt[n]})});function R(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||lt.hasOwnProperty(n)&&lt[n]?(""+i).trim():i+"px"}function ne(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var c=a.indexOf("--")===0,d=R(a,i[a],c);a==="float"&&(a="cssFloat"),c?n.setProperty(a,d):n[a]=d}}var ye=J({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function me(n,i){if(i){if(ye[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function Ne(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var De=null;function he(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var pe=null,be=null,Ve=null;function B(n){if(n=Na(n)){if(typeof pe!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Uo(i),pe(n.stateNode,n.type,i))}}function fe(n){be?Ve?Ve.push(n):Ve=[n]:be=n}function Se(){if(be){var n=be,i=Ve;if(Ve=be=null,B(n),i)for(n=0;n<i.length;n++)B(i[n])}}function Re(n,i){return n(i)}function Oe(){}var ke=!1;function st(n,i,a){if(ke)return n(i,a);ke=!0;try{return Re(n,i,a)}finally{ke=!1,(be!==null||Ve!==null)&&(Oe(),Se())}}function ve(n,i){var a=n.stateNode;if(a===null)return null;var c=Uo(a);if(c===null)return null;a=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var ht=!1;if(f)try{var $e={};Object.defineProperty($e,"passive",{get:function(){ht=!0}}),window.addEventListener("test",$e,$e),window.removeEventListener("test",$e,$e)}catch{ht=!1}function Be(n,i,a,c,d,m,A,F,X){var ce=Array.prototype.slice.call(arguments,3);try{i.apply(a,ce)}catch(Ee){this.onError(Ee)}}var ft=!1,Wt=null,En=!1,ls=null,da={onError:function(n){ft=!0,Wt=n}};function Rc(n,i,a,c,d,m,A,F,X){ft=!1,Wt=null,Be.apply(da,arguments)}function go(n,i,a,c,d,m,A,F,X){if(Rc.apply(this,arguments),ft){if(ft){var ce=Wt;ft=!1,Wt=null}else throw Error(t(198));En||(En=!0,ls=ce)}}function Ti(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function Ai(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function cs(n){if(Ti(n)!==n)throw Error(t(188))}function _o(n){var i=n.alternate;if(!i){if(i=Ti(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,c=i;;){var d=a.return;if(d===null)break;var m=d.alternate;if(m===null){if(c=d.return,c!==null){a=c;continue}break}if(d.child===m.child){for(m=d.child;m;){if(m===a)return cs(d),n;if(m===c)return cs(d),i;m=m.sibling}throw Error(t(188))}if(a.return!==c.return)a=d,c=m;else{for(var A=!1,F=d.child;F;){if(F===a){A=!0,a=d,c=m;break}if(F===c){A=!0,c=d,a=m;break}F=F.sibling}if(!A){for(F=m.child;F;){if(F===a){A=!0,a=m,c=d;break}if(F===c){A=!0,c=m,a=d;break}F=F.sibling}if(!A)throw Error(t(189))}}if(a.alternate!==c)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function fa(n){return n=_o(n),n!==null?Ur(n):null}function Ur(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=Ur(n);if(i!==null)return i;n=n.sibling}return null}var ha=e.unstable_scheduleCallback,pa=e.unstable_cancelCallback,Fr=e.unstable_shouldYield,bc=e.unstable_requestPaint,$t=e.unstable_now,vo=e.unstable_getCurrentPriorityLevel,ma=e.unstable_ImmediatePriority,xo=e.unstable_UserBlockingPriority,us=e.unstable_NormalPriority,So=e.unstable_LowPriority,b=e.unstable_IdlePriority,W=null,ae=null;function ie(n){if(ae&&typeof ae.onCommitFiberRoot=="function")try{ae.onCommitFiberRoot(W,n,void 0,(n.current.flags&128)===128)}catch{}}var Q=Math.clz32?Math.clz32:Fe,Ue=Math.log,qe=Math.LN2;function Fe(n){return n>>>=0,n===0?32:31-(Ue(n)/qe|0)|0}var ze=64,nt=4194304;function rt(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function gt(n,i){var a=n.pendingLanes;if(a===0)return 0;var c=0,d=n.suspendedLanes,m=n.pingedLanes,A=a&268435455;if(A!==0){var F=A&~d;F!==0?c=rt(F):(m&=A,m!==0&&(c=rt(m)))}else A=a&~d,A!==0?c=rt(A):m!==0&&(c=rt(m));if(c===0)return 0;if(i!==0&&i!==c&&(i&d)===0&&(d=c&-c,m=i&-i,d>=m||d===16&&(m&4194240)!==0))return i;if((c&4)!==0&&(c|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)a=31-Q(i),d=1<<a,c|=n[a],i&=~d;return c}function Ze(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function _t(n,i){for(var a=n.suspendedLanes,c=n.pingedLanes,d=n.expirationTimes,m=n.pendingLanes;0<m;){var A=31-Q(m),F=1<<A,X=d[A];X===-1?((F&a)===0||(F&c)!==0)&&(d[A]=Ze(F,i)):X<=i&&(n.expiredLanes|=F),m&=~F}}function Ht(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Ut(){var n=ze;return ze<<=1,(ze&4194240)===0&&(ze=64),n}function Lt(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function Qt(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-Q(i),n[i]=a}function Ye(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<a;){var d=31-Q(a),m=1<<d;i[d]=0,c[d]=-1,n[d]=-1,a&=~m}}function cn(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var c=31-Q(a),d=1<<c;d&i|n[c]&i&&(n[c]|=i),a&=~d}}var Qe=0;function Ri(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var un,lr,ai,bi,St,en=!1,wn=[],At=null,kt=null,dn=null,cr=new Map,ga=new Map,ur=[],Yg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Jf(n,i){switch(n){case"focusin":case"focusout":At=null;break;case"dragenter":case"dragleave":kt=null;break;case"mouseover":case"mouseout":dn=null;break;case"pointerover":case"pointerout":cr.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":ga.delete(i.pointerId)}}function _a(n,i,a,c,d,m){return n===null||n.nativeEvent!==m?(n={blockedOn:i,domEventName:a,eventSystemFlags:c,nativeEvent:m,targetContainers:[d]},i!==null&&(i=Na(i),i!==null&&lr(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,d!==null&&i.indexOf(d)===-1&&i.push(d),n)}function Kg(n,i,a,c,d){switch(i){case"focusin":return At=_a(At,n,i,a,c,d),!0;case"dragenter":return kt=_a(kt,n,i,a,c,d),!0;case"mouseover":return dn=_a(dn,n,i,a,c,d),!0;case"pointerover":var m=d.pointerId;return cr.set(m,_a(cr.get(m)||null,n,i,a,c,d)),!0;case"gotpointercapture":return m=d.pointerId,ga.set(m,_a(ga.get(m)||null,n,i,a,c,d)),!0}return!1}function Qf(n){var i=Or(n.target);if(i!==null){var a=Ti(i);if(a!==null){if(i=a.tag,i===13){if(i=Ai(a),i!==null){n.blockedOn=i,St(n.priority,function(){ai(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function yo(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=Pc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var c=new a.constructor(a.type,a);De=c,a.target.dispatchEvent(c),De=null}else return i=Na(a),i!==null&&lr(i),n.blockedOn=a,!1;i.shift()}return!0}function eh(n,i,a){yo(n)&&a.delete(i)}function Zg(){en=!1,At!==null&&yo(At)&&(At=null),kt!==null&&yo(kt)&&(kt=null),dn!==null&&yo(dn)&&(dn=null),cr.forEach(eh),ga.forEach(eh)}function va(n,i){n.blockedOn===i&&(n.blockedOn=null,en||(en=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Zg)))}function xa(n){function i(d){return va(d,n)}if(0<wn.length){va(wn[0],n);for(var a=1;a<wn.length;a++){var c=wn[a];c.blockedOn===n&&(c.blockedOn=null)}}for(At!==null&&va(At,n),kt!==null&&va(kt,n),dn!==null&&va(dn,n),cr.forEach(i),ga.forEach(i),a=0;a<ur.length;a++)c=ur[a],c.blockedOn===n&&(c.blockedOn=null);for(;0<ur.length&&(a=ur[0],a.blockedOn===null);)Qf(a),a.blockedOn===null&&ur.shift()}var ds=D.ReactCurrentBatchConfig,Mo=!0;function Jg(n,i,a,c){var d=Qe,m=ds.transition;ds.transition=null;try{Qe=1,Cc(n,i,a,c)}finally{Qe=d,ds.transition=m}}function Qg(n,i,a,c){var d=Qe,m=ds.transition;ds.transition=null;try{Qe=4,Cc(n,i,a,c)}finally{Qe=d,ds.transition=m}}function Cc(n,i,a,c){if(Mo){var d=Pc(n,i,a,c);if(d===null)$c(n,i,c,Eo,a),Jf(n,c);else if(Kg(d,n,i,a,c))c.stopPropagation();else if(Jf(n,c),i&4&&-1<Yg.indexOf(n)){for(;d!==null;){var m=Na(d);if(m!==null&&un(m),m=Pc(n,i,a,c),m===null&&$c(n,i,c,Eo,a),m===d)break;d=m}d!==null&&c.stopPropagation()}else $c(n,i,c,null,a)}}var Eo=null;function Pc(n,i,a,c){if(Eo=null,n=he(c),n=Or(n),n!==null)if(i=Ti(n),i===null)n=null;else if(a=i.tag,a===13){if(n=Ai(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return Eo=n,null}function th(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(vo()){case ma:return 1;case xo:return 4;case us:case So:return 16;case b:return 536870912;default:return 16}default:return 16}}var dr=null,Nc=null,wo=null;function nh(){if(wo)return wo;var n,i=Nc,a=i.length,c,d="value"in dr?dr.value:dr.textContent,m=d.length;for(n=0;n<a&&i[n]===d[n];n++);var A=a-n;for(c=1;c<=A&&i[a-c]===d[m-c];c++);return wo=d.slice(n,1<c?1-c:void 0)}function To(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function Ao(){return!0}function ih(){return!1}function Wn(n){function i(a,c,d,m,A){this._reactName=a,this._targetInst=d,this.type=c,this.nativeEvent=m,this.target=A,this.currentTarget=null;for(var F in n)n.hasOwnProperty(F)&&(a=n[F],this[F]=a?a(m):m[F]);return this.isDefaultPrevented=(m.defaultPrevented!=null?m.defaultPrevented:m.returnValue===!1)?Ao:ih,this.isPropagationStopped=ih,this}return J(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Ao)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Ao)},persist:function(){},isPersistent:Ao}),i}var fs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Lc=Wn(fs),Sa=J({},fs,{view:0,detail:0}),e_=Wn(Sa),Dc,Ic,ya,Ro=J({},Sa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Fc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==ya&&(ya&&n.type==="mousemove"?(Dc=n.screenX-ya.screenX,Ic=n.screenY-ya.screenY):Ic=Dc=0,ya=n),Dc)},movementY:function(n){return"movementY"in n?n.movementY:Ic}}),rh=Wn(Ro),t_=J({},Ro,{dataTransfer:0}),n_=Wn(t_),i_=J({},Sa,{relatedTarget:0}),Uc=Wn(i_),r_=J({},fs,{animationName:0,elapsedTime:0,pseudoElement:0}),s_=Wn(r_),a_=J({},fs,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),o_=Wn(a_),l_=J({},fs,{data:0}),sh=Wn(l_),c_={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},u_={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},d_={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function f_(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=d_[n])?!!i[n]:!1}function Fc(){return f_}var h_=J({},Sa,{key:function(n){if(n.key){var i=c_[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=To(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?u_[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Fc,charCode:function(n){return n.type==="keypress"?To(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?To(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),p_=Wn(h_),m_=J({},Ro,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ah=Wn(m_),g_=J({},Sa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Fc}),__=Wn(g_),v_=J({},fs,{propertyName:0,elapsedTime:0,pseudoElement:0}),x_=Wn(v_),S_=J({},Ro,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),y_=Wn(S_),M_=[9,13,27,32],Oc=f&&"CompositionEvent"in window,Ma=null;f&&"documentMode"in document&&(Ma=document.documentMode);var E_=f&&"TextEvent"in window&&!Ma,oh=f&&(!Oc||Ma&&8<Ma&&11>=Ma),lh=" ",ch=!1;function uh(n,i){switch(n){case"keyup":return M_.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function dh(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var hs=!1;function w_(n,i){switch(n){case"compositionend":return dh(i);case"keypress":return i.which!==32?null:(ch=!0,lh);case"textInput":return n=i.data,n===lh&&ch?null:n;default:return null}}function T_(n,i){if(hs)return n==="compositionend"||!Oc&&uh(n,i)?(n=nh(),wo=Nc=dr=null,hs=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return oh&&i.locale!=="ko"?null:i.data;default:return null}}var A_={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function fh(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!A_[n.type]:i==="textarea"}function hh(n,i,a,c){fe(c),i=Lo(i,"onChange"),0<i.length&&(a=new Lc("onChange","change",null,a,c),n.push({event:a,listeners:i}))}var Ea=null,wa=null;function R_(n){Nh(n,0)}function bo(n){var i=vs(n);if(tt(i))return n}function b_(n,i){if(n==="change")return i}var ph=!1;if(f){var kc;if(f){var Bc="oninput"in document;if(!Bc){var mh=document.createElement("div");mh.setAttribute("oninput","return;"),Bc=typeof mh.oninput=="function"}kc=Bc}else kc=!1;ph=kc&&(!document.documentMode||9<document.documentMode)}function gh(){Ea&&(Ea.detachEvent("onpropertychange",_h),wa=Ea=null)}function _h(n){if(n.propertyName==="value"&&bo(wa)){var i=[];hh(i,wa,n,he(n)),st(R_,i)}}function C_(n,i,a){n==="focusin"?(gh(),Ea=i,wa=a,Ea.attachEvent("onpropertychange",_h)):n==="focusout"&&gh()}function P_(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return bo(wa)}function N_(n,i){if(n==="click")return bo(i)}function L_(n,i){if(n==="input"||n==="change")return bo(i)}function D_(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var oi=typeof Object.is=="function"?Object.is:D_;function Ta(n,i){if(oi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),c=Object.keys(i);if(a.length!==c.length)return!1;for(c=0;c<a.length;c++){var d=a[c];if(!h.call(i,d)||!oi(n[d],i[d]))return!1}return!0}function vh(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function xh(n,i){var a=vh(n);n=0;for(var c;a;){if(a.nodeType===3){if(c=n+a.textContent.length,n<=i&&c>=i)return{node:a,offset:i-n};n=c}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=vh(a)}}function Sh(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?Sh(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function yh(){for(var n=window,i=pt();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=pt(n.document)}return i}function zc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function I_(n){var i=yh(),a=n.focusedElem,c=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&Sh(a.ownerDocument.documentElement,a)){if(c!==null&&zc(a)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var d=a.textContent.length,m=Math.min(c.start,d);c=c.end===void 0?m:Math.min(c.end,d),!n.extend&&m>c&&(d=c,c=m,m=d),d=xh(a,m);var A=xh(a,c);d&&A&&(n.rangeCount!==1||n.anchorNode!==d.node||n.anchorOffset!==d.offset||n.focusNode!==A.node||n.focusOffset!==A.offset)&&(i=i.createRange(),i.setStart(d.node,d.offset),n.removeAllRanges(),m>c?(n.addRange(i),n.extend(A.node,A.offset)):(i.setEnd(A.node,A.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var U_=f&&"documentMode"in document&&11>=document.documentMode,ps=null,Hc=null,Aa=null,Gc=!1;function Mh(n,i,a){var c=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Gc||ps==null||ps!==pt(c)||(c=ps,"selectionStart"in c&&zc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),Aa&&Ta(Aa,c)||(Aa=c,c=Lo(Hc,"onSelect"),0<c.length&&(i=new Lc("onSelect","select",null,i,a),n.push({event:i,listeners:c}),i.target=ps)))}function Co(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var ms={animationend:Co("Animation","AnimationEnd"),animationiteration:Co("Animation","AnimationIteration"),animationstart:Co("Animation","AnimationStart"),transitionend:Co("Transition","TransitionEnd")},Vc={},Eh={};f&&(Eh=document.createElement("div").style,"AnimationEvent"in window||(delete ms.animationend.animation,delete ms.animationiteration.animation,delete ms.animationstart.animation),"TransitionEvent"in window||delete ms.transitionend.transition);function Po(n){if(Vc[n])return Vc[n];if(!ms[n])return n;var i=ms[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in Eh)return Vc[n]=i[a];return n}var wh=Po("animationend"),Th=Po("animationiteration"),Ah=Po("animationstart"),Rh=Po("transitionend"),bh=new Map,Ch="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function fr(n,i){bh.set(n,i),l(i,[n])}for(var Wc=0;Wc<Ch.length;Wc++){var Xc=Ch[Wc],F_=Xc.toLowerCase(),O_=Xc[0].toUpperCase()+Xc.slice(1);fr(F_,"on"+O_)}fr(wh,"onAnimationEnd"),fr(Th,"onAnimationIteration"),fr(Ah,"onAnimationStart"),fr("dblclick","onDoubleClick"),fr("focusin","onFocus"),fr("focusout","onBlur"),fr(Rh,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ra="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),k_=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ra));function Ph(n,i,a){var c=n.type||"unknown-event";n.currentTarget=a,go(c,i,void 0,n),n.currentTarget=null}function Nh(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var c=n[a],d=c.event;c=c.listeners;e:{var m=void 0;if(i)for(var A=c.length-1;0<=A;A--){var F=c[A],X=F.instance,ce=F.currentTarget;if(F=F.listener,X!==m&&d.isPropagationStopped())break e;Ph(d,F,ce),m=X}else for(A=0;A<c.length;A++){if(F=c[A],X=F.instance,ce=F.currentTarget,F=F.listener,X!==m&&d.isPropagationStopped())break e;Ph(d,F,ce),m=X}}}if(En)throw n=ls,En=!1,ls=null,n}function Xt(n,i){var a=i[Qc];a===void 0&&(a=i[Qc]=new Set);var c=n+"__bubble";a.has(c)||(Lh(i,n,2,!1),a.add(c))}function jc(n,i,a){var c=0;i&&(c|=4),Lh(a,n,c,i)}var No="_reactListening"+Math.random().toString(36).slice(2);function ba(n){if(!n[No]){n[No]=!0,s.forEach(function(a){a!=="selectionchange"&&(k_.has(a)||jc(a,!1,n),jc(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[No]||(i[No]=!0,jc("selectionchange",!1,i))}}function Lh(n,i,a,c){switch(th(i)){case 1:var d=Jg;break;case 4:d=Qg;break;default:d=Cc}a=d.bind(null,i,a,n),d=void 0,!ht||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(d=!0),c?d!==void 0?n.addEventListener(i,a,{capture:!0,passive:d}):n.addEventListener(i,a,!0):d!==void 0?n.addEventListener(i,a,{passive:d}):n.addEventListener(i,a,!1)}function $c(n,i,a,c,d){var m=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var A=c.tag;if(A===3||A===4){var F=c.stateNode.containerInfo;if(F===d||F.nodeType===8&&F.parentNode===d)break;if(A===4)for(A=c.return;A!==null;){var X=A.tag;if((X===3||X===4)&&(X=A.stateNode.containerInfo,X===d||X.nodeType===8&&X.parentNode===d))return;A=A.return}for(;F!==null;){if(A=Or(F),A===null)return;if(X=A.tag,X===5||X===6){c=m=A;continue e}F=F.parentNode}}c=c.return}st(function(){var ce=m,Ee=he(a),Te=[];e:{var Me=bh.get(n);if(Me!==void 0){var We=Lc,Ke=n;switch(n){case"keypress":if(To(a)===0)break e;case"keydown":case"keyup":We=p_;break;case"focusin":Ke="focus",We=Uc;break;case"focusout":Ke="blur",We=Uc;break;case"beforeblur":case"afterblur":We=Uc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":We=rh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":We=n_;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":We=__;break;case wh:case Th:case Ah:We=s_;break;case Rh:We=x_;break;case"scroll":We=e_;break;case"wheel":We=y_;break;case"copy":case"cut":case"paste":We=o_;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":We=ah}var Je=(i&4)!==0,sn=!Je&&n==="scroll",re=Je?Me!==null?Me+"Capture":null:Me;Je=[];for(var Z=ce,oe;Z!==null;){oe=Z;var Pe=oe.stateNode;if(oe.tag===5&&Pe!==null&&(oe=Pe,re!==null&&(Pe=ve(Z,re),Pe!=null&&Je.push(Ca(Z,Pe,oe)))),sn)break;Z=Z.return}0<Je.length&&(Me=new We(Me,Ke,null,a,Ee),Te.push({event:Me,listeners:Je}))}}if((i&7)===0){e:{if(Me=n==="mouseover"||n==="pointerover",We=n==="mouseout"||n==="pointerout",Me&&a!==De&&(Ke=a.relatedTarget||a.fromElement)&&(Or(Ke)||Ke[Hi]))break e;if((We||Me)&&(Me=Ee.window===Ee?Ee:(Me=Ee.ownerDocument)?Me.defaultView||Me.parentWindow:window,We?(Ke=a.relatedTarget||a.toElement,We=ce,Ke=Ke?Or(Ke):null,Ke!==null&&(sn=Ti(Ke),Ke!==sn||Ke.tag!==5&&Ke.tag!==6)&&(Ke=null)):(We=null,Ke=ce),We!==Ke)){if(Je=rh,Pe="onMouseLeave",re="onMouseEnter",Z="mouse",(n==="pointerout"||n==="pointerover")&&(Je=ah,Pe="onPointerLeave",re="onPointerEnter",Z="pointer"),sn=We==null?Me:vs(We),oe=Ke==null?Me:vs(Ke),Me=new Je(Pe,Z+"leave",We,a,Ee),Me.target=sn,Me.relatedTarget=oe,Pe=null,Or(Ee)===ce&&(Je=new Je(re,Z+"enter",Ke,a,Ee),Je.target=oe,Je.relatedTarget=sn,Pe=Je),sn=Pe,We&&Ke)t:{for(Je=We,re=Ke,Z=0,oe=Je;oe;oe=gs(oe))Z++;for(oe=0,Pe=re;Pe;Pe=gs(Pe))oe++;for(;0<Z-oe;)Je=gs(Je),Z--;for(;0<oe-Z;)re=gs(re),oe--;for(;Z--;){if(Je===re||re!==null&&Je===re.alternate)break t;Je=gs(Je),re=gs(re)}Je=null}else Je=null;We!==null&&Dh(Te,Me,We,Je,!1),Ke!==null&&sn!==null&&Dh(Te,sn,Ke,Je,!0)}}e:{if(Me=ce?vs(ce):window,We=Me.nodeName&&Me.nodeName.toLowerCase(),We==="select"||We==="input"&&Me.type==="file")var et=b_;else if(fh(Me))if(ph)et=L_;else{et=P_;var at=C_}else(We=Me.nodeName)&&We.toLowerCase()==="input"&&(Me.type==="checkbox"||Me.type==="radio")&&(et=N_);if(et&&(et=et(n,ce))){hh(Te,et,a,Ee);break e}at&&at(n,Me,ce),n==="focusout"&&(at=Me._wrapperState)&&at.controlled&&Me.type==="number"&&It(Me,"number",Me.value)}switch(at=ce?vs(ce):window,n){case"focusin":(fh(at)||at.contentEditable==="true")&&(ps=at,Hc=ce,Aa=null);break;case"focusout":Aa=Hc=ps=null;break;case"mousedown":Gc=!0;break;case"contextmenu":case"mouseup":case"dragend":Gc=!1,Mh(Te,a,Ee);break;case"selectionchange":if(U_)break;case"keydown":case"keyup":Mh(Te,a,Ee)}var ot;if(Oc)e:{switch(n){case"compositionstart":var ut="onCompositionStart";break e;case"compositionend":ut="onCompositionEnd";break e;case"compositionupdate":ut="onCompositionUpdate";break e}ut=void 0}else hs?uh(n,a)&&(ut="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(ut="onCompositionStart");ut&&(oh&&a.locale!=="ko"&&(hs||ut!=="onCompositionStart"?ut==="onCompositionEnd"&&hs&&(ot=nh()):(dr=Ee,Nc="value"in dr?dr.value:dr.textContent,hs=!0)),at=Lo(ce,ut),0<at.length&&(ut=new sh(ut,n,null,a,Ee),Te.push({event:ut,listeners:at}),ot?ut.data=ot:(ot=dh(a),ot!==null&&(ut.data=ot)))),(ot=E_?w_(n,a):T_(n,a))&&(ce=Lo(ce,"onBeforeInput"),0<ce.length&&(Ee=new sh("onBeforeInput","beforeinput",null,a,Ee),Te.push({event:Ee,listeners:ce}),Ee.data=ot))}Nh(Te,i)})}function Ca(n,i,a){return{instance:n,listener:i,currentTarget:a}}function Lo(n,i){for(var a=i+"Capture",c=[];n!==null;){var d=n,m=d.stateNode;d.tag===5&&m!==null&&(d=m,m=ve(n,a),m!=null&&c.unshift(Ca(n,m,d)),m=ve(n,i),m!=null&&c.push(Ca(n,m,d))),n=n.return}return c}function gs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Dh(n,i,a,c,d){for(var m=i._reactName,A=[];a!==null&&a!==c;){var F=a,X=F.alternate,ce=F.stateNode;if(X!==null&&X===c)break;F.tag===5&&ce!==null&&(F=ce,d?(X=ve(a,m),X!=null&&A.unshift(Ca(a,X,F))):d||(X=ve(a,m),X!=null&&A.push(Ca(a,X,F)))),a=a.return}A.length!==0&&n.push({event:i,listeners:A})}var B_=/\r\n?/g,z_=/\u0000|\uFFFD/g;function Ih(n){return(typeof n=="string"?n:""+n).replace(B_,`
`).replace(z_,"")}function Do(n,i,a){if(i=Ih(i),Ih(n)!==i&&a)throw Error(t(425))}function Io(){}var qc=null,Yc=null;function Kc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Zc=typeof setTimeout=="function"?setTimeout:void 0,H_=typeof clearTimeout=="function"?clearTimeout:void 0,Uh=typeof Promise=="function"?Promise:void 0,G_=typeof queueMicrotask=="function"?queueMicrotask:typeof Uh<"u"?function(n){return Uh.resolve(null).then(n).catch(V_)}:Zc;function V_(n){setTimeout(function(){throw n})}function Jc(n,i){var a=i,c=0;do{var d=a.nextSibling;if(n.removeChild(a),d&&d.nodeType===8)if(a=d.data,a==="/$"){if(c===0){n.removeChild(d),xa(i);return}c--}else a!=="$"&&a!=="$?"&&a!=="$!"||c++;a=d}while(a);xa(i)}function hr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function Fh(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var _s=Math.random().toString(36).slice(2),Ci="__reactFiber$"+_s,Pa="__reactProps$"+_s,Hi="__reactContainer$"+_s,Qc="__reactEvents$"+_s,W_="__reactListeners$"+_s,X_="__reactHandles$"+_s;function Or(n){var i=n[Ci];if(i)return i;for(var a=n.parentNode;a;){if(i=a[Hi]||a[Ci]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=Fh(n);n!==null;){if(a=n[Ci])return a;n=Fh(n)}return i}n=a,a=n.parentNode}return null}function Na(n){return n=n[Ci]||n[Hi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function vs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Uo(n){return n[Pa]||null}var eu=[],xs=-1;function pr(n){return{current:n}}function jt(n){0>xs||(n.current=eu[xs],eu[xs]=null,xs--)}function Gt(n,i){xs++,eu[xs]=n.current,n.current=i}var mr={},Tn=pr(mr),Un=pr(!1),kr=mr;function Ss(n,i){var a=n.type.contextTypes;if(!a)return mr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var d={},m;for(m in a)d[m]=i[m];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=d),d}function Fn(n){return n=n.childContextTypes,n!=null}function Fo(){jt(Un),jt(Tn)}function Oh(n,i,a){if(Tn.current!==mr)throw Error(t(168));Gt(Tn,i),Gt(Un,a)}function kh(n,i,a){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return a;c=c.getChildContext();for(var d in c)if(!(d in i))throw Error(t(108,Ae(n)||"Unknown",d));return J({},a,c)}function Oo(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||mr,kr=Tn.current,Gt(Tn,n),Gt(Un,Un.current),!0}function Bh(n,i,a){var c=n.stateNode;if(!c)throw Error(t(169));a?(n=kh(n,i,kr),c.__reactInternalMemoizedMergedChildContext=n,jt(Un),jt(Tn),Gt(Tn,n)):jt(Un),Gt(Un,a)}var Gi=null,ko=!1,tu=!1;function zh(n){Gi===null?Gi=[n]:Gi.push(n)}function j_(n){ko=!0,zh(n)}function gr(){if(!tu&&Gi!==null){tu=!0;var n=0,i=Qe;try{var a=Gi;for(Qe=1;n<a.length;n++){var c=a[n];do c=c(!0);while(c!==null)}Gi=null,ko=!1}catch(d){throw Gi!==null&&(Gi=Gi.slice(n+1)),ha(ma,gr),d}finally{Qe=i,tu=!1}}return null}var ys=[],Ms=0,Bo=null,zo=0,Kn=[],Zn=0,Br=null,Vi=1,Wi="";function zr(n,i){ys[Ms++]=zo,ys[Ms++]=Bo,Bo=n,zo=i}function Hh(n,i,a){Kn[Zn++]=Vi,Kn[Zn++]=Wi,Kn[Zn++]=Br,Br=n;var c=Vi;n=Wi;var d=32-Q(c)-1;c&=~(1<<d),a+=1;var m=32-Q(i)+d;if(30<m){var A=d-d%5;m=(c&(1<<A)-1).toString(32),c>>=A,d-=A,Vi=1<<32-Q(i)+d|a<<d|c,Wi=m+n}else Vi=1<<m|a<<d|c,Wi=n}function nu(n){n.return!==null&&(zr(n,1),Hh(n,1,0))}function iu(n){for(;n===Bo;)Bo=ys[--Ms],ys[Ms]=null,zo=ys[--Ms],ys[Ms]=null;for(;n===Br;)Br=Kn[--Zn],Kn[Zn]=null,Wi=Kn[--Zn],Kn[Zn]=null,Vi=Kn[--Zn],Kn[Zn]=null}var Xn=null,jn=null,qt=!1,li=null;function Gh(n,i){var a=ti(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function Vh(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Xn=n,jn=hr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Xn=n,jn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Br!==null?{id:Vi,overflow:Wi}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=ti(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,Xn=n,jn=null,!0):!1;default:return!1}}function ru(n){return(n.mode&1)!==0&&(n.flags&128)===0}function su(n){if(qt){var i=jn;if(i){var a=i;if(!Vh(n,i)){if(ru(n))throw Error(t(418));i=hr(a.nextSibling);var c=Xn;i&&Vh(n,i)?Gh(c,a):(n.flags=n.flags&-4097|2,qt=!1,Xn=n)}}else{if(ru(n))throw Error(t(418));n.flags=n.flags&-4097|2,qt=!1,Xn=n}}}function Wh(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Xn=n}function Ho(n){if(n!==Xn)return!1;if(!qt)return Wh(n),qt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Kc(n.type,n.memoizedProps)),i&&(i=jn)){if(ru(n))throw Xh(),Error(t(418));for(;i;)Gh(n,i),i=hr(i.nextSibling)}if(Wh(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){jn=hr(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}jn=null}}else jn=Xn?hr(n.stateNode.nextSibling):null;return!0}function Xh(){for(var n=jn;n;)n=hr(n.nextSibling)}function Es(){jn=Xn=null,qt=!1}function au(n){li===null?li=[n]:li.push(n)}var $_=D.ReactCurrentBatchConfig;function La(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var c=a.stateNode}if(!c)throw Error(t(147,n));var d=c,m=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===m?i.ref:(i=function(A){var F=d.refs;A===null?delete F[m]:F[m]=A},i._stringRef=m,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function Go(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function jh(n){var i=n._init;return i(n._payload)}function $h(n){function i(re,Z){if(n){var oe=re.deletions;oe===null?(re.deletions=[Z],re.flags|=16):oe.push(Z)}}function a(re,Z){if(!n)return null;for(;Z!==null;)i(re,Z),Z=Z.sibling;return null}function c(re,Z){for(re=new Map;Z!==null;)Z.key!==null?re.set(Z.key,Z):re.set(Z.index,Z),Z=Z.sibling;return re}function d(re,Z){return re=wr(re,Z),re.index=0,re.sibling=null,re}function m(re,Z,oe){return re.index=oe,n?(oe=re.alternate,oe!==null?(oe=oe.index,oe<Z?(re.flags|=2,Z):oe):(re.flags|=2,Z)):(re.flags|=1048576,Z)}function A(re){return n&&re.alternate===null&&(re.flags|=2),re}function F(re,Z,oe,Pe){return Z===null||Z.tag!==6?(Z=Zu(oe,re.mode,Pe),Z.return=re,Z):(Z=d(Z,oe),Z.return=re,Z)}function X(re,Z,oe,Pe){var et=oe.type;return et===v?Ee(re,Z,oe.props.children,Pe,oe.key):Z!==null&&(Z.elementType===et||typeof et=="object"&&et!==null&&et.$$typeof===ue&&jh(et)===Z.type)?(Pe=d(Z,oe.props),Pe.ref=La(re,Z,oe),Pe.return=re,Pe):(Pe=fl(oe.type,oe.key,oe.props,null,re.mode,Pe),Pe.ref=La(re,Z,oe),Pe.return=re,Pe)}function ce(re,Z,oe,Pe){return Z===null||Z.tag!==4||Z.stateNode.containerInfo!==oe.containerInfo||Z.stateNode.implementation!==oe.implementation?(Z=Ju(oe,re.mode,Pe),Z.return=re,Z):(Z=d(Z,oe.children||[]),Z.return=re,Z)}function Ee(re,Z,oe,Pe,et){return Z===null||Z.tag!==7?(Z=qr(oe,re.mode,Pe,et),Z.return=re,Z):(Z=d(Z,oe),Z.return=re,Z)}function Te(re,Z,oe){if(typeof Z=="string"&&Z!==""||typeof Z=="number")return Z=Zu(""+Z,re.mode,oe),Z.return=re,Z;if(typeof Z=="object"&&Z!==null){switch(Z.$$typeof){case k:return oe=fl(Z.type,Z.key,Z.props,null,re.mode,oe),oe.ref=La(re,null,Z),oe.return=re,oe;case N:return Z=Ju(Z,re.mode,oe),Z.return=re,Z;case ue:var Pe=Z._init;return Te(re,Pe(Z._payload),oe)}if(Nt(Z)||K(Z))return Z=qr(Z,re.mode,oe,null),Z.return=re,Z;Go(re,Z)}return null}function Me(re,Z,oe,Pe){var et=Z!==null?Z.key:null;if(typeof oe=="string"&&oe!==""||typeof oe=="number")return et!==null?null:F(re,Z,""+oe,Pe);if(typeof oe=="object"&&oe!==null){switch(oe.$$typeof){case k:return oe.key===et?X(re,Z,oe,Pe):null;case N:return oe.key===et?ce(re,Z,oe,Pe):null;case ue:return et=oe._init,Me(re,Z,et(oe._payload),Pe)}if(Nt(oe)||K(oe))return et!==null?null:Ee(re,Z,oe,Pe,null);Go(re,oe)}return null}function We(re,Z,oe,Pe,et){if(typeof Pe=="string"&&Pe!==""||typeof Pe=="number")return re=re.get(oe)||null,F(Z,re,""+Pe,et);if(typeof Pe=="object"&&Pe!==null){switch(Pe.$$typeof){case k:return re=re.get(Pe.key===null?oe:Pe.key)||null,X(Z,re,Pe,et);case N:return re=re.get(Pe.key===null?oe:Pe.key)||null,ce(Z,re,Pe,et);case ue:var at=Pe._init;return We(re,Z,oe,at(Pe._payload),et)}if(Nt(Pe)||K(Pe))return re=re.get(oe)||null,Ee(Z,re,Pe,et,null);Go(Z,Pe)}return null}function Ke(re,Z,oe,Pe){for(var et=null,at=null,ot=Z,ut=Z=0,vn=null;ot!==null&&ut<oe.length;ut++){ot.index>ut?(vn=ot,ot=null):vn=ot.sibling;var bt=Me(re,ot,oe[ut],Pe);if(bt===null){ot===null&&(ot=vn);break}n&&ot&&bt.alternate===null&&i(re,ot),Z=m(bt,Z,ut),at===null?et=bt:at.sibling=bt,at=bt,ot=vn}if(ut===oe.length)return a(re,ot),qt&&zr(re,ut),et;if(ot===null){for(;ut<oe.length;ut++)ot=Te(re,oe[ut],Pe),ot!==null&&(Z=m(ot,Z,ut),at===null?et=ot:at.sibling=ot,at=ot);return qt&&zr(re,ut),et}for(ot=c(re,ot);ut<oe.length;ut++)vn=We(ot,re,ut,oe[ut],Pe),vn!==null&&(n&&vn.alternate!==null&&ot.delete(vn.key===null?ut:vn.key),Z=m(vn,Z,ut),at===null?et=vn:at.sibling=vn,at=vn);return n&&ot.forEach(function(Tr){return i(re,Tr)}),qt&&zr(re,ut),et}function Je(re,Z,oe,Pe){var et=K(oe);if(typeof et!="function")throw Error(t(150));if(oe=et.call(oe),oe==null)throw Error(t(151));for(var at=et=null,ot=Z,ut=Z=0,vn=null,bt=oe.next();ot!==null&&!bt.done;ut++,bt=oe.next()){ot.index>ut?(vn=ot,ot=null):vn=ot.sibling;var Tr=Me(re,ot,bt.value,Pe);if(Tr===null){ot===null&&(ot=vn);break}n&&ot&&Tr.alternate===null&&i(re,ot),Z=m(Tr,Z,ut),at===null?et=Tr:at.sibling=Tr,at=Tr,ot=vn}if(bt.done)return a(re,ot),qt&&zr(re,ut),et;if(ot===null){for(;!bt.done;ut++,bt=oe.next())bt=Te(re,bt.value,Pe),bt!==null&&(Z=m(bt,Z,ut),at===null?et=bt:at.sibling=bt,at=bt);return qt&&zr(re,ut),et}for(ot=c(re,ot);!bt.done;ut++,bt=oe.next())bt=We(ot,re,ut,bt.value,Pe),bt!==null&&(n&&bt.alternate!==null&&ot.delete(bt.key===null?ut:bt.key),Z=m(bt,Z,ut),at===null?et=bt:at.sibling=bt,at=bt);return n&&ot.forEach(function(Av){return i(re,Av)}),qt&&zr(re,ut),et}function sn(re,Z,oe,Pe){if(typeof oe=="object"&&oe!==null&&oe.type===v&&oe.key===null&&(oe=oe.props.children),typeof oe=="object"&&oe!==null){switch(oe.$$typeof){case k:e:{for(var et=oe.key,at=Z;at!==null;){if(at.key===et){if(et=oe.type,et===v){if(at.tag===7){a(re,at.sibling),Z=d(at,oe.props.children),Z.return=re,re=Z;break e}}else if(at.elementType===et||typeof et=="object"&&et!==null&&et.$$typeof===ue&&jh(et)===at.type){a(re,at.sibling),Z=d(at,oe.props),Z.ref=La(re,at,oe),Z.return=re,re=Z;break e}a(re,at);break}else i(re,at);at=at.sibling}oe.type===v?(Z=qr(oe.props.children,re.mode,Pe,oe.key),Z.return=re,re=Z):(Pe=fl(oe.type,oe.key,oe.props,null,re.mode,Pe),Pe.ref=La(re,Z,oe),Pe.return=re,re=Pe)}return A(re);case N:e:{for(at=oe.key;Z!==null;){if(Z.key===at)if(Z.tag===4&&Z.stateNode.containerInfo===oe.containerInfo&&Z.stateNode.implementation===oe.implementation){a(re,Z.sibling),Z=d(Z,oe.children||[]),Z.return=re,re=Z;break e}else{a(re,Z);break}else i(re,Z);Z=Z.sibling}Z=Ju(oe,re.mode,Pe),Z.return=re,re=Z}return A(re);case ue:return at=oe._init,sn(re,Z,at(oe._payload),Pe)}if(Nt(oe))return Ke(re,Z,oe,Pe);if(K(oe))return Je(re,Z,oe,Pe);Go(re,oe)}return typeof oe=="string"&&oe!==""||typeof oe=="number"?(oe=""+oe,Z!==null&&Z.tag===6?(a(re,Z.sibling),Z=d(Z,oe),Z.return=re,re=Z):(a(re,Z),Z=Zu(oe,re.mode,Pe),Z.return=re,re=Z),A(re)):a(re,Z)}return sn}var ws=$h(!0),qh=$h(!1),Vo=pr(null),Wo=null,Ts=null,ou=null;function lu(){ou=Ts=Wo=null}function cu(n){var i=Vo.current;jt(Vo),n._currentValue=i}function uu(n,i,a){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===a)break;n=n.return}}function As(n,i){Wo=n,ou=Ts=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(On=!0),n.firstContext=null)}function Jn(n){var i=n._currentValue;if(ou!==n)if(n={context:n,memoizedValue:i,next:null},Ts===null){if(Wo===null)throw Error(t(308));Ts=n,Wo.dependencies={lanes:0,firstContext:n}}else Ts=Ts.next=n;return i}var Hr=null;function du(n){Hr===null?Hr=[n]:Hr.push(n)}function Yh(n,i,a,c){var d=i.interleaved;return d===null?(a.next=a,du(i)):(a.next=d.next,d.next=a),i.interleaved=a,Xi(n,c)}function Xi(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var _r=!1;function fu(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Kh(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function ji(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function vr(n,i,a){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(Rt&2)!==0){var d=c.pending;return d===null?i.next=i:(i.next=d.next,d.next=i),c.pending=i,Xi(n,a)}return d=c.interleaved,d===null?(i.next=i,du(c)):(i.next=d.next,d.next=i),c.interleaved=i,Xi(n,a)}function Xo(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,cn(n,a)}}function Zh(n,i){var a=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,a===c)){var d=null,m=null;if(a=a.firstBaseUpdate,a!==null){do{var A={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};m===null?d=m=A:m=m.next=A,a=a.next}while(a!==null);m===null?d=m=i:m=m.next=i}else d=m=i;a={baseState:c.baseState,firstBaseUpdate:d,lastBaseUpdate:m,shared:c.shared,effects:c.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function jo(n,i,a,c){var d=n.updateQueue;_r=!1;var m=d.firstBaseUpdate,A=d.lastBaseUpdate,F=d.shared.pending;if(F!==null){d.shared.pending=null;var X=F,ce=X.next;X.next=null,A===null?m=ce:A.next=ce,A=X;var Ee=n.alternate;Ee!==null&&(Ee=Ee.updateQueue,F=Ee.lastBaseUpdate,F!==A&&(F===null?Ee.firstBaseUpdate=ce:F.next=ce,Ee.lastBaseUpdate=X))}if(m!==null){var Te=d.baseState;A=0,Ee=ce=X=null,F=m;do{var Me=F.lane,We=F.eventTime;if((c&Me)===Me){Ee!==null&&(Ee=Ee.next={eventTime:We,lane:0,tag:F.tag,payload:F.payload,callback:F.callback,next:null});e:{var Ke=n,Je=F;switch(Me=i,We=a,Je.tag){case 1:if(Ke=Je.payload,typeof Ke=="function"){Te=Ke.call(We,Te,Me);break e}Te=Ke;break e;case 3:Ke.flags=Ke.flags&-65537|128;case 0:if(Ke=Je.payload,Me=typeof Ke=="function"?Ke.call(We,Te,Me):Ke,Me==null)break e;Te=J({},Te,Me);break e;case 2:_r=!0}}F.callback!==null&&F.lane!==0&&(n.flags|=64,Me=d.effects,Me===null?d.effects=[F]:Me.push(F))}else We={eventTime:We,lane:Me,tag:F.tag,payload:F.payload,callback:F.callback,next:null},Ee===null?(ce=Ee=We,X=Te):Ee=Ee.next=We,A|=Me;if(F=F.next,F===null){if(F=d.shared.pending,F===null)break;Me=F,F=Me.next,Me.next=null,d.lastBaseUpdate=Me,d.shared.pending=null}}while(!0);if(Ee===null&&(X=Te),d.baseState=X,d.firstBaseUpdate=ce,d.lastBaseUpdate=Ee,i=d.shared.interleaved,i!==null){d=i;do A|=d.lane,d=d.next;while(d!==i)}else m===null&&(d.shared.lanes=0);Wr|=A,n.lanes=A,n.memoizedState=Te}}function Jh(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],d=c.callback;if(d!==null){if(c.callback=null,c=a,typeof d!="function")throw Error(t(191,d));d.call(c)}}}var Da={},Pi=pr(Da),Ia=pr(Da),Ua=pr(Da);function Gr(n){if(n===Da)throw Error(t(174));return n}function hu(n,i){switch(Gt(Ua,i),Gt(Ia,n),Gt(Pi,Da),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Ot(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Ot(i,n)}jt(Pi),Gt(Pi,i)}function Rs(){jt(Pi),jt(Ia),jt(Ua)}function Qh(n){Gr(Ua.current);var i=Gr(Pi.current),a=Ot(i,n.type);i!==a&&(Gt(Ia,n),Gt(Pi,a))}function pu(n){Ia.current===n&&(jt(Pi),jt(Ia))}var Yt=pr(0);function $o(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var mu=[];function gu(){for(var n=0;n<mu.length;n++)mu[n]._workInProgressVersionPrimary=null;mu.length=0}var qo=D.ReactCurrentDispatcher,_u=D.ReactCurrentBatchConfig,Vr=0,Kt=null,fn=null,gn=null,Yo=!1,Fa=!1,Oa=0,q_=0;function An(){throw Error(t(321))}function vu(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!oi(n[a],i[a]))return!1;return!0}function xu(n,i,a,c,d,m){if(Vr=m,Kt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,qo.current=n===null||n.memoizedState===null?J_:Q_,n=a(c,d),Fa){m=0;do{if(Fa=!1,Oa=0,25<=m)throw Error(t(301));m+=1,gn=fn=null,i.updateQueue=null,qo.current=ev,n=a(c,d)}while(Fa)}if(qo.current=Jo,i=fn!==null&&fn.next!==null,Vr=0,gn=fn=Kt=null,Yo=!1,i)throw Error(t(300));return n}function Su(){var n=Oa!==0;return Oa=0,n}function Ni(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return gn===null?Kt.memoizedState=gn=n:gn=gn.next=n,gn}function Qn(){if(fn===null){var n=Kt.alternate;n=n!==null?n.memoizedState:null}else n=fn.next;var i=gn===null?Kt.memoizedState:gn.next;if(i!==null)gn=i,fn=n;else{if(n===null)throw Error(t(310));fn=n,n={memoizedState:fn.memoizedState,baseState:fn.baseState,baseQueue:fn.baseQueue,queue:fn.queue,next:null},gn===null?Kt.memoizedState=gn=n:gn=gn.next=n}return gn}function ka(n,i){return typeof i=="function"?i(n):i}function yu(n){var i=Qn(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=fn,d=c.baseQueue,m=a.pending;if(m!==null){if(d!==null){var A=d.next;d.next=m.next,m.next=A}c.baseQueue=d=m,a.pending=null}if(d!==null){m=d.next,c=c.baseState;var F=A=null,X=null,ce=m;do{var Ee=ce.lane;if((Vr&Ee)===Ee)X!==null&&(X=X.next={lane:0,action:ce.action,hasEagerState:ce.hasEagerState,eagerState:ce.eagerState,next:null}),c=ce.hasEagerState?ce.eagerState:n(c,ce.action);else{var Te={lane:Ee,action:ce.action,hasEagerState:ce.hasEagerState,eagerState:ce.eagerState,next:null};X===null?(F=X=Te,A=c):X=X.next=Te,Kt.lanes|=Ee,Wr|=Ee}ce=ce.next}while(ce!==null&&ce!==m);X===null?A=c:X.next=F,oi(c,i.memoizedState)||(On=!0),i.memoizedState=c,i.baseState=A,i.baseQueue=X,a.lastRenderedState=c}if(n=a.interleaved,n!==null){d=n;do m=d.lane,Kt.lanes|=m,Wr|=m,d=d.next;while(d!==n)}else d===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function Mu(n){var i=Qn(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=a.dispatch,d=a.pending,m=i.memoizedState;if(d!==null){a.pending=null;var A=d=d.next;do m=n(m,A.action),A=A.next;while(A!==d);oi(m,i.memoizedState)||(On=!0),i.memoizedState=m,i.baseQueue===null&&(i.baseState=m),a.lastRenderedState=m}return[m,c]}function ep(){}function tp(n,i){var a=Kt,c=Qn(),d=i(),m=!oi(c.memoizedState,d);if(m&&(c.memoizedState=d,On=!0),c=c.queue,Eu(rp.bind(null,a,c,n),[n]),c.getSnapshot!==i||m||gn!==null&&gn.memoizedState.tag&1){if(a.flags|=2048,Ba(9,ip.bind(null,a,c,d,i),void 0,null),_n===null)throw Error(t(349));(Vr&30)!==0||np(a,i,d)}return d}function np(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=Kt.updateQueue,i===null?(i={lastEffect:null,stores:null},Kt.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function ip(n,i,a,c){i.value=a,i.getSnapshot=c,sp(i)&&ap(n)}function rp(n,i,a){return a(function(){sp(i)&&ap(n)})}function sp(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!oi(n,a)}catch{return!0}}function ap(n){var i=Xi(n,1);i!==null&&fi(i,n,1,-1)}function op(n){var i=Ni();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ka,lastRenderedState:n},i.queue=n,n=n.dispatch=Z_.bind(null,Kt,n),[i.memoizedState,n]}function Ba(n,i,a,c){return n={tag:n,create:i,destroy:a,deps:c,next:null},i=Kt.updateQueue,i===null?(i={lastEffect:null,stores:null},Kt.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(c=a.next,a.next=n,n.next=c,i.lastEffect=n)),n}function lp(){return Qn().memoizedState}function Ko(n,i,a,c){var d=Ni();Kt.flags|=n,d.memoizedState=Ba(1|i,a,void 0,c===void 0?null:c)}function Zo(n,i,a,c){var d=Qn();c=c===void 0?null:c;var m=void 0;if(fn!==null){var A=fn.memoizedState;if(m=A.destroy,c!==null&&vu(c,A.deps)){d.memoizedState=Ba(i,a,m,c);return}}Kt.flags|=n,d.memoizedState=Ba(1|i,a,m,c)}function cp(n,i){return Ko(8390656,8,n,i)}function Eu(n,i){return Zo(2048,8,n,i)}function up(n,i){return Zo(4,2,n,i)}function dp(n,i){return Zo(4,4,n,i)}function fp(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function hp(n,i,a){return a=a!=null?a.concat([n]):null,Zo(4,4,fp.bind(null,i,n),a)}function wu(){}function pp(n,i){var a=Qn();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&vu(i,c[1])?c[0]:(a.memoizedState=[n,i],n)}function mp(n,i){var a=Qn();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&vu(i,c[1])?c[0]:(n=n(),a.memoizedState=[n,i],n)}function gp(n,i,a){return(Vr&21)===0?(n.baseState&&(n.baseState=!1,On=!0),n.memoizedState=a):(oi(a,i)||(a=Ut(),Kt.lanes|=a,Wr|=a,n.baseState=!0),i)}function Y_(n,i){var a=Qe;Qe=a!==0&&4>a?a:4,n(!0);var c=_u.transition;_u.transition={};try{n(!1),i()}finally{Qe=a,_u.transition=c}}function _p(){return Qn().memoizedState}function K_(n,i,a){var c=Mr(n);if(a={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null},vp(n))xp(i,a);else if(a=Yh(n,i,a,c),a!==null){var d=Dn();fi(a,n,c,d),Sp(a,i,c)}}function Z_(n,i,a){var c=Mr(n),d={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null};if(vp(n))xp(i,d);else{var m=n.alternate;if(n.lanes===0&&(m===null||m.lanes===0)&&(m=i.lastRenderedReducer,m!==null))try{var A=i.lastRenderedState,F=m(A,a);if(d.hasEagerState=!0,d.eagerState=F,oi(F,A)){var X=i.interleaved;X===null?(d.next=d,du(i)):(d.next=X.next,X.next=d),i.interleaved=d;return}}catch{}finally{}a=Yh(n,i,d,c),a!==null&&(d=Dn(),fi(a,n,c,d),Sp(a,i,c))}}function vp(n){var i=n.alternate;return n===Kt||i!==null&&i===Kt}function xp(n,i){Fa=Yo=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function Sp(n,i,a){if((a&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,cn(n,a)}}var Jo={readContext:Jn,useCallback:An,useContext:An,useEffect:An,useImperativeHandle:An,useInsertionEffect:An,useLayoutEffect:An,useMemo:An,useReducer:An,useRef:An,useState:An,useDebugValue:An,useDeferredValue:An,useTransition:An,useMutableSource:An,useSyncExternalStore:An,useId:An,unstable_isNewReconciler:!1},J_={readContext:Jn,useCallback:function(n,i){return Ni().memoizedState=[n,i===void 0?null:i],n},useContext:Jn,useEffect:cp,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,Ko(4194308,4,fp.bind(null,i,n),a)},useLayoutEffect:function(n,i){return Ko(4194308,4,n,i)},useInsertionEffect:function(n,i){return Ko(4,2,n,i)},useMemo:function(n,i){var a=Ni();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var c=Ni();return i=a!==void 0?a(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=K_.bind(null,Kt,n),[c.memoizedState,n]},useRef:function(n){var i=Ni();return n={current:n},i.memoizedState=n},useState:op,useDebugValue:wu,useDeferredValue:function(n){return Ni().memoizedState=n},useTransition:function(){var n=op(!1),i=n[0];return n=Y_.bind(null,n[1]),Ni().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var c=Kt,d=Ni();if(qt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),_n===null)throw Error(t(349));(Vr&30)!==0||np(c,i,a)}d.memoizedState=a;var m={value:a,getSnapshot:i};return d.queue=m,cp(rp.bind(null,c,m,n),[n]),c.flags|=2048,Ba(9,ip.bind(null,c,m,a,i),void 0,null),a},useId:function(){var n=Ni(),i=_n.identifierPrefix;if(qt){var a=Wi,c=Vi;a=(c&~(1<<32-Q(c)-1)).toString(32)+a,i=":"+i+"R"+a,a=Oa++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=q_++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},Q_={readContext:Jn,useCallback:pp,useContext:Jn,useEffect:Eu,useImperativeHandle:hp,useInsertionEffect:up,useLayoutEffect:dp,useMemo:mp,useReducer:yu,useRef:lp,useState:function(){return yu(ka)},useDebugValue:wu,useDeferredValue:function(n){var i=Qn();return gp(i,fn.memoizedState,n)},useTransition:function(){var n=yu(ka)[0],i=Qn().memoizedState;return[n,i]},useMutableSource:ep,useSyncExternalStore:tp,useId:_p,unstable_isNewReconciler:!1},ev={readContext:Jn,useCallback:pp,useContext:Jn,useEffect:Eu,useImperativeHandle:hp,useInsertionEffect:up,useLayoutEffect:dp,useMemo:mp,useReducer:Mu,useRef:lp,useState:function(){return Mu(ka)},useDebugValue:wu,useDeferredValue:function(n){var i=Qn();return fn===null?i.memoizedState=n:gp(i,fn.memoizedState,n)},useTransition:function(){var n=Mu(ka)[0],i=Qn().memoizedState;return[n,i]},useMutableSource:ep,useSyncExternalStore:tp,useId:_p,unstable_isNewReconciler:!1};function ci(n,i){if(n&&n.defaultProps){i=J({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function Tu(n,i,a,c){i=n.memoizedState,a=a(c,i),a=a==null?i:J({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var Qo={isMounted:function(n){return(n=n._reactInternals)?Ti(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var c=Dn(),d=Mr(n),m=ji(c,d);m.payload=i,a!=null&&(m.callback=a),i=vr(n,m,d),i!==null&&(fi(i,n,d,c),Xo(i,n,d))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var c=Dn(),d=Mr(n),m=ji(c,d);m.tag=1,m.payload=i,a!=null&&(m.callback=a),i=vr(n,m,d),i!==null&&(fi(i,n,d,c),Xo(i,n,d))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=Dn(),c=Mr(n),d=ji(a,c);d.tag=2,i!=null&&(d.callback=i),i=vr(n,d,c),i!==null&&(fi(i,n,c,a),Xo(i,n,c))}};function yp(n,i,a,c,d,m,A){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,m,A):i.prototype&&i.prototype.isPureReactComponent?!Ta(a,c)||!Ta(d,m):!0}function Mp(n,i,a){var c=!1,d=mr,m=i.contextType;return typeof m=="object"&&m!==null?m=Jn(m):(d=Fn(i)?kr:Tn.current,c=i.contextTypes,m=(c=c!=null)?Ss(n,d):mr),i=new i(a,m),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Qo,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=d,n.__reactInternalMemoizedMaskedChildContext=m),i}function Ep(n,i,a,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,c),i.state!==n&&Qo.enqueueReplaceState(i,i.state,null)}function Au(n,i,a,c){var d=n.stateNode;d.props=a,d.state=n.memoizedState,d.refs={},fu(n);var m=i.contextType;typeof m=="object"&&m!==null?d.context=Jn(m):(m=Fn(i)?kr:Tn.current,d.context=Ss(n,m)),d.state=n.memoizedState,m=i.getDerivedStateFromProps,typeof m=="function"&&(Tu(n,i,m,a),d.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(i=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),i!==d.state&&Qo.enqueueReplaceState(d,d.state,null),jo(n,a,d,c),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308)}function bs(n,i){try{var a="",c=i;do a+=de(c),c=c.return;while(c);var d=a}catch(m){d=`
Error generating stack: `+m.message+`
`+m.stack}return{value:n,source:i,stack:d,digest:null}}function Ru(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function bu(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var tv=typeof WeakMap=="function"?WeakMap:Map;function wp(n,i,a){a=ji(-1,a),a.tag=3,a.payload={element:null};var c=i.value;return a.callback=function(){al||(al=!0,Vu=c),bu(n,i)},a}function Tp(n,i,a){a=ji(-1,a),a.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var d=i.value;a.payload=function(){return c(d)},a.callback=function(){bu(n,i)}}var m=n.stateNode;return m!==null&&typeof m.componentDidCatch=="function"&&(a.callback=function(){bu(n,i),typeof c!="function"&&(Sr===null?Sr=new Set([this]):Sr.add(this));var A=i.stack;this.componentDidCatch(i.value,{componentStack:A!==null?A:""})}),a}function Ap(n,i,a){var c=n.pingCache;if(c===null){c=n.pingCache=new tv;var d=new Set;c.set(i,d)}else d=c.get(i),d===void 0&&(d=new Set,c.set(i,d));d.has(a)||(d.add(a),n=mv.bind(null,n,i,a),i.then(n,n))}function Rp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function bp(n,i,a,c,d){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=ji(-1,1),i.tag=2,vr(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=d,n)}var nv=D.ReactCurrentOwner,On=!1;function Ln(n,i,a,c){i.child=n===null?qh(i,null,a,c):ws(i,n.child,a,c)}function Cp(n,i,a,c,d){a=a.render;var m=i.ref;return As(i,d),c=xu(n,i,a,c,m,d),a=Su(),n!==null&&!On?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~d,$i(n,i,d)):(qt&&a&&nu(i),i.flags|=1,Ln(n,i,c,d),i.child)}function Pp(n,i,a,c,d){if(n===null){var m=a.type;return typeof m=="function"&&!Ku(m)&&m.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=m,Np(n,i,m,c,d)):(n=fl(a.type,null,c,i,i.mode,d),n.ref=i.ref,n.return=i,i.child=n)}if(m=n.child,(n.lanes&d)===0){var A=m.memoizedProps;if(a=a.compare,a=a!==null?a:Ta,a(A,c)&&n.ref===i.ref)return $i(n,i,d)}return i.flags|=1,n=wr(m,c),n.ref=i.ref,n.return=i,i.child=n}function Np(n,i,a,c,d){if(n!==null){var m=n.memoizedProps;if(Ta(m,c)&&n.ref===i.ref)if(On=!1,i.pendingProps=c=m,(n.lanes&d)!==0)(n.flags&131072)!==0&&(On=!0);else return i.lanes=n.lanes,$i(n,i,d)}return Cu(n,i,a,c,d)}function Lp(n,i,a){var c=i.pendingProps,d=c.children,m=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Gt(Ps,$n),$n|=a;else{if((a&1073741824)===0)return n=m!==null?m.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Gt(Ps,$n),$n|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=m!==null?m.baseLanes:a,Gt(Ps,$n),$n|=c}else m!==null?(c=m.baseLanes|a,i.memoizedState=null):c=a,Gt(Ps,$n),$n|=c;return Ln(n,i,d,a),i.child}function Dp(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function Cu(n,i,a,c,d){var m=Fn(a)?kr:Tn.current;return m=Ss(i,m),As(i,d),a=xu(n,i,a,c,m,d),c=Su(),n!==null&&!On?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~d,$i(n,i,d)):(qt&&c&&nu(i),i.flags|=1,Ln(n,i,a,d),i.child)}function Ip(n,i,a,c,d){if(Fn(a)){var m=!0;Oo(i)}else m=!1;if(As(i,d),i.stateNode===null)tl(n,i),Mp(i,a,c),Au(i,a,c,d),c=!0;else if(n===null){var A=i.stateNode,F=i.memoizedProps;A.props=F;var X=A.context,ce=a.contextType;typeof ce=="object"&&ce!==null?ce=Jn(ce):(ce=Fn(a)?kr:Tn.current,ce=Ss(i,ce));var Ee=a.getDerivedStateFromProps,Te=typeof Ee=="function"||typeof A.getSnapshotBeforeUpdate=="function";Te||typeof A.UNSAFE_componentWillReceiveProps!="function"&&typeof A.componentWillReceiveProps!="function"||(F!==c||X!==ce)&&Ep(i,A,c,ce),_r=!1;var Me=i.memoizedState;A.state=Me,jo(i,c,A,d),X=i.memoizedState,F!==c||Me!==X||Un.current||_r?(typeof Ee=="function"&&(Tu(i,a,Ee,c),X=i.memoizedState),(F=_r||yp(i,a,F,c,Me,X,ce))?(Te||typeof A.UNSAFE_componentWillMount!="function"&&typeof A.componentWillMount!="function"||(typeof A.componentWillMount=="function"&&A.componentWillMount(),typeof A.UNSAFE_componentWillMount=="function"&&A.UNSAFE_componentWillMount()),typeof A.componentDidMount=="function"&&(i.flags|=4194308)):(typeof A.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=X),A.props=c,A.state=X,A.context=ce,c=F):(typeof A.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{A=i.stateNode,Kh(n,i),F=i.memoizedProps,ce=i.type===i.elementType?F:ci(i.type,F),A.props=ce,Te=i.pendingProps,Me=A.context,X=a.contextType,typeof X=="object"&&X!==null?X=Jn(X):(X=Fn(a)?kr:Tn.current,X=Ss(i,X));var We=a.getDerivedStateFromProps;(Ee=typeof We=="function"||typeof A.getSnapshotBeforeUpdate=="function")||typeof A.UNSAFE_componentWillReceiveProps!="function"&&typeof A.componentWillReceiveProps!="function"||(F!==Te||Me!==X)&&Ep(i,A,c,X),_r=!1,Me=i.memoizedState,A.state=Me,jo(i,c,A,d);var Ke=i.memoizedState;F!==Te||Me!==Ke||Un.current||_r?(typeof We=="function"&&(Tu(i,a,We,c),Ke=i.memoizedState),(ce=_r||yp(i,a,ce,c,Me,Ke,X)||!1)?(Ee||typeof A.UNSAFE_componentWillUpdate!="function"&&typeof A.componentWillUpdate!="function"||(typeof A.componentWillUpdate=="function"&&A.componentWillUpdate(c,Ke,X),typeof A.UNSAFE_componentWillUpdate=="function"&&A.UNSAFE_componentWillUpdate(c,Ke,X)),typeof A.componentDidUpdate=="function"&&(i.flags|=4),typeof A.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof A.componentDidUpdate!="function"||F===n.memoizedProps&&Me===n.memoizedState||(i.flags|=4),typeof A.getSnapshotBeforeUpdate!="function"||F===n.memoizedProps&&Me===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=Ke),A.props=c,A.state=Ke,A.context=X,c=ce):(typeof A.componentDidUpdate!="function"||F===n.memoizedProps&&Me===n.memoizedState||(i.flags|=4),typeof A.getSnapshotBeforeUpdate!="function"||F===n.memoizedProps&&Me===n.memoizedState||(i.flags|=1024),c=!1)}return Pu(n,i,a,c,m,d)}function Pu(n,i,a,c,d,m){Dp(n,i);var A=(i.flags&128)!==0;if(!c&&!A)return d&&Bh(i,a,!1),$i(n,i,m);c=i.stateNode,nv.current=i;var F=A&&typeof a.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&A?(i.child=ws(i,n.child,null,m),i.child=ws(i,null,F,m)):Ln(n,i,F,m),i.memoizedState=c.state,d&&Bh(i,a,!0),i.child}function Up(n){var i=n.stateNode;i.pendingContext?Oh(n,i.pendingContext,i.pendingContext!==i.context):i.context&&Oh(n,i.context,!1),hu(n,i.containerInfo)}function Fp(n,i,a,c,d){return Es(),au(d),i.flags|=256,Ln(n,i,a,c),i.child}var Nu={dehydrated:null,treeContext:null,retryLane:0};function Lu(n){return{baseLanes:n,cachePool:null,transitions:null}}function Op(n,i,a){var c=i.pendingProps,d=Yt.current,m=!1,A=(i.flags&128)!==0,F;if((F=A)||(F=n!==null&&n.memoizedState===null?!1:(d&2)!==0),F?(m=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(d|=1),Gt(Yt,d&1),n===null)return su(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(A=c.children,n=c.fallback,m?(c=i.mode,m=i.child,A={mode:"hidden",children:A},(c&1)===0&&m!==null?(m.childLanes=0,m.pendingProps=A):m=hl(A,c,0,null),n=qr(n,c,a,null),m.return=i,n.return=i,m.sibling=n,i.child=m,i.child.memoizedState=Lu(a),i.memoizedState=Nu,n):Du(i,A));if(d=n.memoizedState,d!==null&&(F=d.dehydrated,F!==null))return iv(n,i,A,c,F,d,a);if(m){m=c.fallback,A=i.mode,d=n.child,F=d.sibling;var X={mode:"hidden",children:c.children};return(A&1)===0&&i.child!==d?(c=i.child,c.childLanes=0,c.pendingProps=X,i.deletions=null):(c=wr(d,X),c.subtreeFlags=d.subtreeFlags&14680064),F!==null?m=wr(F,m):(m=qr(m,A,a,null),m.flags|=2),m.return=i,c.return=i,c.sibling=m,i.child=c,c=m,m=i.child,A=n.child.memoizedState,A=A===null?Lu(a):{baseLanes:A.baseLanes|a,cachePool:null,transitions:A.transitions},m.memoizedState=A,m.childLanes=n.childLanes&~a,i.memoizedState=Nu,c}return m=n.child,n=m.sibling,c=wr(m,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=a),c.return=i,c.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=c,i.memoizedState=null,c}function Du(n,i){return i=hl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function el(n,i,a,c){return c!==null&&au(c),ws(i,n.child,null,a),n=Du(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function iv(n,i,a,c,d,m,A){if(a)return i.flags&256?(i.flags&=-257,c=Ru(Error(t(422))),el(n,i,A,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(m=c.fallback,d=i.mode,c=hl({mode:"visible",children:c.children},d,0,null),m=qr(m,d,A,null),m.flags|=2,c.return=i,m.return=i,c.sibling=m,i.child=c,(i.mode&1)!==0&&ws(i,n.child,null,A),i.child.memoizedState=Lu(A),i.memoizedState=Nu,m);if((i.mode&1)===0)return el(n,i,A,null);if(d.data==="$!"){if(c=d.nextSibling&&d.nextSibling.dataset,c)var F=c.dgst;return c=F,m=Error(t(419)),c=Ru(m,c,void 0),el(n,i,A,c)}if(F=(A&n.childLanes)!==0,On||F){if(c=_n,c!==null){switch(A&-A){case 4:d=2;break;case 16:d=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:d=32;break;case 536870912:d=268435456;break;default:d=0}d=(d&(c.suspendedLanes|A))!==0?0:d,d!==0&&d!==m.retryLane&&(m.retryLane=d,Xi(n,d),fi(c,n,d,-1))}return Yu(),c=Ru(Error(t(421))),el(n,i,A,c)}return d.data==="$?"?(i.flags|=128,i.child=n.child,i=gv.bind(null,n),d._reactRetry=i,null):(n=m.treeContext,jn=hr(d.nextSibling),Xn=i,qt=!0,li=null,n!==null&&(Kn[Zn++]=Vi,Kn[Zn++]=Wi,Kn[Zn++]=Br,Vi=n.id,Wi=n.overflow,Br=i),i=Du(i,c.children),i.flags|=4096,i)}function kp(n,i,a){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),uu(n.return,i,a)}function Iu(n,i,a,c,d){var m=n.memoizedState;m===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:a,tailMode:d}:(m.isBackwards=i,m.rendering=null,m.renderingStartTime=0,m.last=c,m.tail=a,m.tailMode=d)}function Bp(n,i,a){var c=i.pendingProps,d=c.revealOrder,m=c.tail;if(Ln(n,i,c.children,a),c=Yt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&kp(n,a,i);else if(n.tag===19)kp(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(Gt(Yt,c),(i.mode&1)===0)i.memoizedState=null;else switch(d){case"forwards":for(a=i.child,d=null;a!==null;)n=a.alternate,n!==null&&$o(n)===null&&(d=a),a=a.sibling;a=d,a===null?(d=i.child,i.child=null):(d=a.sibling,a.sibling=null),Iu(i,!1,d,a,m);break;case"backwards":for(a=null,d=i.child,i.child=null;d!==null;){if(n=d.alternate,n!==null&&$o(n)===null){i.child=d;break}n=d.sibling,d.sibling=a,a=d,d=n}Iu(i,!0,a,null,m);break;case"together":Iu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function tl(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function $i(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),Wr|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=wr(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=wr(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function rv(n,i,a){switch(i.tag){case 3:Up(i),Es();break;case 5:Qh(i);break;case 1:Fn(i.type)&&Oo(i);break;case 4:hu(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,d=i.memoizedProps.value;Gt(Vo,c._currentValue),c._currentValue=d;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(Gt(Yt,Yt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?Op(n,i,a):(Gt(Yt,Yt.current&1),n=$i(n,i,a),n!==null?n.sibling:null);Gt(Yt,Yt.current&1);break;case 19:if(c=(a&i.childLanes)!==0,(n.flags&128)!==0){if(c)return Bp(n,i,a);i.flags|=128}if(d=i.memoizedState,d!==null&&(d.rendering=null,d.tail=null,d.lastEffect=null),Gt(Yt,Yt.current),c)break;return null;case 22:case 23:return i.lanes=0,Lp(n,i,a)}return $i(n,i,a)}var zp,Uu,Hp,Gp;zp=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},Uu=function(){},Hp=function(n,i,a,c){var d=n.memoizedProps;if(d!==c){n=i.stateNode,Gr(Pi.current);var m=null;switch(a){case"input":d=Xe(n,d),c=Xe(n,c),m=[];break;case"select":d=J({},d,{value:void 0}),c=J({},c,{value:void 0}),m=[];break;case"textarea":d=an(n,d),c=an(n,c),m=[];break;default:typeof d.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=Io)}me(a,c);var A;a=null;for(ce in d)if(!c.hasOwnProperty(ce)&&d.hasOwnProperty(ce)&&d[ce]!=null)if(ce==="style"){var F=d[ce];for(A in F)F.hasOwnProperty(A)&&(a||(a={}),a[A]="")}else ce!=="dangerouslySetInnerHTML"&&ce!=="children"&&ce!=="suppressContentEditableWarning"&&ce!=="suppressHydrationWarning"&&ce!=="autoFocus"&&(o.hasOwnProperty(ce)?m||(m=[]):(m=m||[]).push(ce,null));for(ce in c){var X=c[ce];if(F=d?.[ce],c.hasOwnProperty(ce)&&X!==F&&(X!=null||F!=null))if(ce==="style")if(F){for(A in F)!F.hasOwnProperty(A)||X&&X.hasOwnProperty(A)||(a||(a={}),a[A]="");for(A in X)X.hasOwnProperty(A)&&F[A]!==X[A]&&(a||(a={}),a[A]=X[A])}else a||(m||(m=[]),m.push(ce,a)),a=X;else ce==="dangerouslySetInnerHTML"?(X=X?X.__html:void 0,F=F?F.__html:void 0,X!=null&&F!==X&&(m=m||[]).push(ce,X)):ce==="children"?typeof X!="string"&&typeof X!="number"||(m=m||[]).push(ce,""+X):ce!=="suppressContentEditableWarning"&&ce!=="suppressHydrationWarning"&&(o.hasOwnProperty(ce)?(X!=null&&ce==="onScroll"&&Xt("scroll",n),m||F===X||(m=[])):(m=m||[]).push(ce,X))}a&&(m=m||[]).push("style",a);var ce=m;(i.updateQueue=ce)&&(i.flags|=4)}},Gp=function(n,i,a,c){a!==c&&(i.flags|=4)};function za(n,i){if(!qt)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var c=null;a!==null;)a.alternate!==null&&(c=a),a=a.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function Rn(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,c=0;if(i)for(var d=n.child;d!==null;)a|=d.lanes|d.childLanes,c|=d.subtreeFlags&14680064,c|=d.flags&14680064,d.return=n,d=d.sibling;else for(d=n.child;d!==null;)a|=d.lanes|d.childLanes,c|=d.subtreeFlags,c|=d.flags,d.return=n,d=d.sibling;return n.subtreeFlags|=c,n.childLanes=a,i}function sv(n,i,a){var c=i.pendingProps;switch(iu(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Rn(i),null;case 1:return Fn(i.type)&&Fo(),Rn(i),null;case 3:return c=i.stateNode,Rs(),jt(Un),jt(Tn),gu(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(Ho(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,li!==null&&(ju(li),li=null))),Uu(n,i),Rn(i),null;case 5:pu(i);var d=Gr(Ua.current);if(a=i.type,n!==null&&i.stateNode!=null)Hp(n,i,a,c,d),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return Rn(i),null}if(n=Gr(Pi.current),Ho(i)){c=i.stateNode,a=i.type;var m=i.memoizedProps;switch(c[Ci]=i,c[Pa]=m,n=(i.mode&1)!==0,a){case"dialog":Xt("cancel",c),Xt("close",c);break;case"iframe":case"object":case"embed":Xt("load",c);break;case"video":case"audio":for(d=0;d<Ra.length;d++)Xt(Ra[d],c);break;case"source":Xt("error",c);break;case"img":case"image":case"link":Xt("error",c),Xt("load",c);break;case"details":Xt("toggle",c);break;case"input":ct(c,m),Xt("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!m.multiple},Xt("invalid",c);break;case"textarea":xn(c,m),Xt("invalid",c)}me(a,m),d=null;for(var A in m)if(m.hasOwnProperty(A)){var F=m[A];A==="children"?typeof F=="string"?c.textContent!==F&&(m.suppressHydrationWarning!==!0&&Do(c.textContent,F,n),d=["children",F]):typeof F=="number"&&c.textContent!==""+F&&(m.suppressHydrationWarning!==!0&&Do(c.textContent,F,n),d=["children",""+F]):o.hasOwnProperty(A)&&F!=null&&A==="onScroll"&&Xt("scroll",c)}switch(a){case"input":we(c),Tt(c,m,!0);break;case"textarea":we(c),Sn(c);break;case"select":case"option":break;default:typeof m.onClick=="function"&&(c.onclick=Io)}c=d,i.updateQueue=c,c!==null&&(i.flags|=4)}else{A=d.nodeType===9?d:d.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Bt(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=A.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=A.createElement(a,{is:c.is}):(n=A.createElement(a),a==="select"&&(A=n,c.multiple?A.multiple=!0:c.size&&(A.size=c.size))):n=A.createElementNS(n,a),n[Ci]=i,n[Pa]=c,zp(n,i,!1,!1),i.stateNode=n;e:{switch(A=Ne(a,c),a){case"dialog":Xt("cancel",n),Xt("close",n),d=c;break;case"iframe":case"object":case"embed":Xt("load",n),d=c;break;case"video":case"audio":for(d=0;d<Ra.length;d++)Xt(Ra[d],n);d=c;break;case"source":Xt("error",n),d=c;break;case"img":case"image":case"link":Xt("error",n),Xt("load",n),d=c;break;case"details":Xt("toggle",n),d=c;break;case"input":ct(n,c),d=Xe(n,c),Xt("invalid",n);break;case"option":d=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},d=J({},c,{value:void 0}),Xt("invalid",n);break;case"textarea":xn(n,c),d=an(n,c),Xt("invalid",n);break;default:d=c}me(a,d),F=d;for(m in F)if(F.hasOwnProperty(m)){var X=F[m];m==="style"?ne(n,X):m==="dangerouslySetInnerHTML"?(X=X?X.__html:void 0,X!=null&&Jt(n,X)):m==="children"?typeof X=="string"?(a!=="textarea"||X!=="")&&it(n,X):typeof X=="number"&&it(n,""+X):m!=="suppressContentEditableWarning"&&m!=="suppressHydrationWarning"&&m!=="autoFocus"&&(o.hasOwnProperty(m)?X!=null&&m==="onScroll"&&Xt("scroll",n):X!=null&&O(n,m,X,A))}switch(a){case"input":we(n),Tt(n,c,!1);break;case"textarea":we(n),Sn(n);break;case"option":c.value!=null&&n.setAttribute("value",""+_e(c.value));break;case"select":n.multiple=!!c.multiple,m=c.value,m!=null?zt(n,!!c.multiple,m,!1):c.defaultValue!=null&&zt(n,!!c.multiple,c.defaultValue,!0);break;default:typeof d.onClick=="function"&&(n.onclick=Io)}switch(a){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return Rn(i),null;case 6:if(n&&i.stateNode!=null)Gp(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(a=Gr(Ua.current),Gr(Pi.current),Ho(i)){if(c=i.stateNode,a=i.memoizedProps,c[Ci]=i,(m=c.nodeValue!==a)&&(n=Xn,n!==null))switch(n.tag){case 3:Do(c.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Do(c.nodeValue,a,(n.mode&1)!==0)}m&&(i.flags|=4)}else c=(a.nodeType===9?a:a.ownerDocument).createTextNode(c),c[Ci]=i,i.stateNode=c}return Rn(i),null;case 13:if(jt(Yt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(qt&&jn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Xh(),Es(),i.flags|=98560,m=!1;else if(m=Ho(i),c!==null&&c.dehydrated!==null){if(n===null){if(!m)throw Error(t(318));if(m=i.memoizedState,m=m!==null?m.dehydrated:null,!m)throw Error(t(317));m[Ci]=i}else Es(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Rn(i),m=!1}else li!==null&&(ju(li),li=null),m=!0;if(!m)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Yt.current&1)!==0?hn===0&&(hn=3):Yu())),i.updateQueue!==null&&(i.flags|=4),Rn(i),null);case 4:return Rs(),Uu(n,i),n===null&&ba(i.stateNode.containerInfo),Rn(i),null;case 10:return cu(i.type._context),Rn(i),null;case 17:return Fn(i.type)&&Fo(),Rn(i),null;case 19:if(jt(Yt),m=i.memoizedState,m===null)return Rn(i),null;if(c=(i.flags&128)!==0,A=m.rendering,A===null)if(c)za(m,!1);else{if(hn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(A=$o(n),A!==null){for(i.flags|=128,za(m,!1),c=A.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=a,a=i.child;a!==null;)m=a,n=c,m.flags&=14680066,A=m.alternate,A===null?(m.childLanes=0,m.lanes=n,m.child=null,m.subtreeFlags=0,m.memoizedProps=null,m.memoizedState=null,m.updateQueue=null,m.dependencies=null,m.stateNode=null):(m.childLanes=A.childLanes,m.lanes=A.lanes,m.child=A.child,m.subtreeFlags=0,m.deletions=null,m.memoizedProps=A.memoizedProps,m.memoizedState=A.memoizedState,m.updateQueue=A.updateQueue,m.type=A.type,n=A.dependencies,m.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return Gt(Yt,Yt.current&1|2),i.child}n=n.sibling}m.tail!==null&&$t()>Ns&&(i.flags|=128,c=!0,za(m,!1),i.lanes=4194304)}else{if(!c)if(n=$o(A),n!==null){if(i.flags|=128,c=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),za(m,!0),m.tail===null&&m.tailMode==="hidden"&&!A.alternate&&!qt)return Rn(i),null}else 2*$t()-m.renderingStartTime>Ns&&a!==1073741824&&(i.flags|=128,c=!0,za(m,!1),i.lanes=4194304);m.isBackwards?(A.sibling=i.child,i.child=A):(a=m.last,a!==null?a.sibling=A:i.child=A,m.last=A)}return m.tail!==null?(i=m.tail,m.rendering=i,m.tail=i.sibling,m.renderingStartTime=$t(),i.sibling=null,a=Yt.current,Gt(Yt,c?a&1|2:a&1),i):(Rn(i),null);case 22:case 23:return qu(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?($n&1073741824)!==0&&(Rn(i),i.subtreeFlags&6&&(i.flags|=8192)):Rn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function av(n,i){switch(iu(i),i.tag){case 1:return Fn(i.type)&&Fo(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Rs(),jt(Un),jt(Tn),gu(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return pu(i),null;case 13:if(jt(Yt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Es()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return jt(Yt),null;case 4:return Rs(),null;case 10:return cu(i.type._context),null;case 22:case 23:return qu(),null;case 24:return null;default:return null}}var nl=!1,bn=!1,ov=typeof WeakSet=="function"?WeakSet:Set,je=null;function Cs(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(c){tn(n,i,c)}else a.current=null}function Fu(n,i,a){try{a()}catch(c){tn(n,i,c)}}var Vp=!1;function lv(n,i){if(qc=Mo,n=yh(),zc(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var c=a.getSelection&&a.getSelection();if(c&&c.rangeCount!==0){a=c.anchorNode;var d=c.anchorOffset,m=c.focusNode;c=c.focusOffset;try{a.nodeType,m.nodeType}catch{a=null;break e}var A=0,F=-1,X=-1,ce=0,Ee=0,Te=n,Me=null;t:for(;;){for(var We;Te!==a||d!==0&&Te.nodeType!==3||(F=A+d),Te!==m||c!==0&&Te.nodeType!==3||(X=A+c),Te.nodeType===3&&(A+=Te.nodeValue.length),(We=Te.firstChild)!==null;)Me=Te,Te=We;for(;;){if(Te===n)break t;if(Me===a&&++ce===d&&(F=A),Me===m&&++Ee===c&&(X=A),(We=Te.nextSibling)!==null)break;Te=Me,Me=Te.parentNode}Te=We}a=F===-1||X===-1?null:{start:F,end:X}}else a=null}a=a||{start:0,end:0}}else a=null;for(Yc={focusedElem:n,selectionRange:a},Mo=!1,je=i;je!==null;)if(i=je,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,je=n;else for(;je!==null;){i=je;try{var Ke=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(Ke!==null){var Je=Ke.memoizedProps,sn=Ke.memoizedState,re=i.stateNode,Z=re.getSnapshotBeforeUpdate(i.elementType===i.type?Je:ci(i.type,Je),sn);re.__reactInternalSnapshotBeforeUpdate=Z}break;case 3:var oe=i.stateNode.containerInfo;oe.nodeType===1?oe.textContent="":oe.nodeType===9&&oe.documentElement&&oe.removeChild(oe.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Pe){tn(i,i.return,Pe)}if(n=i.sibling,n!==null){n.return=i.return,je=n;break}je=i.return}return Ke=Vp,Vp=!1,Ke}function Ha(n,i,a){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var d=c=c.next;do{if((d.tag&n)===n){var m=d.destroy;d.destroy=void 0,m!==void 0&&Fu(i,a,m)}d=d.next}while(d!==c)}}function il(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var c=a.create;a.destroy=c()}a=a.next}while(a!==i)}}function Ou(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function Wp(n){var i=n.alternate;i!==null&&(n.alternate=null,Wp(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Ci],delete i[Pa],delete i[Qc],delete i[W_],delete i[X_])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Xp(n){return n.tag===5||n.tag===3||n.tag===4}function jp(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Xp(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function ku(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=Io));else if(c!==4&&(n=n.child,n!==null))for(ku(n,i,a),n=n.sibling;n!==null;)ku(n,i,a),n=n.sibling}function Bu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(Bu(n,i,a),n=n.sibling;n!==null;)Bu(n,i,a),n=n.sibling}var yn=null,ui=!1;function xr(n,i,a){for(a=a.child;a!==null;)$p(n,i,a),a=a.sibling}function $p(n,i,a){if(ae&&typeof ae.onCommitFiberUnmount=="function")try{ae.onCommitFiberUnmount(W,a)}catch{}switch(a.tag){case 5:bn||Cs(a,i);case 6:var c=yn,d=ui;yn=null,xr(n,i,a),yn=c,ui=d,yn!==null&&(ui?(n=yn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):yn.removeChild(a.stateNode));break;case 18:yn!==null&&(ui?(n=yn,a=a.stateNode,n.nodeType===8?Jc(n.parentNode,a):n.nodeType===1&&Jc(n,a),xa(n)):Jc(yn,a.stateNode));break;case 4:c=yn,d=ui,yn=a.stateNode.containerInfo,ui=!0,xr(n,i,a),yn=c,ui=d;break;case 0:case 11:case 14:case 15:if(!bn&&(c=a.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){d=c=c.next;do{var m=d,A=m.destroy;m=m.tag,A!==void 0&&((m&2)!==0||(m&4)!==0)&&Fu(a,i,A),d=d.next}while(d!==c)}xr(n,i,a);break;case 1:if(!bn&&(Cs(a,i),c=a.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=a.memoizedProps,c.state=a.memoizedState,c.componentWillUnmount()}catch(F){tn(a,i,F)}xr(n,i,a);break;case 21:xr(n,i,a);break;case 22:a.mode&1?(bn=(c=bn)||a.memoizedState!==null,xr(n,i,a),bn=c):xr(n,i,a);break;default:xr(n,i,a)}}function qp(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new ov),i.forEach(function(c){var d=_v.bind(null,n,c);a.has(c)||(a.add(c),c.then(d,d))})}}function di(n,i){var a=i.deletions;if(a!==null)for(var c=0;c<a.length;c++){var d=a[c];try{var m=n,A=i,F=A;e:for(;F!==null;){switch(F.tag){case 5:yn=F.stateNode,ui=!1;break e;case 3:yn=F.stateNode.containerInfo,ui=!0;break e;case 4:yn=F.stateNode.containerInfo,ui=!0;break e}F=F.return}if(yn===null)throw Error(t(160));$p(m,A,d),yn=null,ui=!1;var X=d.alternate;X!==null&&(X.return=null),d.return=null}catch(ce){tn(d,i,ce)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)Yp(i,n),i=i.sibling}function Yp(n,i){var a=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(di(i,n),Li(n),c&4){try{Ha(3,n,n.return),il(3,n)}catch(Je){tn(n,n.return,Je)}try{Ha(5,n,n.return)}catch(Je){tn(n,n.return,Je)}}break;case 1:di(i,n),Li(n),c&512&&a!==null&&Cs(a,a.return);break;case 5:if(di(i,n),Li(n),c&512&&a!==null&&Cs(a,a.return),n.flags&32){var d=n.stateNode;try{it(d,"")}catch(Je){tn(n,n.return,Je)}}if(c&4&&(d=n.stateNode,d!=null)){var m=n.memoizedProps,A=a!==null?a.memoizedProps:m,F=n.type,X=n.updateQueue;if(n.updateQueue=null,X!==null)try{F==="input"&&m.type==="radio"&&m.name!=null&&Et(d,m),Ne(F,A);var ce=Ne(F,m);for(A=0;A<X.length;A+=2){var Ee=X[A],Te=X[A+1];Ee==="style"?ne(d,Te):Ee==="dangerouslySetInnerHTML"?Jt(d,Te):Ee==="children"?it(d,Te):O(d,Ee,Te,ce)}switch(F){case"input":Vt(d,m);break;case"textarea":q(d,m);break;case"select":var Me=d._wrapperState.wasMultiple;d._wrapperState.wasMultiple=!!m.multiple;var We=m.value;We!=null?zt(d,!!m.multiple,We,!1):Me!==!!m.multiple&&(m.defaultValue!=null?zt(d,!!m.multiple,m.defaultValue,!0):zt(d,!!m.multiple,m.multiple?[]:"",!1))}d[Pa]=m}catch(Je){tn(n,n.return,Je)}}break;case 6:if(di(i,n),Li(n),c&4){if(n.stateNode===null)throw Error(t(162));d=n.stateNode,m=n.memoizedProps;try{d.nodeValue=m}catch(Je){tn(n,n.return,Je)}}break;case 3:if(di(i,n),Li(n),c&4&&a!==null&&a.memoizedState.isDehydrated)try{xa(i.containerInfo)}catch(Je){tn(n,n.return,Je)}break;case 4:di(i,n),Li(n);break;case 13:di(i,n),Li(n),d=n.child,d.flags&8192&&(m=d.memoizedState!==null,d.stateNode.isHidden=m,!m||d.alternate!==null&&d.alternate.memoizedState!==null||(Gu=$t())),c&4&&qp(n);break;case 22:if(Ee=a!==null&&a.memoizedState!==null,n.mode&1?(bn=(ce=bn)||Ee,di(i,n),bn=ce):di(i,n),Li(n),c&8192){if(ce=n.memoizedState!==null,(n.stateNode.isHidden=ce)&&!Ee&&(n.mode&1)!==0)for(je=n,Ee=n.child;Ee!==null;){for(Te=je=Ee;je!==null;){switch(Me=je,We=Me.child,Me.tag){case 0:case 11:case 14:case 15:Ha(4,Me,Me.return);break;case 1:Cs(Me,Me.return);var Ke=Me.stateNode;if(typeof Ke.componentWillUnmount=="function"){c=Me,a=Me.return;try{i=c,Ke.props=i.memoizedProps,Ke.state=i.memoizedState,Ke.componentWillUnmount()}catch(Je){tn(c,a,Je)}}break;case 5:Cs(Me,Me.return);break;case 22:if(Me.memoizedState!==null){Jp(Te);continue}}We!==null?(We.return=Me,je=We):Jp(Te)}Ee=Ee.sibling}e:for(Ee=null,Te=n;;){if(Te.tag===5){if(Ee===null){Ee=Te;try{d=Te.stateNode,ce?(m=d.style,typeof m.setProperty=="function"?m.setProperty("display","none","important"):m.display="none"):(F=Te.stateNode,X=Te.memoizedProps.style,A=X!=null&&X.hasOwnProperty("display")?X.display:null,F.style.display=R("display",A))}catch(Je){tn(n,n.return,Je)}}}else if(Te.tag===6){if(Ee===null)try{Te.stateNode.nodeValue=ce?"":Te.memoizedProps}catch(Je){tn(n,n.return,Je)}}else if((Te.tag!==22&&Te.tag!==23||Te.memoizedState===null||Te===n)&&Te.child!==null){Te.child.return=Te,Te=Te.child;continue}if(Te===n)break e;for(;Te.sibling===null;){if(Te.return===null||Te.return===n)break e;Ee===Te&&(Ee=null),Te=Te.return}Ee===Te&&(Ee=null),Te.sibling.return=Te.return,Te=Te.sibling}}break;case 19:di(i,n),Li(n),c&4&&qp(n);break;case 21:break;default:di(i,n),Li(n)}}function Li(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(Xp(a)){var c=a;break e}a=a.return}throw Error(t(160))}switch(c.tag){case 5:var d=c.stateNode;c.flags&32&&(it(d,""),c.flags&=-33);var m=jp(n);Bu(n,m,d);break;case 3:case 4:var A=c.stateNode.containerInfo,F=jp(n);ku(n,F,A);break;default:throw Error(t(161))}}catch(X){tn(n,n.return,X)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function cv(n,i,a){je=n,Kp(n)}function Kp(n,i,a){for(var c=(n.mode&1)!==0;je!==null;){var d=je,m=d.child;if(d.tag===22&&c){var A=d.memoizedState!==null||nl;if(!A){var F=d.alternate,X=F!==null&&F.memoizedState!==null||bn;F=nl;var ce=bn;if(nl=A,(bn=X)&&!ce)for(je=d;je!==null;)A=je,X=A.child,A.tag===22&&A.memoizedState!==null?Qp(d):X!==null?(X.return=A,je=X):Qp(d);for(;m!==null;)je=m,Kp(m),m=m.sibling;je=d,nl=F,bn=ce}Zp(n)}else(d.subtreeFlags&8772)!==0&&m!==null?(m.return=d,je=m):Zp(n)}}function Zp(n){for(;je!==null;){var i=je;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:bn||il(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!bn)if(a===null)c.componentDidMount();else{var d=i.elementType===i.type?a.memoizedProps:ci(i.type,a.memoizedProps);c.componentDidUpdate(d,a.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var m=i.updateQueue;m!==null&&Jh(i,m,c);break;case 3:var A=i.updateQueue;if(A!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}Jh(i,A,a)}break;case 5:var F=i.stateNode;if(a===null&&i.flags&4){a=F;var X=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":X.autoFocus&&a.focus();break;case"img":X.src&&(a.src=X.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var ce=i.alternate;if(ce!==null){var Ee=ce.memoizedState;if(Ee!==null){var Te=Ee.dehydrated;Te!==null&&xa(Te)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}bn||i.flags&512&&Ou(i)}catch(Me){tn(i,i.return,Me)}}if(i===n){je=null;break}if(a=i.sibling,a!==null){a.return=i.return,je=a;break}je=i.return}}function Jp(n){for(;je!==null;){var i=je;if(i===n){je=null;break}var a=i.sibling;if(a!==null){a.return=i.return,je=a;break}je=i.return}}function Qp(n){for(;je!==null;){var i=je;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{il(4,i)}catch(X){tn(i,a,X)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var d=i.return;try{c.componentDidMount()}catch(X){tn(i,d,X)}}var m=i.return;try{Ou(i)}catch(X){tn(i,m,X)}break;case 5:var A=i.return;try{Ou(i)}catch(X){tn(i,A,X)}}}catch(X){tn(i,i.return,X)}if(i===n){je=null;break}var F=i.sibling;if(F!==null){F.return=i.return,je=F;break}je=i.return}}var uv=Math.ceil,rl=D.ReactCurrentDispatcher,zu=D.ReactCurrentOwner,ei=D.ReactCurrentBatchConfig,Rt=0,_n=null,on=null,Mn=0,$n=0,Ps=pr(0),hn=0,Ga=null,Wr=0,sl=0,Hu=0,Va=null,kn=null,Gu=0,Ns=1/0,qi=null,al=!1,Vu=null,Sr=null,ol=!1,yr=null,ll=0,Wa=0,Wu=null,cl=-1,ul=0;function Dn(){return(Rt&6)!==0?$t():cl!==-1?cl:cl=$t()}function Mr(n){return(n.mode&1)===0?1:(Rt&2)!==0&&Mn!==0?Mn&-Mn:$_.transition!==null?(ul===0&&(ul=Ut()),ul):(n=Qe,n!==0||(n=window.event,n=n===void 0?16:th(n.type)),n)}function fi(n,i,a,c){if(50<Wa)throw Wa=0,Wu=null,Error(t(185));Qt(n,a,c),((Rt&2)===0||n!==_n)&&(n===_n&&((Rt&2)===0&&(sl|=a),hn===4&&Er(n,Mn)),Bn(n,c),a===1&&Rt===0&&(i.mode&1)===0&&(Ns=$t()+500,ko&&gr()))}function Bn(n,i){var a=n.callbackNode;_t(n,i);var c=gt(n,n===_n?Mn:0);if(c===0)a!==null&&pa(a),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(a!=null&&pa(a),i===1)n.tag===0?j_(tm.bind(null,n)):zh(tm.bind(null,n)),G_(function(){(Rt&6)===0&&gr()}),a=null;else{switch(Ri(c)){case 1:a=ma;break;case 4:a=xo;break;case 16:a=us;break;case 536870912:a=b;break;default:a=us}a=cm(a,em.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function em(n,i){if(cl=-1,ul=0,(Rt&6)!==0)throw Error(t(327));var a=n.callbackNode;if(Ls()&&n.callbackNode!==a)return null;var c=gt(n,n===_n?Mn:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=dl(n,c);else{i=c;var d=Rt;Rt|=2;var m=im();(_n!==n||Mn!==i)&&(qi=null,Ns=$t()+500,jr(n,i));do try{hv();break}catch(F){nm(n,F)}while(!0);lu(),rl.current=m,Rt=d,on!==null?i=0:(_n=null,Mn=0,i=hn)}if(i!==0){if(i===2&&(d=Ht(n),d!==0&&(c=d,i=Xu(n,d))),i===1)throw a=Ga,jr(n,0),Er(n,c),Bn(n,$t()),a;if(i===6)Er(n,c);else{if(d=n.current.alternate,(c&30)===0&&!dv(d)&&(i=dl(n,c),i===2&&(m=Ht(n),m!==0&&(c=m,i=Xu(n,m))),i===1))throw a=Ga,jr(n,0),Er(n,c),Bn(n,$t()),a;switch(n.finishedWork=d,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:$r(n,kn,qi);break;case 3:if(Er(n,c),(c&130023424)===c&&(i=Gu+500-$t(),10<i)){if(gt(n,0)!==0)break;if(d=n.suspendedLanes,(d&c)!==c){Dn(),n.pingedLanes|=n.suspendedLanes&d;break}n.timeoutHandle=Zc($r.bind(null,n,kn,qi),i);break}$r(n,kn,qi);break;case 4:if(Er(n,c),(c&4194240)===c)break;for(i=n.eventTimes,d=-1;0<c;){var A=31-Q(c);m=1<<A,A=i[A],A>d&&(d=A),c&=~m}if(c=d,c=$t()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*uv(c/1960))-c,10<c){n.timeoutHandle=Zc($r.bind(null,n,kn,qi),c);break}$r(n,kn,qi);break;case 5:$r(n,kn,qi);break;default:throw Error(t(329))}}}return Bn(n,$t()),n.callbackNode===a?em.bind(null,n):null}function Xu(n,i){var a=Va;return n.current.memoizedState.isDehydrated&&(jr(n,i).flags|=256),n=dl(n,i),n!==2&&(i=kn,kn=a,i!==null&&ju(i)),n}function ju(n){kn===null?kn=n:kn.push.apply(kn,n)}function dv(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var c=0;c<a.length;c++){var d=a[c],m=d.getSnapshot;d=d.value;try{if(!oi(m(),d))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Er(n,i){for(i&=~Hu,i&=~sl,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-Q(i),c=1<<a;n[a]=-1,i&=~c}}function tm(n){if((Rt&6)!==0)throw Error(t(327));Ls();var i=gt(n,0);if((i&1)===0)return Bn(n,$t()),null;var a=dl(n,i);if(n.tag!==0&&a===2){var c=Ht(n);c!==0&&(i=c,a=Xu(n,c))}if(a===1)throw a=Ga,jr(n,0),Er(n,i),Bn(n,$t()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,$r(n,kn,qi),Bn(n,$t()),null}function $u(n,i){var a=Rt;Rt|=1;try{return n(i)}finally{Rt=a,Rt===0&&(Ns=$t()+500,ko&&gr())}}function Xr(n){yr!==null&&yr.tag===0&&(Rt&6)===0&&Ls();var i=Rt;Rt|=1;var a=ei.transition,c=Qe;try{if(ei.transition=null,Qe=1,n)return n()}finally{Qe=c,ei.transition=a,Rt=i,(Rt&6)===0&&gr()}}function qu(){$n=Ps.current,jt(Ps)}function jr(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,H_(a)),on!==null)for(a=on.return;a!==null;){var c=a;switch(iu(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&Fo();break;case 3:Rs(),jt(Un),jt(Tn),gu();break;case 5:pu(c);break;case 4:Rs();break;case 13:jt(Yt);break;case 19:jt(Yt);break;case 10:cu(c.type._context);break;case 22:case 23:qu()}a=a.return}if(_n=n,on=n=wr(n.current,null),Mn=$n=i,hn=0,Ga=null,Hu=sl=Wr=0,kn=Va=null,Hr!==null){for(i=0;i<Hr.length;i++)if(a=Hr[i],c=a.interleaved,c!==null){a.interleaved=null;var d=c.next,m=a.pending;if(m!==null){var A=m.next;m.next=d,c.next=A}a.pending=c}Hr=null}return n}function nm(n,i){do{var a=on;try{if(lu(),qo.current=Jo,Yo){for(var c=Kt.memoizedState;c!==null;){var d=c.queue;d!==null&&(d.pending=null),c=c.next}Yo=!1}if(Vr=0,gn=fn=Kt=null,Fa=!1,Oa=0,zu.current=null,a===null||a.return===null){hn=1,Ga=i,on=null;break}e:{var m=n,A=a.return,F=a,X=i;if(i=Mn,F.flags|=32768,X!==null&&typeof X=="object"&&typeof X.then=="function"){var ce=X,Ee=F,Te=Ee.tag;if((Ee.mode&1)===0&&(Te===0||Te===11||Te===15)){var Me=Ee.alternate;Me?(Ee.updateQueue=Me.updateQueue,Ee.memoizedState=Me.memoizedState,Ee.lanes=Me.lanes):(Ee.updateQueue=null,Ee.memoizedState=null)}var We=Rp(A);if(We!==null){We.flags&=-257,bp(We,A,F,m,i),We.mode&1&&Ap(m,ce,i),i=We,X=ce;var Ke=i.updateQueue;if(Ke===null){var Je=new Set;Je.add(X),i.updateQueue=Je}else Ke.add(X);break e}else{if((i&1)===0){Ap(m,ce,i),Yu();break e}X=Error(t(426))}}else if(qt&&F.mode&1){var sn=Rp(A);if(sn!==null){(sn.flags&65536)===0&&(sn.flags|=256),bp(sn,A,F,m,i),au(bs(X,F));break e}}m=X=bs(X,F),hn!==4&&(hn=2),Va===null?Va=[m]:Va.push(m),m=A;do{switch(m.tag){case 3:m.flags|=65536,i&=-i,m.lanes|=i;var re=wp(m,X,i);Zh(m,re);break e;case 1:F=X;var Z=m.type,oe=m.stateNode;if((m.flags&128)===0&&(typeof Z.getDerivedStateFromError=="function"||oe!==null&&typeof oe.componentDidCatch=="function"&&(Sr===null||!Sr.has(oe)))){m.flags|=65536,i&=-i,m.lanes|=i;var Pe=Tp(m,F,i);Zh(m,Pe);break e}}m=m.return}while(m!==null)}sm(a)}catch(et){i=et,on===a&&a!==null&&(on=a=a.return);continue}break}while(!0)}function im(){var n=rl.current;return rl.current=Jo,n===null?Jo:n}function Yu(){(hn===0||hn===3||hn===2)&&(hn=4),_n===null||(Wr&268435455)===0&&(sl&268435455)===0||Er(_n,Mn)}function dl(n,i){var a=Rt;Rt|=2;var c=im();(_n!==n||Mn!==i)&&(qi=null,jr(n,i));do try{fv();break}catch(d){nm(n,d)}while(!0);if(lu(),Rt=a,rl.current=c,on!==null)throw Error(t(261));return _n=null,Mn=0,hn}function fv(){for(;on!==null;)rm(on)}function hv(){for(;on!==null&&!Fr();)rm(on)}function rm(n){var i=lm(n.alternate,n,$n);n.memoizedProps=n.pendingProps,i===null?sm(n):on=i,zu.current=null}function sm(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=sv(a,i,$n),a!==null){on=a;return}}else{if(a=av(a,i),a!==null){a.flags&=32767,on=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{hn=6,on=null;return}}if(i=i.sibling,i!==null){on=i;return}on=i=n}while(i!==null);hn===0&&(hn=5)}function $r(n,i,a){var c=Qe,d=ei.transition;try{ei.transition=null,Qe=1,pv(n,i,a,c)}finally{ei.transition=d,Qe=c}return null}function pv(n,i,a,c){do Ls();while(yr!==null);if((Rt&6)!==0)throw Error(t(327));a=n.finishedWork;var d=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var m=a.lanes|a.childLanes;if(Ye(n,m),n===_n&&(on=_n=null,Mn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||ol||(ol=!0,cm(us,function(){return Ls(),null})),m=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||m){m=ei.transition,ei.transition=null;var A=Qe;Qe=1;var F=Rt;Rt|=4,zu.current=null,lv(n,a),Yp(a,n),I_(Yc),Mo=!!qc,Yc=qc=null,n.current=a,cv(a),bc(),Rt=F,Qe=A,ei.transition=m}else n.current=a;if(ol&&(ol=!1,yr=n,ll=d),m=n.pendingLanes,m===0&&(Sr=null),ie(a.stateNode),Bn(n,$t()),i!==null)for(c=n.onRecoverableError,a=0;a<i.length;a++)d=i[a],c(d.value,{componentStack:d.stack,digest:d.digest});if(al)throw al=!1,n=Vu,Vu=null,n;return(ll&1)!==0&&n.tag!==0&&Ls(),m=n.pendingLanes,(m&1)!==0?n===Wu?Wa++:(Wa=0,Wu=n):Wa=0,gr(),null}function Ls(){if(yr!==null){var n=Ri(ll),i=ei.transition,a=Qe;try{if(ei.transition=null,Qe=16>n?16:n,yr===null)var c=!1;else{if(n=yr,yr=null,ll=0,(Rt&6)!==0)throw Error(t(331));var d=Rt;for(Rt|=4,je=n.current;je!==null;){var m=je,A=m.child;if((je.flags&16)!==0){var F=m.deletions;if(F!==null){for(var X=0;X<F.length;X++){var ce=F[X];for(je=ce;je!==null;){var Ee=je;switch(Ee.tag){case 0:case 11:case 15:Ha(8,Ee,m)}var Te=Ee.child;if(Te!==null)Te.return=Ee,je=Te;else for(;je!==null;){Ee=je;var Me=Ee.sibling,We=Ee.return;if(Wp(Ee),Ee===ce){je=null;break}if(Me!==null){Me.return=We,je=Me;break}je=We}}}var Ke=m.alternate;if(Ke!==null){var Je=Ke.child;if(Je!==null){Ke.child=null;do{var sn=Je.sibling;Je.sibling=null,Je=sn}while(Je!==null)}}je=m}}if((m.subtreeFlags&2064)!==0&&A!==null)A.return=m,je=A;else e:for(;je!==null;){if(m=je,(m.flags&2048)!==0)switch(m.tag){case 0:case 11:case 15:Ha(9,m,m.return)}var re=m.sibling;if(re!==null){re.return=m.return,je=re;break e}je=m.return}}var Z=n.current;for(je=Z;je!==null;){A=je;var oe=A.child;if((A.subtreeFlags&2064)!==0&&oe!==null)oe.return=A,je=oe;else e:for(A=Z;je!==null;){if(F=je,(F.flags&2048)!==0)try{switch(F.tag){case 0:case 11:case 15:il(9,F)}}catch(et){tn(F,F.return,et)}if(F===A){je=null;break e}var Pe=F.sibling;if(Pe!==null){Pe.return=F.return,je=Pe;break e}je=F.return}}if(Rt=d,gr(),ae&&typeof ae.onPostCommitFiberRoot=="function")try{ae.onPostCommitFiberRoot(W,n)}catch{}c=!0}return c}finally{Qe=a,ei.transition=i}}return!1}function am(n,i,a){i=bs(a,i),i=wp(n,i,1),n=vr(n,i,1),i=Dn(),n!==null&&(Qt(n,1,i),Bn(n,i))}function tn(n,i,a){if(n.tag===3)am(n,n,a);else for(;i!==null;){if(i.tag===3){am(i,n,a);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(Sr===null||!Sr.has(c))){n=bs(a,n),n=Tp(i,n,1),i=vr(i,n,1),n=Dn(),i!==null&&(Qt(i,1,n),Bn(i,n));break}}i=i.return}}function mv(n,i,a){var c=n.pingCache;c!==null&&c.delete(i),i=Dn(),n.pingedLanes|=n.suspendedLanes&a,_n===n&&(Mn&a)===a&&(hn===4||hn===3&&(Mn&130023424)===Mn&&500>$t()-Gu?jr(n,0):Hu|=a),Bn(n,i)}function om(n,i){i===0&&((n.mode&1)===0?i=1:(i=nt,nt<<=1,(nt&130023424)===0&&(nt=4194304)));var a=Dn();n=Xi(n,i),n!==null&&(Qt(n,i,a),Bn(n,a))}function gv(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),om(n,a)}function _v(n,i){var a=0;switch(n.tag){case 13:var c=n.stateNode,d=n.memoizedState;d!==null&&(a=d.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),om(n,a)}var lm;lm=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||Un.current)On=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return On=!1,rv(n,i,a);On=(n.flags&131072)!==0}else On=!1,qt&&(i.flags&1048576)!==0&&Hh(i,zo,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;tl(n,i),n=i.pendingProps;var d=Ss(i,Tn.current);As(i,a),d=xu(null,i,c,n,d,a);var m=Su();return i.flags|=1,typeof d=="object"&&d!==null&&typeof d.render=="function"&&d.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Fn(c)?(m=!0,Oo(i)):m=!1,i.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,fu(i),d.updater=Qo,i.stateNode=d,d._reactInternals=i,Au(i,c,n,a),i=Pu(null,i,c,!0,m,a)):(i.tag=0,qt&&m&&nu(i),Ln(null,i,d,a),i=i.child),i;case 16:c=i.elementType;e:{switch(tl(n,i),n=i.pendingProps,d=c._init,c=d(c._payload),i.type=c,d=i.tag=xv(c),n=ci(c,n),d){case 0:i=Cu(null,i,c,n,a);break e;case 1:i=Ip(null,i,c,n,a);break e;case 11:i=Cp(null,i,c,n,a);break e;case 14:i=Pp(null,i,c,ci(c.type,n),a);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:ci(c,d),Cu(n,i,c,d,a);case 1:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:ci(c,d),Ip(n,i,c,d,a);case 3:e:{if(Up(i),n===null)throw Error(t(387));c=i.pendingProps,m=i.memoizedState,d=m.element,Kh(n,i),jo(i,c,null,a);var A=i.memoizedState;if(c=A.element,m.isDehydrated)if(m={element:c,isDehydrated:!1,cache:A.cache,pendingSuspenseBoundaries:A.pendingSuspenseBoundaries,transitions:A.transitions},i.updateQueue.baseState=m,i.memoizedState=m,i.flags&256){d=bs(Error(t(423)),i),i=Fp(n,i,c,a,d);break e}else if(c!==d){d=bs(Error(t(424)),i),i=Fp(n,i,c,a,d);break e}else for(jn=hr(i.stateNode.containerInfo.firstChild),Xn=i,qt=!0,li=null,a=qh(i,null,c,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Es(),c===d){i=$i(n,i,a);break e}Ln(n,i,c,a)}i=i.child}return i;case 5:return Qh(i),n===null&&su(i),c=i.type,d=i.pendingProps,m=n!==null?n.memoizedProps:null,A=d.children,Kc(c,d)?A=null:m!==null&&Kc(c,m)&&(i.flags|=32),Dp(n,i),Ln(n,i,A,a),i.child;case 6:return n===null&&su(i),null;case 13:return Op(n,i,a);case 4:return hu(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=ws(i,null,c,a):Ln(n,i,c,a),i.child;case 11:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:ci(c,d),Cp(n,i,c,d,a);case 7:return Ln(n,i,i.pendingProps,a),i.child;case 8:return Ln(n,i,i.pendingProps.children,a),i.child;case 12:return Ln(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(c=i.type._context,d=i.pendingProps,m=i.memoizedProps,A=d.value,Gt(Vo,c._currentValue),c._currentValue=A,m!==null)if(oi(m.value,A)){if(m.children===d.children&&!Un.current){i=$i(n,i,a);break e}}else for(m=i.child,m!==null&&(m.return=i);m!==null;){var F=m.dependencies;if(F!==null){A=m.child;for(var X=F.firstContext;X!==null;){if(X.context===c){if(m.tag===1){X=ji(-1,a&-a),X.tag=2;var ce=m.updateQueue;if(ce!==null){ce=ce.shared;var Ee=ce.pending;Ee===null?X.next=X:(X.next=Ee.next,Ee.next=X),ce.pending=X}}m.lanes|=a,X=m.alternate,X!==null&&(X.lanes|=a),uu(m.return,a,i),F.lanes|=a;break}X=X.next}}else if(m.tag===10)A=m.type===i.type?null:m.child;else if(m.tag===18){if(A=m.return,A===null)throw Error(t(341));A.lanes|=a,F=A.alternate,F!==null&&(F.lanes|=a),uu(A,a,i),A=m.sibling}else A=m.child;if(A!==null)A.return=m;else for(A=m;A!==null;){if(A===i){A=null;break}if(m=A.sibling,m!==null){m.return=A.return,A=m;break}A=A.return}m=A}Ln(n,i,d.children,a),i=i.child}return i;case 9:return d=i.type,c=i.pendingProps.children,As(i,a),d=Jn(d),c=c(d),i.flags|=1,Ln(n,i,c,a),i.child;case 14:return c=i.type,d=ci(c,i.pendingProps),d=ci(c.type,d),Pp(n,i,c,d,a);case 15:return Np(n,i,i.type,i.pendingProps,a);case 17:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:ci(c,d),tl(n,i),i.tag=1,Fn(c)?(n=!0,Oo(i)):n=!1,As(i,a),Mp(i,c,d),Au(i,c,d,a),Pu(null,i,c,!0,n,a);case 19:return Bp(n,i,a);case 22:return Lp(n,i,a)}throw Error(t(156,i.tag))};function cm(n,i){return ha(n,i)}function vv(n,i,a,c){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ti(n,i,a,c){return new vv(n,i,a,c)}function Ku(n){return n=n.prototype,!(!n||!n.isReactComponent)}function xv(n){if(typeof n=="function")return Ku(n)?1:0;if(n!=null){if(n=n.$$typeof,n===te)return 11;if(n===ee)return 14}return 2}function wr(n,i){var a=n.alternate;return a===null?(a=ti(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function fl(n,i,a,c,d,m){var A=2;if(c=n,typeof n=="function")Ku(n)&&(A=1);else if(typeof n=="string")A=5;else e:switch(n){case v:return qr(a.children,d,m,i);case C:A=8,d|=8;break;case z:return n=ti(12,a,i,d|2),n.elementType=z,n.lanes=m,n;case V:return n=ti(13,a,i,d),n.elementType=V,n.lanes=m,n;case se:return n=ti(19,a,i,d),n.elementType=se,n.lanes=m,n;case $:return hl(a,d,m,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case I:A=10;break e;case j:A=9;break e;case te:A=11;break e;case ee:A=14;break e;case ue:A=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=ti(A,a,i,d),i.elementType=n,i.type=c,i.lanes=m,i}function qr(n,i,a,c){return n=ti(7,n,c,i),n.lanes=a,n}function hl(n,i,a,c){return n=ti(22,n,c,i),n.elementType=$,n.lanes=a,n.stateNode={isHidden:!1},n}function Zu(n,i,a){return n=ti(6,n,null,i),n.lanes=a,n}function Ju(n,i,a){return i=ti(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function Sv(n,i,a,c,d){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Lt(0),this.expirationTimes=Lt(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Lt(0),this.identifierPrefix=c,this.onRecoverableError=d,this.mutableSourceEagerHydrationData=null}function Qu(n,i,a,c,d,m,A,F,X){return n=new Sv(n,i,a,F,X),i===1?(i=1,m===!0&&(i|=8)):i=0,m=ti(3,null,null,i),n.current=m,m.stateNode=n,m.memoizedState={element:c,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},fu(m),n}function yv(n,i,a){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:N,key:c==null?null:""+c,children:n,containerInfo:i,implementation:a}}function um(n){if(!n)return mr;n=n._reactInternals;e:{if(Ti(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Fn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(Fn(a))return kh(n,a,i)}return i}function dm(n,i,a,c,d,m,A,F,X){return n=Qu(a,c,!0,n,d,m,A,F,X),n.context=um(null),a=n.current,c=Dn(),d=Mr(a),m=ji(c,d),m.callback=i??null,vr(a,m,d),n.current.lanes=d,Qt(n,d,c),Bn(n,c),n}function pl(n,i,a,c){var d=i.current,m=Dn(),A=Mr(d);return a=um(a),i.context===null?i.context=a:i.pendingContext=a,i=ji(m,A),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=vr(d,i,A),n!==null&&(fi(n,d,A,m),Xo(n,d,A)),A}function ml(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function fm(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function ed(n,i){fm(n,i),(n=n.alternate)&&fm(n,i)}function Mv(){return null}var hm=typeof reportError=="function"?reportError:function(n){console.error(n)};function td(n){this._internalRoot=n}gl.prototype.render=td.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));pl(n,i,null,null)},gl.prototype.unmount=td.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;Xr(function(){pl(null,n,null,null)}),i[Hi]=null}};function gl(n){this._internalRoot=n}gl.prototype.unstable_scheduleHydration=function(n){if(n){var i=bi();n={blockedOn:null,target:n,priority:i};for(var a=0;a<ur.length&&i!==0&&i<ur[a].priority;a++);ur.splice(a,0,n),a===0&&Qf(n)}};function nd(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function _l(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function pm(){}function Ev(n,i,a,c,d){if(d){if(typeof c=="function"){var m=c;c=function(){var ce=ml(A);m.call(ce)}}var A=dm(i,c,n,0,null,!1,!1,"",pm);return n._reactRootContainer=A,n[Hi]=A.current,ba(n.nodeType===8?n.parentNode:n),Xr(),A}for(;d=n.lastChild;)n.removeChild(d);if(typeof c=="function"){var F=c;c=function(){var ce=ml(X);F.call(ce)}}var X=Qu(n,0,!1,null,null,!1,!1,"",pm);return n._reactRootContainer=X,n[Hi]=X.current,ba(n.nodeType===8?n.parentNode:n),Xr(function(){pl(i,X,a,c)}),X}function vl(n,i,a,c,d){var m=a._reactRootContainer;if(m){var A=m;if(typeof d=="function"){var F=d;d=function(){var X=ml(A);F.call(X)}}pl(i,A,n,d)}else A=Ev(a,i,n,d,c);return ml(A)}un=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=rt(i.pendingLanes);a!==0&&(cn(i,a|1),Bn(i,$t()),(Rt&6)===0&&(Ns=$t()+500,gr()))}break;case 13:Xr(function(){var c=Xi(n,1);if(c!==null){var d=Dn();fi(c,n,1,d)}}),ed(n,1)}},lr=function(n){if(n.tag===13){var i=Xi(n,134217728);if(i!==null){var a=Dn();fi(i,n,134217728,a)}ed(n,134217728)}},ai=function(n){if(n.tag===13){var i=Mr(n),a=Xi(n,i);if(a!==null){var c=Dn();fi(a,n,i,c)}ed(n,i)}},bi=function(){return Qe},St=function(n,i){var a=Qe;try{return Qe=n,i()}finally{Qe=a}},pe=function(n,i,a){switch(i){case"input":if(Vt(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var c=a[i];if(c!==n&&c.form===n.form){var d=Uo(c);if(!d)throw Error(t(90));tt(c),Vt(c,d)}}}break;case"textarea":q(n,a);break;case"select":i=a.value,i!=null&&zt(n,!!a.multiple,i,!1)}},Re=$u,Oe=Xr;var wv={usingClientEntryPoint:!1,Events:[Na,vs,Uo,fe,Se,$u]},Xa={findFiberByHostInstance:Or,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Tv={bundleType:Xa.bundleType,version:Xa.version,rendererPackageName:Xa.rendererPackageName,rendererConfig:Xa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:D.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=fa(n),n===null?null:n.stateNode},findFiberByHostInstance:Xa.findFiberByHostInstance||Mv,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var xl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!xl.isDisabled&&xl.supportsFiber)try{W=xl.inject(Tv),ae=xl}catch{}}return zn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=wv,zn.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!nd(i))throw Error(t(200));return yv(n,i,null,a)},zn.createRoot=function(n,i){if(!nd(n))throw Error(t(299));var a=!1,c="",d=hm;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(d=i.onRecoverableError)),i=Qu(n,1,!1,null,null,a,!1,c,d),n[Hi]=i.current,ba(n.nodeType===8?n.parentNode:n),new td(i)},zn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=fa(i),n=n===null?null:n.stateNode,n},zn.flushSync=function(n){return Xr(n)},zn.hydrate=function(n,i,a){if(!_l(i))throw Error(t(200));return vl(null,n,i,!0,a)},zn.hydrateRoot=function(n,i,a){if(!nd(n))throw Error(t(405));var c=a!=null&&a.hydratedSources||null,d=!1,m="",A=hm;if(a!=null&&(a.unstable_strictMode===!0&&(d=!0),a.identifierPrefix!==void 0&&(m=a.identifierPrefix),a.onRecoverableError!==void 0&&(A=a.onRecoverableError)),i=dm(i,null,n,1,a??null,d,!1,m,A),n[Hi]=i.current,ba(n),c)for(n=0;n<c.length;n++)a=c[n],d=a._getVersion,d=d(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,d]:i.mutableSourceEagerHydrationData.push(a,d);return new gl(i)},zn.render=function(n,i,a){if(!_l(i))throw Error(t(200));return vl(null,n,i,!1,a)},zn.unmountComponentAtNode=function(n){if(!_l(n))throw Error(t(40));return n._reactRootContainer?(Xr(function(){vl(null,null,n,!1,function(){n._reactRootContainer=null,n[Hi]=null})}),!0):!1},zn.unstable_batchedUpdates=$u,zn.unstable_renderSubtreeIntoContainer=function(n,i,a,c){if(!_l(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return vl(n,i,a,!1,c)},zn.version="18.3.1-next-f1338f8080-20240426",zn}var Mm;function Dv(){if(Mm)return sd.exports;Mm=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),sd.exports=Lv(),sd.exports}var Em;function Iv(){if(Em)return Sl;Em=1;var r=Dv();return Sl.createRoot=r.createRoot,Sl.hydrateRoot=r.hydrateRoot,Sl}var Uv=Iv();const so="cami_hud_pw_v1",V0="cami_hud_settings_v1",W0="../data/council/status.json",X0="https://ntfy.sh",Fv="https://cami-box.tail12e81d.ts.net",j0=r=>r&&!(location.protocol==="https:"&&r.startsWith("http:"))?r:Fv,Ov=25e3,wm="realtime voice needs the Mac app",Tm="wake word needs the Mac app",$0="cami_api_pw_v1";function Gd(){try{return localStorage.getItem($0)}catch{return null}}let eo=null;async function Zl(r,e={}){const t=Gd();if(!t)throw new Error("set the Cami password in Settings");const s=j0(aa().cami_api_url).trim().replace(/\/+$/,"");for(let o=0;;o++){if(!eo){const u=await fetch(`${s}/api/login`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:t})}),f=await u.json().catch(()=>({}));if(!u.ok||!f.ok||!f.token)throw new Error("Cami login refused: check the Cami password in Settings");eo=f.token}const l=await fetch(`${s}${r}`,{...e,cache:"no-store",headers:{...e.headers,Authorization:`Bearer ${eo}`}});if(l.status===401&&o===0){eo=null;continue}return l}}async function ld(r){try{const e=await Zl(r,{method:"POST"}),t=await e.json().catch(()=>({}));return e.ok?{ok:!0,...t}:{ok:!1,error:String(t.error||`Cami API HTTP ${e.status}`)}}catch(e){return{ok:!1,error:e instanceof Error?e.message:String(e)}}}const to={};function er(r,e){const t=to[r];if(t)for(const s of t)try{s(e)}catch{}}let cc="",es="",uc="",dc="",Ks=null,Jl="",Am=null,ao=null,Vd="";const Rm=new Set;function aa(){try{return JSON.parse(localStorage.getItem(V0)||"{}")}catch{return{}}}function kv(r){const e=aa();localStorage.setItem(V0,JSON.stringify({...e,...r}))}function ta(){if(cc)return cc;try{return localStorage.getItem(so)||""}catch{return""}}function q0(r,e){cc=r;try{e&&r&&localStorage.getItem(so)!==r?(localStorage.setItem(so,r),window.__CAMI_NATIVE__?.saveSettings({password:r}).catch(()=>{})):r||localStorage.removeItem(so)}catch{}}function Bv(){cc="",es="",uc="",dc="",Ks=null;try{localStorage.removeItem(so)}catch{}Y0(),er("conn",{state:"error",detail:"locked"})}function Wd(){return Jl}function Ql(r){const e=atob(r),t=new Uint8Array(new ArrayBuffer(e.length));for(let s=0;s<e.length;s++)t[s]=e.charCodeAt(s);return t}function zv(r){const e="=".repeat((4-r.length%4)%4),t=(r+e).replace(/-/g,"+").replace(/_/g,"/");return Ql(t)}async function Hv(r,e){if(!r||r.v!==1||r.alg!=="AES-256-GCM")throw new Error("Unsupported status envelope");const t=new TextEncoder,s=await crypto.subtle.importKey("raw",t.encode(e),"PBKDF2",!1,["deriveKey"]),o=await crypto.subtle.deriveKey({name:"PBKDF2",salt:Ql(r.salt),iterations:r.iter,hash:"SHA-256"},s,{name:"AES-GCM",length:256},!1,["decrypt"]),l=await crypto.subtle.decrypt({name:"AES-GCM",iv:Ql(r.iv)},o,Ql(r.ct));return new TextDecoder().decode(l)}function Gv(r){const e=String(r.generated_at||r.updated||"");let t=[];if(Array.isArray(r.funnel))t=r.funnel;else if(r.funnel&&typeof r.funnel=="object"){const w=r.funnel;t=["filling","ready_for_review","tailored","applied","oa","interview","offer","rejected"].filter(S=>S in w).map(S=>({stage:S.replace(/_/g," "),count:Number(w[S]||0)}))}let s=r.week;if(!s&&r.week_mix&&typeof r.week_mix=="object"){const w=r.week_mix;s={reach:Number(w.reach||0),target:Number(w.target||0),safety:Number(w.safety||0),goal:{reach:3,target:4,safety:3}}}let o=r.today;if(!o&&("plan"in r||"plan_actions"in r)){const w=[];typeof r.plan=="string"&&r.plan.trim()&&w.push({id:"plan",title:r.plan.trim(),detail:r.plan.trim()}),Array.isArray(r.plan_actions)&&r.plan_actions.forEach((g,S)=>{let P="";if(typeof g=="string")P=g;else if(g&&typeof g=="object"){const O=g;P=String(O.title||O.text||O.do||O.action||JSON.stringify(g))}else P=String(g);w.push({id:`plan-${S+1}`,title:P,detail:typeof g=="string"?g:JSON.stringify(g)})}),o={plan:w}}const l=Array.isArray(r.builds)?r.builds.map(w=>{if(!(typeof w.phase=="string"||"done"in w))return w;const S=Number(w.done||0),P=Number(w.total||0),O=typeof w.phase=="string"?w.phase:"";return{id:String(w.id||w.name||""),name:String(w.name||""),state:String(w.state||""),phase:S,phases_total:P,cost:Number(w.cost||0),phases:Array.isArray(w.phases)?w.phases:O?[{title:O,state:String(w.state||"")}]:[]}}):[],u=Array.isArray(r.ready)?r.ready.filter(w=>w&&w.id).map(w=>{const g=String(w.label||""),[S,P]=g.includes(" - ")?g.split(" - ",2):["",g||String(w.id)];return{id:String(w.id),kind:String(w.kind||w.type||""),company:String(w.company??S),title:String(w.title??P)}}):[],f=Array.isArray(r.needs)?r.needs.map(w=>({qid:String(w.qid||""),question:String(w.question||""),ref:w.ref?String(w.ref):void 0,kind:w.kind?String(w.kind):void 0,created:w.created?String(w.created):void 0})):[],h=Array.isArray(r.manual_apps)?r.manual_apps:[],p={};if(r.threads&&typeof r.threads=="object")for(const[w,g]of Object.entries(r.threads))Array.isArray(g)?p[w]=g.map(S=>String(S)).join(`
`):typeof g=="string"?p[w]=g:p[w]=JSON.stringify(g);const _=Array.isArray(r.activity)?r.activity.map((w,g)=>{if("text"in w&&!("line"in w))return w;const S=String(w.line||""),P=String(w.item||"");let O="",D=S;if(S.startsWith("[")&&S.includes("]")){const k=S.indexOf("]");O=S.slice(1,k),D=S.slice(k+1).trim()}return{id:P||`activity-${g+1}`,ts:O,text:P?`${P}: ${D}`:D}}):[];let y=[];Array.isArray(r.company_check)?y=r.company_check:typeof r.company_check=="string"&&r.company_check.trim()&&(y=[{id:"company_check",company:"Company check",note:r.company_check.trim()}]);const x=r.app_metrics&&typeof r.app_metrics=="object"?r.app_metrics:void 0,E={generated_at:e,today:o,funnel:t,week:s,builds:l,ready:u,needs:f,company_check:y,activity:_,manual_apps:h,app_metrics:x,threads:p},M={needs:f.length,ready:u.length,builds_running:l.filter(w=>w.state==="building"||w.state==="planning").length};return{status:E,counts:M,ask_topic:String(r.ask_topic||""),council_pin:String(r.council_pin||""),vapid_public_key:String(r.vapid_public_key||"")}}function Y0(){ao&&(ao.close(),ao=null,Vd="")}function Vv(r){if(!r)return;const t=(aa().ntfy_base||X0).replace(/\/+$/,""),s=`${r}-reply`;if(!(ao&&Vd===s)){Y0(),Vd=s;try{const o=new EventSource(`${t}/${encodeURIComponent(s)}/sse`);o.onmessage=l=>{try{const u=JSON.parse(l.data);if(u.event!=="message"||!u.message||u.id&&Rm.has(u.id))return;u.id&&Rm.add(u.id),er("reply",{text:u.message,ts:(u.time||Math.floor(Date.now()/1e3))*1e3})}catch{}},ao=o}catch{}}}function Wv(r,e){if(!r)return[];const t=["today","funnel","week","builds","ready","needs","company","activity","manual"],s={today:"today",funnel:"funnel",week:"week",builds:"builds",ready:"ready",needs:"needs",company:"company_check",activity:"activity",manual:"manual_apps"};return t.filter(o=>JSON.stringify(r[s[o]])!==JSON.stringify(e[s[o]]))}async function Zs(r){const e=r??ta();if(!e)throw Jl="",er("conn",{state:"error",detail:"locked"}),new Error("locked");const s=aa().status_url||W0,o=s.includes("?")?"&":"?";er("conn",{state:Ks?"live":"connecting",detail:"fetching"});const l=await fetch(`${s}${o}t=${Date.now()}`,{cache:"no-store"});if(!l.ok)throw er("conn",{state:"retrying",detail:`HTTP ${l.status}`}),new Error(`Status fetch failed (${l.status})`);const u=await l.json();let f="";try{f=await Hv(u,e)}catch{throw Jl="Wrong password — couldn't decrypt status.",er("conn",{state:"error",detail:"wrong password"}),new Error("wrong_password")}Jl="";const h=JSON.parse(f),p=Gv(h);es=p.ask_topic,uc=p.council_pin,dc=p.vapid_public_key;const _=Wv(Ks?.status??null,p.status),y={status:p.status,counts:p.counts,changed:_};return Ks=y,er("conn",{state:"live",detail:"ok"}),er("status",y),es&&Vv(es),Xv(),y}function Xv(){Am===null&&(Am=window.setInterval(()=>{document.visibilityState!=="hidden"&&ta()&&Zs().catch(()=>{})},Ov))}const jv=["https://ntfy.envs.net","https://ntfy.adminforge.de"];function $v(){const e=(aa().ntfy_base||"").replace(/\/+$/,""),t=[...jv];return e&&!/ntfy\.sh$/i.test(e)&&!t.includes(e)&&t.unshift(e),t}async function K0(r){if(!es)throw new Error("Not connected to council topic yet.");const e=uc?`${r} #${uc}`:r;let t="";for(const s of $v())try{const o=await fetch(`${s}/${encodeURIComponent(es)}`,{method:"POST",body:e});if(o.ok)return;t=`HTTP ${o.status}`}catch(o){t=o instanceof Error?o.message:String(o)}throw new Error(`Couldn't send to Cami (${t||"network error"}). Check your connection and try again.`)}function qv(r){const e=r.trim().replace(/\s+/g," ");if(!e)throw new Error("Empty command");const t=e.toLowerCase();return/^approve (apps|emails|all)$/.test(t)?{kind:"approve",body:t}:/^answer [A-Za-z0-9_-]+ .+/.test(e)?{kind:"answer",body:e}:/^(manual_applied|mark_applied) [A-Za-z0-9_-]+$/.test(e)?{kind:"manual_applied",body:e}:t.startsWith("ask ")&&e.length>4?{kind:"ask",body:e}:t.startsWith("cami ")&&e.length>5?{kind:"ask",body:`ask ${e.slice(5)}`}:{kind:"ask",body:`ask ${e}`}}function Z0(){return!!navigator.standalone||window.matchMedia?.("(display-mode: standalone)")?.matches===!0}function J0(){const r=navigator.userAgent||"";return/iPhone|iPad|iPod/i.test(r)}async function bm(){if(typeof window>"u"||!("serviceWorker"in navigator))return"unsupported";if(J0()&&!Z0())return"needs-home-screen";if(!("PushManager"in window)||!("Notification"in window))return"unsupported";if(Notification.permission==="denied")return"denied";try{if(await(await navigator.serviceWorker.getRegistration())?.pushManager.getSubscription()&&Notification.permission==="granted")return"enabled"}catch{}return"prompt"}async function Yv(){if(!("serviceWorker"in navigator))return{ok:!1,message:"Service Worker not supported in this browser.",state:"unsupported"};if(J0()&&!Z0())return{ok:!1,message:"On iPhone, tap Share -> Add to Home Screen first, then open Cami from your Home Screen and tap Push.",state:"needs-home-screen"};if(!("PushManager"in window)||!("Notification"in window))return{ok:!1,message:"Web Push is not supported in this browser.",state:"unsupported"};if(!dc)return{ok:!1,message:"VAPID key not loaded yet — unlock and wait for live status.",state:"prompt"};const r=await Notification.requestPermission();if(r!=="granted")return{ok:!1,message:"Notification permission was not granted.",state:r==="denied"?"denied":"prompt"};const e=await navigator.serviceWorker.ready;let t=await e.pushManager.getSubscription();return t||(t=await e.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:zv(dc)})),await K0(`subscribe ${JSON.stringify(t.toJSON())}`),{ok:!0,message:"Push notifications enabled for this device.",state:"enabled"}}const yt={async getStatus(){if(Ks)return Ks;if(!ta())return null;try{return await Zs()}catch{return null}},async runCommand(r){const e=qv(r);return await K0(e.body),e.kind!=="ask"&&window.setTimeout(()=>void Zs().catch(()=>{}),4500),{kind:e.kind,body_preview:e.body}},async speak(r){if("speechSynthesis"in window&&r){window.speechSynthesis.cancel();const e=new SpeechSynthesisUtterance(r);window.speechSynthesis.speak(e)}},async ttsAudio(){return null},async stopSpeaking(){"speechSynthesis"in window&&window.speechSynthesis.cancel()},async listenVoice(){throw new Error("Use the browser microphone button.")},async stopListening(){},async getHostedUiInfo(){return{available:!1,version:"web-pwa"}},async checkUpdate(){return{available:!1,version:"web-pwa",notes:"Web PWA updates automatically on reload."}},async installUpdate(){return window.location.reload(),!0},async getSettings(){const r=aa();return{status_url:r.status_url||W0,ntfy_base:r.ntfy_base||X0,has_password:!!ta(),has_ntfy_topic:!!es,has_openai_key:!1,voice:r.voice||"nova",muted:r.muted??!0,wake_word:!1,reduce_motion:r.reduce_motion??!1,cami_api_url:j0(r.cami_api_url),has_cami_password:!!Gd()}},async saveSettings(r){const e={};r.status_url!==void 0&&(e.status_url=r.status_url),r.ntfy_base!==void 0&&(e.ntfy_base=r.ntfy_base),r.voice!==void 0&&(e.voice=r.voice),r.muted!==void 0&&(e.muted=r.muted),r.reduce_motion!==void 0&&(e.reduce_motion=r.reduce_motion),r.cami_api_url!==void 0&&(e.cami_api_url=r.cami_api_url),kv(e),(r.cami_api_url!==void 0||r.cami_api_password)&&(eo=null);const t=window.__CAMI_NATIVE__;if(t&&(r.cami_api_url!==void 0||r.cami_api_password)){const s={};r.cami_api_url!==void 0&&(s.cami_api_url=r.cami_api_url),r.cami_api_password&&(s.cami_api_password=r.cami_api_password),await t.saveSettings(s).catch(()=>{})}else if(r.cami_api_password)try{localStorage.setItem($0,r.cami_api_password)}catch{}r.password&&(q0(r.password,!0),await Zs(r.password))},async openUrl(r){/^https?:\/\//i.test(r)&&window.open(r,"_blank","noopener,noreferrer")},async openTarget(r){const e=typeof r.url=="string"?r.url:"";/^https?:\/\//i.test(e)&&window.open(e,"_blank","noopener,noreferrer")},async camiTasks(){try{const r=await Zl("/api/tasks");return r.ok?await r.json():{running:[],history:[],browser:null,live_url:""}}catch{return{running:[],history:[],browser:null,live_url:""}}},async camiLiveUrl(){try{const r=await Zl("/api/live");return r.ok&&String((await r.json()).url||"")||null}catch{return null}},async camiStop(r){return ld(`/api/tasks/${encodeURIComponent(r)}/stop`)},async camiTakeover(){return ld("/api/browser/takeover")},async camiHandback(){return ld("/api/browser/handback")},async realtimeSession(r,e){const t=window.__CAMI_NATIVE__;if(t?.realtimeSession)return t.realtimeSession(r,e);throw new Error(wm)},async camiAct(r){const e=window.__CAMI_NATIVE__;if(e?.camiAct)return await e.camiAct(r);if(!Gd())throw new Error(`${wm}, or set the Cami password in Settings`);const t=await Zl("/api/act",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({text:r})}),s=await t.json().catch(()=>({}));if(!t.ok)throw new Error(String(s.error||`Cami API HTTP ${t.status}`));return s},async wakeStart(){throw er("wake-error",{message:Tm}),new Error(Tm)},async wakeStop(){},async on(r,e){return to[r]||(to[r]=new Set),to[r].add(e),()=>{to[r]?.delete(e)}}},Kv=1200;function Zv(){const[r,e]=xe.useState(new Set),t=xe.useRef(new Map),s=xe.useCallback(o=>{if(o.length){e(l=>new Set([...l,...o]));for(const l of o)clearTimeout(t.current.get(l)),t.current.set(l,setTimeout(()=>{t.current.delete(l),e(u=>{const f=new Set(u);return f.delete(l),f})},Kv))}},[]);return xe.useEffect(()=>()=>t.current.forEach(clearTimeout),[]),{pulsing:r,pulse:s}}const Q0="Voice capture unavailable; type with Cmd/Ctrl+K.";let cd=!1;function Jv(r){return cd?(yt.stopListening(),!1):(cd=!0,yt.listenVoice().then(e=>{const t=e.trim();t?r.onFinal(t):r.onError("No speech detected.")}).catch(e=>{const t=String(e instanceof Error?e.message:e).replace(/^Error:\s*/i,"");r.onError(t||Q0)}).finally(()=>{cd=!1,r.onEnd?.()}),!0)}function Qv(r){const e=atob(r),t=new Uint8Array(e.length);for(let s=0;s<e.length;s++)t[s]=e.charCodeAt(s);return t.buffer}class ex{ctx=null;source=null;analyser=null;rafId=null;fallbackTimer=null;seq=0;levelRef;onState;ipc;constructor(e,t,s){this.ipc=e,this.levelRef=t,this.onState=s}stop(){if(this.seq++,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.fallbackTimer!==null&&(window.clearInterval(this.fallbackTimer),this.fallbackTimer=null),this.source){try{this.source.onended=null,this.source.stop(),this.source.disconnect()}catch{}this.source=null}this.levelRef.current=0,this.onState(!1),this.ipc.stopSpeaking().catch(()=>{})}async playReply(e,t){this.stop();const s=this.seq;if(t.muted||!e.trim())return;let o=null;try{o=await this.ipc.ttsAudio(e,t.voice)}catch{o=null}if(s!==this.seq)return;const l=window.AudioContext||window.webkitAudioContext;if(o&&l)try{this.ctx||(this.ctx=new l),this.ctx.state==="suspended"&&await this.ctx.resume().catch(()=>{});const f=await this.ctx.decodeAudioData(Qv(o));if(s!==this.seq)return;const h=this.ctx.createAnalyser();h.fftSize=256,h.smoothingTimeConstant=.65;const p=this.ctx.createBufferSource();p.buffer=f,p.connect(h),h.connect(this.ctx.destination),this.source=p,this.analyser=h,this.onState(!0);const _=new Uint8Array(h.fftSize),y=()=>{if(s!==this.seq||!this.analyser)return;this.analyser.getByteTimeDomainData(_);let x=0;for(let w=0;w<_.length;w++){const g=(_[w]-128)/128;x+=g*g}const E=Math.sqrt(x/_.length),M=Math.min(1,E*5.2);this.levelRef.current=this.levelRef.current*.35+M*.65,this.rafId=requestAnimationFrame(y)};this.rafId=requestAnimationFrame(y),await new Promise(x=>{p.onended=()=>x(),p.start(0)}),s===this.seq&&(this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=null,this.source=null,this.levelRef.current=0,this.onState(!1));return}catch{}if(s!==this.seq)return;this.onState(!0);let u=0;this.fallbackTimer=window.setInterval(()=>{s===this.seq&&(u+=.35,this.levelRef.current=.28+.32*Math.abs(Math.sin(u)*Math.cos(u*.43)))},50);try{await this.ipc.speak(e)}catch{}finally{s===this.seq&&(this.fallbackTimer!==null&&(window.clearInterval(this.fallbackTimer),this.fallbackTimer=null),this.levelRef.current=0,this.onState(!1))}}}const ud=r=>typeof r=="string"?r:"";function tx(r){let e;try{e=JSON.parse(r)}catch{return null}if(!e||typeof e!="object"||Array.isArray(e)||e.cami!==1)return null;const t=e,s=t.action&&typeof t.action=="object"&&!Array.isArray(t.action)?t.action:null;return{say:ud(t.say),show:ud(t.show),action:s,task_id:ud(t.task_id)||null,needs_approval:t.needs_approval===!0}}const eg=r=>!!r&&("open"in r||"open_app"in r);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Bf="188",nx=0,Cm=1,ix=2,ec=1,rx=2,no=3,ts=0,Vn=1,tr=2,Js=0,oo=1,lo=2,Pm=3,Nm=4,sx=5,Ys=100,ax=101,ox=102,lx=103,cx=104,ux=200,dx=201,fx=202,hx=203,tg=204,ng=205,px=206,mx=207,gx=208,_x=209,vx=210,xx=211,Sx=212,yx=213,Mx=214,Xd=0,jd=1,$d=2,co=3,qd=4,Yd=5,Kd=6,Zd=7,ig=0,Ex=1,wx=2,sr=0,rg=1,sg=2,ag=3,og=4,lg=5,cg=6,ug=7,dg=300,Ir=301,ns=302,tc=303,nc=304,Jd=1e3,ir=1001,Qd=1002,nn=1003,dd=1004,Lm=1005,Gn=1006,Tx=1007,na=1008,ri=1009,fg=1010,hg=1011,uo=1012,zf=1013,Bi=1014,vi=1015,zi=1016,Hf=1017,Gf=1018,ia=1020,pg=35902,mg=35899,gg=1021,_g=1022,Oi=1023,or=1026,nr=1027,vg=1028,Vf=1029,is=1030,Wf=1031,Xf=1033,ic=33776,rc=33777,sc=33778,ac=33779,ef=35840,tf=35841,nf=35842,rf=35843,sf=36196,af=37492,of=37496,lf=37488,cf=37489,fc=37490,uf=37491,df=37808,ff=37809,hf=37810,pf=37811,mf=37812,gf=37813,_f=37814,vf=37815,xf=37816,Sf=37817,yf=37818,Mf=37819,Ef=37820,wf=37821,Tf=36492,Af=36494,Rf=36495,bf=36283,Cf=36284,hc=36285,Pf=36286,Ax=3200,Dm=0,Rx=1,Lr="",ii="srgb",pc="srgb-linear",mc="linear",Ft="srgb",fd=7680,bx=519,Cx=512,Px=513,Nx=514,xg=515,Lx=516,Dx=517,Sg=518,yg=519,Ix=35044,Im=35048,Um="300 es",xi=2e3,gc=2001;function Ux(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function _c(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Fx(){const r=_c("canvas");return r.style.display="block",r}const Fm={};function Om(...r){const e="THREE."+r.shift();console.log(e,...r)}function Mg(r){const e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function dt(...r){r=Mg(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function Dt(...r){r=Mg(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function rr(...r){const e=r.join(" ");e in Fm||(Fm[e]=!0,dt(...r))}function Ox(r,e,t){return new Promise(function(s,o){function l(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:o();break;case r.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:s()}}setTimeout(l,t)})}const kx={[Xd]:Xd,[$d]:Kd,[qd]:qd,[co]:Yd,[jd]:jd,[Kd]:$d,[Zd]:Zd,[Yd]:co};class os{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(t)===-1&&s[e].push(t)}hasEventListener(e,t){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(t)!==-1}removeEventListener(e,t){const s=this._listeners;if(s===void 0)return;const o=s[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const s=t[e.type];if(s!==void 0){e.target=this;const o=s.slice(0);for(let l=0,u=o.length;l<u;l++)o[l].call(this,e);e.target=null}}}const Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hd=Math.PI/180,Nf=180/Math.PI;function fo(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Cn[r&255]+Cn[r>>8&255]+Cn[r>>16&255]+Cn[r>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[s&255]+Cn[s>>8&255]+Cn[s>>16&255]+Cn[s>>24&255]).toLowerCase()}function Mt(r,e,t){return Math.max(e,Math.min(t,r))}function Bx(r,e){return(r%e+e)%e}function pd(r,e,t){return(1-t)*r+t*e}function Lf(r){return Math.pow(2,Math.floor(Math.log2(r)))}function jf(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zx(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;const t=jf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function Hx(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;const t=jf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}class Pt{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,s=this.y,o=e.elements;return this.x=o[0]*t+o[3]*s+o[6],this.y=o[1]*t+o[4]*s+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Mt(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const s=this.dot(e)/t;return Math.acos(Mt(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,s=this.y-e.y;return t*t+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const s=Math.cos(t),o=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*s-u*o+e.x,this.y=l*o+u*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class oa{constructor(e=0,t=0,s=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=s,this._w=o}static slerpFlat(e,t,s,o,l,u,f){let h=s[o+0],p=s[o+1],_=s[o+2],y=s[o+3],x=l[u+0],E=l[u+1],M=l[u+2],w=l[u+3];if(y!==w||h!==x||p!==E||_!==M){let g=h*x+p*E+_*M+y*w;g<0&&(x=-x,E=-E,M=-M,w=-w,g=-g);let S=1-f;if(g<.9995){const P=Math.acos(g),O=Math.sin(P);S=Math.sin(S*P)/O,f=Math.sin(f*P)/O,h=h*S+x*f,p=p*S+E*f,_=_*S+M*f,y=y*S+w*f}else{h=h*S+x*f,p=p*S+E*f,_=_*S+M*f,y=y*S+w*f;const P=1/Math.sqrt(h*h+p*p+_*_+y*y);h*=P,p*=P,_*=P,y*=P}}e[t]=h,e[t+1]=p,e[t+2]=_,e[t+3]=y}static multiplyQuaternionsFlat(e,t,s,o,l,u){const f=s[o],h=s[o+1],p=s[o+2],_=s[o+3],y=l[u],x=l[u+1],E=l[u+2],M=l[u+3];return e[t]=f*M+_*y+h*E-p*x,e[t+1]=h*M+_*x+p*y-f*E,e[t+2]=p*M+_*E+f*x-h*y,e[t+3]=_*M-f*y-h*x-p*E,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,s,o){return this._x=e,this._y=t,this._z=s,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const s=e._x,o=e._y,l=e._z,u=e._order,f=Math.cos,h=Math.sin,p=f(s/2),_=f(o/2),y=f(l/2),x=h(s/2),E=h(o/2),M=h(l/2);switch(u){case"XYZ":this._x=x*_*y+p*E*M,this._y=p*E*y-x*_*M,this._z=p*_*M+x*E*y,this._w=p*_*y-x*E*M;break;case"YXZ":this._x=x*_*y+p*E*M,this._y=p*E*y-x*_*M,this._z=p*_*M-x*E*y,this._w=p*_*y+x*E*M;break;case"ZXY":this._x=x*_*y-p*E*M,this._y=p*E*y+x*_*M,this._z=p*_*M+x*E*y,this._w=p*_*y-x*E*M;break;case"ZYX":this._x=x*_*y-p*E*M,this._y=p*E*y+x*_*M,this._z=p*_*M-x*E*y,this._w=p*_*y+x*E*M;break;case"YZX":this._x=x*_*y+p*E*M,this._y=p*E*y+x*_*M,this._z=p*_*M-x*E*y,this._w=p*_*y-x*E*M;break;case"XZY":this._x=x*_*y-p*E*M,this._y=p*E*y-x*_*M,this._z=p*_*M+x*E*y,this._w=p*_*y+x*E*M;break;default:dt("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const s=t/2,o=Math.sin(s);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,s=t[0],o=t[4],l=t[8],u=t[1],f=t[5],h=t[9],p=t[2],_=t[6],y=t[10],x=s+f+y;if(x>0){const E=.5/Math.sqrt(x+1);this._w=.25/E,this._x=(_-h)*E,this._y=(l-p)*E,this._z=(u-o)*E}else if(s>f&&s>y){const E=2*Math.sqrt(1+s-f-y);this._w=(_-h)/E,this._x=.25*E,this._y=(o+u)/E,this._z=(l+p)/E}else if(f>y){const E=2*Math.sqrt(1+f-s-y);this._w=(l-p)/E,this._x=(o+u)/E,this._y=.25*E,this._z=(h+_)/E}else{const E=2*Math.sqrt(1+y-s-f);this._w=(u-o)/E,this._x=(l+p)/E,this._y=(h+_)/E,this._z=.25*E}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let s=e.dot(t)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){const s=this.angleTo(e);if(s===0)return this;const o=Math.min(1,t/s);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const s=e._x,o=e._y,l=e._z,u=e._w,f=t._x,h=t._y,p=t._z,_=t._w;return this._x=s*_+u*f+o*p-l*h,this._y=o*_+u*h+l*f-s*p,this._z=l*_+u*p+s*h-o*f,this._w=u*_-s*f-o*h-l*p,this._onChangeCallback(),this}slerp(e,t){let s=e._x,o=e._y,l=e._z,u=e._w,f=this.dot(e);f<0&&(s=-s,o=-o,l=-l,u=-u,f=-f);let h=1-t;if(f<.9995){const p=Math.acos(f),_=Math.sin(p);h=Math.sin(h*p)/_,t=Math.sin(t*p)/_,this._x=this._x*h+s*t,this._y=this._y*h+o*t,this._z=this._z*h+l*t,this._w=this._w*h+u*t,this._onChangeCallback()}else this._x=this._x*h+s*t,this._y=this._y*h+o*t,this._z=this._z*h+l*t,this._w=this._w*h+u*t,this.normalize();return this}slerpQuaternions(e,t,s){return this.copy(e).slerp(t,s)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),s=Math.random(),o=Math.sqrt(1-s),l=Math.sqrt(s);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class le{static{this.prototype.isVector3=!0}constructor(e=0,t=0,s=0){this.x=e,this.y=t,this.z=s}set(e,t,s){return s===void 0&&(s=this.z),this.x=e,this.y=t,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(km.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(km.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,s=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*s+l[6]*o,this.y=l[1]*t+l[4]*s+l[7]*o,this.z=l[2]*t+l[5]*s+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,s=this.y,o=this.z,l=e.elements,u=1/(l[3]*t+l[7]*s+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*s+l[8]*o+l[12])*u,this.y=(l[1]*t+l[5]*s+l[9]*o+l[13])*u,this.z=(l[2]*t+l[6]*s+l[10]*o+l[14])*u,this}applyQuaternion(e){const t=this.x,s=this.y,o=this.z,l=e.x,u=e.y,f=e.z,h=e.w,p=2*(u*o-f*s),_=2*(f*t-l*o),y=2*(l*s-u*t);return this.x=t+h*p+u*y-f*_,this.y=s+h*_+f*p-l*y,this.z=o+h*y+l*_-u*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,s=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*s+l[8]*o,this.y=l[1]*t+l[5]*s+l[9]*o,this.z=l[2]*t+l[6]*s+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Mt(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const s=e.x,o=e.y,l=e.z,u=t.x,f=t.y,h=t.z;return this.x=o*h-l*f,this.y=l*u-s*h,this.z=s*f-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const s=e.dot(this)/t;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return md.copy(this).projectOnVector(e),this.sub(md)}reflect(e){return this.sub(md.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const s=this.dot(e)/t;return Math.acos(Mt(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,s=this.y-e.y,o=this.z-e.z;return t*t+s*s+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,s){const o=Math.sin(t)*e;return this.x=o*Math.sin(s),this.y=Math.cos(t)*e,this.z=o*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,s){return this.x=e*Math.sin(t),this.y=s,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=s,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,s=Math.sqrt(1-t*t);return this.x=s*Math.cos(e),this.y=t,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const md=new le,km=new oa;class mt{static{this.prototype.isMatrix3=!0}constructor(e,t,s,o,l,u,f,h,p){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,s,o,l,u,f,h,p)}set(e,t,s,o,l,u,f,h,p){const _=this.elements;return _[0]=e,_[1]=o,_[2]=f,_[3]=t,_[4]=l,_[5]=h,_[6]=s,_[7]=u,_[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],this}extractBasis(e,t,s){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const s=e.elements,o=t.elements,l=this.elements,u=s[0],f=s[3],h=s[6],p=s[1],_=s[4],y=s[7],x=s[2],E=s[5],M=s[8],w=o[0],g=o[3],S=o[6],P=o[1],O=o[4],D=o[7],k=o[2],N=o[5],v=o[8];return l[0]=u*w+f*P+h*k,l[3]=u*g+f*O+h*N,l[6]=u*S+f*D+h*v,l[1]=p*w+_*P+y*k,l[4]=p*g+_*O+y*N,l[7]=p*S+_*D+y*v,l[2]=x*w+E*P+M*k,l[5]=x*g+E*O+M*N,l[8]=x*S+E*D+M*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],u=e[4],f=e[5],h=e[6],p=e[7],_=e[8];return t*u*_-t*f*p-s*l*_+s*f*h+o*l*p-o*u*h}invert(){const e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],u=e[4],f=e[5],h=e[6],p=e[7],_=e[8],y=_*u-f*p,x=f*h-_*l,E=p*l-u*h,M=t*y+s*x+o*E;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/M;return e[0]=y*w,e[1]=(o*p-_*s)*w,e[2]=(f*s-o*u)*w,e[3]=x*w,e[4]=(_*t-o*h)*w,e[5]=(o*l-f*t)*w,e[6]=E*w,e[7]=(s*h-p*t)*w,e[8]=(u*t-s*l)*w,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,s,o,l,u,f){const h=Math.cos(l),p=Math.sin(l);return this.set(s*h,s*p,-s*(h*u+p*f)+u+e,-o*p,o*h,-o*(-p*u+h*f)+f+t,0,0,1),this}scale(e,t){return rr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gd.makeScale(e,t)),this}rotate(e){return rr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gd.makeRotation(-e)),this}translate(e,t){return rr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,s,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,s=e.elements;for(let o=0;o<9;o++)if(t[o]!==s[o])return!1;return!0}fromArray(e,t=0){for(let s=0;s<9;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){const s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const gd=new mt,Bm=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zm=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gx(){const r={enabled:!0,workingColorSpace:pc,spaces:{},convert:function(o,l,u){return this.enabled===!1||l===u||!l||!u||(this.spaces[l].transfer===Ft&&(o.r=ar(o.r),o.g=ar(o.g),o.b=ar(o.b)),this.spaces[l].primaries!==this.spaces[u].primaries&&(o.applyMatrix3(this.spaces[l].toXYZ),o.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===Ft&&(o.r=Qs(o.r),o.g=Qs(o.g),o.b=Qs(o.b))),o},workingToColorSpace:function(o,l){return this.convert(o,this.workingColorSpace,l)},colorSpaceToWorking:function(o,l){return this.convert(o,l,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Lr?mc:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,l=this.workingColorSpace){return o.fromArray(this.spaces[l].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,l,u){return o.copy(this.spaces[u].fromXYZ).multiply(this.spaces[l].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],s=[.3127,.329];return r.define({[pc]:{primaries:e,whitePoint:s,transfer:mc,toXYZ:Bm,fromXYZ:zm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ii},outputColorSpaceConfig:{drawingBufferColorSpace:ii}},[ii]:{primaries:e,whitePoint:s,transfer:Ft,toXYZ:Bm,fromXYZ:zm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ii}}}),r}const wt=Gx();function ar(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Qs(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Ds;class Vx{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{Ds===void 0&&(Ds=_c("canvas")),Ds.width=e.width,Ds.height=e.height;const o=Ds.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),s=Ds}return s.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=_c("canvas");t.width=e.width,t.height=e.height;const s=t.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const o=s.getImageData(0,0,e.width,e.height),l=o.data;for(let u=0;u<l.length;u++)l[u]=ar(l[u]/255)*255;return s.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let s=0;s<t.length;s++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[s]=Math.floor(ar(t[s]/255)*255):t[s]=ar(t[s]);return{data:t,width:e.width,height:e.height}}else return dt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Wx=0;class $f{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wx++}),this.uuid=fo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let u=0,f=o.length;u<f;u++)o[u].isDataTexture?l.push(_d(o[u].image)):l.push(_d(o[u]))}else l=_d(o);s.url=l}return t||(e.images[this.uuid]=s),s}}function _d(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Vx.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(dt("Texture: Unable to serialize Texture."),{})}let Xx=0;const vd=new le;class Nn extends os{constructor(e=Nn.DEFAULT_IMAGE,t=Nn.DEFAULT_MAPPING,s=ir,o=ir,l=Gn,u=na,f=Oi,h=ri,p=Nn.DEFAULT_ANISOTROPY,_=Lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xx++}),this.uuid=fo(),this.name="",this.source=new $f(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=s,this.wrapT=o,this.magFilter=l,this.minFilter=u,this.anisotropy=p,this.format=f,this.internalFormat=null,this.type=h,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vd).x}get height(){return this.source.getSize(vd).y}get depth(){return this.source.getSize(vd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const s=e[t];if(s===void 0){dt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){dt(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&s&&o.isVector2&&s.isVector2||o&&s&&o.isVector3&&s.isVector3||o&&s&&o.isMatrix3&&s.isMatrix3?o.copy(s):this[t]=s}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),t||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Jd:e.x=e.x-Math.floor(e.x);break;case ir:e.x=e.x<0?0:1;break;case Qd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Jd:e.y=e.y-Math.floor(e.y);break;case ir:e.y=e.y<0?0:1;break;case Qd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=dg;Nn.DEFAULT_ANISOTROPY=1;class rn{static{this.prototype.isVector4=!0}constructor(e=0,t=0,s=0,o=1){this.x=e,this.y=t,this.z=s,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,s,o){return this.x=e,this.y=t,this.z=s,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,s=this.y,o=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*s+u[8]*o+u[12]*l,this.y=u[1]*t+u[5]*s+u[9]*o+u[13]*l,this.z=u[2]*t+u[6]*s+u[10]*o+u[14]*l,this.w=u[3]*t+u[7]*s+u[11]*o+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=Mt(e.w,-1,1);this.w=2*Math.acos(t);const s=Math.sqrt(1-t*t);return s<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/s,this.y=e.y/s,this.z=e.z/s),this}setAxisAngleFromRotationMatrix(e){let t,s,o,l;const h=e.elements,p=h[0],_=h[4],y=h[8],x=h[1],E=h[5],M=h[9],w=h[2],g=h[6],S=h[10];if(Math.abs(_-x)<.01&&Math.abs(y-w)<.01&&Math.abs(M-g)<.01){if(Math.abs(_+x)<.1&&Math.abs(y+w)<.1&&Math.abs(M+g)<.1&&Math.abs(p+E+S-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const O=(p+1)/2,D=(E+1)/2,k=(S+1)/2,N=(_+x)/4,v=(y+w)/4,C=(M+g)/4;return O>D&&O>k?O<.01?(s=0,o=.707106781,l=.707106781):(s=Math.sqrt(O),o=N/s,l=v/s):D>k?D<.01?(s=.707106781,o=0,l=.707106781):(o=Math.sqrt(D),s=N/o,l=C/o):k<.01?(s=.707106781,o=.707106781,l=0):(l=Math.sqrt(k),s=v/l,o=C/l),this.set(s,o,l,t),this}let P=Math.sqrt((g-M)*(g-M)+(y-w)*(y-w)+(x-_)*(x-_));return Math.abs(P)<.001&&(P=1),this.x=(g-M)/P,this.y=(y-w)/P,this.z=(x-_)/P,this.w=Math.acos((p+E+S-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Mt(this.x,e.x,t.x),this.y=Mt(this.y,e.y,t.y),this.z=Mt(this.z,e.z,t.z),this.w=Mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Mt(this.x,e,t),this.y=Mt(this.y,e,t),this.z=Mt(this.z,e,t),this.w=Mt(this.w,e,t),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Mt(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this.w=e.w+(t.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class jx extends os{constructor(e=1,t=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=s.depth,this.scissor=new rn(0,0,e,t),this.scissorTest=!1,this.viewport=new rn(0,0,e,t),this.textures=[];const o=s.count;for(let l=0;l<o;l++)this.textures[l]=new Nn({width:e,height:t,depth:s.depth}),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,s=1){if(this.width!==e||this.height!==t||this.depth!==s){this.width=e,this.height=t,this.depth=s;for(let l=0,u=this.textures.length;l<u;l++){const f=this.textures[l],h=f.images?f.images[0]:f.image;h.width=e,h.height=t,h.depth=s,f.isData3DTexture!==!0&&(f.isArrayTexture=h.depth>1)}const o=this._depthTexture;this.textures.length===0&&o!==null&&o.renderTarget===this&&(o.image.width=e,o.image.height=t,o.image.depth=s),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,s=e.textures.length;t<s;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new $f(o)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ki extends jx{constructor(e=1,t=1,s={}){super(e,t,s),this.isWebGLRenderTarget=!0}}class Eg extends Nn{constructor(e=null,t=1,s=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:s,depth:o},this.magFilter=nn,this.minFilter=nn,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class $x extends Nn{constructor(e=null,t=1,s=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:s,depth:o},this.magFilter=nn,this.minFilter=nn,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Zt{static{this.prototype.isMatrix4=!0}constructor(e,t,s,o,l,u,f,h,p,_,y,x,E,M,w,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,s,o,l,u,f,h,p,_,y,x,E,M,w,g)}set(e,t,s,o,l,u,f,h,p,_,y,x,E,M,w,g){const S=this.elements;return S[0]=e,S[4]=t,S[8]=s,S[12]=o,S[1]=l,S[5]=u,S[9]=f,S[13]=h,S[2]=p,S[6]=_,S[10]=y,S[14]=x,S[3]=E,S[7]=M,S[11]=w,S[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zt().fromArray(this.elements)}copy(e){const t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],t[9]=s[9],t[10]=s[10],t[11]=s[11],t[12]=s[12],t[13]=s[13],t[14]=s[14],t[15]=s[15],this}copyPosition(e){const t=this.elements,s=e.elements;return t[12]=s[12],t[13]=s[13],t[14]=s[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,s){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),s.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(e,t,s){return this.set(e.x,t.x,s.x,0,e.y,t.y,s.y,0,e.z,t.z,s.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,s=e.elements,o=1/Is.setFromMatrixColumn(e,0).length(),l=1/Is.setFromMatrixColumn(e,1).length(),u=1/Is.setFromMatrixColumn(e,2).length();return t[0]=s[0]*o,t[1]=s[1]*o,t[2]=s[2]*o,t[3]=0,t[4]=s[4]*l,t[5]=s[5]*l,t[6]=s[6]*l,t[7]=0,t[8]=s[8]*u,t[9]=s[9]*u,t[10]=s[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,s=e.x,o=e.y,l=e.z,u=Math.cos(s),f=Math.sin(s),h=Math.cos(o),p=Math.sin(o),_=Math.cos(l),y=Math.sin(l);if(e.order==="XYZ"){const x=u*_,E=u*y,M=f*_,w=f*y;t[0]=h*_,t[4]=-h*y,t[8]=p,t[1]=E+M*p,t[5]=x-w*p,t[9]=-f*h,t[2]=w-x*p,t[6]=M+E*p,t[10]=u*h}else if(e.order==="YXZ"){const x=h*_,E=h*y,M=p*_,w=p*y;t[0]=x+w*f,t[4]=M*f-E,t[8]=u*p,t[1]=u*y,t[5]=u*_,t[9]=-f,t[2]=E*f-M,t[6]=w+x*f,t[10]=u*h}else if(e.order==="ZXY"){const x=h*_,E=h*y,M=p*_,w=p*y;t[0]=x-w*f,t[4]=-u*y,t[8]=M+E*f,t[1]=E+M*f,t[5]=u*_,t[9]=w-x*f,t[2]=-u*p,t[6]=f,t[10]=u*h}else if(e.order==="ZYX"){const x=u*_,E=u*y,M=f*_,w=f*y;t[0]=h*_,t[4]=M*p-E,t[8]=x*p+w,t[1]=h*y,t[5]=w*p+x,t[9]=E*p-M,t[2]=-p,t[6]=f*h,t[10]=u*h}else if(e.order==="YZX"){const x=u*h,E=u*p,M=f*h,w=f*p;t[0]=h*_,t[4]=w-x*y,t[8]=M*y+E,t[1]=y,t[5]=u*_,t[9]=-f*_,t[2]=-p*_,t[6]=E*y+M,t[10]=x-w*y}else if(e.order==="XZY"){const x=u*h,E=u*p,M=f*h,w=f*p;t[0]=h*_,t[4]=-y,t[8]=p*_,t[1]=x*y+w,t[5]=u*_,t[9]=E*y-M,t[2]=M*y-E,t[6]=f*_,t[10]=w*y+x}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qx,e,Yx)}lookAt(e,t,s){const o=this.elements;return qn.subVectors(e,t),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),Ar.crossVectors(s,qn),Ar.lengthSq()===0&&(Math.abs(s.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),Ar.crossVectors(s,qn)),Ar.normalize(),yl.crossVectors(qn,Ar),o[0]=Ar.x,o[4]=yl.x,o[8]=qn.x,o[1]=Ar.y,o[5]=yl.y,o[9]=qn.y,o[2]=Ar.z,o[6]=yl.z,o[10]=qn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const s=e.elements,o=t.elements,l=this.elements,u=s[0],f=s[4],h=s[8],p=s[12],_=s[1],y=s[5],x=s[9],E=s[13],M=s[2],w=s[6],g=s[10],S=s[14],P=s[3],O=s[7],D=s[11],k=s[15],N=o[0],v=o[4],C=o[8],z=o[12],I=o[1],j=o[5],te=o[9],V=o[13],se=o[2],ee=o[6],ue=o[10],$=o[14],Y=o[3],K=o[7],J=o[11],U=o[15];return l[0]=u*N+f*I+h*se+p*Y,l[4]=u*v+f*j+h*ee+p*K,l[8]=u*C+f*te+h*ue+p*J,l[12]=u*z+f*V+h*$+p*U,l[1]=_*N+y*I+x*se+E*Y,l[5]=_*v+y*j+x*ee+E*K,l[9]=_*C+y*te+x*ue+E*J,l[13]=_*z+y*V+x*$+E*U,l[2]=M*N+w*I+g*se+S*Y,l[6]=M*v+w*j+g*ee+S*K,l[10]=M*C+w*te+g*ue+S*J,l[14]=M*z+w*V+g*$+S*U,l[3]=P*N+O*I+D*se+k*Y,l[7]=P*v+O*j+D*ee+k*K,l[11]=P*C+O*te+D*ue+k*J,l[15]=P*z+O*V+D*$+k*U,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],s=e[4],o=e[8],l=e[12],u=e[1],f=e[5],h=e[9],p=e[13],_=e[2],y=e[6],x=e[10],E=e[14],M=e[3],w=e[7],g=e[11],S=e[15],P=h*E-p*x,O=f*E-p*y,D=f*x-h*y,k=u*E-p*_,N=u*x-h*_,v=u*y-f*_;return t*(w*P-g*O+S*D)-s*(M*P-g*k+S*N)+o*(M*O-w*k+S*v)-l*(M*D-w*N+g*v)}determinantAffine(){const e=this.elements,t=e[0],s=e[4],o=e[8],l=e[1],u=e[5],f=e[9],h=e[2],p=e[6],_=e[10];return t*(u*_-f*p)-s*(l*_-f*h)+o*(l*p-u*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,s){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=s),this}invert(){const e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],u=e[4],f=e[5],h=e[6],p=e[7],_=e[8],y=e[9],x=e[10],E=e[11],M=e[12],w=e[13],g=e[14],S=e[15],P=t*f-s*u,O=t*h-o*u,D=t*p-l*u,k=s*h-o*f,N=s*p-l*f,v=o*p-l*h,C=_*w-y*M,z=_*g-x*M,I=_*S-E*M,j=y*g-x*w,te=y*S-E*w,V=x*S-E*g,se=P*V-O*te+D*j+k*I-N*z+v*C;if(se===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const ee=1/se;return e[0]=(f*V-h*te+p*j)*ee,e[1]=(o*te-s*V-l*j)*ee,e[2]=(w*v-g*N+S*k)*ee,e[3]=(x*N-y*v-E*k)*ee,e[4]=(h*I-u*V-p*z)*ee,e[5]=(t*V-o*I+l*z)*ee,e[6]=(g*D-M*v-S*O)*ee,e[7]=(_*v-x*D+E*O)*ee,e[8]=(u*te-f*I+p*C)*ee,e[9]=(s*I-t*te-l*C)*ee,e[10]=(M*N-w*D+S*P)*ee,e[11]=(y*D-_*N-E*P)*ee,e[12]=(f*z-u*j-h*C)*ee,e[13]=(t*j-s*z+o*C)*ee,e[14]=(w*O-M*k-g*P)*ee,e[15]=(_*k-y*O+x*P)*ee,this}scale(e){const t=this.elements,s=e.x,o=e.y,l=e.z;return t[0]*=s,t[4]*=o,t[8]*=l,t[1]*=s,t[5]*=o,t[9]*=l,t[2]*=s,t[6]*=o,t[10]*=l,t[3]*=s,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,s,o))}makeTranslation(e,t,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,s,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,t,-s,0,0,s,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,0,s,0,0,1,0,0,-s,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,0,s,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const s=Math.cos(t),o=Math.sin(t),l=1-s,u=e.x,f=e.y,h=e.z,p=l*u,_=l*f;return this.set(p*u+s,p*f-o*h,p*h+o*f,0,p*f+o*h,_*f+s,_*h-o*u,0,p*h-o*f,_*h+o*u,l*h*h+s,0,0,0,0,1),this}makeScale(e,t,s){return this.set(e,0,0,0,0,t,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,t,s,o,l,u){return this.set(1,s,l,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,s){const o=this.elements,l=t._x,u=t._y,f=t._z,h=t._w,p=l+l,_=u+u,y=f+f,x=l*p,E=l*_,M=l*y,w=u*_,g=u*y,S=f*y,P=h*p,O=h*_,D=h*y,k=s.x,N=s.y,v=s.z;return o[0]=(1-(w+S))*k,o[1]=(E+D)*k,o[2]=(M-O)*k,o[3]=0,o[4]=(E-D)*N,o[5]=(1-(x+S))*N,o[6]=(g+P)*N,o[7]=0,o[8]=(M+O)*v,o[9]=(g-P)*v,o[10]=(1-(x+w))*v,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,s){const o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];const l=this.determinantAffine();if(l===0)return s.set(1,1,1),t.identity(),this;let u=Is.set(o[0],o[1],o[2]).length();const f=Is.set(o[4],o[5],o[6]).length(),h=Is.set(o[8],o[9],o[10]).length();l<0&&(u=-u),hi.copy(this);const p=1/u,_=1/f,y=1/h;return hi.elements[0]*=p,hi.elements[1]*=p,hi.elements[2]*=p,hi.elements[4]*=_,hi.elements[5]*=_,hi.elements[6]*=_,hi.elements[8]*=y,hi.elements[9]*=y,hi.elements[10]*=y,t.setFromRotationMatrix(hi),s.x=u,s.y=f,s.z=h,this}makePerspective(e,t,s,o,l,u,f=xi,h=!1){const p=this.elements,_=2*l/(t-e),y=2*l/(s-o),x=(t+e)/(t-e),E=(s+o)/(s-o);let M,w;if(h)M=l/(u-l),w=u*l/(u-l);else if(f===xi)M=-(u+l)/(u-l),w=-2*u*l/(u-l);else if(f===gc)M=-u/(u-l),w=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+f);return p[0]=_,p[4]=0,p[8]=x,p[12]=0,p[1]=0,p[5]=y,p[9]=E,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=w,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,t,s,o,l,u,f=xi,h=!1){const p=this.elements,_=2/(t-e),y=2/(s-o),x=-(t+e)/(t-e),E=-(s+o)/(s-o);let M,w;if(h)M=1/(u-l),w=u/(u-l);else if(f===xi)M=-2/(u-l),w=-(u+l)/(u-l);else if(f===gc)M=-1/(u-l),w=-l/(u-l);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+f);return p[0]=_,p[4]=0,p[8]=0,p[12]=x,p[1]=0,p[5]=y,p[9]=0,p[13]=E,p[2]=0,p[6]=0,p[10]=M,p[14]=w,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const t=this.elements,s=e.elements;for(let o=0;o<16;o++)if(t[o]!==s[o])return!1;return!0}fromArray(e,t=0){for(let s=0;s<16;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){const s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e[t+9]=s[9],e[t+10]=s[10],e[t+11]=s[11],e[t+12]=s[12],e[t+13]=s[13],e[t+14]=s[14],e[t+15]=s[15],e}}const Is=new le,hi=new Zt,qx=new le(0,0,0),Yx=new le(1,1,1),Ar=new le,yl=new le,qn=new le,Hm=new Zt,Gm=new oa;class rs{constructor(e=0,t=0,s=0,o=rs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=s,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,s,o=this._order){return this._x=e,this._y=t,this._z=s,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,s=!0){const o=e.elements,l=o[0],u=o[4],f=o[8],h=o[1],p=o[5],_=o[9],y=o[2],x=o[6],E=o[10];switch(t){case"XYZ":this._y=Math.asin(Mt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-_,E),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(x,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(f,E),this._z=Math.atan2(h,p)):(this._y=Math.atan2(-y,l),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-y,E),this._z=Math.atan2(-u,p)):(this._y=0,this._z=Math.atan2(h,l));break;case"ZYX":this._y=Math.asin(-Mt(y,-1,1)),Math.abs(y)<.9999999?(this._x=Math.atan2(x,E),this._z=Math.atan2(h,l)):(this._x=0,this._z=Math.atan2(-u,p));break;case"YZX":this._z=Math.asin(Mt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-_,p),this._y=Math.atan2(-y,l)):(this._x=0,this._y=Math.atan2(f,E));break;case"XZY":this._z=Math.asin(-Mt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(x,p),this._y=Math.atan2(f,l)):(this._x=Math.atan2(-_,E),this._y=0);break;default:dt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,s){return Hm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hm,t,s)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gm.setFromEuler(this),this.setFromQuaternion(Gm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}rs.DEFAULT_ORDER="XYZ";class wg{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Kx=0;const Vm=new le,Us=new oa,Yi=new Zt,Ml=new le,$a=new le,Zx=new le,Jx=new oa,Wm=new le(1,0,0),Xm=new le(0,1,0),jm=new le(0,0,1),$m={type:"added"},Qx={type:"removed"},Fs={type:"childadded",child:null},xd={type:"childremoved",child:null};let Sd=!0,yd=!0;class Ei extends os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kx++}),this.uuid=fo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ei.DEFAULT_UP.clone();const e=new le,t=new rs,s=new oa,o=new le(1,1,1);function l(){s.setFromEuler(t,!1)}function u(){t.setFromQuaternion(s,void 0,!1)}t._onChange(l),s._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Zt},normalMatrix:{value:new mt}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=Sd,this.matrixWorldAutoUpdate=yd,this.matrixWorldNeedsUpdate=!1,this.layers=new wg,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.multiply(Us),this}rotateOnWorldAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.premultiply(Us),this}rotateX(e){return this.rotateOnAxis(Wm,e)}rotateY(e){return this.rotateOnAxis(Xm,e)}rotateZ(e){return this.rotateOnAxis(jm,e)}translateOnAxis(e,t){return Vm.copy(e).applyQuaternion(this.quaternion),this.position.add(Vm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wm,e)}translateY(e){return this.translateOnAxis(Xm,e)}translateZ(e){return this.translateOnAxis(jm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(e,t,s){e.isVector3?Ml.copy(e):Ml.set(e,t,s);const o=this.parent;this.updateWorldMatrix(!0,!1),$a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt($a,Ml,this.up):Yi.lookAt(Ml,$a,this.up),this.quaternion.setFromRotationMatrix(Yi),o&&(Yi.extractRotation(o.matrixWorld),Us.setFromRotationMatrix(Yi),this.quaternion.premultiply(Us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($m),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qx),xd.child=e,this.dispatchEvent(xd),xd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($m),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let s=0,o=this.children.length;s<o;s++){const u=this.children[s].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,s=[]){this[e]===t&&s.push(this);const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].getObjectsByProperty(e,t,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($a,e,Zx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($a,Jx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,s=e.y,o=e.z,l=this.matrix.elements;l[12]+=t-l[0]*t-l[4]*s-l[8]*o,l[13]+=s-l[1]*t-l[5]*s-l[9]*o,l[14]+=o-l[2]*t-l[6]*s-l[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].updateMatrixWorld(e)}updateWorldMatrix(e,t,s=!1){const o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1)===!0&&(s=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),t===!0){const l=this.children;for(let u=0,f=l.length;u<f;u++)l[u].updateWorldMatrix(!1,!0,s)}return s}toJSON(e){const t=e===void 0||typeof e=="string",s={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,o.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(o.count=this.count),this.isInstancedMesh&&(o.type="InstancedMesh",o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(o.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(f=>({...f,boundingBox:f.boundingBox?f.boundingBox.toJSON():void 0,boundingSphere:f.boundingSphere?f.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(f=>({...f})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function l(f,h){return f[h.uuid]===void 0&&(f[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const f=this.geometry.parameters;if(f!==void 0&&f.shapes!==void 0){const h=f.shapes;if(Array.isArray(h))for(let p=0,_=h.length;p<_;p++){const y=h[p];l(e.shapes,y)}else l(e.shapes,h)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const f=[];for(let h=0,p=this.material.length;h<p;h++)f.push(l(e.materials,this.material[h]));o.material=f}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let f=0;f<this.children.length;f++)o.children.push(this.children[f].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let f=0;f<this.animations.length;f++){const h=this.animations[f];o.animations.push(l(e.animations,h))}}if(t){const f=u(e.geometries),h=u(e.materials),p=u(e.textures),_=u(e.images),y=u(e.shapes),x=u(e.skeletons),E=u(e.animations),M=u(e.nodes);f.length>0&&(s.geometries=f),h.length>0&&(s.materials=h),p.length>0&&(s.textures=p),_.length>0&&(s.images=_),y.length>0&&(s.shapes=y),x.length>0&&(s.skeletons=x),E.length>0&&(s.animations=E),M.length>0&&(s.nodes=M)}return s.object=o,s;function u(f){const h=[];for(const p in f){const _=f[p];delete _.metadata,h.push(_)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let s=0;s<e.children.length;s++){const o=e.children[s];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return rr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){rr('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return rr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){rr('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yd=e}}Ei.DEFAULT_UP=new le(0,1,0);class io extends Ei{constructor(){super(),this.isGroup=!0,this.type="Group"}}const e1={type:"move"};class Md{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new io,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new io,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new le,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new le),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new io,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new le,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new le,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const s of e.hand.values())this._getHandJoint(t,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,s){let o=null,l=null,u=null;const f=this._targetRay,h=this._grip,p=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(p&&e.hand){u=!0;for(const w of e.hand.values()){const g=t.getJointPose(w,s),S=this._getHandJoint(p,w);g!==null&&(S.matrix.fromArray(g.transform.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=g.radius),S.visible=g!==null}const _=p.joints["index-finger-tip"],y=p.joints["thumb-tip"],x=_.position.distanceTo(y.position),E=.02,M=.005;p.inputState.pinching&&x>E+M?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&x<=E-M&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,s),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));f!==null&&(o=t.getPose(e.targetRaySpace,s),o===null&&l!==null&&(o=l),o!==null&&(f.matrix.fromArray(o.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,o.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(o.linearVelocity)):f.hasLinearVelocity=!1,o.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(o.angularVelocity)):f.hasAngularVelocity=!1,this.dispatchEvent(e1)))}return f!==null&&(f.visible=o!==null),h!==null&&(h.visible=l!==null),p!==null&&(p.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const s=new io;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[t.jointName]=s,e.add(s)}return e.joints[t.jointName]}}const Tg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},Yr={h:0,s:0,l:0};function Ed(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class Ct{constructor(e,t,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,s)}set(e,t,s){if(t===void 0&&s===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ii){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,t),this}setRGB(e,t,s,o=wt.workingColorSpace){return this.r=e,this.g=t,this.b=s,wt.colorSpaceToWorking(this,o),this}setHSL(e,t,s,o=wt.workingColorSpace){if(e=Bx(e,1),t=Mt(t,0,1),s=Mt(s,0,1),t===0)this.r=this.g=this.b=s;else{const l=s<=.5?s*(1+t):s+t-s*t,u=2*s-l;this.r=Ed(u,l,e+1/3),this.g=Ed(u,l,e),this.b=Ed(u,l,e-1/3)}return wt.colorSpaceToWorking(this,o),this}setStyle(e,t=ii){function s(l){l!==void 0&&parseFloat(l)<1&&dt("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=o[1],f=o[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return s(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return s(l[4]),this.setRGB(Math.min(100,parseFloat(l[1]))/100,Math.min(100,parseFloat(l[2]))/100,Math.min(100,parseFloat(l[3]))/100,t);break;case"hsl":case"hsla":if(l=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return s(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:dt("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);dt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ii){const s=Tg[e.toLowerCase()];return s!==void 0?this.setHex(s,t):dt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}copyLinearToSRGB(e){return this.r=Qs(e.r),this.g=Qs(e.g),this.b=Qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ii){return wt.workingToColorSpace(Pn.copy(this),e),Math.round(Mt(Pn.r*255,0,255))*65536+Math.round(Mt(Pn.g*255,0,255))*256+Math.round(Mt(Pn.b*255,0,255))}getHexString(e=ii){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.workingToColorSpace(Pn.copy(this),t);const s=Pn.r,o=Pn.g,l=Pn.b,u=Math.max(s,o,l),f=Math.min(s,o,l);let h,p;const _=(f+u)/2;if(f===u)h=0,p=0;else{const y=u-f;switch(p=_<=.5?y/(u+f):y/(2-u-f),u){case s:h=(o-l)/y+(o<l?6:0);break;case o:h=(l-s)/y+2;break;case l:h=(s-o)/y+4;break}h/=6}return e.h=h,e.s=p,e.l=_,e}getRGB(e,t=wt.workingColorSpace){return wt.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=ii){wt.workingToColorSpace(Pn.copy(this),e);const t=Pn.r,s=Pn.g,o=Pn.b;return e!==ii?`color(${e} ${t.toFixed(3)} ${s.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(s*255)},${Math.round(o*255)})`}offsetHSL(e,t,s){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,s){return this.r=e.r+(t.r-e.r)*s,this.g=e.g+(t.g-e.g)*s,this.b=e.b+(t.b-e.b)*s,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(Yr),pi.s===0&&(pi.h=Yr.h),Yr.s===0&&(Yr.h=pi.h);const s=pd(pi.h,Yr.h,t),o=pd(pi.s,Yr.s,t),l=pd(pi.l,Yr.l,t);return this.setHSL(s,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,s=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*s+l[6]*o,this.g=l[1]*t+l[4]*s+l[7]*o,this.b=l[2]*t+l[5]*s+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pn=new Ct;Ct.NAMES=Tg;class t1 extends Ei{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rs,this.environmentIntensity=1,this.environmentRotation=new rs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const mi=new le,Ki=new le,wd=new le,Zi=new le,Os=new le,ks=new le,qm=new le,Td=new le,Ad=new le,Rd=new le,bd=new rn,Cd=new rn,Pd=new rn;class Dr{constructor(e=new le,t=new le,s=new le){this.a=e,this.b=t,this.c=s}static getNormal(e,t,s,o){o.subVectors(s,t),mi.subVectors(e,t),o.cross(mi);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,s,o,l){mi.subVectors(o,t),Ki.subVectors(s,t),wd.subVectors(e,t);const u=mi.dot(mi),f=mi.dot(Ki),h=mi.dot(wd),p=Ki.dot(Ki),_=Ki.dot(wd),y=u*p-f*f;if(y===0)return l.set(0,0,0),null;const x=1/y,E=(p*h-f*_)*x,M=(u*_-f*h)*x;return l.set(1-E-M,M,E)}static containsPoint(e,t,s,o){return this.getBarycoord(e,t,s,o,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,t,s,o,l,u,f,h){return this.getBarycoord(e,t,s,o,Zi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(l,Zi.x),h.addScaledVector(u,Zi.y),h.addScaledVector(f,Zi.z),h)}static getInterpolatedAttribute(e,t,s,o,l,u){return bd.setScalar(0),Cd.setScalar(0),Pd.setScalar(0),bd.fromBufferAttribute(e,t),Cd.fromBufferAttribute(e,s),Pd.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(bd,l.x),u.addScaledVector(Cd,l.y),u.addScaledVector(Pd,l.z),u}static isFrontFacing(e,t,s,o){return mi.subVectors(s,t),Ki.subVectors(e,t),mi.cross(Ki).dot(o)<0}set(e,t,s){return this.a.copy(e),this.b.copy(t),this.c.copy(s),this}setFromPointsAndIndices(e,t,s,o){return this.a.copy(e[t]),this.b.copy(e[s]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,s,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),mi.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Dr.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Dr.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,s,o,l){return Dr.getInterpolation(e,this.a,this.b,this.c,t,s,o,l)}containsPoint(e){return Dr.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Dr.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const s=this.a,o=this.b,l=this.c;let u,f;Os.subVectors(o,s),ks.subVectors(l,s),Td.subVectors(e,s);const h=Os.dot(Td),p=ks.dot(Td);if(h<=0&&p<=0)return t.copy(s);Ad.subVectors(e,o);const _=Os.dot(Ad),y=ks.dot(Ad);if(_>=0&&y<=_)return t.copy(o);const x=h*y-_*p;if(x<=0&&h>=0&&_<=0&&h-_>0)return u=h/(h-_),t.copy(s).addScaledVector(Os,u);Rd.subVectors(e,l);const E=Os.dot(Rd),M=ks.dot(Rd);if(M>=0&&E<=M)return t.copy(l);const w=E*p-h*M;if(w<=0&&p>=0&&M<=0)return f=p/(p-M),t.copy(s).addScaledVector(ks,f);const g=_*M-E*y;if(g<=0&&y-_>=0&&E-M>=0)return qm.subVectors(l,o),f=(y-_)/(y-_+(E-M)),t.copy(o).addScaledVector(qm,f);const S=1/(g+w+x);return u=w*S,f=x*S,t.copy(s).addScaledVector(Os,u).addScaledVector(ks,f)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ho{constructor(e=new le(1/0,1/0,1/0),t=new le(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,s=e.count;t<s;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const s=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const l=s.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let u=0,f=l.count;u<f;u++)e.isMesh===!0?e.getVertexPosition(u,gi):gi.fromBufferAttribute(l,u),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),El.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),El.copy(s.boundingBox)),El.applyMatrix4(e.matrixWorld),this.union(El)}const o=e.children;for(let l=0,u=o.length;l<u;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,s;return e.normal.x>0?(t=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),t<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(qa),wl.subVectors(this.max,qa),Bs.subVectors(e.a,qa),zs.subVectors(e.b,qa),Hs.subVectors(e.c,qa),!Nd(n1,Bs,zs,Hs,wl)))return!1;Rr.subVectors(zs,Bs),br.subVectors(Hs,zs),Kr.subVectors(Bs,Hs);let t=[0,-Rr.z,Rr.y,0,-br.z,br.y,0,-Kr.z,Kr.y,Rr.z,0,-Rr.x,br.z,0,-br.x,Kr.z,0,-Kr.x,-Rr.y,Rr.x,0,-br.y,br.x,0,-Kr.y,Kr.x,0];return Nd(t,Bs,zs,Hs,wl)?(Tl.crossVectors(Rr,br),t=[Tl.x,Tl.y,Tl.z],Nd(t,Bs,zs,Hs,wl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ji=[new le,new le,new le,new le,new le,new le,new le,new le],gi=new le,El=new ho,Bs=new le,zs=new le,Hs=new le,Rr=new le,br=new le,Kr=new le,qa=new le,wl=new le,Tl=new le,Zr=new le,n1=[1,0,0,0,1,0,0,0,1];function Nd(r,e,t,s,o){for(let l=0,u=r.length-3;l<=u;l+=3){Zr.fromArray(r,l);const f=o.x*Math.abs(Zr.x)+o.y*Math.abs(Zr.y)+o.z*Math.abs(Zr.z),h=e.dot(Zr),p=t.dot(Zr),_=s.dot(Zr);if(Math.max(-Math.max(h,p,_),Math.min(h,p,_))>f)return!1}return!0}const ln=new le,Al=new Pt;let i1=0;class Si extends os{constructor(e,t,s=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:i1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=s,this.usage=Ix,this.updateRanges=[],this.gpuType=vi,this.version=0,this._normalizationScale=e!==void 0?jf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,s){e*=this.itemSize,s*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[s+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,s=this.count;t<s;t++)Al.fromBufferAttribute(this,t),Al.applyMatrix3(e),this.setXY(t,Al.x,Al.y);else if(this.itemSize===3)for(let t=0,s=this.count;t<s;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix3(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyMatrix4(e){for(let t=0,s=this.count;t<s;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,s=this.count;t<s;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,s=this.count;t<s;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let s=this.array[e*this.itemSize+t];return this.normalized&&(s=this._denormalize(s)),s}setComponent(e,t,s){return this.normalized&&(s=this._normalize(s)),this.array[e*this.itemSize+t]=s,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=s,this}setXYZ(e,t,s,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),s=this._normalize(s),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=o,this}setXYZW(e,t,s,o,l){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),s=this._normalize(s),o=this._normalize(o),l=this._normalize(l)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zx(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hx(e,this.array)}}class Ag extends Si{constructor(e,t,s){super(new Uint16Array(e),t,s)}}class Rg extends Si{constructor(e,t,s){super(new Uint32Array(e),t,s)}}class yi extends Si{constructor(e,t,s){super(new Float32Array(e),t,s)}}const r1=new ho,Ya=new le,Ld=new le;class po{constructor(e=new le,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const s=this.center;t!==void 0?s.copy(t):r1.setFromPoints(e).getCenter(s);let o=0;for(let l=0,u=e.length;l<u;l++)o=Math.max(o,s.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const s=this.center.distanceToSquared(e);return t.copy(e),s>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ya.subVectors(e,this.center);const t=Ya.lengthSq();if(t>this.radius*this.radius){const s=Math.sqrt(t),o=(s-this.radius)*.5;this.center.addScaledVector(Ya,o/s),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ld.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ya.copy(e.center).add(Ld)),this.expandByPoint(Ya.copy(e.center).sub(Ld))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let s1=0;const ni=new Zt,Dd=new Ei,Gs=new le,Yn=new ho,Ka=new ho,Di=new le,Rl=new le,bl=new le;class si extends os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:s1++}),this.uuid=fo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ux(e)?Rg:Ag)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,s=0){this.groups.push({start:e,count:t,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const l=new mt().getNormalMatrix(e);s.applyNormalMatrix(l),s.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,s){return ni.makeTranslation(e,t,s),this.applyMatrix4(ni),this}scale(e,t,s){return ni.makeScale(e,t,s),this.applyMatrix4(ni),this}lookAt(e){return Dd.lookAt(e),Dd.updateMatrix(),this.applyMatrix4(Dd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const s=[];for(let o=0,l=e.length;o<l;o++){const u=e[o];s.push(u.x,u.y,u.z||0)}this.setAttribute("position",new yi(s,3))}else{const s=Math.min(e.length,t.count);for(let o=0;o<s;o++){const l=e[o];t.setXYZ(o,l.x,l.y,l.z||0)}e.length>t.count&&dt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ho);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new le(-1/0,-1/0,-1/0),new le(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const l=t[s];Yn.setFromBufferAttribute(l),this.morphTargetsRelative?(Rl.addVectors(this.boundingBox.min,Yn.min),bl.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(Rl),this.boundingBox.expandByPoint(bl)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new po);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new le,1/0);return}if(e){const s=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const f=t[l];Ka.setFromBufferAttribute(f),this.morphTargetsRelative?(Rl.addVectors(Yn.min,Ka.min),bl.addVectors(Yn.max,Ka.max),Yn.expandByPoint(Rl),Yn.expandByPoint(bl)):(Yn.expandByPoint(Ka.min),Yn.expandByPoint(Ka.max))}Yn.getCenter(s);let o=0;for(let l=0,u=e.count;l<u;l++)Di.fromBufferAttribute(e,l),o=Math.max(o,s.distanceToSquared(Di));if(t)for(let l=0,u=t.length;l<u;l++){const f=t[l],h=this.morphTargetsRelative;for(let p=0,_=f.count;p<_;p++)Di.fromBufferAttribute(f,p),h&&(Gs.fromBufferAttribute(e,p),Di.add(Gs)),o=Math.max(o,s.distanceToSquared(Di))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=t.position,o=t.normal,l=t.uv;let u=this.getAttribute("tangent");(u===void 0||u.count!==s.count)&&(u=new Si(new Float32Array(4*s.count),4),this.setAttribute("tangent",u));const f=[],h=[],p=new Uint8Array(s.count);for(let z=0;z<s.count;z++)f[z]=new le,h[z]=new le;const _=new le,y=new le,x=new le,E=new Pt,M=new Pt,w=new Pt,g=new le,S=new le;function P(z,I,j){p[z]=p[I]=p[j]=1,_.fromBufferAttribute(s,z),y.fromBufferAttribute(s,I),x.fromBufferAttribute(s,j),E.fromBufferAttribute(l,z),M.fromBufferAttribute(l,I),w.fromBufferAttribute(l,j),y.sub(_),x.sub(_),M.sub(E),w.sub(E);const te=1/(M.x*w.y-w.x*M.y);isFinite(te)&&(g.copy(y).multiplyScalar(w.y).addScaledVector(x,-M.y).multiplyScalar(te),S.copy(x).multiplyScalar(M.x).addScaledVector(y,-w.x).multiplyScalar(te),f[z].add(g),f[I].add(g),f[j].add(g),h[z].add(S),h[I].add(S),h[j].add(S))}let O=this.groups;O.length===0&&(O=[{start:0,count:e.count}]);for(let z=0,I=O.length;z<I;++z){const j=O[z],te=j.start,V=j.count;for(let se=te,ee=Math.min(e.count,te+V);se<ee;se+=3)P(e.getX(se+0),e.getX(se+1),e.getX(se+2))}const D=new le,k=new le,N=new le,v=new le;function C(z){N.fromBufferAttribute(o,z),v.copy(N);const I=f[z];D.copy(I),D.sub(N.multiplyScalar(N.dot(I))).normalize(),D.lengthSq()===0&&(Math.abs(v.x)<.9?D.set(1,0,0):D.set(0,1,0),D.crossVectors(v,D).normalize()),k.crossVectors(v,I);const te=k.dot(h[z])<0?-1:1;u.setXYZW(z,D.x,D.y,D.z,te)}for(let z=0,I=s.count;z<I;++z)p[z]&&C(z);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==t.count)s=new Si(new Float32Array(t.count*3),3),this.setAttribute("normal",s);else for(let x=0,E=s.count;x<E;x++)s.setXYZ(x,0,0,0);const o=new le,l=new le,u=new le,f=new le,h=new le,p=new le,_=new le,y=new le;if(e)for(let x=0,E=e.count;x<E;x+=3){const M=e.getX(x+0),w=e.getX(x+1),g=e.getX(x+2);o.fromBufferAttribute(t,M),l.fromBufferAttribute(t,w),u.fromBufferAttribute(t,g),_.subVectors(u,l),y.subVectors(o,l),_.cross(y),f.fromBufferAttribute(s,M),h.fromBufferAttribute(s,w),p.fromBufferAttribute(s,g),f.add(_),h.add(_),p.add(_),s.setXYZ(M,f.x,f.y,f.z),s.setXYZ(w,h.x,h.y,h.z),s.setXYZ(g,p.x,p.y,p.z)}else for(let x=0,E=t.count;x<E;x+=3)o.fromBufferAttribute(t,x+0),l.fromBufferAttribute(t,x+1),u.fromBufferAttribute(t,x+2),_.subVectors(u,l),y.subVectors(o,l),_.cross(y),s.setXYZ(x+0,_.x,_.y,_.z),s.setXYZ(x+1,_.x,_.y,_.z),s.setXYZ(x+2,_.x,_.y,_.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,s=e.count;t<s;t++)Di.fromBufferAttribute(e,t),Di.normalize(),e.setXYZ(t,Di.x,Di.y,Di.z)}toNonIndexed(){function e(f,h){const p=f.array,_=f.itemSize,y=f.normalized,x=new p.constructor(h.length*_);let E=0,M=0;for(let w=0,g=h.length;w<g;w++){f.isInterleavedBufferAttribute?E=h[w]*f.data.stride+f.offset:E=h[w]*_;for(let S=0;S<_;S++)x[M++]=p[E++]}return new Si(x,_,y)}if(this.index===null)return dt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new si,s=this.index.array,o=this.attributes;for(const f in o){const h=o[f],p=e(h,s);t.setAttribute(f,p)}const l=this.morphAttributes;for(const f in l){const h=[],p=l[f];for(let _=0,y=p.length;_<y;_++){const x=p[_],E=e(x,s);h.push(E)}t.morphAttributes[f]=h}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let f=0,h=u.length;f<h;f++){const p=u[f];t.addGroup(p.start,p.count,p.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const h=this.parameters;for(const p in h)h[p]!==void 0&&(e[p]=h[p]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const s=this.attributes;for(const h in s){const p=s[h];e.data.attributes[h]=p.toJSON(e.data)}const o={};let l=!1;for(const h in this.morphAttributes){const p=this.morphAttributes[h],_=[];for(let y=0,x=p.length;y<x;y++){const E=p[y];_.push(E.toJSON(e.data))}_.length>0&&(o[h]=_,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const f=this.boundingSphere;return f!==null&&(e.data.boundingSphere=f.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const o=e.attributes;for(const p in o){const _=o[p];this.setAttribute(p,_.clone(t))}const l=e.morphAttributes;for(const p in l){const _=[],y=l[p];for(let x=0,E=y.length;x<E;x++)_.push(y[x].clone(t));this.morphAttributes[p]=_}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let p=0,_=u.length;p<_;p++){const y=u[p];this.addGroup(y.start,y.count,y.materialIndex)}const f=e.boundingBox;f!==null&&(this.boundingBox=f.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Id=new le,a1=new le,o1=new mt;class Nr{constructor(e=new le(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,s,o){return this.normal.set(e,t,s),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,s){const o=Id.subVectors(s,t).cross(a1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,s=!0){const o=e.delta(Id),l=this.normal.dot(o);if(l===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/l;return s===!0&&(u<0||u>1)?null:t.copy(e.start).addScaledVector(o,u)}intersectsLine(e){const t=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return t<0&&s>0||s<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const s=t||o1.getNormalMatrix(e),o=this.coplanarPoint(Id).applyMatrix4(e),l=this.normal.applyMatrix3(s).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let l1=0;class la extends os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:l1++}),this.uuid=fo(),this.name="",this.type="Material",this.blending=oo,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tg,this.blendDst=ng,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=co,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fd,this.stencilZFail=fd,this.stencilZPass=fd,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const s=e[t];if(s===void 0){dt(`Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){dt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(s):o&&o.isVector2&&s&&s.isVector2||o&&o.isEuler&&s&&s.isEuler||o&&o.isVector3&&s&&s.isVector3?o.copy(s):this[t]=s}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(l=>l.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function o(l){const u=[];for(const f in l){const h=l[f];delete h.metadata,u.push(h)}return u}if(t){const l=o(e.textures),u=o(e.images);l.length>0&&(s.textures=l),u.length>0&&(s.images=u)}return s}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ct().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(s=>new Nr().fromJSON(s))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new Pt().fromArray(s)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let s=null;if(t!==null){const o=t.length;s=new Array(o);for(let l=0;l!==o;++l)s[l]=t[l].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Qi=new le,Ud=new le,Cl=new le,Pl=new le;class qf{constructor(e=new le,t=new le(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const s=t.dot(this.direction);return s<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,t),Qi.distanceToSquared(e))}distanceSqToSegment(e,t,s,o){Ud.copy(e).add(t).multiplyScalar(.5),Cl.copy(t).sub(e).normalize(),Pl.copy(this.origin).sub(Ud);const l=e.distanceTo(t)*.5,u=-this.direction.dot(Cl),f=Pl.dot(this.direction),h=-Pl.dot(Cl),p=Pl.lengthSq(),_=Math.abs(1-u*u);let y,x,E,M;if(_>0)if(y=u*h-f,x=u*f-h,M=l*_,y>=0)if(x>=-M)if(x<=M){const w=1/_;y*=w,x*=w,E=y*(y+u*x+2*f)+x*(u*y+x+2*h)+p}else x=l,y=Math.max(0,-(u*x+f)),E=-y*y+x*(x+2*h)+p;else x=-l,y=Math.max(0,-(u*x+f)),E=-y*y+x*(x+2*h)+p;else x<=-M?(y=Math.max(0,-(-u*l+f)),x=y>0?-l:Math.min(Math.max(-l,-h),l),E=-y*y+x*(x+2*h)+p):x<=M?(y=0,x=Math.min(Math.max(-l,-h),l),E=x*(x+2*h)+p):(y=Math.max(0,-(u*l+f)),x=y>0?l:Math.min(Math.max(-l,-h),l),E=-y*y+x*(x+2*h)+p);else x=u>0?-l:l,y=Math.max(0,-(u*x+f)),E=-y*y+x*(x+2*h)+p;return s&&s.copy(this.origin).addScaledVector(this.direction,y),o&&o.copy(Ud).addScaledVector(Cl,x),E}intersectSphere(e,t){if(e.radius<0)return null;Qi.subVectors(e.center,this.origin);const s=Qi.dot(this.direction),o=Qi.dot(Qi)-s*s,l=e.radius*e.radius;if(o>l)return null;const u=Math.sqrt(l-o),f=s-u,h=s+u;return h<0?null:f<0?this.at(h,t):this.at(f,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/t;return s>=0?s:null}intersectPlane(e,t){const s=this.distanceToPlane(e);return s===null?null:this.at(s,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let s,o,l,u,f,h;const p=1/this.direction.x,_=1/this.direction.y,y=1/this.direction.z,x=this.origin;return p>=0?(s=(e.min.x-x.x)*p,o=(e.max.x-x.x)*p):(s=(e.max.x-x.x)*p,o=(e.min.x-x.x)*p),_>=0?(l=(e.min.y-x.y)*_,u=(e.max.y-x.y)*_):(l=(e.max.y-x.y)*_,u=(e.min.y-x.y)*_),s>u||l>o||((l>s||isNaN(s))&&(s=l),(u<o||isNaN(o))&&(o=u),y>=0?(f=(e.min.z-x.z)*y,h=(e.max.z-x.z)*y):(f=(e.max.z-x.z)*y,h=(e.min.z-x.z)*y),s>h||f>o)||((f>s||s!==s)&&(s=f),(h<o||o!==o)&&(o=h),o<0)?null:this.at(s>=0?s:o,t)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,t,s,o,l){const u=this.origin,f=this.direction,h=f.x,p=f.y,_=f.z,y=e.x-u.x,x=e.y-u.y,E=e.z-u.z,M=t.x-u.x,w=t.y-u.y,g=t.z-u.z,S=s.x-u.x,P=s.y-u.y,O=s.z-u.z,D=Math.abs(h),k=Math.abs(p),N=Math.abs(_);let v,C,z,I,j,te,V,se,ee,ue,$,Y;if(D>=k&&D>=N?(z=h,te=y,ee=M,Y=S,h>=0?(v=p,C=_,I=x,j=E,V=w,se=g,ue=P,$=O):(v=_,C=p,I=E,j=x,V=g,se=w,ue=O,$=P)):k>=N?(z=p,te=x,ee=w,Y=P,p>=0?(v=_,C=h,I=E,j=y,V=g,se=M,ue=O,$=S):(v=h,C=_,I=y,j=E,V=M,se=g,ue=S,$=O)):(z=_,te=E,ee=g,Y=O,_>=0?(v=h,C=p,I=y,j=x,V=M,se=w,ue=S,$=P):(v=p,C=h,I=x,j=y,V=w,se=M,ue=P,$=S)),z===0)return null;const K=v/z,J=C/z,U=1/z,G=I-K*te,Ie=j-J*te,H=V-K*ee,de=se-J*ee,ge=ue-K*Y,Ae=$-J*Y,_e=ge*de-Ae*H,Ge=G*Ae-Ie*ge,Ce=H*Ie-de*G;if(o){if(_e<0||Ge<0||Ce<0)return null}else if((_e<0||Ge<0||Ce<0)&&(_e>0||Ge>0||Ce>0))return null;const we=_e+Ge+Ce;if(we===0)return null;const tt=U*(_e*te+Ge*ee+Ce*Y);return(we>0?tt<0:tt>0)?null:this.at(tt/we,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class c1 extends la{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.combine=ig,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ym=new Zt,Jr=new qf,Nl=new po,Km=new le,Ll=new le,Dl=new le,Il=new le,Zm=new le,Jm=new le,Qm=new le,Ul=new Pt,Fl=new Pt,Ol=new Pt,Fd=new rn,kl=new rn,e0=new le,Bl=new le;class ss extends Ei{constructor(e=new si,t=new c1){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){const o=t[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const f=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=l}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,s){const o=this.geometry,l=o.attributes[e],u=o.morphAttributes[e],f=o.morphTargetsRelative;s.fromBufferAttribute(l,t);const h=this.morphTargetInfluences;if(u&&h){kl.setScalar(0);for(let p=0,_=u.length;p<_;p++){const y=h[p];y!==0&&(Fd.fromBufferAttribute(u[p],t),f?kl.addScaledVector(Fd,y):kl.addScaledVector(Fd.sub(s),y))}s.add(kl)}return s}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const s=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Nl.copy(s.boundingSphere),Nl.applyMatrix4(l),Jr.copy(e.ray).recast(e.near),!(Nl.containsPoint(Jr.origin)===!1&&(Jr.intersectSphere(Nl,Km)===null||Jr.origin.distanceToSquared(Km)>(e.far-e.near)**2))&&(Ym.copy(l).invert(),Jr.copy(e.ray).applyMatrix4(Ym),!(s.boundingBox!==null&&Jr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,t,Jr)))}_computeIntersections(e,t,s){let o;const l=this.geometry,u=this.material,f=l.index,h=l.attributes.position,p=l.attributes.uv,_=l.attributes.uv1,y=l.attributes.normal,x=l.groups,E=l.drawRange;if(f!==null)if(Array.isArray(u))for(let M=0,w=x.length;M<w;M++){const g=x[M],S=u[g.materialIndex],P=Math.max(g.start,E.start),O=Math.min(f.count,Math.min(g.start+g.count,E.start+E.count));for(let D=P,k=O;D<k;D+=3){const N=f.getX(D),v=f.getX(D+1),C=f.getX(D+2);o=zl(this,S,e,s,p,_,y,N,v,C),o&&(o.faceIndex=Math.floor(D/3),o.face.materialIndex=g.materialIndex,t.push(o))}}else{const M=Math.max(0,E.start),w=Math.min(f.count,E.start+E.count);for(let g=M,S=w;g<S;g+=3){const P=f.getX(g),O=f.getX(g+1),D=f.getX(g+2);o=zl(this,u,e,s,p,_,y,P,O,D),o&&(o.faceIndex=Math.floor(g/3),t.push(o))}}else if(h!==void 0)if(Array.isArray(u))for(let M=0,w=x.length;M<w;M++){const g=x[M],S=u[g.materialIndex],P=Math.max(g.start,E.start),O=Math.min(h.count,Math.min(g.start+g.count,E.start+E.count));for(let D=P,k=O;D<k;D+=3){const N=D,v=D+1,C=D+2;o=zl(this,S,e,s,p,_,y,N,v,C),o&&(o.faceIndex=Math.floor(D/3),o.face.materialIndex=g.materialIndex,t.push(o))}}else{const M=Math.max(0,E.start),w=Math.min(h.count,E.start+E.count);for(let g=M,S=w;g<S;g+=3){const P=g,O=g+1,D=g+2;o=zl(this,u,e,s,p,_,y,P,O,D),o&&(o.faceIndex=Math.floor(g/3),t.push(o))}}}}function u1(r,e,t,s,o,l,u,f){let h;if(e.side===Vn?h=s.intersectTriangle(u,l,o,!0,f):h=s.intersectTriangle(o,l,u,e.side===ts,f),h===null)return null;Bl.copy(f),Bl.applyMatrix4(r.matrixWorld);const p=t.ray.origin.distanceTo(Bl);return p<t.near||p>t.far?null:{distance:p,point:Bl.clone(),object:r}}function zl(r,e,t,s,o,l,u,f,h,p){r.getVertexAttribute("position",f,Ll),r.getVertexAttribute("position",h,Dl),r.getVertexAttribute("position",p,Il);const _=u1(r,e,t,s,Ll,Dl,Il,e0);if(_){const y=new le;Dr.getBarycoord(e0,Ll,Dl,Il,y),o&&(r.getVertexAttribute("uv",f,Ul),r.getVertexAttribute("uv",h,Fl),r.getVertexAttribute("uv",p,Ol),_.uv=new Pt().addScaledVector(Ul,y.x).addScaledVector(Fl,y.y).addScaledVector(Ol,y.z)),l&&(r.getVertexAttribute("uv1",f,Ul),r.getVertexAttribute("uv1",h,Fl),r.getVertexAttribute("uv1",p,Ol),_.uv1=new Pt().addScaledVector(Ul,y.x).addScaledVector(Fl,y.y).addScaledVector(Ol,y.z)),u&&(r.getVertexAttribute("normal",f,Zm),r.getVertexAttribute("normal",h,Jm),r.getVertexAttribute("normal",p,Qm),_.normal=new le().addScaledVector(Zm,y.x).addScaledVector(Jm,y.y).addScaledVector(Qm,y.z),_.normal.dot(s.direction)>0&&_.normal.multiplyScalar(-1));const x={a:f,b:h,c:p,normal:new le,materialIndex:0};Dr.getNormal(Ll,Dl,Il,x.normal),_.face=x,_.barycoord=y}return _}class d1 extends Nn{constructor(e=null,t=1,s=1,o,l,u,f,h,p=nn,_=nn,y,x){super(null,u,f,h,p,_,o,l,y,x),this.isDataTexture=!0,this.image={data:e,width:t,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Qr=new po,f1=new Pt(.5,.5),Hl=new le;class vc{constructor(e=new Nr,t=new Nr,s=new Nr,o=new Nr,l=new Nr,u=new Nr){this.planes=[e,t,s,o,l,u]}set(e,t,s,o,l,u){const f=this.planes;return f[0].copy(e),f[1].copy(t),f[2].copy(s),f[3].copy(o),f[4].copy(l),f[5].copy(u),this}copy(e){const t=this.planes;for(let s=0;s<6;s++)t[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,t=xi,s=!1){const o=this.planes,l=e.elements,u=l[0],f=l[1],h=l[2],p=l[3],_=l[4],y=l[5],x=l[6],E=l[7],M=l[8],w=l[9],g=l[10],S=l[11],P=l[12],O=l[13],D=l[14],k=l[15];if(o[0].setComponents(p-u,E-_,S-M,k-P).normalize(),o[1].setComponents(p+u,E+_,S+M,k+P).normalize(),o[2].setComponents(p+f,E+y,S+w,k+O).normalize(),o[3].setComponents(p-f,E-y,S-w,k-O).normalize(),s)o[4].setComponents(h,x,g,D).normalize(),o[5].setComponents(p-h,E-x,S-g,k-D).normalize();else if(o[4].setComponents(p-h,E-x,S-g,k-D).normalize(),t===xi)o[5].setComponents(p+h,E+x,S+g,k+D).normalize();else if(t===gc)o[5].setComponents(h,x,g,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qr)}intersectsSprite(e){Qr.center.set(0,0,0);const t=f1.distanceTo(e.center);return Qr.radius=.7071067811865476+t,Qr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qr)}intersectsSphere(e){const t=this.planes,s=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(s)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let s=0;s<6;s++){const o=t[s];if(Hl.x=o.normal.x>0?e.max.x:e.min.x,Hl.y=o.normal.y>0?e.max.y:e.min.y,Hl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Hl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let s=0;s<6;s++)if(t[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const t0=new Zt;class Yf{constructor(){this.coordinateSystem=xi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,s=this._frustums;for(let o=0;o<t.length;o++){const l=t[o];t0.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),s[o]===void 0&&(s[o]=new vc),s[o].setFromProjectionMatrix(t0,l.coordinateSystem,l.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let s=0;s<this._count;s++)if(t[s].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let s=0;s<this._count;s++)if(t[s].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let s=0;s<this._count;s++)if(t[s].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let s=0;s<this._count;s++)if(t[s].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let s=0;s<this._count;s++)if(t[s].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,s=e._frustums;for(let o=0;o<e._count;o++)t[o]===void 0&&(t[o]=new vc),t[o].copy(s[o]);return this._count=e._count,this}clone(){return new Yf().copy(this)}}class bg extends la{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const xc=new le,Sc=new le,n0=new Zt,Za=new qf,Gl=new po,Od=new le,i0=new le;class h1 extends Ei{constructor(e=new si,t=new bg){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,s=[0];for(let o=1,l=t.count;o<l;o++)xc.fromBufferAttribute(t,o-1),Sc.fromBufferAttribute(t,o),s[o]=s[o-1],s[o]+=xc.distanceTo(Sc);e.setAttribute("lineDistance",new yi(s,1))}else dt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const s=this.geometry,o=this.matrixWorld,l=e.params.Line.threshold,u=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Gl.copy(s.boundingSphere),Gl.applyMatrix4(o),Gl.radius+=l,e.ray.intersectsSphere(Gl)===!1)return;n0.copy(o).invert(),Za.copy(e.ray).applyMatrix4(n0);const f=l/o.getMaxScaleOnAxis(),h=f*f,p=this.isLineSegments?2:1,_=s.index,x=s.attributes.position;if(_!==null){const E=Math.max(0,u.start),M=Math.min(_.count,u.start+u.count);for(let w=E,g=M-1;w<g;w+=p){const S=_.getX(w),P=_.getX(w+1),O=Vl(this,e,Za,h,S,P,w);O&&t.push(O)}if(this.isLineLoop){const w=_.getX(M-1),g=_.getX(E),S=Vl(this,e,Za,h,w,g,M-1);S&&t.push(S)}}else{const E=Math.max(0,u.start),M=Math.min(x.count,u.start+u.count);for(let w=E,g=M-1;w<g;w+=p){const S=Vl(this,e,Za,h,w,w+1,w);S&&t.push(S)}if(this.isLineLoop){const w=Vl(this,e,Za,h,M-1,E,M-1);w&&t.push(w)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){const o=t[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const f=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=l}}}}}function Vl(r,e,t,s,o,l,u){const f=r.geometry.attributes.position;if(xc.fromBufferAttribute(f,o),Sc.fromBufferAttribute(f,l),t.distanceSqToSegment(xc,Sc,Od,i0)>s)return;Od.applyMatrix4(r.matrixWorld);const p=e.ray.origin.distanceTo(Od);if(!(p<e.near||p>e.far))return{distance:p,point:i0.clone().applyMatrix4(r.matrixWorld),index:u,face:null,faceIndex:null,barycoord:null,object:r}}const r0=new le,s0=new le;class p1 extends h1{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,s=[];for(let o=0,l=t.count;o<l;o+=2)r0.fromBufferAttribute(t,o),s0.fromBufferAttribute(t,o+1),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+r0.distanceTo(s0);e.setAttribute("lineDistance",new yi(s,1))}else dt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Df extends la{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const a0=new Zt,If=new qf,Wl=new po,Xl=new le;class o0 extends Ei{constructor(e=new si,t=new Df){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const s=this.geometry,o=this.matrixWorld,l=e.params.Points.threshold,u=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Wl.copy(s.boundingSphere),Wl.applyMatrix4(o),Wl.radius+=l,e.ray.intersectsSphere(Wl)===!1)return;a0.copy(o).invert(),If.copy(e.ray).applyMatrix4(a0);const f=l/o.getMaxScaleOnAxis(),h=f*f,p=s.index,y=s.attributes.position;if(p!==null){const x=Math.max(0,u.start),E=Math.min(p.count,u.start+u.count);for(let M=x,w=E;M<w;M++){const g=p.getX(M);Xl.fromBufferAttribute(y,g),l0(Xl,g,h,o,e,t,this)}}else{const x=Math.max(0,u.start),E=Math.min(y.count,u.start+u.count);for(let M=x,w=E;M<w;M++)Xl.fromBufferAttribute(y,M),l0(Xl,M,h,o,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){const o=t[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const f=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=l}}}}}function l0(r,e,t,s,o,l,u){const f=If.distanceSqToPoint(r);if(f<t){const h=new le;If.closestPointToPoint(r,h),h.applyMatrix4(s);const p=o.ray.origin.distanceTo(h);if(p<o.near||p>o.far)return;l.push({distance:p,distanceToRay:Math.sqrt(f),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:u})}}class Cg extends Nn{constructor(e=[],t=Ir,s,o,l,u,f,h,p,_){super(e,t,s,o,l,u,f,h,p,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class m1 extends Nn{constructor(e,t,s,o,l,u,f,h,p){super(e,t,s,o,l,u,f,h,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ra extends Nn{constructor(e,t,s=Bi,o,l,u,f=nn,h=nn,p,_=or,y=1){if(_!==or&&_!==nr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:e,height:t,depth:y};super(x,o,l,u,f,h,_,s,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $f(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Pg extends ra{constructor(e,t=Bi,s=Ir,o,l,u=nn,f=nn,h,p=or){const _={width:e,height:e,depth:1},y=[_,_,_,_,_,_];super(e,e,t,s,o,l,u,f,h,p),this.image=y,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Ng extends Nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class mo extends si{constructor(e=1,t=1,s=1,o=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:s,widthSegments:o,heightSegments:l,depthSegments:u};const f=this;o=Math.floor(o),l=Math.floor(l),u=Math.floor(u);const h=[],p=[],_=[],y=[];let x=0,E=0;M("z","y","x",-1,-1,s,t,e,u,l,0),M("z","y","x",1,-1,s,t,-e,u,l,1),M("x","z","y",1,1,e,s,t,o,u,2),M("x","z","y",1,-1,e,s,-t,o,u,3),M("x","y","z",1,-1,e,t,s,o,l,4),M("x","y","z",-1,-1,e,t,-s,o,l,5),this.setIndex(h),this.setAttribute("position",new yi(p,3)),this.setAttribute("normal",new yi(_,3)),this.setAttribute("uv",new yi(y,2));function M(w,g,S,P,O,D,k,N,v,C,z){const I=D/v,j=k/C,te=D/2,V=k/2,se=N/2,ee=v+1,ue=C+1;let $=0,Y=0;const K=new le;for(let J=0;J<ue;J++){const U=J*j-V;for(let G=0;G<ee;G++){const Ie=G*I-te;K[w]=Ie*P,K[g]=U*O,K[S]=se,p.push(K.x,K.y,K.z),K[w]=0,K[g]=0,K[S]=N>0?1:-1,_.push(K.x,K.y,K.z),y.push(G/v),y.push(1-J/C),$+=1}}for(let J=0;J<C;J++)for(let U=0;U<v;U++){const G=x+U+ee*J,Ie=x+U+ee*(J+1),H=x+(U+1)+ee*(J+1),de=x+(U+1)+ee*J;h.push(G,Ie,de),h.push(Ie,H,de),Y+=6}f.addGroup(E,Y,z),E+=Y,x+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class wc extends si{constructor(e=1,t=1,s=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:s,heightSegments:o};const l=e/2,u=t/2,f=Math.floor(s),h=Math.floor(o),p=f+1,_=h+1,y=e/f,x=t/h,E=[],M=[],w=[],g=[];for(let S=0;S<_;S++){const P=S*x-u;for(let O=0;O<p;O++){const D=O*y-l;M.push(D,-P,0),w.push(0,0,1),g.push(O/f),g.push(1-S/h)}}for(let S=0;S<h;S++)for(let P=0;P<f;P++){const O=P+p*S,D=P+p*(S+1),k=P+1+p*(S+1),N=P+1+p*S;E.push(O,D,N),E.push(D,k,N)}this.setIndex(E),this.setAttribute("position",new yi(M,3)),this.setAttribute("normal",new yi(w,3)),this.setAttribute("uv",new yi(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wc(e.width,e.height,e.widthSegments,e.heightSegments)}}function sa(r){const e={};for(const t in r){e[t]={};for(const s in r[t]){const o=r[t][s];if(c0(o))o.isRenderTargetTexture?(dt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][s]=null):e[t][s]=o.clone();else if(Array.isArray(o))if(c0(o[0])){const l=[];for(let u=0,f=o.length;u<f;u++)l[u]=o[u].clone();e[t][s]=l}else e[t][s]=o.slice();else e[t][s]=o}}return e}function In(r){const e={};for(let t=0;t<r.length;t++){const s=sa(r[t]);for(const o in s)e[o]=s[o]}return e}function c0(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function g1(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Lg(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}const _1={clone:sa,merge:In};var v1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,x1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class as extends la{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=v1,this.fragmentShader=x1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sa(e.uniforms),this.uniformsGroups=g1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const s={};for(const o in this.extensions)this.extensions[o]===!0&&(s[o]=!0);return Object.keys(s).length>0&&(t.extensions=s),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const s in e.uniforms){const o=e.uniforms[s];switch(this.uniforms[s]={},o.type){case"t":this.uniforms[s].value=t[o.value]||null;break;case"c":this.uniforms[s].value=new Ct().setHex(o.value);break;case"v2":this.uniforms[s].value=new Pt().fromArray(o.value);break;case"v3":this.uniforms[s].value=new le().fromArray(o.value);break;case"v4":this.uniforms[s].value=new rn().fromArray(o.value);break;case"m3":this.uniforms[s].value=new mt().fromArray(o.value);break;case"m4":this.uniforms[s].value=new Zt().fromArray(o.value);break;default:this.uniforms[s].value=o.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const s in e.extensions)this.extensions[s]=e.extensions[s];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class S1 extends as{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class y1 extends la{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ax,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class M1 extends la{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const jl=new le,$l=new oa,Ii=new le;class Dg extends Ei{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(jl,$l,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jl,$l,Ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,s=!1){const o=super.updateWorldMatrix(e,t,s);return this.matrixWorld.decompose(jl,$l,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jl,$l,Ii.set(1,1,1)).invert(),o}clone(){return new this.constructor().copy(this)}}const Cr=new le,u0=new Pt,d0=new Pt;class _i extends Dg{constructor(e=50,t=1,s=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Nf*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(hd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Nf*2*Math.atan(Math.tan(hd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,s){Cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z),Cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z)}getViewSize(e,t){return this.getViewBounds(e,u0,d0),t.subVectors(d0,u0)}setViewOffset(e,t,s,o,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(hd*.5*this.fov)/this.zoom,s=2*t,o=this.aspect*s,l=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const h=u.fullWidth,p=u.fullHeight;l+=u.offsetX*o/h,t-=u.offsetY*s/p,o*=u.width/h,s*=u.height/p}const f=this.filmOffset;f!==0&&(l+=e*f/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class E1 extends Dg{constructor(e=-1,t=1,s=1,o=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=s,this.bottom=o,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,s,o,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=s-e,u=s+e,f=o+t,h=o-t;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=p*this.view.offsetX,u=l+p*this.view.width,f-=_*this.view.offsetY,h=f-_*this.view.height}this.projectionMatrix.makeOrthographic(l,u,f,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Vs=-90,Ws=1;class Kf extends Ei{constructor(e,t,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new _i(Vs,Ws,e,t);o.layers=this.layers,this.add(o);const l=new _i(Vs,Ws,e,t);l.layers=this.layers,this.add(l);const u=new _i(Vs,Ws,e,t);u.layers=this.layers,this.add(u);const f=new _i(Vs,Ws,e,t);f.layers=this.layers,this.add(f);const h=new _i(Vs,Ws,e,t);h.layers=this.layers,this.add(h);const p=new _i(Vs,Ws,e,t);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[s,o,l,u,f,h]=t;for(const p of t)this.remove(p);if(e===xi)s.up.set(0,1,0),s.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),f.up.set(0,1,0),f.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===gc)s.up.set(0,-1,0),s.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),f.up.set(0,-1,0),f.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of t)this.add(p),p.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,f,h,p,_]=this.children,y=e.getRenderTarget(),x=e.getActiveCubeFace(),E=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const w=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(s,0,o),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(s,1,o),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(s,2,o),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(s,3,o),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(s,4,o),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),s.texture.mipmapsAutoUpdate=w,e.setRenderTarget(s,5,o),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,_),e.setRenderTarget(y,x,E),e.xr.enabled=M,s.texture.needsPMREMUpdate=!0}}class w1 extends _i{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function f0(r,e,t,s){const o=T1(s);switch(t){case gg:return r*e;case vg:return r*e/o.components*o.byteLength;case Vf:return r*e/o.components*o.byteLength;case is:return r*e*2/o.components*o.byteLength;case Wf:return r*e*2/o.components*o.byteLength;case _g:return r*e*3/o.components*o.byteLength;case Oi:return r*e*4/o.components*o.byteLength;case Xf:return r*e*4/o.components*o.byteLength;case ic:case rc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case sc:case ac:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case tf:case rf:return Math.max(r,16)*Math.max(e,8)/4;case ef:case nf:return Math.max(r,8)*Math.max(e,8)/2;case sf:case af:case lf:case cf:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case of:case fc:case uf:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case df:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ff:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case hf:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case pf:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case mf:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case gf:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case _f:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case vf:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case xf:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Sf:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case yf:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Mf:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Ef:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case wf:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Tf:case Af:case Rf:return Math.ceil(r/4)*Math.ceil(e/4)*16;case bf:case Cf:return Math.ceil(r/4)*Math.ceil(e/4)*8;case hc:case Pf:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function T1(r){switch(r){case ri:case fg:return{byteLength:1,components:1};case uo:case hg:case zi:return{byteLength:2,components:1};case Hf:case Gf:return{byteLength:2,components:4};case Bi:case zf:case vi:return{byteLength:4,components:1};case pg:case mg:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bf}}));typeof window<"u"&&(window.__THREE__?dt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bf);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ig(){let r=null,e=!1,t=null,s=null;function o(l,u){s=r.requestAnimationFrame(o),t(l,u)}return{start:function(){e!==!0&&t!==null&&r!==null&&(s=r.requestAnimationFrame(o),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){r=l}}}function A1(r){const e=new WeakMap;function t(h,p){const _=h.array,y=h.usage,x=_.byteLength,E=r.createBuffer();r.bindBuffer(p,E),r.bufferData(p,_,y),h.onUploadCallback();let M;if(_ instanceof Float32Array)M=r.FLOAT;else if(typeof Float16Array<"u"&&_ instanceof Float16Array)M=r.HALF_FLOAT;else if(_ instanceof Uint16Array)M=r.UNSIGNED_SHORT;else if(_ instanceof Int16Array)M=r.SHORT;else if(_ instanceof Uint32Array)M=r.UNSIGNED_INT;else if(_ instanceof Int32Array)M=r.INT;else if(_ instanceof Int8Array)M=r.BYTE;else if(_ instanceof Uint8Array)M=r.UNSIGNED_BYTE;else if(_ instanceof Uint8ClampedArray)M=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+_);return{buffer:E,type:M,bytesPerElement:_.BYTES_PER_ELEMENT,version:h.version,size:x}}function s(h,p,_){const y=p.array,x=p.updateRanges;if(r.bindBuffer(_,h),x.length===0)r.bufferSubData(_,0,y);else{x.sort(o);let E=0;for(let M=1;M<x.length;M++){const w=x[E],g=x[M];g.start<=w.start+w.count+1?w.count=Math.max(w.count,g.start+g.count-w.start):(++E,x[E]=g)}x.length=E+1;for(let M=0,w=x.length;M<w;M++){const g=x[M];r.bufferSubData(_,g.start*y.BYTES_PER_ELEMENT,y,g.start,g.count)}p.clearUpdateRanges()}p.onUploadCallback()}function o(h,p){return h.start-p.start}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function u(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=e.get(h);p&&(r.deleteBuffer(p.buffer),e.delete(h))}function f(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const y=e.get(h);(!y||y.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const _=e.get(h);if(_===void 0)e.set(h,t(h,p));else if(_.version<h.version){if(_.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(_.buffer,h,p),_.version=h.version}}return{get:l,remove:u,update:f}}var R1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,b1=`#ifdef USE_ALPHAHASH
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
#endif`,C1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,P1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,N1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,L1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,D1=`#ifdef USE_AOMAP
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
#endif`,I1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,U1=`#ifdef USE_BATCHING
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
#endif`,F1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,O1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,k1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,B1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,z1=`#ifdef USE_IRIDESCENCE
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
#endif`,H1=`#ifdef USE_BUMPMAP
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
#endif`,G1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,V1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,W1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,X1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,j1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,q1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Y1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,K1=`#define PI 3.141592653589793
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
} // validated`,Z1=`vec3 transformedNormal = objectNormal;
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
#endif`,J1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Q1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,eS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nS="gl_FragColor = linearToOutputTexel( gl_FragColor );",iS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rS=`#ifdef USE_ENVMAP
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
#endif`,sS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,aS=`#ifdef USE_ENVMAP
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
#endif`,oS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lS=`#ifdef USE_ENVMAP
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
#endif`,cS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hS=`#ifdef USE_GRADIENTMAP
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
}`,pS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_S=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,vS=`#ifdef USE_ANISOTROPY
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
#endif`,xS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,SS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,MS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ES=`PhysicalMaterial material;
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
#endif`,wS=`uniform sampler2D dfgLUT;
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
}`,TS=`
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
#endif`,AS=`#if defined( RE_IndirectDiffuse )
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
#endif`,RS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bS=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,CS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,PS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,NS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,LS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,DS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,IS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,US=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,FS=`#if defined( USE_POINTS_UV )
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
#endif`,OS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,BS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zS=`#if defined( USE_MORPHCOLORS )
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
#endif`,HS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,GS=`#ifdef USE_MORPHTARGETS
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
#endif`,VS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,WS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,XS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$S=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,YS=`#ifdef USE_NORMALMAP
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
#endif`,KS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ZS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,JS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,QS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ey=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ty=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ny=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,iy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ry=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ay=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,oy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ly=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dy=`float getShadowMask() {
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
}`,fy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hy=`#ifdef USE_SKINNING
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
#endif`,py=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,my=`#ifdef USE_SKINNING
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
#endif`,gy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_y=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sy=`#ifdef USE_TRANSMISSION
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
#endif`,yy=`#ifdef USE_TRANSMISSION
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
#endif`,My=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ty=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ay=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ry=`uniform sampler2D t2D;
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
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cy=`uniform float backgroundBlurriness;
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
}`,Py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ny=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ly=`#include <common>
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
}`,Dy=`#if DEPTH_PACKING == 3200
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
}`,Iy=`#define DISTANCE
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
}`,Uy=`#define DISTANCE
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
}`,Fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Oy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ky=`uniform float scale;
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
}`,By=`uniform vec3 diffuse;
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
}`,zy=`#include <common>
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
}`,Hy=`uniform vec3 diffuse;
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
}`,Gy=`#define LAMBERT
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
}`,Vy=`#define LAMBERT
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
}`,Wy=`#define MATCAP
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
}`,Xy=`#define MATCAP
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
}`,jy=`#define NORMAL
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
}`,$y=`#define NORMAL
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
}`,qy=`#define PHONG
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
}`,Yy=`#define PHONG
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
}`,Ky=`#define STANDARD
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
}`,Zy=`#define STANDARD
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
}`,Jy=`#define TOON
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
}`,Qy=`#define TOON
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
}`,eM=`uniform float size;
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
}`,tM=`uniform vec3 diffuse;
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
}`,nM=`#include <common>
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
}`,iM=`uniform vec3 color;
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
}`,rM=`uniform float rotation;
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
}`,sM=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:R1,alphahash_pars_fragment:b1,alphamap_fragment:C1,alphamap_pars_fragment:P1,alphatest_fragment:N1,alphatest_pars_fragment:L1,aomap_fragment:D1,aomap_pars_fragment:I1,batching_pars_vertex:U1,batching_vertex:F1,begin_vertex:O1,beginnormal_vertex:k1,bsdfs:B1,iridescence_fragment:z1,bumpmap_pars_fragment:H1,clipping_planes_fragment:G1,clipping_planes_pars_fragment:V1,clipping_planes_pars_vertex:W1,clipping_planes_vertex:X1,color_fragment:j1,color_pars_fragment:$1,color_pars_vertex:q1,color_vertex:Y1,common:K1,defaultnormal_vertex:Z1,displacementmap_pars_vertex:J1,displacementmap_vertex:Q1,emissivemap_fragment:eS,emissivemap_pars_fragment:tS,colorspace_fragment:nS,colorspace_pars_fragment:iS,envmap_fragment:rS,envmap_common_pars_fragment:sS,envmap_pars_fragment:aS,envmap_pars_vertex:oS,envmap_physical_pars_fragment:vS,envmap_vertex:lS,fog_vertex:cS,fog_pars_vertex:uS,fog_fragment:dS,fog_pars_fragment:fS,gradientmap_pars_fragment:hS,lightmap_pars_fragment:pS,lights_lambert_fragment:mS,lights_lambert_pars_fragment:gS,lights_pars_begin:_S,lights_toon_fragment:xS,lights_toon_pars_fragment:SS,lights_phong_fragment:yS,lights_phong_pars_fragment:MS,lights_physical_fragment:ES,lights_physical_pars_fragment:wS,lights_fragment_begin:TS,lights_fragment_maps:AS,lights_fragment_end:RS,lightprobes_pars_fragment:bS,logdepthbuf_fragment:CS,logdepthbuf_pars_fragment:PS,logdepthbuf_pars_vertex:NS,logdepthbuf_vertex:LS,map_fragment:DS,map_pars_fragment:IS,map_particle_fragment:US,map_particle_pars_fragment:FS,metalnessmap_fragment:OS,metalnessmap_pars_fragment:kS,morphinstance_vertex:BS,morphcolor_vertex:zS,morphnormal_vertex:HS,morphtarget_pars_vertex:GS,morphtarget_vertex:VS,normal_fragment_begin:WS,normal_fragment_maps:XS,normal_pars_fragment:jS,normal_pars_vertex:$S,normal_vertex:qS,normalmap_pars_fragment:YS,clearcoat_normal_fragment_begin:KS,clearcoat_normal_fragment_maps:ZS,clearcoat_pars_fragment:JS,iridescence_pars_fragment:QS,opaque_fragment:ey,packing:ty,premultiplied_alpha_fragment:ny,project_vertex:iy,dithering_fragment:ry,dithering_pars_fragment:sy,roughnessmap_fragment:ay,roughnessmap_pars_fragment:oy,shadowmap_pars_fragment:ly,shadowmap_pars_vertex:cy,shadowmap_vertex:uy,shadowmask_pars_fragment:dy,skinbase_vertex:fy,skinning_pars_vertex:hy,skinning_vertex:py,skinnormal_vertex:my,specularmap_fragment:gy,specularmap_pars_fragment:_y,tonemapping_fragment:vy,tonemapping_pars_fragment:xy,transmission_fragment:Sy,transmission_pars_fragment:yy,uv_pars_fragment:My,uv_pars_vertex:Ey,uv_vertex:wy,worldpos_vertex:Ty,background_vert:Ay,background_frag:Ry,backgroundCube_vert:by,backgroundCube_frag:Cy,cube_vert:Py,cube_frag:Ny,depth_vert:Ly,depth_frag:Dy,distance_vert:Iy,distance_frag:Uy,equirect_vert:Fy,equirect_frag:Oy,linedashed_vert:ky,linedashed_frag:By,meshbasic_vert:zy,meshbasic_frag:Hy,meshlambert_vert:Gy,meshlambert_frag:Vy,meshmatcap_vert:Wy,meshmatcap_frag:Xy,meshnormal_vert:jy,meshnormal_frag:$y,meshphong_vert:qy,meshphong_frag:Yy,meshphysical_vert:Ky,meshphysical_frag:Zy,meshtoon_vert:Jy,meshtoon_frag:Qy,points_vert:eM,points_frag:tM,shadow_vert:nM,shadow_frag:iM,sprite_vert:rM,sprite_frag:sM};class Zf extends ki{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},o=[s,s,s,s,s,s];this.texture=new Cg(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new mo(5,5,5),l=new as({name:"CubemapFromEquirect",uniforms:sa(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Vn,blending:Js});l.uniforms.tEquirect.value=t;const u=new ss(o,l),f=t.minFilter;return t.minFilter===na&&(t.minFilter=Gn),new Kf(1,10,this).update(e,u),t.minFilter=f,u.geometry.dispose(),u.material.dispose(),this}clear(e,t=!0,s=!0,o=!0){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,s,o);e.setRenderTarget(l)}}class Ug{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Kf(1,10,null),this._boxMesh=new ss(new mo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let s;return e.mapping===Ir||e.mapping===ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=p0(this._name)),s=this._cubemapMaterial,s.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=h0(this._name)),s=this._equirectMaterial),s.uniforms.envMap.value=e,this.render(t,0,s),t}render(e,t,s){const o=this._boxMesh,l=this._cubeCamera;o.material=s,l.renderTarget=e,l.activeMipmapLevel=t;const u=e.width>>t;e.viewport.set(0,0,u,u),l.update(this._renderer,o),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=p0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=h0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function yc(r,e,t){return new Zf(r,{minFilter:na,generateMipmaps:e,type:zi,colorSpace:pc,depthBuffer:t})}function ca(r,e,t){return new as({name:r,uniforms:e,vertexShader:vt.cube_vert,fragmentShader:t,side:Vn,blending:Js,depthTest:!1,depthWrite:!1})}function h0(r){return ca(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function p0(r){return ca(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const aM=256,m0=256,oM=512;class lM{constructor(e){this._cubeMapGenerator=new Ug(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,s=null){const o=t*9-1,l=(o<0?Math.max(o+1,0):Math.pow(2,o))/64,u=Math.min(Math.max(Lf(6/l),16),aM),f=Math.min(2*u,m0),h=2/f,p=2/u,_=Math.max(Math.sqrt(Math.max(l*l-p*p/3-h*h/6,0)),.25*p);s!==null&&s.width!==u&&(s.dispose(),s=null),s===null&&(s=yc(u,!1,!1),s.texture.minFilter=Gn);const y=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=cM());const x=this._blurMaterial.uniforms;return x.envMap.value=y.texture,x.falloff.value=-.5/(_*_),x.level.value=Math.log2(y.width/f),x.sourceSize.value=f,x.radius.value=u>16?Math.ceil(4*_/h):0,this._cubeMapGenerator.render(s,0,this._blurMaterial),s}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,o=e.mapping===Ir||e.mapping===ns?t[0].width||t[0].image.width:t.width/8,l=Math.min(Math.max(Lf(o),m0),oM);return this._sourceTarget!==null&&this._sourceTarget.width!==l&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=yc(l,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function cM(){return ca("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const He={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},Fi={basic:{uniforms:In([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:In([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Ct(0)},envMapIntensity:{value:1}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:In([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:In([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:In([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new Ct(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:In([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:In([He.points,He.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:In([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:In([He.common,He.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:In([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:In([He.sprite,He.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distance:{uniforms:In([He.common,He.displacementmap,{referencePosition:{value:new le},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distance_vert,fragmentShader:vt.distance_frag},shadow:{uniforms:In([He.lights,He.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};Fi.physical={uniforms:In([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};const ql={r:0,b:0,g:0},uM=new Zt,Fg=new mt;Fg.set(-1,0,0,0,1,0,0,0,1);function dM(r,e,t,s,o,l){const u=new Ct(0);let f=o===!0?0:1,h,p,_=null,y=0,x=null,E=new WeakMap,M=null;function w(k){let N=k.isScene===!0?k.background:null;if(N&&N.isTexture){const v=N.mapping;(v===Ir||v===ns||v===tc||v===nc)&&k.backgroundBlurriness>0&&N.isPMREMTexture===!1?N=g(k):N=e.get(N)}return N}function g(k){const N=k.background;let v=E.get(k);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},E.set(k,v));const C=k.backgroundBlurriness;if(v.texture!==N||v.version!==N.pmremVersion||v.blurriness!==C){const z=N.image;if(!(z&&(N.isCubeTexture===!0?z.length===6&&z.includes(void 0)===!1:z.height>0)))return null;M===null&&(M=new lM(r)),v.renderTarget=M.fromTexture(N,C,v.renderTarget),v.texture!==N&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),N.addEventListener("dispose",v.onTextureDispose),v.texture=N),v.version=N.pmremVersion,v.blurriness=C}return v.renderTarget.texture}function S(k){let N=!1;const v=w(k);v===null?O(u,f):v&&v.isColor&&(O(v,1),N=!0);const C=r.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,l):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,l),(r.autoClear||N)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function P(k,N){const v=w(N);v&&v.isCubeTexture?(p===void 0&&(p=new ss(new mo(1,1,1),new as({name:"BackgroundCubeMaterial",uniforms:sa(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(C,z,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(p)),p.material.uniforms.envMap.value=v,p.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(uM.makeRotationFromEuler(N.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(Fg),p.material.toneMapped=wt.getTransfer(v.colorSpace)!==Ft,(_!==v||y!==v.version||x!==r.toneMapping)&&(p.material.needsUpdate=!0,_=v,y=v.version,x=r.toneMapping),p.layers.enableAll(),k.unshift(p,p.geometry,p.material,0,0,null)):v&&v.isTexture&&(h===void 0&&(h=new ss(new wc(2,2),new as({name:"BackgroundMaterial",uniforms:sa(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=v,h.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,h.material.toneMapped=wt.getTransfer(v.colorSpace)!==Ft,v.matrixAutoUpdate===!0&&v.updateMatrix(),h.material.uniforms.uvTransform.value.copy(v.matrix),(_!==v||y!==v.version||x!==r.toneMapping)&&(h.material.needsUpdate=!0,_=v,y=v.version,x=r.toneMapping),h.layers.enableAll(),k.unshift(h,h.geometry,h.material,0,0,null))}function O(k,N){k.getRGB(ql,Lg(r)),t.buffers.color.setClear(ql.r,ql.g,ql.b,N,l)}function D(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),E=new WeakMap,M!==null&&(M.dispose(),M=null)}return{getClearColor:function(){return u},setClearColor:function(k,N=1){u.set(k),f=N,O(u,f)},getClearAlpha:function(){return f},setClearAlpha:function(k){f=k,O(u,f)},render:S,addToRenderList:P,dispose:D}}function fM(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),s={},o=x(null);let l=o,u=!1;function f(j,te,V,se,ee){let ue=!1;const $=y(j,se,V,te);l!==$&&(l=$,p(l.object)),ue=E(j,se,V,ee),ue&&M(j,se,V,ee),ee!==null&&e.update(ee,r.ELEMENT_ARRAY_BUFFER),(ue||u)&&(u=!1,D(j,te,V,se),ee!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(ee).buffer))}function h(){return r.createVertexArray()}function p(j){return r.bindVertexArray(j)}function _(j){return r.deleteVertexArray(j)}function y(j,te,V,se){const ee=se.wireframe===!0;let ue=s[te.id];ue===void 0&&(ue={},s[te.id]=ue);const $=j.isInstancedMesh===!0?j.id:0;let Y=ue[$];Y===void 0&&(Y={},ue[$]=Y);let K=Y[V.id];K===void 0&&(K={},Y[V.id]=K);let J=K[ee];return J===void 0&&(J=x(h()),K[ee]=J),J}function x(j){const te=[],V=[],se=[];for(let ee=0;ee<t;ee++)te[ee]=0,V[ee]=0,se[ee]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:te,enabledAttributes:V,attributeDivisors:se,object:j,attributes:{},index:null}}function E(j,te,V,se){const ee=l.attributes,ue=te.attributes;let $=0;const Y=V.getAttributes();for(const K in Y)if(Y[K].location>=0){const U=ee[K];let G=ue[K];if(G===void 0&&(K==="instanceMatrix"&&j.instanceMatrix&&(G=j.instanceMatrix),K==="instanceColor"&&j.instanceColor&&(G=j.instanceColor)),U===void 0||U.attribute!==G||G&&U.data!==G.data)return!0;$++}return l.attributesNum!==$||l.index!==se}function M(j,te,V,se){const ee={},ue=te.attributes;let $=0;const Y=V.getAttributes();for(const K in Y)if(Y[K].location>=0){let U=ue[K];U===void 0&&(K==="instanceMatrix"&&j.instanceMatrix&&(U=j.instanceMatrix),K==="instanceColor"&&j.instanceColor&&(U=j.instanceColor));const G={};G.attribute=U,U&&U.data&&(G.data=U.data),ee[K]=G,$++}l.attributes=ee,l.attributesNum=$,l.index=se}function w(){const j=l.newAttributes;for(let te=0,V=j.length;te<V;te++)j[te]=0}function g(j){S(j,0)}function S(j,te){const V=l.newAttributes,se=l.enabledAttributes,ee=l.attributeDivisors;V[j]=1,se[j]===0&&(r.enableVertexAttribArray(j),se[j]=1),ee[j]!==te&&(r.vertexAttribDivisor(j,te),ee[j]=te)}function P(){const j=l.newAttributes,te=l.enabledAttributes;for(let V=0,se=te.length;V<se;V++)te[V]!==j[V]&&(r.disableVertexAttribArray(V),te[V]=0)}function O(j,te,V,se,ee,ue,$){$===!0?r.vertexAttribIPointer(j,te,V,ee,ue):r.vertexAttribPointer(j,te,V,se,ee,ue)}function D(j,te,V,se){w();const ee=se.attributes,ue=V.getAttributes(),$=te.defaultAttributeValues;for(const Y in ue){const K=ue[Y];if(K.location>=0){let J=ee[Y];if(J===void 0&&(Y==="instanceMatrix"&&j.instanceMatrix&&(J=j.instanceMatrix),Y==="instanceColor"&&j.instanceColor&&(J=j.instanceColor)),J!==void 0){const U=J.normalized,G=J.itemSize,Ie=e.get(J);if(Ie===void 0)continue;const H=Ie.buffer,de=Ie.type,ge=Ie.bytesPerElement,Ae=de===r.INT||de===r.UNSIGNED_INT||J.gpuType===zf;if(J.isInterleavedBufferAttribute){const _e=J.data,Ge=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,Ce=J.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let we=0;we<K.locationSize;we++)S(K.location+we,_e.meshPerAttribute);j.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let we=0;we<K.locationSize;we++)g(K.location+we);r.bindBuffer(r.ARRAY_BUFFER,H);for(let we=0;we<K.locationSize;we++)O(K.location+we,G/K.locationSize,de,U,Ge*ge,(Ce+G/K.locationSize*we)*ge,Ae)}else{if(J.isInstancedBufferAttribute){for(let _e=0;_e<K.locationSize;_e++)S(K.location+_e,J.meshPerAttribute);j.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let _e=0;_e<K.locationSize;_e++)g(K.location+_e);r.bindBuffer(r.ARRAY_BUFFER,H);for(let _e=0;_e<K.locationSize;_e++)O(K.location+_e,G/K.locationSize,de,U,G*ge,G/K.locationSize*_e*ge,Ae)}}else if($!==void 0){const U=$[Y];if(U!==void 0)switch(U.length){case 2:r.vertexAttrib2fv(K.location,U);break;case 3:r.vertexAttrib3fv(K.location,U);break;case 4:r.vertexAttrib4fv(K.location,U);break;default:r.vertexAttrib1fv(K.location,U)}}}}P()}function k(){z();for(const j in s){const te=s[j];for(const V in te){const se=te[V];for(const ee in se){const ue=se[ee];for(const $ in ue)_(ue[$].object),delete ue[$];delete se[ee]}}delete s[j]}}function N(j){if(s[j.id]===void 0)return;const te=s[j.id];for(const V in te){const se=te[V];for(const ee in se){const ue=se[ee];for(const $ in ue)_(ue[$].object),delete ue[$];delete se[ee]}}delete s[j.id]}function v(j){for(const te in s){const V=s[te];for(const se in V){const ee=V[se];if(ee[j.id]===void 0)continue;const ue=ee[j.id];for(const $ in ue)_(ue[$].object),delete ue[$];delete ee[j.id]}}}function C(j){for(const te in s){const V=s[te],se=j.isInstancedMesh===!0?j.id:0,ee=V[se];if(ee!==void 0){for(const ue in ee){const $=ee[ue];for(const Y in $)_($[Y].object),delete $[Y];delete ee[ue]}delete V[se],Object.keys(V).length===0&&delete s[te]}}}function z(){I(),u=!0,l!==o&&(l=o,p(l.object))}function I(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:f,reset:z,resetDefaultState:I,dispose:k,releaseStatesOfGeometry:N,releaseStatesOfObject:C,releaseStatesOfProgram:v,initAttributes:w,enableAttribute:g,disableUnusedAttributes:P}}function hM(r,e,t){let s;function o(h){s=h}function l(h,p){r.drawArrays(s,h,p),t.update(p,s,1)}function u(h,p,_){_!==0&&(r.drawArraysInstanced(s,h,p,_),t.update(p,s,_))}function f(h,p,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,h,0,p,0,_);let x=0;for(let E=0;E<_;E++)x+=p[E];t.update(x,s,1)}this.setMode=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=f}function pM(r,e,t,s){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");o=r.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(v){return!(v!==Oi&&s.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(v){const C=v===zi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==ri&&v!==vi&&!C&&s.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function h(v){if(v==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp";const _=h(p);_!==p&&(dt("WebGLRenderer:",p,"not supported, using",_,"instead."),p=_);const y=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),x=t.logarithmicDepthBuffer===!0&&y===!1;t.reversedDepthBuffer===!0&&y===!1&&dt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&y===!0&&dt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const E=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),M=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),S=r.getParameter(r.MAX_VERTEX_ATTRIBS),P=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),O=r.getParameter(r.MAX_VARYING_VECTORS),D=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),k=r.getParameter(r.MAX_SAMPLES),N=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:h,textureFormatReadable:u,textureTypeReadable:f,precision:p,logarithmicDepthBuffer:x,reversedDepthBuffer:y,maxTextures:E,maxVertexTextures:M,maxTextureSize:w,maxCubemapSize:g,maxAttributes:S,maxVertexUniforms:P,maxVaryings:O,maxFragmentUniforms:D,maxSamples:k,samples:N}}function mM(r){const e=this;let t=null,s=0,o=!1,l=!1;const u=new Nr,f=new mt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(y,x){const E=y.length!==0||x||s!==0||o;return o=x,s=y.length,E},this.beginShadows=function(){l=!0,_(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(y,x){t=_(y,x,0)},this.setState=function(y,x,E){const M=y.clippingPlanes,w=y.clipIntersection,g=y.clipShadows,S=r.get(y);if(!o||M===null||M.length===0||l&&!g)l?_(null):p();else{const P=l?0:s,O=P*4;let D=S.clippingState||null;h.value=D,D=_(M,x,O,E);for(let k=0;k!==O;++k)D[k]=t[k];S.clippingState=D,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=P}};function p(){h.value!==t&&(h.value=t,h.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function _(y,x,E,M){const w=y!==null?y.length:0;let g=null;if(w!==0){if(g=h.value,M!==!0||g===null){const S=E+w*4,P=x.matrixWorldInverse;f.getNormalMatrix(P),(g===null||g.length<S)&&(g=new Float32Array(S));for(let O=0,D=E;O!==w;++O,D+=4)u.copy(y[O]).applyMatrix4(P,f),u.normal.toArray(g,D),g[D+3]=u.constant}h.value=g,h.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,g}}const g0=256,gM=3,_M=20,Og=256,kg=16,vM=3,xM=new le,SM=new Ct;class Mc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ug(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,s=.1,o=100,l={}){const{size:u=256,position:f=xM}=l,h=this._renderer;this._setSize(u);const p=this._allocateTarget(),_=this._getSourceTarget(!0);t>0&&(_.texture.mipmapsAutoUpdate=!1);const y=h.autoClear,x=h.autoClearColor,E=h.autoClearDepth,M=h.autoClearStencil,w=e.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,w===null&&(e.background=h.getClearColor(SM));const g=new Kf(s,o,_);return g.position.copy(f),g.update(h,e),h.autoClear=y,h.autoClearColor=x,h.autoClearDepth=E,h.autoClearStencil=M,e.background=w,t>0&&(_.texture.mipmapsAutoUpdate=!0,this._blur(p,t)),this._applyPMREM(p),p}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(g0,Lf(e))}_fromTexture(e,t){e.mapping===Ir||e.mapping===ns?this._setSize(e.image.length===0?g0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const s=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(s),s}_allocateTarget(){const e=this._cubeSize,t=yc(e,!1,!1),s=Math.log2(e)-gM;for(let o=0;o<=s;o++)t.texture.mipmaps.push({width:e>>o,height:e>>o});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==t||e&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=yc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=yM(),this._integrationMaterial=MM());const t=this._cubeSize,s=e.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;const l=this._integrationMaterial.uniforms;l.envMap.value=this._sourceTarget.texture,l.sourceLod.value=Math.log2(t/kg);for(let u=0;u<=s;u++){const f=Mc.lodToRoughness(u,s);if(u>s-vM)l.roughness.value=f,this._cubeMapGenerator.render(e,u,this._integrationMaterial);else{const h=f>0?Math.log2(t)+.5*Math.log2(6/(Og*Math.pow(f,4)))+.5:0;o.roughness.value=f,o.lodBias.value=h,this._cubeMapGenerator.render(e,u,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=EM());const s=this._blurMaterial,o=s.uniforms,l=this._sourceTarget;o.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,o.envMap.value=l.texture,this._cubeMapGenerator.render(e,0,s),o.envMap.value=e.texture,this._cubeMapGenerator.render(l,0,s)}}function yM(){return ca("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Og}u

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
	`)}function MM(){return ca("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kg}},`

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
	`)}function EM(){return ca("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_M}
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
	`)}function wM(r){let e=new WeakMap,t=new WeakMap,s=null;function o(x,E=!1){return x==null?null:E?u(x):l(x)}function l(x){if(x&&x.isTexture){const E=x.mapping;if(E===tc||E===nc)if(e.has(x)){const M=e.get(x).texture;return f(M,x.mapping)}else{const M=x.image;if(M&&M.height>0){const w=new Zf(M.height);return w.fromEquirectangularTexture(r,x),e.set(x,w),x.addEventListener("dispose",p),f(w.texture,x.mapping)}else return null}}return x}function u(x){if(x&&x.isTexture&&x.isPMREMTexture!==!0){const E=x.mapping,M=E===tc||E===nc,w=E===Ir||E===ns;if(M||w){let g=t.get(x);const S=g!==void 0?g.texture.pmremVersion:0;if(x.isRenderTargetTexture&&x.pmremVersion!==S)return s===null&&(s=new Mc(r)),g=M?s.fromEquirectangular(x,g):s.fromCubemap(x,g),g.texture.pmremVersion=x.pmremVersion,t.set(x,g),g.texture;if(g!==void 0)return g.texture;{const P=x.image;return M&&P&&P.height>0||w&&P&&h(P)?(s===null&&(s=new Mc(r)),g=M?s.fromEquirectangular(x):s.fromCubemap(x),g.texture.pmremVersion=x.pmremVersion,t.set(x,g),x.addEventListener("dispose",_),g.texture):null}}}return x}function f(x,E){return E===tc?x.mapping=Ir:E===nc&&(x.mapping=ns),x}function h(x){let E=0;const M=6;for(let w=0;w<M;w++)x[w]!==void 0&&E++;return E===M}function p(x){const E=x.target;E.removeEventListener("dispose",p);const M=e.get(E);M!==void 0&&(e.delete(E),M.dispose())}function _(x){const E=x.target;E.removeEventListener("dispose",_);const M=t.get(E);M!==void 0&&(t.delete(E),M.dispose())}function y(){e=new WeakMap,t=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:o,dispose:y}}function TM(r){const e={};function t(s){if(e[s]!==void 0)return e[s];const o=r.getExtension(s);return e[s]=o,o}return{has:function(s){return t(s)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(s){const o=t(s);return o===null&&rr("WebGLRenderer: "+s+" extension not supported."),o}}}function AM(r,e,t,s){const o={},l=new WeakMap,u=new FinalizationRegistry(M=>delete o[M]);function f(M){h(M.target)}function h(M){M.index!==null&&e.remove(M.index);for(const g in M.attributes)e.remove(M.attributes[g]);M.removeEventListener("dispose",f),delete o[M.id],u.unregister(M);const w=l.get(M);w&&(e.remove(w),l.delete(M)),s.releaseStatesOfGeometry(M),M.isInstancedBufferGeometry===!0&&delete M._maxInstanceCount,t.memory.geometries--}function p(M,w){return o[w.id]!==void 0||(w.addEventListener("dispose",f),o[w.id]=new WeakRef(w),u.register(w,w.id,w),t.memory.geometries++),w}function _(M){const w=M.attributes;for(const g in w)e.update(w[g],r.ARRAY_BUFFER)}function y(M){const w=M.index,g=M.attributes.position;let S=0;if(g===void 0)return;const P=w!==null?w.count:g.count-1,O=g.count>=65535?Rg:Ag,D=new O(Math.ceil(P/3)*6,1),k=D.array;if(w!==null){const v=w.array;S=w.version;for(let C=0,z=0;C<P;C+=3){const I=v[C+0],j=v[C+1],te=v[C+2];k[z++]=I,k[z++]=j,k[z++]=j,k[z++]=te,k[z++]=te,k[z++]=I}}else{S=g.version;for(let v=0,C=0;v<P;v+=3){const z=v+0,I=v+1,j=v+2;k[C++]=z,k[C++]=I,k[C++]=I,k[C++]=j,k[C++]=j,k[C++]=z}}D.version=S;const N=l.get(M);N&&e.remove(N),l.set(M,D)}function x(M){const w=l.get(M);if(w){const g=M.index;g!==null&&w.version<g.version&&y(M)}else y(M);return l.get(M)}function E(){for(const M in o){const w=o[M].deref();w!==void 0&&h(w)}}return{get:p,update:_,getWireframeAttribute:x,dispose:E}}function RM(r,e,t){let s;function o(y){s=y}let l,u;function f(y){l=y.type,u=y.bytesPerElement}function h(y,x){r.drawElements(s,x,l,y*u),t.update(x,s,1)}function p(y,x,E){E!==0&&(r.drawElementsInstanced(s,x,l,y*u,E),t.update(x,s,E))}function _(y,x,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,x,0,l,y,0,E);let w=0;for(let g=0;g<E;g++)w+=x[g];t.update(w,s,1)}this.setMode=o,this.setIndex=f,this.render=h,this.renderInstances=p,this.renderMultiDraw=_}function bM(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function s(l,u,f){switch(t.calls++,u){case r.TRIANGLES:t.triangles+=f*(l/3);break;case r.LINES:t.lines+=f*(l/2);break;case r.LINE_STRIP:t.lines+=f*(l-1);break;case r.LINE_LOOP:t.lines+=f*l;break;case r.POINTS:t.points+=f*l;break;default:Dt("WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:s}}function CM(r,e,t){const s=new WeakMap,o=new rn;function l(u,f,h){const p=u.morphTargetInfluences,_=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,y=_!==void 0?_.length:0;let x=s.get(f);if(x===void 0||x.count!==y){let I=function(){C.dispose(),s.delete(f),f.removeEventListener("dispose",I)};var E=I;x!==void 0&&x.texture.dispose();const M=f.morphAttributes.position!==void 0,w=f.morphAttributes.normal!==void 0,g=f.morphAttributes.color!==void 0,S=f.morphAttributes.position||[],P=f.morphAttributes.normal||[],O=f.morphAttributes.color||[];let D=0;M===!0&&(D=1),w===!0&&(D=2),g===!0&&(D=3);let k=f.attributes.position.count*D,N=1;k>e.maxTextureSize&&(N=Math.ceil(k/e.maxTextureSize),k=e.maxTextureSize);const v=new Float32Array(k*N*4*y),C=new Eg(v,k,N,y);C.type=vi,C.needsUpdate=!0;const z=D*4;for(let j=0;j<y;j++){const te=S[j],V=P[j],se=O[j],ee=k*N*4*j;for(let ue=0;ue<te.count;ue++){const $=ue*z;M===!0&&(o.fromBufferAttribute(te,ue),v[ee+$+0]=o.x,v[ee+$+1]=o.y,v[ee+$+2]=o.z,v[ee+$+3]=0),w===!0&&(o.fromBufferAttribute(V,ue),v[ee+$+4]=o.x,v[ee+$+5]=o.y,v[ee+$+6]=o.z,v[ee+$+7]=0),g===!0&&(o.fromBufferAttribute(se,ue),v[ee+$+8]=o.x,v[ee+$+9]=o.y,v[ee+$+10]=o.z,v[ee+$+11]=se.itemSize===4?o.w:1)}}x={count:y,texture:C,size:new Pt(k,N)},s.set(f,x),f.addEventListener("dispose",I)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)h.getUniforms().setValue(r,"morphTexture",u.morphTexture,t);else{let M=0;for(let g=0;g<p.length;g++)M+=p[g];const w=f.morphTargetsRelative?1:1-M;h.getUniforms().setValue(r,"morphTargetBaseInfluence",w),h.getUniforms().setValue(r,"morphTargetInfluences",p)}h.getUniforms().setValue(r,"morphTargetsTexture",x.texture,t),h.getUniforms().setValue(r,"morphTargetsTextureSize",x.size)}return{update:l}}function PM(r,e,t,s,o){let l=new WeakMap;function u(p){const _=o.render.frame,y=p.geometry,x=e.get(p,y);if(l.get(x)!==_&&(e.update(x),l.set(x,_)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),l.get(p)!==_&&(t.update(p.instanceMatrix,r.ARRAY_BUFFER),p.instanceColor!==null&&t.update(p.instanceColor,r.ARRAY_BUFFER),l.set(p,_))),p.isSkinnedMesh){const E=p.skeleton;l.get(E)!==_&&(E.update(),l.set(E,_))}return x}function f(){l=new WeakMap}function h(p){const _=p.target;_.removeEventListener("dispose",h),s.releaseStatesOfObject(_),t.remove(_.instanceMatrix),_.instanceColor!==null&&t.remove(_.instanceColor)}return{update:u,dispose:f}}const NM={[rg]:"LINEAR_TONE_MAPPING",[sg]:"REINHARD_TONE_MAPPING",[ag]:"CINEON_TONE_MAPPING",[og]:"ACES_FILMIC_TONE_MAPPING",[cg]:"AGX_TONE_MAPPING",[ug]:"NEUTRAL_TONE_MAPPING",[lg]:"CUSTOM_TONE_MAPPING"};function LM(r,e,t,s,o,l){const u=new ki(e,t,{type:r,depthBuffer:o,stencilBuffer:l,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let f=null,h=null,p=null;const _=new si;_.setAttribute("position",new yi([-1,3,0,-1,-1,0,3,-1,0],3)),_.setAttribute("uv",new yi([0,2,0,0,2,0],2));const y=new S1({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),x=new ss(_,y),E=new E1(-1,1,1,-1,0,1);let M=null,w=null,g=!1,S,P=null,O=[],D=!1,k=performance.now();this.setSize=function(N,v){u.setSize(N,v),f!==null&&f.setSize(N,v),h!==null&&h.setSize(N,v);for(let C=0;C<O.length;C++){const z=O[C];z.setSize&&z.setSize(N,v)}},this.setEffects=function(N){O=N,D=O.length>0&&O[0].isRenderPass===!0;const v=u.width,C=u.height;O.length>0&&f===null&&(f=new ki(v,C,{type:zi,depthBuffer:!1,stencilBuffer:!1}),h=new ki(v,C,{type:zi,depthBuffer:!1,stencilBuffer:!1}));const z=o===!0&&O.some(I=>I.needsDepthTexture===!0);z!==(u.depthTexture!==null)&&(z===!0&&p===null&&(p=new ra(v,C),l===!0&&(p.format=nr,p.type=ia)),u.dispose(),u.depthTexture=z?p:null,u.resolveDepthBuffer=z,u.storeMultisampledDepthBuffer=z);for(let I=0;I<O.length;I++){const j=O[I];j.setSize&&j.setSize(v,C),z&&j.needsDepthTexture===!0&&j.setDepthTexture&&j.setDepthTexture(p)}},this.begin=function(N,v){if(g||N.toneMapping===sr&&O.length===0)return!1;if(P=v,v!==null){const C=v.width,z=v.height;(u.width!==C||u.height!==z)&&this.setSize(C,z)}return D===!1&&N.setRenderTarget(u),S=N.toneMapping,N.toneMapping=sr,!0},this.hasRenderPass=function(){return D},this.end=function(N){N.toneMapping=S,g=!0;const v=performance.now(),C=(v-k)/1e3;k=v;let z=u,I=f;for(let j=0;j<O.length;j++){const te=O[j];te.enabled!==!1&&(te.render(N,I,z,C),te.needsSwap!==!1&&(z=I,I=I===f?h:f))}if(M!==N.outputColorSpace||w!==N.toneMapping){M=N.outputColorSpace,w=N.toneMapping,y.defines={},wt.getTransfer(M)===Ft&&(y.defines.SRGB_TRANSFER="");const j=NM[w];j&&(y.defines[j]=""),y.needsUpdate=!0}y.uniforms.tDiffuse.value=z.texture,N.setRenderTarget(P),N.render(x,E),P=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){u.dispose(),f!==null&&f.dispose(),h!==null&&h.dispose(),p!==null&&p.dispose(),_.dispose(),y.dispose()}}const Bg=new Nn,zg=new ra(1,1),Hg=new Pg(1),Gg=new Eg,Vg=new $x,Wg=new Cg,_0=[],v0=[],x0=new Float32Array(16),S0=new Float32Array(9),y0=new Float32Array(4);function ua(r,e,t){const s=r[0];if(s<=0||s>0)return r;const o=e*t;let l=_0[o];if(l===void 0&&(l=new Float32Array(o),_0[o]=l),e!==0){s.toArray(l,0);for(let u=1,f=0;u!==e;++u)f+=t,r[u].toArray(l,f)}return l}function pn(r,e){if(r.length!==e.length)return!1;for(let t=0,s=r.length;t<s;t++)if(r[t]!==e[t])return!1;return!0}function mn(r,e){for(let t=0,s=e.length;t<s;t++)r[t]=e[t]}function Tc(r,e){let t=v0[e];t===void 0&&(t=new Int32Array(e),v0[e]=t);for(let s=0;s!==e;++s)t[s]=r.allocateTextureUnit();return t}function DM(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function IM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;r.uniform2fv(this.addr,e),mn(t,e)}}function UM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;r.uniform3fv(this.addr,e),mn(t,e)}}function FM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;r.uniform4fv(this.addr,e),mn(t,e)}}function OM(r,e){const t=this.cache,s=e.elements;if(s===void 0){if(pn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,s))return;y0.set(s),r.uniformMatrix2fv(this.addr,!1,y0),mn(t,s)}}function kM(r,e){const t=this.cache,s=e.elements;if(s===void 0){if(pn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,s))return;S0.set(s),r.uniformMatrix3fv(this.addr,!1,S0),mn(t,s)}}function BM(r,e){const t=this.cache,s=e.elements;if(s===void 0){if(pn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,s))return;x0.set(s),r.uniformMatrix4fv(this.addr,!1,x0),mn(t,s)}}function zM(r,e){const t=this.cache;e=Number(e),t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function HM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;r.uniform2iv(this.addr,e),mn(t,e)}}function GM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;r.uniform3iv(this.addr,e),mn(t,e)}}function VM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;r.uniform4iv(this.addr,e),mn(t,e)}}function WM(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function XM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;r.uniform2uiv(this.addr,e),mn(t,e)}}function jM(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;r.uniform3uiv(this.addr,e),mn(t,e)}}function $M(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;r.uniform4uiv(this.addr,e),mn(t,e)}}function Ac(r){return r.version===0&&(r.compareFunction=yg,r.needsUpdate=!0),r}function qM(r,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o);let l;this.type===r.SAMPLER_2D_SHADOW?l=Ac(zg):l=Bg,t.setTexture2D(e||l,o)}function YM(r,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o),t.setTexture3D(e||Vg,o)}function KM(r,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o);let l;this.type===r.SAMPLER_CUBE_SHADOW?l=Ac(Hg):l=Wg,t.setTextureCube(e||l,o)}function ZM(r,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o),t.setTexture2DArray(e||Gg,o)}function JM(r){switch(r){case 5126:return DM;case 35664:return IM;case 35665:return UM;case 35666:return FM;case 35674:return OM;case 35675:return kM;case 35676:return BM;case 5124:case 35670:return zM;case 35667:case 35671:return HM;case 35668:case 35672:return GM;case 35669:case 35673:return VM;case 5125:return WM;case 36294:return XM;case 36295:return jM;case 36296:return $M;case 35678:case 36198:case 36298:case 36306:case 35682:return qM;case 35679:case 36299:case 36307:return YM;case 35680:case 36300:case 36308:case 36293:return KM;case 36289:case 36303:case 36311:case 36292:return ZM}}function QM(r,e){r.uniform1fv(this.addr,e)}function e2(r,e){const t=ua(e,this.size,2);r.uniform2fv(this.addr,t)}function t2(r,e){const t=ua(e,this.size,3);r.uniform3fv(this.addr,t)}function n2(r,e){const t=ua(e,this.size,4);r.uniform4fv(this.addr,t)}function i2(r,e){const t=ua(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function r2(r,e){const t=ua(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function s2(r,e){const t=ua(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function a2(r,e){r.uniform1iv(this.addr,e)}function o2(r,e){r.uniform2iv(this.addr,e)}function l2(r,e){r.uniform3iv(this.addr,e)}function c2(r,e){r.uniform4iv(this.addr,e)}function u2(r,e){r.uniform1uiv(this.addr,e)}function d2(r,e){r.uniform2uiv(this.addr,e)}function f2(r,e){r.uniform3uiv(this.addr,e)}function h2(r,e){r.uniform4uiv(this.addr,e)}function p2(r,e,t){const s=this.cache,o=e.length,l=Tc(t,o);pn(s,l)||(r.uniform1iv(this.addr,l),mn(s,l));let u;this.type===r.SAMPLER_2D_SHADOW?u=Ac(zg):u=Bg;for(let f=0;f!==o;++f)t.setTexture2D(e[f]||u,l[f])}function m2(r,e,t){const s=this.cache,o=e.length,l=Tc(t,o);pn(s,l)||(r.uniform1iv(this.addr,l),mn(s,l));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||Vg,l[u])}function g2(r,e,t){const s=this.cache,o=e.length,l=Tc(t,o);pn(s,l)||(r.uniform1iv(this.addr,l),mn(s,l));let u;this.type===r.SAMPLER_CUBE_SHADOW?u=Ac(Hg):u=Wg;for(let f=0;f!==o;++f)t.setTextureCube(e[f]||u,l[f])}function _2(r,e,t){const s=this.cache,o=e.length,l=Tc(t,o);pn(s,l)||(r.uniform1iv(this.addr,l),mn(s,l));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||Gg,l[u])}function v2(r){switch(r){case 5126:return QM;case 35664:return e2;case 35665:return t2;case 35666:return n2;case 35674:return i2;case 35675:return r2;case 35676:return s2;case 5124:case 35670:return a2;case 35667:case 35671:return o2;case 35668:case 35672:return l2;case 35669:case 35673:return c2;case 5125:return u2;case 36294:return d2;case 36295:return f2;case 36296:return h2;case 35678:case 36198:case 36298:case 36306:case 35682:return p2;case 35679:case 36299:case 36307:return m2;case 35680:case 36300:case 36308:case 36293:return g2;case 36289:case 36303:case 36311:case 36292:return _2}}class x2{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.setValue=JM(t.type)}}class S2{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=v2(t.type)}}class y2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,s){const o=this.seq;for(let l=0,u=o.length;l!==u;++l){const f=o[l];f.setValue(e,t[f.id],s)}}}const kd=/(\w+)(\])?(\[|\.)?/g;function M0(r,e){r.seq.push(e),r.map[e.id]=e}function M2(r,e,t){const s=r.name,o=s.length;for(kd.lastIndex=0;;){const l=kd.exec(s),u=kd.lastIndex;let f=l[1];const h=l[2]==="]",p=l[3];if(h&&(f=f|0),p===void 0||p==="["&&u+2===o){M0(t,p===void 0?new x2(f,r,e):new S2(f,r,e));break}else{let y=t.map[f];y===void 0&&(y=new y2(f),M0(t,y)),t=y}}}class oc{constructor(e,t){this.seq=[],this.map={};const s=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let u=0;u<s;++u){const f=e.getActiveUniform(t,u),h=e.getUniformLocation(t,f.name);M2(f,h,this)}const o=[],l=[];for(const u of this.seq)u.type===e.SAMPLER_2D_SHADOW||u.type===e.SAMPLER_CUBE_SHADOW||u.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(u):l.push(u);o.length>0&&(this.seq=o.concat(l))}setValue(e,t,s,o){const l=this.map[t];l!==void 0&&l.setValue(e,s,o)}setOptional(e,t,s){const o=t[s];o!==void 0&&this.setValue(e,s,o)}static upload(e,t,s,o){for(let l=0,u=t.length;l!==u;++l){const f=t[l],h=s[f.id];h.needsUpdate!==!1&&f.setValue(e,h.value,o)}}static seqWithValue(e,t){const s=[];for(let o=0,l=e.length;o!==l;++o){const u=e[o];u.id in t&&s.push(u)}return s}}function E0(r,e,t){const s=r.createShader(e);return r.shaderSource(s,t),r.compileShader(s),s}const E2=37297;let w2=0;function T2(r,e){const t=r.split(`
`),s=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=o;u<l;u++){const f=u+1;s.push(`${f===e?">":" "} ${f}: ${t[u]}`)}return s.join(`
`)}const w0=new mt;function A2(r){wt._getMatrix(w0,wt.workingColorSpace,r);const e=`mat3( ${w0.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(r)){case mc:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return dt("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function T0(r,e,t){const s=r.getShaderParameter(e,r.COMPILE_STATUS),l=(r.getShaderInfoLog(e)||"").trim();if(s&&l==="")return"";const u=/ERROR: 0:(\d+)/.exec(l);if(u){const f=parseInt(u[1]);return t.toUpperCase()+`

`+l+`

`+T2(r.getShaderSource(e),f)}else return l}function R2(r,e){const t=A2(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const b2={[rg]:"Linear",[sg]:"Reinhard",[ag]:"Cineon",[og]:"ACESFilmic",[cg]:"AgX",[ug]:"Neutral",[lg]:"Custom"};function C2(r,e){const t=b2[e];return t===void 0?(dt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Yl=new le;function P2(){wt.getLuminanceCoefficients(Yl);const r=Yl.x.toFixed(4),e=Yl.y.toFixed(4),t=Yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function N2(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function L2(r){const e=[];for(const t in r){const s=r[t];s!==!1&&e.push("#define "+t+" "+s)}return e.join(`
`)}function D2(r,e){const t={},s=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let o=0;o<s;o++){const l=r.getActiveAttrib(e,o),u=l.name;let f=1;l.type===r.FLOAT_MAT2&&(f=2),l.type===r.FLOAT_MAT3&&(f=3),l.type===r.FLOAT_MAT4&&(f=4),t[u]={type:l.type,location:r.getAttribLocation(e,u),locationSize:f}}return t}function ro(r){return r!==""}function A0(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function R0(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const I2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uf(r){return r.replace(I2,U2)}function U2(r,e){const t=vt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Uf(t)}const F2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function b0(r){return r.replace(F2,O2)}function O2(r,e,t,s){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=s.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function C0(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}const k2={[ec]:"SHADOWMAP_TYPE_PCF",[no]:"SHADOWMAP_TYPE_VSM"};function B2(r){return k2[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const z2={[ns]:"ENVMAP_MODE_REFRACTION"};function H2(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":z2[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const G2={[ig]:"ENVMAP_BLENDING_MULTIPLY",[Ex]:"ENVMAP_BLENDING_MIX",[wx]:"ENVMAP_BLENDING_ADD"};function V2(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":G2[r.combine]||"ENVMAP_BLENDING_NONE"}function W2(r,e,t,s){const o=r.getContext(),l=t.defines;let u=t.vertexShader,f=t.fragmentShader;const h=B2(t),p=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",_=H2(t),y=V2(t),x=N2(t),E=L2(l),M=o.createProgram();let w,g,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(w=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(ro).join(`
`),w.length>0&&(w+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(ro).join(`
`),g.length>0&&(g+=`
`)):(w=[C0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+_:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),g=[C0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+_:"",t.envMap?"#define "+y:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==sr?"#define TONE_MAPPING":"",t.toneMapping!==sr?vt.tonemapping_pars_fragment:"",t.toneMapping!==sr?C2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,R2("linearToOutputTexel",t.outputColorSpace),P2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ro).join(`
`)),u=Uf(u),u=A0(u,t),u=R0(u,t),f=Uf(f),f=A0(f,t),f=R0(f,t),u=b0(u),f=b0(f),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,w=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,g=["#define varying in",t.glslVersion===Um?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Um?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const P=S+w+u,O=S+g+f,D=E0(o,o.VERTEX_SHADER,P),k=E0(o,o.FRAGMENT_SHADER,O);o.attachShader(M,D),o.attachShader(M,k),t.index0AttributeName!==void 0?o.bindAttribLocation(M,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(M,0,"position"),o.linkProgram(M);function N(I){if(r.debug.checkShaderErrors){const j=o.getProgramInfoLog(M)||"",te=o.getShaderInfoLog(D)||"",V=o.getShaderInfoLog(k)||"",se=j.trim(),ee=te.trim(),ue=V.trim();let $=!0,Y=!0;if(o.getProgramParameter(M,o.LINK_STATUS)===!1)if($=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(o,M,D,k);else{const K=T0(o,D,"vertex"),J=T0(o,k,"fragment");Dt("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(M,o.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+se+`
`+K+`
`+J)}else se!==""?dt("WebGLProgram: Program Info Log:",se):(ee===""||ue==="")&&(Y=!1);Y&&(I.diagnostics={runnable:$,programLog:se,vertexShader:{log:ee,prefix:w},fragmentShader:{log:ue,prefix:g}})}o.deleteShader(D),o.deleteShader(k),v=new oc(o,M),C=D2(o,M)}let v;this.getUniforms=function(){return v===void 0&&N(this),v};let C;this.getAttributes=function(){return C===void 0&&N(this),C};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=o.getProgramParameter(M,E2)),z},this.destroy=function(){s.releaseStatesOfProgram(this),o.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=w2++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=D,this.fragmentShader=k,this}let X2=0;class j2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,s){const o=this._getShaderCacheForMaterial(e);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const s of t)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let s=t.get(e);return s===void 0&&(s=new Set,t.set(e,s)),s}_getShaderStage(e){const t=this.shaderCache;let s=t.get(e);return s===void 0&&(s=new $2(e),t.set(e,s)),s}}class $2{constructor(e){this.id=X2++,this.code=e,this.usedTimes=0}}function q2(r){return r===is||r===fc||r===hc}function Y2(r,e,t,s,o,l){const u=new wg,f=new j2,h=new Set,p=[],_=new Map,y=s.logarithmicDepthBuffer,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(v){return h.add(v),v===0?"uv":`uv${v}`}function M(v,C,z,I,j,te){const V=I.fog,se=j.geometry,ee=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,ue=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,$=e.get(v.envMap||ee,ue),Y=x[v.type];let K=s.precision;v.precision!==null&&(K=s.getMaxPrecision(v.precision),K!==v.precision&&dt("WebGLProgram.getParameters:",v.precision,"not supported, using",K,"instead."));const J=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,U=J!==void 0?J.length:0;let G=0;se.morphAttributes.position!==void 0&&(G=1),se.morphAttributes.normal!==void 0&&(G=2),se.morphAttributes.color!==void 0&&(G=3);let Ie,H,de,ge;if(Y){const Be=Fi[Y];Ie=Be.vertexShader,H=Be.fragmentShader}else{Ie=v.vertexShader,H=v.fragmentShader;const Be=f.getVertexShaderStage(v),ft=f.getFragmentShaderStage(v);f.update(v,Be,ft),de=Be.id,ge=ft.id}const Ae=r.getRenderTarget(),_e=r.state.buffers.depth.getReversed(),Ge=j.isInstancedMesh===!0,Ce=j.isBatchedMesh===!0,we=!!v.map,tt=!!v.matcap,pt=!!$,Xe=pt&&$.isPMREMTexture===!0,ct=!!v.aoMap,Et=!!v.lightMap,Vt=!!v.bumpMap&&v.wireframe===!1,Tt=!!v.normalMap,It=!!v.displacementMap,Nt=!!v.emissiveMap,zt=!!v.metalnessMap,an=!!v.roughnessMap,xn=v.anisotropy>0,q=v.clearcoat>0,Sn=v.diffuseRoughness>0,Bt=v.dispersion>0,Ot=v.retroreflectivity>0,Le=v.iridescence>0,Jt=v.sheen>0,it=v.transmission>0,lt=xn&&!!v.anisotropyMap,L=q&&!!v.clearcoatMap,R=q&&!!v.clearcoatNormalMap,ne=q&&!!v.clearcoatRoughnessMap,ye=Sn&&!!v.diffuseRoughnessMap,me=Le&&!!v.iridescenceMap,Ne=Le&&!!v.iridescenceThicknessMap,De=Jt&&!!v.sheenColorMap,he=Jt&&!!v.sheenRoughnessMap,pe=!!v.specularMap,be=!!v.specularColorMap,Ve=!!v.specularIntensityMap,B=it&&!!v.transmissionMap,fe=it&&!!v.thicknessMap,Se=!!v.gradientMap,Re=!!v.alphaMap,Oe=v.alphaTest>0,ke=!!v.alphaHash,st=!!v.extensions;let ve=sr;v.toneMapped&&(Ae===null||Ae.isXRRenderTarget===!0)&&(ve=r.toneMapping);const ht=Xe?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,$e={shaderID:Y,shaderType:v.type,shaderName:v.name,vertexShader:Ie,fragmentShader:H,defines:v.defines,customVertexShaderID:de,customFragmentShaderID:ge,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:K,batching:Ce,batchingColor:Ce&&j._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&j.instanceColor!==null,instancingMorph:Ge&&j.morphTexture!==null,outputColorSpace:Ae===null?r.outputColorSpace:Ae.isXRRenderTarget===!0?Ae.texture.colorSpace:wt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:we,matcap:tt,envMap:pt,envMapMode:pt&&$.mapping,envMapPMREM:Xe,envMapMaxLod:Xe?ht.length-1:null,envMapSize:Xe?ht[0].width:null,aoMap:ct,lightMap:Et,bumpMap:Vt,normalMap:Tt,displacementMap:It,emissiveMap:Nt,normalMapObjectSpace:Tt&&v.normalMapType===Rx,normalMapTangentSpace:Tt&&v.normalMapType===Dm,packedNormalMap:Tt&&v.normalMapType===Dm&&q2(v.normalMap.format),metalnessMap:zt,roughnessMap:an,anisotropy:xn,anisotropyMap:lt,clearcoat:q,clearcoatMap:L,clearcoatNormalMap:R,clearcoatRoughnessMap:ne,diffuseRoughness:Sn,diffuseRoughnessMap:ye,dispersion:Bt,retroreflection:Ot,iridescence:Le,iridescenceMap:me,iridescenceThicknessMap:Ne,sheen:Jt,sheenColorMap:De,sheenRoughnessMap:he,specularMap:pe,specularColorMap:be,specularIntensityMap:Ve,transmission:it,transmissionMap:B,thicknessMap:fe,gradientMap:Se,opaque:v.transparent===!1&&v.blending===oo&&v.alphaToCoverage===!1,alphaMap:Re,alphaTest:Oe,alphaHash:ke,combine:v.combine,mapUv:we&&E(v.map.channel),aoMapUv:ct&&E(v.aoMap.channel),lightMapUv:Et&&E(v.lightMap.channel),bumpMapUv:Vt&&E(v.bumpMap.channel),normalMapUv:Tt&&E(v.normalMap.channel),displacementMapUv:It&&E(v.displacementMap.channel),emissiveMapUv:Nt&&E(v.emissiveMap.channel),metalnessMapUv:zt&&E(v.metalnessMap.channel),roughnessMapUv:an&&E(v.roughnessMap.channel),anisotropyMapUv:lt&&E(v.anisotropyMap.channel),clearcoatMapUv:L&&E(v.clearcoatMap.channel),clearcoatNormalMapUv:R&&E(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&E(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&E(v.diffuseRoughnessMap.channel),iridescenceMapUv:me&&E(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&E(v.iridescenceThicknessMap.channel),sheenColorMapUv:De&&E(v.sheenColorMap.channel),sheenRoughnessMapUv:he&&E(v.sheenRoughnessMap.channel),specularMapUv:pe&&E(v.specularMap.channel),specularColorMapUv:be&&E(v.specularColorMap.channel),specularIntensityMapUv:Ve&&E(v.specularIntensityMap.channel),transmissionMapUv:B&&E(v.transmissionMap.channel),thicknessMapUv:fe&&E(v.thicknessMap.channel),alphaMapUv:Re&&E(v.alphaMap.channel),vertexTangents:!!se.attributes.tangent&&(Tt||xn),vertexNormals:!!se.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!se.attributes.uv&&(we||Re),fog:!!V,useFog:v.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||se.attributes.normal===void 0&&Tt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:y,reversedDepthBuffer:_e,skinning:j.isSkinnedMesh===!0,hasPositionAttribute:se.attributes.position!==void 0,morphTargets:se.morphAttributes.position!==void 0,morphNormals:se.morphAttributes.normal!==void 0,morphColors:se.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:G,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbeGrids:te.filter(Be=>Be.texture!==null).length,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&z.length>0,shadowMapType:r.shadowMap.type,toneMapping:ve,decodeVideoTexture:we&&v.map.isVideoTexture===!0&&wt.getTransfer(v.map.colorSpace)===Ft,decodeVideoTextureEmissive:Nt&&v.emissiveMap.isVideoTexture===!0&&wt.getTransfer(v.emissiveMap.colorSpace)===Ft,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===tr,flipSided:v.side===Vn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:st&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&v.extensions.multiDraw===!0||Ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return $e.vertexUv1s=h.has(1),$e.vertexUv2s=h.has(2),$e.vertexUv3s=h.has(3),h.clear(),$e}function w(v){const C=[];if(v.shaderID?C.push(v.shaderID):(C.push(v.customVertexShaderID),C.push(v.customFragmentShaderID)),v.defines!==void 0)for(const z in v.defines)C.push(z),C.push(v.defines[z]);return v.isRawShaderMaterial===!1&&(g(C,v),S(C,v)),C.push(v.customProgramCacheKey),C.join()}function g(v,C){v.push(C.precision),v.push(C.outputColorSpace),v.push(C.envMapMode),v.push(C.envMapPMREM),v.push(C.envMapMaxLod),v.push(C.envMapSize),v.push(C.mapUv),v.push(C.alphaMapUv),v.push(C.lightMapUv),v.push(C.aoMapUv),v.push(C.bumpMapUv),v.push(C.normalMapUv),v.push(C.displacementMapUv),v.push(C.emissiveMapUv),v.push(C.metalnessMapUv),v.push(C.roughnessMapUv),v.push(C.anisotropyMapUv),v.push(C.clearcoatMapUv),v.push(C.clearcoatNormalMapUv),v.push(C.clearcoatRoughnessMapUv),v.push(C.diffuseRoughnessMapUv),v.push(C.iridescenceMapUv),v.push(C.iridescenceThicknessMapUv),v.push(C.sheenColorMapUv),v.push(C.sheenRoughnessMapUv),v.push(C.specularMapUv),v.push(C.specularColorMapUv),v.push(C.specularIntensityMapUv),v.push(C.transmissionMapUv),v.push(C.thicknessMapUv),v.push(C.combine),v.push(C.fogExp2),v.push(C.sizeAttenuation),v.push(C.morphTargetsCount),v.push(C.numSunLights),v.push(C.numDirLights),v.push(C.numPointLights),v.push(C.numSpotLights),v.push(C.numSpotLightMaps),v.push(C.numHemiLights),v.push(C.numRectAreaLights),v.push(C.numSunLightShadows),v.push(C.numDirLightShadows),v.push(C.numPointLightShadows),v.push(C.numSpotLightShadows),v.push(C.numSpotLightShadowsWithMaps),v.push(C.numLightProbeGrids),v.push(C.shadowMapType),v.push(C.toneMapping),v.push(C.numClippingPlanes),v.push(C.numClipIntersection),v.push(C.depthPacking)}function S(v,C){u.disableAll(),C.instancing&&u.enable(0),C.instancingColor&&u.enable(1),C.instancingMorph&&u.enable(2),C.matcap&&u.enable(3),C.envMap&&u.enable(4),C.normalMapObjectSpace&&u.enable(5),C.normalMapTangentSpace&&u.enable(6),C.clearcoat&&u.enable(7),C.iridescence&&u.enable(8),C.alphaTest&&u.enable(9),C.vertexColors&&u.enable(10),C.vertexAlphas&&u.enable(11),C.vertexUv1s&&u.enable(12),C.vertexUv2s&&u.enable(13),C.vertexUv3s&&u.enable(14),C.vertexTangents&&u.enable(15),C.anisotropy&&u.enable(16),C.alphaHash&&u.enable(17),C.batching&&u.enable(18),C.dispersion&&u.enable(19),C.retroreflection&&u.enable(24),C.diffuseRoughness&&u.enable(25),C.batchingColor&&u.enable(20),C.gradientMap&&u.enable(21),C.packedNormalMap&&u.enable(22),C.vertexNormals&&u.enable(23),v.push(u.mask),u.disableAll(),C.fog&&u.enable(0),C.useFog&&u.enable(1),C.flatShading&&u.enable(2),C.logarithmicDepthBuffer&&u.enable(3),C.reversedDepthBuffer&&u.enable(4),C.skinning&&u.enable(5),C.morphTargets&&u.enable(6),C.morphNormals&&u.enable(7),C.morphColors&&u.enable(8),C.premultipliedAlpha&&u.enable(9),C.shadowMapEnabled&&u.enable(10),C.doubleSided&&u.enable(11),C.flipSided&&u.enable(12),C.useDepthPacking&&u.enable(13),C.dithering&&u.enable(14),C.transmission&&u.enable(15),C.sheen&&u.enable(16),C.opaque&&u.enable(17),C.pointsUvs&&u.enable(18),C.decodeVideoTexture&&u.enable(19),C.decodeVideoTextureEmissive&&u.enable(20),C.alphaToCoverage&&u.enable(21),C.numLightProbeGrids>0&&u.enable(22),C.hasPositionAttribute&&u.enable(23),v.push(u.mask)}function P(v){const C=x[v.type];let z;if(C){const I=Fi[C];z=_1.clone(I.uniforms)}else z=v.uniforms;return z}function O(v,C){let z=_.get(C);return z!==void 0?++z.usedTimes:(z=new W2(r,C,v,o),p.push(z),_.set(C,z)),z}function D(v){if(--v.usedTimes===0){const C=p.indexOf(v);p[C]=p[p.length-1],p.pop(),_.delete(v.cacheKey),v.destroy()}}function k(v){f.remove(v)}function N(){f.dispose()}return{getParameters:M,getProgramCacheKey:w,getUniforms:P,acquireProgram:O,releaseProgram:D,releaseShaderCache:k,programs:p,dispose:N}}function K2(){let r=new WeakMap;function e(u){return r.has(u)}function t(u){let f=r.get(u);return f===void 0&&(f={},r.set(u,f)),f}function s(u){r.delete(u)}function o(u,f,h){r.get(u)[f]=h}function l(){r=new WeakMap}return{has:e,get:t,remove:s,update:o,dispose:l}}function Z2(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function P0(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function N0(){const r=[];let e=0;const t=[],s=[],o=[];function l(){e=0,t.length=0,s.length=0,o.length=0}function u(x){let E=0;return x.isInstancedMesh&&(E+=2),x.isSkinnedMesh&&(E+=1),E}function f(x,E,M,w,g,S){let P=r[e];return P===void 0?(P={id:x.id,object:x,geometry:E,material:M,materialVariant:u(x),groupOrder:w,renderOrder:x.renderOrder,z:g,group:S},r[e]=P):(P.id=x.id,P.object=x,P.geometry=E,P.material=M,P.materialVariant=u(x),P.groupOrder=w,P.renderOrder=x.renderOrder,P.z=g,P.group=S),e++,P}function h(x,E,M,w,g,S,P){P.reversedDepth===!0&&(g=-g);const O=f(x,E,M,w,g,S);M.transmission>0?s.push(O):M.transparent===!0?o.push(O):t.push(O)}function p(x,E,M,w,g,S){const P=f(x,E,M,w,g,S);M.transmission>0?s.unshift(P):M.transparent===!0?o.unshift(P):t.unshift(P)}function _(x,E){t.length>1&&t.sort(x||Z2),s.length>1&&s.sort(E||P0),o.length>1&&o.sort(E||P0)}function y(){for(let x=e,E=r.length;x<E;x++){const M=r[x];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:s,transparent:o,init:l,push:h,unshift:p,finish:y,sort:_}}function J2(){let r=new WeakMap;function e(s,o){const l=r.get(s);let u;return l===void 0?(u=new N0,r.set(s,[u])):o>=l.length?(u=new N0,l.push(u)):u=l[o],u}function t(){r=new WeakMap}return{get:e,dispose:t}}function Q2(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new le,color:new Ct};break;case"SpotLight":t={position:new le,direction:new le,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new le,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new le,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":t={color:new Ct,position:new le,halfWidth:new le,halfHeight:new le};break}return r[e.id]=t,t}}}function e3(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let t3=0;function n3(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function i3(r){const e=new Q2,t=e3(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},o=new le,l=new Zt,u=new Zt;function f(p){let _=0,y=0,x=0,E=0,M=0,w=0,g=0,S=0,P=0,O=0,D=0,k=0,N=0,v=0,C=0,z=0;p.sort(n3);for(let j=0,te=p.length;j<te;j++){const V=p[j],se=V.color,ee=V.intensity,ue=V.distance;let $=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===is?$=V.shadow.map.texture:$=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)_+=se.r*ee,y+=se.g*ee,x+=se.b*ee;else if(V.isSunLight){const Y=e.get(V);if(Y.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const K=V.shadow,J=t.get(V);J.shadowIntensity=K.intensity,J.shadowBias=K.bias,J.shadowNormalBias=K.normalBias,J.shadowRadius=K.radius,J.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),s.sunShadow[M]=J,s.sunShadowMap[M]=$;const U=K.getViewportCount();for(let G=0;G<U;G++)s.sunShadowMatrix[w+G]=K.getMatrix(G),s.sunShadowCascade[w+G]=K._cascadeData[G];w+=U,M++}s.sun[E]=Y,E++}else if(V.isDirectionalLight){const Y=e.get(V);if(Y.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const K=V.shadow,J=t.get(V);J.shadowIntensity=K.intensity,J.shadowBias=K.bias,J.shadowNormalBias=K.normalBias,J.shadowRadius=K.radius,J.shadowMapSize=K.mapSize,s.directionalShadow[g]=J,s.directionalShadowMap[g]=$,s.directionalShadowMatrix[g]=V.shadow.matrix,k++}s.directional[g]=Y,g++}else if(V.isSpotLight){const Y=e.get(V);Y.position.setFromMatrixPosition(V.matrixWorld),Y.color.copy(se).multiplyScalar(ee),Y.distance=ue,Y.coneCos=Math.cos(V.angle),Y.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),Y.decay=V.decay,s.spot[P]=Y;const K=V.shadow;if(V.map&&(s.spotLightMap[C]=V.map,C++,K.updateMatrices(V),V.castShadow&&z++),s.spotLightMatrix[P]=K.matrix,V.castShadow){const J=t.get(V);J.shadowIntensity=K.intensity,J.shadowBias=K.bias,J.shadowNormalBias=K.normalBias,J.shadowRadius=K.radius,J.shadowMapSize=K.mapSize,s.spotShadow[P]=J,s.spotShadowMap[P]=$,v++}P++}else if(V.isRectAreaLight){const Y=e.get(V);Y.color.copy(se).multiplyScalar(ee),Y.halfWidth.set(V.width*.5,0,0),Y.halfHeight.set(0,V.height*.5,0),s.rectArea[O]=Y,O++}else if(V.isPointLight){const Y=e.get(V);if(Y.color.copy(V.color).multiplyScalar(V.intensity),Y.distance=V.distance,Y.decay=V.decay,V.castShadow){const K=V.shadow,J=t.get(V);J.shadowIntensity=K.intensity,J.shadowBias=K.bias,J.shadowNormalBias=K.normalBias,J.shadowRadius=K.radius,J.shadowMapSize=K.mapSize,J.shadowCameraNear=K.camera.near,J.shadowCameraFar=K.camera.far,s.pointShadow[S]=J,s.pointShadowMap[S]=$,s.pointShadowMatrix[S]=V.shadow.matrix,N++}s.point[S]=Y,S++}else if(V.isHemisphereLight){const Y=e.get(V);Y.skyColor.copy(V.color).multiplyScalar(ee),Y.groundColor.copy(V.groundColor).multiplyScalar(ee),s.hemi[D]=Y,D++}}O>0&&(r.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=He.LTC_FLOAT_1,s.rectAreaLTC2=He.LTC_FLOAT_2):(s.rectAreaLTC1=He.LTC_HALF_1,s.rectAreaLTC2=He.LTC_HALF_2)),s.ambient[0]=_,s.ambient[1]=y,s.ambient[2]=x;const I=s.hash;(I.sunLength!==E||I.directionalLength!==g||I.pointLength!==S||I.spotLength!==P||I.rectAreaLength!==O||I.hemiLength!==D||I.numSunShadows!==M||I.numDirectionalShadows!==k||I.numPointShadows!==N||I.numSpotShadows!==v||I.numSpotMaps!==C)&&(s.sun.length=E,s.directional.length=g,s.spot.length=P,s.rectArea.length=O,s.point.length=S,s.hemi.length=D,s.sunShadow.length=M,s.sunShadowMap.length=M,s.sunShadowMatrix.length=w,s.sunShadowCascade.length=w,s.directionalShadow.length=k,s.directionalShadowMap.length=k,s.directionalShadowMatrix.length=k,s.pointShadow.length=N,s.pointShadowMap.length=N,s.pointShadowMatrix.length=N,s.spotShadow.length=v,s.spotShadowMap.length=v,s.spotLightMatrix.length=v+C-z,s.spotLightMap.length=C,s.numSpotLightShadowsWithMaps=z,I.sunLength=E,I.directionalLength=g,I.pointLength=S,I.spotLength=P,I.rectAreaLength=O,I.hemiLength=D,I.numSunShadows=M,I.numDirectionalShadows=k,I.numPointShadows=N,I.numSpotShadows=v,I.numSpotMaps=C,s.version=t3++)}function h(p,_){let y=0,x=0,E=0,M=0,w=0,g=0;const S=_.matrixWorldInverse;for(let P=0,O=p.length;P<O;P++){const D=p[P];if(D.isSunLight){const k=s.sun[y];k.direction.setFromMatrixPosition(D.matrixWorld),k.direction.transformDirection(S),y++}else if(D.isDirectionalLight){const k=s.directional[x];k.direction.setFromMatrixPosition(D.matrixWorld),o.setFromMatrixPosition(D.target.matrixWorld),k.direction.sub(o),k.direction.transformDirection(S),x++}else if(D.isSpotLight){const k=s.spot[M];k.position.setFromMatrixPosition(D.matrixWorld),k.position.applyMatrix4(S),k.direction.setFromMatrixPosition(D.matrixWorld),o.setFromMatrixPosition(D.target.matrixWorld),k.direction.sub(o),k.direction.transformDirection(S),M++}else if(D.isRectAreaLight){const k=s.rectArea[w];k.position.setFromMatrixPosition(D.matrixWorld),k.position.applyMatrix4(S),u.identity(),l.copy(D.matrixWorld),l.premultiply(S),u.extractRotation(l),k.halfWidth.set(D.width*.5,0,0),k.halfHeight.set(0,D.height*.5,0),k.halfWidth.applyMatrix4(u),k.halfHeight.applyMatrix4(u),w++}else if(D.isPointLight){const k=s.point[E];k.position.setFromMatrixPosition(D.matrixWorld),k.position.applyMatrix4(S),E++}else if(D.isHemisphereLight){const k=s.hemi[g];k.direction.setFromMatrixPosition(D.matrixWorld),k.direction.transformDirection(S),g++}}}return{setup:f,setupView:h,state:s}}function L0(r){const e=new i3(r),t=[],s=[],o=[];function l(y){_.camera=y,t.length=0,s.length=0,o.length=0}function u(y){y.isLightProbeGrid?o.push(y):t.push(y)}function f(y){s.push(y)}function h(){e.setup(t),o.sort((y,x)=>y.priority-x.priority||y.id-x.id)}function p(y){e.setupView(t,y)}const _={lightsArray:t,shadowsArray:s,lightProbeGridArray:o,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:l,state:_,setupLights:h,setupLightsView:p,pushLight:u,pushShadow:f}}function r3(r){let e=new WeakMap;function t(o,l=0){const u=e.get(o);let f;return u===void 0?(f=new L0(r),e.set(o,[f])):l>=u.length?(f=new L0(r),u.push(f)):f=u[l],f}function s(){e=new WeakMap}return{get:t,dispose:s}}const s3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a3=`uniform sampler2D shadow_pass;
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
}`,o3=[new le(1,0,0),new le(-1,0,0),new le(0,1,0),new le(0,-1,0),new le(0,0,1),new le(0,0,-1)],l3=[new le(0,-1,0),new le(0,-1,0),new le(0,0,1),new le(0,0,-1),new le(0,-1,0),new le(0,-1,0)],D0=new Zt,Ja=new le,Bd=new le;function c3(r,e,t){let s=new vc;const o=new Pt,l=new Pt,u=new rn,f=new y1,h=new M1,p={},_=t.maxTextureSize,y={[ts]:Vn,[Vn]:ts,[tr]:tr},x=new as({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:s3,fragmentShader:a3}),E=x.clone();E.defines.HORIZONTAL_PASS=1;const M=new si;M.setAttribute("position",new Si(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new ss(M,x),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ec;let S=this.type;this.render=function(N,v,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||N.length===0)return;this.type===rx&&(dt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ec);const z=r.getRenderTarget(),I=r.getActiveCubeFace(),j=r.getActiveMipmapLevel(),te=r.state;te.setBlending(Js),te.buffers.depth.getReversed()===!0?te.buffers.color.setClear(0,0,0,0):te.buffers.color.setClear(1,1,1,1),te.buffers.depth.setTest(!0),te.setScissorTest(!1);const V=S!==this.type;V&&v.traverse(function(se){se.material&&(Array.isArray(se.material)?se.material.forEach(ee=>ee.needsUpdate=!0):se.material.needsUpdate=!0)});for(let se=0,ee=N.length;se<ee;se++){const ue=N[se],$=ue.shadow;if($===void 0){dt("WebGLShadowMap:",ue,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;o.copy($.mapSize);const Y=$.getFrameExtents();o.multiply(Y),l.copy($.mapSize),(o.x>_||o.y>_)&&(o.x>_&&(l.x=Math.floor(_/Y.x),o.x=l.x*Y.x,$.mapSize.x=l.x),o.y>_&&(l.y=Math.floor(_/Y.y),o.y=l.y*Y.y,$.mapSize.y=l.y));const K=r.state.buffers.depth.getReversed();if($.camera._reversedDepth=K,$.map===null||V===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===no){if(ue.isPointLight){dt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new ki(o.x,o.y,{format:is,type:zi,minFilter:Gn,magFilter:Gn,generateMipmaps:!1}),$.map.texture.name=ue.name+".shadowMap",$.map.depthTexture=new ra(o.x,o.y,vi),$.map.depthTexture.name=ue.name+".shadowMapDepth",$.map.depthTexture.format=or,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=nn,$.map.depthTexture.magFilter=nn}else ue.isPointLight?($.map=new Zf(o.x),$.map.depthTexture=new Pg(o.x,Bi)):($.map=new ki(o.x,o.y),$.map.depthTexture=new ra(o.x,o.y,Bi)),$.map.depthTexture.name=ue.name+".shadowMap",$.map.depthTexture.format=or,this.type===ec?($.map.depthTexture.compareFunction=K?Sg:xg,$.map.depthTexture.minFilter=Gn,$.map.depthTexture.magFilter=Gn):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=nn,$.map.depthTexture.magFilter=nn);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==o.x||$.map.height!==o.y)&&$.map.setSize(o.x,o.y);const J=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();ue.isPointLight!==!0&&$.updateMatrices(ue,C);const U=($.camera.layers.mask&4294967294)!==0?$.camera.layers:C.layers;for(let G=0;G<J;G++){const Ie=$.getCamera(G);if(ue.isPointLight){const H=$.camera,de=$.matrix,ge=ue.distance||H.far;ge!==H.far&&(H.far=ge,H.updateProjectionMatrix()),Ja.setFromMatrixPosition(ue.matrixWorld),H.position.copy(Ja),Bd.copy(H.position),Bd.add(o3[G]),H.up.copy(l3[G]),H.lookAt(Bd),H.updateMatrixWorld(),de.makeTranslation(-Ja.x,-Ja.y,-Ja.z),D0.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),$._frustum.setFromProjectionMatrix(D0,H.coordinateSystem,H.reversedDepth)}if($.map.isWebGLCubeRenderTarget)r.setRenderTarget($.map,G),r.clear();else{G===0&&(r.setRenderTarget($.map),r.clear());const H=$.getViewport(G);u.set(l.x*H.x,l.y*H.y,l.x*H.z,l.y*H.w),te.viewport(u)}s=$.getFrustum(G),D(v,C,Ie,ue,U,this.type)}$.isPointLightShadow!==!0&&this.type===no&&P($,C),$.needsUpdate=!1}S=this.type,g.needsUpdate=!1,r.setRenderTarget(z,I,j)};function P(N,v){const C=e.update(w);x.defines.VSM_SAMPLES!==N.blurSamples&&(x.defines.VSM_SAMPLES=N.blurSamples,E.defines.VSM_SAMPLES=N.blurSamples,x.needsUpdate=!0,E.needsUpdate=!0),N.mapPass===null?N.mapPass=new ki(o.x,o.y,{format:is,type:zi}):(N.mapPass.width!==N.map.width||N.mapPass.height!==N.map.height)&&N.mapPass.setSize(N.map.width,N.map.height),x.uniforms.shadow_pass.value=N.map.depthTexture,x.uniforms.resolution.value.set(N.map.width,N.map.height),x.uniforms.radius.value=N.radius,r.setRenderTarget(N.mapPass),r.clear(),r.renderBufferDirect(v,null,C,x,w,null),E.uniforms.shadow_pass.value=N.mapPass.texture,E.uniforms.resolution.value.set(N.map.width,N.map.height),E.uniforms.radius.value=N.radius,r.setRenderTarget(N.map),r.clear(),r.renderBufferDirect(v,null,C,E,w,null)}function O(N,v,C,z){let I=null;const j=C.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(j!==void 0)I=j;else if(I=C.isPointLight===!0?h:f,r.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const te=I.uuid,V=v.uuid;let se=p[te];se===void 0&&(se={},p[te]=se);let ee=se[V];ee===void 0&&(ee=I.clone(),se[V]=ee,v.addEventListener("dispose",k)),I=ee}if(I.visible=v.visible,I.wireframe=v.wireframe,z===no?I.side=v.shadowSide!==null?v.shadowSide:v.side:I.side=v.shadowSide!==null?v.shadowSide:y[v.side],I.alphaMap=v.alphaMap,I.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,I.map=v.map,I.clipShadows=v.clipShadows,I.clippingPlanes=v.clippingPlanes,I.clipIntersection=v.clipIntersection,I.displacementMap=v.displacementMap,I.displacementScale=v.displacementScale,I.displacementBias=v.displacementBias,I.wireframeLinewidth=v.wireframeLinewidth,I.linewidth=v.linewidth,C.isPointLight===!0&&I.isMeshDistanceMaterial===!0){const te=r.properties.get(I);te.light=C}return I}function D(N,v,C,z,I,j){if(N.visible===!1)return;if(N.layers.test(I)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&j===no)&&(!N.frustumCulled||N.intersectsFrustum(s))){N.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,N.matrixWorld);const se=e.update(N),ee=N.material;if(Array.isArray(ee)){const ue=se.groups;for(let $=0,Y=ue.length;$<Y;$++){const K=ue[$],J=ee[K.materialIndex];if(J&&J.visible){const U=O(N,J,z,j);N.onBeforeShadow(r,N,v,C,se,U,K),r.renderBufferDirect(C,null,se,U,N,K),N.onAfterShadow(r,N,v,C,se,U,K)}}}else if(ee.visible){const ue=O(N,ee,z,j);N.onBeforeShadow(r,N,v,C,se,ue,null),r.renderBufferDirect(C,null,se,ue,N,null),N.onAfterShadow(r,N,v,C,se,ue,null)}}const V=N.children;for(let se=0,ee=V.length;se<ee;se++)D(V[se],v,C,z,I,j)}function k(N){N.target.removeEventListener("dispose",k);for(const C in p){const z=p[C],I=N.target.uuid;I in z&&(z[I].dispose(),delete z[I])}}}function u3(r,e){function t(){let B=!1;const fe=new rn;let Se=null;const Re=new rn(0,0,0,0);return{setMask:function(Oe){Se!==Oe&&!B&&(r.colorMask(Oe,Oe,Oe,Oe),Se=Oe)},setLocked:function(Oe){B=Oe},setClear:function(Oe,ke,st,ve,ht){ht===!0&&(Oe*=ve,ke*=ve,st*=ve),fe.set(Oe,ke,st,ve),Re.equals(fe)===!1&&(r.clearColor(Oe,ke,st,ve),Re.copy(fe))},reset:function(){B=!1,Se=null,Re.set(-1,0,0,0)}}}function s(){let B=!1,fe=!1,Se=null,Re=null,Oe=null;return{setReversed:function(ke){if(fe!==ke){const st=e.get("EXT_clip_control");ke?st.clipControlEXT(st.LOWER_LEFT_EXT,st.ZERO_TO_ONE_EXT):st.clipControlEXT(st.LOWER_LEFT_EXT,st.NEGATIVE_ONE_TO_ONE_EXT),fe=ke;const ve=Oe;Oe=null,this.setClear(ve)}},getReversed:function(){return fe},setTest:function(ke){ke?_e(r.DEPTH_TEST):Ge(r.DEPTH_TEST)},setMask:function(ke){Se!==ke&&!B&&(r.depthMask(ke),Se=ke)},setFunc:function(ke){if(fe&&(ke=kx[ke]),Re!==ke){switch(ke){case Xd:r.depthFunc(r.NEVER);break;case jd:r.depthFunc(r.ALWAYS);break;case $d:r.depthFunc(r.LESS);break;case co:r.depthFunc(r.LEQUAL);break;case qd:r.depthFunc(r.EQUAL);break;case Yd:r.depthFunc(r.GEQUAL);break;case Kd:r.depthFunc(r.GREATER);break;case Zd:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Re=ke}},setLocked:function(ke){B=ke},setClear:function(ke){Oe!==ke&&(Oe=ke,fe&&(ke=1-ke),r.clearDepth(ke))},reset:function(){B=!1,Se=null,Re=null,Oe=null,fe=!1}}}function o(){let B=!1,fe=null,Se=null,Re=null,Oe=null,ke=null,st=null,ve=null,ht=null;return{setTest:function($e){B||($e?_e(r.STENCIL_TEST):Ge(r.STENCIL_TEST))},setMask:function($e){fe!==$e&&!B&&(r.stencilMask($e),fe=$e)},setFunc:function($e,Be,ft){(Se!==$e||Re!==Be||Oe!==ft)&&(r.stencilFunc($e,Be,ft),Se=$e,Re=Be,Oe=ft)},setOp:function($e,Be,ft){(ke!==$e||st!==Be||ve!==ft)&&(r.stencilOp($e,Be,ft),ke=$e,st=Be,ve=ft)},setLocked:function($e){B=$e},setClear:function($e){ht!==$e&&(r.clearStencil($e),ht=$e)},reset:function(){B=!1,fe=null,Se=null,Re=null,Oe=null,ke=null,st=null,ve=null,ht=null}}}const l=new t,u=new s,f=new o;let h={};const p=new WeakMap;let _={},y={},x={},E=new WeakMap,M=[],w=null,g=!1,S=null,P=null,O=null,D=null,k=null,N=null,v=null,C=new Ct(0,0,0),z=0,I=!1,j=null,te=null,V=null,se=null,ee=null;const ue=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,Y=0;const K=r.getParameter(r.VERSION);K.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(K)[1]),$=Y>=1):K.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),$=Y>=2);let J=null,U={};const G=r.getParameter(r.SCISSOR_BOX),Ie=r.getParameter(r.VIEWPORT),H=new rn().fromArray(G),de=new rn().fromArray(Ie);function ge(B,fe,Se,Re){const Oe=new Uint8Array(4),ke=r.createTexture();r.bindTexture(B,ke),r.texParameteri(B,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(B,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let st=0;st<Se;st++)B===r.TEXTURE_3D||B===r.TEXTURE_2D_ARRAY?r.texImage3D(fe,0,r.RGBA,1,1,Re,0,r.RGBA,r.UNSIGNED_BYTE,Oe):r.texImage2D(fe+st,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Oe);return ke}const Ae={};Ae[r.TEXTURE_2D]=ge(r.TEXTURE_2D,r.TEXTURE_2D,1),Ae[r.TEXTURE_CUBE_MAP]=ge(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ae[r.TEXTURE_2D_ARRAY]=ge(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ae[r.TEXTURE_3D]=ge(r.TEXTURE_3D,r.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),f.setClear(0),_e(r.DEPTH_TEST),u.setFunc(co),Tt(!1),It(Cm),_e(r.CULL_FACE),Et(Js);function _e(B){_[B]!==!0&&(r.enable(B),_[B]=!0)}function Ge(B){_[B]!==!1&&(r.disable(B),_[B]=!1)}function Ce(B,fe){return B===r.FRAMEBUFFER?x[r.DRAW_FRAMEBUFFER]===fe&&x[r.READ_FRAMEBUFFER]===fe?!1:(r.bindFramebuffer(r.FRAMEBUFFER,fe),x[r.DRAW_FRAMEBUFFER]=fe,x[r.READ_FRAMEBUFFER]=fe,!0):x[B]===fe?!1:(r.bindFramebuffer(B,fe),x[B]=fe,!0)}function we(B){return B===r.FRAMEBUFFER&&(B=r.DRAW_FRAMEBUFFER),x[B]||null}function tt(B,fe){let Se=M,Re=!1;if(B){Se=E.get(fe),Se===void 0&&(Se=[],E.set(fe,Se));const Oe=B.textures;if(Se.length!==Oe.length||Se[0]!==r.COLOR_ATTACHMENT0){for(let ke=0,st=Oe.length;ke<st;ke++)Se[ke]=r.COLOR_ATTACHMENT0+ke;Se.length=Oe.length,Re=!0}}else Se[0]!==r.BACK&&(Se[0]=r.BACK,Re=!0);Re&&r.drawBuffers(Se)}function pt(B){return w!==B?(r.useProgram(B),w=B,!0):!1}const Xe={[Ys]:r.FUNC_ADD,[ax]:r.FUNC_SUBTRACT,[ox]:r.FUNC_REVERSE_SUBTRACT};Xe[lx]=r.MIN,Xe[cx]=r.MAX;const ct={[ux]:r.ZERO,[dx]:r.ONE,[fx]:r.SRC_COLOR,[tg]:r.SRC_ALPHA,[vx]:r.SRC_ALPHA_SATURATE,[gx]:r.DST_COLOR,[px]:r.DST_ALPHA,[hx]:r.ONE_MINUS_SRC_COLOR,[ng]:r.ONE_MINUS_SRC_ALPHA,[_x]:r.ONE_MINUS_DST_COLOR,[mx]:r.ONE_MINUS_DST_ALPHA,[xx]:r.CONSTANT_COLOR,[Sx]:r.ONE_MINUS_CONSTANT_COLOR,[yx]:r.CONSTANT_ALPHA,[Mx]:r.ONE_MINUS_CONSTANT_ALPHA};function Et(B,fe,Se,Re,Oe,ke,st,ve,ht,$e){if(B===Js){g===!0&&(Ge(r.BLEND),g=!1);return}if(g===!1&&(_e(r.BLEND),g=!0),B!==sx){if(B!==S||$e!==I){if((P!==Ys||k!==Ys)&&(r.blendEquation(r.FUNC_ADD),P=Ys,k=Ys),$e)switch(B){case oo:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case lo:r.blendFunc(r.ONE,r.ONE);break;case Pm:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Nm:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Dt("WebGLState: Invalid blending: ",B);break}else switch(B){case oo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case lo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Pm:Dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nm:Dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Dt("WebGLState: Invalid blending: ",B);break}O=null,D=null,N=null,v=null,C.set(0,0,0),z=0,S=B,I=$e}return}Oe=Oe||fe,ke=ke||Se,st=st||Re,(fe!==P||Oe!==k)&&(r.blendEquationSeparate(Xe[fe],Xe[Oe]),P=fe,k=Oe),(Se!==O||Re!==D||ke!==N||st!==v)&&(r.blendFuncSeparate(ct[Se],ct[Re],ct[ke],ct[st]),O=Se,D=Re,N=ke,v=st),(ve.equals(C)===!1||ht!==z)&&(r.blendColor(ve.r,ve.g,ve.b,ht),C.copy(ve),z=ht),S=B,I=!1}function Vt(B,fe){B.side===tr?Ge(r.CULL_FACE):_e(r.CULL_FACE);let Se=B.side===Vn;fe&&(Se=!Se),Tt(Se),B.blending===oo&&B.transparent===!1?Et(Js):Et(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),u.setFunc(B.depthFunc),u.setTest(B.depthTest),u.setMask(B.depthWrite),l.setMask(B.colorWrite);const Re=B.stencilWrite;f.setTest(Re),Re&&(f.setMask(B.stencilWriteMask),f.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),f.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),zt(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?_e(r.SAMPLE_ALPHA_TO_COVERAGE):Ge(r.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(B){j!==B&&(B?r.frontFace(r.CW):r.frontFace(r.CCW),j=B)}function It(B){B!==nx?(_e(r.CULL_FACE),B!==te&&(B===Cm?r.cullFace(r.BACK):B===ix?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Ge(r.CULL_FACE),te=B}function Nt(B){B!==V&&($&&r.lineWidth(B),V=B)}function zt(B,fe,Se){B?(_e(r.POLYGON_OFFSET_FILL),(se!==fe||ee!==Se)&&(se=fe,ee=Se,u.getReversed()&&(fe=-fe,Se=-Se),r.polygonOffset(fe,Se))):Ge(r.POLYGON_OFFSET_FILL)}function an(B){B?_e(r.SCISSOR_TEST):Ge(r.SCISSOR_TEST)}function xn(B){B===void 0&&(B=r.TEXTURE0+ue-1),J!==B&&(r.activeTexture(B),J=B)}function q(B,fe,Se){Se===void 0&&(J===null?Se=r.TEXTURE0+ue-1:Se=J);let Re=U[Se];Re===void 0&&(Re={type:void 0,texture:void 0},U[Se]=Re),(Re.type!==B||Re.texture!==fe)&&(J!==Se&&(r.activeTexture(Se),J=Se),r.bindTexture(B,fe||Ae[B]),Re.type=B,Re.texture=fe)}function Sn(){const B=U[J];B!==void 0&&B.type!==void 0&&(r.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Bt(){try{r.compressedTexImage2D(...arguments)}catch(B){Dt("WebGLState:",B)}}function Ot(){try{r.compressedTexImage3D(...arguments)}catch(B){Dt("WebGLState:",B)}}function Le(){try{r.texSubImage2D(...arguments)}catch(B){Dt("WebGLState:",B)}}function Jt(){try{r.texSubImage3D(...arguments)}catch(B){Dt("WebGLState:",B)}}function it(){try{r.compressedTexSubImage2D(...arguments)}catch(B){Dt("WebGLState:",B)}}function lt(){try{r.compressedTexSubImage3D(...arguments)}catch(B){Dt("WebGLState:",B)}}function L(){try{r.texStorage2D(...arguments)}catch(B){Dt("WebGLState:",B)}}function R(){try{r.texStorage3D(...arguments)}catch(B){Dt("WebGLState:",B)}}function ne(){try{r.texImage2D(...arguments)}catch(B){Dt("WebGLState:",B)}}function ye(){try{r.texImage3D(...arguments)}catch(B){Dt("WebGLState:",B)}}function me(B){return y[B]!==void 0?y[B]:r.getParameter(B)}function Ne(B,fe){y[B]!==fe&&(r.pixelStorei(B,fe),y[B]=fe)}function De(B){H.equals(B)===!1&&(r.scissor(B.x,B.y,B.z,B.w),H.copy(B))}function he(B){de.equals(B)===!1&&(r.viewport(B.x,B.y,B.z,B.w),de.copy(B))}function pe(B,fe){let Se=p.get(fe);Se===void 0&&(Se=new WeakMap,p.set(fe,Se));let Re=Se.get(B);Re===void 0&&(Re=r.getUniformBlockIndex(fe,B.name),r.uniformBlockBinding(fe,Re,Re),Se.set(B,Re))}function be(B,fe,Se){const Oe=p.get(fe).get(B);h[Oe]!==Se&&(r.bindBufferBase(r.UNIFORM_BUFFER,Oe,Se),h[Oe]=Se)}function Ve(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),u.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),_={},y={},J=null,U={},x={},h={},E=new WeakMap,M=[],w=null,g=!1,S=null,P=null,O=null,D=null,k=null,N=null,v=null,C=new Ct(0,0,0),z=0,I=!1,j=null,te=null,V=null,se=null,ee=null,H.set(0,0,r.canvas.width,r.canvas.height),de.set(0,0,r.canvas.width,r.canvas.height),l.reset(),u.reset(),f.reset()}return{buffers:{color:l,depth:u,stencil:f},enable:_e,disable:Ge,bindFramebuffer:Ce,getBoundFramebuffer:we,drawBuffers:tt,useProgram:pt,setBlending:Et,setMaterial:Vt,setFlipSided:Tt,setCullFace:It,setLineWidth:Nt,setPolygonOffset:zt,setScissorTest:an,activeTexture:xn,bindTexture:q,unbindTexture:Sn,compressedTexImage2D:Bt,compressedTexImage3D:Ot,texImage2D:ne,texImage3D:ye,pixelStorei:Ne,getParameter:me,updateUBOMapping:pe,uniformBlockBinding:be,texStorage2D:L,texStorage3D:R,texSubImage2D:Le,texSubImage3D:Jt,compressedTexSubImage2D:it,compressedTexSubImage3D:lt,scissor:De,viewport:he,reset:Ve}}function d3(r,e,t,s,o,l,u){const f=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Pt,_=new WeakMap,y=new Set;let x;const E=new WeakMap,M=new Set,w=new FinalizationRegistry(L=>M.delete(L));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(L,R){return g?new OffscreenCanvas(L,R):_c("canvas")}function P(L,R,ne){let ye=1;const me=lt(L);if((me.width>ne||me.height>ne)&&(ye=ne/Math.max(me.width,me.height)),ye<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Ne=Math.floor(ye*me.width),De=Math.floor(ye*me.height);x===void 0&&(x=S(Ne,De));const he=R?S(Ne,De):x;return he.width=Ne,he.height=De,he.getContext("2d").drawImage(L,0,0,Ne,De),dt("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+Ne+"x"+De+")."),he}else return"data"in L&&dt("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),L;return L}function O(L){return L.type===vi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function D(L){r.generateMipmap(L)}function k(L){return L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?r.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function N(L,R,ne,ye,me,Ne=!1){if(L!==null){if(r[L]!==void 0)return r[L];dt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let De;ye&&(De=e.get("EXT_texture_norm16"),De||dt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=R;if(R===r.RED&&(ne===r.FLOAT&&(he=r.R32F),ne===r.HALF_FLOAT&&(he=r.R16F),ne===r.UNSIGNED_BYTE&&(he=r.R8),ne===r.UNSIGNED_SHORT&&De&&(he=De.R16_EXT),ne===r.SHORT&&De&&(he=De.R16_SNORM_EXT)),R===r.RED_INTEGER&&(ne===r.UNSIGNED_BYTE&&(he=r.R8UI),ne===r.UNSIGNED_SHORT&&(he=r.R16UI),ne===r.UNSIGNED_INT&&(he=r.R32UI),ne===r.BYTE&&(he=r.R8I),ne===r.SHORT&&(he=r.R16I),ne===r.INT&&(he=r.R32I)),R===r.RG&&(ne===r.FLOAT&&(he=r.RG32F),ne===r.HALF_FLOAT&&(he=r.RG16F),ne===r.UNSIGNED_BYTE&&(he=r.RG8),ne===r.UNSIGNED_SHORT&&De&&(he=De.RG16_EXT),ne===r.SHORT&&De&&(he=De.RG16_SNORM_EXT)),R===r.RG_INTEGER&&(ne===r.UNSIGNED_BYTE&&(he=r.RG8UI),ne===r.UNSIGNED_SHORT&&(he=r.RG16UI),ne===r.UNSIGNED_INT&&(he=r.RG32UI),ne===r.BYTE&&(he=r.RG8I),ne===r.SHORT&&(he=r.RG16I),ne===r.INT&&(he=r.RG32I)),R===r.RGB_INTEGER&&(ne===r.UNSIGNED_BYTE&&(he=r.RGB8UI),ne===r.UNSIGNED_SHORT&&(he=r.RGB16UI),ne===r.UNSIGNED_INT&&(he=r.RGB32UI),ne===r.BYTE&&(he=r.RGB8I),ne===r.SHORT&&(he=r.RGB16I),ne===r.INT&&(he=r.RGB32I)),R===r.RGBA_INTEGER&&(ne===r.UNSIGNED_BYTE&&(he=r.RGBA8UI),ne===r.UNSIGNED_SHORT&&(he=r.RGBA16UI),ne===r.UNSIGNED_INT&&(he=r.RGBA32UI),ne===r.BYTE&&(he=r.RGBA8I),ne===r.SHORT&&(he=r.RGBA16I),ne===r.INT&&(he=r.RGBA32I)),R===r.RGB&&(ne===r.UNSIGNED_SHORT&&De&&(he=De.RGB16_EXT),ne===r.SHORT&&De&&(he=De.RGB16_SNORM_EXT),ne===r.UNSIGNED_INT_5_9_9_9_REV&&(he=r.RGB9_E5),ne===r.UNSIGNED_INT_10F_11F_11F_REV&&(he=r.R11F_G11F_B10F)),R===r.RGBA){const pe=Ne?mc:wt.getTransfer(me);ne===r.FLOAT&&(he=r.RGBA32F),ne===r.HALF_FLOAT&&(he=r.RGBA16F),ne===r.UNSIGNED_BYTE&&(he=pe===Ft?r.SRGB8_ALPHA8:r.RGBA8),ne===r.UNSIGNED_SHORT&&De&&(he=De.RGBA16_EXT),ne===r.SHORT&&De&&(he=De.RGBA16_SNORM_EXT),ne===r.UNSIGNED_SHORT_4_4_4_4&&(he=r.RGBA4),ne===r.UNSIGNED_SHORT_5_5_5_1&&(he=r.RGB5_A1)}return(he===r.R16F||he===r.R32F||he===r.RG16F||he===r.RG32F||he===r.RGBA16F||he===r.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function v(L,R){let ne;return L?R===null||R===Bi||R===ia?ne=r.DEPTH24_STENCIL8:R===vi?ne=r.DEPTH32F_STENCIL8:R===uo&&(ne=r.DEPTH24_STENCIL8,dt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Bi||R===ia?ne=r.DEPTH_COMPONENT24:R===vi?ne=r.DEPTH_COMPONENT32F:R===uo&&(ne=r.DEPTH_COMPONENT16),ne}function C(L,R){return O(L)===!0||L.isFramebufferTexture&&L.minFilter!==nn&&L.minFilter!==Gn?Math.log2(Math.max(R.width,R.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?R.mipmaps.length:1}function z(L){const R=new WeakRef(L);s.get(L).__ref=R,M.add(R),w.register(L,R,R)}function I(L){const R=s.get(L).__ref;R!==void 0&&(M.delete(R),w.unregister(R))}function j(L){V(L.target)}function te(L){se(L.target)}function V(L){L.removeEventListener("dispose",j),I(L),ue(L),L.isVideoTexture&&_.delete(L),L.isHTMLTexture&&y.delete(L)}function se(L){L.removeEventListener("dispose",te),I(L),Y(L)}function ee(){for(const L of M){const R=L.deref();R!==void 0&&(R.isRenderTarget===!0?se(R):V(R))}M.clear(),y.clear()}function ue(L){const R=s.get(L);if(R.__webglInit===void 0)return;const ne=L.source,ye=E.get(ne);if(ye){const me=ye[R.__cacheKey];me.usedTimes--,me.usedTimes===0&&$(L),Object.keys(ye).length===0&&E.delete(ne)}s.remove(L)}function $(L){const R=s.get(L);r.deleteTexture(R.__webglTexture);const ne=L.source,ye=E.get(ne);delete ye[R.__cacheKey],u.memory.textures--}function Y(L){const R=s.get(L);R.__depthDisposeCallback&&R.__depthDisposeCallback();const ne=L.depthTexture;if(ne&&ne.renderTarget===L&&V(ne),L.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(R.__webglFramebuffer[me]))for(let Ne=0;Ne<R.__webglFramebuffer[me].length;Ne++)r.deleteFramebuffer(R.__webglFramebuffer[me][Ne]);else r.deleteFramebuffer(R.__webglFramebuffer[me]);R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer[me])}else{if(Array.isArray(R.__webglFramebuffer))for(let me=0;me<R.__webglFramebuffer.length;me++)r.deleteFramebuffer(R.__webglFramebuffer[me]);else r.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&r.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&r.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let me=0;me<R.__webglColorRenderbuffer.length;me++)R.__webglColorRenderbuffer[me]&&r.deleteRenderbuffer(R.__webglColorRenderbuffer[me]);R.__webglDepthRenderbuffer&&r.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const ye=L.textures;for(let me=0,Ne=ye.length;me<Ne;me++){const De=s.get(ye[me]);De.__webglTexture&&(r.deleteTexture(De.__webglTexture),u.memory.textures--),s.remove(ye[me])}s.remove(L)}let K=0;function J(){K=0}function U(){return K}function G(L){K=L}function Ie(){const L=K;return L>=o.maxTextures&&dt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+o.maxTextures),K+=1,L}function H(L){const R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.mipmapsAutoUpdate),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()}function de(L,R){const ne=s.get(L);if(L.isVideoTexture&&Jt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&ne.__version!==L.version){const ye=L.image;if(ye===null)dt("WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)dt("WebGLRenderer: Texture marked for update but image is incomplete");else{Et(ne,L,R);return}}else L.isExternalTexture&&(ne.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,ne.__webglTexture,r.TEXTURE0+R)}function ge(L,R){const ne=s.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&ne.__version!==L.version){Et(ne,L,R);return}else L.isExternalTexture&&(ne.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,ne.__webglTexture,r.TEXTURE0+R)}function Ae(L,R){const ne=s.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&ne.__version!==L.version){Et(ne,L,R);return}t.bindTexture(r.TEXTURE_3D,ne.__webglTexture,r.TEXTURE0+R)}function _e(L,R){const ne=s.get(L);if(L.version>0&&ne.__version!==L.version){Vt(ne,L,R);return}t.bindTexture(r.TEXTURE_CUBE_MAP,ne.__webglTexture,r.TEXTURE0+R)}const Ge={[Jd]:r.REPEAT,[ir]:r.CLAMP_TO_EDGE,[Qd]:r.MIRRORED_REPEAT},Ce={[nn]:r.NEAREST,[dd]:r.NEAREST_MIPMAP_NEAREST,[Lm]:r.NEAREST_MIPMAP_LINEAR,[Gn]:r.LINEAR,[Tx]:r.LINEAR_MIPMAP_NEAREST,[na]:r.LINEAR_MIPMAP_LINEAR},we={[Cx]:r.NEVER,[yg]:r.ALWAYS,[Px]:r.LESS,[xg]:r.LEQUAL,[Nx]:r.EQUAL,[Sg]:r.GEQUAL,[Lx]:r.GREATER,[Dx]:r.NOTEQUAL};function tt(L,R){let ne=R.magFilter,ye=R.minFilter;if(R.type===vi&&R.format!==or&&R.format!==nr&&e.has("OES_texture_float_linear")===!1&&((ne!==nn||ye!==nn&&ye!==dd)&&rr("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ne=nn,ye=ye!==nn&&ye!==Gn&&R.mipmaps.length>0?dd:nn),r.texParameteri(L,r.TEXTURE_WRAP_S,Ge[R.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,Ge[R.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,Ge[R.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,Ce[ne]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,Ce[ye]),R.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,we[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===nn||R.minFilter!==Lm&&R.minFilter!==na||R.type===vi&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||s.get(R).__currentAnisotropy){const me=e.get("EXT_texture_filter_anisotropic");r.texParameterf(L,me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,o.getMaxAnisotropy())),s.get(R).__currentAnisotropy=R.anisotropy}}}function pt(L,R){let ne=!1;L.__webglInit===void 0&&(L.__webglInit=!0,R.addEventListener("dispose",j),z(R));const ye=R.source;let me=E.get(ye);me===void 0&&(me={},E.set(ye,me));const Ne=H(R);if(Ne!==L.__cacheKey){me[Ne]===void 0&&(me[Ne]={texture:r.createTexture(),usedTimes:0},u.memory.textures++,ne=!0),me[Ne].usedTimes++;const De=me[L.__cacheKey];De!==void 0&&(me[L.__cacheKey].usedTimes--,De.usedTimes===0&&$(R)),L.__cacheKey=Ne,L.__webglTexture=me[Ne].texture}return ne}function Xe(L,R,ne){return Math.floor(Math.floor(L/ne)/R)}function ct(L,R,ne,ye){const Ne=L.updateRanges;if(Ne.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,R.width,R.height,ne,ye,R.data);else{Ne.sort((Ve,B)=>Ve.start-B.start);let De=0;for(let Ve=1;Ve<Ne.length;Ve++){const B=Ne[De],fe=Ne[Ve],Se=B.start+B.count,Re=Xe(fe.start,R.width,4),Oe=Xe(B.start,R.width,4);fe.start<=Se+1&&Re===Oe&&Xe(fe.start+fe.count-1,R.width,4)===Re?B.count=Math.max(B.count,fe.start+fe.count-B.start):(++De,Ne[De]=fe)}Ne.length=De+1;const he=t.getParameter(r.UNPACK_ROW_LENGTH),pe=t.getParameter(r.UNPACK_SKIP_PIXELS),be=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,R.width);for(let Ve=0,B=Ne.length;Ve<B;Ve++){const fe=Ne[Ve],Se=Math.floor(fe.start/4),Re=Math.ceil(fe.count/4),Oe=Se%R.width,ke=Math.floor(Se/R.width),st=Re,ve=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,Oe),t.pixelStorei(r.UNPACK_SKIP_ROWS,ke),t.texSubImage2D(r.TEXTURE_2D,0,Oe,ke,st,ve,ne,ye,R.data)}L.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,he),t.pixelStorei(r.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(r.UNPACK_SKIP_ROWS,be)}}function Et(L,R,ne){let ye=r.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ye=r.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ye=r.TEXTURE_3D);const me=pt(L,R),Ne=R.source;t.bindTexture(ye,L.__webglTexture,r.TEXTURE0+ne);const De=s.get(Ne);if(Ne.version!==De.__version||me===!0){if(t.activeTexture(r.TEXTURE0+ne),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){const ve=wt.getPrimaries(wt.workingColorSpace),ht=R.colorSpace===Lr?null:wt.getPrimaries(R.colorSpace),$e=R.colorSpace===Lr||ve===ht?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment);let pe=P(R.image,!1,o.maxTextureSize);pe=it(R,pe);const be=l.convert(R.format,R.colorSpace),Ve=l.convert(R.type);let B=N(R.internalFormat,be,Ve,R.normalized,R.colorSpace,R.isVideoTexture);tt(ye,R);let fe;const Se=R.mipmaps,Re=R.isVideoTexture!==!0,Oe=De.__version===void 0||me===!0,ke=Ne.dataReady,st=C(R,pe);if(R.isDepthTexture)B=v(R.format===nr,R.type),Oe&&(Re?t.texStorage2D(r.TEXTURE_2D,1,B,pe.width,pe.height):t.texImage2D(r.TEXTURE_2D,0,B,pe.width,pe.height,0,be,Ve,null));else if(R.isDataTexture)if(Se.length>0){Re&&Oe&&t.texStorage2D(r.TEXTURE_2D,st,B,Se[0].width,Se[0].height);for(let ve=0,ht=Se.length;ve<ht;ve++)fe=Se[ve],Re?ke&&t.texSubImage2D(r.TEXTURE_2D,ve,0,0,fe.width,fe.height,be,Ve,fe.data):t.texImage2D(r.TEXTURE_2D,ve,B,fe.width,fe.height,0,be,Ve,fe.data);R.generateMipmaps=!1}else Re?(Oe&&t.texStorage2D(r.TEXTURE_2D,st,B,pe.width,pe.height),ke&&ct(R,pe,be,Ve)):t.texImage2D(r.TEXTURE_2D,0,B,pe.width,pe.height,0,be,Ve,pe.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Re&&Oe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,st,B,Se[0].width,Se[0].height,pe.depth);for(let ve=0,ht=Se.length;ve<ht;ve++)if(fe=Se[ve],R.format!==Oi)if(be!==null)if(Re){if(ke)if(R.layerUpdates.size>0){const $e=f0(fe.width,fe.height,R.format,R.type);for(const Be of R.layerUpdates){const ft=fe.data.subarray(Be*$e/fe.data.BYTES_PER_ELEMENT,(Be+1)*$e/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ve,0,0,Be,fe.width,fe.height,1,be,ft)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ve,0,0,0,fe.width,fe.height,pe.depth,be,fe.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ve,B,fe.width,fe.height,pe.depth,0,fe.data,0,0);else dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?ke&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ve,0,0,0,fe.width,fe.height,pe.depth,be,Ve,fe.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ve,B,fe.width,fe.height,pe.depth,0,be,Ve,fe.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Re&&Oe&&t.texStorage2D(r.TEXTURE_2D,st,B,Se[0].width,Se[0].height);for(let ve=0,ht=Se.length;ve<ht;ve++)fe=Se[ve],R.format!==Oi?be!==null?Re?ke&&t.compressedTexSubImage2D(r.TEXTURE_2D,ve,0,0,fe.width,fe.height,be,fe.data):t.compressedTexImage2D(r.TEXTURE_2D,ve,B,fe.width,fe.height,0,fe.data):dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?ke&&t.texSubImage2D(r.TEXTURE_2D,ve,0,0,fe.width,fe.height,be,Ve,fe.data):t.texImage2D(r.TEXTURE_2D,ve,B,fe.width,fe.height,0,be,Ve,fe.data)}else if(R.isDataArrayTexture)if(Re){if(Oe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,st,B,pe.width,pe.height,pe.depth),ke)if(R.layerUpdates.size>0){const ve=f0(pe.width,pe.height,R.format,R.type);for(const ht of R.layerUpdates){const $e=pe.data.subarray(ht*ve/pe.data.BYTES_PER_ELEMENT,(ht+1)*ve/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ht,pe.width,pe.height,1,be,Ve,$e)}R.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,be,Ve,pe.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,B,pe.width,pe.height,pe.depth,0,be,Ve,pe.data);else if(R.isData3DTexture)Re?(Oe&&t.texStorage3D(r.TEXTURE_3D,st,B,pe.width,pe.height,pe.depth),ke&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,be,Ve,pe.data)):t.texImage3D(r.TEXTURE_3D,0,B,pe.width,pe.height,pe.depth,0,be,Ve,pe.data);else if(R.isFramebufferTexture){if(Oe)if(Re)t.texStorage2D(r.TEXTURE_2D,st,B,pe.width,pe.height);else{let ve=pe.width,ht=pe.height;for(let $e=0;$e<st;$e++)t.texImage2D(r.TEXTURE_2D,$e,B,ve,ht,0,be,Ve,null),ve>>=1,ht>>=1}}else if(R.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){const ve=r.canvas;if(ve.getAttribute("content")!=="drawable"&&ve.setAttribute("content","drawable"),pe.hasAttribute("drawable")||pe.setAttribute("drawable",""),pe.parentNode!==ve){ve.appendChild(pe),y.add(R),ve.onpaint=ft=>{const Wt=ft.changedElements;for(const En of y)Wt.includes(En.image)&&(En.needsUpdate=!0)},ve.requestPaint();return}let ht;try{ht=ve.getElementImageDefaultSize(pe)}catch(ft){if(ft.name!=="InvalidStateError")throw ft;ve.requestPaint();return}const $e=Math.ceil(ht.width),Be=Math.ceil(ht.height);if($e===0||Be===0)return;(Oe||L.__width!==$e||L.__height!==Be)&&(t.texImage2D(r.TEXTURE_2D,0,r.RGBA8,$e,Be,0,r.RGBA,r.UNSIGNED_BYTE,null),L.__width=$e,L.__height=Be),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,pe,{width:$e,height:Be}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(Se.length>0){if(Re&&Oe){const ve=lt(Se[0]);t.texStorage2D(r.TEXTURE_2D,st,B,ve.width,ve.height)}for(let ve=0,ht=Se.length;ve<ht;ve++)fe=Se[ve],Re?ke&&t.texSubImage2D(r.TEXTURE_2D,ve,0,0,be,Ve,fe):t.texImage2D(r.TEXTURE_2D,ve,B,be,Ve,fe);R.generateMipmaps=!1}else if(Re){if(Oe){const ve=lt(pe);t.texStorage2D(r.TEXTURE_2D,st,B,ve.width,ve.height)}ke&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,be,Ve,pe)}else t.texImage2D(r.TEXTURE_2D,0,B,be,Ve,pe);O(R)&&R.mipmapsAutoUpdate===!0&&D(ye),De.__version=Ne.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function Vt(L,R,ne){if(R.image.length!==6)return;const ye=pt(L,R),me=R.source;t.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+ne);const Ne=s.get(me);if(me.version!==Ne.__version||ye===!0){t.activeTexture(r.TEXTURE0+ne);const De=wt.getPrimaries(wt.workingColorSpace),he=R.colorSpace===Lr?null:wt.getPrimaries(R.colorSpace),pe=R.colorSpace===Lr||De===he?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);const be=R.isCompressedTexture||R.image[0].isCompressedTexture,Ve=R.image[0]&&R.image[0].isDataTexture,B=[];for(let Be=0;Be<6;Be++)!be&&!Ve?B[Be]=P(R.image[Be],!0,o.maxCubemapSize):B[Be]=Ve?R.image[Be].image:R.image[Be],B[Be]=it(R,B[Be]);const fe=B[0],Se=l.convert(R.format,R.colorSpace),Re=l.convert(R.type);let Oe=N(R.internalFormat,Se,Re,R.normalized,R.colorSpace);const ke=R.isVideoTexture!==!0,st=Ne.__version===void 0||ye===!0,ve=me.dataReady;let ht=C(R,fe);tt(r.TEXTURE_CUBE_MAP,R);let $e;if(R.isDepthTexture){if(Oe=v(R.format===nr,R.type),st)if(ke)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,Oe,fe.width,fe.height);else for(let Be=0;Be<6;Be++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Oe,fe.width,fe.height,0,Se,Re,null)}else if(be){ke&&st&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ht,Oe,fe.width,fe.height);for(let Be=0;Be<6;Be++){$e=B[Be].mipmaps;for(let ft=0;ft<$e.length;ft++){const Wt=$e[ft];R.format!==Oi?Se!==null?ke?ve&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,ft,0,0,Wt.width,Wt.height,Se,Wt.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,ft,Oe,Wt.width,Wt.height,0,Wt.data):dt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?ve&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,ft,0,0,Wt.width,Wt.height,Se,Re,Wt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,ft,Oe,Wt.width,Wt.height,0,Se,Re,Wt.data)}}}else{if($e=R.mipmaps,ke&&st){$e.length>0&&ht++;const Be=lt(B[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ht,Oe,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(Ve){ke?ve&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,B[Be].width,B[Be].height,Se,Re,B[Be].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Oe,B[Be].width,B[Be].height,0,Se,Re,B[Be].data);for(let ft=0;ft<$e.length;ft++){const En=$e[ft].image[Be].image;ke?ve&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,ft+1,0,0,En.width,En.height,Se,Re,En.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,ft+1,Oe,En.width,En.height,0,Se,Re,En.data)}}else{ke?ve&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,Se,Re,B[Be]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Oe,Se,Re,B[Be]);for(let ft=0;ft<$e.length;ft++){const Wt=$e[ft];ke?ve&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,ft+1,0,0,Se,Re,Wt.image[Be]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Be,ft+1,Oe,Se,Re,Wt.image[Be])}}}O(R)&&R.mipmapsAutoUpdate===!0&&D(r.TEXTURE_CUBE_MAP),Ne.__version=me.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function Tt(L,R,ne,ye,me,Ne){const De=l.convert(ne.format,ne.colorSpace),he=l.convert(ne.type),pe=N(ne.internalFormat,De,he,ne.normalized,ne.colorSpace),be=s.get(R),Ve=s.get(ne);if(Ve.__renderTarget=R,!be.__hasExternalTextures){const B=Math.max(1,R.width>>Ne),fe=Math.max(1,R.height>>Ne);me===r.TEXTURE_3D||me===r.TEXTURE_2D_ARRAY?t.texImage3D(me,Ne,pe,B,fe,R.depth,0,De,he,null):t.texImage2D(me,Ne,pe,B,fe,0,De,he,null)}t.bindFramebuffer(r.FRAMEBUFFER,L),Le(R)?f.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ye,me,Ve.__webglTexture,0,Ot(R)):(me===r.TEXTURE_2D||me>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ye,me,Ve.__webglTexture,Ne),t.bindFramebuffer(r.FRAMEBUFFER,null)}function It(L,R,ne){if(r.bindRenderbuffer(r.RENDERBUFFER,L),R.depthBuffer){const ye=R.depthTexture,me=ye&&ye.isDepthTexture?ye.type:null,Ne=v(R.stencilBuffer,me),De=R.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;Le(R)?f.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ot(R),Ne,R.width,R.height):ne?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ot(R),Ne,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,Ne,R.width,R.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,De,r.RENDERBUFFER,L)}else{const ye=R.textures;for(let me=0;me<ye.length;me++){const Ne=ye[me],De=l.convert(Ne.format,Ne.colorSpace),he=l.convert(Ne.type),pe=N(Ne.internalFormat,De,he,Ne.normalized,Ne.colorSpace);Le(R)?f.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ot(R),pe,R.width,R.height):ne?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ot(R),pe,R.width,R.height):r.renderbufferStorage(r.RENDERBUFFER,pe,R.width,R.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Nt(L,R,ne){const ye=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,L),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const me=s.get(R.depthTexture);me.__renderTarget=R;const Ne=ye?R.depthTexture.image[0]:R.depthTexture.image;(!me.__webglTexture||Ne.width!==R.width||Ne.height!==R.height)&&(Ne.width=R.width,Ne.height=R.height,R.depthTexture.needsUpdate=!0),ye?_e(R.depthTexture,0):de(R.depthTexture,0);const De=me.__webglTexture,he=Ot(R),pe=ye?r.TEXTURE_CUBE_MAP_POSITIVE_X+ne:r.TEXTURE_2D,be=R.depthTexture.format===nr?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(R.depthTexture.format===or)Le(R)?f.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,be,pe,De,0,he):r.framebufferTexture2D(r.FRAMEBUFFER,be,pe,De,0);else if(R.depthTexture.format===nr)Le(R)?f.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,be,pe,De,0,he):r.framebufferTexture2D(r.FRAMEBUFFER,be,pe,De,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function zt(L){const R=s.get(L),ne=L.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==L.depthTexture){const ye=L.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ye){const me=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ye.removeEventListener("dispose",me)};ye.addEventListener("dispose",me),R.__depthDisposeCallback=me}R.__boundDepthTexture=ye}if(L.depthTexture&&!R.__autoAllocateDepthBuffer)if(ne)for(let ye=0;ye<6;ye++)Nt(R.__webglFramebuffer[ye],L,ye);else L.texture.mipmaps.length>0?Nt(R.__webglFramebuffer[0],L,0):Nt(R.__webglFramebuffer,L,0);else if(ne){R.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer[ye]),R.__webglDepthbuffer[ye]===void 0)R.__webglDepthbuffer[ye]=r.createRenderbuffer(),It(R.__webglDepthbuffer[ye],L,!1);else{const me=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ne=R.__webglDepthbuffer[ye];r.bindRenderbuffer(r.RENDERBUFFER,Ne),r.framebufferRenderbuffer(r.FRAMEBUFFER,me,r.RENDERBUFFER,Ne)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=r.createRenderbuffer(),It(R.__webglDepthbuffer,L,!1);else{const me=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ne=R.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Ne),r.framebufferRenderbuffer(r.FRAMEBUFFER,me,r.RENDERBUFFER,Ne)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function an(L,R,ne){const ye=s.get(L);R!==void 0&&Tt(ye.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),ne!==void 0&&zt(L)}function xn(L){const R=L.texture,ne=s.get(L),ye=s.get(R);L.addEventListener("dispose",te),z(L);const me=L.textures,Ne=L.isWebGLCubeRenderTarget===!0,De=me.length>1;if(De||(ye.__webglTexture===void 0&&(ye.__webglTexture=r.createTexture()),ye.__version=R.version,u.memory.textures++),Ne){ne.__webglFramebuffer=[];for(let he=0;he<6;he++)if(R.mipmaps.length>0){ne.__webglFramebuffer[he]=[];for(let pe=0;pe<R.mipmaps.length;pe++)ne.__webglFramebuffer[he][pe]=r.createFramebuffer()}else ne.__webglFramebuffer[he]=r.createFramebuffer()}else{if(R.mipmaps.length>0){ne.__webglFramebuffer=[];for(let he=0;he<R.mipmaps.length;he++)ne.__webglFramebuffer[he]=r.createFramebuffer()}else ne.__webglFramebuffer=r.createFramebuffer();if(De)for(let he=0,pe=me.length;he<pe;he++){const be=s.get(me[he]);be.__webglTexture===void 0&&(be.__webglTexture=r.createTexture(),u.memory.textures++)}if(L.samples>0&&Le(L)===!1){ne.__webglMultisampledFramebuffer=r.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let he=0;he<me.length;he++){const pe=me[he];ne.__webglColorRenderbuffer[he]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,ne.__webglColorRenderbuffer[he]);const be=l.convert(pe.format,pe.colorSpace),Ve=l.convert(pe.type),B=N(pe.internalFormat,be,Ve,pe.normalized,pe.colorSpace,L.isXRRenderTarget===!0),fe=Ot(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,fe,B,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+he,r.RENDERBUFFER,ne.__webglColorRenderbuffer[he])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(ne.__webglDepthRenderbuffer=r.createRenderbuffer(),It(ne.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Ne){t.bindTexture(r.TEXTURE_CUBE_MAP,ye.__webglTexture),tt(r.TEXTURE_CUBE_MAP,R);for(let he=0;he<6;he++)if(R.mipmaps.length>0)for(let pe=0;pe<R.mipmaps.length;pe++)Tt(ne.__webglFramebuffer[he][pe],L,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+he,pe);else Tt(ne.__webglFramebuffer[he],L,R,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);O(R)?D(r.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(De){for(let he=0,pe=me.length;he<pe;he++){const be=me[he],Ve=s.get(be);let B=r.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(B=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(B,Ve.__webglTexture),tt(B,be),Tt(ne.__webglFramebuffer,L,be,r.COLOR_ATTACHMENT0+he,B,0),O(be)&&D(B)}t.unbindTexture()}else{let he=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(he=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(he,ye.__webglTexture),tt(he,R),R.mipmaps.length>0)for(let pe=0;pe<R.mipmaps.length;pe++)Tt(ne.__webglFramebuffer[pe],L,R,r.COLOR_ATTACHMENT0,he,pe);else Tt(ne.__webglFramebuffer,L,R,r.COLOR_ATTACHMENT0,he,0);O(R)?D(he):R.mipmaps.length>0&&r.texParameteri(he,r.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&zt(L)}function q(L){const R=L.textures;for(let ne=0,ye=R.length;ne<ye;ne++){const me=R[ne];if(O(me)&&me.mipmapsAutoUpdate===!0){const Ne=k(L),De=s.get(me).__webglTexture;t.bindTexture(Ne,De),D(Ne),t.unbindTexture()}}}const Sn=[];function Bt(L){if(L.samples>0){if(Le(L)===!1){const R=L.textures,ne=L.width,ye=L.height;let me=r.COLOR_BUFFER_BIT;const Ne=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,De=s.get(L),he=R.length>1;if(he)for(let be=0;be<R.length;be++)t.bindFramebuffer(r.FRAMEBUFFER,De.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+be,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,De.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+be,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,De.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,De.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let be=0;be<R.length;be++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(me|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(me|=r.STENCIL_BUFFER_BIT)),he){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,De.__webglColorRenderbuffer[be]);const Ve=s.get(R[be]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Ve,0)}r.blitFramebuffer(0,0,ne,ye,0,0,ne,ye,me,r.NEAREST),h===!0&&(Sn.length=0,Sn.push(r.COLOR_ATTACHMENT0+be),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Sn.push(Ne),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Sn))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),he)for(let be=0;be<R.length;be++){t.bindFramebuffer(r.FRAMEBUFFER,De.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+be,r.RENDERBUFFER,De.__webglColorRenderbuffer[be]);const Ve=s.get(R[be]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,De.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+be,r.TEXTURE_2D,Ve,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,De.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&h){const R=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[R])}}}function Ot(L){return Math.min(o.maxSamples,L.samples)}function Le(L){const R=s.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Jt(L){const R=u.render.frame;_.get(L)!==R&&(_.set(L,R),L.update())}function it(L,R){const ne=L.colorSpace,ye=L.format,me=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||ne!==pc&&ne!==Lr&&(wt.getTransfer(ne)===Ft?(ye!==Oi||me!==ri)&&dt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Dt("WebGLTextures: Unsupported texture color space:",ne)),R}function lt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(p.width=L.naturalWidth||L.width,p.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(p.width=L.displayWidth,p.height=L.displayHeight):(p.width=L.width,p.height=L.height),p}this.allocateTextureUnit=Ie,this.resetTextureUnits=J,this.getTextureUnits=U,this.setTextureUnits=G,this.setTexture2D=de,this.setTexture2DArray=ge,this.setTexture3D=Ae,this.setTextureCube=_e,this.rebindTextures=an,this.setupRenderTarget=xn,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=Le,this.dispose=ee}function f3(r,e){function t(s,o=Lr){let l;const u=wt.getTransfer(o);if(s===ri)return r.UNSIGNED_BYTE;if(s===Hf)return r.UNSIGNED_SHORT_4_4_4_4;if(s===Gf)return r.UNSIGNED_SHORT_5_5_5_1;if(s===pg)return r.UNSIGNED_INT_5_9_9_9_REV;if(s===mg)return r.UNSIGNED_INT_10F_11F_11F_REV;if(s===fg)return r.BYTE;if(s===hg)return r.SHORT;if(s===uo)return r.UNSIGNED_SHORT;if(s===zf)return r.INT;if(s===Bi)return r.UNSIGNED_INT;if(s===vi)return r.FLOAT;if(s===zi)return r.HALF_FLOAT;if(s===gg)return r.ALPHA;if(s===_g)return r.RGB;if(s===Oi)return r.RGBA;if(s===or)return r.DEPTH_COMPONENT;if(s===nr)return r.DEPTH_STENCIL;if(s===vg)return r.RED;if(s===Vf)return r.RED_INTEGER;if(s===is)return r.RG;if(s===Wf)return r.RG_INTEGER;if(s===Xf)return r.RGBA_INTEGER;if(s===ic||s===rc||s===sc||s===ac)if(u===Ft)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(s===ic)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===rc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===sc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===ac)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(s===ic)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===rc)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===sc)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===ac)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===ef||s===tf||s===nf||s===rf)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(s===ef)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===tf)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===nf)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===rf)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===sf||s===af||s===of||s===lf||s===cf||s===fc||s===uf)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(s===sf||s===af)return u===Ft?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(s===of)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC;if(s===lf)return l.COMPRESSED_R11_EAC;if(s===cf)return l.COMPRESSED_SIGNED_R11_EAC;if(s===fc)return l.COMPRESSED_RG11_EAC;if(s===uf)return l.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===df||s===ff||s===hf||s===pf||s===mf||s===gf||s===_f||s===vf||s===xf||s===Sf||s===yf||s===Mf||s===Ef||s===wf)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(s===df)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===ff)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===hf)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===pf)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===mf)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===gf)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===_f)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===vf)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===xf)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Sf)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===yf)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Mf)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Ef)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===wf)return u===Ft?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Tf||s===Af||s===Rf)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(s===Tf)return u===Ft?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Af)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Rf)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===bf||s===Cf||s===hc||s===Pf)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(s===bf)return l.COMPRESSED_RED_RGTC1_EXT;if(s===Cf)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===hc)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Pf)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===ia?r.UNSIGNED_INT_24_8:r[s]!==void 0?r[s]:null}return{convert:t}}const h3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p3=`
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

}`;class m3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const s=new Ng(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,s=new as({vertexShader:h3,fragmentShader:p3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ss(new wc(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class g3 extends os{constructor(e,t){super();const s=this;let o=null,l=1,u=null,f="local-floor",h=1,p=null,_=null,y=null,x=null,E=null,M=null;const w=typeof XRWebGLBinding<"u",g=new m3,S={},P=t.getContextAttributes();let O=null,D=null;const k=[],N=[],v=new Pt;let C=null,z=null;const I=new _i;I.viewport=new rn;const j=new _i;j.viewport=new rn;const te=[I,j],V=new w1;let se=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let de=k[H];return de===void 0&&(de=new Md,k[H]=de),de.getTargetRaySpace()},this.getControllerGrip=function(H){let de=k[H];return de===void 0&&(de=new Md,k[H]=de),de.getGripSpace()},this.getHand=function(H){let de=k[H];return de===void 0&&(de=new Md,k[H]=de),de.getHandSpace()};function ue(H){const de=N.indexOf(H.inputSource);if(de===-1)return;const ge=k[de];ge!==void 0&&(ge.update(H.inputSource,H.frame,p||u),ge.dispatchEvent({type:H.type,data:H.inputSource}))}function $(){o.removeEventListener("select",ue),o.removeEventListener("selectstart",ue),o.removeEventListener("selectend",ue),o.removeEventListener("squeeze",ue),o.removeEventListener("squeezestart",ue),o.removeEventListener("squeezeend",ue),o.removeEventListener("end",$),o.removeEventListener("inputsourceschange",Y);for(let H=0;H<k.length;H++){const de=N[H];de!==null&&(N[H]=null,k[H].disconnect(de))}se=null,ee=null,g.reset();for(const H in S)delete S[H];if(e.setRenderTarget(O),E=null,x=null,y=null,o=null,D=null,Ie.stop(),s.isPresenting=!1,e.setPixelRatio(C),e.setSize(v.width,v.height,!1),z!==null){const H=z.camera;H.fov=z.fov,H.zoom=z.zoom,H.updateProjectionMatrix(),z=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){l=H,s.isPresenting===!0&&dt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){f=H,s.isPresenting===!0&&dt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||u},this.setReferenceSpace=function(H){p=H},this.getBaseLayer=function(){return x!==null?x:E},this.getBinding=function(){return y===null&&w&&(y=new XRWebGLBinding(o,t)),y},this.getFrame=function(){return M},this.getSession=function(){return o},this.setSession=async function(H){if(o=H,o!==null){if(O=e.getRenderTarget(),o.addEventListener("select",ue),o.addEventListener("selectstart",ue),o.addEventListener("selectend",ue),o.addEventListener("squeeze",ue),o.addEventListener("squeezestart",ue),o.addEventListener("squeezeend",ue),o.addEventListener("end",$),o.addEventListener("inputsourceschange",Y),P.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(v),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Ae=null,_e=null;P.depth&&(_e=P.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=P.stencil?nr:or,Ae=P.stencil?ia:Bi);const Ge={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:l};y=this.getBinding(),x=y.createProjectionLayer(Ge),o.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),D=new ki(x.textureWidth,x.textureHeight,{format:Oi,type:ri,depthTexture:new ra(x.textureWidth,x.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:P.stencil,colorSpace:e.outputColorSpace,samples:P.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}else{const ge={antialias:P.antialias,alpha:!0,depth:P.depth,stencil:P.stencil,framebufferScaleFactor:l};E=new XRWebGLLayer(o,t,ge),o.updateRenderState({baseLayer:E}),e.setPixelRatio(1),e.setSize(E.framebufferWidth,E.framebufferHeight,!1),D=new ki(E.framebufferWidth,E.framebufferHeight,{format:Oi,type:ri,colorSpace:e.outputColorSpace,stencilBuffer:P.stencil,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(h),p=null,u=await o.requestReferenceSpace(f),Ie.setContext(o),Ie.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Y(H){for(let de=0;de<H.removed.length;de++){const ge=H.removed[de],Ae=N.indexOf(ge);Ae>=0&&(N[Ae]=null,k[Ae].disconnect(ge))}for(let de=0;de<H.added.length;de++){const ge=H.added[de];let Ae=N.indexOf(ge);if(Ae===-1){for(let Ge=0;Ge<k.length;Ge++)if(Ge>=N.length){N.push(ge),Ae=Ge;break}else if(N[Ge]===null){N[Ge]=ge,Ae=Ge;break}if(Ae===-1)break}const _e=k[Ae];_e&&_e.connect(ge)}}function K(H,de){de===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(de.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(o===null)return;let de=H.near,ge=H.far;g.texture!==null&&(g.depthNear>0&&(de=g.depthNear),g.depthFar>0&&(ge=g.depthFar)),V.near=j.near=I.near=de,V.far=j.far=I.far=ge,(se!==V.near||ee!==V.far)&&(o.updateRenderState({depthNear:V.near,depthFar:V.far}),se=V.near,ee=V.far),V.layers.mask=H.layers.mask|6,I.layers.mask=V.layers.mask&-5,j.layers.mask=V.layers.mask&-3;const Ae=H.parent,_e=V.cameras;K(V,Ae);for(let Ge=0;Ge<_e.length;Ge++)K(_e[Ge],Ae);V.projectionMatrix.copy(I.projectionMatrix),V.projectionMatrixInverse.copy(I.projectionMatrixInverse),z===null&&H.isPerspectiveCamera&&(z={camera:H,fov:H.fov,zoom:H.zoom}),J(H,V,Ae)};function J(H,de,ge){ge===null?H.matrix.copy(de.matrixWorld):(H.matrix.copy(ge.matrixWorld),H.matrix.invert(),H.matrix.multiply(de.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(de.projectionMatrix),H.projectionMatrixInverse.copy(de.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Nf*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(x===null&&E===null))return h},this.setFoveation=function(H){h=H,x!==null&&(x.fixedFoveation=H),E!==null&&E.fixedFoveation!==void 0&&(E.fixedFoveation=H)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(V)},this.getCameraTexture=function(H){return S[H]};let U=null;function G(H,de){if(_=de.getViewerPose(p||u),M=de,_!==null){const ge=_.views;E!==null&&(e.setRenderTargetFramebuffer(D,E.framebuffer),e.setRenderTarget(D));let Ae=!1;ge.length!==V.cameras.length&&(V.cameras.length=0,Ae=!0);for(let we=0;we<ge.length;we++){const tt=ge[we];let pt=null;if(E!==null)pt=E.getViewport(tt);else{const ct=y.getViewSubImage(x,tt);pt=ct.viewport,we===0&&(e.setRenderTargetTextures(D,ct.colorTexture,ct.depthStencilTexture),e.setRenderTarget(D))}let Xe=te[we];Xe===void 0&&(Xe=new _i,Xe.layers.enable(we),Xe.viewport=new rn,te[we]=Xe),Xe.matrix.fromArray(tt.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(tt.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(pt.x,pt.y,pt.width,pt.height),we===0&&(V.matrix.copy(Xe.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Ae===!0&&V.cameras.push(Xe)}const _e=o.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&w){y=s.getBinding();const we=y.getDepthInformation(ge[0]);we&&we.isValid&&we.texture&&g.init(we,o.renderState)}if(_e&&_e.includes("camera-access")&&w){e.state.unbindTexture(),y=s.getBinding();for(let we=0;we<ge.length;we++){const tt=ge[we].camera;if(tt){let pt=S[tt];pt||(pt=new Ng,S[tt]=pt);const Xe=y.getCameraImage(tt);pt.sourceTexture=Xe}}}}for(let ge=0;ge<k.length;ge++){const Ae=N[ge],_e=k[ge];Ae!==null&&_e!==void 0&&_e.update(Ae,de,p||u)}U&&U(H,de),de.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:de}),M=null}const Ie=new Ig;Ie.setAnimationLoop(G),this.setAnimationLoop=function(H){U=H},this.dispose=function(){}}}const _3=new Zt,Xg=new mt;Xg.set(-1,0,0,0,1,0,0,0,1);function v3(r,e){function t(g,S){g.matrixAutoUpdate===!0&&g.updateMatrix(),S.value.copy(g.matrix)}function s(g,S){S.color.getRGB(g.fogColor.value,Lg(r)),S.isFog?(g.fogNear.value=S.near,g.fogFar.value=S.far):S.isFogExp2&&(g.fogDensity.value=S.density)}function o(g,S,P,O,D){S.isNodeMaterial?S.uniformsNeedUpdate=!1:S.isMeshBasicMaterial?l(g,S):S.isMeshLambertMaterial?(l(g,S),S.envMap&&(g.envMapIntensity.value=S.envMapIntensity)):S.isMeshToonMaterial?(l(g,S),y(g,S)):S.isMeshPhongMaterial?(l(g,S),_(g,S),S.envMap&&(g.envMapIntensity.value=S.envMapIntensity)):S.isMeshStandardMaterial?(l(g,S),x(g,S),S.isMeshPhysicalMaterial&&E(g,S,D)):S.isMeshMatcapMaterial?(l(g,S),M(g,S)):S.isMeshDepthMaterial?l(g,S):S.isMeshDistanceMaterial?(l(g,S),w(g,S)):S.isMeshNormalMaterial?l(g,S):S.isLineBasicMaterial?(u(g,S),S.isLineDashedMaterial&&f(g,S)):S.isPointsMaterial?h(g,S,P,O):S.isSpriteMaterial?p(g,S):S.isShadowMaterial?(g.color.value.copy(S.color),g.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function l(g,S){g.opacity.value=S.opacity,S.color&&g.diffuse.value.copy(S.color),S.emissive&&g.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(g.map.value=S.map,t(S.map,g.mapTransform)),S.alphaMap&&(g.alphaMap.value=S.alphaMap,t(S.alphaMap,g.alphaMapTransform)),S.bumpMap&&(g.bumpMap.value=S.bumpMap,t(S.bumpMap,g.bumpMapTransform),g.bumpScale.value=S.bumpScale,S.side===Vn&&(g.bumpScale.value*=-1)),S.normalMap&&(g.normalMap.value=S.normalMap,t(S.normalMap,g.normalMapTransform),g.normalScale.value.copy(S.normalScale),S.side===Vn&&g.normalScale.value.negate()),S.displacementMap&&(g.displacementMap.value=S.displacementMap,t(S.displacementMap,g.displacementMapTransform),g.displacementScale.value=S.displacementScale,g.displacementBias.value=S.displacementBias),S.emissiveMap&&(g.emissiveMap.value=S.emissiveMap,t(S.emissiveMap,g.emissiveMapTransform)),S.specularMap&&(g.specularMap.value=S.specularMap,t(S.specularMap,g.specularMapTransform)),S.alphaTest>0&&(g.alphaTest.value=S.alphaTest);const P=e.get(S),O=P.envMap,D=P.envMapRotation;O&&(g.envMap.value=O,g.envMapRotation.value.setFromMatrix4(_3.makeRotationFromEuler(D)).transpose(),O.isCubeTexture&&O.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Xg),g.reflectivity.value=S.reflectivity,g.ior.value=S.ior,g.refractionRatio.value=S.refractionRatio),S.lightMap&&(g.lightMap.value=S.lightMap,g.lightMapIntensity.value=S.lightMapIntensity,t(S.lightMap,g.lightMapTransform)),S.aoMap&&(g.aoMap.value=S.aoMap,g.aoMapIntensity.value=S.aoMapIntensity,t(S.aoMap,g.aoMapTransform))}function u(g,S){g.diffuse.value.copy(S.color),g.opacity.value=S.opacity,S.map&&(g.map.value=S.map,t(S.map,g.mapTransform))}function f(g,S){g.dashSize.value=S.dashSize,g.totalSize.value=S.dashSize+S.gapSize,g.scale.value=S.scale}function h(g,S,P,O){g.diffuse.value.copy(S.color),g.opacity.value=S.opacity,g.size.value=S.size*P,g.scale.value=O*.5,S.map&&(g.map.value=S.map,t(S.map,g.uvTransform)),S.alphaMap&&(g.alphaMap.value=S.alphaMap,t(S.alphaMap,g.alphaMapTransform)),S.alphaTest>0&&(g.alphaTest.value=S.alphaTest)}function p(g,S){g.diffuse.value.copy(S.color),g.opacity.value=S.opacity,g.rotation.value=S.rotation,S.map&&(g.map.value=S.map,t(S.map,g.mapTransform)),S.alphaMap&&(g.alphaMap.value=S.alphaMap,t(S.alphaMap,g.alphaMapTransform)),S.alphaTest>0&&(g.alphaTest.value=S.alphaTest)}function _(g,S){g.specular.value.copy(S.specular),g.shininess.value=Math.max(S.shininess,1e-4)}function y(g,S){S.gradientMap&&(g.gradientMap.value=S.gradientMap)}function x(g,S){g.metalness.value=S.metalness,S.metalnessMap&&(g.metalnessMap.value=S.metalnessMap,t(S.metalnessMap,g.metalnessMapTransform)),g.roughness.value=S.roughness,S.roughnessMap&&(g.roughnessMap.value=S.roughnessMap,t(S.roughnessMap,g.roughnessMapTransform)),S.envMap&&(g.envMapIntensity.value=S.envMapIntensity)}function E(g,S,P){g.ior.value=S.ior,S.diffuseRoughness>0&&(g.diffuseRoughness.value=S.diffuseRoughness,S.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=S.diffuseRoughnessMap,t(S.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),S.sheen>0&&(g.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),g.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(g.sheenColorMap.value=S.sheenColorMap,t(S.sheenColorMap,g.sheenColorMapTransform)),S.sheenRoughnessMap&&(g.sheenRoughnessMap.value=S.sheenRoughnessMap,t(S.sheenRoughnessMap,g.sheenRoughnessMapTransform))),S.clearcoat>0&&(g.clearcoat.value=S.clearcoat,g.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(g.clearcoatMap.value=S.clearcoatMap,t(S.clearcoatMap,g.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,t(S.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(g.clearcoatNormalMap.value=S.clearcoatNormalMap,t(S.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===Vn&&g.clearcoatNormalScale.value.negate())),S.dispersion>0&&(g.dispersion.value=S.dispersion),S.retroreflectivity>0&&(g.retroreflectivity.value=S.retroreflectivity),S.iridescence>0&&(g.iridescence.value=S.iridescence,g.iridescenceIOR.value=S.iridescenceIOR,g.iridescenceThicknessMinimum.value=S.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=S.iridescenceThicknessMaximum,S.iridescenceMap&&(g.iridescenceMap.value=S.iridescenceMap,t(S.iridescenceMap,g.iridescenceMapTransform)),S.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=S.iridescenceThicknessMap,t(S.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),S.transmission>0&&(g.transmission.value=S.transmission,g.transmissionSamplerMap.value=P.texture,g.transmissionSamplerSize.value.set(P.width,P.height),S.transmissionMap&&(g.transmissionMap.value=S.transmissionMap,t(S.transmissionMap,g.transmissionMapTransform)),g.thickness.value=S.thickness,S.thicknessMap&&(g.thicknessMap.value=S.thicknessMap,t(S.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=S.attenuationDistance,g.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(g.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(g.anisotropyMap.value=S.anisotropyMap,t(S.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=S.specularIntensity,g.specularColor.value.copy(S.specularColor),S.specularColorMap&&(g.specularColorMap.value=S.specularColorMap,t(S.specularColorMap,g.specularColorMapTransform)),S.specularIntensityMap&&(g.specularIntensityMap.value=S.specularIntensityMap,t(S.specularIntensityMap,g.specularIntensityMapTransform))}function M(g,S){S.matcap&&(g.matcap.value=S.matcap)}function w(g,S){const P=e.get(S).light;g.referencePosition.value.setFromMatrixPosition(P.matrixWorld),g.nearDistance.value=P.shadow.camera.near,g.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:o}}function x3(r,e,t,s){let o={},l={};function u(P,O){const D=O.program;s.uniformBlockBinding(P,D,o[P.id])}function f(P,O){let D=o[P.id];D===void 0&&(M(P),D=h(P),o[P.id]=D,P.addEventListener("dispose",g));const k=O.program;s.updateUBOMapping(P,k);const N=e.render.frame;l[P.id]!==N&&(p(P),l[P.id]=N)}function h(P){const O=r.createBuffer(),D=P.__size,k=P.usage;return r.bindBuffer(r.UNIFORM_BUFFER,O),r.bufferData(r.UNIFORM_BUFFER,D,k),r.bindBuffer(r.UNIFORM_BUFFER,null),O}function p(P){const O=o[P.id],D=P.uniforms,k=P.__cache;r.bindBuffer(r.UNIFORM_BUFFER,O);for(let N=0,v=D.length;N<v;N++){const C=D[N];if(Array.isArray(C))for(let z=0,I=C.length;z<I;z++)_(C[z],N,z,k);else _(C,N,0,k)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function _(P,O,D,k){if(x(P,O,D,k)===!0){const N=P.__offset,v=P.value;if(Array.isArray(v)){let C=0;for(let z=0;z<v.length;z++){const I=v[z],j=w(I,!0);y(I,P.__data,C),C+=j.storage/Float32Array.BYTES_PER_ELEMENT}}else y(v,P.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,N,P.__data)}}function y(P,O,D){typeof P=="number"||typeof P=="boolean"?O[D]=P:P.isMatrix3?(O[D]=P.elements[0],O[D+1]=P.elements[1],O[D+2]=P.elements[2],O[D+3]=0,O[D+4]=P.elements[3],O[D+5]=P.elements[4],O[D+6]=P.elements[5],O[D+7]=0,O[D+8]=P.elements[6],O[D+9]=P.elements[7],O[D+10]=P.elements[8],O[D+11]=0):ArrayBuffer.isView(P)?O.set(P.subarray(0,O.length-D),D):P.toArray(O,D)}function x(P,O,D,k){const N=P.value,v=O+"_"+D;if(Array.isArray(N)){k[v]===void 0&&(k[v]=[]);const C=k[v];let z=!1;for(let I=0;I<N.length;I++)E(N[I],C,I)===!0&&(z=!0);return z}return E(N,k,v)}function E(P,O,D){if(O[D]===void 0)return typeof P=="number"||typeof P=="boolean"?O[D]=P:ArrayBuffer.isView(P)?O[D]=P.slice():O[D]=P.clone(),!0;{const k=O[D];if(typeof P=="number"||typeof P=="boolean"){if(k!==P)return O[D]=P,!0}else{if(ArrayBuffer.isView(P))return!0;if(k.equals(P)===!1)return k.copy(P),!0}}return!1}function M(P){const O=P.uniforms;let D=0;const k=16;for(let v=0,C=O.length;v<C;v++){const z=Array.isArray(O[v])?O[v]:[O[v]];for(let I=0,j=z.length;I<j;I++){const te=z[I],V=Array.isArray(te.value)?te.value:[te.value],se=Array.isArray(O[v])||Array.isArray(te.value);let ee=D;for(let $=0,Y=V.length;$<Y;$++){const K=V[$],J=w(K,se),U=D%k,G=U%J.boundary,Ie=U+G;D+=G,Ie!==0&&k-Ie<J.storage&&(D+=k-Ie),$===0&&(ee=D),D+=J.storage}const ue=te.type==="int"?Int32Array:te.type==="uint"?Uint32Array:Float32Array;te.__data=new ue((D-ee)/Float32Array.BYTES_PER_ELEMENT),te.__offset=ee}}const N=D%k;return N>0&&(D+=k-N),P.__size=D,P.__cache={},this}function w(P,O){const D={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(D.boundary=4,D.storage=4):P.isVector2?(D.boundary=8,D.storage=8):P.isVector3||P.isColor?(D.boundary=16,D.storage=12):P.isVector4?(D.boundary=16,D.storage=16):P.isMatrix3?(D.boundary=16,D.storage=48):P.isMatrix4?(D.boundary=16,D.storage=64):P.isTexture?dt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(P)?(D.boundary=16,D.storage=P.byteLength):dt("WebGLRenderer: Unsupported uniform value type.",P),O===!0&&(D.boundary=16,D.storage=Math.ceil(D.storage/16)*16),D}function g(P){const O=P.target;O.removeEventListener("dispose",g),r.deleteBuffer(o[O.id]),delete o[O.id],delete l[O.id]}function S(){for(const P in o)r.deleteBuffer(o[P]);o={},l={}}return{bind:u,update:f,dispose:S}}const S3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ui=null;function y3(){return Ui===null&&(Ui=new d1(S3,16,16,is,zi),Ui.name="DFG_LUT",Ui.minFilter=Gn,Ui.magFilter=Gn,Ui.wrapS=ir,Ui.wrapT=ir,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}class M3{constructor(e={}){const{canvas:t=Fx(),context:s=null,depth:o=!0,stencil:l=!1,alpha:u=!1,antialias:f=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:p=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:y=!1,reversedDepthBuffer:x=!1,outputBufferType:E=ri}=e;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=u;const w=E,g=new Set([Xf,Wf,Vf]),S=new Set([ri,Bi,uo,ia,Hf,Gf]),P=new Uint32Array(4),O=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]};let k=null,N=null;const v=[],C=[];let z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=sr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const I=this;let j=!1,te=null,V=null,se=null,ee=null;this._outputColorSpace=ii;let ue=0,$=0,Y=null,K=-1,J=null;const U=new rn,G=new rn;let Ie=null;const H=new Ct(0);let de=0,ge=t.width,Ae=t.height,_e=1,Ge=null,Ce=null;const we=new rn(0,0,ge,Ae),tt=new rn(0,0,ge,Ae);let pt=!1;const Xe=new vc,ct=new Yf;let Et=!1,Vt=!1;const Tt=new Zt,It=new le,Nt=new rn,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let an=!1;function xn(){return Y===null?_e:1}let q=s;function Sn(b,W){return t.getContext(b,W)}let Bt,Ot,Le,Jt,it,lt,L,R,ne,ye,me,Ne,De,he,pe,be,Ve,B,fe,Se,Re,Oe,ke;try{const b={alpha:!0,depth:o,stencil:l,antialias:f,premultipliedAlpha:h,preserveDrawingBuffer:p,powerPreference:_,failIfMajorPerformanceCaveat:y};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Bf}`),t.addEventListener("webglcontextlost",ht,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",Be,!1),q===null){const W="webgl2";if(q=Sn(W,b),q===null)throw Sn(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(b){throw t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),Dt("WebGLRenderer: "+b.message),b}function st(){Bt=new TM(q),Bt.init(),Re=new f3(q,Bt),Ot=new pM(q,Bt,e,Re),Le=new u3(q,Bt),Ot.reversedDepthBuffer&&x&&Le.buffers.depth.setReversed(!0),V=q.createFramebuffer(),se=q.createFramebuffer(),ee=q.createFramebuffer(),Jt=new bM(q),it=new K2,lt=new d3(q,Bt,Le,it,Ot,Re,Jt),L=new wM(I),R=new A1(q),Oe=new fM(q,R),ne=new AM(q,R,Jt,Oe),ye=new PM(q,ne,R,Oe,Jt),B=new CM(q,Ot,lt),pe=new mM(it),me=new Y2(I,L,Bt,Ot,Oe,pe),Ne=new v3(I,it),De=new J2,he=new r3(Bt),Ve=new dM(I,L,Le,ye,M,h),be=new c3(I,ye,Ot),ke=new x3(q,Jt,Ot,Le),fe=new hM(q,Bt,Jt),Se=new RM(q,Bt,Jt),Jt.programs=me.programs,I.capabilities=Ot,I.extensions=Bt,I.properties=it,I.renderLists=De,I.shadowMap=be,I.state=Le,I.info=Jt}w!==ri&&(z=new LM(w,t.width,t.height,f,o,l));const ve=new g3(I,q);this.xr=ve,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const b=Bt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Bt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(b){b===void 0||b===_e||(_e=b,this.setSize(ge,Ae,!1))},this.getSize=function(b){return b.set(ge,Ae)},this.setSize=function(b,W,ae=!0){if(ve.isPresenting){dt("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=b,Ae=W,t.width=Math.floor(b*_e),t.height=Math.floor(W*_e),ae===!0&&(t.style.width=b+"px",t.style.height=W+"px"),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,b,W)},this.getDrawingBufferSize=function(b){return b.set(ge*_e,Ae*_e).floor()},this.setDrawingBufferSize=function(b,W,ae){ge=b,Ae=W,_e=ae,t.width=Math.floor(b*ae),t.height=Math.floor(W*ae),z!==null&&z.setSize(t.width,t.height),this.setViewport(0,0,b,W)},this.setEffects=function(b){if(w===ri){Dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let W=0;W<b.length;W++)if(b[W].isOutputPass===!0){dt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(U)},this.getViewport=function(b){return b.copy(we)},this.setViewport=function(b,W,ae,ie){b.isVector4?we.set(b.x,b.y,b.z,b.w):we.set(b,W,ae,ie),Le.viewport(U.copy(we).multiplyScalar(xn()).round())},this.getScissor=function(b){return b.copy(tt)},this.setScissor=function(b,W,ae,ie){b.isVector4?tt.set(b.x,b.y,b.z,b.w):tt.set(b,W,ae,ie),Le.scissor(G.copy(tt).multiplyScalar(xn()).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(b){Le.setScissorTest(pt=b)},this.setOpaqueSort=function(b){Ge=b},this.setTransparentSort=function(b){Ce=b},this.getClearColor=function(b){return b.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor(...arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha(...arguments)},this.clear=function(b=!0,W=!0,ae=!0){let ie=0;if(b){let Q=!1;if(Y!==null){const Ue=Y.texture.format;Q=g.has(Ue)}if(Q){const Ue=Y.texture.type,qe=S.has(Ue),Fe=Ve.getClearColor(),ze=Ve.getClearAlpha(),nt=Fe.r,rt=Fe.g,gt=Fe.b;qe?(P[0]=nt,P[1]=rt,P[2]=gt,P[3]=ze,q.clearBufferuiv(q.COLOR,0,P)):(O[0]=nt,O[1]=rt,O[2]=gt,O[3]=ze,q.clearBufferiv(q.COLOR,0,O))}else ie|=q.COLOR_BUFFER_BIT}W&&(ie|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(ie|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&q.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),te=b},this.dispose=function(){t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),z!==null&&z.dispose(),Ve.dispose(),De.dispose(),he.dispose(),lt.dispose(),it.dispose(),L.dispose(),ye.dispose(),ne.dispose(),Oe.dispose(),ke.dispose(),me.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",go),ve.removeEventListener("sessionend",Ti),Ai.stop()};function ht(b){b.preventDefault(),Om("WebGLRenderer: Context Lost."),j=!0}function $e(){Om("WebGLRenderer: Context Restored."),j=!1;const b=Jt.autoReset,W=be.enabled,ae=be.autoUpdate,ie=be.needsUpdate,Q=be.type;st(),Jt.autoReset=b,be.enabled=W,be.autoUpdate=ae,be.needsUpdate=ie,be.type=Q}function Be(b){Dt("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ft(b){const W=b.target;W.removeEventListener("dispose",ft),Wt(W)}function Wt(b){En(b),it.remove(b)}function En(b){const W=it.get(b).programs;W!==void 0&&(W.forEach(function(ae){me.releaseProgram(ae)}),(b.isShaderMaterial||b.isNodeMaterial)&&me.releaseShaderCache(b))}this.renderBufferDirect=function(b,W,ae,ie,Q,Ue){W===null&&(W=zt);const qe=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Fe=ma(b,W,ae,ie,Q);Le.setMaterial(ie,qe);let ze=ae.index,nt=1;if(ie.wireframe===!0){if(ze=ne.getWireframeAttribute(ae),ze===void 0)return;nt=2}const rt=ae.drawRange,gt=ae.attributes.position;let Ze=rt.start*nt,_t=(rt.start+rt.count)*nt;Ue!==null&&(Ze=Math.max(Ze,Ue.start*nt),_t=Math.min(_t,(Ue.start+Ue.count)*nt)),ze!==null?(Ze=Math.max(Ze,0),_t=Math.min(_t,ze.count)):gt!=null&&(Ze=Math.max(Ze,0),_t=Math.min(_t,gt.count));const Ht=_t-Ze;if(Ht<0||Ht===1/0)return;Oe.setup(Q,ie,Fe,ae,ze);let Ut,Lt=fe;if(ze!==null&&(Ut=R.get(ze),Lt=Se,Lt.setIndex(Ut)),Q.isMesh)ie.wireframe===!0?(Le.setLineWidth(ie.wireframeLinewidth*xn()),Lt.setMode(q.LINES)):Lt.setMode(q.TRIANGLES);else if(Q.isLine){let Qt=ie.linewidth;Qt===void 0&&(Qt=1),Le.setLineWidth(Qt*xn()),Q.isLineSegments?Lt.setMode(q.LINES):Q.isLineLoop?Lt.setMode(q.LINE_LOOP):Lt.setMode(q.LINE_STRIP)}else Q.isPoints?Lt.setMode(q.POINTS):Q.isSprite&&Lt.setMode(q.TRIANGLES);if(Q.isBatchedMesh)if(Bt.get("WEBGL_multi_draw"))Lt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const Qt=Q._multiDrawStarts,Ye=Q._multiDrawCounts,cn=Q._multiDrawCount,Qe=ze?R.get(ze).bytesPerElement:1,Ri=it.get(ie).currentProgram.getUniforms();for(let un=0;un<cn;un++)Ri.setValue(q,"_gl_DrawID",un),Lt.render(Qt[un]/Qe,Ye[un])}else if(Q.isInstancedMesh)Lt.renderInstances(Ze,Ht,Q.count);else if(ae.isInstancedBufferGeometry){const Qt=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Ye=Math.min(ae.instanceCount,Qt);Lt.renderInstances(Ze,Ht,Ye)}else Lt.render(Ze,Ht)};function ls(b,W,ae,ie){te!==null&&b.isNodeMaterial&&te.setObject(ie,b),Et===!0&&pe.setState(b,ae,!1),b.transparent===!0&&b.side===tr&&b.forceSinglePass===!1?(b.side=Vn,b.needsUpdate=!0,Fr(b,W,ie),b.side=ts,b.needsUpdate=!0,Fr(b,W,ie),b.side=tr):Fr(b,W,ie)}this.compile=function(b,W,ae=null){ae===null&&(ae=b),te!==null&&te.renderStart(b,W,ae),N=he.get(ae),N.init(W),C.push(N),ae.traverseVisible(function(Q){Q.isLight&&Q.layers.test(W.layers)&&(N.pushLight(Q),Q.castShadow&&N.pushShadow(Q))}),b!==ae&&b.traverseVisible(function(Q){Q.isLight&&Q.layers.test(W.layers)&&(N.pushLight(Q),Q.castShadow&&N.pushShadow(Q))}),N.setupLights(),te!==null&&te.updateLights(N.state.lightsArray),Vt=this.localClippingEnabled,Et=pe.init(this.clippingPlanes,Vt),Et===!0&&pe.setGlobalState(this.clippingPlanes,W),te!==null&&be.render(N.state.shadowsArray,ae,W);const ie=new Set;return b.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Ue=Q.material;if(Ue)if(Array.isArray(Ue))for(let qe=0;qe<Ue.length;qe++){const Fe=Ue[qe];ls(Fe,ae,W,Q),ie.add(Fe)}else ls(Ue,ae,W,Q),ie.add(Ue)}),N=C.pop(),te!==null&&te.renderEnd(),ie},this.compileAsync=function(b,W,ae=null){const ie=this.compile(b,W,ae);return new Promise(Q=>{function Ue(){if(ie.forEach(function(qe){const ze=it.get(qe).currentProgram;(ze===void 0||ze.isReady())&&ie.delete(qe)}),ie.size===0){Q(b);return}setTimeout(Ue,10)}Bt.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let da=null;function Rc(b){da&&da(b)}function go(){Ai.stop()}function Ti(){Ai.start()}const Ai=new Ig;Ai.setAnimationLoop(Rc),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(b){da=b,ve.setAnimationLoop(b),b===null?Ai.stop():Ai.start()},ve.addEventListener("sessionstart",go),ve.addEventListener("sessionend",Ti),this.render=function(b,W){if(W!==void 0&&W.isCamera!==!0){Dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(j===!0)return;te!==null&&te.renderStart(b,W);const ae=ve.enabled===!0&&ve.isPresenting===!0,ie=z!==null&&(Y===null||ae)&&z.begin(I,Y);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(W),W=ve.getCamera()),b.isScene===!0&&b.onBeforeRender(I,b,W,Y),N=he.get(b,C.length),N.init(W),N.state.textureUnits=lt.getTextureUnits(),C.push(N),Tt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?ct.setFromArrayCamera(W):Xe.setFromProjectionMatrix(Tt,xi,W.reversedDepth),Vt=this.localClippingEnabled,Et=pe.init(this.clippingPlanes,Vt),k=De.get(b,v.length),k.init(),v.push(k),this.info.render.frame++,ve.enabled===!0&&ve.isPresenting===!0){const qe=I.xr.getDepthSensingMesh();qe!==null&&cs(qe,W,-1/0,I.sortObjects)}cs(b,W,0,I.sortObjects),k.finish(),te!==null&&te.updateLights(N.state.lightsArray),I.sortObjects===!0&&k.sort(Ge,Ce),an=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,an&&Ve.addToRenderList(k,b),this.info.autoReset===!0&&this.info.reset(),Et===!0&&pe.beginShadows();const Q=N.state.shadowsArray;if(be.render(Q,b,W),Et===!0&&pe.endShadows(),(ie&&z.hasRenderPass())===!1){const qe=k.opaque,Fe=k.transmissive;if(N.setupLights(),W.isArrayCamera){const ze=W.cameras;if(Fe.length>0)for(let nt=0,rt=ze.length;nt<rt;nt++){const gt=ze[nt];fa(qe,Fe,b,gt)}an&&Ve.render(b);for(let nt=0,rt=ze.length;nt<rt;nt++){const gt=ze[nt];_o(k,b,gt,gt.viewport)}}else Fe.length>0&&fa(qe,Fe,b,W),an&&Ve.render(b),_o(k,b,W)}Y!==null&&$===0&&(lt.updateMultisampleRenderTarget(Y),lt.updateRenderTargetMipmap(Y)),ie&&z.end(I),b.isScene===!0&&b.onAfterRender(I,b,W),Oe.resetDefaultState(),K=-1,J=null,C.pop(),C.length>0?(N=C[C.length-1],lt.setTextureUnits(N.state.textureUnits),Et===!0&&pe.setGlobalState(I.clippingPlanes,N.state.camera)):N=null,v.pop(),v.length>0?k=v[v.length-1]:k=null,te!==null&&te.renderEnd()};function cs(b,W,ae,ie){if(b.visible===!1)return;if(b.layers.test(W.layers)){if(b.isGroup)ae=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(W);else if(b.isLight)N.pushLight(b),b.castShadow&&N.pushShadow(b);else if(b.isSprite){const qe=W.isArrayCamera?ct:Xe;if(!b.frustumCulled||b.intersectsFrustum(qe)){ie&&Nt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Tt);const Fe=ye.update(b),ze=b.material;ze.visible&&k.push(b,Fe,ze,ae,Nt.z,null,W)}}else if(b.isMesh||b.isLine||b.isPoints){const qe=W.isArrayCamera?ct:Xe;if(!b.frustumCulled||b.intersectsFrustum(qe)){const Fe=ye.update(b),ze=b.material;if(ie&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Nt.copy(b.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),Nt.copy(Fe.boundingSphere.center)),Nt.applyMatrix4(b.matrixWorld).applyMatrix4(Tt)),Array.isArray(ze)){const nt=Fe.groups;for(let rt=0,gt=nt.length;rt<gt;rt++){const Ze=nt[rt],_t=ze[Ze.materialIndex];_t&&_t.visible&&k.push(b,Fe,_t,ae,Nt.z,Ze,W)}}else ze.visible&&k.push(b,Fe,ze,ae,Nt.z,null,W)}}}const Ue=b.children;for(let qe=0,Fe=Ue.length;qe<Fe;qe++)cs(Ue[qe],W,ae,ie)}function _o(b,W,ae,ie){const{opaque:Q,transmissive:Ue,transparent:qe}=b;N.setupLightsView(ae),Et===!0&&pe.setGlobalState(I.clippingPlanes,ae),ie&&Le.viewport(U.copy(ie)),Q.length>0&&Ur(Q,W,ae),Ue.length>0&&Ur(Ue,W,ae),qe.length>0&&Ur(qe,W,ae),Le.buffers.depth.setTest(!0),Le.buffers.depth.setMask(!0),Le.buffers.color.setMask(!0),Le.setPolygonOffset(!1)}function fa(b,W,ae,ie){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[ie.id]===void 0){const Ze=Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float");N.state.transmissionRenderTarget[ie.id]=new ki(1,1,{generateMipmaps:!0,type:Ze?zi:ri,minFilter:na,samples:Math.max(4,Ot.samples),stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wt.workingColorSpace})}const Ue=N.state.transmissionRenderTarget[ie.id],qe=ie.viewport||U;Ue.setSize(qe.z*I.transmissionResolutionScale,qe.w*I.transmissionResolutionScale);const Fe=I.getRenderTarget(),ze=I.getActiveCubeFace(),nt=I.getActiveMipmapLevel();I.setRenderTarget(Ue),I.getClearColor(H),de=I.getClearAlpha(),de<1&&I.setClearColor(16777215,.5),I.clear(),an&&Ve.render(ae);const rt=I.toneMapping;I.toneMapping=sr;const gt=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),N.setupLightsView(ie),Et===!0&&pe.setGlobalState(I.clippingPlanes,ie),Ur(b,ae,ie),lt.updateMultisampleRenderTarget(Ue),lt.updateRenderTargetMipmap(Ue),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let _t=0,Ht=W.length;_t<Ht;_t++){const Ut=W[_t],{object:Lt,geometry:Qt,material:Ye,group:cn}=Ut;if(Ye.side===tr&&Lt.layers.test(ie.layers)){const Qe=Ye.side;Ye.side=Vn,Ye.needsUpdate=!0,ha(Lt,ae,ie,Qt,Ye,cn),Ye.side=Qe,Ye.needsUpdate=!0,Ze=!0}}Ze===!0&&(lt.updateMultisampleRenderTarget(Ue),lt.updateRenderTargetMipmap(Ue))}I.setRenderTarget(Fe,ze,nt),I.setClearColor(H,de),gt!==void 0&&(ie.viewport=gt),I.toneMapping=rt}function Ur(b,W,ae){const ie=W.isScene===!0?W.overrideMaterial:null;for(let Q=0,Ue=b.length;Q<Ue;Q++){const qe=b[Q],{object:Fe,geometry:ze,group:nt}=qe;let rt=qe.material;rt.allowOverride===!0&&ie!==null&&(rt=ie),Fe.layers.test(ae.layers)&&ha(Fe,W,ae,ze,rt,nt)}}function ha(b,W,ae,ie,Q,Ue){te!==null&&Q.isNodeMaterial&&te.setObject(b,Q),b.onBeforeRender(I,W,ae,ie,Q,Ue),b.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Q.onBeforeRender(I,W,ae,ie,b,Ue),Q.transparent===!0&&Q.side===tr&&Q.forceSinglePass===!1?(Q.side=Vn,Q.needsUpdate=!0,I.renderBufferDirect(ae,W,ie,Q,b,Ue),Q.side=ts,Q.needsUpdate=!0,I.renderBufferDirect(ae,W,ie,Q,b,Ue),Q.side=tr):I.renderBufferDirect(ae,W,ie,Q,b,Ue),b.onAfterRender(I,W,ae,ie,Q,Ue)}function pa(b){let W=0;for(const ae of b)ae.texture!==null&&W++;return W}function Fr(b,W,ae){W.isScene!==!0&&(W=zt);const ie=it.get(b),Q=N.state.lights,Ue=N.state.shadowsArray,qe=Q.state.version,Fe=me.getParameters(b,Q.state,Ue,W,ae,N.state.lightProbeGridArray),ze=me.getProgramCacheKey(Fe);let nt=ie.programs;ie.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?W.environment:null,ie.fog=W.fog;const rt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;ie.envMap=L.get(b.envMap||ie.environment,rt),ie.envMapRotation=ie.environment!==null&&b.envMap===null?W.environmentRotation:b.envMapRotation,nt===void 0&&(b.addEventListener("dispose",ft),nt=new Map,ie.programs=nt,ie.programVariants=new Map);let gt=nt.get(ze);if(gt!==void 0){if(ie.currentProgram===gt&&ie.lightsStateVersion===qe)return vo(b,Fe),gt}else Fe.uniforms=me.getUniforms(b),te!==null&&b.isNodeMaterial&&te.build(b,ae,Fe),b.onBeforeCompile(Fe,I),gt=me.acquireProgram(Fe,ze),nt.set(ze,gt),ie.uniforms=Fe.uniforms;const Ze=ie.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ze.clippingPlanes=pe.uniform),vo(b,Fe),ie.needsLights=us(b),ie.lightsStateVersion=qe,ie.needsLights&&(Ze.ambientLightColor.value=Q.state.ambient,Ze.sunLights.value=Q.state.sun,Ze.sunLightShadows.value=Q.state.sunShadow,Ze.directionalLights.value=Q.state.directional,Ze.directionalLightShadows.value=Q.state.directionalShadow,Ze.spotLights.value=Q.state.spot,Ze.spotLightShadows.value=Q.state.spotShadow,Ze.rectAreaLights.value=Q.state.rectArea,Ze.ltc_1.value=Q.state.rectAreaLTC1,Ze.ltc_2.value=Q.state.rectAreaLTC2,Ze.pointLights.value=Q.state.point,Ze.pointLightShadows.value=Q.state.pointShadow,Ze.hemisphereLights.value=Q.state.hemi,Ze.sunShadowMatrix.value=Q.state.sunShadowMatrix,Ze.sunShadowCascade.value=Q.state.sunShadowCascade,Ze.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ze.spotLightMatrix.value=Q.state.spotLightMatrix,Ze.spotLightMap.value=Q.state.spotLightMap,Ze.pointShadowMatrix.value=Q.state.pointShadowMatrix),ie.numLightProbeGrids=pa(N.state.lightProbeGridArray),ie.currentProgram=gt,ie.uniformsList=null,gt}function bc(b,W,ae,ie,Q){const Ue=it.get(b),qe=Ue.currentProgram.id+","+ie+","+Q;let Fe=Ue.programVariants.get(qe);return Fe===void 0?(Fe=Fr(b,W,ae),Ue.programVariants.set(qe,Fe)):(Ue.currentProgram=Fe,Ue.uniformsList=null,Ue.outputColorSpace=ie,Ue.toneMapping=Q),Fe}function $t(b){if(b.uniformsList===null){const W=b.currentProgram.getUniforms();b.uniformsList=oc.seqWithValue(W.seq,b.uniforms)}return b.uniformsList}function vo(b,W){const ae=it.get(b);ae.outputColorSpace=W.outputColorSpace,ae.batching=W.batching,ae.batchingColor=W.batchingColor,ae.instancing=W.instancing,ae.instancingColor=W.instancingColor,ae.instancingMorph=W.instancingMorph,ae.skinning=W.skinning,ae.morphTargets=W.morphTargets,ae.morphNormals=W.morphNormals,ae.morphColors=W.morphColors,ae.morphTargetsCount=W.morphTargetsCount,ae.numClippingPlanes=W.numClippingPlanes,ae.numIntersection=W.numClipIntersection,ae.vertexAlphas=W.vertexAlphas,ae.vertexTangents=W.vertexTangents,ae.toneMapping=W.toneMapping}function ma(b,W,ae,ie,Q){W.isScene!==!0&&(W=zt),lt.resetTextureUnits();const Ue=W.fog,qe=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial?W.environment:null,Fe=Y===null?I.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:wt.workingColorSpace,ze=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial&&!ie.envMap||ie.isMeshPhongMaterial&&!ie.envMap,nt=L.get(ie.envMap||qe,ze),rt=ie.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,gt=!!ae.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Ze=!!ae.morphAttributes.position,_t=!!ae.morphAttributes.normal,Ht=!!ae.morphAttributes.color;let Ut=sr;ie.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Ut=I.toneMapping);const Lt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Qt=Lt!==void 0?Lt.length:0,Ye=it.get(ie),cn=N.state.lights;if(Et===!0&&(Vt===!0||b!==J)){const At=b===J&&ie.id===K;pe.setState(ie,b,At)}let Qe=!1,Ri=!1;ie.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==cn.state.version||Q.isBatchedMesh&&Ye.batching===!1||!Q.isBatchedMesh&&Ye.batching===!0||Q.isBatchedMesh&&Ye.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Ye.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Ye.instancing===!1||!Q.isInstancedMesh&&Ye.instancing===!0||Q.isSkinnedMesh&&Ye.skinning===!1||!Q.isSkinnedMesh&&Ye.skinning===!0||Q.isInstancedMesh&&Ye.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ye.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ye.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ye.instancingMorph===!1&&Q.morphTexture!==null||Ye.envMap!==nt||ie.fog===!0&&Ye.fog!==Ue||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==pe.numPlanes||Ye.numIntersection!==pe.numIntersection)||Ye.vertexAlphas!==rt||Ye.vertexTangents!==gt||Ye.morphTargets!==Ze||Ye.morphNormals!==_t||Ye.morphColors!==Ht||Ye.morphTargetsCount!==Qt||Ye.numLightProbeGrids!==pa(N.state.lightProbeGridArray)?Qe=!0:(Ye.outputColorSpace!==Fe||Ye.toneMapping!==Ut)&&(Ri=!0):(Qe=!0,Ye.__version=ie.version);let un=Ye.currentProgram;(Qe===!0||Ri===!0)&&(un=Ri===!0?bc(ie,W,Q,Fe,Ut):Fr(ie,W,Q),te&&ie.isNodeMaterial&&te.onUpdateProgram(ie,un,Ye));let lr=!1,ai=!1,bi=!1;const St=un.getUniforms(),en=Ye.uniforms;if(Le.useProgram(un.program)&&(lr=!0,ai=!0,bi=!0),ie.id!==K&&(K=ie.id,ai=!0),lr||J!==b){Le.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),St.setValue(q,"projectionMatrix",b.projectionMatrix),St.setValue(q,"viewMatrix",b.matrixWorldInverse);const kt=St.map.cameraPosition;kt!==void 0&&kt.setValue(q,It.setFromMatrixPosition(b.matrixWorld)),Ot.logarithmicDepthBuffer&&St.setValue(q,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&St.setValue(q,"isOrthographic",b.isOrthographicCamera===!0),J!==b&&(J=b,ai=!0,bi=!0)}if(Ye.needsLights&&(cn.state.sunShadowMap.length>0&&St.setValue(q,"sunShadowMap",cn.state.sunShadowMap,lt),cn.state.directionalShadowMap.length>0&&St.setValue(q,"directionalShadowMap",cn.state.directionalShadowMap,lt),cn.state.spotShadowMap.length>0&&St.setValue(q,"spotShadowMap",cn.state.spotShadowMap,lt),cn.state.pointShadowMap.length>0&&St.setValue(q,"pointShadowMap",cn.state.pointShadowMap,lt)),Q.isSkinnedMesh){St.setOptional(q,Q,"bindMatrix"),St.setOptional(q,Q,"bindMatrixInverse");const At=Q.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),St.setValue(q,"boneTexture",At.boneTexture,lt))}Q.isBatchedMesh&&(St.setOptional(q,Q,"batchingTexture"),St.setValue(q,"batchingTexture",Q._matricesTexture,lt),St.setOptional(q,Q,"batchingIdTexture"),St.setValue(q,"batchingIdTexture",Q._indirectTexture,lt),St.setOptional(q,Q,"batchingColorTexture"),Q._colorsTexture!==null&&St.setValue(q,"batchingColorTexture",Q._colorsTexture,lt));const wn=ae.morphAttributes;if((wn.position!==void 0||wn.normal!==void 0||wn.color!==void 0)&&B.update(Q,ae,un),(ai||Ye.receiveShadow!==Q.receiveShadow)&&(Ye.receiveShadow=Q.receiveShadow,St.setValue(q,"receiveShadow",Q.receiveShadow)),(ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial)&&ie.envMap===null&&W.environment!==null&&(en.envMapIntensity.value=W.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=y3()),ai){if(St.setValue(q,"toneMappingExposure",I.toneMappingExposure),Ye.needsLights&&xo(en,bi),Ue&&ie.fog===!0&&Ne.refreshFogUniforms(en,Ue),Ne.refreshMaterialUniforms(en,ie,_e,Ae,N.state.transmissionRenderTarget[b.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){const At=D;let kt=0;for(const dn of N.state.lightProbeGridArray)dn.texture!==null&&(At.textures[kt]=dn.texture,At.min[kt]=dn.boundingBox.min,At.max[kt]=dn.boundingBox.max,At.resolution[kt]=dn.resolution,At.intensity[kt]=dn.intensity,kt++);for(const dn in At)At[dn].length=kt;en.probesSH.value=At.textures,en.probesMin.value=At.min,en.probesMax.value=At.max,en.probesResolution.value=At.resolution,en.probesIntensity.value=At.intensity}oc.upload(q,$t(Ye),en,lt)}if(ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(oc.upload(q,$t(Ye),en,lt),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&St.setValue(q,"center",Q.center),St.setValue(q,"modelViewMatrix",Q.modelViewMatrix),St.setValue(q,"normalMatrix",Q.normalMatrix),St.setValue(q,"modelMatrix",Q.matrixWorld),ie.uniformsGroups!==void 0){const At=ie.uniformsGroups;for(let kt=0,dn=At.length;kt<dn;kt++){const cr=At[kt];ke.update(cr,un),ke.bind(cr,un)}}return un}function xo(b,W){b.ambientLightColor.needsUpdate=W,b.sunLights.needsUpdate=W,b.sunLightShadows.needsUpdate=W,b.directionalLights.needsUpdate=W,b.directionalLightShadows.needsUpdate=W,b.pointLights.needsUpdate=W,b.pointLightShadows.needsUpdate=W,b.spotLights.needsUpdate=W,b.spotLightShadows.needsUpdate=W,b.rectAreaLights.needsUpdate=W,b.hemisphereLights.needsUpdate=W}function us(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(b,W,ae){const ie=it.get(b);ie.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),it.get(b.texture).__webglTexture=W,it.get(b.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:ae,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,W){const ae=it.get(b);ae.__webglFramebuffer=W,ae.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(b,W=0,ae=0){Y=b,ue=W,$=ae;let ie=null,Q=!1,Ue=!1;if(b){const Fe=it.get(b);if(Fe.__useDefaultFramebuffer!==void 0){Le.bindFramebuffer(q.FRAMEBUFFER,Fe.__webglFramebuffer),U.copy(b.viewport),G.copy(b.scissor),Ie=b.scissorTest,Le.viewport(U),Le.scissor(G),Le.setScissorTest(Ie),K=-1;return}else if(Fe.__webglFramebuffer===void 0)lt.setupRenderTarget(b);else if(Fe.__hasExternalTextures)lt.rebindTextures(b,it.get(b.texture).__webglTexture,it.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const rt=b.depthTexture;if(Fe.__boundDepthTexture!==rt){if(rt!==null&&it.has(rt)&&(b.width!==rt.image.width||b.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");lt.setupDepthRenderbuffer(b)}}const ze=b.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Ue=!0);const nt=it.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(nt[W])?ie=nt[W][ae]:ie=nt[W],Q=!0):b.samples>0&&lt.useMultisampledRTT(b)===!1?ie=it.get(b).__webglMultisampledFramebuffer:Array.isArray(nt)?ie=nt[ae]:ie=nt,U.copy(b.viewport),G.copy(b.scissor),Ie=b.scissorTest}else U.copy(we).multiplyScalar(_e).round(),G.copy(tt).multiplyScalar(_e).round(),Ie=pt;if(ae!==0&&(ie=V),Le.bindFramebuffer(q.FRAMEBUFFER,ie)&&Le.drawBuffers(b,ie),Le.viewport(U),Le.scissor(G),Le.setScissorTest(Ie),Q){const Fe=it.get(b.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+W,Fe.__webglTexture,ae)}else if(Ue){const Fe=W;for(let ze=0;ze<b.textures.length;ze++){const nt=it.get(b.textures[ze]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+ze,nt.__webglTexture,ae,Fe)}}else if(b!==null&&ae!==0){const Fe=it.get(b.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Fe.__webglTexture,ae)}K=-1};function So(b){const W=it.get(b);return(W.__readFormat!==b.format||W.__readType!==b.type)&&(W.__readFormat=b.format,W.__readType=b.type,W.__formatReadable=Ot.textureFormatReadable(b.format),W.__typeReadable=Ot.textureTypeReadable(b.type)),W}this.readRenderTargetPixels=function(b,W,ae,ie,Q,Ue,qe,Fe=0){if(!(b&&b.isWebGLRenderTarget)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=it.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&qe!==void 0&&(ze=ze[qe]),Array.isArray(ze)&&(ze=ze[0]),ze){const nt=Le.getBoundFramebuffer(q.READ_FRAMEBUFFER);Le.bindFramebuffer(q.READ_FRAMEBUFFER,ze);try{const rt=b.textures[Fe],gt=rt.format,Ze=rt.type;b.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Fe);const _t=So(rt);if(_t.__formatReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_t.__typeReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=b.width-ie&&ae>=0&&ae<=b.height-Q&&q.readPixels(W,ae,ie,Q,Re.convert(gt),Re.convert(Ze),Ue)}finally{Le.bindFramebuffer(q.READ_FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(b,W,ae,ie,Q,Ue,qe,Fe=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=it.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&qe!==void 0&&(ze=ze[qe]),Array.isArray(ze)&&(ze=ze[0]),ze)if(W>=0&&W<=b.width-ie&&ae>=0&&ae<=b.height-Q){const nt=Le.getBoundFramebuffer(q.READ_FRAMEBUFFER);Le.bindFramebuffer(q.READ_FRAMEBUFFER,ze);const rt=b.textures[Fe],gt=rt.format,Ze=rt.type;b.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Fe);const _t=So(rt);if(_t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ht=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Ht),q.bufferData(q.PIXEL_PACK_BUFFER,Ue.byteLength,q.STREAM_READ),q.readPixels(W,ae,ie,Q,Re.convert(gt),Re.convert(Ze),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),Le.bindFramebuffer(q.READ_FRAMEBUFFER,nt);const Ut=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Ox(q,Ut,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Ht),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Ue),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(Ht),q.deleteSync(Ut),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,W=null,ae=0){const ie=Math.pow(2,-ae),Q=Math.floor(b.image.width*ie),Ue=Math.floor(b.image.height*ie),qe=W!==null?W.x:0,Fe=W!==null?W.y:0;lt.setTexture2D(b,0),Le.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,ae,0,0,qe,Fe,Q,Ue),Le.unbindTexture()},this.copyTextureToTexture=function(b,W,ae=null,ie=null,Q=0,Ue=0){let qe,Fe,ze,nt,rt,gt,Ze,_t,Ht;const Ut=b.isCompressedTexture?b.mipmaps[Ue]:b.image;if(ae!==null)qe=ae.max.x-ae.min.x,Fe=ae.max.y-ae.min.y,ze=ae.isBox3?ae.max.z-ae.min.z:1,nt=ae.min.x,rt=ae.min.y,gt=ae.isBox3?ae.min.z:0;else{const St=Math.pow(2,-Q);qe=Math.floor(b.width*St),Fe=Math.floor(b.height*St),b.isDataArrayTexture?ze=Ut.depth:b.isData3DTexture?ze=Math.floor(Ut.depth*St):ze=1,nt=0,rt=0,gt=0}ie!==null?(Ze=ie.x,_t=ie.y,Ht=ie.z):(Ze=0,_t=0,Ht=0);const Lt=Re.convert(W.format),Qt=Re.convert(W.type);let Ye;W.isData3DTexture?(lt.setTexture3D(W,0),Ye=q.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(lt.setTexture2DArray(W,0),Ye=q.TEXTURE_2D_ARRAY):(lt.setTexture2D(W,0),Ye=q.TEXTURE_2D),Le.activeTexture(q.TEXTURE0),Le.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,W.flipY),Le.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Le.pixelStorei(q.UNPACK_ALIGNMENT,W.unpackAlignment);const cn=Le.getParameter(q.UNPACK_ROW_LENGTH),Qe=Le.getParameter(q.UNPACK_IMAGE_HEIGHT),Ri=Le.getParameter(q.UNPACK_SKIP_PIXELS),un=Le.getParameter(q.UNPACK_SKIP_ROWS),lr=Le.getParameter(q.UNPACK_SKIP_IMAGES);Le.pixelStorei(q.UNPACK_ROW_LENGTH,Ut.width),Le.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Ut.height),Le.pixelStorei(q.UNPACK_SKIP_PIXELS,nt),Le.pixelStorei(q.UNPACK_SKIP_ROWS,rt),Le.pixelStorei(q.UNPACK_SKIP_IMAGES,gt);const ai=b.isDataArrayTexture||b.isData3DTexture,bi=W.isDataArrayTexture||W.isData3DTexture;if(b.isDepthTexture){const St=it.get(b),en=it.get(W),wn=it.get(St.__renderTarget),At=it.get(en.__renderTarget);Le.bindFramebuffer(q.READ_FRAMEBUFFER,wn.__webglFramebuffer),Le.bindFramebuffer(q.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let kt=0;kt<ze;kt++)ai&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,it.get(b).__webglTexture,Q,gt+kt),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,it.get(W).__webglTexture,Ue,Ht+kt)),q.blitFramebuffer(nt,rt,nt+qe,rt+Fe,Ze,_t,Ze+qe,_t+Fe,q.DEPTH_BUFFER_BIT,q.NEAREST);Le.bindFramebuffer(q.READ_FRAMEBUFFER,null),Le.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(Q!==0||b.isRenderTargetTexture||it.has(b)){const St=it.get(b),en=it.get(W);Le.bindFramebuffer(q.READ_FRAMEBUFFER,se),Le.bindFramebuffer(q.DRAW_FRAMEBUFFER,ee);for(let wn=0;wn<ze;wn++)ai?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,St.__webglTexture,Q,gt+wn):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,St.__webglTexture,Q),bi?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,en.__webglTexture,Ue,Ht+wn):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,en.__webglTexture,Ue),Q!==0?q.blitFramebuffer(nt,rt,nt+qe,rt+Fe,Ze,_t,Ze+qe,_t+Fe,q.COLOR_BUFFER_BIT,q.NEAREST):bi?q.copyTexSubImage3D(Ye,Ue,Ze,_t,Ht+wn,nt,rt,qe,Fe):q.copyTexSubImage2D(Ye,Ue,Ze,_t,nt,rt,qe,Fe);Le.bindFramebuffer(q.READ_FRAMEBUFFER,null),Le.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else bi?b.isDataTexture||b.isData3DTexture?q.texSubImage3D(Ye,Ue,Ze,_t,Ht,qe,Fe,ze,Lt,Qt,Ut.data):W.isCompressedArrayTexture?q.compressedTexSubImage3D(Ye,Ue,Ze,_t,Ht,Ut.width,Ut.height,ze,Lt,Ut.data):q.texSubImage3D(Ye,Ue,Ze,_t,Ht,qe,Fe,ze,Lt,Qt,Ut):b.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Ue,Ze,_t,qe,Fe,Lt,Qt,Ut.data):b.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Ue,Ze,_t,Ut.width,Ut.height,Lt,Ut.data):q.texSubImage2D(q.TEXTURE_2D,Ue,Ze,_t,qe,Fe,Lt,Qt,Ut);Le.pixelStorei(q.UNPACK_ROW_LENGTH,cn),Le.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Qe),Le.pixelStorei(q.UNPACK_SKIP_PIXELS,Ri),Le.pixelStorei(q.UNPACK_SKIP_ROWS,un),Le.pixelStorei(q.UNPACK_SKIP_IMAGES,lr),Ue===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&q.generateMipmap(Ye),Le.unbindTexture()},this.initRenderTarget=function(b){it.get(b).__webglFramebuffer===void 0&&lt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?lt.setTextureCube(b,0):b.isData3DTexture?lt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?lt.setTexture2DArray(b,0):lt.setTexture2D(b,0),Le.unbindTexture()},this.resetState=function(){ue=0,$=0,Y=null,Le.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}}const Xs=468,Hn=new Float32Array([0,-.321,.3854,0,-.063,.5548,0,-.1719,.3943,-.0525,.1728,.4595,0,.0122,.5674,0,.106,.5284,0,.3446,.3638,-.4815,.3565,.0797,0,.5196,.3068,0,.6178,.3181,0,1,.2158,0,-.3551,.3724,0,-.379,.339,0,-.3876,.2994,0,-.4497,.3203,0,-.4727,.3345,0,-.5037,.3426,0,-.5428,.3351,0,-.6316,.2826,0,-.1053,.5136,-.0471,-.1014,.4384,-.8025,.6799,-.2803,-.2976,.2951,.1441,-.3621,.2895,.1383,-.4274,.2955,.1212,-.5056,.3389,.0656,-.245,.3126,.1445,-.3632,.4296,.1744,-.3027,.4275,.1717,-.424,.423,.1582,-.4711,.411,.1295,-.5731,.2836,.0227,-.2566,-.7761,.2054,-.5033,.3662,.0677,-.8168,.3208,-.2833,-.6566,.3306,-.042,-.3221,-.017,.2103,-.0805,-.3123,.3738,-.0686,-.3797,.3249,-.1621,-.3317,.3307,-.2168,-.366,.2778,-.1281,-.3853,.296,-.177,-.3976,.2567,-.3,-.5019,.1826,-.0483,-.0593,.5418,-.0562,.0108,.5508,-.5948,.5041,.0892,-.1946,.175,.2245,-.1821,-.0421,.3667,-.187,-.0045,.3403,-.5395,-.0148,.1086,-.0542,.0981,.5124,-.4229,.575,.2236,-.5195,.5517,.1668,-.7109,.8136,-.1301,-.1382,.5336,.2865,-.2483,.4156,.1614,-.3513,-.4282,.1722,-.7608,-.4775,-.4892,-.1352,-.0833,.358,-.0826,-.1158,.3688,-.2781,-.427,.1934,-.2496,-.4227,.1797,-.5645,.6083,.1332,-.1803,-.0778,.3262,-.2994,.5769,.2656,-.3125,.6421,.2763,-.399,.971,.1306,-.634,.7117,.0169,-.3469,.808,.2213,-.6477,.5463,.0289,-.7217,.6064,-.1114,-.0762,-.3529,.358,-.1429,-.3642,.3218,-.1962,-.3829,.2746,-.1182,-.1012,.3495,-.2628,-.4255,.1905,-.2329,-.4423,.2203,-.2438,-.4195,.1656,-.1072,-.0526,.4457,-.1663,-.3924,.2298,-.116,-.3871,.2662,-.0604,-.3875,.2902,-.0871,-.6255,.2729,-.0792,-.5345,.3253,-.0758,-.4958,.3322,-.0714,-.4669,.3254,-.066,-.4469,.313,-.174,-.4362,.2457,-.1829,-.4421,.2534,-.1958,-.4583,.258,-.2082,-.4821,.2546,-.2681,-.2871,.2596,-.8539,-.0542,-.5668,0,-.1306,.4558,-.2068,-.4335,.2065,-.2185,-.4349,.2176,-.0676,-.1634,.3726,-.1591,-.1295,.3018,-.075,-.1414,.3723,-.2652,.1294,.1946,-.3767,.0765,.1742,-.1954,-.0394,.3055,-.5812,.9121,.0096,-.5139,.7801,.1255,-.4513,.6431,.2141,-.2456,-.5513,.2129,-.158,.6321,.3103,-.1834,.8118,.2656,-.2141,.9971,.1924,-.475,.3177,.0905,-.6491,.2245,-.0163,-.2106,.3313,.1435,-.5648,.4127,.0576,-.1476,.225,.2554,-.1478,-.0115,.4348,-.732,.1707,-.1003,-.5954,.1717,.0452,-.5018,.1464,.1072,-.3737,.1622,.1469,-.2751,.1927,.1657,-.2061,.2308,.1867,-.0638,.3259,.3387,-.7176,.0047,-.0786,-.6326,.4278,.0127,-.0275,-.101,.509,-.1824,.103,.2627,-.8767,.3324,-.5186,-.1575,.2742,.2121,-.2022,-.0461,.2576,-.5288,.3663,.0576,-.151,.0325,.3987,-.8232,-.2627,-.5466,-.2102,.3573,.1339,-.1045,.0729,.4638,-.5662,-.63,-.0773,-.5757,-.7481,-.2107,-.8106,-.0273,-.2997,-.6615,-.5295,-.187,-.7752,.4793,-.2095,-.2732,-.8704,.1748,-.0204,-.1267,.4526,-.2382,.0461,.2254,-.7254,.3178,-.1149,-.4155,.3318,.12,-.3597,.3244,.1359,-.2486,-.456,.2156,-.7059,-.1555,-.1032,-.1464,-.9878,.1719,-.3635,-.9015,.0257,-.4607,-.8403,-.0736,0,.8057,.2776,0,-1,.1912,-.3084,.3268,.1361,-.2591,.3362,.1271,-.2262,.3473,.1261,-.694,.4495,-.0608,-.2591,.3914,.1358,-.3084,.4,.1468,-.3597,.4002,.1474,-.4155,.3961,.1301,-.455,.3881,.1028,-.8554,.5296,-.4039,-.455,.3458,.098,0,-.2209,.3801,-.2011,-.2392,.2986,-.1384,-.0692,.3823,-.0828,-.2226,.3668,0,.435,.3012,-.4682,-.7275,.0109,-.375,-.8027,.0914,-.1487,-.9136,.2408,-.6726,-.64,-.3631,-.2262,.3753,.1323,-.1021,.2047,.3599,0,-.9278,.2622,-.2614,-.9514,.117,-.7873,-.2116,-.3064,-.1244,-.4402,.2882,-.1337,-.4539,.296,-.1422,-.4774,.3013,-.15,-.5135,.2977,-.1751,-.5942,.2471,-.2212,-.4091,.2102,-.2398,-.4038,.2241,-.2587,-.394,.2272,-.3227,-.3504,.2162,-.5976,-.1889,.0324,-.1072,.2806,.2968,-.1488,.4162,.1875,-.2015,.3884,.1479,-.2089,-.3994,.1893,-.6155,-.3917,-.0527,-.0868,.4249,.2588,-.2195,-.6842,.2203,0,.1846,.4754,-.0585,.2439,.4045,0,.2603,.4236,-.1412,.0907,.3516,0,-.8346,.295,0,-.7269,.2919,-.113,-.7201,.2722,-.3723,-.5448,.1382,-.2617,-.1127,.2281,-.3035,-.6273,.1722,-.434,-.1094,.1769,-.3353,-.1929,.2112,-.4967,-.2392,.121,-.1378,-.8224,.271,-.1746,.0491,.2973,-.4391,-.6194,.0833,-.3492,-.7064,.1403,-.4243,-.4453,.1303,-.69,-.2983,-.1248,-.5196,-.4707,.0462,-.7453,-.3816,-.2836,-.3954,-.2972,.176,-.1421,.1555,.3093,-.1275,-.0411,.4487,-.1634,-.0648,.377,-.1045,.0047,.5013,-.1987,.4642,.1984,-.2981,.4851,.2026,-.3836,.486,.1963,-.4614,.4807,.1699,-.5234,.458,.1213,-.5855,.3517,.0108,-.8262,.151,-.2971,-.5329,.2515,.0605,-.461,.2318,.1021,-.3702,.2311,.1309,-.2862,.2477,.1461,-.2231,.275,.157,-.1788,.3021,.1709,-.8677,.1408,-.5674,-.1582,-.0871,.3459,-.1002,.1392,.4141,-.0868,-.045,.5098,-.0521,-.0864,.4769,-.0848,-.0563,.4781,-.14,-.1149,.3289,-.0438,-.095,.4962,-.0362,-.1174,.4453,-.1856,.354,.1459,-.1422,.3439,.1844,-.1168,.3344,.231,-.4815,.3785,.0838,-.5129,.3941,.0865,.0525,.1728,.4595,.4815,.3565,.0797,.0471,-.1014,.4384,.8025,.6799,-.2803,.2976,.2951,.1441,.3621,.2895,.1383,.4274,.2955,.1212,.5056,.3389,.0656,.245,.3126,.1445,.3632,.4296,.1744,.3027,.4275,.1717,.424,.423,.1582,.4711,.411,.1295,.5731,.2836,.0227,.2566,-.7761,.2054,.5033,.3662,.0677,.8168,.3208,-.2833,.6566,.3306,-.042,.3221,-.017,.2103,.0805,-.3123,.3738,.0686,-.3797,.3249,.1621,-.3317,.3307,.2168,-.366,.2778,.1281,-.3853,.296,.177,-.3976,.2567,.3,-.5019,.1826,.0483,-.0593,.5418,.0562,.0108,.5508,.5948,.5041,.0892,.1946,.175,.2245,.1821,-.0421,.3667,.187,-.0045,.3403,.5395,-.0148,.1086,.0542,.0981,.5124,.4229,.575,.2236,.5195,.5517,.1668,.7109,.8136,-.1301,.1382,.5336,.2865,.2483,.4156,.1614,.3513,-.4282,.1722,.7608,-.4775,-.4892,.1352,-.0833,.358,.0826,-.1158,.3688,.2781,-.427,.1934,.2496,-.4227,.1797,.5645,.6083,.1332,.1803,-.0778,.3262,.2994,.5769,.2656,.3125,.6421,.2763,.399,.971,.1306,.634,.7117,.0169,.3469,.808,.2213,.6477,.5463,.0289,.7217,.6064,-.1114,.0762,-.3529,.358,.1429,-.3642,.3218,.1962,-.3829,.2746,.1182,-.1012,.3495,.2628,-.4255,.1905,.2329,-.4423,.2203,.2438,-.4195,.1656,.1072,-.0526,.4457,.1663,-.3924,.2298,.116,-.3871,.2662,.0604,-.3875,.2902,.0871,-.6255,.2729,.0792,-.5345,.3253,.0758,-.4958,.3322,.0714,-.4669,.3254,.066,-.4469,.313,.174,-.4362,.2457,.1829,-.4421,.2534,.1958,-.4583,.258,.2082,-.4821,.2546,.2681,-.2871,.2596,.8539,-.0542,-.5668,.2068,-.4335,.2065,.2185,-.4349,.2176,.0676,-.1634,.3726,.1591,-.1295,.3018,.075,-.1414,.3723,.2652,.1294,.1946,.3767,.0765,.1742,.1954,-.0394,.3055,.5812,.9121,.0096,.5139,.7801,.1255,.4513,.6431,.2141,.2456,-.5513,.2129,.158,.6321,.3103,.1834,.8118,.2656,.2141,.9971,.1924,.475,.3177,.0905,.6491,.2245,-.0163,.2106,.3313,.1435,.5648,.4127,.0576,.1476,.225,.2554,.1478,-.0115,.4348,.732,.1707,-.1003,.5954,.1717,.0452,.5018,.1464,.1072,.3737,.1622,.1469,.2751,.1927,.1657,.2061,.2308,.1867,.0638,.3259,.3387,.7176,.0047,-.0786,.6326,.4278,.0127,.0275,-.101,.509,.1824,.103,.2627,.8767,.3324,-.5186,.1575,.2742,.2121,.2022,-.0461,.2576,.5288,.3663,.0576,.151,.0325,.3987,.8232,-.2627,-.5466,.2102,.3573,.1339,.1045,.0729,.4638,.5662,-.63,-.0773,.5757,-.7481,-.2107,.8106,-.0273,-.2997,.6615,-.5295,-.187,.7752,.4793,-.2095,.2732,-.8704,.1748,.0204,-.1267,.4526,.2382,.0461,.2254,.7254,.3178,-.1149,.4155,.3318,.12,.3597,.3244,.1359,.2486,-.456,.2156,.7059,-.1555,-.1032,.1464,-.9878,.1719,.3635,-.9015,.0257,.4607,-.8403,-.0736,.3084,.3268,.1361,.2591,.3362,.1271,.2262,.3473,.1261,.694,.4495,-.0608,.2591,.3914,.1358,.3084,.4,.1468,.3597,.4002,.1474,.4155,.3961,.1301,.455,.3881,.1028,.8554,.5296,-.4039,.455,.3458,.098,.2011,-.2392,.2986,.1384,-.0692,.3823,.0828,-.2226,.3668,.4682,-.7275,.0109,.375,-.8027,.0914,.1487,-.9136,.2408,.6726,-.64,-.3631,.2262,.3753,.1323,.1021,.2047,.3599,.2614,-.9514,.117,.7873,-.2116,-.3064,.1244,-.4402,.2882,.1337,-.4539,.296,.1422,-.4774,.3013,.15,-.5135,.2977,.1751,-.5942,.2471,.2212,-.4091,.2102,.2398,-.4038,.2241,.2587,-.394,.2272,.3227,-.3504,.2162,.5976,-.1889,.0324,.1072,.2806,.2968,.1488,.4162,.1875,.2015,.3884,.1479,.2089,-.3994,.1893,.6155,-.3917,-.0527,.0868,.4249,.2588,.2195,-.6842,.2203,.0585,.2439,.4045,.1412,.0907,.3516,.113,-.7201,.2722,.3723,-.5448,.1382,.2617,-.1127,.2281,.3035,-.6273,.1722,.434,-.1094,.1769,.3353,-.1929,.2112,.4967,-.2392,.121,.1378,-.8224,.271,.1746,.0491,.2973,.4391,-.6194,.0833,.3492,-.7064,.1403,.4243,-.4453,.1303,.69,-.2983,-.1248,.5196,-.4707,.0462,.7453,-.3816,-.2836,.3954,-.2972,.176,.1421,.1555,.3093,.1275,-.0411,.4487,.1634,-.0648,.377,.1045,.0047,.5013,.1987,.4642,.1984,.2981,.4851,.2026,.3836,.486,.1963,.4614,.4807,.1699,.5234,.458,.1213,.5855,.3517,.0108,.8262,.151,-.2971,.5329,.2515,.0605,.461,.2318,.1021,.3702,.2311,.1309,.2862,.2477,.1461,.2231,.275,.157,.1788,.3021,.1709,.8677,.1408,-.5674,.1582,-.0871,.3459,.1002,.1392,.4141,.0868,-.045,.5098,.0521,-.0864,.4769,.0848,-.0563,.4781,.14,-.1149,.3289,.0438,-.095,.4962,.0362,-.1174,.4453,.1856,.354,.1459,.1422,.3439,.1844,.1168,.3344,.231,.4815,.3785,.0838,.5129,.3941,.0865]),js=new Uint16Array([0,11,0,37,0,72,0,164,0,267,0,302,1,4,1,19,1,44,1,45,1,274,1,275,2,94,2,97,2,141,2,164,2,326,2,370,3,51,3,195,3,196,3,197,3,236,4,5,4,45,4,275,5,45,5,51,5,195,5,275,5,281,6,122,6,168,6,196,6,197,6,351,6,419,7,25,7,33,7,110,7,163,7,246,8,9,8,55,8,168,8,193,8,285,8,417,9,55,9,107,9,151,9,285,9,336,10,108,10,109,10,151,10,337,10,338,11,12,11,72,11,302,12,13,12,38,12,72,12,268,12,302,13,14,13,38,13,82,13,87,13,268,13,312,13,317,14,15,14,86,14,87,14,316,14,317,15,16,15,85,15,86,15,315,15,316,16,17,16,84,16,85,16,314,16,315,17,18,17,84,17,314,18,83,18,84,18,200,18,313,18,314,19,44,19,94,19,125,19,274,19,354,20,60,20,79,20,99,20,238,20,242,21,54,21,71,21,139,21,162,22,23,22,26,22,153,22,154,22,231,22,232,23,24,23,144,23,145,23,153,23,230,23,231,24,110,24,144,24,229,24,230,25,31,25,33,25,110,25,130,25,226,25,228,26,112,26,154,26,155,26,232,27,28,27,29,27,159,27,223,28,56,28,158,28,159,28,222,28,223,29,30,29,159,29,160,29,223,29,224,30,160,30,161,30,224,30,225,30,247,31,35,31,111,31,117,31,226,31,228,32,140,32,170,32,194,32,201,32,208,32,211,33,130,33,246,33,247,34,116,34,127,34,139,34,143,34,162,34,227,35,111,35,124,35,143,35,156,35,226,36,100,36,101,36,129,36,142,36,203,36,205,36,206,37,39,37,72,37,164,37,167,38,41,38,72,38,73,38,82,39,40,39,72,39,73,39,92,39,165,39,167,40,73,40,74,40,92,40,184,40,185,40,186,41,42,41,73,41,74,41,81,41,82,42,74,42,80,42,81,42,183,42,184,43,57,43,91,43,106,43,146,43,202,43,212,44,45,44,125,44,220,44,237,44,241,45,51,45,134,45,220,46,53,46,63,46,70,46,113,46,124,46,225,47,100,47,114,47,120,47,121,47,126,47,217,48,49,48,64,48,102,48,115,48,131,48,219,49,102,49,129,49,131,49,198,49,209,50,101,50,117,50,118,50,123,50,187,50,205,51,134,51,195,51,236,52,53,52,65,52,66,52,105,52,222,52,223,52,224,53,63,53,105,53,224,53,225,54,68,54,71,54,103,55,65,55,107,55,193,55,221,55,222,56,157,56,158,56,189,56,190,56,221,56,222,57,61,57,146,57,185,57,186,57,212,58,132,58,172,58,177,58,215,59,75,59,166,59,219,59,235,60,75,60,79,60,99,60,166,61,76,61,146,61,185,62,76,62,77,62,78,62,95,62,96,62,183,62,191,63,68,63,70,63,104,63,105,64,98,64,102,64,129,64,219,64,235,64,240,65,66,65,107,65,222,66,69,66,105,66,107,66,108,67,69,67,103,67,104,67,109,68,70,68,71,68,103,68,104,69,104,69,105,69,108,69,109,70,71,70,124,70,156,71,139,71,156,72,73,73,74,74,184,75,99,75,166,75,235,75,240,76,77,76,146,76,183,76,184,76,185,77,90,77,91,77,96,77,146,78,95,78,191,79,166,79,218,79,238,79,239,80,81,80,88,80,95,80,183,80,191,81,82,81,88,81,178,82,87,82,178,83,84,83,182,83,200,83,201,84,85,84,181,84,182,85,86,85,180,85,181,86,87,86,179,86,180,87,178,87,179,88,89,88,95,88,96,88,178,88,179,89,90,89,96,89,179,90,91,90,96,90,179,90,180,91,106,91,146,91,180,91,181,91,182,92,165,92,186,92,206,92,216,93,132,93,137,93,177,93,234,94,125,94,141,94,354,94,370,95,96,95,191,97,98,97,99,97,141,97,164,97,167,97,240,97,242,98,129,98,165,98,167,98,203,98,240,99,240,99,242,100,101,100,119,100,120,100,126,100,142,101,118,101,119,101,205,102,129,103,104,104,105,106,182,106,202,106,204,107,108,107,151,108,109,108,151,110,144,110,163,110,228,110,229,111,116,111,117,111,143,112,133,112,155,112,232,112,233,112,243,113,124,113,130,113,225,113,226,113,247,114,121,114,128,114,174,114,188,114,217,114,245,115,131,115,218,115,219,115,220,116,117,116,123,116,143,116,227,117,118,117,123,117,228,118,119,118,228,118,229,119,120,119,229,119,230,120,121,120,230,120,231,121,128,121,231,121,232,122,168,122,188,122,193,122,196,122,245,123,137,123,147,123,187,123,227,124,156,124,226,125,141,125,241,126,142,126,198,126,209,126,217,127,162,127,227,127,234,128,232,128,233,128,244,128,245,129,142,129,203,129,209,130,226,130,247,131,134,131,198,131,220,132,177,133,155,133,173,133,243,134,198,134,220,134,236,135,136,135,138,135,150,135,169,135,192,135,210,135,214,136,138,136,150,136,172,137,147,137,177,137,227,137,234,138,172,138,192,138,215,139,143,139,156,139,162,140,149,140,170,140,171,140,176,140,208,141,241,141,242,142,209,143,156,144,145,144,160,144,161,144,163,145,153,145,159,145,160,147,177,147,187,147,192,147,213,148,152,148,171,148,176,149,150,149,169,149,170,149,176,150,169,151,336,151,337,152,171,152,175,152,377,152,396,153,154,153,158,153,159,154,155,154,157,154,158,155,157,155,173,157,158,157,173,157,190,158,159,159,160,160,161,161,163,161,246,161,247,163,246,164,167,164,267,164,326,164,393,165,167,165,203,165,206,166,218,166,219,168,193,168,351,168,417,169,170,169,210,170,210,170,211,171,175,171,176,171,208,172,215,173,190,173,243,174,188,174,196,174,198,174,217,174,236,175,199,175,208,175,396,175,428,177,213,177,215,178,179,179,180,180,181,181,182,182,194,182,201,182,204,183,184,183,191,184,185,185,186,186,212,186,216,187,192,187,205,187,207,188,196,188,245,189,190,189,193,189,221,189,244,189,245,190,243,190,244,192,207,192,213,192,214,192,215,193,221,193,245,194,201,194,204,194,211,195,197,195,248,195,281,196,197,196,236,197,248,197,419,198,209,198,217,198,236,199,200,199,208,199,428,200,201,200,208,200,313,200,421,200,428,201,208,202,204,202,210,202,211,202,212,203,206,204,211,205,206,205,207,206,207,206,216,207,214,207,216,210,211,210,212,210,214,212,214,212,216,213,215,214,216,218,219,218,220,218,237,218,239,219,235,220,237,221,222,222,223,223,224,224,225,225,247,227,234,228,229,229,230,230,231,231,232,232,233,233,243,233,244,235,240,237,239,237,241,238,239,238,241,238,242,239,241,241,242,243,244,244,245,246,247,248,281,248,419,248,456,249,255,249,263,249,339,249,390,249,466,250,290,250,309,250,328,250,458,250,462,251,284,251,301,251,368,251,389,252,253,252,256,252,380,252,381,252,451,252,452,253,254,253,373,253,374,253,380,253,450,253,451,254,339,254,373,254,449,254,450,255,261,255,263,255,339,255,359,255,446,255,448,256,341,256,381,256,382,256,452,257,258,257,259,257,386,257,443,258,286,258,385,258,386,258,442,258,443,259,260,259,386,259,387,259,443,259,444,260,387,260,388,260,444,260,445,260,467,261,265,261,340,261,346,261,446,261,448,262,369,262,395,262,418,262,421,262,428,262,431,263,359,263,466,263,467,264,345,264,356,264,368,264,372,264,389,264,447,265,340,265,353,265,372,265,383,265,446,266,329,266,330,266,358,266,371,266,423,266,425,266,426,267,269,267,302,267,393,268,271,268,302,268,303,268,312,269,270,269,302,269,303,269,322,269,391,269,393,270,303,270,304,270,322,270,408,270,409,270,410,271,272,271,303,271,304,271,311,271,312,272,304,272,310,272,311,272,407,272,408,273,287,273,321,273,335,273,375,273,422,273,432,274,275,274,354,274,440,274,457,274,461,275,281,275,363,275,440,276,283,276,293,276,300,276,342,276,353,276,445,277,329,277,343,277,349,277,350,277,355,277,437,278,279,278,294,278,331,278,344,278,360,278,439,279,331,279,358,279,360,279,420,279,429,280,330,280,346,280,347,280,352,280,411,280,425,281,363,281,456,282,283,282,295,282,296,282,334,282,442,282,443,282,444,283,293,283,334,283,444,283,445,284,298,284,301,284,332,285,295,285,336,285,417,285,441,285,442,286,384,286,385,286,413,286,414,286,441,286,442,287,291,287,375,287,409,287,410,287,432,288,361,288,397,288,401,288,435,289,305,289,392,289,439,289,455,290,305,290,309,290,328,290,392,291,306,291,375,291,409,292,306,292,307,292,308,292,324,292,325,292,407,292,415,293,298,293,300,293,333,293,334,294,327,294,331,294,358,294,439,294,455,294,460,295,296,295,336,295,442,296,299,296,334,296,336,296,337,297,299,297,332,297,333,297,338,298,300,298,301,298,332,298,333,299,333,299,334,299,337,299,338,300,301,300,353,300,383,301,368,301,383,302,303,303,304,304,408,305,328,305,392,305,455,305,460,306,307,306,375,306,407,306,408,306,409,307,320,307,321,307,325,307,375,308,324,308,415,309,392,309,438,309,458,309,459,310,311,310,318,310,324,310,407,310,415,311,312,311,318,311,402,312,317,312,402,313,314,313,406,313,421,314,315,314,405,314,406,315,316,315,404,315,405,316,317,316,403,316,404,317,402,317,403,318,319,318,324,318,325,318,402,318,403,319,320,319,325,319,403,320,321,320,325,320,403,320,404,321,335,321,375,321,404,321,405,321,406,322,391,322,410,322,426,322,436,323,361,323,366,323,401,323,454,324,325,324,415,326,327,326,328,326,370,326,393,326,460,326,462,327,358,327,391,327,393,327,423,327,460,328,460,328,462,329,330,329,348,329,349,329,355,329,371,330,347,330,348,330,425,331,358,332,333,333,334,335,406,335,422,335,424,336,337,337,338,339,373,339,390,339,448,339,449,340,345,340,346,340,372,341,362,341,382,341,452,341,453,341,463,342,353,342,359,342,445,342,446,342,467,343,350,343,357,343,399,343,412,343,437,343,465,344,360,344,438,344,439,344,440,345,346,345,352,345,372,345,447,346,347,346,352,346,448,347,348,347,448,347,449,348,349,348,449,348,450,349,350,349,450,349,451,350,357,350,451,350,452,351,412,351,417,351,419,351,465,352,366,352,376,352,411,352,447,353,383,353,446,354,370,354,461,355,371,355,420,355,429,355,437,356,389,356,447,356,454,357,452,357,453,357,464,357,465,358,371,358,423,358,429,359,446,359,467,360,363,360,420,360,440,361,401,362,382,362,398,362,463,363,420,363,440,363,456,364,365,364,367,364,379,364,394,364,416,364,430,364,434,365,367,365,379,365,397,366,376,366,401,366,447,366,454,367,397,367,416,367,435,368,372,368,383,368,389,369,378,369,395,369,396,369,400,369,428,370,461,370,462,371,429,372,383,373,374,373,387,373,388,373,390,374,380,374,386,374,387,376,401,376,411,376,416,376,433,377,396,377,400,378,379,378,394,378,395,378,400,379,394,380,381,380,385,380,386,381,382,381,384,381,385,382,384,382,398,384,385,384,398,384,414,385,386,386,387,387,388,388,390,388,466,388,467,390,466,391,393,391,423,391,426,392,438,392,439,394,395,394,430,395,430,395,431,396,400,396,428,397,435,398,414,398,463,399,412,399,419,399,420,399,437,399,456,401,433,401,435,402,403,403,404,404,405,405,406,406,418,406,421,406,424,407,408,407,415,408,409,409,410,410,432,410,436,411,416,411,425,411,427,412,419,412,465,413,414,413,417,413,441,413,464,413,465,414,463,414,464,416,427,416,433,416,434,416,435,417,441,417,465,418,421,418,424,418,431,419,456,420,429,420,437,420,456,421,428,422,424,422,430,422,431,422,432,423,426,424,431,425,426,425,427,426,427,426,436,427,434,427,436,430,431,430,432,430,434,432,434,432,436,433,435,434,436,438,439,438,440,438,457,438,459,439,455,440,457,441,442,442,443,443,444,444,445,445,467,447,454,448,449,449,450,450,451,451,452,452,453,453,463,453,464,455,460,457,459,457,461,458,459,458,461,458,462,459,461,461,462,463,464,464,465,466,467]),E3=[61,185,40,39,37,0,267,269,270,409,291,78,191,80,81,82,13,312,311,310,415,308],w3=[146,91,181,84,17,314,405,321,375,291,61,95,88,178,87,14,317,402,318,324,308],T3=[152,148,176,149,150,136,172,377,400,378,379,365,397,200,199,175,18,83,182,194,32,140,170,169,135,313,406,418,262,369,395,394,364],A3=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;function lc({value:r,testId:e}){const[t,s]=xe.useState(r),o=xe.useRef(r);return xe.useEffect(()=>{const l=o.current;if(o.current=r,l===r||A3()||typeof requestAnimationFrame!="function"){s(r);return}let u=0;const f=performance.now(),h=p=>{const _=Math.min((p-f)/600,1);s(Math.round(l+(r-l)*_)),_<1&&(u=requestAnimationFrame(h))};return u=requestAnimationFrame(h),()=>{cancelAnimationFrame(u),s(r)}},[r]),T.jsx("span",{"data-testid":e,"data-value":r,children:t})}const I0=new Set(E3),U0=new Set(w3),R3=new Set(T3);function b3(){const r=document.createElement("canvas");r.width=64,r.height=64;const e=r.getContext("2d");if(!e)return null;const t=e.createRadialGradient(32,32,2,32,32,30);t.addColorStop(0,"rgba(255, 225, 230, 1)"),t.addColorStop(.28,"rgba(255, 42, 75, 0.92)"),t.addColorStop(.62,"rgba(180, 12, 40, 0.35)"),t.addColorStop(1,"rgba(90, 0, 18, 0)"),e.fillStyle=t,e.fillRect(0,0,64,64);const s=new m1(r);return s.needsUpdate=!0,s}function C3({counts:r,pulsing:e,state:t,audioLevelRef:s,reduceMotion:o}){const l=xe.useRef(null),u=xe.useRef(t),f=xe.useRef(o);u.current=t,f.current=o,xe.useEffect(()=>{const p=l.current;if(!p)return;const _=Math.max(p.clientWidth||300,180),y=Math.max(p.clientHeight||300,180),x=new Float32Array(Xs);for(let H=0;H<Xs;H++)U0.has(H)?x[H]=-1:I0.has(H)?x[H]=.24:R3.has(H)&&(x[H]=-.45);if(typeof navigator<"u"&&/jsdom/i.test(navigator.userAgent))return;let M=null;try{M=new M3({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{M=null}if(!M){const H=document.createElement("canvas");H.width=_,H.height=y,H.className="cami-canvas",p.innerHTML="",p.appendChild(H);const de=H.getContext("2d");if(!de)return;let ge=0;const Ae=_e=>{const Ge=_e*.001,Ce=u.current,we=f.current,tt=Ce==="speaking"?Math.max(.08,s.current):0;de.clearRect(0,0,_,y);const pt=_*.5,Xe=y*.52,ct=Math.min(_,y)*.36,Et=we?0:Math.sin(Ge*.6)*.16,Vt=Math.cos(Et),Tt=Math.sin(Et);de.strokeStyle=`rgba(220, 20, 60, ${Ce==="speaking"?.38+tt*.25:.22})`,de.lineWidth=.7,de.beginPath();for(let It=0;It<js.length;It+=2){const Nt=js[It]*3,zt=js[It+1]*3,an=Hn[Nt]*Vt+Hn[Nt+2]*Tt,xn=Hn[Nt+1]+x[js[It]]*tt*.11,q=Hn[zt]*Vt+Hn[zt+2]*Tt,Sn=Hn[zt+1]+x[js[It+1]]*tt*.11;de.moveTo(pt+an*ct,Xe-xn*ct),de.lineTo(pt+q*ct,Xe-Sn*ct)}de.stroke(),de.fillStyle=Ce==="speaking"?"#ff4d6d":"#e11d48";for(let It=0;It<Xs;It++){const Nt=It*3,zt=Hn[Nt]*Vt+Hn[Nt+2]*Tt,an=Hn[Nt+1]+x[It]*tt*.11;de.fillRect(pt+zt*ct-1,Xe-an*ct-1,2,2)}we||(ge=requestAnimationFrame(Ae))};return ge=requestAnimationFrame(Ae),()=>{cancelAnimationFrame(ge),p.innerHTML=""}}M.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),M.setSize(_,y),M.setClearColor(0,0),M.domElement.className="cami-canvas",p.innerHTML="",p.appendChild(M.domElement);const w=new t1,g=new _i(34,_/y,.1,20);g.position.set(0,.03,3.05);const S=new io;w.add(S);const P=new Float32Array(Hn),O=new si,D=new Si(P,3);D.setUsage(Im),O.setAttribute("position",D);const k=new Float32Array(Xs*3);for(let H=0;H<Xs;H++){const de=Hn[H*3+2],ge=Math.max(0,Math.min(1,(de+.6)/1.3)),Ae=U0.has(H)||I0.has(H);k[H*3]=Ae?1:.72+ge*.28,k[H*3+1]=Ae?.22:.05+ge*.14,k[H*3+2]=Ae?.3:.1+ge*.16}O.setAttribute("color",new Si(k,3));const N=b3(),v=new Df({size:.058,map:N??void 0,vertexColors:!0,transparent:!0,opacity:.92,blending:lo,depthWrite:!1,sizeAttenuation:!0}),C=new o0(O,v);S.add(C);const z=new si;z.setAttribute("position",D),z.setIndex(new Si(js,1));const I=new bg({color:14423100,transparent:!0,opacity:.26,blending:lo,depthWrite:!1}),j=new p1(z,I);S.add(j);const te=96,V=new Float32Array(te*3),se=new Float32Array(te*3);for(let H=0;H<te;H++){const de=H/te*Math.PI*2,ge=1.08+H%7*.045,Ae=(H%11-5)*.16;V[H*3]=Math.cos(de)*ge,V[H*3+1]=Ae,V[H*3+2]=Math.sin(de)*ge*.45-.15}se.set(V);const ee=new si,ue=new Si(se,3);ue.setUsage(Im),ee.setAttribute("position",ue);const $=new Df({size:.042,map:N??void 0,color:16722507,transparent:!0,opacity:.35,blending:lo,depthWrite:!1}),Y=new o0(ee,$);w.add(Y);let K=0,J=0,U=!0;const G=typeof ResizeObserver<"u"?new ResizeObserver(()=>{if(!M||!p)return;const H=Math.max(p.clientWidth||300,180),de=Math.max(p.clientHeight||300,180);g.aspect=H/de,g.updateProjectionMatrix(),M.setSize(H,de)}):null;G?.observe(p);const Ie=H=>{if(!U||!M)return;const de=H*.001,ge=u.current,Ae=f.current,_e=ge==="speaking"?Math.max(.05,Math.min(1,s.current)):0;K+=((!Ae&&ge==="thinking"?1:0)-K)*.08;for(let we=0;we<Xs;we++){const tt=we*3;let pt=Hn[tt],Xe=Hn[tt+1],ct=Hn[tt+2];const Et=x[we];if(Et!==0&&_e>.002&&(Xe+=Et*_e*.135,Et<0&&(ct+=_e*.032)),K>.005){const Vt=Math.hypot(pt,ct),Tt=Math.atan2(ct,pt)+K*(.55*Math.sin(de*2.4+Xe*3.1)),It=1+K*.08*Math.sin(de*3+we*.15);pt=Math.cos(Tt)*Vt*It,ct=Math.sin(Tt)*Vt*It}P[tt]=pt,P[tt+1]=Xe,P[tt+2]=ct}if(D.needsUpdate=!0,Ae)S.rotation.set(0,0,0),S.position.set(0,0,0),Y.rotation.set(0,0,0);else{const we=ge==="speaking"?_e*.05:0;S.rotation.y=Math.sin(de*.55)*.18+Math.sin(de*.23)*.06,S.rotation.x=Math.sin(de*.42)*.06-we,S.rotation.z=Math.cos(de*.35)*.025,S.position.y=Math.sin(de*1.15)*.032;const tt=ge==="thinking"?1.85:ge==="listening"?.65:.22;Y.rotation.y=de*tt,Y.rotation.z=Math.sin(de*.4)*.12}const Ce=Ae?.5:.5+.5*Math.sin(de*1.6);ge==="speaking"?(v.size=.062+_e*.032,v.opacity=.92+_e*.08,I.opacity=.3+_e*.26,$.opacity=.45+_e*.35):ge==="thinking"?(v.size=.062+Ce*.012,v.opacity=.88,I.opacity=.18+Ce*.14,$.opacity=.62):ge==="listening"?(v.size=.064+Ce*.01,v.opacity=.94,I.opacity=.34,$.opacity=.55):(v.size=.054+Ce*.008,v.opacity=.8+Ce*.14,I.opacity=.2+Ce*.1,$.opacity=.24+Ce*.14),M.render(w,g),J=requestAnimationFrame(Ie)};return J=requestAnimationFrame(Ie),()=>{U=!1,cancelAnimationFrame(J),G?.disconnect(),O.dispose(),z.dispose(),ee.dispose(),v.dispose(),I.dispose(),$.dispose(),N?.dispose(),M?.dispose(),p.innerHTML=""}},[s]);const h=r.needs>0;return T.jsxs("div",{className:`reactor cami-stage state-${t}${h?" hot":""}${e?" pulse":""}`,"data-testid":"reactor","data-cami-state":t,role:"img","aria-label":`Cami (${t}): ${r.needs} need you, ${r.ready} ready, ${r.builds_running} builds running`,children:[T.jsxs("svg",{className:"cami-rings",viewBox:"0 0 240 240","aria-hidden":"true",children:[T.jsx("defs",{children:T.jsxs("radialGradient",{id:"cami-core",cx:"50%",cy:"50%",r:"50%",children:[T.jsx("stop",{offset:"0%",stopColor:"#dc143c",stopOpacity:"0.32"}),T.jsx("stop",{offset:"58%",stopColor:"#5c0617",stopOpacity:"0.18"}),T.jsx("stop",{offset:"100%",stopColor:"#050203",stopOpacity:"0"})]})}),T.jsx("circle",{cx:"120",cy:"120",r:"108",fill:"url(#cami-core)"}),T.jsx("circle",{cx:"120",cy:"120",r:"114",className:"rr ring-outer spin slow",strokeDasharray:"3 7"}),T.jsx("circle",{cx:"120",cy:"120",r:"105",className:"rr ring-crimson spin rev",strokeDasharray:"70 26 14 26"}),T.jsx("circle",{cx:"120",cy:"120",r:"96",className:"rr ring-ember spin med",strokeDasharray:"110 48"}),T.jsx("circle",{cx:"120",cy:"120",r:"88",className:"rr ring-thin",strokeDasharray:"2 5"}),T.jsx("circle",{cx:"120",cy:"120",r:"92",className:"ripple ripple-1"}),T.jsx("circle",{cx:"120",cy:"120",r:"92",className:"ripple ripple-2"}),T.jsx("circle",{cx:"120",cy:"120",r:"92",className:"ripple ripple-3"})]}),T.jsx("div",{className:"cami-mount",ref:l,"data-testid":"cami-face"}),T.jsxs("div",{className:"cami-ring-counts",children:[T.jsxs("div",{className:"count-pill count-needs",title:"Needs you",children:[T.jsx(lc,{value:r.needs,testId:"count-needs"}),T.jsx("small",{children:"need you"})]}),T.jsxs("div",{className:"count-pill count-ready",title:"Ready to approve",children:[T.jsx(lc,{value:r.ready,testId:"count-ready"}),T.jsx("small",{children:"ready"})]}),T.jsxs("div",{className:"count-pill count-builds",title:"Builds running",children:[T.jsx(lc,{value:r.builds_running,testId:"count-builds"}),T.jsx("small",{children:"running"})]})]}),T.jsxs("div",{className:"cami-caption",children:[T.jsx("span",{className:"cami-name",children:"CAMI"}),T.jsx("span",{className:"cami-state-tag","data-testid":"cami-state",children:t})]})]})}const P3=12,N3={shield:"Shield AI",skydio:"Skydio",cobot:"Collaborative Robotics",anduril:"Anduril",astranis:"Astranis",whisker:"Whisker",rivian:"Rivian",gofundme:"GoFundMe",podium:"Podium",waymo:"Waymo",zoox:"Zoox",figma:"Figma",rippling:"Rippling",terrapower:"TerraPower",smartsheet:"Smartsheet",starfish:"Starfish Space",nvidia:"NVIDIA"};function ea(r,e=P3){const t=r.trim().split(/\s+/).filter(Boolean);return t.length<=e?t.join(" "):t.slice(0,e).join(" ").replace(/[,;:\-]+$/,"")+"…"}function Ff(r){return r&&r[0].toUpperCase()+r.slice(1)}function jg(r,e){const t=(r??"").trim();if(!t)return e?Ff(e.replace(/[:_]+/g," ").trim()):"Needs your decision";const s=t.match(/^Didn't go through:\s*([^:\n]+?):/i);if(s){const p=s[1].replace(/\s*[-–—]\s*/," — ").trim(),_=/by hand/i.test(t)?" — do it by hand?":" — submit failed";return ea(p+_)}const o=t.match(/^([a-z0-9_-]+):\s*(?:\1\s+)?is ready to deploy/i);if(o){const p=Ff(o[1]);return ea(p+" is ready to deploy — needs keys & approval")}let l=t.replace(/Screenshot:\s*\S+/gi,"").replace(/(?:\/[A-Za-z0-9._-]+){2,}/g,"").replace(/\b[A-Z][A-Z0-9_]{3,}\b/g,"").replace(/\b\d+\)\s*/g,"").replace(/\s+/g," ").trim();const u=l.match(/^([A-Za-z0-9_-]+):\s*\1\b/i);u&&(l=l.slice(u[1].length+1).trim());const h=(l.split(/(?<=[.?!])\s+/)[0]??l).replace(/[,;:\s]+$/,"");return ea(h||t)}function zd(r,e){const t=r.trim();if(!t)return"";const s=e.manual_apps??[];for(const l of s){if(l.id===t&&l.company)return l.role?l.company+" — "+l.role:l.company;const u=t.match(/[0-9a-f]{8}-[0-9a-f]{4}/i)?.[0];if(u&&l.url?.includes(u)&&l.company)return l.role?l.company+" — "+l.role:l.company}const o=e.threads?.[t]??"";if(o){const l=o.match(/filler:\s*([^\n]+)/i)?.[1]?.trim();if(l&&l.includes(" - ")&&!l.startsWith("tern "))return l.replace(/\s+-\s+/," — ");const u=o.match(/Didn't go through:\s*([^:\n]+)/i)?.[1]?.trim();if(u)return u.replace(/\s+-\s+/," — ");if(/Rivian/i.test(o))return"Rivian — Intern"}if(/^ab-/i.test(t)){const l=t.slice(3).split("-")[0]?.toLowerCase()??"";return N3[l]??(l?Ff(l):"Application")}return/^sim-/i.test(t)?"Application":/^c\d+$/i.test(t)?"Cold email":t.includes("_-_")||t.includes("_")?t.replace(/_-_/g," — ").replace(/_/g," ").replace(/\s+/g," ").trim():t}function L3(r,e,t=Date.now()){const s=(r.text??"").trim(),o=(r.id??"").trim();let l=zd(o,e),u=s.replace(/^\[[^\]]+\]\s*/,"");const f=u.match(/^([^:]{1,90}):\s*(.*)$/);if(f){const p=f[1].trim(),_=f[2].trim();/^(?:ab-|sim-|c\d+$)/i.test(p)||p===o||p===l?((!l||/^(?:ab-|sim-|c\d+$)/i.test(l))&&(l=zd(p,e)),u=_):!l&&!/^(?:karen|council|claude|filler)$/i.test(p)&&(l=p.replace(/_-_/g," — ").replace(/_/g," ").trim(),u=_)}u=u.replace(/^(?:karen|council|claude|filler):\s*/i,"");let h;if(/^Screenshot:\s*\//i.test(u))h="Form fill screenshot captured for review";else if(/^approved by Krishaan;\s*draft placed in Gmail/i.test(u))h="Approved — draft placed in Gmail";else if(/^asked Krishaan\s*\(q\d+\):/i.test(u)){const p=u.replace(/^asked Krishaan\s*\(q\d+\):\s*/i,"");h="Needs you: "+jg(p)}else if(/^approve:/i.test(u)){const p=u.replace(/^approve:\s*/i,"");h=ea("Approved — "+p,14)}else if(/^resume:/i.test(u)){const p=u.replace(/^resume:\s*/i,"");h=ea(p,14)}else{const p=u.replace(/Screenshot:\s*\S+/gi,"").replace(/(?:\/[A-Za-z0-9._-]+){2,}/g,"").replace(/\b(?:ab-[a-z0-9-]+|sim-[0-9a-f-]+)\b/gi,"").replace(/\s+/g," ").trim();h=ea(p||"Updated",14)}return(!l||/^(?:ab-|sim-)/i.test(l)||/^c\d+$/i.test(l))&&(l=zd(l||o,e)||"Activity"),/^(?:activity-\d+|a\d+)$/i.test(l)&&(l=""),{title:l,summary:h,relTime:Of(r.ts,t),rawText:s}}function Of(r,e=Date.now()){if(!r)return"";const t=r.trim();if(!t)return"";const s=/^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}/.test(t)?t.replace(/\s+/,"T"):t,o=Date.parse(s);if(Number.isNaN(o))return t;const l=Math.max(0,Math.floor((e-o)/1e3));if(l<60)return"just now";const u=Math.floor(l/60);if(u<60)return u+"m ago";const f=Math.floor(u/60);if(f<24)return f+"h ago";const h=Math.floor(f/24);return h<30?h+"d ago":new Date(o).toLocaleDateString([],{month:"short",day:"numeric"})}const D3=1800*1e3;function I3(r,e=Date.now()){const t=(r||"").trim(),s=Date.parse(/^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}/.test(t)?t.replace(/\s+/,"T"):t);return Number.isNaN(s)||e-s>D3}function $g(r,e){const t=Math.max(0,Number(r)||0),s=Number(e)||0;return s<=0?t>0?1:0:Math.min(t/s,1)}function U3(r,e,t){const s=2*Math.PI*t;return{circumference:s,offset:s*(1-$g(r,e))}}const F0={reach:3,target:4,safety:3};function O0(r){return Object.keys(F0).map(e=>{const t=Math.max(0,Number(r?.[e])||0),s=r?.goal?.[e],o=typeof s=="number"&&s>=0?s:F0[e];return{key:e,value:t,goal:o,label:`${t}/${o}`,frac:$g(t,o),over:t>o}})}const Ec=r=>`$${(Number(r)||0).toFixed(2)}`;function F3(r){return r.slice(0,-1).map((e,t)=>{const s=Number(e.count)||0,o=r[t+1];return{stage:e.stage??"?",next:o.stage??"?",count:s,stuck:Math.max(0,s-(Number(o.count)||0))}})}function wi(r){const{name:e,title:t,pulsing:s,accent:o="blue",children:l,extra:u,testId:f=`panel-${e}`}=r;return T.jsxs("section",{className:`panel panel-${e} accent-${o}${s?" pulse":""}`,"data-panel":e,"data-testid":f,"aria-label":t,children:[T.jsx("span",{className:"corner tl"}),T.jsx("span",{className:"corner tr"}),T.jsx("span",{className:"corner bl"}),T.jsx("span",{className:"corner br"}),T.jsxs("header",{className:"panel-head",children:[T.jsx("h2",{children:t}),u]}),T.jsx("div",{className:"panel-body",children:l})]})}const Mi=({children:r})=>T.jsx("p",{className:"empty",children:r});function qg({value:r,total:e,size:t=72,label:s,sub:o}){const{circumference:u,offset:f}=U3(r,e,30);return T.jsxs("svg",{className:"ring",width:t,height:t,viewBox:"0 0 72 72","aria-hidden":"true",children:[T.jsx("circle",{cx:"36",cy:"36",r:30,className:"ring-track"}),T.jsx("circle",{cx:"36",cy:"36",r:30,className:"ring-fill",strokeDasharray:u,strokeDashoffset:f,transform:"rotate(-90 36 36)"}),T.jsx("text",{x:"36",y:o?36:40,textAnchor:"middle",className:"ring-label",children:s}),o&&T.jsx("text",{x:"36",y:"48",textAnchor:"middle",className:"ring-sub",children:o})]})}function O3({plan:r=[],pulsing:e,open:t}){return T.jsx(wi,{name:"today",title:"Today plan",pulsing:e.has("today"),children:r.length===0?T.jsx(Mi,{children:"Nothing planned for today."}):T.jsx("ul",{className:"list panel-scroll",children:r.map((s,o)=>T.jsx("li",{children:T.jsxs("button",{className:`item${s.done?" done":""}`,"data-testid":`item-${s.id}`,onClick:()=>t({id:s.id??"",title:s.title??"Plan item",detail:s.detail}),children:[T.jsx("span",{className:"tick","aria-label":s.done?"done":"open",children:s.done?"✓":"○"}),T.jsx("span",{children:s.title})]})},s.id??o))})})}function k3(r){if(!r||r.median==null)return"—";const e=r.median>=48?`${(r.median/24).toFixed(1)}d`:`${r.median.toFixed(0)}h`,t=r.average!=null?r.average>=48?`${(r.average/24).toFixed(1)}d`:`${r.average.toFixed(0)}h`:"—";return`${e} med · ${t} avg`}function B3({week:r,metrics:e,pulsing:t}){const s=e?.apps_per_day??[],o=Math.max(1,...s.map(l=>Number(l.count)||0));return T.jsxs(wi,{name:"week",title:"This week",pulsing:t.has("week"),extra:T.jsxs("span",{className:"muted",children:["goal ",O0(r).map(l=>l.goal).join("/")]}),children:[T.jsx("div",{className:"gauges",children:O0(r).map(l=>T.jsxs("div",{className:`gauge${l.over?" over":""}${l.frac>=1?" met":""}`,"data-testid":`gauge-${l.key}`,children:[T.jsx(qg,{value:l.value,total:l.goal,label:l.label,size:56}),T.jsx("span",{className:"gauge-name",children:l.key})]},l.key))}),e&&T.jsxs("div",{className:"metrics-sub","data-testid":"app-velocity",children:[T.jsxs("div",{className:"metrics-kpis",children:[T.jsxs("span",{className:"kpi",children:[T.jsx("strong",{children:e.apps_today??0})," today"]}),T.jsxs("span",{className:"kpi",children:[T.jsx("strong",{children:e.apps_this_week??0})," / wk"]}),T.jsxs("span",{className:"kpi",title:"Time from found to submitted",children:[T.jsx("strong",{children:k3(e.found_to_submitted_hours)})," found→sub"]})]}),s.length>0&&T.jsx("div",{className:"sparkbars","aria-label":"Applications per day (last 7 days)",children:s.map(l=>T.jsxs("div",{className:"spark-col",title:`${l.date}: ${l.count} apps`,children:[T.jsx("span",{className:"spark-val",children:l.count}),T.jsx("span",{className:"spark-track",children:T.jsx("span",{className:"spark-fill",style:{height:`${Math.max(l.count?14:4,Math.round(l.count/o*100))}%`}})}),T.jsx("span",{className:"spark-day",children:l.date.slice(5)})]},l.date))})]})]})}function z3({builds:r=[],pulsing:e,open:t}){return T.jsx(wi,{name:"builds",title:"Builds",pulsing:e.has("builds"),extra:T.jsxs("span",{className:"muted",children:[r.length," projects · click ring for details"]}),children:r.length===0?T.jsx(Mi,{children:"No builds."}):T.jsx("ul",{className:"rings rings-compact","data-testid":"builds-row",children:r.map((s,o)=>T.jsx("li",{children:T.jsxs("button",{className:`build build-compact state-${s.state}`,"data-testid":`item-${s.id}`,title:`${s.name} (${s.state}) — ${s.phase??0}/${s.phases_total??0}`,onClick:()=>t({id:s.id??"",title:s.name??"Build",build:s}),children:[T.jsx(qg,{value:s.phase??0,total:s.phases_total??0,label:`${s.phase??0}/${s.phases_total??0}`,size:42}),T.jsx("span",{className:"build-name",children:s.name})]})},s.id??o))})})}function H3({ready:r=[],pulsing:e,open:t,run:s}){const[o,l]=xe.useState(!1),[u,f]=xe.useState(""),[h,p]=xe.useState(new Set),[_,y]=xe.useState({}),x=async M=>{l(!1),f(await s(`approve ${M}`))},E=async(M,w)=>{p(S=>new Set(S).add(M));const g=await s(`${w} ${M}`);f(g),p(S=>{const P=new Set(S);return P.delete(M),P}),g.startsWith("Error")||y(S=>({...S,[M]:w==="approve_item"?"approved":"skipped"}))};return T.jsxs(wi,{name:"ready",title:"Ready to approve",accent:"red",pulsing:e.has("ready"),children:[r.length===0?T.jsx(Mi,{children:"Nothing waiting for approval."}):T.jsx("ul",{className:"list panel-scroll",children:r.map((M,w)=>{const g=`${M.company??""}: ${M.title??""}`,S=M.id?_[M.id]:void 0;return T.jsxs("li",{className:`ready-row${S?" sent":""}`,"aria-label":S?`${g} (${S}, sent)`:void 0,children:[T.jsxs("button",{className:"item","data-testid":`item-${M.id}`,onClick:()=>t({id:M.id??"",title:g}),children:[T.jsx("span",{className:`tag tag-${M.kind}`,children:M.kind}),T.jsx("span",{children:M.title}),T.jsx("span",{className:"muted",children:M.company})]}),M.id&&T.jsxs("span",{className:"ready-row-actions",children:[T.jsx("button",{className:"btn btn-sm","data-testid":`approve-item-${M.id}`,"aria-label":`Approve ${g}`,disabled:h.has(M.id),onClick:()=>E(M.id,"approve_item"),children:"Approve"}),T.jsx("button",{className:"btn btn-sm","data-testid":`skip-item-${M.id}`,"aria-label":`Skip ${g}`,disabled:h.has(M.id),onClick:()=>E(M.id,"skip_item"),children:"Skip"})]})]},M.id??w)})}),T.jsxs("div",{className:"actions",children:[T.jsx("button",{className:"btn btn-sm","data-testid":"approve-apps",onClick:()=>x("apps"),children:"Approve apps"}),T.jsx("button",{className:"btn btn-sm","data-testid":"approve-emails",onClick:()=>x("emails"),children:"Approve emails"}),o?T.jsxs("span",{className:"confirm",role:"group","aria-label":"Confirm approve all",children:[T.jsx("span",{children:"Approve everything?"}),T.jsx("button",{className:"btn btn-sm btn-red","data-testid":"approve-confirm",onClick:()=>x("all"),children:"Yes, approve all"}),T.jsx("button",{className:"btn btn-sm","data-testid":"approve-cancel",onClick:()=>l(!1),children:"Cancel"})]}):T.jsx("button",{className:"btn btn-sm btn-red","data-testid":"approve-all",onClick:()=>l(!0),children:"Approve all"})]}),u&&T.jsx("p",{className:"result","data-testid":"ready-result",children:u})]})}function G3({need:r,open:e,run:t}){const[s,o]=xe.useState(""),[l,u]=xe.useState(""),[f,h]=xe.useState(!1),p=r.qid??"",_=jg(r.question,r.ref),y=async E=>{const M=E.trim();if(!M)return;const w=await t(`answer ${p} ${M}`);u(w),w.startsWith("Error")||o("")},x=E=>{E.key==="Enter"&&(E.preventDefault(),y(s))};return T.jsxs("li",{className:"need","data-testid":`need-${p}`,children:[T.jsxs("div",{className:"need-head",children:[T.jsx("button",{type:"button",className:"need-headline","data-testid":`item-${p}`,title:_,onClick:()=>e({id:p,title:_,detail:r.question}),children:_}),T.jsx("button",{type:"button",className:"btn-link","data-testid":`details-${p}`,"aria-expanded":f,onClick:()=>h(E=>!E),children:f?"hide":"details"})]}),f&&T.jsxs("div",{className:"need-details","data-testid":`details-body-${p}`,children:[T.jsx("p",{className:"need-full",children:r.question}),T.jsxs("button",{type:"button",className:"btn-link","data-testid":`open-thread-${p}`,onClick:()=>e({id:p,title:_,detail:r.question}),children:["Open thread (",p,")"]})]}),T.jsxs("div",{className:"quick-answers",role:"group","aria-label":`Quick answers for ${p}`,children:[T.jsx("button",{type:"button",className:"btn btn-xs","data-testid":`quick-yes-${p}`,onClick:()=>void y("Yes"),children:"Yes"}),T.jsx("button",{type:"button",className:"btn btn-xs","data-testid":`quick-no-${p}`,onClick:()=>void y("No"),children:"No"}),T.jsx("button",{type:"button",className:"btn btn-xs","data-testid":`quick-manual-${p}`,onClick:()=>void y("I'll do it by hand"),children:"I'll do it by hand"})]}),T.jsxs("div",{className:"answer",children:[T.jsx("input",{"aria-label":`Answer ${p}`,"data-testid":`answer-${p}`,value:s,placeholder:"Or type an answer…",onChange:E=>o(E.target.value),onKeyDown:x}),T.jsx("button",{className:"btn btn-xs","data-testid":`send-${p}`,onClick:()=>void y(s),children:"Send"})]}),l&&T.jsx("p",{className:"result",children:l})]})}function V3({needs:r=[],pulsing:e,open:t,run:s}){return T.jsx(wi,{name:"needs",title:"Needs you",accent:"red",pulsing:e.has("needs"),extra:r.length>0?T.jsxs("span",{className:"muted",children:[r.length," open"]}):void 0,children:r.length===0?T.jsx(Mi,{children:"Nothing needs you right now."}):T.jsx("ul",{className:"list panel-scroll",children:r.map((o,l)=>T.jsx(G3,{need:o,open:t,run:s},o.qid??l))})})}const W3=(r,e)=>(Date.parse((e.ts??"").replace(/\s+/,"T"))||0)-(Date.parse((r.ts??"").replace(/\s+/,"T"))||0);function X3({checks:r=[],activity:e=[],status:t,pulsing:s,open:o}){const[l,u]=xe.useState("activity"),f=[...e].sort(W3);return T.jsx(wi,{name:l==="activity"?"activity":"company",title:l==="activity"?"Activity log":"Company check",pulsing:s.has("activity")||s.has("company"),extra:T.jsxs("div",{className:"tab-bar",role:"tablist","aria-label":"Activity and company checks",children:[T.jsxs("button",{type:"button",role:"tab","aria-selected":l==="activity",className:`tab-btn${l==="activity"?" active":""}`,"data-testid":"tab-activity",onClick:()=>u("activity"),children:["Activity (",f.length,")"]}),T.jsxs("button",{type:"button",role:"tab","aria-selected":l==="company",className:`tab-btn${l==="company"?" active":""}`,"data-testid":"tab-company",onClick:()=>u("company"),children:["Company check (",r.length,")"]})]}),children:l==="activity"?f.length===0?T.jsx(Mi,{children:"No activity yet."}):T.jsx("ol",{className:"list log panel-scroll",children:f.map((h,p)=>{const _=L3(h,t);return T.jsx("li",{children:T.jsxs("button",{className:"item activity-item","data-testid":`item-${h.id}`,onClick:()=>o({id:h.id??"",title:_.title||"Activity",detail:_.rawText}),children:[T.jsx("time",{dateTime:h.ts,children:_.relTime||$3(h.ts)}),T.jsxs("span",{className:"activity-body",children:[_.title&&T.jsx("strong",{className:"activity-title",children:_.title}),T.jsx("span",{className:"activity-summary",children:_.summary})]})]})},h.id?`${h.id}-${p}`:p)})}):r.length===0?T.jsx(Mi,{children:"No company checks."}):T.jsx("ul",{className:"list panel-scroll",children:r.map((h,p)=>T.jsx("li",{children:T.jsxs("button",{className:"item","data-testid":`item-${h.id}`,onClick:()=>o({id:h.id??"",title:h.company??"Company",detail:h.note}),children:[T.jsx("span",{className:`verdict verdict-${h.verdict}`,children:h.verdict}),T.jsx("span",{children:h.company}),T.jsx("span",{className:"muted",children:h.note})]})},h.id??p))})})}function j3({items:r=[],pulsing:e,run:t,openUrl:s}){const[o,l]=xe.useState({}),[u,f]=xe.useState({}),h=(y,x)=>{const E=y.id??String(x);return!!(y.applied||o[E])},p=r.filter((y,x)=>!h(y,x)).length,_=async(y,x)=>{const E=y.id??String(x);if(!(!y.id||h(y,x)||u[E])){l(M=>({...M,[E]:!0})),f(M=>({...M,[E]:!0}));try{await t(`manual_applied ${y.id}`)}finally{f(M=>({...M,[E]:!1}))}}};return T.jsx(wi,{name:"manual",title:"Manual apps",pulsing:e.has("manual"),extra:T.jsxs("span",{className:"muted",children:[p," left"]}),children:r.length===0?T.jsx(Mi,{children:"No manual apps queued."}):T.jsx("ul",{className:"list manual-list panel-scroll",children:r.map((y,x)=>{const E=y.id??String(x),M=h(y,x);return T.jsxs("li",{className:`manual-row${M?" applied":""}`,"data-testid":`manual-row-${E}`,children:[T.jsx("button",{type:"button",className:`manual-tick${M?" checked":""}`,"data-testid":`tick-${E}`,"aria-pressed":M,"aria-label":`Mark ${y.company??"job"} applied`,disabled:M||!!u[E],onClick:()=>void _(y,x),children:M?"✓":""}),T.jsxs("a",{className:"manual-link","data-testid":`manual-link-${E}`,href:y.url||"#",target:"_blank",rel:"noopener noreferrer",onClick:w=>{w.preventDefault(),y.url&&s(y.url)},children:[T.jsxs("span",{className:"manual-meta",children:[y.num&&T.jsxs("span",{className:"manual-num",children:[y.num,"."]}),T.jsx("strong",{className:"manual-co",children:y.company}),y.site&&T.jsx("span",{className:"tag tag-site",children:y.site})]}),T.jsx("span",{className:"manual-role",children:y.role})]})]},E)})})})}function $3(r){const e=new Date((r??"").replace(/\s+/,"T"));return isNaN(e.getTime())?r??"":e.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}const q3=r=>(Number(r?.reach)||0)+(Number(r?.target)||0)+(Number(r?.safety)||0);function Y3({counts:r,week:e}){const t=[{key:"needs",label:"needs you",value:r.needs},{key:"ready",label:"ready",value:r.ready},{key:"applied",label:"applied this week",value:q3(e)}];return T.jsx("div",{className:"big-nums","data-testid":"home-stats",children:t.map(s=>T.jsxs("div",{className:`big-num big-${s.key}${s.key==="needs"&&s.value>0?" hot":""}`,children:[T.jsx(lc,{value:s.value,testId:`big-${s.key}`}),T.jsx("span",{className:"big-label",children:s.label})]},s.key))})}function K3({needs:r=[],pulsing:e,open:t,run:s}){const[o,l]=xe.useState(0),u=xe.useRef(null);xe.useEffect(()=>{const h=r.map(_=>_.qid??""),p=u.current?h.findIndex(_=>_&&!u.current.has(_)):-1;p>=0&&l(p),u.current=new Set(h)},[r]);const f=r.length?Math.min(o,r.length-1):0;return T.jsxs("div",{className:"top-need",children:[T.jsx(V3,{needs:r.slice(f,f+1),pulsing:e,open:t,run:s}),r.length>1&&T.jsxs("div",{className:"top-need-nav",children:[T.jsx("button",{type:"button",className:"btn btn-xs","data-testid":"need-prev",disabled:f===0,onClick:()=>l(f-1),children:"Previous"}),T.jsxs("span",{className:"muted","data-testid":"need-pos",children:[f+1," of ",r.length]}),T.jsx("button",{type:"button",className:"btn btn-xs","data-testid":"need-next",disabled:f>=r.length-1,onClick:()=>l(f+1),children:"Next"})]})]})}const Z3=["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];function J3({week:r,pulsing:e}){const t=(r?.per_day??[]).slice(0,7).map(o=>Number(o)||0),s=Math.max(1,...t);return T.jsx(wi,{name:"week",testId:"panel-per-day",title:"Apps per day",pulsing:e.has("week"),children:t.length===0?T.jsx(Mi,{children:"No per-day data in status.json yet."}):T.jsx("ol",{className:"per-day","data-testid":"per-day",children:t.map((o,l)=>T.jsxs("li",{className:"day",children:[T.jsx("span",{className:"day-bar",children:T.jsx("span",{className:"day-fill",style:{height:`${o/s*100}%`}})}),T.jsx("span",{className:"day-count",children:o}),T.jsx("span",{className:"day-name",children:Z3[l]})]},l))})})}function Q3({funnel:r=[],pulsing:e}){const t=F3(r);return T.jsx(wi,{name:"funnel",title:"Stuck by stage",pulsing:e.has("funnel"),children:t.length===0?T.jsx(Mi,{children:"No funnel data yet."}):T.jsx("ul",{className:"stuck","data-testid":"stuck",children:t.map(s=>T.jsxs("li",{className:"stuck-row",children:[T.jsx("span",{className:"stuck-count",children:s.stuck}),T.jsxs("span",{children:["at ",T.jsx("strong",{children:s.stage})," ",T.jsxs("span",{className:"muted",children:["(of ",s.count,", not yet ",s.next,")"]})]})]},s.stage))})})}const eE=r=>r instanceof HTMLElement&&(r.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(r.tagName));function tE({pages:r}){const e=xe.useRef(null),[t,s]=xe.useState(0),o=r.length,l=xe.useCallback(f=>{const h=Math.max(0,Math.min(o-1,f));s(h);const p=e.current;p?.scrollTo?.({left:h*p.clientWidth,behavior:"smooth"})},[o]);xe.useEffect(()=>{const f=h=>{h.defaultPrevented||h.metaKey||h.ctrlKey||h.altKey||eE(h.target)||document.querySelector(".overlay, .drawer")||(h.key==="ArrowRight"&&(h.preventDefault(),l(t+1)),h.key==="ArrowLeft"&&(h.preventDefault(),l(t-1)))};return window.addEventListener("keydown",f),()=>window.removeEventListener("keydown",f)},[t,l]);const u=()=>{const f=e.current;f&&f.clientWidth&&s(Math.round(f.scrollLeft/f.clientWidth))};return T.jsxs(T.Fragment,{children:[T.jsx("div",{className:"pager",ref:e,onScroll:u,"data-testid":"pager",children:r.map((f,h)=>T.jsx("section",{className:`page page-${f.id}`,"data-testid":`page-${f.id}`,"aria-label":f.label,"aria-roledescription":"page","data-active":h===t,children:T.jsx("div",{className:"page-inner",children:f.body})},f.id))}),T.jsxs("nav",{className:"dots","aria-label":"Pages","data-testid":"dots",children:[r.map((f,h)=>T.jsx("button",{type:"button",className:`dot-btn${h===t?" on":""}${f.hot?" hot":""}`,"data-page-btn":f.id,"aria-label":f.label,"aria-current":h===t?"page":void 0,title:f.label,onClick:()=>l(h)},f.id)),T.jsx("span",{className:"dots-label","data-testid":"page-label",children:r[t]?.label})]})]})}function nE({sel:r,thread:e,onClose:t}){xe.useEffect(()=>{const f=h=>{h.key==="Escape"&&t()};return window.addEventListener("keydown",f),()=>window.removeEventListener("keydown",f)},[t]);const s=r.build,o=s?.phases??[],l=o.length?o.reduce((f,h)=>f+(Number(h.cost)||0),0):s?.cost,u=e??"No thread for this item yet.";return T.jsxs("aside",{className:"drawer","data-testid":"drawer",role:"dialog","aria-label":r.title,children:[T.jsxs("header",{className:"drawer-head",children:[T.jsx("h2",{children:r.title}),T.jsx("button",{className:"btn icon",onClick:t,"aria-label":"Close","data-testid":"drawer-close",children:"×"})]}),r.detail&&T.jsx("p",{className:"detail","data-testid":"drawer-detail",children:r.detail}),s&&T.jsxs(T.Fragment,{children:[T.jsxs("table",{className:"phases","data-testid":"phases-table",children:[T.jsx("thead",{children:T.jsxs("tr",{children:[T.jsx("th",{children:"Phase"}),T.jsx("th",{children:"Engine"}),T.jsx("th",{children:"State"}),T.jsx("th",{children:"Cost"})]})}),T.jsx("tbody",{children:o.map((f,h)=>T.jsxs("tr",{className:`state-${f.state}`,children:[T.jsx("td",{children:f.title}),T.jsx("td",{children:f.engine}),T.jsx("td",{children:f.state}),T.jsx("td",{children:Ec(f.cost)})]},h))})]}),T.jsxs("p",{className:"total","data-testid":"total-cost",children:["Total cost: ",Ec(l)]})]}),T.jsx("h3",{children:"Thread"}),T.jsx("pre",{className:"thread-text","data-testid":"thread-text",children:u})]})}function iE({hint:r,result:e,onSubmit:t,onClose:s}){const[o,l]=xe.useState(""),u=xe.useRef(null);return xe.useEffect(()=>{u.current?.focus()},[]),T.jsx("div",{className:"overlay",onMouseDown:f=>{f.target===f.currentTarget&&s()},children:T.jsxs("div",{className:"command-bar","data-testid":"command-bar",role:"dialog","aria-label":"Command bar",children:[T.jsx("input",{ref:u,"data-testid":"command-input","aria-label":"Command",value:o,placeholder:"approve apps · answer q1 yes · or ask anything",onChange:f=>l(f.target.value),onKeyDown:f=>{f.key==="Escape"?(f.preventDefault(),s()):f.key==="Enter"&&o.trim()&&(f.preventDefault(),t(o),l(""))}}),r&&T.jsx("p",{className:"hint","data-testid":"command-hint",children:r}),e&&T.jsx("p",{className:"result","data-testid":"command-result",children:e})]})})}function rE({initial:r,onSave:e,onClose:t}){const[s,o]=xe.useState(r?.status_url??""),[l,u]=xe.useState(r?.ntfy_base??"https://ntfy.sh"),[f,h]=xe.useState(""),[p,_]=xe.useState(""),[y,x]=xe.useState(""),[E,M]=xe.useState(r?.cami_api_url??""),[w,g]=xe.useState(""),[S,P]=xe.useState(""),[O,D]=xe.useState(r?.voice??"nova"),[k,N]=xe.useState(r?.muted??!1),[v,C]=xe.useState(r?.wake_word??!1),[z,I]=xe.useState(r?.reduce_motion??!1),[j,te]=xe.useState(""),[V,se]=xe.useState(null),[ee,ue]=xe.useState(""),[$,Y]=xe.useState(null);xe.useEffect(()=>{yt.getHostedUiInfo().then(se).catch(()=>{})},[]);const K=async()=>{const G={status_url:s.trim(),ntfy_base:l.trim(),voice:O,muted:k,wake_word:v,reduce_motion:z,cami_api_url:E.trim()};f&&(G.ntfy_topic=f),p&&(G.password=p),y&&(G.openai_api_key=y),w&&(G.cami_api_password=w),S&&(G.github_token=S);try{await e(G),te("saved")}catch(Ie){te(`Error: ${String(Ie)}`)}finally{h(""),_(""),x(""),g(""),P("")}},J=async()=>{ue("Checking…");try{const G=await yt.checkUpdate();Y(G.available?G:null),ue(G.available?`Update v${G.version} available`:"Up to date")}catch(G){ue(`Update check: ${String(G)}`)}},U=async()=>{ue("Installing update…");try{await yt.installUpdate()}catch(G){ue(`Install failed: ${String(G)}`)}};return T.jsx("div",{className:"overlay",children:T.jsxs("form",{className:"settings","data-testid":"settings","aria-label":"Settings",autoComplete:"off",onSubmit:G=>{G.preventDefault(),K()},children:[T.jsx("h2",{children:"Cami Settings"}),T.jsxs("label",{children:["Status URL",T.jsx("input",{"data-testid":"set-status-url",value:s,onChange:G=>o(G.target.value),placeholder:"https://…/data/council/status.json"})]}),T.jsxs("label",{children:["ntfy base",T.jsx("input",{"data-testid":"set-ntfy-base",value:l,onChange:G=>u(G.target.value)})]}),T.jsxs("label",{children:["ntfy topic",T.jsx("input",{type:"password","data-testid":"set-ntfy-topic",value:f,onChange:G=>h(G.target.value),placeholder:r?.has_ntfy_topic?"saved (type to replace)":"not set"})]}),T.jsxs("label",{children:["Password",T.jsx("input",{type:"password","data-testid":"set-password",value:p,onChange:G=>_(G.target.value),placeholder:r?.has_password?"saved (type to replace)":"not set"})]}),T.jsxs("label",{children:["OpenAI API key (voice transcription & TTS)",T.jsx("input",{type:"password","data-testid":"set-openai-key",value:y,onChange:G=>x(G.target.value),placeholder:r?.has_openai_key?"saved or env set (type to replace)":"optional — uses macOS Speech Recognition"})]}),T.jsxs("label",{children:["Cami address (box API)",T.jsx("input",{"data-testid":"set-cami-url",value:E,onChange:G=>M(G.target.value),placeholder:"https://cami-box.tail12e81d.ts.net"})]}),T.jsxs("label",{children:["Cami password",T.jsx("input",{type:"password","data-testid":"set-cami-password",value:w,onChange:G=>g(G.target.value),placeholder:r?.has_cami_password?"saved (type to replace)":"not set"})]}),T.jsxs("label",{children:["GitHub update token (read-only, jarvis-hud)",T.jsx("input",{type:"password","data-testid":"set-github-token",value:S,onChange:G=>P(G.target.value),placeholder:r?.has_github_token?"saved (type to replace)":"needed for updates"})]}),T.jsxs("label",{children:["Cami voice (OpenAI TTS)",T.jsxs("select",{"data-testid":"set-voice",value:O,onChange:G=>D(G.target.value),children:[T.jsx("option",{value:"nova",children:"Nova (warm, default)"}),T.jsx("option",{value:"shimmer",children:"Shimmer (soft, bright)"}),T.jsx("option",{value:"coral",children:"Coral (expressive, calm)"})]})]}),T.jsxs("div",{className:"toggle-group",children:[T.jsxs("label",{className:"toggle-row",children:[T.jsx("input",{type:"checkbox","data-testid":"set-wake-word",checked:v,onChange:G=>C(G.target.checked)}),T.jsx("span",{children:'Old wake word setting (unused: the mic button on the voice panel controls "Hey Cami")'})]}),T.jsxs("label",{className:"toggle-row",children:[T.jsx("input",{type:"checkbox","data-testid":"set-reduce-motion",checked:z,onChange:G=>I(G.target.checked)}),T.jsx("span",{children:"Reduce motion (minimal animation & glow)"})]}),T.jsxs("label",{className:"toggle-row",children:[T.jsx("input",{type:"checkbox","data-testid":"set-muted",checked:k,onChange:G=>N(G.target.checked)}),T.jsx("span",{children:"Mute Cami voice output"})]})]}),T.jsxs("div",{className:"update-row",children:[T.jsxs("span",{className:"muted",children:["UI: ",V?.available?`hosted (${V.version??"cached"})`:"bundled v0.5.0"]}),T.jsx("button",{type:"button",className:"btn btn-xs","data-testid":"check-update",onClick:()=>void J(),children:"Check updates"}),$?.available&&T.jsxs("button",{type:"button",className:"btn btn-xs btn-red","data-testid":"install-update",onClick:()=>void U(),children:["Install v",$.version]})]}),ee&&T.jsx("p",{className:"result","data-testid":"update-msg",children:ee}),T.jsxs("div",{className:"actions",children:[T.jsx("button",{type:"submit",className:"btn","data-testid":"settings-save",children:"Save"}),t&&T.jsx("button",{type:"button",className:"btn",onClick:t,"data-testid":"settings-close",children:"Close"})]}),j&&T.jsx("p",{className:"result","data-testid":"settings-msg",children:j})]})})}const sE=4e3;async function aE(r,e=sE){const t=window.__CAMI_NATIVE__;if(t?.boxStatus)try{return(await t.boxStatus()).reachable===!0}catch{return!1}const s=(r||"").trim().replace(/\/+$/,"");if(!/^https?:\/\//i.test(s))return!1;const o=new AbortController,l=setTimeout(()=>o.abort(),e);try{return await fetch(`${s}/api/health`,{mode:"no-cors",cache:"no-store",signal:o.signal}),!0}catch{return!1}finally{clearTimeout(l)}}const Qa=({d:r})=>T.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:T.jsx("path",{d:r})}),oE="M11 5 6 9H2v6h4l5 4V5z",lE="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14",cE="m16 9 6 6m0-6-6 6",uE="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3zM19 10v2a7 7 0 0 1-14 0v-2M12 19v3",dE="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0",fE="M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15",hE="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1",k0=r=>r==="enabled"?"Push notifications ON":r==="needs-home-screen"?"Add to Home Screen in Safari to enable iOS push":"Enable push notifications";function pE({conn:r,generatedAt:e,camiState:t,muted:s,onToggleMute:o,onMic:l,onSettings:u,web:f,apiUrl:h}){const[,p]=xe.useState(0),[_,y]=xe.useState(null),[x,E]=xe.useState(""),M=xe.useCallback(()=>{aE(h).then(y)},[h]);xe.useEffect(()=>{M();const P=window.setInterval(()=>{p(O=>O+1),M()},3e4);return window.addEventListener("online",M),window.addEventListener("focus",M),()=>{window.clearInterval(P),window.removeEventListener("online",M),window.removeEventListener("focus",M)}},[M]);const w=window.__CAMI_NATIVE__,g=async()=>{let P;try{P=await w.tailscaleConnect()}catch(O){P=String(O)}E(P),window.setTimeout(()=>E(""),6e3),M()},S=I3(e);return T.jsxs("div",{className:"strip","data-testid":"status-strip",children:[T.jsx("span",{className:"brand",children:"CAMI"}),T.jsxs("span",{className:`conn conn-${r}`,"data-testid":"conn",children:[T.jsx("i",{className:"dot"}),r]}),S?T.jsxs("span",{className:"stale-warn","data-testid":"stale-warning",title:"status.json has not changed for over 30 minutes: the publisher on the box may be down, so these numbers can be out of date.",children:["⚠ data stale — last update ",e?Of(e):"never"]}):T.jsxs("span",{className:"muted","data-testid":"updated",children:["updated ",Of(e)]}),T.jsx("span",{className:`box-conn${_===!1?" box-down":""}`,"data-testid":"box-conn",title:"Cami box over Tailscale",children:_?"Tailscale/box: connected":_===!1?"Tailscale/box: not reachable":"Tailscale/box: checking…"}),T.jsx("span",{className:`state-pill state-${t}`,children:t}),T.jsx("span",{className:"spacer"}),f?T.jsxs(T.Fragment,{children:[T.jsx("button",{className:"btn btn-xs",onClick:f.onAsk,"aria-label":"Ask Cami or type a command","data-testid":"open-command",children:"Ask"}),T.jsx("button",{className:`btn icon${f.pushState==="enabled"?" btn-push-on":""}`,onClick:f.onEnablePush,"aria-label":k0(f.pushState),title:k0(f.pushState),"data-testid":"push-toggle",children:T.jsx(Qa,{d:dE})}),T.jsx("button",{className:"btn icon",onClick:f.onRefresh,"aria-label":"Refresh",title:"Refresh status","data-testid":"refresh",children:T.jsx(Qa,{d:fE})})]}):T.jsx("span",{className:"muted kbd",children:"⌘K"}),T.jsx("button",{className:`btn icon${s?" btn-muted":""}`,onClick:o,"aria-label":s?"Unmute Cami":"Mute Cami",title:s?"Unmute voice":"Mute voice","data-testid":"mute-toggle",children:T.jsx(Qa,{d:oE+(s?cE:lE)})}),T.jsx("button",{className:"btn icon",onClick:l,"aria-label":"Voice",title:"Talk to Cami (Option+Space)","data-testid":"mic",children:T.jsx(Qa,{d:uE})}),T.jsx("button",{className:"btn icon",onClick:u,"aria-label":"Settings",title:"Settings","data-testid":"open-settings",children:T.jsx(Qa,{d:hE})}),_===!1&&T.jsxs("div",{className:"box-tip","data-testid":"box-tip",role:"status",children:[T.jsx("span",{children:x||"Open Tailscale and connect, then check the box is online."}),w?.tailscaleConnect&&T.jsx("button",{className:"btn btn-xs",onClick:()=>void g(),"data-testid":"tailscale-connect",children:"Connect Tailscale"})]})]})}function mE({text:r,hint:e="Ask Cami with ⌘K or Option+Space."}){return T.jsxs("div",{className:"reply","data-testid":"reply-panel","aria-live":"polite",children:[T.jsx("span",{className:"reply-label",children:"CAMI"}),T.jsx("p",{"data-testid":"reply-text",children:r||e})]})}const gE=3e3,Kl=({label:r,children:e})=>T.jsxs("div",{className:"cami-field",children:[T.jsx("span",{className:"cami-label","data-label":r,children:r}),T.jsx("span",{className:"cami-value",children:e})]});function _E({t:r,onStop:e}){return T.jsxs("li",{className:"cami-card","data-testid":"cami-task-card",children:[T.jsxs("div",{className:"cami-card-head",children:[T.jsx("strong",{className:"cami-goal",children:r.goal}),T.jsx("button",{type:"button",className:"btn btn-xs btn-red","data-testid":"cami-stop",onClick:()=>e(r.id),children:"Stop"})]}),r.status&&r.status!=="running"&&T.jsx("span",{className:"tag cami-status",children:r.status}),T.jsx(Kl,{label:"Step",children:r.step||"-"}),T.jsx(Kl,{label:"Tool",children:r.tool||"-"}),T.jsx(Kl,{label:"Cost",children:Ec(r.cost)}),T.jsx(Kl,{label:"Log",children:T.jsx("ul",{className:"cami-log",children:(r.log??[]).slice(-3).map((t,s)=>T.jsx("li",{children:t},s))})})]})}function vE({data:r,error:e,onStop:t}){const s=r?.running??[],o=r?.history??[];return T.jsx(wi,{name:"tasks",title:"Cami tasks",pulsing:!1,testId:"cami-tasks-panel",children:T.jsxs("div",{className:"panel-scroll",children:[e&&T.jsx("p",{className:"result","data-testid":"cami-error",children:e}),s.length===0?T.jsx(Mi,{children:"Cami isn't working on anything."}):T.jsx("ul",{className:"list",children:s.map(l=>T.jsx(_E,{t:l,onStop:t},l.id))}),o.length>0&&T.jsxs(T.Fragment,{children:[T.jsx("h3",{className:"cami-sub",children:"History"}),T.jsx("ul",{className:"list cami-history",children:o.map(l=>T.jsxs("li",{className:"cami-history-row",children:[T.jsx("span",{className:"cami-goal",children:l.goal}),T.jsx("span",{className:"muted",children:l.status}),T.jsx("span",{className:"muted",children:Ec(l.cost)})]},l.id))})]})]})})}function xE({camiUrl:r,data:e,onTakeover:t,onHandback:s}){const o=e?.browser??null,[l,u]=xe.useState(null);return xe.useEffect(()=>{let f=!0;return r&&yt.camiLiveUrl&&yt.camiLiveUrl().then(h=>{f&&u(h)}),()=>{f=!1}},[r]),T.jsxs(wi,{name:"live",title:"Live browser",pulsing:!1,testId:"cami-live-panel",children:[T.jsx("p",{className:"cami-owner","data-testid":"cami-owner",children:o?`Browser: ${o.goal}`:"Browser: idle"}),T.jsxs("div",{className:"cami-live-controls",children:[T.jsx("span",{className:"muted","data-testid":"cami-mode",children:o?o.mode==="human"?"Mode: you're driving":"Mode: Cami is driving":"Mode: -"}),T.jsx("button",{type:"button",className:"btn btn-xs","data-testid":"cami-takeover",disabled:!o||o.mode==="human",onClick:t,children:"Take over"}),T.jsx("button",{type:"button",className:"btn btn-xs","data-testid":"cami-handback",disabled:!o||o.mode!=="human",onClick:s,children:"Hand back"})]}),r?T.jsx("iframe",{className:"cami-live","data-testid":"cami-live-frame",title:"Cami live browser",src:l||`${r}/live`,sandbox:"allow-scripts allow-same-origin allow-forms"}):T.jsx(Mi,{children:"Set the Cami address in Settings."})]})}function SE(){const[r,e]=xe.useState(null),[t,s]=xe.useState(""),o=xe.useCallback(async()=>{try{e(await yt.camiTasks()),s("")}catch(u){s(String(u))}},[]);xe.useEffect(()=>{o();const u=window.setInterval(()=>void o(),gE);return()=>window.clearInterval(u)},[o]);const l=xe.useCallback(async u=>{try{const f=await u;s(f.error??"")}catch(f){s(String(f))}await o()},[o]);return{data:r,error:t,act:l}}const yE=[{id:"gpt-4o-mini-realtime-preview",label:"Mini (fast)",fallback:"gpt-realtime-mini"},{id:"gpt-4o-realtime-preview",label:"Full",fallback:"gpt-realtime"}],ME="gpt-4o-mini-realtime-preview",EE=[{id:"marin",label:"Marin"},{id:"coral",label:"Coral"},{id:"shimmer",label:"Shimmer"}],wE="marin",TE=2e4,Pr={models:yE,default_model:ME,voices:EE,default_voice:wE,silence_ms:TE};function AE(r){const e=r.silenceMs??Pr.silence_ms,t=r.setTimeout??((w,g)=>setTimeout(w,g)),s=r.clearTimeout??(w=>clearTimeout(w));let o="off",l=null,u=null,f=0;const h=w=>r.onError?.(String(w instanceof Error?w.message:w).replace(/^Error:\s*/i,"")),p=w=>{o=w,r.onMode(w)},_=()=>{u!==null&&(s(u),u=null)},y=()=>{_(),u=t(E,e)},x=()=>{p("standby"),r.wakeStart().catch(h)};function E(){o==="conversation"&&(_(),l?.close(),l=null,x())}async function M(){if(o!=="standby")return;const w=++f;p("connecting"),await r.wakeStop().catch(()=>{});try{const g=await r.startSession();if(w!==f){g.close();return}l=g,p("conversation"),y()}catch(g){if(w!==f)return;h(g),x()}}return{get mode(){return o},get session(){return l},start(){o==="off"&&x()},wake(){M()},talkNow(){M()},activity(){o==="conversation"&&y()},hangUp:E,setMicOff(w){if(!w){o==="off"&&x();return}o!=="off"&&(f++,_(),l?.close(),l=null,p("off"),r.wakeStop().catch(h))}}}const RE="https://api.openai.com/v1/realtime/calls",B0=4e3,Hd=r=>r.length>B0?r.slice(0,B0)+"...(cut)":r,z0=r=>r instanceof Error?r.message:typeof r=="string"?r:"unknown error";function bE(r){return async(e,t)=>{if(e==="status"){const s=await r.getStatus();if(!s)return"Status is not loaded yet.";const o=s.status,l=typeof t.panel=="string"?t.panel:"all",u={today:{plan:o.today?.plan,week:o.week,funnel:o.funnel},needs:o.needs,ready:o.ready,builds:o.builds,activity:o.activity?.slice(0,15)},f=l in u?{counts:s.counts,[l]:u[l]}:{generated_at:o.generated_at,counts:s.counts,...u,builds:o.builds?.map(({phases:h,...p})=>p)};return Hd(JSON.stringify(f))}if(e==="act"){const s=typeof t.text=="string"?t.text.trim():"";if(!s)return"Error: act needs a text command.";const o=await r.camiAct(s);return eg(o.action)&&await r.openTarget(o.action),Hd(JSON.stringify({say:o.say,needs_approval:o.needs_approval,task_id:o.task_id}))}if(e==="task_status"){const s=await r.camiTasks(),o=typeof t.id=="string"&&t.id?t.id:null,l=u=>o?u.filter(f=>f.id===o):u;return Hd(JSON.stringify({running:l(s.running).map(u=>({id:u.id,goal:u.goal,step:u.step,tool:u.tool,cost:u.cost,status:u.status,needs_approval:u.needs_approval})),history:l(s.history).slice(0,3).map(u=>({id:u.id,goal:u.goal,status:u.status,cost:u.cost}))}))}return`Error: unknown tool ${e}.`}}async function CE(r,e={}){const t=e.ipc??yt,s=e.fetch??fetch.bind(globalThis),o=r.tools??bE(t);let l="";const u=N=>(l?N.split(l).join("[key]"):N).slice(0,200);let f="connecting";const h=N=>{N!==f&&(f=N,r.onState?.(N))};r.onState?.(f);let p=null,_=null,y=null,x=null,E=!1,M=!1,w=!1,g=null;const S=N=>{y?.readyState==="open"&&y.send(JSON.stringify(N))},P=()=>{if(!E){E=!0,p?.getTracks().forEach(N=>N.stop());try{y?.close()}catch{}try{_?.close()}catch{}x&&(x.srcObject=null),h("closed")}},O=()=>{g!==null&&(r.onLatency?.(Math.max(0,Math.round(performance.now()-g))),g=null)},D=async(N,v,C)=>{let z,I;try{I=C?JSON.parse(C):{}}catch{I=void 0}if(!I||typeof I!="object"||Array.isArray(I))z=`Error: arguments for ${v} were not valid JSON.`;else try{z=await o(v,I)}catch(j){z=`Error: ${v} failed: ${u(z0(j))}`}E||(S({type:"conversation.item.create",item:{type:"function_call_output",call_id:N,output:z}}),S({type:"response.create"}))},k=N=>{let v;try{v=JSON.parse(N)}catch{return}switch(v.type){case"input_audio_buffer.speech_started":r.onActivity?.(),M&&S({type:"response.cancel"}),(M||w)&&S({type:"output_audio_buffer.clear"}),M=w=!1,g=null,h("listening");break;case"input_audio_buffer.speech_stopped":r.onActivity?.(),g=performance.now(),h("thinking");break;case"response.created":M=!0,w||h("thinking");break;case"output_audio_buffer.started":r.onActivity?.(),w=!0,O(),h("speaking");break;case"output_audio_buffer.stopped":case"output_audio_buffer.cleared":r.onActivity?.(),w=!1,M||h("listening");break;case"response.output_audio_transcript.delta":O();break;case"response.output_audio_transcript.done":typeof v.transcript=="string"&&v.transcript.trim()&&r.onTranscript?.("cami",v.transcript.trim());break;case"conversation.item.input_audio_transcription.completed":typeof v.transcript=="string"&&v.transcript.trim()&&r.onTranscript?.("user",v.transcript.trim());break;case"response.function_call_arguments.done":D(String(v.call_id??""),String(v.name??""),typeof v.arguments=="string"?v.arguments:"");break;case"response.done":M=!1,w||h("listening");break;case"error":{const C=v.error;if(C?.code==="response_cancel_not_active")break;r.onError?.(u(typeof C?.message=="string"?C.message:"Voice error."));break}}};try{const N=await t.realtimeSession(r.model,r.voice);l=N.client_secret,r.onModel?.(N.model);const v=e.getUserMedia??(j=>navigator.mediaDevices.getUserMedia(j));try{p=await v({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0}})}catch{throw new Error("I can't use the microphone. Check mic permission.")}_=(e.createPeer??(()=>new RTCPeerConnection))(),x=(e.createAudio??(()=>document.createElement("audio")))(),x.autoplay=!0;const C=x;_.ontrack=j=>{C.srcObject=j.streams[0]??new MediaStream([j.track])};for(const j of p.getAudioTracks())_.addTrack(j,p);y=_.createDataChannel("oai-events"),y.onmessage=j=>k(typeof j.data=="string"?j.data:""),y.onclose=()=>{E||(r.onError?.("Voice connection closed."),P())};const z=await _.createOffer();await _.setLocalDescription(z);const I=await s(RE,{method:"POST",body:z.sdp,headers:{Authorization:`Bearer ${l}`,"Content-Type":"application/sdp"}});if(!I.ok)throw new Error(`OpenAI refused the voice call (HTTP ${I.status}).`);await _.setRemoteDescription({type:"answer",sdp:await I.text()}),h("listening")}catch(N){const v=u(`Voice didn't start: ${z0(N)}`);throw P(),r.onError?.(v),new Error(v)}return{close:P,notify(N){S({type:"conversation.item.create",item:{type:"message",role:"system",content:[{type:"input_text",text:`Task update: ${N}. Tell Krishaan briefly.`}]}}),S({type:"response.create"})},setMuted(N){p?.getAudioTracks().forEach(v=>{v.enabled=!N})}}}const PE=5e3,$s={micOff:"cami.micOff",model:"cami.model",voice:"cami.voice"},NE={off:"Mic off",standby:'Waiting for "Hey Cami"',connecting:"Connecting",listening:"Listening",thinking:"Thinking",speaking:"Speaking"},H0=(r,e,t)=>{const s=localStorage.getItem(r);return s&&e.includes(s)?s:t};function LE(){const[r,e]=xe.useState("off"),[t,s]=xe.useState("listening"),[o,l]=xe.useState(()=>localStorage.getItem($s.micOff)==="1"),[u,f]=xe.useState(()=>H0($s.model,Pr.models.map(z=>z.id),Pr.default_model)),[h,p]=xe.useState(()=>H0($s.voice,Pr.voices.map(z=>z.id),Pr.default_voice)),[_,y]=xe.useState(""),[x,E]=xe.useState(""),[M,w]=xe.useState(null),[g,S]=xe.useState(""),P=xe.useRef({model:u,voice:h});P.current={model:u,voice:h};const O=xe.useRef(null);if(!O.current){const z=AE({startSession:()=>(S(""),s("listening"),CE({...P.current,onState:I=>I==="closed"?z.hangUp():I!=="connecting"&&s(I),onTranscript:(I,j)=>E(`${I==="user"?"You":"Cami"}: ${j}`),onActivity:()=>z.activity(),onLatency:w,onModel:y,onError:S})),wakeStart:()=>yt.wakeStart(),wakeStop:()=>yt.wakeStop(),onMode:e,onError:S});O.current=z}const D=O.current;xe.useEffect(()=>{o||D.start();const z=[yt.on("wake",()=>D.wake()),yt.on("wake-error",I=>S(I.message))];return()=>{D.setMicOff(!0),z.forEach(I=>void I.then(j=>j()))}},[D]),xe.useEffect(()=>{if(r!=="conversation")return;let z=null;const I=async()=>{try{const te=await yt.camiTasks();if(z){const V=[...te.running,...te.history];for(const[se,ee]of z){const ue=V.find($=>$.id===se);ue?.status&&ue.status!=="running"&&D.session?.notify(`${ee} is ${ue.status}`)}}z=new Map(te.running.filter(V=>(V.status??"running")==="running").map(V=>[V.id,V.goal]))}catch{}};I();const j=window.setInterval(()=>void I(),PE);return()=>window.clearInterval(j)},[r,D]);const k=()=>{const z=!o;l(z),localStorage.setItem($s.micOff,z?"1":"0"),D.setMicOff(z)},N=(z,I,j)=>{j(I),localStorage.setItem(z,I)},v=r==="conversation"?t:r,C=u!==Pr.models[0].id;return T.jsxs("section",{className:"voice","data-testid":"voice-panel","aria-label":"Voice",children:[T.jsxs("div",{className:"voice-row",children:[T.jsxs("span",{className:`voice-indicator voice-${v}`,"data-testid":"voice-indicator","data-mode":v,role:"status","aria-live":"polite",children:[T.jsx("i",{className:"voice-dot","aria-hidden":"true"}),NE[v]]}),T.jsx("span",{className:"spacer"}),T.jsx("button",{type:"button",className:"btn btn-xs","data-testid":"talk",disabled:r!=="standby",onClick:()=>D.talkNow(),title:"Talk without the wake word",children:"Talk"}),T.jsx("button",{type:"button",className:`btn btn-xs${o?" btn-muted":""}`,"data-testid":"mic-toggle","aria-pressed":!o,"aria-label":o?"Turn mic on":"Turn mic off",onClick:k,children:o?"Mic off":"Mic on"})]}),T.jsxs("div",{className:"voice-row",children:[T.jsx("button",{type:"button",className:"btn btn-xs","data-testid":"model-toggle","aria-label":`Model: ${C?"Full":"Mini"}, switch`,onClick:()=>N($s.model,Pr.models[C?0:1].id,f),children:C?"Full":"Mini"}),T.jsxs("label",{className:"voice-pick",children:[T.jsx("span",{className:"muted",children:"Voice"}),T.jsx("select",{"data-testid":"voice-picker",value:h,onChange:z=>N($s.voice,z.target.value,p),children:Pr.voices.map(z=>T.jsx("option",{value:z.id,children:z.label},z.id))})]}),_&&T.jsx("small",{className:"muted","data-testid":"voice-model",children:_}),M!==null&&T.jsxs("small",{className:"muted","data-testid":"voice-latency",children:["first audio ",Math.round(M)," ms"]})]}),x&&T.jsx("p",{className:"voice-line","data-testid":"voice-line",children:x}),g&&T.jsx("p",{className:"result","data-testid":"voice-error",children:g})]})}const DE={needs:0,ready:0,builds_running:0},IE=2e4,UE="Cami didn't answer: box offline?",FE=r=>!r||!r.status_url||!r.has_password||!r.has_ntfy_topic,qs=yt===yt;function OE({onUnlocked:r}){const[e,t]=xe.useState(""),[s,o]=xe.useState(!0),[l,u]=xe.useState(!1),[f,h]=xe.useState(Wd()),p=async _=>{if(_.preventDefault(),!!e.trim()){u(!0),h("");try{q0(e,s);const y=await Zs(e);r(y)}catch{Bv(),h(Wd()||"Wrong password — couldn't decrypt Cami HUD.")}finally{u(!1)}}};return T.jsx("div",{className:"unlock-wrap",children:T.jsxs("form",{className:"unlock-card",onSubmit:_=>void p(_),children:[T.jsx("div",{className:"unlock-brand",children:"CAMI HUD"}),T.jsx("p",{className:"unlock-sub",children:"Karen & approvals console. Enter your dashboard password to decrypt."}),T.jsx("input",{className:"unlock-input",type:"password",autoComplete:"current-password",placeholder:"Dashboard password",value:e,onChange:_=>t(_.target.value),autoFocus:!0}),T.jsxs("label",{className:"unlock-remember",children:[T.jsx("input",{type:"checkbox",checked:s,onChange:_=>o(_.target.checked)}),T.jsx("span",{children:"Remember on this device"})]}),f&&T.jsx("p",{className:"unlock-err",children:f}),T.jsx("button",{className:"btn unlock-btn",type:"submit",disabled:l||!e.trim(),children:l?"Decrypting…":"Unlock Cami"})]})})}function kE(){const[r,e]=xe.useState(null),[t,s]=xe.useState("connecting"),[o,l]=xe.useState(null),[u,f]=xe.useState(!1),[h,p]=xe.useState(null),[_,y]=xe.useState(null),[x,E]=xe.useState(""),[M,w]=xe.useState("idle"),{pulsing:g,pulse:S}=Zv(),P=SE(),[O,D]=xe.useState(null),[k,N]=xe.useState(!1),[v,C]=xe.useState(""),[z,I]=xe.useState(()=>qs&&!ta()),[j,te]=xe.useState("prompt"),V=xe.useRef(0),se=xe.useRef(null);se.current=o;const ee=xe.useRef(null),ue=xe.useRef(null);ue.current||(ue.current=new ex(yt,V,Ce=>{w(we=>Ce?"speaking":we==="speaking"?"idle":we)}));const $=xe.useCallback(async Ce=>{try{const we=await yt.runCommand(Ce),tt=we.kind==="ask"||we.kind==="cami";tt&&(w("thinking"),ee.current!==null&&window.clearTimeout(ee.current),ee.current=window.setTimeout(()=>{ee.current=null,w(Xe=>Xe!=="thinking"?Xe:(E(UE),"idle"))},IE));const pt=tt?we.body_preview.replace(/^(ask|cami)\s+/,""):we.body_preview;return tt?`Asked Cami: ${pt}`:`Sent: ${pt}`}catch(we){return w("idle"),`Error: ${String(we)}`}},[]),Y=xe.useCallback(async Ce=>{y(tt=>({hint:tt?.hint,result:"…"}));const we=await $(Ce);y(tt=>tt?{...tt,result:we}:{result:we})},[$]),K=xe.useCallback(()=>{ue.current?.stop(),Jv({onFinal:we=>{y({result:`heard: ${we}`}),Y(we)},onError:we=>{w("idle"),y({hint:we})},onEnd:()=>{w(we=>we==="listening"?"idle":we)}})?(w("listening"),y({hint:"Listening… (press mic again to stop)"})):(w("idle"),y({hint:Q0}))},[Y]),J=xe.useCallback(async()=>{const Ce=!(se.current?.muted??!1);Ce&&ue.current?.stop(),l(we=>we&&{...we,muted:Ce});try{await yt.saveSettings({muted:Ce}),l(await yt.getSettings())}catch{}},[]);xe.useEffect(()=>{let Ce=!0;const we=ue.current,tt=[yt.on("status",Xe=>{e(Xe),I(!1),S(Xe.changed??[])}),yt.on("reply",Xe=>{ee.current!==null&&(window.clearTimeout(ee.current),ee.current=null);const ct=tx(Xe.text);E(ct?ct.show||ct.say:Xe.text),w("idle"),ct&&eg(ct.action)&&yt.openTarget(ct.action).catch(Vt=>E(`Couldn't open that: ${String(Vt)}`));const Et=se.current;we.playReply(ct?ct.say:Xe.text,{muted:Et?.muted??!1,voice:Et?.voice??"nova"})}),yt.on("conn",Xe=>s(Xe.state)),yt.on("voice-start",()=>K())],pt=()=>K();return window.addEventListener("cami:talk",pt),Promise.all([yt.getStatus().catch(()=>null),yt.getSettings().catch(()=>null)]).then(([Xe,ct])=>{Ce&&(Xe&&e(Xe),l(ct),qs?!Xe&&(!ta()||Wd())&&I(!0):!Xe&&FE(ct)&&f(!0))}),()=>{Ce=!1,window.removeEventListener("cami:talk",pt),we.stop(),ee.current!==null&&window.clearTimeout(ee.current),tt.forEach(Xe=>void Xe.then(ct=>ct()))}},[S,K]),xe.useEffect(()=>{const Ce=we=>{(we.metaKey||we.ctrlKey)&&we.key.toLowerCase()==="k"&&(we.preventDefault(),y(tt=>tt??{}))};return window.addEventListener("keydown",Ce),()=>window.removeEventListener("keydown",Ce)},[]),xe.useEffect(()=>{yt.checkUpdate().then(Ce=>{Ce.available&&D(Ce)}).catch(Ce=>console.warn("update check:",Ce))},[]);const U=async()=>{N(!0),C("Downloading and installing… Cami will restart.");try{await yt.installUpdate(),C("No update was installed.")}catch(Ce){C(`Install failed: ${String(Ce)}`)}N(!1)};xe.useEffect(()=>{qs&&bm().then(te)},[]);const G=async()=>{const Ce=await Yv();te(Ce.state),E(Ce.message)},Ie=async Ce=>{await yt.saveSettings(Ce),l(await yt.getSettings())},H=r?.status??{},de=r?.counts??DE,ge=xe.useCallback(()=>p(null),[]);if(z)return T.jsx(OE,{onUnlocked:Ce=>{e(Ce),I(!1),yt.getSettings().then(l),bm().then(te)}});const Ae=["needs","ready","builds"].some(Ce=>g.has(Ce)),_e=o?.reduce_motion??!1,Ge=o?.muted??!1;return T.jsxs("div",{className:`hud${qs?" hud-web":""}${_e?" reduce-motion":""}`,children:[T.jsx(pE,{conn:t,generatedAt:H.generated_at,camiState:M,muted:Ge,onToggleMute:()=>void J(),onMic:K,onSettings:()=>f(!0),apiUrl:o?.cami_api_url,web:qs?{pushState:j,onEnablePush:()=>void G(),onRefresh:()=>void Zs().catch(()=>{}),onAsk:()=>y(Ce=>Ce??{})}:void 0}),O&&T.jsxs("div",{className:"update-banner",role:"status","data-testid":"update-banner",children:[T.jsx("span",{children:O.version?`v${O.version} is ready`:"A new version is ready"}),T.jsx("button",{type:"button",className:"btn btn-xs btn-red","data-testid":"update-banner-install",disabled:k,onClick:()=>void U(),children:"Update available — Install & Restart"}),v&&T.jsx("span",{className:"result","data-testid":"update-banner-msg",children:v})]}),T.jsx(tE,{pages:[{id:"home",label:"Home",hot:Ae,body:T.jsxs(T.Fragment,{children:[T.jsx(C3,{counts:de,pulsing:Ae,state:M,audioLevelRef:V,reduceMotion:_e}),T.jsx(Y3,{counts:de,week:H.week}),T.jsx(K3,{needs:H.needs,pulsing:g,open:p,run:$}),T.jsx(LE,{})]})},{id:"approve",label:"Approve",hot:g.has("ready"),body:T.jsx(H3,{ready:H.ready,pulsing:g,open:p,run:$})},{id:"apps",label:"Applications",hot:["week","funnel","manual"].some(Ce=>g.has(Ce)),body:T.jsxs(T.Fragment,{children:[T.jsx(B3,{week:H.week,metrics:H.app_metrics,pulsing:g}),!H.app_metrics&&T.jsx(J3,{week:H.week,pulsing:g}),T.jsx(Q3,{funnel:H.funnel,pulsing:g}),T.jsx(j3,{items:H.manual_apps,pulsing:g,run:$,openUrl:yt.openUrl})]})},{id:"builds",label:"Builds",hot:g.has("builds"),body:T.jsx(z3,{builds:H.builds,pulsing:g,open:p})},{id:"activity",label:"Activity",hot:["today","activity","company"].some(Ce=>g.has(Ce)),body:T.jsxs(T.Fragment,{children:[T.jsx(O3,{plan:H.today?.plan,pulsing:g,open:p}),T.jsx(vE,{data:P.data,error:P.error,onStop:Ce=>void P.act(yt.camiStop(Ce))}),T.jsx(X3,{checks:H.company_check,activity:H.activity,status:H,pulsing:g,open:p})]})},{id:"live",label:"Live browser",body:T.jsx(xE,{camiUrl:o?.cami_api_url,data:P.data,onTakeover:()=>void P.act(yt.camiTakeover()),onHandback:()=>void P.act(yt.camiHandback())})}]}),T.jsx(mE,{text:x,hint:qs?"Tap Ask or the mic to talk to Cami.":void 0}),h&&T.jsx(nE,{sel:h,thread:H.threads?.[h.id],onClose:ge}),_&&T.jsx(iE,{hint:_.hint,result:_.result,onSubmit:Ce=>void Y(Ce),onClose:()=>y(null)}),u&&T.jsx(rE,{initial:o,onSave:Ie,onClose:()=>f(!1)})]})}class BE extends xe.Component{state={error:""};static getDerivedStateFromError(e){return{error:String(e)}}render(){return this.state.error?T.jsx("div",{className:"unlock-wrap",children:T.jsxs("div",{className:"unlock-card",children:[T.jsx("div",{className:"unlock-brand",children:"CAMI HUD"}),T.jsxs("p",{className:"unlock-err",children:["Something went wrong: ",this.state.error]}),T.jsx("button",{className:"btn unlock-btn",onClick:()=>window.location.reload(),children:"Reload"})]})}):this.props.children}}"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});const G0=document.getElementById("root");G0&&Uv.createRoot(G0).render(T.jsx(xe.StrictMode,{children:T.jsx(BE,{children:T.jsx(kE,{})})}));
