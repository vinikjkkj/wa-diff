__d(
  "AdsCVCOPublishRecovery",
  [
    "AdsAdPublishFrictionChallengeMitigatedAction",
    "AdsInterfacesSessionConfig",
    "FBLogger",
    "JSResource",
    "promiseDone",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = new Set();
    function s(t, n) {
      e.has(t) ||
        (e.add(t),
        r("promiseDone")(
          r("JSResource")("BillingCometOnBlueUtil")
            .__setRef("AdsCVCOPublishRecovery")
            .load()
            .then(function (a) {
              var l = a.openCometBillingDialog;
              (l(
                t,
                "RESOLVE_SDC_FRICTION",
                function (n) {
                  (e.delete(t),
                    n === "complete" &&
                      r(
                        "AdsAdPublishFrictionChallengeMitigatedAction",
                      ).dispatch(
                        {},
                        {
                          line: "44",
                          module: "AdsCVCOPublishRecovery.js",
                          moduleID: i.id,
                        },
                      ));
                },
                {
                  entryPoint: "ads_manager_campaign_creation",
                  flowID: o("AdsInterfacesSessionConfig").sessionID,
                },
              ),
                n == null || n());
            })
            .catch(function (n) {
              (e.delete(t),
                r("FBLogger")("ads")
                  .catching(n)
                  .mustfix("Failed to open CVCO payment method verification"));
            }),
        ));
    }
    l.default = s;
  },
  98,
);
