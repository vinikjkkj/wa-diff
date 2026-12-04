__d(
  "WamWaffleAclinkLinkedEventFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("8095"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamWaffleAclinkLinkedEventFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamWaffleAclinkLinkedEventFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWaffleAclinkLinkedEventFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamWaffleAclinkLinkedEventFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_waffle_aclink_linked_event",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
