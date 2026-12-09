__d(
  "WAWebCustomerManagerCsvImportQpl",
  [
    "WAWebCustomerManagerImportSaveAction",
    "WAWebCustomerManagerQplFlow",
    "qpl",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 2,
      s = 6e4,
      u = o("WAWebCustomerManagerQplFlow").createCustomerManagerQplFlow(
        r("qpl")._(450248370, "3765"),
        s,
      );
    function c(e) {
      return u.startRun({ int: { rows_total: e } }, _(e));
    }
    function d(e) {
      e.endFail("preflight_failed");
    }
    function m(e, t, n) {
      e.endFail("rows_failed", {
        int: { rows_failed: t },
        string: { error_source: n },
      });
    }
    function p(e) {
      e.endSuccess();
    }
    function _(t) {
      return (
        t *
          (6e4 /
            o("WAWebCustomerManagerImportSaveAction").getImportPacing()
              .rowsPerMinute) *
          e +
        s
      );
    }
    ((l.startCsvImport = c),
      (l.endCsvImportPreflightFailed = d),
      (l.endCsvImportRowsFailed = m),
      (l.endCsvImportSuccess = p));
  },
  98,
);
