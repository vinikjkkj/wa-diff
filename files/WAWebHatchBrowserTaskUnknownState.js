__d(
  "WAWebHatchBrowserTaskUnknownState",
  [
    "WATimeUtils",
    "WAWebHatchBrowserTaskState",
    "fbs",
    "react",
    "useWAWebTimeout",
  ],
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
    function _(e) {
      return {
        isStateUnknown: !0,
        state: "WORKING",
        subtitle: g(f(e)),
        title: null,
      };
    }
    function f(e) {
      var t,
        n =
          (t = o("WAWebHatchBrowserTaskState").nonBlank(e)) == null
            ? void 0
            : t.trim();
      return n != null && n.toLowerCase() !== "browser" ? n : null;
    }
    function g(e) {
      return e == null
        ? r("fbs")._(/*BTDS*/ "").toString()
        : r("fbs")
            ._(/*BTDS*/ "", [r("fbs")._param("task name", e)])
            .toString();
    }
    ((l.useIsStalledBrowserTaskAge = p),
      (l.unknownBrowserTaskStateFields = _),
      (l.browserTaskName = f));
  },
  226,
);
