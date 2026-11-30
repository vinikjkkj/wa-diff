__d(
  "AdsReachFrequencyPredictionManager",
  [
    "errorCode",
    "errorDesc",
    "AdsAPIObjectives",
    "AdsAdgroupStoreUtils",
    "AdsBuyingTypes",
    "AdsCFActiveCampaignIDStore",
    "AdsCFCampaignCreationMode",
    "AdsCFCampaignCreationModeStore",
    "AdsCFCampaignStateUtils",
    "AdsCreationRfSetPredictionIdDataAction",
    "AdsDataAtom",
    "AdsError",
    "AdsInterfacesLogger",
    "AdsPlannerChangeMetricDataAction",
    "AdsPlannerConstants",
    "AdsPlannerCurrencyConverter",
    "AdsPredictionDataManager",
    "AdsPromotableAppStore",
    "AdsReachFrequencyConstants",
    "AdsReachFrequencyFlowActions",
    "AdsReachFrequencyFlowSetPredictionPendingAction",
    "AdsReachFrequencyFlowStore",
    "AdsReachFrequencyHandlePredictionFailureAction",
    "AdsReachFrequencyLoggingConstants",
    "AdsReachFrequencyMetricUtils",
    "AdsReachFrequencyOptimizationUtils",
    "AdsReachFrequencySavePreviousPointAction",
    "AdsUEditorCampaignRFChangeDestinationAction",
    "AdsUEditorCampaignReachFrequencyFlowSetPredictionIdAction",
    "AdsUEditorHostIDs",
    "ReachFrequencyEstimatesClient",
    "adsCFCampaignStateSelector",
    "adsReachFrequencyStateGetEvent",
    "adsReachFrequencyStateGetMinimumReach",
    "adsReachFrequencyStateGetNullableObjective",
    "adsReachFrequencyStateGetPredictionAPISpec",
    "adsReachFrequencyStateHasInitialPredictionRun",
    "adsReachFrequencyStateIsConversionGoal",
    "adsReachFrequencyStateIsErrorPresent",
    "adsStorePromiseAsyncGetForSyncStore",
    "getAdsReachFrequencyError",
    "getByPath",
    "isEmpty",
    "logVultureJSDeadCodeUsage",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l, s, u) {
    "use strict";
    var e,
      c,
      d = (function () {
        function t() {
          var e = this;
          ((this.$4 = function (t, a, l, s, u, c, d) {
            if (a === e.$1.get(t)) {
              var m = r("AdsCFCampaignCreationModeStore").getState();
              if (
                m &&
                m.creationMode === r("AdsCFCampaignCreationMode").USING_EXISTING
              ) {
                var p = r("AdsCFActiveCampaignIDStore").getState(),
                  _ = r("adsCFCampaignStateSelector")(),
                  f = o("AdsCFCampaignStateUtils").getFirstSelectedRecord(_, p);
                if (f.rf_prediction_id != null && f.rf_prediction_id !== "")
                  return;
              }
              var g = n("AdsReachFrequencyFlowStore"),
                h = g.getState(t),
                y = h.buyingType === r("AdsBuyingTypes").RESERVED;
              y &&
                r("AdsReachFrequencyFlowSetPredictionPendingAction").dispatch(
                  { campaignID: t, isPending: !1 },
                  {
                    line: "293",
                    module: "AdsReachFrequencyPredictionManager.js",
                    moduleID: i.id,
                  },
                );
              var C = r("adsReachFrequencyStateHasInitialPredictionRun")(h);
              (C ||
                g.updateFieldsForID(t, {
                  objectiveType: o("AdsReachFrequencyConstants").ObjectiveTypes
                    .BUDGET,
                }),
                g.removeErrors(t, [
                  o("AdsReachFrequencyConstants").ReachFrequencyErrorCodes
                    .PREDICTION_BACKEND_FAILED,
                ]),
                o("AdsReachFrequencyFlowActions").getPredictionSuccess(
                  t,
                  u,
                  c,
                  Date.now(),
                  h.auctionEntryOptionIndex,
                  s,
                  d,
                ),
                e.$6(h),
                g.getState(t).link || e.$7(g.getState(t).objective, t, u));
              var b = g.isCreateFlow();
              b &&
                r("AdsCreationRfSetPredictionIdDataAction").dispatch(
                  { predictionID: u.id },
                  {
                    line: "336",
                    module: "AdsReachFrequencyPredictionManager.js",
                    moduleID: i.id,
                  },
                );
              var v = u.destination_id,
                S = u.instagram_destination_id,
                R = u.instagram_destination_id_v2;
              if (
                (y && !C
                  ? r("promiseDone")(
                      o("AdsAdgroupStoreUtils").loadAdgroupIDsInCampaigns([t]),
                      function (e) {
                        r(
                          "AdsUEditorCampaignReachFrequencyFlowSetPredictionIdAction",
                        ).dispatch(
                          {
                            adgroupIDs: e,
                            campaignIDs: [t],
                            destinationID: v,
                            hostID: r("AdsUEditorHostIDs").EDITING,
                            instagramDestinationID: S,
                            instagramUserID: R,
                            predictionID: u.id,
                            shouldUpdateInitialDraftAdgroupObjectStorySpec: !0,
                          },
                          {
                            line: "350",
                            module: "AdsReachFrequencyPredictionManager.js",
                            moduleID: i.id,
                          },
                        );
                      },
                    )
                  : r(
                      "AdsUEditorCampaignReachFrequencyFlowSetPredictionIdAction",
                    ).dispatch(
                      {
                        adgroupIDs: [],
                        campaignIDs: [t],
                        destinationID: v,
                        hostID: r("AdsUEditorHostIDs").EDITING,
                        instagramDestinationID: S,
                        instagramUserID: R,
                        predictionID: u.id,
                        shouldUpdateInitialDraftAdgroupObjectStorySpec: !1,
                      },
                      {
                        line: "363",
                        module: "AdsReachFrequencyPredictionManager.js",
                        moduleID: i.id,
                      },
                    ),
                l.interpolateMode === "interpolate")
              ) {
                var L = l.metric,
                  E = l.value;
                (l.planCurrency != null &&
                  l.planCurrency !== "" &&
                  L === "budget" &&
                  (E = r("AdsPlannerCurrencyConverter").getInCurrency(
                    E,
                    l.planCurrency,
                    r("getByPath")(
                      h,
                      ["accountInfo", "currency"],
                      r("AdsPlannerConstants").DEFAULT_CURRENCY,
                    ),
                  )),
                  r("AdsPlannerChangeMetricDataAction").dispatch(
                    {
                      campaignID: t,
                      metric: L,
                      metricValue: E,
                      shouldCorrect: !0,
                      shouldPredict: !1,
                    },
                    {
                      line: "389",
                      module: "AdsReachFrequencyPredictionManager.js",
                      moduleID: i.id,
                    },
                  ));
              }
              g.updateFieldsForID(t, { failedPredictionID: null });
            }
          }),
            (this.$5 = function (t, n, a, l, s) {
              var c, d, m;
              n === e.$1.get(t) &&
                (r("AdsInterfacesLogger").log({
                  eventName: "prediction_backend_failed",
                  eventCategory: o("AdsReachFrequencyLoggingConstants")
                    .RF_FRONT_END_ERROR,
                }),
                r("AdsReachFrequencyHandlePredictionFailureAction").dispatch(
                  {
                    campaignID: t,
                    errors: [
                      {
                        id: o("AdsReachFrequencyConstants")
                          .ReachFrequencyErrorCodes.PREDICTION_BACKEND_FAILED,
                        active: !0,
                        code: (c = l.error_subcode) != null ? c : 1885300,
                        message:
                          (d = l.error_user_msg) != null
                            ? d
                            : u._(function (e, t) {
                                return e._(/*BTDS*/ "");
                              }, {}),
                        title: (m = l.error_user_title) != null ? m : "",
                        priority: 10,
                      },
                    ],
                    failedPredictionID: r("getByPath")(
                      l,
                      ["error_data", "rf_prediction_id"],
                      "-",
                    ),
                  },
                  {
                    line: "502",
                    module: "AdsReachFrequencyPredictionManager.js",
                    moduleID: i.id,
                  },
                ));
            }),
            (this.$1 = new Map()),
            (this.$2 = new Map()));
        }
        var a = t.prototype;
        return (
          (a.cancelPrediction = function (n) {
            var t;
            this.$1.set(n, ((t = this.$1.get(n)) != null ? t : 0) + 1);
            var o = this.$2.get(n);
            (o != null && window.clearTimeout(o),
              (e || (e = r("AdsDataAtom"))).addPostDispatchCallback(
                function () {
                  return r(
                    "AdsReachFrequencyFlowSetPredictionPendingAction",
                  ).dispatch(
                    { campaignID: n, isPending: !1 },
                    {
                      line: "95",
                      module: "AdsReachFrequencyPredictionManager.js",
                      moduleID: i.id,
                    },
                  );
                },
              ));
          }),
          (a.predict = function (n, a, l) {
            var t,
              s = this,
              u = this.$2.get(n);
            u != null && window.clearTimeout(u);
            var c = ((t = this.$1.get(n)) != null ? t : 0) + 1;
            this.$1.set(n, c);
            var d = Date.now();
            (r("AdsReachFrequencyFlowStore").resetPrediction(n),
              (e || (e = r("AdsDataAtom"))).addPostDispatchCallback(
                function () {
                  return r(
                    "AdsReachFrequencyFlowSetPredictionPendingAction",
                  ).dispatch(
                    { campaignID: n, isPending: !0 },
                    {
                      line: "123",
                      module: "AdsReachFrequencyPredictionManager.js",
                      moduleID: i.id,
                    },
                  );
                },
              ),
              (u = window.setTimeout(
                function () {
                  return s.$3(n, a, l, d, c);
                },
                a === "AdsReachFrequencyFlow.REFRESH_PREDICTION"
                  ? o("AdsReachFrequencyConstants").SHORT_PREDICTION_DELAY
                  : o("AdsReachFrequencyConstants").PREDICTION_DELAY,
              )),
              this.$2.set(n, u));
          }),
          (a.$3 = function (t, a, i, l, s) {
            var e = this;
            this.$2.set(t, null);
            var u = n("AdsReachFrequencyFlowStore");
            (u.validateDates(t),
              u.removeErrors(t, [
                o("AdsReachFrequencyConstants").ReachFrequencyErrorCodes
                  .PREDICTION_BACKEND_FAILED,
                o("AdsReachFrequencyConstants").ReachFrequencyErrorCodes
                  .RESERVATION_BACKEND_FAILED,
              ]));
            var c = u.getState(t);
            if (
              !(!c.startDate || !c.endDate) &&
              !r("adsReachFrequencyStateIsErrorPresent")(
                c,
                o("AdsReachFrequencyConstants").ReachFrequencyErrorCodes
                  .DATES_INVALID_START_TIME,
              )
            ) {
              if (
                c.objectiveType ===
                o("AdsReachFrequencyConstants").ObjectiveTypes.REACH
              ) {
                var d =
                  c.reachValue || r("adsReachFrequencyStateGetMinimumReach")(c);
                u.onChangeReachValue(t, d, {
                  reach: r("adsReachFrequencyStateGetMinimumReach")(c),
                });
              }
              c = u.getState(t);
              var m =
                  i != null && i.interpolateMode === "last"
                    ? o("AdsReachFrequencyMetricUtils").interpolateToLastPoint(
                        c,
                      )
                    : i,
                p = {
                  onPredictionSuccess: function (r, o) {
                    return e.$4(t, s, m, a, r, o, l);
                  },
                  onPredictionError: function (r, o) {
                    return e.$5(t, s, m, r, o);
                  },
                };
              o("ReachFrequencyEstimatesClient").quoteFromFlowStoreState(
                p,
                c,
                t,
                a,
              );
            }
          }),
          (a.$6 = function (t) {
            var e = r("getByPath")(t, [
                "previous_prediction",
                "is_conversion_goal",
              ]),
              n = r("getByPath")(t, [
                "previous_prediction",
                "video_view_length_constraint",
              ]),
              a = r("getByPath")(t, ["previous_prediction", "objective"]),
              l = r("adsReachFrequencyStateIsConversionGoal")(t),
              s = r("adsReachFrequencyStateGetNullableObjective")(t),
              u =
                s === r("AdsAPIObjectives").VIDEO_VIEWS
                  ? o(
                      "AdsReachFrequencyOptimizationUtils",
                    ).getOptimizationFromEvent(
                      r("adsReachFrequencyStateGetEvent")(t),
                    )
                  : void 0;
            (e === l &&
              a === s &&
              n === u &&
              o("AdsReachFrequencyFlowActions").showMetricsComparison(),
              r("AdsReachFrequencySavePreviousPointAction").dispatch(
                {
                  isConversionGoal: e,
                  objective: a,
                  optimization: n,
                  point: o("AdsReachFrequencyMetricUtils").getPoint(t),
                },
                {
                  line: "431",
                  module: "AdsReachFrequencyPredictionManager.js",
                  moduleID: i.id,
                },
              ));
          }),
          (a.$7 = function (t, n, o) {
            t === r("AdsAPIObjectives").MOBILE_APP_INSTALLS &&
              r("promiseDone")(
                r("adsStorePromiseAsyncGetForSyncStore")(
                  r("AdsPromotableAppStore"),
                  function () {
                    return r("AdsPromotableAppStore").getFor(
                      o.account_id,
                      o.destination_id,
                    );
                  },
                ),
                function (e) {
                  var t = "",
                    o = e.object_store_urls;
                  if (o) {
                    var a = Object.keys(o);
                    a.length > 0 && (t = o[a[0]]);
                  }
                  r("AdsUEditorCampaignRFChangeDestinationAction").dispatch(
                    {
                      hostID: r("AdsUEditorHostIDs").EDITING,
                      campaignIDs: [n],
                      appStoreUrl: t,
                      destinationID: e.id,
                      destinationLabel: e.name,
                      isApp: !0,
                      shouldPredict: !0,
                    },
                    {
                      line: "461",
                      module: "AdsReachFrequencyPredictionManager.js",
                      moduleID: i.id,
                    },
                  );
                },
              );
          }),
          (a.getPredictionPreview = function (t, n, a) {
            var e = r("getAdsReachFrequencyError")(
              o("AdsReachFrequencyConstants").ReachFrequencyErrorCodes
                .PREDICTION_BACKEND_FAILED,
              !0,
            );
            e.message = u._(function (e, t) {
              return e._(/*BTDS*/ "");
            }, {});
            var i = e.code || e.id;
            ((c || (c = r("isEmpty")))(n) &&
              r("logVultureJSDeadCodeUsage")(
                "AdsReachFrequencySetPredictionPreviewAction.dispatch",
              ),
              r("logVultureJSDeadCodeUsage")(
                "AdsReachFrequencySetPredictionPreviewAction.dispatch",
              ));
            var l = r("adsReachFrequencyStateGetPredictionAPISpec")(
              t,
              n,
              "PREVIEW",
            );
            l.prediction_mode = "BUDGET";
            var s = function (t) {
                var e = t.data[0];
                (r("logVultureJSDeadCodeUsage")(
                  "AdsReachFrequencySetPredictionPreviewAction.dispatch",
                ),
                  r("AdsPredictionDataManager").load(e.id));
              },
              d = function (n) {
                var t,
                  o,
                  a = new (r("AdsError"))(
                    (t = n.error_subcode) != null ? t : i,
                    (o = n.error_user_msg) != null ? o : e.message,
                  );
                r("logVultureJSDeadCodeUsage")(
                  "AdsReachFrequencySetPredictionPreviewAction.dispatch",
                );
              },
              m = babelHelpers.extends({}, l, a);
            o("ReachFrequencyEstimatesClient").quote(m, s, d);
          }),
          t
        );
      })(),
      m = new d();
    l.default = m;
  },
  226,
);
