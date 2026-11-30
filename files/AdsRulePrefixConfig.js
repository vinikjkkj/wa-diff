__d(
  "AdsRulePrefixConfig",
  ["fbt", "AdRuleTimePreset", "AdsObjectTypes", "enumObjectKeys"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c = ".",
      d = "_",
      m = [(e = r("AdsObjectTypes")).ADGROUP, e.CAMPAIGN, e.CAMPAIGN_GROUP],
      p = {
        AD: {
          text: s._(/*BTDS*/ ""),
          prefix: "ad" + c,
          supportedObjectTypes: [e.ADGROUP],
        },
        ADSET: {
          text: s._(/*BTDS*/ ""),
          prefix: "adset" + c,
          supportedObjectTypes: [e.ADGROUP, e.CAMPAIGN],
        },
        CAMPAIGN: {
          text: s._(/*BTDS*/ ""),
          prefix: "campaign" + c,
          supportedObjectTypes: m,
        },
        TODAY: {
          text: s._(/*BTDS*/ ""),
          prefix: (u = r("AdRuleTimePreset")).TODAY + d,
          supportedObjectTypes: m,
        },
        YESTERDAY: {
          text: s._(/*BTDS*/ ""),
          prefix: u.YESTERDAY + d,
          supportedObjectTypes: m,
        },
        PREVIOUS_DAY: {
          text: s._(/*BTDS*/ ""),
          prefix: u.LAST_2_DAYS + d,
          supportedObjectTypes: m,
        },
        LAST_3_DAYS: {
          text: s._(/*BTDS*/ ""),
          prefix: u.LAST_3_DAYS + d,
          supportedObjectTypes: m,
        },
        LAST_7_DAYS: {
          text: s._(/*BTDS*/ ""),
          prefix: u.LAST_7_DAYS + d,
          supportedObjectTypes: m,
        },
        LIFETIME: {
          text: s._(/*BTDS*/ ""),
          prefix: u.LIFETIME + d,
          supportedObjectTypes: m,
        },
      };
    for (var _ of r("enumObjectKeys")(p)) {
      var f = p[_];
      f.prefix = f.prefix.toLowerCase();
    }
    var g = p;
    l.default = g;
  },
  226,
);
