__d(
  "WAWebUsernameMexNotificationHandlers",
  [
    "JSResourceForInteraction",
    "WAWebABProps",
    "WAWebLazyLoadedRetriable",
    "WAWebMexUsernameAccountSyncNotificationHandler",
    "WAWebMexUsernameUpdateNotificationHandler",
  ],
  function (t, n, r, o, a, i, l) {
    var e = r("WAWebLazyLoadedRetriable")(async function () {
        return r("JSResourceForInteraction")(
          "WAWebMexPhoneNumberSharingChangeNotificationHandler",
        )
          .__setRef("WAWebUsernameMexNotificationHandlers")
          .load();
      }, "PhoneNumberSharingChangeNotificationHandler"),
      s = {
        UsernameSetNotification: o("WAWebMexUsernameUpdateNotificationHandler")
          .mexHandleUsernameChange,
        UsernameDeleteNotification: o(
          "WAWebMexUsernameUpdateNotificationHandler",
        ).mexHandleUsernameDelete,
        UsernameUpdateNotification: o(
          "WAWebMexUsernameUpdateNotificationHandler",
        ).mexHandleUsernameChangeForSideSub,
        AccountSyncUsernameNotification: o(
          "WAWebMexUsernameAccountSyncNotificationHandler",
        ).mexHandleUsernameAccountSync,
        PhoneNumberSharingChangeNotification: async function (n, r) {
          if (
            o("WAWebABProps").getABPropConfigValue(
              "username_pn_sharing_receiver_enabled",
            )
          ) {
            var t = await e(),
              a = t.mexHandlePhoneNumberSharingChange;
            await a(r);
          }
        },
        PhoneNumberSharingChangeNotificationSideSub: async function (n, r) {
          if (
            o("WAWebABProps").getABPropConfigValue(
              "username_pn_sharing_receiver_enabled",
            )
          ) {
            var t = await e(),
              a = t.mexHandlePhoneNumberSharingChangeSideSub;
            await a(r);
          }
        },
      };
    l.default = s;
  },
  98,
);
