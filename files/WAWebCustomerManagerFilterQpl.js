__d(
  "WAWebCustomerManagerFilterQpl",
  [
    "WAWebCustomerManagerFilterQplContext",
    "WAWebCustomerManagerQplAttempt",
    "WAWebCustomerManagerSearchUtils",
    "WAWebCustomerManagerUiQplStore",
    "qpl",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 6e4,
      s = null;
    function u() {
      var e = o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState
        .context;
      return (
        e != null &&
        (e.contactType !== "all" ||
          o("WAWebCustomerManagerSearchUtils").hasActiveFilter(e.searchOptions))
      );
    }
    function c(e, t, n, r) {
      if (
        e ===
        o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState.epoch
      ) {
        var a = o(
          "WAWebCustomerManagerQplAttempt",
        ).captureCustomerManagerQplTimestamp();
        a != null &&
          (s = {
            action: n === 0 ? "clear" : "apply",
            beforeDimension: o(
              "WAWebCustomerManagerFilterQplContext",
            ).customerManagerFilterDimensionKey(t, r),
            beforeQuery: r.searchOptions.query,
            entryPoint: o("WAWebCustomerManagerUiQplStore")
              .customerManagerUiQplState.originalEntryPoint,
            timestamp: a,
            type: t,
            view: o(
              "WAWebCustomerManagerFilterQplContext",
            ).customerManagerFilterView(r),
            wasBackgrounded: document.hidden,
          });
      }
    }
    function d(e) {
      e ===
        o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState.epoch &&
        (s = null);
    }
    function m() {
      var e = s;
      document.hidden &&
        e != null &&
        (s = babelHelpers.extends({}, e, { wasBackgrounded: !0 }));
    }
    function p(e, t) {
      if (
        e ===
        o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState.epoch
      ) {
        o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState.context =
          t;
        var n = o(
          "WAWebCustomerManagerFilterQplContext",
        ).customerManagerFilterContextKey(t);
        (h(n, t), y(n, t), C(n, t));
        var r = s;
        ((s = null), !(r == null || !g(r, t)) && f(r, n, t));
      }
    }
    function _() {
      ((s = null),
        (o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState.context =
          null));
    }
    function f(t, n, a) {
      var i,
        l = o("WAWebCustomerManagerQplAttempt").startCustomerManagerQplAttempt(
          r("qpl")._(450246103, "2556"),
          {
            action: t.action,
            entryPoint: (i = t.entryPoint) != null ? i : void 0,
            scope: "ui_ready",
            surface: "customer_manager_" + t.view,
            wasBackgrounded: t.wasBackgrounded || document.hidden,
          },
          e,
          t.timestamp,
        );
      l != null &&
        ((o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState.filter =
          {
            attempt: l,
            contextKey: n,
            query: a.searchOptions.query,
            ready: !1,
            view: t.view,
          }),
        o(
          "WAWebCustomerManagerUiQplStore",
        ).notifyCustomerManagerUiQplChanged());
    }
    function g(e, t) {
      return (
        e.view ===
          o("WAWebCustomerManagerFilterQplContext").customerManagerFilterView(
            t,
          ) &&
        e.beforeQuery === t.searchOptions.query &&
        e.beforeDimension !==
          o(
            "WAWebCustomerManagerFilterQplContext",
          ).customerManagerFilterDimensionKey(e.type, t)
      );
    }
    function h(e, t) {
      var n = o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState
        .filter;
      if (n != null) {
        var r =
          n.contextKey === e &&
          n.query === t.searchOptions.query &&
          n.view ===
            o("WAWebCustomerManagerFilterQplContext").customerManagerFilterView(
              t,
            );
        r ||
          o("WAWebCustomerManagerUiQplStore").finishCustomerManagerUiQplRecord(
            n,
            "cancelled",
          );
      }
    }
    function y(e, t) {
      var n = o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState
        .view;
      n == null ||
        n.view !==
          o("WAWebCustomerManagerFilterQplContext").customerManagerFilterView(
            t,
          ) ||
        (n.contextKey == null
          ? ((n.contextKey = e), (n.query = t.searchOptions.query))
          : (n.contextKey !== e || n.query !== t.searchOptions.query) &&
            o(
              "WAWebCustomerManagerUiQplStore",
            ).finishCustomerManagerUiQplRecord(n, "cancelled"));
    }
    function C(e, t) {
      var n = o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState
        .search;
      n != null &&
        (n.view !==
          o("WAWebCustomerManagerFilterQplContext").customerManagerFilterView(
            t,
          ) ||
        (n.contextKey != null && n.contextKey !== e)
          ? o(
              "WAWebCustomerManagerUiQplStore",
            ).finishCustomerManagerUiQplRecord(n, "cancelled")
          : (n.contextKey = e));
    }
    ((l.customerManagerUiHasFilters = u),
      (l.stageCustomerManagerFilter = c),
      (l.clearCustomerManagerStagedFilter = d),
      (l.markCustomerManagerStagedFilterBackgrounded = m),
      (l.publishCustomerManagerFilterContext = p),
      (l.resetCustomerManagerFilterQpl = _));
  },
  98,
);
