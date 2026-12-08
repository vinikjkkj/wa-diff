__d(
  "WAWebAiResponseViewedGenaiWamEvent",
  [
    "WAWebWamCodegenUtils",
    "WAWebWamEnumAiResponseViewedMomentType",
    "WAWebWamEnumBotPromptType",
    "WAWebWamEnumBotResponseType",
    "WAWebWamEnumBotType",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = (e = o("WAWebWamCodegenUtils")).defineEvents(
        {
          AiResponseViewedGenai: [
            6606,
            {
              aiResponseViewedMoment: [
                1,
                o("WAWebWamEnumAiResponseViewedMomentType")
                  .AI_RESPONSE_VIEWED_MOMENT_TYPE,
              ],
              botPromptType: [
                5,
                o("WAWebWamEnumBotPromptType").BOT_PROMPT_TYPE,
              ],
              botResponseId: [2, e.TYPES.STRING],
              botResponseType: [
                6,
                o("WAWebWamEnumBotResponseType").BOT_RESPONSE_TYPE,
              ],
              botType: [7, o("WAWebWamEnumBotType").BOT_TYPE],
              dedupKey: [8, e.TYPES.INTEGER],
              hashedAiSessionId: [3, e.TYPES.STRING],
              sElapsedSincePrompt: [4, e.TYPES.INTEGER],
            },
            [1, 1, 1],
            "regular",
          ],
        },
        { AiResponseViewedGenai: [] },
      );
    l.AiResponseViewedGenaiWamEvent = s;
  },
  98,
);
