__d(
  "MAWGetReportedQplEvents",
  ["MessengerInfraReport", "Promise"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = function () {
        return (e || (e = n("Promise"))).resolve(
          o("MessengerInfraReport").reportedEvents,
        );
      };
    l.getReportedQplEvents = s;
  },
  98,
);
