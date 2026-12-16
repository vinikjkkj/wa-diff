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
        (await o("WAWebManageE2ESessionsJob").ensureE2ESessions({
          identityChanged: !1,
          sessionScope:
            c != null ? c : o("WAWebSessionScope").SessionScope.DEFAULT,
          wids: [s],
        }),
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
        r,
        a,
        i,
        l,
        c,
        d,
        m,
        p,
        f = t.msgProtobuf,
        g = t.msgRecord,
        h = t.origin,
        y = t.params,
        C = g.data,
        b = y.botMessageSecret,
        v = y.isLidBot,
        S = y.option,
        R = y.to,
        L,
        E;
      y.type === "user" ? (L = y.recipient) : (E = y.participant);
      var k = E || R,
        I = (n = S.retryCount) != null ? n : 0,
        T = o("WAWebBackendJobsCommon").mediaTypeFromProtobuf(f),
        D = C.id,
        x = o("WAWebBackendJobsCommon").getMetricEditTypeFromMsg(f, C),
        $ = !1;
      if (I > 0) {
        var P;
        ((P = g.data) == null
          ? void 0
          : P.senderOrRecipientAccountTypeHosted) === !0 && ($ = !0);
      }
      var N = R.isBot() && L != null && !L.isBot(),
        M = !!(((r = E) != null && r.isBot()) || N),
        w =
          y.type === "group" &&
          ((a = E) == null ? void 0 : a.isBot()) === !0 &&
          ((i = y.groupData.groupAgentParticipants) == null
            ? void 0
            : i.some(function (e) {
                return e.equals(E);
              })) === !0,
        A =
          y.type === "group"
            ? (l =
                (c = y.groupAgentPolicyParticipants) != null
                  ? c
                  : y.groupData.groupAgentParticipants) != null
              ? l
              : []
            : [],
        F =
          ((d = E) == null ? void 0 : d.isBot()) === !0 &&
          A.some(function (e) {
            return e.equals(E);
          }),
        O =
          y.type === "group" &&
          E != null &&
          E.equals(o("WAWebBotUtils").META_BOT_FBID_WID),
        B = F || (O && A.length > 0),
        W = !1;
      if (
        (m = E) != null &&
        m.isBot() &&
        o("WAWebBotGroupGatingUtils").isOpenGroupBotSendEnabled()
      ) {
        var q = g.data.id.remote,
          U = await o("WAWebGroupMsgSendUtils").getGroupData(
            q.toString(),
            void 0,
          );
        W = U.isOpenBotGroup === !0;
      }
      var V =
          k.isHosted() &&
          o("WAWebMessagingGatingUtils").isSimpleSignalEnabled(),
        H = w || (M && b != null),
        G = H
          ? await o(
              "WAWebE2EProtoGenerator",
            ).updateBotInvokeMsgProtoCopyForCapi({
              message: f,
              messageSecret: C.messageSecret,
              botMessageSecret: b,
              groupHasMuseAgent:
                y.type === "group" && y.groupHasMuseAgent === !0,
              hasGroupAgentTarget: B,
              hasOpenBotTarget: O,
              isGroupAgentParticipantSend: F,
              isGroupMsg: y.type === "group",
              isOpenBotGroup: W,
              mentionedJidList: B && !O ? null : C.mentionedJidList,
            })
          : f,
        z =
          F && ((p = E) == null ? void 0 : p.isFbidBot()) === !0
            ? o("WAWebE2EProtoGenerator").updateFbidBotProtobuf(G)
            : G,
        j =
          y.type === "user" &&
          S.type === u.Retry &&
          !M &&
          !o("WAWebUserUtils").isMeAccount(R),
        K =
          y.type === "group"
            ? y.sessionScope
            : await o("WAWebPQSessionScope").resolvePqSendScope(k, j),
        Q = o("WAWebWasaHatchOutboundWrapper").shouldWrapHatchOutbound(
          C.id.remote,
          k,
          C.subtype,
        )
          ? await o("WAWebWasaHatchOutboundWrapper").wrapHatchOutboundMessage({
              currentStanzaId: C.id.id,
              innerMessage: z,
            })
          : z,
        X = await o("WAWebEncryptMsgProtobuf").encryptMsgProtobuf(
          k,
          I,
          Q,
          C,
          x,
          K,
          V,
          void 0,
          y.type === "group" ? y.identityKey : void 0,
        ),
        Y = X.ciphertext,
        J = X.type,
        Z = null;
      if (J === o("WAWebBackendJobs.flow").CiphertextType.Pkmsg) {
        var ee = await o("WAWebAdvSignatureApi").getADVEncodedIdentity();
        Z = o("WAWap").wap("device-identity", null, ee);
      }
      (S.type !== u.Retry &&
        (await o("WAWebSendMsgCommonApi").updateIdentityRange(g, [k])),
        await o("WAWebSignalProtocolStore")
          .getSignalProtocolStore()
          .flushBufferToDiskIfNotMemOnlyMode());
      var te;
      S.pushPriority != null
        ? (te = o("WAWap").CUSTOM_STRING(S.pushPriority))
        : (te = S.type === u.AppStateSync ? "high" : o("WAWap").DROP_ATTR);
      var ne = null;
      y.type === "group" &&
        (ne =
          y.groupData.isLidAddressingMode === !0
            ? o("WAWebHandleMsgCommon").STANZA_MSG_ADDRESSING_MODE.lid
            : o("WAWebHandleMsgCommon").STANZA_MSG_ADDRESSING_MODE.pn);
      var re = o("WAWebSendMsgMetaNode").genMetaNode({
          chatId: R,
          groupData: y.type === "group" ? y.groupData : void 0,
          includeAttributes: {
            appendHostedSenderIntent: $,
            hasPairwisePayload: y.type === "group",
            isCategoryPeerMessage: S.type === u.AppStateSync,
            origin: h,
            sessionScope: y.type === "group" ? K : void 0,
          },
          msgProtobuf: f,
          msgRecord: g,
        }),
        oe = L && N ? L : R,
        ae = o("WAWap").wap(
          "enc",
          {
            v: o("WAWap").CUSTOM_STRING(
              o("WAWebBackendJobsCommon").CIPHERTEXT_VERSION.toString(),
            ),
            type: o("WAWap").CUSTOM_STRING(J),
            session_type: o("WAWebEncryptMsgProtobuf").isPqxdhCiphertext(Y)
              ? o("WAWap").CUSTOM_STRING("pq")
              : o("WAWap").DROP_ATTR,
            state:
              V && J === o("WAWebBackendJobs.flow").CiphertextType.Pkmsg
                ? o("WAWap").CUSTOM_STRING("false")
                : o("WAWap").DROP_ATTR,
            count: I === 0 ? o("WAWap").DROP_ATTR : o("WAWap").INT(I),
            mediatype: o("WAWebBackendJobsCommon").encodeMaybeMediaType(T),
            "decrypt-fail": o("WAWebBackendJobsCommon").encodeMaybeDecryptFail(
              o("WAWebE2EProtoUtils").decryptFailAttributeFromProtobuf(f),
            ),
          },
          Y,
        );
      if (M) {
        var ie = R.isBot() ? R : E;
        ((ie != null && ie.isBot()) || s(0, 75934),
          (ae = await _(ie, ae, v, y.type === "group")));
      }
      var le =
          !o("WAWebUserUtils").isMeAccount(R) &&
          g.data.kind !== o("WAWebMsgType").MsgKind.PeerMessage
            ? await o(
                "WAWebReportingTokenUtils",
              ).genReportingTokenBodyForStanza(
                g.data,
                f,
                D.toString(),
                S.type === u.Retry ? "retry" : "send",
                I,
              )
            : null,
        se,
        ue,
        ce;
      if (o("WAWebUserUtils").isMeAccount(oe) && L != null && L.isRegularUser())
        if (L.isLid()) {
          if (
            ((se = o("WAWebApiContact").getPhoneNumber(L)),
            o("WAWebUsernameGatingUtils").usernameDisplayedEnabled())
          ) {
            var de = await o("WAWebApiContact").getContactRecord(L);
            (de == null ? void 0 : de.username) != null && (ce = de.username);
          }
        } else {
          var me;
          ((ue =
            (me = y.peerRecipientLid) != null
              ? me
              : o("WAWebLidMigrationUtils").toLid(L)),
            ue != null &&
              !ue.isLid() &&
              o("WALogger")
                .ERROR(
                  e ||
                    (e = babelHelpers.taggedTemplateLiteralLoose([
                      "createDeviceMsgStanza: peerRecipientLid is not a LID: ",
                      "",
                    ])),
                  ue.toLogString(),
                )
                .sendLogs("peer-recipient-lid-not-lid-device"));
        }
      return o("WAWap").wap(
        "message",
        {
          id: o("WAWap").CUSTOM_STRING(D.id),
          to: o("WAWebCommsWapMd").JID(oe),
          participant:
            E && !M ? o("WAWebCommsWapMd").DEVICE_JID(E) : o("WAWap").DROP_ATTR,
          recipient:
            L && !M ? o("WAWebCommsWapMd").USER_JID(L) : o("WAWap").DROP_ATTR,
          type: o("WAWebE2EProtoUtils").typeAttributeFromProtobuf(f),
          peer_recipient_pn: se
            ? o("WAWebCommsWapMd").USER_JID(se)
            : o("WAWap").DROP_ATTR,
          peer_recipient_lid: ue
            ? o("WAWebCommsWapMd").USER_JID(ue)
            : o("WAWap").DROP_ATTR,
          peer_recipient_username:
            ce !== void 0
              ? o("WAWap").CUSTOM_STRING(
                  o("WAWebUsernameTypes").serializeUsername(ce),
                )
              : o("WAWap").DROP_ATTR,
          edit: o("WAWebSendMsgCommonApi").editAttribute(f, C.subtype),
          category: S.type === u.AppStateSync ? "peer" : o("WAWap").DROP_ATTR,
          push_priority: te,
          privacy_sensitive:
            S.privacySensitive != null
              ? o("WAWap").CUSTOM_STRING(
                  S.privacySensitive.valueOf().toString(),
                )
              : o("WAWap").DROP_ATTR,
          addressing_mode:
            ne != null ? o("WAWap").CUSTOM_STRING(ne) : o("WAWap").DROP_ATTR,
        },
        ae,
        Z,
        re,
        le,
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
