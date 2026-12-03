__d(
  "WAWebStatusPrivacySettingUtils",
  [
    "fbt",
    "WALogger",
    "WAWebStatusCustomListUtils",
    "WAWebStatusPrivacySettingAction",
    "WAWebToast.react",
    "WAWebToastManager",
    "WAWebUserPrefsStatusType",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c,
      d = c || (c = o("react"));
    async function m(t, n, a, i) {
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
          o("WAWebToastManager").ToastManager.open(
            d.jsx(o("WAWebToast.react").Toast, { msg: s._(/*BTDS*/ "") }),
          ));
      }
    }
    function p(e, t, n, a, i) {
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
    ((l.handleContactClick = m), (l.handleCloseFriendsConfirm = p));
  },
  226,
);
