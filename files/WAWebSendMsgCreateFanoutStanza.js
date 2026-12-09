__d(
  "WAWebSendMsgCreateFanoutStanza",
  [
    "WABase64",
    "WACryptoHmac",
    "WALogger",
    "WAWap",
    "WAWebABProps",
    "WAWebAdvSignatureApi",
    "WAWebApiContact",
    "WAWebApiMessageInfoStore",
    "WAWebBackendJobs.flow",
    "WAWebBackendJobsCommon",
    "WAWebBizCoexUtils",
    "WAWebBotBaseGating",
    "WAWebBotUtils",
    "WAWebChatCollection",
    "WAWebCoexV2RelayEligibility",
    "WAWebCoexV2SendContribution",
    "WAWebCommsAckParser",
    "WAWebCommsWapMd",
    "WAWebContactCollection",
    "WAWebDBUpdateMessageTable",
    "WAWebDeviceSentMessageProtoUtils",
    "WAWebE2EProtoGenerator",
    "WAWebE2EProtoUtils",
    "WAWebEncryptMsgProtobuf",
    "WAWebHandleMsgCommon",
    "WAWebHandleMsgError",
    "WAWebHatchMetadataBotCopy",
    "WAWebICDCMetaApi",
    "WAWebManageE2ESessionsJob",
    "WAWebMetaAiConversationThreadId",
    "WAWebMsgFanoutTypes",
    "WAWebMsgGetters",
    "WAWebMsgRcatUtils",
    "WAWebPQGatingUtils",
    "WAWebPostPrekeysDepletionMetric",
    "WAWebReportingTokenUtils",
    "WAWebSendMsgBotStanza",
    "WAWebSendMsgCommonApi",
    "WAWebSendMsgCtwaAttributionNode",
    "WAWebSendMsgMetaNode",
    "WAWebSendMsgTypes",
    "WAWebSessionScope",
    "WAWebSignalProtocolStore",
    "WAWebSignalSessionApi",
    "WAWebSimpleSignalPNToFBIDMigration",
    "WAWebThreadMsgUtils",
    "WAWebTrustedContactsUtils",
    "WAWebUserPrefsIndexedDBStorage",
    "WAWebUserUtils",
    "WAWebUsernameGatingUtils",
    "WAWebUsernameTypes",
    "WAWebWamEnumMessageType",
    "WAWebWamEnumPrekeysFetchContext",
    "WAWebWamNumberToSizeBucket",
    "WAWebWasaHatchOutboundWrapper",
    "WAWebWidFactory",
    "WAWebWidToJid",
    "cr:627",
    "err",
    "getErrorSafe",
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
      h = {
        body: null,
        botBody: null,
        deviceEncs: [],
        isPq: null,
        shouldHaveIdentity: !1,
      };
    function y(e, t) {
      return e.length === 0 && t != null;
    }
    function C(e, t) {
      return e ? Promise.resolve(h) : L(t);
    }
    function b(e) {
      var t = e.isAgentOnly,
        n = e.msgProtobuf,
        r = e.option,
        a = e.scheduledMsgMetadata;
      if (
        r.fanoutType !== o("WAWebMsgFanoutTypes").FanoutType.GROUP_DIRECT ||
        t
      )
        return null;
      var i =
        (a == null ? void 0 : a.kind) === "schedule"
          ? a.originalMediaType
          : o("WAWebBackendJobsCommon").mediaTypeFromProtobuf(n);
      return o("WAWap").wap("enc", {
        v: o("WAWap").CUSTOM_STRING(
          o("WAWebBackendJobsCommon").CIPHERTEXT_VERSION.toString(),
        ),
        type: o("WAWap").CUSTOM_STRING(
          o("WAWebBackendJobs.flow").CiphertextType.Skmsg,
        ),
        mediatype: o("WAWebBackendJobsCommon").encodeMaybeMediaType(i),
      });
    }
    function v(e) {
      var t = e.isAgentOnly,
        n = e.msg,
        r = e.msgProtobuf,
        a = e.option;
      return t
        ? Promise.resolve(null)
        : o("WAWebReportingTokenUtils").genReportingTokenBodyForStanza(
            n,
            r,
            n.id.toString(),
            a.isResendingMsg === !0 ? "resend" : "send",
          );
    }
    function S(e, t, n) {
      return {
        ciphertext: t,
        isPqSession: o("WAWebEncryptMsgProtobuf").isPqxdhCiphertext(t),
        participant: e,
        type: n,
      };
    }
    async function R(e, t) {
      var n = t.sessionScope;
      if (
        (n != null && n !== o("WAWebSessionScope").SessionScope.DEFAULT) ||
        t.fanoutType !== o("WAWebMsgFanoutTypes").FanoutType.CHAT ||
        e.isHosted() ||
        e.isBot() ||
        e.isFbidBot() ||
        !o("WAWebPQGatingUtils").isPq1on1MessageEnabled()
      )
        return n;
      var r = await o("WAWebSignalSessionApi").hasSignalSessions(
          [e],
          o("WAWebSessionScope").SessionScope.PQ,
        ),
        a = r[0];
      return a ? o("WAWebSessionScope").SessionScope.PQ : n;
    }
    async function L(t) {
      var n,
        a = t.botStanzaAttrs,
        i = t.coexV2RelayPlan,
        l = t.coexV2SimpleSignalPolicy,
        u = t.collectDeviceEncs,
        c = t.contentBindingMap,
        d = t.deviceList,
        m = t.editType,
        p = t.fbidBotPersonaType,
        _ = t.msg,
        f = t.msgProtobuf,
        g = t.option,
        h = t.scheduledMsgMetadata,
        y = t.stanzaTo,
        C =
          (h == null ? void 0 : h.kind) === "schedule"
            ? h.originalMediaType
            : o("WAWebBackendJobsCommon").mediaTypeFromProtobuf(f),
        b = o("WAWebBackendJobsCommon").nativeFlowNameTypeFromProtobuf(f),
        v =
          o("WAWebBotBaseGating").isBotEnabled() &&
          ((n = _.invokedBotWid) == null ? void 0 : n.isBot()) === !0,
        L =
          o("WAWebBotBaseGating").isBotEnabled() &&
          o("WAWebMsgGetters").getIsBotFeedbackMessage(_),
        T =
          o("WAWebBotBaseGating").isBotEnabled() &&
          o("WAWebSendMsgBotStanza").getIsBizBotFeedback(_, y),
        D = (L && y.isBot()) || T,
        x = L && !y.isBot() && !T,
        $ = o("WAWebMsgGetters").getIsRevokeForMsgFromOrDeliveredToBot(_),
        P = await o("WAWebCoexV2RelayEligibility").getCoexV2AgentSendPlan(y, f),
        N =
          P != null
            ? P
            : o("WAWebCoexV2RelayEligibility").getCoexV2InvokedAgentSendPlan({
                hasFbidBotDevice: d.some(function (e) {
                  return e.isFbidBot();
                }),
                isBotInvokeMessage: v,
                isResendingMsg: g.isResendingMsg === !0,
                isRevokeForMsgFromOrDeliveredToBot: $,
                relayPlan: i,
              }),
        M = N != null;
      if (
        g.fanoutType === o("WAWebMsgFanoutTypes").FanoutType.CHAT &&
        d.length === 1 &&
        o("WAWebSendMsgCommonApi").isPrimaryDevice(d[0]) &&
        !x &&
        !o("WAWebBotUtils").isMetaAiBot(y) &&
        !M
      ) {
        var w = d[0],
          A = o("WAWebUserUtils").isMeAccount(w)
            ? o("WAWebDeviceSentMessageProtoUtils").wrapDeviceSentMessage(f, y)
            : f,
          F = A;
        (w.isBot() &&
          D &&
          (F = await o(
            "WAWebE2EProtoGenerator",
          ).updateBotInvokeMsgProtoCopyForCapi({
            message: A,
            mentionedJidList: _.mentionedJidList,
          })),
          o("WAWebWasaHatchOutboundWrapper").shouldWrapHatchOutbound(
            y,
            w,
            _.subtype,
          ) &&
            (F = await o("WAWebHatchMetadataBotCopy").genHatchOutboundCopy({
              msg: _,
              innerMessage: F,
            })));
        var O = o(
            "WAWebCoexV2RelayEligibility",
          ).shouldUseCoexV2StatelessSession(l, w),
          W = await R(w, g),
          q = await o("WAWebEncryptMsgProtobuf").encryptMsgProtobuf(
            w,
            0,
            F,
            _,
            m,
            W,
            O,
          ),
          U = q.ciphertext,
          V = q.type,
          H = null;
        (D || p != null) &&
          (H = o("WAWap").wap("bot", {
            type: D ? "feedback" : o("WAWap").DROP_ATTR,
            persona_type: p
              ? o("WAWap").CUSTOM_STRING(p)
              : o("WAWap").DROP_ATTR,
          }));
        var G = o("WAWebEncryptMsgProtobuf").isPqxdhCiphertext(U) ? !0 : void 0;
        return {
          deviceEncs: u ? [S(w, U, V)] : [],
          shouldHaveIdentity:
            V === o("WAWebBackendJobs.flow").CiphertextType.Pkmsg,
          body: o("WAWap").wap(
            "enc",
            {
              v: o("WAWap").CUSTOM_STRING(
                o("WAWebBackendJobsCommon").CIPHERTEXT_VERSION.toString(),
              ),
              type: o("WAWap").CUSTOM_STRING(V),
              session_type: G
                ? o("WAWap").CUSTOM_STRING("pq")
                : o("WAWap").DROP_ATTR,
              state:
                O && V === o("WAWebBackendJobs.flow").CiphertextType.Pkmsg
                  ? o("WAWap").CUSTOM_STRING("false")
                  : o("WAWap").DROP_ATTR,
              mediatype: o("WAWebBackendJobsCommon").encodeMaybeMediaType(C),
              "decrypt-fail": o(
                "WAWebBackendJobsCommon",
              ).encodeMaybeDecryptFail(
                o("WAWebE2EProtoUtils").decryptFailAttributeFromProtobuf(f),
              ),
              native_flow_name: o(
                "WAWebBackendJobsCommon",
              ).encodeMaybeNativeFlowName(b),
            },
            U,
          ),
          botBody: H,
          isPq: G,
        };
      }
      var z = !1,
        j = d.map(async function (t) {
          var n = o("WAWebUserUtils").isMeAccount(t)
              ? o("WAWebDeviceSentMessageProtoUtils").wrapDeviceSentMessage(
                  f,
                  y,
                )
              : f,
            r =
              g.fanoutType === o("WAWebMsgFanoutTypes").FanoutType.GROUP_DIRECT
                ? o("WAWebWidFactory").asUserWidOrThrow(t)
                : o("WAWebWidFactory").asUserWidOrThrow(y);
          await o("WAWebICDCMetaApi").populateICDCMeta(r, n);
          var a =
              c == null ? void 0 : c.get(o("WAWebWidToJid").widToUserJid(r)),
            i = a != null ? o("WAWap").wap("content_binding", null, a) : null;
          try {
            var d = t.isBot() && (v || x || $),
              p = t.isBot() && D,
              h = await I({
                coexV2AgentSend: M,
                content: n,
                isAgentFeedbackCopy: p,
                msg: _,
                shouldFanoutToBot: d,
                wid: t,
              });
            if (
              o("WAWebWasaHatchOutboundWrapper").shouldWrapHatchOutbound(
                y,
                t,
                _.subtype,
              )
            )
              try {
                h = await o("WAWebHatchMetadataBotCopy").genHatchOutboundCopy({
                  msg: _,
                  innerMessage: h,
                });
              } catch (e) {
                throw e instanceof
                  o("WAWebWasaHatchOutboundWrapper").WAWebWasaHatchWrapError
                  ? e
                  : new (o(
                      "WAWebWasaHatchOutboundWrapper",
                    ).WAWebWasaHatchWrapError)(
                      "WASA Hatch outbound wrap failed",
                      e,
                    );
              }
            var L = o(
                "WAWebCoexV2RelayEligibility",
              ).shouldUseCoexV2StatelessSession(l, t),
              E = await R(t, g),
              k = await o("WAWebEncryptMsgProtobuf").encryptMsgProtobuf(
                t,
                0,
                h,
                _,
                m,
                E,
                L,
              ),
              T = k.ciphertext,
              P = k.type;
            P === o("WAWebBackendJobs.flow").CiphertextType.Pkmsg && (z = !0);
            var N = o("WAWebEncryptMsgProtobuf").isPqxdhCiphertext(T)
              ? !0
              : void 0;
            if (M && t.isFbidBot())
              return {
                coexV2AgentCopy: {
                  agentWid: t,
                  encType: P,
                  sharedEnc: o(
                    "WAWebCoexV2SendContribution",
                  ).genCoexV2AgentSharedEncNode({
                    ciphertext: T,
                    mediaType: C,
                    msgProtobuf: f,
                    retryCount: 0,
                    type: P,
                    useStatelessSession: L,
                  }),
                },
                isPq: N,
                node: null,
                shouldFanoutToBot: d,
              };
            var w = o("WAWap").wap(
              "enc",
              {
                v: o("WAWap").CUSTOM_STRING(
                  o("WAWebBackendJobsCommon").CIPHERTEXT_VERSION.toString(),
                ),
                type: o("WAWap").CUSTOM_STRING(P),
                session_type: N
                  ? o("WAWap").CUSTOM_STRING("pq")
                  : o("WAWap").DROP_ATTR,
                state:
                  L && P === o("WAWebBackendJobs.flow").CiphertextType.Pkmsg
                    ? o("WAWap").CUSTOM_STRING("false")
                    : o("WAWap").DROP_ATTR,
                mediatype: o("WAWebBackendJobsCommon").encodeMaybeMediaType(C),
                "decrypt-fail": o(
                  "WAWebBackendJobsCommon",
                ).encodeMaybeDecryptFail(
                  o("WAWebE2EProtoUtils").decryptFailAttributeFromProtobuf(f),
                ),
                native_flow_name: o(
                  "WAWebBackendJobsCommon",
                ).encodeMaybeNativeFlowName(b),
              },
              T,
            );
            return {
              deviceEnc: u ? S(t, T, P) : null,
              isPq: N,
              shouldFanoutToBot: d,
              node: o("WAWap").wap(
                "to",
                { jid: o("WAWebCommsWapMd").DEVICE_JID(t) },
                w,
                i,
              ),
            };
          } catch (n) {
            if (B(n)) throw n;
            return (
              o("WALogger").WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "encryptAndSendUserMsg: encryption fail for ",
                    ": ",
                    "",
                  ])),
                String(t),
                n,
              ),
              o("WAWebSendMsgCommonApi").isPrimaryDevice(t) &&
                o("WALogger")
                  .ERROR(
                    s ||
                      (s = babelHelpers.taggedTemplateLiteralLoose([
                        "encryptAndSendUserMsg: encryption fail for primary device: ",
                        "",
                      ])),
                    n,
                  )
                  .tags("messaging")
                  .sendLogs("encryption-fail-for-primary-device"),
              null
            );
          }
        }),
        K = await Promise.all(j),
        Q = k(K),
        X = Q.botSuccessNodes,
        Y = Q.coexV2AgentCopies,
        J = Q.deviceEncs,
        Z = Q.isPq,
        ee = Q.successNodes;
      if (
        o("WAWebCoexV2RelayEligibility").shouldRejectCoexV2AgentSend(
          N,
          Y.length,
        )
      )
        return Promise.reject(
          r("err")(
            "[messaging] encryptAndSendUserMsg: coexv2 user:agent encryption fail for agent copy",
          ),
        );
      if (ee.length > 0 || X.length > 0 || Y.length > 0) {
        var te,
          ne,
          re = o("WAWebSendMsgBotStanza").getBotAgentEngagementType(!1, y, _),
          oe = (te = Y[0]) == null ? void 0 : te.agentWid,
          ae = o("WAWebCoexV2SendContribution").finalizeCoexV2AgentContribution(
            {
              agentCopies: Y,
              agentEngagementType: re,
              botAttrs: a,
              isFeedback: L,
              msg: _,
              personaType:
                oe == null || oe.equals(y)
                  ? p
                  : await o(
                      "WAWebSimpleSignalPNToFBIDMigration",
                    ).genFbidBotPersonaType(oe),
              plan: N,
            },
          );
        return (
          (ae == null ? void 0 : ae.seedReceipts) != null &&
            (await ae.seedReceipts()),
          {
            deviceEncs: J,
            isPq: Z,
            body:
              ee.length > 0 ? o("WAWap").wap("participants", null, ee) : null,
            botBody:
              (ne = ae == null ? void 0 : ae.node) != null
                ? ne
                : o("WAWebSendMsgBotStanza").genBotFanoutNode({
                    agentEngagementType: re,
                    botSuccessNodes: X,
                    isBotFeedbackMessage: L,
                    isBotFeedbackMessageInAgentChat: D,
                    personaType: p != null ? p : null,
                  }),
            hasCoexV2RepresentedTargets: ae != null,
            isBotDeviceDropped: E(y, d, K),
            coexV2SelfHosted:
              ae != null && (N == null ? void 0 : N.kind) === "invoked_agent"
                ? N.relayPlan.selfIsCoexV2
                : null,
            shouldHaveIdentity: z,
          }
        );
      }
      return Promise.reject(
        r("err")(
          "[messaging] encryptAndSendUserMsg: encryption fail for all devices",
        ),
      );
    }
    function E(e, t, n) {
      return (
        e.isBot() &&
        t.some(function (e, t) {
          return e.isBot() && n[t] == null;
        })
      );
    }
    function k(e) {
      var t = [],
        n = [],
        r = [],
        a = [];
      return (
        e.forEach(function (e) {
          if (e != null) {
            if (e.coexV2AgentCopy != null) {
              r.length === 0
                ? r.push(e.coexV2AgentCopy)
                : o("WALogger")
                    .WARN(
                      u ||
                        (u = babelHelpers.taggedTemplateLiteralLoose([
                          "[coexv2] user:agent send has multiple agent devices; relaying only the first",
                        ])),
                    )
                    .sendLogs("coexv2-user-agent-multi-device-dropped");
              return;
            }
            var i = e.node;
            i != null &&
              (e.shouldFanoutToBot
                ? n.push(i)
                : (t.push(i), e.deviceEnc != null && a.push(e.deviceEnc)));
          }
        }),
        {
          botSuccessNodes: n,
          coexV2AgentCopies: r,
          deviceEncs: a,
          isPq: e.some(function (e) {
            return (e == null ? void 0 : e.isPq) === !0;
          })
            ? !0
            : void 0,
          successNodes: t,
        }
      );
    }
    async function I(e) {
      var t = e.coexV2AgentSend,
        n = e.content,
        r = e.isAgentFeedbackCopy,
        a = r === void 0 ? !1 : r,
        i = e.msg,
        l = e.shouldFanoutToBot,
        s = e.wid,
        u = t && s.isFbidBot();
      if (u)
        return o("WAWebCoexV2SendContribution").prepareCoexV2AgentPayload(n, i);
      var c = n;
      return (
        (l || a) &&
          (c = await o(
            "WAWebE2EProtoGenerator",
          ).updateBotInvokeMsgProtoCopyForCapi({
            message: n,
            botMessageSecret: a ? null : i.botMessageSecret,
            mentionedJidList: i.mentionedJidList,
          })),
        s.isFbidBot() &&
          (c = o("WAWebE2EProtoGenerator").updateFbidBotProtobuf(c)),
        s.isBot() && (c = o("WAWebE2EProtoGenerator").updateBotProtobuf(c)),
        c
      );
    }
    async function T(e) {
      var t,
        a,
        i,
        l,
        s,
        u,
        p,
        _,
        f,
        g = e.additionalBotBody,
        h = e.additionalBotShouldHaveIdentity,
        S = h === void 0 ? !1 : h,
        R = e.aeaBaseline,
        L = e.chatId,
        E = e.collectDeviceEncs,
        k = E === void 0 ? !1 : E,
        I = e.deviceList,
        T = e.groupData,
        N = e.metricReporter,
        M = e.msgProtobuf,
        w = e.msgRecord,
        A = e.option,
        B = e.scheduledMsgMetadata,
        W = w.data,
        q = W.from,
        U = W.id,
        V = W.subtype,
        H = W.to,
        G = await o(
          "WAWebCoexV2RelayEligibility",
        ).resolveCoexV2SimpleSignalPolicy({ chatId: L, stanzaTo: H });
      await o(
        "WAWebCoexV2RelayEligibility",
      ).deleteCoexV2SimpleSignalPrimarySessions(G, I);
      try {
        var z, j, K;
        (z = N.sendPerfReporter) == null || z.startPrekeysFetchStage();
        var Q = await o("WAWebManageE2ESessionsJob").ensureE2ESessions({
            aeaOptions:
              A.fanoutType === o("WAWebMsgFanoutTypes").FanoutType.CHAT
                ? {
                    isBeforeEnforcedSendDecision:
                      (R == null ? void 0 : R.isEnforced) === !0,
                    sendRecipient:
                      R != null
                        ? o("WAWebWidFactory").asUserWidOrThrow(H)
                        : void 0,
                    isMonitoredSend:
                      (n("cr:627") == null
                        ? void 0
                        : n("cr:627").isAeaSendMonitoringCandidate({
                            recipient: H,
                            fanoutDevices: I,
                            message: M,
                            isBotFeedbackMessage:
                              o("WAWebMsgGetters").getIsBotFeedbackMessage(W),
                          })) === !0,
                  }
                : void 0,
            identityChanged: !1,
            sessionScope:
              A.fanoutType === o("WAWebMsgFanoutTypes").FanoutType.CHAT &&
              (A.sessionScope == null ||
                A.sessionScope ===
                  o("WAWebSessionScope").SessionScope.DEFAULT) &&
              o("WAWebPQGatingUtils").isPq1on1MessageEnabled()
                ? o("WAWebSessionScope").SessionScope.PQ
                : (j = A.sessionScope) != null
                  ? j
                  : o("WAWebSessionScope").SessionScope.DEFAULT,
            wids: I,
          }),
          X = Q == null ? void 0 : Q.missedPrekeyCount;
        if (X != null) {
          var Y;
          (Y = N.sendPerfReporter) == null || Y.setFetchedPrekeyCount(X);
        }
        ((K = N.sendPerfReporter) == null || K.postPrekeysFetchStage(),
          o("WAWebPostPrekeysDepletionMetric").maybePostPrekeysDepletionMetric({
            count: Q == null ? void 0 : Q.depletedPrekeyCount,
            prekeysFetchReason: o("WAWebWamEnumPrekeysFetchContext")
              .PREKEYS_FETCH_CONTEXT.SEND_MESSAGE,
            messageType:
              A.fanoutType === o("WAWebMsgFanoutTypes").FanoutType.GROUP_DIRECT
                ? o("WAWebWamEnumMessageType").MESSAGE_TYPE.GROUP
                : o("WAWebWamEnumMessageType").MESSAGE_TYPE.INDIVIDUAL,
            deviceSizeBucket:
              A.fanoutType === o("WAWebMsgFanoutTypes").FanoutType.GROUP_DIRECT
                ? r("WAWebWamNumberToSizeBucket")(I.length)
                : null,
          }));
      } catch (e) {
        if (e instanceof o("WAWebHandleMsgError").AeaSendBlockedError)
          throw (
            R != null &&
              n("cr:627") != null &&
              (await n("cr:627").applyAeaFirstUseAfterFailedSetup({
                recipient: H,
                fanoutDevices: I,
                message: M,
                msgRecord: w,
                baseline: R,
              })),
            e
          );
        o("WALogger")
          .ERROR(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "ensureE2ESessions with error",
              ])),
          )
          .tags("messaging");
      }
      var J = o("WAWebSendMsgBotStanza").getIsBizBotFeedback(W, L),
        Z =
          (o("WAWebBotBaseGating").isBotEnabled() &&
            o("WAWebMsgGetters").getIsBotFeedbackMessage(W) &&
            L.isBot()) ||
          J,
        ee = o("WAWebThreadMsgUtils").getMsgAiThread(W),
        te = await o(
          "WAWebMetaAiConversationThreadId",
        ).getMessageConversationThreadId(L, ee),
        ne = o("WAWebSendMsgBotStanza").getBotStanzaAttrs(
          W,
          J,
          ee != null ? ee.key.id : null,
        ),
        re = I;
      (R != null &&
        n("cr:627") != null &&
        ((re = await n("cr:627").reconcileAeaBeforeEncryption({
          recipient: H,
          fanoutDevices: I,
          message: M,
          msgRecord: w,
          baseline: R,
        })),
        R.isEnforced && (await x(w, re))),
        A.isResendingMsg &&
          (re = await o(
            "WAWebSendMsgCommonApi",
          ).filterDeviceWithChangedIdentity(w, F(A, I))));
      var oe = re.map(function (e) {
        return { msgKey: U, receiverId: e };
      });
      (await o("WAWebApiMessageInfoStore").createOrMergeReceiptRecords(oe),
        (t = N.sendPerfReporter) == null || t.startClientEncryptStage());
      var ae = await o("WAWebMsgRcatUtils").genContentBindingForMsg(
          W,
          $(q, re),
        ),
        ie = o("WAWebMsgGetters").getWamEditType(W),
        le = o("WAWebChatCollection").ChatCollection.get(L),
        se = {
          chat: le,
          chatId: L,
          msgProtobuf: M,
          option: A,
          stanzaTo: H,
          isAeaE2eeSend:
            n("cr:627") == null ||
            (a = n("cr:627").getAeaDecidedSend(R)) == null
              ? void 0
              : a.isE2eeSend,
        },
        ue = await o("WAWebCoexV2RelayEligibility").getCoexV2RelaySendPlan(se),
        ce = await o(
          "WAWebSimpleSignalPNToFBIDMigration",
        ).genFbidBotPersonaType(H),
        de = y(re, g),
        me = await C(de, {
          msg: W,
          stanzaTo: H,
          deviceList: re,
          msgProtobuf: M,
          option: A,
          contentBindingMap: ae,
          editType: ie,
          coexV2SimpleSignalPolicy: G,
          scheduledMsgMetadata: B,
          collectDeviceEncs: k,
          coexV2RelayPlan: ue,
          botStanzaAttrs: ne,
          fbidBotPersonaType: ce,
        });
      ((i = N.sendReporter) == null || i.setIsPq(me.isPq),
        (l = N.sendReporter) == null ||
          l.setIsBotDeviceDropped(me.isBotDeviceDropped),
        (s = N.sendPerfReporter) == null || s.setIsPq(me.isPq),
        (u = N.sendPerfReporter) == null || u.postClientEncryptStage());
      var pe = b({
          isAgentOnly: de,
          msgProtobuf: M,
          option: A,
          scheduledMsgMetadata: B,
        }),
        _e = o("WAWebE2EProtoUtils").getBizNativeFlowName(M),
        fe = W.nativeFlowInteractiveMsg,
        ge,
        he = o("WAWebContactCollection").ContactCollection.get(L),
        ye =
          (p = G == null ? void 0 : G.privacyMode) != null
            ? p
            : he == null
              ? void 0
              : he.privacyMode;
      if (ye != null) {
        var Ce;
        ge = (Ce = o("WAWap")).wap("biz", {
          host_storage: Ce.INT(ye.hostStorage),
          actual_actors: Ce.INT(ye.actualActors),
          privacy_mode_ts: Ce.INT(ye.privacyModeTs),
          native_flow_name: Ce.MAYBE_CUSTOM_STRING(_e),
        });
      }
      var be, ve, Se, Re;
      if (
        (o("WALogger").LOG(
          d ||
            (d = babelHelpers.taggedTemplateLiteralLoose([
              "createFanoutMsgStanza: create fanout for a message. found chat: ",
              ". found contact: ",
              `.
      is lid: `,
              ". lid origin: ",
              `.
      contact has phone number: `,
              "",
            ])),
          le != null,
          he != null,
          L.isLid(),
          le == null ? void 0 : le.lidOriginType,
          (he == null ? void 0 : he.phoneNumber) != null,
        ),
        L.isLid() &&
          (((le == null ? void 0 : le.lidOriginType) == null ||
            (le == null ? void 0 : le.lidOriginType) ===
              o("WAWebUsernameTypes").LidOriginType.PNH_CTWA) &&
            (he == null ? void 0 : he.shareOwnPn) !== !0 &&
            (he == null ? void 0 : he.phoneNumber) != null &&
            (be = he == null ? void 0 : he.phoneNumber),
          o("WAWebUsernameGatingUtils").usernameDisplayedEnabled() &&
            (he == null ? void 0 : he.username) != null &&
            (Re = he.username)),
        H.isLid()
          ? (le == null ? void 0 : le.lidOriginType) !==
              o("WAWebUsernameTypes").LidOriginType.PNH_CTWA &&
            (Se = o("WAWebApiContact").getPhoneNumber(H))
          : H.isUser() &&
            le != null &&
            le.accountLid &&
            ((ve = le == null ? void 0 : le.accountLid),
            ve.isLid() ||
              o("WALogger")
                .ERROR(
                  m ||
                    (m = babelHelpers.taggedTemplateLiteralLoose([
                      "createFanoutMsgStanza: peerRecipientLid is not a LID: ",
                      "",
                    ])),
                  ve.toLogString(),
                )
                .sendLogs("peer-recipient-lid-not-lid-fanout")),
        ge == null && _e != null && fe === !0)
      ) {
        var Ce;
        ge = (Ce = o("WAWap")).wap(
          "biz",
          null,
          Ce.wap(
            "interactive",
            { v: "1", type: Ce.CUSTOM_STRING("native_flow") },
            Ce.wap("native_flow", { name: Ce.CUSTOM_STRING(_e) }),
          ),
        );
      } else
        ge == null &&
          _e != null &&
          (ge = o("WAWap").wap("biz", {
            native_flow_name: o("WAWap").CUSTOM_STRING(_e),
          }));
      (A.isResendingMsg ||
        (await o("WAWebSendMsgCommonApi").updateIdentityRange(w, re)),
        await o("WAWebSignalProtocolStore")
          .getSignalProtocolStore()
          .flushBufferToDiskIfNotMemOnlyMode());
      var Le =
          ae == null
            ? void 0
            : ae.get(
                o("WAWebWidToJid").widToUserJid(
                  o("WAWebWidFactory").asUserWidOrThrow(q),
                ),
              ),
        Ee =
          Le != null
            ? o("WAWap").wap("sender_content_binding", null, Le)
            : null,
        ke = g != null ? g : me.botBody,
        Ie = ke == null ? ce : null,
        Te =
          ke == null
            ? o("WAWebSendMsgBotStanza").getBotAgentEngagementType(!1, H, W)
            : null,
        De =
          (A.fanoutType === o("WAWebMsgFanoutTypes").FanoutType.GROUP_DIRECT &&
            A.isResendingMsg === !0) ||
          me.hasCoexV2RepresentedTargets === !0
            ? null
            : o("WAWebSendMsgBotStanza").genBotStanzaNode(
                ne,
                Ie != null ? Ie : null,
                Te,
                ee != null,
              ),
        xe = !1,
        $e = null;
      ke == null &&
        (($e = await o(
          "WAWebCoexV2SendContribution",
        ).buildCoexV2RelayContribution({
          botAttrs: ne,
          editType: ie,
          msg: W,
          msgProtobuf: M,
          relayPlan: ue,
        })),
        $e != null &&
          ((De = $e.node),
          (xe = $e.shouldHaveIdentity),
          await $e.seedReceipts()));
      var Pe = o("WAWebSendMsgMetaNode").genMetaNode({
          chatId: L,
          groupData: T,
          includeAttributes: {
            origin: le == null ? void 0 : le.lidOriginType,
            hashedAiThreadId: te,
            appendHostedSenderIntent:
              $e != null || me.hasCoexV2RepresentedTargets === !0,
            hasPairwisePayload:
              A.fanoutType === o("WAWebMsgFanoutTypes").FanoutType.GROUP_DIRECT,
            sessionScope: A.sessionScope,
          },
          msgProtobuf: M,
          msgRecord: w,
          scheduledMsgMetadata: B,
        }),
        Ne = null;
      if (me.shouldHaveIdentity || S || xe) {
        var Me = await o("WAWebAdvSignatureApi").getADVEncodedIdentity();
        Ne = o("WAWap").wap("device-identity", null, Me);
      }
      var we = await v({ isAgentOnly: de, msg: W, msgProtobuf: M, option: A }),
        Ae = (_ = await P(le)) != null ? _ : await O(le, L),
        Fe;
      T != null &&
        (Fe =
          (T == null ? void 0 : T.isLidAddressingMode) === !0
            ? o("WAWebHandleMsgCommon").STANZA_MSG_ADDRESSING_MODE.lid
            : o("WAWebHandleMsgCommon").STANZA_MSG_ADDRESSING_MODE.pn);
      var Oe = o("WAWebSendMsgCtwaAttributionNode").getCtwaAttributionNode(le),
        Be = o("WAWap").wap(
          "message",
          {
            id: o("WAWap").CUSTOM_STRING(U.id),
            to: o("WAWebCommsWapMd").CHAT_JID(H),
            type:
              (f = B == null ? void 0 : B.originalStanzaType) != null
                ? f
                : o("WAWebE2EProtoUtils").typeAttributeFromProtobuf(M),
            peer_recipient_lid: ve
              ? o("WAWebCommsWapMd").USER_JID(ve)
              : o("WAWap").DROP_ATTR,
            peer_recipient_pn: Se
              ? o("WAWebCommsWapMd").USER_JID(Se)
              : o("WAWap").DROP_ATTR,
            peer_recipient_username:
              Re !== void 0
                ? o("WAWap").CUSTOM_STRING(
                    o("WAWebUsernameTypes").serializeUsername(Re),
                  )
                : o("WAWap").DROP_ATTR,
            edit: o("WAWebSendMsgCommonApi").editAttribute(M, V),
            device_fanout:
              A.isResendingMsg === !0 || Z ? "false" : o("WAWap").DROP_ATTR,
            recipient_pn: be
              ? o("WAWebCommsWapMd").USER_JID(be)
              : o("WAWap").DROP_ATTR,
            addressing_mode:
              Fe != null ? o("WAWap").CUSTOM_STRING(Fe) : o("WAWap").DROP_ATTR,
          },
          me.body,
          ke,
          pe,
          Ne,
          ge,
          Pe,
          Ee,
          De,
          we,
          Ae,
          Oe,
        );
      if (!H.isGroup() && !H.isStatus()) {
        var We;
        (We = N.sendReporter) == null || We.setOppositeHasUsername(Re != null);
      }
      D(N, me, $e, ue);
      var qe = o("WAWebCommsAckParser").toCoreAckTemplate({
        id: U.id,
        class: "message",
        from: W.to,
        participant: null,
      });
      return { stanza: Be, ackTemplate: qe, deviceEncs: me.deviceEncs };
    }
    function D(e, t, n, r) {
      var o,
        a =
          (o = t.coexV2SelfHosted) != null
            ? o
            : n != null
              ? r == null
                ? void 0
                : r.selfIsCoexV2
              : null;
      if (a != null) {
        var i;
        (i = e.sendReporter) == null || i.setCoexV2SendMode(a);
      }
    }
    async function x(e, t) {
      var n = o("WAWebBizCoexUtils").fanoutListContainsHostedDevice(t);
      if (
        !(e.type !== o("WAWebSendMsgTypes").SendMessageRecordType.Message && !n)
      )
        try {
          await o("WAWebDBUpdateMessageTable").updateMessageTable(e.data.id, {
            senderOrRecipientAccountTypeHosted: n,
          });
        } catch (e) {
          throw (
            o("WALogger")
              .WARN(
                p ||
                  (p = babelHelpers.taggedTemplateLiteralLoose([
                    "[aea] createFanoutMsgStanza: failed to mark the hosted account send",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("aea-send-hosted-mark-fail"),
            new (o("WAWebHandleMsgError").AeaSendBlockedError)()
          );
        }
    }
    function $(e, t) {
      var n = new Map();
      n.set(e.user, o("WAWebWidFactory").asUserWidOrThrow(e));
      for (var r of t)
        n.has(r.user) ||
          n.set(r.user, o("WAWebWidFactory").asUserWidOrThrow(r));
      return Array.from(n.values());
    }
    async function P(e) {
      if (e == null) return null;
      var t = e.tcToken,
        n = e.tcTokenTimestamp;
      return t == null ||
        n == null ||
        o("WAWebTrustedContactsUtils").isTokenExpired(
          n,
          o("WAWebTrustedContactsUtils").TcTokenMode.Receiver,
        )
        ? null
        : o("WAWap").wap("tctoken", null, t);
    }
    var N = null,
      M = null,
      w = new Map(),
      A = 5;
    function F(e, t) {
      return e.fanoutType !== o("WAWebMsgFanoutTypes").FanoutType.GROUP_DIRECT
        ? t
        : t.filter(function (e) {
            return !e.isBot();
          });
    }
    async function O(e, t) {
      if (
        o("WAWebABProps").getABPropConfigValue("wa_nct_token_send_enabled") !==
          !0 ||
        !t.isRegularUser()
      )
        return null;
      var n = o("WAWebUserPrefsIndexedDBStorage").userPrefsIdb.get(
        "WAWebNctSalt",
      );
      if (n == null)
        return (
          o("WALogger").WARN(
            _ ||
              (_ = babelHelpers.taggedTemplateLiteralLoose([
                "[nct-cstoken] no salt available in IndexedDB",
              ])),
          ),
          null
        );
      var r = e == null ? void 0 : e.accountLid;
      if (r == null)
        return (
          o("WALogger").WARN(
            f ||
              (f = babelHelpers.taggedTemplateLiteralLoose([
                "[nct-cstoken] recipientLid is null",
              ])),
          ),
          null
        );
      try {
        var a;
        n === N && M != null
          ? (a = M)
          : ((a = o("WABase64").decodeB64(n)), (N = n), (M = a), w.clear());
        var i = r.toString(),
          l = w.get(i);
        if (l != null) return o("WAWap").wap("cstoken", null, l);
        var s = new Uint8Array(
          await o("WACryptoHmac").hmacSha256(a, new TextEncoder().encode(i)),
        );
        if (w.size >= A) {
          var u = w.keys().next().value;
          u != null && w.delete(u);
        }
        return (w.set(i, s), o("WAWap").wap("cstoken", null, s));
      } catch (e) {
        return (
          o("WALogger").WARN(
            g ||
              (g = babelHelpers.taggedTemplateLiteralLoose([
                "[nct-cstoken] generation failed - ",
                "",
              ])),
            String(e),
          ),
          null
        );
      }
    }
    function B(e) {
      return (
        e instanceof o("WAWebHandleMsgError").MessageValidationError ||
        e instanceof o("WAWebWasaHatchOutboundWrapper").WAWebWasaHatchWrapError
      );
    }
    ((l.classifyFanoutEncNodes = k),
      (l.genBotFanoutContent = I),
      (l.createFanoutMsgStanza = T),
      (l.genCsTokenBody = O));
  },
  98,
);
