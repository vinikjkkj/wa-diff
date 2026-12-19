__d(
  "WAWebUserJourneyChatType",
  ["WAWebWamEnumUserJourneyChatType"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return e == null
        ? null
        : e.isUser()
          ? o("WAWebWamEnumUserJourneyChatType").USER_JOURNEY_CHAT_TYPE
              .INDIVIDUAL
          : e.isGroup()
            ? o("WAWebWamEnumUserJourneyChatType").USER_JOURNEY_CHAT_TYPE.GROUP
            : e.isNewsletter()
              ? o("WAWebWamEnumUserJourneyChatType").USER_JOURNEY_CHAT_TYPE
                  .CHANNEL
              : null;
    }
    l.getChatType = e;
  },
  98,
);
