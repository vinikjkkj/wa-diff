__d(
  "WAWebAiResponseUserJourneyGenaiWamEvent",
  ["WAWebWamCodegenUtils", "WAWebWamEnumAiResponseActionTypes"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = (e = o("WAWebWamCodegenUtils")).defineEvents(
        {
          AiResponseUserJourneyGenai: [
            8554,
            {
              aiResponseActionType: [
                1,
                o("WAWebWamEnumAiResponseActionTypes").AI_RESPONSE_ACTION_TYPES,
              ],
              botResponseCnt: [2, e.TYPES.INTEGER],
              botResponseId: [3, e.TYPES.STRING],
              dedupKey: [5, e.TYPES.INTEGER],
              fbid: [4, e.TYPES.STRING],
            },
            [1, 1, 1],
            "regular",
          ],
        },
        { AiResponseUserJourneyGenai: [] },
      );
    l.AiResponseUserJourneyGenaiWamEvent = s;
  },
  98,
);
