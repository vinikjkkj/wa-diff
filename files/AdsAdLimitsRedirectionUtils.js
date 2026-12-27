__d(
  "AdsAdLimitsRedirectionUtils",
  [
    "AdsGenericFilter",
    "AdsGenericFilterField",
    "AdsGenericFilterFieldType",
    "AdsGenericFilterSet",
    "AdsManagerURIUtils",
    "AdsPERouterHelper",
    "URI",
    "XAdLimitsAllocToolControllerRouteBuilder",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(t, n) {
      var a = { act: t, focus_area: "ad_limits" };
      n != null && (a.selected_page_id = n);
      var i = o("AdsManagerURIUtils")
        .getAdsManagerURI("ads_manager", "ad_limits", a)
        .setPath("/adsmanager/manage/accounts");
      (e || (e = r("URI"))).goURIOnNewWindow(i);
    }
    function u(t, n) {
      var o = r("XAdLimitsAllocToolControllerRouteBuilder").buildURL({
        page_id: t != null ? t : void 0,
        act: n,
      });
      (e || (e = r("URI"))).goURIOnNewWindow(o);
    }
    function c(e) {
      r("AdsPERouterHelper")
        .getRouteBuilder()
        .clearAllSelectedIDs()
        .clearFilters()
        .filters(
          new (r("AdsGenericFilterSet"))([
            new (r("AdsGenericFilter"))(
              new (r("AdsGenericFilterField"))(
                "FUNDING_PAGE_ID",
                r("AdsGenericFilterFieldType").STRING,
              ),
              "EQUAL",
              e,
            ),
            new (r("AdsGenericFilter"))(
              new (r("AdsGenericFilterField"))(
                "ADGROUP_DELIVERY_STATUS",
                r("AdsGenericFilterFieldType").STRING_SET,
              ),
              "IN",
              ["active", "pending"],
            ),
          ]),
        )
        .section("L1")
        .navigate();
    }
    ((l.openAccountOverview = s),
      (l.openAllocationToolForPageAndAccount = u),
      (l.openAdsManagerTable = c));
  },
  98,
);
