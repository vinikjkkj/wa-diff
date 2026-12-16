__d(
  "WAWebNewsletterStoredReplyRepairBatch",
  [
    "WALogger",
    "WATimeUtils",
    "WAWebMsgKey",
    "WAWebNewsletterStoredReplyRepairDB",
    "WAWormQueueDef",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    async function u(t) {
      var n = t.flatMap(c),
        a = await o(
          "WAWebNewsletterStoredReplyRepairDB",
        ).attemptStoredReplyQuoteRepair(n),
        i = new Set(
          a.failedUpdates.map(function (e) {
            var t = e.key;
            return d(t);
          }),
        ),
        l = await Promise.all(
          t
            .filter(function (e) {
              return e.isReply;
            })
            .map(async function (t) {
              try {
                return await o(
                  "WAWebNewsletterStoredReplyRepairDB",
                ).repairStoredNewsletterReplyQuoteByKey(
                  r("WAWebMsgKey").fromString(t.msgKey),
                );
              } catch (n) {
                return (
                  i.add(t.queueId),
                  o("WALogger")
                    .ERROR(
                      e ||
                        (e = babelHelpers.taggedTemplateLiteralLoose([
                          "[newsletter] stored reply repair failed",
                        ])),
                    )
                    .catching(r("getErrorSafe")(n))
                    .sendLogs("newsletter-revoked-quote-repair-queue-failed"),
                  []
                );
              }
            }),
        );
      return {
        updatedReplies: [].concat(a.updatedReplies, l.flat()),
        failedQueueIds: i,
      };
    }
    function c(e) {
      var t = e.isReply,
        n = e.msgKey,
        a = e.serverId;
      if (t || a == null) return [];
      try {
        return [{ key: r("WAWebMsgKey").fromString(n), serverId: a }];
      } catch (e) {
        return (
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[newsletter] invalid stored reply repair key",
                ])),
            )
            .sendLogs("newsletter-revoked-quote-invalid-repair-key", {
              sampling: 0.1,
            }),
          []
        );
      }
    }
    function d(e) {
      return o("WAWormQueueDef").toWAWormQueueId(
        JSON.stringify(["update", e.remote.toString(), e.id]),
      );
    }
    function m(e) {
      return babelHelpers.extends({}, p({ key: e, serverId: 0 }), {
        queueId: o("WAWormQueueDef").toWAWormQueueId(
          JSON.stringify(["reply", e.toString()]),
        ),
        serverId: null,
        isReply: !0,
      });
    }
    function p(e) {
      var t = e.key,
        n = e.serverId,
        r = o("WATimeUtils").unixTimeMs();
      return {
        queueId: d(t),
        msgKey: t.toString(),
        serverId: n,
        addedAtMs: r,
        changedAtMs: r,
        attempts: 0,
        isReply: !1,
        nextAttemptAtMs: r,
      };
    }
    ((l.attemptRepairRows = u),
      (l.getStoredReplyRepairQueueId = d),
      (l.toReplyRepairRow = m),
      (l.toRepairRow = p));
  },
  98,
);
