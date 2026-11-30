__d(
  "AdsLoggingUtils",
  ["AdsPerfTiming", "performanceAbsoluteNow"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(e, t) {
      var n;
      return (
        (e.includes("perf_scenario") &&
          (t == null || (n = t.active_scenarios) == null ? void 0 : n[0])) ||
        ""
      );
    }
    function u(t, n, a, i, l) {
      if (n !== "action_dispatched") {
        var u = l === !0 ? "groupCollapsed" : "info";
        (console[u](
          "LOG [" + (i || "PE") + "]",
          "{" + (t || "") + "}",
          n,
          "@" +
            ((e || (e = r("performanceAbsoluteNow")))() -
              o("AdsPerfTiming").start) /
              1e3 +
            "s",
          s(n, a),
          a,
        ),
          l === !0 && (console.trace(), console.groupEnd()));
      }
    }
    ((l.getEventSummary = s), (l.logToConsole = u));
  },
  98,
);
