__d(
  "WAWebContactProximityPrefetchTrigger",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebABProps",
    "WAWebABPropsCache",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = null;
    function u() {
      if (d()) {
        if (s != null) {
          s.prefetchContactProximityRanking();
          return;
        }
        p()
          .then(function (e) {
            return e.prefetchContactProximityRanking();
          })
          .catch(function (t) {
            o("WALogger")
              .WARN(
                e ||
                  (e = babelHelpers.taggedTemplateLiteralLoose([
                    "[contact-proximity] loading prefetch module failed",
                  ])),
              )
              .catching(r("getErrorSafe")(t));
          });
      }
    }
    async function c() {
      if (
        (await o("WAWebABPropsCache").waitForABPropConfigsReady(),
        !(!d() && !m()))
      ) {
        var e = await p();
        await e.prefetchContactProximityAtBoot();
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
    async function p() {
      if (s != null) return s;
      var e = await r("JSResourceForInteraction")(
        "WAWebContactProximityPrefetch",
      )
        .__setRef("WAWebContactProximityPrefetchTrigger")
        .load();
      return ((s = e), e);
    }
    ((l.triggerContactProximityPrefetch = u),
      (l.triggerContactProximityBootPrefetch = c));
  },
  98,
);
