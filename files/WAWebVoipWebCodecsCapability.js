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
      g = { camera: !1, probed: !1, screenShare: !1 };
    async function h(t) {
      var n = o("WAWebVoipDynamicVideoCodecGate").initDynamicVideoCodecGate(t),
        r = y(),
        a = n ? b() : f,
        i = !1,
        l = g;
      try {
        var c = await S(a.dec, n);
        ((i = c.decoder), (l = await I(c, a, n)));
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
      (await k(r),
        n &&
          (C(
            "webcodecs_capability_source",
            o("WAWebVoipQplHelpers")
              .voipInitQplAnnotateWebCodecsCapabilitySource,
            a.dec == null || l.probed ? "probe" : "cache",
          ),
          o(
            "WAWebVoipSoftwareVideoCodecPreference",
          ).addSoftwareVideoCodecPipelines(v(a))));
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
    function y() {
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
    function C(e, t, n) {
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
    function b() {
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
    function v(e) {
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
    async function S(e, t) {
      var n = t && e == null ? await R() : null,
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
    async function R() {
      try {
        var e = await o(
            "WAWebVoipVideoWebCodecsRenderer",
          ).WAWebVoipVideoWebCodecsRenderer.probeAvailability(!0),
          t = e.finalResult,
          n = e.result;
        return (n === "timeout" && L(t), E(n) ? n === "pass" : null);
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
    async function L(e) {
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
    function E(e) {
      return e !== "timeout" && e !== "threw";
    }
    async function k(e) {
      if (e === !1) {
        var t = o(
          "WAWebVoipVideoWebCodecsRenderer",
        ).WAWebVoipVideoWebCodecsRenderer.getAvailabilityResult();
        t != null &&
          C(
            "webcodecs_decoder_probe_result",
            o("WAWebVoipQplHelpers").voipInitQplAnnotateWebCodecsDecoderProbe,
            await t.catch(function () {
              return "threw";
            }),
          );
      }
    }
    async function I(e, t, n) {
      var r,
        a,
        i,
        l,
        s = e.decoder,
        u = e.decoderWorks;
      if (!T()) return g;
      n &&
        (o("WAWebVoipVideoCodecODS").logWebCodecsCapabilityCacheLookup(
          "enc_cam",
          t.encCamera,
        ),
        o("WAWebVoipVideoCodecODS").logWebCodecsCapabilityCacheLookup(
          "enc_ss",
          t.encScreenShare,
        ));
      var c = D(t);
      if (c != null) return babelHelpers.extends({}, c, { probed: !1 });
      var d = u !== !1,
        m = d ? await x(s, n) : null;
      return (
        n && m != null && P(t, m),
        {
          camera: (r = (a = t.encCamera) != null ? a : m) != null ? r : !1,
          probed: d,
          screenShare:
            (i = (l = t.encScreenShare) != null ? l : m) != null ? i : !1,
        }
      );
    }
    function T() {
      return (
        !o(
          "WAWebVoipWebCodecsEncoderBrowserGating",
        ).isWebCodecsEncoderDisabledForBrowser() &&
        o("WAWebABProps").getABPropConfigValue(
          "enable_webcodec_video_encode",
        ) === !0
      );
    }
    function D(e) {
      var t = e.encCamera,
        n = e.encScreenShare;
      return t !== !0 && n !== !0 && (t == null || n == null)
        ? null
        : { camera: t != null ? t : !0, screenShare: n != null ? n : !0 };
    }
    async function x(e, t) {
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
            })(await $(t));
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
    async function $(e) {
      var t = await o("WAWebVoipWebCodecsEncoderState").checkEncoderSupport(
        o("WAWebVoipWebCodecsEncoderODS").logWebCodecsEncoderEncodeCheck,
        e,
      );
      return (
        C(
          "webcodecs_encoder_check_result",
          o("WAWebVoipQplHelpers").voipInitQplAnnotateWebCodecsEncoderCheck,
          t,
        ),
        t
      );
    }
    function P(e, t) {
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
    function N(e) {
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
    ((l.initWebCodecsVideoCapabilities = h),
      (l.getWebCodecsABPropOverrides = N));
  },
  98,
);
