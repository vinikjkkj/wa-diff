__d(
  "BusinessReauthSupportMessageLogging",
  ["cr:18904"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t;
      return (t =
        n("cr:18904") == null
          ? void 0
          : n("cr:18904").getBusinessReauthSupportJourneyForConversation(e)) !=
        null
        ? t
        : null;
    }
    function s(e, t, r, o) {
      var a = !1,
        i = !1,
        l = function () {
          return {
            attempt_id: typeof t == "function" ? t() : t,
            handover_id: r,
            result: o,
          };
        };
      return {
        onAccepted: function () {
          var r = typeof t == "function" ? t() : t;
          e == null ||
            r == null ||
            a ||
            i ||
            ((a = !0),
            n("cr:18904") == null ||
              n("cr:18904").logBusinessReauthSupportEvent(
                e,
                "human_message_sent",
                l(),
              ));
        },
        onFailed: function () {
          e == null ||
            a ||
            i ||
            ((i = !0),
            n("cr:18904") == null ||
              n("cr:18904").logBusinessReauthSupportEvent(
                e,
                "human_message_failed",
                l(),
              ));
        },
      };
    }
    ((l.getBusinessReauthSupportJourneyForConversation = e),
      (l.createBusinessReauthSupportMessageLogging = s));
  },
  98,
);
