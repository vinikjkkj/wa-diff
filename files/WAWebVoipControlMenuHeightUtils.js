__d(
  "WAWebVoipControlMenuHeightUtils",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = 8,
      l = 8,
      s = 1,
      u = e + l + s,
      c = 420,
      d = 120,
      m = 80;
    function p(e, t) {
      var n, r;
      t === void 0 && (t = 0);
      var o = Math.max(m, c - t),
        a = Math.max(d - t, m);
      if (e == null) return o;
      var i = e.getBoundingClientRect(),
        l = i.bottom,
        s = i.top,
        p =
          (n =
            (r = e.ownerDocument.documentElement) == null
              ? void 0
              : r.clientHeight) != null
            ? n
            : 0,
        _ = Math.max(s, p - l) - u - t;
      return Math.max(a, Math.min(o, _));
    }
    function _(e) {
      var t, n;
      if (e == null) return "above";
      var r = e.getBoundingClientRect(),
        o = r.bottom,
        a = r.top,
        i =
          (t =
            (n = e.ownerDocument.documentElement) == null
              ? void 0
              : n.clientHeight) != null
            ? t
            : 0;
      return i - o > a ? "below" : "above";
    }
    ((i.getControlMenuMaxHeight = p), (i.getControlMenuPosition = _));
  },
  66,
);
