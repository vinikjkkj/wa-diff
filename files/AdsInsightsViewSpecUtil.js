__d(
  "AdsInsightsViewSpecUtil",
  [
    "AdsInsightsColumnPresetStoreUtil",
    "AdsInsightsColumnPresetUtil",
    "AdsInsightsColumnUtil",
    "AdsInsightsFields",
    "AdsInsightsFilter",
    "AdsInsightsFilterSerializationUtil",
    "AdsInsightsFilterUtil",
    "AdsInsightsObjectLevels",
    "AdsInsightsSections",
    "AdsInsightsSortUtil",
    "AdsInsightsTimeRange",
    "AdsInsightsUserFilterUtil",
    "AdsInsightsViewSpec",
    "AdsObjectTypes",
    "FBLogger",
    "areEqual",
    "observeRuntimeType",
    "partitionArray",
    "performanceNow",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = new Map(),
      c = 10;
    function d(e, t) {
      (r("observeRuntimeType")(e, "AdsInsightsViewSpecUtil.getDefault.level"),
        r("observeRuntimeType")(
          t,
          "AdsInsightsViewSpecUtil.getDefault.idClause",
        ));
      var n = o("AdsInsightsFilter").levelHasDeliveryStatus(e)
        ? o("AdsInsightsFilter").and(
            t,
            o("AdsInsightsFilter").FilterClause.excludeArchivedDeleted(e),
          )
        : [t];
      return r("observeRuntimeType")(
        r("AdsInsightsViewSpec").create({
          benchmarkDerivedColumnIDs: null,
          breakdowns: [],
          columns: { preset: o("AdsInsightsColumnPresetUtil").getDefault() },
          comparisonTimeRange: null,
          filter: n,
          insights: o("AdsInsightsSections").getDefault(),
          objectType: e,
          sort: o("AdsInsightsSortUtil").getDefault(e),
          timeRange: r("AdsInsightsTimeRange").default,
          userFilter: [],
        }),
        "AdsInsightsViewSpecUtil.getDefault.return",
      );
    }
    function m(e) {
      return (
        r("observeRuntimeType")(
          e,
          "AdsInsightsViewSpecUtil.getDefaultForAccount.accountID",
        ),
        r("observeRuntimeType")(
          d(
            r("AdsObjectTypes").CAMPAIGN_GROUP,
            o("AdsInsightsFilter").FilterClause.idIn(
              r("AdsObjectTypes").ACCOUNT,
              [e],
            ),
          ),
          "AdsInsightsViewSpecUtil.getDefaultForAccount.return",
        )
      );
    }
    function p(e) {
      r("observeRuntimeType")(
        e,
        "AdsInsightsViewSpecUtil.forInsightsSections.view",
      );
      var t = e.filter,
        n = e.userFilter,
        a = o("AdsInsightsFilter").extractIDClause(t),
        i = a.idClause,
        l = o("AdsInsightsUserFilterUtil").extractNavigationIDClauses(n),
        s = l.nonIDUserClauses;
      return r("observeRuntimeType")(
        e.set({ filter: s.length === 0 ? [i] : t }),
        "AdsInsightsViewSpecUtil.forInsightsSections.return",
      );
    }
    function _(t, n, a, i) {
      var l;
      ((l = r("observeRuntimeType"))(
        t,
        "AdsInsightsViewSpecUtil.sanitizeFilter.dirtyFilter",
      ),
        l(n, "AdsInsightsViewSpecUtil.sanitizeFilter.dirtyUserFilter"),
        l(a, "AdsInsightsViewSpecUtil.sanitizeFilter.level"),
        l(i, "AdsInsightsViewSpecUtil.sanitizeFilter.baseIDClause"));
      var s = [],
        u = o("AdsInsightsUserFilterUtil").extractNavigationIDClauses(n),
        c = u.idUserClauses,
        d = r("partitionArray")(t, function (e) {
          return o("AdsInsightsFilter").splitFieldWrapper(e.field)[1] === "id";
        }),
        m = d[0],
        p = d[1],
        _ = function () {
          var e = c.map(o("AdsInsightsUserFilterUtil").idClauseToFilterClause);
          return o("AdsInsightsFilter").intersectIDClauses(e);
        },
        f = function () {
          var e = m[0],
            t;
          if (e) {
            var n = o("AdsInsightsFilter").splitFieldWrapper(e.field),
              r = n[0];
            t =
              !!r &&
              Array.isArray(e.value) &&
              e.value.length !== 0 &&
              o("AdsInsightsObjectLevels").partialCompare(a, r) <= 0;
          } else t = !1;
          return t ? e : void 0;
        },
        g = _() || f() || i,
        h = o("AdsInsightsFilter").and(g, p);
      if (a !== r("AdsObjectTypes").ACCOUNT) {
        var y = o("AdsInsightsFilterUtil").ceilArchivedAndDeleted(h, a);
        (e || (e = r("areEqual")))(h, y) ||
          (s.push({
            message: "Filter includes archived xor deleted objects",
            value: h,
          }),
          (h = y));
      }
      var C = n;
      return r("observeRuntimeType")(
        { filter: h, userFilter: C, errors: s },
        "AdsInsightsViewSpecUtil.sanitizeFilter.return",
      );
    }
    function f(e) {
      var t, n, a;
      return (
        r("observeRuntimeType")(e, "AdsInsightsViewSpecUtil.makeKey.view"),
        r("observeRuntimeType")(
          [
            o("AdsInsightsFilterSerializationUtil").serialize(e.filter),
            e.timeRange.toString(),
            e.objectType,
          ]
            .concat(
              e.breakdowns,
              [(t = e.columns.preset) != null ? t : ""],
              (n = e.columns.ids) != null ? n : [],
              (a = e.columns.attributionWindows) != null ? a : [],
              [
                o("AdsInsightsSortUtil").toKey(e.sort),
                e.comparisonTimeRange ? e.comparisonTimeRange.toString() : "",
              ],
              e.benchmarkDerivedColumnIDs
                ? e.benchmarkDerivedColumnIDs.toArray()
                : [],
            )
            .join(","),
          "AdsInsightsViewSpecUtil.makeKey.return",
        )
      );
    }
    function g(e) {
      r("observeRuntimeType")(e, "AdsInsightsViewSpecUtil.toKey.view");
      var t = (s || (s = r("performanceNow")))(),
        n = u.get(e);
      if (n)
        return (
          (n.lastUsed = t),
          r("observeRuntimeType")(n.key, "AdsInsightsViewSpecUtil.toKey.return")
        );
      if (u.size === c) {
        var o,
          a = 1e20;
        for (var i of u) {
          var l = i[0],
            d = i[1].lastUsed;
          d < a && ((a = d), (o = l));
        }
        o && u.delete(o);
      }
      var m = f(e);
      return (
        u.set(e, { key: m, lastUsed: t }),
        r("observeRuntimeType")(m, "AdsInsightsViewSpecUtil.toKey.return")
      );
    }
    function h(e) {
      r("observeRuntimeType")(
        e,
        "AdsInsightsViewSpecUtil.getInsightsAPIFields.view",
      );
      var t = y(e);
      return r("observeRuntimeType")(
        o("AdsInsightsFields").getAPIPropsMulti(t).apiFields,
        "AdsInsightsViewSpecUtil.getInsightsAPIFields.return",
      );
    }
    function y(e) {
      r("observeRuntimeType")(
        e,
        "AdsInsightsViewSpecUtil.getInsightsFields.view",
      );
      var t = r("AdsInsightsColumnPresetStoreUtil").resolve(e.columns),
        n = t.ids,
        a = n.filter(function (e) {
          return e !== void 0;
        });
      return (
        a.length !== n.length &&
          r("FBLogger")("ads", "undefined_column_id").warn(
            "Found undefined column id in view spec: %s",
            JSON.stringify(e.columns),
          ),
        r("observeRuntimeType")(
          o("AdsInsightsColumnUtil").getFieldsForDerivedColumns(a),
          "AdsInsightsViewSpecUtil.getInsightsFields.return",
        )
      );
    }
    function C(e) {
      r("observeRuntimeType")(
        e,
        "AdsInsightsViewSpecUtil.removeAccountIDFilter.view",
      );
      var t = e.filter,
        n = t.filter(function (e) {
          return e.field != "account.id";
        });
      return (
        (e.filter = n),
        r("observeRuntimeType")(
          e,
          "AdsInsightsViewSpecUtil.removeAccountIDFilter.return",
        )
      );
    }
    ((l.getDefault = d),
      (l.getDefaultForAccount = m),
      (l.forInsightsSections = p),
      (l.sanitizeFilter = _),
      (l.makeKey = f),
      (l.toKey = g),
      (l.getInsightsAPIFields = h),
      (l.getInsightsFields = y),
      (l.removeAccountIDFilter = C));
  },
  98,
);
