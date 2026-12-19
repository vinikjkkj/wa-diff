__d(
  "WAWebMetaOnePinUpsellGating",
  [
    "Promise",
    "WATimeUtils",
    "WAWebABProps",
    "WAWebMetaOnePinUpsell",
    "WAWebMetaOnePinUpsellBridge",
    "WAWebMetaOnePinUpsellPreferences",
    "WAWebUserUtils",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s = null,
      u = null,
      c = null,
      d = 0,
      m = null;
    function p(t) {
      var r = o("WAWebUserUtils").getStableMaybeMeUser();
      if (
        r == null ||
        !o("WAWebMetaOnePinUpsell").isMetaOnePinUpsellCandidate(t)
      )
        return (e || (e = n("Promise"))).resolve(null);
      if (r.equals(s) && o("WATimeUtils").unixTime() - d < 300 && c != null)
        return c;
      ((s = r), (u = null), (d = o("WATimeUtils").unixTime()));
      var a = y().then(function (e) {
        var t;
        return ((t = o("WAWebUserUtils").getStableMaybeMeUser()) == null
          ? void 0
          : t.equals(r)) !== !0 || c !== a
          ? null
          : ((u = e), e);
      });
      return ((c = a), a);
    }
    function _(e) {
      var t;
      return (
        o("WAWebMetaOnePinUpsell").isMetaOnePinUpsellCandidate(e) &&
        ((t = o("WAWebUserUtils").getStableMaybeMeUser()) == null
          ? void 0
          : t.equals(s)) === !0 &&
        o("WATimeUtils").unixTime() - d < 300 &&
        o("WAWebMetaOnePinUpsellPreferences").canShowMetaOnePinUpsell(u)
      );
    }
    function f(e, t) {
      return (
        t === void 0 && (t = !1),
        _(e) &&
          o("WAWebABProps").getABPropConfigValue(
            "wa_web_smb_meta_one_pin_limit_upsell_enabled",
            { suppressExposure: t },
          ) === !0
      );
    }
    function g() {
      var e,
        t = m;
      return t != null &&
        ((e = o("WAWebUserUtils").getStableMaybeMeUser()) == null
          ? void 0
          : e.equals(t.account)) === !0
        ? t.days
        : null;
    }
    function h(e) {
      var t = o("WAWebUserUtils").getStableMaybeMeUser();
      ((m = e == null || t == null ? null : { account: t, days: e }),
        (s = null),
        (u = null),
        (c = null),
        (d = 0));
    }
    function y() {
      var t = g();
      return t == null
        ? o(
            "WAWebMetaOnePinUpsellBridge",
          ).fetchMetaOnePinUpsellRegistrationTimestamp()
        : (e || (e = n("Promise"))).resolve(
            o("WATimeUtils").unixTime() - t * o("WATimeUtils").DAY_SECONDS,
          );
    }
    ((l.isMetaOnePinUpsellCandidate = o(
      "WAWebMetaOnePinUpsell",
    ).isMetaOnePinUpsellCandidate),
      (l.prefetchMetaOnePinUpsellRegistration = p),
      (l.canOfferMetaOnePinUpsell = _),
      (l.shouldShowMetaOnePinUpsell = f),
      (l.getMetaOnePinUpsellRegistrationAgeOverride = g),
      (l.overrideMetaOnePinUpsellRegistrationAge = h));
  },
  98,
);
