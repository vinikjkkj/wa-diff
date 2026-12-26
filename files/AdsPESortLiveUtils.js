__d(
  "AdsPESortLiveUtils",
  [
    "AdsInsightsComparisonColumn",
    "AdsInsightsField",
    "AdsInsightsSortDirection",
    "AdsMgmtCustomLabelsGatingUtils",
    "AdsMgmtCustomLabelsStringOperations",
    "AdsMgmtFlowSearchAndFilterMR2026H1GatingUtils",
    "AdsReportSortSubFieldConst",
    "GraphSort",
    "adsObserveRuntimeType",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Set([
      "delivery_status_status",
      "delivery_info",
      "start_time",
      "name",
      "stop_time",
    ]);
    function s(e) {
      return (
        e === "current_value" ||
        e === "comparison_value" ||
        e === "change" ||
        e === "change_percentage"
      );
    }
    function u(e) {
      return e === r("AdsInsightsSortDirection").DESC
        ? r("GraphSort").DESC
        : r("GraphSort").ASC;
    }
    function c(e) {
      return e === r("AdsInsightsField").RESULTS
        ? r("AdsInsightsField").OBJECTIVE_RESULTS
        : e === r("AdsInsightsField").RESULT_RATE
          ? r("AdsInsightsField").OBJECTIVE_RESULT_RATE
          : e === r("AdsInsightsField").COST_PER_RESULT
            ? r("AdsInsightsField").COST_PER_OBJECTIVE_RESULT
            : e === "spent"
              ? r("AdsInsightsField").SPEND
              : null;
    }
    function d(e) {
      return (
        o("AdsMgmtCustomLabelsStringOperations").isCustomLabelSortField(e) &&
        o(
          "AdsMgmtCustomLabelsGatingUtils",
        ).getIsAccountInCustomLabelsWithoutExposure()
      );
    }
    function m(e) {
      return e.sort.map(function (e) {
        return {
          field: e.field,
          direction: e.order === 1 ? 1 : -1,
          comparisonColumnType: e.comparisonColumnType,
        };
      });
    }
    function p(e) {
      return e.sort
        .filter(function (e) {
          return (
            e.field !== "errors" &&
            e.field !== "edit_status" &&
            (!o("AdsMgmtCustomLabelsStringOperations").isCustomLabelSortField(
              e.field,
            ) ||
              d(e.field))
          );
        })
        .map(function (e) {
          var t,
            n = (t = c(e.field)) != null ? t : e.field;
          return "" + n + b(e.comparisonColumnType) + u(e.order);
        });
    }
    function _(e) {
      return e.datePreset;
    }
    function f(e) {
      var t;
      return ((t = e.sort[0]) == null ? void 0 : t.field) === "errors";
    }
    function g(t) {
      var n,
        r = (n = t.sort[0]) == null ? void 0 : n.field;
      return r != null && !d(r) && !e.has(r);
    }
    function h(e) {
      var t;
      return (t =
        e == null
          ? void 0
          : e.sort.some(function (e) {
              return d(e.field);
            })) != null
        ? t
        : !1;
    }
    function y(e) {
      var t;
      return ((t = e.sort[0]) == null ? void 0 : t.field) === "edit_status";
    }
    function C(e) {
      if (!e) return !1;
      var t = e.sort[0];
      return (
        (t == null ? void 0 : t.field) === "delivery_info" &&
        (t == null ? void 0 : t.order) === r("AdsInsightsSortDirection").DESC
      );
    }
    function b(e) {
      return e ? "" + r("AdsReportSortSubFieldConst").SUB_FIELD_PREFIX + e : "";
    }
    function v(e, t) {
      var n,
        r,
        o,
        a,
        i,
        l = e == null || (n = e.sort[0]) == null ? void 0 : n.field;
      return (
        e != null &&
        t != null &&
        e.sort.length === 1 &&
        t.sort.length === 1 &&
        ((r = e.sort[0]) == null ? void 0 : r.field) ===
          ((o = t.sort[0]) == null ? void 0 : o.field) &&
        ((a = e.sort[0]) == null ? void 0 : a.order) !==
          ((i = t.sort[0]) == null ? void 0 : i.order) &&
        !f(e) &&
        !y(e) &&
        (l == null || !d(l))
      );
    }
    function S(e) {
      if (e == null) return !1;
      var t = e.getAvailableIDs(),
        n = e.getAvailableCount();
      return t != null && n != null && n <= t.length;
    }
    function R(e, t, n) {
      return v(e, t) && S(n);
    }
    function L(e, t, n) {
      var r = t.getAvailableIDs(),
        a = t.getPinnedAdObjectIDs(),
        i = t.getCreatedIDSet(),
        l =
          i.size > 0 &&
          C(n) &&
          o(
            "AdsMgmtFlowSearchAndFilterMR2026H1GatingUtils",
          ).getDraftBehaviorVariantForAccount() !==
            o("AdsMgmtFlowSearchAndFilterMR2026H1GatingUtils")
              .AdsInsightsDraftBehaviorVariant.CONTROL,
        s = r.filter(function (e) {
          return a.has(e) && !i.has(e);
        }),
        u = r.filter(function (e) {
          return !a.has(e) && !i.has(e);
        });
      (s.reverse(), u.reverse());
      var c;
      if (l) {
        var d = r.filter(function (e) {
          return i.has(e);
        });
        c = [].concat(s, u, d);
      } else {
        var m = t.getCreatedIDsPartitionedByAge(),
          p = m.oldDrafts,
          _ = r.filter(function (e) {
            return i.has(e);
          }),
          f = _.filter(function (e) {
            return !p.has(e);
          }),
          g = _.filter(function (e) {
            return p.has(e);
          });
        c = [].concat(s, f, u, g);
      }
      return {
        filteredIDs: {
          campaignGroupIDs: e === "campaignGroup" ? c : [],
          campaignIDs: e === "campaign" ? c : [],
          adgroupIDs: e === "adgroup" ? c : [],
        },
        totalCounts: {},
      };
    }
    function E(e) {
      if (!e) return null;
      var t, n;
      if (e.endsWith(r("GraphSort").DESC))
        ((t = r("AdsInsightsSortDirection").DESC),
          (n = e.slice(0, -r("GraphSort").DESC.length)));
      else if (e.endsWith(r("GraphSort").ASC))
        ((t = r("AdsInsightsSortDirection").ASC),
          (n = e.slice(0, -r("GraphSort").ASC.length)));
      else return null;
      var a,
        i = null,
        l = n.indexOf(r("AdsReportSortSubFieldConst").SUB_FIELD_PREFIX);
      if (l !== -1) {
        a = n.substring(0, l);
        var u = n.substring(
          l + r("AdsReportSortSubFieldConst").SUB_FIELD_PREFIX.length,
        );
        (o("adsObserveRuntimeType").adsObserveEnumValue(
          "enum_value:sort_comparison_column",
          "?AdsInsightsComparisonColumnType",
          r("AdsInsightsComparisonColumn"),
          u,
        ),
          (i = s(u) ? u : null));
      } else a = n;
      return {
        datePreset: null,
        sort: [{ field: a, order: t, comparisonColumnType: i }],
      };
    }
    ((l.toInsightsSortSpec = m),
      (l.getSortParams = p),
      (l.getDatePreset = _),
      (l.isSortByError = f),
      (l.isDateChangeRelatedSort = g),
      (l.isSortByCustomLabel = h),
      (l.isSortByChanged = y),
      (l.isSortByDeliveryInfoDescending = C),
      (l.getComparisonColumnTypeAPIValue = b),
      (l.isReversingPreviousSort = v),
      (l.canReverseSortFromStore = S),
      (l.canReverseSort = R),
      (l.reverseFilteredIDs = L),
      (l.parseSortParam = E));
  },
  98,
);
