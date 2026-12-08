__d(
  "WAWebGroupAdminHubJoinRequestsCounts",
  ["WAWebLidMigrationUtils"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = new Set();
      return (
        e.forEach(function (e) {
          var n = e.requests;
          n.forEach(function (e) {
            var n,
              r = e.id;
            t.add(
              ((n = o("WAWebLidMigrationUtils").toUserLid(r)) != null
                ? n
                : r
              ).toString(),
            );
          });
        }),
        t.size
      );
    }
    l.countJoinRequestPeople = e;
  },
  98,
);
