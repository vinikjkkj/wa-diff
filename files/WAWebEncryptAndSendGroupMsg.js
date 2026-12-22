__d(
  "WAWebEncryptAndSendGroupMsg",
  [
    "WALogger",
    "WAWebApiParticipantStore",
    "WAWebBotGroupGatingUtils",
    "WAWebBotUtils",
    "WAWebE2EProtoGenerator",
    "WAWebGenerateBotGroupMetadata",
    "WAWebGroupAgentRetryFanout",
    "WAWebGroupHistoryAgentBundleFilter",
    "WAWebGroupHistorySendGroupMsgJobUtils",
    "WAWebGroupMsgSendUtils",
    "WAWebLidMigrationUtils",
    "WAWebMsgKey",
    "WAWebMsgRcatUtils",
    "WAWebOfflineResumeSendBarrier",
    "WAWebProtobufsE2E.pb",
    "WAWebRemoveQuotedAttachmentMediaFields",
    "WAWebResolveGroupAgentParticipants",
    "WAWebSendGroupDirectJob",
    "WAWebSendGroupMsgJob",
    "WAWebSendMsgQueueMap",
    "WAWebStatusSessionGatingUtils",
    "WAWebWidFactory",
    "isStringNullOrEmpty",
    "requireDeferred",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d = r("requireDeferred")("WAWebSendGroupSkmsgJob").__setRef(
        "WAWebEncryptAndSendGroupMsg",
      );
    function m(t) {
      var n,
        r = t.metricReporter,
        a = t.msgProtobuf,
        i = t.msgRecord,
        l = t.scheduledMsgMetadata,
        m = i.data,
        C = m.id,
        v = m.to;
      return (
        o("WALogger")
          .LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "encryptAndSendGroupMsg: queued ",
                "",
              ])),
            C,
          )
          .tags("messaging"),
        (n = r.sendPerfReporter) == null || n.startWaitingToEncryptStage(),
        o("WAWebSendMsgQueueMap").sendMsgQueueMap.enqueue(
          v.toString(),
          async function () {
            var e,
              t,
              n,
              S,
              R,
              L,
              E,
              k = o(
                "WAWebOfflineResumeSendBarrier",
              ).getOfflineResumeSendBarrier();
            (k != null && (await k),
              o("WALogger")
                .LOG(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "encryptAndSendGroupMsg: sending ",
                      "",
                    ])),
                  C,
                )
                .tags("messaging"),
              (e = r.sendPerfReporter) == null || e.postWaitingToEncryptStage(),
              (t = r.sendPerfReporter) == null || t.startReadyToSendStage());
            var I = h(a),
              T = b(a),
              D = y(a),
              x = await o("WAWebGroupMsgSendUtils").getParticipantRecord(
                v.toString(),
              ),
              $ = await o("WAWebGroupMsgSendUtils").getGroupData(
                v.toString(),
                x,
                i,
              );
            ((n = r.sendReporter) == null || n.setGroupData($),
              (S = r.sendPerfReporter) == null || S.setGroupData($));
            var P =
                (R =
                  x == null
                    ? void 0
                    : x.participants.map(function (e) {
                        return o("WAWebWidFactory").createUserWidOrThrow(e);
                      })) != null
                  ? R
                  : [],
              N = await o("WAWebMsgRcatUtils").genContentBindingForMsg(m, P),
              M = !!$.isLidAddressingMode,
              w;
            if ($.isCag === !0) {
              var A,
                F = !!$.amIAdmin;
              o("WALogger")
                .LOG(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "encryptAndSendGroupMsg: CAG ",
                      " ",
                    ])),
                  F ? "admin" : "non-admin",
                )
                .tags("messaging");
              var O =
                a == null ||
                (A = a.messageHistoryBundle) == null ||
                (A = A.messageHistoryMetadata) == null
                  ? void 0
                  : A.historyReceivers;
              if (O != null && O.length > 0) {
                var B = await o(
                    "WAWebApiParticipantStore",
                  ).getGroupSenderKeyListFromParticipantRecord(v, x),
                  W = function (t) {
                    return t.map(
                      o("WAWebLidMigrationUtils").toAddressingModeFactory(M),
                    );
                  },
                  q = await o(
                    "WAWebGroupHistorySendGroupMsgJobUtils",
                  ).getGroupSendListForGroupHistoryBundle(
                    O.map(o("WAWebWidFactory").createWid),
                    B,
                    { normalizeAddressingModeFn: W, isLidAddressingMode: M },
                  );
                w = o("WAWebSendGroupMsgJob").filterIncorrectlyAddressedDevices(
                  q,
                  $,
                );
              } else
                w = await o("WAWebSendGroupMsgJob").getCagMessageSendList({
                  editedMsgKey: T,
                  groupId: v,
                  isAdmin: F,
                  isLidAddressingMode: M,
                  keptMessageKey: D,
                  msgRecord: i,
                  participantRecord: x,
                  revokeMsgKey: I,
                });
            } else {
              var U;
              o("WALogger")
                .LOG(
                  c ||
                    (c = babelHelpers.taggedTemplateLiteralLoose([
                      "encryptAndSendGroupMsg: ",
                      " group size: ",
                      "",
                    ])),
                  o("WAWebGroupMsgSendUtils").formatGroupTypeForLog($),
                  x == null ? void 0 : x.participants.length,
                )
                .tags("messaging");
              var V = await o("WAWebSendGroupMsgJob").getMessageSendList(
                v,
                x,
                I,
                T,
                M,
                a == null ||
                  (U = a.messageHistoryBundle) == null ||
                  (U = U.messageHistoryMetadata) == null
                  ? void 0
                  : U.historyReceivers,
              );
              w = o("WAWebSendGroupMsgJob").filterIncorrectlyAddressedDevices(
                V,
                $,
              );
            }
            var H = I != null ? g(P, m.botGroupParticipants, $) : [],
              G = await p({
                groupData: $,
                isDirectSend:
                  w.type === o("WAWebSendGroupMsgJob").GROUP_MSG_TYPE.DIRECT,
                isRevoke: I != null,
                msgProtobuf: a,
              }),
              z = await _({
                groupData: $,
                historyAgentTargets: G,
                isRevoke: I != null,
                isSenderKeySend:
                  w.type === o("WAWebSendGroupMsgJob").GROUP_MSG_TYPE.SKMSG,
                revokeAgentTargets: H,
              }),
              j =
                m.isGroupStatus === !0
                  ? o("WAWebStatusSessionGatingUtils").getStatusSessionScope()
                  : void 0,
              K =
                ($ == null ? void 0 : $.isCapiGroup) === !0
                  ? o("WAWebE2EProtoGenerator").updateGroupMsgProtoWithCapiFlag(
                      a,
                    )
                  : a,
              Q = o("WAWebGenerateBotGroupMetadata").addGroupAgentBotMetadata(
                o(
                  "WAWebRemoveQuotedAttachmentMediaFields",
                ).isGroupWithAgentParticipant($)
                  ? o(
                      "WAWebRemoveQuotedAttachmentMediaFields",
                    ).removeQuotedAttachmentMediaFields(K)
                  : K,
                (L = $.groupAgentParticipants) != null ? L : [],
              );
            if (
              (await o(
                "WAWebGroupAgentRetryFanout",
              ).maybePersistOriginalBotGroupParticipants({
                groupAgentFanout: z,
                groupMsgProtobuf: Q,
                isOpenBotGroup: $.isOpenBotGroup === !0,
                isRevoke: I != null,
                msgRecord: i,
              }),
              w.type === o("WAWebSendGroupMsgJob").GROUP_MSG_TYPE.DIRECT)
            ) {
              var X,
                Y,
                J = await f({
                  historyAgentTargets: G,
                  isRevoke: I != null,
                  msg: m,
                  msgProtobuf: Q,
                  revokeAgentTargets: H,
                }),
                Z = J[0],
                ee = J[1],
                te = G.length > 0 ? [] : w.deviceList;
              return (
                (X = r.sendReporter) == null || X.setDeviceCount(te.length),
                (Y = r.sendPerfReporter) == null || Y.setIsDirectedMessage(!0),
                o("WAWebSendGroupDirectJob").encryptAndSendGroupDirectMsg({
                  ackParticipant: G[0],
                  additionalBotBody: Z,
                  additionalBotShouldHaveIdentity: ee,
                  canResendToAgent: function () {
                    return o(
                      "WAWebGroupHistoryAgentBundleFilter",
                    ).isAgentHistoryBundle(G);
                  },
                  deviceList: te,
                  groupData: $,
                  metricReporter: r,
                  msgProtobuf: Q,
                  msgRecord: i,
                  scheduledMsgMetadata: l,
                  sessionScope: j,
                })
              );
            }
            var ne = w,
              re = ne.senderKeyList;
            (E = r.sendReporter) == null ||
              E.setDeviceCount(re.skList.length + re.skDistribList.length);
            var oe = await d.load(),
              ae = oe.encryptAndSendSenderKeyMsg;
            return ae(i, Q, re, $, r, N, l, z, j);
          },
        )
      );
    }
    async function p(e) {
      var t,
        n = e.groupData,
        r = e.isDirectSend,
        a = e.isRevoke,
        i = e.msgProtobuf,
        l =
          (t = i.messageHistoryBundle) == null ||
          (t = t.messageHistoryMetadata) == null
            ? void 0
            : t.historyReceivers;
      if (
        a ||
        !r ||
        l == null ||
        !o("WAWebGroupHistoryAgentBundleFilter").isAgentHistoryBundle(
          l.map(o("WAWebWidFactory").createWid),
        )
      )
        return [];
      var s = await o(
          "WAWebGroupHistorySendGroupMsgJobUtils",
        ).loadAgentHistoryBundle(),
        u = s.getAgentHistoryBundleTargets;
      return u(l, n);
    }
    async function _(e) {
      var t = e.groupData,
        n = e.historyAgentTargets,
        r = e.isRevoke,
        a = e.isSenderKeySend,
        i = e.revokeAgentTargets;
      return r
        ? {
            configuredGroupAgentParticipants: i,
            resolvedGroupAgentParticipants: i,
          }
        : a
          ? o(
              "WAWebResolveGroupAgentParticipants",
            ).resolveGroupAgentFanoutForGroupSend(t)
          : {
              configuredGroupAgentParticipants: n,
              resolvedGroupAgentParticipants: n,
            };
    }
    async function f(e) {
      var t = e.historyAgentTargets,
        n = e.isRevoke,
        r = e.msg,
        a = e.msgProtobuf,
        i = e.revokeAgentTargets,
        l = t.length > 0;
      if (!n && !l) return [null, !1];
      var s = n ? i : t,
        u = await d.load(),
        c = u.createBotFanoutNode;
      return c({
        configuredGroupAgentParticipants: s,
        encMediaType: null,
        groupAgentParticipants: s,
        isAgentHistoryBundle: l,
        isOpenBotGroupSend: s.some(
          o("WAWebBotUtils").isWidOpenGroupMetaBotFbidWid,
        ),
        isScheduledMessage: !1,
        msg: r,
        msgProtobuf: a,
        shouldGateInvokedBot: !1,
      });
    }
    function g(e, t, n) {
      if (
        n.isCag === !0 ||
        (n.isAnnouncementGroup === !0 &&
          !o("WAWebBotGroupGatingUtils").isStandardBotProfileGroupEnabled())
      )
        return [];
      var r = new Map();
      return (
        [].concat(e, t != null ? t : []).forEach(function (e) {
          e.isUser() &&
            o("WAWebBotGroupGatingUtils").isGroupRevokeAgentTarget(e) &&
            r.set(e.toString(), e);
        }),
        Array.from(r.values())
      );
    }
    function h(e) {
      var t = e.protocolMessage,
        n = null;
      if (
        (t == null ? void 0 : t.type) ===
          o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type.REVOKE &&
        t != null &&
        t.key
      ) {
        var a = t.key,
          i = a.id,
          l = a.participant,
          s = a.remoteJid;
        !r("isStringNullOrEmpty")(s) &&
          !r("isStringNullOrEmpty")(i) &&
          !r("isStringNullOrEmpty")(l) &&
          (n = new (r("WAWebMsgKey"))({
            remote: o("WAWebWidFactory").createWid(s),
            fromMe: !0,
            id: i,
            participant: o("WAWebWidFactory").createWid(l),
          }));
      }
      return n;
    }
    function y(e) {
      var t = e.keepInChatMessage;
      if (t != null && t.key) {
        var n = t.key,
          a = n.id,
          i = n.participant,
          l = n.remoteJid;
        if (
          !r("isStringNullOrEmpty")(l) &&
          !r("isStringNullOrEmpty")(a) &&
          !r("isStringNullOrEmpty")(i)
        ) {
          var s = new (r("WAWebMsgKey"))({
            remote: o("WAWebWidFactory").createWid(l),
            fromMe: !0,
            id: a,
            participant: o("WAWebWidFactory").createWid(i),
          });
          return s;
        }
      }
      return null;
    }
    function C(e) {
      var t = e.id,
        n = e.participant,
        a = e.remoteJid;
      return r("isStringNullOrEmpty")(a) ||
        r("isStringNullOrEmpty")(t) ||
        r("isStringNullOrEmpty")(n)
        ? null
        : new (r("WAWebMsgKey"))({
            remote: o("WAWebWidFactory").createWid(a),
            fromMe: !0,
            id: t,
            participant: o("WAWebWidFactory").createWid(n),
          });
    }
    function b(e) {
      var t,
        n,
        r = e.protocolMessage,
        a = null;
      return (
        (r == null ? void 0 : r.type) ===
          o("WAWebProtobufsE2E.pb").Message$ProtocolMessage$Type.MESSAGE_EDIT &&
        r != null &&
        r.key
          ? (a = C(r.key))
          : ((t = e.secretEncryptedMessage) == null
              ? void 0
              : t.secretEncType) ===
              o("WAWebProtobufsE2E.pb")
                .Message$SecretEncryptedMessage$SecretEncType.MESSAGE_EDIT &&
            ((n = e.secretEncryptedMessage) == null
              ? void 0
              : n.targetMessageKey) != null &&
            (a = C(e.secretEncryptedMessage.targetMessageKey)),
        a
      );
    }
    l.encryptAndSendGroupMsg = m;
  },
  98,
);
