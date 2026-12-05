__d(
  "WhatsappFalcoNativeTestFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("7021"),
      u = {
        ab_key2: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAbKey2",
        ).__setRef("WhatsappFalcoNativeTestFalcoEvent"),
        app_build: e("WAWebFalcoCanonicalAppBuild").__setRef(
          "WhatsappFalcoNativeTestFalcoEvent",
        ),
        app_is_beta_release: e("WAWebFalcoCanonicalAppIsBetaRelease").__setRef(
          "WhatsappFalcoNativeTestFalcoEvent",
        ),
        app_version: e("WAWebFalcoCanonicalAppVersion").__setRef(
          "WhatsappFalcoNativeTestFalcoEvent",
        ),
        dedup_key: e("WAWebFalcoCanonicalDedupKey").__setRef(
          "WhatsappFalcoNativeTestFalcoEvent",
        ),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WhatsappFalcoNativeTestFalcoEvent"),
        device_name: e("WAWebFalcoCanonicalDeviceName").__setRef(
          "WhatsappFalcoNativeTestFalcoEvent",
        ),
        mem_class: e("WAWebFalcoCanonicalMemClass").__setRef(
          "WhatsappFalcoNativeTestFalcoEvent",
        ),
        oc_version: e("WAWebFalcoCanonicalOcVersion").__setRef(
          "WhatsappFalcoNativeTestFalcoEvent",
        ),
        os_version: e("WAWebFalcoCanonicalOsVersion").__setRef(
          "WhatsappFalcoNativeTestFalcoEvent",
        ),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WhatsappFalcoNativeTestFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WhatsappFalcoNativeTestFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create("whatsapp_falco_native_test", s, u),
      d = c;
    l.default = d;
  },
  98,
);
