__d(
  "WAWebVcardNameInputRules",
  ["WAWebFrontendVcardUtils"],
  function (t, n, r, o, a, i, l) {
    var e = /^[\uD800-\uDBFF]$/,
      s = /^[\uDC00-\uDFFF]$/;
    function u(e, t) {
      return o("WAWebFrontendVcardUtils").isValidVcardName(e)
        ? e
        : h(
              o("WAWebFrontendVcardUtils").normalizeVcardName(e),
              o("WAWebFrontendVcardUtils").normalizeVcardName(t),
            )
          ? t
          : null;
    }
    function c(e, t, n) {
      var r = e.name,
        o = e.selectionEnd,
        a = e.selectionStart,
        i = r.slice(0, a),
        l = r.slice(o);
      return t.length >= i.length + l.length && t.startsWith(i) && t.endsWith(l)
        ? { start: a, end: o, insertion: t.slice(a, t.length - l.length) }
        : m(r, t, n);
    }
    function d(e, t) {
      var n = e.name,
        r = e.selectionEnd,
        o = e.selectionStart;
      return "" + n.slice(0, o) + t + n.slice(r);
    }
    function m(e, t, n) {
      var r = C(e, t, Math.min(e.length, t.length - (n != null ? n : 0))),
        o = y(e, t, Math.min(e.length, t.length) - r);
      return {
        start: o,
        end: e.length - r,
        insertion: t.slice(o, t.length - r),
      };
    }
    function p(e, t, n) {
      var r = t.end,
        a = t.insertion,
        i = t.start,
        l = "" + e.slice(0, i) + a + e.slice(r);
      return f(l, n)
        ? a
        : o("WAWebFrontendVcardUtils").fitsVcardNameLimits(e)
          ? _(e, t)
          : o(
                "WAWebFrontendVcardUtils",
              ).isEachVcardNameCountWithinItsLimitOrNoLarger(l, e)
            ? a
            : e.slice(i, r);
    }
    function _(e, t) {
      var n = t.end,
        r = t.insertion,
        a = t.start,
        i = o("WAWebFrontendVcardUtils").fitVcardNameInsertionToLimits(
          e,
          a,
          n,
          r,
        ),
        l = i !== r && i.length < n - a;
      return l ? e.slice(a, n) : i;
    }
    function f(e, t) {
      return (
        g(t, e) ||
        (e.length <= t.length &&
          g(
            o("WAWebFrontendVcardUtils").normalizeVcardName(t),
            o("WAWebFrontendVcardUtils").normalizeVcardName(e),
          ))
      );
    }
    function g(e, t) {
      return t.length <= e.length && h(e.slice(0, t.length), t);
    }
    function h(e, t) {
      if (e.length !== t.length) return !1;
      for (var n = 0; n < e.length; n++) {
        var r = e[n],
          o = t[n];
        if (
          r !== o &&
          r.toUpperCase() !== o.toUpperCase() &&
          r.toLowerCase() !== o.toLowerCase()
        )
          return !1;
      }
      return !0;
    }
    function y(t, n, r) {
      for (var o = 0; o < r && t[o] === n[o]; ) o++;
      return o > 0 && e.test(t[o - 1]) ? o - 1 : o;
    }
    function C(e, t, n) {
      for (var r = 0; r < n && e[e.length - 1 - r] === t[t.length - 1 - r]; )
        r++;
      return r > 0 && s.test(e[e.length - r]) ? r - 1 : r;
    }
    ((l.getNameToSave = u),
      (l.getCompositionEdit = c),
      (l.getCommittedName = d),
      (l.getNameEdit = m),
      (l.filterNameEdit = p),
      (l.isOwnNamePrefix = f));
  },
  98,
);
