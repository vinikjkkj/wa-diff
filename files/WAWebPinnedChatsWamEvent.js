__d(
  "WAWebPinnedChatsWamEvent",
  [
    "WAWebWamCodegenUtils",
    "WAWebWamEnumPinnedChatsPremiumStatusType",
    "WAWebWamEnumPinnedChatsUnpinReasonType",
  ],
  function (t, n, r, o, a, i, l) {
    var e = o("WAWebWamCodegenUtils").defineEvents(
      {
        PinnedChats: [
          7630,
          {
            dedupKey: [3, o("WAWebWamCodegenUtils").TYPES.INTEGER],
            pinnedChatNumber: [1, o("WAWebWamCodegenUtils").TYPES.INTEGER],
            pinnedChatsPremiumStatus: [
              2,
              o("WAWebWamEnumPinnedChatsPremiumStatusType")
                .PINNED_CHATS_PREMIUM_STATUS_TYPE,
            ],
            pinnedChatsUnpinReason: [
              4,
              o("WAWebWamEnumPinnedChatsUnpinReasonType")
                .PINNED_CHATS_UNPIN_REASON_TYPE,
            ],
          },
          [1, 1, 1],
          "regular",
        ],
      },
      { PinnedChats: [] },
    );
    l.PinnedChatsWamEvent = e;
  },
  98,
);
