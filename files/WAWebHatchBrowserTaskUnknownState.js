__d(
  "WAWebHatchBrowserTaskUnknownState",
  ["WATimeUtils", "fbs", "react", "useWAWebTimeout"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = s.useEffect,
      c = s.useState,
      d = 7500,
      m = 1e3;
    function p(e) {
      var t = e != null ? e + d : null,
        n = c(o("WATimeUtils").unixTime),
        r = n[0],
        a = n[1],
        i = o("useWAWebTimeout").useManualTimeout(function () {
          return a(o("WATimeUtils").unixTime());
        }),
        l = i[0],
        s = i[1];
      return (
        u(
          function () {
            if (!(t == null || r >= t)) return (l((t - r) * m), s);
          },
          [s, t, r, l],
        ),
        t != null && r >= t
      );
    }
    function _() {
      return {
        isStateUnknown: !0,
        state: "WORKING",
        subtitle: r("fbs")._(/*BTDS*/ "").toString(),
      };
    }
    ((l.useIsStalledBrowserTaskAge = p), (l.unknownBrowserTaskStateFields = _));
  },
  226,
);
