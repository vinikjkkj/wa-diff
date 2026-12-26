__d(
  "AdsExperimentsFunnelLogLoggerPlugin",
  ["AdsExperimentsFunnelLogger"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        log: function (t) {
          var e = r("AdsExperimentsFunnelLogger")
            .withAccountID(t.accountID)
            .setAction(t.logAction);
          (Object.entries(t.payloads).forEach(function (t) {
            var n = t[0],
              r = t[1];
            return e.addActionPayload(n, r);
          }),
            e.log());
        },
      },
      s = e;
    l.default = s;
  },
  98,
);
