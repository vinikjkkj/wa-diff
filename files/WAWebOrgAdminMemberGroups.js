__d(
  "WAWebOrgAdminMemberGroups",
  ["WAWebOrgAdminGroupMembership", "WAWebOrgMemberLidEligibility"],
  function (t, n, r, o, a, i, l) {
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
    function s(e, t) {
      var n = t.map(
        o("WAWebOrgMemberLidEligibility").parseWAWebOrgMemberLidUser,
      );
      return e.filter(function (e) {
        return n.some(function (t) {
          return (
            t == null ||
            !o("WAWebOrgAdminGroupMembership").isMemberOfOrgAdminGroup(e, t)
          );
        });
      });
    }
    ((l.getOrgAdminGroupsByMemberLID = e),
      (l.getOrgAdminGroupsSomeoneIsMissingFrom = s));
  },
  98,
);
