__d(
  "AdsEventsManagerGiveFeedbackContext",
  [
    "AdsEventsManagerGiveFeedbackCategory",
    "AdsEventsManagerGiveFeedbackCurrentState",
    "AdsEventsManagerGiveFeedbackSentiment",
    "emptyFunction",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react")),
      u = s.createContext({
        businessRole: null,
        categories: new Set(),
        category: r("AdsEventsManagerGiveFeedbackCategory").UNSELECTED,
        currentState: r("AdsEventsManagerGiveFeedbackCurrentState").NOT_SHOWN,
        entryPoint: null,
        errorCode: null,
        feedbackSource: "DEFAULT",
        freeformFeedback: "",
        isCAPISetup: null,
        partnerFlowStep: null,
        partnerName: null,
        pixelSetupStatus: "HAS_BROWSER_EVENTS",
        sentiment: o("AdsEventsManagerGiveFeedbackSentiment")
          .AdsEventsManagerGiveFeedbackSentiment.UNSELECTED,
        setCategories: r("emptyFunction"),
        setCategory: r("emptyFunction"),
        setCurrentState: r("emptyFunction"),
        setFreeformFeedback: r("emptyFunction"),
        setSentiment: r("emptyFunction"),
        signalSourceID: null,
        suggestionIDs: null,
        useCase: "OTHER",
        userFlowStep: null,
      }),
      c = u;
    l.default = c;
  },
  98,
);
