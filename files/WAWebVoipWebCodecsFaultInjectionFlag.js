__d(
  "WAWebVoipWebCodecsFaultInjectionFlag",
  ["WAWebVoipWebCodecsFaultInjection", "gkx"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "voip_webcodecs_fault";
    function s() {
      return r("gkx")("26258") !== !1
        ? o("WAWebVoipWebCodecsFaultInjection").NO_WEBCODECS_FAULTS
        : o("WAWebVoipWebCodecsFaultInjection").parseWebCodecsFaults(
            new URLSearchParams(window.location.search).get(e),
          );
    }
    function u() {
      var e = s(),
        t = e.cameraEncoder,
        n = e.decoder,
        r = e.screenShareEncoder;
      return t != null || r != null || n != null;
    }
    function c(e) {
      return o("WAWebVoipWebCodecsFaultInjection").withVideoDecoderFault(
        e,
        s().decoder,
      );
    }
    ((l.readWebCodecsFaults = s),
      (l.hasWebCodecsFaults = u),
      (l.withUrlVideoDecoderFault = c));
  },
  98,
);
