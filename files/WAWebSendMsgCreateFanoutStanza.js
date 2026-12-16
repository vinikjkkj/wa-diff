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
    "WAWebSendIdentityCutoff",
    "WAWebSendMsgBotStanza",
    "WAWebSendMsgCommonApi",
    "WAWebSendMsgCtwaAttributionNode",
    "WAWebSendMsgMetaNode",
    "WAWebSendMsgTypes",
    "WAWebSenderKeyRotationGating",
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
      return (
        e.fanoutType === o("WAWebMsgFanoutTypes").FanoutType.GROUP_DIRECT &&
        t.isGroup()
      );
    }
    function C(e, t) {
      return e.length === 0 && t != null;
    }
    function b(e, t) {
      return e ? Promise.resolve(h) : E(t);
    }
    function v(e) {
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
    function S(e) {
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
    function R(e, t, n) {
      return {
        ciphertext: t,
        isPqSession: o("WAWebEncryptMsgProtobuf").isPqxdhCiphertext(t),
        participant: e,
        type: n,
      };
    }
    async function L(e, t) {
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
    async function E(t) {
      var n,
        a = t.botStanzaAttrs,
        i = t.coexV2RelayPlan,
        l = t.coexV2SimpleSignalPolicy,
        u = t.collectDeviceEncs,
        c = t.contentBindingMap,
        d = t.deviceList,
        m = t.editType,
        p = t.fbidBotPersonaType,
        _ = t.identityPins,
        f = t.msg,
        g = t.msgProtobuf,
        h = t.option,
        y = t.scheduledMsgMetadata,
        C = t.stanzaTo,
        b =
          (y == null ? void 0 : y.kind) === "schedule"
            ? y.originalMediaType
            : o("WAWebBackendJobsCommon").mediaTypeFromProtobuf(g),
        v = o("WAWebBackendJobsCommon").nativeFlowNameTypeFromProtobuf(g),
        S =
          o("WAWebBotBaseGating").isBotEnabled() &&
          ((n = f.invokedBotWid) == null ? void 0 : n.isBot()) === !0,
        E =
          o("WAWebBotBaseGating").isBotEnabled() &&
          o("WAWebMsgGetters").getIsBotFeedbackMessage(f),
        D =
          o("WAWebBotBaseGating").isBotEnabled() &&
          o("WAWebSendMsgBotStanza").getIsBizBotFeedback(f, C),
        x = (E && C.isBot()) || D,
        $ = E && !C.isBot() && !D,
        P = o("WAWebMsgGetters").getIsRevokeForMsgFromOrDeliveredToBot(f),
        N = await o("WAWebCoexV2RelayEligibility").getCoexV2AgentSendPlan(C, g),
        M =
          N != null
            ? N
            : o("WAWebCoexV2RelayEligibility").getCoexV2InvokedAgentSendPlan({
                hasFbidBotDevice: d.some(function (e) {
                  return e.isFbidBot();
                }),
                isBotInvokeMessage: S,
                isResendingMsg: h.isResendingMsg === !0,
                isRevokeForMsgFromOrDeliveredToBot: P,
                relayPlan: i,
              }),
        w = M != null;
      if (
        h.fanoutType === o("WAWebMsgFanoutTypes").FanoutType.CHAT &&
        d.length === 1 &&
        o("WAWebSendMsgCommonApi").isPrimaryDevice(d[0]) &&
        !$ &&
        !o("WAWebBotUtils").isMetaAiBot(C) &&
        !w
      ) {
        var A = d[0],
          F = o("WAWebUserUtils").isMeAccount(A)
            ? o("WAWebDeviceSentMessageProtoUtils").wrapDeviceSentMessage(g, C)
            : g,
          O = F;
        (A.isBot() &&
          x &&
          (O = await o(
            "WAWebE2EProtoGenerator",
          ).updateBotInvokeMsgProtoCopyForCapi({
            message: F,
            mentionedJidList: f.mentionedJidList,
          })),
          o("WAWebWasaHatchOutboundWrapper").shouldWrapHatchOutbound(
            C,
            A,
            f.subtype,
          ) &&
            (O = await o("WAWebHatchMetadataBotCopy").genHatchOutboundCopy({
              msg: f,
              innerMessage: O,
            })));
        var B = o(
            "WAWebCoexV2RelayEligibility",
          ).shouldUseCoexV2StatelessSession(l, A),
          q = await L(A, h),
          U = await o("WAWebEncryptMsgProtobuf").encryptMsgProtobuf(
            A,
            0,
            O,
            f,
            m,
            q,
            B,
          ),
          V = U.ciphertext,
          H = U.type,
          G = null;
        (x || p != null) &&
          (G = o("WAWap").wap("bot", {
            type: x ? "feedback" : o("WAWap").DROP_ATTR,
            persona_type: p
              ? o("WAWap").CUSTOM_STRING(p)
              : o("WAWap").DROP_ATTR,
          }));
        var z = o("WAWebEncryptMsgProtobuf").isPqxdhCiphertext(V) ? !0 : void 0;
        return {
          deviceEncs: u ? [R(A, V, H)] : [],
          shouldHaveIdentity:
            H === o("WAWebBackendJobs.flow").CiphertextType.Pkmsg,
          body: o("WAWap").wap(
            "enc",
            {
              v: o("WAWap").CUSTOM_STRING(
                o("WAWebBackendJobsCommon").CIPHERTEXT_VERSION.toString(),
              ),
              type: o("WAWap").CUSTOM_STRING(H),
              session_type: z
                ? o("WAWap").CUSTOM_STRING("pq")
                : o("WAWap").DROP_ATTR,
              state:
                B && H === o("WAWebBackendJobs.flow").CiphertextType.Pkmsg
                  ? o("WAWap").CUSTOM_STRING("false")
                  : o("WAWap").DROP_ATTR,
              mediatype: o("WAWebBackendJobsCommon").encodeMaybeMediaType(b),
              "decrypt-fail": o(
                "WAWebBackendJobsCommon",
              ).encodeMaybeDecryptFail(
                o("WAWebE2EProtoUtils").decryptFailAttributeFromProtobuf(g),
              ),
              native_flow_name: o(
                "WAWebBackendJobsCommon",
              ).encodeMaybeNativeFlowName(v),
            },
            V,
          ),
          botBody: G,
          isPq: z,
        };
      }
      var j = !1,
        K = [],
        Q = d.map(async function (t) {
          var n = o("WAWebSendIdentityCutoff").getIdentityPin(_, t),
            r = o("WAWebUserUtils").isMeAccount(t)
              ? o("WAWebDeviceSentMessageProtoUtils").wrapDeviceSentMessage(
                  g,
                  C,
                )
              : g,
            a =
              h.fanoutType === o("WAWebMsgFanoutTypes").FanoutType.GROUP_DIRECT
                ? o("WAWebWidFactory").asUserWidOrThrow(t)
                : o("WAWebWidFactory").asUserWidOrThrow(C);
          await o("WAWebICDCMetaApi").populateICDCMeta(a, r);
          var i =
              c == null ? void 0 : c.get(o("WAWebWidToJid").widToUserJid(a)),
            d = i != null ? o("WAWap").wap("content_binding", null, i) : null;
          try {
            var p = t.isBot() && (S || $ || P),
              y = t.isBot() && x,
              E = await T({
                coexV2AgentSend: w,
                content: r,
                isAgentFeedbackCopy: y,
                msg: f,
                shouldFanoutToBot: p,
                wid: t,
              });
            if (
              o("WAWebWasaHatchOutboundWrapper").shouldWrapHatchOutbound(
                C,
                t,
                f.subtype,
              )
            )
              try {
                E = await o("WAWebHatchMetadataBotCopy").genHatchOutboundCopy({
                  msg: f,
                  innerMessage: E,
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
            var k = o(
                "WAWebCoexV2RelayEligibility",
              ).shouldUseCoexV2StatelessSession(l, t),
              I = await L(t, h),
              D = await o("WAWebEncryptMsgProtobuf").encryptMsgProtobuf(
                t,
                0,
                E,
                f,
                m,
                I,
                k,
                void 0,
                n,
              ),
              N = D.ciphertext,
              M = D.type;
            M === o("WAWebBackendJobs.flow").CiphertextType.Pkmsg && (j = !0);
            var A = o("WAWebEncryptMsgProtobuf").isPqxdhCiphertext(N)
              ? !0
              : void 0;
            if (w && t.isFbidBot())
              return {
                coexV2AgentCopy: {
                  agentWid: t,
                  encType: M,
                  sharedEnc: o(
                    "WAWebCoexV2SendContribution",
                  ).genCoexV2AgentSharedEncNode({
                    ciphertext: N,
                    mediaType: b,
                    msgProtobuf: g,
                    retryCount: 0,
                    type: M,
                    useStatelessSession: k,
                  }),
                },
                isPq: A,
                node: null,
                shouldFanoutToBot: p,
              };
            var F = o("WAWap").wap(
              "enc",
              {
                v: o("WAWap").CUSTOM_STRING(
                  o("WAWebBackendJobsCommon").CIPHERTEXT_VERSION.toString(),
                ),
                type: o("WAWap").CUSTOM_STRING(M),
                session_type: A
                  ? o("WAWap").CUSTOM_STRING("pq")
                  : o("WAWap").DROP_ATTR,
                state:
                  k && M === o("WAWebBackendJobs.flow").CiphertextType.Pkmsg
                    ? o("WAWap").CUSTOM_STRING("false")
                    : o("WAWap").DROP_ATTR,
                mediatype: o("WAWebBackendJobsCommon").encodeMaybeMediaType(b),
                "decrypt-fail": o(
                  "WAWebBackendJobsCommon",
                ).encodeMaybeDecryptFail(
                  o("WAWebE2EProtoUtils").decryptFailAttributeFromProtobuf(g),
                ),
                native_flow_name: o(
                  "WAWebBackendJobsCommon",
                ).encodeMaybeNativeFlowName(v),
              },
              N,
            );
            return {
              deviceEnc: u ? R(t, N, M) : null,
              isPq: A,
              shouldFanoutToBot: p,
              node: o("WAWap").wap(
                "to",
                { jid: o("WAWebCommsWapMd").DEVICE_JID(t) },
                F,
                d,
              ),
            };
          } catch (r) {
            if (W(r)) throw r;
            return (
              o("WALogger").WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "encryptAndSendUserMsg: encryption fail for ",
                    ": ",
                    "",
                  ])),
                String(t),
                r,
              ),
              n != null &&
                o("WAWebSendIdentityCutoff").isIdentityMismatch(r) &&
                K.push(t),
              o("WAWebSendMsgCommonApi").isPrimaryDevice(t) &&
                o("WALogger")
                  .ERROR(
                    s ||
                      (s = babelHelpers.taggedTemplateLiteralLoose([
                        "encryptAndSendUserMsg: encryption fail for primary device: ",
                        "",
                      ])),
                    r,
                  )
                  .tags("messaging")
                  .sendLogs("encryption-fail-for-primary-device"),
              null
            );
          }
        }),
        X = await Promise.all(Q),
        Y = I(X),
        J = Y.botSuccessNodes,
        Z = Y.coexV2AgentCopies,
        ee = Y.deviceEncs,
        te = Y.isPq,
        ne = Y.successNodes;
      if (
        o("WAWebCoexV2RelayEligibility").shouldRejectCoexV2AgentSend(
          M,
          Z.length,
        )
      )
        return Promise.reject(
          r("err")(
            "[messaging] encryptAndSendUserMsg: coexv2 user:agent encryption fail for agent copy",
          ),
        );
      if (ne.length > 0 || J.length > 0 || Z.length > 0) {
        var re,
          oe,
          ae = o("WAWebSendMsgBotStanza").getBotAgentEngagementType(!1, C, f),
          ie = (re = Z[0]) == null ? void 0 : re.agentWid,
          le = o("WAWebCoexV2SendContribution").finalizeCoexV2AgentContribution(
            {
              agentCopies: Z,
              agentEngagementType: ae,
              botAttrs: a,
              isFeedback: E,
              msg: f,
              personaType:
                ie == null || ie.equals(C)
                  ? p
                  : await o(
                      "WAWebSimpleSignalPNToFBIDMigration",
                    ).genFbidBotPersonaType(ie),
              plan: M,
            },
          );
        return (
          (le == null ? void 0 : le.seedReceipts) != null &&
            (await le.seedReceipts()),
          {
            deviceEncs: ee,
            isPq: te,
            body:
              ne.length > 0 ? o("WAWap").wap("participants", null, ne) : null,
            botBody:
              (oe = le == null ? void 0 : le.node) != null
                ? oe
                : o("WAWebSendMsgBotStanza").genBotFanoutNode({
                    agentEngagementType: ae,
                    botSuccessNodes: J,
                    isBotFeedbackMessage: E,
                    isBotFeedbackMessageInAgentChat: x,
                    personaType: p != null ? p : null,
                  }),
            hasCoexV2RepresentedTargets: le != null,
            isBotDeviceDropped: k(C, d, X),
            coexV2SelfHosted:
              le != null && (M == null ? void 0 : M.kind) === "invoked_agent"
                ? M.relayPlan.selfIsCoexV2
                : null,
            notEncrypted: K,
            shouldHaveIdentity: j,
          }
        );
      }
      return Promise.reject(
        r("err")(
          "[messaging] encryptAndSendUserMsg: encryption fail for all devices",
        ),
      );
    }
    function k(e, t, n) {
      return (
        e.isBot() &&
        t.some(function (e, t) {
          return e.isBot() && n[t] == null;
        })
      );
    }
    function I(e) {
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
    async function T(e) {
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
    async function D(e) {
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
        R = h === void 0 ? !1 : h,
        L = e.aeaBaseline,
        E = e.chatId,
        k = e.collectDeviceEncs,
        I = k === void 0 ? !1 : k,
        T = e.deviceList,
        D = e.groupData,
        M = e.metricReporter,
        w = e.msgProtobuf,
        A = e.msgRecord,
        F = e.option,
        W = e.scheduledMsgMetadata,
        q = A.data,
        U = q.from,
        V = q.id,
        H = q.subtype,
        G = q.to,
        z = await o(
          "WAWebCoexV2RelayEligibility",
        ).resolveCoexV2SimpleSignalPolicy({ chatId: E, stanzaTo: G });
      await o(
        "WAWebCoexV2RelayEligibility",
      ).deleteCoexV2SimpleSignalPrimarySessions(z, T);
      try {
        var j, K, Q;
        (j = M.sendPerfReporter) == null || j.startPrekeysFetchStage();
        var X = await o("WAWebManageE2ESessionsJob").ensureE2ESessions({
            aeaOptions:
              F.fanoutType === o("WAWebMsgFanoutTypes").FanoutType.CHAT
                ? {
                    isBeforeEnforcedSendDecision:
                      (L == null ? void 0 : L.isEnforced) === !0,
                    sendRecipient:
                      L != null
                        ? o("WAWebWidFactory").asUserWidOrThrow(G)
                        : void 0,
                    isMonitoredSend:
                      (n("cr:627") == null
                        ? void 0
                        : n("cr:627").isAeaSendMonitoringCandidate({
                            recipient: G,
                            fanoutDevices: T,
                            message: w,
                            isBotFeedbackMessage:
                              o("WAWebMsgGetters").getIsBotFeedbackMessage(q),
                          })) === !0,
                  }
                : void 0,
            identityChanged: !1,
            sessionScope:
              F.fanoutType === o("WAWebMsgFanoutTypes").FanoutType.CHAT &&
              (F.sessionScope == null ||
                F.sessionScope ===
                  o("WAWebSessionScope").SessionScope.DEFAULT) &&
              o("WAWebPQGatingUtils").isPq1on1MessageEnabled()
                ? o("WAWebSessionScope").SessionScope.PQ
                : (K = F.sessionScope) != null
                  ? K
                  : o("WAWebSessionScope").SessionScope.DEFAULT,
            wids: T,
          }),
          Y = X == null ? void 0 : X.missedPrekeyCount;
        if (Y != null) {
          var J;
          (J = M.sendPerfReporter) == null || J.setFetchedPrekeyCount(Y);
        }
        ((Q = M.sendPerfReporter) == null || Q.postPrekeysFetchStage(),
          o("WAWebPostPrekeysDepletionMetric").maybePostPrekeysDepletionMetric({
            count: X == null ? void 0 : X.depletedPrekeyCount,
            prekeysFetchReason: o("WAWebWamEnumPrekeysFetchContext")
              .PREKEYS_FETCH_CONTEXT.SEND_MESSAGE,
            messageType:
              F.fanoutType === o("WAWebMsgFanoutTypes").FanoutType.GROUP_DIRECT
                ? o("WAWebWamEnumMessageType").MESSAGE_TYPE.GROUP
                : o("WAWebWamEnumMessageType").MESSAGE_TYPE.INDIVIDUAL,
            deviceSizeBucket:
              F.fanoutType === o("WAWebMsgFanoutTypes").FanoutType.GROUP_DIRECT
                ? r("WAWebWamNumberToSizeBucket")(T.length)
                : null,
          }));
      } catch (e) {
        if (e instanceof o("WAWebHandleMsgError").AeaSendBlockedError)
          throw (
            L != null &&
              n("cr:627") != null &&
              (await n("cr:627").applyAeaFirstUseAfterFailedSetup({
                recipient: G,
                fanoutDevices: T,
                message: w,
                msgRecord: A,
                baseline: L,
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
      var Z = o("WAWebSendMsgBotStanza").getIsBizBotFeedback(q, E),
        ee =
          (o("WAWebBotBaseGating").isBotEnabled() &&
            o("WAWebMsgGetters").getIsBotFeedbackMessage(q) &&
            E.isBot()) ||
          Z,
        te = o("WAWebThreadMsgUtils").getMsgAiThread(q),
        ne = await o(
          "WAWebMetaAiConversationThreadId",
        ).getMessageConversationThreadId(E, te),
        re = o("WAWebSendMsgBotStanza").getBotStanzaAttrs(
          q,
          Z,
          te != null ? te.key.id : null,
        ),
        oe = T;
      (L != null &&
        n("cr:627") != null &&
        ((oe = await n("cr:627").reconcileAeaBeforeEncryption({
          recipient: G,
          fanoutDevices: T,
          message: w,
          msgRecord: A,
          baseline: L,
        })),
        L.isEnforced && (await $(A, oe))),
        F.isResendingMsg &&
          (oe = await o(
            "WAWebSendMsgCommonApi",
          ).filterDeviceWithChangedIdentity(A, O(F, T))));
      var ae = y(F, E)
        ? await o("WAWebSendIdentityCutoff").decideIdentityCutoff(
            oe,
            o(
              "WAWebSenderKeyRotationGating",
            ).isSenderKeyIdentityChangeRotationEnabled(),
            A,
            F.isResendingMsg === !0,
          )
        : null;
      if (ae != null && ae.excluded.length > 0) {
        F.isResendingMsg ||
          o("WAWebSendIdentityCutoff").failIfNoContactLeft(ae.excluded, oe);
        var ie = new Set(ae.excluded.map(String));
        if (
          ((oe = oe.filter(function (e) {
            return !ie.has(e.toString());
          })),
          oe.length === 0)
        )
          throw new (o("WAWebHandleMsgError").KeyChangedRecipientsError)();
      }
      var le = oe.map(function (e) {
        return { msgKey: V, receiverId: e };
      });
      (await o("WAWebApiMessageInfoStore").createOrMergeReceiptRecords(le),
        (t = M.sendPerfReporter) == null || t.startClientEncryptStage());
      var se = await o("WAWebMsgRcatUtils").genContentBindingForMsg(
          q,
          P(U, oe),
        ),
        ue = o("WAWebMsgGetters").getWamEditType(q),
        ce = o("WAWebChatCollection").ChatCollection.get(E),
        de = {
          chat: ce,
          chatId: E,
          msgProtobuf: w,
          option: F,
          stanzaTo: G,
          isAeaE2eeSend:
            n("cr:627") == null ||
            (a = n("cr:627").getAeaDecidedSend(L)) == null
              ? void 0
              : a.isE2eeSend,
        },
        me = await o("WAWebCoexV2RelayEligibility").getCoexV2RelaySendPlan(de),
        pe = await o(
          "WAWebSimpleSignalPNToFBIDMigration",
        ).genFbidBotPersonaType(G),
        _e = C(oe, g),
        fe = ae == null ? void 0 : ae.keys,
        ge = await b(_e, {
          msg: q,
          stanzaTo: G,
          deviceList: oe,
          msgProtobuf: w,
          option: F,
          contentBindingMap: se,
          editType: ue,
          coexV2SimpleSignalPolicy: z,
          scheduledMsgMetadata: W,
          collectDeviceEncs: I,
          coexV2RelayPlan: me,
          botStanzaAttrs: re,
          fbidBotPersonaType: pe,
          identityPins: fe,
        });
      ((i = M.sendReporter) == null || i.setIsPq(ge.isPq),
        (l = M.sendReporter) == null ||
          l.setIsBotDeviceDropped(ge.isBotDeviceDropped),
        (s = M.sendPerfReporter) == null || s.setIsPq(ge.isPq),
        (u = M.sendPerfReporter) == null || u.postClientEncryptStage());
      var he = v({
          isAgentOnly: _e,
          msgProtobuf: w,
          option: F,
          scheduledMsgMetadata: W,
        }),
        ye = o("WAWebE2EProtoUtils").getBizNativeFlowName(w),
        Ce = q.nativeFlowInteractiveMsg,
        be,
        ve = o("WAWebContactCollection").ContactCollection.get(E),
        Se =
          (p = z == null ? void 0 : z.privacyMode) != null
            ? p
            : ve == null
              ? void 0
              : ve.privacyMode;
      if (Se != null) {
        var Re;
        be = (Re = o("WAWap")).wap("biz", {
          host_storage: Re.INT(Se.hostStorage),
          actual_actors: Re.INT(Se.actualActors),
          privacy_mode_ts: Re.INT(Se.privacyModeTs),
          native_flow_name: Re.MAYBE_CUSTOM_STRING(ye),
        });
      }
      var Le, Ee, ke, Ie;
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
          ce != null,
          ve != null,
          E.isLid(),
          ce == null ? void 0 : ce.lidOriginType,
          (ve == null ? void 0 : ve.phoneNumber) != null,
        ),
        E.isLid() &&
          (((ce == null ? void 0 : ce.lidOriginType) == null ||
            (ce == null ? void 0 : ce.lidOriginType) ===
              o("WAWebUsernameTypes").LidOriginType.PNH_CTWA) &&
            (ve == null ? void 0 : ve.shareOwnPn) !== !0 &&
            (ve == null ? void 0 : ve.phoneNumber) != null &&
            (Le = ve == null ? void 0 : ve.phoneNumber),
          o("WAWebUsernameGatingUtils").usernameDisplayedEnabled() &&
            (ve == null ? void 0 : ve.username) != null &&
            (Ie = ve.username)),
        G.isLid()
          ? (ce == null ? void 0 : ce.lidOriginType) !==
              o("WAWebUsernameTypes").LidOriginType.PNH_CTWA &&
            (ke = o("WAWebApiContact").getPhoneNumber(G))
          : G.isUser() &&
            ce != null &&
            ce.accountLid &&
            ((Ee = ce == null ? void 0 : ce.accountLid),
            Ee.isLid() ||
              o("WALogger")
                .ERROR(
                  m ||
                    (m = babelHelpers.taggedTemplateLiteralLoose([
                      "createFanoutMsgStanza: peerRecipientLid is not a LID: ",
                      "",
                    ])),
                  Ee.toLogString(),
                )
                .sendLogs("peer-recipient-lid-not-lid-fanout")),
        be == null && ye != null && Ce === !0)
      ) {
        var Re;
        be = (Re = o("WAWap")).wap(
          "biz",
          null,
          Re.wap(
            "interactive",
            { v: "1", type: Re.CUSTOM_STRING("native_flow") },
            Re.wap("native_flow", { name: Re.CUSTOM_STRING(ye) }),
          ),
        );
      } else
        be == null &&
          ye != null &&
          (be = o("WAWap").wap("biz", {
            native_flow_name: o("WAWap").CUSTOM_STRING(ye),
          }));
      if (!F.isResendingMsg) {
        var Te = ge.notEncrypted,
          De = oe.filter(function (e) {
            return !(
              Te != null &&
              Te.some(function (t) {
                return t.equals(e);
              })
            );
          });
        await o("WAWebSendMsgCommonApi").updateIdentityRange(A, De);
      }
      await o("WAWebSignalProtocolStore")
        .getSignalProtocolStore()
        .flushBufferToDiskIfNotMemOnlyMode();
      var xe =
          se == null
            ? void 0
            : se.get(
                o("WAWebWidToJid").widToUserJid(
                  o("WAWebWidFactory").asUserWidOrThrow(U),
                ),
              ),
        $e =
          xe != null
            ? o("WAWap").wap("sender_content_binding", null, xe)
            : null,
        Pe = g != null ? g : ge.botBody,
        Ne = Pe == null ? pe : null,
        Me =
          Pe == null
            ? o("WAWebSendMsgBotStanza").getBotAgentEngagementType(!1, G, q)
            : null,
        we =
          (F.fanoutType === o("WAWebMsgFanoutTypes").FanoutType.GROUP_DIRECT &&
            F.isResendingMsg === !0) ||
          ge.hasCoexV2RepresentedTargets === !0
            ? null
            : o("WAWebSendMsgBotStanza").genBotStanzaNode(
                re,
                Ne != null ? Ne : null,
                Me,
                te != null,
              ),
        Ae = !1,
        Fe = null;
      Pe == null &&
        ((Fe = await o(
          "WAWebCoexV2SendContribution",
        ).buildCoexV2RelayContribution({
          botAttrs: re,
          editType: ue,
          msg: q,
          msgProtobuf: w,
          relayPlan: me,
        })),
        Fe != null &&
          ((we = Fe.node),
          (Ae = Fe.shouldHaveIdentity),
          await Fe.seedReceipts()));
      var Oe = o("WAWebSendMsgMetaNode").genMetaNode({
          chatId: E,
          groupData: D,
          includeAttributes: {
            origin: ce == null ? void 0 : ce.lidOriginType,
            hashedAiThreadId: ne,
            appendHostedSenderIntent:
              Fe != null || ge.hasCoexV2RepresentedTargets === !0,
            hasPairwisePayload:
              F.fanoutType === o("WAWebMsgFanoutTypes").FanoutType.GROUP_DIRECT,
            sessionScope: F.sessionScope,
          },
          msgProtobuf: w,
          msgRecord: A,
          scheduledMsgMetadata: W,
        }),
        Be = null;
      if (ge.shouldHaveIdentity || R || Ae) {
        var We = await o("WAWebAdvSignatureApi").getADVEncodedIdentity();
        Be = o("WAWap").wap("device-identity", null, We);
      }
      var qe = await S({ isAgentOnly: _e, msg: q, msgProtobuf: w, option: F }),
        Ue = (_ = await N(ce)) != null ? _ : await B(ce, E),
        Ve;
      D != null &&
        (Ve =
          (D == null ? void 0 : D.isLidAddressingMode) === !0
            ? o("WAWebHandleMsgCommon").STANZA_MSG_ADDRESSING_MODE.lid
            : o("WAWebHandleMsgCommon").STANZA_MSG_ADDRESSING_MODE.pn);
      var He = o("WAWebSendMsgCtwaAttributionNode").getCtwaAttributionNode(ce),
        Ge = o("WAWap").wap(
          "message",
          {
            id: o("WAWap").CUSTOM_STRING(V.id),
            to: o("WAWebCommsWapMd").CHAT_JID(G),
            type:
              (f = W == null ? void 0 : W.originalStanzaType) != null
                ? f
                : o("WAWebE2EProtoUtils").typeAttributeFromProtobuf(w),
            peer_recipient_lid: Ee
              ? o("WAWebCommsWapMd").USER_JID(Ee)
              : o("WAWap").DROP_ATTR,
            peer_recipient_pn: ke
              ? o("WAWebCommsWapMd").USER_JID(ke)
              : o("WAWap").DROP_ATTR,
            peer_recipient_username:
              Ie !== void 0
                ? o("WAWap").CUSTOM_STRING(
                    o("WAWebUsernameTypes").serializeUsername(Ie),
                  )
                : o("WAWap").DROP_ATTR,
            edit: o("WAWebSendMsgCommonApi").editAttribute(w, H),
            device_fanout:
              F.isResendingMsg === !0 || ee ? "false" : o("WAWap").DROP_ATTR,
            recipient_pn: Le
              ? o("WAWebCommsWapMd").USER_JID(Le)
              : o("WAWap").DROP_ATTR,
            addressing_mode:
              Ve != null ? o("WAWap").CUSTOM_STRING(Ve) : o("WAWap").DROP_ATTR,
          },
          ge.body,
          Pe,
          he,
          Be,
          be,
          Oe,
          $e,
          we,
          qe,
          Ue,
          He,
        );
      if (!G.isGroup() && !G.isStatus()) {
        var ze;
        (ze = M.sendReporter) == null || ze.setOppositeHasUsername(Ie != null);
      }
      x(M, ge, Fe, me);
      var je = o("WAWebCommsAckParser").toCoreAckTemplate({
        id: V.id,
        class: "message",
        from: q.to,
        participant: null,
      });
      return { stanza: Ge, ackTemplate: je, deviceEncs: ge.deviceEncs };
    }
    function x(e, t, n, r) {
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
    async function $(e, t) {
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
    function P(e, t) {
      var n = new Map();
      n.set(e.user, o("WAWebWidFactory").asUserWidOrThrow(e));
      for (var r of t)
        n.has(r.user) ||
          n.set(r.user, o("WAWebWidFactory").asUserWidOrThrow(r));
      return Array.from(n.values());
    }
    async function N(e) {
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
    var M = null,
      w = null,
      A = new Map(),
      F = 5;
    function O(e, t) {
      return e.fanoutType !== o("WAWebMsgFanoutTypes").FanoutType.GROUP_DIRECT
        ? t
        : t.filter(function (e) {
            return !e.isBot();
          });
    }
    async function B(e, t) {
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
        n === M && w != null
          ? (a = w)
          : ((a = o("WABase64").decodeB64(n)), (M = n), (w = a), A.clear());
        var i = r.toString(),
          l = A.get(i);
        if (l != null) return o("WAWap").wap("cstoken", null, l);
        var s = new Uint8Array(
          await o("WACryptoHmac").hmacSha256(a, new TextEncoder().encode(i)),
        );
        if (A.size >= F) {
          var u = A.keys().next().value;
          u != null && A.delete(u);
        }
        return (A.set(i, s), o("WAWap").wap("cstoken", null, s));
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
    function W(e) {
      return (
        e instanceof o("WAWebHandleMsgError").MessageValidationError ||
        e instanceof o("WAWebWasaHatchOutboundWrapper").WAWebWasaHatchWrapError
      );
    }
    ((l.classifyFanoutEncNodes = I),
      (l.genBotFanoutContent = T),
      (l.createFanoutMsgStanza = D),
      (l.genCsTokenBody = B));
  },
  98,
);
