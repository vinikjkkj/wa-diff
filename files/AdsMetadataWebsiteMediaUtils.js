__d(
  "AdsMetadataWebsiteMediaUtils",
  [
    "AdsMetadataWebsiteMediaUtils_media.graphql",
    "RelayHooks",
    "gkx",
    "isSEScaledAlphaEnabled",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s =
        e !== void 0
          ? e
          : (e = n("AdsMetadataWebsiteMediaUtils_media.graphql"));
    function u(e) {
      var t, n, r, o, a, i, l, s, u, c, d, m, p, _, f, g, h, y, C, b, v;
      return {
        image_url: e.image_url,
        image_hash: e.image_hash,
        text: null,
        description: null,
        image_height: e.image_height,
        image_width: e.image_width,
        is_og_image: e.is_og_image,
        image_sources: e.image_sources,
        is_immersive_product: (t = e.is_immersive_product) != null ? t : null,
        is_human_and_product: (n = e.is_human_and_product) != null ? n : null,
        is_human_and_service: (r = e.is_human_and_service) != null ? r : null,
        is_poster: (o = e.is_poster) != null ? o : null,
        is_photo_collage: (a = e.is_photo_collage) != null ? a : null,
        is_landscape: (i = e.is_landscape) != null ? i : null,
        is_illustration: (l = e.is_illustration) != null ? l : null,
        is_text_wall: (s = e.is_text_wall) != null ? s : null,
        is_icon: (u = e.is_icon) != null ? u : null,
        is_logo: (c = e.is_logo) != null ? c : null,
        logo_icon_detection:
          e.is_logo === !0 || e.is_icon === !0
            ? !0
            : e.is_logo == null && e.is_icon == null
              ? null
              : !1,
        background_cleanliness: (d = e.background_clean) != null ? d : null,
        user_sentiment: (m = e.user_sentiment) != null ? m : null,
        product_focus: (p = e.is_product_focus) != null ? p : null,
        background_color: (_ = e.background_color) != null ? _ : null,
        human_face_detection: (f = e.has_human_face) != null ? f : null,
        text_heavy: (g = e.text_heavy) != null ? g : null,
        image_blurry: (h = e.image_blurry) != null ? h : null,
        cluster_index: (y = e.cluster_index) != null ? y : null,
        image_phash: (C = e.image_phash) != null ? C : null,
        image_asset_fbid: (b = e.image_asset_fbid) != null ? b : null,
        is_guardrail_pass: (v = e.is_guardrail_pass) != null ? v : null,
      };
    }
    function c(e) {
      return u(o("RelayHooks").readInlineData(s, e));
    }
    function d(e) {
      var t,
        n = o("RelayHooks").readInlineData(s, e);
      return babelHelpers.extends({}, u(n), {
        text: n.image_title,
        description: n.image_description,
        fanout_link: (t = n.fanout_link) != null ? t : null,
      });
    }
    function m(e, t) {
      if (e == null || t == null) return !1;
      try {
        var n = new URL(e),
          r = new URL(t);
        return n.pathname === r.pathname;
      } catch (e) {
        return !1;
      }
    }
    function p(e) {
      if (e.length !== 1) return null;
      var t = e[0].trim();
      if (!/^\d+$/.test(t)) return null;
      var n = parseInt(t, 10);
      return Number.isSafeInteger(n) && n > 0 ? n : null;
    }
    function _(e) {
      var t = e.filter(function (e) {
        return f(e.image_sources[0]);
      });
      return t;
    }
    function f(e) {
      var t = r("justknobx")._("837");
      return !(
        (!t && e === "SHARE_SCRAPER") ||
        e === "SITELINK" ||
        e === "SITELINK_CATALOG" ||
        e === "SITELINK_GENAI"
      );
    }
    function g(e) {
      var t = e.exposure,
        n = e.fromExistingPostFlow,
        o = e.isCatalogEligible;
      if (r("gkx")("12472") || n) return !1;
      if (o === !0)
        return t === "expose" ? r("gkx")("19024") : r("gkx")("19111");
      var a = t === "expose" ? r("gkx")("22841") : r("gkx")("21512");
      return a || r("gkx")("24068");
    }
    function h(e) {
      return e !== !1 ? !1 : (r("isSEScaledAlphaEnabled")(), !0);
    }
    function y(e, t) {
      return h(t) ? "ineligible_setup_cached" : null;
    }
    ((l.buildWebsiteMediaObjectFromGraphQL = c),
      (l.buildWebsiteMediaWithFeaturedOfferingFromGraphQL = d),
      (l.checkUrlsHaveSameBaseImage = m),
      (l.getSingleNumericAdgroupID = p),
      (l.getValidMediaForCreativeSetup = _),
      (l.isEligibleForCombinedWebsiteHighlightsExperience = g),
      (l.isSiteExtensionsWriteBlockedForSetup = h),
      (l.getSiteExtensionsApplyWriteSkipReason = y));
  },
  98,
);
