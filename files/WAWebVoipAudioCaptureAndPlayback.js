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
    "WAWebODS",
    "WAWebUA",
    "WAWebVoipAudioCaptureBase",
    "WAWebVoipAudioContextKeepAlive",
    "WAWebVoipAudioContextResume",
    "WAWebVoipAudioPlaybackBase",
    "WAWebVoipAudioPlaybackState",
    "WAWebVoipAvDriverInitQpl",
    "WAWebVoipHeldCallMicrophone",
    "WAWebVoipOperationQueue",
    "WAWebVoipPopoutWindowState",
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
      K = new (o("WAResolvable").Resolvable)();
    function Q() {
      return ((z = !1), j++, (K = new (o("WAResolvable").Resolvable)()), j);
    }
    function X(e, t) {
      (t === void 0 && (t = j), t === j && ((z = e), K.resolve(e)));
    }
    function Y() {
      return (K.resolve(!1), Q());
    }
    function J(e) {
      e === j && (K.resolve(!1), Q());
    }
    function Z() {
      var e, t;
      return (e =
        (t = G) == null ? void 0 : t.getEstimatedOutputLagSamples()) != null
        ? e
        : 0;
    }
    async function ee(e) {
      return z
        ? !0
        : await o("WAPromiseDelays").withTimeout(
            K.promise,
            e,
            o("WAWebBoolFunc").returnFalse,
          );
    }
    var te = 15e3,
      ne = new (o("WAWebVoipOperationQueue").WAWebVoipOperationQueue)(
        "AudioCapture",
      ),
      re = new (o("WAWebVoipOperationQueue").WAWebVoipOperationQueue)(
        "AudioPlayback",
      ),
      oe = !1;
    function ae() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "enable_web_voip_audio_driver_lifetime_fix",
        ) === !0
      );
    }
    async function ie(t) {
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
        var a = await Ge(n, r, !0, !0);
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
    function le() {
      oe ||
        (o("WAWebVoipPopoutWindowState").WAWebVoipUiPopoutWindowEventEmitter.on(
          "requestAudioReacquisition",
          ie,
        ),
        (oe = !0));
    }
    function se() {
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
    function ue() {
      var e;
      return ((e = U) == null ? void 0 : e.hasLiveAudioTrack()) === !0;
    }
    function ce() {
      var e;
      return ((e = U) == null ? void 0 : e.silentSource) != null;
    }
    function de() {
      return U != null;
    }
    function me() {
      return G != null;
    }
    async function pe(e) {
      if (
        e.device_type !==
        o("WAWebAudioUtility").AudioCaptureDevType.kInternalAudio
      ) {
        var t = ae(),
          n = t ? H() : V;
        (le(),
          ne.enqueue(async function () {
            if (!(t && n !== V)) {
              U == null &&
                (U = new (o(
                  "WAWebVoipAudioCaptureBase",
                ).WAWebVoipAudioCaptureBase)(ke, _e));
              var r = U;
              Pe = null;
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
    function _e(e, t) {
      Promise.all([
        e.catch(function () {
          return null;
        }),
        Je(e, t),
      ]).then(function (e) {
        var t = e[0],
          n = e[1];
        t == null
          ? r("WAWebODS").incr("web.call.audio.capture.late_mic.not_opened")
          : n
            ? r("WAWebODS").incr("web.call.audio.capture.late_mic.adopted")
            : r("WAWebODS").incr("web.call.audio.capture.late_mic.not_adopted");
      });
    }
    async function fe(e) {
      if (
        (e == null ? void 0 : e.device_type) !==
        o("WAWebAudioUtility").AudioCaptureDevType.kInternalAudio
      ) {
        var t = ae(),
          n = V;
        ne.enqueue(async function () {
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
              Ke(U);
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
                    (Ce(a),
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
                else a != null && a.state === "running" && ye() && be(a);
            }
          }
        }, "startCapture");
      }
    }
    var ge = 2e3,
      he = new WeakSet();
    function ye() {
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
    function Ce(e) {
      ue() && he.add(e);
    }
    function be(e) {
      re.enqueue(async function () {
        ve(e) && (await Se(e)) && he.add(e);
      }, "restartPlaybackOutput");
    }
    function ve(e) {
      var t = G;
      return (
        t != null &&
        t.playbackAudioContext === e &&
        t.getAudioElement() == null &&
        e.state === "running" &&
        !he.has(e) &&
        ue()
      );
    }
    async function Se(e) {
      var t;
      return (await Re(e.suspend(), "suspend"))
        ? (await Re(e.resume(), "resume"))
          ? (o("WALogger").LOG(
              g ||
                (g = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [AV:restartPlaybackOutput] recreated playback output after microphone start",
                ])),
            ),
            !0)
          : ((t = G) == null ? void 0 : t.playbackAudioContext) !== e
            ? !1
            : (await Re(e.resume(), "resume"))
              ? (o("WALogger").WARN(
                  h ||
                    (h = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [AV:restartPlaybackOutput] playback output resumed on the second attempt",
                    ])),
                ),
                !0)
              : (Le(e),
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
        : (Le(e),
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
    async function Re(e, t) {
      try {
        return await o("WAPromiseDelays").withTimeout(
          e.then(o("WAWebBoolFunc").returnTrue),
          ge,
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
    function Le(e) {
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
    var Ee = 300;
    function ke() {
      o("WAWebUA").UA.isWebkit &&
        re.enqueue(async function () {
          var e,
            t = (e = G) == null ? void 0 : e.getAudioElement();
          if (!(t == null || t.paused || !De(t) || !xe())) {
            if ((t.pause(), (await $e(t)) || (await $e(t)))) {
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
              Te(t));
          }
        }, "restartPlaybackElement");
    }
    var Ie = null;
    function Te(e) {
      Ie == null || Ie();
      var t = e.ownerDocument,
        n = function () {
          (Ie == null || Ie(),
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
        (Ie = function () {
          (t.removeEventListener("pointerdown", n, !0),
            t.removeEventListener("keydown", n, !0),
            (Ie = null));
        }));
    }
    function De(e) {
      return e.sinkId == null || e.sinkId === "" || e.sinkId === "default";
    }
    function xe() {
      var e,
        t =
          (e = U) == null || (e = e.audioStream) == null
            ? void 0
            : e.getAudioTracks()[0];
      return (
        t instanceof MediaStreamTrack && t.readyState === "live" && !t.muted
      );
    }
    async function $e(e) {
      await o("WAPromiseDelays").delayMs(Ee);
      try {
        return await o("WAPromiseDelays").withTimeout(
          e.play().then(o("WAWebBoolFunc").returnTrue),
          ge,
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
    var Pe = null;
    function Ne() {
      if (U != null) return U.consumeAudioCaptureMetrics();
      var e = Pe;
      return ((Pe = null), e);
    }
    async function Me(e, t) {
      (e == null ? void 0 : e.device_type) !==
        o("WAWebAudioUtility").AudioCaptureDevType.kInternalAudio &&
        (we(),
        ae() && H(),
        ne.enqueue(async function () {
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
          ((Pe = e.consumeAudioCaptureMetrics()),
            Ke(null),
            o("WAWebVoipHeldCallMicrophone").keepMicrophoneForNextCapture(e),
            await e.stopCapture(t == null ? void 0 : t.nativeStopped),
            (U = null));
        }, "stopCapture"));
    }
    function we() {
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
          ne.describeForLogs(),
          (e = t == null ? void 0 : t.audioCaptureInitState) != null
            ? e
            : "none",
          Ae(t),
          Fe(t == null ? void 0 : t.audioContext),
          Be(t == null ? void 0 : t.audioStream),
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
    function Ae(e) {
      return (e == null ? void 0 : e.mediaStreamSource) != null
        ? "microphone"
        : (e == null ? void 0 : e.silentSource) != null
          ? "silence"
          : "none";
    }
    function Fe(e) {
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
        Oe(e) +
        " output"
      );
    }
    function Oe(e) {
      var t = Reflect.get(e, "sinkId");
      return t === "" || t === "default"
        ? "default"
        : typeof t == "string"
          ? "selected"
          : t == null
            ? "unknown"
            : "no";
    }
    function Be(e) {
      var t = e == null ? void 0 : e.getAudioTracks()[0];
      return t == null
        ? "none"
        : "" +
            t.readyState +
            (t.muted ? " muted" : "") +
            (t.enabled ? "" : " disabled");
    }
    async function We(e) {
      var t = Y();
      re.enqueue(async function () {
        if (t === j) {
          G == null &&
            (G = new (o(
              "WAWebVoipAudioPlaybackBase",
            ).WAWebVoipAudioPlaybackBase)());
          var n = G;
          Ue = null;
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
    async function qe() {
      var e = ae(),
        t = j;
      re.enqueue(async function () {
        if (t === j) {
          if (G == null) {
            (X(!1, t),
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
              ),
              t === j)
            ) {
              var n;
              o("WAWebVoipAudioContextKeepAlive").keepCallAudioContextRunning(
                "playback",
                (n = G) == null ? void 0 : n.playbackAudioContext,
              );
            }
            X(!0, t);
          } catch (e) {
            throw (X(!1, t), e);
          }
        }
      }, "startPlayback");
    }
    var Ue = null;
    function Ve() {
      if (G != null) return G.consumeAudioPlaybackMetrics();
      var e = Ue;
      return ((Ue = null), e);
    }
    async function He(e) {
      var t = ae(),
        n = t ? null : j;
      (t && Y(),
        re.enqueue(async function () {
          var t = G;
          if (t == null) {
            (n != null && J(n),
              o("WALogger").WARN(
                x ||
                  (x = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:stopPlaybackJS] playback instance is null, nothing to stop.",
                  ])),
              ));
            return;
          }
          ((Ue = t.consumeAudioPlaybackMetrics()),
            o("WAWebVoipAudioContextKeepAlive").keepCallAudioContextRunning(
              "playback",
              null,
            ));
          try {
            await t.stopPlayback(e);
          } finally {
            (n != null && J(n),
              (G = null),
              o("WAWebVoipAudioPlaybackState").updatePlaybackSampleRate(null),
              Ie == null || Ie());
          }
        }, "stopPlayback"));
    }
    async function Ge(e, t, n, r) {
      var a = new (o("WAResolvable").Resolvable)();
      return (
        ne.enqueue(async function () {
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
            if (Qe(i, e, n, r)) {
              a.resolve(!0);
              return;
            }
            var l = await ze(i, e, t, n, r);
            a.resolve(l);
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
    async function ze(e, t, n, r, o) {
      var a = e.audioContext;
      try {
        return await e.switchDevice(t, n, r, o);
      } finally {
        je === e && e.audioContext !== a && Ke(e);
      }
    }
    var je = null;
    function Ke(e) {
      ((je = e),
        o("WAWebVoipAudioContextKeepAlive").keepCallAudioContextRunning(
          "capture",
          e == null ? void 0 : e.audioContext,
        ));
    }
    function Qe(e, t, n, r) {
      return (
        r === !0 &&
        n !== !0 &&
        o("WAWebVoipSilentCapture").isLiveOnGrantedMicrophone(e, t)
      );
    }
    async function Xe(e) {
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
        ne.enqueue(async function () {
          try {
            if (U !== a || !t()) {
              i.resolve(!1);
              return;
            }
            if (await Ye(a)) {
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
              ze(a, e, n, void 0, !0),
              te,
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
    async function Ye(e) {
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
    function Je(e, t) {
      var n = e
        .then(function (e) {
          return e == null ? !1 : Ze(e, t);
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
    function Ze(e, t) {
      var n = new (o("WAResolvable").Resolvable)();
      return (
        ne.enqueue(async function () {
          var a = !1;
          try {
            a = await et(e, t);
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
    async function et(e, t) {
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
    async function tt(e) {
      var t = new (o("WAResolvable").Resolvable)();
      return (
        re.enqueue(async function () {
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
            t.resolve(n);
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
      (l.getEstimatedPlaybackOutputLagSamples = Z),
      (l.waitForPlaybackStart = ee),
      (l.getCaptureParams = se),
      (l.isCurrentAudioInputTrackLive = ue),
      (l.isCurrentAudioInputSilent = ce),
      (l.hasAudioCapture = de),
      (l.hasAudioPlayback = me),
      (l.initCaptureDriverJS = pe),
      (l.startCaptureJS = fe),
      (l.consumeAudioCaptureMetrics = Ne),
      (l.stopCaptureJS = Me),
      (l.initPlaybackDriverJS = We),
      (l.startPlaybackJS = qe),
      (l.consumeAudioPlaybackMetrics = Ve),
      (l.stopPlaybackJS = He),
      (l.switchAudioInputDevice = Ge),
      (l.reacquireCurrentAudioInputDevice = Xe),
      (l.adoptGrantedMicrophoneStream = Je),
      (l.switchAudioOutputDevice = tt));
  },
  98,
);
