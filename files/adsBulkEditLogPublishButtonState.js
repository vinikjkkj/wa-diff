__d(
  "adsBulkEditLogPublishButtonState",
  ["AdsALCustomEvent", "FBLogger", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = e.exitAction,
        n = e.objectCount,
        a = e.publishDisabledReason;
      try {
        o("AdsALCustomEvent").AdsALCustomEventLogger.log(
          "bulk_edit_publish_button_state",
          {
            int: { "bulk_edit:object_count": String(n) },
            string: {
              "bulk_edit:exit_action": t,
              "bulk_edit:publish_disabled_reason": a,
            },
          },
        );
      } catch (e) {
        r("FBLogger")("ads")
          .catching(r("getErrorSafe")(e))
          .warn("Failed to log bulk edit publish button state");
      }
    }
    l.default = e;
  },
  98,
);
