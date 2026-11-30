__d(
  "AdsMessengerLeadGenInLeadGenObjectiveUpsellDataManager",
  [
    "AsyncTypedRequest",
    "Promise",
    "XMessengerAdsLeadGenUpsellControllerRouteBuilder",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = (function () {
        function t() {}
        var o = t.prototype;
        return (
          (o.getEligibility = function (o, a) {
            var t = r(
              "XMessengerAdsLeadGenUpsellControllerRouteBuilder",
            ).buildUri({ page_id: o, ad_account_id: a });
            return new (e || (e = n("Promise")))(function (e, n) {
              new (r("AsyncTypedRequest"))()
                .setURI(t)
                .setHandler(function (t) {
                  var r = t.payload;
                  r.error
                    ? n(r.error)
                    : e({
                        defaultLGObjective: !!(
                          r != null && r.should_default_lg_objective
                        ),
                        upsellNonCrmIntegrated: !!(
                          r != null && r.should_upsell_for_crm_not_integrated
                        ),
                        defaultMSGObjective: !!(
                          r != null && r.should_default_msg_objective
                        ),
                      });
                })
                .setErrorHandler(function (e) {
                  n(e);
                })
                .send();
            });
          }),
          t
        );
      })(),
      u = new s();
    l.default = u;
  },
  98,
);
