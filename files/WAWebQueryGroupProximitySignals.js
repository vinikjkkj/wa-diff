__d(
  "WAWebQueryGroupProximitySignals",
  [
    "WAJobOrchestratorTypes",
    "WALogger",
    "WATimeUtils",
    "WAWebDBMessageRangeBounds",
    "WAWebDBMessageRangeIndex",
    "WAWebOrchestratorNonPersistedJob",
    "WAWebSchemaMessage",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = 20,
      u = 500,
      c = 90;
    function d(e) {
      var t = e.chatIds,
        n = e.countSinceTs;
      return o("WAWebOrchestratorNonPersistedJob")
        .createNonPersistedJob(
          "queryGroupProximitySignals",
          function (e) {
            return m(e.chatIds, e.countSinceTs);
          },
          { priority: o("WAJobOrchestratorTypes").JobPriority.SKIP },
        )
        .waitUntilCompleted({ chatIds: t, countSinceTs: n });
    }
    async function m(e, t) {
      for (var n = [], r = 0; r < e.length; r += s) {
        var o = await Promise.all(
          e.slice(r, r + s).map(function (e) {
            return p(e, t);
          }),
        );
        for (var a of o) a != null && n.push(a);
      }
      return n;
    }
    async function p(t, n) {
      try {
        var a,
          i,
          l = (a = o("WAWebDBMessageRangeBounds")).beginningOfMessageRange(
            t,
            (i = o("WAWebDBMessageRangeIndex")).MessagePropertyType.Outgoing,
            n,
          ),
          s = a.endOfMessageRange(t, i.MessagePropertyType.Outgoing),
          c = o("WAWebSchemaMessage").getMessageTable(),
          d = await Promise.all([
            c.betweenCount(["messageRangeIndex"], l, s, { lowerInclusive: !0 }),
            c.betweenKeys(["messageRangeIndex"], l, s, {
              limit: u,
              lowerInclusive: !0,
              returnKeyType: "keys",
              reverse: !0,
            }),
            a.getFirstMessageTimestamp(t, i.MessagePropertyType.Outgoing),
            a.getLastMessageTimestamp(t, i.MessagePropertyType.Outgoing),
          ]),
          m = d[0],
          p = d[1],
          f = d[2],
          g = d[3];
        if (f == null || g == null) return { chatId: t, signals: null };
        var h = await _(t, l, p);
        return {
          chatId: t,
          signals: {
            activeDayCount: h,
            firstOwnMessageTs: f,
            lastOwnMessageTs: g,
            outgoingMessageCount: m,
          },
        };
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "contact proximity: reading the signals of a group chat failed",
                ])),
            )
            .catching(r("getErrorSafe")(t)),
          null
        );
      }
    }
    async function _(e, t, n) {
      var r = new Set(),
        a = null;
      for (var i of n) {
        var l = o(
          "WAWebDBMessageRangeBounds",
        ).extractC2STimestampFromMessageRangeIndex(i);
        if (l != null) {
          var s = Math.floor(l / o("WATimeUtils").DAY_SECONDS);
          (r.add(s), (a = a == null ? s : Math.min(a, s)));
        }
      }
      if (n.length < u || a == null) return r.size;
      for (
        var d = o("WAWebSchemaMessage").getMessageTable(), m = a, p = 0;
        p < c;
        p++
      ) {
        var _ = o("WAWebDBMessageRangeBounds").beginningOfMessageRange(
          e,
          o("WAWebDBMessageRangeIndex").MessagePropertyType.Outgoing,
          m * o("WATimeUtils").DAY_SECONDS,
        );
        if (_ <= t) break;
        var f = await d.betweenKeys(["messageRangeIndex"], t, _, {
          limit: 1,
          lowerInclusive: !0,
          returnKeyType: "keys",
          reverse: !0,
          upperInclusive: !1,
        });
        if (f.length === 0) break;
        var g = o(
          "WAWebDBMessageRangeBounds",
        ).extractC2STimestampFromMessageRangeIndex(f[0]);
        if (g == null) break;
        var h = Math.floor(g / o("WATimeUtils").DAY_SECONDS);
        if ((r.add(h), h >= m)) break;
        m = h;
      }
      return r.size;
    }
    l.queryGroupProximitySignalsJob = d;
  },
  98,
);
