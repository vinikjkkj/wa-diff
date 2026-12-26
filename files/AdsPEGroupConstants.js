__d(
  "AdsPEGroupConstants",
  ["AdsInsightsGroupDimensionConfigTypes"],
  function (t, n, r, o, a, i, l) {
    var e = 200,
      s = 20,
      u = 5,
      c = "parent",
      d = "budget_pool",
      m = "portfolio";
    function p(e) {
      return (
        e === c ||
        e === d ||
        e === m ||
        o(
          "AdsInsightsGroupDimensionConfigTypes",
        ).isCustomLabelGroupingDimension(e)
      );
    }
    var _ = "__local_drafts__",
      f = "__needs_attention__",
      g = "__rest_of_campaigns__",
      h = 10,
      y = 15;
    function C(e) {
      return e === f || e === g;
    }
    var b = {
      expandedGroupKeys: [],
      groupIDsByKey: {},
      groupObjectCounts: {},
      groupPageIndex: 0,
      groupingDimension: null,
    };
    ((l.GROUP_EXPAND_LIMIT = e),
      (l.PARENT_INITIAL_BATCH_SIZE = s),
      (l.GROUP_VIEWPORT_BUFFER = u),
      (l.PARENT_GROUPING_DIMENSION = c),
      (l.BUDGET_POOL_GROUPING_DIMENSION = d),
      (l.PORTFOLIO_GROUPING_DIMENSION = m),
      (l.isDynamicGroupingDimension = p),
      (l.DRAFTS_GROUP_KEY = _),
      (l.NEEDS_ATTENTION_GROUP_KEY = f),
      (l.REST_OF_CAMPAIGNS_GROUP_KEY = g),
      (l.PRIORITIZED_HIGHLIGHTS_MAX = h),
      (l.PRIORITIZED_HIGHLIGHTS_MAX_WITH_MONITORS = y),
      (l.isPrioritizedGroupKey = C),
      (l.ADS_PE_GROUP_DEFAULTS = b));
  },
  98,
);
