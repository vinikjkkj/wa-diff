__d(
  "WAWebScheduledMsgRevealKeyStore",
  [
    "WATimeUtils",
    "WAWebBackendApi",
    "WAWebModelStorageUtils",
    "WAWebScheduledMsgConstants",
    "WAWebSchemaScheduledMsgRevealKey",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      var t = o(
        "WAWebSchemaScheduledMsgRevealKey",
      ).getScheduledMsgRevealKeyTable();
      (await t.createOrReplace(e),
        o("WAWebBackendApi").frontendFireAndForget(
          "triggerScheduledMsgChangedFromBridge",
          { chatId: e.chatId },
        ));
    }
    async function s(e) {
      var t = o(
        "WAWebSchemaScheduledMsgRevealKey",
      ).getScheduledMsgRevealKeyTable();
      return t.get(e);
    }
    async function u(e) {
      var t,
        n = o(
          "WAWebSchemaScheduledMsgRevealKey",
        ).getScheduledMsgRevealKeyTable(),
        r = await n.equals(["revealKeyId"], e);
      return (t = r[0]) != null ? t : null;
    }
    async function c(e) {
      var t = o(
        "WAWebSchemaScheduledMsgRevealKey",
      ).getScheduledMsgRevealKeyTable();
      return t.equals(["chatId"], e);
    }
    async function d(e, t, n) {
      var r = n === void 0 ? {} : n,
        a = r.needsSuccessNotice,
        i = o(
          "WAWebSchemaScheduledMsgRevealKey",
        ).getScheduledMsgRevealKeyTable();
      await i.merge(
        e,
        babelHelpers.extends(
          { status: t },
          a == null ? {} : { needsSuccessNotice: a },
        ),
      );
      var l = await i.get(e);
      l != null &&
        o("WAWebBackendApi").frontendFireAndForget(
          "triggerScheduledMsgChangedFromBridge",
          { chatId: l.chatId },
        );
    }
    async function m(e) {
      var t = await o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["scheduled-msg-reveal-key"],
          async function (t) {
            var n = t[0],
              r = await n.get(e);
            return (r != null && (await n.remove(e)), r != null ? r : null);
          },
          "deleteRevealKey",
        );
      return (
        o("WAWebBackendApi").frontendFireAndForget(
          "triggerScheduledMsgRevealedFromBridge",
          { msgId: e },
        ),
        t
      );
    }
    async function p(e) {
      var t = o(
          "WAWebSchemaScheduledMsgRevealKey",
        ).getScheduledMsgRevealKeyTable(),
        n = await t.equals(["chatId"], e);
      if (n.length === 0) return [];
      var r = n.map(function (e) {
        return e.msgId;
      });
      return (await t.bulkRemove(r), r);
    }
    async function _() {
      var e = o(
          "WAWebSchemaScheduledMsgRevealKey",
        ).getScheduledMsgRevealKeyTable(),
        t =
          o("WATimeUtils").unixTime() -
          o("WAWebScheduledMsgConstants")
            .SCHEDULED_MSG_REVEAL_KEY_RETENTION_DAYS *
            o("WATimeUtils").DAY_SECONDS,
        n = await e.all(),
        r = n
          .filter(function (e) {
            var n =
              e.scheduledTimestampS > 0 ? e.scheduledTimestampS : e.createdAt;
            return n < t;
          })
          .map(function (e) {
            return e.msgId;
          });
      r.length > 0 && (await e.bulkRemove(r));
    }
    ((l.storeRevealKey = e),
      (l.getRevealKeyByMsgId = s),
      (l.getRevealKeyByRevealKeyId = u),
      (l.getRevealKeysForChat = c),
      (l.updateRevealKeyStatus = d),
      (l.deleteRevealKey = m),
      (l.deleteRevealKeysForChat = p),
      (l.cleanupExpiredRevealKeys = _));
  },
  98,
);
