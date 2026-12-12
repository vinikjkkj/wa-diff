__d(
  "WAWebVoipVideoEncoderType",
  [
    "$InternalEnum",
    "WAWebVoipVideoCodecFallback",
    "WAWebVoipWebCodecsEncoderState",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = n("$InternalEnum")({
      WEBCODECS_H264: "webcodecs_h264",
      WEBCODECS_AV1: "webcodecs_av1",
      OPENH264: "openh264",
    });
    function s() {
      return (function (t) {
        if (t === "webcodecs")
          return o(
            "WAWebVoipWebCodecsEncoderState",
          ).didWebCodecsAv1RunThisCall()
            ? e.WEBCODECS_AV1
            : e.WEBCODECS_H264;
        if (t === "openh264") return e.OPENH264;
        if (t === "none") return null;
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            t,
        );
      })(o("WAWebVoipVideoCodecFallback").getCameraEncoderOfCall());
    }
    ((l.VideoEncoderType = e), (l.getActiveVideoEncoderType = s));
  },
  98,
);
