__d(
  "WAWebMetaOnePinUpsellBridge",
  ["JSResourceForInteraction", "WALogger", "getErrorSafe"],
  function (t, n, r, o, a, i, l) {
    var e,
      s = r("JSResourceForInteraction")(
        "WAWebMetaOnePinUpsellRegistration",
      ).__setRef("WAWebMetaOnePinUpsellBridge");
    async function u() {
      try {
        var t = await s.load();
        return await t.fetchMetaOnePinUpsellRegistrationTimestamp();
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "Meta One pin upsell registration job failed to load",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("meta-one-pin-upsell-registration-load-failed"),
          null
        );
      }
    }
    l.fetchMetaOnePinUpsellRegistrationTimestamp = u;
  },
  98,
);
