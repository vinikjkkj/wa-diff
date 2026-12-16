__d(
  "WAWebVoipStackInterfaceWindows",
  [
    "WABase64",
    "WALogger",
    "WAWebAdvSyncDeviceListApi",
    "WAWebAuraRingtonePlayback",
    "WAWebBackendApi",
    "WAWebCallScreeningJourneyLogger",
    "WAWebEnvironment",
    "WAWebLidMigrationUtils",
    "WAWebSendMsgDatabaseJob",
    "WAWebVoipHandleLidCallerDisplayInfo",
    "WAWebVoipHandleNativeCallEvent",
    "WAWebVoipSendSignalingXmpp",
    "WAWebVoipWaCallEnums",
    "WAWebWidFactory",
    "WAWebWindowsHybridBridgeFactory",
    "WAWebWindowsHybridBridgeInitiator",
    "WAWebWindowsNativeVoipParsers",
    "cr:16754",
    "err",
    "getErrorSafe",
    "gkx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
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
      h,
      y,
      C,
      b,
      v,
      S,
      R,
      L,
      E,
      k,
      I,
      T,
      D,
      x,
      $,
      P,
      N,
      M = -1,
      w = (e = n("cr:16754")) != null ? e : {},
      A = w.VoipWinRTBridge;
    r("gkx")("4112") ||
      o("WALogger")
        .ERROR(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "[VoipStackInterfaceWindows] imported without gk enabled",
            ])),
        )
        .sendLogs("voip-stack-interface-windows-imported-without-gk");
    function F() {
      if (!r("WAWebEnvironment").isWindows)
        throw r("err")(
          "createWAWebVoipStackInterface: Attempted to create Windows stack in non-Windows environment",
        );
      return {
        type: "windows",
        voipInit: function (t, n, a) {
          var e;
          return (e = o("WAWebWindowsHybridBridgeFactory").getWindowsBridge(
            r("WAWebWindowsHybridBridgeInitiator")
              .WAWebVoipStackInterfaceWindows,
          )) == null || (e = e.voip) == null
            ? void 0
            : e.voipInit(a, t || null);
        },
        setSelfCountryCode: function (t) {
          var e,
            n =
              (e = o("WAWebWindowsHybridBridgeFactory").getWindowsBridge(
                r("WAWebWindowsHybridBridgeInitiator")
                  .WAWebVoipStackInterfaceWindows,
              )) == null
                ? void 0
                : e.voip;
          try {
            n == null ||
              n.setSelfCountryCode == null ||
              n.setSelfCountryCode(t);
          } catch (e) {
            o("WALogger")
              .ERROR(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "WAWebVoipStackInterfaceWindows: setSelfCountryCode failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("voip-windows-set-self-country-code-failed");
          }
        },
        setHideMyIp: function (t) {
          var e;
          return (e = o("WAWebWindowsHybridBridgeFactory").getWindowsBridge(
            r("WAWebWindowsHybridBridgeInitiator")
              .WAWebVoipStackInterfaceWindows,
          )) == null || (e = e.voip) == null
            ? void 0
            : e.setHideMyIp(t);
        },
        setChatNameAndIcon: function (t, n, a) {
          var e;
          return (e = o("WAWebWindowsHybridBridgeFactory").getWindowsBridge(
            r("WAWebWindowsHybridBridgeInitiator")
              .WAWebVoipStackInterfaceWindows,
          )) == null || (e = e.voip) == null
            ? void 0
            : e.setChatNameAndIcon(t, n, a);
        },
        handleWebViewReady: function () {
          var e;
          return (e = o("WAWebWindowsHybridBridgeFactory").getWindowsBridge(
            r("WAWebWindowsHybridBridgeInitiator")
              .WAWebVoipStackInterfaceWindows,
          )) == null || (e = e.voip) == null
            ? void 0
            : e.handleWebViewReady();
        },
        handleSignOut: function () {
          var e;
          return (e = o("WAWebWindowsHybridBridgeFactory").getWindowsBridge(
            r("WAWebWindowsHybridBridgeInitiator")
              .WAWebVoipStackInterfaceWindows,
          )) == null || (e = e.voip) == null
            ? void 0
            : e.handleSignOut();
        },
        startCall: function (t, n, a, i, l, s, u, c, d, m) {
          var e;
          return (e = o("WAWebWindowsHybridBridgeFactory").getWindowsBridge(
            r("WAWebWindowsHybridBridgeInitiator")
              .WAWebVoipStackInterfaceWindows,
          )) == null || (e = e.voip) == null
            ? void 0
            : e.startCall(t, n, a, i, l, !0, s, u, c, d, m);
        },
        startGroupCall: function (t, n, a, i, l, s, u, c, d, m, p, _, f) {
          var e;
          return (e = o("WAWebWindowsHybridBridgeFactory").getWindowsBridge(
            r("WAWebWindowsHybridBridgeInitiator")
              .WAWebVoipStackInterfaceWindows,
          )) == null || (e = e.voip) == null
            ? void 0
            : e.startGroupCall(t, n, a, i, l, s, u, c, !0, d, m, p, _, f);
        },
        endCall: function (t, n) {
          var e;
          return (e = o("WAWebWindowsHybridBridgeFactory").getWindowsBridge(
            r("WAWebWindowsHybridBridgeInitiator")
              .WAWebVoipStackInterfaceWindows,
          )) == null || (e = e.voip) == null
            ? void 0
            : e.endCall(t, n);
        },
        rejectCallWithoutCallContext: function (t, n, a, i, l, s, u) {
          var e;
          return (e = o("WAWebWindowsHybridBridgeFactory").getWindowsBridge(
            r("WAWebWindowsHybridBridgeInitiator")
              .WAWebVoipStackInterfaceWindows,
          )) == null || (e = e.voip) == null
            ? void 0
            : e.rejectCallWithoutCallContext(t, n, a, i, l, s, u);
        },
        joinOngoingCall: function (
          t,
          n,
          a,
          i,
          l,
          s,
          u,
          c,
          d,
          m,
          p,
          _,
          f,
          g,
          h,
          y,
          C,
        ) {
          var e;
          return (e = o("WAWebWindowsHybridBridgeFactory").getWindowsBridge(
            r("WAWebWindowsHybridBridgeInitiator")
              .WAWebVoipStackInterfaceWindows,
          )) == null || (e = e.voip) == null
            ? void 0
            : e.joinOngoingCall(
                t,
                n,
                a,
                i,
                l,
                s,
                u,
                c,
                d,
                m,
                p,
                _,
                f,
                g,
                h,
                y,
                C,
              );
        },
        transferCallStart: async function (t) {
          var e = t.callId,
            n = t.hasVideo,
            a = t.peerActiveDevice,
            i = t.rootCallCreator,
            l = t.rootCallId;
          try {
            var s,
              u = await ((s = o(
                "WAWebWindowsHybridBridgeFactory",
              ).getWindowsBridge(
                r("WAWebWindowsHybridBridgeInitiator")
                  .WAWebVoipStackInterfaceWindows,
              )) == null ||
              (s = s.voip) == null ||
              s.transferCallStart == null
                ? void 0
                : s.transferCallStart({
                    callId: e,
                    hasVideo: n,
                    peerActiveDevice: a,
                    rootCallCreator: i,
                    rootCallId: l,
                  }));
            return u == null
              ? (o("WALogger").WARN(
                  c ||
                    (c = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: transferCallStart: not supported by this native build",
                    ])),
                ),
                M)
              : u;
          } catch (e) {
            return (
              o("WALogger")
                .ERROR(
                  d ||
                    (d = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: transferCallStart: bridge call failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("voip-windows-transfer-call-start-failed"),
              M
            );
          }
        },
        openCallTransferLobby: async function (t) {
          try {
            var e;
            return (
              (await ((e = o(
                "WAWebWindowsHybridBridgeFactory",
              ).getWindowsBridge(
                r("WAWebWindowsHybridBridgeInitiator")
                  .WAWebVoipStackInterfaceWindows,
              )) == null ||
              (e = e.voip) == null ||
              e.openCallTransferLobby == null
                ? void 0
                : e.openCallTransferLobby(t))) === !0
            );
          } catch (e) {
            return (
              o("WALogger")
                .ERROR(
                  m ||
                    (m = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: openCallTransferLobby: bridge call failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("voip-windows-open-call-transfer-lobby-failed"),
              !1
            );
          }
        },
        simulateNativeAnr: function (t, n) {
          var e,
            a =
              (e = o("WAWebWindowsHybridBridgeFactory").getWindowsBridge(
                r("WAWebWindowsHybridBridgeInitiator")
                  .WAWebVoipStackInterfaceWindows,
              )) == null
                ? void 0
                : e.voip;
          if (a != null && A != null && a instanceof A)
            try {
              a.simulateNativeAnr(t, n);
            } catch (e) {
              o("WALogger")
                .ERROR(
                  p ||
                    (p = babelHelpers.taggedTemplateLiteralLoose([
                      "simulateNativeAnr: failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e));
            }
          else
            o("WALogger").ERROR(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "simulateNativeAnr: not defined in the bridge",
                ])),
            );
        },
        inviteToCall: function (t, n, a) {
          var e;
          return (e = o("WAWebWindowsHybridBridgeFactory").getWindowsBridge(
            r("WAWebWindowsHybridBridgeInitiator")
              .WAWebVoipStackInterfaceWindows,
          )) == null || (e = e.voip) == null
            ? void 0
            : e.inviteToCall(t, n, a);
        },
        sendWave: function () {
          o("WALogger")
            .WARN(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "WAWebVoipStackInterfaceWindows: sendWave has no native counterpart",
                ])),
            )
            .sendLogs("voip-windows-send-wave-unsupported");
        },
        checkOngoingCalls: function (t, n) {
          var e;
          return (e = o("WAWebWindowsHybridBridgeFactory").getWindowsBridge(
            r("WAWebWindowsHybridBridgeInitiator")
              .WAWebVoipStackInterfaceWindows,
          )) == null ||
            (e = e.voip) == null ||
            e.checkOngoingCalls == null
            ? void 0
            : e.checkOngoingCalls(t, n);
        },
        handleDeviceJidList: function (t, n) {
          var e;
          return (e = o("WAWebWindowsHybridBridgeFactory").getWindowsBridge(
            r("WAWebWindowsHybridBridgeInitiator")
              .WAWebVoipStackInterfaceWindows,
          )) == null || (e = e.voip) == null
            ? void 0
            : e.handleDeviceJidList(t, n);
        },
        previewCallLink: function (t, n, a, i) {
          var e;
          return (e = o("WAWebWindowsHybridBridgeFactory").getWindowsBridge(
            r("WAWebWindowsHybridBridgeInitiator")
              .WAWebVoipStackInterfaceWindows,
          )) == null || (e = e.voip) == null
            ? void 0
            : e.previewCallLink(t, n, !0, a, i);
        },
        previewAndJoinCallLink: function (t, n, a, i, l, s) {
          var e;
          return (e = o("WAWebWindowsHybridBridgeFactory").getWindowsBridge(
            r("WAWebWindowsHybridBridgeInitiator")
              .WAWebVoipStackInterfaceWindows,
          )) == null ||
            (e = e.voip) == null ||
            e.previewAndJoinCallLink == null
            ? void 0
            : e.previewAndJoinCallLink(t, n, !0, a, i);
        },
        handleIncomingSignalingOffer: function (t, n, a, i, l, s, u, c, d, m) {
          var e,
            p,
            _ =
              (e = o("WAWebAuraRingtonePlayback").getRingtoneId(
                o("WAWebWidFactory").createWid(c),
              )) != null
                ? e
                : null,
            f =
              (p = o("WAWebWindowsHybridBridgeFactory").getWindowsBridge(
                r("WAWebWindowsHybridBridgeInitiator")
                  .WAWebVoipStackInterfaceWindows,
              )) == null
                ? void 0
                : p.voip;
          return (
            m != null &&
              (f == null ||
                f.setIncomingOfferReceivedMs == null ||
                f.setIncomingOfferReceivedMs(m)),
            f == null
              ? void 0
              : f.handleIncomingSignalingOffer(t, n, a, i, l, s, u, c, d, _)
          );
        },
        handleIncomingSignalingMessage: function (t) {
          var e,
            n = t.msgE,
            a = t.msgOffline,
            i = t.msgPlatform,
            l = t.msgT,
            s = t.msgVersion,
            u = t.peerJid,
            c = t.tcToken,
            d = t.xmlNode;
          return (e = o("WAWebWindowsHybridBridgeFactory").getWindowsBridge(
            r("WAWebWindowsHybridBridgeInitiator")
              .WAWebVoipStackInterfaceWindows,
          )) == null || (e = e.voip) == null
            ? void 0
            : e.handleIncomingSignalingMessage({
                msgE: n,
                msgOffline: a,
                msgPlatform: i,
                msgT: l,
                msgVersion: s,
                peerJid: u,
                tcToken: c,
                xmlNode: d,
              });
        },
        handleIncomingSignalingAck: function (t) {
          var e,
            n = t.ackInfoError,
            a = t.ackInfoType,
            i = t.peerJid,
            l = t.tcToken,
            s = t.xmlNode;
          return (e = o("WAWebWindowsHybridBridgeFactory").getWindowsBridge(
            r("WAWebWindowsHybridBridgeInitiator")
              .WAWebVoipStackInterfaceWindows,
          )) == null || (e = e.voip) == null
            ? void 0
            : e.handleIncomingSignalingAck({
                ackInfoError: n,
                ackInfoType: a,
                peerJid: i,
                tcToken: l,
                xmlNode: s,
              });
        },
        handleIncomingSignalingReceipt: function (t, n, a) {
          var e;
          return (e = o("WAWebWindowsHybridBridgeFactory").getWindowsBridge(
            r("WAWebWindowsHybridBridgeInitiator")
              .WAWebVoipStackInterfaceWindows,
          )) == null || (e = e.voip) == null
            ? void 0
            : e.handleIncomingSignalingReceipt(t, n, a);
        },
        resendOfferOnDecryptionFailure: function (t, n) {
          var e;
          return (e = o("WAWebWindowsHybridBridgeFactory").getWindowsBridge(
            r("WAWebWindowsHybridBridgeInitiator")
              .WAWebVoipStackInterfaceWindows,
          )) == null || (e = e.voip) == null
            ? void 0
            : e.resendOfferOnDecryptionFailure(t, n);
        },
        resendEncRekeyRetry: function (t, n) {
          var e;
          return (e = o("WAWebWindowsHybridBridgeFactory").getWindowsBridge(
            r("WAWebWindowsHybridBridgeInitiator")
              .WAWebVoipStackInterfaceWindows,
          )) == null || (e = e.voip) == null
            ? void 0
            : e.resendEncRekeyRetry(t, n);
        },
        notifyDeviceIdentityChangedOrDeleted: function (t, n) {
          var e;
          return (e = o("WAWebWindowsHybridBridgeFactory").getWindowsBridge(
            r("WAWebWindowsHybridBridgeInitiator")
              .WAWebVoipStackInterfaceWindows,
          )) == null || (e = e.voip) == null
            ? void 0
            : e.notifyDeviceIdentityChangedOrDeleted(t, n);
        },
        callbacks: {
          onVoipReady: function () {
            o("WALogger").LOG(
              g ||
                (g = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: onVoipReady",
                ])),
            );
          },
          onCallEvent: function (t, n, r) {
            var e = o("WAWebVoipWaCallEnums").CallEvent.cast(t);
            if (e == null) {
              o("WALogger")
                .ERROR(
                  h ||
                    (h = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: onCallEvent: invalid event type ",
                      "",
                    ])),
                  t,
                )
                .sendLogs("voip: onCallEvent: invalid event type");
              return;
            }
            (o("WALogger").LOG(
              y ||
                (y = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: onCallEvent ",
                  "",
                ])),
              e != null ? o("WAWebVoipWaCallEnums").CallEvent.getName(e) : t,
            ),
              o("WAWebVoipHandleNativeCallEvent")
                .handleWAWebVoipNativeCallEvent(e, r)
                .catch(function (e) {
                  o("WALogger").WARN(
                    C ||
                      (C = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [onCallEvent] unhandled error: ",
                        "",
                      ])),
                    e,
                  );
                }));
          },
          onSignalingXmpp: function (t, n, r) {
            o("WALogger").LOG(
              b ||
                (b = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: onSignalingXmpp",
                ])),
            );
            var e = o("WABase64").decodeB64(r),
              a = new Uint8Array(e),
              i = new Uint8Array(a.length + 1);
            (i.set(a, 1),
              o("WAWebVoipSendSignalingXmpp")
                .sendWAWebVoipSignalingXmpp({
                  peerJid: t,
                  callId: n,
                  xmlPayload: i,
                })
                .catch(function (e) {
                  o("WALogger").WARN(
                    v ||
                      (v = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [onSignalingXmpp] unhandled error: ",
                        "",
                      ])),
                    e,
                  );
                }));
          },
          onRequestOpenChat: function (t) {
            (o("WALogger").LOG(
              S ||
                (S = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: onRequestOpenChat",
                ])),
            ),
              o("WAWebBackendApi").frontendFireAndForget("requestOpenChat", {
                chatJid: t,
              }));
          },
          onRequestDeviceJidList: async function (t) {
            o("WALogger").LOG(
              R ||
                (R = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: onRequestDeviceJidList",
                ])),
            );
            var e = o("WAWebWidFactory").createWid(String(t));
            await o("WAWebAdvSyncDeviceListApi").syncDeviceList({
              wids: [e],
              context: "voip",
              phash: null,
            });
            var n = await o("WAWebSendMsgDatabaseJob").getFanOutListJob([e]);
            e.isLid() &&
              n.some(function (e) {
                return !e.isLid();
              }) &&
              (n = n.map(function (e) {
                var t;
                return e.isLid()
                  ? e
                  : (t = o("WAWebLidMigrationUtils").toLid(e)) != null
                    ? t
                    : e;
              }));
            var r = n.map(function (e) {
              return e.toString({ legacy: !0, formatIncludeDevice: !0 });
            });
            return r;
          },
          onCallAgain: function (t, n) {
            o("WALogger").LOG(
              L ||
                (L = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: onCallAgain",
                ])),
            );
            var e = o("WAWebWidFactory").createWid(String(t));
            o("WAWebBackendApi").frontendFireAndForget("startVoipCallByWid", {
              peerJid: e,
              isVideo: n,
            });
          },
          onLidCallerDisplayInfo: function (t) {
            (o("WALogger").LOG(
              E ||
                (E = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: onLidCallerDisplayInfo",
                ])),
            ),
              o("WAWebVoipHandleLidCallerDisplayInfo")
                .handleWAWebVoipLidCallerDisplayInfo(t)
                .catch(function (e) {
                  o("WALogger").WARN(
                    k ||
                      (k = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [onLidCallerDisplayInfo] unhandled error: ",
                        "",
                      ])),
                    e,
                  );
                }));
          },
          onRequestPhoneNumberJid: async function (t) {
            var e,
              n,
              r = o("WAWebWidFactory").createWid(String(t));
            return (
              o("WALogger").LOG(
                I ||
                  (I = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: onRequestPhoneNumberJid",
                  ])),
              ),
              r.isUser() || (r = o("WAWebWidFactory").asUserWidOrThrow(r)),
              r.isLid()
                ? (e =
                    (n = o("WAWebLidMigrationUtils").toPn(r)) == null
                      ? void 0
                      : n.toString()) != null
                  ? e
                  : ""
                : r.toString()
            );
          },
          onRequestLidJid: async function (t) {
            var e,
              n,
              r = o("WAWebWidFactory").createWid(String(t));
            return (
              o("WALogger").LOG(
                T ||
                  (T = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: onRequestLidJid",
                  ])),
              ),
              r.isUser() || (r = o("WAWebWidFactory").asUserWidOrThrow(r)),
              r.isLid()
                ? r.toString()
                : (e =
                      (n = o("WAWebLidMigrationUtils").toLid(r)) == null
                        ? void 0
                        : n.toString()) != null
                  ? e
                  : ""
            );
          },
          onRequestJoinCall: function (t) {
            (o("WALogger").LOG(
              D ||
                (D = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: onRequestJoinCall callId=",
                  "",
                ])),
              t,
            ),
              o("WAWebBackendApi").frontendFireAndForget("requestJoinCall", {
                callId: t,
              }));
          },
          onRequestOngoingCallInfo: function () {
            return (
              o("WALogger").LOG(
                x ||
                  (x = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: onRequestOngoingCallInfo",
                  ])),
              ),
              o("WAWebBackendApi").frontendSendAndReceive(
                "getOngoingCallInfo",
                void 0,
              )
            );
          },
          onCallTransferStarted: function (t) {
            (o("WALogger").LOG(
              $ ||
                ($ = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: onCallTransferStarted rootCallId=",
                  " callId=",
                  "",
                ])),
              t.rootCallId,
              t.callId,
            ),
              o("WAWebBackendApi").frontendFireAndForget(
                "handleNativeCallTransferStarted",
                { transfer: t },
              ));
          },
          onCallTransferStartFailed: function (t) {
            (o("WALogger").LOG(
              P ||
                (P = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: onCallTransferStartFailed rootCallId=",
                  " callId=",
                  "",
                ])),
              t.rootCallId,
              t.callId,
            ),
              o("WAWebBackendApi").frontendFireAndForget(
                "handleNativeCallTransferStartFailed",
                { transfer: t },
              ));
          },
          onParticipantAdded: function (t) {
            o("WAWebBackendApi").frontendFireAndForget(
              "handleNativeParticipantAdded",
              { invitee: o("WAWebWidFactory").createUserWidOrThrow(t) },
            );
          },
          onScreeningVoicemail: function (t) {
            try {
              o("WAWebBackendApi").frontendFireAndForget(
                "sendScreeningVoicemail",
                {
                  audio: new Uint8Array(o("WABase64").decodeB64(t.audio)),
                  durationMs: t.durationMs,
                  peerJid: o("WAWebWidFactory").createUserWidOrThrow(t.peerJid),
                  waveformLevels: new Uint8Array(
                    o("WABase64").decodeB64(t.waveformLevels),
                  ),
                },
              );
            } catch (e) {
              o("WALogger")
                .ERROR(
                  N ||
                    (N = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: onScreeningVoicemail: malformed voicemail from native",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("voip-screening-voicemail-malformed");
            }
          },
          onCallScreeningJourneyStep: function (t) {
            o(
              "WAWebCallScreeningJourneyLogger",
            ).CallScreeningJourneyLogger.onNativeStep(t);
          },
        },
        parsers: r("WAWebWindowsNativeVoipParsers"),
      };
    }
    l.createWAWebVoipStackInterface = F;
  },
  98,
);
