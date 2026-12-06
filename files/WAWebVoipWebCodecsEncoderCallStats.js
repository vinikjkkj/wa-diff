__d(
  "WAWebVoipWebCodecsEncoderCallStats",
  ["WAWebVoipVideoCodecFallback"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 0,
      s = 0;
    function u() {
      ((e = 0), (s = 0));
    }
    function c(t) {
      t ? s++ : e++;
    }
    function d() {
      var t = {
        cameraEncodedByOpenH264:
          o("WAWebVoipVideoCodecFallback").getCameraEncoderOfCall() ===
          "openh264",
        videoWebcodecsEncFatalErrorNum: e,
        videoWebcodecsEncFatalErrorNumSs: s,
      };
      return ((e = 0), (s = 0), t);
    }
    ((l.resetWebCodecsEncoderCallStatsForNewCall = u),
      (l.recordWebCodecsEncoderFatalError = c),
      (l.consumeWebCodecsEncoderCallStats = d));
  },
  98,
);
