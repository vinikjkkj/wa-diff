__d(
  "PerformanceSummaryWidgetUtils",
  [
    "fbt",
    "AdsPerformanceSummaryTypes",
    "PerformanceSummaryChartsUtils",
    "PerformanceSummaryLineChartGeoAxisLabelFormatter",
    "PerformanceSummaryTabsConstants",
    "PerformanceSummaryWidgetPlugins",
    "PeriodUnit",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e = [
        "deliveryErrors",
        "deliveryWarnings",
        "unrecordablePurchasesCard",
        "saWebsiteOnlyTrafficeGuidance",
        "performance",
        "MAIBAGoldenPathEntrypointCard",
        "advertiserTrendsCard",
        "topProducts",
        "topProductsL2",
        "topProductsL3",
        "audienceSaturationCard",
        "creativeInspirationInsightsUnifiedCard",
        "creativeInsightsCard",
        "ODAXAdoptionGuidanceCard",
        "cdaCatalogIssues",
        "ctmMessagingReportGuidanceCard",
        "adCreativePerformanceGuidance",
        "capiOptimizationCard",
        "delivery",
        "campaignDuplicationCard",
        "ctxFunnelChart",
        "splitTest",
        "breakdownCharts",
        "playableHeatmap",
        "ageGenderMisdeliveryPerceptionGuidance",
        "engagement",
        "interactivity",
        "marketingMessagesGuidanceCard",
      ],
      u = [
        "limitedByBudgetGuidanceCard",
        "limitedByBidGuidanceCard",
        "budgetCPAGuidanceCard",
        "budgetForecasterCard",
        "bidForecasterCard",
      ];
    function c(t) {
      return t ===
        o("AdsPerformanceSummaryTypes").PerformanceSummaryFlexGroupsEnum.Default
        ? e
        : t ===
            o("AdsPerformanceSummaryTypes").PerformanceSummaryFlexGroupsEnum
              .BudgetTab
          ? u
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  t,
              );
            })();
    }
    function d(e, t) {
      return c(e)
        .map(function (e) {
          return r("PerformanceSummaryWidgetPlugins").get(e);
        })
        .filter(function (e) {
          return e.isEnabled(t);
        });
    }
    function m(e) {
      return e === o("PerformanceSummaryTabsConstants").PSTabID.BUDGET
        ? o("AdsPerformanceSummaryTypes").PerformanceSummaryFlexGroupsEnum
            .BudgetTab
        : o("AdsPerformanceSummaryTypes").PerformanceSummaryFlexGroupsEnum
            .Default;
    }
    function p(e, t, n, a) {
      for (
        var i,
          l = e
            ? o("PerformanceSummaryLineChartGeoAxisLabelFormatter")
                .DISPLAY_DATE_FORMAT_WITH_YEAR
            : o("PerformanceSummaryLineChartGeoAxisLabelFormatter")
                .DISPLAY_DATE_FORMAT,
          u = new Map(),
          c =
            (i = t == null ? void 0 : t.measure(r("PeriodUnit").day)) != null
              ? i
              : 0,
          d = 0;
        d < c;
        d++
      ) {
        var m = t == null ? void 0 : t.getStartDateTime().addDays(d),
          p = m == null ? void 0 : m.format(l);
        p != null && u.set(p, null);
      }
      var _ = new Set(u.keys());
      return (
        n == null ||
          n.forEach(function (e) {
            var t = e.interval,
              n = e.value,
              r = t.getStartDateTime().toFBDate(),
              o = n != null ? parseFloat(String(n)) : null,
              a = r.format(l);
            _.has(a) && u.set(a, o);
          }),
        [
          {
            name: s._(/*BTDS*/ ""),
            labels: [o("PerformanceSummaryChartsUtils").DATETIME_KEY, a],
            value: Array.from(u),
          },
        ]
      );
    }
    ((l.getEnabledWidgets = d),
      (l.getWidgetsFlexGroup = m),
      (l.getSanitizedChartsData = p));
  },
  226,
);
