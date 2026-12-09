__d(
  "WAWebVoipVideoEncoderType",
  ["$InternalEnum", "WAWebVoipWebCodecsEncoderState"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = n("$InternalEnum")({
      WEBCODECS_H264: "webcodecs_h264",
      WEBCODECS_AV1: "webcodecs_av1",
      OPENH264: "openh264",
    });
    function s() {
      var e =
          o("WAWebVoipWebCodecsEncoderState").getAllWebCodecsEncodeParams()
            .size > 0,
        t = o("WAWebVoipWebCodecsEncoderState").isWebCodecsEncoderEnabled();
      return e || t ? u() : null;
    }
    function u() {
      return o("WAWebVoipWebCodecsEncoderState").didWebCodecsAv1RunThisCall()
        ? e.WEBCODECS_AV1
        : e.WEBCODECS_H264;
    }
    ((l.VideoEncoderType = e), (l.getActiveVideoEncoderType = s));
  },
  98,
);
