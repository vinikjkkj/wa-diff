__d(
  "WAWebPollsDbUtils",
  ["invariant", "WAWebPollOptionHashUtils", "nullthrows"],
  function (t, n, r, o, a, i, l, s) {
    function e(e) {
      return e == null
        ? void 0
        : e.map(function (e) {
            var t = e.addOptionMsgKey,
              n = e.addOptionMsgT,
              r = e.authoredIndex,
              o = e.hash,
              a = e.localId,
              i = e.name;
            return o != null
              ? {
                  name: i,
                  hash: o,
                  addOptionMsgKey: t,
                  localId: a,
                  addOptionMsgT: n,
                  authoredIndex: r,
                }
              : {
                  name: i,
                  addOptionMsgKey: t,
                  localId: a,
                  addOptionMsgT: n,
                  authoredIndex: r,
                };
          });
    }
    function u(e) {
      var t,
        n = (t = e == null ? void 0 : e.pollVotes) != null ? t : [],
        r =
          n == null
            ? void 0
            : n
                .slice()
                .sort(function (e, t) {
                  return e.option.localId - t.option.localId;
                })
                .map(function (e, t) {
                  var n = e.option,
                    r = e.optionVoteCount;
                  return (
                    n.localId === t || s(0, 59784),
                    { option: { name: n.name }, optionVoteCount: r }
                  );
                });
      return { pollVotes: r };
    }
    function c(e) {
      return e == null
        ? void 0
        : e.map(function (e, t) {
            var n = e.addOptionMsgKey,
              a = e.addOptionMsgT,
              i = e.authoredIndex,
              l = e.hash,
              s = e.localId,
              u = e.name;
            return l == null
              ? {
                  name: r("nullthrows")(u),
                  localId: s != null ? s : t,
                  addOptionMsgKey: n,
                  addOptionMsgT: a,
                  authoredIndex: i,
                }
              : {
                  name: r("nullthrows")(u),
                  localId: s != null ? s : t,
                  hash: o(
                    "WAWebPollOptionHashUtils",
                  ).createOptionHashHexFromString(l),
                  addOptionMsgKey: n,
                  addOptionMsgT: a,
                  authoredIndex: i,
                };
          });
    }
    function d(e) {
      return e != null ? { name: e, localId: -1 } : null;
    }
    function m(e) {
      var t,
        n = (t = e == null ? void 0 : e.pollVotes) != null ? t : [],
        o =
          n == null
            ? void 0
            : n.map(function (e, t) {
                var n = e.option,
                  o = e.optionVoteCount;
                return {
                  option: {
                    name: r("nullthrows")(n == null ? void 0 : n.name),
                    localId: t,
                  },
                  optionVoteCount: r("nullthrows")(o),
                };
              });
      return { pollVotes: o };
    }
    ((l.compressPollOptions = e),
      (l.compressPollVotesSnapshot = u),
      (l.expandPollOptions = c),
      (l.expandPollAddedOption = d),
      (l.expandPollVotesSnapshot = m));
  },
  98,
);
