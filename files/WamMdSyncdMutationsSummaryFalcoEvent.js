__d(
  "WamMdSyncdMutationsSummaryFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8076"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamMdSyncdMutationsSummaryFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamMdSyncdMutationsSummaryFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMdSyncdMutationsSummaryFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMdSyncdMutationsSummaryFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_md_syncd_mutations_summary",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
