__d(
  "WAWebStatusPrivacySettingAction",
  [
    "WAWebStatusCustomListUtils",
    "WAWebStatusSetAndSyncPrivacy",
    "WAWebUserPrefsStatus",
    "WAWebUserPrefsStatusType",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    async function e() {
      return o("WAWebUserPrefsStatus").getStatusPrivacySettingConfig();
    }
    async function s(e) {
      return o("WAWebStatusSetAndSyncPrivacy").setAndSyncStatusPrivacy({
        setting: o("WAWebUserPrefsStatusType").StatusPrivacySettingType
          .AllowList,
        list: e,
      });
    }
    async function u(e) {
      return o("WAWebStatusSetAndSyncPrivacy").setAndSyncStatusPrivacy({
        setting: o("WAWebUserPrefsStatusType").StatusPrivacySettingType
          .DenyList,
        list: e,
      });
    }
    async function c() {
      return o("WAWebStatusSetAndSyncPrivacy").setAndSyncStatusPrivacy({
        setting: o("WAWebUserPrefsStatusType").StatusPrivacySettingType.Contact,
        list: [],
      });
    }
    async function d(e) {
      var t = await o("WAWebUserPrefsStatus").getStatusCustomLists();
      if (t == null)
        throw r("err")(
          "setStatusPrivacyCloseFriends: lists not received from phone",
        );
      if (!o("WAWebStatusCustomListUtils").hasCloseFriendsList(t))
        throw r("err")(
          "setStatusPrivacyCloseFriends: no close friends list on phone",
        );
      var n = o("WAWebStatusCustomListUtils").updateStatusCloseFriendsList(
        t,
        e,
      );
      return (
        await o("WAWebStatusSetAndSyncPrivacy").setAndSyncStatusPrivacy({
          setting: o("WAWebUserPrefsStatusType").StatusPrivacySettingType
            .CustomList,
          list: [],
          customLists: n,
        }),
        n
      );
    }
    ((l.getStatusPrivacySetting = e),
      (l.setStatusPrivacyAllowList = s),
      (l.setStatusPrivacyDenyList = u),
      (l.setStatusPrivacyContact = c),
      (l.setStatusPrivacyCloseFriends = d));
  },
  98,
);
