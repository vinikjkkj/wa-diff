__d(
  "WAWebUserPrefsSubscription",
  ["$InternalEnum", "WAWebEventEmitter", "WAWebUserPrefsStore"],
  function (t, n, r, o, a, i, l) {
    var e = new (r("WAWebEventEmitter"))(),
      s = n("$InternalEnum").Mirrored([
        "NextSubscriptionQuery",
        "ShouldShowMetaVerifiedEntryPoint",
        "NextFetchSubscriptionEntryPointsTime",
        "MetaVerifiedEntryPointRedirectionUri",
        "MetaOneEntryPointEligibility",
        "MetaOnePurchaseEligibility",
        "MetaOnePromoTypes",
        "NextFetchMetaOnePromoTime",
      ]);
    function u() {
      return S(s.NextSubscriptionQuery);
    }
    function c(e) {
      r("WAWebUserPrefsStore").setUser(s.NextSubscriptionQuery, e);
    }
    function d() {
      var e = r("WAWebUserPrefsStore").getUser(
          s.ShouldShowMetaVerifiedEntryPoint,
        ),
        t = r("WAWebUserPrefsStore").getUser(s.MetaOneEntryPointEligibility);
      return {
        metaVerified: e === !0,
        metaOne: t == null ? null : t === !0,
        metaOnePurchaseEligibility: v(
          r("WAWebUserPrefsStore").getUser(s.MetaOnePurchaseEligibility),
        ),
      };
    }
    function m(t) {
      (r("WAWebUserPrefsStore").setUser(
        s.ShouldShowMetaVerifiedEntryPoint,
        t.metaVerified,
      ),
        r("WAWebUserPrefsStore").setUser(
          s.MetaOneEntryPointEligibility,
          t.metaOne,
        ),
        r("WAWebUserPrefsStore").setUser(
          s.MetaOnePurchaseEligibility,
          t.metaOnePurchaseEligibility,
        ),
        e.trigger("change"));
    }
    function p() {
      return S(s.NextFetchSubscriptionEntryPointsTime);
    }
    function _(e) {
      r("WAWebUserPrefsStore").setUser(
        s.NextFetchSubscriptionEntryPointsTime,
        e,
      );
    }
    function f() {
      var e = r("WAWebUserPrefsStore").getUser(
        s.MetaVerifiedEntryPointRedirectionUri,
      );
      return typeof e != "string" || e === "" ? null : e;
    }
    function g(e) {
      r("WAWebUserPrefsStore").setUser(
        s.MetaVerifiedEntryPointRedirectionUri,
        e,
      );
    }
    function h() {
      var e = r("WAWebUserPrefsStore").getUser(s.MetaOnePromoTypes);
      if (e == null || typeof e != "object" || Array.isArray(e)) return {};
      var t = {};
      for (var n of Object.entries(e)) {
        var o = n[0],
          a = n[1];
        (a == null || typeof a == "string") && (t[o] = a != null ? a : null);
      }
      return t;
    }
    function y(e) {
      r("WAWebUserPrefsStore").setUser(s.MetaOnePromoTypes, e);
    }
    function C() {
      return S(s.NextFetchMetaOnePromoTime);
    }
    function b(e) {
      r("WAWebUserPrefsStore").setUser(s.NextFetchMetaOnePromoTime, e);
    }
    function v(e) {
      return e === "web_purchase"
        ? "web_purchase"
        : e === "mobile_purchase"
          ? "mobile_purchase"
          : e === "not_eligible"
            ? "not_eligible"
            : void 0;
    }
    function S(e) {
      var t = r("WAWebUserPrefsStore").getUser(e);
      return (t != null && parseInt(String(t), 10)) || 0;
    }
    ((l.subscriptionEntryPointEligibilityEvents = e),
      (l.getNextSubscriptionQuery = u),
      (l.setNextSubscriptionQuery = c),
      (l.getSubscriptionsEntryPointEligibility = d),
      (l.setSubscriptionsEntryPointEligibility = m),
      (l.getNextFetchSubscriptionEntryPointsTime = p),
      (l.setNextFetchSubscriptionEntryPointsTime = _),
      (l.getMetaVerifiedEntryPointRedirectionUri = f),
      (l.setMetaVerifiedEntryPointRedirectionUri = g),
      (l.getMetaOnePromoTypes = h),
      (l.setMetaOnePromoTypes = y),
      (l.getNextFetchMetaOnePromoTime = C),
      (l.setNextFetchMetaOnePromoTime = b));
  },
  98,
);
