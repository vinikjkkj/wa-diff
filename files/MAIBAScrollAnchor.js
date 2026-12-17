__d(
  "MAIBAScrollAnchor",
  ["justknobx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 16;
    function s(e) {
      var t;
      return (
        ((t = e.ownerDocument) == null || (t = t.documentElement) == null
          ? void 0
          : t.style.overflowAnchor) != null
      );
    }
    function u(e) {
      return !s(e) && r("justknobx")._("5271");
    }
    function c(t, n, r) {
      var o = f(t),
        a = h(r, o);
      if (a == null) return null;
      for (var i = a, l = 0; l < e && i.getBoundingClientRect().top < o; l++) {
        var s = C(i, o);
        if (s == null) break;
        i = s;
      }
      var u = n.getBoundingClientRect();
      return {
        contentHeight: u.height,
        element: i,
        elementOffset: i.getBoundingClientRect().top - u.top,
        row: a,
        rowOffset: a.getBoundingClientRect().top - u.top,
        rowsOffset: r.getBoundingClientRect().top - u.top,
        scrollTop: t.scrollTop,
        viewTopOffset: o - u.top,
      };
    }
    function d(e, t, n, r) {
      return e != null && n.getBoundingClientRect().height !== e.contentHeight
        ? m(e, t.scrollTop)
        : c(t, n, r);
    }
    function m(e, t) {
      return babelHelpers.extends({}, e, {
        scrollTop: t,
        viewTopOffset: e.viewTopOffset + t - e.scrollTop,
      });
    }
    function p(e, t, n) {
      var r = t.getBoundingClientRect().top,
        o = _(n, e.element),
        a = _(n, e.row),
        i;
      if (o != null) i = o - r - e.elementOffset;
      else if (a != null) i = a - r - e.rowOffset;
      else return null;
      var l = n.getBoundingClientRect().top - r - e.rowsOffset;
      return (
        l > 0 && e.viewTopOffset < e.rowsOffset && (i -= l),
        Math.abs(i) < 0.5 ? null : Math.max(e.scrollTop + i, 0)
      );
    }
    function _(e, t) {
      if (!e.contains(t)) return null;
      var n = t.getBoundingClientRect();
      return n.height > 0 ? n.top : null;
    }
    function f(e) {
      var t,
        n =
          e === ((t = e.ownerDocument) == null ? void 0 : t.documentElement)
            ? 0
            : e.getBoundingClientRect().top;
      return n + g(e);
    }
    function g(e) {
      var t,
        n,
        r =
          (t = e.ownerDocument) == null || (t = t.defaultView) == null
            ? void 0
            : t.getComputedStyle(e),
        o = parseFloat(
          (n = r == null ? void 0 : r.scrollPaddingTop) != null ? n : "",
        );
      return Number.isNaN(o) ? 0 : o;
    }
    function h(e, t) {
      for (var n, r = e.children, o = 0, a = r.length; o < a; ) {
        var i = Math.floor((o + a) / 2),
          l = y(r, i, a);
        l == null || l.bottom > t ? (a = i) : (o = l.index + 1);
      }
      return (n = y(r, o, r.length)) == null ? void 0 : n.element;
    }
    function y(e, t, n) {
      for (var r = t; r < n; r++) {
        var o = e[r].getBoundingClientRect();
        if (o.height > 0) return { bottom: o.bottom, element: e[r], index: r };
      }
      return null;
    }
    function C(e, t) {
      for (var n of e.children) {
        var r = n.getBoundingClientRect();
        if (r.height > 0 && r.bottom > t) return n;
      }
      return null;
    }
    ((l.hasNativeScrollAnchoring = s),
      (l.isMAIBAScrollAnchoringEnabled = u),
      (l.getMAIBAScrollAnchor = c),
      (l.getMAIBAScrollAnchorAfterScroll = d),
      (l.getMAIBAScrollAnchorAtScrollTop = m),
      (l.getMAIBAScrollAnchorScrollTop = p));
  },
  98,
);
