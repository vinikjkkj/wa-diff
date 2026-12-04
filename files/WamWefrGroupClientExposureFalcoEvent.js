__d(
  "WamWefrGroupClientExposureFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("7949"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamWefrGroupClientExposureFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamWefrGroupClientExposureFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWefrGroupClientExposureFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWefrGroupClientExposureFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_wefr_group_client_exposure",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
