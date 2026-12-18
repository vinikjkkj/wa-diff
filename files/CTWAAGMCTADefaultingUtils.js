__d(
  "CTWAAGMCTADefaultingUtils",
  [
    "AdsWhatsAppNumberUtils",
    "CTWAAGMCTAOwnershipUtils",
    "CTWAAGMCallKeywordUtils",
    "CTXWebsiteURLExtractionUtils",
    "ClickToMessageCTWAFeatureGating",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s =
        /^https:\/\/[a-zA-Z0-9][-a-zA-Z0-9]*(\.[a-zA-Z0-9][-a-zA-Z0-9]*)+(:\d+)?(\/[^\s]*)?$/;
    function u(e, t, n, r) {
      var o;
      return (
        e === r.ctaType &&
        t === ((o = r.url) != null ? o : null) &&
        n === r.source
      );
    }
    function c(e) {
      return e == null
        ? null
        : o("CTXWebsiteURLExtractionUtils").getFirstWebsiteURL(
            e.split(","),
            function (e) {
              return e !== "" && s.test(e) ? e : null;
            },
          );
    }
    function d(e, t) {
      return (
        t === void 0 && (t = e !== void 0),
        t
          ? e == null || e.trim() === ""
            ? "none"
            : c(e) == null
              ? "invalid"
              : "valid"
          : "unavailable"
      );
    }
    function m(e) {
      return o("CTXWebsiteURLExtractionUtils").getFirstWebsiteURLFromAdText(
        e,
        function (e) {
          return s.test(e);
        },
      );
    }
    function p(e, t) {
      var n = m(e);
      if (n != null) return { source: "primary_text", url: n };
      var r = c(t == null ? void 0 : t.website);
      if (r != null) return { source: "page_website", url: r };
      var o = c(t == null ? void 0 : t.link_in_bio),
        a = t == null ? void 0 : t.link_in_bio_source;
      if (o != null) {
        var i =
          a === "PAGE_PROFILE_BIO"
            ? "page_profile_bio"
            : a === "INSTAGRAM_BIO"
              ? "instagram_bio"
              : "bio_source_unknown";
        return { source: i, url: o };
      }
      return {
        source:
          t == null || a == null || a === "UNAVAILABLE"
            ? "unavailable"
            : "none",
        url: null,
      };
    }
    var _ = {
      ctaType: "none",
      source: (e = o("CTWAAGMCTAOwnershipUtils")).AGM_CTA_DEFAULT_SOURCE_NONE,
    };
    function f(e) {
      var t,
        n,
        r = e.adAccountVertical,
        a = e.headlineText,
        i = e.page,
        l = e.pageWhatsAppNumberID,
        s = e.primaryText,
        u = i
          ? ((t = o("AdsWhatsAppNumberUtils").getWhatsappInfoForNumber(i, l)) ==
            null
              ? void 0
              : t.is_calling_enabled) === !0
          : !1;
      if (u && o("CTWAAGMCallKeywordUtils").hasCallKeywordIntent(s, a))
        return {
          ctaType: "call",
          source: o("CTWAAGMCTAOwnershipUtils").AGM_CTA_DEFAULT_SOURCE_CALL_NOW,
        };
      var c = p(s, i).url;
      if (c != null)
        return {
          ctaType: "url",
          source: o("CTWAAGMCTAOwnershipUtils")
            .AGM_CTA_DEFAULT_SOURCE_VISIT_WEBSITE,
          url: c,
        };
      var d =
        (n = i == null ? void 0 : i.has_whatsapp_catalog) != null ? n : !1;
      return d &&
        o("ClickToMessageCTWAFeatureGating").isAssistedShoppingVertical(r)
        ? {
            ctaType: "catalog",
            source: o("CTWAAGMCTAOwnershipUtils")
              .AGM_CTA_DEFAULT_SOURCE_VIEW_CATALOG,
          }
        : _;
    }
    function g(e) {
      return o("ClickToMessageCTWAFeatureGating").isAGMCTADefaultingEnabled(!0)
        ? f({
            adAccountVertical: e.adAccountVertical,
            headlineText: e.headlineText,
            page: e.page,
            pageWhatsAppNumberID: e.pageWhatsAppNumberID,
            primaryText: e.primaryText,
          })
        : _;
    }
    ((l.AGM_CTA_DEFAULT_SOURCE_FIELD = e.AGM_CTA_DEFAULT_SOURCE_FIELD),
      (l.AGM_CTA_DEFAULT_URL_FIELD = e.AGM_CTA_DEFAULT_URL_FIELD),
      (l.isAGMCTAStillDefaulted = e.isAGMCTAStillDefaulted),
      (l.isAGMCTADefaultUpToDate = u),
      (l.getAGMWebsiteObservationStatus = d),
      (l.resolveAGMWebsiteCandidate = p),
      (l.resolveAGMCTAEligibility = f),
      (l.resolveDefaultAGMCTA = g));
  },
  98,
);
