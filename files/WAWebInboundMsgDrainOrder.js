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
      u = [];
    function c(e) {
      var t = o(
        "WAWebInboundMsgDrainActiveChat",
      ).getInboundMsgDrainActiveChat();
      if (t != null && f(t) && !e(t))
        return { chatKeys: [t], tier: "active_chat" };
      var n = o("WAWebInboundMsgChatIndex")
        .getChatsWithLiveInboundMsgs()
        .filter(function (t) {
          return h(t) && !e(t);
        });
      if (n.length > 0) return { chatKeys: n, tier: "live_chat" };
      var r = u.filter(function (t) {
        return f(t) && !e(t);
      });
      return r.length > 0 ? { chatKeys: r, tier: "startup_chat" } : null;
    }
    function d(t) {
      var n = g().filter(function (e) {
        return !t(e);
      });
      return n.length === 0 ? e : { chatKeys: n, tier: "recent_chat" };
    }
    function m() {
      u = Array.from(
        new Set(
          [].concat(
            o("WAWebInboundMsgChatIndex")
              .getChatsWithLiveInboundMsgs()
              .filter(h),
            g().slice(0, s),
          ),
        ),
      );
    }
    function p() {
      return u.some(o("WAWebInboundMsgChatIndex").hasQueuedInboundMsgs);
    }
    function _() {
      u = [];
    }
    function f(e) {
      return (
        o("WAWebInboundMsgChatIndex").hasQueuedInboundMsgs(e) &&
        o("WAWebInboundMsgChatIndex").precedesUnkeyedInboundMsgs(e)
      );
    }
    function g() {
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
        var a = h(r) ? y(t, r) : null;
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
    function h(e) {
      if (!o("WAWebInboundMsgChatIndex").precedesUnkeyedInboundMsgs(e))
        return !1;
      var t = o("WAWebWidFactory").createWid(e);
      return !o("WAWebBotUtils").isHatchBot(t) && !t.isStatus();
    }
    function y(e, t) {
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
      (l.selectInboundMsgDrainVisibleChats = c),
      (l.selectInboundMsgDrainBacklogChats = d),
      (l.takeInboundMsgDrainStartupChats = m),
      (l.hasQueuedInboundMsgDrainStartupChats = p),
      (l.clearInboundMsgDrainStartupChats = _));
  },
  98,
);
