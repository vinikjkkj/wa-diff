__d(
  "AdsUECampaignIncrementalAttributionUtils",
  [
    "$InternalEnum",
    "AdCampaignConversionMultiEventProducts",
    "AdCampaignLJORollout",
    "AdsAPIBidStrategies",
    "AdsAPICampaignRecordUtils",
    "AdsAPICostBiddingModes",
    "AdsAPIOptimizationGoals",
    "AdsBulkValueUtils",
    "AdsCampaignRecordAccessors",
    "AdsConversionWindowUtils",
    "AdsEventsManagerSequencedConversionsCreationEligibilityUtils",
    "AdsGVOBetaConfig.experimental",
    "AdsManagerRelayEnvironment",
    "AdsPromotedObjectTypes",
    "AdsStrings",
    "RelayModern",
    "adsUEditorCampaignCanUseEngagedVideoViewWindowSelector",
    "adsUEditorPcaUnificationSelectors",
    "gkx",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = n("$InternalEnum").Mirrored([
      "INELIGIBLE",
      "INVALID_BID_STRATEGY",
      "INVALID_PROMOTED_OBJECT_TYPE",
      "NO_CONVERSION_OPTIMIZATION",
      "INVALID_PROMOTED_OBJECT_SEMANTIC_TYPE",
      "CUSTOM_ATTRIBUTION_ENABLED",
      "LONG_CONSIDERATION_ENABLED",
      "SEQUENCED_EVENT_ENABLED",
      "CHANNEL_SENSITIVITY_ENABLED",
      "DISABLED_OMNI_VALUE_OPTIMIZATION",
    ]);
    function s(e) {
      return (
        (e == null
          ? void 0
          : e.getValues().some(function (e) {
              return e === !0;
            })) === !0
      );
    }
    var u = function (t) {
        o("RelayModern").commitLocalUpdate(
          r("AdsManagerRelayEnvironment"),
          function (e) {
            var n;
            return (n = e.get(t)) == null ? void 0 : n.invalidateRecord();
          },
        );
      },
      c = function () {
        return !0;
      },
      d = function () {
        return !0;
      };
    function m() {
      var e,
        t = new Set([
          (e = r("AdsPromotedObjectTypes")).PIXEL,
          e.WEBSITE,
          e.PRODUCT_SET,
          e.WEB_AND_SHOP,
          e.WEB_AND_APP,
        ]);
      return (
        t.add(e.WEBSITE_AND_IN_STORE),
        r("gkx")("18692") &&
          t.add(r("AdsPromotedObjectTypes").WEBSITE_APP_AND_IN_STORE),
        t
      );
    }
    function p() {
      var e = new Set([
        r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS,
        r("AdsAPIOptimizationGoals").VALUE,
        r("AdsAPIOptimizationGoals").RETURN_ON_AD_SPEND,
      ]);
      return e;
    }
    function _() {
      var e = new Set([
        "PRODUCT_SET_AND_WEBSITE",
        "PRODUCT_SET_AND_OMNICHANNEL",
      ]);
      return (
        e.add("PRODUCT_SET_AND_IN_STORE"),
        r("gkx")("18692") && e.add("PRODUCT_SET_WEBSITE_APP_AND_INSTORE"),
        e
      );
    }
    function f(e, t) {
      var n = m();
      if (e === r("AdsPromotedObjectTypes").PRODUCT_SET) {
        var o = _();
        return t == null ? !0 : o.has(t);
      }
      return n.has(e);
    }
    function g(e) {
      var t = p(),
        n = e != null && t.has(e);
      return n;
    }
    function h(e, t) {
      if (
        e !== r("AdsAPIOptimizationGoals").VALUE &&
        e !== r("AdsAPIOptimizationGoals").RETURN_ON_AD_SPEND
      )
        return !0;
      if (t != null) {
        var n = ["VALUE", "LIFETIME_VALUE"];
        return (r("gkx")("18062") && n.push("MARGIN"), n.includes(t));
      }
      return !0;
    }
    function y(e, t) {
      var n = C();
      return e == null || e === 0 || (t != null && n.has(t));
    }
    function C() {
      var e = new Set([
        r("AdsAPIBidStrategies").LOWEST_COST_WITHOUT_CAP,
        r("AdsAPIBidStrategies").COST_CAP,
        r("AdsAPIBidStrategies").LOWEST_COST_WITH_MIN_ROAS,
      ]);
      return e;
    }
    function b(t, n, a, i, l, s, u, d, m, p, _, C) {
      (_ === void 0 && (_ = null), C === void 0 && (C = !1));
      var b = y(n, a),
        v = f(t, u != null ? u : null),
        S =
          s === r("AdsAPIOptimizationGoals").VALUE &&
          (t === r("AdsPromotedObjectTypes").WEBSITE_AND_IN_STORE ||
            (t === r("AdsPromotedObjectTypes").PRODUCT_SET &&
              u === "PRODUCT_SET_AND_IN_STORE")),
        R = g(s),
        L = h(s, d),
        E = c(),
        k = r("justknobx")._("3692") && (m != null || p != null),
        I = [];
      if (
        (E || I.push(e.INELIGIBLE),
        S && I.push(e.DISABLED_OMNI_VALUE_OPTIMIZATION),
        R || I.push(e.NO_CONVERSION_OPTIMIZATION),
        v || I.push(e.INVALID_PROMOTED_OBJECT_TYPE),
        L || I.push(e.INVALID_PROMOTED_OBJECT_SEMANTIC_TYPE),
        b || I.push(e.INVALID_BID_STRATEGY),
        k && I.push(e.CUSTOM_ATTRIBUTION_ENABLED),
        C && !r("gkx")("28005") && I.push(e.CHANNEL_SENSITIVITY_ENABLED),
        i ===
          r("AdCampaignConversionMultiEventProducts")
            .BANKING_AND_CREDIT_CARDS ||
          l === !0 ||
          l === o("AdsStrings").MixedValuePlaceholder.toString())
      ) {
        var T = o(
          "AdsEventsManagerSequencedConversionsCreationEligibilityUtils",
        ).isSetupEligibleForSequencedEventCreation({
          campaignObjective: _,
          conversionLocation: t,
          performanceGoal: s,
        });
        T === r("AdCampaignLJORollout").ALPHA_TWO
          ? I.push(e.LONG_CONSIDERATION_ENABLED)
          : [
              r("AdCampaignLJORollout").GA,
              r("AdCampaignLJORollout").OPEN_BETA,
              r("AdCampaignLJORollout").PRE_BETA,
              r("AdCampaignLJORollout").COHORT_ONE,
              r("AdCampaignLJORollout").COHORT_TWO,
            ].includes(T) && I.push(e.SEQUENCED_EVENT_ENABLED);
      }
      return I;
    }
    function v(e, t, n, a, i, l, s, u) {
      var c,
        d = (c = o("AdsBulkValueUtils")).getUniformValueOrDefault(
          e,
          r("AdsPromotedObjectTypes").NONE,
        ),
        m = c.getUniformValueOrDefault(t, 0),
        p = c.getUniformValueOrDefault(n, null),
        _ = c.getUniformValueOrDefault(a, null),
        f = c.getUniformValueOrDefault(i, null),
        g = c.getUniformValueOrDefault(l, null),
        h = c.getUniformValueOrDefault(s, null),
        y = c.getUniformValueOrDefault(u, null);
      return {
        promotedObjectTypeValue: d,
        bidAmountValue: m,
        bidStrategyValue: p,
        optimizationGoalValue: _,
        promotedObjectTypeVariationValue: f,
        promotedObjectSemanticTypeValue: g,
        passbackAppIDValue: h,
        passbackPixelIDValue: y,
      };
    }
    function S(e, t, n, r, o, a, i, l, s, u) {
      var c = v(r, e, t, n, o, a, i, l),
        d = c.bidAmountValue,
        m = c.bidStrategyValue,
        p = c.optimizationGoalValue,
        _ = c.passbackAppIDValue,
        f = c.passbackPixelIDValue,
        g = c.promotedObjectSemanticTypeValue,
        h = c.promotedObjectTypeValue,
        y = c.promotedObjectTypeVariationValue,
        C = b(h, d, m, s, u, p, y, g, _, f).length > 0;
      return !C;
    }
    function R(e, t, n, r, o, a) {
      var i = 7,
        l = L(n, r, t, a),
        s = E(t, e, o);
      return {
        clickThroughWindowDays: i,
        evcWindowDays: l,
        viewThroughWindowDays: s,
      };
    }
    function L(e, t, n, o) {
      var a,
        i,
        l = r("gkx")("11906");
      if (!l || !e || t) return 0;
      var s =
          (a =
            n == null
              ? void 0
              : n.getValues().some(function (e) {
                  return e === r("AdsPromotedObjectTypes").WEBSITE_AND_IN_STORE;
                })) != null
            ? a
            : !1,
        u =
          (i =
            o == null
              ? void 0
              : o.getValues().some(function (e) {
                  return e === "PRODUCT_SET_AND_IN_STORE";
                })) != null
            ? i
            : !1;
      return s || u ? 0 : 1;
    }
    function E(e, t, n) {
      var o,
        a = t.getValues().some(function (e) {
          return (
            e === r("AdsAPIOptimizationGoals").RETURN_ON_AD_SPEND ||
            e === r("AdsAPIOptimizationGoals").VALUE
          );
        }),
        i =
          (o =
            e == null
              ? void 0
              : e.getValues().some(function (e) {
                  return (
                    e === r("AdsPromotedObjectTypes").PIXEL ||
                    e === r("AdsPromotedObjectTypes").PRODUCT_SET ||
                    e === r("AdsPromotedObjectTypes").WEBSITE ||
                    e === r("AdsPromotedObjectTypes").WEB_AND_APP
                  );
                })) != null
            ? o
            : !1;
      if (a && !i) return 0;
      var l =
        n != null &&
        (n === "OTHER" ||
          n === "PURCHASE" ||
          r("AdsGVOBetaConfig.experimental").SUPPORTED_NPVO_EVENTS.includes(n));
      return a && !l ? 0 : 1;
    }
    function k(e) {
      return (
        e.is_incremental_attribution_enabled === !0 && g(e.optimization_goal)
      );
    }
    function I(e, t, n) {
      var r,
        a,
        i = t.objective,
        l = e.optimization_goal,
        s = e.promoted_object,
        u = (r = s == null ? void 0 : s.variation) != null ? r : null,
        c =
          o(
            "adsUEditorCampaignCanUseEngagedVideoViewWindowSelector",
          ).supportedEngagedVideoViewObjective.contains(i) &&
          o(
            "adsUEditorCampaignCanUseEngagedVideoViewWindowSelector",
          ).isCampaignEligibleForEngagedVideoView(
            i,
            s == null ? void 0 : s.pixel_id,
            s == null ? void 0 : s.application_id,
            l,
            s == null ? void 0 : s.multi_event_product,
            n,
            u,
            e.is_sequenced_conversion_creation,
          ),
        d = R(
          o("AdsBulkValueUtils").aggregate([l]),
          o("AdsBulkValueUtils").aggregate([n]),
          c,
          o(
            "adsUEditorPcaUnificationSelectors",
          ).isAdvantageCatalogAdsCampaignGroup(t),
          (a = s == null ? void 0 : s.custom_event_type) != null ? a : "OTHER",
          o("AdsBulkValueUtils").aggregate([u]),
        ),
        m = d.clickThroughWindowDays,
        p = d.evcWindowDays,
        _ = d.viewThroughWindowDays;
      return o(
        "AdsConversionWindowUtils",
      ).setDefaultEngagedViewConversionWindow(
        o("AdsConversionWindowUtils").setDefaultViewConversionWindow(
          o("AdsConversionWindowUtils").setDefaultClickConversionWindow(e, m),
          _,
        ),
        p,
      );
    }
    function T(e, t, n) {
      var a,
        i,
        l,
        s,
        u,
        c,
        d,
        m,
        p,
        _ = e,
        f = o("AdsAPICampaignRecordUtils").getPromotedObjectType(n, _),
        g =
          (a = (i = _.bid_strategy) != null ? i : t.bid_strategy) != null
            ? a
            : r("AdsAPIBidStrategies").LOWEST_COST_WITHOUT_CAP,
        h = b(
          f,
          (l = _.bid_amount) != null ? l : 0,
          g,
          (s = _.promoted_object) == null ? void 0 : s.multi_event_product,
          _.is_sequenced_conversion_creation,
          _.optimization_goal,
          (u =
            (c = _) == null || (c = c.promoted_object) == null
              ? void 0
              : c.variation) != null
            ? u
            : null,
          (d = _.promoted_object) == null ? void 0 : d.value_semantic_type,
          (m = _.promoted_object) == null ? void 0 : m.passback_application_id,
          (p = _.promoted_object) == null ? void 0 : p.passback_pixel_id,
          n,
        );
      return (
        h.length === 0 &&
          ((_ = r(
            "AdsCampaignRecordAccessors",
          ).is_incremental_attribution_enabled.set(!0, _)),
          r("AdsCampaignRecordAccessors").cost_bidding_mode.get(_) ===
            r("AdsAPICostBiddingModes").VOLUME_FOCUSED &&
            (_ = r("AdsCampaignRecordAccessors").cost_bidding_mode.set(
              r("AdsAPICostBiddingModes").NONE,
              _,
            ))),
        _
      );
    }
    ((l.IncrementalAttributionDisabledReason = e),
      (l.hasAnyIncrementalAttributionEnabled = s),
      (l.refreshIncrementalAttributionStatus = u),
      (l.isAccountInIncrementalAttributionV2WithoutLogging = d),
      (l.getIncrementalAttributionAllowedPromotedObjectTypes = m),
      (l.getIncrementalAttributionAllowedPromotedObjectVariationTypes = _),
      (l.isValidPromotedObjectTypeForIncrementalAttribution = f),
      (l.isValidOptimizationGoalForIncrementalAttribution = g),
      (l.isValidBidForIncrementalAttribution = y),
      (l.getAllowedBidStrategiesForIncrementalAttribution = C),
      (l.getIncrementalAttributionDisabledReasons = b),
      (l.getAdsBulkUniformValueForIncrementalAttributionValidation = v),
      (l.validateForIANuxMessageOnCollapsedButton = S),
      (l.getAttributionWindowInDays = R),
      (l.getViewThroughWindowDays = E),
      (l.usesIncrementalAttributionWindows = k),
      (l.resetIncrementalAttributionWindows = I),
      (l.maybeApplyIncrementalAttribution = T));
  },
  98,
);
