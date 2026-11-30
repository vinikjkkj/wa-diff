__d(
  "adsReachFrequencyStateMergeTargetingFromState",
  ["AdsReachFrequencyConstants"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n = babelHelpers.extends({}, t.targetingSpec, e.placement);
      (n.age_max === o("AdsReachFrequencyConstants").Targeting.AGE_MAX &&
        delete n.age_max,
        (e.targetingSpec = n),
        (e.targeting = t.targeting),
        (e.targetingMetaInfo = t.targetingMetaInfo));
    }
    l.default = e;
  },
  98,
);
