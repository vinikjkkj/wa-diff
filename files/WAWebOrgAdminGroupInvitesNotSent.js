__d(
  "WAWebOrgAdminGroupInvitesNotSent",
  [],
  function (t, n, r, o, a, i) {
    function e(e, t) {
      return e.flatMap(function (e) {
        var n = t.get(e.gid);
        return n == null || n.length === 0 ? [] : [{ group: e, people: n }];
      });
    }
    function l(e) {
      return e.reduce(function (e, t) {
        var n = t.people;
        return e + n.length;
      }, 0);
    }
    ((i.getGroupInvitesNotSent = e), (i.countInvitesNotSent = l));
  },
  66,
);
