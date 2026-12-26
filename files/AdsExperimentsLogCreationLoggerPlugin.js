__d(
  "AdsExperimentsLogCreationLoggerPlugin",
  ["AdsExperimentsFunnelLogger"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        log: function (t) {
          var e;
          r("AdsExperimentsFunnelLogger").logCreationAction(
            t.creationAction,
            (e = t.options) != null ? e : {},
          );
        },
      },
      s = e;
    l.default = s;
  },
  98,
);
