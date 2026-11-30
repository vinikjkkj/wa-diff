__d(
  "adsInsightsLegacyUserFilterFromUserFilter",
  [
    "invariant",
    "AdsCMFilterValuesAPIUtils",
    "AdsCMTabToFilterFieldConfig",
    "AdsInsightsEdgeFilterUtil",
    "AdsInsightsField",
    "AdsInsightsFilter",
    "AdsInsightsObjectLevels",
    "AdsInsightsUserFilter",
    "AdsObjectTypes",
    "AdsRuleFilterFieldUtils",
    "areEqual",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e;
    function u(t, n) {
      var a = function (t) {
          var e = t.operator,
            a = o("AdsCMFilterValuesAPIUtils").toAPI(t.value),
            i = o("AdsInsightsUserFilter").splitField(t.field),
            l = i.baseField,
            u = i.level,
            c;
          l === "navigationID" || l === "searchID"
            ? ((c = o("AdsInsightsFilter").field(r("nullthrows")(u), "id")),
              e === "EQUAL" && ((e = "IN"), (a = [a])))
            : l === "name"
              ? (c = o("AdsInsightsFilter").field(r("nullthrows")(u), "name"))
              : l === "cost_per"
                ? (c = o("AdsInsightsFilter").field(
                    n,
                    r("AdsInsightsField").COST_PER_RESULT,
                  ))
                : u
                  ? (c = o("AdsInsightsFilter").field(u, l))
                  : (c = o("AdsInsightsFilter").field(n, l));
          var d = o("AdsInsightsEdgeFilterUtil").coerceValue(e, a);
          return (
            d !== void 0 || s(0, 4424, JSON.stringify(t)),
            { field: c, operator: e, value: d }
          );
        },
        i = [];
      return (
        t.forEach(function (t) {
          if (
            !(
              !o("AdsCMTabToFilterFieldConfig").isFieldValidForLevel(
                t.field,
                n,
              ) &&
              !o("AdsRuleFilterFieldUtils").isMetricField(t.field) &&
              !o("AdsRuleFilterFieldUtils").isSelectionField(t.field)
            )
          ) {
            var l = a(t),
              s = {
                field: o("AdsInsightsFilter").field(n, "descendants"),
                operator: "ANY",
                value: l,
              },
              u = o("AdsInsightsUserFilter").splitField(t.field),
              c = u.baseField,
              d = u.level;
            d && o("AdsInsightsObjectLevels").lowerThan(d, n)
              ? i.push(s)
              : d && (e || (e = r("areEqual")))(d, n)
                ? (i.push(l),
                  o("AdsInsightsObjectLevels").lowerThan(
                    d,
                    r("AdsObjectTypes").ACCOUNT,
                  ) &&
                    (c === "navigationID" || c === "searchID") &&
                    t.operator === "EQUAL" &&
                    i.push(s))
                : i.push(l);
          }
        }),
        o("AdsInsightsFilter").levelHasDeliveryStatus(n) &&
          !o("AdsInsightsFilter").getExplicitDeliveryClause(i, n) &&
          i.push(o("AdsInsightsFilter").FilterClause.excludeArchivedDeleted(n)),
        (i = o("AdsInsightsFilter").normalizeIDClauses(i)),
        o("AdsInsightsFilter").normalize(i)
      );
    }
    l.default = u;
  },
  98,
);
