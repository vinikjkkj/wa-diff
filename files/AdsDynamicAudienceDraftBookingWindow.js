__d(
  "AdsDynamicAudienceDraftBookingWindow",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = { enabled: void 0, max_seconds: void 0, min_seconds: void 0 };
    function l(t) {
      var n = babelHelpers.extends({}, e, t),
        r = n.enabled,
        o = n.max_seconds,
        a = n.min_seconds;
      return { enabled: r, max_seconds: o, min_seconds: a };
    }
    i.makeAdsDynamicAudienceDraftBookingWindow = l;
  },
  66,
);
