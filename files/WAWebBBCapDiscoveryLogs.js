__d(
  "WAWebBBCapDiscoveryLogs",
  ["WAWebBBLoggerTypes", "WAWebBBUserJourneyLog"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      o("WAWebBBUserJourneyLog").logBusinessBroadcastUserJourney({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.VIEW,
        entryPoint: o("WAWebBBLoggerTypes").ENTRY_POINT.BB_TOOLS_PAGE,
        stickyEntryPoint: !1,
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BUSINESS_HOME_PAGE,
        userActionTarget: c(e),
      });
    }
    function s(e) {
      o("WAWebBBUserJourneyLog").logBusinessBroadcastUserJourney({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.CLICK,
        entryPoint: o("WAWebBBLoggerTypes").ENTRY_POINT.BB_TOOLS_PAGE,
        entryPointDetails: c(e),
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BUSINESS_HOME_PAGE,
        userActionTarget: c(e),
      });
    }
    function u(e) {
      o("WAWebBBUserJourneyLog").logBusinessBroadcastUserJourney({
        action: o("WAWebBBLoggerTypes").SMB_USER_ACTION_TYPE_ENUM.DISMISS,
        entryPoint: o("WAWebBBLoggerTypes").ENTRY_POINT.BB_TOOLS_PAGE,
        stickyEntryPoint: !1,
        surface: o("WAWebBBLoggerTypes").SURFACE_TYPE.BUSINESS_HOME_PAGE,
        userActionTarget: c(e),
      });
    }
    function c(e) {
      return e === "banner"
        ? o("WAWebBBLoggerTypes").UserActionTarget.CAP_DISCOVERY_BANNER
        : e === "dialog"
          ? o("WAWebBBLoggerTypes").UserActionTarget.CAP_DISCOVERY_DIALOG
          : (function () {
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  e,
              );
            })();
    }
    ((l.logCapDiscoveryViewed = e),
      (l.logCapDiscoveryClicked = s),
      (l.logCapDiscoveryDismissed = u));
  },
  98,
);
