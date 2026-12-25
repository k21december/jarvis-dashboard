(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();var Ju={exports:{}},Va={},Qu={exports:{}},St={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var om;function uv(){if(om)return St;om=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),y=Symbol.iterator;function _(I){return I===null||typeof I!="object"?null:(I=y&&I[y]||I["@@iterator"],typeof I=="function"?I:null)}var M={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,T={};function v(I,J,De){this.props=I,this.context=J,this.refs=T,this.updater=De||M}v.prototype.isReactComponent={},v.prototype.setState=function(I,J){if(typeof I!="object"&&typeof I!="function"&&I!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,I,J,"setState")},v.prototype.forceUpdate=function(I){this.updater.enqueueForceUpdate(this,I,"forceUpdate")};function S(){}S.prototype=v.prototype;function P(I,J,De){this.props=I,this.context=J,this.refs=T,this.updater=De||M}var B=P.prototype=new S;B.constructor=P,E(B,v.prototype),B.isPureReactComponent=!0;var D=Array.isArray,F=Object.prototype.hasOwnProperty,L={current:null},x={key:!0,ref:!0,__self:!0,__source:!0};function b(I,J,De){var W,ue={},he=null,Ee=null;if(J!=null)for(W in J.ref!==void 0&&(Ee=J.ref),J.key!==void 0&&(he=""+J.key),J)F.call(J,W)&&!x.hasOwnProperty(W)&&(ue[W]=J[W]);var _e=arguments.length-2;if(_e===1)ue.children=De;else if(1<_e){for(var He=Array(_e),ut=0;ut<_e;ut++)He[ut]=arguments[ut+2];ue.children=He}if(I&&I.defaultProps)for(W in _e=I.defaultProps,_e)ue[W]===void 0&&(ue[W]=_e[W]);return{$$typeof:s,type:I,key:he,ref:Ee,props:ue,_owner:L.current}}function K(I,J){return{$$typeof:s,type:I.type,key:J,ref:I.ref,props:I.props,_owner:I._owner}}function k(I){return typeof I=="object"&&I!==null&&I.$$typeof===s}function Z(I){var J={"=":"=0",":":"=2"};return"$"+I.replace(/[=:]/g,function(De){return J[De]})}var te=/\/+/g;function V(I,J){return typeof I=="object"&&I!==null&&I.key!=null?Z(""+I.key):J.toString(36)}function se(I,J,De,W,ue){var he=typeof I;(he==="undefined"||he==="boolean")&&(I=null);var Ee=!1;if(I===null)Ee=!0;else switch(he){case"string":case"number":Ee=!0;break;case"object":switch(I.$$typeof){case s:case e:Ee=!0}}if(Ee)return Ee=I,ue=ue(Ee),I=W===""?"."+V(Ee,0):W,D(ue)?(De="",I!=null&&(De=I.replace(te,"$&/")+"/"),se(ue,J,De,"",function(ut){return ut})):ue!=null&&(k(ue)&&(ue=K(ue,De+(!ue.key||Ee&&Ee.key===ue.key?"":(""+ue.key).replace(te,"$&/")+"/")+I)),J.push(ue)),1;if(Ee=0,W=W===""?".":W+":",D(I))for(var _e=0;_e<I.length;_e++){he=I[_e];var He=W+V(he,_e);Ee+=se(he,J,De,He,ue)}else if(He=_(I),typeof He=="function")for(I=He.call(I),_e=0;!(he=I.next()).done;)he=he.value,He=W+V(he,_e++),Ee+=se(he,J,De,He,ue);else if(he==="object")throw J=String(I),Error("Objects are not valid as a React child (found: "+(J==="[object Object]"?"object with keys {"+Object.keys(I).join(", ")+"}":J)+"). If you meant to render a collection of children, use an array instead.");return Ee}function ee(I,J,De){if(I==null)return I;var W=[],ue=0;return se(I,W,"","",function(he){return J.call(De,he,ue++)}),W}function de(I){if(I._status===-1){var J=I._result;J=J(),J.then(function(De){(I._status===0||I._status===-1)&&(I._status=1,I._result=De)},function(De){(I._status===0||I._status===-1)&&(I._status=2,I._result=De)}),I._status===-1&&(I._status=0,I._result=J)}if(I._status===1)return I._result.default;throw I._result}var X={current:null},$={transition:null},Y={ReactCurrentDispatcher:X,ReactCurrentBatchConfig:$,ReactCurrentOwner:L};function z(){throw Error("act(...) is not supported in production builds of React.")}return St.Children={map:ee,forEach:function(I,J,De){ee(I,function(){J.apply(this,arguments)},De)},count:function(I){var J=0;return ee(I,function(){J++}),J},toArray:function(I){return ee(I,function(J){return J})||[]},only:function(I){if(!k(I))throw Error("React.Children.only expected to receive a single React element child.");return I}},St.Component=v,St.Fragment=t,St.Profiler=o,St.PureComponent=P,St.StrictMode=r,St.Suspense=h,St.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Y,St.act=z,St.cloneElement=function(I,J,De){if(I==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+I+".");var W=E({},I.props),ue=I.key,he=I.ref,Ee=I._owner;if(J!=null){if(J.ref!==void 0&&(he=J.ref,Ee=L.current),J.key!==void 0&&(ue=""+J.key),I.type&&I.type.defaultProps)var _e=I.type.defaultProps;for(He in J)F.call(J,He)&&!x.hasOwnProperty(He)&&(W[He]=J[He]===void 0&&_e!==void 0?_e[He]:J[He])}var He=arguments.length-2;if(He===1)W.children=De;else if(1<He){_e=Array(He);for(var ut=0;ut<He;ut++)_e[ut]=arguments[ut+2];W.children=_e}return{$$typeof:s,type:I.type,key:ue,ref:he,props:W,_owner:Ee}},St.createContext=function(I){return I={$$typeof:u,_currentValue:I,_currentValue2:I,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},I.Provider={$$typeof:l,_context:I},I.Consumer=I},St.createElement=b,St.createFactory=function(I){var J=b.bind(null,I);return J.type=I,J},St.createRef=function(){return{current:null}},St.forwardRef=function(I){return{$$typeof:f,render:I}},St.isValidElement=k,St.lazy=function(I){return{$$typeof:g,_payload:{_status:-1,_result:I},_init:de}},St.memo=function(I,J){return{$$typeof:p,type:I,compare:J===void 0?null:J}},St.startTransition=function(I){var J=$.transition;$.transition={};try{I()}finally{$.transition=J}},St.unstable_act=z,St.useCallback=function(I,J){return X.current.useCallback(I,J)},St.useContext=function(I){return X.current.useContext(I)},St.useDebugValue=function(){},St.useDeferredValue=function(I){return X.current.useDeferredValue(I)},St.useEffect=function(I,J){return X.current.useEffect(I,J)},St.useId=function(){return X.current.useId()},St.useImperativeHandle=function(I,J,De){return X.current.useImperativeHandle(I,J,De)},St.useInsertionEffect=function(I,J){return X.current.useInsertionEffect(I,J)},St.useLayoutEffect=function(I,J){return X.current.useLayoutEffect(I,J)},St.useMemo=function(I,J){return X.current.useMemo(I,J)},St.useReducer=function(I,J,De){return X.current.useReducer(I,J,De)},St.useRef=function(I){return X.current.useRef(I)},St.useState=function(I){return X.current.useState(I)},St.useSyncExternalStore=function(I,J,De){return X.current.useSyncExternalStore(I,J,De)},St.useTransition=function(){return X.current.useTransition()},St.version="18.3.1",St}var lm;function Pf(){return lm||(lm=1,Qu.exports=uv()),Qu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cm;function dv(){if(cm)return Va;cm=1;var s=Pf(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(f,h,p){var g,y={},_=null,M=null;p!==void 0&&(_=""+p),h.key!==void 0&&(_=""+h.key),h.ref!==void 0&&(M=h.ref);for(g in h)r.call(h,g)&&!l.hasOwnProperty(g)&&(y[g]=h[g]);if(f&&f.defaultProps)for(g in h=f.defaultProps,h)y[g]===void 0&&(y[g]=h[g]);return{$$typeof:e,type:f,key:_,ref:M,props:y,_owner:o.current}}return Va.Fragment=t,Va.jsx=u,Va.jsxs=u,Va}var um;function fv(){return um||(um=1,Ju.exports=dv()),Ju.exports}var C=fv(),Be=Pf(),ml={},ed={exports:{}},zn={},td={exports:{}},nd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var dm;function hv(){return dm||(dm=1,(function(s){function e($,Y){var z=$.length;$.push(Y);e:for(;0<z;){var I=z-1>>>1,J=$[I];if(0<o(J,Y))$[I]=Y,$[z]=J,z=I;else break e}}function t($){return $.length===0?null:$[0]}function r($){if($.length===0)return null;var Y=$[0],z=$.pop();if(z!==Y){$[0]=z;e:for(var I=0,J=$.length,De=J>>>1;I<De;){var W=2*(I+1)-1,ue=$[W],he=W+1,Ee=$[he];if(0>o(ue,z))he<J&&0>o(Ee,ue)?($[I]=Ee,$[he]=z,I=he):($[I]=ue,$[W]=z,I=W);else if(he<J&&0>o(Ee,z))$[I]=Ee,$[he]=z,I=he;else break e}}return Y}function o($,Y){var z=$.sortIndex-Y.sortIndex;return z!==0?z:$.id-Y.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var u=Date,f=u.now();s.unstable_now=function(){return u.now()-f}}var h=[],p=[],g=1,y=null,_=3,M=!1,E=!1,T=!1,v=typeof setTimeout=="function"?setTimeout:null,S=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function B($){for(var Y=t(p);Y!==null;){if(Y.callback===null)r(p);else if(Y.startTime<=$)r(p),Y.sortIndex=Y.expirationTime,e(h,Y);else break;Y=t(p)}}function D($){if(T=!1,B($),!E)if(t(h)!==null)E=!0,de(F);else{var Y=t(p);Y!==null&&X(D,Y.startTime-$)}}function F($,Y){E=!1,T&&(T=!1,S(b),b=-1),M=!0;var z=_;try{for(B(Y),y=t(h);y!==null&&(!(y.expirationTime>Y)||$&&!Z());){var I=y.callback;if(typeof I=="function"){y.callback=null,_=y.priorityLevel;var J=I(y.expirationTime<=Y);Y=s.unstable_now(),typeof J=="function"?y.callback=J:y===t(h)&&r(h),B(Y)}else r(h);y=t(h)}if(y!==null)var De=!0;else{var W=t(p);W!==null&&X(D,W.startTime-Y),De=!1}return De}finally{y=null,_=z,M=!1}}var L=!1,x=null,b=-1,K=5,k=-1;function Z(){return!(s.unstable_now()-k<K)}function te(){if(x!==null){var $=s.unstable_now();k=$;var Y=!0;try{Y=x(!0,$)}finally{Y?V():(L=!1,x=null)}}else L=!1}var V;if(typeof P=="function")V=function(){P(te)};else if(typeof MessageChannel<"u"){var se=new MessageChannel,ee=se.port2;se.port1.onmessage=te,V=function(){ee.postMessage(null)}}else V=function(){v(te,0)};function de($){x=$,L||(L=!0,V())}function X($,Y){b=v(function(){$(s.unstable_now())},Y)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function($){$.callback=null},s.unstable_continueExecution=function(){E||M||(E=!0,de(F))},s.unstable_forceFrameRate=function($){0>$||125<$?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):K=0<$?Math.floor(1e3/$):5},s.unstable_getCurrentPriorityLevel=function(){return _},s.unstable_getFirstCallbackNode=function(){return t(h)},s.unstable_next=function($){switch(_){case 1:case 2:case 3:var Y=3;break;default:Y=_}var z=_;_=Y;try{return $()}finally{_=z}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function($,Y){switch($){case 1:case 2:case 3:case 4:case 5:break;default:$=3}var z=_;_=$;try{return Y()}finally{_=z}},s.unstable_scheduleCallback=function($,Y,z){var I=s.unstable_now();switch(typeof z=="object"&&z!==null?(z=z.delay,z=typeof z=="number"&&0<z?I+z:I):z=I,$){case 1:var J=-1;break;case 2:J=250;break;case 5:J=1073741823;break;case 4:J=1e4;break;default:J=5e3}return J=z+J,$={id:g++,callback:Y,priorityLevel:$,startTime:z,expirationTime:J,sortIndex:-1},z>I?($.sortIndex=z,e(p,$),t(h)===null&&$===t(p)&&(T?(S(b),b=-1):T=!0,X(D,z-I))):($.sortIndex=J,e(h,$),E||M||(E=!0,de(F))),$},s.unstable_shouldYield=Z,s.unstable_wrapCallback=function($){var Y=_;return function(){var z=_;_=Y;try{return $.apply(this,arguments)}finally{_=z}}}})(nd)),nd}var fm;function pv(){return fm||(fm=1,td.exports=hv()),td.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var hm;function mv(){if(hm)return zn;hm=1;var s=Pf(),e=pv();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var f=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,g={},y={};function _(n){return h.call(y,n)?!0:h.call(g,n)?!1:p.test(n)?y[n]=!0:(g[n]=!0,!1)}function M(n,i,a,c){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function E(n,i,a,c){if(i===null||typeof i>"u"||M(n,i,a,c))return!0;if(c)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function T(n,i,a,c,d,m,w){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=d,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=m,this.removeEmptyString=w}var v={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){v[n]=new T(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];v[i]=new T(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){v[n]=new T(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){v[n]=new T(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){v[n]=new T(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){v[n]=new T(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){v[n]=new T(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){v[n]=new T(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){v[n]=new T(n,5,!1,n.toLowerCase(),null,!1,!1)});var S=/[\-:]([a-z])/g;function P(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(S,P);v[i]=new T(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(S,P);v[i]=new T(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(S,P);v[i]=new T(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){v[n]=new T(n,1,!1,n.toLowerCase(),null,!1,!1)}),v.xlinkHref=new T("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){v[n]=new T(n,1,!1,n.toLowerCase(),null,!0,!0)});function B(n,i,a,c){var d=v.hasOwnProperty(i)?v[i]:null;(d!==null?d.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(E(i,a,d,c)&&(a=null),c||d===null?_(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):d.mustUseProperty?n[d.propertyName]=a===null?d.type===3?!1:"":a:(i=d.attributeName,c=d.attributeNamespace,a===null?n.removeAttribute(i):(d=d.type,a=d===3||d===4&&a===!0?"":""+a,c?n.setAttributeNS(c,i,a):n.setAttribute(i,a))))}var D=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,F=Symbol.for("react.element"),L=Symbol.for("react.portal"),x=Symbol.for("react.fragment"),b=Symbol.for("react.strict_mode"),K=Symbol.for("react.profiler"),k=Symbol.for("react.provider"),Z=Symbol.for("react.context"),te=Symbol.for("react.forward_ref"),V=Symbol.for("react.suspense"),se=Symbol.for("react.suspense_list"),ee=Symbol.for("react.memo"),de=Symbol.for("react.lazy"),X=Symbol.for("react.offscreen"),$=Symbol.iterator;function Y(n){return n===null||typeof n!="object"?null:(n=$&&n[$]||n["@@iterator"],typeof n=="function"?n:null)}var z=Object.assign,I;function J(n){if(I===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);I=i&&i[1]||""}return`
`+I+n}var De=!1;function W(n,i){if(!n||De)return"";De=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(ce){var c=ce}Reflect.construct(n,[],i)}else{try{i.call()}catch(ce){c=ce}n.call(i.prototype)}else{try{throw Error()}catch(ce){c=ce}n()}}catch(ce){if(ce&&c&&typeof ce.stack=="string"){for(var d=ce.stack.split(`
`),m=c.stack.split(`
`),w=d.length-1,U=m.length-1;1<=w&&0<=U&&d[w]!==m[U];)U--;for(;1<=w&&0<=U;w--,U--)if(d[w]!==m[U]){if(w!==1||U!==1)do if(w--,U--,0>U||d[w]!==m[U]){var G=`
`+d[w].replace(" at new "," at ");return n.displayName&&G.includes("<anonymous>")&&(G=G.replace("<anonymous>",n.displayName)),G}while(1<=w&&0<=U);break}}}finally{De=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?J(n):""}function ue(n){switch(n.tag){case 5:return J(n.type);case 16:return J("Lazy");case 13:return J("Suspense");case 19:return J("SuspenseList");case 0:case 2:case 15:return n=W(n.type,!1),n;case 11:return n=W(n.type.render,!1),n;case 1:return n=W(n.type,!0),n;default:return""}}function he(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case x:return"Fragment";case L:return"Portal";case K:return"Profiler";case b:return"StrictMode";case V:return"Suspense";case se:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case Z:return(n.displayName||"Context")+".Consumer";case k:return(n._context.displayName||"Context")+".Provider";case te:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case ee:return i=n.displayName||null,i!==null?i:he(n.type)||"Memo";case de:i=n._payload,n=n._init;try{return he(n(i))}catch{}}return null}function Ee(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return he(i);case 8:return i===b?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function _e(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function He(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function ut(n){var i=He(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var d=a.get,m=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return d.call(this)},set:function(w){c=""+w,m.call(this,w)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return c},setValue:function(w){c=""+w},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function Xe(n){n._valueTracker||(n._valueTracker=ut(n))}function Ie(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),c="";return n&&(c=He(n)?n.checked?"true":"false":n.value),n=c,n!==a?(i.setValue(n),!0):!1}function Ge(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Ze(n,i){var a=i.checked;return z({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function ct(n,i){var a=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;a=_e(i.value!=null?i.value:a),n._wrapperState={initialChecked:c,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function dt(n,i){i=i.checked,i!=null&&B(n,"checked",i,!1)}function Bt(n,i){dt(n,i);var a=_e(i.value),c=i.type;if(a!=null)c==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?Dt(n,i.type,a):i.hasOwnProperty("defaultValue")&&Dt(n,i.type,_e(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function yt(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function Dt(n,i,a){(i!=="number"||Ge(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var Pt=Array.isArray;function zt(n,i,a,c){if(n=n.options,i){i={};for(var d=0;d<a.length;d++)i["$"+a[d]]=!0;for(a=0;a<n.length;a++)d=i.hasOwnProperty("$"+n[a].value),n[a].selected!==d&&(n[a].selected=d),d&&c&&(n[a].defaultSelected=!0)}else{for(a=""+_e(a),i=null,d=0;d<n.length;d++){if(n[d].value===a){n[d].selected=!0,c&&(n[d].defaultSelected=!0);return}i!==null||n[d].disabled||(i=n[d])}i!==null&&(i.selected=!0)}}function an(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return z({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function xn(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(Pt(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:_e(a)}}function q(n,i){var a=_e(i.value),c=_e(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),c!=null&&(n.defaultValue=""+c)}function Sn(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function kt(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ft(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?kt(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var be,Jt=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,c,d){MSApp.execUnsafeLocalFunction(function(){return n(i,a,c,d)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(be=be||document.createElement("div"),be.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=be.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function it(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var lt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},N=["Webkit","ms","Moz","O"];Object.keys(lt).forEach(function(n){N.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),lt[i]=lt[n]})});function A(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||lt.hasOwnProperty(n)&&lt[n]?(""+i).trim():i+"px"}function ne(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var c=a.indexOf("--")===0,d=A(a,i[a],c);a==="float"&&(a="cssFloat"),c?n.setProperty(a,d):n[a]=d}}var Se=z({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ge(n,i){if(i){if(Se[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function Ce(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Pe=null;function pe(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var me=null,Ae=null,Ve=null;function O(n){if(n=Ca(n)){if(typeof me!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Po(i),me(n.stateNode,n.type,i))}}function fe(n){Ae?Ve?Ve.push(n):Ve=[n]:Ae=n}function xe(){if(Ae){var n=Ae,i=Ve;if(Ve=Ae=null,O(n),i)for(n=0;n<i.length;n++)O(i[n])}}function we(n,i){return n(i)}function Ue(){}var Fe=!1;function st(n,i,a){if(Fe)return n(i,a);Fe=!0;try{return we(n,i,a)}finally{Fe=!1,(Ae!==null||Ve!==null)&&(Ue(),xe())}}function ve(n,i){var a=n.stateNode;if(a===null)return null;var c=Po(a);if(c===null)return null;a=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var mt=!1;if(f)try{var je={};Object.defineProperty(je,"passive",{get:function(){mt=!0}}),window.addEventListener("test",je,je),window.removeEventListener("test",je,je)}catch{mt=!1}function Oe(n,i,a,c,d,m,w,U,G){var ce=Array.prototype.slice.call(arguments,3);try{i.apply(a,ce)}catch(Me){this.onError(Me)}}var pt=!1,Vt=null,En=!1,os=null,la={onError:function(n){pt=!0,Vt=n}};function Mc(n,i,a,c,d,m,w,U,G){pt=!1,Vt=null,Oe.apply(la,arguments)}function uo(n,i,a,c,d,m,w,U,G){if(Mc.apply(this,arguments),pt){if(pt){var ce=Vt;pt=!1,Vt=null}else throw Error(t(198));En||(En=!0,os=ce)}}function Ei(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function Ti(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function ls(n){if(Ei(n)!==n)throw Error(t(188))}function fo(n){var i=n.alternate;if(!i){if(i=Ei(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,c=i;;){var d=a.return;if(d===null)break;var m=d.alternate;if(m===null){if(c=d.return,c!==null){a=c;continue}break}if(d.child===m.child){for(m=d.child;m;){if(m===a)return ls(d),n;if(m===c)return ls(d),i;m=m.sibling}throw Error(t(188))}if(a.return!==c.return)a=d,c=m;else{for(var w=!1,U=d.child;U;){if(U===a){w=!0,a=d,c=m;break}if(U===c){w=!0,c=d,a=m;break}U=U.sibling}if(!w){for(U=m.child;U;){if(U===a){w=!0,a=m,c=d;break}if(U===c){w=!0,c=m,a=d;break}U=U.sibling}if(!w)throw Error(t(189))}}if(a.alternate!==c)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function ca(n){return n=fo(n),n!==null?Ir(n):null}function Ir(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=Ir(n);if(i!==null)return i;n=n.sibling}return null}var ua=e.unstable_scheduleCallback,da=e.unstable_cancelCallback,Ur=e.unstable_shouldYield,Ec=e.unstable_requestPaint,qt=e.unstable_now,ho=e.unstable_getCurrentPriorityLevel,fa=e.unstable_ImmediatePriority,po=e.unstable_UserBlockingPriority,cs=e.unstable_NormalPriority,mo=e.unstable_LowPriority,R=e.unstable_IdlePriority,H=null,ae=null;function ie(n){if(ae&&typeof ae.onCommitFiberRoot=="function")try{ae.onCommitFiberRoot(H,n,void 0,(n.current.flags&128)===128)}catch{}}var Q=Math.clz32?Math.clz32:Le,Ne=Math.log,$e=Math.LN2;function Le(n){return n>>>=0,n===0?32:31-(Ne(n)/$e|0)|0}var ke=64,nt=4194304;function rt(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function _t(n,i){var a=n.pendingLanes;if(a===0)return 0;var c=0,d=n.suspendedLanes,m=n.pingedLanes,w=a&268435455;if(w!==0){var U=w&~d;U!==0?c=rt(U):(m&=w,m!==0&&(c=rt(m)))}else w=a&~d,w!==0?c=rt(w):m!==0&&(c=rt(m));if(c===0)return 0;if(i!==0&&i!==c&&(i&d)===0&&(d=c&-c,m=i&-i,d>=m||d===16&&(m&4194240)!==0))return i;if((c&4)!==0&&(c|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)a=31-Q(i),d=1<<a,c|=n[a],i&=~d;return c}function Je(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function vt(n,i){for(var a=n.suspendedLanes,c=n.pingedLanes,d=n.expirationTimes,m=n.pendingLanes;0<m;){var w=31-Q(m),U=1<<w,G=d[w];G===-1?((U&a)===0||(U&c)!==0)&&(d[w]=Je(U,i)):G<=i&&(n.expiredLanes|=U),m&=~U}}function Ht(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function It(){var n=ke;return ke<<=1,(ke&4194240)===0&&(ke=64),n}function Nt(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function Qt(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-Q(i),n[i]=a}function Ye(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<a;){var d=31-Q(a),m=1<<d;i[d]=0,c[d]=-1,n[d]=-1,a&=~m}}function cn(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var c=31-Q(a),d=1<<c;d&i|n[c]&i&&(n[c]|=i),a&=~d}}var et=0;function wi(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var un,or,ai,Ai,Mt,en=!1,Tn=[],wt=null,Ot=null,dn=null,lr=new Map,ha=new Map,cr=[],Lg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Wf(n,i){switch(n){case"focusin":case"focusout":wt=null;break;case"dragenter":case"dragleave":Ot=null;break;case"mouseover":case"mouseout":dn=null;break;case"pointerover":case"pointerout":lr.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":ha.delete(i.pointerId)}}function pa(n,i,a,c,d,m){return n===null||n.nativeEvent!==m?(n={blockedOn:i,domEventName:a,eventSystemFlags:c,nativeEvent:m,targetContainers:[d]},i!==null&&(i=Ca(i),i!==null&&or(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,d!==null&&i.indexOf(d)===-1&&i.push(d),n)}function Dg(n,i,a,c,d){switch(i){case"focusin":return wt=pa(wt,n,i,a,c,d),!0;case"dragenter":return Ot=pa(Ot,n,i,a,c,d),!0;case"mouseover":return dn=pa(dn,n,i,a,c,d),!0;case"pointerover":var m=d.pointerId;return lr.set(m,pa(lr.get(m)||null,n,i,a,c,d)),!0;case"gotpointercapture":return m=d.pointerId,ha.set(m,pa(ha.get(m)||null,n,i,a,c,d)),!0}return!1}function Xf(n){var i=Fr(n.target);if(i!==null){var a=Ei(i);if(a!==null){if(i=a.tag,i===13){if(i=Ti(a),i!==null){n.blockedOn=i,Mt(n.priority,function(){ai(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function go(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=wc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var c=new a.constructor(a.type,a);Pe=c,a.target.dispatchEvent(c),Pe=null}else return i=Ca(a),i!==null&&or(i),n.blockedOn=a,!1;i.shift()}return!0}function qf(n,i,a){go(n)&&a.delete(i)}function Ig(){en=!1,wt!==null&&go(wt)&&(wt=null),Ot!==null&&go(Ot)&&(Ot=null),dn!==null&&go(dn)&&(dn=null),lr.forEach(qf),ha.forEach(qf)}function ma(n,i){n.blockedOn===i&&(n.blockedOn=null,en||(en=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Ig)))}function ga(n){function i(d){return ma(d,n)}if(0<Tn.length){ma(Tn[0],n);for(var a=1;a<Tn.length;a++){var c=Tn[a];c.blockedOn===n&&(c.blockedOn=null)}}for(wt!==null&&ma(wt,n),Ot!==null&&ma(Ot,n),dn!==null&&ma(dn,n),lr.forEach(i),ha.forEach(i),a=0;a<cr.length;a++)c=cr[a],c.blockedOn===n&&(c.blockedOn=null);for(;0<cr.length&&(a=cr[0],a.blockedOn===null);)Xf(a),a.blockedOn===null&&cr.shift()}var us=D.ReactCurrentBatchConfig,_o=!0;function Ug(n,i,a,c){var d=et,m=us.transition;us.transition=null;try{et=1,Tc(n,i,a,c)}finally{et=d,us.transition=m}}function Fg(n,i,a,c){var d=et,m=us.transition;us.transition=null;try{et=4,Tc(n,i,a,c)}finally{et=d,us.transition=m}}function Tc(n,i,a,c){if(_o){var d=wc(n,i,a,c);if(d===null)Gc(n,i,c,vo,a),Wf(n,c);else if(Dg(d,n,i,a,c))c.stopPropagation();else if(Wf(n,c),i&4&&-1<Lg.indexOf(n)){for(;d!==null;){var m=Ca(d);if(m!==null&&un(m),m=wc(n,i,a,c),m===null&&Gc(n,i,c,vo,a),m===d)break;d=m}d!==null&&c.stopPropagation()}else Gc(n,i,c,null,a)}}var vo=null;function wc(n,i,a,c){if(vo=null,n=pe(c),n=Fr(n),n!==null)if(i=Ei(n),i===null)n=null;else if(a=i.tag,a===13){if(n=Ti(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return vo=n,null}function jf(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(ho()){case fa:return 1;case po:return 4;case cs:case mo:return 16;case R:return 536870912;default:return 16}default:return 16}}var ur=null,Ac=null,xo=null;function $f(){if(xo)return xo;var n,i=Ac,a=i.length,c,d="value"in ur?ur.value:ur.textContent,m=d.length;for(n=0;n<a&&i[n]===d[n];n++);var w=a-n;for(c=1;c<=w&&i[a-c]===d[m-c];c++);return xo=d.slice(n,1<c?1-c:void 0)}function So(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function yo(){return!0}function Yf(){return!1}function Wn(n){function i(a,c,d,m,w){this._reactName=a,this._targetInst=d,this.type=c,this.nativeEvent=m,this.target=w,this.currentTarget=null;for(var U in n)n.hasOwnProperty(U)&&(a=n[U],this[U]=a?a(m):m[U]);return this.isDefaultPrevented=(m.defaultPrevented!=null?m.defaultPrevented:m.returnValue===!1)?yo:Yf,this.isPropagationStopped=Yf,this}return z(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=yo)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=yo)},persist:function(){},isPersistent:yo}),i}var ds={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Rc=Wn(ds),_a=z({},ds,{view:0,detail:0}),Og=Wn(_a),Cc,bc,va,Mo=z({},_a,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Nc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==va&&(va&&n.type==="mousemove"?(Cc=n.screenX-va.screenX,bc=n.screenY-va.screenY):bc=Cc=0,va=n),Cc)},movementY:function(n){return"movementY"in n?n.movementY:bc}}),Kf=Wn(Mo),kg=z({},Mo,{dataTransfer:0}),Bg=Wn(kg),zg=z({},_a,{relatedTarget:0}),Pc=Wn(zg),Hg=z({},ds,{animationName:0,elapsedTime:0,pseudoElement:0}),Gg=Wn(Hg),Vg=z({},ds,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Wg=Wn(Vg),Xg=z({},ds,{data:0}),Zf=Wn(Xg),qg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},jg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},$g={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Yg(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=$g[n])?!!i[n]:!1}function Nc(){return Yg}var Kg=z({},_a,{key:function(n){if(n.key){var i=qg[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=So(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?jg[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Nc,charCode:function(n){return n.type==="keypress"?So(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?So(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Zg=Wn(Kg),Jg=z({},Mo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Jf=Wn(Jg),Qg=z({},_a,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Nc}),e_=Wn(Qg),t_=z({},ds,{propertyName:0,elapsedTime:0,pseudoElement:0}),n_=Wn(t_),i_=z({},Mo,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),r_=Wn(i_),s_=[9,13,27,32],Lc=f&&"CompositionEvent"in window,xa=null;f&&"documentMode"in document&&(xa=document.documentMode);var a_=f&&"TextEvent"in window&&!xa,Qf=f&&(!Lc||xa&&8<xa&&11>=xa),eh=" ",th=!1;function nh(n,i){switch(n){case"keyup":return s_.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function ih(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var fs=!1;function o_(n,i){switch(n){case"compositionend":return ih(i);case"keypress":return i.which!==32?null:(th=!0,eh);case"textInput":return n=i.data,n===eh&&th?null:n;default:return null}}function l_(n,i){if(fs)return n==="compositionend"||!Lc&&nh(n,i)?(n=$f(),xo=Ac=ur=null,fs=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Qf&&i.locale!=="ko"?null:i.data;default:return null}}var c_={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function rh(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!c_[n.type]:i==="textarea"}function sh(n,i,a,c){fe(c),i=Ro(i,"onChange"),0<i.length&&(a=new Rc("onChange","change",null,a,c),n.push({event:a,listeners:i}))}var Sa=null,ya=null;function u_(n){Eh(n,0)}function Eo(n){var i=_s(n);if(Ie(i))return n}function d_(n,i){if(n==="change")return i}var ah=!1;if(f){var Dc;if(f){var Ic="oninput"in document;if(!Ic){var oh=document.createElement("div");oh.setAttribute("oninput","return;"),Ic=typeof oh.oninput=="function"}Dc=Ic}else Dc=!1;ah=Dc&&(!document.documentMode||9<document.documentMode)}function lh(){Sa&&(Sa.detachEvent("onpropertychange",ch),ya=Sa=null)}function ch(n){if(n.propertyName==="value"&&Eo(ya)){var i=[];sh(i,ya,n,pe(n)),st(u_,i)}}function f_(n,i,a){n==="focusin"?(lh(),Sa=i,ya=a,Sa.attachEvent("onpropertychange",ch)):n==="focusout"&&lh()}function h_(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Eo(ya)}function p_(n,i){if(n==="click")return Eo(i)}function m_(n,i){if(n==="input"||n==="change")return Eo(i)}function g_(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var oi=typeof Object.is=="function"?Object.is:g_;function Ma(n,i){if(oi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),c=Object.keys(i);if(a.length!==c.length)return!1;for(c=0;c<a.length;c++){var d=a[c];if(!h.call(i,d)||!oi(n[d],i[d]))return!1}return!0}function uh(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function dh(n,i){var a=uh(n);n=0;for(var c;a;){if(a.nodeType===3){if(c=n+a.textContent.length,n<=i&&c>=i)return{node:a,offset:i-n};n=c}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=uh(a)}}function fh(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?fh(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function hh(){for(var n=window,i=Ge();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=Ge(n.document)}return i}function Uc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function __(n){var i=hh(),a=n.focusedElem,c=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&fh(a.ownerDocument.documentElement,a)){if(c!==null&&Uc(a)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var d=a.textContent.length,m=Math.min(c.start,d);c=c.end===void 0?m:Math.min(c.end,d),!n.extend&&m>c&&(d=c,c=m,m=d),d=dh(a,m);var w=dh(a,c);d&&w&&(n.rangeCount!==1||n.anchorNode!==d.node||n.anchorOffset!==d.offset||n.focusNode!==w.node||n.focusOffset!==w.offset)&&(i=i.createRange(),i.setStart(d.node,d.offset),n.removeAllRanges(),m>c?(n.addRange(i),n.extend(w.node,w.offset)):(i.setEnd(w.node,w.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var v_=f&&"documentMode"in document&&11>=document.documentMode,hs=null,Fc=null,Ea=null,Oc=!1;function ph(n,i,a){var c=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Oc||hs==null||hs!==Ge(c)||(c=hs,"selectionStart"in c&&Uc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),Ea&&Ma(Ea,c)||(Ea=c,c=Ro(Fc,"onSelect"),0<c.length&&(i=new Rc("onSelect","select",null,i,a),n.push({event:i,listeners:c}),i.target=hs)))}function To(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var ps={animationend:To("Animation","AnimationEnd"),animationiteration:To("Animation","AnimationIteration"),animationstart:To("Animation","AnimationStart"),transitionend:To("Transition","TransitionEnd")},kc={},mh={};f&&(mh=document.createElement("div").style,"AnimationEvent"in window||(delete ps.animationend.animation,delete ps.animationiteration.animation,delete ps.animationstart.animation),"TransitionEvent"in window||delete ps.transitionend.transition);function wo(n){if(kc[n])return kc[n];if(!ps[n])return n;var i=ps[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in mh)return kc[n]=i[a];return n}var gh=wo("animationend"),_h=wo("animationiteration"),vh=wo("animationstart"),xh=wo("transitionend"),Sh=new Map,yh="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function dr(n,i){Sh.set(n,i),l(i,[n])}for(var Bc=0;Bc<yh.length;Bc++){var zc=yh[Bc],x_=zc.toLowerCase(),S_=zc[0].toUpperCase()+zc.slice(1);dr(x_,"on"+S_)}dr(gh,"onAnimationEnd"),dr(_h,"onAnimationIteration"),dr(vh,"onAnimationStart"),dr("dblclick","onDoubleClick"),dr("focusin","onFocus"),dr("focusout","onBlur"),dr(xh,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ta="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),y_=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ta));function Mh(n,i,a){var c=n.type||"unknown-event";n.currentTarget=a,uo(c,i,void 0,n),n.currentTarget=null}function Eh(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var c=n[a],d=c.event;c=c.listeners;e:{var m=void 0;if(i)for(var w=c.length-1;0<=w;w--){var U=c[w],G=U.instance,ce=U.currentTarget;if(U=U.listener,G!==m&&d.isPropagationStopped())break e;Mh(d,U,ce),m=G}else for(w=0;w<c.length;w++){if(U=c[w],G=U.instance,ce=U.currentTarget,U=U.listener,G!==m&&d.isPropagationStopped())break e;Mh(d,U,ce),m=G}}}if(En)throw n=os,En=!1,os=null,n}function Wt(n,i){var a=i[$c];a===void 0&&(a=i[$c]=new Set);var c=n+"__bubble";a.has(c)||(Th(i,n,2,!1),a.add(c))}function Hc(n,i,a){var c=0;i&&(c|=4),Th(a,n,c,i)}var Ao="_reactListening"+Math.random().toString(36).slice(2);function wa(n){if(!n[Ao]){n[Ao]=!0,r.forEach(function(a){a!=="selectionchange"&&(y_.has(a)||Hc(a,!1,n),Hc(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[Ao]||(i[Ao]=!0,Hc("selectionchange",!1,i))}}function Th(n,i,a,c){switch(jf(i)){case 1:var d=Ug;break;case 4:d=Fg;break;default:d=Tc}a=d.bind(null,i,a,n),d=void 0,!mt||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(d=!0),c?d!==void 0?n.addEventListener(i,a,{capture:!0,passive:d}):n.addEventListener(i,a,!0):d!==void 0?n.addEventListener(i,a,{passive:d}):n.addEventListener(i,a,!1)}function Gc(n,i,a,c,d){var m=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var w=c.tag;if(w===3||w===4){var U=c.stateNode.containerInfo;if(U===d||U.nodeType===8&&U.parentNode===d)break;if(w===4)for(w=c.return;w!==null;){var G=w.tag;if((G===3||G===4)&&(G=w.stateNode.containerInfo,G===d||G.nodeType===8&&G.parentNode===d))return;w=w.return}for(;U!==null;){if(w=Fr(U),w===null)return;if(G=w.tag,G===5||G===6){c=m=w;continue e}U=U.parentNode}}c=c.return}st(function(){var ce=m,Me=pe(a),Te=[];e:{var ye=Sh.get(n);if(ye!==void 0){var We=Rc,Ke=n;switch(n){case"keypress":if(So(a)===0)break e;case"keydown":case"keyup":We=Zg;break;case"focusin":Ke="focus",We=Pc;break;case"focusout":Ke="blur",We=Pc;break;case"beforeblur":case"afterblur":We=Pc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":We=Kf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":We=Bg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":We=e_;break;case gh:case _h:case vh:We=Gg;break;case xh:We=n_;break;case"scroll":We=Og;break;case"wheel":We=r_;break;case"copy":case"cut":case"paste":We=Wg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":We=Jf}var Qe=(i&4)!==0,sn=!Qe&&n==="scroll",re=Qe?ye!==null?ye+"Capture":null:ye;Qe=[];for(var j=ce,oe;j!==null;){oe=j;var Re=oe.stateNode;if(oe.tag===5&&Re!==null&&(oe=Re,re!==null&&(Re=ve(j,re),Re!=null&&Qe.push(Aa(j,Re,oe)))),sn)break;j=j.return}0<Qe.length&&(ye=new We(ye,Ke,null,a,Me),Te.push({event:ye,listeners:Qe}))}}if((i&7)===0){e:{if(ye=n==="mouseover"||n==="pointerover",We=n==="mouseout"||n==="pointerout",ye&&a!==Pe&&(Ke=a.relatedTarget||a.fromElement)&&(Fr(Ke)||Ke[Hi]))break e;if((We||ye)&&(ye=Me.window===Me?Me:(ye=Me.ownerDocument)?ye.defaultView||ye.parentWindow:window,We?(Ke=a.relatedTarget||a.toElement,We=ce,Ke=Ke?Fr(Ke):null,Ke!==null&&(sn=Ei(Ke),Ke!==sn||Ke.tag!==5&&Ke.tag!==6)&&(Ke=null)):(We=null,Ke=ce),We!==Ke)){if(Qe=Kf,Re="onMouseLeave",re="onMouseEnter",j="mouse",(n==="pointerout"||n==="pointerover")&&(Qe=Jf,Re="onPointerLeave",re="onPointerEnter",j="pointer"),sn=We==null?ye:_s(We),oe=Ke==null?ye:_s(Ke),ye=new Qe(Re,j+"leave",We,a,Me),ye.target=sn,ye.relatedTarget=oe,Re=null,Fr(Me)===ce&&(Qe=new Qe(re,j+"enter",Ke,a,Me),Qe.target=oe,Qe.relatedTarget=sn,Re=Qe),sn=Re,We&&Ke)t:{for(Qe=We,re=Ke,j=0,oe=Qe;oe;oe=ms(oe))j++;for(oe=0,Re=re;Re;Re=ms(Re))oe++;for(;0<j-oe;)Qe=ms(Qe),j--;for(;0<oe-j;)re=ms(re),oe--;for(;j--;){if(Qe===re||re!==null&&Qe===re.alternate)break t;Qe=ms(Qe),re=ms(re)}Qe=null}else Qe=null;We!==null&&wh(Te,ye,We,Qe,!1),Ke!==null&&sn!==null&&wh(Te,sn,Ke,Qe,!0)}}e:{if(ye=ce?_s(ce):window,We=ye.nodeName&&ye.nodeName.toLowerCase(),We==="select"||We==="input"&&ye.type==="file")var tt=d_;else if(rh(ye))if(ah)tt=m_;else{tt=h_;var at=f_}else(We=ye.nodeName)&&We.toLowerCase()==="input"&&(ye.type==="checkbox"||ye.type==="radio")&&(tt=p_);if(tt&&(tt=tt(n,ce))){sh(Te,tt,a,Me);break e}at&&at(n,ye,ce),n==="focusout"&&(at=ye._wrapperState)&&at.controlled&&ye.type==="number"&&Dt(ye,"number",ye.value)}switch(at=ce?_s(ce):window,n){case"focusin":(rh(at)||at.contentEditable==="true")&&(hs=at,Fc=ce,Ea=null);break;case"focusout":Ea=Fc=hs=null;break;case"mousedown":Oc=!0;break;case"contextmenu":case"mouseup":case"dragend":Oc=!1,ph(Te,a,Me);break;case"selectionchange":if(v_)break;case"keydown":case"keyup":ph(Te,a,Me)}var ot;if(Lc)e:{switch(n){case"compositionstart":var ft="onCompositionStart";break e;case"compositionend":ft="onCompositionEnd";break e;case"compositionupdate":ft="onCompositionUpdate";break e}ft=void 0}else fs?nh(n,a)&&(ft="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(ft="onCompositionStart");ft&&(Qf&&a.locale!=="ko"&&(fs||ft!=="onCompositionStart"?ft==="onCompositionEnd"&&fs&&(ot=$f()):(ur=Me,Ac="value"in ur?ur.value:ur.textContent,fs=!0)),at=Ro(ce,ft),0<at.length&&(ft=new Zf(ft,n,null,a,Me),Te.push({event:ft,listeners:at}),ot?ft.data=ot:(ot=ih(a),ot!==null&&(ft.data=ot)))),(ot=a_?o_(n,a):l_(n,a))&&(ce=Ro(ce,"onBeforeInput"),0<ce.length&&(Me=new Zf("onBeforeInput","beforeinput",null,a,Me),Te.push({event:Me,listeners:ce}),Me.data=ot))}Eh(Te,i)})}function Aa(n,i,a){return{instance:n,listener:i,currentTarget:a}}function Ro(n,i){for(var a=i+"Capture",c=[];n!==null;){var d=n,m=d.stateNode;d.tag===5&&m!==null&&(d=m,m=ve(n,a),m!=null&&c.unshift(Aa(n,m,d)),m=ve(n,i),m!=null&&c.push(Aa(n,m,d))),n=n.return}return c}function ms(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function wh(n,i,a,c,d){for(var m=i._reactName,w=[];a!==null&&a!==c;){var U=a,G=U.alternate,ce=U.stateNode;if(G!==null&&G===c)break;U.tag===5&&ce!==null&&(U=ce,d?(G=ve(a,m),G!=null&&w.unshift(Aa(a,G,U))):d||(G=ve(a,m),G!=null&&w.push(Aa(a,G,U)))),a=a.return}w.length!==0&&n.push({event:i,listeners:w})}var M_=/\r\n?/g,E_=/\u0000|\uFFFD/g;function Ah(n){return(typeof n=="string"?n:""+n).replace(M_,`
`).replace(E_,"")}function Co(n,i,a){if(i=Ah(i),Ah(n)!==i&&a)throw Error(t(425))}function bo(){}var Vc=null,Wc=null;function Xc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var qc=typeof setTimeout=="function"?setTimeout:void 0,T_=typeof clearTimeout=="function"?clearTimeout:void 0,Rh=typeof Promise=="function"?Promise:void 0,w_=typeof queueMicrotask=="function"?queueMicrotask:typeof Rh<"u"?function(n){return Rh.resolve(null).then(n).catch(A_)}:qc;function A_(n){setTimeout(function(){throw n})}function jc(n,i){var a=i,c=0;do{var d=a.nextSibling;if(n.removeChild(a),d&&d.nodeType===8)if(a=d.data,a==="/$"){if(c===0){n.removeChild(d),ga(i);return}c--}else a!=="$"&&a!=="$?"&&a!=="$!"||c++;a=d}while(a);ga(i)}function fr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function Ch(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var gs=Math.random().toString(36).slice(2),Ri="__reactFiber$"+gs,Ra="__reactProps$"+gs,Hi="__reactContainer$"+gs,$c="__reactEvents$"+gs,R_="__reactListeners$"+gs,C_="__reactHandles$"+gs;function Fr(n){var i=n[Ri];if(i)return i;for(var a=n.parentNode;a;){if(i=a[Hi]||a[Ri]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=Ch(n);n!==null;){if(a=n[Ri])return a;n=Ch(n)}return i}n=a,a=n.parentNode}return null}function Ca(n){return n=n[Ri]||n[Hi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function _s(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Po(n){return n[Ra]||null}var Yc=[],vs=-1;function hr(n){return{current:n}}function Xt(n){0>vs||(n.current=Yc[vs],Yc[vs]=null,vs--)}function Gt(n,i){vs++,Yc[vs]=n.current,n.current=i}var pr={},wn=hr(pr),Un=hr(!1),Or=pr;function xs(n,i){var a=n.type.contextTypes;if(!a)return pr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var d={},m;for(m in a)d[m]=i[m];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=d),d}function Fn(n){return n=n.childContextTypes,n!=null}function No(){Xt(Un),Xt(wn)}function bh(n,i,a){if(wn.current!==pr)throw Error(t(168));Gt(wn,i),Gt(Un,a)}function Ph(n,i,a){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return a;c=c.getChildContext();for(var d in c)if(!(d in i))throw Error(t(108,Ee(n)||"Unknown",d));return z({},a,c)}function Lo(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||pr,Or=wn.current,Gt(wn,n),Gt(Un,Un.current),!0}function Nh(n,i,a){var c=n.stateNode;if(!c)throw Error(t(169));a?(n=Ph(n,i,Or),c.__reactInternalMemoizedMergedChildContext=n,Xt(Un),Xt(wn),Gt(wn,n)):Xt(Un),Gt(Un,a)}var Gi=null,Do=!1,Kc=!1;function Lh(n){Gi===null?Gi=[n]:Gi.push(n)}function b_(n){Do=!0,Lh(n)}function mr(){if(!Kc&&Gi!==null){Kc=!0;var n=0,i=et;try{var a=Gi;for(et=1;n<a.length;n++){var c=a[n];do c=c(!0);while(c!==null)}Gi=null,Do=!1}catch(d){throw Gi!==null&&(Gi=Gi.slice(n+1)),ua(fa,mr),d}finally{et=i,Kc=!1}}return null}var Ss=[],ys=0,Io=null,Uo=0,Kn=[],Zn=0,kr=null,Vi=1,Wi="";function Br(n,i){Ss[ys++]=Uo,Ss[ys++]=Io,Io=n,Uo=i}function Dh(n,i,a){Kn[Zn++]=Vi,Kn[Zn++]=Wi,Kn[Zn++]=kr,kr=n;var c=Vi;n=Wi;var d=32-Q(c)-1;c&=~(1<<d),a+=1;var m=32-Q(i)+d;if(30<m){var w=d-d%5;m=(c&(1<<w)-1).toString(32),c>>=w,d-=w,Vi=1<<32-Q(i)+d|a<<d|c,Wi=m+n}else Vi=1<<m|a<<d|c,Wi=n}function Zc(n){n.return!==null&&(Br(n,1),Dh(n,1,0))}function Jc(n){for(;n===Io;)Io=Ss[--ys],Ss[ys]=null,Uo=Ss[--ys],Ss[ys]=null;for(;n===kr;)kr=Kn[--Zn],Kn[Zn]=null,Wi=Kn[--Zn],Kn[Zn]=null,Vi=Kn[--Zn],Kn[Zn]=null}var Xn=null,qn=null,jt=!1,li=null;function Ih(n,i){var a=ti(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function Uh(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Xn=n,qn=fr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Xn=n,qn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=kr!==null?{id:Vi,overflow:Wi}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=ti(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,Xn=n,qn=null,!0):!1;default:return!1}}function Qc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function eu(n){if(jt){var i=qn;if(i){var a=i;if(!Uh(n,i)){if(Qc(n))throw Error(t(418));i=fr(a.nextSibling);var c=Xn;i&&Uh(n,i)?Ih(c,a):(n.flags=n.flags&-4097|2,jt=!1,Xn=n)}}else{if(Qc(n))throw Error(t(418));n.flags=n.flags&-4097|2,jt=!1,Xn=n}}}function Fh(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Xn=n}function Fo(n){if(n!==Xn)return!1;if(!jt)return Fh(n),jt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Xc(n.type,n.memoizedProps)),i&&(i=qn)){if(Qc(n))throw Oh(),Error(t(418));for(;i;)Ih(n,i),i=fr(i.nextSibling)}if(Fh(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){qn=fr(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}qn=null}}else qn=Xn?fr(n.stateNode.nextSibling):null;return!0}function Oh(){for(var n=qn;n;)n=fr(n.nextSibling)}function Ms(){qn=Xn=null,jt=!1}function tu(n){li===null?li=[n]:li.push(n)}var P_=D.ReactCurrentBatchConfig;function ba(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var c=a.stateNode}if(!c)throw Error(t(147,n));var d=c,m=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===m?i.ref:(i=function(w){var U=d.refs;w===null?delete U[m]:U[m]=w},i._stringRef=m,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function Oo(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function kh(n){var i=n._init;return i(n._payload)}function Bh(n){function i(re,j){if(n){var oe=re.deletions;oe===null?(re.deletions=[j],re.flags|=16):oe.push(j)}}function a(re,j){if(!n)return null;for(;j!==null;)i(re,j),j=j.sibling;return null}function c(re,j){for(re=new Map;j!==null;)j.key!==null?re.set(j.key,j):re.set(j.index,j),j=j.sibling;return re}function d(re,j){return re=Er(re,j),re.index=0,re.sibling=null,re}function m(re,j,oe){return re.index=oe,n?(oe=re.alternate,oe!==null?(oe=oe.index,oe<j?(re.flags|=2,j):oe):(re.flags|=2,j)):(re.flags|=1048576,j)}function w(re){return n&&re.alternate===null&&(re.flags|=2),re}function U(re,j,oe,Re){return j===null||j.tag!==6?(j=qu(oe,re.mode,Re),j.return=re,j):(j=d(j,oe),j.return=re,j)}function G(re,j,oe,Re){var tt=oe.type;return tt===x?Me(re,j,oe.props.children,Re,oe.key):j!==null&&(j.elementType===tt||typeof tt=="object"&&tt!==null&&tt.$$typeof===de&&kh(tt)===j.type)?(Re=d(j,oe.props),Re.ref=ba(re,j,oe),Re.return=re,Re):(Re=ol(oe.type,oe.key,oe.props,null,re.mode,Re),Re.ref=ba(re,j,oe),Re.return=re,Re)}function ce(re,j,oe,Re){return j===null||j.tag!==4||j.stateNode.containerInfo!==oe.containerInfo||j.stateNode.implementation!==oe.implementation?(j=ju(oe,re.mode,Re),j.return=re,j):(j=d(j,oe.children||[]),j.return=re,j)}function Me(re,j,oe,Re,tt){return j===null||j.tag!==7?(j=jr(oe,re.mode,Re,tt),j.return=re,j):(j=d(j,oe),j.return=re,j)}function Te(re,j,oe){if(typeof j=="string"&&j!==""||typeof j=="number")return j=qu(""+j,re.mode,oe),j.return=re,j;if(typeof j=="object"&&j!==null){switch(j.$$typeof){case F:return oe=ol(j.type,j.key,j.props,null,re.mode,oe),oe.ref=ba(re,null,j),oe.return=re,oe;case L:return j=ju(j,re.mode,oe),j.return=re,j;case de:var Re=j._init;return Te(re,Re(j._payload),oe)}if(Pt(j)||Y(j))return j=jr(j,re.mode,oe,null),j.return=re,j;Oo(re,j)}return null}function ye(re,j,oe,Re){var tt=j!==null?j.key:null;if(typeof oe=="string"&&oe!==""||typeof oe=="number")return tt!==null?null:U(re,j,""+oe,Re);if(typeof oe=="object"&&oe!==null){switch(oe.$$typeof){case F:return oe.key===tt?G(re,j,oe,Re):null;case L:return oe.key===tt?ce(re,j,oe,Re):null;case de:return tt=oe._init,ye(re,j,tt(oe._payload),Re)}if(Pt(oe)||Y(oe))return tt!==null?null:Me(re,j,oe,Re,null);Oo(re,oe)}return null}function We(re,j,oe,Re,tt){if(typeof Re=="string"&&Re!==""||typeof Re=="number")return re=re.get(oe)||null,U(j,re,""+Re,tt);if(typeof Re=="object"&&Re!==null){switch(Re.$$typeof){case F:return re=re.get(Re.key===null?oe:Re.key)||null,G(j,re,Re,tt);case L:return re=re.get(Re.key===null?oe:Re.key)||null,ce(j,re,Re,tt);case de:var at=Re._init;return We(re,j,oe,at(Re._payload),tt)}if(Pt(Re)||Y(Re))return re=re.get(oe)||null,Me(j,re,Re,tt,null);Oo(j,Re)}return null}function Ke(re,j,oe,Re){for(var tt=null,at=null,ot=j,ft=j=0,vn=null;ot!==null&&ft<oe.length;ft++){ot.index>ft?(vn=ot,ot=null):vn=ot.sibling;var Rt=ye(re,ot,oe[ft],Re);if(Rt===null){ot===null&&(ot=vn);break}n&&ot&&Rt.alternate===null&&i(re,ot),j=m(Rt,j,ft),at===null?tt=Rt:at.sibling=Rt,at=Rt,ot=vn}if(ft===oe.length)return a(re,ot),jt&&Br(re,ft),tt;if(ot===null){for(;ft<oe.length;ft++)ot=Te(re,oe[ft],Re),ot!==null&&(j=m(ot,j,ft),at===null?tt=ot:at.sibling=ot,at=ot);return jt&&Br(re,ft),tt}for(ot=c(re,ot);ft<oe.length;ft++)vn=We(ot,re,ft,oe[ft],Re),vn!==null&&(n&&vn.alternate!==null&&ot.delete(vn.key===null?ft:vn.key),j=m(vn,j,ft),at===null?tt=vn:at.sibling=vn,at=vn);return n&&ot.forEach(function(Tr){return i(re,Tr)}),jt&&Br(re,ft),tt}function Qe(re,j,oe,Re){var tt=Y(oe);if(typeof tt!="function")throw Error(t(150));if(oe=tt.call(oe),oe==null)throw Error(t(151));for(var at=tt=null,ot=j,ft=j=0,vn=null,Rt=oe.next();ot!==null&&!Rt.done;ft++,Rt=oe.next()){ot.index>ft?(vn=ot,ot=null):vn=ot.sibling;var Tr=ye(re,ot,Rt.value,Re);if(Tr===null){ot===null&&(ot=vn);break}n&&ot&&Tr.alternate===null&&i(re,ot),j=m(Tr,j,ft),at===null?tt=Tr:at.sibling=Tr,at=Tr,ot=vn}if(Rt.done)return a(re,ot),jt&&Br(re,ft),tt;if(ot===null){for(;!Rt.done;ft++,Rt=oe.next())Rt=Te(re,Rt.value,Re),Rt!==null&&(j=m(Rt,j,ft),at===null?tt=Rt:at.sibling=Rt,at=Rt);return jt&&Br(re,ft),tt}for(ot=c(re,ot);!Rt.done;ft++,Rt=oe.next())Rt=We(ot,re,ft,Rt.value,Re),Rt!==null&&(n&&Rt.alternate!==null&&ot.delete(Rt.key===null?ft:Rt.key),j=m(Rt,j,ft),at===null?tt=Rt:at.sibling=Rt,at=Rt);return n&&ot.forEach(function(cv){return i(re,cv)}),jt&&Br(re,ft),tt}function sn(re,j,oe,Re){if(typeof oe=="object"&&oe!==null&&oe.type===x&&oe.key===null&&(oe=oe.props.children),typeof oe=="object"&&oe!==null){switch(oe.$$typeof){case F:e:{for(var tt=oe.key,at=j;at!==null;){if(at.key===tt){if(tt=oe.type,tt===x){if(at.tag===7){a(re,at.sibling),j=d(at,oe.props.children),j.return=re,re=j;break e}}else if(at.elementType===tt||typeof tt=="object"&&tt!==null&&tt.$$typeof===de&&kh(tt)===at.type){a(re,at.sibling),j=d(at,oe.props),j.ref=ba(re,at,oe),j.return=re,re=j;break e}a(re,at);break}else i(re,at);at=at.sibling}oe.type===x?(j=jr(oe.props.children,re.mode,Re,oe.key),j.return=re,re=j):(Re=ol(oe.type,oe.key,oe.props,null,re.mode,Re),Re.ref=ba(re,j,oe),Re.return=re,re=Re)}return w(re);case L:e:{for(at=oe.key;j!==null;){if(j.key===at)if(j.tag===4&&j.stateNode.containerInfo===oe.containerInfo&&j.stateNode.implementation===oe.implementation){a(re,j.sibling),j=d(j,oe.children||[]),j.return=re,re=j;break e}else{a(re,j);break}else i(re,j);j=j.sibling}j=ju(oe,re.mode,Re),j.return=re,re=j}return w(re);case de:return at=oe._init,sn(re,j,at(oe._payload),Re)}if(Pt(oe))return Ke(re,j,oe,Re);if(Y(oe))return Qe(re,j,oe,Re);Oo(re,oe)}return typeof oe=="string"&&oe!==""||typeof oe=="number"?(oe=""+oe,j!==null&&j.tag===6?(a(re,j.sibling),j=d(j,oe),j.return=re,re=j):(a(re,j),j=qu(oe,re.mode,Re),j.return=re,re=j),w(re)):a(re,j)}return sn}var Es=Bh(!0),zh=Bh(!1),ko=hr(null),Bo=null,Ts=null,nu=null;function iu(){nu=Ts=Bo=null}function ru(n){var i=ko.current;Xt(ko),n._currentValue=i}function su(n,i,a){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===a)break;n=n.return}}function ws(n,i){Bo=n,nu=Ts=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(On=!0),n.firstContext=null)}function Jn(n){var i=n._currentValue;if(nu!==n)if(n={context:n,memoizedValue:i,next:null},Ts===null){if(Bo===null)throw Error(t(308));Ts=n,Bo.dependencies={lanes:0,firstContext:n}}else Ts=Ts.next=n;return i}var zr=null;function au(n){zr===null?zr=[n]:zr.push(n)}function Hh(n,i,a,c){var d=i.interleaved;return d===null?(a.next=a,au(i)):(a.next=d.next,d.next=a),i.interleaved=a,Xi(n,c)}function Xi(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var gr=!1;function ou(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Gh(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function qi(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function _r(n,i,a){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(At&2)!==0){var d=c.pending;return d===null?i.next=i:(i.next=d.next,d.next=i),c.pending=i,Xi(n,a)}return d=c.interleaved,d===null?(i.next=i,au(c)):(i.next=d.next,d.next=i),c.interleaved=i,Xi(n,a)}function zo(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,cn(n,a)}}function Vh(n,i){var a=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,a===c)){var d=null,m=null;if(a=a.firstBaseUpdate,a!==null){do{var w={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};m===null?d=m=w:m=m.next=w,a=a.next}while(a!==null);m===null?d=m=i:m=m.next=i}else d=m=i;a={baseState:c.baseState,firstBaseUpdate:d,lastBaseUpdate:m,shared:c.shared,effects:c.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function Ho(n,i,a,c){var d=n.updateQueue;gr=!1;var m=d.firstBaseUpdate,w=d.lastBaseUpdate,U=d.shared.pending;if(U!==null){d.shared.pending=null;var G=U,ce=G.next;G.next=null,w===null?m=ce:w.next=ce,w=G;var Me=n.alternate;Me!==null&&(Me=Me.updateQueue,U=Me.lastBaseUpdate,U!==w&&(U===null?Me.firstBaseUpdate=ce:U.next=ce,Me.lastBaseUpdate=G))}if(m!==null){var Te=d.baseState;w=0,Me=ce=G=null,U=m;do{var ye=U.lane,We=U.eventTime;if((c&ye)===ye){Me!==null&&(Me=Me.next={eventTime:We,lane:0,tag:U.tag,payload:U.payload,callback:U.callback,next:null});e:{var Ke=n,Qe=U;switch(ye=i,We=a,Qe.tag){case 1:if(Ke=Qe.payload,typeof Ke=="function"){Te=Ke.call(We,Te,ye);break e}Te=Ke;break e;case 3:Ke.flags=Ke.flags&-65537|128;case 0:if(Ke=Qe.payload,ye=typeof Ke=="function"?Ke.call(We,Te,ye):Ke,ye==null)break e;Te=z({},Te,ye);break e;case 2:gr=!0}}U.callback!==null&&U.lane!==0&&(n.flags|=64,ye=d.effects,ye===null?d.effects=[U]:ye.push(U))}else We={eventTime:We,lane:ye,tag:U.tag,payload:U.payload,callback:U.callback,next:null},Me===null?(ce=Me=We,G=Te):Me=Me.next=We,w|=ye;if(U=U.next,U===null){if(U=d.shared.pending,U===null)break;ye=U,U=ye.next,ye.next=null,d.lastBaseUpdate=ye,d.shared.pending=null}}while(!0);if(Me===null&&(G=Te),d.baseState=G,d.firstBaseUpdate=ce,d.lastBaseUpdate=Me,i=d.shared.interleaved,i!==null){d=i;do w|=d.lane,d=d.next;while(d!==i)}else m===null&&(d.shared.lanes=0);Vr|=w,n.lanes=w,n.memoizedState=Te}}function Wh(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],d=c.callback;if(d!==null){if(c.callback=null,c=a,typeof d!="function")throw Error(t(191,d));d.call(c)}}}var Pa={},Ci=hr(Pa),Na=hr(Pa),La=hr(Pa);function Hr(n){if(n===Pa)throw Error(t(174));return n}function lu(n,i){switch(Gt(La,i),Gt(Na,n),Gt(Ci,Pa),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Ft(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Ft(i,n)}Xt(Ci),Gt(Ci,i)}function As(){Xt(Ci),Xt(Na),Xt(La)}function Xh(n){Hr(La.current);var i=Hr(Ci.current),a=Ft(i,n.type);i!==a&&(Gt(Na,n),Gt(Ci,a))}function cu(n){Na.current===n&&(Xt(Ci),Xt(Na))}var Yt=hr(0);function Go(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var uu=[];function du(){for(var n=0;n<uu.length;n++)uu[n]._workInProgressVersionPrimary=null;uu.length=0}var Vo=D.ReactCurrentDispatcher,fu=D.ReactCurrentBatchConfig,Gr=0,Kt=null,fn=null,gn=null,Wo=!1,Da=!1,Ia=0,N_=0;function An(){throw Error(t(321))}function hu(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!oi(n[a],i[a]))return!1;return!0}function pu(n,i,a,c,d,m){if(Gr=m,Kt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Vo.current=n===null||n.memoizedState===null?U_:F_,n=a(c,d),Da){m=0;do{if(Da=!1,Ia=0,25<=m)throw Error(t(301));m+=1,gn=fn=null,i.updateQueue=null,Vo.current=O_,n=a(c,d)}while(Da)}if(Vo.current=jo,i=fn!==null&&fn.next!==null,Gr=0,gn=fn=Kt=null,Wo=!1,i)throw Error(t(300));return n}function mu(){var n=Ia!==0;return Ia=0,n}function bi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return gn===null?Kt.memoizedState=gn=n:gn=gn.next=n,gn}function Qn(){if(fn===null){var n=Kt.alternate;n=n!==null?n.memoizedState:null}else n=fn.next;var i=gn===null?Kt.memoizedState:gn.next;if(i!==null)gn=i,fn=n;else{if(n===null)throw Error(t(310));fn=n,n={memoizedState:fn.memoizedState,baseState:fn.baseState,baseQueue:fn.baseQueue,queue:fn.queue,next:null},gn===null?Kt.memoizedState=gn=n:gn=gn.next=n}return gn}function Ua(n,i){return typeof i=="function"?i(n):i}function gu(n){var i=Qn(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=fn,d=c.baseQueue,m=a.pending;if(m!==null){if(d!==null){var w=d.next;d.next=m.next,m.next=w}c.baseQueue=d=m,a.pending=null}if(d!==null){m=d.next,c=c.baseState;var U=w=null,G=null,ce=m;do{var Me=ce.lane;if((Gr&Me)===Me)G!==null&&(G=G.next={lane:0,action:ce.action,hasEagerState:ce.hasEagerState,eagerState:ce.eagerState,next:null}),c=ce.hasEagerState?ce.eagerState:n(c,ce.action);else{var Te={lane:Me,action:ce.action,hasEagerState:ce.hasEagerState,eagerState:ce.eagerState,next:null};G===null?(U=G=Te,w=c):G=G.next=Te,Kt.lanes|=Me,Vr|=Me}ce=ce.next}while(ce!==null&&ce!==m);G===null?w=c:G.next=U,oi(c,i.memoizedState)||(On=!0),i.memoizedState=c,i.baseState=w,i.baseQueue=G,a.lastRenderedState=c}if(n=a.interleaved,n!==null){d=n;do m=d.lane,Kt.lanes|=m,Vr|=m,d=d.next;while(d!==n)}else d===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function _u(n){var i=Qn(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=a.dispatch,d=a.pending,m=i.memoizedState;if(d!==null){a.pending=null;var w=d=d.next;do m=n(m,w.action),w=w.next;while(w!==d);oi(m,i.memoizedState)||(On=!0),i.memoizedState=m,i.baseQueue===null&&(i.baseState=m),a.lastRenderedState=m}return[m,c]}function qh(){}function jh(n,i){var a=Kt,c=Qn(),d=i(),m=!oi(c.memoizedState,d);if(m&&(c.memoizedState=d,On=!0),c=c.queue,vu(Kh.bind(null,a,c,n),[n]),c.getSnapshot!==i||m||gn!==null&&gn.memoizedState.tag&1){if(a.flags|=2048,Fa(9,Yh.bind(null,a,c,d,i),void 0,null),_n===null)throw Error(t(349));(Gr&30)!==0||$h(a,i,d)}return d}function $h(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=Kt.updateQueue,i===null?(i={lastEffect:null,stores:null},Kt.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function Yh(n,i,a,c){i.value=a,i.getSnapshot=c,Zh(i)&&Jh(n)}function Kh(n,i,a){return a(function(){Zh(i)&&Jh(n)})}function Zh(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!oi(n,a)}catch{return!0}}function Jh(n){var i=Xi(n,1);i!==null&&fi(i,n,1,-1)}function Qh(n){var i=bi();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ua,lastRenderedState:n},i.queue=n,n=n.dispatch=I_.bind(null,Kt,n),[i.memoizedState,n]}function Fa(n,i,a,c){return n={tag:n,create:i,destroy:a,deps:c,next:null},i=Kt.updateQueue,i===null?(i={lastEffect:null,stores:null},Kt.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(c=a.next,a.next=n,n.next=c,i.lastEffect=n)),n}function ep(){return Qn().memoizedState}function Xo(n,i,a,c){var d=bi();Kt.flags|=n,d.memoizedState=Fa(1|i,a,void 0,c===void 0?null:c)}function qo(n,i,a,c){var d=Qn();c=c===void 0?null:c;var m=void 0;if(fn!==null){var w=fn.memoizedState;if(m=w.destroy,c!==null&&hu(c,w.deps)){d.memoizedState=Fa(i,a,m,c);return}}Kt.flags|=n,d.memoizedState=Fa(1|i,a,m,c)}function tp(n,i){return Xo(8390656,8,n,i)}function vu(n,i){return qo(2048,8,n,i)}function np(n,i){return qo(4,2,n,i)}function ip(n,i){return qo(4,4,n,i)}function rp(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function sp(n,i,a){return a=a!=null?a.concat([n]):null,qo(4,4,rp.bind(null,i,n),a)}function xu(){}function ap(n,i){var a=Qn();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&hu(i,c[1])?c[0]:(a.memoizedState=[n,i],n)}function op(n,i){var a=Qn();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&hu(i,c[1])?c[0]:(n=n(),a.memoizedState=[n,i],n)}function lp(n,i,a){return(Gr&21)===0?(n.baseState&&(n.baseState=!1,On=!0),n.memoizedState=a):(oi(a,i)||(a=It(),Kt.lanes|=a,Vr|=a,n.baseState=!0),i)}function L_(n,i){var a=et;et=a!==0&&4>a?a:4,n(!0);var c=fu.transition;fu.transition={};try{n(!1),i()}finally{et=a,fu.transition=c}}function cp(){return Qn().memoizedState}function D_(n,i,a){var c=yr(n);if(a={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null},up(n))dp(i,a);else if(a=Hh(n,i,a,c),a!==null){var d=Dn();fi(a,n,c,d),fp(a,i,c)}}function I_(n,i,a){var c=yr(n),d={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null};if(up(n))dp(i,d);else{var m=n.alternate;if(n.lanes===0&&(m===null||m.lanes===0)&&(m=i.lastRenderedReducer,m!==null))try{var w=i.lastRenderedState,U=m(w,a);if(d.hasEagerState=!0,d.eagerState=U,oi(U,w)){var G=i.interleaved;G===null?(d.next=d,au(i)):(d.next=G.next,G.next=d),i.interleaved=d;return}}catch{}finally{}a=Hh(n,i,d,c),a!==null&&(d=Dn(),fi(a,n,c,d),fp(a,i,c))}}function up(n){var i=n.alternate;return n===Kt||i!==null&&i===Kt}function dp(n,i){Da=Wo=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function fp(n,i,a){if((a&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,cn(n,a)}}var jo={readContext:Jn,useCallback:An,useContext:An,useEffect:An,useImperativeHandle:An,useInsertionEffect:An,useLayoutEffect:An,useMemo:An,useReducer:An,useRef:An,useState:An,useDebugValue:An,useDeferredValue:An,useTransition:An,useMutableSource:An,useSyncExternalStore:An,useId:An,unstable_isNewReconciler:!1},U_={readContext:Jn,useCallback:function(n,i){return bi().memoizedState=[n,i===void 0?null:i],n},useContext:Jn,useEffect:tp,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,Xo(4194308,4,rp.bind(null,i,n),a)},useLayoutEffect:function(n,i){return Xo(4194308,4,n,i)},useInsertionEffect:function(n,i){return Xo(4,2,n,i)},useMemo:function(n,i){var a=bi();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var c=bi();return i=a!==void 0?a(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=D_.bind(null,Kt,n),[c.memoizedState,n]},useRef:function(n){var i=bi();return n={current:n},i.memoizedState=n},useState:Qh,useDebugValue:xu,useDeferredValue:function(n){return bi().memoizedState=n},useTransition:function(){var n=Qh(!1),i=n[0];return n=L_.bind(null,n[1]),bi().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var c=Kt,d=bi();if(jt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),_n===null)throw Error(t(349));(Gr&30)!==0||$h(c,i,a)}d.memoizedState=a;var m={value:a,getSnapshot:i};return d.queue=m,tp(Kh.bind(null,c,m,n),[n]),c.flags|=2048,Fa(9,Yh.bind(null,c,m,a,i),void 0,null),a},useId:function(){var n=bi(),i=_n.identifierPrefix;if(jt){var a=Wi,c=Vi;a=(c&~(1<<32-Q(c)-1)).toString(32)+a,i=":"+i+"R"+a,a=Ia++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=N_++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},F_={readContext:Jn,useCallback:ap,useContext:Jn,useEffect:vu,useImperativeHandle:sp,useInsertionEffect:np,useLayoutEffect:ip,useMemo:op,useReducer:gu,useRef:ep,useState:function(){return gu(Ua)},useDebugValue:xu,useDeferredValue:function(n){var i=Qn();return lp(i,fn.memoizedState,n)},useTransition:function(){var n=gu(Ua)[0],i=Qn().memoizedState;return[n,i]},useMutableSource:qh,useSyncExternalStore:jh,useId:cp,unstable_isNewReconciler:!1},O_={readContext:Jn,useCallback:ap,useContext:Jn,useEffect:vu,useImperativeHandle:sp,useInsertionEffect:np,useLayoutEffect:ip,useMemo:op,useReducer:_u,useRef:ep,useState:function(){return _u(Ua)},useDebugValue:xu,useDeferredValue:function(n){var i=Qn();return fn===null?i.memoizedState=n:lp(i,fn.memoizedState,n)},useTransition:function(){var n=_u(Ua)[0],i=Qn().memoizedState;return[n,i]},useMutableSource:qh,useSyncExternalStore:jh,useId:cp,unstable_isNewReconciler:!1};function ci(n,i){if(n&&n.defaultProps){i=z({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function Su(n,i,a,c){i=n.memoizedState,a=a(c,i),a=a==null?i:z({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var $o={isMounted:function(n){return(n=n._reactInternals)?Ei(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var c=Dn(),d=yr(n),m=qi(c,d);m.payload=i,a!=null&&(m.callback=a),i=_r(n,m,d),i!==null&&(fi(i,n,d,c),zo(i,n,d))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var c=Dn(),d=yr(n),m=qi(c,d);m.tag=1,m.payload=i,a!=null&&(m.callback=a),i=_r(n,m,d),i!==null&&(fi(i,n,d,c),zo(i,n,d))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=Dn(),c=yr(n),d=qi(a,c);d.tag=2,i!=null&&(d.callback=i),i=_r(n,d,c),i!==null&&(fi(i,n,c,a),zo(i,n,c))}};function hp(n,i,a,c,d,m,w){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,m,w):i.prototype&&i.prototype.isPureReactComponent?!Ma(a,c)||!Ma(d,m):!0}function pp(n,i,a){var c=!1,d=pr,m=i.contextType;return typeof m=="object"&&m!==null?m=Jn(m):(d=Fn(i)?Or:wn.current,c=i.contextTypes,m=(c=c!=null)?xs(n,d):pr),i=new i(a,m),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=$o,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=d,n.__reactInternalMemoizedMaskedChildContext=m),i}function mp(n,i,a,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,c),i.state!==n&&$o.enqueueReplaceState(i,i.state,null)}function yu(n,i,a,c){var d=n.stateNode;d.props=a,d.state=n.memoizedState,d.refs={},ou(n);var m=i.contextType;typeof m=="object"&&m!==null?d.context=Jn(m):(m=Fn(i)?Or:wn.current,d.context=xs(n,m)),d.state=n.memoizedState,m=i.getDerivedStateFromProps,typeof m=="function"&&(Su(n,i,m,a),d.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof d.getSnapshotBeforeUpdate=="function"||typeof d.UNSAFE_componentWillMount!="function"&&typeof d.componentWillMount!="function"||(i=d.state,typeof d.componentWillMount=="function"&&d.componentWillMount(),typeof d.UNSAFE_componentWillMount=="function"&&d.UNSAFE_componentWillMount(),i!==d.state&&$o.enqueueReplaceState(d,d.state,null),Ho(n,a,d,c),d.state=n.memoizedState),typeof d.componentDidMount=="function"&&(n.flags|=4194308)}function Rs(n,i){try{var a="",c=i;do a+=ue(c),c=c.return;while(c);var d=a}catch(m){d=`
Error generating stack: `+m.message+`
`+m.stack}return{value:n,source:i,stack:d,digest:null}}function Mu(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function Eu(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var k_=typeof WeakMap=="function"?WeakMap:Map;function gp(n,i,a){a=qi(-1,a),a.tag=3,a.payload={element:null};var c=i.value;return a.callback=function(){tl||(tl=!0,ku=c),Eu(n,i)},a}function _p(n,i,a){a=qi(-1,a),a.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var d=i.value;a.payload=function(){return c(d)},a.callback=function(){Eu(n,i)}}var m=n.stateNode;return m!==null&&typeof m.componentDidCatch=="function"&&(a.callback=function(){Eu(n,i),typeof c!="function"&&(xr===null?xr=new Set([this]):xr.add(this));var w=i.stack;this.componentDidCatch(i.value,{componentStack:w!==null?w:""})}),a}function vp(n,i,a){var c=n.pingCache;if(c===null){c=n.pingCache=new k_;var d=new Set;c.set(i,d)}else d=c.get(i),d===void 0&&(d=new Set,c.set(i,d));d.has(a)||(d.add(a),n=J_.bind(null,n,i,a),i.then(n,n))}function xp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function Sp(n,i,a,c,d){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=qi(-1,1),i.tag=2,_r(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=d,n)}var B_=D.ReactCurrentOwner,On=!1;function Ln(n,i,a,c){i.child=n===null?zh(i,null,a,c):Es(i,n.child,a,c)}function yp(n,i,a,c,d){a=a.render;var m=i.ref;return ws(i,d),c=pu(n,i,a,c,m,d),a=mu(),n!==null&&!On?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~d,ji(n,i,d)):(jt&&a&&Zc(i),i.flags|=1,Ln(n,i,c,d),i.child)}function Mp(n,i,a,c,d){if(n===null){var m=a.type;return typeof m=="function"&&!Xu(m)&&m.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=m,Ep(n,i,m,c,d)):(n=ol(a.type,null,c,i,i.mode,d),n.ref=i.ref,n.return=i,i.child=n)}if(m=n.child,(n.lanes&d)===0){var w=m.memoizedProps;if(a=a.compare,a=a!==null?a:Ma,a(w,c)&&n.ref===i.ref)return ji(n,i,d)}return i.flags|=1,n=Er(m,c),n.ref=i.ref,n.return=i,i.child=n}function Ep(n,i,a,c,d){if(n!==null){var m=n.memoizedProps;if(Ma(m,c)&&n.ref===i.ref)if(On=!1,i.pendingProps=c=m,(n.lanes&d)!==0)(n.flags&131072)!==0&&(On=!0);else return i.lanes=n.lanes,ji(n,i,d)}return Tu(n,i,a,c,d)}function Tp(n,i,a){var c=i.pendingProps,d=c.children,m=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Gt(bs,jn),jn|=a;else{if((a&1073741824)===0)return n=m!==null?m.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Gt(bs,jn),jn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=m!==null?m.baseLanes:a,Gt(bs,jn),jn|=c}else m!==null?(c=m.baseLanes|a,i.memoizedState=null):c=a,Gt(bs,jn),jn|=c;return Ln(n,i,d,a),i.child}function wp(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function Tu(n,i,a,c,d){var m=Fn(a)?Or:wn.current;return m=xs(i,m),ws(i,d),a=pu(n,i,a,c,m,d),c=mu(),n!==null&&!On?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~d,ji(n,i,d)):(jt&&c&&Zc(i),i.flags|=1,Ln(n,i,a,d),i.child)}function Ap(n,i,a,c,d){if(Fn(a)){var m=!0;Lo(i)}else m=!1;if(ws(i,d),i.stateNode===null)Ko(n,i),pp(i,a,c),yu(i,a,c,d),c=!0;else if(n===null){var w=i.stateNode,U=i.memoizedProps;w.props=U;var G=w.context,ce=a.contextType;typeof ce=="object"&&ce!==null?ce=Jn(ce):(ce=Fn(a)?Or:wn.current,ce=xs(i,ce));var Me=a.getDerivedStateFromProps,Te=typeof Me=="function"||typeof w.getSnapshotBeforeUpdate=="function";Te||typeof w.UNSAFE_componentWillReceiveProps!="function"&&typeof w.componentWillReceiveProps!="function"||(U!==c||G!==ce)&&mp(i,w,c,ce),gr=!1;var ye=i.memoizedState;w.state=ye,Ho(i,c,w,d),G=i.memoizedState,U!==c||ye!==G||Un.current||gr?(typeof Me=="function"&&(Su(i,a,Me,c),G=i.memoizedState),(U=gr||hp(i,a,U,c,ye,G,ce))?(Te||typeof w.UNSAFE_componentWillMount!="function"&&typeof w.componentWillMount!="function"||(typeof w.componentWillMount=="function"&&w.componentWillMount(),typeof w.UNSAFE_componentWillMount=="function"&&w.UNSAFE_componentWillMount()),typeof w.componentDidMount=="function"&&(i.flags|=4194308)):(typeof w.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=G),w.props=c,w.state=G,w.context=ce,c=U):(typeof w.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{w=i.stateNode,Gh(n,i),U=i.memoizedProps,ce=i.type===i.elementType?U:ci(i.type,U),w.props=ce,Te=i.pendingProps,ye=w.context,G=a.contextType,typeof G=="object"&&G!==null?G=Jn(G):(G=Fn(a)?Or:wn.current,G=xs(i,G));var We=a.getDerivedStateFromProps;(Me=typeof We=="function"||typeof w.getSnapshotBeforeUpdate=="function")||typeof w.UNSAFE_componentWillReceiveProps!="function"&&typeof w.componentWillReceiveProps!="function"||(U!==Te||ye!==G)&&mp(i,w,c,G),gr=!1,ye=i.memoizedState,w.state=ye,Ho(i,c,w,d);var Ke=i.memoizedState;U!==Te||ye!==Ke||Un.current||gr?(typeof We=="function"&&(Su(i,a,We,c),Ke=i.memoizedState),(ce=gr||hp(i,a,ce,c,ye,Ke,G)||!1)?(Me||typeof w.UNSAFE_componentWillUpdate!="function"&&typeof w.componentWillUpdate!="function"||(typeof w.componentWillUpdate=="function"&&w.componentWillUpdate(c,Ke,G),typeof w.UNSAFE_componentWillUpdate=="function"&&w.UNSAFE_componentWillUpdate(c,Ke,G)),typeof w.componentDidUpdate=="function"&&(i.flags|=4),typeof w.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof w.componentDidUpdate!="function"||U===n.memoizedProps&&ye===n.memoizedState||(i.flags|=4),typeof w.getSnapshotBeforeUpdate!="function"||U===n.memoizedProps&&ye===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=Ke),w.props=c,w.state=Ke,w.context=G,c=ce):(typeof w.componentDidUpdate!="function"||U===n.memoizedProps&&ye===n.memoizedState||(i.flags|=4),typeof w.getSnapshotBeforeUpdate!="function"||U===n.memoizedProps&&ye===n.memoizedState||(i.flags|=1024),c=!1)}return wu(n,i,a,c,m,d)}function wu(n,i,a,c,d,m){wp(n,i);var w=(i.flags&128)!==0;if(!c&&!w)return d&&Nh(i,a,!1),ji(n,i,m);c=i.stateNode,B_.current=i;var U=w&&typeof a.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&w?(i.child=Es(i,n.child,null,m),i.child=Es(i,null,U,m)):Ln(n,i,U,m),i.memoizedState=c.state,d&&Nh(i,a,!0),i.child}function Rp(n){var i=n.stateNode;i.pendingContext?bh(n,i.pendingContext,i.pendingContext!==i.context):i.context&&bh(n,i.context,!1),lu(n,i.containerInfo)}function Cp(n,i,a,c,d){return Ms(),tu(d),i.flags|=256,Ln(n,i,a,c),i.child}var Au={dehydrated:null,treeContext:null,retryLane:0};function Ru(n){return{baseLanes:n,cachePool:null,transitions:null}}function bp(n,i,a){var c=i.pendingProps,d=Yt.current,m=!1,w=(i.flags&128)!==0,U;if((U=w)||(U=n!==null&&n.memoizedState===null?!1:(d&2)!==0),U?(m=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(d|=1),Gt(Yt,d&1),n===null)return eu(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(w=c.children,n=c.fallback,m?(c=i.mode,m=i.child,w={mode:"hidden",children:w},(c&1)===0&&m!==null?(m.childLanes=0,m.pendingProps=w):m=ll(w,c,0,null),n=jr(n,c,a,null),m.return=i,n.return=i,m.sibling=n,i.child=m,i.child.memoizedState=Ru(a),i.memoizedState=Au,n):Cu(i,w));if(d=n.memoizedState,d!==null&&(U=d.dehydrated,U!==null))return z_(n,i,w,c,U,d,a);if(m){m=c.fallback,w=i.mode,d=n.child,U=d.sibling;var G={mode:"hidden",children:c.children};return(w&1)===0&&i.child!==d?(c=i.child,c.childLanes=0,c.pendingProps=G,i.deletions=null):(c=Er(d,G),c.subtreeFlags=d.subtreeFlags&14680064),U!==null?m=Er(U,m):(m=jr(m,w,a,null),m.flags|=2),m.return=i,c.return=i,c.sibling=m,i.child=c,c=m,m=i.child,w=n.child.memoizedState,w=w===null?Ru(a):{baseLanes:w.baseLanes|a,cachePool:null,transitions:w.transitions},m.memoizedState=w,m.childLanes=n.childLanes&~a,i.memoizedState=Au,c}return m=n.child,n=m.sibling,c=Er(m,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=a),c.return=i,c.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=c,i.memoizedState=null,c}function Cu(n,i){return i=ll({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function Yo(n,i,a,c){return c!==null&&tu(c),Es(i,n.child,null,a),n=Cu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function z_(n,i,a,c,d,m,w){if(a)return i.flags&256?(i.flags&=-257,c=Mu(Error(t(422))),Yo(n,i,w,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(m=c.fallback,d=i.mode,c=ll({mode:"visible",children:c.children},d,0,null),m=jr(m,d,w,null),m.flags|=2,c.return=i,m.return=i,c.sibling=m,i.child=c,(i.mode&1)!==0&&Es(i,n.child,null,w),i.child.memoizedState=Ru(w),i.memoizedState=Au,m);if((i.mode&1)===0)return Yo(n,i,w,null);if(d.data==="$!"){if(c=d.nextSibling&&d.nextSibling.dataset,c)var U=c.dgst;return c=U,m=Error(t(419)),c=Mu(m,c,void 0),Yo(n,i,w,c)}if(U=(w&n.childLanes)!==0,On||U){if(c=_n,c!==null){switch(w&-w){case 4:d=2;break;case 16:d=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:d=32;break;case 536870912:d=268435456;break;default:d=0}d=(d&(c.suspendedLanes|w))!==0?0:d,d!==0&&d!==m.retryLane&&(m.retryLane=d,Xi(n,d),fi(c,n,d,-1))}return Wu(),c=Mu(Error(t(421))),Yo(n,i,w,c)}return d.data==="$?"?(i.flags|=128,i.child=n.child,i=Q_.bind(null,n),d._reactRetry=i,null):(n=m.treeContext,qn=fr(d.nextSibling),Xn=i,jt=!0,li=null,n!==null&&(Kn[Zn++]=Vi,Kn[Zn++]=Wi,Kn[Zn++]=kr,Vi=n.id,Wi=n.overflow,kr=i),i=Cu(i,c.children),i.flags|=4096,i)}function Pp(n,i,a){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),su(n.return,i,a)}function bu(n,i,a,c,d){var m=n.memoizedState;m===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:a,tailMode:d}:(m.isBackwards=i,m.rendering=null,m.renderingStartTime=0,m.last=c,m.tail=a,m.tailMode=d)}function Np(n,i,a){var c=i.pendingProps,d=c.revealOrder,m=c.tail;if(Ln(n,i,c.children,a),c=Yt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Pp(n,a,i);else if(n.tag===19)Pp(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(Gt(Yt,c),(i.mode&1)===0)i.memoizedState=null;else switch(d){case"forwards":for(a=i.child,d=null;a!==null;)n=a.alternate,n!==null&&Go(n)===null&&(d=a),a=a.sibling;a=d,a===null?(d=i.child,i.child=null):(d=a.sibling,a.sibling=null),bu(i,!1,d,a,m);break;case"backwards":for(a=null,d=i.child,i.child=null;d!==null;){if(n=d.alternate,n!==null&&Go(n)===null){i.child=d;break}n=d.sibling,d.sibling=a,a=d,d=n}bu(i,!0,a,null,m);break;case"together":bu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Ko(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function ji(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),Vr|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=Er(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=Er(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function H_(n,i,a){switch(i.tag){case 3:Rp(i),Ms();break;case 5:Xh(i);break;case 1:Fn(i.type)&&Lo(i);break;case 4:lu(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,d=i.memoizedProps.value;Gt(ko,c._currentValue),c._currentValue=d;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(Gt(Yt,Yt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?bp(n,i,a):(Gt(Yt,Yt.current&1),n=ji(n,i,a),n!==null?n.sibling:null);Gt(Yt,Yt.current&1);break;case 19:if(c=(a&i.childLanes)!==0,(n.flags&128)!==0){if(c)return Np(n,i,a);i.flags|=128}if(d=i.memoizedState,d!==null&&(d.rendering=null,d.tail=null,d.lastEffect=null),Gt(Yt,Yt.current),c)break;return null;case 22:case 23:return i.lanes=0,Tp(n,i,a)}return ji(n,i,a)}var Lp,Pu,Dp,Ip;Lp=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},Pu=function(){},Dp=function(n,i,a,c){var d=n.memoizedProps;if(d!==c){n=i.stateNode,Hr(Ci.current);var m=null;switch(a){case"input":d=Ze(n,d),c=Ze(n,c),m=[];break;case"select":d=z({},d,{value:void 0}),c=z({},c,{value:void 0}),m=[];break;case"textarea":d=an(n,d),c=an(n,c),m=[];break;default:typeof d.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=bo)}ge(a,c);var w;a=null;for(ce in d)if(!c.hasOwnProperty(ce)&&d.hasOwnProperty(ce)&&d[ce]!=null)if(ce==="style"){var U=d[ce];for(w in U)U.hasOwnProperty(w)&&(a||(a={}),a[w]="")}else ce!=="dangerouslySetInnerHTML"&&ce!=="children"&&ce!=="suppressContentEditableWarning"&&ce!=="suppressHydrationWarning"&&ce!=="autoFocus"&&(o.hasOwnProperty(ce)?m||(m=[]):(m=m||[]).push(ce,null));for(ce in c){var G=c[ce];if(U=d?.[ce],c.hasOwnProperty(ce)&&G!==U&&(G!=null||U!=null))if(ce==="style")if(U){for(w in U)!U.hasOwnProperty(w)||G&&G.hasOwnProperty(w)||(a||(a={}),a[w]="");for(w in G)G.hasOwnProperty(w)&&U[w]!==G[w]&&(a||(a={}),a[w]=G[w])}else a||(m||(m=[]),m.push(ce,a)),a=G;else ce==="dangerouslySetInnerHTML"?(G=G?G.__html:void 0,U=U?U.__html:void 0,G!=null&&U!==G&&(m=m||[]).push(ce,G)):ce==="children"?typeof G!="string"&&typeof G!="number"||(m=m||[]).push(ce,""+G):ce!=="suppressContentEditableWarning"&&ce!=="suppressHydrationWarning"&&(o.hasOwnProperty(ce)?(G!=null&&ce==="onScroll"&&Wt("scroll",n),m||U===G||(m=[])):(m=m||[]).push(ce,G))}a&&(m=m||[]).push("style",a);var ce=m;(i.updateQueue=ce)&&(i.flags|=4)}},Ip=function(n,i,a,c){a!==c&&(i.flags|=4)};function Oa(n,i){if(!jt)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var c=null;a!==null;)a.alternate!==null&&(c=a),a=a.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function Rn(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,c=0;if(i)for(var d=n.child;d!==null;)a|=d.lanes|d.childLanes,c|=d.subtreeFlags&14680064,c|=d.flags&14680064,d.return=n,d=d.sibling;else for(d=n.child;d!==null;)a|=d.lanes|d.childLanes,c|=d.subtreeFlags,c|=d.flags,d.return=n,d=d.sibling;return n.subtreeFlags|=c,n.childLanes=a,i}function G_(n,i,a){var c=i.pendingProps;switch(Jc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Rn(i),null;case 1:return Fn(i.type)&&No(),Rn(i),null;case 3:return c=i.stateNode,As(),Xt(Un),Xt(wn),du(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(Fo(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,li!==null&&(Hu(li),li=null))),Pu(n,i),Rn(i),null;case 5:cu(i);var d=Hr(La.current);if(a=i.type,n!==null&&i.stateNode!=null)Dp(n,i,a,c,d),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return Rn(i),null}if(n=Hr(Ci.current),Fo(i)){c=i.stateNode,a=i.type;var m=i.memoizedProps;switch(c[Ri]=i,c[Ra]=m,n=(i.mode&1)!==0,a){case"dialog":Wt("cancel",c),Wt("close",c);break;case"iframe":case"object":case"embed":Wt("load",c);break;case"video":case"audio":for(d=0;d<Ta.length;d++)Wt(Ta[d],c);break;case"source":Wt("error",c);break;case"img":case"image":case"link":Wt("error",c),Wt("load",c);break;case"details":Wt("toggle",c);break;case"input":ct(c,m),Wt("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!m.multiple},Wt("invalid",c);break;case"textarea":xn(c,m),Wt("invalid",c)}ge(a,m),d=null;for(var w in m)if(m.hasOwnProperty(w)){var U=m[w];w==="children"?typeof U=="string"?c.textContent!==U&&(m.suppressHydrationWarning!==!0&&Co(c.textContent,U,n),d=["children",U]):typeof U=="number"&&c.textContent!==""+U&&(m.suppressHydrationWarning!==!0&&Co(c.textContent,U,n),d=["children",""+U]):o.hasOwnProperty(w)&&U!=null&&w==="onScroll"&&Wt("scroll",c)}switch(a){case"input":Xe(c),yt(c,m,!0);break;case"textarea":Xe(c),Sn(c);break;case"select":case"option":break;default:typeof m.onClick=="function"&&(c.onclick=bo)}c=d,i.updateQueue=c,c!==null&&(i.flags|=4)}else{w=d.nodeType===9?d:d.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=kt(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=w.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=w.createElement(a,{is:c.is}):(n=w.createElement(a),a==="select"&&(w=n,c.multiple?w.multiple=!0:c.size&&(w.size=c.size))):n=w.createElementNS(n,a),n[Ri]=i,n[Ra]=c,Lp(n,i,!1,!1),i.stateNode=n;e:{switch(w=Ce(a,c),a){case"dialog":Wt("cancel",n),Wt("close",n),d=c;break;case"iframe":case"object":case"embed":Wt("load",n),d=c;break;case"video":case"audio":for(d=0;d<Ta.length;d++)Wt(Ta[d],n);d=c;break;case"source":Wt("error",n),d=c;break;case"img":case"image":case"link":Wt("error",n),Wt("load",n),d=c;break;case"details":Wt("toggle",n),d=c;break;case"input":ct(n,c),d=Ze(n,c),Wt("invalid",n);break;case"option":d=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},d=z({},c,{value:void 0}),Wt("invalid",n);break;case"textarea":xn(n,c),d=an(n,c),Wt("invalid",n);break;default:d=c}ge(a,d),U=d;for(m in U)if(U.hasOwnProperty(m)){var G=U[m];m==="style"?ne(n,G):m==="dangerouslySetInnerHTML"?(G=G?G.__html:void 0,G!=null&&Jt(n,G)):m==="children"?typeof G=="string"?(a!=="textarea"||G!=="")&&it(n,G):typeof G=="number"&&it(n,""+G):m!=="suppressContentEditableWarning"&&m!=="suppressHydrationWarning"&&m!=="autoFocus"&&(o.hasOwnProperty(m)?G!=null&&m==="onScroll"&&Wt("scroll",n):G!=null&&B(n,m,G,w))}switch(a){case"input":Xe(n),yt(n,c,!1);break;case"textarea":Xe(n),Sn(n);break;case"option":c.value!=null&&n.setAttribute("value",""+_e(c.value));break;case"select":n.multiple=!!c.multiple,m=c.value,m!=null?zt(n,!!c.multiple,m,!1):c.defaultValue!=null&&zt(n,!!c.multiple,c.defaultValue,!0);break;default:typeof d.onClick=="function"&&(n.onclick=bo)}switch(a){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return Rn(i),null;case 6:if(n&&i.stateNode!=null)Ip(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(a=Hr(La.current),Hr(Ci.current),Fo(i)){if(c=i.stateNode,a=i.memoizedProps,c[Ri]=i,(m=c.nodeValue!==a)&&(n=Xn,n!==null))switch(n.tag){case 3:Co(c.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Co(c.nodeValue,a,(n.mode&1)!==0)}m&&(i.flags|=4)}else c=(a.nodeType===9?a:a.ownerDocument).createTextNode(c),c[Ri]=i,i.stateNode=c}return Rn(i),null;case 13:if(Xt(Yt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(jt&&qn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)Oh(),Ms(),i.flags|=98560,m=!1;else if(m=Fo(i),c!==null&&c.dehydrated!==null){if(n===null){if(!m)throw Error(t(318));if(m=i.memoizedState,m=m!==null?m.dehydrated:null,!m)throw Error(t(317));m[Ri]=i}else Ms(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Rn(i),m=!1}else li!==null&&(Hu(li),li=null),m=!0;if(!m)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Yt.current&1)!==0?hn===0&&(hn=3):Wu())),i.updateQueue!==null&&(i.flags|=4),Rn(i),null);case 4:return As(),Pu(n,i),n===null&&wa(i.stateNode.containerInfo),Rn(i),null;case 10:return ru(i.type._context),Rn(i),null;case 17:return Fn(i.type)&&No(),Rn(i),null;case 19:if(Xt(Yt),m=i.memoizedState,m===null)return Rn(i),null;if(c=(i.flags&128)!==0,w=m.rendering,w===null)if(c)Oa(m,!1);else{if(hn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(w=Go(n),w!==null){for(i.flags|=128,Oa(m,!1),c=w.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=a,a=i.child;a!==null;)m=a,n=c,m.flags&=14680066,w=m.alternate,w===null?(m.childLanes=0,m.lanes=n,m.child=null,m.subtreeFlags=0,m.memoizedProps=null,m.memoizedState=null,m.updateQueue=null,m.dependencies=null,m.stateNode=null):(m.childLanes=w.childLanes,m.lanes=w.lanes,m.child=w.child,m.subtreeFlags=0,m.deletions=null,m.memoizedProps=w.memoizedProps,m.memoizedState=w.memoizedState,m.updateQueue=w.updateQueue,m.type=w.type,n=w.dependencies,m.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return Gt(Yt,Yt.current&1|2),i.child}n=n.sibling}m.tail!==null&&qt()>Ps&&(i.flags|=128,c=!0,Oa(m,!1),i.lanes=4194304)}else{if(!c)if(n=Go(w),n!==null){if(i.flags|=128,c=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),Oa(m,!0),m.tail===null&&m.tailMode==="hidden"&&!w.alternate&&!jt)return Rn(i),null}else 2*qt()-m.renderingStartTime>Ps&&a!==1073741824&&(i.flags|=128,c=!0,Oa(m,!1),i.lanes=4194304);m.isBackwards?(w.sibling=i.child,i.child=w):(a=m.last,a!==null?a.sibling=w:i.child=w,m.last=w)}return m.tail!==null?(i=m.tail,m.rendering=i,m.tail=i.sibling,m.renderingStartTime=qt(),i.sibling=null,a=Yt.current,Gt(Yt,c?a&1|2:a&1),i):(Rn(i),null);case 22:case 23:return Vu(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(jn&1073741824)!==0&&(Rn(i),i.subtreeFlags&6&&(i.flags|=8192)):Rn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function V_(n,i){switch(Jc(i),i.tag){case 1:return Fn(i.type)&&No(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return As(),Xt(Un),Xt(wn),du(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return cu(i),null;case 13:if(Xt(Yt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Ms()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Xt(Yt),null;case 4:return As(),null;case 10:return ru(i.type._context),null;case 22:case 23:return Vu(),null;case 24:return null;default:return null}}var Zo=!1,Cn=!1,W_=typeof WeakSet=="function"?WeakSet:Set,qe=null;function Cs(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(c){tn(n,i,c)}else a.current=null}function Nu(n,i,a){try{a()}catch(c){tn(n,i,c)}}var Up=!1;function X_(n,i){if(Vc=_o,n=hh(),Uc(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var c=a.getSelection&&a.getSelection();if(c&&c.rangeCount!==0){a=c.anchorNode;var d=c.anchorOffset,m=c.focusNode;c=c.focusOffset;try{a.nodeType,m.nodeType}catch{a=null;break e}var w=0,U=-1,G=-1,ce=0,Me=0,Te=n,ye=null;t:for(;;){for(var We;Te!==a||d!==0&&Te.nodeType!==3||(U=w+d),Te!==m||c!==0&&Te.nodeType!==3||(G=w+c),Te.nodeType===3&&(w+=Te.nodeValue.length),(We=Te.firstChild)!==null;)ye=Te,Te=We;for(;;){if(Te===n)break t;if(ye===a&&++ce===d&&(U=w),ye===m&&++Me===c&&(G=w),(We=Te.nextSibling)!==null)break;Te=ye,ye=Te.parentNode}Te=We}a=U===-1||G===-1?null:{start:U,end:G}}else a=null}a=a||{start:0,end:0}}else a=null;for(Wc={focusedElem:n,selectionRange:a},_o=!1,qe=i;qe!==null;)if(i=qe,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,qe=n;else for(;qe!==null;){i=qe;try{var Ke=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(Ke!==null){var Qe=Ke.memoizedProps,sn=Ke.memoizedState,re=i.stateNode,j=re.getSnapshotBeforeUpdate(i.elementType===i.type?Qe:ci(i.type,Qe),sn);re.__reactInternalSnapshotBeforeUpdate=j}break;case 3:var oe=i.stateNode.containerInfo;oe.nodeType===1?oe.textContent="":oe.nodeType===9&&oe.documentElement&&oe.removeChild(oe.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Re){tn(i,i.return,Re)}if(n=i.sibling,n!==null){n.return=i.return,qe=n;break}qe=i.return}return Ke=Up,Up=!1,Ke}function ka(n,i,a){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var d=c=c.next;do{if((d.tag&n)===n){var m=d.destroy;d.destroy=void 0,m!==void 0&&Nu(i,a,m)}d=d.next}while(d!==c)}}function Jo(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var c=a.create;a.destroy=c()}a=a.next}while(a!==i)}}function Lu(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function Fp(n){var i=n.alternate;i!==null&&(n.alternate=null,Fp(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Ri],delete i[Ra],delete i[$c],delete i[R_],delete i[C_])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Op(n){return n.tag===5||n.tag===3||n.tag===4}function kp(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Op(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Du(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=bo));else if(c!==4&&(n=n.child,n!==null))for(Du(n,i,a),n=n.sibling;n!==null;)Du(n,i,a),n=n.sibling}function Iu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(Iu(n,i,a),n=n.sibling;n!==null;)Iu(n,i,a),n=n.sibling}var yn=null,ui=!1;function vr(n,i,a){for(a=a.child;a!==null;)Bp(n,i,a),a=a.sibling}function Bp(n,i,a){if(ae&&typeof ae.onCommitFiberUnmount=="function")try{ae.onCommitFiberUnmount(H,a)}catch{}switch(a.tag){case 5:Cn||Cs(a,i);case 6:var c=yn,d=ui;yn=null,vr(n,i,a),yn=c,ui=d,yn!==null&&(ui?(n=yn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):yn.removeChild(a.stateNode));break;case 18:yn!==null&&(ui?(n=yn,a=a.stateNode,n.nodeType===8?jc(n.parentNode,a):n.nodeType===1&&jc(n,a),ga(n)):jc(yn,a.stateNode));break;case 4:c=yn,d=ui,yn=a.stateNode.containerInfo,ui=!0,vr(n,i,a),yn=c,ui=d;break;case 0:case 11:case 14:case 15:if(!Cn&&(c=a.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){d=c=c.next;do{var m=d,w=m.destroy;m=m.tag,w!==void 0&&((m&2)!==0||(m&4)!==0)&&Nu(a,i,w),d=d.next}while(d!==c)}vr(n,i,a);break;case 1:if(!Cn&&(Cs(a,i),c=a.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=a.memoizedProps,c.state=a.memoizedState,c.componentWillUnmount()}catch(U){tn(a,i,U)}vr(n,i,a);break;case 21:vr(n,i,a);break;case 22:a.mode&1?(Cn=(c=Cn)||a.memoizedState!==null,vr(n,i,a),Cn=c):vr(n,i,a);break;default:vr(n,i,a)}}function zp(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new W_),i.forEach(function(c){var d=ev.bind(null,n,c);a.has(c)||(a.add(c),c.then(d,d))})}}function di(n,i){var a=i.deletions;if(a!==null)for(var c=0;c<a.length;c++){var d=a[c];try{var m=n,w=i,U=w;e:for(;U!==null;){switch(U.tag){case 5:yn=U.stateNode,ui=!1;break e;case 3:yn=U.stateNode.containerInfo,ui=!0;break e;case 4:yn=U.stateNode.containerInfo,ui=!0;break e}U=U.return}if(yn===null)throw Error(t(160));Bp(m,w,d),yn=null,ui=!1;var G=d.alternate;G!==null&&(G.return=null),d.return=null}catch(ce){tn(d,i,ce)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)Hp(i,n),i=i.sibling}function Hp(n,i){var a=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(di(i,n),Pi(n),c&4){try{ka(3,n,n.return),Jo(3,n)}catch(Qe){tn(n,n.return,Qe)}try{ka(5,n,n.return)}catch(Qe){tn(n,n.return,Qe)}}break;case 1:di(i,n),Pi(n),c&512&&a!==null&&Cs(a,a.return);break;case 5:if(di(i,n),Pi(n),c&512&&a!==null&&Cs(a,a.return),n.flags&32){var d=n.stateNode;try{it(d,"")}catch(Qe){tn(n,n.return,Qe)}}if(c&4&&(d=n.stateNode,d!=null)){var m=n.memoizedProps,w=a!==null?a.memoizedProps:m,U=n.type,G=n.updateQueue;if(n.updateQueue=null,G!==null)try{U==="input"&&m.type==="radio"&&m.name!=null&&dt(d,m),Ce(U,w);var ce=Ce(U,m);for(w=0;w<G.length;w+=2){var Me=G[w],Te=G[w+1];Me==="style"?ne(d,Te):Me==="dangerouslySetInnerHTML"?Jt(d,Te):Me==="children"?it(d,Te):B(d,Me,Te,ce)}switch(U){case"input":Bt(d,m);break;case"textarea":q(d,m);break;case"select":var ye=d._wrapperState.wasMultiple;d._wrapperState.wasMultiple=!!m.multiple;var We=m.value;We!=null?zt(d,!!m.multiple,We,!1):ye!==!!m.multiple&&(m.defaultValue!=null?zt(d,!!m.multiple,m.defaultValue,!0):zt(d,!!m.multiple,m.multiple?[]:"",!1))}d[Ra]=m}catch(Qe){tn(n,n.return,Qe)}}break;case 6:if(di(i,n),Pi(n),c&4){if(n.stateNode===null)throw Error(t(162));d=n.stateNode,m=n.memoizedProps;try{d.nodeValue=m}catch(Qe){tn(n,n.return,Qe)}}break;case 3:if(di(i,n),Pi(n),c&4&&a!==null&&a.memoizedState.isDehydrated)try{ga(i.containerInfo)}catch(Qe){tn(n,n.return,Qe)}break;case 4:di(i,n),Pi(n);break;case 13:di(i,n),Pi(n),d=n.child,d.flags&8192&&(m=d.memoizedState!==null,d.stateNode.isHidden=m,!m||d.alternate!==null&&d.alternate.memoizedState!==null||(Ou=qt())),c&4&&zp(n);break;case 22:if(Me=a!==null&&a.memoizedState!==null,n.mode&1?(Cn=(ce=Cn)||Me,di(i,n),Cn=ce):di(i,n),Pi(n),c&8192){if(ce=n.memoizedState!==null,(n.stateNode.isHidden=ce)&&!Me&&(n.mode&1)!==0)for(qe=n,Me=n.child;Me!==null;){for(Te=qe=Me;qe!==null;){switch(ye=qe,We=ye.child,ye.tag){case 0:case 11:case 14:case 15:ka(4,ye,ye.return);break;case 1:Cs(ye,ye.return);var Ke=ye.stateNode;if(typeof Ke.componentWillUnmount=="function"){c=ye,a=ye.return;try{i=c,Ke.props=i.memoizedProps,Ke.state=i.memoizedState,Ke.componentWillUnmount()}catch(Qe){tn(c,a,Qe)}}break;case 5:Cs(ye,ye.return);break;case 22:if(ye.memoizedState!==null){Wp(Te);continue}}We!==null?(We.return=ye,qe=We):Wp(Te)}Me=Me.sibling}e:for(Me=null,Te=n;;){if(Te.tag===5){if(Me===null){Me=Te;try{d=Te.stateNode,ce?(m=d.style,typeof m.setProperty=="function"?m.setProperty("display","none","important"):m.display="none"):(U=Te.stateNode,G=Te.memoizedProps.style,w=G!=null&&G.hasOwnProperty("display")?G.display:null,U.style.display=A("display",w))}catch(Qe){tn(n,n.return,Qe)}}}else if(Te.tag===6){if(Me===null)try{Te.stateNode.nodeValue=ce?"":Te.memoizedProps}catch(Qe){tn(n,n.return,Qe)}}else if((Te.tag!==22&&Te.tag!==23||Te.memoizedState===null||Te===n)&&Te.child!==null){Te.child.return=Te,Te=Te.child;continue}if(Te===n)break e;for(;Te.sibling===null;){if(Te.return===null||Te.return===n)break e;Me===Te&&(Me=null),Te=Te.return}Me===Te&&(Me=null),Te.sibling.return=Te.return,Te=Te.sibling}}break;case 19:di(i,n),Pi(n),c&4&&zp(n);break;case 21:break;default:di(i,n),Pi(n)}}function Pi(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(Op(a)){var c=a;break e}a=a.return}throw Error(t(160))}switch(c.tag){case 5:var d=c.stateNode;c.flags&32&&(it(d,""),c.flags&=-33);var m=kp(n);Iu(n,m,d);break;case 3:case 4:var w=c.stateNode.containerInfo,U=kp(n);Du(n,U,w);break;default:throw Error(t(161))}}catch(G){tn(n,n.return,G)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function q_(n,i,a){qe=n,Gp(n)}function Gp(n,i,a){for(var c=(n.mode&1)!==0;qe!==null;){var d=qe,m=d.child;if(d.tag===22&&c){var w=d.memoizedState!==null||Zo;if(!w){var U=d.alternate,G=U!==null&&U.memoizedState!==null||Cn;U=Zo;var ce=Cn;if(Zo=w,(Cn=G)&&!ce)for(qe=d;qe!==null;)w=qe,G=w.child,w.tag===22&&w.memoizedState!==null?Xp(d):G!==null?(G.return=w,qe=G):Xp(d);for(;m!==null;)qe=m,Gp(m),m=m.sibling;qe=d,Zo=U,Cn=ce}Vp(n)}else(d.subtreeFlags&8772)!==0&&m!==null?(m.return=d,qe=m):Vp(n)}}function Vp(n){for(;qe!==null;){var i=qe;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Cn||Jo(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!Cn)if(a===null)c.componentDidMount();else{var d=i.elementType===i.type?a.memoizedProps:ci(i.type,a.memoizedProps);c.componentDidUpdate(d,a.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var m=i.updateQueue;m!==null&&Wh(i,m,c);break;case 3:var w=i.updateQueue;if(w!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}Wh(i,w,a)}break;case 5:var U=i.stateNode;if(a===null&&i.flags&4){a=U;var G=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":G.autoFocus&&a.focus();break;case"img":G.src&&(a.src=G.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var ce=i.alternate;if(ce!==null){var Me=ce.memoizedState;if(Me!==null){var Te=Me.dehydrated;Te!==null&&ga(Te)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Cn||i.flags&512&&Lu(i)}catch(ye){tn(i,i.return,ye)}}if(i===n){qe=null;break}if(a=i.sibling,a!==null){a.return=i.return,qe=a;break}qe=i.return}}function Wp(n){for(;qe!==null;){var i=qe;if(i===n){qe=null;break}var a=i.sibling;if(a!==null){a.return=i.return,qe=a;break}qe=i.return}}function Xp(n){for(;qe!==null;){var i=qe;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{Jo(4,i)}catch(G){tn(i,a,G)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var d=i.return;try{c.componentDidMount()}catch(G){tn(i,d,G)}}var m=i.return;try{Lu(i)}catch(G){tn(i,m,G)}break;case 5:var w=i.return;try{Lu(i)}catch(G){tn(i,w,G)}}}catch(G){tn(i,i.return,G)}if(i===n){qe=null;break}var U=i.sibling;if(U!==null){U.return=i.return,qe=U;break}qe=i.return}}var j_=Math.ceil,Qo=D.ReactCurrentDispatcher,Uu=D.ReactCurrentOwner,ei=D.ReactCurrentBatchConfig,At=0,_n=null,on=null,Mn=0,jn=0,bs=hr(0),hn=0,Ba=null,Vr=0,el=0,Fu=0,za=null,kn=null,Ou=0,Ps=1/0,$i=null,tl=!1,ku=null,xr=null,nl=!1,Sr=null,il=0,Ha=0,Bu=null,rl=-1,sl=0;function Dn(){return(At&6)!==0?qt():rl!==-1?rl:rl=qt()}function yr(n){return(n.mode&1)===0?1:(At&2)!==0&&Mn!==0?Mn&-Mn:P_.transition!==null?(sl===0&&(sl=It()),sl):(n=et,n!==0||(n=window.event,n=n===void 0?16:jf(n.type)),n)}function fi(n,i,a,c){if(50<Ha)throw Ha=0,Bu=null,Error(t(185));Qt(n,a,c),((At&2)===0||n!==_n)&&(n===_n&&((At&2)===0&&(el|=a),hn===4&&Mr(n,Mn)),Bn(n,c),a===1&&At===0&&(i.mode&1)===0&&(Ps=qt()+500,Do&&mr()))}function Bn(n,i){var a=n.callbackNode;vt(n,i);var c=_t(n,n===_n?Mn:0);if(c===0)a!==null&&da(a),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(a!=null&&da(a),i===1)n.tag===0?b_(jp.bind(null,n)):Lh(jp.bind(null,n)),w_(function(){(At&6)===0&&mr()}),a=null;else{switch(wi(c)){case 1:a=fa;break;case 4:a=po;break;case 16:a=cs;break;case 536870912:a=R;break;default:a=cs}a=tm(a,qp.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function qp(n,i){if(rl=-1,sl=0,(At&6)!==0)throw Error(t(327));var a=n.callbackNode;if(Ns()&&n.callbackNode!==a)return null;var c=_t(n,n===_n?Mn:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=al(n,c);else{i=c;var d=At;At|=2;var m=Yp();(_n!==n||Mn!==i)&&($i=null,Ps=qt()+500,Xr(n,i));do try{K_();break}catch(U){$p(n,U)}while(!0);iu(),Qo.current=m,At=d,on!==null?i=0:(_n=null,Mn=0,i=hn)}if(i!==0){if(i===2&&(d=Ht(n),d!==0&&(c=d,i=zu(n,d))),i===1)throw a=Ba,Xr(n,0),Mr(n,c),Bn(n,qt()),a;if(i===6)Mr(n,c);else{if(d=n.current.alternate,(c&30)===0&&!$_(d)&&(i=al(n,c),i===2&&(m=Ht(n),m!==0&&(c=m,i=zu(n,m))),i===1))throw a=Ba,Xr(n,0),Mr(n,c),Bn(n,qt()),a;switch(n.finishedWork=d,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:qr(n,kn,$i);break;case 3:if(Mr(n,c),(c&130023424)===c&&(i=Ou+500-qt(),10<i)){if(_t(n,0)!==0)break;if(d=n.suspendedLanes,(d&c)!==c){Dn(),n.pingedLanes|=n.suspendedLanes&d;break}n.timeoutHandle=qc(qr.bind(null,n,kn,$i),i);break}qr(n,kn,$i);break;case 4:if(Mr(n,c),(c&4194240)===c)break;for(i=n.eventTimes,d=-1;0<c;){var w=31-Q(c);m=1<<w,w=i[w],w>d&&(d=w),c&=~m}if(c=d,c=qt()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*j_(c/1960))-c,10<c){n.timeoutHandle=qc(qr.bind(null,n,kn,$i),c);break}qr(n,kn,$i);break;case 5:qr(n,kn,$i);break;default:throw Error(t(329))}}}return Bn(n,qt()),n.callbackNode===a?qp.bind(null,n):null}function zu(n,i){var a=za;return n.current.memoizedState.isDehydrated&&(Xr(n,i).flags|=256),n=al(n,i),n!==2&&(i=kn,kn=a,i!==null&&Hu(i)),n}function Hu(n){kn===null?kn=n:kn.push.apply(kn,n)}function $_(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var c=0;c<a.length;c++){var d=a[c],m=d.getSnapshot;d=d.value;try{if(!oi(m(),d))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Mr(n,i){for(i&=~Fu,i&=~el,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-Q(i),c=1<<a;n[a]=-1,i&=~c}}function jp(n){if((At&6)!==0)throw Error(t(327));Ns();var i=_t(n,0);if((i&1)===0)return Bn(n,qt()),null;var a=al(n,i);if(n.tag!==0&&a===2){var c=Ht(n);c!==0&&(i=c,a=zu(n,c))}if(a===1)throw a=Ba,Xr(n,0),Mr(n,i),Bn(n,qt()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,qr(n,kn,$i),Bn(n,qt()),null}function Gu(n,i){var a=At;At|=1;try{return n(i)}finally{At=a,At===0&&(Ps=qt()+500,Do&&mr())}}function Wr(n){Sr!==null&&Sr.tag===0&&(At&6)===0&&Ns();var i=At;At|=1;var a=ei.transition,c=et;try{if(ei.transition=null,et=1,n)return n()}finally{et=c,ei.transition=a,At=i,(At&6)===0&&mr()}}function Vu(){jn=bs.current,Xt(bs)}function Xr(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,T_(a)),on!==null)for(a=on.return;a!==null;){var c=a;switch(Jc(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&No();break;case 3:As(),Xt(Un),Xt(wn),du();break;case 5:cu(c);break;case 4:As();break;case 13:Xt(Yt);break;case 19:Xt(Yt);break;case 10:ru(c.type._context);break;case 22:case 23:Vu()}a=a.return}if(_n=n,on=n=Er(n.current,null),Mn=jn=i,hn=0,Ba=null,Fu=el=Vr=0,kn=za=null,zr!==null){for(i=0;i<zr.length;i++)if(a=zr[i],c=a.interleaved,c!==null){a.interleaved=null;var d=c.next,m=a.pending;if(m!==null){var w=m.next;m.next=d,c.next=w}a.pending=c}zr=null}return n}function $p(n,i){do{var a=on;try{if(iu(),Vo.current=jo,Wo){for(var c=Kt.memoizedState;c!==null;){var d=c.queue;d!==null&&(d.pending=null),c=c.next}Wo=!1}if(Gr=0,gn=fn=Kt=null,Da=!1,Ia=0,Uu.current=null,a===null||a.return===null){hn=1,Ba=i,on=null;break}e:{var m=n,w=a.return,U=a,G=i;if(i=Mn,U.flags|=32768,G!==null&&typeof G=="object"&&typeof G.then=="function"){var ce=G,Me=U,Te=Me.tag;if((Me.mode&1)===0&&(Te===0||Te===11||Te===15)){var ye=Me.alternate;ye?(Me.updateQueue=ye.updateQueue,Me.memoizedState=ye.memoizedState,Me.lanes=ye.lanes):(Me.updateQueue=null,Me.memoizedState=null)}var We=xp(w);if(We!==null){We.flags&=-257,Sp(We,w,U,m,i),We.mode&1&&vp(m,ce,i),i=We,G=ce;var Ke=i.updateQueue;if(Ke===null){var Qe=new Set;Qe.add(G),i.updateQueue=Qe}else Ke.add(G);break e}else{if((i&1)===0){vp(m,ce,i),Wu();break e}G=Error(t(426))}}else if(jt&&U.mode&1){var sn=xp(w);if(sn!==null){(sn.flags&65536)===0&&(sn.flags|=256),Sp(sn,w,U,m,i),tu(Rs(G,U));break e}}m=G=Rs(G,U),hn!==4&&(hn=2),za===null?za=[m]:za.push(m),m=w;do{switch(m.tag){case 3:m.flags|=65536,i&=-i,m.lanes|=i;var re=gp(m,G,i);Vh(m,re);break e;case 1:U=G;var j=m.type,oe=m.stateNode;if((m.flags&128)===0&&(typeof j.getDerivedStateFromError=="function"||oe!==null&&typeof oe.componentDidCatch=="function"&&(xr===null||!xr.has(oe)))){m.flags|=65536,i&=-i,m.lanes|=i;var Re=_p(m,U,i);Vh(m,Re);break e}}m=m.return}while(m!==null)}Zp(a)}catch(tt){i=tt,on===a&&a!==null&&(on=a=a.return);continue}break}while(!0)}function Yp(){var n=Qo.current;return Qo.current=jo,n===null?jo:n}function Wu(){(hn===0||hn===3||hn===2)&&(hn=4),_n===null||(Vr&268435455)===0&&(el&268435455)===0||Mr(_n,Mn)}function al(n,i){var a=At;At|=2;var c=Yp();(_n!==n||Mn!==i)&&($i=null,Xr(n,i));do try{Y_();break}catch(d){$p(n,d)}while(!0);if(iu(),At=a,Qo.current=c,on!==null)throw Error(t(261));return _n=null,Mn=0,hn}function Y_(){for(;on!==null;)Kp(on)}function K_(){for(;on!==null&&!Ur();)Kp(on)}function Kp(n){var i=em(n.alternate,n,jn);n.memoizedProps=n.pendingProps,i===null?Zp(n):on=i,Uu.current=null}function Zp(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=G_(a,i,jn),a!==null){on=a;return}}else{if(a=V_(a,i),a!==null){a.flags&=32767,on=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{hn=6,on=null;return}}if(i=i.sibling,i!==null){on=i;return}on=i=n}while(i!==null);hn===0&&(hn=5)}function qr(n,i,a){var c=et,d=ei.transition;try{ei.transition=null,et=1,Z_(n,i,a,c)}finally{ei.transition=d,et=c}return null}function Z_(n,i,a,c){do Ns();while(Sr!==null);if((At&6)!==0)throw Error(t(327));a=n.finishedWork;var d=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var m=a.lanes|a.childLanes;if(Ye(n,m),n===_n&&(on=_n=null,Mn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||nl||(nl=!0,tm(cs,function(){return Ns(),null})),m=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||m){m=ei.transition,ei.transition=null;var w=et;et=1;var U=At;At|=4,Uu.current=null,X_(n,a),Hp(a,n),__(Wc),_o=!!Vc,Wc=Vc=null,n.current=a,q_(a),Ec(),At=U,et=w,ei.transition=m}else n.current=a;if(nl&&(nl=!1,Sr=n,il=d),m=n.pendingLanes,m===0&&(xr=null),ie(a.stateNode),Bn(n,qt()),i!==null)for(c=n.onRecoverableError,a=0;a<i.length;a++)d=i[a],c(d.value,{componentStack:d.stack,digest:d.digest});if(tl)throw tl=!1,n=ku,ku=null,n;return(il&1)!==0&&n.tag!==0&&Ns(),m=n.pendingLanes,(m&1)!==0?n===Bu?Ha++:(Ha=0,Bu=n):Ha=0,mr(),null}function Ns(){if(Sr!==null){var n=wi(il),i=ei.transition,a=et;try{if(ei.transition=null,et=16>n?16:n,Sr===null)var c=!1;else{if(n=Sr,Sr=null,il=0,(At&6)!==0)throw Error(t(331));var d=At;for(At|=4,qe=n.current;qe!==null;){var m=qe,w=m.child;if((qe.flags&16)!==0){var U=m.deletions;if(U!==null){for(var G=0;G<U.length;G++){var ce=U[G];for(qe=ce;qe!==null;){var Me=qe;switch(Me.tag){case 0:case 11:case 15:ka(8,Me,m)}var Te=Me.child;if(Te!==null)Te.return=Me,qe=Te;else for(;qe!==null;){Me=qe;var ye=Me.sibling,We=Me.return;if(Fp(Me),Me===ce){qe=null;break}if(ye!==null){ye.return=We,qe=ye;break}qe=We}}}var Ke=m.alternate;if(Ke!==null){var Qe=Ke.child;if(Qe!==null){Ke.child=null;do{var sn=Qe.sibling;Qe.sibling=null,Qe=sn}while(Qe!==null)}}qe=m}}if((m.subtreeFlags&2064)!==0&&w!==null)w.return=m,qe=w;else e:for(;qe!==null;){if(m=qe,(m.flags&2048)!==0)switch(m.tag){case 0:case 11:case 15:ka(9,m,m.return)}var re=m.sibling;if(re!==null){re.return=m.return,qe=re;break e}qe=m.return}}var j=n.current;for(qe=j;qe!==null;){w=qe;var oe=w.child;if((w.subtreeFlags&2064)!==0&&oe!==null)oe.return=w,qe=oe;else e:for(w=j;qe!==null;){if(U=qe,(U.flags&2048)!==0)try{switch(U.tag){case 0:case 11:case 15:Jo(9,U)}}catch(tt){tn(U,U.return,tt)}if(U===w){qe=null;break e}var Re=U.sibling;if(Re!==null){Re.return=U.return,qe=Re;break e}qe=U.return}}if(At=d,mr(),ae&&typeof ae.onPostCommitFiberRoot=="function")try{ae.onPostCommitFiberRoot(H,n)}catch{}c=!0}return c}finally{et=a,ei.transition=i}}return!1}function Jp(n,i,a){i=Rs(a,i),i=gp(n,i,1),n=_r(n,i,1),i=Dn(),n!==null&&(Qt(n,1,i),Bn(n,i))}function tn(n,i,a){if(n.tag===3)Jp(n,n,a);else for(;i!==null;){if(i.tag===3){Jp(i,n,a);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(xr===null||!xr.has(c))){n=Rs(a,n),n=_p(i,n,1),i=_r(i,n,1),n=Dn(),i!==null&&(Qt(i,1,n),Bn(i,n));break}}i=i.return}}function J_(n,i,a){var c=n.pingCache;c!==null&&c.delete(i),i=Dn(),n.pingedLanes|=n.suspendedLanes&a,_n===n&&(Mn&a)===a&&(hn===4||hn===3&&(Mn&130023424)===Mn&&500>qt()-Ou?Xr(n,0):Fu|=a),Bn(n,i)}function Qp(n,i){i===0&&((n.mode&1)===0?i=1:(i=nt,nt<<=1,(nt&130023424)===0&&(nt=4194304)));var a=Dn();n=Xi(n,i),n!==null&&(Qt(n,i,a),Bn(n,a))}function Q_(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),Qp(n,a)}function ev(n,i){var a=0;switch(n.tag){case 13:var c=n.stateNode,d=n.memoizedState;d!==null&&(a=d.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),Qp(n,a)}var em;em=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||Un.current)On=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return On=!1,H_(n,i,a);On=(n.flags&131072)!==0}else On=!1,jt&&(i.flags&1048576)!==0&&Dh(i,Uo,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;Ko(n,i),n=i.pendingProps;var d=xs(i,wn.current);ws(i,a),d=pu(null,i,c,n,d,a);var m=mu();return i.flags|=1,typeof d=="object"&&d!==null&&typeof d.render=="function"&&d.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Fn(c)?(m=!0,Lo(i)):m=!1,i.memoizedState=d.state!==null&&d.state!==void 0?d.state:null,ou(i),d.updater=$o,i.stateNode=d,d._reactInternals=i,yu(i,c,n,a),i=wu(null,i,c,!0,m,a)):(i.tag=0,jt&&m&&Zc(i),Ln(null,i,d,a),i=i.child),i;case 16:c=i.elementType;e:{switch(Ko(n,i),n=i.pendingProps,d=c._init,c=d(c._payload),i.type=c,d=i.tag=nv(c),n=ci(c,n),d){case 0:i=Tu(null,i,c,n,a);break e;case 1:i=Ap(null,i,c,n,a);break e;case 11:i=yp(null,i,c,n,a);break e;case 14:i=Mp(null,i,c,ci(c.type,n),a);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:ci(c,d),Tu(n,i,c,d,a);case 1:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:ci(c,d),Ap(n,i,c,d,a);case 3:e:{if(Rp(i),n===null)throw Error(t(387));c=i.pendingProps,m=i.memoizedState,d=m.element,Gh(n,i),Ho(i,c,null,a);var w=i.memoizedState;if(c=w.element,m.isDehydrated)if(m={element:c,isDehydrated:!1,cache:w.cache,pendingSuspenseBoundaries:w.pendingSuspenseBoundaries,transitions:w.transitions},i.updateQueue.baseState=m,i.memoizedState=m,i.flags&256){d=Rs(Error(t(423)),i),i=Cp(n,i,c,a,d);break e}else if(c!==d){d=Rs(Error(t(424)),i),i=Cp(n,i,c,a,d);break e}else for(qn=fr(i.stateNode.containerInfo.firstChild),Xn=i,jt=!0,li=null,a=zh(i,null,c,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Ms(),c===d){i=ji(n,i,a);break e}Ln(n,i,c,a)}i=i.child}return i;case 5:return Xh(i),n===null&&eu(i),c=i.type,d=i.pendingProps,m=n!==null?n.memoizedProps:null,w=d.children,Xc(c,d)?w=null:m!==null&&Xc(c,m)&&(i.flags|=32),wp(n,i),Ln(n,i,w,a),i.child;case 6:return n===null&&eu(i),null;case 13:return bp(n,i,a);case 4:return lu(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=Es(i,null,c,a):Ln(n,i,c,a),i.child;case 11:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:ci(c,d),yp(n,i,c,d,a);case 7:return Ln(n,i,i.pendingProps,a),i.child;case 8:return Ln(n,i,i.pendingProps.children,a),i.child;case 12:return Ln(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(c=i.type._context,d=i.pendingProps,m=i.memoizedProps,w=d.value,Gt(ko,c._currentValue),c._currentValue=w,m!==null)if(oi(m.value,w)){if(m.children===d.children&&!Un.current){i=ji(n,i,a);break e}}else for(m=i.child,m!==null&&(m.return=i);m!==null;){var U=m.dependencies;if(U!==null){w=m.child;for(var G=U.firstContext;G!==null;){if(G.context===c){if(m.tag===1){G=qi(-1,a&-a),G.tag=2;var ce=m.updateQueue;if(ce!==null){ce=ce.shared;var Me=ce.pending;Me===null?G.next=G:(G.next=Me.next,Me.next=G),ce.pending=G}}m.lanes|=a,G=m.alternate,G!==null&&(G.lanes|=a),su(m.return,a,i),U.lanes|=a;break}G=G.next}}else if(m.tag===10)w=m.type===i.type?null:m.child;else if(m.tag===18){if(w=m.return,w===null)throw Error(t(341));w.lanes|=a,U=w.alternate,U!==null&&(U.lanes|=a),su(w,a,i),w=m.sibling}else w=m.child;if(w!==null)w.return=m;else for(w=m;w!==null;){if(w===i){w=null;break}if(m=w.sibling,m!==null){m.return=w.return,w=m;break}w=w.return}m=w}Ln(n,i,d.children,a),i=i.child}return i;case 9:return d=i.type,c=i.pendingProps.children,ws(i,a),d=Jn(d),c=c(d),i.flags|=1,Ln(n,i,c,a),i.child;case 14:return c=i.type,d=ci(c,i.pendingProps),d=ci(c.type,d),Mp(n,i,c,d,a);case 15:return Ep(n,i,i.type,i.pendingProps,a);case 17:return c=i.type,d=i.pendingProps,d=i.elementType===c?d:ci(c,d),Ko(n,i),i.tag=1,Fn(c)?(n=!0,Lo(i)):n=!1,ws(i,a),pp(i,c,d),yu(i,c,d,a),wu(null,i,c,!0,n,a);case 19:return Np(n,i,a);case 22:return Tp(n,i,a)}throw Error(t(156,i.tag))};function tm(n,i){return ua(n,i)}function tv(n,i,a,c){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ti(n,i,a,c){return new tv(n,i,a,c)}function Xu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function nv(n){if(typeof n=="function")return Xu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===te)return 11;if(n===ee)return 14}return 2}function Er(n,i){var a=n.alternate;return a===null?(a=ti(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function ol(n,i,a,c,d,m){var w=2;if(c=n,typeof n=="function")Xu(n)&&(w=1);else if(typeof n=="string")w=5;else e:switch(n){case x:return jr(a.children,d,m,i);case b:w=8,d|=8;break;case K:return n=ti(12,a,i,d|2),n.elementType=K,n.lanes=m,n;case V:return n=ti(13,a,i,d),n.elementType=V,n.lanes=m,n;case se:return n=ti(19,a,i,d),n.elementType=se,n.lanes=m,n;case X:return ll(a,d,m,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case k:w=10;break e;case Z:w=9;break e;case te:w=11;break e;case ee:w=14;break e;case de:w=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=ti(w,a,i,d),i.elementType=n,i.type=c,i.lanes=m,i}function jr(n,i,a,c){return n=ti(7,n,c,i),n.lanes=a,n}function ll(n,i,a,c){return n=ti(22,n,c,i),n.elementType=X,n.lanes=a,n.stateNode={isHidden:!1},n}function qu(n,i,a){return n=ti(6,n,null,i),n.lanes=a,n}function ju(n,i,a){return i=ti(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function iv(n,i,a,c,d){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Nt(0),this.expirationTimes=Nt(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Nt(0),this.identifierPrefix=c,this.onRecoverableError=d,this.mutableSourceEagerHydrationData=null}function $u(n,i,a,c,d,m,w,U,G){return n=new iv(n,i,a,U,G),i===1?(i=1,m===!0&&(i|=8)):i=0,m=ti(3,null,null,i),n.current=m,m.stateNode=n,m.memoizedState={element:c,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},ou(m),n}function rv(n,i,a){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:L,key:c==null?null:""+c,children:n,containerInfo:i,implementation:a}}function nm(n){if(!n)return pr;n=n._reactInternals;e:{if(Ei(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Fn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(Fn(a))return Ph(n,a,i)}return i}function im(n,i,a,c,d,m,w,U,G){return n=$u(a,c,!0,n,d,m,w,U,G),n.context=nm(null),a=n.current,c=Dn(),d=yr(a),m=qi(c,d),m.callback=i??null,_r(a,m,d),n.current.lanes=d,Qt(n,d,c),Bn(n,c),n}function cl(n,i,a,c){var d=i.current,m=Dn(),w=yr(d);return a=nm(a),i.context===null?i.context=a:i.pendingContext=a,i=qi(m,w),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=_r(d,i,w),n!==null&&(fi(n,d,w,m),zo(n,d,w)),w}function ul(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function rm(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function Yu(n,i){rm(n,i),(n=n.alternate)&&rm(n,i)}function sv(){return null}var sm=typeof reportError=="function"?reportError:function(n){console.error(n)};function Ku(n){this._internalRoot=n}dl.prototype.render=Ku.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));cl(n,i,null,null)},dl.prototype.unmount=Ku.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;Wr(function(){cl(null,n,null,null)}),i[Hi]=null}};function dl(n){this._internalRoot=n}dl.prototype.unstable_scheduleHydration=function(n){if(n){var i=Ai();n={blockedOn:null,target:n,priority:i};for(var a=0;a<cr.length&&i!==0&&i<cr[a].priority;a++);cr.splice(a,0,n),a===0&&Xf(n)}};function Zu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function fl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function am(){}function av(n,i,a,c,d){if(d){if(typeof c=="function"){var m=c;c=function(){var ce=ul(w);m.call(ce)}}var w=im(i,c,n,0,null,!1,!1,"",am);return n._reactRootContainer=w,n[Hi]=w.current,wa(n.nodeType===8?n.parentNode:n),Wr(),w}for(;d=n.lastChild;)n.removeChild(d);if(typeof c=="function"){var U=c;c=function(){var ce=ul(G);U.call(ce)}}var G=$u(n,0,!1,null,null,!1,!1,"",am);return n._reactRootContainer=G,n[Hi]=G.current,wa(n.nodeType===8?n.parentNode:n),Wr(function(){cl(i,G,a,c)}),G}function hl(n,i,a,c,d){var m=a._reactRootContainer;if(m){var w=m;if(typeof d=="function"){var U=d;d=function(){var G=ul(w);U.call(G)}}cl(i,w,n,d)}else w=av(a,i,n,d,c);return ul(w)}un=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=rt(i.pendingLanes);a!==0&&(cn(i,a|1),Bn(i,qt()),(At&6)===0&&(Ps=qt()+500,mr()))}break;case 13:Wr(function(){var c=Xi(n,1);if(c!==null){var d=Dn();fi(c,n,1,d)}}),Yu(n,1)}},or=function(n){if(n.tag===13){var i=Xi(n,134217728);if(i!==null){var a=Dn();fi(i,n,134217728,a)}Yu(n,134217728)}},ai=function(n){if(n.tag===13){var i=yr(n),a=Xi(n,i);if(a!==null){var c=Dn();fi(a,n,i,c)}Yu(n,i)}},Ai=function(){return et},Mt=function(n,i){var a=et;try{return et=n,i()}finally{et=a}},me=function(n,i,a){switch(i){case"input":if(Bt(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var c=a[i];if(c!==n&&c.form===n.form){var d=Po(c);if(!d)throw Error(t(90));Ie(c),Bt(c,d)}}}break;case"textarea":q(n,a);break;case"select":i=a.value,i!=null&&zt(n,!!a.multiple,i,!1)}},we=Gu,Ue=Wr;var ov={usingClientEntryPoint:!1,Events:[Ca,_s,Po,fe,xe,Gu]},Ga={findFiberByHostInstance:Fr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},lv={bundleType:Ga.bundleType,version:Ga.version,rendererPackageName:Ga.rendererPackageName,rendererConfig:Ga.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:D.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=ca(n),n===null?null:n.stateNode},findFiberByHostInstance:Ga.findFiberByHostInstance||sv,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var pl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!pl.isDisabled&&pl.supportsFiber)try{H=pl.inject(lv),ae=pl}catch{}}return zn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ov,zn.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Zu(i))throw Error(t(200));return rv(n,i,null,a)},zn.createRoot=function(n,i){if(!Zu(n))throw Error(t(299));var a=!1,c="",d=sm;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(d=i.onRecoverableError)),i=$u(n,1,!1,null,null,a,!1,c,d),n[Hi]=i.current,wa(n.nodeType===8?n.parentNode:n),new Ku(i)},zn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=ca(i),n=n===null?null:n.stateNode,n},zn.flushSync=function(n){return Wr(n)},zn.hydrate=function(n,i,a){if(!fl(i))throw Error(t(200));return hl(null,n,i,!0,a)},zn.hydrateRoot=function(n,i,a){if(!Zu(n))throw Error(t(405));var c=a!=null&&a.hydratedSources||null,d=!1,m="",w=sm;if(a!=null&&(a.unstable_strictMode===!0&&(d=!0),a.identifierPrefix!==void 0&&(m=a.identifierPrefix),a.onRecoverableError!==void 0&&(w=a.onRecoverableError)),i=im(i,null,n,1,a??null,d,!1,m,w),n[Hi]=i.current,wa(n),c)for(n=0;n<c.length;n++)a=c[n],d=a._getVersion,d=d(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,d]:i.mutableSourceEagerHydrationData.push(a,d);return new dl(i)},zn.render=function(n,i,a){if(!fl(i))throw Error(t(200));return hl(null,n,i,!1,a)},zn.unmountComponentAtNode=function(n){if(!fl(n))throw Error(t(40));return n._reactRootContainer?(Wr(function(){hl(null,null,n,!1,function(){n._reactRootContainer=null,n[Hi]=null})}),!0):!1},zn.unstable_batchedUpdates=Gu,zn.unstable_renderSubtreeIntoContainer=function(n,i,a,c){if(!fl(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return hl(n,i,a,!1,c)},zn.version="18.3.1-next-f1338f8080-20240426",zn}var pm;function gv(){if(pm)return ed.exports;pm=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),ed.exports=mv(),ed.exports}var mm;function _v(){if(mm)return ml;mm=1;var s=gv();return ml.createRoot=s.createRoot,ml.hydrateRoot=s.hydrateRoot,ml}var vv=_v();const nc="cami_hud_pw_v1",b0="cami_hud_settings_v1",P0="../data/council/status.json",N0="https://ntfy.sh",xv=25e3,Za={};function br(s,e){const t=Za[s];if(t)for(const r of t)try{r(e)}catch{}}let ic="",Qr="",rc="",sc="",js=null,ql="",gm=null,to=null,Fd="";const _m=new Set;function Js(){try{return JSON.parse(localStorage.getItem(b0)||"{}")}catch{return{}}}function Sv(s){const e=Js();localStorage.setItem(b0,JSON.stringify({...e,...s}))}function Qs(){if(ic)return ic;try{return localStorage.getItem(nc)||""}catch{return""}}function L0(s,e){ic=s;try{e&&s?localStorage.setItem(nc,s):s||localStorage.removeItem(nc)}catch{}}function yv(){ic="",Qr="",rc="",sc="",js=null;try{localStorage.removeItem(nc)}catch{}D0(),br("conn",{state:"error",detail:"locked"})}function Od(){return ql}function jl(s){const e=atob(s),t=new Uint8Array(new ArrayBuffer(e.length));for(let r=0;r<e.length;r++)t[r]=e.charCodeAt(r);return t}function Mv(s){const e="=".repeat((4-s.length%4)%4),t=(s+e).replace(/-/g,"+").replace(/_/g,"/");return jl(t)}async function Ev(s,e){if(!s||s.v!==1||s.alg!=="AES-256-GCM")throw new Error("Unsupported status envelope");const t=new TextEncoder,r=await crypto.subtle.importKey("raw",t.encode(e),"PBKDF2",!1,["deriveKey"]),o=await crypto.subtle.deriveKey({name:"PBKDF2",salt:jl(s.salt),iterations:s.iter,hash:"SHA-256"},r,{name:"AES-GCM",length:256},!1,["decrypt"]),l=await crypto.subtle.decrypt({name:"AES-GCM",iv:jl(s.iv)},o,jl(s.ct));return new TextDecoder().decode(l)}function Tv(s){const e=String(s.generated_at||s.updated||"");let t=[];if(Array.isArray(s.funnel))t=s.funnel;else if(s.funnel&&typeof s.funnel=="object"){const T=s.funnel;t=["filling","ready_for_review","tailored","applied","oa","interview","offer","rejected"].filter(S=>S in T).map(S=>({stage:S.replace(/_/g," "),count:Number(T[S]||0)}))}let r=s.week;if(!r&&s.week_mix&&typeof s.week_mix=="object"){const T=s.week_mix;r={reach:Number(T.reach||0),target:Number(T.target||0),safety:Number(T.safety||0),goal:{reach:3,target:4,safety:3}}}let o=s.today;if(!o&&("plan"in s||"plan_actions"in s)){const T=[];typeof s.plan=="string"&&s.plan.trim()&&T.push({id:"plan",title:s.plan.trim(),detail:s.plan.trim()}),Array.isArray(s.plan_actions)&&s.plan_actions.forEach((v,S)=>{let P="";if(typeof v=="string")P=v;else if(v&&typeof v=="object"){const B=v;P=String(B.title||B.text||B.do||B.action||JSON.stringify(v))}else P=String(v);T.push({id:`plan-${S+1}`,title:P,detail:typeof v=="string"?v:JSON.stringify(v)})}),o={plan:T}}const l=Array.isArray(s.builds)?s.builds.map(T=>{if(!(typeof T.phase=="string"||"done"in T))return T;const S=Number(T.done||0),P=Number(T.total||0),B=typeof T.phase=="string"?T.phase:"";return{id:String(T.id||T.name||""),name:String(T.name||""),state:String(T.state||""),phase:S,phases_total:P,cost:Number(T.cost||0),phases:Array.isArray(T.phases)?T.phases:B?[{title:B,state:String(T.state||"")}]:[]}}):[],u=Array.isArray(s.ready)?s.ready.filter(T=>T&&T.id).map(T=>{const v=String(T.label||""),[S,P]=v.includes(" - ")?v.split(" - ",2):["",v||String(T.id)];return{id:String(T.id),kind:String(T.kind||T.type||""),company:String(T.company??S),title:String(T.title??P)}}):[],f=Array.isArray(s.needs)?s.needs.map(T=>({qid:String(T.qid||""),question:String(T.question||""),ref:T.ref?String(T.ref):void 0,kind:T.kind?String(T.kind):void 0,created:T.created?String(T.created):void 0})):[],h=Array.isArray(s.manual_apps)?s.manual_apps:[],p={};if(s.threads&&typeof s.threads=="object")for(const[T,v]of Object.entries(s.threads))Array.isArray(v)?p[T]=v.map(S=>String(S)).join(`
`):typeof v=="string"?p[T]=v:p[T]=JSON.stringify(v);const g=Array.isArray(s.activity)?s.activity.map((T,v)=>{if("text"in T&&!("line"in T))return T;const S=String(T.line||""),P=String(T.item||"");let B="",D=S;if(S.startsWith("[")&&S.includes("]")){const F=S.indexOf("]");B=S.slice(1,F),D=S.slice(F+1).trim()}return{id:P||`activity-${v+1}`,ts:B,text:P?`${P}: ${D}`:D}}):[];let y=[];Array.isArray(s.company_check)?y=s.company_check:typeof s.company_check=="string"&&s.company_check.trim()&&(y=[{id:"company_check",company:"Company check",note:s.company_check.trim()}]);const _=s.app_metrics&&typeof s.app_metrics=="object"?s.app_metrics:void 0,M={generated_at:e,today:o,funnel:t,week:r,builds:l,ready:u,needs:f,company_check:y,activity:g,manual_apps:h,app_metrics:_,threads:p},E={needs:f.length,ready:u.length,builds_running:l.filter(T=>T.state==="building"||T.state==="planning").length};return{status:M,counts:E,ask_topic:String(s.ask_topic||""),council_pin:String(s.council_pin||""),vapid_public_key:String(s.vapid_public_key||"")}}function D0(){to&&(to.close(),to=null,Fd="")}function wv(s){if(!s)return;const t=(Js().ntfy_base||N0).replace(/\/+$/,""),r=`${s}-reply`;if(!(to&&Fd===r)){D0(),Fd=r;try{const o=new EventSource(`${t}/${encodeURIComponent(r)}/sse`);o.onmessage=l=>{try{const u=JSON.parse(l.data);if(u.event!=="message"||!u.message||u.id&&_m.has(u.id))return;u.id&&_m.add(u.id),br("reply",{text:u.message,ts:(u.time||Math.floor(Date.now()/1e3))*1e3})}catch{}},to=o}catch{}}}function Av(s,e){if(!s)return[];const t=["today","funnel","week","builds","ready","needs","company","activity","manual"],r={today:"today",funnel:"funnel",week:"week",builds:"builds",ready:"ready",needs:"needs",company:"company_check",activity:"activity",manual:"manual_apps"};return t.filter(o=>JSON.stringify(s[r[o]])!==JSON.stringify(e[r[o]]))}async function $s(s){const e=s??Qs();if(!e)throw ql="",br("conn",{state:"error",detail:"locked"}),new Error("locked");const r=Js().status_url||P0,o=r.includes("?")?"&":"?";br("conn",{state:js?"live":"connecting",detail:"fetching"});const l=await fetch(`${r}${o}t=${Date.now()}`,{cache:"no-store"});if(!l.ok)throw br("conn",{state:"retrying",detail:`HTTP ${l.status}`}),new Error(`Status fetch failed (${l.status})`);const u=await l.json();let f="";try{f=await Ev(u,e)}catch{throw ql="Wrong password — couldn't decrypt status.",br("conn",{state:"error",detail:"wrong password"}),new Error("wrong_password")}ql="";const h=JSON.parse(f),p=Tv(h);Qr=p.ask_topic,rc=p.council_pin,sc=p.vapid_public_key;const g=Av(js?.status??null,p.status),y={status:p.status,counts:p.counts,changed:g};return js=y,br("conn",{state:"live",detail:"ok"}),br("status",y),Qr&&wv(Qr),Rv(),y}function Rv(){gm===null&&(gm=window.setInterval(()=>{document.visibilityState!=="hidden"&&Qs()&&$s().catch(()=>{})},xv))}const Cv=["https://ntfy.envs.net","https://ntfy.adminforge.de"];function bv(){const e=(Js().ntfy_base||"").replace(/\/+$/,""),t=[...Cv];return e&&!/ntfy\.sh$/i.test(e)&&!t.includes(e)&&t.unshift(e),t}async function I0(s){if(!Qr)throw new Error("Not connected to council topic yet.");const e=rc?`${s} #${rc}`:s;let t="";for(const r of bv())try{const o=await fetch(`${r}/${encodeURIComponent(Qr)}`,{method:"POST",body:e});if(o.ok)return;t=`HTTP ${o.status}`}catch(o){t=o instanceof Error?o.message:String(o)}throw new Error(`Couldn't send to Cami (${t||"network error"}). Check your connection and try again.`)}function Pv(s){const e=s.trim().replace(/\s+/g," ");if(!e)throw new Error("Empty command");const t=e.toLowerCase();return/^approve (apps|emails|all)$/.test(t)?{kind:"approve",body:t}:/^answer [A-Za-z0-9_-]+ .+/.test(e)?{kind:"answer",body:e}:/^(manual_applied|mark_applied) [A-Za-z0-9_-]+$/.test(e)?{kind:"manual_applied",body:e}:t.startsWith("ask ")&&e.length>4?{kind:"ask",body:e}:t.startsWith("cami ")&&e.length>5?{kind:"ask",body:`ask ${e.slice(5)}`}:{kind:"ask",body:`ask ${e}`}}function U0(){return!!navigator.standalone||window.matchMedia?.("(display-mode: standalone)")?.matches===!0}function F0(){const s=navigator.userAgent||"";return/iPhone|iPad|iPod/i.test(s)}async function vm(){if(typeof window>"u"||!("serviceWorker"in navigator))return"unsupported";if(F0()&&!U0())return"needs-home-screen";if(!("PushManager"in window)||!("Notification"in window))return"unsupported";if(Notification.permission==="denied")return"denied";try{if(await(await navigator.serviceWorker.getRegistration())?.pushManager.getSubscription()&&Notification.permission==="granted")return"enabled"}catch{}return"prompt"}async function Nv(){if(!("serviceWorker"in navigator))return{ok:!1,message:"Service Worker not supported in this browser.",state:"unsupported"};if(F0()&&!U0())return{ok:!1,message:"On iPhone, tap Share -> Add to Home Screen first, then open Cami from your Home Screen and tap Push.",state:"needs-home-screen"};if(!("PushManager"in window)||!("Notification"in window))return{ok:!1,message:"Web Push is not supported in this browser.",state:"unsupported"};if(!sc)return{ok:!1,message:"VAPID key not loaded yet — unlock and wait for live status.",state:"prompt"};const s=await Notification.requestPermission();if(s!=="granted")return{ok:!1,message:"Notification permission was not granted.",state:s==="denied"?"denied":"prompt"};const e=await navigator.serviceWorker.ready;let t=await e.pushManager.getSubscription();return t||(t=await e.pushManager.subscribe({userVisibleOnly:!0,applicationServerKey:Mv(sc)})),await I0(`subscribe ${JSON.stringify(t.toJSON())}`),{ok:!0,message:"Push notifications enabled for this device.",state:"enabled"}}const $t={async getStatus(){if(js)return js;if(!Qs())return null;try{return await $s()}catch{return null}},async runCommand(s){const e=Pv(s);return await I0(e.body),e.kind!=="ask"&&window.setTimeout(()=>void $s().catch(()=>{}),4500),{kind:e.kind,body_preview:e.body}},async speak(s){if("speechSynthesis"in window&&s){window.speechSynthesis.cancel();const e=new SpeechSynthesisUtterance(s);window.speechSynthesis.speak(e)}},async ttsAudio(){return null},async stopSpeaking(){"speechSynthesis"in window&&window.speechSynthesis.cancel()},async listenVoice(){throw new Error("Use the browser microphone button.")},async stopListening(){},async getHostedUiInfo(){return{available:!1,version:"web-pwa"}},async checkUpdate(){return{available:!1,version:"web-pwa",notes:"Web PWA updates automatically on reload."}},async installUpdate(){return window.location.reload(),!0},async getSettings(){const s=Js();return{status_url:s.status_url||P0,ntfy_base:s.ntfy_base||N0,has_password:!!Qs(),has_ntfy_topic:!!Qr,has_openai_key:!1,voice:s.voice||"nova",muted:s.muted??!0,wake_word:!1,reduce_motion:s.reduce_motion??!1,cami_api_url:s.cami_api_url||"",has_cami_password:!1}},async saveSettings(s){const e={};s.status_url!==void 0&&(e.status_url=s.status_url),s.ntfy_base!==void 0&&(e.ntfy_base=s.ntfy_base),s.voice!==void 0&&(e.voice=s.voice),s.muted!==void 0&&(e.muted=s.muted),s.reduce_motion!==void 0&&(e.reduce_motion=s.reduce_motion),s.cami_api_url!==void 0&&(e.cami_api_url=s.cami_api_url),Sv(e),s.password&&(L0(s.password,!0),await $s(s.password))},async openUrl(s){/^https?:\/\//i.test(s)&&window.open(s,"_blank","noopener,noreferrer")},async openTarget(s){const e=typeof s.url=="string"?s.url:"";/^https?:\/\//i.test(e)&&window.open(e,"_blank","noopener,noreferrer")},async camiTasks(){const s=Js();if(!s.cami_api_url)return{running:[],history:[],browser:null,live_url:""};try{const e=await fetch(`${s.cami_api_url.replace(/\/+$/,"")}/api/tasks`);return e.ok?await e.json():{running:[],history:[],browser:null,live_url:""}}catch{return{running:[],history:[],browser:null,live_url:""}}},async camiStop(){return{ok:!1,error:"Connect Cami API URL in Settings to stop remote tasks."}},async camiTakeover(){return{ok:!1,error:"Connect Cami API URL in Settings for browser takeover."}},async camiHandback(){return{ok:!1,error:"Connect Cami API URL in Settings for browser handback."}},async on(s,e){return Za[s]||(Za[s]=new Set),Za[s].add(e),()=>{Za[s]?.delete(e)}}},Lv=1200;function Dv(){const[s,e]=Be.useState(new Set),t=Be.useRef(new Map),r=Be.useCallback(o=>{if(o.length){e(l=>new Set([...l,...o]));for(const l of o)clearTimeout(t.current.get(l)),t.current.set(l,setTimeout(()=>{t.current.delete(l),e(u=>{const f=new Set(u);return f.delete(l),f})},Lv))}},[]);return Be.useEffect(()=>()=>t.current.forEach(clearTimeout),[]),{pulsing:s,pulse:r}}const O0="Voice capture unavailable; type with Cmd/Ctrl+K.";let id=!1;function Iv(s){return id?($t.stopListening(),!1):(id=!0,$t.listenVoice().then(e=>{const t=e.trim();t?s.onFinal(t):s.onError("No speech detected.")}).catch(e=>{const t=String(e instanceof Error?e.message:e).replace(/^Error:\s*/i,"");s.onError(t||O0)}).finally(()=>{id=!1,s.onEnd?.()}),!0)}function Uv(s){const e=atob(s),t=new Uint8Array(e.length);for(let r=0;r<e.length;r++)t[r]=e.charCodeAt(r);return t.buffer}class Fv{ctx=null;source=null;analyser=null;rafId=null;fallbackTimer=null;seq=0;levelRef;onState;ipc;constructor(e,t,r){this.ipc=e,this.levelRef=t,this.onState=r}stop(){if(this.seq++,this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null),this.fallbackTimer!==null&&(window.clearInterval(this.fallbackTimer),this.fallbackTimer=null),this.source){try{this.source.onended=null,this.source.stop(),this.source.disconnect()}catch{}this.source=null}this.levelRef.current=0,this.onState(!1),this.ipc.stopSpeaking().catch(()=>{})}async playReply(e,t){this.stop();const r=this.seq;if(t.muted||!e.trim())return;let o=null;try{o=await this.ipc.ttsAudio(e,t.voice)}catch{o=null}if(r!==this.seq)return;const l=window.AudioContext||window.webkitAudioContext;if(o&&l)try{this.ctx||(this.ctx=new l),this.ctx.state==="suspended"&&await this.ctx.resume().catch(()=>{});const f=await this.ctx.decodeAudioData(Uv(o));if(r!==this.seq)return;const h=this.ctx.createAnalyser();h.fftSize=256,h.smoothingTimeConstant=.65;const p=this.ctx.createBufferSource();p.buffer=f,p.connect(h),h.connect(this.ctx.destination),this.source=p,this.analyser=h,this.onState(!0);const g=new Uint8Array(h.fftSize),y=()=>{if(r!==this.seq||!this.analyser)return;this.analyser.getByteTimeDomainData(g);let _=0;for(let T=0;T<g.length;T++){const v=(g[T]-128)/128;_+=v*v}const M=Math.sqrt(_/g.length),E=Math.min(1,M*5.2);this.levelRef.current=this.levelRef.current*.35+E*.65,this.rafId=requestAnimationFrame(y)};this.rafId=requestAnimationFrame(y),await new Promise(_=>{p.onended=()=>_(),p.start(0)}),r===this.seq&&(this.rafId!==null&&cancelAnimationFrame(this.rafId),this.rafId=null,this.source=null,this.levelRef.current=0,this.onState(!1));return}catch{}if(r!==this.seq)return;this.onState(!0);let u=0;this.fallbackTimer=window.setInterval(()=>{r===this.seq&&(u+=.35,this.levelRef.current=.28+.32*Math.abs(Math.sin(u)*Math.cos(u*.43)))},50);try{await this.ipc.speak(e)}catch{}finally{r===this.seq&&(this.fallbackTimer!==null&&(window.clearInterval(this.fallbackTimer),this.fallbackTimer=null),this.levelRef.current=0,this.onState(!1))}}}const rd=s=>typeof s=="string"?s:"";function Ov(s){let e;try{e=JSON.parse(s)}catch{return null}if(!e||typeof e!="object"||Array.isArray(e)||e.cami!==1)return null;const t=e,r=t.action&&typeof t.action=="object"&&!Array.isArray(t.action)?t.action:null;return{say:rd(t.say),show:rd(t.show),action:r,task_id:rd(t.task_id)||null,needs_approval:t.needs_approval===!0}}const kv=s=>!!s&&("open"in s||"open_app"in s);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Nf="188",Bv=0,xm=1,zv=2,$l=1,Hv=2,Ja=3,es=0,Vn=1,er=2,Ys=0,no=1,io=2,Sm=3,ym=4,Gv=5,qs=100,Vv=101,Wv=102,Xv=103,qv=104,jv=200,$v=201,Yv=202,Kv=203,k0=204,B0=205,Zv=206,Jv=207,Qv=208,ex=209,tx=210,nx=211,ix=212,rx=213,sx=214,kd=0,Bd=1,zd=2,ro=3,Hd=4,Gd=5,Vd=6,Wd=7,z0=0,ax=1,ox=2,rr=0,H0=1,G0=2,V0=3,W0=4,X0=5,q0=6,j0=7,$0=300,Dr=301,ts=302,Yl=303,Kl=304,Xd=1e3,nr=1001,qd=1002,nn=1003,sd=1004,Mm=1005,Gn=1006,lx=1007,ea=1008,ri=1009,Y0=1010,K0=1011,so=1012,Lf=1013,Oi=1014,vi=1015,ki=1016,Df=1017,If=1018,ta=1020,Z0=35902,J0=35899,Q0=1021,eg=1022,Ui=1023,ar=1026,tr=1027,tg=1028,Uf=1029,ns=1030,Ff=1031,Of=1033,Zl=33776,Jl=33777,Ql=33778,ec=33779,jd=35840,$d=35841,Yd=35842,Kd=35843,Zd=36196,Jd=37492,Qd=37496,ef=37488,tf=37489,ac=37490,nf=37491,rf=37808,sf=37809,af=37810,of=37811,lf=37812,cf=37813,uf=37814,df=37815,ff=37816,hf=37817,pf=37818,mf=37819,gf=37820,_f=37821,vf=36492,xf=36494,Sf=36495,yf=36283,Mf=36284,oc=36285,Ef=36286,cx=3200,Em=0,ux=1,Nr="",ii="srgb",lc="srgb-linear",cc="linear",Ut="srgb",ad=7680,dx=519,fx=512,hx=513,px=514,ng=515,mx=516,gx=517,ig=518,rg=519,_x=35044,Tm=35048,wm="300 es",xi=2e3,uc=2001;function vx(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function dc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function xx(){const s=dc("canvas");return s.style.display="block",s}const Am={};function Rm(...s){const e="THREE."+s.shift();console.log(e,...s)}function sg(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ht(...s){s=sg(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Lt(...s){s=sg(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function ir(...s){const e=s.join(" ");e in Am||(Am[e]=!0,ht(...s))}function Sx(s,e,t){return new Promise(function(r,o){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}const yx={[kd]:kd,[zd]:Vd,[Hd]:Hd,[ro]:Gd,[Bd]:Bd,[Vd]:zd,[Wd]:Wd,[Gd]:ro};class as{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){const r=this._listeners;if(r===void 0)return;const o=r[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const r=t[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let l=0,u=o.length;l<u;l++)o[l].call(this,e);e.target=null}}}const bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],od=Math.PI/180,Tf=180/Math.PI;function ao(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(bn[s&255]+bn[s>>8&255]+bn[s>>16&255]+bn[s>>24&255]+"-"+bn[e&255]+bn[e>>8&255]+"-"+bn[e>>16&15|64]+bn[e>>24&255]+"-"+bn[t&63|128]+bn[t>>8&255]+"-"+bn[t>>16&255]+bn[t>>24&255]+bn[r&255]+bn[r>>8&255]+bn[r>>16&255]+bn[r>>24&255]).toLowerCase()}function Et(s,e,t){return Math.max(e,Math.min(t,s))}function Mx(s,e){return(s%e+e)%e}function ld(s,e,t){return(1-t)*s+t*e}function wf(s){return Math.pow(2,Math.floor(Math.log2(s)))}function kf(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ex(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;const t=kf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Tx(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;const t=kf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}class bt{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Et(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Et(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*r-u*o+e.x,this.y=l*o+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ra{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,l,u,f){let h=r[o+0],p=r[o+1],g=r[o+2],y=r[o+3],_=l[u+0],M=l[u+1],E=l[u+2],T=l[u+3];if(y!==T||h!==_||p!==M||g!==E){let v=h*_+p*M+g*E+y*T;v<0&&(_=-_,M=-M,E=-E,T=-T,v=-v);let S=1-f;if(v<.9995){const P=Math.acos(v),B=Math.sin(P);S=Math.sin(S*P)/B,f=Math.sin(f*P)/B,h=h*S+_*f,p=p*S+M*f,g=g*S+E*f,y=y*S+T*f}else{h=h*S+_*f,p=p*S+M*f,g=g*S+E*f,y=y*S+T*f;const P=1/Math.sqrt(h*h+p*p+g*g+y*y);h*=P,p*=P,g*=P,y*=P}}e[t]=h,e[t+1]=p,e[t+2]=g,e[t+3]=y}static multiplyQuaternionsFlat(e,t,r,o,l,u){const f=r[o],h=r[o+1],p=r[o+2],g=r[o+3],y=l[u],_=l[u+1],M=l[u+2],E=l[u+3];return e[t]=f*E+g*y+h*M-p*_,e[t+1]=h*E+g*_+p*y-f*M,e[t+2]=p*E+g*M+f*_-h*y,e[t+3]=g*E-f*y-h*_-p*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,l=e._z,u=e._order,f=Math.cos,h=Math.sin,p=f(r/2),g=f(o/2),y=f(l/2),_=h(r/2),M=h(o/2),E=h(l/2);switch(u){case"XYZ":this._x=_*g*y+p*M*E,this._y=p*M*y-_*g*E,this._z=p*g*E+_*M*y,this._w=p*g*y-_*M*E;break;case"YXZ":this._x=_*g*y+p*M*E,this._y=p*M*y-_*g*E,this._z=p*g*E-_*M*y,this._w=p*g*y+_*M*E;break;case"ZXY":this._x=_*g*y-p*M*E,this._y=p*M*y+_*g*E,this._z=p*g*E+_*M*y,this._w=p*g*y-_*M*E;break;case"ZYX":this._x=_*g*y-p*M*E,this._y=p*M*y+_*g*E,this._z=p*g*E-_*M*y,this._w=p*g*y+_*M*E;break;case"YZX":this._x=_*g*y+p*M*E,this._y=p*M*y+_*g*E,this._z=p*g*E-_*M*y,this._w=p*g*y-_*M*E;break;case"XZY":this._x=_*g*y-p*M*E,this._y=p*M*y-_*g*E,this._z=p*g*E+_*M*y,this._w=p*g*y+_*M*E;break;default:ht("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],l=t[8],u=t[1],f=t[5],h=t[9],p=t[2],g=t[6],y=t[10],_=r+f+y;if(_>0){const M=.5/Math.sqrt(_+1);this._w=.25/M,this._x=(g-h)*M,this._y=(l-p)*M,this._z=(u-o)*M}else if(r>f&&r>y){const M=2*Math.sqrt(1+r-f-y);this._w=(g-h)/M,this._x=.25*M,this._y=(o+u)/M,this._z=(l+p)/M}else if(f>y){const M=2*Math.sqrt(1+f-r-y);this._w=(l-p)/M,this._x=(o+u)/M,this._y=.25*M,this._z=(h+g)/M}else{const M=2*Math.sqrt(1+y-r-f);this._w=(u-o)/M,this._x=(l+p)/M,this._y=(h+g)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,l=e._z,u=e._w,f=t._x,h=t._y,p=t._z,g=t._w;return this._x=r*g+u*f+o*p-l*h,this._y=o*g+u*h+l*f-r*p,this._z=l*g+u*p+r*h-o*f,this._w=u*g-r*f-o*h-l*p,this._onChangeCallback(),this}slerp(e,t){let r=e._x,o=e._y,l=e._z,u=e._w,f=this.dot(e);f<0&&(r=-r,o=-o,l=-l,u=-u,f=-f);let h=1-t;if(f<.9995){const p=Math.acos(f),g=Math.sin(p);h=Math.sin(h*p)/g,t=Math.sin(t*p)/g,this._x=this._x*h+r*t,this._y=this._y*h+o*t,this._z=this._z*h+l*t,this._w=this._w*h+u*t,this._onChangeCallback()}else this._x=this._x*h+r*t,this._y=this._y*h+o*t,this._z=this._z*h+l*t,this._w=this._w*h+u*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class le{static{this.prototype.isVector3=!0}constructor(e=0,t=0,r=0){this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*o,this.y=l[1]*t+l[4]*r+l[7]*o,this.z=l[2]*t+l[5]*r+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=e.elements,u=1/(l[3]*t+l[7]*r+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*o+l[12])*u,this.y=(l[1]*t+l[5]*r+l[9]*o+l[13])*u,this.z=(l[2]*t+l[6]*r+l[10]*o+l[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,l=e.x,u=e.y,f=e.z,h=e.w,p=2*(u*o-f*r),g=2*(f*t-l*o),y=2*(l*r-u*t);return this.x=t+h*p+u*y-f*g,this.y=r+h*g+f*p-l*y,this.z=o+h*y+l*g-u*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*o,this.y=l[1]*t+l[5]*r+l[9]*o,this.z=l[2]*t+l[6]*r+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Et(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,l=e.z,u=t.x,f=t.y,h=t.z;return this.x=o*h-l*f,this.y=l*u-r*h,this.z=r*f-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return cd.copy(this).projectOnVector(e),this.sub(cd)}reflect(e){return this.sub(cd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Et(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const cd=new le,Cm=new ra;class gt{static{this.prototype.isMatrix3=!0}constructor(e,t,r,o,l,u,f,h,p){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,f,h,p)}set(e,t,r,o,l,u,f,h,p){const g=this.elements;return g[0]=e,g[1]=o,g[2]=f,g[3]=t,g[4]=l,g[5]=h,g[6]=r,g[7]=u,g[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],f=r[3],h=r[6],p=r[1],g=r[4],y=r[7],_=r[2],M=r[5],E=r[8],T=o[0],v=o[3],S=o[6],P=o[1],B=o[4],D=o[7],F=o[2],L=o[5],x=o[8];return l[0]=u*T+f*P+h*F,l[3]=u*v+f*B+h*L,l[6]=u*S+f*D+h*x,l[1]=p*T+g*P+y*F,l[4]=p*v+g*B+y*L,l[7]=p*S+g*D+y*x,l[2]=_*T+M*P+E*F,l[5]=_*v+M*B+E*L,l[8]=_*S+M*D+E*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],f=e[5],h=e[6],p=e[7],g=e[8];return t*u*g-t*f*p-r*l*g+r*f*h+o*l*p-o*u*h}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],f=e[5],h=e[6],p=e[7],g=e[8],y=g*u-f*p,_=f*h-g*l,M=p*l-u*h,E=t*y+r*_+o*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/E;return e[0]=y*T,e[1]=(o*p-g*r)*T,e[2]=(f*r-o*u)*T,e[3]=_*T,e[4]=(g*t-o*h)*T,e[5]=(o*l-f*t)*T,e[6]=M*T,e[7]=(r*h-p*t)*T,e[8]=(u*t-r*l)*T,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,l,u,f){const h=Math.cos(l),p=Math.sin(l);return this.set(r*h,r*p,-r*(h*u+p*f)+u+e,-o*p,o*h,-o*(-p*u+h*f)+f+t,0,0,1),this}scale(e,t){return ir("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ud.makeScale(e,t)),this}rotate(e){return ir("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ud.makeRotation(-e)),this}translate(e,t){return ir("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ud.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ud=new gt,bm=new gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pm=new gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wx(){const s={enabled:!0,workingColorSpace:lc,spaces:{},convert:function(o,l,u){return this.enabled===!1||l===u||!l||!u||(this.spaces[l].transfer===Ut&&(o.r=sr(o.r),o.g=sr(o.g),o.b=sr(o.b)),this.spaces[l].primaries!==this.spaces[u].primaries&&(o.applyMatrix3(this.spaces[l].toXYZ),o.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===Ut&&(o.r=Ks(o.r),o.g=Ks(o.g),o.b=Ks(o.b))),o},workingToColorSpace:function(o,l){return this.convert(o,this.workingColorSpace,l)},colorSpaceToWorking:function(o,l){return this.convert(o,l,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Nr?cc:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,l=this.workingColorSpace){return o.fromArray(this.spaces[l].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,l,u){return o.copy(this.spaces[u].fromXYZ).multiply(this.spaces[l].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[lc]:{primaries:e,whitePoint:r,transfer:cc,toXYZ:bm,fromXYZ:Pm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ii},outputColorSpaceConfig:{drawingBufferColorSpace:ii}},[ii]:{primaries:e,whitePoint:r,transfer:Ut,toXYZ:bm,fromXYZ:Pm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ii}}}),s}const Tt=wx();function sr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ks(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ls;class Ax{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Ls===void 0&&(Ls=dc("canvas")),Ls.width=e.width,Ls.height=e.height;const o=Ls.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),r=Ls}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=dc("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),l=o.data;for(let u=0;u<l.length;u++)l[u]=sr(l[u]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(sr(t[r]/255)*255):t[r]=sr(t[r]);return{data:t,width:e.width,height:e.height}}else return ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Rx=0;class Bf{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=ao(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let u=0,f=o.length;u<f;u++)o[u].isDataTexture?l.push(dd(o[u].image)):l.push(dd(o[u]))}else l=dd(o);r.url=l}return t||(e.images[this.uuid]=r),r}}function dd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ax.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ht("Texture: Unable to serialize Texture."),{})}let Cx=0;const fd=new le;class Nn extends as{constructor(e=Nn.DEFAULT_IMAGE,t=Nn.DEFAULT_MAPPING,r=nr,o=nr,l=Gn,u=ea,f=Ui,h=ri,p=Nn.DEFAULT_ANISOTROPY,g=Nr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cx++}),this.uuid=ao(),this.name="",this.source=new Bf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=l,this.minFilter=u,this.anisotropy=p,this.format=f,this.internalFormat=null,this.type=h,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fd).x}get height(){return this.source.getSize(fd).y}get depth(){return this.source.getSize(fd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const r=e[t];if(r===void 0){ht(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){ht(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&r&&o.isVector2&&r.isVector2||o&&r&&o.isVector3&&r.isVector3||o&&r&&o.isMatrix3&&r.isMatrix3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xd:e.x=e.x-Math.floor(e.x);break;case nr:e.x=e.x<0?0:1;break;case qd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xd:e.y=e.y-Math.floor(e.y);break;case nr:e.y=e.y<0?0:1;break;case qd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=$0;Nn.DEFAULT_ANISOTROPY=1;class rn{static{this.prototype.isVector4=!0}constructor(e=0,t=0,r=0,o=1){this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*o+u[12]*l,this.y=u[1]*t+u[5]*r+u[9]*o+u[13]*l,this.z=u[2]*t+u[6]*r+u[10]*o+u[14]*l,this.w=u[3]*t+u[7]*r+u[11]*o+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=Et(e.w,-1,1);this.w=2*Math.acos(t);const r=Math.sqrt(1-t*t);return r<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/r,this.y=e.y/r,this.z=e.z/r),this}setAxisAngleFromRotationMatrix(e){let t,r,o,l;const h=e.elements,p=h[0],g=h[4],y=h[8],_=h[1],M=h[5],E=h[9],T=h[2],v=h[6],S=h[10];if(Math.abs(g-_)<.01&&Math.abs(y-T)<.01&&Math.abs(E-v)<.01){if(Math.abs(g+_)<.1&&Math.abs(y+T)<.1&&Math.abs(E+v)<.1&&Math.abs(p+M+S-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const B=(p+1)/2,D=(M+1)/2,F=(S+1)/2,L=(g+_)/4,x=(y+T)/4,b=(E+v)/4;return B>D&&B>F?B<.01?(r=0,o=.707106781,l=.707106781):(r=Math.sqrt(B),o=L/r,l=x/r):D>F?D<.01?(r=.707106781,o=0,l=.707106781):(o=Math.sqrt(D),r=L/o,l=b/o):F<.01?(r=.707106781,o=.707106781,l=0):(l=Math.sqrt(F),r=x/l,o=b/l),this.set(r,o,l,t),this}let P=Math.sqrt((v-E)*(v-E)+(y-T)*(y-T)+(_-g)*(_-g));return Math.abs(P)<.001&&(P=1),this.x=(v-E)/P,this.y=(y-T)/P,this.z=(_-g)/P,this.w=Math.acos((p+M+S-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this.w=Et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this.w=Et(this.w,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Et(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class bx extends as{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new rn(0,0,e,t),this.scissorTest=!1,this.viewport=new rn(0,0,e,t),this.textures=[];const o=r.count;for(let l=0;l<o;l++)this.textures[l]=new Nn({width:e,height:t,depth:r.depth}),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let l=0,u=this.textures.length;l<u;l++){const f=this.textures[l],h=f.images?f.images[0]:f.image;h.width=e,h.height=t,h.depth=r,f.isData3DTexture!==!0&&(f.isArrayTexture=h.depth>1)}const o=this._depthTexture;this.textures.length===0&&o!==null&&o.renderTarget===this&&(o.image.width=e,o.image.height=t,o.image.depth=r),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new Bf(o)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fi extends bx{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class ag extends Nn{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=nn,this.minFilter=nn,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Px extends Nn{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=nn,this.minFilter=nn,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Zt{static{this.prototype.isMatrix4=!0}constructor(e,t,r,o,l,u,f,h,p,g,y,_,M,E,T,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,u,f,h,p,g,y,_,M,E,T,v)}set(e,t,r,o,l,u,f,h,p,g,y,_,M,E,T,v){const S=this.elements;return S[0]=e,S[4]=t,S[8]=r,S[12]=o,S[1]=l,S[5]=u,S[9]=f,S[13]=h,S[2]=p,S[6]=g,S[10]=y,S[14]=_,S[3]=M,S[7]=E,S[11]=T,S[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zt().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,r=e.elements,o=1/Ds.setFromMatrixColumn(e,0).length(),l=1/Ds.setFromMatrixColumn(e,1).length(),u=1/Ds.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,l=e.z,u=Math.cos(r),f=Math.sin(r),h=Math.cos(o),p=Math.sin(o),g=Math.cos(l),y=Math.sin(l);if(e.order==="XYZ"){const _=u*g,M=u*y,E=f*g,T=f*y;t[0]=h*g,t[4]=-h*y,t[8]=p,t[1]=M+E*p,t[5]=_-T*p,t[9]=-f*h,t[2]=T-_*p,t[6]=E+M*p,t[10]=u*h}else if(e.order==="YXZ"){const _=h*g,M=h*y,E=p*g,T=p*y;t[0]=_+T*f,t[4]=E*f-M,t[8]=u*p,t[1]=u*y,t[5]=u*g,t[9]=-f,t[2]=M*f-E,t[6]=T+_*f,t[10]=u*h}else if(e.order==="ZXY"){const _=h*g,M=h*y,E=p*g,T=p*y;t[0]=_-T*f,t[4]=-u*y,t[8]=E+M*f,t[1]=M+E*f,t[5]=u*g,t[9]=T-_*f,t[2]=-u*p,t[6]=f,t[10]=u*h}else if(e.order==="ZYX"){const _=u*g,M=u*y,E=f*g,T=f*y;t[0]=h*g,t[4]=E*p-M,t[8]=_*p+T,t[1]=h*y,t[5]=T*p+_,t[9]=M*p-E,t[2]=-p,t[6]=f*h,t[10]=u*h}else if(e.order==="YZX"){const _=u*h,M=u*p,E=f*h,T=f*p;t[0]=h*g,t[4]=T-_*y,t[8]=E*y+M,t[1]=y,t[5]=u*g,t[9]=-f*g,t[2]=-p*g,t[6]=M*y+E,t[10]=_-T*y}else if(e.order==="XZY"){const _=u*h,M=u*p,E=f*h,T=f*p;t[0]=h*g,t[4]=-y,t[8]=p*g,t[1]=_*y+T,t[5]=u*g,t[9]=M*y-E,t[2]=E*y-M,t[6]=f*g,t[10]=T*y+_}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nx,e,Lx)}lookAt(e,t,r){const o=this.elements;return $n.subVectors(e,t),$n.lengthSq()===0&&($n.z=1),$n.normalize(),wr.crossVectors(r,$n),wr.lengthSq()===0&&(Math.abs(r.z)===1?$n.x+=1e-4:$n.z+=1e-4,$n.normalize(),wr.crossVectors(r,$n)),wr.normalize(),gl.crossVectors($n,wr),o[0]=wr.x,o[4]=gl.x,o[8]=$n.x,o[1]=wr.y,o[5]=gl.y,o[9]=$n.y,o[2]=wr.z,o[6]=gl.z,o[10]=$n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,u=r[0],f=r[4],h=r[8],p=r[12],g=r[1],y=r[5],_=r[9],M=r[13],E=r[2],T=r[6],v=r[10],S=r[14],P=r[3],B=r[7],D=r[11],F=r[15],L=o[0],x=o[4],b=o[8],K=o[12],k=o[1],Z=o[5],te=o[9],V=o[13],se=o[2],ee=o[6],de=o[10],X=o[14],$=o[3],Y=o[7],z=o[11],I=o[15];return l[0]=u*L+f*k+h*se+p*$,l[4]=u*x+f*Z+h*ee+p*Y,l[8]=u*b+f*te+h*de+p*z,l[12]=u*K+f*V+h*X+p*I,l[1]=g*L+y*k+_*se+M*$,l[5]=g*x+y*Z+_*ee+M*Y,l[9]=g*b+y*te+_*de+M*z,l[13]=g*K+y*V+_*X+M*I,l[2]=E*L+T*k+v*se+S*$,l[6]=E*x+T*Z+v*ee+S*Y,l[10]=E*b+T*te+v*de+S*z,l[14]=E*K+T*V+v*X+S*I,l[3]=P*L+B*k+D*se+F*$,l[7]=P*x+B*Z+D*ee+F*Y,l[11]=P*b+B*te+D*de+F*z,l[15]=P*K+B*V+D*X+F*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[12],u=e[1],f=e[5],h=e[9],p=e[13],g=e[2],y=e[6],_=e[10],M=e[14],E=e[3],T=e[7],v=e[11],S=e[15],P=h*M-p*_,B=f*M-p*y,D=f*_-h*y,F=u*M-p*g,L=u*_-h*g,x=u*y-f*g;return t*(T*P-v*B+S*D)-r*(E*P-v*F+S*L)+o*(E*B-T*F+S*x)-l*(E*D-T*L+v*x)}determinantAffine(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[1],u=e[5],f=e[9],h=e[2],p=e[6],g=e[10];return t*(u*g-f*p)-r*(l*g-f*h)+o*(l*p-u*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],u=e[4],f=e[5],h=e[6],p=e[7],g=e[8],y=e[9],_=e[10],M=e[11],E=e[12],T=e[13],v=e[14],S=e[15],P=t*f-r*u,B=t*h-o*u,D=t*p-l*u,F=r*h-o*f,L=r*p-l*f,x=o*p-l*h,b=g*T-y*E,K=g*v-_*E,k=g*S-M*E,Z=y*v-_*T,te=y*S-M*T,V=_*S-M*v,se=P*V-B*te+D*Z+F*k-L*K+x*b;if(se===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const ee=1/se;return e[0]=(f*V-h*te+p*Z)*ee,e[1]=(o*te-r*V-l*Z)*ee,e[2]=(T*x-v*L+S*F)*ee,e[3]=(_*L-y*x-M*F)*ee,e[4]=(h*k-u*V-p*K)*ee,e[5]=(t*V-o*k+l*K)*ee,e[6]=(v*D-E*x-S*B)*ee,e[7]=(g*x-_*D+M*B)*ee,e[8]=(u*te-f*k+p*b)*ee,e[9]=(r*k-t*te-l*b)*ee,e[10]=(E*L-T*D+S*P)*ee,e[11]=(y*D-g*L-M*P)*ee,e[12]=(f*K-u*Z-h*b)*ee,e[13]=(t*Z-r*K+o*b)*ee,e[14]=(T*B-E*F-v*P)*ee,e[15]=(g*F-y*B+_*P)*ee,this}scale(e){const t=this.elements,r=e.x,o=e.y,l=e.z;return t[0]*=r,t[4]*=o,t[8]*=l,t[1]*=r,t[5]*=o,t[9]*=l,t[2]*=r,t[6]*=o,t[10]*=l,t[3]*=r,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),l=1-r,u=e.x,f=e.y,h=e.z,p=l*u,g=l*f;return this.set(p*u+r,p*f-o*h,p*h+o*f,0,p*f+o*h,g*f+r,g*h-o*u,0,p*h-o*f,g*h+o*u,l*h*h+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,l,u){return this.set(1,r,l,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,l=t._x,u=t._y,f=t._z,h=t._w,p=l+l,g=u+u,y=f+f,_=l*p,M=l*g,E=l*y,T=u*g,v=u*y,S=f*y,P=h*p,B=h*g,D=h*y,F=r.x,L=r.y,x=r.z;return o[0]=(1-(T+S))*F,o[1]=(M+D)*F,o[2]=(E-B)*F,o[3]=0,o[4]=(M-D)*L,o[5]=(1-(_+S))*L,o[6]=(v+P)*L,o[7]=0,o[8]=(E+B)*x,o[9]=(v-P)*x,o[10]=(1-(_+T))*x,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];const l=this.determinantAffine();if(l===0)return r.set(1,1,1),t.identity(),this;let u=Ds.set(o[0],o[1],o[2]).length();const f=Ds.set(o[4],o[5],o[6]).length(),h=Ds.set(o[8],o[9],o[10]).length();l<0&&(u=-u),hi.copy(this);const p=1/u,g=1/f,y=1/h;return hi.elements[0]*=p,hi.elements[1]*=p,hi.elements[2]*=p,hi.elements[4]*=g,hi.elements[5]*=g,hi.elements[6]*=g,hi.elements[8]*=y,hi.elements[9]*=y,hi.elements[10]*=y,t.setFromRotationMatrix(hi),r.x=u,r.y=f,r.z=h,this}makePerspective(e,t,r,o,l,u,f=xi,h=!1){const p=this.elements,g=2*l/(t-e),y=2*l/(r-o),_=(t+e)/(t-e),M=(r+o)/(r-o);let E,T;if(h)E=l/(u-l),T=u*l/(u-l);else if(f===xi)E=-(u+l)/(u-l),T=-2*u*l/(u-l);else if(f===uc)E=-u/(u-l),T=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+f);return p[0]=g,p[4]=0,p[8]=_,p[12]=0,p[1]=0,p[5]=y,p[9]=M,p[13]=0,p[2]=0,p[6]=0,p[10]=E,p[14]=T,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,t,r,o,l,u,f=xi,h=!1){const p=this.elements,g=2/(t-e),y=2/(r-o),_=-(t+e)/(t-e),M=-(r+o)/(r-o);let E,T;if(h)E=1/(u-l),T=u/(u-l);else if(f===xi)E=-2/(u-l),T=-(u+l)/(u-l);else if(f===uc)E=-1/(u-l),T=-l/(u-l);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+f);return p[0]=g,p[4]=0,p[8]=0,p[12]=_,p[1]=0,p[5]=y,p[9]=0,p[13]=M,p[2]=0,p[6]=0,p[10]=E,p[14]=T,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const Ds=new le,hi=new Zt,Nx=new le(0,0,0),Lx=new le(1,1,1),wr=new le,gl=new le,$n=new le,Nm=new Zt,Lm=new ra;class is{constructor(e=0,t=0,r=0,o=is.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,l=o[0],u=o[4],f=o[8],h=o[1],p=o[5],g=o[9],y=o[2],_=o[6],M=o[10];switch(t){case"XYZ":this._y=Math.asin(Et(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-g,M),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(_,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(f,M),this._z=Math.atan2(h,p)):(this._y=Math.atan2(-y,l),this._z=0);break;case"ZXY":this._x=Math.asin(Et(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-y,M),this._z=Math.atan2(-u,p)):(this._y=0,this._z=Math.atan2(h,l));break;case"ZYX":this._y=Math.asin(-Et(y,-1,1)),Math.abs(y)<.9999999?(this._x=Math.atan2(_,M),this._z=Math.atan2(h,l)):(this._x=0,this._z=Math.atan2(-u,p));break;case"YZX":this._z=Math.asin(Et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,p),this._y=Math.atan2(-y,l)):(this._x=0,this._y=Math.atan2(f,M));break;case"XZY":this._z=Math.asin(-Et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(_,p),this._y=Math.atan2(f,l)):(this._x=Math.atan2(-g,M),this._y=0);break;default:ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return Nm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nm,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Lm.setFromEuler(this),this.setFromQuaternion(Lm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}is.DEFAULT_ORDER="XYZ";class og{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Dx=0;const Dm=new le,Is=new ra,Yi=new Zt,_l=new le,Wa=new le,Ix=new le,Ux=new ra,Im=new le(1,0,0),Um=new le(0,1,0),Fm=new le(0,0,1),Om={type:"added"},Fx={type:"removed"},Us={type:"childadded",child:null},hd={type:"childremoved",child:null};let pd=!0,md=!0;class Mi extends as{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dx++}),this.uuid=ao(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Mi.DEFAULT_UP.clone();const e=new le,t=new is,r=new ra,o=new le(1,1,1);function l(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Zt},normalMatrix:{value:new gt}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=pd,this.matrixWorldAutoUpdate=md,this.matrixWorldNeedsUpdate=!1,this.layers=new og,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.multiply(Is),this}rotateOnWorldAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.premultiply(Is),this}rotateX(e){return this.rotateOnAxis(Im,e)}rotateY(e){return this.rotateOnAxis(Um,e)}rotateZ(e){return this.rotateOnAxis(Fm,e)}translateOnAxis(e,t){return Dm.copy(e).applyQuaternion(this.quaternion),this.position.add(Dm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Im,e)}translateY(e){return this.translateOnAxis(Um,e)}translateZ(e){return this.translateOnAxis(Fm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?_l.copy(e):_l.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),Wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(Wa,_l,this.up):Yi.lookAt(_l,Wa,this.up),this.quaternion.setFromRotationMatrix(Yi),o&&(Yi.extractRotation(o.matrixWorld),Is.setFromRotationMatrix(Yi),this.quaternion.premultiply(Is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Om),Us.child=e,this.dispatchEvent(Us),Us.child=null):Lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fx),hd.child=e,this.dispatchEvent(hd),hd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Om),Us.child=e,this.dispatchEvent(Us),Us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wa,e,Ix),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wa,Ux,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,r=e.y,o=e.z,l=this.matrix.elements;l[12]+=t-l[0]*t-l[4]*r-l[8]*o,l[13]+=r-l[1]*t-l[5]*r-l[9]*o,l[14]+=o-l[2]*t-l[6]*r-l[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t,r=!1){const o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1)===!0&&(r=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),t===!0){const l=this.children;for(let u=0,f=l.length;u<f;u++)l[u].updateWorldMatrix(!1,!0,r)}return r}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,o.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(o.count=this.count),this.isInstancedMesh&&(o.type="InstancedMesh",o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(o.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(f=>({...f,boundingBox:f.boundingBox?f.boundingBox.toJSON():void 0,boundingSphere:f.boundingSphere?f.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(f=>({...f})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function l(f,h){return f[h.uuid]===void 0&&(f[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const f=this.geometry.parameters;if(f!==void 0&&f.shapes!==void 0){const h=f.shapes;if(Array.isArray(h))for(let p=0,g=h.length;p<g;p++){const y=h[p];l(e.shapes,y)}else l(e.shapes,h)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const f=[];for(let h=0,p=this.material.length;h<p;h++)f.push(l(e.materials,this.material[h]));o.material=f}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let f=0;f<this.children.length;f++)o.children.push(this.children[f].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let f=0;f<this.animations.length;f++){const h=this.animations[f];o.animations.push(l(e.animations,h))}}if(t){const f=u(e.geometries),h=u(e.materials),p=u(e.textures),g=u(e.images),y=u(e.shapes),_=u(e.skeletons),M=u(e.animations),E=u(e.nodes);f.length>0&&(r.geometries=f),h.length>0&&(r.materials=h),p.length>0&&(r.textures=p),g.length>0&&(r.images=g),y.length>0&&(r.shapes=y),_.length>0&&(r.skeletons=_),M.length>0&&(r.animations=M),E.length>0&&(r.nodes=E)}return r.object=o,r;function u(f){const h=[];for(const p in f){const g=f[p];delete g.metadata,h.push(g)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ir('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ir('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),pd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ir('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),md}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ir('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),md=e}}Mi.DEFAULT_UP=new le(0,1,0);class Qa extends Mi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ox={type:"move"};class gd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new le,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new le),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new le,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new le,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,l=null,u=null;const f=this._targetRay,h=this._grip,p=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(p&&e.hand){u=!0;for(const T of e.hand.values()){const v=t.getJointPose(T,r),S=this._getHandJoint(p,T);v!==null&&(S.matrix.fromArray(v.transform.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=v.radius),S.visible=v!==null}const g=p.joints["index-finger-tip"],y=p.joints["thumb-tip"],_=g.position.distanceTo(y.position),M=.02,E=.005;p.inputState.pinching&&_>M+E?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&_<=M-E&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));f!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&l!==null&&(o=l),o!==null&&(f.matrix.fromArray(o.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,o.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(o.linearVelocity)):f.hasLinearVelocity=!1,o.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(o.angularVelocity)):f.hasAngularVelocity=!1,this.dispatchEvent(Ox)))}return f!==null&&(f.visible=o!==null),h!==null&&(h.visible=l!==null),p!==null&&(p.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new Qa;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const lg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},$r={h:0,s:0,l:0};function _d(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Ct{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ii){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tt.colorSpaceToWorking(this,t),this}setRGB(e,t,r,o=Tt.workingColorSpace){return this.r=e,this.g=t,this.b=r,Tt.colorSpaceToWorking(this,o),this}setHSL(e,t,r,o=Tt.workingColorSpace){if(e=Mx(e,1),t=Et(t,0,1),r=Et(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,u=2*r-l;this.r=_d(u,l,e+1/3),this.g=_d(u,l,e),this.b=_d(u,l,e-1/3)}return Tt.colorSpaceToWorking(this,o),this}setStyle(e,t=ii){function r(l){l!==void 0&&parseFloat(l)<1&&ht("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=o[1],f=o[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return r(l[4]),this.setRGB(Math.min(100,parseFloat(l[1]))/100,Math.min(100,parseFloat(l[2]))/100,Math.min(100,parseFloat(l[3]))/100,t);break;case"hsl":case"hsla":if(l=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:ht("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);ht("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ii){const r=lg[e.toLowerCase()];return r!==void 0?this.setHex(r,t):ht("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}copyLinearToSRGB(e){return this.r=Ks(e.r),this.g=Ks(e.g),this.b=Ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ii){return Tt.workingToColorSpace(Pn.copy(this),e),Math.round(Et(Pn.r*255,0,255))*65536+Math.round(Et(Pn.g*255,0,255))*256+Math.round(Et(Pn.b*255,0,255))}getHexString(e=ii){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tt.workingColorSpace){Tt.workingToColorSpace(Pn.copy(this),t);const r=Pn.r,o=Pn.g,l=Pn.b,u=Math.max(r,o,l),f=Math.min(r,o,l);let h,p;const g=(f+u)/2;if(f===u)h=0,p=0;else{const y=u-f;switch(p=g<=.5?y/(u+f):y/(2-u-f),u){case r:h=(o-l)/y+(o<l?6:0);break;case o:h=(l-r)/y+2;break;case l:h=(r-o)/y+4;break}h/=6}return e.h=h,e.s=p,e.l=g,e}getRGB(e,t=Tt.workingColorSpace){return Tt.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=ii){Tt.workingToColorSpace(Pn.copy(this),e);const t=Pn.r,r=Pn.g,o=Pn.b;return e!==ii?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL($r),pi.s===0&&(pi.h=$r.h),$r.s===0&&($r.h=pi.h);const r=ld(pi.h,$r.h,t),o=ld(pi.s,$r.s,t),l=ld(pi.l,$r.l,t);return this.setHSL(r,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*o,this.g=l[1]*t+l[4]*r+l[7]*o,this.b=l[2]*t+l[5]*r+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pn=new Ct;Ct.NAMES=lg;class kx extends Mi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new is,this.environmentIntensity=1,this.environmentRotation=new is,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const mi=new le,Ki=new le,vd=new le,Zi=new le,Fs=new le,Os=new le,km=new le,xd=new le,Sd=new le,yd=new le,Md=new rn,Ed=new rn,Td=new rn;class Lr{constructor(e=new le,t=new le,r=new le){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),mi.subVectors(e,t),o.cross(mi);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,r,o,l){mi.subVectors(o,t),Ki.subVectors(r,t),vd.subVectors(e,t);const u=mi.dot(mi),f=mi.dot(Ki),h=mi.dot(vd),p=Ki.dot(Ki),g=Ki.dot(vd),y=u*p-f*f;if(y===0)return l.set(0,0,0),null;const _=1/y,M=(p*h-f*g)*_,E=(u*g-f*h)*_;return l.set(1-M-E,E,M)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,Zi)===null?!1:Zi.x>=0&&Zi.y>=0&&Zi.x+Zi.y<=1}static getInterpolation(e,t,r,o,l,u,f,h){return this.getBarycoord(e,t,r,o,Zi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(l,Zi.x),h.addScaledVector(u,Zi.y),h.addScaledVector(f,Zi.z),h)}static getInterpolatedAttribute(e,t,r,o,l,u){return Md.setScalar(0),Ed.setScalar(0),Td.setScalar(0),Md.fromBufferAttribute(e,t),Ed.fromBufferAttribute(e,r),Td.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(Md,l.x),u.addScaledVector(Ed,l.y),u.addScaledVector(Td,l.z),u}static isFrontFacing(e,t,r,o){return mi.subVectors(r,t),Ki.subVectors(e,t),mi.cross(Ki).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),mi.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Lr.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Lr.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,l){return Lr.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}containsPoint(e){return Lr.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Lr.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,l=this.c;let u,f;Fs.subVectors(o,r),Os.subVectors(l,r),xd.subVectors(e,r);const h=Fs.dot(xd),p=Os.dot(xd);if(h<=0&&p<=0)return t.copy(r);Sd.subVectors(e,o);const g=Fs.dot(Sd),y=Os.dot(Sd);if(g>=0&&y<=g)return t.copy(o);const _=h*y-g*p;if(_<=0&&h>=0&&g<=0&&h-g>0)return u=h/(h-g),t.copy(r).addScaledVector(Fs,u);yd.subVectors(e,l);const M=Fs.dot(yd),E=Os.dot(yd);if(E>=0&&M<=E)return t.copy(l);const T=M*p-h*E;if(T<=0&&p>=0&&E<=0)return f=p/(p-E),t.copy(r).addScaledVector(Os,f);const v=g*E-M*y;if(v<=0&&y-g>=0&&M-E>=0)return km.subVectors(l,o),f=(y-g)/(y-g+(M-E)),t.copy(o).addScaledVector(km,f);const S=1/(v+T+_);return u=T*S,f=_*S,t.copy(r).addScaledVector(Fs,u).addScaledVector(Os,f)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class oo{constructor(e=new le(1/0,1/0,1/0),t=new le(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let u=0,f=l.count;u<f;u++)e.isMesh===!0?e.getVertexPosition(u,gi):gi.fromBufferAttribute(l,u),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),vl.copy(r.boundingBox)),vl.applyMatrix4(e.matrixWorld),this.union(vl)}const o=e.children;for(let l=0,u=o.length;l<u;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Xa),xl.subVectors(this.max,Xa),ks.subVectors(e.a,Xa),Bs.subVectors(e.b,Xa),zs.subVectors(e.c,Xa),!wd(Bx,ks,Bs,zs,xl)))return!1;Ar.subVectors(Bs,ks),Rr.subVectors(zs,Bs),Yr.subVectors(ks,zs);let t=[0,-Ar.z,Ar.y,0,-Rr.z,Rr.y,0,-Yr.z,Yr.y,Ar.z,0,-Ar.x,Rr.z,0,-Rr.x,Yr.z,0,-Yr.x,-Ar.y,Ar.x,0,-Rr.y,Rr.x,0,-Yr.y,Yr.x,0];return wd(t,ks,Bs,zs,xl)?(Sl.crossVectors(Ar,Rr),t=[Sl.x,Sl.y,Sl.z],wd(t,ks,Bs,zs,xl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ji=[new le,new le,new le,new le,new le,new le,new le,new le],gi=new le,vl=new oo,ks=new le,Bs=new le,zs=new le,Ar=new le,Rr=new le,Yr=new le,Xa=new le,xl=new le,Sl=new le,Kr=new le,Bx=[1,0,0,0,1,0,0,0,1];function wd(s,e,t,r,o){for(let l=0,u=s.length-3;l<=u;l+=3){Kr.fromArray(s,l);const f=o.x*Math.abs(Kr.x)+o.y*Math.abs(Kr.y)+o.z*Math.abs(Kr.z),h=e.dot(Kr),p=t.dot(Kr),g=r.dot(Kr);if(Math.max(-Math.max(h,p,g),Math.min(h,p,g))>f)return!1}return!0}const ln=new le,yl=new bt;let zx=0;class Si extends as{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=_x,this.updateRanges=[],this.gpuType=vi,this.version=0,this._normalizationScale=e!==void 0?kf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)yl.fromBufferAttribute(this,t),yl.applyMatrix3(e),this.setXY(t,yl.x,yl.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix3(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o),l=this._normalize(l)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ex(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Tx(e,this.array)}}class cg extends Si{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class ug extends Si{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class yi extends Si{constructor(e,t,r){super(new Float32Array(e),t,r)}}const Hx=new oo,qa=new le,Ad=new le;class lo{constructor(e=new le,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):Hx.setFromPoints(e).getCenter(r);let o=0;for(let l=0,u=e.length;l<u;l++)o=Math.max(o,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qa.subVectors(e,this.center);const t=qa.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(qa,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ad.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qa.copy(e.center).add(Ad)),this.expandByPoint(qa.copy(e.center).sub(Ad))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Gx=0;const ni=new Zt,Rd=new Mi,Hs=new le,Yn=new oo,ja=new oo,Ni=new le,Ml=new le,El=new le;class si extends as{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gx++}),this.uuid=ao(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vx(e)?ug:cg)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new gt().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,r){return ni.makeTranslation(e,t,r),this.applyMatrix4(ni),this}scale(e,t,r){return ni.makeScale(e,t,r),this.applyMatrix4(ni),this}lookAt(e){return Rd.lookAt(e),Rd.updateMatrix(),this.applyMatrix4(Rd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,l=e.length;o<l;o++){const u=e[o];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new yi(r,3))}else{const r=Math.min(e.length,t.count);for(let o=0;o<r;o++){const l=e[o];t.setXYZ(o,l.x,l.y,l.z||0)}e.length>t.count&&ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new le(-1/0,-1/0,-1/0),new le(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];Yn.setFromBufferAttribute(l),this.morphTargetsRelative?(Ml.addVectors(this.boundingBox.min,Yn.min),El.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(Ml),this.boundingBox.expandByPoint(El)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new le,1/0);return}if(e){const r=this.boundingSphere.center;if(Yn.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const f=t[l];ja.setFromBufferAttribute(f),this.morphTargetsRelative?(Ml.addVectors(Yn.min,ja.min),El.addVectors(Yn.max,ja.max),Yn.expandByPoint(Ml),Yn.expandByPoint(El)):(Yn.expandByPoint(ja.min),Yn.expandByPoint(ja.max))}Yn.getCenter(r);let o=0;for(let l=0,u=e.count;l<u;l++)Ni.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(Ni));if(t)for(let l=0,u=t.length;l<u;l++){const f=t[l],h=this.morphTargetsRelative;for(let p=0,g=f.count;p<g;p++)Ni.fromBufferAttribute(f,p),h&&(Hs.fromBufferAttribute(e,p),Ni.add(Hs)),o=Math.max(o,r.distanceToSquared(Ni))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&Lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,l=t.uv;let u=this.getAttribute("tangent");(u===void 0||u.count!==r.count)&&(u=new Si(new Float32Array(4*r.count),4),this.setAttribute("tangent",u));const f=[],h=[],p=new Uint8Array(r.count);for(let K=0;K<r.count;K++)f[K]=new le,h[K]=new le;const g=new le,y=new le,_=new le,M=new bt,E=new bt,T=new bt,v=new le,S=new le;function P(K,k,Z){p[K]=p[k]=p[Z]=1,g.fromBufferAttribute(r,K),y.fromBufferAttribute(r,k),_.fromBufferAttribute(r,Z),M.fromBufferAttribute(l,K),E.fromBufferAttribute(l,k),T.fromBufferAttribute(l,Z),y.sub(g),_.sub(g),E.sub(M),T.sub(M);const te=1/(E.x*T.y-T.x*E.y);isFinite(te)&&(v.copy(y).multiplyScalar(T.y).addScaledVector(_,-E.y).multiplyScalar(te),S.copy(_).multiplyScalar(E.x).addScaledVector(y,-T.x).multiplyScalar(te),f[K].add(v),f[k].add(v),f[Z].add(v),h[K].add(S),h[k].add(S),h[Z].add(S))}let B=this.groups;B.length===0&&(B=[{start:0,count:e.count}]);for(let K=0,k=B.length;K<k;++K){const Z=B[K],te=Z.start,V=Z.count;for(let se=te,ee=Math.min(e.count,te+V);se<ee;se+=3)P(e.getX(se+0),e.getX(se+1),e.getX(se+2))}const D=new le,F=new le,L=new le,x=new le;function b(K){L.fromBufferAttribute(o,K),x.copy(L);const k=f[K];D.copy(k),D.sub(L.multiplyScalar(L.dot(k))).normalize(),D.lengthSq()===0&&(Math.abs(x.x)<.9?D.set(1,0,0):D.set(0,1,0),D.crossVectors(x,D).normalize()),F.crossVectors(x,k);const te=F.dot(h[K])<0?-1:1;u.setXYZW(K,D.x,D.y,D.z,te)}for(let K=0,k=r.count;K<k;++K)p[K]&&b(K);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==t.count)r=new Si(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let _=0,M=r.count;_<M;_++)r.setXYZ(_,0,0,0);const o=new le,l=new le,u=new le,f=new le,h=new le,p=new le,g=new le,y=new le;if(e)for(let _=0,M=e.count;_<M;_+=3){const E=e.getX(_+0),T=e.getX(_+1),v=e.getX(_+2);o.fromBufferAttribute(t,E),l.fromBufferAttribute(t,T),u.fromBufferAttribute(t,v),g.subVectors(u,l),y.subVectors(o,l),g.cross(y),f.fromBufferAttribute(r,E),h.fromBufferAttribute(r,T),p.fromBufferAttribute(r,v),f.add(g),h.add(g),p.add(g),r.setXYZ(E,f.x,f.y,f.z),r.setXYZ(T,h.x,h.y,h.z),r.setXYZ(v,p.x,p.y,p.z)}else for(let _=0,M=t.count;_<M;_+=3)o.fromBufferAttribute(t,_+0),l.fromBufferAttribute(t,_+1),u.fromBufferAttribute(t,_+2),g.subVectors(u,l),y.subVectors(o,l),g.cross(y),r.setXYZ(_+0,g.x,g.y,g.z),r.setXYZ(_+1,g.x,g.y,g.z),r.setXYZ(_+2,g.x,g.y,g.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)Ni.fromBufferAttribute(e,t),Ni.normalize(),e.setXYZ(t,Ni.x,Ni.y,Ni.z)}toNonIndexed(){function e(f,h){const p=f.array,g=f.itemSize,y=f.normalized,_=new p.constructor(h.length*g);let M=0,E=0;for(let T=0,v=h.length;T<v;T++){f.isInterleavedBufferAttribute?M=h[T]*f.data.stride+f.offset:M=h[T]*g;for(let S=0;S<g;S++)_[E++]=p[M++]}return new Si(_,g,y)}if(this.index===null)return ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new si,r=this.index.array,o=this.attributes;for(const f in o){const h=o[f],p=e(h,r);t.setAttribute(f,p)}const l=this.morphAttributes;for(const f in l){const h=[],p=l[f];for(let g=0,y=p.length;g<y;g++){const _=p[g],M=e(_,r);h.push(M)}t.morphAttributes[f]=h}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let f=0,h=u.length;f<h;f++){const p=u[f];t.addGroup(p.start,p.count,p.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const h=this.parameters;for(const p in h)h[p]!==void 0&&(e[p]=h[p]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const h in r){const p=r[h];e.data.attributes[h]=p.toJSON(e.data)}const o={};let l=!1;for(const h in this.morphAttributes){const p=this.morphAttributes[h],g=[];for(let y=0,_=p.length;y<_;y++){const M=p[y];g.push(M.toJSON(e.data))}g.length>0&&(o[h]=g,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const f=this.boundingSphere;return f!==null&&(e.data.boundingSphere=f.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const o=e.attributes;for(const p in o){const g=o[p];this.setAttribute(p,g.clone(t))}const l=e.morphAttributes;for(const p in l){const g=[],y=l[p];for(let _=0,M=y.length;_<M;_++)g.push(y[_].clone(t));this.morphAttributes[p]=g}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let p=0,g=u.length;p<g;p++){const y=u[p];this.addGroup(y.start,y.count,y.materialIndex)}const f=e.boundingBox;f!==null&&(this.boundingBox=f.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Cd=new le,Vx=new le,Wx=new gt;class Pr{constructor(e=new le(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=Cd.subVectors(r,t).cross(Vx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){const o=e.delta(Cd),l=this.normal.dot(o);if(l===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/l;return r===!0&&(u<0||u>1)?null:t.copy(e.start).addScaledVector(o,u)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||Wx.getNormalMatrix(e),o=this.coplanarPoint(Cd).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Xx=0;class sa extends as{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xx++}),this.uuid=ao(),this.name="",this.type="Material",this.blending=no,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=k0,this.blendDst=B0,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=ro,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ad,this.stencilZFail=ad,this.stencilZPass=ad,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){ht(`Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){ht(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector2&&r&&r.isVector2||o&&o.isEuler&&r&&r.isEuler||o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(l=>l.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(l){const u=[];for(const f in l){const h=l[f];delete h.metadata,u.push(h)}return u}if(t){const l=o(e.textures),u=o(e.images);l.length>0&&(r.textures=l),u.length>0&&(r.images=u)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ct().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new Pr().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new bt().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let l=0;l!==o;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Qi=new le,bd=new le,Tl=new le,wl=new le;class zf{constructor(e=new le,t=new le(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,t),Qi.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){bd.copy(e).add(t).multiplyScalar(.5),Tl.copy(t).sub(e).normalize(),wl.copy(this.origin).sub(bd);const l=e.distanceTo(t)*.5,u=-this.direction.dot(Tl),f=wl.dot(this.direction),h=-wl.dot(Tl),p=wl.lengthSq(),g=Math.abs(1-u*u);let y,_,M,E;if(g>0)if(y=u*h-f,_=u*f-h,E=l*g,y>=0)if(_>=-E)if(_<=E){const T=1/g;y*=T,_*=T,M=y*(y+u*_+2*f)+_*(u*y+_+2*h)+p}else _=l,y=Math.max(0,-(u*_+f)),M=-y*y+_*(_+2*h)+p;else _=-l,y=Math.max(0,-(u*_+f)),M=-y*y+_*(_+2*h)+p;else _<=-E?(y=Math.max(0,-(-u*l+f)),_=y>0?-l:Math.min(Math.max(-l,-h),l),M=-y*y+_*(_+2*h)+p):_<=E?(y=0,_=Math.min(Math.max(-l,-h),l),M=_*(_+2*h)+p):(y=Math.max(0,-(u*l+f)),_=y>0?l:Math.min(Math.max(-l,-h),l),M=-y*y+_*(_+2*h)+p);else _=u>0?-l:l,y=Math.max(0,-(u*_+f)),M=-y*y+_*(_+2*h)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,y),o&&o.copy(bd).addScaledVector(Tl,_),M}intersectSphere(e,t){if(e.radius<0)return null;Qi.subVectors(e.center,this.origin);const r=Qi.dot(this.direction),o=Qi.dot(Qi)-r*r,l=e.radius*e.radius;if(o>l)return null;const u=Math.sqrt(l-o),f=r-u,h=r+u;return h<0?null:f<0?this.at(h,t):this.at(f,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,l,u,f,h;const p=1/this.direction.x,g=1/this.direction.y,y=1/this.direction.z,_=this.origin;return p>=0?(r=(e.min.x-_.x)*p,o=(e.max.x-_.x)*p):(r=(e.max.x-_.x)*p,o=(e.min.x-_.x)*p),g>=0?(l=(e.min.y-_.y)*g,u=(e.max.y-_.y)*g):(l=(e.max.y-_.y)*g,u=(e.min.y-_.y)*g),r>u||l>o||((l>r||isNaN(r))&&(r=l),(u<o||isNaN(o))&&(o=u),y>=0?(f=(e.min.z-_.z)*y,h=(e.max.z-_.z)*y):(f=(e.max.z-_.z)*y,h=(e.min.z-_.z)*y),r>h||f>o)||((f>r||r!==r)&&(r=f),(h<o||o!==o)&&(o=h),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,t,r,o,l){const u=this.origin,f=this.direction,h=f.x,p=f.y,g=f.z,y=e.x-u.x,_=e.y-u.y,M=e.z-u.z,E=t.x-u.x,T=t.y-u.y,v=t.z-u.z,S=r.x-u.x,P=r.y-u.y,B=r.z-u.z,D=Math.abs(h),F=Math.abs(p),L=Math.abs(g);let x,b,K,k,Z,te,V,se,ee,de,X,$;if(D>=F&&D>=L?(K=h,te=y,ee=E,$=S,h>=0?(x=p,b=g,k=_,Z=M,V=T,se=v,de=P,X=B):(x=g,b=p,k=M,Z=_,V=v,se=T,de=B,X=P)):F>=L?(K=p,te=_,ee=T,$=P,p>=0?(x=g,b=h,k=M,Z=y,V=v,se=E,de=B,X=S):(x=h,b=g,k=y,Z=M,V=E,se=v,de=S,X=B)):(K=g,te=M,ee=v,$=B,g>=0?(x=h,b=p,k=y,Z=_,V=E,se=T,de=S,X=P):(x=p,b=h,k=_,Z=y,V=T,se=E,de=P,X=S)),K===0)return null;const Y=x/K,z=b/K,I=1/K,J=k-Y*te,De=Z-z*te,W=V-Y*ee,ue=se-z*ee,he=de-Y*$,Ee=X-z*$,_e=he*ue-Ee*W,He=J*Ee-De*he,ut=W*De-ue*J;if(o){if(_e<0||He<0||ut<0)return null}else if((_e<0||He<0||ut<0)&&(_e>0||He>0||ut>0))return null;const Xe=_e+He+ut;if(Xe===0)return null;const Ie=I*(_e*te+He*ee+ut*$);return(Xe>0?Ie<0:Ie>0)?null:this.at(Ie/Xe,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qx extends sa{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new is,this.combine=z0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Bm=new Zt,Zr=new zf,Al=new lo,zm=new le,Rl=new le,Cl=new le,bl=new le,Hm=new le,Gm=new le,Vm=new le,Pl=new bt,Nl=new bt,Ll=new bt,Pd=new rn,Dl=new rn,Wm=new le,Il=new le;class rs extends Mi{constructor(e=new si,t=new qx){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const f=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=l}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,r){const o=this.geometry,l=o.attributes[e],u=o.morphAttributes[e],f=o.morphTargetsRelative;r.fromBufferAttribute(l,t);const h=this.morphTargetInfluences;if(u&&h){Dl.setScalar(0);for(let p=0,g=u.length;p<g;p++){const y=h[p];y!==0&&(Pd.fromBufferAttribute(u[p],t),f?Dl.addScaledVector(Pd,y):Dl.addScaledVector(Pd.sub(r),y))}r.add(Dl)}return r}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const r=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Al.copy(r.boundingSphere),Al.applyMatrix4(l),Zr.copy(e.ray).recast(e.near),!(Al.containsPoint(Zr.origin)===!1&&(Zr.intersectSphere(Al,zm)===null||Zr.origin.distanceToSquared(zm)>(e.far-e.near)**2))&&(Bm.copy(l).invert(),Zr.copy(e.ray).applyMatrix4(Bm),!(r.boundingBox!==null&&Zr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Zr)))}_computeIntersections(e,t,r){let o;const l=this.geometry,u=this.material,f=l.index,h=l.attributes.position,p=l.attributes.uv,g=l.attributes.uv1,y=l.attributes.normal,_=l.groups,M=l.drawRange;if(f!==null)if(Array.isArray(u))for(let E=0,T=_.length;E<T;E++){const v=_[E],S=u[v.materialIndex],P=Math.max(v.start,M.start),B=Math.min(f.count,Math.min(v.start+v.count,M.start+M.count));for(let D=P,F=B;D<F;D+=3){const L=f.getX(D),x=f.getX(D+1),b=f.getX(D+2);o=Ul(this,S,e,r,p,g,y,L,x,b),o&&(o.faceIndex=Math.floor(D/3),o.face.materialIndex=v.materialIndex,t.push(o))}}else{const E=Math.max(0,M.start),T=Math.min(f.count,M.start+M.count);for(let v=E,S=T;v<S;v+=3){const P=f.getX(v),B=f.getX(v+1),D=f.getX(v+2);o=Ul(this,u,e,r,p,g,y,P,B,D),o&&(o.faceIndex=Math.floor(v/3),t.push(o))}}else if(h!==void 0)if(Array.isArray(u))for(let E=0,T=_.length;E<T;E++){const v=_[E],S=u[v.materialIndex],P=Math.max(v.start,M.start),B=Math.min(h.count,Math.min(v.start+v.count,M.start+M.count));for(let D=P,F=B;D<F;D+=3){const L=D,x=D+1,b=D+2;o=Ul(this,S,e,r,p,g,y,L,x,b),o&&(o.faceIndex=Math.floor(D/3),o.face.materialIndex=v.materialIndex,t.push(o))}}else{const E=Math.max(0,M.start),T=Math.min(h.count,M.start+M.count);for(let v=E,S=T;v<S;v+=3){const P=v,B=v+1,D=v+2;o=Ul(this,u,e,r,p,g,y,P,B,D),o&&(o.faceIndex=Math.floor(v/3),t.push(o))}}}}function jx(s,e,t,r,o,l,u,f){let h;if(e.side===Vn?h=r.intersectTriangle(u,l,o,!0,f):h=r.intersectTriangle(o,l,u,e.side===es,f),h===null)return null;Il.copy(f),Il.applyMatrix4(s.matrixWorld);const p=t.ray.origin.distanceTo(Il);return p<t.near||p>t.far?null:{distance:p,point:Il.clone(),object:s}}function Ul(s,e,t,r,o,l,u,f,h,p){s.getVertexAttribute("position",f,Rl),s.getVertexAttribute("position",h,Cl),s.getVertexAttribute("position",p,bl);const g=jx(s,e,t,r,Rl,Cl,bl,Wm);if(g){const y=new le;Lr.getBarycoord(Wm,Rl,Cl,bl,y),o&&(s.getVertexAttribute("uv",f,Pl),s.getVertexAttribute("uv",h,Nl),s.getVertexAttribute("uv",p,Ll),g.uv=new bt().addScaledVector(Pl,y.x).addScaledVector(Nl,y.y).addScaledVector(Ll,y.z)),l&&(s.getVertexAttribute("uv1",f,Pl),s.getVertexAttribute("uv1",h,Nl),s.getVertexAttribute("uv1",p,Ll),g.uv1=new bt().addScaledVector(Pl,y.x).addScaledVector(Nl,y.y).addScaledVector(Ll,y.z)),u&&(s.getVertexAttribute("normal",f,Hm),s.getVertexAttribute("normal",h,Gm),s.getVertexAttribute("normal",p,Vm),g.normal=new le().addScaledVector(Hm,y.x).addScaledVector(Gm,y.y).addScaledVector(Vm,y.z),g.normal.dot(r.direction)>0&&g.normal.multiplyScalar(-1));const _={a:f,b:h,c:p,normal:new le,materialIndex:0};Lr.getNormal(Rl,Cl,bl,_.normal),g.face=_,g.barycoord=y}return g}class $x extends Nn{constructor(e=null,t=1,r=1,o,l,u,f,h,p=nn,g=nn,y,_){super(null,u,f,h,p,g,o,l,y,_),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Jr=new lo,Yx=new bt(.5,.5),Fl=new le;class fc{constructor(e=new Pr,t=new Pr,r=new Pr,o=new Pr,l=new Pr,u=new Pr){this.planes=[e,t,r,o,l,u]}set(e,t,r,o,l,u){const f=this.planes;return f[0].copy(e),f[1].copy(t),f[2].copy(r),f[3].copy(o),f[4].copy(l),f[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=xi,r=!1){const o=this.planes,l=e.elements,u=l[0],f=l[1],h=l[2],p=l[3],g=l[4],y=l[5],_=l[6],M=l[7],E=l[8],T=l[9],v=l[10],S=l[11],P=l[12],B=l[13],D=l[14],F=l[15];if(o[0].setComponents(p-u,M-g,S-E,F-P).normalize(),o[1].setComponents(p+u,M+g,S+E,F+P).normalize(),o[2].setComponents(p+f,M+y,S+T,F+B).normalize(),o[3].setComponents(p-f,M-y,S-T,F-B).normalize(),r)o[4].setComponents(h,_,v,D).normalize(),o[5].setComponents(p-h,M-_,S-v,F-D).normalize();else if(o[4].setComponents(p-h,M-_,S-v,F-D).normalize(),t===xi)o[5].setComponents(p+h,M+_,S+v,F+D).normalize();else if(t===uc)o[5].setComponents(h,_,v,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Jr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Jr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Jr)}intersectsSprite(e){Jr.center.set(0,0,0);const t=Yx.distanceTo(e.center);return Jr.radius=.7071067811865476+t,Jr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Jr)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(Fl.x=o.normal.x>0?e.max.x:e.min.x,Fl.y=o.normal.y>0?e.max.y:e.min.y,Fl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Fl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Xm=new Zt;class Hf{constructor(){this.coordinateSystem=xi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,r=this._frustums;for(let o=0;o<t.length;o++){const l=t[o];Xm.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),r[o]===void 0&&(r[o]=new fc),r[o].setFromProjectionMatrix(Xm,l.coordinateSystem,l.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,r=e._frustums;for(let o=0;o<e._count;o++)t[o]===void 0&&(t[o]=new fc),t[o].copy(r[o]);return this._count=e._count,this}clone(){return new Hf().copy(this)}}class dg extends sa{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const hc=new le,pc=new le,qm=new Zt,$a=new zf,Ol=new lo,Nd=new le,jm=new le;class Kx extends Mi{constructor(e=new si,t=new dg){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[0];for(let o=1,l=t.count;o<l;o++)hc.fromBufferAttribute(t,o-1),pc.fromBufferAttribute(t,o),r[o]=r[o-1],r[o]+=hc.distanceTo(pc);e.setAttribute("lineDistance",new yi(r,1))}else ht("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const r=this.geometry,o=this.matrixWorld,l=e.params.Line.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Ol.copy(r.boundingSphere),Ol.applyMatrix4(o),Ol.radius+=l,e.ray.intersectsSphere(Ol)===!1)return;qm.copy(o).invert(),$a.copy(e.ray).applyMatrix4(qm);const f=l/o.getMaxScaleOnAxis(),h=f*f,p=this.isLineSegments?2:1,g=r.index,_=r.attributes.position;if(g!==null){const M=Math.max(0,u.start),E=Math.min(g.count,u.start+u.count);for(let T=M,v=E-1;T<v;T+=p){const S=g.getX(T),P=g.getX(T+1),B=kl(this,e,$a,h,S,P,T);B&&t.push(B)}if(this.isLineLoop){const T=g.getX(E-1),v=g.getX(M),S=kl(this,e,$a,h,T,v,E-1);S&&t.push(S)}}else{const M=Math.max(0,u.start),E=Math.min(_.count,u.start+u.count);for(let T=M,v=E-1;T<v;T+=p){const S=kl(this,e,$a,h,T,T+1,T);S&&t.push(S)}if(this.isLineLoop){const T=kl(this,e,$a,h,E-1,M,E-1);T&&t.push(T)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const f=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=l}}}}}function kl(s,e,t,r,o,l,u){const f=s.geometry.attributes.position;if(hc.fromBufferAttribute(f,o),pc.fromBufferAttribute(f,l),t.distanceSqToSegment(hc,pc,Nd,jm)>r)return;Nd.applyMatrix4(s.matrixWorld);const p=e.ray.origin.distanceTo(Nd);if(!(p<e.near||p>e.far))return{distance:p,point:jm.clone().applyMatrix4(s.matrixWorld),index:u,face:null,faceIndex:null,barycoord:null,object:s}}const $m=new le,Ym=new le;class Zx extends Kx{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[];for(let o=0,l=t.count;o<l;o+=2)$m.fromBufferAttribute(t,o),Ym.fromBufferAttribute(t,o+1),r[o]=o===0?0:r[o-1],r[o+1]=r[o]+$m.distanceTo(Ym);e.setAttribute("lineDistance",new yi(r,1))}else ht("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Af extends sa{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Km=new Zt,Rf=new zf,Bl=new lo,zl=new le;class Zm extends Mi{constructor(e=new si,t=new Af){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const r=this.geometry,o=this.matrixWorld,l=e.params.Points.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Bl.copy(r.boundingSphere),Bl.applyMatrix4(o),Bl.radius+=l,e.ray.intersectsSphere(Bl)===!1)return;Km.copy(o).invert(),Rf.copy(e.ray).applyMatrix4(Km);const f=l/o.getMaxScaleOnAxis(),h=f*f,p=r.index,y=r.attributes.position;if(p!==null){const _=Math.max(0,u.start),M=Math.min(p.count,u.start+u.count);for(let E=_,T=M;E<T;E++){const v=p.getX(E);zl.fromBufferAttribute(y,v),Jm(zl,v,h,o,e,t,this)}}else{const _=Math.max(0,u.start),M=Math.min(y.count,u.start+u.count);for(let E=_,T=M;E<T;E++)zl.fromBufferAttribute(y,E),Jm(zl,E,h,o,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const f=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=l}}}}}function Jm(s,e,t,r,o,l,u){const f=Rf.distanceSqToPoint(s);if(f<t){const h=new le;Rf.closestPointToPoint(s,h),h.applyMatrix4(r);const p=o.ray.origin.distanceTo(h);if(p<o.near||p>o.far)return;l.push({distance:p,distanceToRay:Math.sqrt(f),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:u})}}class fg extends Nn{constructor(e=[],t=Dr,r,o,l,u,f,h,p,g){super(e,t,r,o,l,u,f,h,p,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Jx extends Nn{constructor(e,t,r,o,l,u,f,h,p){super(e,t,r,o,l,u,f,h,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class na extends Nn{constructor(e,t,r=Oi,o,l,u,f=nn,h=nn,p,g=ar,y=1){if(g!==ar&&g!==tr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const _={width:e,height:t,depth:y};super(_,o,l,u,f,h,g,r,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class hg extends na{constructor(e,t=Oi,r=Dr,o,l,u=nn,f=nn,h,p=ar){const g={width:e,height:e,depth:1},y=[g,g,g,g,g,g];super(e,e,t,r,o,l,u,f,h,p),this.image=y,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class pg extends Nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class co extends si{constructor(e=1,t=1,r=1,o=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:l,depthSegments:u};const f=this;o=Math.floor(o),l=Math.floor(l),u=Math.floor(u);const h=[],p=[],g=[],y=[];let _=0,M=0;E("z","y","x",-1,-1,r,t,e,u,l,0),E("z","y","x",1,-1,r,t,-e,u,l,1),E("x","z","y",1,1,e,r,t,o,u,2),E("x","z","y",1,-1,e,r,-t,o,u,3),E("x","y","z",1,-1,e,t,r,o,l,4),E("x","y","z",-1,-1,e,t,-r,o,l,5),this.setIndex(h),this.setAttribute("position",new yi(p,3)),this.setAttribute("normal",new yi(g,3)),this.setAttribute("uv",new yi(y,2));function E(T,v,S,P,B,D,F,L,x,b,K){const k=D/x,Z=F/b,te=D/2,V=F/2,se=L/2,ee=x+1,de=b+1;let X=0,$=0;const Y=new le;for(let z=0;z<de;z++){const I=z*Z-V;for(let J=0;J<ee;J++){const De=J*k-te;Y[T]=De*P,Y[v]=I*B,Y[S]=se,p.push(Y.x,Y.y,Y.z),Y[T]=0,Y[v]=0,Y[S]=L>0?1:-1,g.push(Y.x,Y.y,Y.z),y.push(J/x),y.push(1-z/b),X+=1}}for(let z=0;z<b;z++)for(let I=0;I<x;I++){const J=_+I+ee*z,De=_+I+ee*(z+1),W=_+(I+1)+ee*(z+1),ue=_+(I+1)+ee*z;h.push(J,De,ue),h.push(De,W,ue),$+=6}f.addGroup(M,$,K),M+=$,_+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new co(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class xc extends si{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const l=e/2,u=t/2,f=Math.floor(r),h=Math.floor(o),p=f+1,g=h+1,y=e/f,_=t/h,M=[],E=[],T=[],v=[];for(let S=0;S<g;S++){const P=S*_-u;for(let B=0;B<p;B++){const D=B*y-l;E.push(D,-P,0),T.push(0,0,1),v.push(B/f),v.push(1-S/h)}}for(let S=0;S<h;S++)for(let P=0;P<f;P++){const B=P+p*S,D=P+p*(S+1),F=P+1+p*(S+1),L=P+1+p*S;M.push(B,D,L),M.push(D,F,L)}this.setIndex(M),this.setAttribute("position",new yi(E,3)),this.setAttribute("normal",new yi(T,3)),this.setAttribute("uv",new yi(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xc(e.width,e.height,e.widthSegments,e.heightSegments)}}function ia(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const o=s[t][r];if(Qm(o))o.isRenderTargetTexture?(ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone();else if(Array.isArray(o))if(Qm(o[0])){const l=[];for(let u=0,f=o.length;u<f;u++)l[u]=o[u].clone();e[t][r]=l}else e[t][r]=o.slice();else e[t][r]=o}}return e}function In(s){const e={};for(let t=0;t<s.length;t++){const r=ia(s[t]);for(const o in r)e[o]=r[o]}return e}function Qm(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Qx(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function mg(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Tt.workingColorSpace}const e1={clone:ia,merge:In};var t1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,n1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ss extends sa{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=t1,this.fragmentShader=n1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ia(e.uniforms),this.uniformsGroups=Qx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const r in e.uniforms){const o=e.uniforms[r];switch(this.uniforms[r]={},o.type){case"t":this.uniforms[r].value=t[o.value]||null;break;case"c":this.uniforms[r].value=new Ct().setHex(o.value);break;case"v2":this.uniforms[r].value=new bt().fromArray(o.value);break;case"v3":this.uniforms[r].value=new le().fromArray(o.value);break;case"v4":this.uniforms[r].value=new rn().fromArray(o.value);break;case"m3":this.uniforms[r].value=new gt().fromArray(o.value);break;case"m4":this.uniforms[r].value=new Zt().fromArray(o.value);break;default:this.uniforms[r].value=o.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class i1 extends ss{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class r1 extends sa{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class s1 extends sa{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Hl=new le,Gl=new ra,Li=new le;class gg extends Mi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Hl,Gl,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hl,Gl,Li.set(1,1,1)).invert()}updateWorldMatrix(e,t,r=!1){const o=super.updateWorldMatrix(e,t,r);return this.matrixWorld.decompose(Hl,Gl,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hl,Gl,Li.set(1,1,1)).invert(),o}clone(){return new this.constructor().copy(this)}}const Cr=new le,e0=new bt,t0=new bt;class _i extends gg{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Tf*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(od*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Tf*2*Math.atan(Math.tan(od*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z),Cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z)}getViewSize(e,t){return this.getViewBounds(e,e0,t0),t.subVectors(t0,e0)}setViewOffset(e,t,r,o,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(od*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,l=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const h=u.fullWidth,p=u.fullHeight;l+=u.offsetX*o/h,t-=u.offsetY*r/p,o*=u.width/h,r*=u.height/p}const f=this.filmOffset;f!==0&&(l+=e*f/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class a1 extends gg{constructor(e=-1,t=1,r=1,o=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=r-e,u=r+e,f=o+t,h=o-t;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=p*this.view.offsetX,u=l+p*this.view.width,f-=g*this.view.offsetY,h=f-g*this.view.height}this.projectionMatrix.makeOrthographic(l,u,f,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Gs=-90,Vs=1;class Gf extends Mi{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new _i(Gs,Vs,e,t);o.layers=this.layers,this.add(o);const l=new _i(Gs,Vs,e,t);l.layers=this.layers,this.add(l);const u=new _i(Gs,Vs,e,t);u.layers=this.layers,this.add(u);const f=new _i(Gs,Vs,e,t);f.layers=this.layers,this.add(f);const h=new _i(Gs,Vs,e,t);h.layers=this.layers,this.add(h);const p=new _i(Gs,Vs,e,t);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,l,u,f,h]=t;for(const p of t)this.remove(p);if(e===xi)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),f.up.set(0,1,0),f.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===uc)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),f.up.set(0,-1,0),f.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of t)this.add(p),p.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,f,h,p,g]=this.children,y=e.getRenderTarget(),_=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const T=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(r,0,o),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(r,1,o),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(r,2,o),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(r,3,o),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(r,4,o),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),r.texture.mipmapsAutoUpdate=T,e.setRenderTarget(r,5,o),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,g),e.setRenderTarget(y,_,M),e.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class o1 extends _i{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function n0(s,e,t,r){const o=l1(r);switch(t){case Q0:return s*e;case tg:return s*e/o.components*o.byteLength;case Uf:return s*e/o.components*o.byteLength;case ns:return s*e*2/o.components*o.byteLength;case Ff:return s*e*2/o.components*o.byteLength;case eg:return s*e*3/o.components*o.byteLength;case Ui:return s*e*4/o.components*o.byteLength;case Of:return s*e*4/o.components*o.byteLength;case Zl:case Jl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ql:case ec:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case $d:case Kd:return Math.max(s,16)*Math.max(e,8)/4;case jd:case Yd:return Math.max(s,8)*Math.max(e,8)/2;case Zd:case Jd:case ef:case tf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Qd:case ac:case nf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case rf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case sf:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case af:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case of:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case lf:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case cf:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case uf:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case df:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case ff:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case hf:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case pf:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case mf:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case gf:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case _f:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case vf:case xf:case Sf:return Math.ceil(s/4)*Math.ceil(e/4)*16;case yf:case Mf:return Math.ceil(s/4)*Math.ceil(e/4)*8;case oc:case Ef:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function l1(s){switch(s){case ri:case Y0:return{byteLength:1,components:1};case so:case K0:case ki:return{byteLength:2,components:1};case Df:case If:return{byteLength:2,components:4};case Oi:case Lf:case vi:return{byteLength:4,components:1};case Z0:case J0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Nf}}));typeof window<"u"&&(window.__THREE__?ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Nf);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function _g(){let s=null,e=!1,t=null,r=null;function o(l,u){r=s.requestAnimationFrame(o),t(l,u)}return{start:function(){e!==!0&&t!==null&&s!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function c1(s){const e=new WeakMap;function t(h,p){const g=h.array,y=h.usage,_=g.byteLength,M=s.createBuffer();s.bindBuffer(p,M),s.bufferData(p,g,y),h.onUploadCallback();let E;if(g instanceof Float32Array)E=s.FLOAT;else if(typeof Float16Array<"u"&&g instanceof Float16Array)E=s.HALF_FLOAT;else if(g instanceof Uint16Array)E=s.UNSIGNED_SHORT;else if(g instanceof Int16Array)E=s.SHORT;else if(g instanceof Uint32Array)E=s.UNSIGNED_INT;else if(g instanceof Int32Array)E=s.INT;else if(g instanceof Int8Array)E=s.BYTE;else if(g instanceof Uint8Array)E=s.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)E=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:M,type:E,bytesPerElement:g.BYTES_PER_ELEMENT,version:h.version,size:_}}function r(h,p,g){const y=p.array,_=p.updateRanges;if(s.bindBuffer(g,h),_.length===0)s.bufferSubData(g,0,y);else{_.sort(o);let M=0;for(let E=1;E<_.length;E++){const T=_[M],v=_[E];v.start<=T.start+T.count+1?T.count=Math.max(T.count,v.start+v.count-T.start):(++M,_[M]=v)}_.length=M+1;for(let E=0,T=_.length;E<T;E++){const v=_[E];s.bufferSubData(g,v.start*y.BYTES_PER_ELEMENT,y,v.start,v.count)}p.clearUpdateRanges()}p.onUploadCallback()}function o(h,p){return h.start-p.start}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function u(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=e.get(h);p&&(s.deleteBuffer(p.buffer),e.delete(h))}function f(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const y=e.get(h);(!y||y.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const g=e.get(h);if(g===void 0)e.set(h,t(h,p));else if(g.version<h.version){if(g.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(g.buffer,h,p),g.version=h.version}}return{get:l,remove:u,update:f}}var u1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,d1=`#ifdef USE_ALPHAHASH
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
#endif`,f1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,p1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,m1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g1=`#ifdef USE_AOMAP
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
#endif`,_1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,v1=`#ifdef USE_BATCHING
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
#endif`,x1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,S1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,y1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,E1=`#ifdef USE_IRIDESCENCE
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
#endif`,T1=`#ifdef USE_BUMPMAP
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
#endif`,w1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,A1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,R1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,C1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,b1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,P1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,N1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,L1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,D1=`#define PI 3.141592653589793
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
} // validated`,I1=`vec3 transformedNormal = objectNormal;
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
#endif`,U1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,O1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,k1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,B1="gl_FragColor = linearToOutputTexel( gl_FragColor );",z1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,H1=`#ifdef USE_ENVMAP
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
#endif`,G1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,V1=`#ifdef USE_ENVMAP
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
#endif`,W1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X1=`#ifdef USE_ENVMAP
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
#endif`,q1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,j1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Y1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,K1=`#ifdef USE_GRADIENTMAP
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
}`,Z1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,J1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,eS=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,tS=`#ifdef USE_ANISOTROPY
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
#endif`,nS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,iS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,aS=`PhysicalMaterial material;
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
#endif`,oS=`uniform sampler2D dfgLUT;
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
}`,lS=`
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
#endif`,cS=`#if defined( RE_IndirectDiffuse )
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
#endif`,uS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dS=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,fS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_S=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xS=`#if defined( USE_POINTS_UV )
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
#endif`,SS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,MS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ES=`#if defined( USE_MORPHCOLORS )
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
#endif`,TS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wS=`#ifdef USE_MORPHTARGETS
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
#endif`,AS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,RS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,CS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,PS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,NS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,LS=`#ifdef USE_NORMALMAP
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
#endif`,DS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,IS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,US=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,FS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,OS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,BS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,HS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,GS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,VS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,WS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,XS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$S=`float getShadowMask() {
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
}`,YS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,KS=`#ifdef USE_SKINNING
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
#endif`,ZS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,JS=`#ifdef USE_SKINNING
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
#endif`,QS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ey=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ty=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ny=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,iy=`#ifdef USE_TRANSMISSION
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
#endif`,ry=`#ifdef USE_TRANSMISSION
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
#endif`,sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ly=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const cy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uy=`uniform sampler2D t2D;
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
}`,dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fy=`uniform float backgroundBlurriness;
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
}`,hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,py=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,my=`#include <common>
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
}`,gy=`#if DEPTH_PACKING == 3200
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
}`,_y=`#define DISTANCE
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
}`,vy=`#define DISTANCE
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
}`,xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yy=`uniform float scale;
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
}`,My=`uniform vec3 diffuse;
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
}`,Ey=`#include <common>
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
}`,Ty=`uniform vec3 diffuse;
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
}`,wy=`#define LAMBERT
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
}`,Ay=`#define LAMBERT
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
}`,Ry=`#define MATCAP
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
}`,Cy=`#define MATCAP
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
}`,by=`#define NORMAL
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
}`,Py=`#define NORMAL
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
}`,Ny=`#define PHONG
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
}`,Ly=`#define PHONG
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
}`,Dy=`#define STANDARD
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
}`,Iy=`#define STANDARD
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
}`,Uy=`#define TOON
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
}`,Fy=`#define TOON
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
}`,Oy=`uniform float size;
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
}`,ky=`uniform vec3 diffuse;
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
}`,By=`#include <common>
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
}`,zy=`uniform vec3 color;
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
}`,Hy=`uniform float rotation;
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
}`,Gy=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:u1,alphahash_pars_fragment:d1,alphamap_fragment:f1,alphamap_pars_fragment:h1,alphatest_fragment:p1,alphatest_pars_fragment:m1,aomap_fragment:g1,aomap_pars_fragment:_1,batching_pars_vertex:v1,batching_vertex:x1,begin_vertex:S1,beginnormal_vertex:y1,bsdfs:M1,iridescence_fragment:E1,bumpmap_pars_fragment:T1,clipping_planes_fragment:w1,clipping_planes_pars_fragment:A1,clipping_planes_pars_vertex:R1,clipping_planes_vertex:C1,color_fragment:b1,color_pars_fragment:P1,color_pars_vertex:N1,color_vertex:L1,common:D1,defaultnormal_vertex:I1,displacementmap_pars_vertex:U1,displacementmap_vertex:F1,emissivemap_fragment:O1,emissivemap_pars_fragment:k1,colorspace_fragment:B1,colorspace_pars_fragment:z1,envmap_fragment:H1,envmap_common_pars_fragment:G1,envmap_pars_fragment:V1,envmap_pars_vertex:W1,envmap_physical_pars_fragment:tS,envmap_vertex:X1,fog_vertex:q1,fog_pars_vertex:j1,fog_fragment:$1,fog_pars_fragment:Y1,gradientmap_pars_fragment:K1,lightmap_pars_fragment:Z1,lights_lambert_fragment:J1,lights_lambert_pars_fragment:Q1,lights_pars_begin:eS,lights_toon_fragment:nS,lights_toon_pars_fragment:iS,lights_phong_fragment:rS,lights_phong_pars_fragment:sS,lights_physical_fragment:aS,lights_physical_pars_fragment:oS,lights_fragment_begin:lS,lights_fragment_maps:cS,lights_fragment_end:uS,lightprobes_pars_fragment:dS,logdepthbuf_fragment:fS,logdepthbuf_pars_fragment:hS,logdepthbuf_pars_vertex:pS,logdepthbuf_vertex:mS,map_fragment:gS,map_pars_fragment:_S,map_particle_fragment:vS,map_particle_pars_fragment:xS,metalnessmap_fragment:SS,metalnessmap_pars_fragment:yS,morphinstance_vertex:MS,morphcolor_vertex:ES,morphnormal_vertex:TS,morphtarget_pars_vertex:wS,morphtarget_vertex:AS,normal_fragment_begin:RS,normal_fragment_maps:CS,normal_pars_fragment:bS,normal_pars_vertex:PS,normal_vertex:NS,normalmap_pars_fragment:LS,clearcoat_normal_fragment_begin:DS,clearcoat_normal_fragment_maps:IS,clearcoat_pars_fragment:US,iridescence_pars_fragment:FS,opaque_fragment:OS,packing:kS,premultiplied_alpha_fragment:BS,project_vertex:zS,dithering_fragment:HS,dithering_pars_fragment:GS,roughnessmap_fragment:VS,roughnessmap_pars_fragment:WS,shadowmap_pars_fragment:XS,shadowmap_pars_vertex:qS,shadowmap_vertex:jS,shadowmask_pars_fragment:$S,skinbase_vertex:YS,skinning_pars_vertex:KS,skinning_vertex:ZS,skinnormal_vertex:JS,specularmap_fragment:QS,specularmap_pars_fragment:ey,tonemapping_fragment:ty,tonemapping_pars_fragment:ny,transmission_fragment:iy,transmission_pars_fragment:ry,uv_pars_fragment:sy,uv_pars_vertex:ay,uv_vertex:oy,worldpos_vertex:ly,background_vert:cy,background_frag:uy,backgroundCube_vert:dy,backgroundCube_frag:fy,cube_vert:hy,cube_frag:py,depth_vert:my,depth_frag:gy,distance_vert:_y,distance_frag:vy,equirect_vert:xy,equirect_frag:Sy,linedashed_vert:yy,linedashed_frag:My,meshbasic_vert:Ey,meshbasic_frag:Ty,meshlambert_vert:wy,meshlambert_frag:Ay,meshmatcap_vert:Ry,meshmatcap_frag:Cy,meshnormal_vert:by,meshnormal_frag:Py,meshphong_vert:Ny,meshphong_frag:Ly,meshphysical_vert:Dy,meshphysical_frag:Iy,meshtoon_vert:Uy,meshtoon_frag:Fy,points_vert:Oy,points_frag:ky,shadow_vert:By,shadow_frag:zy,sprite_vert:Hy,sprite_frag:Gy};class Vf extends Fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new fg(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new co(5,5,5),l=new ss({name:"CubemapFromEquirect",uniforms:ia(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Vn,blending:Ys});l.uniforms.tEquirect.value=t;const u=new rs(o,l),f=t.minFilter;return t.minFilter===ea&&(t.minFilter=Gn),new Gf(1,10,this).update(e,u),t.minFilter=f,u.geometry.dispose(),u.material.dispose(),this}clear(e,t=!0,r=!0,o=!0){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,o);e.setRenderTarget(l)}}class vg{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Gf(1,10,null),this._boxMesh=new rs(new co(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let r;return e.mapping===Dr||e.mapping===ts?(this._cubemapMaterial===null&&(this._cubemapMaterial=r0(this._name)),r=this._cubemapMaterial,r.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=i0(this._name)),r=this._equirectMaterial),r.uniforms.envMap.value=e,this.render(t,0,r),t}render(e,t,r){const o=this._boxMesh,l=this._cubeCamera;o.material=r,l.renderTarget=e,l.activeMipmapLevel=t;const u=e.width>>t;e.viewport.set(0,0,u,u),l.update(this._renderer,o),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=r0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=i0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function mc(s,e,t){return new Vf(s,{minFilter:ea,generateMipmaps:e,type:ki,colorSpace:lc,depthBuffer:t})}function aa(s,e,t){return new ss({name:s,uniforms:e,vertexShader:xt.cube_vert,fragmentShader:t,side:Vn,blending:Ys,depthTest:!1,depthWrite:!1})}function i0(s){return aa(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function r0(s){return aa(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const Vy=256,s0=256,Wy=512;class Xy{constructor(e){this._cubeMapGenerator=new vg(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,r=null){const o=t*9-1,l=(o<0?Math.max(o+1,0):Math.pow(2,o))/64,u=Math.min(Math.max(wf(6/l),16),Vy),f=Math.min(2*u,s0),h=2/f,p=2/u,g=Math.max(Math.sqrt(Math.max(l*l-p*p/3-h*h/6,0)),.25*p);r!==null&&r.width!==u&&(r.dispose(),r=null),r===null&&(r=mc(u,!1,!1),r.texture.minFilter=Gn);const y=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=qy());const _=this._blurMaterial.uniforms;return _.envMap.value=y.texture,_.falloff.value=-.5/(g*g),_.level.value=Math.log2(y.width/f),_.sourceSize.value=f,_.radius.value=u>16?Math.ceil(4*g/h):0,this._cubeMapGenerator.render(r,0,this._blurMaterial),r}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,o=e.mapping===Dr||e.mapping===ts?t[0].width||t[0].image.width:t.width/8,l=Math.min(Math.max(wf(o),s0),Wy);return this._sourceTarget!==null&&this._sourceTarget.width!==l&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=mc(l,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function qy(){return aa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const ze={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gt}},envmap:{envMap:{value:null},envMapRotation:{value:new gt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gt},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0},uvTransform:{value:new gt}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}}},Ii={basic:{uniforms:In([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:In([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Ct(0)},envMapIntensity:{value:1}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:In([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:In([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:In([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new Ct(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:In([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:In([ze.points,ze.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:In([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:In([ze.common,ze.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:In([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:In([ze.sprite,ze.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gt}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distance:{uniforms:In([ze.common,ze.displacementmap,{referencePosition:{value:new le},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distance_vert,fragmentShader:xt.distance_frag},shadow:{uniforms:In([ze.lights,ze.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};Ii.physical={uniforms:In([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gt},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new gt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gt},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gt},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gt},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gt},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gt}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};const Vl={r:0,b:0,g:0},jy=new Zt,xg=new gt;xg.set(-1,0,0,0,1,0,0,0,1);function $y(s,e,t,r,o,l){const u=new Ct(0);let f=o===!0?0:1,h,p,g=null,y=0,_=null,M=new WeakMap,E=null;function T(F){let L=F.isScene===!0?F.background:null;if(L&&L.isTexture){const x=L.mapping;(x===Dr||x===ts||x===Yl||x===Kl)&&F.backgroundBlurriness>0&&L.isPMREMTexture===!1?L=v(F):L=e.get(L)}return L}function v(F){const L=F.background;let x=M.get(F);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},M.set(F,x));const b=F.backgroundBlurriness;if(x.texture!==L||x.version!==L.pmremVersion||x.blurriness!==b){const K=L.image;if(!(K&&(L.isCubeTexture===!0?K.length===6&&K.includes(void 0)===!1:K.height>0)))return null;E===null&&(E=new Xy(s)),x.renderTarget=E.fromTexture(L,b,x.renderTarget),x.texture!==L&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),L.addEventListener("dispose",x.onTextureDispose),x.texture=L),x.version=L.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function S(F){let L=!1;const x=T(F);x===null?B(u,f):x&&x.isColor&&(B(x,1),L=!0);const b=s.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,l):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,l),(s.autoClear||L)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function P(F,L){const x=T(L);x&&x.isCubeTexture?(p===void 0&&(p=new rs(new co(1,1,1),new ss({name:"BackgroundCubeMaterial",uniforms:ia(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(b,K,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),p.material.uniforms.envMap.value=x,p.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(jy.makeRotationFromEuler(L.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(xg),p.material.toneMapped=Tt.getTransfer(x.colorSpace)!==Ut,(g!==x||y!==x.version||_!==s.toneMapping)&&(p.material.needsUpdate=!0,g=x,y=x.version,_=s.toneMapping),p.layers.enableAll(),F.unshift(p,p.geometry,p.material,0,0,null)):x&&x.isTexture&&(h===void 0&&(h=new rs(new xc(2,2),new ss({name:"BackgroundMaterial",uniforms:ia(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=x,h.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,h.material.toneMapped=Tt.getTransfer(x.colorSpace)!==Ut,x.matrixAutoUpdate===!0&&x.updateMatrix(),h.material.uniforms.uvTransform.value.copy(x.matrix),(g!==x||y!==x.version||_!==s.toneMapping)&&(h.material.needsUpdate=!0,g=x,y=x.version,_=s.toneMapping),h.layers.enableAll(),F.unshift(h,h.geometry,h.material,0,0,null))}function B(F,L){F.getRGB(Vl,mg(s)),t.buffers.color.setClear(Vl.r,Vl.g,Vl.b,L,l)}function D(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),M=new WeakMap,E!==null&&(E.dispose(),E=null)}return{getClearColor:function(){return u},setClearColor:function(F,L=1){u.set(F),f=L,B(u,f)},getClearAlpha:function(){return f},setClearAlpha:function(F){f=F,B(u,f)},render:S,addToRenderList:P,dispose:D}}function Yy(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=_(null);let l=o,u=!1;function f(Z,te,V,se,ee){let de=!1;const X=y(Z,se,V,te);l!==X&&(l=X,p(l.object)),de=M(Z,se,V,ee),de&&E(Z,se,V,ee),ee!==null&&e.update(ee,s.ELEMENT_ARRAY_BUFFER),(de||u)&&(u=!1,D(Z,te,V,se),ee!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(ee).buffer))}function h(){return s.createVertexArray()}function p(Z){return s.bindVertexArray(Z)}function g(Z){return s.deleteVertexArray(Z)}function y(Z,te,V,se){const ee=se.wireframe===!0;let de=r[te.id];de===void 0&&(de={},r[te.id]=de);const X=Z.isInstancedMesh===!0?Z.id:0;let $=de[X];$===void 0&&($={},de[X]=$);let Y=$[V.id];Y===void 0&&(Y={},$[V.id]=Y);let z=Y[ee];return z===void 0&&(z=_(h()),Y[ee]=z),z}function _(Z){const te=[],V=[],se=[];for(let ee=0;ee<t;ee++)te[ee]=0,V[ee]=0,se[ee]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:te,enabledAttributes:V,attributeDivisors:se,object:Z,attributes:{},index:null}}function M(Z,te,V,se){const ee=l.attributes,de=te.attributes;let X=0;const $=V.getAttributes();for(const Y in $)if($[Y].location>=0){const I=ee[Y];let J=de[Y];if(J===void 0&&(Y==="instanceMatrix"&&Z.instanceMatrix&&(J=Z.instanceMatrix),Y==="instanceColor"&&Z.instanceColor&&(J=Z.instanceColor)),I===void 0||I.attribute!==J||J&&I.data!==J.data)return!0;X++}return l.attributesNum!==X||l.index!==se}function E(Z,te,V,se){const ee={},de=te.attributes;let X=0;const $=V.getAttributes();for(const Y in $)if($[Y].location>=0){let I=de[Y];I===void 0&&(Y==="instanceMatrix"&&Z.instanceMatrix&&(I=Z.instanceMatrix),Y==="instanceColor"&&Z.instanceColor&&(I=Z.instanceColor));const J={};J.attribute=I,I&&I.data&&(J.data=I.data),ee[Y]=J,X++}l.attributes=ee,l.attributesNum=X,l.index=se}function T(){const Z=l.newAttributes;for(let te=0,V=Z.length;te<V;te++)Z[te]=0}function v(Z){S(Z,0)}function S(Z,te){const V=l.newAttributes,se=l.enabledAttributes,ee=l.attributeDivisors;V[Z]=1,se[Z]===0&&(s.enableVertexAttribArray(Z),se[Z]=1),ee[Z]!==te&&(s.vertexAttribDivisor(Z,te),ee[Z]=te)}function P(){const Z=l.newAttributes,te=l.enabledAttributes;for(let V=0,se=te.length;V<se;V++)te[V]!==Z[V]&&(s.disableVertexAttribArray(V),te[V]=0)}function B(Z,te,V,se,ee,de,X){X===!0?s.vertexAttribIPointer(Z,te,V,ee,de):s.vertexAttribPointer(Z,te,V,se,ee,de)}function D(Z,te,V,se){T();const ee=se.attributes,de=V.getAttributes(),X=te.defaultAttributeValues;for(const $ in de){const Y=de[$];if(Y.location>=0){let z=ee[$];if(z===void 0&&($==="instanceMatrix"&&Z.instanceMatrix&&(z=Z.instanceMatrix),$==="instanceColor"&&Z.instanceColor&&(z=Z.instanceColor)),z!==void 0){const I=z.normalized,J=z.itemSize,De=e.get(z);if(De===void 0)continue;const W=De.buffer,ue=De.type,he=De.bytesPerElement,Ee=ue===s.INT||ue===s.UNSIGNED_INT||z.gpuType===Lf;if(z.isInterleavedBufferAttribute){const _e=z.data,He=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,ut=z.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Xe=0;Xe<Y.locationSize;Xe++)S(Y.location+Xe,_e.meshPerAttribute);Z.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Xe=0;Xe<Y.locationSize;Xe++)v(Y.location+Xe);s.bindBuffer(s.ARRAY_BUFFER,W);for(let Xe=0;Xe<Y.locationSize;Xe++)B(Y.location+Xe,J/Y.locationSize,ue,I,He*he,(ut+J/Y.locationSize*Xe)*he,Ee)}else{if(z.isInstancedBufferAttribute){for(let _e=0;_e<Y.locationSize;_e++)S(Y.location+_e,z.meshPerAttribute);Z.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let _e=0;_e<Y.locationSize;_e++)v(Y.location+_e);s.bindBuffer(s.ARRAY_BUFFER,W);for(let _e=0;_e<Y.locationSize;_e++)B(Y.location+_e,J/Y.locationSize,ue,I,J*he,J/Y.locationSize*_e*he,Ee)}}else if(X!==void 0){const I=X[$];if(I!==void 0)switch(I.length){case 2:s.vertexAttrib2fv(Y.location,I);break;case 3:s.vertexAttrib3fv(Y.location,I);break;case 4:s.vertexAttrib4fv(Y.location,I);break;default:s.vertexAttrib1fv(Y.location,I)}}}}P()}function F(){K();for(const Z in r){const te=r[Z];for(const V in te){const se=te[V];for(const ee in se){const de=se[ee];for(const X in de)g(de[X].object),delete de[X];delete se[ee]}}delete r[Z]}}function L(Z){if(r[Z.id]===void 0)return;const te=r[Z.id];for(const V in te){const se=te[V];for(const ee in se){const de=se[ee];for(const X in de)g(de[X].object),delete de[X];delete se[ee]}}delete r[Z.id]}function x(Z){for(const te in r){const V=r[te];for(const se in V){const ee=V[se];if(ee[Z.id]===void 0)continue;const de=ee[Z.id];for(const X in de)g(de[X].object),delete de[X];delete ee[Z.id]}}}function b(Z){for(const te in r){const V=r[te],se=Z.isInstancedMesh===!0?Z.id:0,ee=V[se];if(ee!==void 0){for(const de in ee){const X=ee[de];for(const $ in X)g(X[$].object),delete X[$];delete ee[de]}delete V[se],Object.keys(V).length===0&&delete r[te]}}}function K(){k(),u=!0,l!==o&&(l=o,p(l.object))}function k(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:f,reset:K,resetDefaultState:k,dispose:F,releaseStatesOfGeometry:L,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:T,enableAttribute:v,disableUnusedAttributes:P}}function Ky(s,e,t){let r;function o(h){r=h}function l(h,p){s.drawArrays(r,h,p),t.update(p,r,1)}function u(h,p,g){g!==0&&(s.drawArraysInstanced(r,h,p,g),t.update(p,r,g))}function f(h,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,h,0,p,0,g);let _=0;for(let M=0;M<g;M++)_+=p[M];t.update(_,r,1)}this.setMode=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=f}function Zy(s,e,t,r){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(x){return!(x!==Ui&&r.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(x){const b=x===ki&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==ri&&x!==vi&&!b&&r.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function h(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp";const g=h(p);g!==p&&(ht("WebGLRenderer:",p,"not supported, using",g,"instead."),p=g);const y=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),_=t.logarithmicDepthBuffer===!0&&y===!1;t.reversedDepthBuffer===!0&&y===!1&&ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&y===!0&&ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const M=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=s.getParameter(s.MAX_TEXTURE_SIZE),v=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),S=s.getParameter(s.MAX_VERTEX_ATTRIBS),P=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),B=s.getParameter(s.MAX_VARYING_VECTORS),D=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),F=s.getParameter(s.MAX_SAMPLES),L=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:h,textureFormatReadable:u,textureTypeReadable:f,precision:p,logarithmicDepthBuffer:_,reversedDepthBuffer:y,maxTextures:M,maxVertexTextures:E,maxTextureSize:T,maxCubemapSize:v,maxAttributes:S,maxVertexUniforms:P,maxVaryings:B,maxFragmentUniforms:D,maxSamples:F,samples:L}}function Jy(s){const e=this;let t=null,r=0,o=!1,l=!1;const u=new Pr,f=new gt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(y,_){const M=y.length!==0||_||r!==0||o;return o=_,r=y.length,M},this.beginShadows=function(){l=!0,g(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(y,_){t=g(y,_,0)},this.setState=function(y,_,M){const E=y.clippingPlanes,T=y.clipIntersection,v=y.clipShadows,S=s.get(y);if(!o||E===null||E.length===0||l&&!v)l?g(null):p();else{const P=l?0:r,B=P*4;let D=S.clippingState||null;h.value=D,D=g(E,_,B,M);for(let F=0;F!==B;++F)D[F]=t[F];S.clippingState=D,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=P}};function p(){h.value!==t&&(h.value=t,h.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function g(y,_,M,E){const T=y!==null?y.length:0;let v=null;if(T!==0){if(v=h.value,E!==!0||v===null){const S=M+T*4,P=_.matrixWorldInverse;f.getNormalMatrix(P),(v===null||v.length<S)&&(v=new Float32Array(S));for(let B=0,D=M;B!==T;++B,D+=4)u.copy(y[B]).applyMatrix4(P,f),u.normal.toArray(v,D),v[D+3]=u.constant}h.value=v,h.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,v}}const a0=256,Qy=3,eM=20,Sg=256,yg=16,tM=3,nM=new le,iM=new Ct;class gc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new vg(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,r=.1,o=100,l={}){const{size:u=256,position:f=nM}=l,h=this._renderer;this._setSize(u);const p=this._allocateTarget(),g=this._getSourceTarget(!0);t>0&&(g.texture.mipmapsAutoUpdate=!1);const y=h.autoClear,_=h.autoClearColor,M=h.autoClearDepth,E=h.autoClearStencil,T=e.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,T===null&&(e.background=h.getClearColor(iM));const v=new Gf(r,o,g);return v.position.copy(f),v.update(h,e),h.autoClear=y,h.autoClearColor=_,h.autoClearDepth=M,h.autoClearStencil=E,e.background=T,t>0&&(g.texture.mipmapsAutoUpdate=!0,this._blur(p,t)),this._applyPMREM(p),p}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(a0,wf(e))}_fromTexture(e,t){e.mapping===Dr||e.mapping===ts?this._setSize(e.image.length===0?a0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const r=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(r),r}_allocateTarget(){const e=this._cubeSize,t=mc(e,!1,!1),r=Math.log2(e)-Qy;for(let o=0;o<=r;o++)t.texture.mipmaps.push({width:e>>o,height:e>>o});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==t||e&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=mc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=rM(),this._integrationMaterial=sM());const t=this._cubeSize,r=e.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;const l=this._integrationMaterial.uniforms;l.envMap.value=this._sourceTarget.texture,l.sourceLod.value=Math.log2(t/yg);for(let u=0;u<=r;u++){const f=gc.lodToRoughness(u,r);if(u>r-tM)l.roughness.value=f,this._cubeMapGenerator.render(e,u,this._integrationMaterial);else{const h=f>0?Math.log2(t)+.5*Math.log2(6/(Sg*Math.pow(f,4)))+.5:0;o.roughness.value=f,o.lodBias.value=h,this._cubeMapGenerator.render(e,u,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=aM());const r=this._blurMaterial,o=r.uniforms,l=this._sourceTarget;o.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,o.envMap.value=l.texture,this._cubeMapGenerator.render(e,0,r),o.envMap.value=e.texture,this._cubeMapGenerator.render(l,0,r)}}function rM(){return aa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sg}u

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
	`)}function sM(){return aa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yg}},`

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
	`)}function aM(){return aa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${eM}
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
	`)}function oM(s){let e=new WeakMap,t=new WeakMap,r=null;function o(_,M=!1){return _==null?null:M?u(_):l(_)}function l(_){if(_&&_.isTexture){const M=_.mapping;if(M===Yl||M===Kl)if(e.has(_)){const E=e.get(_).texture;return f(E,_.mapping)}else{const E=_.image;if(E&&E.height>0){const T=new Vf(E.height);return T.fromEquirectangularTexture(s,_),e.set(_,T),_.addEventListener("dispose",p),f(T.texture,_.mapping)}else return null}}return _}function u(_){if(_&&_.isTexture&&_.isPMREMTexture!==!0){const M=_.mapping,E=M===Yl||M===Kl,T=M===Dr||M===ts;if(E||T){let v=t.get(_);const S=v!==void 0?v.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==S)return r===null&&(r=new gc(s)),v=E?r.fromEquirectangular(_,v):r.fromCubemap(_,v),v.texture.pmremVersion=_.pmremVersion,t.set(_,v),v.texture;if(v!==void 0)return v.texture;{const P=_.image;return E&&P&&P.height>0||T&&P&&h(P)?(r===null&&(r=new gc(s)),v=E?r.fromEquirectangular(_):r.fromCubemap(_),v.texture.pmremVersion=_.pmremVersion,t.set(_,v),_.addEventListener("dispose",g),v.texture):null}}}return _}function f(_,M){return M===Yl?_.mapping=Dr:M===Kl&&(_.mapping=ts),_}function h(_){let M=0;const E=6;for(let T=0;T<E;T++)_[T]!==void 0&&M++;return M===E}function p(_){const M=_.target;M.removeEventListener("dispose",p);const E=e.get(M);E!==void 0&&(e.delete(M),E.dispose())}function g(_){const M=_.target;M.removeEventListener("dispose",g);const E=t.get(M);E!==void 0&&(t.delete(M),E.dispose())}function y(){e=new WeakMap,t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:o,dispose:y}}function lM(s){const e={};function t(r){if(e[r]!==void 0)return e[r];const o=s.getExtension(r);return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&ir("WebGLRenderer: "+r+" extension not supported."),o}}}function cM(s,e,t,r){const o={},l=new WeakMap,u=new FinalizationRegistry(E=>delete o[E]);function f(E){h(E.target)}function h(E){E.index!==null&&e.remove(E.index);for(const v in E.attributes)e.remove(E.attributes[v]);E.removeEventListener("dispose",f),delete o[E.id],u.unregister(E);const T=l.get(E);T&&(e.remove(T),l.delete(E)),r.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0&&delete E._maxInstanceCount,t.memory.geometries--}function p(E,T){return o[T.id]!==void 0||(T.addEventListener("dispose",f),o[T.id]=new WeakRef(T),u.register(T,T.id,T),t.memory.geometries++),T}function g(E){const T=E.attributes;for(const v in T)e.update(T[v],s.ARRAY_BUFFER)}function y(E){const T=E.index,v=E.attributes.position;let S=0;if(v===void 0)return;const P=T!==null?T.count:v.count-1,B=v.count>=65535?ug:cg,D=new B(Math.ceil(P/3)*6,1),F=D.array;if(T!==null){const x=T.array;S=T.version;for(let b=0,K=0;b<P;b+=3){const k=x[b+0],Z=x[b+1],te=x[b+2];F[K++]=k,F[K++]=Z,F[K++]=Z,F[K++]=te,F[K++]=te,F[K++]=k}}else{S=v.version;for(let x=0,b=0;x<P;x+=3){const K=x+0,k=x+1,Z=x+2;F[b++]=K,F[b++]=k,F[b++]=k,F[b++]=Z,F[b++]=Z,F[b++]=K}}D.version=S;const L=l.get(E);L&&e.remove(L),l.set(E,D)}function _(E){const T=l.get(E);if(T){const v=E.index;v!==null&&T.version<v.version&&y(E)}else y(E);return l.get(E)}function M(){for(const E in o){const T=o[E].deref();T!==void 0&&h(T)}}return{get:p,update:g,getWireframeAttribute:_,dispose:M}}function uM(s,e,t){let r;function o(y){r=y}let l,u;function f(y){l=y.type,u=y.bytesPerElement}function h(y,_){s.drawElements(r,_,l,y*u),t.update(_,r,1)}function p(y,_,M){M!==0&&(s.drawElementsInstanced(r,_,l,y*u,M),t.update(_,r,M))}function g(y,_,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,_,0,l,y,0,M);let T=0;for(let v=0;v<M;v++)T+=_[v];t.update(T,r,1)}this.setMode=o,this.setIndex=f,this.render=h,this.renderInstances=p,this.renderMultiDraw=g}function dM(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,u,f){switch(t.calls++,u){case s.TRIANGLES:t.triangles+=f*(l/3);break;case s.LINES:t.lines+=f*(l/2);break;case s.LINE_STRIP:t.lines+=f*(l-1);break;case s.LINE_LOOP:t.lines+=f*l;break;case s.POINTS:t.points+=f*l;break;default:Lt("WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function fM(s,e,t){const r=new WeakMap,o=new rn;function l(u,f,h){const p=u.morphTargetInfluences,g=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,y=g!==void 0?g.length:0;let _=r.get(f);if(_===void 0||_.count!==y){let k=function(){b.dispose(),r.delete(f),f.removeEventListener("dispose",k)};var M=k;_!==void 0&&_.texture.dispose();const E=f.morphAttributes.position!==void 0,T=f.morphAttributes.normal!==void 0,v=f.morphAttributes.color!==void 0,S=f.morphAttributes.position||[],P=f.morphAttributes.normal||[],B=f.morphAttributes.color||[];let D=0;E===!0&&(D=1),T===!0&&(D=2),v===!0&&(D=3);let F=f.attributes.position.count*D,L=1;F>e.maxTextureSize&&(L=Math.ceil(F/e.maxTextureSize),F=e.maxTextureSize);const x=new Float32Array(F*L*4*y),b=new ag(x,F,L,y);b.type=vi,b.needsUpdate=!0;const K=D*4;for(let Z=0;Z<y;Z++){const te=S[Z],V=P[Z],se=B[Z],ee=F*L*4*Z;for(let de=0;de<te.count;de++){const X=de*K;E===!0&&(o.fromBufferAttribute(te,de),x[ee+X+0]=o.x,x[ee+X+1]=o.y,x[ee+X+2]=o.z,x[ee+X+3]=0),T===!0&&(o.fromBufferAttribute(V,de),x[ee+X+4]=o.x,x[ee+X+5]=o.y,x[ee+X+6]=o.z,x[ee+X+7]=0),v===!0&&(o.fromBufferAttribute(se,de),x[ee+X+8]=o.x,x[ee+X+9]=o.y,x[ee+X+10]=o.z,x[ee+X+11]=se.itemSize===4?o.w:1)}}_={count:y,texture:b,size:new bt(F,L)},r.set(f,_),f.addEventListener("dispose",k)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)h.getUniforms().setValue(s,"morphTexture",u.morphTexture,t);else{let E=0;for(let v=0;v<p.length;v++)E+=p[v];const T=f.morphTargetsRelative?1:1-E;h.getUniforms().setValue(s,"morphTargetBaseInfluence",T),h.getUniforms().setValue(s,"morphTargetInfluences",p)}h.getUniforms().setValue(s,"morphTargetsTexture",_.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",_.size)}return{update:l}}function hM(s,e,t,r,o){let l=new WeakMap;function u(p){const g=o.render.frame,y=p.geometry,_=e.get(p,y);if(l.get(_)!==g&&(e.update(_),l.set(_,g)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),l.get(p)!==g&&(t.update(p.instanceMatrix,s.ARRAY_BUFFER),p.instanceColor!==null&&t.update(p.instanceColor,s.ARRAY_BUFFER),l.set(p,g))),p.isSkinnedMesh){const M=p.skeleton;l.get(M)!==g&&(M.update(),l.set(M,g))}return _}function f(){l=new WeakMap}function h(p){const g=p.target;g.removeEventListener("dispose",h),r.releaseStatesOfObject(g),t.remove(g.instanceMatrix),g.instanceColor!==null&&t.remove(g.instanceColor)}return{update:u,dispose:f}}const pM={[H0]:"LINEAR_TONE_MAPPING",[G0]:"REINHARD_TONE_MAPPING",[V0]:"CINEON_TONE_MAPPING",[W0]:"ACES_FILMIC_TONE_MAPPING",[q0]:"AGX_TONE_MAPPING",[j0]:"NEUTRAL_TONE_MAPPING",[X0]:"CUSTOM_TONE_MAPPING"};function mM(s,e,t,r,o,l){const u=new Fi(e,t,{type:s,depthBuffer:o,stencilBuffer:l,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let f=null,h=null,p=null;const g=new si;g.setAttribute("position",new yi([-1,3,0,-1,-1,0,3,-1,0],3)),g.setAttribute("uv",new yi([0,2,0,0,2,0],2));const y=new i1({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),_=new rs(g,y),M=new a1(-1,1,1,-1,0,1);let E=null,T=null,v=!1,S,P=null,B=[],D=!1,F=performance.now();this.setSize=function(L,x){u.setSize(L,x),f!==null&&f.setSize(L,x),h!==null&&h.setSize(L,x);for(let b=0;b<B.length;b++){const K=B[b];K.setSize&&K.setSize(L,x)}},this.setEffects=function(L){B=L,D=B.length>0&&B[0].isRenderPass===!0;const x=u.width,b=u.height;B.length>0&&f===null&&(f=new Fi(x,b,{type:ki,depthBuffer:!1,stencilBuffer:!1}),h=new Fi(x,b,{type:ki,depthBuffer:!1,stencilBuffer:!1}));const K=o===!0&&B.some(k=>k.needsDepthTexture===!0);K!==(u.depthTexture!==null)&&(K===!0&&p===null&&(p=new na(x,b),l===!0&&(p.format=tr,p.type=ta)),u.dispose(),u.depthTexture=K?p:null,u.resolveDepthBuffer=K,u.storeMultisampledDepthBuffer=K);for(let k=0;k<B.length;k++){const Z=B[k];Z.setSize&&Z.setSize(x,b),K&&Z.needsDepthTexture===!0&&Z.setDepthTexture&&Z.setDepthTexture(p)}},this.begin=function(L,x){if(v||L.toneMapping===rr&&B.length===0)return!1;if(P=x,x!==null){const b=x.width,K=x.height;(u.width!==b||u.height!==K)&&this.setSize(b,K)}return D===!1&&L.setRenderTarget(u),S=L.toneMapping,L.toneMapping=rr,!0},this.hasRenderPass=function(){return D},this.end=function(L){L.toneMapping=S,v=!0;const x=performance.now(),b=(x-F)/1e3;F=x;let K=u,k=f;for(let Z=0;Z<B.length;Z++){const te=B[Z];te.enabled!==!1&&(te.render(L,k,K,b),te.needsSwap!==!1&&(K=k,k=k===f?h:f))}if(E!==L.outputColorSpace||T!==L.toneMapping){E=L.outputColorSpace,T=L.toneMapping,y.defines={},Tt.getTransfer(E)===Ut&&(y.defines.SRGB_TRANSFER="");const Z=pM[T];Z&&(y.defines[Z]=""),y.needsUpdate=!0}y.uniforms.tDiffuse.value=K.texture,L.setRenderTarget(P),L.render(_,M),P=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){u.dispose(),f!==null&&f.dispose(),h!==null&&h.dispose(),p!==null&&p.dispose(),g.dispose(),y.dispose()}}const Mg=new Nn,Eg=new na(1,1),Tg=new hg(1),wg=new ag,Ag=new Px,Rg=new fg,o0=[],l0=[],c0=new Float32Array(16),u0=new Float32Array(9),d0=new Float32Array(4);function oa(s,e,t){const r=s[0];if(r<=0||r>0)return s;const o=e*t;let l=o0[o];if(l===void 0&&(l=new Float32Array(o),o0[o]=l),e!==0){r.toArray(l,0);for(let u=1,f=0;u!==e;++u)f+=t,s[u].toArray(l,f)}return l}function pn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function mn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function Sc(s,e){let t=l0[e];t===void 0&&(t=new Int32Array(e),l0[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function gM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function _M(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;s.uniform2fv(this.addr,e),mn(t,e)}}function vM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;s.uniform3fv(this.addr,e),mn(t,e)}}function xM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;s.uniform4fv(this.addr,e),mn(t,e)}}function SM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(pn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,r))return;d0.set(r),s.uniformMatrix2fv(this.addr,!1,d0),mn(t,r)}}function yM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(pn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,r))return;u0.set(r),s.uniformMatrix3fv(this.addr,!1,u0),mn(t,r)}}function MM(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(pn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,r))return;c0.set(r),s.uniformMatrix4fv(this.addr,!1,c0),mn(t,r)}}function EM(s,e){const t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function TM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;s.uniform2iv(this.addr,e),mn(t,e)}}function wM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;s.uniform3iv(this.addr,e),mn(t,e)}}function AM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;s.uniform4iv(this.addr,e),mn(t,e)}}function RM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function CM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;s.uniform2uiv(this.addr,e),mn(t,e)}}function bM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;s.uniform3uiv(this.addr,e),mn(t,e)}}function PM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;s.uniform4uiv(this.addr,e),mn(t,e)}}function yc(s){return s.version===0&&(s.compareFunction=rg,s.needsUpdate=!0),s}function NM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_2D_SHADOW?l=yc(Eg):l=Mg,t.setTexture2D(e||l,o)}function LM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||Ag,o)}function DM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_CUBE_SHADOW?l=yc(Tg):l=Rg,t.setTextureCube(e||l,o)}function IM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||wg,o)}function UM(s){switch(s){case 5126:return gM;case 35664:return _M;case 35665:return vM;case 35666:return xM;case 35674:return SM;case 35675:return yM;case 35676:return MM;case 5124:case 35670:return EM;case 35667:case 35671:return TM;case 35668:case 35672:return wM;case 35669:case 35673:return AM;case 5125:return RM;case 36294:return CM;case 36295:return bM;case 36296:return PM;case 35678:case 36198:case 36298:case 36306:case 35682:return NM;case 35679:case 36299:case 36307:return LM;case 35680:case 36300:case 36308:case 36293:return DM;case 36289:case 36303:case 36311:case 36292:return IM}}function FM(s,e){s.uniform1fv(this.addr,e)}function OM(s,e){const t=oa(e,this.size,2);s.uniform2fv(this.addr,t)}function kM(s,e){const t=oa(e,this.size,3);s.uniform3fv(this.addr,t)}function BM(s,e){const t=oa(e,this.size,4);s.uniform4fv(this.addr,t)}function zM(s,e){const t=oa(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function HM(s,e){const t=oa(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function GM(s,e){const t=oa(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function VM(s,e){s.uniform1iv(this.addr,e)}function WM(s,e){s.uniform2iv(this.addr,e)}function XM(s,e){s.uniform3iv(this.addr,e)}function qM(s,e){s.uniform4iv(this.addr,e)}function jM(s,e){s.uniform1uiv(this.addr,e)}function $M(s,e){s.uniform2uiv(this.addr,e)}function YM(s,e){s.uniform3uiv(this.addr,e)}function KM(s,e){s.uniform4uiv(this.addr,e)}function ZM(s,e,t){const r=this.cache,o=e.length,l=Sc(t,o);pn(r,l)||(s.uniform1iv(this.addr,l),mn(r,l));let u;this.type===s.SAMPLER_2D_SHADOW?u=yc(Eg):u=Mg;for(let f=0;f!==o;++f)t.setTexture2D(e[f]||u,l[f])}function JM(s,e,t){const r=this.cache,o=e.length,l=Sc(t,o);pn(r,l)||(s.uniform1iv(this.addr,l),mn(r,l));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||Ag,l[u])}function QM(s,e,t){const r=this.cache,o=e.length,l=Sc(t,o);pn(r,l)||(s.uniform1iv(this.addr,l),mn(r,l));let u;this.type===s.SAMPLER_CUBE_SHADOW?u=yc(Tg):u=Rg;for(let f=0;f!==o;++f)t.setTextureCube(e[f]||u,l[f])}function e2(s,e,t){const r=this.cache,o=e.length,l=Sc(t,o);pn(r,l)||(s.uniform1iv(this.addr,l),mn(r,l));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||wg,l[u])}function t2(s){switch(s){case 5126:return FM;case 35664:return OM;case 35665:return kM;case 35666:return BM;case 35674:return zM;case 35675:return HM;case 35676:return GM;case 5124:case 35670:return VM;case 35667:case 35671:return WM;case 35668:case 35672:return XM;case 35669:case 35673:return qM;case 5125:return jM;case 36294:return $M;case 36295:return YM;case 36296:return KM;case 35678:case 36198:case 36298:case 36306:case 35682:return ZM;case 35679:case 36299:case 36307:return JM;case 35680:case 36300:case 36308:case 36293:return QM;case 36289:case 36303:case 36311:case 36292:return e2}}class n2{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=UM(t.type)}}class i2{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=t2(t.type)}}class r2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let l=0,u=o.length;l!==u;++l){const f=o[l];f.setValue(e,t[f.id],r)}}}const Ld=/(\w+)(\])?(\[|\.)?/g;function f0(s,e){s.seq.push(e),s.map[e.id]=e}function s2(s,e,t){const r=s.name,o=r.length;for(Ld.lastIndex=0;;){const l=Ld.exec(r),u=Ld.lastIndex;let f=l[1];const h=l[2]==="]",p=l[3];if(h&&(f=f|0),p===void 0||p==="["&&u+2===o){f0(t,p===void 0?new n2(f,s,e):new i2(f,s,e));break}else{let y=t.map[f];y===void 0&&(y=new r2(f),f0(t,y)),t=y}}}class tc{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let u=0;u<r;++u){const f=e.getActiveUniform(t,u),h=e.getUniformLocation(t,f.name);s2(f,h,this)}const o=[],l=[];for(const u of this.seq)u.type===e.SAMPLER_2D_SHADOW||u.type===e.SAMPLER_CUBE_SHADOW||u.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(u):l.push(u);o.length>0&&(this.seq=o.concat(l))}setValue(e,t,r,o){const l=this.map[t];l!==void 0&&l.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let l=0,u=t.length;l!==u;++l){const f=t[l],h=r[f.id];h.needsUpdate!==!1&&f.setValue(e,h.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,l=e.length;o!==l;++o){const u=e[o];u.id in t&&r.push(u)}return r}}function h0(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const a2=37297;let o2=0;function l2(s,e){const t=s.split(`
`),r=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=o;u<l;u++){const f=u+1;r.push(`${f===e?">":" "} ${f}: ${t[u]}`)}return r.join(`
`)}const p0=new gt;function c2(s){Tt._getMatrix(p0,Tt.workingColorSpace,s);const e=`mat3( ${p0.elements.map(t=>t.toFixed(4))} )`;switch(Tt.getTransfer(s)){case cc:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return ht("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function m0(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),l=(s.getShaderInfoLog(e)||"").trim();if(r&&l==="")return"";const u=/ERROR: 0:(\d+)/.exec(l);if(u){const f=parseInt(u[1]);return t.toUpperCase()+`

`+l+`

`+l2(s.getShaderSource(e),f)}else return l}function u2(s,e){const t=c2(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const d2={[H0]:"Linear",[G0]:"Reinhard",[V0]:"Cineon",[W0]:"ACESFilmic",[q0]:"AgX",[j0]:"Neutral",[X0]:"Custom"};function f2(s,e){const t=d2[e];return t===void 0?(ht("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Wl=new le;function h2(){Tt.getLuminanceCoefficients(Wl);const s=Wl.x.toFixed(4),e=Wl.y.toFixed(4),t=Wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(eo).join(`
`)}function m2(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function g2(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const l=s.getActiveAttrib(e,o),u=l.name;let f=1;l.type===s.FLOAT_MAT2&&(f=2),l.type===s.FLOAT_MAT3&&(f=3),l.type===s.FLOAT_MAT4&&(f=4),t[u]={type:l.type,location:s.getAttribLocation(e,u),locationSize:f}}return t}function eo(s){return s!==""}function g0(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function _0(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const _2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cf(s){return s.replace(_2,v2)}function v2(s,e){const t=xt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Cf(t)}const x2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function v0(s){return s.replace(x2,S2)}function S2(s,e,t,r){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function x0(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const y2={[$l]:"SHADOWMAP_TYPE_PCF",[Ja]:"SHADOWMAP_TYPE_VSM"};function M2(s){return y2[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const E2={[ts]:"ENVMAP_MODE_REFRACTION"};function T2(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":E2[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const w2={[z0]:"ENVMAP_BLENDING_MULTIPLY",[ax]:"ENVMAP_BLENDING_MIX",[ox]:"ENVMAP_BLENDING_ADD"};function A2(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":w2[s.combine]||"ENVMAP_BLENDING_NONE"}function R2(s,e,t,r){const o=s.getContext(),l=t.defines;let u=t.vertexShader,f=t.fragmentShader;const h=M2(t),p=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",g=T2(t),y=A2(t),_=p2(t),M=m2(l),E=o.createProgram();let T,v,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(T=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(eo).join(`
`),T.length>0&&(T+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(eo).join(`
`),v.length>0&&(v+=`
`)):(T=[x0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(eo).join(`
`),v=[x0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+g:"",t.envMap?"#define "+y:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==rr?"#define TONE_MAPPING":"",t.toneMapping!==rr?xt.tonemapping_pars_fragment:"",t.toneMapping!==rr?f2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,u2("linearToOutputTexel",t.outputColorSpace),h2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(eo).join(`
`)),u=Cf(u),u=g0(u,t),u=_0(u,t),f=Cf(f),f=g0(f,t),f=_0(f,t),u=v0(u),f=v0(f),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,T=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,v=["#define varying in",t.glslVersion===wm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const P=S+T+u,B=S+v+f,D=h0(o,o.VERTEX_SHADER,P),F=h0(o,o.FRAGMENT_SHADER,B);o.attachShader(E,D),o.attachShader(E,F),t.index0AttributeName!==void 0?o.bindAttribLocation(E,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(E,0,"position"),o.linkProgram(E);function L(k){if(s.debug.checkShaderErrors){const Z=o.getProgramInfoLog(E)||"",te=o.getShaderInfoLog(D)||"",V=o.getShaderInfoLog(F)||"",se=Z.trim(),ee=te.trim(),de=V.trim();let X=!0,$=!0;if(o.getProgramParameter(E,o.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,E,D,F);else{const Y=m0(o,D,"vertex"),z=m0(o,F,"fragment");Lt("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(E,o.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+se+`
`+Y+`
`+z)}else se!==""?ht("WebGLProgram: Program Info Log:",se):(ee===""||de==="")&&($=!1);$&&(k.diagnostics={runnable:X,programLog:se,vertexShader:{log:ee,prefix:T},fragmentShader:{log:de,prefix:v}})}o.deleteShader(D),o.deleteShader(F),x=new tc(o,E),b=g2(o,E)}let x;this.getUniforms=function(){return x===void 0&&L(this),x};let b;this.getAttributes=function(){return b===void 0&&L(this),b};let K=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return K===!1&&(K=o.getProgramParameter(E,a2)),K},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=o2++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=D,this.fragmentShader=F,this}let C2=0;class b2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,r){const o=this._getShaderCacheForMaterial(e);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new P2(e),t.set(e,r)),r}}class P2{constructor(e){this.id=C2++,this.code=e,this.usedTimes=0}}function N2(s){return s===ns||s===ac||s===oc}function L2(s,e,t,r,o,l){const u=new og,f=new b2,h=new Set,p=[],g=new Map,y=r.logarithmicDepthBuffer,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(x){return h.add(x),x===0?"uv":`uv${x}`}function E(x,b,K,k,Z,te){const V=k.fog,se=Z.geometry,ee=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?k.environment:null,de=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,X=e.get(x.envMap||ee,de),$=_[x.type];let Y=r.precision;x.precision!==null&&(Y=r.getMaxPrecision(x.precision),Y!==x.precision&&ht("WebGLProgram.getParameters:",x.precision,"not supported, using",Y,"instead."));const z=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,I=z!==void 0?z.length:0;let J=0;se.morphAttributes.position!==void 0&&(J=1),se.morphAttributes.normal!==void 0&&(J=2),se.morphAttributes.color!==void 0&&(J=3);let De,W,ue,he;if($){const Oe=Ii[$];De=Oe.vertexShader,W=Oe.fragmentShader}else{De=x.vertexShader,W=x.fragmentShader;const Oe=f.getVertexShaderStage(x),pt=f.getFragmentShaderStage(x);f.update(x,Oe,pt),ue=Oe.id,he=pt.id}const Ee=s.getRenderTarget(),_e=s.state.buffers.depth.getReversed(),He=Z.isInstancedMesh===!0,ut=Z.isBatchedMesh===!0,Xe=!!x.map,Ie=!!x.matcap,Ge=!!X,Ze=Ge&&X.isPMREMTexture===!0,ct=!!x.aoMap,dt=!!x.lightMap,Bt=!!x.bumpMap&&x.wireframe===!1,yt=!!x.normalMap,Dt=!!x.displacementMap,Pt=!!x.emissiveMap,zt=!!x.metalnessMap,an=!!x.roughnessMap,xn=x.anisotropy>0,q=x.clearcoat>0,Sn=x.diffuseRoughness>0,kt=x.dispersion>0,Ft=x.retroreflectivity>0,be=x.iridescence>0,Jt=x.sheen>0,it=x.transmission>0,lt=xn&&!!x.anisotropyMap,N=q&&!!x.clearcoatMap,A=q&&!!x.clearcoatNormalMap,ne=q&&!!x.clearcoatRoughnessMap,Se=Sn&&!!x.diffuseRoughnessMap,ge=be&&!!x.iridescenceMap,Ce=be&&!!x.iridescenceThicknessMap,Pe=Jt&&!!x.sheenColorMap,pe=Jt&&!!x.sheenRoughnessMap,me=!!x.specularMap,Ae=!!x.specularColorMap,Ve=!!x.specularIntensityMap,O=it&&!!x.transmissionMap,fe=it&&!!x.thicknessMap,xe=!!x.gradientMap,we=!!x.alphaMap,Ue=x.alphaTest>0,Fe=!!x.alphaHash,st=!!x.extensions;let ve=rr;x.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(ve=s.toneMapping);const mt=Ze?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,je={shaderID:$,shaderType:x.type,shaderName:x.name,vertexShader:De,fragmentShader:W,defines:x.defines,customVertexShaderID:ue,customFragmentShaderID:he,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Y,batching:ut,batchingColor:ut&&Z._colorsTexture!==null,instancing:He,instancingColor:He&&Z.instanceColor!==null,instancingMorph:He&&Z.morphTexture!==null,outputColorSpace:Ee===null?s.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:Tt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Xe,matcap:Ie,envMap:Ge,envMapMode:Ge&&X.mapping,envMapPMREM:Ze,envMapMaxLod:Ze?mt.length-1:null,envMapSize:Ze?mt[0].width:null,aoMap:ct,lightMap:dt,bumpMap:Bt,normalMap:yt,displacementMap:Dt,emissiveMap:Pt,normalMapObjectSpace:yt&&x.normalMapType===ux,normalMapTangentSpace:yt&&x.normalMapType===Em,packedNormalMap:yt&&x.normalMapType===Em&&N2(x.normalMap.format),metalnessMap:zt,roughnessMap:an,anisotropy:xn,anisotropyMap:lt,clearcoat:q,clearcoatMap:N,clearcoatNormalMap:A,clearcoatRoughnessMap:ne,diffuseRoughness:Sn,diffuseRoughnessMap:Se,dispersion:kt,retroreflection:Ft,iridescence:be,iridescenceMap:ge,iridescenceThicknessMap:Ce,sheen:Jt,sheenColorMap:Pe,sheenRoughnessMap:pe,specularMap:me,specularColorMap:Ae,specularIntensityMap:Ve,transmission:it,transmissionMap:O,thicknessMap:fe,gradientMap:xe,opaque:x.transparent===!1&&x.blending===no&&x.alphaToCoverage===!1,alphaMap:we,alphaTest:Ue,alphaHash:Fe,combine:x.combine,mapUv:Xe&&M(x.map.channel),aoMapUv:ct&&M(x.aoMap.channel),lightMapUv:dt&&M(x.lightMap.channel),bumpMapUv:Bt&&M(x.bumpMap.channel),normalMapUv:yt&&M(x.normalMap.channel),displacementMapUv:Dt&&M(x.displacementMap.channel),emissiveMapUv:Pt&&M(x.emissiveMap.channel),metalnessMapUv:zt&&M(x.metalnessMap.channel),roughnessMapUv:an&&M(x.roughnessMap.channel),anisotropyMapUv:lt&&M(x.anisotropyMap.channel),clearcoatMapUv:N&&M(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&M(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&M(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&M(x.diffuseRoughnessMap.channel),iridescenceMapUv:ge&&M(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&M(x.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&M(x.sheenColorMap.channel),sheenRoughnessMapUv:pe&&M(x.sheenRoughnessMap.channel),specularMapUv:me&&M(x.specularMap.channel),specularColorMapUv:Ae&&M(x.specularColorMap.channel),specularIntensityMapUv:Ve&&M(x.specularIntensityMap.channel),transmissionMapUv:O&&M(x.transmissionMap.channel),thicknessMapUv:fe&&M(x.thicknessMap.channel),alphaMapUv:we&&M(x.alphaMap.channel),vertexTangents:!!se.attributes.tangent&&(yt||xn),vertexNormals:!!se.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!se.attributes.uv&&(Xe||we),fog:!!V,useFog:x.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||se.attributes.normal===void 0&&yt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:y,reversedDepthBuffer:_e,skinning:Z.isSkinnedMesh===!0,hasPositionAttribute:se.attributes.position!==void 0,morphTargets:se.morphAttributes.position!==void 0,morphNormals:se.morphAttributes.normal!==void 0,morphColors:se.morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:J,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:te.filter(Oe=>Oe.texture!==null).length,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&K.length>0,shadowMapType:s.shadowMap.type,toneMapping:ve,decodeVideoTexture:Xe&&x.map.isVideoTexture===!0&&Tt.getTransfer(x.map.colorSpace)===Ut,decodeVideoTextureEmissive:Pt&&x.emissiveMap.isVideoTexture===!0&&Tt.getTransfer(x.emissiveMap.colorSpace)===Ut,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===er,flipSided:x.side===Vn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:st&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&x.extensions.multiDraw===!0||ut)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return je.vertexUv1s=h.has(1),je.vertexUv2s=h.has(2),je.vertexUv3s=h.has(3),h.clear(),je}function T(x){const b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(const K in x.defines)b.push(K),b.push(x.defines[K]);return x.isRawShaderMaterial===!1&&(v(b,x),S(b,x)),b.push(x.customProgramCacheKey),b.join()}function v(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function S(x,b){u.disableAll(),b.instancing&&u.enable(0),b.instancingColor&&u.enable(1),b.instancingMorph&&u.enable(2),b.matcap&&u.enable(3),b.envMap&&u.enable(4),b.normalMapObjectSpace&&u.enable(5),b.normalMapTangentSpace&&u.enable(6),b.clearcoat&&u.enable(7),b.iridescence&&u.enable(8),b.alphaTest&&u.enable(9),b.vertexColors&&u.enable(10),b.vertexAlphas&&u.enable(11),b.vertexUv1s&&u.enable(12),b.vertexUv2s&&u.enable(13),b.vertexUv3s&&u.enable(14),b.vertexTangents&&u.enable(15),b.anisotropy&&u.enable(16),b.alphaHash&&u.enable(17),b.batching&&u.enable(18),b.dispersion&&u.enable(19),b.retroreflection&&u.enable(24),b.diffuseRoughness&&u.enable(25),b.batchingColor&&u.enable(20),b.gradientMap&&u.enable(21),b.packedNormalMap&&u.enable(22),b.vertexNormals&&u.enable(23),x.push(u.mask),u.disableAll(),b.fog&&u.enable(0),b.useFog&&u.enable(1),b.flatShading&&u.enable(2),b.logarithmicDepthBuffer&&u.enable(3),b.reversedDepthBuffer&&u.enable(4),b.skinning&&u.enable(5),b.morphTargets&&u.enable(6),b.morphNormals&&u.enable(7),b.morphColors&&u.enable(8),b.premultipliedAlpha&&u.enable(9),b.shadowMapEnabled&&u.enable(10),b.doubleSided&&u.enable(11),b.flipSided&&u.enable(12),b.useDepthPacking&&u.enable(13),b.dithering&&u.enable(14),b.transmission&&u.enable(15),b.sheen&&u.enable(16),b.opaque&&u.enable(17),b.pointsUvs&&u.enable(18),b.decodeVideoTexture&&u.enable(19),b.decodeVideoTextureEmissive&&u.enable(20),b.alphaToCoverage&&u.enable(21),b.numLightProbeGrids>0&&u.enable(22),b.hasPositionAttribute&&u.enable(23),x.push(u.mask)}function P(x){const b=_[x.type];let K;if(b){const k=Ii[b];K=e1.clone(k.uniforms)}else K=x.uniforms;return K}function B(x,b){let K=g.get(b);return K!==void 0?++K.usedTimes:(K=new R2(s,b,x,o),p.push(K),g.set(b,K)),K}function D(x){if(--x.usedTimes===0){const b=p.indexOf(x);p[b]=p[p.length-1],p.pop(),g.delete(x.cacheKey),x.destroy()}}function F(x){f.remove(x)}function L(){f.dispose()}return{getParameters:E,getProgramCacheKey:T,getUniforms:P,acquireProgram:B,releaseProgram:D,releaseShaderCache:F,programs:p,dispose:L}}function D2(){let s=new WeakMap;function e(u){return s.has(u)}function t(u){let f=s.get(u);return f===void 0&&(f={},s.set(u,f)),f}function r(u){s.delete(u)}function o(u,f,h){s.get(u)[f]=h}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:l}}function I2(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function S0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function y0(){const s=[];let e=0;const t=[],r=[],o=[];function l(){e=0,t.length=0,r.length=0,o.length=0}function u(_){let M=0;return _.isInstancedMesh&&(M+=2),_.isSkinnedMesh&&(M+=1),M}function f(_,M,E,T,v,S){let P=s[e];return P===void 0?(P={id:_.id,object:_,geometry:M,material:E,materialVariant:u(_),groupOrder:T,renderOrder:_.renderOrder,z:v,group:S},s[e]=P):(P.id=_.id,P.object=_,P.geometry=M,P.material=E,P.materialVariant=u(_),P.groupOrder=T,P.renderOrder=_.renderOrder,P.z=v,P.group=S),e++,P}function h(_,M,E,T,v,S,P){P.reversedDepth===!0&&(v=-v);const B=f(_,M,E,T,v,S);E.transmission>0?r.push(B):E.transparent===!0?o.push(B):t.push(B)}function p(_,M,E,T,v,S){const P=f(_,M,E,T,v,S);E.transmission>0?r.unshift(P):E.transparent===!0?o.unshift(P):t.unshift(P)}function g(_,M){t.length>1&&t.sort(_||I2),r.length>1&&r.sort(M||S0),o.length>1&&o.sort(M||S0)}function y(){for(let _=e,M=s.length;_<M;_++){const E=s[_];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:t,transmissive:r,transparent:o,init:l,push:h,unshift:p,finish:y,sort:g}}function U2(){let s=new WeakMap;function e(r,o){const l=s.get(r);let u;return l===void 0?(u=new y0,s.set(r,[u])):o>=l.length?(u=new y0,l.push(u)):u=l[o],u}function t(){s=new WeakMap}return{get:e,dispose:t}}function F2(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new le,color:new Ct};break;case"SpotLight":t={position:new le,direction:new le,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new le,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new le,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":t={color:new Ct,position:new le,halfWidth:new le,halfHeight:new le};break}return s[e.id]=t,t}}}function O2(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let k2=0;function B2(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function z2(s){const e=new F2,t=O2(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},o=new le,l=new Zt,u=new Zt;function f(p){let g=0,y=0,_=0,M=0,E=0,T=0,v=0,S=0,P=0,B=0,D=0,F=0,L=0,x=0,b=0,K=0;p.sort(B2);for(let Z=0,te=p.length;Z<te;Z++){const V=p[Z],se=V.color,ee=V.intensity,de=V.distance;let X=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===ns?X=V.shadow.map.texture:X=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)g+=se.r*ee,y+=se.g*ee,_+=se.b*ee;else if(V.isSunLight){const $=e.get(V);if($.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const Y=V.shadow,z=t.get(V);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),r.sunShadow[E]=z,r.sunShadowMap[E]=X;const I=Y.getViewportCount();for(let J=0;J<I;J++)r.sunShadowMatrix[T+J]=Y.getMatrix(J),r.sunShadowCascade[T+J]=Y._cascadeData[J];T+=I,E++}r.sun[M]=$,M++}else if(V.isDirectionalLight){const $=e.get(V);if($.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const Y=V.shadow,z=t.get(V);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,r.directionalShadow[v]=z,r.directionalShadowMap[v]=X,r.directionalShadowMatrix[v]=V.shadow.matrix,F++}r.directional[v]=$,v++}else if(V.isSpotLight){const $=e.get(V);$.position.setFromMatrixPosition(V.matrixWorld),$.color.copy(se).multiplyScalar(ee),$.distance=de,$.coneCos=Math.cos(V.angle),$.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),$.decay=V.decay,r.spot[P]=$;const Y=V.shadow;if(V.map&&(r.spotLightMap[b]=V.map,b++,Y.updateMatrices(V),V.castShadow&&K++),r.spotLightMatrix[P]=Y.matrix,V.castShadow){const z=t.get(V);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,r.spotShadow[P]=z,r.spotShadowMap[P]=X,x++}P++}else if(V.isRectAreaLight){const $=e.get(V);$.color.copy(se).multiplyScalar(ee),$.halfWidth.set(V.width*.5,0,0),$.halfHeight.set(0,V.height*.5,0),r.rectArea[B]=$,B++}else if(V.isPointLight){const $=e.get(V);if($.color.copy(V.color).multiplyScalar(V.intensity),$.distance=V.distance,$.decay=V.decay,V.castShadow){const Y=V.shadow,z=t.get(V);z.shadowIntensity=Y.intensity,z.shadowBias=Y.bias,z.shadowNormalBias=Y.normalBias,z.shadowRadius=Y.radius,z.shadowMapSize=Y.mapSize,z.shadowCameraNear=Y.camera.near,z.shadowCameraFar=Y.camera.far,r.pointShadow[S]=z,r.pointShadowMap[S]=X,r.pointShadowMatrix[S]=V.shadow.matrix,L++}r.point[S]=$,S++}else if(V.isHemisphereLight){const $=e.get(V);$.skyColor.copy(V.color).multiplyScalar(ee),$.groundColor.copy(V.groundColor).multiplyScalar(ee),r.hemi[D]=$,D++}}B>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ze.LTC_FLOAT_1,r.rectAreaLTC2=ze.LTC_FLOAT_2):(r.rectAreaLTC1=ze.LTC_HALF_1,r.rectAreaLTC2=ze.LTC_HALF_2)),r.ambient[0]=g,r.ambient[1]=y,r.ambient[2]=_;const k=r.hash;(k.sunLength!==M||k.directionalLength!==v||k.pointLength!==S||k.spotLength!==P||k.rectAreaLength!==B||k.hemiLength!==D||k.numSunShadows!==E||k.numDirectionalShadows!==F||k.numPointShadows!==L||k.numSpotShadows!==x||k.numSpotMaps!==b)&&(r.sun.length=M,r.directional.length=v,r.spot.length=P,r.rectArea.length=B,r.point.length=S,r.hemi.length=D,r.sunShadow.length=E,r.sunShadowMap.length=E,r.sunShadowMatrix.length=T,r.sunShadowCascade.length=T,r.directionalShadow.length=F,r.directionalShadowMap.length=F,r.directionalShadowMatrix.length=F,r.pointShadow.length=L,r.pointShadowMap.length=L,r.pointShadowMatrix.length=L,r.spotShadow.length=x,r.spotShadowMap.length=x,r.spotLightMatrix.length=x+b-K,r.spotLightMap.length=b,r.numSpotLightShadowsWithMaps=K,k.sunLength=M,k.directionalLength=v,k.pointLength=S,k.spotLength=P,k.rectAreaLength=B,k.hemiLength=D,k.numSunShadows=E,k.numDirectionalShadows=F,k.numPointShadows=L,k.numSpotShadows=x,k.numSpotMaps=b,r.version=k2++)}function h(p,g){let y=0,_=0,M=0,E=0,T=0,v=0;const S=g.matrixWorldInverse;for(let P=0,B=p.length;P<B;P++){const D=p[P];if(D.isSunLight){const F=r.sun[y];F.direction.setFromMatrixPosition(D.matrixWorld),F.direction.transformDirection(S),y++}else if(D.isDirectionalLight){const F=r.directional[_];F.direction.setFromMatrixPosition(D.matrixWorld),o.setFromMatrixPosition(D.target.matrixWorld),F.direction.sub(o),F.direction.transformDirection(S),_++}else if(D.isSpotLight){const F=r.spot[E];F.position.setFromMatrixPosition(D.matrixWorld),F.position.applyMatrix4(S),F.direction.setFromMatrixPosition(D.matrixWorld),o.setFromMatrixPosition(D.target.matrixWorld),F.direction.sub(o),F.direction.transformDirection(S),E++}else if(D.isRectAreaLight){const F=r.rectArea[T];F.position.setFromMatrixPosition(D.matrixWorld),F.position.applyMatrix4(S),u.identity(),l.copy(D.matrixWorld),l.premultiply(S),u.extractRotation(l),F.halfWidth.set(D.width*.5,0,0),F.halfHeight.set(0,D.height*.5,0),F.halfWidth.applyMatrix4(u),F.halfHeight.applyMatrix4(u),T++}else if(D.isPointLight){const F=r.point[M];F.position.setFromMatrixPosition(D.matrixWorld),F.position.applyMatrix4(S),M++}else if(D.isHemisphereLight){const F=r.hemi[v];F.direction.setFromMatrixPosition(D.matrixWorld),F.direction.transformDirection(S),v++}}}return{setup:f,setupView:h,state:r}}function M0(s){const e=new z2(s),t=[],r=[],o=[];function l(y){g.camera=y,t.length=0,r.length=0,o.length=0}function u(y){y.isLightProbeGrid?o.push(y):t.push(y)}function f(y){r.push(y)}function h(){e.setup(t),o.sort((y,_)=>y.priority-_.priority||y.id-_.id)}function p(y){e.setupView(t,y)}const g={lightsArray:t,shadowsArray:r,lightProbeGridArray:o,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:l,state:g,setupLights:h,setupLightsView:p,pushLight:u,pushShadow:f}}function H2(s){let e=new WeakMap;function t(o,l=0){const u=e.get(o);let f;return u===void 0?(f=new M0(s),e.set(o,[f])):l>=u.length?(f=new M0(s),u.push(f)):f=u[l],f}function r(){e=new WeakMap}return{get:t,dispose:r}}const G2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V2=`uniform sampler2D shadow_pass;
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
}`,W2=[new le(1,0,0),new le(-1,0,0),new le(0,1,0),new le(0,-1,0),new le(0,0,1),new le(0,0,-1)],X2=[new le(0,-1,0),new le(0,-1,0),new le(0,0,1),new le(0,0,-1),new le(0,-1,0),new le(0,-1,0)],E0=new Zt,Ya=new le,Dd=new le;function q2(s,e,t){let r=new fc;const o=new bt,l=new bt,u=new rn,f=new r1,h=new s1,p={},g=t.maxTextureSize,y={[es]:Vn,[Vn]:es,[er]:er},_=new ss({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:G2,fragmentShader:V2}),M=_.clone();M.defines.HORIZONTAL_PASS=1;const E=new si;E.setAttribute("position",new Si(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new rs(E,_),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$l;let S=this.type;this.render=function(L,x,b){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||L.length===0)return;this.type===Hv&&(ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$l);const K=s.getRenderTarget(),k=s.getActiveCubeFace(),Z=s.getActiveMipmapLevel(),te=s.state;te.setBlending(Ys),te.buffers.depth.getReversed()===!0?te.buffers.color.setClear(0,0,0,0):te.buffers.color.setClear(1,1,1,1),te.buffers.depth.setTest(!0),te.setScissorTest(!1);const V=S!==this.type;V&&x.traverse(function(se){se.material&&(Array.isArray(se.material)?se.material.forEach(ee=>ee.needsUpdate=!0):se.material.needsUpdate=!0)});for(let se=0,ee=L.length;se<ee;se++){const de=L[se],X=de.shadow;if(X===void 0){ht("WebGLShadowMap:",de,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;o.copy(X.mapSize);const $=X.getFrameExtents();o.multiply($),l.copy(X.mapSize),(o.x>g||o.y>g)&&(o.x>g&&(l.x=Math.floor(g/$.x),o.x=l.x*$.x,X.mapSize.x=l.x),o.y>g&&(l.y=Math.floor(g/$.y),o.y=l.y*$.y,X.mapSize.y=l.y));const Y=s.state.buffers.depth.getReversed();if(X.camera._reversedDepth=Y,X.map===null||V===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Ja){if(de.isPointLight){ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Fi(o.x,o.y,{format:ns,type:ki,minFilter:Gn,magFilter:Gn,generateMipmaps:!1}),X.map.texture.name=de.name+".shadowMap",X.map.depthTexture=new na(o.x,o.y,vi),X.map.depthTexture.name=de.name+".shadowMapDepth",X.map.depthTexture.format=ar,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=nn,X.map.depthTexture.magFilter=nn}else de.isPointLight?(X.map=new Vf(o.x),X.map.depthTexture=new hg(o.x,Oi)):(X.map=new Fi(o.x,o.y),X.map.depthTexture=new na(o.x,o.y,Oi)),X.map.depthTexture.name=de.name+".shadowMap",X.map.depthTexture.format=ar,this.type===$l?(X.map.depthTexture.compareFunction=Y?ig:ng,X.map.depthTexture.minFilter=Gn,X.map.depthTexture.magFilter=Gn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=nn,X.map.depthTexture.magFilter=nn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==o.x||X.map.height!==o.y)&&X.map.setSize(o.x,o.y);const z=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();de.isPointLight!==!0&&X.updateMatrices(de,b);const I=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:b.layers;for(let J=0;J<z;J++){const De=X.getCamera(J);if(de.isPointLight){const W=X.camera,ue=X.matrix,he=de.distance||W.far;he!==W.far&&(W.far=he,W.updateProjectionMatrix()),Ya.setFromMatrixPosition(de.matrixWorld),W.position.copy(Ya),Dd.copy(W.position),Dd.add(W2[J]),W.up.copy(X2[J]),W.lookAt(Dd),W.updateMatrixWorld(),ue.makeTranslation(-Ya.x,-Ya.y,-Ya.z),E0.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),X._frustum.setFromProjectionMatrix(E0,W.coordinateSystem,W.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)s.setRenderTarget(X.map,J),s.clear();else{J===0&&(s.setRenderTarget(X.map),s.clear());const W=X.getViewport(J);u.set(l.x*W.x,l.y*W.y,l.x*W.z,l.y*W.w),te.viewport(u)}r=X.getFrustum(J),D(x,b,De,de,I,this.type)}X.isPointLightShadow!==!0&&this.type===Ja&&P(X,b),X.needsUpdate=!1}S=this.type,v.needsUpdate=!1,s.setRenderTarget(K,k,Z)};function P(L,x){const b=e.update(T);_.defines.VSM_SAMPLES!==L.blurSamples&&(_.defines.VSM_SAMPLES=L.blurSamples,M.defines.VSM_SAMPLES=L.blurSamples,_.needsUpdate=!0,M.needsUpdate=!0),L.mapPass===null?L.mapPass=new Fi(o.x,o.y,{format:ns,type:ki}):(L.mapPass.width!==L.map.width||L.mapPass.height!==L.map.height)&&L.mapPass.setSize(L.map.width,L.map.height),_.uniforms.shadow_pass.value=L.map.depthTexture,_.uniforms.resolution.value.set(L.map.width,L.map.height),_.uniforms.radius.value=L.radius,s.setRenderTarget(L.mapPass),s.clear(),s.renderBufferDirect(x,null,b,_,T,null),M.uniforms.shadow_pass.value=L.mapPass.texture,M.uniforms.resolution.value.set(L.map.width,L.map.height),M.uniforms.radius.value=L.radius,s.setRenderTarget(L.map),s.clear(),s.renderBufferDirect(x,null,b,M,T,null)}function B(L,x,b,K){let k=null;const Z=b.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(Z!==void 0)k=Z;else if(k=b.isPointLight===!0?h:f,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const te=k.uuid,V=x.uuid;let se=p[te];se===void 0&&(se={},p[te]=se);let ee=se[V];ee===void 0&&(ee=k.clone(),se[V]=ee,x.addEventListener("dispose",F)),k=ee}if(k.visible=x.visible,k.wireframe=x.wireframe,K===Ja?k.side=x.shadowSide!==null?x.shadowSide:x.side:k.side=x.shadowSide!==null?x.shadowSide:y[x.side],k.alphaMap=x.alphaMap,k.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,k.map=x.map,k.clipShadows=x.clipShadows,k.clippingPlanes=x.clippingPlanes,k.clipIntersection=x.clipIntersection,k.displacementMap=x.displacementMap,k.displacementScale=x.displacementScale,k.displacementBias=x.displacementBias,k.wireframeLinewidth=x.wireframeLinewidth,k.linewidth=x.linewidth,b.isPointLight===!0&&k.isMeshDistanceMaterial===!0){const te=s.properties.get(k);te.light=b}return k}function D(L,x,b,K,k,Z){if(L.visible===!1)return;if(L.layers.test(k)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&Z===Ja)&&(!L.frustumCulled||L.intersectsFrustum(r))){L.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,L.matrixWorld);const se=e.update(L),ee=L.material;if(Array.isArray(ee)){const de=se.groups;for(let X=0,$=de.length;X<$;X++){const Y=de[X],z=ee[Y.materialIndex];if(z&&z.visible){const I=B(L,z,K,Z);L.onBeforeShadow(s,L,x,b,se,I,Y),s.renderBufferDirect(b,null,se,I,L,Y),L.onAfterShadow(s,L,x,b,se,I,Y)}}}else if(ee.visible){const de=B(L,ee,K,Z);L.onBeforeShadow(s,L,x,b,se,de,null),s.renderBufferDirect(b,null,se,de,L,null),L.onAfterShadow(s,L,x,b,se,de,null)}}const V=L.children;for(let se=0,ee=V.length;se<ee;se++)D(V[se],x,b,K,k,Z)}function F(L){L.target.removeEventListener("dispose",F);for(const b in p){const K=p[b],k=L.target.uuid;k in K&&(K[k].dispose(),delete K[k])}}}function j2(s,e){function t(){let O=!1;const fe=new rn;let xe=null;const we=new rn(0,0,0,0);return{setMask:function(Ue){xe!==Ue&&!O&&(s.colorMask(Ue,Ue,Ue,Ue),xe=Ue)},setLocked:function(Ue){O=Ue},setClear:function(Ue,Fe,st,ve,mt){mt===!0&&(Ue*=ve,Fe*=ve,st*=ve),fe.set(Ue,Fe,st,ve),we.equals(fe)===!1&&(s.clearColor(Ue,Fe,st,ve),we.copy(fe))},reset:function(){O=!1,xe=null,we.set(-1,0,0,0)}}}function r(){let O=!1,fe=!1,xe=null,we=null,Ue=null;return{setReversed:function(Fe){if(fe!==Fe){const st=e.get("EXT_clip_control");Fe?st.clipControlEXT(st.LOWER_LEFT_EXT,st.ZERO_TO_ONE_EXT):st.clipControlEXT(st.LOWER_LEFT_EXT,st.NEGATIVE_ONE_TO_ONE_EXT),fe=Fe;const ve=Ue;Ue=null,this.setClear(ve)}},getReversed:function(){return fe},setTest:function(Fe){Fe?_e(s.DEPTH_TEST):He(s.DEPTH_TEST)},setMask:function(Fe){xe!==Fe&&!O&&(s.depthMask(Fe),xe=Fe)},setFunc:function(Fe){if(fe&&(Fe=yx[Fe]),we!==Fe){switch(Fe){case kd:s.depthFunc(s.NEVER);break;case Bd:s.depthFunc(s.ALWAYS);break;case zd:s.depthFunc(s.LESS);break;case ro:s.depthFunc(s.LEQUAL);break;case Hd:s.depthFunc(s.EQUAL);break;case Gd:s.depthFunc(s.GEQUAL);break;case Vd:s.depthFunc(s.GREATER);break;case Wd:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}we=Fe}},setLocked:function(Fe){O=Fe},setClear:function(Fe){Ue!==Fe&&(Ue=Fe,fe&&(Fe=1-Fe),s.clearDepth(Fe))},reset:function(){O=!1,xe=null,we=null,Ue=null,fe=!1}}}function o(){let O=!1,fe=null,xe=null,we=null,Ue=null,Fe=null,st=null,ve=null,mt=null;return{setTest:function(je){O||(je?_e(s.STENCIL_TEST):He(s.STENCIL_TEST))},setMask:function(je){fe!==je&&!O&&(s.stencilMask(je),fe=je)},setFunc:function(je,Oe,pt){(xe!==je||we!==Oe||Ue!==pt)&&(s.stencilFunc(je,Oe,pt),xe=je,we=Oe,Ue=pt)},setOp:function(je,Oe,pt){(Fe!==je||st!==Oe||ve!==pt)&&(s.stencilOp(je,Oe,pt),Fe=je,st=Oe,ve=pt)},setLocked:function(je){O=je},setClear:function(je){mt!==je&&(s.clearStencil(je),mt=je)},reset:function(){O=!1,fe=null,xe=null,we=null,Ue=null,Fe=null,st=null,ve=null,mt=null}}}const l=new t,u=new r,f=new o;let h={};const p=new WeakMap;let g={},y={},_={},M=new WeakMap,E=[],T=null,v=!1,S=null,P=null,B=null,D=null,F=null,L=null,x=null,b=new Ct(0,0,0),K=0,k=!1,Z=null,te=null,V=null,se=null,ee=null;const de=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,$=0;const Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(Y)[1]),X=$>=1):Y.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),X=$>=2);let z=null,I={};const J=s.getParameter(s.SCISSOR_BOX),De=s.getParameter(s.VIEWPORT),W=new rn().fromArray(J),ue=new rn().fromArray(De);function he(O,fe,xe,we){const Ue=new Uint8Array(4),Fe=s.createTexture();s.bindTexture(O,Fe),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let st=0;st<xe;st++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(fe,0,s.RGBA,1,1,we,0,s.RGBA,s.UNSIGNED_BYTE,Ue):s.texImage2D(fe+st,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ue);return Fe}const Ee={};Ee[s.TEXTURE_2D]=he(s.TEXTURE_2D,s.TEXTURE_2D,1),Ee[s.TEXTURE_CUBE_MAP]=he(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[s.TEXTURE_2D_ARRAY]=he(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ee[s.TEXTURE_3D]=he(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),f.setClear(0),_e(s.DEPTH_TEST),u.setFunc(ro),yt(!1),Dt(xm),_e(s.CULL_FACE),dt(Ys);function _e(O){g[O]!==!0&&(s.enable(O),g[O]=!0)}function He(O){g[O]!==!1&&(s.disable(O),g[O]=!1)}function ut(O,fe){return O===s.FRAMEBUFFER?_[s.DRAW_FRAMEBUFFER]===fe&&_[s.READ_FRAMEBUFFER]===fe?!1:(s.bindFramebuffer(s.FRAMEBUFFER,fe),_[s.DRAW_FRAMEBUFFER]=fe,_[s.READ_FRAMEBUFFER]=fe,!0):_[O]===fe?!1:(s.bindFramebuffer(O,fe),_[O]=fe,!0)}function Xe(O){return O===s.FRAMEBUFFER&&(O=s.DRAW_FRAMEBUFFER),_[O]||null}function Ie(O,fe){let xe=E,we=!1;if(O){xe=M.get(fe),xe===void 0&&(xe=[],M.set(fe,xe));const Ue=O.textures;if(xe.length!==Ue.length||xe[0]!==s.COLOR_ATTACHMENT0){for(let Fe=0,st=Ue.length;Fe<st;Fe++)xe[Fe]=s.COLOR_ATTACHMENT0+Fe;xe.length=Ue.length,we=!0}}else xe[0]!==s.BACK&&(xe[0]=s.BACK,we=!0);we&&s.drawBuffers(xe)}function Ge(O){return T!==O?(s.useProgram(O),T=O,!0):!1}const Ze={[qs]:s.FUNC_ADD,[Vv]:s.FUNC_SUBTRACT,[Wv]:s.FUNC_REVERSE_SUBTRACT};Ze[Xv]=s.MIN,Ze[qv]=s.MAX;const ct={[jv]:s.ZERO,[$v]:s.ONE,[Yv]:s.SRC_COLOR,[k0]:s.SRC_ALPHA,[tx]:s.SRC_ALPHA_SATURATE,[Qv]:s.DST_COLOR,[Zv]:s.DST_ALPHA,[Kv]:s.ONE_MINUS_SRC_COLOR,[B0]:s.ONE_MINUS_SRC_ALPHA,[ex]:s.ONE_MINUS_DST_COLOR,[Jv]:s.ONE_MINUS_DST_ALPHA,[nx]:s.CONSTANT_COLOR,[ix]:s.ONE_MINUS_CONSTANT_COLOR,[rx]:s.CONSTANT_ALPHA,[sx]:s.ONE_MINUS_CONSTANT_ALPHA};function dt(O,fe,xe,we,Ue,Fe,st,ve,mt,je){if(O===Ys){v===!0&&(He(s.BLEND),v=!1);return}if(v===!1&&(_e(s.BLEND),v=!0),O!==Gv){if(O!==S||je!==k){if((P!==qs||F!==qs)&&(s.blendEquation(s.FUNC_ADD),P=qs,F=qs),je)switch(O){case no:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case io:s.blendFunc(s.ONE,s.ONE);break;case Sm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ym:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Lt("WebGLState: Invalid blending: ",O);break}else switch(O){case no:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case io:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Sm:Lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ym:Lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Lt("WebGLState: Invalid blending: ",O);break}B=null,D=null,L=null,x=null,b.set(0,0,0),K=0,S=O,k=je}return}Ue=Ue||fe,Fe=Fe||xe,st=st||we,(fe!==P||Ue!==F)&&(s.blendEquationSeparate(Ze[fe],Ze[Ue]),P=fe,F=Ue),(xe!==B||we!==D||Fe!==L||st!==x)&&(s.blendFuncSeparate(ct[xe],ct[we],ct[Fe],ct[st]),B=xe,D=we,L=Fe,x=st),(ve.equals(b)===!1||mt!==K)&&(s.blendColor(ve.r,ve.g,ve.b,mt),b.copy(ve),K=mt),S=O,k=!1}function Bt(O,fe){O.side===er?He(s.CULL_FACE):_e(s.CULL_FACE);let xe=O.side===Vn;fe&&(xe=!xe),yt(xe),O.blending===no&&O.transparent===!1?dt(Ys):dt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),u.setFunc(O.depthFunc),u.setTest(O.depthTest),u.setMask(O.depthWrite),l.setMask(O.colorWrite);const we=O.stencilWrite;f.setTest(we),we&&(f.setMask(O.stencilWriteMask),f.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),f.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),zt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?_e(s.SAMPLE_ALPHA_TO_COVERAGE):He(s.SAMPLE_ALPHA_TO_COVERAGE)}function yt(O){Z!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),Z=O)}function Dt(O){O!==Bv?(_e(s.CULL_FACE),O!==te&&(O===xm?s.cullFace(s.BACK):O===zv?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):He(s.CULL_FACE),te=O}function Pt(O){O!==V&&(X&&s.lineWidth(O),V=O)}function zt(O,fe,xe){O?(_e(s.POLYGON_OFFSET_FILL),(se!==fe||ee!==xe)&&(se=fe,ee=xe,u.getReversed()&&(fe=-fe,xe=-xe),s.polygonOffset(fe,xe))):He(s.POLYGON_OFFSET_FILL)}function an(O){O?_e(s.SCISSOR_TEST):He(s.SCISSOR_TEST)}function xn(O){O===void 0&&(O=s.TEXTURE0+de-1),z!==O&&(s.activeTexture(O),z=O)}function q(O,fe,xe){xe===void 0&&(z===null?xe=s.TEXTURE0+de-1:xe=z);let we=I[xe];we===void 0&&(we={type:void 0,texture:void 0},I[xe]=we),(we.type!==O||we.texture!==fe)&&(z!==xe&&(s.activeTexture(xe),z=xe),s.bindTexture(O,fe||Ee[O]),we.type=O,we.texture=fe)}function Sn(){const O=I[z];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function kt(){try{s.compressedTexImage2D(...arguments)}catch(O){Lt("WebGLState:",O)}}function Ft(){try{s.compressedTexImage3D(...arguments)}catch(O){Lt("WebGLState:",O)}}function be(){try{s.texSubImage2D(...arguments)}catch(O){Lt("WebGLState:",O)}}function Jt(){try{s.texSubImage3D(...arguments)}catch(O){Lt("WebGLState:",O)}}function it(){try{s.compressedTexSubImage2D(...arguments)}catch(O){Lt("WebGLState:",O)}}function lt(){try{s.compressedTexSubImage3D(...arguments)}catch(O){Lt("WebGLState:",O)}}function N(){try{s.texStorage2D(...arguments)}catch(O){Lt("WebGLState:",O)}}function A(){try{s.texStorage3D(...arguments)}catch(O){Lt("WebGLState:",O)}}function ne(){try{s.texImage2D(...arguments)}catch(O){Lt("WebGLState:",O)}}function Se(){try{s.texImage3D(...arguments)}catch(O){Lt("WebGLState:",O)}}function ge(O){return y[O]!==void 0?y[O]:s.getParameter(O)}function Ce(O,fe){y[O]!==fe&&(s.pixelStorei(O,fe),y[O]=fe)}function Pe(O){W.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),W.copy(O))}function pe(O){ue.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),ue.copy(O))}function me(O,fe){let xe=p.get(fe);xe===void 0&&(xe=new WeakMap,p.set(fe,xe));let we=xe.get(O);we===void 0&&(we=s.getUniformBlockIndex(fe,O.name),s.uniformBlockBinding(fe,we,we),xe.set(O,we))}function Ae(O,fe,xe){const Ue=p.get(fe).get(O);h[Ue]!==xe&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ue,xe),h[Ue]=xe)}function Ve(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),g={},y={},z=null,I={},_={},h={},M=new WeakMap,E=[],T=null,v=!1,S=null,P=null,B=null,D=null,F=null,L=null,x=null,b=new Ct(0,0,0),K=0,k=!1,Z=null,te=null,V=null,se=null,ee=null,W.set(0,0,s.canvas.width,s.canvas.height),ue.set(0,0,s.canvas.width,s.canvas.height),l.reset(),u.reset(),f.reset()}return{buffers:{color:l,depth:u,stencil:f},enable:_e,disable:He,bindFramebuffer:ut,getBoundFramebuffer:Xe,drawBuffers:Ie,useProgram:Ge,setBlending:dt,setMaterial:Bt,setFlipSided:yt,setCullFace:Dt,setLineWidth:Pt,setPolygonOffset:zt,setScissorTest:an,activeTexture:xn,bindTexture:q,unbindTexture:Sn,compressedTexImage2D:kt,compressedTexImage3D:Ft,texImage2D:ne,texImage3D:Se,pixelStorei:Ce,getParameter:ge,updateUBOMapping:me,uniformBlockBinding:Ae,texStorage2D:N,texStorage3D:A,texSubImage2D:be,texSubImage3D:Jt,compressedTexSubImage2D:it,compressedTexSubImage3D:lt,scissor:Pe,viewport:pe,reset:Ve}}function $2(s,e,t,r,o,l,u){const f=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new bt,g=new WeakMap,y=new Set;let _;const M=new WeakMap,E=new Set,T=new FinalizationRegistry(N=>E.delete(N));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(N,A){return v?new OffscreenCanvas(N,A):dc("canvas")}function P(N,A,ne){let Se=1;const ge=lt(N);if((ge.width>ne||ge.height>ne)&&(Se=ne/Math.max(ge.width,ge.height)),Se<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const Ce=Math.floor(Se*ge.width),Pe=Math.floor(Se*ge.height);_===void 0&&(_=S(Ce,Pe));const pe=A?S(Ce,Pe):_;return pe.width=Ce,pe.height=Pe,pe.getContext("2d").drawImage(N,0,0,Ce,Pe),ht("WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+Ce+"x"+Pe+")."),pe}else return"data"in N&&ht("WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),N;return N}function B(N){return N.type===vi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function D(N){s.generateMipmap(N)}function F(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function L(N,A,ne,Se,ge,Ce=!1){if(N!==null){if(s[N]!==void 0)return s[N];ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Pe;Se&&(Pe=e.get("EXT_texture_norm16"),Pe||ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pe=A;if(A===s.RED&&(ne===s.FLOAT&&(pe=s.R32F),ne===s.HALF_FLOAT&&(pe=s.R16F),ne===s.UNSIGNED_BYTE&&(pe=s.R8),ne===s.UNSIGNED_SHORT&&Pe&&(pe=Pe.R16_EXT),ne===s.SHORT&&Pe&&(pe=Pe.R16_SNORM_EXT)),A===s.RED_INTEGER&&(ne===s.UNSIGNED_BYTE&&(pe=s.R8UI),ne===s.UNSIGNED_SHORT&&(pe=s.R16UI),ne===s.UNSIGNED_INT&&(pe=s.R32UI),ne===s.BYTE&&(pe=s.R8I),ne===s.SHORT&&(pe=s.R16I),ne===s.INT&&(pe=s.R32I)),A===s.RG&&(ne===s.FLOAT&&(pe=s.RG32F),ne===s.HALF_FLOAT&&(pe=s.RG16F),ne===s.UNSIGNED_BYTE&&(pe=s.RG8),ne===s.UNSIGNED_SHORT&&Pe&&(pe=Pe.RG16_EXT),ne===s.SHORT&&Pe&&(pe=Pe.RG16_SNORM_EXT)),A===s.RG_INTEGER&&(ne===s.UNSIGNED_BYTE&&(pe=s.RG8UI),ne===s.UNSIGNED_SHORT&&(pe=s.RG16UI),ne===s.UNSIGNED_INT&&(pe=s.RG32UI),ne===s.BYTE&&(pe=s.RG8I),ne===s.SHORT&&(pe=s.RG16I),ne===s.INT&&(pe=s.RG32I)),A===s.RGB_INTEGER&&(ne===s.UNSIGNED_BYTE&&(pe=s.RGB8UI),ne===s.UNSIGNED_SHORT&&(pe=s.RGB16UI),ne===s.UNSIGNED_INT&&(pe=s.RGB32UI),ne===s.BYTE&&(pe=s.RGB8I),ne===s.SHORT&&(pe=s.RGB16I),ne===s.INT&&(pe=s.RGB32I)),A===s.RGBA_INTEGER&&(ne===s.UNSIGNED_BYTE&&(pe=s.RGBA8UI),ne===s.UNSIGNED_SHORT&&(pe=s.RGBA16UI),ne===s.UNSIGNED_INT&&(pe=s.RGBA32UI),ne===s.BYTE&&(pe=s.RGBA8I),ne===s.SHORT&&(pe=s.RGBA16I),ne===s.INT&&(pe=s.RGBA32I)),A===s.RGB&&(ne===s.UNSIGNED_SHORT&&Pe&&(pe=Pe.RGB16_EXT),ne===s.SHORT&&Pe&&(pe=Pe.RGB16_SNORM_EXT),ne===s.UNSIGNED_INT_5_9_9_9_REV&&(pe=s.RGB9_E5),ne===s.UNSIGNED_INT_10F_11F_11F_REV&&(pe=s.R11F_G11F_B10F)),A===s.RGBA){const me=Ce?cc:Tt.getTransfer(ge);ne===s.FLOAT&&(pe=s.RGBA32F),ne===s.HALF_FLOAT&&(pe=s.RGBA16F),ne===s.UNSIGNED_BYTE&&(pe=me===Ut?s.SRGB8_ALPHA8:s.RGBA8),ne===s.UNSIGNED_SHORT&&Pe&&(pe=Pe.RGBA16_EXT),ne===s.SHORT&&Pe&&(pe=Pe.RGBA16_SNORM_EXT),ne===s.UNSIGNED_SHORT_4_4_4_4&&(pe=s.RGBA4),ne===s.UNSIGNED_SHORT_5_5_5_1&&(pe=s.RGB5_A1)}return(pe===s.R16F||pe===s.R32F||pe===s.RG16F||pe===s.RG32F||pe===s.RGBA16F||pe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function x(N,A){let ne;return N?A===null||A===Oi||A===ta?ne=s.DEPTH24_STENCIL8:A===vi?ne=s.DEPTH32F_STENCIL8:A===so&&(ne=s.DEPTH24_STENCIL8,ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Oi||A===ta?ne=s.DEPTH_COMPONENT24:A===vi?ne=s.DEPTH_COMPONENT32F:A===so&&(ne=s.DEPTH_COMPONENT16),ne}function b(N,A){return B(N)===!0||N.isFramebufferTexture&&N.minFilter!==nn&&N.minFilter!==Gn?Math.log2(Math.max(A.width,A.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?A.mipmaps.length:1}function K(N){const A=new WeakRef(N);r.get(N).__ref=A,E.add(A),T.register(N,A,A)}function k(N){const A=r.get(N).__ref;A!==void 0&&(E.delete(A),T.unregister(A))}function Z(N){V(N.target)}function te(N){se(N.target)}function V(N){N.removeEventListener("dispose",Z),k(N),de(N),N.isVideoTexture&&g.delete(N),N.isHTMLTexture&&y.delete(N)}function se(N){N.removeEventListener("dispose",te),k(N),$(N)}function ee(){for(const N of E){const A=N.deref();A!==void 0&&(A.isRenderTarget===!0?se(A):V(A))}E.clear(),y.clear()}function de(N){const A=r.get(N);if(A.__webglInit===void 0)return;const ne=N.source,Se=M.get(ne);if(Se){const ge=Se[A.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&X(N),Object.keys(Se).length===0&&M.delete(ne)}r.remove(N)}function X(N){const A=r.get(N);s.deleteTexture(A.__webglTexture);const ne=N.source,Se=M.get(ne);delete Se[A.__cacheKey],u.memory.textures--}function $(N){const A=r.get(N);A.__depthDisposeCallback&&A.__depthDisposeCallback();const ne=N.depthTexture;if(ne&&ne.renderTarget===N&&V(ne),N.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(A.__webglFramebuffer[ge]))for(let Ce=0;Ce<A.__webglFramebuffer[ge].length;Ce++)s.deleteFramebuffer(A.__webglFramebuffer[ge][Ce]);else s.deleteFramebuffer(A.__webglFramebuffer[ge]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[ge])}else{if(Array.isArray(A.__webglFramebuffer))for(let ge=0;ge<A.__webglFramebuffer.length;ge++)s.deleteFramebuffer(A.__webglFramebuffer[ge]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ge=0;ge<A.__webglColorRenderbuffer.length;ge++)A.__webglColorRenderbuffer[ge]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[ge]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const Se=N.textures;for(let ge=0,Ce=Se.length;ge<Ce;ge++){const Pe=r.get(Se[ge]);Pe.__webglTexture&&(s.deleteTexture(Pe.__webglTexture),u.memory.textures--),r.remove(Se[ge])}r.remove(N)}let Y=0;function z(){Y=0}function I(){return Y}function J(N){Y=N}function De(){const N=Y;return N>=o.maxTextures&&ht("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+o.maxTextures),Y+=1,N}function W(N){const A=[];return A.push(N.wrapS),A.push(N.wrapT),A.push(N.wrapR||0),A.push(N.magFilter),A.push(N.minFilter),A.push(N.anisotropy),A.push(N.internalFormat),A.push(N.format),A.push(N.type),A.push(N.generateMipmaps),A.push(N.mipmapsAutoUpdate),A.push(N.premultiplyAlpha),A.push(N.flipY),A.push(N.unpackAlignment),A.push(N.colorSpace),A.join()}function ue(N,A){const ne=r.get(N);if(N.isVideoTexture&&Jt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&ne.__version!==N.version){const Se=N.image;if(Se===null)ht("WebGLRenderer: Texture marked for update but no image data found.");else if(Se.complete===!1)ht("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(ne,N,A);return}}else N.isExternalTexture&&(ne.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,ne.__webglTexture,s.TEXTURE0+A)}function he(N,A){const ne=r.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&ne.__version!==N.version){dt(ne,N,A);return}else N.isExternalTexture&&(ne.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,ne.__webglTexture,s.TEXTURE0+A)}function Ee(N,A){const ne=r.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&ne.__version!==N.version){dt(ne,N,A);return}t.bindTexture(s.TEXTURE_3D,ne.__webglTexture,s.TEXTURE0+A)}function _e(N,A){const ne=r.get(N);if(N.version>0&&ne.__version!==N.version){Bt(ne,N,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture,s.TEXTURE0+A)}const He={[Xd]:s.REPEAT,[nr]:s.CLAMP_TO_EDGE,[qd]:s.MIRRORED_REPEAT},ut={[nn]:s.NEAREST,[sd]:s.NEAREST_MIPMAP_NEAREST,[Mm]:s.NEAREST_MIPMAP_LINEAR,[Gn]:s.LINEAR,[lx]:s.LINEAR_MIPMAP_NEAREST,[ea]:s.LINEAR_MIPMAP_LINEAR},Xe={[fx]:s.NEVER,[rg]:s.ALWAYS,[hx]:s.LESS,[ng]:s.LEQUAL,[px]:s.EQUAL,[ig]:s.GEQUAL,[mx]:s.GREATER,[gx]:s.NOTEQUAL};function Ie(N,A){let ne=A.magFilter,Se=A.minFilter;if(A.type===vi&&A.format!==ar&&A.format!==tr&&e.has("OES_texture_float_linear")===!1&&((ne!==nn||Se!==nn&&Se!==sd)&&ir("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ne=nn,Se=Se!==nn&&Se!==Gn&&A.mipmaps.length>0?sd:nn),s.texParameteri(N,s.TEXTURE_WRAP_S,He[A.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,He[A.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,He[A.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,ut[ne]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,ut[Se]),A.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,Xe[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===nn||A.minFilter!==Mm&&A.minFilter!==ea||A.type===vi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||r.get(A).__currentAnisotropy){const ge=e.get("EXT_texture_filter_anisotropic");s.texParameterf(N,ge.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,o.getMaxAnisotropy())),r.get(A).__currentAnisotropy=A.anisotropy}}}function Ge(N,A){let ne=!1;N.__webglInit===void 0&&(N.__webglInit=!0,A.addEventListener("dispose",Z),K(A));const Se=A.source;let ge=M.get(Se);ge===void 0&&(ge={},M.set(Se,ge));const Ce=W(A);if(Ce!==N.__cacheKey){ge[Ce]===void 0&&(ge[Ce]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,ne=!0),ge[Ce].usedTimes++;const Pe=ge[N.__cacheKey];Pe!==void 0&&(ge[N.__cacheKey].usedTimes--,Pe.usedTimes===0&&X(A)),N.__cacheKey=Ce,N.__webglTexture=ge[Ce].texture}return ne}function Ze(N,A,ne){return Math.floor(Math.floor(N/ne)/A)}function ct(N,A,ne,Se){const Ce=N.updateRanges;if(Ce.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,ne,Se,A.data);else{Ce.sort((Ve,O)=>Ve.start-O.start);let Pe=0;for(let Ve=1;Ve<Ce.length;Ve++){const O=Ce[Pe],fe=Ce[Ve],xe=O.start+O.count,we=Ze(fe.start,A.width,4),Ue=Ze(O.start,A.width,4);fe.start<=xe+1&&we===Ue&&Ze(fe.start+fe.count-1,A.width,4)===we?O.count=Math.max(O.count,fe.start+fe.count-O.start):(++Pe,Ce[Pe]=fe)}Ce.length=Pe+1;const pe=t.getParameter(s.UNPACK_ROW_LENGTH),me=t.getParameter(s.UNPACK_SKIP_PIXELS),Ae=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let Ve=0,O=Ce.length;Ve<O;Ve++){const fe=Ce[Ve],xe=Math.floor(fe.start/4),we=Math.ceil(fe.count/4),Ue=xe%A.width,Fe=Math.floor(xe/A.width),st=we,ve=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Ue),t.pixelStorei(s.UNPACK_SKIP_ROWS,Fe),t.texSubImage2D(s.TEXTURE_2D,0,Ue,Fe,st,ve,ne,Se,A.data)}N.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,pe),t.pixelStorei(s.UNPACK_SKIP_PIXELS,me),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ae)}}function dt(N,A,ne){let Se=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Se=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Se=s.TEXTURE_3D);const ge=Ge(N,A),Ce=A.source;t.bindTexture(Se,N.__webglTexture,s.TEXTURE0+ne);const Pe=r.get(Ce);if(Ce.version!==Pe.__version||ge===!0){if(t.activeTexture(s.TEXTURE0+ne),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const ve=Tt.getPrimaries(Tt.workingColorSpace),mt=A.colorSpace===Nr?null:Tt.getPrimaries(A.colorSpace),je=A.colorSpace===Nr||ve===mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment);let me=P(A.image,!1,o.maxTextureSize);me=it(A,me);const Ae=l.convert(A.format,A.colorSpace),Ve=l.convert(A.type);let O=L(A.internalFormat,Ae,Ve,A.normalized,A.colorSpace,A.isVideoTexture);Ie(Se,A);let fe;const xe=A.mipmaps,we=A.isVideoTexture!==!0,Ue=Pe.__version===void 0||ge===!0,Fe=Ce.dataReady,st=b(A,me);if(A.isDepthTexture)O=x(A.format===tr,A.type),Ue&&(we?t.texStorage2D(s.TEXTURE_2D,1,O,me.width,me.height):t.texImage2D(s.TEXTURE_2D,0,O,me.width,me.height,0,Ae,Ve,null));else if(A.isDataTexture)if(xe.length>0){we&&Ue&&t.texStorage2D(s.TEXTURE_2D,st,O,xe[0].width,xe[0].height);for(let ve=0,mt=xe.length;ve<mt;ve++)fe=xe[ve],we?Fe&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,fe.width,fe.height,Ae,Ve,fe.data):t.texImage2D(s.TEXTURE_2D,ve,O,fe.width,fe.height,0,Ae,Ve,fe.data);A.generateMipmaps=!1}else we?(Ue&&t.texStorage2D(s.TEXTURE_2D,st,O,me.width,me.height),Fe&&ct(A,me,Ae,Ve)):t.texImage2D(s.TEXTURE_2D,0,O,me.width,me.height,0,Ae,Ve,me.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){we&&Ue&&t.texStorage3D(s.TEXTURE_2D_ARRAY,st,O,xe[0].width,xe[0].height,me.depth);for(let ve=0,mt=xe.length;ve<mt;ve++)if(fe=xe[ve],A.format!==Ui)if(Ae!==null)if(we){if(Fe)if(A.layerUpdates.size>0){const je=n0(fe.width,fe.height,A.format,A.type);for(const Oe of A.layerUpdates){const pt=fe.data.subarray(Oe*je/fe.data.BYTES_PER_ELEMENT,(Oe+1)*je/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,Oe,fe.width,fe.height,1,Ae,pt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,0,fe.width,fe.height,me.depth,Ae,fe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ve,O,fe.width,fe.height,me.depth,0,fe.data,0,0);else ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?Fe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,0,fe.width,fe.height,me.depth,Ae,Ve,fe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ve,O,fe.width,fe.height,me.depth,0,Ae,Ve,fe.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{we&&Ue&&t.texStorage2D(s.TEXTURE_2D,st,O,xe[0].width,xe[0].height);for(let ve=0,mt=xe.length;ve<mt;ve++)fe=xe[ve],A.format!==Ui?Ae!==null?we?Fe&&t.compressedTexSubImage2D(s.TEXTURE_2D,ve,0,0,fe.width,fe.height,Ae,fe.data):t.compressedTexImage2D(s.TEXTURE_2D,ve,O,fe.width,fe.height,0,fe.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?Fe&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,fe.width,fe.height,Ae,Ve,fe.data):t.texImage2D(s.TEXTURE_2D,ve,O,fe.width,fe.height,0,Ae,Ve,fe.data)}else if(A.isDataArrayTexture)if(we){if(Ue&&t.texStorage3D(s.TEXTURE_2D_ARRAY,st,O,me.width,me.height,me.depth),Fe)if(A.layerUpdates.size>0){const ve=n0(me.width,me.height,A.format,A.type);for(const mt of A.layerUpdates){const je=me.data.subarray(mt*ve/me.data.BYTES_PER_ELEMENT,(mt+1)*ve/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,mt,me.width,me.height,1,Ae,Ve,je)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Ae,Ve,me.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,O,me.width,me.height,me.depth,0,Ae,Ve,me.data);else if(A.isData3DTexture)we?(Ue&&t.texStorage3D(s.TEXTURE_3D,st,O,me.width,me.height,me.depth),Fe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Ae,Ve,me.data)):t.texImage3D(s.TEXTURE_3D,0,O,me.width,me.height,me.depth,0,Ae,Ve,me.data);else if(A.isFramebufferTexture){if(Ue)if(we)t.texStorage2D(s.TEXTURE_2D,st,O,me.width,me.height);else{let ve=me.width,mt=me.height;for(let je=0;je<st;je++)t.texImage2D(s.TEXTURE_2D,je,O,ve,mt,0,Ae,Ve,null),ve>>=1,mt>>=1}}else if(A.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){const ve=s.canvas;if(ve.getAttribute("content")!=="drawable"&&ve.setAttribute("content","drawable"),me.hasAttribute("drawable")||me.setAttribute("drawable",""),me.parentNode!==ve){ve.appendChild(me),y.add(A),ve.onpaint=pt=>{const Vt=pt.changedElements;for(const En of y)Vt.includes(En.image)&&(En.needsUpdate=!0)},ve.requestPaint();return}let mt;try{mt=ve.getElementImageDefaultSize(me)}catch(pt){if(pt.name!=="InvalidStateError")throw pt;ve.requestPaint();return}const je=Math.ceil(mt.width),Oe=Math.ceil(mt.height);if(je===0||Oe===0)return;(Ue||N.__width!==je||N.__height!==Oe)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,je,Oe,0,s.RGBA,s.UNSIGNED_BYTE,null),N.__width=je,N.__height=Oe),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,me,{width:je,height:Oe}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(xe.length>0){if(we&&Ue){const ve=lt(xe[0]);t.texStorage2D(s.TEXTURE_2D,st,O,ve.width,ve.height)}for(let ve=0,mt=xe.length;ve<mt;ve++)fe=xe[ve],we?Fe&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,Ae,Ve,fe):t.texImage2D(s.TEXTURE_2D,ve,O,Ae,Ve,fe);A.generateMipmaps=!1}else if(we){if(Ue){const ve=lt(me);t.texStorage2D(s.TEXTURE_2D,st,O,ve.width,ve.height)}Fe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ae,Ve,me)}else t.texImage2D(s.TEXTURE_2D,0,O,Ae,Ve,me);B(A)&&A.mipmapsAutoUpdate===!0&&D(Se),Pe.__version=Ce.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function Bt(N,A,ne){if(A.image.length!==6)return;const Se=Ge(N,A),ge=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+ne);const Ce=r.get(ge);if(ge.version!==Ce.__version||Se===!0){t.activeTexture(s.TEXTURE0+ne);const Pe=Tt.getPrimaries(Tt.workingColorSpace),pe=A.colorSpace===Nr?null:Tt.getPrimaries(A.colorSpace),me=A.colorSpace===Nr||Pe===pe?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);const Ae=A.isCompressedTexture||A.image[0].isCompressedTexture,Ve=A.image[0]&&A.image[0].isDataTexture,O=[];for(let Oe=0;Oe<6;Oe++)!Ae&&!Ve?O[Oe]=P(A.image[Oe],!0,o.maxCubemapSize):O[Oe]=Ve?A.image[Oe].image:A.image[Oe],O[Oe]=it(A,O[Oe]);const fe=O[0],xe=l.convert(A.format,A.colorSpace),we=l.convert(A.type);let Ue=L(A.internalFormat,xe,we,A.normalized,A.colorSpace);const Fe=A.isVideoTexture!==!0,st=Ce.__version===void 0||Se===!0,ve=ge.dataReady;let mt=b(A,fe);Ie(s.TEXTURE_CUBE_MAP,A);let je;if(A.isDepthTexture){if(Ue=x(A.format===tr,A.type),st)if(Fe)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Ue,fe.width,fe.height);else for(let Oe=0;Oe<6;Oe++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Ue,fe.width,fe.height,0,xe,we,null)}else if(Ae){Fe&&st&&t.texStorage2D(s.TEXTURE_CUBE_MAP,mt,Ue,fe.width,fe.height);for(let Oe=0;Oe<6;Oe++){je=O[Oe].mipmaps;for(let pt=0;pt<je.length;pt++){const Vt=je[pt];A.format!==Ui?xe!==null?Fe?ve&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,pt,0,0,Vt.width,Vt.height,xe,Vt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,pt,Ue,Vt.width,Vt.height,0,Vt.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?ve&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,pt,0,0,Vt.width,Vt.height,xe,we,Vt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,pt,Ue,Vt.width,Vt.height,0,xe,we,Vt.data)}}}else{if(je=A.mipmaps,Fe&&st){je.length>0&&mt++;const Oe=lt(O[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,mt,Ue,Oe.width,Oe.height)}for(let Oe=0;Oe<6;Oe++)if(Ve){Fe?ve&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,O[Oe].width,O[Oe].height,xe,we,O[Oe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Ue,O[Oe].width,O[Oe].height,0,xe,we,O[Oe].data);for(let pt=0;pt<je.length;pt++){const En=je[pt].image[Oe].image;Fe?ve&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,pt+1,0,0,En.width,En.height,xe,we,En.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,pt+1,Ue,En.width,En.height,0,xe,we,En.data)}}else{Fe?ve&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,xe,we,O[Oe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Ue,xe,we,O[Oe]);for(let pt=0;pt<je.length;pt++){const Vt=je[pt];Fe?ve&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,pt+1,0,0,xe,we,Vt.image[Oe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,pt+1,Ue,xe,we,Vt.image[Oe])}}}B(A)&&A.mipmapsAutoUpdate===!0&&D(s.TEXTURE_CUBE_MAP),Ce.__version=ge.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function yt(N,A,ne,Se,ge,Ce){const Pe=l.convert(ne.format,ne.colorSpace),pe=l.convert(ne.type),me=L(ne.internalFormat,Pe,pe,ne.normalized,ne.colorSpace),Ae=r.get(A),Ve=r.get(ne);if(Ve.__renderTarget=A,!Ae.__hasExternalTextures){const O=Math.max(1,A.width>>Ce),fe=Math.max(1,A.height>>Ce);ge===s.TEXTURE_3D||ge===s.TEXTURE_2D_ARRAY?t.texImage3D(ge,Ce,me,O,fe,A.depth,0,Pe,pe,null):t.texImage2D(ge,Ce,me,O,fe,0,Pe,pe,null)}t.bindFramebuffer(s.FRAMEBUFFER,N),be(A)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Se,ge,Ve.__webglTexture,0,Ft(A)):(ge===s.TEXTURE_2D||ge>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Se,ge,Ve.__webglTexture,Ce),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Dt(N,A,ne){if(s.bindRenderbuffer(s.RENDERBUFFER,N),A.depthBuffer){const Se=A.depthTexture,ge=Se&&Se.isDepthTexture?Se.type:null,Ce=x(A.stencilBuffer,ge),Pe=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;be(A)?f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ft(A),Ce,A.width,A.height):ne?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ft(A),Ce,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Ce,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Pe,s.RENDERBUFFER,N)}else{const Se=A.textures;for(let ge=0;ge<Se.length;ge++){const Ce=Se[ge],Pe=l.convert(Ce.format,Ce.colorSpace),pe=l.convert(Ce.type),me=L(Ce.internalFormat,Pe,pe,Ce.normalized,Ce.colorSpace);be(A)?f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ft(A),me,A.width,A.height):ne?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ft(A),me,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,me,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Pt(N,A,ne){const Se=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,N),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ge=r.get(A.depthTexture);ge.__renderTarget=A;const Ce=Se?A.depthTexture.image[0]:A.depthTexture.image;(!ge.__webglTexture||Ce.width!==A.width||Ce.height!==A.height)&&(Ce.width=A.width,Ce.height=A.height,A.depthTexture.needsUpdate=!0),Se?_e(A.depthTexture,0):ue(A.depthTexture,0);const Pe=ge.__webglTexture,pe=Ft(A),me=Se?s.TEXTURE_CUBE_MAP_POSITIVE_X+ne:s.TEXTURE_2D,Ae=A.depthTexture.format===tr?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(A.depthTexture.format===ar)be(A)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ae,me,Pe,0,pe):s.framebufferTexture2D(s.FRAMEBUFFER,Ae,me,Pe,0);else if(A.depthTexture.format===tr)be(A)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Ae,me,Pe,0,pe):s.framebufferTexture2D(s.FRAMEBUFFER,Ae,me,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function zt(N){const A=r.get(N),ne=N.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==N.depthTexture){const Se=N.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Se){const ge=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Se.removeEventListener("dispose",ge)};Se.addEventListener("dispose",ge),A.__depthDisposeCallback=ge}A.__boundDepthTexture=Se}if(N.depthTexture&&!A.__autoAllocateDepthBuffer)if(ne)for(let Se=0;Se<6;Se++)Pt(A.__webglFramebuffer[Se],N,Se);else N.texture.mipmaps.length>0?Pt(A.__webglFramebuffer[0],N,0):Pt(A.__webglFramebuffer,N,0);else if(ne){A.__webglDepthbuffer=[];for(let Se=0;Se<6;Se++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[Se]),A.__webglDepthbuffer[Se]===void 0)A.__webglDepthbuffer[Se]=s.createRenderbuffer(),Dt(A.__webglDepthbuffer[Se],N,!1);else{const ge=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ce=A.__webglDepthbuffer[Se];s.bindRenderbuffer(s.RENDERBUFFER,Ce),s.framebufferRenderbuffer(s.FRAMEBUFFER,ge,s.RENDERBUFFER,Ce)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),Dt(A.__webglDepthbuffer,N,!1);else{const ge=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ce=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Ce),s.framebufferRenderbuffer(s.FRAMEBUFFER,ge,s.RENDERBUFFER,Ce)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function an(N,A,ne){const Se=r.get(N);A!==void 0&&yt(Se.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ne!==void 0&&zt(N)}function xn(N){const A=N.texture,ne=r.get(N),Se=r.get(A);N.addEventListener("dispose",te),K(N);const ge=N.textures,Ce=N.isWebGLCubeRenderTarget===!0,Pe=ge.length>1;if(Pe||(Se.__webglTexture===void 0&&(Se.__webglTexture=s.createTexture()),Se.__version=A.version,u.memory.textures++),Ce){ne.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(A.mipmaps.length>0){ne.__webglFramebuffer[pe]=[];for(let me=0;me<A.mipmaps.length;me++)ne.__webglFramebuffer[pe][me]=s.createFramebuffer()}else ne.__webglFramebuffer[pe]=s.createFramebuffer()}else{if(A.mipmaps.length>0){ne.__webglFramebuffer=[];for(let pe=0;pe<A.mipmaps.length;pe++)ne.__webglFramebuffer[pe]=s.createFramebuffer()}else ne.__webglFramebuffer=s.createFramebuffer();if(Pe)for(let pe=0,me=ge.length;pe<me;pe++){const Ae=r.get(ge[pe]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=s.createTexture(),u.memory.textures++)}if(N.samples>0&&be(N)===!1){ne.__webglMultisampledFramebuffer=s.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let pe=0;pe<ge.length;pe++){const me=ge[pe];ne.__webglColorRenderbuffer[pe]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ne.__webglColorRenderbuffer[pe]);const Ae=l.convert(me.format,me.colorSpace),Ve=l.convert(me.type),O=L(me.internalFormat,Ae,Ve,me.normalized,me.colorSpace,N.isXRRenderTarget===!0),fe=Ft(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,fe,O,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pe,s.RENDERBUFFER,ne.__webglColorRenderbuffer[pe])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(ne.__webglDepthRenderbuffer=s.createRenderbuffer(),Dt(ne.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Ce){t.bindTexture(s.TEXTURE_CUBE_MAP,Se.__webglTexture),Ie(s.TEXTURE_CUBE_MAP,A);for(let pe=0;pe<6;pe++)if(A.mipmaps.length>0)for(let me=0;me<A.mipmaps.length;me++)yt(ne.__webglFramebuffer[pe][me],N,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,me);else yt(ne.__webglFramebuffer[pe],N,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);B(A)?D(s.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let pe=0,me=ge.length;pe<me;pe++){const Ae=ge[pe],Ve=r.get(Ae);let O=s.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(O=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(O,Ve.__webglTexture),Ie(O,Ae),yt(ne.__webglFramebuffer,N,Ae,s.COLOR_ATTACHMENT0+pe,O,0),B(Ae)&&D(O)}t.unbindTexture()}else{let pe=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(pe=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(pe,Se.__webglTexture),Ie(pe,A),A.mipmaps.length>0)for(let me=0;me<A.mipmaps.length;me++)yt(ne.__webglFramebuffer[me],N,A,s.COLOR_ATTACHMENT0,pe,me);else yt(ne.__webglFramebuffer,N,A,s.COLOR_ATTACHMENT0,pe,0);B(A)?D(pe):A.mipmaps.length>0&&s.texParameteri(pe,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&zt(N)}function q(N){const A=N.textures;for(let ne=0,Se=A.length;ne<Se;ne++){const ge=A[ne];if(B(ge)&&ge.mipmapsAutoUpdate===!0){const Ce=F(N),Pe=r.get(ge).__webglTexture;t.bindTexture(Ce,Pe),D(Ce),t.unbindTexture()}}}const Sn=[];function kt(N){if(N.samples>0){if(be(N)===!1){const A=N.textures,ne=N.width,Se=N.height;let ge=s.COLOR_BUFFER_BIT;const Ce=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pe=r.get(N),pe=A.length>1;if(pe)for(let Ae=0;Ae<A.length;Ae++)t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ae=0;Ae<A.length;Ae++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ge|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ge|=s.STENCIL_BUFFER_BIT)),pe){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ae]);const Ve=r.get(A[Ae]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ve,0)}s.blitFramebuffer(0,0,ne,Se,0,0,ne,Se,ge,s.NEAREST),h===!0&&(Sn.length=0,Sn.push(s.COLOR_ATTACHMENT0+Ae),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Sn.push(Ce),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Sn))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),pe)for(let Ae=0;Ae<A.length;Ae++){t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ae]);const Ve=r.get(A[Ae]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Pe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.TEXTURE_2D,Ve,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&h){const A=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function Ft(N){return Math.min(o.maxSamples,N.samples)}function be(N){const A=r.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Jt(N){const A=u.render.frame;g.get(N)!==A&&(g.set(N,A),N.update())}function it(N,A){const ne=N.colorSpace,Se=N.format,ge=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||ne!==lc&&ne!==Nr&&(Tt.getTransfer(ne)===Ut?(Se!==Ui||ge!==ri)&&ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Lt("WebGLTextures: Unsupported texture color space:",ne)),A}function lt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(p.width=N.naturalWidth||N.width,p.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(p.width=N.displayWidth,p.height=N.displayHeight):(p.width=N.width,p.height=N.height),p}this.allocateTextureUnit=De,this.resetTextureUnits=z,this.getTextureUnits=I,this.setTextureUnits=J,this.setTexture2D=ue,this.setTexture2DArray=he,this.setTexture3D=Ee,this.setTextureCube=_e,this.rebindTextures=an,this.setupRenderTarget=xn,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=be,this.dispose=ee}function Y2(s,e){function t(r,o=Nr){let l;const u=Tt.getTransfer(o);if(r===ri)return s.UNSIGNED_BYTE;if(r===Df)return s.UNSIGNED_SHORT_4_4_4_4;if(r===If)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Z0)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===J0)return s.UNSIGNED_INT_10F_11F_11F_REV;if(r===Y0)return s.BYTE;if(r===K0)return s.SHORT;if(r===so)return s.UNSIGNED_SHORT;if(r===Lf)return s.INT;if(r===Oi)return s.UNSIGNED_INT;if(r===vi)return s.FLOAT;if(r===ki)return s.HALF_FLOAT;if(r===Q0)return s.ALPHA;if(r===eg)return s.RGB;if(r===Ui)return s.RGBA;if(r===ar)return s.DEPTH_COMPONENT;if(r===tr)return s.DEPTH_STENCIL;if(r===tg)return s.RED;if(r===Uf)return s.RED_INTEGER;if(r===ns)return s.RG;if(r===Ff)return s.RG_INTEGER;if(r===Of)return s.RGBA_INTEGER;if(r===Zl||r===Jl||r===Ql||r===ec)if(u===Ut)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===Zl)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Jl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ql)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ec)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===Zl)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Jl)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ql)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ec)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===jd||r===$d||r===Yd||r===Kd)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===jd)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===$d)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Yd)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Kd)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Zd||r===Jd||r===Qd||r===ef||r===tf||r===ac||r===nf)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===Zd||r===Jd)return u===Ut?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===Qd)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC;if(r===ef)return l.COMPRESSED_R11_EAC;if(r===tf)return l.COMPRESSED_SIGNED_R11_EAC;if(r===ac)return l.COMPRESSED_RG11_EAC;if(r===nf)return l.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===rf||r===sf||r===af||r===of||r===lf||r===cf||r===uf||r===df||r===ff||r===hf||r===pf||r===mf||r===gf||r===_f)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===rf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===sf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===af)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===of)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===lf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===cf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===uf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===df)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===ff)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===hf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===pf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===mf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===gf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===_f)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===vf||r===xf||r===Sf)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===vf)return u===Ut?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===xf)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Sf)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===yf||r===Mf||r===oc||r===Ef)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===yf)return l.COMPRESSED_RED_RGTC1_EXT;if(r===Mf)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===oc)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ef)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ta?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}const K2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Z2=`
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

}`;class J2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const r=new pg(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new ss({vertexShader:K2,fragmentShader:Z2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rs(new xc(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Q2 extends as{constructor(e,t){super();const r=this;let o=null,l=1,u=null,f="local-floor",h=1,p=null,g=null,y=null,_=null,M=null,E=null;const T=typeof XRWebGLBinding<"u",v=new J2,S={},P=t.getContextAttributes();let B=null,D=null;const F=[],L=[],x=new bt;let b=null,K=null;const k=new _i;k.viewport=new rn;const Z=new _i;Z.viewport=new rn;const te=[k,Z],V=new o1;let se=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ue=F[W];return ue===void 0&&(ue=new gd,F[W]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(W){let ue=F[W];return ue===void 0&&(ue=new gd,F[W]=ue),ue.getGripSpace()},this.getHand=function(W){let ue=F[W];return ue===void 0&&(ue=new gd,F[W]=ue),ue.getHandSpace()};function de(W){const ue=L.indexOf(W.inputSource);if(ue===-1)return;const he=F[ue];he!==void 0&&(he.update(W.inputSource,W.frame,p||u),he.dispatchEvent({type:W.type,data:W.inputSource}))}function X(){o.removeEventListener("select",de),o.removeEventListener("selectstart",de),o.removeEventListener("selectend",de),o.removeEventListener("squeeze",de),o.removeEventListener("squeezestart",de),o.removeEventListener("squeezeend",de),o.removeEventListener("end",X),o.removeEventListener("inputsourceschange",$);for(let W=0;W<F.length;W++){const ue=L[W];ue!==null&&(L[W]=null,F[W].disconnect(ue))}se=null,ee=null,v.reset();for(const W in S)delete S[W];if(e.setRenderTarget(B),M=null,_=null,y=null,o=null,D=null,De.stop(),r.isPresenting=!1,e.setPixelRatio(b),e.setSize(x.width,x.height,!1),K!==null){const W=K.camera;W.fov=K.fov,W.zoom=K.zoom,W.updateProjectionMatrix(),K=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){l=W,r.isPresenting===!0&&ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){f=W,r.isPresenting===!0&&ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||u},this.setReferenceSpace=function(W){p=W},this.getBaseLayer=function(){return _!==null?_:M},this.getBinding=function(){return y===null&&T&&(y=new XRWebGLBinding(o,t)),y},this.getFrame=function(){return E},this.getSession=function(){return o},this.setSession=async function(W){if(o=W,o!==null){if(B=e.getRenderTarget(),o.addEventListener("select",de),o.addEventListener("selectstart",de),o.addEventListener("selectend",de),o.addEventListener("squeeze",de),o.addEventListener("squeezestart",de),o.addEventListener("squeezeend",de),o.addEventListener("end",X),o.addEventListener("inputsourceschange",$),P.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(x),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,Ee=null,_e=null;P.depth&&(_e=P.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=P.stencil?tr:ar,Ee=P.stencil?ta:Oi);const He={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:l};y=this.getBinding(),_=y.createProjectionLayer(He),o.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),D=new Fi(_.textureWidth,_.textureHeight,{format:Ui,type:ri,depthTexture:new na(_.textureWidth,_.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:P.stencil,colorSpace:e.outputColorSpace,samples:P.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{const he={antialias:P.antialias,alpha:!0,depth:P.depth,stencil:P.stencil,framebufferScaleFactor:l};M=new XRWebGLLayer(o,t,he),o.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),D=new Fi(M.framebufferWidth,M.framebufferHeight,{format:Ui,type:ri,colorSpace:e.outputColorSpace,stencilBuffer:P.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1,storeMultisampledDepthBuffer:M.ignoreDepthValues===!1,storeMultisampledStencilBuffer:M.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(h),p=null,u=await o.requestReferenceSpace(f),De.setContext(o),De.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function $(W){for(let ue=0;ue<W.removed.length;ue++){const he=W.removed[ue],Ee=L.indexOf(he);Ee>=0&&(L[Ee]=null,F[Ee].disconnect(he))}for(let ue=0;ue<W.added.length;ue++){const he=W.added[ue];let Ee=L.indexOf(he);if(Ee===-1){for(let He=0;He<F.length;He++)if(He>=L.length){L.push(he),Ee=He;break}else if(L[He]===null){L[He]=he,Ee=He;break}if(Ee===-1)break}const _e=F[Ee];_e&&_e.connect(he)}}function Y(W,ue){ue===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ue.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(o===null)return;let ue=W.near,he=W.far;v.texture!==null&&(v.depthNear>0&&(ue=v.depthNear),v.depthFar>0&&(he=v.depthFar)),V.near=Z.near=k.near=ue,V.far=Z.far=k.far=he,(se!==V.near||ee!==V.far)&&(o.updateRenderState({depthNear:V.near,depthFar:V.far}),se=V.near,ee=V.far),V.layers.mask=W.layers.mask|6,k.layers.mask=V.layers.mask&-5,Z.layers.mask=V.layers.mask&-3;const Ee=W.parent,_e=V.cameras;Y(V,Ee);for(let He=0;He<_e.length;He++)Y(_e[He],Ee);V.projectionMatrix.copy(k.projectionMatrix),V.projectionMatrixInverse.copy(k.projectionMatrixInverse),K===null&&W.isPerspectiveCamera&&(K={camera:W,fov:W.fov,zoom:W.zoom}),z(W,V,Ee)};function z(W,ue,he){he===null?W.matrix.copy(ue.matrixWorld):(W.matrix.copy(he.matrixWorld),W.matrix.invert(),W.matrix.multiply(ue.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ue.projectionMatrix),W.projectionMatrixInverse.copy(ue.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Tf*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(_===null&&M===null))return h},this.setFoveation=function(W){h=W,_!==null&&(_.fixedFoveation=W),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=W)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(V)},this.getCameraTexture=function(W){return S[W]};let I=null;function J(W,ue){if(g=ue.getViewerPose(p||u),E=ue,g!==null){const he=g.views;M!==null&&(e.setRenderTargetFramebuffer(D,M.framebuffer),e.setRenderTarget(D));let Ee=!1;he.length!==V.cameras.length&&(V.cameras.length=0,Ee=!0);for(let Xe=0;Xe<he.length;Xe++){const Ie=he[Xe];let Ge=null;if(M!==null)Ge=M.getViewport(Ie);else{const ct=y.getViewSubImage(_,Ie);Ge=ct.viewport,Xe===0&&(e.setRenderTargetTextures(D,ct.colorTexture,ct.depthStencilTexture),e.setRenderTarget(D))}let Ze=te[Xe];Ze===void 0&&(Ze=new _i,Ze.layers.enable(Xe),Ze.viewport=new rn,te[Xe]=Ze),Ze.matrix.fromArray(Ie.transform.matrix),Ze.matrix.decompose(Ze.position,Ze.quaternion,Ze.scale),Ze.projectionMatrix.fromArray(Ie.projectionMatrix),Ze.projectionMatrixInverse.copy(Ze.projectionMatrix).invert(),Ze.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),Xe===0&&(V.matrix.copy(Ze.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),Ee===!0&&V.cameras.push(Ze)}const _e=o.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&T){y=r.getBinding();const Xe=y.getDepthInformation(he[0]);Xe&&Xe.isValid&&Xe.texture&&v.init(Xe,o.renderState)}if(_e&&_e.includes("camera-access")&&T){e.state.unbindTexture(),y=r.getBinding();for(let Xe=0;Xe<he.length;Xe++){const Ie=he[Xe].camera;if(Ie){let Ge=S[Ie];Ge||(Ge=new pg,S[Ie]=Ge);const Ze=y.getCameraImage(Ie);Ge.sourceTexture=Ze}}}}for(let he=0;he<F.length;he++){const Ee=L[he],_e=F[he];Ee!==null&&_e!==void 0&&_e.update(Ee,ue,p||u)}I&&I(W,ue),ue.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ue}),E=null}const De=new _g;De.setAnimationLoop(J),this.setAnimationLoop=function(W){I=W},this.dispose=function(){}}}const e3=new Zt,Cg=new gt;Cg.set(-1,0,0,0,1,0,0,0,1);function t3(s,e){function t(v,S){v.matrixAutoUpdate===!0&&v.updateMatrix(),S.value.copy(v.matrix)}function r(v,S){S.color.getRGB(v.fogColor.value,mg(s)),S.isFog?(v.fogNear.value=S.near,v.fogFar.value=S.far):S.isFogExp2&&(v.fogDensity.value=S.density)}function o(v,S,P,B,D){S.isNodeMaterial?S.uniformsNeedUpdate=!1:S.isMeshBasicMaterial?l(v,S):S.isMeshLambertMaterial?(l(v,S),S.envMap&&(v.envMapIntensity.value=S.envMapIntensity)):S.isMeshToonMaterial?(l(v,S),y(v,S)):S.isMeshPhongMaterial?(l(v,S),g(v,S),S.envMap&&(v.envMapIntensity.value=S.envMapIntensity)):S.isMeshStandardMaterial?(l(v,S),_(v,S),S.isMeshPhysicalMaterial&&M(v,S,D)):S.isMeshMatcapMaterial?(l(v,S),E(v,S)):S.isMeshDepthMaterial?l(v,S):S.isMeshDistanceMaterial?(l(v,S),T(v,S)):S.isMeshNormalMaterial?l(v,S):S.isLineBasicMaterial?(u(v,S),S.isLineDashedMaterial&&f(v,S)):S.isPointsMaterial?h(v,S,P,B):S.isSpriteMaterial?p(v,S):S.isShadowMaterial?(v.color.value.copy(S.color),v.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function l(v,S){v.opacity.value=S.opacity,S.color&&v.diffuse.value.copy(S.color),S.emissive&&v.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(v.map.value=S.map,t(S.map,v.mapTransform)),S.alphaMap&&(v.alphaMap.value=S.alphaMap,t(S.alphaMap,v.alphaMapTransform)),S.bumpMap&&(v.bumpMap.value=S.bumpMap,t(S.bumpMap,v.bumpMapTransform),v.bumpScale.value=S.bumpScale,S.side===Vn&&(v.bumpScale.value*=-1)),S.normalMap&&(v.normalMap.value=S.normalMap,t(S.normalMap,v.normalMapTransform),v.normalScale.value.copy(S.normalScale),S.side===Vn&&v.normalScale.value.negate()),S.displacementMap&&(v.displacementMap.value=S.displacementMap,t(S.displacementMap,v.displacementMapTransform),v.displacementScale.value=S.displacementScale,v.displacementBias.value=S.displacementBias),S.emissiveMap&&(v.emissiveMap.value=S.emissiveMap,t(S.emissiveMap,v.emissiveMapTransform)),S.specularMap&&(v.specularMap.value=S.specularMap,t(S.specularMap,v.specularMapTransform)),S.alphaTest>0&&(v.alphaTest.value=S.alphaTest);const P=e.get(S),B=P.envMap,D=P.envMapRotation;B&&(v.envMap.value=B,v.envMapRotation.value.setFromMatrix4(e3.makeRotationFromEuler(D)).transpose(),B.isCubeTexture&&B.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Cg),v.reflectivity.value=S.reflectivity,v.ior.value=S.ior,v.refractionRatio.value=S.refractionRatio),S.lightMap&&(v.lightMap.value=S.lightMap,v.lightMapIntensity.value=S.lightMapIntensity,t(S.lightMap,v.lightMapTransform)),S.aoMap&&(v.aoMap.value=S.aoMap,v.aoMapIntensity.value=S.aoMapIntensity,t(S.aoMap,v.aoMapTransform))}function u(v,S){v.diffuse.value.copy(S.color),v.opacity.value=S.opacity,S.map&&(v.map.value=S.map,t(S.map,v.mapTransform))}function f(v,S){v.dashSize.value=S.dashSize,v.totalSize.value=S.dashSize+S.gapSize,v.scale.value=S.scale}function h(v,S,P,B){v.diffuse.value.copy(S.color),v.opacity.value=S.opacity,v.size.value=S.size*P,v.scale.value=B*.5,S.map&&(v.map.value=S.map,t(S.map,v.uvTransform)),S.alphaMap&&(v.alphaMap.value=S.alphaMap,t(S.alphaMap,v.alphaMapTransform)),S.alphaTest>0&&(v.alphaTest.value=S.alphaTest)}function p(v,S){v.diffuse.value.copy(S.color),v.opacity.value=S.opacity,v.rotation.value=S.rotation,S.map&&(v.map.value=S.map,t(S.map,v.mapTransform)),S.alphaMap&&(v.alphaMap.value=S.alphaMap,t(S.alphaMap,v.alphaMapTransform)),S.alphaTest>0&&(v.alphaTest.value=S.alphaTest)}function g(v,S){v.specular.value.copy(S.specular),v.shininess.value=Math.max(S.shininess,1e-4)}function y(v,S){S.gradientMap&&(v.gradientMap.value=S.gradientMap)}function _(v,S){v.metalness.value=S.metalness,S.metalnessMap&&(v.metalnessMap.value=S.metalnessMap,t(S.metalnessMap,v.metalnessMapTransform)),v.roughness.value=S.roughness,S.roughnessMap&&(v.roughnessMap.value=S.roughnessMap,t(S.roughnessMap,v.roughnessMapTransform)),S.envMap&&(v.envMapIntensity.value=S.envMapIntensity)}function M(v,S,P){v.ior.value=S.ior,S.diffuseRoughness>0&&(v.diffuseRoughness.value=S.diffuseRoughness,S.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=S.diffuseRoughnessMap,t(S.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),S.sheen>0&&(v.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),v.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(v.sheenColorMap.value=S.sheenColorMap,t(S.sheenColorMap,v.sheenColorMapTransform)),S.sheenRoughnessMap&&(v.sheenRoughnessMap.value=S.sheenRoughnessMap,t(S.sheenRoughnessMap,v.sheenRoughnessMapTransform))),S.clearcoat>0&&(v.clearcoat.value=S.clearcoat,v.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(v.clearcoatMap.value=S.clearcoatMap,t(S.clearcoatMap,v.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,t(S.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(v.clearcoatNormalMap.value=S.clearcoatNormalMap,t(S.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===Vn&&v.clearcoatNormalScale.value.negate())),S.dispersion>0&&(v.dispersion.value=S.dispersion),S.retroreflectivity>0&&(v.retroreflectivity.value=S.retroreflectivity),S.iridescence>0&&(v.iridescence.value=S.iridescence,v.iridescenceIOR.value=S.iridescenceIOR,v.iridescenceThicknessMinimum.value=S.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=S.iridescenceThicknessMaximum,S.iridescenceMap&&(v.iridescenceMap.value=S.iridescenceMap,t(S.iridescenceMap,v.iridescenceMapTransform)),S.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=S.iridescenceThicknessMap,t(S.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),S.transmission>0&&(v.transmission.value=S.transmission,v.transmissionSamplerMap.value=P.texture,v.transmissionSamplerSize.value.set(P.width,P.height),S.transmissionMap&&(v.transmissionMap.value=S.transmissionMap,t(S.transmissionMap,v.transmissionMapTransform)),v.thickness.value=S.thickness,S.thicknessMap&&(v.thicknessMap.value=S.thicknessMap,t(S.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=S.attenuationDistance,v.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(v.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(v.anisotropyMap.value=S.anisotropyMap,t(S.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=S.specularIntensity,v.specularColor.value.copy(S.specularColor),S.specularColorMap&&(v.specularColorMap.value=S.specularColorMap,t(S.specularColorMap,v.specularColorMapTransform)),S.specularIntensityMap&&(v.specularIntensityMap.value=S.specularIntensityMap,t(S.specularIntensityMap,v.specularIntensityMapTransform))}function E(v,S){S.matcap&&(v.matcap.value=S.matcap)}function T(v,S){const P=e.get(S).light;v.referencePosition.value.setFromMatrixPosition(P.matrixWorld),v.nearDistance.value=P.shadow.camera.near,v.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function n3(s,e,t,r){let o={},l={};function u(P,B){const D=B.program;r.uniformBlockBinding(P,D,o[P.id])}function f(P,B){let D=o[P.id];D===void 0&&(E(P),D=h(P),o[P.id]=D,P.addEventListener("dispose",v));const F=B.program;r.updateUBOMapping(P,F);const L=e.render.frame;l[P.id]!==L&&(p(P),l[P.id]=L)}function h(P){const B=s.createBuffer(),D=P.__size,F=P.usage;return s.bindBuffer(s.UNIFORM_BUFFER,B),s.bufferData(s.UNIFORM_BUFFER,D,F),s.bindBuffer(s.UNIFORM_BUFFER,null),B}function p(P){const B=o[P.id],D=P.uniforms,F=P.__cache;s.bindBuffer(s.UNIFORM_BUFFER,B);for(let L=0,x=D.length;L<x;L++){const b=D[L];if(Array.isArray(b))for(let K=0,k=b.length;K<k;K++)g(b[K],L,K,F);else g(b,L,0,F)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function g(P,B,D,F){if(_(P,B,D,F)===!0){const L=P.__offset,x=P.value;if(Array.isArray(x)){let b=0;for(let K=0;K<x.length;K++){const k=x[K],Z=T(k,!0);y(k,P.__data,b),b+=Z.storage/Float32Array.BYTES_PER_ELEMENT}}else y(x,P.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,L,P.__data)}}function y(P,B,D){typeof P=="number"||typeof P=="boolean"?B[D]=P:P.isMatrix3?(B[D]=P.elements[0],B[D+1]=P.elements[1],B[D+2]=P.elements[2],B[D+3]=0,B[D+4]=P.elements[3],B[D+5]=P.elements[4],B[D+6]=P.elements[5],B[D+7]=0,B[D+8]=P.elements[6],B[D+9]=P.elements[7],B[D+10]=P.elements[8],B[D+11]=0):ArrayBuffer.isView(P)?B.set(P.subarray(0,B.length-D),D):P.toArray(B,D)}function _(P,B,D,F){const L=P.value,x=B+"_"+D;if(Array.isArray(L)){F[x]===void 0&&(F[x]=[]);const b=F[x];let K=!1;for(let k=0;k<L.length;k++)M(L[k],b,k)===!0&&(K=!0);return K}return M(L,F,x)}function M(P,B,D){if(B[D]===void 0)return typeof P=="number"||typeof P=="boolean"?B[D]=P:ArrayBuffer.isView(P)?B[D]=P.slice():B[D]=P.clone(),!0;{const F=B[D];if(typeof P=="number"||typeof P=="boolean"){if(F!==P)return B[D]=P,!0}else{if(ArrayBuffer.isView(P))return!0;if(F.equals(P)===!1)return F.copy(P),!0}}return!1}function E(P){const B=P.uniforms;let D=0;const F=16;for(let x=0,b=B.length;x<b;x++){const K=Array.isArray(B[x])?B[x]:[B[x]];for(let k=0,Z=K.length;k<Z;k++){const te=K[k],V=Array.isArray(te.value)?te.value:[te.value],se=Array.isArray(B[x])||Array.isArray(te.value);let ee=D;for(let X=0,$=V.length;X<$;X++){const Y=V[X],z=T(Y,se),I=D%F,J=I%z.boundary,De=I+J;D+=J,De!==0&&F-De<z.storage&&(D+=F-De),X===0&&(ee=D),D+=z.storage}const de=te.type==="int"?Int32Array:te.type==="uint"?Uint32Array:Float32Array;te.__data=new de((D-ee)/Float32Array.BYTES_PER_ELEMENT),te.__offset=ee}}const L=D%F;return L>0&&(D+=F-L),P.__size=D,P.__cache={},this}function T(P,B){const D={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(D.boundary=4,D.storage=4):P.isVector2?(D.boundary=8,D.storage=8):P.isVector3||P.isColor?(D.boundary=16,D.storage=12):P.isVector4?(D.boundary=16,D.storage=16):P.isMatrix3?(D.boundary=16,D.storage=48):P.isMatrix4?(D.boundary=16,D.storage=64):P.isTexture?ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(P)?(D.boundary=16,D.storage=P.byteLength):ht("WebGLRenderer: Unsupported uniform value type.",P),B===!0&&(D.boundary=16,D.storage=Math.ceil(D.storage/16)*16),D}function v(P){const B=P.target;B.removeEventListener("dispose",v),s.deleteBuffer(o[B.id]),delete o[B.id],delete l[B.id]}function S(){for(const P in o)s.deleteBuffer(o[P]);o={},l={}}return{bind:u,update:f,dispose:S}}const i3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Di=null;function r3(){return Di===null&&(Di=new $x(i3,16,16,ns,ki),Di.name="DFG_LUT",Di.minFilter=Gn,Di.magFilter=Gn,Di.wrapS=nr,Di.wrapT=nr,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}class s3{constructor(e={}){const{canvas:t=xx(),context:r=null,depth:o=!0,stencil:l=!1,alpha:u=!1,antialias:f=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:p=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:y=!1,reversedDepthBuffer:_=!1,outputBufferType:M=ri}=e;this.isWebGLRenderer=!0;let E;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=r.getContextAttributes().alpha}else E=u;const T=M,v=new Set([Of,Ff,Uf]),S=new Set([ri,Oi,so,ta,Df,If]),P=new Uint32Array(4),B=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]};let F=null,L=null;const x=[],b=[];let K=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const k=this;let Z=!1,te=null,V=null,se=null,ee=null;this._outputColorSpace=ii;let de=0,X=0,$=null,Y=-1,z=null;const I=new rn,J=new rn;let De=null;const W=new Ct(0);let ue=0,he=t.width,Ee=t.height,_e=1,He=null,ut=null;const Xe=new rn(0,0,he,Ee),Ie=new rn(0,0,he,Ee);let Ge=!1;const Ze=new fc,ct=new Hf;let dt=!1,Bt=!1;const yt=new Zt,Dt=new le,Pt=new rn,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let an=!1;function xn(){return $===null?_e:1}let q=r;function Sn(R,H){return t.getContext(R,H)}let kt,Ft,be,Jt,it,lt,N,A,ne,Se,ge,Ce,Pe,pe,me,Ae,Ve,O,fe,xe,we,Ue,Fe;try{const R={alpha:!0,depth:o,stencil:l,antialias:f,premultipliedAlpha:h,preserveDrawingBuffer:p,powerPreference:g,failIfMajorPerformanceCaveat:y};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Nf}`),t.addEventListener("webglcontextlost",mt,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),q===null){const H="webgl2";if(q=Sn(H,R),q===null)throw Sn(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(R){throw t.removeEventListener("webglcontextlost",mt,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),Lt("WebGLRenderer: "+R.message),R}function st(){kt=new lM(q),kt.init(),we=new Y2(q,kt),Ft=new Zy(q,kt,e,we),be=new j2(q,kt),Ft.reversedDepthBuffer&&_&&be.buffers.depth.setReversed(!0),V=q.createFramebuffer(),se=q.createFramebuffer(),ee=q.createFramebuffer(),Jt=new dM(q),it=new D2,lt=new $2(q,kt,be,it,Ft,we,Jt),N=new oM(k),A=new c1(q),Ue=new Yy(q,A),ne=new cM(q,A,Jt,Ue),Se=new hM(q,ne,A,Ue,Jt),O=new fM(q,Ft,lt),me=new Jy(it),ge=new L2(k,N,kt,Ft,Ue,me),Ce=new t3(k,it),Pe=new U2,pe=new H2(kt),Ve=new $y(k,N,be,Se,E,h),Ae=new q2(k,Se,Ft),Fe=new n3(q,Jt,Ft,be),fe=new Ky(q,kt,Jt),xe=new uM(q,kt,Jt),Jt.programs=ge.programs,k.capabilities=Ft,k.extensions=kt,k.properties=it,k.renderLists=Pe,k.shadowMap=Ae,k.state=be,k.info=Jt}T!==ri&&(K=new mM(T,t.width,t.height,f,o,l));const ve=new Q2(k,q);this.xr=ve,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const R=kt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=kt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(R){R===void 0||R===_e||(_e=R,this.setSize(he,Ee,!1))},this.getSize=function(R){return R.set(he,Ee)},this.setSize=function(R,H,ae=!0){if(ve.isPresenting){ht("WebGLRenderer: Can't change size while VR device is presenting.");return}he=R,Ee=H,t.width=Math.floor(R*_e),t.height=Math.floor(H*_e),ae===!0&&(t.style.width=R+"px",t.style.height=H+"px"),K!==null&&K.setSize(t.width,t.height),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(he*_e,Ee*_e).floor()},this.setDrawingBufferSize=function(R,H,ae){he=R,Ee=H,_e=ae,t.width=Math.floor(R*ae),t.height=Math.floor(H*ae),K!==null&&K.setSize(t.width,t.height),this.setViewport(0,0,R,H)},this.setEffects=function(R){if(T===ri){Lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let H=0;H<R.length;H++)if(R[H].isOutputPass===!0){ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}K.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(I)},this.getViewport=function(R){return R.copy(Xe)},this.setViewport=function(R,H,ae,ie){R.isVector4?Xe.set(R.x,R.y,R.z,R.w):Xe.set(R,H,ae,ie),be.viewport(I.copy(Xe).multiplyScalar(xn()).round())},this.getScissor=function(R){return R.copy(Ie)},this.setScissor=function(R,H,ae,ie){R.isVector4?Ie.set(R.x,R.y,R.z,R.w):Ie.set(R,H,ae,ie),be.scissor(J.copy(Ie).multiplyScalar(xn()).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(R){be.setScissorTest(Ge=R)},this.setOpaqueSort=function(R){He=R},this.setTransparentSort=function(R){ut=R},this.getClearColor=function(R){return R.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor(...arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha(...arguments)},this.clear=function(R=!0,H=!0,ae=!0){let ie=0;if(R){let Q=!1;if($!==null){const Ne=$.texture.format;Q=v.has(Ne)}if(Q){const Ne=$.texture.type,$e=S.has(Ne),Le=Ve.getClearColor(),ke=Ve.getClearAlpha(),nt=Le.r,rt=Le.g,_t=Le.b;$e?(P[0]=nt,P[1]=rt,P[2]=_t,P[3]=ke,q.clearBufferuiv(q.COLOR,0,P)):(B[0]=nt,B[1]=rt,B[2]=_t,B[3]=ke,q.clearBufferiv(q.COLOR,0,B))}else ie|=q.COLOR_BUFFER_BIT}H&&(ie|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(ie|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&q.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),te=R},this.dispose=function(){t.removeEventListener("webglcontextlost",mt,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),K!==null&&K.dispose(),Ve.dispose(),Pe.dispose(),pe.dispose(),lt.dispose(),it.dispose(),N.dispose(),Se.dispose(),ne.dispose(),Ue.dispose(),Fe.dispose(),ge.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",uo),ve.removeEventListener("sessionend",Ei),Ti.stop()};function mt(R){R.preventDefault(),Rm("WebGLRenderer: Context Lost."),Z=!0}function je(){Rm("WebGLRenderer: Context Restored."),Z=!1;const R=Jt.autoReset,H=Ae.enabled,ae=Ae.autoUpdate,ie=Ae.needsUpdate,Q=Ae.type;st(),Jt.autoReset=R,Ae.enabled=H,Ae.autoUpdate=ae,Ae.needsUpdate=ie,Ae.type=Q}function Oe(R){Lt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function pt(R){const H=R.target;H.removeEventListener("dispose",pt),Vt(H)}function Vt(R){En(R),it.remove(R)}function En(R){const H=it.get(R).programs;H!==void 0&&(H.forEach(function(ae){ge.releaseProgram(ae)}),(R.isShaderMaterial||R.isNodeMaterial)&&ge.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,ae,ie,Q,Ne){H===null&&(H=zt);const $e=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Le=fa(R,H,ae,ie,Q);be.setMaterial(ie,$e);let ke=ae.index,nt=1;if(ie.wireframe===!0){if(ke=ne.getWireframeAttribute(ae),ke===void 0)return;nt=2}const rt=ae.drawRange,_t=ae.attributes.position;let Je=rt.start*nt,vt=(rt.start+rt.count)*nt;Ne!==null&&(Je=Math.max(Je,Ne.start*nt),vt=Math.min(vt,(Ne.start+Ne.count)*nt)),ke!==null?(Je=Math.max(Je,0),vt=Math.min(vt,ke.count)):_t!=null&&(Je=Math.max(Je,0),vt=Math.min(vt,_t.count));const Ht=vt-Je;if(Ht<0||Ht===1/0)return;Ue.setup(Q,ie,Le,ae,ke);let It,Nt=fe;if(ke!==null&&(It=A.get(ke),Nt=xe,Nt.setIndex(It)),Q.isMesh)ie.wireframe===!0?(be.setLineWidth(ie.wireframeLinewidth*xn()),Nt.setMode(q.LINES)):Nt.setMode(q.TRIANGLES);else if(Q.isLine){let Qt=ie.linewidth;Qt===void 0&&(Qt=1),be.setLineWidth(Qt*xn()),Q.isLineSegments?Nt.setMode(q.LINES):Q.isLineLoop?Nt.setMode(q.LINE_LOOP):Nt.setMode(q.LINE_STRIP)}else Q.isPoints?Nt.setMode(q.POINTS):Q.isSprite&&Nt.setMode(q.TRIANGLES);if(Q.isBatchedMesh)if(kt.get("WEBGL_multi_draw"))Nt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const Qt=Q._multiDrawStarts,Ye=Q._multiDrawCounts,cn=Q._multiDrawCount,et=ke?A.get(ke).bytesPerElement:1,wi=it.get(ie).currentProgram.getUniforms();for(let un=0;un<cn;un++)wi.setValue(q,"_gl_DrawID",un),Nt.render(Qt[un]/et,Ye[un])}else if(Q.isInstancedMesh)Nt.renderInstances(Je,Ht,Q.count);else if(ae.isInstancedBufferGeometry){const Qt=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Ye=Math.min(ae.instanceCount,Qt);Nt.renderInstances(Je,Ht,Ye)}else Nt.render(Je,Ht)};function os(R,H,ae,ie){te!==null&&R.isNodeMaterial&&te.setObject(ie,R),dt===!0&&me.setState(R,ae,!1),R.transparent===!0&&R.side===er&&R.forceSinglePass===!1?(R.side=Vn,R.needsUpdate=!0,Ur(R,H,ie),R.side=es,R.needsUpdate=!0,Ur(R,H,ie),R.side=er):Ur(R,H,ie)}this.compile=function(R,H,ae=null){ae===null&&(ae=R),te!==null&&te.renderStart(R,H,ae),L=pe.get(ae),L.init(H),b.push(L),ae.traverseVisible(function(Q){Q.isLight&&Q.layers.test(H.layers)&&(L.pushLight(Q),Q.castShadow&&L.pushShadow(Q))}),R!==ae&&R.traverseVisible(function(Q){Q.isLight&&Q.layers.test(H.layers)&&(L.pushLight(Q),Q.castShadow&&L.pushShadow(Q))}),L.setupLights(),te!==null&&te.updateLights(L.state.lightsArray),Bt=this.localClippingEnabled,dt=me.init(this.clippingPlanes,Bt),dt===!0&&me.setGlobalState(this.clippingPlanes,H),te!==null&&Ae.render(L.state.shadowsArray,ae,H);const ie=new Set;return R.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const Ne=Q.material;if(Ne)if(Array.isArray(Ne))for(let $e=0;$e<Ne.length;$e++){const Le=Ne[$e];os(Le,ae,H,Q),ie.add(Le)}else os(Ne,ae,H,Q),ie.add(Ne)}),L=b.pop(),te!==null&&te.renderEnd(),ie},this.compileAsync=function(R,H,ae=null){const ie=this.compile(R,H,ae);return new Promise(Q=>{function Ne(){if(ie.forEach(function($e){const ke=it.get($e).currentProgram;(ke===void 0||ke.isReady())&&ie.delete($e)}),ie.size===0){Q(R);return}setTimeout(Ne,10)}kt.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let la=null;function Mc(R){la&&la(R)}function uo(){Ti.stop()}function Ei(){Ti.start()}const Ti=new _g;Ti.setAnimationLoop(Mc),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(R){la=R,ve.setAnimationLoop(R),R===null?Ti.stop():Ti.start()},ve.addEventListener("sessionstart",uo),ve.addEventListener("sessionend",Ei),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){Lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Z===!0)return;te!==null&&te.renderStart(R,H);const ae=ve.enabled===!0&&ve.isPresenting===!0,ie=K!==null&&($===null||ae)&&K.begin(k,$);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(K===null||K.isCompositing()===!1)&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(H),H=ve.getCamera()),R.isScene===!0&&R.onBeforeRender(k,R,H,$),L=pe.get(R,b.length),L.init(H),L.state.textureUnits=lt.getTextureUnits(),b.push(L),yt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?ct.setFromArrayCamera(H):Ze.setFromProjectionMatrix(yt,xi,H.reversedDepth),Bt=this.localClippingEnabled,dt=me.init(this.clippingPlanes,Bt),F=Pe.get(R,x.length),F.init(),x.push(F),this.info.render.frame++,ve.enabled===!0&&ve.isPresenting===!0){const $e=k.xr.getDepthSensingMesh();$e!==null&&ls($e,H,-1/0,k.sortObjects)}ls(R,H,0,k.sortObjects),F.finish(),te!==null&&te.updateLights(L.state.lightsArray),k.sortObjects===!0&&F.sort(He,ut),an=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,an&&Ve.addToRenderList(F,R),this.info.autoReset===!0&&this.info.reset(),dt===!0&&me.beginShadows();const Q=L.state.shadowsArray;if(Ae.render(Q,R,H),dt===!0&&me.endShadows(),(ie&&K.hasRenderPass())===!1){const $e=F.opaque,Le=F.transmissive;if(L.setupLights(),H.isArrayCamera){const ke=H.cameras;if(Le.length>0)for(let nt=0,rt=ke.length;nt<rt;nt++){const _t=ke[nt];ca($e,Le,R,_t)}an&&Ve.render(R);for(let nt=0,rt=ke.length;nt<rt;nt++){const _t=ke[nt];fo(F,R,_t,_t.viewport)}}else Le.length>0&&ca($e,Le,R,H),an&&Ve.render(R),fo(F,R,H)}$!==null&&X===0&&(lt.updateMultisampleRenderTarget($),lt.updateRenderTargetMipmap($)),ie&&K.end(k),R.isScene===!0&&R.onAfterRender(k,R,H),Ue.resetDefaultState(),Y=-1,z=null,b.pop(),b.length>0?(L=b[b.length-1],lt.setTextureUnits(L.state.textureUnits),dt===!0&&me.setGlobalState(k.clippingPlanes,L.state.camera)):L=null,x.pop(),x.length>0?F=x[x.length-1]:F=null,te!==null&&te.renderEnd()};function ls(R,H,ae,ie){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)ae=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)L.pushLight(R),R.castShadow&&L.pushShadow(R);else if(R.isSprite){const $e=H.isArrayCamera?ct:Ze;if(!R.frustumCulled||R.intersectsFrustum($e)){ie&&Pt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(yt);const Le=Se.update(R),ke=R.material;ke.visible&&F.push(R,Le,ke,ae,Pt.z,null,H)}}else if(R.isMesh||R.isLine||R.isPoints){const $e=H.isArrayCamera?ct:Ze;if(!R.frustumCulled||R.intersectsFrustum($e)){const Le=Se.update(R),ke=R.material;if(ie&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Pt.copy(R.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),Pt.copy(Le.boundingSphere.center)),Pt.applyMatrix4(R.matrixWorld).applyMatrix4(yt)),Array.isArray(ke)){const nt=Le.groups;for(let rt=0,_t=nt.length;rt<_t;rt++){const Je=nt[rt],vt=ke[Je.materialIndex];vt&&vt.visible&&F.push(R,Le,vt,ae,Pt.z,Je,H)}}else ke.visible&&F.push(R,Le,ke,ae,Pt.z,null,H)}}}const Ne=R.children;for(let $e=0,Le=Ne.length;$e<Le;$e++)ls(Ne[$e],H,ae,ie)}function fo(R,H,ae,ie){const{opaque:Q,transmissive:Ne,transparent:$e}=R;L.setupLightsView(ae),dt===!0&&me.setGlobalState(k.clippingPlanes,ae),ie&&be.viewport(I.copy(ie)),Q.length>0&&Ir(Q,H,ae),Ne.length>0&&Ir(Ne,H,ae),$e.length>0&&Ir($e,H,ae),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function ca(R,H,ae,ie){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[ie.id]===void 0){const Je=kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[ie.id]=new Fi(1,1,{generateMipmaps:!0,type:Je?ki:ri,minFilter:ea,samples:Math.max(4,Ft.samples),stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Tt.workingColorSpace})}const Ne=L.state.transmissionRenderTarget[ie.id],$e=ie.viewport||I;Ne.setSize($e.z*k.transmissionResolutionScale,$e.w*k.transmissionResolutionScale);const Le=k.getRenderTarget(),ke=k.getActiveCubeFace(),nt=k.getActiveMipmapLevel();k.setRenderTarget(Ne),k.getClearColor(W),ue=k.getClearAlpha(),ue<1&&k.setClearColor(16777215,.5),k.clear(),an&&Ve.render(ae);const rt=k.toneMapping;k.toneMapping=rr;const _t=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),L.setupLightsView(ie),dt===!0&&me.setGlobalState(k.clippingPlanes,ie),Ir(R,ae,ie),lt.updateMultisampleRenderTarget(Ne),lt.updateRenderTargetMipmap(Ne),kt.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let vt=0,Ht=H.length;vt<Ht;vt++){const It=H[vt],{object:Nt,geometry:Qt,material:Ye,group:cn}=It;if(Ye.side===er&&Nt.layers.test(ie.layers)){const et=Ye.side;Ye.side=Vn,Ye.needsUpdate=!0,ua(Nt,ae,ie,Qt,Ye,cn),Ye.side=et,Ye.needsUpdate=!0,Je=!0}}Je===!0&&(lt.updateMultisampleRenderTarget(Ne),lt.updateRenderTargetMipmap(Ne))}k.setRenderTarget(Le,ke,nt),k.setClearColor(W,ue),_t!==void 0&&(ie.viewport=_t),k.toneMapping=rt}function Ir(R,H,ae){const ie=H.isScene===!0?H.overrideMaterial:null;for(let Q=0,Ne=R.length;Q<Ne;Q++){const $e=R[Q],{object:Le,geometry:ke,group:nt}=$e;let rt=$e.material;rt.allowOverride===!0&&ie!==null&&(rt=ie),Le.layers.test(ae.layers)&&ua(Le,H,ae,ke,rt,nt)}}function ua(R,H,ae,ie,Q,Ne){te!==null&&Q.isNodeMaterial&&te.setObject(R,Q),R.onBeforeRender(k,H,ae,ie,Q,Ne),R.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Q.onBeforeRender(k,H,ae,ie,R,Ne),Q.transparent===!0&&Q.side===er&&Q.forceSinglePass===!1?(Q.side=Vn,Q.needsUpdate=!0,k.renderBufferDirect(ae,H,ie,Q,R,Ne),Q.side=es,Q.needsUpdate=!0,k.renderBufferDirect(ae,H,ie,Q,R,Ne),Q.side=er):k.renderBufferDirect(ae,H,ie,Q,R,Ne),R.onAfterRender(k,H,ae,ie,Q,Ne)}function da(R){let H=0;for(const ae of R)ae.texture!==null&&H++;return H}function Ur(R,H,ae){H.isScene!==!0&&(H=zt);const ie=it.get(R),Q=L.state.lights,Ne=L.state.shadowsArray,$e=Q.state.version,Le=ge.getParameters(R,Q.state,Ne,H,ae,L.state.lightProbeGridArray),ke=ge.getProgramCacheKey(Le);let nt=ie.programs;ie.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?H.environment:null,ie.fog=H.fog;const rt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;ie.envMap=N.get(R.envMap||ie.environment,rt),ie.envMapRotation=ie.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,nt===void 0&&(R.addEventListener("dispose",pt),nt=new Map,ie.programs=nt,ie.programVariants=new Map);let _t=nt.get(ke);if(_t!==void 0){if(ie.currentProgram===_t&&ie.lightsStateVersion===$e)return ho(R,Le),_t}else Le.uniforms=ge.getUniforms(R),te!==null&&R.isNodeMaterial&&te.build(R,ae,Le),R.onBeforeCompile(Le,k),_t=ge.acquireProgram(Le,ke),nt.set(ke,_t),ie.uniforms=Le.uniforms;const Je=ie.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Je.clippingPlanes=me.uniform),ho(R,Le),ie.needsLights=cs(R),ie.lightsStateVersion=$e,ie.needsLights&&(Je.ambientLightColor.value=Q.state.ambient,Je.sunLights.value=Q.state.sun,Je.sunLightShadows.value=Q.state.sunShadow,Je.directionalLights.value=Q.state.directional,Je.directionalLightShadows.value=Q.state.directionalShadow,Je.spotLights.value=Q.state.spot,Je.spotLightShadows.value=Q.state.spotShadow,Je.rectAreaLights.value=Q.state.rectArea,Je.ltc_1.value=Q.state.rectAreaLTC1,Je.ltc_2.value=Q.state.rectAreaLTC2,Je.pointLights.value=Q.state.point,Je.pointLightShadows.value=Q.state.pointShadow,Je.hemisphereLights.value=Q.state.hemi,Je.sunShadowMatrix.value=Q.state.sunShadowMatrix,Je.sunShadowCascade.value=Q.state.sunShadowCascade,Je.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Je.spotLightMatrix.value=Q.state.spotLightMatrix,Je.spotLightMap.value=Q.state.spotLightMap,Je.pointShadowMatrix.value=Q.state.pointShadowMatrix),ie.numLightProbeGrids=da(L.state.lightProbeGridArray),ie.currentProgram=_t,ie.uniformsList=null,_t}function Ec(R,H,ae,ie,Q){const Ne=it.get(R),$e=Ne.currentProgram.id+","+ie+","+Q;let Le=Ne.programVariants.get($e);return Le===void 0?(Le=Ur(R,H,ae),Ne.programVariants.set($e,Le)):(Ne.currentProgram=Le,Ne.uniformsList=null,Ne.outputColorSpace=ie,Ne.toneMapping=Q),Le}function qt(R){if(R.uniformsList===null){const H=R.currentProgram.getUniforms();R.uniformsList=tc.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function ho(R,H){const ae=it.get(R);ae.outputColorSpace=H.outputColorSpace,ae.batching=H.batching,ae.batchingColor=H.batchingColor,ae.instancing=H.instancing,ae.instancingColor=H.instancingColor,ae.instancingMorph=H.instancingMorph,ae.skinning=H.skinning,ae.morphTargets=H.morphTargets,ae.morphNormals=H.morphNormals,ae.morphColors=H.morphColors,ae.morphTargetsCount=H.morphTargetsCount,ae.numClippingPlanes=H.numClippingPlanes,ae.numIntersection=H.numClipIntersection,ae.vertexAlphas=H.vertexAlphas,ae.vertexTangents=H.vertexTangents,ae.toneMapping=H.toneMapping}function fa(R,H,ae,ie,Q){H.isScene!==!0&&(H=zt),lt.resetTextureUnits();const Ne=H.fog,$e=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial?H.environment:null,Le=$===null?k.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Tt.workingColorSpace,ke=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial&&!ie.envMap||ie.isMeshPhongMaterial&&!ie.envMap,nt=N.get(ie.envMap||$e,ke),rt=ie.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,_t=!!ae.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Je=!!ae.morphAttributes.position,vt=!!ae.morphAttributes.normal,Ht=!!ae.morphAttributes.color;let It=rr;ie.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(It=k.toneMapping);const Nt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Qt=Nt!==void 0?Nt.length:0,Ye=it.get(ie),cn=L.state.lights;if(dt===!0&&(Bt===!0||R!==z)){const wt=R===z&&ie.id===Y;me.setState(ie,R,wt)}let et=!1,wi=!1;ie.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==cn.state.version||Q.isBatchedMesh&&Ye.batching===!1||!Q.isBatchedMesh&&Ye.batching===!0||Q.isBatchedMesh&&Ye.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Ye.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Ye.instancing===!1||!Q.isInstancedMesh&&Ye.instancing===!0||Q.isSkinnedMesh&&Ye.skinning===!1||!Q.isSkinnedMesh&&Ye.skinning===!0||Q.isInstancedMesh&&Ye.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Ye.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Ye.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Ye.instancingMorph===!1&&Q.morphTexture!==null||Ye.envMap!==nt||ie.fog===!0&&Ye.fog!==Ne||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==me.numPlanes||Ye.numIntersection!==me.numIntersection)||Ye.vertexAlphas!==rt||Ye.vertexTangents!==_t||Ye.morphTargets!==Je||Ye.morphNormals!==vt||Ye.morphColors!==Ht||Ye.morphTargetsCount!==Qt||Ye.numLightProbeGrids!==da(L.state.lightProbeGridArray)?et=!0:(Ye.outputColorSpace!==Le||Ye.toneMapping!==It)&&(wi=!0):(et=!0,Ye.__version=ie.version);let un=Ye.currentProgram;(et===!0||wi===!0)&&(un=wi===!0?Ec(ie,H,Q,Le,It):Ur(ie,H,Q),te&&ie.isNodeMaterial&&te.onUpdateProgram(ie,un,Ye));let or=!1,ai=!1,Ai=!1;const Mt=un.getUniforms(),en=Ye.uniforms;if(be.useProgram(un.program)&&(or=!0,ai=!0,Ai=!0),ie.id!==Y&&(Y=ie.id,ai=!0),or||z!==R){be.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Mt.setValue(q,"projectionMatrix",R.projectionMatrix),Mt.setValue(q,"viewMatrix",R.matrixWorldInverse);const Ot=Mt.map.cameraPosition;Ot!==void 0&&Ot.setValue(q,Dt.setFromMatrixPosition(R.matrixWorld)),Ft.logarithmicDepthBuffer&&Mt.setValue(q,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Mt.setValue(q,"isOrthographic",R.isOrthographicCamera===!0),z!==R&&(z=R,ai=!0,Ai=!0)}if(Ye.needsLights&&(cn.state.sunShadowMap.length>0&&Mt.setValue(q,"sunShadowMap",cn.state.sunShadowMap,lt),cn.state.directionalShadowMap.length>0&&Mt.setValue(q,"directionalShadowMap",cn.state.directionalShadowMap,lt),cn.state.spotShadowMap.length>0&&Mt.setValue(q,"spotShadowMap",cn.state.spotShadowMap,lt),cn.state.pointShadowMap.length>0&&Mt.setValue(q,"pointShadowMap",cn.state.pointShadowMap,lt)),Q.isSkinnedMesh){Mt.setOptional(q,Q,"bindMatrix"),Mt.setOptional(q,Q,"bindMatrixInverse");const wt=Q.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),Mt.setValue(q,"boneTexture",wt.boneTexture,lt))}Q.isBatchedMesh&&(Mt.setOptional(q,Q,"batchingTexture"),Mt.setValue(q,"batchingTexture",Q._matricesTexture,lt),Mt.setOptional(q,Q,"batchingIdTexture"),Mt.setValue(q,"batchingIdTexture",Q._indirectTexture,lt),Mt.setOptional(q,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Mt.setValue(q,"batchingColorTexture",Q._colorsTexture,lt));const Tn=ae.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&O.update(Q,ae,un),(ai||Ye.receiveShadow!==Q.receiveShadow)&&(Ye.receiveShadow=Q.receiveShadow,Mt.setValue(q,"receiveShadow",Q.receiveShadow)),(ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial)&&ie.envMap===null&&H.environment!==null&&(en.envMapIntensity.value=H.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=r3()),ai){if(Mt.setValue(q,"toneMappingExposure",k.toneMappingExposure),Ye.needsLights&&po(en,Ai),Ne&&ie.fog===!0&&Ce.refreshFogUniforms(en,Ne),Ce.refreshMaterialUniforms(en,ie,_e,Ee,L.state.transmissionRenderTarget[R.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){const wt=D;let Ot=0;for(const dn of L.state.lightProbeGridArray)dn.texture!==null&&(wt.textures[Ot]=dn.texture,wt.min[Ot]=dn.boundingBox.min,wt.max[Ot]=dn.boundingBox.max,wt.resolution[Ot]=dn.resolution,wt.intensity[Ot]=dn.intensity,Ot++);for(const dn in wt)wt[dn].length=Ot;en.probesSH.value=wt.textures,en.probesMin.value=wt.min,en.probesMax.value=wt.max,en.probesResolution.value=wt.resolution,en.probesIntensity.value=wt.intensity}tc.upload(q,qt(Ye),en,lt)}if(ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(tc.upload(q,qt(Ye),en,lt),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Mt.setValue(q,"center",Q.center),Mt.setValue(q,"modelViewMatrix",Q.modelViewMatrix),Mt.setValue(q,"normalMatrix",Q.normalMatrix),Mt.setValue(q,"modelMatrix",Q.matrixWorld),ie.uniformsGroups!==void 0){const wt=ie.uniformsGroups;for(let Ot=0,dn=wt.length;Ot<dn;Ot++){const lr=wt[Ot];Fe.update(lr,un),Fe.bind(lr,un)}}return un}function po(R,H){R.ambientLightColor.needsUpdate=H,R.sunLights.needsUpdate=H,R.sunLightShadows.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function cs(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return de},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(R,H,ae){const ie=it.get(R);ie.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),it.get(R.texture).__webglTexture=H,it.get(R.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:ae,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,H){const ae=it.get(R);ae.__webglFramebuffer=H,ae.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(R,H=0,ae=0){$=R,de=H,X=ae;let ie=null,Q=!1,Ne=!1;if(R){const Le=it.get(R);if(Le.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(q.FRAMEBUFFER,Le.__webglFramebuffer),I.copy(R.viewport),J.copy(R.scissor),De=R.scissorTest,be.viewport(I),be.scissor(J),be.setScissorTest(De),Y=-1;return}else if(Le.__webglFramebuffer===void 0)lt.setupRenderTarget(R);else if(Le.__hasExternalTextures)lt.rebindTextures(R,it.get(R.texture).__webglTexture,it.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const rt=R.depthTexture;if(Le.__boundDepthTexture!==rt){if(rt!==null&&it.has(rt)&&(R.width!==rt.image.width||R.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");lt.setupDepthRenderbuffer(R)}}const ke=R.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Ne=!0);const nt=it.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(nt[H])?ie=nt[H][ae]:ie=nt[H],Q=!0):R.samples>0&&lt.useMultisampledRTT(R)===!1?ie=it.get(R).__webglMultisampledFramebuffer:Array.isArray(nt)?ie=nt[ae]:ie=nt,I.copy(R.viewport),J.copy(R.scissor),De=R.scissorTest}else I.copy(Xe).multiplyScalar(_e).round(),J.copy(Ie).multiplyScalar(_e).round(),De=Ge;if(ae!==0&&(ie=V),be.bindFramebuffer(q.FRAMEBUFFER,ie)&&be.drawBuffers(R,ie),be.viewport(I),be.scissor(J),be.setScissorTest(De),Q){const Le=it.get(R.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+H,Le.__webglTexture,ae)}else if(Ne){const Le=H;for(let ke=0;ke<R.textures.length;ke++){const nt=it.get(R.textures[ke]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+ke,nt.__webglTexture,ae,Le)}}else if(R!==null&&ae!==0){const Le=it.get(R.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Le.__webglTexture,ae)}Y=-1};function mo(R){const H=it.get(R);return(H.__readFormat!==R.format||H.__readType!==R.type)&&(H.__readFormat=R.format,H.__readType=R.type,H.__formatReadable=Ft.textureFormatReadable(R.format),H.__typeReadable=Ft.textureTypeReadable(R.type)),H}this.readRenderTargetPixels=function(R,H,ae,ie,Q,Ne,$e,Le=0){if(!(R&&R.isWebGLRenderTarget)){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=it.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&$e!==void 0&&(ke=ke[$e]),Array.isArray(ke)&&(ke=ke[0]),ke){const nt=be.getBoundFramebuffer(q.READ_FRAMEBUFFER);be.bindFramebuffer(q.READ_FRAMEBUFFER,ke);try{const rt=R.textures[Le],_t=rt.format,Je=rt.type;R.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Le);const vt=mo(rt);if(vt.__formatReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(vt.__typeReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-ie&&ae>=0&&ae<=R.height-Q&&q.readPixels(H,ae,ie,Q,we.convert(_t),we.convert(Je),Ne)}finally{be.bindFramebuffer(q.READ_FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(R,H,ae,ie,Q,Ne,$e,Le=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=it.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&$e!==void 0&&(ke=ke[$e]),Array.isArray(ke)&&(ke=ke[0]),ke)if(H>=0&&H<=R.width-ie&&ae>=0&&ae<=R.height-Q){const nt=be.getBoundFramebuffer(q.READ_FRAMEBUFFER);be.bindFramebuffer(q.READ_FRAMEBUFFER,ke);const rt=R.textures[Le],_t=rt.format,Je=rt.type;R.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Le);const vt=mo(rt);if(vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ht=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Ht),q.bufferData(q.PIXEL_PACK_BUFFER,Ne.byteLength,q.STREAM_READ),q.readPixels(H,ae,ie,Q,we.convert(_t),we.convert(Je),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),be.bindFramebuffer(q.READ_FRAMEBUFFER,nt);const It=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Sx(q,It,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Ht),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Ne),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(Ht),q.deleteSync(It),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,H=null,ae=0){const ie=Math.pow(2,-ae),Q=Math.floor(R.image.width*ie),Ne=Math.floor(R.image.height*ie),$e=H!==null?H.x:0,Le=H!==null?H.y:0;lt.setTexture2D(R,0),be.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,ae,0,0,$e,Le,Q,Ne),be.unbindTexture()},this.copyTextureToTexture=function(R,H,ae=null,ie=null,Q=0,Ne=0){let $e,Le,ke,nt,rt,_t,Je,vt,Ht;const It=R.isCompressedTexture?R.mipmaps[Ne]:R.image;if(ae!==null)$e=ae.max.x-ae.min.x,Le=ae.max.y-ae.min.y,ke=ae.isBox3?ae.max.z-ae.min.z:1,nt=ae.min.x,rt=ae.min.y,_t=ae.isBox3?ae.min.z:0;else{const Mt=Math.pow(2,-Q);$e=Math.floor(R.width*Mt),Le=Math.floor(R.height*Mt),R.isDataArrayTexture?ke=It.depth:R.isData3DTexture?ke=Math.floor(It.depth*Mt):ke=1,nt=0,rt=0,_t=0}ie!==null?(Je=ie.x,vt=ie.y,Ht=ie.z):(Je=0,vt=0,Ht=0);const Nt=we.convert(H.format),Qt=we.convert(H.type);let Ye;H.isData3DTexture?(lt.setTexture3D(H,0),Ye=q.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(lt.setTexture2DArray(H,0),Ye=q.TEXTURE_2D_ARRAY):(lt.setTexture2D(H,0),Ye=q.TEXTURE_2D),be.activeTexture(q.TEXTURE0),be.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,H.flipY),be.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),be.pixelStorei(q.UNPACK_ALIGNMENT,H.unpackAlignment);const cn=be.getParameter(q.UNPACK_ROW_LENGTH),et=be.getParameter(q.UNPACK_IMAGE_HEIGHT),wi=be.getParameter(q.UNPACK_SKIP_PIXELS),un=be.getParameter(q.UNPACK_SKIP_ROWS),or=be.getParameter(q.UNPACK_SKIP_IMAGES);be.pixelStorei(q.UNPACK_ROW_LENGTH,It.width),be.pixelStorei(q.UNPACK_IMAGE_HEIGHT,It.height),be.pixelStorei(q.UNPACK_SKIP_PIXELS,nt),be.pixelStorei(q.UNPACK_SKIP_ROWS,rt),be.pixelStorei(q.UNPACK_SKIP_IMAGES,_t);const ai=R.isDataArrayTexture||R.isData3DTexture,Ai=H.isDataArrayTexture||H.isData3DTexture;if(R.isDepthTexture){const Mt=it.get(R),en=it.get(H),Tn=it.get(Mt.__renderTarget),wt=it.get(en.__renderTarget);be.bindFramebuffer(q.READ_FRAMEBUFFER,Tn.__webglFramebuffer),be.bindFramebuffer(q.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Ot=0;Ot<ke;Ot++)ai&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,it.get(R).__webglTexture,Q,_t+Ot),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,it.get(H).__webglTexture,Ne,Ht+Ot)),q.blitFramebuffer(nt,rt,nt+$e,rt+Le,Je,vt,Je+$e,vt+Le,q.DEPTH_BUFFER_BIT,q.NEAREST);be.bindFramebuffer(q.READ_FRAMEBUFFER,null),be.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(Q!==0||R.isRenderTargetTexture||it.has(R)){const Mt=it.get(R),en=it.get(H);be.bindFramebuffer(q.READ_FRAMEBUFFER,se),be.bindFramebuffer(q.DRAW_FRAMEBUFFER,ee);for(let Tn=0;Tn<ke;Tn++)ai?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Mt.__webglTexture,Q,_t+Tn):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Mt.__webglTexture,Q),Ai?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,en.__webglTexture,Ne,Ht+Tn):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,en.__webglTexture,Ne),Q!==0?q.blitFramebuffer(nt,rt,nt+$e,rt+Le,Je,vt,Je+$e,vt+Le,q.COLOR_BUFFER_BIT,q.NEAREST):Ai?q.copyTexSubImage3D(Ye,Ne,Je,vt,Ht+Tn,nt,rt,$e,Le):q.copyTexSubImage2D(Ye,Ne,Je,vt,nt,rt,$e,Le);be.bindFramebuffer(q.READ_FRAMEBUFFER,null),be.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Ai?R.isDataTexture||R.isData3DTexture?q.texSubImage3D(Ye,Ne,Je,vt,Ht,$e,Le,ke,Nt,Qt,It.data):H.isCompressedArrayTexture?q.compressedTexSubImage3D(Ye,Ne,Je,vt,Ht,It.width,It.height,ke,Nt,It.data):q.texSubImage3D(Ye,Ne,Je,vt,Ht,$e,Le,ke,Nt,Qt,It):R.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Ne,Je,vt,$e,Le,Nt,Qt,It.data):R.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Ne,Je,vt,It.width,It.height,Nt,It.data):q.texSubImage2D(q.TEXTURE_2D,Ne,Je,vt,$e,Le,Nt,Qt,It);be.pixelStorei(q.UNPACK_ROW_LENGTH,cn),be.pixelStorei(q.UNPACK_IMAGE_HEIGHT,et),be.pixelStorei(q.UNPACK_SKIP_PIXELS,wi),be.pixelStorei(q.UNPACK_SKIP_ROWS,un),be.pixelStorei(q.UNPACK_SKIP_IMAGES,or),Ne===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&q.generateMipmap(Ye),be.unbindTexture()},this.initRenderTarget=function(R){it.get(R).__webglFramebuffer===void 0&&lt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?lt.setTextureCube(R,0):R.isData3DTexture?lt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?lt.setTexture2DArray(R,0):lt.setTexture2D(R,0),be.unbindTexture()},this.resetState=function(){de=0,X=0,$=null,be.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tt._getUnpackColorSpace()}}const Ws=468,Hn=new Float32Array([0,-.321,.3854,0,-.063,.5548,0,-.1719,.3943,-.0525,.1728,.4595,0,.0122,.5674,0,.106,.5284,0,.3446,.3638,-.4815,.3565,.0797,0,.5196,.3068,0,.6178,.3181,0,1,.2158,0,-.3551,.3724,0,-.379,.339,0,-.3876,.2994,0,-.4497,.3203,0,-.4727,.3345,0,-.5037,.3426,0,-.5428,.3351,0,-.6316,.2826,0,-.1053,.5136,-.0471,-.1014,.4384,-.8025,.6799,-.2803,-.2976,.2951,.1441,-.3621,.2895,.1383,-.4274,.2955,.1212,-.5056,.3389,.0656,-.245,.3126,.1445,-.3632,.4296,.1744,-.3027,.4275,.1717,-.424,.423,.1582,-.4711,.411,.1295,-.5731,.2836,.0227,-.2566,-.7761,.2054,-.5033,.3662,.0677,-.8168,.3208,-.2833,-.6566,.3306,-.042,-.3221,-.017,.2103,-.0805,-.3123,.3738,-.0686,-.3797,.3249,-.1621,-.3317,.3307,-.2168,-.366,.2778,-.1281,-.3853,.296,-.177,-.3976,.2567,-.3,-.5019,.1826,-.0483,-.0593,.5418,-.0562,.0108,.5508,-.5948,.5041,.0892,-.1946,.175,.2245,-.1821,-.0421,.3667,-.187,-.0045,.3403,-.5395,-.0148,.1086,-.0542,.0981,.5124,-.4229,.575,.2236,-.5195,.5517,.1668,-.7109,.8136,-.1301,-.1382,.5336,.2865,-.2483,.4156,.1614,-.3513,-.4282,.1722,-.7608,-.4775,-.4892,-.1352,-.0833,.358,-.0826,-.1158,.3688,-.2781,-.427,.1934,-.2496,-.4227,.1797,-.5645,.6083,.1332,-.1803,-.0778,.3262,-.2994,.5769,.2656,-.3125,.6421,.2763,-.399,.971,.1306,-.634,.7117,.0169,-.3469,.808,.2213,-.6477,.5463,.0289,-.7217,.6064,-.1114,-.0762,-.3529,.358,-.1429,-.3642,.3218,-.1962,-.3829,.2746,-.1182,-.1012,.3495,-.2628,-.4255,.1905,-.2329,-.4423,.2203,-.2438,-.4195,.1656,-.1072,-.0526,.4457,-.1663,-.3924,.2298,-.116,-.3871,.2662,-.0604,-.3875,.2902,-.0871,-.6255,.2729,-.0792,-.5345,.3253,-.0758,-.4958,.3322,-.0714,-.4669,.3254,-.066,-.4469,.313,-.174,-.4362,.2457,-.1829,-.4421,.2534,-.1958,-.4583,.258,-.2082,-.4821,.2546,-.2681,-.2871,.2596,-.8539,-.0542,-.5668,0,-.1306,.4558,-.2068,-.4335,.2065,-.2185,-.4349,.2176,-.0676,-.1634,.3726,-.1591,-.1295,.3018,-.075,-.1414,.3723,-.2652,.1294,.1946,-.3767,.0765,.1742,-.1954,-.0394,.3055,-.5812,.9121,.0096,-.5139,.7801,.1255,-.4513,.6431,.2141,-.2456,-.5513,.2129,-.158,.6321,.3103,-.1834,.8118,.2656,-.2141,.9971,.1924,-.475,.3177,.0905,-.6491,.2245,-.0163,-.2106,.3313,.1435,-.5648,.4127,.0576,-.1476,.225,.2554,-.1478,-.0115,.4348,-.732,.1707,-.1003,-.5954,.1717,.0452,-.5018,.1464,.1072,-.3737,.1622,.1469,-.2751,.1927,.1657,-.2061,.2308,.1867,-.0638,.3259,.3387,-.7176,.0047,-.0786,-.6326,.4278,.0127,-.0275,-.101,.509,-.1824,.103,.2627,-.8767,.3324,-.5186,-.1575,.2742,.2121,-.2022,-.0461,.2576,-.5288,.3663,.0576,-.151,.0325,.3987,-.8232,-.2627,-.5466,-.2102,.3573,.1339,-.1045,.0729,.4638,-.5662,-.63,-.0773,-.5757,-.7481,-.2107,-.8106,-.0273,-.2997,-.6615,-.5295,-.187,-.7752,.4793,-.2095,-.2732,-.8704,.1748,-.0204,-.1267,.4526,-.2382,.0461,.2254,-.7254,.3178,-.1149,-.4155,.3318,.12,-.3597,.3244,.1359,-.2486,-.456,.2156,-.7059,-.1555,-.1032,-.1464,-.9878,.1719,-.3635,-.9015,.0257,-.4607,-.8403,-.0736,0,.8057,.2776,0,-1,.1912,-.3084,.3268,.1361,-.2591,.3362,.1271,-.2262,.3473,.1261,-.694,.4495,-.0608,-.2591,.3914,.1358,-.3084,.4,.1468,-.3597,.4002,.1474,-.4155,.3961,.1301,-.455,.3881,.1028,-.8554,.5296,-.4039,-.455,.3458,.098,0,-.2209,.3801,-.2011,-.2392,.2986,-.1384,-.0692,.3823,-.0828,-.2226,.3668,0,.435,.3012,-.4682,-.7275,.0109,-.375,-.8027,.0914,-.1487,-.9136,.2408,-.6726,-.64,-.3631,-.2262,.3753,.1323,-.1021,.2047,.3599,0,-.9278,.2622,-.2614,-.9514,.117,-.7873,-.2116,-.3064,-.1244,-.4402,.2882,-.1337,-.4539,.296,-.1422,-.4774,.3013,-.15,-.5135,.2977,-.1751,-.5942,.2471,-.2212,-.4091,.2102,-.2398,-.4038,.2241,-.2587,-.394,.2272,-.3227,-.3504,.2162,-.5976,-.1889,.0324,-.1072,.2806,.2968,-.1488,.4162,.1875,-.2015,.3884,.1479,-.2089,-.3994,.1893,-.6155,-.3917,-.0527,-.0868,.4249,.2588,-.2195,-.6842,.2203,0,.1846,.4754,-.0585,.2439,.4045,0,.2603,.4236,-.1412,.0907,.3516,0,-.8346,.295,0,-.7269,.2919,-.113,-.7201,.2722,-.3723,-.5448,.1382,-.2617,-.1127,.2281,-.3035,-.6273,.1722,-.434,-.1094,.1769,-.3353,-.1929,.2112,-.4967,-.2392,.121,-.1378,-.8224,.271,-.1746,.0491,.2973,-.4391,-.6194,.0833,-.3492,-.7064,.1403,-.4243,-.4453,.1303,-.69,-.2983,-.1248,-.5196,-.4707,.0462,-.7453,-.3816,-.2836,-.3954,-.2972,.176,-.1421,.1555,.3093,-.1275,-.0411,.4487,-.1634,-.0648,.377,-.1045,.0047,.5013,-.1987,.4642,.1984,-.2981,.4851,.2026,-.3836,.486,.1963,-.4614,.4807,.1699,-.5234,.458,.1213,-.5855,.3517,.0108,-.8262,.151,-.2971,-.5329,.2515,.0605,-.461,.2318,.1021,-.3702,.2311,.1309,-.2862,.2477,.1461,-.2231,.275,.157,-.1788,.3021,.1709,-.8677,.1408,-.5674,-.1582,-.0871,.3459,-.1002,.1392,.4141,-.0868,-.045,.5098,-.0521,-.0864,.4769,-.0848,-.0563,.4781,-.14,-.1149,.3289,-.0438,-.095,.4962,-.0362,-.1174,.4453,-.1856,.354,.1459,-.1422,.3439,.1844,-.1168,.3344,.231,-.4815,.3785,.0838,-.5129,.3941,.0865,.0525,.1728,.4595,.4815,.3565,.0797,.0471,-.1014,.4384,.8025,.6799,-.2803,.2976,.2951,.1441,.3621,.2895,.1383,.4274,.2955,.1212,.5056,.3389,.0656,.245,.3126,.1445,.3632,.4296,.1744,.3027,.4275,.1717,.424,.423,.1582,.4711,.411,.1295,.5731,.2836,.0227,.2566,-.7761,.2054,.5033,.3662,.0677,.8168,.3208,-.2833,.6566,.3306,-.042,.3221,-.017,.2103,.0805,-.3123,.3738,.0686,-.3797,.3249,.1621,-.3317,.3307,.2168,-.366,.2778,.1281,-.3853,.296,.177,-.3976,.2567,.3,-.5019,.1826,.0483,-.0593,.5418,.0562,.0108,.5508,.5948,.5041,.0892,.1946,.175,.2245,.1821,-.0421,.3667,.187,-.0045,.3403,.5395,-.0148,.1086,.0542,.0981,.5124,.4229,.575,.2236,.5195,.5517,.1668,.7109,.8136,-.1301,.1382,.5336,.2865,.2483,.4156,.1614,.3513,-.4282,.1722,.7608,-.4775,-.4892,.1352,-.0833,.358,.0826,-.1158,.3688,.2781,-.427,.1934,.2496,-.4227,.1797,.5645,.6083,.1332,.1803,-.0778,.3262,.2994,.5769,.2656,.3125,.6421,.2763,.399,.971,.1306,.634,.7117,.0169,.3469,.808,.2213,.6477,.5463,.0289,.7217,.6064,-.1114,.0762,-.3529,.358,.1429,-.3642,.3218,.1962,-.3829,.2746,.1182,-.1012,.3495,.2628,-.4255,.1905,.2329,-.4423,.2203,.2438,-.4195,.1656,.1072,-.0526,.4457,.1663,-.3924,.2298,.116,-.3871,.2662,.0604,-.3875,.2902,.0871,-.6255,.2729,.0792,-.5345,.3253,.0758,-.4958,.3322,.0714,-.4669,.3254,.066,-.4469,.313,.174,-.4362,.2457,.1829,-.4421,.2534,.1958,-.4583,.258,.2082,-.4821,.2546,.2681,-.2871,.2596,.8539,-.0542,-.5668,.2068,-.4335,.2065,.2185,-.4349,.2176,.0676,-.1634,.3726,.1591,-.1295,.3018,.075,-.1414,.3723,.2652,.1294,.1946,.3767,.0765,.1742,.1954,-.0394,.3055,.5812,.9121,.0096,.5139,.7801,.1255,.4513,.6431,.2141,.2456,-.5513,.2129,.158,.6321,.3103,.1834,.8118,.2656,.2141,.9971,.1924,.475,.3177,.0905,.6491,.2245,-.0163,.2106,.3313,.1435,.5648,.4127,.0576,.1476,.225,.2554,.1478,-.0115,.4348,.732,.1707,-.1003,.5954,.1717,.0452,.5018,.1464,.1072,.3737,.1622,.1469,.2751,.1927,.1657,.2061,.2308,.1867,.0638,.3259,.3387,.7176,.0047,-.0786,.6326,.4278,.0127,.0275,-.101,.509,.1824,.103,.2627,.8767,.3324,-.5186,.1575,.2742,.2121,.2022,-.0461,.2576,.5288,.3663,.0576,.151,.0325,.3987,.8232,-.2627,-.5466,.2102,.3573,.1339,.1045,.0729,.4638,.5662,-.63,-.0773,.5757,-.7481,-.2107,.8106,-.0273,-.2997,.6615,-.5295,-.187,.7752,.4793,-.2095,.2732,-.8704,.1748,.0204,-.1267,.4526,.2382,.0461,.2254,.7254,.3178,-.1149,.4155,.3318,.12,.3597,.3244,.1359,.2486,-.456,.2156,.7059,-.1555,-.1032,.1464,-.9878,.1719,.3635,-.9015,.0257,.4607,-.8403,-.0736,.3084,.3268,.1361,.2591,.3362,.1271,.2262,.3473,.1261,.694,.4495,-.0608,.2591,.3914,.1358,.3084,.4,.1468,.3597,.4002,.1474,.4155,.3961,.1301,.455,.3881,.1028,.8554,.5296,-.4039,.455,.3458,.098,.2011,-.2392,.2986,.1384,-.0692,.3823,.0828,-.2226,.3668,.4682,-.7275,.0109,.375,-.8027,.0914,.1487,-.9136,.2408,.6726,-.64,-.3631,.2262,.3753,.1323,.1021,.2047,.3599,.2614,-.9514,.117,.7873,-.2116,-.3064,.1244,-.4402,.2882,.1337,-.4539,.296,.1422,-.4774,.3013,.15,-.5135,.2977,.1751,-.5942,.2471,.2212,-.4091,.2102,.2398,-.4038,.2241,.2587,-.394,.2272,.3227,-.3504,.2162,.5976,-.1889,.0324,.1072,.2806,.2968,.1488,.4162,.1875,.2015,.3884,.1479,.2089,-.3994,.1893,.6155,-.3917,-.0527,.0868,.4249,.2588,.2195,-.6842,.2203,.0585,.2439,.4045,.1412,.0907,.3516,.113,-.7201,.2722,.3723,-.5448,.1382,.2617,-.1127,.2281,.3035,-.6273,.1722,.434,-.1094,.1769,.3353,-.1929,.2112,.4967,-.2392,.121,.1378,-.8224,.271,.1746,.0491,.2973,.4391,-.6194,.0833,.3492,-.7064,.1403,.4243,-.4453,.1303,.69,-.2983,-.1248,.5196,-.4707,.0462,.7453,-.3816,-.2836,.3954,-.2972,.176,.1421,.1555,.3093,.1275,-.0411,.4487,.1634,-.0648,.377,.1045,.0047,.5013,.1987,.4642,.1984,.2981,.4851,.2026,.3836,.486,.1963,.4614,.4807,.1699,.5234,.458,.1213,.5855,.3517,.0108,.8262,.151,-.2971,.5329,.2515,.0605,.461,.2318,.1021,.3702,.2311,.1309,.2862,.2477,.1461,.2231,.275,.157,.1788,.3021,.1709,.8677,.1408,-.5674,.1582,-.0871,.3459,.1002,.1392,.4141,.0868,-.045,.5098,.0521,-.0864,.4769,.0848,-.0563,.4781,.14,-.1149,.3289,.0438,-.095,.4962,.0362,-.1174,.4453,.1856,.354,.1459,.1422,.3439,.1844,.1168,.3344,.231,.4815,.3785,.0838,.5129,.3941,.0865]),Xs=new Uint16Array([0,11,0,37,0,72,0,164,0,267,0,302,1,4,1,19,1,44,1,45,1,274,1,275,2,94,2,97,2,141,2,164,2,326,2,370,3,51,3,195,3,196,3,197,3,236,4,5,4,45,4,275,5,45,5,51,5,195,5,275,5,281,6,122,6,168,6,196,6,197,6,351,6,419,7,25,7,33,7,110,7,163,7,246,8,9,8,55,8,168,8,193,8,285,8,417,9,55,9,107,9,151,9,285,9,336,10,108,10,109,10,151,10,337,10,338,11,12,11,72,11,302,12,13,12,38,12,72,12,268,12,302,13,14,13,38,13,82,13,87,13,268,13,312,13,317,14,15,14,86,14,87,14,316,14,317,15,16,15,85,15,86,15,315,15,316,16,17,16,84,16,85,16,314,16,315,17,18,17,84,17,314,18,83,18,84,18,200,18,313,18,314,19,44,19,94,19,125,19,274,19,354,20,60,20,79,20,99,20,238,20,242,21,54,21,71,21,139,21,162,22,23,22,26,22,153,22,154,22,231,22,232,23,24,23,144,23,145,23,153,23,230,23,231,24,110,24,144,24,229,24,230,25,31,25,33,25,110,25,130,25,226,25,228,26,112,26,154,26,155,26,232,27,28,27,29,27,159,27,223,28,56,28,158,28,159,28,222,28,223,29,30,29,159,29,160,29,223,29,224,30,160,30,161,30,224,30,225,30,247,31,35,31,111,31,117,31,226,31,228,32,140,32,170,32,194,32,201,32,208,32,211,33,130,33,246,33,247,34,116,34,127,34,139,34,143,34,162,34,227,35,111,35,124,35,143,35,156,35,226,36,100,36,101,36,129,36,142,36,203,36,205,36,206,37,39,37,72,37,164,37,167,38,41,38,72,38,73,38,82,39,40,39,72,39,73,39,92,39,165,39,167,40,73,40,74,40,92,40,184,40,185,40,186,41,42,41,73,41,74,41,81,41,82,42,74,42,80,42,81,42,183,42,184,43,57,43,91,43,106,43,146,43,202,43,212,44,45,44,125,44,220,44,237,44,241,45,51,45,134,45,220,46,53,46,63,46,70,46,113,46,124,46,225,47,100,47,114,47,120,47,121,47,126,47,217,48,49,48,64,48,102,48,115,48,131,48,219,49,102,49,129,49,131,49,198,49,209,50,101,50,117,50,118,50,123,50,187,50,205,51,134,51,195,51,236,52,53,52,65,52,66,52,105,52,222,52,223,52,224,53,63,53,105,53,224,53,225,54,68,54,71,54,103,55,65,55,107,55,193,55,221,55,222,56,157,56,158,56,189,56,190,56,221,56,222,57,61,57,146,57,185,57,186,57,212,58,132,58,172,58,177,58,215,59,75,59,166,59,219,59,235,60,75,60,79,60,99,60,166,61,76,61,146,61,185,62,76,62,77,62,78,62,95,62,96,62,183,62,191,63,68,63,70,63,104,63,105,64,98,64,102,64,129,64,219,64,235,64,240,65,66,65,107,65,222,66,69,66,105,66,107,66,108,67,69,67,103,67,104,67,109,68,70,68,71,68,103,68,104,69,104,69,105,69,108,69,109,70,71,70,124,70,156,71,139,71,156,72,73,73,74,74,184,75,99,75,166,75,235,75,240,76,77,76,146,76,183,76,184,76,185,77,90,77,91,77,96,77,146,78,95,78,191,79,166,79,218,79,238,79,239,80,81,80,88,80,95,80,183,80,191,81,82,81,88,81,178,82,87,82,178,83,84,83,182,83,200,83,201,84,85,84,181,84,182,85,86,85,180,85,181,86,87,86,179,86,180,87,178,87,179,88,89,88,95,88,96,88,178,88,179,89,90,89,96,89,179,90,91,90,96,90,179,90,180,91,106,91,146,91,180,91,181,91,182,92,165,92,186,92,206,92,216,93,132,93,137,93,177,93,234,94,125,94,141,94,354,94,370,95,96,95,191,97,98,97,99,97,141,97,164,97,167,97,240,97,242,98,129,98,165,98,167,98,203,98,240,99,240,99,242,100,101,100,119,100,120,100,126,100,142,101,118,101,119,101,205,102,129,103,104,104,105,106,182,106,202,106,204,107,108,107,151,108,109,108,151,110,144,110,163,110,228,110,229,111,116,111,117,111,143,112,133,112,155,112,232,112,233,112,243,113,124,113,130,113,225,113,226,113,247,114,121,114,128,114,174,114,188,114,217,114,245,115,131,115,218,115,219,115,220,116,117,116,123,116,143,116,227,117,118,117,123,117,228,118,119,118,228,118,229,119,120,119,229,119,230,120,121,120,230,120,231,121,128,121,231,121,232,122,168,122,188,122,193,122,196,122,245,123,137,123,147,123,187,123,227,124,156,124,226,125,141,125,241,126,142,126,198,126,209,126,217,127,162,127,227,127,234,128,232,128,233,128,244,128,245,129,142,129,203,129,209,130,226,130,247,131,134,131,198,131,220,132,177,133,155,133,173,133,243,134,198,134,220,134,236,135,136,135,138,135,150,135,169,135,192,135,210,135,214,136,138,136,150,136,172,137,147,137,177,137,227,137,234,138,172,138,192,138,215,139,143,139,156,139,162,140,149,140,170,140,171,140,176,140,208,141,241,141,242,142,209,143,156,144,145,144,160,144,161,144,163,145,153,145,159,145,160,147,177,147,187,147,192,147,213,148,152,148,171,148,176,149,150,149,169,149,170,149,176,150,169,151,336,151,337,152,171,152,175,152,377,152,396,153,154,153,158,153,159,154,155,154,157,154,158,155,157,155,173,157,158,157,173,157,190,158,159,159,160,160,161,161,163,161,246,161,247,163,246,164,167,164,267,164,326,164,393,165,167,165,203,165,206,166,218,166,219,168,193,168,351,168,417,169,170,169,210,170,210,170,211,171,175,171,176,171,208,172,215,173,190,173,243,174,188,174,196,174,198,174,217,174,236,175,199,175,208,175,396,175,428,177,213,177,215,178,179,179,180,180,181,181,182,182,194,182,201,182,204,183,184,183,191,184,185,185,186,186,212,186,216,187,192,187,205,187,207,188,196,188,245,189,190,189,193,189,221,189,244,189,245,190,243,190,244,192,207,192,213,192,214,192,215,193,221,193,245,194,201,194,204,194,211,195,197,195,248,195,281,196,197,196,236,197,248,197,419,198,209,198,217,198,236,199,200,199,208,199,428,200,201,200,208,200,313,200,421,200,428,201,208,202,204,202,210,202,211,202,212,203,206,204,211,205,206,205,207,206,207,206,216,207,214,207,216,210,211,210,212,210,214,212,214,212,216,213,215,214,216,218,219,218,220,218,237,218,239,219,235,220,237,221,222,222,223,223,224,224,225,225,247,227,234,228,229,229,230,230,231,231,232,232,233,233,243,233,244,235,240,237,239,237,241,238,239,238,241,238,242,239,241,241,242,243,244,244,245,246,247,248,281,248,419,248,456,249,255,249,263,249,339,249,390,249,466,250,290,250,309,250,328,250,458,250,462,251,284,251,301,251,368,251,389,252,253,252,256,252,380,252,381,252,451,252,452,253,254,253,373,253,374,253,380,253,450,253,451,254,339,254,373,254,449,254,450,255,261,255,263,255,339,255,359,255,446,255,448,256,341,256,381,256,382,256,452,257,258,257,259,257,386,257,443,258,286,258,385,258,386,258,442,258,443,259,260,259,386,259,387,259,443,259,444,260,387,260,388,260,444,260,445,260,467,261,265,261,340,261,346,261,446,261,448,262,369,262,395,262,418,262,421,262,428,262,431,263,359,263,466,263,467,264,345,264,356,264,368,264,372,264,389,264,447,265,340,265,353,265,372,265,383,265,446,266,329,266,330,266,358,266,371,266,423,266,425,266,426,267,269,267,302,267,393,268,271,268,302,268,303,268,312,269,270,269,302,269,303,269,322,269,391,269,393,270,303,270,304,270,322,270,408,270,409,270,410,271,272,271,303,271,304,271,311,271,312,272,304,272,310,272,311,272,407,272,408,273,287,273,321,273,335,273,375,273,422,273,432,274,275,274,354,274,440,274,457,274,461,275,281,275,363,275,440,276,283,276,293,276,300,276,342,276,353,276,445,277,329,277,343,277,349,277,350,277,355,277,437,278,279,278,294,278,331,278,344,278,360,278,439,279,331,279,358,279,360,279,420,279,429,280,330,280,346,280,347,280,352,280,411,280,425,281,363,281,456,282,283,282,295,282,296,282,334,282,442,282,443,282,444,283,293,283,334,283,444,283,445,284,298,284,301,284,332,285,295,285,336,285,417,285,441,285,442,286,384,286,385,286,413,286,414,286,441,286,442,287,291,287,375,287,409,287,410,287,432,288,361,288,397,288,401,288,435,289,305,289,392,289,439,289,455,290,305,290,309,290,328,290,392,291,306,291,375,291,409,292,306,292,307,292,308,292,324,292,325,292,407,292,415,293,298,293,300,293,333,293,334,294,327,294,331,294,358,294,439,294,455,294,460,295,296,295,336,295,442,296,299,296,334,296,336,296,337,297,299,297,332,297,333,297,338,298,300,298,301,298,332,298,333,299,333,299,334,299,337,299,338,300,301,300,353,300,383,301,368,301,383,302,303,303,304,304,408,305,328,305,392,305,455,305,460,306,307,306,375,306,407,306,408,306,409,307,320,307,321,307,325,307,375,308,324,308,415,309,392,309,438,309,458,309,459,310,311,310,318,310,324,310,407,310,415,311,312,311,318,311,402,312,317,312,402,313,314,313,406,313,421,314,315,314,405,314,406,315,316,315,404,315,405,316,317,316,403,316,404,317,402,317,403,318,319,318,324,318,325,318,402,318,403,319,320,319,325,319,403,320,321,320,325,320,403,320,404,321,335,321,375,321,404,321,405,321,406,322,391,322,410,322,426,322,436,323,361,323,366,323,401,323,454,324,325,324,415,326,327,326,328,326,370,326,393,326,460,326,462,327,358,327,391,327,393,327,423,327,460,328,460,328,462,329,330,329,348,329,349,329,355,329,371,330,347,330,348,330,425,331,358,332,333,333,334,335,406,335,422,335,424,336,337,337,338,339,373,339,390,339,448,339,449,340,345,340,346,340,372,341,362,341,382,341,452,341,453,341,463,342,353,342,359,342,445,342,446,342,467,343,350,343,357,343,399,343,412,343,437,343,465,344,360,344,438,344,439,344,440,345,346,345,352,345,372,345,447,346,347,346,352,346,448,347,348,347,448,347,449,348,349,348,449,348,450,349,350,349,450,349,451,350,357,350,451,350,452,351,412,351,417,351,419,351,465,352,366,352,376,352,411,352,447,353,383,353,446,354,370,354,461,355,371,355,420,355,429,355,437,356,389,356,447,356,454,357,452,357,453,357,464,357,465,358,371,358,423,358,429,359,446,359,467,360,363,360,420,360,440,361,401,362,382,362,398,362,463,363,420,363,440,363,456,364,365,364,367,364,379,364,394,364,416,364,430,364,434,365,367,365,379,365,397,366,376,366,401,366,447,366,454,367,397,367,416,367,435,368,372,368,383,368,389,369,378,369,395,369,396,369,400,369,428,370,461,370,462,371,429,372,383,373,374,373,387,373,388,373,390,374,380,374,386,374,387,376,401,376,411,376,416,376,433,377,396,377,400,378,379,378,394,378,395,378,400,379,394,380,381,380,385,380,386,381,382,381,384,381,385,382,384,382,398,384,385,384,398,384,414,385,386,386,387,387,388,388,390,388,466,388,467,390,466,391,393,391,423,391,426,392,438,392,439,394,395,394,430,395,430,395,431,396,400,396,428,397,435,398,414,398,463,399,412,399,419,399,420,399,437,399,456,401,433,401,435,402,403,403,404,404,405,405,406,406,418,406,421,406,424,407,408,407,415,408,409,409,410,410,432,410,436,411,416,411,425,411,427,412,419,412,465,413,414,413,417,413,441,413,464,413,465,414,463,414,464,416,427,416,433,416,434,416,435,417,441,417,465,418,421,418,424,418,431,419,456,420,429,420,437,420,456,421,428,422,424,422,430,422,431,422,432,423,426,424,431,425,426,425,427,426,427,426,436,427,434,427,436,430,431,430,432,430,434,432,434,432,436,433,435,434,436,438,439,438,440,438,457,438,459,439,455,440,457,441,442,442,443,443,444,444,445,445,467,447,454,448,449,449,450,450,451,451,452,452,453,453,463,453,464,455,460,457,459,457,461,458,459,458,461,458,462,459,461,461,462,463,464,464,465,466,467]),a3=[61,185,40,39,37,0,267,269,270,409,291,78,191,80,81,82,13,312,311,310,415,308],o3=[146,91,181,84,17,314,405,321,375,291,61,95,88,178,87,14,317,402,318,324,308],l3=[152,148,176,149,150,136,172,377,400,378,379,365,397,200,199,175,18,83,182,194,32,140,170,169,135,313,406,418,262,369,395,394,364],c3=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;function Id({value:s,testId:e}){const[t,r]=Be.useState(s),o=Be.useRef(s);return Be.useEffect(()=>{const l=o.current;if(o.current=s,l===s||c3()||typeof requestAnimationFrame!="function"){r(s);return}let u=0;const f=performance.now(),h=p=>{const g=Math.min((p-f)/600,1);r(Math.round(l+(s-l)*g)),g<1&&(u=requestAnimationFrame(h))};return u=requestAnimationFrame(h),()=>{cancelAnimationFrame(u),r(s)}},[s]),C.jsx("span",{"data-testid":e,"data-value":s,children:t})}const T0=new Set(a3),w0=new Set(o3),u3=new Set(l3);function d3(){const s=document.createElement("canvas");s.width=64,s.height=64;const e=s.getContext("2d");if(!e)return null;const t=e.createRadialGradient(32,32,2,32,32,30);t.addColorStop(0,"rgba(255, 225, 230, 1)"),t.addColorStop(.28,"rgba(255, 42, 75, 0.92)"),t.addColorStop(.62,"rgba(180, 12, 40, 0.35)"),t.addColorStop(1,"rgba(90, 0, 18, 0)"),e.fillStyle=t,e.fillRect(0,0,64,64);const r=new Jx(s);return r.needsUpdate=!0,r}function f3({counts:s,pulsing:e,state:t,audioLevelRef:r,reduceMotion:o}){const l=Be.useRef(null),u=Be.useRef(t),f=Be.useRef(o);u.current=t,f.current=o,Be.useEffect(()=>{const p=l.current;if(!p)return;const g=Math.max(p.clientWidth||300,180),y=Math.max(p.clientHeight||300,180),_=new Float32Array(Ws);for(let W=0;W<Ws;W++)w0.has(W)?_[W]=-1:T0.has(W)?_[W]=.24:u3.has(W)&&(_[W]=-.45);if(typeof navigator<"u"&&/jsdom/i.test(navigator.userAgent))return;let E=null;try{E=new s3({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{E=null}if(!E){const W=document.createElement("canvas");W.width=g,W.height=y,W.className="cami-canvas",p.innerHTML="",p.appendChild(W);const ue=W.getContext("2d");if(!ue)return;let he=0;const Ee=_e=>{const He=_e*.001,ut=u.current,Xe=f.current,Ie=ut==="speaking"?Math.max(.08,r.current):0;ue.clearRect(0,0,g,y);const Ge=g*.5,Ze=y*.52,ct=Math.min(g,y)*.36,dt=Xe?0:Math.sin(He*.6)*.16,Bt=Math.cos(dt),yt=Math.sin(dt);ue.strokeStyle=`rgba(220, 20, 60, ${ut==="speaking"?.38+Ie*.25:.22})`,ue.lineWidth=.7,ue.beginPath();for(let Dt=0;Dt<Xs.length;Dt+=2){const Pt=Xs[Dt]*3,zt=Xs[Dt+1]*3,an=Hn[Pt]*Bt+Hn[Pt+2]*yt,xn=Hn[Pt+1]+_[Xs[Dt]]*Ie*.11,q=Hn[zt]*Bt+Hn[zt+2]*yt,Sn=Hn[zt+1]+_[Xs[Dt+1]]*Ie*.11;ue.moveTo(Ge+an*ct,Ze-xn*ct),ue.lineTo(Ge+q*ct,Ze-Sn*ct)}ue.stroke(),ue.fillStyle=ut==="speaking"?"#ff4d6d":"#e11d48";for(let Dt=0;Dt<Ws;Dt++){const Pt=Dt*3,zt=Hn[Pt]*Bt+Hn[Pt+2]*yt,an=Hn[Pt+1]+_[Dt]*Ie*.11;ue.fillRect(Ge+zt*ct-1,Ze-an*ct-1,2,2)}Xe||(he=requestAnimationFrame(Ee))};return he=requestAnimationFrame(Ee),()=>{cancelAnimationFrame(he),p.innerHTML=""}}E.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),E.setSize(g,y),E.setClearColor(0,0),E.domElement.className="cami-canvas",p.innerHTML="",p.appendChild(E.domElement);const T=new kx,v=new _i(34,g/y,.1,20);v.position.set(0,.03,3.05);const S=new Qa;T.add(S);const P=new Float32Array(Hn),B=new si,D=new Si(P,3);D.setUsage(Tm),B.setAttribute("position",D);const F=new Float32Array(Ws*3);for(let W=0;W<Ws;W++){const ue=Hn[W*3+2],he=Math.max(0,Math.min(1,(ue+.6)/1.3)),Ee=w0.has(W)||T0.has(W);F[W*3]=Ee?1:.72+he*.28,F[W*3+1]=Ee?.22:.05+he*.14,F[W*3+2]=Ee?.3:.1+he*.16}B.setAttribute("color",new Si(F,3));const L=d3(),x=new Af({size:.058,map:L??void 0,vertexColors:!0,transparent:!0,opacity:.92,blending:io,depthWrite:!1,sizeAttenuation:!0}),b=new Zm(B,x);S.add(b);const K=new si;K.setAttribute("position",D),K.setIndex(new Si(Xs,1));const k=new dg({color:14423100,transparent:!0,opacity:.26,blending:io,depthWrite:!1}),Z=new Zx(K,k);S.add(Z);const te=96,V=new Float32Array(te*3),se=new Float32Array(te*3);for(let W=0;W<te;W++){const ue=W/te*Math.PI*2,he=1.08+W%7*.045,Ee=(W%11-5)*.16;V[W*3]=Math.cos(ue)*he,V[W*3+1]=Ee,V[W*3+2]=Math.sin(ue)*he*.45-.15}se.set(V);const ee=new si,de=new Si(se,3);de.setUsage(Tm),ee.setAttribute("position",de);const X=new Af({size:.042,map:L??void 0,color:16722507,transparent:!0,opacity:.35,blending:io,depthWrite:!1}),$=new Zm(ee,X);T.add($);let Y=0,z=0,I=!0;const J=typeof ResizeObserver<"u"?new ResizeObserver(()=>{if(!E||!p)return;const W=Math.max(p.clientWidth||300,180),ue=Math.max(p.clientHeight||300,180);v.aspect=W/ue,v.updateProjectionMatrix(),E.setSize(W,ue)}):null;J?.observe(p);const De=W=>{if(!I||!E)return;const ue=W*.001,he=u.current,Ee=f.current,_e=he==="speaking"?Math.max(.05,Math.min(1,r.current)):0;Y+=((!Ee&&he==="thinking"?1:0)-Y)*.08;for(let Xe=0;Xe<Ws;Xe++){const Ie=Xe*3;let Ge=Hn[Ie],Ze=Hn[Ie+1],ct=Hn[Ie+2];const dt=_[Xe];if(dt!==0&&_e>.002&&(Ze+=dt*_e*.135,dt<0&&(ct+=_e*.032)),Y>.005){const Bt=Math.hypot(Ge,ct),yt=Math.atan2(ct,Ge)+Y*(.55*Math.sin(ue*2.4+Ze*3.1)),Dt=1+Y*.08*Math.sin(ue*3+Xe*.15);Ge=Math.cos(yt)*Bt*Dt,ct=Math.sin(yt)*Bt*Dt}P[Ie]=Ge,P[Ie+1]=Ze,P[Ie+2]=ct}if(D.needsUpdate=!0,Ee)S.rotation.set(0,0,0),S.position.set(0,0,0),$.rotation.set(0,0,0);else{const Xe=he==="speaking"?_e*.05:0;S.rotation.y=Math.sin(ue*.55)*.18+Math.sin(ue*.23)*.06,S.rotation.x=Math.sin(ue*.42)*.06-Xe,S.rotation.z=Math.cos(ue*.35)*.025,S.position.y=Math.sin(ue*1.15)*.032;const Ie=he==="thinking"?1.85:he==="listening"?.65:.22;$.rotation.y=ue*Ie,$.rotation.z=Math.sin(ue*.4)*.12}const ut=Ee?.5:.5+.5*Math.sin(ue*1.6);he==="speaking"?(x.size=.062+_e*.032,x.opacity=.92+_e*.08,k.opacity=.3+_e*.26,X.opacity=.45+_e*.35):he==="thinking"?(x.size=.062+ut*.012,x.opacity=.88,k.opacity=.18+ut*.14,X.opacity=.62):he==="listening"?(x.size=.064+ut*.01,x.opacity=.94,k.opacity=.34,X.opacity=.55):(x.size=.054+ut*.008,x.opacity=.8+ut*.14,k.opacity=.2+ut*.1,X.opacity=.24+ut*.14),E.render(T,v),z=requestAnimationFrame(De)};return z=requestAnimationFrame(De),()=>{I=!1,cancelAnimationFrame(z),J?.disconnect(),B.dispose(),K.dispose(),ee.dispose(),x.dispose(),k.dispose(),X.dispose(),L?.dispose(),E?.dispose(),p.innerHTML=""}},[r]);const h=s.needs>0;return C.jsxs("div",{className:`reactor cami-stage state-${t}${h?" hot":""}${e?" pulse":""}`,"data-testid":"reactor","data-cami-state":t,role:"img","aria-label":`Cami (${t}): ${s.needs} need you, ${s.ready} ready, ${s.builds_running} builds running`,children:[C.jsxs("svg",{className:"cami-rings",viewBox:"0 0 240 240","aria-hidden":"true",children:[C.jsx("defs",{children:C.jsxs("radialGradient",{id:"cami-core",cx:"50%",cy:"50%",r:"50%",children:[C.jsx("stop",{offset:"0%",stopColor:"#dc143c",stopOpacity:"0.32"}),C.jsx("stop",{offset:"58%",stopColor:"#5c0617",stopOpacity:"0.18"}),C.jsx("stop",{offset:"100%",stopColor:"#050203",stopOpacity:"0"})]})}),C.jsx("circle",{cx:"120",cy:"120",r:"108",fill:"url(#cami-core)"}),C.jsx("circle",{cx:"120",cy:"120",r:"114",className:"rr ring-outer spin slow",strokeDasharray:"3 7"}),C.jsx("circle",{cx:"120",cy:"120",r:"105",className:"rr ring-crimson spin rev",strokeDasharray:"70 26 14 26"}),C.jsx("circle",{cx:"120",cy:"120",r:"96",className:"rr ring-ember spin med",strokeDasharray:"110 48"}),C.jsx("circle",{cx:"120",cy:"120",r:"88",className:"rr ring-thin",strokeDasharray:"2 5"}),C.jsx("circle",{cx:"120",cy:"120",r:"92",className:"ripple ripple-1"}),C.jsx("circle",{cx:"120",cy:"120",r:"92",className:"ripple ripple-2"}),C.jsx("circle",{cx:"120",cy:"120",r:"92",className:"ripple ripple-3"})]}),C.jsx("div",{className:"cami-mount",ref:l,"data-testid":"cami-face"}),C.jsxs("div",{className:"cami-ring-counts",children:[C.jsxs("div",{className:"count-pill count-needs",title:"Needs you",children:[C.jsx(Id,{value:s.needs,testId:"count-needs"}),C.jsx("small",{children:"need you"})]}),C.jsxs("div",{className:"count-pill count-ready",title:"Ready to approve",children:[C.jsx(Id,{value:s.ready,testId:"count-ready"}),C.jsx("small",{children:"ready"})]}),C.jsxs("div",{className:"count-pill count-builds",title:"Builds running",children:[C.jsx(Id,{value:s.builds_running,testId:"count-builds"}),C.jsx("small",{children:"running"})]})]}),C.jsxs("div",{className:"cami-caption",children:[C.jsx("span",{className:"cami-name",children:"CAMI"}),C.jsx("span",{className:"cami-state-tag","data-testid":"cami-state",children:t})]})]})}const h3=12,p3={shield:"Shield AI",skydio:"Skydio",cobot:"Collaborative Robotics",anduril:"Anduril",astranis:"Astranis",whisker:"Whisker",rivian:"Rivian",gofundme:"GoFundMe",podium:"Podium",waymo:"Waymo",zoox:"Zoox",figma:"Figma",rippling:"Rippling",terrapower:"TerraPower",smartsheet:"Smartsheet",starfish:"Starfish Space",nvidia:"NVIDIA"};function Zs(s,e=h3){const t=s.trim().split(/\s+/).filter(Boolean);return t.length<=e?t.join(" "):t.slice(0,e).join(" ").replace(/[,;:\-]+$/,"")+"…"}function bf(s){return s&&s[0].toUpperCase()+s.slice(1)}function bg(s,e){const t=(s??"").trim();if(!t)return e?bf(e.replace(/[:_]+/g," ").trim()):"Needs your decision";const r=t.match(/^Didn't go through:\s*([^:\n]+?):/i);if(r){const p=r[1].replace(/\s*[-–—]\s*/," — ").trim(),g=/by hand/i.test(t)?" — do it by hand?":" — submit failed";return Zs(p+g)}const o=t.match(/^([a-z0-9_-]+):\s*(?:\1\s+)?is ready to deploy/i);if(o){const p=bf(o[1]);return Zs(p+" is ready to deploy — needs keys & approval")}let l=t.replace(/Screenshot:\s*\S+/gi,"").replace(/(?:\/[A-Za-z0-9._-]+){2,}/g,"").replace(/\b[A-Z][A-Z0-9_]{3,}\b/g,"").replace(/\b\d+\)\s*/g,"").replace(/\s+/g," ").trim();const u=l.match(/^([A-Za-z0-9_-]+):\s*\1\b/i);u&&(l=l.slice(u[1].length+1).trim());const h=(l.split(/(?<=[.?!])\s+/)[0]??l).replace(/[,;:\s]+$/,"");return Zs(h||t)}function Ud(s,e){const t=s.trim();if(!t)return"";const r=e.manual_apps??[];for(const l of r){if(l.id===t&&l.company)return l.role?l.company+" — "+l.role:l.company;const u=t.match(/[0-9a-f]{8}-[0-9a-f]{4}/i)?.[0];if(u&&l.url?.includes(u)&&l.company)return l.role?l.company+" — "+l.role:l.company}const o=e.threads?.[t]??"";if(o){const l=o.match(/filler:\s*([^\n]+)/i)?.[1]?.trim();if(l&&l.includes(" - ")&&!l.startsWith("tern "))return l.replace(/\s+-\s+/," — ");const u=o.match(/Didn't go through:\s*([^:\n]+)/i)?.[1]?.trim();if(u)return u.replace(/\s+-\s+/," — ");if(/Rivian/i.test(o))return"Rivian — Intern"}if(/^ab-/i.test(t)){const l=t.slice(3).split("-")[0]?.toLowerCase()??"";return p3[l]??(l?bf(l):"Application")}return/^sim-/i.test(t)?"Application":/^c\d+$/i.test(t)?"Cold email":t.includes("_-_")||t.includes("_")?t.replace(/_-_/g," — ").replace(/_/g," ").replace(/\s+/g," ").trim():t}function m3(s,e,t=Date.now()){const r=(s.text??"").trim(),o=(s.id??"").trim();let l=Ud(o,e),u=r.replace(/^\[[^\]]+\]\s*/,"");const f=u.match(/^([^:]{1,90}):\s*(.*)$/);if(f){const p=f[1].trim(),g=f[2].trim();/^(?:ab-|sim-|c\d+$)/i.test(p)||p===o||p===l?((!l||/^(?:ab-|sim-|c\d+$)/i.test(l))&&(l=Ud(p,e)),u=g):!l&&!/^(?:council|claude|filler)$/i.test(p)&&(l=p.replace(/_-_/g," — ").replace(/_/g," ").trim(),u=g)}u=u.replace(/^(?:council|claude|filler):\s*/i,"");let h;if(/^Screenshot:\s*\//i.test(u))h="Form fill screenshot captured for review";else if(/^approved by Krishaan;\s*draft placed in Gmail/i.test(u))h="Approved — draft placed in Gmail";else if(/^asked Krishaan\s*\(q\d+\):/i.test(u)){const p=u.replace(/^asked Krishaan\s*\(q\d+\):\s*/i,"");h="Needs you: "+bg(p)}else if(/^approve:/i.test(u)){const p=u.replace(/^approve:\s*/i,"");h=Zs("Approved — "+p,14)}else if(/^resume:/i.test(u)){const p=u.replace(/^resume:\s*/i,"");h=Zs(p,14)}else{const p=u.replace(/Screenshot:\s*\S+/gi,"").replace(/(?:\/[A-Za-z0-9._-]+){2,}/g,"").replace(/\b(?:ab-[a-z0-9-]+|sim-[0-9a-f-]+)\b/gi,"").replace(/\s+/g," ").trim();h=Zs(p||"Updated",14)}return(!l||/^(?:ab-|sim-)/i.test(l)||/^c\d+$/i.test(l))&&(l=Ud(l||o,e)||"Activity"),/^(?:activity-\d+|a\d+)$/i.test(l)&&(l=""),{title:l,summary:h,relTime:g3(s.ts,t),rawText:r}}function g3(s,e=Date.now()){if(!s)return"";const t=s.trim();if(!t)return"";const r=/^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}/.test(t)?t.replace(/\s+/,"T"):t,o=Date.parse(r);if(Number.isNaN(o))return t;const l=Math.max(0,Math.floor((e-o)/1e3));if(l<60)return"just now";const u=Math.floor(l/60);if(u<60)return u+"m ago";const f=Math.floor(u/60);if(f<24)return f+"h ago";const h=Math.floor(f/24);return h<30?h+"d ago":new Date(o).toLocaleDateString([],{month:"short",day:"numeric"})}function _c(s,e){const t=Math.max(0,Number(s)||0),r=Number(e)||0;return r<=0?t>0?1:0:Math.min(t/r,1)}function _3(s,e,t){const r=2*Math.PI*t;return{circumference:r,offset:r*(1-_c(s,e))}}const A0={reach:3,target:4,safety:3};function R0(s){return Object.keys(A0).map(e=>{const t=Math.max(0,Number(s?.[e])||0),r=s?.goal?.[e],o=typeof r=="number"&&r>=0?r:A0[e];return{key:e,value:t,goal:o,label:`${t}/${o}`,frac:_c(t,o),over:t>o}})}const vc=s=>`$${(Number(s)||0).toFixed(2)}`;function zi(s){const{name:e,title:t,pulsing:r,accent:o="blue",children:l,extra:u,testId:f=`panel-${e}`}=s;return C.jsxs("section",{className:`panel panel-${e} accent-${o}${r?" pulse":""}`,"data-panel":e,"data-testid":f,"aria-label":t,children:[C.jsx("span",{className:"corner tl"}),C.jsx("span",{className:"corner tr"}),C.jsx("span",{className:"corner bl"}),C.jsx("span",{className:"corner br"}),C.jsxs("header",{className:"panel-head",children:[C.jsx("h2",{children:t}),u]}),C.jsx("div",{className:"panel-body",children:l})]})}const Bi=({children:s})=>C.jsx("p",{className:"empty",children:s});function Pg({value:s,total:e,size:t=72,label:r,sub:o}){const{circumference:u,offset:f}=_3(s,e,30);return C.jsxs("svg",{className:"ring",width:t,height:t,viewBox:"0 0 72 72","aria-hidden":"true",children:[C.jsx("circle",{cx:"36",cy:"36",r:30,className:"ring-track"}),C.jsx("circle",{cx:"36",cy:"36",r:30,className:"ring-fill",strokeDasharray:u,strokeDashoffset:f,transform:"rotate(-90 36 36)"}),C.jsx("text",{x:"36",y:o?36:40,textAnchor:"middle",className:"ring-label",children:r}),o&&C.jsx("text",{x:"36",y:"48",textAnchor:"middle",className:"ring-sub",children:o})]})}function v3({plan:s=[],pulsing:e,open:t}){return C.jsx(zi,{name:"today",title:"Today plan",pulsing:e.has("today"),children:s.length===0?C.jsx(Bi,{children:"Nothing planned for today."}):C.jsx("ul",{className:"list panel-scroll",children:s.map((r,o)=>C.jsx("li",{children:C.jsxs("button",{className:`item${r.done?" done":""}`,"data-testid":`item-${r.id}`,onClick:()=>t({id:r.id??"",title:r.title??"Plan item",detail:r.detail}),children:[C.jsx("span",{className:"tick","aria-label":r.done?"done":"open",children:r.done?"✓":"○"}),C.jsx("span",{children:r.title})]})},r.id??o))})})}function x3({funnel:s=[],metrics:e,pulsing:t}){const r=Math.max(0,...s.map(u=>Number(u.count)||0)),o=(e?.stuck_by_stage??[]).filter(u=>(Number(u.count)||0)>0),l=Math.max(1,...o.map(u=>Number(u.count)||0));return C.jsxs(zi,{name:"funnel",title:"Funnel & stuck",pulsing:t.has("funnel"),children:[s.length===0?C.jsx(Bi,{children:"No funnel data yet."}):C.jsx("ul",{className:"bars panel-scroll",children:s.map((u,f)=>C.jsxs("li",{className:"bar-row",children:[C.jsx("span",{className:"bar-label",children:u.stage}),C.jsx("span",{className:"bar-track",children:C.jsx("span",{className:"bar-fill",style:{width:`${_c(u.count,r)*100}%`}})}),C.jsx("span",{className:"bar-count",children:Number(u.count)||0})]},u.stage??f))}),o.length>0&&C.jsxs("div",{className:"metrics-sub","data-testid":"stuck-by-stage",children:[C.jsx("div",{className:"metrics-sub-head",children:"Where apps are stuck"}),C.jsx("ul",{className:"bars bars-stuck",children:o.map(u=>C.jsxs("li",{className:"bar-row",children:[C.jsx("span",{className:"bar-label",title:u.label,children:u.label}),C.jsx("span",{className:"bar-track",children:C.jsx("span",{className:"bar-fill bar-fill-warn",style:{width:`${_c(u.count,l)*100}%`}})}),C.jsx("span",{className:"bar-count",children:Number(u.count)||0})]},u.stage))})]})]})}function S3(s){if(!s||s.median==null)return"—";const e=s.median>=48?`${(s.median/24).toFixed(1)}d`:`${s.median.toFixed(0)}h`,t=s.average!=null?s.average>=48?`${(s.average/24).toFixed(1)}d`:`${s.average.toFixed(0)}h`:"—";return`${e} med · ${t} avg`}function y3({week:s,metrics:e,pulsing:t}){const r=e?.apps_per_day??[],o=Math.max(1,...r.map(l=>Number(l.count)||0));return C.jsxs(zi,{name:"week",title:"This week",pulsing:t.has("week"),extra:C.jsxs("span",{className:"muted",children:["goal ",R0(s).map(l=>l.goal).join("/")]}),children:[C.jsx("div",{className:"gauges",children:R0(s).map(l=>C.jsxs("div",{className:`gauge${l.over?" over":""}${l.frac>=1?" met":""}`,"data-testid":`gauge-${l.key}`,children:[C.jsx(Pg,{value:l.value,total:l.goal,label:l.label,size:56}),C.jsx("span",{className:"gauge-name",children:l.key})]},l.key))}),e&&C.jsxs("div",{className:"metrics-sub","data-testid":"app-velocity",children:[C.jsxs("div",{className:"metrics-kpis",children:[C.jsxs("span",{className:"kpi",children:[C.jsx("strong",{children:e.apps_today??0})," today"]}),C.jsxs("span",{className:"kpi",children:[C.jsx("strong",{children:e.apps_this_week??0})," / wk"]}),C.jsxs("span",{className:"kpi",title:"Time from found to submitted",children:[C.jsx("strong",{children:S3(e.found_to_submitted_hours)})," found→sub"]})]}),r.length>0&&C.jsx("div",{className:"sparkbars","aria-label":"Applications per day (last 7 days)",children:r.map(l=>C.jsxs("div",{className:"spark-col",title:`${l.date}: ${l.count} apps`,children:[C.jsx("span",{className:"spark-val",children:l.count}),C.jsx("span",{className:"spark-track",children:C.jsx("span",{className:"spark-fill",style:{height:`${Math.max(l.count?14:4,Math.round(l.count/o*100))}%`}})}),C.jsx("span",{className:"spark-day",children:l.date.slice(5)})]},l.date))})]})]})}function M3({builds:s=[],pulsing:e,open:t}){return C.jsx(zi,{name:"builds",title:"Builds",pulsing:e.has("builds"),extra:C.jsxs("span",{className:"muted",children:[s.length," projects · click ring for details"]}),children:s.length===0?C.jsx(Bi,{children:"No builds."}):C.jsx("ul",{className:"rings rings-compact","data-testid":"builds-row",children:s.map((r,o)=>C.jsx("li",{children:C.jsxs("button",{className:`build build-compact state-${r.state}`,"data-testid":`item-${r.id}`,title:`${r.name} (${r.state}) — ${r.phase??0}/${r.phases_total??0}`,onClick:()=>t({id:r.id??"",title:r.name??"Build",build:r}),children:[C.jsx(Pg,{value:r.phase??0,total:r.phases_total??0,label:`${r.phase??0}/${r.phases_total??0}`,size:42}),C.jsx("span",{className:"build-name",children:r.name})]})},r.id??o))})})}function E3({ready:s=[],pulsing:e,open:t,run:r}){const[o,l]=Be.useState(!1),[u,f]=Be.useState(""),h=async p=>{l(!1),f(await r(`approve ${p}`))};return C.jsxs(zi,{name:"ready",title:"Ready to approve",accent:"red",pulsing:e.has("ready"),children:[s.length===0?C.jsx(Bi,{children:"Nothing waiting for approval."}):C.jsx("ul",{className:"list panel-scroll",children:s.map((p,g)=>C.jsx("li",{children:C.jsxs("button",{className:"item","data-testid":`item-${p.id}`,onClick:()=>t({id:p.id??"",title:`${p.company??""}: ${p.title??""}`}),children:[C.jsx("span",{className:`tag tag-${p.kind}`,children:p.kind}),C.jsx("span",{children:p.title}),C.jsx("span",{className:"muted",children:p.company})]})},p.id??g))}),C.jsxs("div",{className:"actions",children:[C.jsx("button",{className:"btn btn-sm","data-testid":"approve-apps",onClick:()=>h("apps"),children:"Approve apps"}),C.jsx("button",{className:"btn btn-sm","data-testid":"approve-emails",onClick:()=>h("emails"),children:"Approve emails"}),o?C.jsxs("span",{className:"confirm",role:"group","aria-label":"Confirm approve all",children:[C.jsx("span",{children:"Approve everything?"}),C.jsx("button",{className:"btn btn-sm btn-red","data-testid":"approve-confirm",onClick:()=>h("all"),children:"Yes, approve all"}),C.jsx("button",{className:"btn btn-sm","data-testid":"approve-cancel",onClick:()=>l(!1),children:"Cancel"})]}):C.jsx("button",{className:"btn btn-sm btn-red","data-testid":"approve-all",onClick:()=>l(!0),children:"Approve all"})]}),u&&C.jsx("p",{className:"result","data-testid":"ready-result",children:u})]})}function T3({need:s,open:e,run:t}){const[r,o]=Be.useState(""),[l,u]=Be.useState(""),[f,h]=Be.useState(!1),p=s.qid??"",g=bg(s.question,s.ref),y=async M=>{const E=M.trim();if(!E)return;const T=await t(`answer ${p} ${E}`);u(T),T.startsWith("Error")||o("")},_=M=>{M.key==="Enter"&&(M.preventDefault(),y(r))};return C.jsxs("li",{className:"need","data-testid":`need-${p}`,children:[C.jsxs("div",{className:"need-head",children:[C.jsx("button",{type:"button",className:"need-headline","data-testid":`item-${p}`,title:g,onClick:()=>e({id:p,title:g,detail:s.question}),children:g}),C.jsx("button",{type:"button",className:"btn-link","data-testid":`details-${p}`,"aria-expanded":f,onClick:()=>h(M=>!M),children:f?"hide":"details"})]}),f&&C.jsxs("div",{className:"need-details","data-testid":`details-body-${p}`,children:[C.jsx("p",{className:"need-full",children:s.question}),C.jsxs("button",{type:"button",className:"btn-link","data-testid":`open-thread-${p}`,onClick:()=>e({id:p,title:g,detail:s.question}),children:["Open thread (",p,")"]})]}),C.jsxs("div",{className:"quick-answers",role:"group","aria-label":`Quick answers for ${p}`,children:[C.jsx("button",{type:"button",className:"btn btn-xs","data-testid":`quick-yes-${p}`,onClick:()=>void y("Yes"),children:"Yes"}),C.jsx("button",{type:"button",className:"btn btn-xs","data-testid":`quick-no-${p}`,onClick:()=>void y("No"),children:"No"}),C.jsx("button",{type:"button",className:"btn btn-xs","data-testid":`quick-manual-${p}`,onClick:()=>void y("I'll do it by hand"),children:"I'll do it by hand"})]}),C.jsxs("div",{className:"answer",children:[C.jsx("input",{"aria-label":`Answer ${p}`,"data-testid":`answer-${p}`,value:r,placeholder:"Or type an answer…",onChange:M=>o(M.target.value),onKeyDown:_}),C.jsx("button",{className:"btn btn-xs","data-testid":`send-${p}`,onClick:()=>void y(r),children:"Send"})]}),l&&C.jsx("p",{className:"result",children:l})]})}function w3({needs:s=[],pulsing:e,open:t,run:r}){return C.jsx(zi,{name:"needs",title:"Needs you",accent:"red",pulsing:e.has("needs"),extra:s.length>0?C.jsxs("span",{className:"muted",children:[s.length," open"]}):void 0,children:s.length===0?C.jsx(Bi,{children:"Nothing needs you right now."}):C.jsx("ul",{className:"list panel-scroll",children:s.map((o,l)=>C.jsx(T3,{need:o,open:t,run:r},o.qid??l))})})}const A3=(s,e)=>(Date.parse((e.ts??"").replace(/\s+/,"T"))||0)-(Date.parse((s.ts??"").replace(/\s+/,"T"))||0);function R3({checks:s=[],activity:e=[],status:t,pulsing:r,open:o}){const[l,u]=Be.useState("activity"),f=[...e].sort(A3);return C.jsx(zi,{name:l==="activity"?"activity":"company",title:l==="activity"?"Activity log":"Company check",pulsing:r.has("activity")||r.has("company"),extra:C.jsxs("div",{className:"tab-bar",role:"tablist","aria-label":"Activity and company checks",children:[C.jsxs("button",{type:"button",role:"tab","aria-selected":l==="activity",className:`tab-btn${l==="activity"?" active":""}`,"data-testid":"tab-activity",onClick:()=>u("activity"),children:["Activity (",f.length,")"]}),C.jsxs("button",{type:"button",role:"tab","aria-selected":l==="company",className:`tab-btn${l==="company"?" active":""}`,"data-testid":"tab-company",onClick:()=>u("company"),children:["Company check (",s.length,")"]})]}),children:l==="activity"?f.length===0?C.jsx(Bi,{children:"No activity yet."}):C.jsx("ol",{className:"list log panel-scroll",children:f.map((h,p)=>{const g=m3(h,t);return C.jsx("li",{children:C.jsxs("button",{className:"item activity-item","data-testid":`item-${h.id}`,onClick:()=>o({id:h.id??"",title:g.title||"Activity",detail:g.rawText}),children:[C.jsx("time",{dateTime:h.ts,children:g.relTime||Ng(h.ts)}),C.jsxs("span",{className:"activity-body",children:[g.title&&C.jsx("strong",{className:"activity-title",children:g.title}),C.jsx("span",{className:"activity-summary",children:g.summary})]})]})},h.id?`${h.id}-${p}`:p)})}):s.length===0?C.jsx(Bi,{children:"No company checks."}):C.jsx("ul",{className:"list panel-scroll",children:s.map((h,p)=>C.jsx("li",{children:C.jsxs("button",{className:"item","data-testid":`item-${h.id}`,onClick:()=>o({id:h.id??"",title:h.company??"Company",detail:h.note}),children:[C.jsx("span",{className:`verdict verdict-${h.verdict}`,children:h.verdict}),C.jsx("span",{children:h.company}),C.jsx("span",{className:"muted",children:h.note})]})},h.id??p))})})}function C3({items:s=[],pulsing:e,run:t,openUrl:r}){const[o,l]=Be.useState({}),[u,f]=Be.useState({}),h=(y,_)=>{const M=y.id??String(_);return!!(y.applied||o[M])},p=s.filter((y,_)=>!h(y,_)).length,g=async(y,_)=>{const M=y.id??String(_);if(!(!y.id||h(y,_)||u[M])){l(E=>({...E,[M]:!0})),f(E=>({...E,[M]:!0}));try{await t(`manual_applied ${y.id}`)}finally{f(E=>({...E,[M]:!1}))}}};return C.jsx(zi,{name:"manual",title:"Manual apps",pulsing:e.has("manual"),extra:C.jsxs("span",{className:"muted",children:[p," left"]}),children:s.length===0?C.jsx(Bi,{children:"No manual apps queued."}):C.jsx("ul",{className:"list manual-list panel-scroll",children:s.map((y,_)=>{const M=y.id??String(_),E=h(y,_);return C.jsxs("li",{className:`manual-row${E?" applied":""}`,"data-testid":`manual-row-${M}`,children:[C.jsx("button",{type:"button",className:`manual-tick${E?" checked":""}`,"data-testid":`tick-${M}`,"aria-pressed":E,"aria-label":`Mark ${y.company??"job"} applied`,disabled:E||!!u[M],onClick:()=>void g(y,_),children:E?"✓":""}),C.jsxs("a",{className:"manual-link","data-testid":`manual-link-${M}`,href:y.url||"#",target:"_blank",rel:"noopener noreferrer",onClick:T=>{T.preventDefault(),y.url&&r(y.url)},children:[C.jsxs("span",{className:"manual-meta",children:[y.num&&C.jsxs("span",{className:"manual-num",children:[y.num,"."]}),C.jsx("strong",{className:"manual-co",children:y.company}),y.site&&C.jsx("span",{className:"tag tag-site",children:y.site})]}),C.jsx("span",{className:"manual-role",children:y.role})]})]},M)})})})}function Ng(s){const e=new Date((s??"").replace(/\s+/,"T"));return isNaN(e.getTime())?s??"":e.toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})}function b3({sel:s,thread:e,onClose:t}){Be.useEffect(()=>{const f=h=>{h.key==="Escape"&&t()};return window.addEventListener("keydown",f),()=>window.removeEventListener("keydown",f)},[t]);const r=s.build,o=r?.phases??[],l=o.length?o.reduce((f,h)=>f+(Number(h.cost)||0),0):r?.cost,u=e??"No thread for this item yet.";return C.jsxs("aside",{className:"drawer","data-testid":"drawer",role:"dialog","aria-label":s.title,children:[C.jsxs("header",{className:"drawer-head",children:[C.jsx("h2",{children:s.title}),C.jsx("button",{className:"btn icon",onClick:t,"aria-label":"Close","data-testid":"drawer-close",children:"×"})]}),s.detail&&C.jsx("p",{className:"detail","data-testid":"drawer-detail",children:s.detail}),r&&C.jsxs(C.Fragment,{children:[C.jsxs("table",{className:"phases","data-testid":"phases-table",children:[C.jsx("thead",{children:C.jsxs("tr",{children:[C.jsx("th",{children:"Phase"}),C.jsx("th",{children:"Engine"}),C.jsx("th",{children:"State"}),C.jsx("th",{children:"Cost"})]})}),C.jsx("tbody",{children:o.map((f,h)=>C.jsxs("tr",{className:`state-${f.state}`,children:[C.jsx("td",{children:f.title}),C.jsx("td",{children:f.engine}),C.jsx("td",{children:f.state}),C.jsx("td",{children:vc(f.cost)})]},h))})]}),C.jsxs("p",{className:"total","data-testid":"total-cost",children:["Total cost: ",vc(l)]})]}),C.jsx("h3",{children:"Thread"}),C.jsx("pre",{className:"thread-text","data-testid":"thread-text",children:u})]})}function P3({hint:s,result:e,onSubmit:t,onClose:r}){const[o,l]=Be.useState(""),u=Be.useRef(null);return Be.useEffect(()=>{u.current?.focus()},[]),C.jsx("div",{className:"overlay",onMouseDown:f=>{f.target===f.currentTarget&&r()},children:C.jsxs("div",{className:"command-bar","data-testid":"command-bar",role:"dialog","aria-label":"Command bar",children:[C.jsx("input",{ref:u,"data-testid":"command-input","aria-label":"Command",value:o,placeholder:"approve apps · answer q1 yes · or ask anything",onChange:f=>l(f.target.value),onKeyDown:f=>{f.key==="Escape"?(f.preventDefault(),r()):f.key==="Enter"&&o.trim()&&(f.preventDefault(),t(o),l(""))}}),s&&C.jsx("p",{className:"hint","data-testid":"command-hint",children:s}),e&&C.jsx("p",{className:"result","data-testid":"command-result",children:e})]})})}function N3({initial:s,onSave:e,onClose:t}){const[r,o]=Be.useState(s?.status_url??""),[l,u]=Be.useState(s?.ntfy_base??"https://ntfy.sh"),[f,h]=Be.useState(""),[p,g]=Be.useState(""),[y,_]=Be.useState(""),[M,E]=Be.useState(s?.cami_api_url??""),[T,v]=Be.useState(""),[S,P]=Be.useState(s?.voice??"nova"),[B,D]=Be.useState(s?.muted??!1),[F,L]=Be.useState(s?.wake_word??!1),[x,b]=Be.useState(s?.reduce_motion??!1),[K,k]=Be.useState(""),[Z,te]=Be.useState(null),[V,se]=Be.useState(""),[ee,de]=Be.useState(null);Be.useEffect(()=>{$t.getHostedUiInfo().then(te).catch(()=>{})},[]);const X=async()=>{const z={status_url:r.trim(),ntfy_base:l.trim(),voice:S,muted:B,wake_word:F,reduce_motion:x,cami_api_url:M.trim()};f&&(z.ntfy_topic=f),p&&(z.password=p),y&&(z.openai_api_key=y),T&&(z.cami_api_password=T);try{await e(z),k("saved")}catch(I){k(`Error: ${String(I)}`)}finally{h(""),g(""),_(""),v("")}},$=async()=>{se("Checking…");try{const z=await $t.checkUpdate();de(z.available?z:null),se(z.available?`Update v${z.version} available`:"Up to date")}catch(z){se(`Update check: ${String(z)}`)}},Y=async()=>{se("Installing update…");try{await $t.installUpdate()}catch(z){se(`Install failed: ${String(z)}`)}};return C.jsx("div",{className:"overlay",children:C.jsxs("form",{className:"settings","data-testid":"settings","aria-label":"Settings",autoComplete:"off",onSubmit:z=>{z.preventDefault(),X()},children:[C.jsx("h2",{children:"Cami Settings"}),C.jsxs("label",{children:["Status URL",C.jsx("input",{"data-testid":"set-status-url",value:r,onChange:z=>o(z.target.value),placeholder:"https://…/data/council/status.json"})]}),C.jsxs("label",{children:["ntfy base",C.jsx("input",{"data-testid":"set-ntfy-base",value:l,onChange:z=>u(z.target.value)})]}),C.jsxs("label",{children:["ntfy topic",C.jsx("input",{type:"password","data-testid":"set-ntfy-topic",value:f,onChange:z=>h(z.target.value),placeholder:s?.has_ntfy_topic?"saved (type to replace)":"not set"})]}),C.jsxs("label",{children:["Password",C.jsx("input",{type:"password","data-testid":"set-password",value:p,onChange:z=>g(z.target.value),placeholder:s?.has_password?"saved (type to replace)":"not set"})]}),C.jsxs("label",{children:["OpenAI API key (voice transcription & TTS)",C.jsx("input",{type:"password","data-testid":"set-openai-key",value:y,onChange:z=>_(z.target.value),placeholder:s?.has_openai_key?"saved or env set (type to replace)":"optional — uses macOS Speech Recognition"})]}),C.jsxs("label",{children:["Cami address (box API)",C.jsx("input",{"data-testid":"set-cami-url",value:M,onChange:z=>E(z.target.value),placeholder:"http://box.tailnet.ts.net:8765"})]}),C.jsxs("label",{children:["Cami password",C.jsx("input",{type:"password","data-testid":"set-cami-password",value:T,onChange:z=>v(z.target.value),placeholder:s?.has_cami_password?"saved (type to replace)":"not set"})]}),C.jsxs("label",{children:["Cami voice (OpenAI TTS)",C.jsxs("select",{"data-testid":"set-voice",value:S,onChange:z=>P(z.target.value),children:[C.jsx("option",{value:"nova",children:"Nova (warm, default)"}),C.jsx("option",{value:"shimmer",children:"Shimmer (soft, bright)"}),C.jsx("option",{value:"coral",children:"Coral (expressive, calm)"})]})]}),C.jsxs("div",{className:"toggle-group",children:[C.jsxs("label",{className:"toggle-row",children:[C.jsx("input",{type:"checkbox","data-testid":"set-wake-word",checked:F,onChange:z=>L(z.target.checked)}),C.jsx("span",{children:'Enable "Hey Cami" wake word (off by default)'})]}),C.jsxs("label",{className:"toggle-row",children:[C.jsx("input",{type:"checkbox","data-testid":"set-reduce-motion",checked:x,onChange:z=>b(z.target.checked)}),C.jsx("span",{children:"Reduce motion (minimal animation & glow)"})]}),C.jsxs("label",{className:"toggle-row",children:[C.jsx("input",{type:"checkbox","data-testid":"set-muted",checked:B,onChange:z=>D(z.target.checked)}),C.jsx("span",{children:"Mute Cami voice output"})]})]}),C.jsxs("div",{className:"update-row",children:[C.jsxs("span",{className:"muted",children:["UI: ",Z?.available?`hosted (${Z.version??"cached"})`:"bundled v0.5.0"]}),C.jsx("button",{type:"button",className:"btn btn-xs","data-testid":"check-update",onClick:()=>void $(),children:"Check updates"}),ee?.available&&C.jsxs("button",{type:"button",className:"btn btn-xs btn-red","data-testid":"install-update",onClick:()=>void Y(),children:["Install v",ee.version]})]}),V&&C.jsx("p",{className:"result","data-testid":"update-msg",children:V}),C.jsxs("div",{className:"actions",children:[C.jsx("button",{type:"submit",className:"btn","data-testid":"settings-save",children:"Save"}),t&&C.jsx("button",{type:"button",className:"btn",onClick:t,"data-testid":"settings-close",children:"Close"})]}),K&&C.jsx("p",{className:"result","data-testid":"settings-msg",children:K})]})})}const Ka=({d:s})=>C.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:C.jsx("path",{d:s})}),L3="M11 5 6 9H2v6h4l5 4V5z",D3="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14",I3="m16 9 6 6m0-6-6 6",U3="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3zM19 10v2a7 7 0 0 1-14 0v-2M12 19v3",F3="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1",O3="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0",k3="M23 4v6h-6M1 20v-6h6M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15";function B3({conn:s,generatedAt:e,camiState:t,muted:r,pushState:o,onEnablePush:l,onRefresh:u,onToggleMute:f,onMic:h,onSettings:p}){const g=o==="enabled"?"Push notifications ON":o==="needs-home-screen"?"Add to Home Screen in Safari to enable iOS push":"Enable push notifications";return C.jsxs("div",{className:"strip","data-testid":"status-strip",children:[C.jsx("span",{className:"brand",children:"CAMI"}),C.jsxs("span",{className:`conn conn-${s}`,"data-testid":"conn",children:[C.jsx("i",{className:"dot"}),s]}),C.jsx("span",{className:"muted strip-updated","data-testid":"updated",children:e?Ng(e):"never"}),C.jsx("span",{className:`state-pill state-${t} strip-state`,children:t}),C.jsx("span",{className:"spacer"}),C.jsx("button",{className:`btn icon${o==="enabled"?" btn-push-on":""}`,onClick:l,"aria-label":g,title:g,"data-testid":"push-toggle",children:C.jsx(Ka,{d:O3})}),C.jsx("button",{className:"btn icon",onClick:u,"aria-label":"Refresh",title:"Refresh status","data-testid":"refresh",children:C.jsx(Ka,{d:k3})}),C.jsx("button",{className:`btn icon${r?" btn-muted":""}`,onClick:f,"aria-label":r?"Unmute Cami":"Mute Cami",title:r?"Unmute voice":"Mute voice","data-testid":"mute-toggle",children:C.jsx(Ka,{d:L3+(r?I3:D3)})}),C.jsx("button",{className:"btn icon",onClick:h,"aria-label":"Voice",title:"Talk to Cami","data-testid":"mic",children:C.jsx(Ka,{d:U3})}),C.jsx("button",{className:"btn icon",onClick:p,"aria-label":"Settings",title:"Settings","data-testid":"open-settings",children:C.jsx(Ka,{d:F3})})]})}function z3({text:s}){return C.jsxs("div",{className:"reply","data-testid":"reply-panel","aria-live":"polite",children:[C.jsx("span",{className:"reply-label",children:"CAMI"}),C.jsx("p",{"data-testid":"reply-text",children:s||"Ask Cami below or tap mic."})]})}const H3=3e3,Xl=({label:s,children:e})=>C.jsxs("div",{className:"cami-field",children:[C.jsx("span",{className:"cami-label","data-label":s,children:s}),C.jsx("span",{className:"cami-value",children:e})]});function G3({t:s,onStop:e}){return C.jsxs("li",{className:"cami-card","data-testid":"cami-task-card",children:[C.jsxs("div",{className:"cami-card-head",children:[C.jsx("strong",{className:"cami-goal",children:s.goal}),C.jsx("button",{type:"button",className:"btn btn-xs btn-red","data-testid":"cami-stop",onClick:()=>e(s.id),children:"Stop"})]}),s.status&&s.status!=="running"&&C.jsx("span",{className:"tag cami-status",children:s.status}),C.jsx(Xl,{label:"Step",children:s.step||"-"}),C.jsx(Xl,{label:"Tool",children:s.tool||"-"}),C.jsx(Xl,{label:"Cost",children:vc(s.cost)}),C.jsx(Xl,{label:"Log",children:C.jsx("ul",{className:"cami-log",children:(s.log??[]).slice(-3).map((t,r)=>C.jsx("li",{children:t},r))})})]})}function V3({data:s,error:e,onStop:t}){const r=s?.running??[],o=s?.history??[];return C.jsx(zi,{name:"tasks",title:"Cami tasks",pulsing:!1,testId:"cami-tasks-panel",children:C.jsxs("div",{className:"panel-scroll",children:[e&&C.jsx("p",{className:"result","data-testid":"cami-error",children:e}),r.length===0?C.jsx(Bi,{children:"Cami isn't working on anything."}):C.jsx("ul",{className:"list",children:r.map(l=>C.jsx(G3,{t:l,onStop:t},l.id))}),o.length>0&&C.jsxs(C.Fragment,{children:[C.jsx("h3",{className:"cami-sub",children:"History"}),C.jsx("ul",{className:"list cami-history",children:o.map(l=>C.jsxs("li",{className:"cami-history-row",children:[C.jsx("span",{className:"cami-goal",children:l.goal}),C.jsx("span",{className:"muted",children:l.status}),C.jsx("span",{className:"muted",children:vc(l.cost)})]},l.id))})]})]})})}function W3({camiUrl:s,data:e,onTakeover:t,onHandback:r}){const o=e?.browser??null;return C.jsxs(zi,{name:"live",title:"Live browser",pulsing:!1,testId:"cami-live-panel",children:[C.jsx("p",{className:"cami-owner","data-testid":"cami-owner",children:o?`Browser: ${o.goal}`:"Browser: idle"}),C.jsxs("div",{className:"cami-live-controls",children:[C.jsx("span",{className:"muted","data-testid":"cami-mode",children:o?o.mode==="human"?"Mode: you're driving":"Mode: Cami is driving":"Mode: -"}),C.jsx("button",{type:"button",className:"btn btn-xs","data-testid":"cami-takeover",disabled:!o||o.mode==="human",onClick:t,children:"Take over"}),C.jsx("button",{type:"button",className:"btn btn-xs","data-testid":"cami-handback",disabled:!o||o.mode!=="human",onClick:r,children:"Hand back"})]}),s?C.jsx("iframe",{className:"cami-live","data-testid":"cami-live-frame",title:"Cami live browser",src:`${s}/live`,sandbox:"allow-scripts allow-same-origin allow-forms"}):C.jsx(Bi,{children:"Set the Cami address in Settings."})]})}function X3(){const[s,e]=Be.useState(null),[t,r]=Be.useState(""),o=Be.useCallback(async()=>{try{e(await $t.camiTasks()),r("")}catch(u){r(String(u))}},[]);Be.useEffect(()=>{o();const u=window.setInterval(()=>void o(),H3);return()=>window.clearInterval(u)},[o]);const l=Be.useCallback(async u=>{try{const f=await u;r(f.error??"")}catch(f){r(String(f))}await o()},[o]);return{data:s,error:t,act:l}}const q3={needs:0,ready:0,builds_running:0},j3=2e4,$3="Cami didn't answer yet — check back in a moment.";function Y3({onUnlocked:s}){const[e,t]=Be.useState(""),[r,o]=Be.useState(!0),[l,u]=Be.useState(!1),[f,h]=Be.useState(Od()),p=async g=>{if(g.preventDefault(),!!e.trim()){u(!0),h("");try{L0(e,r);const y=await $s(e);s(y)}catch{yv(),h(Od()||"Wrong password — couldn't decrypt Cami HUD.")}finally{u(!1)}}};return C.jsx("div",{className:"unlock-wrap",children:C.jsxs("form",{className:"unlock-card",onSubmit:g=>void p(g),children:[C.jsx("div",{className:"unlock-brand",children:"CAMI HUD"}),C.jsx("p",{className:"unlock-sub",children:"Private council & approvals console. Enter your dashboard password to decrypt."}),C.jsx("input",{className:"unlock-input",type:"password",autoComplete:"current-password",placeholder:"Dashboard password",value:e,onChange:g=>t(g.target.value),autoFocus:!0}),C.jsxs("label",{className:"unlock-remember",children:[C.jsx("input",{type:"checkbox",checked:r,onChange:g=>o(g.target.checked)}),C.jsx("span",{children:"Remember on this device"})]}),f&&C.jsx("p",{className:"unlock-err",children:f}),C.jsx("button",{className:"btn unlock-btn",type:"submit",disabled:l||!e.trim(),children:l?"Decrypting…":"Unlock Cami"})]})})}function K3(){const[s,e]=Be.useState(()=>!Qs()),[t,r]=Be.useState(null),[o,l]=Be.useState("connecting"),[u,f]=Be.useState(null),[h,p]=Be.useState(!1),[g,y]=Be.useState(null),[_,M]=Be.useState(null),[E,T]=Be.useState(""),[v,S]=Be.useState(""),[P,B]=Be.useState(""),[D,F]=Be.useState("idle"),[L,x]=Be.useState("prompt"),[b,K]=Be.useState("cami"),{pulsing:k,pulse:Z}=Dv(),te=X3(),V=Be.useRef(0),se=Be.useRef(null);se.current=u;const ee=Be.useRef(null),de=Be.useRef(null);de.current||(de.current=new Fv($t,V,Ie=>{F(Ge=>Ie?"speaking":Ge==="speaking"?"idle":Ge)}));const X=Be.useCallback(async Ie=>{try{const Ge=await $t.runCommand(Ie),Ze=Ge.kind==="ask"||Ge.kind==="cami";Ze&&(F("thinking"),ee.current!==null&&window.clearTimeout(ee.current),ee.current=window.setTimeout(()=>{ee.current=null,F(dt=>dt!=="thinking"?dt:(B($3),"idle"))},j3));const ct=Ze?Ge.body_preview.replace(/^(ask|cami)\s+/,""):Ge.body_preview;return Ze?`Asked Cami: ${ct}`:`Sent: ${ct}`}catch(Ge){return F("idle"),`Error: ${String(Ge)}`}},[]),$=Be.useCallback(async Ie=>{M(Ze=>({hint:Ze?.hint,result:"…"}));const Ge=await X(Ie);M(Ze=>Ze?{...Ze,result:Ge}:{result:Ge})},[X]),Y=async Ie=>{Ie.preventDefault();const Ge=E.trim();if(!Ge)return;T(""),S("Sending…");const Ze=await X(Ge);S(Ze)},z=Be.useCallback(()=>{de.current?.stop(),Iv({onFinal:Ge=>{S(`Heard: ${Ge}`),X(Ge).then(S)},onError:Ge=>{F("idle"),S(Ge)},onEnd:()=>{F(Ge=>Ge==="listening"?"idle":Ge)}})?(F("listening"),S("Listening…")):(F("idle"),S(O0))},[X]),I=Be.useCallback(async()=>{const Ie=!(se.current?.muted??!0);Ie&&de.current?.stop(),f(Ge=>Ge&&{...Ge,muted:Ie});try{await $t.saveSettings({muted:Ie}),f(await $t.getSettings())}catch{}},[]),J=Be.useCallback(async()=>{const Ie=await Nv();x(Ie.state),B(Ie.message)},[]),De=Be.useCallback(()=>{$s().catch(()=>{})},[]);Be.useEffect(()=>{vm().then(x)},[]),Be.useEffect(()=>{let Ie=!0;const Ge=de.current,Ze=[$t.on("status",ct=>{r(ct),e(!1),Z(ct.changed??[])}),$t.on("reply",ct=>{ee.current!==null&&(window.clearTimeout(ee.current),ee.current=null);const dt=Ov(ct.text);B(dt?dt.show||dt.say:ct.text),F("idle"),dt&&kv(dt.action)&&$t.openTarget(dt.action).catch(yt=>B(`Couldn't open that: ${String(yt)}`));const Bt=se.current;Ge.playReply(dt?dt.say:ct.text,{muted:Bt?.muted??!0,voice:Bt?.voice??"nova"})}),$t.on("conn",ct=>l(ct.state)),$t.on("voice-start",()=>z())];return Promise.all([$t.getStatus().catch(()=>null),$t.getSettings().catch(()=>null)]).then(([ct,dt])=>{Ie&&(ct?(r(ct),e(!1)):(!Qs()||Od())&&e(!0),f(dt))}),()=>{Ie=!1,Ge.stop(),ee.current!==null&&window.clearTimeout(ee.current),Ze.forEach(ct=>void ct.then(dt=>dt()))}},[Z,z]),Be.useEffect(()=>{const Ie=Ge=>{(Ge.metaKey||Ge.ctrlKey)&&Ge.key.toLowerCase()==="k"&&(Ge.preventDefault(),M(Ze=>Ze??{}))};return window.addEventListener("keydown",Ie),()=>window.removeEventListener("keydown",Ie)},[]);const W=Be.useCallback(()=>y(null),[]);if(s)return C.jsx(Y3,{onUnlocked:Ie=>{r(Ie),e(!1),$t.getSettings().then(f),vm().then(x)}});const ue=async Ie=>{await $t.saveSettings(Ie),f(await $t.getSettings())},he=t?.status??{},Ee=t?.counts??q3,_e=["needs","ready","builds"].some(Ie=>k.has(Ie)),He=u?.reduce_motion??!1,ut=u?.muted??!0,Xe=Ee.needs+Ee.ready;return C.jsxs("div",{className:`hud hud-web tab-${b}${He?" reduce-motion":""}`,children:[C.jsx(B3,{conn:o,generatedAt:he.generated_at,camiState:D,muted:ut,pushState:L,onEnablePush:()=>void J(),onRefresh:De,onToggleMute:()=>void I(),onMic:z,onSettings:()=>p(!0)}),C.jsxs("main",{className:"grid",children:[C.jsxs("div",{className:"col col-left",children:[C.jsx("div",{className:"m-sec m-tasks",children:C.jsx(v3,{plan:he.today?.plan,pulsing:k,open:y})}),C.jsxs("div",{className:"m-sec m-activity",children:[C.jsx(x3,{funnel:he.funnel,metrics:he.app_metrics,pulsing:k}),C.jsx(y3,{week:he.week,metrics:he.app_metrics,pulsing:k})]}),C.jsx("div",{className:"m-sec m-tasks",children:C.jsx(V3,{data:te.data,error:te.error,onStop:Ie=>void te.act($t.camiStop(Ie))})})]}),C.jsxs("div",{className:"col col-center",children:[C.jsxs("div",{className:"m-sec m-cami",children:[C.jsx(f3,{counts:Ee,pulsing:_e,state:D,audioLevelRef:V,reduceMotion:He}),C.jsx(z3,{text:P}),C.jsxs("form",{className:"quick-ask",onSubmit:Ie=>void Y(Ie),children:[C.jsx("input",{className:"quick-ask-input",type:"text",placeholder:"Ask Cami or type a command…",value:E,onChange:Ie=>T(Ie.target.value)}),C.jsx("button",{className:"btn",type:"submit",disabled:!E.trim(),children:"Send"})]}),v&&C.jsx("div",{className:"quick-status",children:v})]}),C.jsx("div",{className:"m-sec m-activity",children:C.jsx(R3,{checks:he.company_check,activity:he.activity,status:he,pulsing:k,open:y})})]}),C.jsxs("div",{className:"col col-right",children:[C.jsx("div",{className:"m-sec m-needs",children:C.jsx(w3,{needs:he.needs,pulsing:k,open:y,run:X})}),C.jsx("div",{className:"m-sec m-needs m-cami",children:C.jsx(E3,{ready:he.ready,pulsing:k,open:y,run:X})}),C.jsx("div",{className:"m-sec m-needs",children:C.jsx(C3,{items:he.manual_apps,pulsing:k,run:X,openUrl:$t.openUrl})}),u?.cami_api_url&&C.jsx("div",{className:"m-sec m-tasks",children:C.jsx(W3,{camiUrl:u.cami_api_url,data:te.data,onTakeover:()=>void te.act($t.camiTakeover()),onHandback:()=>void te.act($t.camiHandback())})})]}),C.jsx("div",{className:"col-builds m-sec m-tasks",children:C.jsx(M3,{builds:he.builds,pulsing:k,open:y})})]}),C.jsxs("nav",{className:"mobile-tabs","aria-label":"Cami HUD tabs",children:[C.jsx("button",{type:"button",className:`mtab${b==="cami"?" active":""}`,onClick:()=>K("cami"),children:C.jsx("span",{children:"Cami"})}),C.jsxs("button",{type:"button",className:`mtab${b==="needs"?" active":""}`,onClick:()=>K("needs"),children:[C.jsx("span",{children:"Needs you"}),Xe>0&&C.jsx("em",{className:"mtab-badge",children:Xe})]}),C.jsxs("button",{type:"button",className:`mtab${b==="tasks"?" active":""}`,onClick:()=>K("tasks"),children:[C.jsx("span",{children:"Tasks"}),Ee.builds_running>0&&C.jsx("em",{className:"mtab-badge",children:Ee.builds_running})]}),C.jsx("button",{type:"button",className:`mtab${b==="activity"?" active":""}`,onClick:()=>K("activity"),children:C.jsx("span",{children:"Activity"})})]}),g&&C.jsx(b3,{sel:g,thread:he.threads?.[g.id],onClose:W}),_&&C.jsx(P3,{hint:_.hint,result:_.result,onSubmit:Ie=>void $(Ie),onClose:()=>M(null)}),h&&C.jsx(N3,{initial:u,onSave:ue,onClose:()=>p(!1)})]})}class Z3 extends Be.Component{state={error:""};static getDerivedStateFromError(e){return{error:String(e)}}render(){return this.state.error?C.jsx("div",{className:"unlock-wrap",children:C.jsxs("div",{className:"unlock-card",children:[C.jsx("div",{className:"unlock-brand",children:"CAMI HUD"}),C.jsxs("p",{className:"unlock-err",children:["Something went wrong: ",this.state.error]}),C.jsx("button",{className:"btn unlock-btn",onClick:()=>window.location.reload(),children:"Reload"})]})}):this.props.children}}"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});const C0=document.getElementById("root");C0&&vv.createRoot(C0).render(C.jsx(Be.StrictMode,{children:C.jsx(Z3,{children:C.jsx(K3,{})})}));
