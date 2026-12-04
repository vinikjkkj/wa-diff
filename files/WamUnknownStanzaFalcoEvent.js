__d(
  "WamUnknownStanzaFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8255"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamUnknownStanzaFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamUnknownStanzaFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamUnknownStanzaFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamUnknownStanzaFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("wam_unknown_stanza", s, u),
      d = c;
    l.default = d;
  },
  98,
);
