__d(
  "Parent",
  ["CSSCore"],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      var n = t.toUpperCase(),
        r = m(e, function (e) {
          return e.nodeName === n;
        });
      return r instanceof Element ? r : null;
    }
    function s(e, t) {
      var n = m(e, function (e) {
        return e instanceof Element && o("CSSCore").hasClass(e, t);
      });
      return n instanceof Element ? n : null;
    }
    function u(e, t) {
      var n = e,
        r = e;
      if (typeof r.matches == "function") {
        for (; n && n !== document && !n.matches(t); ) n = n.parentNode;
        return n instanceof Element ? n : null;
      } else if (typeof r.msMatchesSelector == "function") {
        for (; n && n !== document && !n.msMatchesSelector(t); )
          n = n.parentNode;
        return n instanceof Element ? n : null;
      } else return c(e, t);
    }
    function c(e, t) {
      for (var n = e, r = e; r.parentNode; ) r = r.parentNode;
      if (!(r instanceof Element) && !(r instanceof Document)) return null;
      for (var o = r.querySelectorAll(t); n; ) {
        if (
          Array.from(o).some(function (e) {
            return e === n;
          })
        )
          return n instanceof Element ? n : null;
        n = n.parentNode;
      }
      return n instanceof Element ? n : null;
    }
    function d(e, t) {
      var n = m(e, function (e) {
        return e instanceof Element && !!e.getAttribute(t);
      });
      return n instanceof Element ? n : null;
    }
    function m(e, t) {
      for (var n = e; n; ) {
        if (t(n)) return n;
        n = n.parentNode;
      }
      return null;
    }
    var p = {
      byTag: e,
      byClass: s,
      bySelector: u,
      bySelector_SLOW: c,
      byAttribute: d,
      find: m,
    };
    ((l.byTag = e),
      (l.byClass = s),
      (l.bySelector = u),
      (l.bySelector_SLOW = c),
      (l.byAttribute = d),
      (l.find = m),
      (l.Parent = p));
  },
  98,
);
