__d(
  "WAWebVoipPlaybackOutputStart",
  [
    "WALogger",
    "WAWebAudioDeviceManager",
    "WAWebODS",
    "WAWebVoipOutputDeviceListWaitGating",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    async function s(t, n) {
      var a = o(
          "WAWebVoipOutputDeviceListWaitGating",
        ).isOutputDeviceListWaitLimited(),
        i =
          o("WAWebAudioDeviceManager").getCurrentSelectedAudioOutputDevice() !=
          null,
        l = o("WAWebAudioDeviceManager").applyPreferredAudioOutputSink(t, n);
      if (!a || i) {
        await l;
        return;
      }
      (r("WAWebODS").incr("web.call.audio.playback.started_before_output"),
        l.catch(function (t) {
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [",
                  "] applying the output device after playback started failed",
                ])),
              n,
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("voip-playback-output-apply-after-start-failed");
        }));
    }
    l.applyOutputDeviceAtPlaybackStart = s;
  },
  98,
);
