__d(
  "WAWebAECompanionGating",
  ["WAWebABProps", "WAWebMobilePlatforms"],
  function (t, n, r, o, a, i, l) {
    var e = 0;
    function s() {
      return (
        o("WAWebMobilePlatforms").isSMB() &&
        o("WAWebABProps").getABPropConfigValue(
          "ctwa_smb_ae_companion_onboarding_enabled",
        )
      );
    }
    function u() {
      return o("WAWebMobilePlatforms").isSMB()
        ? o("WAWebABProps").getABPropConfigValue(
            "ctwa_smb_ae_onboarding_compatability_code",
          )
        : e;
    }
    function c() {
      return (
        o("WAWebMobilePlatforms").isSMB() &&
        o("WAWebABProps").getABPropConfigValue(
          "ctwa_coex_state_sync_enabled",
        ) === !0
      );
    }
    function d() {
      return (
        o("WAWebMobilePlatforms").isSMB() &&
        o("WAWebABProps").getABPropConfigValue(
          "ctwa_smb_ae_onboarding_enabled",
        ) === !0
      );
    }
    function m() {
      return (
        o("WAWebMobilePlatforms").isSMB() &&
        o("WAWebABProps").getABPropConfigValue(
          "ctwa_smb_ae_onboarding_nux_auto_trigger_on_list_home",
        ) === !0
      );
    }
    function p() {
      return (
        o("WAWebMobilePlatforms").isSMB() &&
        o("WAWebABProps").getABPropConfigValue(
          "ctwa_smb_ae_web_onboarding_cooldown_backoff_enabled",
        ) === !0
      );
    }
    function _() {
      return {
        baseDays: o("WAWebABProps").getABPropConfigValue(
          "ctwa_smb_ae_web_onboarding_cooldown_base_days",
        ),
        maxPeriodDays: o("WAWebABProps").getABPropConfigValue(
          "ctwa_smb_ae_web_onboarding_cooldown_max_period_days",
        ),
        multiplier: o("WAWebABProps").getABPropConfigValue(
          "ctwa_smb_ae_web_onboarding_cooldown_multiplier",
        ),
      };
    }
    ((l.isAECompanionOnboardingEnabled = s),
      (l.getAECompatibilityBits = u),
      (l.isCoexStateSyncEnabled = c),
      (l.isAEOnboardingEnabled = d),
      (l.isListsHomeOnboardingNuxAutoTriggerEnabled = m),
      (l.isOnboardingNuxBackoffEnabled = p),
      (l.getOnboardingNuxBackoffConfig = _));
  },
  98,
);
