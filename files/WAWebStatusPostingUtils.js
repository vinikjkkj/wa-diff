__d(
  "WAWebStatusPostingUtils",
  ["fbt", "WAWebStatusCustomListUtils", "WAWebUserPrefsStatusType"],
  function (t, n, r, o, a, i, l, s) {
    function e(e) {
      var t,
        n = 0;
      switch (e.setting) {
        case o("WAWebUserPrefsStatusType").StatusPrivacySettingType.Contact:
          return s._(/*BTDS*/ "");
        case o("WAWebUserPrefsStatusType").StatusPrivacySettingType.AllowList:
          return (
            (n = e.allowList.length || 0),
            s._(/*BTDS*/ "", [s._plural(n, "allow-contacts")])
          );
        case o("WAWebUserPrefsStatusType").StatusPrivacySettingType.DenyList:
          return (
            (n = e.denyList.length || 0),
            s._(/*BTDS*/ "", [s._plural(n, "count")])
          );
        case o("WAWebUserPrefsStatusType").StatusPrivacySettingType.CustomList:
          return u(
            o("WAWebStatusCustomListUtils").getSelectedCustomList(
              (t = e.customLists) != null ? t : [],
            ),
          );
      }
    }
    function u(e) {
      var t = e == null ? void 0 : e.name;
      return e == null ||
        t == null ||
        t === "" ||
        o("WAWebStatusCustomListUtils").isCloseFriendsDefaultName(e)
        ? s._(/*BTDS*/ "")
        : t;
    }
    ((l.formatStatusSetting = e), (l.getCustomListDisplayName = u));
  },
  226,
);
