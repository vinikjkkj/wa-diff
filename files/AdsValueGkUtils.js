__d(
  "AdsValueGkUtils",
  [
    "AdsValueAdjustmentRuleGoalCardUtils",
    "AdsValueAdjustmentRulePersonaAPIConstants",
    "FBLogger",
    "ValueRulesModalEntryPoint",
    "getErrorSafe",
    "gkx",
    "justknobx",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return (
        e === void 0 && (e = !1),
        e ? r("gkx")("7418") : r("gkx")("24781")
      );
    }
    function s() {
      return r("gkx")("7824");
    }
    function u(e) {
      return (
        e === void 0 && (e = !1),
        e || r("gkx")("1457")
          ? r("AdsValueAdjustmentRulePersonaAPIConstants")
              .MAX_VAR_COLLECTION_PER_ACCOUNT_FOR_API
          : r("AdsValueAdjustmentRulePersonaAPIConstants")
              .MAX_VAR_COLLECTION_PER_ACCOUNT
      );
    }
    function c(e) {
      return (
        e === void 0 && (e = !0),
        e ? r("gkx")("16289") : r("gkx")("8908")
      );
    }
    function d() {
      try {
        return r("justknobx")._("6803");
      } catch (e) {
        return !1;
      }
    }
    function m(e) {
      e === void 0 && (e = !0);
      var t = e ? r("gkx")("28387") : r("gkx")("2299");
      if (t) return !0;
      if (d()) return !1;
      var n = e ? r("gkx")("28388") : r("gkx")("2484");
      if (!n) return !1;
      try {
        var o = e ? r("qex")._("4601") : r("qex")._("478");
        return o === !0;
      } catch (e) {
        return !1;
      }
    }
    function p() {
      try {
        return r("justknobx")._("6077");
      } catch (e) {
        return !1;
      }
    }
    function _() {
      return r("gkx")("19004");
    }
    function f() {
      return r("gkx")("26266");
    }
    var g = !1;
    function h() {
      try {
        return r("justknobx")._("8960");
      } catch (e) {
        return (
          g ||
            ((g = !0),
            r("FBLogger")("ads_value_adjustment_rules")
              .catching(r("getErrorSafe")(e))
              .warn("VAR audience label picker kill switch read failed")),
          !1
        );
      }
    }
    function y() {
      return r("gkx")("13551");
    }
    function C() {
      return r("gkx")("23126");
    }
    function b(e, t) {
      return (e ===
        o("ValueRulesModalEntryPoint").ValueRulesModalEntryPoint.L2_NCA_GOAL ||
        e ===
          o("ValueRulesModalEntryPoint").ValueRulesModalEntryPoint
            .L2_BROAD_GOAL) &&
        (C() ||
          (t != null
            ? t
            : o(
                "AdsValueAdjustmentRuleGoalCardUtils",
              ).isGoalCardVARBehaviorEnabled(e)))
        ? !0
        : e ===
            o("ValueRulesModalEntryPoint").ValueRulesModalEntryPoint
              .L2_PLACEMENT ||
            e ===
              o("ValueRulesModalEntryPoint").ValueRulesModalEntryPoint
                .L2_CONVERSION_LOCATION ||
            e ===
              o("ValueRulesModalEntryPoint").ValueRulesModalEntryPoint
                .L2_AUDIENCE;
    }
    function v() {
      return r("gkx")("3250");
    }
    function S() {
      return r("gkx")("4804");
    }
    function R() {
      return r("gkx")("22029");
    }
    function L() {
      return r("gkx")("10808");
    }
    function E() {
      return R() || L();
    }
    ((l.isAdsValueRulesUsabilityH2Enabled = e),
      (l.isOmniVAREligible = s),
      (l.getMaxNumRuleSets = u),
      (l.isPVARPersonalizedWeightsEnabled = c),
      (l.isPVARFloorTestKillswitchEnabled = d),
      (l.isPVARBidAdjustmentRangeRolloutEnabled = m),
      (l.isPVARAutofilledTemplateButtonEnabled = p),
      (l.isAudienceLabelEnabledForBeta = _),
      (l.isAudienceLabelEnabledForGA = f),
      (l.isAudienceLabelTieredSelectorEnabled = h),
      (l.isAdsValueRulesWithMinRoasEnabled = y),
      (l.isFederatedVAREntryPoint = b),
      (l.isAdsValueRulesBidPresetTiersEnabled = v),
      (l.isAdsValueRulesAudienceModalEnabled = S),
      (l.isPVARExpansionFlatListEnabled = R),
      (l.isPVARExpansionAccordionEnabled = L),
      (l.isPVARExpansionEnabled = E));
  },
  98,
);
