__d(
  "WAWebCustomerManagerVisibilityQpl",
  [
    "WAWebContactManagerHiddenError",
    "WAWebCustomerManagerQplAttempt",
    "WAWebCustomerManagerUiQplStore",
    "qpl",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 6e4,
      s = new Set();
    function u(t, n) {
      var a;
      if (t == null || s.has(t)) return null;
      var i = n ? "hide" : "unhide",
        l = o("WAWebCustomerManagerQplAttempt").startCustomerManagerQplAttempt(
          r("qpl")._(450242965, "3844"),
          {
            action: i,
            entryPoint:
              (a = o("WAWebCustomerManagerUiQplStore").customerManagerUiQplState
                .originalEntryPoint) != null
                ? a
                : void 0,
            receiptGrain: "logical_customer",
            requestedCount: 1,
            scope: "local_commit",
            surface: "customer_manager_list",
            visibilityOperation: i,
          },
          e,
        );
      return l == null
        ? null
        : (s.add(t),
          {
            confirm: function () {
              (s.delete(t),
                l.end("success", void 0, void 0, void 0, {
                  confirmedCount: 1,
                }));
            },
            fail: function (n) {
              (s.delete(t),
                l.end(
                  n instanceof
                    o("WAWebContactManagerHiddenError")
                      .ContactManagerHiddenError &&
                    n.reason === "metadata_table_unavailable"
                    ? "blocked"
                    : "failure",
                  void 0,
                  void 0,
                  void 0,
                  { confirmedCount: 0 },
                ));
            },
          });
    }
    l.startCustomerManagerVisibilitySave = u;
  },
  98,
);
