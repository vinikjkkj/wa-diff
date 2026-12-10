__d(
  "WAWebScheduledMsgPeerDeletionNotice",
  [
    "WAWebInsertScheduledMessageDeletedNotice",
    "WAWebScheduledMsgDecryptInnerProto",
    "WAWebScheduledMsgExtractText",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e, t, n) {
      (await s(t)) &&
        (await o(
          "WAWebInsertScheduledMessageDeletedNotice",
        ).insertScheduledMessageDeletedNotice(e, t, n));
    }
    async function s(e) {
      var t;
      if (
        e.senderJid != null ||
        e.status !== "PENDING" ||
        e.isAssociationChild === !0 ||
        e.revealKey.byteLength === 0
      )
        return !1;
      var n = await o(
        "WAWebScheduledMsgDecryptInnerProto",
      ).decryptAndDecodeRevealPayload(e.encPayload, e.encIv, e.revealKey);
      return (
        n != null &&
        ((t = n.messageContextInfo) == null ? void 0 : t.messageAssociation) ==
          null &&
        (n.imageMessage != null ||
          n.videoMessage != null ||
          !!o("WAWebScheduledMsgExtractText").extractScheduledMsgText(n))
      );
    }
    l.maybeInsertPeerScheduledMessageDeletedNotice = e;
  },
  98,
);
