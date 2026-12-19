__d(
  "WAWebContactProximityPrefetch",
  [
    "WALogger",
    "WAWebABProps",
    "WAWebABPropsCache",
    "WAWebContactProximityRanking",
    "WAWebContactProximityWeights",
    "WAWebEventsWaitForOfflineDeliveryEnd",
    "WAWebForwardProximityRanking",
    "WAWebPonyfillsIdleCallback",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e, s;
    async function u() {
      if (d())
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
    async function c() {
      if (
        (await o("WAWebABPropsCache").waitForABPropConfigsReady(),
        !(!d() && !m()))
      ) {
        if (
          (await o(
            "WAWebEventsWaitForOfflineDeliveryEnd",
          ).waitForOfflineDeliveryEnd({ ignoreInit: !0 }),
          await p(),
          !m())
        ) {
          await u();
          return;
        }
        try {
          await o(
            "WAWebForwardProximityRanking",
          ).rankForwardRecipientsByProximity({
            contactWeights: o(
              "WAWebContactProximityWeights",
            ).getContactProximityWeights(),
            groupWeights: o(
              "WAWebContactProximityWeights",
            ).getGroupProximityWeights(),
          });
        } catch (e) {
          o("WALogger")
            .WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "[contact-proximity] forward prefetch ranking failed",
                ])),
            )
            .catching(r("getErrorSafe")(e));
        }
      }
    }
    function d() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "web_new_chat_picker_contact_proximity_enabled",
          { suppressExposure: !0 },
        ) === !0
      );
    }
    function m() {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "web_forward_picker_contact_proximity_enabled",
          { suppressExposure: !0 },
        ) === !0
      );
    }
    function p() {
      return new Promise(function (e) {
        o("WAWebPonyfillsIdleCallback").requestIdleCallback(function () {
          return e();
        });
      });
    }
    ((l.prefetchContactProximityRanking = u),
      (l.prefetchContactProximityAtBoot = c));
  },
  98,
);
