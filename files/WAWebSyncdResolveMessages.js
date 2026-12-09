__d(
  "WAWebSyncdResolveMessages",
  [
    "WAWebSchemaMessage",
    "WAWebSyncdGetChat",
    "WAWebSyncdIndexUtils",
    "WAWebWid",
    "WAWebWidFactory",
    "chunkArray",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 50;
    async function s(t) {
      var n = r("chunkArray")(t, e),
        a = await Promise.all(
          n.map(function (e) {
            return o("WAWebSchemaMessage")
              .getMessageTable()
              .startsWithAnyOf(["id"], e);
          }),
        ),
        i = new Set();
      for (var l of a) for (var s of l) s && !i.has(s.id) && i.add(s.id);
      return Array.from(i);
    }
    async function u(e) {
      var t = new Map(),
        n = (
          await Promise.all(
            e.map(async function (e) {
              var n = e.indexParts,
                a = n[1],
                i = n[2],
                l = n[3],
                s = n[4];
              if (!a || !i || !l || !s || !r("WAWebWid").isWid(a)) return null;
              var u = await o("WAWebSyncdGetChat").resolveChatForMutationIndex(
                o("WAWebWidFactory").createWid(a),
              );
              if (u.success) {
                var c = u.chat.id;
                t.set(a, c);
                var d = o("WAWebSyncdIndexUtils").syncKeyToMsgKey(c, i, l, s);
                return d != null
                  ? o(
                      "WAWebSyncdIndexUtils",
                    ).msgKeyToDbIdWithoutFromMeParticipant(d)
                  : null;
              }
            }),
          )
        ).filter(Boolean);
      return { incomingRemoteToLocalChatId: t, msgKeys: n };
    }
    async function c(e) {
      var t = await u(e),
        n = t.incomingRemoteToLocalChatId,
        r = t.msgKeys,
        o = await s(r);
      return { messagesInDB: o, incomingRemoteToLocalChatId: n };
    }
    l.resolveMessagesForMutations = c;
  },
  98,
);
