__d(
  "WamMdGroupParticipantMissAckFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("7954"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamMdGroupParticipantMissAckFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamMdGroupParticipantMissAckFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMdGroupParticipantMissAckFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMdGroupParticipantMissAckFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_md_group_participant_miss_ack",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
