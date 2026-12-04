__d(
  "WamGroupHistoryReceiverUserJourneyFalcoEvent",
  ["FalcoLoggerInternal", "getFalcoLogPolicy_DO_NOT_USE", "requireDeferred"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("getFalcoLogPolicy_DO_NOT_USE")("7927"),
      u = {
        app_build: (e = r("requireDeferred"))(
          "WAWebFalcoCanonicalAppBuild",
        ).__setRef("WamGroupHistoryReceiverUserJourneyFalcoEvent"),
        device_classification: e(
          "WAWebFalcoCanonicalDeviceClassification",
        ).__setRef("WamGroupHistoryReceiverUserJourneyFalcoEvent"),
        platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamGroupHistoryReceiverUserJourneyFalcoEvent",
        ),
        webc_phone_platform: e("WAWebFalcoCanonicalPlatform").__setRef(
          "WamGroupHistoryReceiverUserJourneyFalcoEvent",
        ),
      },
      c = o("FalcoLoggerInternal").create(
        "wam_group_history_receiver_user_journey",
        s,
        u,
      ),
      d = c;
    l.default = d;
  },
  98,
);
