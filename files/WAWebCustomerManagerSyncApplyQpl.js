__d(
  "WAWebCustomerManagerSyncApplyQpl",
  ["WAWebCustomerManagerQplAttempt", "qpl"],
  function (t, n, r, o, a, i, l) {
    var e = 6e4;
    function s(t) {
      for (
        var n = t.appliedCount,
          a = t.endedAt,
          i = t.outcome,
          l = t.startedAt,
          s = 0;
        s < n;
        s++
      ) {
        var u;
        (u = o("WAWebCustomerManagerQplAttempt").startCustomerManagerQplAttempt(
          r("qpl")._(450234397, "3850"),
          {
            action: "apply",
            scope: "target_local_apply",
            syncDomain: "contact_manager_metadata",
          },
          e,
          l,
        )) == null || u.end(i, void 0, a);
      }
    }
    l.logCustomerManagerSyncApply = s;
  },
  98,
);
