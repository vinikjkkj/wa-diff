__d(
  "WAWebProcessEncryptedMessageEditMsgs",
  [
    "WALogger",
    "WAWebAddonEncryption",
    "WAWebAddonEncryptionError",
    "WAWebAddonInfraError",
    "WAWebDBProcessEditProtocolMsgs",
    "WAWebHandleMsgError",
    "WAWebHandleMsgValidate",
    "WAWebLidMigrationUtils",
    "WAWebMessageEditDecryptedMsgDataConversion",
    "WAWebMessageEditValidationError",
    "WAWebMsgGetters",
    "WAWebMsgType",
    "WAWebProtobufsE2E.pb",
    "WAWebVerifyProtobufMsgObjectKeys",
    "WAWebWamEnumE2eFailureReason",
    "WAWebWid",
    "WAWebWidFactory",
    "compactMap",
    "decodeProtobuf",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    async function u(t, n, a) {
      var i = a === void 0 ? {} : a,
        l = i.useArrivalTime,
        u = l === void 0 ? !1 : l,
        d = new Map();
      if (
        (t.forEach(function (e) {
          if (e.kind !== o("WAWebMsgType").MsgKind.MessageEditEncrypted)
            throw new (o("WAWebAddonInfraError").AddonInfraError)(
              o("WAWebAddonInfraError").AddonInfraErrorCode.UnexpectedMsgType,
            );
          var t = n.getForAddon(e);
          d.set(e, t);
        }),
        d.size === 0)
      )
        return [];
      var m = await Promise.allSettled(
        Array.from(d.entries()).map(function (e) {
          var t = e[0],
            n = e[1];
          return c(t, n, {
            clientReceivedTsMillis: o(
              "WAWebDBProcessEditProtocolMsgs",
            ).getEditArrivalTime({ editMsg: t, useArrivalTime: u }),
          });
        }),
      );
      return r("compactMap")(m, function (t) {
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected": {
            var n = t.reason;
            if (n instanceof o("WAWebHandleMsgError").ReportingTokenDropError)
              return;
            if (
              n instanceof
                o("WAWebMessageEditValidationError")
                  .MessageEditValidationError ||
              n instanceof
                o("WAWebAddonEncryptionError").DualEncryptionValidationError
            ) {
              o("WALogger")
                .ERROR(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "Processing encrypted message edit failed: ",
                      "",
                    ])),
                  n.code,
                )
                .sendLogs(n.code);
              return;
            }
            o("WALogger")
              .ERROR(
                s ||
                  (s = babelHelpers.taggedTemplateLiteralLoose(
                    [
                      "Processing encrypted message edit failed: ",
                      `
`,
                      "",
                    ],
                    ["Processing encrypted message edit failed: ", "\\n", ""],
                  )),
                n.message,
                n.stack,
              )
              .sendLogs("message_edit_unknown_error");
          }
        }
      });
    }
    async function c(e, t, n) {
      var a,
        i,
        l,
        s = n.clientReceivedTsMillis,
        u = e.encIv,
        c = e.encPayload,
        d = o("WAWebAddonEncryptionError").getValidatedMessageSecret(
          o("WAWebMsgType").MsgKind.MessageEditEncrypted,
          t,
        ),
        m = o("WAWebMsgGetters").getOriginalSender(t),
        p = o("WAWebMsgGetters").getSender(e),
        _ = o("WAWebMsgGetters").getSender(t);
      if (p == null)
        throw new (o(
          "WAWebMessageEditValidationError",
        ).MessageEditValidationError)(
          o("WAWebMessageEditValidationError").MessageEditValidationErrorCode
            .MISSING_MESSAGE_SENDER,
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
        );
      if (m == null || _ == null)
        throw new (o(
          "WAWebMessageEditValidationError",
        ).MessageEditValidationError)(
          o("WAWebMessageEditValidationError").MessageEditValidationErrorCode
            .MISSING_PARENT_MESSAGE_SENDER,
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
        );
      var f = o("WAWebLidMigrationUtils")
        .toCommonAddressingMode(p, _)
        .filter(Boolean);
      if (f.length === 2 && !r("WAWebWid").equals.apply(r("WAWebWid"), f))
        throw new (o(
          "WAWebMessageEditValidationError",
        ).MessageEditValidationError)(
          o("WAWebMessageEditValidationError").MessageEditValidationErrorCode
            .PARENT_SENDER_MISMATCH,
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
        );
      if (u == null)
        throw new (o(
          "WAWebMessageEditValidationError",
        ).MessageEditValidationError)(
          o("WAWebMessageEditValidationError").MessageEditValidationErrorCode
            .MISSING_ENC_IV,
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
        );
      if (c == null)
        throw new (o(
          "WAWebMessageEditValidationError",
        ).MessageEditValidationError)(
          o("WAWebMessageEditValidationError").MessageEditValidationErrorCode
            .MISSING_ENC_PAYLOAD,
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON.INVALID_MESSAGE,
        );
      var g = {
          type: o("WAWebMsgType").MsgKind.MessageEditEncrypted,
          encryptedAddOn: c,
        },
        h = o("WAWebWidFactory").asUserWidOrThrow(p),
        y = await o("WAWebAddonEncryption").decryptAddOn(g, {
          messageSecret: d,
          iv: u,
          stanzaId: t.id.id,
          originalMessageSender: m,
          addOnSender: h,
        }),
        C = o("decodeProtobuf").decodeProtobuf(
          o("WAWebProtobufsE2E.pb").MessageSpec,
          y,
        ),
        b = o(
          "WAWebMessageEditDecryptedMsgDataConversion",
        ).protobufToMessageEditDecryptedMsgData(
          (a = o(
            "WAWebVerifyProtobufMsgObjectKeys",
          ).getUnwrappedProtobufMessage(C)) != null
            ? a
            : C,
          e,
          d,
        ),
        v =
          (i = (l = C.messageContextInfo) == null ? void 0 : l.messageSecret) !=
          null
            ? i
            : e.messageSecret,
        S = babelHelpers.extends({}, b, {
          plainProtobufBytes: new Uint8Array(y),
        });
      return (
        v != null && (S.messageSecret = new Uint8Array(v)),
        await o(
          "WAWebHandleMsgValidate",
        ).validateAndProcessAddonReportingTokenInfo(S),
        o("WAWebDBProcessEditProtocolMsgs").generateMessageEdit(t, b, {
          clientReceivedTsMillis: s,
        })
      );
    }
    l.processEncryptedMessageEditMsgs = u;
  },
  98,
);
