__d(
  "CTDWebsiteCTACandidateUtils",
  ["CTDWelcomeMessageCTAUtils", "CTXWebsiteURLExtractionUtils"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e, t) {
      return o("CTXWebsiteURLExtractionUtils").getFirstWebsiteURL(
        e,
        function (e) {
          return o("CTDWelcomeMessageCTAUtils").getCTDWebsiteURL(e, t);
        },
      );
    }
    function s(t, n, r) {
      var a, i, l;
      r === void 0 && (r = null);
      var s = o("CTXWebsiteURLExtractionUtils").getFirstWebsiteURLFromAdText(
          t,
          function (e) {
            return o("CTDWelcomeMessageCTAUtils").getCTDWebsiteURL(e) != null;
          },
        ),
        u = o("CTDWelcomeMessageCTAUtils").getCTDWebsiteURL(s);
      if (u != null) return { source: "primary_text", url: u };
      if (n == null || n.website === void 0)
        return { source: "unavailable", url: null };
      var c = e(
        (a = (i = n.website) == null ? void 0 : i.split(",")) != null ? a : [],
        !0,
      );
      if (c != null) return { source: "page_website", url: c };
      if (
        ((l = n.historical_website_links_fetched) == null
          ? void 0
          : l.last_website_link) !== !0
      )
        return { source: "unavailable", url: null };
      var d = o("CTDWelcomeMessageCTAUtils").getCTDWebsiteURL(
        n.last_website_link,
      );
      if (d != null) return { source: "last_website_link", url: d };
      if (r == null) return { source: "unavailable", url: null };
      var m = e(r, !0);
      return m != null
        ? { source: "instagram_bio", url: m }
        : { source: "none", url: null };
    }
    l.resolveCTDWebsiteCandidate = s;
  },
  98,
);
