__d(
  "AdsReportBuilderRoutingActions",
  [
    "AdsApplicationUtils",
    "URI",
    "cr:1539728",
    "goURI",
    "isEmpty",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s;
    function u(e, t, n) {
      t !== void 0 &&
        (t !== null
          ? e.filters(t).clearEmptyFilterSet()
          : n === !0
            ? e.clearFilters()
            : e.setEmptyFilterSet(!0));
    }
    function c(e, t) {
      t !== void 0 &&
        (t !== null
          ? e.addComparisonTimeRange(t).clearEmptyComparisonTimeRange()
          : e.addComparisonTimeRange(null).setEmptyComparisonTimeRange(!0));
    }
    function d(e, t, n, r, o) {
      (t === !0 && e.clearSelectedComponentID(),
        n === !0 && e.clearSelectedMCRID(),
        r === !0 && e.clearSelectedReportID(),
        o === !0 && e.clearCheckboxColumns());
    }
    function m(t, n, o, a) {
      (n != null && t.adAccountID(n),
        o === !0 && t.clearAdAccountID(),
        (e || (e = r("isEmpty")))(a) ||
          t.on(function (e) {
            return e.businessID(r("nullthrows")(a));
          }));
    }
    function p(t, n, o, a) {
      ((e || (e = r("isEmpty")))(n) ||
        t.addSelectedComponentID(r("nullthrows")(n)),
        (e || (e = r("isEmpty")))(o) || t.addSelectedMCRID(r("nullthrows")(o)),
        (e || (e = r("isEmpty")))(a) ||
          t.addSelectedReportID(r("nullthrows")(a)));
    }
    function _(e, t, n, r) {
      (t != null && e.addLockedDimensions(t),
        n && e.addMetrics(n),
        r && e.addCheckboxMetrics(r));
    }
    function f(e, t, n, r) {
      (t && (e.addReportBuilderEventSource(t), e.setEventSource(t)),
        n && e.setCustomColumnEventSource(n),
        r && e.navState(r));
    }
    function g(e, t, n, r, o) {
      (t != null && e.setProductBreakdownSetting(t),
        n != null && e.setProductGroupBreakdownSetting(n),
        r != null && e.setCategoryBreakdownSetting(r),
        o != null && e.setBrandBreakdownSetting(o));
    }
    function h(e, t, n, r, o, a) {
      (e.setShowSettingDialog(t),
        n === !0
          ? e.setShowViewTypeDialog(n)
          : n === !1 && e.setShowViewTypeDialog(null),
        r != null && e.setAccountType(r),
        o === !0 ? e.setShowDataTable(o) : o === !1 && e.setShowDataTable(null),
        a === !0 && e.setShowCustomMetricDialog(a));
    }
    var y = n("cr:1539728");
    function C(e, t, n) {
      (t === void 0 && (t = function () {}),
        n === void 0 && (n = {}),
        o("AdsApplicationUtils").isAdsReportingPath() && b(e, t, n));
    }
    function b(e, t, n, o) {
      var a, i;
      (t === void 0 && (t = function () {}),
        n === void 0 && (n = {}),
        n.peRouterHelper && S(n.peRouterHelper));
      var l = v(e).action(t);
      o != null && l.setInteractionStartTime(o);
      var u = y.getRouteBuilder();
      if (e.accountID != null) {
        var c =
          u.getCurrentParams().act != null &&
          e.accountID !== u.getCurrentParams().act;
        c ? r("goURI")(l.getURI()) : l.navigate();
      } else
        ((a = n) == null ? void 0 : a.newWindow) === !0
          ? (s || (s = r("URI"))).goURIOnNewWindow(l.getURI())
          : ((i = n) == null ? void 0 : i.forceReload) === !0
            ? (s || (s = r("URI"))).go(l.getURI(), !0)
            : l.navigate();
    }
    function v(t) {
      var n = t.accountID,
        o = t.accountType,
        a = t.attributionWindows,
        i = t.brandBreakdownSetting,
        l = t.breakdowns,
        s = t.businessID,
        C = t.categoryBreakdownSetting,
        b = t.checkboxBreakdowns,
        v = t.checkboxMetrics,
        S = t.clearAdAccount,
        R = t.clearCheckboxColumns,
        L = t.clearLimit,
        E = t.clearSelectedComponentID,
        k = t.clearSelectedMCRID,
        I = t.clearSelectedReportID,
        T = t.clearTableParams,
        D = t.collapsedColumns,
        x = t.comparisonTimeRange,
        $ = t.customColumnEventSource,
        P = t.defaultAttributionWindows,
        N = t.eventSource,
        M = t.filterSet,
        w = t.force,
        A = t.formattingSet,
        F = t.fromNoData,
        O = t.limit,
        B = t.lockedDimensions,
        W = t.metrics,
        q = t.navState,
        U = t.productBreakdownSetting,
        V = t.productGroupBreakdownSetting,
        H = t.reportName,
        G = t.saveReport,
        z = t.selectedAdObjects,
        j = t.selectedComponentID,
        K = t.selectedMCRID,
        Q = t.selectedReportID,
        X = t.showCustomMetricDialog,
        Y = t.showDataTable,
        J = t.showEmptyFilterSetAsNoParam,
        Z = t.showSettingDialog,
        ee = t.showViewTypeDialog,
        te = t.sortSpec,
        ne = t.targetCurrency,
        re = t.timeRange,
        oe = t.viewType,
        ae = y.getRouteBuilder();
      return (
        T === !0 && ae.clearReportBuilderTableParams(),
        m(ae, n, S, s),
        d(ae, E, k, I, R),
        a && ae.addAttributionWindowsWithType(a),
        l && ae.addBreakdowns(l),
        b && ae.addCheckboxBreakdowns(b),
        u(ae, M, J),
        A != null && ae.formatting(A),
        O != null && ae.addLimit(O),
        L === !0 && ae.clearLimit(),
        _(ae, B, W, v),
        f(ae, N, $, q),
        w === !0 && ae.force(),
        re && ae.addTimeRange(re),
        c(ae, x),
        D && ae.addCollapsedColumns(D),
        oe && ae.setViewType(oe),
        p(ae, j, K, Q),
        te && ae.addSortSpec(te),
        (e || (e = r("isEmpty")))(ne) ||
          ae.setTargetCurrency(r("nullthrows")(ne)),
        P && ae.addDefaultAttributionWindows(r("nullthrows")(P)),
        h(ae, Z, ee, o, Y, X),
        H != null && ae.setReportName(H),
        G != null && ae.setSaveReport(G),
        F != null ? ae.fromNoData(F) : ae.fromNoData(null),
        (e || (e = r("isEmpty")))(z) || ae.setSelectedAdObjects(z),
        g(ae, U, V, C, i),
        ae
      );
    }
    function S(e) {
      y = e;
    }
    ((l.maybeNavigateWithParams = C),
      (l.navigateWithParams = b),
      (l.getReportBuilderRouterWithParams = v),
      (l.setRouteHelper = S));
  },
  98,
);
