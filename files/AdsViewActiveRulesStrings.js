__d(
  "AdsViewActiveRulesStrings",
  [
    "fbt",
    "AdsRuleUtils",
    "GeoIcon.react",
    "meta-brand-arrow-up-diagonal-right-square-filled-12",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = s._(/*BTDS*/ ""),
      d = s._(/*BTDS*/ ""),
      m = function () {
        return s._(/*BTDS*/ "", [
          s._param(
            "external link icon",
            u.jsx(r("GeoIcon.react"), {
              color: "inherit",
              icon: o("meta-brand-arrow-up-diagonal-right-square-filled-12")
                .metaBrandArrowUpDiagonalRightSquareShareExternalFilled12,
            }),
          ),
        ]);
      },
      p = s._(/*BTDS*/ "");
    function _(e) {
      var t = o("AdsRuleUtils").getObjectCountFromSelection(e),
        n = o("AdsRuleUtils").getObjectTypeFromSelection(e);
      return t === 1
        ? s._(/*BTDS*/ "", [
            s._enum(n, {
              ADGROUP: "ad",
              CAMPAIGN: "ad set",
              CAMPAIGN_GROUP: "campaign",
            }),
          ])
        : s._(/*BTDS*/ "", [
            s._enum(n, {
              ADGROUP: "ads",
              CAMPAIGN: "ad sets",
              CAMPAIGN_GROUP: "campaigns",
            }),
            s._param("count", t),
          ]);
    }
    _.displayName = _.name + " [from " + i.id + "]";
    function f(e) {
      var t = o("AdsRuleUtils").getObjectCountFromSelection(e),
        n = o("AdsRuleUtils").getObjectTypeFromSelection(e);
      return t === 1
        ? s._(/*BTDS*/ "", [
            s._enum(n, {
              ADGROUP: "ad",
              CAMPAIGN: "ad set",
              CAMPAIGN_GROUP: "campaign",
            }),
          ])
        : s._(/*BTDS*/ "", [
            s._enum(n, {
              ADGROUP: "ads",
              CAMPAIGN: "ad sets",
              CAMPAIGN_GROUP: "campaigns",
            }),
            s._param("count", t),
          ]);
    }
    f.displayName = f.name + " [from " + i.id + "]";
    var g = s._(/*BTDS*/ ""),
      h = s._(/*BTDS*/ "");
    function y(e, t) {
      var n = o("AdsRuleUtils").getObjectCountFromSelection(t),
        r = o("AdsRuleUtils").getObjectTypeFromSelection(t);
      return n === 1
        ? s._(/*BTDS*/ "", [
            s._plural(e, "number"),
            s._enum(r, {
              ADGROUP: "ad",
              CAMPAIGN: "ad set",
              CAMPAIGN_GROUP: "campaign",
            }),
            s._plural(e),
          ])
        : s._(/*BTDS*/ "", [
            s._plural(e, "number"),
            s._enum(r, {
              ADGROUP: "ads",
              CAMPAIGN: "ad sets",
              CAMPAIGN_GROUP: "campaigns",
            }),
            s._plural(e),
          ]);
    }
    ((y.displayName = y.name + " [from " + i.id + "]"),
      (l.activeRulesModalHeading = c),
      (l.errorLoadingRulesModalHeading = d),
      (l.manageRulesButtonText = m),
      (l.tryAgainButtonText = p),
      (l.activeRulesApplyToText = _),
      (l.noActiveRulesText = f),
      (l.errorLoadingActiveRulesText = g),
      (l.adObjectNameCardLinkText = h),
      (l.adObjectNameCardNoticeText = y));
  },
  226,
);
