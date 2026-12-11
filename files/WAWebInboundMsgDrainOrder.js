__d(
  "WAWebInboundMsgDrainOrder",
  [
    "WAWebBotUtils",
    "WAWebInboundMsgChatIndex",
    "WAWebInboundMsgDrainActiveChat",
    "WAWebLidMigrationUtils",
    "WAWebThreadMetadata",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    var e = { chatKeys: [], tier: "fifo" },
      s = 20,
      u = [],
      c = new Map();
    function d(e) {
      var t = o(
        "WAWebInboundMsgDrainActiveChat",
      ).getInboundMsgDrainActiveChat();
      if (t != null && y(t) && !e(t))
        return { chatKeys: [t], tier: "active_chat" };
      var n = Array.from(c.keys()).filter(function (t) {
        return y(t) && !e(t);
      });
      if (n.length > 0) return { chatKeys: n, tier: "waiting_chat" };
      var r = o("WAWebInboundMsgChatIndex")
        .getChatsWithLiveInboundMsgs()
        .filter(function (t) {
          return b(t) && !e(t);
        });
      if (r.length > 0) return { chatKeys: r, tier: "live_chat" };
      var a = u.filter(function (t) {
        return y(t) && !e(t);
      });
      return a.length > 0 ? { chatKeys: a, tier: "startup_chat" } : null;
    }
    function m(e) {
      e.forEach(function (e) {
        var t;
        c.set(e, ((t = c.get(e)) != null ? t : 0) + 1);
      });
    }
    function p(e) {
      e.forEach(function (e) {
        var t,
          n = ((t = c.get(e)) != null ? t : 0) - 1;
        n <= 0 ? c.delete(e) : c.set(e, n);
      });
    }
    function _() {
      c.clear();
    }
    function f(t) {
      var n = C().filter(function (e) {
        return !t(e);
      });
      return n.length === 0 ? e : { chatKeys: n, tier: "recent_chat" };
    }
    function g() {
      u = Array.from(
        new Set(
          [].concat(
            o("WAWebInboundMsgChatIndex")
              .getChatsWithLiveInboundMsgs()
              .filter(b),
            C().slice(0, s),
          ),
        ),
      );
    }
    function h() {
      u = [];
    }
    function y(e) {
      return (
        o("WAWebInboundMsgChatIndex").hasQueuedInboundMsgs(e) &&
        o("WAWebInboundMsgChatIndex").precedesUnkeyedInboundMsgs(e)
      );
    }
    function C() {
      var e,
        t =
          (e = o("WAWebThreadMetadata").getOfflineThreadMetaPreview()) == null
            ? void 0
            : e.chatTimestamp;
      if (t == null) return [];
      var n = [];
      for (var r of o(
        "WAWebInboundMsgChatIndex",
      ).getChatsWithQueuedInboundMsgs()) {
        var a = b(r) ? v(t, r) : null;
        a != null && n.push({ chatKey: r, timestamp: a });
      }
      return n
        .sort(function (e, t) {
          return t.timestamp - e.timestamp;
        })
        .map(function (e) {
          var t = e.chatKey;
          return t;
        });
    }
    function b(e) {
      if (!o("WAWebInboundMsgChatIndex").precedesUnkeyedInboundMsgs(e))
        return !1;
      var t = o("WAWebWidFactory").createWid(e);
      return !o("WAWebBotUtils").isHatchBot(t) && !t.isStatus();
    }
    function v(e, t) {
      var n,
        r = o("WAWebWidFactory").createWid(t),
        a = o("WAWebLidMigrationUtils").shouldHaveAccountLid(r)
          ? o("WAWebLidMigrationUtils").toUserLid(r)
          : null;
      return (n = a != null ? e[a.toString({ legacy: !0 })] : null) != null
        ? n
        : e[r.toString({ legacy: !0 })];
    }
    ((l.FIFO_SELECTOR = e),
      (l.selectInboundMsgDrainVisibleChats = d),
      (l.addInboundMsgDrainWaitingChats = m),
      (l.removeInboundMsgDrainWaitingChats = p),
      (l.clearInboundMsgDrainWaitingChats = _),
      (l.selectInboundMsgDrainBacklogChats = f),
      (l.takeInboundMsgDrainStartupChats = g),
      (l.clearInboundMsgDrainStartupChats = h));
  },
  98,
);
