__d(
  "WAWebAiResponseUserJourneyFrontendLogger",
  [
    "WAWebAiResponseUserJourneyLogger",
    "WAWebAiResponseUserJourneyMsgUtils",
    "WAWebChatThreadLogging",
    "WAWebGroupMetadataCollection",
    "WAWebLidMigrationUtils",
    "WAWebMetaAiChatActionLogger",
    "WAWebMetaAiConversationThreadId",
    "WAWebMsgCollection",
    "compactMap",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new (o(
      "WAWebAiResponseUserJourneyLogger",
    ).WAWebAiResponseUserJourneyLogger)({
      getChatType: o("WAWebMetaAiChatActionLogger")
        .resolveMetaAiChatActionChatType,
      getConversationThreadId: o("WAWebMetaAiConversationThreadId")
        .getMetaAiConversationThreadId,
      getGroupParticipantCount: s,
      getMessageByKey: u,
      getPersistedMessageByKey: c,
      hashMessageId: o("WAWebChatThreadLogging").getMessageIDHMAC,
      hashThreadId: o("WAWebChatThreadLogging").getThreadIDHMAC,
    });
    function s(e) {
      var t,
        n,
        a = r("WAWebGroupMetadataCollection").get(e);
      return Promise.resolve(
        (t = o(
          "WAWebAiResponseUserJourneyMsgUtils",
        ).resolveGroupParticipantCount(
          a == null ? void 0 : a.size,
          a == null || (n = a.participants) == null ? void 0 : n.length,
        )) != null
          ? t
          : null,
      );
    }
    async function u(e) {
      for (var t of d(e)) {
        var n = o("WAWebMsgCollection").MsgCollection.get(t);
        if (n != null) return n;
      }
      return c(e);
    }
    async function c(e) {
      var t = d(e),
        n = await o("WAWebMsgCollection").MsgCollection.getMessagesById(
          t.map(String),
        ),
        r = n.messages,
        a = async function (t) {
          var e = r.find(function (e) {
            return e.id.equals(t);
          });
          if (e != null) return { v: e };
        },
        i;
      for (var l of t) if (((i = await a(l)), i)) return i.v;
      return null;
    }
    function d(e) {
      return r("compactMap")(
        [e, o("WAWebLidMigrationUtils").getAlternateMsgKey(e)],
        function (e) {
          return e;
        },
      );
    }
    ((l.aiResponseUserJourneyFrontendLogger = e), (l.getMessageByKey = u));
  },
  98,
);
