__d(
  "adsRuleRecommendedRulesLogging",
  ["AdsALCustomEvent"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t,
        n,
        r = e.objectLevel,
        a = e.ruleKeys,
        i = e.step,
        l = e.thresholdVariant;
      o("AdsALCustomEvent").AdsALCustomEventLogger.log(
        "ads_rule_recommended_rules_create",
        {
          int: ((t = {}), (t["ads_rule:rule_count"] = String(a.length)), t),
          string:
            ((n = {}),
            (n["ads_rule:object_level"] = r != null ? r : "NONE"),
            (n["ads_rule:rule_keys"] = a.join(",")),
            (n["ads_rule:step"] = i),
            (n["ads_rule:threshold_defaults"] = JSON.stringify(l.defaults)),
            (n["ads_rule:threshold_variant"] = l.tag),
            n),
        },
      );
    }
    function s(e) {
      var t,
        n = e.recommendedRuleKey,
        r = e.ruleID,
        a = e.thresholdVariant,
        i = e.uiCreationSource,
        l =
          ((t = {}),
          (t["ads_rule:recommended_rule_key"] = n),
          (t["ads_rule:result"] = r != null ? "created" : "failed"),
          (t["ads_rule:ui_creation_source"] = i != null ? i : "unknown"),
          t);
      (r != null && (l["ads_rule:rule_id"] = String(r)),
        a != null &&
          ((l["ads_rule:threshold_defaults"] = JSON.stringify(a.defaults)),
          (l["ads_rule:threshold_variant"] = a.tag)),
        o("AdsALCustomEvent").AdsALCustomEventLogger.log(
          "ads_rule_recommended_rule_created",
          { string: l },
        ));
    }
    function u(e) {
      var t,
        n,
        r = e.arm,
        a = e.hasRecommendedRulesEntry;
      o("AdsALCustomEvent").AdsALCustomEventLogger.log(
        "ads_rule_more_menu_opened",
        {
          bool: ((t = {}), (t["ads_rule:has_recommended_rules_entry"] = a), t),
          string: ((n = {}), (n["ads_rule:arm"] = r), n),
        },
      );
    }
    ((l.logAdsRuleRecommendedRulesCreate = e),
      (l.logAdsRuleRecommendedRuleCreated = s),
      (l.logAdsRuleMoreMenuOpened = u));
  },
  98,
);
