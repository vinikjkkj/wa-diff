__d(
  "GeneratedLoggerUtils_DO_NOT_USE",
  ["invariant", "JstlMigrationFalcoEvent", "getDataWithLoggerOptions", "gkx"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = window.location.search.indexOf("showlog") > -1;
    function u(e, t, n) {
      r("JstlMigrationFalcoEvent").log(m(e, t, n));
    }
    function c(e, t, n) {
      r("JstlMigrationFalcoEvent").logImmediately(m(e, t, n));
    }
    function d(e, t, n) {
      r("JstlMigrationFalcoEvent").logCritical(m(e, t, n));
    }
    function m(e, t, n) {
      var o = r("getDataWithLoggerOptions")(t, n);
      return (
        p(e, o),
        function () {
          return { logger_config_name: e, payload: o };
        }
      );
    }
    function p(t, n) {
      var o = e || (t === "EPFrontendLoggerConfig" && r("gkx")("3917"));
      if (o && t === "EPFrontendLoggerConfig" && n)
        var a = n.event_name || "unknown",
          i = n.app || "unknown",
          l = n.surface || "",
          s = l ? " [" + l + "]" : "",
          u = Date.now(),
          c = new Date(u).toTimeString().split(" ")[0],
          d = a.toLowerCase(),
          m =
            d.includes("rendered") ||
            d.includes("error") ||
            d.includes("view_metric_results") ||
            d.includes("statsig_result_difference") ||
            d.includes("request_interrupted"),
          p = m ? "[EPFrontend]" : "[EPFrontend :click:]";
    }
    var _ = {
        log: u,
        logImmediately: c,
        logCritical: d,
        serializeVector: function (t) {
          if (!t || Array.isArray(t)) return t;
          if (t.toArray != null) {
            var e = t;
            return e.toArray();
          }
          if (
            typeof t == "object" &&
            t[typeof Symbol == "function" ? Symbol.iterator : "@@iterator"]
          )
            return Array.from(t);
          s(0, 3874, t);
        },
        serializeMap: function (t) {
          if (!t) return t;
          if (t.toJS != null) {
            var e = t;
            return e.toJS();
          }
          if (
            typeof t == "object" &&
            t[typeof Symbol == "function" ? Symbol.iterator : "@@iterator"]
          ) {
            var n = t,
              r = {};
            for (var o of n) r[o[0]] = o[1];
            return r;
          }
          if (Object.prototype.toString.call(t) === "[object Object]") return t;
          s(0, 3875, t);
        },
        checkExtraDataFieldNames: function (t, n) {
          Object.keys(t).forEach(function (e) {
            !Object.prototype.hasOwnProperty.call(n, e) || s(0, 3876, e);
          });
        },
        warnForInvalidFieldNames: function (t, n, r, o) {},
        throwIfNull: function (t, n) {
          return (t != null || s(0, 3877, n), t);
        },
      },
      f = _;
    l.default = f;
  },
  98,
);
