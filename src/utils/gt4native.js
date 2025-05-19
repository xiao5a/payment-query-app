"use strict";
const it = "0.3.1";
var ft = typeof globalThis != "undefined" ? globalThis : typeof window != "undefined" ? window : typeof global != "undefined" ? global : typeof self != "undefined" ? self : {};

function lt(f) {
    return f && f.__esModule && Object.prototype.hasOwnProperty.call(f, "default") ? f.default : f
}

function ut(f) {
    if (f.__esModule) return f;
    var l = f.default;
    if (typeof l == "function") {
        var s = function m() {
            return this instanceof m ? Reflect.construct(l, arguments, this.constructor) : l.apply(this, arguments)
        };
        s.prototype = l.prototype
    } else s = {};
    return Object.defineProperty(s, "__esModule", {
        value: !0
    }), Object.keys(f).forEach(function(m) {
        var D = Object.getOwnPropertyDescriptor(f, m);
        Object.defineProperty(s, m, D.get ? D : {
            enumerable: !0,
            get: function() {
                return f[m]
            }
        })
    }), s
}
var xe, mr;

function ct() {
    return mr || (mr = 1, xe = Error), xe
}
var Fe, hr;

function pt() {
    return hr || (hr = 1, Fe = EvalError), Fe
}
var De, gr;

function st() {
    return gr || (gr = 1, De = RangeError), De
}
var _e, Sr;

function yt() {
    return Sr || (Sr = 1, _e = ReferenceError), _e
}
var Ne, br;

function Jr() {
    return br || (br = 1, Ne = SyntaxError), Ne
}
var $e, wr;

function de() {
    return wr || (wr = 1, $e = TypeError), $e
}
var Te, Ar;

function dt() {
    return Ar || (Ar = 1, Te = URIError), Te
}
var Be, Or;

function vt() {
    return Or || (Or = 1, Be = function() {
        if (typeof Symbol != "function" || typeof Object.getOwnPropertySymbols != "function") return !1;
        if (typeof Symbol.iterator == "symbol") return !0;
        var l = {},
            s = Symbol("test"),
            m = Object(s);
        if (typeof s == "string" || Object.prototype.toString.call(s) !== "[object Symbol]" || Object.prototype.toString.call(m) !== "[object Symbol]") return !1;
        var D = 42;
        l[s] = D;
        for (s in l) return !1;
        if (typeof Object.keys == "function" && Object.keys(l).length !== 0 || typeof Object.getOwnPropertyNames == "function" && Object.getOwnPropertyNames(l).length !== 0) return !1;
        var O = Object.getOwnPropertySymbols(l);
        if (O.length !== 1 || O[0] !== s || !Object.prototype.propertyIsEnumerable.call(l, s)) return !1;
        if (typeof Object.getOwnPropertyDescriptor == "function") {
            var x = Object.getOwnPropertyDescriptor(l, s);
            if (x.value !== D || x.enumerable !== !0) return !1
        }
        return !0
    }), Be
}
var Me, Er;

function mt() {
    if (Er) return Me;
    Er = 1;
    var f = typeof Symbol != "undefined" && Symbol,
        l = vt();
    return Me = function() {
        return typeof f != "function" || typeof Symbol != "function" || typeof f("foo") != "symbol" || typeof Symbol("bar") != "symbol" ? !1 : l()
    }, Me
}
var Ce, Pr;

function ht() {
    if (Pr) return Ce;
    Pr = 1;
    var f = {
            __proto__: null,
            foo: {}
        },
        l = Object;
    return Ce = function() {
        return {
            __proto__: f
        }.foo === f.foo && !(f instanceof l)
    }, Ce
}
var qe, Rr;

function gt() {
    if (Rr) return qe;
    Rr = 1;
    var f = "Function.prototype.bind called on incompatible ",
        l = Object.prototype.toString,
        s = Math.max,
        m = "[object Function]",
        D = function(R, P) {
            for (var S = [], I = 0; I < R.length; I += 1) S[I] = R[I];
            for (var b = 0; b < P.length; b += 1) S[b + R.length] = P[b];
            return S
        },
        O = function(R, P) {
            for (var S = [], I = P, b = 0; I < R.length; I += 1, b += 1) S[b] = R[I];
            return S
        },
        x = function(N, R) {
            for (var P = "", S = 0; S < N.length; S += 1) P += N[S], S + 1 < N.length && (P += R);
            return P
        };
    return qe = function(R) {
        var P = this;
        if (typeof P != "function" || l.apply(P) !== m) throw new TypeError(f + P);
        for (var S = O(arguments, 1), I, b = function() {
                if (this instanceof I) {
                    var o = P.apply(this, D(S, arguments));
                    return Object(o) === o ? o : this
                }
                return P.apply(R, D(S, arguments))
            }, c = s(0, P.length - S.length), E = [], y = 0; y < c; y++) E[y] = "$" + y;
        if (I = Function("binder", "return function (" + x(E, ",") + "){ return binder.apply(this,arguments); }")(b), P.prototype) {
            var t = function() {};
            t.prototype = P.prototype, I.prototype = new t, t.prototype = null
        }
        return I
    }, qe
}
var Ge, Ir;

function tr() {
    if (Ir) return Ge;
    Ir = 1;
    var f = gt();
    return Ge = Function.prototype.bind || f, Ge
}
var Ue, xr;

function St() {
    if (xr) return Ue;
    xr = 1;
    var f = Function.prototype.call,
        l = Object.prototype.hasOwnProperty,
        s = tr();
    return Ue = s.call(f, l), Ue
}
var Le, Fr;

function pe() {
    if (Fr) return Le;
    Fr = 1;
    var f, l = ct(),
        s = pt(),
        m = st(),
        D = yt(),
        O = Jr(),
        x = de(),
        N = dt(),
        R = Function,
        P = function(G) {
            try {
                return R('"use strict"; return (' + G + ").constructor;")()
            } catch (w) {}
        },
        S = Object.getOwnPropertyDescriptor;
    if (S) try {
        S({}, "")
    } catch (G) {
        S = null
    }
    var I = function() {
            throw new x
        },
        b = S ? function() {
            try {
                return arguments.callee, I
            } catch (G) {
                try {
                    return S(arguments, "callee").get
                } catch (w) {
                    return I
                }
            }
        }() : I,
        c = mt()(),
        E = ht()(),
        y = Object.getPrototypeOf || (E ? function(G) {
            return G.__proto__
        } : null),
        t = {},
        o = typeof Uint8Array == "undefined" || !y ? f : y(Uint8Array),
        a = {
            __proto__: null,
            "%AggregateError%": typeof AggregateError == "undefined" ? f : AggregateError,
            "%Array%": Array,
            "%ArrayBuffer%": typeof ArrayBuffer == "undefined" ? f : ArrayBuffer,
            "%ArrayIteratorPrototype%": c && y ? y([][Symbol.iterator]()) : f,
            "%AsyncFromSyncIteratorPrototype%": f,
            "%AsyncFunction%": t,
            "%AsyncGenerator%": t,
            "%AsyncGeneratorFunction%": t,
            "%AsyncIteratorPrototype%": t,
            "%Atomics%": typeof Atomics == "undefined" ? f : Atomics,
            "%BigInt%": typeof BigInt == "undefined" ? f : BigInt,
            "%BigInt64Array%": typeof BigInt64Array == "undefined" ? f : BigInt64Array,
            "%BigUint64Array%": typeof BigUint64Array == "undefined" ? f : BigUint64Array,
            "%Boolean%": Boolean,
            "%DataView%": typeof DataView == "undefined" ? f : DataView,
            "%Date%": Date,
            "%decodeURI%": decodeURI,
            "%decodeURIComponent%": decodeURIComponent,
            "%encodeURI%": encodeURI,
            "%encodeURIComponent%": encodeURIComponent,
            "%Error%": l,
            "%eval%": eval,
            "%EvalError%": s,
            "%Float32Array%": typeof Float32Array == "undefined" ? f : Float32Array,
            "%Float64Array%": typeof Float64Array == "undefined" ? f : Float64Array,
            "%FinalizationRegistry%": typeof FinalizationRegistry == "undefined" ? f : FinalizationRegistry,
            "%Function%": R,
            "%GeneratorFunction%": t,
            "%Int8Array%": typeof Int8Array == "undefined" ? f : Int8Array,
            "%Int16Array%": typeof Int16Array == "undefined" ? f : Int16Array,
            "%Int32Array%": typeof Int32Array == "undefined" ? f : Int32Array,
            "%isFinite%": isFinite,
            "%isNaN%": isNaN,
            "%IteratorPrototype%": c && y ? y(y([][Symbol.iterator]())) : f,
            "%JSON%": typeof JSON == "object" ? JSON : f,
            "%Map%": typeof Map == "undefined" ? f : Map,
            "%MapIteratorPrototype%": typeof Map == "undefined" || !c || !y ? f : y(new Map()[Symbol.iterator]()),
            "%Math%": Math,
            "%Number%": Number,
            "%Object%": Object,
            "%parseFloat%": parseFloat,
            "%parseInt%": parseInt,
            "%Promise%": typeof Promise == "undefined" ? f : Promise,
            "%Proxy%": typeof Proxy == "undefined" ? f : Proxy,
            "%RangeError%": m,
            "%ReferenceError%": D,
            "%Reflect%": typeof Reflect == "undefined" ? f : Reflect,
            "%RegExp%": RegExp,
            "%Set%": typeof Set == "undefined" ? f : Set,
            "%SetIteratorPrototype%": typeof Set == "undefined" || !c || !y ? f : y(new Set()[Symbol.iterator]()),
            "%SharedArrayBuffer%": typeof SharedArrayBuffer == "undefined" ? f : SharedArrayBuffer,
            "%String%": String,
            "%StringIteratorPrototype%": c && y ? y("" [Symbol.iterator]()) : f,
            "%Symbol%": c ? Symbol : f,
            "%SyntaxError%": O,
            "%ThrowTypeError%": b,
            "%TypedArray%": o,
            "%TypeError%": x,
            "%Uint8Array%": typeof Uint8Array == "undefined" ? f : Uint8Array,
            "%Uint8ClampedArray%": typeof Uint8ClampedArray == "undefined" ? f : Uint8ClampedArray,
            "%Uint16Array%": typeof Uint16Array == "undefined" ? f : Uint16Array,
            "%Uint32Array%": typeof Uint32Array == "undefined" ? f : Uint32Array,
            "%URIError%": N,
            "%WeakMap%": typeof WeakMap == "undefined" ? f : WeakMap,
            "%WeakRef%": typeof WeakRef == "undefined" ? f : WeakRef,
            "%WeakSet%": typeof WeakSet == "undefined" ? f : WeakSet
        };
    if (y) try {
        null.error
    } catch (G) {
        var u = y(y(G));
        a["%Error.prototype%"] = u
    }
    var d = function G(w) {
            var M;
            if (w === "%AsyncFunction%") M = P("async function () {}");
            else if (w === "%GeneratorFunction%") M = P("function* () {}");
            else if (w === "%AsyncGeneratorFunction%") M = P("async function* () {}");
            else if (w === "%AsyncGenerator%") {
                var C = G("%AsyncGeneratorFunction%");
                C && (M = C.prototype)
            } else if (w === "%AsyncIteratorPrototype%") {
                var L = G("%AsyncGenerator%");
                L && y && (M = y(L.prototype))
            }
            return a[w] = M, M
        },
        p = {
            __proto__: null,
            "%ArrayBufferPrototype%": ["ArrayBuffer", "prototype"],
            "%ArrayPrototype%": ["Array", "prototype"],
            "%ArrayProto_entries%": ["Array", "prototype", "entries"],
            "%ArrayProto_forEach%": ["Array", "prototype", "forEach"],
            "%ArrayProto_keys%": ["Array", "prototype", "keys"],
            "%ArrayProto_values%": ["Array", "prototype", "values"],
            "%AsyncFunctionPrototype%": ["AsyncFunction", "prototype"],
            "%AsyncGenerator%": ["AsyncGeneratorFunction", "prototype"],
            "%AsyncGeneratorPrototype%": ["AsyncGeneratorFunction", "prototype", "prototype"],
            "%BooleanPrototype%": ["Boolean", "prototype"],
            "%DataViewPrototype%": ["DataView", "prototype"],
            "%DatePrototype%": ["Date", "prototype"],
            "%ErrorPrototype%": ["Error", "prototype"],
            "%EvalErrorPrototype%": ["EvalError", "prototype"],
            "%Float32ArrayPrototype%": ["Float32Array", "prototype"],
            "%Float64ArrayPrototype%": ["Float64Array", "prototype"],
            "%FunctionPrototype%": ["Function", "prototype"],
            "%Generator%": ["GeneratorFunction", "prototype"],
            "%GeneratorPrototype%": ["GeneratorFunction", "prototype", "prototype"],
            "%Int8ArrayPrototype%": ["Int8Array", "prototype"],
            "%Int16ArrayPrototype%": ["Int16Array", "prototype"],
            "%Int32ArrayPrototype%": ["Int32Array", "prototype"],
            "%JSONParse%": ["JSON", "parse"],
            "%JSONStringify%": ["JSON", "stringify"],
            "%MapPrototype%": ["Map", "prototype"],
            "%NumberPrototype%": ["Number", "prototype"],
            "%ObjectPrototype%": ["Object", "prototype"],
            "%ObjProto_toString%": ["Object", "prototype", "toString"],
            "%ObjProto_valueOf%": ["Object", "prototype", "valueOf"],
            "%PromisePrototype%": ["Promise", "prototype"],
            "%PromiseProto_then%": ["Promise", "prototype", "then"],
            "%Promise_all%": ["Promise", "all"],
            "%Promise_reject%": ["Promise", "reject"],
            "%Promise_resolve%": ["Promise", "resolve"],
            "%RangeErrorPrototype%": ["RangeError", "prototype"],
            "%ReferenceErrorPrototype%": ["ReferenceError", "prototype"],
            "%RegExpPrototype%": ["RegExp", "prototype"],
            "%SetPrototype%": ["Set", "prototype"],
            "%SharedArrayBufferPrototype%": ["SharedArrayBuffer", "prototype"],
            "%StringPrototype%": ["String", "prototype"],
            "%SymbolPrototype%": ["Symbol", "prototype"],
            "%SyntaxErrorPrototype%": ["SyntaxError", "prototype"],
            "%TypedArrayPrototype%": ["TypedArray", "prototype"],
            "%TypeErrorPrototype%": ["TypeError", "prototype"],
            "%Uint8ArrayPrototype%": ["Uint8Array", "prototype"],
            "%Uint8ClampedArrayPrototype%": ["Uint8ClampedArray", "prototype"],
            "%Uint16ArrayPrototype%": ["Uint16Array", "prototype"],
            "%Uint32ArrayPrototype%": ["Uint32Array", "prototype"],
            "%URIErrorPrototype%": ["URIError", "prototype"],
            "%WeakMapPrototype%": ["WeakMap", "prototype"],
            "%WeakSetPrototype%": ["WeakSet", "prototype"]
        },
        g = tr(),
        r = St(),
        i = g.call(Function.call, Array.prototype.concat),
        h = g.call(Function.apply, Array.prototype.splice),
        v = g.call(Function.call, String.prototype.replace),
        F = g.call(Function.call, String.prototype.slice),
        A = g.call(Function.call, RegExp.prototype.exec),
        $ = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g,
        H = /\\(\\)?/g,
        B = function(w) {
            var M = F(w, 0, 1),
                C = F(w, -1);
            if (M === "%" && C !== "%") throw new O("invalid intrinsic syntax, expected closing `%`");
            if (C === "%" && M !== "%") throw new O("invalid intrinsic syntax, expected opening `%`");
            var L = [];
            return v(w, $, function(k, ee, U, Q) {
                L[L.length] = U ? v(Q, H, "$1") : ee || k
            }), L
        },
        K = function(w, M) {
            var C = w,
                L;
            if (r(p, C) && (L = p[C], C = "%" + L[0] + "%"), r(a, C)) {
                var k = a[C];
                if (k === t && (k = d(C)), typeof k == "undefined" && !M) throw new x("intrinsic " + w + " exists, but is not available. Please file an issue!");
                return {
                    alias: L,
                    name: C,
                    value: k
                }
            }
            throw new O("intrinsic " + w + " does not exist!")
        };
    return Le = function(w, M) {
        if (typeof w != "string" || w.length === 0) throw new x("intrinsic name must be a non-empty string");
        if (arguments.length > 1 && typeof M != "boolean") throw new x('"allowMissing" argument must be a boolean');
        if (A(/^%?[^%]*%?$/, w) === null) throw new O("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
        var C = B(w),
            L = C.length > 0 ? C[0] : "",
            k = K("%" + L + "%", M),
            ee = k.name,
            U = k.value,
            Q = !1,
            ne = k.alias;
        ne && (L = ne[0], h(C, i([0, 1], ne)));
        for (var ae = 1, j = !0; ae < C.length; ae += 1) {
            var J = C[ae],
                V = F(J, 0, 1),
                re = F(J, -1);
            if ((V === '"' || V === "'" || V === "`" || re === '"' || re === "'" || re === "`") && V !== re) throw new O("property names with quotes must have matching quotes");
            if ((J === "constructor" || !j) && (Q = !0), L += "." + J, ee = "%" + L + "%", r(a, ee)) U = a[ee];
            else if (U != null) {
                if (!(J in U)) {
                    if (!M) throw new x("base intrinsic for " + w + " exists, but the property is not available.");
                    return
                }
                if (S && ae + 1 >= C.length) {
                    var te = S(U, J);
                    j = !!te, j && "get" in te && !("originalValue" in te.get) ? U = te.get : U = U[J]
                } else j = r(U, J), U = U[J];
                j && !Q && (a[ee] = U)
            }
        }
        return U
    }, Le
}
var We = {
        exports: {}
    },
    He, Dr;

function nr() {
    if (Dr) return He;
    Dr = 1;
    var f = pe(),
        l = f("%Object.defineProperty%", !0) || !1;
    if (l) try {
        l({}, "a", {
            value: 1
        })
    } catch (s) {
        l = !1
    }
    return He = l, He
}
var ke, _r;

function Vr() {
    if (_r) return ke;
    _r = 1;
    var f = pe(),
        l = f("%Object.getOwnPropertyDescriptor%", !0);
    if (l) try {
        l([], "length")
    } catch (s) {
        l = null
    }
    return ke = l, ke
}
var Je, Nr;

function bt() {
    if (Nr) return Je;
    Nr = 1;
    var f = nr(),
        l = Jr(),
        s = de(),
        m = Vr();
    return Je = function(O, x, N) {
        if (!O || typeof O != "object" && typeof O != "function") throw new s("`obj` must be an object or a function`");
        if (typeof x != "string" && typeof x != "symbol") throw new s("`property` must be a string or a symbol`");
        if (arguments.length > 3 && typeof arguments[3] != "boolean" && arguments[3] !== null) throw new s("`nonEnumerable`, if provided, must be a boolean or null");
        if (arguments.length > 4 && typeof arguments[4] != "boolean" && arguments[4] !== null) throw new s("`nonWritable`, if provided, must be a boolean or null");
        if (arguments.length > 5 && typeof arguments[5] != "boolean" && arguments[5] !== null) throw new s("`nonConfigurable`, if provided, must be a boolean or null");
        if (arguments.length > 6 && typeof arguments[6] != "boolean") throw new s("`loose`, if provided, must be a boolean");
        var R = arguments.length > 3 ? arguments[3] : null,
            P = arguments.length > 4 ? arguments[4] : null,
            S = arguments.length > 5 ? arguments[5] : null,
            I = arguments.length > 6 ? arguments[6] : !1,
            b = !!m && m(O, x);
        if (f) f(O, x, {
            configurable: S === null && b ? b.configurable : !S,
            enumerable: R === null && b ? b.enumerable : !R,
            value: N,
            writable: P === null && b ? b.writable : !P
        });
        else if (I || !R && !P && !S) O[x] = N;
        else throw new l("This environment does not support defining a property as non-configurable, non-writable, or non-enumerable.")
    }, Je
}
var Ve, $r;

function wt() {
    if ($r) return Ve;
    $r = 1;
    var f = nr(),
        l = function() {
            return !!f
        };
    return l.hasArrayLengthDefineBug = function() {
        if (!f) return null;
        try {
            return f([], "length", {
                value: 1
            }).length !== 1
        } catch (m) {
            return !0
        }
    }, Ve = l, Ve
}
var ze, Tr;

function At() {
    if (Tr) return ze;
    Tr = 1;
    var f = pe(),
        l = bt(),
        s = wt()(),
        m = Vr(),
        D = de(),
        O = f("%Math.floor%");
    return ze = function(N, R) {
        if (typeof N != "function") throw new D("`fn` is not a function");
        if (typeof R != "number" || R < 0 || R > 4294967295 || O(R) !== R) throw new D("`length` must be a positive 32-bit integer");
        var P = arguments.length > 2 && !!arguments[2],
            S = !0,
            I = !0;
        if ("length" in N && m) {
            var b = m(N, "length");
            b && !b.configurable && (S = !1), b && !b.writable && (I = !1)
        }
        return (S || I || !P) && (s ? l(N, "length", R, !0, !0) : l(N, "length", R)), N
    }, ze
}
var Br;

function Ot() {
    return Br || (Br = 1, function(f) {
        var l = tr(),
            s = pe(),
            m = At(),
            D = de(),
            O = s("%Function.prototype.apply%"),
            x = s("%Function.prototype.call%"),
            N = s("%Reflect.apply%", !0) || l.call(x, O),
            R = nr(),
            P = s("%Math.max%");
        f.exports = function(b) {
            if (typeof b != "function") throw new D("a function is required");
            var c = N(l, x, arguments);
            return m(c, 1 + P(0, b.length - (arguments.length - 1)), !0)
        };
        var S = function() {
            return N(l, O, arguments)
        };
        R ? R(f.exports, "apply", {
            value: S
        }) : f.exports.apply = S
    }(We)), We.exports
}
var Ke, Mr;

function Et() {
    if (Mr) return Ke;
    Mr = 1;
    var f = pe(),
        l = Ot(),
        s = l(f("String.prototype.indexOf"));
    return Ke = function(D, O) {
        var x = f(D, !!O);
        return typeof x == "function" && s(D, ".prototype.") > -1 ? l(x) : x
    }, Ke
}
const Pt = {},
    Rt = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Pt
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    It = ut(Rt);
var Qe, Cr;

function xt() {
    if (Cr) return Qe;
    Cr = 1;
    var f = typeof Map == "function" && Map.prototype,
        l = Object.getOwnPropertyDescriptor && f ? Object.getOwnPropertyDescriptor(Map.prototype, "size") : null,
        s = f && l && typeof l.get == "function" ? l.get : null,
        m = f && Map.prototype.forEach,
        D = typeof Set == "function" && Set.prototype,
        O = Object.getOwnPropertyDescriptor && D ? Object.getOwnPropertyDescriptor(Set.prototype, "size") : null,
        x = D && O && typeof O.get == "function" ? O.get : null,
        N = D && Set.prototype.forEach,
        R = typeof WeakMap == "function" && WeakMap.prototype,
        P = R ? WeakMap.prototype.has : null,
        S = typeof WeakSet == "function" && WeakSet.prototype,
        I = S ? WeakSet.prototype.has : null,
        b = typeof WeakRef == "function" && WeakRef.prototype,
        c = b ? WeakRef.prototype.deref : null,
        E = Boolean.prototype.valueOf,
        y = Object.prototype.toString,
        t = Function.prototype.toString,
        o = String.prototype.match,
        a = String.prototype.slice,
        u = String.prototype.replace,
        d = String.prototype.toUpperCase,
        p = String.prototype.toLowerCase,
        g = RegExp.prototype.test,
        r = Array.prototype.concat,
        i = Array.prototype.join,
        h = Array.prototype.slice,
        v = Math.floor,
        F = typeof BigInt == "function" ? BigInt.prototype.valueOf : null,
        A = Object.getOwnPropertySymbols,
        $ = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? Symbol.prototype.toString : null,
        H = typeof Symbol == "function" && typeof Symbol.iterator == "object",
        B = typeof Symbol == "function" && Symbol.toStringTag && (typeof Symbol.toStringTag === H || !0) ? Symbol.toStringTag : null,
        K = Object.prototype.propertyIsEnumerable,
        G = (typeof Reflect == "function" ? Reflect.getPrototypeOf : Object.getPrototypeOf) || ([].__proto__ === Array.prototype ? function(e) {
            return e.__proto__
        } : null);

    function w(e, n) {
        if (e === 1 / 0 || e === -1 / 0 || e !== e || e && e > -1e3 && e < 1e3 || g.call(/e/, n)) return n;
        var T = /[0-9](?=(?:[0-9]{3})+(?![0-9]))/g;
        if (typeof e == "number") {
            var q = e < 0 ? -v(-e) : v(e);
            if (q !== e) {
                var W = String(q),
                    _ = a.call(n, W.length + 1);
                return u.call(W, T, "$&_") + "." + u.call(u.call(_, /([0-9]{3})/g, "$&_"), /_$/, "")
            }
        }
        return u.call(n, T, "$&_")
    }
    var M = It,
        C = M.custom,
        L = re(C) ? C : null;
    Qe = function e(n, T, q, W) {
        var _ = T || {};
        if (Y(_, "quoteStyle") && _.quoteStyle !== "single" && _.quoteStyle !== "double") throw new TypeError('option "quoteStyle" must be "single" or "double"');
        if (Y(_, "maxStringLength") && (typeof _.maxStringLength == "number" ? _.maxStringLength < 0 && _.maxStringLength !== 1 / 0 : _.maxStringLength !== null)) throw new TypeError('option "maxStringLength", if provided, must be a positive integer, Infinity, or `null`');
        var oe = Y(_, "customInspect") ? _.customInspect : !0;
        if (typeof oe != "boolean" && oe !== "symbol") throw new TypeError("option \"customInspect\", if provided, must be `true`, `false`, or `'symbol'`");
        if (Y(_, "indent") && _.indent !== null && _.indent !== "	" && !(parseInt(_.indent, 10) === _.indent && _.indent > 0)) throw new TypeError('option "indent" must be "\\t", an integer > 0, or `null`');
        if (Y(_, "numericSeparator") && typeof _.numericSeparator != "boolean") throw new TypeError('option "numericSeparator", if provided, must be `true` or `false`');
        var fe = _.numericSeparator;
        if (typeof n == "undefined") return "undefined";
        if (n === null) return "null";
        if (typeof n == "boolean") return n ? "true" : "false";
        if (typeof n == "string") return ir(n, _);
        if (typeof n == "number") {
            if (n === 0) return 1 / 0 / n > 0 ? "0" : "-0";
            var z = String(n);
            return fe ? w(n, z) : z
        }
        if (typeof n == "bigint") {
            var ie = String(n) + "n";
            return fe ? w(n, ie) : ie
        }
        var we = typeof _.depth == "undefined" ? 5 : _.depth;
        if (typeof q == "undefined" && (q = 0), q >= we && we > 0 && typeof n == "object") return U(n) ? "[Array]" : "[Object]";
        var le = nt(_, q);
        if (typeof W == "undefined") W = [];
        else if (or(W, n) >= 0) return "[Circular]";

        function Z(ue, he, ot) {
            if (he && (W = h.call(W), W.push(he)), ot) {
                var vr = {
                    depth: _.depth
                };
                return Y(_, "quoteStyle") && (vr.quoteStyle = _.quoteStyle), e(ue, vr, q + 1, W)
            }
            return e(ue, _, q + 1, W)
        }
        if (typeof n == "function" && !ne(n)) {
            var lr = Kr(n),
                ur = ve(n, Z);
            return "[Function" + (lr ? ": " + lr : " (anonymous)") + "]" + (ur.length > 0 ? " { " + i.call(ur, ", ") + " }" : "")
        }
        if (re(n)) {
            var cr = H ? u.call(String(n), /^(Symbol\(.*\))_[^)]*$/, "$1") : $.call(n);
            return typeof n == "object" && !H ? se(cr) : cr
        }
        if (et(n)) {
            for (var ye = "<" + p.call(String(n.nodeName)), Ae = n.attributes || [], me = 0; me < Ae.length; me++) ye += " " + Ae[me].name + "=" + k(ee(Ae[me].value), "double", _);
            return ye += ">", n.childNodes && n.childNodes.length && (ye += "..."), ye += "</" + p.call(String(n.nodeName)) + ">", ye
        }
        if (U(n)) {
            if (n.length === 0) return "[]";
            var Oe = ve(n, Z);
            return le && !tt(Oe) ? "[" + be(Oe, le) + "]" : "[ " + i.call(Oe, ", ") + " ]"
        }
        if (ae(n)) {
            var Ee = ve(n, Z);
            return !("cause" in Error.prototype) && "cause" in n && !K.call(n, "cause") ? "{ [" + String(n) + "] " + i.call(r.call("[cause]: " + Z(n.cause), Ee), ", ") + " }" : Ee.length === 0 ? "[" + String(n) + "]" : "{ [" + String(n) + "] " + i.call(Ee, ", ") + " }"
        }
        if (typeof n == "object" && oe) {
            if (L && typeof n[L] == "function" && M) return M(n, {
                depth: we - q
            });
            if (oe !== "symbol" && typeof n.inspect == "function") return n.inspect()
        }
        if (Qr(n)) {
            var pr = [];
            return m && m.call(n, function(ue, he) {
                pr.push(Z(he, n, !0) + " => " + Z(ue, n))
            }), fr("Map", s.call(n), pr, le)
        }
        if (Yr(n)) {
            var sr = [];
            return N && N.call(n, function(ue) {
                sr.push(Z(ue, n))
            }), fr("Set", x.call(n), sr, le)
        }
        if (jr(n)) return Se("WeakMap");
        if (Zr(n)) return Se("WeakSet");
        if (Xr(n)) return Se("WeakRef");
        if (J(n)) return se(Z(Number(n)));
        if (te(n)) return se(Z(F.call(n)));
        if (V(n)) return se(E.call(n));
        if (j(n)) return se(Z(String(n)));
        if (typeof window != "undefined" && n === window) return "{ [object Window] }";
        if (n === ft) return "{ [object globalThis] }";
        if (!Q(n) && !ne(n)) {
            var Pe = ve(n, Z),
                yr = G ? G(n) === Object.prototype : n instanceof Object || n.constructor === Object,
                Re = n instanceof Object ? "" : "null prototype",
                dr = !yr && B && Object(n) === n && B in n ? a.call(X(n), 8, -1) : Re ? "Object" : "",
                at = yr || typeof n.constructor != "function" ? "" : n.constructor.name ? n.constructor.name + " " : "",
                Ie = at + (dr || Re ? "[" + i.call(r.call([], dr || [], Re || []), ": ") + "] " : "");
            return Pe.length === 0 ? Ie + "{}" : le ? Ie + "{" + be(Pe, le) + "}" : Ie + "{ " + i.call(Pe, ", ") + " }"
        }
        return String(n)
    };

    function k(e, n, T) {
        var q = (T.quoteStyle || n) === "double" ? '"' : "'";
        return q + e + q
    }

    function ee(e) {
        return u.call(String(e), /"/g, "&quot;")
    }

    function U(e) {
        return X(e) === "[object Array]" && (!B || !(typeof e == "object" && B in e))
    }

    function Q(e) {
        return X(e) === "[object Date]" && (!B || !(typeof e == "object" && B in e))
    }

    function ne(e) {
        return X(e) === "[object RegExp]" && (!B || !(typeof e == "object" && B in e))
    }

    function ae(e) {
        return X(e) === "[object Error]" && (!B || !(typeof e == "object" && B in e))
    }

    function j(e) {
        return X(e) === "[object String]" && (!B || !(typeof e == "object" && B in e))
    }

    function J(e) {
        return X(e) === "[object Number]" && (!B || !(typeof e == "object" && B in e))
    }

    function V(e) {
        return X(e) === "[object Boolean]" && (!B || !(typeof e == "object" && B in e))
    }

    function re(e) {
        if (H) return e && typeof e == "object" && e instanceof Symbol;
        if (typeof e == "symbol") return !0;
        if (!e || typeof e != "object" || !$) return !1;
        try {
            return $.call(e), !0
        } catch (n) {}
        return !1
    }

    function te(e) {
        if (!e || typeof e != "object" || !F) return !1;
        try {
            return F.call(e), !0
        } catch (n) {}
        return !1
    }
    var ge = Object.prototype.hasOwnProperty || function(e) {
        return e in this
    };

    function Y(e, n) {
        return ge.call(e, n)
    }

    function X(e) {
        return y.call(e)
    }

    function Kr(e) {
        if (e.name) return e.name;
        var n = o.call(t.call(e), /^function\s*([\w$]+)/);
        return n ? n[1] : null
    }

    function or(e, n) {
        if (e.indexOf) return e.indexOf(n);
        for (var T = 0, q = e.length; T < q; T++)
            if (e[T] === n) return T;
        return -1
    }

    function Qr(e) {
        if (!s || !e || typeof e != "object") return !1;
        try {
            s.call(e);
            try {
                x.call(e)
            } catch (n) {
                return !0
            }
            return e instanceof Map
        } catch (n) {}
        return !1
    }

    function jr(e) {
        if (!P || !e || typeof e != "object") return !1;
        try {
            P.call(e, P);
            try {
                I.call(e, I)
            } catch (n) {
                return !0
            }
            return e instanceof WeakMap
        } catch (n) {}
        return !1
    }

    function Xr(e) {
        if (!c || !e || typeof e != "object") return !1;
        try {
            return c.call(e), !0
        } catch (n) {}
        return !1
    }

    function Yr(e) {
        if (!x || !e || typeof e != "object") return !1;
        try {
            x.call(e);
            try {
                s.call(e)
            } catch (n) {
                return !0
            }
            return e instanceof Set
        } catch (n) {}
        return !1
    }

    function Zr(e) {
        if (!I || !e || typeof e != "object") return !1;
        try {
            I.call(e, I);
            try {
                P.call(e, P)
            } catch (n) {
                return !0
            }
            return e instanceof WeakSet
        } catch (n) {}
        return !1
    }

    function et(e) {
        return !e || typeof e != "object" ? !1 : typeof HTMLElement != "undefined" && e instanceof HTMLElement ? !0 : typeof e.nodeName == "string" && typeof e.getAttribute == "function"
    }

    function ir(e, n) {
        if (e.length > n.maxStringLength) {
            var T = e.length - n.maxStringLength,
                q = "... " + T + " more character" + (T > 1 ? "s" : "");
            return ir(a.call(e, 0, n.maxStringLength), n) + q
        }
        var W = u.call(u.call(e, /(['\\])/g, "\\$1"), /[\x00-\x1f]/g, rt);
        return k(W, "single", n)
    }

    function rt(e) {
        var n = e.charCodeAt(0),
            T = {
                8: "b",
                9: "t",
                10: "n",
                12: "f",
                13: "r"
            } [n];
        return T ? "\\" + T : "\\x" + (n < 16 ? "0" : "") + d.call(n.toString(16))
    }

    function se(e) {
        return "Object(" + e + ")"
    }

    function Se(e) {
        return e + " { ? }"
    }

    function fr(e, n, T, q) {
        var W = q ? be(T, q) : i.call(T, ", ");
        return e + " (" + n + ") {" + W + "}"
    }

    function tt(e) {
        for (var n = 0; n < e.length; n++)
            if (or(e[n], `
`) >= 0) return !1;
        return !0
    }

    function nt(e, n) {
        var T;
        if (e.indent === "	") T = "	";
        else if (typeof e.indent == "number" && e.indent > 0) T = i.call(Array(e.indent + 1), " ");
        else return null;
        return {
            base: T,
            prev: i.call(Array(n + 1), T)
        }
    }

    function be(e, n) {
        if (e.length === 0) return "";
        var T = `
` + n.prev + n.base;
        return T + i.call(e, "," + T) + `
` + n.prev
    }

    function ve(e, n) {
        var T = U(e),
            q = [];
        if (T) {
            q.length = e.length;
            for (var W = 0; W < e.length; W++) q[W] = Y(e, W) ? n(e[W], e) : ""
        }
        var _ = typeof A == "function" ? A(e) : [],
            oe;
        if (H) {
            oe = {};
            for (var fe = 0; fe < _.length; fe++) oe["$" + _[fe]] = _[fe]
        }
        for (var z in e) Y(e, z) && (T && String(Number(z)) === z && z < e.length || H && oe["$" + z] instanceof Symbol || (g.call(/[^\w$]/, z) ? q.push(n(z, e) + ": " + n(e[z], e)) : q.push(z + ": " + n(e[z], e))));
        if (typeof A == "function")
            for (var ie = 0; ie < _.length; ie++) K.call(e, _[ie]) && q.push("[" + n(_[ie]) + "]: " + n(e[_[ie]], e));
        return q
    }
    return Qe
}
var je, qr;

function Ft() {
    if (qr) return je;
    qr = 1;
    var f = pe(),
        l = Et(),
        s = xt(),
        m = de(),
        D = f("%WeakMap%", !0),
        O = f("%Map%", !0),
        x = l("WeakMap.prototype.get", !0),
        N = l("WeakMap.prototype.set", !0),
        R = l("WeakMap.prototype.has", !0),
        P = l("Map.prototype.get", !0),
        S = l("Map.prototype.set", !0),
        I = l("Map.prototype.has", !0),
        b = function(t, o) {
            for (var a = t, u;
                (u = a.next) !== null; a = u)
                if (u.key === o) return a.next = u.next, u.next = t.next, t.next = u, u
        },
        c = function(t, o) {
            var a = b(t, o);
            return a && a.value
        },
        E = function(t, o, a) {
            var u = b(t, o);
            u ? u.value = a : t.next = {
                key: o,
                next: t.next,
                value: a
            }
        },
        y = function(t, o) {
            return !!b(t, o)
        };
    return je = function() {
        var o, a, u, d = {
            assert: function(p) {
                if (!d.has(p)) throw new m("Side channel does not contain " + s(p))
            },
            get: function(p) {
                if (D && p && (typeof p == "object" || typeof p == "function")) {
                    if (o) return x(o, p)
                } else if (O) {
                    if (a) return P(a, p)
                } else if (u) return c(u, p)
            },
            has: function(p) {
                if (D && p && (typeof p == "object" || typeof p == "function")) {
                    if (o) return R(o, p)
                } else if (O) {
                    if (a) return I(a, p)
                } else if (u) return y(u, p);
                return !1
            },
            set: function(p, g) {
                D && p && (typeof p == "object" || typeof p == "function") ? (o || (o = new D), N(o, p, g)) : O ? (a || (a = new O), S(a, p, g)) : (u || (u = {
                    key: {},
                    next: null
                }), E(u, p, g))
            }
        };
        return d
    }, je
}
var Xe, Gr;

function ar() {
    if (Gr) return Xe;
    Gr = 1;
    var f = String.prototype.replace,
        l = /%20/g,
        s = {
            RFC1738: "RFC1738",
            RFC3986: "RFC3986"
        };
    return Xe = {
        default: s.RFC3986,
        formatters: {
            RFC1738: function(m) {
                return f.call(m, l, "+")
            },
            RFC3986: function(m) {
                return String(m)
            }
        },
        RFC1738: s.RFC1738,
        RFC3986: s.RFC3986
    }, Xe
}
var Ye, Ur;

function zr() {
    if (Ur) return Ye;
    Ur = 1;
    var f = ar(),
        l = Object.prototype.hasOwnProperty,
        s = Array.isArray,
        m = function() {
            for (var t = [], o = 0; o < 256; ++o) t.push("%" + ((o < 16 ? "0" : "") + o.toString(16)).toUpperCase());
            return t
        }(),
        D = function(o) {
            for (; o.length > 1;) {
                var a = o.pop(),
                    u = a.obj[a.prop];
                if (s(u)) {
                    for (var d = [], p = 0; p < u.length; ++p) typeof u[p] != "undefined" && d.push(u[p]);
                    a.obj[a.prop] = d
                }
            }
        },
        O = function(o, a) {
            for (var u = a && a.plainObjects ? {
                    __proto__: null
                } : {}, d = 0; d < o.length; ++d) typeof o[d] != "undefined" && (u[d] = o[d]);
            return u
        },
        x = function t(o, a, u) {
            if (!a) return o;
            if (typeof a != "object" && typeof a != "function") {
                if (s(o)) o.push(a);
                else if (o && typeof o == "object")(u && (u.plainObjects || u.allowPrototypes) || !l.call(Object.prototype, a)) && (o[a] = !0);
                else return [o, a];
                return o
            }
            if (!o || typeof o != "object") return [o].concat(a);
            var d = o;
            return s(o) && !s(a) && (d = O(o, u)), s(o) && s(a) ? (a.forEach(function(p, g) {
                if (l.call(o, g)) {
                    var r = o[g];
                    r && typeof r == "object" && p && typeof p == "object" ? o[g] = t(r, p, u) : o.push(p)
                } else o[g] = p
            }), o) : Object.keys(a).reduce(function(p, g) {
                var r = a[g];
                return l.call(p, g) ? p[g] = t(p[g], r, u) : p[g] = r, p
            }, d)
        },
        N = function(o, a) {
            return Object.keys(a).reduce(function(u, d) {
                return u[d] = a[d], u
            }, o)
        },
        R = function(t, o, a) {
            var u = t.replace(/\+/g, " ");
            if (a === "iso-8859-1") return u.replace(/%[0-9a-f]{2}/gi, unescape);
            try {
                return decodeURIComponent(u)
            } catch (d) {
                return u
            }
        },
        P = 1024,
        S = function(o, a, u, d, p) {
            if (o.length === 0) return o;
            var g = o;
            if (typeof o == "symbol" ? g = Symbol.prototype.toString.call(o) : typeof o != "string" && (g = String(o)), u === "iso-8859-1") return escape(g).replace(/%u[0-9a-f]{4}/gi, function($) {
                return "%26%23" + parseInt($.slice(2), 16) + "%3B"
            });
            for (var r = "", i = 0; i < g.length; i += P) {
                for (var h = g.length >= P ? g.slice(i, i + P) : g, v = [], F = 0; F < h.length; ++F) {
                    var A = h.charCodeAt(F);
                    if (A === 45 || A === 46 || A === 95 || A === 126 || A >= 48 && A <= 57 || A >= 65 && A <= 90 || A >= 97 && A <= 122 || p === f.RFC1738 && (A === 40 || A === 41)) {
                        v[v.length] = h.charAt(F);
                        continue
                    }
                    if (A < 128) {
                        v[v.length] = m[A];
                        continue
                    }
                    if (A < 2048) {
                        v[v.length] = m[192 | A >> 6] + m[128 | A & 63];
                        continue
                    }
                    if (A < 55296 || A >= 57344) {
                        v[v.length] = m[224 | A >> 12] + m[128 | A >> 6 & 63] + m[128 | A & 63];
                        continue
                    }
                    F += 1, A = 65536 + ((A & 1023) << 10 | h.charCodeAt(F) & 1023), v[v.length] = m[240 | A >> 18] + m[128 | A >> 12 & 63] + m[128 | A >> 6 & 63] + m[128 | A & 63]
                }
                r += v.join("")
            }
            return r
        },
        I = function(o) {
            for (var a = [{
                    obj: {
                        o
                    },
                    prop: "o"
                }], u = [], d = 0; d < a.length; ++d)
                for (var p = a[d], g = p.obj[p.prop], r = Object.keys(g), i = 0; i < r.length; ++i) {
                    var h = r[i],
                        v = g[h];
                    typeof v == "object" && v !== null && u.indexOf(v) === -1 && (a.push({
                        obj: g,
                        prop: h
                    }), u.push(v))
                }
            return D(a), o
        },
        b = function(o) {
            return Object.prototype.toString.call(o) === "[object RegExp]"
        },
        c = function(o) {
            return !o || typeof o != "object" ? !1 : !!(o.constructor && o.constructor.isBuffer && o.constructor.isBuffer(o))
        },
        E = function(o, a) {
            return [].concat(o, a)
        },
        y = function(o, a) {
            if (s(o)) {
                for (var u = [], d = 0; d < o.length; d += 1) u.push(a(o[d]));
                return u
            }
            return a(o)
        };
    return Ye = {
        arrayToObject: O,
        assign: N,
        combine: E,
        compact: I,
        decode: R,
        encode: S,
        isBuffer: c,
        isRegExp: b,
        maybeMap: y,
        merge: x
    }, Ye
}
var Ze, Lr;

function Dt() {
    if (Lr) return Ze;
    Lr = 1;
    var f = Ft(),
        l = zr(),
        s = ar(),
        m = Object.prototype.hasOwnProperty,
        D = {
            brackets: function(t) {
                return t + "[]"
            },
            comma: "comma",
            indices: function(t, o) {
                return t + "[" + o + "]"
            },
            repeat: function(t) {
                return t
            }
        },
        O = Array.isArray,
        x = Array.prototype.push,
        N = function(y, t) {
            x.apply(y, O(t) ? t : [t])
        },
        R = Date.prototype.toISOString,
        P = s.default,
        S = {
            addQueryPrefix: !1,
            allowDots: !1,
            allowEmptyArrays: !1,
            arrayFormat: "indices",
            charset: "utf-8",
            charsetSentinel: !1,
            commaRoundTrip: !1,
            delimiter: "&",
            encode: !0,
            encodeDotInKeys: !1,
            encoder: l.encode,
            encodeValuesOnly: !1,
            filter: void 0,
            format: P,
            formatter: s.formatters[P],
            indices: !1,
            serializeDate: function(t) {
                return R.call(t)
            },
            skipNulls: !1,
            strictNullHandling: !1
        },
        I = function(t) {
            return typeof t == "string" || typeof t == "number" || typeof t == "boolean" || typeof t == "symbol" || typeof t == "bigint"
        },
        b = {},
        c = function y(t, o, a, u, d, p, g, r, i, h, v, F, A, $, H, B, K, G) {
            for (var w = t, M = G, C = 0, L = !1;
                (M = M.get(b)) !== void 0 && !L;) {
                var k = M.get(t);
                if (C += 1, typeof k != "undefined") {
                    if (k === C) throw new RangeError("Cyclic object value");
                    L = !0
                }
                typeof M.get(b) == "undefined" && (C = 0)
            }
            if (typeof h == "function" ? w = h(o, w) : w instanceof Date ? w = A(w) : a === "comma" && O(w) && (w = l.maybeMap(w, function(X) {
                    return X instanceof Date ? A(X) : X
                })), w === null) {
                if (p) return i && !B ? i(o, S.encoder, K, "key", $) : o;
                w = ""
            }
            if (I(w) || l.isBuffer(w)) {
                if (i) {
                    var ee = B ? o : i(o, S.encoder, K, "key", $);
                    return [H(ee) + "=" + H(i(w, S.encoder, K, "value", $))]
                }
                return [H(o) + "=" + H(String(w))]
            }
            var U = [];
            if (typeof w == "undefined") return U;
            var Q;
            if (a === "comma" && O(w)) B && i && (w = l.maybeMap(w, i)), Q = [{
                value: w.length > 0 ? w.join(",") || null : void 0
            }];
            else if (O(h)) Q = h;
            else {
                var ne = Object.keys(w);
                Q = v ? ne.sort(v) : ne
            }
            var ae = r ? String(o).replace(/\./g, "%2E") : String(o),
                j = u && O(w) && w.length === 1 ? ae + "[]" : ae;
            if (d && O(w) && w.length === 0) return j + "[]";
            for (var J = 0; J < Q.length; ++J) {
                var V = Q[J],
                    re = typeof V == "object" && V && typeof V.value != "undefined" ? V.value : w[V];
                if (!(g && re === null)) {
                    var te = F && r ? String(V).replace(/\./g, "%2E") : String(V),
                        ge = O(w) ? typeof a == "function" ? a(j, te) : j : j + (F ? "." + te : "[" + te + "]");
                    G.set(t, C);
                    var Y = f();
                    Y.set(b, G), N(U, y(re, ge, a, u, d, p, g, r, a === "comma" && B && O(w) ? null : i, h, v, F, A, $, H, B, K, Y))
                }
            }
            return U
        },
        E = function(t) {
            if (!t) return S;
            if (typeof t.allowEmptyArrays != "undefined" && typeof t.allowEmptyArrays != "boolean") throw new TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");
            if (typeof t.encodeDotInKeys != "undefined" && typeof t.encodeDotInKeys != "boolean") throw new TypeError("`encodeDotInKeys` option can only be `true` or `false`, when provided");
            if (t.encoder !== null && typeof t.encoder != "undefined" && typeof t.encoder != "function") throw new TypeError("Encoder has to be a function.");
            var o = t.charset || S.charset;
            if (typeof t.charset != "undefined" && t.charset !== "utf-8" && t.charset !== "iso-8859-1") throw new TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");
            var a = s.default;
            if (typeof t.format != "undefined") {
                if (!m.call(s.formatters, t.format)) throw new TypeError("Unknown format option provided.");
                a = t.format
            }
            var u = s.formatters[a],
                d = S.filter;
            (typeof t.filter == "function" || O(t.filter)) && (d = t.filter);
            var p;
            if (t.arrayFormat in D ? p = t.arrayFormat : "indices" in t ? p = t.indices ? "indices" : "repeat" : p = S.arrayFormat, "commaRoundTrip" in t && typeof t.commaRoundTrip != "boolean") throw new TypeError("`commaRoundTrip` must be a boolean, or absent");
            var g = typeof t.allowDots == "undefined" ? t.encodeDotInKeys === !0 ? !0 : S.allowDots : !!t.allowDots;
            return {
                addQueryPrefix: typeof t.addQueryPrefix == "boolean" ? t.addQueryPrefix : S.addQueryPrefix,
                allowDots: g,
                allowEmptyArrays: typeof t.allowEmptyArrays == "boolean" ? !!t.allowEmptyArrays : S.allowEmptyArrays,
                arrayFormat: p,
                charset: o,
                charsetSentinel: typeof t.charsetSentinel == "boolean" ? t.charsetSentinel : S.charsetSentinel,
                commaRoundTrip: !!t.commaRoundTrip,
                delimiter: typeof t.delimiter == "undefined" ? S.delimiter : t.delimiter,
                encode: typeof t.encode == "boolean" ? t.encode : S.encode,
                encodeDotInKeys: typeof t.encodeDotInKeys == "boolean" ? t.encodeDotInKeys : S.encodeDotInKeys,
                encoder: typeof t.encoder == "function" ? t.encoder : S.encoder,
                encodeValuesOnly: typeof t.encodeValuesOnly == "boolean" ? t.encodeValuesOnly : S.encodeValuesOnly,
                filter: d,
                format: a,
                formatter: u,
                serializeDate: typeof t.serializeDate == "function" ? t.serializeDate : S.serializeDate,
                skipNulls: typeof t.skipNulls == "boolean" ? t.skipNulls : S.skipNulls,
                sort: typeof t.sort == "function" ? t.sort : null,
                strictNullHandling: typeof t.strictNullHandling == "boolean" ? t.strictNullHandling : S.strictNullHandling
            }
        };
    return Ze = function(y, t) {
        var o = y,
            a = E(t),
            u, d;
        typeof a.filter == "function" ? (d = a.filter, o = d("", o)) : O(a.filter) && (d = a.filter, u = d);
        var p = [];
        if (typeof o != "object" || o === null) return "";
        var g = D[a.arrayFormat],
            r = g === "comma" && a.commaRoundTrip;
        u || (u = Object.keys(o)), a.sort && u.sort(a.sort);
        for (var i = f(), h = 0; h < u.length; ++h) {
            var v = u[h],
                F = o[v];
            a.skipNulls && F === null || N(p, c(F, v, g, r, a.allowEmptyArrays, a.strictNullHandling, a.skipNulls, a.encodeDotInKeys, a.encode ? a.encoder : null, a.filter, a.sort, a.allowDots, a.serializeDate, a.format, a.formatter, a.encodeValuesOnly, a.charset, i))
        }
        var A = p.join(a.delimiter),
            $ = a.addQueryPrefix === !0 ? "?" : "";
        return a.charsetSentinel && (a.charset === "iso-8859-1" ? $ += "utf8=%26%2310003%3B&" : $ += "utf8=%E2%9C%93&"), A.length > 0 ? $ + A : ""
    }, Ze
}
var er, Wr;

function _t() {
    if (Wr) return er;
    Wr = 1;
    var f = zr(),
        l = Object.prototype.hasOwnProperty,
        s = Array.isArray,
        m = {
            allowDots: !1,
            allowEmptyArrays: !1,
            allowPrototypes: !1,
            allowSparse: !1,
            arrayLimit: 20,
            charset: "utf-8",
            charsetSentinel: !1,
            comma: !1,
            decodeDotInKeys: !1,
            decoder: f.decode,
            delimiter: "&",
            depth: 5,
            duplicates: "combine",
            ignoreQueryPrefix: !1,
            interpretNumericEntities: !1,
            parameterLimit: 1e3,
            parseArrays: !0,
            plainObjects: !1,
            strictDepth: !1,
            strictNullHandling: !1
        },
        D = function(b) {
            return b.replace(/&#(\d+);/g, function(c, E) {
                return String.fromCharCode(parseInt(E, 10))
            })
        },
        O = function(b, c) {
            return b && typeof b == "string" && c.comma && b.indexOf(",") > -1 ? b.split(",") : b
        },
        x = "utf8=%26%2310003%3B",
        N = "utf8=%E2%9C%93",
        R = function(c, E) {
            var y = {
                    __proto__: null
                },
                t = E.ignoreQueryPrefix ? c.replace(/^\?/, "") : c;
            t = t.replace(/%5B/gi, "[").replace(/%5D/gi, "]");
            var o = E.parameterLimit === 1 / 0 ? void 0 : E.parameterLimit,
                a = t.split(E.delimiter, o),
                u = -1,
                d, p = E.charset;
            if (E.charsetSentinel)
                for (d = 0; d < a.length; ++d) a[d].indexOf("utf8=") === 0 && (a[d] === N ? p = "utf-8" : a[d] === x && (p = "iso-8859-1"), u = d, d = a.length);
            for (d = 0; d < a.length; ++d)
                if (d !== u) {
                    var g = a[d],
                        r = g.indexOf("]="),
                        i = r === -1 ? g.indexOf("=") : r + 1,
                        h, v;
                    i === -1 ? (h = E.decoder(g, m.decoder, p, "key"), v = E.strictNullHandling ? null : "") : (h = E.decoder(g.slice(0, i), m.decoder, p, "key"), v = f.maybeMap(O(g.slice(i + 1), E), function(A) {
                        return E.decoder(A, m.decoder, p, "value")
                    })), v && E.interpretNumericEntities && p === "iso-8859-1" && (v = D(String(v))), g.indexOf("[]=") > -1 && (v = s(v) ? [v] : v);
                    var F = l.call(y, h);
                    F && E.duplicates === "combine" ? y[h] = f.combine(y[h], v) : (!F || E.duplicates === "last") && (y[h] = v)
                } return y
        },
        P = function(b, c, E, y) {
            for (var t = y ? c : O(c, E), o = b.length - 1; o >= 0; --o) {
                var a, u = b[o];
                if (u === "[]" && E.parseArrays) a = E.allowEmptyArrays && (t === "" || E.strictNullHandling && t === null) ? [] : [].concat(t);
                else {
                    a = E.plainObjects ? {
                        __proto__: null
                    } : {};
                    var d = u.charAt(0) === "[" && u.charAt(u.length - 1) === "]" ? u.slice(1, -1) : u,
                        p = E.decodeDotInKeys ? d.replace(/%2E/g, ".") : d,
                        g = parseInt(p, 10);
                    !E.parseArrays && p === "" ? a = {
                        0: t
                    } : !isNaN(g) && u !== p && String(g) === p && g >= 0 && E.parseArrays && g <= E.arrayLimit ? (a = [], a[g] = t) : p !== "__proto__" && (a[p] = t)
                }
                t = a
            }
            return t
        },
        S = function(c, E, y, t) {
            if (c) {
                var o = y.allowDots ? c.replace(/\.([^.[]+)/g, "[$1]") : c,
                    a = /(\[[^[\]]*])/,
                    u = /(\[[^[\]]*])/g,
                    d = y.depth > 0 && a.exec(o),
                    p = d ? o.slice(0, d.index) : o,
                    g = [];
                if (p) {
                    if (!y.plainObjects && l.call(Object.prototype, p) && !y.allowPrototypes) return;
                    g.push(p)
                }
                for (var r = 0; y.depth > 0 && (d = u.exec(o)) !== null && r < y.depth;) {
                    if (r += 1, !y.plainObjects && l.call(Object.prototype, d[1].slice(1, -1)) && !y.allowPrototypes) return;
                    g.push(d[1])
                }
                if (d) {
                    if (y.strictDepth === !0) throw new RangeError("Input depth exceeded depth option of " + y.depth + " and strictDepth is true");
                    g.push("[" + o.slice(d.index) + "]")
                }
                return P(g, E, y, t)
            }
        },
        I = function(c) {
            if (!c) return m;
            if (typeof c.allowEmptyArrays != "undefined" && typeof c.allowEmptyArrays != "boolean") throw new TypeError("`allowEmptyArrays` option can only be `true` or `false`, when provided");
            if (typeof c.decodeDotInKeys != "undefined" && typeof c.decodeDotInKeys != "boolean") throw new TypeError("`decodeDotInKeys` option can only be `true` or `false`, when provided");
            if (c.decoder !== null && typeof c.decoder != "undefined" && typeof c.decoder != "function") throw new TypeError("Decoder has to be a function.");
            if (typeof c.charset != "undefined" && c.charset !== "utf-8" && c.charset !== "iso-8859-1") throw new TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");
            var E = typeof c.charset == "undefined" ? m.charset : c.charset,
                y = typeof c.duplicates == "undefined" ? m.duplicates : c.duplicates;
            if (y !== "combine" && y !== "first" && y !== "last") throw new TypeError("The duplicates option must be either combine, first, or last");
            var t = typeof c.allowDots == "undefined" ? c.decodeDotInKeys === !0 ? !0 : m.allowDots : !!c.allowDots;
            return {
                allowDots: t,
                allowEmptyArrays: typeof c.allowEmptyArrays == "boolean" ? !!c.allowEmptyArrays : m.allowEmptyArrays,
                allowPrototypes: typeof c.allowPrototypes == "boolean" ? c.allowPrototypes : m.allowPrototypes,
                allowSparse: typeof c.allowSparse == "boolean" ? c.allowSparse : m.allowSparse,
                arrayLimit: typeof c.arrayLimit == "number" ? c.arrayLimit : m.arrayLimit,
                charset: E,
                charsetSentinel: typeof c.charsetSentinel == "boolean" ? c.charsetSentinel : m.charsetSentinel,
                comma: typeof c.comma == "boolean" ? c.comma : m.comma,
                decodeDotInKeys: typeof c.decodeDotInKeys == "boolean" ? c.decodeDotInKeys : m.decodeDotInKeys,
                decoder: typeof c.decoder == "function" ? c.decoder : m.decoder,
                delimiter: typeof c.delimiter == "string" || f.isRegExp(c.delimiter) ? c.delimiter : m.delimiter,
                depth: typeof c.depth == "number" || c.depth === !1 ? +c.depth : m.depth,
                duplicates: y,
                ignoreQueryPrefix: c.ignoreQueryPrefix === !0,
                interpretNumericEntities: typeof c.interpretNumericEntities == "boolean" ? c.interpretNumericEntities : m.interpretNumericEntities,
                parameterLimit: typeof c.parameterLimit == "number" ? c.parameterLimit : m.parameterLimit,
                parseArrays: c.parseArrays !== !1,
                plainObjects: typeof c.plainObjects == "boolean" ? c.plainObjects : m.plainObjects,
                strictDepth: typeof c.strictDepth == "boolean" ? !!c.strictDepth : m.strictDepth,
                strictNullHandling: typeof c.strictNullHandling == "boolean" ? c.strictNullHandling : m.strictNullHandling
            }
        };
    return er = function(b, c) {
        var E = I(c);
        if (b === "" || b === null || typeof b == "undefined") return E.plainObjects ? {
            __proto__: null
        } : {};
        for (var y = typeof b == "string" ? R(b, E) : b, t = E.plainObjects ? {
                __proto__: null
            } : {}, o = Object.keys(y), a = 0; a < o.length; ++a) {
            var u = o[a],
                d = S(u, y[u], E, typeof b == "string");
            t = f.merge(t, d, E)
        }
        return E.allowSparse === !0 ? t : f.compact(t)
    }, er
}
var rr, Hr;

function Nt() {
    if (Hr) return rr;
    Hr = 1;
    var f = Dt(),
        l = _t(),
        s = ar();
    return rr = {
        formats: s,
        parse: l,
        stringify: f
    }, rr
}
var $t = Nt();
const kr = lt($t),
    ce = function() {
        var g;
        const f = "gt4/taxapp",
            l = function() {
                const r = navigator.userAgent;
                return {
                    versions: function() {
                        return {
                            ios: !!r.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/),
                            android: r.indexOf("Android") > -1,
                            harmonyos: r.indexOf("Harmony") > -1 || r.indexOf("harmony") > -1
                        }
                    }(),
                    language: (navigator.browserLanguage || navigator.language).toLowerCase(),
                    isGtApp() {
                        const i = r && r.toLowerCase();
                        return !!(i && i.indexOf(f) !== -1)
                    },
                    isMyApp(i) {
                        const h = r && r.toLowerCase();
                        return i = i && i.toLowerCase(), !!(i && h && h.indexOf(i) !== -1)
                    }
                }
            }();

        function s(r) {
            if (typeof r == "string") try {
                const i = JSON.parse(r);
                return !!(typeof i == "object" && i)
            } catch (i) {
                return !1
            }
        }

        function m() {
            return !!(l.versions.ios || l.versions.android || l.versions.harmonyos)
        }
        const D = {
            version: it
        };
        let O = {};
        !l.isGtApp() && window.thirdPartyNative && (window.thirdPartyNative.messageHandlers = {}, O = (g = window.thirdPartyNative) == null ? void 0 : g.messageHandlers);
        let x = 0;
        const N = {},
            R = {
                set(r, i) {
                    this[r] = i
                },
                get(r) {
                    return this[r]
                },
                delete(r) {
                    delete this[r]
                }
            };

        function P(r, i) {
            O[r] = i
        }

        function S(r) {
            var i, h;
            l.isGtApp() ? I("onPageBackHandler") : (h = (i = window.thirdPartyNative) == null ? void 0 : i.handler) == null || h.call(i, "gt4://taxapp/commonService/onPageBackHandler", {}, r), P("onPageBackHandler", r)
        }

        function I(r, i, h) {
            if (h && !(l.versions.ios || l.versions.android || l.versions.harmonyos)) {
                h(r, "", {
                    msg: "nativeFunction方法不支持在pc端调用,请在app内调用",
                    code: "1001"
                });
                return
            }
            u({
                type: r,
                argument: i
            }, h)
        }

        function b(r, i, h, v) {
            if (r && r.length > 0) {
                const F = N[r];
                if (F) {
                    s(v) && (v = JSON.parse(v)), v && v.msg && v.msg.length > 0 ? F(i, h, v) : F(i, h), delete N[r];
                    const A = i + r;
                    R.get(A) && R.delete(A)
                }
            }
        }

        function c(r, i, h) {
            const v = r;
            R.get(v) && (R.get(v)(r, i, h), R.delete(v))
        }

        function E(r, i, h) {
            let v;
            r && r.length > 0 ? v = function(A) {
                u({
                    responseId: r,
                    type: i,
                    argument: A
                })
            } : v = function() {};
            const F = O[i];
            F && F(h, v)
        }

        function y(r = {}) {
            return Object.entries(r).map(([i, h]) => `${encodeURIComponent(i)}=${encodeURIComponent(typeof h=="object"?JSON.stringify(h):h)}`).join("&")
        }
        const t = function() {
                return {
                    nativeRouter(r, i, h = () => {}) {
                        var $, H, B, K;
                        if (console.log("isGtApp", ce.isGtApp()), !ce.isGtApp()) {
                            const G = (...w) => h("nativeRouter", ...w);
                            if (r != null && r.startsWith("http")) {
                                (H = ($ = window.thirdPartyNative) == null ? void 0 : $.handler) == null || H.call($, "gt4://taxapp/commonService/openView", {
                                    url: r,
                                    title: i.title
                                }, G);
                                return
                            }(K = (B = window.thirdPartyNative) == null ? void 0 : B.handler) == null || K.call(B, `gt4://taxapp${r.replace(/^gt4:\/\/taxapp/,"")}`, i, G);
                            return
                        }
                        const v = y(i);
                        let F = r;
                        if (v)
                            if (r.indexOf("#") !== -1) {
                                const G = r.indexOf("#"),
                                    w = r.substring(0, G),
                                    M = r.substring(G);
                                F = w.indexOf("?") === -1 ? `${w}?${v}` + M : `${w}&${v}` + M
                            } else F = r.indexOf("?") === -1 ? `${r}?${v}` : `${r}&${v}`;
                        I("nativeRouter", {
                            data: F
                        }, h)
                    },
                    nativeSaveData(r, i) {
                        this.nativeRouter("/commonService/nativeSaveData", r, i)
                    },
                    nativeGetData(r, i) {
                        this.nativeRouter("/commonService/nativeGetData", r, i)
                    },
                    callPhone(r, i) {
                        this.nativeRouter("/commonService/callPhone", r, i)
                    },
                    openView(r, i) {
                        const h = {};
                        Object.assign(h, r);
                        const v = h.url;
                        delete h.url, this.nativeRouter(v, h, i)
                    },
                    closeView(r, i) {
                        this.nativeRouter("/commonService/closeView", r, i)
                    },
                    navBarTitle(r, i) {
                        this.nativeRouter("/commonService/navBarTitle", r, i)
                    },
                    navBarControl(r, i) {
                        this.nativeRouter("/commonService/navBarControl", r, i)
                    },
                    navBarHidden(r, i) {
                        this.nativeRouter("/commonService/navBarHidden", r, i)
                    },
                    navBarVisibility(r, i) {
                        this.nativeRouter("/commonService/navBarVisibility", r, i)
                    },
                    orientationChange(r, i) {
                        this.nativeRouter("/commonBiz/orientationChange", r, i)
                    },
                    getStatusBarHeight(r, i) {
                        this.nativeRouter("/commonService/getStatusBarHeight", r, i)
                    },
                    checkApp(r, i) {
                        this.nativeRouter("/commonService/checkApp", r, i)
                    },
                    openApp(r, i) {
                        this.nativeRouter("/commonService/openApp", r, i)
                    },
                    openURLWithExternalBrowser(r, i) {
                        this.nativeRouter("/commonService/openURLWithExternalBrowser", r, i)
                    },
                    nativeGetAppVersion(r, i) {
                        this.nativeRouter("/commonService/nativeGetAppVersion", r, i)
                    },
                    nativeSaveImageToGallery(r, i) {
                        this.nativeRouter("/commonService/nativeSaveImageToGallery", r, i)
                    }
                }
            }(),
            o = function() {
                return {
                    previewBack(r) {
                        P(_regiseredJSTypes.RegiseredJSTypePreviewBack, r)
                    }
                }
            }();

        function a() {
            return D
        }

        function u(r, i) {
            let {
                argument: h
            } = r;
            s(h) && (h = JSON.parse(h)), r.argument = h || "", r.callback = "", r.metaInfo = D, d(r, i)
        }

        function d(r, i) {
            const h = `SMGJS_${x++}_${new Date().getTime()}`;
            r.callBackId = h, i && (R.set(r.type + h, i), N[h] = i);
            let v = JSON.stringify(r);
            const F = JSON.stringify(r.metaInfo);
            let A = r.argument;
            if (typeof A != "string" && typeof A == "object" && (A = JSON.stringify(A)), l.versions.android) try {
                typeof android != "undefined" && android.exec && android.exec(r.callBackId, r.type, A, F, r.responseId)
            } catch ($) {
                typeof android != "undefined" && android.exec && android.exec(r.type, A)
            } else if (l.versions.ios)
                if (v = encodeURI(v), window.webkit) window.webkit.messageHandlers.webkitpostnotification.postMessage(v);
                else {
                    let $;
                    const H = `webkitpostnotification:${v}`;
                    $ = document.createElement("iframe"), $.setAttribute("src", H), $.setAttribute("style", "display:none;"), $.setAttribute("height", "0px"), $.setAttribute("width", "0px"), $.setAttribute("frameborder", "0"), document.body.appendChild($), $.parentNode.removeChild($), $ = null
                }
            else l.versions.harmonyos && harmonyJSI.exec(r.type, A, r.callBackId, r.responseId, F)
        }
        const p = () => {
            const {
                suffix: r = ""
            } = kr.parse(location.href.split("?")[1]), {
                gt4env: i = "prod"
            } = kr.parse(decodeURIComponent(r));
            return i
        };
        return {
            registerHandler: P,
            registerPageBackHandler: S,
            SMGNativeCallback: c,
            nativeCallback: b,
            nativeFunction: I,
            nativeCallRegisteredJs: E,
            commonuseTypes: t,
            commonJSTypes: o,
            getNativeMetaInfo: a,
            isGtApp: l.isGtApp,
            isMyApp: l.isMyApp,
            mobilePlatform: l.versions,
            isMobilePlatform: m,
            getEnvironment: p
        }
    }();
window.nativeCallback || (window.nativeCallback = ce.SMGNativeCallback);
window.SMGNativeJS || (window.SMGNativeJS = ce);
const Tt = ce.isGtApp();
if (!Tt) {
    const f = document.createElement("script");
    f.src = "/appzwpt/appthirdpartynative.js", document.head.appendChild(f), f.onload = () => {
        console.log("appthirdpartynative 加载完成")
    }
}
export {
      ce as default
    };