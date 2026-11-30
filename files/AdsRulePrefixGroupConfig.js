__d(
  "AdsRulePrefixGroupConfig",
  ["fbt", "AdsRulePrefixConfig"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = {
        OBJECT_LEVEL: {
          text: s._(/*BTDS*/ ""),
          prefixes: [(e = r("AdsRulePrefixConfig")).AD, e.ADSET, e.CAMPAIGN],
          key: "object_level_prefixes",
        },
        TIME_RANGE: {
          text: s._(/*BTDS*/ ""),
          prefixes: [
            e.TODAY,
            e.YESTERDAY,
            e.PREVIOUS_DAY,
            e.LAST_3_DAYS,
            e.LAST_7_DAYS,
            e.LIFETIME,
          ],
          key: "time_range_prefixes",
        },
      },
      c = u;
    l.default = c;
  },
  226,
);
