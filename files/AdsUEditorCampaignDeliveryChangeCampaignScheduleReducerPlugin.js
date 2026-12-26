__d(
  "AdsUEditorCampaignDeliveryChangeCampaignScheduleReducerPlugin",
  [
    "AdCampaignDestination",
    "AdsCampaignRecordAccessors",
    "AdsFrequencyControlGKUtils",
    "AdsMutators",
    "AdsUEditorCampaignDeliveryChangeCampaignScheduleActionFlux",
    "AdsUEditorCampaignReducerUtils",
    "CTXDaypartingOnAMUtils",
    "immutable",
    "unixTimestampFromDate",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Set([
      r("AdCampaignDestination").INSTAGRAM_LIVE,
      r("AdCampaignDestination").FACEBOOK_AND_INSTAGRAM_LIVE,
    ]);
    function s(e) {
      var t,
        n = r("AdsCampaignRecordAccessors").adset_schedule.get(e),
        a =
          ((t = r("AdsCampaignRecordAccessors").pacing_type.get(e)) == null
            ? void 0
            : t.includes("day_parting")) === !0;
      return (n == null || n.size === 0) && !a
        ? e
        : o("AdsMutators").chain(
            r("AdsCampaignRecordAccessors").adset_schedule.set(
              r("immutable").List(),
            ),
            function (e) {
              return a
                ? r("AdsCampaignRecordAccessors").pacing_type.set(
                    r("immutable").List(["standard"]),
                    e,
                  )
                : e;
            },
          )(e);
    }
    var u = {
        reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
          {},
          function (t, n) {
            return o("AdsMutators").mutateEach(
              t,
              n.campaignIDs,
              function (t, a) {
                if (
                  e.has(r("AdsCampaignRecordAccessors").destination_type.get(t))
                )
                  return s(t);
                if (
                  n.onlyForOptimizationGoal != null &&
                  r("AdsCampaignRecordAccessors").optimization_goal.get(t) !==
                    n.onlyForOptimizationGoal
                )
                  return t;
                var i = t.adset_schedule;
                if (
                  n.adsetSchedule.length === 0 &&
                  i != null &&
                  i.size > 0 &&
                  !o("CTXDaypartingOnAMUtils").isFullDaySchedule(i.toJS()) &&
                  n.pacingType != null &&
                  n.pacingType.some(function (e) {
                    return e === "day_parting";
                  }) &&
                  !(
                    n.isUserInitiated === !0 &&
                    t.frequency_control_specs != null &&
                    t.frequency_control_specs.size > 0 &&
                    o(
                      "AdsFrequencyControlGKUtils",
                    ).isAccountEligibleForTargetFrequencyDaypartingFrictionMediumRock()
                  )
                )
                  return t;
                var l = n.adsetSchedule,
                  u = n.timezoneID;
                if (
                  u != null &&
                  o("CTXDaypartingOnAMUtils").isScheduleTrimmingEnabled()
                ) {
                  var c = t.start_time,
                    d = t.end_time;
                  if (l.length > 0 && c != null && d != null) {
                    var m = r("unixTimestampFromDate")(c),
                      p = r("unixTimestampFromDate")(d),
                      _ = o("CTXDaypartingOnAMUtils").getCampaignDateRangeDays(
                        m,
                        p,
                        u,
                      );
                    if (_.size < 7) {
                      var f = o(
                        "CTXDaypartingOnAMUtils",
                      ).trimScheduleToCampaignDays(l, _);
                      f != null && f.length > 0 && (l = f);
                    }
                  }
                }
                return o("AdsMutators").chain(
                  r("AdsCampaignRecordAccessors").adset_schedule.set(
                    r("immutable").fromJS(l),
                  ),
                  function (e) {
                    return (e.lifetime_budget != null &&
                      e.lifetime_budget > 0) ||
                      (e.daily_budget != null && e.daily_budget > 0)
                      ? r("AdsCampaignRecordAccessors").pacing_type.set(
                          r("immutable").List(n.pacingType),
                          e,
                        )
                      : e;
                  },
                )(t);
              },
            );
          },
          o("AdsUEditorCampaignDeliveryChangeCampaignScheduleActionFlux")
            .actionType,
        ),
      },
      c = u;
    l.default = c;
  },
  98,
);
