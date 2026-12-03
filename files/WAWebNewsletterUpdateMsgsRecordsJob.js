__d(
  "WAWebNewsletterUpdateMsgsRecordsJob",
  [
    "WAJobOrchestratorTypes",
    "WALogger",
    "WAWebDBMessageSerialization",
    "WAWebDBMessageUtils",
    "WAWebFrontendMsgGetters",
    "WAWebMessageProcessorCache",
    "WAWebMsgDataFromModel",
    "WAWebMsgGetters",
    "WAWebNewsletterDBUtils",
    "WAWebOrchestratorNonPersistedJob",
    "WAWebSchemaMessage",
    "getErrorSafe",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u;
    function c(e) {
      return d(e).waitUntilCompleted();
    }
    function d(e) {
      return o("WAWebOrchestratorNonPersistedJob").createNonPersistedJob(
        "addNewsletterMsgsRecords",
        function () {
          return e.length === 0
            ? Promise.resolve()
            : f(e).then(function (e) {
                return o(
                  "WAWebMessageProcessorCache",
                ).messageProcessorCache.addMessages(
                  e.map(function (e) {
                    return { msg: e };
                  }),
                  !0,
                );
              });
        },
        { priority: o("WAJobOrchestratorTypes").JobPriority.UI_ACTION },
      );
    }
    function m(t) {
      return o("WAWebOrchestratorNonPersistedJob")
        .createNonPersistedJob(
          "updateNewsletterMsgRecord",
          async function () {
            if (!o("WAWebMsgGetters").getIsNewsletterMsg(t)) {
              o("WALogger").ERROR(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[updateNewsletterMsgRecord] Called on a non-newsletter msg",
                  ])),
              );
              return;
            }
            if (
              (await o("WAWebSchemaMessage")
                .getMessageTable()
                .get(t.id.toString())) == null
            ) {
              o("WALogger").WARN(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose([
                    "[updateNewsletterMsgRecord] Msg not found, skipping",
                  ])),
              );
              return;
            }
            var n = t.serverId,
              r = o("WAWebFrontendMsgGetters").getChat(t),
              a = _(o("WAWebMsgDataFromModel").msgDataFromMsgModel(t)),
              i = o("WAWebDBMessageSerialization").dbRowFromMessage(a),
              l = o("WAWebDBMessageUtils").getPrefixForInternalId({
                isGroupStatus: a.isGroupStatus,
                isNewsletterStatus: a.isNewsletterStatus,
              });
            (n != null &&
              (i.internalId = o("WAWebDBMessageUtils").craftInternalId({
                chatId: r.id.toJid(),
                inChatMsgId: n,
                internalIdPrefix: l,
              })),
              await o("WAWebSchemaMessage")
                .getMessageTable()
                .merge(t.id.toString(), i));
          },
          { priority: o("WAJobOrchestratorTypes").JobPriority.UI_ACTION },
        )
        .waitUntilCompleted();
    }
    function p(e) {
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
    function _(e) {
      return (delete e.serverId, delete e.rowId, delete e.messageRangeIndex, e);
    }
    async function f(e) {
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
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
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
    ((l.addNewsletterMsgsRecords = c),
      (l.addNewsletterMsgsRecordsJob = d),
      (l.updateNewsletterMsgRecord = m),
      (l.getNewsletterMsgAckValues = p));
  },
  98,
);
