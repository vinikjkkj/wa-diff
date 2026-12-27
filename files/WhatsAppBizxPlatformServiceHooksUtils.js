__d(
  "WhatsAppBizxPlatformServiceHooksUtils",
  ["WhatsAppBizxPlatformTypeConfig", "err"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t,
        n,
        a =
          (t = e.type === "ES" ? e.apiAccountType : null) != null
            ? t
            : (n = o("WhatsAppBizxPlatformTypeConfig").getPlatformConfig(
                  e.type,
                )) == null
              ? void 0
              : n.apiAccountType;
      if (a == null) throw r("err")("You are on an invalid platform!");
      return a;
    }
    function s(t) {
      return t != null && e(t) === "DIRECT_SIGNUP";
    }
    function u(t, n, r, o) {
      return (
        n &&
        r &&
        !o &&
        (t == null ? void 0 : t.type) === "ES" &&
        t.isFirstParty !== !0 &&
        e(t) === "EMBEDDED_SIGNUP"
      );
    }
    function c(e) {
      return (
        (e == null ? void 0 : e.type) === "DIRECT_SIGNUP" ||
        ((e == null ? void 0 : e.type) === "ES" &&
          e.apiAccountType === "DIRECT_SIGNUP")
      );
    }
    ((l.platformTypeToAPIType = e),
      (l.isDirectSignupSurface = s),
      (l.shouldUseWAMEForThirdPartyUnifiedOnboarding = u),
      (l.shouldCreateDirectSignupWaba = c));
  },
  98,
);
