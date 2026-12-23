__d(
  "WAWebQbmThreadLevelActionWamEvent",
  [
    "WAWebWamCodegenUtils",
    "WAWebWamEnumBizOptOutCategory",
    "WAWebWamEnumBlockEntryPoint",
    "WAWebWamEnumChatsFolderType",
    "WAWebWamEnumContactType",
    "WAWebWamEnumPillEntryPoint",
    "WAWebWamEnumQbmFlag",
    "WAWebWamEnumSignupEntryPoint",
    "WAWebWamEnumThreadActionEntryPoint",
    "WAWebWamEnumThreadCreationTime",
    "WAWebWamEnumThreadLevelAction",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = (e = o("WAWebWamCodegenUtils")).defineEvents(
        {
          QbmThreadLevelAction: [
            3794,
            {
              apiDailyThreadCount7d: [17, e.TYPES.INTEGER],
              apiMessageCount1d: [18, e.TYPES.INTEGER],
              apiMessageCount7d: [19, e.TYPES.INTEGER],
              apiTotalMessageCount: [23, e.TYPES.INTEGER],
              apiTotalNewThreadCount: [24, e.TYPES.INTEGER],
              apiUniqueThreadCount1d: [20, e.TYPES.INTEGER],
              apiUniqueThreadCount7d: [21, e.TYPES.INTEGER],
              bizOptOutCategory: [
                11,
                o("WAWebWamEnumBizOptOutCategory").BIZ_OPT_OUT_CATEGORY,
              ],
              bizSuggestionCandidateCount: [68, e.TYPES.INTEGER],
              bizSuggestionChatEntryPoint: [69, e.TYPES.STRING],
              bizSuggestionDismissReason: [70, e.TYPES.STRING],
              bizSuggestionPosition: [71, e.TYPES.INTEGER],
              bizSuggestionRenderedCount: [72, e.TYPES.INTEGER],
              bizSuggestionTreatment: [73, e.TYPES.STRING],
              bizSuggestionType: [74, e.TYPES.STRING],
              bizTrustTier: [34, e.TYPES.STRING],
              blockEntryPoint: [
                44,
                o("WAWebWamEnumBlockEntryPoint").BLOCK_ENTRY_POINT,
              ],
              blockReasonIdentifier: [7, e.TYPES.STRING],
              chatsFolderType: [
                14,
                o("WAWebWamEnumChatsFolderType").CHATS_FOLDER_TYPE,
              ],
              companionDevices: [41, e.TYPES.INTEGER],
              contactType: [1, o("WAWebWamEnumContactType").CONTACT_TYPE],
              containsFirstMm: [77, e.TYPES.BOOLEAN],
              decisionId: [40, e.TYPES.STRING],
              dedupKey: [60, e.TYPES.INTEGER],
              deltaTime: [2, e.TYPES.INTEGER],
              deltaTimeReceived: [9, e.TYPES.INTEGER],
              didUserReply: [43, e.TYPES.BOOLEAN],
              entSourceSubplatform: [39, e.TYPES.STRING],
              fmxComponentsShown: [61, e.TYPES.STRING],
              fmxEntryState: [62, e.TYPES.STRING],
              fmxHiddenReason: [67, e.TYPES.STRING],
              fmxInitiatorState: [63, e.TYPES.STRING],
              fmxStateChangeReason: [64, e.TYPES.STRING],
              fmxSubtitleIndex: [75, e.TYPES.INTEGER],
              fmxTrustWaitMs: [65, e.TYPES.INTEGER],
              hsmTagStr: [10, e.TYPES.STRING],
              iasEntryPoint: [
                52,
                o("WAWebWamEnumSignupEntryPoint").SIGNUP_ENTRY_POINT,
              ],
              iasOptinDs: [53, e.TYPES.STRING],
              isBizAiOnboarded: [76, e.TYPES.BOOLEAN],
              isBizIntent: [36, e.TYPES.BOOLEAN],
              isBizMetaVerified: [66, e.TYPES.BOOLEAN],
              isBroadcastMessageList: [38, e.TYPES.STRING],
              isBulkAction: [15, e.TYPES.BOOLEAN],
              isCoex: [50, e.TYPES.BOOLEAN],
              isFromAdsManagerMm: [12, e.TYPES.BOOLEAN],
              isFromCapi: [13, e.TYPES.BOOLEAN],
              isFromPill: [56, e.TYPES.BOOLEAN],
              isIasSubscriber: [54, e.TYPES.BOOLEAN],
              isInsubContact: [35, e.TYPES.BOOLEAN],
              isMuted: [16, e.TYPES.BOOLEAN],
              isOba: [46, e.TYPES.BOOLEAN],
              isThroughDecisionService: [51, e.TYPES.BOOLEAN],
              messageTypeStr: [8, e.TYPES.STRING],
              mmThreadSessionId: [58, e.TYPES.STRING],
              pillEntryPoint: [
                57,
                o("WAWebWamEnumPillEntryPoint").PILL_ENTRY_POINT,
              ],
              qbmFlag: [3, o("WAWebWamEnumQbmFlag").QBM_FLAG],
              readReceiptsEnabled: [25, e.TYPES.BOOLEAN],
              smbDailyThreadCount7d: [26, e.TYPES.INTEGER],
              smbMessageCount1d: [27, e.TYPES.INTEGER],
              smbMessageCount7d: [28, e.TYPES.INTEGER],
              smbTotalMessageCount: [29, e.TYPES.INTEGER],
              smbTotalNewThreadCount: [30, e.TYPES.INTEGER],
              smbUniqueThreadCount1d: [31, e.TYPES.INTEGER],
              smbUniqueThreadCount7d: [32, e.TYPES.INTEGER],
              stopDuration: [55, e.TYPES.TIMER],
              threadActionEntryPoint: [
                4,
                o("WAWebWamEnumThreadActionEntryPoint")
                  .THREAD_ACTION_ENTRY_POINT,
              ],
              threadCreationTime: [
                33,
                o("WAWebWamEnumThreadCreationTime").THREAD_CREATION_TIME,
              ],
              threadDwellTime: [22, e.TYPES.INTEGER],
              threadIdHmac: [6, e.TYPES.STRING],
              threadLevelAction: [
                5,
                o("WAWebWamEnumThreadLevelAction").THREAD_LEVEL_ACTION,
              ],
              threadLidHmac: [45, e.TYPES.STRING],
              unifiedSessionId: [59, e.TYPES.STRING],
            },
            [1, 1, 1],
            "regular",
          ],
        },
        {
          QbmThreadLevelAction: [
            [
              [
                function (e) {
                  return (
                    e.getValue("threadLevelAction") ===
                    o("WAWebWamEnumThreadLevelAction").THREAD_LEVEL_ACTION
                      .SUBTITLE_ROTATE
                  );
                },
              ],
              ["fmxSubtitleIndex"],
              [
                [
                  function (e) {
                    return e.getValue("fmxSubtitleIndex") > 0;
                  },
                  "fmx_subtitle_index > 0",
                ],
              ],
            ],
            [
              [
                function (e) {
                  return (
                    e.getValue("threadLevelAction") ===
                    o("WAWebWamEnumThreadLevelAction").THREAD_LEVEL_ACTION
                      .BIZ_3P_ICEBREAKER_TRAY_IMPRESSION
                  );
                },
              ],
              ["threadActionEntryPoint"],
              [
                [
                  function (e) {
                    return (
                      e.getValue("threadActionEntryPoint") ===
                      o("WAWebWamEnumThreadActionEntryPoint")
                        .THREAD_ACTION_ENTRY_POINT.BIZ_3P_ICEBREAKER
                    );
                  },
                  "thread_action_entry_point == thread_action_entry_point.biz_3p_icebreaker",
                ],
              ],
            ],
            [
              [
                function (e) {
                  return (
                    e.getValue("threadLevelAction") ===
                    o("WAWebWamEnumThreadLevelAction").THREAD_LEVEL_ACTION
                      .BIZ_3P_ICEBREAKER_PROMPT_TAP
                  );
                },
              ],
              ["threadActionEntryPoint", "bizSuggestionPosition"],
              [
                [
                  function (e) {
                    return (
                      e.getValue("threadActionEntryPoint") ===
                      o("WAWebWamEnumThreadActionEntryPoint")
                        .THREAD_ACTION_ENTRY_POINT.BIZ_3P_ICEBREAKER
                    );
                  },
                  "thread_action_entry_point == thread_action_entry_point.biz_3p_icebreaker",
                ],
                [
                  function (e) {
                    return e.getValue("bizSuggestionPosition") > 0;
                  },
                  "biz_suggestion_position > 0",
                ],
              ],
            ],
            [
              [
                function (e) {
                  return (
                    e.getValue("threadLevelAction") ===
                    o("WAWebWamEnumThreadLevelAction").THREAD_LEVEL_ACTION.BLOCK
                  );
                },
              ],
              ["blockEntryPoint"],
              [],
            ],
          ],
        },
      );
    l.QbmThreadLevelActionWamEvent = s;
  },
  98,
);
