__d(
  "WamThreadInteractionDataBizFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8281"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamThreadInteractionDataBizFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamThreadInteractionDataBizFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamThreadInteractionDataBizFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamThreadInteractionDataBizFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_thread_interaction_data_biz",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
