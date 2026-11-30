__d(
  "AdsShouldUseDefaultAddTextVariationsProviderPlugin",
  [
    "AsyncTypedRequest",
    "SignalsLaminarHelpers",
    "XAdsCreativeTextGenerationDefaultAddControllerRouteBuilder",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = {
      initialState: o("SignalsLaminarHelpers").createLoadObjectMap(
        s,
        function (e) {
          return e;
        },
        function () {},
      ),
    };
    function s(e) {
      var t = r("XAdsCreativeTextGenerationDefaultAddControllerRouteBuilder")
        .buildUri({ ad_account_id: e })
        .toString();
      return new (r("AsyncTypedRequest"))(t)
        .promisePayload()
        .then(function (e) {
          return {
            isEligibileToDefaultAdd: e.should_use_default_add,
            isEligibileToDefaultAddHeadline: e.should_use_headline_default_add,
            hasTextGenRevenueInLast30Days:
              e.has_text_gen_revenue_in_last_30_days,
          };
        });
    }
    var u = e;
    l.default = u;
  },
  98,
);
