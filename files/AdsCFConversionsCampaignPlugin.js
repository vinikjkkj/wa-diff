__d(
  "AdsCFConversionsCampaignPlugin",
  [
    "AdCampaignDestination",
    "AdsAPICampaignGroupRecordUtils",
    "AdsAPICampaignRecordUtils",
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsAccountStore",
    "AdsBootloaderUtil",
    "AdsCFCPASBudgetUtils",
    "AdsCFCampaignUtils",
    "AdsCFCriticalDependenciesResolvedActionFlux",
    "AdsCFDefaultCampaignPlugin",
    "AdsCampaignGoalExpressionUtils",
    "AdsCampaignGoalMutationUtils",
    "AdsCampaignGoalNCAAutoOptInLogging",
    "AdsCampaignGroupLVACardUtils",
    "AdsCampaignOptimizationPluginResolver",
    "AdsCampaignRecordAccessors",
    "AdsCreationCampaignGroupsLoadedDataActionFlux",
    "AdsDataAtom",
    "AdsInterfacesLogger",
    "AdsMutators",
    "AdsOptimizationMutationUtils",
    "AdsPCAUnifiedFormatAdSetupUtils",
    "AdsPageStore",
    "AdsPixelServerReceiveDefaultPromotedObjectDataActionFlux",
    "AdsPixelServerReceivePixelStatsByEventDataActionFlux",
    "AdsPixelServerReceivePixelStatsDataActionFlux",
    "AdsPixelServerReceivePixelsDataActionFlux",
    "AdsPlacementEligibilityInfoUtils",
    "AdsPromotedObjectTypes",
    "AdsSelectorUtils",
    "AdsSmartDefaultIncrementalAttributionUtils",
    "AdsSmartDefaultPageUtils",
    "AdsSmartDefaultStore",
    "AdsTargetingAccountControlInfoLoadedActionFlux",
    "AdsTargetingAccountControlInfoUtils",
    "AdsTargetingAsSignalUtils",
    "AdsTargetingPGDIndividualSettingUtils",
    "AdsUECampaignIncrementalAttributionUtils",
    "AdsUEditorCampaignSetTargetingSignalAction",
    "AdsUEditorHostIDs",
    "AdsUEditorMessagingDestinationUtils",
    "AdsValidOptimizationSubEventsLoadedActionFlux",
    "AdsValidOptimizationSubEventsSelector",
    "AdsWebsiteOptimizationUtil",
    "CallOptimizationGoalGating",
    "Promise",
    "WAMOUnknownAgeUtils",
    "adsAdvertiserProfileMessageMarketingActivationStatusBootloadedSelector",
    "adsCFActiveCampaignGroupDefaultProductSetSelector",
    "adsCFActiveCampaignGroupIsPcaUnifiedCollaborativeAdSelector",
    "adsCFCampaignGroupRecordSelector",
    "adsCFGetDefaultPageUIState_HACK",
    "adsCFSelectedObjectiveSelector",
    "adsCampaignMessageMarketingLiquidityDynamicDefaultsBootloadedSelector",
    "adsCreateSelector",
    "adsRegulatedCategoryIsHECRegulatedCategory",
    "adsUEditorActiveCampaignGroupCollaborativeAdsProductSetSelector",
    "gkx",
    "immutable",
    "isTruthy",
    "maybeApplyConversionLocations",
    "promiseAllByKey",
    "promiseDone",
    "requireWeak",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c = o("AdsBootloaderUtil").buildLazyStoreGetter(function (e) {
        return r("requireWeak")("AdsPixelConversionStore", e);
      }),
      d = r("adsCreateSelector")(
        [
          r("adsCFActiveCampaignGroupIsPcaUnifiedCollaborativeAdSelector"),
          r("adsUEditorActiveCampaignGroupCollaborativeAdsProductSetSelector"),
          r("adsCFActiveCampaignGroupDefaultProductSetSelector"),
        ],
        function (t, n, r) {
          return t ? n : r;
        },
        { name: i.id + ".criticalDependenciesLoadedSelector" },
      ),
      m = babelHelpers.extends({}, r("AdsCFDefaultCampaignPlugin"), {
        type: "campaign",
        key: "conversions",
        pivots: { objective: r("AdsAPIObjectives").CONVERSIONS },
        __mergeObjectiveSpecificStaticDefaults: function (t, n) {
          var e,
            a,
            i = r("adsCFCampaignGroupRecordSelector")(),
            l =
              (e =
                (a = i.special_ad_categories) == null
                  ? void 0
                  : a.some(r("adsRegulatedCategoryIsHECRegulatedCategory"))) !=
              null
                ? e
                : !1,
            s = o(
              "AdsCampaignGoalNCAAutoOptInLogging",
            ).isNCAAutoOptInSalesOnlyEnabled(),
            u = o("AdsAPICampaignRecordUtils").isNewCampaign(t);
          if (
            (s &&
              u &&
              o(
                "AdsCampaignGoalNCAAutoOptInLogging",
              ).markCreateFlowNCAAutoOptIn(!1),
            o("AdsCampaignGoalExpressionUtils").shouldUseGoalExpression({
              isHECEnabled: l,
            }))
          ) {
            var c;
            if (
              (r("AdsInterfacesLogger").log({
                eventName: "goal_expression_create_flow_eligible",
                data:
                  ((c = {}),
                  (c.targeting_ui_event_data = JSON.stringify({
                    isHECEnabled: l,
                  })),
                  (c.vital = !0),
                  c),
              }),
              (!s || i.objective === r("AdsAPIObjectives").OUTCOME_SALES) &&
                o("AdsCampaignGoalExpressionUtils").shouldAutoOptInNCAGoal())
            ) {
              s
                ? u &&
                  o(
                    "AdsCampaignGoalNCAAutoOptInLogging",
                  ).markCreateFlowNCAAutoOptIn(!0)
                : r("AdsInterfacesLogger").log({
                    eventName:
                      "goal_expression_nca_auto_opt_in_during_draft_creation",
                    data: { vital: !0 },
                  });
              var d = o("AdsCampaignGoalMutationUtils").ensureCampaignGoal(t),
                m = r("AdsCampaignRecordAccessors").campaign_goal.type.set(
                  2,
                  d,
                ),
                p = o(
                  "AdsCampaignGoalMutationUtils",
                ).applyAutoCADefaultOnTransitionIntoNCA(m, null, 2);
              return o(
                "AdsCampaignGoalExpressionUtils",
              ).isNCAAutoOptInCustomersLabelDefaultEnabled()
                ? o(
                    "AdsCampaignGoalMutationUtils",
                  ).applyCustomersLabelDefaultOnTransitionIntoNCA(p, null, 2)
                : p;
            } else {
              var _ = o("AdsCampaignGoalMutationUtils").ensureCampaignGoal(t),
                f = r("AdsCampaignRecordAccessors").campaign_goal.type.set(
                  0,
                  _,
                );
              return o(
                "AdsCampaignGoalExpressionUtils",
              ).isNCAAutoOptInCustomersLabelDefaultEnabled()
                ? o(
                    "AdsCampaignGoalMutationUtils",
                  ).clearIrrelevantCampaignGoalSubFields(f, 0)
                : f;
            }
          }
          return t;
        },
        criticalDependenciesLoadedSelector: d,
        getAsyncDefaultSpecGenerationActions: function () {
          var e = new Set([
            o("AdsPixelServerReceiveDefaultPromotedObjectDataActionFlux")
              .actionType,
            o("AdsPixelServerReceivePixelStatsByEventDataActionFlux")
              .actionType,
            o("AdsPixelServerReceivePixelStatsDataActionFlux").actionType,
            o("AdsPixelServerReceivePixelsDataActionFlux").actionType,
            o("AdsValidOptimizationSubEventsLoadedActionFlux").actionType,
            r("AdsTargetingAccountControlInfoLoadedActionFlux").actionType,
            o("AdsCreationCampaignGroupsLoadedDataActionFlux").actionType,
          ]);
          return (
            r(
              "adsCFActiveCampaignGroupIsPcaUnifiedCollaborativeAdSelector",
            )() &&
              e.add(
                o("AdsCFCriticalDependenciesResolvedActionFlux").actionType,
              ),
            e
          );
        },
        calculateDependencies: function (t, n) {
          var e,
            a,
            i,
            l,
            s,
            u = c(function (e) {
              return e.getDefaultPromotedObject();
            }, {}),
            d = o("AdsAPICampaignGroupRecordUtils").getBuyingType(n),
            m = Array.from(
              ((e = n == null ? void 0 : n.special_ad_categories) != null
                ? e
                : []
              ).values(),
            ),
            p = r("AdsValidOptimizationSubEventsSelector")(),
            _ = r("AdsAccountStore").getSelectedAccount().getValue(),
            f = r("adsCFSelectedObjectiveSelector")(),
            g = o("AdsSmartDefaultPageUtils").getPageIDForPromotedObject(
              t,
              r("adsCFGetDefaultPageUIState_HACK")(
                (a = o("AdsSmartDefaultPageUtils").getSmartDefaultPageID(
                  _,
                  n,
                  o("AdsCFCampaignUtils").isNew(t),
                )) != null
                  ? a
                  : void 0,
              ),
            ),
            h = null;
          if (r("isTruthy")(g)) {
            var y = r("AdsPageStore").getLoadObject(g).getValue();
            h = o(
              "CallOptimizationGoalGating",
            ).shouldDefaultForCallOptimization(
              _,
              y,
              n.objective,
              r("AdCampaignDestination").MESSENGER,
              [],
            )
              ? r("AdsAPIOptimizationGoals").MEANINGFUL_CALL_ATTEMPT
              : null;
          }
          var C =
              (i = r(
                "adsAdvertiserProfileMessageMarketingActivationStatusBootloadedSelector",
              )().getValue()) != null
                ? i
                : !1,
            b = C
              ? r(
                  "adsCampaignMessageMarketingLiquidityDynamicDefaultsBootloadedSelector",
                )()
              : null,
            v =
              ((l = n.is_autobid) != null ? l : !1) ||
              ((s = t.is_autobid) != null ? s : !1),
            S = r(
              "adsUEditorActiveCampaignGroupCollaborativeAdsProductSetSelector",
            )();
          return babelHelpers.extends(
            { account: _, buyingType: d, collaborativeAdsProductSet: S },
            u,
            {
              validOptimizationSubEventsByObjective: p,
              regulatedCategories: m,
              objective: f,
              defaultPageID: g,
              updatedOptimizationGoal: h,
              isMessageMarketingActivated: C,
              messageMarketingDynamicDefaults: b,
              isAutobid: v,
            },
          );
        },
        mergeDependenciesToCampaign: function (a, l) {
          var t,
            c,
            d = l.account,
            m = l.buyingType,
            p = l.collaborativeAdsProductSet,
            _ = l.customConversionID,
            f = l.customEventType,
            g = l.defaultPageID,
            h = l.isMessageMarketingActivated,
            y = l.messageMarketingDynamicDefaults,
            C = l.pixelID,
            b = l.pixelRule,
            v = l.regulatedCategories,
            S = a,
            R = o("AdsWebsiteOptimizationUtil").getPixelPromotedObjectFields(),
            L = !(
              R.some(function (e) {
                var t = S.promoted_object;
                return t != null && t.get(e);
              }) ||
              ((t = S.promoted_object) == null
                ? void 0
                : t.offline_conversion_data_set_id) != null
            ),
            E = r("adsCFSelectedObjectiveSelector")();
          if (L) {
            var k;
            (u || (u = r("AdsDataAtom"))).waitFor(
              (s || (s = o("AdsSelectorUtils"))).getStoreDispatchTokens([
                r("adsCFSelectedObjectiveSelector"),
                r("AdsAccountStore").getSelectedAccount,
                r("adsCFCampaignGroupRecordSelector"),
              ]),
            );
            var I = o("AdsAPICampaignRecordUtils").getPromotedObjectType(E, S),
              T = r("AdsAccountStore").getSelectedAccount().getValue(),
              D = r("adsCFCampaignGroupRecordSelector")();
            o("AdsPCAUnifiedFormatAdSetupUtils").shouldSetupAdGroupAsPcaUnified(
              D,
            ) && (I = r("AdsPromotedObjectTypes").PIXEL);
            var x = r(
              "AdsCampaignRecordAccessors",
            ).promoted_object.omnichannel_object.get(S);
            if (r("isTruthy")(C) && f != null && x == null) {
              if (
                ((S = o("AdsMutators").chain(
                  r("AdsCampaignRecordAccessors").promoted_object.pixel_id.set(
                    C,
                  ),
                  r(
                    "AdsCampaignRecordAccessors",
                  ).promoted_object.custom_event_type.set(f),
                  function (t) {
                    var a = o(
                        "AdsTargetingAsSignalUtils",
                      ).getPixelIDsAndCapabilityPromises([t]),
                      l = a[0],
                      s = a[1],
                      u = (e || (e = n("Promise"))).all(s);
                    return (
                      r("promiseDone")(
                        r("promiseAllByKey")({ capabilities: u }),
                        function (e) {
                          var n = e.capabilities;
                          r(
                            "AdsUEditorCampaignSetTargetingSignalAction",
                          ).dispatch(
                            {
                              hostID: r("AdsUEditorHostIDs").CREATION,
                              campaignIDs: [t.id],
                              capability: o(
                                "AdsTargetingAsSignalUtils",
                              ).getPixelIDToCapabilitiesMap(l, n),
                            },
                            {
                              line: "460",
                              module: "AdsCFConversionsCampaignPlugin.js",
                              moduleID: i.id,
                            },
                          );
                        },
                      ),
                      t
                    );
                  },
                )(S)),
                r("isTruthy")(b) &&
                  (S = r(
                    "AdsCampaignRecordAccessors",
                  ).promoted_object.pixel_rule.set(b, S)),
                f === "PURCHASE" && I === r("AdsPromotedObjectTypes").PIXEL)
              ) {
                var $,
                  P = !!(($ = S.promoted_object) != null && $.application_id),
                  N = r("AdsCampaignOptimizationPluginResolver").resolve({
                    objective: E,
                    promotedObjectType: I,
                    destinationType: o(
                      "AdsAPICampaignRecordUtils",
                    ).getDestinationType(S),
                  }),
                  M = r("gkx")("7163");
                S = o(
                  "AdsOptimizationMutationUtils",
                ).resetOptimizationRelatedFields(
                  T,
                  S,
                  N,
                  E,
                  babelHelpers.extends(
                    {},
                    M ? { account: T, campaign: S } : null,
                    {
                      campaignGroup: D,
                      hasBackingApplication: P,
                      hasConversionPixelSelected: !0,
                      pixelConversionEvent: f,
                      promotedObjectType: I,
                    },
                  ),
                );
              }
            } else
              r("isTruthy")(_) &&
                (S = r(
                  "AdsCampaignRecordAccessors",
                ).promoted_object.custom_conversion_id.set(_, S));
            o(
              "AdsUEditorMessagingDestinationUtils",
            ).isClickToMessageAdDestination(S.destination_type) &&
              ((k = S.promoted_object) == null ? void 0 : k.page_id) == null &&
              r("gkx")("13548") === !0 &&
              (S = r("AdsCampaignRecordAccessors").promoted_object.page_id.set(
                g,
                S,
              ));
            var w = o(
              "AdsPlacementEligibilityInfoUtils",
            ).buildEligibilityInformationFromCampaignSpec(
              S,
              m,
              T == null ? void 0 : T.capabilities,
              E,
            );
            ((S = o(
              "AdsCFCampaignUtils",
            ).maybeApplyMessageMarketingDefaultSettings(D, S, w, h, y)),
              (S = o(
                "maybeApplyConversionLocations",
              ).maybeApplyConversionLocations(S, I)),
              (S = o("WAMOUnknownAgeUtils").MaybeOptInUserAgeUnknownForCFOnly(
                T == null ? void 0 : T.account_id,
                w,
                S,
              )));
          }
          ((S = o(
            "AdsCFCampaignUtils",
          ).maybeApplyAdvantageAudienceCampaignMutations(S, v, m)),
            (S = o(
              "AdsTargetingAccountControlInfoUtils",
            ).maybeApplyDefaultBusinessConstraints(d, S, v)),
            (S = o(
              "AdsTargetingPGDIndividualSettingUtils",
            ).maybeApplyTargetingAutomationIndividualSetting(d, S, E, v)));
          {
            var A = r("adsCFCampaignGroupRecordSelector")(),
              F = o(
                "AdsUECampaignIncrementalAttributionUtils",
              ).maybeApplyIncrementalAttribution(S, A, E);
            if (F !== S) {
              var O =
                (d == null ? void 0 : d.account_id) != null
                  ? r("AdsSmartDefaultStore").getAttributionModelDefault(
                      d.account_id,
                    )
                  : null;
              o(
                "AdsSmartDefaultIncrementalAttributionUtils",
              ).shouldDefaultNewCampaignToIncrementalAttribution(O) && (S = F);
            }
          }
          var B = r("adsCFCampaignGroupRecordSelector")();
          if (
            ((S = o(
              "AdsCFCampaignUtils",
            ).maybeApplyDfoDefaultingCampaignMutations(d, S, E)),
            B.is_full_funnel === !0)
          ) {
            var W;
            return (
              (S = o("AdsMutators").chain(
                (W = r("AdsCampaignRecordAccessors")).daily_budget.set(null),
                W.billing_event.set(o("immutable").fromJS("IMPRESSIONS")),
                W.conversion_locations.set(r("AdsPromotedObjectTypes").PIXEL),
                W.optimization_goal.set(
                  r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS,
                ),
                W.promoted_object.set(null),
                W.frequency_control_specs.set(null),
                W.destination_type.set(null),
              )(S)),
              S
            );
          }
          (o(
            "AdsCampaignGroupLVACardUtils",
          ).isEligibleForCampaignGroupLVACard() &&
            (S = o("AdsCFCampaignUtils").maybeApplyLVAOptimizedSettings(
              d,
              S,
              E,
              B,
            )),
            (S = o("AdsCFCPASBudgetUtils").maybeApplyCPASBudgetDefaults(
              d,
              S,
              B,
            )));
          var q = p == null ? void 0 : p.getValue();
          return (
            q != null &&
              ((c = S.promoted_object) == null ? void 0 : c.product_set_id) ==
                null &&
              (S = r(
                "AdsCampaignRecordAccessors",
              ).promoted_object.product_set_id.set(q.id, S)),
            S
          );
        },
      }),
      p = m;
    l.default = p;
  },
  98,
);
