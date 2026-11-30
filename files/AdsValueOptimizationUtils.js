__d(
  "AdsValueOptimizationUtils",
  [
    "fbt",
    "AdCampaignDestination",
    "AdsAPIBidStrategies",
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsAccountUtils",
    "AdsAppUrlUtils",
    "AdsCampaignGroupROASUIState",
    "AdsCampaignRecordAccessors",
    "AdsConversionGoalVOStrings",
    "AdsDeliveryOmnichannelUtils",
    "AdsDeliveryVOEligibilityStrings",
    "AdsInterfacesLogger",
    "AdsODAXUtils",
    "AdsPromotedObjectTypes",
    "AdsRecommendationIaaExperimentUtils",
    "AdsRecommendationIapExperimentUtils",
    "AdsValueOptimizationUIState",
    "AppAdsValueOptimizationStrings",
    "FBLogger",
    "IOS14Utils",
    "IsAppAdUtils",
    "getErrorSafe",
    "gkx",
    "isEmpty",
    "isTruthy",
    "qex",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c,
      d = [
        (u = r("AdsCampaignGroupROASUIState")).ENABLED,
        u.DISABLED_BY_ELIGIBILITY,
        u.DISABLED_BY_CATALOG_ELIGIBILITY,
        u.DISABLED_BY_TRUST_TIER,
      ],
      m = [
        u.DISABLED_BY_CATALOG_ELIGIBILITY,
        u.DISABLED_BY_ELIGIBILITY,
        u.DISABLED_BY_TRUST_TIER,
      ],
      p = [
        (c = r("AdsValueOptimizationUIState")).DISABLED_BY_ELIGIBILITY,
        c.DISABLED_BY_IOS14_ELIGIBILITY,
        c.DISABLED_BY_TRUST_TIER,
      ],
      _ = [].concat(p, [c.ENABLED]);
    function f(e) {
      return e != null && _.includes(e);
    }
    function g(e) {
      return e != null && p.includes(e);
    }
    function h(e, t) {
      return (
        e != null &&
        t &&
        r("AdsAccountUtils").hasCapability(
          e,
          "SHOULD_DEFAULT_VALUE_OPTIMIZATION_FOR_NEKO",
        )
      );
    }
    function y(e, t, n, a) {
      if (
        r("IOS14Utils").isIOS14AdAccount(e) ||
        t !== r("AdsAPIObjectives").APP_INSTALLS ||
        n == null
      )
        return !1;
      var i = n == null ? void 0 : n.includes("AdImpression"),
        l = n == null ? void 0 : n.includes("Purchase"),
        s = i || l;
      if (
        s !== !0 ||
        a === r("AdsAPIBidStrategies").COST_CAP ||
        a === r("AdsAPIBidStrategies").LOWEST_COST_WITH_BID_CAP
      )
        return !1;
      var u =
          o("AdsRecommendationIapExperimentUtils").shouldShowIapPfrByAccount(
            !1,
          ) &&
          o(
            "AdsRecommendationIapExperimentUtils",
          ).shouldShowNestedRecoveryQeByAccount(!1),
        c = o("AdsRecommendationIaaExperimentUtils").shouldShowIaaPfrByAccount(
          !1,
        );
      return (u && l) || (c && i);
    }
    function C() {
      return r("gkx")("8503");
    }
    function b() {
      return r("gkx")("28089");
    }
    function v() {
      return r("qex")._("4999") === !0;
    }
    function S() {
      return v() ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    function R() {
      return v() ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
    }
    function L(e) {
      return (e === void 0 && (e = !1), C());
    }
    function E(e) {
      return r("AdsAccountUtils").hasCapability(
        e,
        "CAN_DEFAULT_ROAS_CF_MIN_ROAS",
      );
    }
    var k = "571188993373447",
      I = "296463804090290";
    function T(e, t, n, a, i, l, s) {
      (l === void 0 && (l = !1), s === void 0 && (s = !1));
      var u =
        t &&
        o("AdsODAXUtils").maybeTranslateObjectiveByPromotedObjectType(t, n);
      if (
        (e == null ? void 0 : e.valueOptimizationState) ===
          r("AdsValueOptimizationUIState").DISABLED_BY_ELIGIBILITY ||
        l === !0
      ) {
        if (u === r("AdsAPIObjectives").PRODUCT_CATALOG_SALES)
          return o(
            "AdsConversionGoalVOStrings",
          ).getIneligibleCatalogSaleValueOptimizationHoverCardNew();
        var c = r("IsAppAdUtils").isInAppAdsEligible(
            u,
            null,
            i,
            r("AdsAPIOptimizationGoals").VALUE,
            s,
          ),
          d = r("AdsAppUrlUtils").isItunesURL(i);
        if (d && u === r("AdsAPIObjectives").APP_INSTALLS) {
          var m = r("qex")._("2932") === !0;
          if (m) return D(c);
        }
        return c
          ? o(
              "AppAdsValueOptimizationStrings",
            ).getAppAdsValueOptimizationDisableTooltipContent()
          : o("AdsDeliveryVOEligibilityStrings")
              .PIXEL_INELIGIBLE_VALUE_OPTIMIZATION_HOVER_CARD;
      }
      if (
        (e == null ? void 0 : e.valueOptimizationState) ===
        r("AdsValueOptimizationUIState").DISABLED_BY_IOS14_ELIGIBILITY
      )
        return a === !0
          ? o(
              "AdsConversionGoalVOStrings",
            ).getIOS14IneligibleValueOptimizationHoverCard()
          : o("AdsDeliveryVOEligibilityStrings")
              .IOS14_INELIGIBLE_VALUE_OPTIMIZATION_HOVER_CARD;
    }
    function D(e) {
      return e
        ? o(
            "AppAdsValueOptimizationStrings",
          ).getIAAVOEligibilityTooltipContent()
        : o(
            "AppAdsValueOptimizationStrings",
          ).getIAPVOEligibilityTooltipContent();
    }
    function x(t, n, o, a) {
      return n !== r("AdsAPIObjectives").APP_INSTALLS &&
        n !== r("AdsAPIObjectives").MOBILE_APP_INSTALLS
        ? g(a)
        : t || o == null || (e || (e = r("isEmpty")))(o);
    }
    function $(e, t, n, o, a, i) {
      if (
        (i === void 0 && (i = !0),
        t == null ||
          e == null ||
          n == null ||
          r("isTruthy")(t.is_tier_0) ||
          r("isTruthy")(t.is_tier_1) ||
          !o ||
          (n == null ? void 0 : n.bid_strategy) ===
            r("AdsAPIBidStrategies").COST_CAP ||
          (n == null ? void 0 : n.bid_strategy) ===
            r("AdsAPIBidStrategies").LOWEST_COST_WITH_BID_CAP ||
          !r("gkx")("18205"))
      )
        return !1;
      try {
        var l;
        r("AdsInterfacesLogger").log({
          eventName: "default_value_optimization_goal",
          data:
            ((l = {}),
            (l.event_source = a),
            (l.campaign_id = e == null ? void 0 : e.campaign_id),
            (l.accountid = t == null ? void 0 : t.account_id),
            l),
        });
      } catch (e) {
        r("FBLogger")("default_value_optimization_goal")
          .catching(r("getErrorSafe")(e))
          .mustfix("Unexpected error on VO defaulting");
      }
      return !0;
    }
    function P() {
      return !0;
    }
    function N(e) {
      var t = new Set([
        r("AdsAPIObjectives").OUTCOME_SALES,
        r("AdsAPIObjectives").PRODUCT_CATALOG_SALES,
      ]);
      return t.has(e) ? null : s._(/*BTDS*/ "");
    }
    function M(e) {
      var t = e.featureName;
      return s._(/*BTDS*/ "", [s._param("feature name", t)]);
    }
    var w = function (t) {
        var e = t.campaign;
        if (
          (e == null ? void 0 : e.id) != null &&
          e.optimization_goal !==
            r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS
        )
          return { campaignIDs: new Set([e.id]) };
      },
      A = function (t) {
        var e,
          n,
          a,
          i,
          l,
          s,
          u,
          c,
          d,
          m = t.campaign;
        if ((m == null ? void 0 : m.id) != null) {
          var p =
              m.conversion_locations === r("AdsPromotedObjectTypes").MOBILE_APP,
            _ =
              m.destination_type == null ||
              m.destination_type === r("AdCampaignDestination").UNDEFINED,
            f =
              m.destination_type === r("AdCampaignDestination").WEBSITE ||
              (_ &&
                (m.promoted_object == null ||
                  (((e = m.promoted_object) == null
                    ? void 0
                    : e.application_id) == null &&
                    ((n = m.promoted_object) == null
                      ? void 0
                      : n.object_store_url) == null &&
                    ((a = m.promoted_object) == null
                      ? void 0
                      : a.omnichannel_object) == null))),
            g = {
              destination_type: m.destination_type,
              promoted_object: m.promoted_object
                ? {
                    application_id:
                      (i = m.promoted_object) == null
                        ? void 0
                        : i.application_id,
                    omnichannel_object:
                      (l = m.promoted_object) != null && l.omnichannel_object
                        ? {
                            offline:
                              (s =
                                (u = m.promoted_object) == null ||
                                (u = u.omnichannel_object) == null ||
                                (u = u.offline) == null
                                  ? void 0
                                  : u.toArray().map(function (e) {
                                      return e.toJS();
                                    })) != null
                                ? s
                                : null,
                            onsite:
                              (c =
                                (d = m.promoted_object) == null ||
                                (d = d.omnichannel_object) == null ||
                                (d = d.onsite) == null
                                  ? void 0
                                  : d.toArray().map(function (e) {
                                      return e.toJS();
                                    })) != null
                                ? c
                                : null,
                          }
                        : null,
                  }
                : null,
            },
            h = o(
              "AdsDeliveryOmnichannelUtils",
            ).canUseOmnichannelForWebsiteAndApp(g);
          if (p || (!f && !h)) return { campaignIDs: new Set([m.id]) };
        }
      },
      F = new Set(["PURCHASE", "OTHER"]),
      O = function (t) {
        var e,
          n,
          r,
          o = t.campaign;
        if ((o == null ? void 0 : o.id) != null) {
          var a =
            (e =
              (n = o.promoted_object) == null ||
              (n = n.omnichannel_object) == null ||
              (n = n.pixel) == null ||
              (n = n.get(0)) == null
                ? void 0
                : n.get("custom_event_type")) != null
              ? e
              : (r = o.promoted_object) == null
                ? void 0
                : r.custom_event_type;
          if (a != null && !F.has(a)) return { campaignIDs: new Set([o.id]) };
        }
      };
    function B(e) {
      return e.lightweight_split_test === "VALUE_OPTIMIZATION_GOAL" &&
        O({ campaign: e }) != null
        ? r("AdsCampaignRecordAccessors").lightweight_split_test.delete(e)
        : e;
    }
    ((l.CAMPAIGN_GROUP_ROAS_SHOWING_STATES = d),
      (l.CAMPAIGN_GROUP_ROAS_DISABLED_STATES = m),
      (l.showVOBasedOnVOUIState = f),
      (l.showVODisabledBasedOnVOUIState = g),
      (l.shouldDefaultValueForMobileAppInstall = h),
      (l.shouldDefaultValueOptimizationForAppInstallsObjective = y),
      (l.isViewThroughDefaultEnabledForVO = C),
      (l.isMidflightPublishAndPauseEnabled = b),
      (l.genRenameToROASEnabled = v),
      (l.genValuePerfGoalName = S),
      (l.genValuePerfAboutLinkName = R),
      (l.isViewThroughDefaultEnabledForVOQE = L),
      (l.shouldDefaultValueForProductCatalogSales = E),
      (l.VALUE_OPTIMIZATION_CMSID = k),
      (l.MAXIMIZE_VALUE_OPTIMIZATION_CMSID = I),
      (l.getValueOptimizationDisabledMessage = T),
      (l.isValueOptimizationDisabled = x),
      (l.shouldDefaultVOOptimizationGoal = $),
      (l.isVOGoalPFRPCAEnabled = P),
      (l.getInvalidObjectiveErrorForValueOptimizationGoalABTest = N),
      (l.getObjectiveCompatibilityErrorMessageForValueOptimizationGoalABTest =
        M),
      (l.isPerformanceGoalNotEligibleForVoABTest = w),
      (l.isConversionLocationNotEligibleForVoABTest = A),
      (l.isConversionEventNotEligibleForVoABTest = O),
      (l.clearVoABTestOnIneligibleConversionEvent = B));
  },
  226,
);
