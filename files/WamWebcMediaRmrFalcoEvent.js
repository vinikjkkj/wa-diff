__d(
  "WamWebcMediaRmrFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("8273"),
      s = {
        device_classification: r("requireDeferred")(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamWebcMediaRmrFalcoEvent"),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWebcMediaRmrFalcoEvent",
        ),
        webc_phone_platform: r("requireDeferred")(
          "WAWebFalcoCanonicalPlatform",
        ).__setRef("WamWebcMediaRmrFalcoEvent"),
      },
      u = o("FalcoLoggerInternal").create("wam_webc_media_rmr", e, s),
      c = u;
    l.default = c;
  },
  98,
);
