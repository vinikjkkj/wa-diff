__d(
  "WAWebDBUpcomingSharableEventInvite",
  [
    "WAWebDBMsgUtils",
    "WAWebDBSharableEvent",
    "WAWebMsgType",
    "WAWebSchemaSharableEventInviteMessage",
    "WAWebUpcomingSharableEventInvite",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e, t) {
      if (!o("WAWebDBSharableEvent").canUseSharableEventInviteMessageStorage())
        return !1;
      var n = await o("WAWebSchemaSharableEventInviteMessage")
        .getSharableEventInviteMessageTable()
        .startsWithAnyOf(
          ["msgKey"],
          ["true_" + e.toString() + "_", "false_" + e.toString() + "_"],
        );
      if (n.length === 0) return !1;
      var r = await o("WAWebDBMsgUtils").getMsgsByMsgKey(
        n.map(function (e) {
          return e.msgKey;
        }),
      );
      return r.some(function (e) {
        return (
          e.type === o("WAWebMsgType").MSG_TYPE.SHARABLE_EVENT_INVITE &&
          o("WAWebUpcomingSharableEventInvite").isUpcomingSharableEventInvite(
            e,
            t,
          )
        );
      });
    }
    l.hasStoredUpcomingSharableEventInvite = e;
  },
  98,
);
