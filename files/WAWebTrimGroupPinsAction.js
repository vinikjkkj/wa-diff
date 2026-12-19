__d(
  "WAWebTrimGroupPinsAction",
  [
    "WAWebPinInChatCollection",
    "WAWebPinMsgConstants",
    "WAWebPinMsgGatingUtils",
    "WAWebUnpinPinsOverLimitJob",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      if (o("WAWebPinMsgGatingUtils").shouldTrimGroupPinsOnChatOpen(e)) {
        var t = await o("WAWebUnpinPinsOverLimitJob").unpinPinsOverLimit(e),
          n = new Map(
            t.map(function (e) {
              return [e.parentMsgKey, e];
            }),
          );
        o("WAWebPinInChatCollection")
          .PinInChatCollection.byChatId(o("WAWebWidFactory").asChatWid(e))
          .forEach(function (e) {
            var t = n.get(e.parentMsgKey.toString());
            t != null &&
              e.msgKey.toString() === t.msgKey &&
              e.senderTimestampMs === t.senderTimestampMs &&
              (e.pinType = o("WAWebPinMsgConstants").PIN_STATE.UNPIN);
          });
      }
    }
    l.trimGroupPinsOverLimit = e;
  },
  98,
);
