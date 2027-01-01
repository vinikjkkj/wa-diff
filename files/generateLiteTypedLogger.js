__d(
  "generateLiteTypedLogger",
  ["JstlMigrationFalcoEvent", "getDataWithLoggerOptions"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      var o = r("getDataWithLoggerOptions")(t, n);
      return function () {
        return { logger_config_name: e, payload: o };
      };
    }
    function s(t) {
      return {
        log: function (o, a) {
          r("JstlMigrationFalcoEvent").log(e(t, o, a));
        },
        logVital: function (o, a) {
          r("JstlMigrationFalcoEvent").logImmediately(e(t, o, a));
        },
        logImmediately: function (o, a) {
          r("JstlMigrationFalcoEvent").logCritical(e(t, o, a));
        },
      };
    }
    l.default = s;
  },
  98,
);
