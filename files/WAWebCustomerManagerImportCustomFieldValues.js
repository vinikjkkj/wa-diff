__d(
  "WAWebCustomerManagerImportCustomFieldValues",
  [
    "WAWebCustomerManagerCustomFieldLabels",
    "WAWebCustomerManagerCustomFieldTypes",
    "WAWebCustomerManagerImportDateParsingUtils",
    "WAWebCustomerManagerImportEmailWarnings",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n = [],
        r = [];
      for (var a of t) {
        var i,
          l,
          s =
            (i =
              (l = e.rawRow) == null ||
              (l =
                l[
                  o("WAWebCustomerManagerCustomFieldTypes").customFieldKey(a.id)
                ]) == null
                ? void 0
                : l.trim()) != null
              ? i
              : "";
        if (s !== "") {
          var c = u(a, s),
            d =
              c != null
                ? o(
                    "WAWebCustomerManagerCustomFieldTypes",
                  ).toServerCustomFieldValue(a, c)
                : null;
          d == null ? r.push(a.id) : n.push(d);
        }
      }
      return { invalidFieldIds: r, values: n };
    }
    function s(t, n) {
      return n.length === 0
        ? []
        : t.flatMap(function (t) {
            return e(t, n).invalidFieldIds.map(function (e) {
              return {
                fieldId: e,
                rowIndex: t.rowIndex,
                warningType: o("WAWebCustomerManagerImportEmailWarnings")
                  .CustomerManagerImportWarning.INVALID_CUSTOM_FIELD_VALUE,
              };
            });
          });
    }
    function u(e, t) {
      return e.type === "TEXT" || e.type === "NOTES"
        ? t
        : e.type === "MONEY"
          ? c(e, t)
          : e.type === "NUMERIC"
            ? d(t)
            : e.type === "DATE"
              ? o(
                  "WAWebCustomerManagerImportDateParsingUtils",
                ).parseCustomerManagerImportIsoDate(t)
              : e.type === "ENUM"
                ? p(e, t)
                : e.type === "BOOLEAN"
                  ? m(t)
                  : (function () {
                      throw Error(
                        "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                          e.type,
                      );
                    })();
    }
    function c(e, t) {
      var n = e.currency,
        r =
          n != null && /^[A-Z]{3}$/.test(n)
            ? t.replace(new RegExp("^" + n + "|" + n + "$", "gi"), "")
            : t;
      return d(
        r
          .trim()
          .replace(
            /^([\+\x2D]?)[\t-\r \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000\uFEFF]*(?:[\$\xA2-\xA5\u058F\u060B\u07FE\u07FF\u09F2\u09F3\u09FB\u0AF1\u0BF9\u0E3F\u17DB\u20A0-\u20C1\uA838\uFDFC\uFE69\uFF04\uFFE0\uFFE1\uFFE5\uFFE6]|\uD807[\uDFDD-\uDFE0]|\uD838\uDEFF|\uD83B\uDCB0)|(?:[\$\xA2-\xA5\u058F\u060B\u07FE\u07FF\u09F2\u09F3\u09FB\u0AF1\u0BF9\u0E3F\u17DB\u20A0-\u20C1\uA838\uFDFC\uFE69\uFF04\uFFE0\uFFE1\uFFE5\uFFE6]|\uD807[\uDFDD-\uDFE0]|\uD838\uDEFF|\uD83B\uDCB0)$/g,
            "$1",
          ),
      );
    }
    function d(e) {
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
    function m(e) {
      var t = e.toLowerCase();
      return [
        "yes",
        "y",
        "true",
        "1",
        String(
          o("WAWebCustomerManagerCustomFieldLabels").getBooleanValueLabel(!0),
        ).toLowerCase(),
      ].includes(t)
        ? "true"
        : [
              "no",
              "n",
              "false",
              "0",
              String(
                o("WAWebCustomerManagerCustomFieldLabels").getBooleanValueLabel(
                  !1,
                ),
              ).toLowerCase(),
            ].includes(t)
          ? "false"
          : null;
    }
    function p(e, t) {
      if (e.enumOptionKeys.includes(t)) return t;
      var n = e.enumValues.map(function (e) {
          return e.trim();
        }),
        r = n.indexOf(t);
      if (r !== -1) {
        var o;
        return (o = e.enumOptionKeys[r]) != null ? o : null;
      }
      var a = t.toLowerCase(),
        i = e.enumOptionKeys.filter(function (e, t) {
          var r;
          return ((r = n[t]) == null ? void 0 : r.toLowerCase()) === a;
        });
      return i.length === 1 ? i[0] : null;
    }
    ((l.readImportedCustomFieldValues = e),
      (l.detectInvalidCustomFieldValues = s));
  },
  98,
);
