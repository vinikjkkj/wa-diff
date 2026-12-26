__d(
  "WAWebOrgAdminViewerRosterEntry",
  [
    "WAWebOrgAdminDirectoryMemberDisplay",
    "WAWebUserPrefsMeUser",
    "WAWebUserUtils",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t,
        n =
          (t = o("WAWebUserPrefsMeUser").getMaybeMePnUser()) == null
            ? void 0
            : t.user;
      if (n == null) return e;
      var r = o("WAWebUserUtils").getMeLidUserOrThrow().user,
        a = e.filter(function (e) {
          var t = e.memberLID,
            a = e.phoneNumber;
          return (
            t === r ||
            o(
              "WAWebOrgAdminDirectoryMemberDisplay",
            ).normalizeOrgAdminPhoneSearchValue(a != null ? a : "") === n
          );
        });
      return a.length !== 1 || a[0].memberLID != null
        ? e
        : e.map(function (e) {
            return e === a[0]
              ? babelHelpers.extends({}, e, { memberLID: r })
              : e;
          });
    }
    l.linkOrgAdminViewerRosterEntry = e;
  },
  98,
);
