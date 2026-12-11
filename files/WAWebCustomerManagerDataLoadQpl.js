__d(
  "WAWebCustomerManagerDataLoadQpl",
  [
    "WAWebCustomerManagerFilterQplContext",
    "WAWebCustomerManagerListSettle",
    "WAWebCustomerManagerQplAttempt",
    "WAWebCustomerManagerUiQplStore",
    "qpl",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 12e4,
      s = null;
    function u(e) {
      var t;
      if (e) {
        var n = o(
          "WAWebCustomerManagerQplAttempt",
        ).captureCustomerManagerQplTimestamp();
        n != null &&
          (g("open", !0, n),
          (t = s) == null || t.attempt.point("roster_start", n));
      }
    }
    function c(e) {
      var t = s;
      if (!(t == null || !t.awaitsRoster)) {
        ((t.awaitsRoster = !1), t.attempt.point("roster_end"));
        var n = t.filterKey === b();
        (e && n && t.attempt.point("local_roster_ready"),
          e ? p(t.latestOutcome) : h(n ? "failure" : "cancelled"));
      }
    }
    var d = { onReadEnd: c, onReadStart: u };
    function m() {
      g("retry", !1);
    }
    function p(e) {
      var t = s;
      t != null &&
        ((t.latestOutcome = e),
        t.filterKey !== b()
          ? h("cancelled")
          : e != null && (!t.awaitsRoster || !y(e)) && h(e));
    }
    function _() {
      h("cancelled");
    }
    function f(e, t) {
      return (function (n) {
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.kind === "pending"
        )
          return null;
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.kind === "abandoned"
        )
          return "cancelled";
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.kind === "failed"
        )
          return "failure";
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.kind === "settled" &&
          !t
        )
          return null;
        if (
          ((typeof n == "object" && n !== null) || typeof n == "function") &&
          n.kind === "settled"
        )
          return e.error == null ? "success" : "partial";
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            n,
        );
      })(o("WAWebCustomerManagerListSettle").classifyListSettle(C(e)));
    }
    function g(t, n, a) {
      var i;
      _();
      var l = o(
        "WAWebCustomerManagerQplAttempt",
      ).startCustomerManagerQplAttempt(
        r("qpl")._(450244288, "3833"),
        {
          action: t,
          entryPoint:
            (i = o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState
              .originalEntryPoint) != null
              ? i
              : void 0,
          scope: "requested_data",
          surface: "customer_manager_list",
        },
        e,
        a,
      );
      l != null &&
        (s = {
          attempt: l,
          awaitsRoster: n,
          filterKey: b(),
          latestOutcome: null,
        });
    }
    function h(e) {
      var t = s;
      t != null && ((s = null), t.attempt.end(e));
    }
    function y(e) {
      return e === "success" || e === "partial";
    }
    function C(e) {
      return e.localPaging
        ? e
        : babelHelpers.extends({}, e, { visibleRowsAnnounced: !0 });
    }
    function b() {
      var e = o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState
        .context;
      return e == null
        ? null
        : o(
            "WAWebCustomerManagerFilterQplContext",
          ).customerManagerFilterContextKey(e);
    }
    ((l.beginCustomerManagerRosterRead = u),
      (l.endCustomerManagerRosterRead = c),
      (l.customerManagerRosterReadObserver = d),
      (l.startCustomerManagerDataLoadRetry = m),
      (l.settleCustomerManagerDataLoad = p),
      (l.cancelCustomerManagerDataLoad = _),
      (l.customerManagerDataLoadOutcome = f));
  },
  98,
);
