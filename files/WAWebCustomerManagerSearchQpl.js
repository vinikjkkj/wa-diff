__d(
  "WAWebCustomerManagerSearchQpl",
  ["WAWebCustomerManagerQplAttempt", "WAWebCustomerManagerUiQplStore", "qpl"],
  function (t, n, r, o, a, i, l) {
    var e = 6e4;
    function s(t, n, a) {
      var i,
        l = n.trim();
      if (l !== t.trim()) {
        u();
        var s = o(
          "WAWebCustomerManagerQplAttempt",
        ).startCustomerManagerQplAttempt(
          r("qpl")._(450233471, "3840"),
          {
            action: l === "" ? "clear" : "apply",
            entryPoint:
              (i = o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState
                .originalEntryPoint) != null
                ? i
                : void 0,
            scope: "ui_ready",
            surface: "customer_manager_" + a,
          },
          e,
        );
        s != null &&
          ((o(
            "WAWebCustomerManagerUiQplStore",
          ).customerManagerUiQplState.search = {
            attempt: s,
            query: l,
            ready: !1,
            view: a,
          }),
          o(
            "WAWebCustomerManagerUiQplStore",
          ).notifyCustomerManagerUiQplChanged());
      }
    }
    function u() {
      o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState.search !=
        null &&
        o("WAWebCustomerManagerUiQplStore").finishCustomerManagerUiQplRecord(
          o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState.search,
          "cancelled",
        );
    }
    ((l.startCustomerManagerSearch = s), (l.cancelCustomerManagerSearch = u));
  },
  98,
);
