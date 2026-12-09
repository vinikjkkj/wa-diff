__d(
  "WAWebOmittedHistoryReplaySlots",
  [
    "WAWebDBMessageSerialization",
    "WAWebDBMessageUtils",
    "WAWebDBStoreMsgsUtils",
    "WAWebMsgKey",
    "WAWebMsgType",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e, t, n) {
      for (
        var a = new Map(),
          i = [],
          l = new Set(),
          d = new Set(),
          m = async function (p) {
            var m,
              _ = e[p],
              f = n[p],
              g = f[0],
              h = u(g),
              y = (m = _ == null ? void 0 : _.id) != null ? m : h;
            if (y == null) return 0;
            var C = r("WAWebMsgKey").fromString(y).remote,
              b = C.toString();
            if (
              s(_, C, o("WAWebDBMessageUtils").InternalIdPrefix.Default) != null
            )
              return (d.add(C), 0);
            if (
              h == null ||
              !(
                d.has(C) ||
                o("WAWebDBStoreMsgsUtils").hasHistoryRowId(
                  _ == null ? void 0 : _.rowId,
                )
              )
            )
              return 0;
            a.set(p, "unplaced");
            var v = c(e, p, C);
            if (v == null) return 0;
            var S = o("WAWebDBMessageUtils").craftInternalId({
              chatId: b,
              inChatMsgId: v,
            });
            if (l.has(S)) return 0;
            (l.add(S),
              i.push(
                t.equalsPrimaryKeys(["internalId"], S).then(function (e) {
                  (e.length === 0 || (e.length === 1 && e[0] === h)) &&
                    a.set(p, v);
                }),
              ));
          },
          p,
          _ = e.length - 1;
        _ >= 0;
        _--
      )
        p = await m(_);
      return (await Promise.all(i), a);
    }
    function s(e, t, n) {
      if (
        !(e == null || o("WAWebDBStoreMsgsUtils").isUnconfirmedCallsOnlyRow(e))
      ) {
        var r = e.internalId,
          a = e.rowId,
          i = e.type;
        if (!(a == null || r == null)) {
          var l = o("WAWebDBMessageUtils").getInChatMsgId(r);
          if (
            !(
              !Number.isSafeInteger(l) ||
              o("WAWebDBMessageUtils").craftInternalId({
                chatId: t.toString(),
                inChatMsgId: l,
                internalIdPrefix: n,
              }) !== r
            )
          ) {
            var s =
              a >=
                o("WAWebDBMessageSerialization").HISTORY_SYNC_ROWID_BOUNDARY &&
              o("WAWebMsgType").SYSTEM_MESSAGE_TYPES.includes(i);
            return { rowId: s ? void 0 : a, inChatMsgId: l };
          }
        }
      }
    }
    function u(e) {
      return e.type === o("WAWebMsgType").MSG_TYPE.CALL_LOG &&
        !o("WAWebDBStoreMsgsUtils").isCallsOnlyRow(e)
        ? e.id
        : null;
    }
    function c(e, t, n) {
      var r = o("WAWebDBMessageUtils").InternalIdPrefix.Default,
        a = s(e[t - 1], n, r),
        i = s(e[t + 1], n, r);
      if (!(a == null || i == null)) {
        var l = a.inChatMsgId - 1;
        return l > i.inChatMsgId ? l : void 0;
      }
    }
    ((l.findBoundedCallSlots = e), (l.getOmittedHistoryReplaySlot = s));
  },
  98,
);
