__d(
  "WAWebVoipChatPanelUtils",
  [
    "WAWebVoipActionRequestOpenChat",
    "WAWebVoipPopoutWindowState",
    "WAWebVoipUiManager",
    "WAWebVoipWindowConstants",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      (s(e),
        o("WAWebVoipUiManager").closeVoipUiPopoutWindow({ callEnded: !1 }));
    }
    function s(e) {
      try {
        var t;
        e == null ||
          (t = e.open("#", o("WAWebVoipPopoutWindowState").MAIN_WINDOW_NAME)) ==
            null ||
          t.focus();
      } catch (e) {}
    }
    function u(t, n, r) {
      (e(t), o("WAWebVoipActionRequestOpenChat").requestOpenChat(n, r));
    }
    function c(e) {
      if (e != null)
        try {
          var t = o("WAWebVoipWindowConstants").getChatPanelWindowWidth(
            e.outerWidth,
            e.innerWidth,
            e.screen.availWidth,
          );
          if (t <= e.outerWidth) return;
          e.resizeTo(t, e.outerHeight);
        } catch (e) {}
    }
    ((l.returnCallToMainWindow = e),
      (l.focusMainWindow = s),
      (l.returnCallAndOpenChat = u),
      (l.widenPopoutForChatPanel = c));
  },
  98,
);
