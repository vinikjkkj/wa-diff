__d(
  "WAWebForwardActionUserJourneyActionUtils",
  [
    "WAWebWamEnumForwardActionUserJourneyAction",
    "WAWebWamEnumTsSurface",
    "WAWebWamEnumUserJourneyChatType",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      return (
        e ===
          o("WAWebWamEnumForwardActionUserJourneyAction")
            .FORWARD_ACTION_USER_JOURNEY_ACTION
            .CONTEXT_MENU_SHOWN_WITH_FORWARD ||
        e ===
          o("WAWebWamEnumForwardActionUserJourneyAction")
            .FORWARD_ACTION_USER_JOURNEY_ACTION
            .CONTEXT_MENU_SHOWN_WITHOUT_FORWARD ||
        e ===
          o("WAWebWamEnumForwardActionUserJourneyAction")
            .FORWARD_ACTION_USER_JOURNEY_ACTION.FAST_FORWARD_BUTTON_TAPPED ||
        e ===
          o("WAWebWamEnumForwardActionUserJourneyAction")
            .FORWARD_ACTION_USER_JOURNEY_ACTION.SELECT_TAPPED_IN_CONTEXT_MENU ||
        e ===
          o("WAWebWamEnumForwardActionUserJourneyAction")
            .FORWARD_ACTION_USER_JOURNEY_ACTION.SELECT_TAPPED_IN_MORE_MENU
      );
    }
    function s(e) {
      return (
        e ===
          o("WAWebWamEnumForwardActionUserJourneyAction")
            .FORWARD_ACTION_USER_JOURNEY_ACTION.CANCEL_IN_FORWARD_TOOLBAR ||
        e ===
          o("WAWebWamEnumForwardActionUserJourneyAction")
            .FORWARD_ACTION_USER_JOURNEY_ACTION.CONTEXT_MENU_DISMISSED ||
        e ===
          o("WAWebWamEnumForwardActionUserJourneyAction")
            .FORWARD_ACTION_USER_JOURNEY_ACTION.FAST_FORWARD_BUTTON_TAPPED ||
        e ===
          o("WAWebWamEnumForwardActionUserJourneyAction")
            .FORWARD_ACTION_USER_JOURNEY_ACTION.FORWARD_TOOLBAR_DISMISSED
      );
    }
    function u(e) {
      return e.isUser()
        ? o("WAWebWamEnumUserJourneyChatType").USER_JOURNEY_CHAT_TYPE.INDIVIDUAL
        : e.isGroup()
          ? o("WAWebWamEnumUserJourneyChatType").USER_JOURNEY_CHAT_TYPE.GROUP
          : e.isNewsletter()
            ? o("WAWebWamEnumUserJourneyChatType").USER_JOURNEY_CHAT_TYPE
                .CHANNEL
            : null;
    }
    function c(e) {
      return e.isGroup()
        ? o("WAWebWamEnumTsSurface").TS_SURFACE.GROUP_CHAT
        : o("WAWebWamEnumTsSurface").TS_SURFACE.CHAT_THREAD;
    }
    ((l.isStartAction = e),
      (l.isEndAction = s),
      (l.getChatType = u),
      (l.getUiSurface = c));
  },
  98,
);
