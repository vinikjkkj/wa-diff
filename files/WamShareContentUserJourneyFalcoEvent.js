__d(
  "WamShareContentUserJourneyFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8091"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamShareContentUserJourneyFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamShareContentUserJourneyFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamShareContentUserJourneyFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamShareContentUserJourneyFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_share_content_user_journey",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
