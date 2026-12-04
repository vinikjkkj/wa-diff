__d(
  "WamUsernameUnknownUserDisplayedFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("9150"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamUsernameUnknownUserDisplayedFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamUsernameUnknownUserDisplayedFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamUsernameUnknownUserDisplayedFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamUsernameUnknownUserDisplayedFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_username_unknown_user_displayed",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
