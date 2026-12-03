__d(
  "WAWebNewChatMetricUtils",
  [
    "WATimeUtils",
    "WAWebChatConstants",
    "WAWebChatThreadLogging",
    "WAWebMsgGetters",
    "WAWebUnifiedSession",
    "WAWebWebContactListStartNewChatWamEvent",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      var t,
        n,
        r,
        a,
        i = e.chatType,
        l = e.isSearchResult,
        s = e.metrics;
      new (o(
        "WAWebWebContactListStartNewChatWamEvent",
      ).WebContactListStartNewChatWamEvent)({
        unifiedSessionId:
          (t = o("WAWebUnifiedSession").UnifiedSessionManager.getSessionId()) !=
          null
            ? t
            : void 0,
        webContactListStartNewChatPosition:
          (n = s == null ? void 0 : s.listPosition) != null ? n : void 0,
        webContactListStartNewChatProximityRank:
          (r = s == null ? void 0 : s.proximityRank) != null ? r : void 0,
        webContactListStartNewChatRankingOutcome:
          s == null ? void 0 : s.rankingOutcome,
        webContactListStartNewChatSearch: l,
        webContactListStartNewChatTimeToTapT:
          (a = s == null ? void 0 : s.timeToTapMs) != null ? a : void 0,
        webContactListStartNewChatType: i,
      }).commit();
    }
    function s(e) {
      var t = !(
        e.msgs.some(function (e) {
          return o("WAWebMsgGetters").isRealMessage(e);
        }) ||
        e.endOfHistoryTransferType ===
          o("WAWebChatConstants").ConversationEndOfHistoryTransferModelPropType
            .INCOMPLETE
      );
      t &&
        o("WAWebChatThreadLogging").handleActivitiesForChatThreadLogging([
          {
            activityType: "viaContactlessChats",
            ts: o("WATimeUtils").unixTime(),
            chatId: e.id,
            boolValue: !0,
          },
        ]);
    }
    ((l.logContactListStartNewChatAction = e),
      (l.logInitiatedContactlessChat = s));
  },
  98,
);
