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
        "wa_web_voip_mic_health_compact_affordance",
      );
    }
    function W() {
      return o("WAWebABProps").getABPropConfigValue(
        "wa_web_voip_mic_input_level",
      );
    }
    function q() {
      return o("WAWebABProps").getABPropConfigValue(
        "wa_web_voip_speaker_menu_split",
      );
    }
    var U = 250;
    function V() {
      var e = o("WAWebABProps").getABPropConfigValue(
        "wa_web_voip_device_menu_animation_stagger_ms",
      );
      return !Number.isFinite(e) || e <= 0 ? 0 : Math.min(e, U);
    }
    function H(e) {
      return (
        e.group_jid != null ||
        (e.group_info_updates != null && e.group_info_updates.length > 0)
      );
    }
    function G() {
      return (
        !r("WAWebEnvironment").isWindows &&
        !D() &&
        o("WAWebABProps").getABPropConfigValue("enable_web_calling")
      );
    }
    var z = 2;
    function j() {
      var e = r("WAWebEnvironment").isWindows ? ce() : G();
      return (
        e &&
        o("WAWebABProps").getABPropConfigValue(
          "voice_chat_companion_experience_version",
        ) >= z
      );
    }
    function K() {
      return (
        G() &&
        o("WAWebABProps").getABPropConfigValue(
          "wa_web_calling_chat_empty_state_update_enabled",
        )
      );
    }
    function Q() {
      return (
        G() &&
        o("WAWebABProps").getABPropConfigValue(
          "wa_web_calling_whats_new_modal_update_enabled",
        )
      );
    }
    function X() {
      return (
        G() &&
        o("WAWebABProps").getABPropConfigValue(
          "wa_web_calling_chatlist_activation_banner_enabled",
        )
      );
    }
    function Y(e) {
      return o("WAWebABProps").getABPropConfigValue(
        "web_calling_missed_call_banner",
        e,
      );
    }
    function J(e) {
      return o("WAWebABProps").getABPropConfigValue(
        "web_calling_missed_call_banner",
        e,
      );
    }
    function Z(e) {
      return Y(e)
        ? Math.max(
            0,
            o("WAWebABProps").getABPropConfigValue(
              "missed_callback_button_timeout",
              e,
            ) * o("WATimeUtils").HOUR_SECONDS,
          )
        : 0;
    }
    function ee() {
      var e = x() && !D();
      return (
        e &&
        o("WAWebABProps").getABPropConfigValue(
          "wa_web_calling_calls_tab_empty_state_update_enabled",
        )
      );
    }
    function te() {
      return r("WAWebEnvironment").isWindows
        ? !0
        : D()
          ? !1
          : A()
            ? !0
            : o("WAWebABProps").getABPropConfigValue("enable_web_calling");
    }
    var ne = !1;
    function re(e) {
      ne = e;
    }
    var oe = !1;
    function ae(e) {
      oe = e;
    }
    function ie() {
      return oe;
    }
    function le(e) {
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
    function se() {
      return (
        r("WAWebEnvironment").isWindows &&
        o("WAWebABProps").getABPropConfigValue(
          "wa_web_win_hybrid_plus_enabled",
        ) === !0
      );
    }
    function ue() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "wa_web_screen_share_receiver_zoom_enabled",
        ) === !0
      );
    }
    function ce() {
      return (
        !r("WAWebEnvironment").isWindows ||
        (se() && r("WAWebEnvironment").getEnvironment() !== "prod")
      );
    }
    function de() {
      return (
        ce() &&
        o("WAWebABProps").getABPropConfigValue(
          "call_screening_callee_version",
        ) >= 1
      );
    }
    var me = !1;
    function pe() {
      me = !0;
    }
    function _e() {
      me = !1;
    }
    function fe() {
      var e = r("justknobx")._("1929");
      return e && !se();
    }
    function ge() {
      return o("WAWebABProps").getABPropConfigValue(
        "enable_web_voip_webtransport",
      );
    }
    function he() {
      return b() || (ne && !r("justknobx")._("7700")) || se() || me ? !1 : ge();
    }
    function ye() {
      return ge();
    }
    function Ce() {
      return o("WAWebABProps").getABPropConfigValue(
        "enable_web_voip_webtransport_until_accept",
      );
    }
    function be() {
      var e = o("WAWebABProps").getABPropConfigValue(
        "web_voip_webtransport_timeout_before_sctp_fallback_ms",
      );
      return e > 0 ? e : g;
    }
    function ve() {
      return o("WAWebABProps").getABPropConfigValue(
        "enable_web_voip_webtransport_reconnect_on_relay_drain",
      );
    }
    function Se() {
      return o("WAWebABProps").getABPropConfigValue(
        "enable_web_voip_webtransport_reconnect_on_session_loss",
      );
    }
    function Re() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "web_voip_av_sync_strict_fifo_drain",
        ) === !0
      );
    }
    function Le() {
      return o("WAWebABProps").getABPropConfigValue(
        "gc_device_switching_killswitch",
      );
    }
    function Ee() {
      return o("WAWebABProps").getABPropConfigValue(
        "refresh_group_info_on_mismatch",
      );
    }
    function ke() {
      return o("WAWebABProps").getABPropConfigValue(
        "call_info_optimizations_1on1",
      );
    }
    function Ie() {
      return o("WAWebABProps").getABPropConfigValue(
        "call_info_optimizations_lgc",
      );
    }
    function Te() {
      return o("WAWebABProps").getABPropConfigValue(
        "call_info_optimizations_ahgc_call_link",
      );
    }
    function De() {
      return o("WAWebABProps").getABPropConfigValue(
        "call_info_optimizations_ahgc_call_link",
      );
    }
    function xe(e) {
      var t = e.isAdHocGroupCall,
        n = e.isCallLink,
        r = e.isGroup;
      return n === !0 ? De() : t ? Te() : r ? Ie() : ke();
    }
    function $e() {
      var e = ke(),
        t = o("WAWebABProps").getABPropConfigValue(
          "call_info_optimizations_1on1_context_menu",
        );
      return e && t;
    }
    function Pe(e) {
      var t = e.isAdHocGroupCall,
        n = e.isCallLink,
        r = e.isGroup;
      return n === !0 ? De() : t ? Te() : r ? Ie() : $e();
    }
    function Ne(e) {
      return (
        e === void 0 && (e = !1),
        r("justknobx")._("2102") && (o("WAWebUA").UA.isFirefox || (e && Fe()))
      );
    }
    function Me() {
      return o("WAWebUA").UA.isSafari;
    }
    function we() {
      return (
        "documentPictureInPicture" in window && !o("WAWebUA").UA.isBrokenDocPip
      );
    }
    function Ae() {
      return (
        Fe() &&
        o("WAWebABProps").getABPropConfigValue("web_calling_auto_popout_video")
      );
    }
    function Fe() {
      return o("WAWebUA").UA.isBlink && !b();
    }
    function Oe() {
      return x() && r("justknobx")._("4943");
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
      (l.isMicrophoneHealthCompactAffordanceEnabled = B),
      (l.isMicrophoneDeviceMenuLevelEnabled = W),
      (l.isAudioDeviceMenuSplitEnabled = q),
      (l.getDeviceMenuAnimationStaggerMs = V),
      (l.isGroupCallMessage = H),
      (l.isWebGroupCallingUsable = G),
      (l.isWebVoiceChatEnabled = j),
      (l.isWebIntroPanelCallingChangeEnabled = K),
      (l.isWhatsNewCallingHighlightEnabled = Q),
      (l.isChatlistCallingBannerEnabled = X),
      (l.isChatlistMissedCallCallbackEnabled = Y),
      (l.isChatlistIncomingCallAcceptEnabled = J),
      (l.getChatlistMissedCallCallbackWindowSeconds = Z),
      (l.isCallsTabEmptyStateUpdateEnabled = ee),
      (l.isVoipDownloadEnabled = te),
      (l.markCurrentCallAsFna = re),
      (l.markCurrentCallAsGroup = ae),
      (l.isCurrentCallGroup = ie),
      (l.hasFnaRelay = le),
      (l.isWinHybridPlusEnabled = se),
      (l.isScreenShareReceiverZoomEnabled = ue),
      (l.isWebCallingUiEnabled = ce),
      (l.isCallScreeningCalleeEnabled = de),
      (l.markWebTransportFellBack = pe),
      (l.resetWebTransportFallbackState = _e),
      (l.shouldUseOriginalRelayPort = fe),
      (l.isWebTransportConfigured = ge),
      (l.isWebTransportEnabled = he),
      (l.isWebTransportFastSetupEnabled = ye),
      (l.isWebTransportUntilAcceptEnabled = Ce),
      (l.getWebTransportSctpFallbackTimeoutMs = be),
      (l.isWebTransportReconnectOnRelayDrainEnabled = ve),
      (l.isWebTransportReconnectOnSessionLossEnabled = Se),
      (l.isAvSyncStrictFifoDrainEnabled = Re),
      (l.isDeviceSwitchingEnabled = Le),
      (l.isRefreshGroupInfoOnMismatchEnabled = Ee),
      (l.isCallInfoOptimizationsEnabledFor1to1 = ke),
      (l.isCallInfoOptimizationsEnabledForLGC = Ie),
      (l.isCallInfoOptimizationsEnabledForAHGC = Te),
      (l.isCallInfoOptimizationsEnabledForCallLink = De),
      (l.isCallInfoOptimizationsEnabledForCallType = xe),
      (l.isCallInfoOptimizations1to1ContextMenuEnabled = $e),
      (l.isCallInfoOptimizationsContextMenuEnabledForCallType = Pe),
      (l.isPopoutReuseCaptureEnabled = Ne),
      (l.doesPopoutEndMainWindowScreenShare = Me),
      (l.isDocPipEnabled = we),
      (l.isAutoPopoutVideoEnabled = Ae),
      (l.isAutoPopoutVideoBrowser = Fe),
      (l.areRichCallNotificationsEnabled = Oe));
  },
  98,
);
