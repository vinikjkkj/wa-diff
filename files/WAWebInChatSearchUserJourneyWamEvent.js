__d(
  "WAWebInChatSearchUserJourneyWamEvent",
  [
    "WAWebWamCodegenUtils",
    "WAWebWamEnumInChatSearchAction",
    "WAWebWamEnumInChatSearchUiSurface",
    "WAWebWamEnumMessageChatType",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = (e = o("WAWebWamCodegenUtils")).defineEvents(
        {
          InChatSearchUserJourney: [
            7950,
            {
              chatType: [6, o("WAWebWamEnumMessageChatType").MESSAGE_CHAT_TYPE],
              dedupKey: [5, e.TYPES.INTEGER],
              inChatSearchAction: [
                1,
                o("WAWebWamEnumInChatSearchAction").IN_CHAT_SEARCH_ACTION,
              ],
              inChatSearchFunnelId: [2, e.TYPES.STRING],
              inChatSearchSessionId: [3, e.TYPES.STRING],
              inChatSearchUiSurface: [
                4,
                o("WAWebWamEnumInChatSearchUiSurface")
                  .IN_CHAT_SEARCH_UI_SURFACE,
              ],
            },
            [1, 1, 1],
            "regular",
          ],
        },
        { InChatSearchUserJourney: [] },
      );
    l.InChatSearchUserJourneyWamEvent = s;
  },
  98,
);
