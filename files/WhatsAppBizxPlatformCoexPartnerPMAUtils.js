__d(
  "WhatsAppBizxPlatformCoexPartnerPMAUtils",
  ["gkx", "useMBSPaidMessagingEmbeddedSignup"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Set([
      String(871411417255253),
      String(755928642753606),
      o("useMBSPaidMessagingEmbeddedSignup").MBS_PAIDM_1P_APP_ID,
    ]);
    function s(t, n) {
      return t === !0 && !e.has(String(n));
    }
    function u(e, t, n, r) {
      return e && t === !0 && (n == null || r == null);
    }
    function c(e, t, n, o, a) {
      return e
        ? t === !0 && (n === !0 || a) && o === !0
        : a || r("gkx")("12381");
    }
    function d(e, t, n, r) {
      return (
        s(t, r) &&
        c(
          e,
          n == null ? void 0 : n.isCoexPartnerPMAEvaluationRequested,
          n == null ? void 0 : n.isEnabledForCoexPartnerPMACreation,
          n == null ? void 0 : n.isEnabledForBPS,
          !0,
        )
      );
    }
    ((l.isCoexPartnerSwitchingEnabled = s),
      (l.isCoexPartnerPMAEvaluationMissing = u),
      (l.isCoexPartnerPMACreationEnabled = c),
      (l.takesCoexPartnerSwitchingPath = d));
  },
  98,
);
