__d(
  "WAWebVoipAv1DecodeProbe",
  ["Promise"],
  function (t, n, r, o, a, i) {
    "use strict";
    var e,
      l = "av01.0.08M.08",
      s = 2e3,
      u = [
        10, 11, 0, 0, 0, 4, 60, 255, 188, 218, 249, 0, 64, 50, 55, 16, 0, 148,
        224, 44, 178, 203, 10, 13, 54, 181, 107, 131, 188, 235, 106, 73, 128,
        247, 130, 248, 250, 212, 84, 141, 24, 147, 90, 156, 234, 15, 182, 225,
        139, 243, 81, 111, 31, 48, 141, 110, 184, 225, 180, 255, 136, 246, 204,
        171, 190, 9, 222, 68, 63, 187,
      ];
    function c() {
      var t = { codec: l, optimizeForLatency: !0 };
      return new (e || (e = n("Promise")))(function (e) {
        var n = null,
          r = !1,
          o = function (o) {
            r ||
              ((r = !0), n != null && n.state !== "closed" && n.close(), e(o));
          },
          a = window.setTimeout(function () {
            return o({ decoded: !1, reason: "timeout" });
          }, s),
          i = function (t) {
            (window.clearTimeout(a), o(t));
          },
          l = function (t, n) {
            return i({
              decoded: !1,
              reason: n == null ? t : t + ": " + String(n),
            });
          },
          c = function () {
            if (!r) {
              var e = new VideoDecoder({
                output: function (t) {
                  (t.close(), i({ decoded: !0 }));
                },
                error: function (t) {
                  return l("decoder error", t);
                },
              });
              ((n = e),
                e.configure(t),
                e.decode(
                  new EncodedVideoChunk({
                    type: "key",
                    timestamp: 0,
                    data: new Uint8Array(u),
                  }),
                ),
                e.flush().then(
                  function () {
                    return l("no output after flush");
                  },
                  function (e) {
                    return l("flush rejected", e);
                  },
                ));
            }
          };
        VideoDecoder.isConfigSupported(t).then(
          function (e) {
            var t = e.supported;
            if (t !== !0) {
              l("config unsupported");
              return;
            }
            try {
              c();
            } catch (e) {
              l("configure or decode threw", e);
            }
          },
          function (e) {
            return l("config check rejected", e);
          },
        );
      });
    }
    ((i.WEBCODECS_AV1_DECODER_CODEC = l), (i.probeWebCodecsAv1Decode = c));
  },
  66,
);
