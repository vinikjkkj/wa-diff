__d(
  "CTXWelcomeMessageCTADefaultingUtils",
  [
    "AdCampaignDestination",
    "CTDWebsiteCTACandidateUtils",
    "CTWAAGMCTADefaultingUtils",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      if (e.destinationType === r("AdCampaignDestination").WHATSAPP)
        return {
          defaultResult: o(
            "CTWAAGMCTADefaultingUtils",
          ).resolveAGMCTAEligibility({
            adAccountVertical: e.adAccountVertical,
            headlineText: e.headlineText,
            page: e.page,
            pageWhatsAppNumberID: e.pageWhatsAppNumberID,
            primaryText: e.primaryText,
          }),
          websiteCandidate: null,
        };
      var t =
        e.destinationType === r("AdCampaignDestination").INSTAGRAM_DIRECT
          ? o("CTDWebsiteCTACandidateUtils").resolveCTDWebsiteCandidate(
              e.primaryText,
              e.page,
              e.instagramBioURLs,
            )
          : null;
      return {
        defaultResult:
          (t == null ? void 0 : t.url) != null
            ? { ctaType: "url", source: "visit_website", url: t.url }
            : { ctaType: "none", source: "none" },
        websiteCandidate: t,
      };
    }
    l.resolveWelcomeMessageCTADefaultEligibility = e;
  },
  98,
);
