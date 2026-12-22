__d(
  "WAWebSendGroupSkmsgJob",
  [
    "WALogger",
    "WATimeUtils",
    "WAWap",
    "WAWebABProps",
    "WAWebAck",
    "WAWebAdvSignatureApi",
    "WAWebApiMessageInfoStore",
    "WAWebApiParticipantStore",
    "WAWebBackendJobs.flow",
    "WAWebBackendJobsCommon",
    "WAWebBoolFunc",
    "WAWebBotBaseGating",
    "WAWebBotGroupGatingUtils",
    "WAWebBotTos",
    "WAWebBotUtils",
    "WAWebCommsAckParser",
    "WAWebCommsWapMd",
    "WAWebDeprecatedSendIqWorkerCompatible",
    "WAWebE2EProtoGenerator",
    "WAWebE2EProtoUtils",
    "WAWebEncryptMsgProtobuf",
    "WAWebGetGroupKeyDistributionMsg",
    "WAWebGroupAgentCopyCapabilities",
    "WAWebGroupAgentStanzaBotProduct",
    "WAWebGroupHandleAddressingModeMismatch",
    "WAWebGroupMuseSenderTimezone",
    "WAWebGroupQueryBridge",
    "WAWebHandleMsgCommon",
    "WAWebHandleMsgError",
    "WAWebInteractiveMessagesNativeFlowName",
    "WAWebManageE2ESessionsJob",
    "WAWebMsgGetters",
    "WAWebPhashUtils",
    "WAWebPostPrekeysDepletionMetric",
    "WAWebPostSenderKeyExpiredMetric",
    "WAWebReportingTokenUtils",
    "WAWebResendGroupMsg",
    "WAWebResolveGroupAgentParticipants",
    "WAWebSchemaMessage",
    "WAWebSendIdentityCutoff",
    "WAWebSendMsgBotStanza",
    "WAWebSendMsgCommonApi",
    "WAWebSendMsgMetaNode",
    "WAWebSendMsgTypes",
    "WAWebSenderKeyRotationGating",
    "WAWebSessionScope",
    "WAWebSignal",
    "WAWebSignalProtocolStore",
    "WAWebUserPrefsGeneral",
    "WAWebUserUtils",
    "WAWebWamEnumExpiryReason",
    "WAWebWamEnumMessageDistributionEnumType",
    "WAWebWamEnumMessageType",
    "WAWebWamEnumMismatchOriginType",
    "WAWebWamEnumPrekeysFetchContext",
    "WAWebWidFactory",
    "WAWebWidToJid",
    "cr:10198",
    "cr:10199",
    "err",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s, u, c, d, m, p, _, f, g, h;
    async function y(e) {
      var t,
        n,
        r,
        o = e.groupData,
        a = e.metricReporter,
        i = e.sessionScope,
        l = e.skDistribList;
      ((t = a.sendPerfReporter) == null || t.startPrekeysFetchStage(),
        (n = a.sendPerfReporter) == null || n.setFetchedPrekeyCount(0));
      var s = await C({ groupData: o, sessionScope: i, skDistribList: l });
      if (s != null) {
        var u;
        (u = a.sendPerfReporter) == null ||
          u.setFetchedPrekeyCount(s.missedPrekeyCount);
      }
      (r = a.sendPerfReporter) == null || r.postPrekeysFetchStage();
    }
    async function C(t) {
      var n = t.groupData,
        r = t.sessionScope,
        a = t.skDistribList;
      if (a.length === 0) return null;
      try {
        var i = await o("WAWebManageE2ESessionsJob").ensureE2ESessions({
          identityChanged: !1,
          sessionScope:
            r != null ? r : o("WAWebSessionScope").SessionScope.DEFAULT,
          wids: a,
        });
        return (
          o("WAWebPostPrekeysDepletionMetric").maybePostPrekeysDepletionMetric({
            count: i == null ? void 0 : i.depletedPrekeyCount,
            prekeysFetchReason: o("WAWebWamEnumPrekeysFetchContext")
              .PREKEYS_FETCH_CONTEXT.SEND_MESSAGE,
            messageType: o("WAWebWamEnumMessageType").MESSAGE_TYPE.GROUP,
            deviceSizeBucket: n.deviceSizeBucket,
          }),
          { missedPrekeyCount: i == null ? void 0 : i.missedPrekeyCount }
        );
      } catch (t) {
        return (
          o("WALogger")
            .ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "ensureE2ESessions: failed for ",
                  " devices: ",
                  "",
                ])),
              a.length,
              t,
            )
            .tags("messaging"),
          null
        );
      }
    }
    async function b(e, t, n, r, a, i, l, s, u, c, d, m) {
      var p,
        _,
        f,
        g,
        h =
          o("WAWebBotBaseGating").isBotEnabled() &&
          ((p = e.invokedBotWid) == null ? void 0 : p.isBot()) === !0,
        y =
          o("WAWebBotBaseGating").isBotEnabled() &&
          o("WAWebMsgGetters").getIsBotFeedbackMessage(e),
        C = o("WAWebMsgGetters").getIsRevokeForMsgFromOrDeliveredToBot(e),
        b = d.configuredGroupAgentParticipants,
        v = d.resolvedGroupAgentParticipants,
        S = M(e, i),
        R = e.invokedBotWid;
      (_ = l.sendPerfReporter) == null || _.startClientEncryptStage();
      var L = o("WAWebSendMsgCommonApi").encodeAndPad(a, {
          type: e.type,
          subtype: e.subtype,
        }),
        E =
          (c == null ? void 0 : c.kind) === "schedule"
            ? c.originalMediaType
            : o("WAWebBackendJobsCommon").mediaTypeFromProtobuf(a),
        k = await o("WAWebEncryptMsgProtobuf").encryptMsgSenderKey(e, t, L, i),
        I = k.ciphertext,
        T = k.senderKeyBytes,
        D,
        x = [];
      (n.length > 0 &&
        (D = await o("WAWebGetGroupKeyDistributionMsg").getKeyDistributionMsg(
          e,
          t,
          n,
          T,
          !1,
          void 0,
          u,
          !1,
          m,
          function (e) {
            x.push(e);
          },
        )),
        (f = l.sendPerfReporter) == null || f.postClientEncryptStage());
      var $ = null,
        P = !1;
      D && D.length > 0 && !y
        ? ($ = o("WAWap").wap(
            "participants",
            null,
            D.map(function (e) {
              var t = e.ciphertext,
                n = e.participant,
                r = e.type;
              r === o("WAWebBackendJobs.flow").CiphertextType.Pkmsg && (P = !0);
              var i =
                  s == null
                    ? void 0
                    : s.get(
                        o("WAWebWidToJid").widToUserJid(
                          o("WAWebWidFactory").asUserWidOrThrow(n),
                        ),
                      ),
                l =
                  i != null ? o("WAWap").wap("content_binding", null, i) : null;
              return o("WAWap").wap(
                "to",
                { jid: o("WAWebCommsWapMd").DEVICE_JID(n) },
                o("WAWap").wap(
                  "enc",
                  {
                    v: o("WAWap").CUSTOM_STRING(
                      o("WAWebBackendJobsCommon").CIPHERTEXT_VERSION.toString(),
                    ),
                    type: o("WAWap").CUSTOM_STRING(r),
                    "decrypt-fail": o(
                      "WAWebBackendJobsCommon",
                    ).encodeMaybeDecryptFail(
                      o("WAWebE2EProtoUtils").decryptFailAttributeFromProtobuf(
                        a,
                      ),
                    ),
                  },
                  t,
                ),
                l,
              );
            }),
          ))
        : s != null &&
          ($ = o("WAWap").wap(
            "participants",
            null,
            r.map(function (e) {
              var t =
                s == null
                  ? void 0
                  : s.get(
                      o("WAWebWidToJid").widToUserJid(
                        o("WAWebWidFactory").asUserWidOrThrow(e),
                      ),
                    );
              return t != null
                ? o("WAWap").wap(
                    "to",
                    { jid: o("WAWebCommsWapMd").DEVICE_JID(e) },
                    o("WAWap").wap("content_binding", null, t),
                  )
                : null;
            }),
          ));
      var N = y
          ? null
          : o("WAWap").wap(
              "enc",
              {
                v: o("WAWap").CUSTOM_STRING(
                  o("WAWebBackendJobsCommon").CIPHERTEXT_VERSION.toString(),
                ),
                type: o("WAWap").CUSTOM_STRING(
                  o("WAWebBackendJobs.flow").CiphertextType.Skmsg,
                ),
                mediatype: o("WAWebBackendJobsCommon").encodeMaybeMediaType(E),
                "decrypt-fail": o(
                  "WAWebBackendJobsCommon",
                ).encodeMaybeDecryptFail(
                  o("WAWebE2EProtoUtils").decryptFailAttributeFromProtobuf(a),
                ),
              },
              I,
            ),
        A = null,
        F =
          h &&
          R != null &&
          !o("WAWebBotUtils").isAnyMetaAiBot(R) &&
          (await o("WAWebResolveGroupAgentParticipants").isGroupAgentProfile(
            R,
          )),
        O = v.length > 0,
        B =
          !S &&
          (h ||
            y ||
            C ||
            (o("WAWebBotGroupGatingUtils").isOpenGroupBotSendEnabled() &&
              i.isOpenBotGroup === !0) ||
            O)
            ? await w({
                configuredGroupAgentParticipants: b,
                encMediaType: E,
                groupAgentParticipants: v,
                isAgentHistoryBundle: !1,
                isOpenBotGroupSend: (g = i.isOpenBotGroup) != null ? g : !1,
                isScheduledMessage:
                  (c == null ? void 0 : c.kind) === "schedule",
                msg: e,
                msgProtobuf: a,
                shouldGateInvokedBot: F,
              })
            : [null, !1],
        W = B[0],
        q = B[1];
      if (P || q) {
        var U = await o("WAWebAdvSignatureApi").getADVEncodedIdentity();
        A = o("WAWap").wap("device-identity", null, U);
      }
      return {
        keyDistributionMsg: $,
        skeyEncryptedGroupMsg: N,
        identityNode: A,
        botMsgNode: W,
        hasPairwisePayload: D != null && D.length > 0 && !y,
        notEncrypted: x,
      };
    }
    function v(e, t) {
      var n = t.data,
        a = o("WAWebE2EProtoUtils").getBizNativeFlowName(e),
        i = n.nativeFlowInteractiveMsg;
      if (
        a != null &&
        r("WAWebInteractiveMessagesNativeFlowName").cast(a) ===
          r("WAWebInteractiveMessagesNativeFlowName").PAYMENT_INFO &&
        i === !0
      ) {
        var l;
        return (l = o("WAWap")).wap(
          "biz",
          null,
          l.wap(
            "interactive",
            { v: "1", type: l.CUSTOM_STRING("native_flow") },
            l.wap("native_flow", { name: l.CUSTOM_STRING(a) }),
          ),
        );
      }
      return null;
    }
    async function S(e, t, a, i, l, _, f, g, h) {
      var C,
        S,
        E,
        M,
        w,
        A,
        F,
        O = e.data,
        B = O.id,
        W = O.to,
        q = e.data;
      o("WALogger")
        .LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "encryptAndSendSenderKeyMsg: sending ",
              "",
            ])),
          B,
        )
        .tags("messaging");
      var U = B.id,
        V = a.rotateKey,
        H = a.skDistribList,
        G = a.skList,
        z = ((C = i.groupAgentParticipants) != null ? C : []).map($),
        j = new Set(z.map(P)),
        K = x(H, j),
        Q = x(G, j);
      N(W, l);
      var X = o(
        "WAWebSenderKeyRotationGating",
      ).isSenderKeyIdentityChangeRotationEnabled();
      (S = l.sendPerfReporter) == null ||
        S.setSenderKeyDistributionCount(K.length);
      var Y = Q.concat(K),
        J = o("WAWebUserUtils").getMeDeviceLidOrThrow(),
        Z = await o("WAWebPhashUtils").phashV2(
          [].concat(Y, [J], z),
          o("WAWebBotGroupGatingUtils").isOpenGroupBotSendEnabled() &&
            i.isOpenBotGroup === !0,
          i.isTeeBotGroup === !0,
        ),
        ee = o("WAWebMsgGetters").getIsBotFeedbackMessage(q),
        te,
        ne = o("WAWebBoolFunc").returnFalse;
      if (X) {
        var re,
          oe = await T({
            groupData: i,
            metricReporter: l,
            msgRecord: e,
            participantList: Y,
            sessionScope: h,
            skDistribList: K,
            skList: Q,
          });
        ((te = oe.identityPins),
          (ne = oe.isExcluded),
          (K = oe.skDistribList),
          (Q = oe.skList));
        var ae = await D({
          groupData: i,
          identityPins: te,
          isExcluded: ne,
          me: J,
          msgRecord: e,
          participantList: Y,
          rotateKey: V,
          sessionScope: h,
          skDistribList: K,
          skList: Q,
          wid: W,
        });
        ((te = ae.identityPins),
          (ne = ae.isExcluded),
          (K = ae.skDistribList),
          (Q = ae.skList),
          (re = l.sendPerfReporter) == null ||
            re.setSenderKeyDistributionCount(K.length),
          await R(
            B,
            Y.filter(function (e) {
              return !ne(e);
            }),
          ),
          V && (await L(W, J)));
      } else
        (await R(B, Y),
          V && (await L(W, J)),
          await y({
            groupData: i,
            metricReporter: l,
            sessionScope: h,
            skDistribList: K,
          }));
      var ie =
          g != null
            ? g
            : await o(
                "WAWebResolveGroupAgentParticipants",
              ).resolveGroupAgentFanoutForGroupSend(i),
        le = await b(q, W, K, Q, t, i, l, _, h, f, ie, te),
        se = le.botMsgNode,
        ue = le.hasPairwisePayload,
        ce = le.identityNode,
        de = le.keyDistributionMsg,
        me = le.notEncrypted,
        pe = le.skeyEncryptedGroupMsg,
        _e = function (t) {
          return me.some(function (e) {
            return e.equals(t);
          });
        },
        fe = K.filter(function (e) {
          return !_e(e);
        });
      me.length > 0 &&
        (o("WALogger")
          .LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "encryptAndSendSenderKeyMsg: ",
                " pinned SKDM not encrypted",
              ])),
            me.length,
          )
          .tags("messaging"),
        await o("WAWebApiParticipantStore").rotateIfSenderKeyHolder(
          W,
          me,
          I(i),
        ),
        o("WAWebSendIdentityCutoff").failIfNoContactLeft(me, Q.concat(K)));
      var ge =
          _ == null
            ? void 0
            : _.get(
                o("WAWebWidToJid").widToUserJid(
                  o("WAWebWidFactory").asUserWidOrThrow(J),
                ),
              ),
        he =
          ge != null
            ? o("WAWap").wap("sender_content_binding", null, ge)
            : null,
        ye =
          i.isLidAddressingMode === !0
            ? o("WAWebHandleMsgCommon").STANZA_MSG_ADDRESSING_MODE.lid
            : o("WAWebHandleMsgCommon").STANZA_MSG_ADDRESSING_MODE.pn,
        Ce = await o("WAWebReportingTokenUtils").genReportingTokenBodyForStanza(
          q,
          t,
          B.toString(),
        ),
        be = o("WAWap").wap(
          "message",
          {
            id: o("WAWap").CUSTOM_STRING(U),
            to: o("WAWebCommsWapMd").CHAT_JID(W),
            phash: ee ? o("WAWap").DROP_ATTR : o("WAWap").CUSTOM_STRING(Z),
            type:
              (E = f == null ? void 0 : f.originalStanzaType) != null
                ? E
                : o("WAWebE2EProtoUtils").typeAttributeFromProtobuf(t),
            edit: o("WAWebSendMsgCommonApi").editAttribute(t, q.subtype),
            addressing_mode: o("WAWap").CUSTOM_STRING(ye),
          },
          de,
          pe,
          ce,
          v(t, e),
          o("WAWebSendMsgMetaNode").genMetaNode({
            chatId: W,
            groupData: i,
            includeAttributes: { hasPairwisePayload: ue, sessionScope: h },
            msgProtobuf: t,
            msgRecord: e,
            scheduledMsgMetadata: f,
          }),
          se,
          he,
          Ce,
        ),
        ve = Y.filter(function (e) {
          return !_e(e) && !ne(e);
        });
      (await o("WAWebSendMsgCommonApi").updateIdentityRange(e, ve),
        await o("WAWebSignalProtocolStore")
          .getSignalProtocolStore()
          .flushBufferToDiskIfNotMemOnlyMode(),
        fe.length > 0 &&
          (await (o(
            "WAWebSenderKeyRotationGating",
          ).isSenderKeyDistributionRecordEnabled()
            ? o("WAWebApiParticipantStore").recordSenderKeyDistribution(W, fe)
            : o("WAWebApiParticipantStore").forgetSenderKeyDistribution(W))),
        (M = l.sendPerfReporter) == null || M.postReadyToSendStage(),
        (w = l.sendPerfReporter) == null || w.startWrittenWireStage(),
        n("cr:10199") == null || n("cr:10199").printEncNode(t));
      var Se = await o(
        "WAWebDeprecatedSendIqWorkerCompatible",
      ).deprecatedSendStanzaAndReturnAck(
        be,
        o("WAWebCommsAckParser").toCoreAckTemplate({
          id: U,
          class: "message",
          from: W,
          participant: null,
        }),
      );
      if (de) {
        var Re;
        (Re = l.sendReporter) == null ||
          Re.setMessageDistributionType(
            o("WAWebWamEnumMessageDistributionEnumType")
              .MESSAGE_DISTRIBUTION_ENUM_TYPE.SENDER_KEY_DISTRIBUTION_MESSAGE,
          );
      }
      ((A = l.sendPerfReporter) == null || A.postWrittenWireStage(),
        (l.sendPerfReporter = null),
        (F = l.sendReporter) == null || F.postSuccess(),
        (l.sendReporter = null));
      var Le = o("WAWebSendMsgCommonApi").sendMsgAckSyncParser.parse(Se);
      if (Le.error)
        return (
          o("WALogger")
            .WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "encryptAndSendSenderKeyMsg: invalid ack from server for ",
                  "",
                ])),
              q.id,
            )
            .tags("messaging"),
          Promise.reject(
            r("err")(
              "[messaging] encryptAndSendSenderKeyMsg: Invalid ack from server",
            ),
          )
        );
      var Ee = Le.success.error;
      if (
        Ee != null &&
        (Ee ===
          o("WAWebHandleMsgError").MessageSentAckErrorCode
            .StaleGroupAddressingMode ||
          Ee ===
            o("WAWebHandleMsgError").MessageSentAckErrorCode.MessageNotAllowed)
      )
        return k(W, e, Ee);
      await o("WAWebApiParticipantStore").markHasSenderKey(W, fe);
      var ke = Le.success,
        Ie = ke.addressingMode,
        Te = ke.count,
        De = ke.phash;
      return (
        De != null && De !== Z
          ? (o("WALogger")
              .LOG(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "encryptAndSendSenderKeyMsg: phash mismatch ",
                    " server=",
                    "",
                  ])),
                q.id,
                De,
              )
              .tags("messaging"),
            o("WAWebResendGroupMsg")
              .resendPersistedGroupMsgWrapper({
                isDirect: !1,
                msgRecord: e,
                msgProtobuf: t,
                oldList: Y,
                ackTime: o("WATimeUtils").unixTime(),
                groupData: i,
                metricReporter: l,
                serverAddressingMode: Ie,
              })
              .catch(function (t) {
                (o("WALogger")
                  .WARN(
                    m ||
                      (m = babelHelpers.taggedTemplateLiteralLoose([
                        "resendGroupMsg: failed to resend group msg: ",
                        ", type: ",
                        "",
                      ])),
                    e.data.id.toString(),
                    e.data.type,
                  )
                  .tags("messaging"),
                  o("WALogger")
                    .ERROR(
                      p ||
                        (p = babelHelpers.taggedTemplateLiteralLoose([
                          "resendGroupMsg: failed to resend group msg: ",
                          "",
                        ])),
                      t,
                    )
                    .tags("messaging")
                    .sendLogs("message-resend-failed", { sampling: 0.01 }));
              }))
          : Ie != null &&
            Ie !== ye &&
            o(
              "WAWebGroupHandleAddressingModeMismatch",
            ).handleAddressingModeMismatch(W, {
              localAddressingMode: ye,
              serverAddressingMode: Ie,
              mismatchOrigin: o("WAWebWamEnumMismatchOriginType")
                .MISMATCH_ORIGIN_TYPE.ACK_OUTGOING_MESSAGE,
            }),
        Te != null &&
          o("WAWebSchemaMessage")
            .getMessageTable()
            .merge(String(B), { count: Te }),
        Le.success
      );
    }
    function R(e, t) {
      return o("WAWebApiMessageInfoStore").createOrMergeReceiptRecords(
        t.map(function (t) {
          return { msgKey: e, receiverId: t };
        }),
      );
    }
    function L(e, t) {
      return E(e, t);
    }
    async function E(e, t) {
      (await o("WAWebSignal").Session.deleteGroupSenderKeyInfo(e, t),
        o("WAWebABProps").getABPropConfigValue(
          "web_sender_key_rotation_fix_enabled",
        ) &&
          (await (o(
            "WAWebSenderKeyRotationGating",
          ).isSenderKeyDistributionRecordEnabled()
            ? o("WAWebApiParticipantStore").resetGroupSenderKeyRecords(e)
            : o("WAWebApiParticipantStore").consumeGroupRotateKey(e))));
    }
    async function k(e, t, n) {
      throw (
        o("WALogger")
          .LOG(
            _ ||
              (_ = babelHelpers.taggedTemplateLiteralLoose([
                "encryptAndSendSenderKeyMsg: ack with error code ",
                "",
              ])),
            n,
          )
          .tags("messaging"),
        Promise.resolve()
          .then(function () {
            return o("WAWebGroupQueryBridge").sendQueryGroup(e);
          })
          .catch(function (e) {
            o("WALogger")
              .WARN(
                f ||
                  (f = babelHelpers.taggedTemplateLiteralLoose([
                    "encryptAndSendSenderKeyMsg: sendQueryGroup failed ",
                    "",
                  ])),
                e,
              )
              .tags("messaging");
          }),
        t.type === o("WAWebSendMsgTypes").SendMessageRecordType.Message &&
          (await t.data.updateAck(o("WAWebAck").ACK.FAILED, !1)),
        n === o("WAWebHandleMsgError").MessageSentAckErrorCode.MessageNotAllowed
          ? new (o("WAWebHandleMsgError").MessageSentAckError)(n)
          : r("err")(
              "[messaging] encryptAndSendSenderKeyMsg: ack with error code " +
                n,
            )
      );
    }
    function I(e) {
      return (
        e.isCag === !0 &&
        (e.amIAdmin !== !0 ||
          !o(
            "WAWebSenderKeyRotationGating",
          ).isSenderKeyStaleHolderRotationEnabled())
      );
    }
    async function T(e) {
      var t,
        n = e.groupData,
        r = e.metricReporter,
        a = e.msgRecord,
        i = e.participantList,
        l = e.sessionScope,
        s = e.skDistribList,
        u = e.skList,
        c = s,
        d = u;
      await y({
        groupData: n,
        metricReporter: r,
        sessionScope: l,
        skDistribList: c,
      });
      var m = await o("WAWebSendIdentityCutoff").decideIdentityCutoff(
          c,
          !0,
          a,
          !1,
          i,
        ),
        p = new Set(
          ((t = m == null ? void 0 : m.excluded) != null ? t : []).map(String),
        ),
        _ = m == null ? void 0 : m.keys,
        f = function (t) {
          return p.has(String(t));
        };
      if (p.size > 0) {
        var g;
        (o("WAWebSendIdentityCutoff").failIfNoContactLeft(
          (g = m == null ? void 0 : m.excluded) != null ? g : [],
          i,
        ),
          (c = c.filter(function (e) {
            return !f(e);
          })),
          (d = d.filter(function (e) {
            return !f(e);
          })));
      }
      return { identityPins: _, isExcluded: f, skDistribList: c, skList: d };
    }
    async function D(e) {
      var t,
        n = e.groupData,
        r = e.identityPins,
        a = e.isExcluded,
        i = e.me,
        l = e.msgRecord,
        s = e.participantList,
        u = e.rotateKey,
        c = e.sessionScope,
        d = e.skDistribList,
        m = e.skList,
        p = e.wid,
        _ = { identityPins: r, isExcluded: a, skDistribList: d, skList: m },
        f = s.filter(a);
      if (f.length === 0) return _;
      if (n.isCag === !0)
        return (
          await o("WAWebApiParticipantStore").rotateIfSenderKeyHolder(
            p,
            f,
            I(n),
          ),
          _
        );
      var h = u
        ? null
        : await o("WAWebApiParticipantStore").getSenderKeyRotationNeed(p, f);
      if (h == null) return _;
      await C({ groupData: n, sessionScope: c, skDistribList: m });
      var y = await o("WAWebSendIdentityCutoff").decideIdentityCutoff(m, !0, l),
        b = new Map(r);
      y == null ||
        y.keys.forEach(function (e, t) {
          return b.set(t, e);
        });
      var v = new Set(
          ((t = y == null ? void 0 : y.excluded) != null ? t : []).map(String),
        ),
        S = function (t) {
          return a(t) || v.has(String(t));
        };
      return (
        o("WAWebSendIdentityCutoff").failIfNoContactLeft(s.filter(S), s),
        o("WALogger")
          .LOG(
            g ||
              (g = babelHelpers.taggedTemplateLiteralLoose([
                "encryptAndSendSenderKeyMsg: rotating, need ",
                "",
              ])),
            h,
          )
          .tags("messaging"),
        h === "held" &&
          o("WAWebPostSenderKeyExpiredMetric").postSenderKeyExpiredMetric({
            chatId: p.toString(),
            deviceCount: s.length,
            expiryReason: o("WAWebWamEnumExpiryReason").EXPIRY_REASON
              .IDENTITY_CHANGE,
          }),
        await L(p, i),
        {
          identityPins: b,
          isExcluded: S,
          skDistribList: [].concat(d, m).filter(function (e) {
            return !S(e);
          }),
          skList: [],
        }
      );
    }
    function x(e, t) {
      return t.size === 0
        ? e
        : e.filter(function (e) {
            return !t.has(P(e));
          });
    }
    function $(e) {
      return e.isUser() ? o("WAWebWidFactory").asUserWidOrThrow(e) : e;
    }
    function P(e) {
      return $(e).toString();
    }
    function N(e, t) {
      var n = o("WAWebUserPrefsGeneral").markUserSentMessageToChat(e);
      if (n) {
        var r, a;
        ((r = t.sendPerfReporter) == null || r.setMessageIsFirstUserMessage(!0),
          (a = t.sendReporter) == null || a.setMessageIsFirstUserMessage(!0));
      }
    }
    function M(e, t) {
      return t.isCag === !0
        ? !0
        : t.isAnnouncementGroup === !0 &&
            !(
              o("WAWebMsgGetters").getIsRevoke(e) &&
              o("WAWebBotGroupGatingUtils").isStandardBotProfileGroupEnabled()
            );
    }
    async function w(e) {
      var t = e.configuredGroupAgentParticipants,
        n = e.encMediaType,
        r = e.groupAgentParticipants,
        a = e.isAgentHistoryBundle,
        i = e.isOpenBotGroupSend,
        l = e.isScheduledMessage,
        s = e.msg,
        u = e.msgProtobuf,
        c = e.shouldGateInvokedBot,
        d = o("WAWebMsgGetters").getIsBotFeedbackMessage(s),
        m = o("WAWebMsgGetters").getIsRevokeForMsgFromOrDeliveredToBot(s),
        p = await o(
          "WAWebResolveGroupAgentParticipants",
        ).hasMuseNoticeGroupAgent(t),
        _ = W({
          configuredGroupAgentParticipants: t,
          groupAgentParticipants: r,
          isBotFeedbackMessage: d,
          isBotRespOrInvocationRevoke: m,
          isOpenBotGroupSend: i,
          msg: s,
          omitNonParticipantInvokedBot: p === !0,
          shouldGateInvokedBot: c,
        }),
        f = _[0];
      if (f == null) return [null, !1];
      var g = _.some(function (e) {
          return e.equals(o("WAWebBotUtils").META_BOT_FBID_WID);
        }),
        h = O(s, _, r),
        y = B(_, r, d, m),
        C = !g && !h && y,
        b = i && p;
      (await o("WAWebApiMessageInfoStore").createOrMergeReceiptRecords(
        _.map(function (e) {
          return { msgKey: s.id, receiverId: e };
        }),
      ),
        await o("WAWebManageE2ESessionsJob").ensureE2ESessions({
          identityChanged: !1,
          sessionScope: o("WAWebSessionScope").SessionScope.DEFAULT,
          wids: [f],
        }));
      var v = await o(
        "WAWebE2EProtoGenerator",
      ).updateBotInvokeMsgProtoCopyForCapi({
        message: u,
        messageSecret: s.messageSecret,
        botMessageSecret: s.botMessageSecret,
        groupHasMuseAgent: b,
        hasGroupAgentTarget: y,
        hasOpenBotTarget: g,
        isGroupAgentParticipantSend: C,
        isGroupMsg: !0,
        isOpenBotGroup:
          o("WAWebBotGroupGatingUtils").isOpenGroupBotSendEnabled() && i,
        mentionedJidList: C ? null : s.mentionedJidList,
      });
      ((v = await o("WAWebGroupMuseSenderTimezone").addGroupMuseSenderTimezone(
        v,
        _,
      )),
        f.isFbidBot() &&
          (v = o("WAWebE2EProtoGenerator").updateFbidBotProtobuf(v)),
        m &&
          f.isFbidBot() &&
          (v = o("WAWebE2EProtoGenerator").updateFbidBotInvokeProtobuf(v)),
        (v = await o(
          "WAWebGroupAgentCopyCapabilities",
        ).withGroupAgentCapabilities(v, _)));
      var S = await o("WAWebEncryptMsgProtobuf").encryptMsgProtobuf(
          f,
          0,
          v,
          s,
          0,
        ),
        R = S.ciphertext,
        L = S.type,
        E = null;
      (y || b) &&
        (E = l ? n : o("WAWebBackendJobsCommon").mediaTypeFromProtobuf(v));
      var k = o("WAWap").wap(
          "enc",
          {
            v: o("WAWap").CUSTOM_STRING(
              o("WAWebBackendJobsCommon").CIPHERTEXT_VERSION.toString(),
            ),
            type: o("WAWap").CUSTOM_STRING(L),
            mediatype: o("WAWebBackendJobsCommon").encodeMaybeMediaType(E),
          },
          R,
        ),
        I = await A(_, k),
        T = o("WAWap").wap(
          "bot",
          {
            type: d ? "feedback" : o("WAWap").DROP_ATTR,
            agent_engagement_type: F(i || C, a, s),
          },
          I,
        );
      return [T, L === o("WAWebBackendJobs.flow").CiphertextType.Pkmsg];
    }
    async function A(e, t) {
      var n = await o(
        "WAWebGroupAgentStanzaBotProduct",
      ).getGroupAgentBotProductAttrs(e);
      return e.length === 1
        ? [
            o("WAWap").wap(
              "to",
              { jid: o("WAWebCommsWapMd").DEVICE_JID(e[0]), bot_product: n[0] },
              t,
            ),
          ]
        : [].concat(
            e.map(function (e, t) {
              return o("WAWap").wap("to", {
                jid: o("WAWebCommsWapMd").DEVICE_JID(e),
                bot_product: n[t],
              });
            }),
            [t],
          );
    }
    function F(e, t, n) {
      if (t) return o("WAWap").DROP_ATTR;
      var r = o("WAWebSendMsgBotStanza").getBotAgentEngagementType(e, null, n);
      return r != null ? o("WAWap").CUSTOM_STRING(r) : o("WAWap").DROP_ATTR;
    }
    function O(e, t, n) {
      var r = H(e.invokedBotWid);
      return (
        r != null &&
        !r.equals(o("WAWebBotUtils").META_BOT_FBID_WID) &&
        t.some(function (e) {
          return e.equals(r);
        }) &&
        !n.some(function (e) {
          return e.equals(r);
        })
      );
    }
    function B(e, t, n, r) {
      return (
        !n &&
        !r &&
        e.some(function (e) {
          return t.some(function (t) {
            return t.equals(e);
          });
        })
      );
    }
    function W(e) {
      var t = e.configuredGroupAgentParticipants,
        n = e.groupAgentParticipants,
        r = e.isBotFeedbackMessage,
        a = e.isBotRespOrInvocationRevoke,
        i = e.isOpenBotGroupSend,
        l = e.msg,
        s = e.omitNonParticipantInvokedBot,
        u = e.shouldGateInvokedBot;
      if (r) {
        var c = U(l, r, a);
        return c == null ? [] : [c];
      }
      var d = new Map();
      if (a) {
        var m = U(l, r, a);
        return (
          m != null && d.set(m.toString(), m),
          n.forEach(function (e) {
            d.set(e.toString(), e);
          }),
          Array.from(d.values())
        );
      }
      var p = o("WAWebBotGroupGatingUtils").isOpenGroupBotSendEnabled() && i,
        _ = !p || q(l),
        f = p && _;
      f &&
        d.set(
          o("WAWebBotUtils").META_BOT_FBID_WID.toString(),
          o("WAWebBotUtils").META_BOT_FBID_WID,
        );
      var g = V({
        configuredGroupAgentParticipants: t,
        groupAgentParticipants: n,
        isOpenBotGroupSend: i,
        msg: l,
        omitNonParticipantInvokedBot: s,
        shouldGateInvokedBot: u,
      });
      return (
        g != null &&
          (n.some(function (e) {
            return e.equals(g);
          }) ||
            !p) &&
          d.set(g.toString(), g),
        n.forEach(function (e) {
          e.isBot() && d.set(e.toString(), e);
        }),
        _ || d.delete(o("WAWebBotUtils").META_BOT_FBID_WID.toString()),
        Array.from(d.values())
      );
    }
    function q(e) {
      return o("WAWebMsgGetters").getIsRevoke(e) ||
        o("WAWebBotTos").hasAcceptedMetaAiOpenGroupNotice()
        ? !0
        : (o("WAWebBotTos")
            .refreshMetaAiOpenGroupNotice()
            .catch(function (e) {
              o("WALogger")
                .WARN(
                  h ||
                    (h = babelHelpers.taggedTemplateLiteralLoose([
                      "getBotFanoutWids: Meta AI Open group notice refresh failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("meta-ai-open-group-notice-refresh-failed");
            }),
          !1);
    }
    function U(e, t, n) {
      if (t) {
        var r;
        return H((r = e.protocolMessageKey) == null ? void 0 : r.participant);
      }
      return n ? H(e.botRespOrInvocationRevokeBotWid) : null;
    }
    function V(e) {
      var t = e.configuredGroupAgentParticipants,
        n = e.groupAgentParticipants,
        r = e.isOpenBotGroupSend,
        a = e.msg,
        i = e.omitNonParticipantInvokedBot,
        l = e.shouldGateInvokedBot,
        s = H(a.invokedBotWid);
      return s == null
        ? null
        : n.some(function (e) {
              return e.equals(s);
            })
          ? s
          : l ||
              t.some(function (e) {
                return e.equals(s);
              }) ||
              (i && !(r && o("WAWebBotUtils").isWidOpenGroupMetaBotFbidWid(s)))
            ? null
            : s;
    }
    function H(e) {
      return e != null && e.isBot() ? e : null;
    }
    ((l.encryptAndSendSenderKeyMsg = S), (l.createBotFanoutNode = w));
  },
  98,
);
