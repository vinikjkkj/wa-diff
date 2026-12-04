__d(
  "WamAdvMetadataCreationFailureFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8204"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamAdvMetadataCreationFailureFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamAdvMetadataCreationFailureFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamAdvMetadataCreationFailureFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamAdvMetadataCreationFailureFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_adv_metadata_creation_failure",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
