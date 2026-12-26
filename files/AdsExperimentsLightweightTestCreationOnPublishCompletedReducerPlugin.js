__d(
  "AdsExperimentsLightweightTestCreationOnPublishCompletedReducerPlugin",
  [
    "AdsAccountStore",
    "AdsAdObjectsSelectors",
    "AdsDataAtom",
    "AdsDraftPublishProvider",
    "AdsExperimentsFunnelLogger",
    "AdsExperimentsLightweightCreationStepType",
    "AdsExperimentsLogCreationDataAction",
    "AdsPECampaignSelectors",
    "AdsSelectorUtils",
    "JSResource",
    "Laminar",
    "Promise",
    "immutable",
    "isAdObjectPublishedStoreThunkSelector",
    "isEmpty",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = ["fragmentsToPublish"],
      s,
      u,
      c,
      d;
    function m(t) {
      return Array.from(
        t
          .map(function (t, n) {
            var r = t.fragmentsToPublish,
              o = babelHelpers.objectWithoutPropertiesLoose(t, e);
            return babelHelpers.extends({}, o, {
              adObjectID: n,
              isLightweightABTestCreation: !0,
            });
          })
          .values(),
      );
    }
    var p = {
      reduce: o("Laminar").withFluxSelectors(
        {
          isAdObjectPublished: r("isAdObjectPublishedStoreThunkSelector"),
          getCampaign: o("AdsPECampaignSelectors").getByFieldsSelector,
        },
        function (e, t, n) {
          var o,
            a = n.getCampaign,
            l = n.isAdObjectPublished,
            s =
              (o = t.response.fragment_statuses) == null
                ? void 0
                : o.data.filter(function (t) {
                    return t.status === "SUCCESS" && e.has(t.ad_object_id);
                  }),
            u = r("AdsAccountStore").getSelectedAccount().getValue();
          if (u == null || s == null || s.length === 0) return e;
          var d = e.filter(function (e, t) {
            return s.some(function (e) {
              return e.ad_object_id === t;
            });
          });
          return (
            d.size === 0 ||
              r("JSResource").loadAll(
                [
                  r("JSResource")(
                    "adsExperimentsCheckBestPracticeEligibility",
                  ).__setRef(
                    "AdsExperimentsLightweightTestCreationOnPublishCompletedReducerPlugin",
                  ),
                  r("JSResource")(
                    "AdsExperimentsGetBestPracticesNextStepUtils",
                  ).__setRef(
                    "AdsExperimentsLightweightTestCreationOnPublishCompletedReducerPlugin",
                  ),
                  r("JSResource")(
                    "AdsExperimentsLightweightGetDependentIDs",
                  ).__setRef(
                    "AdsExperimentsLightweightTestCreationOnPublishCompletedReducerPlugin",
                  ),
                ],
                function (e, n, o) {
                  var s,
                    p,
                    h = e.adsExperimentsCheckBestPracticeEligibility,
                    y = n.adsExperimentsGetBestPracticesNextStepFromEligibility;
                  ((d = _(
                    u,
                    d,
                    (s =
                      (p = t.response.fragment_statuses) == null
                        ? void 0
                        : p.data) != null
                      ? s
                      : [],
                    l,
                    function (e) {
                      return a(e, { id: null }).hasValue();
                    },
                    h,
                    y,
                    o,
                  )),
                    (d = g(u, d)),
                    r("JSResource").loadAll(
                      [
                        r("JSResource")(
                          "AdsExperimentsInitLightweightCreationAction",
                        ).__setRef(
                          "AdsExperimentsLightweightTestCreationOnPublishCompletedReducerPlugin",
                        ),
                      ],
                      function (e) {
                        (c || (c = r("AdsDataAtom"))).addPostDispatchCallback(
                          function () {
                            var t = m(d);
                            (e.dispatch(
                              { lightweightCreationStatus: t },
                              {
                                line: "141",
                                module:
                                  "AdsExperimentsLightweightTestCreationOnPublishCompletedReducerPlugin.js",
                                moduleID: i.id,
                              },
                            ),
                              f(d));
                          },
                        );
                      },
                    ));
                },
              ),
            e
          );
        },
      ),
    };
    function _(e, t, o, a, l, s, c, m) {
      var p = t.map(function (n, o) {
        if (
          n.step ===
            r("AdsExperimentsLightweightCreationStepType")
              .PUBLISHED_A_CHECKING_ELIGIBILITY ||
          n.step ===
            r("AdsExperimentsLightweightCreationStepType").CHECKING_ELIGIBILITY
        ) {
          var a,
            i,
            l,
            u,
            d,
            p,
            _ =
              (a = (i = t.get(o)) == null ? void 0 : i.isFastStartEligible) !=
              null
                ? a
                : !1,
            f = s({
              adObjectID: o,
              adAccount: e,
              isFastStartEligible: _,
              lightweightType: n.lightweightType,
              isFromPublish: !0,
              isPostPublishRecheck: !0,
            });
          if (f.isLoading())
            return (
              r("AdsExperimentsFunnelLogger")
                .withAccountID(e.account_id)
                .setAction("LIGHTWEIGHT_ON_PUBLISHED_COMPLETED_STILL_LOADING")
                .addActionPayload("adObjectID", o)
                .addActionPayload("lightweightType", n.lightweightType)
                .log(),
              n
            );
          var g = [].concat(
            (l =
              (u = m({
                lightweightType: n.lightweightType,
                adObjectID: o,
              }).getValue()) != null
                ? u
                : n.dependentIDs) != null
              ? l
              : [],
            [n.studyLevelAdObjectID],
          );
          return babelHelpers.extends({}, n, {
            dependentIDs: g,
            ineligibleReasons:
              (d = (p = f.getValue()) == null ? void 0 : p.ineligibleReasons) !=
              null
                ? d
                : n.ineligibleReasons,
            step: c(n.step, f),
          });
        }
        return n;
      });
      return p.map(function (e, t) {
        var s,
          c = ((s = e.dependentIDs) != null ? s : []).filter(function (e) {
            return (
              !a(e) &&
              o.find(function (t) {
                return t.ad_object_id === e && t.status === "SUCCESS";
              }) == null
            );
          });
        if (!(d || (d = r("isEmpty")))(c)) {
          var m,
            p,
            _ = "not_all_published",
            f = { adgroupIDs: new Set([]), campaignIDs: new Set([]) };
          c.forEach(function (e) {
            var t;
            if (l(e)) {
              var n;
              (n = f.campaignIDs) == null || n.add(e);
              return;
            }
            (t = f.adgroupIDs) == null || t.add(e);
          });
          var g = r("immutable").Map({ not_all_published: f }),
            h =
              (m = (p = e.ineligibleReasons) == null ? void 0 : p.set(_, f)) !=
              null
                ? m
                : g;
          return (
            g.forEach(function (o, a) {
              r("promiseDone")(
                (u || (u = n("Promise"))).resolve({}),
                function () {
                  r("AdsExperimentsLogCreationDataAction").dispatch(
                    {
                      creationAction: {
                        ineligibleReason: a,
                        lightweightType: e.lightweightType,
                        name: "LIGHTWEIGHT_INELIGIBLE_REASON_FROM_PUBLISH",
                        sourceAdObjectID: t,
                      },
                      options: { logOnce: !0 },
                    },
                    {
                      line: "280",
                      module:
                        "AdsExperimentsLightweightTestCreationOnPublishCompletedReducerPlugin.js",
                      moduleID: i.id,
                    },
                  );
                },
              );
            }),
            babelHelpers.extends({}, e, {
              ineligibleReasons: h,
              step: r("AdsExperimentsLightweightCreationStepType").INELIGIBLE,
            })
          );
        }
        return e;
      });
    }
    function f(e) {
      var t = Array.from(
          e
            .filter(function (e) {
              var t = e.step;
              return (
                t ===
                  r("AdsExperimentsLightweightCreationStepType").INELIGIBLE ||
                t ===
                  r("AdsExperimentsLightweightCreationStepType")
                    .INELIGIBLE_CLEAN_UP
              );
            })
            .map(function (e) {
              var t = e.studyLevelAdObjectID;
              return t;
            })
            .values(),
        ),
        n = Array.from(
          e
            .filter(function (e) {
              var n = e.studyLevelAdObjectID;
              return !t.includes(n);
            })
            .keys(),
        );
      return (
        n.length > 0 &&
          r("JSResource").loadAll(
            [
              r("JSResource")(
                "AdsExperimentsLightweightVersionAPublishedAction",
              ).__setRef(
                "AdsExperimentsLightweightTestCreationOnPublishCompletedReducerPlugin",
              ),
            ],
            function (e) {
              (c || (c = r("AdsDataAtom"))).addPostDispatchCallback(
                function () {
                  e.dispatch(
                    { adObjectIDs: n },
                    {
                      line: "329",
                      module:
                        "AdsExperimentsLightweightTestCreationOnPublishCompletedReducerPlugin.js",
                      moduleID: i.id,
                    },
                  );
                },
              );
            },
          ),
        e
      );
    }
    function g(e, t) {
      var n = t.filter(function (e) {
        var t = e.step;
        return t === r("AdsExperimentsLightweightCreationStepType").INELIGIBLE;
      });
      if (n.size === 0) return t;
      (c || (c = r("AdsDataAtom"))).isDispatching() &&
        (c || (c = r("AdsDataAtom"))).waitFor(
          [
            r("AdsDraftPublishProvider").toFluxStore().getDispatchToken(),
          ].concat(
            (s || (s = o("AdsSelectorUtils"))).getStoreDispatchTokens([
              o("AdsAdObjectsSelectors").getChildAdObjectIDsLoadObjectSelector,
            ]),
          ),
        );
      var a = Array.from(
        n
          .map(function (e) {
            return e == null ? void 0 : e.studyLevelAdObjectID;
          })
          .values(),
      ).filter(Boolean);
      return (
        r("JSResource").loadAll(
          [
            r("JSResource")(
              "adsExperimentsLightweightShowIneligibleToast",
            ).__setRef(
              "AdsExperimentsLightweightTestCreationOnPublishCompletedReducerPlugin",
            ),
          ],
          function (t) {
            var r = function (o) {
              var r,
                a = n.find(function (e) {
                  return e.studyLevelAdObjectID === o;
                }),
                i = a.ineligibleReasons;
              if (
                i == null ||
                i.size === 0 ||
                a.lightweightType === "DYNAMIC_ADS"
              )
                return 1;
              var l = (r = a.dependentIDs) != null ? r : [];
              t({
                adAccount: e,
                ineligibleReasons: i,
                lightweightType: a.lightweightType,
                studyLevelAdObjectID: o,
                dependentIDs: l,
              });
            };
            for (var o of a) r(o);
          },
        ),
        t.map(function (e) {
          return e.step ===
            r("AdsExperimentsLightweightCreationStepType").INELIGIBLE
            ? babelHelpers.extends({}, e, {
                step: r("AdsExperimentsLightweightCreationStepType")
                  .INELIGIBLE_CLEAN_UP,
              })
            : e;
        })
      );
    }
    var h = p;
    l.default = h;
  },
  98,
);
