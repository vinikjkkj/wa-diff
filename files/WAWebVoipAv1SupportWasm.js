__d(
  "WAWebVoipAv1SupportWasm",
  [],
  function (t, n, r, o, a, i) {
    "use strict";
    var e = "enable_webcodec_av1_decode",
      l = { enabled: !1, supported: !1 };
    function s(t, n) {
      (t.setABPropBool(e, n.enabled),
        t.setWebCodecsAv1DecodeSupport == null ||
          t.setWebCodecsAv1DecodeSupport(n.supported));
    }
    function u(e) {
      return typeof e != "object" || e == null
        ? l
        : { enabled: e.enabled === !0, supported: e.supported === !0 };
    }
    ((i.AV1_DECODE_WASM_KEY = e),
      (i.NO_AV1_SUPPORT = l),
      (i.applyAv1DecodeSupportToWasm = s),
      (i.av1SupportFromRpcArgs = u));
  },
  66,
);
