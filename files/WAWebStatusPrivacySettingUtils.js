__d(
  "WAWebStatusPrivacySettingUtils",
  [
    "fbt",
    "WALogger",
    "WAWebStatusCustomListUtils",
    "WAWebStatusPrivacySettingAction",
    "WAWebUserPrefsStatusType",
    "WDSToastImperativeHost",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e, u;
    async function c(t, n, a, i) {
      try {
        (await o("WAWebStatusPrivacySettingAction").setStatusPrivacyContact(),
          t(
            babelHelpers.extends(
              {
                setting: o("WAWebUserPrefsStatusType").StatusPrivacySettingType
                  .Contact,
                allowList: n,
                denyList: a,
              },
              i != null ? { customLists: i } : {},
            ),
          ));
      } catch (t) {
        (o("WALogger")
          .ERROR(
            e || (e = babelHelpers.taggedTemplateLiteralLoose(["error: ", ""])),
            String(r("getErrorSafe")(t).stack),
          )
          .sendLogs(
            "PrivacySettingsStatusPostDrawer:failed to set privacy settings",
          ),
          o("WDSToastImperativeHost").showWDSToast({
            testid: "toast-body",
            align: "start",
            type: "error",
            message: s._(/*BTDS*/ ""),
          }));
      }
    }
    function d(e, t, n, a, i) {
      if (a == null) {
        o("WAWebStatusPrivacySettingAction")
          .getStatusPrivacySetting()
          .then(e)
          .catch(function (e) {
            o("WALogger")
              .ERROR(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "status close friends refresh failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("status-close-friends-refresh-failed");
          });
        return;
      }
      e({
        setting: o("WAWebUserPrefsStatusType").StatusPrivacySettingType
          .CustomList,
        allowList: t,
        denyList: n,
        customLists: o(
          "WAWebStatusCustomListUtils",
        ).updateStatusCloseFriendsList(a, i),
      });
    }
    ((l.handleContactClick = c), (l.handleCloseFriendsConfirm = d));
  },
  226,
);
