__d(
  "WamCompanionEmailInviteActionFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("9229"),
      s = {
        device_classification: r("requireDeferred")(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamCompanionEmailInviteActionFalcoEvent"),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "WamCompanionEmailInviteActionFalcoEvent",
        ),
        webc_phone_platform: r("requireDeferred")(
          "WAWebFalcoCanonicalPlatform",
        ).__setRef("WamCompanionEmailInviteActionFalcoEvent"),
      },
      u = o("FalcoLoggerInternal").create(
        "wam_companion_email_invite_action",
        e,
        s,
      ),
      c = u;
    l.default = c;
  },
  98,
);
