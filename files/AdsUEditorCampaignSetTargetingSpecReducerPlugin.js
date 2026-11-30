__d(
  "AdsUEditorCampaignSetTargetingSpecReducerPlugin",
  [
    "AdsAPICampaignRecord",
    "AdsAPITargetFields",
    "AdsCampaignRecordAccessors",
    "AdsEmptyValue",
    "AdsMutators",
    "AdsPlacementTargetingFields",
    "AdsUEditorCampaignGroupAdObjectsUtils",
    "AdsUEditorCampaignSelectors",
    "AdsUEditorCampaignSetTargetingSpecActionFlux",
    "AdsUEditorCampaignTargetingReducerUtils",
    "AdsUEditorMessagingDestinationUtils",
    "CTXDaypartingOnAMUtils",
    "ODS",
    "adsDSABeneficiaryAndPayorAutofillValuesSelector",
    "isEmpty",
    "mapObject",
    "maybeUpdateCampaignDSASpec",
    "maybeUpdateCampaignRegulationsSpec",
    "whitelistObjectKeys",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c = r("AdsAPICampaignRecord").getSpec().targeting,
      d = {
        reduce: o("AdsUEditorCampaignTargetingReducerUtils").createReducer(
          {
            autofillValues: o("adsDSABeneficiaryAndPayorAutofillValuesSelector")
              .adsDSABeneficiaryAndPayorAutofillValuesSelector,
            campaignGroupMap: o(
              "AdsUEditorCampaignSelectors",
            ).adObjectsList.mapTransform(
              o("AdsUEditorCampaignGroupAdObjectsUtils").getCampaignGroup,
            ),
            objectiveMap: o(
              "AdsUEditorCampaignSelectors",
            ).adObjectsList.mapTransform(
              o("AdsUEditorCampaignGroupAdObjectsUtils").getObjective,
            ),
          },
          function (e, t, n) {
            var a = n.autofillValues,
              i = n.campaignGroupMap,
              l = n.objectiveMap;
            t.targetingSpecDiff != null && m(t.targetingSpecDiff);
            var d = t.campaignIDs.reduce(function (e, n, o) {
              var a = (s || (s = r("mapObject")))(
                t.targetingBulkSpec,
                function (e) {
                  return e instanceof r("AdsEmptyValue")
                    ? void 0
                    : e.getValueForIndex(o);
                },
              );
              return ((e[n] = a), e);
            }, {});
            return o("AdsMutators").mutateEach(
              e,
              t.campaignIDs,
              function (e, n) {
                var s,
                  m,
                  p,
                  _,
                  f,
                  g,
                  h,
                  y = (s = e.targeting) != null ? s : {},
                  C = r("whitelistObjectKeys")(
                    y,
                    [].concat(r("AdsPlacementTargetingFields"), [
                      r("AdsAPITargetFields").IS_WHATSAPP_DESTINATION_AD,
                      r("AdsAPITargetFields").PRODUCT_AUDIENCE_SPECS,
                      r("AdsAPITargetFields").EXCLUDED_PRODUCT_AUDIENCE_SPECS,
                    ]),
                  ),
                  b = d[n];
                Object.values(r("AdsAPITargetFields")).forEach(function (e) {
                  (u || (u = r("isEmpty")))(b[e]) && delete b[e];
                });
                var v = babelHelpers.extends(
                    {},
                    r("whitelistObjectKeys")(y, [
                      r("AdsAPITargetFields").PLACE_PAGE_SET_IDS,
                    ]),
                    b,
                    C,
                  ),
                  S =
                    ((m = v[r("AdsAPITargetFields").WHATSAPP_POSITIONS]) == null
                      ? void 0
                      : m.includes("marketing_messages")) === !0,
                  R =
                    S || v[r("AdsAPITargetFields").SUBSCRIBER_UNIVERSE] != null,
                  L = R ? y[r("AdsAPITargetFields").SUBSCRIBER_UNIVERSE] : null;
                L != null
                  ? (v[r("AdsAPITargetFields").SUBSCRIBER_UNIVERSE] = L.toJS())
                  : delete v[r("AdsAPITargetFields").SUBSCRIBER_UNIVERSE];
                var E = o("AdsMutators").chain(
                  r("AdsCampaignRecordAccessors").targeting.set(new c(v)),
                )(e);
                ((E = r("maybeUpdateCampaignDSASpec")(E, {
                  defaultDSABeneficiary: a.beneficiary,
                  defaultDSAPayor: a.payor,
                  locationApiSpec:
                    (p = E.targeting) == null || (p = p.geo_locations) == null
                      ? void 0
                      : p.toJS(),
                })),
                  (E = r("maybeUpdateCampaignRegulationsSpec")(E, {
                    excludedLocations:
                      (_ = E.targeting) == null ||
                      (_ = _.excluded_geo_locations) == null
                        ? void 0
                        : _.toJS(),
                    includedLocations:
                      (f = E.targeting) == null || (f = f.geo_locations) == null
                        ? void 0
                        : f.toJS(),
                  })));
                var k =
                    (g = E.targeting) == null || (g = g.geo_locations) == null
                      ? void 0
                      : g.toJS(),
                  I =
                    (h = e.targeting) == null || (h = h.geo_locations) == null
                      ? void 0
                      : h.toJS(),
                  T = o(
                    "AdsUEditorMessagingDestinationUtils",
                  ).mayBeUpdateCampaignOptimizationGoalForCTXTargetingEPD(E, {
                    campaignID: n,
                    objectiveMap: l,
                    previouslySelectedLocations: I,
                    selectedLocations: k,
                  });
                return (
                  (E =
                    T.optimization_goal === E.optimization_goal
                      ? T
                      : o(
                          "CTXDaypartingOnAMUtils",
                        ).clearCTXDaypartingForIneligibleGoal(
                          T,
                          l.get(n),
                          i.get(n),
                          t.hostID,
                        )),
                  E
                );
              },
            );
          },
          o("AdsUEditorCampaignSetTargetingSpecActionFlux").actionType,
        ),
      };
    function m(t) {
      Object.keys(t).forEach(function (t) {
        (e || (e = o("ODS"))).bumpEntityKey(
          511,
          "obc.www.all",
          "targetingSpecDiff." + t,
        );
      });
    }
    var p = d;
    l.default = p;
  },
  98,
);
