__d(
  "WamWaffleLinkedProfilesCacheFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("7989"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamWaffleLinkedProfilesCacheFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamWaffleLinkedProfilesCacheFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWaffleLinkedProfilesCacheFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWaffleLinkedProfilesCacheFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_waffle_linked_profiles_cache",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
