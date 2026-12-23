__d(
  "WAWebPhoneNumberSharingSettingsAvailability",
  [
    "WAWebPhoneNumberSharingSettingsGating",
    "WAWebPhoneNumberSharingSettingsUIGating",
    "WAWebPrimaryDeviceCapabilities",
  ],
  function (t, n, r, o, a, i, l) {
    async function e() {
      var e;
      if (
        !o(
          "WAWebPhoneNumberSharingSettingsUIGating",
        ).phoneNumberSharingSettingsUIEnabled()
      )
        return !1;
      var t = await o(
        "WAWebPrimaryDeviceCapabilities",
      ).getPrimaryDeviceCapabilities();
      return (
        (t == null || (e = t.phoneNumberSharing) == null
          ? void 0
          : e.phoneSharingSupported) === !0
      );
    }
    async function s() {
      if (
        !o(
          "WAWebPhoneNumberSharingSettingsGating",
        ).phoneNumberSharingSettingsEnabled()
      )
        return !1;
      var t =
        (await e()) &&
        !o(
          "WAWebPhoneNumberSharingSettingsUIGating",
        ).phoneNumberSharingSettingsEditable();
      return !t;
    }
    ((l.isPhoneNumberSharingSettingsAvailable = e),
      (l.isPhoneNumberSharingSettingsFetchEnabled = s));
  },
  98,
);
