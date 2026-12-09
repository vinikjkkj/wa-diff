__d(
  "WAWebBizAiInlineFeedbackEligibility",
  [
    "WAWebDisplayType",
    "WAWebFrontendMsgGetters",
    "WAWebMsgEditCapability",
    "WAWebMsgModelUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t = o("WAWebFrontendMsgGetters").getMaybeChat(e);
      return (
        t != null &&
        o("WAWebMsgModelUtils").isLastMsg(e) &&
        o("WAWebMsgEditCapability").canShowMsgEditAction(
          e,
          o("WAWebDisplayType").DISPLAY_TYPE.CONVERSATION,
          t,
        ) &&
        o("WAWebMsgEditCapability").shouldCoachAgentEdit(e)
      );
    }
    l.isBizAiInlineFeedbackEligible = e;
  },
  98,
);
