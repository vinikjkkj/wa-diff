__d(
  "WAWebPowerAdminHubOpenMemberChatAction",
  [
    "WALogger",
    "WAWebChatEntryPoint",
    "WAWebComposeBoxActions",
    "WAWebOpenChatWithContactAction",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(e, t) {
      return o("WAWebOpenChatWithContactAction").openChatWithContact({
        chatEntryPoint: o("WAWebChatEntryPoint").ChatEntryPoint
          .GroupParticipant,
        findChatOrigin: "groupParticipantSearch",
        opts: {
          onOpened: function (n) {
            u(n, t);
          },
          skipComposeBoxFocus: !0,
        },
        targetId: e,
      });
    }
    async function u(t, n) {
      var a = n == null ? void 0 : n.drawerId;
      try {
        if (
          n != null &&
          a != null &&
          n.isCurrentDrawer(a) &&
          !(await n.closeDrawer(a))
        )
          return;
        (n == null ? void 0 : n.getCurrentDrawerId()) == null &&
          o("WAWebComposeBoxActions").ComposeBoxActions.focus(t);
      } catch (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[power-admin-hub] Failed to close Admin hub over a member chat",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("power-admin-hub-open-member-chat-close-failed");
      }
    }
    l.openPowerAdminHubMemberChat = s;
  },
  98,
);
