__d(
  "WAWebVoipGatingUtils",
  [
    "WALogger",
    "WAOnceWithReset",
    "WATimeUtils",
    "WAWebABProps",
    "WAWebEnvironment",
    "WAWebUA",
    "getErrorSafe",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g = 500,
      h = 2,
      y = h,
      C = !1;
    function b() {
      if (o("WAWebUA").UA.isWebkit || o("WAWebUA").UA.isSafari) return !0;
      var e = navigator.userAgent;
      return !!/CriOS|FxiOS|iPhone|iPad|iPod/.test(e);
    }
    var v = null;
    function S() {
      if (v != null) return v;
      if (
        ((v = !1),
        !b() || window.OffscreenCanvas === void 0 || document === void 0)
      )
        return !1;
      try {
        var t = document.createElement("canvas");
        v = t.getContext("bitmaprenderer") != null;
      } catch (t) {
        (o("WALogger")
          .WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [portal-mode] bitmaprenderer probe failed",
              ])),
          )
          .catching(r("getErrorSafe")(t)),
          (v = !1));
      }
      return v;
    }
    function R(e) {
      return (e.isContextInPopoutWindow && e.windowEl !== window) || S();
    }
    function L() {
      var e = Reflect.get(window, "crossOriginIsolated");
      return typeof e == "boolean" ? e : null;
    }
    var E = new Uint8Array([
      0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 3, 2, 1, 0, 13, 3, 1, 0,
      0, 10, 7, 1, 5, 0, 6, 64, 11, 11,
    ]);
    function k() {
      try {
        return r("justknobx")._("8768");
      } catch (e) {
        return !0;
      }
    }
    function I() {
      var e = Reflect.get(window, "WebAssembly");
      if (typeof (e == null ? void 0 : e.validate) != "function") return "none";
      try {
        return e.validate(E) === !0 ? "ok" : "no_exceptions";
      } catch (e) {
        return "no_exceptions";
      }
    }
    var T = r("WAOnceWithReset")(function () {
      var e = L(),
        t = Reflect.get(window, "isSecureContext") === !0,
        n = String(e);
      if (window.SharedArrayBuffer === void 0)
        return (
          o("WALogger").LOG(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [browser] no SharedArrayBuffer coi=",
                " sec=",
                " ",
                "/",
                " ",
                "/",
                "",
              ])),
            n,
            t,
            o("WAWebUA").UA.browser,
            o("WAWebUA").UA.browserVersion,
            o("WAWebUA").UA.os,
            o("WAWebUA").UA.osVersion,
          ),
          "missing_shared_array_buffer"
        );
      if (window.Atomics === void 0)
        return (
          o("WALogger").LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [browser] no Atomics coi=",
                " sec=",
                " ",
                "/",
                " ",
                "/",
                "",
              ])),
            n,
            t,
            o("WAWebUA").UA.browser,
            o("WAWebUA").UA.browserVersion,
            o("WAWebUA").UA.os,
            o("WAWebUA").UA.osVersion,
          ),
          "missing_atomics"
        );
      if (window.RTCPeerConnection === void 0)
        return (
          o("WALogger").LOG(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [browser] no RTCPeerConnection coi=",
                " sec=",
                " ",
                "/",
                " ",
                "/",
                "",
              ])),
            n,
            t,
            o("WAWebUA").UA.browser,
            o("WAWebUA").UA.browserVersion,
            o("WAWebUA").UA.os,
            o("WAWebUA").UA.osVersion,
          ),
          "missing_rtc_peer_connection"
        );
      if (o("WAWebUA").UA.isBrokenVoipWasm)
        return (
          o("WALogger").LOG(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [browser] Safari ",
                " broken WASM coi=",
                " sec=",
                " ",
                "/",
                " ",
                "/",
                "",
              ])),
            o("WAWebUA").UA.browserVersion,
            n,
            t,
            o("WAWebUA").UA.browser,
            o("WAWebUA").UA.browserVersion,
            o("WAWebUA").UA.os,
            o("WAWebUA").UA.osVersion,
          ),
          "broken_voip_wasm"
        );
      var r = k() ? I() : "ok";
      return r !== "ok"
        ? (o("WALogger").LOG(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [browser] wasm=",
                " coi=",
                " sec=",
                " ",
                "/",
                " ",
                "/",
                "",
              ])),
            r,
            n,
            t,
            o("WAWebUA").UA.browser,
            o("WAWebUA").UA.browserVersion,
            o("WAWebUA").UA.os,
            o("WAWebUA").UA.osVersion,
          ),
          r === "none" ? "missing_webassembly" : "missing_wasm_exceptions")
        : null;
    });
    function D() {
      return T() != null;
    }
    function x() {
      if (r("WAWebEnvironment").isWindows)
        return (
          C ||
            ((C = !0),
            o("WALogger").LOG(
              p ||
                (p = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [gating] win=true ",
                  "/",
                  " ",
                  "/",
                  "",
                ])),
              o("WAWebUA").UA.browser,
              o("WAWebUA").UA.browserVersion,
              o("WAWebUA").UA.os,
              o("WAWebUA").UA.osVersion,
            )),
          !0
        );
      if (A())
        return (
          C ||
            ((C = !0),
            o("WALogger").LOG(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [gating] guest=true ab=true ",
                  "/",
                  " ",
                  "/",
                  "",
                ])),
              o("WAWebUA").UA.browser,
              o("WAWebUA").UA.browserVersion,
              o("WAWebUA").UA.os,
              o("WAWebUA").UA.osVersion,
            )),
          !0
        );
      var e = o("WAWebABProps").getABPropConfigValue("enable_web_calling");
      return (
        C ||
          ((C = !0),
          o("WALogger").LOG(
            f ||
              (f = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [gating] win=false ab=",
                " ",
                "/",
                " ",
                "/",
                "",
              ])),
            e,
            o("WAWebUA").UA.browser,
            o("WAWebUA").UA.browserVersion,
            o("WAWebUA").UA.os,
            o("WAWebUA").UA.osVersion,
          )),
        e
      );
    }
    function $() {
      return o("WAWebABProps").getABPropConfigValue(
        "coex_calling_permissions_3p_enabled",
      );
    }
    function P() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "cloud_api_calling_alpha_ui_enabled",
        ) >= y
      );
    }
    function N() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "cloud_api_calling_alpha_ui_enabled",
        ) >= h
      );
    }
    function M() {
      return o("WAWebABProps").getABPropConfigValue(
        "is_guest_calling_eligible",
      );
    }
    function w() {
      return o("WAWebABProps").getABPropConfigValue(
        "is_guest_calling_eligible",
      );
    }
    function A() {
      return r("WAWebEnvironment").isGuest;
    }
    function F() {
      return o("WAWebABProps").getABPropConfigValue(
        "web_calling_smooth_call_link_lobby",
      );
    }
    function O() {
      return o("WAWebABProps").getABPropConfigValue(
        "wa_web_voip_mic_health_experience",
      );
    }
    function B() {
      return o("WAWebABProps").getABPropConfigValue(
        "web_calling_in_call_chat_enabled",
      );
    }
    function W() {
      return o("WAWebABProps").getABPropConfigValue(
        "wa_web_voip_mic_health_compact_affordance",
      );
    }
    function q() {
      return o("WAWebABProps").getABPropConfigValue(
        "wa_web_voip_mic_input_level",
      );
    }
    function U() {
      return o("WAWebABProps").getABPropConfigValue(
        "wa_web_voip_speaker_menu_split",
      );
    }
    var V = 250;
    function H() {
      var e = o("WAWebABProps").getABPropConfigValue(
        "wa_web_voip_device_menu_animation_stagger_ms",
      );
      return !Number.isFinite(e) || e <= 0 ? 0 : Math.min(e, V);
    }
    function G(e) {
      return (
        e.group_jid != null ||
        (e.group_info_updates != null && e.group_info_updates.length > 0)
      );
    }
    function z() {
      return (
        !r("WAWebEnvironment").isWindows &&
        !D() &&
        o("WAWebABProps").getABPropConfigValue("enable_web_calling")
      );
    }
    var j = 2;
    function K() {
      var e = r("WAWebEnvironment").isWindows ? me() : z();
      return (
        e &&
        o("WAWebABProps").getABPropConfigValue(
          "voice_chat_companion_experience_version",
        ) >= j
      );
    }
    function Q() {
      return (
        z() &&
        o("WAWebABProps").getABPropConfigValue(
          "wa_web_calling_chat_empty_state_update_enabled",
        )
      );
    }
    function X() {
      return (
        z() &&
        o("WAWebABProps").getABPropConfigValue(
          "wa_web_calling_whats_new_modal_update_enabled",
        )
      );
    }
    function Y() {
      return (
        z() &&
        o("WAWebABProps").getABPropConfigValue(
          "wa_web_calling_chatlist_activation_banner_enabled",
        )
      );
    }
    function J(e) {
      return Math.max(
        0,
        o("WAWebABProps").getABPropConfigValue(
          "missed_callback_button_timeout",
          e,
        ) * o("WATimeUtils").HOUR_SECONDS,
      );
    }
    function Z() {
      return o("WAWebABProps").getABPropConfigValue(
        "web_voip_missed_callback_button_dismiss",
      );
    }
    function ee() {
      return o("WAWebABProps").getABPropConfigValue(
        "web_voip_missed_callback_button_dismiss_on_chat_open",
      );
    }
    function te() {
      return (function (e) {
        return e === 1
          ? "chat_list_then_bubble"
          : e === 2
            ? "bubble"
            : "chat_list";
      })(
        o("WAWebABProps").getABPropConfigValue(
          "web_voip_missed_callback_button_placement",
        ),
      );
    }
    function ne() {
      var e = x() && !D();
      return (
        e &&
        o("WAWebABProps").getABPropConfigValue(
          "wa_web_calling_calls_tab_empty_state_update_enabled",
        )
      );
    }
    function re() {
      return r("WAWebEnvironment").isWindows
        ? !0
        : D()
          ? !1
          : A()
            ? !0
            : o("WAWebABProps").getABPropConfigValue("enable_web_calling");
    }
    var oe = !1;
    function ae(e) {
      oe = e;
    }
    var ie = !1;
    function le(e) {
      ie = e;
    }
    function se() {
      return ie;
    }
    function ue(e) {
      return e
        .mapChildrenWithTag("relay", function (e) {
          return e
            .mapChildrenWithTag("te2", function (e) {
              return e.hasAttr("is_fna");
            })
            .some(Boolean);
        })
        .some(Boolean);
    }
    function ce() {
      return (
        r("WAWebEnvironment").isWindows &&
        o("WAWebABProps").getABPropConfigValue(
          "wa_web_win_hybrid_plus_enabled",
        ) === !0
      );
    }
    function de() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "wa_web_screen_share_receiver_zoom_enabled",
        ) === !0
      );
    }
    function me() {
      return (
        !r("WAWebEnvironment").isWindows ||
        (ce() && r("WAWebEnvironment").getEnvironment() !== "prod")
      );
    }
    function pe() {
      return (
        me() &&
        o("WAWebABProps").getABPropConfigValue(
          "call_screening_callee_version",
        ) >= 1
      );
    }
    var _e = !1;
    function fe() {
      _e = !0;
    }
    function ge() {
      _e = !1;
    }
    function he() {
      var e = r("justknobx")._("1929");
      return e && !ce();
    }
    function ye() {
      return o("WAWebABProps").getABPropConfigValue(
        "enable_web_voip_webtransport",
      );
    }
    function Ce() {
      return b() || (oe && !r("justknobx")._("7700")) || ce() || _e ? !1 : ye();
    }
    function be() {
      return ye();
    }
    function ve() {
      return o("WAWebABProps").getABPropConfigValue(
        "enable_web_voip_webtransport_until_accept",
      );
    }
    function Se() {
      var e = o("WAWebABProps").getABPropConfigValue(
        "web_voip_webtransport_timeout_before_sctp_fallback_ms",
      );
      return e > 0 ? e : g;
    }
    function Re() {
      return o("WAWebABProps").getABPropConfigValue(
        "enable_web_voip_webtransport_reconnect_on_relay_drain",
      );
    }
    function Le() {
      return o("WAWebABProps").getABPropConfigValue(
        "enable_web_voip_webtransport_reconnect_on_session_loss",
      );
    }
    function Ee() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "web_voip_av_sync_strict_fifo_drain",
        ) === !0
      );
    }
    function ke() {
      return o("WAWebABProps").getABPropConfigValue(
        "gc_device_switching_killswitch",
      );
    }
    function Ie() {
      return o("WAWebABProps").getABPropConfigValue(
        "refresh_group_info_on_mismatch",
      );
    }
    function Te() {
      return o("WAWebABProps").getABPropConfigValue(
        "call_info_optimizations_1on1",
      );
    }
    function De() {
      return o("WAWebABProps").getABPropConfigValue(
        "call_info_optimizations_lgc",
      );
    }
    function xe() {
      return o("WAWebABProps").getABPropConfigValue(
        "call_info_optimizations_ahgc_call_link",
      );
    }
    function $e() {
      return o("WAWebABProps").getABPropConfigValue(
        "call_info_optimizations_ahgc_call_link",
      );
    }
    function Pe(e) {
      var t = e.isAdHocGroupCall,
        n = e.isCallLink,
        r = e.isGroup;
      return n === !0 ? $e() : t ? xe() : r ? De() : Te();
    }
    function Ne() {
      var e = Te(),
        t = o("WAWebABProps").getABPropConfigValue(
          "call_info_optimizations_1on1_context_menu",
        );
      return e && t;
    }
    function Me(e) {
      var t = e.isAdHocGroupCall,
        n = e.isCallLink,
        r = e.isGroup;
      return n === !0 ? $e() : t ? xe() : r ? De() : Ne();
    }
    function we(e) {
      return (
        e === void 0 && (e = !1),
        r("justknobx")._("2102") && (o("WAWebUA").UA.isFirefox || (e && Be()))
      );
    }
    function Ae() {
      return o("WAWebUA").UA.isSafari;
    }
    function Fe() {
      return (
        "documentPictureInPicture" in window && !o("WAWebUA").UA.isBrokenDocPip
      );
    }
    function Oe() {
      return (
        Be() &&
        o("WAWebABProps").getABPropConfigValue("web_calling_auto_popout_video")
      );
    }
    function Be() {
      return o("WAWebUA").UA.isBlink && !b();
    }
    function We() {
      return x() && r("justknobx")._("4943");
    }
    function qe() {
      return o("WAWebABProps").getABPropConfigValue(
        "web_voip_ended_call_join_guard",
      );
    }
    var Ue = ["off", "calls_tab", "everywhere"];
    function Ve() {
      var e;
      return (e =
        Ue[
          o("WAWebABProps").getABPropConfigValue("web_voip_direct_join_mode")
        ]) != null
        ? e
        : "off";
    }
    ((l.isWebKitBrowser = b),
      (l.shouldUsePortalModeForSafari = S),
      (l.shouldUsePortalMode = R),
      (l.getCrossOriginIsolatedState = L),
      (l.getUnsupportedBrowserReason = T),
      (l.isUnsupportedBrowserForWebCalling = D),
      (l.isCallingEnabled = x),
      (l.isCoexCallingPermissionsEnabled = $),
      (l.isCapiCallingEntryPointEnabled = P),
      (l.isCapiDialpadEnabled = N),
      (l.canCreateGuestCallLinks = M),
      (l.isGuestCallingWaitingRoomAdminXpEnabled = w),
      (l.isGuestViewer = A),
      (l.isSmoothCallLinkLobbyEnabled = F),
      (l.isMicrophoneHealthExperienceEnabled = O),
      (l.isChatBesideCallEnabled = B),
      (l.isMicrophoneHealthCompactAffordanceEnabled = W),
      (l.isMicrophoneDeviceMenuLevelEnabled = q),
      (l.isAudioDeviceMenuSplitEnabled = U),
      (l.getDeviceMenuAnimationStaggerMs = H),
      (l.isGroupCallMessage = G),
      (l.isWebGroupCallingUsable = z),
      (l.isWebVoiceChatEnabled = K),
      (l.isWebIntroPanelCallingChangeEnabled = Q),
      (l.isWhatsNewCallingHighlightEnabled = X),
      (l.isChatlistCallingBannerEnabled = Y),
      (l.getChatlistMissedCallCallbackWindowSeconds = J),
      (l.isChatlistMissedCallCallbackDismissEnabled = Z),
      (l.isChatlistMissedCallCallbackDismissOnChatOpenEnabled = ee),
      (l.getMissedCallCallbackPlacement = te),
      (l.isCallsTabEmptyStateUpdateEnabled = ne),
      (l.isVoipDownloadEnabled = re),
      (l.markCurrentCallAsFna = ae),
      (l.markCurrentCallAsGroup = le),
      (l.isCurrentCallGroup = se),
      (l.hasFnaRelay = ue),
      (l.isWinHybridPlusEnabled = ce),
      (l.isScreenShareReceiverZoomEnabled = de),
      (l.isWebCallingUiEnabled = me),
      (l.isCallScreeningCalleeEnabled = pe),
      (l.markWebTransportFellBack = fe),
      (l.resetWebTransportFallbackState = ge),
      (l.shouldUseOriginalRelayPort = he),
      (l.isWebTransportConfigured = ye),
      (l.isWebTransportEnabled = Ce),
      (l.isWebTransportFastSetupEnabled = be),
      (l.isWebTransportUntilAcceptEnabled = ve),
      (l.getWebTransportSctpFallbackTimeoutMs = Se),
      (l.isWebTransportReconnectOnRelayDrainEnabled = Re),
      (l.isWebTransportReconnectOnSessionLossEnabled = Le),
      (l.isAvSyncStrictFifoDrainEnabled = Ee),
      (l.isDeviceSwitchingEnabled = ke),
      (l.isRefreshGroupInfoOnMismatchEnabled = Ie),
      (l.isCallInfoOptimizationsEnabledFor1to1 = Te),
      (l.isCallInfoOptimizationsEnabledForLGC = De),
      (l.isCallInfoOptimizationsEnabledForAHGC = xe),
      (l.isCallInfoOptimizationsEnabledForCallLink = $e),
      (l.isCallInfoOptimizationsEnabledForCallType = Pe),
      (l.isCallInfoOptimizations1to1ContextMenuEnabled = Ne),
      (l.isCallInfoOptimizationsContextMenuEnabledForCallType = Me),
      (l.isPopoutReuseCaptureEnabled = we),
      (l.doesPopoutEndMainWindowScreenShare = Ae),
      (l.isDocPipEnabled = Fe),
      (l.isAutoPopoutVideoEnabled = Oe),
      (l.isAutoPopoutVideoBrowser = Be),
      (l.areRichCallNotificationsEnabled = We),
      (l.isEndedCallJoinGuardEnabled = qe),
      (l.getDirectJoinMode = Ve));
  },
  98,
);
