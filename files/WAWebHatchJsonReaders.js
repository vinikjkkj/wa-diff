__d(
  "WAWebHatchJsonReaders",
  ["WATypeUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return e != null && typeof e == "object" && !Array.isArray(e);
    }
    function s(e, t) {
      return e == null || typeof e != "object" || Array.isArray(e)
        ? null
        : e[t];
    }
    function u(e, t) {
      var n = s(e, t);
      return o("WATypeUtils").isString(n) ? n : null;
    }
    function c(e, t) {
      var n = s(e, t);
      return o("WATypeUtils").isNumber(n) ? n : null;
    }
    function d(e, t) {
      var n = u(e, t);
      return n != null && n !== "" ? n : null;
    }
    function m(e, t) {
      var n = c(e, t);
      return n != null && Number.isInteger(n) ? n : null;
    }
    var p = 864e10;
    function _(e, t) {
      var n = m(e, t);
      return n != null && n > 0 && n <= p ? n : null;
    }
    function f(e, t) {
      var n = s(e, t);
      return typeof n == "boolean" ? n : null;
    }
    function g(e, t) {
      var n;
      return (n = u(e, t)) != null ? n : "";
    }
    function h(e, t) {
      return g(e, t).trim();
    }
    function y(t, n) {
      var r = s(t, n);
      return e(r) ? r : null;
    }
    function C(e) {
      return e.trim() === "";
    }
    function b(e) {
      return C(e)
        ? ""
        : /(?:[!\.\?\u0589\u061D-\u061F\u06D4\u0700-\u0702\u07F9\u0837\u0839\u083D\u083E\u0964\u0965\u104A\u104B\u1362\u1367\u1368\u166E\u1735\u1736\u17D4\u17D5\u1803\u1809\u1944\u1945\u1AA8-\u1AAB\u1B4E\u1B4F\u1B5A\u1B5B\u1B5E\u1B5F\u1B7D-\u1B7F\u1C3B\u1C3C\u1C7E\u1C7F\u2024\u2026\u203C\u203D\u2047-\u2049\u2CF9-\u2CFB\u2E2E\u2E3C\u2E53\u2E54\u3002\uA4FF\uA60E\uA60F\uA6F3\uA6F7\uA876\uA877\uA8CE\uA8CF\uA92F\uA9C8\uA9C9\uAA5D-\uAA5F\uAAF0\uAAF1\uABEB\uFE12\uFE15\uFE16\uFE52\uFE56\uFE57\uFF01\uFF0E\uFF1F\uFF61]|\uD802[\uDE56\uDE57]|\uD803[\uDF55-\uDF59\uDF86-\uDF89]|\uD804[\uDC47\uDC48\uDCBE-\uDCC1\uDD41-\uDD43\uDDC5\uDDC6\uDDCD\uDDDE\uDDDF\uDE38\uDE39\uDE3B\uDE3C\uDEA9\uDFD4\uDFD5]|\uD805[\uDC4B\uDC4C\uDDC2\uDDC3\uDDC9-\uDDD7\uDE41\uDE42\uDF3C-\uDF3E]|\uD806[\uDD44\uDD46\uDE42\uDE43\uDE9B\uDE9C]|\uD807[\uDC41\uDC42\uDEF7\uDEF8\uDF43\uDF44]|\uD81A[\uDE6E\uDE6F\uDEF5\uDF37\uDF38\uDF44]|\uD81B[\uDD6E\uDD6F\uDE98]|\uD82F\uDC9F|\uD836\uDE88)$/.test(
              e.trimEnd(),
            )
          ? " "
          : ". ";
    }
    function v(e) {
      var t = e.trim();
      return t === "" ? null : t;
    }
    function S(e, t) {
      var n = g(e, t);
      if (!C(n)) return n;
      var r = c(e, t);
      return r != null ? String(r) : "";
    }
    function R(e, t) {
      var n = s(e, t);
      return Array.isArray(n) ? n : null;
    }
    function L(t, n) {
      var r;
      return ((r = R(t, n)) != null ? r : []).filter(e);
    }
    var E = (function (e) {
      function t() {
        return e.apply(this, arguments) || this;
      }
      return (babelHelpers.inheritsLoose(t, e), t);
    })(babelHelpers.wrapNativeSuper(Error));
    function k(e) {
      try {
        return e();
      } catch (e) {
        if (e instanceof E) return null;
        throw e;
      }
    }
    function I(e, t) {
      var n = s(e, t);
      if (n == null) return null;
      if (typeof n != "string") throw new E();
      return n;
    }
    function T(t, n) {
      var r = s(t, n);
      if (r == null) return null;
      if (!e(r)) throw new E();
      return r;
    }
    function D(e, t) {
      var n = I(e, t);
      if (n == null) throw new E();
      return n;
    }
    function x(e, t) {
      var n = s(e, t);
      if (typeof n != "boolean") throw new E();
      return n;
    }
    function $(e, t) {
      var n = D(e, t);
      if (n === "") throw new E();
      return n;
    }
    function P(e) {
      return e == null || C(e) ? null : e;
    }
    function N(e, t) {
      var n;
      return v((n = I(e, t)) != null ? n : "");
    }
    function M(e, t) {
      var n = N(e, t);
      if (n == null) throw new E();
      return n;
    }
    function w(e, t) {
      var n = s(e, t);
      if (n == null) return null;
      if (typeof n != "boolean") throw new E();
      return n;
    }
    function A(e, t, n, r) {
      var o = s(e, t);
      if (o == null) return [];
      if (!Array.isArray(o) || o.length > n) throw new E();
      return o.map(function (e) {
        return r(e);
      });
    }
    function F(e, t, n) {
      return Number.isInteger(e) && Number(e) >= t && Number(e) <= n;
    }
    ((l.isObject = e),
      (l.readField = s),
      (l.readString = u),
      (l.readNumber = c),
      (l.readNonEmptyString = d),
      (l.readInteger = m),
      (l.readPositiveDateSec = _),
      (l.readBool = f),
      (l.readStringOrEmpty = g),
      (l.readTrimmedString = h),
      (l.readObject = y),
      (l.isBlankText = C),
      (l.sentenceGap = b),
      (l.trimToNull = v),
      (l.readTextOrNumber = S),
      (l.readArray = R),
      (l.readObjects = L),
      (l.HatchMalformedJsonError = E),
      (l.decodeOrNull = k),
      (l.optString = I),
      (l.optObject = T),
      (l.requireString = D),
      (l.requireBool = x),
      (l.requireId = $),
      (l.nonBlank = P),
      (l.optText = N),
      (l.requireText = M),
      (l.optBool = w),
      (l.optList = A),
      (l.isIntegerIn = F));
  },
  98,
);
