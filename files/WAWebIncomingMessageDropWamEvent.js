__d(
  "WAWebIncomingMessageDropWamEvent",
  [
    "WAWebWamCodegenUtils",
    "WAWebWamEnumAddressingMode",
    "WAWebWamEnumAgentEngagementEnumType",
    "WAWebWamEnumBotType",
    "WAWebWamEnumDuplicateLookupResultType",
    "WAWebWamEnumDuplicateOriginalStateType",
    "WAWebWamEnumE2eCiphertextType",
    "WAWebWamEnumE2eDestination",
    "WAWebWamEnumE2eDeviceType",
    "WAWebWamEnumE2eFailureReason",
    "WAWebWamEnumEncryptionTypeCode",
    "WAWebWamEnumInvisibleMessageCategoryType",
    "WAWebWamEnumMediaType",
    "WAWebWamEnumMessageDecryptPhaseType",
    "WAWebWamEnumMessageDropReasonType",
    "WAWebWamEnumMessageQueuePathType",
    "WAWebWamEnumPlatformType",
    "WAWebWamEnumPrivateAiFeatureName",
    "WAWebWamEnumRevokeType",
    "WAWebWamEnumSessionScopeType",
    "WAWebWamEnumTypeOfGroupEnum",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = (e = o("WAWebWamCodegenUtils")).defineEvents(
        {
          IncomingMessageDrop: [
            3724,
            {
              agentEngagementType: [
                12,
                o("WAWebWamEnumAgentEngagementEnumType")
                  .AGENT_ENGAGEMENT_ENUM_TYPE,
              ],
              botType: [14, o("WAWebWamEnumBotType").BOT_TYPE],
              dedupKey: [25, e.TYPES.INTEGER],
              duplicateLookupResult: [
                33,
                o("WAWebWamEnumDuplicateLookupResultType")
                  .DUPLICATE_LOOKUP_RESULT_TYPE,
              ],
              duplicateOriginalState: [
                36,
                o("WAWebWamEnumDuplicateOriginalStateType")
                  .DUPLICATE_ORIGINAL_STATE_TYPE,
              ],
              e2eCiphertextType: [
                1,
                o("WAWebWamEnumE2eCiphertextType").E2E_CIPHERTEXT_TYPE,
              ],
              e2eDestination: [
                2,
                o("WAWebWamEnumE2eDestination").E2E_DESTINATION,
              ],
              e2eFailureReason: [
                9,
                o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON,
              ],
              e2eSenderType: [
                3,
                o("WAWebWamEnumE2eDeviceType").E2E_DEVICE_TYPE,
              ],
              encryptionType: [
                18,
                o("WAWebWamEnumEncryptionTypeCode").ENCRYPTION_TYPE_CODE,
              ],
              handshakeMessageSts: [27, e.TYPES.INTEGER],
              handshakeTs: [28, e.TYPES.INTEGER],
              ibOfflineCompleteReceivedTs: [29, e.TYPES.INTEGER],
              ibPhantomsProcessedSentTs: [30, e.TYPES.INTEGER],
              invisibleMessageCategory: [
                13,
                o("WAWebWamEnumInvisibleMessageCategoryType")
                  .INVISIBLE_MESSAGE_CATEGORY_TYPE,
              ],
              isLid: [15, e.TYPES.BOOLEAN],
              isPq: [20, e.TYPES.BOOLEAN],
              isSimpleSignal: [19, e.TYPES.BOOLEAN],
              localAddressingMode: [
                16,
                o("WAWebWamEnumAddressingMode").ADDRESSING_MODE,
              ],
              messageDecryptPhase: [
                34,
                o("WAWebWamEnumMessageDecryptPhaseType")
                  .MESSAGE_DECRYPT_PHASE_TYPE,
              ],
              messageDropReason: [
                4,
                o("WAWebWamEnumMessageDropReasonType").MESSAGE_DROP_REASON_TYPE,
              ],
              messageMediaType: [5, o("WAWebWamEnumMediaType").MEDIA_TYPE],
              messageQueuePath: [
                35,
                o("WAWebWamEnumMessageQueuePathType").MESSAGE_QUEUE_PATH_TYPE,
              ],
              offline: [6, e.TYPES.BOOLEAN],
              offlineCount: [11, e.TYPES.INTEGER],
              privateAiFeatureName: [
                26,
                o("WAWebWamEnumPrivateAiFeatureName").PRIVATE_AI_FEATURE_NAME,
              ],
              processingDeferred: [22, e.TYPES.BOOLEAN],
              retryCount: [7, e.TYPES.INTEGER],
              revokeType: [8, o("WAWebWamEnumRevokeType").REVOKE_TYPE],
              senderPlatform: [23, o("WAWebWamEnumPlatformType").PLATFORM_TYPE],
              sessionScope: [
                21,
                o("WAWebWamEnumSessionScopeType").SESSION_SCOPE_TYPE,
              ],
              stanzaReceivedTs: [31, e.TYPES.INTEGER],
              stanzaSts: [32, e.TYPES.INTEGER],
              traceIdInt: [24, e.TYPES.INTEGER],
              typeOfGroup: [
                10,
                o("WAWebWamEnumTypeOfGroupEnum").TYPE_OF_GROUP_ENUM,
              ],
            },
            [1, 1, 1],
            "regular",
          ],
        },
        { IncomingMessageDrop: [] },
      );
    l.IncomingMessageDropWamEvent = s;
  },
  98,
);
