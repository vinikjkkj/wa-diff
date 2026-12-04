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
    function u() {
      return r("gkx")("29248");
    }
    function c() {
      return r("gkx")("1457");
    }
    function d(e) {
      return (
        e === void 0 && (e = !1),
        e || c()
          ? r("AdsValueAdjustmentRulePersonaAPIConstants")
              .MAX_VAR_COLLECTION_PER_ACCOUNT_FOR_API
          : r("AdsValueAdjustmentRulePersonaAPIConstants")
              .MAX_VAR_COLLECTION_PER_ACCOUNT
      );
    }
    function m() {
      return r("gkx")("14761");
    }
    function p(e) {
      return (
        e === void 0 && (e = !0),
        e ? r("gkx")("16289") : r("gkx")("8908")
      );
    }
    function _() {
      try {
        return r("justknobx")._("6803");
      } catch (e) {
        return !1;
      }
    }
    function f(e) {
      e === void 0 && (e = !0);
      var t = e ? r("gkx")("28387") : r("gkx")("2299");
      if (t) return !0;
      if (_()) return !1;
      var n = e ? r("gkx")("28388") : r("gkx")("2484");
      if (!n) return !1;
      try {
        var o = e ? r("qex")._("4601") : r("qex")._("478");
        return o === !0;
      } catch (e) {
        return !1;
      }
    }
    function g() {
      try {
        return r("justknobx")._("6077");
      } catch (e) {
        return !1;
      }
    }
    function h() {
      return r("gkx")("19004");
    }
    function y() {
      return r("gkx")("26266");
    }
    var C = !1;
    function b() {
      try {
        return r("justknobx")._("8960");
      } catch (e) {
        return (
          C ||
            ((C = !0),
            r("FBLogger")("ads_value_adjustment_rules")
              .catching(r("getErrorSafe")(e))
              .warn("VAR audience label picker kill switch read failed")),
          !1
        );
      }
    }
    function v() {
      return r("gkx")("23756");
    }
    function S() {
      return r("gkx")("8381");
    }
    function R() {
      return r("gkx")("13551");
    }
    function L() {
      return r("gkx")("23126");
    }
    function E(e, t) {
      return (e ===
        o("ValueRulesModalEntryPoint").ValueRulesModalEntryPoint.L2_NCA_GOAL ||
        e ===
          o("ValueRulesModalEntryPoint").ValueRulesModalEntryPoint
            .L2_BROAD_GOAL) &&
        (L() ||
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
    function k() {
      return r("gkx")("3250");
    }
    function I() {
      return r("gkx")("4804");
    }
    function T() {
      return r("gkx")("22029");
    }
    function D() {
      return r("gkx")("10808");
    }
    function x() {
      return T() || D();
    }
    ((l.isAdsValueRulesUsabilityH2Enabled = e),
      (l.isOmniVAREligible = s),
      (l.isOmniCLVREditAfterPublishEnabled = u),
      (l.getMaxNumRuleSets = d),
      (l.isHeuristicDefaultWeightsEnabled = m),
      (l.isPVARPersonalizedWeightsEnabled = p),
      (l.isPVARFloorTestKillswitchEnabled = _),
      (l.isPVARBidAdjustmentRangeRolloutEnabled = f),
      (l.isPVARAutofilledTemplateButtonEnabled = g),
      (l.isAudienceLabelEnabledForBeta = h),
      (l.isAudienceLabelEnabledForGA = y),
      (l.isAudienceLabelTieredSelectorEnabled = b),
      (l.isVAREligibleForVOAutobid = v),
      (l.isBidMultipliersGuidedMigrationToolEnabled = S),
      (l.isAdsValueRulesWithMinRoasEnabled = R),
      (l.isFederatedVAREntryPoint = E),
      (l.isAdsValueRulesBidPresetTiersEnabled = k),
      (l.isAdsValueRulesAudienceModalEnabled = I),
      (l.isPVARExpansionFlatListEnabled = T),
      (l.isPVARExpansionAccordionEnabled = D),
      (l.isPVARExpansionEnabled = x));
  },
  98,
);
