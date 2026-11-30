__d(
  "AdsReachFrequencyFlowStore",
  [
    "invariant",
    "AdsAPICampaignGroupRecordUtils",
    "AdsAPICampaignRecord",
    "AdsAPIDevicePlatform",
    "AdsAPIObjectives",
    "AdsAccountStore",
    "AdsAppUtils",
    "AdsBuyingTypes",
    "AdsCampaignDraftFragmentStore",
    "AdsCampaignGroupBlockSetBuyingTypeDataActionFlux",
    "AdsCreateCompletedActionFlux",
    "AdsCreationBuyingTypeChangeDataActionFlux",
    "AdsCreationExistingPagePostSetPageIdDataAction",
    "AdsCreationKpiObjectiveChangeDataActionFlux",
    "AdsCreationRfInitNewDataActionFlux",
    "AdsDataAtom",
    "AdsDeliveryActionType",
    "AdsDeliveryViewStateSelectReachFrequencyOptionDataActionFlux",
    "AdsDraftDraftPublishDataActionFlux",
    "AdsEditingCampaignEditorContext",
    "AdsEditingLiveCampaignEditorContext",
    "AdsGeoLocationMetaInfoDataSource",
    "AdsInstagramAccountActionSources",
    "AdsInstagramAccountPageCreatePageBackedSuccessDataActionFlux",
    "AdsInstagramUserIdMigrationUtils",
    "AdsInterfacesLogger",
    "AdsLoadStateUtils_LEGACY",
    "AdsOrderStatus",
    "AdsPECreateCloseCreateFlowActionFlux",
    "AdsPECreateStartQuickCreateActionFlux",
    "AdsPixelConversionStore",
    "AdsPlacementAPISpecReaderUtils",
    "AdsPlacementActions",
    "AdsPlacementUtils",
    "AdsPlannerChangeMetricDataActionFlux",
    "AdsPlannerConstants",
    "AdsPlannerPlanTypeUtils",
    "AdsPlannerSkipPlanCreationInterpolate",
    "AdsPredictionObjectStore",
    "AdsPredictionProvider",
    "AdsRFCustomDefaultCreationUtils",
    "AdsReachFrequencyAdAccountStoreUtils",
    "AdsReachFrequencyConfig",
    "AdsReachFrequencyConstants",
    "AdsReachFrequencyDestinationUtils",
    "AdsReachFrequencyEnvironment",
    "AdsReachFrequencyErrorValidators",
    "AdsReachFrequencyFlowActions",
    "AdsReachFrequencyFlowChangeDateStartActionFlux",
    "AdsReachFrequencyFlowChangeDateStopActionFlux",
    "AdsReachFrequencyFlowChangeDayPartingScheduleActionFlux",
    "AdsReachFrequencyFlowChangeFrequencyCapActionFlux",
    "AdsReachFrequencyFlowChangeGraphMetricsInputFieldActionFlux",
    "AdsReachFrequencyFlowChangeInstagramDestinationActionFlux",
    "AdsReachFrequencyFlowChangeIsBalancedFrequencyActionFlux",
    "AdsReachFrequencyFlowChangeIsEditingActionFlux",
    "AdsReachFrequencyFlowChangeIsEditingAudienceActionFlux",
    "AdsReachFrequencyFlowChangeIsHigherAverageFrequencyActionFlux",
    "AdsReachFrequencyFlowChangeRefreshedAudienceActionFlux",
    "AdsReachFrequencyFlowChangeResetPeriodActionFlux",
    "AdsReachFrequencyFlowChangeSavedAudienceAction",
    "AdsReachFrequencyFlowChangeSavedAudienceActionFlux",
    "AdsReachFrequencyFlowChangeTargetFrequencyActionFlux",
    "AdsReachFrequencyFlowChangeTargetFrequencyResetPeriodActionFlux",
    "AdsReachFrequencyFlowChangeTargetingAction",
    "AdsReachFrequencyFlowChangeTargetingActionFlux",
    "AdsReachFrequencyFlowCreateNewSavedAudienceActionFlux",
    "AdsReachFrequencyFlowDisableAudienceDoneButtonActionFlux",
    "AdsReachFrequencyFlowGetPredictionSuccessActionFlux",
    "AdsReachFrequencyFlowGetReservationSuccessActionFlux",
    "AdsReachFrequencyFlowImportPredictionActionFlux",
    "AdsReachFrequencyFlowInitExistingActionFlux",
    "AdsReachFrequencyFlowInitNewActionFlux",
    "AdsReachFrequencyFlowLogSavedAudienceCreateErrorAction",
    "AdsReachFrequencyFlowRemoveErrorsActionFlux",
    "AdsReachFrequencyFlowReservationCompletedActionFlux",
    "AdsReachFrequencyFlowResetCampaignTargetingActionFlux",
    "AdsReachFrequencyFlowRunInitialPredictionAction",
    "AdsReachFrequencyFlowRunInitialPredictionActionFlux",
    "AdsReachFrequencyFlowSetErrorsActionFlux",
    "AdsReachFrequencyFlowSetPredictionPendingActionFlux",
    "AdsReachFrequencyFlowSetReservationPendingActionFlux",
    "AdsReachFrequencyFlowSetSelectedTierActionFlux",
    "AdsReachFrequencyFlowUpdateReachCurveSelectionActionFlux",
    "AdsReachFrequencyFrequencyConstants",
    "AdsReachFrequencyGKUtils",
    "AdsReachFrequencyGraphUtils",
    "AdsReachFrequencyHandlePredictionFailureActionFlux",
    "AdsReachFrequencyHelper",
    "AdsReachFrequencyInitRFFlowStoreActionFlux",
    "AdsReachFrequencyIsReelsTrendingAdsEnabledToggleActionFlux",
    "AdsReachFrequencyLiftStudyScheduleUtils",
    "AdsReachFrequencyMetricClickDataActionFlux",
    "AdsReachFrequencyMetricDoneEditingDataActionFlux",
    "AdsReachFrequencyMetricUtils",
    "AdsReachFrequencyOptimization",
    "AdsReachFrequencyOptimizationEvents",
    "AdsReachFrequencyOptimizationGoalHelper",
    "AdsReachFrequencyPlacementUtils",
    "AdsReachFrequencyPredictionManager",
    "AdsReachFrequencyRfCampaignTypeChangeActionFlux",
    "AdsReachFrequencySelectTrendingTopicsAction",
    "AdsReachFrequencySelectTrendingTopicsActionFlux",
    "AdsReachFrequencyTargetFrequencyUtils",
    "AdsReachFrequencyTuneSavedAudienceActionFlux",
    "AdsReachFrequencyUtils",
    "AdsReachFrequencyValidation",
    "AdsReelsTrendingAdsConstants",
    "AdsReelsTrendingAdsUtils",
    "AdsRegulatedCategory",
    "AdsRegulatedCategoryValidationClientUtils",
    "AdsReservationToggleReviewReserveDialogAction",
    "AdsRevertAdObjectsDataActionFlux",
    "AdsSavedAudienceProvider",
    "AdsTargetingSavedAudienceDataLoader",
    "AdsThruPlayDurationUtils",
    "AdsTuneTargetingClient",
    "AdsUEditorCampaignGroupSelectors",
    "AdsUEditorCampaignGroupSetRFObjectiveActionFlux",
    "AdsUEditorCampaignPlacementResetActionFlux",
    "AdsUEditorCampaignPlacementSetFromAPISpecAction",
    "AdsUEditorCampaignRFChangeDestinationAction",
    "AdsUEditorCampaignRFChangeDestinationActionFlux",
    "AdsUEditorCampaignReachFrequencyFlowChangeAdFormatsCheckboxActionFlux",
    "AdsUEditorCampaignReachFrequencyFlowSetOptimizationGoalAction",
    "AdsUEditorCampaignReachFrequencyFlowSetOptimizationGoalActionFlux",
    "AdsUEditorCampaignSelectAppPromotedObjectTypeDataActionFlux",
    "AdsUEditorCampaignSelectOfflinePromotedObjectTypeDataActionFlux",
    "AdsUEditorCampaignSelectPixelPromotedObjectTypeDataActionFlux",
    "AdsUEditorCampaignSelectWebsitePromotedObjectTypeDataActionFlux",
    "AdsUEditorCampaignSelectWhatsAppPromotedObjectTypeDataActionFlux",
    "AdsUEditorCampaignSetWhatsAppPromotedObjectTypeDataActionFlux",
    "AdsUEditorHostIDs",
    "AdsUEditorSelectors",
    "DateConsts",
    "DateTime",
    "FBLogger",
    "ReachFrequencyBalancedFrequencySitevarConfig.experimental",
    "ReachFrequencyPredictionModes",
    "TypedFluxStore",
    "ads-objectives",
    "adsCreateStoreSelector",
    "adsCreateStoreThunkSelector",
    "adsGetUniformValueSelector",
    "adsMgmtCampaignGroupSelectedIdsSelector",
    "adsMgmtCampaignSelectedIdsSelector",
    "adsPlannerLoadDefaultDestinationID",
    "adsReachFrequencyAdFormatsGetDefaultAdFormats",
    "adsReachFrequencyAdFormatsGetStoryEventTypeFromAdFormats",
    "adsReachFrequencyAdFormatsGetTypeCheckboxUpdatedAdFormats",
    "adsReachFrequencyStateGetAdFormats",
    "adsReachFrequencyStateGetCampaignLength",
    "adsReachFrequencyStateGetCapabilities",
    "adsReachFrequencyStateGetCountry",
    "adsReachFrequencyStateGetEvent",
    "adsReachFrequencyStateGetHasInstagramPlacement",
    "adsReachFrequencyStateGetHasInstagramPlacementOnly",
    "adsReachFrequencyStateGetInputField",
    "adsReachFrequencyStateGetInterpolatedReach",
    "adsReachFrequencyStateGetLiftStudySchedules",
    "adsReachFrequencyStateGetMinimumReach",
    "adsReachFrequencyStateGetMrcVideoViewGrayOutReason",
    "adsReachFrequencyStateGetObjective",
    "adsReachFrequencyStateGetOptimizationGoal",
    "adsReachFrequencyStateGetPlacementEligibilityInfoFromState",
    "adsReachFrequencyStateGetTimezoneID",
    "adsReachFrequencyStateHasInitialPredictionRun",
    "adsReachFrequencyStateIsPredictionStale",
    "adsReachFrequencyStateIsResetPeriodValid",
    "adsReachFrequencyStateMergeTargetingFromState",
    "adsRegulatedCategoryIsRegulatedCategory",
    "adsReservationAdFrictionExperimentsGKUtils",
    "adsStorePromiseAsyncGetForSyncStore",
    "adsUEditorSelectedCampaignIDsSelector",
    "adsUEditorSelectedCampaignPlainObjectsSelector",
    "areEqual",
    "estimateTargetingStats",
    "first",
    "firstx",
    "getAdsReachFrequencyError",
    "getByPath",
    "getReservationAdAccountExclusionsIfGkEnabled",
    "gkx",
    "isValidTargetingSpec",
    "justknobx",
    "logReachFrequencyData",
    "nullthrows",
    "observeRuntimeType",
    "promiseDone",
    "setTimeout",
    "vulture",
    "whitelistObjectKeys",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c = "CREATION_SCREEN_AUDIENCE_PLACEHOLDER",
      d = "0",
      m = r("AdsPredictionProvider").toFluxStore(),
      p = r("AdsSavedAudienceProvider").toFluxStore(),
      _ = 7,
      f = 2,
      g = 7,
      h = 2,
      y = 0,
      C = {},
      b = null,
      v = [
        o("AdsPlannerChangeMetricDataActionFlux").actionType,
        o("AdsReachFrequencyFlowUpdateReachCurveSelectionActionFlux")
          .actionType,
        o("AdsReachFrequencyMetricDoneEditingDataActionFlux").actionType,
      ],
      S = o("AdsUEditorCampaignGroupSelectors").campaignGroups.some(
        o("AdsAPICampaignGroupRecordUtils").isReachFrequency,
      ),
      R = o("AdsUEditorCampaignGroupSelectors").campaignGroups.every(
        o("AdsAPICampaignGroupRecordUtils").getIsODAXCampaignGroup,
      ),
      L = r("adsGetUniformValueSelector")(
        o("AdsUEditorSelectors").campaign.bulkByAccessorToJS(function (e) {
          return e.start_time;
        }),
        null,
      ),
      E = r("adsGetUniformValueSelector")(
        o("AdsUEditorSelectors").campaign.bulkByAccessorToJS(function (e) {
          return e.end_time;
        }),
        null,
      ),
      k = (function (t) {
        function n() {
          var n;
          return (
            (n = t.call(this, e || (e = r("AdsDataAtom"))) || this),
            (n.$AdsReachFrequencyFlowStore$p_5 = new Map()),
            (n.getIsCreateFlowSelector = r("adsCreateStoreSelector")(
              [n],
              function () {
                return n.isCreateFlow();
              },
              { name: i.id },
            )),
            (n.getStateSelector = r("adsCreateStoreThunkSelector")(
              n,
              function (e) {
                return n.getState(e);
              },
            )),
            (n.getCurrentState_DO_NOT_USE = r("adsCreateStoreSelector")(
              [n],
              function () {
                return b ? n.getState(b) : {};
              },
              { name: i.id },
            )),
            (n.$AdsReachFrequencyFlowStore$p_2 = !1),
            (n.$AdsReachFrequencyFlowStore$p_3 = !1),
            (n.$AdsReachFrequencyFlowStore$p_4 = null),
            (n.$AdsReachFrequencyFlowStore$p_1 = new Map()),
            n
          );
        }
        babelHelpers.inheritsLoose(n, t);
        var a = n.prototype;
        return (
          (a.$AdsReachFrequencyFlowStore$p_6 = function (
            n,
            a,
            l,
            s,
            u,
            c,
            m,
            p,
            _,
            f,
            g,
            h,
            y,
            C,
            v,
            S,
          ) {
            (f === void 0 && (f = !1), S === void 0 && (S = !1), (b = l));
            var t = s.objective_name,
              R = {},
              L = this.$AdsReachFrequencyFlowStore$p_7(s),
              E =
                L === "reach"
                  ? r("adsReachFrequencyStateGetInterpolatedReach")(s)
                  : s.external_budget;
            if (
              ((R = babelHelpers.extends(
                {},
                R,
                {
                  accountID: n.account_id,
                  accountInfo: n,
                  campaignGroupID: a,
                  disabledReason: h,
                  disabledCause: C,
                  hasExistingInitialized: f,
                  inputValue: E,
                  isEditDisabled: g,
                  isEditMode: !1,
                  isHigherAverageFrequency: !1,
                  isHp1: S,
                  isMidCampaignEdit: p,
                  isShown: !0,
                  objective: t,
                  selectedGraphMetricsInputField: L,
                  lastInputField: L,
                },
                o("AdsReachFrequencyHelper").getStateFromPrediction(
                  s,
                  n,
                  c,
                  _,
                  y === !0,
                ),
              )),
              L === "reach" &&
                (R.objectiveType = o(
                  "AdsReachFrequencyConstants",
                ).ObjectiveTypes.REACH),
              o(
                "AdsReachFrequencyHelper",
              ).getIsVideoViews15SecondsOr2SecondsBuying(s))
            ) {
              var k = o(
                "AdsReachFrequencyMetricUtils",
              ).getAdjustedBudgetReachCurvePoint(R);
              R.reachValue = k.reach;
            }
            s.deal_id !== d && (R.dealID = s.deal_id);
            var I = o(
              "AdsReelsTrendingAdsUtils",
            ).getIsReelsTrendingAdsFromPrediction(s);
            if (
              (!I && v && v.length > 0 && (R.liftStudySchedules = v),
              c === "planner")
            )
              R = babelHelpers.extends({}, R, {
                plannerPlanID: m,
                link: s.object_store_url || "",
                prediction: s,
              });
            else if (r("AdsAppUtils").isAppObjective(t)) {
              var T,
                D =
                  u == null || (T = u.promoted_object) == null
                    ? void 0
                    : T.object_store_url;
              R = babelHelpers.extends({}, R, { link: D });
            } else
              (e || (e = r("AdsDataAtom"))).addPostDispatchCallback(
                function () {
                  r("AdsCreationExistingPagePostSetPageIdDataAction").dispatch(
                    { pageID: s.destination_id },
                    {
                      line: "476",
                      module: "AdsReachFrequencyFlowStore.js",
                      moduleID: i.id,
                    },
                  );
                },
              );
            (this.updateFieldsForID(l, R), this.notify());
          }),
          (a.$AdsReachFrequencyFlowStore$p_8 = function () {
            return r("AdsReachFrequencyEnvironment").isPlanner()
              ? null
              : "budget";
          }),
          (a.$AdsReachFrequencyFlowStore$p_7 = function (t) {
            return !r("AdsReachFrequencyEnvironment").isPlanner() &&
              o("AdsReelsTrendingAdsUtils").getIsReelsTrendingAdsFromPrediction(
                t,
              ) &&
              t.plan_name != null &&
              t.prediction_mode ===
                r("ReachFrequencyPredictionModes").REACH.value
              ? "reach"
              : this.$AdsReachFrequencyFlowStore$p_8();
          }),
          (a.$AdsReachFrequencyFlowStore$p_9 = function (
            n,
            a,
            l,
            s,
            u,
            d,
            m,
            p,
            _,
            f,
            g,
            h,
            y,
            C,
            v,
            S,
            R,
            L,
            E,
            k,
            I,
          ) {
            var t = this;
            (S === void 0 && (S = !0),
              R === void 0 && (R = !1),
              L === void 0 && (L = !1),
              E === void 0 && (E = !1),
              s === c && this.hasState(s) && h && this.clearStateByID(s),
              (b = s));
            var T = {},
              D = this.$AdsReachFrequencyFlowStore$p_8(),
              x = this.getState(c),
              $ = h && s !== c && this.hasState(c),
              P =
                g.interpolateMode === "interpolate" &&
                g.planType &&
                o("AdsPlannerPlanTypeUtils").getIsPlanTypeBasedOnIO(g.planType);
            ((T = babelHelpers.extends({}, T, {
              accountID:
                $ && !P
                  ? r("getByPath")(x, ["accountInfo", "account_id"])
                  : n.account_id,
              accountInfo: $ && !P ? r("getByPath")(x, ["accountInfo"]) : n,
              buyingType: y,
              campaignGroupID: l,
              isEditMode: !1,
              isHigherAverageFrequency: !1,
              isShown: !0,
              objective: u,
              selectedGraphMetricsInputField: D,
              lastInputField: D,
            })),
              L &&
                (T.trending_topics_spec = babelHelpers.extends(
                  {},
                  o("AdsReelsTrendingAdsConstants")
                    .TRENDING_TOPICS_SPEC_DEFAULT,
                )),
              E &&
                (T.meta_moment_maker_spec = { saturation_mode: "STANDARD" }));
            var N = g || r("AdsPlannerSkipPlanCreationInterpolate");
            (N.interpolateMode === "interpolate" &&
              N.planType &&
              (T.planType = N.planType),
              !L && k != null && k.length > 0 && (T.liftStudySchedules = k));
            var M = o("AdsReachFrequencyHelper").getStateInitial(
                n,
                u,
                T.planType || null,
                v,
                L,
                k,
              ),
              w = M.initialState;
            if (((T = babelHelpers.extends({}, T, w)), I === !0)) {
              T.isHp1 = !0;
              var A = r(
                "adsReachFrequencyStateGetPlacementEligibilityInfoFromState",
              )(T);
              T.placement = r("AdsPlacementUtils").getDefaultCampaignPlacement(
                A,
                A.spec,
              );
            }
            if (d === "planner") {
              var F = r("AdsPlannerConstants").DEFAULT_VERSION_NAME,
                O = _;
              if (f) {
                var B = new Set(
                  f.map(function (e) {
                    return t.getState(e).name;
                  }),
                );
                if (
                  (B.has(F) &&
                    (F = o("AdsReachFrequencyUtils").getValidNameForDuplication(
                      Array.from(B),
                      F,
                    )),
                  f.length !== 0)
                ) {
                  var W = this.getState(r("firstx")(f));
                  o("AdsPlannerPlanTypeUtils").getIsPlanTypeBasedOnIO(
                    W.planType,
                  ) && (T.event = W.event);
                }
              }
              if (
                ($ &&
                  (r("adsReachFrequencyStateMergeTargetingFromState")(
                    T,
                    this.getState(c),
                  ),
                  (T.holdoutPercentage = x.holdoutPercentage),
                  (O =
                    N.interpolateMode === "interpolate" &&
                    N.planType &&
                    o(
                      "AdsPlannerPlanTypeUtils",
                    ).getShouldDisableInstagramAccount(N.planType)
                      ? null
                      : x.instagramDestinationID),
                  this.clearStateByID(c)),
                N.interpolateMode === "interpolate" &&
                  N.planType &&
                  o(
                    "AdsPlannerPlanTypeUtils",
                  ).getDoesPlanSupportContentPackaging(N.planType))
              ) {
                var q = x.publisherTier ? x.publisherTier : "PREMIUM";
                T = babelHelpers.extends({}, T, { publisherTier: q });
              }
              T = babelHelpers.extends({}, T, {
                dealID: C,
                destinationID: p,
                instagramDestinationID: O,
                name: F,
                plannerPlanID: m,
              });
            }
            if (
              (p && (T = babelHelpers.extends({}, T, { destinationID: p })),
              this.updateFieldsForID(s, T),
              this.notify(),
              d !== "planner")
            ) {
              var U = this.getState(s);
              if (
                !U.destinationID ||
                a ===
                  o("AdsUEditorCampaignGroupSetRFObjectiveActionFlux")
                    .actionType
              )
                this.$AdsReachFrequencyFlowStore$p_10(
                  n,
                  s,
                  u,
                  U.event,
                  !0,
                  a,
                  N,
                  R,
                );
              else if (
                o("AdsReachFrequencyDestinationUtils").isDestinationPage(u)
              ) {
                var V = this.selectInstagramAccount(n, s, u, U.destinationID);
                V || this.$AdsReachFrequencyFlowStore$p_11(s, a, N);
              } else this.$AdsReachFrequencyFlowStore$p_11(s, a, N);
              if (o("AdsReachFrequencyUtils").isODAXObjective(u)) {
                var H = r(
                  "AdsReachFrequencyOptimizationGoalHelper",
                ).getDefaultOptimizationGoal(u);
                H != null &&
                  (e || (e = r("AdsDataAtom"))).addPostDispatchCallback(
                    function () {
                      r(
                        "AdsUEditorCampaignReachFrequencyFlowSetOptimizationGoalAction",
                      ).dispatch(
                        {
                          campaignIDs: [s],
                          hostID: r("AdsUEditorHostIDs").EDITING,
                          objective: u,
                          optimizationGoal: H,
                        },
                        {
                          line: "776",
                          module: "AdsReachFrequencyFlowStore.js",
                          moduleID: i.id,
                        },
                      );
                    },
                  );
              }
            }
          }),
          (a.$AdsReachFrequencyFlowStore$p_12 = function (t) {
            (this.$AdsReachFrequencyFlowStore$p_13(t, {
              campaignSchedule: null,
            }),
              this.validateDates(t.campaignID),
              this.$AdsReachFrequencyFlowStore$p_14(t.campaignID));
          }),
          (a.$AdsReachFrequencyFlowStore$p_15 = function (t) {
            (this.$AdsReachFrequencyFlowStore$p_13(t, { startDate: null }),
              this.$AdsReachFrequencyFlowStore$p_14(t.campaignID),
              this.validateDates(t.campaignID),
              this.$AdsReachFrequencyFlowStore$p_16(t.campaignID),
              this.$AdsReachFrequencyFlowStore$p_17(t.campaignID),
              this.setResetPeriodErrors(t.campaignID, !1),
              this.setFrequencyCapErrors(t.campaignID, !1));
          }),
          (a.$AdsReachFrequencyFlowStore$p_18 = function (t) {
            (this.$AdsReachFrequencyFlowStore$p_13(t, { endDate: null }),
              this.$AdsReachFrequencyFlowStore$p_14(t.campaignID),
              this.validateDates(t.campaignID),
              this.$AdsReachFrequencyFlowStore$p_16(t.campaignID),
              this.$AdsReachFrequencyFlowStore$p_17(t.campaignID),
              this.setResetPeriodErrors(t.campaignID, !1),
              this.setFrequencyCapErrors(t.campaignID, !1),
              this.emit(
                o("AdsReachFrequencyConstants").EventEmitterTypes.DATE_CHANGED,
              ));
          }),
          (a.$AdsReachFrequencyFlowStore$p_19 = function (t, n) {
            var e = this.getState(t).targeting;
            (this.updateFieldsForID(t, { targeting: n }),
              (u || (u = r("areEqual")))(e, n) ||
                this.$AdsReachFrequencyFlowStore$p_20(t));
          }),
          (a.$AdsReachFrequencyFlowStore$p_20 = function (t) {
            var e = this.$AdsReachFrequencyFlowStore$p_21(t);
            e &&
              (this.validateDates(t),
              this.updateFieldsForID(t, {
                changedTargeting: !0,
                refreshedAudience: !1,
              }),
              o(
                "AdsReachFrequencyAdAccountStoreUtils",
              ).isAccountDisabledForAutoPrediction() &&
                (this.resetPrediction(t),
                this.removeErrors(t, [
                  o("AdsReachFrequencyConstants").ReachFrequencyErrorCodes
                    .RESERVATION_BACKEND_FAILED,
                ])),
              this.notify());
          }),
          (a.$AdsReachFrequencyFlowStore$p_22 = function (t, n, a, i, l) {
            var e = this.getState(t);
            this.updateFieldsForID(t, {
              inputValue: a,
              selectedGraphMetricsInputField: n,
              lastInputField: n,
            });
            var s = o("AdsReachFrequencyMetricUtils").getClampMetricValue(
                e,
                n,
                a,
                i,
              ),
              u = {
                budgetValue: s.budget,
                reachValue: s.reach,
                impression: s.impression,
                lastBudgetValue: e.budgetValue,
                lastReachValue: e.reachValue,
                objectiveType:
                  n === "budget"
                    ? o("AdsReachFrequencyConstants").ObjectiveTypes.BUDGET
                    : o("AdsReachFrequencyConstants").ObjectiveTypes.REACH,
              };
            (this.updateFieldsForID(t, u),
              this.$AdsReachFrequencyFlowStore$p_14(t),
              l &&
                r("AdsReachFrequencyPredictionManager").predict(
                  t,
                  "CHANGE_METRIC",
                  r("AdsPlannerConstants").LAST_POINT_INTERPOLATE,
                ));
          }),
          (a.$AdsReachFrequencyFlowStore$p_23 = function (t) {
            (this.$AdsReachFrequencyFlowStore$p_12(t),
              this.$AdsReachFrequencyFlowStore$p_24(t.campaignID, t.type),
              this.notify());
          }),
          (a.$AdsReachFrequencyFlowStore$p_24 = function (t, n, a) {
            a === void 0 &&
              (a = r("AdsPlannerConstants").LAST_POINT_INTERPOLATE);
            var e = this.getState(t),
              i = r("adsReachFrequencyStateHasInitialPredictionRun")(e);
            if (
              i &&
              o(
                "AdsReachFrequencyAdAccountStoreUtils",
              ).isAccountDisabledForAutoPrediction()
            ) {
              this.updateFieldsForID(t, {
                isEditingPlacement: !0,
                changedTargeting: !1,
              });
              var l =
                n === "RF_BALANCE_OPTIONS" || n === "RF_BALANCE_OPTIONS_CUSTOM";
              (!l || r("justknobx")._("2056")) &&
                (this.resetPrediction(t),
                this.removeErrors(t, [
                  o("AdsReachFrequencyConstants").ReachFrequencyErrorCodes
                    .RESERVATION_BACKEND_FAILED,
                ]));
            } else r("AdsReachFrequencyPredictionManager").predict(t, n, a);
          }),
          (a.$AdsReachFrequencyFlowStore$p_25 = function (t) {
            var e = this.getState(t.campaignID),
              n = r("DateTime").fromLegacyArgs(t.dateStart, y);
            if (
              ((t.startDate = n),
              o("AdsReachFrequencyHelper").hasDateTimeChanged(
                t.startDate,
                e.startDate,
              ))
            ) {
              var a = o(
                "AdsReelsTrendingAdsUtils",
              ).getIsReelsTrendingAdsFromFlowState(e);
              if (a) this.$AdsReachFrequencyFlowStore$p_15(t);
              else {
                var i = r("adsReachFrequencyStateGetLiftStudySchedules")(e),
                  l = this.$AdsReachFrequencyFlowStore$p_26(n, e, i),
                  s = l.hasLiftStudyOverride,
                  u = l.liftStudyProcessedDates;
                s
                  ? this.$AdsReachFrequencyFlowStore$p_27(t.campaignID, u)
                  : o(
                        "adsReservationAdFrictionExperimentsGKUtils",
                      ).isAccountEligibleForOneWeekCampaignLength() === !0
                    ? this.$AdsReachFrequencyFlowStore$p_28(t, n, e)
                    : (this.$AdsReachFrequencyFlowStore$p_15(t),
                      this.$AdsReachFrequencyFlowStore$p_29(
                        n,
                        e.endDate,
                        t.campaignID,
                      ));
              }
              (this.$AdsReachFrequencyFlowStore$p_30(t.campaignID),
                this.$AdsReachFrequencyFlowStore$p_24(t.campaignID, t.type),
                this.notify());
            }
          }),
          (a.$AdsReachFrequencyFlowStore$p_31 = function (t) {
            var e = this.getState(t.campaignID);
            ((t.endDate = r("DateTime").fromLegacyArgs(t.dateStop, y)),
              o("AdsReachFrequencyHelper").hasDateTimeChanged(
                t.endDate,
                e.endDate,
              ) &&
                (this.$AdsReachFrequencyFlowStore$p_18(t),
                this.$AdsReachFrequencyFlowStore$p_30(t.campaignID),
                this.$AdsReachFrequencyFlowStore$p_24(t.campaignID, t.type),
                this.notify()));
          }),
          (a.$AdsReachFrequencyFlowStore$p_30 = function (t) {
            var e = this.getState(t),
              n = r("adsReachFrequencyStateGetCampaignLength")(e),
              a = r("adsReachFrequencyStateGetObjective")(e),
              i = r("adsReachFrequencyStateGetOptimizationGoal")(e);
            ((n <
              r("ReachFrequencyBalancedFrequencySitevarConfig.experimental")
                .MINIMUM_CAMPAIGN_DURATION_IN_DAYS ||
              (i &&
                a === r("AdsAPIObjectives").OUTCOME_ENGAGEMENT &&
                !o(
                  "AdsReachFrequencyTargetFrequencyUtils",
                ).isOptimizationGoalSupportedForTargetFrequency(i))) &&
              this.$AdsReachFrequencyFlowStore$p_32(t, !1),
              n > 0 &&
                n < e.targetFrequencyResetPeriod &&
                this.$AdsReachFrequencyFlowStore$p_33(t, n));
          }),
          (a.$AdsReachFrequencyFlowStore$p_27 = function (t, n) {
            (this.$AdsReachFrequencyFlowStore$p_15({
              campaignID: t,
              startDate: n.startDate,
            }),
              n.endDate != null &&
                (this.updateFieldsForID(t, { endDate: n.endDate }),
                this.validateDates(t)));
          }),
          (a.$AdsReachFrequencyFlowStore$p_26 = function (t, n, o) {
            var e = r("adsReachFrequencyStateGetTimezoneID")(n);
            if (o == null || o.length === 0 || e == null)
              return {
                hasLiftStudyOverride: !1,
                liftStudyProcessedDates: { startDate: t, endDate: null },
              };
            var a = r("getByPath")(n, ["endDate"]),
              i = this.$AdsReachFrequencyFlowStore$p_34(o, t, a, e),
              l = i.hasLiftStudyOverride,
              s = i.overrideEndTimeUTC,
              u = i.overrideStartTimeUTC;
            return {
              hasLiftStudyOverride: l,
              liftStudyProcessedDates: { startDate: u, endDate: s },
            };
          }),
          (a.$AdsReachFrequencyFlowStore$p_34 = function (t, n, r, a) {
            var e = o("DateConsts").DAYS_PER_WEEK,
              i = n.getEquivalentInTimezone(a).addDays(e);
            r != null && r.isAfter(i) && (i = r.getEquivalentInTimezone(a));
            var l = o(
                "AdsReachFrequencyLiftStudyScheduleUtils",
              ).getDatesFromLiftStudySchedules(
                t,
                i,
                n.getEquivalentInTimezone(a),
                a,
              ),
              s = l.hasLiftStudyOverride,
              u = l.overrideEndDate,
              c = l.overrideStartDate;
            return {
              hasLiftStudyOverride: s,
              overrideEndTimeUTC: u.getEquivalentInUTC(),
              overrideStartTimeUTC: c.getEquivalentInUTC(),
            };
          }),
          (a.$AdsReachFrequencyFlowStore$p_29 = function (t, n, r) {
            n != null &&
              t.isSameOrAfter(n) &&
              (this.updateFieldsForID(r, {
                endDate: t.addDays(o("DateConsts").DAYS_PER_WEEK),
              }),
              this.validateDates(r));
          }),
          (a.$AdsReachFrequencyFlowStore$p_28 = function (t, n, a) {
            var e,
              i = r("adsReachFrequencyStateGetCampaignLength")(a),
              l = r("adsReachFrequencyStateGetTimezoneID")(a),
              s = n.getEquivalentInTimezone(l).toDate(),
              u =
                (e = a.endDate) == null
                  ? void 0
                  : e.getEquivalentInTimezone(l).toDate(),
              c = o("AdsReachFrequencyUtils").getDaysBetween(s, u);
            if (c < i) {
              var d = n.addDays(i).addMinutes(-1),
                m = r("getByPath")(a, ["accountInfo", "rf_spec"]),
                p = r("adsReachFrequencyStateGetCountry")(a);
              if (m != null && p != null) {
                var _ = o("AdsReachFrequencyUtils").getPassedDays(
                    r("DateTime").now(l),
                    d,
                  ),
                  f = o("AdsReachFrequencyUtils").isValidDaysToFinish(_, p, m);
                if (f === !1) {
                  var g = m.max_days_to_finish,
                    h = g == null ? void 0 : g[p];
                  h != null &&
                    (d = r("DateTime")
                      .now(l)
                      .startOfDay()
                      .addDays(h - 1)
                      .addMinutes(-1));
                }
              }
              (this.updateFieldsForID(t.campaignID, { endDate: d }),
                this.$AdsReachFrequencyFlowStore$p_15(t));
            } else this.$AdsReachFrequencyFlowStore$p_15(t);
          }),
          (a.$AdsReachFrequencyFlowStore$p_32 = function (t, n) {
            var e = this.getState(t),
              o = r("adsReachFrequencyStateGetCampaignLength")(e);
            n !== e.isBalancedFrequency &&
              this.updateFieldsForID(t, {
                isBalancedFrequency: n,
                targetFrequency: n === !0 ? h : null,
                targetFrequencyResetPeriod: n === !0 ? Math.min(o, g) : null,
                frequencyCap: f,
                intervalFrequencyCapResetPeriod: Math.min(o, _),
              });
          }),
          (a.$AdsReachFrequencyFlowStore$p_33 = function (t, n) {
            var e = this.getState(t),
              o = Math.floor(
                n /
                  r("ReachFrequencyBalancedFrequencySitevarConfig.experimental")
                    .MAXIMUM_TARGET_FREQUENCY_CAMPAIGN_LENGTH_DIVISOR,
              );
            (n < e.targetFrequencyResetPeriod &&
              e.targetFrequency > o &&
              this.updateFieldsForID(t, { targetFrequency: o }),
              this.updateFieldsForID(t, { targetFrequencyResetPeriod: n }));
          }),
          (a.$AdsReachFrequencyFlowStore$p_35 = function (t, n, o) {
            o === void 0 && (o = !0);
            var e = this.getState(t);
            e.publisherTier !== n &&
              (n === "NORMAL"
                ? this.updateFieldsForID(t, { publisherTier: null })
                : this.updateFieldsForID(t, { publisherTier: n }),
              o &&
                r("AdsReachFrequencyPredictionManager").predict(
                  t,
                  "AdsReachFrequencyFlow.CHANGE_CONTENT_PACKAGE",
                  r("AdsPlannerConstants").LAST_POINT_INTERPOLATE,
                ),
              this.notify());
          }),
          (a.$AdsReachFrequencyFlowStore$p_36 = function (t, n, o) {
            var e = this.getState(n),
              a = r(
                "adsReachFrequencyAdFormatsGetTypeCheckboxUpdatedAdFormats",
              )(r("adsReachFrequencyStateGetAdFormats")(e), t, o),
              i = this.$AdsReachFrequencyFlowStore$p_37(a, e);
            (this.updateFieldsForID(n, i), this.notify());
          }),
          (a.$AdsReachFrequencyFlowStore$p_37 = function (t, n) {
            var e = r(
                "adsReachFrequencyAdFormatsGetStoryEventTypeFromAdFormats",
              )(t),
              a = { adFormats: t, storyEventType: e };
            return (
              o("AdsReachFrequencyUtils").isMobilePlatformOnlyForAdFormats(t) &&
                (a = babelHelpers.extends({}, a, {
                  placement: babelHelpers.extends({}, n.placement, {
                    device_platforms: [r("AdsAPIDevicePlatform").MOBILE],
                  }),
                })),
              a
            );
          }),
          (a.$AdsReachFrequencyFlowStore$p_10 = function (
            t,
            n,
            a,
            l,
            s,
            u,
            c,
            d,
          ) {
            var e = this;
            (s === void 0 && (s = !0),
              r("promiseDone")(
                r("adsPlannerLoadDefaultDestinationID")(t).then(function (l) {
                  var m;
                  if (
                    !(
                      d &&
                      ((m = e.getState(n)) == null
                        ? void 0
                        : m.destinationID) != null
                    )
                  ) {
                    var p = !1,
                      _ = l == null ? void 0 : l.destinationID;
                    (_ &&
                      (r(
                        "AdsUEditorCampaignRFChangeDestinationAction",
                      ).dispatch(
                        {
                          hostID: r("AdsUEditorHostIDs").EDITING,
                          campaignIDs: [n],
                          appStoreUrl: "",
                          destinationID: _,
                          destinationLabel: "",
                          isApp: !1,
                          shouldPredict: !1,
                        },
                        {
                          line: "1431",
                          module: "AdsReachFrequencyFlowStore.js",
                          moduleID: i.id,
                        },
                      ),
                      r(
                        "AdsCreationExistingPagePostSetPageIdDataAction",
                      ).dispatch(
                        { pageID: _ },
                        {
                          line: "1441",
                          module: "AdsReachFrequencyFlowStore.js",
                          moduleID: i.id,
                        },
                      ),
                      s && (p = e.selectInstagramAccount(t, n, a, _))),
                      p ||
                        (u ===
                        o("AdsUEditorCampaignGroupSetRFObjectiveActionFlux")
                          .actionType
                          ? e.$AdsReachFrequencyFlowStore$p_11(n, u, c)
                          : r(
                              "AdsReachFrequencyFlowRunInitialPredictionAction",
                            ).dispatch(
                              { campaignID: n },
                              {
                                line: "1472",
                                module: "AdsReachFrequencyFlowStore.js",
                                moduleID: i.id,
                              },
                            )));
                  }
                }),
              ));
          }),
          (a.selectInstagramAccount = function (t, n, r, a) {
            var e = o("AdsReachFrequencyUtils").hasInstagram(r);
            return (
              e &&
                o("AdsReachFrequencyFlowActions").setInstagramDestination(
                  t,
                  n,
                  a,
                ),
              e
            );
          }),
          (a.$AdsReachFrequencyFlowStore$p_38 = function () {
            if (this.hasCurrentState()) {
              var e = this.getCurrentState_DO_NOT_USE();
              if (e.accountInfo != null) {
                var t = o("AdsReachFrequencyHelper").getDefaultTargetingSpec(
                    e.accountInfo,
                    null,
                  ),
                  n = this.getCampaignID();
                t && n && this.$AdsReachFrequencyFlowStore$p_19(n, t);
              }
            }
          }),
          (a.$AdsReachFrequencyFlowStore$p_39 = function (t, n, o, a) {
            var e;
            (r("AdsInterfacesLogger").log({
              eventName: t,
              data:
                ((e = {}),
                (e.ad_account_id = n.account_id),
                (e.campaign_id = o.id),
                (e.rf_campaign_id = o.id),
                (e.objective = a.objective),
                (e.campaign_group_id = a.campaignGroupID),
                e),
            }),
              this.$AdsReachFrequencyFlowStore$p_9(
                n,
                a.type,
                a.campaignGroupID,
                o.id,
                a.objective,
                "pe",
                void 0,
                null,
                null,
                void 0,
                r("AdsPlannerSkipPlanCreationInterpolate"),
                !1,
                r("AdsBuyingTypes").RESERVED,
                null,
                r("AdsRegulatedCategory").NONE,
                !0,
                !1,
                a.isReelsTrendingAds,
                a.isMetaMomentMaker,
                a.liftStudySchedules,
                a.isHp1,
              ));
          }),
          (a.$AdsReachFrequencyFlowStore$p_40 = function (t, n, a, i) {
            if (n.id !== a) return null;
            var e = n.rf_prediction_id;
            if (!e || e === "0")
              return (
                this.$AdsReachFrequencyFlowStore$p_39(
                  "reach_frequency_flow_store_recovery_attempt",
                  t,
                  n,
                  i,
                ),
                this.notify(),
                null
              );
            var l = r("AdsPredictionObjectStore").get(e);
            if (l == null || !l.hasValue()) return null;
            var s = l.getValueEnforcing(),
              u = o(
                "AdsReelsTrendingAdsUtils",
              ).getIsReelsTrendingAdsFromPrediction(s),
              c = i.isReelsTrendingAds === !0;
            return c !== u
              ? (this.$AdsReachFrequencyFlowStore$p_39(
                  "reach_frequency_flow_store_rta_mismatch_recovery_attempt",
                  t,
                  n,
                  i,
                ),
                this.notify(),
                null)
              : s;
          }),
          (a.__getActionTypes = function () {
            return [].concat(
              Array.from(o("AdsPlacementActions").PLACEMENT_CAMPAIGN_ACTIONS),
              v,
              [
                o("AdsUEditorCampaignPlacementResetActionFlux").actionType,
                o("AdsCreationBuyingTypeChangeDataActionFlux").actionType,
                o("AdsCreationKpiObjectiveChangeDataActionFlux").actionType,
                o("AdsCreationRfInitNewDataActionFlux").actionType,
                o("AdsCreateCompletedActionFlux").actionType,
                r("AdsDeliveryActionType").SET_DEFAULT_SPEC,
                o(
                  "AdsDeliveryViewStateSelectReachFrequencyOptionDataActionFlux",
                ).actionType,
                o("AdsRevertAdObjectsDataActionFlux").actionType,
                o("AdsDraftDraftPublishDataActionFlux").actionType,
                o(
                  "AdsInstagramAccountPageCreatePageBackedSuccessDataActionFlux",
                ).actionType,
                o("AdsPECreateCloseCreateFlowActionFlux").actionType,
                o("AdsPECreateStartQuickCreateActionFlux").actionType,
                o("AdsPlannerChangeMetricDataActionFlux").actionType,
                o(
                  "AdsUEditorCampaignReachFrequencyFlowChangeAdFormatsCheckboxActionFlux",
                ).actionType,
                o("AdsReachFrequencyFlowChangeDateStartActionFlux").actionType,
                o("AdsReachFrequencyFlowChangeDateStopActionFlux").actionType,
                o("AdsReachFrequencyFlowChangeDayPartingScheduleActionFlux")
                  .actionType,
                o(
                  "AdsUEditorCampaignReachFrequencyFlowSetOptimizationGoalActionFlux",
                ).actionType,
                o("AdsUEditorCampaignRFChangeDestinationActionFlux").actionType,
                o("AdsReachFrequencyFlowChangeFrequencyCapActionFlux")
                  .actionType,
                o("AdsReachFrequencyFlowChangeGraphMetricsInputFieldActionFlux")
                  .actionType,
                o("AdsReachFrequencyFlowChangeInstagramDestinationActionFlux")
                  .actionType,
                o("AdsReachFrequencyFlowChangeIsBalancedFrequencyActionFlux")
                  .actionType,
                o("AdsReachFrequencyFlowChangeIsEditingAudienceActionFlux")
                  .actionType,
                o(
                  "AdsReachFrequencyFlowChangeIsHigherAverageFrequencyActionFlux",
                ).actionType,
                o("AdsReachFrequencyFlowChangeRefreshedAudienceActionFlux")
                  .actionType,
                o("AdsReachFrequencyFlowChangeResetPeriodActionFlux")
                  .actionType,
                o("AdsReachFrequencyFlowChangeSavedAudienceActionFlux")
                  .actionType,
                o("AdsReachFrequencyFlowChangeTargetingActionFlux").actionType,
                o("AdsReachFrequencyFlowChangeTargetFrequencyActionFlux")
                  .actionType,
                o(
                  "AdsReachFrequencyFlowChangeTargetFrequencyResetPeriodActionFlux",
                ).actionType,
                o("AdsReachFrequencyFlowCreateNewSavedAudienceActionFlux")
                  .actionType,
                o("AdsReachFrequencyFlowDisableAudienceDoneButtonActionFlux")
                  .actionType,
                o("AdsReachFrequencyFlowGetPredictionSuccessActionFlux")
                  .actionType,
                o("AdsReachFrequencyFlowGetReservationSuccessActionFlux")
                  .actionType,
                o("AdsReachFrequencyFlowImportPredictionActionFlux").actionType,
                o("AdsReachFrequencyFlowInitExistingActionFlux").actionType,
                o("AdsReachFrequencyFlowInitNewActionFlux").actionType,
                o("AdsReachFrequencyFlowRemoveErrorsActionFlux").actionType,
                o("AdsReachFrequencyFlowReservationCompletedActionFlux")
                  .actionType,
                o("AdsReachFrequencyFlowResetCampaignTargetingActionFlux")
                  .actionType,
                o("AdsReachFrequencyFlowRunInitialPredictionActionFlux")
                  .actionType,
                o("AdsReachFrequencyFlowSetErrorsActionFlux").actionType,
                o("AdsReachFrequencyFlowSetPredictionPendingActionFlux")
                  .actionType,
                o("AdsReachFrequencyFlowSetReservationPendingActionFlux")
                  .actionType,
                o("AdsReachFrequencyFlowSetSelectedTierActionFlux").actionType,
                o("AdsReachFrequencyTuneSavedAudienceActionFlux").actionType,
                o("AdsReachFrequencyFlowUpdateReachCurveSelectionActionFlux")
                  .actionType,
                o("AdsReachFrequencyHandlePredictionFailureActionFlux")
                  .actionType,
                o("AdsReachFrequencyInitRFFlowStoreActionFlux").actionType,
                o("AdsReachFrequencyMetricClickDataActionFlux").actionType,
                o("AdsReachFrequencyMetricDoneEditingDataActionFlux")
                  .actionType,
                o("AdsUEditorCampaignGroupSetRFObjectiveActionFlux").actionType,
                o("AdsUEditorCampaignSelectAppPromotedObjectTypeDataActionFlux")
                  .actionType,
                o(
                  "AdsUEditorCampaignSelectOfflinePromotedObjectTypeDataActionFlux",
                ).actionType,
                o(
                  "AdsUEditorCampaignSelectPixelPromotedObjectTypeDataActionFlux",
                ).actionType,
                o(
                  "AdsUEditorCampaignSelectWebsitePromotedObjectTypeDataActionFlux",
                ).actionType,
                o(
                  "AdsUEditorCampaignSelectWhatsAppPromotedObjectTypeDataActionFlux",
                ).actionType,
                o(
                  "AdsUEditorCampaignSetWhatsAppPromotedObjectTypeDataActionFlux",
                ).actionType,
                r("AdsReachFrequencyFlowChangeIsEditingActionFlux").actionType,
                o("AdsCampaignGroupBlockSetBuyingTypeDataActionFlux")
                  .actionType,
                r("AdsReachFrequencyIsReelsTrendingAdsEnabledToggleActionFlux")
                  .actionType,
                r("AdsReachFrequencyRfCampaignTypeChangeActionFlux").actionType,
                o("AdsReachFrequencySelectTrendingTopicsActionFlux").actionType,
              ],
            );
          }),
          (a.__getDependencyStores = function () {
            return [r("AdsAccountStore"), r("AdsPixelConversionStore"), m, p];
          }),
          (a.__onDispatch = function (n) {
            var t = this,
              a,
              l,
              s,
              u,
              c = n.action,
              d,
              m,
              _ = R(r("AdsEditingCampaignEditorContext"));
            switch (c.type) {
              case o("AdsReachFrequencyInitRFFlowStoreActionFlux").actionType:
                var f = r("AdsAccountStore").getSelectedAccount().getValue(),
                  g = r("adsUEditorSelectedCampaignIDsSelector")(
                    r("AdsEditingCampaignEditorContext"),
                  ),
                  h = o(
                    "adsMgmtCampaignSelectedIdsSelector",
                  ).adsMgmtCampaignSelectedIdsSelector(),
                  y = S(r("AdsEditingCampaignEditorContext"));
                if (f == null || g.length === 0 || h.length !== 1 || !y) return;
                r("adsUEditorSelectedCampaignPlainObjectsSelector")(
                  r("AdsEditingCampaignEditorContext"),
                ).forEach(function (e) {
                  var n = t.$AdsReachFrequencyFlowStore$p_40(f, e, h[0], c);
                  if (n != null) {
                    var a = r("AdsCampaignDraftFragmentStore").isNew(e.id),
                      i = L(r("AdsEditingLiveCampaignEditorContext")),
                      l = E(r("AdsEditingLiveCampaignEditorContext")),
                      s = o(
                        "AdsReachFrequencyUtils",
                      ).getIsMidCampaignEditAndImmutableCampaign({
                        isNewCampaign: a,
                        originalStartDate: i,
                        originalEndDate: l,
                        campaignEffectiveStatus:
                          e == null ? void 0 : e.effective_status,
                      }),
                      u = s.immutableCampaign,
                      d = s.isMidCampaignEdit,
                      p = o("AdsReachFrequencyUtils").getEditingDisabled(
                        n,
                        f,
                        d,
                        u,
                      ),
                      g = p.disabledCause,
                      y = p.disabledReason,
                      C = p.isEditDisabled,
                      b = t.getState(e.id);
                    ((!r("adsReachFrequencyStateHasInitialPredictionRun")(b) ||
                      b.shouldDiscardDraftEdits === !0) &&
                      t.$AdsReachFrequencyFlowStore$p_6(
                        f,
                        e.campaign_id,
                        e.id,
                        n,
                        e,
                        "pe",
                        null,
                        d,
                        !0,
                        !0,
                        C,
                        y,
                        _,
                        g,
                        c.liftStudySchedules,
                        c.isHp1 === !0,
                      ),
                      t.$AdsReachFrequencyFlowStore$p_41(
                        a,
                        e.id,
                        c.regulatedCategory,
                        function (e) {
                          t.setErrors(e, [
                            r("getAdsReachFrequencyError")(
                              o("AdsReachFrequencyConstants")
                                .ReachFrequencyErrorCodes
                                .INVALID_RF_SAC_TARGETING,
                              !0,
                            ),
                          ]);
                        },
                      ),
                      b.shouldDiscardDraftEdits === !0 &&
                        t.updateFieldsForID(m, { shouldDiscardDraftEdits: !1 }),
                      t.notify());
                  }
                });
                break;
              case o("AdsReachFrequencyFlowResetCampaignTargetingActionFlux")
                .actionType:
                (this.$AdsReachFrequencyFlowStore$p_42(
                  c.campaignID,
                  c.regulatedCategories,
                ),
                  this.setErrors(c.campaignID, [
                    r("getAdsReachFrequencyError")(
                      o("AdsReachFrequencyConstants").ReachFrequencyErrorCodes
                        .INVALID_RF_SAC_TARGETING,
                      !1,
                    ),
                  ]),
                  r("AdsReachFrequencyPredictionManager").predict(
                    c.campaignID,
                    c.type,
                    r("AdsPlannerConstants").LAST_POINT_INTERPOLATE,
                  ),
                  this.notify());
                break;
              case o("AdsReachFrequencyTuneSavedAudienceActionFlux").actionType:
                this.$AdsReachFrequencyFlowStore$p_42(
                  c.campaignID,
                  c.regulatedCategories,
                  c.targeting,
                  c.specialAdCategoryCountries,
                );
                break;
              case o("AdsRevertAdObjectsDataActionFlux").actionType: {
                var C,
                  k =
                    (C = c.isReservationCampaignDiscardEditAttempt) != null
                      ? C
                      : !1,
                  I = r("first")(c.campaignIDs),
                  T = o(
                    "AdsReelsTrendingAdsUtils",
                  ).getIsReelsTrendingAdsFromFlowState(d);
                if (k === !1 || I == null || T === !0) break;
                o(
                  "adsReservationAdFrictionExperimentsGKUtils",
                ).isAccountEligibleForReservationDiscardEditFeature() &&
                  (this.updateFieldsForID(I, { shouldDiscardDraftEdits: k }),
                  this.notify());
                break;
              }
              case o("AdsPECreateStartQuickCreateActionFlux").actionType:
                ((b = null),
                  (this.$AdsReachFrequencyFlowStore$p_4 = null),
                  (this.$AdsReachFrequencyFlowStore$p_2 = !0));
                break;
              case o("AdsPECreateCloseCreateFlowActionFlux").actionType:
                this.$AdsReachFrequencyFlowStore$p_2 = !1;
                break;
              case o(
                "AdsReachFrequencyFlowChangeGraphMetricsInputFieldActionFlux",
              ).actionType:
                this.$AdsReachFrequencyFlowStore$p_43(
                  c.campaignID,
                  c.inputField,
                );
                break;
              case o("AdsReachFrequencyFlowImportPredictionActionFlux")
                .actionType:
                ((((a = c.prediction.meta_moment_maker_spec) == null
                  ? void 0
                  : a.saturation_mode) === "STANDARD" ||
                  ((l = c.prediction.meta_moment_maker_spec) == null
                    ? void 0
                    : l.saturation_mode) === "MAX") &&
                  ((this.$AdsReachFrequencyFlowStore$p_2 = !0),
                  (this.$AdsReachFrequencyFlowStore$p_4 =
                    c.prediction.buying_type)),
                  this.$AdsReachFrequencyFlowStore$p_6(
                    c.accountInfo,
                    null,
                    c.campaignID,
                    c.prediction,
                    null,
                    "cf",
                    "",
                    !1,
                    !1,
                    !1,
                    !1,
                    null,
                    _,
                    null,
                  ),
                  this.notify());
                break;
              case o("AdsReachFrequencyFlowInitExistingActionFlux").actionType:
                (this.$AdsReachFrequencyFlowStore$p_6(
                  c.accountInfo,
                  c.campaignGroupID,
                  c.campaignID,
                  c.prediction,
                  c.campaign,
                  c.context,
                  c.planID,
                  c.isMidCampaignEdit,
                  !0,
                  c.shouldSetExistingInitialized,
                  !1,
                  null,
                  _,
                  null,
                ),
                  this.notify());
                break;
              case o("AdsCreationRfInitNewDataActionFlux").actionType:
              case o("AdsReachFrequencyFlowInitNewActionFlux").actionType:
                if (
                  c.type ===
                    o("AdsCreationRfInitNewDataActionFlux").actionType &&
                  ((this.$AdsReachFrequencyFlowStore$p_2 = !0),
                  this.hasState(c.campaignID))
                ) {
                  b = c.campaignID;
                  return;
                }
                (this.$AdsReachFrequencyFlowStore$p_9(
                  c.accountInfo,
                  c.type,
                  c.campaignGroupID,
                  c.campaignID,
                  c.objective,
                  c.context,
                  c.planID,
                  c.destinationID,
                  c.instagramDestinationID,
                  c.versionIDs,
                  c.adsPlannerPlanCreationSpec,
                  c.isPlanCreationFlow,
                  r("AdsBuyingTypes").RESERVED,
                  c.dealID,
                  (s = c.regulatedCategory) != null
                    ? s
                    : r("AdsRegulatedCategory").NONE,
                  !0,
                  !!c.isConvergenceRouting,
                  !!c.isReelsTrendingAds,
                  !!c.isMetaMomentMaker,
                  void 0,
                  c.isHp1,
                ),
                  this.notify());
                break;
              case o("AdsCreateCompletedActionFlux").actionType:
              case o("AdsDraftDraftPublishDataActionFlux").actionType:
                c.createdInCF &&
                  !c.shouldPublishImmediately &&
                  (this.$AdsReachFrequencyFlowStore$p_2 = !1);
                break;
              case o("AdsUEditorCampaignGroupSetRFObjectiveActionFlux")
                .actionType:
                if (
                  c.campaignGroupIDs.length !== 1 ||
                  c.campaignIDs.length !== 1
                )
                  return;
                (this.clearStateByID(r("firstx")(c.campaignIDs)),
                  this.$AdsReachFrequencyFlowStore$p_9(
                    c.account,
                    c.type,
                    c.campaignGroupIDs[0],
                    c.campaignIDs[0],
                    c.newObjective,
                    "pe",
                    void 0,
                    null,
                    null,
                    void 0,
                    r("AdsPlannerSkipPlanCreationInterpolate"),
                    !1,
                    r("AdsBuyingTypes").RESERVED,
                    null,
                    r("AdsRegulatedCategory").NONE,
                  ),
                  this.notify());
                break;
              case o("AdsReachFrequencyFlowChangeTargetingActionFlux")
                .actionType:
                this.$AdsReachFrequencyFlowStore$p_19(
                  r("firstx")(c.campaignIDs),
                  c.targeting,
                );
                break;
              case o("AdsCreationBuyingTypeChangeDataActionFlux").actionType:
                ((this.$AdsReachFrequencyFlowStore$p_4 = c.buyingType),
                  this.notify());
                break;
              case o("AdsCreationKpiObjectiveChangeDataActionFlux").actionType:
                this.$AdsReachFrequencyFlowStore$p_44(c);
                break;
              case o(
                "AdsUEditorCampaignReachFrequencyFlowSetOptimizationGoalActionFlux",
              ).actionType:
                this.$AdsReachFrequencyFlowStore$p_45(c);
                break;
              case o("AdsUEditorCampaignRFChangeDestinationActionFlux")
                .actionType:
                (this.changeDestination(
                  c.campaignIDs[0],
                  c.destinationID,
                  c.destinationLabel,
                  c.appStoreUrl,
                ),
                  c.shouldPredict &&
                    r("AdsReachFrequencyPredictionManager").predict(
                      c.campaignIDs[0],
                      c.type,
                      r("AdsPlannerConstants").LAST_POINT_INTERPOLATE,
                    ));
                break;
              case o(
                "AdsReachFrequencyFlowChangeInstagramDestinationActionFlux",
              ).actionType:
                ((u = c.campaignIDs) == null ? void 0 : u.length) > 0 &&
                  this.changeInstagramDestination(
                    c.type,
                    c.campaignIDs[0],
                    c.instagramDestinationID,
                    c.instagramDestinationIDV2,
                  );
                break;
              case o("AdsReachFrequencyFlowChangeDayPartingScheduleActionFlux")
                .actionType:
                this.$AdsReachFrequencyFlowStore$p_23(c);
                break;
              case o("AdsReachFrequencyFlowChangeDateStartActionFlux")
                .actionType:
                this.$AdsReachFrequencyFlowStore$p_25(c);
                break;
              case o("AdsReachFrequencyFlowChangeDateStopActionFlux")
                .actionType:
                this.$AdsReachFrequencyFlowStore$p_31(c);
                break;
              case o("AdsReachFrequencyFlowChangeFrequencyCapActionFlux")
                .actionType:
                this.$AdsReachFrequencyFlowStore$p_46(c);
                break;
              case o("AdsReachFrequencyFlowChangeTargetFrequencyActionFlux")
                .actionType:
                ((d = this.getState(c.campaignID)),
                  this.updateFieldsForID(c.campaignID, {
                    targetFrequency: c.targetFrequency,
                  }),
                  this.$AdsReachFrequencyFlowStore$p_24(
                    c.campaignID,
                    "RF_BALANCE_OPTIONS",
                  ),
                  this.notify());
                break;
              case o(
                "AdsReachFrequencyFlowChangeTargetFrequencyResetPeriodActionFlux",
              ).actionType:
                (this.$AdsReachFrequencyFlowStore$p_33(
                  c.campaignID,
                  c.targetFrequencyResetPeriod,
                ),
                  r("AdsReachFrequencyPredictionManager").predict(
                    c.campaignID,
                    "RF_BALANCE_OPTIONS",
                    r("AdsPlannerConstants").LAST_POINT_INTERPOLATE,
                  ),
                  this.notify());
                break;
              case o("AdsReachFrequencyFlowChangeIsBalancedFrequencyActionFlux")
                .actionType:
                (this.$AdsReachFrequencyFlowStore$p_32(
                  c.campaignID,
                  c.isBalancedFrequency,
                ),
                  this.$AdsReachFrequencyFlowStore$p_24(
                    c.campaignID,
                    "RF_BALANCE_OPTIONS",
                  ),
                  this.notify());
                break;
              case o("AdsReachFrequencyMetricClickDataActionFlux").actionType:
                ((d = this.getState(c.campaignID)),
                  this.updateFieldsForID(c.campaignID, {
                    selectedGraphMetricsInputField: c.metric,
                    inputValue: o(
                      "AdsReachFrequencyMetricUtils",
                    ).adsReachFrequencyMetricValue(d, c.metric),
                  }),
                  this.notify());
                break;
              case o("AdsPlannerChangeMetricDataActionFlux").actionType:
                (this.$AdsReachFrequencyFlowStore$p_22(
                  c.campaignID,
                  c.metric,
                  c.metricValue,
                  c.shouldCorrect,
                  c.shouldPredict,
                ),
                  this.notify());
                break;
              case o("AdsReachFrequencyFlowChangeResetPeriodActionFlux")
                .actionType:
                ((d = this.getState(c.campaignID)),
                  c.intervalFrequencyCapResetPeriod !==
                    d.intervalFrequencyCapResetPeriod &&
                    (this.$AdsReachFrequencyFlowStore$p_47(
                      c.campaignID,
                      d.frequencyCap,
                      c.intervalFrequencyCapResetPeriod,
                    ),
                    r("AdsReachFrequencyPredictionManager").predict(
                      c.campaignID,
                      c.source !== "RF_BALANCE_OPTIONS" &&
                        c.source !== "RF_BALANCE_OPTIONS_CUSTOM"
                        ? c.type
                        : c.source,
                      r("AdsPlannerConstants").LAST_POINT_INTERPOLATE,
                    ),
                    this.notify()));
                break;
              case o("AdsReachFrequencyFlowChangeIsEditingAudienceActionFlux")
                .actionType: {
                var D = this.getState(c.campaignID).changedTargeting === !0;
                (this.$AdsReachFrequencyFlowStore$p_48(
                  c.campaignID,
                  c.isEditingAudience,
                ),
                  !c.isEditingAudience &&
                    D &&
                    !c.refreshedAudience &&
                    !o(
                      "AdsReachFrequencyAdAccountStoreUtils",
                    ).isAccountDisabledForAutoPrediction() &&
                    r("AdsReachFrequencyPredictionManager").predict(
                      c.campaignID,
                      c.type,
                      r("AdsPlannerConstants").LAST_POINT_INTERPOLATE,
                    ),
                  this.notify());
                break;
              }
              case r("AdsReachFrequencyFlowChangeIsEditingActionFlux")
                .actionType:
                (this.updateFieldsForID(c.campaignID, {
                  isEditingPlacement: !1,
                  changedTargeting: !1,
                }),
                  this.notify());
                break;
              case o("AdsReachFrequencyFlowChangeRefreshedAudienceActionFlux")
                .actionType:
                (this.onChangeRefreshedAudience(c.type, c.refreshedAudience),
                  this.notify());
                break;
              case o("AdsReachFrequencyFlowGetPredictionSuccessActionFlux")
                .actionType:
                (this.onGetPredictionSuccess(
                  c.campaignID,
                  c.prediction,
                  c.params,
                  c.currentTimeUnix,
                ),
                  this.emit(
                    o("AdsReachFrequencyConstants").EventEmitterTypes
                      .CURVE_CHANGED,
                  ),
                  this.notify());
                break;
              case o("AdsReachFrequencyFlowGetReservationSuccessActionFlux")
                .actionType:
                (this.$AdsReachFrequencyFlowStore$p_49(
                  c.campaignID,
                  c.reservation,
                  c.reservationSource,
                ),
                  this.notify());
                break;
              case o("AdsReachFrequencyFlowRemoveErrorsActionFlux").actionType:
                (this.removeErrors(c.campaignID, c.errors), this.notify());
                break;
              case o("AdsReachFrequencyFlowSetErrorsActionFlux").actionType:
                (this.setErrors(c.campaignID, c.errors), this.notify());
                break;
              case o("AdsReachFrequencyFlowSetPredictionPendingActionFlux")
                .actionType:
                (this.onSetPredictionPending(c.campaignID, c.isPending),
                  this.notify());
                break;
              case o("AdsReachFrequencyFlowSetReservationPendingActionFlux")
                .actionType:
                (this.$AdsReachFrequencyFlowStore$p_50(
                  c.campaignID,
                  c.isPending,
                ),
                  this.notify());
                break;
              case o("AdsReachFrequencyFlowReservationCompletedActionFlux")
                .actionType:
                this.$AdsReachFrequencyFlowStore$p_51(c.campaignID);
                break;
              case o("AdsReachFrequencyFlowRunInitialPredictionActionFlux")
                .actionType:
                this.$AdsReachFrequencyFlowStore$p_11(
                  c.campaignID,
                  "ADS_CREATION.RF_INIT_NEW",
                  { interpolateMode: "none" },
                );
                break;
              case o("AdsReachFrequencyFlowChangeSavedAudienceActionFlux")
                .actionType:
                (this.changeSavedAudience(c.campaignID, c.savedAudience),
                  c.resetTargeting === !0 &&
                    this.$AdsReachFrequencyFlowStore$p_38(),
                  this.__emitChange());
                break;
              case o("AdsReachFrequencyFlowCreateNewSavedAudienceActionFlux")
                .actionType:
                ((m = c.campaignID),
                  r("promiseDone")(
                    o("AdsTargetingSavedAudienceDataLoader")
                      .createSavedAudience(
                        c.accountID,
                        c.audienceName,
                        c.targetingSpec,
                      )
                      .then(
                        function (e) {
                          if (e.id) {
                            var n = e;
                            t.changeSavedAudience(m, n);
                            var a = e.id;
                            r("promiseDone")(
                              r("adsStorePromiseAsyncGetForSyncStore")(
                                p,
                                function () {
                                  return o(
                                    "AdsLoadStateUtils_LEGACY",
                                  ).fromLoadObjectTreatEmptyAsLoading(
                                    p.getState().get(a),
                                  );
                                },
                              ),
                              function (e) {
                                e &&
                                  a !== e.id &&
                                  r(
                                    "AdsReachFrequencyFlowChangeSavedAudienceAction",
                                  ).dispatch(
                                    { campaignID: m, savedAudience: e.id },
                                    {
                                      line: "2266",
                                      module: "AdsReachFrequencyFlowStore.js",
                                      moduleID: i.id,
                                    },
                                  );
                              },
                            );
                          }
                        },
                        function (e) {
                          r(
                            "AdsReachFrequencyFlowLogSavedAudienceCreateErrorAction",
                          ).dispatch(
                            { campaignID: m, error: e },
                            {
                              line: "2276",
                              module: "AdsReachFrequencyFlowStore.js",
                              moduleID: i.id,
                            },
                          );
                        },
                      ),
                  ),
                  this.__emitChange());
                break;
              case o(
                "AdsInstagramAccountPageCreatePageBackedSuccessDataActionFlux",
              ).actionType:
                c.source ===
                  r("AdsInstagramAccountActionSources").PE_REACH_FREQUENCY &&
                  this.changeInstagramDestination(
                    c.type,
                    c.data.campaignID,
                    c.data.instagramAccountID,
                    c.data.instagramUserID,
                  );
                break;
              case o("AdsReachFrequencyMetricDoneEditingDataActionFlux")
                .actionType:
                (r("AdsReachFrequencyEnvironment").isPlanner() &&
                  this.updateFieldsForID(c.campaignID, {
                    selectedGraphMetricsInputField: null,
                  }),
                  this.notify());
                break;
              case o(
                "AdsUEditorCampaignReachFrequencyFlowChangeAdFormatsCheckboxActionFlux",
              ).actionType:
                this.$AdsReachFrequencyFlowStore$p_36(
                  c.adFormatType,
                  c.campaignIDs[0],
                  c.isChecked,
                );
                break;
              case o("AdsReachFrequencyFlowSetSelectedTierActionFlux")
                .actionType:
                this.$AdsReachFrequencyFlowStore$p_52(
                  c.campaignID,
                  c.type,
                  c.selectedTier,
                  c.selectedBackend,
                );
                break;
              case o("AdsReachFrequencyFlowUpdateReachCurveSelectionActionFlux")
                .actionType:
                this.$AdsReachFrequencyFlowStore$p_53(c);
                break;
              case o("AdsReachFrequencyHandlePredictionFailureActionFlux")
                .actionType:
                this.$AdsReachFrequencyFlowStore$p_54(
                  c.campaignID,
                  c.errors,
                  c.failedPredictionID,
                );
                break;
              case o("AdsCampaignGroupBlockSetBuyingTypeDataActionFlux")
                .actionType:
                if (c.buyingType !== r("AdsBuyingTypes").RESERVED) {
                  var x = o(
                    "adsMgmtCampaignGroupSelectedIdsSelector",
                  ).adsMgmtCampaignGroupSelectedIdsSelector();
                  x.forEach(function (e) {
                    t.clearStateByCampaignGroupID(e);
                  });
                }
                break;
              case r(
                "AdsReachFrequencyIsReelsTrendingAdsEnabledToggleActionFlux",
              ).actionType:
                (c.campaignGroupIDs.forEach(function (e) {
                  return t.clearStateByCampaignGroupID(e);
                }),
                  c.campaignIDs.forEach(function (e) {
                    (t.resetPrediction(e),
                      r("AdsReachFrequencyPredictionManager").cancelPrediction(
                        e,
                      ),
                      t.$AdsReachFrequencyFlowStore$p_9(
                        c.account,
                        c.type,
                        c.campaignGroupIDs[0],
                        e,
                        r("AdsAPIObjectives").OUTCOME_AWARENESS,
                        "pe",
                        void 0,
                        null,
                        null,
                        void 0,
                        r("AdsPlannerSkipPlanCreationInterpolate"),
                        !1,
                        r("AdsBuyingTypes").RESERVED,
                        null,
                        r("AdsRegulatedCategory").NONE,
                        !0,
                        !1,
                        c.isEnabled,
                      ));
                  }),
                  this.notify());
                break;
              case r("AdsReachFrequencyRfCampaignTypeChangeActionFlux")
                .actionType:
                (c.campaignIDs.forEach(function (n) {
                  var o = c.rfCampaignType === "HP1";
                  if (
                    (t.updateFieldsForID(n, { isHp1: o }), o && t.hasState(n))
                  ) {
                    var a = t.getPlacementEligibilityInfo(n);
                    (t.changePlacement(
                      n,
                      r("AdsPlacementUtils").getDefaultCampaignPlacement(
                        a,
                        a.spec,
                      ),
                      c.type,
                    ),
                      (e || (e = r("AdsDataAtom"))).addPostDispatchCallback(
                        function () {
                          r(
                            "AdsUEditorCampaignPlacementSetFromAPISpecAction",
                          ).dispatch(
                            {
                              campaignIDs: [n],
                              hostID: r("AdsUEditorHostIDs").EDITING,
                              placementAPISpec: t.getState(n).placement || {},
                            },
                            {
                              line: "2405",
                              module: "AdsReachFrequencyFlowStore.js",
                              moduleID: i.id,
                            },
                          );
                        },
                      ));
                  }
                  (t.resetPrediction(n),
                    r("AdsReachFrequencyPredictionManager").cancelPrediction(
                      n,
                    ));
                }),
                  this.notify());
                break;
              case o("AdsReachFrequencySelectTrendingTopicsActionFlux")
                .actionType:
                (c.campaignIDs.forEach(function (e) {
                  var n = !c.isAllTrending && c.trendingTopics.length === 0;
                  (n
                    ? (t.resetPrediction(e),
                      r("AdsReachFrequencyPredictionManager").cancelPrediction(
                        e,
                      ))
                    : r("AdsReachFrequencyPredictionManager").predict(
                        e,
                        c.type,
                        r("AdsPlannerConstants").LAST_POINT_INTERPOLATE,
                      ),
                    t.$AdsReachFrequencyFlowStore$p_55(
                      e,
                      c.isAllTrending,
                      c.isSpecialBudgetAlloc,
                      c.trendingTopics,
                    ),
                    t.updateFieldsForID(e, {
                      trending_topics_spec: {
                        is_all_trending: c.isAllTrending,
                        is_special_budget_alloc: c.isSpecialBudgetAlloc,
                        program_id: c.programID,
                        trending_topics: c.trendingTopics,
                      },
                      isTransitionState: n,
                    }),
                    t.$AdsReachFrequencyFlowStore$p_56(e, c.trendingTopics),
                    t.$AdsReachFrequencyFlowStore$p_57(e));
                }),
                  this.notify());
                break;
            }
            if (v.includes(c.type) && c.campaignID) {
              var $ = this.getState(c.campaignID),
                P = o("AdsReachFrequencyErrorValidators").getErrors($);
              (this.setErrors(c.campaignID, P), this.notify());
            }
            o("AdsPlacementActions").PLACEMENT_CAMPAIGN_ACTIONS.has(c.type) &&
              this.$AdsReachFrequencyFlowStore$p_58(c);
          }),
          (a.$AdsReachFrequencyFlowStore$p_44 = function (t) {
            if (this.hasCurrentState()) {
              var e = this.getCampaignID();
              if (e) {
                this.$AdsReachFrequencyFlowStore$p_59(
                  t.type,
                  e,
                  o("ads-objectives").KPItoAPIObjectives[t.kpiObjective],
                );
                var n = this.getState(e),
                  a = o("AdsReachFrequencyPlacementUtils").getDefaultPlacement(
                    r("adsReachFrequencyStateGetObjective")(n),
                    null,
                    r("adsReachFrequencyStateGetCapabilities")(n),
                    r("adsReachFrequencyStateGetEvent")(n),
                    o(
                      "AdsReelsTrendingAdsUtils",
                    ).getIsReelsTrendingAdsFromFlowState(n),
                    r("getReservationAdAccountExclusionsIfGkEnabled")(),
                    n.isHp1 === !0,
                  ),
                  i = a.placement;
                (this.changePlacement(e, i, t.type),
                  this.$AdsReachFrequencyFlowStore$p_4 ===
                    r("AdsBuyingTypes").RESERVED &&
                    r("AdsReachFrequencyPredictionManager").predict(
                      e,
                      t.type,
                      r("AdsPlannerSkipPlanCreationInterpolate"),
                    ));
              }
              this.notify();
            }
          }),
          (a.$AdsReachFrequencyFlowStore$p_45 = function (n) {
            var t = this,
              a = n.campaignIDs[0],
              l = this.getState(a).optimizationGoal,
              s =
                l !== n.optimizationGoal &&
                o("AdsThruPlayDurationUtils").isThruPlayFamilyGoal(l) &&
                o("AdsThruPlayDurationUtils").isThruPlayFamilyGoal(
                  n.optimizationGoal,
                );
            if (
              (this.updateFieldsForID(a, {
                optimizationGoal: n.optimizationGoal,
              }),
              !s)
            ) {
              var u = this.getState(a),
                c = o("AdsReachFrequencyPlacementUtils").getDefaultPlacement(
                  r("adsReachFrequencyStateGetObjective")(u),
                  n.optimizationGoal,
                  r("adsReachFrequencyStateGetCapabilities")(u),
                  r("adsReachFrequencyStateGetEvent")(u),
                  o(
                    "AdsReelsTrendingAdsUtils",
                  ).getIsReelsTrendingAdsFromFlowState(u),
                  r("getReservationAdAccountExclusionsIfGkEnabled")(),
                  u.isHp1 === !0,
                ),
                d = c.placement,
                m = this.getState(a).placement || {};
              (this.changePlacement(a, d, n.type),
                this.$AdsReachFrequencyFlowStore$p_60(a, m, d));
              var p = r("adsReachFrequencyAdFormatsGetDefaultAdFormats")(
                  r("adsReachFrequencyStateGetObjective")(u),
                  o(
                    "AdsReelsTrendingAdsUtils",
                  ).getIsReelsTrendingAdsFromFlowState(u),
                  n.optimizationGoal,
                ),
                _ = this.$AdsReachFrequencyFlowStore$p_37(p, this.getState(a));
              this.updateFieldsForID(a, _);
            }
            (this.$AdsReachFrequencyFlowStore$p_30(a),
              this.$AdsReachFrequencyFlowStore$p_24(
                a,
                n.type,
                s
                  ? r("AdsPlannerConstants").LAST_POINT_INTERPOLATE
                  : r("AdsPlannerSkipPlanCreationInterpolate"),
              ),
              (e || (e = r("AdsDataAtom"))).addPostDispatchCallback(
                function () {
                  r("AdsUEditorCampaignPlacementSetFromAPISpecAction").dispatch(
                    {
                      campaignIDs: [a],
                      hostID: r("AdsUEditorHostIDs").EDITING,
                      placementAPISpec: t.getState(a).placement || {},
                    },
                    {
                      line: "2587",
                      module: "AdsReachFrequencyFlowStore.js",
                      moduleID: i.id,
                    },
                  );
                },
              ),
              this.notify());
          }),
          (a.$AdsReachFrequencyFlowStore$p_56 = function (t, n) {
            var e = o("AdsReelsTrendingAdsUtils").getForcedTargetingCountries(
              n,
            );
            if (e != null) {
              var r = this.getState(t).targeting;
              this.$AdsReachFrequencyFlowStore$p_19(
                t,
                babelHelpers.extends({}, r, {
                  geo_locations: babelHelpers.extends(
                    {},
                    r == null ? void 0 : r.geo_locations,
                    {
                      cities: [],
                      countries: [].concat(e),
                      geo_markets: [],
                      regions: [],
                      zips: [],
                    },
                  ),
                }),
              );
            }
          }),
          (a.$AdsReachFrequencyFlowStore$p_57 = function (t) {
            var e = this.getState(t),
              n = e.targeting,
              r = e.trending_topics_spec;
            if (n != null) {
              var a = o(
                "AdsReelsTrendingAdsUtils",
              ).clearLockedRTAAudienceFields(
                n,
                o("AdsReelsTrendingAdsUtils").getRTAAudienceEditPermissions(r),
              );
              a !== n && this.$AdsReachFrequencyFlowStore$p_19(t, a);
            }
          }),
          (a.$AdsReachFrequencyFlowStore$p_55 = function (t, n, a, l) {
            var e = this,
              s = this.$AdsReachFrequencyFlowStore$p_1.get(t);
            if ((s && window.clearTimeout(s), n || l.length > 0)) {
              (this.updateFieldsForID(t, { noTrendingTopicsSelectedError: !1 }),
                this.notify());
              return;
            }
            ((s = window.setTimeout(function () {
              (e.updateFieldsForID(t, { noTrendingTopicsSelectedError: !0 }),
                r("AdsReachFrequencySelectTrendingTopicsAction").dispatch(
                  {
                    campaignIDs: [],
                    hostID: "EDITING",
                    isAllTrending: n,
                    isSpecialBudgetAlloc: a,
                    trendingTopics: l,
                  },
                  {
                    line: "2665",
                    module: "AdsReachFrequencyFlowStore.js",
                    moduleID: i.id,
                  },
                ));
            }, o("AdsReelsTrendingAdsConstants").NO_TOPICS_SELECTED_FEEDBACK_DELAY_MS)),
              this.$AdsReachFrequencyFlowStore$p_1.set(t, s));
          }),
          (a.$AdsReachFrequencyFlowStore$p_41 = function (t, n, a, i) {
            var e = r("AdsAccountStore").getSelectedAccount().getValue();
            e != null &&
              t &&
              r("adsRegulatedCategoryIsRegulatedCategory")(a) &&
              o("AdsRegulatedCategoryValidationClientUtils").sendAsyncRequest(
                e.account_id,
                [
                  {
                    id: n,
                    record: new (r("AdsAPICampaignRecord"))(
                      babelHelpers.extends({}, this.getState(n)),
                    ),
                  },
                ],
                [a],
                function (e) {
                  return i(r("firstx")(e));
                },
              );
          }),
          (a.$AdsReachFrequencyFlowStore$p_54 = function (t, n, r) {
            (this.setErrors(t, n),
              this.updateFieldsForID(t, {
                failedPredictionID: r,
                isPredictionPending: !1,
              }),
              this.notify());
          }),
          (a.$AdsReachFrequencyFlowStore$p_61 = function (t) {
            r("observeRuntimeType")(
              t,
              "AdsReachFrequencyFlowStore.#handlePlannerPlacementAction.action",
            );
            var e = t.ids[0];
            if (c === e) {
              var n = this.getState(e),
                a = n.placement || {},
                i = o("AdsReachFrequencyHelper").processPlacementAction(t, a);
              this.changePlacement(e, i, t.type);
            }
          }),
          (a.$AdsReachFrequencyFlowStore$p_58 = function (t) {
            var e, n;
            r("observeRuntimeType")(
              t,
              "AdsReachFrequencyFlowStore.#handlePlacementAction.action",
            );
            var a = (
              (e = (n = t.campaignIDs) != null ? n : t.ids) != null ? e : []
            )[0];
            if (this.hasState(a)) {
              if (r("AdsReachFrequencyEnvironment").isPlanner()) {
                this.$AdsReachFrequencyFlowStore$p_61(t);
                return;
              }
              var i = this.getState(a).placement || {},
                l = o("AdsReachFrequencyHelper").processPlacementAction(t, i);
              (this.changePlacement(a, l, t.type),
                this.$AdsReachFrequencyFlowStore$p_60(a, i, l),
                this.$AdsReachFrequencyFlowStore$p_24(a, t.type));
            }
          }),
          (a.$AdsReachFrequencyFlowStore$p_60 = function (t, n, r) {
            var e = o(
              "AdsPlacementAPISpecReaderUtils",
            ).isPublisherPlatformAdded("instagram", n, r);
            if (e) {
              var a = this.getState(t);
              this.selectInstagramAccount(
                a.accountInfo,
                t,
                a.objective,
                a.destinationID,
              );
            }
          }),
          (a.$AdsReachFrequencyFlowStore$p_46 = function (t) {
            var e = this.getState(t.campaignID);
            t.frequencyCap !== e.frequencyCap &&
              (this.$AdsReachFrequencyFlowStore$p_62(
                t.campaignID,
                t.frequencyCap,
                e.intervalFrequencyCapResetPeriod,
              ),
              this.$AdsReachFrequencyFlowStore$p_24(
                t.campaignID,
                t.source !== "RF_BALANCE_OPTIONS" &&
                  t.source !== "RF_BALANCE_OPTIONS_CUSTOM"
                  ? t.type
                  : t.source,
              ),
              this.notify());
          }),
          (a.$AdsReachFrequencyFlowStore$p_62 = function (t, n, o) {
            var e = this.getState(t);
            if (n !== e.frequencyCap) {
              var a = n;
              (r("adsReachFrequencyStateIsResetPeriodValid")(
                e,
                o,
                n,
                r("adsReachFrequencyStateGetCampaignLength")(e),
              )
                ? this.setFrequencyCapErrors(t, !1)
                : (this.setFrequencyCapErrors(t, !0), (a = e.frequencyCap)),
                this.updateFieldsForID(t, { frequencyCap: a }),
                this.$AdsReachFrequencyFlowStore$p_14(t));
            }
          }),
          (a.$AdsReachFrequencyFlowStore$p_47 = function (t, n, o) {
            var e = this.getState(t);
            if (o !== e.intervalFrequencyCapResetPeriod) {
              var a = o;
              (r("adsReachFrequencyStateIsResetPeriodValid")(
                e,
                o,
                n,
                r("adsReachFrequencyStateGetCampaignLength")(e),
              )
                ? this.setResetPeriodErrors(t, !1)
                : (this.setResetPeriodErrors(t, !0),
                  r("adsReachFrequencyStateGetHasInstagramPlacementOnly")(e)
                    ? (a = e.intervalFrequencyCapResetPeriod)
                    : (a = r("adsReachFrequencyStateGetCampaignLength")(e))),
                this.updateFieldsForID(t, {
                  intervalFrequencyCapResetPeriod: a,
                }),
                this.$AdsReachFrequencyFlowStore$p_14(t));
            }
          }),
          (a.$AdsReachFrequencyFlowStore$p_42 = function (t, n, o, a) {
            var e = this.getState(t);
            if (
              n.some(function (e) {
                return r("adsRegulatedCategoryIsRegulatedCategory")(e);
              })
            ) {
              var l = o != null ? o : e.targeting,
                s = r("AdsAccountStore").getSelectedAccount().getValue();
              r("AdsReachFrequencyEnvironment").isPlanner()
                ? r("AdsTuneTargetingClient").tuneTargetingString(
                    function (e) {},
                    n,
                    JSON.stringify(l),
                  )
                : s != null &&
                  s.account_id &&
                  r("AdsTuneTargetingClient").tuneTargetingString(
                    function (e) {
                      var n = JSON.parse(e);
                      r("AdsReachFrequencyFlowChangeTargetingAction").dispatch(
                        {
                          campaignIDs: [t],
                          hostID: r("AdsUEditorHostIDs").EDITING,
                          targeting: n,
                        },
                        {
                          line: "2910",
                          module: "AdsReachFrequencyFlowStore.js",
                          moduleID: i.id,
                        },
                      );
                    },
                    n,
                    JSON.stringify(l),
                    s.account_id,
                    a,
                  );
            }
          }),
          (a.changeSavedAudience = function (t, n) {
            this.updateFieldsForID(t, {
              savedAudienceID: r("getByPath")(n, ["id"]),
              savedAudience: n,
            });
          }),
          (a.changePlacement = function (t, n, a) {
            (r("observeRuntimeType")(
              n,
              "AdsReachFrequencyFlowStore.changePlacement.placement",
            ),
              this.updateFieldsForID(t, { placement: n }),
              this.$AdsReachFrequencyFlowStore$p_63(t));
            var e = this.getState(t),
              i = r("adsReachFrequencyStateGetMrcVideoViewGrayOutReason")(
                n,
                this.getPlacementEligibilityInfo(t),
              );
            if (i !== null) {
              var l = r("adsReachFrequencyStateGetEvent")(e);
              l ===
                r("AdsReachFrequencyOptimizationEvents").VIDEO_VIEW_2_SECONDS &&
                this.$AdsReachFrequencyFlowStore$p_64(
                  a,
                  t,
                  o("AdsReachFrequencyOptimization").OPTIMIZATION_DEFAULT_EVENT,
                );
            }
            var s = o(
                "AdsPlacementAPISpecReaderUtils",
              ).isOnlyActiveFacebookInstreamVideosPlacement(n),
              u = o(
                "AdsPlacementAPISpecReaderUtils",
              ).isOnlyActiveInstreamPlacements(n);
            (((r("AdsReachFrequencyEnvironment").isPlanner() && !u) ||
              (r("AdsReachFrequencyEnvironment").isAdsInterfaces() && !s)) &&
              this.$AdsReachFrequencyFlowStore$p_35(t, null),
              this.$AdsReachFrequencyFlowStore$p_65(t),
              this.$AdsReachFrequencyFlowStore$p_21(t),
              this.$AdsReachFrequencyFlowStore$p_66(t),
              this.$AdsReachFrequencyFlowStore$p_67(t),
              this.notify());
          }),
          (a.$AdsReachFrequencyFlowStore$p_63 = function (t) {
            var e = this.getState(t),
              n = e.frequencyCap,
              a = e.intervalFrequencyCapResetPeriod;
            if (
              !(
                e.isMidCampaignEdit === !0 ||
                e.isBalancedFrequency === !0 ||
                n == null ||
                a == null ||
                !r("adsReachFrequencyStateGetHasInstagramPlacementOnly")(e)
              )
            ) {
              var i =
                Math.floor(
                  (a - 1) /
                    o("AdsReachFrequencyFrequencyConstants")
                      .MIN_INSTAGRAM_RESET_PERIOD_PER_IMPRESSION,
                ) + 1;
              i < 1 ||
                n <= i ||
                (this.updateFieldsForID(t, { frequencyCap: i }),
                this.setResetPeriodErrors(t, !1),
                this.setFrequencyCapErrors(t, !1));
            }
          }),
          (a.$AdsReachFrequencyFlowStore$p_65 = function (t) {
            var e = this.getState(t);
            r("adsReachFrequencyStateGetHasInstagramPlacement")(e) ||
              this.updateFieldsForID(t, { instagramDestinationID: null });
          }),
          (a.changeDestination = function (t, n, r, o) {
            var e = this.getState(t);
            n !== e.destinationID &&
              (this.updateFieldsForID(t, {
                destinationID: n,
                destinationLabel: r,
                link: o,
              }),
              this.$AdsReachFrequencyFlowStore$p_14(t),
              this.notify());
          }),
          (a.changeInstagramDestination = function (t, n, a, i) {
            var e,
              l,
              s = this.getState(n),
              u = r("gkx")("9636"),
              c = o("AdsInstagramUserIdMigrationUtils").parseIGIDV2(
                o(
                  "AdsInstagramUserIdMigrationUtils",
                ).convertIGIDV2FromStrongTypeToString(i),
              ),
              d = null;
            u &&
              c != null &&
              (d = { instagramDestinationID: a, instagramUserID: c });
            var m = u
              ? { instagramDestinationID: a, instagramDestinationV2: d }
              : { instagramDestinationID: a };
            a !== s.instagramDestinationID
              ? (this.updateFieldsForID(n, m),
                this.$AdsReachFrequencyFlowStore$p_14(n),
                this.$AdsReachFrequencyFlowStore$p_67(n),
                r("AdsReachFrequencyPredictionManager").predict(
                  n,
                  t,
                  r("AdsPlannerConstants").LAST_POINT_INTERPOLATE,
                ),
                this.notify())
              : u &&
                ((e = s.instagramDestinationV2) == null
                  ? void 0
                  : e.instagramUserID) !==
                  ((l = d) == null ? void 0 : l.instagramUserID) &&
                (this.updateFieldsForID(n, { instagramDestinationV2: d }),
                this.notify());
          }),
          (a.notify = function () {
            this.__emitChange();
          }),
          (a.emit = function (t) {
            (t === void 0 && (t = "change"),
              (this.__changed = !0),
              this.__emitter.emit(t));
          }),
          (a.$AdsReachFrequencyFlowStore$p_17 = function (t) {
            var e = this.getState(t),
              n = r("adsReachFrequencyStateGetCampaignLength")(e);
            if (!(n <= 0)) {
              var a = e.intervalFrequencyCapResetPeriod,
                i = e.frequencyCap,
                l = r("adsReachFrequencyStateIsResetPeriodValid")(
                  e,
                  a,
                  i,
                  r("adsReachFrequencyStateGetCampaignLength")(e),
                );
              if (!l && !e.isMidCampaignEdit) {
                if (
                  r("adsReachFrequencyStateGetHasInstagramPlacementOnly")(e)
                ) {
                  var s =
                    (i - 1) *
                      o("AdsReachFrequencyFrequencyConstants")
                        .MIN_INSTAGRAM_RESET_PERIOD_PER_IMPRESSION +
                    1;
                  if (n < s) {
                    var u =
                      Math.floor(
                        (n - 1) /
                          o("AdsReachFrequencyFrequencyConstants")
                            .MIN_INSTAGRAM_RESET_PERIOD_PER_IMPRESSION,
                      ) + 1;
                    this.updateFieldsForID(t, {
                      frequencyCap: u,
                      intervalFrequencyCapResetPeriod: n,
                    });
                  } else
                    a > n &&
                      this.updateFieldsForID(t, {
                        intervalFrequencyCapResetPeriod: n,
                      });
                } else
                  this.updateFieldsForID(t, {
                    intervalFrequencyCapResetPeriod: n,
                  });
                (this.setResetPeriodErrors(t, !1),
                  this.setFrequencyCapErrors(t, !1));
              }
            }
          }),
          (a.$AdsReachFrequencyFlowStore$p_16 = function (t) {
            var e = this.getState(t);
            r("adsReachFrequencyStateGetCampaignLength")(e) === 1 &&
              this.updateFieldsForID(t, { frequencyCap: 1 });
          }),
          (a.hasInitialPredictionRun = function (t) {
            return !!(t && t.previous_prediction);
          }),
          (a.getPlacementEligibilityInfo = function (t) {
            var e = this.getState(t);
            return r(
              "adsReachFrequencyStateGetPlacementEligibilityInfoFromState",
            )(e);
          }),
          (a.isCreateFlow = function () {
            return this.$AdsReachFrequencyFlowStore$p_2;
          }),
          (a.clearStateByID = function (t) {
            delete C[t];
          }),
          (a.clearFieldByID = function (t, n) {
            var e;
            (e = C[t]) == null || delete e[n];
          }),
          (a.clearStateByCampaignGroupID = function (t) {
            var e = this;
            Object.keys(C).forEach(function (n) {
              e.getState(n).campaignGroupID === t && e.clearStateByID(n);
            });
          }),
          (a.clearFieldByCampaignGroupID = function (t, n) {
            var e = this;
            Object.keys(C).forEach(function (r) {
              e.getState(r).campaignGroupID === t && e.clearFieldByID(r, n);
            });
          }),
          (a.getState = function (t) {
            return C[t] || {};
          }),
          (a.hasCurrentState = function () {
            var e = this.getCampaignID();
            return e ? this.hasState(e) : !1;
          }),
          (a.hasState = function (t) {
            var e = C[t] || {};
            return !!e.accountID;
          }),
          (a.clear = function () {
            C = {};
          }),
          (a.$AdsReachFrequencyFlowStore$p_13 = function (t, n) {
            this.updateFieldsForID(
              t.campaignID,
              r("whitelistObjectKeys")(t, n),
            );
          }),
          (a.validateDates = function (t) {
            var e = this.getState(t);
            r("adsReachFrequencyStateGetTimezoneID")(e) &&
              this.setErrors(
                t,
                o("AdsReachFrequencyValidation").getDatesErrors(
                  e.startDate,
                  e.endDate,
                  r("adsReachFrequencyStateGetTimezoneID")(e),
                  r("adsReachFrequencyStateGetCountry")(e),
                  r("getByPath")(e, ["accountInfo", "rf_spec"]),
                  e.campaignSchedule,
                  !!e.isMidCampaignEdit,
                  r("getByPath")(e, ["previous_prediction", "is_io"], !1),
                  o(
                    "AdsReelsTrendingAdsUtils",
                  ).getIsReelsTrendingAdsFromFlowState(e)
                    ? o(
                        "AdsReelsTrendingAdsUtils",
                      ).getMinDurationForRTACampaign(e)
                    : null,
                  e.isHp1 === !0,
                ),
              );
          }),
          (a.$AdsReachFrequencyFlowStore$p_66 = function (t) {
            var e = this.getState(t);
            this.setErrors(
              t,
              o("AdsReachFrequencyValidation").getPlacementErrors(e.placement),
            );
          }),
          (a.$AdsReachFrequencyFlowStore$p_67 = function (t) {
            var e = this.getState(t),
              n = !r("AdsAppUtils").isAppObjective(e.objective),
              a = o("AdsReachFrequencyValidation").getInstagramAccountErrors(
                n,
                e.placement,
                e.instagramDestinationID,
              );
            this.setErrors(t, a);
          }),
          (a.$AdsReachFrequencyFlowStore$p_68 = function (t, n) {
            var e,
              a,
              i,
              l,
              s = this;
            if (n.length === 0) {
              this.$AdsReachFrequencyFlowStore$p_5.delete(t);
              return;
            }
            var u = Date.now(),
              c = o("AdsReachFrequencyConstants").PREDICTION_DELAY,
              d =
                (e =
                  (a = this.$AdsReachFrequencyFlowStore$p_5.get(t)) == null
                    ? void 0
                    : a.timestamp) != null
                  ? e
                  : 0,
              m = d === 0 ? !1 : u - d > c;
            m && this.$AdsReachFrequencyFlowStore$p_5.delete(t);
            var p = n
                .map(function (e) {
                  return e.code + ":" + String(e.message);
                })
                .sort()
                .join("|"),
              _ =
                (i =
                  (l = this.$AdsReachFrequencyFlowStore$p_5.get(t)) == null
                    ? void 0
                    : l.errors
                        .map(function (e) {
                          return e.code + ":" + String(e.message);
                        })
                        .sort()
                        .join("|")) != null
                  ? i
                  : null;
            if (p !== _) {
              var f = this.getState(t);
              (n
                .filter(function (e) {
                  return e.active;
                })
                .forEach(function (e) {
                  r("logReachFrequencyData")(
                    "rf_errors",
                    {
                      rf_campaign_id: s.getCampaignID(),
                      error_code: e.code,
                      error_message: e.message,
                    },
                    f,
                  );
                }),
                this.$AdsReachFrequencyFlowStore$p_5.set(t, {
                  errors: [].concat(n),
                  timestamp: Date.now(),
                }));
            }
          }),
          (a.setErrors = function (t, n) {
            r("observeRuntimeType")(
              n,
              "AdsReachFrequencyFlowStore.setErrors.errors",
            );
            var e = {},
              o = [];
            n.forEach(function (t) {
              (t.active !== void 0 || s(0, 3458),
                t.id !== void 0 || s(0, 3459),
                (e[t.id] = !0),
                t.active && o.push(t));
            });
            var a = this.getState(t).errors || [];
            (a.forEach(function (t) {
              (t.id || s(0, 3460), e[t.id] || o.push(t));
            }),
              this.updateFieldsForID(t, { errors: o }),
              this.$AdsReachFrequencyFlowStore$p_68(t, o));
          }),
          (a.setResetPeriodErrors = function (t, n) {
            this.updateFieldsForID(t, {
              hasResetPeriodError: n,
              isResetPeriodErrorShown: !0,
            });
          }),
          (a.setFrequencyCapErrors = function (t, n) {
            this.updateFieldsForID(t, {
              hasFrequencyCapError: n,
              isFrequencyCapErrorShown: !0,
            });
          }),
          (a.removeErrors = function (t, n) {
            var e = n.map(function (e) {
              return { id: e, active: !1 };
            });
            this.setErrors(t, e);
          }),
          (a.updateFieldsForID = function (t, n) {
            C || s(0, 3461);
            var e = C[t] || {},
              a =
                "instagramDestinationID" in n &&
                !("instagramDestinationV2" in n) &&
                (n.instagramDestinationID !== e.instagramDestinationID ||
                  !o("AdsInstagramUserIdMigrationUtils").isInstagramID(
                    n.instagramDestinationID,
                  )) &&
                r("gkx")("9636");
            C[t] = babelHelpers.extends(
              {},
              e,
              n,
              a ? { instagramDestinationV2: null } : {},
            );
          }),
          (a.resetPrediction = function (t) {
            this.updateFieldsForID(t, {
              predictionBackend: void 0,
              predictionBackendEndpoint: void 0,
              predictionBackendStatus: void 0,
              predictionRequestedBackend: void 0,
              prediction: void 0,
              reservationRequestID: void 0,
            });
          }),
          (a.resetPredictionByCampaignGroupID = function (t) {
            var e = this;
            (r("vulture")("BAKIc3OmVU45PGMbc5znB79lxzY="),
              Object.keys(C).forEach(function (n) {
                e.getState(n).campaignGroupID === t && e.resetPrediction(n);
              }));
          }),
          (a.$AdsReachFrequencyFlowStore$p_14 = function (t) {
            var e = this.getState(t);
            r("adsReachFrequencyStateIsPredictionStale")(e)
              ? (this.resetPrediction(t),
                this.removeErrors(t, [
                  o("AdsReachFrequencyConstants").ReachFrequencyErrorCodes
                    .RESERVATION_BACKEND_FAILED,
                ]))
              : e.previous_prediction &&
                this.updateFieldsForID(t, {
                  prediction: e.previous_prediction,
                });
          }),
          (a.$AdsReachFrequencyFlowStore$p_21 = function (t) {
            var e = this.getState(t),
              n = babelHelpers.extends(
                {},
                e.targeting || {},
                e.placement || {},
              );
            return (u || (u = r("areEqual")))(n, e.targetingSpec)
              ? !1
              : (this.updateFieldsForID(t, {
                  targetingSpec: babelHelpers.extends({}, n),
                  targetingMetaInfo: null,
                  usersCount: null,
                }),
                this.$AdsReachFrequencyFlowStore$p_14(t),
                this.$AdsReachFrequencyFlowStore$p_69(t),
                !0);
          }),
          (a.$AdsReachFrequencyFlowStore$p_48 = function (t, n) {
            var e = this.getState(t);
            (n !== e.isEditingAudience &&
              this.updateFieldsForID(t, { isEditingAudience: n }),
              o(
                "AdsReachFrequencyAdAccountStoreUtils",
              ).isAccountDisabledForAutoPrediction() ||
                this.updateFieldsForID(t, { changedTargeting: !1 }));
          }),
          (a.onChangeRefreshedAudience = function (t, n) {
            var e = r("nullthrows")(this.getCampaignID()),
              o = this.getCurrentState_DO_NOT_USE();
            (n !== o.refreshedAudience &&
              this.updateFieldsForID(e, { refreshedAudience: n }),
              n &&
                (r("AdsReachFrequencyPredictionManager").predict(
                  e,
                  t,
                  r("AdsPlannerConstants").LAST_POINT_INTERPOLATE,
                ),
                this.updateFieldsForID(e, { changedTargeting: !1 })));
          }),
          (a.$AdsReachFrequencyFlowStore$p_64 = function (t, n, a) {
            var e = this.getState(n);
            this.updateFieldsForID(n, { event: a });
            var i = e.selectedGraphMetricsInputField;
            if (i) {
              var l = o("AdsReachFrequencyMetricUtils").getNewMetric(i, a);
              l && this.$AdsReachFrequencyFlowStore$p_43(n, l);
            }
            if (
              a ===
              r("AdsReachFrequencyOptimizationEvents").VIDEO_VIEW_2_SECONDS
            ) {
              var s = [r("AdsAPIDevicePlatform").MOBILE];
              (r("getByPath")(
                e,
                ["placement", "publisher_platforms"],
                [],
              ).includes("audience_network") &&
                s.push(r("AdsAPIDevicePlatform").DESKTOP),
                this.updateFieldsForID(n, {
                  placement: babelHelpers.extends({}, e.placement, {
                    device_platforms: s,
                  }),
                }));
            }
            ([
              r("AdsReachFrequencyOptimizationEvents").VIDEO_VIEW_2_SECONDS,
              r("AdsReachFrequencyOptimizationEvents").VIDEO_VIEW_15_SECONDS,
            ].includes(a) &&
              this.updateFieldsForID(n, { isHigherAverageFrequency: !1 }),
              this.$AdsReachFrequencyFlowStore$p_30(n),
              this.$AdsReachFrequencyFlowStore$p_14(n),
              (this.$AdsReachFrequencyFlowStore$p_2 === !0 &&
                this.$AdsReachFrequencyFlowStore$p_4 !==
                  r("AdsBuyingTypes").RESERVED) ||
                r("AdsReachFrequencyPredictionManager").predict(
                  n,
                  t,
                  r("AdsPlannerConstants").LAST_POINT_INTERPOLATE,
                ));
          }),
          (a.$AdsReachFrequencyFlowStore$p_59 = function (t, n, a) {
            (this.updateFieldsForID(n, { objective: a }),
              a !== r("AdsAPIObjectives").VIDEO_VIEWS
                ? this.$AdsReachFrequencyFlowStore$p_64(
                    t,
                    n,
                    o("AdsReachFrequencyOptimization")
                      .OPTIMIZATION_DEFAULT_EVENT,
                  )
                : this.$AdsReachFrequencyFlowStore$p_14(n));
          }),
          (a.onChangeReachValue = function (t, n, a) {
            var e = this.getState(t);
            n !== e.reachValue &&
              (this.updateFieldsForID(t, { reachValue: n, reprediction: a }),
              r("AdsReachFrequencyEnvironment").isPlanner() &&
                this.updateFieldsForID(t, {
                  objectiveType: o("AdsReachFrequencyConstants").ObjectiveTypes
                    .REACH,
                }),
              this.$AdsReachFrequencyFlowStore$p_14(t));
          }),
          (a.getCampaignID = function () {
            return b;
          }),
          (a.$AdsReachFrequencyFlowStore$p_11 = function (t, n, o) {
            (r("AdsReachFrequencyPredictionManager").predict(t, n, o),
              this.emit());
          }),
          (a.$AdsReachFrequencyFlowStore$p_52 = function (t, n, o, a) {
            (this.updateFieldsForID(t, { tier: o }),
              a !== void 0 &&
                this.updateFieldsForID(t, { developerPredictionBackend: a }),
              r("AdsReachFrequencyPredictionManager").predict(
                t,
                n,
                r("AdsPlannerConstants").LAST_POINT_INTERPOLATE,
              ),
              this.notify());
          }),
          (a.$AdsReachFrequencyFlowStore$p_51 = function (t) {
            r("setTimeout")(function () {
              r("AdsReservationToggleReviewReserveDialogAction").dispatch(
                { campaignID: t, isReviewReserveDialogShown: !1 },
                {
                  line: "3783",
                  module: "AdsReachFrequencyFlowStore.js",
                  moduleID: i.id,
                },
              );
            }, 2e3);
          }),
          (a.getPredictionUpdateSpec = function (t, n, a, i) {
            var e = r("adsReachFrequencyStateGetMinimumReach")(t),
              l = { parsed_target_spec: a.target_spec, objective: a.objective },
              s = babelHelpers.extends({}, n, l),
              u = r("adsReachFrequencyStateGetInterpolatedReach")(n),
              c = {
                budgetValue: n.external_budget,
                externalMinimumBudget: n.external_minimum_budget,
                externalMinimumReach: n.external_minimum_reach,
                holdoutPercentage: n.holdout_percentage || 0,
                impression: n.external_impression,
                lastBudgetValue: n.external_budget,
                lastReachValue: n.external_reach,
                prediction: s,
                predictionBackend: n.prediction_backend,
                predictionBackendEndpoint: n.prediction_backend_endpoint,
                predictionBackendStatus: n.prediction_backend_status,
                predictionRequestedBackend: n.developer_requested_backend,
                previous_prediction: s,
                predictionProgress: null,
                reachValue: u,
                timeOfLastSuccessfulPrediction: i || Date.now(),
                trpAudienceSize: n.grp_audience_size || 0,
                reservationStatus: n.reservation_status,
                reservationRequestID: n.reservation_request_id,
              },
              d = {
                lastCampaignSchedule: a.day_parting_schedule,
                lastDestinationID: t.destinationID,
                lastInstagramDestinationID: t.instagramDestinationID || null,
                lastEndDate: r("DateTime").fromLegacyArgs(
                  a.stop_time * 1e3,
                  r("adsReachFrequencyStateGetTimezoneID")(t),
                ),
                lastStartDate: r("DateTime").fromLegacyArgs(
                  a.start_time * 1e3,
                  r("adsReachFrequencyStateGetTimezoneID")(t),
                ),
                lastStoryEventType: a.story_event_type,
                lastTargetingSpec: a.target_spec,
              },
              m = babelHelpers.extends({}, c, d);
            r("adsReachFrequencyStateHasInitialPredictionRun")(t) ||
              (m = babelHelpers.extends({}, m, {
                objectiveType: o("AdsReachFrequencyConstants").ObjectiveTypes
                  .BUDGET,
              }));
            var p = !!n.interval_frequency_cap,
              _ = p ? n.interval_frequency_cap : n.frequency_cap;
            if (p) {
              var f = n.interval_frequency_cap_reset_period,
                g = f / o("DateConsts").HOUR_PER_DAY;
              m = babelHelpers.extends({}, m, {
                intervalFrequencyCapResetPeriod: g,
                lastIntervalFrequencyCapResetPeriod: g,
              });
            }
            if (
              (_ &&
                (m = babelHelpers.extends({}, m, {
                  frequencyCap: _,
                  lastFrequencyCap: _,
                })),
              a.is_balanced_frequency)
            ) {
              var h = a.target_frequency_reset_period || 0,
                y = h / o("DateConsts").HOUR_PER_DAY;
              m = babelHelpers.extends({}, m, {
                lastIsBalancedFrequency: a.is_balanced_frequency,
                lastTargetFrequency: a.target_frequency,
                lastTargetFrequencyResetPeriod: y,
                isBalancedFrequency: a.is_balanced_frequency,
                targetFrequency: a.target_frequency,
                targetFrequencyResetPeriod: y,
              });
            }
            var C = n.curve_budget_reach;
            if (C) {
              var b = o("AdsReachFrequencyHelper").getStateCurveParams(
                n.curve_budget_reach,
                !!n.is_conversion_goal,
                e,
                n.target_audience_size,
              );
              m = babelHelpers.extends({}, m, b);
            }
            var v = m,
              S = v.budgetReachCurve;
            if (
              !this.hasInitialPredictionRun(t) &&
              S &&
              !t.budgetValue &&
              !r("AdsReachFrequencyEnvironment").isPlanner()
            ) {
              var R = o(
                "AdsRFCustomDefaultCreationUtils",
              ).getDefaultReachCurvePoint(S);
              R &&
                (R.reach || 0 > e) &&
                (m = babelHelpers.extends({}, m, {
                  inputValue: R.budget,
                  budgetValue: R.budget,
                  reachValue: R.reach,
                  impression: R.impression,
                }));
            }
            var L = n.buying_type === r("AdsBuyingTypes").RESERVED;
            return (
              this.hasInitialPredictionRun(t) &&
                L &&
                (m = babelHelpers.extends({}, m, {
                  inputValue: n.external_budget,
                })),
              m
            );
          }),
          (a.$AdsReachFrequencyFlowStore$p_49 = function (t, n, o) {
            if ((this.updateFieldsForID(t, { reservation: n }), o === "PE"))
              this.updateFieldsForID(t, { originalReservationID: n.id });
            else if (o === "PLANNER") {
              var e = this.getState(t),
                a = n.expiration_time;
              (a &&
                (a = r("DateTime")
                  .fromLegacyArgs(a, y)
                  .getUnixTimestampSeconds()),
                this.updateFieldsForID(t, {
                  previous_prediction: babelHelpers.extends(
                    {},
                    e.previous_prediction,
                    { id: n.id, expiration_time: a },
                  ),
                  prediction: babelHelpers.extends({}, e.prediction, {
                    id: n.id,
                    expiration_time: a,
                  }),
                  reservationStatus: r("AdsOrderStatus").IMS_STATUS_RESERVED,
                }));
            }
          }),
          (a.onGetPredictionSuccess = function (t, n, r, o) {
            var e = this.getState(t),
              a = this.getPredictionUpdateSpec(e, n, r, o);
            this.updateFieldsForID(t, a);
          }),
          (a.onSetPredictionPending = function (t, n) {
            this.updateFieldsForID(t, { isPredictionPending: n });
          }),
          (a.$AdsReachFrequencyFlowStore$p_50 = function (t, n) {
            this.updateFieldsForID(t, { isReservationPending: n });
          }),
          (a.$AdsReachFrequencyFlowStore$p_43 = function (t, n) {
            var e = this.getState(t),
              a = r("adsReachFrequencyStateGetInputField")(e);
            this.updateFieldsForID(t, {
              selectedGraphMetricsInputField: n,
              lastInputField: n,
            });
            var i = o("AdsReachFrequencyMetricUtils").toMetric(
              e,
              e.inputValue || 0,
              a,
              n,
            );
            (this.$AdsReachFrequencyFlowStore$p_22(t, n, i, !1, !1),
              this.notify());
          }),
          (a.$AdsReachFrequencyFlowStore$p_69 = function (t) {
            var e = this,
              n = this.getState(t);
            n.targetingSpec &&
              r("isValidTargetingSpec")(n.targetingSpec) &&
              n.accountID &&
              (this.removeErrors(t, [
                o("AdsReachFrequencyConstants").ReachFrequencyErrorCodes
                  .AUDIENCE_TOO_SMALL,
                o("AdsReachFrequencyConstants").ReachFrequencyErrorCodes
                  .AUDIENCE_TOO_LARGE,
              ]),
              this.updateFieldsForID(t, {
                isAudienceEstimateLoading: !0,
                targetingMetaInfo: null,
              }),
              this.notify(),
              r("promiseDone")(
                o("AdsGeoLocationMetaInfoDataSource").getMetaInfo(
                  n.targetingSpec.geo_locations,
                  n.targetingSpec.excluded_geo_locations,
                ),
                function (a) {
                  (e.updateFieldsForID(t, {
                    targetingMetaInfo: babelHelpers.extends({}, a),
                  }),
                    e.validateDates(t),
                    r("promiseDone")(
                      r("estimateTargetingStats")(n.accountID, n.targetingSpec),
                      function (a) {
                        var i,
                          l,
                          s =
                            (i =
                              a == null || (l = a.data) == null
                                ? void 0
                                : l.users) != null
                              ? i
                              : 0;
                        if (
                          (s === 0 &&
                            r("FBLogger")("ads").mustfix(
                              "Estimated audience size should not be 0",
                            ),
                          !(s <= 0))
                        ) {
                          var u = r("adsReachFrequencyStateGetMinimumReach")(n),
                            c =
                              o(
                                "AdsReachFrequencyGKUtils",
                              ).isAccountEligibleForIncreasedCampaignReachLimit() ||
                              o(
                                "AdsReachFrequencyGKUtils",
                              ).isBusinessEligibleForIncreasedCampaignReachLimit() ||
                              o(
                                "AdsReelsTrendingAdsUtils",
                              ).getIsReelsTrendingAdsFromFlowState(n)
                                ? r("AdsReachFrequencyConfig")
                                    .max_reach_extended
                                : r("AdsReachFrequencyConfig").max_reach,
                            d = [
                              r("getAdsReachFrequencyError")(
                                o("AdsReachFrequencyConstants")
                                  .ReachFrequencyErrorCodes.AUDIENCE_TOO_SMALL,
                                s < u,
                                { minimum_reach: u },
                              ),
                              r("getAdsReachFrequencyError")(
                                o("AdsReachFrequencyConstants")
                                  .ReachFrequencyErrorCodes.AUDIENCE_TOO_LARGE,
                                s > c,
                                { maximum_reach: c },
                              ),
                            ];
                          (e.setErrors(t, d),
                            e.updateFieldsForID(t, {
                              isAudienceEstimateLoading: !1,
                            }));
                        }
                      },
                    ));
                },
                function (e) {
                  r("FBLogger")("ads").mustfix("Dao fetch errors(): %s", e);
                },
              ));
          }),
          (a.$AdsReachFrequencyFlowStore$p_53 = function (t) {
            var e = t.campaignID,
              n = o("AdsReachFrequencyGraphUtils").getDrawableCurvePoints(
                t.curveData,
                t.scaleX,
                t.scaleY,
              ),
              a = o("AdsReachFrequencyHelper").getNearestPoint(
                n,
                t.xValue,
                function (e) {
                  return e.data.x;
                },
              ),
              i = this.getState(e),
              l = r("adsReachFrequencyStateGetMinimumReach")(i),
              s = null;
            a.data.reach < l
              ? (s = o("AdsReachFrequencyHelper").getInterpolatedCurvePoint(
                  i.budgetReachCurve,
                  l,
                  function (e) {
                    return e.reach;
                  },
                ))
              : (s = a.data);
            var u = r("adsReachFrequencyStateGetInputField")(i),
              c = o("AdsReachFrequencyMetricUtils").toMetric(
                i,
                s.budget,
                "budget",
                u,
              ),
              d = o("AdsReachFrequencyMetricUtils").toMetric(
                i,
                s.budget,
                "budget",
                "reach",
              );
            (this.updateFieldsForID(e, {
              inputValue: c,
              reachValue: d,
              budgetValue: s.budget,
              impression: s.impression,
            }),
              this.$AdsReachFrequencyFlowStore$p_14(e),
              this.emit(
                o("AdsReachFrequencyConstants").EventEmitterTypes
                  .CURVE_POINT_CHANGED,
              ),
              this.notify());
          }),
          (a.__getDependentStores = function () {
            return [r("AdsAccountStore"), r("AdsPixelConversionStore")];
          }),
          n
        );
      })(r("TypedFluxStore"));
    k.__moduleID = i.id;
    var I = new k();
    l.default = I;
  },
  98,
);
