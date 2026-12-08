__d(
  "WAWebAiResponseViewedWamEvent",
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
          AiResponseViewed: [
            6604,
            {
              aiResponseViewedMoment: [
                1,
                o("WAWebWamEnumAiResponseViewedMomentType")
                  .AI_RESPONSE_VIEWED_MOMENT_TYPE,
              ],
              aiSessionId: [2, e.TYPES.STRING],
              botPromptType: [
                4,
                o("WAWebWamEnumBotPromptType").BOT_PROMPT_TYPE,
              ],
              botResponseType: [
                9,
                o("WAWebWamEnumBotResponseType").BOT_RESPONSE_TYPE,
              ],
              botType: [5, o("WAWebWamEnumBotType").BOT_TYPE],
              conversationThreadId: [13, e.TYPES.STRING],
              dedupKey: [12, e.TYPES.INTEGER],
              hashedResponseId: [6, e.TYPES.STRING],
              isCanonicalThread: [14, e.TYPES.BOOLEAN],
              isGreeting: [15, e.TYPES.BOOLEAN],
              metaAiConversationThreadId: [11, e.TYPES.STRING],
              msElapsedSincePrompt: [7, e.TYPES.INTEGER],
              rawBotEntryPoint: [8, e.TYPES.STRING],
              rawPromptEntryPoint: [10, e.TYPES.STRING],
            },
            [1, 1, 1],
            "regular",
          ],
        },
        { AiResponseViewed: [] },
      );
    l.AiResponseViewedWamEvent = s;
  },
  98,
);
