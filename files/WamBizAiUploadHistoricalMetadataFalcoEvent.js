__d(
  "WamBizAiUploadHistoricalMetadataFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8017"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamBizAiUploadHistoricalMetadataFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamBizAiUploadHistoricalMetadataFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamBizAiUploadHistoricalMetadataFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamBizAiUploadHistoricalMetadataFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_biz_ai_upload_historical_metadata",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
