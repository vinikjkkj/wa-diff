__d(
  "AdsSiteLinksFormatConsentRefresh",
  ["parseISODate"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 17936064e5,
      s = 1e12;
    function u() {
      return Date.now() >= e;
    }
    function c(e) {
      if (e == null) return null;
      if (/^\d+$/.test(e)) {
        var t = Number(e);
        return t >= s ? t : t * 1e3;
      }
      if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/.test(e)) return null;
      var n = r("parseISODate")(e).getTime();
      return Number.isFinite(n) ? n : null;
    }
    function d(t) {
      var n = c(t);
      return n == null || n < e;
    }
    function m(e, t, n) {
      var r,
        o = (
          (r = e == null ? void 0 : e.reactive_control_settings) != null
            ? r
            : []
        )
          .flatMap(function (e) {
            var t;
            return (t = e.sticky_settings) != null ? t : [];
          })
          .filter(function (e) {
            return e.key === t;
          })
          .flatMap(function (e) {
            return e.value;
          })
          .filter(function (e) {
            return e.status === "OPT_OUT" && n(e.data_source);
          });
      return (
        o.length > 0 &&
        o.every(function (e) {
          return d(e.updated_time);
        })
      );
    }
    function p(e, t, n) {
      return m(e, t, function (e) {
        return e === n;
      });
    }
    function _(e, t) {
      return m(e, t, function () {
        return !0;
      });
    }
    function f(t) {
      return t == null || t * 1e3 < e;
    }
    ((l.SE_FORMAT_CONSENT_REFRESH_CUTOFF_MS = e),
      (l.isSEFormatConsentRefreshCutoffPassed = u),
      (l.getFormatStickyUpdatedTimeMs = c),
      (l.isFormatOptOutReleasedByRefresh = d),
      (l.areFormatOptOutsReleasedByRefresh = p),
      (l.areFormatLevelOptOutsReleasedByRefresh = _),
      (l.isAPlusCStickyOptOutReleasedByRefresh = f));
  },
  98,
);
