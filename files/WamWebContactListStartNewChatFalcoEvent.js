__d(
  "WamWebContactListStartNewChatFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("8037"),
      s = {
        device_classification: r("requireDeferred")(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamWebContactListStartNewChatFalcoEvent"),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWebContactListStartNewChatFalcoEvent",
        ),
        webc_phone_platform: r("requireDeferred")(
          "WAWebFalcoCanonicalPlatform",
        ).__setRef("WamWebContactListStartNewChatFalcoEvent"),
      },
      u = o("FalcoLoggerInternal").create(
        "wam_web_contact_list_start_new_chat",
        e,
        s,
      ),
      c = u;
    l.default = c;
  },
  98,
);
