__d(
  "AdsPEGroupReducerPlugins",
  [
    "AdsApplicationUtils",
    "AdsDataAtom",
    "AdsInsightsGroupDimensionConfigJSResource",
    "AdsInsightsGroupDimensionConfigTypes",
    "AdsMgmt2026H2ExperimentUtils",
    "AdsPEGroupConstants",
    "AdsPERouterHelper",
    "ifRequired",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = function () {
        return {
          expandedGroupKeys: [],
          groupIDsByKey: {},
          groupObjectCounts: {},
          groupPageIndex: 0,
          groupingDimension: null,
        };
      };
    function u() {
      return r("ifRequired")(
        "AdsMgmtGroupingBundleUtils",
        function (e) {
          return e.getIsAccountInGroupingBundleWithoutExposure();
        },
        function () {
          return !1;
        },
      );
    }
    function c(e) {
      var t,
        n = new Set(Object.keys(e.groupObjectCounts));
      return Array.from(
        new Set(
          [].concat(
            (t = e.groupIDRefreshKeys) != null ? t : [],
            Object.keys(e.groupIDsByKey),
          ),
        ),
      ).filter(function (e) {
        return n.has(e);
      });
    }
    var d = {
        reduce: function (t, n) {
          var e = n.groupingSource;
          if (
            t.groupingDimension === n.groupingDimension &&
            (o(
              "AdsInsightsGroupDimensionConfigTypes",
            ).isCustomLabelGroupingDimension(n.groupingDimension) ||
              o(
                "AdsMgmt2026H2ExperimentUtils",
              ).getIsAccountInGroupingPerfFixesWithoutExposure() ||
              u())
          ) {
            var r = Object.fromEntries(
                Object.entries(n.groupObjectCounts).filter(function (e) {
                  var n = e[0];
                  return !Object.hasOwn(t.groupObjectCounts, n);
                }),
              ),
              a = Object.keys(r).length > 0,
              i = e != null && e !== t.groupingSource;
            return !a && !i
              ? t
              : babelHelpers.extends({}, t, {
                  groupingSource: e != null ? e : t.groupingSource,
                  groupObjectCounts: a
                    ? babelHelpers.extends({}, t.groupObjectCounts, r)
                    : t.groupObjectCounts,
                });
          }
          return babelHelpers.extends({}, s(), {
            groupingDimension: n.groupingDimension,
            groupingSource: e,
            groupObjectCounts: n.groupObjectCounts,
          });
        },
      },
      m = {
        reduce: function (t, n) {
          var e, r;
          return babelHelpers.extends({}, t, {
            groupIDRefreshKeys:
              (e = t.groupIDRefreshKeys) == null
                ? void 0
                : e.filter(function (e) {
                    return e !== n.groupKey;
                  }),
            groupIDsByKey: babelHelpers.extends(
              {},
              t.groupIDsByKey,
              ((r = {}), (r[n.groupKey] = n.ids), r),
            ),
          });
        },
      },
      p = {
        reduce: function () {
          return s();
        },
      },
      _ = {
        reduce: function (n, a) {
          return !a.enabled || n.groupingDimension == null
            ? n
            : (o("AdsApplicationUtils").isPowerEditor() &&
                (e || (e = r("AdsDataAtom"))).addPostDispatchCallback(
                  function () {
                    r("AdsPERouterHelper")
                      .getRouteBuilder()
                      .clearGroupBy()
                      .navigate();
                  },
                ),
              s());
        },
      },
      f = {
        reduce: function (t, n) {
          var e,
            r = n.groupKey,
            a = t.expandedGroupKeys;
          if (a.includes(r))
            return babelHelpers.extends({}, t, {
              autoExpandEligible: !1,
              expandedGroupKeys: a.filter(function (e) {
                return e !== r;
              }),
              groupPageIndex: 0,
            });
          var i = (e = t.groupObjectCounts[r]) != null ? e : 0,
            l = 0;
          for (var s of a) {
            var u;
            l += (u = t.groupObjectCounts[s]) != null ? u : 0;
          }
          return l + i > o("AdsPEGroupConstants").GROUP_EXPAND_LIMIT
            ? babelHelpers.extends({}, t, {
                autoExpandEligible: !1,
                expandedGroupKeys: [r],
                groupPageIndex: 0,
              })
            : babelHelpers.extends({}, t, {
                autoExpandEligible: !1,
                expandedGroupKeys: [].concat(a, [r]),
                groupPageIndex: 0,
              });
        },
      };
    function g(e, t, n) {
      if (!n || t.length > 0) return t;
      for (var r of Object.keys(e)) {
        var o = e[r];
        if (o == null) return t;
        if (o > 0) return [r];
      }
      return t;
    }
    var h = {
        reduce: function (t, n) {
          var e,
            r = babelHelpers.extends(
              {},
              t.groupObjectCounts,
              ((e = {}), (e[n.groupKey] = n.count), e),
            ),
            o = g(r, t.expandedGroupKeys, t.autoExpandEligible !== !1);
          return babelHelpers.extends({}, t, {
            autoExpandEligible:
              o !== t.expandedGroupKeys ? !1 : t.autoExpandEligible,
            groupObjectCounts: r,
            expandedGroupKeys: o,
          });
        },
      },
      y = {
        reduce: function (t, n) {
          var e =
              n.isEveryGroup === !0
                ? n.groupObjectCounts
                : babelHelpers.extends(
                    {},
                    t.groupObjectCounts,
                    n.groupObjectCounts,
                  ),
            r = g(e, t.expandedGroupKeys, t.autoExpandEligible !== !1);
          return babelHelpers.extends({}, t, {
            autoExpandEligible:
              r !== t.expandedGroupKeys ? !1 : t.autoExpandEligible,
            groupObjectCounts: e,
            expandedGroupKeys: r,
          });
        },
      },
      C = {
        reduce: function (t) {
          return babelHelpers.extends({}, t, {
            autoExpandEligible: !1,
            expandedGroupKeys: [],
            groupPageIndex: 0,
          });
        },
      },
      b = {
        reduce: function (t, n) {
          return babelHelpers.extends({}, t, { groupPageIndex: n.pageIndex });
        },
      },
      v = {
        reduce: function (t, n) {
          var e,
            a,
            i,
            l,
            u =
              n == null || (e = n.data) == null || (e = e.params) == null
                ? void 0
                : e.group_by,
            d = n == null || (a = n.data) == null ? void 0 : a.changedParamKeys;
          if (
            ((d != null && d.filter_set) || (d != null && d.date)) &&
            !(d != null && d.group_by) &&
            t.groupingDimension != null
          ) {
            var m = {};
            for (var p of Object.keys(t.groupObjectCounts)) m[p] = null;
            return babelHelpers.extends({}, t, {
              autoExpandEligible: !1,
              groupIDRefreshKeys: c(t),
              groupIDsByKey: {},
              groupObjectCounts: m,
              groupPageIndex: 0,
            });
          }
          if (
            d != null &&
            d.sort &&
            !(d != null && d.group_by) &&
            t.groupingDimension != null
          )
            return babelHelpers.extends({}, t, {
              groupIDRefreshKeys: c(t),
              groupIDsByKey: {},
            });
          if (
            !(d != null && d.group_by) &&
            !(d != null && d.section && t.groupingDimension != null)
          )
            return t;
          var _ = o(
              "AdsInsightsGroupDimensionConfigTypes",
            ).coerceGroupingDimension(u),
            f =
              _ == null
                ? void 0
                : _ === t.groupingDimension
                  ? t.groupingSource
                  : "url",
            g =
              n == null || (i = n.data) == null || (i = i.params) == null
                ? void 0
                : i.section,
            h =
              g === "L3"
                ? "campaign"
                : g === "L2"
                  ? "ad_set"
                  : g === "L1"
                    ? "ad"
                    : null;
          if (d != null && d.section && h !== "campaign" && h !== "ad_set")
            return babelHelpers.extends({}, s(), {
              groupingDimension: _,
              groupingSource: f,
            });
          if (_ === o("AdsPEGroupConstants").PARENT_GROUPING_DIMENSION)
            return babelHelpers.extends({}, s(), {
              groupingDimension: _,
              groupingSource: f,
            });
          var y =
            _ != null
              ? (l = r(
                  "AdsInsightsGroupDimensionConfigJSResource",
                ).getModuleIfRequireable()) == null
                ? void 0
                : l.findDimensionByGroupingType(_, h)
              : null;
          if (y == null)
            return babelHelpers.extends({}, s(), {
              groupingDimension: _,
              groupingSource: f,
            });
          var C = {},
            b = y.groupKeys;
          if (Array.isArray(b)) for (var v of b) C[String(v.value)] = null;
          return babelHelpers.extends({}, s(), {
            groupObjectCounts: C,
            groupingDimension: _,
            groupingSource: f,
          });
        },
      },
      S = {
        reduce: function (t) {
          if (t.groupingDimension == null) return t;
          var e = {};
          for (var n of Object.keys(t.groupObjectCounts)) e[n] = null;
          return babelHelpers.extends({}, t, {
            groupIDRefreshKeys: c(t),
            groupIDsByKey: {},
            groupObjectCounts: e,
            groupPageIndex: 0,
          });
        },
      },
      R = {
        reduce: function (t) {
          return t.groupingDimension == null
            ? t
            : babelHelpers.extends({}, t, {
                groupIDRefreshKeys: c(t),
                groupIDsByKey: {},
              });
        },
      },
      L = {
        reduce: function (t) {
          return t.groupingDimension == null
            ? t
            : babelHelpers.extends({}, t, {
                groupIDRefreshKeys: c(t),
                groupIDsByKey: {},
              });
        },
      };
    ((l.selectGroupDimension = d),
      (l.setGroupIDs = m),
      (l.clearGroupDimension = p),
      (l.clearGroupDimensionOnPriorityViewEnabled = _),
      (l.toggleGroupExpand = f),
      (l.setGroupCounts = h),
      (l.setBatchGroupCounts = y),
      (l.collapseAll = C),
      (l.setGroupPage = b),
      (l.updateInterfacesRouteParams = v),
      (l.refreshTableView = S),
      (l.clearGroupIDsOnSort = R),
      (l.clearGroupIDsOnPublish = L));
  },
  98,
);
