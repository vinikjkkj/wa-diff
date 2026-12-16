__d(
  "WAWebMetaOneGating",
  ["WAWebABProps", "WAWebMobilePlatforms", "WAWebUserPrefsSubscription"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e() {
      if (!o("WAWebMobilePlatforms").isSMB() || !p()) return "not_eligible";
      var e = o(
          "WAWebUserPrefsSubscription",
        ).getSubscriptionsEntryPointEligibility(),
        t = e.metaOne,
        n = e.metaOnePurchaseEligibility;
      return t == null
        ? null
        : n != null
          ? n
          : t
            ? "web_purchase"
            : "not_eligible";
    }
    function s(e) {
      return e === "web_purchase" || e === "mobile_purchase";
    }
    function u() {
      return (
        _() ||
        (o("WAWebMobilePlatforms").isSMB() &&
          p() &&
          o("WAWebABProps").getABPropConfigValue(
            "wa_web_meta_one_biz_ai_additional_entry_points_enabled",
          ) === !0)
      );
    }
    function c() {
      return (
        _() ||
        (o("WAWebMobilePlatforms").isSMB() &&
          p() &&
          o("WAWebABProps").getABPropConfigValue(
            "wa_web_meta_one_biz_ai_entry_point_enabled",
          ) === !0)
      );
    }
    function d() {
      return (
        _() ||
        (o("WAWebMobilePlatforms").isSMB() &&
          p() &&
          o("WAWebABProps").getABPropConfigValue(
            "wa_web_meta_one_biz_tools_entry_point_enabled",
          ) === !0)
      );
    }
    function m() {
      return (
        _() ||
        (o("WAWebMobilePlatforms").isSMB() &&
          p() &&
          o("WAWebABProps").getABPropConfigValue(
            "wa_web_subscriptions_entry_point_settings_enabled",
          ) === !0)
      );
    }
    function p() {
      return (
        o("WAWebABProps").getABPropConfigValue("wa_meta_one_enabled") === !0 &&
        o("WAWebABProps").getABPropConfigValue(
          "wa_meta_one_eligibility_check_enabled",
        ) === !0
      );
    }
    function _() {
      return f() && e() === "mobile_purchase";
    }
    function f() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "wa_web_smb_meta_one_mobile_handoff_enabled",
        ) === !0
      );
    }
    ((l.getMetaOneEligibility = e),
      (l.isMetaOneEligible = s),
      (l.isMetaOneBizAiAdditionalEntryPointsEnabled = u),
      (l.isMetaOneBizAiEntryPointEnabled = c),
      (l.isMetaOneBusinessToolsEntryPointEnabled = d),
      (l.isMetaOneSettingsEntryPointEnabled = m),
      (l.isMetaOneRolloutEnabled = p),
      (l.isMetaOneMobileHandoffEnabled = _),
      (l.isMetaOneMobileHandoffRolloutEnabled = f));
  },
  98,
);
