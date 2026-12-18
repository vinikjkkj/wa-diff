__d(
  "CometNewsFeedConnectionDebugState",
  ["performanceNow", "relay-runtime"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 50,
      u = null,
      c = null,
      d = new Map();
    function m(e) {
      if (e == null || e === "") return null;
      var t = d.get(e);
      if (t == null) {
        var n = o("relay-runtime").ConnectionInterface.get(),
          r = n.EDGES;
        t = {
          cleanup: null,
          edgeIDPrefix: o("relay-runtime").generateClientID(e, r) + ":",
          update: null,
        };
      } else d.delete(e);
      for (d.set(e, t); d.size > s; ) {
        var a = d.keys().next();
        if (a.done === !0) break;
        d.delete(a.value);
      }
      return t;
    }
    function p(t, n) {
      u = { kind: t, time: (e || (e = r("performanceNow")))() };
      var o = m(n);
      o != null && (o.update = u);
    }
    function _(t, n) {
      c = { kind: t, time: (e || (e = r("performanceNow")))() };
      var o = m(n);
      o != null && (o.cleanup = c);
    }
    function f() {
      return u;
    }
    function g() {
      return c;
    }
    function h(e) {
      for (var t of d.values()) {
        var n = t.edgeIDPrefix;
        if (e.startsWith(n) && /^\d+$/.test(e.slice(n.length)))
          return { cleanup: t.cleanup, update: t.update };
      }
      return null;
    }
    ((l.MAX_TRACKED_NEWS_FEED_CONNECTIONS = s),
      (l.recordConnectionUpdateForDebugging = p),
      (l.recordConnectionCleanupForDebugging = _),
      (l.getLastConnectionUpdateForDebugging = f),
      (l.getLastConnectionCleanupForDebugging = g),
      (l.getConnectionDebugStateForEdgeID = h));
  },
  98,
);
