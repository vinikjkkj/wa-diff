__d(
  "WAWebSendMsgCreateFanoutStanza",
  [
    "WABase64",
    "WACryptoHmac",
    "WALogger",
    "WAWap",
    "WAWebABProps",
    "WAWebAdvSignatureApi",
    "WAWebAeaModuleLoadObserver",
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
    "WAWebRecoverDeletedCompanionDevices",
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
    "WAWebWorkCopySend",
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
      h = o("WAWebAeaModuleLoadObserver").lazyAeaModule(
        "SendReconciler",
        function () {
          return n("cr:627");
        },
      ),
      y = {
        body: null,
        botBody: null,
        deviceEncs: [],
        isPq: null,
        shouldHaveIdentity: !1,
      };
    function C(e, t) {
      return (
        e.fanoutType === o("WAWebMsgFanoutTypes").FanoutType.GROUP_DIRECT &&
        t.isGroup()
      );
    }
    async function b(e, t, n, r, a) {
      var i;
      if (!C(e, t)) return null;
      var l = o(
          "WAWebSenderKeyRotationGating",
        ).isSenderKeyIdentityChangeRotationEnabled(),
        s = e.isResendingMsg === !0;
      if (
        !s &&
        o("WAWebE2EProtoUtils").isGroupRootKeyProtocolType(
          (i = a.protocolMessage) == null ? void 0 : i.type,
        )
      ) {
        var u = await o("WAWebSendIdentityCutoff").readIdentityPins(n, l);
        return u == null ? null : { excluded: [], keys: u };
      }
      return o("WAWebSendIdentityCutoff").decideIdentityCutoff(n, l, r, s);
    }
    function v(e, t) {
      return e.length === 0 && t != null;
    }
    function S(e, t) {
      return e ? Promise.resolve(y) : I(t);
    }
    function R(e) {
      var t,
        n = e.isAgentOnly,
        r = e.msgProtobuf,
        a = e.option,
        i = e.scheduledMsgMetadata;
      if (
        a.fanoutType !== o("WAWebMsgFanoutTypes").FanoutType.GROUP_DIRECT ||
        n
      )
        return null;
      var l =
        (i == null ? void 0 : i.kind) === "schedule"
          ? i.originalMediaType
          : o("WAWebBackendJobsCommon").mediaTypeFromProtobuf(r);
      return o("WAWap").wap("enc", {
        v: o("WAWap").CUSTOM_STRING(
          o("WAWebBackendJobsCommon").CIPHERTEXT_VERSION.toString(),
        ),
        type: o("WAWap").CUSTOM_STRING(
          o("WAWebBackendJobs.flow").CiphertextType.Skmsg,
        ),
        mediatype: o("WAWebBackendJobsCommon").encodeMaybeMediaType(l),
        "decrypt-fail": o("WAWebE2EProtoUtils").isGroupRootKeyProtocolType(
          (t = r.protocolMessage) == null ? void 0 : t.type,
        )
          ? o("WAWap").CUSTOM_STRING("hide")
          : o("WAWap").DROP_ATTR,
      });
    }
    function L(e) {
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
    function E(e, t, n) {
      return {
        ciphertext: t,
        isPqSession: o("WAWebEncryptMsgProtobuf").isPqxdhCiphertext(t),
        participant: e,
        type: n,
      };
    }
    async function k(e, t) {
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
    async function I(t) {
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
        h = t.onRecipientEncrypted,
        y = t.option,
        C = t.scheduledMsgMetadata,
        b = t.stanzaTo,
        v =
          (C == null ? void 0 : C.kind) === "schedule"
            ? C.originalMediaType
            : o("WAWebBackendJobsCommon").mediaTypeFromProtobuf(g),
        S = o("WAWebBackendJobsCommon").nativeFlowNameTypeFromProtobuf(g),
        R =
          o("WAWebBotBaseGating").isBotEnabled() &&
          ((n = f.invokedBotWid) == null ? void 0 : n.isBot()) === !0,
        L =
          o("WAWebBotBaseGating").isBotEnabled() &&
          o("WAWebMsgGetters").getIsBotFeedbackMessage(f),
        I =
          o("WAWebBotBaseGating").isBotEnabled() &&
          o("WAWebSendMsgBotStanza").getIsBizBotFeedback(f, b),
        $ = (L && b.isBot()) || I,
        P = L && !b.isBot() && !I,
        N = o("WAWebMsgGetters").getIsRevokeForMsgFromOrDeliveredToBot(f),
        M = await o("WAWebCoexV2RelayEligibility").getCoexV2AgentSendPlan(b, g),
        w =
          M != null
            ? M
            : o("WAWebCoexV2RelayEligibility").getCoexV2InvokedAgentSendPlan({
                hasFbidBotDevice: d.some(function (e) {
                  return e.isFbidBot();
                }),
                isBotInvokeMessage: R,
                isResendingMsg: y.isResendingMsg === !0,
                isRevokeForMsgFromOrDeliveredToBot: N,
                relayPlan: i,
              }),
        A = w != null;
      if (
        y.fanoutType === o("WAWebMsgFanoutTypes").FanoutType.CHAT &&
        d.length === 1 &&
        o("WAWebSendMsgCommonApi").isPrimaryDevice(d[0]) &&
        !P &&
        !o("WAWebBotUtils").isMetaAiBot(b) &&
        !A
      ) {
        var F = d[0],
          O = o("WAWebUserUtils").isMeAccount(F)
            ? o("WAWebDeviceSentMessageProtoUtils").wrapDeviceSentMessage(g, b)
            : g,
          B = O;
        (F.isBot() &&
          $ &&
          (B = await o(
            "WAWebE2EProtoGenerator",
          ).updateBotInvokeMsgProtoCopyForCapi({
            message: O,
            mentionedJidList: f.mentionedJidList,
          })),
          o("WAWebWasaHatchOutboundWrapper").shouldWrapHatchOutbound(
            b,
            F,
            f.subtype,
          ) &&
            (B = await o("WAWebHatchMetadataBotCopy").genHatchOutboundCopy({
              msg: f,
              innerMessage: B,
            })));
        var W = o(
            "WAWebCoexV2RelayEligibility",
          ).shouldUseCoexV2StatelessSession(l, F),
          q = await k(F, y),
          V = await o("WAWebEncryptMsgProtobuf").encryptMsgProtobuf(
            F,
            0,
            B,
            f,
            m,
            q,
            W,
          ),
          H = V.ciphertext,
          G = V.type,
          z = null;
        ($ || p != null) &&
          (z = o("WAWap").wap("bot", {
            type: $ ? "feedback" : o("WAWap").DROP_ATTR,
            persona_type: p
              ? o("WAWap").CUSTOM_STRING(p)
              : o("WAWap").DROP_ATTR,
          }));
        var j = o("WAWebEncryptMsgProtobuf").isPqxdhCiphertext(H) ? !0 : void 0;
        return {
          deviceEncs: u ? [E(F, H, G)] : [],
          shouldHaveIdentity:
            G === o("WAWebBackendJobs.flow").CiphertextType.Pkmsg,
          body: o("WAWap").wap(
            "enc",
            {
              v: o("WAWap").CUSTOM_STRING(
                o("WAWebBackendJobsCommon").CIPHERTEXT_VERSION.toString(),
              ),
              type: o("WAWap").CUSTOM_STRING(G),
              session_type: j
                ? o("WAWap").CUSTOM_STRING("pq")
                : o("WAWap").DROP_ATTR,
              state:
                W && G === o("WAWebBackendJobs.flow").CiphertextType.Pkmsg
                  ? o("WAWap").CUSTOM_STRING("false")
                  : o("WAWap").DROP_ATTR,
              mediatype: o("WAWebBackendJobsCommon").encodeMaybeMediaType(v),
              "decrypt-fail": o(
                "WAWebBackendJobsCommon",
              ).encodeMaybeDecryptFail(
                o("WAWebE2EProtoUtils").decryptFailAttributeFromProtobuf(g),
              ),
              native_flow_name: o(
                "WAWebBackendJobsCommon",
              ).encodeMaybeNativeFlowName(S),
            },
            H,
          ),
          botBody: z,
          isPq: j,
        };
      }
      var K = !1,
        Q = [],
        X = d.map(async function (t) {
          var n = o("WAWebSendIdentityCutoff").getIdentityPin(_, t),
            r = o("WAWebUserUtils").isMeAccount(t)
              ? o("WAWebDeviceSentMessageProtoUtils").wrapDeviceSentMessage(
                  g,
                  b,
                )
              : g,
            a =
              y.fanoutType === o("WAWebMsgFanoutTypes").FanoutType.GROUP_DIRECT
                ? o("WAWebWidFactory").asUserWidOrThrow(t)
                : o("WAWebWidFactory").asUserWidOrThrow(b);
          await o("WAWebICDCMetaApi").populateICDCMeta(a, r);
          var i =
              c == null ? void 0 : c.get(o("WAWebWidToJid").widToUserJid(a)),
            d = i != null ? o("WAWap").wap("content_binding", null, i) : null;
          try {
            var p = t.isBot() && (R || P || N),
              C = t.isBot() && $,
              L = await x({
                coexV2AgentSend: A,
                content: r,
                isAgentFeedbackCopy: C,
                msg: f,
                shouldFanoutToBot: p,
                wid: t,
              });
            if (
              o("WAWebWasaHatchOutboundWrapper").shouldWrapHatchOutbound(
                b,
                t,
                f.subtype,
              )
            )
              try {
                L = await o("WAWebHatchMetadataBotCopy").genHatchOutboundCopy({
                  msg: f,
                  innerMessage: L,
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
            var I = o(
                "WAWebCoexV2RelayEligibility",
              ).shouldUseCoexV2StatelessSession(l, t),
              T = await k(t, y),
              D = h,
              M = await o("WAWebEncryptMsgProtobuf").encryptMsgProtobuf(
                t,
                0,
                L,
                f,
                m,
                T,
                I,
                void 0,
                n,
                D == null
                  ? void 0
                  : function (e) {
                      return D(t, e);
                    },
              ),
              w = M.ciphertext,
              F = M.type;
            F === o("WAWebBackendJobs.flow").CiphertextType.Pkmsg && (K = !0);
            var O = o("WAWebEncryptMsgProtobuf").isPqxdhCiphertext(w)
              ? !0
              : void 0;
            if (A && t.isFbidBot())
              return {
                coexV2AgentCopy: {
                  agentWid: t,
                  encType: F,
                  sharedEnc: o(
                    "WAWebCoexV2SendContribution",
                  ).genCoexV2AgentSharedEncNode({
                    ciphertext: w,
                    mediaType: v,
                    msgProtobuf: g,
                    retryCount: 0,
                    type: F,
                    useStatelessSession: I,
                  }),
                },
                isPq: O,
                node: null,
                shouldFanoutToBot: p,
              };
            var B = o("WAWap").wap(
              "enc",
              {
                v: o("WAWap").CUSTOM_STRING(
                  o("WAWebBackendJobsCommon").CIPHERTEXT_VERSION.toString(),
                ),
                type: o("WAWap").CUSTOM_STRING(F),
                session_type: O
                  ? o("WAWap").CUSTOM_STRING("pq")
                  : o("WAWap").DROP_ATTR,
                state:
                  I && F === o("WAWebBackendJobs.flow").CiphertextType.Pkmsg
                    ? o("WAWap").CUSTOM_STRING("false")
                    : o("WAWap").DROP_ATTR,
                mediatype: o("WAWebBackendJobsCommon").encodeMaybeMediaType(v),
                "decrypt-fail": o(
                  "WAWebBackendJobsCommon",
                ).encodeMaybeDecryptFail(
                  o("WAWebE2EProtoUtils").decryptFailAttributeFromProtobuf(g),
                ),
                native_flow_name: o(
                  "WAWebBackendJobsCommon",
                ).encodeMaybeNativeFlowName(S),
              },
              w,
            );
            return {
              deviceEnc: u ? E(t, w, F) : null,
              isPq: O,
              shouldFanoutToBot: p,
              node: o("WAWap").wap(
                "to",
                { jid: o("WAWebCommsWapMd").DEVICE_JID(t) },
                B,
                d,
              ),
            };
          } catch (r) {
            if (U(r)) throw r;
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
                Q.push(t),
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
        Y = await Promise.all(X),
        J = D(Y),
        Z = J.botSuccessNodes,
        ee = J.coexV2AgentCopies,
        te = J.deviceEncs,
        ne = J.isPq,
        re = J.successNodes;
      if (
        o("WAWebCoexV2RelayEligibility").shouldRejectCoexV2AgentSend(
          w,
          ee.length,
        )
      )
        return Promise.reject(
          r("err")(
            "[messaging] encryptAndSendUserMsg: coexv2 user:agent encryption fail for agent copy",
          ),
        );
      if (re.length > 0 || Z.length > 0 || ee.length > 0) {
        var oe,
          ae,
          ie = o("WAWebSendMsgBotStanza").getBotAgentEngagementType(!1, b, f),
          le = (oe = ee[0]) == null ? void 0 : oe.agentWid,
          se = o("WAWebCoexV2SendContribution").finalizeCoexV2AgentContribution(
            {
              agentCopies: ee,
              agentEngagementType: ie,
              botAttrs: a,
              isFeedback: L,
              msg: f,
              personaType:
                le == null || le.equals(b)
                  ? p
                  : await o(
                      "WAWebSimpleSignalPNToFBIDMigration",
                    ).genFbidBotPersonaType(le),
              plan: w,
            },
          );
        return (
          (se == null ? void 0 : se.seedReceipts) != null &&
            (await se.seedReceipts()),
          {
            deviceEncs: te,
            isPq: ne,
            body:
              re.length > 0 ? o("WAWap").wap("participants", null, re) : null,
            botBody:
              (ae = se == null ? void 0 : se.node) != null
                ? ae
                : o("WAWebSendMsgBotStanza").genBotFanoutNode({
                    agentEngagementType: ie,
                    botSuccessNodes: Z,
                    isBotFeedbackMessage: L,
                    isBotFeedbackMessageInAgentChat: $,
                    personaType: p != null ? p : null,
                  }),
            hasCoexV2RepresentedTargets: se != null,
            isBotDeviceDropped: T(b, d, Y),
            coexV2SelfHosted:
              se != null && (w == null ? void 0 : w.kind) === "invoked_agent"
                ? w.relayPlan.selfIsCoexV2
                : null,
            notEncrypted: Q,
            shouldHaveIdentity: K,
          }
        );
      }
      return Promise.reject(
        r("err")(
          "[messaging] encryptAndSendUserMsg: encryption fail for all devices",
        ),
      );
    }
    function T(e, t, n) {
      return (
        e.isBot() &&
        t.some(function (e, t) {
          return e.isBot() && n[t] == null;
        })
      );
    }
    function D(e) {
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
    async function x(e) {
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
    async function $(e) {
      var t,
        n,
        a,
        i,
        l,
        s,
        u,
        p,
        _,
        f,
        g,
        y = e.additionalBotBody,
        C = e.additionalBotShouldHaveIdentity,
        E = C === void 0 ? !1 : C,
        k = e.aeaBaseline,
        I = e.chatId,
        T = e.collectDeviceEncs,
        D = T === void 0 ? !1 : T,
        x = e.deviceList,
        $ = e.groupData,
        A = e.metricReporter,
        F = e.msgProtobuf,
        O = e.msgRecord,
        B = e.onRecipientEncrypted,
        U = e.option,
        V = e.scheduledMsgMetadata,
        H = O.data,
        G = H.from,
        z = H.id,
        j = H.subtype,
        K = H.to,
        Q = await o(
          "WAWebCoexV2RelayEligibility",
        ).resolveCoexV2SimpleSignalPolicy({ chatId: I, stanzaTo: K });
      await o(
        "WAWebCoexV2RelayEligibility",
      ).deleteCoexV2SimpleSignalPrimarySessions(Q, x);
      var X = x;
      try {
        var Y, J, Z, ee, te;
        (Y = A.sendPerfReporter) == null || Y.startPrekeysFetchStage();
        var ne = await o("WAWebManageE2ESessionsJob").ensureE2ESessions({
            aeaOptions:
              U.fanoutType === o("WAWebMsgFanoutTypes").FanoutType.CHAT
                ? {
                    isBeforeEnforcedSendDecision:
                      (k == null ? void 0 : k.isEnforced) === !0,
                    sendRecipient:
                      k != null
                        ? o("WAWebWidFactory").asUserWidOrThrow(K)
                        : void 0,
                    isMonitoredSend:
                      ((J = h()) == null
                        ? void 0
                        : J.isAeaSendMonitoringCandidate({
                            recipient: K,
                            fanoutDevices: x,
                            message: F,
                            isBotFeedbackMessage:
                              o("WAWebMsgGetters").getIsBotFeedbackMessage(H),
                          })) === !0,
                  }
                : void 0,
            identityChanged: !1,
            onPartialFailure: function (t) {
              X = o(
                "WAWebRecoverDeletedCompanionDevices",
              ).recoverDeletedCompanionFanout({
                devices: x,
                deletedDevices: t,
              });
            },
            sessionScope:
              U.fanoutType === o("WAWebMsgFanoutTypes").FanoutType.CHAT &&
              (U.sessionScope == null ||
                U.sessionScope ===
                  o("WAWebSessionScope").SessionScope.DEFAULT) &&
              o("WAWebPQGatingUtils").isPq1on1MessageEnabled()
                ? o("WAWebSessionScope").SessionScope.PQ
                : (Z = U.sessionScope) != null
                  ? Z
                  : o("WAWebSessionScope").SessionScope.DEFAULT,
            wids: x,
          }),
          re = (ee = ne == null ? void 0 : ne.deletedDevices) != null ? ee : [];
        X = o(
          "WAWebRecoverDeletedCompanionDevices",
        ).recoverDeletedCompanionFanout({ devices: x, deletedDevices: re });
        var oe = ne == null ? void 0 : ne.missedPrekeyCount;
        if (oe != null) {
          var ae;
          (ae = A.sendPerfReporter) == null || ae.setFetchedPrekeyCount(oe);
        }
        ((te = A.sendPerfReporter) == null || te.postPrekeysFetchStage(),
          o("WAWebPostPrekeysDepletionMetric").maybePostPrekeysDepletionMetric({
            count: ne == null ? void 0 : ne.depletedPrekeyCount,
            prekeysFetchReason: o("WAWebWamEnumPrekeysFetchContext")
              .PREKEYS_FETCH_CONTEXT.SEND_MESSAGE,
            messageType:
              U.fanoutType === o("WAWebMsgFanoutTypes").FanoutType.GROUP_DIRECT
                ? o("WAWebWamEnumMessageType").MESSAGE_TYPE.GROUP
                : o("WAWebWamEnumMessageType").MESSAGE_TYPE.INDIVIDUAL,
            deviceSizeBucket:
              U.fanoutType === o("WAWebMsgFanoutTypes").FanoutType.GROUP_DIRECT
                ? r("WAWebWamNumberToSizeBucket")(x.length)
                : null,
          }));
      } catch (e) {
        if (e instanceof o("WAWebHandleMsgError").AeaSendBlockedError) {
          var ie = k && h();
          throw (
            k != null &&
              ie != null &&
              (await ie.applyAeaFirstUseAfterFailedSetup({
                recipient: K,
                fanoutDevices: x,
                message: F,
                msgRecord: O,
                baseline: k,
              })),
            e
          );
        }
        o("WALogger")
          .ERROR(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "ensureE2ESessions with error",
              ])),
          )
          .tags("messaging");
      }
      var le = o("WAWebSendMsgBotStanza").getIsBizBotFeedback(H, I),
        se =
          (o("WAWebBotBaseGating").isBotEnabled() &&
            o("WAWebMsgGetters").getIsBotFeedbackMessage(H) &&
            I.isBot()) ||
          le,
        ue = o("WAWebThreadMsgUtils").getMsgAiThread(H),
        ce = await o(
          "WAWebMetaAiConversationThreadId",
        ).getMessageConversationThreadId(I, ue),
        de = o("WAWebSendMsgBotStanza").getBotStanzaAttrs(
          H,
          le,
          ue != null ? ue.key.id : null,
        ),
        me = X,
        pe = k && h();
      (k != null &&
        pe != null &&
        ((me = await pe.reconcileAeaBeforeEncryption({
          recipient: K,
          fanoutDevices: X,
          message: F,
          msgRecord: O,
          baseline: k,
        })),
        k.isEnforced && (await N(O, me))),
        U.isResendingMsg &&
          (me = await o(
            "WAWebSendMsgCommonApi",
          ).filterDeviceWithChangedIdentity(O, W(U, X))));
      var _e = await b(U, I, me, O, F);
      if (_e != null && _e.excluded.length > 0) {
        U.isResendingMsg ||
          o("WAWebSendIdentityCutoff").failIfNoContactLeft(_e.excluded, me);
        var fe = new Set(_e.excluded.map(String));
        if (
          ((me = me.filter(function (e) {
            return !fe.has(e.toString());
          })),
          me.length === 0)
        )
          throw new (o("WAWebHandleMsgError").KeyChangedRecipientsError)();
      }
      var ge = me.map(function (e) {
        return { msgKey: z, receiverId: e };
      });
      (await o("WAWebApiMessageInfoStore").createOrMergeReceiptRecords(ge),
        (t = A.sendPerfReporter) == null || t.startClientEncryptStage());
      var he = await o("WAWebMsgRcatUtils").genContentBindingForMsg(
          H,
          M(G, me),
        ),
        ye = o("WAWebMsgGetters").getWamEditType(H),
        Ce = o("WAWebChatCollection").ChatCollection.get(I),
        be =
          (n = h()) == null || (n = n.getAeaDecidedSend(k)) == null
            ? void 0
            : n.isE2eeSend,
        ve = {
          chat: Ce,
          chatId: I,
          isAeaE2eeSend: be,
          msgProtobuf: F,
          option: U,
          stanzaTo: K,
        },
        Se = await o("WAWebCoexV2RelayEligibility").getCoexV2RelaySendPlan(ve),
        Re = await o("WAWebWorkCopySend").getWorkCopySendPlan({
          chat: Ce,
          chatId: I,
          isAeaE2eeSend: be,
          msg: H,
          msgProtobuf: F,
          option: U,
          stanzaTo: K,
        }),
        Le = await o(
          "WAWebSimpleSignalPNToFBIDMigration",
        ).genFbidBotPersonaType(K),
        Ee = v(me, y),
        ke = _e == null ? void 0 : _e.keys,
        Ie = await S(Ee, {
          msg: H,
          stanzaTo: K,
          deviceList: me,
          msgProtobuf: F,
          option: U,
          onRecipientEncrypted: B,
          contentBindingMap: he,
          editType: ye,
          coexV2SimpleSignalPolicy: Q,
          scheduledMsgMetadata: V,
          collectDeviceEncs: D,
          coexV2RelayPlan: Se,
          botStanzaAttrs: de,
          fbidBotPersonaType: Le,
          identityPins: ke,
        });
      ((a = A.sendReporter) == null || a.setIsPq(Ie.isPq),
        (i = A.sendReporter) == null ||
          i.setIsBotDeviceDropped(Ie.isBotDeviceDropped),
        (l = A.sendPerfReporter) == null || l.setIsPq(Ie.isPq),
        (s = A.sendPerfReporter) == null || s.postClientEncryptStage());
      var Te = R({
          isAgentOnly: Ee,
          msgProtobuf: F,
          option: U,
          scheduledMsgMetadata: V,
        }),
        De = o("WAWebE2EProtoUtils").getBizNativeFlowName(F),
        xe = H.nativeFlowInteractiveMsg,
        $e,
        Pe = o("WAWebContactCollection").ContactCollection.get(I),
        Ne =
          (u = Q == null ? void 0 : Q.privacyMode) != null
            ? u
            : Pe == null
              ? void 0
              : Pe.privacyMode;
      if (Ne != null) {
        var Me;
        $e = (Me = o("WAWap")).wap("biz", {
          host_storage: Me.INT(Ne.hostStorage),
          actual_actors: Me.INT(Ne.actualActors),
          privacy_mode_ts: Me.INT(Ne.privacyModeTs),
          native_flow_name: Me.MAYBE_CUSTOM_STRING(De),
        });
      }
      var we, Ae, Fe, Oe;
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
          Ce != null,
          Pe != null,
          I.isLid(),
          Ce == null ? void 0 : Ce.lidOriginType,
          (Pe == null ? void 0 : Pe.phoneNumber) != null,
        ),
        I.isLid() &&
          (((Ce == null ? void 0 : Ce.lidOriginType) == null ||
            (Ce == null ? void 0 : Ce.lidOriginType) ===
              o("WAWebUsernameTypes").LidOriginType.PNH_CTWA) &&
            (Pe == null ? void 0 : Pe.shareOwnPn) !== !0 &&
            (Pe == null ? void 0 : Pe.phoneNumber) != null &&
            (we = Pe == null ? void 0 : Pe.phoneNumber),
          o("WAWebUsernameGatingUtils").usernameDisplayedEnabled() &&
            (Pe == null ? void 0 : Pe.username) != null &&
            (Oe = Pe.username)),
        K.isLid()
          ? (Ce == null ? void 0 : Ce.lidOriginType) !==
              o("WAWebUsernameTypes").LidOriginType.PNH_CTWA &&
            (Fe = o("WAWebApiContact").getPhoneNumber(K))
          : K.isUser() &&
            Ce != null &&
            Ce.accountLid &&
            ((Ae = Ce == null ? void 0 : Ce.accountLid),
            Ae.isLid() ||
              o("WALogger")
                .ERROR(
                  m ||
                    (m = babelHelpers.taggedTemplateLiteralLoose([
                      "createFanoutMsgStanza: peerRecipientLid is not a LID: ",
                      "",
                    ])),
                  Ae.toLogString(),
                )
                .sendLogs("peer-recipient-lid-not-lid-fanout")),
        $e == null && De != null && xe === !0)
      ) {
        var Me;
        $e = (Me = o("WAWap")).wap(
          "biz",
          null,
          Me.wap(
            "interactive",
            { v: "1", type: Me.CUSTOM_STRING("native_flow") },
            Me.wap("native_flow", { name: Me.CUSTOM_STRING(De) }),
          ),
        );
      } else
        $e == null &&
          De != null &&
          ($e = o("WAWap").wap("biz", {
            native_flow_name: o("WAWap").CUSTOM_STRING(De),
          }));
      if (!U.isResendingMsg) {
        var Be = Ie.notEncrypted,
          We = me.filter(function (e) {
            return !(
              Be != null &&
              Be.some(function (t) {
                return t.equals(e);
              })
            );
          });
        await o("WAWebSendMsgCommonApi").updateIdentityRange(O, We);
      }
      await o("WAWebSignalProtocolStore")
        .getSignalProtocolStore()
        .flushBufferToDiskIfNotMemOnlyMode();
      var qe =
          he == null
            ? void 0
            : he.get(
                o("WAWebWidToJid").widToUserJid(
                  o("WAWebWidFactory").asUserWidOrThrow(G),
                ),
              ),
        Ue =
          qe != null
            ? o("WAWap").wap("sender_content_binding", null, qe)
            : null,
        Ve = y != null ? y : Ie.botBody,
        He = Ve == null ? Le : null,
        Ge =
          Ve == null
            ? o("WAWebSendMsgBotStanza").getBotAgentEngagementType(!1, K, H)
            : null,
        ze =
          (U.fanoutType === o("WAWebMsgFanoutTypes").FanoutType.GROUP_DIRECT &&
            U.isResendingMsg === !0) ||
          Ie.hasCoexV2RepresentedTargets === !0
            ? null
            : o("WAWebSendMsgBotStanza").genBotStanzaNode(
                de,
                He != null ? He : null,
                Ge,
                ue != null,
              ),
        je = !1,
        Ke = null;
      Ve == null &&
        ((Ke = await o(
          "WAWebCoexV2SendContribution",
        ).buildCoexV2RelayContribution({
          botAttrs: de,
          editType: ye,
          msg: H,
          msgProtobuf: F,
          extraTargets: Re == null ? void 0 : Re.relayTargets,
          relayPlan: Se,
        })),
        Ke != null &&
          ((ze = Ke.node),
          (je = Ke.shouldHaveIdentity),
          await Ke.seedReceipts()));
      var Qe = await o("WAWebWorkCopySend").genWorkCopyContribution({
        agentEngagementType: Ge,
        botAttrs: de,
        botBody: Ve,
        botNode: ze,
        editType: ye,
        msg: H,
        plan: Re,
        relayCarriesCopy: Ke != null,
      });
      ((ze = (p = Qe == null ? void 0 : Qe.node) != null ? p : ze),
        (je =
          (_ = Qe == null ? void 0 : Qe.shouldHaveIdentity) != null ? _ : je));
      var Xe = o("WAWebSendMsgMetaNode").genMetaNode({
          chatId: I,
          groupData: $,
          includeAttributes: {
            origin: Ce == null ? void 0 : Ce.lidOriginType,
            hashedAiThreadId: ce,
            appendHostedSenderIntent:
              Ke != null || Ie.hasCoexV2RepresentedTargets === !0,
            hasPairwisePayload:
              U.fanoutType === o("WAWebMsgFanoutTypes").FanoutType.GROUP_DIRECT,
            sessionScope: U.sessionScope,
          },
          msgProtobuf: F,
          msgRecord: O,
          scheduledMsgMetadata: V,
        }),
        Ye = null;
      if (Ie.shouldHaveIdentity || E || je) {
        var Je = await o("WAWebAdvSignatureApi").getADVEncodedIdentity();
        Ye = o("WAWap").wap("device-identity", null, Je);
      }
      var Ze = await L({ isAgentOnly: Ee, msg: H, msgProtobuf: F, option: U }),
        et = (f = await w(Ce)) != null ? f : await q(Ce, I),
        tt;
      $ != null &&
        (tt =
          ($ == null ? void 0 : $.isLidAddressingMode) === !0
            ? o("WAWebHandleMsgCommon").STANZA_MSG_ADDRESSING_MODE.lid
            : o("WAWebHandleMsgCommon").STANZA_MSG_ADDRESSING_MODE.pn);
      var nt = o("WAWebSendMsgCtwaAttributionNode").getCtwaAttributionNode(Ce),
        rt = o("WAWap").wap(
          "message",
          {
            id: o("WAWap").CUSTOM_STRING(z.id),
            to: o("WAWebCommsWapMd").CHAT_JID(K),
            type:
              (g = V == null ? void 0 : V.originalStanzaType) != null
                ? g
                : o("WAWebE2EProtoUtils").typeAttributeFromProtobuf(F),
            peer_recipient_lid: Ae
              ? o("WAWebCommsWapMd").USER_JID(Ae)
              : o("WAWap").DROP_ATTR,
            peer_recipient_pn: Fe
              ? o("WAWebCommsWapMd").USER_JID(Fe)
              : o("WAWap").DROP_ATTR,
            peer_recipient_username:
              Oe !== void 0
                ? o("WAWap").CUSTOM_STRING(
                    o("WAWebUsernameTypes").serializeUsername(Oe),
                  )
                : o("WAWap").DROP_ATTR,
            edit: o("WAWebSendMsgCommonApi").editAttribute(F, j),
            device_fanout:
              U.isResendingMsg === !0 || U.deviceFanout === !1 || se
                ? "false"
                : o("WAWap").DROP_ATTR,
            recipient_pn: we
              ? o("WAWebCommsWapMd").USER_JID(we)
              : o("WAWap").DROP_ATTR,
            addressing_mode:
              tt != null ? o("WAWap").CUSTOM_STRING(tt) : o("WAWap").DROP_ATTR,
          },
          Ie.body,
          Ve,
          Te,
          Ye,
          $e,
          Xe,
          Ue,
          ze,
          Ze,
          et,
          nt,
        );
      if (!K.isGroup() && !K.isStatus()) {
        var ot;
        (ot = A.sendReporter) == null || ot.setOppositeHasUsername(Oe != null);
      }
      P(A, Ie, Ke, Se);
      var at = o("WAWebCommsAckParser").toCoreAckTemplate({
        id: z.id,
        class: "message",
        from: H.to,
        participant: null,
      });
      return (
        Re != null &&
          (Qe != null ? Qe : Ke) != null &&
          (await Re.seedReceipts()),
        {
          stanza: rt,
          ackTemplate: at,
          deviceEncs: Ie.deviceEncs,
          fanoutDevices: me,
        }
      );
    }
    function P(e, t, n, r) {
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
    async function N(e, t) {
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
    function M(e, t) {
      var n = new Map();
      n.set(e.user, o("WAWebWidFactory").asUserWidOrThrow(e));
      for (var r of t)
        n.has(r.user) ||
          n.set(r.user, o("WAWebWidFactory").asUserWidOrThrow(r));
      return Array.from(n.values());
    }
    async function w(e) {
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
    var A = null,
      F = null,
      O = new Map(),
      B = 5;
    function W(e, t) {
      return e.fanoutType !== o("WAWebMsgFanoutTypes").FanoutType.GROUP_DIRECT
        ? t
        : t.filter(function (e) {
            return !e.isBot();
          });
    }
    async function q(e, t) {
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
        n === A && F != null
          ? (a = F)
          : ((a = o("WABase64").decodeB64(n)), (A = n), (F = a), O.clear());
        var i = r.toString(),
          l = O.get(i);
        if (l != null) return o("WAWap").wap("cstoken", null, l);
        var s = new Uint8Array(
          await o("WACryptoHmac").hmacSha256(a, new TextEncoder().encode(i)),
        );
        if (O.size >= B) {
          var u = O.keys().next().value;
          u != null && O.delete(u);
        }
        return (O.set(i, s), o("WAWap").wap("cstoken", null, s));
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
    function U(e) {
      return (
        e instanceof o("WAWebHandleMsgError").MessageValidationError ||
        e instanceof o("WAWebWasaHatchOutboundWrapper").WAWebWasaHatchWrapError
      );
    }
    ((l.classifyFanoutEncNodes = D),
      (l.genBotFanoutContent = x),
      (l.createFanoutMsgStanza = $),
      (l.genCsTokenBody = q));
  },
  98,
);
