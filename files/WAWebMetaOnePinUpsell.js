__d(
  "WAWebMetaOnePinUpsell",
  [
    "JSResourceForInteraction",
    "WALogger",
    "WAWebABProps",
    "WAWebAuraGating",
    "WAWebMetaOneGating",
    "WAWebMetaOneMobileHandoffUtils",
    "WAWebMobilePlatforms",
    "WAWebUserPrefsMeUser",
    "getErrorSafe",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = r("JSResourceForInteraction")(
        "WAWebMetaOnePinUpsellActions",
      ).__setRef("WAWebMetaOnePinUpsell");
    function u(e) {
      return (
        !e.isNewsletter() &&
        o("WAWebMobilePlatforms").isSMB() &&
        !r("WAWebAuraGating").isPinnedChatsBenefitActive() &&
        o("WAWebMetaOneMobileHandoffUtils").getMetaOnePurchaseRoute(
          o("WAWebMetaOneGating").getMetaOneEligibility(),
          !1,
        ) != null
      );
    }
    function c(e) {
      return (
        o("WAWebABProps").getABPropConfigValue(
          "wa_web_smb_meta_one_pin_limit_upsell_enabled",
          { suppressExposure: e },
        ) === !0
      );
    }
    async function d(t, n) {
      if (!u(t) || !c(!1)) return !1;
      var a = o("WAWebUserPrefsMeUser").getMaybeMeLidUser();
      if (a == null) return !1;
      try {
        var i,
          l = await s.load(),
          d = l.maybeShowMetaOnePinUpsell;
        return ((i = o("WAWebUserPrefsMeUser").getMaybeMeLidUser()) == null
          ? void 0
          : i.equals(a)) !== !0
          ? !1
          : await d(t, n);
      } catch (t) {
        return (
          o("WALogger")
            .WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "Meta One pin upsell actions failed to load",
                ])),
            )
            .catching(r("getErrorSafe")(t))
            .sendLogs("meta-one-pin-upsell-actions-load-failed"),
          !1
        );
      }
    }
    ((l.isMetaOnePinUpsellCandidate = u),
      (l.isMetaOnePinUpsellItemEnabled = c),
      (l.maybeShowMetaOnePinUpsell = d));
  },
  98,
);
