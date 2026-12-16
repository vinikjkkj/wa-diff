__d(
  "WAWebVoipAudioCaptureBase",
  [
    "$InternalEnum",
    "WALogger",
    "WAResolvable",
    "WAWebAudioDeviceEvents",
    "WAWebAudioDeviceManager",
    "WAWebAudioUtility",
    "WAWebBackendApi",
    "WAWebBoolFunc",
    "WAWebDebounce",
    "WAWebUA",
    "WAWebUserPrefsVoip",
    "WAWebVoipAudioCaptureImplementationFactory",
    "WAWebVoipAudioContextResume",
    "WAWebVoipInitialMicrophone",
    "WAWebVoipMicStreamBackstop",
    "WAWebVoipMicrophoneHealthPresence",
    "WAWebVoipMicrophoneInputState",
    "WAWebVoipMicrophoneTrackObserver",
    "WAWebVoipPerfOptimizations",
    "WAWebVoipSharedCallAudioContext",
    "WAWebVoipSilentCapture",
    "err",
    "getErrorSafe",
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
      J,
      Z,
      ee,
      te,
      ne,
      re,
      oe,
      ae,
      ie,
      le,
      se,
      ue,
      ce,
      de,
      me,
      pe,
      _e,
      fe,
      ge,
      he,
      ye,
      Ce,
      be,
      ve,
      Se,
      Re,
      Le,
      Ee,
      ke,
      Ie,
      Te,
      De,
      xe,
      $e,
      Pe,
      Ne,
      Me,
      we,
      Ae,
      Fe,
      Oe,
      Be,
      We,
      qe,
      Ue,
      Ve,
      He,
      Ge,
      ze,
      je,
      Ke,
      Qe = 3,
      Xe = { event: "queued", recovery: "recovery" },
      Ye = n("$InternalEnum").Mirrored([
        "Uninitialized",
        "Initializing",
        "Ready",
        "Error",
      ]);
    function Je(t) {
      t.state === "suspended" &&
        t
          .resume()
          .then(function () {
            o("WALogger").LOG(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [AV:switchDevice] resumed new AudioContext",
                ])),
            );
          })
          .catch(function (e) {
            o("WALogger").LOG(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [AV:switchDevice] AudioContext resume failed: ",
                  "",
                ])),
              e,
            );
          });
    }
    function Ze(e) {
      var t = Reflect.get(e, "closed");
      return t === !0;
    }
    function et(e) {
      return (
        (e == null
          ? void 0
          : e.getAudioTracks().some(function (e) {
              return e.readyState === "live";
            })) === !0
      );
    }
    function tt(e) {
      try {
        return et(e);
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [AV:micReconciliation] failed to read microphone track state",
                ])),
            )
            .catching(r("getErrorSafe")(e))
            .sendLogs("voip-mic-cleanup-track-state-read-fail"),
          !0
        );
      }
    }
    function nt(e, t) {
      if (e === "recovery") {
        o("WALogger")
          .ERROR(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [MicInput] queued device recovery failed",
              ])),
          )
          .catching(r("getErrorSafe")(t))
          .tags("non-sad")
          .sendLogs("voip-mic-input-device-recovery-failed");
        return;
      }
      o("WALogger")
        .ERROR(
          d ||
            (d = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [AV:AudioCaptureDeviceChangeHandler] ",
              " device change failed",
            ])),
          e,
        )
        .catching(r("getErrorSafe")(t))
        .sendLogs("voip-mic-device-change-failed");
    }
    function rt(e, t) {
      return e
        ? "capture-handoff"
        : t
          ? "automatic-device-switch"
          : "manual-device-switch";
    }
    var ot = (function () {
      function e(e) {
        ((this.audioContext = null),
          (this.mediaStreamSource = null),
          (this.silentSource = null),
          (this.audioStream = null),
          (this.audioBuffer = null),
          (this.captureParams = null),
          (this.audioCaptureInitState = Ye.Uninitialized),
          (this.audioCaptureInitResolvable = null),
          (this.implementation = null),
          (this.deviceChangeHandler = null),
          (this.cancelDeviceChangeHandler = null),
          (this.automaticDeviceChangePromise = null),
          (this.pendingAutomaticDeviceChange = null),
          (this.micRecoveryAttempts = 0),
          (this.microphoneTrackObserver = null),
          (this.captureGeneration = 0),
          (this.hasUnrecoveredTrackEnd = !1),
          (this.unsubscribeFromHealthExperienceMount = null),
          (this.$1 = new (o("WAWebVoipSilentCapture").AudioAfterSilenceWatch)(
            e,
          )),
          (this.implementation = o(
            "WAWebVoipAudioCaptureImplementationFactory",
          ).createAudioCaptureImplementation()));
      }
      var t = e.prototype;
      return (
        (t.$2 = function () {
          !this.hasUnrecoveredTrackEnd ||
            !this.$3() ||
            this.deviceChangeHandler == null ||
            !o("WAWebVoipMicrophoneHealthPresence").canRecoverMicrophone() ||
            ((this.hasUnrecoveredTrackEnd = !1),
            o("WALogger").LOG(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [MicInput] recovering a track that ended before the health experience mounted",
                ])),
            ),
            this.$4());
        }),
        (t.$5 = function () {
          var e = this;
          return function (t) {
            (o("WAWebVoipMicrophoneInputState").dispatchMicrophoneInputEvent({
              type: "level",
              rmsDbfs: t,
            }),
              o(
                "WAWebVoipMicrophoneInputState",
              ).getMicrophoneInputHasCredibleSignal() &&
                (e.micRecoveryAttempts = 0),
              e.$1.countLevel(t));
          };
        }),
        (t.$3 = function () {
          return (
            this.audioCaptureInitState === Ye.Ready ||
            this.audioCaptureInitState === Ye.Initializing
          );
        }),
        (t.$6 = function () {
          var e = this.microphoneTrackObserver;
          this.microphoneTrackObserver = null;
          try {
            e == null || e.stop();
          } catch (e) {
            o("WALogger")
              .WARN(
                p ||
                  (p = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [MicInput] stopping the track observer failed",
                  ])),
              )
              .catching(r("getErrorSafe")(e));
          }
        }),
        (t.$7 = function () {
          this.$3() &&
            (this.$6(),
            o("WAWebVoipMicrophoneInputState").dispatchMicrophoneInputEvent({
              type: "input-unavailable",
              reason: "capture-failed",
            }));
        }),
        (t.$8 = function (t, n, a) {
          var e,
            i = this;
          if (
            ((a === "initial" || a === "manual-device-switch") &&
              (this.micRecoveryAttempts = 0),
            !!this.$3())
          ) {
            (this.$6(),
              (this.hasUnrecoveredTrackEnd = !1),
              (e = this.unsubscribeFromHealthExperienceMount) != null ||
                (this.unsubscribeFromHealthExperienceMount = o(
                  "WAWebVoipMicrophoneHealthPresence",
                ).subscribeToMicrophoneHealthExperienceMount(function () {
                  i.$2();
                })),
              o("WAWebVoipMicrophoneInputState").dispatchMicrophoneInputEvent({
                type: "capture-started",
                reason: a,
              }));
            try {
              var l,
                s,
                u,
                c = (l = n.getAudioTracks()[0]) != null ? l : null,
                d = new (o(
                  "WAWebVoipMicrophoneTrackObserver",
                ).WAWebVoipMicrophoneTrackObserver)({
                  audioContext: t,
                  audioTrack: c,
                  onRecovered: function () {
                    o(
                      "WAWebVoipMicrophoneInputState",
                    ).dispatchMicrophoneInputEvent({ type: "input-recovered" });
                  },
                  onUnavailable: function (t) {
                    (o("WALogger").WARN(
                      _ ||
                        (_ = babelHelpers.taggedTemplateLiteralLoose([
                          "voip: [MicInput] microphone unavailable: ",
                          "",
                        ])),
                      t,
                    ),
                      o(
                        "WAWebVoipMicrophoneInputState",
                      ).dispatchMicrophoneInputEvent({
                        type: "input-unavailable",
                        reason: t,
                      }),
                      t === "track-ended" &&
                        i.deviceChangeHandler != null &&
                        (o(
                          "WAWebVoipMicrophoneHealthPresence",
                        ).canRecoverMicrophone()
                          ? i.$4()
                          : (i.hasUnrecoveredTrackEnd = !0)));
                  },
                });
              ((this.microphoneTrackObserver = d),
                d.start(),
                o("WALogger").LOG(
                  f ||
                    (f = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [MicInput] monitoring started reason=",
                      " contextState=",
                      " trackState=",
                      " trackMuted=",
                      "",
                    ])),
                  a,
                  t.state,
                  (s = c == null ? void 0 : c.readyState) != null
                    ? s
                    : "missing",
                  String((u = c == null ? void 0 : c.muted) != null ? u : !1),
                ));
            } catch (e) {
              o("WALogger")
                .WARN(
                  g ||
                    (g = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [MicInput] could not observe the microphone track",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("voip-mic-input-monitoring-start-failed");
            }
          }
        }),
        (t.$9 = function (t) {
          if ((this.$6(), (this.hasUnrecoveredTrackEnd = !1), t)) {
            var e;
            ((this.micRecoveryAttempts = 0),
              (e = this.unsubscribeFromHealthExperienceMount) == null ||
                e.call(this),
              (this.unsubscribeFromHealthExperienceMount = null),
              o("WAWebVoipMicrophoneInputState").dispatchMicrophoneInputEvent({
                type: "capture-stopped",
              }));
          } else
            o("WAWebVoipMicrophoneInputState").dispatchMicrophoneInputEvent({
              type: "capture-switching",
            });
        }),
        (t.$10 = async function () {
          var e = this.captureGeneration,
            t = await o("WAWebAudioDeviceManager").selectAudioDevice(
              void 0,
              void 0,
              !0,
            );
          return e !== this.captureGeneration
            ? (o("WALogger").LOG(
                h ||
                  (h = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:AudioCaptureDeviceChangeHandler] capture restarted during device selection; dropping the change",
                  ])),
              ),
              !1)
            : t == null
              ? (o("WALogger").WARN(
                  y ||
                    (y = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [AV:AudioCaptureDeviceChangeHandler] Device change detected, newDeviceId is null",
                    ])),
                ),
                !1)
              : o("WAWebVoipSilentCapture").isLiveOnGrantedMicrophone(this, t)
                ? !0
                : (o("WALogger").LOG(
                    C ||
                      (C = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [AV:AudioCaptureDeviceChangeHandler] Auto-switching to device: ",
                        "",
                      ])),
                    t,
                  ),
                  this.switchDevice(t, void 0, void 0, !0));
        }),
        (t.$11 = function () {
          var e = this,
            t = this.automaticDeviceChangePromise;
          if (t != null)
            return ((this.pendingAutomaticDeviceChange = "event"), t);
          var n = this.$10();
          this.automaticDeviceChangePromise = n;
          var r = function () {
            if (e.automaticDeviceChangePromise === n) {
              e.automaticDeviceChangePromise = null;
              var t = e.pendingAutomaticDeviceChange;
              ((e.pendingAutomaticDeviceChange = null),
                !(
                  t == null ||
                  e.audioCaptureInitState !== Ye.Ready ||
                  (t === "recovery" && !e.$12())
                ) &&
                  (o("WALogger").LOG(
                    b ||
                      (b = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [AV:AudioCaptureDeviceChangeHandler] re-running ",
                        " device change queued during switch",
                      ])),
                    t,
                  ),
                  e.$13(Xe[t])));
            }
          };
          return (n.then(r, r), n);
        }),
        (t.$13 = function (t) {
          this.$11().catch(function (e) {
            nt(t, e);
          });
        }),
        (t.$12 = function () {
          return this.micRecoveryAttempts >= Qe
            ? (this.micRecoveryAttempts === Qe &&
                (this.micRecoveryAttempts++,
                o("WALogger")
                  .WARN(
                    v ||
                      (v = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [MicInput] recovery exhausted after ",
                        " automatic switches",
                      ])),
                    Qe,
                  )
                  .tags("non-sad")
                  .sendLogs("voip-mic-input-recovery-exhausted")),
              !1)
            : (this.micRecoveryAttempts++, !0);
        }),
        (t.$4 = function () {
          if (this.automaticDeviceChangePromise != null) {
            var e;
            (e = this.pendingAutomaticDeviceChange) != null ||
              (this.pendingAutomaticDeviceChange = "recovery");
            return;
          }
          this.$12() &&
            this.$11().then(
              function (e) {
                e ||
                  o("WALogger").WARN(
                    S ||
                      (S = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [MicInput] device recovery did not switch devices",
                      ])),
                  );
              },
              function (e) {
                o("WALogger")
                  .ERROR(
                    R ||
                      (R = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [MicInput] device recovery failed",
                      ])),
                  )
                  .catching(r("getErrorSafe")(e))
                  .tags("non-sad")
                  .sendLogs("voip-mic-input-device-recovery-failed");
              },
            );
        }),
        (t.initCaptureDriver = async function (t) {
          var e = t.auto_gain_control,
            n = t.bits_per_sample,
            r = t.channels,
            a = t.frames_per_chunk,
            i = t.sample_rate;
          if (
            (o("WALogger").LOG(
              L ||
                (L = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [AV:initCaptureDriver] params: sampleRate=",
                  ", channels=",
                  ", bitsPerSample=",
                  ", framesPerChunk=",
                  ", autoGainControl=",
                  "",
                ])),
              i,
              r,
              n,
              a,
              String(e !== !1),
            ),
            this.audioCaptureInitState !== Ye.Uninitialized)
          ) {
            (o("WALogger")
              .ERROR(
                E ||
                  (E = babelHelpers.taggedTemplateLiteralLoose([
                    `voip: [AV:initCaptureDriver] invalid initialization.
        State = `,
                    "",
                  ])),
                this.audioCaptureInitState,
              )
              .sendLogs(
                "voip: invalid initialization state = ${this.audioCaptureInitState}",
              ),
              await this.cleanup());
            return;
          }
          ((this.audioCaptureInitState = Ye.Initializing),
            (this.audioCaptureInitResolvable = new (o(
              "WAResolvable",
            ).Resolvable)()));
          var l = {
            sampleRate: i,
            channels: r,
            bitsPerSample: n,
            framesPerChunk: a,
            autoGainControl: e !== !1,
          };
          this.captureParams = l;
          try {
            var s, u;
            await o("WAWebAudioUtility").initWasmModule();
            var c = await this.$14(l);
            if (c == null) return;
            var d = c.getTracks(),
              m = d.slice(0, 3);
            (o("WALogger").LOG(
              k ||
                (k = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [AV] Initializing audio capture with ",
                  " devices. Kinds: ",
                  ", Labels: ",
                  ", IDs: ",
                  "",
                ])),
              d.length,
              m.map(function (e) {
                return e.kind;
              }),
              m.map(function (e) {
                return e.label;
              }),
              m.map(function (e) {
                return e.getSettings().deviceId;
              }),
            ),
              o("WALogger").LOG(
                I ||
                  (I = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:initCaptureDriver] granted mic permission and got audio stream",
                  ])),
              ),
              (this.audioContext = o(
                "WAWebVoipSilentCapture",
              ).createCaptureAudioContext(l)),
              this.audioContext.state === "suspended" &&
                o("WALogger").LOG(
                  T ||
                    (T = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [AV:initCaptureDriver] AudioContext suspended - will resume when needed",
                    ])),
                ));
            try {
              this.mediaStreamSource =
                this.audioContext.createMediaStreamSource(c);
            } catch (e) {
              throw (
                o("WALogger").ERROR(
                  D ||
                    (D = babelHelpers.taggedTemplateLiteralLoose([
                      `voip: [AV:initCaptureDriver] Failed to create MediaStreamSource:
          `,
                      "",
                    ])),
                  e,
                ),
                e
              );
            }
            (this.$15(c),
              o("WAWebVoipPerfOptimizations").isPerfOptimizationEnabled(
                o("WAWebVoipPerfOptimizations").PerfOptimizationFlag
                  .WORKLET_PRELOAD,
              ) &&
                ((s = this.implementation) == null
                  ? void 0
                  : s.preloadWorkletModule) != null &&
                this.audioContext != null &&
                this.implementation.preloadWorkletModule(this.audioContext),
              this.$16());
            var p = this.audioContext;
            (p != null && this.$8(p, c, "initial"),
              (this.audioCaptureInitState = Ye.Ready),
              (u = this.audioCaptureInitResolvable) == null || u.resolve());
          } catch (e) {
            var _;
            (o("WALogger")
              .ERROR(
                x ||
                  (x = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:initCaptureDriver] error: ",
                    "",
                  ])),
                e,
              )
              .sendLogs("voip: error in initCaptureDriver"),
              (this.audioCaptureInitState = Ye.Error),
              (_ = this.audioCaptureInitResolvable) == null || _.reject(e),
              await this.cleanup());
          }
          o("WALogger").LOG(
            $ ||
              ($ = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [AV:initCaptureDriver] completed successfully",
              ])),
          );
        }),
        (t.$14 = async function (t) {
          var e = await o("WAWebVoipInitialMicrophone").openInitialMicrophone(
            t,
          );
          if (e.type === "stream") return e.stream;
          if (e.type === "silence") this.$17(t, e.reason);
          else {
            var n;
            ((this.audioCaptureInitState = Ye.Error),
              (n = this.audioCaptureInitResolvable) == null ||
                n.reject(e.error));
          }
          return null;
        }),
        (t.$17 = function (t, n) {
          var e = this,
            r;
          try {
            var a = o("WAWebVoipSilentCapture").createSilentCaptureGraph(
                t,
                n === "no-device"
                  ? null
                  : function () {
                      e.$13("event");
                    },
              ),
              i = a.audioContext,
              l = a.silentSource;
            ((this.audioContext = i), (this.silentSource = l));
          } catch (e) {
            var s;
            (o("WALogger")
              .ERROR(
                P ||
                  (P = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:initCaptureDriver] silent capture failed: ",
                    "",
                  ])),
                e,
              )
              .sendLogs("voip: silent capture failed"),
              (this.audioCaptureInitState = Ye.Error),
              (s = this.audioCaptureInitResolvable) == null || s.reject(e));
            return;
          }
          (this.$16(),
            (this.audioCaptureInitState = Ye.Ready),
            (r = this.audioCaptureInitResolvable) == null || r.resolve(),
            o("WALogger").LOG(
              N ||
                (N = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [AV:initCaptureDriver] microphone unavailable (",
                  "), capturing silence",
                ])),
              n,
            ));
        }),
        (t.$18 = function () {
          var e = this.silentSource;
          e != null &&
            ((this.silentSource = null),
            o("WAWebVoipSilentCapture").stopSilentSource(e));
        }),
        (t.$16 = function () {
          var e = this,
            t,
            n = r("WAWebDebounce")(function () {
              e.$13("event");
            }, 500);
          ((this.cancelDeviceChangeHandler = n.cancel),
            (this.deviceChangeHandler = function () {
              n();
            }),
            (t = navigator.mediaDevices) == null ||
              t.addEventListener("devicechange", this.deviceChangeHandler));
        }),
        (t.$15 = function (t) {
          var e = this.audioStream;
          (e != null &&
            e !== t &&
            !tt(e) &&
            o("WAWebVoipMicStreamBackstop").untrackMicStream(e),
            (this.audioStream = t),
            o("WAWebVoipMicStreamBackstop").trackMicStream(t));
        }),
        (t.hasLiveAudioTrack = function () {
          try {
            return et(this.audioStream);
          } catch (e) {
            return (
              o("WALogger")
                .WARN(
                  M ||
                    (M = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [AV:hasLiveAudioTrack] failed to read microphone track state",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("voip-mic-readiness-track-state-read-fail"),
              !1
            );
          }
        }),
        (t.startCapture = async function (t) {
          var e;
          o("WALogger").LOG(
            w ||
              (w = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [AV:startCapture] start audio capture",
              ])),
          );
          var n = t != null ? t : o("WAWebBoolFunc").returnFalse;
          if ((await this.$19(n)) && !n()) {
            if (this.audioCaptureInitState !== Ye.Ready) {
              o("WALogger")
                .ERROR(
                  A ||
                    (A = babelHelpers.taggedTemplateLiteralLoose([
                      `voip: [AV:startCapture] invalid initialization.
        State = `,
                      "",
                    ])),
                  this.audioCaptureInitState,
                )
                .sendLogs(
                  "voip: invalid initialization. state = ${this.audioCaptureInitState}",
                );
              return;
            }
            var r =
              (e = this.mediaStreamSource) != null ? e : this.silentSource;
            if (!this.audioContext || r == null) {
              o("WALogger")
                .ERROR(
                  F ||
                    (F = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [AV:startCapture] audio context or media stream source is null",
                    ])),
                )
                .sendLogs("voip: audio context or media stream source is null");
              return;
            }
            var a = this.captureParams;
            if (!a) {
              o("WALogger")
                .ERROR(
                  O ||
                    (O = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [AV:startCapture] capture parameters are null",
                    ])),
                )
                .sendLogs("voip: capture parameters are null");
              return;
            }
            var i = this.audioContext;
            await this.$20(i, r, a, n);
          }
        }),
        (t.$19 = async function (t) {
          if (t()) return !1;
          if (this.audioCaptureInitState !== Ye.Initializing) return !0;
          try {
            var e;
            return (
              await ((e = this.audioCaptureInitResolvable) == null
                ? void 0
                : e.promise),
              !t()
            );
          } catch (e) {
            return t()
              ? (o("WALogger").LOG(
                  B ||
                    (B = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [AV:startCapture] cancelled after init error: ",
                      "",
                    ])),
                  e,
                ),
                !1)
              : (o("WALogger")
                  .ERROR(
                    W ||
                      (W = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [AV:startCapture] error: ",
                        "",
                      ])),
                    e,
                  )
                  .sendLogs("voip: error in startCapture: ${error}"),
                !1);
          }
        }),
        (t.$20 = async function (t, n, r, a) {
          try {
            if (t.state === "suspended") {
              try {
                await o(
                  "WAWebVoipAudioContextResume",
                ).resumeCaptureAudioContext(t);
              } catch (e) {
                if (a()) {
                  o("WALogger").LOG(
                    q ||
                      (q = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [AV:startCapture] cancelled after AudioContext resume error: ",
                        "",
                      ])),
                    e,
                  );
                  return;
                }
                o("WALogger").LOG(
                  U ||
                    (U = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [AV:startCapture] AudioContext resume failed: ",
                      "",
                    ])),
                  e,
                );
              }
              if (a()) return;
            }
            var e =
                r.framesPerChunk * r.channels * Float32Array.BYTES_PER_ELEMENT,
              i = await o("WAWebAudioUtility").mallocWasmBuffer(e);
            if (((this.audioBuffer = i), a())) {
              await this.$21(i);
              return;
            }
            if (
              this.implementation != null &&
              (await this.implementation.startAudioCapture({
                audioContext: t,
                mediaStreamSource: n,
                sampleRate: r.sampleRate,
                channels: r.channels,
                framesPerChunk: r.framesPerChunk,
                audioBuffer: i,
                isStartCancelled: a,
                onInputLevel: this.$5(),
              }),
              a())
            )
              return;
            o("WALogger").LOG(
              V ||
                (V = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [AV:startCapture] audio capture started successfully",
                ])),
            );
          } catch (e) {
            if (a()) {
              o("WALogger").LOG(
                H ||
                  (H = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:startCapture] cancelled after start error: ",
                    "",
                  ])),
                e,
              );
              return;
            }
            (o("WALogger")
              .ERROR(
                G ||
                  (G = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:startCapture] error: ",
                    "",
                  ])),
                e,
              )
              .sendLogs("voip: error in startCapture: ${error}"),
              await this.cleanup());
          }
        }),
        (t.$21 = async function (t) {
          if (this.audioBuffer === t) {
            this.audioBuffer = null;
            try {
              (await o("WAWebAudioUtility").freeWasmBuffer(t),
                o("WALogger").LOG(
                  z ||
                    (z = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [AV:stopCapture] freed WASM audio buffer",
                    ])),
                ));
            } catch (e) {
              o("WALogger").WARN(
                j ||
                  (j = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:stopCapture] error freeing WASM audio buffer: ",
                    "",
                  ])),
                e,
              );
            }
          }
        }),
        (t.stopCapture = async function (t) {
          if (
            (o("WALogger").LOG(
              K ||
                (K = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: stopCapture",
                ])),
            ),
            this.audioCaptureInitState !== Ye.Ready)
          ) {
            if (
              (o("WALogger").WARN(
                Q ||
                  (Q = babelHelpers.taggedTemplateLiteralLoose([
                    `voip: [AV:stopCapture] invalid initialization.
        State = `,
                    "",
                  ])),
                this.audioCaptureInitState,
              ),
              this.audioCaptureInitState === Ye.Initializing)
            ) {
              o("WALogger").LOG(
                X ||
                  (X = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:stopCapture] waiting for init (up to 5s)",
                  ])),
              );
              try {
                var e,
                  n,
                  a = 5e3,
                  i = null;
                await Promise.race([
                  (e =
                    (n = this.audioCaptureInitResolvable) == null
                      ? void 0
                      : n.promise) != null
                    ? e
                    : Promise.resolve(),
                  new Promise(function (e, t) {
                    i = window.setTimeout(function () {
                      t(
                        r("err")(
                          "voip: [AV:stopCapture] timed out waiting for init",
                        ),
                      );
                    }, a);
                  }),
                ]).finally(function () {
                  i != null && window.clearTimeout(i);
                });
              } catch (e) {
                o("WALogger").WARN(
                  Y ||
                    (Y = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [AV:stopCapture] init wait failed or timed out, proceeding with cleanup: ",
                      "",
                    ])),
                  e,
                );
              }
            }
            o("WALogger").LOG(
              J ||
                (J = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [AV:stopCapture] proceeding with cleanup",
                ])),
            );
          }
          return this.cleanup(t);
        }),
        (t.cleanup = async function (t) {
          (o("WALogger").LOG(
            Z ||
              (Z = babelHelpers.taggedTemplateLiteralLoose([
                "voip: cleanup audio capture",
              ])),
          ),
            this.captureGeneration++);
          try {
            var e, n;
            if (
              (this.$9(!0),
              (e = this.cancelDeviceChangeHandler) == null || e.call(this),
              (this.cancelDeviceChangeHandler = null),
              this.deviceChangeHandler != null)
            ) {
              var r;
              ((r = navigator.mediaDevices) == null ||
                r.removeEventListener("devicechange", this.deviceChangeHandler),
                (this.deviceChangeHandler = null));
            }
            if (
              ((this.automaticDeviceChangePromise = null),
              (this.pendingAutomaticDeviceChange = null),
              this.$1.stop(),
              this.$18(),
              await ((n = this.implementation) == null
                ? void 0
                : n.stopAudioCapture(void 0, { nativeStopped: t })),
              this.mediaStreamSource &&
                (this.mediaStreamSource.disconnect(),
                (this.mediaStreamSource = null),
                o("WALogger").LOG(
                  ee ||
                    (ee = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: cleanup disconnected media stream source",
                    ])),
                )),
              this.audioStream)
            ) {
              var a = this.audioStream.getTracks();
              (a.forEach(function (e) {
                e.stop();
              }),
                o("WALogger").LOG(
                  te ||
                    (te = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [AV:stopCapture] stopped ",
                      " tracks. Kinds: ",
                      "",
                    ])),
                  a.length,
                  a.slice(0, 3).map(function (e) {
                    return e.kind;
                  }),
                ),
                (this.audioStream = null),
                o("WALogger").LOG(
                  ne ||
                    (ne = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [AV:stopCapture] stopped audio stream",
                    ])),
                ));
            }
            if (this.audioContext) {
              var i = this.audioContext;
              (!o(
                "WAWebVoipSharedCallAudioContext",
              ).releaseSharedCallAudioContext("capture", i) &&
                i.state !== "closed" &&
                i.close().catch(function (e) {
                  o("WALogger").LOG(
                    re ||
                      (re = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [AV:cleanup] AudioContext close error (non-fatal): ",
                        "",
                      ])),
                    String(e),
                  );
                }),
                (this.audioContext = null));
            }
          } finally {
            if (this.audioBuffer != null) {
              var l = this.audioBuffer;
              await this.$21(l);
            }
            ((this.audioCaptureInitState = Ye.Uninitialized),
              o("WALogger").LOG(
                oe ||
                  (oe = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: cleanup finalized",
                  ])),
              ));
          }
        }),
        (t.switchDevice = async function (t, n, r, a, i) {
          var e = this;
          o("WALogger").LOG(
            ae ||
              (ae = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [AV:switchDevice] deviceId: ",
                ", forceContextRecreation: ",
                "",
              ])),
            t.slice(0, 8),
            String(r != null ? r : !1),
          );
          var l = rt(r === !0, a === !0);
          if (this.audioCaptureInitState === Ye.Initializing)
            return (
              o("WALogger").ERROR(
                ie ||
                  (ie = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:switchDevice] audio capture is initializing already",
                  ])),
              ),
              !1
            );
          if (
            this.silentSource != null &&
            !(await o(
              "WAWebVoipSilentCapture",
            ).isMicrophoneSwitchAllowedWhileSilent(i))
          )
            return !1;
          var s = this.captureParams;
          if (!s)
            return (
              o("WALogger").ERROR(
                le ||
                  (le = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:switchDevice] capture parameters are null",
                  ])),
              ),
              !1
            );
          var u = r === !0 || !document.hasFocus();
          if (o("WAWebUA").UA.isFirefox && n != null && u)
            return (
              o("WALogger").LOG(
                se ||
                  (se = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:switchDevice] Firefox context recreation needed, will recreate AudioContext in target window context",
                  ])),
              ),
              this.$22(t, n, n !== window, l, a)
            );
          var c = this.audioContext;
          if (c == null)
            return (
              o("WALogger").ERROR(
                ue ||
                  (ue = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:switchDevice] audio context is null",
                  ])),
              ),
              !1
            );
          var d = !1,
            m = !1,
            p = this.captureGeneration,
            _ = await o(
              "WAWebAudioDeviceManager",
            ).switchAudioInputDeviceInternal({
              deviceId: t,
              captureParams: s,
              audioContext: c,
              targetWindow: n,
              isAutoSwitch: a,
              grantedStream: i,
              onStreamUpdate: function (n) {
                if (
                  p !== e.captureGeneration ||
                  e.audioCaptureInitState !== Ye.Ready
                ) {
                  (o("WALogger").WARN(
                    ce ||
                      (ce = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [AV:switchDevice] capture stopped before the replacement stream arrived; releasing it",
                      ])),
                  ),
                    (m = !0),
                    e.$23(null, null, n));
                  return;
                }
                ((d = !0), e.$9(!1));
                var t = e.silentSource != null;
                try {
                  var r;
                  if (e.audioStream) {
                    var a = e.audioStream.getTracks();
                    (a.forEach(function (e) {
                      e.stop();
                    }),
                      o("WALogger").LOG(
                        de ||
                          (de = babelHelpers.taggedTemplateLiteralLoose([
                            "voip: [AV:switchDevice] stopped ",
                            " tracks. Kinds: ",
                            "",
                          ])),
                        a.length,
                        a.slice(0, 3).map(function (e) {
                          return e.kind;
                        }),
                      ));
                  }
                  (e.mediaStreamSource &&
                    (e.mediaStreamSource.disconnect(),
                    o("WALogger").LOG(
                      me ||
                        (me = babelHelpers.taggedTemplateLiteralLoose([
                          "voip: [AV:switchDevice] disconnected media stream source",
                        ])),
                    )),
                    (e.mediaStreamSource =
                      (r = c == null ? void 0 : c.createMediaStreamSource(n)) !=
                      null
                        ? r
                        : null),
                    e.$15(n),
                    e.implementation != null &&
                      e.mediaStreamSource != null &&
                      e.implementation.reconnect(e.mediaStreamSource),
                    e.$18());
                } catch (t) {
                  throw (
                    e.$23(null, null, n),
                    (e.mediaStreamSource = null),
                    (e.audioStream = null),
                    t
                  );
                }
                (e.$8(c, n, l),
                  e.$1.watchStream(t),
                  o("WALogger").LOG(
                    pe ||
                      (pe = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [AV:switchDevice] created new media stream source",
                      ])),
                  ));
              },
            });
          return m ? !1 : this.$24(_, d, t);
        }),
        (t.$24 = function (t, n, r) {
          return t
            ? (o("WALogger").LOG(
                _e ||
                  (_e = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:switchDevice] Successfully switched to device: ",
                    "",
                  ])),
                r.slice(0, 8),
              ),
              !0)
            : (o("WALogger").ERROR(
                fe ||
                  (fe = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:switchDevice] Failed to switch to device: ",
                    "",
                  ])),
                r.slice(0, 8),
              ),
              n && this.$7(),
              !1);
        }),
        (t.$25 = function (t) {
          var e = o("WAWebUA").UA.isFirefox ? t.AudioContext : AudioContext,
            n = new e({ latencyHint: "interactive" });
          return (
            o("WALogger").LOG(
              ge ||
                (ge = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [AV:switchDevice] created AudioContext, sample rate: ",
                  "Hz, usedTargetWindowCtor=",
                  "",
                ])),
              n.sampleRate,
              String(o("WAWebUA").UA.isFirefox),
            ),
            n
          );
        }),
        (t.$26 = async function (t) {
          for (
            var e = t.audioContext,
              n = t.deviceId,
              r = t.params,
              a = t.targetWindow,
              i = 3,
              l = [0, 100, 200],
              s = 0,
              u = null,
              c = async function (i) {
                if (
                  ((s = i),
                  i > 0 &&
                    (await new Promise(function (e) {
                      return window.setTimeout(e, l[i]);
                    })),
                  (u = await o("WAWebBackendApi").frontendSendAndReceive(
                    "voipAcquireMediaStream",
                    {
                      type: "microphone",
                      selectedDeviceId: n,
                      params: babelHelpers.extends({}, r, {
                        sampleRate: e.sampleRate,
                      }),
                      targetWindow: a,
                      suppressErrorPopup: !0,
                    },
                  )),
                  u != null)
                )
                  return 1;
              },
              d = 0;
            d < i && !(await c(d));
            d++
          );
          return (
            s > 0 &&
              o("WALogger").LOG(
                he ||
                  (he = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:switchDevice] completed after ",
                    " retries with delays: ",
                    "ms",
                  ])),
                s,
                l.slice(1, s + 1),
              ),
            u
          );
        }),
        (t.$27 = async function (t, n, a) {
          var e = this.implementation,
            i = this.audioBuffer;
          if (e == null || i == null)
            throw r("err")(
              "voip: [AV:switchDevice] missing capture implementation or audio buffer",
            );
          await e.startAudioCapture({
            audioContext: t,
            mediaStreamSource: n,
            sampleRate: a.sampleRate,
            channels: a.channels,
            framesPerChunk: a.framesPerChunk,
            audioBuffer: i,
            isStartCancelled: o("WAWebBoolFunc").returnFalse,
            onInputLevel: this.$5(),
          });
        }),
        (t.$28 = function (t) {
          if (t != null)
            try {
              (t.disconnect(),
                o("WALogger").LOG(
                  ye ||
                    (ye = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [AV:switchDevice] disconnected media stream source",
                    ])),
                ));
            } catch (e) {
              o("WALogger").WARN(
                Ce ||
                  (Ce = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:switchDevice] media stream source disconnect failed: ",
                    "",
                  ])),
                e,
              );
            }
        }),
        (t.$29 = function (t) {
          if (t != null) {
            var e;
            try {
              e = t.getTracks();
            } catch (e) {
              o("WALogger").WARN(
                be ||
                  (be = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:switchDevice] audio stream getTracks failed: ",
                    "",
                  ])),
                e,
              );
              return;
            }
            (e.forEach(function (e) {
              try {
                e.stop();
              } catch (e) {
                o("WALogger").WARN(
                  ve ||
                    (ve = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [AV:switchDevice] audio track stop failed: ",
                      "",
                    ])),
                  e,
                );
              }
            }),
              o("WALogger").LOG(
                Se ||
                  (Se = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:switchDevice] attempted to stop ",
                    " audio tracks",
                  ])),
                e.length,
              ));
          }
        }),
        (t.$30 = function (t, n) {
          if (!(t == null || t.state === "closed"))
            try {
              (t.close().catch(function (e) {
                o("WALogger").LOG(
                  Re ||
                    (Re = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [AV:switchDevice] ",
                      " AudioContext close failed: ",
                      "",
                    ])),
                  n,
                  String(e),
                );
              }),
                o("WALogger").LOG(
                  Le ||
                    (Le = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [AV:switchDevice] initiated ",
                      " AudioContext close for context recreation",
                    ])),
                  n,
                ));
            } catch (e) {
              o("WALogger").WARN(
                Ee ||
                  (Ee = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:switchDevice] ",
                    " AudioContext close threw: ",
                    "",
                  ])),
                n,
                e,
              );
            }
        }),
        (t.$23 = function (t, n, r) {
          this.$31({
            audioContext: t,
            audioStream: r,
            logContext: "replacement",
            mediaStreamSource: n,
          });
        }),
        (t.$32 = function (t, n) {
          return (
            this.$23(t.audioContext, t.mediaStreamSource, t.audioStream),
            n && this.$7(),
            !1
          );
        }),
        (t.$31 = function (t) {
          var e = t.audioContext,
            n = t.audioStream,
            r = t.logContext,
            a = t.mediaStreamSource;
          (this.$28(a),
            this.$29(n),
            n != null &&
              (tt(n)
                ? o("WAWebVoipMicStreamBackstop").trackMicStream(n)
                : o("WAWebVoipMicStreamBackstop").untrackMicStream(n)),
            this.$30(e, r));
        }),
        (t.$33 = function () {
          return {
            audioContext: this.audioContext,
            mediaStreamSource: this.mediaStreamSource,
            audioStream: this.audioStream,
          };
        }),
        (t.$34 = function (t) {
          (this.audioContext === t.audioContext && (this.audioContext = null),
            this.mediaStreamSource === t.mediaStreamSource &&
              (this.mediaStreamSource = null),
            this.audioStream === t.audioStream && (this.audioStream = null));
        }),
        (t.$35 = function (t, n) {
          return this.audioCaptureInitState === Ye.Ready &&
            n === this.captureGeneration
            ? !0
            : (o("WALogger").WARN(
                ke ||
                  (ke = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:switchDevice] capture state changed during ",
                    ", aborting context recreation. State = ",
                    "",
                  ])),
                t,
                this.audioCaptureInitState,
              ),
              !1);
        }),
        (t.$36 = function () {
          return this.implementation != null && this.audioBuffer != null
            ? !0
            : (o("WALogger")
                .ERROR(
                  Ie ||
                    (Ie = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [AV:switchDevice] missing capture implementation or audio buffer",
                    ])),
                )
                .sendLogs(
                  "voip: switchDevice missing capture implementation or audio buffer",
                ),
              !1);
        }),
        (t.$37 = async function () {
          var e = this.implementation;
          e != null &&
            (await e.stopAudioCapture(),
            o("WALogger").LOG(
              Te ||
                (Te = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [AV:switchDevice] stopped audio capture implementation",
                ])),
            ));
        }),
        (t.$38 = async function (t) {
          var e = this.$33();
          return (
            this.$9(!1),
            await this.$37(),
            this.$18(),
            this.$31({
              audioContext: e.audioContext,
              audioStream: e.audioStream,
              logContext: "old",
              mediaStreamSource: e.mediaStreamSource,
            }),
            this.$34(e),
            await new Promise(function (e) {
              return window.setTimeout(e, 200);
            }),
            t("current capture release")
          );
        }),
        (t.$39 = async function () {
          var e = this.implementation;
          if (e != null)
            try {
              await e.stopAudioCapture();
            } catch (e) {
              o("WALogger").WARN(
                De ||
                  (De = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:switchDevice] stop capture after context recreation abort failed: ",
                    "",
                  ])),
                e,
              );
            }
        }),
        (t.$40 = async function (t, n, r, a, i) {
          if (n == null || r == null) {
            (o("WALogger").WARN(
              xe ||
                (xe = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [AV:switchDevice] cannot rollback context recreation; previous capture graph is missing",
                ])),
            ),
              this.$7());
            return;
          }
          try {
            if (
              (Je(n), await this.$27(n, r, t), i !== this.captureGeneration)
            ) {
              (o("WALogger").LOG(
                $e ||
                  ($e = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:switchDevice] capture torn down during rollback; leaving the restored graph to cleanup",
                  ])),
              ),
                await this.$39());
              return;
            }
            ((this.audioContext = n),
              (this.mediaStreamSource = r),
              a != null
                ? (this.$15(a), this.$8(n, a, "rollback"))
                : this.$3() &&
                  (o("WALogger").WARN(
                    Pe ||
                      (Pe = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [AV:switchDevice] rolled back without a stream to observe",
                      ])),
                  ),
                  o(
                    "WAWebVoipMicrophoneInputState",
                  ).dispatchMicrophoneInputEvent({
                    type: "capture-started",
                    reason: "rollback",
                  })),
              o("WALogger").LOG(
                Ne ||
                  (Ne = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:switchDevice] rolled back to previous capture graph after context recreation failure",
                  ])),
              ));
          } catch (e) {
            (o("WALogger")
              .ERROR(
                Me ||
                  (Me = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:switchDevice] rollback to previous capture graph failed: ",
                    "",
                  ])),
                e,
              )
              .sendLogs(
                "voip: switchDevice context recreation rollback failed",
              ),
              this.$7());
          }
        }),
        (t.$22 = async function (t, n, r, a, i) {
          var e = this;
          o("WALogger").LOG(
            we ||
              (we = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [AV:switchDevice] Starting context recreation for device: ",
                "",
              ])),
            t.slice(0, 8),
          );
          var l = this.captureParams;
          if (!l)
            return (
              o("WALogger").ERROR(
                Ae ||
                  (Ae = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:switchDevice] capture parameters are null",
                  ])),
              ),
              !1
            );
          if (Ze(n))
            return (
              o("WALogger").LOG(
                Fe ||
                  (Fe = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:switchDevice] target window already closed, skipping switch",
                  ])),
              ),
              !1
            );
          var s = null,
            u = null,
            c = null,
            d = null,
            m = null,
            p = null,
            _ = !1,
            f = !1,
            g = !1,
            h = this.captureGeneration,
            y = function (n) {
              return e.$35(n, h);
            },
            C = function () {
              return e.$32(
                { audioContext: s, mediaStreamSource: c, audioStream: u },
                g,
              );
            };
          try {
            if (
              ((s = this.$25(n)),
              !this.$36() || (!r && ((g = !0), !(await this.$38(y)))))
            )
              return C();
            if (
              ((u = await this.$26({
                audioContext: s,
                deviceId: t,
                params: l,
                targetWindow: n,
              })),
              !u)
            )
              return (
                r
                  ? o("WALogger")
                      .ERROR(
                        Oe ||
                          (Oe = babelHelpers.taggedTemplateLiteralLoose([
                            "voip: [AV:switchDevice] failed to acquire new audio stream",
                          ])),
                      )
                      .sendLogs(
                        "voip: switchDevice context recreation stream acquisition failed",
                      )
                  : o("WALogger")
                      .ERROR(
                        Be ||
                          (Be = babelHelpers.taggedTemplateLiteralLoose([
                            "voip: [AV:switchDevice] failed to reacquire main-window audio stream after releasing popout capture",
                          ])),
                      )
                      .sendLogs(
                        "voip: switchDevice main reacquisition failed after popout release",
                      ),
                C()
              );
            if (
              (o("WALogger").LOG(
                We ||
                  (We = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:switchDevice] acquired new audio stream before stopping current capture",
                  ])),
              ),
              !y("stream acquisition") ||
                ((c = s.createMediaStreamSource(u)),
                (d = this.audioContext),
                (m = this.mediaStreamSource),
                (p = this.audioStream),
                r && (this.$9(!1), (g = !0), await this.$37(), (_ = !0)),
                !y("capture stop")))
            )
              return C();
            if (
              (Je(s),
              await this.$27(s, c, l),
              o("WALogger").LOG(
                qe ||
                  (qe = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:switchDevice] restarted audio capture implementation",
                  ])),
              ),
              !y("replacement capture start"))
            )
              return (await this.$39(), C());
            if (
              (this.$18(),
              (this.audioContext = s),
              (this.mediaStreamSource = c),
              this.$15(u),
              (f = !0),
              this.$8(s, u, a),
              o("WALogger").LOG(
                Ue ||
                  (Ue = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:switchDevice] created new media stream source from new stream",
                  ])),
              ),
              r)
            )
              try {
                this.$31({
                  audioContext: d,
                  audioStream: p,
                  logContext: "old",
                  mediaStreamSource: m,
                });
              } catch (e) {
                o("WALogger").WARN(
                  Ve ||
                    (Ve = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [AV:switchDevice] old capture graph cleanup failed after replacement commit: ",
                      "",
                    ])),
                  e,
                );
              }
            try {
              (i !== !0 &&
                o("WAWebUserPrefsVoip").setSelectedAudioInputDevice(t),
                o("WAWebAudioDeviceEvents").AudioDeviceEvents.trigger(
                  "deviceSelectionChanged",
                  t,
                ));
            } catch (e) {
              o("WALogger").WARN(
                He ||
                  (He = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:switchDevice] device selection update failed after context recreation: ",
                    "",
                  ])),
                e,
              );
            }
            return (
              o("WALogger").LOG(
                Ge ||
                  (Ge = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:switchDevice] Successfully switched device with context recreation: ",
                    "",
                  ])),
                t.slice(0, 8),
              ),
              !0
            );
          } catch (e) {
            if (
              (o("WALogger")
                .ERROR(
                  ze ||
                    (ze = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [AV:switchDevice] Context recreation failed: ",
                      "",
                    ])),
                  e,
                )
                .sendLogs("voip: switchDevice context recreation failed"),
              f)
            )
              try {
                await this.cleanup();
              } catch (e) {
                o("WALogger")
                  .ERROR(
                    je ||
                      (je = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [AV:switchDevice] cleanup after context recreation failure also failed: ",
                        "",
                      ])),
                    e,
                  )
                  .sendLogs(
                    "voip: switchDevice context recreation cleanup failed",
                  );
              }
            else _ ? (this.$23(s, c, u), await this.$40(l, d, m, p, h)) : C();
            return !1;
          }
        }),
        (t.consumeAudioCaptureMetrics = function () {
          var e, t;
          return (e =
            (t = this.implementation) == null || t.consumeCaptureMetrics == null
              ? void 0
              : t.consumeCaptureMetrics()) != null
            ? e
            : null;
        }),
        (e.processCapturedAudioChunks = function (t, n, a, i, l, s) {
          var e = a * i;
          if (e === 0)
            throw r("err")(
              "voip: [AV:" +
                s +
                "] Invalid audio configuration: " +
                ("wasmExpectedSamples cannot be 0 (framesPerChunk=" +
                  a +
                  ", channels=" +
                  i +
                  ")"),
            );
          for (
            var u = t.getDataLength(), c = 0, d = Math.ceil(l / e) + 1;
            u >= e && c < d;
          ) {
            var m = t.read(e);
            if (m.length === e)
              (o("WAWebAudioUtility").sendAudioToWasm(n, m),
                c++,
                (u = t.getDataLength()));
            else break;
          }
          return (
            c > 2 &&
              o("WALogger").WARN(
                Ke ||
                  (Ke = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:",
                    "] processed ",
                    " chunks, remaining buffer: ",
                    "",
                  ])),
                s,
                c,
                u,
              ),
            c
          );
        }),
        e
      );
    })();
    ((l.scheduleCallEndMicRelease = o(
      "WAWebVoipMicStreamBackstop",
    ).scheduleCallEndMicRelease),
      (l.WAWebVoipAudioCaptureBase = ot));
  },
  98,
);
