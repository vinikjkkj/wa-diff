__d(
  "WAWebResolveLegacyEventDetails",
  [
    "WAWebDBMsgUtils",
    "WAWebFrontendMsgGetters",
    "WAWebKeepInChatMsgUtils",
    "WAWebLegacyEventDetailsProvenance",
    "WAWebMsgCollection",
    "WAWebMsgGetters",
    "WAWebMsgModel",
    "WAWebMsgType",
  ],
  function (t, n, r, o, a, i, l) {
    async function e(e, t) {
      var n = o("WAWebFrontendMsgGetters").getMaybeChatByMsgKey(e, !1);
      if (n == null || n.isLocked || (t == null ? void 0 : t.aborted) === !0)
        return null;
      var r = o("WAWebMsgCollection").MsgCollection.get(e);
      if (r == null) {
        var a = await o("WAWebDBMsgUtils").getMsgByMsgKey(e);
        if (a == null || n.isLocked || (t == null ? void 0 : t.aborted) === !0)
          return null;
        if (
          ((r = o("WAWebMsgCollection").MsgCollection.get(e)),
          r == null && a.type === o("WAWebMsgType").MSG_TYPE.EVENT_CREATION)
        ) {
          var i = new (o("WAWebMsgModel").Msg)(
            babelHelpers.extends({}, a, { search: !0 }),
          );
          if (
            o("WAWebMsgGetters").getEventInvalidated(i) ||
            o("WAWebKeepInChatMsgUtils").isExpiredAndNotKept(i)
          )
            return null;
          o("WAWebLegacyEventDetailsProvenance").markLegacyEventDetailsOnly(i);
          var l = o("WAWebMsgCollection").MsgCollection.add(i);
          r = l[0];
        }
      }
      if (
        r == null ||
        (t == null ? void 0 : t.aborted) === !0 ||
        n.isLocked ||
        o("WAWebMsgGetters").getEventInvalidated(r) ||
        o("WAWebKeepInChatMsgUtils").isExpiredAndNotKept(r)
      )
        return null;
      var s = o("WAWebFrontendMsgGetters").getAsEventCreation(r);
      return s == null || s.isEventCanceled ? null : { chat: n, message: s };
    }
    l.resolveLegacyEventDetails = e;
  },
  98,
);
