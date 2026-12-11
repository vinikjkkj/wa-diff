__d(
  "WAWebPrivacyAccountSyncNotification",
  [
    "WAWebBackendEventBus",
    "WAWebUpdateAllPrivacySettings",
    "WAWebUserPrefsGeneral",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      var t = await o(
        "WAWebUpdateAllPrivacySettings",
      ).forceUpdateAllPrivacySettings(e);
      o("WAWebBackendEventBus").BackendEventBus.triggerAccountSyncForPrivacy(
        babelHelpers.extends({}, t, {
          privacySettings: o("WAWebUserPrefsGeneral").getUserPrivacySettings(),
        }),
      );
    }
    l.handlePrivacyAccountSync = e;
  },
  98,
);
