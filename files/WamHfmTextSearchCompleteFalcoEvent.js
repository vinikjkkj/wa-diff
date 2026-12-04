__d(
  "WamHfmTextSearchCompleteFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8226"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamHfmTextSearchCompleteFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamHfmTextSearchCompleteFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamHfmTextSearchCompleteFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamHfmTextSearchCompleteFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_hfm_text_search_complete", s, u),
      d = c;
    l.default = d;
  },
  98,
);
