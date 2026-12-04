__d(
  "WamMmDisclosureStateFsEventFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8314"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamMmDisclosureStateFsEventFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamMmDisclosureStateFsEventFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMmDisclosureStateFsEventFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMmDisclosureStateFsEventFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_mm_disclosure_state_fs_event",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
