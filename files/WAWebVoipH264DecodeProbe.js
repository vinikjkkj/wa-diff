__d(
  "WAWebVoipH264DecodeProbe",
  ["WAWebVoipVideoRendererLogging"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m = [
        0, 0, 0, 1, 103, 66, 192, 31, 220, 20, 31, 176, 17, 0, 0, 3, 0, 1, 0, 0,
        3, 0, 30, 15, 24, 51, 128, 0, 0, 0, 1, 104, 206, 15, 44, 128, 0, 0, 1,
        101, 136, 132, 4, 188, 152, 160, 0, 56, 163, 39, 39, 39, 39, 39, 39, 39,
        39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 39, 93, 117, 215, 93, 117,
        215, 93, 117, 215, 93, 117, 215, 93, 117, 215, 93, 117, 215, 93, 117,
        215, 93, 117, 215, 93, 117, 215, 93, 117, 215, 93, 117, 215, 93, 117,
        215, 93, 117, 215, 93, 117, 215, 93, 117, 215, 93, 117, 215, 93, 117,
        215, 93, 117, 215, 93, 117, 215, 93, 117, 215, 93, 117, 215, 93, 117,
        215, 93, 117, 215, 93, 117, 215, 93, 117, 215, 93, 117, 215, 93, 117,
        215, 93, 117, 215, 93, 117, 215, 93, 117, 215, 93, 117, 215, 93, 117,
        215, 93, 117, 215, 93, 117, 215, 93, 117, 215, 93, 117, 215, 93, 117,
        215, 93, 117, 215, 93, 117, 215, 93, 117, 215, 93, 117, 215, 93, 117,
        215, 93, 117, 215, 93, 117, 215, 93, 117, 215, 93, 117, 215, 93, 117,
        215, 93, 117, 215, 93, 117, 215, 93, 117, 215, 93, 117, 215, 93, 117,
        215, 93, 117, 215, 93, 117, 215, 93, 117, 215, 93, 117, 215, 93, 117,
        215, 93, 117, 215, 93, 117, 215, 93, 117, 215, 93, 117, 215, 93, 117,
        215, 93, 117, 215, 93, 117, 215, 93, 117, 215, 93, 117, 215, 93, 117,
        215, 93, 117, 215, 93, 117, 215, 93, 117, 215, 128,
      ];
    async function p(t, n, r) {
      var a = _();
      if (a == null)
        return (
          o("WAWebVoipVideoRendererLogging").WARN(
            e ||
              (e = babelHelpers.taggedTemplateLiteralLoose([
                "voip: H264 decoder probe has no VideoDecoder or EncodedVideoChunk",
              ])),
          ),
          {
            finalResult: Promise.resolve("unsupported_config"),
            result: "unsupported_config",
          }
        );
      var i = f(a, t, n).catch(function (e) {
          return (
            o("WAWebVoipVideoRendererLogging").WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: H264 decoder probe could not start its decoder: ",
                  "",
                ])),
              String(e),
            ),
            "threw"
          );
        }),
        l = await Promise.race([
          i,
          new Promise(function (e) {
            window.setTimeout(function () {
              return e("timeout");
            }, r);
          }),
        ]);
      return { finalResult: i, result: l };
    }
    function _() {
      return typeof VideoDecoder != "function" ||
        typeof EncodedVideoChunk != "function"
        ? null
        : { EncodedVideoChunk, VideoDecoder };
    }
    function f(e, t, n) {
      var r = e.EncodedVideoChunk,
        a = e.VideoDecoder;
      return new Promise(function (e, i) {
        var l = null,
          s = !1,
          c = function (n) {
            return s
              ? !1
              : ((s = !0),
                l != null && l.state !== "closed" && l.close(),
                e(n),
                !0);
          },
          d = window.setTimeout(function () {
            return c("timeout");
          }, n),
          m = function (t) {
            return (window.clearTimeout(d), c(t));
          };
        try {
          var p = new a({
            output: function (t) {
              (t.close(), m("pass"));
            },
            error: function (t) {
              m("decoder_error") &&
                o("WAWebVoipVideoRendererLogging").WARN(
                  u ||
                    (u = babelHelpers.taggedTemplateLiteralLoose([
                      "voip: H264 decoder probe failed: ",
                      "",
                    ])),
                  t.name,
                );
            },
          });
          ((l = p), p.configure(t), g(p, r, m));
        } catch (e) {
          var _;
          (window.clearTimeout(d), (_ = l) == null || _.close(), i(e));
        }
      });
    }
    function g(e, t, n) {
      try {
        e.decode(new t({ data: new Uint8Array(m), timestamp: 0, type: "key" }));
      } catch (e) {
        n("decoder_error") &&
          o("WAWebVoipVideoRendererLogging").WARN(
            c ||
              (c = babelHelpers.taggedTemplateLiteralLoose([
                "voip: H264 decoder probe could not decode its key frame: ",
                "",
              ])),
            String(e),
          );
        return;
      }
      e.flush().then(
        function () {
          return n("no_output");
        },
        function (e) {
          n("decoder_error") &&
            o("WAWebVoipVideoRendererLogging").WARN(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: H264 decoder probe flush failed: ",
                  "",
                ])),
              String(e),
            );
        },
      );
    }
    l.probeStoredH264KeyFrame = p;
  },
  98,
);
