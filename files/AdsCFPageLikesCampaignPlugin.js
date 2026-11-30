__d(
  "AdsCFPageLikesCampaignPlugin",
  [
    "AdsAPICampaignGroupRecordUtils",
    "AdsAPIObjectives",
    "AdsAPITargetFields",
    "AdsAccountStore",
    "AdsCFCampaignUtils",
    "AdsCFDefaultCampaignPlugin",
    "AdsCFPageDestinationProviderStore",
    "AdsCreationDestinationPageDestinationDataLoadedDataActionFlux",
    "AdsDataAtom",
    "AdsPageBatchLoadedDataActionFlux",
    "AdsPageStore",
    "AdsPromotablePageListBatchLoadedDataActionFlux",
    "AdsSmartDefaultPageUtils",
    "AdsTargetingAccountControlInfoLoadedActionFlux",
    "AdsTargetingAccountControlInfoUtils",
    "AdsTargetingDefaultUtils",
    "AdsUEditorCampaignSetPageIdDataActionFlux",
    "AdsValidOptimizationSubEventsLoadedActionFlux",
    "AdsValidOptimizationSubEventsSelector",
    "AdsValidationConsts",
    "adsCFGetDefaultPageUIState_HACK",
    "isFalsey",
    "isTruthy",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(e) {
      var t = r("AdsValidationConsts").minAge,
        n =
          r("isFalsey")(e) || e > r("AdsValidationConsts").maxAge
            ? r("AdsValidationConsts").minAgeDefault
            : e;
      return Math.max(n, t);
    }
    function u(e, t, n, a) {
      var i,
        l =
          o("AdsTargetingDefaultUtils").getDefaultLocation(
            n,
            t.business_country_code,
          ) || void 0;
      return c.__mergeTargetingWithNewDefault(
        e,
        babelHelpers.extends(
          {},
          l,
          ((i = {}),
          (i[r("AdsAPITargetFields").EXCLUDED_CONNECTIONS] = [
            { id: a.id, name: a.name },
          ]),
          (i[r("AdsAPITargetFields").AGE_MIN] = s(n.minimum_age)),
          i),
        ),
        t,
      );
    }
    var c = babelHelpers.extends({}, r("AdsCFDefaultCampaignPlugin"), {
        type: "campaign",
        key: "page-likes",
        pivots: { objective: r("AdsAPIObjectives").PAGE_LIKES },
        getAsyncDefaultSpecGenerationActions: function () {
          return new Set(
            [
              o("AdsUEditorCampaignSetPageIdDataActionFlux").actionType,
              o("AdsCreationDestinationPageDestinationDataLoadedDataActionFlux")
                .actionType,
              o("AdsPageBatchLoadedDataActionFlux").actionType,
              o("AdsPromotablePageListBatchLoadedDataActionFlux").actionType,
            ].concat(
              r(
                "AdsCFDefaultCampaignPlugin",
              ).getAsyncDefaultSpecGenerationActions(),
              [
                o("AdsValidOptimizationSubEventsLoadedActionFlux").actionType,
                r("AdsTargetingAccountControlInfoLoadedActionFlux").actionType,
              ],
            ),
          );
        },
        calculateDependencies: function (n, a) {
          var t,
            i = o("AdsSmartDefaultPageUtils").getPageIDForPromotedObject(
              n,
              r("adsCFGetDefaultPageUIState_HACK")(),
            ),
            l = r("AdsValidOptimizationSubEventsSelector")(),
            s = o("AdsAPICampaignGroupRecordUtils").getBuyingType(a),
            u = Array.from(
              ((t = a == null ? void 0 : a.special_ad_categories) != null
                ? t
                : []
              ).values(),
            );
          if (r("isFalsey")(i))
            return {
              buyingType: s,
              validOptimizationSubEventsByObjective: l,
              regulatedCategories: u,
            };
          (e || (e = r("AdsDataAtom"))).waitFor([
            r("AdsPageStore").getDispatchToken(),
          ]);
          var c = r("AdsPageStore").getLoadObject(i).getValue();
          e.waitFor([
            r("AdsCFPageDestinationProviderStore").getDispatchToken(),
            r("AdsAccountStore").getDispatchToken(),
          ]);
          var d = r("AdsCFPageDestinationProviderStore").getState().get(i),
            m = d.getValue() || void 0;
          return {
            account: r("AdsAccountStore").getSelectedAccount().getValue(),
            buyingType: s,
            destination: m,
            page: c,
            validOptimizationSubEventsByObjective: l,
            regulatedCategories: u,
          };
        },
        mergeDependenciesToCampaign: function (t, n) {
          var e = n.account,
            a = n.buyingType,
            i = n.destination,
            l = n.page,
            s = n.regulatedCategories,
            c = o("AdsCFCampaignUtils").setPageIDForPromotedObject(t, l);
          return (
            r("isTruthy")(c.saved_audience_id) ||
              (l && l.id && i && e && (c = u(c, e, i, l)),
              (c = o(
                "AdsCFCampaignUtils",
              ).maybeApplyAdvantageAudienceCampaignMutations(c, s, a)),
              (c = o(
                "AdsTargetingAccountControlInfoUtils",
              ).maybeApplyDefaultBusinessConstraints(e, c, s))),
            c
          );
        },
      }),
      d = c;
    l.default = d;
  },
  98,
);
