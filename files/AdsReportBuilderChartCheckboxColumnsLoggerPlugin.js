__d(
  "AdsReportBuilderChartCheckboxColumnsLoggerPlugin",
  ["logCheckboxColumnsChange"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        log: function (t) {
          r("logCheckboxColumnsChange")(
            t.checkboxColumns,
            t.checkboxColumnsEventSource,
            t.isBreakdown,
          );
        },
      },
      s = e;
    l.default = s;
  },
  98,
);
