__d(
  "WAWebContactProximityPrefetch",
  [
    "WALogger",
    "WAWebABProps",
    "WAWebABPropsCache",
    "WAWebContactProximityRanking",
    "WAWebContactProximityWeights",
    "WAWebEventsWaitForOfflineDeliveryEnd",
    "WAWebPonyfillsIdleCallback",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e;
    async function s() {
      if (c())
        try {
          await o("WAWebContactProximityRanking").rankAccountsByProximity({
            weights: o(
              "WAWebContactProximityWeights",
            ).getContactProximityWeights(),
          });
        } catch (t) {
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "[contact-proximity] prefetch ranking failed",
                ])),
            )
            .catching(r("getErrorSafe")(t));
        }
    }
    async function u() {
      (await o("WAWebABPropsCache").waitForABPropConfigsReady(),
        c() &&
          (await o(
            "WAWebEventsWaitForOfflineDeliveryEnd",
          ).waitForOfflineDeliveryEnd({ ignoreInit: !0 }),
          await d(),
          await s()));
    }
    function c() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "web_new_chat_picker_contact_proximity_enabled",
          { suppressExposure: !0 },
        ) === !0
      );
    }
    function d() {
      return new Promise(function (e) {
        o("WAWebPonyfillsIdleCallback").requestIdleCallback(function () {
          return e();
        });
      });
    }
    ((l.prefetchContactProximityRanking = s),
      (l.prefetchContactProximityAtBoot = u));
  },
  98,
);
