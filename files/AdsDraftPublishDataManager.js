__d(
  "AdsDraftPublishDataManager",
  [
    "errorCode",
    "fbt",
    "AdAsyncRequestStatus",
    "AdDraftFragmentSource",
    "AdDraftPublishStatuses",
    "AdFLEXConfig",
    "AdsAccountStore",
    "AdsApplicationIDs",
    "AdsApplicationUtils",
    "AdsBroadGeoIntentSurveyQEUtils",
    "AdsBusinessIntegrityReviewStatusAfterAPFChallengeDataProvider",
    "AdsCampaignBudgetSeasonalGuidanceExperimentUtils",
    "AdsDataAtom",
    "AdsDraftAppendPublishErrorDataAction",
    "AdsDraftDraftCloseDataAction",
    "AdsDraftDraftClosedDataAction",
    "AdsDraftDraftPublishCompletedDataAction",
    "AdsDraftDraftPublishFailedErrorDataAction",
    "AdsDraftDraftPublishInProgressDataAction",
    "AdsDraftDraftPublishWillCompleteDataAction",
    "AdsDraftFragmentDataManager",
    "AdsDraftFragmentStore",
    "AdsDraftPublishQPLUserFlowLogging",
    "AdsDraftPublishRealtimeClient",
    "AdsDraftPublishTypes",
    "AdsExperiments2026QEUtils",
    "AdsFragmentsPostPublishMonitoringAction",
    "AdsFragmentsPostPublishMonitoringUtils",
    "AdsGraphAPI",
    "AdsGuidanceAccountSpendLimitPostPublishAction",
    "AdsGuidanceBudgetSeasonalRecommendationPostPublishAction",
    "AdsGuidanceCTXCBOZeroOutcomeBudgetPostPublishAction",
    "AdsGuidanceCTXZeroOutcomeBudgetPostPublishAction",
    "AdsGuidanceNarrowWebsiteCustomAudiencePostPublishAction",
    "AdsGuidanceOutcomeForecasterPFRBudgetPostPublishAction",
    "AdsGuidanceUnderpoweredExperimentPostPublishAction",
    "AdsGuidanceZeroOutcomeBudgetPostPublishAction",
    "AdsMarkRecommendationAppliedAction",
    "AdsPEPublishStartedAction",
    "AdsPERemoveFakePublishIDAction",
    "AdsPPPReliabilityExperimentUtils",
    "AdsPerfInteractionsController",
    "AdsPostPublishGuidanceActivateAction",
    "AdsPostPublishGuidanceCoordinatorUtils",
    "AdsPreflightHVSGuidanceRecommendationPostPublishAction",
    "AdsRecommendationsClearPendingPublishAction",
    "AdsRecommendationsUtils",
    "ClickToWhatsAppCBOPPPGating",
    "ClickToWhatsAppFeatureGating",
    "FBLogger",
    "GraphAPIRetry",
    "JSResource",
    "QPLSharing",
    "adsDraftGetFragmentStatusesFromPublishResponse",
    "adsDraftGetPublishSuccessInfo",
    "adsDraftIsSystemError",
    "adsFormatErrorMessage",
    "adsLogSourceAdObjectIDsForDuplication",
    "adsPELockedAndPublishingSelectors",
    "err",
    "getByPath",
    "getErrorSafe",
    "gkx",
    "ifRequired",
    "isTruthy",
    "promiseDone",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e = ["publish_status"],
      c = ["fragment_statuses"],
      d = ["async_request_set_id"],
      m,
      p = r("requireDeferred")("AdsResolutionFlowLoggingUtils").__setRef(
        "AdsDraftPublishDataManager",
      ),
      _ = 3,
      f = 3,
      g = !1,
      h = new Map();
    function y(e, t) {
      (o(
        "AdsRecommendationsUtils",
      ).getIsCTXZeroOutcomeBudgetPostPublishModalEnabled() &&
        e &&
        (m || (m = r("AdsDataAtom"))).addPostDispatchCallback(function () {
          r("AdsGuidanceCTXZeroOutcomeBudgetPostPublishAction").dispatch(
            { showCTXPostPublishZeroOutcomeBudgetDialog: !0, fragmentSpec: t },
            {
              line: "159",
              module: "AdsDraftPublishDataManager.js",
              moduleID: i.id,
            },
          );
        }),
        o("ClickToWhatsAppCBOPPPGating").isInCTXCBOPostPublishExperiment() &&
          e &&
          (m || (m = r("AdsDataAtom"))).addPostDispatchCallback(function () {
            r("AdsGuidanceCTXCBOZeroOutcomeBudgetPostPublishAction").dispatch(
              {
                showCTXCBOPostPublishZeroOutcomeBudgetDialog: !0,
                fragmentSpec: t,
              },
              {
                line: "170",
                module: "AdsDraftPublishDataManager.js",
                moduleID: i.id,
              },
            );
          }),
        o(
          "AdsRecommendationsUtils",
        ).getIsZeroOutcomeBudgetPostPublishModalEnabled() &&
          e &&
          (m || (m = r("AdsDataAtom"))).addPostDispatchCallback(function () {
            r("AdsGuidanceZeroOutcomeBudgetPostPublishAction").dispatch(
              { showPostPublishZeroOutcomeBudgetDialog: !0, fragmentSpec: t },
              {
                line: "181",
                module: "AdsDraftPublishDataManager.js",
                moduleID: i.id,
              },
            );
          }));
    }
    function C(e, t) {
      (o(
        "AdsRecommendationsUtils",
      ).getIsUnderpoweredExperimentPostPublishModalEnabled() &&
        e &&
        (m || (m = r("AdsDataAtom"))).addPostDispatchCallback(function () {
          r("AdsGuidanceUnderpoweredExperimentPostPublishAction").dispatch(
            {
              showPostPublishUnderpoweredExperimentDialog: !0,
              fragmentSpec: t,
            },
            {
              line: "197",
              module: "AdsDraftPublishDataManager.js",
              moduleID: i.id,
            },
          );
        }),
        o(
          "AdsRecommendationsUtils",
        ).getIsNarrowWebsiteCustomAudiencePostPublishModalEnabled() &&
          e &&
          (m || (m = r("AdsDataAtom"))).addPostDispatchCallback(function () {
            r(
              "AdsGuidanceNarrowWebsiteCustomAudiencePostPublishAction",
            ).dispatch(
              {
                showPostPublishNarrowWebsiteCustomAudienceDialog: !0,
                fragmentSpec: t,
              },
              {
                line: "208",
                module: "AdsDraftPublishDataManager.js",
                moduleID: i.id,
              },
            );
          }),
        o(
          "AdsRecommendationsUtils",
        ).getIsOutcomeForecasterBudgetPostPublishModalEnabled() &&
          e &&
          (m || (m = r("AdsDataAtom"))).addPostDispatchCallback(function () {
            r(
              "AdsGuidanceOutcomeForecasterPFRBudgetPostPublishAction",
            ).dispatch(
              { showPostPublishBudgetDialog: !0, fragmentSpec: t },
              {
                line: "219",
                module: "AdsDraftPublishDataManager.js",
                moduleID: i.id,
              },
            );
          }));
    }
    var b = (function () {
        function t() {
          var e = this;
          ((this.$6 = function (t) {
            var n = t.draftID,
              a = t.isInitialRequestFailure,
              l = t.response;
            (r("ifRequired")("ModelBidForecasterActionTracking", function (e) {
              return e.completeModelBidForecasterPublish(l);
            }),
              r("AdsDraftDraftPublishWillCompleteDataAction").dispatch(
                { draftID: n, response: l },
                {
                  line: "935",
                  module: "AdsDraftPublishDataManager.js",
                  moduleID: i.id,
                },
              ));
            var s = r("adsDraftGetFragmentStatusesFromPublishResponse")(l),
              u = s.map(function (e) {
                return r("AdsDraftFragmentStore").getCached(e.fragment_id);
              }),
              c = s.map(function (e) {
                return r("AdsDraftFragmentStore").getCached(e.fragment_id);
              });
            (o(
              "AdsDraftPublishQPLUserFlowLogging",
            ).appendInferredProductTypeAnnotations(s),
              r("adsLogSourceAdObjectIDsForDuplication")(s),
              r("AdsDraftDraftPublishCompletedDataAction").dispatch(t, {
                line: "954",
                module: "AdsDraftPublishDataManager.js",
                moduleID: i.id,
              }));
            var d = r("AdsAccountStore").getSelectedAccount().getValue();
            if (o("AdsApplicationUtils").isPowerEditor()) {
              if (
                (r("JSResource").loadAll(
                  [
                    r("JSResource")("AdsPEUploadStore").__setRef(
                      "AdsDraftPublishDataManager",
                    ),
                    r("JSResource")(
                      "adsDraftCreateToastCardForPublishComplete",
                    ).__setRef("AdsDraftPublishDataManager"),
                  ],
                  function (s, p) {
                    var _,
                      f,
                      h,
                      b,
                      v,
                      S,
                      R = r("adsDraftGetFragmentStatusesFromPublishResponse")(
                        l,
                      ),
                      L =
                        t.publishRequestError != null
                          ? t.publishRequestError
                          : null,
                      E =
                        L == null || (_ = L.code) == null
                          ? void 0
                          : _.toString(),
                      k =
                        L == null || (f = L.error_subcode) == null
                          ? void 0
                          : f.toString(),
                      I =
                        r("adsDraftIsSystemError")(E) ||
                        r("adsDraftIsSystemError")(k),
                      T = (h = l.publish_error) == null ? void 0 : h.error_code,
                      D =
                        (b = R.find(function (e) {
                          return (
                            e.status !== r("AdAsyncRequestStatus").SUCCESS &&
                            r("adsDraftIsSystemError")(e.error_code)
                          );
                        })) == null
                          ? void 0
                          : b.error_code,
                      x =
                        l == null ||
                        I ||
                        r("adsDraftIsSystemError")(T) ||
                        D != null,
                      $ = l == null ? void 0 : l.async_request_set_id,
                      P = x || g,
                      N = s.getRecommendationData(),
                      M = p(
                        s.getSessionID(),
                        R,
                        $,
                        u,
                        P,
                        d == null ? void 0 : d.account_id,
                        s.getUpdatedAdObjectIds(),
                        !0,
                        t.hasOnsiteEligibleCampaign,
                        N,
                        t.publishRequestError,
                      ),
                      w = R.every(function (e) {
                        var t = e.action;
                        return t === "add";
                      });
                    (N != null && e.$12(N, !P),
                      o(
                        "AdsRecommendationsUtils",
                      ).getIsASLPostPublishModalEnabled() &&
                        (M == null ? void 0 : M.cardType) === "success" &&
                        r(
                          "AdsGuidanceAccountSpendLimitPostPublishAction",
                        ).dispatch(
                          { showPostPublishAccountSpendLimitDialog: !0 },
                          {
                            line: "1043",
                            module: "AdsDraftPublishDataManager.js",
                            moduleID: i.id,
                          },
                        ));
                    var A = c.some(function (e) {
                        return e.ad_object_id == null;
                      }),
                      F = A;
                    if (
                      (A &&
                        o(
                          "AdsPPPReliabilityExperimentUtils",
                        ).isExperimentEnabled() &&
                        !o("AdsPPPReliabilityExperimentUtils").isTest() &&
                        (F = !1),
                      !F)
                    ) {
                      if ((M == null ? void 0 : M.cardType) === "success" && w)
                        (m || (m = r("AdsDataAtom"))).addPostDispatchCallback(
                          function () {
                            r("AdsPostPublishGuidanceActivateAction").dispatch(
                              {
                                active: !0,
                                enabledCards: o(
                                  "AdsPostPublishGuidanceCoordinatorUtils",
                                ).getEnabledPostPublishCards(),
                                fragmentSpec: c,
                                hasFragments: c.length > 0,
                              },
                              {
                                line: "1065",
                                module: "AdsDraftPublishDataManager.js",
                                moduleID: i.id,
                              },
                            );
                          },
                        );
                      else if (
                        (M == null ? void 0 : M.cardType) === "success"
                      ) {
                        var O = o(
                          "ClickToWhatsAppFeatureGating",
                        ).isInCTXEditFlowZOExperiment();
                        (O &&
                          ((
                            m || (m = r("AdsDataAtom"))
                          ).addPostDispatchCallback(function () {
                            r(
                              "AdsGuidanceCTXZeroOutcomeBudgetPostPublishAction",
                            ).dispatch(
                              {
                                showCTXPostPublishZeroOutcomeBudgetDialog: !1,
                                fragmentSpec: c,
                              },
                              {
                                line: "1108",
                                module: "AdsDraftPublishDataManager.js",
                                moduleID: i.id,
                              },
                            );
                          }),
                          m.addPostDispatchCallback(function () {
                            r(
                              "AdsGuidanceCTXCBOZeroOutcomeBudgetPostPublishAction",
                            ).dispatch(
                              {
                                showCTXCBOPostPublishZeroOutcomeBudgetDialog:
                                  !1,
                                fragmentSpec: c,
                              },
                              {
                                line: "1114",
                                module: "AdsDraftPublishDataManager.js",
                                moduleID: i.id,
                              },
                            );
                          })),
                          (O ||
                            o(
                              "AdsBroadGeoIntentSurveyQEUtils",
                            ).isInAnyBroadGeoIntentSurveyExperiment()) &&
                            (
                              m || (m = r("AdsDataAtom"))
                            ).addPostDispatchCallback(function () {
                              r(
                                "AdsPostPublishGuidanceActivateAction",
                              ).dispatch(
                                {
                                  active: !0,
                                  enabledCards: o(
                                    "AdsPostPublishGuidanceCoordinatorUtils",
                                  ).getEnabledEditFlowPostPublishCards(),
                                  fragmentSpec: c,
                                  hasFragments: c.length > 0,
                                },
                                {
                                  line: "1122",
                                  module: "AdsDraftPublishDataManager.js",
                                  moduleID: i.id,
                                },
                              );
                            }));
                      }
                      (o(
                        "AdsFragmentsPostPublishMonitoringUtils",
                      ).getIsFragmentsPostPublishMonitoringEnabled() &&
                        (M == null ? void 0 : M.cardType) === "success" &&
                        (m || (m = r("AdsDataAtom"))).addPostDispatchCallback(
                          function () {
                            r(
                              "AdsFragmentsPostPublishMonitoringAction",
                            ).dispatch(
                              { fragments: c },
                              {
                                line: "1135",
                                module: "AdsDraftPublishDataManager.js",
                                moduleID: i.id,
                              },
                            );
                          },
                        ),
                        y(
                          (M == null ? void 0 : M.cardType) === "success" && w,
                          c,
                        ),
                        o(
                          "AdsCampaignBudgetSeasonalGuidanceExperimentUtils",
                        ).isLowCostBudgetSeasonalRecommendationPPPContainerEnabled() &&
                          (M == null ? void 0 : M.cardType) === "success" &&
                          w &&
                          (m || (m = r("AdsDataAtom"))).addPostDispatchCallback(
                            function () {
                              r(
                                "AdsGuidanceBudgetSeasonalRecommendationPostPublishAction",
                              ).dispatch(
                                {
                                  showPostPublishBudgetSeasonalRecommendationDialog:
                                    !0,
                                  fragmentSpec: c,
                                },
                                {
                                  line: "1154",
                                  module: "AdsDraftPublishDataManager.js",
                                  moduleID: i.id,
                                },
                              );
                            },
                          ),
                        C(
                          (M == null ? void 0 : M.cardType) === "success" && w,
                          c,
                        ));
                    }
                    o(
                      "AdsRecommendationsUtils",
                    ).getIsHVSPostPublishRecommendationEnabled() &&
                      (M == null ? void 0 : M.cardType) === "success" &&
                      r(
                        "AdsPreflightHVSGuidanceRecommendationPostPublishAction",
                      ).dispatch(
                        { shouldShowPostPublishRecommendation: !0 },
                        {
                          line: "1174",
                          module: "AdsDraftPublishDataManager.js",
                          moduleID: i.id,
                        },
                      );
                    {
                      var B =
                        R.length === 3 &&
                        R.every(function (e) {
                          return (
                            e.action === "add" &&
                            e.status === r("AdAsyncRequestStatus").SUCCESS &&
                            (e.source ===
                              r("AdDraftFragmentSource")
                                .LWI_GRADUATION_ITERATION_CREATION_PACKAGE ||
                              e.source ===
                                r("AdDraftFragmentSource")
                                  .IGFA_GRADUATION_CREATION_PACKAGE ||
                              e.source ===
                                r("AdDraftFragmentSource").IGFA_ONBOARDING)
                          );
                        });
                      B &&
                        r("JSResource").loadAll(
                          [
                            r("JSResource")(
                              "AdsLWIGraduationSuccessfulCompletionAction",
                            ).__setRef("AdsDraftPublishDataManager"),
                          ],
                          function (e) {
                            e.dispatch(
                              { shouldShowSuccessfulCompletionDialog: !0 },
                              {
                                line: "1196",
                                module: "AdsDraftPublishDataManager.js",
                                moduleID: i.id,
                              },
                            );
                          },
                        );
                    }
                    g = !1;
                    var W = babelHelpers.extends(
                      {
                        error_code: E,
                        error_subcode: (v = k != null ? k : T) != null ? v : D,
                        error_type: a
                          ? o("AdsDraftPublishTypes").PUBLISH_FAILED_REASONS
                              .INITIAL_REQUEST_FAILURE
                          : o("AdsDraftPublishTypes").PUBLISH_FAILED_REASONS
                              .UNKNOWN,
                        publish_ids: $ != null ? [$] : void 0,
                      },
                      r("adsDraftGetPublishSuccessInfo")(R),
                      { fragment_count: R.length },
                    );
                    r(
                      "AdsPerfInteractionsController",
                    ).addCustomInteractionAnnotation(
                      "am.toast_card.publish",
                      W,
                    );
                    var q;
                    if (
                      ((S = t.publishRequestError) == null
                        ? void 0
                        : S.opes_mids) != null
                    ) {
                      var U = t.publishRequestError;
                      Array.isArray(U.opes_mids) && (q = U.opes_mids);
                    }
                    r("QPLSharing").emitPoint("PUBLISH", "PUBLISH_COMPLETED", {
                      data: {
                        bool: {
                          had_system_error: x,
                          had_validation_error: o(
                            "AdsDraftPublishQPLUserFlowLogging",
                          ).includesValidationError(
                            R.map(function (e) {
                              return e.error_code;
                            }),
                          ),
                        },
                        string: {
                          draft_id: n,
                          overall_publish_error_code: T,
                          publish_request_error_code: E,
                          publish_request_error_subcode: k,
                        },
                        string_array: {
                          fragment_ids: R.map(function (e) {
                            return e.fragment_id;
                          }),
                          fragment_ids_to_ad_object_ids: R.map(function (e) {
                            return e.fragment_id + "_" + e.ad_object_id;
                          }),
                          fragment_ids_to_error_codes: R.map(function (e) {
                            var t;
                            return (
                              e.fragment_id +
                              "_" +
                              ((t = e.error_code) != null ? t : "none")
                            );
                          }),
                          fragment_ids_to_opes_mids: R.map(function (e) {
                            var t;
                            return (
                              e.fragment_id +
                              "_" +
                              ((t = e.opes_mid) != null ? t : "none")
                            );
                          }),
                          opes_mids: q,
                        },
                      },
                    });
                  },
                ),
                r("promiseDone")(
                  r("JSResource")(
                    "adsDraftCreateToastCardForStoppingCellInStudy",
                  )
                    .__setRef("AdsDraftPublishDataManager")
                    .load()
                    .then(function (e) {
                      e(c);
                    }),
                ),
                o(
                  "AdsExperiments2026QEUtils",
                ).getCanSeeVersionControlTestSilent())
              ) {
                var p = [];
                (s.forEach(function (e) {
                  if (e.status === r("AdAsyncRequestStatus").SUCCESS) {
                    var t = r("AdsDraftFragmentStore").getCached(e.fragment_id);
                    t != null && p.push(t);
                  }
                }),
                  p.length > 0 &&
                    r("promiseDone")(
                      r("JSResource")(
                        "adsExperimentsCancelVersionControlTestOnTestedSettingEditPostPublish",
                      )
                        .__setRef("AdsDraftPublishDataManager")
                        .load()
                        .then(function (e) {
                          e(p, d == null ? void 0 : d.account_id);
                        }),
                    ));
              }
              var _ = s
                .filter(function (e) {
                  return e.status === r("AdAsyncRequestStatus").SUCCESS;
                })
                .map(function (e) {
                  return e.ad_object_id;
                });
              if (
                (_.length > 0 &&
                  r("promiseDone")(
                    r("JSResource")("CallExtensionDefaultingOptOutHandler")
                      .__setRef("AdsDraftPublishDataManager")
                      .load()
                      .then(function (e) {
                        e(_);
                      }),
                  ),
                r("gkx")("27406"))
              ) {
                var f = s.filter(function (e) {
                    return e.status === r("AdAsyncRequestStatus").SUCCESS;
                  }),
                  h = r("gkx")("18171")
                    ? f.filter(function (e) {
                        return e.ad_object_type === "ad";
                      })
                    : f,
                  b = h.map(function (e) {
                    return e.ad_object_id;
                  });
                b.length > 0 &&
                  r("promiseDone")(
                    r("JSResource")(
                      "adsMetadataWebsiteMediaStickyPreferencePostPublish",
                    )
                      .__setRef("AdsDraftPublishDataManager")
                      .load()
                      .then(function (e) {
                        e(b);
                      }),
                  );
              }
              if (r("gkx")("23914")) {
                var v = s
                  .filter(function (e) {
                    return e.status === r("AdAsyncRequestStatus").SUCCESS;
                  })
                  .map(function (e) {
                    return e.ad_object_id;
                  });
                v.length > 0 &&
                  r("promiseDone")(
                    r("JSResource")("adsUGCStickyOptOutPostPublish")
                      .__setRef("AdsDraftPublishDataManager")
                      .load()
                      .then(function (e) {
                        e(v);
                      }),
                  );
              }
            }
          }),
            (this.__debug = { dispatchPublishCompletedAction: this.$6 }));
        }
        var n = t.prototype;
        return (
          (n.startPublish = async function (t, n, a, l, s, u, c, d, m) {
            var e = r("ifRequired")(
                "ModelBidForecasterActionTracking",
                function (e) {
                  return e;
                },
              ),
              p = n.flatMap(function (t) {
                var n = r("AdsDraftFragmentStore").getCached(t),
                  o =
                    n == null
                      ? null
                      : e == null
                        ? void 0
                        : e.takeModelBidForecasterPublish(n, t);
                return o == null ? [] : [o];
              });
            o(
              "AdsDraftPublishQPLUserFlowLogging",
            ).registerSharedPointCallbacks();
            var _,
              h = null,
              y = null;
            g = d;
            try {
              var C, b;
              r("QPLSharing").emitPoint(
                "PUBLISH_REQUEST",
                "PUBLISH_DRAFT_API_START",
                {
                  data: {
                    bool: {
                      is_currently_publishing: a,
                      should_publish_immediately: c,
                    },
                    string: { creation_source: u },
                    string_array: { fragment_ids: n },
                  },
                },
              );
              var v =
                (C =
                  r("AdFLEXConfig") == null ||
                  (b = r("AdFLEXConfig").get()) == null ||
                  b.canPublishFragments == null
                    ? void 0
                    : b.canPublishFragments(n)) != null
                  ? C
                  : !0;
              if (!v) {
                (e == null || e.failModelBidForecasterPublish(p),
                  this.$1(
                    t,
                    null,
                    null,
                    n,
                    o("AdsDraftPublishTypes").PUBLISH_FAILED_REASONS
                      .INITIAL_REQUEST_FAILURE,
                  ));
                return;
              }
              var S = o("GraphAPIRetry").postWithRetries_UNSAFE_IDEMPOTENT_ONLY(
                o("AdsGraphAPI")
                  .get(i.id)
                  .object("draft_id", t)
                  .edge("publish"),
                babelHelpers.extends({ fragments: n }, l),
                f,
                function (e) {
                  var t = e.code === 1 && e.error_subcode === 1357045;
                  return (t && (y = !0), t);
                },
              );
              if (m != null)
                try {
                  m(n);
                } catch (e) {
                  r("FBLogger")("ads")
                    .catching(e instanceof Error ? e : r("err")(String(e)))
                    .warn("Publish submission observer failed");
                }
              var R = await S;
              if (((_ = this.$2(R)), R.success)) {
                if (R.async_request_set_id == null)
                  throw r("err")("failed to get async publish id.");
              } else throw r("err")("publish failed to start on backend.");
              ((h = R.async_request_set_id),
                e == null || e.bindModelBidForecasterPublish(h, p));
              var L = this.$2(R).publish_status;
              if (
                (L != null &&
                  o("AdsDraftPublishRealtimeClient").isPublishStatusFinished(
                    L.status,
                  ) &&
                  (e == null ||
                    e.completeModelBidForecasterPublish(
                      babelHelpers.extends({}, L, { async_request_set_id: h }),
                    )),
                h != null)
              ) {
                var E;
                o("AdsDraftPublishRealtimeClient").updatePublishStatus(
                  h,
                  (E = R.publish_status) == null ? void 0 : E.status,
                  !0,
                );
              }
              if (
                (r("AdsPEPublishStartedAction").dispatch(
                  {
                    asyncRequestSetID: h,
                    fakePublishID: s,
                    fragmentIDs: n,
                    object_creation_source: u,
                    immediate: c,
                  },
                  {
                    line: "354",
                    module: "AdsDraftPublishDataManager.js",
                    moduleID: i.id,
                  },
                ),
                !a)
              ) {
                var k;
                r("AdsDraftDraftPublishInProgressDataAction").dispatch(
                  {
                    adsApplicationID: r("AdsApplicationIDs").ADS_POWER_EDITOR,
                    draftID: t,
                    response: (k = _) == null ? void 0 : k.publish_status,
                  },
                  {
                    line: "362",
                    module: "AdsDraftPublishDataManager.js",
                    moduleID: i.id,
                  },
                );
              }
              r("QPLSharing").emitPoint(
                "PUBLISH_REQUEST",
                "PUBLISH_DRAFT_API_END",
                {
                  data: {
                    string: { async_request_set_id: h, creation_source: u },
                    bool: {
                      has_retried_after_empty_response: y,
                      is_currently_publishing: a,
                      should_publish_immediately: c,
                    },
                    string_array: { fragment_ids: n },
                  },
                },
              );
            } catch (o) {
              if (
                (e == null || e.failModelBidForecasterPublish(p),
                r("QPLSharing").emitPoint(
                  "PUBLISH_REQUEST",
                  "PUBLISH_DRAFT_API_ERROR",
                  {
                    data: {
                      string: { creation_source: u, error_message: o.message },
                      bool: {
                        has_retried_after_empty_response: y,
                        is_currently_publishing: a,
                        should_publish_immediately: c,
                      },
                      string_array: { fragment_ids: n },
                    },
                  },
                ),
                r("AdsPERemoveFakePublishIDAction").dispatch(
                  { fakePublishID: s },
                  {
                    line: "404",
                    module: "AdsDraftPublishDataManager.js",
                    moduleID: i.id,
                  },
                ),
                a)
              ) {
                if (
                  r(
                    "AdsBusinessIntegrityReviewStatusAfterAPFChallengeDataProvider",
                  )().isApprovedByReviewer &&
                  (o == null ? void 0 : o.error_subcode) === 1945012
                )
                  return;
                r("AdsDraftAppendPublishErrorDataAction").dispatch(
                  { error: o },
                  {
                    line: "416",
                    module: "AdsDraftPublishDataManager.js",
                    moduleID: i.id,
                  },
                );
              } else this.$3(t, h, o, n);
              return;
            }
            if (!(a || _.publish_status != null))
              try {
                o(
                  "AdsDraftPublishRealtimeClient",
                ).bufferUntilPublishStatusFetched();
                var I = (await this.$4(t, [h]))[0];
                r("AdsDraftDraftPublishInProgressDataAction").dispatch(
                  {
                    adsApplicationID: r("AdsApplicationIDs").ADS_POWER_EDITOR,
                    draftID: t,
                    response: I,
                  },
                  {
                    line: "442",
                    module: "AdsDraftPublishDataManager.js",
                    moduleID: i.id,
                  },
                );
              } catch (e) {
                this.$1(
                  t,
                  r("getErrorSafe")(e),
                  { async_request_set_id: _.async_request_set_id },
                  n,
                  o("AdsDraftPublishTypes").PUBLISH_FAILED_REASONS
                    .FETCH_PUBLISH_STATUS_FAILURE,
                );
              }
          }),
          (n.$5 = async function (t) {
            if (!r("isTruthy")(t) || t.length === 0) return !1;
            var e = r("AdsAccountStore").getSelectedAccount().getValue();
            if (!r("isTruthy")(e)) return !1;
            var n = await o("AdsGraphAPI")
              .get(i.id)
              .objects("campaign", t)
              .get({ fields: ["promoted_object"] })
              .then(function (e) {
                return t.reduce(function (t, n) {
                  var r;
                  return (
                    t ||
                    (e != null
                      ? ((r = e[n]) == null ||
                        (r = r.promoted_object) == null ||
                        (r = r.omnichannel_object) == null ||
                        (r = r.onsite) == null ||
                        (r = r.at(0)) == null
                          ? void 0
                          : r.onboarding_state) != null
                      : !1)
                  );
                }, !1);
              })
              .catch(function (e) {
                return !1;
              });
            return n;
          }),
          (n.$3 = async function (t, n, a, i) {
            var e = null;
            try {
              var l;
              e = n != null ? (await this.$4(t, [n]))[0] : null;
              var s = (l = e) == null ? void 0 : l.status;
              e != null && s === r("AdDraftPublishStatuses").FAILED
                ? this.$6({
                    adsApplicationID: r("AdsApplicationIDs").ADS_POWER_EDITOR,
                    ancestorIDs: null,
                    draftID: t,
                    fragmentIDs: i,
                    isInitialRequestFailure: !0,
                    publishRequestError: a,
                    response: e,
                    willCloseDraft: !1,
                  })
                : this.$1(
                    t,
                    a,
                    e,
                    i,
                    o("AdsDraftPublishTypes").PUBLISH_FAILED_REASONS
                      .INITIAL_REQUEST_FAILURE,
                  );
            } catch (n) {
              this.$1(
                t,
                r("getErrorSafe")(n),
                e,
                i,
                o("AdsDraftPublishTypes").PUBLISH_FAILED_REASONS
                  .FETCH_PUBLISH_STATUS_FAILURE,
              );
            }
          }),
          (n.startCreateFragmentAndPublish = async function (
            t,
            n,
            a,
            l,
            s,
            u,
            c,
            d,
          ) {
            (o(
              "AdsDraftPublishQPLUserFlowLogging",
            ).registerSharedPointCallbacks(),
              r("QPLSharing").emitPoint(
                "PUBLISH_REQUEST",
                "CREATE_AND_PUBLISH_DRAFT_API_START",
                {
                  data: {
                    bool: {
                      is_currently_publishing: l,
                      should_publish_immediately: c,
                    },
                    string: { creation_source: u },
                  },
                },
              ));
            var e = r("ifRequired")(
                "ModelBidForecasterActionTracking",
                function (e) {
                  return e;
                },
              ),
              m = e == null ? void 0 : e.takeModelBidForecasterPublish(n, null),
              p = m == null ? [] : [m],
              _ = [a],
              f = null;
            g = d;
            try {
              var h = await r("AdsDraftFragmentDataManager").createAndPublish(
                t,
                n,
                a,
                r("AdsApplicationIDs").ADS_POWER_EDITOR,
              );
              ((f = h.async_request_set_id),
                e == null || e.bindModelBidForecasterPublish(f, p));
              var y = this.$2(h).publish_status;
              return (
                y != null &&
                  o("AdsDraftPublishRealtimeClient").isPublishStatusFinished(
                    y.status,
                  ) &&
                  (e == null ||
                    e.completeModelBidForecasterPublish(
                      babelHelpers.extends({}, y, { async_request_set_id: f }),
                    )),
                r("QPLSharing").emitPoint(
                  "PUBLISH_REQUEST",
                  "CREATE_AND_PUBLISH_DRAFT_API_END",
                  {
                    data: {
                      string: { async_request_set_id: f, creation_source: u },
                      bool: {
                        is_currently_publishing: l,
                        should_publish_immediately: c,
                      },
                    },
                  },
                ),
                this.$7(t, _, l, s, u, c, h)
              );
            } catch (n) {
              return (
                e == null || e.failModelBidForecasterPublish(p),
                r("QPLSharing").emitPoint(
                  "PUBLISH_REQUEST",
                  "CREATE_AND_PUBLISH_DRAFT_API_ERROR",
                  {
                    data: {
                      string: { creation_source: u, error_message: n.message },
                      bool: {
                        is_currently_publishing: l,
                        should_publish_immediately: c,
                      },
                    },
                  },
                ),
                r("AdsPERemoveFakePublishIDAction").dispatch(
                  { fakePublishID: s },
                  {
                    line: "671",
                    module: "AdsDraftPublishDataManager.js",
                    moduleID: i.id,
                  },
                ),
                l
                  ? r("AdsDraftAppendPublishErrorDataAction").dispatch(
                      { error: n },
                      {
                        line: "673",
                        module: "AdsDraftPublishDataManager.js",
                        moduleID: i.id,
                      },
                    )
                  : this.$3(t, f, n, _),
                n
              );
            }
          }),
          (n.$7 = async function (t, n, a, l, s, u, c) {
            var e = this.$2(c),
              d = c.async_request_set_id;
            if (c.success && d != null)
              (r("AdsPEPublishStartedAction").dispatch(
                {
                  asyncRequestSetID: d,
                  fakePublishID: l,
                  fragmentIDs: n,
                  object_creation_source: s,
                  immediate: u,
                },
                {
                  line: "704",
                  module: "AdsDraftPublishDataManager.js",
                  moduleID: i.id,
                },
              ),
                a ||
                  r("AdsDraftDraftPublishInProgressDataAction").dispatch(
                    {
                      adsApplicationID: r("AdsApplicationIDs").ADS_POWER_EDITOR,
                      draftID: t,
                      response: e.publish_status,
                    },
                    {
                      line: "712",
                      module: "AdsDraftPublishDataManager.js",
                      moduleID: i.id,
                    },
                  ));
            else if (c.success) {
              if (d == null) throw r("err")("failed to get async publish id.");
            } else throw r("err")("publish failed to start on backend.");
            if (!a && e.publish_status != null)
              try {
                o(
                  "AdsDraftPublishRealtimeClient",
                ).bufferUntilPublishStatusFetched();
                var m = (await this.$4(t, [d]))[0];
                r("AdsDraftDraftPublishInProgressDataAction").dispatch(
                  {
                    adsApplicationID: r("AdsApplicationIDs").ADS_POWER_EDITOR,
                    draftID: t,
                    response: m,
                  },
                  {
                    line: "736",
                    module: "AdsDraftPublishDataManager.js",
                    moduleID: i.id,
                  },
                );
              } catch (a) {
                this.$1(
                  t,
                  r("getErrorSafe")(a),
                  { async_request_set_id: e.async_request_set_id },
                  n,
                  o("AdsDraftPublishTypes").PUBLISH_FAILED_REASONS
                    .FETCH_PUBLISH_STATUS_FAILURE,
                );
              }
            return c;
          }),
          (n.fetchAndDispatchPublishStatus = async function (t, n) {
            var e = this,
              r;
            try {
              var a = o(
                  "adsPELockedAndPublishingSelectors",
                ).adsPELockedIDsSelector(),
                i = await this.$5(a == null ? void 0 : a.toArray());
              if (n.length > 0) {
                var l = await this.$4(t, n);
                return (
                  (r = l.filter(Boolean)),
                  l
                    .map(function (n) {
                      return e.$8(t, n, a, i);
                    })
                    .every(function (e) {
                      return e;
                    })
                );
              } else return !0;
            } catch (e) {
              if (r != null) for (var s of r) this.$9(t, e, s);
              else await this.$9(t, e, null);
              return !0;
            }
          }),
          (n.$2 = function (n) {
            var t = n.publish_status,
              r = babelHelpers.objectWithoutPropertiesLoose(n, e),
              o = r,
              a = this.$10(t);
            return (a != null && (o.publish_status = a), o);
          }),
          (n.$10 = function (t) {
            if (t == null) return t;
            var e = t.fragment_statuses,
              n = babelHelpers.objectWithoutPropertiesLoose(t, c),
              r = n;
            return (e != null && (r.fragment_statuses = { data: e }), r);
          }),
          (n.$8 = function (t, n, a, l) {
            if (!n) return !1;
            r("AdsDraftDraftPublishInProgressDataAction").dispatch(
              {
                adsApplicationID: r("AdsApplicationIDs").ADS_POWER_EDITOR,
                draftID: t,
                response: n,
              },
              {
                line: "838",
                module: "AdsDraftPublishDataManager.js",
                moduleID: i.id,
              },
            );
            var e = n.status,
              s = o("AdsDraftPublishRealtimeClient").isPublishStatusFinished(e);
            return (
              o("AdsDraftPublishQPLUserFlowLogging").logToAllPublishUserFlows({
                bool: { has_used_polling: !0 },
                string: { last_polling_response_status: e },
              }),
              r("AdsPerfInteractionsController").addCustomInteractionAnnotation(
                "am.toast_card.publish",
                { has_used_polling: !0, last_polling_response_status: e },
              ),
              s &&
                this.handlePublishCompleted(
                  t,
                  n,
                  a,
                  e !== r("AdDraftPublishStatuses").PRE_PUBLISH,
                  l,
                ),
              s
            );
          }),
          (n.handlePublishCompleted = function (t, n, o, a, i) {
            (this.$6({
              adsApplicationID: r("AdsApplicationIDs").ADS_POWER_EDITOR,
              ancestorIDs: o,
              draftID: t,
              isInitialRequestFailure: !1,
              response: n,
              willCloseDraft: !0,
              hasOnsiteEligibleCampaign: i,
            }),
              a && this.$11(t, n, o));
          }),
          (n.$11 = function (t, n, o) {
            var e = r("adsDraftGetFragmentStatusesFromPublishResponse")(
                n,
              ).filter(function (e) {
                return e.status === r("AdAsyncRequestStatus").SUCCESS;
              }),
              a = e.map(function (e) {
                return e.fragment_id;
              }),
              l = e.map(function (e) {
                return e.ad_object_id;
              });
            r("AdsDraftDraftCloseDataAction").dispatch(
              {
                adsApplicationID: r("AdsApplicationIDs").ADS_POWER_EDITOR,
                ancestorIDs: o,
                draftID: t,
                fragmentIDs: a,
                publishedObjectIDs: l,
              },
              {
                line: "920",
                module: "AdsDraftPublishDataManager.js",
                moduleID: i.id,
              },
            );
          }),
          (n.$1 = function (t, n, a, l, s) {
            var e = this;
            (r("ifRequired")("ModelBidForecasterActionTracking", function (e) {
              return e.failModelBidForecasterPublishRequest(
                a == null ? void 0 : a.async_request_set_id,
              );
            }),
              r("AdsDraftDraftPublishFailedErrorDataAction").dispatch(
                {
                  draftID: t,
                  error: n,
                  failureReason: s,
                  fragmentIDs: l,
                  response: a,
                },
                {
                  line: "1432",
                  module: "AdsDraftPublishDataManager.js",
                  moduleID: i.id,
                },
              ));
            var u = r("AdsAccountStore").getSelectedAccount().getValue();
            o("AdsApplicationUtils").isPowerEditor() &&
              r("JSResource").loadAll(
                [
                  r("JSResource")("AdsPEUploadStore").__setRef(
                    "AdsDraftPublishDataManager",
                  ),
                  r("JSResource")(
                    "adsDraftCreateToastCardForPublishFailure",
                  ).__setRef("AdsDraftPublishDataManager"),
                ],
                function (o, i) {
                  var c = n == null ? void 0 : n.code,
                    d = n == null ? void 0 : n.error_subcode,
                    m =
                      r("adsDraftIsSystemError")(c) ||
                      r("adsDraftIsSystemError")(d);
                  (i(o.getSessionID(), a, m || g, n, u), (g = !1));
                  var p = o.getRecommendationData();
                  p != null && e.$12(p, !1);
                  var _ = { error_code: String(c), error_subcode: String(d) },
                    f = babelHelpers.extends({}, _, { error_type: s });
                  r(
                    "AdsPerfInteractionsController",
                  ).addCustomInteractionAnnotation("am.toast_card.publish", f);
                  var h;
                  if ((n == null ? void 0 : n.opes_mids) != null) {
                    var y = n;
                    Array.isArray(y.opes_mids) && (h = y.opes_mids);
                  }
                  r("QPLSharing").emitPoint("PUBLISH", "PUBLISH_FAILED", {
                    data: {
                      bool: {
                        had_system_error: m,
                        had_validation_error: n != null && !m,
                      },
                      string: babelHelpers.extends({}, _, { draft_id: t }),
                      string_array: { fragment_ids: l, opes_mids: h },
                    },
                  });
                },
              );
          }),
          (n.$4 = function (t, n) {
            var e = [
                "async_request_set_id",
                "canceled_count",
                "error_count",
                "in_progress_count",
                "initial_count",
                "publish_error",
                "status",
                "success_count",
                "total_count",
                "fragment_statuses",
              ],
              a = "U",
              l = o("GraphAPIRetry").getWithRetries(
                o("AdsGraphAPI")
                  .get(i.id)
                  .root("addraft_" + t)
                  .edge("addraft_publish_statuses"),
                { async_request_set_ids: n, fields: e, date_format: a },
                _,
              ),
              s = l.then(function (e) {
                return r("getByPath")(e, ["data"]);
              });
            return r("gkx")("28687")
              ? s.then(function (e) {
                  return Array.isArray(e)
                    ? e.map(function (e) {
                        if (e == null) return e;
                        var t = e.async_request_set_id,
                          n = babelHelpers.objectWithoutPropertiesLoose(e, d);
                        if (t == null)
                          return babelHelpers.extends({}, n, {
                            async_request_set_id: t,
                          });
                        var r = String(t);
                        return (
                          o(
                            "AdsDraftPublishRealtimeClient",
                          ).updatePublishStatus(r, n.status),
                          babelHelpers.extends({}, n, {
                            async_request_set_id: r,
                          })
                        );
                      })
                    : e;
                })
              : s.then(function (e) {
                  if (Array.isArray(e))
                    for (var t of e) {
                      var n = t == null ? void 0 : t.async_request_set_id;
                      n != null &&
                        o("AdsDraftPublishRealtimeClient").updatePublishStatus(
                          n,
                          t == null ? void 0 : t.status,
                        );
                    }
                  return e;
                });
          }),
          (n.$9 = function (t, n, a) {
            ((n.message = u._(/*BTDS*/ "", [
              u._param(
                "original error message",
                "[" + r("adsFormatErrorMessage")(n) + "]",
              ),
            ])),
              (n.error_subcode = 1792080),
              this.$1(
                t,
                n,
                a,
                null,
                o("AdsDraftPublishTypes").PUBLISH_FAILED_REASONS
                  .FETCH_PUBLISH_STATUS_FAILURE,
              ));
          }),
          (n.$12 = function (t, n) {
            var e,
              o,
              a = t.isOneClickApply,
              l = t.recommendationId,
              s = t.recommendationSource;
            if (l != null) {
              n &&
                r("AdsMarkRecommendationAppliedAction").dispatch(
                  {
                    recommendationId: l,
                    isOneClickApplyOnSYD: a === !0 && s === "guidance_hub_v3",
                  },
                  {
                    line: "1637",
                    module: "AdsDraftPublishDataManager.js",
                    moduleID: i.id,
                  },
                );
              var u =
                (e =
                  (o = r("AdsAccountStore").getSelectedAccount().getValue()) ==
                  null
                    ? void 0
                    : o.account_id) != null
                  ? e
                  : "0";
              (p.onReadyImmediately(function (e) {
                new e().logPublishSuccessOrFailure(
                  t.adObjectIDs,
                  t.recommendationHash,
                  s,
                  t.recommendationType,
                  n,
                  u,
                  a === !0 ? "one_click_apply" : null,
                  t.resolutionSubtype,
                );
              }),
                r("AdsRecommendationsClearPendingPublishAction").dispatch(
                  {},
                  {
                    line: "1664",
                    module: "AdsDraftPublishDataManager.js",
                    moduleID: i.id,
                  },
                ));
            }
          }),
          (n.close = function (t, n, a, l) {
            if (!h.get(t)) {
              h.set(t, !0);
              var e = o("AdsGraphAPI")
                .get(i.id)
                .object("draft_id", t)
                .edge("close")
                .post({ source: l });
              r("promiseDone")(
                e,
                function (e) {
                  (h.set(t, !1),
                    r("AdsDraftDraftClosedDataAction").dispatch(
                      {
                        adsApplicationID:
                          r("AdsApplicationIDs").ADS_POWER_EDITOR,
                        draftID: t,
                        publishedObjectIDs: n,
                        fragmentIDs: a,
                      },
                      {
                        line: "1693",
                        module: "AdsDraftPublishDataManager.js",
                        moduleID: i.id,
                      },
                    ));
                },
                function (e) {
                  h.set(t, !1);
                },
              );
            }
          }),
          t
        );
      })(),
      v = new b();
    l.default = v;
  },
  226,
);
