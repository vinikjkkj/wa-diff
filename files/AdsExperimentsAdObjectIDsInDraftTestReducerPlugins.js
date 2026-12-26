__d(
  "AdsExperimentsAdObjectIDsInDraftTestReducerPlugins",
  [
    "errorCode",
    "AdStudiesLoader",
    "AdStudyGraphAPIUtils",
    "AdsAMUIQualityFixes3Experiment",
    "AdsAccountStore",
    "AdsAddToastCardAction",
    "AdsDataAtom",
    "AdsDismissToastCardAction",
    "AdsExperimentsCreativeMulticellScheduleError",
    "AdsExperimentsFunnelLogDataAction",
    "AdsExperimentsFunnelLogger",
    "AdsExperimentsLogCreationDataAction",
    "AdsExperimentsStartTimePassedError",
    "AdsLoadObjectUtils",
    "AdsPEAdgroupSelectors",
    "AdsTALStudyType",
    "DateTime",
    "FBLogger",
    "JSResource",
    "Laminar",
    "Promise",
    "adsExperimentsCastToGraphAPIError",
    "adsExperimentsDeleteCreativeMulticellStudyAfterFailedActivation",
    "adsExperimentsDeleteFreeformStudy",
    "adsExperimentsGetAdjustedStudyStartTime",
    "adsExperimentsPublishStudyForCreativeMulticellTest",
    "adsExperimentsPublishToastCardUtils",
    "adsExperimentsShouldLightweightTestUseConfirmationDialog",
    "adsExperimentsWithPublishOutcomeLogging",
    "emptyFunction",
    "filterNulls",
    "first",
    "gkx",
    "immutable",
    "isEmpty",
    "isFalsey",
    "justknobx",
    "nullthrows",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c,
      d = new Set([
        "ADVANTAGE_SHOPPING_CAMPAIGN",
        "CONSOLIDATED_ADVANTAGE_PLUS_AUDIENCE",
      ]);
    function m(e) {
      return e != null && d.has(e);
    }
    function p(e, t, n) {
      var o = e.adObjectIDToStudyID,
        a = e.studyIDToAdObjectIDs;
      n.forEach(function (e) {
        o = o.set(e, t);
      });
      var i = a.get(t);
      return (
        i != null && i.size > 0
          ? (a = a.set(t, r("immutable").Set([].concat(i.toArray(), n))))
          : (a = a.set(t, r("immutable").Set(n))),
        { adObjectIDToStudyID: o, studyIDToAdObjectIDs: a }
      );
    }
    var _ = {
        reduce: function (t, n) {
          var e = p(
              t,
              n.studyID,
              r("filterNulls")(
                [].concat(n.campaignIDs, [n.originalCampaignID]),
              ),
            ),
            o = e.adObjectIDToStudyID,
            a = e.studyIDToAdObjectIDs;
          return babelHelpers.extends({}, t, {
            originalCampaignIDs:
              n.originalCampaignID == null
                ? t.originalCampaignIDs
                : r("immutable").Set(
                    [].concat(t.originalCampaignIDs.toArray(), [
                      r("nullthrows")(n.originalCampaignID),
                    ]),
                  ),
            variantAdgroupIDs: t.variantAdgroupIDs,
            variantCampaignIDs: r("immutable").Set(
              [].concat(t.variantCampaignIDs.toArray(), n.campaignIDs),
            ),
            adObjectIDToStudyID: o,
            studyIDToAdObjectIDs: a,
            studyIDToStudyLevel: t.studyIDToStudyLevel.set(
              n.studyID,
              n.studyLevel,
            ),
            studyIDToStudyType: t.studyIDToStudyType.set(
              n.studyID,
              n.studyType,
            ),
            publishedAdgroupIDToCreativeMulticellTestStudyID:
              t.publishedAdgroupIDToCreativeMulticellTestStudyID,
          });
        },
      },
      f = {
        reduce: function (t, n) {
          var e,
            a,
            l = t.parentCampaignGroupIDToMCTID,
            s = t.parentCampaignIDToMCTID;
          if ((u || (u = r("isEmpty")))(n.studyID)) {
            var c = t;
            return (
              n.adgroupIDs.forEach(function (e) {
                c = S(c, e);
              }),
              c
            );
          }
          var d = p(
              t,
              r("nullthrows")(n.studyID),
              r("filterNulls")([].concat(n.adgroupIDs)),
            ),
            m = d.adObjectIDToStudyID,
            _ = d.studyIDToAdObjectIDs,
            f = n.adgroupIDs;
          if (f.length > 0) {
            var g = o("AdsLoadObjectUtils").getLoadedValuesFromMap(
              o("AdsPEAdgroupSelectors").getAllByFieldsSelector()(
                f,
                { campaign_id: null, adset_id: null },
                i.id,
              ),
            );
            g.forEach(function (e) {
              ((l = l.set(e.campaign_id, r("nullthrows")(n.studyID))),
                (s = s.set(e.adset_id, r("nullthrows")(n.studyID))));
            });
          }
          return babelHelpers.extends({}, t, {
            parentCampaignGroupIDToMCTID: l,
            parentCampaignIDToMCTID: s,
            variantAdgroupIDs: r("immutable").Set(
              [].concat(
                (e =
                  (a = t.variantAdgroupIDs) == null ? void 0 : a.toArray()) !=
                  null
                  ? e
                  : [],
                n.adgroupIDs,
              ),
            ),
            adObjectIDToStudyID: m,
            studyIDToAdObjectIDs: _,
            studyIDToStudyLevel: t.studyIDToStudyLevel.set(
              r("nullthrows")(n.studyID),
              "ad",
            ),
            studyIDToStudyType: t.studyIDToStudyType.set(
              r("nullthrows")(n.studyID),
              "AB_TEST_FREEFORM",
            ),
          });
        },
      },
      g = {
        reduce: function (t, n) {
          var e = p(
              t,
              n.studyID,
              r("filterNulls")(
                [].concat(n.campaignGroupIDs, [n.originalCampaignGroupID]),
              ),
            ),
            o = e.adObjectIDToStudyID,
            a = e.studyIDToAdObjectIDs;
          return babelHelpers.extends({}, t, {
            originalCampaignGroupIDs: r("immutable").Set(
              r("filterNulls")(
                [].concat(t.originalCampaignGroupIDs.toArray(), [
                  n.originalCampaignGroupID,
                ]),
              ),
            ),
            variantCampaignGroupIDs: r("immutable").Set(
              [].concat(
                t.variantCampaignGroupIDs.toArray(),
                n.campaignGroupIDs,
              ),
            ),
            adObjectIDToStudyID: o,
            studyIDToAdObjectIDs: a,
            studyIDToStudyLevel: t.studyIDToStudyLevel.set(
              n.studyID,
              n.studyLevel,
            ),
            studyIDToStudyType: t.studyIDToStudyType.set(
              n.studyID,
              n.studyType,
            ),
          });
        },
      },
      h = {
        reduce: function (t, n) {
          var e;
          return {
            originalCampaignGroupIDs: (e = r("immutable")).Set([]),
            variantCampaignGroupIDs: e.Set([]),
            originalCampaignIDs: e.Set([]),
            variantCampaignIDs: e.Set([]),
            originalAdgroupIDs: e.Set([]),
            variantAdgroupIDs: e.Set([]),
            adObjectIDToStudyID: e.Map(),
            studyIDToAdObjectIDs: e.Map(),
            studyIDToStudyLevel: e.Map(),
            studyIDToStudyType: e.Map(),
            parentCampaignGroupIDToMCTID: e.Map(),
            parentCampaignIDToMCTID: e.Map(),
            parentCampaignGroupIDToPublishedMCTID: e.Map(),
            publishedAdgroupIDToCreativeMulticellTestStudyID: e.Map(),
            creativeMulticellstudyIDToBudget: new Map(),
          };
        },
      };
    function y(e) {
      return e.status === "SUCCESS" ? e.ad_object_id : null;
    }
    function C(e, t) {
      for (var n = new Set(t), r = 0; r < 2; r++)
        e.forEach(function (e) {
          var t = e.parent_ad_object_id;
          t != null && n.has(t) && n.add(e.ad_object_id);
        });
      return e.some(function (e) {
        return (
          n.has(e.ad_object_id) && !t.includes(e.ad_object_id) && y(e) == null
        );
      });
    }
    function b(e) {
      var t = e.error,
        n = e.shouldShowErrorMessage,
        o = e.studyID,
        a = e.studyLevel;
      (c || (c = r("AdsDataAtom"))).addPostDispatchCallback(function () {
        r("promiseDone")(
          r("JSResource")(
            "adsExperimentsGetCustomAttributionPublishFailedToastCard",
          )
            .__setRef("AdsExperimentsAdObjectIDsInDraftTestReducerPlugins")
            .load(),
          function (e) {
            r("AdsAddToastCardAction").dispatch(
              {
                toastCard: e({
                  error: t,
                  id: o,
                  shouldShowErrorMessage: n,
                  studyLevel: a,
                  onDismiss: function (t) {
                    r("AdsDismissToastCardAction").dispatch(
                      { id: t },
                      {
                        line: "357",
                        module:
                          "AdsExperimentsAdObjectIDsInDraftTestReducerPlugins.js",
                        moduleID: i.id,
                      },
                    );
                  },
                }),
              },
              {
                line: "350",
                module: "AdsExperimentsAdObjectIDsInDraftTestReducerPlugins.js",
                moduleID: i.id,
              },
            );
          },
        );
      });
    }
    function v(e) {
      var t = e.hasUnpublishedAdObjectsInTestVersion,
        n = e.onClick,
        a = e.options,
        l = e.studyID,
        s = e.studyType,
        u = a.isL3Study,
        d = a.lightweightSplitTest;
      (c || (c = r("AdsDataAtom"))).addPostDispatchCallback(function () {
        if (
          t &&
          s !== o("AdsTALStudyType").AdStudyTypeName.PORTFOLIO_OPTIMIZER &&
          o("AdsAMUIQualityFixes3Experiment").isAMUIQualityFixes3TestArm(
            "t301819248",
          ) &&
          r("justknobx")._("9052")
        ) {
          r("promiseDone")(
            r("JSResource")(
              "adsExperimentsGetStudyStartedWithUnpublishedItemsToastCard",
            )
              .__setRef("AdsExperimentsAdObjectIDsInDraftTestReducerPlugins")
              .load(),
            function (e) {
              r("AdsAddToastCardAction").dispatch(
                {
                  toastCard: e({
                    id: l,
                    onClick: n,
                    onDismiss: function (t) {
                      r("AdsDismissToastCardAction").dispatch(
                        { id: t },
                        {
                          line: "394",
                          module:
                            "AdsExperimentsAdObjectIDsInDraftTestReducerPlugins.js",
                          moduleID: i.id,
                        },
                      );
                    },
                  }),
                },
                {
                  line: "388",
                  module:
                    "AdsExperimentsAdObjectIDsInDraftTestReducerPlugins.js",
                  moduleID: i.id,
                },
              );
            },
          );
          return;
        }
        r("promiseDone")(
          r("JSResource")("adsExperimentsGetStudyPublishSuccessToastCard")
            .__setRef("AdsExperimentsAdObjectIDsInDraftTestReducerPlugins")
            .load(),
          function (e) {
            r("AdsAddToastCardAction").dispatch(
              {
                toastCard: e({
                  id: l,
                  studyStatus: "ON",
                  studyType: s,
                  onClick: n,
                  onDismiss: function (t) {
                    r("AdsDismissToastCardAction").dispatch(
                      { id: t },
                      {
                        line: "415",
                        module:
                          "AdsExperimentsAdObjectIDsInDraftTestReducerPlugins.js",
                        moduleID: i.id,
                      },
                    );
                  },
                  options: {
                    studyLevel: u ? "campaign" : "ad_set",
                    lightweightSplitTest: d,
                  },
                }),
              },
              {
                line: "408",
                module: "AdsExperimentsAdObjectIDsInDraftTestReducerPlugins.js",
                moduleID: i.id,
              },
            );
          },
        );
      });
    }
    function S(e, t) {
      var n,
        o,
        a,
        i = e.adObjectIDToStudyID,
        l = e.originalAdgroupIDs,
        s = e.originalCampaignGroupIDs,
        u = e.originalCampaignIDs,
        c = e.parentCampaignGroupIDToMCTID,
        d = e.parentCampaignGroupIDToPublishedMCTID,
        m = e.parentCampaignIDToMCTID,
        p = e.publishedAdgroupIDToCreativeMulticellTestStudyID,
        _ = e.studyIDToAdObjectIDs,
        f = e.studyIDToStudyType,
        g = e.variantAdgroupIDs,
        h = e.variantCampaignGroupIDs,
        y = e.variantCampaignIDs,
        C = e.adObjectIDToStudyID.get(t);
      if (C == null) return e;
      var b = e.studyIDToStudyLevel.get(C);
      ((h = h.remove(t)),
        (y = y.remove(t)),
        (g = (n = g) == null ? void 0 : n.remove(t)),
        (p = b === "ad" ? (p = p.set(t, C)) : p));
      var v = (o = _.get(C)) == null ? void 0 : o.remove(t),
        S =
          v == null ||
          v.size === 0 ||
          v.every(function (e) {
            return s.has(e);
          }) ||
          v.every(function (e) {
            return u.has(e);
          }) ||
          v.every(function (e) {
            var t;
            return (t = l) == null ? void 0 : t.has(e);
          });
      if (S) {
        var R;
        ((s = s.subtract(v != null ? v : [])),
          (u = u.subtract(v != null ? v : [])),
          (l = (R = l) == null ? void 0 : R.subtract(v != null ? v : [])),
          (_ = _.remove(C)),
          (f = f.remove(C)),
          (i = i.filter(function (e) {
            return e !== C;
          })));
        var L = c.findKey(function (e) {
          return e === C;
        });
        (L != null && (d = d.set(L, C)),
          (c = c.filter(function (e) {
            return e !== C;
          })),
          (m = m.filter(function (e) {
            return e !== C;
          })));
      } else if (v != null)
        switch (b) {
          case "campaign":
            s = s.add(t);
            break;
          case "ad_set":
            u = u.add(t);
            break;
          case "ad":
            l = (a = l) == null ? void 0 : a.add(t);
            break;
          default:
            r("FBLogger")(
              "ads_experiments",
              "AdsExperimentsAdObjectIDsInDraftTestReducerPlugins",
            ).mustfix("Unexpected study level", b, C);
        }
      return babelHelpers.extends({}, e, {
        adObjectIDToStudyID: i,
        originalAdgroupIDs: l,
        originalCampaignGroupIDs: s,
        originalCampaignIDs: u,
        studyIDToAdObjectIDs: _,
        studyIDToStudyType: f,
        variantAdgroupIDs: g,
        variantCampaignGroupIDs: h,
        variantCampaignIDs: y,
        parentCampaignGroupIDToMCTID: c,
        parentCampaignGroupIDToPublishedMCTID: d,
        parentCampaignIDToMCTID: m,
        publishedAdgroupIDToCreativeMulticellTestStudyID: p,
      });
    }
    var R = {
      reduce: o("Laminar").withFluxSelectors(
        { accountLoader: r("AdsAccountStore").getSelectedAccount },
        function (t, a, l) {
          var s,
            u,
            c = l.accountLoader,
            d = t.adObjectIDToStudyID,
            m = t.lightweightSplitTestType,
            p = t.originalCampaignGroupIDs,
            _ = t.studyIDToAdObjectIDs,
            f = t.studyIDToStudyLevel,
            g = t.studyIDToStudyType,
            h = t.variantAdgroupIDs,
            R = t.variantCampaignGroupIDs,
            E = t.variantCampaignIDs,
            k = new Set(
              r("filterNulls")(
                (s =
                  (u = a.response.fragment_statuses) == null
                    ? void 0
                    : u.data.map(y)) != null
                  ? s
                  : [],
              ),
            ),
            I = r("first")(p),
            T = R.concat(E).concat(h),
            D = T.filter(function (e) {
              return k.has(e);
            }),
            x = t;
          return (
            D.forEach(function (t) {
              var l,
                s,
                u,
                p,
                h = d.get(t);
              if (h != null) {
                var y = (l = _.get(h)) != null ? l : r("immutable").Set([]),
                  R = g.get(h),
                  L = f.get(h);
                if (((x = S(x, t)), !x.studyIDToAdObjectIDs.has(h))) {
                  var E = (s = c.getValue()) == null ? void 0 : s.account_id;
                  m != null &&
                    E != null &&
                    r("promiseDone")(
                      (e || (e = n("Promise"))).resolve({}),
                      function () {
                        r("AdsExperimentsFunnelLogDataAction").dispatch(
                          {
                            accountID: E,
                            logAction: "LIGHTWEIGHT_PUBLISH_DUPLICATE_SUCCESS",
                            payloads: { lightweightType: m, studyID: h },
                          },
                          {
                            line: "636",
                            module:
                              "AdsExperimentsAdObjectIDsInDraftTestReducerPlugins.js",
                            moduleID: i.id,
                          },
                        );
                      },
                    );
                  var k = C(
                    (u =
                      (p = a.response.fragment_statuses) == null
                        ? void 0
                        : p.data) != null
                      ? u
                      : [],
                    D.filter(function (e) {
                      return d.get(e) === h;
                    }).toArray(),
                  );
                  N(
                    babelHelpers.extends(
                      { adAccount: c.getValue() },
                      r("adsExperimentsWithPublishOutcomeLogging")({
                        adObjectIDs: y.toArray(),
                        lightweightType: m,
                        studyID: h,
                        studyType: R,
                        showSuccessToast: function (t) {
                          v({
                            hasUnpublishedAdObjectsInTestVersion: k,
                            studyID: h,
                            studyType: t,
                            onClick: function () {
                              o(
                                "adsExperimentsPublishToastCardUtils",
                              ).handleToastCardOnclick({
                                accountLoader: c,
                                studyLevel: L,
                                adObjectIDsInStudy: y,
                                studyID: h,
                              });
                            },
                            options: {
                              isL3Study: L === "campaign",
                              originalCampaignGroupID: I,
                              lightweightSplitTest: m,
                            },
                          });
                        },
                        showFailedToast: function (t, n) {
                          b({
                            error: t,
                            shouldShowErrorMessage:
                              t instanceof
                                r("AdsExperimentsStartTimePassedError") ||
                              ((n != null ? n : m) ===
                                "CREATIVE_MULTICELL_TESTING" &&
                                t != null &&
                                (t instanceof
                                  r(
                                    "AdsExperimentsCreativeMulticellScheduleError",
                                  ) ||
                                  r("adsExperimentsCastToGraphAPIError")(t)
                                    .error_subcode === 1840010)) ||
                              (L === "ad_set" && r("gkx")("19705")),
                            studyID: h,
                            studyLevel: L,
                          });
                        },
                      }),
                      { studyID: h },
                    ),
                  );
                }
              }
            }),
            L(m),
            babelHelpers.extends({}, x)
          );
        },
      ),
    };
    function L(e) {
      (e === "GUIDANCE_MFR" &&
        r("JSResource").loadAll(
          [
            r("JSResource")(
              "AdsExperimentsLightweightCTAOptInConfirmationDialogAction",
            ).__setRef("AdsExperimentsAdObjectIDsInDraftTestReducerPlugins"),
          ],
          function (e) {
            (c || (c = r("AdsDataAtom"))).addPostDispatchCallback(function () {
              e.dispatch(
                { showModal: !1 },
                {
                  line: "740",
                  module:
                    "AdsExperimentsAdObjectIDsInDraftTestReducerPlugins.js",
                  moduleID: i.id,
                },
              );
            });
          },
        ),
        r("adsExperimentsShouldLightweightTestUseConfirmationDialog")(e) &&
          r("JSResource").loadAll(
            [
              r("JSResource")(
                "AdsExperimentsLightweightTestConfirmationDialogAction",
              ).__setRef("AdsExperimentsAdObjectIDsInDraftTestReducerPlugins"),
            ],
            function (e) {
              (c || (c = r("AdsDataAtom"))).addPostDispatchCallback(
                function () {
                  e.dispatch(
                    { isVisible: !1 },
                    {
                      line: "759",
                      module:
                        "AdsExperimentsAdObjectIDsInDraftTestReducerPlugins.js",
                      moduleID: i.id,
                    },
                  );
                },
              );
            },
          ));
    }
    var E = {
        reduce: o("Laminar").withFluxSelectors({}, function (e, t) {
          var n,
            r,
            o,
            a =
              t.studyLevel === "campaign"
                ? (n = t.campaignGroupIDs) != null
                  ? n
                  : []
                : t.campaignIDs,
            i = p(e, t.studyID, a),
            l = i.adObjectIDToStudyID,
            s = i.studyIDToAdObjectIDs,
            u =
              (r =
                (o = t.campaignGroupIDs) == null
                  ? void 0
                  : o.filter(function (e) {
                      return !t.originalData.campaignGroupIDs.includes(e);
                    })) != null
                ? r
                : [],
            c = t.campaignIDs.filter(function (e) {
              return !t.originalData.campaignIDs.includes(e);
            }),
            d = e.originalCampaignIDs.union(t.originalData.campaignIDs);
          return babelHelpers.extends({}, e, {
            originalCampaignGroupIDs: e.originalCampaignGroupIDs.union(
              t.originalData.campaignGroupIDs,
            ),
            variantCampaignGroupIDs: e.variantCampaignGroupIDs.union(u),
            originalCampaignIDs: d,
            variantCampaignIDs: e.variantCampaignIDs.union(c),
            adObjectIDToStudyID: l,
            studyIDToAdObjectIDs: s,
            studyIDToStudyLevel: e.studyIDToStudyLevel.set(
              t.studyID,
              t.studyLevel,
            ),
            studyIDToStudyType: e.studyIDToStudyType.set(
              t.studyID,
              "AB_TEST_CAMPAIGN_COMPARISON",
            ),
            lightweightSplitTestType: t.lightweightType,
          });
        }),
      },
      k = {
        reduce: function (t, n) {
          var e = m(n.lightweightType),
            o = p(t, n.studyID, r("filterNulls")([].concat(n.adObjectIDs))),
            a = o.adObjectIDToStudyID,
            i = o.studyIDToAdObjectIDs;
          return babelHelpers.extends({}, t, {
            lightweightSplitTestType: n.lightweightType,
            variantCampaignGroupIDs: e
              ? r("immutable").Set(
                  [].concat(t.variantCampaignGroupIDs.toArray(), n.adObjectIDs),
                )
              : t.variantCampaignGroupIDs,
            variantCampaignIDs: e
              ? t.variantCampaignIDs
              : r("immutable").Set(
                  [].concat(t.variantCampaignIDs.toArray(), n.adObjectIDs),
                ),
            originalAdgroupIDs: t.originalAdgroupIDs,
            variantAdgroupIDs: t.variantAdgroupIDs,
            adObjectIDToStudyID: a,
            studyIDToAdObjectIDs: i,
            studyIDToStudyLevel: t.studyIDToStudyLevel.set(
              n.studyID,
              e ? "campaign" : "ad_set",
            ),
            studyIDToStudyType: t.studyIDToStudyType.set(
              n.studyID,
              "AB_TEST_CAMPAIGN_COMPARISON",
            ),
          });
        },
      },
      I = {
        reduce: function (t, n) {
          var e = t.creativeMulticellstudyIDToBudget;
          return (
            n.studyBudgets.forEach(function (t) {
              var n = t.budget,
                r = t.studyID;
              e.set(r, n);
            }),
            babelHelpers.extends({}, t, { creativeMulticellstudyIDToBudget: e })
          );
        },
      },
      T = function (t, n) {
        return t.filter(function (e, t) {
          return t !== n;
        });
      },
      D = function (t, n) {
        return t.filter(function (e) {
          return e !== n;
        });
      },
      x = {
        reduce: function (t, n) {
          var e = t.adObjectIDToStudyID,
            r = t.originalAdgroupIDs,
            o = t.publishedAdgroupIDToCreativeMulticellTestStudyID,
            a = t.studyIDToAdObjectIDs,
            i = t.studyIDToStudyLevel,
            l = t.studyIDToStudyType,
            s = t.variantAdgroupIDs,
            u = a.get(n.studyID);
          return babelHelpers.extends({}, t, {
            publishedAdgroupIDToCreativeMulticellTestStudyID: D(o, n.studyID),
            studyIDToAdObjectIDs: T(a, n.studyID),
            studyIDToStudyLevel: T(i, n.studyID),
            studyIDToStudyType: T(l, n.studyID),
            adObjectIDToStudyID: D(e, n.studyID),
            variantAdgroupIDs:
              u != null ? (s == null ? void 0 : s.subtract(u)) : s,
            originalAdgroupIDs:
              u != null ? (r == null ? void 0 : r.subtract(u)) : r,
          });
        },
      },
      $ = {
        reduce: function (t, n) {
          var e = t.parentCampaignGroupIDToPublishedMCTID;
          return babelHelpers.extends({}, t, {
            parentCampaignGroupIDToPublishedMCTID: e.filter(function (e) {
              return !n.studyIDs.includes(e);
            }),
          });
        },
      },
      P = 60;
    function N(e) {
      var t = e.adAccount,
        n = e.showFailedToast,
        a = e.showSuccessToast,
        l = e.studyID;
      if (r("justknobx")._("636") || t == null)
        return a(o("AdsTALStudyType").AdStudyTypeName.SPLIT_TEST_V2);
      r("promiseDone")(
        o("AdStudiesLoader").loadAdStudy(l),
        function (e) {
          if (e == null) {
            (r("AdsExperimentsLogCreationDataAction").dispatch(
              {
                creationAction: {
                  actionPayloadValues: new Map([["study_id", l]]),
                  debugActionName: "LOAD_STUDY_EMPTY_FOR_PUBLISH_TOAST",
                  name: "DEBUG",
                },
              },
              {
                line: "1025",
                module: "AdsExperimentsAdObjectIDsInDraftTestReducerPlugins.js",
                moduleID: i.id,
              },
            ),
              a(o("AdsTALStudyType").AdStudyTypeName.SPLIT_TEST_V2));
            return;
          }
          if (r("isFalsey")(e) || e.status !== "DRAFT") {
            var s;
            return a(
              (s = e == null ? void 0 : e.type) != null
                ? s
                : o("AdsTALStudyType").AdStudyTypeName.SPLIT_TEST,
            );
          }
          if (
            e.cells.data.length <= 1 &&
            e.type === o("AdsTALStudyType").AdStudyTypeName.SPLIT_TEST_V2 &&
            e.lightweight_type === "CREATIVE_MULTICELL_TESTING"
          ) {
            var u;
            return (
              r("AdsExperimentsFunnelLogger")
                .withAccountID(t.account_id)
                .setAction("COPY_VARIANT_IN_TEST_PUBLISH_ERROR")
                .addActionPayload(
                  "lightweightSplitTestType",
                  e.lightweight_type,
                )
                .addActionPayload("studyID", l)
                .addActionPayload("is_from_ui", 1)
                .addActionPayload("invalid_cell_counts", 1)
                .addActionPayload(
                  "mct_entry_source",
                  e == null || (u = e.creative_multicell_test_config) == null
                    ? void 0
                    : u.entry_source,
                )
                .log(),
              r(
                "adsExperimentsDeleteCreativeMulticellStudyAfterFailedActivation",
              )(l),
              n(void 0, null, "invalid_cell_count")
            );
          }
          if (e.lightweight_type === "CREATIVE_MULTICELL_TESTING") {
            r("adsExperimentsPublishStudyForCreativeMulticellTest")({
              adStudy: e,
              adAccount: t,
              showSuccessToast: a,
              showFailedToast: n,
            });
            return;
          }
          r("AdsExperimentsFunnelLogger")
            .withAccountID(t.account_id)
            .setAction("COPY_VARIANT_IN_TEST_PUBLISH_ATTEMPT")
            .addActionPayload("lightweightSplitTestType", e.lightweight_type)
            .addActionPayload("studyID", l)
            .addActionPayload("is_from_ui", 1)
            .log();
          var c = function (a, i, s) {
              (r("promiseDone")(
                r("adsExperimentsDeleteFreeformStudy")({
                  studyID: e.id,
                  error: null,
                  setFreeformDuplicationTestError: r("emptyFunction"),
                }),
              ),
                r("AdsExperimentsFunnelLogger")
                  .withAccountID(t.account_id)
                  .setAction("COPY_VARIANT_IN_TEST_PUBLISH_ERROR")
                  .addActionPayload(
                    "lightweightSplitTestType",
                    e.lightweight_type,
                  )
                  .addActionPayload("studyID", l)
                  .addActionPayload("is_from_ui", 1)
                  .addActionPayload(a, i)
                  .log(),
                n(s, null, a));
            },
            d = t.timezone_id,
            m = r("DateTime").now(d),
            p = r("DateTime").createFromISOString(e.start_time, d);
          if (p.isEqual(p.startOfDay()) && p.isBefore(m.addMinutes(-P))) {
            c(
              "start_time_too_late",
              e.start_time,
              new (r("AdsExperimentsStartTimePassedError"))(),
            );
            return;
          }
          var _ = r("adsExperimentsGetAdjustedStudyStartTime")({
            question: "CAMPAIGN_COMPARISON",
            studyStartTime: e.start_time,
            studyType: o("AdsTALStudyType").AdStudyTypeName.SPLIT_TEST_V2,
            timezoneID: d,
          }).getUnixTimestampSeconds();
          r("promiseDone")(
            o("AdStudyGraphAPIUtils").updateStudy(
              p.isBefore(m)
                ? { id: l, status: "ON", start_time: _, cooldown_start_time: _ }
                : { id: l, status: "ON" },
            ),
            function (o) {
              o.success
                ? (r("AdsExperimentsFunnelLogger")
                    .withAccountID(t.account_id)
                    .setAction("COPY_VARIANT_IN_TEST_PUBLISH_SUCCESS")
                    .addActionPayload(
                      "lightweightSplitTestType",
                      e.lightweight_type,
                    )
                    .addActionPayload("studyID", l)
                    .addActionPayload("is_from_ui", 1)
                    .log(),
                  a(e.type))
                : (r("AdsExperimentsFunnelLogger")
                    .withAccountID(t.account_id)
                    .setAction("COPY_VARIANT_IN_TEST_PUBLISH_ERROR")
                    .addActionPayload(
                      "lightweightSplitTestType",
                      e.lightweight_type,
                    )
                    .addActionPayload("studyID", l)
                    .addActionPayload("is_from_ui", 1)
                    .addActionPayload("response", o)
                    .log(),
                  n(void 0, null, "update_not_successful"));
            },
            function (e) {
              return c("error", e, e);
            },
          );
        },
        function (e) {
          (r("AdsExperimentsFunnelLogger")
            .withAccountID(t.account_id)
            .setAction("LOAD_STUDY_ERROR_FOR_PUBLISH_TOAST")
            .addActionPayload("studyID", l)
            .addActionPayload("error", e)
            .log(),
            a(o("AdsTALStudyType").AdStudyTypeName.SPLIT_TEST_V2));
        },
      );
    }
    var M = {
      reduce: function (t, n) {
        var e = p(t, n.studyID, [n.adObjectID]),
          r = e.adObjectIDToStudyID,
          o = e.studyIDToAdObjectIDs,
          a = n.studyLevel;
        return babelHelpers.extends({}, t, {
          adObjectIDToStudyID: r,
          studyIDToAdObjectIDs: o,
          studyIDToStudyLevel:
            a == null || t.studyIDToStudyLevel.has(n.studyID)
              ? t.studyIDToStudyLevel
              : t.studyIDToStudyLevel.set(n.studyID, a),
        });
      },
    };
    ((l.AdsExperimentsCampaignIDsInDraftTestReducerPlugins = _),
      (l.AdsExperimentsAdgroupIDsInDraftTestReducerPlugins = f),
      (l.AdsExperimentsCampaignGroupIDsInDraftTestReducerPlugins = g),
      (l.AdsExperimentsRemoveAllAdObjectIDsInDraftTestReducerPlugins = h),
      (l.AdsExperimentsAdObjectIDsInDraftTestSuccessfullyPublishedReducerPlugins =
        R),
      (l.AdsUEditorCampaignMutationForLightweightBestPracticesReducerPlugins =
        E),
      (l.AdsExperimentsBackendLightweightCreationCompletedReducerPlugins = k),
      (l.AdsExperimentsCreativeMulticellTestUpdateBudgetForStudyReducerPlugin =
        I),
      (l.AdsExperimentCreativeMultiCellTestClearPublishedAdgroupReducerPlugin =
        x),
      (l.AdsExperimentsCreativeMulticellTestDeleteReducerPlugin = $),
      (l.AdsExperimentsLinkAdObjectToStudyReducerPlugins = M));
  },
  98,
);
