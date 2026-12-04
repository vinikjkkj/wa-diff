__d(
  "WAWebPollAddOptionDecryptedMsgDataConversion",
  [
    "WAWebE2EProtoUtils",
    "WAWebMsgKeyUtils",
    "WAWebMsgType",
    "WAWebPollAddonProcessingUtils",
    "WAWebPollVoteTCMetadata",
    "WAWebPollsGatingUtils",
    "WAWebPollsValidationError",
    "WAWebProcessBaseMsgInfo",
    "WAWebViewMode.flow",
    "WAWebWamEnumE2eFailureReason",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    function e(e, t, n) {
      var a,
        i = r("nullthrows")(
          e.pollAddOptionMessage,
          "[Poll][AddOption] Missing pollAddOptionMessage",
        ),
        l = o("WAWebProcessBaseMsgInfo").msgDataToBaseMsgInfo(t),
        u = o("WAWebE2EProtoUtils").translateRegularMessageKeyToLocalReference(
          i.pollCreationMessageKey,
          l,
        );
      if (
        u == null ||
        !o("WAWebPollAddonProcessingUtils").isSameMsgKeyInAnyAddressingMode(
          u,
          n.id,
        ) ||
        !o("WAWebPollAddonProcessingUtils").isSameMsgKeyInAnyAddressingMode(
          u,
          t.parentMsgKey,
        )
      )
        throw new (o("WAWebPollsValidationError").PollAddOptionValidationError)(
          o("WAWebPollsValidationError").PollAddOptionValidationErrorCode
            .PARENT_KEY_MISMATCH,
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
        );
      var c = s(i.addOption);
      return babelHelpers.extends(
        {},
        o("WAWebMsgKeyUtils").msgKeyToTargetInfo(
          t.id,
          o("WAWebMsgKeyUtils").TranslateMsgKeyType.Message,
        ),
        l,
        {
          type: o("WAWebMsgType").MSG_TYPE.POLL_ADD_OPTION_DECRYPTED,
          viewMode: o("WAWebViewMode.flow").ViewModeType.POLL_ADD_OPTION,
          kind: o("WAWebMsgType").MsgKind.PollAddOptionDecrypted,
          protocolMessageKey: t.targetMessageKey,
          parentMsgKey: n.id,
          associationType: t.associationType,
          reportingTokenInfo: t.reportingTokenInfo,
        },
        ((a = e.messageContextInfo) == null ? void 0 : a.messageSecret) !=
          null && {
          messageSecret: new Uint8Array(e.messageContextInfo.messageSecret),
        },
        {
          pollAddedOption: { name: c, localId: -1 },
          pollUpdateMessageMetadata: o(
            "WAWebPollVoteTCMetadata",
          ).pollVoteTCMetadataFromProto(i.metadata),
        },
      );
    }
    function s(e) {
      if (e == null)
        throw new (o("WAWebPollsValidationError").PollAddOptionValidationError)(
          o("WAWebPollsValidationError").PollAddOptionValidationErrorCode
            .MISSING_POLL_OPTION,
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
        );
      var t = e.optionName;
      if (
        t == null ||
        t.length === 0 ||
        t.length >
          o("WAWebPollsGatingUtils")
            .MAX_POLL_OPTION_LENGTH_FOR_INCOMING_MESSAGES
      )
        throw new (o("WAWebPollsValidationError").PollAddOptionValidationError)(
          o("WAWebPollsValidationError").PollAddOptionValidationErrorCode
            .INVALID_OPTION,
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
        );
      return t;
    }
    ((l.protobufToPollAddOptionDecryptedMsgData = e),
      (l.getValidatedPollAddOptionName = s));
  },
  98,
);
