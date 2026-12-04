__d(
  "WamNewsletterEnforcementEventsFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("7902"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamNewsletterEnforcementEventsFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamNewsletterEnforcementEventsFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamNewsletterEnforcementEventsFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamNewsletterEnforcementEventsFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_newsletter_enforcement_events",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
