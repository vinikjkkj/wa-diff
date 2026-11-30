__d(
  "AdsRegulatedCategoryValidationClientUtils",
  [
    "AdsPlacementAPISpecReaderUtils",
    "AdsRegulatedCategoryConvertAdproRegulatedCategory",
    "AsyncRequest",
    "AutomatedShoppingAdsConstants",
    "XAdsSAFRTargetSpecValidationAsyncController",
    "adsGetProductAudienceSpecsFromTargetingSpecJS",
    "adsPlacementAPISpecReaderConvertCampaignRecordToPlacementSpec",
    "adsSetProductAudienceSpecsToTargetingJS",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = r("XAdsSAFRTargetSpecValidationAsyncController").getURIBuilder();
    function s(t, n, a, i, l, s) {
      var c = e
          .setInt("ad_account_id", t)
          .setEnumKeyset(
            "regulated_categories",
            o(
              "AdsRegulatedCategoryConvertAdproRegulatedCategory",
            ).adproRegulatedCategoryConvertAdsRegulatedCategory(a),
          )
          .setEnumKeyset("regulated_category_countries", l)
          .getURI(),
        d = { campaigns_data: u(n) },
        m = new (r("AsyncRequest"))(c)
          .setMethod("POST")
          .setData(d)
          .setHandler(function (e) {
            i(e.getPayload());
          });
      (s != null && m.setFinallyHandler(s), m.send());
    }
    function u(e) {
      return e.map(function (e) {
        var t,
          n = babelHelpers.extends({}, e.record.targeting.toJS());
        n.excluded_product_audience_specs = p(
          n.excluded_product_audience_specs,
        );
        var o = r("adsGetProductAudienceSpecsFromTargetingSpecJS")(n),
          a =
            o != null
              ? r("adsSetProductAudienceSpecsToTargetingJS")(n, p(o))
              : n;
        return {
          id: e.id,
          target_spec: JSON.stringify(a),
          targeting_as_signal:
            (t = e.record.targeting_as_signal) != null ? t : null,
        };
      });
    }
    function c(e) {
      var t = e.map(function (e) {
        return {
          id: e.id,
          savedAudience: e.record.saved_audience,
          savedAudienceID: e.record.saved_audience_id,
        };
      });
      return t
        .filter(function (e) {
          return e.savedAudience != null || e.savedAudienceID != null;
        })
        .map(function (e) {
          return e.id;
        });
    }
    function d(e) {
      var t = e.map(function (e) {
        return {
          id: e.id,
          existingCustomerBudgetPercentage:
            e.record.existing_customer_budget_percentage,
        };
      });
      return t
        .filter(function (e) {
          return (
            e.existingCustomerBudgetPercentage != null &&
            e.existingCustomerBudgetPercentage !==
              o("AutomatedShoppingAdsConstants")
                .EXISTING_CUSTOMERS_BUDGET_PERCENTAGE_FOR_HEC
          );
        })
        .map(function (e) {
          return e.id;
        });
    }
    function m(e) {
      return e
        .filter(function (e) {
          var t = o(
            "adsPlacementAPISpecReaderConvertCampaignRecordToPlacementSpec",
          ).convertCampaignRecordToPlacementSpec(e.record);
          return o("AdsPlacementAPISpecReaderUtils").isActivePosition(
            t,
            "messenger",
            "marketing_messages",
          );
        })
        .map(function (e) {
          return e.id;
        });
    }
    function p(e) {
      var t;
      return (t =
        e == null
          ? void 0
          : e.map(function (e) {
              var t, n, r, o;
              return babelHelpers.extends({}, e, {
                inclusions:
                  (t =
                    (n = e.inclusions) == null
                      ? void 0
                      : n.map(function (e) {
                          return {
                            retention_seconds: e.retention_seconds.toString(),
                            rule:
                              typeof e.rule == "string"
                                ? e.rule
                                : JSON.stringify(e.rule),
                          };
                        })) != null
                    ? t
                    : [],
                exclusions:
                  (r =
                    (o = e.exclusions) == null
                      ? void 0
                      : o.map(function (e) {
                          return {
                            retention_seconds: e.retention_seconds.toString(),
                            rule:
                              typeof e.rule == "string"
                                ? e.rule
                                : JSON.stringify(e.rule),
                          };
                        })) != null
                    ? r
                    : [],
              });
            })) != null
        ? t
        : [];
    }
    ((l.sendAsyncRequest = s),
      (l.getInvalidSavedAudianceCampaignIDs = c),
      (l.getInvalidExistingCustomerBudgetPercentageCampaignIDs = d),
      (l.getInvalidMessengerMarketingMessagesCampaignIDs = m),
      (l.processProductAudienceSpecsForXcontrollerInput = p));
  },
  98,
);
