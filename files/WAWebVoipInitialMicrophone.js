__d(
  "WAWebVoipInitialMicrophone",
  [
    "WALogger",
    "WAPromiseTimeout",
    "WAWebAudioDeviceSelectedState",
    "WAWebBackendApi",
    "WAWebNullFunc",
    "WAWebODS",
    "WAWebVoipAlwaysRunningAudioGating",
    "WAWebVoipDeviceAccessRecoveryGating",
    "WAWebVoipHeldCallMicrophone",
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
      d = 1e3;
    async function m(t) {
      var n = o("WAWebVoipHeldCallMicrophone").takeHeldCallMicrophone(t);
      if (n != null) {
        var a;
        return (
          o("WAWebAudioDeviceSelectedState").updateCurrentSelectedDeviceId(
            (a = n.getAudioTracks()[0]) == null
              ? void 0
              : a.getSettings().deviceId,
          ),
          { type: "stream", stream: n }
        );
      }
      if (o("WAWebVoipAlwaysRunningAudioGating").isAlwaysRunningAudioEnabled())
        return p(t);
      var i = await o("WAWebVoipSilentCapture").findMicrophone(),
        l = i.missingReason,
        u = i.selectedDeviceId;
      if (
        l != null &&
        o("WAWebVoipDeviceAccessRecoveryGating").isDeviceAccessRecoveryEnabled()
      )
        return { type: "silence", reason: l };
      if (u == null)
        return {
          type: "error",
          error: r("err")("voip: [AV] No audio device selected."),
        };
      if (
        (o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [AV:initCaptureDriver] selected device: ",
              "",
            ])),
          u,
        ),
        !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia)
      )
        return (
          o("WALogger")
            .ERROR(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [AV:initCaptureDriver] getUserMedia not supported",
                ])),
            )
            .sendLogs("voip: getUserMedia not supported"),
          { type: "error", error: r("err")("getUserMedia not supported") }
        );
      var c = await o("WAWebBackendApi").frontendSendAndReceive(
        "voipAcquireMediaStream",
        { type: "microphone", selectedDeviceId: u, params: t },
      );
      if (c == null)
        throw r("err")("Failed to get media stream from getUserMedia");
      return { type: "stream", stream: c };
    }
    async function p(e) {
      var t = _(e),
        n = await o("WAPromiseTimeout")
          .promiseTimeout(t, d)
          .catch(o("WAWebNullFunc").returnNull);
      return n == null
        ? (r("WAWebODS").incr("web.call.audio.capture.silent_start.pending"),
          {
            type: "silence",
            reason: "pending",
            pendingStream: t.then(function (e) {
              return e.type === "stream" ? e.stream : null;
            }),
          })
        : (n.type === "silence" &&
            n.reason === "unavailable" &&
            r("WAWebODS").incr(
              "web.call.audio.capture.silent_start.unavailable",
            ),
          n);
    }
    async function _(e) {
      var t = null;
      try {
        var n = await o("WAWebVoipSilentCapture").findMicrophone();
        t = n.missingReason;
        var a = n.selectedDeviceId,
          i =
            t != null &&
            o(
              "WAWebVoipDeviceAccessRecoveryGating",
            ).isDeviceAccessRecoveryEnabled();
        if (i || a == null)
          return { type: "silence", reason: t != null ? t : "no-device" };
        o("WALogger").LOG(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [AV:initCaptureDriver] selected device: ",
              "",
            ])),
          a,
        );
        var l = await o("WAWebBackendApi").frontendSendAndReceive(
          "voipAcquireMediaStream",
          { type: "microphone", selectedDeviceId: a, params: e },
        );
        if (l != null) return { type: "stream", stream: l };
      } catch (e) {
        o("WALogger")
          .WARN(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [AV:initCaptureDriver] opening the microphone failed",
              ])),
          )
          .catching(r("getErrorSafe")(e))
          .sendLogs("voip-mic-open-failed");
      }
      return (f(t), { type: "silence", reason: t != null ? t : "unavailable" });
    }
    function f(e) {
      (e === "denied" || e === "prompt") &&
        r("WAWebODS").incr("web.call.audio.capture.mic_not_allowed");
    }
    l.openInitialMicrophone = m;
  },
  98,
);
