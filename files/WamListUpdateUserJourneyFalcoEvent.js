__d(
  "WamListUpdateUserJourneyFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8299"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamListUpdateUserJourneyFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamListUpdateUserJourneyFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamListUpdateUserJourneyFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamListUpdateUserJourneyFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_list_update_user_journey", s, u),
      d = c;
    l.default = d;
  },
  98,
);
