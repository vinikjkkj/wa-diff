__d(
  "isMAIBACompactBoostProgressEnabled",
  [
    "MAIBABoostV2OnlineShadowEligibility",
    "isMAIBALWIR23CopilotConversation",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      return r("isMAIBALWIR23CopilotConversation")(t, e)
        ? !0
        : o("MAIBABoostV2OnlineShadowEligibility").isMBSR23BoostConversation(
            t,
            e,
          ) && r("qex")._("2522") === !0;
    }
    l.default = e;
  },
  98,
);
