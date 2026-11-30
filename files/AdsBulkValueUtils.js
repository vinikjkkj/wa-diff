__d(
  "AdsBulkValueUtils",
  [
    "invariant",
    "AdsBulkValueTypes",
    "AdsEmptyUniformMixedBulkValueTypes",
    "AdsEmptyValue",
    "AdsMixedValue",
    "AdsUniformValue",
    "FBLogger",
    "ImmutableObject",
    "StrSet",
    "areEqual",
    "areSpecsEqual",
    "curry",
    "deepCompare",
    "getByPath",
    "setByPath",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = [],
      c = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(r("ImmutableObject")),
      d = new c(),
      m = d;
    function p(e) {
      return e instanceof c;
    }
    var _ = "MIXED";
    function f(e) {
      var t = e.filter(O);
      t.length === 0 || t.length === e.length || s(0, 3999);
    }
    function g(e) {
      var t = e.filter(function (e) {
          return e instanceof r("AdsMixedValue");
        }),
        n = t[0] ? t[0].getValues().length : 0;
      t.forEach(function (e) {
        e.getValues().length === n || s(0, 4e3);
      });
    }
    function h(e, t) {
      for (
        var n = [],
          r = t.reduce(function (e, t) {
            return Math.max(e, t.getValues().length);
          }, 0),
          o = function (o) {
            n.push(
              e(
                t.map(function (e) {
                  return e.getValueForIndex(o);
                }),
              ),
            );
          },
          a = 0;
        a < r;
        a++
      )
        o(a);
      return I(n);
    }
    function y(e, t) {
      return I(e.getValues().map(t));
    }
    function C(e) {
      return b(e);
    }
    function b(e) {
      if (e instanceof r("AdsUniformValue")) return e.getValue();
      if (e instanceof r("AdsMixedValue")) return d;
      var t = new Error("Unknown value type");
      throw (t.stack, t);
    }
    function v(e, t) {
      if (!(e instanceof r("AdsEmptyValue")))
        return e instanceof r("AdsUniformValue") ? e.getValue() : t;
    }
    function S(t, n, o) {
      if (!(t == null || t.length === 0)) {
        var a = n(t[0]);
        for (var i of t.slice(1))
          if (!(e || (e = r("areEqual")))(a, n(i))) return o;
        return a;
      }
    }
    function R(e, t) {
      if (e instanceof r("AdsEmptyValue")) return t;
      if (e instanceof r("AdsUniformValue")) {
        var n;
        return (n = e.getValue()) != null ? n : t;
      } else return t;
    }
    function L(t, n, o) {
      if (t == null || t.length === 0) return o;
      var a = n(t[0]);
      for (var i of t.slice(1))
        if (!(e || (e = r("areEqual")))(a, n(i))) return o;
      return a != null ? a : o;
    }
    function E(e, t) {
      if (e instanceof r("AdsMixedValue")) {
        var n = e.getValues(),
          o = n[0];
        for (var a of n) if (!r("deepCompare")(o, a)) return t;
        return o;
      }
      return R(e, t);
    }
    function k(t, n, o) {
      if (!t) return o;
      var a = D(t, n);
      if (a.length <= 1) return a[0];
      var i = a[0];
      return a.every(function (t) {
        return (e || (e = r("areEqual")))(t, i);
      })
        ? i
        : o;
    }
    function I(e, t) {
      t === void 0 && (t = r("AdsEmptyUniformMixedBulkValueTypes"));
      for (var n of t.getTypes()) {
        var o = n.create(e);
        if (o != null) return o;
      }
      s(0, 4001);
    }
    function T(e, t) {
      var n = r("curry")(A, t),
        o = N(e, n);
      return o;
    }
    function D(e, t) {
      for (var n = [], o = 0; o < t; ) {
        var a = {},
          i = r("curry")(F, a, o);
        (N(e, i), (n[o] = a), o++);
      }
      return n;
    }
    function x(e) {
      return !e.id && !G(e)
        ? []
        : (ee(e.id) || s(0, 4002), D(e, e.id.getValues().length));
    }
    function $(e) {
      var t = x(e),
        n = {};
      return (
        t.forEach(function (e) {
          n[e.id] = e;
        }),
        n
      );
    }
    function P(e, t) {
      var n = [];
      return (
        t.filter(Boolean).forEach(function (e) {
          return e.getValues().forEach(function (e, t) {
            n[t] = n[t] || e;
          });
        }),
        I(n, e)
      );
    }
    function N(e, t) {
      return M(e, t, {}, []);
    }
    function M(e, t, n, o) {
      if (
        (w(e) || s(0, 4003, o.join(".")),
        e instanceof r("AdsBulkValueTypes") || ee(e))
      )
        return t(e, o);
      for (var a in e)
        e[a] !== void 0 && (o.push(a), (n[a] = M(e[a], t, {}, o)), o.pop());
      return (
        o.length > 5 &&
          r("FBLogger")("bulk_value").info(
            "Object values appears too deep to aggregate. Consider aggregate these values separately to avoid deep recursion which causes perf issues",
          ),
        n
      );
    }
    function w(e) {
      return !(!e || typeof e != "object" || Array.isArray(e));
    }
    function A(e, t, n) {
      var o = [],
        a = !1;
      e.forEach(function (e) {
        var t = r("getByPath")(e, n);
        (t !== void 0 && (a = !0), o.push(t));
      });
      var i;
      return (
        t.getTypes().some(function (e) {
          return !a && e !== r("AdsEmptyValue") ? !1 : ((i = e.create(o)), !!i);
        }),
        a
          ? i || s(0, 4004)
          : i === void 0 || i instanceof r("AdsEmptyValue") || s(0, 4005),
        i
      );
    }
    function F(e, t, n, o) {
      var a = n.getValueForIndex(t);
      a !== void 0 && r("setByPath")(e, o, n.getValueForIndex(t));
    }
    function O(e) {
      return e == null || e instanceof r("AdsEmptyValue");
    }
    function B(e, t) {
      if (e === t) return !0;
      var n = O(e),
        o = O(t);
      if (n || o) return n && o;
      var a = ee(e) ? e.getValues() : u,
        i = ee(t) ? t.getValues() : u;
      return a.length !== i.length
        ? !1
        : !i.some(function (e, t) {
            return !r("areSpecsEqual")(e, a[t]);
          });
    }
    function W(t, n, o) {
      if (t === n) return !0;
      var a = O(t),
        i = O(n);
      if (a || i) return a && i;
      if (!V(t) || !V(n)) return (e || (e = r("areEqual")))(t, n);
      var l = Object.keys(t).concat(Object.keys(n)),
        s = new Set(l);
      return Array.from(s).every(function (e) {
        if (o && o[e]) return !0;
        var r = t[e],
          a = n[e];
        if (ee(r) || ee(a)) {
          if (!B(r, a)) return !1;
        } else if (!W(r, a)) return !1;
        return !0;
      });
    }
    function q(e, t, n) {
      if (O(e) || O(t)) return e;
      var r = Object.keys(e).concat(Object.keys(t)),
        o = new Set(r),
        a = {};
      return (
        Array.from(o).forEach(function (r) {
          if (!(n && n[r])) {
            var o = t[r],
              i = e[r];
            ee(o) || ee(i) ? B(o, i) || (a[r] = i) : W(o, i) || (a[r] = i);
          }
        }),
        e.id && (a.id = e.id),
        a
      );
    }
    function U(e, t) {
      var n = e,
        o = t;
      if (
        n == null ||
        n instanceof r("AdsEmptyValue") ||
        o == null ||
        o instanceof r("AdsEmptyValue")
      )
        return n;
      var a = new Set(Object.keys(n).concat(Object.keys(o))),
        i = {};
      return (
        Array.from(a).forEach(function (e) {
          var t = o[e],
            r = n[e];
          if (ee(t) || ee(r)) B(t, r) || (i[e] = { new: r, old: t });
          else if (V(t) || V(r)) {
            var a = U(r, t);
            a && !H(a) && (i[e] = a);
          }
        }),
        n.id && (i.id = n.id),
        i
      );
    }
    function V(e) {
      return Object.prototype.toString.call(e) === "[object Object]";
    }
    function H(e) {
      for (var t in e) return !1;
      return !0;
    }
    function G(e) {
      var t, n;
      for (t in e)
        if (((n = e[t]), !(n === void 0 || n instanceof r("AdsEmptyValue")))) {
          if (ee(n)) return !0;
          if (V(n) && n != null && typeof n == "object") {
            if (G(n)) return !0;
            continue;
          }
          s(0, 11824, n);
        }
      return !1;
    }
    function z(e) {
      var t, n;
      for (t in e)
        if (((n = e[t]), n !== void 0)) {
          if (ee(n)) return !0;
          if (V(n) && n != null && typeof n == "object") {
            if (z(n)) return !0;
            continue;
          }
          s(0, 11824, n);
        }
      return !1;
    }
    function j(e, t) {
      var n = new (r("StrSet"))(e.getValues()),
        o = new (r("StrSet"))(t.getValues());
      return n.equals(o);
    }
    function K(e, t) {
      var n;
      return (
        t.length
          ? (n = function (n, o) {
              return !!t.some(function (e) {
                return r("getByPath")(e, o) !== void 0;
              });
            })
          : (n = function () {
              return !1;
            }),
        N(e, n)
      );
    }
    function Q(e) {
      return ee(e) ? e : new (r("AdsUniformValue"))(e);
    }
    function X(e, t) {
      Object.keys(e).forEach(function (n) {
        var r = e[n];
        ee(r) ? t(r) : V(r) && r != null && typeof r == "object" && X(r, t);
      });
    }
    function Y(e) {
      var t = {},
        n = [],
        o = function (a) {
          ee(a)
            ? O(a) || r("setByPath")(t, n, a)
            : V(a) &&
              a != null &&
              typeof a == "object" &&
              Object.keys(a).forEach(function (e) {
                (n.push(e), o(a[e]), n.pop());
              });
        };
      return (o(e), new (r("ImmutableObject"))(t));
    }
    function J(e) {
      function t(t) {
        return I(t, e || r("AdsEmptyUniformMixedBulkValueTypes"));
      }
      return t;
    }
    function Z(e) {
      return function (t) {
        return T(e, t);
      };
    }
    function ee(e) {
      return (
        e instanceof r("AdsMixedValue") ||
        e instanceof r("AdsUniformValue") ||
        e instanceof r("AdsEmptyValue")
      );
    }
    function te(e) {
      return e instanceof r("AdsMixedValue");
    }
    function ne(e) {
      return e instanceof r("AdsUniformValue");
    }
    function re(e) {
      return e instanceof r("AdsEmptyValue");
    }
    function oe(e) {
      return re(e) || (ne(e) && (e.getValue() == null || e.getValue() === ""));
    }
    ((l.TYPED_MIXED_VALUE = d),
      (l.MIXED_VALUE = m),
      (l.isMixedValueMarker = p),
      (l.MIXED = _),
      (l.assertAllOrNothingNull = f),
      (l.assertAllSameLength = g),
      (l.parallelIterator = h),
      (l.mapBulkValue = y),
      (l.getValueOrMixed_DEPRECATED = C),
      (l.getValueOrMixed = b),
      (l.getUniformValue = v),
      (l.getUniformValueFrom = S),
      (l.getUniformValueOrDefault = R),
      (l.getUniformValueOrDefaultFrom = L),
      (l.getUniformValueForObject = E),
      (l.getUniformValueDeep = k),
      (l.aggregate = I),
      (l.aggregateDeep = T),
      (l.deaggregateDeep = D),
      (l.deaggregateDeepByID = x),
      (l.deaggregateDeepByIDToMap = $),
      (l.mergeBulkValues = P),
      (l.isNullValue = O),
      (l.areValuesEqual = B),
      (l.areObjectsEqual = W),
      (l.getObjectDiff = q),
      (l.getObjectDeepChanges = U),
      (l.hasBulkValue = z),
      (l.areBulkValuesEqual = j),
      (l.hasValueDeep = K),
      (l.wrapValue = Q),
      (l.traverseSpec = X),
      (l.cleanBulkSpec = Y),
      (l.createAggregator = J),
      (l.createDeepAggregator = Z),
      (l.isBulkValue = ee),
      (l.isMixedValue = te),
      (l.isUniformValue = ne),
      (l.isEmptyValue = re),
      (l.isEmptyBulkString = oe));
  },
  98,
);
