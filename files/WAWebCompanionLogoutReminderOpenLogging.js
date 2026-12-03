__d(
  "WAWebCompanionLogoutReminderOpenLogging",
  [
    "WAWebCompanionLogoutReminderLogging",
    "WAWebCompanionLogoutReminderOpenSource",
    "WAWebSocketConstants",
    "WAWebSocketModel",
  ],
  function (t, n, r, o, a, i, l) {
    function e() {
      var e = new URL(window.location.href);
      e.searchParams.get(
        o("WAWebCompanionLogoutReminderOpenSource")
          .COMPANION_LOGOUT_REMINDER_OPEN_PARAM,
      ) === "1" &&
        (e.searchParams.delete(
          o("WAWebCompanionLogoutReminderOpenSource")
            .COMPANION_LOGOUT_REMINDER_OPEN_PARAM,
        ),
        window.history.replaceState(
          window.history.state,
          "",
          "" + e.pathname + e.search + e.hash,
        ),
        o(
          "WAWebCompanionLogoutReminderLogging",
        ).logCompanionLogoutReminderOpened("new_window"));
    }
    function s(e) {
      e ===
        o("WAWebCompanionLogoutReminderOpenSource")
          .COMPANION_LOGOUT_REMINDER_OPEN_SOURCE &&
        o("WAWebSocketModel").Socket.state ===
          o("WAWebSocketConstants").SOCKET_STATE.CONNECTED &&
        o(
          "WAWebCompanionLogoutReminderLogging",
        ).logCompanionLogoutReminderOpened("focused_tab");
    }
    ((l.handleCompanionLogoutReminderOpenParam = e),
      (l.handleNotificationInteractionSource = s));
  },
  98,
);
