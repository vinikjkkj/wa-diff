__d(
  "WAWebPollEditDecryptedMsgDataConversion",
  [
    "WALongInt",
    "WAWebE2EProtoUtils",
    "WAWebMessageEditBotGroupMetadata",
    "WAWebMessageEditUtils",
    "WAWebMsgGetters",
    "WAWebMsgKeyUtils",
    "WAWebMsgType",
    "WAWebPollAddonProcessingUtils",
    "WAWebPollCreationUtils",
    "WAWebPollsGatingUtils",
    "WAWebPollsValidationError",
    "WAWebProcessBaseMsgInfo",
    "WAWebProtobufsE2E.pb",
    "WAWebViewMode.flow",
    "WAWebWamEnumE2eFailureReason",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e = 2;
    function s(e, t, n) {
      var a,
        i,
        l,
        s,
        m,
        p,
        _,
        f,
        g = r("nullthrows")(
          e.protocolMessage,
          "[Poll][Edit] Missing protocol message",
        );
      if (
        g.type !==
        o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type.MESSAGE_EDIT
      )
        throw new (o("WAWebPollsValidationError").PollEditValidationError)(
          o("WAWebPollsValidationError").PollEditValidationErrorCode
            .INVALID_PROTOCOL_MESSAGE_TYPE,
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON
            .EDIT_TYPE_AND_PROTOCOL_MISMATCH,
        );
      var h = o("WAWebProcessBaseMsgInfo").msgDataToBaseMsgInfo(t),
        y = r("nullthrows")(
          o("WAWebE2EProtoUtils").translateRegularMessageKeyToLocalReference(
            g.key,
            h,
          ),
        );
      if (
        !o("WAWebPollAddonProcessingUtils").isSameMsgKeyInAnyAddressingMode(
          y,
          t.targetMessageKey,
        )
      )
        throw new (o("WAWebPollsValidationError").PollEditValidationError)(
          o("WAWebPollsValidationError").PollEditValidationErrorCode
            .TARGET_MESSAGE_KEY_MISMATCH,
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
        );
      if (
        u(n)
          ? o("WAWebPollAddonProcessingUtils").isPastPollEndTime(
              n.pollEndTime,
              o("WAWebMsgGetters").getT(t),
            )
          : !c(n, t)
      )
        throw new (o("WAWebPollsValidationError").PollEditValidationError)(
          o("WAWebPollsValidationError").PollEditValidationErrorCode
            .OUTSIDE_EDIT_WINDOW,
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
        );
      var C = g.editedMessage;
      if (C == null)
        throw new (o("WAWebPollsValidationError").PollEditValidationError)(
          o("WAWebPollsValidationError").PollEditValidationErrorCode
            .MISSING_EDITED_MESSAGE,
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
        );
      var b = o("WALongInt").maybeNumberOrThrowIfTooLarge(g.timestampMs);
      if (b == null)
        throw new (o("WAWebPollsValidationError").PollEditValidationError)(
          o("WAWebPollsValidationError").PollEditValidationErrorCode
            .MISSING_SENDER_TIMESTAMP,
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
        );
      var v =
        (a =
          (i =
            (l =
              (s = C.pollCreationMessageV6) != null
                ? s
                : C.pollCreationMessageV5) != null
              ? l
              : C.pollCreationMessageV3) != null
            ? i
            : C.pollCreationMessageV2) != null
          ? a
          : C.pollCreationMessage;
      if (v == null)
        throw new (o("WAWebPollsValidationError").PollEditValidationError)(
          o("WAWebPollsValidationError").PollEditValidationErrorCode
            .MISSING_POLL_CREATION_MESSAGE,
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
        );
      if (v.name == null)
        throw new (o("WAWebPollsValidationError").PollEditValidationError)(
          o("WAWebPollsValidationError").PollEditValidationErrorCode
            .INVALID_NAME,
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
        );
      var S = v.name,
        R = d(
          ((m = v.options) != null ? m : []).map(function (e) {
            return e.optionName;
          }),
          n,
        );
      if (v.correctAnswer != null)
        throw new (o("WAWebPollsValidationError").PollEditValidationError)(
          o("WAWebPollsValidationError").PollEditValidationErrorCode
            .INVALID_EDITS,
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
        );
      var L = (p = n.pollEndTime) != null ? p : null,
        E =
          v.endTime != null
            ? o("WALongInt").maybeNumberOrThrowIfTooLarge(v.endTime)
            : null,
        k = n.pollHideVoterNames === !0,
        I = v.hideParticipantName === !0,
        T = n.pollAllowAddOption === !0,
        D = v.allowAddOption === !0;
      if (
        L !== E ||
        k !== I ||
        T !== D ||
        ((_ = v.selectableOptionsCount) != null ? _ : 0) !==
          ((f = n.pollSelectableOptionsCount) != null ? f : 0)
      )
        throw new (o("WAWebPollsValidationError").PollEditValidationError)(
          o("WAWebPollsValidationError").PollEditValidationErrorCode
            .INVALID_EDITS,
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
        );
      return babelHelpers.extends(
        {},
        o("WAWebMsgKeyUtils").msgKeyToTargetInfo(
          t.id,
          o("WAWebMsgKeyUtils").TranslateMsgKeyType.Message,
        ),
        {
          id: t.id,
          t: Math.floor(r("nullthrows")(b) / 1e3),
          type: o("WAWebMsgType").MSG_TYPE.PROTOCOL,
          subtype: "poll_edit_decrypted",
          viewMode: o("WAWebViewMode.flow").ViewModeType.VISIBLE,
          kind: o("WAWebMsgType").MsgKind.ProtocolPollEdit,
          latestEditSenderTimestampMs: b,
          latestEditMsgKey: t.id,
          protocolMessageKey: y,
          editMsgType: o("WAWebMsgType").MSG_TYPE.POLL_CREATION,
          pollName: S,
        },
        R,
        { reportingTokenInfo: t.reportingTokenInfo },
        o("WAWebMessageEditBotGroupMetadata").getReceivedEditBotGroupMetadata(
          t,
          e,
        ),
      );
    }
    function u(e) {
      return (
        !e.id.remote.isNewsletter() &&
        o("WAWebPollsGatingUtils").isPollEditOptionRemovalReceivingEnabled()
      );
    }
    function c(e, t) {
      return (
        o("WAWebMessageEditUtils").isParentWithinEditProcessingWindow({
          parentTsInSeconds: o("WAWebMsgGetters").getT(e),
          editTsInSeconds: o("WAWebMsgGetters").getT(t),
          msgKey: e.id,
        }) ||
        o("WAWebMessageEditUtils").isMessageYourselfEditExempt({
          msgKey: e.id,
          msgType: e.type,
        })
      );
    }
    function d(t, n) {
      if (
        !o("WAWebPollsGatingUtils").isPollEditOptionRemovalReceivingEnabled() ||
        n.id.remote.isNewsletter() ||
        n.pollContentType === o("WAWebPollCreationUtils").PollContentType.IMAGE
      )
        return {};
      var r = o(
        "WAWebPollsGatingUtils",
      ).isPollRelaxedOptionCountReceivingEnabled()
        ? 0
        : e;
      if (
        t.length < r ||
        t.length > o("WAWebPollsGatingUtils").getMaxPollOptionCount()
      )
        throw new (o("WAWebPollsValidationError").PollCreationValidationError)(
          o("WAWebPollsValidationError").PollCreationValidationErrorCode
            .INVALID_OPTIONS_COUNT,
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
        );
      var a = new Set(),
        i = t.map(function (e) {
          if (
            e == null ||
            e.length === 0 ||
            e.length >
              o("WAWebPollsGatingUtils")
                .MAX_POLL_OPTION_LENGTH_FOR_INCOMING_MESSAGES
          )
            throw new (o(
              "WAWebPollsValidationError",
            ).PollCreationValidationError)(
              o("WAWebPollsValidationError").PollCreationValidationErrorCode
                .INVALID_OPTION,
              o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON
                .INVALID_MESSAGE,
            );
          if (a.has(e))
            throw new (o(
              "WAWebPollsValidationError",
            ).PollCreationValidationError)(
              o("WAWebPollsValidationError").PollCreationValidationErrorCode
                .DUPLICATE_OPTIONS,
              o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON
                .INVALID_MESSAGE,
            );
          return (a.add(e), e);
        });
      return { pollEditOriginalOptionNames: i };
    }
    l.protobufToPollEditDecryptedMsgData = s;
  },
  98,
);
