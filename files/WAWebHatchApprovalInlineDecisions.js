__d(
  "WAWebHatchApprovalInlineDecisions",
  [
    "WAWebHatchApprovalAttention",
    "WAWebHatchApprovalBatches",
    "WAWebHatchCvmReadOnlyState",
    "WAWebHatchFrontendGating",
    "WAWebHatchLinkedStatusManager",
    "WAWebHatchTaskDetails",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Set([
      "browser_checkout",
      "delivery_checkout",
      "flight_checkout",
      "reservation_checkout",
      "shopify_checkout",
      "stripe_link_checkout",
    ]);
    function s(t) {
      return (
        !o("WAWebHatchApprovalBatches").isExclusiveHatchApproval(t) &&
        !e.has(t.payloadType) &&
        !o("WAWebHatchApprovalAttention").isHatchApprovalWarning(t) &&
        !o("WAWebHatchTaskDetails").hasHatchTaskDetails(t)
      );
    }
    function u(e, t) {
      return e.length >= 2 &&
        e.every(s) &&
        t &&
        o("WAWebHatchFrontendGating").isHatchApprovalHistoryEnabled()
        ? { count: e.length, route: "panel" }
        : {
            count: o("WAWebHatchApprovalBatches").getApprovalsToReviewNow(e)
              .length,
            route: "dialog",
          };
    }
    function c() {
      return (
        !r("WAWebHatchLinkedStatusManager").isUnlinked() &&
        !o("WAWebHatchCvmReadOnlyState").areHatchVmFeaturesHidden()
      );
    }
    ((l.isHatchApprovalInlineDecidable = s),
      (l.getHatchApprovalReviewTarget = u),
      (l.canDecideHatchApprovalsInPanel = c));
  },
  98,
);
