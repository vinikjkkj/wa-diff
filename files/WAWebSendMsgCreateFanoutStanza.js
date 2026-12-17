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
    async function C(e, t, n, r, a) {
      var i;
      if (!y(e, t)) return null;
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
    function b(e, t) {
      return e.length === 0 && t != null;
    }
    function v(e, t) {
      return e ? Promise.resolve(h) : k(t);
    }
    function S(e) {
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
    function R(e) {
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
    function L(e, t, n) {
      return {
        ciphertext: t,
        isPqSession: o("WAWebEncryptMsgProtobuf").isPqxdhCiphertext(t),
        participant: e,
        type: n,
      };
    }
    async function E(e, t) {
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
    async function k(t) {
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
        k =
          o("WAWebBotBaseGating").isBotEnabled() &&
          o("WAWebMsgGetters").getIsBotFeedbackMessage(f),
        x =
          o("WAWebBotBaseGating").isBotEnabled() &&
          o("WAWebSendMsgBotStanza").getIsBizBotFeedback(f, b),
        $ = (k && b.isBot()) || x,
        P = k && !b.isBot() && !x,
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
          U = await E(F, y),
          V = await o("WAWebEncryptMsgProtobuf").encryptMsgProtobuf(
            F,
            0,
            B,
            f,
            m,
            U,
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
          deviceEncs: u ? [L(F, H, G)] : [],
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
              k = await D({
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
                k = await o("WAWebHatchMetadataBotCopy").genHatchOutboundCopy({
                  msg: f,
                  innerMessage: k,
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
              T = await E(t, y),
              x = h,
              M = await o("WAWebEncryptMsgProtobuf").encryptMsgProtobuf(
                t,
                0,
                k,
                f,
                m,
                T,
                I,
                void 0,
                n,
                x == null
                  ? void 0
                  : function (e) {
                      return x(t, e);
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
              deviceEnc: u ? L(t, w, F) : null,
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
            if (q(r)) throw r;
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
        J = T(Y),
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
              isFeedback: k,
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
                    isBotFeedbackMessage: k,
                    isBotFeedbackMessageInAgentChat: $,
                    personaType: p != null ? p : null,
                  }),
            hasCoexV2RepresentedTargets: se != null,
            isBotDeviceDropped: I(b, d, Y),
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
    function I(e, t, n) {
      return (
        e.isBot() &&
        t.some(function (e, t) {
          return e.isBot() && n[t] == null;
        })
      );
    }
    function T(e) {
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
    async function D(e) {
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
    async function x(e) {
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
        y = h === void 0 ? !1 : h,
        L = e.aeaBaseline,
        E = e.chatId,
        k = e.collectDeviceEncs,
        I = k === void 0 ? !1 : k,
        T = e.deviceList,
        D = e.groupData,
        x = e.metricReporter,
        w = e.msgProtobuf,
        A = e.msgRecord,
        F = e.onRecipientEncrypted,
        O = e.option,
        q = e.scheduledMsgMetadata,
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
      try {
        var K, Q, X;
        (K = x.sendPerfReporter) == null || K.startPrekeysFetchStage();
        var Y = await o("WAWebManageE2ESessionsJob").ensureE2ESessions({
            aeaOptions:
              O.fanoutType === o("WAWebMsgFanoutTypes").FanoutType.CHAT
                ? {
                    isBeforeEnforcedSendDecision:
                      (L == null ? void 0 : L.isEnforced) === !0,
                    sendRecipient:
                      L != null
                        ? o("WAWebWidFactory").asUserWidOrThrow(z)
                        : void 0,
                    isMonitoredSend:
                      (n("cr:627") == null
                        ? void 0
                        : n("cr:627").isAeaSendMonitoringCandidate({
                            recipient: z,
                            fanoutDevices: T,
                            message: w,
                            isBotFeedbackMessage:
                              o("WAWebMsgGetters").getIsBotFeedbackMessage(U),
                          })) === !0,
                  }
                : void 0,
            identityChanged: !1,
            sessionScope:
              O.fanoutType === o("WAWebMsgFanoutTypes").FanoutType.CHAT &&
              (O.sessionScope == null ||
                O.sessionScope ===
                  o("WAWebSessionScope").SessionScope.DEFAULT) &&
              o("WAWebPQGatingUtils").isPq1on1MessageEnabled()
                ? o("WAWebSessionScope").SessionScope.PQ
                : (Q = O.sessionScope) != null
                  ? Q
                  : o("WAWebSessionScope").SessionScope.DEFAULT,
            wids: T,
          }),
          J = Y == null ? void 0 : Y.missedPrekeyCount;
        if (J != null) {
          var Z;
          (Z = x.sendPerfReporter) == null || Z.setFetchedPrekeyCount(J);
        }
        ((X = x.sendPerfReporter) == null || X.postPrekeysFetchStage(),
          o("WAWebPostPrekeysDepletionMetric").maybePostPrekeysDepletionMetric({
            count: Y == null ? void 0 : Y.depletedPrekeyCount,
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
        if (e instanceof o("WAWebHandleMsgError").AeaSendBlockedError)
          throw (
            L != null &&
              n("cr:627") != null &&
              (await n("cr:627").applyAeaFirstUseAfterFailedSetup({
                recipient: z,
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
      var ee = o("WAWebSendMsgBotStanza").getIsBizBotFeedback(U, E),
        te =
          (o("WAWebBotBaseGating").isBotEnabled() &&
            o("WAWebMsgGetters").getIsBotFeedbackMessage(U) &&
            E.isBot()) ||
          ee,
        ne = o("WAWebThreadMsgUtils").getMsgAiThread(U),
        re = await o(
          "WAWebMetaAiConversationThreadId",
        ).getMessageConversationThreadId(E, ne),
        oe = o("WAWebSendMsgBotStanza").getBotStanzaAttrs(
          U,
          ee,
          ne != null ? ne.key.id : null,
        ),
        ae = T;
      (L != null &&
        n("cr:627") != null &&
        ((ae = await n("cr:627").reconcileAeaBeforeEncryption({
          recipient: z,
          fanoutDevices: T,
          message: w,
          msgRecord: A,
          baseline: L,
        })),
        L.isEnforced && (await P(A, ae))),
        O.isResendingMsg &&
          (ae = await o(
            "WAWebSendMsgCommonApi",
          ).filterDeviceWithChangedIdentity(A, B(O, T))));
      var ie = await C(O, E, ae, A, w);
      if (ie != null && ie.excluded.length > 0) {
        O.isResendingMsg ||
          o("WAWebSendIdentityCutoff").failIfNoContactLeft(ie.excluded, ae);
        var le = new Set(ie.excluded.map(String));
        if (
          ((ae = ae.filter(function (e) {
            return !le.has(e.toString());
          })),
          ae.length === 0)
        )
          throw new (o("WAWebHandleMsgError").KeyChangedRecipientsError)();
      }
      var se = ae.map(function (e) {
        return { msgKey: H, receiverId: e };
      });
      (await o("WAWebApiMessageInfoStore").createOrMergeReceiptRecords(se),
        (t = x.sendPerfReporter) == null || t.startClientEncryptStage());
      var ue = await o("WAWebMsgRcatUtils").genContentBindingForMsg(
          U,
          N(V, ae),
        ),
        ce = o("WAWebMsgGetters").getWamEditType(U),
        de = o("WAWebChatCollection").ChatCollection.get(E),
        me = {
          chat: de,
          chatId: E,
          msgProtobuf: w,
          option: O,
          stanzaTo: z,
          isAeaE2eeSend:
            n("cr:627") == null ||
            (a = n("cr:627").getAeaDecidedSend(L)) == null
              ? void 0
              : a.isE2eeSend,
        },
        pe = await o("WAWebCoexV2RelayEligibility").getCoexV2RelaySendPlan(me),
        _e = await o(
          "WAWebSimpleSignalPNToFBIDMigration",
        ).genFbidBotPersonaType(z),
        fe = b(ae, g),
        ge = ie == null ? void 0 : ie.keys,
        he = await v(fe, {
          msg: U,
          stanzaTo: z,
          deviceList: ae,
          msgProtobuf: w,
          option: O,
          onRecipientEncrypted: F,
          contentBindingMap: ue,
          editType: ce,
          coexV2SimpleSignalPolicy: j,
          scheduledMsgMetadata: q,
          collectDeviceEncs: I,
          coexV2RelayPlan: pe,
          botStanzaAttrs: oe,
          fbidBotPersonaType: _e,
          identityPins: ge,
        });
      ((i = x.sendReporter) == null || i.setIsPq(he.isPq),
        (l = x.sendReporter) == null ||
          l.setIsBotDeviceDropped(he.isBotDeviceDropped),
        (s = x.sendPerfReporter) == null || s.setIsPq(he.isPq),
        (u = x.sendPerfReporter) == null || u.postClientEncryptStage());
      var ye = S({
          isAgentOnly: fe,
          msgProtobuf: w,
          option: O,
          scheduledMsgMetadata: q,
        }),
        Ce = o("WAWebE2EProtoUtils").getBizNativeFlowName(w),
        be = U.nativeFlowInteractiveMsg,
        ve,
        Se = o("WAWebContactCollection").ContactCollection.get(E),
        Re =
          (p = j == null ? void 0 : j.privacyMode) != null
            ? p
            : Se == null
              ? void 0
              : Se.privacyMode;
      if (Re != null) {
        var Le;
        ve = (Le = o("WAWap")).wap("biz", {
          host_storage: Le.INT(Re.hostStorage),
          actual_actors: Le.INT(Re.actualActors),
          privacy_mode_ts: Le.INT(Re.privacyModeTs),
          native_flow_name: Le.MAYBE_CUSTOM_STRING(Ce),
        });
      }
      var Ee, ke, Ie, Te;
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
          de != null,
          Se != null,
          E.isLid(),
          de == null ? void 0 : de.lidOriginType,
          (Se == null ? void 0 : Se.phoneNumber) != null,
        ),
        E.isLid() &&
          (((de == null ? void 0 : de.lidOriginType) == null ||
            (de == null ? void 0 : de.lidOriginType) ===
              o("WAWebUsernameTypes").LidOriginType.PNH_CTWA) &&
            (Se == null ? void 0 : Se.shareOwnPn) !== !0 &&
            (Se == null ? void 0 : Se.phoneNumber) != null &&
            (Ee = Se == null ? void 0 : Se.phoneNumber),
          o("WAWebUsernameGatingUtils").usernameDisplayedEnabled() &&
            (Se == null ? void 0 : Se.username) != null &&
            (Te = Se.username)),
        z.isLid()
          ? (de == null ? void 0 : de.lidOriginType) !==
              o("WAWebUsernameTypes").LidOriginType.PNH_CTWA &&
            (Ie = o("WAWebApiContact").getPhoneNumber(z))
          : z.isUser() &&
            de != null &&
            de.accountLid &&
            ((ke = de == null ? void 0 : de.accountLid),
            ke.isLid() ||
              o("WALogger")
                .ERROR(
                  m ||
                    (m = babelHelpers.taggedTemplateLiteralLoose([
                      "createFanoutMsgStanza: peerRecipientLid is not a LID: ",
                      "",
                    ])),
                  ke.toLogString(),
                )
                .sendLogs("peer-recipient-lid-not-lid-fanout")),
        ve == null && Ce != null && be === !0)
      ) {
        var Le;
        ve = (Le = o("WAWap")).wap(
          "biz",
          null,
          Le.wap(
            "interactive",
            { v: "1", type: Le.CUSTOM_STRING("native_flow") },
            Le.wap("native_flow", { name: Le.CUSTOM_STRING(Ce) }),
          ),
        );
      } else
        ve == null &&
          Ce != null &&
          (ve = o("WAWap").wap("biz", {
            native_flow_name: o("WAWap").CUSTOM_STRING(Ce),
          }));
      if (!O.isResendingMsg) {
        var De = he.notEncrypted,
          xe = ae.filter(function (e) {
            return !(
              De != null &&
              De.some(function (t) {
                return t.equals(e);
              })
            );
          });
        await o("WAWebSendMsgCommonApi").updateIdentityRange(A, xe);
      }
      await o("WAWebSignalProtocolStore")
        .getSignalProtocolStore()
        .flushBufferToDiskIfNotMemOnlyMode();
      var $e =
          ue == null
            ? void 0
            : ue.get(
                o("WAWebWidToJid").widToUserJid(
                  o("WAWebWidFactory").asUserWidOrThrow(V),
                ),
              ),
        Pe =
          $e != null
            ? o("WAWap").wap("sender_content_binding", null, $e)
            : null,
        Ne = g != null ? g : he.botBody,
        Me = Ne == null ? _e : null,
        we =
          Ne == null
            ? o("WAWebSendMsgBotStanza").getBotAgentEngagementType(!1, z, U)
            : null,
        Ae =
          (O.fanoutType === o("WAWebMsgFanoutTypes").FanoutType.GROUP_DIRECT &&
            O.isResendingMsg === !0) ||
          he.hasCoexV2RepresentedTargets === !0
            ? null
            : o("WAWebSendMsgBotStanza").genBotStanzaNode(
                oe,
                Me != null ? Me : null,
                we,
                ne != null,
              ),
        Fe = !1,
        Oe = null;
      Ne == null &&
        ((Oe = await o(
          "WAWebCoexV2SendContribution",
        ).buildCoexV2RelayContribution({
          botAttrs: oe,
          editType: ce,
          msg: U,
          msgProtobuf: w,
          relayPlan: pe,
        })),
        Oe != null &&
          ((Ae = Oe.node),
          (Fe = Oe.shouldHaveIdentity),
          await Oe.seedReceipts()));
      var Be = o("WAWebSendMsgMetaNode").genMetaNode({
          chatId: E,
          groupData: D,
          includeAttributes: {
            origin: de == null ? void 0 : de.lidOriginType,
            hashedAiThreadId: re,
            appendHostedSenderIntent:
              Oe != null || he.hasCoexV2RepresentedTargets === !0,
            hasPairwisePayload:
              O.fanoutType === o("WAWebMsgFanoutTypes").FanoutType.GROUP_DIRECT,
            sessionScope: O.sessionScope,
          },
          msgProtobuf: w,
          msgRecord: A,
          scheduledMsgMetadata: q,
        }),
        We = null;
      if (he.shouldHaveIdentity || y || Fe) {
        var qe = await o("WAWebAdvSignatureApi").getADVEncodedIdentity();
        We = o("WAWap").wap("device-identity", null, qe);
      }
      var Ue = await R({ isAgentOnly: fe, msg: U, msgProtobuf: w, option: O }),
        Ve = (_ = await M(de)) != null ? _ : await W(de, E),
        He;
      D != null &&
        (He =
          (D == null ? void 0 : D.isLidAddressingMode) === !0
            ? o("WAWebHandleMsgCommon").STANZA_MSG_ADDRESSING_MODE.lid
            : o("WAWebHandleMsgCommon").STANZA_MSG_ADDRESSING_MODE.pn);
      var Ge = o("WAWebSendMsgCtwaAttributionNode").getCtwaAttributionNode(de),
        ze = o("WAWap").wap(
          "message",
          {
            id: o("WAWap").CUSTOM_STRING(H.id),
            to: o("WAWebCommsWapMd").CHAT_JID(z),
            type:
              (f = q == null ? void 0 : q.originalStanzaType) != null
                ? f
                : o("WAWebE2EProtoUtils").typeAttributeFromProtobuf(w),
            peer_recipient_lid: ke
              ? o("WAWebCommsWapMd").USER_JID(ke)
              : o("WAWap").DROP_ATTR,
            peer_recipient_pn: Ie
              ? o("WAWebCommsWapMd").USER_JID(Ie)
              : o("WAWap").DROP_ATTR,
            peer_recipient_username:
              Te !== void 0
                ? o("WAWap").CUSTOM_STRING(
                    o("WAWebUsernameTypes").serializeUsername(Te),
                  )
                : o("WAWap").DROP_ATTR,
            edit: o("WAWebSendMsgCommonApi").editAttribute(w, G),
            device_fanout:
              O.isResendingMsg === !0 || O.deviceFanout === !1 || te
                ? "false"
                : o("WAWap").DROP_ATTR,
            recipient_pn: Ee
              ? o("WAWebCommsWapMd").USER_JID(Ee)
              : o("WAWap").DROP_ATTR,
            addressing_mode:
              He != null ? o("WAWap").CUSTOM_STRING(He) : o("WAWap").DROP_ATTR,
          },
          he.body,
          Ne,
          ye,
          We,
          ve,
          Be,
          Pe,
          Ae,
          Ue,
          Ve,
          Ge,
        );
      if (!z.isGroup() && !z.isStatus()) {
        var je;
        (je = x.sendReporter) == null || je.setOppositeHasUsername(Te != null);
      }
      $(x, he, Oe, pe);
      var Ke = o("WAWebCommsAckParser").toCoreAckTemplate({
        id: H.id,
        class: "message",
        from: U.to,
        participant: null,
      });
      return { stanza: ze, ackTemplate: Ke, deviceEncs: he.deviceEncs };
    }
    function $(e, t, n, r) {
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
    async function P(e, t) {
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
    function N(e, t) {
      var n = new Map();
      n.set(e.user, o("WAWebWidFactory").asUserWidOrThrow(e));
      for (var r of t)
        n.has(r.user) ||
          n.set(r.user, o("WAWebWidFactory").asUserWidOrThrow(r));
      return Array.from(n.values());
    }
    async function M(e) {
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
    var w = null,
      A = null,
      F = new Map(),
      O = 5;
    function B(e, t) {
      return e.fanoutType !== o("WAWebMsgFanoutTypes").FanoutType.GROUP_DIRECT
        ? t
        : t.filter(function (e) {
            return !e.isBot();
          });
    }
    async function W(e, t) {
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
        n === w && A != null
          ? (a = A)
          : ((a = o("WABase64").decodeB64(n)), (w = n), (A = a), F.clear());
        var i = r.toString(),
          l = F.get(i);
        if (l != null) return o("WAWap").wap("cstoken", null, l);
        var s = new Uint8Array(
          await o("WACryptoHmac").hmacSha256(a, new TextEncoder().encode(i)),
        );
        if (F.size >= O) {
          var u = F.keys().next().value;
          u != null && F.delete(u);
        }
        return (F.set(i, s), o("WAWap").wap("cstoken", null, s));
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
    function q(e) {
      return (
        e instanceof o("WAWebHandleMsgError").MessageValidationError ||
        e instanceof o("WAWebWasaHatchOutboundWrapper").WAWebWasaHatchWrapError
      );
    }
    ((l.classifyFanoutEncNodes = T),
      (l.genBotFanoutContent = D),
      (l.createFanoutMsgStanza = x),
      (l.genCsTokenBody = W));
  },
  98,
);
