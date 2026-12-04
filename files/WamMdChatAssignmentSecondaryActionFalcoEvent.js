__d(
  "WamMdChatAssignmentSecondaryActionFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8029"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamMdChatAssignmentSecondaryActionFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamMdChatAssignmentSecondaryActionFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMdChatAssignmentSecondaryActionFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMdChatAssignmentSecondaryActionFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_md_chat_assignment_secondary_action",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
