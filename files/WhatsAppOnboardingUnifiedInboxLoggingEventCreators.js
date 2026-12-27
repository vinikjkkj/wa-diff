__d(
  "WhatsAppOnboardingUnifiedInboxLoggingEventCreators",
  [],
  function (t, n, r, o, a, i) {
    var e = function (t) {
        var e = t.currentStepID;
        return {
          event: "FLOW_CANCEL",
          eventPayload: { currentStepID: String(e) },
          actionType: 4,
        };
      },
      l = function (t) {
        var e = t.currentStepID;
        return {
          event: "FLOW_FINISH",
          eventPayload: { finalStepID: String(e) },
          actionType: 2,
        };
      },
      s = function (t) {
        var e = t.currentStepID,
          n = t.feature;
        return {
          event: "FLOW_HIDDEN",
          eventPayload: { feature: String(n), currentStepID: String(e) },
          actionType: 467,
        };
      },
      u = function (t) {
        var e = t.feature,
          n = t.steps;
        return {
          event: "FLOW_INIT",
          eventPayload: { feature: String(e), steps: JSON.stringify(n) },
          actionType: 188,
        };
      },
      c = function (t) {
        var e = t.currentStepID,
          n = t.feature;
        return {
          event: "FLOW_SHOWN",
          eventPayload: { feature: String(n), currentStepID: String(e) },
          actionType: 1,
        };
      },
      d = function (t) {
        var e = t.currentStepID;
        return {
          event: "STEP_NEXT",
          eventPayload: { currentStepID: String(e) },
          actionType: 3922,
        };
      },
      m = function (t) {
        var e = t.currentStepID;
        return {
          event: "STEP_BACK",
          eventPayload: { currentStepID: String(e) },
          actionType: 3922,
        };
      },
      p = function (t) {
        var e = t.currentStepID,
          n = t.previousStepID;
        return {
          event: "STEP_SELECT",
          eventPayload: { previousStepID: n, currentStepID: e },
          actionType: 3922,
        };
      },
      _ = function (t) {
        var e = t.currentStepID,
          n = t.eventName;
        return {
          event: n,
          eventPayload: { currentStepID: String(e), STATUS: "success" },
        };
      },
      f = function (t) {
        var e = t.currentStepID,
          n = t.errorMessage,
          r = t.eventName;
        return {
          event: r,
          eventPayload: {
            currentStepID: String(e),
            STATUS: "error",
            ERROR: String(n),
          },
        };
      };
    ((i.createFlowCancelEventData = e),
      (i.createFlowFinishEventData = l),
      (i.createFlowHiddenEventData = s),
      (i.createFlowInitEventData = u),
      (i.createFlowShownEventData = c),
      (i.createStepNextEventData = d),
      (i.createStepBackEventData = m),
      (i.createStepSelectEventData = p),
      (i.createStepSuccessEventData = _),
      (i.createStepErrorEventData = f));
  },
  66,
);
