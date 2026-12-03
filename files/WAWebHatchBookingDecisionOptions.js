__d(
  "WAWebHatchBookingDecisionOptions",
  ["WAWebHatchDecisionKinds"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t,
        n = e.find(function (e) {
          return e.kind === "deny";
        }),
        r =
          (t = e.find(function (e) {
            return e.kind === "allow_once";
          })) != null
            ? t
            : e.find(function (e) {
                return !o("WAWebHatchDecisionKinds").isHatchDenyKind(e.kind);
              });
      return [r, n].filter(Boolean);
    }
    l.hatchBookingDecisionOptions = e;
  },
  98,
);
