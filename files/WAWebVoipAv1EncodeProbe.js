__d(
  "WAWebVoipAv1EncodeProbe",
  ["Promise", "WAWebVoipVideoFrameCtor", "WAWebVoipWebCodecsEncoderState"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = 320,
      u = 240,
      c = 30,
      d = 3e5,
      m = 1e3;
    function p() {
      var t = babelHelpers.extends(
          {
            codec: o("WAWebVoipWebCodecsEncoderState").getAv1CodecString(
              s,
              u,
              c,
            ),
            width: s,
            height: u,
            bitrate: d,
            framerate: c,
            hardwareAcceleration: "no-preference",
          },
          o("WAWebVoipWebCodecsEncoderState").isFirefoxUserAgent()
            ? null
            : { latencyMode: "realtime" },
          { bitrateMode: "variable" },
        ),
        a = globalThis.VideoEncoder;
      return a == null
        ? (e || (e = n("Promise"))).resolve({
            encoded: !1,
            reason: "no VideoEncoder",
          })
        : new (e || (e = n("Promise")))(function (e) {
            var n = null,
              o = !1,
              i = function (r) {
                o ||
                  ((o = !0),
                  n != null && n.state !== "closed" && n.close(),
                  e(r));
              },
              l = globalThis.setTimeout(function () {
                return i({ encoded: !1, reason: "timeout" });
              }, m),
              c = function (t) {
                (globalThis.clearTimeout(l), i(t));
              },
              d = function (t, n) {
                return c({
                  encoded: !1,
                  reason: n == null ? t : t + ": " + String(n),
                });
              },
              p = function () {
                if (!o) {
                  var e = r("WAWebVoipVideoFrameCtor")();
                  if (e == null) {
                    d("no VideoFrame");
                    return;
                  }
                  var i = new a({
                    output: function (t) {
                      t.type === "key"
                        ? c({ encoded: !0 })
                        : d("first chunk was not a key frame");
                    },
                    error: function (t) {
                      return d("encoder error", t);
                    },
                  });
                  ((n = i), i.configure(t));
                  var l = new e(new Uint8Array(s * u * 4), {
                    format: "RGBA",
                    codedWidth: s,
                    codedHeight: u,
                    timestamp: 0,
                  });
                  try {
                    i.encode(l, { keyFrame: !0 });
                  } finally {
                    l.close();
                  }
                  i.flush().then(
                    function () {
                      return d("no output after flush");
                    },
                    function (e) {
                      return d("flush rejected", e);
                    },
                  );
                }
              };
            a.isConfigSupported(t).then(
              function (e) {
                var t = e.supported;
                if (t !== !0) {
                  d("config unsupported");
                  return;
                }
                try {
                  p();
                } catch (e) {
                  d("configure or encode threw", e);
                }
              },
              function (e) {
                return d("config check rejected", e);
              },
            );
          });
    }
    l.probeWebCodecsAv1Encode = p;
  },
  98,
);
