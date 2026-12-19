__d(
  "WAWebAuraRingtoneUpsellGating",
  [
    "WAWebABProps",
    "WAWebAuraGating",
    "WAWebMetaOneGating",
    "WAWebMetaOneMobileHandoffUtils",
    "WAWebMobilePlatforms",
    "WAWebSubscriptionsGatingUtils",
    "WAWebWorkFeature",
  ],
  function (t, n, r, o, a, i, l) {
    function e() {
      return (
        !o("WAWebWorkFeature").isWork() &&
        o("WAWebMobilePlatforms").isSMB() &&
        o("WAWebSubscriptionsGatingUtils").smbAuraBenefitsEnabled() &&
        !o("WAWebABProps").getABPropConfigValue("aura_kill_switch")
      );
    }
    function s(e) {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "wa_web_smb_meta_one_ringtone_upsell_enabled",
          { suppressExposure: e },
        ) === !0
      );
    }
    function u(t) {
      return (
        t === void 0 && (t = !1),
        e() &&
          (r("WAWebAuraGating").isRingtonesBenefitActive() ||
            o("WAWebMetaOneMobileHandoffUtils").getMetaOnePurchaseRoute(
              o("WAWebMetaOneGating").getMetaOneEligibility(),
              !1,
            ) != null) &&
          s(t)
      );
    }
    function c() {
      return e() && s(!1);
    }
    ((l.isRingtoneUpsellTreatmentEnabled = u),
      (l.isRingtoneSettingsCtaEnabled = c));
  },
  98,
);
