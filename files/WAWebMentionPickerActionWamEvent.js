__d(
  "WAWebMentionPickerActionWamEvent",
  [
    "WAWebWamCodegenUtils",
    "WAWebWamEnumGroupTypeClient",
    "WAWebWamEnumMentionPickerRankingSource",
    "WAWebWamEnumMentionType",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = (e = o("WAWebWamCodegenUtils")).defineEvents(
        {
          MentionPickerAction: [
            7082,
            {
              dedupKey: [7, e.TYPES.INTEGER],
              groupSize: [1, e.TYPES.INTEGER],
              groupTypeClient: [
                2,
                o("WAWebWamEnumGroupTypeClient").GROUP_TYPE_CLIENT,
              ],
              isAGroup: [3, e.TYPES.BOOLEAN],
              mentionGroupId: [6, e.TYPES.STRING],
              mentionPickerRankingSource: [
                8,
                o("WAWebWamEnumMentionPickerRankingSource")
                  .MENTION_PICKER_RANKING_SOURCE,
              ],
              mentionPickerSelectedIndex: [9, e.TYPES.INTEGER],
              mentionPickerTimeToSelectMs: [10, e.TYPES.INTEGER],
              mentionPickerWasQueryEmpty: [11, e.TYPES.BOOLEAN],
              mentionType: [4, o("WAWebWamEnumMentionType").MENTION_TYPE],
              threadId: [5, e.TYPES.STRING],
            },
            [1, 1, 1],
            "regular",
          ],
        },
        { MentionPickerAction: [] },
      );
    l.MentionPickerActionWamEvent = s;
  },
  98,
);
