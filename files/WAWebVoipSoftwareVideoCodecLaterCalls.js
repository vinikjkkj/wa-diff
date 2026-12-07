__d(
  "WAWebVoipSoftwareVideoCodecLaterCalls",
  [
    "WAWebVoipSoftwareVideoCodecPreference",
    "WAWebVoipSoftwareVideoCodecStack",
    "WAWebVoipWebCodecsCapabilityCache",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        camera_encoder: "enc_cam",
        screen_share_encoder: "enc_ss",
        decoder: "dec",
      },
      s = new Map();
    function u(t, n) {
      var r = n.call,
        a = n.softFailure;
      if (!a)
        o("WAWebVoipWebCodecsCapabilityCache").recordWebCodecsCapability(
          e[t],
          !1,
        );
      else if (!d(t, r)) return;
      (o(
        "WAWebVoipSoftwareVideoCodecPreference",
      ).addSoftwareVideoCodecPipelines([t]),
        o(
          "WAWebVoipSoftwareVideoCodecStack",
        ).pushSoftwareVideoCodecPreference());
    }
    function c() {
      s.clear();
    }
    function d(e, t) {
      var n = s.get(e);
      return n == null ? (s.set(e, t), !1) : n !== t;
    }
    ((l.keepSoftwareVideoCodecForLaterCalls = u),
      (l.resetSoftVideoCodecFallbacksForTests = c));
  },
  98,
);
