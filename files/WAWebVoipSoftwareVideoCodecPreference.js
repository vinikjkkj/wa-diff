__d(
  "WAWebVoipSoftwareVideoCodecPreference",
  [
    "WAWebVoipDynamicVideoCodecGate",
    "WAWebVoipSoftwareVideoCodecRequest",
    "WAWebVoipWebCodecsEncoderState",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = { camera_encoder: 1, screen_share_encoder: 2, decoder: 4 },
      s = new Set();
    function u() {
      var t = 0;
      for (var n of s) t += e[n];
      return t;
    }
    function c(e) {
      for (var t of e) s.add(t);
    }
    function d(e) {
      return (
        o("WAWebVoipWebCodecsEncoderState").isWebCodecsEncoderEnabled() &&
        !(
          o("WAWebVoipDynamicVideoCodecGate").isDynamicVideoCodecEnabled() &&
          s.has(p(e))
        )
      );
    }
    function m() {
      return (
        o("WAWebVoipDynamicVideoCodecGate").isDynamicVideoCodecEnabled() &&
        s.has("decoder")
      );
    }
    function p(e) {
      return e ===
        o("WAWebVoipSoftwareVideoCodecRequest")
          .SOFTWARE_VIDEO_SOURCE_SCREEN_SHARE
        ? "screen_share_encoder"
        : "camera_encoder";
    }
    function _() {
      s.clear();
    }
    ((l.SOFTWARE_VIDEO_CODEC_PREFERENCE_BITS = e),
      (l.getSoftwareVideoCodecPreference = u),
      (l.addSoftwareVideoCodecPipelines = c),
      (l.isWebCodecsEncoderEnabledForSource = d),
      (l.prefersSoftwareVideoDecoder = m),
      (l.getEncoderPipeline = p),
      (l.resetSoftwareVideoCodecPreferenceForTests = _));
  },
  98,
);
