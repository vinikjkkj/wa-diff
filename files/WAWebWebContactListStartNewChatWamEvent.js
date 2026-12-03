__d(
  "WAWebWebContactListStartNewChatWamEvent",
  [
    "WAWebWamCodegenUtils",
    "WAWebWamEnumWebContactListStartNewChatRankingOutcome",
    "WAWebWamEnumWebContactListStartNewChatType",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = (e = o("WAWebWamCodegenUtils")).defineEvents(
        {
          WebContactListStartNewChat: [
            4560,
            {
              dedupKey: [3, e.TYPES.INTEGER],
              unifiedSessionId: [4, e.TYPES.STRING],
              webContactListStartNewChatPosition: [5, e.TYPES.INTEGER],
              webContactListStartNewChatProximityRank: [6, e.TYPES.INTEGER],
              webContactListStartNewChatRankingOutcome: [
                7,
                o("WAWebWamEnumWebContactListStartNewChatRankingOutcome")
                  .WEB_CONTACT_LIST_START_NEW_CHAT_RANKING_OUTCOME,
              ],
              webContactListStartNewChatSearch: [1, e.TYPES.BOOLEAN],
              webContactListStartNewChatTimeToTapT: [8, e.TYPES.TIMER],
              webContactListStartNewChatType: [
                2,
                o("WAWebWamEnumWebContactListStartNewChatType")
                  .WEB_CONTACT_LIST_START_NEW_CHAT_TYPE,
              ],
            },
            [1, 1, 1],
            "regular",
          ],
        },
        { WebContactListStartNewChat: [] },
      );
    l.WebContactListStartNewChatWamEvent = s;
  },
  98,
);
