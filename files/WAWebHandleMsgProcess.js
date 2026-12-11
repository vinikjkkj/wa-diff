__d(
  "WAWebHandleMsgProcess",
  [
    "WACryptoPkcs7",
    "WALogger",
    "WAWebABProps",
    "WAWebAddonGatingUtils",
    "WAWebAddonQueryUtils",
    "WAWebBackendApi",
    "WAWebBackendEventBus",
    "WAWebBackendJobs.flow",
    "WAWebCoexV2PushnameUpdate",
    "WAWebConditionalRevealPreProcessor",
    "WAWebCurrentUser",
    "WAWebDBMsgUtils",
    "WAWebDeferrableProtocolMsg",
    "WAWebGalaxyFlowsUtils",
    "WAWebGetGroupAddressingMode",
    "WAWebGetMessageCache",
    "WAWebGetPlatformFromStanzaId",
    "WAWebHandleCloudApiThreadControlNotification",
    "WAWebHandleMsgError",
    "WAWebHandleMsgProcessUtils",
    "WAWebHandleMsgTypes",
    "WAWebHandleMsgValidate",
    "WAWebHandlePushnameUpdate",
    "WAWebLimitSharingAcp2HideReceivedMsgs",
    "WAWebLogMissingGroupParticipantMappings",
    "WAWebLogReceivedMessages",
    "WAWebMessageAssociationConstants",
    "WAWebMessagePluginSendsInactiveReceipt",
    "WAWebMessageProcessPlaceholder",
    "WAWebMessageProcessRenderable",
    "WAWebMessageQueueImpl",
    "WAWebMessageSecretLocationUtils",
    "WAWebMsgProcessingApiUtils",
    "WAWebMsgType",
    "WAWebOfflineAttrUtils",
    "WAWebOfflineResumeMsgProcessReporterWorkerCompatible",
    "WAWebProtobufsE2E.pb",
    "WAWebQuarantineActionUtils",
    "WAWebScheduledMsgReceivePreProcess",
    "WAWebSessionScopeWamUtils",
    "WAWebSignal",
    "WAWebUserPrefsNotifications",
    "WAWebUserUtils",
    "WAWebValidateReceivedOrgStatus",
    "WAWebVerifyProtobufMsgObjectKeys",
    "WAWebWamEnumDsmError",
    "WAWebWamEnumE2eFailureReason",
    "WAWebWasaRootSecretWriter",
    "WAWebWid",
    "WAWebWidFactory",
    "cr:10197",
    "cr:37440",
    "cr:402",
    "decodeProtobuf",
    "getErrorSafe",
    "isStringNullOrEmpty",
    "justknobx",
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
      S,
      R = (e = n("cr:37440")) != null ? e : {},
      L = R.castToAddonMsgData,
      E = R.getParentMsgKey;
    function k(e) {
      var t = e.info,
        n = e.plaintext,
        r = e.quarantineExtractedText;
      return {
        deviceSent: null,
        senderKey: null,
        rootSecretDistribute: null,
        storeMsg: null,
        renderableMsgs: [
          babelHelpers.extends(
            {},
            o("WAWebMsgProcessingApiUtils").generateBaseMsg(t),
            {
              type: o("WAWebMsgType").MSG_TYPE.QUARANTINED,
              kind: o("WAWebMsgType").MsgKind.QuarantinedMessage,
              quarantineOriginalProtobuf: n.slice().buffer,
              quarantineExtractedText: r,
            },
          ),
        ],
      };
    }
    async function I(e) {
      if (e.reparsing === !0) return q(e);
      var t = await U(e);
      if (t == null) return { hasInactiveMsg: !1 };
      var n = await T(e, t);
      if (n == null) return { hasInactiveMsg: !1 };
      var r = await F(n),
        o = r.receipt;
      return o;
    }
    function T(e, t) {
      return D(e, t, { quarantineAction: null, preProcessingDone: !1 });
    }
    async function D(e, t, n) {
      var a = n.preProcessingDone,
        i = n.quarantineAction,
        l = n.reportingTokenValidation,
        d = l === void 0 ? null : l,
        m = e.bizInfo,
        p = e.e2eInfo,
        _ = e.info,
        f = e.msgMeta,
        g = e.paymentInfo,
        h = e.reparsing === !0,
        y = o("WAWebMsgProcessingApiUtils").getFrom(_),
        C = H(_, p, h);
      (await x(_, t.proto, a),
        _.type === o("WAWebHandleMsgTypes").MESSAGE_TYPE.PEER_BROADCAST &&
          p.retryCount > 0 &&
          (await G(_)));
      var b = await $(e, t, i),
        v = b.parsed,
        S = b.quarantineAction;
      if (o("WAWebDeferrableProtocolMsg").isDeferrableProtocolMsg(v)) {
        var R = o("WAWebDeferrableProtocolMsg").handleDeferrableProtocolMsg({
          bizInfo: m,
          from: y,
          info: _,
          parsed: v,
          paymentInfo: g,
          plaintext: t.plaintext,
        });
        return (R != null && (await R), null);
      }
      if (v.securityNotificationEnabled)
        return (
          y == null || !(y instanceof r("WAWebWid"))
            ? o("WALogger")
                .ERROR(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "Handle security notification empty wid error",
                    ])),
                )
                .sendLogs("Handle security notification empty wid error")
            : o("WAWebUserUtils").isMePrimary(y)
              ? o("WAWebUserPrefsNotifications").setGlobalSecurityNotifications(
                  v.securityNotificationEnabled.isEnabled,
                )
              : o("WALogger")
                  .ERROR(
                    u ||
                      (u = babelHelpers.taggedTemplateLiteralLoose([
                        "Handle security notification payload wid error",
                      ])),
                  )
                  .sendLogs("Handle security notification payload wid error"),
          null
        );
      if (v.cloudApiThreadControlNotification)
        return (
          r("WAWebHandleCloudApiThreadControlNotification")(
            v.cloudApiThreadControlNotification,
          ),
          null
        );
      if (v.lidMigrationSyncMessage != null)
        return (
          o("WALogger")
            .ERROR(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "[LID] received peer migration stanza but client-to-LID migration is no longer supported, sender: ",
                  "",
                ])),
              o("WAWebGetPlatformFromStanzaId").getPlatformFromStanzaId(
                _.externalId,
              ),
            )
            .sendLogs(
              o("WAWebUserUtils").isMeAccount(y)
                ? "lid-migration-peer-stanza-received"
                : "lid-migration-non-peer-stanza-received",
            ),
          null
        );
      await N(v, e, t.proto, S, a);
      var L = await M(v, _, t),
        E = L.loggedRenderableMsgs,
        k = L.renderableMsgs,
        I =
          h || a || K(k) !== "renderable"
            ? d
            : await o(
                "WAWebHandleMsgValidate",
              ).validateReportingTokenBeforeReceipt(k);
      return {
        bizInfo: m,
        decodedPlaintext: t.plaintext,
        e2eInfo: p,
        info: _,
        loggedRenderableMsgs: E,
        messageOverwriteOption: C,
        msgMeta: f,
        paymentInfo: g,
        quarantineAction: S,
        renderableMsgs: k,
        reparsing: h,
        reportingTokenValidation: I,
        rootSecretDistribute: v.rootSecretDistribute,
        scheduledMsgViewMode: t.scheduledMsgViewMode,
        senderKey: v.senderKey,
      };
    }
    async function x(e, t, n) {
      if (!n) {
        var r = await o("WAWebHandleMsgProcessUtils").preProcessMsg(e, t);
        ((r == null ? void 0 : r.senderOrRecipientAccountTypeHosted) === !0 &&
          (e.senderOrRecipientAccountTypeHosted = !0),
          (r == null ? void 0 : r.hostedBizEncMismatch) === !0 &&
            (e.hostedBizEncStateMismatch = !0));
      }
    }
    async function $(e, t, n) {
      var r = t.plaintext,
        a = t.proto,
        i = e.bizInfo,
        l = e.e2eInfo,
        s = e.hsmInfo,
        u = e.info,
        c = e.msgBotInfo,
        d = e.msgMeta,
        m = e.paymentInfo,
        p = e.reportingTokenInfo,
        _ = o(
          "WAWebOfflineResumeMsgProcessReporterWorkerCompatible",
        ).msgProcessReporter.startMarker(
          o("WAWebOfflineResumeMsgProcessReporterWorkerCompatible")
            .msgProcessReporter.stage.Parsing,
        ),
        f =
          n != null
            ? n
            : await o("WAWebQuarantineActionUtils").getQuarantineAction(
                a,
                o("WAWebMsgProcessingApiUtils").getFrom(u),
              ),
        g =
          f.type === "NoQuarantine"
            ? await o("WAWebMsgProcessingApiUtils").parseMessage({
                info: u,
                ciphertextType: l.e2eType,
                msgProtobuf: a,
                paymentInfo: m,
                bizInfo: i,
                hsmInfo: s,
                hidePlaceholder: l.hideFail,
                processDecryptedProtoParams: e,
                msgBotInfo: c,
                meta: d,
                reportingTokenInfo: p,
                isMessageRetry: l.retryCount > 0,
                isOffline: u.offline != null,
                protobufBytes: r,
              })
            : k({
                info: u,
                plaintext: r,
                quarantineExtractedText: o(
                  "WAWebQuarantineActionUtils",
                ).maybeGetQuarantineText(f),
              });
      return (P(g, l), _ == null || _(), { parsed: g, quarantineAction: f });
    }
    function P(e, t) {
      if (
        o("WAWebCurrentUser").isEmployee() &&
        o("WAWebABProps").getABPropConfigValue(
          "wa_web_debug_color_code_retry_messages",
        )
      ) {
        var n;
        (n = e.renderableMsgs) == null ||
          n.forEach(function (e) {
            t.retryCount > 0 && (e.backgroundColor = 16711680);
          });
      }
    }
    async function N(e, t, n, r, a) {
      var i = t.bizInfo,
        l = t.e2eInfo,
        s = t.info,
        u = t.msgMeta,
        c = t.reparsing;
      await z(e, s, a);
      var d = e.renderableMsgs,
        m = e.senderKey;
      o("WAWebHandleMsgValidate").renderableMessagesValidation({
        renderableMsgs: d,
        msgMeta: u,
        info: s,
        proto: n,
        bizInfo: i,
        hasParsedSenderKey: m != null,
        e2eInfo: c === !0 ? null : l,
      });
      var p = c !== !0 && !a;
      (o("WAWebHandleMsgValidate").logAddPixKeyOfferReceipt({
        info: s,
        isFirstReceipt: p,
        isQuarantined: r.type !== "NoQuarantine",
        proto: n,
        renderableMsgs: d,
      }),
        o("WAWebHandleMsgValidate").validateAddPixKeyOfferSender({
          info: s,
          proto: n,
          renderableMsgs: d,
        }),
        p &&
          (await o("WAWebValidateReceivedOrgStatus").validateReceivedOrgStatus(
            s,
            d[0],
          )));
    }
    async function M(e, t, n) {
      var r = n.proto,
        a = n.scheduledMsgViewMode,
        i = await o("WAWebGalaxyFlowsUtils").maybeAddGalaxyFlowMessageIds(
          e.renderableMsgs,
        ),
        l = await o(
          "WAWebLimitSharingAcp2HideReceivedMsgs",
        ).hideMsgsReceivedInAcp2RestrictedChat({
          messageType: t.type,
          msgs: o(
            "WAWebConditionalRevealPreProcessor",
          ).applyScheduledMsgViewMode(
            e.storeMsg != null ? [e.storeMsg].concat(i) : i,
            a,
          ),
          proto: r,
        });
      return { loggedRenderableMsgs: i, renderableMsgs: l };
    }
    function w(e, t, n) {
      var r = n.quarantineAction,
        a = n.reportingTokenValidation,
        i = n.scheduledMsgViewMode,
        l = o("decodeProtobuf").decodeProtobuf(
          o("WAWebProtobufsE2E.pb").MessageSpec,
          t,
        );
      return D(
        babelHelpers.extends({}, e, {
          decrypted: t.slice().buffer,
          isPadded: !1,
        }),
        { plaintext: t, proto: l, scheduledMsgViewMode: i },
        {
          quarantineAction: r,
          preProcessingDone: !0,
          reportingTokenValidation: a,
        },
      );
    }
    function A(e) {
      return babelHelpers.extends({}, e, {
        rootSecretDistribute: null,
        senderKey: null,
      });
    }
    async function F(e, t) {
      var n = e.bizInfo,
        r = e.info,
        o = e.messageOverwriteOption,
        a = e.msgMeta,
        i = e.paymentInfo,
        l = e.renderableMsgs,
        s = e.reparsing,
        u = e.reportingTokenValidation,
        c = Q({
          renderableMsgs: l,
          reparsing: s,
          bizInfo: n,
          msgMeta: a,
          paymentInfo: i,
          info: r,
          messageOverwriteOption: o,
          callerHandles: t == null ? void 0 : t.callerHandles,
          messageWriter: t == null ? void 0 : t.messageWriter,
          reportingTokenValidation: u,
        }),
        d = c.hasInactiveMsg,
        m = c.tasks,
        p = await O(l),
        _ = Promise.all(B(e));
      J(r, a);
      var f = re(r.chat),
        g = await Promise.all([Promise.all(m), _]),
        h = g[0];
      return (
        await W(e, f),
        { receipt: { hasInactiveMsg: d, isOrphanAddon: p }, staged: h[0] }
      );
    }
    async function O(e) {
      if (
        !o("WAWebABProps").getABPropConfigValue(
          "web_send_orphan_in_receipts_enabled",
        )
      )
        return !1;
      var t = Y(e[0]);
      if (t == null) return !1;
      var n = await o("WAWebAddonQueryUtils").getParentMsgsByMsgKey([t]),
        r = n.get(t.toString());
      return (
        r == null ||
        r.type === o("WAWebMsgType").MSG_TYPE.CIPHERTEXT ||
        (r.type === o("WAWebMsgType").MSG_TYPE.UNKNOWN &&
          (r.futureproofType == null ||
            !o(
              "WAWebMessageAssociationConstants",
            ).orphanIneligibleFutureproofTypes.has(r.futureproofType)))
      );
    }
    function B(e) {
      var t = e.info,
        n = e.rootSecretDistribute,
        r = e.senderKey,
        a = [];
      if (
        (r != null &&
          a.push(
            o("WAWebSignal").Session.createGroupSignalSession(
              t.author,
              r.groupId,
              r.key,
            ),
          ),
        n != null)
      )
        if (o("WAWebUserUtils").isMeAccount(t.author)) {
          var i = n.chatJid,
            l = n.rootSecret,
            s = n.stanzaId;
          a.push(
            o("WAWebWasaRootSecretWriter").applyWasaRootSecretForId(i, s, l),
          );
        } else
          o("WALogger").WARN(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "[wasa] dropping rootSecretDistribute from non-self author ",
                "",
              ])),
            t.author.toString(),
          );
      return a;
    }
    async function W(e, t) {
      var n = e.e2eInfo,
        r = e.info,
        a = e.loggedRenderableMsgs,
        i = e.msgMeta,
        l = await t;
      (o(
        "WAWebLogMissingGroupParticipantMappings",
      ).logMissingGroupParticipantMappings({
        author: r.author,
        groupId: r.chat,
        localAddressingMode: l,
        serverAddressingMode: r.addressingMode,
      }),
        o("WAWebLogReceivedMessages").logReceivedMessagesInWAM({
          msgs: a,
          offline: o("WAWebOfflineAttrUtils").toOfflineNumber(r.offline),
          arrivedOffline: o("WAWebOfflineAttrUtils").hasArrivedOffline(r),
          tsMillis: r.ts * 1e3,
          clientReceivedTsMillis: r.clientReceivedTsMillis,
          msgProcessStartTsMillis: r.msgProcessStartTsMillis,
          msgProcessEndTsMillis: r.msgProcessEndTsMillis,
          serverAddressingMode: r.addressingMode,
          isPq: n.isPq,
          localAddressingMode: l,
          oppositeHasUsername: o("WAWebUserUtils").isMeAccount(r.author)
            ? r.peerRecipientUsername != null
            : r.username != null,
          sessionScope: o(
            "WAWebSessionScopeWamUtils",
          ).getIncomingSkdmSessionScopeForMessageReceive({
            from: o("WAWebMsgProcessingApiUtils").getFrom(r),
            isGroupStatus: i == null ? void 0 : i.isGroupStatus,
            isSkdm: i == null ? void 0 : i.isSkdm,
            metaSessionScope: i == null ? void 0 : i.metaSessionScope,
          }),
        }));
    }
    async function q(e) {
      var t = e.bizInfo,
        n = e.e2eInfo,
        a = e.hsmInfo,
        i = e.info,
        l = e.msgBotInfo,
        s = e.msgMeta,
        u = e.paymentInfo,
        c = e.reportingTokenInfo,
        d = await U(e);
      if (d == null) return { hasInactiveMsg: !1 };
      var f = d.plaintext,
        g = d.proto,
        h = d.scheduledMsgViewMode,
        y = o("WAWebMsgProcessingApiUtils").getFrom(i),
        C = H(i, n, !0),
        b = r("justknobx")._("5752")
          ? await o("WAWebQuarantineActionUtils").getQuarantineAction(g, y)
          : o("WAWebQuarantineActionUtils").QuarantineAction.NoQuarantine;
      o("WALogger")
        .LOG(
          m ||
            (m = babelHelpers.taggedTemplateLiteralLoose([
              "[processDecryptedMessageProto] reparsing msgId=",
              "",
            ])),
          i.externalId,
        )
        .tags("messaging");
      var v =
        b === o("WAWebQuarantineActionUtils").QuarantineAction.NoQuarantine
          ? await o("WAWebMsgProcessingApiUtils").parseMessage({
              info: i,
              ciphertextType: n.e2eType,
              msgProtobuf: g,
              paymentInfo: u,
              bizInfo: t,
              hsmInfo: a,
              hidePlaceholder: n.hideFail,
              processDecryptedProtoParams: e,
              msgBotInfo: l,
              meta: s,
              reportingTokenInfo: c,
              isMessageRetry: n.retryCount > 0,
              isOffline: i.offline != null,
              protobufBytes: f,
            })
          : k({
              info: i,
              plaintext: f,
              quarantineExtractedText: o(
                "WAWebQuarantineActionUtils",
              ).maybeGetQuarantineText(b),
            });
      if (v.renderableMsgs == null) {
        o("WALogger").ERROR(
          p ||
            (p = babelHelpers.taggedTemplateLiteralLoose([
              "parsed render able msgs not reparsed as expected",
            ])),
        );
        var S = await D(e, d, { quarantineAction: b, preProcessingDone: !1 });
        return S == null ? { hasInactiveMsg: !1 } : (await F(S)).receipt;
      }
      var R = await ne(
        o("WAWebConditionalRevealPreProcessor").applyScheduledMsgViewMode(
          v.renderableMsgs,
          h,
        ),
      );
      (o("WAWebHandleMsgValidate").renderableMessagesValidation({
        renderableMsgs: R,
        msgMeta: s,
        info: i,
        proto: g,
        bizInfo: t,
        hasParsedSenderKey: v.senderKey != null,
        e2eInfo: null,
      }),
        o("WAWebHandleMsgValidate").validateAddPixKeyOfferSender({
          info: i,
          proto: g,
          renderableMsgs: R,
        }));
      var L = Q({
          renderableMsgs: R,
          reparsing: !0,
          bizInfo: t,
          msgMeta: s,
          paymentInfo: u,
          info: i,
          messageOverwriteOption: C,
        }),
        E = L.hasInactiveMsg,
        I = L.tasks;
      return (
        await Promise.all(I),
        o("WALogger")
          .LOG(
            _ ||
              (_ = babelHelpers.taggedTemplateLiteralLoose([
                "[processDecryptedMessageProto] reparsed msgId=",
                "",
              ])),
            i.externalId,
          )
          .tags("messaging"),
        { hasInactiveMsg: E }
      );
    }
    async function U(e) {
      var t = e.decrypted,
        r = e.e2eInfo,
        a = e.info,
        i = e.isPadded,
        l = i === void 0 ? !0 : i,
        s = e.reparsing === !0,
        u =
          r.e2eType === o("WAWebBackendJobs.flow").CiphertextType.Msmsg
            ? !1
            : l,
        c = u
          ? o("WACryptoPkcs7").unpadPkcs7(new Uint8Array(t))
          : new Uint8Array(t),
        d = o("decodeProtobuf").decodeProtobuf(
          o("WAWebProtobufsE2E.pb").MessageSpec,
          c,
        );
      if (
        (o("WAWebVerifyProtobufMsgObjectKeys").verifyProtobufMessageObjectKeys(
          d,
        ),
        o("WAWebMessageSecretLocationUtils").verifyTopLevelMessageSecret({
          context: o("WAWebMessageSecretLocationUtils")
            .MessageSecretCheckContext.Receiver,
          proto: d,
          stanzaId: a.externalId,
        }),
        !s &&
          (n("cr:402") == null
            ? void 0
            : n("cr:402").shouldDropAeaWassMessage(a, d.messageContextInfo)) ===
            !0)
      )
        throw new (o("WAWebHandleMsgError").MessageValidationError)(
          "CoEx relay message without a valid attestation",
          o("WAWebWamEnumE2eFailureReason").E2E_FAILURE_REASON
            .WASS_INVALID_ATTESTATION,
        );
      var m = o(
        "WAWebScheduledMsgReceivePreProcess",
      ).getIncomingConditionalRevealMessage(d);
      return m == null
        ? { plaintext: c, proto: d, scheduledMsgViewMode: null }
        : V(e, { plaintext: c, proto: d, scheduledMsgViewMode: null }, m);
    }
    async function V(e, t, n) {
      var r = e.e2eInfo,
        a = e.info,
        i = e.msgMeta,
        l = e.reportingTokenInfo;
      (o("WAWebHandleMsgValidate").validateConditionalRevealGroupHistoryLabel(
        i,
        r,
      ),
        (i == null ? void 0 : i.appdata) != null &&
          o("WAWebHandleMsgValidate").rejectAppdataMismatch({
            appdata: i.appdata,
            msgType: "conditional_reveal",
            msgSubtype: null,
            hasParsedSenderKey: null,
          }));
      var s = await o(
        "WAWebScheduledMsgReceivePreProcess",
      ).preProcessIncomingScheduledMsg({
        conditionalRevealMessage: n,
        info: a,
        msgMeta: i,
        plaintext: t.plaintext,
        proto: t.proto,
        reportingTokenInfo: l,
      });
      if (s.skipProcessing) return null;
      var u = s.plaintext,
        c = s.proto,
        d = s.scheduledMsgViewMode;
      return (
        c !== t.proto &&
          (o(
            "WAWebVerifyProtobufMsgObjectKeys",
          ).verifyProtobufMessageObjectKeys(c),
          o("WAWebMessageSecretLocationUtils").verifyTopLevelMessageSecret({
            context: o("WAWebMessageSecretLocationUtils")
              .MessageSecretCheckContext.Receiver,
            proto: c,
            stanzaId: a.externalId,
          })),
        { plaintext: u, proto: c, scheduledMsgViewMode: d }
      );
    }
    function H(e, t, n) {
      return (t.retryCount > 0 &&
        o("WAWebMsgProcessingApiUtils").isRevokeInfo(e)) ||
        n
        ? o("WAWebHandleMsgTypes").MessageOverwriteOption.RETRY
        : o("WAWebHandleMsgTypes").MessageOverwriteOption.NO_OVERWRITE;
    }
    async function G(e) {
      var t = await o("WAWebDBMsgUtils").getMsgByMsgKey(
        o("WAWebMsgProcessingApiUtils").messageInfoToKey(e),
      );
      (t == null ? void 0 : t.bclParticipants) != null
        ? (e.bclParticipants = t.bclParticipants)
        : (t == null ? void 0 : t.broadcastParticipants) != null &&
          (e.bclParticipants = t.broadcastParticipants.map(function (e) {
            return { wid: o("WAWebWidFactory").asUserWidOrThrow(e) };
          }));
    }
    async function z(e, t, n) {
      var r = !1;
      if (
        (e.deviceSent == null
          ? (r = !0)
          : e.deviceSent.phash != null && e.deviceSent.phash !== ""
            ? (r = await o("WAWebHandleMsgValidate").validateBclHash(
                e.deviceSent.phash,
                e.deviceSent.info,
              ))
            : e.deviceSent.destination &&
              (r =
                n ||
                (await o("WAWebHandleMsgValidate").validateMsgDestination(
                  e.deviceSent.destination,
                  t,
                ))),
        !r)
      )
        throw new (o("WAWebHandleMsgError").DeviceSentMessageError)(
          o("WAWebMsgProcessingApiUtils").getDeviceType(t.author),
          o("WAWebWamEnumDsmError").DSM_ERROR.INVALID_DSM,
        );
    }
    function j(e) {
      var t = e[0];
      return t == null
        ? !1
        : (o("WAWebAddonGatingUtils").isUnifiedInfraEnabledForType == null
              ? void 0
              : o("WAWebAddonGatingUtils").isUnifiedInfraEnabledForType(
                  t.type,
                )) === !0 && (L == null ? void 0 : L(t)) != null
          ? !0
          : t.kind === o("WAWebMsgType").MsgKind.PollVoteEncrypted
            ? !1
            : t.type === o("WAWebMsgType").MSG_TYPE.KEEP_IN_CHAT ||
              o("WAWebMessagePluginSendsInactiveReceipt").sendsInactiveReceipt(
                t.type,
                t.subtype,
              );
    }
    function K(e) {
      var t = e[0];
      return o("WAWebAddonGatingUtils").isUnifiedInfraEnabledForType(
        t == null ? void 0 : t.type,
      ) &&
        L != null &&
        L(t)
        ? "addon"
        : t == null
          ? null
          : t.kind === o("WAWebMsgType").MsgKind.PollVoteEncrypted
            ? "pollVote"
            : t.type === o("WAWebMsgType").MSG_TYPE.KEEP_IN_CHAT
              ? "keepInChat"
              : t.type === o("WAWebMsgType").MSG_TYPE.PROTOCOL &&
                  t.subtype === "message_edit"
                ? "messageEdit"
                : t.type === o("WAWebMsgType").MSG_TYPE.PROTOCOL &&
                    t.subtype === "ephemeral_sync_response"
                  ? "ephemeralSyncResponse"
                  : "renderable";
    }
    function Q(e) {
      var t = e.bizInfo,
        n = e.callerHandles,
        r = e.info,
        a = e.messageOverwriteOption,
        i = e.messageWriter,
        l = e.msgMeta,
        s = e.paymentInfo,
        u = e.renderableMsgs,
        c = e.reparsing,
        d = e.reportingTokenValidation,
        m = [],
        p = (n == null ? void 0 : n.has("flush")) === !0,
        _ = u[0],
        S = K(u),
        R = S === "addon" ? (L == null ? void 0 : L(_)) : null;
      return (
        R != null
          ? (o("WALogger").LOG(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "processMsgs: addon",
                ])),
            ),
            m.push(
              te({
                messageOverwriteOption: a,
                messageWriter: i,
                msg: R,
                msgInfo: r,
                reparsing: c,
                flushedByCaller: p,
              }),
            ))
          : S === "pollVote" &&
              _ != null &&
              _.kind === o("WAWebMsgType").MsgKind.PollVoteEncrypted
            ? (o("WALogger").LOG(
                g ||
                  (g = babelHelpers.taggedTemplateLiteralLoose([
                    "processMsgs: pollVote",
                  ])),
              ),
              m.push(ee(_, r, c, p, i)))
            : S === "keepInChat"
              ? (o("WALogger").LOG(
                  h ||
                    (h = babelHelpers.taggedTemplateLiteralLoose([
                      "processMsgs: keepInChat",
                    ])),
                ),
                m.push(
                  o("WAWebHandleMsgProcessUtils").processKeepInChatMsg({
                    messageWriter: i,
                    msg: u[0],
                    msgInfo: r,
                    msgMeta: l,
                    reparsing: c,
                  }),
                ))
              : S === "messageEdit"
                ? (o("WALogger").LOG(
                    y ||
                      (y = babelHelpers.taggedTemplateLiteralLoose([
                        "processMsgs: messageEdit",
                      ])),
                  ),
                  m.push(
                    o("WAWebHandleMsgProcessUtils").processEditProtocolMsg({
                      messageWriter: i,
                      msg: u[0],
                      msgInfo: r,
                      msgMeta: l,
                      reparsing: c,
                    }),
                  ))
                : S === "ephemeralSyncResponse"
                  ? (o("WALogger").LOG(
                      C ||
                        (C = babelHelpers.taggedTemplateLiteralLoose([
                          "processMsgs: ephemeralSyncResponse",
                        ])),
                    ),
                    m.push(
                      o(
                        "WAWebHandleMsgProcessUtils",
                      ).processEphemeralSyncResponseMsg({
                        messageWriter: i,
                        msg: u[0],
                        msgInfo: r,
                        msgMeta: l,
                        reparsing: c,
                      }),
                    ))
                  : S === "renderable" &&
                    (_ != null &&
                    o(
                      "WAWebMessagePluginSendsInactiveReceipt",
                    ).sendsInactiveReceipt(_.type, _.subtype)
                      ? o("WALogger").LOG(
                          b ||
                            (b = babelHelpers.taggedTemplateLiteralLoose([
                              "processMsgs: inactive ",
                              "",
                            ])),
                          _.type,
                        )
                      : o("WALogger").LOG(
                          v ||
                            (v = babelHelpers.taggedTemplateLiteralLoose([
                              "processMsgs: renderableMsgs",
                            ])),
                        ),
                    m.push(
                      o(
                        "WAWebMessageProcessRenderable",
                      ).processRenderableMessages(u, r, s, t, l, a, c, {
                        callerHandles: n,
                        messageWriter: i,
                        reportingTokenValidation: d,
                      }),
                    )),
        { tasks: m, hasInactiveMsg: j(u) }
      );
    }
    function X(e, t, n, r, a, i, l) {
      return o("WAWebMessageProcessRenderable").processRenderableMessages(
        e,
        t,
        n,
        r,
        a,
        i,
        l,
      );
    }
    function Y(e) {
      if (e == null) return null;
      if ((L == null ? void 0 : L(e)) != null) {
        var t;
        return (t = E == null ? void 0 : E(e)) != null ? t : null;
      }
      return e.kind === o("WAWebMsgType").MsgKind.PollVoteEncrypted &&
        e.pollUpdateParentKey
        ? e.pollUpdateParentKey
        : e.type === o("WAWebMsgType").MSG_TYPE.KEEP_IN_CHAT && e.kicKey
          ? e.kicKey
          : e.type === o("WAWebMsgType").MSG_TYPE.PROTOCOL &&
              e.subtype === "message_edit" &&
              e.protocolMessageKey != null
            ? e.protocolMessageKey
            : null;
    }
    function J(e, t) {
      var n = e.pushname;
      if (!r("isStringNullOrEmpty")(n)) {
        var a = o("WAWebCoexV2PushnameUpdate").maybeGetCoexV2PushnameUpdatePlan(
            e,
            t,
          ),
          i = a == null ? e.author : a.target;
        i != null &&
          o("WAWebHandlePushnameUpdate").updatePushname(
            i,
            n,
            e.offline != null,
          );
      }
    }
    async function Z(e) {
      var t = await o(
        "WAWebMessageProcessPlaceholder",
      ).processPlaceholderMessage(e);
      return (t == null ? void 0 : t.rendered) === !0;
    }
    async function ee(e, t, n, r, a) {
      a === void 0 && (a = o("WAWebGetMessageCache").getMessageCache());
      var i = t.offline != null && !n,
        l = e,
        s = a.addMessages(
          [{ msg: l }],
          !r &&
            o("WAWebMessageQueueImpl").shouldFlushMessageImmediately(
              i,
              o("WAWebBackendEventBus").BackendEventBus.isOfflineDeliveryEnd,
            ),
        );
      return (
        !r &&
          (n ||
            (o("WAWebBackendEventBus").BackendEventBus.isMainStreamReadyMd &&
              o("WAWebBackendEventBus").BackendEventBus
                .isOfflineDeliveryEnd)) &&
          (await s),
        { written: s }
      );
    }
    async function te(e) {
      var t = e.flushedByCaller,
        n = e.messageOverwriteOption,
        r = e.messageWriter,
        a = r === void 0 ? o("WAWebGetMessageCache").getMessageCache() : r,
        i = e.msg,
        l = e.msgInfo,
        s = e.reparsing,
        u = l.offline != null && !s,
        c = i,
        d = a.addMessages(
          [{ msg: c }],
          !t &&
            o("WAWebMessageQueueImpl").shouldFlushMessageImmediately(
              u,
              o("WAWebBackendEventBus").BackendEventBus.isOfflineDeliveryEnd,
            ),
        );
      return (
        !t &&
          (s ||
            (o("WAWebBackendEventBus").BackendEventBus.isMainStreamReadyMd &&
              o("WAWebBackendEventBus").BackendEventBus
                .isOfflineDeliveryEnd)) &&
          (await d),
        n === o("WAWebHandleMsgTypes").MessageOverwriteOption.RETRY &&
          o("WAWebBackendApi").frontendFireAndForget("removePlaceholder", {
            msg: i,
          }),
        { written: d }
      );
    }
    async function ne(e) {
      return Promise.all(
        e.map(async function (e) {
          var t;
          try {
            var n;
            t =
              (n = await o("WAWebDBMsgUtils").getMsgByMsgKey(e.id)) == null
                ? void 0
                : n.ack;
          } catch (t) {
            return (
              o("WALogger")
                .WARN(
                  S ||
                    (S = babelHelpers.taggedTemplateLiteralLoose([
                      "keepStoredAcks: stored msg lookup failed, keeping reparsed ack",
                    ])),
                )
                .catching(r("getErrorSafe")(t)),
              e
            );
          }
          return t != null && (e.ack == null || t > e.ack)
            ? babelHelpers.extends({}, e, { ack: t })
            : e;
        }),
      );
    }
    function re(e) {
      return o("WAWebGetGroupAddressingMode").getGroupAddressingMode(e);
    }
    ((l.processDecryptedMessageProto = I),
      (l.prepareDecryptedMessage = T),
      (l.prepareReplayedMessage = w),
      (l.withoutCryptoStateInstalls = A),
      (l.applyPreparedMessage = F),
      (l.isOrphanAddonMessage = O),
      (l.startCryptoStateInstalls = B),
      (l.decodeDecryptedProto = U),
      (l.hasInactiveRenderableMsg = j),
      (l.processMsgs = Q),
      (l.processRenderableMsg = X),
      (l.getOrphanCheckParentKey = Y),
      (l.updateIncomingMessagePushname = J),
      (l.processPlaceholderMsg = Z));
  },
  98,
);
