__d(
  "WAWebGroupProximityRanking",
  [
    "WATimeUtils",
    "WAWebChatCollection",
    "WAWebChatGroupUtils",
    "WAWebContactProximityScorer",
    "WAWebContactsAndGroupsSession",
    "WAWebFrontendChatGetters",
    "WAWebLidMigrationUtils",
    "WAWebQueryGroupProximitySignals",
    "WAWebUserUtils",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    var e = ["nowTs"],
      s = ["nowTs"],
      u = 50,
      c = 90 * o("WATimeUtils").DAY_SECONDS,
      d = 0.5,
      m = 14,
      p = o(
        "WAWebContactsAndGroupsSession",
      ).createContactsAndGroupsSessionValue(new Map()),
      _ = o(
        "WAWebContactsAndGroupsSession",
      ).createContactsAndGroupsSessionValue(null),
      f = o(
        "WAWebContactsAndGroupsSession",
      ).createContactsAndGroupsSessionValue(null);
    async function g(t) {
      var n = t === void 0 ? {} : t,
        r = n.nowTs,
        a = r === void 0 ? o("WATimeUtils").unixTime() : r,
        i = babelHelpers.objectWithoutPropertiesLoose(n, e);
      await y(a);
      var l = C(a);
      return $(l, babelHelpers.extends({ nowTs: a }, i));
    }
    function h(e) {
      var t = e === void 0 ? {} : e,
        n = t.nowTs,
        r = n === void 0 ? o("WATimeUtils").unixTime() : n,
        a = babelHelpers.objectWithoutPropertiesLoose(t, s),
        i = b(r);
      return i == null ? null : $(i, babelHelpers.extends({ nowTs: r }, a));
    }
    async function y(e) {
      await S(k(), e);
    }
    function C(e) {
      return v(k(), e);
    }
    function b(e) {
      var t = k();
      return E(t, e) ? v(t, e) : null;
    }
    function v(e, t) {
      var n = [];
      for (var r of e) {
        var o,
          a = (o = D(r, t)) == null ? void 0 : o.signals;
        a != null && n.push({ chat: r.chat, chatId: r.chatId, signals: a });
      }
      return n;
    }
    async function S(e, t) {
      for (var n = L(); _.get() != null; ) {
        var r = _.get();
        if (r == null) break;
        try {
          await r;
        } catch (e) {}
        if (f.get() !== n) return;
      }
      var o = e.filter(function (e) {
        return !T(e, t);
      });
      if (o.length !== 0) {
        var a = R(o, t, n);
        _.set(a);
        try {
          await a;
        } finally {
          _.get() === a && _.set(null);
        }
      }
    }
    async function R(e, t, n) {
      var r = await o(
        "WAWebQueryGroupProximitySignals",
      ).queryGroupProximitySignalsJob({
        chatIds: e.map(function (e) {
          var t = e.chatId;
          return t;
        }),
        countSinceTs: t - c,
      });
      f.get() === n && x(e, r, t);
    }
    function L() {
      var e = f.get();
      if (e != null) return e;
      var t = {};
      return (f.set(t), t);
    }
    function E(e, t) {
      if (e.length === 0) return !0;
      var n = 0;
      for (var r of e) D(r, t) != null && n++;
      return n > 0 && n / e.length >= d;
    }
    function k() {
      var e = [];
      for (var t of o("WAWebChatCollection").ChatCollection.getModelsArray()) {
        var n;
        I(t) &&
          e.push({
            chat: t,
            chatId: o("WAWebWidFactory").asGroupWidOrThrow(t.id),
            t: (n = t.t) != null ? n : 0,
          });
      }
      return e
        .sort(function (e, t) {
          return t.t - e.t;
        })
        .slice(0, u);
    }
    function I(e) {
      var t;
      if (
        !e.id.isGroup() ||
        e.isLocked ||
        e.archive === !0 ||
        !e.canSend ||
        o("WAWebChatGroupUtils").isSuspendedGroup(e) ||
        o("WAWebChatGroupUtils").isTerminatedGroup(e) ||
        o("WAWebFrontendChatGetters").getIsCommunity(e) ||
        !o("WAWebFrontendChatGetters").getShouldAppearInList(e)
      )
        return !1;
      var n = (t = e.groupMetadata) == null ? void 0 : t.participants;
      return !(n != null && n.length > 0 && !n.iAmMember());
    }
    function T(e, t) {
      var n;
      return ((n = D(e, t)) == null ? void 0 : n.t) === e.t;
    }
    function D(e, t) {
      var n = e.chatId,
        r = p.get().get(n.toString());
      return r != null && t - r.readTs < o("WATimeUtils").DAY_SECONDS
        ? r
        : null;
    }
    function x(e, t, n) {
      var r = new Map(
          e.map(function (e) {
            var t = e.chatId,
              n = e.t;
            return [t.toString(), n];
          }),
        ),
        o = new Map(p.get());
      for (var a of t) {
        var i = a.chatId,
          l = a.signals,
          s = i.toString(),
          u = r.get(s);
        u != null && o.set(s, { readTs: n, signals: l, t: u });
      }
      p.set(o);
    }
    function $(e, t) {
      var n = t.contactAccounts,
        r = n === void 0 ? [] : n,
        a = t.maxOutgoingMessageCount,
        i =
          a === void 0
            ? Math.max.apply(
                Math,
                [0].concat(
                  e.map(function (e) {
                    var t = e.signals;
                    return t.outgoingMessageCount;
                  }),
                ),
              )
            : a,
        l = t.nowTs,
        s = l === void 0 ? o("WATimeUtils").unixTime() : l,
        u = t.weights,
        c =
          u === void 0
            ? o("WAWebContactProximityScorer").DEFAULT_GROUP_PROXIMITY_WEIGHTS
            : u,
        d = P(r),
        p = Math.max.apply(
          Math,
          [m].concat(
            e.map(function (e) {
              var t = e.signals;
              return t.activeDayCount;
            }),
          ),
        );
      return e
        .map(function (e) {
          var t = e.chat,
            n = e.chatId,
            r = e.signals,
            a = babelHelpers.extends({}, r, { closeMemberAffinity: N(t, d) });
          return {
            chatId: n,
            score: o("WAWebContactProximityScorer").scoreGroupProximity({
              maxActiveDayCount: p,
              maxOutgoingMessageCount: i,
              nowTs: s,
              signals: a,
              weights: c,
            }),
            signals: a,
          };
        })
        .filter(function (e) {
          var t = e.score;
          return Number.isFinite(t.total) && t.total > 0;
        })
        .sort(M);
    }
    function P(e) {
      var t = new Map();
      for (var n of e) {
        var r = n.accountLid,
          o = n.score;
        Number.isFinite(o.affinity) &&
          o.affinity > 0 &&
          t.set(r.toString(), o.affinity);
      }
      return t;
    }
    function N(e, t) {
      var n,
        r = (n = e.groupMetadata) == null ? void 0 : n.participants;
      if (r == null || t.size === 0) return 0;
      var a = new Set(),
        i = [];
      for (var l of r.getModelsArray())
        if (!o("WAWebUserUtils").isMeAccount(l.id)) {
          var s = o("WAWebLidMigrationUtils").toUserLid(l.id);
          if (s != null) {
            var u = s.toString();
            if (!a.has(u)) {
              a.add(u);
              var c = t.get(u);
              c != null && i.push(c);
            }
          }
        }
      return o("WAWebContactProximityScorer").computeTopCloseMemberAffinity(i);
    }
    function M(e, t) {
      var n, r;
      if (e.score.total !== t.score.total) return t.score.total - e.score.total;
      var o = (n = e.signals.lastOwnMessageTs) != null ? n : 0,
        a = (r = t.signals.lastOwnMessageTs) != null ? r : 0;
      return o !== a
        ? a - o
        : e.chatId.toString() < t.chatId.toString()
          ? -1
          : 1;
    }
    ((l.rankGroupsByProximity = g),
      (l.getCachedGroupProximityRanking = h),
      (l.ensureFreshGroupProximitySignals = y),
      (l.readGroupProximitySignals = C),
      (l.getCachedGroupProximitySignals = b),
      (l.rankGroupSignals = $));
  },
  98,
);
