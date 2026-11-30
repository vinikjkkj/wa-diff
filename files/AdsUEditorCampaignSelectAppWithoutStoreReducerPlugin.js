__d(
  "AdsUEditorCampaignSelectAppWithoutStoreReducerPlugin",
  [
    "AdsAppCustomConversionIdentityUtils",
    "AdsCampaignRecordAccessors",
    "AdsMutators",
    "AdsUEditorCampaignReducerUtils",
    "AdsUEditorCampaignSelectAppWithoutStoreActionFlux",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
          {},
          function (e, t) {
            return o("AdsMutators").mutateEach(e, t.campaignIDs, function (e) {
              var n,
                a,
                i,
                l,
                s = t.appData;
              if (s == null) return e;
              var u =
                  s.appID == null &&
                  o(
                    "AdsAppCustomConversionIdentityUtils",
                  ).hasAppCustomConversionRecordTarget(e)
                    ? (n = e.promoted_object) == null
                      ? void 0
                      : n.application_id
                    : s.appID,
                c = e;
              return (
                (c =
                  (a = r("AdsCampaignRecordAccessors").promoted_object) == null
                    ? void 0
                    : a.object_store_url.delete(c)),
                (c =
                  (i = r("AdsCampaignRecordAccessors").promoted_object) == null
                    ? void 0
                    : i.application_id.set(u, c)),
                (l = r("AdsCampaignRecordAccessors").promoted_object) == null
                  ? void 0
                  : l.object_store_urls.set(
                      r("immutable").List(s.objectStoreURLs),
                      c,
                    )
              );
            });
          },
          o("AdsUEditorCampaignSelectAppWithoutStoreActionFlux").actionType,
        ),
      },
      s = e;
    l.default = s;
  },
  98,
);
