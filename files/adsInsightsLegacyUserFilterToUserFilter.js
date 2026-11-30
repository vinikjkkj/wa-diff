__d(
  "adsInsightsLegacyUserFilterToUserFilter",
  [
    "invariant",
    "AdsCMFilterValuesAPIUtils",
    "AdsInsightsField",
    "AdsInsightsFilter",
    "AdsInsightsFilterUtil",
    "AdsInsightsUserFilter",
    "areEqual",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e;
    function u(t, n) {
      var a = o("AdsInsightsFilterUtil").addImplicitDeliveryClauses(t),
        i = function (t) {
          return o("AdsInsightsFilter").FilterClause.excludeArchivedDeleted(t);
        },
        l = function (t, n) {
          var e = o("AdsInsightsFilter").splitFieldWrapper(t.field),
            a = e[0],
            i = e[1],
            l = t.operator,
            u = t.value,
            c;
          if (a && i === "id")
            ((c = n
              ? o("AdsInsightsUserFilter").searchIDField(a)
              : o("AdsInsightsUserFilter").navigationIDField(a)),
              n &&
                (u.length === 1 || s(0, 4422),
                (l = "EQUAL"),
                (u = r("nullthrows")(u[0]))));
          else if (a && i === "name")
            c = o("AdsInsightsUserFilter").nameField(a);
          else if (
            i === "billing_event" ||
            i === "optimization_goal" ||
            i === "placement.page_types"
          )
            c = o("AdsInsightsFilter").fieldToUseFilterObjectType(a, i);
          else if (i === r("AdsInsightsField").COST_PER_RESULT) c = "cost_per";
          else {
            var d = o("AdsInsightsUserFilter").splitField(i),
              m = d.baseField,
              p = d.level;
            p
              ? (c = o("AdsInsightsFilter").fieldToUseFilterObjectType(p, m))
              : (c = i);
          }
          return {
            field: c,
            operator: l,
            value: o("AdsCMFilterValuesAPIUtils").fromAPI(u),
          };
        },
        u = [];
      return (
        a.forEach(function (t) {
          var a = o("AdsInsightsFilter").splitFieldWrapper(t.field),
            c = a[0],
            d = a[1];
          if (
            !(!c || !(c === n || d === "name" || d === "id")) &&
            !(d === "delivery_info" && (e || (e = r("areEqual")))(t, i(c)))
          ) {
            var m;
            (d === "descendants"
              ? (t.operator === "ANY" || s(0, 4423, t.operator),
                (m = l(t.value, t)))
              : (m = l(t, void 0)),
              u.push(m));
          }
        }),
        u
      );
    }
    l.default = u;
  },
  98,
);
