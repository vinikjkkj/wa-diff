__d(
  "WAWebVoipCallScreeningCaller",
  [
    "WALogger",
    "WAWebABProps",
    "WAWebBackendApi",
    "WAWebCallScreeningJourneyLogger",
    "WAWebVoipCallStateUtils",
    "WAWebVoipSignalingEnums",
    "WAWebVoipStackInterface",
    "WAWebVoipWaCallEnums",
    "getErrorSafe",
    "nullthrows",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _ = 70002,
      f = 70020,
      g = 90,
      h = 30;
    async function y(t) {
      if (t.type !== "web") return g;
      try {
        var n = parseInt(
          await t.getVoipParam("options.screening_duration_ms"),
          10,
        );
        if (!isNaN(n) && n > 0) return Math.ceil(n / 1e3) + h;
      } catch (t) {
        o("WALogger").WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "voip: reading screening_duration_ms failed, using default: ",
              "",
            ])),
          String(t),
        );
      }
      return g;
    }
    async function C(e) {
      var t = e.callId,
        n = e.callState,
        r = e.isAutoScreened,
        a = e.isCaller,
        i = e.previousCallState,
        l = e.voipStackInterface;
      if (
        !(
          l.type !== "web" ||
          n !== o("WAWebVoipWaCallEnums").CallState.Screening ||
          i === o("WAWebVoipWaCallEnums").CallState.Screening ||
          !a
        )
      ) {
        (o(
          "WAWebCallScreeningJourneyLogger",
        ).CallScreeningJourneyLogger.onCallerScreeningStarted(t, r),
          await b());
        var d = await l.screeningPromptFinished();
        d === 0 || d === _
          ? o("WALogger").LOG(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: caller screening recording started, status: ",
                  "",
                ])),
              d,
            )
          : d === f
            ? o("WALogger").LOG(
                u ||
                  (u = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: caller screening recording not needed, the call moved on",
                  ])),
              )
            : o("WALogger").WARN(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "voip: screeningPromptFinished did not start recording, status: ",
                    "",
                  ])),
                d,
              );
      }
    }
    async function b() {
      if (
        o("WAWebABProps").getABPropConfigValue("screening_audio_hint_enabled")
      ) {
        var e = await o("WAWebBackendApi")
          .frontendSendAndReceive("playScreeningPrompt", {})
          .catch(function (e) {
            return (
              o("WALogger")
                .WARN(
                  d ||
                    (d = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: screening prompt failed",
                    ])),
                )
                .catching(r("getErrorSafe")(e))
                .sendLogs("voip-screening-prompt-failed"),
              !1
            );
          });
        e ||
          o("WALogger").LOG(
            m ||
              (m = babelHelpers.taggedTemplateLiteralLoose([
                "voip: screening prompt did not play in full, recording without it",
              ])),
          );
      }
    }
    function v(e) {
      var t = e.callState,
        n = e.previousCallState,
        r = e.voipStackInterface;
      n === o("WAWebVoipWaCallEnums").CallState.Screening &&
        t !== o("WAWebVoipWaCallEnums").CallState.Screening &&
        (o("WAWebBackendApi").frontendFireAndForget("stopScreeningPrompt", {}),
        r.type === "web" &&
          o(
            "WAWebCallScreeningJourneyLogger",
          ).CallScreeningJourneyLogger.onScreeningLeft(
            o("WAWebVoipCallStateUtils").isCallTerminal(t),
          ));
    }
    async function S() {
      var e = r("nullthrows")(
        await o("WAWebVoipStackInterface").getVoipStackInterface(),
      );
      (o("WALogger").LOG(
        p ||
          (p = babelHelpers.taggedTemplateLiteralLoose([
            "voip: screening duration expired, ending call",
          ])),
      ),
        o(
          "WAWebCallScreeningJourneyLogger",
        ).CallScreeningJourneyLogger.onSelfTimeout(),
        await e.endCall(
          o("WAWebVoipSignalingEnums").EndCallReason.Timeout,
          !0,
        ));
    }
    ((l.getScreeningTimeoutSec = y),
      (l.maybeStartCallerScreeningRecording = C),
      (l.maybeStopScreeningPrompt = v),
      (l.handleScreeningTimeout = S));
  },
  98,
);
