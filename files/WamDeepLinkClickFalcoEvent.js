__d(
  "WamDeepLinkClickFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8249"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamDeepLinkClickFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamDeepLinkClickFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamDeepLinkClickFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamDeepLinkClickFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_deep_link_click", s, u),
      d = c;
    l.default = d;
  },
  98,
);
