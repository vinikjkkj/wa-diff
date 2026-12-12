__d(
  "WAWebVoipActionRequestOpenChat",
  [
    "WAWebCallUserJourneyInCallAction",
    "WAWebCallUserJourneyLogger",
    "WAWebChatEntryPoint",
    "WAWebCmd",
    "WAWebDrawerManager",
    "WAWebFindChatAction",
    "WAWebWamEnumSubSurface",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      (o("WAWebDrawerManager").DrawerManager.closeDrawerLeft(),
        o("WAWebFindChatAction")
          .findOrCreateLatestChat(e, "voipWindow")
          .then(function (e) {
            var t = e.chat;
            return o("WAWebCmd").Cmd.openChatBottom({
              chat: t,
              chatEntryPoint: o("WAWebChatEntryPoint").ChatEntryPoint
                .VoipWindow,
              skipSurfaceInterceptor: !0,
            });
          })
          .then(function (e) {
            e && (t == null || t());
          }));
    }
    function s(t) {
      t != null &&
        (o("WAWebCallUserJourneyInCallAction").logInCallAction(
          o("WAWebCallUserJourneyLogger").PARITY_CALL_ACTION_TYPE.OPEN_CHAT,
        ),
        o("WAWebCallUserJourneyInCallAction").logInCallAction(
          o("WAWebCallUserJourneyLogger").PARITY_CALL_ACTION_TYPE
            .MESSAGE_BUTTON_CALL_HEADER,
          o("WAWebWamEnumSubSurface").SUB_SURFACE.CALL_HEADER,
        ),
        e(t));
    }
    function u(t) {
      (o("WAWebCallUserJourneyInCallAction").logInCallAction(
        o("WAWebCallUserJourneyLogger").PARITY_CALL_ACTION_TYPE
          .MESSAGE_OTHER_FOCUS_VIEW,
        o("WAWebWamEnumSubSurface").SUB_SURFACE.MORE_MENU,
      ),
        e(t));
    }
    ((l.requestOpenChat = e),
      (l.openChatFromCall = s),
      (l.messageParticipantFromCall = u));
  },
  98,
);
