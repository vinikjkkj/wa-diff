__d(
  "Ads3COCustomEventColumnsUtil",
  ["gkx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      return r("gkx")("26908");
    }
    var s = new Set();
    function u(e) {
      return e === "PIXEL" || e === "BUSINESS_MESSAGING";
    }
    function c(t) {
      if (!e()) {
        s = new Set();
        return;
      }
      var n = new Set(),
        r = new Set();
      t.forEach(function (e) {
        var t = e.dataSourceType,
          o = e.eventNames,
          a = u(t) ? n : r;
        o.forEach(function (e) {
          return a.add(e);
        });
      });
      var o = new Set();
      (r.forEach(function (e) {
        n.has(e) && o.add(e);
      }),
        (s = o));
    }
    function d(e) {
      return s.has(e);
    }
    ((l.getIsAccountIn3COCustomEventColumnsSeparation = e),
      (l.setChannelAmbiguousCustomEventNames = c),
      (l.isChannelAmbiguousCustomEventName = d));
  },
  98,
);
