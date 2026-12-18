__d(
  "PerformanceSummaryShopsAdsMetricUtils",
  ["fbt", "AdsInsightsTableFormatter"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = "actions:onsite_conversion.purchase",
      u = "shops_assisted_purchases",
      c = "shops_assisted_purchases_conversion_value",
      d = "cost_per_action_type:omni_purchase",
      m = "purchase_roas:omni_purchase",
      p = "action_values:omni_purchase",
      _ = "action_values:onsite_conversion.purchase",
      f = "action_values:offsite_conversion.fb_pixel_purchase",
      g = "action_values:app_custom_event.fb_mobile_purchase",
      h = "action_values:offline_conversion.purchase",
      y = [_, f, g, h],
      C = [m, p, d],
      b = [p].concat(y),
      v = "\u2013\u2013";
    function S(e, t, n) {
      var r = o("AdsInsightsTableFormatter").getFieldFormatter(e, n),
        a = t != null && t > 0 ? r(t) : v;
      return s._(/*BTDS*/ "", [s._param("number or currency", a)]);
    }
    ((S.displayName = S.name + " [from " + i.id + "]"),
      (l.ONSITE_PURCHASES_METRIC = e),
      (l.SHOPS_ASSISTED_PURCHASES_METRIC = u),
      (l.SHOPS_ASSISTED_PURCHASES_CONVERSION_VALUE_METRIC = c),
      (l.COST_PER_PURCHASE_METRIC = d),
      (l.TOTAL_ROAS_METRIC = m),
      (l.TOTAL_PCV_METRIC = p),
      (l.ONSITE_PCV_METRIC = _),
      (l.SHOPS_ADS_PERFORMANCE_SUMMARY_PCV_BREAKDOWN_METRICS = y),
      (l.KPI_METRICS = C),
      (l.TIMELINE_METRICS = b),
      (l.EMPTY_VALUE = v),
      (l.formatROASCardMetricContent = S));
  },
  226,
);
