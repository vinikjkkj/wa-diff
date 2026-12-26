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
    function _(e, t, n) {
      var a,
        i = d(n, e);
      if (i != null) return i;
      var l = r("AdsInterfacesRouter").get(),
        s = l.getTypedParams(),
        c = s.conversion_location,
        m = s.nav_source,
        _ = r("castToEnum")(c, r("AdsPromotedObjectTypes"));
      if (_ != null)
        return { conversion_location: _, source: m != null ? m : "loading" };
      var f = u(
        t.objective,
        o("AdsClickToCallAdsUtils").getDefaultFromCallAdsSource(n),
        o("CallAdsMLDefaultingUtils").getCallAdsSalesDefaultMLScore(
          e.account_id,
        ),
      );
      if (f != null) {
        if (o("AdsCallAdsPhoneCallRollbackUtils").isCurrentCallAdvertiser(n))
          return f;
        o("SharedSmartDefaultVariables").setEligibleSalesPhoneCallRollback(!0);
        var g = o(
          "AdsCallAdsPhoneCallRollbackUtils",
        ).maybeApplySalesPhoneCallRollback();
        return g != null ? g : f;
      }
      return p(e, (a = t.promoted_object) == null ? void 0 : a.page_id, n);
    }
    function f(e, t, a) {
      if (
        (o(
          "SharedSmartDefaultVariables",
        ).setEligibleSalesWebAndAppSpendersDefaulting(!1),
        o("SharedSmartDefaultVariables").setEligibleSalesPhoneCallRollback(!1),
        o("AdsPCAUnifiedFormatAdSetupUtils").shouldSetupAdGroupAsPcaUnified(t))
      )
        return {
          conversion_location: r("AdsPromotedObjectTypes").PIXEL,
          source: "default",
        };
      var i = o("SharedSmartDefaultVariables").getQADefault(a);
      if (i != null) return i;
      var l = a.find(function (e) {
        var t = e.source;
        return t === "ig_live_ads_source";
      });
      if (l != null) {
        var s;
        if (
          (o(
            "SharedSmartDefaultVariables",
          ).setEligibleIGLiveAdsSourceDefaultSales(!0),
          n("cr:39253") == null ||
            n("cr:39253").logIgLiveVideoAdsEvents(
              "ig_lva_conversion_location_defaulting_get_data",
              e.account_id,
              {
                objective: "OUTCOME_SALES",
                experiment_group: o(
                  "AdsCampaignLiveVideoAdsUtils",
                ).shouldDefaultLiveVideoConversionLocation(!1)
                  ? "test"
                  : "control",
              },
            ),
          ((s = t.promoted_object) == null
            ? void 0
            : s.live_video_destination) === "INSTAGRAM" ||
            o(
              "AdsCampaignLiveVideoAdsUtils",
            ).shouldDefaultLiveVideoConversionLocation(!1))
        )
          return l;
      }
      var u = o(
        "CTXAdsSmartDefaultConversionLocationStoreUtils",
      ).getCTXMTMLConversionLocationDefaultDataForSales(e);
      if (
        u != null &&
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
            u == null ? void 0 : u.conversion_location,
            r("AdsAPIObjectives").OUTCOME_SALES,
            e.account_id,
          ),
          u.conversion_location === r("AdsPromotedObjectTypes").MESSENGER)
        ) {
          var d;
          return c(e, (d = t.promoted_object) == null ? void 0 : d.page_id, u);
        }
        return u;
      }
      return _(e, t, a);
    }
    function g(e) {
      if (e == null || e.length === 0) return null;
      var t = o("SharedSmartDefaultVariables").getQADefault(e);
      if (t != null) return t;
      var n = e.find(function (e) {
        var t = e.source;
        return t === "ctmlg";
      });
      return n != null ? n : null;
    }
    function h(t, a) {
      var i = m(a.objective);
      if (i != null) return i;
      var l = r("AdsSmartDefaultStore").get(t.account_id).getValue();
      if (l == null) return null;
      switch (a.objective) {
        case r("AdsAPIObjectives").OUTCOME_LEADS:
          return r("getDefaultDataForOutcomeLeads")(l);
        case r("AdsAPIObjectives").OUTCOME_ENGAGEMENT: {
          var u = o(
            "CTXAdsSmartDefaultConversionLocationStoreUtils",
          ).getCTXMTMLConversionLocationDefaultDataForEngagement(t);
          return u != null &&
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
                u.conversion_location,
                a.objective,
                t.account_id,
              ),
              u)
            : r("getODAXSmartDefaultDataForEngagement")(t, l, a);
        }
        case r("AdsAPIObjectives").LINK_CLICKS: {
          var c,
            d,
            p = l.traffic;
          if (p == null || p.length === 0)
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
          var _ = null,
            h = o("AdsSmartDefaultConversionLocationUtils")
              .ConversionLocationDefaultingFactorEnum.Null,
            y = o("SharedSmartDefaultVariables").getQADefault(p);
          y != null &&
            ((_ = y),
            (h = o("AdsSmartDefaultConversionLocationUtils")
              .ConversionLocationDefaultingFactorEnum.QADefault));
          var C = p.find(function (e) {
            var t = e.source;
            return t === "ig_live_ads_source";
          });
          if (C != null && _ === null) {
            var b;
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
              ((b = a.promoted_object) == null
                ? void 0
                : b.live_video_destination) === "INSTAGRAM" ||
                o(
                  "AdsCampaignLiveVideoAdsUtils",
                ).shouldDefaultLiveVideoConversionLocation(!1))
            )
              return (
                (_ = C),
                (h = o("AdsSmartDefaultConversionLocationUtils")
                  .ConversionLocationDefaultingFactorEnum
                  .DefaultFromIGLiveAdsSource),
                _
              );
          }
          var v = p.find(function (e) {
            var t = e.source;
            return t === "ig_profile_visit_source";
          });
          (v != null &&
            _ === null &&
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
              (_ = v),
              (h = o("AdsSmartDefaultConversionLocationUtils")
                .ConversionLocationDefaultingFactorEnum
                .DefaultFromIGProfileVisitSource))),
            (e || (e = o("ODS"))).bumpEntityKey(
              68,
              "traffic_objective_conversion_location_defaulting",
              "before_mtml",
            ));
          var S = o(
            "CTXAdsSmartDefaultConversionLocationStoreUtils",
          ).getCTXMTMLConversionLocationDefaultDataForTraffic(t);
          if (
            S !== null &&
            (S == null ? void 0 : S.conversion_location) !==
              ((c = _) == null ? void 0 : c.conversion_location) &&
            (o(
              "SharedSmartDefaultVariables",
            ).setEligibleMessageCTXIntentModelSourceDefaultTraffic(!0),
            o(
              "ClickToMessageCTXMDFeatureGating",
            ).isTrafficMTMLUnifiedConversionLocationDefaultingEnabled(!1))
          ) {
            var R;
            return (
              (e || (e = o("ODS"))).bumpEntityKey(
                68,
                "traffic_objective_conversion_location_defaulting",
                "pass_mtml." +
                  ((R = S == null ? void 0 : S.conversion_location) != null
                    ? R
                    : "unknown"),
              ),
              o(
                "AdsSmartDefaultConversionLocationUtils",
              ).logDefaultConversionLocationEvent(
                o("AdsSmartDefaultConversionLocationUtils")
                  .ConversionLocationDefaultingFactorEnum.MTMLDefaulting,
                S == null ? void 0 : S.conversion_location,
                a.objective,
                t.account_id,
              ),
              S
            );
          }
          var L = o("AdsClickToCallAdsUtils").getDefaultFromCallAdsSource(p),
            E = o("CallAdsMLDefaultingUtils").getCallAdsTrafficDefaultMLScore(
              t.account_id,
            );
          (_ === null && (L = s(a.objective, L, E)),
            L != null &&
              ((_ = L),
              (h = o("AdsSmartDefaultConversionLocationUtils")
                .ConversionLocationDefaultingFactorEnum.CallAdsDefault)));
          var k = p.find(function (e) {
            var t = e.source;
            return t === "whatsapp_source";
          });
          k != null &&
            _ === null &&
            ((_ = r("getODAXSmartDefaultDataFromWhatsappSource")(
              k,
              t,
              a.objective,
              a.is_odax_campaign_group,
            )),
            (h = o("AdsSmartDefaultConversionLocationUtils")
              .ConversionLocationDefaultingFactorEnum.DefaultsFromWaSource));
          var I = p.find(function (e) {
            var t = e.source;
            return t === "instagram_source";
          });
          I != null &&
            _ === null &&
            ((_ = r("getODAXSmartDefaultDataForLinkClicksFromInstagramSource")(
              I,
              a.objective,
              a.is_odax_campaign_group,
            )),
            (h = o("AdsSmartDefaultConversionLocationUtils")
              .ConversionLocationDefaultingFactorEnum
              .DefaultFromInstagramSource));
          var T = p.find(function (e) {
            var t = e.source;
            return t === "web_ads_link_clicks_source";
          });
          return T != null &&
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
                T == null ? void 0 : T.conversion_location,
                a.objective,
                t.account_id,
              ),
              T)
            : (o(
                "AdsSmartDefaultConversionLocationUtils",
              ).logDefaultConversionLocationEvent(
                h,
                (d = _) == null ? void 0 : d.conversion_location,
                a.objective,
                t.account_id,
              ),
              _);
        }
        case r("AdsAPIObjectives").CONVERSIONS: {
          var D = l.conversions;
          return D == null || D.length === 0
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
        case r("AdsAPIObjectives").OUTCOME_SALES:
          return f(t, a, l.sales);
        case r("AdsAPIObjectives").LEAD_GENERATION:
          return g(l.lead_gen);
        case r("AdsAPIObjectives").APP_INSTALLS: {
          var x = r("AdsInterfacesRouter").get(),
            $ = x.getTypedParams(),
            P = $.conversion_location,
            N = $.nav_source,
            M = r("castToEnum")(P, r("AdsPromotedObjectTypes"));
          return M != null
            ? {
                conversion_location: M,
                source: N != null ? N : "in_app_ads_setup",
              }
            : null;
        }
        default:
          return null;
      }
    }
    l.default = h;
  },
  98,
);
