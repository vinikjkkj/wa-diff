__d(
  "adsLogPluginUsage",
  ["ODS"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = "ads_plugin_usage";
    (e || (e = o("ODS"))).setEntitySample(s, 0.01);
    var u = new WeakSet(),
      c = new WeakSet();
    function d(t) {
      (e || (e = o("ODS"))).bumpEntityKey(68, s, t);
    }
    function m(e) {
      e == null ||
        c.has(e) ||
        (c.add(e), d(e.type + ":" + String(Reflect.get(e, "key"))));
    }
    function p(e, t) {
      if (!u.has(e)) {
        if ((u.add(e), t)) {
          var n,
            r = (n = e.first()) == null ? void 0 : n.type;
          r != null && d(r + ":*");
          return;
        }
        e.forEach(function (e) {
          return m(e);
        });
      }
    }
    ((l.logPluginUsage = m), (l.logPluginListUsage = p));
  },
  98,
);
