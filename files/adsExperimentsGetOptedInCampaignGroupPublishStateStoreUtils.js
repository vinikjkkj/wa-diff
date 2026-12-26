__d(
  "adsExperimentsGetOptedInCampaignGroupPublishStateStoreUtils",
  [
    "AdsAPICampaignGroupRecordUtils",
    "AdsDraftFragmentStore",
    "AdsPECampaignGroupSelectors",
    "adsConvertAdObjectRecordToPlainJS",
    "first",
    "isEmpty",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(e) {
      var t = e.response.fragment_statuses,
        n =
          t == null
            ? void 0
            : t.data.filter(function (e) {
                return e.ad_object_type === "campaign";
              }),
        a =
          t == null
            ? void 0
            : t.data.filter(function (e) {
                if (
                  e == null ||
                  e.ad_object_type !== "campaign" ||
                  e.status !== "SUCCESS"
                )
                  return !1;
                var t = e.ad_object_id,
                  n =
                    t != null
                      ? o("AdsPECampaignGroupSelectors")
                          .getByFieldsSelector()(t, {
                            ad_creation_package_config: null,
                            is_opted_into_experiments: null,
                            smart_promotion_type: null,
                          })
                          .getValue()
                      : null;
                return (
                  n != null &&
                  !o("AdsAPICampaignGroupRecordUtils").isSmartAppPromotion(
                    r("qex")._("3278") === !0
                      ? n
                      : r("adsConvertAdObjectRecordToPlainJS")(n),
                  ) &&
                  (!o("AdsAPICampaignGroupRecordUtils").isAutomatedShoppingAds(
                    n,
                  ) ||
                    n.ad_creation_package_config == null) &&
                  n.is_opted_into_experiments === !0
                );
              }),
        i = n != null && n.length > 1,
        l = a != null && a.length > 0,
        s = !i && a != null ? r("first")(a) : null,
        u = s == null ? void 0 : s.ad_object_id;
      return {
        isBulkPublishReasonForNoData: l && i,
        isOptedInCampaignGroupPublished: l && !i,
        campaignGroupID: u,
      };
    }
    function u(t) {
      var n = t.response.fragment_statuses,
        o =
          n == null
            ? void 0
            : n.data.filter(function (e) {
                return e.ad_object_type === "campaign";
              });
      return o == null
        ? void 0
        : o
            .map(function (t) {
              var n, o, a, i, l, s, u, c, d, m, p, _;
              if (t.status !== "SUCCESS") return null;
              var f = r("AdsDraftFragmentStore").getCached(t.fragment_id),
                g =
                  ((n = f.values) == null ||
                  (n = n.find(function (e) {
                    return e.field === "is_opted_into_experiments";
                  })) == null
                    ? void 0
                    : n.new_value) === "true";
              if (
                !g ||
                ((o = f.values) == null
                  ? void 0
                  : o.find(function (e) {
                      return e.field === "ab_test_config";
                    })) == null
              )
                return null;
              var h = JSON.parse(
                (a =
                  (i = f.values) == null ||
                  (i = i.find(function (e) {
                    return e.field === "ab_test_config";
                  })) == null
                    ? void 0
                    : i.new_value) != null
                  ? a
                  : "{}",
              );
              if (h == null) return null;
              var y =
                  (l = JSON.parse(
                    (s =
                      (u = f.values) == null ||
                      (u = u.find(function (e) {
                        return e.field === "lightweight_split_test_options";
                      })) == null
                        ? void 0
                        : u.new_value) != null
                      ? s
                      : "{}",
                  )) != null
                    ? l
                    : {},
                C =
                  (c = f.values) == null ||
                  (c = c.find(function (e) {
                    return e.field === "lightweight_split_test";
                  })) == null ||
                  (c = c.new_value) == null
                    ? void 0
                    : c.replace(/\"/g, "");
              return {
                durationInSeconds: h.duration_in_seconds,
                keyMetric: h.key_metric,
                testVariable: h.test_variable,
                creativeMulticellTest: (e || (e = r("isEmpty")))(
                  h.creative_multicell_test,
                )
                  ? null
                  : {
                      adgroupIDs:
                        (d = h.creative_multicell_test) == null
                          ? void 0
                          : d.adgroup_ids,
                      studyID:
                        (m = h.creative_multicell_test) == null
                          ? void 0
                          : m.study_id,
                      dailyBudget:
                        (p = h.creative_multicell_test) == null
                          ? void 0
                          : p.daily_budget,
                      budgetPercentage:
                        (_ = h.creative_multicell_test) == null
                          ? void 0
                          : _.budget_percentage,
                    },
                upgradeSolutionIDs: y.upgrade_solution_ids,
                campaignGroupID: t.ad_object_id,
                lightweightSplitTest: C,
              };
            })
            .filter(Boolean);
    }
    ((l.adsExperimentsGetOptedInCampaignGroupPublishStateFromPublishResponse =
      s),
      (l.adsExperimentsGetOptedInCampaignGroupABTestConfigsFromPublishResponse =
        u));
  },
  98,
);
