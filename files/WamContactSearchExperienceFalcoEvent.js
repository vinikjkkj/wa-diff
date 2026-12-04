__d(
  "WamContactSearchExperienceFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("7915"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamContactSearchExperienceFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamContactSearchExperienceFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamContactSearchExperienceFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamContactSearchExperienceFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_contact_search_experience",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
