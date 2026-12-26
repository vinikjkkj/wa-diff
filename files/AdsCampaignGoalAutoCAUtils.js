__d(
  "AdsCampaignGoalAutoCAUtils",
  ["fbt", "fbs"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = 730,
      u = 30,
      c = 730,
      d = [730, 180, 90, 60, 30];
    function m(e) {
      return e != null && d.includes(e);
    }
    function p(e) {
      return s._(/*BTDS*/ "", [s._plural(e, "number")]);
    }
    function _(e) {
      return e == null ? !1 : e >= u && e <= c;
    }
    function f(e) {
      var t;
      return (t =
        e == null
          ? void 0
          : e.find(function (e) {
              return _(e);
            })) != null
        ? t
        : null;
    }
    function g(e) {
      return (
        e != null &&
        e.length > 0 &&
        e.every(function (e) {
          return _(e);
        })
      );
    }
    function h(e) {
      return e != null && new Set(e).size === 1;
    }
    function y(e) {
      return r("fbs")
        ._(/*BTDS*/ "", [r("fbs")._plural(e, "number")])
        .toString();
    }
    ((l.AUTO_CA_DEFAULT_RETENTION_DAYS = e),
      (l.AUTO_CA_MIN_RETENTION_DAYS = u),
      (l.AUTO_CA_MAX_RETENTION_DAYS = c),
      (l.AUTO_CA_RETENTION_OPTIONS = d),
      (l.isSelectableRetention = m),
      (l.getRetentionDaysLabel = p),
      (l.isAutoCAApplied = _),
      (l.pickAppliedAutoCARetention = f),
      (l.isAutoCAAppliedForAll = g),
      (l.isRetentionUniform = h),
      (l.getAutoCADisplayName = y));
  },
  226,
);
