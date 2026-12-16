__d(
  "WAWebVoipWebCodecsCapability",
  [
    "WALogger",
    "WAWebABProps",
    "WAWebVoipDynamicVideoCodecGate",
    "WAWebVoipQplHelpers",
    "WAWebVoipSoftwareVideoCodecPreference",
    "WAWebVoipVideoCodecODS",
    "WAWebVoipVideoRendererInterface",
    "WAWebVoipVideoRendererRegistry",
    "WAWebVoipVideoWebCodecsRenderer",
    "WAWebVoipWebCodecsCapabilityCache",
    "WAWebVoipWebCodecsEncoderBrowserGating",
    "WAWebVoipWebCodecsEncoderODS",
    "WAWebVoipWebCodecsEncoderState",
    "WAWebVoipWebCodecsUnreliableBrowsers",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f = { dec: null, encCamera: null, encScreenShare: null },
      g = { dec: !1, encCamera: !1, encScreenShare: !1 },
      h = { camera: !1, probed: !1, screenShare: !1 };
    async function y(t) {
      var n = o("WAWebVoipDynamicVideoCodecGate").initDynamicVideoCodecGate(t),
        r = C(),
        a = n ? v() : f,
        i = !1,
        l = h;
      try {
        var c = await L(a.dec, n);
        ((i = c.decoder), (l = await D(c, a, n)));
      } catch (t) {
        o("WALogger").WARN(
          e ||
            (e = babelHelpers.taggedTemplateLiteralLoose([
              "voip: video capability detection failed, disabling passthrough encode/decode: ",
              "",
            ])),
          t,
        );
      }
      (await T(r),
        n &&
          (b(
            "webcodecs_capability_source",
            o("WAWebVoipQplHelpers")
              .voipInitQplAnnotateWebCodecsCapabilitySource,
            a.dec == null || l.probed ? "probe" : "cache",
          ),
          o(
            "WAWebVoipSoftwareVideoCodecPreference",
          ).addSoftwareVideoCodecPipelines(R(a))));
      var d = l.camera || l.screenShare;
      return (
        o("WALogger").LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [webcodec-encode] enabled=",
              "",
            ])),
          d,
        ),
        o("WAWebVoipWebCodecsEncoderState").setWebCodecsEncoderEnabled(d),
        o("WALogger").LOG(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [webcodec-encode] WebCodecs encoder state ",
              "",
            ])),
          d,
        ),
        {
          decoder: i,
          dynamicVideoCodec: n,
          encoder: d,
          softwareVideoCodecPreference: o(
            "WAWebVoipSoftwareVideoCodecPreference",
          ).getSoftwareVideoCodecPreference(),
        }
      );
    }
    function C() {
      try {
        return o(
          "WAWebVoipVideoWebCodecsRenderer",
        ).WAWebVoipVideoWebCodecsRenderer.hasAvailabilityProbe();
      } catch (e) {
        return (
          o("WALogger")
            .LOG(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: WebCodecs renderer without the probe accessors",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          null
        );
      }
    }
    function b(e, t, n) {
      try {
        t(n);
      } catch (t) {
        o("WALogger")
          .LOG(
            d ||
              (d = babelHelpers.taggedTemplateLiteralLoose([
                "voip: skipped the ",
                " annotation",
              ])),
            e,
          )
          .catching(r("getErrorSafe")(t));
      }
    }
    function v() {
      var e = S();
      return o(
        "WAWebVoipWebCodecsUnreliableBrowsers",
      ).isWebCodecsUnreliableForBrowser()
        ? g
        : e;
    }
    function S() {
      var e = {
        dec: o(
          "WAWebVoipWebCodecsCapabilityCache",
        ).readCachedWebCodecsCapability("dec"),
        encCamera: o(
          "WAWebVoipWebCodecsCapabilityCache",
        ).readCachedWebCodecsCapability("enc_cam"),
        encScreenShare: o(
          "WAWebVoipWebCodecsCapabilityCache",
        ).readCachedWebCodecsCapability("enc_ss"),
      };
      return (
        o("WAWebVoipVideoCodecODS").logWebCodecsCapabilityCacheLookup(
          "dec",
          e.dec,
        ),
        e
      );
    }
    function R(e) {
      var t = e.dec,
        n = e.encCamera,
        r = e.encScreenShare,
        o = [];
      return (
        n === !1 && o.push("camera_encoder"),
        r === !1 && o.push("screen_share_encoder"),
        t === !1 && o.push("decoder"),
        o
      );
    }
    async function L(e, t) {
      var n = t && e == null ? await E() : null,
        r = e != null ? e : n;
      return (
        await o("WAWebVoipVideoRendererRegistry").videoRendererRegistry.init({
          cachedWebCodecsDecoder: r,
          softwareDecoderFallback: t,
        }),
        n != null &&
          o("WAWebVoipWebCodecsCapabilityCache").recordWebCodecsCapability(
            "dec",
            n,
          ),
        {
          decoder:
            o(
              "WAWebVoipVideoRendererRegistry",
            ).videoRendererRegistry.getRendererType() ===
            o("WAWebVoipVideoRendererInterface").WAWebVoipVideoRendererType
              .WEBCODECS_H264,
          decoderWorks: r,
        }
      );
    }
    async function E() {
      try {
        var e = await o(
            "WAWebVoipVideoWebCodecsRenderer",
          ).WAWebVoipVideoWebCodecsRenderer.probeAvailability(!0, {
            decodeStoredKeyFrame: !0,
          }),
          t = e.finalResult,
          n = e.result;
        return (n === "timeout" && k(t), I(n) ? n === "pass" : null);
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              m ||
                (m = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: WebCodecs decoder probe failed",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          null
        );
      }
    }
    async function k(e) {
      var t = await e;
      (o("WALogger").LOG(
        p ||
          (p = babelHelpers.taggedTemplateLiteralLoose([
            "voip: WebCodecs decoder probe ended after its timeout: ",
            "",
          ])),
        t,
      ),
        t !== "threw" &&
          o("WAWebVoipWebCodecsCapabilityCache").recordWebCodecsCapability(
            "dec",
            t === "pass",
          ));
    }
    function I(e) {
      return e !== "timeout" && e !== "threw";
    }
    async function T(e) {
      if (e === !1) {
        var t = o(
          "WAWebVoipVideoWebCodecsRenderer",
        ).WAWebVoipVideoWebCodecsRenderer.getAvailabilityResult();
        t != null &&
          b(
            "webcodecs_decoder_probe_result",
            o("WAWebVoipQplHelpers").voipInitQplAnnotateWebCodecsDecoderProbe,
            await t.catch(function () {
              return "threw";
            }),
          );
      }
    }
    async function D(e, t, n) {
      var r,
        a,
        i,
        l,
        s = e.decoder,
        u = e.decoderWorks;
      if (!x()) return h;
      n &&
        (o("WAWebVoipVideoCodecODS").logWebCodecsCapabilityCacheLookup(
          "enc_cam",
          t.encCamera,
        ),
        o("WAWebVoipVideoCodecODS").logWebCodecsCapabilityCacheLookup(
          "enc_ss",
          t.encScreenShare,
        ));
      var c = $(t);
      if (c != null) return babelHelpers.extends({}, c, { probed: !1 });
      var d = u !== !1,
        m = d ? await P(s, n) : null;
      return (
        n && m != null && M(t, m),
        {
          camera: (r = (a = t.encCamera) != null ? a : m) != null ? r : !1,
          probed: d,
          screenShare:
            (i = (l = t.encScreenShare) != null ? l : m) != null ? i : !1,
        }
      );
    }
    function x() {
      return (
        !o(
          "WAWebVoipWebCodecsEncoderBrowserGating",
        ).isWebCodecsEncoderDisabledForBrowser() &&
        o("WAWebABProps").getABPropConfigValue(
          "enable_webcodec_video_encode",
        ) === !0
      );
    }
    function $(e) {
      var t = e.encCamera,
        n = e.encScreenShare;
      return t !== !0 && n !== !0 && (t == null || n == null)
        ? null
        : { camera: t != null ? t : !0, screenShare: n != null ? n : !0 };
    }
    async function P(e, t) {
      try {
        return !e &&
          !(await o(
            "WAWebVoipVideoWebCodecsRenderer",
          ).WAWebVoipVideoWebCodecsRenderer.checkAvailability())
          ? null
          : (function (e) {
              if (e === "supported") return !0;
              if (e === "unsupported" || e === "timeout") return !1;
              if (e === "threw") return null;
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  e,
              );
            })(await N(t));
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              _ ||
                (_ = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: WebCodecs encoder probe failed",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          null
        );
      }
    }
    async function N(e) {
      var t = await o("WAWebVoipWebCodecsEncoderState").checkEncoderSupport(
        o("WAWebVoipWebCodecsEncoderODS").logWebCodecsEncoderEncodeCheck,
        e,
      );
      return (
        b(
          "webcodecs_encoder_check_result",
          o("WAWebVoipQplHelpers").voipInitQplAnnotateWebCodecsEncoderCheck,
          t,
        ),
        t
      );
    }
    function M(e, t) {
      var n = e.encCamera,
        r = e.encScreenShare;
      (n == null &&
        o("WAWebVoipWebCodecsCapabilityCache").recordWebCodecsCapability(
          "enc_cam",
          t,
        ),
        r == null &&
          o("WAWebVoipWebCodecsCapabilityCache").recordWebCodecsCapability(
            "enc_ss",
            t,
          ));
    }
    function w(e) {
      var t = e.decoder,
        n = e.dynamicVideoCodec,
        r = e.encoder;
      return {
        enable_passthrough_video_decoder: { value: t, type: "bool" },
        enable_webcodec_video_encode: { value: r, type: "bool" },
        web_voip_dynamic_video_codec: { value: n, type: "bool" },
        web_browser_family: {
          value: o("WAWebVoipWebCodecsEncoderBrowserGating").getBrowserBit(),
          type: "int",
        },
      };
    }
    ((l.initWebCodecsVideoCapabilities = y),
      (l.getWebCodecsABPropOverrides = w));
  },
  98,
);
