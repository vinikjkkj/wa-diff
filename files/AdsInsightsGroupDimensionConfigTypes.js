__d(
  "AdsInsightsGroupDimensionConfigTypes",
  ["$InternalEnum", "AdsMgmtCustomLabelsGatingUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = n("$InternalEnum").Mirrored([
        "CUSTOM_LABEL",
        "FILTER_BASED",
        "PARENT",
        "TIME_BUCKET",
      ]),
      s = /^custom_label:(CAMPAIGN_GROUP|CAMPAIGN):([1-9]\d*)$/;
    function u(e) {
      return e != null && s.test(e);
    }
    function c(e, t) {
      var n = "custom_label:" + e + ":" + t;
      return u(n) ? n : null;
    }
    function d(e) {
      var t = e == null ? null : s.exec(e);
      return t == null
        ? null
        : {
            labelID: t[2],
            level: t[1] === "CAMPAIGN_GROUP" ? "CAMPAIGN_GROUP" : "CAMPAIGN",
          };
    }
    function m(e, t) {
      return t === "ad_set" || (t === "campaign" && e === "CAMPAIGN_GROUP");
    }
    var p = [
        "budget_strategy",
        "buying_type",
        "funnel_stage",
        "bid_strategy",
        "attribution_setting",
        "objective",
        "performance_goal",
        "conversion_event",
        "conversion_location",
        "delivery_status",
        "special_ad_categories",
        "buy_with_integration_partner",
        "budget_scheduling",
        "attribution_count_type",
        "spending_limit_type",
        "start_time",
        "end_time",
        "recently_changed",
        "evergreen",
        "parent",
        "budget_pool",
        "portfolio",
      ],
      _ = "None";
    function f(e) {
      if (e == null) return null;
      if (u(e))
        return o(
          "AdsMgmtCustomLabelsGatingUtils",
        ).getIsAccountInCustomLabelsWithoutExposure()
          ? e
          : null;
      for (var t of p) if (t === e) return t;
      return null;
    }
    var g = 8;
    ((l.DimensionType = e),
      (l.isCustomLabelGroupingDimension = u),
      (l.makeCustomLabelGroupingDimension = c),
      (l.parseCustomLabelGroupingDimension = d),
      (l.isCustomLabelGroupingLevelAvailable = m),
      (l.GroupingDimensionTypeValues = p),
      (l.NONE_DIMENSION_VALUE = _),
      (l.coerceGroupingDimension = f),
      (l.INITIAL_CUSTOM_LABEL_LIST_COUNT = g));
  },
  98,
);
