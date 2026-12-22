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
      u = 0.5,
      c = o(
        "WAWebContactsAndGroupsSession",
      ).createContactsAndGroupsSessionValue(new Map()),
      d = o(
        "WAWebContactsAndGroupsSession",
      ).createContactsAndGroupsSessionValue(null),
      m = o(
        "WAWebContactsAndGroupsSession",
      ).createContactsAndGroupsSessionValue(null);
    async function p(e) {
      var t = e === void 0 ? {} : e,
        n = t.nowTs,
        r = n === void 0 ? o("WATimeUtils").unixTime() : n,
        a = t.weights,
        i =
          a === void 0
            ? o("WAWebContactProximityScorer").DEFAULT_PROXIMITY_WEIGHTS
            : a,
        l = await g(r);
      return I(l, { nowTs: r, weights: i });
    }
    function _(e) {
      var t = e === void 0 ? {} : e,
        n = t.nowTs,
        r = n === void 0 ? o("WATimeUtils").unixTime() : n,
        a = t.weights,
        i =
          a === void 0
            ? o("WAWebContactProximityScorer").DEFAULT_PROXIMITY_WEIGHTS
            : a,
        l = S(),
        s = function () {
          return I(T(l), { nowTs: r, weights: i });
        },
        u = function () {
          return l.every(function (e) {
            return L(e, r);
          });
        };
      return u()
        ? s()
        : y(l, r).then(function () {
            return u() ? s() : null;
          });
    }
    function f(e) {
      var t = e === void 0 ? {} : e,
        n = t.nowTs,
        r = n === void 0 ? o("WATimeUtils").unixTime() : n,
        a = t.weights,
        i =
          a === void 0
            ? o("WAWebContactProximityScorer").DEFAULT_PROXIMITY_WEIGHTS
            : a,
        l = h(r);
      return l == null ? null : I(l, { nowTs: r, weights: i });
    }
    async function g(e) {
      var t = S();
      return (await y(t, e), T(t));
    }
    function h(e) {
      var t = S();
      return v(t, e) ? T(t) : null;
    }
    async function y(e, t) {
      for (var n = b(); d.get() != null; ) {
        var r = d.get();
        if (r == null) break;
        try {
          await r;
        } catch (e) {}
        if (m.get() !== n) return;
      }
      var o = e.filter(function (e) {
        return !L(e, t);
      });
      if (o.length !== 0) {
        var a = C(o, t, n);
        d.set(a);
        try {
          await a;
        } finally {
          d.get() === a && d.set(null);
        }
      }
    }
    async function C(e, t, n) {
      var r = await o(
        "WAWebQueryContactProximitySignals",
      ).queryContactProximitySignalsJob({
        chatIds: e.map(function (e) {
          var t = e.chatId;
          return t;
        }),
        countSinceTs: t - s,
      });
      m.get() === n && k(e, r, t);
    }
    function b() {
      var e = m.get();
      if (e != null) return e;
      var t = {};
      return (m.set(t), t);
    }
    function v(e, t) {
      if (e.length === 0) return !0;
      var n = 0;
      for (var r of e) E(r, t) && n++;
      return n > 0 && n / e.length >= u;
    }
    function S() {
      var t = new Set(),
        n = [];
      for (var r of o("WAWebChatCollection").ChatCollection.getModelsArray()) {
        var a,
          i = r.accountLid;
        if (!(!R(r) || i == null)) {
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
    function R(e) {
      return (
        e.id.isRegularUser() &&
        o("WAWebSuggestibleContact").isSuggestibleContact(e.contact)
      );
    }
    function L(e, t) {
      var n;
      return (
        E(e, t) &&
        ((n = c.get().get(e.chatId.toString())) == null ? void 0 : n.t) === e.t
      );
    }
    function E(e, t) {
      var n = e.chatId,
        r = c.get().get(n.toString());
      return r != null && t - r.readTs < o("WATimeUtils").DAY_SECONDS;
    }
    function k(e, t, n) {
      var r = new Map(
          e.map(function (e) {
            var t = e.chatId,
              n = e.t;
            return [t.toString(), n];
          }),
        ),
        o = new Map(c.get());
      for (var a of t) {
        var i = a.chatId,
          l = a.signals,
          s = i.toString(),
          u = r.get(s);
        u != null && o.set(s, { readTs: n, signals: l, t: u });
      }
      c.set(o);
    }
    function I(e, t) {
      var n = t.maxOutgoingMessageCount,
        r =
          n === void 0
            ? Math.max.apply(
                Math,
                [0].concat(
                  e.map(function (e) {
                    var t = e.signals;
                    return t.outgoingMessageCount;
                  }),
                ),
              )
            : n,
        a = t.nowTs,
        i = t.weights;
      return e
        .map(function (e) {
          var t = e.accountLid,
            n = e.signals;
          return {
            accountLid: t,
            score: o("WAWebContactProximityScorer").scoreContactProximity({
              maxOutgoingMessageCount: r,
              nowTs: a,
              signals: n,
              weights: i,
            }),
            signals: n,
          };
        })
        .filter(function (e) {
          var t = e.score;
          return Number.isFinite(t.total) && t.total > 0;
        })
        .sort(x);
    }
    function T(e) {
      var t = c.get(),
        n = new Map();
      for (var r of e) {
        var o,
          a = r.accountLid,
          i = r.chatId,
          l = (o = t.get(i.toString())) == null ? void 0 : o.signals;
        if (l != null) {
          var s = a.toString(),
            u = n.get(s);
          n.set(s, { accountLid: a, signals: u == null ? l : D(u.signals, l) });
        }
      }
      return Array.from(n.values());
    }
    function D(e, t) {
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
    function x(e, t) {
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
    ((l.rankAccountsByProximity = p),
      (l.getCompleteContactProximityRanking = _),
      (l.getCachedProximityRanking = f),
      (l.fetchAccountProximitySignals = g),
      (l.getCachedAccountProximitySignals = h),
      (l.rankAccountSignals = I));
  },
  98,
);
