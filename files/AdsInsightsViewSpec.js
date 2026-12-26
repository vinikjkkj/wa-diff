__d(
  "AdsInsightsViewSpec",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = (function () {
      function e(e) {
        ((this.comparisonTimeRange = e.comparisonTimeRange),
          (this.benchmarkDerivedColumnIDs = e.benchmarkDerivedColumnIDs),
          (this.breakdowns = e.breakdowns),
          (this.columns = e.columns),
          (this.filter = e.filter),
          (this.expandedGroupKeys = e.expandedGroupKeys),
          (this.groupIDsByKey = e.groupIDsByKey),
          (this.groupingDimension = e.groupingDimension),
          (this.groupObjectCounts = e.groupObjectCounts),
          (this.groupPageIndex = e.groupPageIndex),
          (this.creativeFilter = e.creativeFilter),
          (this.insights = e.insights),
          (this.objectType = e.objectType),
          (this.navSection = e.navSection),
          (this.sort = e.sort),
          (this.timeRange = e.timeRange),
          (this.userFilter = e.userFilter),
          (this.attributionWindows = e.attributionWindows),
          (this.compareAttributionWindowsColumnIDs =
            e.compareAttributionWindowsColumnIDs),
          (this.viewHasAttributionSupportingColumn =
            e.viewHasAttributionSupportingColumn),
          (this.benchmarkComparisons = e.benchmarkComparisons),
          (this.cprHistoricalRange = e.cprHistoricalRange),
          (this.cprColorFormatting = e.cprColorFormatting),
          (this.prioritizedHighlightIDs = e.prioritizedHighlightIDs),
          (this.prioritizedCollapsedKeys = e.prioritizedCollapsedKeys),
          (this.monitorFlaggedIDs = e.monitorFlaggedIDs));
      }
      e.create = function (n) {
        return new e(n);
      };
      var t = e.prototype;
      return (
        (t.getConfig = function () {
          return {
            attributionWindows: this.attributionWindows,
            benchmarkComparisons: this.benchmarkComparisons,
            benchmarkDerivedColumnIDs: this.benchmarkDerivedColumnIDs,
            breakdowns: this.breakdowns,
            columns: this.columns,
            compareAttributionWindowsColumnIDs:
              this.compareAttributionWindowsColumnIDs,
            comparisonTimeRange: this.comparisonTimeRange,
            cprColorFormatting: this.cprColorFormatting,
            cprHistoricalRange: this.cprHistoricalRange,
            creativeFilter: this.creativeFilter,
            expandedGroupKeys: this.expandedGroupKeys,
            filter: this.filter,
            groupIDsByKey: this.groupIDsByKey,
            groupingDimension: this.groupingDimension,
            groupObjectCounts: this.groupObjectCounts,
            groupPageIndex: this.groupPageIndex,
            insights: this.insights,
            navSection: this.navSection,
            objectType: this.objectType,
            monitorFlaggedIDs: this.monitorFlaggedIDs,
            prioritizedCollapsedKeys: this.prioritizedCollapsedKeys,
            prioritizedHighlightIDs: this.prioritizedHighlightIDs,
            sort: this.sort,
            timeRange: this.timeRange,
            userFilter: this.userFilter,
            viewHasAttributionSupportingColumn:
              this.viewHasAttributionSupportingColumn,
          };
        }),
        (t.set = function (n) {
          return e.create(babelHelpers.extends({}, this.getConfig(), n));
        }),
        e
      );
    })();
    i.default = e;
  },
  66,
);
