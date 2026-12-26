__d(
  "AdsReportBuilderCreateCustomMetricSuccessStatReducerPlugin",
  [
    "AdsDataAtom",
    "AdsReportBuilderChartCheckboxColumnsLogDataAction",
    "AdsReportBuilderChartLimit",
    "AdsReportBuilderCheckboxColumnChangesEventSources",
    "AdsReportBuilderColumnChangesEventSources",
    "AdsReportBuilderCustomMetricRecord",
    "AdsReportBuilderMetricUpdateAction",
    "AdsReportBuilderRoutingActions",
    "curry",
    "ifRequired",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = {
        reduce: function (n, a) {
          var t,
            l = o(
              "AdsReportBuilderCustomMetricRecord",
            ).makeAdsReportBuilderCustomMetricRecord(a.customMetricRecord),
            s;
          (t = r("ifRequired"))("AdsReportBuilderColumnStore", function (e) {
            s = e;
          });
          var u;
          t("AdsReportBuilderMetricUtil", function (e) {
            u = e;
          });
          var c;
          t("AdsReportBuilderViewTypeDataProvider", function (e) {
            c = e;
          });
          var d;
          return (
            t("adsReportBuilderValidCheckboxColumnsSelector", function (e) {
              d = e;
            }),
            s &&
              u &&
              c &&
              (e || (e = r("AdsDataAtom"))).addPostDispatchCallback(
                function () {
                  var e = s.getMetricsSelector(),
                    t = u.makeCustomMetricID(l),
                    n = c(),
                    a = e.concat(t),
                    m,
                    p;
                  if (n === "TIME_SERIES" || n === "BAR") {
                    var _ = d().checkboxColumnsRecord.checkboxMetrics || [],
                      f = _.concat(t),
                      g = r(
                        "AdsReportBuilderCheckboxColumnChangesEventSources",
                      ).CREATE_CUSTOM_COLUMN;
                    (n === "TIME_SERIES" &&
                      e.length >=
                        o("AdsReportBuilderChartLimit").lineChartMetricLimit) ||
                    (n === "BAR" &&
                      e.length >=
                        o("AdsReportBuilderChartLimit").barChartMetricLimit)
                      ? ((m = { checkboxMetrics: f }),
                        (p = function () {
                          return r(
                            "AdsReportBuilderChartCheckboxColumnsLogDataAction",
                          ).dispatch(
                            {
                              checkboxColumns: f,
                              checkboxColumnsEventSource: g,
                              isBreakdown: !1,
                            },
                            {
                              line: "90",
                              module:
                                "AdsReportBuilderCreateCustomMetricSuccessStatReducerPlugin.js",
                              moduleID: i.id,
                            },
                          );
                        }))
                      : ((m = { metrics: a, checkboxMetrics: f }),
                        (p = function () {
                          (r("AdsReportBuilderMetricUpdateAction").dispatch(
                            {
                              columns: a,
                              eventSource: r(
                                "AdsReportBuilderColumnChangesEventSources",
                              ).CUSTOM_METRIC_EDITOR,
                            },
                            {
                              line: "103",
                              module:
                                "AdsReportBuilderCreateCustomMetricSuccessStatReducerPlugin.js",
                              moduleID: i.id,
                            },
                          ),
                            r(
                              "AdsReportBuilderChartCheckboxColumnsLogDataAction",
                            ).dispatch(
                              {
                                checkboxColumns: f,
                                checkboxColumnsEventSource: g,
                                isBreakdown: !1,
                              },
                              {
                                line: "108",
                                module:
                                  "AdsReportBuilderCreateCustomMetricSuccessStatReducerPlugin.js",
                                moduleID: i.id,
                              },
                            ));
                        }));
                  } else
                    ((m = { metrics: a }),
                      (p = r("curry")(
                        r("AdsReportBuilderMetricUpdateAction").dispatch,
                        {
                          columns: a,
                          eventSource: r(
                            "AdsReportBuilderColumnChangesEventSources",
                          ).CUSTOM_METRIC_EDITOR,
                        },
                      )));
                  o("AdsReportBuilderRoutingActions").maybeNavigateWithParams(
                    m,
                    p,
                  );
                },
              ),
            n.set(a.customMetricRecord.id, l)
          );
        },
      },
      u = s;
    l.default = u;
  },
  98,
);
