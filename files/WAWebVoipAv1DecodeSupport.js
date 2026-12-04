__d(
  "WAWebVoipAv1DecodeSupport",
  ["WALogger", "WAWebABProps", "WAWebVoipVideoWebCodecsRenderer"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e, s;
    async function u(t) {
      var n =
          o("WAWebABProps").getABPropConfigValue(
            "enable_webcodec_av1_decode",
          ) === !0 && t,
        r = n ? await c() : !1;
      return (
        o("WALogger").LOG(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [av1] decode enabled=",
              " supported=",
              "",
            ])),
          String(n),
          String(r),
        ),
        { enabled: n, supported: r }
      );
    }
    async function c() {
      try {
        return await o(
          "WAWebVoipVideoWebCodecsRenderer",
        ).WAWebVoipVideoWebCodecsRenderer.checkAv1DecodeAvailability();
      } catch (e) {
        return (
          o("WALogger").WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "voip: [av1] decode check threw, staying on H.264: ",
                "",
              ])),
            e,
          ),
          !1
        );
      }
    }
    l.detectWebCodecsAv1DecodeSupport = u;
  },
  98,
);
