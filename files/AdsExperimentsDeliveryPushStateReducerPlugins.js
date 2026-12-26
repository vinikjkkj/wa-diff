__d(
  "AdsExperimentsDeliveryPushStateReducerPlugins",
  [
    "AdsAccountStore",
    "AdsExperimentsCreativeDeliveryPushPublishCompletedAction",
    "AdsExperimentsDeliveryPushCancelAction",
    "AdsExperimentsDeliveryPushCanceledStudyIDsProvider",
    "AdsExperimentsFunnelLogger",
    "AdsPEAdgroupSelectors",
    "AdsPECampaignGroupSelectors",
    "AdsPECampaignSelectors",
    "AdsPEDeliveryPushInsightUtil",
    "FBLogger",
    "JSResource",
    "Promise",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = new Set(),
      u = new Set(),
      c = new Set(),
      d = 0;
    function m(e) {
      return e == null ? !0 : s.has(e) ? !1 : (s.add(e), !0);
    }
    function p(e) {
      var t = e.adgroup,
        n = e.canceledStudyID,
        r = e.existingStudyIDForAdgroup,
        o = e.isCanceled;
      if (o) return null;
      var a = t.include_in_ad_study_id === n ? null : t.include_in_ad_study_id,
        i = r === n ? null : r;
      return a != null ? a : i;
    }
    function _(e) {
      var t = e.adgroup;
      if (t.creative_delivery_push == null) return !0;
      var n = p(e);
      return n != null
        ? c.has(t.id)
          ? !1
          : (c.add(t.id), !0)
        : u.has(t.id)
          ? !1
          : (u.add(t.id), !0);
    }
    function f(e, t, n, r) {
      var o = new Map(e.campaignGroupIDsWithMutatedAdgroupIDs),
        a = new Map(e.campaignGroupIDsWithPublishedAdgroupIDs),
        i = new Map(e.campaignIDsWithMutatedAdgroupIDs),
        l = new Map(e.adgroupIDToPublishedStudyData);
      t.forEach(function (e, t) {
        l.set(t, e);
      });
      var s = new Set(e.canceledAdgroupIDs);
      return (
        t.forEach(function (e, t) {
          s.delete(t);
        }),
        n.forEach(function (e, t) {
          var n,
            r,
            i = new Set((n = o.get(t)) != null ? n : new Set());
          for (var l of e) i.delete(l);
          i.size === 0 ? o.delete(t) : o.set(t, i);
          var s = (r = a.get(t)) != null ? r : new Set(),
            u = new Set(s);
          for (var c of e) u.add(c);
          a.set(t, u);
        }),
        r.forEach(function (e, t) {
          var n,
            r = new Set((n = i.get(t)) != null ? n : new Set());
          for (var o of e) r.delete(o);
          r.size === 0 ? i.delete(t) : i.set(t, r);
        }),
        babelHelpers.extends({}, e, {
          adgroupIDToPublishedStudyData: l,
          canceledAdgroupIDs: s,
          campaignGroupIDsWithMutatedAdgroupIDs: o,
          campaignGroupIDsWithPublishedAdgroupIDs: a,
          campaignIDsWithMutatedAdgroupIDs: i,
        })
      );
    }
    function g(t, a, l, s, d, m, f) {
      var g = t.filter(function (e) {
          var t = _(e);
          if (!t) {
            var n = p(e);
            r("AdsExperimentsFunnelLogger")
              .withoutAccountID()
              .setAction(
                n != null
                  ? "CREATIVE_DELIVERY_PUSH_UPDATE_ATTEMPT"
                  : "CREATIVE_DELIVERY_PUSH_CREATE_ATTEMPT",
              )
              .addActionPayload("adgroupID", e.adgroup.id)
              .addActionPayload("studyID", n)
              .addActionPayload("requestSetID", f)
              .addActionPayload("inFlightGuardHit", !0)
              .log();
          }
          return t;
        }),
        h = g
          .filter(function (e) {
            var t,
              n = e.adgroup,
              r = p(e);
            return (
              r == null &&
              o("AdsPEDeliveryPushInsightUtil").DeliveryPushBudgetSource.cast(
                (t = n.creative_delivery_push) == null
                  ? void 0
                  : t.budget_source,
              ) ===
                o("AdsPEDeliveryPushInsightUtil").DeliveryPushBudgetSource
                  .AddNew
            );
          })
          .map(function (e) {
            var t,
              n,
              r,
              o,
              a = e.adgroup,
              i = e.campaign,
              l = e.campaignGroup;
            return {
              additiveBudget:
                (t =
                  (n =
                    (r = a.creative_delivery_push) == null
                      ? void 0
                      : r.daily_budget) != null
                    ? n
                    : (o = a.creative_delivery_push) == null
                      ? void 0
                      : o.lifetime_budget) != null
                  ? t
                  : 0,
              adgroupID: a.id,
              campaign: i,
              campaignGroup: l,
            };
          })
          .filter(function (e) {
            var t = e.additiveBudget;
            return t > 0;
          });
      h.length > 0 &&
        m(
          h.map(function (e) {
            var t = e.additiveBudget,
              n = e.campaign,
              r = e.campaignGroup;
            return { additiveBudget: t, campaign: n, campaignGroup: r };
          }),
        );
      var y = new Set(
          h.map(function (e) {
            var t = e.adgroupID;
            return t;
          }),
        ),
        C = g.map(function (t) {
          var o,
            i,
            m,
            _,
            g,
            h,
            C = t.adgroup,
            b = t.campaign,
            v = t.campaignGroup,
            S = t.canceledStudyID,
            R = t.existingStudyIDForAdgroup,
            L = t.isCanceled;
          if (C.creative_delivery_push == null)
            return (e || (e = n("Promise"))).resolve({
              success: !1,
              adgroupID: C.id,
              budgetPercentage: null,
              campaignGroupID: C.campaign_id,
              campaignID: C.adset_id,
              durationInSeconds: null,
              studyID: null,
            });
          var E =
              (o = C.creative_delivery_push) == null
                ? void 0
                : o.budget_percentage,
            k =
              (i = C.creative_delivery_push) == null ? void 0 : i.budget_source,
            I =
              (m = C.creative_delivery_push) == null ? void 0 : m.daily_budget,
            T =
              (_ = C.creative_delivery_push) == null
                ? void 0
                : _.lifetime_budget,
            D =
              (g = C.creative_delivery_push) == null
                ? void 0
                : g.duration_in_seconds,
            x = (h = a.get(C.id)) != null ? h : "Unknown",
            $ = p({
              adgroup: C,
              campaign: b,
              campaignGroup: v,
              canceledStudyID: S,
              existingStudyIDForAdgroup: R,
              isCanceled: L,
            });
          return new (e || (e = n("Promise")))(function (e) {
            var t = function (n) {
                e({
                  success: !0,
                  adgroupID: C.id,
                  budgetPercentage: E,
                  campaignGroupID: C.campaign_id,
                  campaignID: C.adset_id,
                  durationInSeconds: D,
                  studyID: n,
                });
              },
              n = function () {
                e({
                  success: !1,
                  adgroupID: C.id,
                  budgetPercentage: null,
                  campaignGroupID: C.campaign_id,
                  campaignID: C.adset_id,
                  durationInSeconds: null,
                  studyID: null,
                });
              },
              o = function (r, o, a) {
                d({
                  creativeTestConfig: {
                    budgetPercentage: E,
                    budgetSource: k != null ? k : null,
                    dailyBudget: I != null ? I : null,
                    durationInSeconds: D,
                    lifetimeBudget: T != null ? T : null,
                  },
                  adgroupID: C.id,
                  isRecoveredFromCreateConflict: a,
                  studyID: r,
                  timezoneId: l.timezone_id,
                  onSuccess: function () {
                    (o == null || o(), t(r));
                  },
                  onError: function () {
                    (o == null || o(), n());
                  },
                });
              };
            if ($ != null) {
              r("AdsExperimentsFunnelLogger")
                .withoutAccountID()
                .setAction("CREATIVE_DELIVERY_PUSH_UPDATE_ATTEMPT")
                .addActionPayload("adgroupID", C.id)
                .addActionPayload("studyID", $)
                .addActionPayload("entrySource", x)
                .addActionPayload("recoveredFromCreateConflict", !1)
                .log();
              try {
                o(
                  $,
                  function () {
                    c.delete(C.id);
                  },
                  !1,
                );
              } catch (e) {
                throw (c.delete(C.id), n(), e);
              }
            } else
              (r("AdsExperimentsFunnelLogger")
                .withoutAccountID()
                .setAction("CREATIVE_DELIVERY_PUSH_CREATE_ATTEMPT")
                .addActionPayload("adgroupID", C.id)
                .addActionPayload("entrySource", x)
                .addActionPayload("studyID", $)
                .addActionPayload("requestSetID", f)
                .addActionPayload("inFlightGuardHit", !1)
                .log(),
                s({
                  adAccount: l,
                  campaign: { end_time: b.end_time, start_time: b.start_time },
                  campaignGroup: {
                    end_time: v.end_time,
                    start_time: v.start_time,
                  },
                  creativeTestConfig: {
                    budgetPercentage: E,
                    budgetSource: k != null ? k : null,
                    dailyBudget: I != null ? I : null,
                    durationInSeconds: D,
                    lifetimeBudget: T != null ? T : null,
                  },
                  adgroupID: C.id,
                  entrySource: x,
                  onExistingStudyConflict: y.has(C.id)
                    ? void 0
                    : function (e) {
                        try {
                          (r("AdsExperimentsFunnelLogger")
                            .withoutAccountID()
                            .setAction("CREATIVE_DELIVERY_PUSH_UPDATE_ATTEMPT")
                            .addActionPayload("adgroupID", C.id)
                            .addActionPayload("studyID", e)
                            .addActionPayload("entrySource", x)
                            .addActionPayload("recoveredFromCreateConflict", !0)
                            .log(),
                            o(
                              e,
                              function () {
                                u.delete(C.id);
                              },
                              !0,
                            ));
                        } catch (t) {
                          (u.delete(C.id),
                            n(),
                            r("FBLogger")(
                              "ads_experiments",
                              "delivery_push_conflict_fallback",
                            )
                              .catching(r("getErrorSafe")(t))
                              .mustfix(
                                "Delivery push conflict fallback threw for adgroup %s and study %s",
                                C.id,
                                e,
                              ));
                        }
                      },
                  onSuccess: function (n) {
                    (u.delete(C.id), t(n));
                  },
                  onError: function () {
                    (u.delete(C.id), n());
                  },
                }));
          });
        });
      (e || (e = n("Promise"))).allSettled(C).then(function (e) {
        var t = new Map(),
          n = new Map(),
          o = new Map(),
          a = new Map(
            g.map(function (e) {
              var t,
                n,
                r,
                o,
                a,
                i,
                l = e.adgroup;
              return [
                l.id,
                {
                  additiveBudget:
                    (t =
                      (n =
                        (r = l.creative_delivery_push) == null
                          ? void 0
                          : r.daily_budget) != null
                        ? n
                        : (o = l.creative_delivery_push) == null
                          ? void 0
                          : o.lifetime_budget) != null
                      ? t
                      : null,
                  budgetSource:
                    (a =
                      (i = l.creative_delivery_push) == null
                        ? void 0
                        : i.budget_source) != null
                      ? a
                      : null,
                },
              ];
            }),
          );
        (e.forEach(function (e) {
          if (e.status === "fulfilled" && e.value.success === !0) {
            var r,
              i,
              l = e.value,
              s = l.adgroupID,
              u = l.budgetPercentage,
              c = l.campaignGroupID,
              d = l.campaignID,
              m = l.durationInSeconds,
              p = l.studyID;
            if (
              (t.has(c) || t.set(c, new Set()),
              (r = t.get(c)) == null || r.add(s),
              n.has(d) || n.set(d, new Set()),
              (i = n.get(d)) == null || i.add(s),
              p != null)
            ) {
              var _, f, g, h;
              o.set(s, {
                additiveBudget:
                  (_ = (f = a.get(s)) == null ? void 0 : f.additiveBudget) !=
                  null
                    ? _
                    : null,
                budgetPercentage: u,
                budgetSource:
                  (g = (h = a.get(s)) == null ? void 0 : h.budgetSource) != null
                    ? g
                    : null,
                durationInSeconds: m,
                studyID: p,
              });
            }
          }
        }),
          t.size > 0 &&
            (r("AdsExperimentsFunnelLogger")
              .withoutAccountID()
              .setAction("CREATIVE_DELIVERY_PUSH_PUBLISH_COMPLETED")
              .addActionPayload(
                "adgroupIDs",
                [].concat(Array.from(o.keys())).join(","),
              )
              .addActionPayload(
                "studyIDs",
                []
                  .concat(Array.from(o.values()))
                  .map(function (e) {
                    return e.studyID;
                  })
                  .filter(Boolean)
                  .join(","),
              )
              .log(),
            r(
              "AdsExperimentsCreativeDeliveryPushPublishCompletedAction",
            ).dispatch(
              {
                adgroupIDToPublishedStudyData: o,
                campaignGroupIDsToSuccessfulAdgroupIDsMap: t,
                campaignIDsToSuccessfulAdgroupIDsMap: n,
              },
              {
                line: "723",
                module: "AdsExperimentsDeliveryPushStateReducerPlugins.js",
                moduleID: i.id,
              },
            ),
            g.forEach(function (e) {
              var t = e.adgroup,
                n = e.canceledStudyID,
                a = e.isCanceled;
              (a || n != null) &&
                o.has(t.id) &&
                r("AdsExperimentsDeliveryPushCancelAction").dispatch(
                  { adgroupID: t.id, operation: "REMOVE" },
                  {
                    line: "734",
                    module: "AdsExperimentsDeliveryPushStateReducerPlugins.js",
                    moduleID: i.id,
                  },
                );
            })));
      });
    }
    var h = {
      reduce: function (t, n) {
        var e,
          a,
          l = n.response.async_request_set_id,
          s = r("AdsExperimentsDeliveryPushCanceledStudyIDsProvider")(),
          u = (
            (e =
              (a = n.response.fragment_statuses) == null ? void 0 : a.data) !=
            null
              ? e
              : []
          ).filter(function (e) {
            var t = e.ad_object_type,
              n = e.status;
            return t === "ad" && n === "SUCCESS";
          }),
          c = u
            .map(function (e) {
              var n,
                r = e.ad_object_id,
                a =
                  r != null
                    ? o("AdsPEAdgroupSelectors")
                        .getByFieldsSelector()(
                          r,
                          {
                            adset_id: null,
                            campaign_id: null,
                            creative_delivery_push: null,
                            id: null,
                            include_in_ad_study_id: null,
                          },
                          i.id,
                        )
                        .getValue()
                    : null;
              if (a == null || a.creative_delivery_push == null) return null;
              var l = o("AdsPECampaignSelectors")
                  .getByFieldsSelector()(
                    a.adset_id,
                    {
                      daily_budget: null,
                      end_time: null,
                      id: null,
                      lifetime_budget: null,
                      start_time: null,
                    },
                    i.id,
                  )
                  .getValue(),
                u = o("AdsPECampaignGroupSelectors")
                  .getByFieldsSelector()(
                    a.campaign_id,
                    {
                      daily_budget: null,
                      end_time: null,
                      id: null,
                      lifetime_budget: null,
                      start_time: null,
                    },
                    i.id,
                  )
                  .getValue();
              if (l == null || u == null) return null;
              var c =
                  r != null
                    ? (n = t.adgroupIDToPublishedStudyData.get(r)) == null
                      ? void 0
                      : n.studyID
                    : null,
                d = r != null && t.canceledAdgroupIDs.has(r);
              return {
                adgroup: a,
                campaign: l,
                campaignGroup: u,
                canceledStudyID: s.get(a.id),
                existingStudyIDForAdgroup: c,
                isCanceled: d,
              };
            })
            .filter(Boolean),
          p = r("AdsAccountStore").getSelectedAccount().getValue();
        return (
          c.length === 0 ||
            p == null ||
            !m(l) ||
            ((d += 1),
            r("AdsExperimentsFunnelLogger")
              .withoutAccountID()
              .setAction("CREATIVE_DELIVERY_PUSH_REDUCER_TRIGGERED")
              .addActionPayload("count", c.length)
              .addActionPayload(
                "adgroupIDs",
                c
                  .map(function (e) {
                    return e.adgroup.id;
                  })
                  .join(","),
              )
              .addActionPayload("triggerCount", d)
              .addActionPayload("requestSetID", l)
              .log(),
            r("JSResource").loadAll(
              [
                r("JSResource")(
                  "adsExperimentsCreateCreativeDeliveryPush",
                ).__setRef("AdsExperimentsDeliveryPushStateReducerPlugins"),
                r("JSResource")(
                  "adsExperimentsUpdateCreativeDeliveryPush",
                ).__setRef("AdsExperimentsDeliveryPushStateReducerPlugins"),
                r("JSResource")(
                  "adsExperimentsIncreaseParentBudgetForAdditive",
                ).__setRef("AdsExperimentsDeliveryPushStateReducerPlugins"),
              ],
              function (e, n, r) {
                g(c, t.adgroupIDToEntrySource, p, e, n, r, l);
              },
            )),
          t
        );
      },
    };
    function y(e, t, n, r) {
      var o = new Map(e),
        a = new Set(e.get(t));
      if (r) for (var i of n) a.add(i);
      else for (var l of n) a.delete(l);
      return (a.size === 0 ? o.delete(t) : o.set(t, a), o);
    }
    var C = {
        reduce: function (t, n) {
          var e = n.adgroupIDs,
            o = n.campaignGroupID,
            a = n.campaignID,
            i = n.creativeDeliveryPush,
            l = n.entrySource,
            s = i != null;
          r("AdsExperimentsFunnelLogger")
            .withoutAccountID()
            .setAction(
              s
                ? "CREATIVE_DELIVERY_PUSH_TOGGLE_ON"
                : "CREATIVE_DELIVERY_PUSH_TOGGLE_OFF",
            )
            .addActionPayload("adgroupIDs", e.join(","))
            .addActionPayload("campaignGroupID", o)
            .addActionPayload("campaignID", a)
            .log();
          var u = new Map(t.adgroupIDToEntrySource);
          for (var c of e) l != null ? u.set(c, l) : u.delete(c);
          return babelHelpers.extends({}, t, {
            adgroupIDToEntrySource: u,
            campaignGroupIDsWithMutatedAdgroupIDs: y(
              t.campaignGroupIDsWithMutatedAdgroupIDs,
              o,
              e,
              s,
            ),
            campaignIDsWithMutatedAdgroupIDs: y(
              t.campaignIDsWithMutatedAdgroupIDs,
              a,
              e,
              s,
            ),
          });
        },
      },
      b = {
        reduce: function (t, n) {
          return f(
            t,
            n.adgroupIDToPublishedStudyData,
            n.campaignGroupIDsToSuccessfulAdgroupIDsMap,
            n.campaignIDsToSuccessfulAdgroupIDsMap,
          );
        },
      },
      v = {
        reduce: function (t, n) {
          var e = new Set(t.canceledAdgroupIDs);
          return (
            n.operation === "ADD" ? e.add(n.adgroupID) : e.delete(n.adgroupID),
            babelHelpers.extends({}, t, { canceledAdgroupIDs: e })
          );
        },
      };
    ((l.AdsExperimentsDeliveryPushStateReducerPlugin = h),
      (l.AdsExperimentsCampaignGroupsWithMutatedDeliveryPushAdgroupsReducerPlugin =
        C),
      (l.AdsExperimentsCreativeDeliveryPushPublishCompletedReducerPlugin = b),
      (l.AdsExperimentsDeliveryPushCancelReducerPlugin = v));
  },
  98,
);
