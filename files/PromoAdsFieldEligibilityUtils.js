__d(
  "PromoAdsFieldEligibilityUtils",
  [
    "AdsPlacementAPISpecReaderUtils",
    "AdsRegulatedCategory",
    "IncentivesAdsManagerUtils",
    "OffsiteCustomEventType",
    "PromoAdPlacementEligibleFacebookPositions",
    "PromoAdPlacementEligibleInstagramPositions",
    "PromoAdsAdsManagerCouponCodeUtils",
    "adsPlacementAPISpecReaderConvertCampaignRecordToPlacementSpec",
    "getJSEnumSafe",
    "gkx",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      var r;
      n === void 0 && (n = !1);
      var a = e.adgroup.id,
        i =
          (r = t == null ? void 0 : t.account_id) != null
            ? r
            : e.adgroup.account_id,
        l = o(
          "IncentivesAdsManagerUtils",
        ).getAdOptimizationGoalsObjectivePromotedObjectType(e, t),
        u = l[0],
        c = l[1],
        m = l[2];
      return s(e, t, n)
        ? c === "WEB_AND_APP"
          ? d(e, t, n)
          : o(
                "IncentivesAdsManagerUtils",
              ).PA_EXPANDED_SUPPORTED_PROMOTED_OBJECT_TYPES.includes(c)
            ? (n &&
                o("IncentivesAdsManagerUtils").logEvent(
                  o("PromoAdsAdsManagerCouponCodeUtils").PromoAdsAdsManagerEvent
                    .PROMO_ADS_SHOULD_SHOW_PROMO_AD_FIELD,
                  i,
                  a,
                  o("IncentivesAdsManagerUtils").ShouldShowIncentiveAdFieldSatus
                    .ELIGIBLE,
                  null,
                  !0,
                ),
              !0)
            : (n &&
                o("IncentivesAdsManagerUtils").logEvent(
                  o("PromoAdsAdsManagerCouponCodeUtils").PromoAdsAdsManagerEvent
                    .PROMO_ADS_SHOULD_SHOW_PROMO_AD_FIELD,
                  i,
                  a,
                  o("IncentivesAdsManagerUtils").ShouldShowIncentiveAdFieldSatus
                    .PROMOTED_OBJECT_NOT_ELIGIBLE,
                  c,
                  !0,
                ),
              !1)
        : !1;
    }
    function s(e, t, n) {
      var a, i, l;
      n === void 0 && (n = !1);
      var s = e.adgroup.id,
        d =
          (a = t == null ? void 0 : t.account_id) != null
            ? a
            : e.adgroup.account_id,
        m =
          (i = e.campaignGroup.buy_with_integration_partner) != null
            ? i
            : "NONE",
        p = e.adgroup;
      if (
        m !== "NONE" ||
        ((l = p.creative) == null || (l = l.destination_spec) == null
          ? void 0
          : l.destination_type) === "WEBSITE_AND_SHOP"
      )
        return (
          n &&
            o("IncentivesAdsManagerUtils").logEvent(
              o("PromoAdsAdsManagerCouponCodeUtils").PromoAdsAdsManagerEvent
                .PROMO_ADS_SHOULD_SHOW_PROMO_AD_FIELD,
              d,
              s,
              o("IncentivesAdsManagerUtils").ShouldShowIncentiveAdFieldSatus
                .BUY_WITH_INTEGRATION_NOT_ELIGIBLE,
              null,
              !0,
            ),
          !1
        );
      if (
        r("justknobx")._("4219") &&
        o("IncentivesAdsManagerUtils").isCreativeFormatBlockedForPromoAds(e)
      )
        return (
          n &&
            o("IncentivesAdsManagerUtils").logEvent(
              o("PromoAdsAdsManagerCouponCodeUtils").PromoAdsAdsManagerEvent
                .PROMO_ADS_SHOULD_SHOW_PROMO_AD_FIELD,
              d,
              s,
              o("IncentivesAdsManagerUtils").ShouldShowIncentiveAdFieldSatus
                .CREATIVE_FORMAT_NOT_ELIGIBLE,
              null,
              !0,
            ),
          !1
        );
      var _ = o(
          "IncentivesAdsManagerUtils",
        ).getAdOptimizationGoalsObjectivePromotedObjectType(e, t),
        f = _[0],
        g = _[1],
        h = _[2];
      if (!o("IncentivesAdsManagerUtils").SUPPORTED_AD_OBJECTIVES.includes(f))
        return (
          n &&
            o("IncentivesAdsManagerUtils").logEvent(
              o("PromoAdsAdsManagerCouponCodeUtils").PromoAdsAdsManagerEvent
                .PROMO_ADS_SHOULD_SHOW_PROMO_AD_FIELD,
              d,
              s,
              o("IncentivesAdsManagerUtils").ShouldShowIncentiveAdFieldSatus
                .OBJECTIVE_NOT_ELIGIBLE,
              f,
              !0,
            ),
          !1
        );
      var y = e.campaignGroup.objective;
      if (!o("IncentivesAdsManagerUtils").SUPPORTED_AD_OBJECTIVES.includes(y))
        return (
          n &&
            o("IncentivesAdsManagerUtils").logEvent(
              o("PromoAdsAdsManagerCouponCodeUtils").PromoAdsAdsManagerEvent
                .PROMO_ADS_SHOULD_SHOW_PROMO_AD_FIELD,
              d,
              s,
              o("IncentivesAdsManagerUtils").ShouldShowIncentiveAdFieldSatus
                .UNSUPPORTED_OBJECTIVE,
              y,
              !0,
            ),
          !1
        );
      if (
        !o(
          "IncentivesAdsManagerUtils",
        ).SUPPORTED_AD_OPTIMIZATION_GOALS.includes(h)
      )
        return (
          n &&
            o("IncentivesAdsManagerUtils").logEvent(
              o("PromoAdsAdsManagerCouponCodeUtils").PromoAdsAdsManagerEvent
                .PROMO_ADS_SHOULD_SHOW_PROMO_AD_FIELD,
              d,
              s,
              o("IncentivesAdsManagerUtils").ShouldShowIncentiveAdFieldSatus
                .OPTIMIZATION_GOAL_NOT_ELIGIBLE,
              h,
              !0,
            ),
          !1
        );
      var C = e.campaign,
        b = e.campaignGroup,
        v = u(C),
        S =
          v != null &&
          o(
            "IncentivesAdsManagerUtils",
          ).SUPPORTED_CUSTOM_CONVERSION_EVENTS.includes(v),
        R = S || r("gkx")("729");
      if (!R)
        return (
          n &&
            o("IncentivesAdsManagerUtils").logEvent(
              o("PromoAdsAdsManagerCouponCodeUtils").PromoAdsAdsManagerEvent
                .PROMO_ADS_SHOULD_SHOW_PROMO_AD_FIELD,
              d,
              s,
              o("IncentivesAdsManagerUtils").ShouldShowIncentiveAdFieldSatus
                .CONVERSION_EVENT_NOT_ELIGIBLE,
              v,
              !0,
            ),
          !1
        );
      if (
        b.special_ad_categories &&
        b.special_ad_categories.size > 0 &&
        !b.special_ad_categories.includes(r("AdsRegulatedCategory").NONE)
      ) {
        if (n) {
          var L,
            E = b.special_ad_categories;
          o("IncentivesAdsManagerUtils").logEvent(
            o("PromoAdsAdsManagerCouponCodeUtils").PromoAdsAdsManagerEvent
              .PROMO_ADS_SHOULD_SHOW_PROMO_AD_FIELD,
            d,
            s,
            o("IncentivesAdsManagerUtils").ShouldShowIncentiveAdFieldSatus
              .SPECIAL_AD_CATEGORIES,
            (L = E == null ? void 0 : E.toArray().join(",")) != null ? L : null,
            !0,
          );
        }
        return !1;
      }
      var k = o(
          "adsPlacementAPISpecReaderConvertCampaignRecordToPlacementSpec",
        ).convertCampaignRecordToPlacementSpec(C),
        I = Array.from(
          r("PromoAdPlacementEligibleFacebookPositions").members(),
        ).some(function (e) {
          return o("AdsPlacementAPISpecReaderUtils").isActivePosition(
            k,
            "facebook",
            e,
          );
        }),
        T = Array.from(
          r("PromoAdPlacementEligibleInstagramPositions").members(),
        ).some(function (e) {
          return o("AdsPlacementAPISpecReaderUtils").isActivePosition(
            k,
            "instagram",
            e,
          );
        }),
        D = I || T;
      if (!D) {
        if (n) {
          var x;
          o("IncentivesAdsManagerUtils").logEvent(
            o("PromoAdsAdsManagerCouponCodeUtils").PromoAdsAdsManagerEvent
              .PROMO_ADS_SHOULD_SHOW_PROMO_AD_FIELD,
            d,
            s,
            o("IncentivesAdsManagerUtils").ShouldShowIncentiveAdFieldSatus
              .PLACEMENT_NOT_ELIGIBLE,
            (x = k.publisher_platforms) == null ? void 0 : x.join(","),
            !0,
          );
        }
        return !1;
      }
      var $ = k.device_platforms,
        P =
          $ != null &&
          $.some(function (e) {
            return o(
              "IncentivesAdsManagerUtils",
            ).SUPPORTED_DEVICE_PLATFORM.includes(e);
          });
      return P
        ? !!c(e, t, n)
        : (n &&
            o("IncentivesAdsManagerUtils").logEvent(
              o("PromoAdsAdsManagerCouponCodeUtils").PromoAdsAdsManagerEvent
                .PROMO_ADS_SHOULD_SHOW_PROMO_AD_FIELD,
              d,
              s,
              o("IncentivesAdsManagerUtils").ShouldShowIncentiveAdFieldSatus
                .PLATFORM_NOT_ELIGIBLE,
              $ == null ? void 0 : $.join(","),
              !0,
            ),
          !1);
    }
    function u(e) {
      var t,
        n,
        o,
        a = (t = e.promoted_object) == null ? void 0 : t.custom_event_type;
      if (
        (n = e.promoted_object) != null &&
        (n = n.omnichannel_object) != null &&
        n.offline
      )
        return "PURCHASE";
      if (
        a == null &&
        (o = e.promoted_object) != null &&
        (o = o.omnichannel_object) != null &&
        o.app
      ) {
        var i,
          l =
            (i = e.promoted_object) == null ||
            (i = i.omnichannel_object) == null ||
            (i = i.pixel) == null ||
            (i = i.first()) == null
              ? void 0
              : i.toJS();
        return r("getJSEnumSafe")(
          r("OffsiteCustomEventType"),
          l == null ? void 0 : l.custom_event_type,
        );
      }
      return a;
    }
    function c(e, t, n) {
      var r,
        a = e.adgroup.id,
        i =
          (r = t == null ? void 0 : t.account_id) != null
            ? r
            : e.adgroup.account_id;
      return o("IncentivesAdsManagerUtils").isCallAddOnEnabled(e)
        ? (n &&
            o("IncentivesAdsManagerUtils").logEvent(
              o("PromoAdsAdsManagerCouponCodeUtils").PromoAdsAdsManagerEvent
                .PROMO_ADS_SHOULD_SHOW_PROMO_AD_FIELD,
              i,
              a,
              o("IncentivesAdsManagerUtils").ShouldShowIncentiveAdFieldSatus
                .CALL_ADD_ON_ENABLED,
              null,
              !0,
            ),
          !1)
        : o("IncentivesAdsManagerUtils").isMessageAddOnEnabled(e)
          ? (n &&
              o("IncentivesAdsManagerUtils").logEvent(
                o("PromoAdsAdsManagerCouponCodeUtils").PromoAdsAdsManagerEvent
                  .PROMO_ADS_SHOULD_SHOW_PROMO_AD_FIELD,
                i,
                a,
                o("IncentivesAdsManagerUtils").ShouldShowIncentiveAdFieldSatus
                  .MESSAGE_ADD_ON_ENABLED,
                null,
                !0,
              ),
            !1)
          : o("IncentivesAdsManagerUtils").isLeadgenInstantFormAddOnEnabled(e)
            ? (n &&
                o("IncentivesAdsManagerUtils").logEvent(
                  o("PromoAdsAdsManagerCouponCodeUtils").PromoAdsAdsManagerEvent
                    .PROMO_ADS_SHOULD_SHOW_PROMO_AD_FIELD,
                  i,
                  a,
                  o("IncentivesAdsManagerUtils").ShouldShowIncentiveAdFieldSatus
                    .LEAD_GEN_FORM_ADD_ON_ENABLED,
                  null,
                  !0,
                ),
              !1)
            : !0;
    }
    function d(e, t, n) {
      var r, a;
      n === void 0 && (n = !1);
      var i = e.adgroup.id,
        l =
          (r = t == null ? void 0 : t.account_id) != null
            ? r
            : e.adgroup.account_id,
        s = e.adgroup;
      if (
        ((a = s.creative) == null ? void 0 : a.applink_treatment) ===
        "deeplink_with_appstore_fallback"
      ) {
        if (n) {
          var u;
          o("IncentivesAdsManagerUtils").logEvent(
            o("PromoAdsAdsManagerCouponCodeUtils").PromoAdsAdsManagerEvent
              .PROMO_ADS_SHOULD_SHOW_PROMO_AD_FIELD,
            l,
            i,
            o("IncentivesAdsManagerUtils").ShouldShowIncentiveAdFieldSatus
              .LANDING_DESTINATION_NOT_ELIGIBLE,
            (u = s.creative) == null ? void 0 : u.applink_treatment,
            !0,
          );
        }
        return !1;
      }
      return (
        n &&
          o("IncentivesAdsManagerUtils").logEvent(
            o("PromoAdsAdsManagerCouponCodeUtils").PromoAdsAdsManagerEvent
              .PROMO_ADS_SHOULD_SHOW_PROMO_AD_FIELD,
            l,
            i,
            o("IncentivesAdsManagerUtils").ShouldShowIncentiveAdFieldSatus
              .ELIGIBLE,
            null,
            !0,
          ),
        !0
      );
    }
    ((l.shouldShowPromoAdField = e), (l.shouldShowPromoAdFieldForWebApp = d));
  },
  98,
);
