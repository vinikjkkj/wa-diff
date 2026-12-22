__d(
  "WAWebProcessEncryptedPollEditMsgs",
  [
    "WALogger",
    "WAWebAddonEncryptionError",
    "WAWebDBProcessEditProtocolMsgs",
    "WAWebHandleMsgError",
    "WAWebHandleMsgValidate",
    "WAWebLidMigrationUtils",
    "WAWebMsgGetters",
    "WAWebMsgType",
    "WAWebPollAddonProcessingUtils",
    "WAWebPollEditDecryptedMsgDataConversion",
    "WAWebPollOriginalOptions",
    "WAWebPollsValidationError",
    "WAWebVerifyProtobufMsgObjectKeys",
    "WAWebWamEnumE2eFailureReason",
    "WAWebWid",
    "WAWebWidFactory",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    async function u(t, n) {
      var r = o("WAWebPollAddonProcessingUtils").buildAddonParentMap(
        t,
        n,
        o("WAWebMsgType").MsgKind.PollEditEncrypted,
      );
      return r.size === 0
        ? []
        : o("WAWebPollAddonProcessingUtils").settleAddonResults(
            Array.from(r.entries(), function (e) {
              var t = e[0],
                n = e[1];
              return c(t, n);
            }),
            function (t) {
              if (
                !(t instanceof o("WAWebHandleMsgError").ReportingTokenDropError)
              ) {
                if (
                  t instanceof
                    o("WAWebPollsValidationError")
                      .PollCreationValidationError ||
                  t instanceof
                    o("WAWebPollsValidationError").PollEditValidationError ||
                  t instanceof
                    o("WAWebAddonEncryptionError").DualEncryptionValidationError
                ) {
                  o("WALogger")
                    .ERROR(
                      e ||
                        (e = babelHelpers.taggedTemplateLiteralLoose([
                          "Processing encrypted poll edit failed: ",
                          "",
                        ])),
                      t.code,
                    )
                    .sendLogs(t.code);
                  return;
                }
                o("WALogger")
                  .ERROR(
                    s ||
                      (s = babelHelpers.taggedTemplateLiteralLoose(
                        [
                          "Processing encrypted poll edit failed: ",
                          `
`,
                          "",
                        ],
                        ["Processing encrypted poll edit failed: ", "\\n", ""],
                      )),
                    t.message,
                    t.stack,
                  )
                  .sendLogs("poll_edit_unknown_error");
              }
            },
          );
    }
    async function c(e, t) {
      var n,
        a,
        i,
        l = e.encIv,
        s = e.encPayload;
      if (t.messageSecret == null)
        throw new (o("WAWebPollsValidationError").PollEditValidationError)(
          o("WAWebPollsValidationError").PollEditValidationErrorCode
            .MISSING_MESSAGE_SECRET,
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
        );
      var u = o("WAWebAddonEncryptionError").getValidatedMessageSecret(
          o("WAWebMsgType").MsgKind.PollEditEncrypted,
          t,
        ),
        c = o("WAWebMsgGetters").getOriginalSender(t),
        m = o("WAWebMsgGetters").getSender(e);
      if (m == null)
        throw new (o("WAWebPollsValidationError").PollEditValidationError)(
          o("WAWebPollsValidationError").PollEditValidationErrorCode
            .MISSING_MESSAGE_SENDER,
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
        );
      if (c == null)
        throw new (o("WAWebPollsValidationError").PollEditValidationError)(
          o("WAWebPollsValidationError").PollEditValidationErrorCode
            .MISSING_MESSAGE_SENDER,
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
        );
      if (l == null)
        throw new (o("WAWebPollsValidationError").PollEditValidationError)(
          o("WAWebPollsValidationError").PollEditValidationErrorCode
            .MISSING_ENC_IV,
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
        );
      if (s == null)
        throw new (o("WAWebPollsValidationError").PollEditValidationError)(
          o("WAWebPollsValidationError").PollEditValidationErrorCode
            .MISSING_ENC_PAYLOAD,
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
        );
      if (
        !r("WAWebWid").equals.apply(
          r("WAWebWid"),
          o("WAWebLidMigrationUtils").toCommonAddressingMode(m, c),
        )
      )
        throw new (o("WAWebPollsValidationError").PollEditValidationError)(
          o("WAWebPollsValidationError").PollEditValidationErrorCode
            .PARENT_SENDER_MISMATCH,
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
        );
      t.type === o("WAWebMsgType").MSG_TYPE.POLL_CREATION &&
        o("WAWebPollAddonProcessingUtils").assertPollNotPastEndTime(
          t.pollEndTime,
          e.t,
          function () {
            return new (o("WAWebPollsValidationError").PollEditValidationError)(
              o("WAWebPollsValidationError").PollEditValidationErrorCode
                .PAST_END_TIME,
              o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON
                .INVALID_MESSAGE,
            );
          },
        );
      var p = await o("WAWebPollAddonProcessingUtils").decryptPollAddonPayload(
          o("WAWebMsgType").MsgKind.PollEditEncrypted,
          s,
          {
            addOnSender: o("WAWebWidFactory").asUserWidOrThrow(m),
            iv: l,
            messageSecret: u,
            originalMessageSender: c,
            stanzaId: t.id.id,
          },
        ),
        _ = p.arrayBuffer,
        f = p.protobuf,
        g = o(
          "WAWebPollEditDecryptedMsgDataConversion",
        ).protobufToPollEditDecryptedMsgData(
          (n = o(
            "WAWebVerifyProtobufMsgObjectKeys",
          ).getUnwrappedProtobufMessage(f)) != null
            ? n
            : f,
          e,
          t,
        );
      await d(g, t);
      var h =
          (a = (i = f.messageContextInfo) == null ? void 0 : i.messageSecret) !=
          null
            ? a
            : e.messageSecret,
        y = babelHelpers.extends({}, g, {
          plainProtobufBytes: new Uint8Array(_),
        });
      return (
        h != null && (y.messageSecret = new Uint8Array(h)),
        await o(
          "WAWebHandleMsgValidate",
        ).validateAndProcessAddonReportingTokenInfo(y),
        o("WAWebDBProcessEditProtocolMsgs").generateMessageEdit(t, g)
      );
    }
    async function d(e, t) {
      var n = e.pollEditOriginalOptionNames;
      if (n != null) {
        var r = await Promise.all([
            Promise.all(
              n.map(o("WAWebPollOriginalOptions").getOptionIdentityHashHex),
            ),
            o("WAWebPollOriginalOptions").getOriginalOptionHashes(t),
          ]),
          a = r[0],
          i = r[1];
        if (!o("WAWebPollOriginalOptions").isSubsequence(a, i))
          throw new (o("WAWebPollsValidationError").PollEditValidationError)(
            o("WAWebPollsValidationError").PollEditValidationErrorCode
              .INVALID_OPTION_EDITS,
            o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON
              .INVALID_MESSAGE,
          );
      }
    }
    l.processEncryptedPollEditMsgs = u;
  },
  98,
);
