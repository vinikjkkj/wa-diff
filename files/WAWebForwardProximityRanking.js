__d(
  "WAWebForwardProximityRanking",
  [
    "WATimeUtils",
    "WAWebChatCollection",
    "WAWebContactProximityRanking",
    "WAWebContactProximityScorer",
    "WAWebGroupProximityRanking",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["nowTs"],
      s = ["nowTs"];
    async function u(e) {
      return (e === void 0 && (e = {}), p(await c(e)));
    }
    async function c(t) {
      var n = t === void 0 ? {} : t,
        r = n.nowTs,
        a = r === void 0 ? o("WATimeUtils").unixTime() : r,
        i = babelHelpers.objectWithoutPropertiesLoose(n, e),
        l = await Promise.all([
          o("WAWebContactProximityRanking").fetchAccountProximitySignals(a),
          o("WAWebGroupProximityRanking").ensureFreshGroupProximitySignals(a),
        ]),
        s = l[0],
        u = o("WAWebGroupProximityRanking").readGroupProximitySignals(a);
      return m(s, u, a, i);
    }
    function d(e) {
      var t = e === void 0 ? {} : e,
        n = t.nowTs,
        r = n === void 0 ? o("WATimeUtils").unixTime() : n,
        a = babelHelpers.objectWithoutPropertiesLoose(t, s),
        i = o("WAWebContactProximityRanking").getCachedAccountProximitySignals(
          r,
        );
      if (i == null) return null;
      var l = o("WAWebGroupProximityRanking").getCachedGroupProximitySignals(r);
      return l == null ? null : p(m(i, l, r, a));
    }
    function m(e, t, n, r) {
      var a = r.contactWeights,
        i =
          a === void 0
            ? o("WAWebContactProximityScorer").DEFAULT_PROXIMITY_WEIGHTS
            : a,
        l = r.groupWeights,
        s =
          l === void 0
            ? o("WAWebContactProximityScorer").DEFAULT_GROUP_PROXIMITY_WEIGHTS
            : l,
        u = Math.max.apply(
          Math,
          [0].concat(
            e.map(function (e) {
              var t = e.signals;
              return t.outgoingMessageCount;
            }),
            t.map(function (e) {
              var t = e.signals;
              return t.outgoingMessageCount;
            }),
          ),
        ),
        c = o("WAWebContactProximityRanking").rankAccountSignals(e, {
          maxOutgoingMessageCount: u,
          nowTs: n,
          weights: i,
        }),
        d = o("WAWebGroupProximityRanking").rankGroupSignals(t, {
          contactAccounts: c,
          maxOutgoingMessageCount: u,
          nowTs: n,
          weights: s,
        });
      return { contactAccounts: c, rankedGroups: d };
    }
    function p(e) {
      var t = e.contactAccounts,
        n = e.rankedGroups,
        r = new Map();
      for (var a of t) {
        var i,
          l = o("WAWebChatCollection").ChatCollection.getChatByAccountLid(
            a.accountLid,
          );
        if (!(l == null || l.isLocked || l.archive === !0)) {
          var s = {
            chatId: l.id,
            kind: "contact",
            lastActivityTs: (i = a.signals.lastMessageTs) != null ? i : 0,
            scoreTotal: a.score.total,
          };
          _(r, s);
        }
      }
      for (var u of n) {
        var c,
          d = {
            chatId: u.chatId,
            kind: "group",
            lastActivityTs: (c = u.signals.lastOwnMessageTs) != null ? c : 0,
            scoreTotal: u.score.total,
          };
        _(r, d);
      }
      return Array.from(r.values()).sort(f);
    }
    function _(e, t) {
      var n = t.chatId.toString(),
        r = e.get(n);
      (r == null || f(t, r) < 0) && e.set(n, t);
    }
    function f(e, t) {
      return e.scoreTotal !== t.scoreTotal
        ? t.scoreTotal - e.scoreTotal
        : e.lastActivityTs !== t.lastActivityTs
          ? t.lastActivityTs - e.lastActivityTs
          : e.chatId.toString() < t.chatId.toString()
            ? -1
            : 1;
    }
    ((l.rankForwardRecipientsByProximity = u),
      (l.rankForwardCandidates = c),
      (l.getCachedForwardProximityRanking = d));
  },
  98,
);
