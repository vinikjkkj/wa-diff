__d(
  "WAWebNewsletterStoredReplyRepairDB",
  [
    "WALogger",
    "WAWebDBMessageSerialization",
    "WAWebDBMessageUtils",
    "WAWebDBMsgUtils",
    "WAWebModelStorageUtils",
    "WAWebMsgKey",
    "WAWebNewsletterDBRevokedMsgQuery",
    "WAWebNewsletterDBRevokedQuotes",
    "WAWebNewsletterRevokedQuote",
    "WAWebSchemaMessage",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u;
    async function c(t) {
      var n = [],
        a = [];
      try {
        if (((a = await p(t, n)), a.length === 0))
          return { updatedReplies: [], failedUpdates: n };
        var i = new Set(
            a.map(function (e) {
              var t = e.key;
              return o("WAWebNewsletterDBRevokedQuotes").toUpdateId(
                t.remote,
                t.id,
              );
            }),
          ),
          l = await d(a, n);
        if (l.length === 0) return { updatedReplies: [], failedUpdates: n };
        var s = await o("WAWebModelStorageUtils")
          .getStorage()
          .lock(
            ["message"],
            async function (e) {
              var t = e[0],
                n = await o("WAWebDBMsgUtils").getMsgsByMsgKey(l),
                r = o("WAWebNewsletterDBRevokedQuotes")
                  .replaceQuotesOfRevokedUpdates(n, i)
                  .filter(function (e, t) {
                    return e !== n[t];
                  });
              return (
                await t.bulkCreateOrMerge(
                  r.map(function (e) {
                    return o("WAWebDBMessageSerialization").dbRowFromMessage(e);
                  }),
                ),
                r
              );
            },
            "repairNewsletterReplyQuotesForUpdates",
          );
        return { updatedReplies: s, failedUpdates: n };
      } catch (t) {
        return (
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[newsletter] failed to update replies quoting a deleted update",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("newsletter-revoked-quote-update-failed"),
          { updatedReplies: [], failedUpdates: [].concat(n, a) }
        );
      }
    }
    async function d(e, t) {
      var n = o("WAWebSchemaMessage").getMessageTable(),
        a = await Promise.all(
          e.map(async function (e) {
            var a = e.key,
              i = e.serverId;
            try {
              var l = await n.between(
                ["internalId"],
                o("WAWebDBMessageUtils").craftInternalId({
                  chatId: a.remote.toString(),
                  inChatMsgId: i,
                }),
                o("WAWebDBMessageUtils").endOfChat(a.remote),
                { shouldDecrypt: !1 },
                void 0,
                function (e) {
                  return e.quotedStanzaID === a.id;
                },
              );
              return l.map(function (e) {
                return e.id;
              });
            } catch (n) {
              return (
                t.push(e),
                o("WALogger")
                  .ERROR(
                    s ||
                      (s = babelHelpers.taggedTemplateLiteralLoose([
                        "[newsletter] failed to scan replies quoting a deleted update",
                      ])),
                  )
                  .catching(r("getErrorSafe")(n))
                  .sendLogs("newsletter-revoked-quote-scan-failed"),
                []
              );
            }
          }),
        );
      return Array.from(new Set(a.flat()));
    }
    async function m(e) {
      var t = await o("WAWebDBMsgUtils").getMsgByMsgKey(e);
      if (
        t == null ||
        !o("WAWebNewsletterDBRevokedQuotes").isReplyQuotingLiveUpdate(t) ||
        t.quotedStanzaID == null
      )
        return [];
      var n = t.quotedStanzaID,
        a = new (r("WAWebMsgKey"))({ remote: e.remote, id: n, fromMe: !1 });
      return (await o(
        "WAWebNewsletterDBRevokedMsgQuery",
      ).isNewsletterQuotedMessageRevoked(a))
        ? o("WAWebModelStorageUtils")
            .getStorage()
            .lock(
              ["message"],
              async function (t) {
                var r = t[0],
                  a = await o("WAWebDBMsgUtils").getMsgByMsgKey(e);
                if (
                  a == null ||
                  a.quotedStanzaID !== n ||
                  !o("WAWebNewsletterDBRevokedQuotes").isReplyQuotingLiveUpdate(
                    a,
                  )
                )
                  return [];
                var i = babelHelpers.extends({}, a, {
                  quotedMsg: o(
                    "WAWebNewsletterRevokedQuote",
                  ).createNewsletterRevokedQuote({
                    channel: e.remote,
                    quotedStanzaID: n,
                  }),
                });
                return (
                  await r.bulkCreateOrMerge([
                    o("WAWebDBMessageSerialization").dbRowFromMessage(i),
                  ]),
                  [i]
                );
              },
              "repairNewsletterReplyQuoteByKey",
            )
        : [];
    }
    async function p(e, t) {
      var n = await Promise.all(
        e.map(async function (e) {
          try {
            return await o(
              "WAWebNewsletterDBRevokedMsgQuery",
            ).isNewsletterQuotedMessageRevoked(e.key);
          } catch (n) {
            return (
              t.push(e),
              o("WALogger")
                .ERROR(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "[newsletter] failed to look up a deleted quoted update",
                    ])),
                )
                .catching(r("getErrorSafe")(n))
                .sendLogs("newsletter-revoked-quote-lookup-failed"),
              !1
            );
          }
        }),
      );
      return e.filter(function (e, t) {
        return n[t];
      });
    }
    ((l.attemptStoredReplyQuoteRepair = c),
      (l.repairStoredNewsletterReplyQuoteByKey = m));
  },
  98,
);
