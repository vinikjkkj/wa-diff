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
        f = e.additionalBotBody,
        g = e.additionalBotShouldHaveIdentity,
        y = g === void 0 ? !1 : g,
        C = e.aeaBaseline,
        E = e.chatId,
        k = e.collectDeviceEncs,
        I = k === void 0 ? !1 : k,
        T = e.deviceList,
        D = e.groupData,
        x = e.metricReporter,
        $ = e.msgProtobuf,
        A = e.msgRecord,
        F = e.onRecipientEncrypted,
        O = e.option,
        B = e.scheduledMsgMetadata,
        U = A.data,
        V = U.from,
        H = U.id,
        G = U.subtype,
        z = U.to,
        j = await o(
          "WAWebCoexV2RelayEligibility",
        ).resolveCoexV2SimpleSignalPolicy({ chatId: E, stanzaTo: z });
      await o(
        "WAWebCoexV2RelayEligibility",
      ).deleteCoexV2SimpleSignalPrimarySessions(j, T);
      var K = T;
      try {
        var Q, X, Y, J, Z;
        (Q = x.sendPerfReporter) == null || Q.startPrekeysFetchStage();
        var ee = await o("WAWebManageE2ESessionsJob").ensureE2ESessions({
            aeaOptions:
              O.fanoutType === o("WAWebMsgFanoutTypes").FanoutType.CHAT
                ? {
                    isBeforeEnforcedSendDecision:
                      (C == null ? void 0 : C.isEnforced) === !0,
                    sendRecipient:
                      C != null
                        ? o("WAWebWidFactory").asUserWidOrThrow(z)
                        : void 0,
                    isMonitoredSend:
                      ((X = h()) == null
                        ? void 0
                        : X.isAeaSendMonitoringCandidate({
                            recipient: z,
                            fanoutDevices: T,
                            message: $,
                            isBotFeedbackMessage:
                              o("WAWebMsgGetters").getIsBotFeedbackMessage(U),
                          })) === !0,
                  }
                : void 0,
            identityChanged: !1,
            onPartialFailure: function (t) {
              K = o(
                "WAWebRecoverDeletedCompanionDevices",
              ).recoverDeletedCompanionFanout({
                devices: T,
                deletedDevices: t,
              });
            },
            sessionScope:
              O.fanoutType === o("WAWebMsgFanoutTypes").FanoutType.CHAT &&
              (O.sessionScope == null ||
                O.sessionScope ===
                  o("WAWebSessionScope").SessionScope.DEFAULT) &&
              o("WAWebPQGatingUtils").isPq1on1MessageEnabled()
                ? o("WAWebSessionScope").SessionScope.PQ
                : (Y = O.sessionScope) != null
                  ? Y
                  : o("WAWebSessionScope").SessionScope.DEFAULT,
            wids: T,
          }),
          te = (J = ee == null ? void 0 : ee.deletedDevices) != null ? J : [];
        K = o(
          "WAWebRecoverDeletedCompanionDevices",
        ).recoverDeletedCompanionFanout({ devices: T, deletedDevices: te });
        var ne = ee == null ? void 0 : ee.missedPrekeyCount;
        if (ne != null) {
          var re;
          (re = x.sendPerfReporter) == null || re.setFetchedPrekeyCount(ne);
        }
        ((Z = x.sendPerfReporter) == null || Z.postPrekeysFetchStage(),
          o("WAWebPostPrekeysDepletionMetric").maybePostPrekeysDepletionMetric({
            count: ee == null ? void 0 : ee.depletedPrekeyCount,
            prekeysFetchReason: o("WAWebWamEnumPrekeysFetchContext")
              .PREKEYS_FETCH_CONTEXT.SEND_MESSAGE,
            messageType:
              O.fanoutType === o("WAWebMsgFanoutTypes").FanoutType.GROUP_DIRECT
                ? o("WAWebWamEnumMessageType").MESSAGE_TYPE.GROUP
                : o("WAWebWamEnumMessageType").MESSAGE_TYPE.INDIVIDUAL,
            deviceSizeBucket:
              O.fanoutType === o("WAWebMsgFanoutTypes").FanoutType.GROUP_DIRECT
                ? r("WAWebWamNumberToSizeBucket")(T.length)
                : null,
          }));
      } catch (e) {
        if (e instanceof o("WAWebHandleMsgError").AeaSendBlockedError) {
          var oe = C && h();
          throw (
            C != null &&
              oe != null &&
              (await oe.applyAeaFirstUseAfterFailedSetup({
                recipient: z,
                fanoutDevices: T,
                message: $,
                msgRecord: A,
                baseline: C,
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
      var ae = o("WAWebSendMsgBotStanza").getIsBizBotFeedback(U, E),
        ie =
          (o("WAWebBotBaseGating").isBotEnabled() &&
            o("WAWebMsgGetters").getIsBotFeedbackMessage(U) &&
            E.isBot()) ||
          ae,
        le = o("WAWebThreadMsgUtils").getMsgAiThread(U),
        se = await o(
          "WAWebMetaAiConversationThreadId",
        ).getMessageConversationThreadId(E, le),
        ue = o("WAWebSendMsgBotStanza").getBotStanzaAttrs(
          U,
          ae,
          le != null ? le.key.id : null,
        ),
        ce = K,
        de = C && h();
      (C != null &&
        de != null &&
        ((ce = await de.reconcileAeaBeforeEncryption({
          recipient: z,
          fanoutDevices: K,
          message: $,
          msgRecord: A,
          baseline: C,
        })),
        C.isEnforced && (await N(A, ce))),
        O.isResendingMsg &&
          (ce = await o(
            "WAWebSendMsgCommonApi",
          ).filterDeviceWithChangedIdentity(A, W(O, K))));
      var me = await b(O, E, ce, A, $);
      if (me != null && me.excluded.length > 0) {
        O.isResendingMsg ||
          o("WAWebSendIdentityCutoff").failIfNoContactLeft(me.excluded, ce);
        var pe = new Set(me.excluded.map(String));
        if (
          ((ce = ce.filter(function (e) {
            return !pe.has(e.toString());
          })),
          ce.length === 0)
        )
          throw new (o("WAWebHandleMsgError").KeyChangedRecipientsError)();
      }
      var _e = ce.map(function (e) {
        return { msgKey: H, receiverId: e };
      });
      (await o("WAWebApiMessageInfoStore").createOrMergeReceiptRecords(_e),
        (t = x.sendPerfReporter) == null || t.startClientEncryptStage());
      var fe = await o("WAWebMsgRcatUtils").genContentBindingForMsg(
          U,
          M(V, ce),
        ),
        ge = o("WAWebMsgGetters").getWamEditType(U),
        he = o("WAWebChatCollection").ChatCollection.get(E),
        ye = {
          chat: he,
          chatId: E,
          msgProtobuf: $,
          option: O,
          stanzaTo: z,
          isAeaE2eeSend:
            (n = h()) == null || (n = n.getAeaDecidedSend(C)) == null
              ? void 0
              : n.isE2eeSend,
        },
        Ce = await o("WAWebCoexV2RelayEligibility").getCoexV2RelaySendPlan(ye),
        be = await o(
          "WAWebSimpleSignalPNToFBIDMigration",
        ).genFbidBotPersonaType(z),
        ve = v(ce, f),
        Se = me == null ? void 0 : me.keys,
        Re = await S(ve, {
          msg: U,
          stanzaTo: z,
          deviceList: ce,
          msgProtobuf: $,
          option: O,
          onRecipientEncrypted: F,
          contentBindingMap: fe,
          editType: ge,
          coexV2SimpleSignalPolicy: j,
          scheduledMsgMetadata: B,
          collectDeviceEncs: I,
          coexV2RelayPlan: Ce,
          botStanzaAttrs: ue,
          fbidBotPersonaType: be,
          identityPins: Se,
        });
      ((a = x.sendReporter) == null || a.setIsPq(Re.isPq),
        (i = x.sendReporter) == null ||
          i.setIsBotDeviceDropped(Re.isBotDeviceDropped),
        (l = x.sendPerfReporter) == null || l.setIsPq(Re.isPq),
        (s = x.sendPerfReporter) == null || s.postClientEncryptStage());
      var Le = R({
          isAgentOnly: ve,
          msgProtobuf: $,
          option: O,
          scheduledMsgMetadata: B,
        }),
        Ee = o("WAWebE2EProtoUtils").getBizNativeFlowName($),
        ke = U.nativeFlowInteractiveMsg,
        Ie,
        Te = o("WAWebContactCollection").ContactCollection.get(E),
        De =
          (u = j == null ? void 0 : j.privacyMode) != null
            ? u
            : Te == null
              ? void 0
              : Te.privacyMode;
      if (De != null) {
        var xe;
        Ie = (xe = o("WAWap")).wap("biz", {
          host_storage: xe.INT(De.hostStorage),
          actual_actors: xe.INT(De.actualActors),
          privacy_mode_ts: xe.INT(De.privacyModeTs),
          native_flow_name: xe.MAYBE_CUSTOM_STRING(Ee),
        });
      }
      var $e, Pe, Ne, Me;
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
          he != null,
          Te != null,
          E.isLid(),
          he == null ? void 0 : he.lidOriginType,
          (Te == null ? void 0 : Te.phoneNumber) != null,
        ),
        E.isLid() &&
          (((he == null ? void 0 : he.lidOriginType) == null ||
            (he == null ? void 0 : he.lidOriginType) ===
              o("WAWebUsernameTypes").LidOriginType.PNH_CTWA) &&
            (Te == null ? void 0 : Te.shareOwnPn) !== !0 &&
            (Te == null ? void 0 : Te.phoneNumber) != null &&
            ($e = Te == null ? void 0 : Te.phoneNumber),
          o("WAWebUsernameGatingUtils").usernameDisplayedEnabled() &&
            (Te == null ? void 0 : Te.username) != null &&
            (Me = Te.username)),
        z.isLid()
          ? (he == null ? void 0 : he.lidOriginType) !==
              o("WAWebUsernameTypes").LidOriginType.PNH_CTWA &&
            (Ne = o("WAWebApiContact").getPhoneNumber(z))
          : z.isUser() &&
            he != null &&
            he.accountLid &&
            ((Pe = he == null ? void 0 : he.accountLid),
            Pe.isLid() ||
              o("WALogger")
                .ERROR(
                  m ||
                    (m = babelHelpers.taggedTemplateLiteralLoose([
                      "createFanoutMsgStanza: peerRecipientLid is not a LID: ",
                      "",
                    ])),
                  Pe.toLogString(),
                )
                .sendLogs("peer-recipient-lid-not-lid-fanout")),
        Ie == null && Ee != null && ke === !0)
      ) {
        var xe;
        Ie = (xe = o("WAWap")).wap(
          "biz",
          null,
          xe.wap(
            "interactive",
            { v: "1", type: xe.CUSTOM_STRING("native_flow") },
            xe.wap("native_flow", { name: xe.CUSTOM_STRING(Ee) }),
          ),
        );
      } else
        Ie == null &&
          Ee != null &&
          (Ie = o("WAWap").wap("biz", {
            native_flow_name: o("WAWap").CUSTOM_STRING(Ee),
          }));
      if (!O.isResendingMsg) {
        var we = Re.notEncrypted,
          Ae = ce.filter(function (e) {
            return !(
              we != null &&
              we.some(function (t) {
                return t.equals(e);
              })
            );
          });
        await o("WAWebSendMsgCommonApi").updateIdentityRange(A, Ae);
      }
      await o("WAWebSignalProtocolStore")
        .getSignalProtocolStore()
        .flushBufferToDiskIfNotMemOnlyMode();
      var Fe =
          fe == null
            ? void 0
            : fe.get(
                o("WAWebWidToJid").widToUserJid(
                  o("WAWebWidFactory").asUserWidOrThrow(V),
                ),
              ),
        Oe =
          Fe != null
            ? o("WAWap").wap("sender_content_binding", null, Fe)
            : null,
        Be = f != null ? f : Re.botBody,
        We = Be == null ? be : null,
        qe =
          Be == null
            ? o("WAWebSendMsgBotStanza").getBotAgentEngagementType(!1, z, U)
            : null,
        Ue =
          (O.fanoutType === o("WAWebMsgFanoutTypes").FanoutType.GROUP_DIRECT &&
            O.isResendingMsg === !0) ||
          Re.hasCoexV2RepresentedTargets === !0
            ? null
            : o("WAWebSendMsgBotStanza").genBotStanzaNode(
                ue,
                We != null ? We : null,
                qe,
                le != null,
              ),
        Ve = !1,
        He = null;
      Be == null &&
        ((He = await o(
          "WAWebCoexV2SendContribution",
        ).buildCoexV2RelayContribution({
          botAttrs: ue,
          editType: ge,
          msg: U,
          msgProtobuf: $,
          relayPlan: Ce,
        })),
        He != null &&
          ((Ue = He.node),
          (Ve = He.shouldHaveIdentity),
          await He.seedReceipts()));
      var Ge = o("WAWebSendMsgMetaNode").genMetaNode({
          chatId: E,
          groupData: D,
          includeAttributes: {
            origin: he == null ? void 0 : he.lidOriginType,
            hashedAiThreadId: se,
            appendHostedSenderIntent:
              He != null || Re.hasCoexV2RepresentedTargets === !0,
            hasPairwisePayload:
              O.fanoutType === o("WAWebMsgFanoutTypes").FanoutType.GROUP_DIRECT,
            sessionScope: O.sessionScope,
          },
          msgProtobuf: $,
          msgRecord: A,
          scheduledMsgMetadata: B,
        }),
        ze = null;
      if (Re.shouldHaveIdentity || y || Ve) {
        var je = await o("WAWebAdvSignatureApi").getADVEncodedIdentity();
        ze = o("WAWap").wap("device-identity", null, je);
      }
      var Ke = await L({ isAgentOnly: ve, msg: U, msgProtobuf: $, option: O }),
        Qe = (p = await w(he)) != null ? p : await q(he, E),
        Xe;
      D != null &&
        (Xe =
          (D == null ? void 0 : D.isLidAddressingMode) === !0
            ? o("WAWebHandleMsgCommon").STANZA_MSG_ADDRESSING_MODE.lid
            : o("WAWebHandleMsgCommon").STANZA_MSG_ADDRESSING_MODE.pn);
      var Ye = o("WAWebSendMsgCtwaAttributionNode").getCtwaAttributionNode(he),
        Je = o("WAWap").wap(
          "message",
          {
            id: o("WAWap").CUSTOM_STRING(H.id),
            to: o("WAWebCommsWapMd").CHAT_JID(z),
            type:
              (_ = B == null ? void 0 : B.originalStanzaType) != null
                ? _
                : o("WAWebE2EProtoUtils").typeAttributeFromProtobuf($),
            peer_recipient_lid: Pe
              ? o("WAWebCommsWapMd").USER_JID(Pe)
              : o("WAWap").DROP_ATTR,
            peer_recipient_pn: Ne
              ? o("WAWebCommsWapMd").USER_JID(Ne)
              : o("WAWap").DROP_ATTR,
            peer_recipient_username:
              Me !== void 0
                ? o("WAWap").CUSTOM_STRING(
                    o("WAWebUsernameTypes").serializeUsername(Me),
                  )
                : o("WAWap").DROP_ATTR,
            edit: o("WAWebSendMsgCommonApi").editAttribute($, G),
            device_fanout:
              O.isResendingMsg === !0 || O.deviceFanout === !1 || ie
                ? "false"
                : o("WAWap").DROP_ATTR,
            recipient_pn: $e
              ? o("WAWebCommsWapMd").USER_JID($e)
              : o("WAWap").DROP_ATTR,
            addressing_mode:
              Xe != null ? o("WAWap").CUSTOM_STRING(Xe) : o("WAWap").DROP_ATTR,
          },
          Re.body,
          Be,
          Le,
          ze,
          Ie,
          Ge,
          Oe,
          Ue,
          Ke,
          Qe,
          Ye,
        );
      if (!z.isGroup() && !z.isStatus()) {
        var Ze;
        (Ze = x.sendReporter) == null || Ze.setOppositeHasUsername(Me != null);
      }
      P(x, Re, He, Ce);
      var et = o("WAWebCommsAckParser").toCoreAckTemplate({
        id: H.id,
        class: "message",
        from: U.to,
        participant: null,
      });
      return {
        stanza: Je,
        ackTemplate: et,
        deviceEncs: Re.deviceEncs,
        fanoutDevices: ce,
      };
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
