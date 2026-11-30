__d(
  "AdsPluginProbes",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = new WeakMap(),
      l = new WeakSet(),
      s = 0;
    function u(t, n) {
      return (e.set(t, { fire: n }), t);
    }
    function c(t, n) {
      var r = e.get(t);
      return (r != null && e.set(n, r), n);
    }
    function d(t) {
      if (t != null) {
        var n = e.get(t),
          r = n == null ? void 0 : n.fire;
        n != null && r != null && ((n.fire = null), r());
      }
    }
    function m(e) {
      s > 0 ||
        l.has(e) ||
        (l.add(e),
        e.forEach(function (e) {
          d(e);
        }));
    }
    function p(e) {
      s++;
      try {
        return e();
      } finally {
        s--;
      }
    }
    ((i.probePlugin = u),
      (i.sharePluginProbe = c),
      (i.firePluginProbe = d),
      (i.firePluginListProbes = m),
      (i.readPluginsUnprobed = p));
  },
  66,
);
