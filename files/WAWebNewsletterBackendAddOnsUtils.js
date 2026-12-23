__d(
  "WAWebNewsletterBackendAddOnsUtils",
  [
    "WAWebCRUDOperationsNewsletterPollsVotes",
    "WAWebDBProcessEditProtocolMsgs",
    "WAWebModelStorageUtils",
    "WAWebMsgType",
    "WAWebNewsletterDBRevokedQuotes",
    "WAWebNewsletterMapMsgAndAddOns",
    "WAWebNewsletterMsgEditUtils",
    "WAWebNewsletterPollsUtils",
    "WAWebNewsletterReactionUtils",
    "WAWebNewsletterStarCountLocalState",
    "WAWebSchemaMessage",
    "WAWebStoreMsgs",
    "WAWebdbCRUDOperationsNewsletterReaction",
    "compactMap",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e) {
      var t = e.forwardsCounts,
        n = e.ids,
        a = e.msgs,
        i = e.pollVotes,
        l = e.questionResponsesCounts,
        s = e.reactionIdsToRemove,
        u = e.reactions,
        c = e.starsCounts,
        d = e.timestamp,
        m = e.viewCounts;
      if (
        (u.length > 0 &&
          (await o(
            "WAWebdbCRUDOperationsNewsletterReaction",
          ).createOrUpdateNewsletterReactions(
            r("compactMap")(
              u,
              o("WAWebNewsletterReactionUtils").mapReactionDataToDbRecord,
            ),
          )),
        s.length > 0 &&
          (await o(
            "WAWebdbCRUDOperationsNewsletterReaction",
          ).bulkRemoveNewsletterReactionsForParentMsg(s)),
        i.length > 0 &&
          (await o(
            "WAWebCRUDOperationsNewsletterPollsVotes",
          ).bulkCreateOrUpdateVotes(
            i.map(o("WAWebNewsletterPollsUtils").mapNewsletterVoteToDbRecord),
          )),
        a.length > 0)
      ) {
        var p = new Map(
            a.map(function (e) {
              return [e.id.toString(), e];
            }),
          ),
          _ = [],
          f = [],
          g = [],
          h = await o("WAWebSchemaMessage")
            .getMessageTable()
            .bulkGet(
              a.map(function (e) {
                return e.id.toString();
              }),
            );
        (h.forEach(function (e) {
          if (e != null) {
            var t = p.get(e.id);
            t != null &&
            (t == null ? void 0 : t.kind) ===
              o("WAWebMsgType").MsgKind.RevokedMessage &&
            e.type !== o("WAWebMsgType").MSG_TYPE.REVOKED
              ? (f.push(t), g.push(e))
              : (t == null ? void 0 : t.t) != null && t.t > e.t && _.push(t);
          }
        }),
          await o("WAWebDBProcessEditProtocolMsgs").processEditProtocolMsgs(
            _.map(
              o("WAWebNewsletterMsgEditUtils").mapMsgToEditProtocolMsgLegacy,
            ),
          ),
          await o("WAWebSchemaMessage")
            .getMessageTable()
            .bulkRemove(
              g.map(function (e) {
                var t = e.id;
                return t.toString();
              }),
            ),
          await o("WAWebStoreMsgs").storeMsgs(f),
          o(
            "WAWebNewsletterDBRevokedQuotes",
          ).scheduleStoredNewsletterQuoteRepair(
            f.map(function (e) {
              var t = e.id,
                n = e.serverId;
              return { key: t, serverId: n };
            }),
          ));
      }
      n.length > 0 &&
        (await o("WAWebModelStorageUtils")
          .getStorage()
          .lock(
            ["message"],
            async function (e) {
              var r = e[0],
                a = await r
                  .bulkGet(
                    n.map(function (e) {
                      return e.toString();
                    }),
                  )
                  .then(function (e) {
                    return e.filter(Boolean);
                  }),
                i = a.map(function (e) {
                  var n,
                    r,
                    o,
                    a,
                    i = e.forwardsCount,
                    s = e.id,
                    u = e.questionResponsesCount,
                    p = e.starsCount,
                    _ = e.viewCount;
                  return {
                    id: s,
                    lastUpdateFromServerTs: d,
                    viewCount:
                      (n = m == null ? void 0 : m.get(s)) != null ? n : _,
                    questionResponsesCount:
                      (r = l == null ? void 0 : l.get(s)) != null ? r : u,
                    forwardsCount:
                      (o = t == null ? void 0 : t.get(s)) != null ? o : i,
                    starsCount:
                      (a = c == null ? void 0 : c.get(s)) != null ? a : p,
                  };
                });
              (await r.bulkCreateOrMerge(i),
                o(
                  "WAWebNewsletterStarCountLocalState",
                ).replaceLocalStarsCountChanges(c.keys()));
            },
            "updateNewsletterMessageCounts",
          ));
    }
    async function s(t) {
      var n = t.ids,
        r = t.reactionIdsToRemove,
        o = t.reactions,
        a = t.timestamp,
        i = t.viewCounts;
      n.length !== 0 &&
        (await e({
          ids: n,
          msgs: [],
          reactions: o != null ? o : [],
          reactionIdsToRemove: r != null ? r : [],
          pollVotes: [],
          timestamp: a,
          viewCounts: i,
          questionResponsesCounts: new Map(),
          forwardsCounts: new Map(),
          starsCounts: new Map(),
        }));
    }
    async function u(e, t, n, r) {
      r === void 0 && (r = !1);
      var a = await e.reduce(
        async function (e, a) {
          var i = await e,
            l = await o("WAWebNewsletterMapMsgAndAddOns").mapMsgAndAddOns(
              a,
              t,
              n,
              r,
            );
          if (l == null) return i;
          var s = l.forwardsCount,
            u = l.id,
            c = l.msgData,
            d = l.pollVoteData,
            m = l.questionResponsesCount,
            p = l.reactionData,
            _ = l.starsCount,
            f = l.viewCount;
          return (
            u != null &&
              (c == null ? void 0 : c.kind) !==
                o("WAWebMsgType").MsgKind.RevokedMessage &&
              i.ids.push(u),
            c != null && i.msgs.push(c),
            f != null && u != null && i.viewCounts.set(u.toString(), f),
            m != null &&
              u != null &&
              i.questionResponsesCounts.set(u.toString(), m),
            s != null && u != null && i.forwardsCounts.set(u.toString(), s),
            _ != null && u != null && i.starsCounts.set(u.toString(), _),
            p == null
              ? u != null && i.reactionIdsToRemove.push(u.toString())
              : i.reactions.push(p),
            d != null && i.pollVotes.push(d),
            i
          );
        },
        Promise.resolve({
          ids: [],
          reactions: [],
          reactionIdsToRemove: [],
          msgs: [],
          viewCounts: new Map(),
          pollVotes: [],
          questionResponsesCounts: new Map(),
          forwardsCounts: new Map(),
          starsCounts: new Map(),
        }),
      );
      return babelHelpers.extends({}, a, {
        msgs: await o(
          "WAWebNewsletterDBRevokedQuotes",
        ).replaceRevokedNewsletterQuotes(a.msgs),
      });
    }
    ((l.updateAddOnDbRecords = e),
      (l.persistNewsletterStatusInteractions = s),
      (l.getMsgsAndAddOnsFromUpdates = u));
  },
  98,
);
