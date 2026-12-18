__d(
  "WAWebOpenSelfReminderAction",
  [
    "fbt",
    "WALogger",
    "WAWebAddonQueryUtils",
    "WAWebChatCollection",
    "WAWebChatEntryPoint",
    "WAWebChatLockUtils",
    "WAWebChatMessageSearch",
    "WAWebCmd",
    "WAWebDrawerManager",
    "WAWebMsgType",
    "WAWebOpenLastActiveChatAction",
    "WAWebToast.react",
    "WAWebToastManager",
    "getErrorSafe",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u,
      c = u || (u = o("react"));
    async function d(t) {
      var n = t.chat,
        a = t.fromSystemNotification,
        i = t.msgKey,
        l = t.originalMsgKey;
      (o("WAWebDrawerManager").DrawerManager.closeDrawerLeft(),
        o(
          "WAWebOpenLastActiveChatAction",
        ).cancelPendingLastActiveChatRestore());
      var s =
        l != null
          ? o("WAWebChatCollection").ChatCollection.get(l.remote)
          : null;
      if (
        l == null ||
        s == null ||
        !o("WAWebChatLockUtils").chatIsAccessible(s)
      ) {
        p(n, i, a);
        return;
      }
      try {
        var u,
          c = (await o("WAWebAddonQueryUtils").getParentMsgsByMsgKey([l])).get(
            l.toString(),
          );
        if (c == null) {
          m(s, a);
          return;
        }
        var d =
          (u = o("WAWebChatCollection").ChatCollection.get(c.id.remote)) != null
            ? u
            : s;
        o("WAWebChatLockUtils").chatIsAccessible(d)
          ? c.type === o("WAWebMsgType").MSG_TYPE.REVOKED
            ? m(d, a)
            : p(d, c.id, a)
          : p(n, i, a);
      } catch (t) {
        (o("WALogger")
          .ERROR(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[self_reminder] opening the original message failed",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("self-reminder-open-original-failed"),
          p(n, i, a));
      }
    }
    function m(e, t) {
      (o("WAWebCmd").Cmd.openChatBottom({
        chat: e,
        chatEntryPoint: o("WAWebChatEntryPoint").ChatEntryPoint.Notification,
        fromSystemNotification: t,
      }),
        o("WAWebToastManager").ToastManager.open(
          c.jsx(o("WAWebToast.react").Toast, { msg: s._(/*BTDS*/ "") }),
        ));
    }
    function p(e, t, n) {
      o("WAWebCmd").Cmd.openChatAt({
        chat: e,
        msgContext: o("WAWebChatMessageSearch").getSearchContext({
          chat: e,
          msgKey: t,
        }),
        chatEntryPoint: o("WAWebChatEntryPoint").ChatEntryPoint.Notification,
        fromSystemNotification: n,
      });
    }
    l.openSelfReminder = d;
  },
  226,
);
