__d(
  "AdsClickToCallFeatureGating",
  [
    "AdCampaignDestination",
    "AdsAPIObjectives",
    "AdsUEditorAdgroupBizAICallScreeningEditModal.entrypointutils",
    "AdsUEditorMessagingDestinationUtils",
    "CallAdsAIScreeningTestViewer",
    "gkx",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      return (
        e === void 0 && (e = !0),
        e ? r("qex")._("2692") === !0 : r("qex")._("3325") === !0
      );
    }
    function s(e, t) {
      return (
        e === r("AdCampaignDestination").WEBSITE_AND_PHONE_CALL &&
        (t === r("AdsAPIObjectives").OUTCOME_LEADS ||
          t === r("AdsAPIObjectives").OUTCOME_SALES) &&
        r("gkx")("29426") === !0
      );
    }
    function u(e, t) {
      return (
        t &&
        o("AdsUEditorMessagingDestinationUtils").isWebsiteAdDestination(e) &&
        r("gkx")("29426") === !0
      );
    }
    function c() {
      return r("gkx")("329") === !0;
    }
    function d() {
      return r("gkx")("13775") === !0;
    }
    function m() {
      return r("gkx")("28383") === !0;
    }
    function p() {
      return r("CallAdsAIScreeningTestViewer").can_enroll_viewer;
    }
    function _() {
      return r("gkx")("22462") === !0;
    }
    function f(e) {
      if (!p()) {
        var t = r("CallAdsAIScreeningTestViewer").localized_greeting_language;
        if (
          t == null ||
          e == null ||
          !r(
            "CallAdsAIScreeningTestViewer",
          ).localized_greeting_tax_countries.includes(e) ||
          !o("AdsUEditorAdgroupBizAICallScreeningEditModal.entrypointutils")
            .getBizAIGreetingLanguages()
            .includes(t)
        )
          return !1;
      }
      return r("gkx")("28977") === !0;
    }
    function g() {
      var e = _(),
        t = r("gkx")("22531") === !0;
      return e
        ? t
          ? { showScreening: !0, showTranscription: !0 }
          : { showScreening: !0, showTranscription: !1 }
        : { showScreening: !1, showTranscription: !0 };
    }
    function h(e) {
      return e && d();
    }
    ((l.isCallAdsWithWhatsAppCallEnabled = e),
      (l.isWebsiteAndCallsDestinationPreviewEnabled = s),
      (l.isCallAddonDestinationPreviewEnabled = u),
      (l.shouldDefaultToWhatsApp = c),
      (l.isCallTranscriptOptInToggleEnabled = m),
      (l.canAICallScreeningTestEnrollViewer = p),
      (l.isCallScreeningL4Eligible = _),
      (l.shouldShowAICallScreeningField = f),
      (l.getCallSettingsFeatures = g),
      (l.shouldShowCallTranscriptDisclosure = h));
  },
  98,
);
