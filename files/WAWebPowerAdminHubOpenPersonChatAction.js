__d(
  "WAWebPowerAdminHubOpenPersonChatAction",
  [
    "WALogger",
    "WAWebChatEntryPoint",
    "WAWebComposeBoxActions",
    "WAWebFrontendChatGetters",
    "WAWebOpenChatWithContactAction",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    function s(e, t) {
      var n = t == null ? void 0 : t.drawerId;
      return o("WAWebOpenChatWithContactAction").openChatWithContact({
        chatEntryPoint: o("WAWebChatEntryPoint").ChatEntryPoint.ContactInfo,
        findChatOrigin: "powerAdminHub",
        opts: {
          onOpened: function (r) {
            u(r, t, n);
          },
          skipComposeBoxFocus: !0,
        },
        targetId: e,
      });
    }
    async function u(t, n, a) {
      try {
        if (
          n != null &&
          a != null &&
          n.isCurrentDrawer(a) &&
          !(await n.closeDrawer(a))
        )
          return;
        (n == null ? void 0 : n.getCurrentDrawerId()) == null &&
          o("WAWebFrontendChatGetters").getActive(t) &&
          o("WAWebComposeBoxActions").ComposeBoxActions.focus(t);
      } catch (t) {
        o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[power-admin-hub] Failed to close Admin hub over a person chat",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .sendLogs("power-admin-hub-open-person-chat-close-failed");
      }
    }
    l.openPowerAdminHubPersonChat = s;
  },
  98,
);
