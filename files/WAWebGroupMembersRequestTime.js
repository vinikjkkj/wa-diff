__d(
  "WAWebGroupMembersRequestTime",
  ["WAWebL10N"],
  function (t, n, r, o, a, i, l) {
    var e = 1e3,
      s = 60 * e,
      u = 60 * s,
      c = 24 * u,
      d = 512,
      m = new Map(),
      p = new Map();
    function _(t) {
      var n = r("WAWebL10N").getNormalizedLocale(),
        o = f(t * e, Date.now()),
        a = o[0],
        i = o[1],
        l = n + " " + a + " " + i,
        s = p.get(l);
      if (s != null) return (p.delete(l), p.set(l, s), s);
      var u = y(n).format(a, i);
      if ((p.set(l, u), p.size > d)) {
        var c = p.keys().next().value;
        c != null && p.delete(c);
      }
      return u;
    }
    function f(t, n) {
      var r = t - n,
        o = (g(n) - g(t)) * s,
        a = h((r - o) / c);
      if (a !== 0) return [a, "day"];
      var i = h(r / u);
      if (i !== 0) return [i, "hour"];
      var l = h(r / s);
      return l !== 0 ? [l, "minute"] : [h(r / e), "second"];
    }
    function g(e) {
      return -Math.round(new Date(e).getTimezoneOffset());
    }
    function h(e) {
      return e < 0 ? Math.ceil(e) || 0 : Math.floor(e);
    }
    function y(e) {
      var t = m.get(e);
      if (t != null) return t;
      var n = new Intl.RelativeTimeFormat(e, { style: "narrow" });
      return (m.set(e, n), n);
    }
    l.formatGroupMembersRequestTime = _;
  },
  98,
);
