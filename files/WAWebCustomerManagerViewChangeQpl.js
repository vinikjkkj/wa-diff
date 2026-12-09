__d(
  "WAWebCustomerManagerViewChangeQpl",
  ["WAWebCustomerManagerQplAttempt", "WAWebCustomerManagerUiQplStore", "qpl"],
  function (t, n, r, o, a, i, l) {
    var e = 9e4;
    function s(t, n) {
      var a;
      if (t !== n) {
        u();
        var i = o(
          "WAWebCustomerManagerQplAttempt",
        ).startCustomerManagerQplAttempt(
          r("qpl")._(450241299, "3825"),
          {
            action: "apply",
            entryPoint:
              (a = o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState
                .originalEntryPoint) != null
                ? a
                : void 0,
            scope: "ui_ready",
            surface: "customer_manager_" + t,
          },
          e,
        );
        i != null &&
          ((o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState.view =
            { attempt: i, ready: !1, view: n }),
          o(
            "WAWebCustomerManagerUiQplStore",
          ).notifyCustomerManagerUiQplChanged());
      }
    }
    function u() {
      o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState.view !=
        null &&
        o("WAWebCustomerManagerUiQplStore").finishCustomerManagerUiQplRecord(
          o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState.view,
          "cancelled",
        );
    }
    ((l.startCustomerManagerViewChange = s),
      (l.cancelCustomerManagerViewChange = u));
  },
  98,
);
