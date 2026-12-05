__d(
  "WAWebOmittedHistoryCleanup",
  [
    "WAJids",
    "WAWebChatConstants",
    "WAWebOmittedConversationMetadataCapabilities",
    "WAWebSchemaChat",
    "WAWebSchemaOmittedConversationMetadata",
    "WAWebSchemaOmittedConversationMetadataSnapshot",
    "WAWebWidFactory",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    function e() {
      return o(
        "WAWebOmittedConversationMetadataCapabilities",
      ).canReadOmittedMetadata()
        ? [
            "omitted-conversation-metadata-snapshot",
            "omitted-conversation-metadata",
          ]
        : [];
    }
    async function s(e) {
      if (
        !(
          e == null ||
          !o(
            "WAWebOmittedConversationMetadataCapabilities",
          ).canReadOmittedMetadata()
        )
      ) {
        var t = await o("WAWebSchemaOmittedConversationMetadataSnapshot")
            .getOmittedConversationMetadataSnapshotTable()
            .get("active", !1),
          n = o("WAJids").validateChatJid(
            o("WAWebWidFactory").createWid(e.id).toJid(),
          );
        if (!(t == null || n == null)) {
          var r =
              e.historyChatId == null || e.historyChatId === ""
                ? null
                : o("WAJids").validateChatJid(
                    o("WAWebWidFactory").createWid(e.historyChatId).toJid(),
                  ),
            a =
              e.accountLid == null
                ? null
                : o("WAJids").validateLidUserJid(
                    o("WAWebWidFactory").createWid(e.accountLid).toJid(),
                  ),
            i = o(
              "WAWebSchemaOmittedConversationMetadata",
            ).getOmittedConversationMetadataTable(),
            l = await Promise.all([
              i.bulkGet([n, r, a].filter(Boolean), !1),
              i.equals(["accountLid"], a != null ? a : n, {
                shouldDecrypt: !1,
              }),
            ]),
            s = l[0],
            u = l[1],
            d = c(
              []
                .concat(s, u)
                .filter(Boolean)
                .filter(function (e) {
                  return e.snapshotId === t.snapshotId;
                }),
              { id: n, historyId: r, accountLid: a },
            );
          d != null && (await i.remove(d.id));
        }
      }
    }
    async function u(e) {
      var t = await o("WAWebSchemaChat").getChatTable().get(e.toString(), !1);
      t != null &&
        (await o("WAWebSchemaChat")
          .getChatTable()
          .merge(t.id, {
            endOfHistoryTransferType:
              o("WAWebChatConstants")
                .ConversationEndOfHistoryTransferModelPropType
                .COMPLETE_AND_NO_MORE_MESSAGE_REMAIN_ON_PRIMARY,
          }));
    }
    function c(e, t) {
      var n,
        r,
        a = o("WAWebWidFactory").createWid(t.id),
        i =
          t.accountLid == null
            ? null
            : o("WAWebWidFactory").createWid(t.accountLid),
        l = e.filter(function (e) {
          return e.kind === "metadata" && d(e, a, i);
        });
      return new Set(
        l.map(function (e) {
          var t;
          return (t = e.accountLid) != null ? t : e.id;
        }),
      ).size !== 1
        ? null
        : (n =
              (r = l.find(function (e) {
                return e.id === t.historyId;
              })) != null
                ? r
                : l.find(function (e) {
                    return e.id === t.id;
                  })) != null
          ? n
          : new Set(
                l.map(function (e) {
                  return e.id;
                }),
              ).size === 1
            ? l[0]
            : null;
    }
    function d(e, t, n) {
      if (typeof e.id != "string")
        throw r("err")("Batch marker is not a conversation identity");
      var a = o("WAWebWidFactory").createWid(e.id);
      if (
        (!a.isUser() && !a.isGroup()) ||
        o("WAJids").validateChatJid(a.toJid()) == null
      )
        throw r("err")("Unsupported omitted conversation identity");
      if (a.isGroup() || e.accountLid == null) return t.equals(a);
      var i = o("WAWebWidFactory").createWid(e.accountLid);
      return n != null && n.equals(i) && (t.equals(a) || t.equals(i));
    }
    ((l.getOmittedMetadataCleanupTables = e),
      (l.removeOmittedMetadataForChat = s),
      (l.closeOmittedHistoryOnLocalClear = u));
  },
  98,
);
