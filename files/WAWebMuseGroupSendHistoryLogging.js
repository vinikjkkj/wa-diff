__d(
  "WAWebMuseGroupSendHistoryLogging",
  [
    "WAWebGroupAgentProfileRouting",
    "WAWebHatchUserJourneyWamEvent",
    "WAWebUnifiedSession",
    "WAWebWamEnumHatchActionType",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t) {
      var n;
      o("WAWebGroupAgentProfileRouting").isViewerOwnLiveMuseAgent(e) &&
        new (o("WAWebHatchUserJourneyWamEvent").HatchUserJourneyWamEvent)({
          hatchActionType: o("WAWebWamEnumHatchActionType").HATCH_ACTION_TYPE
            .MUSE_GROUP_SEND_HISTORY_TAP,
          hatchSurface: t,
          unifiedSessionId:
            (n = o(
              "WAWebUnifiedSession",
            ).UnifiedSessionManager.getSessionId()) != null
              ? n
              : void 0,
        }).commit();
    }
    l.maybeLogMuseGroupSendHistoryTap = e;
  },
  98,
);
