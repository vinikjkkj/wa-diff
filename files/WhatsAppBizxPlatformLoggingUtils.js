__d(
  "WhatsAppBizxPlatformLoggingUtils",
  ["EnumESFeatureUtils.facebook", "XFBEnumESVersionNameTypeUtils.facebook"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n, r, a) {
      var i, l;
      if (n == null || n.isUnifiedOnboardingConsolidatedUiFlowEnabled !== !0)
        return null;
      var s = n.allowedFeatures,
        u = n.esVersion,
        c =
          (i = s == null ? [] : s) == null
            ? void 0
            : i
                .map(function (e) {
                  return o("EnumESFeatureUtils.facebook").fromJSEnum(e);
                })
                .filter(Boolean),
        d =
          (l = o("XFBEnumESVersionNameTypeUtils.facebook").fromJSEnum(u)) !=
          null
            ? l
            : "V2";
      return {
        developer_app_id: e != null ? String(e) : null,
        developer_business_id: t != null ? String(t) : null,
        es_version: d,
        features: c,
        tp_config_id: null,
        user_business_id: a != null ? String(a) : null,
        surface_type: r,
      };
    }
    function s(e) {
      return e == null
        ? {}
        : {
            developerAppId: e.developer_app_id,
            developerBusinessId: e.developer_business_id,
            esVersion: e.es_version,
            features: e.features != null ? JSON.stringify(e.features) : null,
          };
    }
    ((l.createLoggingContext = e), (l.loggingContextToPayload = s));
  },
  98,
);
