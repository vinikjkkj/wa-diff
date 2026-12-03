__d(
  "AdsSmartDefaultConversionLocationUtils",
  [
    "$InternalEnum",
    "AdCampaignDestination",
    "AdsAPICampaignGroupRecordUtils",
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsApplicationIDs",
    "AdsCallAdsPhoneCallRollbackUtils",
    "AdsCampaignLiveVideoAdsUtils",
    "AdsCampaignRecordAccessors",
    "AdsDefaultPageDataProvider",
    "AdsEngagementDefaultRelevancyUtils",
    "AdsFrequencyControlGKUtils",
    "AdsInterfacesLogger",
    "AdsLeadGenConversionValueExpressionUtils",
    "AdsLeadGenSmartDefaultUtils",
    "AdsManagerIGLoginUtils",
    "AdsMessagesDefaultDestinationUtils",
    "AdsODAXStoreUtils",
    "AdsODAXUtils",
    "AdsPromotedObjectTypes",
    "AdsSalesMessengerRollbackCohortStoreUtils",
    "AdsSmartDefaultPageUtils",
    "AdsSmartDefaultStore",
    "AdsUEditorCampaignCTXDestinationDefaultedAction",
    "AdsUEditorCampaignCreationSetOmnichannelCreationDefaultDataAction",
    "AdsUEditorCampaignWhatsAppDestinationDefaultedAction",
    "AdsUEditorHostIDs",
    "AdsUEditorMessagingDestinationUtils",
    "CTXAdsSmartDefaultConversionLocationStoreUtils",
    "CallAdsMLDefaultingUtils",
    "ClickToMessageAdoptionPerformanceLongTermHoldout",
    "ClickToMessageAdsUnifiedDefaultingFalcoEvent",
    "ClickToMessageCTMAdoptionFeatureGating",
    "ClickToMessageCTXMDFeatureGating",
    "ClickToWhatsAppAdsDetails",
    "ClickToWhatsAppAdsLoggerUtils",
    "ClickToWhatsAppFeatureGating",
    "IGFAFeatureGating",
    "SharedSmartDefaultVariables",
    "URIInitDataUtil",
    "adsCFCampaignIsNew",
    "adsShouldDefaultCTXFromGuidanceSourceInEngagementUtil",
    "cr:39253",
    "gkx",
    "immutable",
    "qex",
    "vulture",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c = r("immutable").Map(
        ((e = {}),
        (e[(s = r("AdsPromotedObjectTypes")).LEAD_FROM_IG_DIRECT] = (u = r(
          "AdCampaignDestination",
        )).LEAD_FROM_IG_DIRECT),
        (e[s.LEAD_FORM_MESSENGER] = u.LEAD_FORM_MESSENGER),
        (e[s.ON_AD] = u.ON_AD),
        (e[s.VIDEO] = u.ON_VIDEO),
        (e[s.MESSENGER] = u.MESSENGER),
        (e[s.PHONE_CALL] = u.PHONE_CALL),
        (e[s.WHATSAPP] = u.WHATSAPP),
        (e[s.WEBSITE] = u.WEBSITE),
        (e[s.WEBSITE_AND_PHONE_CALL] = u.WEBSITE_AND_PHONE_CALL),
        (e[s.WEBSITE_AND_INSTANT_FORM] = u.WEBSITE_AND_LEAD_FORM),
        (e[s.WEBSITE_AND_MESSAGES] = u.WEBSITE_AND_MESSAGES),
        e),
      ),
      d = n("$InternalEnum")({
        Null: "null",
        WebAdsLinkClicksSource: "web_ads_link_clicks_source",
        MTMLDefaulting: "mtml_defaulting",
        MTMLDefaultingV1: "mtml_defaulting_v1",
        MTMLDefaultingV2: "mtml_defaulting_v2",
        QADefault: "qa_default",
        CallAdsDefault: "call_ads_default",
        DefaultsFromWAApiUsersSource: "defaults_from_wa_api_users_source",
        DefaultsFromWaSource: "defaults_from_wa_source",
        DefaultFromInstagramSource: "default_from_instagram_source",
        DefaultFromIGProfileVisitSource: "default_from_ig_profile_visit_source",
        DefaultFromIGLiveAdsSource: "default_from_ig_live_ads_source",
        AMShellPixelDefault: "am_shell_pixel_default",
        AMNoPixelDefault: "am_no_pixel_default",
      });
    function m(e, t, n, a) {
      var i,
        l,
        s =
          (i = r("AdsDefaultPageDataProvider")()
            .get(t.account_id)
            .getValue()) == null
            ? void 0
            : i.pageID,
        u =
          (l = s != null ? s : a) != null
            ? l
            : o("AdsSmartDefaultPageUtils").getDefaultPageID(e, t, n);
      return u == null
        ? { defaultPageID: u, updatedCampaign: e }
        : {
            defaultPageID: u,
            updatedCampaign: r(
              "AdsCampaignRecordAccessors",
            ).promoted_object.page_id.set(u, e),
          };
    }
    function p(e, t, n, a) {
      var i = c.get(n);
      if (i == null) return null;
      if (
        n === r("AdsPromotedObjectTypes").MESSENGER &&
        a === r("AdCampaignDestination").INSTAGRAM_DIRECT
      )
        return r("AdsCampaignRecordAccessors").destination_type.set(a, e);
      var l = r("AdsCampaignRecordAccessors").destination_type.set(i, e);
      return (
        t.objective === r("AdsAPIObjectives").OUTCOME_LEADS &&
          n === r("AdsPromotedObjectTypes").WEBSITE_AND_PHONE_CALL &&
          o(
            "AdsLeadGenConversionValueExpressionUtils",
          ).isAccountEligibleForLeadGenConversionValueExpression() &&
          (l =
            o("AdsODAXStoreUtils").setCampaignConversionValueExpressionSpec(l)),
        l
      );
    }
    function _(e, t, n, a, i, l, s, u) {
      var c,
        d = o("SharedSmartDefaultVariables").getSmartDefaultLogData();
      (r("AdsInterfacesLogger").log({
        eventName: "ads_odax_smart_default",
        data:
          ((c = {
            objective: t.objective,
            message: a,
            campaign_id: n,
            source: d == null ? void 0 : d.source,
          }),
          (c.optimization_goal = u),
          c),
      }),
        o("AdsUEditorMessagingDestinationUtils").isClickToMessageAdDestination(
          l,
        ) &&
          o("AdsMessagesDefaultDestinationUtils").logDefaultMessageDestination(
            e,
            l,
            s,
            t.id,
            n,
            !1,
            o("AdsMessagesDefaultDestinationUtils").DefaultingFactor.CatchAll,
            t.objective,
            o("AdsMessagesDefaultDestinationUtils")
              .DefaultMessageDestinationSource.OdaxSmartDefault,
          ));
    }
    function f(e, t) {
      if (t === r("AdsPromotedObjectTypes").ON_AD) {
        var n;
        r("AdsInterfacesLogger").log({
          eventName: "lead_gen_conversion_event_deselect_instant_form",
          data: ((n = {}), (n.campaign_destination_type = e), n),
        });
      }
    }
    function g(e, t, n, a, i) {
      var l;
      if (
        o("SharedSmartDefaultVariables").getEligibleSalesMessengerRollback()
      ) {
        var s = o(
          "AdsSalesMessengerRollbackCohortStoreUtils",
        ).isInSalesMessengerReDefaultQE(!0);
        r("AdsInterfacesLogger").log({
          eventName: "sales_messenger_redefault_preflight_exposure",
          data:
            ((l = {}),
            (l.ad_account_id = e.account_id),
            (l.campaign_id = i),
            (l.objective = t),
            (l.optimization_goal = a),
            (l.campaign_destination_type = n),
            (l.source = s ? "test" : "control"),
            l),
        });
      }
    }
    function h(e) {
      e &&
        o(
          "SharedSmartDefaultVariables",
        ).getEligibleMessageCTXIntentModelSourceDefaultSales() &&
        o("ClickToWhatsAppFeatureGating").shouldDefaultToCTXForSalesL2(!0) &&
        r("vulture")("HAFuVb5Q-J83dcNeOa3YXLl3h_I=");
    }
    function y(e, t, n, a, i, l, s, u) {
      if (e) {
        var c = r("AdsSmartDefaultStore").get(t.account_id).getValue(),
          d = c == null ? void 0 : c.sales,
          m =
            d == null
              ? void 0
              : d.find(function (e) {
                  var t = e.source;
                  return t === "message_cta_messaging_responsive_source";
                }),
          p =
            d == null
              ? void 0
              : d.find(function (e) {
                  var t = e.source;
                  return t.startsWith("message_ctx_intent_model_source");
                }),
          _ = c == null ? void 0 : c.engagement,
          f =
            _ == null
              ? void 0
              : _.find(function (e) {
                  var t = e.source;
                  return t === "holdout_default";
                }),
          y =
            _ == null
              ? void 0
              : _.find(function (e) {
                  var t = e.source;
                  return t === "ctx_guidance_source";
                });
        if (n === r("AdsAPIObjectives").OUTCOME_SALES)
          (m != null &&
            o(
              "SharedSmartDefaultVariables",
            ).getEligibleMessageResponsiveForLogSalesMessageDefault() === !0 &&
            o(
              "ClickToMessageCTMAdoptionFeatureGating",
            ).shouldDefaultMessengerInSalesForMessageCTAMessagingResponsive(!0),
            o(
              "SharedSmartDefaultVariables",
            ).getEligibleMessageCTXIntentModelSourceDefaultSales() &&
              o(
                "ClickToMessageCTXMDFeatureGating",
              ).isSalesMTMLUnifiedConversionLocationDefaultingEnabled(!0),
            g(t, n, a, i, s),
            o(
              "SharedSmartDefaultVariables",
            ).getEligibleCallAdsMLDefaultingSales() &&
              o("CallAdsMLDefaultingUtils").isCallAdsMLDefaultingEnabledSales(
                !0,
              ),
            o(
              "SharedSmartDefaultVariables",
            ).getEligibleIGLiveAdsSourceDefaultSales() &&
              o(
                "AdsCampaignLiveVideoAdsUtils",
              ).shouldDefaultLiveVideoConversionLocation(!0),
            h(p != null));
        else if (n === r("AdsAPIObjectives").OUTCOME_ENGAGEMENT)
          (f != null &&
            o("SharedSmartDefaultVariables").getEligibleCTXHoldout() === !0 &&
            o(
              "ClickToMessageAdoptionPerformanceLongTermHoldout",
            ).isUserInLongTermCTXDefaultingHoldout(!0),
            y != null &&
              o(
                "SharedSmartDefaultVariables",
              ).getEligibleCTXGuidanceSourceDefaultEngagement() === !0 &&
              r("adsShouldDefaultCTXFromGuidanceSourceInEngagementUtil")(t, !1),
            o(
              "SharedSmartDefaultVariables",
            ).getEligibleMessageCTXIntentModelSourceDefaultEngagement() &&
              o(
                "ClickToMessageCTXMDFeatureGating",
              ).isEngagementMTMLUnifiedConversionLocationDefaultingEnabled(!0),
            o(
              "SharedSmartDefaultVariables",
            ).getEligibleIGLiveAdsSourceDefaultEngagement() &&
              o(
                "AdsCampaignLiveVideoAdsUtils",
              ).shouldDefaultLiveVideoConversionLocation(!0),
            o(
              "SharedSmartDefaultVariables",
            ).getEligibleCallAdsMLDefaultingEngagement() &&
              o(
                "CallAdsMLDefaultingUtils",
              ).isCallAdsMLDefaultingEnabledEngagement(!0),
            o(
              "AdsEngagementDefaultRelevancyUtils",
            ).logEngagementReDefaultPreflightExposure(t, n, a, i, s));
        else if (n === r("AdsAPIObjectives").LINK_CLICKS) {
          var C,
            b = c == null ? void 0 : c.traffic;
          (o(
            "SharedSmartDefaultVariables",
          ).getEligibleMessageCTXIntentModelSourceDefaultTraffic() &&
            o(
              "ClickToMessageCTXMDFeatureGating",
            ).isTrafficMTMLUnifiedConversionLocationDefaultingEnabled(!0),
            o(
              "SharedSmartDefaultVariables",
            ).getEligibleCallAdsMLDefaultingTraffic() &&
              o("CallAdsMLDefaultingUtils").isCallAdsMLDefaultingEnabledTraffic(
                !0,
              ),
            r("AdsInterfacesLogger").log({
              eventName:
                "unified_conversion_location_defaulting_factor_at_exposure_point",
              data:
                ((C = {}),
                (C.new_value = b),
                (C.objective = n),
                (C.ad_account_id = t.account_id),
                (C.page_id = l),
                C),
            }));
        } else
          n === r("AdsAPIObjectives").OUTCOME_AWARENESS &&
            o(
              "SharedSmartDefaultVariables",
            ).getEligibleMessageCTXIntentModelSourceDefaultAwareness() &&
            o(
              "ClickToMessageCTXMDFeatureGating",
            ).isAwarenessMTMLUnifiedConversionLocationDefaultingEnabled();
      }
    }
    function C(e, t, n, r, a, i) {
      e &&
        o("AdsCallAdsPhoneCallRollbackUtils").maybeLogCallAdsReDefaultExposure(
          t,
          n,
          r,
          a,
          i,
        );
    }
    function b(e, t) {
      if (e) {
        var n = r("AdsSmartDefaultStore").get(t.account_id).getValue(),
          a = n == null ? void 0 : n.traffic,
          i =
            a == null
              ? void 0
              : a.find(function (e) {
                  var t = e.source;
                  return t === "ig_live_ads_source";
                });
        i != null &&
          o(
            "SharedSmartDefaultVariables",
          ).getEligibleIGLiveAdsSourceDefaultTraffic() === !0 &&
          o(
            "AdsCampaignLiveVideoAdsUtils",
          ).shouldDefaultLiveVideoConversionLocation(!0);
        var l = n == null ? void 0 : n.sales,
          s =
            l == null
              ? void 0
              : l.find(function (e) {
                  var t = e.source;
                  return t === "ig_live_ads_source";
                });
        s != null &&
          o(
            "SharedSmartDefaultVariables",
          ).getEligibleIGLiveAdsSourceDefaultSales() === !0 &&
          o(
            "AdsCampaignLiveVideoAdsUtils",
          ).shouldDefaultLiveVideoConversionLocation(!0);
      }
    }
    function v(e, t) {
      var n;
      if (e) {
        var a = r("AdsSmartDefaultStore").get(t.account_id).getValue(),
          i = a == null ? void 0 : a.traffic,
          l =
            i == null
              ? void 0
              : i.find(function (e) {
                  var t = e.source;
                  return t === "ig_profile_visit_source";
                });
        (l != null &&
          o(
            "SharedSmartDefaultVariables",
          ).getEligibleIGProfileVisitSourceDefaultTraffic() === !0 &&
          o("IGFAFeatureGating").isIGProfileVisitDefaultingEnabled(!0),
          r("AdsInterfacesLogger").log({
            eventName:
              "unified_conversion_location_defaulting_factor_at_exposure_point",
            data:
              ((n = {}),
              (n.new_value =
                l != null &&
                o(
                  "SharedSmartDefaultVariables",
                ).getEligibleIGProfileVisitSourceDefaultTraffic() === !0
                  ? d.DefaultFromIGProfileVisitSource
                  : null),
              (n.objective = r("AdsAPIObjectives").LINK_CLICKS),
              (n.ad_account_id = t.account_id),
              n),
          }));
      }
    }
    function S(e, t, n, o) {
      var a;
      r("AdsInterfacesLogger").log({
        eventName: "unified_conversion_location_defaulting_factor",
        data:
          ((a = {}),
          (a.new_value = e),
          (a.old_value = t),
          (a.objective = n),
          (a.ad_account_id = o),
          a),
      });
    }
    function R(e, t, n, a, l) {
      if (e) {
        var s, u, c, d;
        (o(
          "SharedSmartDefaultVariables",
        ).getLastObjectiveEligibleForWhatsAppDefault() === l &&
          (o(
            "ClickToWhatsAppAdsLoggerUtils",
          ).logClickToWhatsAppAdsUnifiedEventDetails(
            o("ClickToWhatsAppAdsDetails").makeClickToWhatsAppAdsDetails({
              adAccountID: t.account_id,
              appID: r("AdsApplicationIDs").ADS_POWER_EDITOR,
              productFlow: "quick_create_ads_manager",
              objective: o(
                "ClickToWhatsAppAdsLoggerUtils",
              ).getAdproObjectiveFromApiObjective(l),
              event: "default_to_whatsapp_destination",
            }),
          ),
          r("ClickToMessageAdsUnifiedDefaultingFalcoEvent").log(function () {
            return {
              event: "default_to_whatsapp_destination",
              objective: l,
              ad_account_id: t.account_id,
            };
          })),
          ((s = o("SharedSmartDefaultVariables").getSmartDefaultLogData()) ==
          null
            ? void 0
            : s.source) === "omnichannel_default" &&
            r(
              "AdsUEditorCampaignCreationSetOmnichannelCreationDefaultDataAction",
            ).dispatch(
              {
                hostID: r("AdsUEditorHostIDs").CREATION,
                defaultedCampaignIDs: [a],
              },
              {
                line: "614",
                module: "AdsSmartDefaultConversionLocationUtils.js",
                moduleID: i.id,
              },
            ),
          (u = o("SharedSmartDefaultVariables").getSmartDefaultLogData()) !=
            null &&
            (u = u.source) != null &&
            u.startsWith("message_ctx_intent_model_source") &&
            r("AdsUEditorCampaignCTXDestinationDefaultedAction").dispatch(
              { hostID: r("AdsUEditorHostIDs").EDITING, campaignIDs: [a] },
              {
                line: "626",
                module: "AdsSmartDefaultConversionLocationUtils.js",
                moduleID: i.id,
              },
            ),
          n === r("AdsPromotedObjectTypes").WHATSAPP &&
            (((c = o("SharedSmartDefaultVariables").getSmartDefaultLogData()) ==
            null
              ? void 0
              : c.source) === "whatsapp_source" ||
              ((d = o(
                "SharedSmartDefaultVariables",
              ).getSmartDefaultLogData()) == null
                ? void 0
                : d.source) === "ctwa_leads_defaulting") &&
            r("AdsUEditorCampaignWhatsAppDestinationDefaultedAction").dispatch(
              { hostID: r("AdsUEditorHostIDs").EDITING, campaignIDs: [a] },
              {
                line: "636",
                module: "AdsSmartDefaultConversionLocationUtils.js",
                moduleID: i.id,
              },
            ));
      }
    }
    function L(e, t, n, a) {
      var i, l, s;
      if (
        !a.source.startsWith("message_ctx_intent_model_source") ||
        (a.conversion_location !== r("AdsPromotedObjectTypes").MESSENGER &&
          a.conversion_location !== r("AdsPromotedObjectTypes").WHATSAPP &&
          a.conversion_location !== r("AdsPromotedObjectTypes").INSTAGRAM)
      )
        return null;
      var u = e,
        c = a.source.substring(32).split("_"),
        d =
          (i = r("AdsDefaultPageDataProvider")()
            .get(t.account_id)
            .getValue()) == null
            ? void 0
            : i.pageID;
      (d == null &&
        (d = o("AdsSmartDefaultPageUtils").getDefaultPageID(e, t, n)),
        d != null &&
          (u = r("AdsCampaignRecordAccessors").promoted_object.page_id.set(
            d,
            u,
          )));
      var m = e.campaign_creation_source === "CREATION_PACKAGE",
        p = o("AdsODAXStoreUtils").getMessagesMultiDestinationResult(
          t,
          n.objective,
          a.conversion_location,
          d,
          e.optimization_goal,
          m,
          !0,
        ),
        _ =
          (l = p == null ? void 0 : p.defaultDestination) != null
            ? l
            : r("AdCampaignDestination").UNDEFINED,
        f = o(
          "AdsMessagesDefaultDestinationUtils",
        ).getDefaultedDestinationFromAdCampaignDestinationType(_),
        g = _;
      if (
        (p == null ? void 0 : p.factor) !==
          o("AdsMessagesDefaultDestinationUtils").DefaultingFactor
            .CTDSDIGOnlyResponsiveAdvertiser &&
        o("AdsUEditorMessagingDestinationUtils").isClickToMessageAdDestination(
          _,
        )
      ) {
        var h = {
          ctm: f.ctm && c.includes("ctm"),
          ctwa: f.ctwa && c.includes("ctwa"),
          ctd: f.ctd && c.includes("ctd"),
        };
        g = o(
          "AdsMessagesDefaultDestinationUtils",
        ).getDefaultMessageDestination(h.ctm, h.ctwa, h.ctd);
      }
      return (
        r("AdsInterfacesLogger").log({
          eventName: "ctx_default_conversion_location",
          data:
            ((s = {}),
            (s.campaign_destination_type = g),
            (s.new_value = a.conversion_location),
            (s.source = a.source),
            (s.objective = n.objective),
            (s.page_id = d),
            s),
        }),
        r("AdsCampaignRecordAccessors").destination_type.set(g, u)
      );
    }
    function E(e, t, n, a) {
      var i, l;
      if (
        !(
          (n.objective === r("AdsAPIObjectives").OUTCOME_ENGAGEMENT &&
            a.conversion_location === r("AdsPromotedObjectTypes").MESSENGER) ||
          (n.objective === r("AdsAPIObjectives").OUTCOME_SALES &&
            a.conversion_location === r("AdsPromotedObjectTypes").MESSENGER) ||
          (n.objective === r("AdsAPIObjectives").LINK_CLICKS &&
            (a.conversion_location === r("AdsPromotedObjectTypes").MESSENGER ||
              a.conversion_location === r("AdsPromotedObjectTypes").WHATSAPP ||
              a.conversion_location ===
                r("AdsPromotedObjectTypes").INSTAGRAM) &&
            o("AdsODAXUtils").isODAXTrafficCampaignGroup(
              n.is_odax_campaign_group,
              n.objective,
            ))
        )
      )
        return null;
      var s = m(e, t, n, a.default_page_id),
        u = s.defaultPageID,
        c = s.updatedCampaign,
        d = e.campaign_creation_source === "CREATION_PACKAGE",
        p = o("AdsODAXStoreUtils").getMessagesMultiDestinationResult(
          t,
          n.objective,
          a.conversion_location,
          u,
          e.optimization_goal,
          d,
          !0,
        ),
        _ =
          (i = p == null ? void 0 : p.defaultDestination) != null
            ? i
            : r("AdCampaignDestination").UNDEFINED;
      if (
        (p == null ? void 0 : p.factor) !==
          o("AdsMessagesDefaultDestinationUtils").DefaultingFactor
            .CTDSDIGOnlyResponsiveAdvertiser &&
        n.objective === r("AdsAPIObjectives").OUTCOME_ENGAGEMENT &&
        a.source === "ctx_mtml_defaulting_conversion_universe"
      ) {
        var f = o(
          "CTXAdsSmartDefaultConversionLocationStoreUtils",
        ).getCTXMTMLDestinationDefaultDataForEngagement(t);
        f != null &&
          o(
            "ClickToMessageCTXMDFeatureGating",
          ).isEngagementMTMLDestinationDefaultingEnabled() &&
          (_ = f);
      }
      var g = r("gkx")("21036");
      if (g) {
        var h;
        r("AdsInterfacesLogger").log({
          eventName:
            "ctx_page_default_to_highest_spend_group_page_conversion_location",
          data:
            ((h = {}), (h.page_id = u), (h.ad_account_id = t.account_id), h),
        });
      }
      return (
        r("AdsInterfacesLogger").log({
          eventName: "ctx_default_conversion_location",
          data:
            ((l = {}),
            (l.campaign_destination_type = _),
            (l.new_value = a.conversion_location),
            (l.source = a.source),
            (l.objective = n.objective),
            (l.page_id = u),
            l),
        }),
        r("AdsCampaignRecordAccessors").destination_type.set(_, c)
      );
    }
    function k(e) {
      e === "above_10k"
        ? r("qex")._("5554")
        : e === "1k_to_10k" && (r("qex")._("5678"), r("gkx")("25965"));
    }
    function I(e, t, a, i) {
      var l, s, u;
      if (
        !r("adsCFCampaignIsNew")(e) ||
        o("AdsODAXUtils").isODAXSalesCatalogCampaignGroup(t) ||
        r("gkx")("17913")
      )
        return e;
      var d = o("URIInitDataUtil").getDefaultDestination(),
        m = o("URIInitDataUtil").getDefaultObjective();
      if (
        o("URIInitDataUtil").shouldPreserveExplicitDestination(
          d,
          m,
          t.objective,
        )
      )
        return e;
      if (o("AdsAPICampaignGroupRecordUtils").isReachFrequency(t))
        return t.objective === r("AdsAPIObjectives").OUTCOME_ENGAGEMENT
          ? r("AdsCampaignRecordAccessors").destination_type.set(
              r("AdCampaignDestination").ON_VIDEO,
              e,
            )
          : e;
      if (
        t.objective === r("AdsAPIObjectives").OUTCOME_ENGAGEMENT &&
        t.frequency_control_specs != null &&
        t.frequency_control_specs.size > 0 &&
        o(
          "AdsFrequencyControlGKUtils",
        ).isAccountEligibleForTargetFrequencyAuctionCBOWriteExperience()
      )
        return r("AdsCampaignRecordAccessors").destination_type.set(
          r("AdCampaignDestination").ON_VIDEO,
          e,
        );
      if (t.objective === r("AdsAPIObjectives").OUTCOME_LEADS) {
        var _ = o("AdsLeadGenSmartDefaultUtils").getDefaultFromPfrSource();
        if (_ != null && c.has(_.conversion_location))
          return r("AdsCampaignRecordAccessors").destination_type.set(
            c.get(_.conversion_location),
            e,
          );
      }
      var f = { band: null },
        g = o("AdsSmartDefaultPageUtils").getDefaultData(a, t, function (e) {
          f.band = e;
        }),
        h =
          (l = o(
            "AdsEngagementDefaultRelevancyUtils",
          ).maybeApplyEngagementLocationOverride(
            t.objective,
            o("AdsEngagementDefaultRelevancyUtils").isExcludedCreation(a, e, t),
            g,
          )) != null
            ? l
            : g;
      if (
        (o("SharedSmartDefaultVariables").setSmartDefaultLogData({
          source: (s = h == null ? void 0 : h.source) != null ? s : "loading",
          newCampaignCFID: e.id,
          defaultCommerceProductSetID:
            h == null ? void 0 : h.default_commerce_product_set_id,
        }),
        h == null)
      )
        return e;
      r("AdsInterfacesLogger").log({
        eventName: "cl_defaulting_exposed",
        data:
          ((u = {}),
          (u.new_value = h.conversion_location),
          (u.old_value = h.source),
          (u.objective = t.objective),
          (u.campaign_id = e.id),
          u),
      });
      var y = o("AdsManagerIGLoginUtils").getIsIGLogin(a)
        ? r("AdCampaignDestination").INSTAGRAM_DIRECT
        : r("AdCampaignDestination").MESSENGER;
      if (
        t.objective === r("AdsAPIObjectives").OUTCOME_ENGAGEMENT &&
        h.conversion_location === r("AdsPromotedObjectTypes").MESSENGER &&
        h.source === "ctx_upsell_source"
      ) {
        var C = h.default_page_id,
          b = r("AdsCampaignRecordAccessors").destination_type.set(y, e);
        return (
          C != null &&
            (b = r("AdsCampaignRecordAccessors").promoted_object.page_id.set(
              C,
              b,
            )),
          b
        );
      }
      var v = L(e, a, t, h);
      if (v != null) return v;
      var S = E(e, a, t, h);
      if (S != null) return S;
      if (h.conversion_location === r("AdsPromotedObjectTypes").MOBILE_APP) {
        var R = r(
          "AdsCampaignRecordAccessors",
        ).promoted_object.application_id.set(null, e);
        return (
          (R = r(
            "AdsCampaignRecordAccessors",
          ).promoted_object.object_store_url.set(null, R)),
          R
        );
      }
      if (h.conversion_location === r("AdsPromotedObjectTypes").WEB_AND_APP)
        return r(
          "AdsCampaignRecordAccessors",
        ).promoted_object.omnichannel_object.pixel.set(
          r("immutable").List(),
          e,
        );
      if (
        h.conversion_location ===
        r("AdsPromotedObjectTypes").WEBSITE_AND_IN_STORE
      ) {
        var k = r("immutable")
          .Map()
          .set("offline_conversion_data_set_id", "")
          .set("custom_event_type", "PURCHASE");
        return r(
          "AdsCampaignRecordAccessors",
        ).promoted_object.omnichannel_object.offline.set(
          r("immutable").List([k]),
          e,
        );
      }
      if (
        h.conversion_location ===
        r("AdsPromotedObjectTypes").IG_PROFILE_AND_FB_PAGE
      ) {
        var I,
          T,
          D,
          x,
          $ = (x = r("AdsCampaignRecordAccessors")).destination_type.set(
            r("AdCampaignDestination").INSTAGRAM_PROFILE_AND_FACEBOOK_PAGE,
            e,
          );
        (($ = x.optimization_goal.set(
          r("AdsAPIOptimizationGoals").PROFILE_VISIT,
          $,
        )),
          ($ = x.is_dynamic_creative_optimization.set(!1, $)),
          ($ = x.is_dynamic_creative.set(!1, $)));
        var P =
          (I =
            (T = h.default_page_id) != null
              ? T
              : (D = r("AdsDefaultPageDataProvider")()
                    .get(a.account_id)
                    .getValue()) == null
                ? void 0
                : D.pageID) != null
            ? I
            : o("AdsSmartDefaultPageUtils").getDefaultPageID(e, a, t);
        return (
          P != null &&
            ($ = r("AdsCampaignRecordAccessors").promoted_object.page_id.set(
              P,
              $,
            )),
          $
        );
      }
      if (h.conversion_location === r("AdsPromotedObjectTypes").LIVE_VIDEO) {
        n("cr:39253") == null ||
          n("cr:39253").logIgLiveVideoAdsEvents(
            "ig_lva_conversion_location_defaulting_set_default",
            a.account_id,
            { objective: t.objective },
          );
        var N = r("AdsCampaignRecordAccessors").destination_type.set(
          r("AdCampaignDestination").INSTAGRAM_LIVE,
          e,
        );
        return N;
      }
      var M = p(e, t, h.conversion_location, y),
        w = f.band;
      return (
        M != null &&
          w != null &&
          i != null &&
          !o("AdsManagerIGLoginUtils").getIsIGLogin(a) &&
          !(
            m === t.objective &&
            o(
              "AdsCampaignLiveVideoAdsUtils",
            ).isInstagramLiveDestinationForObjective(d, m)
          ) &&
          i(M, w, h.conversion_location),
        M != null ? M : e
      );
    }
    ((l.ConversionLocationDefaultingFactorEnum = d),
      (l.logSmartDefault = _),
      (l.logSwitchOutOfInstantForm = f),
      (l.maybeLogExposureForCTXDefaulting = y),
      (l.maybeLogExposureForDefaultRelevancyRollback = C),
      (l.maybeLogExposureForIGLiveVideoDefaulting = b),
      (l.maybeLogExposureForIGPVDefaulting = v),
      (l.logDefaultConversionLocationEvent = S),
      (l.maybeLogExposureAndMarkWADefaulted = R),
      (l.logL28RevenueDefaultingExposure = k),
      (l.setSmartDefaultingField = I));
  },
  98,
);
