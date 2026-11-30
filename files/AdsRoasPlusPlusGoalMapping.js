__d(
  "AdsRoasPlusPlusGoalMapping",
  ["AdsAPIOptimizationGoals"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return (
        e === r("AdsAPIOptimizationGoals").VALUE ||
        e === r("AdsAPIOptimizationGoals").RETURN_ON_AD_SPEND
      );
    }
    function s(e) {
      return e === "maximize_volume"
        ? r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS
        : r("AdsAPIOptimizationGoals").VALUE;
    }
    function u(t, n) {
      return t === "maximize_volume"
        ? n === r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS
        : e(n);
    }
    function c(t, n) {
      return t === r("AdsAPIOptimizationGoals").OFFSITE_CONVERSIONS
        ? "maximize_volume"
        : e(t)
          ? n === "ALPHA_PERCENT" || n === "AUTO_SHARE_OF_WALLET"
            ? "mix_volume_and_value"
            : "maximize_value"
          : null;
    }
    function d(e, t) {
      if (t.length === 0) return c(e, null);
      var n = t.map(function (t) {
          return c(e, t);
        }),
        r = n[0],
        o = babelHelpers.arrayLikeToArray(n).slice(1);
      return o.every(function (e) {
        return e === r;
      })
        ? r
        : null;
    }
    function m(e) {
      return e === "mix_volume_and_value"
        ? { setting: 0, setting_type: "AUTO_SHARE_OF_WALLET" }
        : {};
    }
    ((l.getGoalForRoasPlusPlusTile = s),
      (l.isRoasPlusPlusTileOnGoal = u),
      (l.getRoasPlusPlusTileForGoal = c),
      (l.getRoasPlusPlusTileForCampaigns = d),
      (l.getValueVolumeSettingForRoasPlusPlusTile = m));
  },
  98,
);
