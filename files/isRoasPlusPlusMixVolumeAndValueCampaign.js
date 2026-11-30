__d(
  "isRoasPlusPlusMixVolumeAndValueCampaign",
  ["AdsRoasPlusPlusGoalMapping", "isRoasPlusPlusEnabledForAccount"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      return (
        o(
          "isRoasPlusPlusEnabledForAccount",
        ).isRoasPlusPlusEnabledForAccount() &&
        o("AdsRoasPlusPlusGoalMapping").getRoasPlusPlusTileForGoal(e, t) ===
          "mix_volume_and_value"
      );
    }
    function s(t) {
      var n = t.filter(function (t) {
        var n = t.optimizationGoal,
          r = t.settingType;
        return e(n, r);
      }).length;
      return n === 0 ? "none" : n === t.length ? "all" : "some";
    }
    function u(t) {
      return t.some(function (t) {
        var n = t.campaignGroupBidStrategy,
          r = t.optimizationGoal,
          o = t.settingType;
        return n == null && e(r, o);
      });
    }
    ((l.isRoasPlusPlusMixVolumeAndValueCampaign = e),
      (l.getRoasPlusPlusMixVolumeAndValueSelection = s),
      (l.hasRoasPlusPlusMixVolumeAndValueInABO = u));
  },
  98,
);
