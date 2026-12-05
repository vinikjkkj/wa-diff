__d(
  "WAWebOmittedHistorySyncOnDemand",
  [
    "WAJids",
    "WAWebChatConstants",
    "WAWebDBMessageSerialization",
    "WAWebDBMessageUtils",
    "WAWebMsgKey",
    "WAWebMsgType",
    "WAWebOmittedConversationMetadataCapabilities",
    "WAWebOmittedConversationMetadataGating",
    "WAWebOmittedConversationMetadataIdentity",
    "WAWebOmittedConversationMetadataStore",
    "WAWebProtobufsHistorySync.pb",
    "WAWebSchemaChat",
    "WAWebSchemaMessage",
    "WAWebSchemaOmittedConversationMetadata",
    "WAWebSyncGatingUtils",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    function e() {
      return (
        o(
          "WAWebOmittedConversationMetadataGating",
        ).isOmittedConversationMetadataEnabled() && s()
      );
    }
    function s() {
      return (
        o("WAWebSyncGatingUtils").isHistorySyncOnDemandSupportedByPrimary() &&
        o(
          "WAWebOmittedConversationMetadataCapabilities",
        ).canReadOmittedMetadata()
      );
    }
    async function u(e) {
      if (!s()) return null;
      var t = await o(
          "WAWebOmittedConversationMetadataStore",
        ).getCurrentOmittedMetadataSnapshot(),
        n = await o("WAWebSchemaOmittedConversationMetadata")
          .getOmittedConversationMetadataTable()
          .get(e, !1);
      if (
        t == null ||
        (n == null ? void 0 : n.kind) !== "metadata" ||
        n.snapshotId !== t.snapshotId
      )
        return null;
      var r = o(
          "WAWebOmittedConversationMetadataIdentity",
        ).getStoredOmittedMetadataIdentity(n),
        a = await o("WAWebSchemaChat")
          .getChatTable()
          .bulkGet(
            [r.accountLid, r.historyId].filter(Boolean).map(function (e) {
              return o("WAWebWidFactory").createWid(e).toString();
            }),
          ),
        i = a.find(function (e) {
          return (
            e != null &&
            o("WAWebOmittedConversationMetadataIdentity").metadataMatchesChat(
              r,
              e,
            )
          );
        });
      return i == null ||
        i.endOfHistoryTransferType ===
          o("WAWebChatConstants").ConversationEndOfHistoryTransferModelPropType
            .COMPLETE_AND_NO_MORE_MESSAGE_REMAIN_ON_PRIMARY
        ? null
        : { chat: i, identity: r };
    }
    async function c(e, t) {
      var n,
        r = t.peerDataRequestChatId;
      if (!d(e, t) || r == null) return null;
      var a = await u(
        o(
          "WAWebOmittedConversationMetadataIdentity",
        ).parseOmittedMetadataChatJid(r),
      );
      if (a == null) return null;
      var i = a.chat,
        l = a.identity,
        s = e.conversations[0],
        c = o(
          "WAWebOmittedConversationMetadataIdentity",
        ).parseOmittedMetadataChatJid(s.id);
      if (c !== l.historyId && c !== l.accountLid) return null;
      var m =
        (n = l.accountLid) != null
          ? n
          : o("WAJids").validateLidUserJid(l.historyId);
      return s.accountLid != null &&
        o(
          "WAWebOmittedConversationMetadataIdentity",
        ).parseOmittedMetadataAccountLid(s.accountLid) !== m
        ? null
        : i;
    }
    function d(e, t) {
      return (
        t.syncType ===
          o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
            .ON_DEMAND &&
        e.syncType ===
          o("WAWebProtobufsHistorySync.pb").HistorySync$HistorySyncType
            .ON_DEMAND &&
        e.conversations.length === 1 &&
        t.peerDataRequestSessionId != null
      );
    }
    var m = 100,
      p = [
        "ciphertext",
        "debug_placeholder",
        "message_history_notice",
        "unknown",
      ];
    function _(e) {
      return f(e, o("WAWebDBMessageUtils").beginningOfChat(e));
    }
    async function f(e, t) {
      var n,
        a = await o("WAWebSchemaMessage")
          .getMessageTable()
          .between(["internalId"], t, o("WAWebDBMessageUtils").endOfChat(e), {
            limit: m,
            reverse: !1,
            shouldDecrypt: !1,
          }),
        i = a.find(g);
      if (i != null)
        return {
          id: r("WAWebMsgKey").fromString(i.id),
          timestampMs: i.t * 1e3,
        };
      var l = (n = a[a.length - 1]) == null ? void 0 : n.internalId;
      return a.length < m || l == null ? null : f(e, l + "\0");
    }
    function g(e) {
      return !(e.t > 0) || p.includes(e.type)
        ? !1
        : !o("WAWebMsgType").SYSTEM_MESSAGE_TYPES.includes(e.type) ||
            (o(
              "WAWebOmittedConversationMetadataGating",
            ).isOmittedConversationMetadataEnabled() &&
              e.rowId != null &&
              e.rowId <
                o("WAWebDBMessageSerialization").HISTORY_SYNC_ROWID_BOUNDARY);
    }
    ((l.isOmittedHistorySyncOnDemandEnabled = e),
      (l.isOmittedHistorySyncOnDemandSupported = s),
      (l.getMatchedOmittedHistoryRequest = u),
      (l.getOmittedHistorySyncChat = c),
      (l.getOmittedHistorySyncAnchor = _));
  },
  98,
);
