__d(
  "AdsCFEventResponsesCampaignPlugin",
  [
    "AdsAPICampaignGroupRecordUtils",
    "AdsAPIObjectives",
    "AdsAccountStore",
    "AdsCFCampaignUtils",
    "AdsCFDefaultCampaignPlugin",
    "AdsCFWebsiteDestinationProvider",
    "AdsCreationDestinationWebsiteDestinationDataLoadedDataActionFlux",
    "AdsDataAtom",
    "AdsSelectorUtils",
    "AdsTargetingAccountControlInfoLoadedActionFlux",
    "AdsTargetingAccountControlInfoUtils",
    "AdsTargetingDefaultUtils",
    "AdsValidOptimizationSubEventsLoadedActionFlux",
    "AdsValidOptimizationSubEventsSelector",
    "URIInitDataUtil",
    "WebsiteDestinationDataStoreKey",
    "isFalsey",
    "isStringNullOrEmpty",
    "isTruthy",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = babelHelpers.extends({}, r("AdsCFDefaultCampaignPlugin"), {
        type: "campaign",
        key: "event-responses",
        pivots: { objective: r("AdsAPIObjectives").EVENT_RESPONSES },
        getAsyncDefaultSpecGenerationActions: function () {
          return new Set([
            o(
              "AdsCreationDestinationWebsiteDestinationDataLoadedDataActionFlux",
            ).actionType,
            o("AdsValidOptimizationSubEventsLoadedActionFlux").actionType,
            r("AdsTargetingAccountControlInfoLoadedActionFlux").actionType,
          ]);
        },
        calculateDependencies: function (n, a) {
          var t,
            i,
            l = o("URIInitDataUtil").getDefaultDestinationID();
          if (l != null) {
            var u = "https://www.facebook.com/events/" + l + "/";
            ((s || (s = r("AdsDataAtom"))).waitFor([
              r("AdsCFWebsiteDestinationProvider")
                .toFluxStore()
                .getDispatchToken(),
            ]),
              (i =
                r("AdsCFWebsiteDestinationProvider")
                  .toFluxStore()
                  .getState()
                  .get(
                    new (r("WebsiteDestinationDataStoreKey"))({
                      websiteURL: u,
                    }),
                  )
                  .getValue() || void 0));
          }
          (s || (s = r("AdsDataAtom"))).waitFor(
            (e || (e = o("AdsSelectorUtils"))).getStoreDispatchTokens([
              r("AdsAccountStore").getSelectedAccount,
            ]),
          );
          var c = r("AdsValidOptimizationSubEventsSelector")(),
            d = o("AdsAPICampaignGroupRecordUtils").getBuyingType(a),
            m = Array.from(
              ((t = a == null ? void 0 : a.special_ad_categories) != null
                ? t
                : []
              ).values(),
            );
          return {
            account: r("AdsAccountStore").getSelectedAccount().getValue(),
            buyingType: d,
            event: i,
            validOptimizationSubEventsByObjective: c,
            regulatedCategories: m,
          };
        },
        mergeDependenciesToCampaign: function (n, a) {
          var t = a.account,
            i = a.buyingType,
            l = a.event,
            c = a.regulatedCategories;
          (s || (s = r("AdsDataAtom"))).waitFor(
            (e || (e = o("AdsSelectorUtils"))).getStoreDispatchTokens([
              r("AdsAccountStore").getSelectedAccount,
            ]),
          );
          var d = n;
          return (
            l &&
              t &&
              r("isFalsey")(d.saved_audience_id) &&
              (d = u._setEventBasedTargeting(d, t, l)),
            (d = o(
              "AdsCFCampaignUtils",
            ).maybeApplyAdvantageAudienceCampaignMutations(d, c, i)),
            (d = o(
              "AdsTargetingAccountControlInfoUtils",
            ).maybeApplyDefaultBusinessConstraints(t, d, c)),
            d
          );
        },
        _setEventBasedTargeting: function (t, n, a) {
          var e =
              o("AdsTargetingDefaultUtils").getDefaultLocation(
                a,
                n.business_country_code,
              ) || void 0,
            i = a.id,
            l = a.is_admin,
            s = l === void 0 ? !1 : l,
            c = a.name,
            d = [];
          return (
            r("isTruthy")(i) &&
              !r("isStringNullOrEmpty")(c) &&
              s &&
              (d = [{ id: i, name: c }]),
            u.__mergeTargetingWithNewDefault(
              t,
              babelHelpers.extends({}, e, { excluded_connections: d }),
              n,
            )
          );
        },
      }),
      c = u;
    l.default = c;
  },
  98,
);
