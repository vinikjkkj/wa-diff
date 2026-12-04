__d(
  "WamMdSyncdKeyShareRequestsFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8045"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamMdSyncdKeyShareRequestsFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamMdSyncdKeyShareRequestsFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMdSyncdKeyShareRequestsFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMdSyncdKeyShareRequestsFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_md_syncd_key_share_requests",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
