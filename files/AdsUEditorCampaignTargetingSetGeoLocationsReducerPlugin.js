__d(
  "AdsUEditorCampaignTargetingSetGeoLocationsReducerPlugin",
  [
    "AdsAPICampaignRecord",
    "AdsCampaignRecordAccessors",
    "AdsCommonTargetingApiTransformer",
    "AdsMutators",
    "AdsUEditorCampaignGroupAdObjectsUtils",
    "AdsUEditorCampaignSelectors",
    "AdsUEditorCampaignTargetingReducerUtils",
    "AdsUEditorCampaignTargetingSetGeoLocationsActionFlux",
    "AdsUEditorMessagingDestinationUtils",
    "CTXDaypartingOnAMUtils",
    "adsDSABeneficiaryAndPayorAutofillValuesSelector",
    "isEmpty",
    "maybeUpdateCampaignDSASpec",
    "maybeUpdateCampaignRegulationsSpec",
    "trimObject",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = r("AdsAPICampaignRecord").getSpec().targeting.getSpec().geo_locations,
      u = r("AdsAPICampaignRecord")
        .getSpec()
        .targeting.getSpec().excluded_geo_locations,
      c = {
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
          function (t, n, a) {
            var i = a.autofillValues,
              l = a.campaignGroupMap,
              c = a.objectiveMap;
            return n.campaignIDs == null || n.hostID == null
              ? t
              : o("AdsMutators").mutateEach(t, n.campaignIDs, function (t, a) {
                  var d, m, p;
                  if (n.removeExcludedCityRadii === !0) {
                    var _,
                      f =
                        (_ = t.targeting) == null ||
                        (_ = _.excluded_geo_locations) == null
                          ? void 0
                          : _.cities;
                    return f == null ||
                      !f.some(function (e) {
                        var t = e.get("radius");
                        return typeof t == "number" && t > 0;
                      })
                      ? t
                      : r(
                          "AdsCampaignRecordAccessors",
                        ).targeting.excluded_geo_locations.cities.set(
                          f.map(function (e) {
                            var t = e.get("radius");
                            return typeof t == "number" && t > 0
                              ? e.set("radius", 0)
                              : e;
                          }),
                          t,
                        );
                  }
                  var g = t,
                    h = r("trimObject")(
                      o(
                        "AdsCommonTargetingApiTransformer",
                      ).getGeoLocationApiSpec(n.geoLocations, !1),
                    ),
                    y = r("trimObject")(
                      o(
                        "AdsCommonTargetingApiTransformer",
                      ).getGeoLocationApiSpec(n.excludedGeoLocations, !0),
                    );
                  (n.applyToGeoInclusionOnly === !0
                    ? (g = o("AdsMutators").chain(
                        (e || (e = r("isEmpty")))(h)
                          ? r("AdsCampaignRecordAccessors").targeting
                              .geo_locations.delete
                          : r(
                              "AdsCampaignRecordAccessors",
                            ).targeting.geo_locations.set(new s(h)),
                      )(t))
                    : (g = o("AdsMutators").chain(
                        (e || (e = r("isEmpty")))(h)
                          ? r("AdsCampaignRecordAccessors").targeting
                              .geo_locations.delete
                          : r(
                              "AdsCampaignRecordAccessors",
                            ).targeting.geo_locations.set(new s(h)),
                        (e || (e = r("isEmpty")))(y)
                          ? r("AdsCampaignRecordAccessors").targeting
                              .excluded_geo_locations.delete
                          : r(
                              "AdsCampaignRecordAccessors",
                            ).targeting.excluded_geo_locations.set(new u(y)),
                      )(t)),
                    (g = r("maybeUpdateCampaignRegulationsSpec")(g, {
                      excludedLocations: y,
                      includedLocations: h,
                    })),
                    (g = r("maybeUpdateCampaignDSASpec")(g, {
                      defaultDSABeneficiary: i.beneficiary,
                      defaultDSAPayor: i.payor,
                      locationApiSpec:
                        (d = g.targeting) == null ||
                        (d = d.geo_locations) == null
                          ? void 0
                          : d.toJS(),
                    })));
                  var C =
                      (m = g.targeting) == null || (m = m.geo_locations) == null
                        ? void 0
                        : m.toJS(),
                    b =
                      (p = t.targeting) == null || (p = p.geo_locations) == null
                        ? void 0
                        : p.toJS(),
                    v = o(
                      "AdsUEditorMessagingDestinationUtils",
                    ).mayBeUpdateCampaignOptimizationGoalForCTXTargetingEPD(g, {
                      campaignID: a,
                      objectiveMap: c,
                      previouslySelectedLocations: b,
                      selectedLocations: C,
                    });
                  return (
                    (g =
                      v.optimization_goal === g.optimization_goal
                        ? v
                        : o(
                            "CTXDaypartingOnAMUtils",
                          ).clearCTXDaypartingForIneligibleGoal(
                            v,
                            c.get(a),
                            l.get(a),
                            n.hostID,
                          )),
                    g
                  );
                });
          },
          o("AdsUEditorCampaignTargetingSetGeoLocationsActionFlux").actionType,
        ),
      },
      d = c;
    l.default = d;
  },
  98,
);
