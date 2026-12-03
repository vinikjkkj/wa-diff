__d(
  "WAWebVoipAddCallLogMsgToChat",
  [
    "WAWebFindChatAction",
    "WAWebHandleSingleMsgWorkerCompatible",
    "WAWebMsgCollection",
    "WAWebSendMsgChatAction",
    "WAWebVoipCallLogMessageTarget",
    "WAWebVoipEnsureCallLogChatRow",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e, t, n) {
      var r = await o("WAWebFindChatAction").findOrCreateLatestChat(
          e,
          "voipCallLog",
          {
            buildFirstIncomingMsg: function (n) {
              return o("WAWebVoipCallLogMessageTarget").withCallLogChatId(t, n);
            },
          },
        ),
        a = r.chat,
        i = await o("WAWebVoipEnsureCallLogChatRow").ensureCallLogChatRow(
          a,
          o("WAWebVoipCallLogMessageTarget").withCallLogChatId(t, a.id),
        ),
        l = o("WAWebMsgCollection").MsgCollection.add(
          babelHelpers.extends({}, i),
        )[0];
      if (l) {
        var s = async function (t) {
          return (
            await o("WAWebHandleSingleMsgWorkerCompatible").handleSingleMsg({
              chatId: a.id,
              newMsg: i,
              handleSingleMsgOrigin: "voipNotification",
              messageOverwriteOption: n,
            }),
            { msg: t }
          );
        };
        return o("WAWebSendMsgChatAction").addMsgToChat(a, s(l));
      }
      return Promise.resolve(null);
    }
    l.addVoipCallLogMsgToChat = e;
  },
  98,
);
