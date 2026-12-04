__d(
  "WAWebCustomerManagerCustomFieldLabels",
  ["fbt", "WAWebCustomerManagerCustomFieldTypes"],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e) {
      return e === "TEXT"
        ? s._(/*BTDS*/ "")
        : e === "NUMERIC"
          ? s._(/*BTDS*/ "")
          : e === "MONEY"
            ? s._(/*BTDS*/ "")
            : e === "DATE"
              ? s._(/*BTDS*/ "")
              : e === "ENUM"
                ? s._(/*BTDS*/ "")
                : (function () {
                    throw Error(
                      "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                        e,
                    );
                  })();
    }
    function u(e) {
      return e.type === "MONEY" && e.currency != null
        ? e.name + " (" + e.currency + ")"
        : e.name;
    }
    function c() {
      return s._(/*BTDS*/ "", [
        s._param(
          "limit",
          o("WAWebCustomerManagerCustomFieldTypes").MAX_CUSTOM_FIELDS,
        ),
      ]);
    }
    ((l.getCustomFieldTypeLabel = e),
      (l.getCustomFieldColumnLabel = u),
      (l.getCustomFieldLimitReachedLabel = c));
  },
  226,
);
