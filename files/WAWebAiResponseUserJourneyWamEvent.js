__d(
  "WAWebAiResponseUserJourneyWamEvent",
  [
    "WAWebWamCodegenUtils",
    "WAWebWamEnumAiArtifactType",
    "WAWebWamEnumAiResponseActionTypes",
    "WAWebWamEnumAiResponseUserJourneyThreadType",
    "WAWebWamEnumBotMessageResponseType",
    "WAWebWamEnumBotMessageTypes",
    "WAWebWamEnumBotStopActorRole",
    "WAWebWamEnumBotStopOutcome",
    "WAWebWamEnumClientGroupSizeBucket",
    "WAWebWamEnumForwardSource",
    "WAWebWamEnumMediaType",
    "WAWebWamEnumReadAloudControl",
    "WAWebWamEnumReadAloudEndReason",
    "WAWebWamEnumReadAloudErrorMessage",
    "WAWebWamEnumReadAloudErrorStage",
    "WAWebWamEnumReadAloudErrorType",
    "WAWebWamEnumReadAloudPlayType",
    "WAWebWamEnumReadAloudSpeed",
    "WAWebWamEnumReadAloudStallEnd",
    "WAWebWamEnumReadAloudState",
    "WAWebWamEnumReadAloudVariant",
    "WAWebWamEnumTsSurface",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = (e = o("WAWebWamCodegenUtils")).defineEvents(
        {
          AiResponseUserJourney: [
            6602,
            {
              aiArtifactCount: [45, e.TYPES.INTEGER],
              aiArtifactType: [
                46,
                o("WAWebWamEnumAiArtifactType").AI_ARTIFACT_TYPE,
              ],
              aiArtifactTypeCounts: [47, e.TYPES.STRING],
              aiMessageMediaType: [40, o("WAWebWamEnumMediaType").MEDIA_TYPE],
              aiResponseActionType: [
                1,
                o("WAWebWamEnumAiResponseActionTypes").AI_RESPONSE_ACTION_TYPES,
              ],
              aiResponseMediaTypeCnts: [41, e.TYPES.STRING],
              aiSessionId: [2, e.TYPES.STRING],
              aiSrToUrTransformerVersion: [54, e.TYPES.INTEGER],
              appSessionId: [19, e.TYPES.STRING],
              botEntryPointOrigin: [31, e.TYPES.STRING],
              botMessageResponseType: [
                29,
                o("WAWebWamEnumBotMessageResponseType")
                  .BOT_MESSAGE_RESPONSE_TYPE,
              ],
              botMessageType: [
                4,
                o("WAWebWamEnumBotMessageTypes").BOT_MESSAGE_TYPES,
              ],
              botResponseCnt: [30, e.TYPES.INTEGER],
              botStopActorRole: [
                49,
                o("WAWebWamEnumBotStopActorRole").BOT_STOP_ACTOR_ROLE,
              ],
              botStopOutcome: [
                50,
                o("WAWebWamEnumBotStopOutcome").BOT_STOP_OUTCOME,
              ],
              botStopResolutionMs: [51, e.TYPES.TIMER],
              conversationThreadId: [52, e.TYPES.STRING],
              currentGroupSize: [
                32,
                o("WAWebWamEnumClientGroupSizeBucket").CLIENT_GROUP_SIZE_BUCKET,
              ],
              currentThreadType: [
                33,
                o("WAWebWamEnumAiResponseUserJourneyThreadType")
                  .AI_RESPONSE_USER_JOURNEY_THREAD_TYPE,
              ],
              dedupKey: [48, e.TYPES.INTEGER],
              destinationGroupSize: [
                34,
                o("WAWebWamEnumClientGroupSizeBucket").CLIENT_GROUP_SIZE_BUCKET,
              ],
              destinationThreadType: [
                35,
                o("WAWebWamEnumAiResponseUserJourneyThreadType")
                  .AI_RESPONSE_USER_JOURNEY_THREAD_TYPE,
              ],
              deviceLanguage: [20, e.TYPES.STRING],
              directForwardedResponseCnt: [36, e.TYPES.INTEGER],
              directResponseCnt: [37, e.TYPES.INTEGER],
              forwardScore: [38, e.TYPES.INTEGER],
              forwardSource: [
                28,
                o("WAWebWamEnumForwardSource").FORWARD_SOURCE,
              ],
              isCanonicalThread: [53, e.TYPES.BOOLEAN],
              messageKeyHash: [18, e.TYPES.STRING],
              metaAiConversationThreadId: [43, e.TYPES.STRING],
              nonSearchCnt: [24, e.TYPES.INTEGER],
              rawBotEntryPoint: [5, e.TYPES.STRING],
              readAloudControl: [
                55,
                o("WAWebWamEnumReadAloudControl").READ_ALOUD_CONTROL,
              ],
              readAloudDurationMs: [56, e.TYPES.INTEGER],
              readAloudEndReason: [
                57,
                o("WAWebWamEnumReadAloudEndReason").READ_ALOUD_END_REASON,
              ],
              readAloudErrorCode: [58, e.TYPES.STRING],
              readAloudErrorMessage: [
                59,
                o("WAWebWamEnumReadAloudErrorMessage").READ_ALOUD_ERROR_MESSAGE,
              ],
              readAloudErrorStage: [
                60,
                o("WAWebWamEnumReadAloudErrorStage").READ_ALOUD_ERROR_STAGE,
              ],
              readAloudErrorType: [
                61,
                o("WAWebWamEnumReadAloudErrorType").READ_ALOUD_ERROR_TYPE,
              ],
              readAloudFirstAudioMs: [62, e.TYPES.TIMER],
              readAloudListenedMs: [63, e.TYPES.TIMER],
              readAloudPlayType: [
                64,
                o("WAWebWamEnumReadAloudPlayType").READ_ALOUD_PLAY_TYPE,
              ],
              readAloudPositionMs: [65, e.TYPES.INTEGER],
              readAloudSeekFromMs: [66, e.TYPES.INTEGER],
              readAloudSeekToMs: [67, e.TYPES.INTEGER],
              readAloudSpeed: [
                68,
                o("WAWebWamEnumReadAloudSpeed").READ_ALOUD_SPEED,
              ],
              readAloudStallEnd: [
                69,
                o("WAWebWamEnumReadAloudStallEnd").READ_ALOUD_STALL_END,
              ],
              readAloudStallMs: [70, e.TYPES.TIMER],
              readAloudState: [
                71,
                o("WAWebWamEnumReadAloudState").READ_ALOUD_STATE,
              ],
              readAloudVariant: [
                72,
                o("WAWebWamEnumReadAloudVariant").READ_ALOUD_VARIANT,
              ],
              searchCnt: [25, e.TYPES.INTEGER],
              searchPlusCnt: [26, e.TYPES.INTEGER],
              secondaryForwardedResponseCnt: [39, e.TYPES.INTEGER],
              uiSurface: [21, o("WAWebWamEnumTsSurface").TS_SURFACE],
              unifiedSessionId: [44, e.TYPES.STRING],
              userPromptCnt: [27, e.TYPES.INTEGER],
              userPromptMediaTypeCnts: [42, e.TYPES.STRING],
            },
            [1, 1, 1],
            "regular",
          ],
        },
        { AiResponseUserJourney: [] },
      );
    l.AiResponseUserJourneyWamEvent = s;
  },
  98,
);
