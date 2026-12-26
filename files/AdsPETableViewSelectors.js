__d(
  "AdsPETableViewSelectors",
  [
    "invariant",
    "$InternalEnum",
    "AdsAccountStore",
    "AdsApplicationUtils",
    "AdsGetAvailableIDsSelectors",
    "AdsInsightsAttributionWindows",
    "AdsInsightsColumnPresetStoreUtil",
    "AdsInsightsCompareAttributionWindowsDataProvider",
    "AdsInsightsFilter",
    "AdsInsightsFilterUtil",
    "AdsInsightsPrioritizedSegmentsUtils",
    "AdsInsightsSettingsStore",
    "AdsInsightsTimeRange",
    "AdsInsightsUserFilterUtil",
    "AdsInsightsViewSpec",
    "AdsMgmtColumns",
    "AdsMgmtObjectLevelSelector",
    "AdsObjectTypeUtils",
    "AdsObjectTypes",
    "AdsObjectUtils",
    "AdsPEAdAccountSortLiveProvider",
    "AdsPEAdgroupSortLiveSelectors",
    "AdsPEBreakdownProvider",
    "AdsPECampaignGroupSortLiveSelectors",
    "AdsPECampaignGroupTablePagingSelectors",
    "AdsPECampaignSortLiveSelectors",
    "AdsPECampaignTablePagingSelectors",
    "AdsPEColumnsStore",
    "AdsPEFilterSetUtil",
    "AdsPEFilterUIStateSelectors",
    "AdsPEGroupSelector",
    "AdsPENavSectionToSelectionSelectorMap",
    "AdsPEPrioritizedHighlightsSelector",
    "AdsPESortLiveUtils",
    "AdsPEStatRangeUISelectors",
    "AdsPEStatRangeUIStoreSelectors",
    "AdsReportBuilderCompareAttributionWindowUtils",
    "AdsSelectionLevelSelectors",
    "LocalDateInterval",
    "adsCreateDynamicSelector",
    "adsCreateSelector",
    "adsCreateStoreSelector",
    "adsCreateThunkSelector",
    "adsMgmtCampaignGroupSelectedIdsSelector",
    "adsMgmtCampaignSelectedIdsSelector",
    "adsMgmtSupportedAttributionWindowsUtil",
    "adsPECreativeGetSortLiveInfoSelector",
    "adsPEManageAdsSectionSelector",
    "adsPENavStateSelector",
    "adsPEObjectTypeSelector",
    "gkx",
    "immutable",
    "nullthrows",
    "observeRuntimeType",
    "performanceSummarySelectedAdObjects_WithCrepeSupportSelector",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c,
      d,
      m = r("AdsPEBreakdownProvider").toFluxSelector(),
      p = r("AdsPEAdAccountSortLiveProvider").toFluxSelector(),
      _ = n("$InternalEnum").Mirrored(["Chart", "Table"]);
    function f(e) {
      return (
        r("observeRuntimeType")(
          e,
          "AdsPETableViewSelectors.convertToInsightsTimeRange.statRange",
        ),
        r("observeRuntimeType")(
          r("AdsInsightsTimeRange").interval(
            r("LocalDateInterval").fromStrings(e.start, e.end),
          ),
          "AdsPETableViewSelectors.convertToInsightsTimeRange.return",
        )
      );
    }
    function g(e, t) {
      return (
        r("observeRuntimeType")(
          e,
          "AdsPETableViewSelectors.convertRangeStringToInsightsTimeRange.statRange",
        ),
        r("observeRuntimeType")(
          t,
          "AdsPETableViewSelectors.convertRangeStringToInsightsTimeRange.rangeType",
        ),
        t == null || t === ""
          ? r("observeRuntimeType")(
              r("AdsInsightsTimeRange").interval(
                r("LocalDateInterval").fromStrings(e.start, e.end),
              ),
              "AdsPETableViewSelectors.convertRangeStringToInsightsTimeRange.return",
            )
          : r("observeRuntimeType")(
              r("AdsInsightsTimeRange").preset(t),
              "AdsPETableViewSelectors.convertRangeStringToInsightsTimeRange.return",
            )
      );
    }
    var h = (e = r("adsCreateSelector"))(
        [
          (u = r("adsPEManageAdsSectionSelector")),
          (c = r("adsCreateThunkSelector"))(p),
          c(r("adsPECreativeGetSortLiveInfoSelector")),
          c(o("AdsPEAdgroupSortLiveSelectors").getSortInfo),
          c(o("AdsPECampaignSortLiveSelectors").getSortInfo),
          c(o("AdsPECampaignGroupSortLiveSelectors").getSortInfo),
          c(r("AdsMgmtObjectLevelSelector")),
        ],
        function (t, n, o, a, i, l, u) {
          r("observeRuntimeType")(
            t,
            "AdsPETableViewSelectors.sortInfoSelector.navSection",
          );
          e: {
            if (
              t === "ACCOUNT" ||
              t === "ADVERTISING_SETTINGS" ||
              t === "AD_ACCOUNT_SETTINGS" ||
              t === "MESSAGE_SETTINGS" ||
              t === "MESSAGE_LANDING_PAGE"
            )
              return n().sortInfo;
            if (t === "CREATIVES") return o();
            if (t === "L1") return a();
            if (t === "L2") return i();
            if (t === "L3" || t === "CAMPAIGN_OVERVIEW") return l();
            if (t === "OPPORTUNITIES") {
              var e = u();
              return e === "campaign"
                ? l()
                : e === "ad_set"
                  ? i()
                  : e === "ad"
                    ? a()
                    : s(!1, "Root level %s is not supported!", e);
            }
            if (t === "PACKAGE_AD_CREATION") {
              var c = u();
              return c === "campaign"
                ? l()
                : c === "ad_set"
                  ? i()
                  : c === "ad"
                    ? a()
                    : s(!1, "Root level %s is not supported!", c);
            }
            return s(!1, "Invalid AdsInterfacesNavSections %s", t);
          }
        },
        { name: i.id + ".sortInfoSelector" },
      ),
      y = e(
        [u, c(h)],
        function (t, n) {
          return t ? o("AdsPESortLiveUtils").toInsightsSortSpec(n()) : [];
        },
        { name: i.id + ".sortSpecSelector" },
      ),
      C = e(
        [o("AdsPEFilterUIStateSelectors").getFilterSet],
        function (t) {
          var e = t ? t.values : [];
          return e.map(function (e) {
            var t = e.field.name,
              n = e.operator,
              r = e.value;
            return {
              field: t,
              operator: n,
              value: o("AdsInsightsUserFilterUtil").coerceValue(n, r),
            };
          });
        },
        { name: i.id + ".userFilterSpecSelector" },
      ),
      b = (d = r("adsCreateStoreSelector"))(
        [],
        function (t) {
          return t;
        },
        { name: i.id + ".viewTypeSelector" },
      ),
      v = d(
        [],
        function (t) {
          return t;
        },
        { name: i.id + ".objectTypeSelector" },
      ),
      S = e(
        [
          b,
          c(r("AdsAccountStore").getSelectedAccountID),
          c(r("adsPEObjectTypeSelector")),
          r("adsCreateDynamicSelector")(
            o("AdsGetAvailableIDsSelectors").adsGetAvailableIDsSelector,
          ),
          c(o("AdsPEFilterUIStateSelectors").getFilterSet),
          u,
          c(r("performanceSummarySelectedAdObjects_WithCrepeSupportSelector")),
        ],
        function (t, n, a, i, l, s, u) {
          var e = r("AdsMgmtObjectLevelSelector")(s),
            c = n();
          if (c == null) return [];
          if (e === "ad_account" || s === "ACCOUNT") {
            var d = o("AdsInsightsFilter").idIn(r("AdsObjectTypes").ACCOUNT, [
              c,
            ]);
            return o("AdsInsightsFilter").normalize(
              o("AdsInsightsFilter").normalizeIDClauses([].concat(d)),
            );
          }
          if (e === "opportunities" || e === "privacy_info_center") return [];
          var m = a(),
            p = s;
          if (m === r("AdsObjectTypes").CREATION_PACKAGE)
            if (r("gkx")("2029")) {
              var f,
                g = u(),
                h = g.selectedAdObjectLevels;
              ((m =
                (f = o("AdsObjectTypeUtils").fromObjectLevel(h[0])) != null
                  ? f
                  : r("AdsObjectTypes").CAMPAIGN_GROUP),
                (p = r("AdsObjectUtils").getNavSectionFromObjectType(m)));
            } else return [];
          var y = [],
            C = e !== "ad_account" && t !== _.Table;
          if (C) {
            var b = o(
              "AdsPENavSectionToSelectionSelectorMap",
            ).selectedIDsSelector(p);
            if (b.length === 0) b = i(p);
            else {
              var v = o("AdsSelectionLevelSelectors").adsSelectionLevelSelector(
                p,
              );
              m = r("nullthrows")(o("AdsObjectTypeUtils").fromObjectLevel(v));
            }
            y = o("AdsInsightsFilter").idIn(m, b);
          } else {
            var S = k(m),
              R = S.filteringObjectIDs,
              L = S.filteringObjectType;
            y = o("AdsInsightsFilter").idIn(L, R);
          }
          var E = l(),
            I = o("AdsInsightsFilterUtil").getTableFilterClauses(
              o("AdsPEFilterSetUtil").toMultiLevelAPISpec(E),
              m,
            );
          return C
            ? o("AdsInsightsFilterUtil").normalizeTableFilter(y)
            : o("AdsInsightsFilterUtil").buildTableFilter(y, I);
        },
        { name: i.id + ".filterSpecSelector" },
      ),
      R = d(
        [r("AdsPEColumnsStore")],
        function () {
          var e;
          return {
            columns: (e = r("AdsPEColumnsStore")).get(),
            benchmarkComparisons: e.getBenchmarkComparisons(),
            benchmarkDerivedColumnIDs: e.getBenchmarkDerivedColumnIDsOrNull(),
            compareAttributionWindowsCollapsedColumnIDs:
              e.getCompareAttributionWindowsCollapsedColumnIDsOrNull(),
            cprColorFormatting: e.getCprColorFormatting(),
            cprHistoricalRange: e.getCprHistoricalRange(),
          };
        },
        { name: i.id + ".columnSpecSelector" },
      ),
      L = e(
        [
          r("AdsAccountStore").getSelectedAccount,
          o("AdsPEStatRangeUIStoreSelectors").getStatRangeStringSelector,
          o("AdsPEStatRangeUIStoreSelectors").getRangeTypeSelector,
          o("AdsPEStatRangeUIStoreSelectors").getComparisonOrNullSelector,
          r(
            "AdsInsightsCompareAttributionWindowsDataProvider",
          ).toFluxSelector(),
        ],
        function (t, n, r, a, i) {
          var e = t.getValue() || {},
            l = e.timezone_id,
            s = { timeRange: g(n(l), r()) },
            u = a();
          return (
            u &&
              !o(
                "AdsReportBuilderCompareAttributionWindowUtils",
              ).getIsCompareAttributionFeatureOn(i) &&
              (s = babelHelpers.extends({}, s, { comparisonTimeRange: f(u) })),
            s
          );
        },
        { name: i.id + ".tableTimeRangeSpecSelector" },
      ),
      E = e(
        [o("AdsPEStatRangeUISelectors").adsPEInsightsStatRangeUISelector],
        function (t) {
          var e = t.comparisonTimeRange,
            n = t.rangeType,
            r = t.statRangeString,
            o = { timeRange: g(r, n) };
          return (
            e &&
              (o = babelHelpers.extends({}, o, { comparisonTimeRange: f(e) })),
            o
          );
        },
        { name: i.id + ".chartTimeRangeSpecSelector" },
      ),
      k = e(
        [
          v,
          c(
            o("adsMgmtCampaignSelectedIdsSelector")
              .adsMgmtCampaignSelectedIdsSelector,
          ),
          c(
            o("adsMgmtCampaignGroupSelectedIdsSelector")
              .adsMgmtCampaignGroupSelectedIdsSelector,
          ),
          c(r("AdsAccountStore").getSelectedAccountID),
        ],
        function (t, n, o, a) {
          r("observeRuntimeType")(
            t,
            "AdsPETableViewSelectors.filteringObjectIDsAndTypeSelector.objectType",
          );
          e: {
            if (t === r("AdsObjectTypes").ADGROUP) {
              var e = n();
              if (e.length > 0)
                return {
                  filteringObjectIDs: e,
                  filteringObjectType: r("AdsObjectTypes").CAMPAIGN,
                };
              var i = o();
              return i.length > 0
                ? {
                    filteringObjectIDs: i,
                    filteringObjectType: r("AdsObjectTypes").CAMPAIGN_GROUP,
                  }
                : {
                    filteringObjectIDs: [a() || ""],
                    filteringObjectType: r("AdsObjectTypes").ACCOUNT,
                  };
            }
            if (t === r("AdsObjectTypes").CAMPAIGN) {
              var l = o();
              return l.length > 0
                ? {
                    filteringObjectIDs: l,
                    filteringObjectType: r("AdsObjectTypes").CAMPAIGN_GROUP,
                  }
                : {
                    filteringObjectIDs: [a() || ""],
                    filteringObjectType: r("AdsObjectTypes").ACCOUNT,
                  };
            }
            return {
              filteringObjectIDs: [a() || ""],
              filteringObjectType: r("AdsObjectTypes").ACCOUNT,
            };
          }
        },
        { name: i.id + ".filteringObjectIDsAndTypeSelector" },
      ),
      I = 0,
      T = e(
        [
          b,
          r("adsPEObjectTypeSelector"),
          E,
          m,
          r("AdsInsightsSettingsStore").getSelector,
          R,
          y,
          C,
          u,
          c(S),
          c(r("performanceSummarySelectedAdObjects_WithCrepeSupportSelector")),
        ],
        function (t, n, a, i, l, s, u, c, d, m, p) {
          var e = n,
            _ = d;
          if (d === "PACKAGE_AD_CREATION" && r("gkx")("2029")) {
            var f,
              g = p(),
              h = g.selectedAdObjectLevels;
            ((e =
              (f = o("AdsObjectTypeUtils").fromObjectLevel(h[0])) != null
                ? f
                : r("AdsObjectTypes").CAMPAIGN_GROUP),
              (_ = r("AdsObjectUtils").getNavSectionFromObjectType(e)));
          }
          return r("AdsInsightsViewSpec").create(
            babelHelpers.extends({}, a, {
              benchmarkDerivedColumnIDs: s.benchmarkDerivedColumnIDs,
              columns: s.columns,
              breakdowns: i.breakdowns,
              filter: S(t),
              insights: l,
              navSection: _,
              objectType: e,
              sort: u,
              userFilter: c,
              creativeFilter: [],
            }),
          );
        },
        { name: i.id + ".makeChartViewSelector" },
      ),
      D = e(
        [
          b,
          r("adsPEObjectTypeSelector"),
          L,
          m,
          r("AdsInsightsSettingsStore").getSelector,
          R,
          y,
          C,
          u,
          c(S),
          r(
            "AdsInsightsCompareAttributionWindowsDataProvider",
          ).toFluxSelector(),
          r("adsPENavStateSelector"),
          c(r("performanceSummarySelectedAdObjects_WithCrepeSupportSelector")),
          o("AdsPEGroupSelector").adsPEGroupSelector,
          o("AdsPEPrioritizedHighlightsSelector")
            .adsPEPrioritizedHighlightsSelector,
          r("AdsPECampaignGroupTablePagingSelectors").getCurrentPageSelector,
          r("AdsPECampaignTablePagingSelectors").getCurrentPageSelector,
        ],
        function (t, n, a, i, l, s, u, c, d, m, p, _, f, g, h, y, C) {
          if (
            !o("AdsApplicationUtils").isAdsReportingPath() &&
            _.tool === "MANAGE_ADS"
          ) {
            var e,
              b,
              v = s.compareAttributionWindowsCollapsedColumnIDs,
              R =
                (e =
                  (b = s.columns.ids) != null
                    ? b
                    : r("AdsInsightsColumnPresetStoreUtil").resolve(s.columns)
                        .ids) == null
                  ? void 0
                  : e.filter(function (e) {
                      return o(
                        "adsMgmtSupportedAttributionWindowsUtil",
                      ).getColumnSupportsAttributionWindowAndValidAttributionWindowsSelected(
                        o("AdsMgmtColumns").getConfigOrNull(e),
                        p,
                      );
                    }),
              L =
                R == null
                  ? void 0
                  : R.filter(function (e) {
                      return !(v && v.has(e));
                    }),
              E = p.filter(function (e) {
                return o(
                  "AdsInsightsAttributionWindows",
                ).SUPPORTED_ATTRIBUTION_WINDOWS.includes(e);
              }),
              k = n,
              I = d;
            if (d === "PACKAGE_AD_CREATION" && r("gkx")("2029")) {
              var T,
                D = f(),
                x = D.selectedAdObjectLevels;
              ((k =
                (T = o("AdsObjectTypeUtils").fromObjectLevel(x[0])) != null
                  ? T
                  : r("AdsObjectTypes").CAMPAIGN_GROUP),
                (I = r("AdsObjectUtils").getNavSectionFromObjectType(k)));
            }
            var $ =
                g.groupingDimension != null &&
                Object.keys(g.groupObjectCounts).length > 0,
              P = o(
                "AdsInsightsPrioritizedSegmentsUtils",
              ).getPrioritizedViewFields({
                campaignGroupPage: y,
                campaignPage: C,
                isGroupingRendering: $,
                objectType: n,
                prioritizedData: h,
              });
            return r("AdsInsightsViewSpec").create(
              babelHelpers.extends(
                {},
                a,
                {
                  columns: s.columns,
                  benchmarkDerivedColumnIDs: s.benchmarkDerivedColumnIDs,
                  cprColorFormatting: s.cprColorFormatting,
                  benchmarkComparisons: s.benchmarkComparisons,
                  cprHistoricalRange: s.cprHistoricalRange,
                  compareAttributionWindowsColumnIDs: r("immutable").Set(L),
                  viewHasAttributionSupportingColumn: R ? R.length > 0 : !1,
                  breakdowns: i.breakdowns,
                  expandedGroupKeys: g.expandedGroupKeys,
                  filter: S(t),
                  groupIDsByKey: g.groupIDsByKey,
                  groupingDimension: g.groupingDimension,
                  groupObjectCounts: g.groupObjectCounts,
                  groupPageIndex: g.groupPageIndex,
                  insights: l,
                  navSection: I,
                  objectType: k,
                  sort: u,
                  userFilter: c,
                  creativeFilter: [],
                  attributionWindows: E,
                },
                P,
              ),
            );
          }
          return r("AdsInsightsViewSpec").create(
            babelHelpers.extends({}, a, {
              benchmarkDerivedColumnIDs: s.benchmarkDerivedColumnIDs,
              columns: s.columns,
              cprColorFormatting: s.cprColorFormatting,
              benchmarkComparisons: s.benchmarkComparisons,
              cprHistoricalRange: s.cprHistoricalRange,
              breakdowns: i.breakdowns,
              expandedGroupKeys: g.expandedGroupKeys,
              filter: S(t),
              groupIDsByKey: g.groupIDsByKey,
              groupingDimension: g.groupingDimension,
              groupObjectCounts: g.groupObjectCounts,
              groupPageIndex: g.groupPageIndex,
              insights: l,
              navSection: d,
              objectType: n,
              sort: u,
              userFilter: c,
              creativeFilter: [],
            }),
          );
        },
        { name: i.id + ".makeViewSelector" },
      ),
      x = d(
        D.getStores(),
        function () {
          return I++;
        },
        { name: i.id + ".viewSpecVersionSelector" },
      ),
      $ = d(
        D.getStores(),
        function () {
          return D(_.Table);
        },
        { name: i.id + ".tableViewSpecSelector" },
      ),
      P = d(
        T.getStores(),
        function () {
          return T(_.Chart);
        },
        { name: i.id + ".chartViewSpecSelector" },
      );
    function N() {
      return r("observeRuntimeType")(
        S(_.Table),
        "AdsPETableViewSelectors.getTableFilterSpec.return",
      );
    }
    var M = {
      getVersion: x,
      tableViewSpecSelector: $,
      chartViewSpecSelector: P,
      filterSpecSelector: S,
      getTableFilterSpec: N,
      sortSpecSelector: y,
    };
    l.default = M;
  },
  98,
);
