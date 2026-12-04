__d(
  "WamMmSignalSharingVerificationFsEventFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8291"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamMmSignalSharingVerificationFsEventFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamMmSignalSharingVerificationFsEventFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMmSignalSharingVerificationFsEventFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMmSignalSharingVerificationFsEventFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_mm_signal_sharing_verification_fs_event",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
