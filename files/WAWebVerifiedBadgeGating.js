__d(
  "WAWebVerifiedBadgeGating",
  [
    "WAWebABProps",
    "WAWebFeatureFlagName",
    "WAWebMetaOneGating",
    "WAWebMobilePlatforms",
    "WAWebSubscriptionFeatureFlagActions",
  ],
  function (t, n, r, o, a, i, l) {
    function e() {
      return o(
        "WAWebSubscriptionFeatureFlagActions",
      ).isSubscriptionFeatureFlagEnabled(
        o("WAWebFeatureFlagName").FeatureFlagName.BIZ_CORE,
      );
    }
    function s(e, t) {
      return (
        o("WAWebMobilePlatforms").isSMB() &&
        e &&
        c(t) &&
        o("WAWebABProps").getABPropConfigValue(
          "wa_web_smb_meta_one_own_badge_enabled",
        )
      );
    }
    function u(e, t) {
      return !o("WAWebMobilePlatforms").isSMB() ||
        !c(o("WAWebMetaOneGating").getMetaOneEligibility())
        ? "legacy"
        : e || t
          ? o("WAWebABProps").getABPropConfigValue(
              "wa_web_smb_meta_one_own_badge_enabled",
            )
            ? "premium"
            : "legacy"
          : o("WAWebABProps").getABPropConfigValue(
                "wa_web_smb_meta_one_badge_education_upsell_enabled",
              )
            ? "upsell"
            : "legacy";
    }
    function c(e) {
      return (
        e === "web_purchase" ||
        (e === "mobile_purchase" &&
          o("WAWebABProps").getABPropConfigValue(
            "wa_web_smb_meta_one_mobile_handoff_enabled",
          ))
      );
    }
    ((l.hasVerifiedBadgeBenefit = e),
      (l.shouldShowOwnVerifiedBadge = s),
      (l.getVerifiedBadgeEducationVariant = u));
  },
  98,
);
