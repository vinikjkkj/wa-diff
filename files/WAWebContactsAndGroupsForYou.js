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
              return { chat: e, msgKey: t.id, t: C(t.timestamp) };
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
          d = u.msgKey;
        if (a.length === e || s.length === e) break;
        var m = o("WAWebMsgCollection").MsgCollection.get(d);
        if (m == null) {
          (l.push(d), n.has(d) || s.push(d));
          continue;
        }
        if (!g(m, r)) {
          var p = y(m);
          p != null ? a.push({ chat: c, kind: p, msg: m, t: m.t }) : i.push(d);
        }
      }
      return { items: a, leftOutKeys: i, missingKeys: l, unloadedKeys: s };
    }
    function _(e) {
      var t = null;
      return (
        e.forEach(function (e) {
          var n = e.msg,
            r = f(n);
          r != null && (t == null || r < t) && (t = r);
        }),
        t
      );
    }
    function f(e) {
      return o("WAWebMsgGetters").getIsKept(e)
        ? null
        : o("WAWebMsgGetters").getEphemeralExpirationTimestamp(e);
    }
    function g(e, t) {
      var n = f(e);
      return n != null && n <= t;
    }
    function h(e) {
      return y(e) != null;
    }
    function y(e) {
      return o("WAWebMsgGetters").getRepliedToMyMessage(e)
        ? "reply"
        : o("WAWebMsgGetters").getHasMentionOfMe(e)
          ? "mention"
          : null;
    }
    function C(e) {
      return e == null ? 0 : e > s ? Math.floor(e / u) : e;
    }
    ((l.FOR_YOU_MAX_ITEMS = e),
      (l.FOR_YOU_MAX_AGE_SECONDS = o(
        "WAWebContactsAndGroupsThisWeek",
      ).ACTIVITY_WINDOW_IN_SECONDS),
      (l.getForYouChats = c),
      (l.getForYouRefs = m),
      (l.readForYou = p),
      (l.getNextForYouExpiry = _),
      (l.isForYouMessage = h));
  },
  98,
);
