__d(
  "WAWebVerifiedBadgeGating",
  [
    "WAWebABProps",
    "WAWebFeatureFlagName",
    "WAWebMetaOneGating",
    "WAWebMobilePlatforms",
    "WAWebSubscriptionCollection",
    "WAWebSubscriptionFeatureFlagActions",
    "WAWebSubscriptionSource",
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
        p(t) &&
        o("WAWebABProps").getABPropConfigValue(
          "wa_web_smb_meta_one_own_badge_enabled",
        )
      );
    }
    function u() {
      return o("WAWebSubscriptionCollection")
        .SubscriptionCollection.toArray()
        .some(function (e) {
          return (
            !e.isDeactivated &&
            (e.source ===
              o("WAWebSubscriptionSource").SubscriptionSource.MP4B ||
              e.source === o("WAWebSubscriptionSource").SubscriptionSource.BLUE)
          );
        });
    }
    function c(e, t, n) {
      return o("WAWebMobilePlatforms").isSMB() && !e && !t && p(n);
    }
    function d(e, t) {
      return (
        e &&
        (t === "SBV" || t === "EBV") &&
        o("WAWebABProps").getABPropConfigValue(
          "wa_web_smb_meta_one_ghost_badge_enabled",
        )
      );
    }
    function m(e, t) {
      return !o("WAWebMobilePlatforms").isSMB() ||
        !p(o("WAWebMetaOneGating").getMetaOneEligibility())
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
    function p(e) {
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
      (l.hasActiveBadgeSubscription = u),
      (l.isOwnGhostBadgeCandidate = c),
      (l.shouldShowOwnGhostBadge = d),
      (l.getVerifiedBadgeEducationVariant = m));
  },
  98,
);
