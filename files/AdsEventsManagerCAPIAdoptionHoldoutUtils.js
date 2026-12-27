__d(
  "AdsEventsManagerCAPIAdoptionHoldoutUtils",
  ["$InternalEnum", "ODS", "SignalsChromeExtensionGatingBase", "gkx", "qex"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s = new Set([
        "s2s_event_time_in_future",
        "s2s_event_time_too_old",
        "s2s_invalid_purchase_event",
        "s2s_missing_event_source_url",
        "s2s_missing_ip",
        "s2s_missing_pii_or_external_id",
        "s2s_missing_ua",
        "s2s_no_match_key",
      ]);
    function u(e) {
      return c(e);
    }
    function c(e) {
      return s.has(e);
    }
    function d() {
      return !1;
    }
    function m() {
      return !0;
    }
    function p() {
      return !0;
    }
    function _() {
      var e;
      return (e = r("gkx")("6255")) != null ? e : !1;
    }
    var f = n("$InternalEnum")({
      CONVERSION_EVENT_UPSELL_CARD: "conversion_event_upsell_card",
      DATASET_ZERO_STATE_CARD: "dataset_zero_state_card",
      TRACKING_PANEL_PIXEL_NOTICE: "tracking_panel_pixel_notice",
    });
    function g(e) {
      return (
        e === "google_tag_manager" || e === "google_tag_manager_server_side"
      );
    }
    function h(e, t) {
      var n,
        o = t.silent;
      if (g(e)) {
        var a;
        if (o) {
          var i;
          return (i = r("qex")._("1698")) != null ? i : !1;
        }
        return (a = r("qex")._("2320")) != null ? a : !1;
      }
      if (o) {
        var l;
        return (l = r("qex")._("915")) != null ? l : !1;
      }
      return (n = r("qex")._("912")) != null ? n : !1;
    }
    function y(e, t) {
      return g(t) ? e + ".gtm" : e;
    }
    function C(t, n) {
      var a =
        o("SignalsChromeExtensionGatingBase").getIsUsingSupportedBrowser() &&
        o(
          "SignalsChromeExtensionGatingBase",
        ).getIsSignalsChromeExtensionVersionSupportedForAMAdCreation() &&
        r("gkx")("11464") &&
        r("gkx")("11873") &&
        h(n, { silent: !1 });
      return (
        (e || (e = o("ODS"))).bumpEntityKey(
          10310,
          "am_msh_ad_creation_entrypoint_exposure_point",
          y("feature_gate." + t, n),
        ),
        a
      );
    }
    function b() {
      var e;
      return (e = r("gkx")("22634")) != null ? e : !1;
    }
    ((l.shouldShowP0DiagnosticsDebugInfo = u),
      (l.isP0RealtimeDiagnostic = c),
      (l.canSeeCAPIGOnboardByBusinessForStape = d),
      (l.canSeeCAPIGOnboardByBusinessForExistingConnection = m),
      (l.canSeeIntercomWebhookEMOnboarding = p),
      (l.canSeeDraftAndTestCRMPartner = _),
      (l.AMMSHSignalsSetupUpsellsQECallsite = f),
      (l.isAMMSHEntrypointsQEEnabled = h),
      (l.getAMMSHEntrypointsExposureODSKey = y),
      (l.isMSHSignalsSetupUpsellsQEEnabled = C),
      (l.canUseRealTimeEventCoverage = b));
  },
  98,
);
