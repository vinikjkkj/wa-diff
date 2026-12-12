__d(
  "WAWebCustomerManagerListLoadJourney",
  ["WAWebCustomerManagerSMBUserJourneyLogger", "WAWebCustomerManagerVisit"],
  function (t, n, r, o, a, i, l) {
    var e = null;
    function s(e, t) {
      t === void 0 && (t = !1);
      var n = h();
      b(n, "superseded");
      var r = {
        id: n.nextId,
        pageNumber: e,
        status: "pending",
        visit: n.visit,
      };
      ((n.nextId += 1), (n.current = r));
      var a = n.retryOf,
        i = y(n, e, t);
      return (
        (n.nextType = "refresh"),
        (n.retryOf = null),
        o(
          "WAWebCustomerManagerSMBUserJourneyLogger",
        ).CustomerManagerUserJourneyLogger.listLoadStart(
          i === "retry"
            ? babelHelpers.extends(
                { load_attempt_id: r.id, load_type: "retry" },
                a != null ? { retry_of_attempt_id: a } : {},
              )
            : { load_attempt_id: r.id, load_type: i },
          e,
        ),
        r
      );
    }
    function u(e, t) {
      if (C(e)) {
        var n = h();
        if (t == null) {
          ((e.status = "success"),
            (n.failedAttemptId = null),
            o(
              "WAWebCustomerManagerSMBUserJourneyLogger",
            ).CustomerManagerUserJourneyLogger.listLoadResult(
              { action_status: "success", load_attempt_id: e.id },
              e.pageNumber,
            ));
          return;
        }
        ((e.status = "failure"),
          (n.failedAttemptId = e.id),
          o(
            "WAWebCustomerManagerSMBUserJourneyLogger",
          ).CustomerManagerUserJourneyLogger.listLoadResult(
            {
              action_status: "failure",
              error_category: t,
              load_attempt_id: e.id,
            },
            e.pageNumber,
          ));
      }
    }
    function c(e) {
      C(e) && (e.status = "cancelled");
    }
    function d(t) {
      var n = e;
      n != null && C(t) && b(n, "superseded");
    }
    function m() {
      var t = e;
      t != null &&
        t.visit ===
          o("WAWebCustomerManagerVisit").getCustomerManagerVisitCount() &&
        b(t, "exit");
    }
    function p() {
      return h().failedAttemptId;
    }
    function _() {
      var e = p(),
        t = h();
      e == null ||
        t.viewedRetryIds.has(e) ||
        (t.viewedRetryIds.add(e),
        o(
          "WAWebCustomerManagerSMBUserJourneyLogger",
        ).CustomerManagerUserJourneyLogger.viewListLoadRetry(e));
    }
    function f() {
      var e = h().failedAttemptId;
      e != null &&
        (_(),
        o(
          "WAWebCustomerManagerSMBUserJourneyLogger",
        ).CustomerManagerUserJourneyLogger.clickListLoadRetry(e),
        g());
    }
    function g() {
      var e = h();
      e.failedAttemptId != null &&
        ((e.nextType = "retry"), (e.retryOf = e.failedAttemptId));
    }
    function h() {
      var t = o("WAWebCustomerManagerVisit").getCustomerManagerVisitCount();
      return (
        (e == null || e.visit !== t) &&
          (e = {
            current: null,
            failedAttemptId: null,
            nextId: 1,
            nextType: "initial",
            pagedLoadType: "initial",
            retryOf: null,
            viewedRetryIds: new Set(),
            visit: t,
          }),
        e
      );
    }
    function y(e, t, n) {
      var r = e.nextType;
      return r === "retry"
        ? "retry"
        : !n && t != null && t > 1
          ? e.pagedLoadType
          : ((e.pagedLoadType = r), r);
    }
    function C(t) {
      return (
        t.status === "pending" &&
        e != null &&
        e.current === t &&
        t.visit ===
          o("WAWebCustomerManagerVisit").getCustomerManagerVisitCount()
      );
    }
    function b(e, t) {
      var n = e.current;
      n == null ||
        n.status !== "pending" ||
        ((n.status = "cancelled"),
        o(
          "WAWebCustomerManagerSMBUserJourneyLogger",
        ).CustomerManagerUserJourneyLogger.listLoadResult(
          {
            action_status: "cancelled",
            cancellation_reason: t,
            load_attempt_id: n.id,
          },
          n.pageNumber,
        ));
    }
    ((l.beginListLoad = s),
      (l.settleListLoad = u),
      (l.abandonListLoad = c),
      (l.cancelSupersededListLoad = d),
      (l.cancelListLoadOnExit = m),
      (l.getFailedListLoadAttemptId = p),
      (l.viewFailedListLoadRetry = _),
      (l.clickListLoadRetry = f),
      (l.prepareListLoadRetry = g));
  },
  98,
);
