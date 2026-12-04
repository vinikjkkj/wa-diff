__d(
  "WamWaFsGroupJoinRequestActionFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8185"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamWaFsGroupJoinRequestActionFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamWaFsGroupJoinRequestActionFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWaFsGroupJoinRequestActionFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWaFsGroupJoinRequestActionFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_wa_fs_group_join_request_action",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
