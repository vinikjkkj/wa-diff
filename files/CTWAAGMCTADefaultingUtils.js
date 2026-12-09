__d(
  "CTWAAGMCTADefaultingUtils",
  [
    "AdsWhatsAppNumberUtils",
    "CTWAAGMCTAOwnershipUtils",
    "CTWAAGMCallKeywordUtils",
    "ClickToMessageCTWAFeatureGating",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s =
        /^https:\/\/[a-zA-Z0-9][-a-zA-Z0-9]*(\.[a-zA-Z0-9][-a-zA-Z0-9]*)+(:\d+)?(\/[^\s]*)?$/,
      u = /https:\/\/[^\s<>\"\'`]+/g,
      c = /[.,!?;:\"\'\]]+$/;
    function d(e, t, n, r) {
      var o;
      return (
        e === r.ctaType &&
        t === ((o = r.url) != null ? o : null) &&
        n === r.source
      );
    }
    function m(e) {
      if (e == null) return null;
      var t = e.split(",");
      for (var n of t) {
        var r = n.trim();
        if (r !== "" && s.test(r)) return r;
      }
      return null;
    }
    function p(e, t) {
      return (
        t === void 0 && (t = e !== void 0),
        t
          ? e == null || e.trim() === ""
            ? "none"
            : m(e) == null
              ? "invalid"
              : "valid"
          : "unavailable"
      );
    }
    function _(e) {
      if (e == null || e === "") return null;
      u.lastIndex = 0;
      for (var t = u.exec(e); t != null; ) {
        for (
          var n = t[0].replace(c, "");
          n.endsWith(")") && n.split(")").length > n.split("(").length;
        )
          n = n.slice(0, -1);
        if (s.test(n)) return n;
        t = u.exec(e);
      }
      return null;
    }
    function f(e, t) {
      var n = _(e);
      if (n != null) return { source: "primary_text", url: n };
      var r = m(t == null ? void 0 : t.website);
      if (r != null) return { source: "page_website", url: r };
      var o = m(t == null ? void 0 : t.link_in_bio),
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
    var g = {
      ctaType: "none",
      source: (e = o("CTWAAGMCTAOwnershipUtils")).AGM_CTA_DEFAULT_SOURCE_NONE,
    };
    function h(e) {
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
      var c = f(s, i).url;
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
        : g;
    }
    function y(e) {
      return o("ClickToMessageCTWAFeatureGating").isAGMCTADefaultingEnabled(!0)
        ? h({
            adAccountVertical: e.adAccountVertical,
            headlineText: e.headlineText,
            page: e.page,
            pageWhatsAppNumberID: e.pageWhatsAppNumberID,
            primaryText: e.primaryText,
          })
        : g;
    }
    ((l.AGM_CTA_DEFAULT_SOURCE_FIELD = e.AGM_CTA_DEFAULT_SOURCE_FIELD),
      (l.AGM_CTA_DEFAULT_URL_FIELD = e.AGM_CTA_DEFAULT_URL_FIELD),
      (l.isAGMCTAStillDefaulted = e.isAGMCTAStillDefaulted),
      (l.isAGMCTADefaultUpToDate = d),
      (l.getAGMWebsiteObservationStatus = p),
      (l.resolveAGMWebsiteCandidate = f),
      (l.resolveAGMCTAEligibility = h),
      (l.resolveDefaultAGMCTA = y));
  },
  98,
);
