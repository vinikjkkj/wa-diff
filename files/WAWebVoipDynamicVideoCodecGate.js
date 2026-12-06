__d(
  "WAWebVoipDynamicVideoCodecGate",
  ["WALogger", "WAWebABProps", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = !1;
    function c(t) {
      return (
        (u = m(t) && p()),
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "voip: dynamic video codec enabled=",
              "",
            ])),
          String(u),
        ),
        u
      );
    }
    function d() {
      return u;
    }
    function m(e) {
      return (
        typeof e.requestSoftwareVideoEncoder == "function" &&
        typeof e.requestSoftwareVideoDecoder == "function" &&
        typeof e.setSoftwareVideoCodecPreference == "function"
      );
    }
    function p() {
      try {
        return (
          o("WAWebABProps").getABPropConfigValue(
            "web_voip_dynamic_video_codec",
          ) === !0
        );
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: dynamic video codec ABProp read failed, gate off",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          !1
        );
      }
    }
    ((l.initDynamicVideoCodecGate = c),
      (l.isDynamicVideoCodecEnabled = d),
      (l.hasSoftwareVideoCodecEmbinds = m));
  },
  98,
);
