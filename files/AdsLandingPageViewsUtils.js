__d(
  "AdsLandingPageViewsUtils",
  [
    "AdCampaignDestination",
    "AdsAPIObjectives",
    "AdsAPIOptimizationGoals",
    "AdsLinkClicksDeprecationDuplicationUtils",
    "AdsPromotedObjectTypes",
    "gkx",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = "control",
      s = "test_no_lc_no_comms",
      u = "test_no_lc_with_comms";
    function c(e) {
      return (
        e === r("AdsAPIObjectives").LINK_CLICKS ||
        e === r("AdsAPIObjectives").CONVERSIONS
      );
    }
    function d(e) {
      return (
        e === r("AdsPromotedObjectTypes").WEBSITE ||
        e === r("AdsPromotedObjectTypes").PIXEL ||
        e === r("AdsPromotedObjectTypes").NONE
      );
    }
    function m(e, t, n) {
      return !e && c(n) && d(t);
    }
    function p() {
      var t;
      return (t = r("qex")._("2281")) != null ? t : e;
    }
    function _() {
      var e = p();
      return e === s || e === u;
    }
    function f(e) {
      return (
        e === r("AdsAPIObjectives").LINK_CLICKS ||
        e === r("AdsAPIObjectives").OUTCOME_ENGAGEMENT ||
        e === r("AdsAPIObjectives").OUTCOME_SALES ||
        e === r("AdsAPIObjectives").OUTCOME_LEADS
      );
    }
    function g() {
      var e;
      return (
        ((e = r("qex")._("5341")) != null ? e : !1) || r("gkx")("19195") || h()
      );
    }
    function h() {
      return r("gkx")("29805");
    }
    function y() {
      return C() || v();
    }
    function C() {
      return r("gkx")("4583");
    }
    function b() {
      return C() ? r("gkx")("29912") : v();
    }
    function v() {
      var e;
      return (e = r("qex")._("6371")) != null ? e : !1;
    }
    function S(e) {
      return (
        e != null &&
        (e === r("AdsAPIObjectives").OUTCOME_TRAFFIC || f(e)) &&
        b()
      );
    }
    function R(e, t, n, o) {
      return (
        y() &&
        k(e, t, n) &&
        o === r("AdsAPIOptimizationGoals").LANDING_PAGE_VIEWS
      );
    }
    function L(e, t, n) {
      return y() && k(e, t, n);
    }
    function E(e) {
      return e.some(function (e) {
        return (
          !e.isNew && L(e.objective, e.destinationType, e.promotedObjectType)
        );
      });
    }
    function k(e, t, n) {
      var o =
          t === r("AdCampaignDestination").WEBSITE ||
          n === r("AdsPromotedObjectTypes").WEBSITE,
        a =
          t === r("AdCampaignDestination").APP ||
          n === r("AdsPromotedObjectTypes").MOBILE_APP;
      return (
        (e === r("AdsAPIObjectives").OUTCOME_TRAFFIC ||
          e === r("AdsAPIObjectives").LINK_CLICKS) &&
        (o || (a && S(e)))
      );
    }
    function I(e, t, n) {
      return (
        y() &&
        n &&
        o(
          "AdsLinkClicksDeprecationDuplicationUtils",
        ).isTrafficMessagingDestination(e, t)
      );
    }
    function T(e, t, n) {
      if (
        !y() ||
        !t ||
        !o("AdsLinkClicksDeprecationDuplicationUtils").isMessagingDestination(e)
      )
        return !1;
      var a = n();
      return (
        a.length === 1 && a[0] === r("AdsAPIOptimizationGoals").CONVERSATIONS
      );
    }
    ((l.canSeeOptimizationGoalInDropdown = m),
      (l.getUTPQEGroup = p),
      (l.shouldUseUnifiedTrafficProduct = _),
      (l.isObjectiveValidForUTP = f),
      (l.shouldUseLpvRebrandingAnnouncement = g),
      (l.shouldUseLpvRebrandingAnnouncementGA = h),
      (l.shouldUseLPVToVisitsRebranding = y),
      (l.isInLPVToVisitsRebrandingGALaunch = b),
      (l.isAppLinkClicksDeprecatedForRebranding = S),
      (l.isTrafficWebsiteVisitsLockedForRebranding = R),
      (l.isPublishedTrafficGoalLockedForRebranding = L),
      (l.isAnyPublishedTrafficGoalLockedForRebranding = E),
      (l.shouldRestrictTrafficMessagingToConversations = I),
      (l.isMessagingConversationsOnlyLockedForRebranding = T));
  },
  98,
);
