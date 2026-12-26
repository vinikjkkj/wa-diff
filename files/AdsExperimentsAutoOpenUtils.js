__d(
  "AdsExperimentsAutoOpenUtils",
  [
    "AdsExperimentsIntegrationTypeEnum",
    "AdsInterfacesRouter",
    "ExecutionEnvironment",
    "URI",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s;
    function u() {
      if ((e || (e = r("ExecutionEnvironment"))).canUseDOM) {
        var t = new (s || (s = r("URI")))(window.location.href);
        return t.getQueryData().bot_response_id;
      }
      return null;
    }
    function c() {
      var t,
        n = {};
      return (
        (e || (e = r("ExecutionEnvironment"))).canUseDOM &&
          (n = new (s || (s = r("URI")))(window.location.href).getQueryData()),
        {
          usecase: n.ab_test_usecase,
          testAction: n.ab_test_action,
          channel: (t = n.channel) != null ? t : "",
        }
      );
    }
    function d() {
      var e = c(),
        t = e.testAction,
        n = e.usecase;
      switch (t) {
        case "curated_reports_placement_integration":
          return {
            integrationType: r("AdsExperimentsIntegrationTypeEnum")
              .CURATED_REPORTS_PLACEMENT,
            shouldAutoOpenModal: !0,
            prefilledUsecase: "PLACEMENT_VARIABLE",
            testAction: t,
          };
        case "am_open":
          return {
            shouldAutoOpenModal: !0,
            prefilledUsecase: n,
            testAction: t,
          };
        case "duplication_dialog_open":
          return {
            prefilledUsecase: null,
            shouldAutoOpenModal: !1,
            shouldAutoOpenDuplicationDialog: !0,
            testAction: t,
          };
        case "compare_attribution_settings_open":
          break;
      }
      return { shouldAutoOpenModal: !1, prefilledUsecase: n, testAction: t };
    }
    function m() {
      if ((e || (e = r("ExecutionEnvironment"))).canUseDOM) {
        var t = new (s || (s = r("URI")))(window.location.href),
          n = t.getQueryData();
        n.ab_test_action != null &&
          (p(t, "ab_test_action"),
          n.ab_test_usecase != null && p(t, "ab_test_usecase"),
          n.channel != null && p(t, "channel"),
          window.history.pushState(null, "", t.toString()));
      }
    }
    function p(e, t) {
      var n;
      (e.removeQueryData(t),
        r("AdsInterfacesRouter")
          .get()
          .updateParams(((n = {}), (n[t] = null), n)));
    }
    ((l.getMaybeExtractMAIBABotResponseId = u),
      (l.getAdsExperimentsAutoOpenCreationModalParams = d),
      (l.adsExperimentsRemoveAutoOpenParam = m));
  },
  98,
);
