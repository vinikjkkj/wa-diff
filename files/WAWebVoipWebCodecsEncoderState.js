__d(
  "WAWebVoipWebCodecsEncoderState",
  ["WALogger", "WAWebVoipVideoFrameCtor"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d = "avc1.42001f",
      m = [
        { code: 31, maxFs: 3600, maxMbps: 108e3 },
        { code: 32, maxFs: 5120, maxMbps: 216e3 },
        { code: 40, maxFs: 8192, maxMbps: 245760 },
        { code: 42, maxFs: 8704, maxMbps: 522240 },
        { code: 50, maxFs: 22080, maxMbps: 589824 },
        { code: 51, maxFs: 36864, maxMbps: 983040 },
        { code: 52, maxFs: 36864, maxMbps: 2073600 },
      ];
    function p(e, t) {
      return Math.ceil(e / 16) * Math.ceil(t / 16);
    }
    function _(e) {
      return "avc1.4200" + e.toString(16).padStart(2, "0");
    }
    function f(e, t, n) {
      var r = p(e, t),
        o = r * Math.max(n, 1);
      for (var a of m) if (r <= a.maxFs && o <= a.maxMbps) return _(a.code);
      return _(m[m.length - 1].code);
    }
    var g = new Map(),
      h = !1,
      y = new Set();
    function C(e) {
      var t = e.streamId;
      g.set(t, e);
      for (var n of y)
        try {
          n(e);
        } catch (e) {}
    }
    function b() {
      return new Map(g);
    }
    function v() {
      return h;
    }
    function S(e) {
      (o("WALogger").LOG(
        s ||
          (s = babelHelpers.taggedTemplateLiteralLoose([
            "voip: [webcodec-encode] setEnabled: ",
            "",
          ])),
        e,
      ),
        (h = e));
    }
    function R(e) {
      return (
        y.add(e),
        function () {
          y.delete(e);
        }
      );
    }
    async function L(e, t) {
      if ((t === void 0 && (t = !1), typeof window.VideoEncoder != "function"))
        return "unsupported";
      if (I()) return P(window.VideoEncoder, e);
      try {
        var n = await window.VideoEncoder.isConfigSupported(
            babelHelpers.extends({ codec: d }, t ? k : E, {
              hardwareAcceleration: "prefer-hardware",
              latencyMode: "realtime",
              bitrateMode: "variable",
              avc: { format: "annexb" },
            }),
          ),
          r = n.supported;
        return typeof r == "boolean" && r ? "supported" : "unsupported";
      } catch (e) {
        return (
          o("WALogger").LOG(
            u ||
              (u = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [webcodec-encode] isConfigSupported check failed: ",
                "",
              ])),
            e,
          ),
          "threw"
        );
      }
    }
    var E = { width: 320, height: 240 },
      k = { width: 640, height: 480 };
    function I() {
      return /Firefox\//.test(navigator.userAgent);
    }
    function T() {
      return I() ? "no-preference" : "prefer-hardware";
    }
    var D = 1e3,
      x = 320,
      $ = 240;
    function P(e, t) {
      return new Promise(function (n) {
        var r = 0,
          a = !1,
          i = null,
          l = Date.now(),
          s = globalThis.setTimeout(function () {
            return u("timeout", "timed out");
          }, D);
        function u(e, r, u) {
          if (!a) {
            ((a = !0),
              globalThis.clearTimeout(s),
              i != null && i.state !== "closed" && i.close());
            var d = Date.now() - l;
            (o("WALogger").LOG(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [webcodec-encode] encode check: ",
                  " after ",
                  "ms",
                ])),
              r,
              d,
            ),
              t(e, d, u),
              n(e));
          }
        }
        try {
          if (
            ((i = new e({
              output: function () {
                r++;
              },
              error: function (t) {
                return u("unsupported", t.name, N(t));
              },
            })),
            i.configure({
              codec: d,
              width: x,
              height: $,
              bitrate: 3e5,
              framerate: 15,
              hardwareAcceleration: T(),
              bitrateMode: "variable",
              avc: { format: "annexb" },
            }),
            !M(i))
          ) {
            u("unsupported", "VideoFrame unavailable", "other");
            return;
          }
          i.flush().then(
            function () {
              return r > 0
                ? u("supported", "output produced")
                : u("unsupported", "no output", "no_output");
            },
            function (e) {
              return u("unsupported", String(e), N(e));
            },
          );
        } catch (e) {
          u("unsupported", String(e), N(e));
        }
      });
    }
    function N(e) {
      var t = e instanceof Error ? e.name : null;
      return t === "EncodingError"
        ? "encoding_error"
        : t === "NotSupportedError"
          ? "not_supported_error"
          : "other";
    }
    function M(e) {
      var t = r("WAWebVoipVideoFrameCtor")();
      if (t == null) return !1;
      var n = new t(new Uint8Array((x * $ * 3) / 2), {
        format: "I420",
        codedWidth: x,
        codedHeight: $,
        timestamp: 0,
      });
      try {
        e.encode(n, { keyFrame: !0 });
      } finally {
        n.close();
      }
      return !0;
    }
    function w() {
      (g.clear(), y.clear());
    }
    ((l.WEBCODECS_H264_CODEC = d),
      (l.getH264CodecString = f),
      (l.updateWebCodecsEncodeParams = C),
      (l.getAllWebCodecsEncodeParams = b),
      (l.isWebCodecsEncoderEnabled = v),
      (l.setWebCodecsEncoderEnabled = S),
      (l.subscribeToEncodeParamsChanges = R),
      (l.checkEncoderSupport = L),
      (l.isFirefoxUserAgent = I),
      (l.getInitialHardwareAcceleration = T),
      (l.resetWebCodecsEncoderState = w));
  },
  98,
);
