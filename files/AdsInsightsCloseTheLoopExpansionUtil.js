__d(
  "AdsInsightsCloseTheLoopExpansionUtil",
  ["fbt", "DateTime", "convertCTLTimeSeriesData", "gkx"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = [
        "reels_pc_recommendation",
        "offsite_conversion",
        "signals_growth_capi_v2",
      ],
      u = ["pixelless_lpv_optimization_goal", "offsite_conversion"],
      c = [
        "URCOffsiteConversionTitleVariantCloseTheLoopInsights",
        "URCOffsiteConversionOutcomeTitleVariantCloseTheLoopInsights",
        "URCSignalsGrowthCapiV2TitleVariantCloseTheLoopInsights",
        "URCSignalsGrowthCapiV2OutcomeTitleVariantCloseTheLoopInsights",
        "URCReelsPcRecommendationMFRTitleVariantCloseTheLoopInsights",
        "URCReelsPcRecommendationMFROutcomeTitleVariantCloseTheLoopInsights",
      ],
      d = function (t) {
        return t == null ? !1 : c.includes(t);
      },
      m = function (t, n) {
        if (t == null || n == null) return !1;
        var e = v(n);
        return e == null || e < 0 || !_(t, "PFR") ? !1 : p();
      },
      p = function () {
        return r("gkx")("9185");
      },
      _ = function (n, r) {
        return r === "PFR"
          ? u.includes(n)
          : r === "MFR"
            ? e.includes(n) ||
              e.some(function (e) {
                return n.includes(e);
              })
            : !1;
      },
      f = s._(/*BTDS*/ ""),
      g = function (t) {
        return t == null || t === "" ? s._(/*BTDS*/ "") : s._(/*BTDS*/ "");
      },
      h = s._(/*BTDS*/ ""),
      y = s._(/*BTDS*/ ""),
      C = s._(/*BTDS*/ "");
    function b(e, t, n) {
      var o = r("DateTime").create(e, n).format("F j"),
        a = r("DateTime").create(t, n).format("F j");
      return s._(/*BTDS*/ "", [
        s._param("startDate", o),
        s._param("endDate", a),
      ]);
    }
    var v = function (t) {
      var e = t == null ? void 0 : t.delta;
      return e == null ? null : Math.ceil(e * 100);
    };
    ((l.isCloseTheLoopMFRExpansionEnabled = d),
      (l.isCloseTheLoopPFRExpansionEnabled = m),
      (l.CTL_CHART_HEADER_TEXT = f),
      (l.getCTLChartDescriptionText = g),
      (l.CTL_SYD_INCENTIVE_SECTION_HEADER_TEXT = h),
      (l.CTL_ACTUAL_CPR_TEXT = y),
      (l.CTL_PLE_BAU_CPR_TEXT = C),
      (l.getCTLChartFooterText = b),
      (l.convertTimeSeriesData = r("convertCTLTimeSeriesData")),
      (l.getCloseTheLoopInsightCPRLift = v));
  },
  226,
);
