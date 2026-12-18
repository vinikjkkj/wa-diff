__d(
  "WAWebVoipStartCall",
  [
    "fbt",
    "JSResourceForInteraction",
    "WAComms",
    "WALogger",
    "WAPromiseRaceAbort",
    "WAWebAdvSyncDeviceListApi",
    "WAWebBuildConstants",
    "WAWebCallCollection",
    "WAWebContactCollection",
    "WAWebCoreActionsODS",
    "WAWebEnsureVoipInited",
    "WAWebEnvironment",
    "WAWebFbtIntlList",
    "WAWebFindChatAction",
    "WAWebFrontendContactGetters",
    "WAWebLidMigrationUtils",
    "WAWebNoop",
    "WAWebNotificationIconUtils",
    "WAWebODS",
    "WAWebOpenCoexCallingFirstTimeModalUtils",
    "WAWebPageVisibilityRecency",
    "WAWebPipController",
    "WAWebSendMsgDatabaseJob",
    "WAWebSendTcTokenChatAction",
    "WAWebShouldShowCallButtons",
    "WAWebToast.react",
    "WAWebToastManager",
    "WAWebUserUtils",
    "WAWebUsernameTypes",
    "WAWebVoipActionWriteCallLogEventUpdateJoinableLoadable",
    "WAWebVoipActivityTracker",
    "WAWebVoipAutoPopoutLoader",
    "WAWebVoipBootInitDecision",
    "WAWebVoipCallAudioUnlock",
    "WAWebVoipCallBlockedModals",
    "WAWebVoipCallFromUiStore",
    "WAWebVoipCallIdProvider",
    "WAWebVoipCancelOutgoingCall",
    "WAWebVoipDeferredBootLogging",
    "WAWebVoipDeferredJoinAccept",
    "WAWebVoipGatingUtils",
    "WAWebVoipInitEventEmitter",
    "WAWebVoipJoinVoiceChat",
    "WAWebVoipOngoingCallCollection",
    "WAWebVoipOngoingCallJoinDevices",
    "WAWebVoipOutgoingCallBlockedLog",
    "WAWebVoipOutgoingCallConsent",
    "WAWebVoipOutgoingCallPreSetup",
    "WAWebVoipOutgoingCallQpl",
    "WAWebVoipOutgoingSetupLatencyMode",
    "WAWebVoipOutgoingSetupLatencyStore",
    "WAWebVoipPeerTcToken",
    "WAWebVoipStackInterface",
    "WAWebVoipStartCallPermissions",
    "WAWebVoipThreadPoolManagerRegistry",
    "WAWebVoipTransferredGroupCallJoin",
    "WAWebVoipUiLoadable",
    "WAWebVoipUiVideoCallLoadable",
    "WAWebVoipUiVideoGroupCallLoadable",
    "WAWebWamEnumLobbyEntryPointType",
    "WAWebWindowsHybridBridgeInitiator",
    "WDSToastImperativeHost",
    "cr:17219",
    "getErrorSafe",
    "nullthrows",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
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
      j = z || (z = o("react")),
      K = "#aa6627",
      Q = 3e4,
      X = 6e4,
      Y = (e = n("cr:17219")) != null ? e : {},
      J = Y.getWindowsBridge;
    function Z(e, t) {
      var n;
      return (n = o("WAWebVoipAutoPopoutLoader").getAutoPopout()) == null
        ? void 0
        : n.maybePreOpenAutoPopoutForOutgoingCall(e, t);
    }
    function ee(e) {
      var t;
      (t = o("WAWebVoipAutoPopoutLoader").getAutoPopout()) == null ||
        t.closePreOpenedAutoPopout(e);
    }
    function te() {
      var e, t;
      return (e =
        (t = o("WAWebVoipAutoPopoutLoader").getAutoPopout()) == null
          ? void 0
          : t.awaitAutoPopoutReadyOrAbandon()) != null
        ? e
        : Promise.resolve();
    }
    var ne = 5;
    function re(e, t) {
      return e != null && t != null ? t - e : null;
    }
    function oe(e, t) {
      var n = t.coexModalMs,
        r = t.devicePermissionsMs,
        a = t.intentTs,
        i = t.successTs;
      if (!(a == null || i == null)) {
        var l = i - a - (r != null ? r : 0) - (n != null ? n : 0);
        l < 0 ||
          o("WAWebVoipOutgoingSetupLatencyStore").setOutgoingCallSetupActiveMs(
            Math.round(l),
            e,
          );
      }
    }
    function ae(e, t) {
      return e().then(
        function () {},
        function (e) {
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: bundle preload failed",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs(t);
        },
      );
    }
    function ie() {
      return ae(
        o("WAWebVoipUiVideoGroupCallLoadable").requireBundle,
        "voip-preload-group-call-bundle",
      );
    }
    function le(e) {
      r("WAWebEnvironment").isWindows ||
        (r("WAWebCallCollection").setPendingOutgoingCall({
          abortController: e.abortController,
          isGroup: e.isGroup,
          isJoin: e.isJoin,
          isVideo: e.isVideo,
        }),
        r("WAWebPipController").openVoipUiPiPForOutgoing());
    }
    async function se(e) {
      var t = ue(e);
      return t.status === "started" ? t.readiness : t;
    }
    function ue(e) {
      var t, n;
      if (
        r("WAWebCallCollection").pendingOutgoingCall != null ||
        ((t = r("WAWebCallCollection").pendingCallTransferLobby) == null
          ? void 0
          : t.isJoining) === !0
      )
        return (
          o("WALogger")
            .LOG(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: outgoing call already pending; ignoring duplicate start",
                ])),
            )
            .color(K),
          ee(e.popoutId),
          { notReady: { reason: "duplicate_start" }, status: "not_ready" }
        );
      e.isJoin || o("WAWebVoipCallAudioUnlock").releaseCallAudioUnlock();
      var a = new AbortController();
      ((n = o("WAWebVoipAutoPopoutLoader").getAutoPopout()) == null ||
        n.closePreOpenedAutoPopoutOnAbort(e.popoutId, a.signal),
        le({
          abortController: a,
          isGroup: e.isGroup,
          isJoin: e.isJoin,
          isVideo: e.isVideo,
        }));
      var i = ce(a);
      return (
        o("WAWebVoipOutgoingCallBlockedLog").logOutgoingCallBlockedWhenNotReady(
          i,
        ),
        { abortController: a, readiness: i, status: "started" }
      );
    }
    async function ce(e) {
      var t = o("WAWebEnsureVoipInited").ensureVoipInitialized(
        "call",
        e.signal,
      );
      t.catch(r("WAWebNoop"));
      try {
        await r("WAPromiseRaceAbort")(t, e.signal);
      } catch (t) {
        if (e.signal.aborted)
          return (
            o("WALogger")
              .LOG(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: outgoing call cancelled while waiting for VoIP init",
                  ])),
              )
              .color(K),
            { notReady: { reason: "user_cancelled" }, status: "not_ready" }
          );
        if (
          (o("WAWebVoipCancelOutgoingCall").cancelPendingOutgoingCall(),
          t instanceof o("WAWebEnsureVoipInited").VoipInitUnavailableError)
        )
          return (
            o("WALogger")
              .LOG(
                m ||
                  (m = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: outgoing call stopped because VoIP init requires reload",
                  ])),
              )
              .color(K),
            {
              notReady: { reason: "reload_required", reloadReason: t.reason },
              status: "not_ready",
            }
          );
        var n = r("getErrorSafe")(t);
        return (
          o("WALogger")
            .ERROR(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: outgoing call: VoIP init failed, aborting",
                ])),
            )
            .catching(n)
            .sendLogs("voip-outgoing-ensure-init-failed"),
          o("WAWebVoipCallBlockedModals").showCouldNotPlaceCallModal(),
          {
            notReady: { initErrorName: n.name, reason: "init_failed" },
            status: "not_ready",
          }
        );
      }
      return (
        o("WAWebVoipGatingUtils").isWebCallingUiEnabled() &&
          (o("WAWebVoipThreadPoolManagerRegistry").notifyVoipWorkerIntent(
            e.signal,
          ),
          r("JSResourceForInteraction")("WAWebVoipSctpPrewarm")
            .__setRef("WAWebVoipStartCall")
            .load()
            .then(
              function (e) {
                e();
              },
              function (e) {
                o("WALogger")
                  .WARN(
                    _ ||
                      (_ = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: outgoing-intent SCTP prewarm module failed to load",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e));
              },
            )),
        { abortController: e, status: "ready" }
      );
    }
    async function de(e, t, n, r, a, i) {
      var l, s;
      if (
        (n === void 0 && (n = 0),
        r === void 0 && (r = 0),
        a === void 0 && (a = null),
        o("WAWebShouldShowCallButtons").refusesRestrictedPeerCall(e, "call") ||
          !(await o("WAWebVoipOutgoingCallConsent").hasOutgoingCallConsent(
            i.entryTrust,
            e,
            t,
          )))
      )
        return (o("WAWebVoipCallIdProvider").resetPendingCallId(), !1);
      var u = o(
          "WAWebOpenCoexCallingFirstTimeModalUtils",
        ).willShowCoexCallingFirstTimeModal(e)
          ? null
          : Z(t, !1),
        c =
          (l =
            (s = globalThis.document) == null ? void 0 : s.visibilityState) !=
          null
            ? l
            : "unknown",
        d = o("WAWebVoipOutgoingCallQpl").startVoipOutgoingCallQpl({
          bool: {
            boot_deferred: o(
              "WAWebVoipBootInitDecision",
            ).isDeferredVoipBootInitEnabled(),
            is_video: t,
            is_hidden_at_start: c !== "visible",
            socket_connected_at_start: o("WAComms").isSocketConnected(),
            voip_init_in_flight_at_start: o(
              "WAWebVoipInitEventEmitter",
            ).VoipInitEventEmitter.getIsVoipInitAttemptInFlight(),
            voip_inited_at_start: o(
              "WAWebVoipInitEventEmitter",
            ).VoipInitEventEmitter.getIsVoipInited(),
            was_hidden_within_30s: o(
              "WAWebPageVisibilityRecency",
            ).wasDocumentHiddenWithinMs(Q),
          },
          int: {
            call_from_ui: n != null ? n : 0,
            ms_since_visibility_visible: Math.round(
              o("WAWebPageVisibilityRecency").getMsSinceDocumentVisible(),
            ),
            last_hidden_duration_ms: Math.round(
              o("WAWebPageVisibilityRecency").getLastHiddenDurationMs(),
            ),
            ms_since_last_socket_rx: Math.round(
              o("WAComms").getMsSinceLastInboundRx(),
            ),
          },
          string: { visibility_state_at_start: c },
        });
      try {
        var m = await pe(d, e, t, n, r, a, u);
        return m;
      } catch (e) {
        throw (
          ee(u),
          d.isActive() &&
            o("WAWebVoipOutgoingCallQpl").endVoipOutgoingCallQplFail(
              d,
              "unexpected_error",
            ),
          e
        );
      }
    }
    function me(e) {
      if (o("WAWebVoipOutgoingSetupLatencyMode").isSocketHealthCheckEnabled()) {
        o("WAWebVoipOutgoingCallQpl").voipOutgoingCallQplAddPoint(
          e,
          o("WAWebVoipOutgoingCallQpl").VoipOutgoingCallQplPoint
            .SOCKET_HEALTH_CHECK_START,
        );
        var t = !1;
        ((!o("WAComms").isSocketConnected() ||
          o("WAComms").getMsSinceLastInboundRx() > X) &&
          (o("WAComms").forceAbortSocketConnection(),
          o("WAComms").forceResetSocketLoop(),
          (t = !0)),
          o("WAWebVoipOutgoingCallQpl").voipOutgoingCallQplAddAnnotations(e, {
            bool: { socket_reconnect_triggered: t },
          }),
          o("WAWebVoipOutgoingCallQpl").voipOutgoingCallQplAddPoint(
            e,
            o("WAWebVoipOutgoingCallQpl").VoipOutgoingCallQplPoint
              .SOCKET_HEALTH_CHECK_END,
          ));
      }
    }
    async function pe(e, t, n, a, i, l, s) {
      var u = o("WAWebVoipOutgoingCallPreSetup").nowMs(),
        c =
          l != null
            ? l
            : o("WAWebVoipCallIdProvider").consumeOrGenerateCallId();
      if (
        (o("WAWebVoipCallIdProvider").resetPendingCallId(),
        o("WAWebVoipCallFromUiStore").setCallFromUi(a),
        await o("WAWebVoipCallBlockedModals").showCallBlockedModalIfNeeded())
      )
        return (
          o("WAWebVoipOutgoingCallQpl").endVoipOutgoingCallQplCancel(
            e,
            "call_blocked",
          ),
          ee(s),
          !1
        );
      (o("WAWebVoipActivityTracker").startActivityTracking(),
        o("WAWebVoipActivityTracker").startUiActivityTracking(),
        o("WAWebVoipStartCallPermissions").preloadStartCallPermissionDialog(),
        o("WAWebVoipOutgoingCallQpl").voipOutgoingCallQplAddPoint(
          e,
          o("WAWebVoipOutgoingCallQpl").VoipOutgoingCallQplPoint
            .VOIP_READY_START,
        ));
      var d = await _e(e, t, n, s);
      if (d == null) return !1;
      var m = d.devicePermissionsMs,
        p = d.peerPnWid,
        _ = d.peerWid,
        C = d.permission,
        b = d.signal,
        v = o("WAWebVoipOutgoingCallPreSetup").nowMs();
      (o("WAWebVoipOutgoingCallQpl").voipOutgoingCallQplAddPoint(
        e,
        o("WAWebVoipOutgoingCallQpl").VoipOutgoingCallQplPoint
          .COEX_FIRST_TIME_MODAL_START,
      ),
        o(
          "WAWebOpenCoexCallingFirstTimeModalUtils",
        ).willShowCoexCallingFirstTimeModal(t) && ee(s));
      var S = await o(
          "WAWebOpenCoexCallingFirstTimeModalUtils",
        ).maybeShowCoexCallingSMBFirstTimeModal(),
        R = await o(
          "WAWebOpenCoexCallingFirstTimeModalUtils",
        ).maybeShowCoexCallingConsumerFirstTimeModal(t);
      ((S || R) &&
        o("WAWebVoipOutgoingCallQpl").voipOutgoingCallQplAddAnnotations(e, {
          bool: { coex_first_time_modal_shown: !0 },
        }),
        o("WAWebVoipOutgoingCallQpl").voipOutgoingCallQplAddPoint(
          e,
          o("WAWebVoipOutgoingCallQpl").VoipOutgoingCallQplPoint
            .COEX_FIRST_TIME_MODAL_END,
        ));
      var L = re(v, o("WAWebVoipOutgoingCallPreSetup").nowMs());
      (o("WAWebVoipOutgoingCallQpl").voipOutgoingCallQplAddPoint(
        e,
        o("WAWebVoipOutgoingCallQpl").VoipOutgoingCallQplPoint.SETUP_START,
      ),
        o("WAWebVoipOutgoingCallQpl").voipOutgoingCallQplAddPoint(
          e,
          o("WAWebVoipOutgoingCallQpl").VoipOutgoingCallQplPoint
            .SETUP_STACK_INTERFACE_START,
        ),
        o("WAWebVoipOutgoingCallQpl").voipOutgoingCallQplAddPoint(
          e,
          o("WAWebVoipOutgoingCallQpl").VoipOutgoingCallQplPoint
            .SETUP_FANOUT_LIST_START,
        ),
        o("WAWebVoipOutgoingCallQpl").voipOutgoingCallQplAddPoint(
          e,
          o("WAWebVoipOutgoingCallQpl").VoipOutgoingCallQplPoint
            .SETUP_GET_TC_TOKEN_START,
        ),
        o("WAWebVoipOutgoingCallQpl").voipOutgoingCallQplAddPoint(
          e,
          o("WAWebVoipOutgoingCallQpl").VoipOutgoingCallQplPoint
            .SETUP_SEND_TC_TOKEN_START,
        ),
        o("WAWebVoipOutgoingCallQpl").voipOutgoingCallQplAddPoint(
          e,
          o("WAWebVoipOutgoingCallQpl").VoipOutgoingCallQplPoint
            .SETUP_UI_BUNDLE_PRELOAD_START,
        ),
        n &&
          o("WAWebVoipOutgoingCallQpl").voipOutgoingCallQplAddPoint(
            e,
            o("WAWebVoipOutgoingCallQpl").VoipOutgoingCallQplPoint
              .SETUP_VIDEO_BUNDLE_PRELOAD_START,
          ));
      var E = Promise.all([
        o("WAWebVoipStackInterface")
          .getVoipStackInterface()
          .then(function (t) {
            return (
              o("WAWebVoipOutgoingCallQpl").voipOutgoingCallQplAddPoint(
                e,
                o("WAWebVoipOutgoingCallQpl").VoipOutgoingCallQplPoint
                  .SETUP_STACK_INTERFACE_END,
              ),
              t
            );
          }),
        o("WAWebSendMsgDatabaseJob")
          .getFanOutListJob([_])
          .then(function (t) {
            return (
              o("WAWebVoipOutgoingCallQpl").voipOutgoingCallQplAddPoint(
                e,
                o("WAWebVoipOutgoingCallQpl").VoipOutgoingCallQplPoint
                  .SETUP_FANOUT_LIST_END,
              ),
              t
            );
          }),
        o("WAWebVoipPeerTcToken")
          .fetchPeerTcToken(t)
          .then(function (t) {
            return (
              o("WAWebVoipOutgoingCallQpl").voipOutgoingCallQplAddPoint(
                e,
                o("WAWebVoipOutgoingCallQpl").VoipOutgoingCallQplPoint
                  .SETUP_GET_TC_TOKEN_END,
              ),
              t
            );
          }),
        o("WAWebSendTcTokenChatAction")
          .sendTcToken(_)
          .then(function (t) {
            return (
              o("WAWebVoipOutgoingCallQpl").voipOutgoingCallQplAddPoint(
                e,
                o("WAWebVoipOutgoingCallQpl").VoipOutgoingCallQplPoint
                  .SETUP_SEND_TC_TOKEN_END,
              ),
              t
            );
          }),
        ae(
          o("WAWebVoipUiLoadable").requireBundle,
          "voip-start-call-preload-ui",
        ).then(function (t) {
          return (
            o("WAWebVoipOutgoingCallQpl").voipOutgoingCallQplAddPoint(
              e,
              o("WAWebVoipOutgoingCallQpl").VoipOutgoingCallQplPoint
                .SETUP_UI_BUNDLE_PRELOAD_END,
            ),
            t
          );
        }),
        n
          ? ae(
              o("WAWebVoipUiVideoCallLoadable").requireBundle,
              "voip-start-call-preload-video",
            ).then(function (t) {
              return (
                o("WAWebVoipOutgoingCallQpl").voipOutgoingCallQplAddPoint(
                  e,
                  o("WAWebVoipOutgoingCallQpl").VoipOutgoingCallQplPoint
                    .SETUP_VIDEO_BUNDLE_PRELOAD_END,
                ),
                t
              );
            })
          : void 0,
      ]);
      E.catch(r("WAWebNoop"));
      try {
        var k = await r("WAPromiseRaceAbort")(E, b),
          I = k[0],
          T = k[1],
          D = k[2];
        if (
          (o("WAWebVoipOutgoingCallQpl").voipOutgoingCallQplAddPoint(
            e,
            o("WAWebVoipOutgoingCallQpl").VoipOutgoingCallQplPoint.SETUP_END,
          ),
          I == null)
        )
          return (
            o("WALogger")
              .ERROR(
                f ||
                  (f = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: startWAWebVoipCall: voipStackInterface is null",
                  ])),
              )
              .sendLogs("voip: startWAWebVoipCall: voipStackInterface is null"),
            o("WAWebVoipOutgoingCallQpl").endVoipOutgoingCallQplFail(
              e,
              "voip_stack_interface_null",
            ),
            o("WAWebVoipCancelOutgoingCall").cancelPendingOutgoingCall(),
            !1
          );
        s != null && (await r("WAPromiseRaceAbort")(te(), b));
        var x = $e(T, "callStart");
        if (
          (o("WALogger")
            .LOG(
              g ||
                (g = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: startWAWebVoipCall: Placing LID call",
                ])),
            )
            .color(K),
          o("WAWebVoipGatingUtils").isWinHybridPlusEnabled())
        ) {
          var $;
          o("WALogger").LOG(
            h ||
              (h = babelHelpers.taggedTemplateLiteralLoose([
                'voip: [HYBRID+] placing 1:1 call via "',
                '" stack (expect "web" = WASM)',
              ])),
            ($ = I == null ? void 0 : I.type) != null ? $ : "null",
          );
        }
        (o("WAWebVoipActivityTracker").trackActivity(
          n
            ? o("WAWebVoipActivityTracker").VoipActivity
                .START_OUTGOING_VIDEO_CALL
            : o("WAWebVoipActivityTracker").VoipActivity
                .START_OUTGOING_AUDIO_CALL,
        ),
          o("WAWebVoipActivityTracker").trackUiActivity(
            o("WAWebVoipActivityTracker").VoipUiActivity
              .USER_INITIATE_OUTGOING_CALL,
          ),
          o("WAWebCoreActionsODS").logCallAttempt(),
          n
            ? r("WAWebODS").incr("web.call.outgoing.video")
            : r("WAWebODS").incr("web.call.outgoing.audio"),
          o("WAWebVoipStartCallPermissions").markCallStart(c, C),
          o("WAWebVoipOutgoingCallQpl").voipOutgoingCallQplAddPoint(
            e,
            o("WAWebVoipOutgoingCallQpl").VoipOutgoingCallQplPoint
              .START_CALL_START,
          ),
          await I.startCall(
            _,
            x,
            c,
            n,
            (p != null ? p : _).toString({ legacy: !0 }),
            !1,
            D,
            a,
            i,
            null,
          ),
          o("WAWebVoipOutgoingCallQpl").voipOutgoingCallQplAddPoint(
            e,
            o("WAWebVoipOutgoingCallQpl").VoipOutgoingCallQplPoint
              .START_CALL_END,
          ),
          oe(c, {
            coexModalMs: L,
            devicePermissionsMs: m,
            intentTs: u,
            successTs: o("WAWebVoipOutgoingCallPreSetup").nowMs(),
          }),
          o("WAWebVoipOutgoingCallQpl").endVoipOutgoingCallQplSuccess(e));
      } catch (t) {
        if (b.aborted)
          return (
            o("WALogger")
              .LOG(
                y ||
                  (y = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: startWAWebVoipCall: cancelled before signaling",
                  ])),
              )
              .color(K),
            o("WAWebVoipOutgoingCallQpl").endVoipOutgoingCallQplCancel(
              e,
              "aborted_before_signaling",
            ),
            !1
          );
        throw (
          o("WAWebVoipOutgoingCallQpl").endVoipOutgoingCallQplFail(
            e,
            "setup_or_signaling_error",
          ),
          o("WAWebVoipCancelOutgoingCall").cancelPendingOutgoingCall(),
          t
        );
      }
      return (await xe(n), !0);
    }
    async function _e(e, t, n, r) {
      var a = ue({ isGroup: !1, isJoin: !1, isVideo: n, popoutId: r });
      if (a.status === "not_ready")
        return (
          o("WAWebVoipOutgoingCallQpl").endVoipOutgoingCallQplNotReady(
            e,
            a.notReady,
          ),
          null
        );
      var i = a.abortController,
        l = a.readiness,
        s = i.signal,
        u = fe() ? ge(e, t, n, s) : null;
      try {
        var c = await (u == null
          ? he(e, l)
          : ye(e, t, { abortController: i, preSetup: u, readiness: l }));
        if (!c) return null;
        o("WAWebVoipOutgoingCallQpl").voipOutgoingCallQplAddPoint(
          e,
          o("WAWebVoipOutgoingCallQpl").VoipOutgoingCallQplPoint.VOIP_READY_END,
        );
        var d = o("WAWebVoipOutgoingCallPreSetup").nowMs();
        if ((me(e), u != null))
          return be(e, t, await u, { signal: s, voipReadyTs: d });
        var m = await o(
          "WAWebVoipOutgoingCallPreSetup",
        ).runOutgoingCallPreSetup(e, t, n, s);
        return o("WAWebVoipOutgoingCallPreSetup").finishOutgoingCallPreSetup(
          e,
          t,
          m,
          { signal: s, voipReadyTs: d },
        );
      } catch (t) {
        throw (u != null && ve(e, i), t);
      }
    }
    function fe() {
      return (
        !o(
          "WAWebVoipInitEventEmitter",
        ).VoipInitEventEmitter.getIsVoipInited() &&
        o(
          "WAWebVoipBootInitDecision",
        ).isDeferredVoipBootEarlyModulePrefetchEnabled()
      );
    }
    function ge(e, t, n, a) {
      (o("WAWebVoipOutgoingCallQpl").voipOutgoingCallQplAddAnnotations(e, {
        bool: { pre_setup_overlapped_voip_init: !0 },
      }),
        o("WAWebVoipDeferredBootLogging").safelyLogVoipDeferredBootEvent(
          function () {
            o("WALogger").LOG(
              C ||
                (C = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [deferred-boot] intent pre_setup_during_init",
                ])),
            );
          },
        ));
      var i = o("WAWebVoipOutgoingCallPreSetup").runOutgoingCallPreSetup(
        e,
        t,
        n,
        a,
      );
      return (i.catch(r("WAWebNoop")), i);
    }
    async function he(e, t) {
      var n = await t;
      return n.status === "not_ready"
        ? (o("WAWebVoipOutgoingCallQpl").endVoipOutgoingCallQplNotReady(
            e,
            n.notReady,
          ),
          !1)
        : !0;
    }
    async function ye(e, t, n) {
      var r = n.abortController,
        a = n.preSetup,
        i = n.readiness,
        l = r.signal,
        s = await Promise.race([i, Ce(a, l)]);
      e: {
        var u = s;
        if (
          ((typeof u == "object" && u !== null) || typeof u == "function") &&
          u.status === "ready"
        )
          return !0;
        if (
          ((typeof u == "object" && u !== null) || typeof u == "function") &&
          u.status === "not_ready" &&
          "notReady" in u
        ) {
          var c = u.notReady;
          o("WAWebVoipOutgoingCallQpl").endVoipOutgoingCallQplNotReady(e, c);
          break e;
        }
        if (
          ((typeof u == "object" && u !== null) || typeof u == "function") &&
          u.status === "stopped" &&
          "stop" in u
        ) {
          var d = u.stop;
          o("WAWebVoipOutgoingCallPreSetup").stopOutgoingCallBeforeSetup(
            e,
            t,
            d,
            l,
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            u,
        );
      }
      return (r.abort(), !1);
    }
    function Ce(e, t) {
      return e.then(
        function (e) {
          return e.status === "stopped" && !t.aborted
            ? e
            : new Promise(r("WAWebNoop"));
        },
        function (e) {
          if (t.aborted) return new Promise(r("WAWebNoop"));
          throw e;
        },
      );
    }
    function be(e, t, n, r) {
      return n.status === "stopped" && r.signal.aborted
        ? (o("WAWebVoipOutgoingCallQpl").endVoipOutgoingCallQplCancel(
            e,
            "aborted_before_signaling",
          ),
          null)
        : o("WAWebVoipOutgoingCallPreSetup").finishOutgoingCallPreSetup(
            e,
            t,
            n,
            r,
          );
    }
    function ve(e, t) {
      var n;
      if (t.signal.aborted) {
        o("WAWebVoipOutgoingCallQpl").endVoipOutgoingCallQplCancel(
          e,
          "aborted_before_signaling",
        );
        return;
      }
      (o("WAWebVoipOutgoingCallQpl").endVoipOutgoingCallQplFail(
        e,
        "pre_setup_error",
      ),
        ((n = r("WAWebCallCollection").pendingOutgoingCall) == null
          ? void 0
          : n.abortController) === t &&
          o("WAWebVoipCancelOutgoingCall").cancelPendingOutgoingCall(),
        t.abort());
    }
    async function Se(e, t, n, a, i, l, s) {
      (i === void 0 && (i = 0),
        l === void 0 && (l = 0),
        o("WALogger")
          .LOG(
            b ||
              (b = babelHelpers.taggedTemplateLiteralLoose([
                "voip: startWAWebVoipCall: Placing Group call",
              ])),
          )
          .color(K));
      var u = o("WAWebVoipCallIdProvider").consumeOrGenerateCallId();
      (o("WAWebVoipCallFromUiStore").setCallFromUi(i),
        o("WAWebVoipActivityTracker").startActivityTracking(),
        o("WAWebVoipActivityTracker").startUiActivityTracking(),
        o("WAWebVoipActivityTracker").trackActivity(
          t
            ? o("WAWebVoipActivityTracker").VoipActivity
                .START_OUTGOING_VIDEO_GROUP_CALL
            : o("WAWebVoipActivityTracker").VoipActivity
                .START_OUTGOING_AUDIO_GROUP_CALL,
        ),
        o("WAWebVoipActivityTracker").trackUiActivity(
          o("WAWebVoipActivityTracker").VoipUiActivity
            .USER_INITIATE_OUTGOING_CALL,
        ),
        o("WAWebVoipStartCallPermissions").preloadStartCallPermissionDialog());
      var c = await se({ isGroup: !0, isJoin: !1, isVideo: t, popoutId: s });
      if (c.status !== "not_ready") {
        var d = c.abortController.signal,
          m = await o(
            "WAWebVoipStartCallPermissions",
          ).checkStartCallPermissions(t, d);
        if (m == null) {
          if (d.aborted) return;
          o("WAWebVoipCancelOutgoingCall").cancelPendingOutgoingCall();
          return;
        }
        var p = o("WAWebUserUtils").getMeLidUserOrThrow(),
          _ = p ? o("WAWebContactCollection").ContactCollection.get(p) : null,
          f = _ ? o("WAWebFrontendContactGetters").getUsername(_) : null,
          g = Promise.all([
            o("WAWebVoipStackInterface").getVoipStackInterface(),
            Pe(e),
            ae(
              o("WAWebVoipUiLoadable").requireBundle,
              "voip-start-group-call-preload-ui",
            ),
            t
              ? ae(
                  o("WAWebVoipUiVideoCallLoadable").requireBundle,
                  "voip-start-group-call-preload-video",
                )
              : void 0,
            t
              ? ae(
                  o("WAWebVoipUiVideoGroupCallLoadable").requireBundle,
                  "voip-start-group-call-preload-video-group",
                )
              : void 0,
          ]);
        g.catch(r("WAWebNoop"));
        try {
          var h,
            y = await r("WAPromiseRaceAbort")(g, d),
            C = y[0],
            L = y[1],
            E = L.gcDeviceJidsCsv,
            k = L.gcUserJids,
            I = L.gcUserPnJids;
          await Promise.all(
            k.map(function (e) {
              return o("WAWebSendTcTokenChatAction").sendTcToken(e);
            }),
          );
          var T =
            (h = a == null ? void 0 : a.toString({ legacy: !0 })) != null
              ? h
              : "";
          o("WALogger")
            .LOG(
              v ||
                (v = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: startWAWebVoipGroupCall: gid=",
                  " users=",
                  " name=",
                  "",
                ])),
              T,
              k,
              n,
            )
            .color(K);
          var D = a
            ? await o("WAWebNotificationIconUtils").getNotificationIconByWid(
                a,
                new AbortController().signal,
                o("WAWebNotificationIconUtils").USER_DEFAULT_ICON,
              )
            : o("WAWebNotificationIconUtils").USER_DEFAULT_ICON;
          if (d.aborted) {
            o("WALogger")
              .LOG(
                S ||
                  (S = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: startWAWebVoipGroupCall: cancelled before signaling",
                  ])),
              )
              .color(K);
            return;
          }
          (s != null && (await r("WAPromiseRaceAbort")(te(), d)),
            o("WAWebCoreActionsODS").logCallAttempt(),
            t
              ? r("WAWebODS").incr("web.call.outgoing.group.video")
              : o("WAWebCoreActionsODS").logCallOutgoingGroupAudio(),
            o("WAWebVoipStartCallPermissions").markCallStart(u, m),
            await (C == null
              ? void 0
              : C.startGroupCall(
                  I.map(function (e) {
                    var t;
                    return (t =
                      e == null ? void 0 : e.toString({ legacy: !0 })) != null
                      ? t
                      : "";
                  }),
                  k.map(function (e) {
                    return e.toString({ legacy: !0 });
                  }),
                  E,
                  u,
                  t,
                  T,
                  !1,
                  "",
                  n,
                  D,
                  i,
                  l,
                  o("WAWebUsernameTypes").serializeMaybeUsername(f),
                )));
        } catch (e) {
          if (d.aborted) {
            o("WALogger")
              .LOG(
                R ||
                  (R = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: startWAWebVoipGroupCall: cancelled before signaling",
                  ])),
              )
              .color(K);
            return;
          }
          throw (
            o("WAWebVoipCancelOutgoingCall").cancelPendingOutgoingCall(),
            e
          );
        }
        await xe(t);
      }
    }
    async function Re(e, t, n, r) {
      var a, i;
      if (
        (n === void 0 && (n = 0),
        r === void 0 && (r = 0),
        o("WAWebShouldShowCallButtons").refusesRestrictedChatCall(
          e,
          "group call",
        ))
      ) {
        o("WAWebVoipCallIdProvider").resetPendingCallId();
        return;
      }
      var l = Z(t, !0);
      if (
        await o("WAWebVoipCallBlockedModals").showCallBlockedModalIfNeeded()
      ) {
        (o("WAWebVoipCallIdProvider").resetPendingCallId(), ee(l));
        return;
      }
      var s = ke(
        ((a =
          (i = e.groupMetadata) == null ? void 0 : i.participants.toArray()) !=
        null
          ? a
          : []
        ).map(function (e) {
          return e.id;
        }),
        "startWAWebVoipGroupCallFromChat",
      );
      if (s == null) {
        (o("WAWebVoipCallIdProvider").resetPendingCallId(), ee(l));
        return;
      }
      await Se(s, t, e.name || e.formattedTitle, e.id, n, r, l);
    }
    async function Le(e, t, n, a, i) {
      (n === void 0 && (n = 0), a === void 0 && (a = 0));
      var l = e.filter(function (e) {
          return !o("WAWebUserUtils").isMeAccount(e.id);
        }),
        s = l.length > 1 ? Z(t, !0) : null;
      if (
        await o("WAWebVoipCallBlockedModals").showCallBlockedModalIfNeeded()
      ) {
        (o("WAWebVoipCallIdProvider").resetPendingCallId(), ee(s));
        return;
      }
      if (l.length === 0) {
        o("WAWebVoipCallIdProvider").resetPendingCallId();
        return;
      }
      if (l.length === 1) {
        await de(l[0].id, t, n, a, null, i);
        return;
      }
      var u = r("WAWebFbtIntlList")(
        l.map(function (e) {
          return o("WAWebFrontendContactGetters").getFormattedShortName(e);
        }),
        r("WAWebFbtIntlList").CONJUNCTIONS.NONE,
        r("WAWebFbtIntlList").DELIMITERS.COMMA,
      );
      await Se(
        l.map(function (e) {
          return e.id;
        }),
        t,
        u.toString(),
        void 0,
        n,
        a,
        s,
      );
    }
    async function Ee(e, t, n, r, a) {
      (n === void 0 && (n = 0), r === void 0 && (r = 0));
      var i = e.filter(function (e) {
          return (
            o("WAWebShouldShowCallButtons").canBeCallParticipant(e) &&
            !o("WAWebUserUtils").isMeAccount(e)
          );
        }).length,
        l = i > 1 ? Z(t, !0) : null;
      if (
        await o("WAWebVoipCallBlockedModals").showCallBlockedModalIfNeeded()
      ) {
        (o("WAWebVoipCallIdProvider").resetPendingCallId(), ee(l));
        return;
      }
      if (e.length === 0) {
        o("WAWebVoipCallIdProvider").resetPendingCallId();
        return;
      }
      var s = ke(e, "startWAWebVoipGroupCallFromWids");
      if (s == null) {
        (o("WAWebVoipCallIdProvider").resetPendingCallId(), ee(l));
        return;
      }
      if (s.length === 1) {
        await de(s[0], t, n, r, null, a);
        return;
      }
      await Se(s, t, "", void 0, n, r, l);
    }
    function ke(e, t) {
      var n = e.filter(function (e) {
        return o("WAWebShouldShowCallButtons").canBeCallParticipant(e);
      });
      n.length < e.length &&
        o("WALogger")
          .WARN(
            L ||
              (L = babelHelpers.taggedTemplateLiteralLoose([
                "voip: ",
                ": dropped ",
                " non-callable participant(s) of ",
                "",
              ])),
            t,
            e.length - n.length,
            e.length,
          )
          .sendLogs("voip-group-call-dropped-non-callable");
      var r = n.filter(function (e) {
        return !o("WAWebUserUtils").isMeAccount(e);
      });
      return r.length === 0
        ? (o("WALogger")
            .ERROR(
              E ||
                (E = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: ",
                  ": nothing callable in a list of ",
                  "",
                ])),
              t,
              e.length,
            )
            .sendLogs("voip-group-call-no-callable-participants"),
          o("WDSToastImperativeHost").showWDSToast({
            testid: "toast-body",
            align: "start",
            type: "error",
            message: s._(/*BTDS*/ ""),
          }),
          null)
        : r;
    }
    async function Ie(e, t, n) {
      var r;
      (t === void 0 &&
        (t = o("WAWebWamEnumLobbyEntryPointType").LOBBY_ENTRY_POINT_TYPE
          .SECOND_NOTIFICATION),
        n === void 0 && (n = !0),
        o("WALogger")
          .LOG(
            k ||
              (k = babelHelpers.taggedTemplateLiteralLoose([
                "voip: joinOngoingCallByCallId: callId=",
                ", lobbyEntryPoint=",
                "",
              ])),
            e,
            t,
          )
          .color(K),
        o("WAWebVoipActivityTracker").startActivityTracking(),
        o("WAWebVoipActivityTracker").startUiActivityTracking(),
        o("WAWebVoipActivityTracker").trackUiActivity(
          o("WAWebVoipActivityTracker").VoipUiActivity.USER_JOIN_ONGOING_CALL,
        ));
      var a = o(
        "WAWebVoipOngoingCallCollection",
      ).WAWebVoipOngoingCallCollection.getByCallId(e);
      if (a == null) {
        (o("WALogger")
          .LOG(
            I ||
              (I = babelHelpers.taggedTemplateLiteralLoose([
                "voip: joinOngoingCallByCallId: no call for ",
                "",
              ])),
            e,
          )
          .color(K),
          o("WAWebToastManager").ToastManager.open(
            j.jsx(o("WAWebToast.react").Toast, { msg: s._(/*BTDS*/ "") }),
          ),
          o("WAWebVoipActivityTracker").clearAllActivityTracking());
        return;
      }
      var i = a.to;
      if (i == null) {
        (o("WALogger")
          .LOG(
            T ||
              (T = babelHelpers.taggedTemplateLiteralLoose([
                "voip: joinOngoingCallByCallId: No chat found for call ID ",
                "",
              ])),
            e,
          )
          .color(K),
          o("WAWebToastManager").ToastManager.open(
            j.jsx(o("WAWebToast.react").Toast, { msg: s._(/*BTDS*/ "") }),
          ),
          o("WAWebVoipActivityTracker").clearAllActivityTracking());
        return;
      }
      var l = await o("WAWebFindChatAction").findOrCreateLatestChat(
          i,
          "voipNotification",
        ),
        u = l.chat;
      if (
        o("WAWebShouldShowCallButtons").refusesRestrictedChatCall(
          u,
          "group call join",
        )
      ) {
        o("WAWebVoipActivityTracker").clearAllActivityTracking();
        return;
      }
      var c = (r = a.isVideoCall) != null ? r : !1;
      await Te({
        callId: e,
        chat: u,
        isDeviceSwitch: n,
        isVideo: c,
        lobbyEntryPoint: t,
      });
    }
    async function Te(e) {
      var t,
        n,
        a = e.callId,
        i = e.chat,
        l = e.directJoinSurface,
        u = e.isDeviceSwitch,
        c = u === void 0 ? !1 : u,
        d = e.isVideo,
        m = e.joinAndAccept,
        p = m === void 0 ? !1 : m,
        _ = e.lobbyEntryPoint,
        f = _ === void 0 ? 0 : _;
      if (
        !o("WAWebShouldShowCallButtons").refusesRestrictedChatCall(
          i,
          "group call join",
        ) &&
        (o("WAWebVoipCallAudioUnlock").prepareCallAudioElement(), !(await De()))
      ) {
        (o("WAWebVoipActivityTracker").startActivityTracking(),
          o("WAWebVoipActivityTracker").startUiActivityTracking());
        var g = o("WAWebVoipTransferredGroupCallJoin").getGroupCallIdToJoin(a),
          h = o("WAWebVoipDeferredJoinAccept").planJoinAccept({
            directJoinSurface: l,
            isDeviceSwitch: c,
            joinAndAccept: p,
            ongoingCall: o(
              "WAWebVoipOngoingCallCollection",
            ).WAWebVoipOngoingCallCollection.getByCallId(a),
          }),
          y = await o(
            "WAWebVoipOngoingCallJoinDevices",
          ).checkOngoingCallJoinDevices(g, d, h.skipsLobby);
        if (y == null) {
          o("WAWebVoipActivityTracker").clearAllActivityTracking();
          return;
        }
        if (
          r("WAWebEnvironment").isWindows &&
          !o("WAWebVoipGatingUtils").isWinHybridPlusEnabled()
        ) {
          var C,
            b =
              J == null ||
              (C = J(
                r("WAWebWindowsHybridBridgeInitiator").WAWebVoipStartCall,
              )) == null
                ? void 0
                : C.voip;
          if (b == null) {
            (o("WALogger")
              .LOG(
                D ||
                  (D = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: joinOngoingWAWebVoipGroupCallPN: VoIP bridge is null",
                  ])),
              )
              .color(K),
              o("WAWebVoipActivityTracker").clearAllActivityTracking());
            return;
          }
          if (
            !("joinOngoingCall" in b) ||
            (o("WAWebBuildConstants").WINDOWS_BUILD != null &&
              o("WAWebBuildConstants").WINDOWS_BUILD.startsWith("2511")) ||
            (o("WAWebBuildConstants").WINDOWS_BUILD != null &&
              o("WAWebBuildConstants").WINDOWS_BUILD.startsWith("2514")) ||
            (o("WAWebBuildConstants").WINDOWS_BUILD != null &&
              o("WAWebBuildConstants").WINDOWS_BUILD.startsWith("2515")) ||
            (o("WAWebBuildConstants").WINDOWS_BUILD != null &&
              o("WAWebBuildConstants").WINDOWS_BUILD.startsWith("2516")) ||
            (o("WAWebBuildConstants").WINDOWS_BUILD != null &&
              o("WAWebBuildConstants").WINDOWS_BUILD.startsWith("2557")) ||
            (o("WAWebBuildConstants").WINDOWS_BUILD != null &&
              o("WAWebBuildConstants").WINDOWS_BUILD.startsWith("2558")) ||
            (o("WAWebBuildConstants").WINDOWS_BUILD != null &&
              o("WAWebBuildConstants").WINDOWS_BUILD.startsWith("2559"))
          ) {
            (o("WALogger")
              .LOG(
                x ||
                  (x = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: joinOngoingWAWebVoipGroupCallPN: unsupported",
                  ])),
              )
              .color(K),
              o("WAWebVoipActivityTracker").clearAllActivityTracking());
            return;
          }
        }
        var v = o(
          "WAWebVoipOngoingCallCollection",
        ).WAWebVoipOngoingCallCollection.getByCallId(a);
        if (v == null) {
          (o("WALogger")
            .LOG(
              $ ||
                ($ = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: joinOngoingWAWebVoipGroupCallPN: no call ",
                  "",
                ])),
              a,
            )
            .color(K),
            o("WAWebVoipActivityTracker").clearAllActivityTracking());
          return;
        } else if (v.callCreator == null) {
          (o("WALogger")
            .LOG(
              P ||
                (P = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: joinOngoingWAWebVoipGroupCallPN: no creator ",
                  "",
                ])),
              a,
            )
            .color(K),
            await o(
              "WAWebVoipActionWriteCallLogEventUpdateJoinableLoadable",
            ).cleanupJoinableCallLogLoadable(a),
            o("WAWebToastManager").ToastManager.open(
              j.jsx(o("WAWebToast.react").Toast, { msg: s._(/*BTDS*/ "") }),
            ),
            o("WAWebVoipActivityTracker").clearAllActivityTracking());
          return;
        }
        (o("WALogger")
          .LOG(
            N ||
              (N = babelHelpers.taggedTemplateLiteralLoose([
                "voip: joinOngoingWAWebVoipGroupCallPN: joining",
              ])),
          )
          .color(K),
          o("WAWebVoipActivityTracker").trackUiActivity(
            o("WAWebVoipActivityTracker").VoipUiActivity.USER_JOIN_ONGOING_CALL,
          ));
        var S = v.isVoiceChat === !0,
          R = S
            ? o("WAWebVoipJoinVoiceChat").getVoiceChatJoinParticipants(
                (t = v.callParticipants) != null ? t : [],
                v.callCreator,
              )
            : (n = v.callParticipants) != null
              ? n
              : [],
          L = R.map(function (e) {
            var t = o("WAWebLidMigrationUtils").toPn(e.participant);
            return (
              t == null &&
                o("WALogger")
                  .ERROR(
                    M ||
                      (M = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: joinOngoingWAWebVoipGroupCallPN: participant dropped - toPn() returned null",
                      ])),
                  )
                  .sendLogs(
                    "voip: StartPNCall: group join participant toPn failed",
                  ),
              t
            );
          }).filter(function (e) {
            return e != null && !o("WAWebUserUtils").isMeAccount(e);
          }),
          E = await se({ isGroup: !0, isJoin: !0, isVideo: d });
        if (E.status !== "not_ready") {
          var k = E.abortController.signal;
          k.addEventListener(
            "abort",
            function () {
              return o("WAWebVoipDeferredJoinAccept").cancelDeferredJoinAccept(
                g,
              );
            },
            { once: !0 },
          );
          var I = Promise.all([
            o("WAWebVoipStackInterface").getVoipStackInterface(),
            Pe(L, !0),
            ae(
              o("WAWebVoipUiLoadable").requireBundle,
              "voip-join-group-call-preload-ui",
            ),
            d
              ? ae(
                  o("WAWebVoipUiVideoCallLoadable").requireBundle,
                  "voip-join-group-call-preload-video",
                )
              : void 0,
            d
              ? ae(
                  o("WAWebVoipUiVideoGroupCallLoadable").requireBundle,
                  "voip-join-group-call-preload-video-group",
                )
              : void 0,
          ]);
          I.catch(r("WAWebNoop"));
          try {
            var T = await r("WAPromiseRaceAbort")(I, k),
              O = T[0],
              B = T[1],
              W = B.gcDeviceJidsCsv,
              q = B.gcUserJids,
              U = B.gcUserPnJids;
            await Promise.all(
              q.map(function (e) {
                return o("WAWebSendTcTokenChatAction").sendTcToken(e);
              }),
            );
            var V = i.id.isGroup() ? i.id.toString({ legacy: !0 }) : "";
            if (
              (o("WALogger")
                .LOG(
                  w ||
                    (w = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: startWAWebVoipGroupCallPN: groupJid: ",
                      "",
                    ])),
                  V,
                )
                .color(K),
              k.aborted)
            ) {
              o("WALogger")
                .LOG(
                  A ||
                    (A = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: joinOngoingWAWebVoipGroupCallPN: cancelled before signaling",
                    ])),
                )
                .color(K);
              return;
            }
            (o("WAWebCoreActionsODS").logCallGroupJoin(),
              o("WAWebVoipTransferredGroupCallJoin").mapJoinedSegmentToRootCall(
                v,
              ));
            var H = r("nullthrows")(v.callCreator).toString({
                legacy: !0,
                formatIncludeDevice: !0,
              }),
              G = U.map(function (e) {
                var t;
                return (t = e == null ? void 0 : e.toString({ legacy: !0 })) !=
                  null
                  ? t
                  : "";
              }),
              z = q.map(function (e) {
                return e.toString({ legacy: !0 });
              });
            if (S)
              await o("WAWebVoipJoinVoiceChat").joinOngoingVoiceChat({
                callCreatorJid: H,
                callId: g,
                chat: i,
                groupParticipantsDeviceJidsCsv: W,
                groupParticipantsLidUserJid: z,
                groupParticipantsPnUserJid: G,
                isDeviceSwitch: c,
                lobbyEntryPoint: f,
                signal: k,
                voipStackInterface: O,
              });
            else {
              var Q;
              await (O == null
                ? void 0
                : O.joinOngoingCall(
                    g,
                    H,
                    "",
                    G,
                    z,
                    W,
                    d,
                    V,
                    0,
                    !0,
                    (Q = v.callLinkToken) != null ? Q : "",
                    !1,
                    "",
                    o("WAWebVoipDeferredJoinAccept").startJoinAccept(
                      h,
                      g,
                      O == null ? void 0 : O.type,
                    ),
                    i.name || i.formattedTitle,
                    f,
                    c,
                  ));
            }
          } catch (e) {
            if (
              (o("WAWebVoipDeferredJoinAccept").cancelDeferredJoinAccept(g),
              k.aborted)
            ) {
              o("WALogger")
                .LOG(
                  F ||
                    (F = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: joinOngoingWAWebVoipGroupCallPN: cancelled before signaling",
                    ])),
                )
                .color(K);
              return;
            }
            throw (
              o("WAWebVoipCancelOutgoingCall").cancelPendingOutgoingCall(),
              e
            );
          }
          y.afterJoin();
        }
      }
    }
    async function De() {
      var e;
      return (await o(
        "WAWebVoipCallBlockedModals",
      ).showCallBlockedModalIfNeeded())
        ? !0
        : r("WAWebCallCollection").pendingOutgoingCall == null &&
            ((e = r("WAWebCallCollection").pendingCallTransferLobby) == null
              ? void 0
              : e.isJoining) !== !0
          ? !1
          : (o("WALogger")
              .LOG(
                O ||
                  (O = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: joinOngoingWAWebVoipGroupCallPN: a call is being placed, ignoring the join",
                  ])),
              )
              .color(K),
            !0);
    }
    async function xe(e) {
      try {
        if ("permissions" in navigator) {
          if (e) {
            var t = await navigator.permissions.query({ name: "camera" }),
              n = t.state === "granted";
            n ||
              o("WALogger").LOG(
                B ||
                  (B = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: JS doesn't have camera permissions for a video call",
                  ])),
              );
          }
          var r = await navigator.permissions.query({ name: "microphone" }),
            a = r.state === "granted";
          a ||
            o("WALogger").LOG(
              W ||
                (W = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: JS doesn't have microphone permissions for a call",
                ])),
            );
        }
      } catch (e) {
        o("WALogger").LOG(
          q ||
            (q = babelHelpers.taggedTemplateLiteralLoose([
              "voip: failed to check device permissions: ",
              "",
            ])),
          e,
        );
      }
    }
    function $e(e, t) {
      return e.length > ne
        ? (o("WALogger").LOG(
            U ||
              (U = babelHelpers.taggedTemplateLiteralLoose([
                "voip:",
                ": too many devices, removing companions",
              ])),
            t,
          ),
          e
            .filter(function (e) {
              return !e.isCompanion();
            })
            .map(function (e) {
              return e.toString({ legacy: !0, formatIncludeDevice: !0 });
            }))
        : e.map(function (e) {
            return e.toString({ legacy: !0, formatIncludeDevice: !0 });
          });
    }
    async function Pe(e, t) {
      t === void 0 && (t = !1);
      var n = o("WAWebUserUtils").getMeLidUserOrThrow(),
        r = e.map(function (e) {
          return o("WAWebLidMigrationUtils").toLid(e);
        }),
        a = e.filter(function (e, t) {
          return r[t] == null;
        });
      if (a.length > 0) {
        (o("WALogger")
          .LOG(
            V ||
              (V = babelHelpers.taggedTemplateLiteralLoose([
                "voip: getVoipParticipantJids: ",
                " participants unresolved, attempting usync",
              ])),
            a.length,
          )
          .color(K),
          await Promise.all(
            a.map(function (e) {
              return o("WAWebAdvSyncDeviceListApi").syncDeviceList({
                wids: [e],
                context: "voip",
                phash: null,
              });
            }),
          ),
          (r = e.map(function (e) {
            return o("WAWebLidMigrationUtils").toLid(e);
          })));
        var i = e.filter(function (e, t) {
          return r[t] == null;
        });
        i.length > 0
          ? o("WALogger")
              .ERROR(
                H ||
                  (H = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: getVoipParticipantJids: ",
                    " participants still unresolved after usync, stripping",
                  ])),
                i.length,
              )
              .sendLogs(
                "voip: getVoipParticipantJids: participants stripped after usync",
              )
          : o("WALogger")
              .LOG(
                G ||
                  (G = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: getVoipParticipantJids: usync resolved all participants successfully",
                  ])),
              )
              .color(K);
      }
      var l = [].concat(
          t ? [n] : [],
          r.filter(function (e) {
            return e != null && !o("WAWebUserUtils").isMeAccount(e);
          }),
        ),
        s = l.map(function (e) {
          return o("WAWebLidMigrationUtils").toPn(e);
        });
      await Promise.all(
        l.map(function (e) {
          return o("WAWebAdvSyncDeviceListApi").syncDeviceList({
            wids: [e],
            context: "voip",
            phash: null,
          });
        }),
      );
      var u = await Promise.all(
          l.map(function (e) {
            return o("WAWebSendMsgDatabaseJob").getFanOutListJob([e]);
          }),
        ),
        c = u.map(function (e) {
          var t = $e(e, "callStart"),
            n = t.join(",");
          return n;
        });
      return { gcUserJids: l, gcUserPnJids: s, gcDeviceJidsCsv: c };
    }
    ((l.preloadVoipBundleSafely = ae),
      (l.preloadGroupCallBundle = ie),
      (l.beginOutgoingCallWithMiniplayer = se),
      (l.startWAWebVoipCall = de),
      (l.startWAWebVoipGroupCallFromChat = Re),
      (l.startWAWebVoipGroupCallFromContacts = Le),
      (l.startWAWebVoipGroupCallFromWids = Ee),
      (l.joinOngoingCallByCallId = Ie),
      (l.joinOngoingWAWebVoipGroupCallPN = Te),
      (l.mapDeviceIds = $e));
  },
  226,
);
