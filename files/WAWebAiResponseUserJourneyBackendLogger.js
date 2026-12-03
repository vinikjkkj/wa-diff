__d(
  "WAWebAiResponseUserJourneyBackendLogger",
  [
    "WALogger",
    "WAWebAddonQueryUtils",
    "WAWebAiResponseUserJourneyLogger",
    "WAWebAiResponseUserJourneyMsgUtils",
    "WAWebChatThreadLogging",
    "WAWebMetaAiConversationThreadId",
    "WAWebSchemaGroupMetadata",
    "WAWebSchemaParticipant",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = new (o(
        "WAWebAiResponseUserJourneyLogger",
      ).WAWebAiResponseUserJourneyLogger)({
        getChatType: o("WAWebMetaAiConversationThreadId")
          .resolveMetaAiConversationChatType,
        getConversationThreadId: o("WAWebMetaAiConversationThreadId")
          .getMetaAiConversationThreadId,
        getGroupParticipantCount: u,
        getMessageByKey: d,
        getPersistedMessageByKey: d,
        hashMessageId: o("WAWebChatThreadLogging").getMessageIDHMAC,
        hashThreadId: o("WAWebChatThreadLogging").getThreadIDHMAC,
      });
    async function u(e) {
      var t,
        n,
        r = await Promise.all([
          o("WAWebSchemaGroupMetadata")
            .getGroupMetadataTable()
            .get(e.toString())
            .catch(c),
          o("WAWebSchemaParticipant")
            .getParticipantTable()
            .get(e.toString())
            .catch(c),
        ]),
        a = r[0],
        i = r[1];
      return (t = o(
        "WAWebAiResponseUserJourneyMsgUtils",
      ).resolveGroupParticipantCount(
        a == null ? void 0 : a.size,
        i == null || (n = i.participants) == null ? void 0 : n.length,
      )) != null
        ? t
        : null;
    }
    function c(t) {
      return (
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[ai response user journey] failed to read group size: ",
                "",
              ])),
            r("getErrorSafe")(t).name,
          )
          .sendLogs("ai-response-user-journey-group-size-failed"),
        null
      );
    }
    async function d(e) {
      var t,
        n = await o("WAWebAddonQueryUtils").getParentMsgsByMsgKey([e]);
      return (t = n.get(e.toString())) != null ? t : null;
    }
    l.aiResponseUserJourneyBackendLogger = s;
  },
  98,
);
