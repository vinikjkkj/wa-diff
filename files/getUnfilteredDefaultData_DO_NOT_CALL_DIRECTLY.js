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
    function p(e) {
      if (e == null || e.length === 0) return null;
      var t = o("SharedSmartDefaultVariables").getQADefault(e);
      if (t != null) return t;
      var n = e.find(function (e) {
        var t = e.source;
        return t === "ctmlg";
      });
      return n != null ? n : null;
    }
    function _(t, a) {
      var i = m(a.objective);
      if (i != null) return i;
      var l = r("AdsSmartDefaultStore").get(t.account_id).getValue();
      if (l == null) return null;
      switch (a.objective) {
        case r("AdsAPIObjectives").OUTCOME_LEADS:
          return r("getDefaultDataForOutcomeLeads")(l);
        case r("AdsAPIObjectives").OUTCOME_ENGAGEMENT: {
          var _ = o(
            "CTXAdsSmartDefaultConversionLocationStoreUtils",
          ).getCTXMTMLConversionLocationDefaultDataForEngagement(t);
          return _ != null &&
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
                _.conversion_location,
                a.objective,
                t.account_id,
              ),
              _)
            : r("getODAXSmartDefaultDataForEngagement")(t, l, a);
        }
        case r("AdsAPIObjectives").LINK_CLICKS: {
          var f,
            g,
            h = l.traffic;
          if (h == null || h.length === 0)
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
          var y = null,
            C = o("AdsSmartDefaultConversionLocationUtils")
              .ConversionLocationDefaultingFactorEnum.Null,
            b = o("SharedSmartDefaultVariables").getQADefault(h);
          b != null &&
            ((y = b),
            (C = o("AdsSmartDefaultConversionLocationUtils")
              .ConversionLocationDefaultingFactorEnum.QADefault));
          var v = h.find(function (e) {
            var t = e.source;
            return t === "ig_live_ads_source";
          });
          if (v != null && y === null) {
            var S;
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
              ((S = a.promoted_object) == null
                ? void 0
                : S.live_video_destination) === "INSTAGRAM" ||
                o(
                  "AdsCampaignLiveVideoAdsUtils",
                ).shouldDefaultLiveVideoConversionLocation(!1))
            )
              return (
                (y = v),
                (C = o("AdsSmartDefaultConversionLocationUtils")
                  .ConversionLocationDefaultingFactorEnum
                  .DefaultFromIGLiveAdsSource),
                y
              );
          }
          var R = h.find(function (e) {
            var t = e.source;
            return t === "ig_profile_visit_source";
          });
          (R != null &&
            y === null &&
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
              (y = R),
              (C = o("AdsSmartDefaultConversionLocationUtils")
                .ConversionLocationDefaultingFactorEnum
                .DefaultFromIGProfileVisitSource))),
            (e || (e = o("ODS"))).bumpEntityKey(
              68,
              "traffic_objective_conversion_location_defaulting",
              "before_mtml",
            ));
          var L = o(
            "CTXAdsSmartDefaultConversionLocationStoreUtils",
          ).getCTXMTMLConversionLocationDefaultDataForTraffic(t);
          if (
            L !== null &&
            (L == null ? void 0 : L.conversion_location) !==
              ((f = y) == null ? void 0 : f.conversion_location) &&
            (o(
              "SharedSmartDefaultVariables",
            ).setEligibleMessageCTXIntentModelSourceDefaultTraffic(!0),
            o(
              "ClickToMessageCTXMDFeatureGating",
            ).isTrafficMTMLUnifiedConversionLocationDefaultingEnabled(!1))
          ) {
            var E;
            return (
              (e || (e = o("ODS"))).bumpEntityKey(
                68,
                "traffic_objective_conversion_location_defaulting",
                "pass_mtml." +
                  ((E = L == null ? void 0 : L.conversion_location) != null
                    ? E
                    : "unknown"),
              ),
              o(
                "AdsSmartDefaultConversionLocationUtils",
              ).logDefaultConversionLocationEvent(
                o("AdsSmartDefaultConversionLocationUtils")
                  .ConversionLocationDefaultingFactorEnum.MTMLDefaulting,
                L == null ? void 0 : L.conversion_location,
                a.objective,
                t.account_id,
              ),
              L
            );
          }
          var k = o("AdsClickToCallAdsUtils").getDefaultFromCallAdsSource(h),
            I = o("CallAdsMLDefaultingUtils").getCallAdsTrafficDefaultMLScore(
              t.account_id,
            );
          (y === null && (k = s(a.objective, k, I)),
            k != null &&
              ((y = k),
              (C = o("AdsSmartDefaultConversionLocationUtils")
                .ConversionLocationDefaultingFactorEnum.CallAdsDefault)));
          var T = h.find(function (e) {
            var t = e.source;
            return t === "whatsapp_source";
          });
          T != null &&
            y === null &&
            ((y = r("getODAXSmartDefaultDataFromWhatsappSource")(
              T,
              t,
              a.objective,
              a.is_odax_campaign_group,
            )),
            (C = o("AdsSmartDefaultConversionLocationUtils")
              .ConversionLocationDefaultingFactorEnum.DefaultsFromWaSource));
          var D = h.find(function (e) {
            var t = e.source;
            return t === "instagram_source";
          });
          D != null &&
            y === null &&
            ((y = r("getODAXSmartDefaultDataForLinkClicksFromInstagramSource")(
              D,
              a.objective,
              a.is_odax_campaign_group,
            )),
            (C = o("AdsSmartDefaultConversionLocationUtils")
              .ConversionLocationDefaultingFactorEnum
              .DefaultFromInstagramSource));
          var x = h.find(function (e) {
            var t = e.source;
            return t === "web_ads_link_clicks_source";
          });
          return x != null &&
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
                x == null ? void 0 : x.conversion_location,
                a.objective,
                t.account_id,
              ),
              x)
            : (o(
                "AdsSmartDefaultConversionLocationUtils",
              ).logDefaultConversionLocationEvent(
                C,
                (g = y) == null ? void 0 : g.conversion_location,
                a.objective,
                t.account_id,
              ),
              y);
        }
        case r("AdsAPIObjectives").CONVERSIONS: {
          var $ = l.conversions;
          return $ == null || $.length === 0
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
          var P = r("AdsInterfacesRouter").get(),
            N = P.getTypedParams(),
            M = N.conversion_location,
            w = N.nav_source,
            A = l.sales,
            F = o("SharedSmartDefaultVariables").getQADefault(A);
          if (F != null) return F;
          var O = A.find(function (e) {
            var t = e.source;
            return t === "ig_live_ads_source";
          });
          if (O != null) {
            var B;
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
              ((B = a.promoted_object) == null
                ? void 0
                : B.live_video_destination) === "INSTAGRAM" ||
                o(
                  "AdsCampaignLiveVideoAdsUtils",
                ).shouldDefaultLiveVideoConversionLocation(!1))
            )
              return O;
          }
          var W = o(
            "CTXAdsSmartDefaultConversionLocationStoreUtils",
          ).getCTXMTMLConversionLocationDefaultDataForSales(t);
          if (
            W != null &&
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
                W == null ? void 0 : W.conversion_location,
                r("AdsAPIObjectives").OUTCOME_SALES,
                t.account_id,
              ),
              W.conversion_location === r("AdsPromotedObjectTypes").MESSENGER)
            ) {
              var q;
              return c(
                t,
                (q = a.promoted_object) == null ? void 0 : q.page_id,
                W,
              );
            }
            return W;
          }
          var U = d(A, t);
          if (U != null) return U;
          var V = r("castToEnum")(M, r("AdsPromotedObjectTypes"));
          if (V != null)
            return {
              conversion_location: V,
              source: w != null ? w : "loading",
            };
          var H = u(
            a.objective,
            o("AdsClickToCallAdsUtils").getDefaultFromCallAdsSource(A),
            o("CallAdsMLDefaultingUtils").getCallAdsSalesDefaultMLScore(
              t.account_id,
            ),
          );
          if (H != null) {
            if (
              o("AdsCallAdsPhoneCallRollbackUtils").isCurrentCallAdvertiser(A)
            )
              return H;
            o("SharedSmartDefaultVariables").setEligibleSalesPhoneCallRollback(
              !0,
            );
            var G = o(
              "AdsCallAdsPhoneCallRollbackUtils",
            ).maybeApplySalesPhoneCallRollback();
            return G != null ? G : H;
          }
          var z = A.find(function (e) {
            var t = e.source;
            return t.startsWith("message_ctx_intent_model_source");
          });
          if (
            z != null &&
            (o(
              "SharedSmartDefaultVariables",
            ).setEligibleMessageCTXIntentModelSourceDefaultSales(!0),
            o("ClickToWhatsAppFeatureGating").shouldDefaultToCTXForSalesL2(!1))
          ) {
            var j;
            return c(
              t,
              (j = a.promoted_object) == null ? void 0 : j.page_id,
              z,
            );
          }
          var K = A.find(function (e) {
            var t = e.source;
            return t === "message_cta_messaging_responsive_source";
          });
          if (K != null) {
            o(
              "SharedSmartDefaultVariables",
            ).setEligibleMessageResponsiveForLogSalesMessageDefault(!0);
            var Q = r(
              "getODAXSmartDefaultDataForSalesFromMessageCTAAndMessagingResponsiveSource",
            )(K);
            if (Q != null) {
              var X;
              return c(
                t,
                (X = a.promoted_object) == null ? void 0 : X.page_id,
                Q,
              );
            }
            return Q;
          }
          var Y = A.find(function (e) {
            var t = e.source;
            return t === "web_ads_source";
          });
          return Y != null && r("gkx")("1554") && r("gkx")("7572") ? Y : null;
        }
        case r("AdsAPIObjectives").LEAD_GENERATION:
          return p(l.lead_gen);
        case r("AdsAPIObjectives").APP_INSTALLS: {
          var J = r("AdsInterfacesRouter").get(),
            Z = J.getTypedParams(),
            ee = Z.conversion_location,
            te = Z.nav_source,
            ne = r("castToEnum")(ee, r("AdsPromotedObjectTypes"));
          return ne != null
            ? {
                conversion_location: ne,
                source: te != null ? te : "in_app_ads_setup",
              }
            : null;
        }
        default:
          return null;
      }
    }
    l.default = _;
  },
  98,
);
