__d(
  "AdsGetDefaultIceBreakers",
  [
    "AdsDefaultIceBreakersDataSourceLogger",
    "AdsDefaultIceBreakersDataUtils",
    "AdsMessengerConstants",
    "AdsPageStore",
    "ClickToMessageCTMPerformanceFeatureGating",
    "isFalsey",
    "isStringNullOrEmpty",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e = 5;
    function s(e, t, n, r, o, a) {
      if (a !== void 0) return p(a, t, n, r, o);
      var i = m(e, t, n, r, o);
      return i;
    }
    function u(e, t) {
      if (r("isStringNullOrEmpty")(e)) return null;
      var n = r("AdsPageStore").getLoadObject(e),
        a = !n || n.isLoading() ? null : n.getValue();
      return (
        o(
          "AdsDefaultIceBreakersDataSourceLogger",
        ).logAdsDefaultIceBreakersDataSource(
          t,
          "AdsGetDefaultIceBreakers",
          "store_legacy",
          { storePageLoaded: a != null },
        ),
        a
      );
    }
    function c(e, t) {
      var n = u(e, t);
      return n ? n.inbox_faq_automation : null;
    }
    function d(t, n) {
      if (n !== void 0)
        return o("AdsDefaultIceBreakersDataUtils").getInboxFAQsFromPage(n);
      var r = c(t, "getInboxFAQs"),
        a = r == null ? void 0 : r.eligible_faq_response_pairs;
      return !r || !a
        ? []
        : a.slice(0, e).map(function (e) {
            var t;
            return {
              title: e.custom_question,
              response: (t = e.saved_response) != null ? t : "",
            };
          });
    }
    function m(e, t, n, a, i) {
      var l = o("AdsMessengerConstants").DEFAULT_ICEBREAKERS.map(function (e) {
          return { title: e };
        }),
        s = u(e, "getDefaultIceBreakers");
      if (!s) return l;
      if (
        r("isFalsey")(n) &&
        o(
          "ClickToMessageCTMPerformanceFeatureGating",
        ).isEligibleForLeveragingInboxFAQsInAM(t, e, a, i)
      )
        return d(e);
      var c = s.messenger_ads_default_icebreakers;
      return c
        ? c
            .slice(
              0,
              o("AdsDefaultIceBreakersDataUtils").DEFAULT_ICEBREAKERS_LENGTH,
            )
            .map(function (e) {
              return { title: e };
            })
        : l;
    }
    function p(e, t, n, a, i) {
      return e != null &&
        r("isFalsey")(n) &&
        o(
          "ClickToMessageCTMPerformanceFeatureGating",
        ).isEligibleForLeveragingInboxFAQsInAMFromPage(t, e, a, i)
        ? o("AdsDefaultIceBreakersDataUtils").getInboxFAQsFromPage(e)
        : o("AdsDefaultIceBreakersDataUtils")
            .getDefaultIceBreakersFromPage(e)
            .map(function (e) {
              var t = e.title;
              return { title: t };
            });
    }
    function _(e, t) {
      if (t !== void 0)
        return o("AdsDefaultIceBreakersDataUtils").getAutomationIDFromPage(t);
      var n = c(e, "getAutomationIDFromInbox");
      return n == null ? void 0 : n.automation_id;
    }
    function f(t, n) {
      if (n !== void 0)
        return o("AdsDefaultIceBreakersDataUtils").isInboxFAQsFilteredFromPage(
          n,
        );
      var r = c(t, "isInboxFAQsFiltered"),
        a = r == null ? void 0 : r.eligible_faq_response_pairs;
      if (!r || !a) return !1;
      var i = r == null ? void 0 : r.skipped_faq_with_media_or_button;
      return i || a.length > e;
    }
    ((l.getDefaultIceBreakers = s),
      (l.getInboxFAQs = d),
      (l.getDefaultIceBreakersHelper = m),
      (l.getDefaultIceBreakersFromPageData = p),
      (l.getAutomationIDFromInbox = _),
      (l.isInboxFAQsFiltered = f));
  },
  98,
);
