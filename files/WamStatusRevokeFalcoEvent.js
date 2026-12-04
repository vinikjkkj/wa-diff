__d(
  "WamStatusRevokeFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8211"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamStatusRevokeFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamStatusRevokeFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamStatusRevokeFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamStatusRevokeFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_status_revoke", s, u),
      d = c;
    l.default = d;
  },
  98,
);
