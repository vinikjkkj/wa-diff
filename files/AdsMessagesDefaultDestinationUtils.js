__d(
  "AdsMessagesDefaultDestinationUtils",
  [
    "$InternalEnum",
    "AdCampaignDestination",
    "AdsAPIObjectives",
    "AdsAccountUtils",
    "AdsCampaignBizAIUtils",
    "AdsInterfacesLogger",
    "AdsInterfacesRouter",
    "AdsLoadStateUtils_LEGACY",
    "AdsPageUtils",
    "AdsPromotedObjectTypes",
    "AdsUnifiedCreationWhatsAppDropdownMultipleNumberUtils",
    "CTDAdsOptimizationStoreUtils",
    "CTDSDDefaultingIGOnlyResponsiveFunnelLogger",
    "ClickToMessageAdoptionPerformanceLongTermHoldout",
    "ClickToMessageAdsUnifiedDefaultingFalcoEvent",
    "ClickToMessageBusinessRuleUtils",
    "ClickToMessageCTXMDFeatureGating",
    "CtxDfoEngagementRemovalNoticeUtils",
    "FBLogger",
    "LoadObject",
    "ODS",
    "igAccessAdsManagerUtils",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = n("$InternalEnum").Mirrored([
        "OdaxSmartDefault",
        "DestinationDefaultingSelector",
      ]),
      u = n("$InternalEnum")({
        RiskyAdvertiser: "risky_advertiser",
        EpdAccount: "epd_account",
        CtmDefaultingOdaxPhase2: "ctm_defaulting_odax_phase_2",
        CtdSdIGOnlyResponsive: "ctd_sd_ig_only_responsive",
        CtdSdMDExpansion: "ctd_sd_md_expansion",
        HighIntentCtd: "high_intent_ctd",
        HighIntentCtdCtwa: "high_intent_ctd_ctwa",
        AccountConnected: "account_connected",
        StickyMLDestination: "sticky_ml_destination",
        TrafficBusinessWA: "traffic_business_wa",
        TrafficIG: "traffic_ig",
        FallBackPage: "fallback_page",
        NoConnectedIgOrWa: "no_connected_ig_or_wa",
        BizAIAgent: "biz_ai_agent",
        BizAIAgentWhatsApp: "biz_ai_agent_whatsapp",
        CTWADogfood: "ctwa_dogfood",
      }),
      c = n("$InternalEnum").Mirrored([
        "LongTermHoldout",
        "NoConnectedIgOrWa",
        "NoDefaultOrFallbackPage",
        "FallbackPage",
        "BizAIAgent",
        "BizAIAgentWhatsApp",
        "RiskyAdvertiser",
        "EpdAccount",
        "CtmDefaultingOdaxPhase2",
        "HighIntentForCTD",
        "HighIntentForPurchaseOptimizationAdvertiser",
        "CTDSDIGOnlyResponsiveAdvertiser",
        "CTDSDMDExpansionAdvertiser",
        "StickyMLDestination",
        "PagelessAdvertiser",
        "PartnerAppConnector",
        "CTWADogfoodSkipAutoDest",
        "CatchAll",
      ]);
    function d(e) {
      var t = e != null,
        n = t
          ? r("AdCampaignDestination").INSTAGRAM_DIRECT
          : r("AdCampaignDestination").UNDEFINED;
      return { defaultDestination: n, factor: c.PagelessAdvertiser };
    }
    function m(e, t, n, a, i, l, s) {
      if (
        (r("observeRuntimeType")(
          i,
          "AdsMessagesDefaultDestinationUtils.hasWhatsAppHelper.daisyChainWABAFromIG",
        ),
        !e)
      )
        return !1;
      if (t) return !0;
      if (a != null && a.length > 0) {
        var u = a.some(function (e) {
          return o(
            "AdsUnifiedCreationWhatsAppDropdownMultipleNumberUtils",
          ).getIsWhatsAppNumberPlatformTypeCloudAPI(e);
        });
        if (u) {
          if (n === !0 || s === r("AdsAPIObjectives").OUTCOME_ENGAGEMENT)
            return !0;
        } else return !0;
      }
      return !!(
        (a == null || a.length === 0) &&
        l !== !0 &&
        o("ClickToMessageBusinessRuleUtils").eligibleForCTWADaisyChainFromIG(i)
      );
    }
    function p(t, n, a, i, l, s, d, p, _, h) {
      var C = y(t),
        v = o(
          "ClickToMessageCTXMDFeatureGating",
        ).shouldCheckWhatsAppNumberType(),
        S = o("AdsPageUtils").hasWhatsAppBusinessNumber(n, v),
        R = m(C, S, d, p, _, n.has_whatsapp_number, i);
      if (!a && R !== !0) {
        (e || (e = o("ODS"))).bumpEntityKey(
          1967,
          "ctwa",
          "bizai_default_on.waterfall.no_ig_wa_exit",
        );
        var L = r("AdCampaignDestination").MESSENGER;
        return (
          n.is_instagram_account_backed_page === !0 &&
            o("igAccessAdsManagerUtils").isIGAccessParityEnabled() &&
            (L = r("AdCampaignDestination").INSTAGRAM_DIRECT),
          f(u.NoConnectedIgOrWa, l, L, i, n.id),
          { defaultDestination: L, factor: c.NoConnectedIgOrWa }
        );
      }
      if (o("AdsCampaignBizAIUtils").shouldDefaultToMessengerForBizAI(i, n, !0))
        return (
          (e || (e = o("ODS"))).bumpEntityKey(
            1967,
            "ctwa",
            "bizai_default_on.waterfall.messenger_intercepted",
          ),
          f(u.BizAIAgent, l, r("AdCampaignDestination").MESSENGER, i, n.id),
          {
            defaultDestination: r("AdCampaignDestination").MESSENGER,
            factor: c.BizAIAgent,
          }
        );
      if (o("AdsCampaignBizAIUtils").shouldDefaultToWhatsAppForBizAI(i, n, !0))
        return (
          f(
            u.BizAIAgentWhatsApp,
            l,
            r("AdCampaignDestination").WHATSAPP,
            i,
            n.id,
          ),
          {
            defaultDestination: r("AdCampaignDestination").WHATSAPP,
            factor: c.BizAIAgentWhatsApp,
          }
        );
      var E =
          n.ctx_traffic_high_intent_default_messsage_destination_with_mtml_v4,
        k =
          n.ctx_engagement_high_intent_default_messsage_destination_with_mtml_v4,
        I = r("AdsAccountUtils").hasCapability(
          t,
          "CLICK_TO_MESSAGE_RISKY_ADVERTISER",
        );
      if (I) {
        var T = b(!0, !1, a);
        return (
          f(u.RiskyAdvertiser, l, T, i, n.id),
          { defaultDestination: T, factor: c.RiskyAdvertiser }
        );
      }
      var D = o(
        "ClickToMessageAdoptionPerformanceLongTermHoldout",
      ).isAccountInEpdJurisdiction();
      if (D || n.is_messaging_light_switch_enabled === !0) {
        var x = b(!0, !1, a);
        return (
          f(u.EpdAccount, l, x, i, n.id),
          { defaultDestination: x, factor: c.EpdAccount }
        );
      }
      if (
        i === r("AdsAPIObjectives").OUTCOME_ENGAGEMENT &&
        o("CtxDfoEngagementRemovalNoticeUtils").isInPhase1QEUniverse(
          o("CtxDfoEngagementRemovalNoticeUtils").OdaxCtxDfoRemovalQEEntrypoint
            .MESSENGER_SINGLE_DESTINATION_DEFAULTING,
        )
      )
        return (
          f(
            u.CtmDefaultingOdaxPhase2,
            l,
            r("AdCampaignDestination").MESSENGER,
            i,
            n.id,
          ),
          {
            defaultDestination: r("AdCampaignDestination").MESSENGER,
            factor: c.CtmDefaultingOdaxPhase2,
          }
        );
      if (
        R === !0 &&
        o("ClickToMessageCTXMDFeatureGating").shouldSkipAutoDestForCTWADogfood()
      )
        return {
          defaultDestination: r("AdCampaignDestination").WHATSAPP,
          factor: c.CTWADogfoodSkipAutoDest,
        };
      if (
        a &&
        o(
          "CTDAdsOptimizationStoreUtils",
        ).getIsEligibleForCTDSDDefaultingBasedOnPurchases(n)
      )
        return (
          f(
            u.HighIntentCtd,
            l,
            r("AdCampaignDestination").INSTAGRAM_DIRECT,
            i,
            n.id,
          ),
          {
            defaultDestination: r("AdCampaignDestination").INSTAGRAM_DIRECT,
            factor: c.HighIntentForPurchaseOptimizationAdvertiser,
          }
        );
      var P =
        a &&
        o(
          "CTDAdsOptimizationStoreUtils",
        ).getIsEligibleForCTDSDDefaultingMDExpansion(n);
      if (P)
        return (
          f(
            u.CtdSdMDExpansion,
            l,
            r("AdCampaignDestination").INSTAGRAM_DIRECT,
            i,
            n.id,
          ),
          {
            defaultDestination: r("AdCampaignDestination").INSTAGRAM_DIRECT,
            factor: c.CTDSDMDExpansionAdvertiser,
          }
        );
      var N = b(!0, R === !0, a),
        M = null;
      if (
        (i === r("AdsAPIObjectives").LINK_CLICKS &&
        !o(
          "ClickToMessageCTXMDFeatureGating",
        ).enableTrafficObjectiveCatchAllDefaulting()
          ? (M = E)
          : i === r("AdsAPIObjectives").OUTCOME_ENGAGEMENT &&
            h === !0 &&
            $(k, N) &&
            (M = k),
        M != null && M !== r("AdCampaignDestination").UNDEFINED)
      )
        switch ((g(l, M, i, n.id), M)) {
          case r("AdCampaignDestination").INSTAGRAM_DIRECT:
            return {
              defaultDestination: "INSTAGRAM_DIRECT",
              factor: c.StickyMLDestination,
            };
          case r("AdCampaignDestination").WHATSAPP:
            return {
              defaultDestination: "WHATSAPP",
              factor: c.StickyMLDestination,
            };
          case r("AdCampaignDestination").MESSENGER:
            return {
              defaultDestination: "MESSENGER",
              factor: c.StickyMLDestination,
            };
          case r("AdCampaignDestination").MESSAGING_INSTAGRAM_DIRECT_MESSENGER:
            return {
              defaultDestination: "MESSAGING_INSTAGRAM_DIRECT_MESSENGER",
              factor: c.StickyMLDestination,
            };
          case r("AdCampaignDestination").MESSAGING_INSTAGRAM_DIRECT_WHATSAPP:
            return {
              defaultDestination: "MESSAGING_INSTAGRAM_DIRECT_WHATSAPP",
              factor: c.StickyMLDestination,
            };
          case r("AdCampaignDestination").MESSAGING_MESSENGER_WHATSAPP:
            return {
              defaultDestination: "MESSAGING_MESSENGER_WHATSAPP",
              factor: c.StickyMLDestination,
            };
          case r("AdCampaignDestination")
            .MESSAGING_INSTAGRAM_DIRECT_MESSENGER_WHATSAPP:
            return {
              defaultDestination:
                "MESSAGING_INSTAGRAM_DIRECT_MESSENGER_WHATSAPP",
              factor: c.StickyMLDestination,
            };
        }
      return (
        f(u.AccountConnected, l, N, i, n.id),
        { defaultDestination: N, factor: c.CatchAll }
      );
    }
    function _(e, t, n, a, i, l) {
      var s,
        d,
        m,
        p =
          l == null
            ? void 0
            : babelHelpers.extends({}, l, {
                pageID: t == null ? void 0 : t.id,
                objective: a,
                conversionLocation: i != null ? i : l.conversionLocation,
                extraData: babelHelpers.extends({}, l.extraData, {
                  defaulting_factor:
                    (s = e == null ? void 0 : e.valueOf()) != null
                      ? s
                      : "missing",
                  backend_eligibility:
                    (d =
                      t == null ||
                      (m =
                        t.is_eligible_for_ctd_sd_defaulting_ig_only_responsive) ==
                        null
                        ? void 0
                        : m.toString()) != null
                      ? d
                      : "missing",
                  has_ig_account_connected: n.toString(),
                }),
              });
      if (
        (o(
          "CTDSDDefaultingIGOnlyResponsiveFunnelLogger",
        ).logCTDSDDefaultingIGOnlyResponsiveFunnelStep(
          "creation_default_entered",
          p,
        ),
        e !== c.CatchAll && e !== c.StickyMLDestination)
      )
        return (
          o(
            "CTDSDDefaultingIGOnlyResponsiveFunnelLogger",
          ).logCTDSDDefaultingIGOnlyResponsiveFunnelStep(
            "defaulting_factor_blocked",
            p,
          ),
          r("observeRuntimeType")(
            null,
            "AdsMessagesDefaultDestinationUtils.getIGOnlyResponsiveCreationDefault.return",
          )
        );
      if (
        (o(
          "CTDSDDefaultingIGOnlyResponsiveFunnelLogger",
        ).logCTDSDDefaultingIGOnlyResponsiveFunnelStep(
          "defaulting_factor_passed",
          p,
        ),
        t == null)
      )
        return (
          o(
            "CTDSDDefaultingIGOnlyResponsiveFunnelLogger",
          ).logCTDSDDefaultingIGOnlyResponsiveFunnelStep("page_missing", p),
          r("observeRuntimeType")(
            null,
            "AdsMessagesDefaultDestinationUtils.getIGOnlyResponsiveCreationDefault.return",
          )
        );
      if (
        (o(
          "CTDSDDefaultingIGOnlyResponsiveFunnelLogger",
        ).logCTDSDDefaultingIGOnlyResponsiveFunnelStep("page_present", p),
        !n)
      ) {
        var _, g, h;
        return (
          o(
            "CTDSDDefaultingIGOnlyResponsiveFunnelLogger",
          ).logCTDSDDefaultingIGOnlyResponsiveFunnelStep(
            (l == null || (_ = l.extraData) == null
              ? void 0
              : _.ig_connection_loading) === "true"
              ? "ig_connection_pending"
              : (l == null || (g = l.extraData) == null
                    ? void 0
                    : g.ig_connection_error) === "true"
                ? "ig_connection_error"
                : (l == null || (h = l.extraData) == null
                      ? void 0
                      : h.ig_connection_has_value) === "false"
                  ? "ig_connection_missing"
                  : "ig_not_connected",
            p,
          ),
          r("observeRuntimeType")(
            null,
            "AdsMessagesDefaultDestinationUtils.getIGOnlyResponsiveCreationDefault.return",
          )
        );
      }
      return (
        o(
          "CTDSDDefaultingIGOnlyResponsiveFunnelLogger",
        ).logCTDSDDefaultingIGOnlyResponsiveFunnelStep("ig_connected", p),
        o(
          "CTDAdsOptimizationStoreUtils",
        ).getIsEligibleForCTDSDDefaultingIGOnlyResponsive(t, p)
          ? (o(
              "CTDSDDefaultingIGOnlyResponsiveFunnelLogger",
            ).logCTDSDDefaultingIGOnlyResponsiveFunnelStep(
              "sd_default_selected",
              p,
            ),
            f(
              u.CtdSdIGOnlyResponsive,
              i,
              r("AdCampaignDestination").INSTAGRAM_DIRECT,
              a,
              t.id,
            ),
            r("observeRuntimeType")(
              {
                defaultDestination: r("AdCampaignDestination").INSTAGRAM_DIRECT,
                factor: c.CTDSDIGOnlyResponsiveAdvertiser,
              },
              "AdsMessagesDefaultDestinationUtils.getIGOnlyResponsiveCreationDefault.return",
            ))
          : r("observeRuntimeType")(
              null,
              "AdsMessagesDefaultDestinationUtils.getIGOnlyResponsiveCreationDefault.return",
            )
      );
    }
    function f(e, t, n, o, a) {
      var i,
        l =
          ((i = {}),
          (i.campaign_destination_type = n),
          (i.new_value = e),
          (i.old_value = t),
          (i.objective = o),
          (i.page_id = a),
          i);
      r("AdsInterfacesLogger").log({
        eventName: "ctx_default_conversion_location_advertiser_type",
        data: l,
      });
    }
    function g(e, t, n, o) {
      var a;
      r("AdsInterfacesLogger").log({
        eventName: "ctx_default_conversion_location_advertiser_type",
        data:
          ((a = {}),
          (a.campaign_destination_type = t),
          (a.new_value = "mtml_test"),
          (a.old_value = e),
          (a.objective = n),
          (a.page_id = o),
          a),
      });
    }
    function h(e) {
      var t,
        n = new Set(e),
        o = [
          {
            name: "has_wa_biz_number",
            destination: (t = r("AdCampaignDestination")).WHATSAPP,
          },
          { name: "is_igd_mamba", destination: t.INSTAGRAM_DIRECT },
          { name: "is_wacta", destination: t.WHATSAPP },
          { name: "has_ctx_ads_in_past_28_days", destination: t.MESSENGER },
          { name: "is_smcta", destination: t.MESSENGER },
          { name: "has_ig_linked", destination: t.INSTAGRAM_DIRECT },
          { name: "is_responsive_75_on_messenger", destination: t.MESSENGER },
        ],
        a = o.find(function (e) {
          return n.has(e.name);
        });
      return a == null ? void 0 : a.destination;
    }
    function y(e) {
      var t = r("AdsAccountUtils").hasCapability(e, "WHATSAPP_DESTINATION_ADS"),
        n = r("AdsAccountUtils").hasCapability(
          e,
          "CTW_ADS_DISABLED_FOR_AD_ACCOUNT",
        );
      return t && !n;
    }
    function C(e, t) {
      var n;
      if (o("AdsLoadStateUtils_LEGACY").isLoading(t))
        return r("observeRuntimeType")(
          r("LoadObject").loading({ creatorModuleID: i.id }),
          "AdsMessagesDefaultDestinationUtils.pageHasIGAccountConnected.return",
        );
      var a = (n = t.instagram_accounts) == null ? void 0 : n.data[0];
      return (a == null ? void 0 : a.is_published) !== !0
        ? r("observeRuntimeType")(
            r("LoadObject").withValue(!1, { creatorModuleID: i.id }),
            "AdsMessagesDefaultDestinationUtils.pageHasIGAccountConnected.return",
          )
        : r("observeRuntimeType")(
            r("LoadObject").withValue(!0, { creatorModuleID: i.id }),
            "AdsMessagesDefaultDestinationUtils.pageHasIGAccountConnected.return",
          );
    }
    function b(e, t, n) {
      var o;
      return (
        e && t && n
          ? (o = r(
              "AdCampaignDestination",
            ).MESSAGING_INSTAGRAM_DIRECT_MESSENGER_WHATSAPP)
          : e && t
            ? (o = r("AdCampaignDestination").MESSAGING_MESSENGER_WHATSAPP)
            : e && n
              ? (o = r(
                  "AdCampaignDestination",
                ).MESSAGING_INSTAGRAM_DIRECT_MESSENGER)
              : t && n
                ? (o = r(
                    "AdCampaignDestination",
                  ).MESSAGING_INSTAGRAM_DIRECT_WHATSAPP)
                : e
                  ? (o = r("AdCampaignDestination").MESSENGER)
                  : t
                    ? (o = r("AdCampaignDestination").WHATSAPP)
                    : n
                      ? (o = r("AdCampaignDestination").INSTAGRAM_DIRECT)
                      : (r("FBLogger")("unified_creation").warn(
                          "No destinations defaulted. Fall back to Messenger.",
                        ),
                        (o = r("AdCampaignDestination").MESSENGER)),
        o
      );
    }
    function v(e) {
      switch (e) {
        case r("AdCampaignDestination").MESSENGER:
          return { ctd: !1, ctm: !0, ctwa: !1 };
        case r("AdCampaignDestination").WHATSAPP:
          return { ctd: !1, ctm: !1, ctwa: !0 };
        case r("AdCampaignDestination").INSTAGRAM_DIRECT:
          return { ctd: !0, ctm: !1, ctwa: !1 };
        case r("AdCampaignDestination").MESSAGING_MESSENGER_WHATSAPP:
          return { ctd: !1, ctm: !0, ctwa: !0 };
        case r("AdCampaignDestination").MESSAGING_INSTAGRAM_DIRECT_MESSENGER:
          return { ctd: !0, ctm: !0, ctwa: !1 };
        case r("AdCampaignDestination").MESSAGING_INSTAGRAM_DIRECT_WHATSAPP:
          return { ctd: !0, ctm: !1, ctwa: !0 };
        case r("AdCampaignDestination")
          .MESSAGING_INSTAGRAM_DIRECT_MESSENGER_WHATSAPP:
          return { ctd: !0, ctm: !0, ctwa: !0 };
        default:
          return { ctd: !1, ctm: !1, ctwa: !1 };
      }
    }
    function S(e, t, n, o, a, i, l, s, u) {
      (r("FBLogger")("unified_creation").info(
        "Default message destination: %s, in objective: %s, from source: %s",
        t,
        s,
        u,
      ),
        r("ClickToMessageAdsUnifiedDefaultingFalcoEvent").log(function () {
          return {
            ad_account_id: e,
            event: "unified_creation_default_message_destination",
            campaign_group_id: o,
            campaign_id: a,
            page_id: n,
            objective: s,
            extra_data: {
              new_value: t != null ? t : "",
              defaulting_factor: l,
              is_fallback_page: i.toString(),
              source: u,
            },
          };
        }));
    }
    function R() {
      var e = r("AdsInterfacesRouter").get();
      return e.getParams();
    }
    function L() {
      var e = R(),
        t = e.creative_page_id,
        n = e.nav_entry_point;
      return n === "ctx_high_intent_am_upsell"
        ? {
            conversion_location: r("AdsPromotedObjectTypes").MESSENGER,
            default_page_id: t + "",
            source: "ctx_upsell_source",
          }
        : null;
    }
    function E() {
      var e = R(),
        t = e.creative_page_id,
        n = e.nav_entry_point;
      return n === "ctmlg_high_ads_intent_upsell"
        ? {
            conversion_location: r("AdsPromotedObjectTypes").MESSENGER,
            default_page_id: t + "",
            source: "ctmlg_upsell_source",
          }
        : null;
    }
    function k() {
      var e = R(),
        t = e.creative_page_id,
        n = e.nav_entry_point;
      if (
        n === "ad_4_ad_am_landing_entrypoint" ||
        n === "wam_ctwa_feature_setup_am_landing_entrypoint" ||
        n === "wam_ctwa_sidebar_create_ads_entrypoint"
      ) {
        var o =
          n === "wam_ctwa_sidebar_create_ads_entrypoint"
            ? "wam_ctwa_sidebar"
            : "ctwa_ad_upsell_source";
        return {
          conversion_location: r("AdsPromotedObjectTypes").WHATSAPP,
          default_page_id: t != null ? t + "" : "",
          source: o,
        };
      }
      return null;
    }
    function I() {
      var e = R(),
        t = e.creative_page_id,
        n = e.nav_entry_point,
        o = null;
      return (
        n === "ad_4_ad_wtwa_am_landing_entrypoint"
          ? (o = "wtwa_upsell_am_landing")
          : n === "wtwa_wam_upsell_am_landing_entrypoint"
            ? (o = "wtwa_wam_upsell_am_landing")
            : n === "aymt_wtwa_email_upsell_am_landing_entrypoint" &&
              (o = "aymt_wtwa_email_upsell_am_landing"),
        o == null
          ? null
          : {
              conversion_location: r("AdsPromotedObjectTypes").PIXEL,
              default_page_id: t + "",
              source: o,
            }
      );
    }
    function T() {
      var e = R(),
        t = e.creative_page_id,
        n = e.nav_entry_point;
      if (
        n === "wtm_ad4ad_am_landing_entrypoint" ||
        n === "wtx_metrics_ad4ad_wtm_am_landing_entrypoint" ||
        n === "wtm_aymt_coldstart_am_landing_entrypoint" ||
        n === "wtx_create_ad_tofu_wtm_am_landing_entrypoint" ||
        n === "wtx_create_ad_tofu_wtm_no_insight_am_landing_entrypoint"
      ) {
        var o;
        return (
          n === "wtm_ad4ad_am_landing_entrypoint"
            ? (o = "wtm_ad4ad_am_landing")
            : n === "wtx_metrics_ad4ad_wtm_am_landing_entrypoint"
              ? (o = "wtx_metrics_ad4ad_wtm_am_landing")
              : n === "wtx_create_ad_tofu_wtm_am_landing_entrypoint"
                ? (o = "wtx_create_ad_tofu_wtm_am_landing")
                : n ===
                    "wtx_create_ad_tofu_wtm_no_insight_am_landing_entrypoint"
                  ? (o = "wtx_create_ad_tofu_wtm_no_insight_am_landing")
                  : (o = "wtm_aymt_coldstart_am_landing"),
          {
            conversion_location: r("AdsPromotedObjectTypes").PIXEL,
            default_page_id: t + "",
            source: o,
          }
        );
      }
      return null;
    }
    function D(e) {
      return e.find(function (e) {
        var t = e.source;
        return t === "spend";
      });
    }
    function x(e) {
      var t = e.find(function (e) {
        var t = e.source;
        return t === "wa_api_user_source";
      });
      return t || null;
    }
    function $(e, t) {
      return e != null && e !== r("AdCampaignDestination").UNDEFINED && e !== t;
    }
    ((l.DefaultMessageDestinationSource = s),
      (l.DefaultingFactor = c),
      (l.getDefaultMessagingDestinationResultForPagelessAdvertiser = d),
      (l.hasWhatsAppHelper = m),
      (l.getDefaultMessageDestinationResult = p),
      (l.getIGOnlyResponsiveCreationDefault = _),
      (l.getCTXDefaultDestinationFromSource = h),
      (l.pageHasIGAccountConnected = C),
      (l.getDefaultMessageDestination = b),
      (l.getDefaultedDestinationFromAdCampaignDestinationType = v),
      (l.logDefaultMessageDestination = S),
      (l.getDefaultDataFromCTXUpsellSource = L),
      (l.getDefaultDataFromCTXLGUpsellSource = E),
      (l.getDefaultDataFromCTWAAdUpsell = k),
      (l.getDefaultDataFromWTWAAdUpsell = I),
      (l.getDefaultDataFromWTMAAdUpsell = T),
      (l.getDefaultDataFromSpend = D),
      (l.getDefaultDataForWAApiUsersEngagement = x),
      (l.canUseMtmlResult = $));
  },
  98,
);
