__d(
  "WAWebContactProximityRanking",
  [
    "WATimeUtils",
    "WAWebChatCollection",
    "WAWebContactProximityScorer",
    "WAWebContactProximityTimestamps",
    "WAWebContactsAndGroupsSession",
    "WAWebQueryContactProximitySignals",
    "WAWebSuggestibleContact",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 100,
      s = 90 * o("WATimeUtils").DAY_SECONDS,
      u = o(
        "WAWebContactsAndGroupsSession",
      ).createContactsAndGroupsSessionValue(new Map());
    async function c(e) {
      var t = e === void 0 ? {} : e,
        n = t.nowTs,
        r = n === void 0 ? o("WATimeUtils").unixTime() : n,
        a = t.weights,
        i =
          a === void 0
            ? o("WAWebContactProximityScorer").DEFAULT_PROXIMITY_WEIGHTS
            : a,
        l = m(),
        u = l.filter(function (e) {
          return !_(e, r);
        });
      if (u.length > 0) {
        var c = await o(
          "WAWebQueryContactProximitySignals",
        ).queryContactProximitySignalsJob({
          chatIds: u.map(function (e) {
            var t = e.chatId;
            return t;
          }),
          countSinceTs: r - s,
        });
        g(u, c, r);
      }
      return h(l, r, i);
    }
    function d(e) {
      var t = e === void 0 ? {} : e,
        n = t.nowTs,
        r = n === void 0 ? o("WATimeUtils").unixTime() : n,
        a = t.weights,
        i =
          a === void 0
            ? o("WAWebContactProximityScorer").DEFAULT_PROXIMITY_WEIGHTS
            : a,
        l = m();
      return l.every(function (e) {
        return f(e, r);
      })
        ? h(l, r, i)
        : null;
    }
    function m() {
      var t = new Set(),
        n = [];
      for (var r of o("WAWebChatCollection").ChatCollection.getModelsArray()) {
        var a,
          i = r.accountLid;
        if (!(!p(r) || i == null)) {
          if (r.isLocked) {
            t.add(i.toString());
            continue;
          }
          n.push({
            accountLid: i,
            chatId: o("WAWebWidFactory").asUserWidOrThrow(r.id),
            t: (a = r.t) != null ? a : 0,
          });
        }
      }
      return n
        .filter(function (e) {
          var n = e.accountLid;
          return !t.has(n.toString());
        })
        .sort(function (e, t) {
          return t.t - e.t;
        })
        .slice(0, e);
    }
    function p(e) {
      return (
        e.id.isRegularUser() &&
        o("WAWebSuggestibleContact").isSuggestibleContact(e.contact)
      );
    }
    function _(e, t) {
      var n;
      return (
        f(e, t) &&
        ((n = u.get().get(e.chatId.toString())) == null ? void 0 : n.t) === e.t
      );
    }
    function f(e, t) {
      var n = e.chatId,
        r = u.get().get(n.toString());
      return r != null && t - r.readTs < o("WATimeUtils").DAY_SECONDS;
    }
    function g(e, t, n) {
      var r = new Map(
          e.map(function (e) {
            var t = e.chatId,
              n = e.t;
            return [t.toString(), n];
          }),
        ),
        o = new Map(u.get());
      for (var a of t) {
        var i = a.chatId,
          l = a.signals,
          s = i.toString(),
          c = r.get(s);
        c != null && o.set(s, { readTs: n, signals: l, t: c });
      }
      u.set(o);
    }
    function h(e, t, n) {
      var r = y(e),
        a = Math.max.apply(
          Math,
          [0].concat(
            r.map(function (e) {
              var t = e.signals;
              return t.outgoingMessageCount;
            }),
          ),
        );
      return r
        .map(function (e) {
          var r = e.accountLid,
            i = e.signals;
          return {
            accountLid: r,
            score: o("WAWebContactProximityScorer").scoreContactProximity({
              maxOutgoingMessageCount: a,
              nowTs: t,
              signals: i,
              weights: n,
            }),
            signals: i,
          };
        })
        .filter(function (e) {
          var t = e.score;
          return Number.isFinite(t.total) && t.total > 0;
        })
        .sort(b);
    }
    function y(e) {
      var t = u.get(),
        n = new Map();
      for (var r of e) {
        var o,
          a = r.accountLid,
          i = r.chatId,
          l = (o = t.get(i.toString())) == null ? void 0 : o.signals;
        if (l != null) {
          var s = a.toString(),
            c = n.get(s);
          n.set(s, { accountLid: a, signals: c == null ? l : C(c.signals, l) });
        }
      }
      return Array.from(n.values());
    }
    function C(e, t) {
      return {
        firstMessageTs: o("WAWebContactProximityTimestamps").earlierTs(
          e.firstMessageTs,
          t.firstMessageTs,
        ),
        incomingMessageCount: e.incomingMessageCount + t.incomingMessageCount,
        lastMessageTs: o("WAWebContactProximityTimestamps").laterTs(
          e.lastMessageTs,
          t.lastMessageTs,
        ),
        outgoingMessageCount: e.outgoingMessageCount + t.outgoingMessageCount,
      };
    }
    function b(e, t) {
      var n, r;
      if (e.score.total !== t.score.total) return t.score.total - e.score.total;
      var o = (n = e.signals.lastMessageTs) != null ? n : 0,
        a = (r = t.signals.lastMessageTs) != null ? r : 0;
      return o !== a
        ? a - o
        : e.accountLid.toString() < t.accountLid.toString()
          ? -1
          : 1;
    }
    ((l.rankAccountsByProximity = c), (l.getCachedProximityRanking = d));
  },
  98,
);
