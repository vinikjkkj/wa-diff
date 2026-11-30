__d(
  "AdsRuleConditionDescriptionUtils",
  [
    "fbt",
    "AdRuleConfig.experimental",
    "AdsRuleConditionUtils",
    "AdsRuleDefaultConditionPlugin",
    "AdsUniqueMetricsHelpID",
    "GeoLink.react",
    "intlNumUtils",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react"));
    function c(e, t) {
      return (
        o("AdsRuleConditionUtils").maybeLocalizeGlobalFieldConfig(t),
        o("AdsRuleDefaultConditionPlugin").getDescriptionForClause(e, t)
      );
    }
    var d = s._(/*BTDS*/ ""),
      m = s._(/*BTDS*/ "");
    function p() {
      return s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m1",
          u.jsx(r("GeoLink.react"), {
            href: o("AdsUniqueMetricsHelpID").getUniqueMetricsHelpURL(),
            target: "_blank",
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]);
    }
    p.displayName = p.name + " [from " + i.id + "]";
    function _() {
      var e = o("intlNumUtils").formatNumberWithThousandDelimiters(
        r("AdRuleConfig.experimental")
          .LIFETIME_IMPRESSION_COUNT_FOR_SEMISTABILITY_FILTER,
      );
      return s._(/*BTDS*/ "", [s._param("number of impressions", e)]);
    }
    ((_.displayName = _.name + " [from " + i.id + "]"),
      (l.getFilterClauseText = c),
      (l.DEFINITION_HEADER = d),
      (l.WHAT_FOR_HEADER = m),
      (l.getLifeTimeImpressionsDefinitionText = p),
      (l.getLifetimeImpressionsWhatForText = _));
  },
  226,
);
