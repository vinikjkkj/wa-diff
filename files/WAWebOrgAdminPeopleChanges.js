__d(
  "WAWebOrgAdminPeopleChanges",
  [],
  function (t, n, r, o, a, i) {
    var e = new Set();
    function l(t) {
      e.forEach(function (e) {
        return e(t);
      });
    }
    function s(t) {
      return (
        e.add(t),
        function () {
          e.delete(t);
        }
      );
    }
    ((i.publishOrgAdminPeopleChange = l),
      (i.subscribeToOrgAdminPeopleChanges = s));
  },
  66,
);
