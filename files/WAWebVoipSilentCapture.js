__d(
  "WAWebVoipSilentCapture",
  [
    "WALogger",
    "WAWebAudioDeviceManager",
    "WAWebMediaPermissionsUtils",
    "WAWebNoop",
    "WAWebUA",
    "WAWebVoipCallAudioUnlock",
    "WAWebVoipMicrophoneLevelAccumulator",
    "WAWebVoipSharedCallAudioContext",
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
      g = 7629627368999298e-20,
      h = new Set(["default", "communications"]),
      y = 2,
      C = new WeakMap(),
      b = new WeakMap(),
      v = null,
      S = new WeakMap();
    async function R() {
      var e = await Promise.all([
          o("WAWebMediaPermissionsUtils").queryMediaPermissionStateStrict(
            "microphone",
          ),
          o("WAWebAudioDeviceManager").selectAudioDevice(),
        ]),
        t = e[0],
        n = e[1];
      return { missingReason: F() ? "hand-off" : k(t, n), selectedDeviceId: n };
    }
    function L(e) {
      var t = function () {
        document.visibilityState === "visible" && e();
      };
      return (
        window.addEventListener("focus", e),
        document.addEventListener("visibilitychange", t),
        function () {
          (window.removeEventListener("focus", e),
            document.removeEventListener("visibilitychange", t));
        }
      );
    }
    function E(e) {
      e.then(function (e) {
        e == null ||
          e.getTracks().forEach(function (e) {
            e.stop();
          });
      });
    }
    function k(e, t) {
      return e === "denied" || e === "prompt"
        ? e
        : t == null
          ? "no-device"
          : null;
    }
    function I(t) {
      var n, r;
      if (o("WAWebUA").UA.isFirefox) {
        var a = new AudioContext({ latencyHint: "interactive" });
        return (
          o("WALogger").LOG(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                `voip: [AV:initCaptureDriver] Firefox detected; system sample rate:
      `,
                "Hz, VoIP expects ",
                "Hz",
              ])),
            a.sampleRate,
            t.sampleRate,
          ),
          a
        );
      }
      return (n =
        (r = o("WAWebVoipSharedCallAudioContext").acquireSharedCallAudioContext(
          "capture",
          t.sampleRate,
        )) != null
          ? r
          : o("WAWebVoipCallAudioUnlock").takeUnlockedAudioContext(
              "capture",
              t.sampleRate,
            )) != null
        ? n
        : new AudioContext({
            sampleRate: t.sampleRate,
            latencyHint: "interactive",
          });
    }
    function T(e, t) {
      var n = I(e);
      try {
        var a = D(n, t);
        return { audioContext: n, silentSource: a };
      } catch (e) {
        throw (
          o("WAWebVoipSharedCallAudioContext").releaseSharedCallAudioContext(
            "capture",
            n,
          ) || n.close().catch(r("WAWebNoop")),
          e
        );
      }
    }
    function D(e, t) {
      var n = e.createConstantSource();
      return (
        (n.offset.value = g),
        n.start(),
        t != null &&
          (b.set(n, t),
          C.set(
            n,
            o("WAWebMediaPermissionsUtils").watchMediaPermissionState(
              "microphone",
              function (e) {
                e === "granted" &&
                  (o("WALogger").LOG(
                    s ||
                      (s = babelHelpers.taggedTemplateLiteralLoose([
                        "voip: [AV] microphone allowed while capturing silence",
                      ])),
                  ),
                  t());
              },
            ),
          )),
        n
      );
    }
    function x(e) {
      var t;
      ((t = C.get(e)) == null || t(), C.delete(e));
      try {
        (e.disconnect(),
          e.stop(),
          o("WALogger").LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [AV] stopped capturing silence",
              ])),
          ));
      } catch (e) {
        o("WALogger")
          .WARN(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [AV] stopping the silent capture source failed",
              ])),
          )
          .catching(r("getErrorSafe")(e));
      }
    }
    function $(e) {
      if (e != null) {
        var t;
        (t = b.get(e)) == null || t();
      }
    }
    function P(e, t) {
      S.set(e, t);
    }
    function N(e, t) {
      var n = e.audioStream,
        r = n != null && !h.has(t) && S.get(n) === t && e.hasLiveAudioTrack();
      return (
        r &&
          o("WALogger").LOG(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [AV] already live on the granted microphone ",
                ", not switching",
              ])),
            t.slice(0, 8),
          ),
        r
      );
    }
    function M(e, t) {
      var n = { handOff: e, isCallCurrent: t };
      v = n;
      var r = function () {
        v === n && (v = null);
      };
      e.then(r, r);
    }
    async function w(e) {
      if (e != null) return !0;
      if (F())
        return (
          o("WALogger").LOG(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [AV:switchDevice] skipped while capturing silence, a granted microphone is being handed over",
              ])),
          ),
          !1
        );
      var t = await o(
        "WAWebMediaPermissionsUtils",
      ).queryMediaPermissionStateStrict("microphone");
      return t === "denied" || t === "prompt"
        ? (o("WALogger").LOG(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [AV:switchDevice] skipped while capturing silence, microphone permission ",
                "",
              ])),
            t,
          ),
          !1)
        : !0;
    }
    var A = (function () {
      function e(e) {
        ((this.$2 = null), (this.$1 = e));
      }
      var t = e.prototype;
      return (
        (t.watchStream = function (t) {
          (t || this.$2 != null) && (this.$2 = 0);
        }),
        (t.stop = function () {
          this.$2 = null;
        }),
        (t.countLevel = function (t) {
          var e = this.$2;
          if (e != null) {
            var n =
              t > o("WAWebVoipMicrophoneLevelAccumulator").SILENCE_RMS_DBFS
                ? e + 1
                : 0;
            if (n < y) {
              this.$2 = n;
              return;
            }
            ((this.$2 = null),
              o("WALogger").LOG(
                _ ||
                  (_ = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV] microphone delivering audio after silence",
                  ])),
              ));
            try {
              var a;
              (a = this.$1) == null || a.call(this);
            } catch (e) {
              o("WALogger")
                .ERROR(
                  f ||
                    (f = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [AV] handling microphone audio after silence failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("voip-mic-audio-after-silence-failed");
            }
          }
        }),
        e
      );
    })();
    function F() {
      var e;
      return ((e = v) == null ? void 0 : e.isCallCurrent()) === !0;
    }
    ((l.findMicrophone = R),
      (l.watchForWindowReturn = L),
      (l.releaseWhenOpened = E),
      (l.getMissingMicrophoneReason = k),
      (l.createCaptureAudioContext = I),
      (l.createSilentCaptureGraph = T),
      (l.createSilentSource = D),
      (l.stopSilentSource = x),
      (l.retrySwitchFromSilence = $),
      (l.markGrantedMicrophoneStream = P),
      (l.isLiveOnGrantedMicrophone = N),
      (l.holdSilenceSwitchesUntil = M),
      (l.isMicrophoneSwitchAllowedWhileSilent = w),
      (l.AudioAfterSilenceWatch = A));
  },
  98,
);
