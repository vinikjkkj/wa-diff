__d(
  "WAWebVoipAv1SupportWasm",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = "enable_webcodec_av1_decode",
      l = "enable_webcodec_av1_encode",
      s = { enabled: !1, supported: !1 };
    function u(t, n) {
      (t.setABPropBool(e, n.enabled),
        t.setWebCodecsAv1DecodeSupport == null ||
          t.setWebCodecsAv1DecodeSupport(n.supported));
    }
    function c(e, t) {
      (e.setABPropBool(l, t.enabled),
        e.setWebCodecsAv1EncodeSupport == null ||
          e.setWebCodecsAv1EncodeSupport(t.supported));
    }
    function d(e, t) {
      e.setWebCodecsAv1EncodeSupport == null ||
        e.setWebCodecsAv1EncodeSupport(t);
    }
    function m(e) {
      return typeof e != "object" || e == null
        ? s
        : { enabled: e.enabled === !0, supported: e.supported === !0 };
    }
    ((i.AV1_DECODE_WASM_KEY = e),
      (i.AV1_ENCODE_WASM_KEY = l),
      (i.NO_AV1_SUPPORT = s),
      (i.applyAv1DecodeSupportToWasm = u),
      (i.applyAv1EncodeSupportToWasm = c),
      (i.applyAv1EncodeCheckToWasm = d),
      (i.av1SupportFromRpcArgs = m));
  },
  66,
);
