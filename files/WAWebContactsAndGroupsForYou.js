__d(
  "WAWebContactsAndGroupsForYou",
  [
    "WATimeUtils",
    "WAWebChatCollection",
    "WAWebChatGetters",
    "WAWebFrontendChatGetters",
    "WAWebMsgCollection",
    "WAWebMsgGetters",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 20,
      s = 3,
      u = s * o("WATimeUtils").DAY_SECONDS,
      c = 1e11,
      d = 1e3;
    function m() {
      return o("WAWebChatCollection").ChatCollection.filter(p);
    }
    function p(e) {
      return (
        e.hasUnreadMention &&
        !e.archive &&
        !e.isLocked &&
        !e.isReadOnly &&
        o("WAWebChatGetters").getIsGroup(e) &&
        !o("WAWebFrontendChatGetters").getIsCommunity(e)
      );
    }
    function _(e, t) {
      return e
        .flatMap(function (e) {
          return e.unreadMentionMetadata.unreadMentionCollection.map(
            function (t) {
              return { chat: e, msgKey: t.id, t: v(t.timestamp) };
            },
          );
        })
        .filter(function (e) {
          var n = e.t;
          return t - n <= u;
        })
        .sort(function (e, t) {
          return t.t - e.t;
        });
    }
    function f(t, n, r) {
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
        if (!y(m, r)) {
          var p = b(m);
          p != null ? a.push({ chat: c, kind: p, msg: m, t: m.t }) : i.push(d);
        }
      }
      return { items: a, leftOutKeys: i, missingKeys: l, unloadedKeys: s };
    }
    function g(e) {
      var t = null;
      return (
        e.forEach(function (e) {
          var n = e.msg,
            r = h(n);
          r != null && (t == null || r < t) && (t = r);
        }),
        t
      );
    }
    function h(e) {
      return o("WAWebMsgGetters").getIsKept(e)
        ? null
        : o("WAWebMsgGetters").getEphemeralExpirationTimestamp(e);
    }
    function y(e, t) {
      var n = h(e);
      return n != null && n <= t;
    }
    function C(e) {
      return b(e) != null;
    }
    function b(e) {
      return o("WAWebMsgGetters").getRepliedToMyMessage(e)
        ? "reply"
        : o("WAWebMsgGetters").getHasMentionOfMe(e)
          ? "mention"
          : null;
    }
    function v(e) {
      return e == null ? 0 : e > c ? Math.floor(e / d) : e;
    }
    ((l.FOR_YOU_MAX_ITEMS = e),
      (l.FOR_YOU_MAX_AGE_SECONDS = u),
      (l.getForYouChats = m),
      (l.getForYouRefs = _),
      (l.readForYou = f),
      (l.getNextForYouExpiry = g),
      (l.isForYouMessage = C));
  },
  98,
);
