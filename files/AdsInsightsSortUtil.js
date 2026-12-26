__d(
  "AdsInsightsSortUtil",
  [
    "invariant",
    "AdsCMDefaultSort",
    "AdsInsightsBreakdowns",
    "AdsInsightsComparisonColumns",
    "AdsInsightsField",
    "AdsInsightsFields",
    "AdsInsightsSort",
    "AdsInsightsSortDirection",
    "AdsInsightsSortDirections",
    "AdsInsightsSortableMetadataFields.experimental",
    "AdsInsightsSortableStatsFields",
    "AdsMgmtColumn",
    "AdsMgmtCustomLabelsGatingUtils",
    "AdsMgmtCustomLabelsStringOperations",
    "AdsObjectTypes",
    "AdsReportSortSubFieldConst",
    "firstx",
    "flatMapArray",
    "memoize",
    "memoizeStringOnly",
    "nullthrows",
    "observeRuntimeType",
    "partitionArray",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    function e(e) {
      return e.map(function (e) {
        return {
          field: e.field,
          direction:
            e.direction === 1
              ? r("AdsInsightsSortDirection").ASC
              : r("AdsInsightsSortDirection").DESC,
        };
      });
    }
    function u(e, t) {
      var n = [];
      for (var r of e) {
        if (t(r)) break;
        n.push(r);
      }
      return n;
    }
    var c = function (t) {
      return t ? "" + r("AdsReportSortSubFieldConst").SUB_FIELD_PREFIX + t : "";
    };
    function d(t) {
      switch (
        (r("observeRuntimeType")(
          t,
          "AdsInsightsSortUtil.getDefault.objectType",
        ),
        t)
      ) {
        case r("AdsObjectTypes").ACCOUNT:
        case r("AdsObjectTypes").CREATIVE:
          return r("observeRuntimeType")(
            e(r("AdsCMDefaultSort").ACCOUNT_TAB_DEFAULT_SORT),
            "AdsInsightsSortUtil.getDefault.return",
          );
        case r("AdsObjectTypes").CAMPAIGN_GROUP:
          return r("observeRuntimeType")(
            e(r("AdsCMDefaultSort").CAMPAIGN_GROUP_TAB_DEFAULT_SORT),
            "AdsInsightsSortUtil.getDefault.return",
          );
        case r("AdsObjectTypes").CAMPAIGN:
          return r("observeRuntimeType")(
            e(r("AdsCMDefaultSort").CAMPAIGN_TAB_DEFAULT_SORT),
            "AdsInsightsSortUtil.getDefault.return",
          );
        case r("AdsObjectTypes").ADGROUP:
          return r("observeRuntimeType")(
            e(r("AdsCMDefaultSort").ADGROUP_TAB_DEFAULT_SORT),
            "AdsInsightsSortUtil.getDefault.return",
          );
        default:
          s(0, 386, t);
      }
    }
    function m(e) {
      return (
        r("observeRuntimeType")(
          e,
          "AdsInsightsSortUtil.hasComparisonSort.sort",
        ),
        r("observeRuntimeType")(
          e.some(function (e) {
            var t = e.comparisonColumnType;
            return !!t;
          }),
          "AdsInsightsSortUtil.hasComparisonSort.return",
        )
      );
    }
    function p(e) {
      switch (e) {
        case r("AdsInsightsField").RESULTS:
          return r("AdsInsightsField").OBJECTIVE_RESULTS;
        case r("AdsInsightsField").RESULT_RATE:
          return r("AdsInsightsField").OBJECTIVE_RESULT_RATE;
        case r("AdsInsightsField").COST_PER_RESULT:
          return r("AdsInsightsField").COST_PER_OBJECTIVE_RESULT;
        case "spent":
          return r("AdsInsightsField").SPEND;
        default:
          return null;
      }
    }
    function _(e, t) {
      if (t.length === 0 || e.length === 0) return [];
      var n = r("firstx")(e),
        a = r("firstx")(t),
        i = p(n.field);
      if (!o("AdsInsightsFields").hasBreakdownData(i != null ? i : n.field)) {
        var l = null,
          s = null;
        if (
          (r("AdsInsightsBreakdowns").isTimeBreakdown(a)
            ? ((l = r("AdsInsightsField").DATE_START),
              (s = r("AdsInsightsSortDirection").DESC))
            : t.length === 1 &&
              ((l = a), (s = r("AdsInsightsSortDirection").ASC)),
          l !== null && s !== null)
        ) {
          var u = n.field === r("AdsMgmtColumn").NAME ? n.direction : s;
          return o("AdsInsightsFields").isValid(l)
            ? [{ field: l, direction: u }]
            : [];
        }
      }
      return i != null
        ? [
            {
              field: i,
              direction: n.direction,
              comparisonColumnType: n.comparisonColumnType,
            },
          ]
        : o("AdsInsightsFields").isValid(n.field)
          ? e.slice(0, 1)
          : [];
    }
    function f(e, t) {
      if (
        (r("observeRuntimeType")(
          e,
          "AdsInsightsSortUtil.fromPartialSort.partialSort",
        ),
        r("observeRuntimeType")(
          t,
          "AdsInsightsSortUtil.fromPartialSort.breakdowns",
        ),
        t.length)
      ) {
        var n = r("flatMapArray")(e, function (e) {
          var n;
          return (
            o("AdsInsightsFields").hasBreakdownData(e.field)
              ? (n = [e.field])
              : e.field === r("AdsMgmtColumn").NAME
                ? (n = t.map(r("AdsInsightsBreakdowns").getSortField))
                : (n = []),
            n.map(function (t) {
              return { field: t, direction: e.direction };
            })
          );
        });
        return r("observeRuntimeType")(
          [].concat(e, n),
          "AdsInsightsSortUtil.fromPartialSort.return",
        );
      } else
        return r("observeRuntimeType")(
          e,
          "AdsInsightsSortUtil.fromPartialSort.return",
        );
    }
    function g(e) {
      return (
        r("observeRuntimeType")(e, "AdsInsightsSortUtil.toPartialSort.sort"),
        r("observeRuntimeType")(
          u(e, function (e) {
            return e.field === o("AdsInsightsSort").objectSummaryIndicator;
          }).map(function (e) {
            var t = o("AdsInsightsSort").getFieldDescriptor(e.field),
              n = t.field;
            return { field: n, direction: e.direction };
          }),
          "AdsInsightsSortUtil.toPartialSort.return",
        )
      );
    }
    function h(e) {
      if (Array.isArray(e)) {
        var t = [];
        for (var n of e) {
          if (typeof n != "object" || n == null) return;
          var a = n.comparisonColumnType,
            i = n.direction,
            l = n.field;
          if (
            typeof l != "string" ||
            typeof i != "number" ||
            !o("AdsInsightsSortDirections").isValid(i)
          )
            return;
          var s =
            i === 1
              ? r("AdsInsightsSortDirection").ASC
              : r("AdsInsightsSortDirection").DESC;
          if (a == null) t.push({ field: l, direction: s });
          else if (
            typeof a == "string" &&
            o("AdsInsightsComparisonColumns").getComparisonColumnTypeFromString(
              a,
            ) != null
          )
            t.push({
              field: l,
              direction: s,
              comparisonColumnType: r("nullthrows")(
                o(
                  "AdsInsightsComparisonColumns",
                ).getComparisonColumnTypeFromString(a),
              ),
            });
          else return;
        }
        return t;
      }
    }
    var y = r("memoizeStringOnly")(function (e) {
        var t = r("AdsInsightsSortableMetadataFields.experimental")[e] || [];
        return new Set(t);
      }),
      C = r("memoize")(function () {
        return new Set(r("AdsInsightsSortableStatsFields").fields);
      });
    function b(e, t) {
      return (
        r("observeRuntimeType")(
          e,
          "AdsInsightsSortUtil.canSortMetadataField.field",
        ),
        r("observeRuntimeType")(
          t,
          "AdsInsightsSortUtil.canSortMetadataField.level",
        ),
        r("observeRuntimeType")(
          y(t).has(e),
          "AdsInsightsSortUtil.canSortMetadataField.return",
        )
      );
    }
    function v(e) {
      return (
        r("observeRuntimeType")(
          e,
          "AdsInsightsSortUtil.canSortStatsField.field",
        ),
        r("observeRuntimeType")(
          C().has(e),
          "AdsInsightsSortUtil.canSortStatsField.return",
        )
      );
    }
    function S(e, t) {
      (r("observeRuntimeType")(e, "AdsInsightsSortUtil.canSortField.field"),
        r("observeRuntimeType")(t, "AdsInsightsSortUtil.canSortField.level"));
      var n =
        t === r("AdsObjectTypes").CAMPAIGN_GROUP ||
        t === r("AdsObjectTypes").CAMPAIGN;
      return r("observeRuntimeType")(
        (n &&
          o("AdsMgmtCustomLabelsStringOperations").isCustomLabelSortField(e) &&
          o(
            "AdsMgmtCustomLabelsGatingUtils",
          ).getIsAccountInCustomLabelsWithoutExposure()) ||
          v(e) ||
          b(e, t),
        "AdsInsightsSortUtil.canSortField.return",
      );
    }
    function R(e, t) {
      r("observeRuntimeType")(t, "AdsInsightsSortUtil.sanitize.level");
      var n = r("partitionArray")(e, function (e) {
          var n = o("AdsInsightsSort").getFieldDescriptor(e.field),
            r = n.field;
          return r === o("AdsInsightsSort").objectSummaryIndicator || S(r, t);
        }),
        a = n[0],
        i = n[1];
      return r("observeRuntimeType")(
        {
          sort: a,
          errors: i.map(function (e) {
            return { message: "Invalid sort item", value: e };
          }),
        },
        "AdsInsightsSortUtil.sanitize.return",
      );
    }
    function L(e) {
      return e.field === "spent" && e.comparisonColumnType
        ? babelHelpers.extends({}, e, { field: r("AdsInsightsField").SPEND })
        : e;
    }
    function E(e) {
      return (
        r("observeRuntimeType")(e, "AdsInsightsSortUtil.toAPIParam.sort"),
        r("observeRuntimeType")(
          e.length
            ? e.map(L).map(function (e) {
                return (
                  e.field +
                  c(e.comparisonColumnType) +
                  r("nullthrows")(
                    o("AdsInsightsSortDirections").toAPI(e.direction),
                  )
                );
              })
            : void 0,
          "AdsInsightsSortUtil.toAPIParam.return",
        )
      );
    }
    function k(e) {
      return (
        r("observeRuntimeType")(e, "AdsInsightsSortUtil.sortToAPI.sort"),
        e == null || e.length === 0
          ? r("observeRuntimeType")(
              null,
              "AdsInsightsSortUtil.sortToAPI.return",
            )
          : r("observeRuntimeType")(
              e.map(function (e) {
                return {
                  direction:
                    e.direction === r("AdsInsightsSortDirection").ASC
                      ? "asc"
                      : "desc",
                  field: e.field,
                };
              }),
              "AdsInsightsSortUtil.sortToAPI.return",
            )
      );
    }
    function I(e) {
      return (
        r("observeRuntimeType")(
          e,
          "AdsInsightsSortUtil.toInsightsEdgeParam.sort",
        ),
        e.length <= 1 || s(0, 525),
        e.length !== 0 &&
          (o("AdsInsightsFields").isValid(e[0].field) || s(0, 526, e[0].field)),
        r("observeRuntimeType")(
          E(e),
          "AdsInsightsSortUtil.toInsightsEdgeParam.return",
        )
      );
    }
    function T(e, t) {
      return e
        .map(function (e) {
          return (
            e.field +
            "~" +
            (e.direction === r("AdsInsightsSortDirection").ASC ? "1" : "0") +
            (t !== !0 && e.comparisonColumnType
              ? "~" + e.comparisonColumnType
              : "")
          );
        })
        .join(",");
    }
    function D(e) {
      r("observeRuntimeType")(e, "AdsInsightsSortUtil.fromKey.key");
      var t = e.split(","),
        n = [];
      return (
        t.forEach(function (e) {
          var t = e.split("~"),
            a = t[0],
            i = t[1],
            l = t[2],
            s = o(
              "AdsInsightsComparisonColumns",
            ).getComparisonColumnTypeFromString(l);
          if (a !== "") {
            var u =
              i === "1"
                ? r("AdsInsightsSortDirection").ASC
                : r("AdsInsightsSortDirection").DESC;
            n.push(
              s
                ? { field: a, direction: u, comparisonColumnType: s }
                : { field: a, direction: u },
            );
          }
        }),
        r("observeRuntimeType")(n, "AdsInsightsSortUtil.fromKey.return")
      );
    }
    function x(e) {
      return (
        r("observeRuntimeType")(e, "AdsInsightsSortUtil.reprSortItem.item"),
        r("observeRuntimeType")(
          (e.direction === 1 ? "+" : "-") + e.field,
          "AdsInsightsSortUtil.reprSortItem.return",
        )
      );
    }
    function $(e) {
      var t, n;
      return (
        e[0] === "+"
          ? ((t = 1), (n = e.substring(1)))
          : e[0] === "-"
            ? ((t = -1), (n = e.substring(1)))
            : ((t = 1), (n = e)),
        n === "osi" && (n = "objectSummaryIndicator"),
        n.startsWith("os(") && (n = "objectSummary(" + n.substring(3)),
        { field: n, direction: t }
      );
    }
    function P(e) {
      r("observeRuntimeType")(e, "AdsInsightsSortUtil.shorthand.sortString");
      for (var t = /[^,\s]+/g, n = [], o; (o = t.exec(e)); ) n.push($(o[0]));
      return r("observeRuntimeType")(n, "AdsInsightsSortUtil.shorthand.return");
    }
    ((l.getDefault = d),
      (l.hasComparisonSort = m),
      (l.getBreakdownSort = _),
      (l.fromPartialSort = f),
      (l.toPartialSort = g),
      (l.coerce = h),
      (l.getSortableMetadataFields = y),
      (l.getSortableStatsFields = C),
      (l.canSortMetadataField = b),
      (l.canSortStatsField = v),
      (l.canSortField = S),
      (l.sanitize = R),
      (l.toAPIParam = E),
      (l.sortToAPI = k),
      (l.toInsightsEdgeParam = I),
      (l.toKey = T),
      (l.fromKey = D),
      (l.reprSortItem = x),
      (l.parseSortItem = $),
      (l.shorthand = P));
  },
  98,
);
