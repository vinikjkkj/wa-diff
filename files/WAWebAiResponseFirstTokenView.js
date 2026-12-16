__d(
  "WAWebAiResponseFirstTokenView",
  ["WATimeUtils", "WAWebChatCollection"],
  function (t, n, r, o, a, i, l) {
    var e = 1e3,
      s = 1e3,
      u = 1e4,
      c = new Map();
    function d(e) {
      var t = c.get(e.toString());
      return t == null || t.logged ? null : t.visibleTime;
    }
    function m(e) {
      var t = c.get(e.toString());
      t != null && (t.logged = !0);
    }
    function p(t, n, r, a, i) {
      var l = t.toString();
      if (c.has(l)) return d(t);
      var s = o("WATimeUtils").unixTimeMs(),
        m = i != null ? i : r * e,
        p = a != null && a <= s && a >= (i != null ? i : 0) ? a : s;
      return p - m > u
        ? (_(l, null), null)
        : !f(t) || !g(n)
          ? null
          : (_(l, p), p);
    }
    function _(e, t) {
      if (c.size >= s) {
        var n = c.keys().next().value;
        n != null && c.delete(n);
      }
      c.set(e, { logged: !1, visibleTime: t });
    }
    function f(e) {
      var t;
      return (
        document.visibilityState === "visible" &&
        ((t = o("WAWebChatCollection").ChatCollection.getActive()) == null
          ? void 0
          : t.id.equals(e.remote)) === !0
      );
    }
    function g(e) {
      var t;
      return (
        ((t = e.textContent) != null ? t : "").trim() !== "" ||
        e.querySelector("img, video, canvas") != null
      );
    }
    ((l.getFirstTokenViewTime = d),
      (l.markFirstTokenViewLogged = m),
      (l.captureFirstTokenView = p));
  },
  98,
);
