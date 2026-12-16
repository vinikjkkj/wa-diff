__d(
  "WAWebVoipHandleNativeCallEventFieldstatsHandlers",
  [
    "WACustomError",
    "WALogger",
    "WAPromiseDelays",
    "WAWebBackendApi",
    "WAWebBrowserApi",
    "WAWebCallRandomIdStore",
    "WAWebCallUserJourneyGating",
    "WAWebCallWamEvent",
    "WAWebJoinableCallWamEvent",
    "WAWebODS",
    "WAWebPonyfillsIdleCallback",
    "WAWebReleaseToEventLoop",
    "WAWebVoipAppInBgWhenCallStartsStore",
    "WAWebVoipBatteryDiagnostics",
    "WAWebVoipBrowserMetrics",
    "WAWebVoipCallEnterPipModeCountStore",
    "WAWebVoipCallFromUiStore",
    "WAWebVoipCallRatingStore",
    "WAWebVoipCallReachabilityStore",
    "WAWebVoipCallStartUnifiedSessionStore",
    "WAWebVoipCalleeOfferToRingStore",
    "WAWebVoipClosedTabCallRingFields",
    "WAWebVoipCrashRecovery",
    "WAWebVoipDeviceClassUtils",
    "WAWebVoipErrorLogUpload",
    "WAWebVoipFieldstatsRows",
    "WAWebVoipFocusTracker",
    "WAWebVoipGatingUtils",
    "WAWebVoipHardwareInfo",
    "WAWebVoipIncomingCallNotificationStateStore",
    "WAWebVoipIncomingCallUiActionStore",
    "WAWebVoipIncomingOfferReceivedWallClockStore",
    "WAWebVoipInitEventEmitter",
    "WAWebVoipJsonParserPayloads",
    "WAWebVoipLabMetricsFile",
    "WAWebVoipLobbyEntryPointStore",
    "WAWebVoipLobbyVisibilityStore",
    "WAWebVoipLocalCallStateStore",
    "WAWebVoipMainThreadLockFixes",
    "WAWebVoipMainThreadLockMarker",
    "WAWebVoipMainThreadLockODS",
    "WAWebVoipOfferAckLatencyStore",
    "WAWebVoipOffloadedCleanupQueue",
    "WAWebVoipPersistentFS",
    "WAWebVoipRecentRpcMethods",
    "WAWebVoipStackInterface",
    "WAWebVoipTabStateAtOfferStore",
    "WAWebVoipVideoEffectsFieldstats",
    "WAWebVoipVideoEncoderFieldstats",
    "WAWebVoipVideoEncoderType",
    "WAWebVoipWaCallEnums",
    "WAWebVoipWebTransportCallSummary",
    "WAWebVoipWindowMetrics",
    "WAWebWamEnumCallSide",
    "WAWebWamEnumFieldStatsRowType",
    "WAWebWamEnumLobbyEntryPointType",
    "getErrorSafe",
    "isEmptyObject",
    "justknobx",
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
      G = 0,
      z = 6,
      j = 10,
      K = 15,
      Q = 17,
      X = 3e4,
      Y = 15e3,
      J = 5e3,
      Z = 3e4,
      ee = 0,
      te = 2e3,
      ne = 2e3,
      re = 5e3;
    function oe() {
      return o("WAWebVoipGatingUtils").isGuestViewer() ? Y : X;
    }
    var ae = new WeakSet(),
      ie = new WeakMap(),
      le = new WeakMap(),
      se = null,
      ue = null;
    async function ce(e, t) {
      var n = o("WAWebBrowserApi").getNumCpu(),
        r = o("WAWebBrowserApi").getMemClass(),
        a = r != null ? Math.round(r / 1e3) : null,
        i = o("WAWebVoipDeviceClassUtils").computeDeviceClass(n, a),
        l = babelHelpers.extends({}, e);
      (n != null && (l.numCpuCores = n),
        a != null && (l.totalMemoryGb = a),
        i != null && (l.deviceClass = i),
        (l = de(l)),
        (l = me(l, t)));
      var s = o("WAWebVoipFocusTracker").snapshotFocusStats();
      s != null && (l = babelHelpers.extends({}, l, s));
      var u = o("WAWebVoipBrowserMetrics").snapshotBrowserMetrics();
      u != null && (l = babelHelpers.extends({}, l, u));
      var c = o("WAWebVoipWindowMetrics").snapshotWindowMetrics();
      c != null && (l = babelHelpers.extends({}, l, c));
      var d = o("WAWebVoipBatteryDiagnostics").snapshotBatteryDiagnostics();
      (d != null && (l = babelHelpers.extends({}, l, d)), pe());
      var m = await o("WAWebBackendApi").frontendSendAndReceive(
        "consumeAudioPlaybackMetrics",
      );
      m != null && (l = babelHelpers.extends({}, l, m));
      var p = await o("WAWebBackendApi").frontendSendAndReceive(
        "consumeAudioCaptureMetrics",
      );
      return (p != null && (l = babelHelpers.extends({}, l, p)), l);
    }
    function de(e) {
      var t = o("WAWebVoipHardwareInfo").getCachedHardwareInfo(),
        n = babelHelpers.extends({}, e);
      return (
        t.cpuArch != null && (n.cpuArch = t.cpuArch),
        t.gpuName != null && (n.gpuName = t.gpuName),
        t.gpuVendor != null && (n.gpuVendor = t.gpuVendor),
        t.gpuCount != null && (n.gpuCount = t.gpuCount),
        n
      );
    }
    function me(e, t) {
      if (t == null) return babelHelpers.extends({}, e);
      var n = babelHelpers.extends({}, e, {
        webTransportUsed: t.relayTrafficSent,
        webTransportConnectAttempted: t.connectAttempted,
        webTransportConnectOpened: t.connectOpened,
        webTransportRelayTrafficSent: t.relayTrafficSent,
        webTransportFallbackTriggered: t.fallbackTriggered,
        webTransportFallbackPhase: t.fallbackPhase,
        webTransportFallbackReason: t.fallbackReason,
        webTransportFallbackSinceCallStartMs: t.fallbackSinceCallStartMs,
        webTransportFallbackSinceAcceptMs: t.fallbackSinceAcceptMs,
        webTransportFallbackSctpStartMs: t.fallbackSctpStartMs,
        webTransportFallbackSctpConnectedMs: t.fallbackSctpConnectedMs,
        webTransportFallbackToFirstActiveMs: t.fallbackToFirstActiveMs,
      });
      return (
        t.configEnabled != null &&
          (n = babelHelpers.extends({}, n, {
            webTransportConfigEnabled: t.configEnabled,
          })),
        t.runtimeEligible != null &&
          (n = babelHelpers.extends({}, n, {
            webTransportRuntimeEligible: t.runtimeEligible,
          })),
        n
      );
    }
    function pe() {
      (o("WAWebVoipFocusTracker").resetFocusStats(),
        o("WAWebVoipBrowserMetrics").resetBrowserMetrics(),
        o("WAWebVoipWindowMetrics").resetWindowMetrics(),
        o("WAWebVoipBatteryDiagnostics").resetBatteryDiagnostics());
    }
    function _e(e) {
      try {
        var t = JSON.parse(e);
        return t.is_last_field_stats_report === !0;
      } catch (e) {
        return !1;
      }
    }
    async function fe(t) {
      var n = o("WAWebVoipFieldstatsRows").isVideoCallStats(t);
      (delete t.micPermission, delete t.cameraPermission);
      var r = await Promise.all([
          ge(
            o("WAWebBackendApi").frontendSendAndReceive(
              "getVoipMicPermissionGranted",
            ),
            "mic_permission",
          ),
          n
            ? ge(
                o("WAWebBackendApi").frontendSendAndReceive(
                  "getVoipCameraPermissionGranted",
                ),
                "camera_permission",
              )
            : Promise.resolve(null),
        ]),
        a = r[0],
        i = r[1];
      (a != null &&
        ((t.micPermission = a),
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [Fieldstats] mic_permission=",
              "",
            ])),
          String(a),
        )),
        i != null &&
          ((t.cameraPermission = i),
          o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [Fieldstats] camera_permission=",
                "",
              ])),
            String(i),
          )));
    }
    function ge(e, t) {
      return o("WAPromiseDelays").withTimeout(
        e.then(
          function (e) {
            return e;
          },
          function (e) {
            return (
              o("WALogger")
                .WARN(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [Fieldstats] ",
                      " lookup failed",
                    ])),
                  t,
                )
                .catching(r("getErrorSafe")(e)),
              null
            );
          },
        ),
        te,
        function () {
          return (
            o("WALogger").WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [Fieldstats] ",
                  " lookup timed out",
                ])),
              t,
            ),
            null
          );
        },
      );
    }
    async function he(e) {
      var t,
        n,
        a = o("WAWebVoipWebTransportCallSummary").getWtCurrentCallTelemetry(),
        i = o("WAWebVoipCallRatingStore").setPendingFieldstatsJsonStr({
          calleeOfferToRingT: o(
            "WAWebVoipCalleeOfferToRingStore",
          ).getCalleeOfferToRingT(),
          callEnterPipModeCount: Ee(),
          callFromUi: o("WAWebVoipCallFromUiStore").getCallFromUi(),
          callRandomId: o("WAWebCallRandomIdStore").getCurrentCallRandomId(),
          callReachability: o(
            "WAWebVoipCallReachabilityStore",
          ).getCallReachability(),
          incomingCallNotificationState: o(
            "WAWebVoipIncomingCallNotificationStateStore",
          ).resolveIncomingCallNotificationState(
            o("WAWebVoipIncomingCallUiActionStore").getIncomingCallUiAction(),
          ),
          incomingCallUiAction: o(
            "WAWebVoipIncomingCallUiActionStore",
          ).getIncomingCallUiAction(),
          isAppInBgWhenCallStarts: o(
            "WAWebVoipAppInBgWhenCallStartsStore",
          ).getAppInBgWhenCallStarts(),
          jsonDataStr: e,
          lobbyEntryPoint:
            (t = o(
              "WAWebVoipLobbyEntryPointStore",
            ).getCurrentLobbyEntryPoint()) != null
              ? t
              : Ce(),
          lobbyVisibleForMs: o(
            "WAWebVoipLobbyVisibilityStore",
          ).getLobbyVisibleForMs(),
          offerAckLatencyMs: o(
            "WAWebVoipOfferAckLatencyStore",
          ).getOfferAckLatencyMs(),
          oneToOneOfferCallId: o(
            "WAWebVoipTabStateAtOfferStore",
          ).getOneToOneOfferCallId(),
          tabStateAtOffer: o(
            "WAWebVoipTabStateAtOfferStore",
          ).getTabStateAtOffer(),
          unifiedSessionIdAtCallStart: o(
            "WAWebVoipCallStartUnifiedSessionStore",
          ).getCurrentCallStartUnifiedSessionId(),
          videoEncoderType: o(
            "WAWebVoipVideoEncoderType",
          ).getActiveVideoEncoderType(),
        });
      ((ue = i), a != null && ie.set(i, a), Oe(i));
      var l = _e(e);
      l && we(i);
      var s = await o("WAWebVoipStackInterface").getVoipStackInterface();
      if (s == null || s.type !== "web") {
        o("WALogger").WARN(
          d ||
            (d = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [Fieldstats] stack unavailable, dropping",
            ])),
        );
        return;
      }
      var u = s.parsers.parseFieldstatsData(e),
        c = u.stats.groupCallSegmentIdx,
        p = u.stats.fieldStatsRowType,
        _ = u.isLastFieldStatsReport;
      if ((ke(u.eventType, p), _)) {
        (o("WAWebVoipLobbyEntryPointStore").resetLobbyEntryPoint(),
          o("WAWebVoipIncomingCallUiActionStore").resetIncomingCallUiAction(),
          o(
            "WAWebVoipIncomingCallNotificationStateStore",
          ).resetIncomingCallNotificationState(),
          o("WAWebVoipCallFromUiStore").resetCallFromUi(),
          o("WAWebVoipCallReachabilityStore").resetCallReachability(),
          o("WAWebVoipAppInBgWhenCallStartsStore").resetAppInBgWhenCallStarts(),
          o("WAWebVoipCallEnterPipModeCountStore").resetCallEnterPipModeCount(),
          o("WAWebVoipCalleeOfferToRingStore").resetCalleeOfferToRing(),
          o("WAWebVoipOfferAckLatencyStore").resetOfferAckLatency(),
          o("WAWebVoipTabStateAtOfferStore").resetTabStateAtOffer(),
          o("WAWebVoipLobbyVisibilityStore").resetLobbyVisibility(),
          o(
            "WAWebVoipCallStartUnifiedSessionStore",
          ).releaseCurrentCallStartUnifiedSessionId(
            i.unifiedSessionIdAtCallStart,
          ),
          r("WAWebODS").incr("web.call.fieldstats.final_received"),
          l || we(i),
          u.eventType ===
            o("WAWebVoipJsonParserPayloads").FieldstatsPayloadType.Call &&
            (Te(u.stats), xe(u.stats)),
          ue === i &&
            (o("WAWebVoipVideoEncoderFieldstats").snapshotVideoEncoderCallStats(
              i,
            ),
            o("WAWebVoipVideoEffectsFieldstats").snapshotVideoEffectsCallStats(
              i,
              u.eventType,
            ),
            await Ve(i),
            u.eventType ===
              o("WAWebVoipJsonParserPayloads").FieldstatsPayloadType.Call &&
              (await Ge(i))),
          o("WALogger").LOG(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [Fieldstats] last segment stored for rating",
              ])),
          ));
        return;
      }
      (l && Fe(i), await o("WAWebReleaseToEventLoop").releaseToEventLoop());
      var f = o("WAWebVoipFieldstatsRows").isSelfOrBothRowType(p)
        ? await ce(u.stats, (n = ie.get(i)) != null ? n : null)
        : babelHelpers.extends({}, u.stats);
      u.eventType ===
        o("WAWebVoipJsonParserPayloads").FieldstatsPayloadType.Call &&
        f.callTermReason === G &&
        delete f.callTermReason;
      var g = i.lobbyEntryPoint;
      if (
        (g != null && (f.lobbyEntryPoint = g),
        o("WAWebCallUserJourneyGating").isCallUserJourneyLoggingEnabled())
      ) {
        var h = i.callRandomId;
        h != null && (f.callRandomId = h);
      }
      if (
        u.eventType ===
        o("WAWebVoipJsonParserPayloads").FieldstatsPayloadType.Call
      ) {
        (o("WAWebCallUserJourneyGating").isCallUserJourneyLoggingEnabled() &&
          (delete f.micPermission, delete f.cameraPermission),
          be(f, i.callFromUi),
          ve(f, i.isAppInBgWhenCallStarts),
          Ie(f, i.callEnterPipModeCount),
          o("WAWebVoipCallReachabilityStore").maybeStampCallReachability(
            f,
            i.callReachability,
          ),
          o("WAWebVoipVideoEffectsFieldstats").stampVideoEffectsSegmentFields(
            f,
          ),
          o("WAWebVoipTabStateAtOfferStore").maybeStampTabStateAtOffer(
            f,
            i.tabStateAtOffer,
          ),
          o(
            "WAWebVoipIncomingCallNotificationStateStore",
          ).maybeStampIncomingCallNotificationState(
            f,
            i.incomingCallNotificationState,
          ));
        var y = await o(
          "WAWebVoipCallStartUnifiedSessionStore",
        ).resolveCallUnifiedSessionId(i.unifiedSessionIdAtCallStart);
        y != null && (f.unifiedSessionId = y);
      }
      u.eventType ===
        o("WAWebVoipJsonParserPayloads").FieldstatsPayloadType.JoinableCall &&
        ye(f, i.lobbyVisibleForMs);
      var C =
        u.eventType ===
        o("WAWebVoipJsonParserPayloads").FieldstatsPayloadType.Call
          ? new (o("WAWebCallWamEvent").CallWamEvent)(f)
          : $e(f);
      C.commit();
    }
    function ye(e, t) {
      o("WAWebCallUserJourneyGating").isCallUserJourneyM2Enabled() &&
        (e.lobbyEntryPoint ===
        o("WAWebWamEnumLobbyEntryPointType").LOBBY_ENTRY_POINT_TYPE.NOT_OPENED
          ? (e.lobbyVisibleT = 0)
          : t != null && (e.lobbyVisibleT = t));
    }
    function Ce() {
      var e = o("WAWebVoipLobbyVisibilityStore").getGroupRingLobbyEntryPoint();
      return e != null &&
        o("WAWebCallUserJourneyGating").isCallUserJourneyM2Enabled()
        ? e
        : null;
    }
    function be(e, t) {
      t != null &&
        e.callSide === o("WAWebWamEnumCallSide").CALL_SIDE.CALLER &&
        o("WAWebCallUserJourneyGating").isCallUserJourneyLoggingEnabled() &&
        (e.callFromUi = t);
    }
    function ve(e, t) {
      t != null &&
        o("WAWebVoipFieldstatsRows").isSelfOrBothRowType(e.fieldStatsRowType) &&
        o("WAWebCallUserJourneyGating").isCallUserJourneyLoggingEnabled() &&
        (e.isAppInBgWhenCallStarts = t);
    }
    function Se(e, t) {
      t != null &&
        e.callSide === o("WAWebWamEnumCallSide").CALL_SIDE.CALLEE &&
        o("WAWebCallUserJourneyGating").isCallUserJourneyLoggingEnabled() &&
        (e.calleeOfferToRingT = t);
    }
    function Re(e, t) {
      t != null &&
        e.callSide === o("WAWebWamEnumCallSide").CALL_SIDE.CALLER &&
        (e.offerAckLatencyMs = t);
    }
    function Le(e, t) {
      t != null &&
        e.callSide === o("WAWebWamEnumCallSide").CALL_SIDE.CALLEE &&
        (e.voipWindowIncomingOfferToLayoutTime = t);
    }
    function Ee() {
      return o("WAWebVoipGatingUtils").isDocPipEnabled()
        ? o("WAWebVoipCallEnterPipModeCountStore").getCallEnterPipModeCount()
        : null;
    }
    function ke(e, t) {
      e === o("WAWebVoipJsonParserPayloads").FieldstatsPayloadType.Call &&
        t === o("WAWebWamEnumFieldStatsRowType").FIELD_STATS_ROW_TYPE.SELF &&
        o("WAWebVoipCallEnterPipModeCountStore").resetCallEnterPipModeCount();
    }
    function Ie(e, t) {
      t != null &&
        o("WAWebVoipFieldstatsRows").isSelfOrBothRowType(e.fieldStatsRowType) &&
        o("WAWebCallUserJourneyGating").isCallUserJourneyLoggingEnabled() &&
        (e.callEnterPipModeCount = t);
    }
    function Te(e) {
      var t = e.callEndReconnecting,
        n = e.callResult,
        r = e.groupCallIsLastSegment,
        a = e.maxConnectedParticipants;
      if (
        !(
          typeof t != "boolean" ||
          typeof n != "number" ||
          typeof r != "boolean" ||
          typeof a != "number"
        )
      ) {
        var i = e.callId,
          l = e.callT,
          s = e.groupCallSegmentIdx,
          u = e.groupCallTotalCallTSinceCallStart;
        o("WAWebVoipErrorLogUpload").maybeUploadGroupCallCerLogs({
          callEndReconnecting: t,
          callId: typeof i == "string" ? i : null,
          callResult: n,
          callT: typeof l == "number" ? l : null,
          groupCallIsLastSegment: r,
          groupCallSegmentIdx: typeof s == "number" ? s : null,
          groupCallTotalCallTSinceCallStart: typeof u == "number" ? u : null,
          maxConnectedParticipants: a,
        });
      }
    }
    function De(e, t) {
      return e === j
        ? "anc"
        : e === z && (t === K || t === Q)
          ? "relay_bind"
          : null;
    }
    function xe(e) {
      var t = typeof e.callId == "string" ? e.callId : null,
        n = o("WAWebVoipWebTransportCallSummary").getWtCallSummaryForCall(t);
      if (n != null) {
        var a = e.callResult,
          i = e.callSetupErrorType,
          l = e.maxConnectedParticipants;
        if (
          !(
            e.groupCallIsLastSegment !== !0 ||
            typeof a != "number" ||
            typeof l != "number"
          )
        ) {
          var s = De(a, i);
          s != null &&
            (r("WAWebODS").incr("web.call.webtransport.group_call_anc"),
            o("WALogger")
              .ERROR(
                p ||
                  (p = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [WtGroupCallAnc] kind=",
                    " callId=",
                    " callResult=",
                    " callSetupErrorType=",
                    " maxConnectedParticipants=",
                    " numRelayAttempts=",
                    " numOpened=",
                    " attempts=",
                    "",
                  ])),
                s,
                String(t),
                a,
                String(i != null ? i : "n/a"),
                l,
                n.numRelayAttempts,
                n.numOpened,
                JSON.stringify(n.attempts),
              )
              .sendLogs("webtransport-group-call-anc"));
        }
      }
    }
    function $e(e) {
      var t = new (o("WAWebJoinableCallWamEvent").JoinableCallWamEvent)();
      return (
        t.set(
          o("WAWebVoipGatingUtils").isGuestViewer()
            ? babelHelpers.extends({}, e, { isGuestParticipant: !0 })
            : e,
        ),
        t
      );
    }
    function Pe(e) {
      var t = o("WAWebVoipCallRatingStore").getPendingFieldstats();
      return t == null
        ? (o("WALogger").LOG(
            _ ||
              (_ = babelHelpers.taggedTemplateLiteralLoose([
                "voip: No pending fieldstats to send",
              ])),
          ),
          Promise.resolve())
        : Ne(t, e);
    }
    function Ne(e, t) {
      var n = le.get(e);
      if (n != null) return n;
      var r = Ke(e, t);
      return (
        le.set(e, r),
        r.then(
          function () {
            le.get(e) === r && le.delete(e);
          },
          function () {
            le.get(e) === r && le.delete(e);
          },
        ),
        r
      );
    }
    function Me(e) {
      Pe(e).catch(function (e) {
        o("WALogger")
          .WARN(
            f ||
              (f = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [Fieldstats] send request failed",
              ])),
          )
          .catching(r("getErrorSafe")(e));
      });
    }
    function we(e) {
      if (!ae.has(e)) {
        se != null && window.clearTimeout(se.timeoutId);
        var t = window.setTimeout(function () {
          var t;
          if (((t = se) == null ? void 0 : t.fieldstats) === e) {
            se = null;
            var n = le.get(e);
            if (n != null) {
              n.catch(function () {
                Ae(e);
              });
              return;
            }
            (r("WAWebODS").incr("web.call.fieldstats.watchdog_send"),
              Ne(e).catch(function (t) {
                (o("WALogger")
                  .WARN(
                    g ||
                      (g = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [Fieldstats] watchdog send failed",
                      ])),
                  )
                  .catching(r("getErrorSafe")(t)),
                  Ae(e));
              }));
          }
        }, oe());
        se = { fieldstats: e, timeoutId: t };
      }
    }
    function Ae(e) {
      !ae.has(e) &&
        o("WAWebVoipCallRatingStore").getPendingFieldstats() === e &&
        we(e);
    }
    function Fe(e) {
      var t = se;
      t != null &&
        t.fieldstats === e &&
        (window.clearTimeout(t.timeoutId), (se = null));
    }
    function Oe(e) {
      var t = se;
      t != null &&
        t.fieldstats !== e &&
        (window.clearTimeout(t.timeoutId), (se = null));
    }
    var Be = new WeakMap(),
      We = new WeakMap(),
      qe = new WeakMap(),
      Ue = new WeakMap();
    function Ve(e) {
      var t = We.get(e);
      if (t != null) return t;
      var n = He(e);
      We.set(e, n);
      var r = function () {
        We.get(e) === n && We.delete(e);
      };
      return (n.then(r, r), n);
    }
    async function He(e) {
      var t = Be.get(e);
      if (t == null) {
        var n = {};
        (Be.set(e, n), (t = n));
      }
      var r = t;
      return (
        await Promise.all([
          r.avSyncMetrics === void 0
            ? je(
                o("WAWebBackendApi").frontendSendAndReceive(
                  "consumeAVSyncMetrics",
                ),
                "consumeAVSyncMetrics",
              ).then(function (e) {
                e !== void 0 && (r.avSyncMetrics = e);
              })
            : null,
          r.webCodecsFatalErrors === void 0
            ? je(
                o("WAWebBackendApi").frontendSendAndReceive(
                  "consumeWebCodecsFatalErrorCount",
                ),
                "consumeWebCodecsFatalErrorCount",
              ).then(function (e) {
                e !== void 0 && (r.webCodecsFatalErrors = e);
              })
            : null,
          r.decodeOrderMetrics === void 0
            ? je(
                o("WAWebBackendApi").frontendSendAndReceive(
                  "consumeWebCodecsDecodeOrderMetrics",
                ),
                "consumeWebCodecsDecodeOrderMetrics",
              ).then(function (e) {
                e !== void 0 && (r.decodeOrderMetrics = e);
              })
            : null,
        ]),
        r
      );
    }
    async function Ge(e) {
      if (!qe.has(e)) {
        var t = o(
            "WAWebVoipIncomingOfferReceivedWallClockStore",
          ).consumeIncomingOfferReceivedWallMs(),
          n = await je(
            o("WAWebBackendApi").frontendSendAndReceive(
              "consumeIncomingCallWindowShownMs",
            ),
            "consumeIncomingCallWindowShownMs",
          ),
          r = t != null && n != null && n > t ? Math.round(n - t) : null;
        qe.set(e, r);
      }
    }
    async function ze(e, t) {
      var n = t.oneToOneOfferCallId;
      if (
        !(
          n == null ||
          e.callSide !== o("WAWebWamEnumCallSide").CALL_SIDE.CALLEE ||
          !o("WAWebVoipFieldstatsRows").isSelfOrBothRowType(
            e.fieldStatsRowType,
          ) ||
          e.isPendingCall === !0
        )
      ) {
        var r = Ue.get(t);
        r == null &&
          ((r = o("WAPromiseDelays").withTimeout(
            o("WAWebVoipClosedTabCallRingFields").takeClosedTabCallRingFields(
              n,
            ),
            re,
            function () {
              return (
                o("WALogger").WARN(
                  h ||
                    (h = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [Fieldstats] closed tab call ring lookup timed out",
                    ])),
                ),
                {}
              );
            },
          )),
          Ue.set(t, r));
        for (var a of Object.entries(await r)) {
          var i = a[0],
            l = a[1];
          e[i] = l;
        }
      }
    }
    function je(e, t) {
      return o("WAPromiseDelays").withTimeout(
        e.then(
          function (e) {
            return e != null ? e : null;
          },
          function (e) {
            o("WALogger")
              .WARN(
                y ||
                  (y = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [Fieldstats] ",
                    " failed, omitting its fields",
                  ])),
                t,
              )
              .catching(r("getErrorSafe")(e));
          },
        ),
        ne,
        function () {
          return (
            o("WALogger").WARN(
              C ||
                (C = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [Fieldstats] ",
                  " timed out, omitting its fields",
                ])),
              t,
            ),
            null
          );
        },
      );
    }
    async function Ke(e, t) {
      var n = e.jsonDataStr;
      o("WALogger").LOG(
        b ||
          (b = babelHelpers.taggedTemplateLiteralLoose([
            "voip: Sending stored fieldstats with rating: ",
            "",
          ])),
        t != null ? t : "none",
      );
      try {
        var a,
          i = await o("WAWebVoipStackInterface").getVoipStackInterface();
        if (i == null || i.type !== "web") {
          (o("WALogger").WARN(
            v ||
              (v = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [Fieldstats] web stack unavailable, skipping pending fieldstats",
              ])),
          ),
            Ae(e));
          return;
        }
        var l = i.parsers.parseFieldstatsData(n),
          s = babelHelpers.extends({}, l.stats);
        if (
          t != null &&
          l.eventType ===
            o("WAWebVoipJsonParserPayloads").FieldstatsPayloadType.Call
        ) {
          var u = s.call_ended_stats;
          u != null && typeof u == "object"
            ? (s.call_ended_stats = babelHelpers.extends({}, u, {
                userRating: t,
              }))
            : (s.userRating = t);
        }
        var c = await ce(s, (a = ie.get(e)) != null ? a : null),
          d = o("WAWebVoipBatteryDiagnostics").getBatteryLevelAtCallStart();
        if (d != null) {
          var m = c.browserBatteryLevelEndPct;
          ((c.callStartBatteryPct = d),
            (c.callEndBatteryPct = m),
            typeof m == "number" && (c.callBatteryChangePct = m - d));
        }
        (o("WAWebVoipFocusTracker").stopVoipFocusTracking(),
          await o("WAWebVoipBrowserMetrics").stopBrowserMetrics(),
          o("WAWebVoipWindowMetrics").stopWindowMetrics(),
          await o("WAWebVoipBatteryDiagnostics").stopBatteryDiagnostics());
        var p =
            l.eventType ===
            o("WAWebVoipJsonParserPayloads").FieldstatsPayloadType.Call,
          _ = p ? await Ve(e) : {},
          f = _.avSyncMetrics,
          g = _.decodeOrderMetrics,
          h = _.webCodecsFatalErrors;
        if (
          (f != null && (c = babelHelpers.extends({}, c, f)),
          h != null && (c.videoWebcodecsDecFatalErrorNum = h),
          o("WALogger").LOG(
            S ||
              (S = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [WebCodecs] video_webcodecs_dec_fatal_error_num=",
                "",
              ])),
            h != null ? h : 0,
          ),
          p && g != null)
        ) {
          var y;
          ((c = babelHelpers.extends({}, c, g)),
            o("WALogger").LOG(
              R ||
                (R = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [WebCodecs] decode_order mode=",
                  " out_of_order_frames=",
                  " ref_chain_breaks=",
                  " ref_chain_broken_t=",
                  "ms render_freezes=",
                  " render_freeze_t=",
                  "ms av_sync_reorders=",
                  "",
                ])),
              g.webVideoDecOrderingMode,
              g.webVideoDecOutOfOrderFrames,
              g.webVideoDecRefChainBreakCount,
              g.webVideoDecRefChainBrokenT,
              g.webVideoRenderNumFreezes,
              g.webVideoRenderFreezeT,
              (y = f == null ? void 0 : f.webAvSyncReorderCount) != null
                ? y
                : "n/a",
            ));
        }
        var C = await i.consumeVideoCaptureFps();
        (C != null &&
          ((c = babelHelpers.extends({}, c, C)),
          o("WALogger").LOG(
            L ||
              (L = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [VideoCapture] video_capture_avg_fps=",
                "",
              ])),
            C.videoCaptureAvgFps,
          )),
          o("WAWebVoipVideoEncoderFieldstats").stampVideoEncoderFields(c, e, p),
          o("WAWebVoipVideoEffectsFieldstats").stampVideoEffectsFields(
            c,
            e,
            p,
          ));
        var M = typeof c.callId == "string" ? c.callId : null,
          w = e.lobbyEntryPoint;
        if (
          (w != null &&
            ((c.lobbyEntryPoint = w),
            o("WALogger").LOG(
              E ||
                (E = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [Fieldstats] lobby_entry_point=",
                  "",
                ])),
              w,
            )),
          o("WAWebCallUserJourneyGating").isCallUserJourneyLoggingEnabled())
        ) {
          var A = e.callRandomId;
          A != null && (c.callRandomId = A);
        }
        if (
          l.eventType ===
          o("WAWebVoipJsonParserPayloads").FieldstatsPayloadType.Call
        ) {
          var F = await o(
            "WAWebVoipCallStartUnifiedSessionStore",
          ).resolveCallUnifiedSessionId(e.unifiedSessionIdAtCallStart);
          F != null && (c.unifiedSessionId = F);
          var O = e.incomingCallUiAction;
          (O != null &&
            o("WAWebCallUserJourneyGating").isCallUserJourneyLoggingEnabled() &&
            ((c.incomingCallUiAction = O),
            o("WALogger").LOG(
              k ||
                (k = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [Fieldstats] incoming_call_ui_action=",
                  "",
                ])),
              O,
            )),
            be(c, e.callFromUi),
            ve(c, e.isAppInBgWhenCallStarts),
            Ie(c, e.callEnterPipModeCount),
            Se(c, e.calleeOfferToRingT),
            Re(c, e.offerAckLatencyMs),
            o("WAWebVoipTabStateAtOfferStore").maybeStampTabStateAtOffer(
              c,
              e.tabStateAtOffer,
            ),
            o(
              "WAWebVoipIncomingCallNotificationStateStore",
            ).maybeStampIncomingCallNotificationState(
              c,
              e.incomingCallNotificationState,
            ),
            await ze(c, e),
            o("WAWebVoipCallReachabilityStore").maybeStampCallReachability(
              c,
              e.callReachability,
            ),
            o("WAWebCallUserJourneyGating").isCallUserJourneyLoggingEnabled() &&
              (await fe(c)));
          var B = await o("WAWebBackendApi").frontendSendAndReceive(
            "consumeOutgoingCallSetupActiveMs",
            { callId: M },
          );
          (B != null &&
            ((c.outgoingCallSetupActiveMs = B),
            o("WALogger").LOG(
              I ||
                (I = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [Fieldstats] outgoing_call_setup_active_ms=",
                  "",
                ])),
              B,
            )),
            Le(c, qe.get(e)));
        }
        var W =
          await o("WAWebBackendApi").frontendSendAndReceive("consumeAnrCount");
        o("WALogger").LOG(
          T ||
            (T = babelHelpers.taggedTemplateLiteralLoose([
              "voip: ANR count for this call: ",
              "",
            ])),
          W != null ? W : 0,
        );
        var q = null,
          U = null,
          V = null,
          H = null,
          G = null;
        if (W != null && W > 0) {
          var z = await o("WAWebBackendApi").frontendSendAndReceive(
            "consumeActivityData",
          );
          z != null &&
            ((q = z.lastVoipActivity),
            (U = z.lastVoipActivityTimestampSec),
            (V = z.timeFirstAnrSinceCallStartSec),
            o("WALogger").LOG(
              D ||
                (D = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: ANR data act=",
                  " actT=",
                  "s firstAnrT=",
                  "s",
                ])),
              q != null ? q : "none",
              U != null ? U : "none",
              V != null ? V : "none",
            ));
          var j = await o("WAWebBackendApi").frontendSendAndReceive(
            "consumeUiActivityData",
          );
          j != null &&
            ((H = j.lastVoipUiActivity),
            (G = j.lastVoipUiActivityTimestampSec),
            o("WALogger").LOG(
              x ||
                (x = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: ANR uiAct=",
                  " uiActT=",
                  "s",
                ])),
              H != null ? H : "none",
              G != null ? G : "none",
            ));
        } else
          o("WAWebBackendApi").frontendFireAndForget(
            "clearAllActivityTracking",
            {},
          );
        var K = {};
        (W != null && (K.numAnrs = W),
          q != null && (K.lastVoipActivity = q),
          U != null && (K.lastVoipActivityTimestampSec = U),
          V != null && (K.timeFirstAnrSinceCallStartSec = V),
          H != null && (K.lastVoipUiActivity = H),
          G != null && (K.lastVoipUiActivityTimestampSec = G));
        var Q;
        if (
          l.eventType ===
          o("WAWebVoipJsonParserPayloads").FieldstatsPayloadType.Call
        ) {
          var X = new (o("WAWebCallWamEvent").CallWamEvent)(c);
          (r("isEmptyObject")(K) ||
            (X.set(K),
            o("WALogger").LOG(
              $ ||
                ($ = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: ANR fields set n=",
                  " act=",
                  " actT=",
                  "s firstT=",
                  " uiAct=",
                  " uiActT=",
                  "s",
                ])),
              W != null ? W : "null",
              q != null ? q : "null",
              U != null ? U : "null",
              V != null ? V : "null",
              H != null ? H : "null",
              G != null ? G : "null",
            )),
            (Q = X));
        } else Q = $e(c);
        await Q.commitAndWaitForFlush(l.uploadInRealtime);
        var Y = p
          ? babelHelpers.extends({}, c, K)
          : babelHelpers.extends({}, c);
        (t != null && p && (Y.userRating = t),
          await o("WAWebVoipLabMetricsFile").patchLabMetricsSelfRow(Y),
          o("WAWebVoipCallRatingStore").markPersistedFieldstatsHandedOff(n),
          o("WAWebVoipCrashRecovery").clearCallRandomIdMarker(e.callRandomId),
          ae.add(e),
          Fe(e),
          o("WAWebVoipCallRatingStore").clearPendingFieldstats(e),
          r("WAWebODS").incr("web.call.fieldstats.wam_handoff_completed"),
          o("WALogger").LOG(
            P ||
              (P = babelHelpers.taggedTemplateLiteralLoose([
                "voip: Fieldstats sent successfully with user rating: ",
                "",
              ])),
            t != null ? t : "none",
          ),
          await Qe(i));
      } catch (e) {
        throw (
          r("WAWebODS").incr("web.call.fieldstats.wam_handoff_failed"),
          o("WALogger")
            .ERROR(
              N ||
                (N = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [Fieldstats] terminal WAM handoff failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("voip-fieldstats-wam-handoff-failed", {
              employeeSampling: 1,
              sampling: 0.01,
              sendLogsType: o("WALogger").SendLogsType.INVESTIGATION,
            }),
          e
        );
      }
    }
    async function Qe(e) {
      var t =
        o("WAWebVoipMainThreadLockFixes").readMainThreadLockFix("fs_cleanup") &&
        !r("justknobx")._("7005");
      if (t) {
        Ye(e);
        return;
      }
      await Xe();
    }
    async function Xe() {
      try {
        var e =
            await o("WAWebBackendApi").frontendSendAndReceive(
              "initializeVoipWasm",
            ),
          t = o("WAWebVoipMainThreadLockMarker").startMainThreadLockMarker(
            "fs_cleanup",
            "main",
          );
        try {
          e.cleanupUnfinishedCallStats();
        } finally {
          o("WAWebVoipMainThreadLockODS").logMainThreadLockCallDuration(
            "fs_cleanup",
            o("WAWebVoipMainThreadLockMarker").finishMainThreadLockMarker(t),
          );
        }
        (await o("WAWebVoipPersistentFS").syncPersistentFS(e),
          o("WALogger").LOG(
            M ||
              (M = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [Fieldstats] cleaned up persisted fieldstats after WAM handoff",
              ])),
          ));
      } catch (e) {
        (r("WAWebODS").incr("web.call.fieldstats.persistence_cleanup_failed"),
          o("WALogger")
            .ERROR(
              w ||
                (w = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [Fieldstats] failed to clean up persisted fieldstats after WAM handoff",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("voip-fieldstats-persistence-cleanup-failed", {
              employeeSampling: 1,
              sampling: 0.01,
              sendLogsType: o("WALogger").SendLogsType.INVESTIGATION,
            }));
      }
    }
    async function Ye(e) {
      var t = window.setTimeout(tt, J),
        n = o(
          "WAWebVoipOffloadedCleanupQueue",
        ).startOffloadedCleanupQueueTracking(),
        a = Je(n),
        i = !0;
      try {
        var l = await e.cleanupUnfinishedCallStats();
        if (
          ((i = !1),
          a.clearAfterReply(),
          o("WAWebVoipOffloadedCleanupQueue").reportOffloadedCleanupReply(n),
          !l)
        ) {
          (o("WAWebVoipMainThreadLockODS").logMainThreadLockOffloadEvent(
            "no_worker",
          ),
            o("WALogger").LOG(
              A ||
                (A = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [Fieldstats] VoIP stack skipped the persisted fieldstats cleanup, leaving the file",
                ])),
            ));
          return;
        }
        var s =
          await o("WAWebBackendApi").frontendSendAndReceive(
            "initializeVoipWasm",
          );
        (await o("WAWebVoipPersistentFS").syncPersistentFS(s),
          o("WALogger").LOG(
            F ||
              (F = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [Fieldstats] cleaned up persisted fieldstats through the VoIP stack after WAM handoff",
              ])),
          ));
      } catch (e) {
        if (i && e instanceof o("WACustomError").TimeoutError) {
          a.keepAfterNoReply();
          return;
        }
        (i && a.clearAfterReply(),
          o("WALogger")
            .WARN(
              O ||
                (O = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [Fieldstats] offloaded persisted fieldstats cleanup failed, leaving the file",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .tags("non-sad")
            .sendLogs("voip-fieldstats-offloaded-cleanup-failed", {
              employeeSampling: 1,
              sampling: 0.01,
              sendLogsType: o("WALogger").SendLogsType.INVESTIGATION,
            }));
      } finally {
        window.clearTimeout(t);
      }
    }
    function Je(e) {
      var t = !1,
        n = null,
        r = window.setTimeout(function () {
          ((t = !0), ee++, (n = Ze(e)));
        }, Z);
      return {
        clearAfterReply: function () {
          (window.clearTimeout(r),
            t &&
              ((t = !1),
              ee--,
              o("WAWebVoipMainThreadLockODS").logMainThreadLockOffloadEvent(
                "late_reply",
              ),
              ee === 0 && et()));
        },
        keepAfterNoReply: function () {
          (window.clearTimeout(r),
            t
              ? ((t = !1),
                ee--,
                o(
                  "WAWebVoipInitEventEmitter",
                ).VoipInitEventEmitter.markVoipStackUnresponsive())
              : (n = Ze(e)),
            o("WAWebVoipMainThreadLockODS").logMainThreadLockOffloadEvent(
              "no_reply",
            ));
          var a = o(
            "WAWebVoipOffloadedCleanupQueue",
          ).reportOffloadedCleanupNoReply(n);
          o("WALogger").WARN(
            B ||
              (B = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [Fieldstats] VoIP stack never answered the offloaded persisted fieldstats cleanup, keeping it marked unresponsive workerStarted=",
                "",
              ])),
            a,
          );
        },
      };
    }
    function Ze(e) {
      (o(
        "WAWebVoipInitEventEmitter",
      ).VoipInitEventEmitter.markVoipStackUnresponsive(),
        o("WAWebVoipMainThreadLockODS").logMainThreadLockOffloadEvent(
          "timeout",
        ),
        o("WAWebVoipMainThreadLockODS").logMainThreadLockOffloadEvent(
          "marked_unresponsive",
        ));
      var t = o(
        "WAWebVoipOffloadedCleanupQueue",
      ).reportOffloadedCleanupQueueAtTimeout(e);
      return (
        o("WALogger")
          .WARN(
            W ||
              (W = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [Fieldstats] offloaded persisted fieldstats cleanup timed out, marked the VoIP stack unresponsive callState=",
                " recentRpcMethods=",
                " queue=",
                " rpcsBehind=",
                " offerBehind=",
                " workerStarted=",
                "",
              ])),
            o("WAWebVoipWaCallEnums").CallState.getName(
              o("WAWebVoipLocalCallStateStore").getLocalCallState(),
            ),
            o("WAWebVoipRecentRpcMethods").getRecentRpcMethods().join(","),
            t.state,
            t.rpcsBehind,
            t.isOfferBehind,
            t.isStarted,
          )
          .tags("non-sad")
          .sendLogs("voip-fieldstats-offloaded-cleanup-timeout", {
            employeeSampling: 1,
            sampling: 0.01,
            sendLogsType: o("WALogger").SendLogsType.INVESTIGATION,
          }),
        t
      );
    }
    function et() {
      (o(
        "WAWebVoipInitEventEmitter",
      ).VoipInitEventEmitter.clearVoipStackUnresponsive(),
        o("WALogger").LOG(
          q ||
            (q = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [Fieldstats] VoIP stack answered the offloaded persisted fieldstats cleanup late, cleared its unresponsive mark",
            ])),
        ));
    }
    function tt() {
      (o("WAWebVoipMainThreadLockODS").logMainThreadLockOffloadEvent("slow_5s"),
        o("WALogger")
          .WARN(
            U ||
              (U = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [Fieldstats] offloaded persisted fieldstats cleanup still running after ",
                "ms callState=",
                " recentRpcMethods=",
                "",
              ])),
            J,
            o("WAWebVoipWaCallEnums").CallState.getName(
              o("WAWebVoipLocalCallStateStore").getLocalCallState(),
            ),
            o("WAWebVoipRecentRpcMethods").getRecentRpcMethods().join(","),
          )
          .tags("non-sad")
          .sendLogs("voip-fieldstats-offloaded-cleanup-slow", {
            employeeSampling: 1,
            sampling: 0.01,
            sendLogsType: o("WALogger").SendLogsType.INVESTIGATION,
          }));
    }
    function nt() {
      o("WAWebPonyfillsIdleCallback").requestIdleCallback(function () {
        var e = Date.now();
        o("WAWebBackendApi")
          .frontendSendAndReceive("initializeVoipWasm")
          .then(function (e) {
            return o("WAWebVoipPersistentFS").syncPersistentFS(e);
          })
          .then(function () {
            var t = Date.now() - e;
            o("WALogger").LOG(
              V ||
                (V = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [IDBFS] Successfully synced filesystem in ",
                  "ms",
                ])),
              t,
            );
          })
          .catch(function (e) {
            o("WALogger")
              .ERROR(
                H ||
                  (H = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [IDBFS] Failed to sync filesystem",
                  ])),
              )
              .catching(r("getErrorSafe")(e));
          });
      });
    }
    ((l.MEDIA_PERMISSION_LOOKUP_TIMEOUT_MS = te),
      (l.FRONTEND_VIDEO_SNAPSHOT_TIMEOUT_MS = ne),
      (l.CLOSED_TAB_CALL_RING_LOOKUP_TIMEOUT_MS = re),
      (l.handleFieldstatsReady = he),
      (l.sendStoredFieldstats = Pe),
      (l.requestStoredFieldstatsSend = Me),
      (l.syncVoipPersistentFSWithIdleCallback = nt));
  },
  98,
);
