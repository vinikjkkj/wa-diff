__d(
  "WamGroupSuspensionAppealEventsFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8326"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamGroupSuspensionAppealEventsFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamGroupSuspensionAppealEventsFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamGroupSuspensionAppealEventsFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamGroupSuspensionAppealEventsFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_group_suspension_appeal_events",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
