__d(
  "WAWebVoipLinkPreviewCallLink",
  [
    "fbt",
    "WALogger",
    "WAWebCallCollection",
    "WAWebCallLinkAutoJoinConsent",
    "WAWebEnsureVoipInited",
    "WAWebEventEmitter",
    "WAWebFrontendContactGetters",
    "WAWebPipController",
    "WAWebUserPrefsVoip",
    "WAWebVoipCallBlockedModals",
    "WAWebVoipCallLinkBundlePreloader",
    "WAWebVoipCallStateUtils",
    "WAWebVoipGatingUtils",
    "WAWebVoipInitEventEmitter",
    "WAWebVoipMoveCallHere",
    "WAWebVoipNackHandlers",
    "WAWebVoipPopoutWindowState",
    "WAWebVoipStackInterface",
    "WAWebVoipUiDocPipPortalContainer.react",
    "WAWebVoipWaCallEnums",
    "getErrorSafe",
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
      R = 22,
      L = { videoMuted: !1, audioMuted: !1 },
      E = new (r("WAWebEventEmitter"))();
    function k() {
      return L;
    }
    function I(e) {
      ((L = { videoMuted: e.videoMuted, audioMuted: e.audioMuted }),
        E.trigger("change", L));
    }
    function T() {
      if (r("WAWebPipController").manager != null) {
        r("WAWebPipController").openVoipUiPiPForCallLink();
        return;
      }
      var e = 5e3,
        t = 100,
        n = Date.now(),
        o = function () {
          if (r("WAWebPipController").manager != null) {
            r("WAWebCallCollection").pendingCallLink != null &&
              r("WAWebPipController").openVoipUiPiPForCallLink();
            return;
          }
          Date.now() - n < e && window.setTimeout(o, t);
        };
      window.setTimeout(o, t);
    }
    function D(e) {
      if (
        (e.audioDeviceId != null &&
          o("WAWebUserPrefsVoip").setSelectedAudioInputDevice(e.audioDeviceId),
        e.speakerDeviceId != null &&
          o("WAWebUserPrefsVoip").setSelectedAudioOutputDevice(
            e.speakerDeviceId,
          ),
        e.videoDeviceId != null)
      ) {
        var t = e.videoDeviceId;
        (o("WAWebUserPrefsVoip").setLandingPageVideoDeviceId(t),
          o("WAWebUserPrefsVoip").setSelectedVideoInputDevice(t));
      }
      e.colorIndex != null &&
        o("WAWebUserPrefsVoip").saveLandingPageColorIndex(e.colorIndex);
    }
    async function x(t, n) {
      var a = t.data,
        i = a.audioDeviceId,
        l = a.audioMuted,
        h = a.autoJoin,
        y = a.callType,
        C = a.colorIndex,
        b = a.speakerDeviceId,
        v = a.token,
        S = a.videoDeviceId,
        E = a.videoMuted;
      if (
        (n === void 0 && (n = 0),
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "voip: handleClickCallLink token=",
              " type=",
              " lobby=",
              "",
            ])),
          v,
          y,
          n,
        ),
        !o("WAWebVoipGatingUtils").isCallingEnabled())
      ) {
        (o("WALogger").LOG(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "voip: handleClickCallLink blocked \u2014 call links not enabled",
            ])),
        ),
          o("WAWebCallLinkAutoJoinConsent").dropAutoJoinConsentRefusedByGate(
            h,
            v,
          ),
          $());
        return;
      }
      if (P(v)) {
        o(
          "WAWebCallLinkAutoJoinConsent",
        ).dropAutoJoinConsentRefusedByExistingCall(h, v);
        return;
      }
      var k = o("WAWebCallLinkAutoJoinConsent").consumeAutoJoinConsent(h, v);
      if (
        await o("WAWebVoipCallBlockedModals").showCallBlockedModalIfNeeded()
      ) {
        o("WALogger").LOG(
          c ||
            (c = babelHelpers.taggedTemplateLiteralLoose([
              "voip: handleClickCallLink blocked \u2014 call unavailable",
            ])),
        );
        return;
      }
      ((L.videoMuted = E != null ? E : !1),
        (L.audioMuted = l != null ? l : !1));
      var I = y === "video";
      (k &&
        D({
          audioDeviceId: i,
          colorIndex: C,
          speakerDeviceId: b,
          videoDeviceId: S,
        }),
        o("WAWebVoipCallLinkBundlePreloader").preloadCallLinkBundles());
      var x = o(
        "WAWebVoipInitEventEmitter",
      ).VoipInitEventEmitter.getIsVoipInited();
      x || (r("WAWebCallCollection").setPendingCallLink({ isVideo: I }), T());
      try {
        await o("WAWebEnsureVoipInited").ensureVoipInitialized();
      } catch (e) {
        (o("WALogger").LOG(
          d ||
            (d = babelHelpers.taggedTemplateLiteralLoose([
              "voip: handleClickCallLink init failed: ",
              "",
            ])),
          String(e),
        ),
          r("WAWebCallCollection").setPendingCallLink(null),
          r("WAWebPipController").closePiP(),
          e instanceof o("WAWebEnsureVoipInited").VoipInitUnavailableError ||
            o("WAWebVoipCallBlockedModals").showCouldNotPlaceCallModal());
        return;
      }
      var N = o("WAWebFrontendContactGetters").getMyUsername(),
        M = await o("WAWebVoipStackInterface").getVoipStackInterface();
      if (M == null) {
        (o("WALogger").LOG(
          m ||
            (m = babelHelpers.taggedTemplateLiteralLoose([
              "voip: previewCallLink aborted - voipStackInterface is null",
            ])),
        ),
          r("WAWebCallCollection").setPendingCallLink(null),
          r("WAWebPipController").closePiP(),
          o("WAWebVoipCallBlockedModals").showCouldNotPlaceCallModal());
        return;
      }
      if (
        (o("WALogger").LOG(
          p ||
            (p = babelHelpers.taggedTemplateLiteralLoose([
              "voip: handleClickCallLink hasVoipStack=true isVideo=",
              "",
            ])),
          I,
        ),
        v.length !== R)
      ) {
        (o("WALogger").LOG(
          _ ||
            (_ = babelHelpers.taggedTemplateLiteralLoose([
              "voip: handleClickCallLink: invalid token length ",
              ", expected ",
              "",
            ])),
          v.length,
          R,
        ),
          r("WAWebCallCollection").setPendingCallLink(null),
          r("WAWebPipController").closePiP(),
          o("WAWebVoipNackHandlers").showErrorDialog(s._(/*BTDS*/ "")));
        return;
      }
      var w = await M.previewCallLink(v, I, n, N, E === !0);
      if (
        (l === !0 && M.type === "web" && (await M.setCallMute(!0)),
        k && M.type === "web")
      )
        if (w === 0) {
          o("WAWebCallLinkAutoJoinConsent").reportAutoJoinAttempted();
          try {
            await M.joinCallLink();
          } catch (e) {
            o("WALogger")
              .WARN(
                f ||
                  (f = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: handleClickCallLink auto-join failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("voip-call-link-auto-join-failed");
          }
        } else
          o("WALogger").LOG(
            g ||
              (g = babelHelpers.taggedTemplateLiteralLoose([
                "voip: handleClickCallLink previewCallLink failed, skip join ",
                "",
              ])),
            String(w),
          );
    }
    function $() {
      o("WAWebVoipNackHandlers").showErrorDialog(
        s._(/*BTDS*/ ""),
        void 0,
        s._(/*BTDS*/ ""),
      );
    }
    function P(e) {
      var t = r("WAWebCallCollection").activeCall;
      if (t == null) return !1;
      var n = t.getState();
      return n == null || o("WAWebVoipCallStateUtils").isCallTerminal(n)
        ? !1
        : t.isCallLink && t.callLinkToken === e && N(t)
          ? !0
          : o("WAWebVoipCallStateUtils").isCallIncoming(n) && t.msg != null
            ? (o("WALogger").LOG(
                h ||
                  (h = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: handleClickCallLink \u2014 incoming call ringing, opening miniplayer",
                  ])),
              ),
              r("WAWebPipController").openVoipUiPiP(t.msg),
              !0)
            : (o("WALogger").LOG(
                y ||
                  (y = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: handleClickCallLink blocked \u2014 already in a different active call",
                  ])),
              ),
              o("WAWebVoipCallBlockedModals").showEndCurrentCallToast(),
              !0);
    }
    function N(e) {
      if (
        o("WAWebVoipPopoutWindowState").getIsCallActiveInPopoutWindow() ||
        o("WAWebVoipUiDocPipPortalContainer.react").getIsDocPipWindowOpen()
      )
        return (
          o("WALogger").LOG(
            C ||
              (C = babelHelpers.taggedTemplateLiteralLoose([
                "voip: handleClickCallLink \u2014 already in this call link, pulling call back to this window",
              ])),
          ),
          o("WAWebVoipMoveCallHere").moveCallHere(),
          !0
        );
      var t = e.callLinkState;
      return t != null && t !== o("WAWebVoipWaCallEnums").CallLinkState.None
        ? (o("WALogger").LOG(
            b ||
              (b = babelHelpers.taggedTemplateLiteralLoose([
                "voip: handleClickCallLink \u2014 already in this call link, reopening call-link UI",
              ])),
          ),
          r("WAWebPipController").openVoipUiPiPForCallLink(),
          !0)
        : e.msg != null
          ? (o("WALogger").LOG(
              v ||
                (v = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: handleClickCallLink \u2014 already in this call link, opening miniplayer",
                ])),
            ),
            r("WAWebPipController").openVoipUiPiP(e.msg),
            !0)
          : (o("WALogger").LOG(
              S ||
                (S = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: handleClickCallLink \u2014 same call link but no UI to reopen",
                ])),
            ),
            !1);
    }
    ((l.LandingPageMutePrefsEmitter = E),
      (l.getLandingPageMutePrefs = k),
      (l.updateLandingPageMutePrefs = I),
      (l.applyCallLinkDevicePrefs = D),
      (l.handleClickCallLink = x));
  },
  226,
);
