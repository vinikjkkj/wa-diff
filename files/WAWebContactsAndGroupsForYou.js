__d(
  "WAWebContactsAndGroupsForYou",
  [
    "WAWebChatCollection",
    "WAWebChatGetters",
    "WAWebContactsAndGroupsThisWeek",
    "WAWebFrontendChatGetters",
    "WAWebMsgCollection",
    "WAWebMsgGetters",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 20,
      s = 1e11,
      u = 1e3;
    function c() {
      return o("WAWebChatCollection").ChatCollection.filter(d);
    }
    function d(e) {
      return (
        e.hasUnreadMention &&
        !e.archive &&
        !e.isLocked &&
        !e.isReadOnly &&
        o("WAWebChatGetters").getIsGroup(e) &&
        !o("WAWebFrontendChatGetters").getIsCommunity(e)
      );
    }
    function m(e, t) {
      return e
        .flatMap(function (e) {
          return e.unreadMentionMetadata.unreadMentionCollection.map(
            function (t) {
              return { chat: e, msgKey: t.id, t: b(t.timestamp) };
            },
          );
        })
        .filter(function (e) {
          var n = e.t;
          return (
            t - n <=
            o("WAWebContactsAndGroupsThisWeek").ACTIVITY_WINDOW_IN_SECONDS
          );
        })
        .sort(function (e, t) {
          return t.t - e.t;
        });
    }
    function p(t, n, r) {
      var a = [],
        i = [],
        l = [],
        s = [];
      for (var u of t) {
        var c = u.chat,
          d = u.msgKey,
          m = u.t;
        if (s.length === e || _(a, m)) break;
        var p = o("WAWebMsgCollection").MsgCollection.get(d);
        if (p == null) {
          (l.push(d), n.has(d) || s.push(d));
          continue;
        }
        if (!h(p, r)) {
          var f = C(p);
          f != null ? a.push({ chat: c, kind: f, msg: p, t: p.t }) : i.push(d);
        }
      }
      return (
        a.sort(function (e, t) {
          return t.t - e.t;
        }),
        {
          items: a.slice(0, e),
          leftOutKeys: i,
          missingKeys: l,
          unloadedKeys: s,
        }
      );
    }
    function _(t, n) {
      if (t.length < e) return !1;
      var r = t
        .map(function (e) {
          var t = e.t;
          return t;
        })
        .sort(function (e, t) {
          return t - e;
        });
      return r[e - 1] > n;
    }
    function f(e) {
      var t = null;
      return (
        e.forEach(function (e) {
          var n = e.msg,
            r = g(n);
          r != null && (t == null || r < t) && (t = r);
        }),
        t
      );
    }
    function g(e) {
      return o("WAWebMsgGetters").getIsKept(e)
        ? null
        : o("WAWebMsgGetters").getEphemeralExpirationTimestamp(e);
    }
    function h(e, t) {
      var n = g(e);
      return n != null && n <= t;
    }
    function y(e) {
      return C(e) != null;
    }
    function C(e) {
      return o("WAWebMsgGetters").getRepliedToMyMessage(e)
        ? "reply"
        : o("WAWebMsgGetters").getHasMentionOfMe(e)
          ? "mention"
          : null;
    }
    function b(e) {
      return e == null ? 0 : e > s ? Math.floor(e / u) : e;
    }
    ((l.FOR_YOU_MAX_ITEMS = e),
      (l.FOR_YOU_MAX_AGE_SECONDS = o(
        "WAWebContactsAndGroupsThisWeek",
      ).ACTIVITY_WINDOW_IN_SECONDS),
      (l.getForYouChats = c),
      (l.getForYouRefs = m),
      (l.readForYou = p),
      (l.getNextForYouExpiry = f),
      (l.isForYouMessage = y));
  },
  98,
);
