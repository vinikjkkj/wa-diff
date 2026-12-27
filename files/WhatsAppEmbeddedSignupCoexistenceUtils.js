__d(
  "WhatsAppEmbeddedSignupCoexistenceUtils",
  ["WhatsAppBizxPlatformSharedState.flow"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t, n) {
      var r = t.getMetadata(),
        a = r.featuresEnabled,
        i = Array.isArray(a) ? a.map(String) : [];
      return (
        e ===
          o("WhatsAppBizxPlatformSharedState.flow").ESOnboardingInternalFlow
            .COEX &&
          (i.push("coexistence_selected"),
          t.addMetadata({ featuresEnabled: i })),
        n(e),
        i
      );
    }
    function s(e, t) {
      var n = t.featuresEnabled,
        r = Array.isArray(n) ? n.map(String) : [];
      return (
        e ===
          o("WhatsAppBizxPlatformSharedState.flow").ESOnboardingInternalFlow
            .COEX && r.push("coexistence_selected"),
        r
      );
    }
    ((l.updateESOnboardingInternalFlowAndUpdateFeatureLogs = e),
      (l.addCoexistenceSelectedFeatureLog = s));
  },
  98,
);
