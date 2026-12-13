__d(
  "WAWebPowerAdminHubOpenGroupChatAction",
  [
    "WALogger",
    "WAWebBoolFunc",
    "WAWebChatCollection",
    "WAWebChatEntryPoint",
    "WAWebCmd",
    "WAWebComposeBoxActions",
    "WAWebFrontendChatGetters",
    "WAWebGroupAdminChats",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s(t, n, a, i) {
      (a === void 0 && (a = o("WAWebBoolFunc").returnTrue),
        i === void 0 && (i = u));
      var l = n == null ? void 0 : n.drawerId,
        s = function () {
          return !i(t);
        },
        c = function () {
          return (
            !a() ||
            (l != null && (n == null ? void 0 : n.isCurrentDrawer(l)) !== !0) ||
            s()
          );
        };
      if (!c())
        try {
          var d =
            o("WAWebFrontendChatGetters").getActive(t) ||
            (await o("WAWebCmd").Cmd.openChatFromUnread({
              chat: t,
              chatEntryPoint: o("WAWebChatEntryPoint").ChatEntryPoint
                .InfoDrawer,
              isSuperseded: c,
            }));
          if (
            !d ||
            !a() ||
            l == null ||
            n == null ||
            (n.isCurrentDrawer(l) && !s() && !(await n.closeDrawer(l)))
          )
            return;
          a() &&
            n.getCurrentDrawerId() == null &&
            o("WAWebFrontendChatGetters").getActive(t) &&
            !s() &&
            o("WAWebComposeBoxActions").ComposeBoxActions.focus(t);
        } catch (t) {
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[power-admin-hub] Failed to open the chat",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("power-admin-hub-open-chat-failed");
        }
    }
    function u(e) {
      return (
        o("WAWebChatCollection").ChatCollection.get(e.id) === e &&
        o("WAWebGroupAdminChats").isAdminGroupChat(e)
      );
    }
    l.openPowerAdminHubChat = s;
  },
  98,
);
