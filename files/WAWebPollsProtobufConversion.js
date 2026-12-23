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
        i = e.keepSelectedOptionHashes,
        l = i === void 0 ? !1 : i,
        s = e.optionLocalIdMap,
        c = e.originalOptionHashes,
        d = e.parentMsgKey,
        m = e.pollVoteMsgKey,
        p = e.read,
        _ = e.sender,
        f = e.senderTimestampMs,
        g = e.t,
        h = e.voteProtobuf;
      return babelHelpers.extends(
        { msgKey: m, parentMsgKey: r("nullthrows")(d) },
        u(h.selectedOptions, s, a, c != null ? c : []),
        {
          senderTimestampMs: o("WALongInt").numberOrThrowIfTooLarge(f),
          t: o("WALongInt").maybeNumberOrThrowIfTooLarge(g),
          sender: _,
          ack: t,
          read: p,
        },
        l ? { selectedOptionHashes: h.selectedOptions } : null,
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
