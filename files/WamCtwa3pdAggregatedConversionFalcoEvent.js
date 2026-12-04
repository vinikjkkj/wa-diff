__d(
  "WamCtwa3pdAggregatedConversionFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("9165"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamCtwa3pdAggregatedConversionFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamCtwa3pdAggregatedConversionFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamCtwa3pdAggregatedConversionFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamCtwa3pdAggregatedConversionFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_ctwa_3pd_aggregated_conversion",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
