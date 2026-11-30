__d(
  "AdsUEditorFinservRemoveRegionalRegulatoryCategoriesReducerPlugin",
  [
    "AdsCampaignRecordAccessors",
    "AdsFinservRemoveRegionalRegulatoryCategoriesActionFlux",
    "AdsMutators",
    "AdsUEditorCampaignReducerUtils",
    "adsFinservLocationUtils",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
          {},
          function (e, t) {
            return o("AdsMutators").mutateEach(e, t.campaignIDs, function (e) {
              var n;
              if (e.regional_regulated_categories == null) return e;
              var a = new Set(t.categories),
                i = (
                  (n = e.regional_regulated_categories) != null ? n : []
                ).filter(function (e) {
                  return !a.has(e);
                }),
                l = new Set(
                  o(
                    "adsFinservLocationUtils",
                  ).getRegulationIdentitiesFieldsByRegulatedCategories(
                    Array.from(i),
                  ),
                ),
                s = o("adsFinservLocationUtils")
                  .getRegulationIdentitiesFieldsByRegulatedCategories(
                    Array.from(a),
                  )
                  .filter(function (e) {
                    return !l.has(e);
                  }),
                u = s.reduce(function (e, t) {
                  return e == null ? void 0 : e.set(t, null);
                }, e.regional_regulation_identities);
              return i.size === 0
                ? o("AdsMutators").chain(
                    r(
                      "AdsCampaignRecordAccessors",
                    ).regional_regulated_categories.set(r("immutable").List()),
                    r(
                      "AdsCampaignRecordAccessors",
                    ).regional_regulation_identities.set(
                      r("immutable").fromJS({}),
                    ),
                  )(e)
                : o("AdsMutators").chain(
                    r(
                      "AdsCampaignRecordAccessors",
                    ).regional_regulated_categories.set(r("immutable").List(i)),
                    r(
                      "AdsCampaignRecordAccessors",
                    ).regional_regulation_identities.set(u),
                  )(e);
            });
          },
          o("AdsFinservRemoveRegionalRegulatoryCategoriesActionFlux")
            .actionType,
        ),
      },
      s = e;
    l.default = s;
  },
  98,
);
