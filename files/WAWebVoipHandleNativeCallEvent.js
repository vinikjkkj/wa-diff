__d(
  "WAWebVoipHandleNativeCallEvent",
  [
    "WALogger",
    "WAWebABProps",
    "WAWebBackendApi",
    "WAWebCallRandomIdStore",
    "WAWebCallUserJourneyGating",
    "WAWebCallUserJourneyLogger",
    "WAWebODS",
    "WAWebVoipAppInBgWhenCallStartsStore",
    "WAWebVoipAudioCaptureBase",
    "WAWebVoipBatteryDiagnostics",
    "WAWebVoipBrowserMetrics",
    "WAWebVoipCallEnterPipModeCountStore",
    "WAWebVoipCallReachabilityStore",
    "WAWebVoipCallScreeningCaller",
    "WAWebVoipCallStartUnifiedSessionStore",
    "WAWebVoipCallStateUtils",
    "WAWebVoipCallWindowMode",
    "WAWebVoipCalleeOfferToRingStore",
    "WAWebVoipCameraFingerprintLogging",
    "WAWebVoipCleanupExperiment",
    "WAWebVoipContactUtils",
    "WAWebVoipCrashRecovery",
    "WAWebVoipDtlsCertCallRegistration",
    "WAWebVoipE2eeTypeStore",
    "WAWebVoipErrorLogUpload",
    "WAWebVoipFocusTracker",
    "WAWebVoipGatingUtils",
    "WAWebVoipHandleLidCallerDisplayInfo",
    "WAWebVoipHandleNativeCallEventCallLinkHandlers",
    "WAWebVoipHandleNativeCallEventCallLogHandlers",
    "WAWebVoipHandleNativeCallEventFieldstatsHandlers",
    "WAWebVoipHandleNativeCallEventMediaHandlers",
    "WAWebVoipHandleNativeCallEventVoiceChatHandlers",
    "WAWebVoipHardwareInfo",
    "WAWebVoipHeldCallMicrophone",
    "WAWebVoipIncomingCallNotificationStateStore",
    "WAWebVoipIncomingCallUiActionStore",
    "WAWebVoipInitEventEmitter",
    "WAWebVoipLastCallRecorder",
    "WAWebVoipLobbyVisibilityStore",
    "WAWebVoipLocalCallStateStore",
    "WAWebVoipOfferAckLatencyStore",
    "WAWebVoipOneOnOneJoinableCall",
    "WAWebVoipOwnDeviceJids",
    "WAWebVoipP2PConnectionManager",
    "WAWebVoipPersistentFS",
    "WAWebVoipQplHelpers",
    "WAWebVoipRelayReachability",
    "WAWebVoipRelayReachabilityOutcomes",
    "WAWebVoipSctpConnectionManager",
    "WAWebVoipSctpFallbackFamilyOutcome",
    "WAWebVoipSctpIceTcpFallback",
    "WAWebVoipSignalingEnums",
    "WAWebVoipStackInterface",
    "WAWebVoipTabStateAtOfferStore",
    "WAWebVoipThreadPoolManagerRegistry",
    "WAWebVoipTransportFallbackTracker",
    "WAWebVoipVideoCameraCapture",
    "WAWebVoipVideoCaptureAndRendering",
    "WAWebVoipVideoCodecFallback",
    "WAWebVoipVideoEffectsCallStats",
    "WAWebVoipWaCallEnums",
    "WAWebVoipWasmHeapMonitor",
    "WAWebVoipWebCodecsEncoderCallStats",
    "WAWebVoipWebCodecsEncoderState",
    "WAWebVoipWebTransportCallSummary",
    "WAWebVoipWebTransportConnectionManager",
    "WAWebVoipWindowMetrics",
    "getErrorSafe",
    "nullthrows",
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
      M,
      w,
      A,
      F,
      O,
      B,
      W,
      q,
      U,
      V,
      H,
      G,
      z,
      j,
      K,
      Q,
      X,
      Y,
      J = 1;
    function Z(e) {
      return e === o("WAWebVoipWaCallEnums").CallState.None
        ? "None"
        : e === o("WAWebVoipWaCallEnums").CallState.Calling
          ? "Calling"
          : e === o("WAWebVoipWaCallEnums").CallState.PreacceptReceived
            ? "PreacceptReceived"
            : e === o("WAWebVoipWaCallEnums").CallState.ReceivedCall
              ? "ReceivedCall"
              : e === o("WAWebVoipWaCallEnums").CallState.AcceptSent
                ? "AcceptSent"
                : e === o("WAWebVoipWaCallEnums").CallState.AcceptReceived
                  ? "AcceptReceived"
                  : e === o("WAWebVoipWaCallEnums").CallState.CallActive
                    ? "CallActive"
                    : e ===
                        o("WAWebVoipWaCallEnums").CallState.CallActiveElseWhere
                      ? "CallActiveElseWhere"
                      : e ===
                          o("WAWebVoipWaCallEnums").CallState
                            .ReceivedCallWithoutOffer
                        ? "ReceivedCallWithoutOffer"
                        : e === o("WAWebVoipWaCallEnums").CallState.Rejoining
                          ? "Rejoining"
                          : e === o("WAWebVoipWaCallEnums").CallState.Link
                            ? "Link"
                            : e ===
                                o("WAWebVoipWaCallEnums").CallState
                                  .ConnectedLonely
                              ? "ConnectedLonely"
                              : e ===
                                  o("WAWebVoipWaCallEnums").CallState.PreCalling
                                ? "PreCalling"
                                : e ===
                                    o("WAWebVoipWaCallEnums").CallState
                                      .CallStateEnding
                                  ? "CallStateEnding"
                                  : e ===
                                      o("WAWebVoipWaCallEnums").CallState
                                        .CallBCallStarting
                                    ? "CallBCallStarting"
                                    : e ===
                                        o("WAWebVoipWaCallEnums").CallState
                                          .Screening
                                      ? "Screening"
                                      : (function () {
                                          throw Error(
                                            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                                              e,
                                          );
                                        })();
    }
    var ee = null,
      te = null;
    function ne() {
      return {
        initStarted: !1,
        callIsActive: !1,
        relayListReceived: !1,
        cachedRelayListData: null,
      };
    }
    var re = ne(),
      oe = 90,
      ae = null,
      ie = null,
      le = null,
      se = 60,
      ue = 23,
      ce = null,
      de = null,
      me = null;
    function pe() {
      ((te = null), o("WAWebVoipWasmHeapMonitor").stopWasmHeapMonitor());
    }
    function _e(t, n) {
      if (
        t === o("WAWebVoipWaCallEnums").CallState.None ||
        t === o("WAWebVoipWaCallEnums").CallState.CallActiveElseWhere
      ) {
        pe();
        return;
      }
      if (
        !(
          te != null ||
          t === o("WAWebVoipWaCallEnums").CallState.CallStateEnding
        )
      ) {
        var a = n.callId;
        ((te = a),
          o("WAWebBackendApi")
            .frontendSendAndReceive("initializeVoipWasm")
            .then(function (e) {
              te === a && o("WAWebVoipWasmHeapMonitor").startWasmHeapMonitor(e);
            })
            .catch(function (t) {
              (te === a && (te = null),
                o("WALogger")
                  .WARN(
                    e ||
                      (e = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [WasmHeap] failed to start monitor",
                      ])),
                  )
                  .catching(r("getErrorSafe")(t)));
            }));
      }
    }
    function fe() {
      ae != null &&
        (window.clearTimeout(ae),
        (ae = null),
        (ie = null),
        o("WALogger").LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "voip: caller timeout cleared",
            ])),
        ));
    }
    async function ge(e, t, n) {
      if (e.type === "web") {
        var r =
          o("WAWebVoipCallStateUtils").isCallTerminal(t) ||
          o("WAWebVoipCallStateUtils").isCallActive(t);
        if (r) {
          (fe(), o("WAWebVoipCallStateUtils").isCallTerminal(t) && (le = null));
          return;
        }
        var a = o("WAWebVoipCallStateUtils").isCallOutgoing(t),
          i = n.isCaller === !0,
          l = n.isGroupCall === !0;
        if (o("WAWebVoipCallStateUtils").isCallScreening(t) && i && !l) {
          var s = n.callId;
          if (s == null || le === s) return;
          ((le = s), fe(), (ie = s));
          var m = await o(
            "WAWebVoipCallScreeningCaller",
          ).getScreeningTimeoutSec(e);
          if (
            ie !== s ||
            !o("WAWebVoipCallStateUtils").isCallScreening(
              o("WAWebVoipLocalCallStateStore").getLocalCallState(),
            )
          )
            return;
          he(s, m, e);
          return;
        }
        if (a && i && !l) {
          if (ae != null) return;
          var p = n.callId;
          if (p == null) {
            o("WALogger").LOG(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: caller timeout not set, callId is null",
                ])),
            );
            return;
          }
          ie = p;
          var _ = oe;
          try {
            var f = await e.getVoipParam("options.caller_timeout");
            if (f != null && f !== "") {
              var g = parseInt(f, 10);
              !isNaN(g) && g > 0 && (_ = g);
            }
          } catch (e) {
            o("WALogger").LOG(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: failed to get caller timeout param, using default: ",
                  "",
                ])),
              e,
            );
          }
          if (ie !== p) {
            o("WALogger").LOG(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: caller timeout skipped, state changed",
                ])),
            );
            return;
          }
          he(p, _, e);
        }
      }
    }
    function he(e, t, n) {
      (o("WALogger").LOG(
        m ||
          (m = babelHelpers.taggedTemplateLiteralLoose([
            "voip: setting caller timeout for outgoing call: ",
            "s",
          ])),
        t,
      ),
        (ae = window.setTimeout(function () {
          if (ie !== e) {
            o("WALogger").LOG(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: caller timeout fired but call ID changed, ignoring",
                ])),
            );
            return;
          }
          (o("WALogger").LOG(
            _ ||
              (_ = babelHelpers.taggedTemplateLiteralLoose([
                "voip: caller timeout fired, ending call",
              ])),
          ),
            (ae = null),
            (ie = null),
            Promise.resolve(
              n.endCall(o("WAWebVoipSignalingEnums").EndCallReason.Timeout, !0),
            ).catch(function (e) {
              o("WALogger")
                .ERROR(
                  f ||
                    (f = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: failed to end call on caller timeout",
                    ])),
                )
                .catching(r("getErrorSafe")(e));
            }));
        }, t * 1e3)));
    }
    function ye() {
      ce != null &&
        (window.clearTimeout(ce),
        (ce = null),
        (de = null),
        o("WALogger").LOG(
          g ||
            (g = babelHelpers.taggedTemplateLiteralLoose([
              "voip: callee ringing timeout cleared",
            ])),
        ));
    }
    function Ce(e) {
      var t = e.callInfo,
        n = e.callState,
        r = e.voipStackInterface;
      if (r.type === "web") {
        var a =
          o("WAWebVoipCallStateUtils").isCallTerminal(n) ||
          o("WAWebVoipCallStateUtils").isCallActive(n) ||
          o("WAWebVoipCallStateUtils").isCallConnecting(n);
        if (a) {
          (ye(), o("WAWebVoipCallStateUtils").isCallTerminal(n) && (me = null));
          return;
        }
        if (t.isCaller !== !0) {
          if (o("WAWebVoipCallStateUtils").isCallScreening(n)) {
            var i = t.callId;
            if (i == null || me === i) return;
            ((me = i),
              ye(),
              o("WAWebVoipCallScreeningCaller")
                .getScreeningTimeoutSec(r)
                .then(function (e) {
                  me !== i ||
                    ce != null ||
                    !o("WAWebVoipCallStateUtils").isCallScreening(
                      o("WAWebVoipLocalCallStateStore").getLocalCallState(),
                    ) ||
                    ve(t, e, r);
                }));
            return;
          }
          if (n === o("WAWebVoipWaCallEnums").CallState.ReceivedCall) {
            if (ce != null) return;
            ve(t, be(t.isGroupCall), r);
          }
        }
      }
    }
    function be(e) {
      return e ? ue : se;
    }
    function ve(e, t, n) {
      var a = e.callId;
      if (a == null) {
        o("WALogger").LOG(
          h ||
            (h = babelHelpers.taggedTemplateLiteralLoose([
              "voip: callee ringing timeout not set, callId is null",
            ])),
        );
        return;
      }
      ((de = a),
        o("WALogger").LOG(
          y ||
            (y = babelHelpers.taggedTemplateLiteralLoose([
              "voip: callee ringing timeout set: ",
              " (",
              "s)",
            ])),
          a,
          t,
        ),
        (ce = window.setTimeout(function () {
          if (de !== a) {
            o("WALogger").LOG(
              C ||
                (C = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: callee ringing timeout fired, callId changed",
                ])),
            );
            return;
          }
          (o("WALogger").LOG(
            b ||
              (b = babelHelpers.taggedTemplateLiteralLoose([
                "voip: callee ringing timeout fired: ",
                "",
              ])),
            a,
          ),
            (ce = null),
            (de = null),
            Promise.resolve(
              n.endCall(o("WAWebVoipSignalingEnums").EndCallReason.Timeout, !0),
            ).catch(function (e) {
              o("WALogger")
                .ERROR(
                  v ||
                    (v = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: failed to end call on callee ringing timeout",
                    ])),
                )
                .catching(r("getErrorSafe")(e));
            }),
            o("WAWebBackendApi").frontendFireAndForget("setCallState", {
              callState: o("WAWebVoipWaCallEnums").CallState.None,
              callInfo: e,
            }));
        }, t * 1e3)));
    }
    async function Se(e, t) {
      await (e === o("WAWebVoipWaCallEnums").CallEvent.CallStateChanged
        ? xe(t)
        : e === o("WAWebVoipWaCallEnums").CallEvent.SyncDevices
          ? o(
              "WAWebVoipHandleNativeCallEventCallLogHandlers",
            ).handleSyncDevices(t)
          : e === o("WAWebVoipWaCallEnums").CallEvent.CallEnding
            ? o(
                "WAWebVoipHandleNativeCallEventCallLogHandlers",
              ).handleCallEnding(t)
            : e ===
                o("WAWebVoipWaCallEnums").CallEvent.RejectedDecryptionFailure
              ? o(
                  "WAWebVoipHandleNativeCallEventCallLogHandlers",
                ).handleRejectedDecryptionFailure(t)
              : e === o("WAWebVoipWaCallEnums").CallEvent.UpdateJoinableCallLog
                ? o(
                    "WAWebVoipHandleNativeCallEventCallLogHandlers",
                  ).handleUpdateJoinableCallLog(t)
                : e === o("WAWebVoipWaCallEnums").CallEvent.CallMissed
                  ? o(
                      "WAWebVoipHandleNativeCallEventCallLogHandlers",
                    ).handleCallMissed(t)
                  : e === o("WAWebVoipWaCallEnums").CallEvent.Update1to1CallLog
                    ? o(
                        "WAWebVoipHandleNativeCallEventCallLogHandlers",
                      ).handleUpdate1to1CallLog(t)
                    : e === o("WAWebVoipWaCallEnums").CallEvent.RelayListUpdate
                      ? we(t)
                      : e ===
                          o("WAWebVoipWaCallEnums").CallEvent.FieldstatsReady
                        ? o(
                            "WAWebVoipHandleNativeCallEventFieldstatsHandlers",
                          ).handleFieldstatsReady(t)
                        : e ===
                              o("WAWebVoipWaCallEnums").CallEvent
                                .GroupInfoChanged ||
                            e ===
                              o("WAWebVoipWaCallEnums").CallEvent
                                .GroupParticipantLeft
                          ? o(
                              "WAWebVoipHandleNativeCallEventCallLinkHandlers",
                            ).handleGroupInfoChanged(t)
                          : e ===
                                o("WAWebVoipWaCallEnums").CallEvent
                                  .SelfVideoStateChanged ||
                              e ===
                                o("WAWebVoipWaCallEnums").CallEvent
                                  .PeerVideoStateChanged ||
                              e ===
                                o("WAWebVoipWaCallEnums").CallEvent
                                  .VideoStateChanged
                            ? o(
                                "WAWebVoipHandleNativeCallEventMediaHandlers",
                              ).handleVideoStateChanged(t)
                            : e ===
                                o("WAWebVoipWaCallEnums").CallEvent
                                  .PeerVideoPermissionChanged
                              ? o(
                                  "WAWebVoipHandleNativeCallEventMediaHandlers",
                                ).handlePeerVideoPermissionChanged(t)
                              : e ===
                                  o("WAWebVoipWaCallEnums").CallEvent
                                    .CallRejectReceived
                                ? o(
                                    "WAWebVoipHandleNativeCallEventCallLinkHandlers",
                                  ).handleCallRejectReceived(t)
                                : e ===
                                    o("WAWebVoipWaCallEnums").CallEvent
                                      .CallFatal
                                  ? o(
                                      "WAWebVoipHandleNativeCallEventCallLinkHandlers",
                                    ).handleCallFatal(t)
                                  : e ===
                                      o("WAWebVoipWaCallEnums").CallEvent
                                        .RTCPByeReceived
                                    ? o(
                                        "WAWebVoipHandleNativeCallEventCallLinkHandlers",
                                      ).handleRTCPByeReceived(t)
                                    : e ===
                                        o("WAWebVoipWaCallEnums").CallEvent
                                          .RelayBindsFailed
                                      ? o(
                                          "WAWebVoipHandleNativeCallEventCallLinkHandlers",
                                        ).handleRelayBindsFailed(t)
                                      : e ===
                                          o("WAWebVoipWaCallEnums").CallEvent
                                            .MuteStateChanged
                                        ? o(
                                            "WAWebVoipHandleNativeCallEventMediaHandlers",
                                          ).handleMuteStateChanged()
                                        : e ===
                                            o("WAWebVoipWaCallEnums").CallEvent
                                              .ReactionStateChanged
                                          ? o(
                                              "WAWebVoipHandleNativeCallEventMediaHandlers",
                                            ).handleReactionStateChanged(t)
                                          : e ===
                                              o("WAWebVoipWaCallEnums")
                                                .CallEvent.RaiseHandStateChanged
                                            ? o(
                                                "WAWebVoipHandleNativeCallEventMediaHandlers",
                                              ).handleRaiseHandStateChanged(t)
                                            : e ===
                                                o("WAWebVoipWaCallEnums")
                                                  .CallEvent
                                                  .SpeakerStatusChanged
                                              ? o(
                                                  "WAWebVoipHandleNativeCallEventMediaHandlers",
                                                ).handleSpeakerStatusChanged(t)
                                              : e ===
                                                  o("WAWebVoipWaCallEnums")
                                                    .CallEvent
                                                    .AudioDriverRestart
                                                ? o(
                                                    "WAWebVoipHandleNativeCallEventMediaHandlers",
                                                  ).handleAudioDriverRestart(t)
                                                : e ===
                                                    o("WAWebVoipWaCallEnums")
                                                      .CallEvent.ScreenShare
                                                  ? o(
                                                      "WAWebVoipHandleNativeCallEventMediaHandlers",
                                                    ).handleScreenShareStateChanged(
                                                      t,
                                                    )
                                                  : e ===
                                                      o("WAWebVoipWaCallEnums")
                                                        .CallEvent
                                                        .SelfCameraAutoOff
                                                    ? o(
                                                        "WAWebVoipHandleNativeCallEventMediaHandlers",
                                                      ).handleSelfCameraAutoOff(
                                                        t,
                                                      )
                                                    : e ===
                                                        o(
                                                          "WAWebVoipWaCallEnums",
                                                        ).CallEvent
                                                          .RxTrafficStopped
                                                      ? o(
                                                          "WAWebVoipErrorLogUpload",
                                                        ).recordCallReconnectingStateForLogs()
                                                      : e ===
                                                          o(
                                                            "WAWebVoipWaCallEnums",
                                                          ).CallEvent
                                                            .RxTrafficStateForPeerChanged
                                                        ? o(
                                                            "WAWebVoipHandleNativeCallEventCallLinkHandlers",
                                                          ).handleRxTrafficStateForPeerChanged(
                                                            t,
                                                          )
                                                        : e ===
                                                            o(
                                                              "WAWebVoipWaCallEnums",
                                                            ).CallEvent
                                                              .NetHealthStatusChangedV2
                                                          ? o(
                                                              "WAWebVoipHandleNativeCallEventCallLinkHandlers",
                                                            ).handleNetHealthStatusChanged(
                                                              t,
                                                            )
                                                          : e ===
                                                              o(
                                                                "WAWebVoipWaCallEnums",
                                                              ).CallEvent
                                                                .CallLinkStateChanged
                                                            ? o(
                                                                "WAWebVoipHandleNativeCallEventCallLinkHandlers",
                                                              ).handleCallLinkStateChanged(
                                                                t,
                                                              )
                                                            : e ===
                                                                o(
                                                                  "WAWebVoipWaCallEnums",
                                                                ).CallEvent
                                                                  .CallOfferNacked
                                                              ? o(
                                                                  "WAWebVoipHandleNativeCallEventCallLinkHandlers",
                                                                ).handleCallOfferNacked(
                                                                  t,
                                                                )
                                                              : e ===
                                                                    o(
                                                                      "WAWebVoipWaCallEnums",
                                                                    ).CallEvent
                                                                      .LinkQueryNacked ||
                                                                  e ===
                                                                    o(
                                                                      "WAWebVoipWaCallEnums",
                                                                    ).CallEvent
                                                                      .LinkJoinNacked
                                                                ? o(
                                                                    "WAWebVoipHandleNativeCallEventCallLinkHandlers",
                                                                  ).handleCallLinkNacked(
                                                                    t,
                                                                  )
                                                                : e ===
                                                                    o(
                                                                      "WAWebVoipWaCallEnums",
                                                                    ).CallEvent
                                                                      .LobbyNacked
                                                                  ? o(
                                                                      "WAWebVoipHandleNativeCallEventCallLinkHandlers",
                                                                    ).handleLobbyNacked(
                                                                      t,
                                                                    )
                                                                  : e ===
                                                                      o(
                                                                        "WAWebVoipWaCallEnums",
                                                                      )
                                                                        .CallEvent
                                                                        .LobbyTimeout
                                                                    ? o(
                                                                        "WAWebVoipHandleNativeCallEventCallLinkHandlers",
                                                                      ).handleLobbyTimeout()
                                                                    : e ===
                                                                        o(
                                                                          "WAWebVoipWaCallEnums",
                                                                        )
                                                                          .CallEvent
                                                                          .MuteRequestFailed
                                                                      ? o(
                                                                          "WAWebVoipHandleNativeCallEventCallLogHandlers",
                                                                        ).handleMuteRequestFailed()
                                                                      : e ===
                                                                          o(
                                                                            "WAWebVoipWaCallEnums",
                                                                          )
                                                                            .CallEvent
                                                                            .MutedByOthers
                                                                        ? o(
                                                                            "WAWebVoipHandleNativeCallEventCallLogHandlers",
                                                                          ).handleMutedByOthers(
                                                                            t,
                                                                          )
                                                                        : e ===
                                                                            o(
                                                                              "WAWebVoipWaCallEnums",
                                                                            )
                                                                              .CallEvent
                                                                              .WaitingRoomDenied
                                                                          ? void o(
                                                                              "WAWebVoipHandleNativeCallEventCallLinkHandlers",
                                                                            ).handleWaitingRoomDenied()
                                                                          : e ===
                                                                              o(
                                                                                "WAWebVoipWaCallEnums",
                                                                              )
                                                                                .CallEvent
                                                                                .WaitingRoomStateChanged
                                                                            ? void o(
                                                                                "WAWebVoipHandleNativeCallEventCallLinkHandlers",
                                                                              ).handleWaitingRoomStateChanged()
                                                                            : e ===
                                                                                o(
                                                                                  "WAWebVoipWaCallEnums",
                                                                                )
                                                                                  .CallEvent
                                                                                  .CallGridRankingChanged
                                                                              ? o(
                                                                                  "WAWebVoipHandleNativeCallEventCallLinkHandlers",
                                                                                ).handleCallGridRankingChanged()
                                                                              : e ===
                                                                                  o(
                                                                                    "WAWebVoipWaCallEnums",
                                                                                  )
                                                                                    .CallEvent
                                                                                    .UpdateVoipSettings
                                                                                ? o(
                                                                                    "WAWebVoipHandleNativeCallEventMediaHandlers",
                                                                                  ).handleUpdateVoipSettings()
                                                                                : e ===
                                                                                    o(
                                                                                      "WAWebVoipWaCallEnums",
                                                                                    )
                                                                                      .CallEvent
                                                                                      .UserRemoved
                                                                                  ? o(
                                                                                      "WAWebVoipHandleNativeCallEventCallLinkHandlers",
                                                                                    ).handleUserRemoved(
                                                                                      t,
                                                                                    )
                                                                                  : e ===
                                                                                      o(
                                                                                        "WAWebVoipWaCallEnums",
                                                                                      )
                                                                                        .CallEvent
                                                                                        .CallAutoConnect
                                                                                    ? ke(
                                                                                        t,
                                                                                      )
                                                                                    : e ===
                                                                                          o(
                                                                                            "WAWebVoipWaCallEnums",
                                                                                          )
                                                                                            .CallEvent
                                                                                            .BotReconfigureSuccess ||
                                                                                        e ===
                                                                                          o(
                                                                                            "WAWebVoipWaCallEnums",
                                                                                          )
                                                                                            .CallEvent
                                                                                            .AudioDeviceReady ||
                                                                                        e ===
                                                                                          o(
                                                                                            "WAWebVoipWaCallEnums",
                                                                                          )
                                                                                            .CallEvent
                                                                                            .BotEarlyConnect ||
                                                                                        e ===
                                                                                          o(
                                                                                            "WAWebVoipWaCallEnums",
                                                                                          )
                                                                                            .CallEvent
                                                                                            .MicrophoneDeviceReady ||
                                                                                        e ===
                                                                                          o(
                                                                                            "WAWebVoipWaCallEnums",
                                                                                          )
                                                                                            .CallEvent
                                                                                            .SpeakerDeviceReady ||
                                                                                        e ===
                                                                                          o(
                                                                                            "WAWebVoipWaCallEnums",
                                                                                          )
                                                                                            .CallEvent
                                                                                            .WearableAttributionStateChanged ||
                                                                                        e ===
                                                                                          o(
                                                                                            "WAWebVoipWaCallEnums",
                                                                                          )
                                                                                            .CallEvent
                                                                                            .RxTranscriptMsg ||
                                                                                        e ===
                                                                                          o(
                                                                                            "WAWebVoipWaCallEnums",
                                                                                          )
                                                                                            .CallEvent
                                                                                            .RemoveFailed ||
                                                                                        e ===
                                                                                          o(
                                                                                            "WAWebVoipWaCallEnums",
                                                                                          )
                                                                                            .CallEvent
                                                                                            .E2EEStatusChanged ||
                                                                                        e ===
                                                                                          o(
                                                                                            "WAWebVoipWaCallEnums",
                                                                                          )
                                                                                            .CallEvent
                                                                                            .WaitingRoomToggleAcked ||
                                                                                        e ===
                                                                                          o(
                                                                                            "WAWebVoipWaCallEnums",
                                                                                          )
                                                                                            .CallEvent
                                                                                            .WaitingRoomAdmitAcked ||
                                                                                        e ===
                                                                                          o(
                                                                                            "WAWebVoipWaCallEnums",
                                                                                          )
                                                                                            .CallEvent
                                                                                            .WaitingRoomDenyAcked ||
                                                                                        e ===
                                                                                          o(
                                                                                            "WAWebVoipWaCallEnums",
                                                                                          )
                                                                                            .CallEvent
                                                                                            .LinkQueryAcked
                                                                                      ? o(
                                                                                          "WAWebVoipHandleNativeCallEventCallLogHandlers",
                                                                                        ).handleNoOpEvent(
                                                                                          e,
                                                                                        )
                                                                                      : e ===
                                                                                          o(
                                                                                            "WAWebVoipWaCallEnums",
                                                                                          )
                                                                                            .CallEvent
                                                                                            .EncodeTargetFpsChanged
                                                                                        ? o(
                                                                                            "WAWebVoipHandleNativeCallEventMediaHandlers",
                                                                                          ).handleEncodeTargetFpsChanged(
                                                                                            t,
                                                                                          )
                                                                                        : e ===
                                                                                            o(
                                                                                              "WAWebVoipWaCallEnums",
                                                                                            )
                                                                                              .CallEvent
                                                                                              .EncodeParamsChanged
                                                                                          ? o(
                                                                                              "WAWebVoipHandleNativeCallEventMediaHandlers",
                                                                                            ).handleEncodeParamsChanged(
                                                                                              t,
                                                                                            )
                                                                                          : e ===
                                                                                              o(
                                                                                                "WAWebVoipWaCallEnums",
                                                                                              )
                                                                                                .CallEvent
                                                                                                .P2PTransportUpdate
                                                                                            ? o(
                                                                                                "WAWebVoipHandleNativeCallEventCallLinkHandlers",
                                                                                              ).handleP2PTransportUpdate(
                                                                                                t,
                                                                                              )
                                                                                            : e ===
                                                                                                o(
                                                                                                  "WAWebVoipWaCallEnums",
                                                                                                )
                                                                                                  .CallEvent
                                                                                                  .HandleGroupCallReminder
                                                                                              ? o(
                                                                                                  "WAWebVoipHandleNativeCallEventCallLinkHandlers",
                                                                                                ).handleGroupCallReminder(
                                                                                                  t,
                                                                                                )
                                                                                              : e ===
                                                                                                  o(
                                                                                                    "WAWebVoipWaCallEnums",
                                                                                                  )
                                                                                                    .CallEvent
                                                                                                    .LidCallerDisplayInfo
                                                                                                ? Re(
                                                                                                    t,
                                                                                                  )
                                                                                                : e ===
                                                                                                    o(
                                                                                                      "WAWebVoipWaCallEnums",
                                                                                                    )
                                                                                                      .CallEvent
                                                                                                      .VoiceChatWaveReceived
                                                                                                  ? Le(
                                                                                                      t,
                                                                                                    )
                                                                                                  : e ===
                                                                                                      o(
                                                                                                        "WAWebVoipWaCallEnums",
                                                                                                      )
                                                                                                        .CallEvent
                                                                                                        .LonelyStateTimeout
                                                                                                    ? o(
                                                                                                        "WAWebVoipHandleNativeCallEventVoiceChatHandlers",
                                                                                                      ).handleLonelyStateTimeout(
                                                                                                        t,
                                                                                                      )
                                                                                                    : e ===
                                                                                                        o(
                                                                                                          "WAWebVoipWaCallEnums",
                                                                                                        )
                                                                                                          .CallEvent
                                                                                                          .SwitchEntryPointChanged
                                                                                                      ? Ee(
                                                                                                          t,
                                                                                                        )
                                                                                                      : e ===
                                                                                                          o(
                                                                                                            "WAWebVoipWaCallEnums",
                                                                                                          )
                                                                                                            .CallEvent
                                                                                                            .CallTransferFailed
                                                                                                        ? Ie(
                                                                                                            t,
                                                                                                          )
                                                                                                        : e ===
                                                                                                            o(
                                                                                                              "WAWebVoipWaCallEnums",
                                                                                                            )
                                                                                                              .CallEvent
                                                                                                              .ScreeningTimeout
                                                                                                          ? o(
                                                                                                              "WAWebVoipCallScreeningCaller",
                                                                                                            ).handleScreeningTimeout()
                                                                                                          : null);
    }
    async function Re(e) {
      (o("WALogger").LOG(
        S ||
          (S = babelHelpers.taggedTemplateLiteralLoose([
            "voip: LidCallerDisplayInfo",
          ])),
      ),
        await o("WAWebVoipHandleLidCallerDisplayInfo")
          .handleWAWebVoipLidCallerDisplayInfoJson(e)
          .catch(function (e) {
            o("WALogger")
              .WARN(
                R ||
                  (R = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [LidCallerDisplayInfo] unhandled error",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("voip-lid-caller-display-info-failed");
          }));
    }
    async function Le(e) {
      var t = o("WAWebABProps").getABPropConfigValue(
          "group_calling_wave_receiving_enabled",
        ),
        n = o("WAWebVoipGatingUtils").isWebVoiceChatEnabled();
      if (!(!t && !n)) {
        var a = r("nullthrows")(
          await o("WAWebVoipStackInterface").getVoipStackInterface(),
        );
        if (a.type === "web") {
          var i = a.parsers.parseVoiceChatWaveReceivedData(e),
            l =
              i.silenceReason === "wave"
                ? t
                : i.silenceReason === "vc_wave" ||
                    i.silenceReason === "vc_wave_all"
                  ? n
                  : !1;
          if (l) {
            var s = i.callId,
              u = i.groupJid,
              c = i.senderWid;
            if (c == null) {
              o("WALogger")
                .WARN(
                  L ||
                    (L = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [wave] no sender jid; skip notif",
                    ])),
                )
                .sendLogs("voip-wave-no-sender");
              return;
            }
            o("WAWebBackendApi").frontendFireAndForget(
              "showVoiceChatWaveNotification",
              { senderWid: c, groupJid: u, callId: s },
            );
          }
        }
      }
    }
    async function Ee(e) {
      var t = r("nullthrows")(
          await o("WAWebVoipStackInterface").getVoipStackInterface(),
        ),
        n;
      try {
        n = t.parsers.parseSwitchEntryPointChangedData(e);
      } catch (e) {
        o("WALogger")
          .ERROR(
            E ||
              (E = babelHelpers.taggedTemplateLiteralLoose([
                "voip: SwitchEntryPointChanged: dropping unparseable event",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("voip-switch-entry-point-parse-failed");
        return;
      }
      (o("WALogger").LOG(
        k ||
          (k = babelHelpers.taggedTemplateLiteralLoose([
            "voip: SwitchEntryPointChanged rootCallId=",
            " enabled=",
            "",
          ])),
        n.rootCallId,
        String(n.enabled),
      ),
        o("WAWebBackendApi").frontendFireAndForget(
          "handleSwitchEntryPointChanged",
          { entryPointData: n },
        ));
    }
    async function ke(e) {
      var t,
        n = r("nullthrows")(
          (t = o("WAWebVoipStackInterface").getCachedVoipStackInterface()) !=
            null
            ? t
            : await o("WAWebVoipStackInterface").getVoipStackInterface(),
        ),
        a;
      try {
        a = n.parsers.parseCallAutoSwitchData(e);
      } catch (e) {
        o("WALogger")
          .ERROR(
            I ||
              (I = babelHelpers.taggedTemplateLiteralLoose([
                "voip: CallAutoSwitch: dropping unparseable event",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("voip-call-auto-switch-parse-failed");
        return;
      }
      if (a == null) {
        o("WALogger").LOG(
          T ||
            (T = babelHelpers.taggedTemplateLiteralLoose([
              "voip: CallAutoSwitch: event carries no call ids",
            ])),
        );
        return;
      }
      (o("WALogger").LOG(
        D ||
          (D = babelHelpers.taggedTemplateLiteralLoose([
            "voip: CallAutoSwitch oldCallId=",
            " currentCallId=",
            " reason=",
            "",
          ])),
        a.oldCallId,
        a.currentCallId,
        String(a.reason),
      ),
        !(
          a.reason ===
            o("WAWebVoipWaCallEnums").CallAutoSwitchReason.AutoConnect ||
          a.reason ===
            o("WAWebVoipWaCallEnums").CallAutoSwitchReason.LobbySwitch
        ) &&
          o("WAWebBackendApi").frontendFireAndForget("handleCallAutoSwitch", {
            autoSwitchData: a,
          }));
    }
    async function Ie(e) {
      var t = r("nullthrows")(
          await o("WAWebVoipStackInterface").getVoipStackInterface(),
        ),
        n;
      try {
        n = t.parsers.parseCallTransferFailedData(e);
      } catch (e) {
        o("WALogger")
          .ERROR(
            x ||
              (x = babelHelpers.taggedTemplateLiteralLoose([
                "voip: CallTransferFailed: dropping unparseable event",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("voip-call-transfer-failed-parse-failed");
        return;
      }
      (o("WALogger").LOG(
        $ ||
          ($ = babelHelpers.taggedTemplateLiteralLoose([
            "voip: CallTransferFailed rootCallId=",
            " failure=",
            "",
          ])),
        n.rootCallId,
        n.failure,
      ),
        o("WAWebBackendApi").frontendFireAndForget("handleCallTransferFailed", {
          failureData: n,
        }));
    }
    var Te = null;
    function De(e) {
      var t;
      if (
        !(
          e == null ||
          e === "" ||
          e === Te ||
          !o("WAWebCallUserJourneyGating").isCallUserJourneyLoggingEnabled()
        )
      ) {
        var n =
          (t = o("WAWebCallRandomIdStore").getCurrentCallRandomId()) != null
            ? t
            : o("WAWebCallRandomIdStore").getOrCreateCallRandomId(e);
        n != null &&
          (o("WAWebCallRandomIdStore").setCurrentCallRandomId(n),
          (Te = e),
          o("WAWebCallUserJourneyLogger").CallUserJourneyLogger.startCall(n));
      }
    }
    async function xe(e) {
      var t,
        n,
        a = r("nullthrows")(
          (t = o("WAWebVoipStackInterface").getCachedVoipStackInterface()) !=
            null
            ? t
            : await o("WAWebVoipStackInterface").getVoipStackInterface(),
        ),
        i = a.parsers.parseCallStateChangedData(e),
        l =
          (n = i.CallState) != null
            ? n
            : o("WAWebVoipWaCallEnums").CallState.None,
        s = i.call_info,
        u = o("WAWebVoipLocalCallStateStore").getLocalCallState();
      o("WAWebVoipLocalCallStateStore").setLocalCallState(l, s.callId);
      var c =
        o("WAWebVoipCallStateUtils").isCallTerminal(u) &&
        !o("WAWebVoipCallStateUtils").isCallTerminal(l);
      (c &&
        (o("WAWebVoipCleanupExperiment").exposeCleanupAtCallStart(a),
        o("WAWebVoipE2eeTypeStore").resetInProgressCall(),
        o("WAWebVoipCameraFingerprintLogging").resetCameraFingerprintLogging(),
        o("WAWebVoipHardwareInfo").ensureHardwareInfoDetected(),
        o("WAWebVoipErrorLogUpload").resetReconnectingStateForNewCall(),
        o("WAWebVoipVideoCodecFallback").startCallForVideoCodecFallback(),
        o(
          "WAWebVoipWebCodecsEncoderCallStats",
        ).resetWebCodecsEncoderCallStatsForNewCall(),
        o(
          "WAWebVoipVideoEffectsCallStats",
        ).resetVideoEffectsCallStatsForNewCall(self.performance.now()),
        o("WAWebVoipTransportFallbackTracker").resetFallbackTracker(),
        o(
          "WAWebVoipSctpFallbackFamilyOutcome",
        ).resetSctpFallbackFamilyOutcome(),
        o(
          "WAWebVoipWebTransportConnectionManager",
        ).resetFallbackStateForNewCall(),
        o("WAWebCallRandomIdStore").clearCurrentCallRandomId(),
        o("WAWebVoipIncomingCallUiActionStore").resetIncomingCallUiAction(),
        o("WAWebVoipAppInBgWhenCallStartsStore").resetAppInBgWhenCallStarts(),
        o("WAWebVoipCallReachabilityStore").resetCallReachability(),
        o("WAWebVoipCallEnterPipModeCountStore").resetCallEnterPipModeCount(),
        o(
          "WAWebVoipVideoCameraCapture",
        ).WAWebVoipVideoCameraCapture.recordCallStart(),
        o("WAWebVoipOwnDeviceJids").refreshOwnOtherDeviceJidsForCallTransfer(
          a,
        )),
        o(
          "WAWebVoipAppInBgWhenCallStartsStore",
        ).maybeRecordAppInBgWhenCallStarts(u, l),
        o("WAWebVoipCallReachabilityStore").maybeRecordCallReachability(u, l),
        o("WAWebVoipLastCallRecorder").maybeRecordLastCall(u, l),
        o(
          "WAWebVoipCallStartUnifiedSessionStore",
        ).maybeRecordCallStartUnifiedSessionId(
          u,
          l,
          typeof s.callId == "string" ? s.callId : null,
        ),
        o("WAWebVoipCallStateUtils").isCallTerminal(l)
          ? ((Te = null), $e())
          : De(typeof s.callId == "string" ? s.callId : null),
        !o("WAWebVoipCallStateUtils").isCallTerminal(u) &&
          o("WAWebVoipCallStateUtils").isCallTerminal(l) &&
          (o("WAWebVoipFocusTracker").stopVoipFocusTracking(),
          o("WAWebVoipTransportFallbackTracker").finalizeFallbackOutcome(),
          o("WAWebVoipGatingUtils").resetWebTransportFallbackState(),
          o(
            "WAWebVoipSctpFallbackFamilyOutcome",
          ).reportSctpFallbackFamilyOutcome(),
          o(
            "WAWebVoipSctpConnectionManager",
          ).resetWebTransportSctpWarmStandbyAtCallBoundary(),
          o("WAWebVoipRelayReachability").resetRelayReachability(),
          o("WAWebCallUserJourneyLogger").CallUserJourneyLogger.clearCall()),
        l !== u && o("WAWebVoipRelayReachability").noteCallStateChanged(),
        o(
          "WAWebVoipRelayReachabilityOutcomes",
        ).noteCallStateForUnreachableOutcomes(u, l),
        u === o("WAWebVoipWaCallEnums").CallState.CallActive &&
          l === o("WAWebVoipWaCallEnums").CallState.ConnectedLonely &&
          (o("WAWebVoipWebTransportConnectionManager").closeAllConnections(!1),
          o("WAWebVoipSctpConnectionManager").closeAllRelayConnections()),
        o("WAWebCallUserJourneyLogger").CallUserJourneyLogger.setCallConnected(
          o("WAWebVoipCallStateUtils").isCallConnected(l),
        ),
        o(
          "WAWebVoipVideoCodecFallback",
        ).onCallConnectionChangedForVideoCodecFallback(
          o("WAWebVoipCallStateUtils").isCallConnected(l),
        ),
        o("WAWebVoipOneOnOneJoinableCall").maybeLogOneOnOneJoinableCall(
          u,
          l,
          s,
        ),
        o("WAWebCallUserJourneyLogger").CallUserJourneyLogger.setGroupCall(
          s.isGroupCall === !0,
        ),
        o("WAWebCallUserJourneyLogger").CallUserJourneyLogger.setVideoCall(
          s.videoEnabled === !0,
        ),
        o(
          "WAWebCallUserJourneyLogger",
        ).CallUserJourneyLogger.setConnectedParticipants(Pe(s)),
        o("WAWebVoipCallStateUtils").isCallTerminal(l) ||
          (o("WAWebVoipDtlsCertCallRegistration").syncDtlsCertCall(s.callId),
          o("WAWebVoipCalleeOfferToRingStore").dropCalleeOfferToRingOfOtherCall(
            s.callId,
          ),
          o("WAWebVoipTabStateAtOfferStore").dropTabStateAtOfferOfOtherCall(
            s.callId,
          ),
          o(
            "WAWebVoipIncomingCallNotificationStateStore",
          ).dropIncomingCallNotificationStateOfOtherCall(s.callId),
          o("WAWebVoipLobbyVisibilityStore").dropLobbyVisibilityOfOtherCall(
            s.callId,
          ),
          o("WAWebVoipOfferAckLatencyStore").dropOfferAckLatencyOfOtherCall(
            s.callId,
          ),
          o("WAWebVoipE2eeTypeStore").noteInProgressCall(s.callId)));
      var d = o("WAWebVoipGatingUtils").isWebTransportEnabled();
      o("WAWebVoipGatingUtils").markCurrentCallAsGroup(s.isGroupCall === !0);
      var m =
        s.isGroupCall === !0 &&
        d &&
        !o("WAWebVoipGatingUtils").isWebTransportEnabled();
      if (
        (Me(c, u, typeof s.callId == "string" ? s.callId : null),
        o("WAWebVoipWebTransportCallSummary").recordWtCallState(l),
        Ne(c),
        l === o("WAWebVoipWaCallEnums").CallState.AcceptSent ||
        l === o("WAWebVoipWaCallEnums").CallState.AcceptReceived
          ? (o("WAWebVoipSctpIceTcpFallback").noteIceTcpFallbackCallAccepted(),
            o("WAWebVoipGatingUtils").isWebTransportEnabled() &&
              o("WAWebVoipWebTransportConnectionManager").handleCallAccepted())
          : o("WAWebVoipGatingUtils").isWebTransportEnabled() &&
            o("WAWebVoipWebTransportConnectionManager").handleCallLeftRinging(
              u,
              l,
            ),
        m)
      ) {
        (o("WALogger").LOG(
          P ||
            (P = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [gating] group call detected, moving relay traffic to SCTP",
            ])),
        ),
          o("WAWebVoipWebTransportCallSummary").recordWtCallEligibility(
            o("WAWebVoipGatingUtils").isWebTransportConfigured(),
            !1,
          ),
          c ||
            (o("WAWebVoipWebTransportCallSummary").recordWtFallbackTriggered(
              l,
              o("WAWebVoipWebTransportCallSummary").WtFallbackReason
                .GroupCallDisabled,
            ),
            o("WAWebVoipTransportFallbackTracker").markFallbackTriggered()),
          o("WAWebVoipWebTransportConnectionManager").closeAllConnections(!1));
        var p = re.cachedRelayListData;
        p != null &&
          (o("WAWebVoipTransportFallbackTracker").markFallbackSctpStarted(),
          o(
            "WAWebVoipSctpConnectionManager",
          ).cleanupWebTransportSctpWarmStandby(),
          o("WAWebVoipSctpConnectionManager")
            .handleRelayListUpdate(p)
            .catch(function (e) {
              o("WALogger")
                .ERROR(
                  N ||
                    (N = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [gating] SCTP relay list replay failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e));
            }));
      }
      (ge(a, l, s).catch(function (e) {
        o("WALogger")
          .ERROR(
            M ||
              (M = babelHelpers.taggedTemplateLiteralLoose([
                "voip: handleCallerTimeout failed",
              ])),
          )
          .catching(r("getErrorSafe")(e));
      }),
        Ce({ callInfo: s, callState: l, voipStackInterface: a }),
        o("WAWebVoipCallScreeningCaller")
          .maybeStartCallerScreeningRecording({
            callId: typeof s.callId == "string" ? s.callId : null,
            callState: l,
            isCaller: s.isCaller === !0,
            isAutoScreened: s.isAutoScreened,
            previousCallState: u,
            voipStackInterface: a,
          })
          .catch(function (e) {
            o("WALogger")
              .ERROR(
                w ||
                  (w = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: maybeStartCallerScreeningRecording failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e));
          }),
        o("WAWebVoipCallScreeningCaller").maybeStopScreeningPrompt({
          callState: l,
          previousCallState: u,
          voipStackInterface: a,
        }));
      var _ = o(
        "WAWebVoipThreadPoolManagerRegistry",
      ).getVoipThreadPoolManager();
      (_ == null ||
        _.onCallStateChanged(l, s.videoEnabled === !0, s.isGroupCall === !0),
        a.type === "web" && _e(l, s),
        o("WAWebVoipCallStateUtils").isCallTerminal(l) ||
          (o("WAWebBackendApi").frontendFireAndForget("startAnrTracking", {}),
          o("WAWebBackendApi").frontendFireAndForget(
            "startActivityTracking",
            {},
          ),
          o("WAWebBackendApi").frontendFireAndForget(
            "startUiActivityTracking",
            {},
          )));
      var f = Z(l);
      if (
        (o("WAWebBackendApi").frontendFireAndForget(
          "trackVoipCallStateChange",
          { stateName: f },
        ),
        o("WAWebBackendApi").frontendFireAndForget("setCallState", {
          callState: l,
          callInfo: i.call_info,
        }),
        l === o("WAWebVoipWaCallEnums").CallState.CallActive)
      ) {
        o("WAWebVoipCameraFingerprintLogging").maybeLogCameraFingerprint(
          s.videoEnabled === !0,
          a.type === "web",
        );
        try {
          var g = i.call_info.callId;
          ee = g;
          var h = o("WAWebABProps").getABPropConfigValue(
              "web_voip_dynamic_thread_preallocate_count",
            ),
            y = o("WAWebVoipGatingUtils").isWebKitBrowser(),
            C =
              h > 0 && !y
                ? h
                : "disabled(webkit=" + String(y) + ", count=" + h + ")",
            b = o("WAWebABProps").getABPropConfigValue(
              "enable_web_voip_proxy_and_sctp_workers",
            ),
            v = !0,
            S = o("WAWebABProps").getABPropConfigValue(
              "web_calling_perf_optimizations_bitmask",
            ),
            R = o("WAWebABProps").getABPropConfigValue(
              "web_voip_audio_capture_impl",
            ),
            L = o("WAWebABProps").getABPropConfigValue(
              "web_voip_audio_playback_impl",
            );
          (o("WALogger").LOG(
            A ||
              (A = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [CallActive] proxySctp=",
                " avSync=",
                " dynFps=",
                " perfBits=",
                "",
              ])),
            b,
            !0,
            v,
            S,
          ),
            o("WALogger").LOG(
              F ||
                (F = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [CallActive] abprops audioCap=",
                  " audioPlay=",
                  " dynPool=",
                  "",
                ])),
              R,
              L,
              C,
            ),
            o("WAWebVoipCrashRecovery").markCallActive(g),
            o("WAWebVoipCrashRecovery").registerGracefulExitHandler(g),
            o("WAWebVoipFocusTracker").startVoipFocusTracking(),
            o("WAWebBackendApi").frontendFireAndForget(
              "reloadVideoEnhancement",
              {},
            ),
            a.type === "web" &&
              o("WAWebBackendApi")
                .frontendSendAndReceive("initializeVoipWasm")
                .then(function (e) {
                  ee === g &&
                    o("WAWebVoipPersistentFS").startPeriodicVoipSync(e);
                })
                .catch(function (e) {
                  o("WALogger")
                    .ERROR(
                      O ||
                        (O = babelHelpers.taggedTemplateLiteralLoose([
                          "voip: [IDBFS] Failed to start periodic sync",
                        ])),
                    )
                    .catching(r("getErrorSafe")(e));
                }),
            o("WAWebVoipBrowserMetrics").startBrowserMetrics(),
            o("WAWebVoipWindowMetrics").startWindowMetrics(),
            o("WAWebVoipBatteryDiagnostics").startBatteryDiagnostics(),
            (re.callIsActive = !0));
          var E = s.linkToken != null && s.linkToken !== "";
          (E &&
            s.videoEnabled &&
            a.type === "web" &&
            a.broadcastVideoState().catch(function (e) {
              o("WALogger")
                .WARN(
                  B ||
                    (B = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [CallActive] broadcastVideoState for call link failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e));
            }),
            Fe().catch(function (e) {
              var t = r("getErrorSafe")(e);
              o("WALogger")
                .WARN(
                  W ||
                    (W = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: initP2PConnectionIfEnabled failed: ",
                      "",
                    ])),
                  t.message,
                )
                .catching(t);
            }));
        } catch (e) {
          o("WALogger")
            .WARN(
              q ||
                (q = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [CallActive] backend setup failed",
                ])),
            )
            .catching(r("getErrorSafe")(e));
        }
      }
      var k = o("WAWebVoipCallStateUtils").isCallTerminal(l);
      if (
        (k &&
          i.call_info.callDuration === 0 &&
          o(
            "WAWebVoipHandleNativeCallEventFieldstatsHandlers",
          ).requestStoredFieldstatsSend(),
        l === o("WAWebVoipWaCallEnums").CallState.CallStateEnding &&
          (o("WAWebVoipErrorLogUpload").captureWamCallResult(e),
          o("WAWebVoipP2PConnectionManager").cleanupP2PConnection(),
          (re.callIsActive = !1),
          o("WAWebVoipSctpIceTcpFallback").resetIceTcpFallback()),
        l === o("WAWebVoipWaCallEnums").CallState.None)
      ) {
        (o("WAWebVoipQplHelpers").voipEndCallQplAddPoint(
          o("WAWebVoipQplHelpers").VoipEndCallQplPoint.CLEANUP_START,
        ),
          o("WAWebVoipErrorLogUpload").captureWamCallResult(e));
        var I = ee != null ? ee : "unknown";
        ((ee = null),
          o("WAWebVoipFocusTracker").stopVoipFocusTracking(),
          o("WAWebVoipCallWindowMode").resetCallWindowMode(),
          o("WAWebVoipCrashRecovery").clearExitMarkers(I),
          o("WAWebVoipCrashRecovery").unregisterGracefulExitHandler(),
          o("WAWebVoipPersistentFS").stopPeriodicVoipSync(),
          o("WAWebVoipBrowserMetrics").stopBrowserMetrics(),
          o("WAWebVoipWindowMetrics").stopWindowMetrics(),
          o("WAWebVoipWebTransportConnectionManager").prepareForEndCall(),
          o("WAWebVoipWebTransportConnectionManager").closeAllConnections(),
          o(
            "WAWebVoipDtlsCertCallRegistration",
          ).endDtlsCertCallForRegisteredCall(),
          o("WAWebVoipSctpConnectionManager").cleanupAllConnections(),
          o("WAWebVoipGatingUtils").markCurrentCallAsFna(!1),
          o("WAWebVoipP2PConnectionManager").cleanupP2PConnection(),
          (re = ne()),
          o("WAWebBackendApi").frontendFireAndForget(
            "cleanupPrewarmedCamera",
            {},
          ),
          o("WAWebBackendApi").frontendFireAndForget("disableAVSync", {}),
          o("WAWebBackendApi").frontendFireAndForget(
            "resetVideoEnhancementState",
            {},
          ),
          o(
            "WAWebVoipVideoCameraCapture",
          ).WAWebVoipVideoCameraCapture.recordCallEnd(),
          o("WAWebVoipVideoCodecFallback").endCallForVideoCodecFallback(),
          o(
            "WAWebVoipVideoCameraCapture",
          ).WAWebVoipVideoCameraCapture.scheduleCallEndCameraRelease(),
          o(
            "WAWebVoipHeldCallMicrophone",
          ).releaseMicrophoneKeptForNextCapture(),
          o("WAWebVoipAudioCaptureBase").scheduleCallEndMicRelease(),
          o("WAWebVoipVideoCaptureAndRendering").releaseDesktopStreamJS(),
          a.type === "web" &&
            o(
              "WAWebVoipHandleNativeCallEventFieldstatsHandlers",
            ).syncVoipPersistentFSWithIdleCallback(),
          o("WAWebVoipWebCodecsEncoderState").resetWebCodecsEncoderState(),
          o(
            "WAWebVoipHandleNativeCallEventCallLinkHandlers",
          ).resetCallLinkHandlerState(),
          o("WAWebVoipErrorLogUpload").maybeUploadReconnectingLogs(),
          o("WAWebVoipErrorLogUpload").maybeUploadErrorLogs(),
          o("WAWebVoipQplHelpers").voipEndCallQplAddPoint(
            o("WAWebVoipQplHelpers").VoipEndCallQplPoint.CLEANUP_END,
          ),
          o("WAWebVoipQplHelpers").endVoipEndCallQplSuccess());
      }
    }
    function $e() {
      o(
        "WAWebVoipInitEventEmitter",
      ).VoipInitEventEmitter.clearVoipStackUnresponsive();
    }
    function Pe(e) {
      var t = e.participants;
      return t == null
        ? null
        : t.filter(function (e) {
            return (
              e.state ===
              o("WAWebVoipWaCallEnums").CallParticipantState.Connected
            );
          }).length;
    }
    function Ne(e) {
      e &&
        o(
          "WAWebVoipWebTransportConnectionManager",
        ).resolvePendingFastSetupForNewCall(
          o("WAWebVoipGatingUtils").isWebTransportEnabled(),
        );
    }
    function Me(e, t, n) {
      if (e) {
        (o("WAWebVoipWebTransportCallSummary").resetWtCurrentCallActivity(
          n,
          t === o("WAWebVoipWaCallEnums").CallState.None,
        ),
          o("WAWebVoipWebTransportCallSummary").recordWtCallEligibility(
            o("WAWebVoipGatingUtils").isWebTransportConfigured(),
            o("WAWebVoipGatingUtils").isWebTransportEnabled(),
          ));
        return;
      }
      n != null &&
        o("WAWebVoipWebTransportCallSummary").updateWtCurrentCallId(n);
    }
    async function we(e) {
      var t,
        n = r("nullthrows")(
          (t = o("WAWebVoipStackInterface").getCachedVoipStackInterface()) !=
            null
            ? t
            : await o("WAWebVoipStackInterface").getVoipStackInterface(),
        ),
        a = n.parsers.parseRelayListUpdateData(e),
        i = a.relays.some(function (e) {
          return e.addresses.some(function (e) {
            return e.port === 3478 || e.port_v6 === 3478;
          });
        });
      (i && r("WAWebODS").incr("web.call.relay.port_3478"),
        o("WAWebVoipGatingUtils").isWebTransportEnabled()
          ? (o("WAWebVoipWebTransportConnectionManager").handleRelayListUpdate(
              a,
            ),
            o("WAWebVoipGatingUtils").isWebTransportEnabled() &&
              o("WAWebVoipGatingUtils").isWebTransportFastSetupEnabled() &&
              o("WAWebVoipSctpConnectionManager")
                .handleRelayListUpdate(a, {
                  connectionLimit: J,
                  webTransportWarmStandby: !0,
                })
                .catch(function (e) {
                  o("WALogger")
                    .ERROR(
                      U ||
                        (U = babelHelpers.taggedTemplateLiteralLoose([
                          "voip: [WebTransport] SCTP warm standby setup failed",
                        ])),
                    )
                    .catching(r("getErrorSafe")(e));
                }))
          : (o("WAWebVoipTransportFallbackTracker").markFallbackSctpStarted(),
            await o("WAWebVoipSctpConnectionManager").handleRelayListUpdate(a)),
        (re.cachedRelayListData = a),
        (re.relayListReceived = !0),
        Fe().catch(function (e) {
          var t = r("getErrorSafe")(e);
          o("WALogger")
            .WARN(
              V ||
                (V = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: initP2PConnectionIfEnabled failed: ",
                  "",
                ])),
              t.message,
            )
            .catching(t);
        }));
    }
    function Ae() {
      re.initStarted &&
        (o("WALogger").LOG(
          H ||
            (H = babelHelpers.taggedTemplateLiteralLoose([
              "voip: peer ICE restart detected, rebuilding P2P connection",
            ])),
        ),
        o("WAWebVoipP2PConnectionManager").cleanupP2PConnection(),
        (re.initStarted = !1),
        Fe().catch(function (e) {
          var t = r("getErrorSafe")(e);
          o("WALogger")
            .WARN(
              G ||
                (G = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: P2P re-init after peer ICE restart failed: ",
                  "",
                ])),
              t.message,
            )
            .catching(t);
        }));
    }
    async function Fe() {
      if (!(re.initStarted || !re.callIsActive || !re.relayListReceived)) {
        re.initStarted = !0;
        try {
          await Oe();
        } catch (e) {
          throw ((re.initStarted = !1), e);
        }
      }
    }
    async function Oe() {
      var e = r("nullthrows")(
        await o("WAWebVoipStackInterface").getVoipStackInterface(),
      );
      if (e.type === "web") {
        o("WAWebBackendApi").frontendFireAndForget("trackVoipActivity", {
          activity: "get_call_info",
          details: "p2p_init",
        });
        var t = await e.getCallInfo();
        if (t === "") {
          (o("WALogger").LOG(
            z ||
              (z = babelHelpers.taggedTemplateLiteralLoose([
                "voip: initP2PConnectionIfEnabled: Failed to get call info",
              ])),
          ),
            (re.initStarted = !1));
          return;
        }
        var n = e.parsers.parseCallInfo(t);
        if (n.isGroupCall) {
          re.initStarted = !1;
          return;
        }
        var a = n.callId,
          i = n.isCaller;
        if (
          (await o("WAWebVoipP2PConnectionManager").refreshP2PEnablement(a),
          !o("WAWebVoipP2PConnectionManager").isP2PEnabled())
        ) {
          o("WALogger").LOG(
            j ||
              (j = babelHelpers.taggedTemplateLiteralLoose([
                "voip: initP2PConnectionIfEnabled: P2P disabled for callId=",
                "",
              ])),
            a,
          );
          return;
        }
        var l = n.participants.find(function (e) {
            return e.isSelf !== !0;
          }),
          s =
            (l == null ? void 0 : l.devicePlatform) ===
            o("WAWebVoipWaCallEnums").ClientPlatform.Web;
        if (
          !i &&
          n.peerJid != null &&
          (await o("WAWebVoipContactUtils").isCallerNotContact(n.peerJid))
        ) {
          o("WALogger").LOG(
            K ||
              (K = babelHelpers.taggedTemplateLiteralLoose([
                "voip: initP2PConnectionIfEnabled: non-contact, P2P gated ",
                "",
              ])),
            a,
          );
          return;
        }
        if (!re.callIsActive) {
          re.initStarted = !1;
          return;
        }
        o("WALogger").LOG(
          Q ||
            (Q = babelHelpers.taggedTemplateLiteralLoose([
              "voip: initP2PConnectionIfEnabled: callId=",
              ", isCaller=",
              ", isPeerWebBrowser=",
              "",
            ])),
          a,
          String(i),
          String(s),
        );
        var u = function (n, i, l, s, u) {
            e.sendWebP2PTransport(a, n, i, l, s, u).catch(function (e) {
              o("WALogger")
                .ERROR(
                  X ||
                    (X = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: sendWebP2PTransport failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e));
            });
          },
          c = 10,
          d = new Set();
        if (re.cachedRelayListData == null) {
          o("WALogger").ERROR(
            Y ||
              (Y = babelHelpers.taggedTemplateLiteralLoose([
                "voip: initP2PConnectionIfEnabled: cachedRelayListData null",
              ])),
          );
          return;
        }
        var m = re.cachedRelayListData;
        for (var p of m.relays) {
          if (d.size >= c) break;
          for (var _ of p.addresses) {
            if (d.size >= c) break;
            (_.ipv4 != null &&
              _.port != null &&
              d.add("stun:" + _.ipv4 + ":" + _.port),
              d.size < c &&
                _.ipv6 != null &&
                _.port_v6 != null &&
                d.add("stun:[" + _.ipv6 + "]:" + _.port_v6));
          }
        }
        var f = Array.from(d, function (e) {
          return { urls: e };
        });
        (o("WAWebVoipP2PConnectionManager").registerOnPeerIceRestart(Ae),
          await o("WAWebVoipP2PConnectionManager").initP2PConnection(
            i,
            s,
            f,
            u,
          ));
      }
    }
    l.handleWAWebVoipNativeCallEvent = Se;
  },
  98,
);
