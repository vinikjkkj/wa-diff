__d(
  "GroupMembershipFormUserJourneyFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("getFalcoLogPolicy_DO_NOT_USE")("9945"),
      s = {
        app_build: r("requireDeferred")("WAWebFalcoCanonicalAppBuild").__setRef(
          "GroupMembershipFormUserJourneyFalcoEvent",
        ),
        platform: r("requireDeferred")("WAWebFalcoCanonicalPlatform").__setRef(
          "GroupMembershipFormUserJourneyFalcoEvent",
        ),
      },
      u = o("FalcoLoggerInternal").create(
        "group_membership_form_user_journey",
        e,
        s,
      ),
      c = u;
    l.default = c;
  },
  98,
);
