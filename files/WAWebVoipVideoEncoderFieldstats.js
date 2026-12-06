__d(
  "WAWebVoipVideoEncoderFieldstats",
  [
    "WALogger",
    "WAWebVoipVideoEncoderType",
    "WAWebVoipWebCodecsEncoderCallStats",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = new WeakMap();
    function c(e) {
      var t = u.get(e);
      return (
        t == null &&
          ((t = o(
            "WAWebVoipWebCodecsEncoderCallStats",
          ).consumeWebCodecsEncoderCallStats()),
          u.set(e, t)),
        t
      );
    }
    function d(t, n, r) {
      var a = r ? c(n) : null;
      a != null &&
        ((t.videoWebcodecsEncFatalErrorNum = a.videoWebcodecsEncFatalErrorNum),
        (t.videoWebcodecsEncFatalErrorNumSs =
          a.videoWebcodecsEncFatalErrorNumSs),
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [WebCodecs] video_webcodecs_enc_fatal_error_num=",
              " video_webcodecs_enc_fatal_error_num_ss=",
              "",
            ])),
          a.videoWebcodecsEncFatalErrorNum,
          a.videoWebcodecsEncFatalErrorNumSs,
        ));
      var i =
        (a == null ? void 0 : a.cameraEncodedByOpenH264) === !0
          ? o("WAWebVoipVideoEncoderType").VideoEncoderType.OPENH264
          : o("WAWebVoipVideoEncoderType").getActiveVideoEncoderType();
      i != null &&
        ((t.webVideoEncoderType = i),
        o("WALogger").LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [VideoEncoder] web_video_encoder_type=",
              "",
            ])),
          i,
        ));
    }
    ((l.snapshotVideoEncoderCallStats = c), (l.stampVideoEncoderFields = d));
  },
  98,
);
