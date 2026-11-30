__d(
  "LeadNurturingFeatureGating",
  [
    "AdCampaignDestination",
    "AdsAPIObjectives",
    "AdsLeadGenFormEditorChatOnMessengerUtils",
    "AdsLeadGenFormEditorUtils",
    "AdsLeadGenInstantFormEmbeddedCalendarUtil",
    "AdsPageStore",
    "AdsPageUtils",
    "AdsWhatsAppUtils",
    "gkx",
    "qex",
  ],
  function (t, n, r, o, a, i, l) {
    var e = !1,
      s = new Set();
    function u(t) {
      ((e = t),
        s.forEach(function (e) {
          return e();
        }));
    }
    function c() {
      return e;
    }
    var d = null;
    function m(e) {
      return (
        (d = e),
        function () {
          d = null;
        }
      );
    }
    function p() {
      d != null && d();
    }
    var _ = !1;
    function f() {
      _ = !0;
    }
    function g() {
      return _ ? ((_ = !1), !0) : !1;
    }
    function h(e, t, n, r) {
      var a;
      if (t == null)
        return o("AdsWhatsAppUtils").hasSMBNumberConnected(e) && n === !0;
      if (!e) return !1;
      var i = o("AdsWhatsAppUtils").getPageWhatsAppData(e),
        l = (a = i == null ? void 0 : i.isPageAdmin) != null ? a : !1,
        s = !o("AdsPageUtils").hasWhatsAppNumber(e) && l;
      return (
        s ||
        o("AdsWhatsAppUtils").getIsPrimaryNumberBusinessNumber(e) ||
        o("AdsPageUtils").hasWhatsAppNumber(e) ||
        C(r)
      );
    }
    function y(e, t, n, a) {
      var i;
      if (t == null) return !1;
      var l =
          n != null
            ? n
            : e != null
              ? (i = r("AdsPageStore").getLoadObject(e)) == null
                ? void 0
                : i.getValue()
              : null,
        s =
          l != null &&
          h(l, t, !1, a) &&
          o("AdsWhatsAppUtils").hasSMBNumberConnected(l);
      if (s)
        return (
          o("AdsLeadGenFormEditorUtils").logToLeadNurturingAmAction(
            "ctwa_defaulting_has_page_linked_whatsapp",
            { ad_account_id: t != null ? t : "", page_id: e != null ? e : "" },
          ),
          !0
        );
      var u = C(a);
      return (
        u &&
          o("AdsLeadGenFormEditorUtils").logToLeadNurturingAmAction(
            "ctwa_defaulting_has_waba_linked_whatsapp",
            { ad_account_id: t != null ? t : "", page_id: e != null ? e : "" },
          ),
        u
      );
    }
    function C(e) {
      if (e == null || !e.hasValueWithoutError()) return !1;
      var t = o("AdsWhatsAppUtils").getConnectedBusinessWhatsAppAccounts(
        e.getValue(),
      );
      return t != null && t.length > 0;
    }
    function b(e, t) {
      return !(
        (e == null ? void 0 : e.is_auto_thread_creation_enabled) === !0 ||
        (o(
          "AdsLeadGenFormEditorChatOnMessengerUtils",
        ).usesChatOnMessengerField() &&
          (e == null ? void 0 : e.is_chat_on_messenger_enabled) === !0) ||
        t === !1
      );
    }
    function v() {
      return r("gkx")("21426") === !0;
    }
    function S() {
      return r("qex")._("5979") === !0;
    }
    function R(e, t, n, a) {
      var i, l, s;
      if (
        (t !== null &&
          o("AdsLeadGenFormEditorUtils").logToLeadNurturingAmAction(
            "form_duplicate_defaulting_p2b_call_has_call_cta_in_recent_form",
            {
              ad_account_id: a != null ? a : "",
              form_id: e == null ? void 0 : e.id,
              page_id: n != null ? n : "",
            },
          ),
        n != null && a != null)
      ) {
        var u,
          c =
            (u = r("AdsPageStore").getLoadObject(n)) == null
              ? void 0
              : u.getValue();
        if (c != null && h(c, a, !1)) return !1;
      }
      return !(
        (e == null || (i = e.thank_you_page) == null
          ? void 0
          : i.button_type) === "CALL_BUSINESS" ||
        (e == null || (l = e.thank_you_page) == null
          ? void 0
          : l.button_type) === "BOOK_ON_WEBSITE" ||
        (e == null || (s = e.thank_you_page) == null
          ? void 0
          : s.button_type) === "WHATSAPP" ||
        t === null
      );
    }
    function L(e, t, n, r) {
      var o, a;
      return (e == null || (o = e.thank_you_page) == null
        ? void 0
        : o.button_type) === "BOOK_ON_WEBSITE" ||
        (e == null || (a = e.thank_you_page) == null
          ? void 0
          : a.button_type) === "WHATSAPP"
        ? !1
        : y(t, n, null, r);
    }
    function E(e, t, n) {
      return y(e, t, null, n) && r("gkx")("23907") === !0;
    }
    function k(e) {
      return (
        e === void 0 && (e = !1),
        e ? r("qex")._("1891") === !0 : r("qex")._("2271") === !0
      );
    }
    function I(e, t, n) {
      return y(e, t, null, n) ? k(!0) : !1;
    }
    function T(e) {
      return (
        e === void 0 && (e = !1),
        e ? r("qex")._("2008") === !0 : r("qex")._("2403") === !0
      );
    }
    function D(e) {
      var t;
      if (e == null) return !1;
      if (
        ((t = e.end_pages) == null ? void 0 : t.thank_you_pages) != null &&
        e.end_pages.thank_you_pages.length > 0
      ) {
        var n = e.end_pages.thank_you_pages.some(function (e) {
          return (
            e.button_type === "VIEW_WEBSITE" &&
            o("AdsLeadGenInstantFormEmbeddedCalendarUtil").detectBookingType(
              e.website_url,
            ) != null
          );
        });
        if (!n) return !1;
      } else {
        var r;
        if (
          ((r = e.thank_you_page) == null ? void 0 : r.button_type) !==
            "VIEW_WEBSITE" ||
          o("AdsLeadGenInstantFormEmbeddedCalendarUtil").detectBookingType(
            e.follow_up_action_url,
          ) == null
        )
          return !1;
      }
      return !0;
    }
    function x() {
      return r("gkx")("21617") === !0;
    }
    function $(e) {
      return e == null ? !1 : x();
    }
    function P() {
      return r("gkx")("2910");
    }
    function N(e) {
      return (
        e === void 0 && (e = !1),
        e ? r("gkx")("13608") : r("gkx")("28643")
      );
    }
    function M() {
      return r("gkx")("16878") === !0;
    }
    function w() {
      A() || r("gkx")("25414");
    }
    function A() {
      return r("gkx")("20007") === !0;
    }
    function F(e, t, n, o) {
      o === void 0 && (o = !1);
      var a =
        e === r("AdsAPIObjectives").OUTCOME_LEADS ||
        e === r("AdsAPIObjectives").LEAD_GENERATION;
      return a && t === r("AdCampaignDestination").ON_AD && (n === !0 || o);
    }
    function O(e, t, n, r) {
      return (r === void 0 && (r = !1), F(e, t, n, r) && (M() || A()));
    }
    ((l.setIsDropdownNumberConsumer = u),
      (l.getIsDropdownNumberConsumer = c),
      (l.registerResetConsumerCallback = m),
      (l.resetDropdownConsumerSelection = p),
      (l.markCTWAUpsellApplied = f),
      (l.consumeCTWAUpsellAppliedFlag = g),
      (l.shouldShowWhatsAppOption = h),
      (l.isEligibleForCTWADefaulting = y),
      (l.isEligibleForB2PMessengerFormDuplicate = b),
      (l.isEligibleForL1PreviewUpdates = v),
      (l.isEligibleForLeadNurturingBusinessAITab = S),
      (l.isEligibleForP2BCallFormDuplicate = R),
      (l.isEligibleForCTWAFormDuplicate = L),
      (l.isEligibleForCTWAL1Defaulting = E),
      (l.passCTWAUpsellQE = k),
      (l.isEligibleForCTWAL1Upsell = I),
      (l.passWAMultiNumberQE = T),
      (l.isEligibleForBookOnWebsiteFormDuplicate = D),
      (l.isEligibleForBOWCreationDefaulting = $),
      (l.passLeadGenPlusAllowList = P),
      (l.passLeadGenPlusTargetingGK = N),
      (l.logQualityVolumePreferenceExposure = w),
      (l.isQualityVolumeDesignCandidate = F),
      (l.shouldShowQualityVolumeDesign = O));
  },
  98,
);
