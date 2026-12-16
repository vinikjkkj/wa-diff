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
        c,
        d,
        m = r("nullthrows")(
          e.protocolMessage,
          "[Poll][Edit] Missing protocol message",
        );
      if (
        m.type !==
        o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type.MESSAGE_EDIT
      )
        throw new (o("WAWebPollsValidationError").PollEditValidationError)(
          o("WAWebPollsValidationError").PollEditValidationErrorCode
            .INVALID_PROTOCOL_MESSAGE_TYPE,
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON
            .EDIT_TYPE_AND_PROTOCOL_MISMATCH,
        );
      var p = o("WAWebProcessBaseMsgInfo").msgDataToBaseMsgInfo(t),
        _ = r("nullthrows")(
          o("WAWebE2EProtoUtils").translateRegularMessageKeyToLocalReference(
            m.key,
            p,
          ),
        );
      if (
        !o("WAWebPollAddonProcessingUtils").isSameMsgKeyInAnyAddressingMode(
          _,
          t.targetMessageKey,
        )
      )
        throw new (o("WAWebPollsValidationError").PollEditValidationError)(
          o("WAWebPollsValidationError").PollEditValidationErrorCode
            .TARGET_MESSAGE_KEY_MISMATCH,
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
        );
      if (
        !o("WAWebMessageEditUtils").isParentWithinEditProcessingWindow({
          parentTsInSeconds: o("WAWebMsgGetters").getT(n),
          editTsInSeconds: o("WAWebMsgGetters").getT(t),
          msgKey: n.id,
        }) &&
        !o("WAWebMessageEditUtils").isMessageYourselfEditExempt({
          msgKey: n.id,
          msgType: n.type,
        })
      )
        throw new (o("WAWebPollsValidationError").PollEditValidationError)(
          o("WAWebPollsValidationError").PollEditValidationErrorCode
            .OUTSIDE_EDIT_WINDOW,
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
        );
      var f = m.editedMessage;
      if (f == null)
        throw new (o("WAWebPollsValidationError").PollEditValidationError)(
          o("WAWebPollsValidationError").PollEditValidationErrorCode
            .MISSING_EDITED_MESSAGE,
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
        );
      var g = o("WALongInt").maybeNumberOrThrowIfTooLarge(m.timestampMs);
      if (g == null)
        throw new (o("WAWebPollsValidationError").PollEditValidationError)(
          o("WAWebPollsValidationError").PollEditValidationErrorCode
            .MISSING_SENDER_TIMESTAMP,
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
        );
      var h =
        (a =
          (i =
            (l =
              (s = f.pollCreationMessageV6) != null
                ? s
                : f.pollCreationMessageV5) != null
              ? l
              : f.pollCreationMessageV3) != null
            ? i
            : f.pollCreationMessageV2) != null
          ? a
          : f.pollCreationMessage;
      if (h == null)
        throw new (o("WAWebPollsValidationError").PollEditValidationError)(
          o("WAWebPollsValidationError").PollEditValidationErrorCode
            .MISSING_POLL_CREATION_MESSAGE,
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
        );
      if (h.name == null)
        throw new (o("WAWebPollsValidationError").PollEditValidationError)(
          o("WAWebPollsValidationError").PollEditValidationErrorCode
            .INVALID_NAME,
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
        );
      var y = h.name,
        C = u(
          ((c = h.options) != null ? c : []).map(function (e) {
            return e.optionName;
          }),
          n,
        );
      if (h.correctAnswer != null)
        throw new (o("WAWebPollsValidationError").PollEditValidationError)(
          o("WAWebPollsValidationError").PollEditValidationErrorCode
            .INVALID_EDITS,
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
        );
      var b = (d = n.pollEndTime) != null ? d : null,
        v =
          h.endTime != null
            ? o("WALongInt").maybeNumberOrThrowIfTooLarge(h.endTime)
            : null,
        S = n.pollHideVoterNames === !0,
        R = h.hideParticipantName === !0,
        L = n.pollAllowAddOption === !0,
        E = h.allowAddOption === !0;
      if (b !== v || S !== R || L !== E)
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
          t: Math.floor(r("nullthrows")(g) / 1e3),
          type: o("WAWebMsgType").MSG_TYPE.PROTOCOL,
          subtype: "poll_edit_decrypted",
          viewMode: o("WAWebViewMode.flow").ViewModeType.VISIBLE,
          kind: o("WAWebMsgType").MsgKind.ProtocolPollEdit,
          latestEditSenderTimestampMs: g,
          latestEditMsgKey: t.id,
          protocolMessageKey: _,
          editMsgType: o("WAWebMsgType").MSG_TYPE.POLL_CREATION,
          pollName: y,
        },
        C,
        { reportingTokenInfo: t.reportingTokenInfo },
        o("WAWebMessageEditBotGroupMetadata").getReceivedEditBotGroupMetadata(
          t,
          e,
        ),
      );
    }
    function u(t, n) {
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
