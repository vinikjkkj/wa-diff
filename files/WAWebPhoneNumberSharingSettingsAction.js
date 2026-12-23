__d(
  "WAWebPhoneNumberSharingSettingsAction",
  ["JSResourceForInteraction", "WAWebBackendRuntime", "WAWebPrivacyService"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = (e = r("JSResourceForInteraction"))(
        "WAWebPhoneNumberSharingSettingsAvailability",
      ).__setRef("WAWebPhoneNumberSharingSettingsAction"),
      u = e("WAWebPhoneNumberSharingSettingsUI").__setRef(
        "WAWebPhoneNumberSharingSettingsAction",
      ),
      c = e("WAWebUpdatePhoneNumberSharingSetting").__setRef(
        "WAWebPhoneNumberSharingSettingsAction",
      ),
      d = e("WAWebUpdatePhoneNumberSharingList").__setRef(
        "WAWebPhoneNumberSharingSettingsAction",
      );
    async function m() {
      return o("WAWebBackendRuntime").isWebDiBackendEnabled()
        ? o("WAWebBackendRuntime")
            .runtime(o("WAWebPrivacyService").PrivacyService)
            .isPhoneNumberSharingSettingsAvailable()
        : (await s.load()).isPhoneNumberSharingSettingsAvailable();
    }
    async function p() {
      return o("WAWebBackendRuntime").isWebDiBackendEnabled()
        ? o("WAWebBackendRuntime")
            .runtime(o("WAWebPrivacyService").PrivacyService)
            .loadPhoneNumberSharingSettings()
        : (await u.load()).loadPhoneNumberSharingSettings();
    }
    async function _() {
      return o("WAWebBackendRuntime").isWebDiBackendEnabled()
        ? o("WAWebBackendRuntime")
            .runtime(o("WAWebPrivacyService").PrivacyService)
            .readPhoneNumberSharingSettingsSnapshot()
        : (await u.load()).readPhoneNumberSharingSettingsSnapshot();
    }
    async function f(e) {
      return o("WAWebBackendRuntime").isWebDiBackendEnabled()
        ? o("WAWebBackendRuntime")
            .runtime(o("WAWebPrivacyService").PrivacyService)
            .updatePhoneNumberSharingSetting(e)
        : (await c.load()).updatePhoneNumberSharingSetting(e);
    }
    async function g(e) {
      return o("WAWebBackendRuntime").isWebDiBackendEnabled()
        ? o("WAWebBackendRuntime")
            .runtime(o("WAWebPrivacyService").PrivacyService)
            .readPhoneNumberSharingList(e)
        : (await u.load()).readPhoneNumberSharingList(e);
    }
    async function h(e, t, n) {
      return o("WAWebBackendRuntime").isWebDiBackendEnabled()
        ? o("WAWebBackendRuntime")
            .runtime(o("WAWebPrivacyService").PrivacyService)
            .updatePhoneNumberSharingList(e, t, n)
        : (await d.load()).updatePhoneNumberSharingList(e, t, n);
    }
    ((l.isPhoneNumberSharingSettingsAvailable = m),
      (l.loadPhoneNumberSharingSettings = p),
      (l.readPhoneNumberSharingSettingsSnapshot = _),
      (l.updatePhoneNumberSharingSetting = f),
      (l.readPhoneNumberSharingList = g),
      (l.updatePhoneNumberSharingList = h));
  },
  98,
);
