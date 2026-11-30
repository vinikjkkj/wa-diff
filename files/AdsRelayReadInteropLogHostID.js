__d(
  "AdsRelayReadInteropLogHostID",
  ["AdsQPLEvent", "ExecutionEnvironment", "justknobx", "qpl"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(t, n) {
      if (r("justknobx")._("1562")) {
        var a = null;
        (e || (e = r("ExecutionEnvironment"))).canUseDOM &&
          (a = r("justknobx")._("1586") ? document.location.href : null);
        var i = o("AdsQPLEvent")
          .event(r("qpl")._(41485875, "963"))
          .startFromTime();
        (i.annotate({ string: { hostID: t, source: n, url: a } }), i.stop());
      }
    }
    l.maybeLogHostID = s;
  },
  98,
);
