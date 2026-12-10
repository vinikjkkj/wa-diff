__d(
  "PartnershipAdsHubContentPageDetailModal.entrypoint",
  [
    "JSResourceForInteraction",
    "PartnershipAdsHubContentPageDetailModalQuery$Parameters",
    "PartnershipAdsHubContentPageDetailViewProfilesRowQuery$Parameters",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
      getPreloadProps: function (t) {
        var e = t.businessID,
          r = t.demoMode,
          o = r === void 0 ? !1 : r,
          a = t.isContentPage,
          i = a === void 0 ? !1 : a,
          l = t.routeParams,
          s = l.selected_business_ig_user_id,
          u = l.selected_business_page_id,
          c = l.selected_content_id,
          d = l.selected_list_id;
        return {
          queries: {
            PartnershipAdsHubContentPageDetailModalQueryReference: {
              options: { fetchPolicy: "store-or-network" },
              parameters: n(
                "PartnershipAdsHubContentPageDetailModalQuery$Parameters",
              ),
              variables: {
                businessAssetFBPageID: u,
                businessAssetIGUserID: s,
                businessID: e,
                contentID: c,
                contentListID: d,
                demoMode: o,
                isContentPage: i,
              },
            },
            PartnershipAdsHubContentPageDetailViewProfilesRowQueryReference: {
              options: { fetchPolicy: "store-or-network" },
              parameters: n(
                "PartnershipAdsHubContentPageDetailViewProfilesRowQuery$Parameters",
              ),
              variables: {
                businessAssetFBPageID: u,
                businessAssetIGUserID: s,
                businessID: e,
                contentID: c,
                isContentPage: i,
              },
            },
          },
        };
      },
      root: r("JSResourceForInteraction")(
        "PartnershipAdsHubContentPageDetailModal.react",
      ).__setRef("PartnershipAdsHubContentPageDetailModal.entrypoint"),
    };
    l.default = e;
  },
  98,
);
