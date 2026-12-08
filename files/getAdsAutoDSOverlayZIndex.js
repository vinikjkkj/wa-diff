__d(
  "getAdsAutoDSOverlayZIndex",
  ["AdsAutoDSLayers.stylex.const"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Set(["absolute", "fixed", "relative", "sticky"]);
    function s(t) {
      var n = t.ownerDocument.defaultView;
      if (n == null) return null;
      var r = n.getComputedStyle(t),
        o = Number.parseInt(r.zIndex, 10);
      if (Number.isNaN(o)) return null;
      if (e.has(r.position)) return o;
      var a = t.parentElement;
      if (a == null) return null;
      var i = n.getComputedStyle(a).display;
      return i.includes("flex") || i.includes("grid") ? o : null;
    }
    function u(e, t, n) {
      for (
        var r = Number(o("AdsAutoDSLayers.stylex.const").dsLayers[e]),
          a = null,
          i = t;
        i != null && (n == null || !i.contains(n));
        i = i.parentElement
      ) {
        var l = s(i);
        l != null && (a = l);
      }
      return a == null ? r : Math.max(r, a + 1);
    }
    l.default = u;
  },
  98,
);
