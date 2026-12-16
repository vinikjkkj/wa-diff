__d(
  "WAWebCustomerManagerExportCsvUtils",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebFileSaver",
    "WAWebFileSaverTypes",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = /^\'*\s*(?:[=+@\t\r]|-(?!\d+(?:\.\d+)?$))/,
      u = r("JSResourceForInteraction")("papaparse").__setRef(
        "WAWebCustomerManagerExportCsvUtils",
      );
    function c(e, t) {
      return o("WAWebFileSaver").FileSaver.downloadData(
        new Blob(["\uFEFF" + e], { type: "text/csv;charset=utf-8" }),
        t + "_" + new Date().toISOString().slice(0, 10),
        o("WAWebFileSaverTypes").AllowedFileExtensions.CSV,
      );
    }
    async function d(t, n) {
      var r;
      try {
        r = await u.load();
      } catch (t) {
        throw (
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "Failed to load PapaParse library: ",
                  "",
                ])),
              t,
            )
            .verbose()
            .sendLogs("customer-manager-export-csv-library-load-failed", {
              sampling: 1,
            }),
          t
        );
      }
      return r.unparse(
        {
          fields: [].concat(t),
          data: n.map(function (e) {
            return [].concat(e);
          }),
        },
        { escapeFormulae: s },
      );
    }
    function m(e) {
      return e.startsWith("'") && s.test(e.slice(1)) ? e.slice(1) : e;
    }
    ((l.downloadCustomerManagerCsv = c),
      (l.buildCustomerManagerCsv = d),
      (l.removeCustomerManagerCsvFormulaGuard = m));
  },
  98,
);
