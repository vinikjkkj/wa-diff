__d(
  "WAWebHandleVoipCallOffer",
  [
    "WALogger",
    "WAWebBackendApi",
    "WAWebCallLogMsgData.flow",
    "WAWebCoreActionsODS",
    "WAWebHandleMsgTypes",
    "WAWebLidMigrationUtils",
    "WAWebSchemaChat",
    "WAWebVoipBootInitDecision",
    "WAWebVoipCallStateUtils",
    "WAWebVoipContactUtils",
    "WAWebVoipE2eeTypeStore",
    "WAWebVoipGatingUtils",
    "WAWebVoipIncomingCallQpl",
    "WAWebVoipIncomingOfferRoute",
    "WAWebVoipLocalCallStateStore",
    "WAWebVoipPeerTcToken",
    "WAWebVoipRejectCallWithReasonEnc",
    "WAWebVoipSignalingEnums",
    "WAWebVoipStackInterface",
    "WAWebVoipThreadPoolManagerRegistry",
    "WAWebVoipValidateAndDecryptEnc",
    "WAWebWidFactory",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u;
    async function c(e, t) {
      var n,
        r,
        a = Date.now();
      o("WAWebVoipCallStateUtils").isCallTerminal(
        o("WAWebVoipLocalCallStateStore").getLocalCallState(),
      ) &&
        o("WAWebVoipGatingUtils").markCurrentCallAsGroup(
          o("WAWebVoipGatingUtils").isGroupCallMessage(e),
        );
      var i = o("WAWebVoipIncomingCallQpl").startVoipIncomingCallQpl({
        bool: {
          boot_deferred: o(
            "WAWebVoipBootInitDecision",
          ).isDeferredVoipBootInitEnabled(),
          is_video: (n = e.isVideoCall) != null ? n : !1,
          is_group: o("WAWebVoipGatingUtils").isGroupCallMessage(e),
          has_group_jid: e.group_jid != null,
          is_offline: (r = e.is_offline) != null ? r : !1,
        },
      });
      try {
        var l = await Promise.all([
            (async function () {
              var n;
              (n = o("WAWebVoipIncomingCallQpl")).voipIncomingCallQplAddPoint(
                i,
                n.VoipIncomingCallQplPoint.E2E_DECRYPT_START,
              );
              var r = await o(
                "WAWebVoipValidateAndDecryptEnc",
              ).validateAndDecryptEnc(t, e);
              return (
                n.voipIncomingCallQplAddPoint(
                  i,
                  n.VoipIncomingCallQplPoint.E2E_DECRYPT_END,
                ),
                r
              );
            })(),
            (async function () {
              var t;
              (t = o("WAWebVoipIncomingCallQpl")).voipIncomingCallQplAddPoint(
                i,
                t.VoipIncomingCallQplPoint.TC_TOKEN_START,
              );
              var n = await o("WAWebVoipPeerTcToken").fetchPeerTcToken(
                e.peer_jid,
              );
              return (
                t.voipIncomingCallQplAddPoint(
                  i,
                  t.VoipIncomingCallQplPoint.TC_TOKEN_END,
                ),
                n
              );
            })(),
            (async function () {
              var e;
              (e = o("WAWebVoipIncomingCallQpl")).voipIncomingCallQplAddPoint(
                i,
                e.VoipIncomingCallQplPoint.STACK_RESOLVE_START,
              );
              var t = await o(
                "WAWebVoipStackInterface",
              ).getVoipStackInterface();
              return (
                e.voipIncomingCallQplAddPoint(
                  i,
                  e.VoipIncomingCallQplPoint.STACK_RESOLVE_END,
                ),
                t
              );
            })(),
          ]),
          s = l[0],
          u = s.result,
          c = s.retryCount,
          d = s.usedPqSession,
          p = l[1],
          _ = l[2];
        if (
          (u === o("WAWebHandleMsgTypes").E2EProcessResult.SUCCESS &&
            d != null &&
            !o("WAWebVoipGatingUtils").isGroupCallMessage(e) &&
            o("WAWebVoipE2eeTypeStore").recordCallE2eeSessionType(e.call_id, d),
          e.group_jid != null)
        ) {
          var f;
          o("WAWebSchemaChat")
            .getChatTable()
            .get((f = e.group_jid) == null ? void 0 : f.toString())
            .then(async function (t) {
              if (t != null && t.name != null) {
                var n = o("WAWebWidFactory").asUserWidOrThrow(e.peer_jid),
                  r = o("WAWebLidMigrationUtils").toPn(n),
                  a = o("WAWebLidMigrationUtils").toLid(n),
                  i = [r, a, t.id]
                    .filter(Boolean)
                    .map(function (e) {
                      return e.toString();
                    })
                    .join(",");
                (_ == null ? void 0 : _.type) === "windows" &&
                  (await _.setChatNameAndIcon(i, t.name, ""));
              }
            });
        }
        if (
          e.silence_reason === "vc_wave_all" &&
          !o("WAWebVoipGatingUtils").isWebVoiceChatEnabled()
        ) {
          var g,
            h =
              e.group_jid != null
                ? { isGroup: !0, groupJid: e.group_jid }
                : { isGroup: !1 };
          (await o("WAWebBackendApi").frontendSendAndReceive(
            "generateCallLogOfferNotice",
            babelHelpers.extends(
              {
                callCreatorWid: e.peer_jid,
                offerTime: e.t,
                isVideo: (g = e.isVideoCall) != null ? g : !1,
                silenceReason: e.silence_reason,
                callId: e.call_id,
                isOffline: e.is_offline,
                callOutcome: o("WAWebCallLogMsgData.flow").CallOutcome.Missed,
              },
              h,
            ),
          ),
            o("WAWebVoipIncomingCallQpl").endVoipIncomingCallQplCancel(
              i,
              "vc_wave_all",
            ));
        }
        await m({
          msg: e,
          offerReceivedMs: a,
          qplFlow: i,
          result: u,
          retryCount: c,
          tcToken: p,
          voipNode: t,
          voipStackInterface: _,
        });
      } catch (e) {
        throw (
          i.isActive() &&
            o("WAWebVoipIncomingCallQpl").endVoipIncomingCallQplFail(
              i,
              "unexpected_error",
            ),
          e
        );
      }
    }
    function d(e, t) {
      (t == null ? void 0 : t.type) === "web" &&
        e.is_offline !== !0 &&
        e.silence_reason == null &&
        o("WAWebVoipIncomingOfferRoute").isFreshIncomingOffer(e) &&
        o("WAWebVoipCallStateUtils").isCallTerminal(
          o("WAWebVoipLocalCallStateStore").getLocalCallState(),
        ) &&
        o("WAWebVoipThreadPoolManagerRegistry").notifyVoipWorkerIntent();
    }
    async function m(t) {
      var n = t.msg,
        a = t.offerReceivedMs,
        i = t.qplFlow,
        l = t.result,
        u = t.retryCount,
        c = t.tcToken,
        m = t.voipNode,
        _ = t.voipStackInterface;
      switch (l) {
        case o("WAWebHandleMsgTypes").E2EProcessResult.SUCCESS: {
          var f,
            g = await o("WAWebVoipContactUtils").isCallerNotContact(n.peer_jid);
          (o("WAWebVoipGatingUtils").markCurrentCallAsFna(
            o("WAWebVoipGatingUtils").hasFnaRelay(m),
          ),
            d(n, _),
            o("WAWebVoipIncomingCallQpl").voipIncomingCallQplAddPoint(
              i,
              o("WAWebVoipIncomingCallQpl").VoipIncomingCallQplPoint
                .NATIVE_PROCESS_START,
            ),
            await (_ == null
              ? void 0
              : _.handleIncomingSignalingOffer(
                  m,
                  n.peer_platform,
                  n.peer_app_version,
                  n.e,
                  n.t,
                  (f = n.is_offline) != null ? f : !1,
                  g,
                  n.peer_jid.toString(),
                  c,
                  a,
                )),
            o("WAWebVoipIncomingCallQpl").voipIncomingCallQplAddPoint(
              i,
              o("WAWebVoipIncomingCallQpl").VoipIncomingCallQplPoint
                .NATIVE_PROCESS_END,
            ),
            i.isActive() &&
              o("WAWebVoipIncomingCallQpl").endVoipIncomingCallQplSuccess(i));
          break;
        }
        case o("WAWebHandleMsgTypes").E2EProcessResult.RETRY:
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "[voip] handleIncomingCallOffer reject: enc retry",
              ])),
          );
          try {
            await p(n, u);
          } finally {
            i.isActive() &&
              o("WAWebVoipIncomingCallQpl").endVoipIncomingCallQplFail(
                i,
                "enc_retry",
              );
          }
          break;
        case o("WAWebHandleMsgTypes").E2EProcessResult.PARSE_ERROR:
          o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "[voip] handleIncomingCallOffer end: enc parse error",
              ])),
          );
          try {
            await (_ == null
              ? void 0
              : _.endCall(
                  o("WAWebVoipSignalingEnums").EndCallReason.Unknown,
                  !0,
                ));
          } finally {
            i.isActive() &&
              o("WAWebVoipIncomingCallQpl").endVoipIncomingCallQplFail(
                i,
                "parse_error",
              );
          }
          break;
        default:
          throw r("err")("invalid e2e result type");
      }
    }
    async function p(e, t) {
      var n;
      t === void 0 && (t = 0);
      var r = await o(
          "WAWebVoipRejectCallWithReasonEnc",
        ).rejectCallWithReasonEnc(
          e,
          t,
          (n = e.isGroupCall_DEPRECATED) != null ? n : !1,
        ),
        a = 5;
      r === a &&
        (o("WALogger").LOG(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "[voip] rejectCallWithReasonEnc max retry, uploading",
            ])),
        ),
        o("WAWebCoreActionsODS").logCallErrorTerminal(),
        await _(e));
    }
    async function _(e) {
      o("WAWebBackendApi").frontendFireAndForget("generateCallLog", {
        props: {
          callCreatorWid: e.call_creator,
          offerTime: e.t,
          isVideo: !!e.isVideoCall,
          isGroup: !1,
          callId: e.call_id,
          isOffline: e.is_offline,
          silenceReason: e.silence_reason,
          callOutcome: o("WAWebCallLogMsgData.flow").CallOutcome.Missed,
        },
      });
    }
    l.handleVoipCallOffer = c;
  },
  98,
);
