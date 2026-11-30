__d(
  "AdsCMFilterValuesAPIUtils",
  ["AdsAPIObjectives", "AdsCMFilterValues"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = {};
    ((u[
      (s = o("AdsCMFilterValues")).AdsCMFilterValues.OBJECTIVE_APP_ENGAGEMENT
    ] = [
      (e = r("AdsAPIObjectives")).CANVAS_APP_ENGAGEMENT,
      e.MOBILE_APP_ENGAGEMENT,
    ]),
      (u[s.AdsCMFilterValues.APP_INSTALLS] = [
        e.APP_INSTALLS,
        e.CANVAS_APP_INSTALLS,
        e.MOBILE_APP_INSTALLS,
      ]),
      (u[s.AdsCMFilterValues.STATUS_COMPLETED] = [
        "completed",
        "recently_completed",
      ]),
      (u[s.AdsCMFilterValues.STATUS_REJECTED] = [
        "recently_rejected",
        "rejected",
      ]),
      (u[s.AdsCMFilterValues.STATUS_DELETED] = [
        "archived",
        "permanently_deleted",
      ]),
      (u[s.AdsCMFilterValues.STATUS_NOT_DELIVERING] = [
        "not_delivering",
        "not_published",
        "rejected",
      ]),
      (u[s.AdsCMFilterValues.STATUS_ACTIVE] = ["active", "limited"]),
      (u["65+"] = [">64"]));
    var c = {};
    Object.keys(u).forEach(function (e) {
      u[e].forEach(function (t) {
        c[t] !== void 0 ? (c[t] = null) : (c[t] = e);
      });
    });
    var d = function (t) {
        if (Array.isArray(t)) {
          var e = [];
          return (
            t.forEach(function (t) {
              var n = typeof t == "string" ? u[t] : void 0;
              e = e.concat(n || [t]);
            }),
            e
          );
        }
        return t;
      },
      m = function (t) {
        if (Array.isArray(t)) {
          var e = {};
          return t
            .map(function (t) {
              var n = typeof t == "string" ? c[t] : void 0;
              return n === void 0
                ? t
                : n === null || e[n]
                  ? null
                  : ((e[n] = !0), n);
            })
            .filter(function (e) {
              return e !== null;
            });
        }
        return t;
      };
    ((l.toAPI = d), (l.fromAPI = m));
  },
  98,
);
