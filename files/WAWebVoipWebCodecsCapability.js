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
      m = { dec: null, encCamera: null, encScreenShare: null },
      p = { camera: !1, probed: !1, screenShare: !1 };
    async function _(t) {
      var n = o("WAWebVoipDynamicVideoCodecGate").initDynamicVideoCodecGate(t),
        r = n ? f() : m,
        a = !1,
        i = p;
      try {
        var l = await h(r.dec, n);
        ((a = l.decoder), (i = await C(l, r, n)));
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
      n &&
        (o("WAWebVoipQplHelpers").voipInitQplAnnotateWebCodecsCapabilitySource(
          r.dec == null || i.probed ? "probe" : "cache",
        ),
        o(
          "WAWebVoipSoftwareVideoCodecPreference",
        ).addSoftwareVideoCodecPipelines(g(r)));
      var c = i.camera || i.screenShare;
      return (
        o("WALogger").LOG(
          s ||
            (s = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [webcodec-encode] enabled=",
              "",
            ])),
          c,
        ),
        o("WAWebVoipWebCodecsEncoderState").setWebCodecsEncoderEnabled(c),
        o("WALogger").LOG(
          u ||
            (u = babelHelpers.taggedTemplateLiteralLoose([
              "voip: [webcodec-encode] WebCodecs encoder state ",
              "",
            ])),
          c,
        ),
        {
          decoder: a,
          dynamicVideoCodec: n,
          encoder: c,
          softwareVideoCodecPreference: o(
            "WAWebVoipSoftwareVideoCodecPreference",
          ).getSoftwareVideoCodecPreference(),
        }
      );
    }
    function f() {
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
    function g(e) {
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
    async function h(e, t) {
      var n = t && e == null ? await y() : null,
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
    async function y() {
      try {
        return await o(
          "WAWebVoipVideoWebCodecsRenderer",
        ).WAWebVoipVideoWebCodecsRenderer.checkAvailability();
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              c ||
                (c = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: WebCodecs decoder probe failed",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          null
        );
      }
    }
    async function C(e, t, n) {
      var r,
        a,
        i,
        l,
        s = e.decoder,
        u = e.decoderWorks;
      if (!b()) return p;
      n &&
        (o("WAWebVoipVideoCodecODS").logWebCodecsCapabilityCacheLookup(
          "enc_cam",
          t.encCamera,
        ),
        o("WAWebVoipVideoCodecODS").logWebCodecsCapabilityCacheLookup(
          "enc_ss",
          t.encScreenShare,
        ));
      var c = v(t);
      if (c != null) return babelHelpers.extends({}, c, { probed: !1 });
      var d = u !== !1,
        m = d ? await S(s) : !1;
      return (
        n && m != null && R(t, m),
        {
          camera: (r = (a = t.encCamera) != null ? a : m) != null ? r : !1,
          probed: d,
          screenShare:
            (i = (l = t.encScreenShare) != null ? l : m) != null ? i : !1,
        }
      );
    }
    function b() {
      return (
        !o(
          "WAWebVoipWebCodecsEncoderBrowserGating",
        ).isWebCodecsEncoderDisabledForBrowser() &&
        o("WAWebABProps").getABPropConfigValue(
          "enable_webcodec_video_encode",
        ) === !0
      );
    }
    function v(e) {
      var t = e.encCamera,
        n = e.encScreenShare;
      return t !== !0 && n !== !0 && (t == null || n == null)
        ? null
        : { camera: t != null ? t : !0, screenShare: n != null ? n : !0 };
    }
    async function S(e) {
      try {
        return (
          (e ||
            (await o(
              "WAWebVoipVideoWebCodecsRenderer",
            ).WAWebVoipVideoWebCodecsRenderer.checkAvailability())) &&
          (await o("WAWebVoipWebCodecsEncoderState").checkEncoderSupport(
            o("WAWebVoipWebCodecsEncoderODS").logWebCodecsEncoderEncodeCheck,
          ))
        );
      } catch (e) {
        return (
          o("WALogger")
            .WARN(
              d ||
                (d = babelHelpers.taggedTemplateLiteralLoose([
                  "voip: WebCodecs encoder probe failed",
                ])),
            )
            .catching(r("getErrorSafe")(e)),
          null
        );
      }
    }
    function R(e, t) {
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
    function L(e) {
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
    ((l.initWebCodecsVideoCapabilities = _),
      (l.getWebCodecsABPropOverrides = L));
  },
  98,
);
