__d(
  "WAWebOrgAdminMemberGroups",
  [],
  function (t, n, r, o, a, i) {
    function e(e) {
      var t = new Map();
      for (var n of e)
        for (var r of (o = n.participants) != null ? o : []) {
          var o,
            a,
            i = r.lid;
          if (i != null) {
            var l = (a = t.get(i)) != null ? a : [];
            (l.includes(n) || l.push(n), t.set(i, l));
          }
        }
      return t;
    }
    function l(e, t) {
      return e.filter(function (e) {
        var n = e.participants,
          r = new Set(
            n == null
              ? void 0
              : n.map(function (e) {
                  var t = e.lid;
                  return t;
                }),
          );
        return t.some(function (e) {
          return e == null || !r.has(e);
        });
      });
    }
    ((i.getOrgAdminGroupsByMemberLID = e),
      (i.getOrgAdminGroupsSomeoneIsMissingFrom = l));
  },
  66,
);
