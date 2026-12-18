__d(
  "WAWebVoipHeldCallMicrophone",
  [
    "WALogger",
    "WAWebODS",
    "WAWebVoipAlwaysRunningAudioGating",
    "WAWebVoipCallStateUtils",
    "WAWebVoipLocalCallStateStore",
    "WAWebVoipMicStreamBackstop",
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
      _ = 1e4,
      f = null;
    function g(e, t, n) {
      h({ isKeptForNextCapture: !1, isStillSelected: n, params: t, stream: e });
    }
    function h(t) {
      (v(),
        (f = t),
        o("WAWebVoipMicStreamBackstop").trackMicStream(t.stream),
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [AV:heldMicrophone] holding a microphone for call capture",
            ])),
        ));
    }
    function y(e) {
      var t = o(
        "WAWebVoipAlwaysRunningAudioGating",
      ).isAlwaysRunningAudioEnabled();
      if (
        !(
          !t ||
          o("WAWebVoipCallStateUtils").isCallTerminal(
            o("WAWebVoipLocalCallStateStore").getLocalCallState(),
          )
        )
      ) {
        var n = e.releaseLiveMicrophone();
        if (n != null) {
          r("WAWebODS").incr("web.call.audio.capture.mic_kept_for_restart");
          var a = {
            isKeptForNextCapture: !0,
            params: n.params,
            stream: n.stream,
          };
          (h(a),
            window.setTimeout(function () {
              f === a &&
                (o("WALogger").LOG(
                  s ||
                    (s = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: [AV:heldMicrophone] no capture started in time for the kept microphone",
                    ])),
                ),
                v());
            }, _));
        }
      }
    }
    function C() {
      var e;
      ((e = f) == null ? void 0 : e.isKeptForNextCapture) === !0 && v();
    }
    function b(e) {
      var t = f;
      return t == null
        ? null
        : ((f = null),
          (t.isStillSelected == null ? void 0 : t.isStillSelected()) === !1 ||
          !S(t.params, e) ||
          !R(t.stream)
            ? (o("WALogger").LOG(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:heldMicrophone] held microphone doesn't fit capture, releasing it",
                  ])),
              ),
              L(t.stream),
              null)
            : (o("WALogger").LOG(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: [AV:heldMicrophone] capture takes the held microphone",
                  ])),
              ),
              t.stream));
    }
    function v() {
      var e = f;
      e != null &&
        ((f = null),
        L(e.stream),
        o("WALogger").LOG(
          d ||
            (d = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [AV:heldMicrophone] released the held microphone",
            ])),
        ));
    }
    function S(e, t) {
      return (
        e.autoGainControl === t.autoGainControl &&
        e.bitsPerSample === t.bitsPerSample &&
        e.channels === t.channels &&
        e.sampleRate === t.sampleRate
      );
    }
    function R(e) {
      try {
        return e.getAudioTracks().some(function (e) {
          return e.readyState === "live";
        });
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [AV:heldMicrophone] failed to read the held microphone state",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          !1
        );
      }
    }
    function L(e) {
      try {
        (e.getTracks().forEach(function (e) {
          e.stop();
        }),
          o("WAWebVoipMicStreamBackstop").untrackMicStream(e));
      } catch (e) {
        o("WALogger")
          .WARN(
            p ||
              (p = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [AV:heldMicrophone] failed to stop the held microphone",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("voip-held-microphone-stop-failed");
      }
    }
    ((l.holdCallMicrophone = g),
      (l.keepMicrophoneForNextCapture = y),
      (l.releaseMicrophoneKeptForNextCapture = C),
      (l.takeHeldCallMicrophone = b),
      (l.releaseHeldCallMicrophone = v));
  },
  98,
);
