__d(
  "WAWebQueryContactProximitySignals",
  [
    "WAJobOrchestratorTypes",
    "WALogger",
    "WATimeUtils",
    "WAWebContactProximityTimestamps",
    "WAWebContactsAndGroupsDBChatMessageCounts",
    "WAWebDBMessageRangeBounds",
    "WAWebDBMessageRangeIndex",
    "WAWebOrchestratorNonPersistedJob",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 20;
    function u(e) {
      var t = e.chatIds,
        n = e.countSinceTs;
      return o("WAWebOrchestratorNonPersistedJob")
        .createNonPersistedJob(
          "queryContactProximitySignals",
          function (e) {
            return c(e.chatIds, e.countSinceTs);
          },
          { priority: o("WAJobOrchestratorTypes").JobPriority.SKIP },
        )
        .waitUntilCompleted({ chatIds: t, countSinceTs: n });
    }
    async function c(e, t) {
      for (var n = [], r = 0; r < e.length; r += s) {
        var o = await Promise.all(
          e.slice(r, r + s).map(function (e) {
            return d(e, t);
          }),
        );
        for (var a of o) a != null && n.push(a);
      }
      return n;
    }
    async function d(t, n) {
      try {
        var a,
          i,
          l = await Promise.all([
            o(
              "WAWebContactsAndGroupsDBChatMessageCounts",
            ).countSentAndReceivedMessagesSince(
              t,
              o("WATimeUtils").castToUnixTime(n),
            ),
            (a = o("WAWebDBMessageRangeBounds")).getFirstMessageTimestamp(
              t,
              (i = o("WAWebDBMessageRangeIndex")).MessagePropertyType.Outgoing,
            ),
            a.getFirstMessageTimestamp(
              t,
              i.MessagePropertyType.IncomingChatMessage,
            ),
            a.getLastMessageTimestamp(t, i.MessagePropertyType.Outgoing),
            a.getLastMessageTimestamp(
              t,
              i.MessagePropertyType.IncomingChatMessage,
            ),
          ]),
          s = l[0],
          u = l[1],
          c = l[2],
          d = l[3],
          m = l[4],
          p = o("WAWebContactProximityTimestamps").earlierTs(u, c);
        return p == null
          ? { chatId: t, signals: null }
          : {
              chatId: t,
              signals: {
                firstMessageTs: p,
                incomingMessageCount: s.received,
                lastMessageTs: o("WAWebContactProximityTimestamps").laterTs(
                  d,
                  m,
                ),
                outgoingMessageCount: s.sent,
              },
            };
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "contact proximity: reading the signals of a 1:1 chat failed",
                ])),
            )
            .catching(r("getErrorSafe")(t)),
          null
        );
      }
    }
    l.queryContactProximitySignalsJob = u;
  },
  98,
);
