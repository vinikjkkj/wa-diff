__d(
  "WAWebSendAggregateDeliveryReceipts",
  [
    "$InternalEnum",
    "WAWebBackendApi",
    "WAWebBackendEventBus",
    "WAWebBoolFunc",
    "WAWebDBMsgUtils",
    "WAWebHandleMsgMetaUtils",
    "WAWebMsgProcessingApiUtils",
    "WAWebPollsVotesSchema",
    "WAWebReactionUiService",
    "WAWebSchemaReactions",
    "WAWebUiRuntime",
    "WAWebWamEnumDuplicateLookupResultType",
  ],
  function (t, n, r, o, a, i, l) {
    var e = n("$InternalEnum").Mirrored([
      "Message",
      "Reaction",
      "PollVote",
      "NotSupportedAddon",
    ]);
    function s(t) {
      return t.hasHideFailEnc
        ? o("WAWebHandleMsgMetaUtils").isPollVoteMsgMeta(t.msgMeta)
          ? e.PollVote
          : o("WAWebHandleMsgMetaUtils").isReactionMsgMeta(t.msgMeta)
            ? e.Reaction
            : e.NotSupportedAddon
        : e.Message;
    }
    function u(e) {
      var t = new Map();
      return (
        e.forEach(function (e) {
          var n,
            r = s(e),
            o = (n = t.get(r)) != null ? n : t.set(r, []).get(r);
          o == null || o.push(e);
        }),
        t
      );
    }
    async function c(e, t, n) {
      var r = e.map(function (e) {
          var t = e.msgInfo;
          return o("WAWebMsgProcessingApiUtils").messageInfoToKey(t);
        }),
        a = o("WAWebBackendEventBus").BackendEventBus.isMainStreamReadyMd
          ? await t(r)
          : r.map(o("WAWebBoolFunc").returnFalse),
        i = new Map(),
        l = [];
      for (var s of a.entries()) {
        var u = s[0],
          c = s[1];
        c
          ? i.set(
              r[u].toString(),
              o("WAWebWamEnumDuplicateLookupResultType")
                .DUPLICATE_LOOKUP_RESULT_TYPE.CACHE_HIT,
            )
          : l.push(r[u].toString());
      }
      if (l.length === 0) return i;
      var d = await n(l);
      return (
        d.forEach(function (e) {
          return i.set(
            e,
            o("WAWebWamEnumDuplicateLookupResultType")
              .DUPLICATE_LOOKUP_RESULT_TYPE.DB_PRESENT,
          );
        }),
        i
      );
    }
    async function d(t, n) {
      return t === e.Message
        ? c(
            n,
            function (e) {
              return o("WAWebBackendApi").frontendSendAndReceive(
                "hasMsgsInCollection",
                { msgKeys: e },
              );
            },
            async function (e) {
              var t = new Set();
              return o("WAWebDBMsgUtils")
                .getMsgsExistByMsgKey(e)
                .then(function (n) {
                  for (var r of n.entries()) {
                    var o = r[0],
                      a = r[1];
                    a && t.add(e[o]);
                  }
                  return t;
                });
            },
          )
        : t === e.Reaction
          ? c(
              n,
              function (e) {
                return o("WAWebUiRuntime").isWebDiUiEnabled()
                  ? o("WAWebUiRuntime")
                      .uiRuntime(o("WAWebReactionUiService").ReactionUiService)
                      .hasReactionsInCollection(e)
                  : o("WAWebBackendApi").frontendSendAndReceive(
                      "hasReactionsInCollection",
                      { msgKeys: e },
                    );
              },
              function (e) {
                var t = new Set();
                return o("WAWebSchemaReactions")
                  .getReactionsTable()
                  .anyOf(["msgKey"], e)
                  .then(function (e) {
                    for (var n of e) t.add(n.msgKey);
                    return t;
                  });
              },
            )
          : t === e.PollVote
            ? c(
                n,
                function (e) {
                  return o("WAWebBackendApi").frontendSendAndReceive(
                    "hasPollVotesInCollection",
                    { msgKeys: e },
                  );
                },
                function (e) {
                  return o("WAWebPollsVotesSchema")
                    .getTable()
                    .anyOf(["msgKey"], e, { shouldDecrypt: !1 })
                    .then(function (e) {
                      var t = new Set();
                      for (var n of e) t.add(n.msgKey);
                      return t;
                    });
                },
              )
            : t === e.NotSupportedAddon
              ? new Map(
                  n.map(function (e) {
                    var t = e.msgInfo;
                    return [
                      o("WAWebMsgProcessingApiUtils")
                        .messageInfoToKey(t)
                        .toString(),
                      o("WAWebWamEnumDuplicateLookupResultType")
                        .DUPLICATE_LOOKUP_RESULT_TYPE.NOT_CHECKED,
                    ];
                  }),
                )
              : (function () {
                  throw Error(
                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                      t,
                  );
                })();
    }
    async function m(e) {
      var t = e[0],
        n = e[1],
        r = [],
        a = [];
      for (var i of n)
        i.msgReceivedTimes > 1
          ? r.push({
              isInDB: !0,
              lookup: o("WAWebWamEnumDuplicateLookupResultType")
                .DUPLICATE_LOOKUP_RESULT_TYPE.NOT_CHECKED,
              receipt: i,
            })
          : a.push(i);
      if (a.length > 0) {
        var l = await d(t, a);
        r = r.concat(
          a.map(function (e) {
            var t,
              n = o("WAWebMsgProcessingApiUtils")
                .messageInfoToKey(e.msgInfo)
                .toString(),
              r =
                (t = l.get(n)) != null
                  ? t
                  : o("WAWebWamEnumDuplicateLookupResultType")
                      .DUPLICATE_LOOKUP_RESULT_TYPE.NO_ROW;
            return {
              isInDB:
                r !==
                o("WAWebWamEnumDuplicateLookupResultType")
                  .DUPLICATE_LOOKUP_RESULT_TYPE.NO_ROW,
              lookup: r,
              receipt: e,
            };
          }),
        );
      }
      return r;
    }
    async function p(e) {
      var t,
        n = u(e),
        r = await Promise.all(Array.from(n.entries(), m));
      return (t = []).concat.apply(t, r);
    }
    l.aggregateDeliveryReceipts = p;
  },
  98,
);
