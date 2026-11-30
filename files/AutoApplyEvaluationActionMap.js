__d(
  "AutoApplyEvaluationActionMap",
  ["AdRuleEvaluationType", "AutoApplyActionType"],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u = new Map([
        [
          (e = r("AdRuleEvaluationType")).AUTOFLOW,
          (s = r("AutoApplyActionType")).ENABLE_AUTOFLOW,
        ],
        [e.ADVANTAGE_PLUS_PLACEMENTS, s.ENABLE_ADVANTAGE_PLUS_PLACEMENTS],
        [e.GEN_UNCROP, s.ENABLE_GEN_UNCROP],
        [e.MUSIC, s.ENABLE_MUSIC],
        [e.LANDING_PAGE_VIEWS, s.ENABLE_LANDING_PAGE_VIEWS],
        [e.REELS_PLACEMENTS, s.ENABLE_REELS_PLACEMENTS],
        [e.ADVANTAGE_PLUS_AUDIENCE, s.ENABLE_ADVANTAGE_PLUS_AUDIENCE],
        [e.PRODUCT_SET_BOOSTING, s.ENABLE_PRODUCT_SET_BOOSTING],
        [e.SHOPS_ADS_SAOFF, s.ENABLE_SHOPS_ADS_SAOFF],
        [e.WTWA_UPSELL_IN_DUPLICATION, s.ENABLE_WTWA_UPSELL_IN_DUPLICATION],
      ]);
    l.AutoApplyEvaluationActionMap = u;
  },
  98,
);
