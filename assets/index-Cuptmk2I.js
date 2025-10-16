(function(){const f=document.createElement("link").relList;if(f&&f.supports&&f.supports("modulepreload"))return;for(const w of document.querySelectorAll('link[rel="modulepreload"]'))c(w);new MutationObserver(w=>{for(const O of w)if(O.type==="childList")for(const H of O.addedNodes)H.tagName==="LINK"&&H.rel==="modulepreload"&&c(H)}).observe(document,{childList:!0,subtree:!0});function g(w){const O={};return w.integrity&&(O.integrity=w.integrity),w.referrerPolicy&&(O.referrerPolicy=w.referrerPolicy),w.crossOrigin==="use-credentials"?O.credentials="include":w.crossOrigin==="anonymous"?O.credentials="omit":O.credentials="same-origin",O}function c(w){if(w.ep)return;w.ep=!0;const O=g(w);fetch(w.href,O)}})();function gm(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var ko={exports:{}},ql={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var kf;function mm(){if(kf)return ql;kf=1;var s=Symbol.for("react.transitional.element"),f=Symbol.for("react.fragment");function g(c,w,O){var H=null;if(O!==void 0&&(H=""+O),w.key!==void 0&&(H=""+w.key),"key"in w){O={};for(var z in w)z!=="key"&&(O[z]=w[z])}else O=w;return w=O.ref,{$$typeof:s,type:c,key:H,ref:w!==void 0?w:null,props:O}}return ql.Fragment=f,ql.jsx=g,ql.jsxs=g,ql}var wf;function Xf(){return wf||(wf=1,ko.exports=mm()),ko.exports}var r=Xf(),wo={exports:{}},De={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jf;function ym(){if(jf)return De;jf=1;var s=Symbol.for("react.transitional.element"),f=Symbol.for("react.portal"),g=Symbol.for("react.fragment"),c=Symbol.for("react.strict_mode"),w=Symbol.for("react.profiler"),O=Symbol.for("react.consumer"),H=Symbol.for("react.context"),z=Symbol.for("react.forward_ref"),b=Symbol.for("react.suspense"),y=Symbol.for("react.memo"),M=Symbol.for("react.lazy"),P=Symbol.iterator;function U(h){return h===null||typeof h!="object"?null:(h=P&&h[P]||h["@@iterator"],typeof h=="function"?h:null)}var I={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},fe=Object.assign,be={};function we(h,N,E){this.props=h,this.context=N,this.refs=be,this.updater=E||I}we.prototype.isReactComponent={},we.prototype.setState=function(h,N){if(typeof h!="object"&&typeof h!="function"&&h!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,h,N,"setState")},we.prototype.forceUpdate=function(h){this.updater.enqueueForceUpdate(this,h,"forceUpdate")};function Re(){}Re.prototype=we.prototype;function Ze(h,N,E){this.props=h,this.context=N,this.refs=be,this.updater=E||I}var W=Ze.prototype=new Re;W.constructor=Ze,fe(W,we.prototype),W.isPureReactComponent=!0;var te=Array.isArray,q={H:null,A:null,T:null,S:null,V:null},ee=Object.prototype.hasOwnProperty;function X(h,N,E,L,Y,Q){return E=Q.ref,{$$typeof:s,type:h,key:N,ref:E!==void 0?E:null,props:Q}}function p(h,N){return X(h.type,N,void 0,void 0,void 0,h.props)}function C(h){return typeof h=="object"&&h!==null&&h.$$typeof===s}function j(h){var N={"=":"=0",":":"=2"};return"$"+h.replace(/[=:]/g,function(E){return N[E]})}var J=/\/+/g;function Z(h,N){return typeof h=="object"&&h!==null&&h.key!=null?j(""+h.key):N.toString(36)}function F(){}function K(h){switch(h.status){case"fulfilled":return h.value;case"rejected":throw h.reason;default:switch(typeof h.status=="string"?h.then(F,F):(h.status="pending",h.then(function(N){h.status==="pending"&&(h.status="fulfilled",h.value=N)},function(N){h.status==="pending"&&(h.status="rejected",h.reason=N)})),h.status){case"fulfilled":return h.value;case"rejected":throw h.reason}}throw h}function ae(h,N,E,L,Y){var Q=typeof h;(Q==="undefined"||Q==="boolean")&&(h=null);var V=!1;if(h===null)V=!0;else switch(Q){case"bigint":case"string":case"number":V=!0;break;case"object":switch(h.$$typeof){case s:case f:V=!0;break;case M:return V=h._init,ae(V(h._payload),N,E,L,Y)}}if(V)return Y=Y(h),V=L===""?"."+Z(h,0):L,te(Y)?(E="",V!=null&&(E=V.replace(J,"$&/")+"/"),ae(Y,N,E,"",function(Se){return Se})):Y!=null&&(C(Y)&&(Y=p(Y,E+(Y.key==null||h&&h.key===Y.key?"":(""+Y.key).replace(J,"$&/")+"/")+V)),N.push(Y)),1;V=0;var le=L===""?".":L+":";if(te(h))for(var ve=0;ve<h.length;ve++)L=h[ve],Q=le+Z(L,ve),V+=ae(L,N,E,Q,Y);else if(ve=U(h),typeof ve=="function")for(h=ve.call(h),ve=0;!(L=h.next()).done;)L=L.value,Q=le+Z(L,ve++),V+=ae(L,N,E,Q,Y);else if(Q==="object"){if(typeof h.then=="function")return ae(K(h),N,E,L,Y);throw N=String(h),Error("Objects are not valid as a React child (found: "+(N==="[object Object]"?"object with keys {"+Object.keys(h).join(", ")+"}":N)+"). If you meant to render a collection of children, use an array instead.")}return V}function x(h,N,E){if(h==null)return h;var L=[],Y=0;return ae(h,L,"","",function(Q){return N.call(E,Q,Y++)}),L}function A(h){if(h._status===-1){var N=h._result;N=N(),N.then(function(E){(h._status===0||h._status===-1)&&(h._status=1,h._result=E)},function(E){(h._status===0||h._status===-1)&&(h._status=2,h._result=E)}),h._status===-1&&(h._status=0,h._result=N)}if(h._status===1)return h._result.default;throw h._result}var G=typeof reportError=="function"?reportError:function(h){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var N=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof h=="object"&&h!==null&&typeof h.message=="string"?String(h.message):String(h),error:h});if(!window.dispatchEvent(N))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",h);return}console.error(h)};function ie(){}return De.Children={map:x,forEach:function(h,N,E){x(h,function(){N.apply(this,arguments)},E)},count:function(h){var N=0;return x(h,function(){N++}),N},toArray:function(h){return x(h,function(N){return N})||[]},only:function(h){if(!C(h))throw Error("React.Children.only expected to receive a single React element child.");return h}},De.Component=we,De.Fragment=g,De.Profiler=w,De.PureComponent=Ze,De.StrictMode=c,De.Suspense=b,De.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=q,De.__COMPILER_RUNTIME={__proto__:null,c:function(h){return q.H.useMemoCache(h)}},De.cache=function(h){return function(){return h.apply(null,arguments)}},De.cloneElement=function(h,N,E){if(h==null)throw Error("The argument must be a React element, but you passed "+h+".");var L=fe({},h.props),Y=h.key,Q=void 0;if(N!=null)for(V in N.ref!==void 0&&(Q=void 0),N.key!==void 0&&(Y=""+N.key),N)!ee.call(N,V)||V==="key"||V==="__self"||V==="__source"||V==="ref"&&N.ref===void 0||(L[V]=N[V]);var V=arguments.length-2;if(V===1)L.children=E;else if(1<V){for(var le=Array(V),ve=0;ve<V;ve++)le[ve]=arguments[ve+2];L.children=le}return X(h.type,Y,void 0,void 0,Q,L)},De.createContext=function(h){return h={$$typeof:H,_currentValue:h,_currentValue2:h,_threadCount:0,Provider:null,Consumer:null},h.Provider=h,h.Consumer={$$typeof:O,_context:h},h},De.createElement=function(h,N,E){var L,Y={},Q=null;if(N!=null)for(L in N.key!==void 0&&(Q=""+N.key),N)ee.call(N,L)&&L!=="key"&&L!=="__self"&&L!=="__source"&&(Y[L]=N[L]);var V=arguments.length-2;if(V===1)Y.children=E;else if(1<V){for(var le=Array(V),ve=0;ve<V;ve++)le[ve]=arguments[ve+2];Y.children=le}if(h&&h.defaultProps)for(L in V=h.defaultProps,V)Y[L]===void 0&&(Y[L]=V[L]);return X(h,Q,void 0,void 0,null,Y)},De.createRef=function(){return{current:null}},De.forwardRef=function(h){return{$$typeof:z,render:h}},De.isValidElement=C,De.lazy=function(h){return{$$typeof:M,_payload:{_status:-1,_result:h},_init:A}},De.memo=function(h,N){return{$$typeof:y,type:h,compare:N===void 0?null:N}},De.startTransition=function(h){var N=q.T,E={};q.T=E;try{var L=h(),Y=q.S;Y!==null&&Y(E,L),typeof L=="object"&&L!==null&&typeof L.then=="function"&&L.then(ie,G)}catch(Q){G(Q)}finally{q.T=N}},De.unstable_useCacheRefresh=function(){return q.H.useCacheRefresh()},De.use=function(h){return q.H.use(h)},De.useActionState=function(h,N,E){return q.H.useActionState(h,N,E)},De.useCallback=function(h,N){return q.H.useCallback(h,N)},De.useContext=function(h){return q.H.useContext(h)},De.useDebugValue=function(){},De.useDeferredValue=function(h,N){return q.H.useDeferredValue(h,N)},De.useEffect=function(h,N,E){var L=q.H;if(typeof E=="function")throw Error("useEffect CRUD overload is not enabled in this build of React.");return L.useEffect(h,N)},De.useId=function(){return q.H.useId()},De.useImperativeHandle=function(h,N,E){return q.H.useImperativeHandle(h,N,E)},De.useInsertionEffect=function(h,N){return q.H.useInsertionEffect(h,N)},De.useLayoutEffect=function(h,N){return q.H.useLayoutEffect(h,N)},De.useMemo=function(h,N){return q.H.useMemo(h,N)},De.useOptimistic=function(h,N){return q.H.useOptimistic(h,N)},De.useReducer=function(h,N,E){return q.H.useReducer(h,N,E)},De.useRef=function(h){return q.H.useRef(h)},De.useState=function(h){return q.H.useState(h)},De.useSyncExternalStore=function(h,N,E){return q.H.useSyncExternalStore(h,N,E)},De.useTransition=function(){return q.H.useTransition()},De.version="19.1.0",De}var Nf;function Zl(){return Nf||(Nf=1,wo.exports=ym()),wo.exports}var ye=Zl();const La=gm(ye);var jo={exports:{}},Yl={},No={exports:{}},Mo={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mf;function pm(){return Mf||(Mf=1,function(s){function f(x,A){var G=x.length;x.push(A);e:for(;0<G;){var ie=G-1>>>1,h=x[ie];if(0<w(h,A))x[ie]=A,x[G]=h,G=ie;else break e}}function g(x){return x.length===0?null:x[0]}function c(x){if(x.length===0)return null;var A=x[0],G=x.pop();if(G!==A){x[0]=G;e:for(var ie=0,h=x.length,N=h>>>1;ie<N;){var E=2*(ie+1)-1,L=x[E],Y=E+1,Q=x[Y];if(0>w(L,G))Y<h&&0>w(Q,L)?(x[ie]=Q,x[Y]=G,ie=Y):(x[ie]=L,x[E]=G,ie=E);else if(Y<h&&0>w(Q,G))x[ie]=Q,x[Y]=G,ie=Y;else break e}}return A}function w(x,A){var G=x.sortIndex-A.sortIndex;return G!==0?G:x.id-A.id}if(s.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var O=performance;s.unstable_now=function(){return O.now()}}else{var H=Date,z=H.now();s.unstable_now=function(){return H.now()-z}}var b=[],y=[],M=1,P=null,U=3,I=!1,fe=!1,be=!1,we=!1,Re=typeof setTimeout=="function"?setTimeout:null,Ze=typeof clearTimeout=="function"?clearTimeout:null,W=typeof setImmediate<"u"?setImmediate:null;function te(x){for(var A=g(y);A!==null;){if(A.callback===null)c(y);else if(A.startTime<=x)c(y),A.sortIndex=A.expirationTime,f(b,A);else break;A=g(y)}}function q(x){if(be=!1,te(x),!fe)if(g(b)!==null)fe=!0,ee||(ee=!0,Z());else{var A=g(y);A!==null&&ae(q,A.startTime-x)}}var ee=!1,X=-1,p=5,C=-1;function j(){return we?!0:!(s.unstable_now()-C<p)}function J(){if(we=!1,ee){var x=s.unstable_now();C=x;var A=!0;try{e:{fe=!1,be&&(be=!1,Ze(X),X=-1),I=!0;var G=U;try{t:{for(te(x),P=g(b);P!==null&&!(P.expirationTime>x&&j());){var ie=P.callback;if(typeof ie=="function"){P.callback=null,U=P.priorityLevel;var h=ie(P.expirationTime<=x);if(x=s.unstable_now(),typeof h=="function"){P.callback=h,te(x),A=!0;break t}P===g(b)&&c(b),te(x)}else c(b);P=g(b)}if(P!==null)A=!0;else{var N=g(y);N!==null&&ae(q,N.startTime-x),A=!1}}break e}finally{P=null,U=G,I=!1}A=void 0}}finally{A?Z():ee=!1}}}var Z;if(typeof W=="function")Z=function(){W(J)};else if(typeof MessageChannel<"u"){var F=new MessageChannel,K=F.port2;F.port1.onmessage=J,Z=function(){K.postMessage(null)}}else Z=function(){Re(J,0)};function ae(x,A){X=Re(function(){x(s.unstable_now())},A)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(x){x.callback=null},s.unstable_forceFrameRate=function(x){0>x||125<x?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):p=0<x?Math.floor(1e3/x):5},s.unstable_getCurrentPriorityLevel=function(){return U},s.unstable_next=function(x){switch(U){case 1:case 2:case 3:var A=3;break;default:A=U}var G=U;U=A;try{return x()}finally{U=G}},s.unstable_requestPaint=function(){we=!0},s.unstable_runWithPriority=function(x,A){switch(x){case 1:case 2:case 3:case 4:case 5:break;default:x=3}var G=U;U=x;try{return A()}finally{U=G}},s.unstable_scheduleCallback=function(x,A,G){var ie=s.unstable_now();switch(typeof G=="object"&&G!==null?(G=G.delay,G=typeof G=="number"&&0<G?ie+G:ie):G=ie,x){case 1:var h=-1;break;case 2:h=250;break;case 5:h=1073741823;break;case 4:h=1e4;break;default:h=5e3}return h=G+h,x={id:M++,callback:A,priorityLevel:x,startTime:G,expirationTime:h,sortIndex:-1},G>ie?(x.sortIndex=G,f(y,x),g(b)===null&&x===g(y)&&(be?(Ze(X),X=-1):be=!0,ae(q,G-ie))):(x.sortIndex=h,f(b,x),fe||I||(fe=!0,ee||(ee=!0,Z()))),x},s.unstable_shouldYield=j,s.unstable_wrapCallback=function(x){var A=U;return function(){var G=U;U=A;try{return x.apply(this,arguments)}finally{U=G}}}}(Mo)),Mo}var Af;function vm(){return Af||(Af=1,No.exports=pm()),No.exports}var Ao={exports:{}},vt={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ef;function bm(){if(Ef)return vt;Ef=1;var s=Zl();function f(b){var y="https://react.dev/errors/"+b;if(1<arguments.length){y+="?args[]="+encodeURIComponent(arguments[1]);for(var M=2;M<arguments.length;M++)y+="&args[]="+encodeURIComponent(arguments[M])}return"Minified React error #"+b+"; visit "+y+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function g(){}var c={d:{f:g,r:function(){throw Error(f(522))},D:g,C:g,L:g,m:g,X:g,S:g,M:g},p:0,findDOMNode:null},w=Symbol.for("react.portal");function O(b,y,M){var P=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:w,key:P==null?null:""+P,children:b,containerInfo:y,implementation:M}}var H=s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function z(b,y){if(b==="font")return"";if(typeof y=="string")return y==="use-credentials"?y:""}return vt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=c,vt.createPortal=function(b,y){var M=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!y||y.nodeType!==1&&y.nodeType!==9&&y.nodeType!==11)throw Error(f(299));return O(b,y,null,M)},vt.flushSync=function(b){var y=H.T,M=c.p;try{if(H.T=null,c.p=2,b)return b()}finally{H.T=y,c.p=M,c.d.f()}},vt.preconnect=function(b,y){typeof b=="string"&&(y?(y=y.crossOrigin,y=typeof y=="string"?y==="use-credentials"?y:"":void 0):y=null,c.d.C(b,y))},vt.prefetchDNS=function(b){typeof b=="string"&&c.d.D(b)},vt.preinit=function(b,y){if(typeof b=="string"&&y&&typeof y.as=="string"){var M=y.as,P=z(M,y.crossOrigin),U=typeof y.integrity=="string"?y.integrity:void 0,I=typeof y.fetchPriority=="string"?y.fetchPriority:void 0;M==="style"?c.d.S(b,typeof y.precedence=="string"?y.precedence:void 0,{crossOrigin:P,integrity:U,fetchPriority:I}):M==="script"&&c.d.X(b,{crossOrigin:P,integrity:U,fetchPriority:I,nonce:typeof y.nonce=="string"?y.nonce:void 0})}},vt.preinitModule=function(b,y){if(typeof b=="string")if(typeof y=="object"&&y!==null){if(y.as==null||y.as==="script"){var M=z(y.as,y.crossOrigin);c.d.M(b,{crossOrigin:M,integrity:typeof y.integrity=="string"?y.integrity:void 0,nonce:typeof y.nonce=="string"?y.nonce:void 0})}}else y==null&&c.d.M(b)},vt.preload=function(b,y){if(typeof b=="string"&&typeof y=="object"&&y!==null&&typeof y.as=="string"){var M=y.as,P=z(M,y.crossOrigin);c.d.L(b,M,{crossOrigin:P,integrity:typeof y.integrity=="string"?y.integrity:void 0,nonce:typeof y.nonce=="string"?y.nonce:void 0,type:typeof y.type=="string"?y.type:void 0,fetchPriority:typeof y.fetchPriority=="string"?y.fetchPriority:void 0,referrerPolicy:typeof y.referrerPolicy=="string"?y.referrerPolicy:void 0,imageSrcSet:typeof y.imageSrcSet=="string"?y.imageSrcSet:void 0,imageSizes:typeof y.imageSizes=="string"?y.imageSizes:void 0,media:typeof y.media=="string"?y.media:void 0})}},vt.preloadModule=function(b,y){if(typeof b=="string")if(y){var M=z(y.as,y.crossOrigin);c.d.m(b,{as:typeof y.as=="string"&&y.as!=="script"?y.as:void 0,crossOrigin:M,integrity:typeof y.integrity=="string"?y.integrity:void 0})}else c.d.m(b)},vt.requestFormReset=function(b){c.d.r(b)},vt.unstable_batchedUpdates=function(b,y){return b(y)},vt.useFormState=function(b,y,M){return H.H.useFormState(b,y,M)},vt.useFormStatus=function(){return H.H.useHostTransitionStatus()},vt.version="19.1.0",vt}var Bf;function xm(){if(Bf)return Ao.exports;Bf=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(f){console.error(f)}}return s(),Ao.exports=bm(),Ao.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Of;function Tm(){if(Of)return Yl;Of=1;var s=vm(),f=Zl(),g=xm();function c(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function w(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function O(e){var t=e,a=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(a=t.return),e=t.return;while(e)}return t.tag===3?a:null}function H(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function z(e){if(O(e)!==e)throw Error(c(188))}function b(e){var t=e.alternate;if(!t){if(t=O(e),t===null)throw Error(c(188));return t!==e?null:e}for(var a=e,n=t;;){var l=a.return;if(l===null)break;var i=l.alternate;if(i===null){if(n=l.return,n!==null){a=n;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===a)return z(l),e;if(i===n)return z(l),t;i=i.sibling}throw Error(c(188))}if(a.return!==n.return)a=l,n=i;else{for(var u=!1,o=l.child;o;){if(o===a){u=!0,a=l,n=i;break}if(o===n){u=!0,n=l,a=i;break}o=o.sibling}if(!u){for(o=i.child;o;){if(o===a){u=!0,a=i,n=l;break}if(o===n){u=!0,n=i,a=l;break}o=o.sibling}if(!u)throw Error(c(189))}}if(a.alternate!==n)throw Error(c(190))}if(a.tag!==3)throw Error(c(188));return a.stateNode.current===a?e:t}function y(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=y(e),t!==null)return t;e=e.sibling}return null}var M=Object.assign,P=Symbol.for("react.element"),U=Symbol.for("react.transitional.element"),I=Symbol.for("react.portal"),fe=Symbol.for("react.fragment"),be=Symbol.for("react.strict_mode"),we=Symbol.for("react.profiler"),Re=Symbol.for("react.provider"),Ze=Symbol.for("react.consumer"),W=Symbol.for("react.context"),te=Symbol.for("react.forward_ref"),q=Symbol.for("react.suspense"),ee=Symbol.for("react.suspense_list"),X=Symbol.for("react.memo"),p=Symbol.for("react.lazy"),C=Symbol.for("react.activity"),j=Symbol.for("react.memo_cache_sentinel"),J=Symbol.iterator;function Z(e){return e===null||typeof e!="object"?null:(e=J&&e[J]||e["@@iterator"],typeof e=="function"?e:null)}var F=Symbol.for("react.client.reference");function K(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===F?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case fe:return"Fragment";case we:return"Profiler";case be:return"StrictMode";case q:return"Suspense";case ee:return"SuspenseList";case C:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case I:return"Portal";case W:return(e.displayName||"Context")+".Provider";case Ze:return(e._context.displayName||"Context")+".Consumer";case te:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case X:return t=e.displayName||null,t!==null?t:K(e.type)||"Memo";case p:t=e._payload,e=e._init;try{return K(e(t))}catch{}}return null}var ae=Array.isArray,x=f.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,A=g.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,G={pending:!1,data:null,method:null,action:null},ie=[],h=-1;function N(e){return{current:e}}function E(e){0>h||(e.current=ie[h],ie[h]=null,h--)}function L(e,t){h++,ie[h]=e.current,e.current=t}var Y=N(null),Q=N(null),V=N(null),le=N(null);function ve(e,t){switch(L(V,t),L(Q,e),L(Y,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?$h(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=$h(t),e=Fh(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}E(Y),L(Y,e)}function Se(){E(Y),E(Q),E(V)}function Be(e){e.memoizedState!==null&&L(le,e);var t=Y.current,a=Fh(t,e.type);t!==a&&(L(Q,e),L(Y,a))}function ue(e){Q.current===e&&(E(Y),E(Q)),le.current===e&&(E(le),Ll._currentValue=G)}var xe=Object.prototype.hasOwnProperty,Ge=s.unstable_scheduleCallback,mt=s.unstable_cancelCallback,st=s.unstable_shouldYield,ct=s.unstable_requestPaint,re=s.unstable_now,he=s.unstable_getCurrentPriorityLevel,se=s.unstable_ImmediatePriority,$=s.unstable_UserBlockingPriority,de=s.unstable_NormalPriority,ce=s.unstable_LowPriority,Te=s.unstable_IdlePriority,Oe=s.log,Ce=s.unstable_setDisableYieldValue,qe=null,Ke=null;function wt(e){if(typeof Oe=="function"&&Ce(e),Ke&&typeof Ke.setStrictMode=="function")try{Ke.setStrictMode(qe,e)}catch{}}var lt=Math.clz32?Math.clz32:tt,Ct=Math.log,hu=Math.LN2;function tt(e){return e>>>=0,e===0?32:31-(Ct(e)/hu|0)|0}var Ua=256,Pa=4194304;function jt(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Ga(e,t,a){var n=e.pendingLanes;if(n===0)return 0;var l=0,i=e.suspendedLanes,u=e.pingedLanes;e=e.warmLanes;var o=n&134217727;return o!==0?(n=o&~i,n!==0?l=jt(n):(u&=o,u!==0?l=jt(u):a||(a=o&~e,a!==0&&(l=jt(a))))):(o=n&~i,o!==0?l=jt(o):u!==0?l=jt(u):a||(a=n&~e,a!==0&&(l=jt(a)))),l===0?0:t!==0&&t!==l&&(t&i)===0&&(i=l&-l,a=t&-t,i>=a||i===32&&(a&4194048)!==0)?t:l}function Va(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function td(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Co(){var e=Ua;return Ua<<=1,(Ua&4194048)===0&&(Ua=256),e}function Ro(){var e=Pa;return Pa<<=1,(Pa&62914560)===0&&(Pa=4194304),e}function fu(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function Qn(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function ad(e,t,a,n,l,i){var u=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var o=e.entanglements,d=e.expirationTimes,D=e.hiddenUpdates;for(a=u&~a;0<a;){var B=31-lt(a),_=1<<B;o[B]=0,d[B]=-1;var S=D[B];if(S!==null)for(D[B]=null,B=0;B<S.length;B++){var k=S[B];k!==null&&(k.lane&=-536870913)}a&=~_}n!==0&&Ho(e,n,0),i!==0&&l===0&&e.tag!==0&&(e.suspendedLanes|=i&~(u&~t))}function Ho(e,t,a){e.pendingLanes|=t,e.suspendedLanes&=~t;var n=31-lt(t);e.entangledLanes|=t,e.entanglements[n]=e.entanglements[n]|1073741824|a&4194090}function _o(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var n=31-lt(a),l=1<<n;l&t|e[n]&t&&(e[n]|=t),a&=~l}}function du(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function gu(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Lo(){var e=A.p;return e!==0?e:(e=window.event,e===void 0?32:vf(e.type))}function nd(e,t){var a=A.p;try{return A.p=e,t()}finally{A.p=a}}var da=Math.random().toString(36).slice(2),yt="__reactFiber$"+da,xt="__reactProps$"+da,on="__reactContainer$"+da,mu="__reactEvents$"+da,ld="__reactListeners$"+da,id="__reactHandles$"+da,Uo="__reactResources$"+da,Jn="__reactMarker$"+da;function yu(e){delete e[yt],delete e[xt],delete e[mu],delete e[ld],delete e[id]}function sn(e){var t=e[yt];if(t)return t;for(var a=e.parentNode;a;){if(t=a[on]||a[yt]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=af(e);e!==null;){if(a=e[yt])return a;e=af(e)}return t}e=a,a=e.parentNode}return null}function cn(e){if(e=e[yt]||e[on]){var t=e.tag;if(t===5||t===6||t===13||t===26||t===27||t===3)return e}return null}function Wn(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(c(33))}function hn(e){var t=e[Uo];return t||(t=e[Uo]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function it(e){e[Jn]=!0}var Po=new Set,Go={};function qa(e,t){fn(e,t),fn(e+"Capture",t)}function fn(e,t){for(Go[e]=t,e=0;e<t.length;e++)Po.add(t[e])}var ud=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Vo={},qo={};function rd(e){return xe.call(qo,e)?!0:xe.call(Vo,e)?!1:ud.test(e)?qo[e]=!0:(Vo[e]=!0,!1)}function Kl(e,t,a){if(rd(t))if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var n=t.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+a)}}function Xl(e,t,a){if(a===null)e.removeAttribute(t);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+a)}}function Ft(e,t,a,n){if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(t,a,""+n)}}var pu,Yo;function dn(e){if(pu===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);pu=t&&t[1]||"",Yo=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+pu+e+Yo}var vu=!1;function bu(e,t){if(!e||vu)return"";vu=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(t){var _=function(){throw Error()};if(Object.defineProperty(_.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_,[])}catch(k){var S=k}Reflect.construct(e,[],_)}else{try{_.call()}catch(k){S=k}e.call(_.prototype)}}else{try{throw Error()}catch(k){S=k}(_=e())&&typeof _.catch=="function"&&_.catch(function(){})}}catch(k){if(k&&S&&typeof k.stack=="string")return[k.stack,S.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=n.DetermineComponentFrameRoot(),u=i[0],o=i[1];if(u&&o){var d=u.split(`
`),D=o.split(`
`);for(l=n=0;n<d.length&&!d[n].includes("DetermineComponentFrameRoot");)n++;for(;l<D.length&&!D[l].includes("DetermineComponentFrameRoot");)l++;if(n===d.length||l===D.length)for(n=d.length-1,l=D.length-1;1<=n&&0<=l&&d[n]!==D[l];)l--;for(;1<=n&&0<=l;n--,l--)if(d[n]!==D[l]){if(n!==1||l!==1)do if(n--,l--,0>l||d[n]!==D[l]){var B=`
`+d[n].replace(" at new "," at ");return e.displayName&&B.includes("<anonymous>")&&(B=B.replace("<anonymous>",e.displayName)),B}while(1<=n&&0<=l);break}}}finally{vu=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?dn(a):""}function od(e){switch(e.tag){case 26:case 27:case 5:return dn(e.type);case 16:return dn("Lazy");case 13:return dn("Suspense");case 19:return dn("SuspenseList");case 0:case 15:return bu(e.type,!1);case 11:return bu(e.type.render,!1);case 1:return bu(e.type,!0);case 31:return dn("Activity");default:return""}}function Zo(e){try{var t="";do t+=od(e),e=e.return;while(e);return t}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}function Rt(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Ko(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function sd(e){var t=Ko(e)?"checked":"value",a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),n=""+e[t];if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var l=a.get,i=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return l.call(this)},set:function(u){n=""+u,i.call(this,u)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(u){n=""+u},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Ql(e){e._valueTracker||(e._valueTracker=sd(e))}function Xo(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),n="";return e&&(n=Ko(e)?e.checked?"true":"false":e.value),e=n,e!==a?(t.setValue(e),!0):!1}function Jl(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var cd=/[\n"\\]/g;function Ht(e){return e.replace(cd,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function xu(e,t,a,n,l,i,u,o){e.name="",u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?e.type=u:e.removeAttribute("type"),t!=null?u==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+Rt(t)):e.value!==""+Rt(t)&&(e.value=""+Rt(t)):u!=="submit"&&u!=="reset"||e.removeAttribute("value"),t!=null?Tu(e,u,Rt(t)):a!=null?Tu(e,u,Rt(a)):n!=null&&e.removeAttribute("value"),l==null&&i!=null&&(e.defaultChecked=!!i),l!=null&&(e.checked=l&&typeof l!="function"&&typeof l!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+Rt(o):e.removeAttribute("name")}function Qo(e,t,a,n,l,i,u,o){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.type=i),t!=null||a!=null){if(!(i!=="submit"&&i!=="reset"||t!=null))return;a=a!=null?""+Rt(a):"",t=t!=null?""+Rt(t):a,o||t===e.value||(e.value=t),e.defaultValue=t}n=n??l,n=typeof n!="function"&&typeof n!="symbol"&&!!n,e.checked=o?e.checked:!!n,e.defaultChecked=!!n,u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.name=u)}function Tu(e,t,a){t==="number"&&Jl(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function gn(e,t,a,n){if(e=e.options,t){t={};for(var l=0;l<a.length;l++)t["$"+a[l]]=!0;for(a=0;a<e.length;a++)l=t.hasOwnProperty("$"+e[a].value),e[a].selected!==l&&(e[a].selected=l),l&&n&&(e[a].defaultSelected=!0)}else{for(a=""+Rt(a),t=null,l=0;l<e.length;l++){if(e[l].value===a){e[l].selected=!0,n&&(e[l].defaultSelected=!0);return}t!==null||e[l].disabled||(t=e[l])}t!==null&&(t.selected=!0)}}function Jo(e,t,a){if(t!=null&&(t=""+Rt(t),t!==e.value&&(e.value=t),a==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=a!=null?""+Rt(a):""}function Wo(e,t,a,n){if(t==null){if(n!=null){if(a!=null)throw Error(c(92));if(ae(n)){if(1<n.length)throw Error(c(93));n=n[0]}a=n}a==null&&(a=""),t=a}a=Rt(t),e.defaultValue=a,n=e.textContent,n===a&&n!==""&&n!==null&&(e.value=n)}function mn(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var hd=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function $o(e,t,a){var n=t.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":n?e.setProperty(t,a):typeof a!="number"||a===0||hd.has(t)?t==="float"?e.cssFloat=a:e[t]=(""+a).trim():e[t]=a+"px"}function Fo(e,t,a){if(t!=null&&typeof t!="object")throw Error(c(62));if(e=e.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||t!=null&&t.hasOwnProperty(n)||(n.indexOf("--")===0?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="");for(var l in t)n=t[l],t.hasOwnProperty(l)&&a[l]!==n&&$o(e,l,n)}else for(var i in t)t.hasOwnProperty(i)&&$o(e,i,t[i])}function Du(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var fd=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),dd=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Wl(e){return dd.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}var Su=null;function ku(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var yn=null,pn=null;function Io(e){var t=cn(e);if(t&&(e=t.stateNode)){var a=e[xt]||null;e:switch(e=t.stateNode,t.type){case"input":if(xu(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Ht(""+t)+'"][type="radio"]'),t=0;t<a.length;t++){var n=a[t];if(n!==e&&n.form===e.form){var l=n[xt]||null;if(!l)throw Error(c(90));xu(n,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(t=0;t<a.length;t++)n=a[t],n.form===e.form&&Xo(n)}break e;case"textarea":Jo(e,a.value,a.defaultValue);break e;case"select":t=a.value,t!=null&&gn(e,!!a.multiple,t,!1)}}}var wu=!1;function es(e,t,a){if(wu)return e(t,a);wu=!0;try{var n=e(t);return n}finally{if(wu=!1,(yn!==null||pn!==null)&&(Ri(),yn&&(t=yn,e=pn,pn=yn=null,Io(t),e)))for(t=0;t<e.length;t++)Io(e[t])}}function $n(e,t){var a=e.stateNode;if(a===null)return null;var n=a[xt]||null;if(n===null)return null;a=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(c(231,t,typeof a));return a}var It=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ju=!1;if(It)try{var Fn={};Object.defineProperty(Fn,"passive",{get:function(){ju=!0}}),window.addEventListener("test",Fn,Fn),window.removeEventListener("test",Fn,Fn)}catch{ju=!1}var ga=null,Nu=null,$l=null;function ts(){if($l)return $l;var e,t=Nu,a=t.length,n,l="value"in ga?ga.value:ga.textContent,i=l.length;for(e=0;e<a&&t[e]===l[e];e++);var u=a-e;for(n=1;n<=u&&t[a-n]===l[i-n];n++);return $l=l.slice(e,1<n?1-n:void 0)}function Fl(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Il(){return!0}function as(){return!1}function Tt(e){function t(a,n,l,i,u){this._reactName=a,this._targetInst=l,this.type=n,this.nativeEvent=i,this.target=u,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(a=e[o],this[o]=a?a(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Il:as,this.isPropagationStopped=as,this}return M(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Il)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Il)},persist:function(){},isPersistent:Il}),t}var Ya={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ei=Tt(Ya),In=M({},Ya,{view:0,detail:0}),gd=Tt(In),Mu,Au,el,ti=M({},In,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Bu,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==el&&(el&&e.type==="mousemove"?(Mu=e.screenX-el.screenX,Au=e.screenY-el.screenY):Au=Mu=0,el=e),Mu)},movementY:function(e){return"movementY"in e?e.movementY:Au}}),ns=Tt(ti),md=M({},ti,{dataTransfer:0}),yd=Tt(md),pd=M({},In,{relatedTarget:0}),Eu=Tt(pd),vd=M({},Ya,{animationName:0,elapsedTime:0,pseudoElement:0}),bd=Tt(vd),xd=M({},Ya,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Td=Tt(xd),Dd=M({},Ya,{data:0}),ls=Tt(Dd),Sd={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},kd={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},wd={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function jd(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=wd[e])?!!t[e]:!1}function Bu(){return jd}var Nd=M({},In,{key:function(e){if(e.key){var t=Sd[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Fl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?kd[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Bu,charCode:function(e){return e.type==="keypress"?Fl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Fl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Md=Tt(Nd),Ad=M({},ti,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),is=Tt(Ad),Ed=M({},In,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Bu}),Bd=Tt(Ed),Od=M({},Ya,{propertyName:0,elapsedTime:0,pseudoElement:0}),zd=Tt(Od),Cd=M({},ti,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Rd=Tt(Cd),Hd=M({},Ya,{newState:0,oldState:0}),_d=Tt(Hd),Ld=[9,13,27,32],Ou=It&&"CompositionEvent"in window,tl=null;It&&"documentMode"in document&&(tl=document.documentMode);var Ud=It&&"TextEvent"in window&&!tl,us=It&&(!Ou||tl&&8<tl&&11>=tl),rs=" ",os=!1;function ss(e,t){switch(e){case"keyup":return Ld.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function cs(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var vn=!1;function Pd(e,t){switch(e){case"compositionend":return cs(t);case"keypress":return t.which!==32?null:(os=!0,rs);case"textInput":return e=t.data,e===rs&&os?null:e;default:return null}}function Gd(e,t){if(vn)return e==="compositionend"||!Ou&&ss(e,t)?(e=ts(),$l=Nu=ga=null,vn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return us&&t.locale!=="ko"?null:t.data;default:return null}}var Vd={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function hs(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Vd[e.type]:t==="textarea"}function fs(e,t,a,n){yn?pn?pn.push(n):pn=[n]:yn=n,t=Gi(t,"onChange"),0<t.length&&(a=new ei("onChange","change",null,a,n),e.push({event:a,listeners:t}))}var al=null,nl=null;function qd(e){Kh(e,0)}function ai(e){var t=Wn(e);if(Xo(t))return e}function ds(e,t){if(e==="change")return t}var gs=!1;if(It){var zu;if(It){var Cu="oninput"in document;if(!Cu){var ms=document.createElement("div");ms.setAttribute("oninput","return;"),Cu=typeof ms.oninput=="function"}zu=Cu}else zu=!1;gs=zu&&(!document.documentMode||9<document.documentMode)}function ys(){al&&(al.detachEvent("onpropertychange",ps),nl=al=null)}function ps(e){if(e.propertyName==="value"&&ai(nl)){var t=[];fs(t,nl,e,ku(e)),es(qd,t)}}function Yd(e,t,a){e==="focusin"?(ys(),al=t,nl=a,al.attachEvent("onpropertychange",ps)):e==="focusout"&&ys()}function Zd(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ai(nl)}function Kd(e,t){if(e==="click")return ai(t)}function Xd(e,t){if(e==="input"||e==="change")return ai(t)}function Qd(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Nt=typeof Object.is=="function"?Object.is:Qd;function ll(e,t){if(Nt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),n=Object.keys(t);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var l=a[n];if(!xe.call(t,l)||!Nt(e[l],t[l]))return!1}return!0}function vs(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function bs(e,t){var a=vs(e);e=0;for(var n;a;){if(a.nodeType===3){if(n=e+a.textContent.length,e<=t&&n>=t)return{node:a,offset:t-e};e=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=vs(a)}}function xs(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?xs(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Ts(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Jl(e.document);t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=Jl(e.document)}return t}function Ru(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Jd=It&&"documentMode"in document&&11>=document.documentMode,bn=null,Hu=null,il=null,_u=!1;function Ds(e,t,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;_u||bn==null||bn!==Jl(n)||(n=bn,"selectionStart"in n&&Ru(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),il&&ll(il,n)||(il=n,n=Gi(Hu,"onSelect"),0<n.length&&(t=new ei("onSelect","select",null,t,a),e.push({event:t,listeners:n}),t.target=bn)))}function Za(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var xn={animationend:Za("Animation","AnimationEnd"),animationiteration:Za("Animation","AnimationIteration"),animationstart:Za("Animation","AnimationStart"),transitionrun:Za("Transition","TransitionRun"),transitionstart:Za("Transition","TransitionStart"),transitioncancel:Za("Transition","TransitionCancel"),transitionend:Za("Transition","TransitionEnd")},Lu={},Ss={};It&&(Ss=document.createElement("div").style,"AnimationEvent"in window||(delete xn.animationend.animation,delete xn.animationiteration.animation,delete xn.animationstart.animation),"TransitionEvent"in window||delete xn.transitionend.transition);function Ka(e){if(Lu[e])return Lu[e];if(!xn[e])return e;var t=xn[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in Ss)return Lu[e]=t[a];return e}var ks=Ka("animationend"),ws=Ka("animationiteration"),js=Ka("animationstart"),Wd=Ka("transitionrun"),$d=Ka("transitionstart"),Fd=Ka("transitioncancel"),Ns=Ka("transitionend"),Ms=new Map,Uu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Uu.push("scrollEnd");function Yt(e,t){Ms.set(e,t),qa(t,[e])}var As=new WeakMap;function _t(e,t){if(typeof e=="object"&&e!==null){var a=As.get(e);return a!==void 0?a:(t={value:e,source:t,stack:Zo(t)},As.set(e,t),t)}return{value:e,source:t,stack:Zo(t)}}var Lt=[],Tn=0,Pu=0;function ni(){for(var e=Tn,t=Pu=Tn=0;t<e;){var a=Lt[t];Lt[t++]=null;var n=Lt[t];Lt[t++]=null;var l=Lt[t];Lt[t++]=null;var i=Lt[t];if(Lt[t++]=null,n!==null&&l!==null){var u=n.pending;u===null?l.next=l:(l.next=u.next,u.next=l),n.pending=l}i!==0&&Es(a,l,i)}}function li(e,t,a,n){Lt[Tn++]=e,Lt[Tn++]=t,Lt[Tn++]=a,Lt[Tn++]=n,Pu|=n,e.lanes|=n,e=e.alternate,e!==null&&(e.lanes|=n)}function Gu(e,t,a,n){return li(e,t,a,n),ii(e)}function Dn(e,t){return li(e,null,null,t),ii(e)}function Es(e,t,a){e.lanes|=a;var n=e.alternate;n!==null&&(n.lanes|=a);for(var l=!1,i=e.return;i!==null;)i.childLanes|=a,n=i.alternate,n!==null&&(n.childLanes|=a),i.tag===22&&(e=i.stateNode,e===null||e._visibility&1||(l=!0)),e=i,i=i.return;return e.tag===3?(i=e.stateNode,l&&t!==null&&(l=31-lt(a),e=i.hiddenUpdates,n=e[l],n===null?e[l]=[t]:n.push(t),t.lane=a|536870912),i):null}function ii(e){if(50<El)throw El=0,Xr=null,Error(c(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Sn={};function Id(e,t,a,n){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Mt(e,t,a,n){return new Id(e,t,a,n)}function Vu(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ea(e,t){var a=e.alternate;return a===null?(a=Mt(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Bs(e,t){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,t=a.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function ui(e,t,a,n,l,i){var u=0;if(n=e,typeof e=="function")Vu(e)&&(u=1);else if(typeof e=="string")u=tm(e,a,Y.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case C:return e=Mt(31,a,t,l),e.elementType=C,e.lanes=i,e;case fe:return Xa(a.children,l,i,t);case be:u=8,l|=24;break;case we:return e=Mt(12,a,t,l|2),e.elementType=we,e.lanes=i,e;case q:return e=Mt(13,a,t,l),e.elementType=q,e.lanes=i,e;case ee:return e=Mt(19,a,t,l),e.elementType=ee,e.lanes=i,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Re:case W:u=10;break e;case Ze:u=9;break e;case te:u=11;break e;case X:u=14;break e;case p:u=16,n=null;break e}u=29,a=Error(c(130,e===null?"null":typeof e,"")),n=null}return t=Mt(u,a,t,l),t.elementType=e,t.type=n,t.lanes=i,t}function Xa(e,t,a,n){return e=Mt(7,e,n,t),e.lanes=a,e}function qu(e,t,a){return e=Mt(6,e,null,t),e.lanes=a,e}function Yu(e,t,a){return t=Mt(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var kn=[],wn=0,ri=null,oi=0,Ut=[],Pt=0,Qa=null,ta=1,aa="";function Ja(e,t){kn[wn++]=oi,kn[wn++]=ri,ri=e,oi=t}function Os(e,t,a){Ut[Pt++]=ta,Ut[Pt++]=aa,Ut[Pt++]=Qa,Qa=e;var n=ta;e=aa;var l=32-lt(n)-1;n&=~(1<<l),a+=1;var i=32-lt(t)+l;if(30<i){var u=l-l%5;i=(n&(1<<u)-1).toString(32),n>>=u,l-=u,ta=1<<32-lt(t)+l|a<<l|n,aa=i+e}else ta=1<<i|a<<l|n,aa=e}function Zu(e){e.return!==null&&(Ja(e,1),Os(e,1,0))}function Ku(e){for(;e===ri;)ri=kn[--wn],kn[wn]=null,oi=kn[--wn],kn[wn]=null;for(;e===Qa;)Qa=Ut[--Pt],Ut[Pt]=null,aa=Ut[--Pt],Ut[Pt]=null,ta=Ut[--Pt],Ut[Pt]=null}var bt=null,Je=null,ze=!1,Wa=null,Xt=!1,Xu=Error(c(519));function $a(e){var t=Error(c(418,""));throw ol(_t(t,e)),Xu}function zs(e){var t=e.stateNode,a=e.type,n=e.memoizedProps;switch(t[yt]=e,t[xt]=n,a){case"dialog":Me("cancel",t),Me("close",t);break;case"iframe":case"object":case"embed":Me("load",t);break;case"video":case"audio":for(a=0;a<Ol.length;a++)Me(Ol[a],t);break;case"source":Me("error",t);break;case"img":case"image":case"link":Me("error",t),Me("load",t);break;case"details":Me("toggle",t);break;case"input":Me("invalid",t),Qo(t,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0),Ql(t);break;case"select":Me("invalid",t);break;case"textarea":Me("invalid",t),Wo(t,n.value,n.defaultValue,n.children),Ql(t)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||t.textContent===""+a||n.suppressHydrationWarning===!0||Wh(t.textContent,a)?(n.popover!=null&&(Me("beforetoggle",t),Me("toggle",t)),n.onScroll!=null&&Me("scroll",t),n.onScrollEnd!=null&&Me("scrollend",t),n.onClick!=null&&(t.onclick=Vi),t=!0):t=!1,t||$a(e)}function Cs(e){for(bt=e.return;bt;)switch(bt.tag){case 5:case 13:Xt=!1;return;case 27:case 3:Xt=!0;return;default:bt=bt.return}}function ul(e){if(e!==bt)return!1;if(!ze)return Cs(e),ze=!0,!1;var t=e.tag,a;if((a=t!==3&&t!==27)&&((a=t===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||so(e.type,e.memoizedProps)),a=!a),a&&Je&&$a(e),Cs(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8)if(a=e.data,a==="/$"){if(t===0){Je=Kt(e.nextSibling);break e}t--}else a!=="$"&&a!=="$!"&&a!=="$?"||t++;e=e.nextSibling}Je=null}}else t===27?(t=Je,Ea(e.type)?(e=go,go=null,Je=e):Je=t):Je=bt?Kt(e.stateNode.nextSibling):null;return!0}function rl(){Je=bt=null,ze=!1}function Rs(){var e=Wa;return e!==null&&(kt===null?kt=e:kt.push.apply(kt,e),Wa=null),e}function ol(e){Wa===null?Wa=[e]:Wa.push(e)}var Qu=N(null),Fa=null,na=null;function ma(e,t,a){L(Qu,t._currentValue),t._currentValue=a}function la(e){e._currentValue=Qu.current,E(Qu)}function Ju(e,t,a){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===a)break;e=e.return}}function Wu(e,t,a,n){var l=e.child;for(l!==null&&(l.return=e);l!==null;){var i=l.dependencies;if(i!==null){var u=l.child;i=i.firstContext;e:for(;i!==null;){var o=i;i=l;for(var d=0;d<t.length;d++)if(o.context===t[d]){i.lanes|=a,o=i.alternate,o!==null&&(o.lanes|=a),Ju(i.return,a,e),n||(u=null);break e}i=o.next}}else if(l.tag===18){if(u=l.return,u===null)throw Error(c(341));u.lanes|=a,i=u.alternate,i!==null&&(i.lanes|=a),Ju(u,a,e),u=null}else u=l.child;if(u!==null)u.return=l;else for(u=l;u!==null;){if(u===e){u=null;break}if(l=u.sibling,l!==null){l.return=u.return,u=l;break}u=u.return}l=u}}function sl(e,t,a,n){e=null;for(var l=t,i=!1;l!==null;){if(!i){if((l.flags&524288)!==0)i=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var u=l.alternate;if(u===null)throw Error(c(387));if(u=u.memoizedProps,u!==null){var o=l.type;Nt(l.pendingProps.value,u.value)||(e!==null?e.push(o):e=[o])}}else if(l===le.current){if(u=l.alternate,u===null)throw Error(c(387));u.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(e!==null?e.push(Ll):e=[Ll])}l=l.return}e!==null&&Wu(t,e,a,n),t.flags|=262144}function si(e){for(e=e.firstContext;e!==null;){if(!Nt(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ia(e){Fa=e,na=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function pt(e){return Hs(Fa,e)}function ci(e,t){return Fa===null&&Ia(e),Hs(e,t)}function Hs(e,t){var a=t._currentValue;if(t={context:t,memoizedValue:a,next:null},na===null){if(e===null)throw Error(c(308));na=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else na=na.next=t;return a}var eg=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(a,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(a){return a()})}},tg=s.unstable_scheduleCallback,ag=s.unstable_NormalPriority,at={$$typeof:W,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function $u(){return{controller:new eg,data:new Map,refCount:0}}function cl(e){e.refCount--,e.refCount===0&&tg(ag,function(){e.controller.abort()})}var hl=null,Fu=0,jn=0,Nn=null;function ng(e,t){if(hl===null){var a=hl=[];Fu=0,jn=eo(),Nn={status:"pending",value:void 0,then:function(n){a.push(n)}}}return Fu++,t.then(_s,_s),t}function _s(){if(--Fu===0&&hl!==null){Nn!==null&&(Nn.status="fulfilled");var e=hl;hl=null,jn=0,Nn=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function lg(e,t){var a=[],n={status:"pending",value:null,reason:null,then:function(l){a.push(l)}};return e.then(function(){n.status="fulfilled",n.value=t;for(var l=0;l<a.length;l++)(0,a[l])(t)},function(l){for(n.status="rejected",n.reason=l,l=0;l<a.length;l++)(0,a[l])(void 0)}),n}var Ls=x.S;x.S=function(e,t){typeof t=="object"&&t!==null&&typeof t.then=="function"&&ng(e,t),Ls!==null&&Ls(e,t)};var en=N(null);function Iu(){var e=en.current;return e!==null?e:Ye.pooledCache}function hi(e,t){t===null?L(en,en.current):L(en,t.pool)}function Us(){var e=Iu();return e===null?null:{parent:at._currentValue,pool:e}}var fl=Error(c(460)),Ps=Error(c(474)),fi=Error(c(542)),er={then:function(){}};function Gs(e){return e=e.status,e==="fulfilled"||e==="rejected"}function di(){}function Vs(e,t,a){switch(a=e[a],a===void 0?e.push(t):a!==t&&(t.then(di,di),t=a),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Ys(e),e;default:if(typeof t.status=="string")t.then(di,di);else{if(e=Ye,e!==null&&100<e.shellSuspendCounter)throw Error(c(482));e=t,e.status="pending",e.then(function(n){if(t.status==="pending"){var l=t;l.status="fulfilled",l.value=n}},function(n){if(t.status==="pending"){var l=t;l.status="rejected",l.reason=n}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Ys(e),e}throw dl=t,fl}}var dl=null;function qs(){if(dl===null)throw Error(c(459));var e=dl;return dl=null,e}function Ys(e){if(e===fl||e===fi)throw Error(c(483))}var ya=!1;function tr(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ar(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function pa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function va(e,t,a){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(He&2)!==0){var l=n.pending;return l===null?t.next=t:(t.next=l.next,l.next=t),n.pending=t,t=ii(e),Es(e,null,a),t}return li(e,n,t,a),ii(e)}function gl(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194048)!==0)){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,_o(e,a)}}function nr(e,t){var a=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var l=null,i=null;if(a=a.firstBaseUpdate,a!==null){do{var u={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};i===null?l=i=u:i=i.next=u,a=a.next}while(a!==null);i===null?l=i=t:i=i.next=t}else l=i=t;a={baseState:n.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:n.shared,callbacks:n.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}var lr=!1;function ml(){if(lr){var e=Nn;if(e!==null)throw e}}function yl(e,t,a,n){lr=!1;var l=e.updateQueue;ya=!1;var i=l.firstBaseUpdate,u=l.lastBaseUpdate,o=l.shared.pending;if(o!==null){l.shared.pending=null;var d=o,D=d.next;d.next=null,u===null?i=D:u.next=D,u=d;var B=e.alternate;B!==null&&(B=B.updateQueue,o=B.lastBaseUpdate,o!==u&&(o===null?B.firstBaseUpdate=D:o.next=D,B.lastBaseUpdate=d))}if(i!==null){var _=l.baseState;u=0,B=D=d=null,o=i;do{var S=o.lane&-536870913,k=S!==o.lane;if(k?(Ae&S)===S:(n&S)===S){S!==0&&S===jn&&(lr=!0),B!==null&&(B=B.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var pe=e,ge=o;S=t;var Pe=a;switch(ge.tag){case 1:if(pe=ge.payload,typeof pe=="function"){_=pe.call(Pe,_,S);break e}_=pe;break e;case 3:pe.flags=pe.flags&-65537|128;case 0:if(pe=ge.payload,S=typeof pe=="function"?pe.call(Pe,_,S):pe,S==null)break e;_=M({},_,S);break e;case 2:ya=!0}}S=o.callback,S!==null&&(e.flags|=64,k&&(e.flags|=8192),k=l.callbacks,k===null?l.callbacks=[S]:k.push(S))}else k={lane:S,tag:o.tag,payload:o.payload,callback:o.callback,next:null},B===null?(D=B=k,d=_):B=B.next=k,u|=S;if(o=o.next,o===null){if(o=l.shared.pending,o===null)break;k=o,o=k.next,k.next=null,l.lastBaseUpdate=k,l.shared.pending=null}}while(!0);B===null&&(d=_),l.baseState=d,l.firstBaseUpdate=D,l.lastBaseUpdate=B,i===null&&(l.shared.lanes=0),ja|=u,e.lanes=u,e.memoizedState=_}}function Zs(e,t){if(typeof e!="function")throw Error(c(191,e));e.call(t)}function Ks(e,t){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)Zs(a[e],t)}var Mn=N(null),gi=N(0);function Xs(e,t){e=ha,L(gi,e),L(Mn,t),ha=e|t.baseLanes}function ir(){L(gi,ha),L(Mn,Mn.current)}function ur(){ha=gi.current,E(Mn),E(gi)}var ba=0,ke=null,Le=null,Ie=null,mi=!1,An=!1,tn=!1,yi=0,pl=0,En=null,ig=0;function $e(){throw Error(c(321))}function rr(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!Nt(e[a],t[a]))return!1;return!0}function or(e,t,a,n,l,i){return ba=i,ke=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,x.H=e===null||e.memoizedState===null?Ec:Bc,tn=!1,i=a(n,l),tn=!1,An&&(i=Js(t,a,n,l)),Qs(e),i}function Qs(e){x.H=Di;var t=Le!==null&&Le.next!==null;if(ba=0,Ie=Le=ke=null,mi=!1,pl=0,En=null,t)throw Error(c(300));e===null||ut||(e=e.dependencies,e!==null&&si(e)&&(ut=!0))}function Js(e,t,a,n){ke=e;var l=0;do{if(An&&(En=null),pl=0,An=!1,25<=l)throw Error(c(301));if(l+=1,Ie=Le=null,e.updateQueue!=null){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}x.H=fg,i=t(a,n)}while(An);return i}function ug(){var e=x.H,t=e.useState()[0];return t=typeof t.then=="function"?vl(t):t,e=e.useState()[0],(Le!==null?Le.memoizedState:null)!==e&&(ke.flags|=1024),t}function sr(){var e=yi!==0;return yi=0,e}function cr(e,t,a){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~a}function hr(e){if(mi){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}mi=!1}ba=0,Ie=Le=ke=null,An=!1,pl=yi=0,En=null}function Dt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ie===null?ke.memoizedState=Ie=e:Ie=Ie.next=e,Ie}function et(){if(Le===null){var e=ke.alternate;e=e!==null?e.memoizedState:null}else e=Le.next;var t=Ie===null?ke.memoizedState:Ie.next;if(t!==null)Ie=t,Le=e;else{if(e===null)throw ke.alternate===null?Error(c(467)):Error(c(310));Le=e,e={memoizedState:Le.memoizedState,baseState:Le.baseState,baseQueue:Le.baseQueue,queue:Le.queue,next:null},Ie===null?ke.memoizedState=Ie=e:Ie=Ie.next=e}return Ie}function fr(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function vl(e){var t=pl;return pl+=1,En===null&&(En=[]),e=Vs(En,e,t),t=ke,(Ie===null?t.memoizedState:Ie.next)===null&&(t=t.alternate,x.H=t===null||t.memoizedState===null?Ec:Bc),e}function pi(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return vl(e);if(e.$$typeof===W)return pt(e)}throw Error(c(438,String(e)))}function dr(e){var t=null,a=ke.updateQueue;if(a!==null&&(t=a.memoCache),t==null){var n=ke.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(t={data:n.data.map(function(l){return l.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),a===null&&(a=fr(),ke.updateQueue=a),a.memoCache=t,a=t.data[t.index],a===void 0)for(a=t.data[t.index]=Array(e),n=0;n<e;n++)a[n]=j;return t.index++,a}function ia(e,t){return typeof t=="function"?t(e):t}function vi(e){var t=et();return gr(t,Le,e)}function gr(e,t,a){var n=e.queue;if(n===null)throw Error(c(311));n.lastRenderedReducer=a;var l=e.baseQueue,i=n.pending;if(i!==null){if(l!==null){var u=l.next;l.next=i.next,i.next=u}t.baseQueue=l=i,n.pending=null}if(i=e.baseState,l===null)e.memoizedState=i;else{t=l.next;var o=u=null,d=null,D=t,B=!1;do{var _=D.lane&-536870913;if(_!==D.lane?(Ae&_)===_:(ba&_)===_){var S=D.revertLane;if(S===0)d!==null&&(d=d.next={lane:0,revertLane:0,action:D.action,hasEagerState:D.hasEagerState,eagerState:D.eagerState,next:null}),_===jn&&(B=!0);else if((ba&S)===S){D=D.next,S===jn&&(B=!0);continue}else _={lane:0,revertLane:D.revertLane,action:D.action,hasEagerState:D.hasEagerState,eagerState:D.eagerState,next:null},d===null?(o=d=_,u=i):d=d.next=_,ke.lanes|=S,ja|=S;_=D.action,tn&&a(i,_),i=D.hasEagerState?D.eagerState:a(i,_)}else S={lane:_,revertLane:D.revertLane,action:D.action,hasEagerState:D.hasEagerState,eagerState:D.eagerState,next:null},d===null?(o=d=S,u=i):d=d.next=S,ke.lanes|=_,ja|=_;D=D.next}while(D!==null&&D!==t);if(d===null?u=i:d.next=o,!Nt(i,e.memoizedState)&&(ut=!0,B&&(a=Nn,a!==null)))throw a;e.memoizedState=i,e.baseState=u,e.baseQueue=d,n.lastRenderedState=i}return l===null&&(n.lanes=0),[e.memoizedState,n.dispatch]}function mr(e){var t=et(),a=t.queue;if(a===null)throw Error(c(311));a.lastRenderedReducer=e;var n=a.dispatch,l=a.pending,i=t.memoizedState;if(l!==null){a.pending=null;var u=l=l.next;do i=e(i,u.action),u=u.next;while(u!==l);Nt(i,t.memoizedState)||(ut=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),a.lastRenderedState=i}return[i,n]}function Ws(e,t,a){var n=ke,l=et(),i=ze;if(i){if(a===void 0)throw Error(c(407));a=a()}else a=t();var u=!Nt((Le||l).memoizedState,a);u&&(l.memoizedState=a,ut=!0),l=l.queue;var o=Is.bind(null,n,l,e);if(bl(2048,8,o,[e]),l.getSnapshot!==t||u||Ie!==null&&Ie.memoizedState.tag&1){if(n.flags|=2048,Bn(9,bi(),Fs.bind(null,n,l,a,t),null),Ye===null)throw Error(c(349));i||(ba&124)!==0||$s(n,t,a)}return a}function $s(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=ke.updateQueue,t===null?(t=fr(),ke.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function Fs(e,t,a,n){t.value=a,t.getSnapshot=n,ec(t)&&tc(e)}function Is(e,t,a){return a(function(){ec(t)&&tc(e)})}function ec(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!Nt(e,a)}catch{return!0}}function tc(e){var t=Dn(e,2);t!==null&&zt(t,e,2)}function yr(e){var t=Dt();if(typeof e=="function"){var a=e;if(e=a(),tn){wt(!0);try{a()}finally{wt(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ia,lastRenderedState:e},t}function ac(e,t,a,n){return e.baseState=a,gr(e,Le,typeof n=="function"?n:ia)}function rg(e,t,a,n,l){if(Ti(e))throw Error(c(485));if(e=t.action,e!==null){var i={payload:l,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(u){i.listeners.push(u)}};x.T!==null?a(!0):i.isTransition=!1,n(i),a=t.pending,a===null?(i.next=t.pending=i,nc(t,i)):(i.next=a.next,t.pending=a.next=i)}}function nc(e,t){var a=t.action,n=t.payload,l=e.state;if(t.isTransition){var i=x.T,u={};x.T=u;try{var o=a(l,n),d=x.S;d!==null&&d(u,o),lc(e,t,o)}catch(D){pr(e,t,D)}finally{x.T=i}}else try{i=a(l,n),lc(e,t,i)}catch(D){pr(e,t,D)}}function lc(e,t,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){ic(e,t,n)},function(n){return pr(e,t,n)}):ic(e,t,a)}function ic(e,t,a){t.status="fulfilled",t.value=a,uc(t),e.state=a,t=e.pending,t!==null&&(a=t.next,a===t?e.pending=null:(a=a.next,t.next=a,nc(e,a)))}function pr(e,t,a){var n=e.pending;if(e.pending=null,n!==null){n=n.next;do t.status="rejected",t.reason=a,uc(t),t=t.next;while(t!==n)}e.action=null}function uc(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function rc(e,t){return t}function oc(e,t){if(ze){var a=Ye.formState;if(a!==null){e:{var n=ke;if(ze){if(Je){t:{for(var l=Je,i=Xt;l.nodeType!==8;){if(!i){l=null;break t}if(l=Kt(l.nextSibling),l===null){l=null;break t}}i=l.data,l=i==="F!"||i==="F"?l:null}if(l){Je=Kt(l.nextSibling),n=l.data==="F!";break e}}$a(n)}n=!1}n&&(t=a[0])}}return a=Dt(),a.memoizedState=a.baseState=t,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:rc,lastRenderedState:t},a.queue=n,a=Nc.bind(null,ke,n),n.dispatch=a,n=yr(!1),i=Dr.bind(null,ke,!1,n.queue),n=Dt(),l={state:t,dispatch:null,action:e,pending:null},n.queue=l,a=rg.bind(null,ke,l,i,a),l.dispatch=a,n.memoizedState=e,[t,a,!1]}function sc(e){var t=et();return cc(t,Le,e)}function cc(e,t,a){if(t=gr(e,t,rc)[0],e=vi(ia)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var n=vl(t)}catch(u){throw u===fl?fi:u}else n=t;t=et();var l=t.queue,i=l.dispatch;return a!==t.memoizedState&&(ke.flags|=2048,Bn(9,bi(),og.bind(null,l,a),null)),[n,i,e]}function og(e,t){e.action=t}function hc(e){var t=et(),a=Le;if(a!==null)return cc(t,a,e);et(),t=t.memoizedState,a=et();var n=a.queue.dispatch;return a.memoizedState=e,[t,n,!1]}function Bn(e,t,a,n){return e={tag:e,create:a,deps:n,inst:t,next:null},t=ke.updateQueue,t===null&&(t=fr(),ke.updateQueue=t),a=t.lastEffect,a===null?t.lastEffect=e.next=e:(n=a.next,a.next=e,e.next=n,t.lastEffect=e),e}function bi(){return{destroy:void 0,resource:void 0}}function fc(){return et().memoizedState}function xi(e,t,a,n){var l=Dt();n=n===void 0?null:n,ke.flags|=e,l.memoizedState=Bn(1|t,bi(),a,n)}function bl(e,t,a,n){var l=et();n=n===void 0?null:n;var i=l.memoizedState.inst;Le!==null&&n!==null&&rr(n,Le.memoizedState.deps)?l.memoizedState=Bn(t,i,a,n):(ke.flags|=e,l.memoizedState=Bn(1|t,i,a,n))}function dc(e,t){xi(8390656,8,e,t)}function gc(e,t){bl(2048,8,e,t)}function mc(e,t){return bl(4,2,e,t)}function yc(e,t){return bl(4,4,e,t)}function pc(e,t){if(typeof t=="function"){e=e();var a=t(e);return function(){typeof a=="function"?a():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function vc(e,t,a){a=a!=null?a.concat([e]):null,bl(4,4,pc.bind(null,t,e),a)}function vr(){}function bc(e,t){var a=et();t=t===void 0?null:t;var n=a.memoizedState;return t!==null&&rr(t,n[1])?n[0]:(a.memoizedState=[e,t],e)}function xc(e,t){var a=et();t=t===void 0?null:t;var n=a.memoizedState;if(t!==null&&rr(t,n[1]))return n[0];if(n=e(),tn){wt(!0);try{e()}finally{wt(!1)}}return a.memoizedState=[n,t],n}function br(e,t,a){return a===void 0||(ba&1073741824)!==0?e.memoizedState=t:(e.memoizedState=a,e=Sh(),ke.lanes|=e,ja|=e,a)}function Tc(e,t,a,n){return Nt(a,t)?a:Mn.current!==null?(e=br(e,a,n),Nt(e,t)||(ut=!0),e):(ba&42)===0?(ut=!0,e.memoizedState=a):(e=Sh(),ke.lanes|=e,ja|=e,t)}function Dc(e,t,a,n,l){var i=A.p;A.p=i!==0&&8>i?i:8;var u=x.T,o={};x.T=o,Dr(e,!1,t,a);try{var d=l(),D=x.S;if(D!==null&&D(o,d),d!==null&&typeof d=="object"&&typeof d.then=="function"){var B=lg(d,n);xl(e,t,B,Ot(e))}else xl(e,t,n,Ot(e))}catch(_){xl(e,t,{then:function(){},status:"rejected",reason:_},Ot())}finally{A.p=i,x.T=u}}function sg(){}function xr(e,t,a,n){if(e.tag!==5)throw Error(c(476));var l=Sc(e).queue;Dc(e,l,t,G,a===null?sg:function(){return kc(e),a(n)})}function Sc(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:G,baseState:G,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ia,lastRenderedState:G},next:null};var a={};return t.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ia,lastRenderedState:a},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function kc(e){var t=Sc(e).next.queue;xl(e,t,{},Ot())}function Tr(){return pt(Ll)}function wc(){return et().memoizedState}function jc(){return et().memoizedState}function cg(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var a=Ot();e=pa(a);var n=va(t,e,a);n!==null&&(zt(n,t,a),gl(n,t,a)),t={cache:$u()},e.payload=t;return}t=t.return}}function hg(e,t,a){var n=Ot();a={lane:n,revertLane:0,action:a,hasEagerState:!1,eagerState:null,next:null},Ti(e)?Mc(t,a):(a=Gu(e,t,a,n),a!==null&&(zt(a,e,n),Ac(a,t,n)))}function Nc(e,t,a){var n=Ot();xl(e,t,a,n)}function xl(e,t,a,n){var l={lane:n,revertLane:0,action:a,hasEagerState:!1,eagerState:null,next:null};if(Ti(e))Mc(t,l);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var u=t.lastRenderedState,o=i(u,a);if(l.hasEagerState=!0,l.eagerState=o,Nt(o,u))return li(e,t,l,0),Ye===null&&ni(),!1}catch{}finally{}if(a=Gu(e,t,l,n),a!==null)return zt(a,e,n),Ac(a,t,n),!0}return!1}function Dr(e,t,a,n){if(n={lane:2,revertLane:eo(),action:n,hasEagerState:!1,eagerState:null,next:null},Ti(e)){if(t)throw Error(c(479))}else t=Gu(e,a,n,2),t!==null&&zt(t,e,2)}function Ti(e){var t=e.alternate;return e===ke||t!==null&&t===ke}function Mc(e,t){An=mi=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function Ac(e,t,a){if((a&4194048)!==0){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,_o(e,a)}}var Di={readContext:pt,use:pi,useCallback:$e,useContext:$e,useEffect:$e,useImperativeHandle:$e,useLayoutEffect:$e,useInsertionEffect:$e,useMemo:$e,useReducer:$e,useRef:$e,useState:$e,useDebugValue:$e,useDeferredValue:$e,useTransition:$e,useSyncExternalStore:$e,useId:$e,useHostTransitionStatus:$e,useFormState:$e,useActionState:$e,useOptimistic:$e,useMemoCache:$e,useCacheRefresh:$e},Ec={readContext:pt,use:pi,useCallback:function(e,t){return Dt().memoizedState=[e,t===void 0?null:t],e},useContext:pt,useEffect:dc,useImperativeHandle:function(e,t,a){a=a!=null?a.concat([e]):null,xi(4194308,4,pc.bind(null,t,e),a)},useLayoutEffect:function(e,t){return xi(4194308,4,e,t)},useInsertionEffect:function(e,t){xi(4,2,e,t)},useMemo:function(e,t){var a=Dt();t=t===void 0?null:t;var n=e();if(tn){wt(!0);try{e()}finally{wt(!1)}}return a.memoizedState=[n,t],n},useReducer:function(e,t,a){var n=Dt();if(a!==void 0){var l=a(t);if(tn){wt(!0);try{a(t)}finally{wt(!1)}}}else l=t;return n.memoizedState=n.baseState=l,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:l},n.queue=e,e=e.dispatch=hg.bind(null,ke,e),[n.memoizedState,e]},useRef:function(e){var t=Dt();return e={current:e},t.memoizedState=e},useState:function(e){e=yr(e);var t=e.queue,a=Nc.bind(null,ke,t);return t.dispatch=a,[e.memoizedState,a]},useDebugValue:vr,useDeferredValue:function(e,t){var a=Dt();return br(a,e,t)},useTransition:function(){var e=yr(!1);return e=Dc.bind(null,ke,e.queue,!0,!1),Dt().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,a){var n=ke,l=Dt();if(ze){if(a===void 0)throw Error(c(407));a=a()}else{if(a=t(),Ye===null)throw Error(c(349));(Ae&124)!==0||$s(n,t,a)}l.memoizedState=a;var i={value:a,getSnapshot:t};return l.queue=i,dc(Is.bind(null,n,i,e),[e]),n.flags|=2048,Bn(9,bi(),Fs.bind(null,n,i,a,t),null),a},useId:function(){var e=Dt(),t=Ye.identifierPrefix;if(ze){var a=aa,n=ta;a=(n&~(1<<32-lt(n)-1)).toString(32)+a,t="«"+t+"R"+a,a=yi++,0<a&&(t+="H"+a.toString(32)),t+="»"}else a=ig++,t="«"+t+"r"+a.toString(32)+"»";return e.memoizedState=t},useHostTransitionStatus:Tr,useFormState:oc,useActionState:oc,useOptimistic:function(e){var t=Dt();t.memoizedState=t.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=a,t=Dr.bind(null,ke,!0,a),a.dispatch=t,[e,t]},useMemoCache:dr,useCacheRefresh:function(){return Dt().memoizedState=cg.bind(null,ke)}},Bc={readContext:pt,use:pi,useCallback:bc,useContext:pt,useEffect:gc,useImperativeHandle:vc,useInsertionEffect:mc,useLayoutEffect:yc,useMemo:xc,useReducer:vi,useRef:fc,useState:function(){return vi(ia)},useDebugValue:vr,useDeferredValue:function(e,t){var a=et();return Tc(a,Le.memoizedState,e,t)},useTransition:function(){var e=vi(ia)[0],t=et().memoizedState;return[typeof e=="boolean"?e:vl(e),t]},useSyncExternalStore:Ws,useId:wc,useHostTransitionStatus:Tr,useFormState:sc,useActionState:sc,useOptimistic:function(e,t){var a=et();return ac(a,Le,e,t)},useMemoCache:dr,useCacheRefresh:jc},fg={readContext:pt,use:pi,useCallback:bc,useContext:pt,useEffect:gc,useImperativeHandle:vc,useInsertionEffect:mc,useLayoutEffect:yc,useMemo:xc,useReducer:mr,useRef:fc,useState:function(){return mr(ia)},useDebugValue:vr,useDeferredValue:function(e,t){var a=et();return Le===null?br(a,e,t):Tc(a,Le.memoizedState,e,t)},useTransition:function(){var e=mr(ia)[0],t=et().memoizedState;return[typeof e=="boolean"?e:vl(e),t]},useSyncExternalStore:Ws,useId:wc,useHostTransitionStatus:Tr,useFormState:hc,useActionState:hc,useOptimistic:function(e,t){var a=et();return Le!==null?ac(a,Le,e,t):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:dr,useCacheRefresh:jc},On=null,Tl=0;function Si(e){var t=Tl;return Tl+=1,On===null&&(On=[]),Vs(On,e,t)}function Dl(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function ki(e,t){throw t.$$typeof===P?Error(c(525)):(e=Object.prototype.toString.call(t),Error(c(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Oc(e){var t=e._init;return t(e._payload)}function zc(e){function t(v,m){if(e){var T=v.deletions;T===null?(v.deletions=[m],v.flags|=16):T.push(m)}}function a(v,m){if(!e)return null;for(;m!==null;)t(v,m),m=m.sibling;return null}function n(v){for(var m=new Map;v!==null;)v.key!==null?m.set(v.key,v):m.set(v.index,v),v=v.sibling;return m}function l(v,m){return v=ea(v,m),v.index=0,v.sibling=null,v}function i(v,m,T){return v.index=T,e?(T=v.alternate,T!==null?(T=T.index,T<m?(v.flags|=67108866,m):T):(v.flags|=67108866,m)):(v.flags|=1048576,m)}function u(v){return e&&v.alternate===null&&(v.flags|=67108866),v}function o(v,m,T,R){return m===null||m.tag!==6?(m=qu(T,v.mode,R),m.return=v,m):(m=l(m,T),m.return=v,m)}function d(v,m,T,R){var ne=T.type;return ne===fe?B(v,m,T.props.children,R,T.key):m!==null&&(m.elementType===ne||typeof ne=="object"&&ne!==null&&ne.$$typeof===p&&Oc(ne)===m.type)?(m=l(m,T.props),Dl(m,T),m.return=v,m):(m=ui(T.type,T.key,T.props,null,v.mode,R),Dl(m,T),m.return=v,m)}function D(v,m,T,R){return m===null||m.tag!==4||m.stateNode.containerInfo!==T.containerInfo||m.stateNode.implementation!==T.implementation?(m=Yu(T,v.mode,R),m.return=v,m):(m=l(m,T.children||[]),m.return=v,m)}function B(v,m,T,R,ne){return m===null||m.tag!==7?(m=Xa(T,v.mode,R,ne),m.return=v,m):(m=l(m,T),m.return=v,m)}function _(v,m,T){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=qu(""+m,v.mode,T),m.return=v,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case U:return T=ui(m.type,m.key,m.props,null,v.mode,T),Dl(T,m),T.return=v,T;case I:return m=Yu(m,v.mode,T),m.return=v,m;case p:var R=m._init;return m=R(m._payload),_(v,m,T)}if(ae(m)||Z(m))return m=Xa(m,v.mode,T,null),m.return=v,m;if(typeof m.then=="function")return _(v,Si(m),T);if(m.$$typeof===W)return _(v,ci(v,m),T);ki(v,m)}return null}function S(v,m,T,R){var ne=m!==null?m.key:null;if(typeof T=="string"&&T!==""||typeof T=="number"||typeof T=="bigint")return ne!==null?null:o(v,m,""+T,R);if(typeof T=="object"&&T!==null){switch(T.$$typeof){case U:return T.key===ne?d(v,m,T,R):null;case I:return T.key===ne?D(v,m,T,R):null;case p:return ne=T._init,T=ne(T._payload),S(v,m,T,R)}if(ae(T)||Z(T))return ne!==null?null:B(v,m,T,R,null);if(typeof T.then=="function")return S(v,m,Si(T),R);if(T.$$typeof===W)return S(v,m,ci(v,T),R);ki(v,T)}return null}function k(v,m,T,R,ne){if(typeof R=="string"&&R!==""||typeof R=="number"||typeof R=="bigint")return v=v.get(T)||null,o(m,v,""+R,ne);if(typeof R=="object"&&R!==null){switch(R.$$typeof){case U:return v=v.get(R.key===null?T:R.key)||null,d(m,v,R,ne);case I:return v=v.get(R.key===null?T:R.key)||null,D(m,v,R,ne);case p:var je=R._init;return R=je(R._payload),k(v,m,T,R,ne)}if(ae(R)||Z(R))return v=v.get(T)||null,B(m,v,R,ne,null);if(typeof R.then=="function")return k(v,m,T,Si(R),ne);if(R.$$typeof===W)return k(v,m,T,ci(m,R),ne);ki(m,R)}return null}function pe(v,m,T,R){for(var ne=null,je=null,oe=m,me=m=0,ot=null;oe!==null&&me<T.length;me++){oe.index>me?(ot=oe,oe=null):ot=oe.sibling;var Ee=S(v,oe,T[me],R);if(Ee===null){oe===null&&(oe=ot);break}e&&oe&&Ee.alternate===null&&t(v,oe),m=i(Ee,m,me),je===null?ne=Ee:je.sibling=Ee,je=Ee,oe=ot}if(me===T.length)return a(v,oe),ze&&Ja(v,me),ne;if(oe===null){for(;me<T.length;me++)oe=_(v,T[me],R),oe!==null&&(m=i(oe,m,me),je===null?ne=oe:je.sibling=oe,je=oe);return ze&&Ja(v,me),ne}for(oe=n(oe);me<T.length;me++)ot=k(oe,v,me,T[me],R),ot!==null&&(e&&ot.alternate!==null&&oe.delete(ot.key===null?me:ot.key),m=i(ot,m,me),je===null?ne=ot:je.sibling=ot,je=ot);return e&&oe.forEach(function(Ra){return t(v,Ra)}),ze&&Ja(v,me),ne}function ge(v,m,T,R){if(T==null)throw Error(c(151));for(var ne=null,je=null,oe=m,me=m=0,ot=null,Ee=T.next();oe!==null&&!Ee.done;me++,Ee=T.next()){oe.index>me?(ot=oe,oe=null):ot=oe.sibling;var Ra=S(v,oe,Ee.value,R);if(Ra===null){oe===null&&(oe=ot);break}e&&oe&&Ra.alternate===null&&t(v,oe),m=i(Ra,m,me),je===null?ne=Ra:je.sibling=Ra,je=Ra,oe=ot}if(Ee.done)return a(v,oe),ze&&Ja(v,me),ne;if(oe===null){for(;!Ee.done;me++,Ee=T.next())Ee=_(v,Ee.value,R),Ee!==null&&(m=i(Ee,m,me),je===null?ne=Ee:je.sibling=Ee,je=Ee);return ze&&Ja(v,me),ne}for(oe=n(oe);!Ee.done;me++,Ee=T.next())Ee=k(oe,v,me,Ee.value,R),Ee!==null&&(e&&Ee.alternate!==null&&oe.delete(Ee.key===null?me:Ee.key),m=i(Ee,m,me),je===null?ne=Ee:je.sibling=Ee,je=Ee);return e&&oe.forEach(function(dm){return t(v,dm)}),ze&&Ja(v,me),ne}function Pe(v,m,T,R){if(typeof T=="object"&&T!==null&&T.type===fe&&T.key===null&&(T=T.props.children),typeof T=="object"&&T!==null){switch(T.$$typeof){case U:e:{for(var ne=T.key;m!==null;){if(m.key===ne){if(ne=T.type,ne===fe){if(m.tag===7){a(v,m.sibling),R=l(m,T.props.children),R.return=v,v=R;break e}}else if(m.elementType===ne||typeof ne=="object"&&ne!==null&&ne.$$typeof===p&&Oc(ne)===m.type){a(v,m.sibling),R=l(m,T.props),Dl(R,T),R.return=v,v=R;break e}a(v,m);break}else t(v,m);m=m.sibling}T.type===fe?(R=Xa(T.props.children,v.mode,R,T.key),R.return=v,v=R):(R=ui(T.type,T.key,T.props,null,v.mode,R),Dl(R,T),R.return=v,v=R)}return u(v);case I:e:{for(ne=T.key;m!==null;){if(m.key===ne)if(m.tag===4&&m.stateNode.containerInfo===T.containerInfo&&m.stateNode.implementation===T.implementation){a(v,m.sibling),R=l(m,T.children||[]),R.return=v,v=R;break e}else{a(v,m);break}else t(v,m);m=m.sibling}R=Yu(T,v.mode,R),R.return=v,v=R}return u(v);case p:return ne=T._init,T=ne(T._payload),Pe(v,m,T,R)}if(ae(T))return pe(v,m,T,R);if(Z(T)){if(ne=Z(T),typeof ne!="function")throw Error(c(150));return T=ne.call(T),ge(v,m,T,R)}if(typeof T.then=="function")return Pe(v,m,Si(T),R);if(T.$$typeof===W)return Pe(v,m,ci(v,T),R);ki(v,T)}return typeof T=="string"&&T!==""||typeof T=="number"||typeof T=="bigint"?(T=""+T,m!==null&&m.tag===6?(a(v,m.sibling),R=l(m,T),R.return=v,v=R):(a(v,m),R=qu(T,v.mode,R),R.return=v,v=R),u(v)):a(v,m)}return function(v,m,T,R){try{Tl=0;var ne=Pe(v,m,T,R);return On=null,ne}catch(oe){if(oe===fl||oe===fi)throw oe;var je=Mt(29,oe,null,v.mode);return je.lanes=R,je.return=v,je}finally{}}}var zn=zc(!0),Cc=zc(!1),Gt=N(null),Qt=null;function xa(e){var t=e.alternate;L(nt,nt.current&1),L(Gt,e),Qt===null&&(t===null||Mn.current!==null||t.memoizedState!==null)&&(Qt=e)}function Rc(e){if(e.tag===22){if(L(nt,nt.current),L(Gt,e),Qt===null){var t=e.alternate;t!==null&&t.memoizedState!==null&&(Qt=e)}}else Ta()}function Ta(){L(nt,nt.current),L(Gt,Gt.current)}function ua(e){E(Gt),Qt===e&&(Qt=null),E(nt)}var nt=N(0);function wi(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||fo(a)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}function Sr(e,t,a,n){t=e.memoizedState,a=a(n,t),a=a==null?t:M({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var kr={enqueueSetState:function(e,t,a){e=e._reactInternals;var n=Ot(),l=pa(n);l.payload=t,a!=null&&(l.callback=a),t=va(e,l,n),t!==null&&(zt(t,e,n),gl(t,e,n))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var n=Ot(),l=pa(n);l.tag=1,l.payload=t,a!=null&&(l.callback=a),t=va(e,l,n),t!==null&&(zt(t,e,n),gl(t,e,n))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=Ot(),n=pa(a);n.tag=2,t!=null&&(n.callback=t),t=va(e,n,a),t!==null&&(zt(t,e,a),gl(t,e,a))}};function Hc(e,t,a,n,l,i,u){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,i,u):t.prototype&&t.prototype.isPureReactComponent?!ll(a,n)||!ll(l,i):!0}function _c(e,t,a,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,n),t.state!==e&&kr.enqueueReplaceState(t,t.state,null)}function an(e,t){var a=t;if("ref"in t){a={};for(var n in t)n!=="ref"&&(a[n]=t[n])}if(e=e.defaultProps){a===t&&(a=M({},a));for(var l in e)a[l]===void 0&&(a[l]=e[l])}return a}var ji=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Lc(e){ji(e)}function Uc(e){console.error(e)}function Pc(e){ji(e)}function Ni(e,t){try{var a=e.onUncaughtError;a(t.value,{componentStack:t.stack})}catch(n){setTimeout(function(){throw n})}}function Gc(e,t,a){try{var n=e.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function wr(e,t,a){return a=pa(a),a.tag=3,a.payload={element:null},a.callback=function(){Ni(e,t)},a}function Vc(e){return e=pa(e),e.tag=3,e}function qc(e,t,a,n){var l=a.type.getDerivedStateFromError;if(typeof l=="function"){var i=n.value;e.payload=function(){return l(i)},e.callback=function(){Gc(t,a,n)}}var u=a.stateNode;u!==null&&typeof u.componentDidCatch=="function"&&(e.callback=function(){Gc(t,a,n),typeof l!="function"&&(Na===null?Na=new Set([this]):Na.add(this));var o=n.stack;this.componentDidCatch(n.value,{componentStack:o!==null?o:""})})}function dg(e,t,a,n,l){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(t=a.alternate,t!==null&&sl(t,a,l,!0),a=Gt.current,a!==null){switch(a.tag){case 13:return Qt===null?Jr():a.alternate===null&&We===0&&(We=3),a.flags&=-257,a.flags|=65536,a.lanes=l,n===er?a.flags|=16384:(t=a.updateQueue,t===null?a.updateQueue=new Set([n]):t.add(n),$r(e,n,l)),!1;case 22:return a.flags|=65536,n===er?a.flags|=16384:(t=a.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=t):(a=t.retryQueue,a===null?t.retryQueue=new Set([n]):a.add(n)),$r(e,n,l)),!1}throw Error(c(435,a.tag))}return $r(e,n,l),Jr(),!1}if(ze)return t=Gt.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=l,n!==Xu&&(e=Error(c(422),{cause:n}),ol(_t(e,a)))):(n!==Xu&&(t=Error(c(423),{cause:n}),ol(_t(t,a))),e=e.current.alternate,e.flags|=65536,l&=-l,e.lanes|=l,n=_t(n,a),l=wr(e.stateNode,n,l),nr(e,l),We!==4&&(We=2)),!1;var i=Error(c(520),{cause:n});if(i=_t(i,a),Al===null?Al=[i]:Al.push(i),We!==4&&(We=2),t===null)return!0;n=_t(n,a),a=t;do{switch(a.tag){case 3:return a.flags|=65536,e=l&-l,a.lanes|=e,e=wr(a.stateNode,n,e),nr(a,e),!1;case 1:if(t=a.type,i=a.stateNode,(a.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(Na===null||!Na.has(i))))return a.flags|=65536,l&=-l,a.lanes|=l,l=Vc(l),qc(l,e,a,n),nr(a,l),!1}a=a.return}while(a!==null);return!1}var Yc=Error(c(461)),ut=!1;function ht(e,t,a,n){t.child=e===null?Cc(t,null,a,n):zn(t,e.child,a,n)}function Zc(e,t,a,n,l){a=a.render;var i=t.ref;if("ref"in n){var u={};for(var o in n)o!=="ref"&&(u[o]=n[o])}else u=n;return Ia(t),n=or(e,t,a,u,i,l),o=sr(),e!==null&&!ut?(cr(e,t,l),ra(e,t,l)):(ze&&o&&Zu(t),t.flags|=1,ht(e,t,n,l),t.child)}function Kc(e,t,a,n,l){if(e===null){var i=a.type;return typeof i=="function"&&!Vu(i)&&i.defaultProps===void 0&&a.compare===null?(t.tag=15,t.type=i,Xc(e,t,i,n,l)):(e=ui(a.type,null,n,t,t.mode,l),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!zr(e,l)){var u=i.memoizedProps;if(a=a.compare,a=a!==null?a:ll,a(u,n)&&e.ref===t.ref)return ra(e,t,l)}return t.flags|=1,e=ea(i,n),e.ref=t.ref,e.return=t,t.child=e}function Xc(e,t,a,n,l){if(e!==null){var i=e.memoizedProps;if(ll(i,n)&&e.ref===t.ref)if(ut=!1,t.pendingProps=n=i,zr(e,l))(e.flags&131072)!==0&&(ut=!0);else return t.lanes=e.lanes,ra(e,t,l)}return jr(e,t,a,n,l)}function Qc(e,t,a){var n=t.pendingProps,l=n.children,i=e!==null?e.memoizedState:null;if(n.mode==="hidden"){if((t.flags&128)!==0){if(n=i!==null?i.baseLanes|a:a,e!==null){for(l=t.child=e.child,i=0;l!==null;)i=i|l.lanes|l.childLanes,l=l.sibling;t.childLanes=i&~n}else t.childLanes=0,t.child=null;return Jc(e,t,n,a)}if((a&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&hi(t,i!==null?i.cachePool:null),i!==null?Xs(t,i):ir(),Rc(t);else return t.lanes=t.childLanes=536870912,Jc(e,t,i!==null?i.baseLanes|a:a,a)}else i!==null?(hi(t,i.cachePool),Xs(t,i),Ta(),t.memoizedState=null):(e!==null&&hi(t,null),ir(),Ta());return ht(e,t,l,a),t.child}function Jc(e,t,a,n){var l=Iu();return l=l===null?null:{parent:at._currentValue,pool:l},t.memoizedState={baseLanes:a,cachePool:l},e!==null&&hi(t,null),ir(),Rc(t),e!==null&&sl(e,t,n,!0),null}function Mi(e,t){var a=t.ref;if(a===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(c(284));(e===null||e.ref!==a)&&(t.flags|=4194816)}}function jr(e,t,a,n,l){return Ia(t),a=or(e,t,a,n,void 0,l),n=sr(),e!==null&&!ut?(cr(e,t,l),ra(e,t,l)):(ze&&n&&Zu(t),t.flags|=1,ht(e,t,a,l),t.child)}function Wc(e,t,a,n,l,i){return Ia(t),t.updateQueue=null,a=Js(t,n,a,l),Qs(e),n=sr(),e!==null&&!ut?(cr(e,t,i),ra(e,t,i)):(ze&&n&&Zu(t),t.flags|=1,ht(e,t,a,i),t.child)}function $c(e,t,a,n,l){if(Ia(t),t.stateNode===null){var i=Sn,u=a.contextType;typeof u=="object"&&u!==null&&(i=pt(u)),i=new a(n,i),t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=kr,t.stateNode=i,i._reactInternals=t,i=t.stateNode,i.props=n,i.state=t.memoizedState,i.refs={},tr(t),u=a.contextType,i.context=typeof u=="object"&&u!==null?pt(u):Sn,i.state=t.memoizedState,u=a.getDerivedStateFromProps,typeof u=="function"&&(Sr(t,a,u,n),i.state=t.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(u=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),u!==i.state&&kr.enqueueReplaceState(i,i.state,null),yl(t,n,i,l),ml(),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308),n=!0}else if(e===null){i=t.stateNode;var o=t.memoizedProps,d=an(a,o);i.props=d;var D=i.context,B=a.contextType;u=Sn,typeof B=="object"&&B!==null&&(u=pt(B));var _=a.getDerivedStateFromProps;B=typeof _=="function"||typeof i.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,B||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(o||D!==u)&&_c(t,i,n,u),ya=!1;var S=t.memoizedState;i.state=S,yl(t,n,i,l),ml(),D=t.memoizedState,o||S!==D||ya?(typeof _=="function"&&(Sr(t,a,_,n),D=t.memoizedState),(d=ya||Hc(t,a,d,n,S,D,u))?(B||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(t.flags|=4194308)):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=D),i.props=n,i.state=D,i.context=u,n=d):(typeof i.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{i=t.stateNode,ar(e,t),u=t.memoizedProps,B=an(a,u),i.props=B,_=t.pendingProps,S=i.context,D=a.contextType,d=Sn,typeof D=="object"&&D!==null&&(d=pt(D)),o=a.getDerivedStateFromProps,(D=typeof o=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==_||S!==d)&&_c(t,i,n,d),ya=!1,S=t.memoizedState,i.state=S,yl(t,n,i,l),ml();var k=t.memoizedState;u!==_||S!==k||ya||e!==null&&e.dependencies!==null&&si(e.dependencies)?(typeof o=="function"&&(Sr(t,a,o,n),k=t.memoizedState),(B=ya||Hc(t,a,B,n,S,k,d)||e!==null&&e.dependencies!==null&&si(e.dependencies))?(D||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(n,k,d),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(n,k,d)),typeof i.componentDidUpdate=="function"&&(t.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&S===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&S===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=k),i.props=n,i.state=k,i.context=d,n=B):(typeof i.componentDidUpdate!="function"||u===e.memoizedProps&&S===e.memoizedState||(t.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===e.memoizedProps&&S===e.memoizedState||(t.flags|=1024),n=!1)}return i=n,Mi(e,t),n=(t.flags&128)!==0,i||n?(i=t.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:i.render(),t.flags|=1,e!==null&&n?(t.child=zn(t,e.child,null,l),t.child=zn(t,null,a,l)):ht(e,t,a,l),t.memoizedState=i.state,e=t.child):e=ra(e,t,l),e}function Fc(e,t,a,n){return rl(),t.flags|=256,ht(e,t,a,n),t.child}var Nr={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Mr(e){return{baseLanes:e,cachePool:Us()}}function Ar(e,t,a){return e=e!==null?e.childLanes&~a:0,t&&(e|=Vt),e}function Ic(e,t,a){var n=t.pendingProps,l=!1,i=(t.flags&128)!==0,u;if((u=i)||(u=e!==null&&e.memoizedState===null?!1:(nt.current&2)!==0),u&&(l=!0,t.flags&=-129),u=(t.flags&32)!==0,t.flags&=-33,e===null){if(ze){if(l?xa(t):Ta(),ze){var o=Je,d;if(d=o){e:{for(d=o,o=Xt;d.nodeType!==8;){if(!o){o=null;break e}if(d=Kt(d.nextSibling),d===null){o=null;break e}}o=d}o!==null?(t.memoizedState={dehydrated:o,treeContext:Qa!==null?{id:ta,overflow:aa}:null,retryLane:536870912,hydrationErrors:null},d=Mt(18,null,null,0),d.stateNode=o,d.return=t,t.child=d,bt=t,Je=null,d=!0):d=!1}d||$a(t)}if(o=t.memoizedState,o!==null&&(o=o.dehydrated,o!==null))return fo(o)?t.lanes=32:t.lanes=536870912,null;ua(t)}return o=n.children,n=n.fallback,l?(Ta(),l=t.mode,o=Ai({mode:"hidden",children:o},l),n=Xa(n,l,a,null),o.return=t,n.return=t,o.sibling=n,t.child=o,l=t.child,l.memoizedState=Mr(a),l.childLanes=Ar(e,u,a),t.memoizedState=Nr,n):(xa(t),Er(t,o))}if(d=e.memoizedState,d!==null&&(o=d.dehydrated,o!==null)){if(i)t.flags&256?(xa(t),t.flags&=-257,t=Br(e,t,a)):t.memoizedState!==null?(Ta(),t.child=e.child,t.flags|=128,t=null):(Ta(),l=n.fallback,o=t.mode,n=Ai({mode:"visible",children:n.children},o),l=Xa(l,o,a,null),l.flags|=2,n.return=t,l.return=t,n.sibling=l,t.child=n,zn(t,e.child,null,a),n=t.child,n.memoizedState=Mr(a),n.childLanes=Ar(e,u,a),t.memoizedState=Nr,t=l);else if(xa(t),fo(o)){if(u=o.nextSibling&&o.nextSibling.dataset,u)var D=u.dgst;u=D,n=Error(c(419)),n.stack="",n.digest=u,ol({value:n,source:null,stack:null}),t=Br(e,t,a)}else if(ut||sl(e,t,a,!1),u=(a&e.childLanes)!==0,ut||u){if(u=Ye,u!==null&&(n=a&-a,n=(n&42)!==0?1:du(n),n=(n&(u.suspendedLanes|a))!==0?0:n,n!==0&&n!==d.retryLane))throw d.retryLane=n,Dn(e,n),zt(u,e,n),Yc;o.data==="$?"||Jr(),t=Br(e,t,a)}else o.data==="$?"?(t.flags|=192,t.child=e.child,t=null):(e=d.treeContext,Je=Kt(o.nextSibling),bt=t,ze=!0,Wa=null,Xt=!1,e!==null&&(Ut[Pt++]=ta,Ut[Pt++]=aa,Ut[Pt++]=Qa,ta=e.id,aa=e.overflow,Qa=t),t=Er(t,n.children),t.flags|=4096);return t}return l?(Ta(),l=n.fallback,o=t.mode,d=e.child,D=d.sibling,n=ea(d,{mode:"hidden",children:n.children}),n.subtreeFlags=d.subtreeFlags&65011712,D!==null?l=ea(D,l):(l=Xa(l,o,a,null),l.flags|=2),l.return=t,n.return=t,n.sibling=l,t.child=n,n=l,l=t.child,o=e.child.memoizedState,o===null?o=Mr(a):(d=o.cachePool,d!==null?(D=at._currentValue,d=d.parent!==D?{parent:D,pool:D}:d):d=Us(),o={baseLanes:o.baseLanes|a,cachePool:d}),l.memoizedState=o,l.childLanes=Ar(e,u,a),t.memoizedState=Nr,n):(xa(t),a=e.child,e=a.sibling,a=ea(a,{mode:"visible",children:n.children}),a.return=t,a.sibling=null,e!==null&&(u=t.deletions,u===null?(t.deletions=[e],t.flags|=16):u.push(e)),t.child=a,t.memoizedState=null,a)}function Er(e,t){return t=Ai({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Ai(e,t){return e=Mt(22,e,null,t),e.lanes=0,e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},e}function Br(e,t,a){return zn(t,e.child,null,a),e=Er(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function eh(e,t,a){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),Ju(e.return,t,a)}function Or(e,t,a,n,l){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:l}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=n,i.tail=a,i.tailMode=l)}function th(e,t,a){var n=t.pendingProps,l=n.revealOrder,i=n.tail;if(ht(e,t,n.children,a),n=nt.current,(n&2)!==0)n=n&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&eh(e,a,t);else if(e.tag===19)eh(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}n&=1}switch(L(nt,n),l){case"forwards":for(a=t.child,l=null;a!==null;)e=a.alternate,e!==null&&wi(e)===null&&(l=a),a=a.sibling;a=l,a===null?(l=t.child,t.child=null):(l=a.sibling,a.sibling=null),Or(t,!1,l,a,i);break;case"backwards":for(a=null,l=t.child,t.child=null;l!==null;){if(e=l.alternate,e!==null&&wi(e)===null){t.child=l;break}e=l.sibling,l.sibling=a,a=l,l=e}Or(t,!0,a,null,i);break;case"together":Or(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function ra(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),ja|=t.lanes,(a&t.childLanes)===0)if(e!==null){if(sl(e,t,a,!1),(a&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(c(153));if(t.child!==null){for(e=t.child,a=ea(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=ea(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function zr(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&si(e)))}function gg(e,t,a){switch(t.tag){case 3:ve(t,t.stateNode.containerInfo),ma(t,at,e.memoizedState.cache),rl();break;case 27:case 5:Be(t);break;case 4:ve(t,t.stateNode.containerInfo);break;case 10:ma(t,t.type,t.memoizedProps.value);break;case 13:var n=t.memoizedState;if(n!==null)return n.dehydrated!==null?(xa(t),t.flags|=128,null):(a&t.child.childLanes)!==0?Ic(e,t,a):(xa(t),e=ra(e,t,a),e!==null?e.sibling:null);xa(t);break;case 19:var l=(e.flags&128)!==0;if(n=(a&t.childLanes)!==0,n||(sl(e,t,a,!1),n=(a&t.childLanes)!==0),l){if(n)return th(e,t,a);t.flags|=128}if(l=t.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),L(nt,nt.current),n)break;return null;case 22:case 23:return t.lanes=0,Qc(e,t,a);case 24:ma(t,at,e.memoizedState.cache)}return ra(e,t,a)}function ah(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps)ut=!0;else{if(!zr(e,a)&&(t.flags&128)===0)return ut=!1,gg(e,t,a);ut=(e.flags&131072)!==0}else ut=!1,ze&&(t.flags&1048576)!==0&&Os(t,oi,t.index);switch(t.lanes=0,t.tag){case 16:e:{e=t.pendingProps;var n=t.elementType,l=n._init;if(n=l(n._payload),t.type=n,typeof n=="function")Vu(n)?(e=an(n,e),t.tag=1,t=$c(null,t,n,e,a)):(t.tag=0,t=jr(null,t,n,e,a));else{if(n!=null){if(l=n.$$typeof,l===te){t.tag=11,t=Zc(null,t,n,e,a);break e}else if(l===X){t.tag=14,t=Kc(null,t,n,e,a);break e}}throw t=K(n)||n,Error(c(306,t,""))}}return t;case 0:return jr(e,t,t.type,t.pendingProps,a);case 1:return n=t.type,l=an(n,t.pendingProps),$c(e,t,n,l,a);case 3:e:{if(ve(t,t.stateNode.containerInfo),e===null)throw Error(c(387));n=t.pendingProps;var i=t.memoizedState;l=i.element,ar(e,t),yl(t,n,null,a);var u=t.memoizedState;if(n=u.cache,ma(t,at,n),n!==i.cache&&Wu(t,[at],a,!0),ml(),n=u.element,i.isDehydrated)if(i={element:n,isDehydrated:!1,cache:u.cache},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){t=Fc(e,t,n,a);break e}else if(n!==l){l=_t(Error(c(424)),t),ol(l),t=Fc(e,t,n,a);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Je=Kt(e.firstChild),bt=t,ze=!0,Wa=null,Xt=!0,a=Cc(t,null,n,a),t.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(rl(),n===l){t=ra(e,t,a);break e}ht(e,t,n,a)}t=t.child}return t;case 26:return Mi(e,t),e===null?(a=rf(t.type,null,t.pendingProps,null))?t.memoizedState=a:ze||(a=t.type,e=t.pendingProps,n=qi(V.current).createElement(a),n[yt]=t,n[xt]=e,dt(n,a,e),it(n),t.stateNode=n):t.memoizedState=rf(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Be(t),e===null&&ze&&(n=t.stateNode=nf(t.type,t.pendingProps,V.current),bt=t,Xt=!0,l=Je,Ea(t.type)?(go=l,Je=Kt(n.firstChild)):Je=l),ht(e,t,t.pendingProps.children,a),Mi(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&ze&&((l=n=Je)&&(n=Vg(n,t.type,t.pendingProps,Xt),n!==null?(t.stateNode=n,bt=t,Je=Kt(n.firstChild),Xt=!1,l=!0):l=!1),l||$a(t)),Be(t),l=t.type,i=t.pendingProps,u=e!==null?e.memoizedProps:null,n=i.children,so(l,i)?n=null:u!==null&&so(l,u)&&(t.flags|=32),t.memoizedState!==null&&(l=or(e,t,ug,null,null,a),Ll._currentValue=l),Mi(e,t),ht(e,t,n,a),t.child;case 6:return e===null&&ze&&((e=a=Je)&&(a=qg(a,t.pendingProps,Xt),a!==null?(t.stateNode=a,bt=t,Je=null,e=!0):e=!1),e||$a(t)),null;case 13:return Ic(e,t,a);case 4:return ve(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=zn(t,null,n,a):ht(e,t,n,a),t.child;case 11:return Zc(e,t,t.type,t.pendingProps,a);case 7:return ht(e,t,t.pendingProps,a),t.child;case 8:return ht(e,t,t.pendingProps.children,a),t.child;case 12:return ht(e,t,t.pendingProps.children,a),t.child;case 10:return n=t.pendingProps,ma(t,t.type,n.value),ht(e,t,n.children,a),t.child;case 9:return l=t.type._context,n=t.pendingProps.children,Ia(t),l=pt(l),n=n(l),t.flags|=1,ht(e,t,n,a),t.child;case 14:return Kc(e,t,t.type,t.pendingProps,a);case 15:return Xc(e,t,t.type,t.pendingProps,a);case 19:return th(e,t,a);case 31:return n=t.pendingProps,a=t.mode,n={mode:n.mode,children:n.children},e===null?(a=Ai(n,a),a.ref=t.ref,t.child=a,a.return=t,t=a):(a=ea(e.child,n),a.ref=t.ref,t.child=a,a.return=t,t=a),t;case 22:return Qc(e,t,a);case 24:return Ia(t),n=pt(at),e===null?(l=Iu(),l===null&&(l=Ye,i=$u(),l.pooledCache=i,i.refCount++,i!==null&&(l.pooledCacheLanes|=a),l=i),t.memoizedState={parent:n,cache:l},tr(t),ma(t,at,l)):((e.lanes&a)!==0&&(ar(e,t),yl(t,null,null,a),ml()),l=e.memoizedState,i=t.memoizedState,l.parent!==n?(l={parent:n,cache:n},t.memoizedState=l,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=l),ma(t,at,n)):(n=i.cache,ma(t,at,n),n!==l.cache&&Wu(t,[at],a,!0))),ht(e,t,t.pendingProps.children,a),t.child;case 29:throw t.pendingProps}throw Error(c(156,t.tag))}function oa(e){e.flags|=4}function nh(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!ff(t)){if(t=Gt.current,t!==null&&((Ae&4194048)===Ae?Qt!==null:(Ae&62914560)!==Ae&&(Ae&536870912)===0||t!==Qt))throw dl=er,Ps;e.flags|=8192}}function Ei(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Ro():536870912,e.lanes|=t,_n|=t)}function Sl(e,t){if(!ze)switch(e.tailMode){case"hidden":t=e.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function Qe(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,n=0;if(t)for(var l=e.child;l!==null;)a|=l.lanes|l.childLanes,n|=l.subtreeFlags&65011712,n|=l.flags&65011712,l.return=e,l=l.sibling;else for(l=e.child;l!==null;)a|=l.lanes|l.childLanes,n|=l.subtreeFlags,n|=l.flags,l.return=e,l=l.sibling;return e.subtreeFlags|=n,e.childLanes=a,t}function mg(e,t,a){var n=t.pendingProps;switch(Ku(t),t.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qe(t),null;case 1:return Qe(t),null;case 3:return a=t.stateNode,n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),la(at),Se(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(ul(t)?oa(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Rs())),Qe(t),null;case 26:return a=t.memoizedState,e===null?(oa(t),a!==null?(Qe(t),nh(t,a)):(Qe(t),t.flags&=-16777217)):a?a!==e.memoizedState?(oa(t),Qe(t),nh(t,a)):(Qe(t),t.flags&=-16777217):(e.memoizedProps!==n&&oa(t),Qe(t),t.flags&=-16777217),null;case 27:ue(t),a=V.current;var l=t.type;if(e!==null&&t.stateNode!=null)e.memoizedProps!==n&&oa(t);else{if(!n){if(t.stateNode===null)throw Error(c(166));return Qe(t),null}e=Y.current,ul(t)?zs(t):(e=nf(l,n,a),t.stateNode=e,oa(t))}return Qe(t),null;case 5:if(ue(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==n&&oa(t);else{if(!n){if(t.stateNode===null)throw Error(c(166));return Qe(t),null}if(e=Y.current,ul(t))zs(t);else{switch(l=qi(V.current),e){case 1:e=l.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:e=l.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":e=l.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":e=l.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":e=l.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild);break;case"select":e=typeof n.is=="string"?l.createElement("select",{is:n.is}):l.createElement("select"),n.multiple?e.multiple=!0:n.size&&(e.size=n.size);break;default:e=typeof n.is=="string"?l.createElement(a,{is:n.is}):l.createElement(a)}}e[yt]=t,e[xt]=n;e:for(l=t.child;l!==null;){if(l.tag===5||l.tag===6)e.appendChild(l.stateNode);else if(l.tag!==4&&l.tag!==27&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===t)break e;for(;l.sibling===null;){if(l.return===null||l.return===t)break e;l=l.return}l.sibling.return=l.return,l=l.sibling}t.stateNode=e;e:switch(dt(e,a,n),a){case"button":case"input":case"select":case"textarea":e=!!n.autoFocus;break e;case"img":e=!0;break e;default:e=!1}e&&oa(t)}}return Qe(t),t.flags&=-16777217,null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==n&&oa(t);else{if(typeof n!="string"&&t.stateNode===null)throw Error(c(166));if(e=V.current,ul(t)){if(e=t.stateNode,a=t.memoizedProps,n=null,l=bt,l!==null)switch(l.tag){case 27:case 5:n=l.memoizedProps}e[yt]=t,e=!!(e.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||Wh(e.nodeValue,a)),e||$a(t)}else e=qi(e).createTextNode(n),e[yt]=t,t.stateNode=e}return Qe(t),null;case 13:if(n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(l=ul(t),n!==null&&n.dehydrated!==null){if(e===null){if(!l)throw Error(c(318));if(l=t.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(c(317));l[yt]=t}else rl(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Qe(t),l=!1}else l=Rs(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=l),l=!0;if(!l)return t.flags&256?(ua(t),t):(ua(t),null)}if(ua(t),(t.flags&128)!==0)return t.lanes=a,t;if(a=n!==null,e=e!==null&&e.memoizedState!==null,a){n=t.child,l=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(l=n.alternate.memoizedState.cachePool.pool);var i=null;n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(i=n.memoizedState.cachePool.pool),i!==l&&(n.flags|=2048)}return a!==e&&a&&(t.child.flags|=8192),Ei(t,t.updateQueue),Qe(t),null;case 4:return Se(),e===null&&lo(t.stateNode.containerInfo),Qe(t),null;case 10:return la(t.type),Qe(t),null;case 19:if(E(nt),l=t.memoizedState,l===null)return Qe(t),null;if(n=(t.flags&128)!==0,i=l.rendering,i===null)if(n)Sl(l,!1);else{if(We!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(i=wi(e),i!==null){for(t.flags|=128,Sl(l,!1),e=i.updateQueue,t.updateQueue=e,Ei(t,e),t.subtreeFlags=0,e=a,a=t.child;a!==null;)Bs(a,e),a=a.sibling;return L(nt,nt.current&1|2),t.child}e=e.sibling}l.tail!==null&&re()>zi&&(t.flags|=128,n=!0,Sl(l,!1),t.lanes=4194304)}else{if(!n)if(e=wi(i),e!==null){if(t.flags|=128,n=!0,e=e.updateQueue,t.updateQueue=e,Ei(t,e),Sl(l,!0),l.tail===null&&l.tailMode==="hidden"&&!i.alternate&&!ze)return Qe(t),null}else 2*re()-l.renderingStartTime>zi&&a!==536870912&&(t.flags|=128,n=!0,Sl(l,!1),t.lanes=4194304);l.isBackwards?(i.sibling=t.child,t.child=i):(e=l.last,e!==null?e.sibling=i:t.child=i,l.last=i)}return l.tail!==null?(t=l.tail,l.rendering=t,l.tail=t.sibling,l.renderingStartTime=re(),t.sibling=null,e=nt.current,L(nt,n?e&1|2:e&1),t):(Qe(t),null);case 22:case 23:return ua(t),ur(),n=t.memoizedState!==null,e!==null?e.memoizedState!==null!==n&&(t.flags|=8192):n&&(t.flags|=8192),n?(a&536870912)!==0&&(t.flags&128)===0&&(Qe(t),t.subtreeFlags&6&&(t.flags|=8192)):Qe(t),a=t.updateQueue,a!==null&&Ei(t,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),n=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),n!==a&&(t.flags|=2048),e!==null&&E(en),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),t.memoizedState.cache!==a&&(t.flags|=2048),la(at),Qe(t),null;case 25:return null;case 30:return null}throw Error(c(156,t.tag))}function yg(e,t){switch(Ku(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return la(at),Se(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return ue(t),null;case 13:if(ua(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(c(340));rl()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return E(nt),null;case 4:return Se(),null;case 10:return la(t.type),null;case 22:case 23:return ua(t),ur(),e!==null&&E(en),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return la(at),null;case 25:return null;default:return null}}function lh(e,t){switch(Ku(t),t.tag){case 3:la(at),Se();break;case 26:case 27:case 5:ue(t);break;case 4:Se();break;case 13:ua(t);break;case 19:E(nt);break;case 10:la(t.type);break;case 22:case 23:ua(t),ur(),e!==null&&E(en);break;case 24:la(at)}}function kl(e,t){try{var a=t.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var l=n.next;a=l;do{if((a.tag&e)===e){n=void 0;var i=a.create,u=a.inst;n=i(),u.destroy=n}a=a.next}while(a!==l)}}catch(o){Ve(t,t.return,o)}}function Da(e,t,a){try{var n=t.updateQueue,l=n!==null?n.lastEffect:null;if(l!==null){var i=l.next;n=i;do{if((n.tag&e)===e){var u=n.inst,o=u.destroy;if(o!==void 0){u.destroy=void 0,l=t;var d=a,D=o;try{D()}catch(B){Ve(l,d,B)}}}n=n.next}while(n!==i)}}catch(B){Ve(t,t.return,B)}}function ih(e){var t=e.updateQueue;if(t!==null){var a=e.stateNode;try{Ks(t,a)}catch(n){Ve(e,e.return,n)}}}function uh(e,t,a){a.props=an(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(n){Ve(e,t,n)}}function wl(e,t){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var n=e.stateNode;break;case 30:n=e.stateNode;break;default:n=e.stateNode}typeof a=="function"?e.refCleanup=a(n):a.current=n}}catch(l){Ve(e,t,l)}}function Jt(e,t){var a=e.ref,n=e.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(l){Ve(e,t,l)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(l){Ve(e,t,l)}else a.current=null}function rh(e){var t=e.type,a=e.memoizedProps,n=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(l){Ve(e,e.return,l)}}function Cr(e,t,a){try{var n=e.stateNode;_g(n,e.type,a,t),n[xt]=t}catch(l){Ve(e,e.return,l)}}function oh(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ea(e.type)||e.tag===4}function Rr(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||oh(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ea(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Hr(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,t):(t=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.appendChild(e),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=Vi));else if(n!==4&&(n===27&&Ea(e.type)&&(a=e.stateNode,t=null),e=e.child,e!==null))for(Hr(e,t,a),e=e.sibling;e!==null;)Hr(e,t,a),e=e.sibling}function Bi(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?a.insertBefore(e,t):a.appendChild(e);else if(n!==4&&(n===27&&Ea(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(Bi(e,t,a),e=e.sibling;e!==null;)Bi(e,t,a),e=e.sibling}function sh(e){var t=e.stateNode,a=e.memoizedProps;try{for(var n=e.type,l=t.attributes;l.length;)t.removeAttributeNode(l[0]);dt(t,n,a),t[yt]=e,t[xt]=a}catch(i){Ve(e,e.return,i)}}var sa=!1,Fe=!1,_r=!1,ch=typeof WeakSet=="function"?WeakSet:Set,rt=null;function pg(e,t){if(e=e.containerInfo,ro=Ji,e=Ts(e),Ru(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var n=a.getSelection&&a.getSelection();if(n&&n.rangeCount!==0){a=n.anchorNode;var l=n.anchorOffset,i=n.focusNode;n=n.focusOffset;try{a.nodeType,i.nodeType}catch{a=null;break e}var u=0,o=-1,d=-1,D=0,B=0,_=e,S=null;t:for(;;){for(var k;_!==a||l!==0&&_.nodeType!==3||(o=u+l),_!==i||n!==0&&_.nodeType!==3||(d=u+n),_.nodeType===3&&(u+=_.nodeValue.length),(k=_.firstChild)!==null;)S=_,_=k;for(;;){if(_===e)break t;if(S===a&&++D===l&&(o=u),S===i&&++B===n&&(d=u),(k=_.nextSibling)!==null)break;_=S,S=_.parentNode}_=k}a=o===-1||d===-1?null:{start:o,end:d}}else a=null}a=a||{start:0,end:0}}else a=null;for(oo={focusedElem:e,selectionRange:a},Ji=!1,rt=t;rt!==null;)if(t=rt,e=t.child,(t.subtreeFlags&1024)!==0&&e!==null)e.return=t,rt=e;else for(;rt!==null;){switch(t=rt,i=t.alternate,e=t.flags,t.tag){case 0:break;case 11:case 15:break;case 1:if((e&1024)!==0&&i!==null){e=void 0,a=t,l=i.memoizedProps,i=i.memoizedState,n=a.stateNode;try{var pe=an(a.type,l,a.elementType===a.type);e=n.getSnapshotBeforeUpdate(pe,i),n.__reactInternalSnapshotBeforeUpdate=e}catch(ge){Ve(a,a.return,ge)}}break;case 3:if((e&1024)!==0){if(e=t.stateNode.containerInfo,a=e.nodeType,a===9)ho(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":ho(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(c(163))}if(e=t.sibling,e!==null){e.return=t.return,rt=e;break}rt=t.return}}function hh(e,t,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:Sa(e,a),n&4&&kl(5,a);break;case 1:if(Sa(e,a),n&4)if(e=a.stateNode,t===null)try{e.componentDidMount()}catch(u){Ve(a,a.return,u)}else{var l=an(a.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(l,t,e.__reactInternalSnapshotBeforeUpdate)}catch(u){Ve(a,a.return,u)}}n&64&&ih(a),n&512&&wl(a,a.return);break;case 3:if(Sa(e,a),n&64&&(e=a.updateQueue,e!==null)){if(t=null,a.child!==null)switch(a.child.tag){case 27:case 5:t=a.child.stateNode;break;case 1:t=a.child.stateNode}try{Ks(e,t)}catch(u){Ve(a,a.return,u)}}break;case 27:t===null&&n&4&&sh(a);case 26:case 5:Sa(e,a),t===null&&n&4&&rh(a),n&512&&wl(a,a.return);break;case 12:Sa(e,a);break;case 13:Sa(e,a),n&4&&gh(e,a),n&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=jg.bind(null,a),Yg(e,a))));break;case 22:if(n=a.memoizedState!==null||sa,!n){t=t!==null&&t.memoizedState!==null||Fe,l=sa;var i=Fe;sa=n,(Fe=t)&&!i?ka(e,a,(a.subtreeFlags&8772)!==0):Sa(e,a),sa=l,Fe=i}break;case 30:break;default:Sa(e,a)}}function fh(e){var t=e.alternate;t!==null&&(e.alternate=null,fh(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&yu(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Xe=null,St=!1;function ca(e,t,a){for(a=a.child;a!==null;)dh(e,t,a),a=a.sibling}function dh(e,t,a){if(Ke&&typeof Ke.onCommitFiberUnmount=="function")try{Ke.onCommitFiberUnmount(qe,a)}catch{}switch(a.tag){case 26:Fe||Jt(a,t),ca(e,t,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Fe||Jt(a,t);var n=Xe,l=St;Ea(a.type)&&(Xe=a.stateNode,St=!1),ca(e,t,a),Cl(a.stateNode),Xe=n,St=l;break;case 5:Fe||Jt(a,t);case 6:if(n=Xe,l=St,Xe=null,ca(e,t,a),Xe=n,St=l,Xe!==null)if(St)try{(Xe.nodeType===9?Xe.body:Xe.nodeName==="HTML"?Xe.ownerDocument.body:Xe).removeChild(a.stateNode)}catch(i){Ve(a,t,i)}else try{Xe.removeChild(a.stateNode)}catch(i){Ve(a,t,i)}break;case 18:Xe!==null&&(St?(e=Xe,tf(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Vl(e)):tf(Xe,a.stateNode));break;case 4:n=Xe,l=St,Xe=a.stateNode.containerInfo,St=!0,ca(e,t,a),Xe=n,St=l;break;case 0:case 11:case 14:case 15:Fe||Da(2,a,t),Fe||Da(4,a,t),ca(e,t,a);break;case 1:Fe||(Jt(a,t),n=a.stateNode,typeof n.componentWillUnmount=="function"&&uh(a,t,n)),ca(e,t,a);break;case 21:ca(e,t,a);break;case 22:Fe=(n=Fe)||a.memoizedState!==null,ca(e,t,a),Fe=n;break;default:ca(e,t,a)}}function gh(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Vl(e)}catch(a){Ve(t,t.return,a)}}function vg(e){switch(e.tag){case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new ch),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new ch),t;default:throw Error(c(435,e.tag))}}function Lr(e,t){var a=vg(e);t.forEach(function(n){var l=Ng.bind(null,e,n);a.has(n)||(a.add(n),n.then(l,l))})}function At(e,t){var a=t.deletions;if(a!==null)for(var n=0;n<a.length;n++){var l=a[n],i=e,u=t,o=u;e:for(;o!==null;){switch(o.tag){case 27:if(Ea(o.type)){Xe=o.stateNode,St=!1;break e}break;case 5:Xe=o.stateNode,St=!1;break e;case 3:case 4:Xe=o.stateNode.containerInfo,St=!0;break e}o=o.return}if(Xe===null)throw Error(c(160));dh(i,u,l),Xe=null,St=!1,i=l.alternate,i!==null&&(i.return=null),l.return=null}if(t.subtreeFlags&13878)for(t=t.child;t!==null;)mh(t,e),t=t.sibling}var Zt=null;function mh(e,t){var a=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:At(t,e),Et(e),n&4&&(Da(3,e,e.return),kl(3,e),Da(5,e,e.return));break;case 1:At(t,e),Et(e),n&512&&(Fe||a===null||Jt(a,a.return)),n&64&&sa&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:var l=Zt;if(At(t,e),Et(e),n&512&&(Fe||a===null||Jt(a,a.return)),n&4){var i=a!==null?a.memoizedState:null;if(n=e.memoizedState,a===null)if(n===null)if(e.stateNode===null){e:{n=e.type,a=e.memoizedProps,l=l.ownerDocument||l;t:switch(n){case"title":i=l.getElementsByTagName("title")[0],(!i||i[Jn]||i[yt]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=l.createElement(n),l.head.insertBefore(i,l.querySelector("head > title"))),dt(i,n,a),i[yt]=e,it(i),n=i;break e;case"link":var u=cf("link","href",l).get(n+(a.href||""));if(u){for(var o=0;o<u.length;o++)if(i=u[o],i.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&i.getAttribute("rel")===(a.rel==null?null:a.rel)&&i.getAttribute("title")===(a.title==null?null:a.title)&&i.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){u.splice(o,1);break t}}i=l.createElement(n),dt(i,n,a),l.head.appendChild(i);break;case"meta":if(u=cf("meta","content",l).get(n+(a.content||""))){for(o=0;o<u.length;o++)if(i=u[o],i.getAttribute("content")===(a.content==null?null:""+a.content)&&i.getAttribute("name")===(a.name==null?null:a.name)&&i.getAttribute("property")===(a.property==null?null:a.property)&&i.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&i.getAttribute("charset")===(a.charSet==null?null:a.charSet)){u.splice(o,1);break t}}i=l.createElement(n),dt(i,n,a),l.head.appendChild(i);break;default:throw Error(c(468,n))}i[yt]=e,it(i),n=i}e.stateNode=n}else hf(l,e.type,e.stateNode);else e.stateNode=sf(l,n,e.memoizedProps);else i!==n?(i===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):i.count--,n===null?hf(l,e.type,e.stateNode):sf(l,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Cr(e,e.memoizedProps,a.memoizedProps)}break;case 27:At(t,e),Et(e),n&512&&(Fe||a===null||Jt(a,a.return)),a!==null&&n&4&&Cr(e,e.memoizedProps,a.memoizedProps);break;case 5:if(At(t,e),Et(e),n&512&&(Fe||a===null||Jt(a,a.return)),e.flags&32){l=e.stateNode;try{mn(l,"")}catch(k){Ve(e,e.return,k)}}n&4&&e.stateNode!=null&&(l=e.memoizedProps,Cr(e,l,a!==null?a.memoizedProps:l)),n&1024&&(_r=!0);break;case 6:if(At(t,e),Et(e),n&4){if(e.stateNode===null)throw Error(c(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n}catch(k){Ve(e,e.return,k)}}break;case 3:if(Ki=null,l=Zt,Zt=Yi(t.containerInfo),At(t,e),Zt=l,Et(e),n&4&&a!==null&&a.memoizedState.isDehydrated)try{Vl(t.containerInfo)}catch(k){Ve(e,e.return,k)}_r&&(_r=!1,yh(e));break;case 4:n=Zt,Zt=Yi(e.stateNode.containerInfo),At(t,e),Et(e),Zt=n;break;case 12:At(t,e),Et(e);break;case 13:At(t,e),Et(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Yr=re()),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Lr(e,n)));break;case 22:l=e.memoizedState!==null;var d=a!==null&&a.memoizedState!==null,D=sa,B=Fe;if(sa=D||l,Fe=B||d,At(t,e),Fe=B,sa=D,Et(e),n&8192)e:for(t=e.stateNode,t._visibility=l?t._visibility&-2:t._visibility|1,l&&(a===null||d||sa||Fe||nn(e)),a=null,t=e;;){if(t.tag===5||t.tag===26){if(a===null){d=a=t;try{if(i=d.stateNode,l)u=i.style,typeof u.setProperty=="function"?u.setProperty("display","none","important"):u.display="none";else{o=d.stateNode;var _=d.memoizedProps.style,S=_!=null&&_.hasOwnProperty("display")?_.display:null;o.style.display=S==null||typeof S=="boolean"?"":(""+S).trim()}}catch(k){Ve(d,d.return,k)}}}else if(t.tag===6){if(a===null){d=t;try{d.stateNode.nodeValue=l?"":d.memoizedProps}catch(k){Ve(d,d.return,k)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;a===t&&(a=null),t=t.return}a===t&&(a=null),t.sibling.return=t.return,t=t.sibling}n&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Lr(e,a))));break;case 19:At(t,e),Et(e),n&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Lr(e,n)));break;case 30:break;case 21:break;default:At(t,e),Et(e)}}function Et(e){var t=e.flags;if(t&2){try{for(var a,n=e.return;n!==null;){if(oh(n)){a=n;break}n=n.return}if(a==null)throw Error(c(160));switch(a.tag){case 27:var l=a.stateNode,i=Rr(e);Bi(e,i,l);break;case 5:var u=a.stateNode;a.flags&32&&(mn(u,""),a.flags&=-33);var o=Rr(e);Bi(e,o,u);break;case 3:case 4:var d=a.stateNode.containerInfo,D=Rr(e);Hr(e,D,d);break;default:throw Error(c(161))}}catch(B){Ve(e,e.return,B)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function yh(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;yh(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function Sa(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)hh(e,t.alternate,t),t=t.sibling}function nn(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Da(4,t,t.return),nn(t);break;case 1:Jt(t,t.return);var a=t.stateNode;typeof a.componentWillUnmount=="function"&&uh(t,t.return,a),nn(t);break;case 27:Cl(t.stateNode);case 26:case 5:Jt(t,t.return),nn(t);break;case 22:t.memoizedState===null&&nn(t);break;case 30:nn(t);break;default:nn(t)}e=e.sibling}}function ka(e,t,a){for(a=a&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var n=t.alternate,l=e,i=t,u=i.flags;switch(i.tag){case 0:case 11:case 15:ka(l,i,a),kl(4,i);break;case 1:if(ka(l,i,a),n=i,l=n.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(D){Ve(n,n.return,D)}if(n=i,l=n.updateQueue,l!==null){var o=n.stateNode;try{var d=l.shared.hiddenCallbacks;if(d!==null)for(l.shared.hiddenCallbacks=null,l=0;l<d.length;l++)Zs(d[l],o)}catch(D){Ve(n,n.return,D)}}a&&u&64&&ih(i),wl(i,i.return);break;case 27:sh(i);case 26:case 5:ka(l,i,a),a&&n===null&&u&4&&rh(i),wl(i,i.return);break;case 12:ka(l,i,a);break;case 13:ka(l,i,a),a&&u&4&&gh(l,i);break;case 22:i.memoizedState===null&&ka(l,i,a),wl(i,i.return);break;case 30:break;default:ka(l,i,a)}t=t.sibling}}function Ur(e,t){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&cl(a))}function Pr(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&cl(e))}function Wt(e,t,a,n){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)ph(e,t,a,n),t=t.sibling}function ph(e,t,a,n){var l=t.flags;switch(t.tag){case 0:case 11:case 15:Wt(e,t,a,n),l&2048&&kl(9,t);break;case 1:Wt(e,t,a,n);break;case 3:Wt(e,t,a,n),l&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&cl(e)));break;case 12:if(l&2048){Wt(e,t,a,n),e=t.stateNode;try{var i=t.memoizedProps,u=i.id,o=i.onPostCommit;typeof o=="function"&&o(u,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(d){Ve(t,t.return,d)}}else Wt(e,t,a,n);break;case 13:Wt(e,t,a,n);break;case 23:break;case 22:i=t.stateNode,u=t.alternate,t.memoizedState!==null?i._visibility&2?Wt(e,t,a,n):jl(e,t):i._visibility&2?Wt(e,t,a,n):(i._visibility|=2,Cn(e,t,a,n,(t.subtreeFlags&10256)!==0)),l&2048&&Ur(u,t);break;case 24:Wt(e,t,a,n),l&2048&&Pr(t.alternate,t);break;default:Wt(e,t,a,n)}}function Cn(e,t,a,n,l){for(l=l&&(t.subtreeFlags&10256)!==0,t=t.child;t!==null;){var i=e,u=t,o=a,d=n,D=u.flags;switch(u.tag){case 0:case 11:case 15:Cn(i,u,o,d,l),kl(8,u);break;case 23:break;case 22:var B=u.stateNode;u.memoizedState!==null?B._visibility&2?Cn(i,u,o,d,l):jl(i,u):(B._visibility|=2,Cn(i,u,o,d,l)),l&&D&2048&&Ur(u.alternate,u);break;case 24:Cn(i,u,o,d,l),l&&D&2048&&Pr(u.alternate,u);break;default:Cn(i,u,o,d,l)}t=t.sibling}}function jl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var a=e,n=t,l=n.flags;switch(n.tag){case 22:jl(a,n),l&2048&&Ur(n.alternate,n);break;case 24:jl(a,n),l&2048&&Pr(n.alternate,n);break;default:jl(a,n)}t=t.sibling}}var Nl=8192;function Rn(e){if(e.subtreeFlags&Nl)for(e=e.child;e!==null;)vh(e),e=e.sibling}function vh(e){switch(e.tag){case 26:Rn(e),e.flags&Nl&&e.memoizedState!==null&&nm(Zt,e.memoizedState,e.memoizedProps);break;case 5:Rn(e);break;case 3:case 4:var t=Zt;Zt=Yi(e.stateNode.containerInfo),Rn(e),Zt=t;break;case 22:e.memoizedState===null&&(t=e.alternate,t!==null&&t.memoizedState!==null?(t=Nl,Nl=16777216,Rn(e),Nl=t):Rn(e));break;default:Rn(e)}}function bh(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Ml(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];rt=n,Th(n,e)}bh(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)xh(e),e=e.sibling}function xh(e){switch(e.tag){case 0:case 11:case 15:Ml(e),e.flags&2048&&Da(9,e,e.return);break;case 3:Ml(e);break;case 12:Ml(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Oi(e)):Ml(e);break;default:Ml(e)}}function Oi(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var a=0;a<t.length;a++){var n=t[a];rt=n,Th(n,e)}bh(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Da(8,t,t.return),Oi(t);break;case 22:a=t.stateNode,a._visibility&2&&(a._visibility&=-3,Oi(t));break;default:Oi(t)}e=e.sibling}}function Th(e,t){for(;rt!==null;){var a=rt;switch(a.tag){case 0:case 11:case 15:Da(8,a,t);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:cl(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,rt=n;else e:for(a=e;rt!==null;){n=rt;var l=n.sibling,i=n.return;if(fh(n),n===a){rt=null;break e}if(l!==null){l.return=i,rt=l;break e}rt=i}}}var bg={getCacheForType:function(e){var t=pt(at),a=t.data.get(e);return a===void 0&&(a=e(),t.data.set(e,a)),a}},xg=typeof WeakMap=="function"?WeakMap:Map,He=0,Ye=null,Ne=null,Ae=0,_e=0,Bt=null,wa=!1,Hn=!1,Gr=!1,ha=0,We=0,ja=0,ln=0,Vr=0,Vt=0,_n=0,Al=null,kt=null,qr=!1,Yr=0,zi=1/0,Ci=null,Na=null,ft=0,Ma=null,Ln=null,Un=0,Zr=0,Kr=null,Dh=null,El=0,Xr=null;function Ot(){if((He&2)!==0&&Ae!==0)return Ae&-Ae;if(x.T!==null){var e=jn;return e!==0?e:eo()}return Lo()}function Sh(){Vt===0&&(Vt=(Ae&536870912)===0||ze?Co():536870912);var e=Gt.current;return e!==null&&(e.flags|=32),Vt}function zt(e,t,a){(e===Ye&&(_e===2||_e===9)||e.cancelPendingCommit!==null)&&(Pn(e,0),Aa(e,Ae,Vt,!1)),Qn(e,a),((He&2)===0||e!==Ye)&&(e===Ye&&((He&2)===0&&(ln|=a),We===4&&Aa(e,Ae,Vt,!1)),$t(e))}function kh(e,t,a){if((He&6)!==0)throw Error(c(327));var n=!a&&(t&124)===0&&(t&e.expiredLanes)===0||Va(e,t),l=n?Sg(e,t):Wr(e,t,!0),i=n;do{if(l===0){Hn&&!n&&Aa(e,t,0,!1);break}else{if(a=e.current.alternate,i&&!Tg(a)){l=Wr(e,t,!1),i=!1;continue}if(l===2){if(i=t,e.errorRecoveryDisabledLanes&i)var u=0;else u=e.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){t=u;e:{var o=e;l=Al;var d=o.current.memoizedState.isDehydrated;if(d&&(Pn(o,u).flags|=256),u=Wr(o,u,!1),u!==2){if(Gr&&!d){o.errorRecoveryDisabledLanes|=i,ln|=i,l=4;break e}i=kt,kt=l,i!==null&&(kt===null?kt=i:kt.push.apply(kt,i))}l=u}if(i=!1,l!==2)continue}}if(l===1){Pn(e,0),Aa(e,t,0,!0);break}e:{switch(n=e,i=l,i){case 0:case 1:throw Error(c(345));case 4:if((t&4194048)!==t)break;case 6:Aa(n,t,Vt,!wa);break e;case 2:kt=null;break;case 3:case 5:break;default:throw Error(c(329))}if((t&62914560)===t&&(l=Yr+300-re(),10<l)){if(Aa(n,t,Vt,!wa),Ga(n,0,!0)!==0)break e;n.timeoutHandle=Ih(wh.bind(null,n,a,kt,Ci,qr,t,Vt,ln,_n,wa,i,2,-0,0),l);break e}wh(n,a,kt,Ci,qr,t,Vt,ln,_n,wa,i,0,-0,0)}}break}while(!0);$t(e)}function wh(e,t,a,n,l,i,u,o,d,D,B,_,S,k){if(e.timeoutHandle=-1,_=t.subtreeFlags,(_&8192||(_&16785408)===16785408)&&(_l={stylesheets:null,count:0,unsuspend:am},vh(t),_=lm(),_!==null)){e.cancelPendingCommit=_(Oh.bind(null,e,t,i,a,n,l,u,o,d,B,1,S,k)),Aa(e,i,u,!D);return}Oh(e,t,i,a,n,l,u,o,d)}function Tg(e){for(var t=e;;){var a=t.tag;if((a===0||a===11||a===15)&&t.flags&16384&&(a=t.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var l=a[n],i=l.getSnapshot;l=l.value;try{if(!Nt(i(),l))return!1}catch{return!1}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Aa(e,t,a,n){t&=~Vr,t&=~ln,e.suspendedLanes|=t,e.pingedLanes&=~t,n&&(e.warmLanes|=t),n=e.expirationTimes;for(var l=t;0<l;){var i=31-lt(l),u=1<<i;n[i]=-1,l&=~u}a!==0&&Ho(e,a,t)}function Ri(){return(He&6)===0?(Bl(0),!1):!0}function Qr(){if(Ne!==null){if(_e===0)var e=Ne.return;else e=Ne,na=Fa=null,hr(e),On=null,Tl=0,e=Ne;for(;e!==null;)lh(e.alternate,e),e=e.return;Ne=null}}function Pn(e,t){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,Ug(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),Qr(),Ye=e,Ne=a=ea(e.current,null),Ae=t,_e=0,Bt=null,wa=!1,Hn=Va(e,t),Gr=!1,_n=Vt=Vr=ln=ja=We=0,kt=Al=null,qr=!1,(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var l=31-lt(n),i=1<<l;t|=e[l],n&=~i}return ha=t,ni(),a}function jh(e,t){ke=null,x.H=Di,t===fl||t===fi?(t=qs(),_e=3):t===Ps?(t=qs(),_e=4):_e=t===Yc?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Bt=t,Ne===null&&(We=1,Ni(e,_t(t,e.current)))}function Nh(){var e=x.H;return x.H=Di,e===null?Di:e}function Mh(){var e=x.A;return x.A=bg,e}function Jr(){We=4,wa||(Ae&4194048)!==Ae&&Gt.current!==null||(Hn=!0),(ja&134217727)===0&&(ln&134217727)===0||Ye===null||Aa(Ye,Ae,Vt,!1)}function Wr(e,t,a){var n=He;He|=2;var l=Nh(),i=Mh();(Ye!==e||Ae!==t)&&(Ci=null,Pn(e,t)),t=!1;var u=We;e:do try{if(_e!==0&&Ne!==null){var o=Ne,d=Bt;switch(_e){case 8:Qr(),u=6;break e;case 3:case 2:case 9:case 6:Gt.current===null&&(t=!0);var D=_e;if(_e=0,Bt=null,Gn(e,o,d,D),a&&Hn){u=0;break e}break;default:D=_e,_e=0,Bt=null,Gn(e,o,d,D)}}Dg(),u=We;break}catch(B){jh(e,B)}while(!0);return t&&e.shellSuspendCounter++,na=Fa=null,He=n,x.H=l,x.A=i,Ne===null&&(Ye=null,Ae=0,ni()),u}function Dg(){for(;Ne!==null;)Ah(Ne)}function Sg(e,t){var a=He;He|=2;var n=Nh(),l=Mh();Ye!==e||Ae!==t?(Ci=null,zi=re()+500,Pn(e,t)):Hn=Va(e,t);e:do try{if(_e!==0&&Ne!==null){t=Ne;var i=Bt;t:switch(_e){case 1:_e=0,Bt=null,Gn(e,t,i,1);break;case 2:case 9:if(Gs(i)){_e=0,Bt=null,Eh(t);break}t=function(){_e!==2&&_e!==9||Ye!==e||(_e=7),$t(e)},i.then(t,t);break e;case 3:_e=7;break e;case 4:_e=5;break e;case 7:Gs(i)?(_e=0,Bt=null,Eh(t)):(_e=0,Bt=null,Gn(e,t,i,7));break;case 5:var u=null;switch(Ne.tag){case 26:u=Ne.memoizedState;case 5:case 27:var o=Ne;if(!u||ff(u)){_e=0,Bt=null;var d=o.sibling;if(d!==null)Ne=d;else{var D=o.return;D!==null?(Ne=D,Hi(D)):Ne=null}break t}}_e=0,Bt=null,Gn(e,t,i,5);break;case 6:_e=0,Bt=null,Gn(e,t,i,6);break;case 8:Qr(),We=6;break e;default:throw Error(c(462))}}kg();break}catch(B){jh(e,B)}while(!0);return na=Fa=null,x.H=n,x.A=l,He=a,Ne!==null?0:(Ye=null,Ae=0,ni(),We)}function kg(){for(;Ne!==null&&!st();)Ah(Ne)}function Ah(e){var t=ah(e.alternate,e,ha);e.memoizedProps=e.pendingProps,t===null?Hi(e):Ne=t}function Eh(e){var t=e,a=t.alternate;switch(t.tag){case 15:case 0:t=Wc(a,t,t.pendingProps,t.type,void 0,Ae);break;case 11:t=Wc(a,t,t.pendingProps,t.type.render,t.ref,Ae);break;case 5:hr(t);default:lh(a,t),t=Ne=Bs(t,ha),t=ah(a,t,ha)}e.memoizedProps=e.pendingProps,t===null?Hi(e):Ne=t}function Gn(e,t,a,n){na=Fa=null,hr(t),On=null,Tl=0;var l=t.return;try{if(dg(e,l,t,a,Ae)){We=1,Ni(e,_t(a,e.current)),Ne=null;return}}catch(i){if(l!==null)throw Ne=l,i;We=1,Ni(e,_t(a,e.current)),Ne=null;return}t.flags&32768?(ze||n===1?e=!0:Hn||(Ae&536870912)!==0?e=!1:(wa=e=!0,(n===2||n===9||n===3||n===6)&&(n=Gt.current,n!==null&&n.tag===13&&(n.flags|=16384))),Bh(t,e)):Hi(t)}function Hi(e){var t=e;do{if((t.flags&32768)!==0){Bh(t,wa);return}e=t.return;var a=mg(t.alternate,t,ha);if(a!==null){Ne=a;return}if(t=t.sibling,t!==null){Ne=t;return}Ne=t=e}while(t!==null);We===0&&(We=5)}function Bh(e,t){do{var a=yg(e.alternate,e);if(a!==null){a.flags&=32767,Ne=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!t&&(e=e.sibling,e!==null)){Ne=e;return}Ne=e=a}while(e!==null);We=6,Ne=null}function Oh(e,t,a,n,l,i,u,o,d){e.cancelPendingCommit=null;do _i();while(ft!==0);if((He&6)!==0)throw Error(c(327));if(t!==null){if(t===e.current)throw Error(c(177));if(i=t.lanes|t.childLanes,i|=Pu,ad(e,a,i,u,o,d),e===Ye&&(Ne=Ye=null,Ae=0),Ln=t,Ma=e,Un=a,Zr=i,Kr=l,Dh=n,(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Mg(de,function(){return _h(),null})):(e.callbackNode=null,e.callbackPriority=0),n=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||n){n=x.T,x.T=null,l=A.p,A.p=2,u=He,He|=4;try{pg(e,t,a)}finally{He=u,A.p=l,x.T=n}}ft=1,zh(),Ch(),Rh()}}function zh(){if(ft===1){ft=0;var e=Ma,t=Ln,a=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||a){a=x.T,x.T=null;var n=A.p;A.p=2;var l=He;He|=4;try{mh(t,e);var i=oo,u=Ts(e.containerInfo),o=i.focusedElem,d=i.selectionRange;if(u!==o&&o&&o.ownerDocument&&xs(o.ownerDocument.documentElement,o)){if(d!==null&&Ru(o)){var D=d.start,B=d.end;if(B===void 0&&(B=D),"selectionStart"in o)o.selectionStart=D,o.selectionEnd=Math.min(B,o.value.length);else{var _=o.ownerDocument||document,S=_&&_.defaultView||window;if(S.getSelection){var k=S.getSelection(),pe=o.textContent.length,ge=Math.min(d.start,pe),Pe=d.end===void 0?ge:Math.min(d.end,pe);!k.extend&&ge>Pe&&(u=Pe,Pe=ge,ge=u);var v=bs(o,ge),m=bs(o,Pe);if(v&&m&&(k.rangeCount!==1||k.anchorNode!==v.node||k.anchorOffset!==v.offset||k.focusNode!==m.node||k.focusOffset!==m.offset)){var T=_.createRange();T.setStart(v.node,v.offset),k.removeAllRanges(),ge>Pe?(k.addRange(T),k.extend(m.node,m.offset)):(T.setEnd(m.node,m.offset),k.addRange(T))}}}}for(_=[],k=o;k=k.parentNode;)k.nodeType===1&&_.push({element:k,left:k.scrollLeft,top:k.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<_.length;o++){var R=_[o];R.element.scrollLeft=R.left,R.element.scrollTop=R.top}}Ji=!!ro,oo=ro=null}finally{He=l,A.p=n,x.T=a}}e.current=t,ft=2}}function Ch(){if(ft===2){ft=0;var e=Ma,t=Ln,a=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||a){a=x.T,x.T=null;var n=A.p;A.p=2;var l=He;He|=4;try{hh(e,t.alternate,t)}finally{He=l,A.p=n,x.T=a}}ft=3}}function Rh(){if(ft===4||ft===3){ft=0,ct();var e=Ma,t=Ln,a=Un,n=Dh;(t.subtreeFlags&10256)!==0||(t.flags&10256)!==0?ft=5:(ft=0,Ln=Ma=null,Hh(e,e.pendingLanes));var l=e.pendingLanes;if(l===0&&(Na=null),gu(a),t=t.stateNode,Ke&&typeof Ke.onCommitFiberRoot=="function")try{Ke.onCommitFiberRoot(qe,t,void 0,(t.current.flags&128)===128)}catch{}if(n!==null){t=x.T,l=A.p,A.p=2,x.T=null;try{for(var i=e.onRecoverableError,u=0;u<n.length;u++){var o=n[u];i(o.value,{componentStack:o.stack})}}finally{x.T=t,A.p=l}}(Un&3)!==0&&_i(),$t(e),l=e.pendingLanes,(a&4194090)!==0&&(l&42)!==0?e===Xr?El++:(El=0,Xr=e):El=0,Bl(0)}}function Hh(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,cl(t)))}function _i(e){return zh(),Ch(),Rh(),_h()}function _h(){if(ft!==5)return!1;var e=Ma,t=Zr;Zr=0;var a=gu(Un),n=x.T,l=A.p;try{A.p=32>a?32:a,x.T=null,a=Kr,Kr=null;var i=Ma,u=Un;if(ft=0,Ln=Ma=null,Un=0,(He&6)!==0)throw Error(c(331));var o=He;if(He|=4,xh(i.current),ph(i,i.current,u,a),He=o,Bl(0,!1),Ke&&typeof Ke.onPostCommitFiberRoot=="function")try{Ke.onPostCommitFiberRoot(qe,i)}catch{}return!0}finally{A.p=l,x.T=n,Hh(e,t)}}function Lh(e,t,a){t=_t(a,t),t=wr(e.stateNode,t,2),e=va(e,t,2),e!==null&&(Qn(e,2),$t(e))}function Ve(e,t,a){if(e.tag===3)Lh(e,e,a);else for(;t!==null;){if(t.tag===3){Lh(t,e,a);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Na===null||!Na.has(n))){e=_t(a,e),a=Vc(2),n=va(t,a,2),n!==null&&(qc(a,n,t,e),Qn(n,2),$t(n));break}}t=t.return}}function $r(e,t,a){var n=e.pingCache;if(n===null){n=e.pingCache=new xg;var l=new Set;n.set(t,l)}else l=n.get(t),l===void 0&&(l=new Set,n.set(t,l));l.has(a)||(Gr=!0,l.add(a),e=wg.bind(null,e,t,a),t.then(e,e))}function wg(e,t,a){var n=e.pingCache;n!==null&&n.delete(t),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Ye===e&&(Ae&a)===a&&(We===4||We===3&&(Ae&62914560)===Ae&&300>re()-Yr?(He&2)===0&&Pn(e,0):Vr|=a,_n===Ae&&(_n=0)),$t(e)}function Uh(e,t){t===0&&(t=Ro()),e=Dn(e,t),e!==null&&(Qn(e,t),$t(e))}function jg(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),Uh(e,a)}function Ng(e,t){var a=0;switch(e.tag){case 13:var n=e.stateNode,l=e.memoizedState;l!==null&&(a=l.retryLane);break;case 19:n=e.stateNode;break;case 22:n=e.stateNode._retryCache;break;default:throw Error(c(314))}n!==null&&n.delete(t),Uh(e,a)}function Mg(e,t){return Ge(e,t)}var Li=null,Vn=null,Fr=!1,Ui=!1,Ir=!1,un=0;function $t(e){e!==Vn&&e.next===null&&(Vn===null?Li=Vn=e:Vn=Vn.next=e),Ui=!0,Fr||(Fr=!0,Eg())}function Bl(e,t){if(!Ir&&Ui){Ir=!0;do for(var a=!1,n=Li;n!==null;){if(e!==0){var l=n.pendingLanes;if(l===0)var i=0;else{var u=n.suspendedLanes,o=n.pingedLanes;i=(1<<31-lt(42|e)+1)-1,i&=l&~(u&~o),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(a=!0,qh(n,i))}else i=Ae,i=Ga(n,n===Ye?i:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(i&3)===0||Va(n,i)||(a=!0,qh(n,i));n=n.next}while(a);Ir=!1}}function Ag(){Ph()}function Ph(){Ui=Fr=!1;var e=0;un!==0&&(Lg()&&(e=un),un=0);for(var t=re(),a=null,n=Li;n!==null;){var l=n.next,i=Gh(n,t);i===0?(n.next=null,a===null?Li=l:a.next=l,l===null&&(Vn=a)):(a=n,(e!==0||(i&3)!==0)&&(Ui=!0)),n=l}Bl(e)}function Gh(e,t){for(var a=e.suspendedLanes,n=e.pingedLanes,l=e.expirationTimes,i=e.pendingLanes&-62914561;0<i;){var u=31-lt(i),o=1<<u,d=l[u];d===-1?((o&a)===0||(o&n)!==0)&&(l[u]=td(o,t)):d<=t&&(e.expiredLanes|=o),i&=~o}if(t=Ye,a=Ae,a=Ga(e,e===t?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n=e.callbackNode,a===0||e===t&&(_e===2||_e===9)||e.cancelPendingCommit!==null)return n!==null&&n!==null&&mt(n),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Va(e,a)){if(t=a&-a,t===e.callbackPriority)return t;switch(n!==null&&mt(n),gu(a)){case 2:case 8:a=$;break;case 32:a=de;break;case 268435456:a=Te;break;default:a=de}return n=Vh.bind(null,e),a=Ge(a,n),e.callbackPriority=t,e.callbackNode=a,t}return n!==null&&n!==null&&mt(n),e.callbackPriority=2,e.callbackNode=null,2}function Vh(e,t){if(ft!==0&&ft!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(_i()&&e.callbackNode!==a)return null;var n=Ae;return n=Ga(e,e===Ye?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),n===0?null:(kh(e,n,t),Gh(e,re()),e.callbackNode!=null&&e.callbackNode===a?Vh.bind(null,e):null)}function qh(e,t){if(_i())return null;kh(e,t,!0)}function Eg(){Pg(function(){(He&6)!==0?Ge(se,Ag):Ph()})}function eo(){return un===0&&(un=Co()),un}function Yh(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Wl(""+e)}function Zh(e,t){var a=t.ownerDocument.createElement("input");return a.name=t.name,a.value=t.value,e.id&&a.setAttribute("form",e.id),t.parentNode.insertBefore(a,t),e=new FormData(e),a.parentNode.removeChild(a),e}function Bg(e,t,a,n,l){if(t==="submit"&&a&&a.stateNode===l){var i=Yh((l[xt]||null).action),u=n.submitter;u&&(t=(t=u[xt]||null)?Yh(t.formAction):u.getAttribute("formAction"),t!==null&&(i=t,u=null));var o=new ei("action","action",null,n,l);e.push({event:o,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(un!==0){var d=u?Zh(l,u):new FormData(l);xr(a,{pending:!0,data:d,method:l.method,action:i},null,d)}}else typeof i=="function"&&(o.preventDefault(),d=u?Zh(l,u):new FormData(l),xr(a,{pending:!0,data:d,method:l.method,action:i},i,d))},currentTarget:l}]})}}for(var to=0;to<Uu.length;to++){var ao=Uu[to],Og=ao.toLowerCase(),zg=ao[0].toUpperCase()+ao.slice(1);Yt(Og,"on"+zg)}Yt(ks,"onAnimationEnd"),Yt(ws,"onAnimationIteration"),Yt(js,"onAnimationStart"),Yt("dblclick","onDoubleClick"),Yt("focusin","onFocus"),Yt("focusout","onBlur"),Yt(Wd,"onTransitionRun"),Yt($d,"onTransitionStart"),Yt(Fd,"onTransitionCancel"),Yt(Ns,"onTransitionEnd"),fn("onMouseEnter",["mouseout","mouseover"]),fn("onMouseLeave",["mouseout","mouseover"]),fn("onPointerEnter",["pointerout","pointerover"]),fn("onPointerLeave",["pointerout","pointerover"]),qa("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),qa("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),qa("onBeforeInput",["compositionend","keypress","textInput","paste"]),qa("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),qa("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),qa("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ol="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Cg=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ol));function Kh(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var n=e[a],l=n.event;n=n.listeners;e:{var i=void 0;if(t)for(var u=n.length-1;0<=u;u--){var o=n[u],d=o.instance,D=o.currentTarget;if(o=o.listener,d!==i&&l.isPropagationStopped())break e;i=o,l.currentTarget=D;try{i(l)}catch(B){ji(B)}l.currentTarget=null,i=d}else for(u=0;u<n.length;u++){if(o=n[u],d=o.instance,D=o.currentTarget,o=o.listener,d!==i&&l.isPropagationStopped())break e;i=o,l.currentTarget=D;try{i(l)}catch(B){ji(B)}l.currentTarget=null,i=d}}}}function Me(e,t){var a=t[mu];a===void 0&&(a=t[mu]=new Set);var n=e+"__bubble";a.has(n)||(Xh(t,e,2,!1),a.add(n))}function no(e,t,a){var n=0;t&&(n|=4),Xh(a,e,n,t)}var Pi="_reactListening"+Math.random().toString(36).slice(2);function lo(e){if(!e[Pi]){e[Pi]=!0,Po.forEach(function(a){a!=="selectionchange"&&(Cg.has(a)||no(a,!1,e),no(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Pi]||(t[Pi]=!0,no("selectionchange",!1,t))}}function Xh(e,t,a,n){switch(vf(t)){case 2:var l=rm;break;case 8:l=om;break;default:l=bo}a=l.bind(null,t,a,e),l=void 0,!ju||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(l=!0),n?l!==void 0?e.addEventListener(t,a,{capture:!0,passive:l}):e.addEventListener(t,a,!0):l!==void 0?e.addEventListener(t,a,{passive:l}):e.addEventListener(t,a,!1)}function io(e,t,a,n,l){var i=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var u=n.tag;if(u===3||u===4){var o=n.stateNode.containerInfo;if(o===l)break;if(u===4)for(u=n.return;u!==null;){var d=u.tag;if((d===3||d===4)&&u.stateNode.containerInfo===l)return;u=u.return}for(;o!==null;){if(u=sn(o),u===null)return;if(d=u.tag,d===5||d===6||d===26||d===27){n=i=u;continue e}o=o.parentNode}}n=n.return}es(function(){var D=i,B=ku(a),_=[];e:{var S=Ms.get(e);if(S!==void 0){var k=ei,pe=e;switch(e){case"keypress":if(Fl(a)===0)break e;case"keydown":case"keyup":k=Md;break;case"focusin":pe="focus",k=Eu;break;case"focusout":pe="blur",k=Eu;break;case"beforeblur":case"afterblur":k=Eu;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":k=ns;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":k=yd;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":k=Bd;break;case ks:case ws:case js:k=bd;break;case Ns:k=zd;break;case"scroll":case"scrollend":k=gd;break;case"wheel":k=Rd;break;case"copy":case"cut":case"paste":k=Td;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":k=is;break;case"toggle":case"beforetoggle":k=_d}var ge=(t&4)!==0,Pe=!ge&&(e==="scroll"||e==="scrollend"),v=ge?S!==null?S+"Capture":null:S;ge=[];for(var m=D,T;m!==null;){var R=m;if(T=R.stateNode,R=R.tag,R!==5&&R!==26&&R!==27||T===null||v===null||(R=$n(m,v),R!=null&&ge.push(zl(m,R,T))),Pe)break;m=m.return}0<ge.length&&(S=new k(S,pe,null,a,B),_.push({event:S,listeners:ge}))}}if((t&7)===0){e:{if(S=e==="mouseover"||e==="pointerover",k=e==="mouseout"||e==="pointerout",S&&a!==Su&&(pe=a.relatedTarget||a.fromElement)&&(sn(pe)||pe[on]))break e;if((k||S)&&(S=B.window===B?B:(S=B.ownerDocument)?S.defaultView||S.parentWindow:window,k?(pe=a.relatedTarget||a.toElement,k=D,pe=pe?sn(pe):null,pe!==null&&(Pe=O(pe),ge=pe.tag,pe!==Pe||ge!==5&&ge!==27&&ge!==6)&&(pe=null)):(k=null,pe=D),k!==pe)){if(ge=ns,R="onMouseLeave",v="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(ge=is,R="onPointerLeave",v="onPointerEnter",m="pointer"),Pe=k==null?S:Wn(k),T=pe==null?S:Wn(pe),S=new ge(R,m+"leave",k,a,B),S.target=Pe,S.relatedTarget=T,R=null,sn(B)===D&&(ge=new ge(v,m+"enter",pe,a,B),ge.target=T,ge.relatedTarget=Pe,R=ge),Pe=R,k&&pe)t:{for(ge=k,v=pe,m=0,T=ge;T;T=qn(T))m++;for(T=0,R=v;R;R=qn(R))T++;for(;0<m-T;)ge=qn(ge),m--;for(;0<T-m;)v=qn(v),T--;for(;m--;){if(ge===v||v!==null&&ge===v.alternate)break t;ge=qn(ge),v=qn(v)}ge=null}else ge=null;k!==null&&Qh(_,S,k,ge,!1),pe!==null&&Pe!==null&&Qh(_,Pe,pe,ge,!0)}}e:{if(S=D?Wn(D):window,k=S.nodeName&&S.nodeName.toLowerCase(),k==="select"||k==="input"&&S.type==="file")var ne=ds;else if(hs(S))if(gs)ne=Xd;else{ne=Zd;var je=Yd}else k=S.nodeName,!k||k.toLowerCase()!=="input"||S.type!=="checkbox"&&S.type!=="radio"?D&&Du(D.elementType)&&(ne=ds):ne=Kd;if(ne&&(ne=ne(e,D))){fs(_,ne,a,B);break e}je&&je(e,S,D),e==="focusout"&&D&&S.type==="number"&&D.memoizedProps.value!=null&&Tu(S,"number",S.value)}switch(je=D?Wn(D):window,e){case"focusin":(hs(je)||je.contentEditable==="true")&&(bn=je,Hu=D,il=null);break;case"focusout":il=Hu=bn=null;break;case"mousedown":_u=!0;break;case"contextmenu":case"mouseup":case"dragend":_u=!1,Ds(_,a,B);break;case"selectionchange":if(Jd)break;case"keydown":case"keyup":Ds(_,a,B)}var oe;if(Ou)e:{switch(e){case"compositionstart":var me="onCompositionStart";break e;case"compositionend":me="onCompositionEnd";break e;case"compositionupdate":me="onCompositionUpdate";break e}me=void 0}else vn?ss(e,a)&&(me="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(me="onCompositionStart");me&&(us&&a.locale!=="ko"&&(vn||me!=="onCompositionStart"?me==="onCompositionEnd"&&vn&&(oe=ts()):(ga=B,Nu="value"in ga?ga.value:ga.textContent,vn=!0)),je=Gi(D,me),0<je.length&&(me=new ls(me,e,null,a,B),_.push({event:me,listeners:je}),oe?me.data=oe:(oe=cs(a),oe!==null&&(me.data=oe)))),(oe=Ud?Pd(e,a):Gd(e,a))&&(me=Gi(D,"onBeforeInput"),0<me.length&&(je=new ls("onBeforeInput","beforeinput",null,a,B),_.push({event:je,listeners:me}),je.data=oe)),Bg(_,e,D,a,B)}Kh(_,t)})}function zl(e,t,a){return{instance:e,listener:t,currentTarget:a}}function Gi(e,t){for(var a=t+"Capture",n=[];e!==null;){var l=e,i=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||i===null||(l=$n(e,a),l!=null&&n.unshift(zl(e,l,i)),l=$n(e,t),l!=null&&n.push(zl(e,l,i))),e.tag===3)return n;e=e.return}return[]}function qn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Qh(e,t,a,n,l){for(var i=t._reactName,u=[];a!==null&&a!==n;){var o=a,d=o.alternate,D=o.stateNode;if(o=o.tag,d!==null&&d===n)break;o!==5&&o!==26&&o!==27||D===null||(d=D,l?(D=$n(a,i),D!=null&&u.unshift(zl(a,D,d))):l||(D=$n(a,i),D!=null&&u.push(zl(a,D,d)))),a=a.return}u.length!==0&&e.push({event:t,listeners:u})}var Rg=/\r\n?/g,Hg=/\u0000|\uFFFD/g;function Jh(e){return(typeof e=="string"?e:""+e).replace(Rg,`
`).replace(Hg,"")}function Wh(e,t){return t=Jh(t),Jh(e)===t}function Vi(){}function Ue(e,t,a,n,l,i){switch(a){case"children":typeof n=="string"?t==="body"||t==="textarea"&&n===""||mn(e,n):(typeof n=="number"||typeof n=="bigint")&&t!=="body"&&mn(e,""+n);break;case"className":Xl(e,"class",n);break;case"tabIndex":Xl(e,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":Xl(e,a,n);break;case"style":Fo(e,n,i);break;case"data":if(t!=="object"){Xl(e,"data",n);break}case"src":case"href":if(n===""&&(t!=="a"||a!=="href")){e.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=Wl(""+n),e.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(a==="formAction"?(t!=="input"&&Ue(e,t,"name",l.name,l,null),Ue(e,t,"formEncType",l.formEncType,l,null),Ue(e,t,"formMethod",l.formMethod,l,null),Ue(e,t,"formTarget",l.formTarget,l,null)):(Ue(e,t,"encType",l.encType,l,null),Ue(e,t,"method",l.method,l,null),Ue(e,t,"target",l.target,l,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){e.removeAttribute(a);break}n=Wl(""+n),e.setAttribute(a,n);break;case"onClick":n!=null&&(e.onclick=Vi);break;case"onScroll":n!=null&&Me("scroll",e);break;case"onScrollEnd":n!=null&&Me("scrollend",e);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(c(61));if(a=n.__html,a!=null){if(l.children!=null)throw Error(c(60));e.innerHTML=a}}break;case"multiple":e.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":e.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){e.removeAttribute("xlink:href");break}a=Wl(""+n),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,""+n):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":n===!0?e.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?e.setAttribute(a,n):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?e.setAttribute(a,n):e.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?e.removeAttribute(a):e.setAttribute(a,n);break;case"popover":Me("beforetoggle",e),Me("toggle",e),Kl(e,"popover",n);break;case"xlinkActuate":Ft(e,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":Ft(e,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":Ft(e,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":Ft(e,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":Ft(e,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":Ft(e,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":Ft(e,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":Ft(e,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":Ft(e,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":Kl(e,"is",n);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=fd.get(a)||a,Kl(e,a,n))}}function uo(e,t,a,n,l,i){switch(a){case"style":Fo(e,n,i);break;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(c(61));if(a=n.__html,a!=null){if(l.children!=null)throw Error(c(60));e.innerHTML=a}}break;case"children":typeof n=="string"?mn(e,n):(typeof n=="number"||typeof n=="bigint")&&mn(e,""+n);break;case"onScroll":n!=null&&Me("scroll",e);break;case"onScrollEnd":n!=null&&Me("scrollend",e);break;case"onClick":n!=null&&(e.onclick=Vi);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Go.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(l=a.endsWith("Capture"),t=a.slice(2,l?a.length-7:void 0),i=e[xt]||null,i=i!=null?i[a]:null,typeof i=="function"&&e.removeEventListener(t,i,l),typeof n=="function")){typeof i!="function"&&i!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(t,n,l);break e}a in e?e[a]=n:n===!0?e.setAttribute(a,""):Kl(e,a,n)}}}function dt(e,t,a){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Me("error",e),Me("load",e);var n=!1,l=!1,i;for(i in a)if(a.hasOwnProperty(i)){var u=a[i];if(u!=null)switch(i){case"src":n=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(c(137,t));default:Ue(e,t,i,u,a,null)}}l&&Ue(e,t,"srcSet",a.srcSet,a,null),n&&Ue(e,t,"src",a.src,a,null);return;case"input":Me("invalid",e);var o=i=u=l=null,d=null,D=null;for(n in a)if(a.hasOwnProperty(n)){var B=a[n];if(B!=null)switch(n){case"name":l=B;break;case"type":u=B;break;case"checked":d=B;break;case"defaultChecked":D=B;break;case"value":i=B;break;case"defaultValue":o=B;break;case"children":case"dangerouslySetInnerHTML":if(B!=null)throw Error(c(137,t));break;default:Ue(e,t,n,B,a,null)}}Qo(e,i,o,d,D,u,l,!1),Ql(e);return;case"select":Me("invalid",e),n=u=i=null;for(l in a)if(a.hasOwnProperty(l)&&(o=a[l],o!=null))switch(l){case"value":i=o;break;case"defaultValue":u=o;break;case"multiple":n=o;default:Ue(e,t,l,o,a,null)}t=i,a=u,e.multiple=!!n,t!=null?gn(e,!!n,t,!1):a!=null&&gn(e,!!n,a,!0);return;case"textarea":Me("invalid",e),i=l=n=null;for(u in a)if(a.hasOwnProperty(u)&&(o=a[u],o!=null))switch(u){case"value":n=o;break;case"defaultValue":l=o;break;case"children":i=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(c(91));break;default:Ue(e,t,u,o,a,null)}Wo(e,n,l,i),Ql(e);return;case"option":for(d in a)if(a.hasOwnProperty(d)&&(n=a[d],n!=null))switch(d){case"selected":e.selected=n&&typeof n!="function"&&typeof n!="symbol";break;default:Ue(e,t,d,n,a,null)}return;case"dialog":Me("beforetoggle",e),Me("toggle",e),Me("cancel",e),Me("close",e);break;case"iframe":case"object":Me("load",e);break;case"video":case"audio":for(n=0;n<Ol.length;n++)Me(Ol[n],e);break;case"image":Me("error",e),Me("load",e);break;case"details":Me("toggle",e);break;case"embed":case"source":case"link":Me("error",e),Me("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(D in a)if(a.hasOwnProperty(D)&&(n=a[D],n!=null))switch(D){case"children":case"dangerouslySetInnerHTML":throw Error(c(137,t));default:Ue(e,t,D,n,a,null)}return;default:if(Du(t)){for(B in a)a.hasOwnProperty(B)&&(n=a[B],n!==void 0&&uo(e,t,B,n,a,void 0));return}}for(o in a)a.hasOwnProperty(o)&&(n=a[o],n!=null&&Ue(e,t,o,n,a,null))}function _g(e,t,a,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,i=null,u=null,o=null,d=null,D=null,B=null;for(k in a){var _=a[k];if(a.hasOwnProperty(k)&&_!=null)switch(k){case"checked":break;case"value":break;case"defaultValue":d=_;default:n.hasOwnProperty(k)||Ue(e,t,k,null,n,_)}}for(var S in n){var k=n[S];if(_=a[S],n.hasOwnProperty(S)&&(k!=null||_!=null))switch(S){case"type":i=k;break;case"name":l=k;break;case"checked":D=k;break;case"defaultChecked":B=k;break;case"value":u=k;break;case"defaultValue":o=k;break;case"children":case"dangerouslySetInnerHTML":if(k!=null)throw Error(c(137,t));break;default:k!==_&&Ue(e,t,S,k,n,_)}}xu(e,u,o,d,D,B,i,l);return;case"select":k=u=o=S=null;for(i in a)if(d=a[i],a.hasOwnProperty(i)&&d!=null)switch(i){case"value":break;case"multiple":k=d;default:n.hasOwnProperty(i)||Ue(e,t,i,null,n,d)}for(l in n)if(i=n[l],d=a[l],n.hasOwnProperty(l)&&(i!=null||d!=null))switch(l){case"value":S=i;break;case"defaultValue":o=i;break;case"multiple":u=i;default:i!==d&&Ue(e,t,l,i,n,d)}t=o,a=u,n=k,S!=null?gn(e,!!a,S,!1):!!n!=!!a&&(t!=null?gn(e,!!a,t,!0):gn(e,!!a,a?[]:"",!1));return;case"textarea":k=S=null;for(o in a)if(l=a[o],a.hasOwnProperty(o)&&l!=null&&!n.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:Ue(e,t,o,null,n,l)}for(u in n)if(l=n[u],i=a[u],n.hasOwnProperty(u)&&(l!=null||i!=null))switch(u){case"value":S=l;break;case"defaultValue":k=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(c(91));break;default:l!==i&&Ue(e,t,u,l,n,i)}Jo(e,S,k);return;case"option":for(var pe in a)if(S=a[pe],a.hasOwnProperty(pe)&&S!=null&&!n.hasOwnProperty(pe))switch(pe){case"selected":e.selected=!1;break;default:Ue(e,t,pe,null,n,S)}for(d in n)if(S=n[d],k=a[d],n.hasOwnProperty(d)&&S!==k&&(S!=null||k!=null))switch(d){case"selected":e.selected=S&&typeof S!="function"&&typeof S!="symbol";break;default:Ue(e,t,d,S,n,k)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var ge in a)S=a[ge],a.hasOwnProperty(ge)&&S!=null&&!n.hasOwnProperty(ge)&&Ue(e,t,ge,null,n,S);for(D in n)if(S=n[D],k=a[D],n.hasOwnProperty(D)&&S!==k&&(S!=null||k!=null))switch(D){case"children":case"dangerouslySetInnerHTML":if(S!=null)throw Error(c(137,t));break;default:Ue(e,t,D,S,n,k)}return;default:if(Du(t)){for(var Pe in a)S=a[Pe],a.hasOwnProperty(Pe)&&S!==void 0&&!n.hasOwnProperty(Pe)&&uo(e,t,Pe,void 0,n,S);for(B in n)S=n[B],k=a[B],!n.hasOwnProperty(B)||S===k||S===void 0&&k===void 0||uo(e,t,B,S,n,k);return}}for(var v in a)S=a[v],a.hasOwnProperty(v)&&S!=null&&!n.hasOwnProperty(v)&&Ue(e,t,v,null,n,S);for(_ in n)S=n[_],k=a[_],!n.hasOwnProperty(_)||S===k||S==null&&k==null||Ue(e,t,_,S,n,k)}var ro=null,oo=null;function qi(e){return e.nodeType===9?e:e.ownerDocument}function $h(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Fh(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function so(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var co=null;function Lg(){var e=window.event;return e&&e.type==="popstate"?e===co?!1:(co=e,!0):(co=null,!1)}var Ih=typeof setTimeout=="function"?setTimeout:void 0,Ug=typeof clearTimeout=="function"?clearTimeout:void 0,ef=typeof Promise=="function"?Promise:void 0,Pg=typeof queueMicrotask=="function"?queueMicrotask:typeof ef<"u"?function(e){return ef.resolve(null).then(e).catch(Gg)}:Ih;function Gg(e){setTimeout(function(){throw e})}function Ea(e){return e==="head"}function tf(e,t){var a=t,n=0,l=0;do{var i=a.nextSibling;if(e.removeChild(a),i&&i.nodeType===8)if(a=i.data,a==="/$"){if(0<n&&8>n){a=n;var u=e.ownerDocument;if(a&1&&Cl(u.documentElement),a&2&&Cl(u.body),a&4)for(a=u.head,Cl(a),u=a.firstChild;u;){var o=u.nextSibling,d=u.nodeName;u[Jn]||d==="SCRIPT"||d==="STYLE"||d==="LINK"&&u.rel.toLowerCase()==="stylesheet"||a.removeChild(u),u=o}}if(l===0){e.removeChild(i),Vl(t);return}l--}else a==="$"||a==="$?"||a==="$!"?l++:n=a.charCodeAt(0)-48;else n=0;a=i}while(a);Vl(t)}function ho(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var a=t;switch(t=t.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":ho(a),yu(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function Vg(e,t,a,n){for(;e.nodeType===1;){var l=a;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!n&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(n){if(!e[Jn])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(i=e.getAttribute("rel"),i==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(i!==l.rel||e.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||e.getAttribute("title")!==(l.title==null?null:l.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(i=e.getAttribute("src"),(i!==(l.src==null?null:l.src)||e.getAttribute("type")!==(l.type==null?null:l.type)||e.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&i&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var i=l.name==null?null:""+l.name;if(l.type==="hidden"&&e.getAttribute("name")===i)return e}else return e;if(e=Kt(e.nextSibling),e===null)break}return null}function qg(e,t,a){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Kt(e.nextSibling),e===null))return null;return e}function fo(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState==="complete"}function Yg(e,t){var a=e.ownerDocument;if(e.data!=="$?"||a.readyState==="complete")t();else{var n=function(){t(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),e._reactRetry=n}}function Kt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="F!"||t==="F")break;if(t==="/$")return null}}return e}var go=null;function af(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"){if(t===0)return e;t--}else a==="/$"&&t++}e=e.previousSibling}return null}function nf(e,t,a){switch(t=qi(a),e){case"html":if(e=t.documentElement,!e)throw Error(c(452));return e;case"head":if(e=t.head,!e)throw Error(c(453));return e;case"body":if(e=t.body,!e)throw Error(c(454));return e;default:throw Error(c(451))}}function Cl(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);yu(e)}var qt=new Map,lf=new Set;function Yi(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var fa=A.d;A.d={f:Zg,r:Kg,D:Xg,C:Qg,L:Jg,m:Wg,X:Fg,S:$g,M:Ig};function Zg(){var e=fa.f(),t=Ri();return e||t}function Kg(e){var t=cn(e);t!==null&&t.tag===5&&t.type==="form"?kc(t):fa.r(e)}var Yn=typeof document>"u"?null:document;function uf(e,t,a){var n=Yn;if(n&&typeof t=="string"&&t){var l=Ht(t);l='link[rel="'+e+'"][href="'+l+'"]',typeof a=="string"&&(l+='[crossorigin="'+a+'"]'),lf.has(l)||(lf.add(l),e={rel:e,crossOrigin:a,href:t},n.querySelector(l)===null&&(t=n.createElement("link"),dt(t,"link",e),it(t),n.head.appendChild(t)))}}function Xg(e){fa.D(e),uf("dns-prefetch",e,null)}function Qg(e,t){fa.C(e,t),uf("preconnect",e,t)}function Jg(e,t,a){fa.L(e,t,a);var n=Yn;if(n&&e&&t){var l='link[rel="preload"][as="'+Ht(t)+'"]';t==="image"&&a&&a.imageSrcSet?(l+='[imagesrcset="'+Ht(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(l+='[imagesizes="'+Ht(a.imageSizes)+'"]')):l+='[href="'+Ht(e)+'"]';var i=l;switch(t){case"style":i=Zn(e);break;case"script":i=Kn(e)}qt.has(i)||(e=M({rel:"preload",href:t==="image"&&a&&a.imageSrcSet?void 0:e,as:t},a),qt.set(i,e),n.querySelector(l)!==null||t==="style"&&n.querySelector(Rl(i))||t==="script"&&n.querySelector(Hl(i))||(t=n.createElement("link"),dt(t,"link",e),it(t),n.head.appendChild(t)))}}function Wg(e,t){fa.m(e,t);var a=Yn;if(a&&e){var n=t&&typeof t.as=="string"?t.as:"script",l='link[rel="modulepreload"][as="'+Ht(n)+'"][href="'+Ht(e)+'"]',i=l;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=Kn(e)}if(!qt.has(i)&&(e=M({rel:"modulepreload",href:e},t),qt.set(i,e),a.querySelector(l)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Hl(i)))return}n=a.createElement("link"),dt(n,"link",e),it(n),a.head.appendChild(n)}}}function $g(e,t,a){fa.S(e,t,a);var n=Yn;if(n&&e){var l=hn(n).hoistableStyles,i=Zn(e);t=t||"default";var u=l.get(i);if(!u){var o={loading:0,preload:null};if(u=n.querySelector(Rl(i)))o.loading=5;else{e=M({rel:"stylesheet",href:e,"data-precedence":t},a),(a=qt.get(i))&&mo(e,a);var d=u=n.createElement("link");it(d),dt(d,"link",e),d._p=new Promise(function(D,B){d.onload=D,d.onerror=B}),d.addEventListener("load",function(){o.loading|=1}),d.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Zi(u,t,n)}u={type:"stylesheet",instance:u,count:1,state:o},l.set(i,u)}}}function Fg(e,t){fa.X(e,t);var a=Yn;if(a&&e){var n=hn(a).hoistableScripts,l=Kn(e),i=n.get(l);i||(i=a.querySelector(Hl(l)),i||(e=M({src:e,async:!0},t),(t=qt.get(l))&&yo(e,t),i=a.createElement("script"),it(i),dt(i,"link",e),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},n.set(l,i))}}function Ig(e,t){fa.M(e,t);var a=Yn;if(a&&e){var n=hn(a).hoistableScripts,l=Kn(e),i=n.get(l);i||(i=a.querySelector(Hl(l)),i||(e=M({src:e,async:!0,type:"module"},t),(t=qt.get(l))&&yo(e,t),i=a.createElement("script"),it(i),dt(i,"link",e),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},n.set(l,i))}}function rf(e,t,a,n){var l=(l=V.current)?Yi(l):null;if(!l)throw Error(c(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(t=Zn(a.href),a=hn(l).hoistableStyles,n=a.get(t),n||(n={type:"style",instance:null,count:0,state:null},a.set(t,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Zn(a.href);var i=hn(l).hoistableStyles,u=i.get(e);if(u||(l=l.ownerDocument||l,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,u),(i=l.querySelector(Rl(e)))&&!i._p&&(u.instance=i,u.state.loading=5),qt.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},qt.set(e,a),i||em(l,e,a,u.state))),t&&n===null)throw Error(c(528,""));return u}if(t&&n!==null)throw Error(c(529,""));return null;case"script":return t=a.async,a=a.src,typeof a=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Kn(a),a=hn(l).hoistableScripts,n=a.get(t),n||(n={type:"script",instance:null,count:0,state:null},a.set(t,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(c(444,e))}}function Zn(e){return'href="'+Ht(e)+'"'}function Rl(e){return'link[rel="stylesheet"]['+e+"]"}function of(e){return M({},e,{"data-precedence":e.precedence,precedence:null})}function em(e,t,a,n){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?n.loading=1:(t=e.createElement("link"),n.preload=t,t.addEventListener("load",function(){return n.loading|=1}),t.addEventListener("error",function(){return n.loading|=2}),dt(t,"link",a),it(t),e.head.appendChild(t))}function Kn(e){return'[src="'+Ht(e)+'"]'}function Hl(e){return"script[async]"+e}function sf(e,t,a){if(t.count++,t.instance===null)switch(t.type){case"style":var n=e.querySelector('style[data-href~="'+Ht(a.href)+'"]');if(n)return t.instance=n,it(n),n;var l=M({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(e.ownerDocument||e).createElement("style"),it(n),dt(n,"style",l),Zi(n,a.precedence,e),t.instance=n;case"stylesheet":l=Zn(a.href);var i=e.querySelector(Rl(l));if(i)return t.state.loading|=4,t.instance=i,it(i),i;n=of(a),(l=qt.get(l))&&mo(n,l),i=(e.ownerDocument||e).createElement("link"),it(i);var u=i;return u._p=new Promise(function(o,d){u.onload=o,u.onerror=d}),dt(i,"link",n),t.state.loading|=4,Zi(i,a.precedence,e),t.instance=i;case"script":return i=Kn(a.src),(l=e.querySelector(Hl(i)))?(t.instance=l,it(l),l):(n=a,(l=qt.get(i))&&(n=M({},a),yo(n,l)),e=e.ownerDocument||e,l=e.createElement("script"),it(l),dt(l,"link",n),e.head.appendChild(l),t.instance=l);case"void":return null;default:throw Error(c(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(n=t.instance,t.state.loading|=4,Zi(n,a.precedence,e));return t.instance}function Zi(e,t,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=n.length?n[n.length-1]:null,i=l,u=0;u<n.length;u++){var o=n[u];if(o.dataset.precedence===t)i=o;else if(i!==l)break}i?i.parentNode.insertBefore(e,i.nextSibling):(t=a.nodeType===9?a.head:a,t.insertBefore(e,t.firstChild))}function mo(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function yo(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Ki=null;function cf(e,t,a){if(Ki===null){var n=new Map,l=Ki=new Map;l.set(a,n)}else l=Ki,n=l.get(a),n||(n=new Map,l.set(a,n));if(n.has(e))return n;for(n.set(e,null),a=a.getElementsByTagName(e),l=0;l<a.length;l++){var i=a[l];if(!(i[Jn]||i[yt]||e==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var u=i.getAttribute(t)||"";u=e+u;var o=n.get(u);o?o.push(i):n.set(u,[i])}}return n}function hf(e,t,a){e=e.ownerDocument||e,e.head.insertBefore(a,t==="title"?e.querySelector("head > title"):null)}function tm(e,t,a){if(a===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function ff(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}var _l=null;function am(){}function nm(e,t,a){if(_l===null)throw Error(c(475));var n=_l;if(t.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var l=Zn(a.href),i=e.querySelector(Rl(l));if(i){e=i._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(n.count++,n=Xi.bind(n),e.then(n,n)),t.state.loading|=4,t.instance=i,it(i);return}i=e.ownerDocument||e,a=of(a),(l=qt.get(l))&&mo(a,l),i=i.createElement("link"),it(i);var u=i;u._p=new Promise(function(o,d){u.onload=o,u.onerror=d}),dt(i,"link",a),t.instance=i}n.stylesheets===null&&(n.stylesheets=new Map),n.stylesheets.set(t,e),(e=t.state.preload)&&(t.state.loading&3)===0&&(n.count++,t=Xi.bind(n),e.addEventListener("load",t),e.addEventListener("error",t))}}function lm(){if(_l===null)throw Error(c(475));var e=_l;return e.stylesheets&&e.count===0&&po(e,e.stylesheets),0<e.count?function(t){var a=setTimeout(function(){if(e.stylesheets&&po(e,e.stylesheets),e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}},6e4);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(a)}}:null}function Xi(){if(this.count--,this.count===0){if(this.stylesheets)po(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Qi=null;function po(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Qi=new Map,t.forEach(im,e),Qi=null,Xi.call(e))}function im(e,t){if(!(t.state.loading&4)){var a=Qi.get(e);if(a)var n=a.get(null);else{a=new Map,Qi.set(e,a);for(var l=e.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<l.length;i++){var u=l[i];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(a.set(u.dataset.precedence,u),n=u)}n&&a.set(null,n)}l=t.instance,u=l.getAttribute("data-precedence"),i=a.get(u)||n,i===n&&a.set(null,l),a.set(u,l),this.count++,n=Xi.bind(this),l.addEventListener("load",n),l.addEventListener("error",n),i?i.parentNode.insertBefore(l,i.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(l,e.firstChild)),t.state.loading|=4}}var Ll={$$typeof:W,Provider:null,Consumer:null,_currentValue:G,_currentValue2:G,_threadCount:0};function um(e,t,a,n,l,i,u,o){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=fu(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=fu(0),this.hiddenUpdates=fu(null),this.identifierPrefix=n,this.onUncaughtError=l,this.onCaughtError=i,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=o,this.incompleteTransitions=new Map}function df(e,t,a,n,l,i,u,o,d,D,B,_){return e=new um(e,t,a,u,o,d,D,_),t=1,i===!0&&(t|=24),i=Mt(3,null,null,t),e.current=i,i.stateNode=e,t=$u(),t.refCount++,e.pooledCache=t,t.refCount++,i.memoizedState={element:n,isDehydrated:a,cache:t},tr(i),e}function gf(e){return e?(e=Sn,e):Sn}function mf(e,t,a,n,l,i){l=gf(l),n.context===null?n.context=l:n.pendingContext=l,n=pa(t),n.payload={element:a},i=i===void 0?null:i,i!==null&&(n.callback=i),a=va(e,n,t),a!==null&&(zt(a,e,t),gl(a,e,t))}function yf(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function vo(e,t){yf(e,t),(e=e.alternate)&&yf(e,t)}function pf(e){if(e.tag===13){var t=Dn(e,67108864);t!==null&&zt(t,e,67108864),vo(e,67108864)}}var Ji=!0;function rm(e,t,a,n){var l=x.T;x.T=null;var i=A.p;try{A.p=2,bo(e,t,a,n)}finally{A.p=i,x.T=l}}function om(e,t,a,n){var l=x.T;x.T=null;var i=A.p;try{A.p=8,bo(e,t,a,n)}finally{A.p=i,x.T=l}}function bo(e,t,a,n){if(Ji){var l=xo(n);if(l===null)io(e,t,n,Wi,a),bf(e,n);else if(cm(l,e,t,a,n))n.stopPropagation();else if(bf(e,n),t&4&&-1<sm.indexOf(e)){for(;l!==null;){var i=cn(l);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var u=jt(i.pendingLanes);if(u!==0){var o=i;for(o.pendingLanes|=2,o.entangledLanes|=2;u;){var d=1<<31-lt(u);o.entanglements[1]|=d,u&=~d}$t(i),(He&6)===0&&(zi=re()+500,Bl(0))}}break;case 13:o=Dn(i,2),o!==null&&zt(o,i,2),Ri(),vo(i,2)}if(i=xo(n),i===null&&io(e,t,n,Wi,a),i===l)break;l=i}l!==null&&n.stopPropagation()}else io(e,t,n,null,a)}}function xo(e){return e=ku(e),To(e)}var Wi=null;function To(e){if(Wi=null,e=sn(e),e!==null){var t=O(e);if(t===null)e=null;else{var a=t.tag;if(a===13){if(e=H(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Wi=e,null}function vf(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(he()){case se:return 2;case $:return 8;case de:case ce:return 32;case Te:return 268435456;default:return 32}default:return 32}}var Do=!1,Ba=null,Oa=null,za=null,Ul=new Map,Pl=new Map,Ca=[],sm="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function bf(e,t){switch(e){case"focusin":case"focusout":Ba=null;break;case"dragenter":case"dragleave":Oa=null;break;case"mouseover":case"mouseout":za=null;break;case"pointerover":case"pointerout":Ul.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Pl.delete(t.pointerId)}}function Gl(e,t,a,n,l,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:a,eventSystemFlags:n,nativeEvent:i,targetContainers:[l]},t!==null&&(t=cn(t),t!==null&&pf(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,l!==null&&t.indexOf(l)===-1&&t.push(l),e)}function cm(e,t,a,n,l){switch(t){case"focusin":return Ba=Gl(Ba,e,t,a,n,l),!0;case"dragenter":return Oa=Gl(Oa,e,t,a,n,l),!0;case"mouseover":return za=Gl(za,e,t,a,n,l),!0;case"pointerover":var i=l.pointerId;return Ul.set(i,Gl(Ul.get(i)||null,e,t,a,n,l)),!0;case"gotpointercapture":return i=l.pointerId,Pl.set(i,Gl(Pl.get(i)||null,e,t,a,n,l)),!0}return!1}function xf(e){var t=sn(e.target);if(t!==null){var a=O(t);if(a!==null){if(t=a.tag,t===13){if(t=H(a),t!==null){e.blockedOn=t,nd(e.priority,function(){if(a.tag===13){var n=Ot();n=du(n);var l=Dn(a,n);l!==null&&zt(l,a,n),vo(a,n)}});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function $i(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=xo(e.nativeEvent);if(a===null){a=e.nativeEvent;var n=new a.constructor(a.type,a);Su=n,a.target.dispatchEvent(n),Su=null}else return t=cn(a),t!==null&&pf(t),e.blockedOn=a,!1;t.shift()}return!0}function Tf(e,t,a){$i(e)&&a.delete(t)}function hm(){Do=!1,Ba!==null&&$i(Ba)&&(Ba=null),Oa!==null&&$i(Oa)&&(Oa=null),za!==null&&$i(za)&&(za=null),Ul.forEach(Tf),Pl.forEach(Tf)}function Fi(e,t){e.blockedOn===t&&(e.blockedOn=null,Do||(Do=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,hm)))}var Ii=null;function Df(e){Ii!==e&&(Ii=e,s.unstable_scheduleCallback(s.unstable_NormalPriority,function(){Ii===e&&(Ii=null);for(var t=0;t<e.length;t+=3){var a=e[t],n=e[t+1],l=e[t+2];if(typeof n!="function"){if(To(n||a)===null)continue;break}var i=cn(a);i!==null&&(e.splice(t,3),t-=3,xr(i,{pending:!0,data:l,method:a.method,action:n},n,l))}}))}function Vl(e){function t(d){return Fi(d,e)}Ba!==null&&Fi(Ba,e),Oa!==null&&Fi(Oa,e),za!==null&&Fi(za,e),Ul.forEach(t),Pl.forEach(t);for(var a=0;a<Ca.length;a++){var n=Ca[a];n.blockedOn===e&&(n.blockedOn=null)}for(;0<Ca.length&&(a=Ca[0],a.blockedOn===null);)xf(a),a.blockedOn===null&&Ca.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var l=a[n],i=a[n+1],u=l[xt]||null;if(typeof i=="function")u||Df(a);else if(u){var o=null;if(i&&i.hasAttribute("formAction")){if(l=i,u=i[xt]||null)o=u.formAction;else if(To(l)!==null)continue}else o=u.action;typeof o=="function"?a[n+1]=o:(a.splice(n,3),n-=3),Df(a)}}}function So(e){this._internalRoot=e}eu.prototype.render=So.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(c(409));var a=t.current,n=Ot();mf(a,n,e,t,null,null)},eu.prototype.unmount=So.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;mf(e.current,2,null,e,null,null),Ri(),t[on]=null}};function eu(e){this._internalRoot=e}eu.prototype.unstable_scheduleHydration=function(e){if(e){var t=Lo();e={blockedOn:null,target:e,priority:t};for(var a=0;a<Ca.length&&t!==0&&t<Ca[a].priority;a++);Ca.splice(a,0,e),a===0&&xf(e)}};var Sf=f.version;if(Sf!=="19.1.0")throw Error(c(527,Sf,"19.1.0"));A.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(c(188)):(e=Object.keys(e).join(","),Error(c(268,e)));return e=b(t),e=e!==null?y(e):null,e=e===null?null:e.stateNode,e};var fm={bundleType:0,version:"19.1.0",rendererPackageName:"react-dom",currentDispatcherRef:x,reconcilerVersion:"19.1.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var tu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!tu.isDisabled&&tu.supportsFiber)try{qe=tu.inject(fm),Ke=tu}catch{}}return Yl.createRoot=function(e,t){if(!w(e))throw Error(c(299));var a=!1,n="",l=Lc,i=Uc,u=Pc,o=null;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onUncaughtError!==void 0&&(l=t.onUncaughtError),t.onCaughtError!==void 0&&(i=t.onCaughtError),t.onRecoverableError!==void 0&&(u=t.onRecoverableError),t.unstable_transitionCallbacks!==void 0&&(o=t.unstable_transitionCallbacks)),t=df(e,1,!1,null,null,a,n,l,i,u,o,null),e[on]=t.current,lo(e),new So(t)},Yl.hydrateRoot=function(e,t,a){if(!w(e))throw Error(c(299));var n=!1,l="",i=Lc,u=Uc,o=Pc,d=null,D=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(i=a.onUncaughtError),a.onCaughtError!==void 0&&(u=a.onCaughtError),a.onRecoverableError!==void 0&&(o=a.onRecoverableError),a.unstable_transitionCallbacks!==void 0&&(d=a.unstable_transitionCallbacks),a.formState!==void 0&&(D=a.formState)),t=df(e,1,!0,t,a??null,n,l,i,u,o,d,D),t.context=gf(null),a=t.current,n=Ot(),n=du(n),l=pa(n),l.callback=null,va(a,l,n),a=n,t.current.lanes=a,Qn(t,a),$t(t),e[on]=t.current,lo(e),new eu(t)},Yl.version="19.1.0",Yl}var zf;function Dm(){if(zf)return jo.exports;zf=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(f){console.error(f)}}return s(),jo.exports=Tm(),jo.exports}var Sm=Dm();const Qf=ye.createContext(void 0),km=({children:s})=>{const[f,g]=ye.useState(!1),[c,w]=ye.useState(""),[O,H]=ye.useState(""),[z,b]=ye.useState(!1),[y,M]=ye.useState(""),I={openModal:()=>g(!0),closeModal:()=>g(!1),isModalOpen:f,selectedItinerary:c,setSelectedItinerary:w,selectedTitle:O,setSelectedTitle:H,isSelectPackageMode:z,setIsSelectPackageMode:b,fullTitle:y,setFullTitle:M};return r.jsx(Qf.Provider,{value:I,children:s})},su=()=>{const s=ye.useContext(Qf);if(!s)throw new Error("usePackageContextContext must be used within a PackageProvider");return s};/**
 * @license lucide-react v0.514.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wm=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),jm=s=>s.replace(/^([A-Z])|[\s-_]+(\w)/g,(f,g,c)=>c?c.toUpperCase():g.toLowerCase()),Cf=s=>{const f=jm(s);return f.charAt(0).toUpperCase()+f.slice(1)},Jf=(...s)=>s.filter((f,g,c)=>!!f&&f.trim()!==""&&c.indexOf(f)===g).join(" ").trim(),Nm=s=>{for(const f in s)if(f.startsWith("aria-")||f==="role"||f==="title")return!0};/**
 * @license lucide-react v0.514.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Mm={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.514.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Am=ye.forwardRef(({color:s="currentColor",size:f=24,strokeWidth:g=2,absoluteStrokeWidth:c,className:w="",children:O,iconNode:H,...z},b)=>ye.createElement("svg",{ref:b,...Mm,width:f,height:f,stroke:s,strokeWidth:c?Number(g)*24/Number(f):g,className:Jf("lucide",w),...!O&&!Nm(z)&&{"aria-hidden":"true"},...z},[...H.map(([y,M])=>ye.createElement(y,M)),...Array.isArray(O)?O:[O]]));/**
 * @license lucide-react v0.514.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gt=(s,f)=>{const g=ye.forwardRef(({className:c,...w},O)=>ye.createElement(Am,{ref:O,iconNode:f,className:Jf(`lucide-${wm(Cf(s))}`,`lucide-${s}`,c),...w}));return g.displayName=Cf(s),g};/**
 * @license lucide-react v0.514.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Em=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",key:"3c2336"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12",key:"1jonct"}]],Bm=gt("badge-minus",Em);/**
 * @license lucide-react v0.514.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Om=[["path",{d:"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",key:"3c2336"}],["line",{x1:"12",x2:"12",y1:"8",y2:"16",key:"10p56q"}],["line",{x1:"8",x2:"16",y1:"12",y2:"12",key:"1jonct"}]],zm=gt("badge-plus",Om);/**
 * @license lucide-react v0.514.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cm=[["path",{d:"M8 6v6",key:"18i7km"}],["path",{d:"M15 6v6",key:"1sg6z9"}],["path",{d:"M2 12h19.6",key:"de5uta"}],["path",{d:"M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3",key:"1wwztk"}],["circle",{cx:"7",cy:"18",r:"2",key:"19iecd"}],["path",{d:"M9 18h5",key:"lrx6i"}],["circle",{cx:"16",cy:"18",r:"2",key:"1v4tcr"}]],Rm=gt("bus",Cm);/**
 * @license lucide-react v0.514.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hm=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"m9 16 2 2 4-4",key:"19s6y9"}]],_m=gt("calendar-check",Hm);/**
 * @license lucide-react v0.514.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lm=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]],Um=gt("clock",Lm);/**
 * @license lucide-react v0.514.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pm=[["path",{d:"M20 7h-3a2 2 0 0 1-2-2V2",key:"x099mo"}],["path",{d:"M9 18a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h7l4 4v10a2 2 0 0 1-2 2Z",key:"18t6ie"}],["path",{d:"M3 7.6v12.8A1.6 1.6 0 0 0 4.6 22h9.8",key:"1nja0z"}]],Gm=gt("files",Pm);/**
 * @license lucide-react v0.514.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vm=[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",key:"c3ymky"}],["path",{d:"M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66",key:"4oyue0"}],["path",{d:"m18 15-2-2",key:"60u0ii"}],["path",{d:"m15 18-2-2",key:"6p76be"}]],qm=gt("heart-handshake",Vm);/**
 * @license lucide-react v0.514.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ym=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]],Wf=gt("house",Ym);/**
 * @license lucide-react v0.514.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zm=[["path",{d:"M18 22H4a2 2 0 0 1-2-2V6",key:"pblm9e"}],["path",{d:"m22 13-1.296-1.296a2.41 2.41 0 0 0-3.408 0L11 18",key:"nf6bnh"}],["circle",{cx:"12",cy:"8",r:"2",key:"1822b1"}],["rect",{width:"16",height:"16",x:"6",y:"2",rx:"2",key:"12espp"}]],Km=gt("images",Zm);/**
 * @license lucide-react v0.514.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xm=[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z",key:"nnexq3"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12",key:"mt58a7"}]],Qm=gt("leaf",Xm);/**
 * @license lucide-react v0.514.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jm=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],Wm=gt("map-pin",Jm);/**
 * @license lucide-react v0.514.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $m=[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}],["path",{d:"M14.8 7.5a1.84 1.84 0 0 0-2.6 0l-.2.3-.3-.3a1.84 1.84 0 1 0-2.4 2.8L12 13l2.7-2.7c.9-.9.8-2.1.1-2.8",key:"1blaws"}]],Fm=gt("message-square-heart",$m);/**
 * @license lucide-react v0.514.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Im=[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",key:"1a0edw"}],["path",{d:"M12 22V12",key:"d0xqtd"}],["polyline",{points:"3.29 7 12 12 20.71 7",key:"ousv84"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}]],e0=gt("package",Im);/**
 * @license lucide-react v0.514.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t0=[["path",{d:"M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z",key:"q3az6g"}],["path",{d:"M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8",key:"1h4pet"}],["path",{d:"M12 17.5v-11",key:"1jc1ny"}]],a0=gt("receipt",t0);/**
 * @license lucide-react v0.514.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n0=[["path",{d:"M22 11v1a10 10 0 1 1-9-10",key:"ew0xw9"}],["path",{d:"M8 14s1.5 2 4 2 4-2 4-2",key:"1y1vjs"}],["line",{x1:"9",x2:"9.01",y1:"9",y2:"9",key:"yxxnd0"}],["line",{x1:"15",x2:"15.01",y1:"9",y2:"9",key:"1p4y9e"}],["path",{d:"M16 5h6",key:"1vod17"}],["path",{d:"M19 2v6",key:"4bpg5p"}]],l0=gt("smile-plus",n0);/**
 * @license lucide-react v0.514.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i0=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],u0=gt("sparkles",i0);/**
 * @license lucide-react v0.514.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r0=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744",key:"16gr8j"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],o0=gt("users",r0);var $f={color:void 0,size:void 0,className:void 0,style:void 0,attr:void 0},Rf=La.createContext&&La.createContext($f),s0=["attr","size","title"];function c0(s,f){if(s==null)return{};var g=h0(s,f),c,w;if(Object.getOwnPropertySymbols){var O=Object.getOwnPropertySymbols(s);for(w=0;w<O.length;w++)c=O[w],!(f.indexOf(c)>=0)&&Object.prototype.propertyIsEnumerable.call(s,c)&&(g[c]=s[c])}return g}function h0(s,f){if(s==null)return{};var g={};for(var c in s)if(Object.prototype.hasOwnProperty.call(s,c)){if(f.indexOf(c)>=0)continue;g[c]=s[c]}return g}function iu(){return iu=Object.assign?Object.assign.bind():function(s){for(var f=1;f<arguments.length;f++){var g=arguments[f];for(var c in g)Object.prototype.hasOwnProperty.call(g,c)&&(s[c]=g[c])}return s},iu.apply(this,arguments)}function Hf(s,f){var g=Object.keys(s);if(Object.getOwnPropertySymbols){var c=Object.getOwnPropertySymbols(s);f&&(c=c.filter(function(w){return Object.getOwnPropertyDescriptor(s,w).enumerable})),g.push.apply(g,c)}return g}function uu(s){for(var f=1;f<arguments.length;f++){var g=arguments[f]!=null?arguments[f]:{};f%2?Hf(Object(g),!0).forEach(function(c){f0(s,c,g[c])}):Object.getOwnPropertyDescriptors?Object.defineProperties(s,Object.getOwnPropertyDescriptors(g)):Hf(Object(g)).forEach(function(c){Object.defineProperty(s,c,Object.getOwnPropertyDescriptor(g,c))})}return s}function f0(s,f,g){return f=d0(f),f in s?Object.defineProperty(s,f,{value:g,enumerable:!0,configurable:!0,writable:!0}):s[f]=g,s}function d0(s){var f=g0(s,"string");return typeof f=="symbol"?f:f+""}function g0(s,f){if(typeof s!="object"||!s)return s;var g=s[Symbol.toPrimitive];if(g!==void 0){var c=g.call(s,f);if(typeof c!="object")return c;throw new TypeError("@@toPrimitive must return a primitive value.")}return(f==="string"?String:Number)(s)}function Ff(s){return s&&s.map((f,g)=>La.createElement(f.tag,uu({key:g},f.attr),Ff(f.child)))}function cu(s){return f=>La.createElement(m0,iu({attr:uu({},s.attr)},f),Ff(s.child))}function m0(s){var f=g=>{var{attr:c,size:w,title:O}=s,H=c0(s,s0),z=w||g.size||"1em",b;return g.className&&(b=g.className),s.className&&(b=(b?b+" ":"")+s.className),La.createElement("svg",iu({stroke:"currentColor",fill:"currentColor",strokeWidth:"0"},g.attr,c,H,{className:b,style:uu(uu({color:s.color||g.color},g.style),s.style),height:z,width:z,xmlns:"http://www.w3.org/2000/svg"}),O&&La.createElement("title",null,O),s.children)};return Rf!==void 0?La.createElement(Rf.Consumer,null,g=>f(g)):f($f)}function y0(s){return cu({attr:{viewBox:"0 0 320 512"},child:[{tag:"path",attr:{d:"M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z"},child:[]}]})(s)}function p0(s){return cu({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"},child:[]}]})(s)}function v0(s){return cu({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M448,209.91a210.06,210.06,0,0,1-122.77-39.25V349.38A162.55,162.55,0,1,1,185,188.31V278.2a74.62,74.62,0,1,0,52.23,71.18V0l88,0a121.18,121.18,0,0,0,1.86,22.17h0A122.18,122.18,0,0,0,381,102.39a121.43,121.43,0,0,0,67,20.14Z"},child:[]}]})(s)}function Bo(s){return cu({attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"},child:[]}]})(s)}const zo=[{key:"mission",value:[{title:"Who We Are",description:"Druk Flightmode Tours and Travel is a Bhutanese team passionate about sharing our culture and landscapes. We blend modern travel with authentic Bhutanese hospitality, ensuring every journey is seamless and memorable."},{title:"Our Mission",description:"To create heartfelt, local, and meaningful experiences for every traveler. We believe travel is about connection, not just sightseeing."},{title:"Why We Do This",description:"We love Bhutan and want you to experience it as a friend, not just a tourist. Every trip is a story we write together."}]},{key:"services",value:[{title:"Transportation",description:"Private tourist vehicles with professional drivers for a safe and comfortable journey."},{title:"Guides",description:"Professional guides accompany you throughout your tour for an authentic Bhutanese experience."},{title:"Accommodation",description:"Verified 3-star and above hotels, approved by the Tourism Council of Bhutan."}]},{key:"inclusionsVsExclusions",value:[{title:"Inclusions",description:["Transportation","Professional guide","Accommodation (3-star+ hotels)","Sustainable Development Fee (SDF)","Breakfast & dinner","Medical kit"]},{title:"Exclusions",description:["Medical insurance","Monument entry fee","Lunch","Internet"]}]},{key:"otherDetails",value:[{title:"Documents Required",description:["Passport or Original Voter Identity Card","Birth Certificate for travelers below 18 years"]},{title:"Sustainable Development Fee (SDF)",subtitle:"Applicable to all tourists visiting Bhutan",description:[{category:"Indian Tourists",details:["INR 1200 for Adults","INR 600 for Children (6–11 years)"]},{category:"International Tourists",details:["USD 100 for Adults","USD 50 for Children (6–11 years)"]}]}]}],b0=""+new URL("alva-BnpA8oiv.jpg",import.meta.url).href,x0=""+new URL("tashi-D0XW1ZMC.jpg",import.meta.url).href,nu=({icon:s,title:f,subtitle:g,description:c,className:w="",iconSize:O=32})=>r.jsxs("div",{className:`flex min-h-full flex-col items-center rounded-2xl bg-white p-6 shadow-lg transition duration-300 hover:shadow-sm ${w}`,children:[r.jsx("div",{className:"mb-4 rounded-full border bg-yellow-100 p-4 text-yellow-700",children:r.jsx(s,{size:O,className:"transform transition-transform duration-300 hover:scale-110"})}),r.jsx("p",{className:"mb-1 text-lg font-semibold text-gray-800",children:f}),g&&r.jsx("p",{className:"text-md mb-2 text-center text-gray-800",children:g}),r.jsx("div",{className:"text-md text-center text-gray-600",children:c})]});var Yf;const T0=((Yf=zo.find(s=>s.key==="services"))==null?void 0:Yf.value.map((s,f)=>({icon:[Rm,Wf,l0][f%3],title:s.title,description:s.description})))||[];var Zf;const D0=((Zf=zo.find(s=>s.key==="inclusionsVsExclusions"))==null?void 0:Zf.value.map((s,f)=>({icon:[zm,Bm][f%2],title:s.title,description:r.jsx("ul",{className:"list-inside list-disc space-y-1 text-left",children:s.description.map((g,c)=>r.jsx("li",{children:g},c))})})))||[];var Kf;const S0=((Kf=zo.find(s=>s.key==="otherDetails"))==null?void 0:Kf.value.map((s,f)=>{const g=[Gm,a0][f%2],c=s.title,w="subtitle"in s?s.subtitle:void 0;let O;return c==="Documents Required"&&Array.isArray(s.description)&&(O=r.jsx("ul",{className:"list-inside list-disc space-y-1 text-left",children:s.description.map((H,z)=>r.jsx("li",{children:H},z))})),c==="Sustainable Development Fee (SDF)"&&Array.isArray(s.description)&&(O=r.jsx("ul",{className:"list-inside list-disc space-y-1 text-left",children:s.description.map((H,z)=>r.jsxs("li",{children:[H.category,r.jsx("ul",{className:"ml-5 list-inside list-disc space-y-1 text-left",children:H.details.map((b,y)=>r.jsx("li",{children:b},y))})]},z))})),{icon:g,title:c,subtitle:w,description:O}}))||[],k0=()=>r.jsxs("section",{className:"min-h-screen bg-gray-50 p-8 md:px-12 lg:px-24",id:"about-us",children:[r.jsxs("div",{className:"mx-auto max-w-6xl text-center text-balance",children:[r.jsx("p",{className:"font-faculty mb-6 text-4xl font-bold text-gray-900 lg:text-6xl",children:"Who We Are & Why We Do This?"}),r.jsx("p",{className:"font-montserrat mx-auto mb-12 max-w-4xl text-lg text-gray-600",children:"Druk Flightmode Tours and Travel provides comfortable, authentic, and memorable journeys in Bhutan — tailored to your style, time, and budget."}),r.jsx("div",{className:"my-8 flex justify-center",children:r.jsx("div",{className:"flex aspect-video w-full max-w-full items-center justify-center overflow-hidden rounded-xl bg-gray-200 shadow-lg",children:r.jsx("p",{className:"text-gray-600",children:"(YouTube video coming soon)"})})}),r.jsx("h3",{className:"my-8 text-center text-2xl font-semibold text-gray-800",children:"Our Services"}),r.jsx("div",{className:"grid gap-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3",children:T0.map(({icon:s,title:f,description:g},c)=>r.jsx(nu,{icon:s,title:f,description:g},c))}),r.jsx("h3",{className:"my-8 text-center text-2xl font-semibold text-gray-800",children:"Inclusions vs Exclusions"}),r.jsx("div",{className:"grid gap-10 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2",children:D0.map(({icon:s,title:f,description:g},c)=>r.jsx(nu,{icon:s,title:f,description:g},c))}),r.jsx("h3",{className:"my-8 text-center text-2xl font-semibold text-gray-800",children:"Other Details"}),r.jsx("div",{className:"grid gap-10 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2",children:S0.map(({icon:s,title:f,subtitle:g,description:c},w)=>r.jsx(nu,{icon:s,title:f,subtitle:g,description:c},w))})]}),r.jsxs("div",{className:"mx-auto max-w-4xl",children:[r.jsx("h3",{className:"my-8 text-center text-2xl font-semibold text-gray-800",children:"Meet The Team"}),r.jsxs("div",{className:"grid grid-cols-1 gap-8 md:grid-cols-2",children:[r.jsxs("div",{className:"flex flex-col items-center",children:[r.jsx("div",{className:"mb-4 h-64 w-64 overflow-hidden rounded-full transition duration-500 hover:scale-110",children:r.jsx("img",{src:b0,alt:"Mr. Sangay Alva"})}),r.jsx("p",{className:"text-2xl font-semibold text-gray-800",children:"Mr. Sangay Alva"}),r.jsxs("p",{className:"flex items-center text-lg text-gray-600",children:[r.jsx(Bo,{className:"mr-2",size:24})," +97577739973"]})]}),r.jsxs("div",{className:"flex flex-col items-center",children:[r.jsx("div",{className:"mb-4 h-64 w-64 overflow-hidden rounded-full transition duration-500 hover:scale-110",children:r.jsx("img",{src:x0,alt:"Mr. Tashi Wangchuk"})}),r.jsx("p",{className:"text-2xl font-semibold text-gray-800",children:"Mr. Tashi Wangchuk"}),r.jsxs("p",{className:"flex items-center text-lg text-gray-600",children:[r.jsx(Bo,{className:"mr-2",size:24})," +97517851438"]})]})]})]})]}),w0=[{title:"Authentic Experiences",description:"Farmhouse meals, off-beat locations, stories you won’t find in guidebooks."},{title:"Slow & Personalized Travel",description:"We don’t rush. We listen to your pace."},{title:"Local Expertise",description:"Guided by locals who know Bhutan’s soul, not just its roads."},{title:"Stress-Free Planning",description:"From airport pickup to hotel, we handle everything."},{title:"Real Connection",description:"We’re not just your guide. We’re your Bhutanese friend."}],j0=w0.map((s,f)=>({icon:[Qm,Um,Wm,_m,qm][f%5],title:s.title,description:s.description})),N0=()=>r.jsx("section",{className:"bg-gray-50 p-8 md:px-12 lg:px-24",id:"benefits",children:r.jsxs("div",{className:"mx-auto max-w-6xl text-center text-balance",children:[r.jsx("p",{className:"font-faculty mb-6 text-4xl font-bold text-gray-900 lg:text-6xl",children:"Why Travel With Us?"}),r.jsx("p",{className:"font-montserrat mx-auto mb-2 max-w-4xl text-lg text-gray-600",children:"We offer more than tours — we create deep, local, and heartfelt experiences in Bhutan."}),r.jsxs("p",{className:"font-montserrat mx-auto mb-12 max-w-4xl text-lg text-gray-600",children:["You deserve to be heard, understood, and guided by someone who cares. ",r.jsx("br",{}),"Discover Bhutan's sacred sites, hidden landscapes, and local flavors ",r.jsx("br",{})," with a guide who travels like a storyteller."]}),r.jsx("div",{className:"flex flex-wrap justify-center gap-10",children:j0.map(({icon:s,title:f,description:g},c)=>r.jsx("div",{className:"w-full flex-grow-0 sm:w-[calc(50%-2.5rem)] md:w-80 lg:w-80",children:r.jsx(nu,{icon:s,title:f,description:g})},c))})]})}),M0="data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='utf-8'?%3e%3c!--%20Uploaded%20to:%20SVG%20Repo,%20www.svgrepo.com,%20Generator:%20SVG%20Repo%20Mixer%20Tools%20--%3e%3csvg%20width='800px'%20height='800px'%20viewBox='0%200%20366.34%20366.34'%20id='Layer_1'%20data-name='Layer%201'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%3e%3cdefs%3e%3cstyle%3e.cls-1{fill:%2300214e;}.cls-2{fill:%23f2a196;}.cls-3{fill:%23e88870;}.cls-4{fill:none;stroke:%2300214e;stroke-miterlimit:10;}.cls-5{fill:%23f2d4cf;}.cls-6{fill:url(%23linear-gradient);}%3c/style%3e%3clinearGradient%20id='linear-gradient'%20x1='109.87'%20y1='140.89'%20x2='166.58'%20y2='65.41'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20offset='0.29'%20stop-color='%2300214e'/%3e%3cstop%20offset='0.51'%20stop-color='%236878b1'/%3e%3cstop%20offset='0.79'%20stop-color='%2300214e'/%3e%3c/linearGradient%3e%3c/defs%3e%3ctitle%3eArtboards_Diversity_Avatars_by_Netguru%3c/title%3e%3cpath%20class='cls-1'%20d='M258.38,149.67c-.41-33.19-6.33-69.59-36.31-89.15C195,42.86,158.32,43.72,131.45,61a77.55,77.55,0,0,0-10.22,7.8,105.09,105.09,0,0,0-26.66,39,130.84,130.84,0,0,0-9,54.2c1.67,37.14-2.36,74.39-2.36,111.68,0,1.29,0,2.77,1,3.59a4.27,4.27,0,0,0,3,.59c15.62-.87,29.45-3.57,44.53-6.08,18.8-3.12,39.07-2.23,58.1-3.42,11.33-.66,23.24-2.49,34.57-2,3.61.16,35.22,4.85,35.36,6.8C256.75,231.8,258.89,191,258.38,149.67ZM148,145.49l-14.09-10a130.31,130.31,0,0,0,31.94-16,70.63,70.63,0,0,0,21.84-23l5.71,3.61Z'/%3e%3cpath%20class='cls-2'%20d='M296.41,280.37a184.56,184.56,0,0,1-226.48-1l48.66-22.81a47.68,47.68,0,0,0,4.35-2.34l1.12-.7c.4-.25.79-.51,1.18-.78a46.54,46.54,0,0,0,14.67-16.47c4-7.55,5.32-15.89,5.38-24.39,0-4.67-.19-9.34-.31-14q0-1.57-.06-3.15-.06-4.75-.1-9.51l.07,0,1.91,1,5.2,2.69,30.29,5.15,31.12,5.3.71,24,.2,6.88,0,1.07.47,15.87,11.47,4.67,9,3.64Z'/%3e%3cpath%20class='cls-3'%20d='M214.12,223.37a12.12,12.12,0,0,1-7.34,2.11C192,223.89,163.14,212.3,145,190.85q0-1.57-.06-3.15l0-2.47,1.91,1,5.2,2.69,30.29,5.15,31.12,5.3Z'/%3e%3ccircle%20class='cls-2'%20cx='119.82'%20cy='153.19'%20r='17'/%3e%3ccircle%20class='cls-3'%20cx='125.82'%20cy='151.19'%20r='17'/%3e%3cpath%20class='cls-2'%20d='M235.36,127.45c11.74,40.68-13.2,89.87-28.54,89.87-21,0-72-16.78-83.73-57.46S127,78.94,158,70,223.62,86.76,235.36,127.45Z'/%3e%3cpath%20class='cls-4'%20d='M177.31,176.87a29.74,29.74,0,0,0,18.54,9.69'/%3e%3cpath%20class='cls-4'%20d='M197.93,131.73c-.05.2,4.79,8.56,7.31,17.59a58,58,0,0,1,1.62,14.76H193.35'/%3e%3cpath%20class='cls-4'%20d='M210.34,123.22a31.18,31.18,0,0,1,22.85-2.16'/%3e%3cpath%20class='cls-4'%20d='M151.19,127.2a36.75,36.75,0,0,1,31.23-1'/%3e%3cpath%20class='cls-1'%20d='M168.73,136.06c6.1.05,6.1,9.38,0,9.42h-.27c-6.1,0-6.1-9.37,0-9.42h.27Z'/%3e%3cpath%20class='cls-1'%20d='M218.86,134.67c5.66,0,5.66,8.7,0,8.74h-.25c-5.67,0-5.67-8.7,0-8.74h.25Z'/%3e%3cpath%20class='cls-1'%20d='M198.93,59.32a113.91,113.91,0,0,1-2.27,14,81,81,0,0,1-9,23.18,70.63,70.63,0,0,1-21.84,23,130.31,130.31,0,0,1-31.94,16,202.94,202.94,0,0,1-27.46,7.23c.31-7.63,0-17.07.94-25.93.7-6.36,2.1-12.43,4.92-17.32a79.54,79.54,0,0,1,32.19-30.3l.12-.06C159.38,61.51,182.29,54,198.93,59.32Z'/%3e%3cpath%20class='cls-5'%20d='M296.41,280.37a184.56,184.56,0,0,1-226.48-1l48.66-22.81a46.83,46.83,0,0,0,6.65-3.82c.64-.44,1.28-.9,1.89-1.38a46.35,46.35,0,0,0,12.78-15.09,44.69,44.69,0,0,0,4.64-14.48,28.66,28.66,0,0,0,2.22,1.94A95.14,95.14,0,0,0,166.59,235a99,99,0,0,0,10.46,3.69,93.52,93.52,0,0,0,33,3.49c1.54-.12,3.09-.27,4.63-.38l.15,5.08v.33l12.1,4.92Z'/%3e%3cpath%20class='cls-6'%20d='M187.64,96.54a70.63,70.63,0,0,1-21.84,23,130.31,130.31,0,0,1-31.94,16l-26.52-18.7-12.77-9a105.09,105.09,0,0,1,26.66-39A77.55,77.55,0,0,1,131.45,61l13,8.22Z'/%3e%3c/svg%3e",A0=()=>{const{openModal:s,selectedItinerary:f,setSelectedItinerary:g,selectedTitle:c,setSelectedTitle:w,setIsSelectPackageMode:O,fullTitle:H}=su(),[z,b]=ye.useState({name:"",email:"",dates:"",travellers:""});function y(M){var Re;M.preventDefault();const P="97517400369",U=`Hello, I would like to book a trip!

Name: ${z.name}
Email: ${z.email}
Preferred Travel Dates: ${z.dates}
Number of Travellers: ${z.travellers}
Package: ${H||"Not selected"}`,I=encodeURIComponent(U),be=/Android|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i.test(navigator.userAgent)?`https://wa.me/${P}?text=${I}`:`https://web.whatsapp.com/send?phone=${P}&text=${I}`,we=window.open(be,"_blank");if(!we||we.closed||typeof we.closed>"u")try{window.location.href=be}catch{(Re=navigator.clipboard)==null||Re.writeText(U).then(()=>{alert("Popup blocked. Message copied to clipboard. Paste it into WhatsApp.")})}}return r.jsx("section",{className:"bg-softwhite py-8 md:px-12 lg:px-24",id:"book-appointment",children:r.jsxs("div",{className:"mx-auto max-w-6xl text-center text-balance",children:[r.jsx("p",{className:"font-faculty mb-6 text-4xl font-bold text-gray-900 lg:text-6xl",children:"Ready to Begin Your Journey?"}),r.jsx("p",{className:"font-montserrat mx-auto mb-12 max-w-4xl text-lg text-gray-600",children:"Enter your details below, and we'll get back to you within 24 hours to plan your unforgettable Bhutan trip!"}),r.jsx("div",{className:"flex justify-center",children:r.jsxs("div",{className:"flex w-full flex-col overflow-hidden rounded-xl bg-white shadow-lg md:w-4xl md:flex-row",children:[r.jsx("div",{className:"bg-clay flex w-full items-center justify-center md:w-1/3",children:r.jsx("img",{src:M0,alt:"Avatar",className:"h-48 w-48"})}),r.jsxs("form",{onSubmit:y,className:"flex w-full max-w-xl flex-col items-center justify-center space-y-4 p-6 md:w-2/3",children:[r.jsx("input",{type:"text",placeholder:"Enter your Name",className:"w-full rounded border border-gray-300 px-4 py-2",value:z.name,onChange:M=>b({...z,name:M.target.value}),required:!0}),r.jsx("input",{type:"email",placeholder:"Enter your Email",className:"w-full rounded border border-gray-300 px-4 py-2",value:z.email,onChange:M=>b({...z,email:M.target.value}),required:!0}),r.jsx("input",{type:"text",placeholder:"Enter your Travel Dates",className:"w-full rounded border border-gray-300 px-4 py-2",value:z.dates,onChange:M=>b({...z,dates:M.target.value}),required:!0}),r.jsx("input",{type:"text",placeholder:"Enter number of Travellers",className:"w-full rounded border border-gray-300 px-4 py-2",value:z.travellers,onChange:M=>b({...z,travellers:M.target.value}),required:!0}),r.jsxs("div",{className:"flex w-full cursor-pointer items-center rounded border border-gray-300 bg-gray-100 px-4 py-2 text-gray-900",onClick:()=>{s(),O(!0),w(c),g(f)},children:[r.jsx("span",{className:"flex-1",children:H||"No package selected!"}),r.jsx("button",{type:"button","aria-label":"View packages",className:"ml-3 inline-flex h-6 w-6 items-center justify-center rounded-full bg-gray-300 text-sm font-semibold text-gray-700 hover:bg-gray-400 focus:ring-2 focus:ring-gray-500 focus:ring-offset-1 focus:outline-none",children:"i"})]}),r.jsx("button",{type:"submit",className:"hover:bg-sage w-full cursor-pointer rounded-xl bg-gray-900 px-4 py-2 text-xl font-semibold text-white hover:text-gray-900",children:"Contact via WhatsApp"})]})]})})]})})};function E0(s){const f=ye.useRef(s);return(!s||!f.current||s.length!==f.current.length||f.current.some((g,c)=>g!==s[c]))&&(f.current=s),f.current}function B0(s,[f,g]){const[c,w]=s;return c!==void 0&&w!==void 0&&f!==void 0&&g!==void 0&&f>c&&f-c<=20&&g<w?[c,g]:c!==f||w!==g?[f,g]:s}function O0(s,f){let g=s==null?void 0:s.clientWidth;if(g!==void 0&&f&&f.length>0){const c=[...f.filter(w=>w>0)].sort((w,O)=>O-w);c.push(Math.floor(c[c.length-1]/2)),g=c.find((w,O)=>w<=g||O===c.length-1)}return g}function z0(s,f,g){const[[c],w]=ye.useReducer(B0,[g]),O=E0(f),H=ye.useRef(void 0);return{containerRef:ye.useCallback(b=>{var M;(M=H.current)==null||M.disconnect(),H.current=void 0;const y=()=>w([O0(b,O),window.innerWidth-document.documentElement.clientWidth]);y(),b&&typeof ResizeObserver<"u"&&(H.current=new ResizeObserver(y),H.current.observe(b)),typeof s=="function"?s(b):s&&(s.current=b)},[s,O]),containerWidth:c}}function C0(...s){return[...s].filter(Boolean).join(" ")}function If(s){return["react-photo-album",s].filter(Boolean).join("--")}function R0(s){return`--${If(s)}`}function rn({width:s,height:f}){return s/f}const H0=Object.freeze([1200,600,300,0]);function _a(s,f){return typeof s=="function"?s(f):s}function _0(s,f){return f!==void 0?_a(s,f):void 0}function L0(s,f){const g=H0.findIndex(c=>c<=f);return _a(s[Math.max(g,0)],f)}function Oo(s,f,g,c=0){if(f===void 0)return;const w=_0(s,f);return Math.round(Math.max(w===void 0?L0(g,f):w,c))}function U0(s,{spacing:f,padding:g,componentsProps:c,render:w}){return{spacing:Oo(f,s,[20,15,10,5]),padding:Oo(g,s,[0,0,0,0]),componentsProps:_a(c,s)||{},render:_a(w,s)}}function ru(s,f=0){const g=10**f;return Math.round((s+Number.EPSILON)*g)/g}function P0(s,f,g,c,w,O,H){let z,b;const y=P=>{var I;const U=O*(w-1)+2*H*w;return`calc((${((I=P.match(/^\s*calc\((.*)\)\s*$/))==null?void 0:I[1])??P} - ${U}px) / ${ru((c-U)/g,5)})`},M=s.srcSet;return M&&M.length>0&&(z=M.concat(M.some(({width:P})=>P===s.width)?[]:[{src:s.src,width:s.width,height:s.height}]).sort((P,U)=>P.width-U.width).map(P=>`${P.src} ${P.width}w`).join(", ")),f!=null&&f.size?b=(f.sizes||[]).map(({viewport:P,size:U})=>`${P} ${y(U)}`).concat(y(f.size)).join(", "):b=`${Math.ceil(g/c*100)}vw`,{srcSet:z,sizes:b}}function G0({as:s,render:f,context:g,classes:c=[],variables:w={},style:O,className:H,children:z,...b},y){const M=C0(...(Array.isArray(c)?c:[c]).filter(fe=>typeof fe=="string").map(If),H),U={style:{...Object.fromEntries(Object.entries(w).map(([fe,be])=>[R0(fe.replace(/([a-z])([A-Z])/g,"$1-$2").toLowerCase()),typeof be=="number"?ru(be,5):be])),...O},className:M,children:z,...b};if(f){const fe=f({ref:y,...U},g);if(fe)return fe}const I=s||"div";return r.jsx(I,{ref:y,...U})}const ou=ye.forwardRef(G0);function V0({photo:s,index:f,width:g,height:c,onClick:w,render:{wrapper:O,link:H,button:z,image:b,extras:y}={},componentsProps:{link:M,button:P,wrapper:U,image:I}={}},fe){const{href:be}=s,we={photo:s,index:f,width:ru(g,3),height:ru(c,3)};let Re;return be?Re={...M,as:"a",render:H,classes:["photo","link"],href:be,onClick:w}:w?Re={...P,as:"button",type:"button",render:z,classes:["photo","button"],onClick:w}:Re={...U,render:O,classes:"photo"},r.jsxs(ou,{ref:fe,variables:{photoWidth:we.width,photoHeight:we.height},context:we,...Re,children:[r.jsx(ou,{as:"img",classes:"image",render:b,context:we,...I}),y==null?void 0:y({},we)]})}const q0=ye.forwardRef(V0);function Y0({layout:s,sizes:f,model:g,skeleton:c,onClick:w,render:{container:O,track:H,photo:z,...b}={},componentsProps:{container:y,track:M,link:P,button:U,wrapper:I,image:fe}={}},be){const{spacing:we,padding:Re,containerWidth:Ze,tracks:W,variables:te,horizontal:q}=g||{};return r.jsxs(ou,{role:"group","aria-label":"Photo album",...y,variables:{spacing:we,padding:Re,containerWidth:Ze,...te},classes:["",s],render:O,ref:be,children:[we!==void 0&&Re!==void 0&&Ze!==void 0&&(W==null?void 0:W.map(({photos:ee,variables:X},p)=>{const C=ee.length,j=q?C:W.length;return ye.createElement(ou,{...M,key:p,render:H,classes:"track",variables:{trackSize:C,...X}},ee.map(J=>{const{photo:Z,index:F,width:K}=J,{key:ae,src:x,alt:A,title:G,label:ie}=Z,h=w?E=>{w({event:E,photo:Z,index:F})}:void 0;if(z){const E=z({onClick:h},J);if(E)return E}const N=E=>ie?{"aria-label":ie,...E}:E;return r.jsx(q0,{onClick:h,render:b,componentsProps:{image:{loading:"lazy",decoding:"async",src:x,alt:A,title:G,...P0(Z,f,K,Ze,j,we,Re),..._a(fe,J)},link:N(_a(P,J)),button:N(_a(U,J)),wrapper:_a(I,J)},...J},ae??x)}))})),Ze===void 0&&c]})}const Z0=ye.forwardRef(Y0);function K0(s,{columns:f,...g}){return{...g,...U0(s,g),columns:Oo(f,s,[5,4,3,2],1)}}function X0(s,f,g,c){const w=new Map,O=new Set;O.add(g);for(let H=0;H<f;H+=1){const z=[...O.keys()];O.clear(),z.forEach(b=>{const y=H>0?w.get(b)[H][1]:0;s(b).forEach(([M,P])=>{let U=w.get(M);U||(U=[],w.set(M,U));const I=y+P,fe=U[H+1];(!fe||fe[1]>I&&(fe[1]/I>1.0001||b<fe[0]))&&(U[H+1]=[b,I]),H<f-1&&M!==c&&O.add(M)})})}return w}function Q0(s,f,g){const c=[g];for(let w=g,O=f;O>0;O-=1)[w]=s.get(w)[O],c.push(w);return c.reverse()}function J0(s,f,g,c){return Q0(X0(s,f,g,c),f,c)}function W0(s,f,g,c,w){return O=>{const H=[],z=w*1.5;let b=c/rn(s[O])+2*g;for(let y=O+1;y<s.length+1&&(H.push([y,(w-b)**2]),!(b>z||y===s.length));y+=1)b+=c/rn(s[y])+f+2*g;return H}}function _f(s,f,g,c,w,O,H){const z=[],b=H.reduce((y,M)=>y+M,0);for(let y=0;y<s.length-1;y+=1){const M=f.map((I,fe)=>({photo:I,index:fe})).slice(s[y],s[y+1]),P=H.reduce((I,fe,be)=>I+(O[y]-O[be])*fe,0),U=(w-(s.length-2)*g-2*(s.length-1)*c-P)*H[y]/b;z.push({photos:M.map(({photo:I,index:fe})=>({photo:I,index:fe,width:U,height:U/rn(I)})),variables:{adjustedGaps:P,columnRatio:H[y]}})}return{tracks:z,variables:{totalRatio:b}}}function $0(s,f,g,c,w,O){const H=[],z=[];if(s.length<=O){const P=s.length>0?s.reduce((U,I)=>U+rn(I),0)/s.length:1;for(let U=0;U<O;U+=1)H[U]=2*g,z[U]=U<s.length?rn(s[U]):P;return _f(Array.from({length:O+1},(U,I)=>Math.min(I,s.length)),s,f,g,c,H,z)}const b=(s.reduce((P,U)=>P+w/rn(U),0)+f*(s.length-O)+2*g*s.length)/O,y=W0(s,f,g,w,b),M=J0(y,O,0,s.length);for(let P=0;P<M.length-1;P+=1){const U=s.slice(M[P],M[P+1]);H[P]=f*(U.length-1)+2*g*U.length,z[P]=1/U.reduce((I,fe)=>I+1/rn(fe),0)}return _f(M,s,f,g,c,H,z)}function ed(s,f,g,c,w){const O=(c-f*(w-1)-2*g*w)/w,{tracks:H,variables:z}=$0(s,f,g,c,O,w);return H.some(b=>b.photos.some(({width:y,height:M})=>y<0||M<0))?w>1?ed(s,f,g,c,w-1):void 0:{tracks:H,spacing:f,padding:g,containerWidth:c,variables:{columns:w,...z}}}function F0({photos:s,breakpoints:f,defaultContainerWidth:g,...c},w){const{containerRef:O,containerWidth:H}=z0(w,f,g),{spacing:z,padding:b,columns:y,...M}=K0(H,{photos:s,...c}),P=ye.useMemo(()=>H!==void 0&&z!==void 0&&b!==void 0&&y!==void 0?ed(s,z,b,H,y):void 0,[s,z,b,H,y]);return r.jsx(Z0,{layout:"columns",ref:O,model:P,...M})}const Lf=ye.forwardRef(F0),I0=""+new URL("img1-e5DqLNMb.jpg",import.meta.url).href,ey=""+new URL("img10-p_i913P5.jpg",import.meta.url).href,ty=""+new URL("img11-LWo7f-dl.jpg",import.meta.url).href,ay=""+new URL("img12-CSc8YtDh.jpg",import.meta.url).href,ny=""+new URL("img13-CDKYwW_-.jpg",import.meta.url).href,ly=""+new URL("img14-CvMrcraN.jpg",import.meta.url).href,iy=""+new URL("img15-CKKb4n8D.jpg",import.meta.url).href,uy=""+new URL("img16-Bu3aYbRY.jpg",import.meta.url).href,ry=""+new URL("img17-SPC_R0Wq.jpg",import.meta.url).href,oy=""+new URL("img18-D-6Qt2ng.jpg",import.meta.url).href,sy=""+new URL("img19-BASldmW1.jpg",import.meta.url).href,cy=""+new URL("img2-DQp-hnBS.jpg",import.meta.url).href,hy=""+new URL("img20-D7CfWNng.jpg",import.meta.url).href,fy=""+new URL("img3-BNJDY5Xw.jpg",import.meta.url).href,dy=""+new URL("img4-BFtoX9hm.jpg",import.meta.url).href,gy=""+new URL("img5-D1qFD_aP.jpg",import.meta.url).href,my=""+new URL("img6-BAVsx6Ng.jpg",import.meta.url).href,yy=""+new URL("img7-DC7mJ-to.jpg",import.meta.url).href,py=""+new URL("img8-Bfkl8SCi.jpg",import.meta.url).href,vy=""+new URL("img9-DP2hX2Fg.jpg",import.meta.url).href,Eo=[{src:I0,width:1440,height:960},{src:cy,width:1440,height:960},{src:ny,width:1920,height:2560},{src:oy,width:1920,height:2560},{src:fy,width:1440,height:960},{src:ey,width:1920,height:2560},{src:dy,width:1440,height:960},{src:gy,width:1440,height:960},{src:iy,width:1920,height:2560},{src:my,width:1440,height:960},{src:ly,width:1920,height:2560},{src:yy,width:1074,height:706},{src:hy,width:1920,height:2560},{src:py,width:1080,height:698},{src:vy,width:1920,height:2560},{src:ty,width:2560,height:1920},{src:ay,width:1920,height:2560},{src:uy,width:1920,height:2560},{src:ry,width:1920,height:2560},{src:sy,width:1920,height:2560}],by=()=>{const[s,f]=ye.useState(!1),[g,c]=ye.useState(0);function w(H){c(H),f(!0)}function O(){f(!1)}return r.jsx("section",{className:"bg-softwhite py-8",id:"gallery",children:r.jsxs("div",{className:"mx-auto w-full text-center text-balance",children:[r.jsx("p",{className:"font-faculty mb-6 text-4xl font-bold text-gray-900 lg:text-6xl",children:"What Awaits Beyond?"}),r.jsx("p",{className:"font-montserrat mx-auto mb-12 max-w-4xl text-lg text-gray-600",children:"Capture unforgettable moments and create lasting memories as you explore the enchanting landscapes and rich culture of Bhutan with us."}),r.jsxs("div",{className:"relative h-full w-full overflow-hidden",children:[r.jsx("div",{className:"pointer-events-none absolute top-0 left-0 z-10 h-full w-8 bg-gradient-to-r from-white/50 to-transparent"}),r.jsx("div",{className:"pointer-events-none absolute top-0 right-0 z-10 h-full w-8 bg-gradient-to-l from-white/50 to-transparent"}),r.jsx("div",{className:"relative overflow-hidden",children:r.jsxs("div",{className:"animate-gallery flex gap-8",children:[r.jsx("div",{className:"min-w-full",children:r.jsx(Lf,{photos:Eo,spacing:8,columns:H=>H<600?2:H<900?3:4,onClick:({index:H})=>{w(H)}})}),r.jsx("div",{className:"-ml-6 min-w-full",children:r.jsx(Lf,{photos:Eo,spacing:8,columns:H=>H<600?2:H<900?3:4,onClick:({index:H})=>{w(H)}})})]})})]}),s&&r.jsxs("div",{className:"bg-opacity-80 fixed inset-0 z-50 flex items-center justify-center bg-black",onClick:O,children:[r.jsx("img",{src:Eo[g].src,alt:"",className:"max-h-[90vh] max-w-[90vw] rounded shadow-lg",onClick:H=>H.stopPropagation()}),r.jsx("button",{className:"absolute top-6 right-10 text-4xl font-bold text-white",onClick:O,"aria-label":"Close",children:"×"})]})]})})},xy=""+new URL("carousel-image-1-CI92jvfl.jpg",import.meta.url).href,Ty=""+new URL("carousel-image-2-CVvp23Cg.jpg",import.meta.url).href,Dy=""+new URL("carousel-image-3-L2NUT9-f.jpg",import.meta.url).href,Sy=""+new URL("carousel-image-4-SKs9H5NK.jpg",import.meta.url).href,ky=({children:s,autoSlide:f=!1,autoSlideInterval:g=5e3})=>{const[c,w]=ye.useState(0),O=()=>{w(z=>z===0?s.length-1:z-1)},H=()=>{w(z=>z===s.length-1?0:z+1)};return ye.useEffect(()=>{if(!f)return;const z=setInterval(H,g);return()=>clearInterval(z)},[f,g]),r.jsxs("div",{className:"relative w-full overflow-hidden",children:[r.jsx("div",{className:"flex transition-transform duration-500 ease-out",style:{transform:`translateX(-${c*100}%)`},children:s.map((z,b)=>r.jsx("div",{className:"min-w-full",children:z},b))}),r.jsxs("div",{className:"pointer-events-none absolute inset-0 z-30 flex items-center justify-between px-8",children:[r.jsx("button",{onClick:O,className:"pointer-events-auto rounded-full bg-white/80 p-2 text-gray-800 shadow hover:bg-white","aria-label":"Previous Slide",children:r.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",className:"h-6 w-6 cursor-pointer",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",children:r.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M15 19l-7-7 7-7"})})}),r.jsx("button",{onClick:H,className:"pointer-events-auto rounded-full bg-white/80 p-2 text-gray-800 shadow hover:bg-white","aria-label":"Next Slide",children:r.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",className:"h-6 w-6 cursor-pointer",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",children:r.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M9 5l7 7-7 7"})})})]}),r.jsx("div",{className:"absolute right-0 bottom-4 left-0 flex justify-center gap-2",children:s.map((z,b)=>r.jsx("button",{onClick:()=>w(b),className:`h-3 w-3 rounded-full border-2 border-white transition-all duration-200 ${c===b?"scale-150 bg-white shadow":"bg-opacity-50 bg-white"}`,"aria-label":`Go to slide ${b+1}`,style:{transitionProperty:"background, transform, box-shadow"}},b))})]})};var Xn={},Uf;function wy(){if(Uf)return Xn;Uf=1,Object.defineProperty(Xn,"__esModule",{value:!0});var s=Xf(),f=Zl(),g=function(){return g=Object.assign||function(b){for(var y,M=1,P=arguments.length;M<P;M++)for(var U in y=arguments[M])Object.prototype.hasOwnProperty.call(y,U)&&(b[U]=y[U]);return b},g.apply(this,arguments)};function c(b,y){var M,P;switch(y.type){case"TYPE":return g(g({},b),{speed:y.speed,text:(M=y.payload)===null||M===void 0?void 0:M.substring(0,b.text.length+1)});case"DELAY":return g(g({},b),{speed:y.payload});case"DELETE":return g(g({},b),{speed:y.speed,text:(P=y.payload)===null||P===void 0?void 0:P.substring(0,b.text.length-1)});case"COUNT":return g(g({},b),{count:b.count+1});default:return b}}var w=function(b){var y=b.words,M=y===void 0?["Hello World!","This is","a simple Typewriter"]:y,P=b.loop,U=P===void 0?1:P,I=b.typeSpeed,fe=I===void 0?80:I,be=b.deleteSpeed,we=be===void 0?50:be,Re=b.delaySpeed,Ze=Re===void 0?1500:Re,W=b.onLoopDone,te=b.onType,q=b.onDelete,ee=b.onDelay,X=f.useReducer(c,{speed:fe,text:"",count:0}),p=X[0],C=p.speed,j=p.text,J=p.count,Z=X[1],F=f.useRef(0),K=f.useRef(!1),ae=f.useRef(!1),x=f.useRef(!1),A=f.useRef(!1),G=f.useCallback(function(){var ie=J%M.length,h=M[ie];ae.current?(Z({type:"DELETE",payload:h,speed:we}),j===""&&(ae.current=!1,Z({type:"COUNT"}))):(Z({type:"TYPE",payload:h,speed:fe}),x.current=!0,j===h&&(Z({type:"DELAY",payload:Ze}),x.current=!1,A.current=!0,setTimeout(function(){A.current=!1,ae.current=!0},Ze),U>0&&(F.current+=1,F.current/M.length===U&&(A.current=!1,K.current=!0)))),x.current&&te&&te(F.current),ae.current&&q&&q(),A.current&&ee&&ee()},[J,Ze,we,U,fe,M,j,te,q,ee]);return f.useEffect(function(){var ie=setTimeout(G,C);return K.current&&clearTimeout(ie),function(){return clearTimeout(ie)}},[G,C]),f.useEffect(function(){W&&K.current&&W()},[W]),[j,{isType:x.current,isDelay:A.current,isDelete:ae.current,isDone:K.current}]},O="styles-module_blinkingCursor__yugAC",H="styles-module_blinking__9VXRT";(function(b,y){y===void 0&&(y={});var M=y.insertAt;if(typeof document<"u"){var P=document.head||document.getElementsByTagName("head")[0],U=document.createElement("style");U.type="text/css",M==="top"&&P.firstChild?P.insertBefore(U,P.firstChild):P.appendChild(U),U.styleSheet?U.styleSheet.cssText=b:U.appendChild(document.createTextNode(b))}})(".styles-module_blinkingCursor__yugAC{color:inherit;font:inherit;left:3px;line-height:inherit;opacity:1;position:relative;top:0}.styles-module_blinking__9VXRT{animation-duration:.8s;animation-iteration-count:infinite;animation-name:styles-module_blink__rqfaf}@keyframes styles-module_blink__rqfaf{0%{opacity:1}to{opacity:0}}");var z=f.memo(function(b){var y=b.cursorBlinking,M=y===void 0||y,P=b.cursorStyle,U=P===void 0?"|":P,I=b.cursorColor,fe=I===void 0?"inherit":I;return s.jsx("span",g({style:{color:fe},className:"".concat(O," ").concat(M?H:"")},{children:U}))});return Xn.Cursor=z,Xn.Typewriter=function(b){var y=b.words,M=y===void 0?["Hello World!","This is","a simple Typewriter"]:y,P=b.loop,U=P===void 0?1:P,I=b.typeSpeed,fe=I===void 0?80:I,be=b.deleteSpeed,we=be===void 0?50:be,Re=b.delaySpeed,Ze=Re===void 0?1500:Re,W=b.cursor,te=W!==void 0&&W,q=b.cursorStyle,ee=q===void 0?"|":q,X=b.cursorColor,p=X===void 0?"inherit":X,C=b.cursorBlinking,j=C===void 0||C,J=b.onLoopDone,Z=b.onType,F=b.onDelay,K=b.onDelete,ae=w({words:M,loop:U,typeSpeed:fe,deleteSpeed:we,delaySpeed:Ze,onLoopDone:J,onType:Z,onDelay:F,onDelete:K})[0];return s.jsxs(s.Fragment,{children:[s.jsx("span",{children:ae}),te&&s.jsx(z,{cursorStyle:ee,cursorColor:p,cursorBlinking:j})]})},Xn.useTypewriter=w,Xn}var jy=wy();const Ny=[xy,Ty,Dy,Sy],My=()=>r.jsx("section",{className:"flex min-h-screen flex-col items-center justify-center pb-8 text-center",id:"home",children:r.jsxs("div",{className:"relative overflow-hidden",children:[r.jsx(ky,{autoSlide:!0,children:Ny.map((s,f)=>r.jsxs("div",{className:"relative h-screen w-full",children:[r.jsx("img",{src:s,alt:`Slide ${f+1}`,className:"h-full w-full object-cover"}),r.jsx("div",{className:"pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,_rgba(0,0,0,0.1)_30%,_rgba(0,0,0,0.5)_100%)]"})]}))}),r.jsx("div",{className:"absolute inset-0 z-20 flex items-start justify-center px-8 py-32 lg:mr-36 lg:items-center lg:justify-end-safe lg:px-0 lg:py-0",children:r.jsx("div",{className:"flex w-full max-w-6xl flex-col text-white lg:w-auto",children:r.jsxs("div",{className:"font-faculty text-clay mb-8 text-3xl leading-tight font-bold text-balance text-shadow-lg/50 sm:text-4xl md:text-5xl lg:text-6xl",children:[r.jsx("div",{className:"text-5xl sm:text-6xl md:text-7xl lg:text-8xl",children:"Travel Bhutan"}),r.jsxs("span",{children:["The Way, ",r.jsx("br",{}),"It Was Meant To Be – ",r.jsx("br",{})]}),r.jsx("span",{children:r.jsx(jy.Typewriter,{words:["Authentic","Personal","Unforgettable"],loop:0,cursor:!0,cursorStyle:"|",typeSpeed:80,deleteSpeed:50,delaySpeed:1200})})]})})})]})}),Ha=[{title:"Cultural Roots",description:"Immerse in Bhutan's rich heritage",subcategories:[{id:"cultural-roots-1",headline:"3N/4D - The Two Jewels of Bhutan",option:"Option A"},{id:"cultural-roots-2",headline:"3N/4D - The Two Jewels of Bhutan",option:"Option B"},{id:"cultural-roots-3",headline:"3N/4D - The Two Jewels of Bhutan",option:"Option C"},{id:"cultural-roots-4",headline:"4N/5D - Two Valleys, Four Nights",option:"Option A"},{id:"cultural-roots-5",headline:"4N/5D - Two Valleys, Four Nights",option:"Option B"},{id:"cultural-roots-6",headline:"4N/5D - Two Valleys, Four Nights",option:"Option C"},{id:"cultural-roots-7",headline:"6N/7D - Cultural Symphony",option:"Option A"},{id:"cultural-roots-8",headline:"6N/7D - Cultural Symphony",option:"Option B"},{id:"cultural-roots-9",headline:"6N/7D - Cultural Symphony",option:"Option C"},{id:"cultural-roots-10",headline:"7N/8D - Dragon Trail to Phobjikha",option:"Option A"},{id:"cultural-roots-11",headline:"7N/8D - Dragon Trail to Phobjikha",option:"Option B"},{id:"cultural-roots-12",headline:"10N/11D - Valley of Happiness Tour",option:"Option A"},{id:"cultural-roots-13",headline:"10N/11D - Valley of Happiness Tour",option:"Option B"},{id:"cultural-roots-14",headline:"14N/15D - The Great Bhutan Trail",option:"Option A"},{id:"cultural-roots-15",headline:"14N/15D - The Great Bhutan Trail",option:"Option B"},{id:"cultural-roots-16",headline:"21N/22D - Deep Inside Bhutan",option:"NA"},{id:"cultural-roots-17",headline:"30N/31D - The Ultimate Journey",option:"NA"}]},{title:"Adventure",description:"Discover Bhutan's natural beauty",subcategories:[{id:"adventure-1",headline:"4N/5D - Glimpse of Thrill",option:"Option A"},{id:"adventure-2",headline:"4N/5D - Glimpse of Thrill",option:"Option B"},{id:"adventure-3",headline:"7N/8D - Majestic Horizon",option:"Option A"},{id:"adventure-4",headline:"7N/8D - Majestic Horizon",option:"Option B"},{id:"adventure-5",headline:"7N/8D - Majestic Horizon",option:"Option C"},{id:"adventure-6",headline:"10N/11D - Himalaya Vibes/Druk Path Trek",option:"Option A"},{id:"adventure-7",headline:"10N/11D - Himalaya Vibes/Druk Path Trek",option:"Option B"},{id:"adventure-8",headline:"15N/16D - Peak Quest Bhutan",option:"NA"},{id:"adventure-9",headline:"20N/21D - Epic Bhutan",option:"NA"},{id:"adventure-10",headline:"27N/28D - Snowman Trek",option:"NA"}]},{title:"Luxury",description:"Experience opulence and comfort",subcategories:[{id:"luxury-1",headline:"4N/5D - Swift Luxury Journey",option:"NA"},{id:"luxury-2",headline:"6N/7D - The Cool and Luxurious Bhutan Escape",option:"NA"},{id:"luxury-3",headline:"10N/11D - The Grand Bhutan Odyssey",option:"NA"},{id:"luxury-4",headline:"13N/14D - The Grand Bhutan Chronicle",option:"NA"},{id:"luxury-5",headline:"20N/21D - The Eternal Kingdom Expedition",option:"NA"}]},{title:"Challenge",description:"Test your limits",subcategories:[{id:"challenge-1",headline:"5D - Wear Bhutanese Attire, Eat Bhutanese Cuisine",option:"NA"},{id:"challenge-2",headline:"7D - ???",option:"NA"},{id:"challenge-3",headline:"11D - 11 Days Social Service",option:"NA"},{id:"challenge-4",headline:"30D - Learn Bhutanese Etiquette (Driglam Namzha)",option:"NA"},{id:"challenge-5",headline:"20D - Enroll as a Monk",option:"NA"}]},{title:"Festival & Events",description:"Celebrate Bhutanese traditions",subcategories:[{id:"festival-1",headline:"4N/5D - ???",option:"NA"},{id:"festival-2",headline:"5N/6D - ???",option:"NA"},{id:"festival-3",headline:"7N/8D - ???",option:"NA"},{id:"festival-4",headline:"10N/11D - ???",option:"NA"}]},{title:"Surprise",description:"Your itinerary is a mystery",subcategories:[{id:"surprise-1",headline:"Explore Bhutan - The Mystery Tour",option:"NA"}]}],Ay=""+new URL("adventure-f1o_Kvph.jpg",import.meta.url).href,Ey=""+new URL("challenge-Dzpuoo30.jpg",import.meta.url).href,By=""+new URL("cultural-roots-NEFXdMuC.jpg",import.meta.url).href,Oy=""+new URL("festivalAndEvents-CtFG2a4_.jpg",import.meta.url).href,zy=""+new URL("luxury-rUstpfPs.jpg",import.meta.url).href,Cy=""+new URL("surprise-CcEo7NLj.jpg",import.meta.url).href,Ry={"cultural-roots-1":`##Day 1## Transfer to Thimphu (Approx. 5–6 hrs drive)
En route attractions:
1. Sorchen Viewpoint
Enjoy panoramic views of Phuentsholing and Jaigaon (India)
2. Gedu Eight Stupas
Visit eight stupas beautifully constructed by retired Bhutanese army personnel
3. Waterfall in CHHUKHA
Stop by a scenic roadside waterfall for photos and refreshment
Lunch en route at your own expense
Evening:
Check-in at hotel in Thimphu
Rest and relax

##Day 2## Thimphu Sightseeing
1. Memorial Chorten
A stupa located in the heart of Thimphu; popular among locals for circumambulation
2. Buddha Point (Kuensel Phodrang)
Visit the iconic large Buddha statue and enjoy a panoramic view of Thimphu city
3. Simply Bhutan (Living Museum)
Interactive experience with Bhutanese culture: try Ara (local wine), archery, traditional dance, and butter tea.
Lunch at local restaurant
4. Takin Preserve
Home to Bhutan's national animal, the Takin, and other Himalayan wildlife.
Evening:
Return and check-in to the hotel in Thimphu

##Day 3## Explore Paro or Hike to Taktsang
Morning:
Drive to Paro (Approx. 1 hr)
1. Paro National Museum
Explore Bhutan’s history through six floors of artifacts and exhibits
2. Rinpung Dzong
Marvel at the architecture of this majestic fortress-monastery
Lunch at local restaurant
3. Kichu Lhakhang
Visit one of the oldest temples in Bhutan, built in the 7th century
4. Paro Town Market
Leisurely stroll, shopping for souvenirs and enjoying local atmosphere
Evening:
Check-in to hotel in Paro

##Day 4## Return to Phuentsholing
1. Paro Airport Viewpoint
Capture views of one of the most scenic airports in the world
2. Tachog Lhakhang
Visit the riverside temple known for its suspension bridge and beautiful location
Lunch en route
Evening:
Check-in to hotel in Phuentsholing

Next Day: Departure
Transfer to Bagdogra Airport for onward journey.`,"cultural-roots-2":`##Day 1## Transfer to Thimphu
Departure: From Phuentsholing to Thimphu
Lunch: En route (at your own expense)
Visit:
Chukha Dzong
Description: Explore one of Bhutan’s most spectacular fortresses. This peaceful hilltop dzong offers stunning valley views and serves as an authentic introduction to Bhutanese spiritual architecture.
Evening: Hotel check-in
Overnight: Thimphu

##Day 2## Thimphu Sightseeing
Morning Visit:
1. Tango Monastery
Description: A prominent Buddhist university and spiritual site, offering serene views and an immersive cultural experience.
Lunch: Local restaurant (included or at your own arrangement)
Afternoon Visit:
2. Simtokha Dzong
Description: Built in 1629, this is the first fortress constructed by the great Buddhist master Zhabdrung Ngawang Namgyal. It now serves as an institute for language and cultural studies.
Overnight: Thimphu

##Day 3## Hike & Exploration
Visit Options:
Phajoding Monastery
Thuji Dra (Optional short extension from Phajoding)
Dodedra Monastery (Alternative to Phajoding for a more secluded experience)
Description: Enjoy a spiritual hike and explore serene monastic settings with panoramic views of Thimphu valley. These sites offer both cultural richness and natural beauty.
Overnight: Thimphu

##Day 4## Return to Phuentsholing
Activity: Scenic drive back to Phuentsholing
En Route: Optional photo stops
Overnight / End of Services: Phuentsholing`,"cultural-roots-3":`##Day 1## Arrival in Phuentsholing – Scenic Drive to Thimphu
• Meet and greet at Phuentsholing, followed by immigration formalities.
• Begin your cultural drive to Thimphu, the serene capital of Bhutan, passing through winding roads, lush mountains, and cool breezes.
En-route Highlight:
- Aka Zati Lhakhang: A quiet and sacred temple near Gedu, offering blessings and a calm atmosphere for reflection.
Evening: Check into your hotel and unwind after the scenic drive.
Overnight: Thimphu
Meals: Dinner

##Day 2## Spiritual Hikes – Tango, Cheri & Hidden Gems
Morning:
- Hike to Tango Monastery: A monastic university surrounded by nature. The hike takes 45–60 mins and leads you to a peaceful meditation site with beautiful views.
- Hike to Cheri Monastery: Built in 1620 by Zhabdrung, this is one of Bhutan’s oldest spiritual retreats. A calm wooded trail leads to this sacred site used for long-term meditation retreats.
Lunch: Local restaurant or packed picnic-style.
Afternoon:
- Tashigang Goenpa: A quiet temple above Thimphu, known for tranquility, spiritual energy, and panoramic views of the valley.
Overnight: Thimphu
Meals: Breakfast & Dinner

##Day 3## Paro – Culture, Cliffs, and Blessings
- Paro Rinpung Dzong: A fortress of dazzling architecture and spiritual importance, overlooking the Paro river.
- Draktshel Monastery (Draktsay): A hidden cliffside retreat with breathtaking views and a peaceful meditation setting.
- Ugyen Pema Zangdopelri: A serene temple symbolizing Guru Rinpoche’s pure land, adorned with statues and murals.
- Dra Karpo: A sacred white cliff monastery believed to cleanse negative karma, known for strong spiritual vibration.
Evening: Explore Paro town or relax at your hotel.
Overnight: Paro
Meals: Breakfast & Dinner

##Day 4## Departure – Paro to Phuentsholing
• After early breakfast, drive back to Phuentsholing (approx. 6 hours).
• Enjoy scenic tea breaks and farewell views of Bhutan’s mountains.`,"cultural-roots-4":`Location: Phuentsholing
Description: A bustling Bhutanese-Indian border town that serves as the gateway into Bhutan. After arrival, guests will check into the hotel, relax, and prepare for the scenic journey ahead.

##Day 1## Transfer to Thimphu
En Route Sightseeing (with lunch in between):
1. Sorchen Viewpoint: A serene stop offering panoramic views of lush mountains and valleys as you ascend from Phuentsholing.
2. Gedu Eight Stupas: A spiritual landmark near Gedu featuring a row of eight stupas symbolizing peace and prosperity.
3. Waterfall: A picturesque waterfall along the roadside, perfect for a short break and photo opportunity.
Evening: Arrive in Thimphu, Bhutan's capital city nestled in a scenic valley, and check in to your hotel.

##Day 2## Thimphu Sightseeing
1. Memorial Chorten: A prominent Tibetan-style stupa built in memory of the third King, Jigme Dorji Wangchuck. It’s a peaceful place where locals come to pray and spin prayer wheels.
2. Buddha Point (Kuenselphodrang): Home to one of the largest sitting Buddha statues in the world, overlooking Thimphu valley. A perfect place for photography and reflection.
3. Simply Bhutan: A cultural museum offering interactive experiences of traditional Bhutanese life — try archery, taste local wine, and watch traditional dance.
Lunch Break
4. Takin Reserve (Motithang): A wildlife preserve for Bhutan’s national animal — the Takin, a rare goat-antelope that lives only in the Eastern Himalayas.
5. BBS Tower (Sangaygang View Point): Offers stunning views of Thimphu city and its surrounding hills, especially beautiful at sunset.

##Day 3## Explore Paro
Drive to Paro (approx. 1 hour), a charming valley town rich in history and nature.
1. National Museum of Paro (Ta Dzong): Housed in a circular watchtower above Paro Dzong, this museum showcases Bhutan’s cultural heritage, ancient artifacts, and thangka paintings.
2. Paro Rinpung Dzong: An iconic fortress-monastery that exemplifies Bhutanese architecture, set against a dramatic hillside above the Paro River.
Lunch Break
3. Kichu Lhakhang: One of the oldest and most sacred temples in Bhutan, dating back to the 7th century. Believed to be built to subdue a demoness hindering Buddhism.
4. Leisurely Explore the Paro Market: Stroll through Paro town’s market, filled with handicrafts, textiles, souvenirs, and local delicacies.

##Day 4## Hike to Taktsang Monastery (Tiger’s Nest)
Description: A highlight of Bhutan: a hike to the cliffside Taktsang Monastery, perched 900 meters above the Paro valley. Legend says Guru Rinpoche flew here on the back of a tigress to subdue demons. The hike takes approx. 5–6 hours round trip, through pine forests and prayer-flag-lined trails. Optional pony rides available for the first half of the trail.

##Day 5## Return to Phuentsholing
En Route Stops:
1. Airport View Point: Enjoy a bird’s-eye view of Paro International Airport — known for its dramatic landings amidst Himalayan peaks.
2. Tachog Lhakhang: A 15th-century temple founded by the legendary bridge builder Thangtong Gyalpo, famous for its traditional iron chain bridge spanning the river.
Lunch Break
Continue to Phuentsholing and check in to the hotel for a relaxing evening.

Departure Day`,"cultural-roots-5":`Arrival in Phuentsholing
Upon arrival in Phuentsholing, check into your designated hotel.
Take the rest of the day to relax and acclimatize. Prepare for the exciting journey ahead through the heart of Bhutan.

##Day 1## Transfer to Thimphu (via Chhukha)
En Route Stop:
1. Chhukha Dzong: Explore the majestic Chhukha Dzong, perched on a hillside overlooking the river. This architectural marvel serves as a monastic and administrative center, showcasing Bhutan’s traditional dzong architecture.
Lunch (at your own expense) en route.
Evening: Arrive in Thimphu and check into your hotel.
Overnight Stay: Thimphu

##Day 2## Discover Thimphu
1. Tango Monastery: Visit this 13th-century monastery, now a Buddhist university. Nestled amidst forested hills, the site offers serenity and insight into Bhutanese spiritual education.
Lunch: Enjoy a local Bhutanese meal.
2. Simtokha Dzong: Built in 1629 by Zhabdrung Ngawang Namgyal, this was the first dzong in Bhutan and remains a symbol of unification and cultural preservation. Known for intricate carvings and historical significance.
Overnight Stay: Thimphu

##Day 3## Trekking/Monastic Exploration
1. Phajoding / Thuji Dra: Phajoding Monastery is a revered meditation site overlooking Thimphu valley. Offers panoramic views and insight into monastic life.
Overnight Stay: Thimphu

##Day 4## Paro – Cultural & Spiritual Landmarks
Drive to Paro in the morning.
Option 1: Hike to Paro Taktsang (Tiger’s Nest Monastery): A highlight of Bhutan, this sacred site clings to a cliff at 3,120m. The challenging hike is richly rewarded with breathtaking views and a deep spiritual experience.

##Day 5## Return to Phuentsholing
After breakfast, drive back to Phuentsholing. Enjoy the scenic journey through mountain passes and river valleys.
Overnight Stay: Phuentsholing (or departure, depending on your travel plan)

Departure Day`,"cultural-roots-6":`Arrival in Phuentsholing
Upon arrival in Phuentsholing, check into your designated hotel.
Take the rest of the day to relax and acclimatize. Prepare for the exciting journey ahead through the heart of Bhutan.

##Day 1## Phuentsholing to Thimphu – Scenic Drive to Thimphu
• Meet and greet at Phuentsholing, followed by immigration formalities.
• Begin your cultural drive to Thimphu, the serene capital of Bhutan, passing through winding roads, lush mountains, and cool breezes.
En-route highlights:
1. Aka Zati Lhakhang – A quiet and sacred temple near Gedu, offering blessings and a calm atmosphere for reflection.
• On arrival in Thimphu, check into your hotel and unwind after the scenic drive.
Overnight: Thimphu
Meals: Dinner

##Day 2## Spiritual Hikes – Tango, Cheri & Hidden Gems
Morning:
1. Hike to Tango Monastery – A monastic university surrounded by nature. The hike takes 45–60 mins and leads you to a peaceful and active meditation site with beautiful views.
After a short break:
2. Hike to Cheri Monastery – One of the oldest spiritual retreats in Bhutan, built by Zhabdrung in 1620. A calm walk along a wooded path to a sacred place used by monks for long-term retreats.
Lunch: Enjoy lunch at a local restaurant or packed picnic-style.
Post-lunch:
3. Tashigang Goenpa – A quiet temple above Thimphu known for its tranquility, spiritual energy, and panoramic view of the valley. A perfect place to wind down your spiritual day.
Overnight: Thimphu
Meals: Breakfast & Dinner

##Day 3## Paro – Culture, Cliffs, and Blessings
Travel to the beautiful valley of Paro, a place of legends, monasteries, and sacred sites.
Sightseeing highlights:
1. Paro Rinpung Dzong – A fortress of dazzling architecture and spiritual importance, overlooking the Paro river.
2. Draktshel Monastery (Draktsay) – A hidden cliffside retreat with breathtaking views and a peaceful setting for meditation and contemplation.
3. Ugyen Pema Zangdopelri – A serene temple symbolizing Guru Rinpoche’s pure land, adorned with statues and spiritual murals.
4. Dra Karpo – A sacred white cliff monastery believed to cleanse negative karma. Known for its strong spiritual vibration and sacredness among locals.
Evening: Explore Paro town or relax at your hotel.
Overnight: Paro
Meals: Breakfast & Dinner

##Day 4## Paro Taktsang
A highlight of Bhutan: a hike to the cliffside Taktsang Monastery, perched 900 meters above the Paro valley. The hike offers breathtaking views and a spiritual experience.
Optional pony rides available for the first half of the trail.

##Day 5## Departure – Paro to Phuentsholing
• After early breakfast, drive back to Phuentsholing (approx. 6 hours).
• Enjoy scenic tea breaks and farewell views of Bhutan’s mountains.
Overnight/End of Services: Phuentsholing

Departure Day`,"cultural-roots-7":`Arrival in Phuentsholing
Hotel Check-in & Rest: Arrive and settle into your designated hotel. Take the time to relax and get ready for your Bhutan adventure.

##Day 1## Transfer to Thimphu
1. Sorchhen View Point: A scenic stop offering panoramic views of mountains and valleys.
2. Gedu Eight Stupa: A cluster of eight beautiful stupas symbolizing sacred Buddhist elements.
3. Waterfall Stop: A refreshing natural spot to enjoy the beauty of Bhutan's pristine landscape.
Hotel Check-in: Arrive in Thimphu and rest for the day.

##Day 2## Thimphu Sightseeing
Memorial Chorten: A stupa built in memory of Bhutan’s third king, a revered spiritual site.
1. Buddha Point (Kuensel Phodrang): Home to one of the largest sitting Buddha statues in the world.
2. Simply Bhutan: A living museum showcasing Bhutanese culture, lifestyle, and architecture.
3. Takin Reserve Center: A wildlife sanctuary for Bhutan’s national animal – the takin.
4. BBS Tower (Sangaygang Viewpoint): Offers a panoramic view of Thimphu city from above.

##Day 3## Travel to Punakha
1. Dochula Pass: A 3,100m mountain pass with 108 memorial chortens and spectacular Himalayan views.
2. Chimi Lhakhang: The “Fertility Temple” dedicated to Lama Drukpa Kunley, the Divine Madman.
3. Punakha Dzong: Majestic fortress at the confluence of two rivers, rich in history and architecture.
4. Suspension Bridge: One of the longest suspension bridges in Bhutan, offering scenic river views.
Hotel Check-in: Stay overnight in Punakha.

##Day 4## Punakha to Phobjikha
Hotel Check-in: Arrive in the beautiful glacial valley of Phobjikha, winter home to the black-necked cranes.

##Day 5## Phobjikha to Paro
Enjoy the serene beauty of the valley before heading to the historic town of Paro.
Check into the hotel and rest.

##Day 6## Paro Local Sightseeing or Taktsang
1. Paro Museum (Ta Dzong): Former watchtower turned national museum, housing Bhutanese artifacts.
2. Paro Rinpung Dzong: A fortress-monastery showcasing impressive Bhutanese architecture.
3. Kichu Lhakhang: One of the oldest temples in Bhutan, built in the 7th century.
Explore Local Market: A relaxed walk through Paro’s charming streets for souvenirs and local crafts.

##Day 7## Return to Phuentsholing
1. Airport Viewpoint: See Bhutan’s iconic Paro Airport nestled in the mountains.
2. Tachog Lhakhang: A 15th-century temple built by the famous iron bridge builder, Thangtong Gyalpo.
Hotel Check-in: Rest in Phuentsholing before departure.

Next Day: Transfer to Bagdogra – Journey back with memories of a magical Himalayan experience.`,"cultural-roots-8":`Arrival in Phuentsholing
Hotel Check-in & Rest: Arrive and settle into your designated hotel. Take the time to relax and get ready for your Bhutan adventure.

##Day 1## Phuentsholing to Paro
Drive Duration: 5-6 hours
Scenic drive from the border town of Phuentsholing to the serene valley of Paro.
En Route: Enjoy changing landscapes, from subtropical plains to alpine forests.
Overnight: Paro

##Day 2## Paro Local Sightseeing
Highlights:
1. Tiger’s Nest Monastery (Taktsang) or local sightseeing: A moderate hike (2-3 hrs one way) to Bhutan’s most iconic site, perched on a cliff 3,000 ft above the Paro valley.
2. Paro Dzong (Rinpung Dzong): A stunning fortress-monastery that showcases fine Bhutanese architecture.
3. National Museum (Ta Dzong): Houses a fascinating collection of Bhutanese art, textiles, and historical artifacts.
4. Kyichu Lhakhang: One of the oldest and most sacred temples in Bhutan, believed to date back to the 7th century.
Evening: Leisure stroll around Paro town.
Overnight: Paro

##Day 3## Paro to Thimphu | Thimphu Local Sightseeing
Drive Duration: 1.5 hours
Highlights:
1. Buddha Dordenma Statue: One of the largest Buddha statues in the world, offering panoramic views of the Thimphu Valley.
2. National Memorial Chorten: A prominent religious landmark and place of daily worship for locals.
3. Folk Heritage Museum: Offers insight into traditional Bhutanese rural life.
4. Tashichho Dzong: The seat of Bhutan’s government and summer residence of the Je Khenpo (Chief Abbot).
Evening: Explore the Craft Bazaar or visit local cafes.
Overnight: Thimphu

##Day 4## Thimphu to Punakha | Punakha Sightseeing
Drive Duration: 2.5 – 3 hours via Dochula Pass
Highlights:
1. Dochula Pass (3,100m): Stop to admire the 108 chortens and panoramic Himalayan views.
2. Punakha Dzong: Often considered the most beautiful dzong in Bhutan, located at the confluence of Pho Chu and Mo Chu rivers.
3. Suspension Bridge: One of the longest in Bhutan, perfect for short walks and photos.
4. Chimi Lhakhang (Fertility Temple): A monastery dedicated to Lama Drukpa Kunley, known for his unorthodox methods of teaching.
Overnight: Punakha

##Day 5## Punakha to Phobjikha (Gangtey Valley)
Drive Duration: 2.5 – 3 hours
Highlights:
- Scenic Drive: Through forests, rhododendron groves, and small villages.
- Phobjikha Valley: A glacial valley known for its pristine beauty and home to the endangered Black-Necked Cranes (seasonal: Nov–Feb).
- Gangtey Monastery (Gangtey Goempa): An important Nyingma monastery with sweeping views over the valley.
- Nature Trail Walk: A gentle hike through the valley to enjoy its biodiversity and tranquility.
Overnight: Phobjikha

##Day 6## Phobjikha to Thimphu
Drive Duration: 5 – 6 hours
Return journey through scenic terrain back to Thimphu.
En Route Stops: Optional stops for photos or short walks.
Evening: Free time to relax or explore the capital.
Overnight: Thimphu

##Day 7## Thimphu to Phuentsholing
Drive Duration: 5 – 6 hours
Activity: Departure drive to Phuentsholing, descending back to the warmer southern plains.

Next Day: Departure from Phuentsholing.`,"cultural-roots-9":`##Day 1## Phuentsholing to Thimphu – Journey into the Kingdom
Drive Duration: ~6–7 hours (170 km)
Highlights:
- Drive through lush sub-tropical forests and misty hills.
1. Stop at small villages like Tala and Gedu for tea and scenic breaks.
Evening:
2. Light stroll along Wang Chhu River and visit the Bhutan Post Office to make custom stamps.
Overnight: Thimphu (boutique hotel or local guesthouse)

##Day 2## Thimphu – Local Lives and Hidden Corners
Morning:
1. Visit Simply Bhutan Museum to experience traditional rural life.
2. Meet local artisans at Zorig Chusum (Institute of 13 Arts).
Afternoon:
3. Drive to Tango or Cheri Monastery for a gentle 1-hour forest hike. Meditate briefly in one of the monastery’s quiet chambers.
Overnight Stay: Thimphu

##Day 3## Thimphu to Haa Valley via Chuzom – Hidden Valley of Peace
Drive Duration: ~4.5 hours (110 km)
En Route:
1. Cross Chuzom Bridge where the rivers of Paro and Thimphu meet.
2. Stop at Dobji Dzong, a cliffside fortress rarely visited by tourists.
Haa Valley Highlights:
3. Visit Lhakhang Karpo and Lhakhang Nagpo (White & Black Temples).
- Village walk to learn about potato farming and yak herding.
Unique Stay: Traditional farmhouse or homestay with fireplace.
Overnight: Haa Valley

##Day 4## Haa to Paro via Chele La Pass – The Sky High Drive
Drive Duration: ~3 hours (65 km)
Morning:
1. Drive through Chele La Pass (3,988m) – the highest motorable road in Bhutan.
2. Short walk through alpine meadows filled with prayer flags and wildflowers.
Overnight: Paro

##Day 5## Paro – Culture, Cuisine & Connection
Morning:
1. Visit a local farmhouse for a cooking workshop – prepare Hoentay (buckwheat dumplings).
2. Learn how to weave or try Bhutanese calligraphy.
Afternoon:
3. Explore Dzongdrakha Monastery, often called “Mini-Tiger’s Nest” (short hike, fewer tourists).
4. Visit Drukgyel Dzong ruins for a sense of Bhutan’s ancient warrior past.
Evening:
Optional bonfire storytelling with a guide.
Overnight: Paro

##Day 6## Paro – Pilgrimage to Taktsang (Tiger’s Nest)
Morning:
1. Early hike to the iconic Tiger’s Nest Monastery, nestled on a cliff 900m above the valley floor. Visit nearby caves and quiet nooks for reflection.
Afternoon:
2. Rest and recover with a gentle walk along the riverbank.
Evening:
3. Dress in Gho or Kira.
Overnight: Paro

##Day 7## Paro to Phuentsholing – The Farewell Journey
Drive Duration: ~7 hours (180 km)
Morning:
Early breakfast and scenic return drive through the countryside. Stop at small tea stalls for mountain views and farewells.
Evening: Reach Phuentsholing; overnight or onward journey to India.

Next Day: Departure from Phuentsholing.`,"cultural-roots-10":`Phuentsholing (Arrival)
A vibrant border town that blends Indian and Bhutanese cultures, Phuentsholing serves as the gateway to Bhutan. It’s a quiet and clean town ideal for relaxing before starting your journey inland.

##Day 1## Phuentsholing to Thimphu
1. Sorchen View Point – A scenic spot en route to Thimphu offering breathtaking panoramic views of the mountains and valleys.
2. Gedu Eight Stupa – Located near Gedu, this cluster of eight stupas represents the Eight Auspicious Symbols of Buddhism. It's a spiritual and serene stop along the journey.
3. Waterfall – A beautiful roadside waterfall provides a refreshing stop and photo opportunity on the way to Thimphu.
Overnight: Thimphu

##Day 2## Thimphu Sightseeing
1. Memorial Chorten – Built in memory of the third king, Jigme Dorji Wangchuck, this iconic stupa is a place of daily worship for locals.
2. Buddha Point (Kuensel Phodrang) – Home to one of the largest sitting Buddha statues in the world, this site offers panoramic views of Thimphu Valley.
3. Simply Bhutan Museum – An interactive cultural museum showcasing Bhutanese traditions, lifestyle, and heritage through music, crafts, and performances.
4. Takin Preserve (Motithang) – This wildlife reserve is home to Bhutan's national animal, the takin — a unique-looking creature found only in the Eastern Himalayas.
5. BBS Tower (Sangaygang View Point) – A hilltop viewpoint offering sweeping views of Thimphu city and its surrounding forests. Great for photography.
Overnight: Thimphu

##Day 3## Thimphu to Punakha
1. Dochula Pass (3,100m) – Famous for its 108 memorial chortens and panoramic views of the eastern Himalayan ranges on a clear day.
2. Chimi Lhakhang – Also known as the “Fertility Temple,” this monastery is dedicated to Lama Drukpa Kunley and is believed to bless couples seeking children.
3. Punakha Dzong – A majestic fortress located at the confluence of two rivers. It is one of the most beautiful dzongs in Bhutan, rich in history and architecture.
4. Suspension Bridge – One of the longest suspension bridges in Bhutan, offering scenic river and mountain views.
Overnight: Punakha

##Day 4## Punakha to Phobjikha
Phobjikha Valley – A glacial valley renowned for its scenic beauty and as the winter home of the endangered black-necked cranes. The valley offers serene landscapes and traditional rural life.
Overnight: Phobjikha

##Day 5## Phobjikha to Paro
Enjoy the scenic drive through valleys and mountain passes en route to Paro, a tranquil town rich in history and culture.
Overnight: Paro

##Day 6## Paro Local Sightseeing
1. Paro National Museum (Ta Dzong) – Housed in an ancient watchtower, the museum showcases Bhutan’s rich heritage with collections of art, relics, thangkas, and natural history.
2. Rinpung Dzong – A fortress-monastery with impressive architecture, historic murals, and views of the Paro Valley.
3. Kichu Lhakhang – One of Bhutan’s oldest temples, believed to have been built in the 7th century by Tibetan King Songtsen Gampo to subdue a demoness.
4. Paro Market – Wander through traditional shops and stalls selling handicrafts, textiles, and souvenirs — a great way to experience local culture.
Overnight: Paro

##Day 7## Hike to Taktsang Monastery (Tiger’s Nest)
Perched dramatically on a cliff 900 meters above the Paro Valley, this iconic monastery is one of Bhutan’s most sacred sites. The hike is about 5 hours round trip and offers spectacular views and a deeply spiritual experience.
Overnight: Paro

##Day 8## Paro to Phuentsholing
1. Airport View Point – Offers a clear view of Paro International Airport, one of the most challenging airports in the world for pilots due to its mountainous terrain.
2. Tachog Lhakhang – A temple built by the great bridge builder Thangtong Gyalpo. It’s known for its traditional iron chain bridge spanning the Paro River.
Overnight: Phuentsholing

Next Day – Transfer to Bagdogra: After breakfast, proceed towards Bagdogra for your onward journey with beautiful memories of Bhutan.`,"cultural-roots-11":`Phuentsholing
A vibrant border town that blends Indian and Bhutanese cultures, Phuentsholing serves as the gateway to Bhutan. It’s a quiet and clean town ideal for relaxing before starting your journey inland.

##Day 1## Phuentsholing to Haa via Chukha – Offbeat Mountain Roads
Drive through winding mountain roads toward Haa Valley, one of Bhutan’s most remote and untouched regions.
- Scenic picnic lunch at a mountain viewpoint.
- Cross the Chele La Pass (3,988m) — Bhutan’s highest motorable road — for a dramatic view of Mt. Jomolhari.
- Arrive in Haa, a sacred valley with pristine landscapes and strong ancestral traditions.
- Evening bonfire with locals (if weather permits).
Overnight: Haa (homestay or cozy lodge)

##Day 2## Explore Haa – Hidden Mysticism
- Morning hike to Katsho Goemba, a peaceful monastery with panoramic views.
- Visit Lhakhang Karpo and Lhakhang Nagpo – the White and Black temples symbolizing good and evil.
- Try local Hoentay dumplings and taste Haa’s butter tea.
- Learn archery with locals or take a short village walk to meet artisans.
Overnight: Haa

##Day 3## Haa to Paro – Forests, Passes & Temples
- Drive back across Chele La Pass into Paro Valley.
- En route, take a short forest walk at the pass to spot alpine flowers or yaks.
In Paro:
  1. Visit Dzongdrakha Monastery, often called “Mini Tiger’s Nest.”
  2. Explore the National Museum inside Ta Dzong.
- Optional: Try traditional Bhutanese dress and take photos at Paro Dzong.
Overnight: Paro

##Day 4## Paro – Wellness Day
- Visit Dra Karpo, a spiritual cliffside site said to have been blessed by Guru Rinpoche.
- Lunch at a farmhouse with local organic food.
- Afternoon hot stone bath session in a rural home.
Overnight: Paro

##Day 5## Paro to Thimphu – Culture & Modern Bhutan
Drive to Thimphu, Bhutan’s dynamic capital.
- Visit Gagyel Lhundrup Weaving Centre to see traditional loom work.
- Royal Textile Academy.
- Post Office to make your own Bhutanese stamp!
- Enjoy an artisan coffee café or a local craft beer tasting.
- Sunset walk to the Wangditse Ruins Hike (1.5 hr round trip).
Overnight: Thimphu

##Day 6## Thimphu to Punakha – The Valley of Bliss
- Stop at Dochula Pass and walk through the 108 chortens.
- Short hike to Chimi Lhakhang, the famous fertility temple.
Arrive in Punakha and explore:
- The magnificent Punakha Dzong.
- Optional: Paddle-rafting in the calm Mo Chhu River.
Overnight: Punakha

##Day 7## Punakha to Paro – Monks, Mask Dances & Farm Life
- Early drive back to Paro.
  1. Visit Lampelri Recreational Park to enjoy nature and refresh.
- Stop in Thimphu for lunch.
Back in Paro:
  2. Traditional arts school (if available).
  3. Engage in a short cooking workshop at a farmhouse.
- Farewell cultural dinner with masked dance performance (on request).
Overnight: Paro

##Day 8## Departure from Paro
- Transfer to Paro International Airport for departure.
- End of a peaceful, soulful, and rare Bhutan experience.`,"cultural-roots-12":`Phuentsholing
- Stay at a designated hotel.
- Relax and prepare for the journey ahead.

##Day 1## Transfer to Thimphu (via scenic route)
En Route Attractions:
1. Sorchen View Point – Panoramic stop with sweeping mountain and valley views.
2. Gedu Eight Stupas – Serene site with eight white stupas symbolizing peace and harmony.
3. Waterfall Stop – Natural waterfall for photos and refreshment.
Evening: Check-in to hotel in Thimphu.

##Day 2## Thimphu Local Sightseeing
1. Memorial Chorten – Tibetan-style stupa built in memory of the 3rd King.
2. Buddha Point (Kuensel Phodrang) – Massive Buddha Dordenma statue with valley views.
3. Simply Bhutan – Living museum showcasing traditional Bhutanese life, attire, and culture. Lunch included.
4. Takin Reserve – Home to Bhutan’s national animal, the Takin.
5. BBS Tower (Sangaygang) – Hilltop viewpoint offering panoramic city views.

##Day 3## Hike to Phajoding or Visit Tango Monastery
Option 1: Phajoding Hike – Monastery above Thimphu with panoramic views.
Option 2: Tango Monastery – 13th-century Buddhist site amidst forested hills.
Lunch
6. Simtokha Dzong – Oldest Dzong in Bhutan, now a cultural and language center.

##Day 4## Transfer to Punakha
1. Dochula Pass – 108 stupas and Himalayan panoramic views. Lunch included.
2. Chimi Lhakhang – Fertility Temple with spiritual blessings.
3. Punakha Dzong – Architectural marvel at confluence of two rivers.
4. Suspension Bridge – Scenic long suspension bridge.
Evening: Check-in to hotel in Punakha.

##Day 5## Punakha to Phobjikha
- Scenic drive to Phobjikha Valley, winter home of Black-necked cranes.
- Evening: Check-in to hotel and relax.

##Day 6## Phobjikha to Bumthang
- Long scenic journey through central Bhutan’s mountain passes and valleys.

##Day 7## Bumthang Sightseeing
1. Koenchosum Lhakhang – Peaceful temple with spiritual energy.
2. Jambay Lhakhang – 7th-century historic temple. Lunch included.
3. Tamshing Lhakhang – Monastery with ancient murals.
4. Mebar Tsho (Burning Lake) – Sacred site with revered relics.

##Day 8## Bumthang to Wangdue
- Full-day scenic drive through central and western Bhutan, reaching Wangdue.

##Day 9## Wangdue Local Sightseeing and move to Paro
1. Wangduephodrang Dzong – Historic fortress overlooking Punatsangchhu River.
- Overnight stay in Paro.

##Day 10## Paro Local Sightseeing
1. Paro National Museum (Ta Dzong) – Cultural artifacts in former watchtower.
2. Paro Rinpung Dzong – Majestic fortress-monastery.
Lunch included.
3. Kichu Lhakhang – One of Bhutan’s oldest temples.
4. Paro Market – Explore handicrafts, textiles, and souvenirs.

##Day 11## Return to Phuentsholing
1. Paro Airport Viewpoint – Dramatic mountain landings.
2. Tachog Lhakhang – Riverside temple accessed via iron chain bridge. Lunch included.
Evening: Check-in to hotel at Phuentsholing.`,"cultural-roots-13":`##Day 1## Phuentsholing to Thimphu – Gateway to the Capital
- Altitude Gain: 293m to 2334m
- Drive: 6–7 hours
- Scenic drive through sub-tropical forests, waterfalls, and mountain roads.
- Thimphu: Relax after arrival.
- Overnight: Thimphu

##Day 2## Thimphu Sightseeing – Culture and Tradition
- Buddha Dordenma: Large sitting Buddha statue overlooking Thimphu valley.
- Memorial Chorten: Spiritual monument for local circumambulations.
- Takin Reserve: Home to Bhutan’s national animal.
- School of Arts and Crafts (Zorig Chusum): Students learning 13 traditional arts.
- Explore local markets and handicraft shops.
- Overnight: Thimphu

##Day 3## Thimphu to Punakha – Over the Mountain Pass
- Altitude: ~1200m
- Drive: ~3 hrs over Dochula Pass (3140m) with Himalayan views.
- Chimi Lhakhang (Fertility Temple).
- Punakha Dzong: Fortress at the confluence of two rivers.
- Overnight: Punakha

##Day 4## Punakha Exploration – Valley of Bliss
- Hike to Khamsum Yulley Namgyal Chorten: Panoramic valley views.
- Optional white-water rafting on Mo Chhu River.
- Walk across Punakha’s longest suspension bridge.
- Overnight: Punakha

##Day 5## Punakha to Phobjikha – Into the Glacial Valley
- Altitude: 2900m
- Drive: 3–4 hrs
- Visit Gangtey Monastery (Nyingma tradition).
- Walk the Gangtey Nature Trail.
- Overnight: Phobjikha

##Day 6## Phobjikha to Bumthang – Bhutan’s Spiritual Core
- Altitude: 2600m
- Drive: ~6–7 hrs via Trongsa, Pele La, and Yotong La passes.
- Visit Trongsa Dzong: Largest fortress in Bhutan.
- Arrive in Bumthang (Jakar).
- Overnight: Bumthang

##Day 7## Bumthang Sightseeing – Temples and Sacred Sites
- Jambay Lhakhang: 7th-century temple.
- Kurjey Lhakhang: Meditation site of Guru Rinpoche.
- Tamshing Lhakhang: Ancient murals and Nyingma teachings.
- Explore local cheese and honey farms.
- Overnight: Bumthang

##Day 8## Bumthang to Paro – Return to the West
- Drive: ~8–10 hrs or domestic flight (~30 mins).
- Arrive in Paro and relax.
- Overnight: Paro

##Day 9## Paro Sightseeing – Dzongs, Temples & Culture
- Rinpung Dzong: Architectural fortress.
- Ta Dzong: National Museum.
- Kyichu Lhakhang: Ancient sacred temple.
- Optional traditional hot stone bath.
- Overnight: Paro

##Day 10## Hike to Taktsang (Tiger’s Nest) – Bhutan’s Crown Jewel
- Hike to Taktsang Monastery (900m cliff).
- Sacred site visited by Guru Rinpoche.
- Overnight: Paro

##Day 11## Departure from Paro
- Transfer to Paro International Airport for onward journey.`,"cultural-roots-14":`##Day 1## Transfer to Thimphu (via Sorchen, Gedu)
- Sorchen Viewpoint: Panoramic mountain and valley views.
- Gedu Eight Stupas: Spiritual protection and harmony.
- Waterfall Stop: Natural cascade en route.
- Evening: Check-in to hotel in Thimphu.

##Day 2## Thimphu Sightseeing
- Memorial Chorten: Stupa built in memory of the Third King.
- Buddha Point (Kuenselphodrang): Large sitting Buddha statue.
- Simply Bhutan: Interactive cultural museum.
- Takin Reserve: Wildlife reserve for Bhutan's national animal.
- BBS Tower (Sangaygang): Panoramic Thimphu valley views.

##Day 3## Tango & Simtokha
- Tango Monastery: 13th-century monastic school.
- Simtokha Dzong: Oldest dzong in Bhutan with intricate architecture.

##Day 4## Phajoding Hike
- Scenic uphill hike to ancient monastery with panoramic views.

##Day 5## Thimphu to Punakha
- Dochula Pass: 108 chortens and Himalayan views.
- Chimi Lhakhang: Fertility temple linked to Lama Drukpa Kunley.

##Day 6## Punakha Sightseeing
- Wolakha Nunnery: Peaceful mountain monastery.
- Punakha Dzong: Fortress at confluence of two rivers.
- Suspension Bridge: Long bridge over Po Chhu River.
- Khamsum Yulley Namgyal Chorten: Hilltop chorten with stunning architecture.

##Day 7## Transfer to Phobjikha
- Serene glacial valley and winter home of black-necked cranes.

##Day 8## Phobjikha Sightseeing
- Gangtey Monastery: Historic Nyingma monastery.
- Gangtey Nature Trail: Gentle hike through valley and villages.
- Crane Information Centre: Education on black-necked cranes and conservation.

##Day 9## Transfer to Trongsa
- Trongsa Dzong: Largest dzong in Bhutan, ridge-top location.

##Day 10## Transfer to Bumthang
- Scenic drive through central Bhutan.

##Day 11## Bumthang Sightseeing
- Koenchosum Lhakhang: Ancient spiritual temple.
- Jambay Lhakhang: 7th-century historic temple.
- Tamshing Lhakhang: Known for traditional Buddhist murals.
- Mebar Tsho (Burning Lake): Sacred site linked to Pema Lingpa visions.

##Day 12## Transfer to Thimphu
- Scenic drive back to the capital.

##Day 13## Paro Sightseeing
- Paro National Museum (Ta Dzong): Cultural and historical artifacts.
- Rinpung Dzong: Fortress-monastery and active monastic center.
- Kichu Lhakhang: One of Bhutan’s oldest temples.
- Paro Market: Explore handicrafts, textiles, and souvenirs.

##Day 14## Hike to Taktsang
- Taktsang (Tiger’s Nest Monastery): Iconic cliffside monastery and spiritual site of Guru Rinpoche.

##Day 15## Return to Phuentsholing
- Airport View Point: View Paro airport.
- Tachog Lhakhang: Riverside temple by Thangtong Gyalpo.`,"cultural-roots-15":`##Day 1## Phuentsholing to Thimphu
- Scenic drive from Phuentsholing to Thimphu.
- Sorchen Viewpoint: Panoramic mountain views.
- Gedu Eight Stupas: Sacred monuments symbolizing peace.
- Waterfall Stop: Natural cascade for a refreshing break.
- Evening: Check-in to hotel in Thimphu.

##Day 2## Thimphu Cultural Tour
- Memorial Chorten: Revere stupa with daily local rituals.
- Buddha Dordenma (Buddha Point): Colossal golden Buddha overlooking the valley.
- Simply Bhutan Museum: Interactive display of traditional arts and lifestyles.
- Takin Reserve: Forested reserve for Bhutan’s national animal.
- Sangaygang (BBS Tower): Hilltop viewpoint over Thimphu.

##Day 3## Monasteries & Dzongs
- Tango Monastery Hike: Forested trail to monastic university.
- Lunch by riverside.
- Simtokha Dzong: Oldest dzong with historic carvings and teachings.

##Day 4## Phajoding Hike
- Trek through pine forest to Phajoding Monastery above Thimphu.

##Day 5## Drive to Punakha
- Dochula Pass (3,100m): 108 chortens with Himalayan vistas.
- Chimi Lhakhang: Fertility temple linked to Divine Madman.
- Evening: Check-in to Punakha hotel.

##Day 6## Discover Punakha
- Wolakha Nunnery: Quiet spiritual haven.
- Punakha Dzong: Riverside fortress.
- Suspension Bridge: Long footbridge over Pho Chhu River.
- Khamsum Yulley Chorten: Hilltop temple with scenic hike.

##Day 7## Drive to Phobjikha Valley
- Scenic glacial valley home to black-necked cranes.
- Evening: Hotel stay and relaxation.

##Day 8## Explore Phobjikha
- Gangtey Monastery: Nyingma monastery with valley views.
- Gangtey Nature Trail: Gentle hike through forests and villages.
- Crane Information Centre: Learn about migratory cranes and conservation.

##Day 9## Phobjikha to Bumthang via Trongsa
- Trongsa Dzong: Royal ancestral fortress.
- Drive through mountain passes to Bumthang.

##Day 10## Bumthang Sightseeing
- Koenchosum Lhakhang: Peaceful spiritual temple.
- Jambay Lhakhang: Historic temple from 7th century.
- Tamshing Lhakhang: Monastery with preserved murals and relics.
- Mebar Tsho (Burning Lake): Sacred river site.

##Day 11## Tang Valley Excursion
- Tang Village: Picturesque traditional valley.
- Nunnery: Tranquil hilltop retreat.
- Ogyen Choling Museum: Preserved manor house showcasing local aristocratic life.

##Day 12## Return to Paro
- Scenic drive westward through villages and mountain passes.
- Evening: Check-in to Paro hotel.

##Day 13## Paro Sightseeing
- Ta Dzong (National Museum): Exhibits on Bhutanese history.
- Rinpung Dzong: Fortress overlooking Paro River.
- Kichu Lhakhang: 7th-century sacred temple.
- Paro Market: Explore handicrafts, textiles, and local produce.

##Day 14## Hike to Taktsang Monastery
- Tiger’s Nest (Taktsang): Cliffside monastery 900m above valley.
- Evening: Return to Paro hotel.

##Day 15## Return to Phuentsholing
- Airport View Point: Dramatic airport views.
- Tachog Lhakhang: 15th-century riverside temple.
- Check-in to Phuentsholing hotel.
- Next Day: Transfer to Bagdogra for departure.`,"cultural-roots-16":`Phuentsholing
- Check-in at hotel.
- Relax and prepare for journey.

##Day 1## Phuentsholing to Thimphu (via Scenic Stops)
- Sorchen Viewpoint: Panoramic mountain views.
- Gedu Eight Stupa: Peaceful site symbolizing Buddha’s teachings.
- Waterfall: Refreshing natural stop.
- Evening: Check-in at Thimphu hotel.

##Day 2## Thimphu Sightseeing
- Memorial Chorten: Spiritual landmark honoring 3rd king.
- Buddha Point (Kuensel Phodrang): Giant Buddha statue overlooking valley.
- Simply Bhutan Museum: Interactive display of Bhutanese culture.
- Takin Reserve Center: Home to Bhutan’s national animal.
- BBS Tower (Sangaygang): Panoramic viewpoint above Thimphu.

##Day 3## Hike & Heritage
- Tango Monastery: Forest trail to sacred monastic site.
- Lunch.
- Simtokha Dzong: Oldest fortress-monastery in Bhutan.

##Day 4## Phajoding Hike
- Scenic uphill hike to hilltop monastery with valley views.

##Day 5## Thimphu to Punakha
- Dochula Pass: 108 chortens with Himalayan views.
- Lunch.
- Chimi Lhakhang: Fertility temple of the Divine Madman.
- Check-in at Punakha hotel.

##Day 6## Punakha Local Sightseeing
- Wolakha Nunnery: Serene retreat.
- Punakha Dzong: Majestic riverside fortress.
- Suspension Bridge: Footbridge over Pho Chhu River.
- Lunch.
- Khamsum Yulley Namgyal Chorten: Hilltop temple.

##Day 7## Drive to Phobjikha Valley
- Scenic drive to glacial valley.
- Check-in at Phobjikha hotel.

##Day 8## Phobjikha Valley Exploration
- Gangtey Monastery: Spiritual hub.
- Gangtey Nature Trail: Easy valley hike.
- Lunch.
- Crane Information Centre: Learn about black-necked cranes.

##Day 9## Phobjikha to Zhemgang
- Travel through remote central Bhutan, scenic landscapes.

##Day 10## Zhemgang Sightseeing
- Trong Village: Traditional rural life.
- Buli Village: Preserved local culture.

##Day 11## Zhemgang via Trongsa to Bumthang
- Drive through scenic valleys and cultural stops.

##Day 12## Bumthang Local Sightseeing
- Koenchosum Lhakhang: Sacred 7th-century temple.
- Jambay Lhakhang: Historic temple.
- Lunch.
- Tamshing Lhakhang: Spiritual center with ancient murals.

##Day 13## Tang Valley Exploration
- Tang Valley: Remote spiritual and cultural valley.
- Mebar Tsho (Burning Lake): Sacred pilgrimage site.
- Nunnery: Female monastic center.
- Ogyen Choling Museum: Heritage museum in noble mansion.

##Day 14## Bumthang to Mongar
- Scenic drive over mountain passes into eastern Bhutan.

##Day 15## Mongar Sightseeing
- Mongar Dzong: Traditional-modern fortress.
- Drametse Monastery: Birthplace of Bhutanese mask dance.

##Day 16## Mongar to Trongsa
- Drive westward through valleys and ridges.

##Day 17## Trongsa to Thimphu
- Scenic return journey to capital.

##Day 18## Thimphu to Haa
- Chele La Pass: Bhutan’s highest motorable pass with Himalayan vistas.
- Overnight in Haa Valley.

##Day 19## Haa Valley Exploration
- Lhakhang Karpo & Nagpo: White & Black twin temples.
- Lunch.
- Leisurely exploration of valley.

##Day 20## Paro Local Sightseeing
- Paro Museum (Ta Dzong): Bhutanese heritage and art.
- Rinpung Dzong: Historic fortress.
- Lunch.
- Kyichu Lhakhang: Ancient 7th-century temple.
- Paro Market: Local crafts and souvenirs.

##Day 21## Hike to Taktsang (Tiger’s Nest)
- Iconic cliffside monastery, spiritual highlight.

##Day 22## Return to Phuentsholing
- Airport Viewpoint: Panoramic valley view.
- Tachog Lhakhang: Riverside temple via iron bridge.
- Lunch.
- Check-in at Phuentsholing hotel.
- Next Day: Transfer to Bagdogra for departure.`,"cultural-roots-17":`Phuentsholing
- Check-in at designated hotel.
- Relax and prepare for journey.

##Day 1## Phuentsholing to Thimphu
- Sorchen Viewpoint: Scenic valley view en route.
- Gedu Eight Stupas: Spiritual structures with symbolic significance.
- Waterfall: Refreshing natural stopover.
- Check-in at Thimphu hotel.

##Day 2## Thimphu Sightseeing
- Memorial Chorten: Built in memory of 3rd King.
- Buddha Point: Giant Buddha statue overlooking Thimphu.
- Simply Bhutan: Interactive cultural museum.
- Takin Reserve: Home of Bhutan’s national animal.
- BBS Tower (Sangaygang): Panoramic city view.

##Day 3## Tango & Simtokha Dzong
- Tango Monastery: Historic monastic university via short hike.
- Simtokha Dzong: Oldest dzong in Bhutan.

##Day 4## Phajoding Hike
- Peaceful hilltop monastery with panoramic views.

##Day 5## Thimphu to Haa
- Chelela Pass: Bhutan’s highest motorable pass with Himalayan vistas.

##Day 6## Haa Valley Local Sightseeing
- Lhakhang Karpo & Narpo: White & Black temples.

##Day 7## Paro Local Sightseeing
- Paro Museum (Ta Dzong): Former watchtower turned national museum.
- Paro Rinpung Dzong: Fortress-monastery.
- Kichu Lhakhang: Ancient temple.
- Paro Market: Leisurely exploration.

##Day 8## Taktsang Hike
- Taktsang Monastery (Tiger’s Nest): Iconic cliffside monastery.

##Day 9## Paro to Punakha
- Dochula Pass: 108 memorial stupas with Himalayan views.
- Chimi Lhakhang: Fertility temple.

##Day 10## Punakha Local Sightseeing
- Wolakha Nunnery: Peaceful spiritual retreat.
- Punakha Dzong: Majestic riverside fortress.
- Suspension Bridge: Over Pho Chhu river.
- Khamsum Yulley Chorten: Hilltop stupa.

##Day 11## Punakha to Phobjikha
- Scenic drive to glacial valley.
- Check-in at hotel.

##Day 12## Phobjikha Valley
- Gangtey Monastery: Seat of Pema Lingpa’s lineage.
- Gangtey Nature Trail: Easy hike.
- Crane Center: Black-necked crane information.

##Day 13## Phobjikha to Zhemgang
- Long scenic drive through remote countryside.

##Day 14## Zhemgang Sightseeing
- Trong Heritage: Cultural exploration.
- Buli Tsho: Sacred lake.

##Day 15## Zhemgang to Bumthang via Trongsa
- Stop at Trongsa Dzong: Largest dzong in Bhutan.

##Day 16## Bumthang Sightseeing
- Koenchosum Lhakhang: Sacred temple.
- Jambay Lhakhang: Historic temple.
- Tamshing Lhakhang: Spiritual center with murals.
- Mebar Tsho (Burning Lake): Sacred site.

##Day 17## Tang Valley Excursion
- Tang Valley: Remote spiritual and cultural valley.
- Mebar Tsho: Sacred pilgrimage site.
- Nunnery: Female monastic center.
- Ogyen Choling Museum: Heritage museum.

##Day 18## Bumthang to Mongar via Sengor
- Cross mountain passes and diverse landscapes.

##Day 19## Mongar Sightseeing
- Mongar Dzong: Modern-traditional fortress.
- Drametse Monastery: Sacred mask dances.

##Day 20## Mongar to Lhuntse
- Visit Lhuntse Dzong and Khoma Valley.

##Day 21## Lhuntse to Trashigang

##Day 22## Trashigang Sightseeing
- Yonphula: Highland area.
- Yonphula Goenpa: Hilltop monastery.
- Kanglung: University town.
- Trashigang Dzong.

##Day 23## Trashigang Sightseeing
- Rangshikhar
- Ranjung

##Days 24–28## Merak-Sakteng Trek
- Day 24: Trashigang to Merak
- Day 25: Merak to Mika Tseng (5–6 hrs)
- Day 26: Mika Tseng to Sakteng
- Day 27: Sakteng to Joenkhar Tseng
- Day 28: Joenkhar Tseng to Trashiyangtse

##Day 29## Trashiyangtse Sightseeing
- Chorten Kora
- Gom Kora
- Bumdeling

##Day 30## Flight: Yonphula to Paro

##Day 31## Return to Phuentsholing
- Airport View: Scenic look at Paro Valley.
- Tachog Lhakhang: 15th-century temple with chain bridge.
- Check-in at hotel.
- Next Day: Transfer to Bagdogra.`,"adventure-1":`##Day 1## Transfer to Thimphu – Gateway to the Mountains
- Travel: Drive from Phuentsholing to Thimphu (6–7 hrs).
- Explore: Settle into Thimphu, surrounded by forested hills and crisp mountain air.
- Evening Walk: Centenary Farmers Market or gentle riverside walk along Wang Chhu.
- Adventure Tip: Acclimatize today—Thimphu is at ~2,300m.

##Day 2## Dochula Pass – Trashigang Goenpa Hike & Camp
- Dochula Pass (3,100m): Panoramic eastern Himalaya views and 108 chortens.
- Trashigang Goenpa: Serene monastic retreat above Thimphu.
- Hike: Trashigang Goenpa to Simtokha Dzong (~3–4 hrs) through dense forests and pine-scented ridge.
- Adventure Tip: Offers solitude, forest immersion, and spiritual tranquility.

##Day 3## Cultural Thimphu with Nature Walks
- Buddha Dordenma: Giant statue with sweeping valley views.
- Motithang Takin Preserve: Short nature walk to see Bhutan’s national animal.
- Wangditse Hike: Light trail (~1.5 hrs) through oak forests to ancient monastery.

##Day 4## Phajoding & Thuji Dra Overnight Hike
- Hike to Phajoding Monastery (~3–4 hrs, moderate, 3,700m).
- Optional: Push further to Thuji Dra (~2 hrs), cliffside hermitage.
- Adventure Tip: One of Bhutan's best spiritual hikes with dramatic mountain landscapes.

##Day 5## Transfer to Phuentsholing
- Early morning descent from Phajoding to Thimphu.
- Drive to Phuentsholing via lush sub-tropical forests and river valleys.
- Stop: Chukha Viewpoints or waterfalls.
- Adventure Tip: Watch for monkeys, waterfalls, and diverse forest zones during descent.`,"adventure-2":`##Day 1## Arrival & Transfer to Thimphu
- Drive from Phuentsholing to Thimphu (6–7 hrs).
- Evening Ride: Light cycling to Changlimithang.

##Day 2## Cycling Around Thimphu
- Morning Ride: Buddha Point to Changangkha Lhakhang via Motithang (scenic downhill with cultural stops).
- Evening Ride: Leisure ride in Changjuel Park or riverside, ideal to relax and mingle with locals.

##Day 3## Thimphu Viewpoints Ride
- Morning Ride: Uphill cycle to Sangaygang (BBS Tower) – steep climb with panoramic views of Thimphu and Takin Preserve.
- Afternoon Ride: Downhill to Tashichho Dzong viewpoint (optional evening walk around Dzong exterior).

##Day 4## Half-Day Ride
- Morning Ride: Cycle to Tango Monastery Base (~14 km one way, moderate to challenging).
- Optional Hike: From base to monastery (~45 min steep hike).
- Afternoon: Free time for city market or cafes.

##Day 5## Transfer to Phuentsholing
- Early morning drive back to Phuentsholing.

🚴‍♂️ Cycling Notes: Suitable for intermediate cyclists with uphill endurance; vehicle support recommended; best seasons Spring (Mar–May) or Autumn (Sep–Nov).`,"adventure-3":`##Day 1## Thimphu – Cycle to Buddha Point
- Buddha Dordenma (Buddha Point): 51-meter bronze statue overlooking Thimphu Valley with panoramic views and serene atmosphere.

##Day 2## Phajoding Hike (Thimphu)
- Phajoding Monastery: Historic 13th-century monastery at ~3,600m; 4–5 hour round-trip hike through pine forests with valley views.

##Day 3## Thimphu to Punakha
- Dochula Pass (3,100m): 108 memorial chortens with Himalayan panoramas.
- Khamsum Yulley Namgyal Chorten: Hilltop temple reached via 45-min uphill hike through rice fields.
- Rafting: Adventure on Pho Chhu or calmer ride on Mo Chhu river, past stunning landscapes and dzongs.

##Day 4## Punakha to Phobjikha Valley
- Punakha Dzong: 'Palace of Great Happiness' at confluence of Pho & Mo Chhu rivers.
- Phobjikha Valley: Glacial valley at 3,000m, winter home of black-necked cranes, serene landscapes.

##Day 5## Phobjikha – Gangtey Hike & Campfire
- Gangtey Monastery: 17th-century Nyingma monastery with valley views.
- Gangtey Nature Trail: 2–3 hour gentle hike through forests, farmlands, and villages.
- Campfire Experience: Evening under stars with local music, stories, and hospitality.

##Day 6## Return to Thimphu
- Scenic drive through mountain passes and valleys; optional leisure stops in Thimphu.

##Day 7## Paro Sightseeing (Thimphu to Paro)
- Tachog Lhakhang & Iron Bridge: Riverside temple reached via iron chain bridge.
- Deykarpo Temple (Day Karpo): Peaceful, lesser-visited sacred site.
- Kyichu Lhakhang: One of Bhutan’s oldest temples, built in 7th century, housing ancient relics.

##Day 8## Transfer to Phuentsholing
- Return journey to Phuentsholing, marking the end of the Bhutanese mountain journey and transition to Indian plains.`,"adventure-4":`##Day 1## Transfer to Thimphu (Cycle)
- Buddha Point (Kuenselphodrang): One of the largest Buddha statues in the world with panoramic Thimphu Valley views.
- Evening Cycle: Changyuel Park via Children’s Park, scenic riverside ride for a gentle introduction to Thimphu.

##Day 2## Jele Dzong Camping, Paro
- Jele Dzong: Ancient fortress atop a ridge with sweeping Paro Valley views; peaceful campsite amidst rhododendron forests, popular start of Druk Path trek.

##Day 3## Return to Paro
- Leisurely descent through alpine woods back to Paro; free time to explore the town.

##Day 4## Paro – Bumdra Trek (Day 1)
- Trek from Sangchoekor Monastery through pine forests and yak pastures to Bumdra Monastery.
- Overnight camping near Bumdra with Himalayan vistas.

##Day 5## Bumdra to Taktsang (Day 2)
- Descend along the ridge to Taktsang (Tiger’s Nest Monastery), explore the sacred site, then hike down to Paro valley.

##Day 6## Phajoding Hike & Camp
- Phajoding Monastery: Spiritual retreat above Thimphu with panoramic views; camping near the monastic complex.

##Day 7## Return to Thimphu
- Descend from Phajoding to Thimphu; evening free for leisure or exploration.

##Day 8## Transfer to Phuentsholing
- Scenic drive from alpine to subtropical forests, arriving at Bhutan’s southern gateway town.`,"adventure-5":`##Day 1## Phuentsholing to Thimphu
- Scenic drive through winding mountain roads via Gedu and Chukha to Thimphu.

##Day 2## Thimphu Hikes
- Buddha Point to Changangkha Hike: 3.3 km, ~1.5 hrs, easy; trail through Kuensel Phodrang Park with valley views and giant Buddha Dordenma.
- Wangditse Hike: Starts near Sangaygang (BBS Tower), passes prayer flags and pine/rhododendron forests to Wangditse Monastery with views of Tashichho Dzong and city.
- Evening: Drive to Paro.

##Day 3## Paro – Bumdra Trek (Day 1)
- Trek from Sangchoekor Monastery through pine forests and yak pastures to Bumdra Monastery.
- Overnight camping near Bumdra with Himalayan vistas.

##Day 4## Bumdra to Taktsang (Day 2)
- Descend along the ridge to Taktsang (Tiger’s Nest Monastery), explore, then hike down to Paro valley.

##Day 5## Paro to Punakha
- Drive over Dochula Pass (3,100m) with 108 stupas and Himalayan views.
- Visit Chimi Lhakhang, the fertility temple of the Divine Madman.

##Day 6## Punakha Exploration
- Khamsum Yulley Namgyal Hike: Short hike through rice fields to hilltop with valley views.
- Punakha Dzong: Visit the picturesque fortress at the confluence of two rivers.

##Day 7## Punakha to Thimphu
- Stop at Lamperi Botanical Garden.
- Trashigang Goenpa Hike: Secluded temple hike on forested ridge with panoramic views and peaceful surroundings.

##Day 8## Thimphu to Phuentsholing
- Scenic drive back to Phuentsholing, concluding the journey.`,"adventure-6":`##Day 1## Transfer to Paro
- Arrive in Paro, check in and relax in the picturesque valley town.

##Day 2## Paro Local Sightseeing
- Visit Paro Rinpung Dzong, Kyichu Lhakhang, and the National Museum in Ta Dzong.

##Day 3## Ta Dzong to Jela Dzong (Trek Begins)
- Trek through pine forests to Jela Dzong, a hilltop temple with panoramic views of Paro Valley.

##Day 4## Jela Dzong to Tsokam
- Trek through alpine forests and meadows, camp at Tsokam amidst nature.

##Day 5## Tsokam to Bjimilangtso
- Trek across scenic ridges to Bjimilangtso Lake, a sacred high-altitude lake.

##Day 6## Bjimilangtso to Simkotra Tso
- Climb through dwarf rhododendron forests to reach Simkotra Tso, a tranquil crystal-clear lake.

##Day 7## Simkotra Tso to Phajoding
- Trek past small lakes to Phajoding, home to ancient monasteries and meditation retreats with valley views.

##Day 8## Phajoding to Thimphu (Trek Ends)
- Descend to Thimphu, check into a hotel.

##Day 9## Thimphu Free Day
- Rest or optional exploration of markets, cafes, or cultural centers.

##Day 10## Thimphu Local Sightseeing
- Visit Memorial Chorten, Buddha Dordenma Statue, Folk Heritage Museum, and Tashichho Dzong.

##Day 11## Departure
- Transfer to onward journey.`,"adventure-7":`##Day 1## Transfer to Thimphu
- Arrive in Bhutan and drive to Thimphu, the capital city nestled in a scenic valley with cultural landmarks and mountain views.

##Day 2## Thimphu
- Dodedra Hike: Peaceful forest hike to Dodedra Monastery, offering valley views and a serene spiritual atmosphere.

##Day 3## Thimphu
- Tango & Cheri Hike: Explore two of Bhutan’s oldest monasteries via pine forest trails and a wooden bridge.

##Day 4## Thimphu to Punakha
- Lungchutse Hike: Scenic drive via Dochula Pass with a panoramic hike offering 360° Himalayan views.

##Day 5## Punakha to Phobjikha
- Visit Punakha Dzong before heading to Phobjikha Valley, known for its glacial floor and seasonal black-necked cranes.

##Day 6## Phobjikha
- Nature Hike & Exploration: Walk nature trails through forests and villages, spotting wildlife and enjoying the peaceful landscape.

##Day 7## Phobjikha to Thimphu
- Return to Thimphu with mountain and valley views; evening at leisure.

##Day 8## Thimphu to Paro
- Drive to Paro, a picturesque valley town with sacred sites; rest and explore.

##Day 9## Paro
- Taktsang (Tiger’s Nest) Hike: Iconic cliffside monastery with spiritual and scenic highlights.

##Day 10## Paro
- Chumphu Ney Hike: Full-day hike to the sacred Dorji Phamo (Vajravarahi) statue.

##Day 11## Return Home
- Depart from Paro, taking memories of Bhutan’s natural beauty and spirituality.`,"adventure-8":`##Day 1## Arrival in Paro
- Arrive in Paro, visit Paro Dzong and the National Museum, and stroll around the town.
- Highlights: Traditional architecture, Paro River views.

##Day 2## Day Trip to Chelela Pass
- Drive to Chelela Pass (3,988m), Bhutan’s highest motorable pass.
- Highlights: Himalayan views, short ridge hikes, possible yak sightings.

##Day 3## Hike to Paro Taktsang (Tiger’s Nest)
- Iconic cliffside monastery perched above the valley.
- Highlights: Sacred site, moderate hike with panoramic views.

##Day 4## Paro to Punakha via Dochula Pass
- Drive to Punakha, stopping at Dochula Pass (3,100m) for Himalayan vistas and 108 chortens.
- Highlights: Khamsum Yulley Namgyal Chorten hike, rafting on Mo Chhu.

##Day 5## Punakha to Gasa Tsachu (Hot Springs)
- Drive north to Gasa and soak in natural hot springs.
- Highlights: Peaceful retreat, medicinal waters.

##Day 6## Explore Gasa
- Visit Gasa Dzong and explore nearby villages or nature trails.
- Highlights: Remote landscapes, traditional life.

##Day 7## Gasa to Punakha
- Return to Punakha; optional visit to Chimi Lhakhang.
- Highlights: Scenic drive, cultural insight.

##Day 8## Punakha to Wangdue
- Short drive to Wangdue; visit Wangdue Phodrang Dzong or nearby villages.
- Highlights: Riverside views, quiet local experience.

##Day 9## Wangdue to Phobjikha Valley
- Drive to Phobjikha, home of black-necked cranes.
- Highlights: Gangtey Monastery, nature trails.

##Day 10## Phobjikha to Trongsa
- Drive east through mountain roads to Trongsa.
- Highlights: Panoramic stops, Trongsa Dzong.

##Day 11## Explore Trongsa
- Visit Trongsa Dzong and Ta Dzong museum.
- Highlights: Central Bhutan’s political heritage.

##Day 12## Trongsa to Bumthang
- Scenic drive to Bumthang via Yotong La Pass.
- Highlights: Temples en route, spiritual heartland.

##Day 13## Explore Bumthang
- Visit Jambay Lhakhang, Kurje Lhakhang, and local weavers.
- Highlights: Sacred sites, serene valley walks.

##Day 14## Bumthang to Wangdue
- Return westward through scenic mountains.
- Highlights: Mountain passes, village stops.

##Day 15## Wangdue to Thimphu
- Drive to Thimphu; explore city highlights.
- Highlights: Memorial Chorten, Buddha Dordenma, Tashichho Dzong.

##Day 16## Departure
- Drive to Paro for departure.
- End of journey.`,"adventure-9":`##Day 1## Transfer to Thimphu
- Arrive in Thimphu, Bhutan’s modern capital nestled in a scenic valley.
- Explore monasteries, markets, and local culture.

##Day 2## Thimphu Hikes
- Tango Monastery: Serene monastic university on a wooded hill, accessible by gentle hike.
- Cheri Monastery Hike: Short hike to a 17th-century monastery surrounded by forest.

##Day 3## Thimphu
- Phajoding Camp: High-altitude campsite near ancient temples with panoramic valley views.

##Day 4## Thimphu Descend
- Descend from Phajoding and rest in Thimphu.
- Leisure time to explore cafes and crafts.

##Day 5## Thimphu to Haa
- Haa Valley: Secluded alpine valley with traditional homes and spiritual ambiance.

##Day 6## Haa
- Lhakhang Karpo & Narpo: The “White” and “Black” temples symbolizing spiritual duality.
- Chelela to Haa Hike: Scenic descent from Chelela Pass into Haa Valley.

##Day 7## Haa to Paro
- Dra Karpo: Sacred cliffside site associated with Guru Rinpoche.
- Jela Dzong: Historic fortress-temple along the Druk Path.

##Day 8## Paro
- Taktsang (Tiger’s Nest Monastery): Iconic cliffside monastery and pilgrimage site.

##Day 9## Paro to Punakha
- Drive through scenic landscapes, crossing Dochula Pass with Himalayan vistas and 108 chortens.

##Day 10## Punakha
- Chubu Tsachu (Hot Spring): Natural therapeutic hot spring near Mo Chhu river.

##Day 11## Chubu Tsachu to Punakha
- Return from hot spring, relax or explore Punakha riverside.

##Day 12## Punakha Local Sightseeing
- Punakha Dzong: Majestic fortress at the confluence of two rivers.
- Suspension Bridge: One of Bhutan’s longest bridges offering scenic walks.

##Day 13## Punakha to Phobjikha
- Phobjikha Valley: Glacial valley and winter home of endangered black-necked cranes.

##Day 14## Phobjikha
- Nature walks, visit Gangtey Monastery, crane spotting, and local village immersion.

##Day 15## Phobjikha to Trongsa
- Drive through central Bhutan’s rolling hills to Trongsa.

##Day 16## Trongsa
- Longtey Hike: Scenic trail through bamboo forests and rhododendrons; bird and yak spotting.

##Day 17## Trongsa to Bumthang
- Drive to Bumthang, Bhutan’s cultural heartland with sacred sites and valleys.

##Day 18## Bumthang Sightseeing
- Koenchosum Lhakhang: Ancient temple with revered statue.
- Jambay Lhakhang: One of 108 ancient temples built by King Songtsen Gampo.
- Jakar Dzong: Fortress overlooking Chamkhar Valley.

##Day 19## Bumthang to Trongsa
- Scenic return through mountain passes and forested valleys.

##Day 20## Trongsa to Thimphu
- Long drive back to the capital, passing villages, rivers, and mountain viewpoints.

##Day 21## Return Day
- Depart from Bhutan, concluding the journey of sacred sites, nature, and cultural immersion.`,"adventure-10":`##Day 1## Arrival in Paro (2,280 m)
- Visit Paro Rinpung Dzong and National Museum.
- Stroll around Paro town and enjoy traditional architecture.

##Day 2## Acclimatization Hike to Tiger’s Nest (3,120 m)
- Hike to Taktsang Monastery (Tiger’s Nest) for iconic cliffside views and altitude acclimatization.

##Day 3## Paro – Drive to Shana, Trek Begins (2,800 m)
- Start from Drukgyel Dzong ruins.
- Trek through forests along Pa Chu river to Shana campsite near farmland.

##Day 4## Shana – Soi Thangthangkha (3,610 m)
- Trek through pine and oak forests to Thangthangkha meadow with first views of Mt. Jomolhari (7,326 m).

##Day 5## Soi Thangthangkha – Jangothang (4,080 m)
- Enter Jangothang Valley, home to yak herders.
- Camp at the foot of Mt. Jomolhari.

##Day 6## Rest & Acclimatization at Jangothang
- Optional day hikes to Tsho Phu lakes or base of Jichu Drake (6,989 m).

##Day 7## Jangothang – Lingshi (4,010 m)
- Cross Nyile La Pass (4,870 m) for panoramic views.
- Descend to Lingshi valley, home to Lingshi Dzong.

##Day 8## Lingshi – Chebisa (3,880 m)
- Trek through yak pastures to Chebisa village with small waterfall.

##Day 9## Chebisa – Shomuthang (4,230 m)
- Cross Gobu La Pass (4,440 m) into wild alpine terrain.
- Reach Shomuthang valley with dwarf rhododendrons.

##Day 10## Shomuthang – Robluthang (4,160 m)
- Cross Jhari La (4,750 m) and descend to Robluthang.

##Day 11## Robluthang – Limithang (4,140 m)
- Trek over Sinche La (5,005 m) to Limithang glacial valley.

##Day 12## Limithang – Laya (3,850 m)
- Descend to Laya, a highland village of the Layap people.

##Day 13## Rest Day in Laya
- Explore village, meet locals, and rest.

##Day 14## Laya – Rhoduphu (4,160 m)
- Gradual climb through forests and yak herding areas to Rhoduphu meadow.

##Day 15## Rhoduphu – Narethang (4,900 m)
- Cross Tsemo La Pass (4,900 m) with views of Mt. Masang Gang (7,194 m).

##Day 16## Narethang – Tarina (3,970 m)
- Cross Karakachu La (5,150 m) and descend to Tarina Valley.

##Day 17## Tarina – Woche (3,910 m)
- Gentle trek through bamboo forests and remote villages.

##Day 18## Woche – Lhedi (3,700 m)
- Cross Keche La (4,650 m) and descend to Lhedi glacial valley.

##Day 19## Lhedi – Thanza (4,000 m)
- Trek past cliffs and stupas to Thanza, cultural heart of Lunana.

##Day 20## Rest Day in Thanza
- Optional hike to Table Mountain viewpoints or explore village.

##Day 21## Thanza – Danji (4,230 m)
- Easy short trek to Danji.

##Day 22## Danji – Tshorim (5,120 m)
- Climb to high camp near lakes.
- Cross Jaze La (5,150 m) with views of Gangkhar Puensum.

##Day 23## Tshorim – Gangkhar Puensum Base Camp (4,970 m)
- High alpine trek past sacred lakes, camp beneath Gangkhar Puensum (7,570 m).

##Day 24## Base Camp – Geshe Woma (4,200 m)
- Descend gradually through alpine wilderness to Geshe Woma.

##Day 25## Geshe Woma – Warathang (4,000 m)
- Cross Saka La (4,800 m) to Warathang ridge camp.

##Day 26## Warathang – Dur Tshachu (3,590 m)
- Cross Julila Pass (4,400 m) and descend to Dur Tshachu hot springs.

##Day 27## Dur Tshachu – Tshochenchen – Drive to Bumthang
- Trek through forests and yak camps.
- Drive to Jakar (Bumthang).

##Day 28## Fly or Drive to Paro / Departure
- Optional visit to Kurjey Lhakhang or Jambay Lhakhang.
- Depart from Bumthang or fly back to Paro.`,"luxury-1":`##Day 1## Phuentsholing ➝ Thimphu
- Immigration and meet private guide/driver.
- Check-in at luxury hotel (Taj Tashi Thimphu or Six Senses Thimphu).
- Afternoon visit to Memorial Chorten and Craft Bazaar.

##Day 2## Thimphu Highlights
- Experience monk-led choreography at Tashichho Dzong.
- Visit National Folk Heritage Museum and Royal Textile Academy.
- Evening hot-stone spa and wellness experience.

##Day 3## Thimphu ➝ Paro
- Excursion to Dochula Pass.
- Explore Paro Rinpung Dzong, Kyichu Lhakhang, and Ta Dzong Museum.
- Overnight stay at Uma Paro or Amankora Paro.

##Day 4## Tiger’s Nest Retreat
- Early guided trek to Taktsang Monastery with plateau lunch.
- Afternoon healing spa and Himalayan views at lodge.

##Day 5## Departure via Phuentsholing
- Morning at leisure.
- Private transfer back across the border.`,"luxury-2":`##Day 1## Welcome to the Kingdom – Phuentsholing ➝ Thimphu
- Arrival at Bhutan Gate, Phuentsholing. VIP immigration and meet private guide/driver.
- Scenic drive through mountain landscapes, terraced hills, and pine forests.
- Check-in at luxury hotel (Six Senses Thimphu or Pemako).
- Evening at leisure with Bhutanese welcome dinner and herbal tea.

##Day 2## Stories, Simplicity & Spirituality – Thimphu Highlights
- Visit Buddha Dordenma, the world’s largest seating Buddha.
- Stroll at Memorial Chorten and observe locals’ morning devotion.
- Explore Simply Bhutan Museum: archery, traditional attire, and butter tea experience.
- Visit Zilukha Nunnery (Thangtong Dewachen) to witness chanting nuns.
- End the day with a traditional hot-stone bath and spa session.

##Day 3## Scenic Drive – Thimphu ➝ Punakha (via Dochula Pass)
- Stop at Dochula Pass (3,100m) with 108 chortens.
- Visit a local fertility temple.
- Check-in at Six Senses Punakha.
- Visit Punakha Dzong at the confluence of two rivers.
- Optional: Walk across Bhutan’s longest suspension bridge.

##Day 4## Living Like a Local – Punakha Experiences
- Hike to Khamsum Yulley Namgyal Chorten.
- Farmhouse lunch with a local family and private archery session.
- Evening spa, sunset drink, and mindful dinner.

##Day 5## Back to Paro – Valley of Legends
- Drive to Paro with scenic breaks and stop at Tamchog Lhakhang (15th-century iron bridge).
- Riverside tea break.
- Check-in at Uma Paro or Amankora Paro.
- Visit Rinpung Dzong and Ta Dzong (National Museum).
- Evening cultural show or traditional Bhutanese dress-up session.

##Day 6## The Ultimate Climb – Tiger’s Nest Monastery (Taktsang)
- Early guided hike to Taktsang Monastery, perched 900m above valley floor.
- Panoramic picnic lunch mid-hike.
- Return for hot-stone therapy, meditation, or relaxation.

##Day 7## Departure – Paro ➝ Phuentsholing or Airport Drop
- Breakfast and check-out.
- Drive back to Phuentsholing or transfer to Paro International Airport.`,"luxury-3":`##Day 1## Arrival – Phuentsholing ➝ Thimphu | Gateway to the Kingdom
- VIP welcome at Bhutan Gate, meet personal guide and chauffeur.
- Scenic 6-hour drive through valleys and misty forests.
- Check-in at Six Senses Thimphu or PEMAKO.
- Herbal tea ritual and gourmet welcome dinner.

##Day 2## Thimphu – Culture in Comfort & Monastic Peace
- Sunrise offering at Buddha Dordenma.
- Visit Memorial Chorten.
- Interactive cultural experience at Simply Bhutan: traditional dress, music, and archery.
- Drive to Zilukha Nunnery to observe chanting nuns.
- Afternoon wellness: Bhutanese hot-stone bath, massage, or forest walk.
- Dinner with valley views and Bhutanese organic wine.

##Day 3## Thimphu ➝ Punakha – Mountain Passes & Palace Views
- Drive via Dochula Pass (3,100m) with photo stops at 108 chortens.
- Walk to Chimi Lhakhang (Fertility Temple).
- Check-in at Six Senses Punakha.
- Visit Punakha Dzong and walk across the longest suspension bridge.
- Private riverside candle-lit dinner.

##Day 4## Punakha ➝ Gangtey (Phobjikha Valley) – Glacial Grace
- Drive through alpine forests to Phobjikha Valley.
- Check-in at Gangtey Lodge.
- Optional sunset meditation or wine tasting.

##Day 5## Gangtey – Nature’s Sanctuary & Private Blessings
- Visit Gangtey Monastery.
- Scenic valley floor walk guided by a naturalist.
- Visit hilltop nunnery with possible personal blessing.
- Afternoon leisure: Bhutanese cooking class, herbal soak, or reading retreat.
- Evening storytelling with multi-course dinner.

##Day 6## Gangtey ➝ Bumthang – Road to the Spiritual Core
- Scenic drive to Bumthang, stopping at Chendebji Chorten and Trongsa Dzong.
- Check-in at Amankora Bumthang or luxury river lodge.
- Private fire ceremony or Bhutanese spa ritual.

##Day 7## Bumthang – Temples of Timeless Light
- Private temple tour: Jambay Lhakhang, Kurjey Lhakhang, Tamshing Lhakhang.
- Optional visit to weaving workshop.
- Evening wellness treatments, hot cider, and fireside dinner.

##Day 8## Tang Valley – Hidden Treasures of Bumthang
- Full-day excursion to Tang Valley.
- Visit Ugyen Choling Palace Museum.
- Offer butter lamp at Mebar Tsho (Burning Lake).
- Visit Pema Tekchok Choling Nunnery.
- Gourmet picnic lunch in nature.
- Return for final indulgent dinner in Bumthang.

##Day 9## Bumthang ➝ Paro – Sky High Arrival
- Domestic flight to Paro.
- Check-in at Six Senses Paro or COMO Uma Paro.
- Visit Kyichu Lhakhang.
- Optional meditation session or cultural show at lodge.

##Day 10## Paro – Ascend to the Tiger’s Nest
- Early morning hike to Taktsang Monastery (Tiger’s Nest).
- Tea and panoramic views at viewpoint café.
- Luxury picnic lunch or spa treatment post-hike.
- Farewell cultural dinner with signature keepsake gift.

##Day 11## Departure – Paro ➝ Phuentsholing / Airport
- Breakfast and private transfer to Phuentsholing or Paro Airport for departure.`,"luxury-4":`##Day 1## Phuentsholing ➝ Thimphu – Entering the Hidden Kingdom
- VIP welcome at Bhutan Gate with prayer scarf greeting.
- Scenic drive through misty hills and waterfalls.
- Check-in at Six Senses Thimphu or Taj Tashi.
- Evening herbal tea and welcome dinner.

##Day 2## Thimphu – Where Culture Breathes and Spirits Rest
- Visit Buddha Dordenma.
- Explore Memorial Chorten.
- Interactive cultural experience at Simply Bhutan: traditional robes, archery, butter tea.
- Visit Zilukha Nunnery.
- Hot-stone bath and dinner under Himalayan stars.

##Day 3## Thimphu ➝ Punakha – Across the Pass of Prayers
- Drive via Dochula Pass (108 stupas).
- Walk to Chimi Lhakhang (Fertility Temple).
- Check-in at Six Senses Punakha.
- Visit Punakha Dzong and suspension bridge.
- Riverside dinner at sunset.

##Day 4## Punakha – The Village Soul
- Hike to Khamsum Yulley Namgyal Chorten.
- Farmhouse lunch and walk through terraced fields.
- Spa session or hot-stone soak.

##Day 5## Punakha ➝ Gangtey (Phobjikha Valley) – Into the Valley of the Cranes
- Drive to Phobjikha Valley.
- Check-in at Gangtey Tent Resort.
- Visit Gangtey Monastery.
- Evening wine by bonfire.

##Day 6## Gangtey – Stillness Speaks
- Walk Gangtey Nature Trail.
- Visit hilltop nunnery for personal blessing.
- Afternoon tea, journaling, or relaxation.
- Gourmet Bhutanese dinner by firelight.

##Day 7## Gangtey ➝ Trongsa ➝ Bumthang – The Journey Within
- Drive to Bumthang via Chendebji Chorten and Trongsa Dzong.
- Check-in at Amankora Bumthang or riverside retreat.

##Day 8## Bumthang – Whispers of the Ancients
- Visit Kurjey Lhakhang, Jambay Lhakhang, and Tamshing Lhakhang.
- Optional wellness massage or hot-stone bath.

##Day 9## Tang Valley – Treasures of the Hidden Path
- Full-day excursion to Tang Valley.
- Visit Ugyen Choling Palace Museum.
- Offer butter lamp at Mebar Tsho (Burning Lake).
- Visit Pema Tekchok Choling Nunnery.
- Picnic lunch in nature.
- Return for dinner in Bumthang.

##Day 10## Bumthang ➝ Paro – Wings Over Mountains
- Scenic domestic flight to Paro.
- Check-in at Six Senses Paro or COMO Uma Paro.
- Visit Kyichu Lhakhang.

##Day 11## Paro – Skies of the Divine
- Private helicopter ride over Paro and Mount Jomolhari.
- Picnic in nature or spa retreat.
- Evening hot-stone bath.

##Day 12## Paro – The Tiger’s Nest Pilgrimage
- Hike to Taktsang Monastery (Tiger’s Nest).
- Champagne lunch and rest.
- Farewell dinner with live storytelling and gift.

##Day 13## Paro – A Day to Feel & Be
- Optional activities: meditate with monks, explore hidden temples, shop, or relax.
- Lodge stay.

##Day 14## Departure – A Gentle Goodbye
- Breakfast and private transfer to Phuentsholing or Paro Airport.`,"luxury-5":`##Day 1## Phuentsholing ➝ Thimphu – Entering the Hidden Kingdom
- VIP meet-and-greet at Bhutan Gate and smooth immigration.
- Scenic drive through lush hills and waterfalls.
- Check-in at Six Senses Thimphu or Taj Tashi.
- Sunset drinks and welcome dinner with Druk FlightMode guide.

##Day 2## Thimphu – Culture & Calm
- Visit Buddha Dordenma, Memorial Chorten, and Simply Bhutan Museum.
- Explore Zilukha Nunnery.
- Optional: traditional art school or archery experience.
- Evening hot-stone bath and fireside storytelling.

##Day 3## Thimphu ➝ Punakha – Through the Clouds
- Cross Dochula Pass (108 chortens & Himalayan views).
- Visit Chimi Lhakhang (Fertility Temple).
- Explore Punakha Dzong and longest suspension bridge.
- Check-in at Six Senses Punakha.

##Day 4## Punakha ➝ Phobjikha (Gangtey)
- Drive to Phobjikha Valley.
- Visit Gangtey Monastery and nature trail.
- Check-in at Gangtey Tent Resort.
- Evening bonfire, wine, and reflection.

##Day 5## Phobjikha ➝ Zhemgang (via Chendebji & Trongsa)
- Stop at Chendebji Chorten.
- Explore Trongsa Dzong and Heritage Village.
- Check-in at Zhemgang eco-retreat.
- Evening walk through village and forest trails.

##Day 6## Zhemgang – Excursion to Buli Tsho
- Drive and hike to sacred Buli Tsho lake.
- Traditional picnic lunch.
- Return for rest and storytelling under stars.

##Day 7## Zhemgang ➝ Bumthang
- Scenic drive through Trongsa to Bumthang.
- Check-in at Amankora Bumthang or riverside lodge.
- Light temple walk or evening at leisure.

##Day 8## Bumthang – Sacred Temples
- Visit Kurjey Lhakhang, Jambay Lhakhang, Tamshing Goemba.
- Optional weaving studio or cheese tasting.
- Hot-stone bath in the evening.

##Day 9## Tang Valley Excursion
- Day trip to Tang Valley: Ugyen Choling Museum, Burning Lake, Pema Tekchok Choling Nunnery.
- Rustic luxury picnic.
- Return for spa, fire, and wine.

##Day 10## Bumthang – Rest or Optional Hike
- Optional hike to Tharpaling Monastery or wellness day.
- Evening blessing ceremony with monks (on request).

##Day 11## Bumthang ➝ Mongar
- Scenic drive through Thrumshingla National Park.
- Stops for forest walks, waterfalls, viewpoints.
- Check-in at deluxe heritage-style retreat in Mongar.
- Light stroll around Mongar town.

##Day 12## Mongar ➝ Drametse ➝ Zhongar Dzong ➝ Lhuentse
- Visit Drametse Monastery.
- Explore Zhongar Dzong ruins.
- Drive to Lhuentse; overnight at mountain-view lodge.

##Day 13## Lhuentse – Khoma Weavers & Takila
- Morning visit to Khoma silk-weaving village.
- Drive to Takila to see Guru Nangsi Zilnon statue.
- Optional village blessing or monk interaction.
- Evening fireside storytelling.

##Day 14## Lhuentse ➝ Trashigang
- Drive to Trashigang.
- Check-in at high-end guesthouse or boutique lodge.
- Visit Trashigang Dzong and local markets.

##Day 15## Trashigang – Rangjung & Rural East
- Visit Rangjung Monastery and surrounding villages.
- Evening by the river or optional nunnery visit.

##Day 16## Trashigang ➝ Trashi Yangtse – Chorten Kora
- Visit sacred Chorten Kora.
- Walk with pilgrims, receive blessings.
- Optional woodcraft and paper workshop visit.
- Overnight in Yangtse or return to Trashigang.

##Day 17## Merak & Sakteng Excursion
- Day trip to Merak-Sakteng region.
- Observe Brokpa nomads, yak herding, highland culture.
- Lunch at local Brokpa home.
- Return to Trashigang for overnight.

##Day 18## Trashigang ➝ Yonphula ➝ Paro (Flight)
- Transfer to Yonphula airport.
- Domestic flight to Paro.
- Check-in at Six Senses Paro or COMO Uma Paro.
- Light temple visit or spa session.

##Day 19## Paro – Helicopter Ride & Kyichu Blessings
- Private helicopter tour over Paro, Taktsang, and Mount Jomolhari.
- Optional picnic in alpine meadow.
- Visit Kyichu Lhakhang.
- Optional hot-stone bath and massage.

##Day 20## Paro – Tiger’s Nest Final Pilgrimage
- Hike to Taktsang Monastery (Tiger’s Nest).
- Tea break at viewpoint and quiet reflection.
- Farewell lunch and cultural performance.

##Day 21## Departure – Paro ➝ Phuentsholing or International Airport
- Private transfer to Paro Airport or drive to Phuentsholing.
- Depart with memories, gifts, and stories from Bhutan.`,"challenge-1":"NA","challenge-2":"NA","challenge-3":"NA","challenge-4":"NA","challenge-5":"NA","festival-1":"NA","festival-2":"NA","festival-3":"NA","festival-4":"NA","surprise-1":"surprise"},Hy=()=>{const{closeModal:s,selectedTitle:f,selectedItinerary:g,isSelectPackageMode:c,fullTitle:w,setFullTitle:O}=su(),[H,z]=ye.useState(null),[b,y]=ye.useState(null),[M,P]=ye.useState(null),[U,I]=ye.useState(!1),be=b?Ry[b]:null,we=()=>{const W=Ha.flatMap(te=>te.subcategories).find(te=>te.id===b);return W?W.option&&W.option!=="NA"?`${W.headline} – ${W.option}`:W.headline:"Not selected"};function Re(W){var J;W.preventDefault();const te="97517400369",ee=`Hello, I would like to book a trip!

Package: ${we()}`,X=encodeURIComponent(ee),C=/Android|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i.test(navigator.userAgent)?`https://wa.me/${te}?text=${X}`:`https://web.whatsapp.com/send?phone=${te}&text=${X}`,j=window.open(C,"_blank");if(!j||j.closed||typeof j.closed>"u")try{window.location.href=C}catch{(J=navigator.clipboard)==null||J.writeText(ee).then(()=>{alert("Popup blocked. Message copied to clipboard. Paste it into WhatsApp.")})}}ye.useEffect(()=>(document.body.style.overflow="hidden",()=>{document.body.style.overflow="auto"}),[]),ye.useEffect(()=>{if(g){y(g);const te=Ha.find(q=>q.subcategories.some(ee=>ee.id===g));if(te){f||z(te.title);const q=te.subcategories.find(ee=>ee.id===g);q&&P(q.headline)}f&&z(f);return}if(f){z(f);const te=Ha.find(q=>q.title===f);if(te){const q=Object.values(te.subcategories.reduce((ee,X)=>(ee[X.headline]||(ee[X.headline]={headline:X.headline,options:[]}),X.option&&X.option!=="NA"?ee[X.headline].options.push(X):ee[X.headline].options.push({...X,option:null}),ee),{}));if(q.length>0){const ee=q[0],X=ee.options.find(p=>p&&p.option==="Option A")||ee.options.find(p=>p);X&&y(X.id),P(ee.headline)}}return}const W=Ha[0];if(W){const te=Object.values(W.subcategories.reduce((q,ee)=>(q[ee.headline]||(q[ee.headline]={headline:ee.headline,options:[]}),ee.option&&ee.option!=="NA"?q[ee.headline].options.push(ee):q[ee.headline].options.push({...ee,option:null}),q),{}));if(te.length>0){const q=te[0],ee=q.options.find(X=>X&&X.option==="Option A")||q.options.find(X=>X);ee&&y(ee.id),z(W.title),P(q.headline)}}},[f,g,Ha]);const Ze=W=>{z(H===W?null:W),H!==W&&P(null)};return r.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-2 backdrop-blur-sm sm:px-4",onClick:s,children:r.jsxs("div",{className:"relative flex h-[90vh] w-[95vw] max-w-7xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-gray-200 transition-all duration-300 lg:h-[85vh] lg:flex-row",onClick:W=>W.stopPropagation(),children:[r.jsx("button",{className:"absolute top-2 right-3 rounded-full bg-gray-100 p-2 text-gray-500 transition hover:bg-gray-200 hover:text-gray-700 sm:top-3 sm:right-6",onClick:s,"aria-label":"Close",children:"✕"}),r.jsxs("button",{"aria-label":"Open navigation",className:"absolute top-2 left-3 flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-md bg-gray-100 text-gray-600 shadow-sm transition hover:bg-gray-200 hover:text-gray-800 focus:outline-none lg:hidden",onClick:()=>I(!0),children:[r.jsx("span",{className:"block h-0.5 w-6 rounded bg-current"}),r.jsx("span",{className:"block h-0.5 w-6 rounded bg-current"}),r.jsx("span",{className:"block h-0.5 w-6 rounded bg-current"})]}),U&&r.jsx("div",{onClick:()=>I(!1),className:"absolute inset-0 z-30 bg-black/30 backdrop-blur-sm lg:hidden","aria-hidden":"true"}),r.jsxs("aside",{className:`fixed top-0 left-0 z-40 h-full w-72 -translate-x-full overflow-y-auto scroll-smooth border-r border-gray-100 bg-gradient-to-b from-gray-50 to-white p-5 shadow-xl transition-transform duration-300 ease-out lg:static lg:h-auto lg:w-1/3 lg:translate-x-0 lg:border-b-0 lg:shadow-none ${U?"translate-x-0":""}`,children:[r.jsxs("div",{className:"mb-2 flex items-center justify-between lg:hidden",children:[r.jsx("h2",{className:"text-lg font-semibold tracking-tight text-gray-800",children:"Explore Itineraries"}),r.jsx("button",{"aria-label":"Close navigation",onClick:()=>I(!1),className:"rounded-md bg-gray-100 p-2 text-gray-500 transition hover:bg-gray-200 hover:text-gray-700",children:"✕"})]}),r.jsx("h2",{className:"mb-4 hidden text-xl font-semibold tracking-tight text-gray-800 lg:block",children:"Explore Itineraries"}),r.jsx("div",{className:"space-y-3",children:Ha.map(W=>r.jsxs("div",{className:"overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md",children:[r.jsxs("button",{onClick:()=>Ze(W.title),className:"flex w-full items-center justify-between px-4 py-3 text-left font-semibold text-gray-700 transition hover:bg-blue-50",children:[W.title,r.jsx("span",{className:"text-gray-500",children:H===W.title?"−":"+"})]}),H===W.title&&r.jsx("ul",{className:"px-3 pb-3",children:Object.values(W.subcategories.reduce((te,q)=>(te[q.headline]||(te[q.headline]={headline:q.headline,options:[]}),q.option&&q.option!=="NA"?te[q.headline].options.push(q):te[q.headline].options.push({...q,option:null}),te),{})).map(te=>{const q=te.options.find(X=>X&&X.option==="Option A")||te.options.find(X=>X),ee=te.options.some(X=>X&&X.id===b);return r.jsxs("li",{className:"mb-1",children:[r.jsxs("button",{onClick:()=>{P(p=>p===te.headline?null:te.headline),M!==te.headline&&q&&y(q.id)},className:`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-all duration-200 ${ee||M===te.headline?"bg-blue-100 font-semibold text-blue-800 ring-1 ring-blue-200":"hover:bg-gray-100"}`,children:[r.jsxs("span",{children:["▪ ",te.headline]}),te.options.some(X=>X&&X.option)&&r.jsx("span",{className:"ml-2 text-lg opacity-60",children:M===te.headline?"−":"+"})]}),M===te.headline&&te.options.filter(X=>X&&X.option).length>0&&r.jsx("ul",{className:"mt-1 ml-5 space-y-1 border-l border-blue-100 pl-3",children:te.options.filter(X=>X&&X.option).map(X=>r.jsx("li",{children:r.jsx("button",{onClick:()=>y(X.id),className:`w-full rounded-md px-3 py-1.5 text-left text-sm transition ${b===X.id?"bg-blue-50 font-semibold text-blue-700":"hover:bg-gray-50"}`,children:X.option})},X.id))})]},te.headline)})})]},W.title))})]}),r.jsxs("main",{className:"flex h-full flex-1 flex-col bg-gradient-to-b from-white to-gray-50 p-5 lg:p-8",children:[be?r.jsxs(r.Fragment,{children:[(()=>{const W=Ha.flatMap(C=>C.subcategories).find(C=>C.id===b);if(!W)return null;const te=W.option&&W.option!=="NA"?`${W.headline} – ${W.option}`:W.headline;O(te);const q=W.headline.indexOf("-");let ee="",X="";q!==-1?(ee=W.headline.slice(0,q).trim(),X=W.headline.slice(q+1).trim()):(ee=W.headline.trim(),X="");const p=W.option&&W.option!=="NA"?` – ${W.option}`:"";return r.jsxs("div",{className:"mb-4 shrink-0 border-b border-gray-200 pb-3",children:[r.jsx("h3",{className:"hidden text-2xl font-bold text-gray-800 lg:block",children:te}),r.jsxs("div",{className:"flex flex-col items-center text-center lg:hidden",children:[r.jsx("div",{className:"text-xl leading-tight font-bold text-gray-800",children:ee}),(X||p)&&r.jsxs("div",{className:"mt-0.5 text-base leading-snug font-semibold text-gray-800",children:[X||"",p&&(X?p:`${p}`)]})]})]})})(),r.jsx("div",{className:"flex-1 overflow-y-auto scroll-smooth pr-1",children:(()=>{if(Array.isArray(be))return r.jsx("div",{className:"space-y-6",children:be.map((W,te)=>r.jsxs("div",{className:"rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md",children:[r.jsx("h4",{className:"text-lg font-semibold text-blue-800",children:W.title||`Day ${te+1}`}),r.jsx("p",{className:"mt-2 leading-relaxed whitespace-pre-line text-gray-700",children:W.description})]},te))});if(typeof be=="string"){const W=be.split(/##Day \d+##/),te=be.match(/##Day \d+##/g),q=W.map((ee,X)=>ee.trim()==="NA"?{title:"Need more info?",description:"Contact to know more about this package!"}:ee.trim()==="surprise"?{title:"Surprise!",description:"Are you ready to be surprised?"}:X===0&&ee.trim()?{title:"Arrival Day",description:ee.trim()}:te&&te[X-1]?{title:te[X-1].replace(/##/g,""),description:ee.trim()}:null).filter(Boolean);return r.jsx("div",{className:"space-y-6",children:q.map((ee,X)=>r.jsxs("div",{className:"rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md",children:[r.jsx("h4",{className:"text-lg font-semibold text-blue-800",children:ee.title}),r.jsx("p",{className:"mt-2 leading-relaxed whitespace-pre-line text-gray-700",children:ee.description})]},X))})}return r.jsx("div",{className:"whitespace-pre-line text-gray-700",children:JSON.stringify(be,null,2)})})()},b)]}):g==="Challenge"||g==="Festival & Events"?r.jsxs("div",{className:"text-gray-500 italic",children:["Contact to know more about ",g," package details!"]}):r.jsxs("p",{className:"text-gray-500 italic",children:["Select an itinerary to view details. ",f," ",g]}),(()=>{const W="mt-4 w-full rounded-xl cursor-pointer  px-4 py-2 text-xl text-white font-semibold transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-400",te="bg-gray-900 text-white hover:bg-sage hover:text-gray-900",q=c?"Select Package!":"Contact via WhatsApp",ee=c?()=>{O(w),s()}:Re;return r.jsx("button",{className:`${W} ${te}`,onClick:ee,"aria-label":q,children:q})})()]})]})})},_y=({image:s,title:f,description:g,subcategories:c})=>{const{openModal:w,setSelectedItinerary:O,setSelectedTitle:H,setIsSelectPackageMode:z}=su();return r.jsx("div",{className:"relative my-4 h-[450px] w-80 [perspective:1000px]",children:r.jsx("div",{className:"relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d]",children:r.jsxs("div",{className:"absolute inset-0 flex flex-col items-center rounded-2xl bg-white p-6 pt-0 text-gray-700 shadow-lg [backface-visibility:hidden]",children:[r.jsx("div",{className:"-mt-6 h-80 w-full overflow-hidden rounded-xl shadow-lg",children:r.jsx("img",{src:s,alt:f,className:"h-full w-full transform object-cover transition-transform duration-300 hover:scale-110"})}),r.jsx("p",{className:"font-faculty block pt-4 text-2xl leading-snug font-bold tracking-normal antialiased",children:f}),r.jsx("div",{className:"text-md pt-2 pb-4 text-center font-sans text-base leading-relaxed text-gray-600 italic antialiased",children:g}),r.jsx("div",{className:"mt-auto",children:r.jsx("button",{type:"button",onClick:()=>{w(),z(!1),H(f),O(c[0].id)},className:"hover:bg-sage text-md cursor-pointer rounded-lg bg-gray-700 px-6 py-3 font-semibold text-white uppercase shadow-md transition-all select-none hover:text-gray-900 hover:shadow-lg hover:drop-shadow-black",children:"Explore"})})]})})})},Ly=[By,Ay,zy,Ey,Oy,Cy],Uy=Ha.map((s,f)=>({image:Ly[f],title:s.title,description:s.description,subcategories:s.subcategories.map(g=>({id:g.id,headline:g.headline,option:g.option}))})),Py=()=>{const{isModalOpen:s}=su();return r.jsxs("section",{className:"bg-softwhite p-8 md:px-12 lg:px-24",id:"packages",children:[r.jsxs("div",{className:"mx-auto max-w-6xl text-center text-balance",children:[r.jsx("p",{className:"font-faculty mb-6 text-4xl font-bold text-gray-900 lg:text-6xl",children:"What Do We Offer?"}),r.jsx("p",{className:"font-montserrat mx-auto mb-12 max-w-4xl text-lg text-gray-600",children:"We offer these thoughtfully designed tour packages to suit different travel styles and interests. Each package includes accommodation, meals, transportation, and a dedicated guide to ensure a seamless and enriching experience."}),r.jsx("div",{className:"grid gap-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3",children:Uy.map(({image:f,title:g,description:c,subcategories:w},O)=>r.jsx(_y,{image:f,title:g,description:c,subcategories:w},O))})]}),s&&r.jsx(Hy,{})]})};var au={},Pf;function Gy(){if(Pf)return au;Pf=1,Object.defineProperty(au,"__esModule",{value:!0});var s=Zl();function f(p){return Array.prototype.slice.call(p)}function g(p,C){var j=Math.floor(p);return j===C||j+1===C?p:C}function c(){return Date.now()}function w(p,C,j){if(C="data-keen-slider-"+C,j===null)return p.removeAttribute(C);p.setAttribute(C,j||"")}function O(p,C){return C=C||document,typeof p=="function"&&(p=p(C)),Array.isArray(p)?p:typeof p=="string"?f(C.querySelectorAll(p)):p instanceof HTMLElement?[p]:p instanceof NodeList?f(p):[]}function H(p){p.raw&&(p=p.raw),p.cancelable&&!p.defaultPrevented&&p.preventDefault()}function z(p){p.raw&&(p=p.raw),p.stopPropagation&&p.stopPropagation()}function b(){var p=[];return{add:function(C,j,J,Z){C.addListener?C.addListener(J):C.addEventListener(j,J,Z),p.push([C,j,J,Z])},input:function(C,j,J,Z){this.add(C,j,function(F){return function(K){K.nativeEvent&&(K=K.nativeEvent);var ae=K.changedTouches||[],x=K.targetTouches||[],A=K.detail&&K.detail.x?K.detail:null;return F({id:A?A.identifier?A.identifier:"i":x[0]?x[0]?x[0].identifier:"e":"d",idChanged:A?A.identifier?A.identifier:"i":ae[0]?ae[0]?ae[0].identifier:"e":"d",raw:K,x:A&&A.x?A.x:x[0]?x[0].screenX:A?A.x:K.pageX,y:A&&A.y?A.y:x[0]?x[0].screenY:A?A.y:K.pageY})}}(J),Z)},purge:function(){p.forEach(function(C){C[0].removeListener?C[0].removeListener(C[2]):C[0].removeEventListener(C[1],C[2],C[3])}),p=[]}}}function y(p,C,j){return Math.min(Math.max(p,C),j)}function M(p){return(p>0?1:0)-(p<0?1:0)||+p}function P(p){var C=p.getBoundingClientRect();return{height:g(C.height,p.offsetHeight),width:g(C.width,p.offsetWidth)}}function U(p,C,j,J){var Z=p&&p[C];return Z==null?j:J&&typeof Z=="function"?Z():Z}function I(p){return Math.round(1e6*p)/1e6}function fe(p,C){if(p===C)return!0;var j=typeof p;if(j!==typeof C)return!1;if(j!=="object"||p===null||C===null)return j==="function"&&p.toString()===C.toString();if(p.length!==C.length||Object.getOwnPropertyNames(p).length!==Object.getOwnPropertyNames(C).length)return!1;for(var J in p)if(!fe(p[J],C[J]))return!1;return!0}var be=function(){return be=Object.assign||function(p){for(var C,j=1,J=arguments.length;j<J;j++)for(var Z in C=arguments[j])Object.prototype.hasOwnProperty.call(C,Z)&&(p[Z]=C[Z]);return p},be.apply(this,arguments)};function we(p,C,j){for(var J,Z=0,F=C.length;Z<F;Z++)!J&&Z in C||(J||(J=Array.prototype.slice.call(C,0,Z)),J[Z]=C[Z]);return p.concat(J||Array.prototype.slice.call(C))}function Re(p){var C,j,J,Z,F,K;function ae(h){K||(K=h),x(!0);var N=h-K;N>J&&(N=J);var E=Z[j];if(E[3]<N)return j++,ae(h);var L=E[2],Y=E[4],Q=E[0],V=E[1]*(0,E[5])(Y===0?1:(N-L)/Y);if(V&&p.track.to(Q+V),N<J)return G();K=null,x(!1),A(null),p.emit("animationEnded")}function x(h){C.active=h}function A(h){C.targetIdx=h}function G(){var h;h=ae,F=window.requestAnimationFrame(h)}function ie(){var h;h=F,window.cancelAnimationFrame(h),x(!1),A(null),K&&p.emit("animationStopped"),K=null}return C={active:!1,start:function(h){if(ie(),p.track.details){var N=0,E=p.track.details.position;j=0,J=0,Z=h.map(function(L){var Y,Q=Number(E),V=(Y=L.earlyExit)!==null&&Y!==void 0?Y:L.duration,le=L.easing,ve=L.distance*le(V/L.duration)||0;E+=ve;var Se=J;return J+=V,N+=ve,[Q,L.distance,Se,J,L.duration,le]}),A(p.track.distToIdx(N)),G(),p.emit("animationStarted")}},stop:ie,targetIdx:null}}function Ze(p){var C,j,J,Z,F,K,ae,x,A,G,ie,h,N,E,L=1/0,Y=[],Q=null,V=0;function le(he){ct(V+he)}function ve(he){var se=Se(V+he).abs;return xe(se)?se:null}function Se(he){var se=Math.floor(Math.abs(I(he/j))),$=I((he%j+j)%j);$===j&&($=0);var de=M(he),ce=ae.indexOf(we([],ae).reduce(function(Oe,Ce){return Math.abs(Ce-$)<Math.abs(Oe-$)?Ce:Oe})),Te=ce;return de<0&&se++,ce===K&&(Te=0,se+=de>0?1:-1),{abs:Te+se*K*de,origin:ce,rel:Te}}function Be(he,se,$){var de;if(se||!mt())return ue(he,$);if(!xe(he))return null;var ce=Se($??V),Te=ce.abs,Oe=he-ce.rel,Ce=Te+Oe;de=ue(Ce);var qe=ue(Ce-K*M(Oe));return(qe!==null&&Math.abs(qe)<Math.abs(de)||de===null)&&(de=qe),I(de)}function ue(he,se){if(se==null&&(se=I(V)),!xe(he)||he===null)return null;he=Math.round(he);var $=Se(se),de=$.abs,ce=$.rel,Te=$.origin,Oe=st(he),Ce=(se%j+j)%j,qe=ae[Te],Ke=Math.floor((he-(de-ce))/K)*j;return I(qe-Ce-qe+ae[Oe]+Ke+(Te===K?j:0))}function xe(he){return Ge(he)===he}function Ge(he){return y(he,A,G)}function mt(){return Z.loop}function st(he){return(he%K+K)%K}function ct(he){var se;se=he-V,Y.push({distance:se,timestamp:c()}),Y.length>6&&(Y=Y.slice(-6)),V=I(he);var $=re().abs;if($!==Q){var de=Q!==null;Q=$,de&&p.emit("slideChanged")}}function re(he){var se=he?null:function(){if(K){var $=mt(),de=$?(V%j+j)%j:V,ce=($?V%j:V)-F[0][2],Te=0-(ce<0&&$?j-Math.abs(ce):ce),Oe=0,Ce=Se(V),qe=Ce.abs,Ke=Ce.rel,wt=F[Ke][2],lt=F.map(function(Ct,hu){var tt=Te+Oe;(tt<0-Ct[0]||tt>1)&&(tt+=(Math.abs(tt)>j-1&&$?j:0)*M(-tt));var Ua=hu-Ke,Pa=M(Ua),jt=Ua+qe;$&&(Pa===-1&&tt>wt&&(jt+=K),Pa===1&&tt<wt&&(jt-=K),ie!==null&&jt<ie&&(tt+=j),h!==null&&jt>h&&(tt-=j));var Ga=tt+Ct[0]+Ct[1],Va=Math.max(tt>=0&&Ga<=1?1:Ga<0||tt>1?0:tt<0?Math.min(1,(Ct[0]+tt)/Ct[0]):(1-tt)/Ct[0],0);return Oe+=Ct[0]+Ct[1],{abs:jt,distance:Z.rtl?-1*tt+1-Ct[0]:tt,portion:Va,size:Ct[0]}});return qe=Ge(qe),Ke=st(qe),{abs:Ge(qe),length:J,max:E,maxIdx:G,min:N,minIdx:A,position:V,progress:$?de/j:V/J,rel:Ke,slides:lt,slidesLength:j}}}();return C.details=se,p.emit("detailsChanged"),se}return C={absToRel:st,add:le,details:null,distToIdx:ve,idxToDist:Be,init:function(he){if(function(){if(Z=p.options,F=(Z.trackConfig||[]).map(function(ce){return[U(ce,"size",1),U(ce,"spacing",0),U(ce,"origin",0)]}),K=F.length){j=I(F.reduce(function(ce,Te){return ce+Te[0]+Te[1]},0));var $,de=K-1;J=I(j+F[0][2]-F[de][0]-F[de][2]-F[de][1]),ae=F.reduce(function(ce,Te){if(!ce)return[0];var Oe=F[ce.length-1],Ce=ce[ce.length-1]+(Oe[0]+Oe[2])+Oe[1];return Ce-=Te[2],ce[ce.length-1]>Ce&&(Ce=ce[ce.length-1]),Ce=I(Ce),ce.push(Ce),(!$||$<Ce)&&(x=ce.length-1),$=Ce,ce},null),J===0&&(x=0),ae.push(I(j))}}(),!K)return re(!0);var se;(function(){var $=p.options.range,de=p.options.loop;ie=A=de?U(de,"min",-1/0):0,h=G=de?U(de,"max",L):x;var ce=U($,"min",null),Te=U($,"max",null);ce!==null&&(A=ce),Te!==null&&(G=Te),N=A===-1/0?A:p.track.idxToDist(A||0,!0,0),E=G===L?G:Be(G,!0,0),Te===null&&(h=G),U($,"align",!1)&&G!==L&&F[st(G)][2]===0&&(E-=1-F[st(G)][0],G=ve(E-V)),N=I(N),E=I(E)})(),se=he,Number(se)===se?le(ue(Ge(he))):re()},to:ct,velocity:function(){var he=c(),se=Y.reduce(function($,de){var ce=de.distance,Te=de.timestamp;return he-Te>200||(M(ce)!==M($.distance)&&$.distance&&($={distance:0,lastTimestamp:0,time:0}),$.time&&($.distance+=ce),$.lastTimestamp&&($.time+=Te-$.lastTimestamp),$.lastTimestamp=Te),$},{distance:0,lastTimestamp:0,time:0});return se.distance/se.time||0}}}function W(p){var C,j,J,Z,F,K,ae,x;function A(Q){return 2*Q}function G(Q){return y(Q,ae,x)}function ie(Q){return 1-Math.pow(1-Q,3)}function h(){return J?p.track.velocity():0}function N(){Y();var Q=p.options.mode==="free-snap",V=p.track,le=h();Z=M(le);var ve=p.track.details,Se=[];if(le||!Q){var Be=E(le),ue=Be.dist,xe=Be.dur;if(xe=A(xe),ue*=Z,Q){var Ge=V.idxToDist(V.distToIdx(ue),!0);Ge&&(ue=Ge)}Se.push({distance:ue,duration:xe,easing:ie});var mt=ve.position,st=mt+ue;if(st<F||st>K){var ct=st<F?F-mt:K-mt,re=0,he=le;if(M(ct)===Z){var se=Math.min(Math.abs(ct)/Math.abs(ue),1),$=function(Te){return 1-Math.pow(1-Te,1/3)}(se)*xe;Se[0].earlyExit=$,he=le*(1-se)}else Se[0].earlyExit=0,re+=ct;var de=E(he,100),ce=de.dist*Z;p.options.rubberband&&(Se.push({distance:ce,duration:A(de.dur),easing:ie}),Se.push({distance:-ce+re,duration:500,easing:ie}))}p.animator.start(Se)}else p.moveToIdx(G(ve.abs),!0,{duration:500,easing:function(Te){return 1+--Te*Te*Te*Te*Te}})}function E(Q,V){V===void 0&&(V=1e3);var le=147e-9+(Q=Math.abs(Q))/V;return{dist:Math.pow(Q,2)/le,dur:Q/le}}function L(){var Q=p.track.details;Q&&(F=Q.min,K=Q.max,ae=Q.minIdx,x=Q.maxIdx)}function Y(){p.animator.stop()}p.on("updated",L),p.on("optionsChanged",L),p.on("created",L),p.on("dragStarted",function(){J=!1,Y(),C=j=p.track.details.abs}),p.on("dragChecked",function(){J=!0}),p.on("dragEnded",function(){var Q=p.options.mode;Q==="snap"&&function(){var V=p.track,le=p.track.details,ve=le.position,Se=M(h());(ve>K||ve<F)&&(Se=0);var Be=C+Se;le.slides[V.absToRel(Be)].portion===0&&(Be-=Se),C!==j&&(Be=j),M(V.idxToDist(Be,!0))!==Se&&(Be+=Se),Be=G(Be);var ue=V.idxToDist(Be,!0);p.animator.start([{distance:ue,duration:500,easing:function(xe){return 1+--xe*xe*xe*xe*xe}}])}(),Q!=="free"&&Q!=="free-snap"||N()}),p.on("dragged",function(){j=p.track.details.abs})}function te(p){var C,j,J,Z,F,K,ae,x,A,G,ie,h,N,E,L,Y,Q,V,le=b();function ve(re){if(K&&x===re.id){var he=xe(re);if(A){if(!ue(re))return Be(re);G=he,A=!1,p.emit("dragChecked")}if(Y)return G=he;H(re);var se=function(de){if(Q===-1/0&&V===1/0)return de;var ce=p.track.details,Te=ce.length,Oe=ce.position,Ce=y(de,Q-Oe,V-Oe);if(Te===0)return 0;if(!p.options.rubberband)return Ce;if(Oe<=V&&Oe>=Q||Oe<Q&&j>0||Oe>V&&j<0)return de;var qe=(Oe<Q?Oe-Q:Oe-V)/Te,Ke=Z*Te,wt=Math.abs(qe*Ke),lt=Math.max(0,1-wt/F*2);return lt*lt*de}(ae(G-he)/Z*J);j=M(se);var $=p.track.details.position;($>Q&&$<V||$===Q&&j>0||$===V&&j<0)&&z(re),ie+=se,!h&&Math.abs(ie*Z)>5&&(h=!0),p.track.add(se),G=he,p.emit("dragged")}}function Se(re){!K&&p.track.details&&p.track.details.length&&(ie=0,K=!0,h=!1,A=!0,x=re.id,ue(re),G=xe(re),p.emit("dragStarted"))}function Be(re){K&&x===re.idChanged&&(K=!1,p.emit("dragEnded"))}function ue(re){var he=Ge(),se=he?re.y:re.x,$=he?re.x:re.y,de=N!==void 0&&E!==void 0&&Math.abs(E-$)<=Math.abs(N-se);return N=se,E=$,de}function xe(re){return Ge()?re.y:re.x}function Ge(){return p.options.vertical}function mt(){Z=p.size,F=Ge()?window.innerHeight:window.innerWidth;var re=p.track.details;re&&(Q=re.min,V=re.max)}function st(re){h&&(z(re),H(re))}function ct(){if(le.purge(),p.options.drag&&!p.options.disabled){var re;re=p.options.dragSpeed||1,ae=typeof re=="function"?re:function(se){return se*re},J=p.options.rtl?-1:1,mt(),C=p.container,function(){var se="data-keen-slider-clickable";O("[".concat(se,"]:not([").concat(se,"=false])"),C).map(function($){le.add($,"dragstart",z),le.add($,"mousedown",z),le.add($,"touchstart",z)})}(),le.add(C,"dragstart",function(se){H(se)}),le.add(C,"click",st,{capture:!0}),le.input(C,"ksDragStart",Se),le.input(C,"ksDrag",ve),le.input(C,"ksDragEnd",Be),le.input(C,"mousedown",Se),le.input(C,"mousemove",ve),le.input(C,"mouseleave",Be),le.input(C,"mouseup",Be),le.input(C,"touchstart",Se,{passive:!0}),le.input(C,"touchmove",ve,{passive:!1}),le.input(C,"touchend",Be),le.input(C,"touchcancel",Be),le.add(window,"wheel",function(se){K&&H(se)});var he="data-keen-slider-scrollable";O("[".concat(he,"]:not([").concat(he,"=false])"),p.container).map(function(se){return function($){var de;le.input($,"touchstart",function(ce){de=xe(ce),Y=!0,L=!0},{passive:!0}),le.input($,"touchmove",function(ce){var Te=Ge(),Oe=Te?$.scrollHeight-$.clientHeight:$.scrollWidth-$.clientWidth,Ce=de-xe(ce),qe=Te?$.scrollTop:$.scrollLeft,Ke=Te&&$.style.overflowY==="scroll"||!Te&&$.style.overflowX==="scroll";if(de=xe(ce),(Ce<0&&qe>0||Ce>0&&qe<Oe)&&L&&Ke)return Y=!0;L=!1,H(ce),Y=!1}),le.input($,"touchend",function(){Y=!1})}(se)})}}p.on("updated",mt),p.on("optionsChanged",ct),p.on("created",ct),p.on("destroyed",le.purge)}function q(p){var C,j,J=null;function Z(N,E,L){p.animator.active?K(N,E,L):requestAnimationFrame(function(){return K(N,E,L)})}function F(){Z(!1,!1,j)}function K(N,E,L){var Y=0,Q=p.size,V=p.track.details;if(V&&C){var le=V.slides;C.forEach(function(ve,Se){if(N)!J&&E&&x(ve,null,L),A(ve,null,L);else{if(!le[Se])return;var Be=le[Se].size*Q;!J&&E&&x(ve,Be,L),A(ve,le[Se].distance*Q-Y,L),Y+=Be}})}}function ae(N){return p.options.renderMode==="performance"?Math.round(N):N}function x(N,E,L){var Y=L?"height":"width";E!==null&&(E=ae(E)+"px"),N.style["min-"+Y]=E,N.style["max-"+Y]=E}function A(N,E,L){if(E!==null){E=ae(E);var Y=L?E:0;E="translate3d(".concat(L?0:E,"px, ").concat(Y,"px, 0)")}N.style.transform=E,N.style["-webkit-transform"]=E}function G(){C&&(K(!0,!0,j),C=null),p.on("detailsChanged",F,!0)}function ie(){Z(!1,!0,j)}function h(){G(),j=p.options.vertical,p.options.disabled||p.options.renderMode==="custom"||(J=U(p.options.slides,"perView",null)==="auto",p.on("detailsChanged",F),(C=p.slides).length&&ie())}p.on("created",h),p.on("optionsChanged",h),p.on("beforeOptionsChanged",function(){G()}),p.on("updated",ie),p.on("destroyed",G)}function ee(p,C){return function(j){var J,Z,F,K,ae,x=b();function A(ue){var xe;w(j.container,"reverse",(xe=j.container,window.getComputedStyle(xe,null).getPropertyValue("direction")!=="rtl"||ue?null:"")),w(j.container,"v",j.options.vertical&&!ue?"":null),w(j.container,"disabled",j.options.disabled&&!ue?"":null)}function G(){ie()&&Y()}function ie(){var ue=null;if(K.forEach(function(Ge){Ge.matches&&(ue=Ge.__media)}),ue===J)return!1;J||j.emit("beforeOptionsChanged"),J=ue;var xe=ue?F.breakpoints[ue]:F;return j.options=be(be({},F),xe),A(),Se(),Be(),V(),!0}function h(ue){var xe=P(ue);return(j.options.vertical?xe.height:xe.width)/j.size||1}function N(){return j.options.trackConfig.length}function E(ue){for(var xe in J=!1,F=be(be({},C),ue),x.purge(),Z=j.size,K=[],F.breakpoints||[]){var Ge=window.matchMedia(xe);Ge.__media=xe,K.push(Ge),x.add(Ge,"change",G)}x.add(window,"orientationchange",ve),x.add(window,"resize",le),ie()}function L(ue){j.animator.stop();var xe=j.track.details;j.track.init(ue??(xe?xe.abs:0))}function Y(ue){L(ue),j.emit("optionsChanged")}function Q(ue,xe){if(ue)return E(ue),void Y(xe);Se(),Be();var Ge=N();V(),N()!==Ge?Y(xe):L(xe),j.emit("updated")}function V(){var ue=j.options.slides;if(typeof ue=="function")return j.options.trackConfig=ue(j.size,j.slides);for(var xe=j.slides,Ge=xe.length,mt=typeof ue=="number"?ue:U(ue,"number",Ge,!0),st=[],ct=U(ue,"perView",1,!0),re=U(ue,"spacing",0,!0)/j.size||0,he=ct==="auto"?re:re/ct,se=U(ue,"origin","auto"),$=0,de=0;de<mt;de++){var ce=ct==="auto"?h(xe[de]):1/ct-re+he,Te=se==="center"?.5-ce/2:se==="auto"?0:se;st.push({origin:Te,size:ce,spacing:re}),$+=ce}if($+=re*(mt-1),se==="auto"&&!j.options.loop&&ct!==1){var Oe=0;st.map(function(Ce){var qe=$-Oe;return Oe+=Ce.size+re,qe>=1||(Ce.origin=1-qe-($>1?0:1-$)),Ce})}j.options.trackConfig=st}function le(){Se();var ue=j.size;j.options.disabled||ue===Z||(Z=ue,Q())}function ve(){le(),setTimeout(le,500),setTimeout(le,2e3)}function Se(){var ue=P(j.container);j.size=(j.options.vertical?ue.height:ue.width)||1}function Be(){j.slides=O(j.options.selector,j.container)}j.container=(ae=O(p,document)).length?ae[0]:null,j.destroy=function(){x.purge(),j.emit("destroyed"),A(!0)},j.prev=function(){j.moveToIdx(j.track.details.abs-1,!0)},j.next=function(){j.moveToIdx(j.track.details.abs+1,!0)},j.update=Q,E(j.options)}}var X=function(p,C,j){try{return function(J,Z){var F,K={};return F={emit:function(ae){K[ae]&&K[ae].forEach(function(A){A(F)});var x=F.options&&F.options[ae];x&&x(F)},moveToIdx:function(ae,x,A){var G=F.track.idxToDist(ae,x);if(G){var ie=F.options.defaultAnimation;F.animator.start([{distance:G,duration:U(A||ie,"duration",500),easing:U(A||ie,"easing",function(h){return 1+--h*h*h*h*h})}])}},on:function(ae,x,A){A===void 0&&(A=!1),K[ae]||(K[ae]=[]);var G=K[ae].indexOf(x);G>-1?A&&delete K[ae][G]:A||K[ae].push(x)},options:J},function(){if(F.track=Ze(F),F.animator=Re(F),Z)for(var ae=0,x=Z;ae<x.length;ae++)(0,x[ae])(F);F.track.init(F.options.initial||0),F.emit("created")}(),F}(C,we([ee(p,{drag:!0,mode:"snap",renderMode:"precision",rubberband:!0,selector:".keen-slider__slide"}),q,te,W],j||[],!0))}catch(J){console.error(J)}};return au.useKeenSlider=function(p,C){var j=s.useRef(null),J=s.useRef(!1),Z=s.useRef(p),F=s.useCallback(function(K){K?(Z.current=p,j.current=new X(K,p,C),J.current=!1):(j.current&&j.current.destroy&&j.current.destroy(),j.current=null)},[]);return s.useEffect(function(){fe(Z.current,p)||(Z.current=p,j.current&&j.current.update(Z.current))},[p]),[F,j]},au}var Vy=Gy();const qy=[{quote:"Our Bhutan trip was truly unforgettable! Thanks to our amazing guide Sangay Alva and skilled driver Pema Tamang, we explored the best of Bhutan without ever feeling rushed. Sangay's insights into Bhutan’s culture and history made each stop meaningful, while Pema’s calm driving made the journey smooth. Beyond its breathtaking landscapes, it was the warmth and kindness of the Bhutanese people that made the experience truly special. Highly recommended for anyone seeking both beauty and genuine human connection.",name:"NA"},{quote:"We had a wonderful trip to Bhutan, and Alva was the perfect guide. His deep knowledge of Bhutanese culture, history, and traditions brought every place alive for us. He was attentive to all our needs, patient, and always went the extra mile to make sure we were comfortable and enjoying ourselves. Thanks to Alva, our trip was not only memorable but also truly enriching.",name:"NA"},{quote:"Druk Flightmode Tours and Travel company helped me customise my itinerary. The team was really helpful and supportive throughout the trip. A solid 10 rating from my end.",name:"NA"}],Yy=""+new URL("testimonial-1-C18nWMnH.jpg",import.meta.url).href,Zy=""+new URL("testimonial-2-DPcPTfWY.jpg",import.meta.url).href,Ky=""+new URL("testimonial-3-H_TfXDtc.jpg",import.meta.url).href,Xy=[Yy,Zy,Ky],Qy=qy.map((s,f)=>({name:s.name,quote:s.quote,img:Xy[f]})),Jy=()=>{const[s]=Vy.useKeenSlider({loop:!0,mode:"snap",slides:{perView:1,spacing:0},breakpoints:{"(max-width: 1024px)":{slides:{perView:1,spacing:0}},"(max-width: 640px)":{slides:{perView:1,spacing:0}}},created(f){setInterval(()=>f.next(),5e3)}});return r.jsx("section",{className:"bg-gray-50 p-8 md:px-12 lg:px-24",id:"testimonials",children:r.jsxs("div",{className:"mx-auto max-w-6xl text-center",children:[r.jsx("p",{className:"font-faculty mb-6 text-4xl font-bold text-gray-900 lg:text-6xl",children:"What Our Travellers Say?"}),r.jsx("p",{className:"font-montserrat mx-auto mb-12 max-w-4xl text-lg text-gray-600",children:"Our travelers have shared their unforgettable experiences and heartfelt feedback, highlighting the beauty of Bhutan and the warmth of its people."}),r.jsx("div",{ref:s,className:"keen-slider",children:Qy.map((f,g)=>r.jsx("div",{className:"keen-slider__slide flex justify-center p-2 sm:p-4",children:r.jsxs("div",{className:"relative flex w-full max-w-fit flex-col items-center justify-center overflow-hidden rounded-2xl border border-gray-300 p-4 leading-relaxed transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-x-2 hover:-translate-y-2 hover:border-blue-700 hover:shadow-[8px_8px_#0a3cff] sm:max-w-fit sm:flex-row sm:items-stretch sm:p-8",children:[r.jsx("div",{className:"mb-4 flex w-fit flex-shrink-0 flex-col items-center justify-center sm:mr-6 sm:mb-0",children:r.jsx("img",{src:f.img,alt:`${f.name} photo`,className:"mb-2 h-full w-80 rounded-xl object-cover shadow-xl"})}),r.jsx("div",{className:"flex w-full flex-col items-center justify-center gap-2 text-black sm:items-center",children:r.jsxs("div",{className:"flex flex-col items-center gap-2 align-middle sm:items-center",children:[r.jsx("svg",{viewBox:"0 0 24 24",className:"mb-1 h-8 w-8 sm:h-10 sm:w-10",children:r.jsx("path",{fill:"black",d:"M4.58341 17.3211C3.55316 16.2274 3 15 3 13.0103C3 9.51086 5.45651 6.37366 9.03059 4.82318L9.92328 6.20079C6.58804 8.00539 5.93618 10.346 5.67564 11.822C6.21263 11.5443 6.91558 11.4466 7.60471 11.5105C9.40908 11.6778 10.8312 13.159 10.8312 15C10.8312 16.933 9.26416 18.5 7.33116 18.5C6.2581 18.5 5.23196 18.0095 4.58341 17.3211ZM14.5834 17.3211C13.5532 16.2274 13 15 13 13.0103C13 9.51086 15.4565 6.37366 19.0306 4.82318L19.9233 6.20079C16.588 8.00539 15.9362 10.346 15.6756 11.822C16.2126 11.5443 16.9156 11.4466 17.6047 11.5105C19.4091 11.6778 20.8312 13.159 20.8312 15C20.8312 16.933 19.2642 18.5 17.3312 18.5C16.2581 18.5 15.232 18.0095 14.5834 17.3211Z"})}),f.quote.split(`
`).map((c,w)=>r.jsx("p",{className:"mb-2 text-center align-middle text-lg opacity-80",children:c},w))]})})]})},g))})]})})},Wy=()=>{const s={home:ye.useRef(null),benefits:ye.useRef(null),packages:ye.useRef(null),"about-us":ye.useRef(null),gallery:ye.useRef(null),testimonials:ye.useRef(null),"book-appointment":ye.useRef(null)};return r.jsxs("div",{className:"bg-gray-50",children:[r.jsx("div",{id:"home",ref:s.home,className:"min-h-screen scroll-mt-20",children:r.jsx(My,{})}),r.jsx("div",{id:"benefits",ref:s.benefits,className:"m-2 scroll-mt-20",children:r.jsx(N0,{})}),r.jsx("div",{id:"packages",ref:s.packages,className:"m-2 scroll-mt-20",children:r.jsx(Py,{})}),r.jsx("div",{id:"about-us",ref:s["about-us"],className:"m-2 min-h-screen scroll-mt-20",children:r.jsx(k0,{})}),r.jsx("div",{id:"gallery",ref:s.gallery,className:"m-2 scroll-mt-20",children:r.jsx(by,{})}),r.jsx("div",{id:"testimonials",ref:s.testimonials,className:"m-2 scroll-mt-20",children:r.jsx(Jy,{})}),r.jsx("div",{id:"book-appointment",ref:s["book-appointment"],className:"m-2 scroll-mt-20",children:r.jsx(A0,{})})]})},lu="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%205000%205000'%3e%3cdefs%3e%3cstyle%3e.st0{fill:%23fff}%3c/style%3e%3c/defs%3e%3cg%20id='Airplane'%3e%3cpath%20d='M4347%203294c-127%2017-236%2052-325%2091a2043%202043%200%200%200%20190-595c28-162%2035-301%2036-405a1543%201543%200%200%200-846%20297%201453%201453%200%200%200-378%20423%201284%201284%200%200%201%20126%20450c12-81%2059-334%20279-549a968%20968%200%200%201%20522-261c-10%20138-46%20374-189%20621a1555%201555%200%200%201-846%20675l-6%202c25-48%2082-175%2093-353%2012-201-42-352-72-432-10-28-77-204-207-351a1112%201112%200%200%200-222-189%20968%20968%200%200%200-222%20189%201197%201197%200%200%200-207%20351c-30%2080-84%20231-72%20432%2010%20178%2068%20305%2093%20353l-6-2a1555%201555%200%200%201-846-675%201442%201442%200%200%201-189-621c83%2013%20317%2061%20522%20261a970%20970%200%200%201%20279%20549%201286%201286%200%200%201%20126-450%201453%201453%200%200%200-792-639c-172-59-324-76-432-81a2456%202456%200%200%200%20153%20837q26%2067%2073%20163a1192%201192%200%200%200-892-28%201943%201943%200%200%200%20702%20792%201485%201485%200%200%200%20900%20252%20731%20731%200%200%201-261%20180c80%2017%20199%2034%20342%2027a1052%201052%200%200%200%20729-297%201052%201052%200%200%200%20729%20297c143%207%20262-10%20342-27a731%20731%200%200%201-261-180%201485%201485%200%200%200%20900-252%201909%201909%200%200%200%20702-792c-99-37-306-97-567-63m-2790%20927c-237-49-404-136-486-180-155-83-256-164-297-198a1169%201169%200%200%201-279-324c92-1%20228%208%20378%2063%2072%2026%20130%2057%20405%20243%20301%20204%20334%20237%20441%20288%20167%2080%20317%20112%20414%20126-144%2020-345%2029-576-18m693-378c-53-175-2-322%2030-414a858%20858%200%200%201%20222-342c60%2057%20162%20169%20222%20342%2032%2092%2083%20239%2030%20414a601%20601%200%200%201-252%20324%20601%20601%200%200%201-252-324m2160-180c-17%2022-76%2093-180%20180-41%2034-142%20115-297%20198a1705%201705%200%200%201-1062%20198c97-14%20247-46%20414-126%20107-51%20140-84%20441-288%20275-186%20333-217%20405-243%20150-55%20286-64%20378-63q-34%2060-99%20144'%20class='st0'/%3e%3cpath%20d='m1737%201944%20279-72%20261-54%2018%20171%2045%20306a2695%202695%200%200%200-342%20243v279a5234%205234%200%200%200%20504-333%205240%205240%200%200%200%20504%20333v-279a2689%202689%200%200%200-342-243l45-306%2018-171%20261%2054%20279%2072%20441%20108%20217%2054-1-27a1000%201000%200%200%200-27-171l-333-180c-134-72-216-121-369-207l-450-252v-180c0-121%203-160%200-225l-9-207c-2-16-15-121-108-180a235%20235%200%200%200-360%20180l-9%20207c-3%2065%200%20104%200%20225v180l-450%20252c-153%2086-235%20135-369%20207l-333%20180a1000%201000%200%200%200-27%20171l-1%2027%20217-54z'%20class='st0'/%3e%3c/g%3e%3c/svg%3e",$y=({open:s,onClose:f})=>(ye.useEffect(()=>{if(s){const g=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.body.style.overflow=g}}},[s]),s?r.jsx("div",{className:"fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-3 py-6 backdrop-blur-sm sm:px-6",role:"dialog","aria-modal":"true","aria-labelledby":"privacy-policy-title",onClick:f,children:r.jsxs("div",{className:"relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-gray-200",onClick:g=>g.stopPropagation(),children:[r.jsxs("div",{className:"flex items-start justify-between gap-4 border-b border-gray-200 px-6 py-4",children:[r.jsxs("div",{children:[r.jsx("h2",{id:"privacy-policy-title",className:"text-2xl font-bold tracking-tight text-gray-900",children:"Terms & Policies"}),r.jsx("p",{className:"mt-1 text-sm text-gray-500",children:"Druk Flightmode Tours and Travel • Thimphu, Bhutan"}),r.jsx("p",{className:"mt-0.5 text-xs text-gray-400",children:"Updated: 1st October 2025"})]}),r.jsx("button",{"aria-label":"Close",onClick:f,className:"rounded-full bg-gray-100 p-2 text-gray-500 transition hover:bg-gray-200 hover:text-gray-800",children:"✕"})]}),r.jsxs("div",{className:"scrollbar-thin scrollbar-track-transparent scrollbar-thumb-gray-300/60 hover:scrollbar-thumb-gray-400 flex-1 overflow-y-auto px-6 py-5 text-sm leading-relaxed text-gray-800",children:[r.jsxs("p",{className:"mb-4",children:["Welcome to ",r.jsx("strong",{children:"Druk Flightmode Tours and Travel"}),".",r.jsx("br",{})," By booking a tour with us, you agree to the terms and policies outlined below. Please read them carefully as they describe your rights, responsibilities, and obligations."]}),r.jsxs("ol",{className:"list-decimal space-y-6 pl-5",children:[r.jsxs("li",{children:[r.jsx("h3",{className:"font-semibold",children:"Booking Policy"}),r.jsxs("ul",{className:"mt-2 list-disc space-y-1 pl-5",children:[r.jsxs("li",{children:[r.jsx("strong",{children:"Reservation Confirmation:"})," A booking is confirmed only upon receipt of a written confirmation from Druk Flightmode Tours and Travel and payment of the deposit amount."]}),r.jsxs("li",{children:[r.jsx("strong",{children:"Deposit:"})," A non-refundable deposit of 50% of the total tour cost is required to secure a booking."]}),r.jsxs("li",{children:[r.jsx("strong",{children:"Full Payment:"})," The remaining 50% balance must be paid upon arrival in Bhutan."]})]})]}),r.jsxs("li",{children:[r.jsx("h3",{className:"font-semibold",children:"Payment Methods"}),r.jsx("p",{className:"mt-2",children:"We will send you banking details when you book your packages."})]}),r.jsxs("li",{children:[r.jsx("h3",{className:"font-semibold",children:"Cancellation & Refund Policy"}),r.jsxs("ul",{className:"mt-2 list-disc space-y-1 pl-5",children:[r.jsxs("li",{children:[r.jsx("strong",{children:"More than 30 days before arrival:"})," 90% refund of the tour cost."]}),r.jsxs("li",{children:[r.jsx("strong",{children:"Less than 15 days before arrival:"})," No refund."]}),r.jsx("li",{children:"No-shows and early departures are non-refundable."})]}),r.jsx("p",{className:"mt-2 text-xs text-gray-500",children:"All cancellation requests must be submitted in writing to sangayalva@gmail.com."})]}),r.jsxs("li",{children:[r.jsx("h3",{className:"font-semibold",children:"Changes & Amendments"}),r.jsxs("ul",{className:"mt-2 list-disc space-y-1 pl-5",children:[r.jsxs("li",{children:[r.jsx("strong",{children:"Tour Date Changes:"})," Any change request must be made at least 30 days before the original travel date."]}),r.jsxs("li",{children:[r.jsx("strong",{children:"Substitution:"})," You may transfer your booking to another traveler with written notice. Additional fees may apply."]})]})]}),r.jsxs("li",{children:[r.jsx("h3",{className:"font-semibold",children:"Travel Documents & Visa"}),r.jsxs("ul",{className:"mt-2 list-disc space-y-1 pl-5",children:[r.jsxs("li",{children:[r.jsx("strong",{children:"Visa Processing:"})," We will process your Bhutan visa after receiving your valid passport copy and full payment."]}),r.jsxs("li",{children:[r.jsx("strong",{children:"Passport Validity:"})," Your passport must be valid for at least 6 months from your date of entry."]}),r.jsx("li",{children:"We are not responsible for visa delays due to incomplete documents or late payments."})]})]}),r.jsxs("li",{children:[r.jsx("h3",{className:"font-semibold",children:"Services Included"}),r.jsx("p",{className:"mt-2",children:"Our tour packages typically include:"}),r.jsxs("ul",{className:"mt-2 list-disc columns-1 gap-6 pl-5 [column-fill:balance] sm:columns-2",children:[r.jsx("li",{children:"Visa processing"}),r.jsx("li",{children:"Sustainable Development Fee (SDF)"}),r.jsx("li",{children:"Licensed Bhutanese guide"}),r.jsx("li",{children:"Accommodation (3-star minimum, unless upgraded)"}),r.jsx("li",{children:"Meals (Breakfast and Dinner)"}),r.jsx("li",{children:"Transportation within Bhutan"}),r.jsx("li",{children:"Entry fees to monuments and attractions"})]}),r.jsxs("p",{className:"mt-2",children:[r.jsx("strong",{children:"Exclusions:"})," Flights to/from Bhutan, personal expenses, tips, travel insurance, and any services not specified in the itinerary."]})]}),r.jsxs("li",{children:[r.jsx("h3",{className:"font-semibold",children:"Travel Insurance"}),r.jsx("p",{className:"mt-2",children:"Comprehensive travel insurance covering medical emergencies, trip cancellations, and evacuation is mandatory."})]}),r.jsxs("li",{children:[r.jsx("h3",{className:"font-semibold",children:"Liability & Responsibility"}),r.jsxs("ul",{className:"mt-2 list-disc space-y-1 pl-5",children:[r.jsx("li",{children:"Delays, cancellations, or changes caused by natural disasters, weather, strikes, or political events."}),r.jsx("li",{children:"Loss of personal belongings, injury, or illness during the trip."}),r.jsx("li",{children:"Expenses due to missed connections, flight delays, or unforeseen circumstances."})]}),r.jsx("p",{className:"mt-2 text-xs text-gray-500",children:"We act only as a facilitator for transportation, hotels, and other suppliers."})]}),r.jsxs("li",{children:[r.jsx("h3",{className:"font-semibold",children:"Health & Safety"}),r.jsx("p",{className:"mt-2",children:"Please inform us of medical conditions or special requirements in advance. Bhutan's altitude requires reasonable physical fitness."})]}),r.jsxs("li",{children:[r.jsx("h3",{className:"font-semibold",children:"Code of Conduct"}),r.jsxs("ul",{className:"mt-2 list-disc space-y-1 pl-5",children:[r.jsx("li",{children:"Respect Bhutanese laws, culture, and traditions."}),r.jsx("li",{children:"Follow guide instructions for safety and environmental protection."}),r.jsx("li",{children:"Avoid activities that could harm the environment or local communities."})]})]}),r.jsxs("li",{children:[r.jsx("h3",{className:"font-semibold",children:"Privacy Policy"}),r.jsx("p",{className:"mt-2",children:"We respect your privacy. Personal information collected during booking is used only for processing your tour and is not shared with third parties."})]}),r.jsxs("li",{children:[r.jsx("h3",{className:"font-semibold",children:"Governing Law"}),r.jsx("p",{className:"mt-2",children:"These terms are governed by the laws of the Kingdom of Bhutan. Any disputes shall be settled in Bhutanese courts."})]})]})]}),r.jsx("div",{className:"flex items-center justify-end gap-3 border-t border-gray-200 bg-gray-50 px-6 py-4",children:r.jsx("button",{onClick:f,className:"cursor-pointer rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100",children:"Close"})})]})}):null),Fy=()=>{const[s,f]=ye.useState(!1),g="97517400369",w=encodeURIComponent("Hello, I would like to book a trip!"),H=/Android|iPhone|iPad|iPod|Opera Mini|IEMobile|WPDesktop/i.test(navigator.userAgent)?`https://wa.me/${g}?text=${w}`:`https://web.whatsapp.com/send?phone=${g}&text=${w}`;return r.jsxs("footer",{className:"relative bg-gradient-to-t from-gray-950 via-gray-900 to-gray-800 px-6 py-10 text-gray-300 md:px-12 lg:px-24",children:[r.jsxs("div",{className:"flex items-center justify-center gap-3",children:[r.jsx("img",{src:lu,alt:"Logo",className:"h-10 w-10 rounded"}),r.jsxs("div",{className:"flex flex-col items-center text-center leading-tight",children:[r.jsx("span",{className:"font-faculty text-2xl font-bold tracking-wider whitespace-nowrap text-white",children:"Druk Flightmode"}),r.jsx("span",{className:"font-faculty mt-0 text-sm leading-snug font-semibold tracking-wide text-white",children:"Tours and Travel"})]})]}),r.jsx("hr",{className:"my-6 border-gray-700"}),r.jsxs("div",{className:"relative flex flex-col items-center gap-6 text-xs md:flex-row md:justify-center md:gap-0",children:[r.jsxs("nav",{className:"flex flex-wrap justify-center gap-6 md:absolute md:top-1/2 md:left-0 md:-translate-y-1/2 md:justify-start",children:[["Home","Packages","Gallery"].map(z=>r.jsx("a",{href:`#${z.toLowerCase().replace(/\s/g,"")}`,className:"transition hover:text-yellow-400",children:z},z)),r.jsx("button",{onClick:()=>f(!0),className:"cursor-pointer rounded transition hover:text-yellow-400","aria-haspopup":"dialog","aria-controls":"privacy-policy-modal",children:"Terms & Policies"})]}),r.jsxs("div",{className:"text-center text-[11px] text-gray-500",children:["© ",new Date().getFullYear()," Druk Flightmode. All Rights Reserved."]}),r.jsxs("div",{className:"flex space-x-6 text-lg text-yellow-400 md:absolute md:top-1/2 md:right-0 md:-translate-y-1/2",children:[r.jsx("a",{href:"https://www.tiktok.com/@drukflightmode2",target:"_blank",rel:"noopener noreferrer","aria-label":"TikTok",className:"transform transition-transform hover:scale-110 hover:text-yellow-300",children:r.jsx(v0,{})}),r.jsx("a",{href:"https://www.facebook.com/profile.php?id=61577344169670",target:"_blank",rel:"noopener noreferrer","aria-label":"Facebook",className:"transform transition-transform hover:scale-110 hover:text-yellow-300",children:r.jsx(y0,{})}),r.jsx("a",{href:"https://www.instagram.com/drukflightmode_toursntravel_?igsh=ODNkdTBuYmVlbnhq",target:"_blank",rel:"noopener noreferrer","aria-label":"Instagram",className:"transform transition-transform hover:scale-110 hover:text-yellow-300",children:r.jsx(p0,{})}),r.jsx("a",{href:H,target:"_blank",rel:"noopener noreferrer","aria-label":"WhatsApp",className:"transform transition-transform hover:scale-110 hover:text-yellow-300",children:r.jsx(Bo,{})})]})]}),s&&r.jsx($y,{open:s,onClose:()=>f(!1)})]})},Gf=({className:s="",label:f="Book Your Trip Now"})=>r.jsx("div",{className:"flex items-center justify-center",children:r.jsxs("div",{className:"group relative inline-flex items-center justify-center gap-4",children:[r.jsx("div",{className:"absolute inset-0 rounded-full bg-gradient-to-r from-indigo-400 via-pink-400 to-yellow-300 opacity-40 blur-lg filter transition-all duration-1000 group-hover:opacity-70 group-hover:duration-200"}),r.jsxs("button",{onClick:()=>{var g;return(g=document.getElementById("book-appointment"))==null?void 0:g.scrollIntoView({behavior:"smooth"})},className:`font-faculty relative z-10 inline-flex cursor-pointer items-center justify-center rounded-full bg-white font-bold whitespace-nowrap text-gray-900 shadow transition-all duration-200 hover:scale-105 hover:bg-gray-100 hover:shadow-lg hover:shadow-yellow-200/30 ${s}`,children:[f,r.jsxs("svg",{"aria-hidden":"true",viewBox:"0 0 10 10",height:"18",width:"18",fill:"none",className:"mt-0.5 -mr-1 ml-2 stroke-black stroke-2",children:[r.jsx("path",{d:"M0 5h7",className:"opacity-0 transition group-hover:opacity-100"}),r.jsx("path",{d:"M1 1l4 4-4 4",className:"transition group-hover:translate-x-[3px]"})]})]})]})}),Vf=[{id:"home",name:"Home",icon:r.jsx(Wf,{className:"mr-2 inline-block align-middle"})},{id:"benefits",name:"Benefits",icon:r.jsx(u0,{className:"mr-2 inline-block align-middle"})},{id:"packages",name:"Packages",icon:r.jsx(e0,{className:"mr-2 inline-block align-middle"})},{id:"about-us",name:"About Us",icon:r.jsx(o0,{className:"mr-2 inline-block align-middle"})},{id:"gallery",name:"Gallery",icon:r.jsx(Km,{className:"mr-2 inline-block align-middle"})},{id:"testimonials",name:"Testimonials",icon:r.jsx(Fm,{className:"mr-2 inline-block align-middle"})}],qf=["bg-[rgba(19,22,26,0.6)]","bg-[rgba(19,22,26,0.75)]","bg-[rgba(19,22,26,0.85)]","bg-[rgba(19,22,26,0.95)]","bg-black"],Iy=({navDarkness:s})=>{const f=qf[s]||qf[0],[g,c]=ye.useState(!1),[w,O]=ye.useState("home");ye.useEffect(()=>{const z=document.querySelectorAll("section[id]"),b=new window.IntersectionObserver(y=>{const M=y.find(P=>P.isIntersecting);M&&O(M.target.id)},{threshold:.1});return z.forEach(y=>b.observe(y)),()=>z.forEach(y=>b.unobserve(y))},[]);const H=z=>{const b=document.getElementById(z);b&&b.scrollIntoView({behavior:"smooth",block:"start"}),c(!1)};return r.jsxs("div",{children:[r.jsxs("div",{className:`fixed top-0 z-50 hidden w-full items-center justify-between px-6 py-4 lg:flex ${f} backdrop-blur-md`,children:[r.jsxs("div",{className:"flex items-center gap-3",children:[r.jsx("img",{src:lu,alt:"Logo",className:"h-10 w-10 rounded md:h-14 md:w-14"}),r.jsxs("div",{className:"flex flex-col items-center text-center leading-tight",children:[r.jsx("span",{className:"font-faculty text-2xl font-bold tracking-wider whitespace-nowrap text-white md:text-4xl",children:"Druk Flightmode"}),r.jsx("span",{className:"font-faculty mt-0 text-base leading-snug font-semibold tracking-wide text-white/90 md:text-xl",children:"Tours and Travel"})]})]}),r.jsxs("div",{className:"font-montserrat flex items-center gap-4 text-xl text-white",children:[Vf.map(z=>r.jsx("a",{href:`#${z.id}`,className:`hover:text-softwhite cursor-pointer font-bold whitespace-nowrap transition-colors duration-200 ${w===z.id?"active text-white":"text-neutral-400"}`,onClick:b=>{b.preventDefault(),H(z.id)},children:z.name},z.id)),r.jsx(Gf,{className:"ml-4 px-4 py-3"})]})]}),!g&&r.jsx("div",{className:`fixed top-0 z-50 flex w-full items-center justify-between px-6 py-4 lg:hidden ${f} backdrop-blur-md`,children:r.jsxs("div",{className:"flex items-center gap-3",children:[r.jsx("img",{src:lu,alt:"Logo",className:"h-10 w-10 rounded"}),r.jsxs("div",{className:"flex flex-col items-center text-center leading-tight",children:[r.jsx("span",{className:"font-faculty text-2xl font-bold tracking-wider whitespace-nowrap text-white",children:"Druk Flightmode"}),r.jsx("span",{className:"font-faculty mt-0 text-base leading-snug font-semibold tracking-wide text-white/90 md:text-xl",children:"Tours and Travel"})]})]})}),r.jsx("div",{className:"fixed top-4 right-4 z-50 flex h-10 w-10 items-center justify-center transition-colors duration-300 lg:hidden",children:r.jsxs("button",{onClick:()=>c(!g),children:[r.jsx("div",{className:`mb-2 h-1 w-8 rounded-full bg-white transition-all duration-500 ease-in-out ${g?"opacity-0":""}`}),r.jsx("div",{className:`absolute h-1 w-8 rounded-full bg-white transition-all duration-500 ease-in-out ${g?"rotate-45":""}`}),r.jsx("div",{className:`h-1 w-8 rounded-full bg-white transition-all duration-500 ease-in-out ${g?"-rotate-45":""}`}),r.jsx("div",{className:`mt-2 h-1 w-8 rounded-full bg-white transition-all duration-500 ease-in-out ${g?"opacity-0":""}`})]})}),r.jsx("div",{className:`fixed inset-0 z-40 flex flex-col bg-neutral-900 text-white transition-transform duration-500 ease-in-out lg:hidden ${g?"translate-x-0":"-translate-y-full"} p-2 sm:p-8`,children:r.jsx("div",{className:"m-8 flex-1 overflow-y-auto",children:r.jsxs("div",{className:"flex flex-col items-center",children:[r.jsx("img",{src:lu,alt:"Logo",className:"mx-auto h-28 w-28 sm:h-32 sm:w-32 md:h-40 md:w-40"}),r.jsxs("div",{className:"mt-4 flex flex-col items-center text-center leading-tight",children:[r.jsx("span",{className:"font-faculty text-center text-2xl font-bold tracking-wider text-white sm:text-3xl md:text-5xl",children:"Druk Flightmode"}),r.jsx("span",{className:"font-faculty mt-0 text-base leading-snug font-semibold tracking-wide text-white/90 md:text-xl",children:"Tours and Travel"})]}),r.jsx(Gf,{className:"m-4 px-6 py-3 text-base sm:text-lg"}),r.jsx("div",{className:"mt-4 flex w-full flex-col items-center gap-4",children:Vf.map(z=>r.jsxs(La.Fragment,{children:[r.jsxs("a",{href:`#${z.id}`,className:`hover:text-softwhite flex w-full items-center gap-3 px-6 py-4 text-center text-lg font-bold transition-colors duration-200 sm:text-xl ${w===z.id?"active text-white":"text-neutral-400"}`,onClick:b=>{b.preventDefault(),H(z.id)},children:[z.icon,r.jsx("span",{className:"flex-1 text-left",children:z.name})]}),r.jsx("hr",{className:"w-full border-neutral-600"})]},z.id))})]})})})]})},e1=()=>{const[s,f]=ye.useState(0);return ye.useEffect(()=>{var g;history.replaceState(null,"",window.location.pathname+window.location.search),(g=document.getElementById("home"))==null||g.scrollIntoView({behavior:"smooth",block:"start"})},[]),ye.useEffect(()=>{const g=()=>{const c=window.scrollY,O=Math.min([0,50,100,150,200].filter(H=>c>H).length,4);f(O)};return window.addEventListener("scroll",g),()=>window.removeEventListener("scroll",g)},[]),r.jsx("div",{children:r.jsxs(km,{children:[r.jsx(Iy,{navDarkness:s}),r.jsx(Wy,{}),r.jsx(Fy,{})]})})};Sm.createRoot(document.getElementById("root")).render(r.jsx(ye.StrictMode,{children:r.jsx(e1,{})}));
