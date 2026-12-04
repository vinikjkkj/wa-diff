__d(
  "WamMessageContextMenuActionsFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8251"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamMessageContextMenuActionsFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamMessageContextMenuActionsFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMessageContextMenuActionsFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamMessageContextMenuActionsFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_message_context_menu_actions",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
