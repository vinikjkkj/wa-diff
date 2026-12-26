__d(
  "AdsExperimentsLogCreationDataAction",
  ["AdsExperimentsLogCreationLoggerPlugin", "Laminar"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = n("Laminar").__createAction(
      function () {
        return [];
      },
      function () {
        return [
          n("Laminar").__createLogger(
            "AdsExperimentsLogCreationLoggerPlugin",
            n("AdsExperimentsLogCreationLoggerPlugin"),
            {},
          ),
        ];
      },
      "AdsExperimentsLogCreation",
      void 0,
      void 0,
      function (e) {
        return function (n, r) {
          e(n, r);
        };
      },
    );
    a.exports = e;
  },
  null,
);
