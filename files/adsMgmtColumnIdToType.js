__d(
  "adsMgmtColumnIdToType",
  ["observeRuntimeType"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      return "forAttributionWindow(" + e + "," + t + ")";
    }
    function s(e, t) {
      return "forAttributionWindowType(" + e + "," + t + ")";
    }
    function u(e, t) {
      return (
        r("observeRuntimeType")(
          e,
          "adsMgmtColumnIdToType.forComparisonColumnType.id",
        ),
        r("observeRuntimeType")(
          t,
          "adsMgmtColumnIdToType.forComparisonColumnType.comparisonColumnType",
        ),
        r("observeRuntimeType")(
          "forComparisonColumnType(" + e + "," + t + ")",
          "adsMgmtColumnIdToType.forComparisonColumnType.return",
        )
      );
    }
    function c(e, t) {
      return "forObjectType(" + e + "," + t + ")";
    }
    ((l.forAttributionWindow = e),
      (l.forAttributionWindowType = s),
      (l.forComparisonColumnType = u),
      (l.forObjectType = c));
  },
  98,
);
