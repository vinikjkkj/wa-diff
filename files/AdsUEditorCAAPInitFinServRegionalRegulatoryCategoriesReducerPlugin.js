__d(
  "AdsUEditorCAAPInitFinServRegionalRegulatoryCategoriesReducerPlugin",
  [
    "AdsCAAPInitFinServRegionalRegulatoryCategoriesActionFlux",
    "AdsCampaignRecordAccessors",
    "AdsMutators",
    "AdsRegionalRegulatedCategory",
    "AdsUEditorCampaignReducerUtils",
    "CAAPRegulationUtils",
    "adsFinservLocationUtils",
    "duplicateTaiwanFinservBeneficiaryAndPayerFromTaiwanUniversalMutator",
    "immutable",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
        reduce: o("AdsUEditorCampaignReducerUtils").createReducer(
          {},
          function (e, t) {
            var n = t.campaignCAAPRegulationsSeparated,
              a = t.campaignIDs,
              i = t.declarationType,
              l = t.defaultBeneficiaryPayerIDs;
            return o("AdsMutators").mutateEach(e, a, function (e) {
              var t,
                a,
                s,
                u,
                c,
                d,
                m =
                  (t =
                    (a = n.find(function (t) {
                      var n = t.campaignID;
                      return n === e.id;
                    })) == null
                      ? void 0
                      : a.regulations) != null
                    ? t
                    : [],
                p = o("CAAPRegulationUtils")
                  .getSelfDeclarationRegulations(m, i)
                  .map(function (e) {
                    return e.regulationType;
                  }),
                _ = new Set(e.regional_regulated_categories),
                f = p.every(function (e) {
                  return _.has(e);
                });
              if (f) return e;
              var g =
                  (s =
                    (u = e.regional_regulated_categories) == null
                      ? void 0
                      : u.toArray()) != null
                    ? s
                    : [],
                h = new Set([].concat(g, p)),
                y = babelHelpers.extends(
                  {},
                  (c =
                    (d = e.regional_regulation_identities) == null
                      ? void 0
                      : d.toObject()) != null
                    ? c
                    : {},
                );
              for (var C of o(
                "adsFinservLocationUtils",
              ).getRegulationIdentitiesFieldsByRegulatedCategories(p))
                y[C] == null && l[C] != null && (y[C] = l[C]);
              var b = o("AdsMutators").chain(
                r(
                  "AdsCampaignRecordAccessors",
                ).regional_regulated_categories.set(r("immutable").List(h)),
                r(
                  "AdsCampaignRecordAccessors",
                ).regional_regulation_identities.set(r("immutable").fromJS(y)),
              )(e);
              return p.includes(
                r("AdsRegionalRegulatedCategory").TAIWAN_FINSERV,
              )
                ? o(
                    "duplicateTaiwanFinservBeneficiaryAndPayerFromTaiwanUniversalMutator",
                  ).duplicateTaiwanFinservBeneficiaryAndPayerFromTaiwanUniversalMutator(
                    b,
                  )
                : b;
            });
          },
          o("AdsCAAPInitFinServRegionalRegulatoryCategoriesActionFlux")
            .actionType,
        ),
      },
      s = e;
    l.default = s;
  },
  98,
);
