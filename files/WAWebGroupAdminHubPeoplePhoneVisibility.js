__d(
  "WAWebGroupAdminHubPeoplePhoneVisibility",
  [
    "WAWebABProps",
    "WAWebApiContact",
    "WAWebLearnedPnState",
    "WAWebLidMigrationUtils",
    "WAWebUsernameGatingUtils",
    "WAWebUsernameTypes",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n) {
      return { mappingVersion: n, phoneNumber: s(e, t) };
    }
    function s(e, t) {
      var n;
      if (!e.isRegularUser()) return null;
      if (!e.isLid()) return e;
      var r = t.phoneNumber;
      if (
        r == null ||
        t.learnedPnState === o("WAWebLearnedPnState").LearnedPnState.Hidden
      )
        return null;
      var a = o("WAWebLidMigrationUtils").toUserLid(e);
      return a == null ||
        ((n = o("WAWebApiContact").getPnIfLidIsLatestMapping(a)) == null
          ? void 0
          : n.equals(r)) !== !0
        ? null
        : t.isPnSharedWithMe
          ? r
          : u(t.username)
            ? null
            : r;
    }
    function u(e) {
      return (
        (o("WAWebUsernameTypes").isPresentUsername(e) &&
          o("WAWebABProps").getABPropConfigValue(
            "username_pn_sharing_receiver_enabled",
          )) ||
        o("WAWebUsernameGatingUtils").usernameDisplayedEnabled()
      );
    }
    ((l.getPeopleVisiblePhoneSnapshot = e), (l.getPeopleVisiblePhone = s));
  },
  98,
);
