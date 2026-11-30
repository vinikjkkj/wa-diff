__d(
  "AdsCFCampaignUtils",
  [
    "AdCampaignDestination",
    "AdsAPICampaignGroupRecordUtils",
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsAdvantageAudienceReducerUtils",
    "AdsBuyingTypes",
    "AdsCFNewCampaignFBID",
    "AdsCFReachFrequencyUtils",
    "AdsCFSavedAudienceUtils",
    "AdsCampaignBudgetPluginResolver",
    "AdsCampaignRecordAccessors",
    "AdsCreationCampaignGroupSetPromotedObjectDataActionFlux",
    "AdsCreationCampaignPromotedObjectProductSetIdUpdatedActionFlux",
    "AdsCreationCampaignSelectByCombinedStoreActionFlux",
    "AdsCreationKpiObjectiveChangeDataActionFlux",
    "AdsCreationSelectExistingCampaignDataActionFlux",
    "AdsCreationSelectExistingCampaignGroupDataActionFlux",
    "AdsCreationSelectNewCampaignActionFlux",
    "AdsDateUtils",
    "AdsExternalCampaignGroupSelectDataActionFlux",
    "AdsExternalCreationImportPredictionDataActionFlux",
    "AdsFacebookAndInstagramLiveCampaignMutators",
    "AdsFrequencyControlCompatibilityUtils",
    "AdsFrequencyControlEditorConstants",
    "AdsFrequencyControlGKUtils",
    "AdsGuidedOnboardingStartCreationDataActionFlux",
    "AdsHECAdvantageAudienceUtils",
    "AdsLeadGenLeadNurturingCLOUtil",
    "AdsMutators",
    "AdsPECreationObjectiveChangeDataActionFlux",
    "AdsPersonaFidelityExperiment",
    "AdsPromotedObjectTypes",
    "AdsTargetingPGDIndividualSettingUtils",
    "AdsUEditorCampaignLiveVideoSectionUtils",
    "AdsUEditorCampaignSelectAppPromotedObjectTypeDataActionFlux",
    "AdsUEditorCampaignSelectMessengerPromotedObjectTypeDataActionFlux",
    "AdsUEditorCampaignSelectOfflinePromotedObjectTypeDataActionFlux",
    "AdsUEditorCampaignSelectPixelPromotedObjectTypeDataActionFlux",
    "AdsUEditorCampaignSetMessengerPromotedObjectTypeDataActionFlux",
    "AdsUEditorCampaignSetOfflineFromPageSetPromotedObjectTypeDataActionFlux",
    "AdsUEditorCampaignSetPageSetFromOfflinePromotedObjectTypeDataActionFlux",
    "AdsUEditorCampaignSetPromotedProductSetIDDataActionFlux",
    "AdsUEditorLiveVideoAdsOptimizedSettingsUtils",
    "AdsUEditorPromotedObjectSetWebsiteOptimizationFieldsDataActionFlux",
    "CtxDfoEngagementRemovalNoticeUtils",
    "DateTime",
    "EngagementUnitificationGating",
    "LiveBoostingFalcoEvent",
    "MAIIOS14CampaignGroupUtils",
    "URIInitDataUtil",
    "adsCFCampaignIsNew",
    "adsCFCampaignIsNewID",
    "adsCampaignIsContinuoslySchedule",
    "adsCampaignIsStartDateEditable",
    "adsPlacementAPISpecReaderConvertCampaignRecordToPlacementSpec",
    "adsPlacementAPISpecReaderIsActiveFacebookPosition",
    "adsPlacementAPISpecReaderIsActivePublisherPlatform",
    "applyMessageMarketingDefaultsCampaignMutator",
    "areAdObjectsMessageMarketingCompatible",
    "enumUtils",
    "gkx",
    "immutable",
    "isStringNullOrEmpty",
    "isTruthy",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = (e = r("immutable")).Set([
        o("AdsUEditorCampaignSetMessengerPromotedObjectTypeDataActionFlux")
          .actionType,
        o("AdsCreationCampaignGroupSetPromotedObjectDataActionFlux").actionType,
        o("AdsCreationCampaignPromotedObjectProductSetIdUpdatedActionFlux")
          .actionType,
        o("AdsUEditorCampaignSetPromotedProductSetIDDataActionFlux").actionType,
        o("AdsCreationSelectExistingCampaignGroupDataActionFlux").actionType,
        o("AdsUEditorCampaignSelectMessengerPromotedObjectTypeDataActionFlux")
          .actionType,
        o("AdsUEditorPromotedObjectSetWebsiteOptimizationFieldsDataActionFlux")
          .actionType,
        o("AdsUEditorCampaignSelectAppPromotedObjectTypeDataActionFlux")
          .actionType,
        o("AdsUEditorCampaignSelectPixelPromotedObjectTypeDataActionFlux")
          .actionType,
        o("AdsUEditorCampaignSelectOfflinePromotedObjectTypeDataActionFlux")
          .actionType,
        o(
          "AdsUEditorCampaignSetOfflineFromPageSetPromotedObjectTypeDataActionFlux",
        ).actionType,
        o(
          "AdsUEditorCampaignSetPageSetFromOfflinePromotedObjectTypeDataActionFlux",
        ).actionType,
      ]),
      u = e.Set([].concat(Array.from(s.values()))),
      c = e.Set([
        o("AdsExternalCampaignGroupSelectDataActionFlux").actionType,
        o("AdsCreationKpiObjectiveChangeDataActionFlux").actionType,
        o("AdsPECreationObjectiveChangeDataActionFlux").actionType,
        r("AdsGuidedOnboardingStartCreationDataActionFlux").actionType,
        o("AdsCreationSelectExistingCampaignGroupDataActionFlux").actionType,
      ]),
      d = c.add(o("AdsCreationSelectNewCampaignActionFlux").actionType),
      m = e.Set([
        o("AdsCreationSelectExistingCampaignDataActionFlux").actionType,
        o("AdsCreationCampaignSelectByCombinedStoreActionFlux").actionType,
      ]),
      p = e.Set(
        [].concat(m.toArray(), [
          o("AdsExternalCreationImportPredictionDataActionFlux").actionType,
          o("AdsCreationSelectNewCampaignActionFlux").actionType,
        ]),
      );
    function _(e) {
      return e.start_time
        ? o("AdsDateUtils").parseISODate(e.start_time)
        : new Date();
    }
    function f(e) {
      var t = o("AdsDateUtils").sanitizeDateTimeFromAPI(e.end_time);
      return t == null || t === "" ? null : o("AdsDateUtils").parseISODate(t);
    }
    function g(e) {
      var t = o(
        "adsPlacementAPISpecReaderConvertCampaignRecordToPlacementSpec",
      ).convertCampaignRecordToPlacementSpec(e);
      return (
        r("adsPlacementAPISpecReaderIsActiveFacebookPosition")(
          t,
          "right_hand_column",
        ) ||
        r("adsPlacementAPISpecReaderIsActiveFacebookPosition")(t, "feed") ||
        r("adsPlacementAPISpecReaderIsActiveFacebookPosition")(
          t,
          "instant_article",
        ) ||
        r("adsPlacementAPISpecReaderIsActivePublisherPlatform")(
          t,
          "instagram",
        ) ||
        r("adsPlacementAPISpecReaderIsActivePublisherPlatform")(t, "messenger")
      );
    }
    function h(e) {
      return r("adsCFCampaignIsNew")(e);
    }
    function y(e) {
      return r("adsCFCampaignIsNewID")(e);
    }
    function C(e) {
      return m.has(e);
    }
    function b(e) {
      return d.has(e);
    }
    function v(e) {
      return p.has(e);
    }
    function S(e) {
      return c.has(e);
    }
    function R(e) {
      return u.has(e);
    }
    function L(e) {
      return s.has(e);
    }
    function E(e, t) {
      var n;
      return ((n = e.promoted_object) != null && n.page_id) || !t
        ? e
        : r("AdsCampaignRecordAccessors").promoted_object.page_id.set(t.id, e);
    }
    var k = function (t, n) {
      return !(
        n === r("AdsBuyingTypes").RESERVED ||
        o(
          "AdsHECAdvantageAudienceUtils",
        ).isCampaignGroupRegulatedAndIneligibleForAdvantageAudience(t)
      );
    };
    function I(e) {
      if (e.optimization_goal === r("AdsAPIOptimizationGoals").QUALITY_LEAD) {
        var t = o("AdsLeadGenLeadNurturingCLOUtil").getDefaultedEventSource(),
          n = t === "meta_source";
        if (
          (h(e)
            ? o(
                "AdsLeadGenLeadNurturingCLOUtil",
              ).markCreateFlowLeadGenPlusDefault(n)
            : n &&
              o(
                "AdsLeadGenLeadNurturingCLOUtil",
              ).logLeadGenPlusMetaSourceDefault([e.id], "create_flow"),
          t != null)
        )
          return e.withMutations(function (e) {
            return (
              r(
                "AdsCampaignRecordAccessors",
              ).promoted_object.lead_ads_form_event_source_type.set(t, e),
              e
            );
          });
      }
      return e;
    }
    function T(e) {
      var t;
      if (
        ((t = e.promoted_object) == null
          ? void 0
          : t.lead_ads_form_event_source_type) === "meta_source"
      ) {
        var n = o("AdsLeadGenLeadNurturingCLOUtil").getDefaultedFollowUpEvent();
        if (n != null)
          return e.withMutations(function (e) {
            return (
              r(
                "AdsCampaignRecordAccessors",
              ).promoted_object.lead_ads_follow_up_event.set(n, e),
              e
            );
          });
      }
      return e;
    }
    function D(e, t, n) {
      return r("gkx")("21293") ||
        o(
          "AdsPersonaFidelityExperiment",
        ).shouldDeferPersonaFidelityAudienceDefault(e.optimization_goal, t)
        ? e
        : o("AdsPersonaFidelityExperiment").isPersonaFidelityTreatment(
              e.optimization_goal,
              t,
            )
          ? o(
              "AdsTargetingPGDIndividualSettingUtils",
            ).initializePersonaFidelityAudience(e)
          : k(t, n)
            ? e.withMutations(function (e) {
                return (
                  r(
                    "AdsCampaignRecordAccessors",
                  ).targeting.targeting_automation.advantage_audience.set(1, e),
                  o(
                    "AdsAdvantageAudienceReducerUtils",
                  ).setTargetingOptimizationFlag(e, 1),
                  e
                );
              })
            : e;
    }
    function x(e, t, n, a) {
      var i,
        l = t;
      if (
        !o(
          "AdsUEditorCampaignLiveVideoSectionUtils",
        ).shouldApplyLVAOptimizedSettingsForCampaign(e, t, a)
      )
        return l;
      var s =
        a == null || (i = a.promoted_object) == null
          ? void 0
          : i.live_video_destination;
      return (
        a != null && s === "FACEBOOK_AND_INSTAGRAM"
          ? (l = o(
              "AdsFacebookAndInstagramLiveCampaignMutators",
            ).updateCampaignCoreFieldsForFacebookAndInstagramLiveDestination(
              a,
              l,
            ))
          : s != null &&
            (l = r(
              "AdsCampaignRecordAccessors",
            ).live_video_ad_campaign_config.live_video_ad_type.set(
              "CURRENT_LIVE",
              l,
            )),
        (l = o(
          "AdsUEditorLiveVideoAdsOptimizedSettingsUtils",
        ).applyLVACampaignSettingsOptimization(
          e,
          l,
          r("isTruthy")(n)
            ? r("AdsCampaignBudgetPluginResolver").resolve({
                objective: n,
                promotedObjectType: r("AdsPromotedObjectTypes").VIDEO,
              })
            : null,
          null,
          r("isTruthy")(a == null ? void 0 : a.lifetime_budget) ||
            r("isTruthy")(a == null ? void 0 : a.daily_budget),
        )),
        r("LiveBoostingFalcoEvent").log(function () {
          var t;
          return {
            event: "optimized_settings_budget_defaulted",
            ui_component: "optimized_settings_guidance",
            surface: "ads_manager",
            extra_data: {
              objective: n != null ? n : "",
              ad_account_id:
                (t = e == null ? void 0 : e.account_id) != null ? t : "",
            },
          };
        }),
        r("LiveBoostingFalcoEvent").log(function () {
          var t;
          return {
            event: "optimized_settings_lifetime_budget_defaulted",
            ui_component: "optimized_settings_guidance",
            surface: "ads_manager",
            extra_data: {
              objective: n != null ? n : "",
              ad_account_id:
                (t = e == null ? void 0 : e.account_id) != null ? t : "",
            },
          };
        }),
        l
      );
    }
    function $(e, t, n) {
      var a;
      if (
        o("URIInitDataUtil").shouldPreserveExplicitDestination(
          o("URIInitDataUtil").getDefaultDestination(),
          o("URIInitDataUtil").getDefaultObjective(),
          n,
        )
      )
        return t;
      var i = e == null ? void 0 : e.ctx_dfo_objective_defaults;
      if (
        i == null ||
        (i == null ? void 0 : i.optimization_goal) == null ||
        (i == null ? void 0 : i.objective) == null ||
        i.objective !== n
      )
        return t;
      var l =
        (a = o("enumUtils").coerceNullable(
          i == null ? void 0 : i.optimization_goal,
          r("AdsAPIOptimizationGoals"),
        )) != null
          ? a
          : r("AdsAPIOptimizationGoals").NONE;
      if (
        l === r("AdsAPIOptimizationGoals").NONE ||
        !o("CtxDfoEngagementRemovalNoticeUtils").shouldPassPhase1QE(
          !1,
          o("CtxDfoEngagementRemovalNoticeUtils").OdaxCtxDfoRemovalQEEntrypoint
            .RECOMMENDATION_PILL_CAMPAIGN_MUTATION_UTIL,
        )
      )
        return t;
      var s = i.page_id;
      if (s != null) {
        var u;
        return o("AdsMutators").chain(
          (u = r("AdsCampaignRecordAccessors")).conversion_locations.set(
            r("AdsPromotedObjectTypes").MESSENGER,
          ),
          u.destination_type.set(r("AdCampaignDestination").MESSENGER),
          u.optimization_goal.set(l),
          u.promoted_object.page_id.set(s),
        )(t);
      }
      return t;
    }
    function P(e, t, n, a, i, l, s) {
      var u,
        c = e;
      i.objective === r("AdsAPIObjectives").OUTCOME_ENGAGEMENT &&
        o("EngagementUnitificationGating").getEULaunch1BudgetExperiment(!1) &&
        r("justknobx")._("5519") &&
        o("AdsAPICampaignGroupRecordUtils").hasBudget_LEGACY(i) &&
        i.budget_strategy !== "CAMPAIGN_FLEX_BUDGET" &&
        (c = o("AdsMutators").chain(
          r("AdsCampaignRecordAccessors").daily_budget.delete,
          r("AdsCampaignRecordAccessors").lifetime_budget.delete,
        )(e));
      var d = c.toJS();
      t === r("AdsBuyingTypes").RESERVED
        ? (d = o("AdsCFReachFrequencyUtils").deleteNonRFFields(d))
        : t === r("AdsBuyingTypes").AUCTION && (d = w(c, n));
      var m = d.name || "";
      ((d = babelHelpers.extends({}, d, { name: m.replace(/\n/g, " ") })),
        a === !0 &&
          (d = babelHelpers.extends({}, d, {
            optimization_goal: r("AdsAPIOptimizationGoals")
              .INCREMENTAL_OFFSITE_CONVERSIONS,
          })));
      var p = h(e);
      if (p) {
        var _ = { id: void 0 };
        d = babelHelpers.extends({}, d, _);
      }
      if (
        ((d = r("MAIIOS14CampaignGroupUtils").maybeUpdateCampaignSpec(i, d, l)),
        p && i.budget_strategy === "CAMPAIGN_FLEX_BUDGET")
      ) {
        var f = s == null ? void 0 : s.toJS(),
          g =
            i.default_lifetime_flex_budget != null &&
            i.default_lifetime_flex_budget !== 0;
        if (f != null && f.campaign_id === i.id) {
          var y = { id: void 0 };
          d = babelHelpers.extends(
            {},
            f,
            {
              daily_budget: g
                ? 0
                : f.daily_budget != null && f.daily_budget !== 0
                  ? d.daily_budget
                  : 0,
              lifetime_budget: g
                ? i.default_lifetime_flex_budget
                : f.lifetime_budget != null && f.lifetime_budget !== 0
                  ? f.lifetime_budget
                  : 0,
              daily_min_spend_target: null,
              partnership_ad_content_list_id: null,
              value_rules_spec: null,
            },
            y,
            { name: d.name },
          );
        } else
          f == null &&
            (d = babelHelpers.extends({}, d, {
              daily_budget: g ? 0 : d.daily_budget,
              lifetime_budget: g ? i.default_lifetime_flex_budget : 0,
            }));
      }
      var C =
        Array.from((u = i.frequency_control_specs) != null ? u : []).length > 0;
      return (
        p &&
          t === r("AdsBuyingTypes").AUCTION &&
          !C &&
          (d = babelHelpers.extends({}, d, {
            frequency_control_specs: N(i.objective, d.optimization_goal),
          })),
        d
      );
    }
    function N(e, t) {
      return o(
        "AdsFrequencyControlCompatibilityUtils",
      ).isCompatibleWithFrequencyControl(e, t)
        ? t === r("AdsAPIOptimizationGoals").REACH &&
          o(
            "AdsFrequencyControlGKUtils",
          ).isAccountEligibleForTargetFrequencyAuctionDefaulting()
          ? [
              o("AdsFrequencyControlEditorConstants")
                .DEFAULT_TARGET_FREQUENCY_CONTROL_SPEC,
            ]
          : [
              o("AdsFrequencyControlEditorConstants")
                .DEFAULT_FREQUENCY_CONTROL_SPEC,
            ]
        : null;
    }
    function M(e, t) {
      return (
        t === void 0 && (t = ""),
        "" + t + r("AdsCFNewCampaignFBID") + "-" + e
      );
    }
    function w(e, t) {
      var n = e.toJS();
      if (r("adsCampaignIsContinuoslySchedule")(e)) {
        var a = { start_time: void 0 };
        n = babelHelpers.extends({}, n, a, { end_time: String(0) });
      } else {
        var i = r("adsCampaignIsStartDateEditable")(
          h(e),
          r("DateTime").fromISOString(n.start_time, t).toDate(),
        );
        if (!i) {
          var l = { start_time: void 0 };
          n = babelHelpers.extends({}, n, l);
        }
        (r("isStringNullOrEmpty")(n.end_time) ||
          r("DateTime").fromISOString(n.end_time, t).toDate() <
            r("DateTime").now(t).toDate()) &&
          (n = babelHelpers.extends({}, n, { end_time: void 0 }));
      }
      return o("AdsCFSavedAudienceUtils").processCampaignObject(n);
    }
    function A(e, t, n, o, a) {
      var i =
        o && r("areAdObjectsMessageMarketingCompatible")(e, t)
          ? r("applyMessageMarketingDefaultsCampaignMutator")(t, n, a)
          : t;
      return i;
    }
    ((l.getStartDate = _),
      (l.getEndDate = f),
      (l.isPageRequired = g),
      (l.isNew = h),
      (l.isNewID = y),
      (l.isExistingCampaignSelectionAction = C),
      (l.isNewCampaignAction = b),
      (l.isChangeCreationModeAction = v),
      (l.shouldRegenerateCampaign = S),
      (l.shouldRegenerateCampaignPricing = R),
      (l.shouldRegenerateCampaignOptimizationGoal = L),
      (l.setPageIDForPromotedObject = E),
      (l.maybeSetCLOEventSource = I),
      (l.maybeSetCLOFollowUpEvent = T),
      (l.maybeApplyAdvantageAudienceCampaignMutations = D),
      (l.maybeApplyLVAOptimizedSettings = x),
      (l.maybeApplyDfoDefaultingCampaignMutations = $),
      (l.processCampaignBeforePosting = P),
      (l.getNewIDWithIndex = M),
      (l.maybeApplyMessageMarketingDefaultSettings = A));
  },
  98,
);
