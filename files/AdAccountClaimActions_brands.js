__d(
  "AdAccountClaimActions.brands",
  [
    "AdsDataAtom",
    "AppConstants.brands",
    "AppLogger.brands",
    "BizKitSettingsClientFalcoEvent",
    "BrandAdAccountAPIConverter.brands",
    "BusinessManagerGraphAPI.brands",
    "ErrorAPIConverter.brands",
    "GenericAssetMutationEvents.brands",
    "dispatchUnifiedNavigationScopeChangeAction",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e;
    function s(t, n, a) {
      (o("GenericAssetMutationEvents.brands").startUpdateRequest(
        t,
        n,
        r("AppConstants.brands").ASSET_TYPE.AD_ACCOUNT,
      ),
        (e || (e = r("AdsDataAtom"))).handleUpdateFromViewAction({
          type: r("AppConstants.brands").AD_ACCOUNT_ACTION.CLAIM_START,
          brandID: t,
          adAccountID: n,
        }),
        r("BizKitSettingsClientFalcoEvent").log(function () {
          return {
            event_name: "unified_add_asset_claim_asset_start",
            flow_source: "business_manager",
            flow_type: "claim_asset",
            asset_type_override: "ad-account",
            asset_id_from_client: n,
            business_id: t,
          };
        }));
      var l = o("BrandAdAccountAPIConverter.brands").getDAOParamsForClaim(
        n,
        function (e) {
          return c(t, n, a, e);
        },
      );
      r("promiseDone")(
        o("BusinessManagerGraphAPI.brands")
          .get(i.id)
          .object("brand", t)
          .edge("owned_ad_accounts")
          .post(l),
        function (e) {
          return u(t, n, e);
        },
        function (e) {
          return c(t, n, a, e);
        },
      );
    }
    function u(t, n, a) {
      (r("AppLogger.brands").logForAnalytics(
        r("AppLogger.brands").CATEGORY.AD_ACCOUNTS,
        "ad_account_claim_success",
        { brandID: t, adAccountID: n },
      ),
        r("BizKitSettingsClientFalcoEvent").log(function () {
          return {
            event_name: "unified_add_asset_claim_asset_success",
            flow_source: "business_manager",
            flow_type: "claim_asset",
            asset_type_override: "ad-account",
            asset_id_from_client: n,
            business_id: t,
          };
        }),
        (e || (e = r("AdsDataAtom"))).handleUpdateFromViewAction({
          type: r("AppConstants.brands").AD_ACCOUNT_ACTION.CLAIM_SUCCESS,
          brandID: t,
          adAccountID: n,
          status: a.access_status,
        }),
        r("dispatchUnifiedNavigationScopeChangeAction")(t, null, {
          localScopeID: n,
          localScopeType: "ad-account",
        }),
        o("GenericAssetMutationEvents.brands").succeedUpdateRequest(
          t,
          n,
          r("AppConstants.brands").ASSET_TYPE.AD_ACCOUNT,
        ));
    }
    function c(t, n, a, i) {
      var l = o("ErrorAPIConverter.brands").fromAPI(i).msg;
      (r("AppLogger.brands").logForAnalytics(
        r("AppLogger.brands").CATEGORY.ERROR,
        "ad_account_claim_failure",
        { brandID: t, errorMessage: l },
      ),
        r("BizKitSettingsClientFalcoEvent").log(function () {
          return {
            event_name: "unified_add_asset_claim_asset_failure",
            flow_source: "business_manager",
            flow_type: "claim_asset",
            asset_type_override: "ad-account",
            asset_id_from_client: n,
            business_id: t,
            extra_information: { error_message: l },
          };
        }),
        (e || (e = r("AdsDataAtom"))).handleUpdateFromViewAction({
          type: r("AppConstants.brands").AD_ACCOUNT_ACTION.CLAIM_ERROR,
          brandID: t,
          adAccountID: n,
          errorMessage: l,
          errorObject: i,
        }),
        o("GenericAssetMutationEvents.brands").failUpdateRequest(
          t,
          n,
          r("AppConstants.brands").ASSET_TYPE.AD_ACCOUNT,
        ));
    }
    l.startClaimAdAccount = s;
  },
  98,
);
