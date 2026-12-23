__d(
  "WAWebVoipAudioCaptureAndPlayback",
  [
    "WALogger",
    "WAPromiseDelays",
    "WAResolvable",
    "WAWebABProps",
    "WAWebAudioDeviceManager",
    "WAWebAudioDeviceSelectedState",
    "WAWebAudioUtility",
    "WAWebBoolFunc",
    "WAWebNullFunc",
    "WAWebODS",
    "WAWebUA",
    "WAWebVoipAudioCaptureBase",
    "WAWebVoipAudioContextKeepAlive",
    "WAWebVoipAudioContextResume",
    "WAWebVoipAudioPlaybackBase",
    "WAWebVoipAudioPlaybackState",
    "WAWebVoipAudioTopologyODS",
    "WAWebVoipAvDriverInitQpl",
    "WAWebVoipHeldCallMicrophone",
    "WAWebVoipOperationQueue",
    "WAWebVoipPopoutWindowState",
    "WAWebVoipPthreadHardening",
    "WAWebVoipSharedCallAudioContext",
    "WAWebVoipSilentCapture",
    "getErrorSafe",
    "isWAWebFeatureDetectionAndroidTablet",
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
      U = null,
      V = 0;
    function H() {
      return (V++, V);
    }
    var G = null,
      z = !1,
      j = 0,
      K = {},
      Q = new (o("WAResolvable").Resolvable)();
    function X() {
      return (
        (z = !1),
        j++,
        (K = {}),
        (Q = new (o("WAResolvable").Resolvable)()),
        j
      );
    }
    function Y(e, t) {
      (t === void 0 && (t = j), t === j && ((z = e), Q.resolve(e)));
    }
    function J() {
      return (Q.resolve(!1), X());
    }
    function Z(e) {
      e === j && (Q.resolve(!1), X());
    }
    function ee() {
      var e, t;
      return (e =
        (t = G) == null ? void 0 : t.getEstimatedOutputLagSamples()) != null
        ? e
        : 0;
    }
    async function te(e) {
      return z
        ? !0
        : await o("WAPromiseDelays").withTimeout(
            Q.promise,
            e,
            o("WAWebBoolFunc").returnFalse,
          );
    }
    var ne = 15e3,
      re = new (o("WAWebVoipOperationQueue").WAWebVoipOperationQueue)(
        "AudioCapture",
      ),
      oe = new (o("WAWebVoipOperationQueue").WAWebVoipOperationQueue)(
        "AudioPlayback",
      ),
      ae = !1;
    function ie() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "enable_web_voip_audio_driver_lifetime_fix",
        ) === !0
      );
    }
    async function le(t) {
      var n = t.deviceId,
        r = t.targetWindow;
      if (U == null) {
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [AV] requestAudioReacquisition: no capture yet, skipping",
            ])),
        );
        return;
      }
      o("WALogger").LOG(
        s ||
          (s = babelHelpers.taggedTemplateLiteralLoose([
            "voip: [AV] requestAudioReacquisition: ",
            "",
          ])),
        n,
      );
      try {
        var a = await Qe(n, r, !0, !0);
        a
          ? o("WALogger").LOG(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [AV] audio re-acquisition completed",
                ])),
            )
          : o("WALogger").WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [AV] audio re-acquisition failed",
                ])),
            );
      } catch (e) {
        o("WALogger")
          .ERROR(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [AV] audio re-acquisition error: ",
                "",
              ])),
            e,
          )
          .sendLogs("voip: audio re-acquisition failed");
      }
    }
    function se() {
      ae ||
        (o("WAWebVoipPopoutWindowState").WAWebVoipUiPopoutWindowEventEmitter.on(
          "requestAudioReacquisition",
          le,
        ),
        (ae = !0));
    }
    function ue() {
      var e,
        t,
        n,
        r = (e = U) == null ? void 0 : e.captureParams;
      return {
        sampleRate: (t = r == null ? void 0 : r.sampleRate) != null ? t : 16e3,
        framesPerChunk:
          (n = r == null ? void 0 : r.framesPerChunk) != null ? n : 320,
      };
    }
    function ce() {
      var e;
      return ((e = U) == null ? void 0 : e.hasLiveAudioTrack()) === !0;
    }
    function de() {
      var e;
      return ((e = U) == null ? void 0 : e.silentSource) != null;
    }
    function me() {
      return U != null;
    }
    function pe() {
      return G != null;
    }
    async function _e(e) {
      if (
        e.device_type !==
        o("WAWebAudioUtility").AudioCaptureDevType.kInternalAudio
      ) {
        var t = ie(),
          n = t ? H() : V;
        (se(),
          re.enqueue(async function () {
            if (!(t && n !== V)) {
              U == null &&
                (U = new (o(
                  "WAWebVoipAudioCaptureBase",
                ).WAWebVoipAudioCaptureBase)(Ie, fe));
              var r = U;
              Ne = null;
              var a = o("WAWebVoipAvDriverInitQpl").startVoipAvDriverInitQpl();
              o("WAWebVoipAvDriverInitQpl").voipAvDriverInitQplAddPoint(
                a,
                o("WAWebVoipAvDriverInitQpl").VoipAvDriverInitQplPoint
                  .CAPTURE_DRIVER_INIT_START,
              );
              try {
                (await r.initCaptureDriver(e),
                  o("WAWebVoipAvDriverInitQpl").voipAvDriverInitQplAddPoint(
                    a,
                    o("WAWebVoipAvDriverInitQpl").VoipAvDriverInitQplPoint
                      .CAPTURE_DRIVER_INIT_END,
                  ),
                  o("WAWebVoipAvDriverInitQpl").endVoipAvDriverInitQplSuccess(
                    a,
                  ));
              } catch (e) {
                throw (
                  o("WAWebVoipAvDriverInitQpl").endVoipAvDriverInitQplFail(
                    a,
                    "capture_init_failed",
                  ),
                  e
                );
              }
            }
          }, "initCaptureDriver"));
      }
    }
    function fe(e, t) {
      Promise.all([e.catch(o("WAWebNullFunc").returnNull), nt(e, t)]).then(
        function (e) {
          var t = e[0],
            n = e[1];
          t == null
            ? r("WAWebODS").incr("web.call.audio.capture.late_mic.not_opened")
            : n
              ? r("WAWebODS").incr("web.call.audio.capture.late_mic.adopted")
              : r("WAWebODS").incr(
                  "web.call.audio.capture.late_mic.not_adopted",
                );
        },
      );
    }
    async function ge(e) {
      if (
        (e == null ? void 0 : e.device_type) !==
        o("WAWebAudioUtility").AudioCaptureDevType.kInternalAudio
      ) {
        var t = ie(),
          n = V;
        re.enqueue(async function () {
          var e, r;
          if (!(t && n !== V)) {
            if (U == null) {
              o("WALogger")
                .ERROR(
                  m ||
                    (m = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [AV:startCaptureJS] capture instance is null. Call initCaptureDriverJS first.",
                    ])),
                )
                .sendLogs("voip: capture instance is null");
              return;
            }
            if (
              (await U.startCapture(
                t
                  ? function () {
                      return n !== V;
                    }
                  : void 0,
              ),
              !(t && n !== V))
            ) {
              Je(U);
              var a = (e = G) == null ? void 0 : e.playbackAudioContext;
              if (
                !(
                  o(
                    "WAWebVoipSharedCallAudioContext",
                  ).isAudioPipelineV2Enabled() &&
                  a === ((r = U) == null ? void 0 : r.audioContext)
                )
              )
                if (a != null && a.state === "suspended")
                  try {
                    var i = await o(
                      "WAWebVoipAudioContextResume",
                    ).resumeAudioContextWithinV2Wait(a, "startCaptureJS");
                    if (!i || (t && n !== V)) return;
                    (be(a),
                      o("WALogger").LOG(
                        p ||
                          (p = babelHelpers.taggedTemplateLiteralLoose([
                            "voip: [AV:startCaptureJS] Also resumed playback AudioContext",
                          ])),
                      ));
                  } catch (e) {
                    if (t && n !== V) return;
                    o("WALogger").WARN(
                      _ ||
                        (_ = babelHelpers.taggedTemplateLiteralLoose([
                          "voip: [AV:startCaptureJS] Failed to resume playback AudioContext: ",
                          "",
                        ])),
                      e,
                    );
                  }
                else a != null && a.state === "running" && Ce() && ve(a);
            }
          }
        }, "startCapture");
      }
    }
    var he = 2e3,
      ye = new WeakSet();
    function Ce() {
      return (
        o("WAWebUA").UA.isBlink &&
        o(
          "isWAWebFeatureDetectionAndroidTablet",
        ).isWAWebFeatureDetectionAndroidOS() &&
        o("WAWebABProps").getABPropConfigValue(
          "web_voip_playback_restart_after_mic_mode",
        ) === 1
      );
    }
    function be(e) {
      ce() && ye.add(e);
    }
    function ve(e) {
      oe.enqueue(async function () {
        Se(e) && (await Re(e)) && ye.add(e);
      }, "restartPlaybackOutput");
    }
    function Se(e) {
      var t = G;
      return (
        t != null &&
        t.playbackAudioContext === e &&
        t.getAudioElement() == null &&
        e.state === "running" &&
        !ye.has(e) &&
        ce()
      );
    }
    async function Re(e) {
      var t;
      return (await Le(e.suspend(), "suspend"))
        ? (await Le(e.resume(), "resume"))
          ? (o("WALogger").LOG(
              g ||
                (g = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [AV:restartPlaybackOutput] recreated playback output after microphone start",
                ])),
            ),
            !0)
          : ((t = G) == null ? void 0 : t.playbackAudioContext) !== e
            ? !1
            : (await Le(e.resume(), "resume"))
              ? (o("WALogger").WARN(
                  h ||
                    (h = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [AV:restartPlaybackOutput] playback output resumed on the second attempt",
                    ])),
                ),
                !0)
              : (Ee(e),
                o("WALogger")
                  .ERROR(
                    y ||
                      (y = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [AV:restartPlaybackOutput] playback output did not resume, state=",
                        "",
                      ])),
                    e.state,
                  )
                  .sendLogs("voip: playback output restart did not resume"),
                !1)
        : (Ee(e),
          o("WALogger")
            .ERROR(
              f ||
                (f = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [AV:restartPlaybackOutput] playback output did not suspend, state=",
                  "",
                ])),
              e.state,
            )
            .sendLogs("voip: playback output restart did not suspend"),
          !1);
    }
    async function Le(e, t) {
      try {
        return await o("WAPromiseDelays").withTimeout(
          e.then(o("WAWebBoolFunc").returnTrue),
          he,
          function () {
            return (
              o("WALogger").WARN(
                C ||
                  (C = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:restartPlaybackOutput] playback output ",
                    " timed out",
                  ])),
                t,
              ),
              !1
            );
          },
        );
      } catch (e) {
        return (
          o("WALogger").WARN(
            b ||
              (b = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [AV:restartPlaybackOutput] playback output ",
                " failed: ",
                "",
              ])),
            t,
            e,
          ),
          !1
        );
      }
    }
    function Ee(e) {
      e.resume().catch(function (e) {
        o("WALogger").WARN(
          v ||
            (v = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [AV:restartPlaybackOutput] background resume failed: ",
              "",
            ])),
          e,
        );
      });
    }
    var ke = 300;
    function Ie() {
      o("WAWebUA").UA.isWebkit &&
        oe.enqueue(async function () {
          var e,
            t = (e = G) == null ? void 0 : e.getAudioElement();
          if (!(t == null || t.paused || !xe(t) || !$e())) {
            if ((t.pause(), (await Pe(t)) || (await Pe(t)))) {
              o("WALogger").LOG(
                S ||
                  (S = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:restartPlaybackElement] restarted call audio once the microphone delivered audio",
                  ])),
              );
              return;
            }
            (o("WALogger")
              .ERROR(
                R ||
                  (R = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:restartPlaybackElement] call audio did not resume",
                  ])),
              )
              .sendLogs("voip-playback-element-restart-did-not-resume"),
              De(t));
          }
        }, "restartPlaybackElement");
    }
    var Te = null;
    function De(e) {
      Te == null || Te();
      var t = e.ownerDocument,
        n = function () {
          (Te == null || Te(),
            e.paused &&
              e.play().catch(function (e) {
                o("WALogger").WARN(
                  L ||
                    (L = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [AV:restartPlaybackElement] play on the next gesture failed: ",
                      "",
                    ])),
                  e,
                );
              }));
        };
      (t.addEventListener("pointerdown", n, !0),
        t.addEventListener("keydown", n, !0),
        (Te = function () {
          (t.removeEventListener("pointerdown", n, !0),
            t.removeEventListener("keydown", n, !0),
            (Te = null));
        }));
    }
    function xe(e) {
      return e.sinkId == null || e.sinkId === "" || e.sinkId === "default";
    }
    function $e() {
      var e,
        t =
          (e = U) == null || (e = e.audioStream) == null
            ? void 0
            : e.getAudioTracks()[0];
      return (
        t instanceof MediaStreamTrack && t.readyState === "live" && !t.muted
      );
    }
    async function Pe(e) {
      await o("WAPromiseDelays").delayMs(ke);
      try {
        return await o("WAPromiseDelays").withTimeout(
          e.play().then(o("WAWebBoolFunc").returnTrue),
          he,
          function () {
            return !e.paused;
          },
        );
      } catch (e) {
        return (
          o("WALogger").WARN(
            E ||
              (E = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [AV:restartPlaybackElement] play failed: ",
                "",
              ])),
            e,
          ),
          !1
        );
      }
    }
    var Ne = null;
    function Me() {
      if (U != null) return U.consumeAudioCaptureMetrics();
      var e = Ne;
      return ((Ne = null), e);
    }
    async function we(e, t) {
      (e == null ? void 0 : e.device_type) !==
        o("WAWebAudioUtility").AudioCaptureDevType.kInternalAudio &&
        (Ae(),
        ie() && H(),
        re.enqueue(async function () {
          var e = U;
          if (e == null) {
            o("WALogger").WARN(
              k ||
                (k = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [AV:stopCaptureJS] capture instance is null, nothing to stop.",
                ])),
            );
            return;
          }
          ((Ne = e.consumeAudioCaptureMetrics()),
            Je(null),
            o("WAWebVoipHeldCallMicrophone").keepMicrophoneForNextCapture(e),
            await e.stopCapture(t == null ? void 0 : t.nativeStopped),
            (U = null));
        }, "stopCapture"));
    }
    function Ae() {
      try {
        var e,
          t = U;
        o("WALogger").LOG(
          I ||
            (I = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [AV:stopCaptureJS] capture state: queue=",
              ", init=",
              ", source=",
              ", context=",
              ", track=",
              "",
            ])),
          re.describeForLogs(),
          (e = t == null ? void 0 : t.audioCaptureInitState) != null
            ? e
            : "none",
          Fe(t),
          Oe(t == null ? void 0 : t.audioContext),
          We(t == null ? void 0 : t.audioStream),
        );
      } catch (e) {
        o("WALogger").WARN(
          T ||
            (T = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [AV:stopCaptureJS] failed to read the capture state: ",
              "",
            ])),
          e,
        );
      }
    }
    function Fe(e) {
      return (e == null ? void 0 : e.mediaStreamSource) != null
        ? "microphone"
        : (e == null ? void 0 : e.silentSource) != null
          ? "silence"
          : "none";
    }
    function Oe(e) {
      if (e == null) return "none";
      var t = o("WAWebVoipSharedCallAudioContext").isSharedCallAudioContext(e)
        ? "shared call context"
        : "own context";
      return (
        e.state +
        " at " +
        e.currentTime.toFixed(2) +
        "s, " +
        e.sampleRate +
        "Hz, " +
        t +
        ", " +
        Be(e) +
        " output"
      );
    }
    function Be(e) {
      var t = Reflect.get(e, "sinkId");
      return t === "" || t === "default"
        ? "default"
        : typeof t == "string"
          ? "selected"
          : t == null
            ? "unknown"
            : "no";
    }
    function We(e) {
      var t = e == null ? void 0 : e.getAudioTracks()[0];
      return t == null
        ? "none"
        : "" +
            t.readyState +
            (t.muted ? " muted" : "") +
            (t.enabled ? "" : " disabled");
    }
    async function qe(e) {
      var t = J();
      oe.enqueue(async function () {
        if (t === j) {
          G == null &&
            (G = new (o(
              "WAWebVoipAudioPlaybackBase",
            ).WAWebVoipAudioPlaybackBase)());
          var n = G;
          ze = null;
          var r = o("WAWebVoipAvDriverInitQpl").startVoipAvDriverInitQpl();
          o("WAWebVoipAvDriverInitQpl").voipAvDriverInitQplAddPoint(
            r,
            o("WAWebVoipAvDriverInitQpl").VoipAvDriverInitQplPoint
              .PLAYBACK_DRIVER_INIT_START,
          );
          try {
            (await n.initPlaybackDriver(e),
              o("WAWebVoipAvDriverInitQpl").voipAvDriverInitQplAddPoint(
                r,
                o("WAWebVoipAvDriverInitQpl").VoipAvDriverInitQplPoint
                  .PLAYBACK_DRIVER_INIT_END,
              ),
              o("WAWebVoipAvDriverInitQpl").endVoipAvDriverInitQplSuccess(r));
          } catch (e) {
            throw (
              o("WAWebVoipAvDriverInitQpl").endVoipAvDriverInitQplFail(
                r,
                "playback_init_failed",
              ),
              e
            );
          }
          t === j &&
            o("WAWebVoipAudioPlaybackState").updatePlaybackSampleRate(
              e.sample_rate,
            );
        }
      }, "initPlaybackDriver");
    }
    function Ue() {
      if (
        o(
          "WAWebVoipPthreadHardening",
        ).isVoipWorkerLifecycleHardeningEnabled() &&
        !o("WAWebVoipSharedCallAudioContext").isAudioPipelineV2Enabled()
      )
        return K;
    }
    async function Ve() {
      var e = ie(),
        t = j;
      oe.enqueue(async function () {
        if (t === j) {
          if (G == null) {
            (Y(!1, t),
              o("WALogger")
                .ERROR(
                  D ||
                    (D = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [AV:startPlaybackJS] playback instance is null. Call initPlaybackDriverJS first.",
                    ])),
                )
                .sendLogs("voip: playback instance is null"));
            return;
          }
          try {
            if (
              (await G.startPlayback(
                e
                  ? function () {
                      return t !== j;
                    }
                  : void 0,
                Ue(),
              ),
              t === j)
            ) {
              var n;
              (o("WAWebVoipAudioContextKeepAlive").keepCallAudioContextRunning(
                "playback",
                (n = G) == null ? void 0 : n.playbackAudioContext,
              ),
                z || He("playback-start"));
            }
            Y(!0, t);
          } catch (e) {
            throw (Y(!1, t), e);
          }
        }
      }, "startPlayback");
    }
    function He(e) {
      Ge(e).catch(o("WAWebNullFunc").returnNull);
    }
    async function Ge(e) {
      var t = G;
      if (t != null) {
        var n = U,
          r = t.playbackAudioContext,
          a = t.getAudioElement(),
          i =
            e === "output-switch"
              ? o("WAWebVoipAudioTopologyODS").getTopologySinkAfterSwitch(r, a)
              : o("WAWebVoipAudioTopologyODS").getActiveTopologySinkId(r, a);
        await o("WAWebVoipAudioTopologyODS").sampleAudioDeviceTopology(
          e,
          n == null ? void 0 : n.audioStream,
          o("WAWebAudioDeviceSelectedState").getCurrentSelectedAudioDevice(),
          i,
        );
      }
    }
    var ze = null;
    function je() {
      if (G != null) return G.consumeAudioPlaybackMetrics();
      var e = ze;
      return ((ze = null), e);
    }
    async function Ke(e) {
      var t = ie(),
        n = t ? null : j;
      (t &&
        ((K.nativeStopped = (e == null ? void 0 : e.nativeStopped) === !0),
        J()),
        oe.enqueue(async function () {
          var t = G;
          if (t == null) {
            (n != null && Z(n),
              o("WALogger").WARN(
                x ||
                  (x = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:stopPlaybackJS] playback instance is null, nothing to stop.",
                  ])),
              ));
            return;
          }
          ((ze = t.consumeAudioPlaybackMetrics()),
            o("WAWebVoipAudioContextKeepAlive").keepCallAudioContextRunning(
              "playback",
              null,
            ));
          try {
            await t.stopPlayback(e);
          } finally {
            (n != null && Z(n),
              (G = null),
              o("WAWebVoipAudioPlaybackState").updatePlaybackSampleRate(null),
              Te == null || Te());
          }
        }, "stopPlayback"));
    }
    async function Qe(e, t, n, r) {
      var a = new (o("WAResolvable").Resolvable)();
      return (
        re.enqueue(async function () {
          try {
            var i = U;
            if (i == null) {
              (o("WALogger").ERROR(
                $ ||
                  ($ = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:switchAudioDevice] capture instance is null.",
                  ])),
              ),
                a.resolve(!1));
              return;
            }
            if (Ze(i, e, n, r)) {
              a.resolve(!0);
              return;
            }
            var l = await Xe(i, e, t, n, r);
            (l && z && He("input-switch"), a.resolve(l));
          } catch (e) {
            (o("WALogger")
              .ERROR(
                P ||
                  (P = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:switchAudioInputDevice] failed: ",
                    "",
                  ])),
                e,
              )
              .sendLogs("voip: switchAudioInputDevice failed"),
              a.resolve(!1));
          }
        }, "switchInputDevice"),
        a.promise
      );
    }
    async function Xe(e, t, n, r, o) {
      var a = e.audioContext;
      try {
        return await e.switchDevice(t, n, r, o);
      } finally {
        Ye === e && e.audioContext !== a && Je(e);
      }
    }
    var Ye = null;
    function Je(e) {
      ((Ye = e),
        o("WAWebVoipAudioContextKeepAlive").keepCallAudioContextRunning(
          "capture",
          e == null ? void 0 : e.audioContext,
        ));
    }
    function Ze(e, t, n, r) {
      return (
        r === !0 &&
        n !== !0 &&
        o("WAWebVoipSilentCapture").isLiveOnGrantedMicrophone(e, t)
      );
    }
    async function et(e) {
      var t = e.isRecoveryCurrent,
        n = e.targetWindow,
        a = U;
      if (a == null)
        return (
          o("WALogger").WARN(
            N ||
              (N = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [AV:reacquireAudioInputDevice] current capture is unavailable",
              ])),
          ),
          !1
        );
      var i = new (o("WAResolvable").Resolvable)();
      return (
        re.enqueue(async function () {
          try {
            if (U !== a || !t()) {
              i.resolve(!1);
              return;
            }
            if (await tt(a)) {
              i.resolve(U === a && t());
              return;
            }
            var e = o(
              "WAWebAudioDeviceSelectedState",
            ).getCurrentSelectedAudioDevice();
            if (e == null) {
              (o("WALogger").WARN(
                M ||
                  (M = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:reacquireAudioInputDevice] current device is unavailable",
                  ])),
              ),
                i.resolve(!1));
              return;
            }
            var l = await o("WAPromiseDelays").withTimeout(
              Xe(a, e, n, void 0, !0),
              ne,
              o("WAWebBoolFunc").returnFalse,
            );
            i.resolve(U === a && t() && l);
          } catch (e) {
            (o("WALogger")
              .ERROR(
                w ||
                  (w = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:reacquireAudioInputDevice] failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("voip-mic-reacquire-failed"),
              i.resolve(!1));
          }
        }, "reacquireInputDevice"),
        i.promise
      );
    }
    async function tt(e) {
      var t = e.automaticDeviceChangePromise;
      return t == null ||
        (await t.catch(o("WAWebBoolFunc").returnFalse), !e.hasLiveAudioTrack())
        ? !1
        : (o("WALogger").LOG(
            A ||
              (A = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [AV:reacquireAudioInputDevice] an automatic switch already provided a live microphone",
              ])),
          ),
          !0);
    }
    function nt(e, t) {
      var n = e
        .then(function (e) {
          return e == null ? !1 : rt(e, t);
        })
        .catch(o("WAWebBoolFunc").returnFalse);
      return (
        o("WAWebVoipSilentCapture").holdSilenceSwitchesUntil(n, t),
        n.then(function (e) {
          if (!e && t()) {
            var n;
            o("WAWebVoipSilentCapture").retrySwitchFromSilence(
              (n = U) == null ? void 0 : n.silentSource,
            );
          }
        }),
        n
      );
    }
    function rt(e, t) {
      var n = new (o("WAResolvable").Resolvable)();
      return (
        re.enqueue(async function () {
          var a = !1;
          try {
            a = await ot(e, t);
          } catch (e) {
            o("WALogger")
              .ERROR(
                F ||
                  (F = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:adoptMicrophoneStream] failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e))
              .sendLogs("voip-adopt-granted-microphone-failed");
          }
          (a ||
            e.getTracks().forEach(function (e) {
              e.stop();
            }),
            n.resolve(a));
        }, "adoptMicrophoneStream"),
        n.promise
      );
    }
    async function ot(e, t) {
      var n,
        r = U,
        a =
          (n = e.getAudioTracks()[0]) == null
            ? void 0
            : n.getSettings().deviceId;
      return (r == null ? void 0 : r.silentSource) == null || a == null || !t()
        ? (o("WALogger").LOG(
            O ||
              (O = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [AV:adoptMicrophoneStream] capture isn't waiting for a microphone, releasing the granted one",
              ])),
          ),
          !1)
        : (o("WALogger").LOG(
            B ||
              (B = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [AV:adoptMicrophoneStream] adopting the granted microphone ",
                "",
              ])),
            a.slice(0, 8),
          ),
          o("WAWebVoipSilentCapture").markGrantedMicrophoneStream(e, a),
          r.switchDevice(a, void 0, void 0, !0, e));
    }
    async function at(e) {
      var t = new (o("WAResolvable").Resolvable)();
      return (
        oe.enqueue(async function () {
          try {
            if (G == null) {
              (o("WALogger").WARN(
                W ||
                  (W = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:switchAudioOutputDevice] playback instance is null, saving preference only",
                  ])),
              ),
                o("WAWebAudioDeviceManager").saveAudioOutputDevicePreference(
                  e,
                  "AV:switchAudioOutputDevice",
                ),
                t.resolve(!1));
              return;
            }
            var n = await G.switchOutputDevice(e);
            (n && z && He("output-switch"), t.resolve(n));
          } catch (e) {
            (o("WALogger")
              .ERROR(
                q ||
                  (q = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:switchAudioOutputDevice] failed: ",
                    "",
                  ])),
                e,
              )
              .sendLogs("voip: switchAudioOutputDevice failed"),
              t.resolve(!1));
          }
        }, "switchOutputDevice"),
        t.promise
      );
    }
    ((l.getPlaybackSampleRate = o(
      "WAWebVoipAudioPlaybackState",
    ).getPlaybackSampleRate),
      (l.getEstimatedPlaybackOutputLagSamples = ee),
      (l.waitForPlaybackStart = te),
      (l.getCaptureParams = ue),
      (l.isCurrentAudioInputTrackLive = ce),
      (l.isCurrentAudioInputSilent = de),
      (l.hasAudioCapture = me),
      (l.hasAudioPlayback = pe),
      (l.initCaptureDriverJS = _e),
      (l.startCaptureJS = ge),
      (l.consumeAudioCaptureMetrics = Me),
      (l.stopCaptureJS = we),
      (l.initPlaybackDriverJS = qe),
      (l.startPlaybackJS = Ve),
      (l.consumeAudioPlaybackMetrics = je),
      (l.stopPlaybackJS = Ke),
      (l.switchAudioInputDevice = Qe),
      (l.reacquireCurrentAudioInputDevice = et),
      (l.adoptGrantedMicrophoneStream = nt),
      (l.switchAudioOutputDevice = at));
  },
  98,
);
