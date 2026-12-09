__d(
  "WAWebVoipWebCodecsEncoderState",
  ["WALogger", "WAWebVoipMediaEnums", "WAWebVoipVideoFrameCtor"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m = "avc1.42001f",
      p = [
        { code: 31, maxFs: 3600, maxMbps: 108e3 },
        { code: 32, maxFs: 5120, maxMbps: 216e3 },
        { code: 40, maxFs: 8192, maxMbps: 245760 },
        { code: 42, maxFs: 8704, maxMbps: 522240 },
        { code: 50, maxFs: 22080, maxMbps: 589824 },
        { code: 51, maxFs: 36864, maxMbps: 983040 },
        { code: 52, maxFs: 36864, maxMbps: 2073600 },
      ];
    function _(e, t) {
      return Math.ceil(e / 16) * Math.ceil(t / 16);
    }
    function f(e) {
      return "avc1.4200" + e.toString(16).padStart(2, "0");
    }
    function g(e, t, n) {
      var r = _(e, t),
        o = r * Math.max(n, 1);
      for (var a of p) if (r <= a.maxFs && o <= a.maxMbps) return f(a.code);
      return f(p[p.length - 1].code);
    }
    var h = [
      { seqLevelIdx: 0, maxPicSize: 147456, maxDisplayRate: 4423680 },
      { seqLevelIdx: 1, maxPicSize: 278784, maxDisplayRate: 8363520 },
      { seqLevelIdx: 4, maxPicSize: 665856, maxDisplayRate: 19975680 },
      { seqLevelIdx: 5, maxPicSize: 1065024, maxDisplayRate: 31950720 },
      { seqLevelIdx: 8, maxPicSize: 2359296, maxDisplayRate: 70778880 },
      { seqLevelIdx: 9, maxPicSize: 2359296, maxDisplayRate: 141557760 },
      { seqLevelIdx: 12, maxPicSize: 8912896, maxDisplayRate: 267386880 },
      { seqLevelIdx: 13, maxPicSize: 8912896, maxDisplayRate: 534773760 },
      { seqLevelIdx: 14, maxPicSize: 8912896, maxDisplayRate: 1069547520 },
    ];
    function y(e, t, n) {
      var r,
        o = e * t,
        a = o * Math.max(n, 1),
        i =
          (r = h.find(function (e) {
            var t = e.maxDisplayRate,
              n = e.maxPicSize;
            return o <= n && a <= t;
          })) != null
            ? r
            : h[h.length - 1];
      return "av01.0." + String(i.seqLevelIdx).padStart(2, "0") + "M.08";
    }
    var C = new Map(),
      b = new Set(),
      v = !1,
      S = new Set();
    function R(e) {
      var t = e.streamId;
      (C.set(t, e), b.add(e.codecFormat));
      for (var n of S)
        try {
          n(e);
        } catch (e) {}
    }
    function L() {
      return new Map(C);
    }
    function E() {
      return b.has(o("WAWebVoipMediaEnums").WAWebVoipVideoFormat.AV1);
    }
    function k() {
      return v;
    }
    function I(e) {
      (o("WALogger").LOG(
        s ||
          (s = babelHelpers.taggedTemplateLiteralLoose([
            "voip: [webcodec-encode] setEnabled: ",
            "",
          ])),
        e,
      ),
        (v = e));
    }
    function T(e) {
      return (
        S.add(e),
        function () {
          S.delete(e);
        }
      );
    }
    async function D(e, t) {
      if ((t === void 0 && (t = !1), typeof window.VideoEncoder != "function"))
        return "unsupported";
      if (P()) return F(window.VideoEncoder, e);
      try {
        var n = await window.VideoEncoder.isConfigSupported(
            babelHelpers.extends({ codec: m }, t ? $ : x, {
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
    var x = { width: 320, height: 240 },
      $ = { width: 640, height: 480 };
    function P() {
      return /Firefox\//.test(navigator.userAgent);
    }
    function N() {
      return P() ? "no-preference" : "prefer-hardware";
    }
    var M = 1e3,
      w = 320,
      A = 240;
    function F(e, t) {
      return new Promise(function (n) {
        var r = 0,
          a = !1,
          i = null,
          l = Date.now(),
          s = globalThis.setTimeout(function () {
            return u("timeout", "timed out");
          }, M);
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
                return u("unsupported", t.name, O(t));
              },
            })),
            i.configure({
              codec: m,
              width: w,
              height: A,
              bitrate: 3e5,
              framerate: 15,
              hardwareAcceleration: N(),
              bitrateMode: "variable",
              avc: { format: "annexb" },
            }),
            !B(i))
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
              return u("unsupported", String(e), O(e));
            },
          );
        } catch (e) {
          u("unsupported", String(e), O(e));
        }
      });
    }
    function O(e) {
      var t = e instanceof Error ? e.name : null;
      return t === "EncodingError"
        ? "encoding_error"
        : t === "NotSupportedError"
          ? "not_supported_error"
          : "other";
    }
    function B(e) {
      var t = r("WAWebVoipVideoFrameCtor")();
      if (t == null) return !1;
      var n = new t(new Uint8Array((w * A * 3) / 2), {
        format: "I420",
        codedWidth: w,
        codedHeight: A,
        timestamp: 0,
      });
      try {
        e.encode(n, { keyFrame: !0 });
      } finally {
        n.close();
      }
      return !0;
    }
    function W(e, t) {
      if (e.isEncodedVideoFormatSupported == null)
        return t === o("WAWebVoipMediaEnums").WAWebVoipVideoFormat.H264;
      try {
        return e.isEncodedVideoFormatSupported(t) === !0;
      } catch (e) {
        return (
          o("WALogger").WARN(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [webcodec-encode] isEncodedVideoFormatSupported(",
                ") failed: ",
                "",
              ])),
            t,
            e,
          ),
          !1
        );
      }
    }
    function q() {
      (C.clear(), b.clear(), S.clear());
    }
    ((l.WEBCODECS_H264_CODEC = m),
      (l.getH264CodecString = g),
      (l.getAv1CodecString = y),
      (l.updateWebCodecsEncodeParams = R),
      (l.getAllWebCodecsEncodeParams = L),
      (l.didWebCodecsAv1RunThisCall = E),
      (l.isWebCodecsEncoderEnabled = k),
      (l.setWebCodecsEncoderEnabled = I),
      (l.subscribeToEncodeParamsChanges = T),
      (l.checkEncoderSupport = D),
      (l.isFirefoxUserAgent = P),
      (l.getInitialHardwareAcceleration = N),
      (l.isWasmEncodedVideoFormatSupported = W),
      (l.resetWebCodecsEncoderState = q));
  },
  98,
);
