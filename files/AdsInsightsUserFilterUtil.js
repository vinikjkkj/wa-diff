__d(
  "AdsInsightsUserFilterUtil",
  [
    "AdsInsightsEdgeFilterUtil",
    "AdsInsightsFilter",
    "AdsInsightsFilterSerializationUtil",
    "AdsInsightsUserFilter",
    "isFalsey",
    "nullthrows",
    "observeRuntimeType",
    "partitionArray",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      if (!(e != null && e && typeof e == "object"))
        return r("observeRuntimeType")(
          void 0,
          "AdsInsightsUserFilterUtil.coerceClause.return",
        );
      var t = e.field,
        n = e.operator;
      if (
        !(
          typeof t == "string" &&
          typeof n == "string" &&
          Object.prototype.hasOwnProperty.call(e, "value")
        )
      )
        return r("observeRuntimeType")(
          void 0,
          "AdsInsightsUserFilterUtil.coerceClause.return",
        );
      var a = o("AdsInsightsEdgeFilterUtil").normalizeOperator(n);
      if (r("isFalsey")(a))
        return r("observeRuntimeType")(
          void 0,
          "AdsInsightsUserFilterUtil.coerceClause.return",
        );
      var i = s(a, e.value);
      return i === void 0
        ? r("observeRuntimeType")(
            void 0,
            "AdsInsightsUserFilterUtil.coerceClause.return",
          )
        : r("observeRuntimeType")(
            { field: t, operator: a, value: i },
            "AdsInsightsUserFilterUtil.coerceClause.return",
          );
    }
    function s(e, t) {
      switch (
        (r("observeRuntimeType")(
          e,
          "AdsInsightsUserFilterUtil.coerceValue.operator",
        ),
        e)
      ) {
        case "LESS_THAN":
        case "GREATER_THAN":
          return r("observeRuntimeType")(
            +t,
            "AdsInsightsUserFilterUtil.coerceValue.return",
          );
        case "EQUAL":
        case "NOT_EQUAL":
        case "CONTAIN":
        case "NOT_CONTAIN":
          return r("observeRuntimeType")(
            String(t),
            "AdsInsightsUserFilterUtil.coerceValue.return",
          );
        case "IN":
        case "NOT_IN":
        case "ALL":
        case "ANY":
        case "NONE":
          return Array.isArray(t)
            ? r("observeRuntimeType")(
                t.map(String),
                "AdsInsightsUserFilterUtil.coerceValue.return",
              )
            : r("observeRuntimeType")(
                void 0,
                "AdsInsightsUserFilterUtil.coerceValue.return",
              );
        case "IN_RANGE":
        case "NOT_IN_RANGE":
          return Array.isArray(t) && t.length === 2
            ? r("observeRuntimeType")(
                t.map(function (e) {
                  return +e;
                }),
                "AdsInsightsUserFilterUtil.coerceValue.return",
              )
            : r("observeRuntimeType")(
                void 0,
                "AdsInsightsUserFilterUtil.coerceValue.return",
              );
        default:
          return r("observeRuntimeType")(
            void 0,
            "AdsInsightsUserFilterUtil.coerceValue.return",
          );
      }
    }
    function u(e) {
      var t = r("partitionArray")(e, function (e) {
          return (
            o("AdsInsightsUserFilter").splitField(e.field).baseField ===
            "navigationID"
          );
        }),
        n = t[0],
        a = t[1];
      return { idUserClauses: n, nonIDUserClauses: a };
    }
    function c(e) {
      var t = o("AdsInsightsUserFilter").splitField(e.field),
        n = t.level;
      return o("AdsInsightsFilter").FilterClause.idIn(
        r("nullthrows")(n),
        e.value,
      );
    }
    function d(e) {
      return r("observeRuntimeType")(
        e.map(m).join(", "),
        "AdsInsightsUserFilterUtil.serialize.return",
      );
    }
    function m(e) {
      var t = o(
        "AdsInsightsFilterSerializationUtil",
      ).serializeFilterClauseValue(e.value);
      return r("observeRuntimeType")(
        e.field + " " + e.operator + " " + t,
        "AdsInsightsUserFilterUtil.serializeUserFilterClause.return",
      );
    }
    ((l.coerceClause = e),
      (l.coerceValue = s),
      (l.extractNavigationIDClauses = u),
      (l.idClauseToFilterClause = c),
      (l.serialize = d),
      (l.serializeUserFilterClause = m));
  },
  98,
);
