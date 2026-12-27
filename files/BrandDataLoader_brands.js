__d(
  "BrandDataLoader.brands",
  [
    "AdsDataAtom",
    "AppConstants.brands",
    "AppLogger.brands",
    "AsyncTypedRequest",
    "BrandAPIConverter.brands",
    "BusinessManagerGraphAPI.brands",
    "XBusinessGetRelationAsyncControllerRouteBuilder",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = [
        "id",
        "name",
        "picture.type(square)",
        "eligible_app_id_for_ami_initiation",
        "sharing_eligibility_status",
        "timezone_id",
        "is_business_verification_eligible",
        "is_non_discrimination_certified",
        "is_tier_restricted",
        "is_tier_pending_compromise_review",
        "is_whatsapp_tech_provider",
        "whatsapp_business_manager_messaging_limit",
        "is_whatsapp_bsp",
        "qe_group_for_ami_brazil",
        "business_verification_directional_exp_bucket",
        "verification_status",
        "is_eligible_for_waba_sharing",
      ];
    function u(t) {
      ((e || (e = r("AdsDataAtom"))).handleUpdateFromViewAction({
        type: r("AppConstants.brands").BRAND_ACTION.FETCH_START,
        businessID: t,
      }),
        r("promiseDone")(
          o("BusinessManagerGraphAPI.brands")
            .get(i.id)
            .object("brand", t)
            .get({ fields: s, date_format: "U" })
            .then(function (n) {
              (e || (e = r("AdsDataAtom"))).handleUpdateFromViewAction({
                type: r("AppConstants.brands").BRAND_ACTION.FETCH_SUCCESS,
                businessID: t,
                data: o("BrandAPIConverter.brands").formatSelectedFields(n),
              });
            })
            .catch(function (n) {
              (e || (e = r("AdsDataAtom"))).handleUpdateFromViewAction({
                type: r("AppConstants.brands").BRAND_ACTION.FETCH_ERROR,
                businessID: t,
                error: n,
              });
            }),
        ));
    }
    function c(t, n) {
      (e || (e = r("AdsDataAtom"))).handleUpdateFromViewAction({
        type: r("AppConstants.brands").BRAND_ACTION.VALIDATE_START,
      });
      var o = r("XBusinessGetRelationAsyncControllerRouteBuilder").buildUri({
        business_id: t,
        object_id: n,
        object_type: "brand",
      });
      new (r("AsyncTypedRequest"))()
        .setURI(o)
        .setMethod("GET")
        .setReadOnly(!0)
        .setPayloadHandler(function (t) {
          (r("AppLogger.brands").logForAnalytics(
            r("AppLogger.brands").CATEGORY.AGENCIES,
            "add_new_partner_input_id_validation_success",
          ),
            (e || (e = r("AdsDataAtom"))).handleUpdateFromViewAction({
              type: r("AppConstants.brands").BRAND_ACTION.VALIDATE_SUCCESS,
              businessID: n,
              data: babelHelpers.extends({}, t, {
                id: String(t.id),
                picture: { data: { url: t.picture } },
              }),
            }));
        })
        .setErrorHandler(function (t) {
          (r("AppLogger.brands").logForAnalytics(
            r("AppLogger.brands").CATEGORY.AGENCIES,
            "add_new_partner_input_id_validation_failure",
          ),
            (e || (e = r("AdsDataAtom"))).handleUpdateFromViewAction({
              type: r("AppConstants.brands").BRAND_ACTION.VALIDATE_FAILURE,
              errorMessage: t.errorDescription,
            }));
        })
        .send();
    }
    ((l.getBrandDetails = u), (l.validateBusinessID = c));
  },
  98,
);
