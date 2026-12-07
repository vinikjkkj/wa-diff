__d(
  "WAWebVoipSoftwareVideoCodecRequest",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = 0,
      l = 1,
      s = -1;
    function u(e) {
      return e === "stall" || e === "QuotaExceededError";
    }
    function c(e, t) {
      var n = e.requestSoftwareVideoEncoder;
      return n == null ? s : n.call(e, t);
    }
    function d(e) {
      var t = e.requestSoftwareVideoDecoder;
      return t == null ? s : t.call(e);
    }
    function m(e, t) {
      e.setSoftwareVideoCodecPreference == null ||
        e.setSoftwareVideoCodecPreference(t);
    }
    ((i.SOFTWARE_VIDEO_SOURCE_CAMERA = e),
      (i.SOFTWARE_VIDEO_SOURCE_SCREEN_SHARE = l),
      (i.SOFTWARE_VIDEO_CODEC_UNAVAILABLE = s),
      (i.isSoftVideoCodecFailure = u),
      (i.requestSoftwareVideoEncoderOnWasm = c),
      (i.requestSoftwareVideoDecoderOnWasm = d),
      (i.setSoftwareVideoCodecPreferenceOnWasm = m));
  },
  66,
);
