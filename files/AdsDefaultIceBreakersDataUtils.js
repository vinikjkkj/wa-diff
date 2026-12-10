__d(
  "AdsDefaultIceBreakersDataUtils",
  ["AdsMessengerConstants"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 1,
      s = 3,
      u = 5;
    function c(e) {
      var t = e == null ? void 0 : e.messenger_ads_default_icebreakers;
      return t != null && t.length > 0
        ? t.slice(0, s).map(function (e) {
            return { title: e };
          })
        : o("AdsMessengerConstants").DEFAULT_ICEBREAKERS.map(function (e) {
            return { title: e };
          });
    }
    function d(e) {
      var t = e == null ? void 0 : e.inbox_faq_automation,
        n = t == null ? void 0 : t.eligible_faq_response_pairs;
      return (t == null ? void 0 : t.automation_id) == null ||
        n == null ||
        n.length === 0
        ? !1
        : t.skipped_faq_with_media_or_button === !0 || n.length > u;
    }
    function m(e) {
      return JSON.stringify(
        e.map(function (e) {
          return String(e.title);
        }),
      );
    }
    function p(e) {
      var t = e == null ? void 0 : e.inbox_faq_automation,
        n = t == null ? void 0 : t.eligible_faq_response_pairs;
      return (t == null ? void 0 : t.automation_id) == null ||
        n == null ||
        t.faq_text_fetched === !1
        ? []
        : n.slice(0, u).map(function (e) {
            var t, n;
            return {
              title: (t = e.custom_question) != null ? t : "",
              response: (n = e.saved_response) != null ? n : "",
            };
          });
    }
    function _(e) {
      var t;
      return e == null || (t = e.inbox_faq_automation) == null
        ? void 0
        : t.automation_id;
    }
    ((l.DEFAULT_AUTOFILL_LENGTH = e),
      (l.DEFAULT_ICEBREAKERS_LENGTH = s),
      (l.getDefaultIceBreakersFromPage = c),
      (l.isInboxFAQsFilteredFromPage = d),
      (l.getIceBreakerTitlesKey = m),
      (l.getInboxFAQsFromPage = p),
      (l.getAutomationIDFromPage = _));
  },
  98,
);
