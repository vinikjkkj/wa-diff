__d(
  "WAWebVoipAv1EncodeSupport",
  ["WALogger", "WAWebABProps", "WAWebVoipAv1EncodeProbe", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s, u, c, d;
    function m(t) {
      var n =
        o("WAWebABProps").getABPropConfigValue("enable_webcodec_av1_encode") ===
          !0 && t;
      return (
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [av1] encode enabled=",
              "",
            ])),
          String(n),
        ),
        n
      );
    }
    async function p(e, t) {
      if (e) {
        var n = await _();
        o("WALogger").LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [av1] encode supported=",
              "",
            ])),
          String(n),
        );
        try {
          t(n);
        } catch (e) {
          o("WALogger")
            .WARN(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [av1] could not report the encode check, staying on H.264",
                ])),
            )
            .catching(r("getErrorSafe")(e));
        }
      }
    }
    async function _() {
      try {
        var e = await o("WAWebVoipAv1EncodeProbe").probeWebCodecsAv1Encode();
        return (
          e.encoded ||
            o("WALogger").LOG(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [av1] encode check failed: ",
                  "",
                ])),
              e.reason,
            ),
          e.encoded
        );
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: [av1] encode check threw, staying on H.264",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          !1
        );
      }
    }
    ((l.isWebCodecsAv1EncodeEnabled = m),
      (l.checkWebCodecsAv1EncodeWhenEnabled = p));
  },
  98,
);
