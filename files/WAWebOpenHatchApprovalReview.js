__d(
  "WAWebOpenHatchApprovalReview",
  [
    "WAWebAdaptiveLayoutGatingUtils",
    "WAWebDrawerManager",
    "WAWebHatchApprovalHistoryOpen",
    "WAWebHatchApprovalInlineDecisions",
    "WAWebHatchApprovalReviewDialogLoadable",
    "WAWebHatchFailedFieldCheck",
    "WAWebInfoFlowLoadable",
    "WAWebInfoFlowStep",
    "WAWebKeyboardTabUtils",
    "WDSDialogBridge",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react"));
    function u(e) {
      var t = o(
          "WAWebHatchApprovalInlineDecisions",
        ).getHatchApprovalReviewTarget(
          o("WAWebHatchFailedFieldCheck").getHatchApprovalsAsShown(),
          o(
            "WAWebHatchApprovalInlineDecisions",
          ).canDecideHatchApprovalsInPanel(),
        ),
        n = t.route;
      if (n === "panel") {
        c(e);
        return;
      }
      o("WDSDialogBridge").openWDSDialog(
        s.jsx(
          o("WAWebHatchApprovalReviewDialogLoadable")
            .WAWebHatchApprovalReviewDialogLoadable,
          { onClose: o("WDSDialogBridge").closeWDSDialog },
        ),
      );
    }
    function c(e) {
      (o(
        "WAWebHatchApprovalHistoryOpen",
      ).markHatchApprovalHistoryOpenFromChat(),
        o("WAWebDrawerManager").DrawerManager.openDrawerRight(
          o("WAWebAdaptiveLayoutGatingUtils").shouldUseDrawerDescriptor()
            ? {
                descriptorType: "info_flow",
                chat: e,
                initialStep: o("WAWebInfoFlowStep").InfoFlowStep.ContactInfo,
                initialSubStep:
                  o("WAWebInfoFlowStep").InfoFlowStep.HatchApprovalHistory,
              }
            : s.jsx(o("WAWebInfoFlowLoadable").InfoFlowLoadable, {
                chat: e,
                initialStep: o("WAWebInfoFlowStep").InfoFlowStep.ContactInfo,
                initialSubStep:
                  o("WAWebInfoFlowStep").InfoFlowStep.HatchApprovalHistory,
                onEnd: o("WAWebDrawerManager").closeDrawerRight,
              }),
          { focusType: o("WAWebKeyboardTabUtils").FocusType.TABBABLE },
        ));
    }
    l.openHatchApprovalReview = u;
  },
  98,
);
