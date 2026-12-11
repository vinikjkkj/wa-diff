__d(
  "WAWebCustomerManagerListChangeOperation",
  [
    "WAWebCustomerManagerListChangeOperationId",
    "WAWebCustomerManagerSMBUserJourneyLogger",
    "WAWebCustomerManagerWamLogging",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.affectedCustomerCount,
        n = e.attribution,
        r =
          n === void 0
            ? o(
                "WAWebCustomerManagerWamLogging",
              ).captureCustomerManagerJourneyAttribution()
            : n,
        a = e.membershipOperation,
        i = e.source;
      if (t <= 0) return null;
      var l = {
        affected_customer_count: t,
        membership_operation: a,
        operation_id: o(
          "WAWebCustomerManagerListChangeOperationId",
        ).nextListChangeOperationId(),
        operation_source: i,
      };
      o(
        "WAWebCustomerManagerSMBUserJourneyLogger",
      ).CustomerManagerUserJourneyLogger.listChange(l, r);
      var s = !1;
      return {
        settle: function (t) {
          var e = t.actionStatus,
            n = t.error,
            a = t.failureCount,
            i = t.successCount;
          if (!s) {
            s = !0;
            var u = m(n);
            o(
              "WAWebCustomerManagerSMBUserJourneyLogger",
            ).CustomerManagerUserJourneyLogger.listChangeResult(
              babelHelpers.extends(
                {},
                l,
                { action_status: e != null ? e : d(i, a) },
                u != null ? { error_category: u } : {},
                { failure_count: a, success_count: i },
              ),
              r,
            );
          }
        },
      };
    }
    function s(e, t) {
      return babelHelpers.extends({}, e, {
        onMembershipCommit: function (n) {
          return u(n, t);
        },
      });
    }
    function u(t, n) {
      var r = t.addedListCount,
        o = t.affectedModelCount,
        a = t.outcome,
        i = t.removedListCount,
        l = e({
          affectedCustomerCount: o,
          membershipOperation: c({ addedListCount: r, removedListCount: i }),
          source: n,
        });
      l != null &&
        a.then(function (e) {
          return e === "written"
            ? l.settle({ failureCount: 0, successCount: o })
            : e === "failed"
              ? l.settle({ failureCount: o, successCount: 0 })
              : e === "partly_written"
                ? l.settle({
                    actionStatus: "partial_success",
                    failureCount: o,
                    successCount: 0,
                  })
                : (function () {
                    throw Error(
                      "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                        e,
                    );
                  })();
        });
    }
    function c(e) {
      var t = e.addedListCount,
        n = e.removedListCount;
      return t > 0 ? (n > 0 ? "add_and_remove" : "add") : "remove";
    }
    function d(e, t) {
      return t === 0 ? "success" : e === 0 ? "failure" : "partial_success";
    }
    function m(e) {
      return e instanceof Error ? e.name : null;
    }
    ((l.beginCustomerManagerListChange = e),
      (l.withCustomerManagerListChangeLogging = s));
  },
  98,
);
