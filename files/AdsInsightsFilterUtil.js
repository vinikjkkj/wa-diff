__d(
  "AdsInsightsFilterUtil",
  [
    "invariant",
    "AdsInsightsEdgeFilterUtil",
    "AdsInsightsField",
    "AdsInsightsFilter",
    "AdsObjectTypes",
    "AdsObjectUtils",
    "AdsPEFilterFieldsToAPIFieldsMap",
    "distinctArray",
    "filterNulls",
    "minBy",
    "observeRuntimeType",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e;
    function u(e, t) {
      return e < t ? -1 : e === t ? 0 : 1;
    }
    var c = [
      "adset.billing_event",
      "adset.optimization_goal",
      "adset.placement.page_types",
      "objective",
      r("AdsPEFilterFieldsToAPIFieldsMap").CAMPAIGN_GROUP_TYPE,
    ];
    function d(e) {
      var t = r("filterNulls")(
        e.map(function (e) {
          return o("AdsInsightsFilter").splitFieldWrapper(e.field)[0];
        }),
      );
      return r("observeRuntimeType")(
        r("minBy")(t, r("AdsObjectUtils").toLevel) ||
          r("AdsObjectTypes").ACCOUNT,
        "AdsInsightsFilterUtil.lowestObjectType.return",
      );
    }
    function m(e, t) {
      return (
        r("observeRuntimeType")(
          e,
          "AdsInsightsFilterUtil.shouldRoundUpObjectTypeForSummaryRow.viewObjectType",
        ),
        [
          r("AdsObjectTypes").CAMPAIGN_GROUP,
          r("AdsObjectTypes").CAMPAIGN,
        ].includes(e)
          ? r("observeRuntimeType")(
              r("AdsObjectUtils").toLevel(d(t)) <
                r("AdsObjectUtils").toLevel(e),
              "AdsInsightsFilterUtil.shouldRoundUpObjectTypeForSummaryRow.return",
            )
          : r("observeRuntimeType")(
              !1,
              "AdsInsightsFilterUtil.shouldRoundUpObjectTypeForSummaryRow.return",
            )
      );
    }
    function p(t, n, a) {
      var i = o("AdsInsightsFilter").getDeliveryClause(t, n),
        l = (e || (e = r("distinctArray")))(a.concat(i.value));
      return (
        l.sort(),
        o("AdsInsightsFilter").and(
          { field: i.field, operator: i.operator, value: l },
          t.filter(function (e) {
            return e.field !== o("AdsInsightsFilter").field(n, "delivery_info");
          }),
        )
      );
    }
    function _(t, n, a) {
      (r("observeRuntimeType")(
        n,
        "AdsInsightsFilterUtil.includeNewDeliveryStatuses.level",
      ),
        r("observeRuntimeType")(
          a,
          "AdsInsightsFilterUtil.includeNewDeliveryStatuses.statusesToInclude",
        ));
      var i = o("AdsInsightsFilter").getNewDeliveryClause(t, n),
        l = (e || (e = r("distinctArray")))(a.concat(i.value));
      return (
        l.sort(),
        o("AdsInsightsFilter").and(
          { field: i.field, operator: i.operator, value: l },
          t.filter(function (e) {
            return (
              e.field !== o("AdsInsightsFilter").field(n, "delivery_status")
            );
          }),
        )
      );
    }
    function f(e, t, n) {
      var r = o("AdsInsightsFilter").getDeliveryClause(e, t),
        a = new Set(r.value);
      return n.some(function (e) {
        return a.has(e);
      })
        ? p(e, t, n)
        : e;
    }
    function g(e, t) {
      return (
        r("observeRuntimeType")(
          t,
          "AdsInsightsFilterUtil.ceilArchivedAndDeleted.level",
        ),
        f(e, t, ["archived", "permanently_deleted"])
      );
    }
    function h(e) {
      var t = e.slice(0);
      return (
        o("AdsInsightsFilter")
          .getLevelsWithDeliveryStatus()
          .forEach(function (n) {
            o("AdsInsightsFilter").getExplicitDeliveryClause(e, n) ||
              (t = t.concat(
                o("AdsInsightsFilter").getImplicitDeliveryClause(t, n),
              ));
          }),
        t.slice(0).sort(function (e, t) {
          return u(e.field, t.field);
        }),
        t
      );
    }
    function y(e, t, n) {
      (r("observeRuntimeType")(
        t,
        "AdsInsightsFilterUtil.toMetadataEdgeParam.currencyCode",
      ),
        r("observeRuntimeType")(
          n,
          "AdsInsightsFilterUtil.toMetadataEdgeParam.edgeLevel",
        ),
        n === r("AdsObjectTypes").CAMPAIGN_GROUP ||
          n === r("AdsObjectTypes").CAMPAIGN ||
          n === r("AdsObjectTypes").ADGROUP ||
          s(0, 4420, n));
      var a = h(e),
        i = o("AdsInsightsEdgeFilterUtil").removeMetadataEdgeImplicitClauses(
          a,
          n,
        ),
        l = function (n) {
          var e = o("AdsInsightsFilter").splitFieldWrapper(n.field),
            a = e[0],
            i = e[1];
          if (!a) return n;
          var l = n.operator,
            s = n.value;
          return (
            i === r("AdsInsightsField").COST_PER_RESULT && (i = "cost_per"),
            c.includes(i) ||
              (i = r("AdsObjectUtils").toFilterObjectType(a) + "." + i),
            i === "objective" &&
              (i =
                r("AdsObjectUtils").toFilterObjectType(
                  r("AdsObjectTypes").CAMPAIGN_GROUP,
                ) +
                "." +
                i),
            (s = o("AdsInsightsEdgeFilterUtil").convertCurrencyValueToAPI(
              i,
              l,
              s,
              t,
            )),
            { field: i, operator: l, value: s }
          );
        },
        d = i.map(l);
      return (
        d.sort(function (e, t) {
          return u(e.field, t.field);
        }),
        d
      );
    }
    function C(e, t) {
      r("observeRuntimeType")(
        t,
        "AdsInsightsFilterUtil.getTableFilterClauses.objectType",
      );
      var n = e.map(function (e) {
          var t = o("AdsInsightsFilter").splitFieldFromFilterObjectType(
            e.field,
          );
          return {
            field: o("AdsInsightsFilter").field(t[0], t[1]),
            operator: e.operator,
            value: e.value,
          };
        }),
        a = !!o("AdsInsightsFilter").getExplicitDeliveryClause(n, t);
      return {
        filterSpec: n,
        implicitDeliveryFilter: a
          ? []
          : o("AdsInsightsFilter").excludeArchivedDeleted(t),
      };
    }
    function b(e) {
      return o("AdsInsightsFilter").normalize(
        o("AdsInsightsFilter").normalizeIDClauses([].concat(e)),
      );
    }
    function v(e, t) {
      var n = t.filterSpec,
        r = t.implicitDeliveryFilter;
      return b([].concat(e, n, r));
    }
    ((l.stringCompare = u),
      (l.lowestObjectType = d),
      (l.shouldRoundUpObjectTypeForSummaryRow = m),
      (l.includeNewDeliveryStatuses = _),
      (l.ceilArchivedAndDeleted = g),
      (l.addImplicitDeliveryClauses = h),
      (l.toMetadataEdgeParam = y),
      (l.getTableFilterClauses = C),
      (l.normalizeTableFilter = b),
      (l.buildTableFilter = v));
  },
  98,
);
