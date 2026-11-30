__d(
  "AdsSmartPromotionConstants",
  [
    "fbt",
    "GoToAccountSettingsLink",
    "SKAdNetworkCampaignGroupSitevarsUtils",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = 18,
      d = 13,
      m = 65,
      p = [
        r(
          "SKAdNetworkCampaignGroupSitevarsUtils",
        ).getSKANCampaignUserOSString(),
      ],
      _ = s._(/*BTDS*/ ""),
      f = s._(/*BTDS*/ ""),
      g = s._(/*BTDS*/ ""),
      h = s._(/*BTDS*/ ""),
      y = s._(/*BTDS*/ "");
    function C(e) {
      return s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m2",
          u.jsx(r("GoToAccountSettingsLink"), {
            adAccountID: e,
            entryPoint:
              "aac_campaign_applys_account_audience_control_guidance_card",
            eventCategory: "am_creation_editing",
            linkText: _,
            navEntryPoint: "ads_budget_and_schedule_section",
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]);
    }
    C.displayName = C.name + " [from " + i.id + "]";
    function b(e) {
      return s._(/*BTDS*/ "", [
        s._implicitParam(
          "=m2",
          u.jsx(r("GoToAccountSettingsLink"), {
            adAccountID: e,
            entryPoint:
              "aac_campaign_applys_account_audience_control_guidance_card",
            eventCategory: "am_creation_editing",
            linkText: _,
            navEntryPoint: "ads_budget_and_schedule_section",
            children: s._(/*BTDS*/ ""),
          }),
        ),
      ]);
    }
    b.displayName = b.name + " [from " + i.id + "]";
    var v = s._(/*BTDS*/ ""),
      S = s._(/*BTDS*/ ""),
      R = s._(/*BTDS*/ ""),
      L = "https://www.facebook.com/business/help/460276478298895";
    ((l.DEFAULT_AGE_MIN = c),
      (l.SMART_APP_PROMOTION_DEFAULT_MIN_AGE = d),
      (l.SMART_APP_PROMOTION_DEFAULT_MAX_AGE = m),
      (l.DEFAULT_IOS_14_PLUS_IOS_VERSION = p),
      (l.ACCOUNT_CONTROL_ACCOUNT_SETTINGS_LINK = _),
      (l.APP_SETTINGS_DEPRECATION_MIN_AGE_NOTICE_TITLE = f),
      (l.APP_SETTINGS_DEPRECATION_GEO_RESTRICTIONS_NOTICE_TITLE = g),
      (l.APP_SETTINGS_DEPRECATION_MIN_AGE_NOTICE_CONTENT = h),
      (l.APP_SETTINGS_DEPRECATION_GEO_RESTRICTIONS_NOTICE_CONTENT = y),
      (l.getAppAndAccountMinAgeMismatchedWarning = C),
      (l.getCampaignApplyAccountAudienceControlGuidance = b),
      (l.ATTRIBUTION_SETTING_DEPRECATION_GUIDANCE_CONTENT = v),
      (l.ATTRIBUTION_SETTING_DEPRECATION_GUIDANCE_TITLE = S),
      (l.ATTRIBUTION_SETTINGS_LEARN_MORE = R),
      (l.ATTRIBUTION_SETTING_HELP_CENTER_LINK = L));
  },
  226,
);
