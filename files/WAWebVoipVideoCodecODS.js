__d(
  "WAWebVoipVideoCodecODS",
  ["WAWebODS"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      e: {
        if (e === "dec") {
          u(t);
          break e;
        }
        if (e === "enc_cam") {
          c(t);
          break e;
        }
        if (e === "enc_ss") {
          d(t);
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    function s(e) {
      e: {
        if (e === "decoder") {
          r("WAWebODS").incr(
            "web.call.video_codec.fallback.decoder.switch_failed",
          );
          break e;
        }
        if (e === "encoder") {
          r("WAWebODS").incr(
            "web.call.video_codec.fallback.encoder.switch_failed",
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    function u(e) {
      e: {
        if (e === !0) {
          r("WAWebODS").incr("web.call.webcodecs_capability.cache.dec.ok");
          break e;
        }
        if (e === !1) {
          r("WAWebODS").incr("web.call.webcodecs_capability.cache.dec.not_ok");
          break e;
        }
        if (e == null) {
          r("WAWebODS").incr("web.call.webcodecs_capability.cache.dec.miss");
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    function c(e) {
      e: {
        if (e === !0) {
          r("WAWebODS").incr("web.call.webcodecs_capability.cache.enc_cam.ok");
          break e;
        }
        if (e === !1) {
          r("WAWebODS").incr(
            "web.call.webcodecs_capability.cache.enc_cam.not_ok",
          );
          break e;
        }
        if (e == null) {
          r("WAWebODS").incr(
            "web.call.webcodecs_capability.cache.enc_cam.miss",
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    function d(e) {
      e: {
        if (e === !0) {
          r("WAWebODS").incr("web.call.webcodecs_capability.cache.enc_ss.ok");
          break e;
        }
        if (e === !1) {
          r("WAWebODS").incr(
            "web.call.webcodecs_capability.cache.enc_ss.not_ok",
          );
          break e;
        }
        if (e == null) {
          r("WAWebODS").incr("web.call.webcodecs_capability.cache.enc_ss.miss");
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    ((l.logWebCodecsCapabilityCacheLookup = e),
      (l.logVideoCodecSwitchFailed = s));
  },
  98,
);
