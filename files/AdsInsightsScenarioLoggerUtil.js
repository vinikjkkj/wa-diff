__d(
  "AdsInsightsScenarioLoggerUtil",
  ["AdsActionCategories", "AdsEditorSelectedIDsSelector", "observeRuntimeType"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      if (
        (r("observeRuntimeType")(
          e,
          "AdsInsightsScenarioLoggerUtil.maybeDispatchSuccessOrErrorAction.events",
        ),
        r("observeRuntimeType")(
          t,
          "AdsInsightsScenarioLoggerUtil.maybeDispatchSuccessOrErrorAction.prevState",
        ),
        r("observeRuntimeType")(
          n,
          "AdsInsightsScenarioLoggerUtil.maybeDispatchSuccessOrErrorAction.nextState",
        ),
        !(t && t.ready === n.ready))
      )
        if (n.error === !0) {
          e.errorEvent.dispatch({
            category: r("AdsActionCategories").STATE_CHANGE,
          });
          return;
        } else
          n.ready &&
            e.successEvent.dispatch({
              category: r("AdsActionCategories").STATE_CHANGE,
            });
    }
    function s(e) {
      r("observeRuntimeType")(
        e,
        "AdsInsightsScenarioLoggerUtil._countObjects.level",
      );
      var t = 0,
        n = o("AdsEditorSelectedIDsSelector").AdsEditorSelectedIDsSelector(e);
      for (var a of n) t++;
      return r("observeRuntimeType")(
        t,
        "AdsInsightsScenarioLoggerUtil._countObjects.return",
      );
    }
    l.maybeDispatchSuccessOrErrorAction = e;
  },
  98,
);
