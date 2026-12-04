__d(
  "WamCtwa3pdMessageAnalyticsFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8382"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamCtwa3pdMessageAnalyticsFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamCtwa3pdMessageAnalyticsFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamCtwa3pdMessageAnalyticsFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamCtwa3pdMessageAnalyticsFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_ctwa_3pd_message_analytics",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
