__d(
  "CampaignPlannerV2AgentGoalQuestionLogging",
  ["AdsInterfacesLogger"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, o) {
      var a = (function (e) {
          if (
            ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.type === "impression"
          )
            return ["planner_agent_feedback_impression", null];
          if (
            ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.type === "answer" &&
            "value" in e
          ) {
            var t = e.value;
            return ["planner_agent_feedback_answer", t];
          }
          if (
            ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.type === "reason" &&
            "value" in e
          ) {
            var n = e.value;
            return ["planner_agent_feedback_reason", n];
          }
          if (
            ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.type === "time_saved" &&
            "value" in e
          ) {
            var r = e.value;
            return ["planner_agent_feedback_time_saved", r];
          }
          if (
            ((typeof e == "object" && e !== null) || typeof e == "function") &&
            e.type === "dismiss"
          )
            return ["planner_agent_feedback_dismiss", null];
          throw Error(
            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
              e,
          );
        })(n),
        i = a[0],
        l = a[1];
      r("AdsInterfacesLogger").log({
        data: {
          business_id_explicit: t,
          event_source: e.outcome,
          rf_action_value: l,
          rf_campaign_id: e.buildID,
          rf_plan_id: e.planID,
          rf_session_id: e.conversationID,
          source: o,
        },
        eventCategory: "planner",
        eventName: i,
      });
    }
    l.logAgentGoalQuestionEvent = e;
  },
  98,
);
