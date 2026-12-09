__d(
  "WAWebOmittedHistorySyncOnDemand",
  [
    "WAJids",
    "WAWebBackendApi",
    "WAWebChatConstants",
    "WAWebDBMessageUtils",
    "WAWebDBStoreMsgsUtils",
    "WAWebHistorySyncClearGuard",
    "WAWebLimitSharingGatingUtils",
    "WAWebLimitSharingModelUtils",
    "WAWebLimitSharingProtoUtils",
    "WAWebModelStorageUtils",
    "WAWebMsgKey",
    "WAWebMsgType",
    "WAWebOmittedConversationMetadataCapabilities",
    "WAWebOmittedConversationMetadataGating",
    "WAWebOmittedConversationMetadataIdentity",
    "WAWebOmittedConversationMetadataStore",
    "WAWebOmittedHistoryReplaySlots",
    "WAWebProtobufsHistorySync.pb",
    "WAWebSchemaChat",
    "WAWebSchemaMessage",
    "WAWebSchemaOmittedConversationMetadata",
    "WAWebSchemaOmittedConversationMetadataSnapshot",
    "WAWebSyncGatingUtils",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    var e = {
      findBoundedCallSlots: o("WAWebOmittedHistoryReplaySlots")
        .findBoundedCallSlots,
      getOmittedHistoryReplaySlot: o("WAWebOmittedHistoryReplaySlots")
        .getOmittedHistoryReplaySlot,
    };
    function s() {
      return (
        o(
          "WAWebOmittedConversationMetadataGating",
        ).isOmittedConversationMetadataEnabled() && u()
      );
    }
    function u() {
      return (
        o("WAWebSyncGatingUtils").isHistorySyncOnDemandSupportedByPrimary() &&
        o(
          "WAWebOmittedConversationMetadataCapabilities",
        ).canReadOmittedMetadata()
      );
    }
    async function c(e) {
      if (!u()) return null;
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
      return i == null ? null : { chat: i, identity: r };
    }
    async function d(e, t) {
      var n,
        r = t.peerDataRequestChatId;
      if (!p(e, t) || r == null) return null;
      var a = await c(
        o(
          "WAWebOmittedConversationMetadataIdentity",
        ).parseOmittedMetadataChatJid(r),
      );
      if (a == null) return null;
      var i = a.chat,
        l = a.identity,
        s = e.conversations[0],
        u = o(
          "WAWebOmittedConversationMetadataIdentity",
        ).parseOmittedMetadataChatJid(s.id);
      if (u !== l.historyId && u !== l.accountLid) return null;
      var d =
        (n = l.accountLid) != null
          ? n
          : o("WAJids").validateLidUserJid(l.historyId);
      return s.accountLid != null &&
        o(
          "WAWebOmittedConversationMetadataIdentity",
        ).parseOmittedMetadataAccountLid(s.accountLid) !== d
        ? null
        : i;
    }
    async function m(e, t, n) {
      var r = t.peerDataRequestChatId;
      if (
        r == null ||
        n.endOfHistoryTransferType !==
          o("WAWebProtobufsHistorySync.pb")
            .Conversation$EndOfHistoryTransferType
            .COMPLETE_AND_NO_MORE_MESSAGE_REMAIN_ON_PRIMARY
      )
        return "not-withheld";
      var a = o("WAWebWidFactory").createWid(e.id),
        i = o(
          "WAWebLimitSharingProtoUtils",
        ).getAcp2SettingFromProtocolHistorySyncConversation(n);
      if (
        i == null ||
        !o("WAWebLimitSharingGatingUtils").isAcp2EnabledForWid(a) ||
        o("WAWebLimitSharingProtoUtils").isImplausiblyFutureAcp2Setting(i)
      )
        return "not-withheld";
      var l = o(
        "WAWebOmittedConversationMetadataIdentity",
      ).parseOmittedMetadataChatJid(r);
      return o("WAWebLimitSharingProtoUtils").enqueueAcp2Update(
        e.id,
        async function () {
          var t = await o(
            "WAWebOmittedConversationMetadataStore",
          ).getCurrentOmittedMetadataSnapshot();
          if (t == null) return "cancelled";
          var n = await o("WAWebModelStorageUtils")
            .getStorage()
            .lock(
              [].concat(
                o("WAWebOmittedConversationMetadataStore")
                  .OMITTED_METADATA_TABLES,
                ["chat"],
              ),
              async function () {
                var n,
                  r,
                  a,
                  s,
                  u,
                  c = await o("WAWebSchemaChat").getChatTable().get(e.id, !1),
                  d = await o("WAWebSchemaOmittedConversationMetadataSnapshot")
                    .getOmittedConversationMetadataSnapshotTable()
                    .get(
                      o("WAWebOmittedConversationMetadataStore")
                        .ACTIVE_OMITTED_METADATA_SNAPSHOT,
                      !1,
                    ),
                  m = await o("WAWebSchemaOmittedConversationMetadata")
                    .getOmittedConversationMetadataTable()
                    .get(l, !1);
                if (
                  c == null ||
                  o("WAWebChatConstants").hasStoppedHistorySync(
                    c.endOfHistoryTransferType,
                  ) ||
                  o("WAWebHistorySyncClearGuard").isLocalHistoryClearPending(
                    e.id,
                  ) ||
                  ((n = c.accountLid) != null ? n : null) !==
                    ((r = e.accountLid) != null ? r : null) ||
                  (d == null ? void 0 : d.snapshotId) !== t.snapshotId ||
                  (m == null ? void 0 : m.kind) !== "metadata" ||
                  m.snapshotId !== t.snapshotId ||
                  !o(
                    "WAWebOmittedConversationMetadataIdentity",
                  ).metadataMatchesChat(
                    o(
                      "WAWebOmittedConversationMetadataIdentity",
                    ).getStoredOmittedMetadataIdentity(m),
                    c,
                  )
                )
                  return !1;
                var p =
                    Number((a = i.settingTimestamp) != null ? a : 0) >
                      ((s =
                        (u = c.acp2Setting) == null
                          ? void 0
                          : u.groupOffObservedAtMs) != null
                        ? s
                        : 0) &&
                    o("WAWebLimitSharingProtoUtils").isApplicableAcp2Setting(
                      i,
                      c,
                    ),
                  _ = p ? i : c.acp2Setting;
                return (_ == null ? void 0 : _.enabled) !== !0
                  ? null
                  : (await o("WAWebSchemaChat")
                      .getChatTable()
                      .merge(e.id, {
                        acp2Setting: _,
                        endOfHistoryTransferType:
                          o("WAWebChatConstants")
                            .ConversationEndOfHistoryTransferModelPropType
                            .PAUSED_BY_ACP2,
                      }),
                    { acp2Setting: _, adoptsSetting: p });
              },
              "applyOmittedHistoryAcp2Pause",
            );
          return n === !1
            ? "cancelled"
            : (n == null ||
                (n.adoptsSetting &&
                  o("WAWebLimitSharingModelUtils").noteDatedAcp2Write(a),
                await o("WAWebBackendApi").frontendSendAndReceive(
                  "chatCollectionAdd",
                  {
                    things: [
                      {
                        id: a,
                        acp2Setting: n.acp2Setting,
                        endOfHistoryTransferType:
                          o("WAWebChatConstants")
                            .ConversationEndOfHistoryTransferModelPropType
                            .PAUSED_BY_ACP2,
                      },
                    ],
                    options: { merge: !0, add: !1 },
                  },
                )),
              "withheld");
        },
      );
    }
    function p(e, t) {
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
    var _ = 100,
      f = [
        "ciphertext",
        "debug_placeholder",
        "message_history_notice",
        "unknown",
      ];
    function g(e) {
      return h(e, o("WAWebDBMessageUtils").beginningOfChat(e));
    }
    async function h(e, t) {
      var n,
        a = await o("WAWebSchemaMessage")
          .getMessageTable()
          .between(["internalId"], t, o("WAWebDBMessageUtils").endOfChat(e), {
            limit: _,
            reverse: !1,
            shouldDecrypt: !1,
          }),
        i = a.find(y);
      if (i != null)
        return {
          id: r("WAWebMsgKey").fromString(i.id),
          timestampMs: i.t * 1e3,
        };
      var l = (n = a[a.length - 1]) == null ? void 0 : n.internalId;
      return a.length < _ || l == null ? null : h(e, l + "\0");
    }
    function y(e) {
      return !(e.t > 0) || f.includes(e.type)
        ? !1
        : !o("WAWebMsgType").SYSTEM_MESSAGE_TYPES.includes(e.type) ||
            (o(
              "WAWebOmittedConversationMetadataGating",
            ).isOmittedConversationMetadataEnabled() &&
              o("WAWebDBStoreMsgsUtils").hasHistoryRowId(e.rowId) &&
              (e.type !== o("WAWebMsgType").MSG_TYPE.CALL_LOG ||
                o("WAWebDBStoreMsgsUtils").hasPhoneHistoryCallPosition(e)));
    }
    ((l.omittedHistoryReplay = e),
      (l.isOmittedHistorySyncOnDemandEnabled = s),
      (l.isOmittedHistorySyncOnDemandSupported = u),
      (l.getMatchedOmittedHistoryRequest = c),
      (l.getOmittedHistorySyncChat = d),
      (l.applyOmittedHistoryAcp2Pause = m),
      (l.getOmittedHistorySyncAnchor = g));
  },
  98,
);
