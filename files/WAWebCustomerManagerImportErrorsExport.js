__d(
  "WAWebCustomerManagerImportErrorsExport",
  [
    "fbt",
    "WALogger",
    "WAWebContactImportSmartColumnDetection",
    "WAWebCustomerManagerCustomFieldLabels",
    "WAWebCustomerManagerCustomFieldTypes",
    "WAWebCustomerManagerExportColumns",
    "WAWebCustomerManagerExportCsvUtils",
    "WAWebCustomerManagerImportErrorMessage",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = "originalRowIndex";
    function c() {
      return s._(/*BTDS*/ "").toString();
    }
    function d() {
      return s._(/*BTDS*/ "").toString();
    }
    function m(e, t) {
      var n = new Set(
        Array.from(
          t,
          o("WAWebContactImportSmartColumnDetection").normalizeHeader,
        ),
      );
      if (
        !n.has(o("WAWebContactImportSmartColumnDetection").normalizeHeader(e))
      )
        return e;
      for (
        var r = 2;
        n.has(
          o("WAWebContactImportSmartColumnDetection").normalizeHeader(
            e + " (" + r + ")",
          ),
        );
      )
        r++;
      return e + " (" + r + ")";
    }
    function p(e, t) {
      t === void 0 && (t = []);
      var n = Array.from(
          new Set(
            e.flatMap(function (e) {
              return Object.keys(e.rowData);
            }),
          ),
        ).filter(function (e) {
          return e !== u;
        }),
        r = f(n, t),
        a = new Set(r),
        i = m(c(), a);
      a.add(i);
      var l = m(d(), a),
        s = []
          .concat(e)
          .sort(function (e, t) {
            return e.rowIndex - t.rowIndex;
          })
          .map(function (e) {
            return [String(e.rowIndex + 1)].concat(
              n.map(function (t) {
                var n = e.rowData[t];
                return n != null ? String(n) : "";
              }),
              [
                o(
                  "WAWebCustomerManagerImportErrorMessage",
                ).getCustomerManagerImportErrorLabelForItem(e),
              ],
            );
          });
      return { headers: [i].concat(r, [l]), rows: s };
    }
    async function _(t, n) {
      n === void 0 && (n = []);
      try {
        var r = p(t, n),
          a = r.headers,
          i = r.rows,
          l = await o(
            "WAWebCustomerManagerExportCsvUtils",
          ).buildCustomerManagerCsv(a, i);
        await o(
          "WAWebCustomerManagerExportCsvUtils",
        ).downloadCustomerManagerCsv(l, "customer_manager_import_errors");
      } catch (t) {
        throw (
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "Failed to export import errors to CSV: ",
                  "",
                ])),
              t,
            )
            .verbose()
            .sendLogs("customer-manager-import-errors-export-failed", {
              sampling: 1,
            }),
          t
        );
      }
    }
    function f(e, t) {
      var n = e.map(function (e) {
          return g(e, t);
        }),
        r = new Map();
      for (var a of [].concat(e, n))
        if (a != null) {
          var i,
            l = o("WAWebContactImportSmartColumnDetection").normalizeHeader(a);
          r.set(l, ((i = r.get(l)) != null ? i : 0) + 1);
        }
      return e.map(function (e, t) {
        var a = n[t];
        return a != null &&
          r.get(
            o("WAWebContactImportSmartColumnDetection").normalizeHeader(a),
          ) === 1
          ? a
          : e;
      });
    }
    function g(e, t) {
      var n = o("WAWebCustomerManagerCustomFieldTypes").customFieldIdFromKey(e),
        r = t.find(function (e) {
          var t = e.id;
          return t === n;
        });
      if (r == null) return null;
      var a = o(
        "WAWebCustomerManagerCustomFieldLabels",
      ).getCustomFieldColumnLabel(r);
      return o("WAWebCustomerManagerExportColumns").collidesWithBuiltInHeader(a)
        ? null
        : a;
    }
    ((l.buildImportErrorsExportTable = p), (l.exportImportErrors = _));
  },
  226,
);
