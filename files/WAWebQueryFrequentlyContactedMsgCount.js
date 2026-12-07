__d(
  "WAWebQueryFrequentlyContactedMsgCount",
  [
    "WAJobOrchestratorTypes",
    "WALogger",
    "WAWebDBMessageRangeIndex",
    "WAWebOrchestratorNonPersistedJob",
    "WAWebSchemaMessage",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = "~";
    function u(e) {
      var t = e.chatIds,
        n = e.sinceTs;
      return o("WAWebOrchestratorNonPersistedJob")
        .createNonPersistedJob(
          "queryFrequentlyContactedMsgCount",
          function (e) {
            return c(e.chatIds, e.sinceTs);
          },
          { priority: o("WAJobOrchestratorTypes").JobPriority.SKIP },
        )
        .waitUntilCompleted({ chatIds: t, sinceTs: n });
    }
    async function c(t, n) {
      var a = o("WAWebSchemaMessage").getMessageTable(),
        i,
        l = await Promise.all(
          t.map(async function (e) {
            try {
              var t = o("WAWebDBMessageRangeIndex").craftMessageRangeIndex({
                  chatId: e,
                  isIncoming: !1,
                  isSystemMessage: !1,
                  timestamp: n,
                }),
                l =
                  "" +
                  o("WAWebDBMessageRangeIndex").craftMessageRangeIndex({
                    chatId: e,
                    isIncoming: !1,
                    isSystemMessage: !1,
                    timestamp: null,
                  }) +
                  s,
                u = await a.betweenCount(["messageRangeIndex"], t, l, {
                  lowerInclusive: !0,
                  upperInclusive: !0,
                });
              return { chatId: e, count: u };
            } catch (t) {
              return (
                i != null || (i = r("getErrorSafe")(t)),
                { chatId: e, count: null }
              );
            }
          }),
        );
      if (i != null) {
        var u = l.filter(function (e) {
          var t = e.count;
          return t == null;
        }).length;
        o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "frequently contacted message counts: ",
                " of ",
                " queries failed",
              ])),
            u,
            t.length,
          )
          .catching(i)
          .sendLogs("frequently-contacted-msg-count-query-failed");
      }
      return new Map(
        l.map(function (e) {
          var t = e.chatId,
            n = e.count;
          return [t, n];
        }),
      );
    }
    l.queryFrequentlyContactedMsgCountJob = u;
  },
  98,
);
