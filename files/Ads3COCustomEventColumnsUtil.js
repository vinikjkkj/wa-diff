__d(
  "Ads3COCustomEventColumnsUtil",
  ["gkx", "observeRuntimeType"],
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
      if (
        (r("observeRuntimeType")(
          t,
          "Ads3COCustomEventColumnsUtil.setChannelAmbiguousCustomEventNames.customEvents",
        ),
        !e())
      ) {
        s = new Set();
        return;
      }
      var n = new Set(),
        o = new Set();
      t.forEach(function (e) {
        var t = e.dataSourceType,
          r = e.eventNames,
          a = u(t) ? n : o;
        r.forEach(function (e) {
          return a.add(e);
        });
      });
      var a = new Set();
      (o.forEach(function (e) {
        n.has(e) && a.add(e);
      }),
        (s = a));
    }
    function d(e) {
      return (
        r("observeRuntimeType")(
          e,
          "Ads3COCustomEventColumnsUtil.isChannelAmbiguousCustomEventName.eventName",
        ),
        r("observeRuntimeType")(
          s.has(e),
          "Ads3COCustomEventColumnsUtil.isChannelAmbiguousCustomEventName.return",
        )
      );
    }
    ((l.getIsAccountIn3COCustomEventColumnsSeparation = e),
      (l.setChannelAmbiguousCustomEventNames = c),
      (l.isChannelAmbiguousCustomEventName = d));
  },
  98,
);
