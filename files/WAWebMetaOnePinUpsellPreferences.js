__d(
  "WAWebMetaOnePinUpsellPreferences",
  ["$InternalEnum", "WATimeUtils", "WAWebUserPrefsStore", "WAWebUserUtils"],
  function (t, n, r, o, a, i, l) {
    var e = n("$InternalEnum").Mirrored([
        "MetaOnePinUpsellViews",
        "MetaOneOtherBenefitUpsellLastShownAtSeconds",
      ]),
      s = e.MetaOnePinUpsellViews,
      u = e.MetaOneOtherBenefitUpsellLastShownAtSeconds;
    function c(e, t) {
      if (
        (t === void 0 && (t = o("WATimeUtils").unixTime()),
        o("WAWebUserUtils").getStableMaybeMeUser() == null ||
          e == null ||
          !Number.isSafeInteger(e) ||
          e <= 0 ||
          t - e <= 90 * o("WATimeUtils").DAY_SECONDS ||
          f() >= 3)
      )
        return !1;
      var n = r("WAWebUserPrefsStore").getUser(u);
      return (
        n == null ||
        (typeof n == "number" &&
          Number.isSafeInteger(n) &&
          n >= 0 &&
          t - n >= 30 * o("WATimeUtils").DAY_SECONDS)
      );
    }
    function d() {
      r("WAWebUserPrefsStore").setUser(s, f() + 1);
    }
    function m(e) {
      (e === void 0 && (e = o("WATimeUtils").unixTime()),
        r("WAWebUserPrefsStore").setUser(u, Math.floor(e)));
    }
    function p(e) {
      r("WAWebUserPrefsStore").setUser(s, e);
    }
    function _() {
      r("WAWebUserPrefsStore").setUser(u, null);
    }
    function f() {
      var e = r("WAWebUserPrefsStore").getUser(s);
      return e == null
        ? 0
        : typeof e == "number" && Number.isSafeInteger(e) && e >= 0
          ? e
          : 3;
    }
    ((l.MetaOnePinUpsellUserPrefs = e),
      (l.canShowMetaOnePinUpsell = c),
      (l.recordMetaOnePinUpsellShown = d),
      (l.recordMetaOneOtherBenefitUpsellShown = m),
      (l.updateMetaOnePinUpsellViews = p),
      (l.clearMetaOneOtherBenefitUpsellCooldown = _),
      (l.getMetaOnePinUpsellViews = f));
  },
  98,
);
