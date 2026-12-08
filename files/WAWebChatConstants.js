__d(
  "WAWebChatConstants",
  ["$InternalEnum"],
  function (t, n, r, o, a, i) {
    var e = n("$InternalEnum")({
      COMPLETE_BUT_MORE_MESSAGES_REMAIN_ON_PRIMARY: 0,
      COMPLETE_AND_NO_MORE_MESSAGE_REMAIN_ON_PRIMARY: 1,
      INCOMPLETE: 2,
      NOT_INCLUDED_IN_HIST_SYNC: 3,
      COMPLETE_ON_DEMAND_SYNC_BUT_MORE_MSG_REMAIN_ON_PRIMARY: 4,
      COMPLETE_ON_DEMAND_SYNC_WITH_MORE_MSG_ON_PRIMARY_BUT_NO_ACCESS: 5,
      PAUSED_BY_ACP2: 6,
    });
    function l(t) {
      var n = Number(t);
      return (
        n === e.COMPLETE_AND_NO_MORE_MESSAGE_REMAIN_ON_PRIMARY ||
        n === e.PAUSED_BY_ACP2
      );
    }
    var s = 300 * 1e3;
    ((i.ConversationEndOfHistoryTransferModelPropType = e),
      (i.hasStoppedHistorySync = l),
      (i.FTS_TTL = s));
  },
  66,
);
