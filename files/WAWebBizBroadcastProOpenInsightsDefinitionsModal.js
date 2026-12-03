__d(
  "WAWebBizBroadcastProOpenInsightsDefinitionsModal",
  [
    "WAWebBizBroadcastProInsightsDefinitionsModalLoadable",
    "WAWebBusinessBroadcastUserJourneyLogger",
    "WAWebModalManager",
    "WDSDialogBridge",
    "react",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = e || (e = o("react"));
    function u(e) {
      (o(
        "WAWebBusinessBroadcastUserJourneyLogger",
      ).BusinessBroadcastUserJourneyLogger.performanceExplainedClicked(e),
        o("WAWebModalManager").closeModalManager(),
        o("WDSDialogBridge").openWDSDialog(
          s.jsx(
            o("WAWebBizBroadcastProInsightsDefinitionsModalLoadable")
              .WAWebBizBroadcastProInsightsDefinitionsModalLoadable,
            { onClose: o("WDSDialogBridge").closeWDSDialog },
          ),
        ));
    }
    l.openBizBroadcastProInsightsDefinitionsModal = u;
  },
  98,
);
