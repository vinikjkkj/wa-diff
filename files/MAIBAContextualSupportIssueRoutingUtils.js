__d(
  "MAIBAContextualSupportIssueRoutingUtils",
  ["MAIBADoraRiskPromptUtils", "MAIBAEntrypointConstants"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "risk_disabled_new_reach_impression_opportunity_universe",
      s = "enabled",
      u = "maiba_dora_risk_payment_restriction_prompt",
      c = "bsh_dora_policy_entrypoint",
      d = "gp2_ads_unsettled_account_entrypoint";
    function m(e) {
      return (
        o("MAIBAEntrypointConstants").DORA_POLICY_INPUT_TEXT.toString() +
        " (Asset ID: " +
        e +
        ", Asset Type: AD_ACCOUNT, LBD Topic ID: " +
        o("MAIBAEntrypointConstants").DORA_POLICY_LBD_TOPIC_ID.toString() +
        ")"
      );
    }
    function p(e) {
      return (
        o("MAIBAEntrypointConstants").UNSETTLED_INPUT_TEXT.toString() +
        " (Ad Account ID: " +
        e +
        ")"
      );
    }
    function _(t, n, r) {
      return {
        adAccountID: t,
        getChatInitiationArgs: function (n) {
          return o("MAIBADoraRiskPromptUtils").getDoraRiskChatInitiationArgs(
            t,
            o("MAIBADoraRiskPromptUtils").getDoraRiskInitialUserMessage(t, r),
            n,
          );
        },
        routingExperiment: { isEnabled: n, paramName: s, universeName: e },
        treatmentExposureUniverseNames: [u],
      };
    }
    function f(t, n) {
      return {
        adAccountID: t,
        getChatInitiationArgs: function (n) {
          return {
            adAccountID: t,
            entrypointContext: {
              admin_text: o(
                "MAIBAEntrypointConstants",
              ).DORA_POLICY_ADMIN_TEXT.toString(),
              is_dora_policy_entrypoint: !0,
              prompt_id: c,
            },
            isConsentingToAdsAI: !n,
            userInput: { initialUserMessage: m(t) },
          };
        },
        routingExperiment: { isEnabled: n, paramName: s, universeName: e },
      };
    }
    function g(t, n) {
      return {
        adAccountID: t,
        getChatInitiationArgs: function (n) {
          return {
            adAccountID: t,
            entrypointContext: {
              admin_text: o(
                "MAIBAEntrypointConstants",
              ).UNSETTLED_ADMIN_TEXT.toString(),
              is_dora_entrypoint: !0,
              prompt_id: d,
            },
            isConsentingToAdsAI: !n,
            userInput: { initialUserMessage: p(t) },
          };
        },
        routingExperiment: { isEnabled: n, paramName: s, universeName: e },
      };
    }
    ((l.getDoraRiskContextualSupportIssueRouting = _),
      (l.getDoraPolicyContextualSupportIssueRouting = f),
      (l.getFailedPaymentContextualSupportIssueRouting = g));
  },
  98,
);
