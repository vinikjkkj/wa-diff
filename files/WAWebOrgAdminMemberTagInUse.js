__d(
  "WAWebOrgAdminMemberTagInUse",
  ["WAWebOrgAdminMemberTagOptions"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t = e.directory,
        n = e.listIncomplete,
        r = e.memberTagName,
        o = e.memberTagOptions,
        a = e.roster;
      return (
        n ||
        r != null ||
        (o != null ? o : []).length > 0 ||
        t.some(u) ||
        a.some(u)
      );
    }
    function s(e, t) {
      return (
        (e == null ? void 0 : e.secondaryMemberTagName) != null ||
        t.some(function (e) {
          var t = e.secondaryMemberTag;
          return t != null;
        })
      );
    }
    function u(e) {
      var t = e.memberTag;
      return (
        t != null &&
        o("WAWebOrgAdminMemberTagOptions").normalizeMemberTagOption(t) !== ""
      );
    }
    ((l.isOrgAdminMemberTagInUse = e),
      (l.isOrgAdminSecondaryMemberTagInUse = s),
      (l.hasOrgAdminMemberTag = u));
  },
  98,
);
