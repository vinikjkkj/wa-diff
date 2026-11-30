__d(
  "AdsDeliveryScaleGoodCampaignRawDataUtils",
  ["DateTime", "Timezone"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      return e == null || t == null ? null : { lower: e, upper: t };
    }
    function s(e, t) {
      return c(
        e == null ? void 0 : e.scale_good_campaign_extra_data,
        t,
        e == null ? void 0 : e.scoreLiftData,
      );
    }
    function u(e) {
      return (e != null ? e : [])
        .map(function (e) {
          return e.additional_budget_percent == null ||
            e.estimated_conv_lift == null ||
            e.is_recommended == null
            ? null
            : {
                additionalBudgetPercent: e.additional_budget_percent,
                estimatedConvLift: e.estimated_conv_lift,
                isRecommended: e.is_recommended,
              };
        })
        .filter(Boolean);
    }
    function c(t, n, a) {
      var i,
        l = n != null;
      return (
        (i = l
          ? n == null
            ? void 0
            : n.good_campaign_budget_mappings
          : t == null
            ? void 0
            : t.good_campaign_budget_mappings) != null
          ? i
          : []
      )
        .map(function (t) {
          var n = t.budget_recommendation_options,
            i = t.campaign_group_id,
            l = t.campaign_id,
            s = t.daily_budget,
            c = t.fallback_budget_recommendation_options,
            d = t.good_campaign_duration,
            m = t.is_budget_rec_from_ll_of,
            p = t.is_one_to_n_acb,
            _ = t.lifetime_budget,
            f = t.rank,
            g = t.version;
          if (
            n == null ||
            l == null ||
            i == null ||
            s == null ||
            _ == null ||
            f == null ||
            g == null ||
            p == null
          )
            return null;
          var h = {
            budgetRecommendationOptions: u(n),
            fallbackBudgetRecommendationOptions: u(c),
            campaignGroupID: i,
            campaignID: l,
            dailyBudget: parseInt(String(s), 10),
            lifetimeBudget: parseInt(String(_), 10),
            rank: Number(f),
            version: g,
            scoreLiftData: a,
            isOneToNACB: p,
            isBudgetRecFromLlOf: m != null ? m : !1,
          };
          if (d != null) {
            var y = {
              durationRecommendationOptions:
                d == null
                  ? void 0
                  : d.duration_recommendation_options.map(function (t) {
                      var n =
                        t.is_outcome_forecast_enabled === !0
                          ? e(
                              t.ofs_estimated_conv_lift_lower_bound,
                              t.ofs_estimated_conv_lift_upper_bound,
                            )
                          : null;
                      return babelHelpers.extends(
                        {
                          additional_budget: parseInt(
                            String(t.additional_budget),
                            10,
                          ),
                          additionalDurationInDays: parseInt(
                            String(t.additional_duration_in_days),
                            10,
                          ),
                          estimated_conv_lift: parseFloat(
                            String(t.estimated_conv_lift),
                          ),
                          recommendedEndDate: r("DateTime").create(
                            parseInt(String(t.recommended_end_date), 10),
                            o("Timezone").UTC,
                          ),
                        },
                        n != null ? { ofsLiftRange: n } : {},
                      );
                    }),
              startDate: r("DateTime").create(
                parseInt(String(d == null ? void 0 : d.start_date), 10),
                o("Timezone").UTC,
              ),
              endDate: r("DateTime").create(
                parseInt(String(d == null ? void 0 : d.end_date), 10),
                o("Timezone").UTC,
              ),
            };
            h.goodCampaignDuration = y;
          }
          return h;
        })
        .filter(Boolean);
    }
    ((l.getOfsLiftRange = e), (l.extractGoodCampaignRawDataListFromRec = s));
  },
  98,
);
