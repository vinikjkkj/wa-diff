__d(
  "WAWebApplyHatchPaymentPreferenceSnapshot",
  [
    "WAWebHandleHatchApproval",
    "WAWebHatchApprovalManager",
    "WAWebHatchApprovalRecordDecoder",
    "WAWebHatchGating",
    "WAWebHatchJsonReaders",
    "WAWebPrimaryFeaturesModel",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      var n;
      if (s(e)) {
        var r =
            (n = o("WAWebHatchJsonReaders").readArray(
              t,
              "pending_approvals",
            )) == null
              ? void 0
              : n.find(function (t) {
                  return (
                    o("WAWebHatchJsonReaders").readString(t, "approval_id") ===
                    e
                  );
                }),
          a =
            r != null
              ? o(
                  "WAWebHatchApprovalRecordDecoder",
                ).decodeHatchApprovalRecordEvent(r, u)
              : null;
        (a == null ? void 0 : a.record) == null ||
          a.approvalId !== e ||
          o("WAWebHandleHatchApproval").handleHatchApprovalRecord(a, c);
      }
    }
    function s(e) {
      return (
        !r("WAWebHatchApprovalManager").isSettled(e) &&
        !r("WAWebHatchApprovalManager").isDecisionTaken(e) &&
        (r("WAWebHatchApprovalManager").getApproval(e) != null ||
          r("WAWebHatchApprovalManager").isDeciding(e))
      );
    }
    function u(e) {
      return o("WAWebHatchGating").isHatchCardEnabledForPrimaryFeature(
        e,
        function (e) {
          return o("WAWebPrimaryFeaturesModel").PrimaryFeatures.hasFeature(e);
        },
      );
    }
    function c() {
      return o("WAWebHatchGating").isHatchBookingCardsEnabledForPrimaryFeature({
        primaryBookingCardsEnabled: o(
          "WAWebPrimaryFeaturesModel",
        ).PrimaryFeatures.hasFeature("ai_hatch_hitl_booking_cards_enabled"),
      });
    }
    l.applyHatchPaymentPreferenceSnapshot = e;
  },
  98,
);
