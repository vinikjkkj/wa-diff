__d(
  "WAWebStarMessageWamEvent",
  [
    "WAWebWamCodegenUtils",
    "WAWebWamEnumMediaType",
    "WAWebWamEnumMessageType",
    "WAWebWamEnumStarMessageEntryPoint",
  ],
  function (t, n, r, o, a, i, l) {
    var e = o("WAWebWamCodegenUtils").defineEvents(
      {
        StarMessage: [
          1936,
          {
            dedupKey: [4, o("WAWebWamCodegenUtils").TYPES.INTEGER],
            mediaType: [1, o("WAWebWamEnumMediaType").MEDIA_TYPE],
            messageType: [3, o("WAWebWamEnumMessageType").MESSAGE_TYPE],
            starMessageEntryPoint: [
              2,
              o("WAWebWamEnumStarMessageEntryPoint").STAR_MESSAGE_ENTRY_POINT,
            ],
          },
          [1, 1, 1],
          "regular",
        ],
      },
      { StarMessage: [] },
    );
    l.StarMessageWamEvent = e;
  },
  98,
);
