__d(
  "WAWebNewsletterUpdateMsgsRecordsJob",
  [
    "WAJobOrchestratorTypes",
    "WALogger",
    "WAWebDBMessageSerialization",
    "WAWebDBMessageUtils",
    "WAWebFrontendMsgGetters",
    "WAWebMessageProcessorCache",
    "WAWebModelStorageUtils",
    "WAWebMsgDataFromModel",
    "WAWebMsgGetters",
    "WAWebMsgType",
    "WAWebNewsletterDBRevokedQuotes",
    "WAWebNewsletterDBUtils",
    "WAWebNewsletterGatingUtils",
    "WAWebOrchestratorNonPersistedJob",
    "WAWebSchemaMessage",
    "getErrorSafe",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c;
    function d(e) {
      return m(e).waitUntilCompleted();
    }
    function m(e) {
      return o("WAWebOrchestratorNonPersistedJob").createNonPersistedJob(
        "addNewsletterMsgsRecords",
        function () {
          return e.length === 0
            ? Promise.resolve()
            : C(e).then(async function (e) {
                var t = await p(e),
                  n = t.newRevokes,
                  r = t.storedKeys;
                (await o(
                  "WAWebMessageProcessorCache",
                ).messageProcessorCache.addMessages(
                  e.map(function (e) {
                    return { msg: e };
                  }),
                  !0,
                ),
                  o(
                    "WAWebNewsletterDBRevokedQuotes",
                  ).scheduleStoredNewsletterQuoteRepair(n),
                  o(
                    "WAWebNewsletterDBRevokedQuotes",
                  ).scheduleParkedHistoryRepairRecheck(r));
              });
        },
        { priority: o("WAJobOrchestratorTypes").JobPriority.UI_ACTION },
      );
    }
    async function p(t) {
      var n = t.filter(function (e) {
        return e.kind === o("WAWebMsgType").MsgKind.RevokedMessage;
      });
      if (
        n.length === 0 ||
        !o(
          "WAWebNewsletterGatingUtils",
        ).isNewsletterReceivingAdminRepliesEnabled()
      )
        return { newRevokes: [], storedKeys: [] };
      try {
        var a = await o("WAWebSchemaMessage")
          .getMessageTable()
          .bulkGet(
            n.map(function (e) {
              return e.id.toString();
            }),
            !1,
          );
        return {
          newRevokes: n.flatMap(function (e, t) {
            var n,
              r = e.id,
              i = e.serverId;
            return ((n = a[t]) == null ? void 0 : n.type) ===
              o("WAWebMsgType").MSG_TYPE.REVOKED
              ? []
              : [{ key: r, serverId: i }];
          }),
          storedKeys: n.flatMap(function (e, t) {
            var n,
              r = e.id;
            return ((n = a[t]) == null ? void 0 : n.type) ===
              o("WAWebMsgType").MSG_TYPE.REVOKED
              ? [r]
              : [];
          }),
        };
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[newsletter] could not check existing history tombstones",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("newsletter-history-tombstone-check-failed"),
          {
            newRevokes: n.map(function (e) {
              var t = e.id,
                n = e.serverId;
              return { key: t, serverId: n };
            }),
            storedKeys: [],
          }
        );
      }
    }
    function _(e) {
      return o("WAWebOrchestratorNonPersistedJob")
        .createNonPersistedJob(
          "updateNewsletterMsgRecord",
          async function () {
            if (!o("WAWebMsgGetters").getIsNewsletterMsg(e)) {
              o("WALogger").ERROR(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "[updateNewsletterMsgRecord] Called on a non-newsletter msg",
                  ])),
              );
              return;
            }
            await f(e);
          },
          { priority: o("WAJobOrchestratorTypes").JobPriority.UI_ACTION },
        )
        .waitUntilCompleted();
    }
    async function f(e) {
      var t = e.id.toString(),
        n = e.serverId,
        r = y(o("WAWebMsgDataFromModel").msgDataFromMsgModel(e)),
        a =
          n == null
            ? void 0
            : o("WAWebDBMessageUtils").craftInternalId({
                chatId: o("WAWebFrontendMsgGetters").getChat(e).id.toJid(),
                inChatMsgId: n,
                internalIdPrefix: o(
                  "WAWebDBMessageUtils",
                ).getPrefixForInternalId({
                  isGroupStatus: r.isGroupStatus,
                  isNewsletterStatus: r.isNewsletterStatus,
                }),
              });
      await o("WAWebModelStorageUtils")
        .getStorage()
        .lock(
          ["message"],
          async function (e) {
            var n = e[0],
              i = await n.get(t);
            if (i == null) {
              o("WALogger").WARN(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "[updateNewsletterMsgRecord] Msg not found, skipping",
                  ])),
              );
              return;
            }
            var l = g(r, i),
              s = o("WAWebDBMessageSerialization").dbRowFromMessage(l);
            (a != null && (s.internalId = a), await n.merge(t, s));
          },
          "updateNewsletterMsgRecord",
        );
    }
    function g(e, t) {
      var n;
      return ((n = t.quotedMsg) == null ? void 0 : n.type) !==
        o("WAWebMsgType").MSG_TYPE.REVOKED
        ? e
        : babelHelpers.extends({}, e, {
            quotedMsg: o("WAWebDBMessageSerialization").messageFromDbRow(t)
              .quotedMsg,
          });
    }
    function h(e) {
      return o("WAWebOrchestratorNonPersistedJob")
        .createNonPersistedJob(
          "getNewsletterMsgAckValues",
          async function () {
            var t = await o("WAWebSchemaMessage").getMessageTable().bulkGet(e);
            return t.map(function (e) {
              var t;
              return (t = e == null ? void 0 : e.ack) != null ? t : null;
            });
          },
          { priority: o("WAJobOrchestratorTypes").JobPriority.UI_ACTION },
        )
        .waitUntilCompleted();
    }
    function y(e) {
      return (delete e.serverId, delete e.rowId, delete e.messageRangeIndex, e);
    }
    async function C(e) {
      if (!r("justknobx")._("8912")) return e;
      var t = await o("WAWebNewsletterDBUtils")
        .getGuestNewsletterJids(
          e.map(function (e) {
            return e.id.remote.toString();
          }),
        )
        .catch(function (e) {
          return (
            o("WALogger")
              .WARN(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "markGuestChannelPostsRead: newsletter membership lookup failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e)),
            new Set()
          );
        });
      return e.map(function (e) {
        return t.has(e.id.remote.toString())
          ? babelHelpers.extends({}, e, { read: !0 })
          : e;
      });
    }
    ((l.addNewsletterMsgsRecords = d),
      (l.addNewsletterMsgsRecordsJob = m),
      (l.updateNewsletterMsgRecord = _),
      (l.getNewsletterMsgAckValues = h));
  },
  98,
);
