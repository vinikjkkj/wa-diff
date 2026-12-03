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
        a = t.msgKey,
        i = t.originalMsgKey;
      (o("WAWebDrawerManager").DrawerManager.closeDrawerLeft(),
        o(
          "WAWebOpenLastActiveChatAction",
        ).cancelPendingLastActiveChatRestore());
      var l =
        i != null
          ? o("WAWebChatCollection").ChatCollection.get(i.remote)
          : null;
      if (
        i == null ||
        l == null ||
        !o("WAWebChatLockUtils").chatIsAccessible(l)
      ) {
        p(n, a);
        return;
      }
      try {
        var s,
          u = (await o("WAWebAddonQueryUtils").getParentMsgsByMsgKey([i])).get(
            i.toString(),
          );
        if (u == null) {
          m(l);
          return;
        }
        var c =
          (s = o("WAWebChatCollection").ChatCollection.get(u.id.remote)) != null
            ? s
            : l;
        o("WAWebChatLockUtils").chatIsAccessible(c)
          ? u.type === o("WAWebMsgType").MSG_TYPE.REVOKED
            ? m(c)
            : p(c, u.id)
          : p(n, a);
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
          p(n, a));
      }
    }
    function m(e) {
      (o("WAWebCmd").Cmd.openChatBottom({
        chat: e,
        chatEntryPoint: o("WAWebChatEntryPoint").ChatEntryPoint.Notification,
      }),
        o("WAWebToastManager").ToastManager.open(
          c.jsx(o("WAWebToast.react").Toast, { msg: s._(/*BTDS*/ "") }),
        ));
    }
    function p(e, t) {
      o("WAWebCmd").Cmd.openChatAt({
        chat: e,
        msgContext: o("WAWebChatMessageSearch").getSearchContext({
          chat: e,
          msgKey: t,
        }),
        chatEntryPoint: o("WAWebChatEntryPoint").ChatEntryPoint.Notification,
      });
    }
    l.openSelfReminder = d;
  },
  226,
);
