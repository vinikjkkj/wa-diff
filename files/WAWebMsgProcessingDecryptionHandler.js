__d(
  "WAWebMsgProcessingDecryptionHandler",
  [
    "$InternalEnum",
    "WALogger",
    "WAProtoEntryLimitError",
    "WATimeUtils",
    "WAWebBackendJobs.flow",
    "WAWebBackendJobsCommon",
    "WAWebBotMsgDecryptError",
    "WAWebBotMsgSecretError",
    "WAWebCreateNackFromStanza",
    "WAWebEphemeralDecodeBroadcastSetting",
    "WAWebGroupAgentReceipts",
    "WAWebGroupSenderKeyMissingCounter",
    "WAWebHandleMsgCommon",
    "WAWebHandleMsgError",
    "WAWebHandleMsgMetaUtils",
    "WAWebHandleMsgTypes",
    "WAWebIsOfficialClient",
    "WAWebMessagingGatingUtils",
    "WAWebMsgProcessingApiUtils",
    "WAWebMsgType",
    "WAWebOrphanBotMsgError",
    "WAWebPostE2eMessageRecvMetric",
    "WAWebPostIncomingMessageDropMetric",
    "WAWebSendRetryReceiptJob",
    "WAWebSignalCommonErrors",
    "WAWebSignalE2eFailureReason",
    "WAWebWamEnumE2eFailureReason",
    "WAWebWamEnumMessageDropReasonType",
    "cr:4122",
    "gkx",
    "justknobx",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g,
      h,
      y,
      C,
      b,
      v,
      S = r("requireDeferred")("WAWebHandleMsgProcess").__setRef(
        "WAWebMsgProcessingDecryptionHandler",
      ),
      R = n("$InternalEnum").Mirrored([
        "SignalRetryable",
        "SignalDuplicateMessage",
        "UnknownDevice",
        "DeviceSentMessage",
        "InvalidProtobuf",
        "HsmMismatch",
        "BroadcastEphSettings",
        "OrphanBotMsg",
        "BotMsgMissingSecret",
        "BotMsgDecryptFailure",
        "ReportingTokenDrop",
        "Unknown",
      ]),
      L = new Set([R.SignalRetryable]);
    function E(e) {
      return e.message === "errDuplicateMsg"
        ? R.SignalDuplicateMessage
        : R.SignalRetryable;
    }
    function k(e) {
      return e instanceof o("WAWebHandleMsgError").UnknownDeviceMessageError
        ? R.UnknownDevice
        : e instanceof o("WAWebSignalCommonErrors").SignalDecryptionError
          ? E(e)
          : e instanceof o("WAWebSignalCommonErrors").SignalMessageCounterError
            ? R.SignalDuplicateMessage
            : e instanceof o("WAWebHandleMsgError").DeviceSentMessageError
              ? R.DeviceSentMessage
              : e instanceof o("WAWebHandleMsgError").ReportingTokenDropError
                ? R.ReportingTokenDrop
                : e instanceof
                      o("WAWebHandleMsgError").MessageValidationError ||
                    (e instanceof
                      o("WAProtoEntryLimitError").ProtobufEntryLimitError &&
                      r("justknobx")._("7544"))
                  ? R.InvalidProtobuf
                  : e instanceof o("WAWebHandleMsgCommon").HsmMismatchError
                    ? R.HsmMismatch
                    : e instanceof
                        o("WAWebEphemeralDecodeBroadcastSetting")
                          .BroadcastEphSettingsError
                      ? R.BroadcastEphSettings
                      : e instanceof r("WAWebOrphanBotMsgError")
                        ? R.OrphanBotMsg
                        : e instanceof r("WAWebBotMsgSecretError")
                          ? R.BotMsgMissingSecret
                          : e instanceof r("WAWebBotMsgDecryptError")
                            ? R.BotMsgDecryptFailure
                            : R.Unknown;
    }
    function I(e) {
      return e instanceof o("WAWebHandleMsgError").MessageValidationError
        ? e
        : e instanceof o("WAProtoEntryLimitError").ProtobufEntryLimitError &&
            r("justknobx")._("7544")
          ? new (o("WAWebHandleMsgError").MessageValidationError)(
              e.code,
              o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON
                .INVALID_PROTOCOL_BUFFER,
            )
          : null;
    }
    function T(e) {
      return S.load().then(function (t) {
        var n = t.processPlaceholderMsg;
        return n(e);
      });
    }
    function D(e, t) {
      t === void 0 && (t = T);
      var n = {
          accessedEncs: new Set(),
          pkOrMsgFailedEnc: null,
          skMsgFailedEnc: null,
        },
        a = o("WAWebHandleMsgMetaUtils").shouldValidateGroupRootKeyAppdata(
          e.msgMeta,
        )
          ? x
          : t;
      return {
        handleError: function (r, a) {
          var t = k(a);
          (r.e2eType === o("WAWebBackendJobs.flow").CiphertextType.Skmsg
            ? (n.skMsgFailedEnc = { enc: r, error: a, errorType: t })
            : (n.pkOrMsgFailedEnc = { enc: r, error: a, errorType: t }),
            B(e, { enc: r, error: a, errorType: t }),
            o("WAWebGroupSenderKeyMissingCounter").countIfGroupSenderKeyMissing(
              e.msgInfo,
              r.e2eType,
              a,
            ));
        },
        canDecryptNext: function (t) {
          var e;
          r("gkx")("26258") || V();
          var o = (e = n.pkOrMsgFailedEnc) == null ? void 0 : e.errorType;
          return o != null && L.has(o)
            ? !1
            : (n.accessedEncs.add(t.e2eType), !0);
        },
        getResult: function (r, o) {
          return N({
            handlerState: n,
            hasInactiveMsg: r,
            isOrphanAddon: o,
            parsedMsgPayload: e,
            writePlaceholder: a,
          });
        },
      };
    }
    function x() {
      return Promise.resolve(!1);
    }
    function $(t, n) {
      var r = t.msgBotInfo,
        a = t.msgInfo,
        i = t.msgMeta;
      return (
        o("WALogger")
          .LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "receive/appdata-mismatch",
              ])),
          )
          .tags("messaging"),
        o(
          "WAWebPostIncomingMessageDropMetric",
        ).postIncomingMessageDropAppdataMismatch({
          msgInfo: a,
          msgMeta: i,
          msgBotInfo: r,
          enc: n,
        }),
        { result: o("WAWebHandleMsgTypes").E2EProcessResult.APPDATA_MISMATCH }
      );
    }
    function P(e) {
      var t = e.msgInfo,
        n = t.chat,
        r = t.ts;
      if (n.isStatus()) {
        var a =
          o("WATimeUtils").unixTimeWithoutClockSkewCorrection() -
          (r + o("WATimeUtils").DAY_SECONDS);
        return a > 0;
      }
      return !1;
    }
    async function N(e) {
      var t,
        n,
        a = e.handlerState,
        i = e.hasInactiveMsg,
        l = e.isOrphanAddon,
        u = e.parsedMsgPayload,
        c = e.writePlaceholder,
        d = (t = a.skMsgFailedEnc) != null ? t : a.pkOrMsgFailedEnc,
        m =
          d != null &&
          a.accessedEncs.has(o("WAWebBackendJobs.flow").CiphertextType.Skmsg) &&
          a.skMsgFailedEnc == null;
      if (d == null || m)
        return {
          result: o("WAWebHandleMsgTypes").E2EProcessResult.SUCCESS,
          hasInactiveMsg: i,
          isOrphanAddon: l,
        };
      (O(u, a), U(u, a, c), await M(u, d, c));
      var p = d.enc,
        _ = d.error,
        f = d.errorType,
        g = !1,
        h;
      return (
        (_ instanceof o("WAWebSignalCommonErrors").SignalDecryptionError ||
          _ instanceof o("WAWebHandleMsgError").UnknownDeviceMessageError ||
          _ instanceof
            o("WAWebEphemeralDecodeBroadcastSetting")
              .BroadcastEphSettingsError) &&
          ((h = o("WAWebSendRetryReceiptJob").getRetryReasonFromError(_)),
          f !== R.SignalDuplicateMessage
            ? p.hideFail ||
              (g = await c({
                type: o("WAWebMsgType").MSG_TYPE.CIPHERTEXT,
                msgMeta: u.msgMeta,
                msgInfo: u.msgInfo,
                placeholderType: o("WAWebHandleMsgTypes").PlaceholderType.E2E,
                placeholderAddReason: o(
                  "WAWebBackendJobsCommon",
                ).getPlaceholderAddReason(_, u),
              }))
            : u.msgInfo.chat.isGroup() &&
              o("WALogger")
                .WARN(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "GroupLidInfra: duplicate-skip drop with no placeholder, skmsg = ",
                      ", group = ",
                      ", participant = ",
                      "",
                    ])),
                  String(
                    a.accessedEncs.has(
                      o("WAWebBackendJobs.flow").CiphertextType.Skmsg,
                    ),
                  ),
                  u.msgInfo.chat,
                  u.msgInfo.author,
                )
                .sendLogs("grouplidinfra-duplicate-skip-drop", {
                  sampling: 0.01,
                })),
        f === R.SignalRetryable || f === R.UnknownDevice
          ? {
              result: o("WAWebHandleMsgTypes").E2EProcessResult.RETRY,
              retryCount: p.retryCount,
              retryReason: h,
              placeholderCreated: g,
              isOrphanAddon: l,
              failedEncType: p.e2eType,
            }
          : f === R.SignalDuplicateMessage
            ? {
                result: o("WAWebHandleMsgTypes").E2EProcessResult
                  .SIGNAL_OLD_COUNTER_ERROR,
                failedEnc: p,
              }
            : f === R.DeviceSentMessage
              ? {
                  result: o("WAWebHandleMsgTypes").E2EProcessResult
                    .PARSE_VALIDATION_ERROR,
                  e2eFailureReason:
                    _ instanceof o("WAWebHandleMsgError").DeviceSentMessageError
                      ? _.e2eFailureReason
                      : void 0,
                }
              : f === R.InvalidProtobuf
                ? {
                    result: o("WAWebHandleMsgTypes").E2EProcessResult
                      .PARSE_VALIDATION_ERROR,
                    e2eFailureReason:
                      (n = I(_)) == null ? void 0 : n.e2eFailureReason,
                  }
                : f === R.HsmMismatch
                  ? {
                      result: o("WAWebHandleMsgTypes").E2EProcessResult
                        .HSM_MISMATCH,
                    }
                  : f === R.BroadcastEphSettings
                    ? {
                        result: o("WAWebHandleMsgTypes").E2EProcessResult.RETRY,
                        retryCount: p.retryCount,
                        retryReason: h,
                        placeholderCreated: g,
                        e2eFailureReason: o("WAWebWamEnumE2eFailureReason")
                          .E2E_FAILURE_REASON
                          .INVALID_BROADCAST_STANZA_ATTRIBUTE,
                      }
                    : f === R.OrphanBotMsg
                      ? d.error instanceof r("WAWebOrphanBotMsgError")
                        ? {
                            deferReason: d.error.reason,
                            result: o("WAWebHandleMsgTypes").E2EProcessResult
                              .DEFERRED,
                            targetMsgKey: d.error.targetMsgKey,
                          }
                        : {
                            result: o("WAWebHandleMsgTypes").E2EProcessResult
                              .PARSE_ERROR,
                          }
                      : f === R.BotMsgMissingSecret
                        ? {
                            result: o("WAWebHandleMsgTypes").E2EProcessResult
                              .PARSE_ERROR,
                            nackReason: A(),
                          }
                        : f === R.BotMsgDecryptFailure
                          ? {
                              result: o("WAWebHandleMsgTypes").E2EProcessResult
                                .PARSE_ERROR,
                              nackReason: F(u),
                            }
                          : f === R.ReportingTokenDrop
                            ? w(_)
                            : f === R.Unknown
                              ? {
                                  result: o("WAWebHandleMsgTypes")
                                    .E2EProcessResult.PARSE_ERROR,
                                }
                              : (function () {
                                  throw Error(
                                    "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                                      f,
                                  );
                                })()
      );
    }
    async function M(e, t, n) {
      var r = e.msgInfo,
        a = e.msgMeta,
        i = t.enc,
        l = t.errorType;
      l !== R.ReportingTokenDrop ||
        i.hideFail ||
        r.chat.isStatus() ||
        a.isGroupStatus === !0 ||
        (await n({
          type: o("WAWebMsgType").MSG_TYPE.CIPHERTEXT,
          msgMeta: a,
          msgInfo: r,
          placeholderType: o("WAWebHandleMsgTypes").PlaceholderType
            .REPORTING_TOKEN_DROP,
        }));
    }
    function w(e) {
      return e instanceof o("WAWebHandleMsgError").ReportingTokenDropError
        ? {
            result: o("WAWebHandleMsgTypes").E2EProcessResult.PARSE_ERROR,
            nackReason:
              e.kind === o("WAWebHandleMsgError").ReportingTokenDropKind.Invalid
                ? o("WAWebCreateNackFromStanza").NackReason
                    .InvalidReportingToken
                : e.kind ===
                    o("WAWebHandleMsgError").ReportingTokenDropKind.Missing
                  ? o("WAWebCreateNackFromStanza").NackReason
                      .MissingReportingToken
                  : (function () {
                      throw Error(
                        "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                          e.kind,
                      );
                    })(),
            e2eFailureReason: e.e2eFailureReason,
          }
        : { result: o("WAWebHandleMsgTypes").E2EProcessResult.PARSE_ERROR };
    }
    function A() {
      return r("justknobx")._("1714")
        ? o("WAWebCreateNackFromStanza").NackReason.MissingMessageSecret
        : void 0;
    }
    function F(e) {
      return o("WAWebGroupAgentReceipts").isGroupAgentMsmsgDecryptNackEnabled(e)
        ? o("WAWebCreateNackFromStanza").NackReason.MissingMessageSecret
        : void 0;
    }
    function O(e, t) {
      var n = t.pkOrMsgFailedEnc,
        r = t.skMsgFailedEnc,
        a = e.msgBotInfo,
        i = e.msgInfo,
        l = e.msgMeta,
        s = r != null ? r : n;
      if (s != null) {
        var u = s.enc,
          c = s.error,
          d = s.errorType;
        if (P(e)) {
          var m;
          o(
            "WAWebPostIncomingMessageDropMetric",
          ).postIncomingMessageDropExpired({
            msgInfo: i,
            msgMeta: l,
            msgBotInfo: a,
            enc: u,
            error: (m = I(c)) != null ? m : void 0,
          });
          return;
        }
        switch (d) {
          case R.SignalRetryable:
          case R.UnknownDevice:
          case R.HsmMismatch:
          case R.BroadcastEphSettings:
          case R.SignalDuplicateMessage:
          case R.OrphanBotMsg:
            break;
          case R.InvalidProtobuf:
          case R.DeviceSentMessage: {
            var p;
            o(
              "WAWebPostIncomingMessageDropMetric",
            ).postIncomingMessageDropInvalidProtobuf({
              msgInfo: i,
              msgMeta: l,
              msgBotInfo: a,
              enc: u,
              error: (p = I(c)) != null ? p : void 0,
            });
            break;
          }
          case R.ReportingTokenDrop: {
            c instanceof o("WAWebHandleMsgError").ReportingTokenDropError &&
              o(
                "WAWebPostIncomingMessageDropMetric",
              ).postIncomingMessageDropFromDecryptedMessageInfo(
                { msgInfo: i, msgMeta: l, msgBotInfo: a, enc: u, error: c },
                c.kind ===
                  o("WAWebHandleMsgError").ReportingTokenDropKind.Invalid
                  ? o("WAWebWamEnumMessageDropReasonType")
                      .MESSAGE_DROP_REASON_TYPE.INVALID_REPORTING_TOKEN
                  : c.kind ===
                      o("WAWebHandleMsgError").ReportingTokenDropKind.Missing
                    ? o("WAWebWamEnumMessageDropReasonType")
                        .MESSAGE_DROP_REASON_TYPE.MISSING_REPORTING_TOKEN
                    : (function () {
                        throw Error(
                          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                            c.kind,
                        );
                      })(),
              );
            break;
          }
          case R.BotMsgMissingSecret:
          case R.BotMsgDecryptFailure: {
            o(
              "WAWebPostIncomingMessageDropMetric",
            ).postIncomingMessageDropMessageSecretError({
              msgInfo: i,
              msgMeta: l,
              msgBotInfo: a,
              enc: u,
            });
            break;
          }
          case R.Unknown:
            o(
              "WAWebPostIncomingMessageDropMetric",
            ).postIncomingMessageDropInvalidStanzaFromDecryptedMessageInfo({
              msgInfo: i,
              msgMeta: l,
              msgBotInfo: a,
              enc: u,
            });
        }
      }
    }
    function B(e, t) {
      var n,
        a = e.msgInfo,
        i = t.enc,
        l = t.error,
        s = t.errorType;
      switch (
        (W(e, t),
        o("WALogger")
          .WARN(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "decryptE2EPayload: msgId::",
                " e2eType:",
                " error:",
                "",
              ])),
            a.externalId,
            i.e2eType,
            (n = l.stack) != null ? n : String(l),
          )
          .tags("messaging"),
        s)
      ) {
        case R.SignalDuplicateMessage:
        case R.ReportingTokenDrop:
          break;
        case R.SignalRetryable:
        case R.UnknownDevice: {
          r("gkx")("26258") ||
            o("WALogger")
              .WARN(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "decryptE2EPayload: e2eType:",
                    " error:",
                    "",
                  ])),
                i.e2eType,
                l,
              )
              .tags("messaging")
              .sendLogs("handleMsg: decryption error");
          break;
        }
        case R.InvalidProtobuf: {
          var b = I(l);
          b != null &&
            (o("WAWebIsOfficialClient").isUnofficialStanzaId(a.externalId)
              ? o("WALogger")
                  .WARN(
                    d ||
                      (d = babelHelpers.taggedTemplateLiteralLoose([
                        "decryptE2EPayload: e2eType:",
                        " error:",
                        "",
                      ])),
                    i.e2eType,
                    l,
                  )
                  .tags("messaging")
                  .sendLogs("handleMsg from UC: " + l.name, {
                    sampling: b.sendLogs === !0 ? 0.01 : b.sendLogs,
                    skipFBLoggerReporting: b.skipFBLoggerReporting,
                  })
              : r("gkx")("26259") &&
                  l instanceof
                    o("WAWebHandleMsgError").MessageProtobufInvalidMessageTypes
                ? o("WALogger")
                    .WARN(
                      m ||
                        (m = babelHelpers.taggedTemplateLiteralLoose([
                          "decryptE2EPayload: e2eType:",
                          " error:",
                          "",
                        ])),
                      i.e2eType,
                      l,
                    )
                    .tags("messaging")
                    .sendLogs("(intern) handleMsg: " + l.name)
                : o("WALogger")
                    .WARN(
                      p ||
                        (p = babelHelpers.taggedTemplateLiteralLoose([
                          "decryptE2EPayload: e2eType:",
                          " error:",
                          "",
                        ])),
                      i.e2eType,
                      l,
                    )
                    .tags("messaging")
                    .sendLogs("handleMsg: " + l.name, {
                      sampling: b.sendLogs === !0 ? void 0 : b.sendLogs,
                      skipFBLoggerReporting: b.skipFBLoggerReporting,
                    }));
          break;
        }
        case R.DeviceSentMessage: {
          o("WALogger")
            .WARN(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "decryptE2EPayload: e2eType:",
                  " infoType:",
                  " isDirect:",
                  " error:",
                  "",
                ])),
              i.e2eType,
              a.type,
              a.isDirect,
              l,
            )
            .tags("messaging")
            .sendLogs("handleMsg: parse device sent message error");
          break;
        }
        case R.HsmMismatch: {
          o("WALogger")
            .WARN(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "decryptE2EPayload: e2eType:",
                  " error:",
                  "",
                ])),
              i.e2eType,
              l,
            )
            .tags("messaging")
            .sendLogs("handleMsg: hsm mismatch error");
          break;
        }
        case R.BroadcastEphSettings: {
          o("WALogger")
            .WARN(
              g ||
                (g = babelHelpers.taggedTemplateLiteralLoose([
                  "decryptE2EPayload: e2eType:",
                  " error:",
                  "",
                ])),
              i.e2eType,
              l,
            )
            .tags("messaging")
            .sendLogs(
              "handleMsg: failed to decrypt broadcast ephemeral settings",
            );
          break;
        }
        case R.OrphanBotMsg: {
          o("WALogger")
            .WARN(
              h ||
                (h = babelHelpers.taggedTemplateLiteralLoose([
                  "decryptE2EPayload: e2eType:",
                  " orphan bot msg deferred",
                ])),
              i.e2eType,
            )
            .tags("messaging");
          break;
        }
        case R.BotMsgMissingSecret: {
          o("WALogger")
            .WARN(
              y ||
                (y = babelHelpers.taggedTemplateLiteralLoose([
                  "decryptE2EPayload: e2eType:",
                  " error:",
                  "",
                ])),
              i.e2eType,
              l,
            )
            .tags("messaging")
            .sendLogs("handleMsg: bot message secret missing");
          break;
        }
        case R.BotMsgDecryptFailure:
        case R.Unknown: {
          o("WALogger")
            .WARN(
              C ||
                (C = babelHelpers.taggedTemplateLiteralLoose([
                  "decryptE2EPayload: e2eType:",
                  " error:",
                  "",
                ])),
              i.e2eType,
              l,
            )
            .tags("messaging")
            .sendLogs("handleMsg: parse decrypted message error");
          break;
        }
      }
    }
    function W(e, t) {
      if (t.errorType !== R.OrphanBotMsg) {
        var n = e.msgBotInfo,
          r = e.msgInfo,
          a = e.msgMeta;
        o("WAWebPostE2eMessageRecvMetric").postFailureE2eMessageRecvMetric({
          enc: t.enc,
          from: o("WAWebMsgProcessingApiUtils").getFrom(r),
          msgMeta: a,
          msgInfo: r,
          msgBotInfo: n,
          e2eFailureReason: q(t),
        });
      }
    }
    function q(e) {
      var t,
        n = e.error,
        r = e.errorType;
      return r === R.BotMsgMissingSecret
        ? o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON
            .MISSING_MESSAGE_SECRET
        : r === R.BotMsgDecryptFailure
          ? o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON
              .MESSAGE_SECRET_INVALID
          : r === R.SignalRetryable || r === R.SignalDuplicateMessage
            ? o("WAWebSignalE2eFailureReason").getSignalDecryptE2eFailureReason(
                n.message,
              )
            : (t = I(n)) == null
              ? void 0
              : t.e2eFailureReason;
    }
    function U(e, t, n) {
      var a = t.pkOrMsgFailedEnc,
        i = t.skMsgFailedEnc,
        l = i != null ? i : a;
      if (
        l != null &&
        !(
          (l.error instanceof
            o("WAProtoEntryLimitError").ProtobufEntryLimitError ||
            (l.error instanceof
              o("WAWebHandleMsgError").MessageValidationError &&
              l.error.code === "sticker_pack_over_limit")) &&
          r("justknobx")._("7544")
        ) &&
        o("WAWebMessagingGatingUtils").isMessageDropPlaceholderEnabled()
      ) {
        var s = e.msgInfo.chat;
        if ((s.isUser() || s.isGroup()) && !P(e)) {
          var u = null;
          switch (l.errorType) {
            case R.SignalRetryable:
            case R.SignalDuplicateMessage:
            case R.BroadcastEphSettings:
            case R.UnknownDevice:
            case R.OrphanBotMsg:
            case R.ReportingTokenDrop:
              break;
            case R.DeviceSentMessage:
            case R.InvalidProtobuf: {
              u = o("WAWebCreateNackFromStanza").NackReason.InvalidProtobuf;
              break;
            }
            case R.BotMsgMissingSecret: {
              var c;
              u =
                (c = A()) != null
                  ? c
                  : o("WAWebCreateNackFromStanza").NackReason.ParsingError;
              break;
            }
            case R.BotMsgDecryptFailure: {
              var d;
              u =
                (d = F(e)) != null
                  ? d
                  : o("WAWebCreateNackFromStanza").NackReason.ParsingError;
              break;
            }
            case R.HsmMismatch:
            case R.Unknown: {
              u = o("WAWebCreateNackFromStanza").NackReason.ParsingError;
              break;
            }
          }
          if (u != null) {
            var m = e.msgInfo.externalId;
            (o("WALogger")
              .WARN(
                b ||
                  (b = babelHelpers.taggedTemplateLiteralLoose([
                    "messageDrop: insert a debug placeholder for ",
                    ", reason: ",
                    "",
                  ])),
                m,
                l.errorType,
              )
              .tags("messaging"),
              n({
                type: o("WAWebMsgType").MSG_TYPE.DEBUG_PLACEHOLDER,
                msgInfo: e.msgInfo,
                nackReason: u,
              }));
          }
        }
      }
    }
    function V() {
      if (!r("gkx")("26258")) {
        var e,
          t =
            (e =
              n("cr:4122") == null
                ? void 0
                : n("cr:4122").isNextMessageDropped()) != null
              ? e
              : null;
        if (t == null) return;
        switch (
          (o("WALogger").LOG(
            v ||
              (v = babelHelpers.taggedTemplateLiteralLoose([
                "Dropping incoming message with ",
                " error",
              ])),
            t,
          ),
          t)
        ) {
          case R.SignalRetryable:
            throw new (o("WAWebSignalCommonErrors").SignalDecryptionError)(
              "errSignalErr",
            );
          case R.SignalDuplicateMessage:
            throw new (o("WAWebSignalCommonErrors").SignalDecryptionError)(
              "errDuplicateMsg",
            );
          case R.InvalidProtobuf:
            throw new (o("WAWebHandleMsgError").MessageValidationError)(
              "test",
              o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON
                .INVALID_MESSAGE,
            );
          case R.DeviceSentMessage:
            throw new (o("WAWebHandleMsgError").DeviceSentMessageError)(1, 1);
          default:
            return;
        }
      }
    }
    ((l.DecryptionErrorType = R),
      (l.createDecryptionHandler = D),
      (l.dropGroupRootKeyAppdataMismatch = $));
  },
  98,
);
