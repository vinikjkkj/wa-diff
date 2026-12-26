__d(
  "AdsAIContextPathUtils",
  [],
  function (t, n, r, o, a, i) {
    var e = "/adsmanager",
      l = "/billing_hub",
      s = "/business-support-home",
      u = "/latest",
      c = "/latest/insights/object_insights",
      d = "/latest/consolidatedad/",
      m = "/latest/automated_ads_creation/",
      p = "/latest/ads-experiments/",
      _ = "/latest/ads-experiments/results/list/",
      f = "/latest/ads-experiments/split-test-setup/",
      g = "/latest/ads-experiments/split-test-results/",
      h = "/latest/instant_ads/",
      y = "/latest/boost_post_creation/",
      C = "/latest/boost_event_creation/",
      b = "/latest/boost_instagram_media_creation/",
      v = "/latest/boost_story_creation/",
      S = "/latest/boost_ab_test_creation/",
      R = "/latest/boost_automotive_inventory_creation/",
      L = "/latest/boost_integrated_business_creation/",
      E = "/latest/boost_catalog_sales_creation/",
      k = "all_promotions",
      I = [p, _, f, g, h, y, C, b, v, S, R, L, E, d, m],
      T = "/manage/accounts",
      D = "/manage/campaigns",
      x = "/manage/adsets",
      $ = "/manage/ads",
      P = "/manage/creation_package",
      N = "/manage/simple_create",
      M = "/insights",
      w = "/edit",
      A = "/edit/standalone",
      F = "/history",
      O = "/reporting",
      B = "/audiences",
      W = "/manage/advertising_settings",
      q = "/manage/ad_account_settings";
    function U() {
      return new URL(window.location.href);
    }
    function V() {
      var e = window.location.pathname;
      return I.some(function (t) {
        return e === t;
      });
    }
    ((i.ADS_MANAGER_BASE_PATHNAME = e),
      (i.BILLING_AND_PAYMENTS_BASE_PATHNAME = l),
      (i.BUSINESS_SUPPORT_HOME_BASE_PATHNAME = s),
      (i.META_BUSINESS_SUITE_BASE_PATHNAME = u),
      (i.META_BUSINESS_SUITE_OBJECT_INSIGHTS_PATHNAME = c),
      (i.FACEBOOK_ALL_ADS_SECTION = k),
      (i.ACCOUNT_OVERVIEW_PATHNAME = T),
      (i.L3_PATHNAME = D),
      (i.L2_PATHNAME = x),
      (i.L1_PATHNAME = $),
      (i.CREATION_PACKAGE_PATHNAME = P),
      (i.SIMPLE_CREATE_PATHNAME = N),
      (i.INSIGHTS_TERMINAL_PATHNAME = M),
      (i.EDIT_TERMINAL_PATHNAME = w),
      (i.STANDALONE_EDIT_TERMINAL_PATHNAME = A),
      (i.HISTORY_TERMINAL_PATHNAME = F),
      (i.ADS_REPORTING_PATHNAME = O),
      (i.AUDIENCES_PATHNAME = B),
      (i.ADVERTISING_SETTINGS_PATHNAME = W),
      (i.AD_ACCOUNT_SETTINGS_PATHNAME = q),
      (i.getURLParams = U),
      (i.getShouldHideL4SelectorOnMBS = V));
  },
  66,
);
