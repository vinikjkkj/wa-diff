__d(
  "WAWebVoipInitialMicrophone",
  [
    "WALogger",
    "WAWebBackendApi",
    "WAWebVoipDeviceAccessRecoveryGating",
    "WAWebVoipSilentCapture",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s;
    async function u(t) {
      var n = await o("WAWebVoipSilentCapture").findMicrophone(),
        a = n.missingReason,
        i = n.selectedDeviceId;
      if (
        a != null &&
        o("WAWebVoipDeviceAccessRecoveryGating").isDeviceAccessRecoveryEnabled()
      )
        return { type: "silence", reason: a };
      if (i == null)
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
          i,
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
      var l = await o("WAWebBackendApi").frontendSendAndReceive(
        "voipAcquireMediaStream",
        { type: "microphone", selectedDeviceId: i, params: t },
      );
      if (l == null)
        throw r("err")("Failed to get media stream from getUserMedia");
      return { type: "stream", stream: l };
    }
    l.openInitialMicrophone = u;
  },
  98,
);
