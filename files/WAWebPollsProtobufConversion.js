__d(
  "WAWebPollsProtobufConversion",
  [
    "WALongInt",
    "WAWebPollOptionHashUtils",
    "WAWebPollsCreateOptionLocalIdMap",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e, t) {
      var n = await o(
          "WAWebPollsCreateOptionLocalIdMap",
        ).createOptionLocalIdMap(t),
        r = e.selectedOptionLocalIds.map(n.getHashForLocalId);
      return { selectedOptions: r.length === 0 ? null : r };
    }
    function s(e) {
      var t = e.ack,
        n = e.allowUnresolvedOptions,
        a = n === void 0 ? !1 : n,
        i = e.optionLocalIdMap,
        l = e.originalOptionHashes,
        s = e.parentMsgKey,
        c = e.pollVoteMsgKey,
        d = e.read,
        m = e.sender,
        p = e.senderTimestampMs,
        _ = e.t,
        f = e.voteProtobuf;
      return babelHelpers.extends(
        { msgKey: c, parentMsgKey: r("nullthrows")(s) },
        u(f.selectedOptions, i, a, l != null ? l : []),
        {
          senderTimestampMs: o("WALongInt").numberOrThrowIfTooLarge(p),
          t: o("WALongInt").maybeNumberOrThrowIfTooLarge(_),
          sender: m,
          ack: t,
          read: d,
        },
      );
    }
    function u(e, t, n, r) {
      if (!n) return { selectedOptionLocalIds: e.map(t.getLocalIdForHash) };
      var a = new Set(
          r.map(function (e) {
            return e.toLowerCase();
          }),
        ),
        i = [],
        l = [];
      for (var s of e)
        t.includesHashes([s])
          ? i.push(t.getLocalIdForHash(s))
          : a.has(
              o("WAWebPollOptionHashUtils")
                .bufferToHex(new Uint8Array(s))
                .toLowerCase(),
            ) || l.push(s);
      return l.length > 0
        ? { selectedOptionLocalIds: i, unresolvedOptionHashes: l }
        : { selectedOptionLocalIds: i };
    }
    ((l.protobufFromVote = e), (l.voteFromProtobuf = s));
  },
  98,
);
