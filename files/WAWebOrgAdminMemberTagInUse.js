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
        t.some(s) ||
        a.some(s)
      );
    }
    function s(e) {
      var t = e.memberTag;
      return (
        t != null &&
        o("WAWebOrgAdminMemberTagOptions").normalizeMemberTagOption(t) !== ""
      );
    }
    ((l.isOrgAdminMemberTagInUse = e), (l.hasOrgAdminMemberTag = s));
  },
  98,
);
