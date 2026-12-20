__d(
  "WAWebCustomerManagerImportCustomFieldValues",
  [
    "WAWebCustomerManagerCustomFieldLabels",
    "WAWebCustomerManagerCustomFieldTypes",
    "WAWebCustomerManagerImportDateParsingUtils",
    "WAWebCustomerManagerImportEmailWarnings",
    "WAWebCustomerManagerImportedProfileFields",
    "WAWebCustomerManagerLabelKey",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      return s(t)(e);
    }
    function s(e) {
      var t = e.map(function (e) {
        return {
          definition: e,
          key: o("WAWebCustomerManagerCustomFieldTypes").customFieldKey(e.id),
          normalize: c(e),
        };
      });
      return function (e) {
        var n = [],
          r = [];
        for (var a of t) {
          var i,
            l,
            s = a.definition,
            u = a.key,
            c = a.normalize,
            d = o(
              "WAWebCustomerManagerImportedProfileFields",
            ).stripEdgeMarksAndSpaces(
              (i = (l = e.rawRow) == null ? void 0 : l[u]) != null ? i : "",
            );
          if (d !== "") {
            var m = c(d),
              p =
                m != null
                  ? o(
                      "WAWebCustomerManagerCustomFieldTypes",
                    ).toServerCustomFieldValue(s, m)
                  : null;
            p == null ? r.push(s.id) : n.push(p);
          }
        }
        return { invalidFieldIds: r, values: n };
      };
    }
    function u(e, t) {
      if (t.length === 0) return [];
      var n = s(t);
      return e.flatMap(function (e) {
        return n(e).invalidFieldIds.map(function (t) {
          return {
            fieldId: t,
            rowIndex: e.rowIndex,
            warningType: o("WAWebCustomerManagerImportEmailWarnings")
              .CustomerManagerImportWarning.INVALID_CUSTOM_FIELD_VALUE,
          };
        });
      });
    }
    function c(e) {
      return e.type === "TEXT"
        ? function (e) {
            return e;
          }
        : e.type === "MONEY"
          ? d(e.currency)
          : e.type === "NUMERIC"
            ? m
            : e.type === "DATE"
              ? o("WAWebCustomerManagerImportDateParsingUtils")
                  .parseCustomerManagerImportIsoDate
              : e.type === "ENUM"
                ? _(e)
                : e.type === "BOOLEAN"
                  ? p()
                  : (function () {
                      throw Error(
                        "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                          e.type,
                      );
                    })();
    }
    function d(e) {
      var t =
        e != null && /^[A-Z]{3}$/.test(e)
          ? new RegExp("^" + e + "|" + e + "$", "gi")
          : null;
      return function (e) {
        var n = t != null ? e.replace(t, "") : e;
        return m(
          n
            .trim()
            .replace(
              /^([\+\x2D]?)[\t-\r \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000\uFEFF]*(?:[\$\xA2-\xA5\u058F\u060B\u07FE\u07FF\u09F2\u09F3\u09FB\u0AF1\u0BF9\u0E3F\u17DB\u20A0-\u20C1\uA838\uFDFC\uFE69\uFF04\uFFE0\uFFE1\uFFE5\uFFE6]|\uD807[\uDFDD-\uDFE0]|\uD838\uDEFF|\uD83B\uDCB0)|(?:[\$\xA2-\xA5\u058F\u060B\u07FE\u07FF\u09F2\u09F3\u09FB\u0AF1\u0BF9\u0E3F\u17DB\u20A0-\u20C1\uA838\uFDFC\uFE69\uFF04\uFFE0\uFFE1\uFFE5\uFFE6]|\uD807[\uDFDD-\uDFE0]|\uD838\uDEFF|\uD83B\uDCB0)$/g,
              "$1",
            ),
        );
      };
    }
    function m(e) {
      var t = e
        .trim()
        .replace(/^([+-])\s+/, "$1")
        .replace(/\s+/g, " ");
      return t.includes(",") && t.includes(" ")
        ? null
        : !/[, ]/.test(t) || /^[+-]?\d{1,3}(?:[, ]\d{3})+(?:\.\d*)?$/.test(t)
          ? t.replace(/[, ]/g, "").replace(/^\+/, "")
          : null;
    }
    function p() {
      var e = new Set([
          "yes",
          "y",
          "true",
          "1",
          o("WAWebCustomerManagerLabelKey").toLabelKey(
            String(
              o("WAWebCustomerManagerCustomFieldLabels").getBooleanValueLabel(
                !0,
              ),
            ),
          ),
        ]),
        t = new Set([
          "no",
          "n",
          "false",
          "0",
          o("WAWebCustomerManagerLabelKey").toLabelKey(
            String(
              o("WAWebCustomerManagerCustomFieldLabels").getBooleanValueLabel(
                !1,
              ),
            ),
          ),
        ]);
      return function (n) {
        var r = o("WAWebCustomerManagerLabelKey").toLabelKey(n);
        return e.has(r) ? "true" : t.has(r) ? "false" : null;
      };
    }
    function _(e) {
      var t = new Set(e.enumOptionKeys),
        n = e.enumValues.map(function (e) {
          return e.trim();
        }),
        r = new Map();
      n.forEach(function (t, n) {
        if (!r.has(t)) {
          var o;
          r.set(t, (o = e.enumOptionKeys[n]) != null ? o : null);
        }
      });
      var a = new Map();
      return (
        e.enumOptionKeys.forEach(function (e, t) {
          var r = n[t];
          if (r != null) {
            var i = o("WAWebCustomerManagerLabelKey").toLabelKey(r);
            a.set(i, a.has(i) ? null : e);
          }
        }),
        function (e) {
          var n;
          if (t.has(e)) return e;
          if (r.has(e)) {
            var i;
            return (i = r.get(e)) != null ? i : null;
          }
          return (n = a.get(o("WAWebCustomerManagerLabelKey").toLabelKey(e))) !=
            null
            ? n
            : null;
        }
      );
    }
    ((l.readImportedCustomFieldValues = e),
      (l.createImportedCustomFieldReader = s),
      (l.detectInvalidCustomFieldValues = u));
  },
  98,
);
