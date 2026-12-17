__d(
  "WAWebSendMsgCreateDeviceStanza",
  [
    "invariant",
    "$InternalEnum",
    "WALogger",
    "WAWap",
    "WAWebAdvSignatureApi",
    "WAWebApiContact",
    "WAWebBackendJobs.flow",
    "WAWebBackendJobsCommon",
    "WAWebBotGroupGatingUtils",
    "WAWebBotUtils",
    "WAWebCommsWapMd",
    "WAWebDeviceSentMessageProtoUtils",
    "WAWebE2EProtoGenerator",
    "WAWebE2EProtoUtils",
    "WAWebEncryptMsgProtobuf",
    "WAWebGenerateBotGroupMetadata",
    "WAWebGroupAgentRetryFanout",
    "WAWebGroupAgentStanzaBotProduct",
    "WAWebGroupMsgSendUtils",
    "WAWebHandleMsgCommon",
    "WAWebICDCMetaApi",
    "WAWebLidMigrationUtils",
    "WAWebManageE2ESessionsJob",
    "WAWebMessagingGatingUtils",
    "WAWebMsgType",
    "WAWebPQSessionScope",
    "WAWebRemoveQuotedAttachmentMediaFields",
    "WAWebReportingTokenUtils",
    "WAWebResolveGroupAgentParticipants",
    "WAWebSendMsgCommonApi",
    "WAWebSendMsgMetaNode",
    "WAWebSessionScope",
    "WAWebSignalProtocolStore",
    "WAWebUserUtils",
    "WAWebUsernameGatingUtils",
    "WAWebUsernameTypes",
    "WAWebWasaHatchOutboundWrapper",
    "WAWebWidFactory",
    "err",
  ],
  function (t, n, r, o, a, i, l, s) {
    var e,
      u = n("$InternalEnum").Mirrored(["Retry", "AppStateSync"]),
      c = n("$InternalEnum")({ OnDemand: 1 });
    async function d(e, t, n, r) {
      var a = n.option,
        i = n.recipient,
        l = n.to,
        c = t;
      return (
        await o("WAWebManageE2ESessionsJob").ensureE2ESessions({
          identityChanged: !1,
          sessionScope: o("WAWebSessionScope").SessionScope.DEFAULT,
          wids: [l],
        }),
        o("WAWebUserUtils").isMeAccount(l) && a.type !== u.AppStateSync
          ? (i != null || s(0, 56363),
            (c = o("WAWebDeviceSentMessageProtoUtils").wrapDeviceSentMessage(
              t,
              i,
            )),
            await o("WAWebICDCMetaApi").populateICDCMeta(
              o("WAWebWidFactory").asUserWidOrThrow(i),
              c,
            ))
          : await o("WAWebICDCMetaApi").populateICDCMeta(
              o("WAWebWidFactory").asUserWidOrThrow(l),
              c,
            ),
        p({
          msgProtobuf: c,
          msgRecord: e,
          origin: r,
          params: babelHelpers.extends({ type: "user" }, n),
        })
      );
    }
    async function m(e) {
      var t,
        n = e.msgProtobuf,
        a = e.msgRecord,
        i = e.params,
        l = i.option,
        s = i.participant,
        c = i.sessionScope,
        d = i.to;
      if (
        (i.expectedIdentityKey == null &&
          (await o("WAWebManageE2ESessionsJob").ensureE2ESessions({
            identityChanged: !1,
            sessionScope:
              c != null ? c : o("WAWebSessionScope").SessionScope.DEFAULT,
            wids: [s],
          })),
        l.type === u.AppStateSync)
      )
        return Promise.reject(
          r("err")(
            "[messaging] createGroupDeviceMsgStanza: not expect for App State Sync message",
          ),
        );
      var m = a.data.id.remote;
      if (!m.isGroup())
        return Promise.reject(
          r("err")(
            "[messaging] createGroupDeviceMsgStanza: function called for non group WID",
          ),
        );
      var _ = await o("WAWebGroupMsgSendUtils").getParticipantRecord(
          m.toString(),
        ),
        f = await o("WAWebGroupMsgSendUtils").getGroupData(m.toString(), _, a),
        g = (t = f.groupAgentParticipants) != null ? t : [],
        h = g;
      if (l.type === u.Retry && s.isBot()) {
        var y = await o(
          "WAWebResolveGroupAgentParticipants",
        ).resolveGroupAgentFanoutForGroupSend(f);
        if (
          ((h = y.resolvedGroupAgentParticipants),
          g.some(function (e) {
            return e.equals(s);
          }) &&
            !h.some(function (e) {
              return e.equals(s);
            }))
        )
          return Promise.reject(
            r("err")(
              "[messaging] createGroupDeviceMsgStanza: retry requested for an ineligible group agent",
            ),
          );
      }
      var C =
          l.type === u.Retry
            ? o(
                "WAWebGroupAgentRetryFanout",
              ).getRetryGroupAgentPolicyParticipants(a, h)
            : h,
        b =
          s.equals(o("WAWebBotUtils").META_BOT_FBID_WID) &&
          (await o(
            "WAWebResolveGroupAgentParticipants",
          ).hasMuseNoticeGroupAgent(g)),
        v = babelHelpers.extends({}, f, { groupAgentParticipants: h }),
        S = o("WAWebGenerateBotGroupMetadata").addGroupAgentBotMetadata(
          o(
            "WAWebRemoveQuotedAttachmentMediaFields",
          ).isGroupWithAgentParticipant(f)
            ? o(
                "WAWebRemoveQuotedAttachmentMediaFields",
              ).removeQuotedAttachmentMediaFields(n)
            : n,
          C,
        ),
        R = o("WAWebUserUtils").isMeAccount(s)
          ? o("WAWebDeviceSentMessageProtoUtils").wrapDeviceSentMessage(S, d)
          : S;
      return (
        await o("WAWebICDCMetaApi").populateICDCMeta(
          o("WAWebWidFactory").asUserWidOrThrow(s),
          R,
        ),
        p({
          msgProtobuf: R,
          msgRecord: a,
          params: babelHelpers.extends(
            {
              type: "group",
              groupData: v,
              groupAgentPolicyParticipants: C,
              groupHasMuseAgent: b,
            },
            i,
          ),
        })
      );
    }
    async function p(t) {
      var n,
        a,
        i,
        l,
        c,
        d,
        m,
        p,
        f,
        g,
        h,
        y = t.msgProtobuf,
        C = t.msgRecord,
        b = t.origin,
        v = t.params,
        S = C.data,
        R = v.botMessageSecret,
        L = v.isLidBot,
        E = v.option,
        k = v.to,
        I,
        T;
      v.type === "user" ? (I = v.recipient) : (T = v.participant);
      var D = T || k,
        x = (n = E.retryCount) != null ? n : 0,
        $ = o("WAWebBackendJobsCommon").mediaTypeFromProtobuf(y),
        P = S.id,
        N = o("WAWebBackendJobsCommon").getMetricEditTypeFromMsg(y, S),
        M = !1;
      if (x > 0) {
        var w;
        ((w = C.data) == null
          ? void 0
          : w.senderOrRecipientAccountTypeHosted) === !0 && (M = !0);
      }
      var A = k.isBot() && I != null && !I.isBot(),
        F = !!(((a = T) != null && a.isBot()) || A),
        O =
          v.type === "group" &&
          ((i = T) == null ? void 0 : i.isBot()) === !0 &&
          ((l = v.groupData.groupAgentParticipants) == null
            ? void 0
            : l.some(function (e) {
                return e.equals(T);
              })) === !0,
        B =
          v.type === "group"
            ? (c =
                (d = v.groupAgentPolicyParticipants) != null
                  ? d
                  : v.groupData.groupAgentParticipants) != null
              ? c
              : []
            : [],
        W =
          ((m = T) == null ? void 0 : m.isBot()) === !0 &&
          B.some(function (e) {
            return e.equals(T);
          }),
        q =
          v.type === "group" &&
          T != null &&
          T.equals(o("WAWebBotUtils").META_BOT_FBID_WID),
        U = W || (q && B.length > 0),
        V = !1;
      if (
        (p = T) != null &&
        p.isBot() &&
        o("WAWebBotGroupGatingUtils").isOpenGroupBotSendEnabled()
      ) {
        var H = C.data.id.remote,
          G = await o("WAWebGroupMsgSendUtils").getGroupData(
            H.toString(),
            void 0,
          );
        V = G.isOpenBotGroup === !0;
      }
      var z =
          D.isHosted() &&
          o("WAWebMessagingGatingUtils").isSimpleSignalEnabled(),
        j = O || (F && R != null),
        K = j
          ? await o(
              "WAWebE2EProtoGenerator",
            ).updateBotInvokeMsgProtoCopyForCapi({
              message: y,
              messageSecret: S.messageSecret,
              botMessageSecret: R,
              groupHasMuseAgent:
                v.type === "group" && v.groupHasMuseAgent === !0,
              hasGroupAgentTarget: U,
              hasOpenBotTarget: q,
              isGroupAgentParticipantSend: W,
              isGroupMsg: v.type === "group",
              isOpenBotGroup: V,
              mentionedJidList: U && !q ? null : S.mentionedJidList,
            })
          : y,
        Q =
          W && ((f = T) == null ? void 0 : f.isFbidBot()) === !0
            ? o("WAWebE2EProtoGenerator").updateFbidBotProtobuf(K)
            : K,
        X =
          v.type === "user" &&
          E.type === u.Retry &&
          !F &&
          !o("WAWebUserUtils").isMeAccount(k),
        Y =
          v.type === "group"
            ? v.sessionScope
            : await o("WAWebPQSessionScope").resolvePqSendScope(D, X),
        J = o("WAWebWasaHatchOutboundWrapper").shouldWrapHatchOutbound(
          S.id.remote,
          D,
          S.subtype,
        )
          ? await o("WAWebWasaHatchOutboundWrapper").wrapHatchOutboundMessage({
              currentStanzaId: S.id.id,
              innerMessage: Q,
            })
          : Q,
        Z = await o("WAWebEncryptMsgProtobuf").encryptMsgProtobuf(
          D,
          x,
          J,
          S,
          N,
          Y,
          z,
          void 0,
          (g =
            (h = v.expectedIdentityKey) == null ? void 0 : h.slice().buffer) !=
            null
            ? g
            : v.type === "group"
              ? v.identityKey
              : void 0,
        ),
        ee = Z.ciphertext,
        te = Z.type;
      if (
        (v.requirePreKey === !0 || (v.expectedIdentityKey != null && x >= 3)) &&
        te !== o("WAWebBackendJobs.flow").CiphertextType.Pkmsg
      )
        throw r("err")("[messaging] pairwise retry requires a prekey message");
      var ne = null;
      if (te === o("WAWebBackendJobs.flow").CiphertextType.Pkmsg) {
        var re = await o("WAWebAdvSignatureApi").getADVEncodedIdentity();
        ne = o("WAWap").wap("device-identity", null, re);
      }
      (E.type !== u.Retry &&
        (await o("WAWebSendMsgCommonApi").updateIdentityRange(C, [D])),
        await o("WAWebSignalProtocolStore")
          .getSignalProtocolStore()
          .flushBufferToDiskIfNotMemOnlyMode());
      var oe;
      E.pushPriority != null
        ? (oe = o("WAWap").CUSTOM_STRING(E.pushPriority))
        : (oe = E.type === u.AppStateSync ? "high" : o("WAWap").DROP_ATTR);
      var ae = null;
      v.type === "group" &&
        (ae =
          v.groupData.isLidAddressingMode === !0
            ? o("WAWebHandleMsgCommon").STANZA_MSG_ADDRESSING_MODE.lid
            : o("WAWebHandleMsgCommon").STANZA_MSG_ADDRESSING_MODE.pn);
      var ie = o("WAWebSendMsgMetaNode").genMetaNode({
          chatId: k,
          groupData: v.type === "group" ? v.groupData : void 0,
          includeAttributes: {
            appendHostedSenderIntent: M,
            hasPairwisePayload: v.type === "group",
            isCategoryPeerMessage: E.type === u.AppStateSync,
            origin: b,
            sessionScope: v.type === "group" ? Y : void 0,
          },
          msgProtobuf: y,
          msgRecord: C,
        }),
        le = I && A ? I : k,
        se = o("WAWap").wap(
          "enc",
          {
            v: o("WAWap").CUSTOM_STRING(
              o("WAWebBackendJobsCommon").CIPHERTEXT_VERSION.toString(),
            ),
            type: o("WAWap").CUSTOM_STRING(te),
            session_type: o("WAWebEncryptMsgProtobuf").isPqxdhCiphertext(ee)
              ? o("WAWap").CUSTOM_STRING("pq")
              : o("WAWap").DROP_ATTR,
            state:
              z && te === o("WAWebBackendJobs.flow").CiphertextType.Pkmsg
                ? o("WAWap").CUSTOM_STRING("false")
                : o("WAWap").DROP_ATTR,
            count: x === 0 ? o("WAWap").DROP_ATTR : o("WAWap").INT(x),
            mediatype: o("WAWebBackendJobsCommon").encodeMaybeMediaType($),
            "decrypt-fail": o("WAWebBackendJobsCommon").encodeMaybeDecryptFail(
              o("WAWebE2EProtoUtils").decryptFailAttributeFromProtobuf(y),
            ),
          },
          ee,
        );
      if (F) {
        var ue = k.isBot() ? k : T;
        ((ue != null && ue.isBot()) || s(0, 75934),
          (se = await _(ue, se, L, v.type === "group")));
      }
      var ce =
          !o("WAWebUserUtils").isMeAccount(k) &&
          C.data.kind !== o("WAWebMsgType").MsgKind.PeerMessage
            ? await o(
                "WAWebReportingTokenUtils",
              ).genReportingTokenBodyForStanza(
                C.data,
                y,
                P.toString(),
                E.type === u.Retry ? "retry" : "send",
                x,
              )
            : null,
        de,
        me,
        pe;
      if (o("WAWebUserUtils").isMeAccount(le) && I != null && I.isRegularUser())
        if (I.isLid()) {
          if (
            ((de = o("WAWebApiContact").getPhoneNumber(I)),
            o("WAWebUsernameGatingUtils").usernameDisplayedEnabled())
          ) {
            var _e = await o("WAWebApiContact").getContactRecord(I);
            (_e == null ? void 0 : _e.username) != null && (pe = _e.username);
          }
        } else {
          var fe;
          ((me =
            (fe = v.peerRecipientLid) != null
              ? fe
              : o("WAWebLidMigrationUtils").toLid(I)),
            me != null &&
              !me.isLid() &&
              o("WALogger")
                .ERROR(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "createDeviceMsgStanza: peerRecipientLid is not a LID: ",
                      "",
                    ])),
                  me.toLogString(),
                )
                .sendLogs("peer-recipient-lid-not-lid-device"));
        }
      return o("WAWap").wap(
        "message",
        {
          id: o("WAWap").CUSTOM_STRING(P.id),
          to: o("WAWebCommsWapMd").JID(le),
          participant:
            T && !F ? o("WAWebCommsWapMd").DEVICE_JID(T) : o("WAWap").DROP_ATTR,
          recipient:
            I && !F ? o("WAWebCommsWapMd").USER_JID(I) : o("WAWap").DROP_ATTR,
          type: o("WAWebE2EProtoUtils").typeAttributeFromProtobuf(y),
          peer_recipient_pn: de
            ? o("WAWebCommsWapMd").USER_JID(de)
            : o("WAWap").DROP_ATTR,
          peer_recipient_lid: me
            ? o("WAWebCommsWapMd").USER_JID(me)
            : o("WAWap").DROP_ATTR,
          peer_recipient_username:
            pe !== void 0
              ? o("WAWap").CUSTOM_STRING(
                  o("WAWebUsernameTypes").serializeUsername(pe),
                )
              : o("WAWap").DROP_ATTR,
          edit: o("WAWebSendMsgCommonApi").editAttribute(y, S.subtype),
          category: E.type === u.AppStateSync ? "peer" : o("WAWap").DROP_ATTR,
          push_priority: oe,
          privacy_sensitive:
            E.privacySensitive != null
              ? o("WAWap").CUSTOM_STRING(
                  E.privacySensitive.valueOf().toString(),
                )
              : o("WAWap").DROP_ATTR,
          addressing_mode:
            ae != null ? o("WAWap").CUSTOM_STRING(ae) : o("WAWap").DROP_ATTR,
        },
        se,
        ne,
        ie,
        ce,
      );
    }
    async function _(e, t, n, r) {
      var a = r
          ? await o(
              "WAWebGroupAgentStanzaBotProduct",
            ).getGroupAgentBotProductAttrs([e])
          : [o("WAWap").DROP_ATTR],
        i = a[0];
      return o("WAWap").wap(
        "bot",
        { is_lid: n === !0 ? "true" : o("WAWap").DROP_ATTR },
        o("WAWap").wap(
          "to",
          { jid: o("WAWebCommsWapMd").DEVICE_JID(e), bot_product: i },
          t,
        ),
      );
    }
    ((l.MsgType = u),
      (l.PrivacySensitiveType = c),
      (l.createUserDeviceMsgStanza = d),
      (l.createGroupDeviceMsgStanza = m));
  },
  98,
);
