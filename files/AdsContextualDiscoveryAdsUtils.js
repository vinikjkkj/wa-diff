__d(
  "AdsContextualDiscoveryAdsUtils",
  [
    "fbt",
    "AdsAdgroupDraftFragmentStore",
    "AdsApplicationIDs",
    "AdsBwIUtils",
    "AdsLearnMore.react",
    "AsyncTypedRequest",
    "DateTime",
    "ImagineAdsUtils",
    "Timezone",
    "XAdsContextualDiscoveryAdsEligibilitySettingAsyncControllerRouteBuilder",
    "multiAdsConstants",
    "react",
  ],
  function (t, n, r, o, a, i, l, s) {
    "use strict";
    var e,
      u = e || (e = o("react")),
      c = [
        r("AdsApplicationIDs").ADS_POWER_EDITOR,
        r("AdsApplicationIDs").BOOSTED_PAGE,
        r("AdsApplicationIDs").BOOSTED_INSTAGRAM_MEDIA_MOBILE,
        r("AdsApplicationIDs").MOBILE_ADS_MANAGER_FOR_IOS,
        r("AdsApplicationIDs").MOBILE_ADS_MANAGER_FOR_ANDROID,
        r("AdsApplicationIDs").WHATSAPP_SMB_ANDROID,
      ],
      d = 1724025600,
      m = ["ISSUES_ELECTIONS_POLITICS"],
      p = s._(/*BTDS*/ ""),
      _ = s._(/*BTDS*/ "");
    function f(e) {
      return s._(/*BTDS*/ "", [
        s._param(
          "Learn about multi-advertiser ads",
          u.jsx(r("AdsLearnMore.react"), {
            cmsID: o("multiAdsConstants").helpCenterIdForMultiAds,
            label: _,
            onClick: e,
          }),
        ),
      ]);
    }
    f.displayName = f.name + " [from " + i.id + "]";
    function g(e) {
      var t = e.adObjects;
      return (
        !o("AdsBwIUtils").isBwICampaignGroup(t.campaignGroup) &&
        y(t) &&
        !o("ImagineAdsUtils").isImagineAdCampaign(t.campaign)
      );
    }
    function h(e, t, n) {
      var o;
      if (e == null) return !1;
      var a = (o = e.creative) == null ? void 0 : o.contextual_multi_ads,
        i = (a == null ? void 0 : a.enroll_status) === "OPT_IN",
        l = k(e) || x(e),
        s =
          (a == null ? void 0 : a.enroll_status) == null &&
          l &&
          t().getValue() === !0,
        u =
          n().getValue() === !0 &&
          (a == null ? void 0 : a.enroll_status) == null &&
          I(e),
        c = r("AdsAdgroupDraftFragmentStore").isNew(e.id) && !x(e);
      return c ? i : i || s || u;
    }
    function y(e) {
      var t = e.campaignGroup.special_ad_categories;
      return C(t);
    }
    function C(e) {
      return (
        e == null ||
        m.some(function (t) {
          return e == null ? void 0 : e.includes(t);
        }) === !1
      );
    }
    async function b(e) {
      var t = r(
        "XAdsContextualDiscoveryAdsEligibilitySettingAsyncControllerRouteBuilder",
      ).buildUri({ ad_account_id: e });
      try {
        var n = await new (r("AsyncTypedRequest"))(t).promisePayload();
        return n;
      } catch (e) {
        return {
          is_eligible: !1,
          is_default_opt_in: !1,
          is_gbg_im_advertiser: !1,
          should_grandfather: !1,
          defaulting_type: "",
          action_metadata_type: null,
          should_mapi_default_on: !1,
        };
      }
    }
    function v(e) {
      return e.is_eligible && e.is_default_opt_in;
    }
    function S(e) {
      return e.should_grandfather === !0;
    }
    function R(e) {
      return e.should_mapi_default_on === !0;
    }
    function L(e) {
      return (e == null ? void 0 : e.is_gbg_im_advertiser) === !0;
    }
    function E(e) {
      return (
        e.is_default_opt_in === !1 &&
        e.action_metadata_type === "STICKY_OPT_OUT"
      );
    }
    function k(e) {
      return (
        (e == null ? void 0 : e.source_app_id) ===
        r("AdsApplicationIDs").ADS_POWER_EDITOR
      );
    }
    function I(e) {
      if (
        c.includes(e == null ? void 0 : e.source_app_id) ||
        e == null ||
        e.created_time == null
      )
        return !1;
      var t = r("DateTime").fromISOString(
        e.created_time,
        o("Timezone").UTC,
      ).instant;
      return t > d;
    }
    function T(e) {
      return e.is_eligible;
    }
    function D(e, t, n, o, a, i, l, s, u, c, d, m, p) {
      if (t == null) return "Could not fetch ad object";
      var _ = y(t);
      return JSON.stringify({
        is_siep_selected: !C(t.campaignGroup.special_ad_categories),
        is_account_eligible: i,
        is_account_eligible_for_default_opt_in: l,
        should_grandfather: s,
        is_gbg_im_advertiser: u,
        is_ad_eligible_for_experience: _,
        eligibility_state: o,
        toggle_status: a,
        contextual_multi_ads_spec: n,
        is_edit_flow: !(
          r("AdsAdgroupDraftFragmentStore") != null &&
          r("AdsAdgroupDraftFragmentStore").isNew(t.adgroup.id)
        ),
        isBulkEditing: c,
        isInBulkEditDialog: p,
        should_mapi_default_on: d,
        source_app_id: m,
      });
    }
    function x(e) {
      return e == null ? !1 : e.source_ad_id != null;
    }
    ((l.MULTI_ADS_LEARN_MORE_TEXT = p),
      (l.getSimplifiedMultiAdsHelpText = f),
      (l.shouldRenderContextualDiscoveryAdsComponent = g),
      (l.shouldRenderContextualDiscoveryAdsComponentCheckboxOn = h),
      (l.loadAdsContextualDiscoveryAdsEligibilitySetting = b),
      (l.isAccountEligibleForContextualDiscoveryAdsDefaultOnExperience = v),
      (l.shouldAccountGrandfather = S),
      (l.shouldAccountMapiDefaultOn = R),
      (l.isGBGIMAdvertiser = L),
      (l.shouldStickyOptOut = E),
      (l.isAdGroupFromPowerEditor = k),
      (l.isThirdPartyAppDefaultOn = I),
      (l.isAccountEligibleForContextualDiscoveryAdsExperience = T),
      (l.fetchLoggingMessage = D),
      (l.isDuplicateFlow = x));
  },
  226,
);
