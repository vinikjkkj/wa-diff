__d(
  "MarketingMessageAdsManagerOneClickOnboardingFbts",
  [
    "fbt",
    "AdsAdvertiserProfileGoToAdvertisingSettingsLinkUtils",
    "AdsManagerConstURIUtils",
    "GeoLink.react",
    "URI",
    "justknobx",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u,
      c = u || (u = o("react")),
      d = s._(/*BTDS*/ ""),
      m = s._(/*BTDS*/ ""),
      p = s._(/*BTDS*/ ""),
      _ = function (t, n) {
        return s._(/*BTDS*/ "", [
          s._param("phone number", t),
          s._param("owner business name", n),
        ]);
      },
      f = s._(/*BTDS*/ ""),
      g = s._(/*BTDS*/ ""),
      h = function (t, n) {
        return t
          ? s._(/*BTDS*/ "")
          : s._(/*BTDS*/ "", [
              s._implicitParam(
                "=m2",
                c.jsx("b", {
                  children: s._(/*BTDS*/ "", [s._param("name of business", n)]),
                }),
              ),
            ]);
      },
      y = s._(/*BTDS*/ ""),
      C = s._(/*BTDS*/ ""),
      b = s._(/*BTDS*/ ""),
      v = s._(/*BTDS*/ ""),
      S = s._(/*BTDS*/ ""),
      R = s._(/*BTDS*/ ""),
      L = s._(/*BTDS*/ ""),
      E = s._(/*BTDS*/ ""),
      k = s._(/*BTDS*/ ""),
      I = s._(/*BTDS*/ ""),
      T = s._(/*BTDS*/ ""),
      D = s._(/*BTDS*/ ""),
      x = function (n, a) {
        var t,
          i = o("AdsManagerConstURIUtils").getAdsManagerURI(
            "ad_account_settings",
            void 0,
            { focus_area: "prereqs", act: n, business_id: a },
          ),
          l = (t = i.stripTrailingSlash()) != null ? t : i,
          u = new (e || (e = r("URI")))(
            l.setPath(l.getPath() + "/manage/accounts"),
          ).setSubdomain(e.getRequestURI().getSubdomain());
        return s._(/*BTDS*/ "", [
          s._param(
            "Account settings redirection link",
            c.jsx(r("GeoLink.react"), {
              "data-testid": void 0,
              href: u,
              target: "_blank",
              children: s._(/*BTDS*/ ""),
            }),
          ),
        ]);
      },
      $ = s._(/*BTDS*/ ""),
      P = function (t, n) {
        return s._(/*BTDS*/ "", [
          s._param(
            "Account settings redirection link",
            c.jsx(r("GeoLink.react"), {
              href: o(
                "AdsAdvertiserProfileGoToAdvertisingSettingsLinkUtils",
              ).getAdvertisingSettingsLink({
                adAccountID: t,
                businessID: n,
                gridWidgetGroup: "MESSAGING_CONTROLS",
                navEntryPoint: "ads_ecosystem_navigation_menu",
              }),
              target: "_blank",
              children: s._(/*BTDS*/ ""),
            }),
          ),
        ]);
      },
      N = function (t) {
        return s._(/*BTDS*/ "", [s._param("name of business", t)]);
      },
      M = s._(/*BTDS*/ ""),
      w = s._(/*BTDS*/ ""),
      A = function (t) {
        return s._(/*BTDS*/ "", [s._param("phone profile display number", t)]);
      },
      F = function (t) {
        return s._(/*BTDS*/ "", [s._param("customer base name", t)]);
      },
      O = r("justknobx")._("1347") ? s._(/*BTDS*/ "") : s._(/*BTDS*/ ""),
      B = s._(/*BTDS*/ ""),
      W = s._(/*BTDS*/ ""),
      q = s._(/*BTDS*/ ""),
      U = s._(/*BTDS*/ "");
    ((l.INTRO_MODAL_HEADER = d),
      (l.INTRO_MODAL_PRIMARY_BUTTON_LABEL = m),
      (l.INTRO_MODAL_DEFAULT_PHONE_PROFILE_LABEL = p),
      (l.getIntroModalPhoneProfileOwnedByDescription = _),
      (l.INTRO_MODAL_DEFAULT_CUSTOMER_BASE_LABEL = f),
      (l.INTRO_MODAL_DEFAULT_CUSTOMER_BASE_LABEL_TOOLTIP = g),
      (l.getIntroModalDefaultCustomerBaseDescription = h),
      (l.INTRO_MODAL_ZERO_CUSTOMER_BASE = y),
      (l.INTRO_MODAL_CUSTOMER_BASE_SELECTOR_LABEL = C),
      (l.INTRO_MODAL_CUSTOMER_BASE_SELECTOR_ITEM_CREATE_NEW_LABEL = b),
      (l.INTRO_MODAL_CUSTOMER_BASE_SELECTOR_ITEM_CREATE_NEW_DESC = v),
      (l.INTRO_MODAL_USE_EXISTING_CUSTOMER_BASE_GUIDANCE_HEADER = S),
      (l.CAMPAIGN_BACKFILL_SETTING_HEADER = R),
      (l.CAMPAIGN_BACKFILL_SETTING_DESCRIPTION = L),
      (l.CAMPAIGN_BACKFILL_SELECTOR_PLACEHOLDER = E),
      (l.CAMPAIGN_BACKFILL_SELECTOR_LABEL = k),
      (l.PRIMARY_BUTTON_LABEL_FOR_AUTOMATION_STEP = I),
      (l.AUTOMATION_STEP_REMINDER_TEXT = T),
      (l.CAMPAIGN_BACKFILL_REMINDER_HEADER = D),
      (l.getCampaignBackfillReminderDescription = x),
      (l.SUBSCRIBER_SYNC_ACTIVATION_REMINDER_HEADER = $),
      (l.getSubscriberSyncActivationReminderDescription = P),
      (l.getIntroModalUseExistingCustomerBaseGuidanceDescription = N),
      (l.CASCADING_ONBOARDING_HEADER = M),
      (l.CASCADING_ONBOARDING_COPIED_SETTINGS_HEADER = w),
      (l.getCascadingOnboardingCopiedSettingsDefaultPhoneProfile = A),
      (l.getCascadingOnboardingCopiedSettingsDefaultCustomerBase = F),
      (l.CASCADING_ONBOARDING_COPIED_SETTINGS_NO_LIFT_CRM = O),
      (l.CASCADING_ONBOARDING_COPIED_SETTINGS_CAMPAIGN_BACKFILL_HEADER = B),
      (l.CASCADING_ONBOARDING_COPIED_SETTINGS_CAMPAIGN_BACKFILL_DESC = W),
      (l.CASCADING_ONBOARDING_COPIED_SETTINGS_LEAD_SYNC_DESC = q),
      (l.CASCADING_ONBOARDING_ERROR_BANNER_HEADING = U));
  },
  226,
);
