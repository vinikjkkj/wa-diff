__d(
  "WAWebGroupAdminPendingRequests",
  [],
  function (t, n, r, o, a, i) {
    function e(e) {
      var t = [];
      return (
        e.forEach(function (e) {
          var n = e.groupMetadata;
          if (!(n == null || n.isSuspendedOrTerminated())) {
            var r = n.membershipApprovalRequests.toArray();
            r.length > 0 && t.push({ chat: e, requests: r });
          }
        }),
        t
      );
    }
    i.getPendingRequestGroups = e;
  },
  66,
);
