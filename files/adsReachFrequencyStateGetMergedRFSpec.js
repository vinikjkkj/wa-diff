__d(
  "adsReachFrequencyStateGetMergedRFSpec",
  ["getByPath", "isTruthy"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 2e5;
    function s(t, n, o) {
      if (t.length === 0)
        return {
          minCampaignDuration: n.min_campaign_duration.US,
          maxCampaignDuration: n.max_campaign_duration.US,
          maxDaysToFinish: n.max_days_to_finish.US,
          minReachLimits: r("getByPath")(n, ["min_reach_limits", "US"]) || e,
        };
      var a = t.map(function (e) {
          return n.min_campaign_duration[e];
        }),
        i = t.map(function (e) {
          return n.max_campaign_duration[e];
        }),
        l = t.map(function (e) {
          return n.max_days_to_finish[e];
        }),
        s = t.map(function (t) {
          return r("getByPath")(n, ["min_reach_limits", t]) || e;
        });
      return {
        minCampaignDuration: Math.max.apply(Math, a),
        maxCampaignDuration: r("isTruthy")(o)
          ? n.global_io_max_campaign_duration
          : Math.min.apply(Math, i),
        maxDaysToFinish: Math.min.apply(Math, l),
        minReachLimits: Math.max.apply(Math, s),
      };
    }
    ((l.MIN_REACH = e), (l.getMergedRFSpec = s));
  },
  98,
);
