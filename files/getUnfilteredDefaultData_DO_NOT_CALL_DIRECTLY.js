__d(
  "getUnfilteredDefaultData_DO_NOT_CALL_DIRECTLY",
  [
    "AdsAPIObjectives",
    "AdsCTCSmartDefaultUtils",
    "AdsCallAdsPhoneCallRollbackUtils",
    "AdsCampaignLiveVideoAdsUtils",
    "AdsClickToCallAdsUtils",
    "AdsInterfacesRouter",
    "AdsLeadGenMCMDUtils",
    "AdsManagerIGLoginUtils",
    "AdsMessagesDefaultDestinationUtils",
    "AdsPCAUnifiedFormatAdSetupUtils",
    "AdsPromotedObjectTypes",
    "AdsSalesMessengerRollbackCohortStoreUtils",
    "AdsSignalChallengedSalesQEUtils",
    "AdsSmartDefaultConversionLocationUtils",
    "AdsSmartDefaultStore",
    "AdsWebAndAppSpendersDefaultingUtils",
    "CTXAdsSmartDefaultConversionLocationStoreUtils",
    "CallAdsMLDefaultingUtils",
    "ClickToMessageCTXMDFeatureGating",
    "ClickToWhatsAppFeatureGating",
    "IGFAFeatureGating",
    "ODS",
    "SharedSmartDefaultVariables",
    "WebToWhatsappUtils",
    "castToEnum",
    "cr:39253",
    "getDefaultDataForOutcomeLeads",
    "getODAXSmartDefaultDataForEngagement",
    "getODAXSmartDefaultDataForLinkClicksFromInstagramSource",
    "getODAXSmartDefaultDataForSalesFromMessageCTAAndMessagingResponsiveSource",
    "getODAXSmartDefaultDataFromWhatsappSource",
    "gkx",
    "isAccountEligibleForThreeCOL2AdEx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(e, t, n) {
      if (t == null && n == null) return t;
      var r = t != null,
        a = n != null && n >= o("CallAdsMLDefaultingUtils").TRAFFIC_THRESHOLD_A,
        i = n != null && n >= o("CallAdsMLDefaultingUtils").TRAFFIC_THRESHOLD_B,
        l = r !== a || r !== i;
      if (!l) return t;
      o("SharedSmartDefaultVariables").setEligibleCallAdsMLDefaultingTraffic(
        !0,
      );
      var s = o("CallAdsMLDefaultingUtils").getCallAdsMLGroupThresholdTraffic(),
        u = n != null && n >= s,
        c = t;
      return (
        o("CallAdsMLDefaultingUtils").isCallAdsMLDefaultingEnabledTraffic(!1) &&
          (c = u
            ? o("CallAdsMLDefaultingUtils").CALL_ADS_ML_DEFAULT_DATA
            : null),
        o("CallAdsMLDefaultingUtils").logCallAdsMLDefaultingDecision(e, {
          controlDefault: r,
          finalDefault: c != null,
          mlScore: n,
          testDefault: u,
        }),
        c
      );
    }
    function u(e, t, n) {
      if (t == null && n == null) return t;
      var r = t != null,
        a = n != null && n >= o("CallAdsMLDefaultingUtils").SALES_THRESHOLD_A,
        i = n != null && n >= o("CallAdsMLDefaultingUtils").SALES_THRESHOLD_B,
        l = n != null && n >= o("CallAdsMLDefaultingUtils").SALES_THRESHOLD_C,
        s = r !== a || r !== i || r !== l;
      if (!s) return t;
      o("SharedSmartDefaultVariables").setEligibleCallAdsMLDefaultingSales(!0);
      var u = o("CallAdsMLDefaultingUtils").getCallAdsMLGroupThresholdSales(),
        c = n != null && n >= u,
        d = t;
      return (
        o("CallAdsMLDefaultingUtils").isCallAdsMLDefaultingEnabledSales(!1) &&
          (d = c
            ? o("CallAdsMLDefaultingUtils").CALL_ADS_ML_DEFAULT_DATA
            : null),
        o("CallAdsMLDefaultingUtils").logCallAdsMLDefaultingDecision(e, {
          controlDefault: r,
          finalDefault: d != null,
          mlScore: n,
          testDefault: c,
        }),
        d
      );
    }
    function c(e, t, n) {
      var r;
      return (
        o(
          "AdsSalesMessengerRollbackCohortStoreUtils",
        ).isInSalesMessengerRollbackCohort(e, t) &&
          o("SharedSmartDefaultVariables").setEligibleSalesMessengerRollback(
            !0,
          ),
        (r = o(
          "AdsSalesMessengerRollbackCohortStoreUtils",
        ).maybeApplyMessengerRollback(e, t)) != null
          ? r
          : n
      );
    }
    function d(e, t) {
      var n = e.find(function (e) {
          var t = e.source;
          return t === "3co_default";
        }),
        a = e.find(function (e) {
          var t = e.source;
          return t === "3co_spenders";
        });
      if (n != null)
        return a != null || o("AdsManagerIGLoginUtils").getIsIGLogin(t)
          ? n
          : (o(
              "SharedSmartDefaultVariables",
            ).setEligibleSalesWebAndAppSpendersDefaulting(!0),
            o(
              "AdsWebAndAppSpendersDefaultingUtils",
            ).isWebAndAppSpendersDefaultingEnabled()
              ? {
                  conversion_location: r("AdsPromotedObjectTypes").PIXEL,
                  source: "3co_spenders_defaulting",
                }
              : n);
      var i = e.find(function (e) {
        var t = e.source;
        return t === "omnichannel_default";
      });
      if (i != null) return i;
      var l = e.find(function (e) {
        var t = e.source;
        return t === "am_shell_pixel_default";
      });
      if (
        l != null &&
        o(
          "AdsSignalChallengedSalesQEUtils",
        ).shouldDefaultOptimizationGoalForShellPixel(!1)
      )
        return (
          o(
            "AdsSmartDefaultConversionLocationUtils",
          ).logDefaultConversionLocationEvent(
            o("AdsSmartDefaultConversionLocationUtils")
              .ConversionLocationDefaultingFactorEnum.AMShellPixelDefault,
            l.conversion_location,
            r("AdsAPIObjectives").OUTCOME_SALES,
            t.account_id,
          ),
          l
        );
      var s = e.find(function (e) {
        var t = e.source;
        return t === "am_no_pixel_default";
      });
      if (
        s != null &&
        o(
          "AdsSignalChallengedSalesQEUtils",
        ).shouldDefaultOptimizationGoalForNoPixel(!1)
      )
        return (
          o(
            "AdsSmartDefaultConversionLocationUtils",
          ).logDefaultConversionLocationEvent(
            o("AdsSmartDefaultConversionLocationUtils")
              .ConversionLocationDefaultingFactorEnum.AMNoPixelDefault,
            s.conversion_location,
            r("AdsAPIObjectives").OUTCOME_SALES,
            t.account_id,
          ),
          s
        );
      var u = o("AdsLeadGenMCMDUtils").getDefaultFromFcMdAdsSource(e);
      return u != null ? u : null;
    }
    function m(e) {
      if (e === r("AdsAPIObjectives").OUTCOME_SALES) {
        var t = o(
          "AdsMessagesDefaultDestinationUtils",
        ).getDefaultDataFromWTWAAdUpsell();
        if (t != null) return t;
        var n = o(
          "AdsMessagesDefaultDestinationUtils",
        ).getDefaultDataFromWTMAAdUpsell();
        if (n != null) return n;
      }
      if (e === r("AdsAPIObjectives").OUTCOME_ENGAGEMENT) {
        var a = o(
          "AdsMessagesDefaultDestinationUtils",
        ).getDefaultDataFromCTWAAdUpsell();
        if (a != null) return a;
      }
      if (
        e === r("AdsAPIObjectives").OUTCOME_SALES ||
        e === r("AdsAPIObjectives").OUTCOME_LEADS
      ) {
        var i = o(
          "AdsCTCSmartDefaultUtils",
        ).getDefaultDataFromWebsiteAndCallsPcrSource();
        if (i != null) return i;
      }
      return null;
    }
    function p(e, t, n) {
      var a = n.find(function (e) {
        var t = e.source;
        return t.startsWith("message_ctx_intent_model_source");
      });
      if (
        a != null &&
        (o(
          "SharedSmartDefaultVariables",
        ).setEligibleMessageCTXIntentModelSourceDefaultSales(!0),
        o("ClickToWhatsAppFeatureGating").shouldDefaultToCTXForSalesL2(!1))
      )
        return c(e, t, a);
      var i = n.find(function (e) {
        var t = e.source;
        return t === "message_cta_messaging_responsive_source";
      });
      if (i != null) {
        o(
          "SharedSmartDefaultVariables",
        ).setEligibleMessageResponsiveForLogSalesMessageDefault(!0);
        var l = r(
          "getODAXSmartDefaultDataForSalesFromMessageCTAAndMessagingResponsiveSource",
        )(i);
        return l != null ? c(e, t, l) : l;
      }
      var s = n.find(function (e) {
        var t = e.source;
        return t === "web_ads_source";
      });
      return s != null && r("gkx")("1554") && r("gkx")("7572") ? s : null;
    }
    function _(e) {
      if (e == null || e.length === 0) return null;
      var t = o("SharedSmartDefaultVariables").getQADefault(e);
      if (t != null) return t;
      var n = e.find(function (e) {
        var t = e.source;
        return t === "ctmlg";
      });
      return n != null ? n : null;
    }
    function f(t, a, i) {
      var l = m(a.objective);
      if (l != null) return l;
      var f = r("AdsSmartDefaultStore").get(t.account_id).getValue();
      if (f == null) return null;
      switch (a.objective) {
        case r("AdsAPIObjectives").OUTCOME_LEADS:
          return r("getDefaultDataForOutcomeLeads")(f, i);
        case r("AdsAPIObjectives").OUTCOME_ENGAGEMENT: {
          var g = o(
            "CTXAdsSmartDefaultConversionLocationStoreUtils",
          ).getCTXMTMLConversionLocationDefaultDataForEngagement(t);
          return g != null &&
            (o(
              "SharedSmartDefaultVariables",
            ).setEligibleMessageCTXIntentModelSourceDefaultEngagement(!0),
            o(
              "ClickToMessageCTXMDFeatureGating",
            ).isEngagementMTMLUnifiedConversionLocationDefaultingEnabled(!1))
            ? (o(
                "AdsSmartDefaultConversionLocationUtils",
              ).logDefaultConversionLocationEvent(
                o("AdsSmartDefaultConversionLocationUtils")
                  .ConversionLocationDefaultingFactorEnum.MTMLDefaulting,
                g.conversion_location,
                a.objective,
                t.account_id,
              ),
              g)
            : r("getODAXSmartDefaultDataForEngagement")(t, f, a);
        }
        case r("AdsAPIObjectives").LINK_CLICKS: {
          var h,
            y,
            C = f.traffic;
          if (C == null || C.length === 0)
            return (
              o(
                "AdsSmartDefaultConversionLocationUtils",
              ).logDefaultConversionLocationEvent(
                o("AdsSmartDefaultConversionLocationUtils")
                  .ConversionLocationDefaultingFactorEnum.Null,
                null,
                a.objective,
                t.account_id,
              ),
              null
            );
          if (r("gkx")("7630")) return null;
          var b = null,
            v = o("AdsSmartDefaultConversionLocationUtils")
              .ConversionLocationDefaultingFactorEnum.Null,
            S = o("SharedSmartDefaultVariables").getQADefault(C);
          S != null &&
            ((b = S),
            (v = o("AdsSmartDefaultConversionLocationUtils")
              .ConversionLocationDefaultingFactorEnum.QADefault));
          var R = C.find(function (e) {
            var t = e.source;
            return t === "ig_live_ads_source";
          });
          if (R != null && b === null) {
            var L;
            if (
              (o(
                "SharedSmartDefaultVariables",
              ).setEligibleIGLiveAdsSourceDefaultTraffic(!0),
              n("cr:39253") == null ||
                n("cr:39253").logIgLiveVideoAdsEvents(
                  "ig_lva_conversion_location_defaulting_get_data",
                  t.account_id,
                  {
                    objective: "LINK_CLICKS",
                    experiment_group: o(
                      "AdsCampaignLiveVideoAdsUtils",
                    ).shouldDefaultLiveVideoConversionLocation(!1)
                      ? "test"
                      : "control",
                  },
                ),
              ((L = a.promoted_object) == null
                ? void 0
                : L.live_video_destination) === "INSTAGRAM" ||
                o(
                  "AdsCampaignLiveVideoAdsUtils",
                ).shouldDefaultLiveVideoConversionLocation(!1))
            )
              return (
                (b = R),
                (v = o("AdsSmartDefaultConversionLocationUtils")
                  .ConversionLocationDefaultingFactorEnum
                  .DefaultFromIGLiveAdsSource),
                b
              );
          }
          var E = C.find(function (e) {
            var t = e.source;
            return t === "ig_profile_visit_source";
          });
          (E != null &&
            b === null &&
            ((e || (e = o("ODS"))).bumpEntityKey(
              68,
              "traffic_objective_conversion_location_defaulting",
              "eligible_ig_profile_visit",
            ),
            o(
              "SharedSmartDefaultVariables",
            ).setEligibleIGProfileVisitSourceDefaultTraffic(!0),
            o("IGFAFeatureGating").isIGProfileVisitDefaultingEnabled(!1) &&
              ((e || (e = o("ODS"))).bumpEntityKey(
                68,
                "traffic_objective_conversion_location_defaulting",
                "pass_ig_profile_visit",
              ),
              (b = E),
              (v = o("AdsSmartDefaultConversionLocationUtils")
                .ConversionLocationDefaultingFactorEnum
                .DefaultFromIGProfileVisitSource))),
            (e || (e = o("ODS"))).bumpEntityKey(
              68,
              "traffic_objective_conversion_location_defaulting",
              "before_mtml",
            ));
          var k = o(
            "CTXAdsSmartDefaultConversionLocationStoreUtils",
          ).getCTXMTMLConversionLocationDefaultDataForTraffic(t);
          if (
            k !== null &&
            (k == null ? void 0 : k.conversion_location) !==
              ((h = b) == null ? void 0 : h.conversion_location) &&
            (o(
              "SharedSmartDefaultVariables",
            ).setEligibleMessageCTXIntentModelSourceDefaultTraffic(!0),
            o(
              "ClickToMessageCTXMDFeatureGating",
            ).isTrafficMTMLUnifiedConversionLocationDefaultingEnabled(!1))
          ) {
            var I;
            return (
              (e || (e = o("ODS"))).bumpEntityKey(
                68,
                "traffic_objective_conversion_location_defaulting",
                "pass_mtml." +
                  ((I = k == null ? void 0 : k.conversion_location) != null
                    ? I
                    : "unknown"),
              ),
              o(
                "AdsSmartDefaultConversionLocationUtils",
              ).logDefaultConversionLocationEvent(
                o("AdsSmartDefaultConversionLocationUtils")
                  .ConversionLocationDefaultingFactorEnum.MTMLDefaulting,
                k == null ? void 0 : k.conversion_location,
                a.objective,
                t.account_id,
              ),
              k
            );
          }
          var T = o("AdsClickToCallAdsUtils").getDefaultFromCallAdsSource(C),
            D = o("CallAdsMLDefaultingUtils").getCallAdsTrafficDefaultMLScore(
              t.account_id,
            );
          (b === null && (T = s(a.objective, T, D)),
            T != null &&
              ((b = T),
              (v = o("AdsSmartDefaultConversionLocationUtils")
                .ConversionLocationDefaultingFactorEnum.CallAdsDefault)));
          var x = C.find(function (e) {
            var t = e.source;
            return t === "whatsapp_source";
          });
          x != null &&
            b === null &&
            ((b = r("getODAXSmartDefaultDataFromWhatsappSource")(
              x,
              t,
              a.objective,
              a.is_odax_campaign_group,
            )),
            (v = o("AdsSmartDefaultConversionLocationUtils")
              .ConversionLocationDefaultingFactorEnum.DefaultsFromWaSource));
          var $ = C.find(function (e) {
            var t = e.source;
            return t === "instagram_source";
          });
          $ != null &&
            b === null &&
            ((b = r("getODAXSmartDefaultDataForLinkClicksFromInstagramSource")(
              $,
              a.objective,
              a.is_odax_campaign_group,
            )),
            (v = o("AdsSmartDefaultConversionLocationUtils")
              .ConversionLocationDefaultingFactorEnum
              .DefaultFromInstagramSource));
          var P = C.find(function (e) {
            var t = e.source;
            return t === "web_ads_link_clicks_source";
          });
          return P != null &&
            o(
              "WebToWhatsappUtils",
            ).isInAdsManagerLinkClicksObjectiveWeblinkPrefillQEWizL2Defaulting(
              a.objective,
              !0,
            )
            ? (o(
                "AdsSmartDefaultConversionLocationUtils",
              ).logDefaultConversionLocationEvent(
                o("AdsSmartDefaultConversionLocationUtils")
                  .ConversionLocationDefaultingFactorEnum
                  .WebAdsLinkClicksSource,
                P == null ? void 0 : P.conversion_location,
                a.objective,
                t.account_id,
              ),
              P)
            : (o(
                "AdsSmartDefaultConversionLocationUtils",
              ).logDefaultConversionLocationEvent(
                v,
                (y = b) == null ? void 0 : y.conversion_location,
                a.objective,
                t.account_id,
              ),
              b);
        }
        case r("AdsAPIObjectives").CONVERSIONS: {
          var N = f.conversions;
          return N == null || N.length === 0
            ? null
            : o(
                  "isAccountEligibleForThreeCOL2AdEx",
                ).isAccountEligibleForThreeCOL2AdEx(a.objective) &&
                !o(
                  "AdsPCAUnifiedFormatAdSetupUtils",
                ).shouldSetupAdGroupAsPcaUnified(a) &&
                o(
                  "isAccountEligibleForThreeCOL2AdEx",
                ).isAccountEligibleForWebAndAppDefault()
              ? {
                  conversion_location: r("AdsPromotedObjectTypes").WEB_AND_APP,
                  source: "3co_default",
                }
              : null;
        }
        case r("AdsAPIObjectives").OUTCOME_SALES: {
          var M;
          if (
            (o(
              "SharedSmartDefaultVariables",
            ).setEligibleSalesWebAndAppSpendersDefaulting(!1),
            o("SharedSmartDefaultVariables").setEligibleSalesPhoneCallRollback(
              !1,
            ),
            o("AdsPCAUnifiedFormatAdSetupUtils").shouldSetupAdGroupAsPcaUnified(
              a,
            ))
          )
            return {
              conversion_location: r("AdsPromotedObjectTypes").PIXEL,
              source: "default",
            };
          var w = r("AdsInterfacesRouter").get(),
            A = w.getTypedParams(),
            F = A.conversion_location,
            O = A.nav_source,
            B = f.sales,
            W = o("SharedSmartDefaultVariables").getQADefault(B);
          if (W != null) return W;
          var q = B.find(function (e) {
            var t = e.source;
            return t === "ig_live_ads_source";
          });
          if (q != null) {
            var U;
            if (
              (o(
                "SharedSmartDefaultVariables",
              ).setEligibleIGLiveAdsSourceDefaultSales(!0),
              n("cr:39253") == null ||
                n("cr:39253").logIgLiveVideoAdsEvents(
                  "ig_lva_conversion_location_defaulting_get_data",
                  t.account_id,
                  {
                    objective: "OUTCOME_SALES",
                    experiment_group: o(
                      "AdsCampaignLiveVideoAdsUtils",
                    ).shouldDefaultLiveVideoConversionLocation(!1)
                      ? "test"
                      : "control",
                  },
                ),
              ((U = a.promoted_object) == null
                ? void 0
                : U.live_video_destination) === "INSTAGRAM" ||
                o(
                  "AdsCampaignLiveVideoAdsUtils",
                ).shouldDefaultLiveVideoConversionLocation(!1))
            )
              return q;
          }
          var V = o(
            "CTXAdsSmartDefaultConversionLocationStoreUtils",
          ).getCTXMTMLConversionLocationDefaultDataForSales(t);
          if (
            V != null &&
            (o(
              "SharedSmartDefaultVariables",
            ).setEligibleMessageCTXIntentModelSourceDefaultSales(!0),
            o(
              "ClickToMessageCTXMDFeatureGating",
            ).isSalesMTMLUnifiedConversionLocationDefaultingEnabled(!1))
          ) {
            if (
              (o(
                "AdsSmartDefaultConversionLocationUtils",
              ).logDefaultConversionLocationEvent(
                o("AdsSmartDefaultConversionLocationUtils")
                  .ConversionLocationDefaultingFactorEnum.MTMLDefaulting,
                V == null ? void 0 : V.conversion_location,
                r("AdsAPIObjectives").OUTCOME_SALES,
                t.account_id,
              ),
              V.conversion_location === r("AdsPromotedObjectTypes").MESSENGER)
            ) {
              var H;
              return c(
                t,
                (H = a.promoted_object) == null ? void 0 : H.page_id,
                V,
              );
            }
            return V;
          }
          var G = d(B, t);
          if (G != null) return G;
          var z = r("castToEnum")(F, r("AdsPromotedObjectTypes"));
          if (z != null)
            return {
              conversion_location: z,
              source: O != null ? O : "loading",
            };
          var j = u(
            a.objective,
            o("AdsClickToCallAdsUtils").getDefaultFromCallAdsSource(B),
            o("CallAdsMLDefaultingUtils").getCallAdsSalesDefaultMLScore(
              t.account_id,
            ),
          );
          if (j != null) {
            if (
              o("AdsCallAdsPhoneCallRollbackUtils").isCurrentCallAdvertiser(B)
            )
              return j;
            o("SharedSmartDefaultVariables").setEligibleSalesPhoneCallRollback(
              !0,
            );
            var K = o(
              "AdsCallAdsPhoneCallRollbackUtils",
            ).maybeApplySalesPhoneCallRollback();
            return K != null ? K : j;
          }
          return p(t, (M = a.promoted_object) == null ? void 0 : M.page_id, B);
        }
        case r("AdsAPIObjectives").LEAD_GENERATION:
          return _(f.lead_gen);
        case r("AdsAPIObjectives").APP_INSTALLS: {
          var Q = r("AdsInterfacesRouter").get(),
            X = Q.getTypedParams(),
            Y = X.conversion_location,
            J = X.nav_source,
            Z = r("castToEnum")(Y, r("AdsPromotedObjectTypes"));
          return Z != null
            ? {
                conversion_location: Z,
                source: J != null ? J : "in_app_ads_setup",
              }
            : null;
        }
        default:
          return null;
      }
    }
    l.default = f;
  },
  98,
);
