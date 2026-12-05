__d(
  "WAWebGroupAdminHubOpenGroupChatAction",
  [
    "WALogger",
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
    async function s(t, n, a) {
      a === void 0 &&
        (a = function () {
          return !0;
        });
      var i = n == null ? void 0 : n.drawerId,
        l = function () {
          return (
            o("WAWebChatCollection").ChatCollection.get(t.id) !== t ||
            !o("WAWebGroupAdminChats").isAdminGroupChat(t)
          );
        },
        s = function () {
          return (
            !a() ||
            (i != null && (n == null ? void 0 : n.isCurrentDrawer(i)) !== !0) ||
            l()
          );
        };
      if (!s())
        try {
          var u =
            o("WAWebFrontendChatGetters").getActive(t) ||
            (await o("WAWebCmd").Cmd.openChatFromUnread({
              chat: t,
              chatEntryPoint: o("WAWebChatEntryPoint").ChatEntryPoint
                .InfoDrawer,
              isSuperseded: s,
            }));
          if (
            !u ||
            !a() ||
            i == null ||
            n == null ||
            (n.isCurrentDrawer(i) && !l() && !(await n.closeDrawer(i)))
          )
            return;
          a() &&
            n.getCurrentDrawerId() == null &&
            o("WAWebFrontendChatGetters").getActive(t) &&
            !l() &&
            o("WAWebComposeBoxActions").ComposeBoxActions.focus(t);
        } catch (t) {
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[group-admin-hub] Failed to open the group chat",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("group-admin-hub-open-chat-failed");
        }
    }
    l.openGroupAdminHubChat = s;
  },
  98,
);
