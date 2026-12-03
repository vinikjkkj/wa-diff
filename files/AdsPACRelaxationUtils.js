__d(
  "AdsPACRelaxationUtils",
  [
    "AdsAPIAdgroupRecordUtils",
    "AdsAssetFeedUtils",
    "AdsAutomaticFlowUtils",
    "AdsChildAttachmentsUtils",
    "AdsDynamicAdsUtils",
    "AdsInterfacesLogger",
    "WAMOStatusAdsManagerUtils",
    "gkx",
    "immutable",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      var t;
      return (
        ((t = e.creative) == null ||
        (t = t.degrees_of_freedom_spec) == null ||
        (t = t.creative_features_spec) == null ||
        (t = t.pac_relaxation) == null
          ? void 0
          : t.enroll_status) === "OPT_OUT"
      );
    }
    function s(e) {
      var t;
      return (
        ((t = e.creative) == null ||
        (t = t.degrees_of_freedom_spec) == null ||
        (t = t.creative_features_spec) == null ||
        (t = t.pac_relaxation) == null
          ? void 0
          : t.enroll_status) === "OPT_IN"
      );
    }
    function u(e) {
      var t;
      return !!(
        (t = e.creative) != null &&
        (t = t.degrees_of_freedom_spec) != null &&
        (t = t.creative_features_spec) != null &&
        t.pac_relaxation
      );
    }
    function c() {
      try {
        return r("justknobx")._("7807");
      } catch (e) {
        return !1;
      }
    }
    function d(t, n, r, o) {
      var a = n;
      return (
        !r && u(t) ? (a = !e(t)) : r && e(t) && c() && (a = !1),
        T(t, o, n, r, a),
        a
      );
    }
    function m(e) {
      return e ? r("gkx")("12730") : r("gkx")("11217");
    }
    function p(e) {
      return e ? r("gkx")("19269") : r("gkx")("11218");
    }
    function _(e) {
      return p() && !m(e);
    }
    function f(e) {
      return e ? r("gkx")("19349") : r("gkx")("7841");
    }
    function g(e, t) {
      var n = o("AdsAutomaticFlowUtils").isAdvantagePlusCreativeEligible(e, t);
      return n ? !r("gkx")("17958") : !1;
    }
    function h(e) {
      return !(
        r("gkx")("13500") ||
        o("WAMOStatusAdsManagerUtils").isOnlyWAMOStatusSelectedFromAdObjects(e)
      );
    }
    function y(e) {
      var t = e.adgroup.source_app_id;
      return (
        t != null && t !== (0x6c6c24b58878).toString() && k(e.adgroup),
        !(
          o("AdsDynamicAdsUtils").isDynamicAd(e.adgroup) ||
          o("AdsChildAttachmentsUtils").isCarouselAd(e.adgroup) ||
          o("AdsAPIAdgroupRecordUtils").isExistingPostAd(e.adgroup) ||
          o("WAMOStatusAdsManagerUtils").isOnlyWAMOStatusSelectedFromAdObjects(
            e,
          )
        )
      );
    }
    var C =
      "https://www.facebook.com/business/help/1126725172362626?ref=search_new_0";
    function b(e, t) {
      var n;
      r("AdsInterfacesLogger").log({
        data:
          ((n = {}),
          (n.adgroup_id = e.id),
          (n.status = t ? "OPT_IN" : "OPT_OUT"),
          n),
        eventName: "ads_pac_relaxation__checkbox_interaction",
      });
    }
    function v(e) {
      var t;
      r("AdsInterfacesLogger").logOnce({
        data: ((t = {}), (t.adgroup_id = e.id), t),
        eventName: "ads_pac_relaxation__l1_field_impression",
      });
    }
    function S(e) {
      var t;
      r("AdsInterfacesLogger").logOnce({
        data: ((t = {}), (t.adgroup_id = e.id), t),
        eventName: "ads_pac_relaxation__l1_tooltip_hover",
      });
    }
    function R(e) {
      var t;
      r("AdsInterfacesLogger").log({
        data: ((t = {}), (t.adgroup_id = e.id), t),
        eventName: "ads_pac_relaxation__l1_field_interaction",
      });
    }
    function L(e, t) {
      var n;
      r("AdsInterfacesLogger").log({
        data:
          ((n = {}),
          (n.adgroup_id = e.id),
          (n.status = t ? "OPT_IN" : "OPT_OUT"),
          n),
        eventName: "ads_pac_relaxation__enroll_status_change",
      });
    }
    function E(e, t) {
      var n;
      r("AdsInterfacesLogger").logOnce({
        data:
          ((n = {}),
          (n.adgroup_id = e.id),
          (n.status = t ? "L1_SHOW" : "L1_NOT_SHOW"),
          (n.event_source = "L1_FIELD_VISIBILITY_CHECK"),
          n),
        eventName: "ads_pac_relaxation__l1_field_impression",
      });
    }
    function k(e) {
      var t;
      r("AdsInterfacesLogger").log({
        data:
          ((t = {}),
          (t.adgroup_id = e.id),
          (t.adgroup_source_app = e.source_app_id),
          t),
        eventName: "ads_pac_relaxation__source_app",
      });
    }
    function I(t) {
      var n,
        a = u(t),
        i = e(t),
        l = o("AdsAssetFeedUtils").isPACAdgroupFromRecord(t);
      r("AdsInterfacesLogger").logOnce({
        data:
          ((n = {}),
          (n.adgroup_id = t.id),
          (n.status = a ? (i ? "OPT_OUT" : "OPT_IN") : "NO_SPEC"),
          (n.is_enabled = l),
          n),
        eventName: "ads_pac_relaxation__publish",
      });
    }
    function T(e, t, n, o, a) {
      var i;
      r("AdsInterfacesLogger").logOnce({
        data:
          ((i = {}),
          (i.adgroup_id = e.id),
          (i.event_source = t),
          (i.status = n ? "DEFAULT_ON" : "DEFAULT_OFF"),
          (i.subsequent_data = JSON.stringify({
            account_segment: D(),
            is_duplication_draft: o,
            is_opted_in: a,
          })),
          i),
        eventName: "ads_pac_relaxation__default_on",
      });
    }
    function D(e) {
      return f(e)
        ? "sensitive"
        : p(e) && !m(e)
          ? "gbg_in_market"
          : p(e)
            ? "gbg_scaled_unmanaged"
            : "sbg";
    }
    var x = r("immutable").List([
      "previews/instagram_stream",
      "previews/facebook_reels_mobile",
      "previews/mobile_feed_standard",
      "previews/instagram_reels",
      "previews/instagram_story",
    ]);
    ((l.isPACRelaxationOptedOutFromAdgroup = e),
      (l.isPACRelaxationOptedInFromAdgroup = s),
      (l.doesAdgroupHavePACRelaxationSpec = u),
      (l.getAdgroupPACRelaxationInitialOptInStatus = d),
      (l.isGBGAdAccount = p),
      (l.isGBGInMarketAdAccount = _),
      (l.isSensitiveAdAccount = f),
      (l.isEligibleForPACRelaxationAPlusC = g),
      (l.isPACRelaxationEligibleFromAdAccount = h),
      (l.isPACRelaxationEligibleFromAdSetup = y),
      (l.PAC_RELAXATION_LEARN_MORE_LINK = C),
      (l.logPACRelaxationCheckboxInteraction = b),
      (l.logPACRelaxationL1Impression = v),
      (l.logPACRelaxationL1TooltipImpression = S),
      (l.logPACRelaxationL1EditInteraction = R),
      (l.logPACRelaxationL1ToggleInteraction = L),
      (l.logPACRelaxationFieldEligibility = E),
      (l.logPACRelaxationPublishAd = I),
      (l.getAccountSegment = D),
      (l.PAC_RELAXATION_AFFECTED_PLACEMENTS = x));
  },
  98,
);
