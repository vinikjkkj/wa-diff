__d(
  "WAWebVoipHandleNativeCallEventFieldstatsHandlers",
  [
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
    "WAWebVoipCallStatsFileCleanup",
    "WAWebVoipCalleeOfferToRingStore",
    "WAWebVoipClosedTabCallRingFields",
    "WAWebVoipCrashRecovery",
    "WAWebVoipDeviceClassUtils",
    "WAWebVoipE2eeTypeStore",
    "WAWebVoipErrorLogUpload",
    "WAWebVoipFieldstatsRows",
    "WAWebVoipFocusTracker",
    "WAWebVoipGatingUtils",
    "WAWebVoipHardwareInfo",
    "WAWebVoipIncomingCallNotificationStateStore",
    "WAWebVoipIncomingCallUiActionStore",
    "WAWebVoipIncomingOfferReceivedWallClockStore",
    "WAWebVoipJsonParserPayloads",
    "WAWebVoipLabMetricsFile",
    "WAWebVoipLobbyEntryPointStore",
    "WAWebVoipLobbyVisibilityStore",
    "WAWebVoipOfferAckLatencyStore",
    "WAWebVoipPersistentFS",
    "WAWebVoipStackInterface",
    "WAWebVoipTabStateAtOfferStore",
    "WAWebVoipVideoEffectsFieldstats",
    "WAWebVoipVideoEncoderFieldstats",
    "WAWebVoipVideoEncoderType",
    "WAWebVoipWebTransportCallSummary",
    "WAWebVoipWindowMetrics",
    "WAWebWamEnumCallSide",
    "WAWebWamEnumFieldStatsRowType",
    "WAWebWamEnumLobbyEntryPointType",
    "getErrorSafe",
    "isEmptyObject",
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
      A = 0,
      F = 6,
      O = 10,
      B = 15,
      W = 17,
      q = 3e4,
      U = 15e3,
      V = 2e3,
      H = 2e3,
      G = 5e3;
    function z() {
      return o("WAWebVoipGatingUtils").isGuestViewer() ? U : q;
    }
    var j = new WeakSet(),
      K = new WeakMap(),
      Q = new WeakMap(),
      X = null,
      Y = null;
    async function J(e, t) {
      var n = o("WAWebBrowserApi").getNumCpu(),
        r = o("WAWebBrowserApi").getMemClass(),
        a = r != null ? Math.round(r / 1e3) : null,
        i = o("WAWebVoipDeviceClassUtils").computeDeviceClass(n, a),
        l = babelHelpers.extends({}, e);
      (n != null && (l.numCpuCores = n),
        a != null && (l.totalMemoryGb = a),
        i != null && (l.deviceClass = i),
        (l = Z(l)),
        (l = ee(l, t)));
      var s = o("WAWebVoipFocusTracker").snapshotFocusStats();
      s != null && (l = babelHelpers.extends({}, l, s));
      var u = o("WAWebVoipBrowserMetrics").snapshotBrowserMetrics();
      u != null && (l = babelHelpers.extends({}, l, u));
      var c = o("WAWebVoipWindowMetrics").snapshotWindowMetrics();
      c != null && (l = babelHelpers.extends({}, l, c));
      var d = o("WAWebVoipBatteryDiagnostics").snapshotBatteryDiagnostics();
      (d != null && (l = babelHelpers.extends({}, l, d)), te());
      var m = await o("WAWebBackendApi").frontendSendAndReceive(
        "consumeAudioPlaybackMetrics",
      );
      m != null && (l = babelHelpers.extends({}, l, m));
      var p = await o("WAWebBackendApi").frontendSendAndReceive(
        "consumeAudioCaptureMetrics",
      );
      return (p != null && (l = babelHelpers.extends({}, l, p)), l);
    }
    function Z(e) {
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
    function ee(e, t) {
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
    function te() {
      (o("WAWebVoipFocusTracker").resetFocusStats(),
        o("WAWebVoipBrowserMetrics").resetBrowserMetrics(),
        o("WAWebVoipWindowMetrics").resetWindowMetrics(),
        o("WAWebVoipBatteryDiagnostics").resetBatteryDiagnostics());
    }
    function ne(e) {
      try {
        var t = JSON.parse(e);
        return t.is_last_field_stats_report === !0;
      } catch (e) {
        return !1;
      }
    }
    async function re(t) {
      var n = o("WAWebVoipFieldstatsRows").isVideoCallStats(t);
      (delete t.micPermission, delete t.cameraPermission);
      var r = await Promise.all([
          oe(
            o("WAWebBackendApi").frontendSendAndReceive(
              "getVoipMicPermissionGranted",
            ),
            "mic_permission",
          ),
          n
            ? oe(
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
    function oe(e, t) {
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
        V,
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
    async function ae(e) {
      var t,
        n,
        a = o("WAWebVoipWebTransportCallSummary").getWtCurrentCallTelemetry(),
        i = o("WAWebVoipCallRatingStore").setPendingFieldstatsJsonStr({
          calleeOfferToRingT: o(
            "WAWebVoipCalleeOfferToRingStore",
          ).getCalleeOfferToRingT(),
          callEnterPipModeCount: pe(),
          callFromUi: o("WAWebVoipCallFromUiStore").getCallFromUi(),
          callRandomId: o("WAWebCallRandomIdStore").getCurrentCallRandomId(),
          callReachability: o(
            "WAWebVoipCallReachabilityStore",
          ).getCallReachability(),
          e2eeType: o("WAWebVoipE2eeTypeStore").getInProgressCallE2eeType(),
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
              : le(),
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
      ((Y = i), a != null && K.set(i, a), ke(i));
      var l = ne(e);
      l && Re(i);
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
      if ((_e(u.eventType, p), _)) {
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
          o("WAWebVoipE2eeTypeStore").resetInProgressCall(),
          o("WAWebVoipLobbyVisibilityStore").resetLobbyVisibility(),
          o(
            "WAWebVoipCallStartUnifiedSessionStore",
          ).releaseCurrentCallStartUnifiedSessionId(
            i.unifiedSessionIdAtCallStart,
          ),
          r("WAWebODS").incr("web.call.fieldstats.final_received"),
          l || Re(i),
          u.eventType ===
            o("WAWebVoipJsonParserPayloads").FieldstatsPayloadType.Call &&
            (ge(u.stats), ye(u.stats)),
          Y === i &&
            (o("WAWebVoipVideoEncoderFieldstats").snapshotVideoEncoderCallStats(
              i,
            ),
            o("WAWebVoipVideoEffectsFieldstats").snapshotVideoEffectsCallStats(
              i,
              u.eventType,
            ),
            await $e(i),
            u.eventType ===
              o("WAWebVoipJsonParserPayloads").FieldstatsPayloadType.Call &&
              (await Ne(i))),
          o("WALogger").LOG(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [Fieldstats] last segment stored for rating",
              ])),
          ));
        return;
      }
      (l && Ee(i), await o("WAWebReleaseToEventLoop").releaseToEventLoop());
      var f = o("WAWebVoipFieldstatsRows").isSelfOrBothRowType(p)
        ? await J(u.stats, (n = K.get(i)) != null ? n : null)
        : babelHelpers.extends({}, u.stats);
      u.eventType ===
        o("WAWebVoipJsonParserPayloads").FieldstatsPayloadType.Call &&
        f.callTermReason === A &&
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
          se(f, i.callFromUi),
          ue(f, i.isAppInBgWhenCallStarts),
          fe(f, i.callEnterPipModeCount),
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
        ie(f, i.lobbyVisibleForMs);
      var C =
        u.eventType ===
        o("WAWebVoipJsonParserPayloads").FieldstatsPayloadType.Call
          ? new (o("WAWebCallWamEvent").CallWamEvent)(f)
          : Ce(f);
      C.commit();
    }
    function ie(e, t) {
      o("WAWebCallUserJourneyGating").isCallUserJourneyM2Enabled() &&
        (e.lobbyEntryPoint ===
        o("WAWebWamEnumLobbyEntryPointType").LOBBY_ENTRY_POINT_TYPE.NOT_OPENED
          ? (e.lobbyVisibleT = 0)
          : t != null && (e.lobbyVisibleT = t));
    }
    function le() {
      var e = o("WAWebVoipLobbyVisibilityStore").getGroupRingLobbyEntryPoint();
      return e != null &&
        o("WAWebCallUserJourneyGating").isCallUserJourneyM2Enabled()
        ? e
        : null;
    }
    function se(e, t) {
      t != null &&
        e.callSide === o("WAWebWamEnumCallSide").CALL_SIDE.CALLER &&
        o("WAWebCallUserJourneyGating").isCallUserJourneyLoggingEnabled() &&
        (e.callFromUi = t);
    }
    function ue(e, t) {
      t != null &&
        o("WAWebVoipFieldstatsRows").isSelfOrBothRowType(e.fieldStatsRowType) &&
        o("WAWebCallUserJourneyGating").isCallUserJourneyLoggingEnabled() &&
        (e.isAppInBgWhenCallStarts = t);
    }
    function ce(e, t) {
      t != null &&
        e.callSide === o("WAWebWamEnumCallSide").CALL_SIDE.CALLEE &&
        o("WAWebCallUserJourneyGating").isCallUserJourneyLoggingEnabled() &&
        (e.calleeOfferToRingT = t);
    }
    function de(e, t) {
      t != null &&
        e.callSide === o("WAWebWamEnumCallSide").CALL_SIDE.CALLER &&
        (e.offerAckLatencyMs = t);
    }
    function me(e, t) {
      t != null &&
        e.callSide === o("WAWebWamEnumCallSide").CALL_SIDE.CALLEE &&
        (e.voipWindowIncomingOfferToLayoutTime = t);
    }
    function pe() {
      return o("WAWebVoipGatingUtils").isDocPipEnabled()
        ? o("WAWebVoipCallEnterPipModeCountStore").getCallEnterPipModeCount()
        : null;
    }
    function _e(e, t) {
      e === o("WAWebVoipJsonParserPayloads").FieldstatsPayloadType.Call &&
        t === o("WAWebWamEnumFieldStatsRowType").FIELD_STATS_ROW_TYPE.SELF &&
        o("WAWebVoipCallEnterPipModeCountStore").resetCallEnterPipModeCount();
    }
    function fe(e, t) {
      t != null &&
        o("WAWebVoipFieldstatsRows").isSelfOrBothRowType(e.fieldStatsRowType) &&
        o("WAWebCallUserJourneyGating").isCallUserJourneyLoggingEnabled() &&
        (e.callEnterPipModeCount = t);
    }
    function ge(e) {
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
    function he(e, t) {
      return e === O
        ? "anc"
        : e === F && (t === B || t === W)
          ? "relay_bind"
          : null;
    }
    function ye(e) {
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
          var s = he(a, i);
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
    function Ce(e) {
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
    function be(e) {
      var t = o("WAWebVoipCallRatingStore").getPendingFieldstats();
      return t == null
        ? (o("WALogger").LOG(
            _ ||
              (_ = babelHelpers.taggedTemplateLiteralLoose([
                "voip: No pending fieldstats to send",
              ])),
          ),
          Promise.resolve())
        : ve(t, e);
    }
    function ve(e, t) {
      var n = Q.get(e);
      if (n != null) return n;
      var r = Ae(e, t);
      return (
        Q.set(e, r),
        r.then(
          function () {
            Q.get(e) === r && Q.delete(e);
          },
          function () {
            Q.get(e) === r && Q.delete(e);
          },
        ),
        r
      );
    }
    function Se(e) {
      be(e).catch(function (e) {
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
    function Re(e) {
      if (!j.has(e)) {
        X != null && window.clearTimeout(X.timeoutId);
        var t = window.setTimeout(function () {
          var t;
          if (((t = X) == null ? void 0 : t.fieldstats) === e) {
            X = null;
            var n = Q.get(e);
            if (n != null) {
              n.catch(function () {
                Le(e);
              });
              return;
            }
            (r("WAWebODS").incr("web.call.fieldstats.watchdog_send"),
              ve(e).catch(function (t) {
                (o("WALogger")
                  .WARN(
                    g ||
                      (g = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [Fieldstats] watchdog send failed",
                      ])),
                  )
                  .catching(r("getErrorSafe")(t)),
                  Le(e));
              }));
          }
        }, z());
        X = { fieldstats: e, timeoutId: t };
      }
    }
    function Le(e) {
      !j.has(e) &&
        o("WAWebVoipCallRatingStore").getPendingFieldstats() === e &&
        Re(e);
    }
    function Ee(e) {
      var t = X;
      t != null &&
        t.fieldstats === e &&
        (window.clearTimeout(t.timeoutId), (X = null));
    }
    function ke(e) {
      var t = X;
      t != null &&
        t.fieldstats !== e &&
        (window.clearTimeout(t.timeoutId), (X = null));
    }
    var Ie = new WeakMap(),
      Te = new WeakMap(),
      De = new WeakMap(),
      xe = new WeakMap();
    function $e(e) {
      var t = Te.get(e);
      if (t != null) return t;
      var n = Pe(e);
      Te.set(e, n);
      var r = function () {
        Te.get(e) === n && Te.delete(e);
      };
      return (n.then(r, r), n);
    }
    async function Pe(e) {
      var t = Ie.get(e);
      if (t == null) {
        var n = {};
        (Ie.set(e, n), (t = n));
      }
      var r = t;
      return (
        await Promise.all([
          r.avSyncMetrics === void 0
            ? we(
                o("WAWebBackendApi").frontendSendAndReceive(
                  "consumeAVSyncMetrics",
                ),
                "consumeAVSyncMetrics",
              ).then(function (e) {
                e !== void 0 && (r.avSyncMetrics = e);
              })
            : null,
          r.webCodecsFatalErrors === void 0
            ? we(
                o("WAWebBackendApi").frontendSendAndReceive(
                  "consumeWebCodecsFatalErrorCount",
                ),
                "consumeWebCodecsFatalErrorCount",
              ).then(function (e) {
                e !== void 0 && (r.webCodecsFatalErrors = e);
              })
            : null,
          r.decodeOrderMetrics === void 0
            ? we(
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
    async function Ne(e) {
      if (!De.has(e)) {
        var t = o(
            "WAWebVoipIncomingOfferReceivedWallClockStore",
          ).consumeIncomingOfferReceivedWallMs(),
          n = await we(
            o("WAWebBackendApi").frontendSendAndReceive(
              "consumeIncomingCallWindowShownMs",
            ),
            "consumeIncomingCallWindowShownMs",
          ),
          r = t != null && n != null && n > t ? Math.round(n - t) : null;
        De.set(e, r);
      }
    }
    async function Me(e, t) {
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
        var r = xe.get(t);
        r == null &&
          ((r = o("WAPromiseDelays").withTimeout(
            o("WAWebVoipClosedTabCallRingFields").takeClosedTabCallRingFields(
              n,
            ),
            G,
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
          xe.set(t, r));
        for (var a of Object.entries(await r)) {
          var i = a[0],
            l = a[1];
          e[i] = l;
        }
      }
    }
    function we(e, t) {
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
        H,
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
    async function Ae(e, t) {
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
            Le(e));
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
        var c = await J(s, (a = K.get(e)) != null ? a : null),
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
          _ = p ? await $e(e) : {},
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
            se(c, e.callFromUi),
            ue(c, e.isAppInBgWhenCallStarts),
            fe(c, e.callEnterPipModeCount),
            ce(c, e.calleeOfferToRingT),
            de(c, e.offerAckLatencyMs),
            o("WAWebVoipE2eeTypeStore").stampE2eeType(c, e.e2eeType),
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
            await Me(c, e),
            o("WAWebVoipCallReachabilityStore").maybeStampCallReachability(
              c,
              e.callReachability,
            ),
            o("WAWebCallUserJourneyGating").isCallUserJourneyLoggingEnabled() &&
              (await re(c)));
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
            me(c, De.get(e)));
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
          var Q = await o("WAWebBackendApi").frontendSendAndReceive(
            "consumeUiActivityData",
          );
          Q != null &&
            ((H = Q.lastVoipUiActivity),
            (G = Q.lastVoipUiActivityTimestampSec),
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
        var X = {};
        (W != null && (X.numAnrs = W),
          q != null && (X.lastVoipActivity = q),
          U != null && (X.lastVoipActivityTimestampSec = U),
          V != null && (X.timeFirstAnrSinceCallStartSec = V),
          H != null && (X.lastVoipUiActivity = H),
          G != null && (X.lastVoipUiActivityTimestampSec = G));
        var Y;
        if (
          l.eventType ===
          o("WAWebVoipJsonParserPayloads").FieldstatsPayloadType.Call
        ) {
          var Z = new (o("WAWebCallWamEvent").CallWamEvent)(c);
          (r("isEmptyObject")(X) ||
            (Z.set(X),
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
            (Y = Z));
        } else Y = Ce(c);
        await Y.commitAndWaitForFlush(l.uploadInRealtime);
        var ee = p
          ? babelHelpers.extends({}, c, X)
          : babelHelpers.extends({}, c);
        (t != null && p && (ee.userRating = t),
          await o("WAWebVoipLabMetricsFile").patchLabMetricsSelfRow(ee),
          o("WAWebVoipCallRatingStore").markPersistedFieldstatsHandedOff(n),
          o("WAWebVoipCrashRecovery").clearCallRandomIdMarker(e.callRandomId),
          j.add(e),
          Ee(e),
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
          await o("WAWebVoipCallStatsFileCleanup").cleanupPersistedFieldstats(
            i,
          ));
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
    function Fe() {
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
              M ||
                (M = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [IDBFS] Successfully synced filesystem in ",
                  "ms",
                ])),
              t,
            );
          })
          .catch(function (e) {
            o("WALogger")
              .ERROR(
                w ||
                  (w = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [IDBFS] Failed to sync filesystem",
                  ])),
              )
              .catching(r("getErrorSafe")(e));
          });
      });
    }
    ((l.MEDIA_PERMISSION_LOOKUP_TIMEOUT_MS = V),
      (l.FRONTEND_VIDEO_SNAPSHOT_TIMEOUT_MS = H),
      (l.CLOSED_TAB_CALL_RING_LOOKUP_TIMEOUT_MS = G),
      (l.handleFieldstatsReady = ae),
      (l.sendStoredFieldstats = be),
      (l.requestStoredFieldstatsSend = Se),
      (l.syncVoipPersistentFSWithIdleCallback = Fe));
  },
  98,
);
