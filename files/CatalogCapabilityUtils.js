__d(
  "CatalogCapabilityUtils",
  [],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      return !!(e && e[t] === "enabled");
    }
    function s(e) {
      var t = {};
      if (e != null)
        for (var n of e) {
          var r = n.capability,
            o = n.state;
          r != null && o != null && (t[r] = o);
        }
      return t;
    }
    ((l.isCapabilityEnabled = e), (l.convertCapabilitiesArrayToMap = s));
  },
  98,
);
